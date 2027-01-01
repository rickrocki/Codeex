'use strict';

const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { CodexClient, CodexError } = require('./client.js');
const { Desktop, unavailable: noOwner, changed: turnChanged, confirmIdle } = require('./desktop.js');
const { Catalog, titleOf } = require('./catalog.js');
const { createProject, projectName } = require('./projects.js');
const { registerDesktopProject } = require('./desktop-projects.js');
const { sessionOf, isCodex, idPattern, register, unsupported, WORKSPACE, projectWorkspace } = require('./registry.js');
const { Streams } = require('./streams.js');
const { SessionControl } = require('./control.js');
const { answerRequest, supportedCard } = require('./cards.js');
const { AsyncQuestions } = require('./async-questions.js');
const { Predictions } = require('./predictions.js');
const { SessionTitles } = require('./session-titles.js');
const { MobileSettings, loadConfig, loadModels, checkedSelection, permissionPolicy, turnPolicy } = require('./settings.js');
const { loadTranscript, Transcript, userInput, receiptOf, millis, startMillis } = require('./history.js');
const { rolloutFile, readRollout } = require('./rollout.js');
const { CodexImages } = require('./images.js');
const { replyDelta } = require('./reply-images.js');
const { invalidateSessionList, sessionListProjectionOf } = require('../session-cache.js');
const { pendingCardOf } = require('../session-flags.js');
const { recordTurnFromHistory, backfillNeeded, settleBackfill } = require('../completion.js');
const { lastTurnOf } = require('../session-last-turn.js');
const { listSignal } = require('../../shared/list-signal.js');
const { viaChannel } = require('../../shared/via-header.js');

const busy = () => new CodexError('codex-busy', '任务状态正在同步，请稍后重试。');
const ok = value => ({ result: { ok: true, value } });
const failure = error => ({ result: { ok: false, error: error instanceof CodexError
  ? { code: error.code, message: error.message }
  : { code: 'codex-unavailable', message: '本机 Codex 操作失败，请在电脑端检查后重试。' } } });

class CodexRuntime {
  constructor(ctx, { client, home, settingsFile, newCwd, workspaceRoot, desktop, connection, independent = false, localOnly = false } = {}) {
    this.ctx = ctx;
    this.independent = independent;
    this.localOnly = localOnly;
    this.connection = connection || (() => ({}));
    this.extension = { registered: false, opens: 0, reads: 0 };
    this.home = home;
    const documents = path.join(os.homedir(), 'Documents');
    const legacy = path.join(documents, 'AIHub', 'Codex');
    this.workspaceRoot = workspaceRoot || path.join(documents, fs.existsSync(path.join(documents, 'Codeex Workspaces')) ? 'Codeex Workspaces' : 'Pilot Workspaces');
    this.newCwd = newCwd || (fs.existsSync(legacy) ? legacy : path.join(this.workspaceRoot, 'Default'));
    this.creating = new Map();
    this.sidebarWrites = new Map();
    this.desktop = desktop || new Desktop(home);
    this.client = client || new CodexClient({ shared: independent, desktop: this.desktop });
    this.settings = new MobileSettings(settingsFile);
    this.catalog = new Catalog(this.client, workspace => this.changed(workspace), this.settings.originalDirs, home);
    this.titles = new SessionTitles(this.client, this.catalog);
    this.streams = new Streams();
    this.images = new CodexImages();
    this.active = new Map();
    this.desktopStarts = new Map();
    this.locks = new Set();
    this.pendingInputs = new Map();
    this.control = new SessionControl(this);
    this.streams.queueSnapshot = session => this.control.queueItems(session.slice(6));
    this.steered = 0;
    this.cards = new Map();
    this.asyncQuestions = new AsyncQuestions(this);
    this.predictions = new Predictions(this.client, this.desktop, id =>
      !this.disposed && !this.active.has(id) && !this.locks.has(id) && !this.pendingInputs.has(id) &&
      !this.desktop.current?.owners?.has(id) && !pendingCardOf(sessionOf(id)));
    this.cache = new Map();
    // The mirror can visit many more chats than the short-lived UI cache.
    // Keep their small, verified projections independently of live writers.
    this.rollouts = new Map();
    this.rolloutReads = new Map();
    this.rolloutBytes = 0;
    this.config = null;
    this.models = null;
    this.version = 0;
    this.workspaceViews = { built: 0, reads: 0, delivered: 0, confirmed: false };
    this.client.on('notification', (method, params) => this.notify(method, params));
    this.client.on('request', (method, params, send, id) => {
      this.request(method, params, send, id).catch(() => {});
    });
    this.client.on('disconnect', () => this.disconnected());
  }

  changed(workspace) {
    if (this.disposed) return;
    invalidateSessionList(this.ctx);
    const revision = 'codex-' + Date.now() + '-' + (++this.version);
    listSignal.bump(revision);
    if (workspace) listSignal.bumpWorkspaces(revision);
  }

  // A desktop writer can disappear without a mobile stream or a list event.
  // Recheck only previously busy rows, using the existing shared status caches.
  async refreshMonitor(summaries) {
    const passive = summaries.filter(s => s?.running && isCodex(s.sessionId) &&
      !this.active.has(s.sessionId.slice(6)));
    if (!passive.length) return;
    const [, desktop] = await Promise.all([this.catalog.available(false), this.desktop.status()]);
    if (this.disposed || desktop.failed || this.catalog.error || !sessionListProjectionOf(this.ctx).valid) return;
    if (passive.some(s => {
      const id = s.sessionId.slice(6);
      return !this.active.has(id) && !desktop.owners.has(id) && !this.catalog.rows.get(id)?.active;
    })) this.changed(false);
  }

