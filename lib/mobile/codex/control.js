'use strict';

// One resolver for every phone action. A transport, a list row and a live
// Codex turn have different lifetimes. Only the latter can authorize a write.
const fs = require('node:fs');
const { randomUUID } = require('node:crypto');
const path = require('node:path');
const { CodexError } = require('./client.js');
const { changed, unavailable } = require('./desktop.js');
const { idPattern, sessionOf } = require('./registry.js');
const { receiptOf, displayUserText } = require('./history.js');
const { verifyReferences } = require('./desktop-files.js');

const idle = () => new CodexError('codex-idle', '此会话已没有运行中的任务。请刷新后再试。');
const waiting = () => new CodexError('codex-sync', '电脑正在核对当前任务，请等会话同步后重试。');
const invalid = () => new CodexError('codex-queue', '排队消息已变动，请刷新会话。');
const validTurn = value => typeof value === 'string' && value.length > 0 && value.length <= 256;

class SessionControl {
  constructor(runtime) {
    this.runtime = runtime;
    this.waiting = new Map();
    this.receipts = new Map();
    this.confirmed = new Set();
    this.jobs = new Map();
    this.canDeliver = () => true;
    this.file = runtime.settings.file && runtime.settings.file + '.pending';
    if (this.file && fs.existsSync(this.file)) {
      let saved;
      try { saved = JSON.parse(fs.readFileSync(this.file, 'utf8')); } catch { /* Preserve unreadable data. */ }
      if (!Array.isArray(saved)) { this.unreadable = true; return; }
      for (const pair of saved) {
        if (!Array.isArray(pair)) continue;
        const [id, batch] = pair;
        if (!idPattern.test(id) || !Array.isArray(batch) || !batch.length) continue;
        if (!batch.every(item => item?.id && item.rpcId && validTurn(item.after) && Array.isArray(item.content))) continue;
        // A crash between writing to Codex and receiving its receipt is
        // ambiguous. Never automatically repeat that operation.
        for (const item of batch) if (item.state === 'sending') item.state = 'uncertain';
        this.waiting.set(id, batch);
        this.schedule(id);
      }
    }
  }

  async resolve(row, expected, requireLive = false) {
    const rt = this.runtime;
    if (expected !== undefined && !validTurn(expected)) throw waiting();
    const bind = target => {
      if (!target?.turnId) throw waiting();
      if (expected && target.turnId !== expected) throw changed();
      return target;
    };
    const local = rt.active.get(row.id);
    if (local) return bind({ turnId: local.turnId, owner: local.desktopOwner, local });
    let status = await rt.desktop.status(true);
    if (!status.owners.has(row.id) && (status.failed || (row.active && !rt.client.shared))) {
      await new Promise(resolve => setTimeout(resolve, 120));
      status = await rt.desktop.status(true);
    }
    if (rt.active.has(row.id)) throw changed();
    if (status.owners.has(row.id)) {
      const owner = status.owners.get(row.id);
      return bind(owner && { turnId: owner.turnId, owner });
    }
    if (rt.client.shared && (row.active || expected || requireLive)) {
      // Recover an existing writer after a tray restart without resuming or
      // starting another thread. Prefer the tiny turn header to the history.
      const { thread } = await rt.client.call('thread/read', { threadId: row.id, includeTurns: false });
      if (thread?.id !== row.id || thread.ephemeral || thread.parentThreadId) throw changed();
      if (thread.status?.type === 'active') {
        if (thread.canAcceptDirectInput !== true) throw changed();
        let turnId;
        try {
          const page = await rt.client.call('thread/turns/list', {
            threadId: row.id, sortDirection: 'desc', itemsView: 'notLoaded', limit: 1, deferImages: true,
          });
          const turn = page.data?.[0];
          if (turn?.status === 'inProgress') turnId = turn.id;
        } catch (error) {
          if (error.code !== 'codex-rpc') throw error;
        }
        if (!turnId) turnId = (await rt.transcript(row, 'delivery')).turnId;
        return bind({ turnId, shared: true });
      }
      if (expected || requireLive) throw changed();
    }
    if (status.failed) throw waiting();
    if (row.active) throw unavailable();
    if (expected || requireLive) throw idle();
    return null;
  }

