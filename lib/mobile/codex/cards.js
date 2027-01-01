'use strict';

const approvals = require('../approvals.js');
const questions = require('../questions.js');

// Forward only the supported, interactive subset. The client cannot grant a
// policy amendment, persistent access, secrets or arbitrary MCP permissions.
function supportedCard(method, params) {
  if (method === 'item/tool/requestUserInput') {
    const qs = params.questions;
    return !!(Array.isArray(qs) && qs.length && qs.length <= 32 && qs.every(q =>
      !q?.isSecret && !q?.is_secret && typeof q?.id === 'string' && q.id &&
      typeof q.question === 'string' && q.question.trim() && q.question.length <= 16384 &&
      (q.options == null || (Array.isArray(q.options) && q.options.length <= 100 &&
        q.options.every(o => typeof o?.label === 'string' && o.label.trim() && o.label.length <= 4096)))) &&
      new Set(qs.map(q => q.id)).size === qs.length);
  }
  const command = method === 'item/commandExecution/requestApproval';
  if (!command && method !== 'item/fileChange/requestApproval') return false;
  if (command && (params.availableDecisions && !params.availableDecisions.includes('accept')
    || params.additionalPermissions || !params.command)) return false;
  const text = command ? params.command : params.grantRoot;
  return !text || (typeof text === 'string' &&
    !/(?:\b(?:authorization|password|api[_-]?key|access[_-]?token)\b\s*[:=]|bearer\s+\S+|sk-[\w-]{16,})/i.test(text));
}

async function answerRequest(method, params, sessionId, signal) {
  if (method === 'item/tool/requestUserInput') {
    if (!supportedCard(method, params)) return { answers: {} };
    const response = await questions.requestExternalAnswers(sessionId, {
      signal, wait: { callId: params.itemId },
      questions: params.questions.map(({ id, question, header, options, multiSelect }) => ({
        id, question, header, ...(multiSelect === true ? { multiSelect } : {}), ...(options ? { options: options.map(({ label, description }) => ({ label, description })) } : {}),
      })),
    });
    return { answers: Object.fromEntries((response.answers || []).map(a => [
      a.id, { answers: [...a.selected, ...(a.custom ? [a.custom] : [])] },
    ])) };
  }
  if (method === 'item/permissions/requestApproval') return { permissions: {}, scope: 'turn' };
  const command = method === 'item/commandExecution/requestApproval';
  if (!command && method !== 'item/fileChange/requestApproval') return null;
  if (!supportedCard(method, params)) return { decision: 'decline' };
  const text = command ? params.command : params.grantRoot;
  const { outcome } = await approvals.requestExternalApproval(sessionId, {
    signal, callId: params.itemId, toolName: command ? 'shell' : 'apply_patch',
    ...(command ? { command: text } : {}),
    reason: ['Codex · 仅本次', params.reason || (command ? '请求运行命令' : '请求修改文件'),
      command ? params.cwd : params.grantRoot].filter(Boolean).join('\n'),
  });
  return { decision: outcome === 'allowed-once' ? 'accept' : outcome === 'rejected' ? 'decline' : 'cancel' };
}

module.exports = { answerRequest, supportedCard };