  // Codex skips list previews. A desktop-only turn has no release() callback,
  // so collect its actual final events once, before publishing the idle row.
  async collectFinished(summaries) {
    const ended = summaries.filter(s => s && !s.running && isCodex(s.sessionId) &&
      backfillNeeded(this.ctx, s.sessionId));
    await Promise.all(ended.map(async ({ sessionId }) => {
      const id = sessionId.slice(6);
      const row = this.catalog.rows.get(id);
      if (!row || row.active || this.active.has(id)) return;
      const previous = lastTurnOf(this.ctx, sessionId);
      try {
        const tr = await this.transcript(row, 'completion');
        if (this.disposed || this.active.has(id) || this.catalog.rows.get(id)?.active ||
            tr.turnId || tr.events.at(-1)?.type !== 'turn/end') return;
        recordTurnFromHistory(this.ctx, sessionId, tr.events, false);
        const fact = lastTurnOf(this.ctx, sessionId);
        if (fact && (!previous || fact.endedAt > previous.endedAt)) settleBackfill(this.ctx, sessionId);
      } catch { /* The next monitor read retries a missing or still-flushing tail. */ }
    }));
  }

  async diagnostics() {
    const rows = await this.catalog.available(false);
    const desktop = await this.desktop.status();
    const snapshot = sessionListProjectionOf(this.ctx).rows;
    const listed = snapshot?.filter(row => isCodex(row.base?.sessionId)).length;
    return {
      local: true, ready: !!this.catalog.readAt && !this.catalog.error,
      error: this.catalog.error?.code, sessions: rows.length, running: this.active.size,
      listed, hostSessions: snapshot ? snapshot.length - listed : undefined,
      desktop: { connected: desktop.connected, resumeIdle: Boolean(desktop.starters?.length),
        shared: !!(this.client.shared && this.client.ready && desktop.shared),
        running: desktop.owners.size, steered: this.steered },
      questions: { watching: this.asyncQuestions.watched.size, pending: this.asyncQuestions.sessions.size,
        accepted: this.asyncQuestions.sent.size },
      extension: { ...this.extension },
      workspace: { ...this.workspaceViews },
    };
  }

  async workspaces(fresh, example) {
    const entries = await this.catalog.workspaces(fresh, this.newCwd, example);
    this.workspaceViews.built++;
    this.workspaceViews.members = entries.reduce((n, item) => n + item.sessionIds.length, 0);
    this.workspaceViews.projects = entries.length - 1;
    this.workspaceViews.unassigned = entries[0].sessionIds.length;
    return entries;
  }

  // Only aggregate counts are kept. A conditional read echoing our revision
  // confirms that the requesting client has seen this version of the list.
  noteWorkspaces(req, rev, body) {
    const view = this.workspaceViews;
    view.reads++;
    view.lastRead = Date.now();
    view.via = viaChannel(req) || 'local';
    if (body?.items?.some(item => item.workspaceId === require('./registry.js').WORKSPACE)) {
      view.delivered++;
    }
    if (rev && rev === body?.revision && body?.ok) view.confirmed = true;
  }

  // Desktop tasks can predate this connection. Read only the latest turn
  // header once per writer, without holding up the session list or reading chat.
  desktopStart(id, turnId) {
    const tr = this.cache.get(id)?.value || this.rollouts.get(id)?.result;
    if (turnId && tr?.turnId === turnId && tr.started > 0) return tr.started;
    const prior = this.desktopStarts.get(id);
    if (prior && (!turnId || prior.turnId === turnId)) return prior.started;
    // A separate CLI cannot vouch for the desktop's current writer.
    if (!this.client.shared) return;
    const entry = { turnId };
    this.desktopStarts.set(id, entry);
    setImmediate(async () => {
      if (this.desktopStarts.get(id) !== entry || this.disposed) return;
      try {
        if (this.localOnly) {
          const row = this.catalog.rows.get(id);
          const file = row && await rolloutFile(row,this.home);
          const state = file && await this.localHistory(row,file,(turn,n)=>this.settings.receipt(id,turn,n));
          const local=state?.result;
          if (this.desktopStarts.get(id)!==entry || this.disposed) return;
          if (local?.turnId && local.started && (!turnId || turnId===local.turnId)) {
            entry.turnId=local.turnId;
            entry.started=local.started;
            this.changed(false);
          } else this.desktopStarts.delete(id);
          return;
        }
        const page = await this.client.call('thread/turns/list', {
          threadId: id, sortDirection: 'desc', itemsView: 'notLoaded', limit: 1, deferImages: true,
        });
        if (this.desktopStarts.get(id) !== entry || this.disposed) return;
        const turn = page.data?.[0];
        const started = startMillis(turn?.startedAt);
        if (turn?.id && turn.status === 'inProgress' && (!turnId || turn.id === turnId)) {
          entry.turnId = turn.id;
          entry.started = started;
          this.changed(false);
          return;
        }
      } catch { /* A subsequent list refresh can retry an unavailable header. */ }
      if (this.desktopStarts.get(id) === entry) this.desktopStarts.delete(id);
    });
  }

  async merge(response, query, fresh) {
    const value = response?.result?.value;
    const original = Array.isArray(value) ? value : value?.items;
    if (!response?.result?.ok || !Array.isArray(original)) return response;
    const [rows, desktop] = await Promise.all([this.catalog.available(fresh), this.desktop.status(fresh)]);
    const items = [...original];
    for (const id of this.desktopStarts.keys()) {
      if (this.active.has(id) || (!desktop.owners.has(id) && !this.catalog.rows.get(id)?.active)) this.desktopStarts.delete(id);
    }
    for (const row of rows) {
      const sessionId = sessionOf(row.id);
      if (query !== undefined) {
        if (row.title.toLowerCase().includes(query.toLowerCase())) items.push({ sessionId, snippet: row.title });
        continue;
      }
      const pendingCard = pendingCardOf(sessionId);
      const run = this.active.get(row.id);
      const running = !!run || desktop.owners.has(row.id) || row.active;
      const runningSince = run ? (run.turnId && run.transcript.started)
        : running && this.desktopStart(row.id, desktop.owners.get(row.id)?.turnId);
      items.push({
        sessionId, projections: { values: { title: row.missing ? '【原目录缺失 · 只读续聊】' + row.title : row.title } }, cwd: row.cwd,
        running, ...(runningSince ? { runningSince } : {}), updatedAt: row.updatedAt, blank: row.blank,
        ...(pendingCard ? { pendingCard } : {}),
      });
    }
    return { ...response, result: { ...response.result, value: { ...value, items } } };
  }