  async stop(row, payload) {
    const rt = this.runtime;
    // Legacy phones don't send a turn ID. Restrict that older contract to
    // the original in-process writer. New phones always pin the observed ID.
    if (!payload.control && !rt.active.get(row.id)?.turnId) throw idle();
    const target = await this.resolve(row, payload.control ? payload.expectedTurnId || '' : undefined, true);
    if (target.owner) await rt.desktop.interrupt(row.id, target.owner);
    else await rt.client.call('turn/interrupt', { threadId: row.id, turnId: target.turnId });
    rt.cache.delete(row.id);
    rt.catalog.readAt = 0;
    rt.changed(false);
    return { delivery: 'stopping', turnId: target.turnId };
  }

  async insert(row, target, input, rpcId) {
    const rt = this.runtime;
    const clientId = receiptOf(rpcId) ? rpcId : undefined;
    const run = target.local;
    const key = row.id + '/' + clientId;
    if (clientId && this.confirmed.has(key)) return { delivery: 'steered' };
    // Across a service restart the live server may have accepted this input
    // before the last receipt reached disk. Check its original client ID.
    if (clientId && target.shared) {
      const tr = await rt.transcript(row, 'delivery');
      if (tr.turnId !== target.turnId) throw changed();
      if (tr.events.some(e => e.data?.source?.rpcId === clientId)) return { delivery: 'steered' };
    }
    if (run && rt.active.get(row.id) !== run) throw changed();
    if (run && clientId && run.receipts.includes(clientId)) return { delivery: 'steered' };
    if (run) run.receipts.push(rpcId);
    try {
      if (target.owner) await rt.desktop.steer(row.id, target.owner, input, clientId);
      else {
        const reply = await rt.client.call('turn/steer', {
          threadId: row.id, expectedTurnId: target.turnId, input,
          ...(clientId ? { clientUserMessageId: clientId } : {}),
        });
        if (reply.turnId !== target.turnId) throw changed();
      }
    } catch (error) {
      if (run) run.receipts.pop();
      throw error;
    }
    rt.steered++;
    if (clientId) {
      this.confirmed.add(key);
      if (this.confirmed.size > 2048) this.confirmed.delete(this.confirmed.values().next().value);
      this.receipts.set(row.id, { turnId: target.turnId, clientId, at: Date.now() });
      if (this.receipts.size > 256) this.receipts.delete(this.receipts.keys().next().value);
    }
    if (run) run.transcript.activity.changed();
    else {
      rt.cache.delete(row.id);
      rt.changed(false);
    }
    return { delivery: 'steered' };
  }

  snapshot(id, tr, running) {
    const batch = this.waiting.get(id);
    const view = { version: 1, turnId: running ? tr.turnId : null, queued: batch?.length || 0 };
    const receipt = this.receipts.get(id);
    if (receipt) {
      if (tr.lastTurnId !== receipt.turnId || Date.now() - receipt.at > 180000) this.receipts.delete(id);
      else {
        const found = tr.events.some(e => e.type === 'user/message' && e.data.source?.rpcId === receipt.clientId);
        if (found) {
          receipt.seen ||= Date.now();
          if (Date.now() - receipt.seen < 3200) view.delivery = 'recorded';
          else this.receipts.delete(id);
        } else if (running) view.delivery = 'steered';
      }
    }
    if (batch?.[0].state === 'paused' || batch?.[0].state === 'uncertain') view.delivery = batch[0].state;
    return view;
  }

  queueItems(id) {
    return (this.waiting.get(id) || []).map(item => ({
      id: item.id, placement: 'queued',
      message: { id: item.id, content: item.content.map(block =>
        block.type === 'text' ? (item.desktopFiles ? { type:'text', text:displayUserText(block.text) } : block) : { type: 'image', mediaType: block.mediaType }) },
    }));
  }

  commit(id, batch, broadcast = true) {
    if (this.unreadable) throw new CodexError('codex-queue-save', '电脑上的排队记录无法读取，请先检查。');
    const next = new Map(this.waiting);
    if (batch.length) next.set(id, batch);
    else next.delete(id);
    if (this.file) {
      const tmp = this.file + '.' + randomUUID() + '.tmp';
      const json = JSON.stringify([...next]);
      if (Buffer.byteLength(json) > 32 * 1024 * 1024)
        throw new CodexError('codex-queue-full', '排队消息过大，请先处理电脑端队列。');
      try {
        fs.mkdirSync(path.dirname(this.file), { recursive: true });
        fs.writeFileSync(tmp, json, { mode: 0o600, flag: 'wx' });
        fs.renameSync(tmp, this.file);
      } catch {
        try { fs.unlinkSync(tmp); } catch { /* no temporary file */ }
        throw new CodexError('codex-queue-save', '电脑未能保存排队消息，请检查磁盘。');
      }
    }
    this.waiting = next;
    if (broadcast) this.runtime.streams.queue(sessionOf(id), this.queueItems(id));
    this.runtime.active.get(id)?.transcript.activity.changed();
    this.schedule(id);
  }

