'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const H=require('../runtime/hermes');
const modules=require('../src/graph.json').modules;
const recovery=require('../src/network/deviceRecovery');
global.HermesInternal={concat:String.prototype.concat};

function load(id, cache=new Map()) {
  if (cache.has(id)) return cache.get(id);
  const info=modules.find(m=>m.id===id);
  const module={exports:{}};
  cache.set(id,module.exports);
  require('../'+info.path)(H)(globalThis,key=>load(key,cache),null,null,module,module.exports,info.deps);
  cache.set(id,module.exports);
  return module.exports;
}

test('a stalled native status read is aborted and releases its slot for the next probe', async t=>{
  t.mock.timers.enable({apis:['setTimeout']});
  const {statusDomain}=load(1771);
  const late=Promise.withResolvers();
  let init, signal, hang=true;
  const api={...statusDomain,headers:()=>({}),base:path=>path,
    request(_url,options){init=options;return hang?late.promise:Promise.resolve({ok:true});},
    unwrap(body,raw,s){signal=s;return body;}
  };
  const call=recovery.status(api,{suppressCloudflareFallback:true});
  assert.equal(init.suppressCloudflareFallback,true);
  assert.equal(init.signal.aborted,false);
  t.mock.timers.tick(12000);
  await assert.rejects(call,{code:'probe-timeout'});
  assert.equal(init.signal.aborted,true);
  hang=false;
  assert.deepEqual(await recovery.status(api,{}),{ok:true});
  assert.equal(signal,init.signal);
  late.resolve({ok:false});
});

test('live traffic protects only this pairing, not stale connections or revocations',t=>{
  t.mock.timers.enable({apis:['Date'],now:100000});
  const api={session:{instanceId:'computer',deviceId:'phone'}};
  const miss=()=>recovery.canIgnoreMiss(api,{code:'probe-timeout'});
  assert.equal(miss(),false);
  recovery.received(api);
  assert.equal(miss(),true);
  for(const code of ['device-revoked','device-expired','e2ee-bad-envelope','auth-failed','http-403'])
    assert.equal(recovery.canIgnoreMiss(api,{code}),false);
  api.session.instanceId='other';
  assert.equal(miss(),false);
  api.session.instanceId='computer';
  t.mock.timers.tick(15000);
  assert.equal(miss(),false);
});

test('repeated losses refresh the route and rotate a silent stream without dropping pending writes', t=>{
  t.mock.timers.enable({apis:['Date'],now:100000});
  const ops=[];
  const mux={requests:1,connection:{client:{pending:new Map(),streams:new Set([1])}},
    retained:true,isOpen:true,wake(x){ops.push(['rotate',x])}};
  const api={session:{instanceId:'a'},muxManager:mux,resetRouteWindows:()=>ops.push('reset'),muxWarm:()=>ops.push('warm')};
  recovery.recover(api,2);
  mux.requests=0;
  recovery.recover(api,1);
  assert.deepEqual(ops,[]);
  recovery.recover(api,2);
  recovery.recover(api,3);
  assert.deepEqual(ops,['reset','warm']);
  t.mock.timers.tick(30000);
  mux.connection.client.pending.set(1,true);
  recovery.recover(api,4);
  mux.connection.client.pending.clear();
  recovery.recover(api,5);
  assert.deepEqual(ops.slice(2),['reset',['rotate',true],'warm']);
});

test('slow chat stream failures reconnect promptly except during capacity backoff',()=>{
  const policy=load(2569);
  for(let attempt=0;attempt<=12;attempt++) {
    const sample={attempt,lastAttemptMs:100000,rttMs:750,foreground:true};
    const delay=policy.reconnectDelayMs(sample);
    assert.ok(delay>0 && delay<=([1000,2000,4000,8000][attempt] || 15000));
    assert.ok(policy.reconnectDelayMs({...sample,capacityLimited:true})>=20000);
  }
});

