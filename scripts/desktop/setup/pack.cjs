'use strict';

// Only build artifacts and plugin metadata belong in the distributable.
// The checkout, runtime state and credentials are never copied recursively.
const fs = require('node:fs'), path = require('node:path'), assert = require('node:assert/strict');
const vm = require('node:vm'), v8 = require('node:v8');
const {execFileSync} = require('node:child_process');
const {createHash} = require('node:crypto');
const root = path.resolve(__dirname, '../../..');
process.chdir(root);
const [out,tools,license,thumbnail] = process.argv.slice(2).map(p => path.resolve(p));
const esbuild = require(path.join(tools,'node_modules/esbuild'));
assert.equal(esbuild.version,'0.25.10');
assert.equal(process.arch,'x64');
assert.equal(process.version,'v24.18.0');
const sha = data => createHash('sha256').update(data).digest('hex');
const read = rel => fs.readFileSync(rel,'utf8');
assert.equal(sha(fs.readFileSync(process.execPath)),'9a4eb5f1c29c6a2e93852ead46b999e284a6a5ca8bab4d4e241d587d025a52de');
assert.equal(sha(fs.readFileSync(license)),'148eacf7863ef4329224a29398623077200a27194aa075569faf4a0a85566ca5');
const tracked = new Set(execFileSync('git',['ls-files','-z'],{encoding:'utf8'}).split('\0'));
const slash = f => f.replaceAll('\\','/');
const write = (name,data) => {
  assert(!path.isAbsolute(name) && !name.split(/[\\/]/).includes('..'));
  const file = path.join(out,name);
  fs.mkdirSync(path.dirname(file),{recursive:true});
  fs.writeFileSync(file,data,{flag:'wx'});
};
const pkg = JSON.parse(read('package.json'));
const select = keys => Object.fromEntries(keys.map(k => [k,pkg[k]]));
write('package.json',JSON.stringify({...select(['name','version','aihubLocal','dshMobileHostActions','dshMobileExtensions']),type:'commonjs'}));
write('runtime/Pilot.Thumbnail.exe',fs.readFileSync(thumbnail));
write('runtime/node.exe',fs.readFileSync(process.execPath));
write('licenses/Node.txt',fs.readFileSync(license));
write('licenses/AIHub.txt',read('LICENSE'));
write('icon.png',fs.readFileSync('icon.png'));

// Compile the module graph with the exact signed Node runtime shipped alongside
// it. Preserve Node's per-file resolution, singleton cache, fork and worker paths.
const entries = new Map(), queue = ['desktop/host.mjs','lib/sidecar-facade-worker.cjs',
  'lib/mobile/stats-worker.cjs','dsh-mobile-credentials/lib/credentials.js','scripts/desktop/setup/integrate.cjs'];
