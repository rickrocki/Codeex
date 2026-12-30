'use strict';

// Per host and per pairing. Only an authenticated, authoritative response can
// advance a device cursor. A missing/corrupt cache must never block live reads.
const path = require('node:path');
const { randomUUID, createHash } = require('node:crypto');
const { dshHome } = require('../shared/paths.js');
const stores = new WeakMap();
const digest = value => createHash('sha256').update(value).digest('hex');
const MAX_CHANGES = 4096;
const HEAD = 200;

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
          const value = JSON.stringify(row);
          if (prior.get(row.sessionId) !== value) {
            revision = this.change(scope, row.sessionId, 'upsert');
            save.run(scope, row.sessionId, revision, value);
          }
          prior.delete(row.sessionId);
        }
        for (const id of prior.keys()) {
          revision = this.change(scope, id, 'remove');
          save.run(scope, id, revision, null);
          if (scope === 'host') this.sql('DELETE FROM history WHERE id=?').run(id);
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
      return { ...body, items: rows.filter(row => row.content != null).map(row => JSON.parse(row.content)),
        pilot: { cursor, base: since, removed, ...(reordered ? { order: ids } : {}) } };
    });
  }
  // Sequence numbers can be reused after a rollback. Compare the overlapping
  // records, including their content, before accepting an incremental read.
  history(id, events, hasMore) {
    if (!Array.isArray(events) || (!events.length && hasMore)) return null;
    const rows = events.slice(-HEAD).map(row => row.event || row);
    if (!rows.every(row => Number.isSafeInteger(row.seq))) return null;
    const lastSeq = rows.at(-1)?.seq || 0;
    const text = JSON.stringify(rows);
    const compact = Buffer.byteLength(text) > 4 * 1024 * 1024;
    // Oversized tool/image payloads stay in the native history. Their fingerprints
    // are sufficient to invalidate an edit but must never be rendered as content.
    const content = compact ? JSON.stringify(rows.map(row => ({
      seq: row.seq, digest: digest(JSON.stringify(row)),
    }))) : text;
    this.fresh.delete(id);
    const signature = digest(content);
    const previous = this.sql('SELECT generation,lastSeq,signature FROM history WHERE id=?').get(id);
    const remember = generation => {
      if (!compact) this.fresh.set(id, { time: Date.now(), more: !!hasMore || events.length > HEAD });
      if (this.fresh.size > 128) this.fresh.delete(this.fresh.keys().next().value);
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
      this.sql('INSERT OR REPLACE INTO history VALUES(?,?,?,?,?,?)')
        .run(id, generation, lastSeq, signature, content, Date.now());
      return remember(generation);
    });
  }
  snapshot(id) {
    const entry = this.fresh.get(id);
    if (!entry || Date.now() - entry.time > 2000) return null;
    const row = this.sql('SELECT content,generation FROM history WHERE id=?').get(id);
    return row ? { events: JSON.parse(row.content), generation: row.generation, hasMore: entry.more } : null;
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
    invalidate: id => store?.fresh.delete(id),
    snapshot: id => safe(db => db.snapshot(id), null),
    history: (id, events, more) => safe(db => db.history(id, events, more), null),
    close() { stores.delete(ctx); store?.close(); store = null; },
  };
  stores.set(ctx, sync);
  return sync;
}
module.exports = { PilotStore, install, syncOf: ctx => stores.get(ctx), HEAD };
