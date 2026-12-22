'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');
const os = require('node:os');
const vm = require('node:vm');
const { replyDelta } = require('../lib/mobile/codex/reply-images');
const { replyFiles } = require('../lib/mobile/codex/reply-files');
const { filePreview } = require('../lib/mobile/file-preview');

test('live images and file citations stay readable at every token boundary', () => {
  const message = '开头![图](preview (1).png)\n:codex-file-citation{path="file.xlsx" purpose="output"}\n完成';
  for (let n = 0; n <= message.length; n++) {
    const run = {};
    const chunks = [message.slice(0,n), message.slice(n)];
    assert.equal(chunks.map(s => replyDelta(run, s)).join(''), '开头［图片加载中］\n［文件加载中］\n完成');
    assert.equal(run.markupTail,'');
  }
  const run = {};
  assert.equal([...message].map(s=>replyDelta(run,s)).join(''),'开头［图片加载中］\n［文件加载中］\n完成');
});

test('Markdown with spaces, nested parentheses and output citations share a single declaration', () => {
  const root = os.tmpdir();
  const raw = '[表](文档 (a (1)).xlsx) :codex-file-citation{path="文档 (a (1)).xlsx"}';
  const { text, files } = replyFiles(raw, root);
  assert.deepEqual([...files.values()],[path.join(root,'文档 (a (1)).xlsx')]);
  assert.equal((text.match(/文档%20%28a%20%281%29%29\.xlsx/g) || []).length,2);
  assert.equal(replyFiles(text, root).text, text);
  assert.equal(replyFiles('普通文本 test.xlsx [网址](https://example.org/test.xlsx)',root).files.size,0);
});

test('bounded thumbnails support OBJ and binary STL without opening external files', async t => {
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'codeex-preview-'));
  t.after(()=>fs.rmSync(dir,{recursive:true}));
  const preview = (name,content) => {
    const target=path.join(dir,name);
    fs.writeFileSync(target,content);
    return filePreview({target,size:fs.statSync(target).size});
  };
  const binary=Buffer.alloc(134);
  binary.writeUInt32LE(1,80);
  binary.writeFloatLE(1,108);
  binary.writeFloatLE(1,124);
  const mesh='mtllib ignored.mtl\nv 0 0 0\nv 1 0 0\nv 0 1 0\nf 1 2 3';
  const thumb = await preview('triangle.obj',mesh);
  assert.match(thumb,/^data:image\/png;base64,iVBOR/);
  assert.equal(await preview('triangle.stl',binary),thumb);
  assert.equal(await preview('invalid.obj',mesh.replace('v 0','v NaN')),undefined);
  assert.equal(await preview('oversize.obj',mesh+' '.repeat(310000)),undefined);
  assert.equal(await preview('broken.apk',Buffer.alloc(64)),undefined);
  assert.equal(await preview('noop.exe',mesh),undefined);
});

function mount() {
  const ctx = vm.createContext({ AbortController });
  vm.runInContext(fs.readFileSync(path.join(__dirname,'../android/src/files.js'),'utf8'), ctx);
  const calls=[];
  let state, cleanup;
  const react = {
    createElement: (type,props,...children) => ({type,props,children}),
    useState: () => [state, v=>{state=v;}],
    useEffect: start => { if (!cleanup) cleanup=start(); },
  };
  const ui = { View:'view', Pressable:'button', Modal:'modal', Text:'text', ScrollView:'scroll',
    useWindowDimensions:()=>({width:360,height:780}) };
  const host = ctx.codeexFileHost(react,ui,[{},{useSafeAreaInsets:()=>({bottom:16})}]);
  const render = () => host.type(host.props);
  render();
  const api = { headers:()=>({}), base:s=>s, request:async(route,req)=>{
    const {sessionId,paths,preview} = JSON.parse(req.body);
    calls.push([route,sessionId,paths[0],preview]);
    return {items:[{name:'中文 (1).zip',size:42,status:'ok',mtime:api.mtime}]};
  }, unwrap:r=>r };
  const link = ctx.codeexLink(() => { calls.push('open'); }, {
    fileNameOfPath: s=>s.split('/').pop(), deliverableTooLargeError:()=>null,
    fetchDeliverableFile: async (client,id,file) => {calls.push(['fetch',id,file.name,file.presentation]);return 'local';},
    saveDeliverableFile: async (file,local) => calls.push(['save',file.name,local]),
  },{ deliverableKindOf:()=> 'archive' });
  const card = ctx.codeexCard((file,action,source,version) => calls.push([action,source,version]),api,'codex-a');
  return { calls,api,link,card,render,finish: choice=>state.finish(choice),cleanup };
}

const tick=()=>new Promise(resolve=>setImmediate(resolve));
test('Android link details first, one tap on Save, no transfer on dismiss or double tap', async () => {
  const ui=mount();
  const open = () => ui.link(ui.api,'codex-a','/work/中文%20%281%29.zip');
  const first = open();
  await open();
  await tick();
  assert.deepEqual(ui.calls,[['/api/mobile/v1/session/artifacts','codex-a','/work/中文%20%281%29.zip',true]]);
  const modal=ui.render();
  assert.match(JSON.stringify(modal),/下载到手机/);
  assert.doesNotMatch(JSON.stringify(modal),/查看文件/);
  modal.props.onRequestClose();
  await first;
  assert.equal(ui.calls.length,1);
  const second=open();
  await tick();
  ui.finish('save');
  await second;
  assert.deepEqual(ui.calls.slice(-2),[['fetch','codex-a','中文 (1).zip','link'],['save','中文 (1).zip','local']]);
  ui.cleanup();
});

test('replacing a same-size output at the same path invalidates both file caches', async () => {
  const ui=mount();
  const file={path:'/report.zip',kind:'archive',name:'report.zip',size:42};
  for (const mtime of [100,100,101]) {
    ui.api.mtime=mtime;
    const link=ui.link(ui.api,'codex-a',file.path);
    await tick();
    ui.finish('save');
    await link;
    const card=ui.card(file,'save','turn-1');
    await tick();
    ui.finish('save');
    await card;
  }
  assert.deepEqual(ui.calls.filter(c=>c[0]==='fetch').map(c=>c[3]),['link:42:100','link:42:100','link:42:101']);
  assert.deepEqual(ui.calls.filter(c=>c[0]==='save' && c[1].startsWith('turn')).map(c=>c[1]),
    ['turn-1:42:100','turn-1:42:100','turn-1:42:101']);
  assert.equal(file.mtime,undefined);
  ui.cleanup();
});

test('Android card actions keep the session, never save a file on the first tap, and ignore late metadata', async () => {
  const ui=mount();
  const file={path:'report.xlsx',name:'report.xlsx',kind:'sheet'};
  const first=ui.card(file,'save','turn',123);
  ui.finish(null);
  await first;
  await tick();
  assert.equal(ui.render(),null);
  const next=ui.card(file,'open','turn');
  await tick();
  assert.match(JSON.stringify(ui.render()),/查看文件/);
  ui.finish('open');
  await next;
  assert.equal(ui.calls.filter(c=>c[0]==='save').length,0);
  assert.deepEqual(ui.calls.at(-1),['open','turn',undefined]);
  await ui.card(file,'share','turn',2);
  assert.deepEqual(ui.calls.at(-1),['share','turn',2]);
  ui.cleanup();
});