// Exercise the same serialized worklets Reanimated installs on the UI thread.
const source=fs.readFileSync(require.resolve('../src/app/home/useHomeDrawerGesture.2963'),'utf8');
function worklet(i,closure){
  const code=source.split('\n').find(line=>line.includes('code: "(function useHomeDrawerGestureTs'+i+'('));
  const body=JSON.parse(code.slice(code.indexOf('"'),code.lastIndexOf('"')+1));
  return vm.runInNewContext(body).bind({__closure:closure});
}
function pan(dx,vx,{open=0,dy=0,success=true,selected=false,held=false,atBoard=0,width=400,motion=true}={}){
  const sv=value=>({value}), view=sv(open), position=sv(atBoard), start=sv(0), right=sv(0);
  const pane=sv(0),accept=sv(false),settled=sv(false),hold=sv(held),calls=[];
  const pass=fn=>fn, noop=()=>{}, apply=(...args)=>calls.push(args);
  const frames=[], springs=[];
  const board={width,target:sv(atBoard),spring:motion && ((value,to,velocity)=>{
    springs.push([value.value,to,velocity]);
    value.value=to;
  })};
  worklet(3,[hold,start,view,right,position,accept,pane])();
  hold.value=held;
  worklet(4,[hold,sv(selected),false,sv(false),accept,settled,sv(false),start,view,right,position,pass,noop,noop,noop])();
  const move=worklet(5,[accept,pane,view,start,300,position,right,board]);
  const event={translationY:dy,velocityX:vx};
  for(const x of [dx].flat()){
    event.translationX=x;
    move(event);
    frames.push([view.value,position.value]);
  }
  worklet(6,[accept,settled,300,pane,view,position,noop,pass,apply,board])(event,success);
  worklet(7,[sv(true),pass,noop,noop,noop,settled,view,position,sv(open),board,noop,apply])();
  return {frames,springs,position:position.value,calls};
}
const swipe=(...args)=>pan(...args).calls[0];

test('the board tracks the finger both ways and settles from the released position',()=>{
  const show=pan([-100,-300,-200],-800);
  assert.deepEqual(show.frames,[[0,0.25],[0,0.75],[0,0.5]]);
  assert.deepEqual(show.springs,[[0.5,1,2]]);
  assert.deepEqual(show.calls,[[0,0,true]]);
  const back=pan([100,200,300],600,{atBoard:1});
  assert.deepEqual(back.frames,[[0,0.75],[0,0.5],[0,0.25]]);
  assert.deepEqual(back.springs,[[0.25,0,-1.5]]);
  assert.deepEqual(back.calls,[[0,0,'back']]);
  assert.equal(pan(-140,-100,{motion:false}).position,1);
  assert.equal(pan(42,550,{atBoard:1,motion:false}).position,0);
});

test('reversing, cancelling or scrolling never opens the opposite drawer',()=>{
  for(const atBoard of [0,1]){
    const sign=atBoard ? 1 : -1;
    const reversed=pan([300*sign,-130*sign],-750*sign,{atBoard});
    assert.deepEqual(reversed.frames.at(-1),[0,atBoard]);
    assert.deepEqual(reversed.calls,[[0,0,false]]);
    assert.equal(pan(165*sign,-800*sign,{atBoard}).position,atBoard);
    assert.equal(pan(120*sign,600*sign,{atBoard,dy:150}).position,atBoard);
    const cancelled=pan(315*sign,700*sign,{atBoard,success:false});
    assert.equal(cancelled.position,atBoard);
    assert.deepEqual(cancelled.calls,[]);
  }
});

test('left swipe opens the board only from a closed drawer, right swipe still opens the drawer',()=>{
  assert.deepEqual(swipe(-120,-100),[0,0,true]);
  assert.deepEqual(swipe(-42,-500),[0,0,true]);
  assert.deepEqual(swipe(150,100),[1,0,false]);
  assert.deepEqual(swipe(-260,-500,{open:1}),[0,0,false]);
  assert.deepEqual(swipe(-50,-80),[0,0,false]);
  assert.deepEqual(swipe(-90,-500,{dy:100}),[0,0,false]);
  assert.deepEqual(swipe(150,100,{width:0}),[1,0,false]);
  assert.deepEqual(swipe(-150,-500,{width:0}),[0,0,false]);
  for(const option of [{success:false},{selected:true},{held:true}]) assert.equal(swipe(-130,-500,option),undefined);
});

