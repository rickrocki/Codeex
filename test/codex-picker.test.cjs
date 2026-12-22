'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');
const vm = require('node:vm');

const scope = {};
vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../android/src/models.js'), 'utf8'), scope);

test('legacy single-provider Codex catalog works without weakening explicit routing and visibility', () => {
  const codex = { id: 'codex', models: [{ id: 'example' }] };
  const other = { id: 'other' };
  const routes = scope.codeexRoutable;
  assert.deepEqual([...routes([codex])], [codex]);
  assert.deepEqual([...routes([codex], [])], []);
  assert.deepEqual([...routes([other])], []);
  assert.deepEqual([...routes([codex, other])], []);
  assert.deepEqual([...routes([codex, other], ['other'])], [other]);
  assert.deepEqual([...routes(null, null)], []);
});

function picker() {
  const ref = { current: null };
  const options = ['low', 'medium', 'high', 'persistent'];
  const events = [];
  const props = {
    currentProviderId: 'codex', currentModelId: 'example', effectiveEffort: 'high',
    currentReasoning: { defaultEffort: 'medium', efforts: options.map(id => ({ id })) },
    effortChoices: options.map(effort => ({ effort })),
    teamAvailable: true, onToggleTeam: () => assert.fail('Unexpected team dispatch'),
    onPickEffort: (value, keepOpen) => events.push([value, keepOpen]),
  };
  return { props, events, render: () => scope.codeexModelControls(props, { useRef: () => ref }, k => k) };
}

test('native Persistent selection restores the previous supported level and never toggles a team', async () => {
  const { props, events, render } = picker();
  const initial = render();
  assert.equal(initial[4]('models.picker.team'), 'Persistent');
  assert.equal(initial[5].length, 3);
  initial[3](true);
  props.effectiveEffort = 'persistent';
  assert.equal(render()[1], true);
  assert.equal(render()[6], undefined);
  render()[3](false);
  assert.deepEqual(events, [['persistent', true], ['high', true]]);
  props.currentModelId = 'other';
  render()[3](false);
  assert.equal(events.at(-1)[0], 'medium');
  assert.equal(await scope.codeexGuardTeam('codex-example'), false);
  assert.equal(scope.codeexGuardTeam('other'), null);
});

test('unsupported and unavailable models cannot enter Persistent, DeepSeek retains its own controls', () => {
  const { props, render, events } = picker();
  props.currentReasoning.efforts.pop();
  assert.equal(render()[3], undefined);
  assert.match(render()[4]('models.picker.teamInfo'), /未提供/);
  props.currentReasoning = undefined;
  assert.equal(render()[3], undefined);
  props.currentProviderId = 'deepseek';
  const normal = render();
  assert.equal(normal[3], props.onToggleTeam);
  assert.equal(normal[5], props.effortChoices);
  assert.deepEqual(events, []);
});
