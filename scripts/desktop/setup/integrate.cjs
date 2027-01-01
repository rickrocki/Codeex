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

// Only the profile manifest selects the active mobile provider. Do not load,
// patch or uninstall the former connection plugin. Keep its files for restore.
function deepseek(action) {
  const yaml=require('yaml');
  const home=resolve(process.env.DSH_HOME || join(os.homedir(),'.dsh'));
  const profile=join(home,'profiles/desktop');
  const name='pilot-harness', legacy='dsh-mobile-plugin', spec='file:vendor/'+name;
  const backup=join(home,'backups',name);
  const record=join(backup,'current.json');
  const dir=join(root,'deepseek');
  const targets=[join(profile,'vendor',name),join(profile,'node_modules',name)];
  const settings=['package.json','pnpm-lock.yaml'];
  const file=join(profile,settings[0]);
  const lock=join(profile,settings[1]);
  function guard(p) {
    check(inFolder(home,p),32);
    for(let f=p; !equal(f,home); f=path.dirname(f)) {
      if(fs.existsSync(f)) check(!fs.lstatSync(f).isSymbolicLink(),32);
    }
  }
  for(const p of [file,lock,record,...targets]) guard(p);
  check(fs.existsSync(file),31);
  const changes=[];
  function set(dst,value) {
    guard(dst);
    const old=fs.existsSync(dst)?data(dst):null;
    if(value===null) { if(old===null) return; fs.unlinkSync(dst); }
    else put(dst,value);
    changes.push(()=>old===null?fs.unlinkSync(dst):put(dst,old));
  }
  const safePath=(base,rel)=>{
    check(/^[a-zA-Z0-9_@./-]+$/.test(rel) && !rel.includes('..') && inFolder(base,resolve(base,rel)),32);
    const dst=join(base,rel);
    guard(dst);
    return dst;
  };
  try {
    const current=fs.existsSync(record)?json(record):null;
    if(action==='restore') check(current,35);
    let preserveProfile=false;
    if(current) {
      check(/^[a-f0-9-]{36}$/.test(current.id),32);
      for(const key of settings) {
        const original=safePath(join(backup,current.id),key);
        check(hash(original)===current.before[key],32);
        if(hash(join(profile,key))!==current.after[key]) preserveProfile=true;
      }
      for(const target of targets) for(const [rel,expected] of Object.entries(current.files)) {
        check(hash(safePath(target,rel))===expected,32);
      }
    } else {
      check(!targets.some(p=>fs.existsSync(p)),32);
    }
    // Other DSH bundles may have changed since initial installation. Update
    // only verified Pilot-owned files, never overwrite new user configuration.
    if(preserveProfile) {
      const now=json(file);
      check(action!=='restore' && now.dependencies?.[name]===spec &&
        now.dsh?.profile?.bundles?.filter(n=>n===name).length===1 &&
        !now.dsh.profile.bundles.includes(legacy),32);
    }
    if(action==='restore') {
      for(const key of settings) set(join(profile,key),current.before[key]===null?null:data(join(backup,current.id,key)));
      for(const target of targets) for(const rel of Object.keys(current.files)) set(safePath(target,rel),null);
      set(record,null);
      // Only remove our own empty directories. Preserve any user additions.
      for(const target of targets) for(const rel of Object.keys(current.files)) {
        for(let p=path.dirname(join(target,rel)); equal(p,target)||inFolder(target,p);p=path.dirname(p)) {
          try {fs.rmdirSync(p);} catch {break;}
        }
      }
      return;
    }
    const meta=json(file), bundles=meta.dsh?.profile?.bundles;
    check(Array.isArray(bundles) && bundles.every(item=>typeof item==='string'),31);
    check(current || (!bundles.includes(name) && !meta.dependencies?.[name]),32);
    meta.dsh.profile.bundles=bundles.filter(item=>item!==legacy && item!==name).concat(name);
    meta.dependencies ||= {};
    delete meta.dependencies[legacy];
    meta.dependencies[name]=spec;
    const result={'package.json':JSON.stringify(meta,null,2)+'\n'};
    if(fs.existsSync(lock)) {
      const document=yaml.parse(data(lock).toString('utf8'));
      const project=document.importers?.['.'];
      check(project && String(document.lockfileVersion).startsWith('9'),31);
      project.dependencies ||= {};
      delete project.dependencies[legacy];
      project.dependencies[name]={specifier:spec,version:spec};
      (document.packages ||= {})[name+'@'+spec]={resolution:{directory:'vendor/'+name,type:'directory'}};
      (document.snapshots ||= {})[name+'@'+spec]={};
      result['pnpm-lock.yaml']=yaml.stringify(document,{lineWidth:0});
    }
    const files=json(join(dir,'manifest.json'));
    for(const [rel,expected] of Object.entries(files)) {
      for(const target of targets) {
        const dst=safePath(target,rel);
        if(!current?.files[rel]) check(!fs.existsSync(dst),32);
      }
      check(hash(join(dir,rel))===expected,32);
    }
    const hook='- insert:\n    - id: pilot-harness\n      name: pilot-harness\n';
    for(const target of targets) {
      const dst=safePath(target,'cordis.patch.yml');
      if(!current) check(!fs.existsSync(dst),32);
    }
    files['cordis.patch.yml']=sha(hook);
    if(action==='check') return;
    const id=current?.id || randomUUID();
    const before=current?.before || {}, after={};
    if(!current) for(const key of settings) {
      const src=join(profile,key);
      before[key]=hash(src);
      if(before[key]!==null) set(join(backup,id,key),data(src));
    }
    for(const target of targets) {
      for(const rel of Object.keys(current?.files || {})) if(!files[rel]) set(safePath(target,rel),null);
      for(const [rel,expected] of Object.entries(files)) {
        const dst=safePath(target,rel);
        if(hash(dst)===expected) continue;
        set(dst,rel==='cordis.patch.yml'?hook:data(join(dir,rel)));
        check(hash(dst)===expected,32);
      }
    }
    for(const key of settings) {
      if(!preserveProfile && result[key]) set(join(profile,key),result[key]);
      after[key]=preserveProfile?current.after[key]:hash(join(profile,key));
    }
    set(record,JSON.stringify({id,files,before,after}));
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