  async invoke(method, payload, rpcId) {
    try {
      if (method === 'createWorkspace') return ok(await this.createWorkspace(payload.name));
      if (method === 'create') return ok(await this.create(payload.workspaceId, payload.codexTrusted === true));
      if (payload.parentSessionId) return unsupported();
      if (this.independent && method === 'models' && !payload.sessionId) return ok(await this.options({}));
      // A known live writer has already validated the thread. Control packets
      // must not wait for every other workspace and every historical thread.
      const id = payload.sessionId?.slice(6);
      const direct = method === 'cancel' || method === 'prompt' || method === 'updateQueue';
      const liveRow = direct && (this.active.get(id)?.row ||
        (payload.control && payload.expectedTurnId && this.catalog.rows.get(id)));
      const row = liveRow || await this.catalog.require(payload.sessionId, method === 'prompt' && !payload.control);
      switch (method) {
        case 'history': {
          const tr = await this.transcript(row);
          if (tr.turnId && (this.active.get(row.id)?.turnId === tr.turnId || (this.client.shared && row.active) ||
              (await this.desktop.status()).owners.get(row.id)?.turnId === tr.turnId)) {
            this.asyncQuestions.sync(row, tr);
          }
          const page = tr.page(payload);
          // Tool counters belong to the local index, never to durable event
          // identity, pagination, or the tool invocation payload.
          if (require('../pilot-sync.js').syncOf(this.ctx)) page.toolCounts = tr.activity.tools;
          return ok(page);
        }
        case 'attachment': return ok(await this.images.read(this, row, payload.attachment?.attachmentId));
        case 'models': return ok(await this.options(row));
        case 'selectModel': {
          const selected = checkedSelection(await this.options(row), payload);
          this.settings.setSelection(row.id, selected);
          return ok({ selected });
        }
        case 'prompt': return ok(await this.submit(row, payload, rpcId));
        case 'cancel': return ok(await this.control.stop(row, payload));
        case 'updateQueue': return ok(await this.control.update(row, payload.itemId, payload.action));
        case 'rename': {
          const title = payload.title.trim();
          this.titles.cancel(row.id);
          await this.client.call('thread/name/set', { threadId: row.id, name: title });
          this.catalog.touch(row, { title });
          return ok({ title });
        }
        case 'setPermission': {
          if (payload.codexTrusted !== true) return unsupported();
          if (this.readOnlyPath(row) && payload.permission !== 'read-only') {
            throw new CodexError('codex-cwd', '当前目录不可写，请切换到有效的项目目录。');
          }
          this.settings.setPermission(row.id, payload.permission);
          this.changed(false);
          return ok({ currentValue: payload.permission });
        }
        case 'projections': return ok({ values: { title: row.title,
          permissions: await this.permissionSnapshot(row) } });
        default: return unsupported();
      }
    } catch (error) { return failure(error); }
  }

  async configuration() {
    if (!this.config || Date.now() - this.config.at > 60000) {
      this.config = { at: Date.now(), value: await loadConfig(this.client) };
    }
    return this.config.value;
  }

  async options(row) {
    const config = await this.configuration();
    if (!this.models || Date.now() - this.models.at > 60000) {
      this.models = { at: Date.now(), value: await loadModels(this.client, config) };
    }
    const catalog = this.models.value;
    const original = row.model ? { provider: 'codex', model: row.model, reasoningEffort: row.effort } : null;
    return { ...catalog, current: this.settings.selections.get(row.id) || original || catalog.defaultModel,
      permissions: row.id ? await this.permissionSnapshot(row) : { currentValue: config.policy.sandbox } };
  }

  readOnlyPath(row) {
    return row.missing || !row.cwd || !path.isAbsolute(row.cwd) ||
      [path.parse(row.cwd).root, os.homedir()].some(p => !path.relative(p, row.cwd));
  }

  async permissionSnapshot(row) {
    if (this.readOnlyPath(row)) {
      return { currentValue: 'read-only', options: [{ value: 'read-only', name: '只读' }] };
    }
    return { currentValue: this.settings.permissions.get(row.id) || (await this.configuration()).policy.sandbox };
  }

  syncSidebar(project, threadId) {
    if (!this.independent || this.disposed || !project?.serverId) return;
    // An undefined entry registers the new project. Hold first messages behind
    // it while Desktop owns the write lock. Each write rechecks manual moves.
    const id = project.serverId;
    const pending = this.sidebarWrites.get(id);
    if (pending) { pending.ids.add(threadId); return; }
    const job = { ids: new Set([threadId]) };
    this.sidebarWrites.set(id, job);
    const drain = (attempt = 0) => {
      if (this.disposed) return;
      for (const thread of job.ids) {
        try {
          const saved = registerDesktopProject(this.home, project, thread);
          this.workspaceViews.sidebar = saved === undefined ? 'unavailable' : saved ? 'saved' : 'conflict';
          if (!saved && thread === undefined) break;
        } catch (error) {
          if ([5, 6].includes(error.errcode) && attempt < 3) {
            this.workspaceViews.sidebar = 'pending';
            job.timer = setTimeout(drain, 250 * 3 ** attempt, attempt + 1).unref();
            return;
          }
          this.workspaceViews.sidebar = 'failed';
          break;
        }
        job.ids.delete(thread);
        attempt = 0;
      }
      this.sidebarWrites.delete(id);
    };
    drain();
  }

  async createWorkspace(value) {
    const name = projectName(value);
    const key = name.toLowerCase();
    if (this.creating.has(key)) return this.creating.get(key);
    const job = createProject(this.client, this.workspaceRoot, name).then(({ project, created }) => {
      this.syncSidebar(project);
      const workspaceId = projectWorkspace(project.id);
      // A list read that began before project/create must not erase this entry.
      this.catalog.generation++;
      this.catalog.projects.set(workspaceId, { ...project, workspaceId });
      this.catalog.readAt = 0;
      this.changed(true);
      return { created, workspace: { workspaceId, title: project.title, path: project.roots[0] } };
    }).finally(() => this.creating.delete(key));
    this.creating.set(key, job);
    return job;
  }

