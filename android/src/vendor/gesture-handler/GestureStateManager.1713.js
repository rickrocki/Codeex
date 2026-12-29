// Metro 1713 · GestureStateManager
module.exports = function(H) {
  // F1714
  function make1714(env) {
    return H.capture(function module1713(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      r8 = metroRequire;
      r5 = exports;
      r6 = dependencies;
      r4 = globalThis;
      r10 = H.globalValue("Object");
      r9 = r10.defineProperty;
      r7 = "__esModule";
      r4 = {value: true};
      r4 = Reflect.apply(r9, r10, [r5, r7, r4]);
      r2 = void 0;
      r5.GestureStateManager = r2;
      r4 = [];
      r7 = {code: "(function pnpm_gestureStateManagerTs1(handlerTag,state){let[tagMessage]=this.__closure;if(globalThis._setGestureStateSync){globalThis._setGestureStateSync(handlerTag,state);}else if(globalThis._setGestureStateAsync){globalThis._setGestureStateAsync(handlerTag,state);}else{throw new Error(tagMessage('Failed to set gesture state'));}})"};
      r4[0] = r7;
      r7 = r6[0];
      r7 = Reflect.apply(r8, r2, [r7]);
      r7 = r7.tagMessage;
      r4[1] = r7;
      r7 = H.scope(env);
      r7[0] = r2;
      r11 = r4;
      r9 = H.begin(r11);
      r4 = r11;
      step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
      r4 = r9;
      r1 = r4 === r2;
      r4 = void 0;
      if (!(r1)) {
        r4 = r10;
      }
      r10 = void 0;
      if (!(r1)) {
        step = H.next(r9); if (step) { r11 = step.value; } else { r9 = r11 = void 0; };
        r12 = r9;
        r3 = r12 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r11;
          r1 = r3;
        }
      }
      r7[0] = r10;
      if (!(r1)) {
        H.close(r9, false);
      }
      r9 = make23366(r7);
      r7 = [];
      r7[0] = r10;
      r9.__closure = r7;
      r0 = 7329582373210.0;
      r9.__workletHash = r0;
      r9.__initData = r4;
      r11 = [];
      r4 = {code: "(function activate_Pnpm_gestureStateManagerTs2(handlerTag){let[setGestureState,State]=this.__closure;setGestureState(handlerTag,State.ACTIVE);})"};
      r11[0] = r4;
      r11[1] = r9;
      r4 = r6[1];
      r4 = Reflect.apply(r8, r2, [r4]);
      r4 = r4.State;
      r11[2] = r4;
      r10 = H.scope(env);
      r10[0] = r2;
      r10[1] = r2;
      r7 = r11;
      r4 = H.begin(r7);
      r11 = r7;
      step = H.next(r4); if (step) { r12 = step.value; } else { r4 = r12 = void 0; };
      r11 = r4;
      r1 = r11 === r2;
      r11 = void 0;
      if (!(r1)) {
        r11 = r12;
      }
      r14 = void 0;
      if (!(r1)) {
        r12 = r7;
        step = H.next(r4); if (step) { r12 = step.value; } else { r4 = r12 = void 0; };
        r13 = r4;
        r3 = r13 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r12;
          r1 = r3;
        }
      }
      r10[0] = r14;
      r13 = void 0;
      if (!(r1)) {
        step = H.next(r4); if (step) { r7 = step.value; } else { r4 = r7 = void 0; };
        r12 = r4;
        r3 = r12 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r7;
          r1 = r3;
        }
      }
      r10[1] = r13;
      if (!(r1)) {
        H.close(r4, false);
      }
      r7 = {code: "(function fail_Pnpm_gestureStateManagerTs3(handlerTag){let[setGestureState,State]=this.__closure;setGestureState(handlerTag,State.FAILED);})"};
      r4 = {activate: null, fail: null, deactivate: null};
      r10 = make23367(r10);
      r12 = [];
      r12[0] = r14;
      r12[1] = r13;
      r10.__closure = r12;
      r0 = 1857335023251.0;
      r10.__workletHash = r0;
      r10.__initData = r11;
      r4.activate = r10;
      r11 = [];
      r11[0] = r7;
      r11[1] = r9;
      r7 = r6[1];
      r7 = Reflect.apply(r8, r2, [r7]);
      r7 = r7.State;
      r11[2] = r7;
      r7 = H.scope(env);
      r7[0] = r2;
      r7[1] = r2;
      r12 = r11;
      r10 = H.begin(r12);
      r11 = r12;
      step = H.next(r10); if (step) { r13 = step.value; } else { r10 = r13 = void 0; };
      r11 = r10;
      r1 = r11 === r2;
      r11 = void 0;
      if (!(r1)) {
        r11 = r13;
      }
      r14 = void 0;
      if (!(r1)) {
        r13 = r12;
        step = H.next(r10); if (step) { r13 = step.value; } else { r10 = r13 = void 0; };
        r15 = r10;
        r3 = r15 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r13;
          r1 = r3;
        }
      }
      r7[0] = r14;
      r13 = void 0;
      if (!(r1)) {
        step = H.next(r10); if (step) { r12 = step.value; } else { r10 = r12 = void 0; };
        r15 = r10;
        r3 = r15 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r12;
          r1 = r3;
        }
      }
      r7[1] = r13;
      if (!(r1)) {
        H.close(r10, false);
      }
      r10 = {code: "(function deactivate_Pnpm_gestureStateManagerTs4(handlerTag){let[setGestureState,State]=this.__closure;setGestureState(handlerTag,State.END);})"};
      r7 = make23368(r7);
      r12 = [];
      r12[0] = r14;
      r12[1] = r13;
      r7.__closure = r12;
      r0 = 2377190791686.0;
      r7.__workletHash = r0;
      r7.__initData = r11;
      r4.fail = r7;
      r7 = [];
      r7[0] = r10;
      r7[1] = r9;
      r6 = r6[1];
      r6 = Reflect.apply(r8, r2, [r6]);
      r6 = r6.State;
      r7[2] = r6;
      r6 = H.scope(env);
      r6[0] = r2;
      r6[1] = r2;
      r11 = r7;
      r8 = H.begin(r11);
      r7 = r11;
      step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
      r7 = r8;
      r1 = r7 === r2;
      r7 = void 0;
      if (!(r1)) {
        r7 = r9;
      }
      r10 = void 0;
      if (!(r1)) {
        r9 = r11;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r12 = r8;
        r3 = r12 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r9;
          r1 = r3;
        }
      }
      r6[0] = r10;
      r9 = void 0;
      if (!(r1)) {
        step = H.next(r8); if (step) { r11 = step.value; } else { r8 = r11 = void 0; };
        r12 = r8;
        r3 = r12 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r11;
          r1 = r3;
        }
      }
      r6[1] = r9;
      if (!(r1)) {
        H.close(r8, false);
      }
      r6 = make23369(r6);
      r8 = [];
      r8[0] = r10;
      r8[1] = r9;
      r6.__closure = r8;
      r0 = 3880091307703.0;
      r6.__workletHash = r0;
      r6.__initData = r7;
      r4.deactivate = r6;
      r5.GestureStateManager = r4;
      return r2;
    }, env);
  }

  // F23366 · pnpm_gestureStateManagerTs1
  function make23366(env) {
    return H.capture(function pnpm_gestureStateManagerTs1(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = arg1;
      r3 = arg2;
      r1 = globalThis;
      r2 = H.globalValue("globalThis");
      r5 = r2._setGestureStateSync;
      r2 = H.globalValue("globalThis");
      if (!(r5)) {
        r5 = r2._setGestureStateAsync;
        if (!(r5)) {
          r5 = env;
          r7 = H.globalValue("Error");
          r6 = r5[0];
          r5 = "Failed to set gesture state";
          r0 = void 0;
          r9 = Reflect.apply(r6, r0, [r5]);
          r6 = void 0;
          r10 = r6;
          r5 = Reflect.construct(r7, [r9]);
          r5 = H.isObject(r5) ? r5 : r6;
          throw r5;
        }
        r5 = H.globalValue("globalThis");
        r1 = r5._setGestureStateAsync;
        r1 = Reflect.apply(r1, r5, [r4, r3]);
      } else {
        r1 = r2._setGestureStateSync;
        r1 = Reflect.apply(r1, r2, [r4, r3]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F23367 · activate
  function make23367(env) {
    return H.capture(function activate(arg1) {
      const value = env[0];
      const value2 = env[1];
      const get_ACTIVE = value2.ACTIVE;
      value(arg1, get_ACTIVE);
      return void 0;
    }, env);
  }

  // F23368 · fail
  function make23368(env) {
    return H.capture(function fail(arg1) {
      const value = env[0];
      const value2 = env[1];
      const get_FAILED = value2.FAILED;
      value(arg1, get_FAILED);
      return void 0;
    }, env);
  }

  // F23369 · deactivate
  function make23369(env) {
    return H.capture(function deactivate(arg1) {
      const value = env[0];
      const value2 = env[1];
      const get_END = value2.END;
      value(arg1, get_END);
      return void 0;
    }, env);
  }

  return make1714(void 0);
};
