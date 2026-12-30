const {test} = require('node:test');
const assert = require('node:assert/strict');
const {offerOnce, openAlert, shortcuts} = require('../src/notifications/headsUp');

test('guide waits for grant in foreground and opens each current system channel', async () => {
  const alerts = [], opens = [], disk = new Map();
  const rn = {Platform:{OS:'android', Version:35}, Alert:{alert:(...args)=>alerts.push(args)},
    AppState:{currentState:'background'}, View:'view', Pressable:'button', Text:'text'};
  const channels = ['dsh_task_live_cn_v1', 'dsh_task_done_cn_v3', 'dsh_task_attention_cn_v2'].map(id => ({id}));
  const deps = {
    2:rn, 52:{createElement:(type,props,...children)=>({type,props,children})},
    500:{default:{getItem:key=>disk.get(key),setItem:(key,value)=>disk.set(key,value)}},
    1543:{getPermissionSnapshot:async()=>({notificationsEnabled:true, channels}),
      openPermissionSettings:(...args)=>opens.push(args)},
  };
  const modules = id => deps[id];
  await offerOnce(modules, true);
  rn.AppState.currentState = 'active';
  await offerOnce(modules, false);
  assert.equal(alerts.length, 0);
  await Promise.all([offerOnce(modules, true), offerOnce(modules, true)]);
  await offerOnce(modules, true);
  assert.equal(alerts.length, 1);
  assert.equal(disk.size, 1);
  await alerts[0][2][1].onPress();
  await shortcuts(modules, {}).children.at(-1).props.onPress();
  channels.length = 0;
  await openAlert(modules, 'done');
  assert.deepEqual(opens, [['channel','dsh_task_done_cn_v3'],['channel','dsh_task_attention_cn_v2'],['notifications']]);
});
