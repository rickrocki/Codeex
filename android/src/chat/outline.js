// Codex keeps image links in the reply but excludes them from presentedFiles.
// Use the chat link resolver and let the host check access when a link is opened.
function imageLinks(text, localFilePathOf) {
  if (typeof text !== 'string' || !text.includes('](')) return [];
  const links = [];
  const markdown = text.replace(/```[^]*?```|`[^`\r\n]*`/g, '');
  const pattern = /\[[^\[\]\n]{0,1024}\]\(\s*(<[^>\n]+>|[^()\n]+?)\s*\)/g;
  let match;
  while ((match = pattern.exec(markdown))) {
    if (markdown[match.index - 1] === '\\') continue;
    const path = localFilePathOf(match[1]);
    if (path && /\.(?:png|jpe?g|gif|webp)$/i.test(path)) links.push({path, kind: 'image'});
  }
  return links;
}

function buildOutline(rows, localFilePathOf) {
  const messages = [];
  const questions = [];
  const byPath = new Map();
  for (const row of rows) {
    if (row.kind !== 'message') continue;
    const item = row.item;
    if (!item || item.pending || item.pendingState || item.kind ||
        (item.role !== 'user' && item.role !== 'assistant')) continue;
    const text = typeof item.text === 'string' ? item.text.trim().replace(/\s+/g, ' ') : '';
    if (text || (item.role === 'user' && item.images?.length)) {
      const message = {type: 'message', id: row.id, time: item.time,
        role: item.role, text: text || '图片'};
      messages.push(message);
      if (item.role === 'user') questions.push(message);
    }
    if (item.role !== 'assistant') continue;
    for (const list of [imageLinks(item.text, localFilePathOf), item.presentedFiles]) {
      if (!Array.isArray(list)) continue;
      for (const file of list) {
        if (!file || typeof file.path !== 'string' || !file.path.trim()) continue;
        const path = file.path;
        const name = path.split(/[\\/]/).pop();
        if (!name) continue;
        const key = path.replace(/\\/g, '/');
        byPath.delete(key);
        byPath.set(key, {type: 'file', path, name, size: file.size, kind: file.kind});
      }
    }
  }
  return {messages, questions, files: Array.from(byPath.values()).reverse()};
}

function outlineRows(index, query, mode) {
  const key = query.trim().toLowerCase();
  const rows = [];
  const all = !key && mode === 'overview';
  if (mode !== 'files' || key) {
    const questions = key ? index.messages.filter(m => m.text.toLowerCase().includes(key))
      : index.questions;
    if (!key || questions.length) {
      rows.push({type: 'heading', label: key ? '消息' : '我的提问',
        more: all && questions.length > 3 ? 'questions' : null});
      rows.push(...(all ? questions.slice(-3) : questions));
      if (!questions.length) rows.push({type: 'empty', label: '暂无提问'});
    }
  }
  if (mode !== 'questions' || key) {
    const files = key ? index.files.filter(f => f.name.toLowerCase().includes(key)) : index.files;
    if (!key || files.length) {
      rows.push({type: 'heading', label: '对话文件', more: all && files.length > 3 ? 'files' : null});
      rows.push(...(all ? files.slice(0, 3) : files));
      if (!files.length) rows.push({type: 'empty', label: '暂无对话文件'});
    }
  }
  return rows;
}

// Match the projected row again because paging can move it in the inverted list.
function jumpToRow({rows, flatIndexOfRow, scroll}, id) {
  const position = rows.findIndex(row => row.id === id);
  if (position < 0) return false;
  const index = flatIndexOfRow(position);
  if (!Number.isInteger(index) || index < 0) return false;
  scroll.positionAtRow(index);
  return true;
}

module.exports = {buildOutline, outlineRows, jumpToRow};
