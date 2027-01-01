// 读取会话正文水位，并透传当前响应连接的取消信号。
'use strict';

/**
 * 正文水位探针：`GET /api/mobile/v1/session/head?sessionId=…`。App 进对话前问一句，跟本机
 * 缓存水位比出「要不要重新拉历史」：几兆的正文换几十字节的答案。
 *
 * 答案必须来自**日志**，不能来自镜像：镜像按轮重建、落后于日志（实测差过 449 个 seq），而落后的
 * 答案与「真的没有新内容」一模一样 —— 手机把本机那份当最新铺上屏，又没有第二条路补回尾巴。
 * 代价是每进一次对话多读一小段日志尾巴（与列表补预览同一小窗口），换来「没变就零正文请求」。
 *
 * 子代理没有水位：子会话正文刻意不进镜像，日志也要走 durable 地址，所以回 `{seq:0, known:false}`。
 */

const { sendJson } = require('../shared/http-util');
const { envelopeValue } = require('./envelope.js');
const { callSessions } = require('./rpc.js');
const { requestSignal } = require('../shared/fresh-request');
const { deriveMessages } = require('./history-derive.js');
const { turnLifecyclesOf } = require('./turn-lifecycle.js');
const { isCodex, runtimeOf } = require('./codex/registry.js');
const { hasPermission, PERMISSIONS } = require('./permissions.js');

// The old mobile cache keyed entries only by event sequence. A renderer
// change leaves that number untouched. Invalidate the affected cache once
// per device, and only mark it refreshed after its snapshot was sent.
const refreshed = new WeakMap();
function projectionKey(req, sessionId) {
  const id = req?.__dshRecord?.deviceId;
  return id && isCodex(sessionId) ? id + '\0' + sessionId : null;
}
function needsLinkRefresh(ctx, req, sessionId, events) {
  const key = projectionKey(req, sessionId);
  if (!key || refreshed.get(ctx)?.has(key)) return false;
  return events.some(entry => {
    const e = entry.event || entry;
    return e.type === 'assistant/message' && e.data?.message?.content?.some(b =>
      b.type === 'text' && /\]\(|:codex-file-citation\{/.test(b.text));
  });
}
function markLinksRefreshed(ctx, req, sessionId) {
  const key = projectionKey(req, sessionId);
  if (!key) return;
  if (!refreshed.has(ctx)) refreshed.set(ctx, new Set());
  const recent = refreshed.get(ctx);
  recent.add(key);
  if (recent.size > 2048) recent.delete(recent.values().next().value);
}

/**
 * 读日志尾巴时一次要多少事件。
 *
 * 只为认出「最后一条消息的 seq」：一轮里事件不密（turn/start、assistant/message、tool/call、
 * tool/result、step/end、usage 各一条），几十条足够把最后一条正文包进来。取 60 而不像列表
 * 预览那样取 10：预览要的是那一条文字，这里要的是水位，尾巴里一条消息都没折出来就只能答
 * 「不知道」，那样反而让手机白拉一整份历史。
 */
const HEAD_TAIL_EVENTS = 60;

/**
 * 现读一小段日志尾巴，算出**消息** seq（折叠出来的行里最大的那个）。
 *
 * 不能拿事件 seq：`turn/end` / `usage` 也会推高事件水位，拿它当答案会让手机每进一次对话都
 * 判「本机落后」而白拉一发。也不能把答案缓存一小会儿：要看的正是「刚跑完那一拍」。
 *
 * 读失败、尾巴里一条消息都没有时如实回 `known:false`（让 App 退回整份拉取）—— 宁可多拉一次，
 * 也不拿一个猜出来的水位当「本机就是最新」的依据。
 */
async function sessionMessageHead(ctx, sessionId, signal, req) {
  const query = new URL(req?.url || '/', 'http://x').searchParams;
  const sync = query.get('pilotSync') === '1' && require('./pilot-sync.js').syncOf(ctx);
  let resp;
  try {
    resp = await callSessions(ctx, 'history', { sessionId, maxMessages: sync ? 200 : HEAD_TAIL_EVENTS }, 'mobile', signal);
  } catch {
    return { seq: 0, known: false };
  }
  const value = envelopeValue(resp);
  const events = value && Array.isArray(value.events) ? value.events : [];
  if (sync && Array.isArray(value?.events)) {
    const generation = sync.history(sessionId, events, value.hasMore, value.toolCounts);
    if (generation && query.get('pilotGeneration') !== generation) return { seq: 0, known: false };
  }
  if (events.length === 0 || needsLinkRefresh(ctx, req, sessionId, events)) return { seq: 0, known: false };
  let seq = 0;
  for (const item of deriveMessages(events, sessionId)) {
    const candidate = item && item.seq;
    if (Number.isSafeInteger(candidate) && candidate > seq) seq = candidate;
  }
  if (!seq) return { seq: 0, known: false };
  const head = {seq, known: true};
  if (query.get('resume') === '1' && !isCodex(sessionId)) {
    // A missed turn/end does not advance the message cursor. Reuse the
    // same bounded history read, and never infer idle from a missing start.
    let latest;
    for (const lifecycle of turnLifecyclesOf(events).values()) {
      if (!latest || lifecycle.seq > latest.seq) latest = lifecycle;
    }
    if (latest && (latest.state === 'running' || latest.seq >= seq)) {
      head.turn = latest.turn;
      head.running = latest.state === 'running';
      head.pending = !!(require('./questions.js').pendingKind(sessionId) ||
        require('./approvals.js').pendingCardOf(sessionId));
    }
  }
  return head;
}

async function handleSessionHead(ctx, req, res) {
  const url = new URL(req.url, 'http://x');
  const sessionId = url.searchParams.get('sessionId');
  if (!sessionId) return sendJson(res, 400, { ok: false, error: { code: 'bad-request', message: '缺少 sessionId' } });
  const parentSessionId = url.searchParams.get('parentSessionId');
  if (parentSessionId !== null && parentSessionId !== '') {
    return sendJson(res, 200, { ok: true, seq: 0, known: false });
  }
  const signal = requestSignal(res);
  if (isCodex(sessionId) && url.searchParams.get('activity') === '1') {
    try {
      // A fallback sample can consume model tokens. A viewer can read a
      // suggestion already provided by Desktop, but cannot initiate one.
      const page = await runtimeOf(ctx).activity(sessionId, url.searchParams, signal,
        hasPermission(req.__dshRecord, PERMISSIONS.INPUT));
      if (!signal.aborted) sendJson(res, 200, { ok: true, ...page });
    } catch {
      if (!signal.aborted) sendJson(res, 503, { ok: false, error: { code: 'activity-unavailable', message: '暂时无法读取操作状态。' } });
    }
    return;
  }
  const head = await sessionMessageHead(ctx, sessionId, signal, req);
  if (signal.aborted) return;
  sendJson(res, 200, { ok: true, ...head });
}

module.exports = { HEAD_TAIL_EVENTS, sessionMessageHead, handleSessionHead, needsLinkRefresh, markLinksRefreshed };