  enqueue(row, target, payload, rpcId) {
    const list = this.waiting.get(row.id) || [];
    if (!receiptOf(rpcId)) throw invalid();
    if (list.some(x => x.rpcId === rpcId)) return { delivery: 'queued' };
    if (list.length >= 32 || JSON.stringify(payload.content).length > 8 * 1024 * 1024) {
      throw new CodexError('codex-queue-full', '排队消息过多或附件太大，请等当前任务完成后发送。');
    }
    this.commit(row.id, [...list, {
      id: randomUUID(), rpcId, after: target.turnId, content: payload.content, state: 'waiting',
      ...(payload.desktopFiles && { desktopFiles: payload.desktopFiles }),
      modelSelection: payload.modelSelection, codexTrusted: payload.codexTrusted === true,
    }]);
    return { delivery: 'queued' };
  }

  async update(row, itemId, action) {
    const list = this.waiting.get(row.id) || [];
    const item = list.find(x => x.id === itemId);
    if (!item || item.state === 'sending') throw invalid();
    if (action.kind === 'remove') {
      this.commit(row.id, list.filter(x => x !== item));
    } else if (action.kind === 'edit' && item.state !== 'uncertain' && Array.isArray(action.content) &&
      action.content.length && action.content.every(b => b?.type === 'text' && typeof b.text === 'string' && b.text.trim())) {
      this.commit(row.id, list.map(x => x !== item ? x : { ...x, content: action.content, desktopFiles: undefined }));
    } else if (action.kind === 'steer' && item.state === 'waiting') {
      await this.deliver(row, item, true);
    } else throw invalid();
    return { items: this.queueItems(row.id) };
  }

  async deliver(row, item, insert) {
    const id = row.id;
    const mark = state => this.commit(id, this.waiting.get(id).map(x => x.id === item.id ? { ...x, state } : x),
      state !== 'sending');
    if (!this.waiting.get(id)?.includes(item)) throw invalid();
    mark('sending');
    // Only the local desktop picker creates references. Queues may outlive
    // both the original file and the desktop process. Never replay a stale path.
    if (item.desktopFiles) {
      try { await verifyReferences(item.desktopFiles); }
      catch (error) { mark('paused'); throw error; }
    }
    try {
      const result = await this.runtime.submit(row, {
        content: item.content, modelSelection: item.modelSelection, codexTrusted: item.codexTrusted,
        ...(insert ? { control: true, mode: 'steer', expectedTurnId: item.after } : { afterTurnId: item.after }),
      }, item.rpcId);
      const rest = this.waiting.get(id).filter(x => x.id !== item.id);
      this.commit(id, rest.map(x => !insert && x.after === item.after && result.turnId ?
        { ...x, after: result.turnId } : x));
    } catch (error) {
      mark('uncertain');
      throw error;
    }
  }

  schedule(id, delay = 1100) {
    if (this.runtime.disposed || this.waiting.get(id)?.[0]?.state !== 'waiting' || this.jobs.has(id)) return;
    const timer = setTimeout(async () => {
      try { await this.drain(id); } catch { /* read-only probes retry, uncertain writes never do */ }
      finally { this.jobs.delete(id); this.schedule(id); }
    }, delay);
    timer.unref?.();
    this.jobs.set(id, timer);
  }

  async drain(id) {
    const rt = this.runtime, item = this.waiting.get(id)?.[0];
    if (!item || item.state !== 'waiting' || rt.active.has(id) || rt.pendingInputs.has(id) || rt.disposed || !this.canDeliver()) return;
    const desktop = await rt.desktop.status();
    if (desktop.failed || desktop.owners.has(id)) return;
    const row = await rt.catalog.require(sessionOf(id));
    if (row.active || rt.disposed) return;
    const tr = await rt.transcript(row, 'delivery');
    if (tr.turnId || rt.disposed || !this.canDeliver() || this.waiting.get(id)?.[0] !== item) return;
    if (tr.lastTurnId !== item.after || tr.events.at(-1)?.data?.reason?.kind !== 'completed') {
      this.commit(id, this.waiting.get(id).map(x => ({ ...x, state: 'paused' })));
      return;
    }
    await this.deliver(row, item, false);
  }

  dispose() {
    for (const timer of this.jobs.values()) clearTimeout(timer);
    this.jobs.clear();
  }
}

module.exports = { SessionControl };