  async create(workspaceId = WORKSPACE, trusted = false) {
    let cwd = this.newCwd;
    let project;
    if (workspaceId === WORKSPACE) {
      await fs.promises.mkdir(cwd, { recursive: true });
    } else {
      await this.catalog.refresh(true);
      project = this.catalog.projects.get(workspaceId);
      if (!project || this.catalog.error) throw new CodexError('codex-project', '找不到这个 Codex 项目，请刷新工作区。');
      cwd = project.roots[0];
      if (!(await fs.promises.stat(cwd).catch(() => null))?.isDirectory()) {
        throw new CodexError('codex-cwd', '项目主目录不可用，请先在电脑端检查。');
      }
    }
    const policy = permissionPolicy(null, await this.configuration(), trusted);
    const { thread } = await this.client.call('thread/start', {
      cwd, ...policy, ...(project?.serverId ? { projectId: project.serverId } : {}),
      ...([path.parse(cwd).root, os.homedir()].some(p => !path.relative(p, cwd)) ? { sandbox: 'read-only' } : {}),
    });
    if (!idPattern.test(thread?.id)) throw new CodexError('codex-create', '新建 Codex 会话失败。');
    const row = {
      id: thread.id, title: titleOf(thread), cwd, path: thread.path, workspaceId,
      draft: true, blank: true, canSend: true, updatedAt: millis(thread.createdAt),
    };
    this.catalog.touch(row, {}, true);
    return { sessionId: sessionOf(row.id), cwd: row.cwd };
  }

  async localHistory(row, file, receipt) {
    const pending = this.rolloutReads.get(row.id);
    const read = pending
      ? pending.catch(() => {}).then(() => this.readLocal(row, file, receipt))
      : this.readLocal(row, file, receipt);
    this.rolloutReads.set(row.id, read);
    try { return await read; }
    finally { if (this.rolloutReads.get(row.id) === read) this.rolloutReads.delete(row.id); }
  }

  async readLocal(row, file, receipt) {
    const old = this.rollouts.get(row.id);
    const info = await fs.promises.stat(file);
    if (old?.failed && old.file === file && old.size === info.size && old.mtime === info.mtimeMs &&
        Date.now() < old.retryAt) throw old.failed;
    let state;
    try {
      state = await readRollout(file, row, receipt, false, this.images, old?.result && old);
    } catch (error) {
      state = { file, size: info.size, mtime: info.mtimeMs, retryAt: Date.now() + 15000, failed: error, bytes: 0 };
    }
    if (!this.disposed) {
      const prior = this.rollouts.get(row.id);
      this.rolloutBytes -= prior?.bytes || 0;
      this.rollouts.delete(row.id);
      if (state.bytes === undefined) {
        state.bytes = state.result.events.reduce((sum, e) => {
          const content = (e.data.message || e.data).content || [];
          return sum + 384 + content.reduce((n, b) => n + (b.text?.length || 0) * 2, 0);
        }, 0);
      }
      this.rollouts.set(row.id, state);
      this.rolloutBytes += state.bytes;
      while (this.rollouts.size && (this.rollouts.size > 192 || this.rolloutBytes > 48 * 1024 * 1024)) {
        const key = this.rollouts.keys().next().value;
        this.rolloutBytes -= this.rollouts.get(key).bytes;
        this.rollouts.delete(key);
      }
    }
    if (state.failed) throw state.failed;
    // The desktop owns these turns, so the mobile client will not receive
    // their item notifications. Forward only the verified, visible suffix.
    // A rewritten history must resync just that conversation.
    if (!this.disposed && old?.result && state !== old && !this.active.has(row.id) &&
        !this.locks.has(row.id) && this.asyncQuestions.watched.get(row.id)?.viewers) {
      const sessionId = sessionOf(row.id);
      const before = old.result.events, after = state.result.events;
      const start = Math.max(before.length, old.delivered || 0);
      if (state.rewound || before[0] !== after[0] || after.length < before.length || start + 200 < after.length) {
        this.streams.close(sessionId);
      } else {
        for (let i = start; i < after.length; i++) this.streams.publish(sessionId, after[i]);
      }
    }
    return state;
  }

  async loadHistory(row, receipt, desktopTurn, prior, mode) {
    const delivery = mode === 'delivery';
    const file = await rolloutFile(row, this.home).catch(() => null);
    if (file) {
      let state = await this.localHistory(row, file, receipt);
      // turn/completed can beat the last disk write. Only wait for the
      // matching local tail when the desktop already reports an idle thread.
      // Never retry a send, or treat a timer as evidence of completion.
      if ((delivery || mode === 'completion') && !desktopTurn && !row.active &&
          state.active && Date.now() - state.lastTime < 10000) {
        const expected = state.result.lastTurnId;
        for (const ms of [40, 80, 160, 320]) {
          await new Promise(resolve => setTimeout(resolve, ms));
          state = await this.localHistory(row, file, receipt);
          if (state.result.lastTurnId !== expected) throw turnChanged();
          if (!state.active) break;
        }
      }
      // Old, minimal exports may only contain the attachment log. Never
      // request full turns for a potentially heavy or incomplete large file.
      if (this.localOnly || state.native || state.size > 64 * 1024) {
        const tr = state.result;
        if (delivery && state.offset !== state.size) throw busy();
        if (delivery && desktopTurn && desktopTurn !== tr.turnId) throw turnChanged();
        return delivery ? tr.fork() : tr;
      }
    }
    if (this.localOnly) {
      // A new, empty thread has no rollout yet. Never treat an unavailable
      // existing history as an empty conversation or re-submit its input.
      if (row.draft || row.blank && !desktopTurn && !row.active)
        return new Transcript(undefined,this.images,row.id);
      throw busy();
    }
    // A not-yet-materialized desktop thread can have no local file. Keep
    // the live connection free of unbounded tool output in that case too.
    const view = !file && this.independent ? 'summary' : 'full';
    try { return await loadTranscript(this.client, row.id, receipt, desktopTurn, this.images, prior, view); }
    catch (error) {
      const state = this.rollouts.get(row.id);
      if (error.code !== 'codex-rpc' || !state?.result || state.file !== file) throw error;
      return delivery ? state.result.fork() : state.result;
    }
  }

