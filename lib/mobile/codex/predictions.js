'use strict';

const textOf = value => typeof value === 'string' && value.length <= 2048 ? value.trim() : '';
const prompt = 'Suggest just one likely next message the user would type in this conversation. ' +
  'Match their language and style. Return only a short plain-text message, or an empty string if uncertain. ' +
  'Do not answer as the assistant or call tools.';

// A prediction belongs to a single completed turn. No suggestions are stored
// in the transcript or sent back as user messages.
class Predictions {
  constructor(client, desktop) {
    this.client = client;
    this.desktop = desktop;
    this.byThread = new Map();
  }

  clear(id) {
    const entry = this.byThread.get(id);
    this.byThread.delete(id);
    if (entry) clearTimeout(entry.timer);
  }

  dispose() {
    for (const id of this.byThread.keys()) this.clear(id);
  }

  // Retain the subscription briefly. Only an open prediction-aware mobile
  // composer may request a sample, and only for its own newly finished turn.
  arm(id, turn, unsubscribe) {
    this.clear(id);
    const entry = { turn, started: Date.now(), pending: true };
    entry.finish = text => {
      if (!entry.pending || this.byThread.get(id) !== entry) return;
      clearTimeout(entry.timer);
      entry.text = textOf(text);
      entry.pending = false;
      delete entry.finish;
      unsubscribe();
    };
    entry.timer = setTimeout(entry.finish, 8000);
    entry.timer.unref?.();
    if (this.byThread.size >= 128) {
      const oldest = this.byThread.keys().next().value;
      this.byThread.get(oldest).finish?.();
      this.clear(oldest);
    }
    this.byThread.set(id, entry);
  }

  sample(id, entry) {
    entry.requested = true;
    clearTimeout(entry.timer);
    const finish = entry.finish;
    this.client.call('thread/sample', {
      threadId: id, expectedTurnId: entry.turn, threadSource: 'composer_predictions',
      turnTrigger: 'composer_predictions', prompt, disableMcp: true, effort: 'low',
    }, 18000).then(reply => {
      if (reply?.sourceTurnId !== entry.turn) return finish();
      let text = textOf(reply.text);
      if (text.startsWith('{')) {
        try { text = textOf(JSON.parse(text).suggestion); } catch { text = ''; }
      }
      finish(text);
    }, () => finish());
  }

  async read(row, tr) {
    const id = row.id;
    const turn = tr.lastTurnId;
    const end = tr.events.at(-1);
    const last = tr.events.at(-2);
    if (!turn || tr.turnId || end?.type !== 'turn/end' || end.data.reason.kind !== 'completed' ||
        last?.type !== 'assistant/message' || last.data.turn !== end.data.turn) return;
    const reply = await this.desktop.prediction?.(id, turn).catch(() => null);
    const entry = this.byThread.get(id);
    const mobile = entry?.turn === turn ? entry : null;
    const result = text => text ? { text, seq: last.seq, id: last.data.message.id } : undefined;
    if (reply?.sourceTurnId === turn) {
      // Desktop owns this sample, including an intentionally empty result.
      if (reply.pending) return { pending: true };
      mobile?.finish?.(reply.text);
      return result(textOf(reply.text));
    }
    if (mobile) {
      if (!mobile.pending) return result(mobile.text);
      if (!mobile.requested && Date.now() - mobile.started >= 800) this.sample(id, mobile);
      return { pending: true };
    }
    const age = Date.now() - end.time;
    if (age >= 0 && age < 18000 && this.desktop.current?.connected) return { pending: true };
  }
}

module.exports = { Predictions };
