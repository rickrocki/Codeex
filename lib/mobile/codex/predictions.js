'use strict';

const textOf = value => typeof value === 'string' && value.length <= 2048 ? value.trim() : '';
const prompt = 'Suggest just one likely next message the user would type in this conversation. ' +
  'Match their language and style. Return only a short plain-text message, or an empty string if uncertain. ' +
  'Do not answer as the assistant or call tools.';

const desktopGrace = 800;
const maxThreads = 128;
const maxSamples = 3;

function suggestion(value) {
  const text = textOf(value);
  if (!text.startsWith('{')) return text;
  try { return textOf(JSON.parse(text).suggestion); } catch { return ''; }
}

// Only the visible phone composer asks for a suggestion. Desktop and phone
// turns share the same in-memory entry. Neither the draft nor the transcript
// is ever written, and a prediction cannot start a conversation turn.
class Predictions {
  constructor(client, desktop, idle = () => true) {
    this.client = client;
    this.desktop = desktop;
    this.idle = idle;
    this.byThread = new Map();
    this.inFlight = 0;
  }

  clear(id) {
    const entry = this.byThread.get(id);
    if (!entry) return;
    clearTimeout(entry.timer);
    // A late activity read may still carry the previous completed tail.
    // Do not unsubscribe here: a new turn already owns the subscription.
    this.byThread.set(id, { turn: entry.turn, invalid: true });
  }

  dispose() {
    for (const entry of this.byThread.values()) clearTimeout(entry.timer);
    this.byThread.clear();
  }

  release(entry) {
    clearTimeout(entry.timer);
    delete entry.timer;
    const unsubscribe = entry.unsubscribe;
    delete entry.unsubscribe;
    if (unsubscribe && this.idle(entry.id)) unsubscribe();
  }

  remember(id, turn) {
    const previous = this.byThread.get(id);
    if (previous) {
      clearTimeout(previous.timer);
      this.byThread.delete(id);
    }
    if (this.byThread.size >= maxThreads) {
      const oldest = [...this.byThread.values()].find(e => !e.sampling);
      this.byThread.delete(oldest.id);
      this.release(oldest);
    }
    const entry = { id, turn, started: Date.now() };
    this.byThread.set(id, entry);
    return entry;
  }

  // Eight seconds bounds an idle subscription, not eligibility. A phone
  // returning later can request the same turn through the normal read path.
  arm(id, turn, unsubscribe) {
    const entry = this.remember(id, turn);
    entry.unsubscribe = unsubscribe;
    entry.timer = setTimeout(() => this.release(entry), 8000);
    entry.timer.unref?.();
  }

  current(entry) {
    return this.byThread.get(entry.id) === entry && !entry.invalid && this.idle(entry.id);
  }

  async sample(entry) {
    const { id: threadId, turn: expectedTurnId } = entry;
    entry.sampling = true;
    this.inFlight++;
    clearTimeout(entry.timer);
    try {
      if (!entry.unsubscribe) {
        // A shared desktop thread is normally already loaded. Never resume
        // over a live writer or subscribe to a full (potentially huge) history.
        const { thread } = await this.client.call('thread/read', { threadId, includeTurns: false }, 2500);
        if (!this.current(entry) || entry.native || thread?.id !== threadId ||
            thread.parentThreadId || thread.ephemeral || thread.canAcceptDirectInput === false) return;
        if (thread.status?.type === 'notLoaded') {
          const state = await this.desktop.status(true);
          if (!this.current(entry) || entry.native || state.failed || state.owners.has(threadId) ||
              (state.connected && !(state.shared && this.client.shared))) return;
          const loaded = await this.client.call('thread/resume', { threadId, excludeTurns: true }, 5000);
          if (!this.current(entry) || loaded.thread?.id !== threadId || loaded.thread.status?.type !== 'idle') return;
          entry.unsubscribe = () => this.client.call('thread/unsubscribe', { threadId }).catch(() => {});
        } else if (thread.status?.type !== 'idle') return;
      }
      if (!this.current(entry) || entry.native || entry.desktopPending) return;
      entry.requested = true;
      const reply = await this.client.call('thread/sample', {
        threadId, expectedTurnId, threadSource: 'composer_predictions',
        turnTrigger: 'composer_predictions', prompt, disableMcp: true, effort: 'low',
      }, 18000);
      if (this.current(entry) && !entry.native && reply?.sourceTurnId === expectedTurnId)
        entry.text = suggestion(reply.text);
    } catch {
      // A failed or empty sample is final for this turn. Never send an error
      // as a draft or repeat a possibly billed request on the next poll.
    } finally {
      this.inFlight--;
      entry.sampling = false;
      if (this.byThread.get(threadId) === entry) {
        this.release(entry);
        if (!entry.requested && !entry.desktopPending && !entry.native) entry.retryAt = Date.now() + 5000;
      }
    }
  }

  async read(row, tr, { allowSample = true, signal, since } = {}) {
    const id = row.id;
    const turn = tr.lastTurnId;
    const end = tr.events.at(-1);
    const last = tr.events.at(-2);
    if (!turn || tr.turnId || row.active || row.draft || signal?.aborted ||
        end?.type !== 'turn/end' || end.data.reason.kind !== 'completed' ||
        last?.type !== 'assistant/message' || last.data.turn !== end.data.turn) return;
    let entry = this.byThread.get(id);
    if (entry?.turn !== turn) entry = this.remember(id, turn);
    if (!this.current(entry)) return;
    // Android stops after 14 polls. Extend only unchanged repeat reads while
    // a request is outstanding. Pin this entry before waiting: another turn
    // may already have completed when this observer wakes up.
    if (since && (entry.desktopPending || entry.sampling)) {
      await tr.activity.wait(since, signal, 2200);
      if (!this.current(entry) || tr.turnId || tr.lastTurnId !== turn || signal.aborted) return;
    }
    const result = text => text ? { text, seq: last.seq, id: last.data.message.id } : undefined;
    if (entry.native) return result(entry.native);
    // Coalesce simultaneous phones, but check again on the next poll even
    // after a fallback. A late desktop suggestion always takes precedence.
    entry.lookup ||= Promise.resolve(this.desktop.prediction?.(id, turn))
      .catch(() => null).finally(() => { delete entry.lookup; });
    const reply = await entry.lookup;
    if (!this.current(entry) || tr.turnId || tr.lastTurnId !== turn || signal?.aborted) return;
    const same = reply?.sourceTurnId === turn;
    const native = same && textOf(reply.text);
    entry.desktopPending = same && !native && reply.pending;
    if (native) {
      entry.native = native;
      if (!entry.sampling) this.release(entry);
      return result(entry.native);
    }
    if (entry.desktopPending || entry.sampling) return { pending: true };
    if (entry.requested) return result(entry.text);
    if (!allowSample || row.canSend === false || row.missing || entry.retryAt > Date.now()) return;
    if (Date.now() - entry.started >= desktopGrace && this.inFlight < maxSamples) void this.sample(entry);
    return { pending: true };
  }
}

module.exports = { Predictions };
