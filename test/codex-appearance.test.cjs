'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ui = {};
const views = [(type, props) => ({ type, props }), 'View'];
for (const file of ['appearance.js', 'drawer.js']) {
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../android/src', file), 'utf8'), ui);
}

function composite(rgba, bg) {
  const [r, g, b, alpha] = rgba.match(/[\d.]+/g).map(Number);
  const base = bg.slice(1).match(/../g).map(x => parseInt(x, 16));
  return '#' + [r,g,b].map((v,i) => Math.round(v * alpha + base[i] * (1-alpha)).toString(16).padStart(2,'0')).join('');
}

function luminance(hex) {
  const [r, g, b] = hex.slice(1).match(/../g).map(pair => {
    const v = parseInt(pair, 16) / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

for (const background of ['#f7f7fa', '#151518']) {
  test('mobile appearance preserves the host theme and readable foregrounds on ' + background, () => {
    const original = Object.freeze({ background, danger: '#CC0033' });
    const c = ui.codeexAppearance(original);
    assert.notEqual(c, original);
    assert.equal(ui.codeexAppearance(original), c);
    assert.equal(ui.codeexAppearance(c), c);
    assert.equal(c.danger, original.danger);
    const face = ui.codeexTab(true, c);
    assert.equal(ui.codeexTab(false, c).backgroundColor, 'transparent');
    assert.ok(ui.codeexSegmentButton().minHeight >= 44);
    assert.ok(ui.codeexSegmentTrack({}, c)[1].width <= 168);
    assert.ok(face.borderTopColor && face.boxShadow);
    const track = composite(ui.codeexSegmentTrack({}, c)[1].backgroundColor, c.sidebarBackground);
    for (const [fg, bg] of [[face.color, composite(face.backgroundColor, track)], [c.text, ui.codeexUserBubble(c).backgroundColor],
      [c.textMuted, c.sidebarBackground], [c.accent, c.cardBg]]) {
      const [low, high] = [fg, bg].map(luminance).sort((a, b) => a - b);
      assert.ok((high + 0.05) / (low + 0.05) >= 4.5, fg + ' on ' + bg);
    }
  });
}

test('the native chat canvas matches the light drawer palette', () => {
  const canvas = {};
  const depth = require('../android/src/theme/depth.1076.js')(require('../android/runtime/hermes.js'));
  depth(globalThis, null, null, null, {}, canvas, []);
  assert.equal(canvas.depth.light.base.toUpperCase(),ui.codeexAppearance({background:'#ffffff'}).background);
  assert.equal(ui.codeexAppearance({background:'#000000'}).background,'#000000');
});

test('frost only opts in marked dialogs and retains their existing props', () => {
  const parent = { pointerEvents: 'auto' };
  const frost = ui.codeexGlassHost(parent);
  assert.equal(frost.pointerEvents, 'auto');
  assert.equal(frost.testID, 'codeex.frosted');
  const src = path.join(__dirname, '../android/src');
  for (const name of ['computers.js', 'transfer.js', 'files.js', 'updates/FrostedDialogs.java']) {
    assert.ok(fs.readFileSync(path.join(src, name), 'utf8').includes(frost.testID), name);
  }
});

test('the translated chat layer retains its animated style, content and a separate drawer tag', () => {
  const src = path.join(__dirname, '../android/src');
  const style = [{ transform: [{ translateX: 298 }] }];
  const page = ui.codeexDrawerPage({ style, children: 'chat' }, views);
  assert.equal(page.style, style);
  const content = page.children.props;
  assert.equal(content.children, 'chat');
  assert.equal(content.collapsable, false);
  assert.equal(content.style.transform, undefined);
  assert.equal(content.testID, 'codeex.drawer.content');
  assert.notEqual(page.testID, ui.codeexGlassHost({}).testID);
  assert.ok(fs.readFileSync(path.join(src, 'updates/DrawerFrost.java'), 'utf8').includes(page.testID));
  // The Metro entry test renders the actual shell and counts the drawer tags.
});

test('menu waits for layout, animates natively and ignores a stale dismissal on reopen', () => {
  const refs = [], tasks = [];
  let pos, deps, cleanup, retained = false;
  const react = {
    useRef(v) { return refs[pos++] ??= { current: v }; },
    useState() { return [retained, value => { retained = value; }]; },
    useMemo(fn) { return fn(); },
    useEffect() {},
    useLayoutEffect(fn, args) {
      if (deps && args.every((v, i) => v === deps[i])) return;
      cleanup?.();
      cleanup = fn();
      deps = args;
    },
  };
  const rn = {
    Easing: { inOut: x => x, quad: x => x ** 2 },
    Animated: {
      Value: class { interpolate(config) { return config; } setValue(v) { this.value = v; } },
      timing(value, options) {
        const task = { options, start(done) { this.done = done; }, stop() { this.stopped = true; } };
        tasks.push(task);
        return task;
      },
    },
  };
  function render(open, ready = true) {
    pos = 0;
    return ui.codeexMenuMotion(react, rn, [open, ready]);
  }
  assert.equal(render(false, false).mounted, false);
  assert.equal(render(true, false).mounted, true);
  assert.equal(tasks.length, 0);
  const first = render(true);
  assert.equal(first.contentStyle.transformOrigin, '92% 0%');
  assert.equal(tasks[0].options.useNativeDriver, true);
  assert.equal(tasks[0].options.duration, 330);
  assert.equal(tasks[0].options.easing, rn.Easing.quad);
  assert.equal(render(false).mounted, true);
  assert.equal(tasks[1].options.toValue, 0);
  render(true);
  assert.equal(tasks[1].stopped, true);
  tasks[1].done({ finished: true });
  assert.equal(retained, true);
  render(false);
  tasks[3].done({ finished: true });
  assert.equal(render(false).mounted, false);
  refs[0].current = true;
  render(true);
  render(false);
  assert.equal(tasks.length, 4);
  assert.equal(retained, false);
});

test('shadow and safe area are applied once on compact screens', () => {
  const menu = ui.codeexMenuStyle({ elevation: 12 })[1];
  assert.equal(menu.elevation, 0);
  assert.ok(menu.boxShadow);
  assert.equal(ui.codeexHeader({}, { topInset: 42 }, 290)[1].marginTop, 10);
});

test('floating drawer keeps children, uses a translucent fill and leaves room for narrow devices', () => {
  for (const background of ['#fff', '#000']) {
    const colors = ui.codeexAppearance({ background });
    const { children: [pane, card] } = ui.codeexDrawerSurface({ children: 'sessions' }, colors, views);
    assert.equal(pane.props.pointerEvents, 'none');
    assert.equal(pane.props.testID, background === '#000' ? 'codeex.glass.dark' : 'codeex.glass.light');
    assert.equal(card.props.children, 'sessions');
    const { style } = card.props;
    assert.ok(style.boxShadow && !style.elevation && style.marginHorizontal <= 8);
    assert.match(style.backgroundColor, /^rgba/);
    assert.match(colors.menuBg, /^rgba/);
  }
});
