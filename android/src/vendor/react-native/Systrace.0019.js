// Metro 19 · Systrace
module.exports = function(H) {
  // F20
  function make20(env) {
    return H.capture(function module19(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = global;
      const fn_isEnabled = make3201(scope);
      scope[3] = fn_isEnabled;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.beginAsyncEvent = make3206(scope);
      exports.beginEvent = make3203(scope);
      exports.counterEvent = make3208(scope);
      exports.endAsyncEvent = make3207(scope);
      exports.endEvent = make3204(scope);
      exports.isEnabled = fn_isEnabled;
      exports.setEnabled = make3202(void 0);
      exports.trace = make3205(scope);
      scope[1] = 8192;
      scope[2] = 0;
      return void 0;
    }, env);
  }

  // F3201 · isEnabled
  function make3201(env) {
    return H.capture(function isEnabled() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = env;
      r3 = r4[0];
      r1 = r3.nativeTraceIsTracing;
      if (!(r1)) {
        r1 = globalThis;
        r2 = H.globalValue("Boolean");
        r1 = r3.__RCTProfileIsProfiling;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      } else {
        r2 = r3.nativeTraceIsTracing;
        r0 = r4[1];
        r1 = Reflect.apply(r2, r3, [r0]);
      }
      return r1;
    }, env);
  }

  // F3202 · setEnabled
  function make3202(env) {
    return H.capture(function setEnabled(arg1) {
      return void 0;
    }, env);
  }

  // F3203 · beginEvent
  function make3203(env) {
    return H.capture(function beginEvent(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = env;
      r4 = r5[0];
      r1 = r4.nativeTraceIsTracing;
      if (!(r1)) {
        r1 = globalThis;
        r2 = H.globalValue("Boolean");
        r1 = r4.__RCTProfileIsProfiling;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      } else {
        r2 = r4.nativeTraceIsTracing;
        r0 = r5[1];
        r1 = Reflect.apply(r2, r4, [r0]);
      }
      if (r1) {
        r1 = arg1;
        r3 = r1;
        if (!(!(typeof r3 === "function"))) {
          r0 = void 0;
          r3 = Reflect.apply(r1, r0, []);
        }
        r2 = arg2;
        r1 = r4.nativeTraceBeginSection;
        r0 = r5[1];
        r1 = Reflect.apply(r1, r4, [r0, r3, r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F3204 · endEvent
  function make3204(env) {
    return H.capture(function endEvent(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = env;
      r3 = r4[0];
      r1 = r3.nativeTraceIsTracing;
      if (!(r1)) {
        r1 = globalThis;
        r2 = H.globalValue("Boolean");
        r1 = r3.__RCTProfileIsProfiling;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      } else {
        r2 = r3.nativeTraceIsTracing;
        r0 = r4[1];
        r1 = Reflect.apply(r2, r3, [r0]);
      }
      if (r1) {
        r2 = arg1;
        r1 = r3.nativeTraceEndSection;
        r0 = r4[1];
        r1 = Reflect.apply(r1, r3, [r0, r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F3205 · trace
  function make3205(env) {
    return H.capture(function trace(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r1 = arg2;
              r3 = r2[3];
              r0 = void 0;
              r3 = Reflect.apply(r3, r0, []);
              if (r3) { block = 25; continue; }
              r3 = Reflect.apply(r1, r0, []);
              return r3;
            case 25:
              handler = -1;
              r3 = arg1;
              r6 = r3;
              if (!(typeof r6 === "function")) { block = 43; continue; }
              r6 = Reflect.apply(r3, r0, []);
            case 43:
              handler = -1;
              r5 = arg3;
              r3 = r2[0];
              r4 = r3.nativeTraceBeginSection;
              r2 = r2[1];
              r4 = Reflect.apply(r4, r3, [r2, r6, r5]);
              handler = 84;
              r0 = Reflect.apply(r1, r0, []);
              handler = -1;
              r1 = r3.nativeTraceEndSection;
              r1 = Reflect.apply(r1, r3, [r2]);
              return r0;
            case 84:
              handler = -1;
              r0 = caught;
              r1 = r3.nativeTraceEndSection;
              r1 = Reflect.apply(r1, r3, [r2]);
              throw r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F3206 · beginAsyncEvent
  function make3206(env) {
    return H.capture(function beginAsyncEvent(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r7 = env;
      r2 = r7[2];
      r6 = r7[0];
      r3 = r6.nativeTraceIsTracing;
      if (!(r3)) {
        r3 = globalThis;
        r4 = H.globalValue("Boolean");
        r3 = r6.__RCTProfileIsProfiling;
        r1 = void 0;
        r3 = Reflect.apply(r4, r1, [r3]);
      } else {
        r4 = r6.nativeTraceIsTracing;
        r1 = r7[1];
        r3 = Reflect.apply(r4, r6, [r1]);
      }
      if (r3) {
        r3 = arg1;
        r1 = r7[2];
        r0 = H.inc(r1);
        r7[2] = r0;
        r5 = r3;
        if (!(!(typeof r5 === "function"))) {
          r1 = void 0;
          r5 = Reflect.apply(r3, r1, []);
        }
        r8 = arg2;
        r3 = r6.nativeTraceBeginAsyncSection;
        r11 = r7[1];
        r12 = r6;
        r10 = r5;
        r9 = r2;
        r3 = Reflect.apply(r3, r12, [r11, r10, r9, r8]);
      }
      return r2;
    }, env);
  }

  // F3207 · endAsyncEvent
  function make3207(env) {
    return H.capture(function endAsyncEvent(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r6 = env;
      r5 = r6[0];
      r1 = r5.nativeTraceIsTracing;
      if (!(r1)) {
        r1 = globalThis;
        r2 = H.globalValue("Boolean");
        r1 = r5.__RCTProfileIsProfiling;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      } else {
        r2 = r5.nativeTraceIsTracing;
        r0 = r6[1];
        r1 = Reflect.apply(r2, r5, [r0]);
      }
      if (r1) {
        r1 = arg1;
        r4 = r1;
        if (!(!(typeof r4 === "function"))) {
          r0 = void 0;
          r4 = Reflect.apply(r1, r0, []);
        }
        r8 = arg2;
        r7 = arg3;
        r1 = r5.nativeTraceEndAsyncSection;
        r10 = r6[1];
        r11 = r5;
        r9 = r4;
        r1 = Reflect.apply(r1, r11, [r10, r9, r8, r7]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F3208 · counterEvent
  function make3208(env) {
    return H.capture(function counterEvent(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = env;
      r4 = r5[0];
      r1 = r4.nativeTraceIsTracing;
      if (!(r1)) {
        r1 = globalThis;
        r2 = H.globalValue("Boolean");
        r1 = r4.__RCTProfileIsProfiling;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      } else {
        r2 = r4.nativeTraceIsTracing;
        r0 = r5[1];
        r1 = Reflect.apply(r2, r4, [r0]);
      }
      if (r1) {
        r1 = arg1;
        r3 = r1;
        if (!(!(typeof r3 === "function"))) {
          r0 = void 0;
          r3 = Reflect.apply(r1, r0, []);
        }
        r1 = r4.nativeTraceCounter;
        if (r1) {
          r2 = arg2;
          r1 = r4.nativeTraceCounter;
          r0 = r5[1];
          r1 = Reflect.apply(r1, r4, [r0, r3, r2]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make20(void 0);
};
