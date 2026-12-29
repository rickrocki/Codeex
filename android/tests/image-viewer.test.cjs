const assert = require('node:assert/strict');
const {test} = require('node:test');
const vm = require('node:vm');
const H = {...require('../runtime/hermes'), text:require('../src/texts')};

// Run the serialized handlers that Reanimated evaluates on the UI thread.
function viewer() {
  const exports = {};
  const interop = {default: x => x};
  const imports = {0:interop, 2:interop, 4:{StyleSheet:{create:x => x}},
    7:{Easing:{out:x => x}}, 28:{ink:{}}};
  const slots = Array.from({length:35}, (_, i) => i);
  require('../src/media/images/ImageViewer.1545.js')(H)(
    globalThis, id => imports[id], null, null, {}, exports, slots);
  const scope = H.enclosing(exports.default);
  const shared = (value = 0) => ({value});
  const noop = () => {};
  const pages = [];
  const runOnJS = fn => fn;
  const scale = shared(2.5), x = shared(), y = shared(), scrollY = shared();
  const startX = shared(), startY = shared(), startScroll = shared(), startTrack = shared();
  const axis = shared(), pull = shared(), dismissing = shared(), dismissed = shared();
  const track = shared(-400), committed = shared(), previous = {}, next = {};
  const bind = (id, values) => vm.runInNewContext(scope[id].code).bind({__closure:values});
  const start = bind(46, [runOnJS, noop, noop, startX, x, startY, y, startScroll, scrollY,
    pull, noop, track, startTrack, dismissing, dismissed, committed, scale, 1, axis]);
  const move = bind(47, [scale, 1, shared(400), 400, shared(700), 800, startX, startY,
    x, scrollY, y, previous, next, shared(), 4, shared(), track, 1, axis, 8,
    pull, dismissing, shared(), startScroll, shared(), startTrack]);
  const end = bind(53, [scale, 1, shared(), previous, next, 80, 4, 700, committed, shared(),
    runOnJS, step => pages.push(step), track, to => to, 1, 400, {page:{}}, scope[48],
    noop, x, y, shared(), 120, 24, 600, scope[49], shared(), axis, pull, dismissing,
    120, 48, 700, dismissed, 800, scope[50], noop, scope[51], 60, scope[52]]);
  return {scale, x, y, track, pages, start, move, end};
}

for (const direction of [-1, 1]) {
  test('zoom locks fast pans to the image, including beyond its edge, direction ' + direction, () => {
    const v = viewer();
    for (const [distance, position] of [[170, 170], [550, 300], [140, 300], [-90, 210]]) {
      const event = {translationX:direction * distance, translationY:30, velocityX:direction * 1800};
      v.start();
      v.move(event);
      assert.equal(v.track.value, -400);
      v.end(event);
      assert.equal(v.x.value, direction * position);
      assert.equal(v.scale.value, 2.5);
      assert.deepEqual(v.pages, []);
    }
    assert.equal(v.y.value, 120);
  });

  test('returning to fit allows paging only on a new gesture, direction ' + direction, () => {
    const v = viewer();
    const event = {translationX:direction * 240, translationY:0, velocityX:direction * 900};
    v.start();
    v.scale.value = 1;
    v.move(event);
    v.end(event);
    assert.deepEqual(v.pages, []);
    assert.equal(v.track.value, -400);
    v.start();
    v.move(event);
    v.end(event);
    assert.deepEqual(v.pages, [-direction]);
    assert.equal(v.track.value, -(1 - direction) * 400);
  });
}