const options = {minify:true,platform:'node',format:'cjs',target:'node24',legalComments:'none',charset:'utf8'};
const outputName = f => f.replace(/\.mjs$/,'.cjs');
const dependencies = new Set();
while (queue.length) {
  const file = queue.shift();
  if (entries.has(file)) continue;
  assert(tracked.has(file) || file==='scripts/desktop/setup/integrate.cjs',file);
  let source = read(file).replace(/^#!.*\r?\n/,'')
    .replace(/const require = createRequire\(import\.meta\.url\);?/g,'')
    .replaceAll('import.meta.url','__url')
    .replace("await import('../lib/impl.js')","require('../lib/impl.js')")
    .replace("from './panel.mjs'","from './panel.cjs'");
  const body = esbuild.transformSync(source,options).code;
  const target = outputName(file);
  entries.set(file,{body,target});
  for(const m of body.matchAll(/\brequire(?:\.resolve)?\(["']([^"']+)["']\)/g)) {
    const spec = m[1];
    if (!spec.startsWith('.')) {dependencies.add(spec);continue;}
    const base = path.posix.normalize(path.posix.join(path.posix.dirname(file),spec));
    if (base==='package.json') continue;
    const dep = [base,base+'.js',base+'.cjs',base+'/index.js',base.replace(/\.cjs$/,'.mjs')].find(s=>tracked.has(s));
    if(dep && /\.(?:js|cjs|mjs)$/.test(dep)) queue.push(dep);
  }
}
assert(entries.has('lib/mobile/codex/runtime.js'));
assert(entries.has('lib/impl.js'));
const bodies = [];
for (const [file,{target,body}] of entries) {
  const loader = slash(path.relative(path.dirname(target),'modules.cjs'));
  const id = bodies.push('(function(exports,require,module,__filename,__dirname,__url){\n'+body+'\n})')-1;
  write(target,'require("'+(loader.startsWith('.')?'':'./')+loader+'")['+id+'].call(exports,exports,require,module,__filename,__dirname,require("node:url").pathToFileURL(__filename'+
    (file==='desktop/host.mjs'?'.replace(/\\.cjs$/,".mjs")':'')+').href);\n');
}
const program = '[\n'+bodies.join(',\n')+'\n]';
v8.setFlagsFromString('--no-lazy --no-flush-bytecode');
const script = new vm.Script(program,{filename:'codeex-runtime'});
const cache = script.createCachedData();
write('modules.bin',cache);
write('modules.cjs',[
  'require("node:v8").setFlagsFromString("--no-lazy --no-flush-bytecode");',
  'const bytes=require("node:fs").readFileSync(require("node:path").join(__dirname,"modules.bin"));',
  'if(require("node:crypto").createHash("sha256").update(bytes).digest("hex")!=="'+sha(cache)+'") throw Error("Damaged runtime");',
  'const script=new (require("node:vm").Script)(" ".repeat('+program.length+'),{filename:"codeex-runtime",cachedData:bytes});',
  'if(script.cachedDataRejected) throw Error("Runtime mismatch");',
  'module.exports=script.runInThisContext();',
].join('\n'));
write('desktop/host.mjs','import api from "./host.cjs";export const {data,initialize,start,query}=api;\n');
write('desktop/panel.mjs','import api from "./panel.cjs";export const {addresses,input,makeConfig,panel}=api;\n');

// Bundle public npm dependencies without developer paths or source maps.
const notices = new Map();
for (const name of ['ws','bonjour-service','qrcode','@deepseek-ai/schemastery','yaml']) {
  const result = esbuild.buildSync({...options,entryPoints:[require.resolve(name)],bundle:true,
    write:false,metafile:true,external:['bufferutil','utf-8-validate','canvas']});
  write('node_modules/'+name+'/index.js',result.outputFiles[0].contents);
  for (const input of Object.keys(result.metafile.inputs)) {
    let dir = path.dirname(path.resolve(input));
    while (dir!==root && path.dirname(dir)!==dir) {
      const manifest = path.join(dir,'package.json');
      if (fs.existsSync(manifest)) {
        const meta=JSON.parse(read(manifest));
        if (meta.name && meta.version) {
          const key = meta.name+' '+meta.version+' ('+meta.license+')';
          if (!notices.has(key)) {
            const file=fs.readdirSync(dir).find(f=>/^(?:licen[cs]e|copying)(?:\.(?:md|txt))?$/i.test(f));
            if (!file) throw Error('Missing license for '+key);
            notices.set(key,read(path.join(dir,file)).trim());
          }
          break;
        }
      }
      dir=path.dirname(dir);
    }
  }
}
write('licenses/Libraries.txt',Array.from(notices,([k,v])=>k+'\n\n'+v+'\n').sort().join('\n---\n\n'));
write('config/public-relay-lines.json','{"schema":1,"lines":[]}');
write('extension-registry/index.json','{"plugins":[]}');

// Ship a complete Pilot adapter. Harness runs its own Node, so compile the
// shared runtime to CommonJS here rather than sharing V8 bytecode.
const files = {};
const emit = (file, content) => {
  write('deepseek/' + file, content);
  files[file] = sha(content);
};
for (const { target, body } of entries.values()) {
  if (!/^(lib|dsh-mobile-credentials)\//.test(target)) continue;
  emit(target, 'const __url=require("node:url").pathToFileURL(__filename).href;\n' + body);
}
for (const name of ['ws','bonjour-service','qrcode','@deepseek-ai/schemastery','yaml']) {
  const file = 'node_modules/'+name+'/index.js';
  emit(file, fs.readFileSync(path.join(out,file)));
}
emit('runtime/Pilot.Thumbnail.exe',fs.readFileSync(thumbnail));
emit('package.json', JSON.stringify({
  ...select(['version','aihubLocal','dshMobileHostActions','dshMobileExtensions','dsh']),
  name:'pilot-harness', type:'commonjs', main:'entry.mjs',
  exports:{'.':'./entry.mjs','./client':'./lib/client.js','./package.json':'./package.json',
    './locale/*.json':'./locale/*.json'},
}));
emit('entry.mjs', 'import impl from "./lib/impl.js";export const {inject,applyPilotDeepSeek:apply}=impl;export const name="pilot-harness";\n');
emit('lib/client.js',esbuild.transformSync(read('lib/client.js').replaceAll('dsh-mobile-plugin','pilot-harness'),
  { minify:true, target:'es2022', legalComments:'none', charset:'utf8' }).code);
for (const file of tracked) {
  if (/^locale\/[a-zA-Z_-]+\.json$/.test(file) || ['lib/panel/index.html','icon.png'].includes(file))
    emit(file, fs.readFileSync(file));
}
for (const file of ['config/public-relay-lines.json','extension-registry/index.json','licenses/Libraries.txt','licenses/AIHub.txt'])
  emit(file,fs.readFileSync(path.join(out,file)));
assert(files['lib/mobile/pilot-sync.js'] && files['lib/sidecar-facade-worker.cjs']);
write('deepseek/manifest.json',JSON.stringify(files));
for (const f of ['.agents/plugins/marketplace.json','plugins/codeex/.codex-plugin/plugin.json','plugins/codeex/assets/icon.png']) {
  assert(tracked.has('codex-plugin/'+f));
  write('codex-plugin/'+f,fs.readFileSync('codex-plugin/'+f));
}
const skill='codex-plugin/plugins/codeex/skills/codeex/';
const header=read(skill+'SKILL.md').split('##')[0].split('# Pilot 手机连接')[0];
write(skill+'SKILL.md',header+'# Pilot 手机连接\n\n只在用户要求时调用本技能目录内的 Pilot.Plugin.exe，使用绝对路径。查询连接执行 Status，显示配对窗口执行 Pair。仅在 PairingWindow 为 true 时提示用户在电脑点击「显示二维码」并用 Pilot 扫码。只报告连接状态和设备数量。配对数量不表示手机在线。不要读取配置、会话、设备明细，不输出二维码、地址或凭据，不替用户授权或解绑。DeepSeek 在 DeepSeek Harness 的手机面板单独配对。\n');
console.log('Compiled',entries.size,'runtime modules,',notices.size,'third-party notices.');
console.log('Runtime imports:',[...dependencies].filter(k=>!require('node:module').isBuiltin(k)).sort().join(', '));