  async transcript(row, fresh = false) {
    const run = this.active.get(row.id);
    if (run) return run.transcript;
    if (row.draft) return new Transcript(undefined, this.images, row.id);
    const desktopTurn = (await this.desktop.status()).owners.get(row.id)?.turnId;
    if (this.active.has(row.id)) return this.active.get(row.id).transcript;
    const hit = this.cache.get(row.id);
    // The state database trails turn/completed and stores seconds. Keep the
    // just-delivered tail for reconnects until the persisted index catches up.
    // An active shared turn without a pipe owner has no live cache invalidation
    // after reconnect. Read it from the shared server until a listener returns.
    const unobserved = this.client.shared && row.active && !desktopTurn;
    const sameWriter = hit && hit.desktopTurn === desktopTurn && hit.path === row.path;
    // Sending must recheck the live turn after the last queued input. Passive
    // observers can share a read even when bypassing the normal cache TTL.
    const delivery = fresh === 'delivery';
    if (!delivery && sameWriter && hit.loading && hit.updatedAt === row.updatedAt &&
        (fresh !== 'completion' || hit.settling)) return hit.promise;
    const ttl = desktopTurn || (row.path && !hit?.committed) ? 900 : 15000;
    if (!fresh && !unobserved && sameWriter && Date.now() - hit.at < ttl
      && (hit.updatedAt === row.updatedAt || (hit.committed && row.updatedAt <= hit.updatedAt))) return hit.promise;
    const receipt = (turnId, index) => this.settings.receipt(row.id, turnId, index);
    const prior = !delivery && sameWriter && desktopTurn ? hit.value : null;
    const promise = this.loadHistory(row, receipt, desktopTurn, prior, fresh);
    this.cache.delete(row.id);
    const entry = { at: Date.now(), updatedAt: row.updatedAt, promise, desktopTurn, path: row.path,
      loading: true, settling: fresh === 'completion' };
    this.cache.set(row.id, entry);
    while (this.cache.size > 12) this.cache.delete(this.cache.keys().next().value);
    try {
      entry.value = await promise;
      entry.loading = false;
      return entry.value;
    }
    catch (error) {
      if (this.cache.get(row.id)?.promise === promise) this.cache.delete(row.id);
      throw error;
    }
  }

  async activity(sessionId, query, signal, allowSample = false) {
    const resume = query.get('resume') === '1';
    const row = await this.catalog.require(sessionId);
    const run = this.active.get(row.id);
    const owner = !run && (await this.desktop.status()).owners.get(row.id);
    const hit = this.cache.get(row.id);
    // The ordinary chat watcher refreshes persisted Desktop turns. Reuse that
    // read instead of decoding the entire rollout on every status request.
    // On a healthy return the catalog already checked the persisted revision.
    // Do not replay every page of a long idle thread just because the ordinary
    // transcript cache aged out while the phone was in the background.
    const unchanged = resume && hit && hit.path === row.path && !owner && !row.active && !hit.desktopTurn &&
      (hit.updatedAt === row.updatedAt || (hit.committed && row.updatedAt <= hit.updatedAt));
    const tr = run?.transcript || await (unchanged || (owner && hit?.desktopTurn === owner.turnId && Date.now() - hit.at < 12000)
      ? hit.promise : this.transcript(row));
    const since = Number(query.get('since'));
    const before = Number(query.get('before'));
    const from = Number(query.get('from')) || 1;
    const wantsPrediction = !before && query.get('prediction') === '1';
    if (run && !before && !resume) await tr.activity.wait(since, signal);
    const running = !!tr.turnId && (this.active.get(row.id)?.transcript === tr || owner?.turnId === tr.turnId ||
      (this.client.shared && row.active));
    const page = tr.activity.page(from, before, running, owner);
    if (!before && query.get('control') === '1') page.control = this.control.snapshot(row.id, tr, running);
    // A passive desktop turn has no token stream on this connection. Share
    // just its boundary through the existing, authenticated activity poll.
    if (running && !before && !tr.pending().length && !pendingCardOf(sessionId)) {
      const last = tr.events.at(-1);
      if (last?.data.codeexFinal === last?.seq && last?.type === 'assistant/message') {
        page.finalAnswer = { turn: tr.turn, seq: last.seq };
      } else if (tr.finalItem || (owner?.turnId === tr.turnId && owner?.activity?.type === 'finalAnswer')) {
        page.finalAnswer = { turn: tr.turn, seq: tr.events.length + 1 };
      }
    }
    if (resume) {
      page.lastSeq = tr.events.findLast(e => e.type === 'user/message' || e.type === 'assistant/message')?.seq || 0;
      page.pending = !!pendingCardOf(sessionId);
    }
    if (!running && wantsPrediction && !signal.aborted) {
      // A completion can arrive before the desktop status cache or the
      // rollout tail. Keep the existing Android observer polling through it.
      const prediction = owner || row.active || tr.turnId ? { pending: true }
        : await this.predictions.read(row, tr, { allowSample, signal, since: resume || run ? 0 : since });
      if (prediction && !this.active.has(row.id) && !signal.aborted) page.composer = prediction;
    }
    for (const entry of page.items) {
      const message = tr.events[entry.seq - 1].data;
      entry.id = message.message?.id || message.id;
    }
    return page;
  }

  async submit(row, payload, rpcId, question) {
    // Preserve arrival order if a follow-up arrives before turn/start returns.
    const last = this.pendingInputs.get(row.id);
    const next = (last || Promise.resolve()).catch(() => {}).then(() => this.prompt(row, payload, rpcId, question));
    this.pendingInputs.set(row.id, next);
    try { return await next; }
    finally { if (this.pendingInputs.get(row.id) === next) this.pendingInputs.delete(row.id); }
  }

