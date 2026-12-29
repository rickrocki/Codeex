// Metro 2403 · useActionTraceObserver
module.exports = function(H) {
  // F2404
  function make2404(env) {
    return H.capture(function module2403(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.TRACE_JS_LATE_MS = void 0;
      exports.TRACE_JS_TICK_MS = void 0;
      exports.TRACE_UI_GAP_MS = void 0;
      exports.useActionTraceObserver = make16608(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[3] = imported3;
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      scope[4] = imported4;
      exports.TRACE_JS_TICK_MS = 50;
      scope[5] = 50;
      exports.TRACE_JS_LATE_MS = 50;
      scope[6] = 50;
      exports.TRACE_UI_GAP_MS = 32;
      scope[7] = 32;
      const value7 = {code: "(function useActionTraceObserverTs1(info){let[run,ready,TRACE_UI_GAP_MS,rows,lost]=this.__closure;if(!run.value)return;if(!ready.value)ready.value=true;const ms=info.timeSincePreviousFrame;if(ms===null||ms<TRACE_UI_GAP_MS)return;const next=rows.value;if(next.length>=2000){next.shift();lost.value+=1;}next.push({at:Date.now()-ms,ms:ms});rows.value=next;})"};
      scope[8] = value7;
      const value8 = {code: "(function useActionTraceObserverTs2(id_0){let[run,rows,runOnJS,receive,lost,ready]=this.__closure;if(id_0!==run.value)return;const batch_0=rows.value;rows.value=[];runOnJS(receive)(id_0,batch_0,lost.value,ready.value,Date.now());})"};
      scope[9] = value8;
      return void 0;
    }, env);
  }

  // F16608 · useActionTraceObserver
  function make16608(env) {
    return H.capture(function useActionTraceObserver() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, step;
      r14 = env;
      r5 = H.scope(env);
      r13 = r14[0];
      r7 = r14[1];
      r6 = r7[4];
      r2 = void 0;
      r6 = Reflect.apply(r13, r2, [r6]);
      r6 = r6.useSharedValue;
      r0 = 0;
      r8 = Reflect.apply(r6, r2, [r0]);
      r5[0] = r8;
      r6 = r7[4];
      r6 = Reflect.apply(r13, r2, [r6]);
      r9 = r6.useSharedValue;
      r6 = [];
      r9 = Reflect.apply(r9, r2, [r6]);
      r5[1] = r9;
      r6 = r7[4];
      r6 = Reflect.apply(r13, r2, [r6]);
      r6 = r6.useSharedValue;
      r11 = Reflect.apply(r6, r2, [r0]);
      r5[2] = r11;
      r6 = r7[4];
      r6 = Reflect.apply(r13, r2, [r6]);
      r6 = r6.useSharedValue;
      r4 = false;
      r10 = Reflect.apply(r6, r2, [r4]);
      r5[3] = r10;
      r6 = r14[3];
      r15 = r6.useCallback;
      r16 = r14[8];
      r12 = [];
      r12[0] = r16;
      r12[1] = r8;
      r12[2] = r10;
      r1 = r14[7];
      r12[3] = r1;
      r12[4] = r9;
      r12[5] = r11;
      r14 = H.scope(null);
      r14[0] = r2;
      r14[1] = r2;
      r14[2] = r2;
      r14[3] = r2;
      r14[4] = r2;
      r22 = r12;
      r16 = H.begin(r22);
      r12 = r22;
      step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
      r12 = r16;
      r1 = r12 === r2;
      r12 = void 0;
      if (!(r1)) {
        r12 = r17;
      }
      r21 = void 0;
      if (!(r1)) {
        r17 = r22;
        step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
        r18 = r16;
        r3 = r18 === r2;
        r21 = void 0;
        r1 = r3;
        if (!(r3)) {
          r21 = r17;
          r1 = r3;
        }
      }
      r14[0] = r21;
      r20 = void 0;
      if (!(r1)) {
        r17 = r22;
        step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
        r18 = r16;
        r3 = r18 === r2;
        r20 = void 0;
        r1 = r3;
        if (!(r3)) {
          r20 = r17;
          r1 = r3;
        }
      }
      r14[1] = r20;
      r19 = void 0;
      if (!(r1)) {
        r17 = r22;
        step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
        r18 = r16;
        r3 = r18 === r2;
        r19 = void 0;
        r1 = r3;
        if (!(r3)) {
          r19 = r17;
          r1 = r3;
        }
      }
      r14[2] = r19;
      r18 = void 0;
      if (!(r1)) {
        r17 = r22;
        step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
        r23 = r16;
        r3 = r23 === r2;
        r18 = void 0;
        r1 = r3;
        if (!(r3)) {
          r18 = r17;
          r1 = r3;
        }
      }
      r14[3] = r18;
      r17 = void 0;
      if (!(r1)) {
        step = H.next(r16); if (step) { r22 = step.value; } else { r16 = r22 = void 0; };
        r23 = r16;
        r3 = r23 === r2;
        r17 = void 0;
        r1 = r3;
        if (!(r3)) {
          r17 = r22;
          r1 = r3;
        }
      }
      r14[4] = r17;
      if (!(r1)) {
        H.close(r16, false);
      }
      r14 = make34105(r14);
      r16 = [];
      r16[0] = r21;
      r16[1] = r20;
      r16[2] = r19;
      r16[3] = r18;
      r16[4] = r17;
      r14.__closure = r16;
      r0 = 14125071874129.0;
      r14.__workletHash = r0;
      r14.__initData = r12;
      r12 = [];
      r12[0] = r11;
      r12[1] = r10;
      r12[2] = r9;
      r12[3] = r8;
      r12 = Reflect.apply(r15, r2, [r14, r12]);
      r7 = r7[4];
      r7 = Reflect.apply(r13, r2, [r7]);
      r7 = r7.useFrameCallback;
      r12 = Reflect.apply(r7, r2, [r12, r4]);
      r5[4] = r12;
      r7 = r6.useEffect;
      r6 = [];
      r6[0] = r12;
      r6[1] = r11;
      r6[2] = r10;
      r6[3] = r9;
      r6[4] = r8;
      r5 = make27165(r5);
      r5 = Reflect.apply(r7, r2, [r5, r6]);
      return r2;
    }, env);
  }

  // F27165
  function make27165(env) {
    return H.capture(function fn27165() {
      const scope = H.scope(env);
      scope[0] = null;
      scope[1] = null;
      scope[2] = null;
      scope[3] = null;
      scope[4] = 0;
      scope[5] = 0;
      scope[6] = 0;
      scope[7] = true;
      scope[8] = null;
      scope[9] = make34106(scope);
      scope[10] = make34107(scope);
      const get_p = env.p;
      scope[11] = make34108(get_p);
      scope[12] = make34109(scope);
      const fn_stop = make34110(scope);
      scope[13] = fn_stop;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const get_registerActionTraceDriver = value4.registerActionTraceDriver;
      const value5 = {start: null, stop: null, flush: null};
      value5.start = make34111(scope);
      value5.stop = fn_stop;
      const scope2 = H.scope(scope);
      scope2[0] = void 0;
      const value6 = get_p[2];
      const get_default = value6.default;
      const value7 = make37434(scope2);
      const value8 = get_default(value7);
      scope2[0] = value8;
      value5.flush = make37435(scope2);
      return get_registerActionTraceDriver(value5);
    }, env);
  }

  // F34105 · useActionTraceObserverTs1
  function make34105(env) {
    return H.capture(function useActionTraceObserverTs1(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = env;
      r2 = r4[0];
      r2 = r2.value;
      if (!(r2)) {
        r1 = void 0;
        return r1;
      }
      r2 = r4[1];
      r3 = r2.value;
      if (!(r3)) {
        r1 = true;
        r2.value = r1;
      }
      r2 = arg1;
      r6 = r2.timeSincePreviousFrame;
      r1 = null;
      if (!(r6 === r1)) {
        r2 = r4[2];
        if (!(r6 < r2)) {
          r3 = r4[3];
          r2 = r3.value;
          r5 = r2.length;
          r0 = 2000;
          if (!(!(r5 >= r0))) {
            r5 = r2.shift;
            r5 = Reflect.apply(r5, r2, []);
            r5 = r4[4];
            r4 = r5.value;
            r0 = 1;
            r4 = r4 + r0;
            r5.value = r4;
          }
          r5 = r2.push;
          r4 = {at: null, ms: null};
          r7 = globalThis;
          r8 = H.globalValue("Date");
          r7 = r8.now;
          r7 = Reflect.apply(r7, r8, []);
          r7 = r7 - r6;
          r4.at = r7;
          r4.ms = r6;
          r4 = Reflect.apply(r5, r2, [r4]);
          r3.value = r2;
          r1 = void 0;
          return r1;
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F34106 · receive
  function make34106(env) {
    return H.capture(function receive(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = env;
              r7 = arg1;
              r6 = arg5;
              r0 = r3[6];
              if (!(r7 === r0)) { block = 201; continue; }
              r0 = arg2;
              r8 = r0;
              r5 = H.begin(r8);
              r4 = env.p.p;
              r0 = void 0;
              r1 = "ui:gap";
            case 40:
              handler = -1;
              r9 = r8;
              step = H.next(r5); if (step) { r9 = step.value; } else { r5 = r9 = void 0; };
              r10 = r5;
              if (r10 === r0) { block = 118; continue; }
              handler = 111;
              r11 = r4[0];
              r10 = r4[1];
              r10 = r10[5];
              r10 = Reflect.apply(r11, r0, [r10]);
              r11 = r10.actionTraceUi;
              r18 = r9.at;
              r14 = r9.ms;
              r20 = void 0;
              r19 = r7;
              r17 = r1;
              r16 = 0;
              r15 = 0;
              r13 = void 0;
              r12 = r6;
              r9 = Reflect.apply(r11, r20, [r19, r18, r17, r16, r15, r14, r13, r12]);
              block = 40; continue;
            case 111:
              handler = -1;
              r1 = caught;
              H.close(r5, true);
              throw r1;
            case 118:
              handler = -1;
              r1 = arg4;
              r5 = r4[0];
              r4 = r4[1];
              r4 = r4[5];
              r4 = Reflect.apply(r5, r0, [r4]);
              r5 = r4.actionTraceUi;
              r4 = 0;
              if (!r1) { block = 152; continue; }
              r4 = 1;
            case 152:
              handler = -1;
              r15 = arg3;
              r17 = "observer:ui";
              r20 = void 0;
              r19 = r7;
              r18 = r6;
              r16 = r4;
              r1 = Reflect.apply(r5, r20, [r19, r18, r17, r16, r15]);
              r2 = r3[8];
              r1 = null;
              r3[8] = r1;
              if (r2 == r1) { block = 199; continue; }
              r1 = r2.resolve;
              r1 = Reflect.apply(r1, r2, []);
            case 199:
              handler = -1;
              return r0;
            case 201:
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

  // F34107 · _flush
  function make34107(env) {
    return H.capture(function _flush() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      r4 = env;
      r5 = r4[6];
      if (!(r5)) {
        r5 = globalThis;
        r6 = H.globalValue("Promise");
        r5 = r6.resolve;
        r5 = Reflect.apply(r5, r6, []);
        return r5;
      }
      r5 = r4[8];
      if (!(r5)) {
        r8 = H.scope(env);
        r6 = globalThis;
        r9 = H.globalValue("Promise");
        r7 = void 0;
        r19 = make37430(r8);
        r20 = r7;
        r6 = Reflect.construct(r9, [r19]);
        r6 = H.isObject(r6) ? r6 : r7;
        r7 = {resolve: null, promise: null};
        r8 = r8[0];
        r7.resolve = r8;
        r7.promise = r6;
        r4[8] = r7;
        r7 = env.p.p;
        r11 = r7[0];
        r10 = r7[1];
        r8 = r10[4];
        r2 = void 0;
        r8 = Reflect.apply(r11, r2, [r8]);
        r8 = r8.runOnUI;
        r7 = r7[9];
        r9 = [];
        r9[0] = r7;
        r7 = env.p;
        r12 = r7[0];
        r9[1] = r12;
        r12 = r7[1];
        r9[2] = r12;
        r10 = r10[4];
        r10 = Reflect.apply(r11, r2, [r10]);
        r10 = r10.runOnJS;
        r9[3] = r10;
        r10 = r4[9];
        r9[4] = r10;
        r10 = r7[2];
        r9[5] = r10;
        r7 = r7[3];
        r9[6] = r7;
        r7 = H.scope(null);
        r7[0] = r2;
        r7[1] = r2;
        r7[2] = r2;
        r7[3] = r2;
        r7[4] = r2;
        r7[5] = r2;
        r17 = r9;
        r10 = H.begin(r17);
        r9 = r17;
        step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
        r9 = r10;
        r1 = r9 === r2;
        r9 = void 0;
        if (!(r1)) {
          r9 = r11;
        }
        r16 = void 0;
        if (!(r1)) {
          r11 = r17;
          step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
          r12 = r10;
          r3 = r12 === r2;
          r16 = void 0;
          r1 = r3;
          if (!(r3)) {
            r16 = r11;
            r1 = r3;
          }
        }
        r7[0] = r16;
        r15 = void 0;
        if (!(r1)) {
          r11 = r17;
          step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
          r12 = r10;
          r3 = r12 === r2;
          r15 = void 0;
          r1 = r3;
          if (!(r3)) {
            r15 = r11;
            r1 = r3;
          }
        }
        r7[1] = r15;
        r14 = void 0;
        if (!(r1)) {
          r11 = r17;
          step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
          r12 = r10;
          r3 = r12 === r2;
          r14 = void 0;
          r1 = r3;
          if (!(r3)) {
            r14 = r11;
            r1 = r3;
          }
        }
        r7[2] = r14;
        r13 = void 0;
        if (!(r1)) {
          r11 = r17;
          step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
          r12 = r10;
          r3 = r12 === r2;
          r13 = void 0;
          r1 = r3;
          if (!(r3)) {
            r13 = r11;
            r1 = r3;
          }
        }
        r7[3] = r13;
        r12 = void 0;
        if (!(r1)) {
          r11 = r17;
          step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
          r18 = r10;
          r3 = r18 === r2;
          r12 = void 0;
          r1 = r3;
          if (!(r3)) {
            r12 = r11;
            r1 = r3;
          }
        }
        r7[4] = r12;
        r11 = void 0;
        if (!(r1)) {
          step = H.next(r10); if (step) { r17 = step.value; } else { r10 = r17 = void 0; };
          r18 = r10;
          r3 = r18 === r2;
          r11 = void 0;
          r1 = r3;
          if (!(r3)) {
            r11 = r17;
            r1 = r3;
          }
        }
        r7[5] = r11;
        if (!(r1)) {
          H.close(r10, false);
        }
        r7 = make38565(r7);
        r10 = [];
        r10[0] = r16;
        r10[1] = r15;
        r10[2] = r14;
        r10[3] = r13;
        r10[4] = r12;
        r10[5] = r11;
        r7.__closure = r10;
        r0 = 16471890898847.0;
        r7.__workletHash = r0;
        r7.__initData = r9;
        r8 = Reflect.apply(r8, r2, [r7]);
        r7 = r4[6];
        r7 = Reflect.apply(r8, r2, [r7]);
        return r6;
      }
      r6 = r5.promise;
      r5 = r6.then;
      r4 = make37429(r4);
      r4 = Reflect.apply(r5, r6, [r4]);
      return r4;
    }, env);
  }

  // F34108 · sample
  function make34108(env) {
    return H.capture(function sample() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r3 = env;
      r4 = r3[0];
      r3 = r3[1];
      r5 = r3[5];
      r2 = void 0;
      r5 = Reflect.apply(r4, r2, [r5]);
      r7 = r5.traceMark;
      r5 = r3[6];
      r5 = Reflect.apply(r4, r2, [r5]);
      r5 = r5.requestsInFlight;
      r6 = Reflect.apply(r5, r2, []);
      r5 = r3[7];
      r5 = Reflect.apply(r4, r2, [r5]);
      r5 = r5.frozenActionCount;
      r5 = Reflect.apply(r5, r2, []);
      r8 = r3[8];
      r8 = Reflect.apply(r4, r2, [r8]);
      r8 = r8.currentNetworkStress;
      r11 = Reflect.apply(r8, r2, []);
      r8 = r3[7];
      r8 = Reflect.apply(r4, r2, [r8]);
      r8 = r8.isStreamFrozen;
      r8 = Reflect.apply(r8, r2, []);
      r0 = 0;
      if (r8) {
        r0 = 1;
      }
      r3 = r3[9];
      r3 = Reflect.apply(r4, r2, [r3]);
      r3 = r3.idleQueueSize;
      r12 = Reflect.apply(r3, r2, []);
      r3 = globalThis;
      r3 = H.globalValue("HermesInternal");
      r9 = r3.concat;
      r13 = " idle=";
      r15 = " frozen=";
      r17 = "network=";
      r16 = r11;
      r14 = r0;
      r13 = Reflect.apply(r9, r17, [r16, r15, r14, r13, r12]);
      r16 = "sample:load";
      r17 = void 0;
      r15 = r6;
      r14 = r5;
      r3 = Reflect.apply(r7, r17, [r16, r15, r14, r13]);
      return r3;
    }, env);
  }

  // F34109 · tick
  function make34109(env) {
    return H.capture(function tick() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r5 = env;
      r4 = r5[6];
      r1 = void 0;
      if (!(r4)) {
        return r1;
      }
      r7 = env.p.p;
      r6 = r7[0];
      r4 = r7[1];
      r8 = r4[5];
      r8 = Reflect.apply(r6, r1, [r8]);
      r8 = r8.actionTraceNow;
      r8 = Reflect.apply(r8, r1, []);
      r2 = r5[7];
      if (r2) {
        r9 = r5[4];
        r9 = r8 - r9;
        r2 = r7[5];
        r3 = r7[6];
        r0 = r2 + r3;
        if (!(!(r9 >= r0))) {
          r9 = r4[5];
          r9 = Reflect.apply(r6, r1, [r9]);
          r10 = r9.actionTraceLate;
          r9 = r5[4];
          r9 = Reflect.apply(r10, r1, [r9, r8, r2]);
        }
      }
      r5[4] = r8;
      r9 = r5[5];
      r9 = r8 - r9;
      r0 = 1000;
      if (!(!(r9 >= r0))) {
        r5[5] = r8;
        r8 = r5[11];
        r8 = Reflect.apply(r8, r1, []);
        r8 = r4[5];
        r8 = Reflect.apply(r6, r1, [r8]);
        r8 = r8.flushActionTraceBatches;
        r8 = Reflect.apply(r8, r1, []);
        r8 = r5[10];
        r8 = Reflect.apply(r8, r1, []);
        r4 = r4[10];
        r4 = Reflect.apply(r6, r1, [r4]);
        r4 = r4.flushNativeActionTrace;
        r4 = Reflect.apply(r4, r1, []);
      }
      r4 = globalThis;
      r6 = H.globalValue("setTimeout");
      r4 = r5[12];
      r2 = r7[5];
      r4 = Reflect.apply(r6, r1, [r4, r2]);
      r5[0] = r4;
      return r1;
    }, env);
  }

  // F34110 · stop
  function make34110(env) {
    return H.capture(function stop() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r4 = r3[6];
      if (r4) {
        r4 = env.p.p;
        r5 = r4[0];
        r4 = r4[1];
        r4 = r4[10];
        r1 = void 0;
        r4 = Reflect.apply(r5, r1, [r4]);
        r5 = r4.flushNativeActionTrace;
        r4 = r3[6];
        r2 = true;
        r4 = Reflect.apply(r5, r1, [r2, r4]);
      }
      r0 = 0;
      r3[6] = r0;
      r4 = r3[0];
      r2 = null;
      if (!(r4 === r2)) {
        r4 = globalThis;
        r5 = H.globalValue("clearTimeout");
        r4 = r3[0];
        r1 = void 0;
        r4 = Reflect.apply(r5, r1, [r4]);
      }
      r3[0] = r2;
      r5 = r3[1];
      if (!(r5 == r2)) {
        r4 = r5.remove;
        r4 = Reflect.apply(r4, r5, []);
      }
      r5 = r3[2];
      if (!(r5 == r2)) {
        r4 = r5.remove;
        r4 = Reflect.apply(r4, r5, []);
      }
      r5 = r3[3];
      if (!(r5 == r2)) {
        r4 = r5.remove;
        r4 = Reflect.apply(r4, r5, []);
      }
      r3[1] = r2;
      r3[2] = r2;
      r3[3] = r2;
      r4 = env.p;
      r6 = r4[4];
      r5 = r6.setActive;
      r1 = false;
      r5 = Reflect.apply(r5, r6, [r1]);
      r4 = r4[0];
      r4.value = r0;
      r5 = r3[8];
      if (!(r5 == r2)) {
        r4 = r5.resolve;
        r4 = Reflect.apply(r4, r5, []);
      }
      r3[8] = r2;
      r2 = void 0;
      return r2;
    }, env);
  }

  // F34111 · start
  function make34111(env) {
    return H.capture(function start() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r5 = env;
      r4 = r5[13];
      r2 = void 0;
      r1 = Reflect.apply(r4, r2, []);
      r4 = env.p.p;
      r8 = r4[0];
      r7 = r4[1];
      r6 = r7[5];
      r6 = Reflect.apply(r8, r2, [r6]);
      r6 = r6.actionTraceStartedAt;
      r6 = Reflect.apply(r6, r2, []);
      r5[6] = r6;
      r6 = r7[5];
      r6 = Reflect.apply(r8, r2, [r6]);
      r6 = r6.actionTraceNow;
      r6 = Reflect.apply(r6, r2, []);
      r5[4] = r6;
      r5[5] = r6;
      r6 = r4[4];
      r9 = r6.AppState;
      r10 = r9.currentState;
      r9 = "active";
      r1 = r10 === r9;
      if (!(r1)) {
        r9 = r6.AppState;
        r9 = r9.currentState;
        r3 = null;
        r1 = r9 == r3;
      }
      r5[7] = r1;
      r9 = env.p;
      r11 = r9[1];
      r10 = [];
      r11.value = r10;
      r10 = r9[2];
      r0 = 0;
      r10.value = r0;
      r10 = r9[3];
      r1 = false;
      r10.value = r1;
      r11 = r9[0];
      r10 = r5[6];
      r11.value = r10;
      r10 = r9[4];
      r9 = r10.setActive;
      r1 = r5[7];
      r9 = Reflect.apply(r9, r10, [r1]);
      r9 = r7[10];
      r9 = Reflect.apply(r8, r2, [r9]);
      r10 = r9.startNativeActionTrace;
      r9 = r7[5];
      r9 = Reflect.apply(r8, r2, [r9]);
      r11 = r9.actionTraceTargetEnabled;
      r9 = "center";
      r9 = Reflect.apply(r11, r2, [r9]);
      r9 = Reflect.apply(r10, r2, [r9]);
      r9 = r7[10];
      r9 = Reflect.apply(r8, r2, [r9]);
      r9 = r9.pauseNativeActionTrace;
      r1 = r5[7];
      r1 = !r1;
      r9 = Reflect.apply(r9, r2, [r1]);
      r7 = r7[5];
      r7 = Reflect.apply(r8, r2, [r7]);
      r8 = r7.traceMark;
      r1 = r4[5];
      r3 = r4[7];
      r7 = "observer:start";
      r7 = Reflect.apply(r8, r2, [r7, r1, r3]);
      r7 = r5[11];
      r7 = Reflect.apply(r7, r2, []);
      r10 = r6.AppState;
      r9 = r10.addEventListener;
      r8 = "change";
      r7 = make37431(r5);
      r7 = Reflect.apply(r9, r10, [r8, r7]);
      r5[1] = r7;
      r10 = r6.Keyboard;
      r9 = r10.addListener;
      r8 = "keyboardDidShow";
      r7 = make37432(r4);
      r7 = Reflect.apply(r9, r10, [r8, r7]);
      r5[2] = r7;
      r8 = r6.Keyboard;
      r7 = r8.addListener;
      r6 = "keyboardDidHide";
      r4 = make37433(r4);
      r4 = Reflect.apply(r7, r8, [r6, r4]);
      r5[3] = r4;
      r4 = globalThis;
      r6 = H.globalValue("setTimeout");
      r4 = r5[12];
      r4 = Reflect.apply(r6, r2, [r4, r1]);
      r5[0] = r4;
      return r2;
    }, env);
  }

  // F37429
  function make37429(env) {
    return H.capture(function fn37429() {
      const value = env[10];
      return value();
    }, env);
  }

  // F37430
  function make37430(env) {
    return H.capture(function fn37430(arg1) {
      env[0] = arg1;
      return void 0;
    }, env);
  }

  // F37431
  function make37431(env) {
    return H.capture(function fn37431(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r6 = env;
      r10 = arg1;
      r5 = "active";
      r3 = r10 === r5;
      r6[7] = r3;
      r5 = env.p.p;
      r7 = r5[0];
      r5 = r5[1];
      r8 = r5[5];
      r3 = void 0;
      r8 = Reflect.apply(r7, r3, [r8]);
      r8 = r8.actionTraceNow;
      r8 = Reflect.apply(r8, r3, []);
      r6[4] = r8;
      r8 = r5[5];
      r8 = Reflect.apply(r7, r3, [r8]);
      r9 = r8.traceMark;
      r4 = r6[7];
      r0 = 0;
      if (r4) {
        r0 = 1;
      }
      r14 = "app:state";
      r15 = void 0;
      r13 = r0;
      r12 = 0;
      r11 = r10;
      r8 = Reflect.apply(r9, r15, [r14, r13, r12, r11]);
      r8 = env.p;
      r9 = r8[4];
      r8 = r9.setActive;
      r4 = r6[7];
      r8 = Reflect.apply(r8, r9, [r4]);
      r5 = r5[10];
      r5 = Reflect.apply(r7, r3, [r5]);
      r5 = r5.pauseNativeActionTrace;
      r4 = r6[7];
      r4 = !r4;
      r5 = Reflect.apply(r5, r3, [r4]);
      return r3;
    }, env);
  }

  // F37432
  function make37432(env) {
    return H.capture(function fn37432(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const get_traceMark = value4.traceMark;
      const global_Math = H.globalValue("Math");
      const get_round = global_Math.round;
      const get_endCoordinates = arg1.endCoordinates;
      const get_height = get_endCoordinates.height;
      const value5 = Reflect.apply(get_round, global_Math, [get_height]);
      return get_traceMark("keyboard:shown", value5);
    }, env);
  }

  // F37433
  function make37433(env) {
    return H.capture(function fn37433() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const get_traceMark = value4.traceMark;
      return get_traceMark("keyboard:hidden");
    }, env);
  }

  // F37434
  function make37434(env) {
    return H.capture(function fn37434(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      return H.generator(make38566(scope));
    }, env);
  }

  // F37435 · flush
  function make37435(env) {
    return H.capture(function flush(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F38565 · useActionTraceObserverTs2
  function make38565(env) {
    return H.capture(function useActionTraceObserverTs2(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r1 = env;
      r6 = arg1;
      r2 = r1[0];
      r2 = r2.value;
      if (!(!(r6 === r2))) {
        r3 = r1[1];
        r11 = r3.value;
        r2 = [];
        r3.value = r2;
        r3 = r1[2];
        r2 = r1[3];
        r0 = void 0;
        r4 = Reflect.apply(r3, r0, [r2]);
        r2 = r1[4];
        r10 = r2.value;
        r1 = r1[5];
        r9 = r1.value;
        r1 = globalThis;
        r7 = H.globalValue("Date");
        r1 = r7.now;
        r8 = Reflect.apply(r1, r7, []);
        r13 = void 0;
        r12 = r6;
        r1 = Reflect.apply(r4, r13, [r12, r11, r10, r9, r8]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F38566 · ?anon_0_
  function make38566(env) {
    return H.capture(function fn38566(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[1];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 320; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 283; continue; }
              handler = 272;
              r2 = r4;
              r1[1] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 272;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 272;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 114:
              handler = 272;
              r5 = 1;
              if (r3 === r5) { block = 263; continue; }
              if (r3 === r4) { block = 244; continue; }
              r11 = env.p;
              r13 = r1[0];
              r7 = globalThis;
              r9 = H.globalValue("Promise");
              r8 = r9.all;
              r10 = r11.p;
              r7 = r10[10];
              r12 = void 0;
              r14 = Reflect.apply(r7, r12, []);
              r7 = [];
              r7[0] = r14;
              r11 = r11.p.p.p;
              r14 = r11[0];
              r11 = r11[1];
              r11 = r11[10];
              r11 = Reflect.apply(r14, r12, [r11]);
              r11 = r11.flushNativeActionTrace;
              r10 = r10[6];
              r10 = Reflect.apply(r11, r12, [r13, r10]);
              r7[1] = r10;
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r5;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 244:
              handler = 272;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 263:
              handler = 272;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 272:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 283:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 318; continue; }
              if (r3 === r4) { block = 306; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 306:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 318:
              handler = -1;
              throw r0;
            case 320:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
              r16 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r16);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2404(void 0);
};
