const path = require('node:path');

// Switch implementations at the module boundary. The app still has one React
// dispatcher, one native view registry and one scheduler. The unused lifted
// sources never enter the app bundle.
const replacements = new Map([
  ['./vendor/react-native/flattenStyle.0043.js', 'flattenStyle'],
  ['./vendor/react-native/unstable_setLogListeners.0098.js', 'deepDiffer'],
  ['./vendor/react-native/diff.0097.js', 'attributes'],
  ['./vendor/react/ReactProduction.0053.js', 'react'],
  ['./vendor/react-native/jsxRuntimeProduction.0196.js', 'jsx'],
  ['./vendor/react/compilerRuntimeProduction.0497.js', 'compiler'],
  ['./vendor/react-native/ReactFabricProduction.0065.js', 'fabric'],
  ['./vendor/react-native/onmessage.0234.js', 'scheduler'],
]);
const host = new Map([
  ['react-native/setup-env', 'setup'],
  ['react-native/react-private-interface', 'private'],
]);

module.exports = function production(context, name) {
  const origin = context.originModulePath.replaceAll('\\', '/');
  const entry = origin.endsWith('/src/register.js') && replacements.get(name);
  if (entry) return path.join(__dirname, 'adapters', entry + '.js');
  if (origin.endsWith('/runtime/production/react-native/ReactFabric-prod.js')) {
    if (name === 'scheduler') return path.join(__dirname, 'scheduler/scheduler.native.production.js');
    if (host.has(name)) return path.join(__dirname, 'adapters', host.get(name) + '.js');
  }
};