  async prompt(row, payload, rpcId, question) {
    if (!row.canSend || this.locks.has(row.id)) throw busy();
    this.locks.add(row.id);
    try {
      const input = userInput(payload.content);
      const ids = receiptOf(rpcId) ? { clientUserMessageId: rpcId } : {};
      const previous = this.settings.selections.get(row.id);
      const select = payload.modelSelection && !(payload.control && payload.mode === 'steer');
      const selection = select
        ? checkedSelection(await this.options(row), payload.modelSelection) : previous;
      // Keep the request's choice across awaits. A later explicit selection
      // is for the next turn and must survive completion of this request.
      const rememberSelection = () => {
        if (select && previous === this.settings.selections.get(row.id))
          this.settings.setSelection(row.id, selection);
      };
      const active = this.active.get(row.id);
      // A card may only steer its original, still-pending turn. In particular,
      // never turn a stale answer into a new prompt after a desktop restart.
      if (question) {
        const current = active?.transcript || await this.transcript(row, 'delivery');
        const pending = current.pending().find(p => p.callId === question.callId && p.turnId === question.turnId);
        if (!pending || JSON.stringify(pending.rows) !== JSON.stringify(question.rows) ||
            (active && active.turnId !== question.turnId)) throw turnChanged();
      }
      // The screen binds explicit actions to the turn it actually displayed.
      // Old clients used "queue" as their default send even when steering.
      const explicit = payload.control && (payload.mode === 'queue' || payload.mode === 'steer');
      const expected = question?.turnId || (payload.control ? payload.expectedTurnId || (explicit ? '' : undefined) : undefined);
      const target = await this.control.resolve(row, expected, !!question || !!explicit);
      if (target) {
        if (payload.afterTurnId || payload.desktopStartOnly) throw turnChanged();
        if (payload.control && payload.mode === 'queue') return this.control.enqueue(row, target, payload, rpcId);
        rememberSelection();
        return await this.control.insert(row, target, input, rpcId);
      }
      if (question || explicit) throw turnChanged();
      const transcript = await this.transcript(row, 'delivery');
      if (payload.afterTurnId && (transcript.lastTurnId !== payload.afterTurnId || transcript.turnId ||
          transcript.events.at(-1)?.data?.reason?.kind !== 'completed')) throw turnChanged();
      if (ids.clientUserMessageId && transcript.events.some(e => e.data?.source?.rpcId === rpcId)) return {};
      rememberSelection();
      const config = await this.configuration();
      const selected = this.settings.permissions.get(row.id);
      const policy = permissionPolicy(selected, config, payload.codexTrusted === true);
      if (this.readOnlyPath(row)) Object.assign(policy, { sandbox: 'read-only', approvalPolicy: 'never' });
      if (!row.draft) {
        // A separate app-server sees a desktop-owned in-progress turn as interrupted.
        // Check the actual persisted turn boundary before resuming the same id.
        const file = await rolloutFile(row, this.home);
        if (file) {
          const state = await this.localHistory(row, file, (turn, index) => this.settings.receipt(row.id, turn, index));
          if (state.active && Date.now() - state.lastTime < 30 * 60000) throw noOwner();
          if (state.offset !== state.size) throw busy();
          if (state.native && (state.result.lastTurnId !== transcript.lastTurnId ||
              state.result.events.length !== transcript.events.length)) throw turnChanged();
        }
        if (transcript.turnId) throw noOwner();
        const check = await confirmIdle(this.desktop, row.id);
        const missing = await this.catalog.missing(row.cwd, true);
        if (missing) Object.assign(policy, { sandbox: 'read-only', approvalPolicy: 'never' });
        if (!row.cwd || !path.isAbsolute(row.cwd) || (!missing && !(await fs.promises.stat(row.cwd).catch(() => null))?.isDirectory())) {
          throw new CodexError('codex-cwd', '无法访问原项目目录，请在电脑端检查连接和权限。');
        }
        const cwd = missing ? path.join(this.newCwd, 'ReadOnly', row.id) : path.resolve(row.cwd);
        if (missing) {
          // Do not recreate a deleted project. Remember the real location so a
          // restored project takes priority even if Codex records the temporary cwd.
          this.settings.originalDirs.set(row.id, row.cwd);
          this.settings.save();
          await fs.promises.mkdir(cwd, { recursive: true });
        }
        const sensitive = [path.parse(cwd).root, os.homedir()].some(p => !path.relative(p, cwd));
        // A completed Desktop thread can retain its writer indefinitely.
        // Reuse that writer only after matching the thread and last turn.
        // Never fall back to another writer after attempting a delivery.
        if (!(this.client.shared && check.shared) && !missing && !sensitive &&
            transcript.lastTurnId && check.starters?.length) {
          const name = await this.desktop.idleOwner(row.id);
          if (name) return await this.continueDesktop(row, transcript, name, input, rpcId, policy, selection);
        }
        const resumed = await this.client.call('thread/resume', {
          threadId: row.id, excludeTurns: true, cwd, ...policy, ...(sensitive ? { sandbox: 'read-only' } : {}),
          ...(missing ? { sandbox: 'read-only', approvalPolicy: 'never' } : {}),
        });
        if (resumed.thread?.id !== row.id || resumed.thread.status?.type === 'active') throw busy();
        if (missing && (resumed.sandbox?.type !== 'readOnly' || resumed.approvalPolicy !== 'never')) {
          throw new CodexError('codex-cwd', '本机未能启用只读模式，请恢复原项目目录后再继续。');
        }
      }
      const run = { row, transcript, receipts: [rpcId], users: 0, turnId: null, newThread: !!row.draft };
      run.autoTitle = run.newThread && payload.autoTitle === true;
      transcript.emit = event => this.streams.publish(sessionOf(row.id), event);
      this.active.set(row.id, run);
      this.catalog.touch(row, { owned: true, updatedAt: Date.now() });
      try {
        const { turn } = await this.client.call('turn/start', {
          threadId: row.id, input, ...ids,
          ...(selection ? { model: selection.model, effort: selection.reasoningEffort } : {}),
          ...turnPolicy(policy),
        });
        if (this.active.get(row.id) === run && !run.turnId) this.begin(run, turn);
        run.accepted = true;
        this.titles.start(run);
      } catch (error) {
        if (this.active.get(row.id) === run && !run.turnId) this.release(run);
        throw error;
      }
      return payload.afterTurnId || payload.control ? { turnId: run.turnId, delivery: 'started' } : {};
    } finally { this.locks.delete(row.id); }
  }

