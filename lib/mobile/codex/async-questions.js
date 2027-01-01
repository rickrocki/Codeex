'use strict';

// Codex's nonblocking questions are typed assistant items. They are distinct
// from item/tool/requestUserInput, where a live JSON-RPC request awaits a reply.
// Never infer actions from markdown, tool results or text sent by a phone.
const { createHash } = require('node:crypto');
const { stat } = require('node:fs/promises');
const { watch } = require('node:fs');
const { sessionOf } = require('./registry.js');
const { rolloutFile } = require('./rollout.js');
const { changed } = require('./desktop.js');
const { requestExternalAnswers } = require('../questions.js');

function replyText(prompt, answers) {
  if (answers.length !== prompt.rows.length) throw new Error('incomplete');
  const body = prompt.rows.map(({ id, question, labels, questionItemId, multiSelect }, index) => {
    const { id: key, selected, custom } = answers[index];
    if (key !== id || (!multiSelect && selected.length > 1) || new Set(selected).size !== selected.length || selected.some(v => !labels.includes(v)) ||
        (selected.length && custom?.trim())) throw new Error('invalid option');
    const answer = selected.join('、') || custom?.trim();
    if (!answer || answer.length > 16000) throw new Error('invalid answer');
    return { questionItemId, question, answer };
  });
  return '<send_user_message_question_reply>\n' + JSON.stringify(body) + '\n</send_user_message_question_reply>';
}

class AsyncQuestions {
  constructor(runtime) {
    this.runtime = runtime;
    this.sessions = new Map();
    this.sent = new Set();
    this.watched = new Map();
  }

  // An Android background transition closes SSE. Keep watching the desktop
  // turn the phone saw so /monitor can pick up questions asked while away.
  watch(sessionId, signal) {
    const id = sessionId.slice(6);
    if (signal.aborted || this.runtime.disposed) return;
    const entry = this.watched.get(id) || { viewers: 0 };
    this.watched.set(id, entry);
    entry.viewers++;
    signal.addEventListener('abort', () => {
      if (--entry.viewers) return;
      this.unfollow(entry);
      if (!entry.turnId && !entry.reading) this.watched.delete(id);
    }, { once:true });
    this.start();
    this.update(id, entry).catch(() => {});
  }

  // Desktop-owned turns already have one verified rollout reader. Wake it
  // immediately for visible chats and retain the interval as a repair path
  // for dropped notifications, replaced files and network drives.
  followFile(id, entry, file) {
    if (!entry.viewers || this.runtime.disposed || entry.file === file) return;
    this.unfollow(entry);
    if (!file) return;
    try {
      const watcher = watch(file, { persistent: false }, event => {
        if (entry.watcher !== watcher) return;
        if (event === 'rename') this.unfollow(entry);
        if (entry.wake || !entry.viewers) return;
        entry.wake = setTimeout(() => {
          entry.wake = null;
          if (entry.viewers && !this.runtime.disposed && this.watched.get(id) === entry)
            this.update(id, entry).catch(() => {});
        }, 120);
        entry.wake.unref?.();
      });
      entry.watcher = watcher;
      entry.file = file;
      watcher.on('error', () => { if (entry.watcher === watcher) this.unfollow(entry); });
    } catch { /* A file watch is optional. */ }
  }

  unfollow(entry) {
    entry.watcher?.close();
    clearTimeout(entry.wake);
    entry.watcher = entry.file = entry.wake = null;
  }

  start() {
    if (this.timer) return;
    this.timer = setInterval(() => {
      const ids = new Set([...this.watched.keys(), ...this.sessions.keys()]);
      if (!ids.size) { clearInterval(this.timer); this.timer = null; return; }
      for (const id of ids) this.update(id, this.watched.get(id) || this.sessions.get(id)).catch(() => {});
    }, 1800);
    this.timer.unref();
  }

