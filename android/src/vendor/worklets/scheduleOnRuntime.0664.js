// Metro 664 · scheduleOnRuntime
module.exports = function(H) {
  // F665
  function make665(env) {
    return H.capture(function module664(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, step;
      r6 = H.scope(env);
      r9 = metroRequire;
      r6[0] = r9;
      r8 = exports;
      r4 = dependencies;
      r6[1] = r4;
      r5 = make6265(r6);
      r13 = make6266(r6);
      r7 = make6273(r6);
      r10 = globalThis;
      r14 = H.globalValue("Object");
      r12 = r14.defineProperty;
      r11 = "__esModule";
      r10 = {value: true};
      r10 = Reflect.apply(r12, r14, [r8, r11, r10]);
      r2 = void 0;
      r8.UIRuntimeId = r2;
      r8.abortWorkletRuntime = r7;
      r10 = make6264(r6);
      r8.createWorkletRuntime = r10;
      r10 = make6271(r6);
      r8.getUIRuntimeHolder = r10;
      r10 = make6272(r6);
      r8.getUISchedulerHolder = r10;
      r8.runOnRuntime = r2;
      r10 = make6269(r6);
      r8.runOnRuntimeAsync = r10;
      r10 = make6270(r6);
      r8.runOnRuntimeAsyncWithId = r10;
      r10 = make6267(r6);
      r8.runOnRuntimeSync = r10;
      r10 = make6268(r6);
      r8.runOnRuntimeSyncWithId = r10;
      r8.scheduleOnRuntime = r5;
      r8.scheduleOnRuntimeWithId = r13;
      r10 = r4[0];
      r10 = Reflect.apply(r9, r2, [r10]);
      r10 = r10.RuntimeKind;
      r10 = r10.UI;
      r8.UIRuntimeId = r10;
      r10 = {code: "(function pnpm_runtimesNativeTs1(){let[setupSerializer,setupConsole,runtimeBoundCapturableConsole,__DEV__,setupConsoleForwarding,installLazyBundleRegistrar,lazyBundleRegistrar,enableEventLoop,setupRunLoop,animationQueuePollingRate,initializerFn]=this.__closure;var _initializerFn;setupSerializer();if(!globalThis._WORKLETS_BUNDLE_MODE_ENABLED){setupConsole(runtimeBoundCapturableConsole);}else if(__DEV__){setupConsoleForwarding(runtimeBoundCapturableConsole);installLazyBundleRegistrar(lazyBundleRegistrar);}if(enableEventLoop){setupRunLoop(animationQueuePollingRate);}(_initializerFn=initializerFn)===null||_initializerFn===void 0||_initializerFn();})"};
      r6[2] = r10;
      r10 = {code: "(function pnpm_runtimesNativeTs2(){let[worklet,args]=this.__closure;worklet(...args);})"};
      r6[3] = r10;
      r10 = r4[7];
      r10 = Reflect.apply(r9, r2, [r10]);
      r10 = r10.isBundleModeEnabled;
      r10 = Reflect.apply(r10, r2, []);
      if (!(r10)) {
        r11 = {code: "(function pnpm_runtimesNativeTs3(){let[worklet,args]=this.__closure;worklet(...args);})"};
        r12 = {code: "(function scheduleOnRuntimeWorklet_Pnpm_runtimesNativeTs4(workletRuntime,worklet,...args){let[__DEV__,isWorkletFunction,_worklet_8456421177017_init_data]=this.__closure;if(__DEV__&&!isWorkletFunction(worklet)){throw new Error('[Worklets] The function passed to `scheduleOnRuntime` is not a worklet.');}globalThis.__workletsModuleProxy.scheduleOnRuntime(workletRuntime,globalThis.__serializer(function scheduleOnRuntimeWorklet_Pnpm_runtimesNativeTs4([_worklet_8456421177017_init_data,worklet,args]){const pnpm_runtimesNativeTs3=function(){worklet(...args);};pnpm_runtimesNativeTs3.__closure=[worklet,args];pnpm_runtimesNativeTs3.__workletHash=8456421177017;pnpm_runtimesNativeTs3.__initData=_worklet_8456421177017_init_data;return pnpm_runtimesNativeTs3;}([_worklet_8456421177017_init_data,worklet,args])));})"};
        r10 = [];
        r10[0] = r12;
        r1 = false;
        r10[1] = r1;
        r12 = r4[2];
        r12 = Reflect.apply(r9, r2, [r12]);
        r12 = r12.isWorkletFunction;
        r10[2] = r12;
        r10[3] = r11;
        r11 = H.scope(env);
        r11[0] = r2;
        r11[1] = r2;
        r11[2] = r2;
        r17 = r10;
        r14 = H.begin(r17);
        r10 = r17;
        step = H.next(r14); if (step) { r12 = step.value; } else { r14 = r12 = void 0; };
        r10 = r14;
        r1 = r10 === r2;
        r10 = void 0;
        if (!(r1)) {
          r10 = r12;
        }
        r16 = void 0;
        if (!(r1)) {
          r12 = r17;
          step = H.next(r14); if (step) { r12 = step.value; } else { r14 = r12 = void 0; };
          r15 = r14;
          r3 = r15 === r2;
          r16 = void 0;
          r1 = r3;
          if (!(r3)) {
            r16 = r12;
            r1 = r3;
          }
        }
        r11[0] = r16;
        r15 = void 0;
        if (!(r1)) {
          r12 = r17;
          step = H.next(r14); if (step) { r12 = step.value; } else { r14 = r12 = void 0; };
          r18 = r14;
          r3 = r18 === r2;
          r15 = void 0;
          r1 = r3;
          if (!(r3)) {
            r15 = r12;
            r1 = r3;
          }
        }
        r11[1] = r15;
        r12 = void 0;
        if (!(r1)) {
          step = H.next(r14); if (step) { r17 = step.value; } else { r14 = r17 = void 0; };
          r18 = r14;
          r3 = r18 === r2;
          r12 = void 0;
          r1 = r3;
          if (!(r3)) {
            r12 = r17;
            r1 = r3;
          }
        }
        r11[2] = r12;
        if (!(r1)) {
          H.close(r14, false);
        }
        r14 = make20457(r11);
        r11 = [];
        r11[0] = r16;
        r11[1] = r15;
        r11[2] = r12;
        r14.__closure = r11;
        r0 = 7724622788166.0;
        r14.__workletHash = r0;
        r14.__initData = r10;
        r10 = r4[8];
        r10 = Reflect.apply(r9, r2, [r10]);
        r12 = r10.serializableMappingCache;
        r11 = r12.set;
        r10 = r4[5];
        r10 = Reflect.apply(r9, r2, [r10]);
        r10 = r10.createSerializable;
        r10 = Reflect.apply(r10, r2, [r14]);
        r10 = Reflect.apply(r11, r12, [r5, r10]);
      }
      r10 = {code: "(function pnpm_runtimesNativeTs5(){let[worklet,args]=this.__closure;worklet(...args);})"};
      r6[4] = r10;
      r10 = r4[7];
      r10 = Reflect.apply(r9, r2, [r10]);
      r10 = r10.isBundleModeEnabled;
      r10 = Reflect.apply(r10, r2, []);
      if (!(r10)) {
        r11 = {code: "(function pnpm_runtimesNativeTs6(){let[worklet,args]=this.__closure;worklet(...args);})"};
        r12 = {code: "(function scheduleOnRuntimeWithIdWorklet_Pnpm_runtimesNativeTs7(runtimeId,worklet,...args){let[__DEV__,isWorkletFunction,_worklet_8728884140124_init_data]=this.__closure;if(__DEV__&&!isWorkletFunction(worklet)){throw new Error('[Worklets] The function passed to `scheduleOnRuntimeWithId` is not a worklet.');}globalThis.__workletsModuleProxy.scheduleOnRuntimeWithId(runtimeId,globalThis.__serializer(function scheduleOnRuntimeWithIdWorklet_Pnpm_runtimesNativeTs7([_worklet_8728884140124_init_data,worklet,args]){const pnpm_runtimesNativeTs6=function(){worklet(...args);};pnpm_runtimesNativeTs6.__closure=[worklet,args];pnpm_runtimesNativeTs6.__workletHash=8728884140124;pnpm_runtimesNativeTs6.__initData=_worklet_8728884140124_init_data;return pnpm_runtimesNativeTs6;}([_worklet_8728884140124_init_data,worklet,args])));})"};
        r10 = [];
        r10[0] = r12;
        r1 = false;
        r10[1] = r1;
        r12 = r4[2];
        r12 = Reflect.apply(r9, r2, [r12]);
        r12 = r12.isWorkletFunction;
        r10[2] = r12;
        r10[3] = r11;
        r11 = H.scope(env);
        r11[0] = r2;
        r11[1] = r2;
        r11[2] = r2;
        r17 = r10;
        r14 = H.begin(r17);
        r10 = r17;
        step = H.next(r14); if (step) { r12 = step.value; } else { r14 = r12 = void 0; };
        r10 = r14;
        r1 = r10 === r2;
        r10 = void 0;
        if (!(r1)) {
          r10 = r12;
        }
        r16 = void 0;
        if (!(r1)) {
          r12 = r17;
          step = H.next(r14); if (step) { r12 = step.value; } else { r14 = r12 = void 0; };
          r15 = r14;
          r3 = r15 === r2;
          r16 = void 0;
          r1 = r3;
          if (!(r3)) {
            r16 = r12;
            r1 = r3;
          }
        }
        r11[0] = r16;
        r15 = void 0;
        if (!(r1)) {
          r12 = r17;
          step = H.next(r14); if (step) { r12 = step.value; } else { r14 = r12 = void 0; };
          r18 = r14;
          r3 = r18 === r2;
          r15 = void 0;
          r1 = r3;
          if (!(r3)) {
            r15 = r12;
            r1 = r3;
          }
        }
        r11[1] = r15;
        r12 = void 0;
        if (!(r1)) {
          step = H.next(r14); if (step) { r17 = step.value; } else { r14 = r17 = void 0; };
          r18 = r14;
          r3 = r18 === r2;
          r12 = void 0;
          r1 = r3;
          if (!(r3)) {
            r12 = r17;
            r1 = r3;
          }
        }
        r11[2] = r12;
        if (!(r1)) {
          H.close(r14, false);
        }
        r14 = make20458(r11);
        r11 = [];
        r11[0] = r16;
        r11[1] = r15;
        r11[2] = r12;
        r14.__closure = r11;
        r0 = 4266458889295.0;
        r14.__workletHash = r0;
        r14.__initData = r10;
        r10 = r4[8];
        r10 = Reflect.apply(r9, r2, [r10]);
        r12 = r10.serializableMappingCache;
        r11 = r12.set;
        r10 = r4[5];
        r10 = Reflect.apply(r9, r2, [r10]);
        r10 = r10.createSerializable;
        r10 = Reflect.apply(r10, r2, [r14]);
        r10 = Reflect.apply(r11, r12, [r13, r10]);
      }
      r10 = [];
      r11 = {code: "(function runOnRuntime_Pnpm_runtimesNativeTs8(workletRuntime,worklet){let[__DEV__,isWorkletFunction,scheduleOnRuntime]=this.__closure;if(__DEV__&&!isWorkletFunction(worklet)){throw new Error('[Worklets] The function passed to `runOnRuntime` is not a worklet.');}return function(...args){return scheduleOnRuntime(workletRuntime,worklet,...args);};})"};
      r10[0] = r11;
      r1 = false;
      r10[1] = r1;
      r11 = r4[2];
      r11 = Reflect.apply(r9, r2, [r11]);
      r11 = r11.isWorkletFunction;
      r10[2] = r11;
      r10[3] = r5;
      r5 = H.scope(env);
      r5[0] = r2;
      r5[1] = r2;
      r5[2] = r2;
      r15 = r10;
      r11 = H.begin(r15);
      r10 = r15;
      step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
      r10 = r11;
      r1 = r10 === r2;
      r10 = void 0;
      if (!(r1)) {
        r10 = r12;
      }
      r14 = void 0;
      if (!(r1)) {
        r12 = r15;
        step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
        r13 = r11;
        r3 = r13 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r12;
          r1 = r3;
        }
      }
      r5[0] = r14;
      r13 = void 0;
      if (!(r1)) {
        r12 = r15;
        step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
        r16 = r11;
        r3 = r16 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r12;
          r1 = r3;
        }
      }
      r5[1] = r13;
      r12 = void 0;
      if (!(r1)) {
        step = H.next(r11); if (step) { r15 = step.value; } else { r11 = r15 = void 0; };
        r16 = r11;
        r3 = r16 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r15;
          r1 = r3;
        }
      }
      r5[2] = r12;
      if (!(r1)) {
        H.close(r11, false);
      }
      r5 = make20459(r5);
      r11 = [];
      r11[0] = r14;
      r11[1] = r13;
      r11[2] = r12;
      r5.__closure = r11;
      r0 = 2466422353988.0;
      r5.__workletHash = r0;
      r5.__initData = r10;
      r8.runOnRuntime = r5;
      r5 = {code: "(function pnpm_runtimesNativeTs9(){let[worklet,args,makeShareableCloneOnUIRecursive]=this.__closure;const result=worklet(...args);return makeShareableCloneOnUIRecursive(result);})"};
      r6[5] = r5;
      r5 = {code: "(function pnpm_runtimesNativeTs10(){let[worklet,args,makeShareableCloneOnUIRecursive]=this.__closure;const result=worklet(...args);return makeShareableCloneOnUIRecursive(result);})"};
      r6[6] = r5;
      r5 = {code: "(function pnpm_runtimesNativeTs11(){let[worklet,args,resolve,reject]=this.__closure;try{const result=worklet(...args);const serializedResult=globalThis.__serializer(result);globalThis.__workletsModuleProxy.handlePromise(resolve,serializedResult);}catch(error){const serializedError=globalThis.__serializer(error);globalThis.__workletsModuleProxy.handlePromise(reject,serializedError);}})"};
      r6[7] = r5;
      r5 = {code: "(function pnpm_runtimesNativeTs12(){let[worklet,args,resolve,reject]=this.__closure;try{const result=worklet(...args);const serializedResult=globalThis.__serializer(result);globalThis.__workletsModuleProxy.handlePromise(resolve,serializedResult);}catch(error){const serializedError=globalThis.__serializer(error);globalThis.__workletsModuleProxy.handlePromise(reject,serializedError);}})"};
      r6[8] = r5;
      r5 = r4[7];
      r5 = Reflect.apply(r9, r2, [r5]);
      r5 = r5.isBundleModeEnabled;
      r5 = Reflect.apply(r5, r2, []);
      if (!(r5)) {
        r5 = {code: "(function abortWorkletRuntimeWorklet_Pnpm_runtimesNativeTs13(runtimeId){return globalThis.__workletsModuleProxy.abortWorkletRuntime(runtimeId);})"};
        r8 = [];
        r8[0] = r5;
        r5 = r8;
        r6 = H.begin(r5);
        step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
        r5 = r6;
        r1 = r5 === r2;
        r5 = void 0;
        if (!(r1)) {
          r5 = r8;
        }
        if (!(r1)) {
          H.close(r6, false);
        }
        r8 = make20460(r2);
        r0 = 1896329922227.0;
        r8.__workletHash = r0;
        r8.__initData = r5;
        r5 = r4[8];
        r5 = Reflect.apply(r9, r2, [r5]);
        r6 = r5.serializableMappingCache;
        r5 = r6.set;
        r4 = r4[5];
        r4 = Reflect.apply(r9, r2, [r4]);
        r4 = r4.createSerializable;
        r4 = Reflect.apply(r4, r2, [r8]);
        r4 = Reflect.apply(r5, r6, [r7, r4]);
      }
      return r2;
    }, env);
  }

  // F6264 · createWorkletRuntime
  function make6264(env) {
    return H.capture(function createWorkletRuntime(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r16 = env;
            r7 = globalThis;
            r6 = H.globalValue("globalThis");
            r6 = r6._WORKLETS_BUNDLE_MODE_ENABLED;
            r3 = null;
            r22 = null;
            if (r6) { block = 53; continue; }
            r8 = r16[0];
            r6 = r16[1];
            r6 = r6[1];
            r1 = void 0;
            r6 = Reflect.apply(r8, r1, [r6]);
            r6 = r6.getMemorySafeCapturableConsole;
            r22 = Reflect.apply(r6, r1, []);
          case 53:
            r25 = arg1;
            r6 = arg2;
            r1 = false;
            r2 = void 0;
            r29 = "default";
            r14 = false;
            r13 = true;
            r12 = true;
            r11 = true;
            r18 = void 0;
            r17 = r29;
            r10 = r25;
            if (typeof r10 === "string") { block = 370; continue; }
            r4 = r25 == r3;
            r8 = void 0;
            if (r4) { block = 105; continue; }
            r8 = r25.name;
          case 105:
            if (!(r8 == r3)) { block = 115; continue; }
            r8 = "anonymous";
          case 115:
            r4 = r25 == r3;
            r9 = void 0;
            if (r4) { block = 132; continue; }
            r9 = r25.initializer;
          case 132:
            r4 = r25 == r3;
            r15 = void 0;
            if (r4) { block = 147; continue; }
            r15 = r25.queue;
          case 147:
            if (!(r15 === r2)) { block = 194; continue; }
            r4 = r25 == r3;
            r19 = void 0;
            if (r4) { block = 168; continue; }
            r19 = r25.useDefaultQueue;
          case 168:
            r15 = r29;
            if (!(r19 === r1)) { block = 200; continue; }
            r19 = r25.customQueue;
            if (!(r19 == r3)) { block = 189; continue; }
            r19 = null;
          case 189:
            r15 = r19;
            block = 200; continue;
          case 194:
            r15 = r25.queue;
          case 200:
            r21 = H.globalValue("Math");
            r20 = r21.round;
            r4 = r25 == r3;
            r19 = void 0;
            if (r4) { block = 228; continue; }
            r19 = r25.animationQueuePollingRate;
          case 228:
            if (!(r19 == r3)) { block = 235; continue; }
            r19 = 16;
          case 235:
            r19 = Reflect.apply(r20, r21, [r19]);
            r4 = r25 == r3;
            r21 = void 0;
            if (r4) { block = 257; continue; }
            r21 = r25.enableLocking;
          case 257:
            if (!(r21 == r3)) { block = 263; continue; }
            r21 = true;
          case 263:
            r20 = false;
            if (!r21) { block = 294; continue; }
            r4 = r25 == r3;
            r23 = void 0;
            if (r4) { block = 285; continue; }
            r23 = r25.enableEventLoop;
          case 285:
            if (!(r23 == r3)) { block = 291; continue; }
            r23 = true;
          case 291:
            r20 = r23;
          case 294:
            r4 = r25 == r3;
            r23 = void 0;
            if (r4) { block = 311; continue; }
            r23 = r25.enableNetworking;
          case 311:
            if (!(r23 == r3)) { block = 317; continue; }
            r23 = true;
          case 317:
            if (!r23) { block = 323; continue; }
            r23 = r20;
          case 323:
            r5 = r25 == r3;
            r24 = void 0;
            if (r5) { block = 340; continue; }
            r24 = r25.abortable;
          case 340:
            if (!(r24 == r3)) { block = 346; continue; }
            r24 = false;
          case 346:
            r14 = r24;
            r13 = r23;
            r12 = r21;
            r11 = r20;
            r18 = r19;
            r17 = r15;
            r6 = r9;
            r10 = r8;
          case 370:
            r9 = void 0;
            if (!(typeof r17 === "object")) { block = 389; continue; }
            r9 = void 0;
            if (r17 === r3) { block = 389; continue; }
            r9 = r17;
          case 389:
            if (!r6) { block = 452; continue; }
            r15 = r16[0];
            r8 = r16[1];
            r8 = r8[2];
            r8 = Reflect.apply(r15, r2, [r8]);
            r8 = r8.isWorkletFunction;
            r8 = Reflect.apply(r8, r2, [r6]);
            if (r8) { block = 452; continue; }
            r15 = H.globalValue("Error");
            r8 = void 0;
            r40 = "[Worklets] The initializer passed to `createWorkletRuntime` is not a worklet.";
            r41 = r8;
            r7 = Reflect.construct(r15, [r40]);
            r7 = H.isObject(r7) ? r7 : r8;
            throw r7;
          case 452:
            r20 = r16[0];
            r19 = r16[1];
            r7 = r19[3];
            r7 = Reflect.apply(r20, r2, [r7]);
            r7 = r7.makeLazyBundleRegistrar;
            r21 = Reflect.apply(r7, r2, []);
            r7 = r19[4];
            r7 = Reflect.apply(r20, r2, [r7]);
            r8 = r7.WorkletsModule;
            r7 = r8.createWorkletRuntime;
            r15 = r19[5];
            r15 = Reflect.apply(r20, r2, [r15]);
            r15 = r15.createSerializable;
            r23 = r16[2];
            r16 = [];
            r16[0] = r23;
            r23 = r19[1];
            r23 = Reflect.apply(r20, r2, [r23]);
            r23 = r23.setupSerializer;
            r16[1] = r23;
            r23 = r19[1];
            r23 = Reflect.apply(r20, r2, [r23]);
            r23 = r23.setupConsole;
            r16[2] = r23;
            r16[3] = r22;
            r16[4] = r1;
            r22 = r19[1];
            r22 = Reflect.apply(r20, r2, [r22]);
            r22 = r22.setupConsoleForwarding;
            r16[5] = r22;
            r22 = r19[3];
            r22 = Reflect.apply(r20, r2, [r22]);
            r22 = r22.installLazyBundleRegistrar;
            r16[6] = r22;
            r16[7] = r21;
            r16[8] = r11;
            r19 = r19[6];
            r19 = Reflect.apply(r20, r2, [r19]);
            r19 = r19.setupRunLoop;
            r16[9] = r19;
            r16[10] = r18;
            r16[11] = r6;
            r6 = H.scope(null);
            r6[0] = r2;
            r6[1] = r2;
            r6[2] = r2;
            r6[3] = r2;
            r6[4] = r2;
            r6[5] = r2;
            r6[6] = r2;
            r6[7] = r2;
            r6[8] = r2;
            r6[9] = r2;
            r6[10] = r2;
            r31 = r16;
            r30 = H.begin(r31);
            r16 = r31;
            step = H.next(r30); if (step) { r18 = step.value; } else { r30 = r18 = void 0; };
            r16 = r30;
            r1 = r16 === r2;
            r16 = void 0;
            if (r1) { block = 724; continue; }
            r16 = r18;
          case 724:
            r28 = void 0;
            if (r1) { block = 757; continue; }
            r18 = r31;
            step = H.next(r30); if (step) { r18 = step.value; } else { r30 = r18 = void 0; };
            r19 = r30;
            r3 = r19 === r2;
            r28 = void 0;
            r1 = r3;
            if (r3) { block = 757; continue; }
            r28 = r18;
            r1 = r3;
          case 757:
            r6[0] = r28;
            r27 = void 0;
            if (r1) { block = 794; continue; }
            r18 = r31;
            step = H.next(r30); if (step) { r18 = step.value; } else { r30 = r18 = void 0; };
            r19 = r30;
            r3 = r19 === r2;
            r27 = void 0;
            r1 = r3;
            if (r3) { block = 794; continue; }
            r27 = r18;
            r1 = r3;
          case 794:
            r6[1] = r27;
            r26 = void 0;
            if (r1) { block = 831; continue; }
            r18 = r31;
            step = H.next(r30); if (step) { r18 = step.value; } else { r30 = r18 = void 0; };
            r19 = r30;
            r3 = r19 === r2;
            r26 = void 0;
            r1 = r3;
            if (r3) { block = 831; continue; }
            r26 = r18;
            r1 = r3;
          case 831:
            r6[2] = r26;
            r25 = void 0;
            if (r1) { block = 868; continue; }
            r18 = r31;
            step = H.next(r30); if (step) { r18 = step.value; } else { r30 = r18 = void 0; };
            r19 = r30;
            r3 = r19 === r2;
            r25 = void 0;
            r1 = r3;
            if (r3) { block = 868; continue; }
            r25 = r18;
            r1 = r3;
          case 868:
            r6[3] = r25;
            r24 = void 0;
            if (r1) { block = 905; continue; }
            r18 = r31;
            step = H.next(r30); if (step) { r18 = step.value; } else { r30 = r18 = void 0; };
            r19 = r30;
            r3 = r19 === r2;
            r24 = void 0;
            r1 = r3;
            if (r3) { block = 905; continue; }
            r24 = r18;
            r1 = r3;
          case 905:
            r6[4] = r24;
            r23 = void 0;
            if (r1) { block = 942; continue; }
            r18 = r31;
            step = H.next(r30); if (step) { r18 = step.value; } else { r30 = r18 = void 0; };
            r19 = r30;
            r3 = r19 === r2;
            r23 = void 0;
            r1 = r3;
            if (r3) { block = 942; continue; }
            r23 = r18;
            r1 = r3;
          case 942:
            r6[5] = r23;
            r22 = void 0;
            if (r1) { block = 979; continue; }
            r18 = r31;
            step = H.next(r30); if (step) { r18 = step.value; } else { r30 = r18 = void 0; };
            r19 = r30;
            r3 = r19 === r2;
            r22 = void 0;
            r1 = r3;
            if (r3) { block = 979; continue; }
            r22 = r18;
            r1 = r3;
          case 979:
            r6[6] = r22;
            r21 = void 0;
            if (r1) { block = 1016; continue; }
            r18 = r31;
            step = H.next(r30); if (step) { r18 = step.value; } else { r30 = r18 = void 0; };
            r19 = r30;
            r3 = r19 === r2;
            r21 = void 0;
            r1 = r3;
            if (r3) { block = 1016; continue; }
            r21 = r18;
            r1 = r3;
          case 1016:
            r6[7] = r21;
            r20 = void 0;
            if (r1) { block = 1053; continue; }
            r18 = r31;
            step = H.next(r30); if (step) { r18 = step.value; } else { r30 = r18 = void 0; };
            r19 = r30;
            r3 = r19 === r2;
            r20 = void 0;
            r1 = r3;
            if (r3) { block = 1053; continue; }
            r20 = r18;
            r1 = r3;
          case 1053:
            r6[8] = r20;
            r19 = void 0;
            if (r1) { block = 1090; continue; }
            r18 = r31;
            step = H.next(r30); if (step) { r18 = step.value; } else { r30 = r18 = void 0; };
            r32 = r30;
            r3 = r32 === r2;
            r19 = void 0;
            r1 = r3;
            if (r3) { block = 1090; continue; }
            r19 = r18;
            r1 = r3;
          case 1090:
            r6[9] = r19;
            r18 = void 0;
            if (r1) { block = 1124; continue; }
            step = H.next(r30); if (step) { r31 = step.value; } else { r30 = r31 = void 0; };
            r32 = r30;
            r3 = r32 === r2;
            r18 = void 0;
            r1 = r3;
            if (r3) { block = 1124; continue; }
            r18 = r31;
            r1 = r3;
          case 1124:
            r6[10] = r18;
            if (r1) { block = 1134; continue; }
            H.close(r30, false);
          case 1134:
            r38 = r17 === r29;
            r6 = make30860(r6);
            r17 = [];
            r17[0] = r28;
            r17[1] = r27;
            r17[2] = r26;
            r17[3] = r25;
            r17[4] = r24;
            r17[5] = r23;
            r17[6] = r22;
            r17[7] = r21;
            r17[8] = r20;
            r17[9] = r19;
            r17[10] = r18;
            r6.__closure = r17;
            r0 = 10602228030212.0;
            r6.__workletHash = r0;
            r6.__initData = r16;
            r39 = Reflect.apply(r15, r2, [r6]);
            r41 = r8;
            r40 = r10;
            r37 = r9;
            r36 = r11;
            r35 = r12;
            r34 = r13;
            r33 = r14;
            r6 = Reflect.apply(r7, r41, [r40, r39, r38, r37, r36, r35, r34, r33]);
            return r6;
        }
      }
    }, env);
  }

  // F6265 · scheduleOnRuntime
  function make6265(env) {
    return H.capture(function scheduleOnRuntime(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      r5 = env;
      r16 = 2;
      r4 = H.rest(arguments, r16);
      r9 = r5[0];
      r8 = r5[1];
      r6 = r8[4];
      r2 = void 0;
      r6 = Reflect.apply(r9, r2, [r6]);
      r7 = r6.WorkletsModule;
      r6 = r7.scheduleOnRuntime;
      r8 = r8[5];
      r8 = Reflect.apply(r9, r2, [r8]);
      r8 = r8.createSerializable;
      r5 = r5[3];
      r9 = [];
      r9[0] = r5;
      r5 = arg2;
      r9[1] = r5;
      r9[2] = r4;
      r4 = H.scope(null);
      r4[0] = r2;
      r4[1] = r2;
      r10 = r9;
      r5 = H.begin(r10);
      r9 = r10;
      step = H.next(r5); if (step) { r11 = step.value; } else { r5 = r11 = void 0; };
      r9 = r5;
      r1 = r9 === r2;
      r9 = void 0;
      if (!(r1)) {
        r9 = r11;
      }
      r12 = void 0;
      if (!(r1)) {
        r11 = r10;
        step = H.next(r5); if (step) { r11 = step.value; } else { r5 = r11 = void 0; };
        r13 = r5;
        r3 = r13 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r11;
          r1 = r3;
        }
      }
      r4[0] = r12;
      r11 = void 0;
      if (!(r1)) {
        step = H.next(r5); if (step) { r10 = step.value; } else { r5 = r10 = void 0; };
        r13 = r5;
        r3 = r13 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r10;
          r1 = r3;
        }
      }
      r4[1] = r11;
      if (!(r1)) {
        H.close(r5, false);
      }
      r5 = arg1;
      r4 = make30861(r4);
      r10 = [];
      r10[0] = r12;
      r10[1] = r11;
      r4.__closure = r10;
      r0 = 3026610563032.0;
      r4.__workletHash = r0;
      r4.__initData = r9;
      r4 = Reflect.apply(r8, r2, [r4]);
      r4 = Reflect.apply(r6, r7, [r5, r4, r2]);
      return r2;
    }, env);
  }

  // F6266 · scheduleOnRuntimeWithId
  function make6266(env) {
    return H.capture(function scheduleOnRuntimeWithId(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      r5 = env;
      r16 = 2;
      r4 = H.rest(arguments, r16);
      r9 = r5[0];
      r8 = r5[1];
      r6 = r8[4];
      r2 = void 0;
      r6 = Reflect.apply(r9, r2, [r6]);
      r7 = r6.WorkletsModule;
      r6 = r7.scheduleOnRuntimeWithId;
      r8 = r8[5];
      r8 = Reflect.apply(r9, r2, [r8]);
      r8 = r8.createSerializable;
      r5 = r5[4];
      r9 = [];
      r9[0] = r5;
      r5 = arg2;
      r9[1] = r5;
      r9[2] = r4;
      r4 = H.scope(null);
      r4[0] = r2;
      r4[1] = r2;
      r10 = r9;
      r5 = H.begin(r10);
      r9 = r10;
      step = H.next(r5); if (step) { r11 = step.value; } else { r5 = r11 = void 0; };
      r9 = r5;
      r1 = r9 === r2;
      r9 = void 0;
      if (!(r1)) {
        r9 = r11;
      }
      r12 = void 0;
      if (!(r1)) {
        r11 = r10;
        step = H.next(r5); if (step) { r11 = step.value; } else { r5 = r11 = void 0; };
        r13 = r5;
        r3 = r13 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r11;
          r1 = r3;
        }
      }
      r4[0] = r12;
      r11 = void 0;
      if (!(r1)) {
        step = H.next(r5); if (step) { r10 = step.value; } else { r5 = r10 = void 0; };
        r13 = r5;
        r3 = r13 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r10;
          r1 = r3;
        }
      }
      r4[1] = r11;
      if (!(r1)) {
        H.close(r5, false);
      }
      r5 = arg1;
      r4 = make30862(r4);
      r10 = [];
      r10[0] = r12;
      r10[1] = r11;
      r4.__closure = r10;
      r0 = 5123516673535.0;
      r4.__workletHash = r0;
      r4.__initData = r9;
      r4 = Reflect.apply(r8, r2, [r4]);
      r4 = Reflect.apply(r6, r7, [r5, r4, r2]);
      return r2;
    }, env);
  }

  // F6267 · runOnRuntimeSync
  function make6267(env) {
    return H.capture(function runOnRuntimeSync(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      r9 = env;
      r17 = 2;
      r10 = H.rest(arguments, r17);
      r5 = r9[0];
      r4 = r9[1];
      r6 = r4[4];
      r2 = void 0;
      r6 = Reflect.apply(r5, r2, [r6]);
      r7 = r6.WorkletsModule;
      r6 = r7.runOnRuntimeSync;
      r8 = r4[5];
      r8 = Reflect.apply(r5, r2, [r8]);
      r8 = r8.createSerializable;
      r11 = r9[5];
      r9 = [];
      r9[0] = r11;
      r11 = arg2;
      r9[1] = r11;
      r9[2] = r10;
      r4 = r4[5];
      r4 = Reflect.apply(r5, r2, [r4]);
      r4 = r4.makeShareableCloneOnUIRecursive;
      r9[3] = r4;
      r4 = H.scope(null);
      r4[0] = r2;
      r4[1] = r2;
      r4[2] = r2;
      r10 = r9;
      r5 = H.begin(r10);
      r9 = r10;
      step = H.next(r5); if (step) { r11 = step.value; } else { r5 = r11 = void 0; };
      r9 = r5;
      r1 = r9 === r2;
      r9 = void 0;
      if (!(r1)) {
        r9 = r11;
      }
      r13 = void 0;
      if (!(r1)) {
        r11 = r10;
        step = H.next(r5); if (step) { r11 = step.value; } else { r5 = r11 = void 0; };
        r12 = r5;
        r3 = r12 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r11;
          r1 = r3;
        }
      }
      r4[0] = r13;
      r12 = void 0;
      if (!(r1)) {
        r11 = r10;
        step = H.next(r5); if (step) { r11 = step.value; } else { r5 = r11 = void 0; };
        r14 = r5;
        r3 = r14 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r11;
          r1 = r3;
        }
      }
      r4[1] = r12;
      r11 = void 0;
      if (!(r1)) {
        step = H.next(r5); if (step) { r10 = step.value; } else { r5 = r10 = void 0; };
        r14 = r5;
        r3 = r14 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r10;
          r1 = r3;
        }
      }
      r4[2] = r11;
      if (!(r1)) {
        H.close(r5, false);
      }
      r5 = arg1;
      r4 = make30863(r4);
      r10 = [];
      r10[0] = r13;
      r10[1] = r12;
      r10[2] = r11;
      r4.__closure = r10;
      r0 = 67263326839.0;
      r4.__workletHash = r0;
      r4.__initData = r9;
      r4 = Reflect.apply(r8, r2, [r4]);
      r4 = Reflect.apply(r6, r7, [r5, r4, r2]);
      return r4;
    }, env);
  }

  // F6268 · runOnRuntimeSyncWithId
  function make6268(env) {
    return H.capture(function runOnRuntimeSyncWithId(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      r9 = env;
      r17 = 2;
      r10 = H.rest(arguments, r17);
      r5 = r9[0];
      r4 = r9[1];
      r6 = r4[4];
      r2 = void 0;
      r6 = Reflect.apply(r5, r2, [r6]);
      r7 = r6.WorkletsModule;
      r6 = r7.runOnRuntimeSyncWithId;
      r8 = r4[5];
      r8 = Reflect.apply(r5, r2, [r8]);
      r8 = r8.createSerializable;
      r11 = r9[6];
      r9 = [];
      r9[0] = r11;
      r11 = arg2;
      r9[1] = r11;
      r9[2] = r10;
      r4 = r4[5];
      r4 = Reflect.apply(r5, r2, [r4]);
      r4 = r4.makeShareableCloneOnUIRecursive;
      r9[3] = r4;
      r4 = H.scope(null);
      r4[0] = r2;
      r4[1] = r2;
      r4[2] = r2;
      r10 = r9;
      r5 = H.begin(r10);
      r9 = r10;
      step = H.next(r5); if (step) { r11 = step.value; } else { r5 = r11 = void 0; };
      r9 = r5;
      r1 = r9 === r2;
      r9 = void 0;
      if (!(r1)) {
        r9 = r11;
      }
      r13 = void 0;
      if (!(r1)) {
        r11 = r10;
        step = H.next(r5); if (step) { r11 = step.value; } else { r5 = r11 = void 0; };
        r12 = r5;
        r3 = r12 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r11;
          r1 = r3;
        }
      }
      r4[0] = r13;
      r12 = void 0;
      if (!(r1)) {
        r11 = r10;
        step = H.next(r5); if (step) { r11 = step.value; } else { r5 = r11 = void 0; };
        r14 = r5;
        r3 = r14 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r11;
          r1 = r3;
        }
      }
      r4[1] = r12;
      r11 = void 0;
      if (!(r1)) {
        step = H.next(r5); if (step) { r10 = step.value; } else { r5 = r10 = void 0; };
        r14 = r5;
        r3 = r14 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r10;
          r1 = r3;
        }
      }
      r4[2] = r11;
      if (!(r1)) {
        H.close(r5, false);
      }
      r5 = arg1;
      r4 = make30864(r4);
      r10 = [];
      r10[0] = r13;
      r10[1] = r12;
      r10[2] = r11;
      r4.__closure = r10;
      r0 = 11936305249071.0;
      r4.__workletHash = r0;
      r4.__initData = r9;
      r4 = Reflect.apply(r8, r2, [r4]);
      r4 = Reflect.apply(r6, r7, [r5, r4, r2]);
      return r4;
    }, env);
  }

  // F6269 · runOnRuntimeAsync
  function make6269(env) {
    return H.capture(function runOnRuntimeAsync(arg1, arg2) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = H.rest(arguments, 2);
      scope[2] = value;
      const global_Promise = H.globalValue("Promise");
      const value2 = make20455(scope);
      const value3 = Reflect.construct(global_Promise, [value2]);
      return H.isObject(value3) ? value3 : void 0;
    }, env);
  }

  // F6270 · runOnRuntimeAsyncWithId
  function make6270(env) {
    return H.capture(function runOnRuntimeAsyncWithId(arg1, arg2) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = H.rest(arguments, 2);
      scope[2] = value;
      const global_Promise = H.globalValue("Promise");
      const value2 = make20456(scope);
      const value3 = Reflect.construct(global_Promise, [value2]);
      return H.isObject(value3) ? value3 : void 0;
    }, env);
  }

  // F6271 · getUIRuntimeHolder
  function make6271(env) {
    return H.capture(function getUIRuntimeHolder() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_WorkletsModule = value4.WorkletsModule;
      const get_getUIRuntimeHolder = get_WorkletsModule.getUIRuntimeHolder;
      return Reflect.apply(get_getUIRuntimeHolder, get_WorkletsModule, []);
    }, env);
  }

  // F6272 · getUISchedulerHolder
  function make6272(env) {
    return H.capture(function getUISchedulerHolder() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_WorkletsModule = value4.WorkletsModule;
      const get_getUISchedulerHolder = get_WorkletsModule.getUISchedulerHolder;
      return Reflect.apply(get_getUISchedulerHolder, get_WorkletsModule, []);
    }, env);
  }

  // F6273 · abortWorkletRuntime
  function make6273(env) {
    return H.capture(function abortWorkletRuntime(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_WorkletsModule = value4.WorkletsModule;
      const get_abortWorkletRuntime = get_WorkletsModule.abortWorkletRuntime;
      return Reflect.apply(get_abortWorkletRuntime, get_WorkletsModule, [arg1]);
    }, env);
  }

  // F20455
  function make20455(env) {
    return H.capture(function fn20455(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, step;
      r13 = env;
      r12 = arg1;
      r4 = arg2;
      r11 = env.p;
      r14 = r11[0];
      r10 = r11[1];
      r5 = r10[5];
      r2 = void 0;
      r5 = Reflect.apply(r14, r2, [r5]);
      r5 = r5.createSerializable;
      r9 = Reflect.apply(r5, r2, [r12]);
      r5 = r10[5];
      r5 = Reflect.apply(r14, r2, [r5]);
      r5 = r5.createSerializable;
      r8 = Reflect.apply(r5, r2, [r4]);
      r5 = r10[4];
      r5 = Reflect.apply(r14, r2, [r5]);
      r7 = r5.WorkletsModule;
      r6 = r7.scheduleOnRuntime;
      r5 = r13[0];
      r10 = r10[5];
      r10 = Reflect.apply(r14, r2, [r10]);
      r10 = r10.createSerializable;
      r14 = r11[7];
      r11 = [];
      r11[0] = r14;
      r14 = r13[1];
      r11[1] = r14;
      r13 = r13[2];
      r11[2] = r13;
      r11[3] = r12;
      r11[4] = r4;
      r4 = H.scope(null);
      r4[0] = r2;
      r4[1] = r2;
      r4[2] = r2;
      r4[3] = r2;
      r17 = r11;
      r12 = H.begin(r17);
      r11 = r17;
      step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
      r11 = r12;
      r1 = r11 === r2;
      r11 = void 0;
      if (!(r1)) {
        r11 = r13;
      }
      r16 = void 0;
      if (!(r1)) {
        r13 = r17;
        step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
        r14 = r12;
        r3 = r14 === r2;
        r16 = void 0;
        r1 = r3;
        if (!(r3)) {
          r16 = r13;
          r1 = r3;
        }
      }
      r4[0] = r16;
      r15 = void 0;
      if (!(r1)) {
        r13 = r17;
        step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
        r14 = r12;
        r3 = r14 === r2;
        r15 = void 0;
        r1 = r3;
        if (!(r3)) {
          r15 = r13;
          r1 = r3;
        }
      }
      r4[1] = r15;
      r14 = void 0;
      if (!(r1)) {
        r13 = r17;
        step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
        r18 = r12;
        r3 = r18 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r13;
          r1 = r3;
        }
      }
      r4[2] = r14;
      r13 = void 0;
      if (!(r1)) {
        step = H.next(r12); if (step) { r17 = step.value; } else { r12 = r17 = void 0; };
        r18 = r12;
        r3 = r18 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r17;
          r1 = r3;
        }
      }
      r4[3] = r13;
      if (!(r1)) {
        H.close(r12, false);
      }
      r4 = make36046(r4);
      r12 = [];
      r12[0] = r16;
      r12[1] = r15;
      r12[2] = r14;
      r12[3] = r13;
      r4.__closure = r12;
      r0 = 6793061708881.0;
      r4.__workletHash = r0;
      r4.__initData = r11;
      r22 = Reflect.apply(r10, r2, [r4]);
      r24 = r7;
      r23 = r5;
      r21 = void 0;
      r20 = r9;
      r19 = r8;
      r4 = Reflect.apply(r6, r24, [r23, r22, r21, r20, r19]);
      return r2;
    }, env);
  }

  // F20456
  function make20456(env) {
    return H.capture(function fn20456(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, step;
      r13 = env;
      r12 = arg1;
      r4 = arg2;
      r11 = env.p;
      r14 = r11[0];
      r10 = r11[1];
      r5 = r10[5];
      r2 = void 0;
      r5 = Reflect.apply(r14, r2, [r5]);
      r5 = r5.createSerializable;
      r9 = Reflect.apply(r5, r2, [r12]);
      r5 = r10[5];
      r5 = Reflect.apply(r14, r2, [r5]);
      r5 = r5.createSerializable;
      r8 = Reflect.apply(r5, r2, [r4]);
      r5 = r10[4];
      r5 = Reflect.apply(r14, r2, [r5]);
      r7 = r5.WorkletsModule;
      r6 = r7.scheduleOnRuntimeWithId;
      r5 = r13[0];
      r10 = r10[5];
      r10 = Reflect.apply(r14, r2, [r10]);
      r10 = r10.createSerializable;
      r14 = r11[8];
      r11 = [];
      r11[0] = r14;
      r14 = r13[1];
      r11[1] = r14;
      r13 = r13[2];
      r11[2] = r13;
      r11[3] = r12;
      r11[4] = r4;
      r4 = H.scope(null);
      r4[0] = r2;
      r4[1] = r2;
      r4[2] = r2;
      r4[3] = r2;
      r17 = r11;
      r12 = H.begin(r17);
      r11 = r17;
      step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
      r11 = r12;
      r1 = r11 === r2;
      r11 = void 0;
      if (!(r1)) {
        r11 = r13;
      }
      r16 = void 0;
      if (!(r1)) {
        r13 = r17;
        step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
        r14 = r12;
        r3 = r14 === r2;
        r16 = void 0;
        r1 = r3;
        if (!(r3)) {
          r16 = r13;
          r1 = r3;
        }
      }
      r4[0] = r16;
      r15 = void 0;
      if (!(r1)) {
        r13 = r17;
        step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
        r14 = r12;
        r3 = r14 === r2;
        r15 = void 0;
        r1 = r3;
        if (!(r3)) {
          r15 = r13;
          r1 = r3;
        }
      }
      r4[1] = r15;
      r14 = void 0;
      if (!(r1)) {
        r13 = r17;
        step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
        r18 = r12;
        r3 = r18 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r13;
          r1 = r3;
        }
      }
      r4[2] = r14;
      r13 = void 0;
      if (!(r1)) {
        step = H.next(r12); if (step) { r17 = step.value; } else { r12 = r17 = void 0; };
        r18 = r12;
        r3 = r18 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r17;
          r1 = r3;
        }
      }
      r4[3] = r13;
      if (!(r1)) {
        H.close(r12, false);
      }
      r4 = make36047(r4);
      r12 = [];
      r12[0] = r16;
      r12[1] = r15;
      r12[2] = r14;
      r12[3] = r13;
      r4.__closure = r12;
      r0 = 12177515103762.0;
      r4.__workletHash = r0;
      r4.__initData = r11;
      r22 = Reflect.apply(r10, r2, [r4]);
      r24 = r7;
      r23 = r5;
      r21 = void 0;
      r20 = r9;
      r19 = r8;
      r4 = Reflect.apply(r6, r24, [r23, r22, r21, r20, r19]);
      return r2;
    }, env);
  }

  // F20457 · scheduleOnRuntimeWorklet
  function make20457(env) {
    return H.capture(function scheduleOnRuntimeWorklet(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      r10 = env;
      r5 = arg2;
      r16 = 2;
      r4 = H.rest(arguments, r16);
      r6 = r10[0];
      if (r6) {
        r6 = r10[1];
        r2 = void 0;
        r6 = Reflect.apply(r6, r2, [r5]);
        if (!(r6)) {
          r6 = globalThis;
          r8 = H.globalValue("Error");
          r7 = void 0;
          r16 = "[Worklets] The function passed to `scheduleOnRuntime` is not a worklet.";
          r17 = r7;
          r6 = Reflect.construct(r8, [r16]);
          r6 = H.isObject(r6) ? r6 : r7;
          throw r6;
        }
      }
      r8 = globalThis;
      r6 = H.globalValue("globalThis");
      r7 = r6.__workletsModuleProxy;
      r6 = r7.scheduleOnRuntime;
      r9 = H.globalValue("globalThis");
      r8 = r9.__serializer;
      r11 = r10[2];
      r10 = [];
      r10[0] = r11;
      r10[1] = r5;
      r10[2] = r4;
      r4 = H.scope(null);
      r2 = void 0;
      r4[0] = r2;
      r4[1] = r2;
      r11 = r10;
      r5 = H.begin(r11);
      r10 = r11;
      step = H.next(r5); if (step) { r12 = step.value; } else { r5 = r12 = void 0; };
      r10 = r5;
      r1 = r10 === r2;
      r10 = void 0;
      if (!(r1)) {
        r10 = r12;
      }
      r13 = void 0;
      if (!(r1)) {
        r12 = r11;
        step = H.next(r5); if (step) { r12 = step.value; } else { r5 = r12 = void 0; };
        r14 = r5;
        r3 = r14 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r12;
          r1 = r3;
        }
      }
      r4[0] = r13;
      r12 = void 0;
      if (!(r1)) {
        step = H.next(r5); if (step) { r11 = step.value; } else { r5 = r11 = void 0; };
        r14 = r5;
        r3 = r14 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r11;
          r1 = r3;
        }
      }
      r4[1] = r12;
      if (!(r1)) {
        H.close(r5, false);
      }
      r5 = arg1;
      r4 = make36048(r4);
      r11 = [];
      r11[0] = r13;
      r11[1] = r12;
      r4.__closure = r11;
      r0 = 8456421177017.0;
      r4.__workletHash = r0;
      r4.__initData = r10;
      r4 = Reflect.apply(r8, r9, [r4]);
      r4 = Reflect.apply(r6, r7, [r5, r4]);
      return r2;
    }, env);
  }

  // F20458 · scheduleOnRuntimeWithIdWorklet
  function make20458(env) {
    return H.capture(function scheduleOnRuntimeWithIdWorklet(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      r10 = env;
      r5 = arg2;
      r16 = 2;
      r4 = H.rest(arguments, r16);
      r6 = r10[0];
      if (r6) {
        r6 = r10[1];
        r2 = void 0;
        r6 = Reflect.apply(r6, r2, [r5]);
        if (!(r6)) {
          r6 = globalThis;
          r8 = H.globalValue("Error");
          r7 = void 0;
          r16 = "[Worklets] The function passed to `scheduleOnRuntimeWithId` is not a worklet.";
          r17 = r7;
          r6 = Reflect.construct(r8, [r16]);
          r6 = H.isObject(r6) ? r6 : r7;
          throw r6;
        }
      }
      r8 = globalThis;
      r6 = H.globalValue("globalThis");
      r7 = r6.__workletsModuleProxy;
      r6 = r7.scheduleOnRuntimeWithId;
      r9 = H.globalValue("globalThis");
      r8 = r9.__serializer;
      r11 = r10[2];
      r10 = [];
      r10[0] = r11;
      r10[1] = r5;
      r10[2] = r4;
      r4 = H.scope(null);
      r2 = void 0;
      r4[0] = r2;
      r4[1] = r2;
      r11 = r10;
      r5 = H.begin(r11);
      r10 = r11;
      step = H.next(r5); if (step) { r12 = step.value; } else { r5 = r12 = void 0; };
      r10 = r5;
      r1 = r10 === r2;
      r10 = void 0;
      if (!(r1)) {
        r10 = r12;
      }
      r13 = void 0;
      if (!(r1)) {
        r12 = r11;
        step = H.next(r5); if (step) { r12 = step.value; } else { r5 = r12 = void 0; };
        r14 = r5;
        r3 = r14 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r12;
          r1 = r3;
        }
      }
      r4[0] = r13;
      r12 = void 0;
      if (!(r1)) {
        step = H.next(r5); if (step) { r11 = step.value; } else { r5 = r11 = void 0; };
        r14 = r5;
        r3 = r14 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r11;
          r1 = r3;
        }
      }
      r4[1] = r12;
      if (!(r1)) {
        H.close(r5, false);
      }
      r5 = arg1;
      r4 = make36049(r4);
      r11 = [];
      r11[0] = r13;
      r11[1] = r12;
      r4.__closure = r11;
      r0 = 8728884140124.0;
      r4.__workletHash = r0;
      r4.__initData = r10;
      r4 = Reflect.apply(r8, r9, [r4]);
      r4 = Reflect.apply(r6, r7, [r5, r4]);
      return r2;
    }, env);
  }

  // F20459 · runOnRuntime
  function make20459(env) {
    return H.capture(function runOnRuntime(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r1 = H.scope(env);
      r3 = arg1;
      r1[0] = r3;
      r3 = arg2;
      r1[1] = r3;
      r4 = r2[0];
      if (r4) {
        r2 = r2[1];
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, [r3]);
        if (!(r2)) {
          r2 = globalThis;
          r4 = H.globalValue("Error");
          r3 = void 0;
          r5 = "[Worklets] The function passed to `runOnRuntime` is not a worklet.";
          r6 = r3;
          r2 = Reflect.construct(r4, [r5]);
          r2 = H.isObject(r2) ? r2 : r3;
          throw r2;
        }
      }
      r1 = make30865(r1);
      return r1;
    }, env);
  }

  // F20460 · abortWorkletRuntimeWorklet
  function make20460(env) {
    return H.capture(function abortWorkletRuntimeWorklet(arg1) {
      "use strict";
      const global_globalThis = H.globalValue("globalThis");
      const get___workletsModuleProxy = global_globalThis.__workletsModuleProxy;
      const get_abortWorkletRuntime = get___workletsModuleProxy.abortWorkletRuntime;
      return Reflect.apply(get_abortWorkletRuntime, get___workletsModuleProxy, [arg1]);
    }, env);
  }

  // F30860 · pnpm_runtimesNativeTs1
  function make30860(env) {
    return H.capture(function pnpm_runtimesNativeTs1() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[0];
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, []);
      r3 = globalThis;
      r3 = H.globalValue("globalThis");
      r3 = r3._WORKLETS_BUNDLE_MODE_ENABLED;
      if (!(r3)) {
        r4 = r2[1];
        r3 = r2[2];
        r3 = Reflect.apply(r4, r0, [r3]);
      } else {
        r3 = r2[3];
        if (r3) {
          r4 = r2[4];
          r3 = r2[2];
          r3 = Reflect.apply(r4, r0, [r3]);
          r4 = r2[5];
          r3 = r2[6];
          r3 = Reflect.apply(r4, r0, [r3]);
        }
      }
      r3 = r2[7];
      if (r3) {
        r4 = r2[8];
        r3 = r2[9];
        r3 = Reflect.apply(r4, r0, [r3]);
      }
      r2 = r2[10];
      r1 = null;
      if (!(r2 == r1)) {
        r2 = Reflect.apply(r2, r0, []);
      }
      return r0;
    }, env);
  }

  // F30861 · pnpm_runtimesNativeTs2
  function make30861(env) {
    return H.capture(function pnpm_runtimesNativeTs2() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = [];
      H.append(value3, value2, 0);
      Reflect.apply(value, void 0, value3);
      return void 0;
    }, env);
  }

  // F30862 · pnpm_runtimesNativeTs5
  function make30862(env) {
    return H.capture(function pnpm_runtimesNativeTs5() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = [];
      H.append(value3, value2, 0);
      Reflect.apply(value, void 0, value3);
      return void 0;
    }, env);
  }

  // F30863 · pnpm_runtimesNativeTs9
  function make30863(env) {
    return H.capture(function pnpm_runtimesNativeTs9() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = [];
      H.append(value3, value2, 0);
      const value4 = Reflect.apply(value, void 0, value3);
      const value5 = env[2];
      return value5(value4);
    }, env);
  }

  // F30864 · pnpm_runtimesNativeTs10
  function make30864(env) {
    return H.capture(function pnpm_runtimesNativeTs10() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = [];
      H.append(value3, value2, 0);
      const value4 = Reflect.apply(value, void 0, value3);
      const value5 = env[2];
      return value5(value4);
    }, env);
  }

  // F30865
  function make30865(env) {
    return H.capture(function fn30865() {
      "use strict";
      const value = H.rest(arguments, 0);
      const get_p = env.p;
      const value2 = get_p[2];
      const value3 = env[0];
      const value4 = [];
      value4[0] = value3;
      const value5 = env[1];
      value4[1] = value5;
      H.append(value4, value, 2);
      return Reflect.apply(value2, void 0, value4);
    }, env);
  }

  // F36046 · pnpm_runtimesNativeTs11
  function make36046(env) {
    return H.capture(function pnpm_runtimesNativeTs11() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              handler = 85;
              r3 = r0[0];
              r6 = r0[1];
              r2 = [];
              r5 = 0;
              r7 = r2;
              r1 = H.append(r7, r6, r5);
              r5 = void 0;
              r7 = r3;
              r6 = r2;
              r4 = Reflect.apply(r7, r5, r6);
              r1 = globalThis;
              r3 = H.globalValue("globalThis");
              r2 = r3.__serializer;
              r4 = Reflect.apply(r2, r3, [r4]);
              r1 = H.globalValue("globalThis");
              r3 = r1.__workletsModuleProxy;
              r2 = r3.handlePromise;
              r1 = r0[2];
              r1 = Reflect.apply(r2, r3, [r1, r4]);
              block = 134; continue;
            case 85:
              handler = -1;
              r4 = caught;
              r1 = globalThis;
              r3 = H.globalValue("globalThis");
              r2 = r3.__serializer;
              r3 = Reflect.apply(r2, r3, [r4]);
              r1 = H.globalValue("globalThis");
              r2 = r1.__workletsModuleProxy;
              r1 = r2.handlePromise;
              r0 = r0[3];
              r0 = Reflect.apply(r1, r2, [r0, r3]);
            case 134:
              handler = -1;
              r0 = void 0;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36047 · pnpm_runtimesNativeTs12
  function make36047(env) {
    return H.capture(function pnpm_runtimesNativeTs12() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              handler = 85;
              r3 = r0[0];
              r6 = r0[1];
              r2 = [];
              r5 = 0;
              r7 = r2;
              r1 = H.append(r7, r6, r5);
              r5 = void 0;
              r7 = r3;
              r6 = r2;
              r4 = Reflect.apply(r7, r5, r6);
              r1 = globalThis;
              r3 = H.globalValue("globalThis");
              r2 = r3.__serializer;
              r4 = Reflect.apply(r2, r3, [r4]);
              r1 = H.globalValue("globalThis");
              r3 = r1.__workletsModuleProxy;
              r2 = r3.handlePromise;
              r1 = r0[2];
              r1 = Reflect.apply(r2, r3, [r1, r4]);
              block = 134; continue;
            case 85:
              handler = -1;
              r4 = caught;
              r1 = globalThis;
              r3 = H.globalValue("globalThis");
              r2 = r3.__serializer;
              r3 = Reflect.apply(r2, r3, [r4]);
              r1 = H.globalValue("globalThis");
              r2 = r1.__workletsModuleProxy;
              r1 = r2.handlePromise;
              r0 = r0[3];
              r0 = Reflect.apply(r1, r2, [r0, r3]);
            case 134:
              handler = -1;
              r0 = void 0;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36048 · pnpm_runtimesNativeTs3
  function make36048(env) {
    return H.capture(function pnpm_runtimesNativeTs3() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = [];
      H.append(value3, value2, 0);
      Reflect.apply(value, void 0, value3);
      return void 0;
    }, env);
  }

  // F36049 · pnpm_runtimesNativeTs6
  function make36049(env) {
    return H.capture(function pnpm_runtimesNativeTs6() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = [];
      H.append(value3, value2, 0);
      Reflect.apply(value, void 0, value3);
      return void 0;
    }, env);
  }

  return make665(void 0);
};
