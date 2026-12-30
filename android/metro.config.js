const path = require('node:path');
const production = require('./runtime/production/resolve.cjs');
const {getDefaultConfig, mergeConfig} = require('metro-config');

// Use the exact JS implementations that match the native runtime. Loading a
// second copy of React, in particular, would create a second hook dispatcher.
const aliases = {
  'react': 'react',
  'react-native': 'react-native',
  'react/jsx-runtime': 'jsx-runtime',
  'react-native-gesture-handler': 'gesture-handler',
  'react-native-reanimated': 'reanimated',
};
module.exports = (async () => mergeConfig(await getDefaultConfig(__dirname), {
  projectRoot: __dirname,
  maxWorkers: 3,
  transformerPath: require.resolve('./scripts/transformer.cjs'),
  resolver: {
    blockList: [/[\\/](?:private|recovery|\.gradle|\.local)[\\/]/, /[\\/]android[\\/]app[\\/](?:build|src)[\\/]/],
    useWatchman: false,
    resolveRequest(context, name, platform) {
      const filePath = production(context, name);
      if (filePath) return {type:'sourceFile', filePath};
      if (Object.prototype.hasOwnProperty.call(aliases, name)) {
        return {type:'sourceFile', filePath:path.join(__dirname, 'runtime', 'libraries', aliases[name] + '.js')};
      }
      return context.resolveRequest(context, name, platform);
    }
  }
}))();
