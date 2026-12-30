const {test} = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const {codeexUseBoardSlide} = require('../src/app/home/boardSlide');

function screen() {
  const origin = {current:null}, values = [], opened = [];
  let i, deps;
  const React = {
    useRef: () => origin,
    useMemo: fn => fn(),
    useLayoutEffect(fn, next) {
      if (!deps || next.some((value, n) => value !== deps[n])) fn();
      deps = next;
    },
  };
  const animated = {
    useSharedValue: value => values[i++] ||= {value},
    useAnimatedStyle: fn => {
      const worklet = vm.runInNewContext(fn.__initData.code);
      return () => {
        const x = worklet.call(fn).transform[0].translateX;
        assert.equal(fn().transform[0].translateX, x);
        return x;
      };
    },
  };
  function render(active, slots, width = 400) {
    i = 0;
    return codeexUseBoardSlide(React, animated, {
      active, slots, atHome:!active, width, onOpenChat:(...args) => opened.push(args),
    });
  }
  return {render, opened};
}

test('sliding pages stay adjacent and return to the retained device and conversation only once', () => {
  const {render, opened} = screen();
  const chat = {sessionId:'same', deviceId:'office', title:'A'};
  const slots = [{...chat, deviceId:'personal'}, chat];
  assert.equal(render(null, slots).enabled, false);
  const from = render(chat, slots);
  from.gesture.progress.value = 0.25;
  assert.deepEqual([from.chatStyle(), from.boardStyle()], [-100, 300]);
  from.gesture.target.value = 1;
  from.open(() => opened.push('board'));
  render(chat, slots);
  const board = render(null, slots, 480);
  assert.deepEqual([board.chatStyle(), board.boardStyle()], [-120, 360]);
  assert.equal(board.chat, chat);
  board.back();
  board.back();
  assert.deepEqual(opened, ['board', ['same', 'A', 'office']]);
});

test('another chat or an evicted surface cancels the board return and clears its transform', () => {
  for (const next of [null, {sessionId:'b',deviceId:'pc'}]) {
    const {render, opened} = screen();
    const chat = {sessionId:'a',deviceId:'pc'};
    const from = render(chat, [chat]);
    from.open(() => {});
    from.gesture.progress.value = from.gesture.target.value = 1;
    const stale = render(null, [chat]).back;
    const redirected = render(next, next ? [chat,next] : []);
    assert.equal(redirected.chatStyle(), 0);
    stale();
    assert.equal(render(null, [chat]).back, undefined);
    assert.deepEqual(opened, []);
  }
});
