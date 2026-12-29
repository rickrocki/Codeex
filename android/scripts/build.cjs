const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const {spawnSync} = require('node:child_process');
const metro = require('metro');
const root = path.resolve(__dirname, '..');
const output = path.join(root, 'android/app/src/main/assets/index.android.bundle');
const work = path.join(root, 'android/app/build/js');
const platforms = {win32:'win64-bin/hermesc.exe', linux:'linux64-bin/hermesc', darwin:'osx-bin/hermesc'};
const compiler = process.env.HERMESC || path.join(root, 'node_modules/hermes-compiler/hermesc', platforms[process.platform]);
const sha = data => crypto.createHash('sha256').update(data).digest('hex');

async function build() {
  fs.mkdirSync(work, {recursive:true});
  fs.mkdirSync(path.dirname(output), {recursive:true});
  const config = await metro.loadConfig({cwd:root, config:path.join(root,'metro.config.js')});
  const testX86 = process.argv.includes('--test-x86');
  const result = await metro.runBuild(config, {
    entry: testX86 ? 'emulator.js' : 'index.js',
    dev:false, minify:false, platform:'android', sourceMap:false
  });
  const code = result.code;
  console.log('Metro', Buffer.byteLength(code), 'bytes');
  fs.writeFileSync(path.join(work,'index.js'), code);
  if (process.argv.includes('--js-only')) return;
  if (!fs.existsSync(compiler)) throw Error('Install the compiler with npm ci');
  const run = spawnSync(compiler, [process.env.HERMES_OPT || '-O0', '-g0', '-emit-binary', '-out', 'client.hbc', 'index.js'],
    {cwd:work, stdio:'inherit'});
  if (run.error) throw run.error;
  if (run.status !== 0) throw Error('hermesc exited ' + run.status);
  const data = fs.readFileSync(path.join(work, 'client.hbc'));
  if (data.readUInt32LE(8) !== 99 || data.length !== data.readUInt32LE(32)) throw Error('Invalid HBC v99');
  const identity = require('../src/build-info.json');
  const report = {identity, testX86, source:sha(code), bundle:sha(data), compiledFunctions:data.readUInt32LE(40)};
  fs.writeFileSync(output, data);
  fs.writeFileSync(path.join(work, 'bundle.json'), JSON.stringify(report,null,2));
  console.log('Built', output, report);
}
build().catch(error => { console.error(error); process.exitCode = 1; });
