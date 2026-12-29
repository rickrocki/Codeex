'use strict';

// Offline installers. No profile, command text or process output is logged.
const fs=require('node:fs'), os=require('node:os'), path=require('node:path');
const {createHash, randomUUID}=require('node:crypto');
const {spawnSync}=require('node:child_process');
const assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../../..');
const {join,resolve}=path;
const sha=content=>createHash('sha256').update(content).digest('hex');
const data=file=>fs.readFileSync(file);
const hash=file=>fs.existsSync(file)?sha(data(file)):null;
const json=file=>JSON.parse(data(file).toString('utf8').replace(/^\uFEFF/,''));
const equal=(x,y)=>!path.relative(path.resolve(x),path.resolve(y));
const inFolder=(parent,child)=>{
  const rel=path.relative(parent,child);
  return !!rel && !path.isAbsolute(rel) && !rel.startsWith('..');
};
function check(ok,code) { if (!ok) throw Object.assign(new Error('Unavailable'),{exit:code}); }
function put(file,value) {
  fs.mkdirSync(path.dirname(file),{recursive:true});
  const tmp=file+'.'+randomUUID()+'.tmp';
  fs.writeFileSync(tmp,value,{flag:'wx'});
  try { fs.renameSync(tmp,file); }
  catch (e) { fs.unlinkSync(tmp); throw e; }
}

function codex(action,exe) {
  check(exe && path.isAbsolute(exe) && path.basename(exe).toLowerCase()==='codex.exe',20);
  const run=(...args)=>{
    const res=spawnSync(exe,['plugin',...args],{cwd:root,windowsHide:true,shell:false,
      timeout:55000,encoding:'utf8',maxBuffer:4*1024*1024});
    check(res.status===0,21);
    return args.includes('--json')?JSON.parse(res.stdout):null;
  };
  const anchor=process.argv[4];
  if (anchor) check(/^(?:core-v1|service-\d{8}-\d{6}-\d{3})$/.test(anchor),22);
  const market='codeex-local', id='codeex@'+market;
  const dir=join(anchor ? join(path.dirname(root),anchor) : root,'codex-plugin');
  const current=()=>run('marketplace','list','--json').marketplaces.find(m=>m.name===market);
  const installed=()=>run('list','--marketplace',market,'--json').installed.find(x=>x.pluginId===id);
  const prev=current();
  if (prev) check(equal(prev.root,dir),22);
  if (action==='remove') {
    if (!prev) return;
    if (installed()) run('remove',id);
    run('marketplace','remove',market);
    check(!current(),21);
    return;
  }
  if (action==='refresh') {
    if (!prev || !installed()?.enabled) return;
  } else if (prev && installed()?.enabled) return;
  let added=false, registered=false;
  try {
    if (!prev) {
      run('marketplace','add',dir);
      registered=true;
    }
    check(equal(current().root,dir),22);
    const result=run('add',id,'--json');
    added=true;
    check(result.pluginId===id && installed()?.enabled===true &&
      hash(join(result.installedPath,'skills/codeex/Pilot.Plugin.exe'))===
      hash(join(dir,'plugins/codeex/skills/codeex/Pilot.Plugin.exe')),21);
  } catch (e) {
    if (added && !prev) run('remove',id);
    if (registered) run('marketplace','remove',market);
    throw e;
  }
}

