'use strict';

// Codex's nonblocking questions are typed assistant items. They are distinct
// from item/tool/requestUserInput, where a live JSON-RPC request awaits a reply.
// Never infer actions from markdown, tool results or text sent by a phone.
const { createHash } = require('node:crypto');
const { stat } = require('node:fs/promises');
const { sessionOf } = require('./registry.js');
const { rolloutFile } = require('./rollout.js');
const { changed } = require('./desktop.js');
const { requestExternalAnswers } = require('../questions.js');

function replyText(prompt, answers) {
  if (answers.length !== prompt.rows.length) throw new Error('incomplete');
  const body = prompt.rows.map(({ id, question, labels, questionItemId }, index) => {
    const { id: key, selected, custom } = answers[index];
    if (key !== id || selected.length > 1 || selected.some(v => !labels.includes(v)) ||
        (selected.length && custom?.trim())) throw new Error('invalid option');
    const answer = selected[0] || custom?.trim();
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

  // Only watch threads opened by this device. The normal transcript read
  // primes the cards, including reconnects. Stat first on an idle desktop.
  watch(sessionId, signal) {
    const id = sessionId.slice(6);
    if (signal.aborted || this.runtime.disposed) return;
    const entry = this.watched.get(id) || { viewers: 0 };
    this.watched.set(id, entry);
    entry.viewers++;
    signal.addEventListener('abort', () => {
      if (!--entry.viewers) this.watched.delete(id);
    }, { once:true });
    this.start();
    this.update(id, entry).catch(() => {});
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
    if (runtime.disposed || runtime.active.has(id) || entry.reading) return;
    entry.reading = true;
    try {
      const row = runtime.catalog.rows.get(id);
      const desktop = await runtime.desktop.status();
      const owner = desktop.owners.get(id);
      const shared = runtime.client.shared && row?.active && !desktop.owners.has(id);
      if (runtime.disposed || runtime.active.has(id)) return;
      if (!row || (!owner && !shared)) {
        if (!desktop.failed) this.clear(id);
        entry.stamp = null;
        return;
      }
      const file = await rolloutFile(row, runtime.home).catch(() => null);
      const info = file ? await stat(file).catch(() => null) : null;
      const stamp = info && [owner?.turnId,info.mtimeMs,info.size].join(':');
      if (stamp && stamp === entry.stamp && Date.now() - entry.at < 15000) return;
      const tr = await runtime.transcript(row, true);
      if ((owner && tr.turnId !== owner.turnId) || runtime.disposed || runtime.active.has(id)) return;
      this.sync(row, tr);
      entry.stamp = stamp;
      entry.at = Date.now();
    } finally { entry.reading = false; }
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
    const card = { controller, key };
    this.sessions.set(row.id, card);
    this.start();
    const request = {
      signal: controller.signal,
      questions: prompt.rows.map(({ id, question, labels }) => ({
        id, question, ...(labels.length ? {options: labels.map(label => ({label, description:''}))} : {}),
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
    for (const id of this.sessions.keys()) this.clear(id);
    this.watched.clear();
    this.sent.clear();
  }
}

module.exports = { AsyncQuestions, replyText };
