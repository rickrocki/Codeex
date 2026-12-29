const assert = require('node:assert/strict');
const {test} = require('node:test');
const H = require('../runtime/hermes');
const {buildOutline, outlineRows, jumpToRow} = require('../src/chat/outline');
const markdown = {};
require('../src/markdown/isWebLink.1957')(H)(globalThis, null, null, null, null, markdown, []);
const directory = rows => buildOutline(rows, markdown.localFilePathOf);
const row = (id, role, text, extra) => ({kind: 'message', id, item: {role, text, ...extra}});
const user = (id, text, extra) => row(id, 'user', text, extra);
const reply = (id, text, files) => row(id, 'assistant', text, {presentedFiles: files});

test('overview keeps the last three questions in order, including follow-ups in one turn', () => {
  const rows = [user('a', 'first'), user('b', 'second', {turn: 2}), reply('c', 'ok'),
    user('d', 'follow up', {turn: 2}), user('e', '', {images: [{}]}),
    user('f', 'unsent', {pending: true}), user('g', 'queued', {pendingState: 'queued'}),
    row('h', 'system', 'internal'), {kind: 'turn-tail', id: 'i'},
    reply('j', 'summary', ['a','b','c','d'].map(s => ({path: '/' + s + '.txt'})))];
  const index = directory(rows);
  const summary = outlineRows(index, '', 'overview');
  assert.deepEqual(summary.map(m => m.more || m.id || m.name),
    ['questions','b','d','e','files','d.txt','c.txt','b.txt']);
  assert.deepEqual(outlineRows(index, '', 'questions').slice(1).map(m => m.id), ['a','b','d','e']);
  assert.equal(outlineRows(index, '', 'files').length, 5);
  assert.equal(index.messages.length, 6);
});

test('search stays scoped to visible message rows and file names, including earlier pages', () => {
  const page = [user('q', '一条\n新的问题'), reply('r', '完成', [{path:'/private/data/Review.TXT'}])];
  assert.deepEqual(outlineRows(directory(page), 'result', 'overview'), []);
  const index = directory([reply('old', 'Result 123'), ...page]);
  const find = q => outlineRows(index, q, 'questions').slice(1);
  assert.deepEqual(find('  RESULT ').map(x => x.id), ['old']);
  assert.equal(find('一条 新')[0].id, 'q');
  assert.equal(find('review')[0].name, 'Review.TXT');
  assert.deepEqual(find('private'), []);
  assert.equal(directory([]).files.length, 0);
});

test('shared images and file cards deduplicate by path, never by file name or across devices', () => {
  const rows = [
    user('user', '[input](/input.png)'),
    reply('one', '[图](C:/work/demo.png) [网页](https://example.org/img.png)'),
    reply('two', '[图](C:/work/demo.png) [附件](/work/a.txt) `[sample](/ignore.png)`',
      [{path: 'C:/work/demo.png', size: 12}, {path: '/a/a.txt'}, {path: '/b/a.txt'}, null]),
    reply('three', 'done', [{path: '/a/a.txt', size: 8}]),
  ];
  const files = directory(rows).files;
  assert.deepEqual(files.map(f => f.path), ['/a/a.txt','/b/a.txt','C:/work/demo.png']);
  assert.equal(files[0].size, 8);
  assert.equal(files[2].size, 12);
  assert.deepEqual(directory([user('other', '新会话')]).files, []);
});

test('navigation resolves the current inverted row after paging and ignores stale targets', () => {
  const rows = [user('q', 'question'), {kind: 'turn-tail', id:'separator'}, reply('a', 'answer')];
  const positions = [];
  const target = {rows, flatIndexOfRow: i => rows.length - 1 - i,
    scroll: {positionAtRow: i => positions.push(i)}};
  const id = directory(rows).questions[0].id;
  rows.unshift(user('earlier', 'old'));
  rows.push(user('new', 'later'));
  assert.ok(jumpToRow(target, id));
  assert.ok(jumpToRow(target, 'a'));
  assert.equal(jumpToRow(target, 'missing'), false);
  assert.equal(jumpToRow({...target, flatIndexOfRow: () => -1}, 'a'), false);
  assert.deepEqual(positions, [3, 1]);
});
