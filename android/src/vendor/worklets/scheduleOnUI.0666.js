// Metro 666 · scheduleOnUI
module.exports = function(H) {
  // F667
  function make667(env) {
    return H.capture(function module666(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      r9 = H.scope(env);
      r8 = metroRequire;
      r9[0] = r8;
      r5 = exports;
      r7 = dependencies;
      r9[1] = r7;
      r4 = make6276(r9);
      r9[5] = r4;
      r6 = make6278(r9);
      r9[7] = r6;
      r10 = globalThis;
      r13 = H.globalValue("Object");
      r12 = r13.defineProperty;
      r11 = "__esModule";
      r10 = {value: true};
      r10 = Reflect.apply(r12, r13, [r5, r11, r10]);
      r10 = make6279(r9);
      r5.executeOnUIRuntimeSync = r10;
      r2 = void 0;
      r5.getCurrentThreadId = r2;
      r5.runOnJS = r2;
      r10 = make6281(r9);
      r5.runOnRNSync = r10;
      r10 = make6277(r9);
      r5.runOnUI = r10;
      r10 = make6282(r9);
      r5.runOnUIAsync = r10;
      r5.runOnUISync = r6;
      r5.scheduleOnRN = r2;
      r5.scheduleOnUI = r4;
      r4 = [];
      r9[2] = r4;
      r10 = [];
      r4 = {code: "(function runAsyncUIJob_Pnpm_threadsNativeTs1(workletFunction,workletArgs,resolve,reject){try{const result=workletFunction(...workletArgs);const serializedResult=globalThis.__serializer(result);globalThis.__workletsModuleProxy.handlePromise(resolve,serializedResult);}catch(error){const serializedError=globalThis.__serializer(error);globalThis.__workletsModuleProxy.handlePromise(reject,serializedError);}})"};
      r10[0] = r4;
      r6 = r10;
      r4 = H.begin(r6);
      step = H.next(r4); if (step) { r6 = step.value; } else { r4 = r6 = void 0; };
      r10 = r4;
      r1 = r10 === r2;
      r10 = void 0;
      if (!(r1)) {
        r10 = r6;
      }
      if (!(r1)) {
        H.close(r4, false);
      }
      r4 = make6280(r2);
      r6 = make20469(r2);
      r0 = 11899598733373.0;
      r6.__workletHash = r0;
      r6.__initData = r10;
      r9[3] = r6;
      r6 = {code: "(function pnpm_threadsNativeTs2(){let[worklet,args,makeShareableCloneOnUIRecursive]=this.__closure;const result=worklet(...args);return makeShareableCloneOnUIRecursive(result);})"};
      r9[6] = r6;
      r6 = [];
      r9 = {code: "(function scheduleOnRN_Pnpm_threadsNativeTs3(fun,...args){const scheduleOnRN_Pnpm_threadsNativeTs3=this._recur;let[RuntimeKind,isWorkletFunction,runWorkletOnJS,SHOULD_CAPTURE_SCHEDULE_STACK]=this.__closure;if(globalThis.__RUNTIME_KIND===RuntimeKind.ReactNative){queueMicrotask(args.length?function(){return fun(...args);}:fun);}else if(isWorkletFunction(fun)){scheduleOnRN_Pnpm_threadsNativeTs3(runWorkletOnJS,fun,...args);}else{globalThis.__workletsModuleProxy.scheduleOnRN(fun,args.length>0?globalThis.__serializer(args):undefined,SHOULD_CAPTURE_SCHEDULE_STACK?new Error().stack:undefined);}})"};
      r6[0] = r9;
      r9 = r7[2];
      r9 = Reflect.apply(r8, r2, [r9]);
      r9 = r9.RuntimeKind;
      r6[1] = r9;
      r7 = r7[3];
      r7 = Reflect.apply(r8, r2, [r7]);
      r7 = r7.isWorkletFunction;
      r6[2] = r7;
      r6[3] = r4;
      r1 = false;
      r6[4] = r1;
      r7 = H.scope(env);
      r7[0] = r2;
      r7[1] = r2;
      r7[2] = r2;
      r7[3] = r2;
      r12 = r6;
      r4 = H.begin(r12);
      r6 = r12;
      step = H.next(r4); if (step) { r8 = step.value; } else { r4 = r8 = void 0; };
      r6 = r4;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r8;
      }
      r11 = void 0;
      if (!(r1)) {
        r8 = r12;
        step = H.next(r4); if (step) { r8 = step.value; } else { r4 = r8 = void 0; };
        r9 = r4;
        r3 = r9 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r8;
          r1 = r3;
        }
      }
      r7[0] = r11;
      r10 = void 0;
      if (!(r1)) {
        r8 = r12;
        step = H.next(r4); if (step) { r8 = step.value; } else { r4 = r8 = void 0; };
        r9 = r4;
        r3 = r9 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r8;
          r1 = r3;
        }
      }
      r7[1] = r10;
      r9 = void 0;
      if (!(r1)) {
        r8 = r12;
        step = H.next(r4); if (step) { r8 = step.value; } else { r4 = r8 = void 0; };
        r13 = r4;
        r3 = r13 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r8;
          r1 = r3;
        }
      }
      r7[2] = r9;
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r4); if (step) { r12 = step.value; } else { r4 = r12 = void 0; };
        r13 = r4;
        r3 = r13 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r12;
          r1 = r3;
        }
      }
      r7[3] = r8;
      if (!(r1)) {
        H.close(r4, false);
      }
      r4 = make20470(r7);
      r7[4] = r4;
      r7 = [];
      r7[0] = r11;
      r7[1] = r10;
      r7[2] = r9;
      r7[3] = r8;
      r4.__closure = r7;
      r0 = 12664382057292.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.scheduleOnRN = r4;
      r6 = [];
      r7 = {code: "(function runOnJS_Pnpm_threadsNativeTs4(fun){let[scheduleOnRN]=this.__closure;return function(...args){scheduleOnRN(fun,...args);};})"};
      r6[0] = r7;
      r6[1] = r4;
      r4 = H.scope(env);
      r4[0] = r2;
      r9 = r6;
      r7 = H.begin(r9);
      r6 = r9;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r6 = r7;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r8;
      }
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r9 = step.value; } else { r7 = r9 = void 0; };
        r10 = r7;
        r3 = r10 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r9;
          r1 = r3;
        }
      }
      r4[0] = r8;
      if (!(r1)) {
        H.close(r7, false);
      }
      r4 = make20471(r4);
      r7 = [];
      r7[0] = r8;
      r4.__closure = r7;
      r0 = 13472084703672.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.runOnJS = r4;
      r7 = [];
      r4 = {code: "(function getCurrentThreadId_Pnpm_threadsNativeTs5(){return globalThis.__workletsModuleProxy.getCurrentThreadId();})"};
      r7[0] = r4;
      r6 = r7;
      r4 = H.begin(r6);
      step = H.next(r4); if (step) { r7 = step.value; } else { r4 = r7 = void 0; };
      r6 = r4;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r7;
      }
      if (!(r1)) {
        H.close(r4, false);
      }
      r4 = make20472(r2);
      r0 = 13536958329162.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.getCurrentThreadId = r4;
      return r2;
    }, env);
  }

  // F6276 · scheduleOnUI
  function make6276(env) {
    return H.capture(function scheduleOnUI(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r0 = 1;
      r6 = r0;
      r3 = H.rest(arguments, r6);
      r5 = [];
      r4 = arg1;
      r5[0] = r4;
      r5[1] = r3;
      r1 = void 0;
      r5[2] = r1;
      r5[3] = r1;
      r5[4] = r1;
      r4 = r2[2];
      r3 = r4.push;
      r3 = Reflect.apply(r3, r4, [r5]);
      r3 = r2[2];
      r3 = r3.length;
      if (!(!(r3 === r0))) {
        r3 = globalThis;
        r3 = H.globalValue("queueMicrotask");
        r2 = make20468(r2);
        r2 = Reflect.apply(r3, r1, [r2]);
      }
      return r1;
    }, env);
  }

  // F6277 · runOnUI
  function make6277(env) {
    return H.capture(function runOnUI(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      return make20465(scope);
    }, env);
  }

  // F6278 · runOnUISync
  function make6278(env) {
    return H.capture(function runOnUISync(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      r8 = env;
      r16 = 1;
      r10 = H.rest(arguments, r16);
      r9 = r8[0];
      r4 = r8[1];
      r5 = r4[0];
      r2 = void 0;
      r5 = Reflect.apply(r9, r2, [r5]);
      r6 = r5.WorkletsModule;
      r5 = r6.runOnUISync;
      r7 = r4[1];
      r7 = Reflect.apply(r9, r2, [r7]);
      r7 = r7.createSerializable;
      r11 = r8[6];
      r8 = [];
      r8[0] = r11;
      r11 = arg1;
      r8[1] = r11;
      r8[2] = r10;
      r4 = r4[1];
      r4 = Reflect.apply(r9, r2, [r4]);
      r4 = r4.makeShareableCloneOnUIRecursive;
      r8[3] = r4;
      r4 = H.scope(null);
      r4[0] = r2;
      r4[1] = r2;
      r4[2] = r2;
      r13 = r8;
      r9 = H.begin(r13);
      r8 = r13;
      step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
      r8 = r9;
      r1 = r8 === r2;
      r8 = void 0;
      if (!(r1)) {
        r8 = r10;
      }
      r12 = void 0;
      if (!(r1)) {
        r10 = r13;
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r11 = r9;
        r3 = r11 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r10;
          r1 = r3;
        }
      }
      r4[0] = r12;
      r11 = void 0;
      if (!(r1)) {
        r10 = r13;
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r14 = r9;
        r3 = r14 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r10;
          r1 = r3;
        }
      }
      r4[1] = r11;
      r10 = void 0;
      if (!(r1)) {
        step = H.next(r9); if (step) { r13 = step.value; } else { r9 = r13 = void 0; };
        r14 = r9;
        r3 = r14 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r13;
          r1 = r3;
        }
      }
      r4[2] = r10;
      if (!(r1)) {
        H.close(r9, false);
      }
      r4 = make30875(r4);
      r9 = [];
      r9[0] = r12;
      r9[1] = r11;
      r9[2] = r10;
      r4.__closure = r9;
      r0 = 2333067153550.0;
      r4.__workletHash = r0;
      r4.__initData = r8;
      r4 = Reflect.apply(r7, r2, [r4]);
      r4 = Reflect.apply(r5, r6, [r4, r2]);
      return r4;
    }, env);
  }

  // F6279 · executeOnUIRuntimeSync
  function make6279(env) {
    return H.capture(function executeOnUIRuntimeSync(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      return make20466(scope);
    }, env);
  }

  // F6280 · runWorkletOnJS
  function make6280(env) {
    return H.capture(function runWorkletOnJS(arg1) {
      "use strict";
      const value = H.rest(arguments, 1);
      const value2 = [];
      H.append(value2, value, 0);
      Reflect.apply(arg1, void 0, value2);
      return void 0;
    }, env);
  }

  // F6281 · runOnRNSync
  function make6281(env) {
    return H.capture(function runOnRNSync(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r3 = env;
      r4 = arg1;
      r13 = 1;
      r5 = H.rest(arguments, r13);
      r9 = globalThis;
      r6 = H.globalValue("globalThis");
      r8 = r6.__RUNTIME_KIND;
      r6 = r3[0];
      r3 = r3[1];
      r7 = r3[2];
      r1 = void 0;
      r7 = Reflect.apply(r6, r1, [r7]);
      r7 = r7.RuntimeKind;
      r7 = r7.ReactNative;
      if (!(r8 === r7)) {
        r7 = H.globalValue("globalThis");
        r8 = r7.__workletsModuleProxy;
        r7 = r8.runOnRNSync;
        r3 = r3[3];
        r3 = Reflect.apply(r6, r1, [r3]);
        r3 = r3.isWorkletFunction;
        r3 = Reflect.apply(r3, r1, [r4]);
        r6 = r4;
        if (r3) {
          r10 = H.globalValue("globalThis");
          r3 = r10.__serializer;
          r6 = Reflect.apply(r3, r10, [r4]);
        }
        r3 = r5.length;
        r0 = 0;
        r2 = r3 > r0;
        r3 = void 0;
        if (r2) {
          r10 = H.globalValue("globalThis");
          r9 = r10.__serializer;
          r3 = Reflect.apply(r9, r10, [r5]);
        }
        r3 = Reflect.apply(r7, r8, [r6, r3, r1]);
        return r3;
      }
      r3 = [];
      r11 = 0;
      r13 = r3;
      r12 = r5;
      r0 = H.append(r13, r12, r11);
      r13 = r4;
      r12 = r3;
      r11 = void 0;
      r3 = Reflect.apply(r13, r11, r12);
      return r3;
    }, env);
  }

  // F6282 · runOnUIAsync
  function make6282(env) {
    return H.capture(function runOnUIAsync(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.rest(arguments, 1);
      scope[1] = value;
      const global_Promise = H.globalValue("Promise");
      const value2 = make20467(scope);
      const value3 = Reflect.construct(global_Promise, [value2]);
      return H.isObject(value3) ? value3 : void 0;
    }, env);
  }

  // F20465
  function make20465(env) {
    return H.capture(function fn20465() {
      "use strict";
      const value = H.rest(arguments, 0);
      const get_p = env.p;
      const value2 = get_p[5];
      const value3 = env[0];
      const value4 = [];
      value4[0] = value3;
      H.append(value4, value, 1);
      Reflect.apply(value2, void 0, value4);
      return void 0;
    }, env);
  }

  // F20466
  function make20466(env) {
    return H.capture(function fn20466() {
      "use strict";
      const value = H.rest(arguments, 0);
      const get_p = env.p;
      const value2 = get_p[7];
      const value3 = env[0];
      const value4 = [];
      value4[0] = value3;
      H.append(value4, value, 1);
      return Reflect.apply(value2, void 0, value4);
    }, env);
  }

  // F20467
  function make20467(env) {
    return H.capture(function fn20467(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r2 = env.p;
      r4 = r3[0];
      r3 = r3[1];
      r5 = [];
      r5[0] = r4;
      r5[1] = r3;
      r3 = arg1;
      r5[2] = r3;
      r3 = arg2;
      r5[3] = r3;
      r1 = void 0;
      r5[4] = r1;
      r4 = r2[2];
      r3 = r4.push;
      r3 = Reflect.apply(r3, r4, [r5]);
      r3 = r2[2];
      r3 = r3.length;
      r0 = 1;
      if (!(!(r3 === r0))) {
        r3 = globalThis;
        r3 = H.globalValue("queueMicrotask");
        r2 = make20468(r2);
        r2 = Reflect.apply(r3, r1, [r2]);
      }
      return r1;
    }, env);
  }

  // F20468
  function make20468(env) {
    return H.capture(function fn20468() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = void 0;
              r10 = void 0;
              r9 = void 0;
              r7 = void 0;
              r5 = void 0;
              r2 = r1[2];
              r3 = [];
              r1[2] = r3;
              r8 = [];
              r6 = [];
              r4 = r2;
              r3 = H.begin(r4);
              r2 = null;
            case 41:
              handler = -1;
              r11 = r4;
              step = H.next(r3); if (step) { r12 = step.value; } else { r3 = r12 = void 0; };
              r11 = r3;
              if (r11 === r0) { block = 426; continue; }
              handler = 419;
              r14 = r12;
              r11 = H.begin(r14);
              r12 = r14;
              step = H.next(r11); if (step) { r15 = step.value; } else { r11 = r15 = void 0; };
              r12 = r11;
              r12 = r12 === r0;
              r13 = void 0;
              if (r12) { block = 86; continue; }
              r13 = r15;
            case 86:
              handler = 419;
              r10 = r13;
              r13 = void 0;
              if (r12) { block = 122; continue; }
              r15 = r14;
              step = H.next(r11); if (step) { r16 = step.value; } else { r11 = r16 = void 0; };
              r15 = r11;
              r15 = r15 === r0;
              r13 = void 0;
              r12 = r15;
              if (r15) { block = 122; continue; }
              r13 = r16;
              r12 = r15;
            case 122:
              handler = 419;
              r9 = r13;
              r13 = void 0;
              if (r12) { block = 158; continue; }
              r15 = r14;
              step = H.next(r11); if (step) { r16 = step.value; } else { r11 = r16 = void 0; };
              r15 = r11;
              r15 = r15 === r0;
              r13 = void 0;
              r12 = r15;
              if (r15) { block = 158; continue; }
              r13 = r16;
              r12 = r15;
            case 158:
              handler = 419;
              r7 = r13;
              r13 = void 0;
              if (r12) { block = 191; continue; }
              step = H.next(r11); if (step) { r15 = step.value; } else { r11 = r15 = void 0; };
              r14 = r11;
              r14 = r14 === r0;
              r13 = void 0;
              r12 = r14;
              if (r14) { block = 191; continue; }
              r13 = r15;
              r12 = r14;
            case 191:
              handler = 419;
              r5 = r13;
              if (r12) { block = 200; continue; }
              H.close(r11, false);
            case 200:
              handler = 419;
              r11 = r7;
              if (r11 === r0) { block = 340; continue; }
              r11 = r1[4];
              if (!(r11 == r2)) { block = 254; continue; }
              r12 = r1[0];
              r11 = r1[1];
              r11 = r11[1];
              r11 = Reflect.apply(r12, r0, [r11]);
              r12 = r11.createSerializable;
              r11 = r1[3];
              r11 = Reflect.apply(r12, r0, [r11]);
              r1[4] = r11;
            case 254:
              handler = 419;
              r12 = r8.push;
              r11 = r1[4];
              r11 = Reflect.apply(r12, r8, [r11]);
              r12 = r6.push;
              r13 = r1[0];
              r11 = r1[1];
              r11 = r11[1];
              r11 = Reflect.apply(r13, r0, [r11]);
              r13 = r11.createSerializable;
              r14 = r10;
              r11 = [];
              r11[0] = r14;
              r14 = r9;
              r11[1] = r14;
              r14 = r7;
              r11[2] = r14;
              r14 = r5;
              r11[3] = r14;
              r11 = Reflect.apply(r13, r0, [r11]);
              r11 = Reflect.apply(r12, r6, [r11]);
              block = 414; continue;
            case 340:
              handler = 419;
              r14 = r8.push;
              r13 = r1[0];
              r11 = r1[1];
              r12 = r11[1];
              r12 = Reflect.apply(r13, r0, [r12]);
              r15 = r12.createSerializable;
              r12 = r10;
              r12 = Reflect.apply(r15, r0, [r12]);
              r12 = Reflect.apply(r14, r8, [r12]);
              r12 = r6.push;
              r11 = r11[1];
              r11 = Reflect.apply(r13, r0, [r11]);
              r13 = r11.createSerializable;
              r11 = r9;
              r11 = Reflect.apply(r13, r0, [r11]);
              r11 = Reflect.apply(r12, r6, [r11]);
            case 414:
              handler = 419;
              block = 41; continue;
            case 419:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 426:
              handler = -1;
              r5 = r1[0];
              r1 = r1[1];
              r2 = r1[0];
              r2 = Reflect.apply(r5, r0, [r2]);
              r4 = r2.WorkletsModule;
              r3 = r4.scheduleOnUI;
              r2 = r1[0];
              r2 = Reflect.apply(r5, r0, [r2]);
              r7 = r2.WorkletsModule;
              r2 = r7.createSerializableArray;
              r2 = Reflect.apply(r2, r7, [r8]);
              r1 = r1[0];
              r1 = Reflect.apply(r5, r0, [r1]);
              r5 = r1.WorkletsModule;
              r1 = r5.createSerializableArray;
              r1 = Reflect.apply(r1, r5, [r6]);
              r1 = Reflect.apply(r3, r4, [r2, r1, r0]);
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

  // F20469 · runAsyncUIJob
  function make20469(env) {
    return H.capture(function runAsyncUIJob(arg1, arg2, arg3, arg4) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = 79;
              r2 = arg1;
              r6 = arg2;
              r3 = arg3;
              r1 = [];
              r5 = 0;
              r7 = r1;
              r0 = H.append(r7, r6, r5);
              r5 = void 0;
              r7 = r2;
              r6 = r1;
              r4 = Reflect.apply(r7, r5, r6);
              r0 = globalThis;
              r2 = H.globalValue("globalThis");
              r1 = r2.__serializer;
              r2 = Reflect.apply(r1, r2, [r4]);
              r0 = H.globalValue("globalThis");
              r1 = r0.__workletsModuleProxy;
              r0 = r1.handlePromise;
              r0 = Reflect.apply(r0, r1, [r3, r2]);
              block = 127; continue;
            case 79:
              handler = -1;
              r4 = caught;
              r3 = arg4;
              r0 = globalThis;
              r2 = H.globalValue("globalThis");
              r1 = r2.__serializer;
              r2 = Reflect.apply(r1, r2, [r4]);
              r0 = H.globalValue("globalThis");
              r1 = r0.__workletsModuleProxy;
              r0 = r1.handlePromise;
              r0 = Reflect.apply(r0, r1, [r3, r2]);
            case 127:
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

  // F20470 · scheduleOnRN
  function make20470(env) {
    return H.capture(function scheduleOnRN(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r5 = H.scope(null);
            r3 = arg1;
            r5[0] = r3;
            r16 = 1;
            r6 = H.rest(arguments, r16);
            r5[1] = r6;
            r4 = globalThis;
            r8 = H.globalValue("globalThis");
            r9 = r8.__RUNTIME_KIND;
            r8 = r7[0];
            r8 = r8.ReactNative;
            if (r9 === r8) { block = 215; continue; }
            r8 = r7[1];
            r1 = void 0;
            r8 = Reflect.apply(r8, r1, [r3]);
            if (r8) { block = 168; continue; }
            r8 = H.globalValue("globalThis");
            r11 = r8.__workletsModuleProxy;
            r10 = r11.scheduleOnRN;
            r8 = r6.length;
            r0 = 0;
            r2 = r8 > r0;
            r9 = void 0;
            if (!r2) { block = 123; continue; }
            r12 = H.globalValue("globalThis");
            r8 = r12.__serializer;
            r9 = Reflect.apply(r8, r12, [r6]);
          case 123:
            r12 = r7[3];
            r8 = void 0;
            if (!r12) { block = 159; continue; }
            r12 = H.globalValue("Error");
            r13 = void 0;
            r17 = r13;
            r12 = Reflect.construct(r12, []);
            r12 = H.isObject(r12) ? r12 : r13;
            r8 = r12.stack;
          case 159:
            r8 = Reflect.apply(r10, r11, [r3, r9, r8]);
            block = 241; continue;
          case 168:
            r8 = r7[4];
            r9 = r7[2];
            r7 = [];
            r7[0] = r9;
            r7[1] = r3;
            r14 = 2;
            r16 = r7;
            r15 = r6;
            r0 = H.append(r16, r15, r14);
            r16 = r8;
            r15 = r7;
            r14 = void 0;
            r7 = Reflect.apply(r16, r14, r15);
            block = 241; continue;
          case 215:
            r4 = H.globalValue("queueMicrotask");
            r6 = r6.length;
            if (!r6) { block = 234; continue; }
            r3 = make30876(r5);
          case 234:
            r1 = void 0;
            r3 = Reflect.apply(r4, r1, [r3]);
          case 241:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F20471 · runOnJS
  function make20471(env) {
    return H.capture(function runOnJS(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      return make30877(scope);
    }, env);
  }

  // F20472 · getCurrentThreadId
  function make20472(env) {
    return H.capture(function getCurrentThreadId() {
      "use strict";
      const global_globalThis = H.globalValue("globalThis");
      const get___workletsModuleProxy = global_globalThis.__workletsModuleProxy;
      const get_getCurrentThreadId = get___workletsModuleProxy.getCurrentThreadId;
      return Reflect.apply(get_getCurrentThreadId, get___workletsModuleProxy, []);
    }, env);
  }

  // F30875 · pnpm_threadsNativeTs2
  function make30875(env) {
    return H.capture(function pnpm_threadsNativeTs2() {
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

  // F30876
  function make30876(env) {
    return H.capture(function fn30876() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = [];
      H.append(value3, value2, 0);
      return Reflect.apply(value, void 0, value3);
    }, env);
  }

  // F30877
  function make30877(env) {
    return H.capture(function fn30877() {
      "use strict";
      const value = H.rest(arguments, 0);
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = env[0];
      const value4 = [];
      value4[0] = value3;
      H.append(value4, value, 1);
      Reflect.apply(value2, void 0, value4);
      return void 0;
    }, env);
  }

  return make667(void 0);
};
