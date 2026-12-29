// Metro 1940 · useActionTraceComposer
module.exports = function(H) {
  // F1941
  function make1941(env) {
    return H.capture(function module1940(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useActionTraceComposer = make13660(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      scope[3] = 0;
      const value3 = {code: "(function useActionTraceComposerTs1(){let[runOnJS,actionTraceUi,recording,token,sent,source,reached]=this.__closure;const at=Date.now();runOnJS(actionTraceUi)(recording,at,'composer:ui-frame',token,0,at-sent,source+\" toUI=\"+Math.max(0,reached-sent)+\"ms frameWait=\"+Math.max(0,at-reached)+\"ms\",at);})"};
      scope[4] = value3;
      const value4 = {code: "(function useActionTraceComposerTs2(recording,token,source,sent){let[_worklet_6616261793664_init_data,runOnJS,actionTraceUi]=this.__closure;const reached=Date.now();requestAnimationFrame(function useActionTraceComposerTs1Factory([_worklet_6616261793664_init_data,runOnJS,actionTraceUi,recording,token,sent,source,reached]){const useActionTraceComposerTs1=function(){const at=Date.now();runOnJS(actionTraceUi)(recording,at,'composer:ui-frame',token,0,at-sent,source+\" toUI=\"+Math.max(0,reached-sent)+\"ms frameWait=\"+Math.max(0,at-reached)+\"ms\",at);};useActionTraceComposerTs1.__closure=[runOnJS,actionTraceUi,recording,token,sent,source,reached];useActionTraceComposerTs1.__workletHash=6616261793664;useActionTraceComposerTs1.__initData=_worklet_6616261793664_init_data;return useActionTraceComposerTs1;}([_worklet_6616261793664_init_data,runOnJS,actionTraceUi,recording,token,sent,source,reached]));})"};
      scope[5] = value4;
      return void 0;
    }, env);
  }

  // F13660 · useActionTraceComposer
  function make13660(env) {
    return H.capture(function useActionTraceComposer(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = env;
      r3 = H.scope(env);
      r7 = arg1;
      r3[0] = r7;
      r8 = arg2;
      r3[1] = r8;
      r6 = null;
      if (r7) {
        r9 = r4[0];
        r5 = r4[1];
        r5 = r5[1];
        r2 = void 0;
        r5 = Reflect.apply(r9, r2, [r5]);
        r9 = r5.beginActionWork;
        r5 = "center";
        r6 = Reflect.apply(r9, r2, [r5]);
      }
      r3[2] = r6;
      r0 = 0;
      if (r6) {
        r2 = r4[3];
        r1 = H.inc(r2);
        r4[3] = r1;
        r0 = r1;
      }
      r3[3] = r0;
      r4 = r4[2];
      r9 = r4.useLayoutEffect;
      r2 = void 0;
      r5 = make24555(r3);
      r5 = Reflect.apply(r9, r2, [r5]);
      r5 = r4.useCallback;
      r4 = [];
      r4[0] = r8;
      r4[1] = r0;
      r4[2] = r7;
      r4[3] = r6;
      r3 = make24556(r3);
      r3 = Reflect.apply(r5, r2, [r3, r4]);
      return r3;
    }, env);
  }

  // F24555
  function make24555(env) {
    return H.capture(function fn24555() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, step;
      r5 = env;
      r13 = r5[2];
      if (r13) {
        r8 = r13.run;
        r12 = env.p;
        r11 = r12[0];
        r6 = r12[1];
        r7 = r6[1];
        r2 = void 0;
        r7 = Reflect.apply(r11, r2, [r7]);
        r7 = r7.actionTraceGeneration;
        r7 = Reflect.apply(r7, r2, []);
        if (!(!(r8 === r7))) {
          r7 = r6[1];
          r7 = Reflect.apply(r11, r2, [r7]);
          r10 = r7.endActionPhase;
          r4 = r5[3];
          r8 = r5[0];
          r15 = r5[1];
          r5 = globalThis;
          r7 = H.globalValue("HermesInternal");
          r14 = r7.concat;
          r9 = " ";
          r7 = "";
          r17 = Reflect.apply(r14, r7, [r8, r9, r15]);
          r20 = "composer:render-commit";
          r21 = void 0;
          r19 = r13;
          r18 = r4;
          r7 = Reflect.apply(r10, r21, [r20, r19, r18, r17]);
          r7 = r6[1];
          r7 = Reflect.apply(r11, r2, [r7]);
          r7 = r7.actionTraceStartedAt;
          r7 = Reflect.apply(r7, r2, []);
          r9 = r6[2];
          r9 = Reflect.apply(r11, r2, [r9]);
          r9 = r9.runOnUI;
          r13 = r12[5];
          r10 = [];
          r10[0] = r13;
          r12 = r12[4];
          r10[1] = r12;
          r12 = r6[2];
          r12 = Reflect.apply(r11, r2, [r12]);
          r12 = r12.runOnJS;
          r10[2] = r12;
          r6 = r6[1];
          r6 = Reflect.apply(r11, r2, [r6]);
          r6 = r6.actionTraceUi;
          r10[3] = r6;
          r6 = H.scope(null);
          r6[0] = r2;
          r6[1] = r2;
          r6[2] = r2;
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
          r6[0] = r14;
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
          r6[1] = r13;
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
          r6[2] = r12;
          if (!(r1)) {
            H.close(r11, false);
          }
          r6 = make37036(r6);
          r11 = [];
          r11[0] = r14;
          r11[1] = r13;
          r11[2] = r12;
          r6.__closure = r11;
          r0 = 15090027341935.0;
          r6.__workletHash = r0;
          r6.__initData = r10;
          r6 = Reflect.apply(r9, r2, [r6]);
          r9 = H.globalValue("Date");
          r5 = r9.now;
          r17 = Reflect.apply(r5, r9, []);
          r21 = void 0;
          r20 = r7;
          r19 = r4;
          r18 = r8;
          r5 = Reflect.apply(r6, r21, [r20, r19, r18, r17]);
          return r2;
        }
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  // F24556
  function make24556(env) {
    return H.capture(function fn24556(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r2 = env;
      r3 = r2[2];
      if (r3) {
        r6 = r3.run;
        r3 = env.p;
        r4 = r3[0];
        r3 = r3[1];
        r5 = r3[1];
        r0 = void 0;
        r5 = Reflect.apply(r4, r0, [r5]);
        r5 = r5.actionTraceGeneration;
        r5 = Reflect.apply(r5, r0, []);
        if (!(!(r6 === r5))) {
          r5 = r3[1];
          r5 = Reflect.apply(r4, r0, [r5]);
          r6 = r5.actionTraceTargetEnabled;
          r5 = "center";
          r5 = Reflect.apply(r6, r0, [r5]);
          if (r5) {
            r13 = arg1;
            r5 = arg2;
            r3 = r3[1];
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.traceMark;
            r1 = r2[3];
            r15 = r2[0];
            r11 = r2[1];
            r2 = globalThis;
            r2 = H.globalValue("HermesInternal");
            r7 = r2.concat;
            r12 = " ";
            r14 = " width=";
            r16 = "";
            r12 = Reflect.apply(r7, r16, [r15, r14, r13, r12, r11]);
            r15 = "composer:layout-revision-js";
            r16 = void 0;
            r14 = r1;
            r13 = r5;
            r2 = Reflect.apply(r4, r16, [r15, r14, r13, r12]);
          }
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F37036 · useActionTraceComposerTs2
  function make37036(env) {
    return H.capture(function useActionTraceComposerTs2(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      r7 = env;
      r5 = globalThis;
      r6 = H.globalValue("Date");
      r4 = r6.now;
      r4 = Reflect.apply(r4, r6, []);
      r5 = H.globalValue("requestAnimationFrame");
      r8 = r7[0];
      r6 = [];
      r6[0] = r8;
      r8 = r7[1];
      r6[1] = r8;
      r7 = r7[2];
      r6[2] = r7;
      r7 = arg1;
      r6[3] = r7;
      r7 = arg2;
      r6[4] = r7;
      r7 = arg4;
      r6[5] = r7;
      r7 = arg3;
      r6[6] = r7;
      r6[7] = r4;
      r4 = H.scope(null);
      r2 = void 0;
      r4[0] = r2;
      r4[1] = r2;
      r4[2] = r2;
      r4[3] = r2;
      r4[4] = r2;
      r4[5] = r2;
      r4[6] = r2;
      r15 = r6;
      r7 = H.begin(r15);
      r6 = r15;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r6 = r7;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r8;
      }
      r14 = void 0;
      if (!(r1)) {
        r8 = r15;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r9 = r7;
        r3 = r9 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r8;
          r1 = r3;
        }
      }
      r4[0] = r14;
      r13 = void 0;
      if (!(r1)) {
        r8 = r15;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r9 = r7;
        r3 = r9 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r8;
          r1 = r3;
        }
      }
      r4[1] = r13;
      r12 = void 0;
      if (!(r1)) {
        r8 = r15;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r9 = r7;
        r3 = r9 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r8;
          r1 = r3;
        }
      }
      r4[2] = r12;
      r11 = void 0;
      if (!(r1)) {
        r8 = r15;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r9 = r7;
        r3 = r9 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r8;
          r1 = r3;
        }
      }
      r4[3] = r11;
      r10 = void 0;
      if (!(r1)) {
        r8 = r15;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r9 = r7;
        r3 = r9 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r8;
          r1 = r3;
        }
      }
      r4[4] = r10;
      r9 = void 0;
      if (!(r1)) {
        r8 = r15;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r16 = r7;
        r3 = r16 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r8;
          r1 = r3;
        }
      }
      r4[5] = r9;
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r15 = step.value; } else { r7 = r15 = void 0; };
        r16 = r7;
        r3 = r16 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r15;
          r1 = r3;
        }
      }
      r4[6] = r8;
      if (!(r1)) {
        H.close(r7, false);
      }
      r4 = make38980(r4);
      r7 = [];
      r7[0] = r14;
      r7[1] = r13;
      r7[2] = r12;
      r7[3] = r11;
      r7[4] = r10;
      r7[5] = r9;
      r7[6] = r8;
      r4.__closure = r7;
      r0 = 6616261793664.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r4 = Reflect.apply(r5, r2, [r4]);
      return r2;
    }, env);
  }

  // F38980 · useActionTraceComposerTs1
  function make38980(env) {
    return H.capture(function useActionTraceComposerTs1() {
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value = Reflect.apply(get_now, global_Date, []);
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value2(value3);
      const value5 = env[2];
      const value6 = env[3];
      const value7 = env[4];
      const value8 = value - value7;
      const value9 = env[5];
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const value10 = env[6];
      const value11 = value10 - value7;
      const value12 = Reflect.apply(get_max, global_Math, [0, value11]);
      const global_Math2 = H.globalValue("Math");
      const get_max2 = global_Math2.max;
      const value13 = value - value10;
      const value14 = Reflect.apply(get_max2, global_Math2, [0, value13]);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value15 = Reflect.apply(get_concat, "", [value9, " toUI=", value12, "ms frameWait=", value14, "ms"]);
      value4(value5, value, "composer:ui-frame", value6, 0, value8, value15, value);
      return void 0;
    }, env);
  }

  return make1941(void 0);
};
