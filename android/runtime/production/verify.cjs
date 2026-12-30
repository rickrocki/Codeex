'use strict';

const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const versions = require('./versions.json');

// A change to the Android host or the registered graph needs an explicit
// review before linking upstream production code to its native interfaces.
module.exports = function verify() {
  for (const [name, {files}] of Object.entries(versions)) {
    for (const [file, {sha256}] of Object.entries(files)) {
      const data = fs.readFileSync(path.join(__dirname, name, file));
      if (crypto.createHash('sha256').update(data).digest('hex') !== sha256) {
        throw Error('Unexpected production source: ' + name + '/' + file);
      }
    }
  }
  const {modules} = require('../../src/graph.json');
  const graph = new Map(modules.map(m => [m.id, m]));
  const expect = (id, label) => {
    if (graph.get(id)?.label !== label) throw Error('Check the native module binding ' + id);
  };
  expect(52, 'React');
  expect(65, 'ReactFabricProduction');
  expect(66, 'InitializeCore');
  expect(223, 'BatchedBridge');
  expect(233, 'bindings-onmessage');
  expect(1280, 'usePageVisible');
  if (graph.get(65).deps.join(',') !== '66,52,223,233') throw Error('Unexpected Fabric dependencies');
  const host = fs.readFileSync(path.resolve(__dirname,
    '../../android/app/src/main/smali/com/facebook/react/modules/systeminfo/ReactNativeVersion.smali'), 'utf8').replaceAll('\r', '');
  const minor = versions['react-native'].version.split('.')[1];
  if (!host.includes('const/16 v2, 0x' + Number(minor).toString(16) + '\n')) {
    throw Error('Check the React Native version for this Android host');
  }
};