// Install only into an unmodified 0.5.209 profile. Pin the existing dependency
// locally without launching a package manager or updating unrelated plugins.
function deepseek(action) {
  const yaml=require('yaml');
  const home=resolve(process.env.DSH_HOME || join(os.homedir(),'.dsh'));
  const profile=join(home,'profiles/desktop');
  const name='dsh-mobile-plugin', spec='file:vendor/codeex-mobile';
  const file=join(profile,'package.json'),lock=join(profile,'pnpm-lock.yaml');
  const pref=join(home,'storages/mobile-plugin/auto-update.json');
  const vendor=join(profile,'vendor/codeex-mobile');
  const dir=join(root,'deepseek'), delta=json(join(dir,'manifest.json'));
  const backupBase=join(home,'backups/codeex-mobile');
  const record=join(backupBase,'current.json');
  check(fs.existsSync(file) && fs.existsSync(lock) && fs.existsSync(join(profile,'node_modules',name,'package.json')),31);
  const live=fs.realpathSync.native(join(profile,'node_modules',name));
  check(inFolder(fs.realpathSync.native(profile),live),32);
  check(json(join(live,'package.json')).version==='0.5.209',31);
  const rels=[...Object.keys(delta),'package.json','icon.png'];
  for (const rel of rels) {
    check(/^(?:lib\/[a-z0-9./-]+\.js|lib\/panel\/index\.html|lib\/mirror\/pusher\.cjs|package\.json|icon\.png)$/.test(rel) && !rel.includes('..'),32);
  }
  function guard(base,p) {
    check(inFolder(base,p),32);
    for (let f=p;!equal(f,base);f=path.dirname(f)) {
      if (fs.existsSync(f)) check(!fs.lstatSync(f).isSymbolicLink(),32);
    }
  }
  for(const p of [vendor,file,lock]) guard(profile,p);
  for(const p of [pref,record]) guard(home,p);
  const changes=[];
  function set(target,value) {
    const old=fs.existsSync(target)?data(target):null;
    if(value===null) { if(old!==null) fs.unlinkSync(target); }
    else put(target,value);
    changes.push(()=>old===null?fs.unlinkSync(target):put(target,old));
  }
  try {
    if(action==='restore') {
      check(fs.existsSync(record),35);
      const entry=json(record);
      check(/^[a-f0-9-]{36}$/.test(entry.id),32);
      const backup=join(backupBase,entry.id);
      const original=join(backup,'plugin');
      const expected=json(join(backup,'digests.json'));
      check(json(file).dependencies[name]===spec && fs.existsSync(vendor),32);
      const pairs=[[file,'package.json'],[lock,'pnpm-lock.yaml'],[pref,'auto-update.json']];
      for (const [dst,src] of pairs) {
        check(hash(dst)===entry.after[src] && hash(join(backup,src))===expected[src],32);
      }
      for (const rel of rels) {
        guard(live,join(live,rel));guard(vendor,join(vendor,rel));
        check(hash(join(live,rel))===entry.files[rel] && hash(join(vendor,rel))===entry.files[rel] &&
          hash(join(original,rel))===expected['plugin/'+rel],32);
      }
      for (const rel of rels) set(join(live,rel),expected['plugin/'+rel]?data(join(original,rel)):null);
      for (const [dst,src] of pairs) set(dst,expected[src]?data(join(backup,src)):null);
      // Keep the retired copy with the backup, including any user-added files.
      fs.renameSync(vendor,join(backup,'retired'));
      changes.push(()=>fs.renameSync(join(backup,'retired'),vendor));
      fs.renameSync(record,join(backup,'restored.json'));
      return;
    }
    check(!fs.existsSync(vendor) && !fs.existsSync(record) && !fs.existsSync(join(profile,'vendor/aihub-local')),33);
    check(json(file).dependencies[name]==='0.5.209' && !json(join(live,'package.json')).aihubLocal,31);
    for (const [rel,v] of Object.entries(delta)) {
      const existing=join(live,rel);
      guard(live,existing);
      check((fs.existsSync(existing)?sha(data(existing).toString('utf8').replaceAll('\r\n','\n')):null)===v.before,32);
      check(hash(join(dir,rel))===v.after,32);
    }
    for(const rel of ['package.json','icon.png']) guard(live,join(live,rel));
    // Compile a new lock entry based on the existing peer resolutions.
    const raw=data(file).toString('utf8'),lockRaw=data(lock).toString('utf8');
    const manifest=raw.replace(/("dsh-mobile-plugin"\s*:\s*)"0\.5\.209"/,'$1"'+spec+'"');
    const resolution=lockRaw
      .replace(/(      dsh-mobile-plugin:\r?\n        specifier: )0\.5\.209(\r?\n        version: )0\.5\.209/,'$1'+spec+'$2'+spec)
      .replace(/(  dsh-mobile-plugin@0\.5\.209:\r?\n    resolution: )\{integrity: [^}]+\}/,'$1{directory: vendor/codeex-mobile, type: directory}')
      .replaceAll('  dsh-mobile-plugin@0.5.209:', '  dsh-mobile-plugin@'+spec+':');
    const parsed=yaml.parse(resolution), key=name+'@'+spec;
    check(JSON.parse(manifest).dependencies[name]===spec && parsed.importers['.'].dependencies[name].version===spec &&
      parsed.packages[key]?.resolution.directory==='vendor/codeex-mobile' && parsed.snapshots[key]?.dependencies?.ws,31);
    if (action==='check') return;
    const id=randomUUID(),backup=join(backupBase,id), original=join(backup,'plugin');
    const pairs=[[file,'package.json',manifest],[lock,'pnpm-lock.yaml',resolution],[pref,'auto-update.json','{"enabled":false}\n']];
    const before={};
    for (const [src,rel] of pairs) {
      before[rel]=hash(src);
      if (before[rel]) put(join(backup,rel),data(src));
    }
    for (const rel of rels) {
      const src=join(live,rel);
      before['plugin/'+rel]=hash(src);
      if (before['plugin/'+rel]) put(join(original,rel),data(src));
    }
    put(join(backup,'digests.json'),JSON.stringify(before));
    const stage=join(backup,'prepared');
    fs.cpSync(live,stage,{recursive:true,force:false,errorOnExist:true,filter:(f)=>{
      const r=path.relative(live,f);
      if (r.split(path.sep).includes('node_modules')) return false;
      check(!fs.lstatSync(f).isSymbolicLink(),32);
      return true;
    }});
    for (const rel of Object.keys(delta)) put(join(stage,rel),data(join(dir,rel)));
    put(join(stage,'package.json'),JSON.stringify({...json(join(stage,'package.json')),aihubLocal:true,private:true},null,2));
    put(join(stage,'icon.png'),data(join(root,'icon.png')));
    for(const [src,rel] of pairs) check(hash(src)===before[rel],32);
    for(const rel of rels) check(hash(join(live,rel))===before['plugin/'+rel],32);
    fs.mkdirSync(path.dirname(vendor),{recursive:true});
    check(!fs.existsSync(vendor),33);
    fs.renameSync(stage,vendor);
    changes.push(()=>fs.renameSync(vendor,stage));
    for (const [dst,,value] of pairs) set(dst,value);
    const files={};
    for (const rel of rels) {
      set(join(live,rel),data(join(vendor,rel)));
      files[rel]=hash(join(vendor,rel));
      assert.equal(hash(join(live,rel)),files[rel]);
    }
    put(record,JSON.stringify({id,files,after:Object.fromEntries(pairs.map(([p,k])=>[k,hash(p)]))}));
  } catch(e) {
    let failed=false;
    for(const undo of changes.reverse()) try {undo();} catch {failed=true;}
    check(!failed,34);
    throw e;
  }
}
try {
  const [action,exe]=process.argv.slice(2);
  if(['add','remove','refresh'].includes(action)) codex(action,exe);
  else if(['install','check','restore'].includes(action)) deepseek(action);
  else throw Error('Unsupported command');
  console.log('ok');
} catch (e) {
  process.exitCode=e.exit || 39;
}
