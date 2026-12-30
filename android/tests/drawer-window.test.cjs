'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
const H = require('../runtime/hermes');

function load(factory) {
  const exports = {};
  const react = {useSyncExternalStore: (_, snapshot) => snapshot()};
  factory(H)(globalThis, () => react, null, null, {}, exports, [0]);
  return exports;
}

test('workspace rows are visible without scrolling below eight recent sessions', () => {
  const layout = load(require('../src/drawer/useDrawerAttentionHeight.2767'));
  const {drawerWindowFor} = load(require('../src/drawer/useDrawerWindow.2361'));
  // The workspace container follows the tabs and the recent list in the same ScrollView.
  layout.publishDrawerAttentionHeight(320);
  layout.publishDrawerHeaderHeight(380);
  const top = layout.useDrawerListPrefix() + 60 + 34;
  const first = drawerWindowFor(5, 32, top, 0, 660);
  assert.equal(first.end, 5);
  assert.equal(first.padBottom, 0);
  assert.equal(layout.drawerListPrefix(), 380);
  assert.equal(layout.useDrawerAttentionHeight(), 320);

  // Expansion still windows a long list and keeps the correct scroll origin.
  const expanded = drawerWindowFor(121, 32, top, 0, 660);
  assert.ok(expanded.end >= 5 && expanded.end < 121);
  assert.equal(drawerWindowFor(121, 32, top, 474 + 20 * 32, 660).visibleStart, 20);
  assert.equal(drawerWindowFor(5, 32, 900, 0, 660).end, 0);
});

test('the latest measured list position survives recent-list changes and archived views', () => {
  const layout = load(require('../src/drawer/useDrawerAttentionHeight.2767'));
  layout.publishDrawerHeaderHeight(380);
  layout.publishDrawerAttentionHeight(320);
  assert.equal(layout.useDrawerListPrefix(), 380);
  layout.publishDrawerAttentionHeight(192);
  layout.publishDrawerHeaderHeight(252);
  assert.equal(layout.useDrawerListPrefix(), 252);
  layout.publishDrawerHeaderHeight(60);
  assert.equal(layout.drawerListPrefix(), 60);
});
