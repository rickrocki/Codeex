const OPEN = '<oai-mem-citation>';
const ENTRIES = '<citation_entries>';
const CLOSE = '</oai-mem-citation>';

// Work on the assembled reply so a delimiter split between deltas never
// becomes part of the reveal animation. Leave examples in the body alone.
function codeexAnswerText(session, text, streaming = false) {
  if (typeof session !== 'string' || !session.startsWith('codex-') || typeof text !== 'string') return text;
  const start = text.lastIndexOf(OPEN);
  if (start >= 0) {
    const tail = text.slice(start + OPEN.length).trimStart();
    const end = tail.indexOf(CLOSE);
    if (tail.startsWith(ENTRIES) && (end < 0 || !tail.slice(end + CLOSE.length).trim())) {
      return text.slice(0, start).trimEnd();
    }
    if (streaming && ENTRIES.startsWith(tail)) return text.slice(0, start).trimEnd();
  }
  if (streaming) {
    const partial = text.lastIndexOf('<');
    if (partial >= 0 && OPEN.startsWith(text.slice(partial))) return text.slice(0, partial).trimEnd();
  }
  return text;
}

// The stream reducer and its caches keep the original immutable transcript.
// Reuse row identities across snapshots for the incremental chat projection.
const lists = new WeakMap();
const replies = new WeakMap();

function codeexVisibleMessages(session, messages) {
  if (typeof session !== 'string' || !session.startsWith('codex-') || !Array.isArray(messages)) return messages;
  if (lists.has(messages)) return lists.get(messages);
  let result = messages;
  messages.forEach((message, index) => {
    if (message.role !== 'assistant' || message.kind || !message.text) return;
    let visible = replies.get(message);
    if (!visible) {
      const text = codeexAnswerText(session, message.text);
      visible = text === message.text ? message : {...message, text};
      replies.set(message, visible);
    }
    if (visible === message) return;
    if (result === messages) result = messages.slice();
    result[index] = visible;
  });
  lists.set(messages, result);
  return result;
}

module.exports = {codeexAnswerText, codeexVisibleMessages};