function boardNavigation() {
  const screen=fs.readFileSync(require.resolve('../src/chat/SessionListScreen.2508'),'utf8');
  const helper=screen.slice(screen.indexOf('function showBoard'),screen.indexOf('module.exports ='));
  const attach=screen.split('\n').find(line=>line.includes('r21.onBoard ='));
  const events=[];
  const scope={5:()=>events.push('close'),p:[()=>({setHomeMode:mode=>events.push(mode)}),[]]};
  const {useBoardBack,render}=vm.runInNewContext(helper+'\n({useBoardBack,render(r31,swipeOrigin){const r21={};'+attach+' r31=[];return r21.onBoard;}})');
  let ref, deps, back;
  const react={
    useRef:current=>ref ??= {current},
    useLayoutEffect(fn,next) {
      if (!deps || next.some((d,i)=>d!==deps[i])) fn();
      deps=next;
    },
  };
  const open=(...args)=>events.push(args);
  function screenFor(chat,slots) {
    const origin=useBoardBack(react,fn=>{back=fn;},{activeChat:chat,onOpenChat:open},slots,true);
    return {swipe:render({...scope,9:chat,63:chat?.sessionId},origin),back};
  }
  return {events,screenFor};
}

test('a swipe retains the original chat across renders and Android back restores it only once',()=>{
  const {events,screenFor}=boardNavigation();
  const chat={sessionId:'shared',title:'Project',deviceId:'office'};
  const slots=[{...chat,deviceId:'home'},chat];
  assert.equal(screenFor(null,slots).back,undefined);
  screenFor(chat,slots).swipe();
  assert.deepEqual(events,['work','close']);
  screenFor(chat,slots); // the close animation still shows the chat
  const board=screenFor(null,slots);
  assert.equal(board.swipe,undefined);
  board.back();
  board.back();
  assert.deepEqual(events,['work','close',['shared','Project','office']]);
  screenFor(chat,slots);
  assert.equal(screenFor(null,slots).back,undefined);
});

test('opening another chat or losing the original surface drops the board return target',()=>{
  const {events,screenFor}=boardNavigation();
  const a={sessionId:'a',deviceId:'pc'}, b={sessionId:'b',deviceId:'pc'};
  screenFor(a,[a]).swipe();
  const stale=screenFor(null,[a]).back;
  screenFor(b,[a,b]);
  stale();
  assert.equal(screenFor(null,[a,b]).back,undefined);
  screenFor(b,[a,b]).swipe();
  assert.equal(screenFor(null,[a]).back,undefined);
  assert.equal(screenFor(null,[a,b]).back,undefined);
  assert.deepEqual(events,['work','close','work','close']);
});

test('a swipe that reveals a parent chat does not arm a later visit to the board',()=>{
  const {screenFor}=boardNavigation();
  const parent={sessionId:'parent',deviceId:'pc'}, child={sessionId:'child',deviceId:'pc'};
  screenFor(child,[parent,child]).swipe();
  screenFor(parent,[parent,child]);
  assert.equal(screenFor(null,[parent,child]).back,undefined);
});

test('the board success message only applies to a settled pull refresh', async ()=>{
  const toasts=[];
  const snapshot={items:[],drawerSyncState:'settled'};
  const store={getSnapshot:()=>snapshot,getDecorationRevision:()=>0,refreshFromUser:async()=>{}};
  const hooks={useMemo:fn=>fn(),useCallback:fn=>fn,useEffect:()=>{},useRef:current=>({current}),
    useState:value=>[typeof value==='function'?value():value,()=>{}]};
  const {useSessionsPoll}=load(2737,new Map([
    [52,hooks],[2156,{getSessionStore:()=>store}],[1202,{useRetryFeedback:()=>({})}],
    [2738,{useSessionReadRevision:()=>0}],[1204,{showToast:toast=>toasts.push(toast)}],
  ]));
  const {refresh}=useSessionsPoll({},0,true,key=>key,{decorateRows:false});
  const board={successText:'已同步'};
  await refresh(board);
  await refresh();
  snapshot.degraded=true;
  await refresh(board);
  snapshot.error='连接已断开';
  await refresh(board);
  assert.deepEqual(toasts,[
    {text:'已同步',tone:'success'}, {text:'已重新加载',tone:'success'},
    {text:'重试失败，请再试一次',tone:'warn'}, {text:'连接已断开',tone:'warn'},
  ]);
});
