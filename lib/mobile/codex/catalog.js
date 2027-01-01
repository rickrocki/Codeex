'use strict';

const { idPattern, sessionOf, WORKSPACE } = require('./registry.js');
const { millis, displayUserText } = require('./history.js');
const { CodexError } = require('./client.js');
const { projectIndex } = require('./projects.js');
const fs = require('node:fs');
const path = require('node:path');

const sources = ['cli', 'vscode', 'appServer'];
const missing = () => new CodexError('session-not-found', '找不到此 Codex 会话，请刷新列表。');

function titleOf(thread) {
  return displayUserText(String(thread.name || thread.preview || 'Codex')).replace(/\s+/g, ' ').trim().slice(0, 160);
}

function waitingFor(status) {
  const flags = status?.type === 'active' && status.activeFlags;
  if (!Array.isArray(flags)) return '';
  if (flags.includes('waitingOnApproval')) return 'approval';
  return flags.includes('waitingOnUserInput') ? 'question' : '';
}

class Catalog {
  constructor(client, changed, originalDirs = new Map(), home) {
    this.client = client;
    this.home = home;
    this.projects = new Map();
    this.changed = changed;
    this.rows = new Map();
    this.readAt = 0;
    this.error = null;
    this.refreshing = null;
    this.generation = 0;
    this.revision = 0;
    this.originalDirs = originalDirs;
    this.directoryChecks = new Map();
    this.lookups = new Map();
  }

  // Only ENOENT on a local project enables the read-only recovery option.
  // Permission failures and unavailable shares must not silently change projects.
  async missing(cwd, fresh = false) {
    if (!cwd || !path.isAbsolute(cwd) || cwd.startsWith('\\\\')) return false;
    const last = this.directoryChecks.get(cwd);
    if (!fresh && last && Date.now() - last.at < 60000) return last.promise;
    const promise = fs.promises.stat(cwd).then(() => false, error => error.code === 'ENOENT');
    this.directoryChecks.set(cwd, { at: Date.now(), promise });
    if (this.directoryChecks.size > 2048) this.directoryChecks.delete(this.directoryChecks.keys().next().value);
    return promise;
  }

  async read(onlyId) {
    const rows = new Map();
    let cursor;
    do {
      const response = await this.client.call('thread/list', {
        limit: 100, modelProviders: [], archived: false, useStateDbOnly: true,
        sortKey: 'updated_at', sourceKinds: sources, cursor,
        ...(onlyId && { includedThreadIds: [onlyId] }),
      });
      for (const t of response.data) {
        if (onlyId && t.id !== onlyId) continue;
        if (t.archived || !idPattern.test(t.id) || !sources.includes(t.source) || t.ephemeral || t.parentThreadId) continue;
        rows.set(t.id, {
          id: t.id, title: titleOf(t), cwd: this.originalDirs.get(t.id) || t.cwd, path: t.path, projectId: t.projectId,
          createdAt: millis(t.createdAt, 0), updatedAt: millis(t.updatedAt, 0),
          canSend: t.canAcceptDirectInput !== false, active: t.status?.type === 'active',
          waiting: waitingFor(t.status),
          model: t.model, effort: t.reasoningEffort, blank: !t.preview && !t.name,
        });
      }
      // Older servers can ignore the filter. Never use an unrelated row.
      if (onlyId && rows.has(onlyId)) break;
      if (cursor && response.nextCursor === cursor) throw missing();
      cursor = response.nextCursor;
    } while (cursor);
    // A large workspace often contains thousands of threads in the same folder.
    // Keep per-folder checks and their promises bounded to the distinct paths.
    const dirs=new Map();
    for (const {cwd} of rows.values()) if (!dirs.has(cwd)) dirs.set(cwd, this.missing(cwd));
    await Promise.all([...dirs].map(async ([cwd, check]) => { dirs.set(cwd,await check); }));
    for (const row of rows.values()) row.missing=dirs.get(row.cwd);
    return rows;
  }

