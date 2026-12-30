'use strict';
// Reproducible, offline import from exact npm packages. This is only needed
// when updating the runtime. The APK build uses the checked-in outputs.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const sources = path.resolve(process.argv[2] || '');
const target = path.join(__dirname, '../runtime/production');
const tools = path.resolve(process.argv[3] || sources);
const strip = require(path.join(tools, 'flow-remove-types'));
if (require(path.join(tools, 'flow-remove-types/package.json')).version !== '2.354.0') {
  throw Error('Use flow-remove-types 2.354.0');
}
const inventory = {};
const digest = data => crypto.createHash('sha256').update(data).digest('hex');
function vendor(name, version, plain, typed = []) {
  const root = path.join(sources, name);
  const info = JSON.parse(fs.readFileSync(path.join(root,'package.json'), 'utf8'));
  if (info.name !== name || info.version !== version || info.license !== 'MIT') throw Error('Unexpected dependency: '+name);
  const dir = path.join(target, name);
  fs.mkdirSync(dir,{recursive:true});
  const files = {};
  for (const file of ['LICENSE', ...plain, ...typed]) {
    const data = fs.readFileSync(path.join(root,file));
    const dest = path.basename(file);
    let bytes = data;
    if (typed.includes(file)) {
      const code = strip(data.toString('utf8'), {pretty:true}).toString()
        .replace("import flattenStyle from '../../StyleSheet/flattenStyle';", "const flattenStyle = require('./flattenStyle').default;")
        .replace("import deepDiffer from '../../Utilities/differ/deepDiffer';", "const deepDiffer = require('./deepDiffer').default;")
        .replace(/export default (\w+);/, 'exports.default = $1;')
        .replace(/export function (diff|create)\(/g, 'exports.$1 = function $1(')
        .replace(/[ \t]+$/gm,'').replace(/\n{3,}/g,'\n\n');
      bytes = Buffer.from("'use strict';\nObject.defineProperty(exports, '__esModule', {value: true});\n"+code);
    }
    files[dest] = {source:file,sha256:digest(bytes)};
    fs.writeFileSync(path.join(dir,dest),bytes);
  }
  inventory[name] = {version, files};
}
vendor('react', '19.3.1', ['cjs/react.production.js','cjs/react-jsx-runtime.production.js','cjs/react-compiler-runtime.production.js']);
vendor('scheduler', '0.28.0', ['cjs/scheduler.native.production.js']);
vendor('react-native', '0.89.0', ['Libraries/Renderer/implementations/ReactFabric-prod.js'], [
  'Libraries/StyleSheet/flattenStyle.js',
  'Libraries/Utilities/differ/deepDiffer.js',
  'Libraries/ReactNative/ReactFabricPublicInstance/ReactNativeAttributePayload.js',
]);
fs.writeFileSync(path.join(target,'versions.json'),JSON.stringify(inventory,null,2)+'\n');
