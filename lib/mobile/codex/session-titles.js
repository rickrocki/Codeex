'use strict';

// Sample the existing turn. The prompt and answer stay out of chat history.
const prompt = 'Write a short, specific sidebar title for the first user request in this conversation. ' +
  'Use the user’s language. Aim for 6–16 Chinese characters or up to 6 words, at most 36 characters. ' +
  'Do not answer the request or use tools. Omit secrets, account identifiers, URLs and personal data. ' +
  'Return only a JSON object with a single string field "title".';

function parseTitle(text) {
  if (typeof text !== 'string' || text.length > 512) return;
  let title;
  try { title = JSON.parse(text)?.title; } catch { return; }
  if (typeof title !== 'string') return;
  title = title.trim().replace(/[。.!！?？]+$/u, '');
  if (!title || [...title].length > 36 || /[\p{Cc}\p{Cf}`<>]|:\/\/|\d{7,}|\b(?:sk-|Bearer\s)/iu.test(title)) return;
  return title;
}

class SessionTitles {
  constructor(client, catalog) {
    this.client = client;
    this.catalog = catalog;
    this.pending = new Map();
  }

  cancel(id) { this.pending.delete(id); }
  clear() { this.pending.clear(); }

  // The first user item and the reply to turn/start can arrive in either order.
  start(run) {
    if (!run.autoTitle || !run.accepted || !run.firstMessage || !run.turnId) return;
    run.autoTitle = false;
    const { id } = run.row;
    const turn = run.turnId;
    this.pending.set(id, turn);
    this.generate(id, turn).catch(() => {
      // An unsupported client, timeout or failed sample leaves the preview intact.
    }).finally(() => {
      if (this.pending.get(id) === turn) this.pending.delete(id);
    });
  }

  async generate(threadId, expectedTurnId) {
    const current = () => this.pending.get(threadId) === expectedTurnId;
    // Queued title samples can outlive the first reply. This runs off the send path.
    const reply = await this.client.call('thread/sample', {
      threadId, expectedTurnId, allowInProgressTurn: true, disableMcp: true,
      threadSource: 'thread_title', turnTrigger: 'thread_title', effort: 'low', prompt,
    }, 90000);
    if (!current() || reply?.sourceTurnId !== expectedTurnId) return;
    const title = parseTitle(reply.text);
    if (!title) return;
    // Another device can name the thread without this client seeing the event.
    const { thread } = await this.client.call('thread/read', { threadId, includeTurns: false }, 10000);
    if (!current() || thread?.id !== threadId || thread.name?.trim() || thread.archived ||
        thread.ephemeral || thread.parentThreadId) return;
    await this.client.call('thread/name/set', { threadId, name: title });
    const row = this.catalog.rows.get(threadId);
    if (current() && row) this.catalog.touch(row, { title });
  }
}

module.exports = { SessionTitles };