  async continueDesktop(row, transcript, name, input, rpcId, policy, selection) {
    const run = { row, transcript, receipts: [rpcId], users: 0, turnId: null };
    const reply = await this.desktop.start(name, row.id, transcript.lastTurnId, input,
      receiptOf(rpcId) ? rpcId : undefined, selection, {
        begin: (owner, startedAt, close) => {
          if (this.disposed) return close();
          run.desktopOwner = owner;
          run.close = close;
          transcript.emit = event => this.streams.publish(sessionOf(row.id), event);
          this.active.set(row.id, run);
          this.catalog.touch(row, { owned: true, updatedAt: Date.now() });
          this.begin(run, { id: owner.turnId, startedAt });
        },
        notify: (method, p) => {
          if (this.active.get(row.id) === run) this.notify(method, p);
        },
        close: () => {
          if (this.active.get(row.id) !== run) return;
          this.detach(run);
        },
      }, policy.sandbox);
    if (reply.duplicate) this.cache.delete(row.id);
    return { turnId: run.turnId || reply.turnId, delivery: 'started' };
  }

  begin(run, turn) {
    this.predictions.clear(run.row.id);
    run.turnId = turn.id;
    run.transcript.start(turn);
    this.settings.remember(run.row.id, turn.id, 0, run.receipts[0]);
    this.catalog.touch(run.row, { blank: false, draft: false, updatedAt: Date.now() }, true);
  }

  notify(method, p) {
    if (this.disposed) return;
    if (method === 'turn/started') this.predictions.clear(p.threadId);
    if (method === 'thread/name/updated' && p.threadName) {
      this.titles.cancel(p.threadId);
      const row = this.catalog.rows.get(p.threadId);
      if (row) this.catalog.touch(row, { title: titleOf({ name: p.threadName }) });
      return;
    }
    if (method === 'project/changed' || method === 'thread/project/updated') {
      this.catalog.generation++;
      this.catalog.readAt = 0;
      this.changed(true);
      return;
    }
    if (method === 'serverRequest/resolved') {
      this.cards.get(p.requestId)?.controller.abort();
      return;
    }
    const run = this.active.get(p.threadId);
    if (!run) {
      if (method === 'turn/started' || method === 'turn/completed' ||
          (method === 'thread/status/changed' && p.status?.type === 'idle')) {
        for (const card of this.cards.values()) {
          if (card.external === p.threadId && (method === 'thread/status/changed' ||
              (method === 'turn/started' ? card.turn !== p.turn?.id : card.turn === p.turn?.id))) card.controller.abort();
        }
      }
      if ((method === 'turn/completed' || method === 'turn/started' || method === 'thread/status/changed') &&
          this.catalog.rows.has(p.threadId)) {
        const started = method === 'turn/started' && startMillis(p.turn?.startedAt);
        if (p.turn?.id && started) {
          this.desktopStarts.set(p.threadId, { turnId: p.turn.id, started });
        } else if (method !== 'thread/status/changed' || p.status?.type !== 'active') {
          this.desktopStarts.delete(p.threadId);
        }
        this.catalog.readAt = 0;
        if (method === 'turn/started' || !this.cache.get(p.threadId)?.committed) this.cache.delete(p.threadId);
        this.changed(false);
      }
      return;
    }
    if (method === 'turn/started') {
      if (!run.turnId) this.begin(run, p.turn);
      return;
    }
    const tr = run.transcript;
    if (method === 'turn/completed' && p.turn?.id === run.turnId) {
      tr.finish(p.turn);
      this.release(run, p.turn.status === 'completed');
      return;
    }
    if (!run.turnId || p.turnId !== run.turnId) return;
    if (method === 'pilot/connection') {
      tr.activity.connection(p.reconnecting === true);
      return;
    }
    if (method === 'error') {
      const info = p.error?.codexErrorInfo;
      const network = info?.responseStreamDisconnected != null || info?.responseStreamConnectionFailed != null ||
        info?.httpConnectionFailed != null || /reconnecting|waiting for (?:the )?network|重新连接|等待网络恢复/i.test(p.error?.message || '');
      tr.activity.connection(p.willRetry === true && network);
      return;
    }
    if (method === 'item/started' || method === 'item/completed' || method === 'item/agentMessage/delta' ||
        method.startsWith('item/reasoning/')) tr.activity.connection(false);
    if (method === 'item/started' && !tr.items.has(p.item?.id)) {
      const item = p.item;
      if (item?.id && (item.type === 'finalAnswer' || (item.type === 'agentMessage' &&
          (item.phase === 'final_answer' || item.channel === 'final')))) {
        tr.finalItem = item.id;
        tr.activity.changed();
      } else tr.activity.begin(item);
    }
    if (method === 'item/agentMessage/delta') {
      const text = replyDelta(run, p.delta);
      run.preview = ((run.preview || '') + text).slice(-24000);
      tr.delta(text, p.itemId);
    }
    if (method === 'item/completed') {
      if (p.item?.type === 'agentMessage') {
        run.preview = '';
        run.markupTail = '';
      }
      const user = p.item?.type === 'userMessage';
      if (user && p.item.id && tr.items.has(p.item.id)) return;
      // Two clients can interleave inputs. Only older single-writer servers
      // without client ids need the positional fallback.
      const rpcId = user ? p.item.clientId || (this.client.shared ? null : run.receipts[run.users]) : null;
      if (user) {
        if (run.users > 0) this.settings.remember(p.threadId, p.turnId, run.users, rpcId);
        run.users++;
        if (run.newThread && run.users === 1) {
          this.syncSidebar(this.catalog.projects.get(run.row.workspaceId), run.row.id);
        }
        if (tr.turn === 1 && run.users === 1 && run.row.title === 'Codex') {
          // A preview must not claim the saved name before generation.
          const preview = titleOf({ preview: p.item.content?.find(b => b.type === 'text')?.text });
          this.catalog.touch(run.row, { title: preview, updatedAt: Date.now() }, true);
        }
        // The catalog can replace the draft label with a preview before the
        // first item arrives. Generation still checks the saved name before writing.
        if (run.autoTitle && run.users === 1 && tr.turn === 1) {
          run.firstMessage = true;
          this.titles.start(run);
        }
      }
      tr.item(p.item, Date.now(), rpcId);
      if (tr.finalItem && (user || p.item?.id === tr.finalItem)) tr.finalItem = null;
      if (user || p.item?.questions?.length) this.asyncQuestions.sync(run.row, tr);
    }
  }

