// Metro 2887 · useActionTraceSession
module.exports = function(H) {
  // F2888
  function make2888(env) {
    return H.capture(function module2887(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useActionTraceSession = make18665(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      scope[3] = 0;
      const value3 = {code: "(function useActionTraceSessionTs1(){let[runOnJS,actionTraceUi,recording,token,sent,detail,reached]=this.__closure;const at=Date.now();runOnJS(actionTraceUi)(recording,at,'session:page-ui-frame',token,0,at-sent,detail+\" toUI=\"+Math.max(0,reached-sent)+\"ms frameWait=\"+Math.max(0,at-reached)+\"ms\",at);})"};
      scope[4] = value3;
      const value4 = {code: "(function useActionTraceSessionTs2(recording,token,detail,sent){let[_worklet_3578051258494_init_data,runOnJS,actionTraceUi]=this.__closure;const reached=Date.now();requestAnimationFrame(function useActionTraceSessionTs1Factory([_worklet_3578051258494_init_data,runOnJS,actionTraceUi,recording,token,sent,detail,reached]){const useActionTraceSessionTs1=function(){const at=Date.now();runOnJS(actionTraceUi)(recording,at,'session:page-ui-frame',token,0,at-sent,detail+\" toUI=\"+Math.max(0,reached-sent)+\"ms frameWait=\"+Math.max(0,at-reached)+\"ms\",at);};useActionTraceSessionTs1.__closure=[runOnJS,actionTraceUi,recording,token,sent,detail,reached];useActionTraceSessionTs1.__workletHash=3578051258494;useActionTraceSessionTs1.__initData=_worklet_3578051258494_init_data;return useActionTraceSessionTs1;}([_worklet_3578051258494_init_data,runOnJS,actionTraceUi,recording,token,sent,detail,reached]));})"};
      scope[5] = value4;
      return void 0;
    }, env);
  }

  // F18665 · useActionTraceSession
  function make18665(env) {
    return H.capture(function useActionTraceSession(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r8 = env;
      r6 = r8[2];
      r4 = r6.useRef;
      r0 = 0;
      r2 = void 0;
      r5 = Reflect.apply(r4, r2, [r0]);
      r4 = r5.current;
      if (!(r4)) {
        r1 = r8[3];
        r0 = H.inc(r1);
        r8[3] = r0;
        r5.current = r0;
      }
      r13 = arg2;
      if (!(r13)) {
        r13 = "pending";
      }
      r4 = H.scope(env);
      r12 = arg1;
      r7 = globalThis;
      r9 = H.globalValue("HermesInternal");
      r11 = r9.concat;
      r10 = " session=";
      r9 = "page=";
      r12 = Reflect.apply(r11, r9, [r12, r10, r13]);
      r4[0] = r12;
      r9 = r6.useRef;
      r9 = Reflect.apply(r9, r2, [r12]);
      r4[1] = r9;
      r9.current = r12;
      r9 = r6.useRef;
      r1 = null;
      r10 = Reflect.apply(r9, r2, [r1]);
      r4[2] = r10;
      r9 = r8[0];
      r8 = r8[1];
      r8 = r8[1];
      r8 = Reflect.apply(r9, r2, [r8]);
      r9 = r8.beginActionWork;
      r8 = "center";
      r9 = Reflect.apply(r9, r2, [r8]);
      r4[3] = r9;
      r5 = r5.current;
      r4[4] = r5;
      r8 = H.globalValue("Boolean");
      r7 = r9;
      if (r7) {
        r13 = r10.current;
        r1 = r13 == r1;
        r11 = void 0;
        if (!(r1)) {
          r11 = r13.identity;
        }
        r1 = r11 !== r12;
        if (!(r1)) {
          r10 = r10.current;
          r10 = r10.run;
          r9 = r9.run;
          r1 = r10 !== r9;
        }
        r7 = r1;
      }
      r7 = Reflect.apply(r8, r2, [r7]);
      r4[5] = r7;
      r8 = r6.useLayoutEffect;
      r7 = make29505(r4);
      r7 = Reflect.apply(r8, r2, [r7]);
      r8 = r6.useEffect;
      r7 = make29506(r4);
      r7 = Reflect.apply(r8, r2, [r7]);
      r7 = r6.useEffect;
      r6 = [];
      r6[0] = r5;
      r5 = make29507(r4);
      r5 = Reflect.apply(r7, r2, [r5, r6]);
      r4 = make29508(r4);
      return r4;
    }, env);
  }

  // F29505
  function make29505(env) {
    return H.capture(function fn29505() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, step;
      r4 = env;
      r7 = r4[2];
      r6 = r7.current;
      r5 = {identity: null, run: null};
      r8 = r4[0];
      r5.identity = r8;
      r10 = r4[3];
      r1 = null;
      r3 = r10 == r1;
      r2 = void 0;
      r9 = void 0;
      if (!(r3)) {
        r9 = r10.run;
      }
      if (!(!(r9 == r1))) {
        r9 = 0;
      }
      r5.run = r9;
      r7.current = r5;
      if (r10) {
        r5 = r4[5];
        if (r5) {
          r9 = r10.run;
          r12 = env.p;
          r11 = r12[0];
          r5 = r12[1];
          r7 = r5[1];
          r7 = Reflect.apply(r11, r2, [r7]);
          r7 = r7.actionTraceGeneration;
          r7 = Reflect.apply(r7, r2, []);
          if (!(!(r9 === r7))) {
            r15 = "mount";
            if (r6) {
              r7 = r6.identity;
              r6 = "identity";
              if (!(!(r7 === r8))) {
                r6 = "recording";
              }
              r15 = r6;
            }
            r6 = r5[1];
            r6 = Reflect.apply(r11, r2, [r6]);
            r13 = r6.traceMark;
            r7 = r4[4];
            r4 = globalThis;
            r6 = H.globalValue("HermesInternal");
            r14 = r6.concat;
            r9 = " mode=";
            r6 = "";
            r17 = Reflect.apply(r14, r6, [r8, r9, r15]);
            r18 = 0;
            r20 = "session:page-commit";
            r21 = void 0;
            r19 = r7;
            r6 = Reflect.apply(r13, r21, [r20, r19, r18, r17]);
            r6 = r5[1];
            r6 = Reflect.apply(r11, r2, [r6]);
            r9 = r6.endActionPhase;
            r20 = "session:render-commit";
            r21 = void 0;
            r19 = r10;
            r18 = r7;
            r17 = r8;
            r6 = Reflect.apply(r9, r21, [r20, r19, r18, r17]);
            r6 = r5[1];
            r6 = Reflect.apply(r11, r2, [r6]);
            r6 = r6.actionTraceStartedAt;
            r6 = Reflect.apply(r6, r2, []);
            r9 = r5[2];
            r9 = Reflect.apply(r11, r2, [r9]);
            r9 = r9.runOnUI;
            r13 = r12[5];
            r10 = [];
            r10[0] = r13;
            r12 = r12[4];
            r10[1] = r12;
            r12 = r5[2];
            r12 = Reflect.apply(r11, r2, [r12]);
            r12 = r12.runOnJS;
            r10[2] = r12;
            r5 = r5[1];
            r5 = Reflect.apply(r11, r2, [r5]);
            r5 = r5.actionTraceUi;
            r10[3] = r5;
            r5 = H.scope(null);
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
            r5 = make37901(r5);
            r11 = [];
            r11[0] = r14;
            r11[1] = r13;
            r11[2] = r12;
            r5.__closure = r11;
            r0 = 12050167152221.0;
            r5.__workletHash = r0;
            r5.__initData = r10;
            r5 = Reflect.apply(r9, r2, [r5]);
            r9 = H.globalValue("Date");
            r4 = r9.now;
            r17 = Reflect.apply(r4, r9, []);
            r21 = void 0;
            r20 = r6;
            r19 = r7;
            r18 = r8;
            r4 = Reflect.apply(r5, r21, [r20, r19, r18, r17]);
            return r2;
          }
        }
      }
      return r2;
    }, env);
  }

  // F29506
  function make29506(env) {
    return H.capture(function fn29506() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = env;
      r3 = r2[5];
      if (r3) {
        r6 = r2[3];
        r0 = null;
        r1 = r6 == r0;
        r0 = void 0;
        r7 = void 0;
        if (!(r1)) {
          r7 = r6.run;
        }
        r3 = env.p;
        r4 = r3[0];
        r3 = r3[1];
        r5 = r3[1];
        r5 = Reflect.apply(r4, r0, [r5]);
        r5 = r5.actionTraceGeneration;
        r5 = Reflect.apply(r5, r0, []);
        if (!(!(r7 === r5))) {
          r3 = r3[1];
          r3 = Reflect.apply(r4, r0, [r3]);
          r5 = r3.endActionPhase;
          r9 = r2[4];
          r8 = r2[0];
          r11 = "session:passive-entry";
          r12 = void 0;
          r10 = r6;
          r2 = Reflect.apply(r5, r12, [r11, r10, r9, r8]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29507
  function make29507(env) {
    return H.capture(function fn29507() {
      return make35334(env);
    }, env);
  }

  // F29508
  function make29508(env) {
    return H.capture(function fn29508() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_endActionWork = value4.endActionWork;
      const value5 = env[3];
      return get_endActionWork("session:render-body", value5);
    }, env);
  }

  // F35334
  function make35334(env) {
    return H.capture(function fn35334() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_traceMark = value4.traceMark;
      const value5 = env[4];
      const value6 = env[1];
      const get_current = value6.current;
      return get_traceMark("session:page-unmount", value5, 0, get_current);
    }, env);
  }

  // F37901 · useActionTraceSessionTs2
  function make37901(env) {
    return H.capture(function useActionTraceSessionTs2(arg1, arg2, arg3, arg4) {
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
      r4 = make39139(r4);
      r7 = [];
      r7[0] = r14;
      r7[1] = r13;
      r7[2] = r12;
      r7[3] = r11;
      r7[4] = r10;
      r7[5] = r9;
      r7[6] = r8;
      r4.__closure = r7;
      r0 = 3578051258494.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r4 = Reflect.apply(r5, r2, [r4]);
      return r2;
    }, env);
  }

  // F39139 · useActionTraceSessionTs1
  function make39139(env) {
    return H.capture(function useActionTraceSessionTs1() {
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
      value4(value5, value, "session:page-ui-frame", value6, 0, value8, value15, value);
      return void 0;
    }, env);
  }

  return make2888(void 0);
};
