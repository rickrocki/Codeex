'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { Transcript, loadTranscript, userInput, displayUserText } = require('../lib/mobile/codex/history.js');
const { readRollout } = require('../lib/mobile/codex/rollout.js');
const { titleOf } = require('../lib/mobile/codex/catalog.js');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');

const wrap = body => '<send_user_message_question_reply>\n' + JSON.stringify(body) + '\n</send_user_message_question_reply>';
const answer = '打开扫码窗口\n保留中文和 "引号"';
const envelope = wrap([{ questionItemId: JSON.stringify(['request_user_input_async', 'internal-id', 0]),
  question: '选择哪一个？', answer }]);
const item = { type: 'userMessage', id: 'example', content: [{ type: 'text', text: envelope }] };
const turn = { id: 'one', startedAt: 5, status: 'completed', items: [item] };

test('desktop answer matches live, history, reconnect and preview without changing receipts or input', async () => {
  const live = [];
  const tr = new Transcript(e => live.push(e));
  tr.start(turn);
  tr.item(item, 5000, 'mobile:test');
  tr.item(item, 5001);
  tr.finish(turn);
  const loaded = await loadTranscript({ call: async () => ({ data: [turn] }) }, 'test', () => 'mobile:test');
  assert.deepEqual(loaded.page({}).events, live);
  assert.equal(live.length, 3);
  assert.equal(live[1].data.content[0].text, answer);
  assert.equal(live[1].data.clientMessageId, 'test');
  assert.equal(titleOf({preview: envelope}), answer.replace('\n', ' '));
  assert.doesNotMatch(JSON.stringify(live), /internal-id|send_user_message_question_reply|request_user_input_async/);
  assert.equal(userInput(item.content)[0].text, envelope);
});

test('rollout fallback also projects answers, while a quoted example remains text', async t => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(),'codeex-reply-'));
  t.after(() => fs.rm(dir,{recursive:true}));
  const file = path.join(dir,'example.jsonl');
  const rec = (type,payload) => JSON.stringify({timestamp:'2026-01-01T00:00:00Z',type,payload});
  const msg = (role,text) => rec('response_item',{type:'message',role,content:[{
    type:role === 'user'?'input_text':'output_text',text}]});
  await fs.writeFile(file, [rec('session_meta',{id:'demo'}),rec('event_msg',{type:'task_started',turn_id:'one'}),
    msg('user',envelope),msg('assistant',envelope),rec('event_msg',{type:'task_complete',turn_id:'one'})].join('\n'));
  const {result}=await readRollout(file,{id:'demo'},()=> '');
  assert.equal(result.events[1].data.content[0].text,answer);
  assert.equal(result.events[2].data.message.content[0].text,envelope);
  assert.equal(displayUserText('举例 ' + envelope),'举例 ' + envelope);
});

test('multiple answers, malformed or secret responses, split envelopes and normal input', () => {
  assert.equal(displayUserText(wrap([{question:'颜色？',answer:['红','蓝']},{question:'数量？',answer:'2'}])),
    '颜色？\n红、蓝\n\n数量？\n2');
  for (const raw of [wrap([{answer:'private',isSecret:true}]), wrap([]),wrap([{}]),envelope.slice(0,-5),
    '<send_user_message_question_reply>bad</send_user_message_question_reply>']) {
    assert.equal(displayUserText(raw),'已在电脑端回答问题');
  }
  for (const text of ['hello', '  空格\n', '{"answer":"yes"}']) assert.equal(displayUserText(text),text);
  const tr = new Transcript();
  tr.start(turn);
  tr.item({...item,content:[envelope.slice(0,60),envelope.slice(60)].map(text=>({type:'text',text}))},5000);
  assert.equal(tr.events[1].data.content[0].text,answer);
});