  async request(method, params, send, id) {
    const run = this.active.get(params.threadId);
    const reject = () => send(null, { code: -32601, message: 'Unsupported mobile request' });
    const shared = !run && this.client.shared;
    if (this.disposed || !params.turnId || (!shared && params.turnId !== run?.turnId) || this.cards.has(id)) {
      if (!this.client.shared) reject();
      return;
    }
    // Shared requests belong to a specific server socket. Never forge a reply
    // from a transcript or send an automatic decline to another client's task.
    if (shared && (!idPattern.test(params.threadId) || !params.itemId ||
        !(method === 'item/tool/requestUserInput' || method.endsWith('/requestApproval')))) return;
    const controller = new AbortController();
    const card = { run, controller, ...(shared && { external: params.threadId, turn: params.turnId,
      kind: method === 'item/tool/requestUserInput' ? 'question' : 'approval' }) };
    this.cards.set(id, card);
    try {
      if (shared) {
        // Register first so a resolution from Codex during either read wins.
        this.changed(false);
        let verified = false;
        if (supportedCard(method, params)) {
          try {
            const row = await this.catalog.require(sessionOf(params.threadId), true);
            const target = await this.control.resolve(row, params.turnId, true);
            verified = !target.local && !this.active.has(params.threadId);
          } catch { /* Show only the waiting hint when ownership cannot be verified. */ }
        }
        if (controller.signal.aborted || this.disposed) return;
        if (!verified) {
          await new Promise(resolve => controller.signal.addEventListener('abort', resolve, { once: true }));
          return;
        }
      }
      const response = answerRequest(method, params, sessionOf(params.threadId), controller.signal);
      this.changed(false);
      const value = await response;
      if (!controller.signal.aborted) {
        if (value) send(value);
        else reject();
      }
    } finally {
      if (this.cards.get(id) === card) this.cards.delete(id);
      this.changed(false);
    }
  }

  release(run, completed = false) {
    for (const card of this.cards.values()) if (card.run === run) card.controller.abort();
    const { row, transcript } = run;
    this.active.delete(row.id);
    const local = this.rollouts.get(row.id);
    if (local) local.delivered = transcript.events.length;
    this.asyncQuestions.clear(row.id);
    transcript.emit = () => {};
    const now = Date.now();
    this.cache.set(row.id, { committed: true, path: row.path, at: now, updatedAt: now, promise: Promise.resolve(transcript) });
    while (this.cache.size > 12) this.cache.delete(this.cache.keys().next().value);
    recordTurnFromHistory(this.ctx, sessionOf(row.id), transcript.events, false);
    this.catalog.touch(row, { owned: false, active: false, updatedAt: now }, true);
    if (run.desktopOwner) run.close();
    else if (!this.disposed && !row.draft && this.client.ready) {
      const unsubscribe = () => {
        if (!this.disposed && this.client.ready && !this.active.has(row.id) && !this.locks.has(row.id))
          this.client.call('thread/unsubscribe', { threadId: row.id }).catch(() => {});
      };
      if (completed && run.turnId && transcript.events.at(-2)?.type === 'assistant/message') {
        this.predictions.arm(row.id, run.turnId, unsubscribe);
      } else unsubscribe();
    }
  }

  // Disconnected observers cannot infer that Desktop stopped working.
  detach(run) {
    const { row } = run;
    for (const card of this.cards.values()) if (card.run === run) card.controller.abort();
    this.active.delete(row.id);
    this.cache.delete(row.id);
    this.asyncQuestions.clear(row.id);
    this.catalog.touch(row, { owned: false, updatedAt: Date.now() }, true);
    this.streams.close(sessionOf(row.id));
  }

  disconnected() {
    for (const card of this.cards.values()) if (card.external) card.controller.abort();
    this.desktopStarts.clear();
    this.titles.clear();
    this.predictions.dispose();
    this.config = this.models = null;
    for (const run of [...this.active.values()]) {
      if (run.desktopOwner) continue;
      if (this.client.shared) {
        this.detach(run);
        continue;
      }
      if (run.turnId) run.transcript.finish({ id: run.turnId, status: 'failed', completedAt: Date.now() / 1000 });
      this.release(run);
    }
    for (const [id, row] of this.catalog.rows) if (row.draft) this.catalog.rows.delete(id);
    this.catalog.readAt = 0;
    this.streams.close();
    this.changed(true);
  }

  dispose() {
    this.disposed = true;
    this.titles.clear();
    this.control.dispose();
    for (const job of this.sidebarWrites.values()) clearTimeout(job.timer);
    this.sidebarWrites.clear();
    for (const run of this.active.values()) run.close?.();
    this.asyncQuestions.dispose();
    this.predictions.dispose();
    for (const card of this.cards.values()) card.controller.abort();
    this.streams.close();
    this.desktopStarts.clear();
    this.cache.clear();
    this.rollouts.clear();
    this.rolloutBytes = 0;
    this.client.dispose();
  }
}

function installCodex(ctx, options) {
  return register(ctx, new CodexRuntime(ctx, options));
}

function installStandalone(ctx, options, state) {
  const { relayAddressesOf } = require('../../relay/core.js');
  return installCodex(ctx, {
    ...options, independent: true,
    connection: () => ({
      name: state.name, relayUrls: relayAddressesOf(state).relayUrls,
      publicRelayUrl: state.publicRelayUrl, publicRelayConnected: state.publicRelayConnected,
    }),
  });
}

module.exports = { CodexRuntime, installCodex, installStandalone };
