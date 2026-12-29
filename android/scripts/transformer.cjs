const worker = require('metro-transform-worker');
const crypto = require('node:crypto');
const fs = require('node:fs');

exports.getCacheKey = config => crypto.createHash('sha256')
  .update(worker.getCacheKey(config)).update(fs.readFileSync(__filename)).digest('hex');

exports.transform = async function transform(config, projectRoot, filename, data, options) {
  // Generated functions already use JavaScript supported by the target VM.
  // Keep their strictness, numbers, long strings, and line boundaries intact.
  // Imported modules, new components, JSX and ordinary files go to Babel.
  const file = filename.replaceAll('\\', '/');
  if (options.type === 'module' && /(?:^|\/)src\/(?:bootstrap\.js|embedded\/literal-\d+\.js|.+\.\d{4}\.js)$/.test(file)) {
    const body = data.toString('utf8');
    if (file.includes('/embedded/') || !/(?:\brequire\s*\(|^\s*(?:import|export)\s)/m.test(body)) {
      const code = '__d(function(global, require, importDefault, importAll, module, exports, dependencyMap) {\n' + body + '\n});';
      let lineCount = 1;
      for (let pos = code.indexOf('\n'); pos >= 0; pos = code.indexOf('\n', pos + 1)) lineCount++;
      return {dependencies: [], output: [{type:'js/module', data:{code, lineCount, map:[], functionMap:null}}]};
    }
  }
  return worker.transform(config, projectRoot, filename, data, options);
};
