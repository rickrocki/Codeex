'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function drawer() {
  const helpers = vm.createContext({});
  for (const name of ['drawer', 'computers', 'workspaces']) {
    vm.runInContext(fs.readFileSync(path.join(__dirname, '../android/src/' + name + '.js'), 'utf8'), helpers);
  }
  let state = [], i = 0;
  const react = {
    createContext: value => ({ value, get Provider() { return this; } }),
    useContext: c => c.value,
    useState(value) {
      const index = i++;
      if (!(index in state)) state[index] = value;
      return [state[index], next => { state[index] = next; }];
    },
    useMemo: fn => fn(), useEffect: fn => fn(),
    createElement(type, props, ...children) {
      return { type, props: { ...props, children: children.length === 1 ? children[0] : children } };
    },
    cloneElement(node, props, ...children) {
      return { ...node, props: { ...node.props, ...props, ...(children.length ? { children: children[0] } : {}) } };
    },
    Fragment: 'fragment',
  };
  const ui = { useWindowDimensions: () => ({ width: 320, height: 640 }),
    Text: 'text', View: 'view', Pressable: 'press', Modal: 'modal', ScrollView: 'scroll' };
  const button = react.createElement('press', { disabled: true }, react.createElement('text', null, 'Codex'));
  function provide(node) { node.type.value = node.props.value; }
  function render(rows, codex = true, names = [], active, snapshots) {
    i = 0;
    provide(helpers.codeexComputerDirectory(react, null, [names, active, snapshots]));
    const named = helpers.codeexIdentifyComputers(react, rows);
    const devices = helpers.codeexDrawer(named, codex, true);
    const [visible, wrap] = helpers.codeexComputers(react, ui, [devices, codex]);
    provide(wrap(null));
    const tab = helpers.codeexComputerTab(button, {});
    const element = tab.type(tab.props);
    return { devices, visible, pick: wrap(null).props.value?.[2], element };
  }
  return { ...helpers, render, button };
}

const workspace = 'aihub-local-codex-shared';
function computer(deviceId, name = 'Codex · PC') {
  return Object.freeze({ deviceId, name, online: true, groups: [
    { workspaceId: workspace, deviceId, sessions: [{ sessionId: 'same', deviceId, updatedAt: 10 }] },
  ] });
}

test('picker is scoped to Codex and keeps the selected identity across sorting, rename and DSH', () => {
  const { render, button } = drawer();
  const a = computer('one'), b = computer('two');
  const dsh = { deviceId: 'deep', name: 'PC', groups: [{ workspaceId: 'dsh' }] };
  assert.equal(render([a, dsh]).element, button);
  const both = render([a, b, dsh]);
  assert.equal(both.visible.length, 1);
  assert.equal(both.visible[0].deviceId, 'one');
  both.pick('two');
  const switched = render([a, b, dsh]);
  assert.equal(switched.visible[0].groups, switched.devices[1].groups);
  assert.equal(switched.visible[0].groups[0], b.groups[0]);
  const other = render([a, b, dsh], false);
  assert.equal(other.element, button);
  assert.equal(other.visible[0].deviceId, 'deep');
  const renamed = { ...b, name: '办公室' };
  assert.equal(render([renamed, dsh, a]).visible[0].name, '办公室');
  assert.equal(render([a]).visible[0].deviceId, 'one');
  assert.equal(render([b, a]).visible[0].deviceId, 'one');
  assert.equal(b.name, 'Codex · PC');
});

test('offline aliases keep their service, never inherit groups from a different open chat', () => {
  const { render, codeexFlat, codeexWorkspaceAction } = drawer();
  const a = computer('one'), b = { deviceId: 'two', name: '办公室', online: false, groups: [] };
  const dsh = { deviceId: 'dsh', name: 'Codex · 看起来相同', groups: [] };
  const entries = [{ deviceId: 'two', hostName: 'Codex · PC', label: '办公室',
    session: { name: 'Codex · PC', token: 'private' } },
    { deviceId: 'dsh', hostName: 'PC', label: dsh.name }];
  const initial = render([a, b, dsh], true, entries, 'two');
  assert.equal(initial.devices.length, 2);
  const row = initial.visible[0];
  const live = render([a, b], true, [{ deviceId: 'two', label: '办公室' }], 'two',
    { two: { name: 'Codex · PC', token: 'private' } }).visible[0];
  assert.equal(live.hostName, 'Codex · PC');
  assert.equal(live.token, undefined);
  assert.equal(row.deviceId, 'two');
  assert.equal(row.remark, '办公室');
  assert.equal(row.session, undefined);
  assert.equal(codeexFlat(a.groups, initial.visible).length, 0);
  assert.equal(codeexFlat(a.groups, [{ ...row, groups: undefined }]).length, 0);
  assert.equal(codeexFlat(a.groups, undefined), a.groups);
  assert.equal(codeexWorkspaceAction(row, () => row.deviceId)(), 'two');
  assert.equal(render([a, b, dsh], false, entries).visible[0].deviceId, 'dsh');
});

test('dropdown opens, distinguishes same-name hosts and selects by id, including an offline PC', () => {
  const { render } = drawer();
  const rows = [computer('one'), { ...computer('two'), online: false }];
  const trigger = render(rows).element;
  assert.equal(trigger.props.disabled, false);
  assert.equal(trigger.props.children.props.children, 'Codex ▾');
  trigger.props.onPress({ nativeEvent: { pageX: 120, pageY: 46, locationX: 20, locationY: 12 } });
  const modal = render(rows).element.props.children[1];
  const card = modal.props.children.props.children[1];
  const items = card.props.children[1].props.children;
  assert.deepEqual(Array.from(items, x => x.props.key), ['one', 'two']);
  assert.equal(items[0].props.accessibilityState.selected, true);
  assert.equal(items[1].props.children[1].props.children, '离线');
  assert.equal(items[1].props.children[0].props.children[1].props.children, '电脑 2');
  items[1].props.onPress();
  const next = render(rows);
  assert.equal(next.visible[0].deviceId, 'two');
  assert.equal(next.element.props.accessibilityState.expanded, false);
});
