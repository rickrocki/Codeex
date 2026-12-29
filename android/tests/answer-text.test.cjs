const assert = require('node:assert/strict');
const {test} = require('node:test');
const pilot = require('../src/pilot');
const H = {...require('../runtime/hermes'), pilot};

const session = 'codex-demo';
const body = '图片已生成。\n\n[查看原图](example.png)';
const footer = [
  '<oai-mem-citation>', '<citation_entries>', 'MEMORY.md:1-2|note=[example]',
  '</citation_entries>', '<rollout_ids>', 'example-id', '</rollout_ids>', '</oai-mem-citation>'
].join('\n');

test('only the Codex assistant footer is hidden, without rewriting history or attachments', () => {
  const text = body + ' ' + footer + '\n';
  const user = {role:'user', text};
  const assistant = Object.freeze({role:'assistant', text, images:[{id:1}], seq:3});
  const example = {role:'assistant', text:'```xml\n' + footer + '\n```'};
  const messages = Object.freeze([user, assistant, example]);
  const visible = pilot.codeexVisibleMessages(session, messages);
  assert.equal(visible[0], user);
  assert.equal(visible[2], example);
  assert.deepEqual(visible[1], {...assistant, text:body});
  assert.equal(visible[1].images, assistant.images);
  assert.equal(assistant.text, text);
  assert.equal(pilot.codeexVisibleMessages(session, messages), visible);
  assert.equal(pilot.codeexVisibleMessages(session, [...messages, user])[1], visible[1]);
  assert.equal(pilot.codeexVisibleMessages('dsh-demo', messages), messages);
  assert.equal(pilot.codeexVisibleMessages(session, visible), visible);
  assert.equal(pilot.codeexAnswerText(session, '标签 <oai-mem-citation>'), '标签 <oai-mem-citation>');
  assert.equal(pilot.codeexAnswerText(session, body + '\n\n' + footer.replaceAll('\n', ' ')), body);
});

test('stream snapshots and reveal animations hide split citations while draft offsets stay raw', () => {
  const frames = {};
  require('../src/sessions/frames/appendDelta.1471.js')(H)(globalThis, null, null, null, {}, frames, []);
  const drafts = {};
  require('../src/chat/render/draftsToText.2535.js')(H)(
    globalThis, id => [frames, {hasVisibleText: Boolean}][id], null, null, {}, drafts, [0,1]);
  let revealed;
  const reveal = {streamReveal:{update: (id, text) => { revealed = text; }}};
  const stream = {};
  require('../src/chat/render/streamDraftSnapshot.2534.js')(H)(
    globalThis, id => [drafts, reveal, frames][id], null, null, {}, stream, [0,1,2]);
  stream.bindStreamDrafts(session);
  stream.appendTextDraft(session, 0, body + '\n\n');
  for (const char of footer) {
    stream.appendTextDraft(session, 0, char);
    assert.equal(stream.streamDraftSnapshot(session).text, body);
    assert.equal(revealed, body);
  }
  assert.equal(stream.draftCharsOf(session), body.length + 2 + footer.length);
  const literal = '比较 x < y，保留 <other> 和普通引用 [1]';
  assert.equal(pilot.codeexAnswerText(session, literal, true), literal);
  assert.equal(pilot.codeexAnswerText('dsh-demo', footer, true), footer);
});
