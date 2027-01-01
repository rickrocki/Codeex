'use strict';

// Per host and per pairing. Only an authenticated, authoritative response can
// advance a device cursor. A missing/corrupt cache must never block live reads.
const path = require('node:path');
const { randomUUID, createHash } = require('node:crypto');
const { dshHome } = require('../shared/paths.js');
const stores = new WeakMap();
const digest = value => createHash('sha256').update(value).digest('hex');
const MAX_CHANGES = 4096;
// Incoming RPC windows and retained message count are independent.
const HEAD = 200;
const { project, messageLimit } = require('./pilot-messages.js');

class PilotStore {
  constructor(file) {
    const { DatabaseSync } = require('node:sqlite');
    this.db = new DatabaseSync(file);
    this.db.exec(`
      PRAGMA busy_timeout=250;
      PRAGMA journal_mode=WAL;
      PRAGMA synchronous=NORMAL;
      CREATE TABLE IF NOT EXISTS catalog(scope TEXT PRIMARY KEY, epoch TEXT, revision INTEGER,
        floor INTEGER, signature TEXT, ordering TEXT);
      CREATE TABLE IF NOT EXISTS entries(scope TEXT, id TEXT, revision INTEGER, content TEXT,
        PRIMARY KEY(scope,id));
      CREATE TABLE IF NOT EXISTS changes(revision INTEGER PRIMARY KEY AUTOINCREMENT, scope TEXT,
        id TEXT, operation TEXT);
      CREATE TABLE IF NOT EXISTS history(id TEXT PRIMARY KEY, generation TEXT, lastSeq INTEGER,
        signature TEXT, content TEXT, updated INTEGER);
    `);
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS messages(id TEXT, seq INTEGER, time INTEGER, role TEXT, text TEXT,
        tools TEXT, files TEXT, PRIMARY KEY(id,seq));
    `);
    // Pre-release databases contained raw event JSON. Only derived data is
    // invalidated, and changing the epoch forces a safe client reconciliation.
    if (!this.db.prepare('PRAGMA user_version').get().user_version) {
      this.db.exec(`PRAGMA secure_delete=ON; BEGIN IMMEDIATE;
        DELETE FROM history; DELETE FROM catalog; DELETE FROM entries; DELETE FROM changes;
        PRAGMA user_version=2; COMMIT; PRAGMA wal_checkpoint(TRUNCATE);`);
    }
    // v2 user rows did not retain source.kind. Rebuild those derived rows
    // from the Harness on demand, keeping Codex and all host history intact.
    if (this.db.prepare('PRAGMA user_version').get().user_version === 2) {
      this.db.exec(`BEGIN IMMEDIATE;
        DELETE FROM messages WHERE role='user' AND id NOT GLOB 'codex-*';
        UPDATE history SET signature=NULL WHERE id NOT GLOB 'codex-*';
        PRAGMA user_version=3; COMMIT;`);
    }
    this.statements = new Map();
    this.fresh = new Map();
  }
  sql(query) {
    if (!this.statements.has(query)) this.statements.set(query, this.db.prepare(query));
    return this.statements.get(query);
  }
  transaction(fn) {
    this.db.exec('BEGIN IMMEDIATE');
    try {
      const result = fn();
      this.db.exec('COMMIT');
      return result;
    } catch (error) {
      this.db.exec('ROLLBACK');
      throw error;
    }
  }
  change(scope, id, op) {
    const revision = this.sql('INSERT INTO changes(scope,id,operation) VALUES(?,?,?)')
      .run(scope, id, op).lastInsertRowid;
    if (revision % 128 === 0) {
      const cutoff = revision - MAX_CHANGES;
      // Never expire a quiet pairing because another phone is active.
      this.sql(`UPDATE catalog SET floor=max(floor,coalesce(
        (SELECT max(revision) FROM changes WHERE changes.scope=catalog.scope AND revision<=?),0))`).run(cutoff);
      this.sql('DELETE FROM changes WHERE revision<=?').run(cutoff);
      this.sql('DELETE FROM entries WHERE content IS NULL AND revision<=?').run(cutoff);
    }
    return revision;
  }
  catalog(scope, body, since) {
    if (!body?.ok || body.stale || body.hasMore || !Array.isArray(body.items) ||
        (!body.items.length && !body.emptyConfirmed)) return body;
    const ids = body.items.map(row => row?.sessionId);
    if (ids.some(id => !id || typeof id !== 'string') || ids.length !== new Set(ids).size) return body;
    const signature = digest(JSON.stringify(body.items));
    const ordering = JSON.stringify(ids);
    return this.transaction(() => {
      let state = this.sql('SELECT * FROM catalog WHERE scope=?').get(scope);
      if (!state || state.signature !== signature) {
        const prior = new Map(this.sql('SELECT id,content FROM entries WHERE scope=? AND content IS NOT NULL')
          .all(scope).map(row => [row.id, row.content]));
        const save = this.sql('INSERT OR REPLACE INTO entries VALUES(?,?,?,?)');
        let revision = state?.revision || 0;
        for (const row of body.items) {
          // Only persist directory metadata. Device-specific cards are reconstructed on read.
          const value = JSON.stringify({title:row.title, workspaceId:row.workspaceId,
            updatedAt:row.updatedAt, fingerprint:digest(JSON.stringify(row))});
          if (prior.get(row.sessionId) !== value) {
            revision = this.change(scope, row.sessionId, 'upsert');
            save.run(scope, row.sessionId, revision, value);
          }
          prior.delete(row.sessionId);
        }
        for (const id of prior.keys()) {
          revision = this.change(scope, id, 'remove');
          save.run(scope, id, revision, null);
          if (scope === 'host') {
            this.sql('DELETE FROM history WHERE id=?').run(id);
            this.sql('DELETE FROM messages WHERE id=?').run(id);
            this.fresh.delete(id);
          }
        }
        if (!state || state.ordering !== ordering) revision = this.change(scope, '', 'order');
        const floor = this.sql('SELECT floor FROM catalog WHERE scope=?').get(scope)?.floor || 0;
        this.sql('INSERT OR REPLACE INTO catalog VALUES(?,?,?,?,?,?)')
          .run(scope, state?.epoch || randomUUID(), revision, floor, signature, ordering);
        state = this.sql('SELECT * FROM catalog WHERE scope=?').get(scope);
      }
      const cursor = state.epoch + '.' + state.revision;
      if (scope === 'host') return cursor;
      const [epoch, n] = (since || '').split('.');
      const base = Number(n);
      if (epoch !== state.epoch || !Number.isSafeInteger(base) || base < state.floor || base > state.revision) {
        return { ...body, pilot: { cursor, reset: true } };
      }
      const rows = this.sql('SELECT id,content FROM entries WHERE scope=? AND revision>?').all(scope, base);
      const removed = rows.filter(row => row.content == null).map(row => row.id);
      const reordered = this.sql("SELECT 1 FROM changes WHERE scope=? AND revision>? AND operation='order' LIMIT 1")
        .get(scope, base);
      const updated = new Set(rows.filter(row => row.content != null).map(row => row.id));
      return { ...body, items: body.items.filter(row => updated.has(row.sessionId)),
        pilot: { cursor, base: since, removed, ...(reordered ? { order: ids } : {}) } };
    });
  }
  saveMessages(id, rows, before = null) {
    const save = this.sql('INSERT OR REPLACE INTO messages VALUES(?,?,?,?,?,?,?)');
    for (const row of rows) {
      if (Number.isSafeInteger(row.seq) && (before == null || row.seq < before))
        save.run(id,row.seq,row.time,row.role,row.text,row.tools,row.files);
    }
    this.sql(`DELETE FROM messages WHERE id=? AND seq < (
      SELECT seq FROM messages WHERE id=? AND role IN ('assistant','user')
      ORDER BY seq DESC LIMIT 1 OFFSET ?)`).run(id,id,messageLimit-1);
  }
  page(id, events, before, counts, projected) {
    if (Array.isArray(events) && Number.isSafeInteger(before)) this.transaction(() => this.saveMessages(id,projected ?? project(events,counts),before));
  }
  // Sequence numbers can be reused after a rollback. Compare the overlapping
  // records, including their content, before accepting an incremental read.
  history(id, events, hasMore, counts, projected) {
    if (!Array.isArray(events) || (!events.length && hasMore)) return null;
    const rows = events.slice(-HEAD).map(row => row.event || row);
    if (!rows.every(row => Number.isSafeInteger(row.seq))) return null;
    const lastSeq = rows.at(-1)?.seq || 0;
    const content = JSON.stringify(rows.map(({seq, ...event}) =>
      ({ seq, digest: digest(JSON.stringify(event)) })));
    const summary = projected ?? project(events,counts);
    const signature = digest(content + JSON.stringify(summary.map(r=>r.tools)));
    const previous = this.sql('SELECT generation,lastSeq,signature FROM history WHERE id=?').get(id);
    const remember = generation => {
      // A brief in-process read-through avoids a second RPC right after a head check.
      this.fresh.delete(id);
      if (Buffer.byteLength(JSON.stringify(rows)) <= 1024 * 1024)
        this.fresh.set(id, { time: Date.now(), more: !!hasMore || events.length > HEAD, events: rows, generation });
      if (this.fresh.size > 16) this.fresh.delete(this.fresh.keys().next().value);
      return generation;
    };
    if (previous?.signature === signature) return remember(previous.generation);
    let generation = previous?.generation || randomUUID();
    let rewrite = false;
    if (previous) {
      const old = this.read(id);
      const start = rows[0]?.seq || 0;
      const keep = old.filter(row => row.seq >= start);
      const prefix = JSON.parse(content).filter(row => row.seq <= previous.lastSeq);
      rewrite = lastSeq < previous.lastSeq || (previous.lastSeq > 0 && !keep.length) ||
        (!hasMore && events.length <= HEAD && old[0]?.seq < start) ||
        JSON.stringify(keep) !== JSON.stringify(prefix);
      if (rewrite) generation = randomUUID();
    }
    return this.transaction(() => {
      this.change('history', id, rewrite ? 'replace' : 'append');
      if (rewrite) this.sql('DELETE FROM messages WHERE id=? AND seq>=?').run(id,rows[0]?.seq || 0);
      this.sql('DELETE FROM messages WHERE id=? AND seq>?').run(id,lastSeq);
      this.saveMessages(id,summary);
      this.sql('INSERT OR REPLACE INTO history VALUES(?,?,?,?,?,?)')
        .run(id, generation, lastSeq, signature, content, Date.now());
      return remember(generation);
    });
  }
  needsInitialPage(id) {
    return !this.sql('SELECT 1 FROM history WHERE id=?').get(id);
  }
  snapshot(id) {
    const entry = this.fresh.get(id);
    if (!entry || Date.now() - entry.time > 2000) return null;
    return { events: entry.events, generation: entry.generation, hasMore: entry.more };
  }
  read(id) {
    return JSON.parse(this.sql('SELECT content FROM history WHERE id=?').get(id)?.content || '[]');
  }
  close() { this.db.close(); }
}

function install(ctx, instance) {
  let store;
  const warn = () => ctx.logger?.warn?.('Pilot 本地同步缓存不可用，将直接从宿主读取');
  const safe = (fn, fallback) => {
    if (!store) return fallback;
    try { return fn(store); } catch { warn(); return fallback; }
  };
  try { store = new PilotStore(path.join(dshHome(), 'pilot-' + digest(instance).slice(0, 16) + '.sqlite')); }
  catch { warn(); }
  const sync = {
    catalog: (scope, body, since) => safe(db => db.catalog(scope, body, since), body),
    initial: id => safe(db => db.needsInitialPage(id),false),
    invalidate: id => store?.fresh.delete(id),
    page: (id,events,before,counts,projected) => safe(db => db.page(id,events,before,counts,projected)),
    tail: id => safe(db => db.sql("SELECT * FROM messages WHERE id=? AND role!='tool' ORDER BY seq DESC LIMIT 36").all(id).reverse(), []),
    find: q => safe(db => db.sql("SELECT id, max(time) AS time FROM messages WHERE instr(lower(text),lower(?))>0 GROUP BY id ORDER BY time DESC LIMIT 60").all(q), []),
    snapshot: id => safe(db => db.snapshot(id), null),
    history: (id, events, more, counts, projected) => safe(db => db.history(id, events, more, counts, projected), null),
    close() { stores.delete(ctx); store?.close(); store = null; },
  };
  stores.set(ctx, sync);
  return sync;
}
module.exports = { PilotStore, install, syncOf: ctx => stores.get(ctx), HEAD };
