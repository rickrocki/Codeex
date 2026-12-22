'use strict';

const approvals = require('../approvals.js');
const questions = require('../questions.js');

// Forward only the supported, interactive subset. The client cannot grant a
// policy amendment, persistent access, secrets or arbitrary MCP permissions.
async function answerRequest(method, params, sessionId, signal) {
  if (method === 'item/tool/requestUserInput') {
    if (!params.questions?.length || params.questions.some(q => q.isSecret)) return { answers: {} };
    const response = await questions.requestExternalAnswers(sessionId, {
      signal, wait: { callId: params.itemId },
      questions: params.questions.map(({ id, question, header, options }) => ({
        id, question, header, ...(options ? { options: options.map(({ label, description }) => ({ label, description })) } : {}),
      })),
    });
    return { answers: Object.fromEntries((response.answers || []).map(a => [
      a.id, { answers: [...a.selected, ...(a.custom ? [a.custom] : [])] },
    ])) };
  }
  if (method === 'item/permissions/requestApproval') return { permissions: {}, scope: 'turn' };
  const command = method === 'item/commandExecution/requestApproval';
  if (!command && method !== 'item/fileChange/requestApproval') return null;
  if (command && (params.availableDecisions && !params.availableDecisions.includes('accept')
    || params.additionalPermissions || !params.command)) return { decision: 'decline' };
  const text = command ? params.command : params.grantRoot;
  // Never send a credential-shaped command to a push notification or approval card.
  if (text && /(?:\b(?:authorization|password|api[_-]?key|access[_-]?token)\b\s*[:=]|bearer\s+\S+|sk-[\w-]{16,})/i.test(text)) {
    return { decision: 'decline' };
  }
  const { outcome } = await approvals.requestExternalApproval(sessionId, {
    signal, callId: params.itemId, toolName: command ? 'shell' : 'apply_patch',
    ...(command ? { command: text } : {}),
    reason: ['Codex · 仅本次', params.reason || (command ? '请求运行命令' : '请求修改文件'),
      command ? params.cwd : params.grantRoot].filter(Boolean).join('\n'),
  });
  return { decision: outcome === 'allowed-once' ? 'accept' : outcome === 'rejected' ? 'decline' : 'cancel' };
}

module.exports = { answerRequest };
