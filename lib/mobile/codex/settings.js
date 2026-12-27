'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { randomUUID } = require('node:crypto');
const { dshHome } = require('../../shared/paths.js');
const { CodexError } = require('./client.js');

class MobileSettings {
  constructor(file = path.join(dshHome(), 'storages', 'mobile-plugin', 'codex-local.json')) {
    this.file = file;
    this.selections = new Map();
    this.permissions = new Map();
    this.receipts = new Map();
    this.originalDirs = new Map();
    if (file) {
      try {
        const saved = JSON.parse(fs.readFileSync(file, 'utf8'));
        this.selections = new Map(saved.selections);
        this.receipts = new Map(saved.receipts);
        this.originalDirs = new Map(saved.originalDirs);
        for (const [id, mode] of saved.permissions || []) {
          if (isMode(mode)) this.permissions.set(id, mode);
        }
      } catch { /* No saved mobile overrides. */ }
    }
  }

  save() {
    if (!this.file) return;
    const temp = this.file + '.' + randomUUID() + '.tmp';
    try {
      fs.mkdirSync(path.dirname(this.file), { recursive: true });
      fs.writeFileSync(temp, JSON.stringify({
        selections: [...this.selections], receipts: [...this.receipts], originalDirs: [...this.originalDirs],
        permissions: [...this.permissions],
      }), { flag: 'wx', mode: 0o600 });
      fs.renameSync(temp, this.file);
    } catch {
      try { fs.unlinkSync(temp); } catch { /* No partial write. */ }
      throw new CodexError('codex-save', '无法保存本机 Codex 手机端设置。');
    }
  }

  saveChoice(map, id, value) {
    const before = map.get(id);
    map.set(id, value);
    try { this.save(); }
    catch (error) {
      if (before === undefined) map.delete(id);
      else map.set(id, before);
      throw error;
    }
  }

  setPermission(id, mode) {
    if (!isMode(mode)) throw new CodexError('invalid-permission', '未知的 Codex 权限模式。');
    this.saveChoice(this.permissions, id, mode);
  }

  setSelection(id, selection) {
    const before = this.selections.get(id);
    if (before?.model === selection.model && before.reasoningEffort === selection.reasoningEffort) return;
    this.saveChoice(this.selections, id, selection);
  }

  remember(threadId, turnId, index, rpcId) {
    if (!rpcId?.startsWith('mobile:') || rpcId.length > 512) return;
    this.receipts.set(threadId + '/' + turnId + '/' + index, rpcId);
    while (this.receipts.size > 2048) this.receipts.delete(this.receipts.keys().next().value);
    try { this.save(); } catch { /* The turn was accepted. Never retry it for a bookkeeping error. */ }
  }

  receipt(threadId, turnId, index) {
    return this.receipts.get(threadId + '/' + turnId + '/' + index);
  }
}

const modes = new Set(['read-only', 'workspace-write', 'danger-full-access']);
const isMode = value => modes.has(value);

// Map only the three built-in choices. Never accept raw policies, paths or
// network exceptions from a phone. A session choice only affects future turns.
function permissionPolicy(mode, config, trusted) {
  let sandbox = mode || config.policy.sandbox;
  if (!isMode(sandbox) || (sandbox === 'danger-full-access' && !trusted)) sandbox = 'workspace-write';
  const approvalPolicy = sandbox !== 'workspace-write' ? 'never'
    : (mode || !trusted) ? 'on-request' : config.policy.approvalPolicy;
  return { approvalPolicy, approvalsReviewer: 'user', sandbox };
}

function turnPolicy(policy) {
  const { approvalPolicy, approvalsReviewer, sandbox } = policy;
  const sandboxPolicy = sandbox === 'danger-full-access' ? { type: 'dangerFullAccess' }
    : sandbox === 'read-only' ? { type: 'readOnly', networkAccess: false }
      : { type: 'workspaceWrite', writableRoots: [], networkAccess: false,
        excludeTmpdirEnvVar: false, excludeSlashTmp: false };
  return { approvalPolicy, approvalsReviewer, sandboxPolicy };
}

async function loadConfig(client) {
  const { config } = await client.call('config/read', { includeLayers: false });
  // Never copy credentials or provider settings out of the private stdio client.
  const { model, model_reasoning_effort, approval_policy, sandbox_mode } = config;
  return {
    model, effort: model_reasoning_effort,
    policy: {
      approvalPolicy: approval_policy === 'untrusted' || approval_policy === 'never'
        || approval_policy?.granular ? approval_policy : 'on-request',
      approvalsReviewer: 'user',
      sandbox: isMode(sandbox_mode) ? sandbox_mode : 'workspace-write',
    },
  };
}

async function loadModels(client, config) {
  const rows = [];
  let cursor;
  do {
    const page = await client.call('model/list', { limit: 100, cursor, includeHidden: false });
    rows.push(...page.data.filter(row => !row.hidden));
    if (cursor && cursor === page.nextCursor) break;
    cursor = page.nextCursor;
  } while (cursor);
  const models = rows.map(row => ({
    id: row.model || row.id, name: row.displayName || row.model || row.id,
    description: row.description,
    reasoning: {
      efforts: (row.supportedReasoningEfforts || []).map(e => ({
        id: e.reasoningEffort, name: e.reasoningEffort === 'persistent' ? 'Persistent' : e.reasoningEffort,
        description: e.description,
      })),
      defaultEffort: row.defaultReasoningEffort,
    },
  }));
  const fallback = rows.find(row => row.isDefault) || rows[0];
  const model = config.model || fallback?.model || fallback?.id;
  if (!model) throw new CodexError('codex-models', '本机 Codex 尚未配置模型。');
  if (!models.some(row => row.id === model)) models.unshift({ id: model, name: model });
  const defaultModel = { provider: 'codex', model, reasoningEffort: config.effort || fallback?.defaultReasoningEffort };
  return { defaultModel, routable: true, routableProviders: ['codex'],
    groups: [{ id: 'codex', name: 'Codex', models }] };
}

function checkedSelection(catalog, selection) {
  const row = catalog.groups[0].models.find(m => m.id === selection.model);
  const effort = selection.reasoningEffort;
  if (selection.provider !== 'codex' || !row || (effort && !row.reasoning?.efforts.some(e => e.id === effort)
    && !(row.id === catalog.defaultModel.model && effort === catalog.defaultModel.reasoningEffort))) {
    throw new CodexError('session/model-unavailable', '请在 Codex 模型列表中重新选择模型和推理强度。');
  }
  return { provider: 'codex', model: row.id,
    reasoningEffort: effort || row.reasoning?.defaultEffort || catalog.defaultModel.reasoningEffort };
}

module.exports = { MobileSettings, loadConfig, loadModels, checkedSelection, isMode, permissionPolicy, turnPolicy };
