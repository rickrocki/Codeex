'use strict';

// The mobile workspace is not registered with DSH. A client-supplied id must also exist in
// this host's non-archived top-level catalog before any Codex operation.
const WORKSPACE = 'aihub-local-codex';
const projectWorkspace = id => WORKSPACE + '-' + id;
const isWorkspace = id => typeof id === 'string' && (id === WORKSPACE || id.startsWith(WORKSPACE + '-'));
const idPattern = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i;
const isCodex = id => typeof id === 'string' && id.startsWith('codex-');
// Session permissions may only be chosen by a fully trusted paired device.
// This capability is derived from the authenticated record, never the body.
function canChoosePermission(req) {
  const { ALL_PERMISSIONS, hasPermission } = require('../permissions.js');
  return ALL_PERMISSIONS.every(bit => hasPermission(req.__dshRecord, bit));
}
// The private desktop marks its own logical message IDs with the reserved
// desktop-UUID form. Only inspect the initial user receipt of a known turn.
function pilotOrigin(rpcId) {
  if (typeof rpcId !== 'string') return;
  if (rpcId.startsWith('mobile:desktop-') && idPattern.test(rpcId.slice(15))) return 'desktop';
  if (rpcId === 'mobile' || (rpcId.startsWith('mobile:') && rpcId.length > 7)) return 'phone';
}
const sessionOf = id => 'codex-' + id;
const contexts = new WeakMap();
const runtimeOf = ctx => contexts.get(ctx);
// Updating from upstream would replace both local engines. This policy is
// independent of whether the current process actually runs Codex.
const updatesDisabled = () => require('../../../package.json').aihubLocal === true;
const localUpdateError = () => ({ ok: false, error: {
  code: 'local-fork', message: 'Pilot 由本机维护，已关闭官方插件更新。',
} });
const unsupported = () => ({ result: { ok: false, error: {
  code: 'codex-unsupported', message: '此操作暂不适用于 Codex 会话，请在电脑端操作。',
} } });

function register(ctx, runtime) {
  contexts.set(ctx, runtime);
  return () => {
    if (contexts.get(ctx) === runtime) contexts.delete(ctx);
    runtime.dispose();
  };
}

function dispatch(ctx, method, payload, rpcId) {
  return runtimeOf(ctx)?.invoke(method, payload, rpcId) || unsupported();
}

module.exports = { pilotOrigin, WORKSPACE, projectWorkspace, isWorkspace, idPattern, isCodex, sessionOf, register, runtimeOf, dispatch, unsupported, localUpdateError, updatesDisabled, canChoosePermission };
