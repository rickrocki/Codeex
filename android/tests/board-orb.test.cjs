const test = require('node:test');
const assert = require('node:assert/strict');
const {size, bounds, position, clamp, anchorFor} = require('../src/drawer/boardOrbPosition');

test('board orb starts centered at the marked depth, measured against the panel', () => {
  const box = bounds(286, 796);
  const pt = position(box);
  assert.equal(pt.x + size / 2, box.width / 2);
  assert.equal(pt.y + size / 2, box.height * .775);
});

test('a full orb plus its touch lift always fits between the header and footer', () => {
  for (const [width, height] of [[260,700],[328,780],[409,264],[120,240]]) {
    const box = bounds(width, height);
    for (const x of [-1000, 100, 1000]) for (const y of [-500, 220, 4000]) {
      const pt = clamp(box, x, y);
      assert.ok(pt.x >= 10 && pt.x + size <= width - 10);
      assert.ok(pt.y >= 92 && pt.y + size <= height - 89);
      const restored = position(box, anchorFor(box, pt));
      assert.ok(Math.hypot(pt.x - restored.x, pt.y - restored.y) < 1e-6);
    }
  }
});

test('rotation reapplies the limits and an unusably small drawer has no target', () => {
  const tall = bounds(320,810);
  const wide = bounds(380,260);
  const anchor = anchorFor(tall, clamp(tall, 0, 3000));
  assert.equal(position(wide, anchor).y, wide.maxY);
  assert.equal(bounds(64, 740), null);
  assert.equal(bounds(300, 120), null);
});