  async update(id, entry) {
    const runtime = this.runtime;
    if (runtime.disposed || entry.reading) return;
    entry.reading = true;
    try {
      if (runtime.active.has(id)) {
        this.unfollow(entry);
        return; // Mobile-owned turns already receive live notifications.
      }
      const row = runtime.catalog.rows.get(id);
      const desktop = await runtime.desktop.status();
      const owner = desktop.owners.get(id);
      const shared = runtime.client.shared && row?.active && !desktop.owners.has(id);
      if (runtime.disposed || runtime.active.has(id)) return;
      // The owner may have disappeared between polls, even for a whole
      // short turn. Flush its last messages and end marker for an open chat.
      const visibleLocal = row?.path && entry.viewers > 0;
      if (!row || (!owner && !shared)) {
        if (!desktop.failed) {
          entry.turnId = null;
          this.clear(id);
        }
        if (!visibleLocal) {
          entry.stamp = null;
          return;
        }
      }
      if (owner && !this.followTurn(id, entry, owner.turnId)) return;
      const file = await rolloutFile(row, runtime.home).catch(() => null);
      this.followFile(id, entry, file);
      const info = file ? await stat(file).catch(() => null) : null;
      if (!info && !owner && !shared) return;
      const stamp = info && [owner?.turnId,info.mtimeMs,info.size].join(':');
      if (stamp && stamp === entry.stamp && Date.now() - entry.at < 15000) return;
      const tr = await runtime.transcript(row, true);
      if (!owner && !shared) {
        entry.stamp = stamp;
        entry.at = Date.now();
        return;
      }
      if ((owner && tr.turnId !== owner.turnId) || runtime.disposed || runtime.active.has(id)) return;
      if (!this.followTurn(id, entry, tr.turnId)) return;
      this.sync(row, tr);
      entry.stamp = stamp;
      entry.at = Date.now();
    } finally {
      entry.reading = false;
      if (entry.viewers === 0 && (!entry.turnId || runtime.active.has(id)) && this.watched.get(id) === entry) {
        this.watched.delete(id);
      }
    }
  }

  followTurn(id, entry, turnId) {
    // A background observer must never start following the next task.
    if (!entry.viewers && entry.turnId && entry.turnId !== turnId) {
      if (this.sessions.get(id)?.turnId === entry.turnId) this.clear(id);
      entry.turnId = null;
      return false;
    }
    entry.turnId = turnId;
    return true;
  }

  clear(id) {
    const item = this.sessions.get(id);
    if (item) { this.sessions.delete(id); item.controller.abort(); }
  }

  sync(row, tr) {
    const runtime = this.runtime;
    if (runtime.disposed) return;
    const previous = this.sessions.get(row.id);
    const prompt = tr.pending().find(p => !this.sent.has(this.key(row, p)));
    const key = prompt && this.key(row, prompt);
    if (previous?.accepting || (previous && previous.key === key)) return;
    this.clear(row.id);
    if (!prompt) return;
    const controller = new AbortController();
    const card = { controller, key, turnId: prompt.turnId };
    this.sessions.set(row.id, card);
    this.start();
    const request = {
      signal: controller.signal,
      questions: prompt.rows.map(({ id, question, labels, multiSelect }) => ({
        // These answers come back as real user messages, including after a reconnect.
        id, question, intent: { kind: 'codex-async' }, ...(multiSelect ? { multiSelect } : {}),
        ...(labels.length ? {options: labels.map(label => ({label, description:''}))} : {}),
      })),
      acceptAnswers: async answers => {
        const text = replyText(prompt, answers);
        card.accepting = true;
        try {
          const confirmed = await runtime.catalog.require(sessionOf(row.id), true);
          if (this.sessions.get(row.id) !== card || runtime.disposed) throw changed();
          const receipt = 'mobile:question-' + createHash('sha256').update(key).digest('hex').slice(0,32);
          await runtime.submit(confirmed, {content:[{type:'text', text}]}, receipt, prompt);
          this.sent.add(key);
          if (this.sent.size > 512) this.sent.delete(this.sent.values().next().value);
        } finally { card.accepting = false; }
      },
    };
    requestExternalAnswers(sessionOf(row.id), request).then(() => {
      if (this.sessions.get(row.id) === card) {
        this.sessions.delete(row.id);
        if (!runtime.disposed) {
          const live = runtime.active.get(row.id);
          if (live) this.sync(row, live.transcript);
          const viewer = this.watched.get(row.id);
          if (viewer) viewer.stamp = null;
        }
      }
      if (!runtime.disposed) runtime.changed(false);
    });
    runtime.changed(false);
  }

  key(row, prompt) {
    return [row.id,prompt.turnId,prompt.callId,...prompt.rows.map(q => q.id)].join('/');
  }

  dispose() {
    clearInterval(this.timer);
    for (const entry of this.watched.values()) this.unfollow(entry);
    for (const id of this.sessions.keys()) this.clear(id);
    this.watched.clear();
    this.sent.clear();
  }
}

module.exports = { AsyncQuestions, replyText };