  refresh(fresh = false) {
    if (this.refreshing) return this.refreshing;
    if (!fresh && Date.now() - this.readAt < (this.error ? 12000 : 5000)) return Promise.resolve();
    const generation = this.generation;
    const job = Promise.all([this.read(), projectIndex(this.client, this.home)]).then(([rows, index]) => {
      if (generation !== this.generation) return;
      for (const row of rows.values()) row.workspaceId = index.workspaceFor(row, this.rows.get(row.id));
      for (const [id, row] of this.rows) {
        if (row.draft || row.owned) {
          if (rows.has(id)) row.path = rows.get(id).path || row.path;
          rows.set(id, row);
        }
      }
      this.projects = index.projects;
      const signature = JSON.stringify([[...this.projects.values()],
        [...rows.values()].map(t => [t.id, t.title, t.updatedAt, t.missing, t.workspaceId, t.active, t.waiting])]);
      const notify = this.signature !== signature && (this.signature !== undefined || this.firstReadTimedOut);
      // A transient rename can be rolled back to the previous host signature.
      if (signature !== this.signature || this.appliedGeneration !== generation) this.revision++;
      this.appliedGeneration = generation;
      this.signature = signature;
      this.firstReadTimedOut = false;
      this.error = null;
      this.rows = rows;
      // Retry a locked settings snapshot after one second instead of five.
      this.readAt = Date.now() - (index.busy ? 4000 : 0);
      if (notify) this.changed(true);
    }).catch(error => {
      this.error = error instanceof CodexError ? error : new CodexError('codex-unavailable', '暂时无法读取本机 Codex。');
      this.readAt = Date.now();
    }).finally(() => { this.refreshing = null; });
    this.refreshing = job;
    return job;
  }

  // A missing CLI must not stall DSH lists or the common relay worker.
  async waitForRefresh(fresh) {
    let timer;
    // The very first Windows read includes launching the CLI. Under load it
    // can exceed three seconds, and there is no cached list to display yet.
    const timeout = this.rows.size ? 900 : this.signature === undefined ? 5000 : 3000;
    const deadline = new Promise(resolve => {
      timer = setTimeout(() => {
        if (this.signature === undefined) this.firstReadTimedOut = true;
        resolve();
      }, timeout);
      timer.unref?.();
    });
    try { await Promise.race([this.refresh(fresh), deadline]); }
    finally { clearTimeout(timer); }
  }

  async available(fresh) {
    await this.waitForRefresh(fresh);
    return [...this.rows.values()].sort((a, b) => b.updatedAt - a.updatedAt);
  }

  lookup(id, fresh) {
    // Concurrent observers can share a read. A send must start its own check.
    if (fresh) return this.read(id);
    if (this.lookups.has(id)) return this.lookups.get(id);
    const pending = this.read(id).finally(() => this.lookups.delete(id));
    this.lookups.set(id, pending);
    return pending;
  }

  async require(sessionId, fresh = false) {
    const id = sessionId.slice(6);
    if (!idPattern.test(id)) throw missing();
    // A mobile send must revalidate the non-archived top-level thread.
    // Keep that check independent of unrelated projects and catalog pages.
    const known = this.rows.get(id);
    if ((fresh || this.refreshing) && known && !known.draft && !known.owned && !this.error) {
      const generation = this.generation;
      let selected;
      try {
        selected = (await this.lookup(id, fresh)).get(id);
      } catch (error) {
        // Some older app-servers reject unknown parameters.
        if (error.code !== 'codex-rpc') throw error;
      }
      if (selected && this.generation === generation && this.rows.get(id) === known &&
          known.cwd === selected.cwd && known.projectId === selected.projectId &&
          known.path === selected.path) {
        selected.workspaceId = known.workspaceId;
        return selected;
      }
    }
    await this.refresh(fresh);
    if (this.error) throw this.error;
    const row = this.rows.get(id);
    if (!row) throw missing();
    return row;
  }

  touch(row, changes = {}, workspace = false) {
    this.generation++;
    Object.assign(row, changes);
    this.rows.set(row.id, row);
    this.readAt = 0;
    this.changed(workspace);
  }

  async workspaces(fresh, directory, example) {
    const rows = await this.available(fresh);
    const entries = new Map([[WORKSPACE, { workspaceId: WORKSPACE, title: '默认工作区', roots: [directory] }],
      ...this.projects]);
    const groups = new Map([...entries.keys()].map(id => [id, []]));
    for (const row of rows) (groups.get(row.workspaceId) || groups.get(WORKSPACE)).push(row);
    const date = (value, sample) => typeof sample === 'number' ? value : new Date(value).toISOString();
    return [...entries.values()].map(project => {
      const members = groups.get(project.workspaceId);
      const updated = Math.max(project.updated || 0, members[0]?.updatedAt || 0);
      const created = project.created || members.reduce((min, row) => Math.min(min, row.createdAt || row.updatedAt), updated);
      return {
        workspaceId: project.workspaceId,
        title: this.error && !rows.length ? '暂不可用' : project.title,
        path: project.roots[0], createdAt: date(created, example?.createdAt), updatedAt: date(updated, example?.updatedAt),
        sessionIds: members.map(row => sessionOf(row.id)),
      };
    });
  }
}

module.exports = { Catalog, titleOf };
