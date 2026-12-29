// Metro 1191 · createProgressThrottle
module.exports = function(H) {
  // F1192
  function make1192(env) {
    return H.capture(function module1191(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const fn_createProgressThrottle = make9005(scope);
      scope[1] = fn_createProgressThrottle;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DEFAULT_PROGRESS_INTERVAL_MS = void 0;
      exports.createProgressThrottle = fn_createProgressThrottle;
      exports.throttledProgress = make9006(scope);
      exports.DEFAULT_PROGRESS_INTERVAL_MS = 16;
      scope[0] = 16;
      return void 0;
    }, env);
  }

  // F9005 · createProgressThrottle
  function make9005(env) {
    return H.capture(function createProgressThrottle(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r5 = H.scope(null);
      r4 = arg1;
      r5[0] = r4;
      r4 = arguments[1];
      r1 = void 0;
      if (!(!(r4 === r1))) {
        r4 = {};
      }
      r5[1] = r1;
      r5[2] = r1;
      r5[3] = r1;
      r5[4] = r1;
      r5[5] = r1;
      r5[6] = r1;
      r5[7] = r1;
      r5[8] = r1;
      r6 = make21722(r5);
      r5[9] = r6;
      r6 = globalThis;
      r8 = H.globalValue("Math");
      r7 = r8.max;
      r6 = r4.intervalMs;
      r2 = null;
      if (!(!(r6 == r2))) {
        r9 = env;
        r6 = r9[0];
      }
      r0 = 0;
      r6 = Reflect.apply(r7, r8, [r0, r6]);
      r5[1] = r6;
      r6 = r4.now;
      if (!(!(r6 == r2))) {
        r6 = make21723(r1);
      }
      r5[2] = r6;
      r6 = r4.setTimer;
      if (!(!(r6 == r2))) {
        r6 = make21724(r1);
      }
      r5[3] = r6;
      r4 = r4.clearTimer;
      if (!(!(r4 == r2))) {
        r4 = make21725(r1);
      }
      r5[4] = r4;
      r5[5] = r2;
      r5[6] = r2;
      r5[7] = r0;
      r2 = false;
      r5[8] = r2;
      r4 = {push: null, flush: null, cancel: null, pending: null};
      r6 = make21726(r5);
      r4.push = r6;
      r6 = make21727(r5);
      r4.flush = r6;
      r6 = make21728(r5);
      r4.cancel = r6;
      r5 = make21729(r5);
      r4.pending = r5;
      return r4;
    }, env);
  }

  // F9006 · throttledProgress
  function make9006(env) {
    return H.capture(function throttledProgress(arg1, arg2) {
      const value = env[1];
      const value2 = value(arg1, arg2);
      const value3 = {push: null, flush: null, cancel: null};
      const get_push = value2.push;
      value3.push = get_push;
      const get_flush = value2.flush;
      value3.flush = get_flush;
      const get_cancel = value2.cancel;
      value3.cancel = get_cancel;
      return value3;
    }, env);
  }

  // F21722 · drain
  function make21722(env) {
    return H.capture(function drain() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = null;
              r1[6] = r0;
              r2 = r1[8];
              if (r2) { block = 84; continue; }
              r4 = r1[5];
              r1[5] = r0;
              if (r4 === r0) { block = 80; continue; }
              r2 = r1[2];
              r0 = void 0;
              r2 = Reflect.apply(r2, r0, []);
              r1[7] = r2;
              handler = 76;
              r2 = r1[0];
              r1 = [];
              r5 = 0;
              r7 = r1;
              r6 = r4;
              r3 = H.append(r7, r6, r5);
              r7 = r2;
              r6 = r1;
              r5 = void 0;
              r1 = Reflect.apply(r7, r5, r6);
              block = 78; continue;
            case 76:
              handler = -1;
              r1 = caught;
            case 78:
              handler = -1;
              return r0;
            case 80:
              handler = -1;
              r0 = void 0;
              return r0;
            case 84:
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

  // F21723
  function make21723(env) {
    return H.capture(function fn21723() {
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      return Reflect.apply(get_now, global_Date, []);
    }, env);
  }

  // F21724
  function make21724(env) {
    return H.capture(function fn21724(arg1, arg2) {
      const global_setTimeout = H.globalValue("setTimeout");
      return global_setTimeout(arg1, arg2);
    }, env);
  }

  // F21725
  function make21725(env) {
    return H.capture(function fn21725(arg1) {
      const global_clearTimeout = H.globalValue("clearTimeout");
      return global_clearTimeout(arg1);
    }, env);
  }

  // F21726 · push
  function make21726(env) {
    return H.capture(function push() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r4 = 0;
              r15 = 0;
              r3 = H.rest(arguments, r15);
              r0 = r1[8];
              if (r0) { block = 184; continue; }
              r0 = r1[6];
              r6 = null;
              if (!(r0 === r6)) { block = 57; continue; }
              r2 = r1[2];
              r0 = void 0;
              r7 = Reflect.apply(r2, r0, []);
              r5 = r1[7];
              r7 = r7 - r5;
              r5 = r1[1];
              if (r7 >= r5) { block = 138; continue; }
            case 57:
              handler = -1;
              r1[5] = r3;
              r5 = r1[6];
              if (!(r5 === r6)) { block = 134; continue; }
              r8 = r1[3];
              r7 = r1[9];
              r5 = globalThis;
              r10 = H.globalValue("Math");
              r9 = r10.max;
              r11 = r1[1];
              r6 = r1[2];
              r5 = void 0;
              r12 = Reflect.apply(r6, r5, []);
              r6 = r1[7];
              r6 = r12 - r6;
              r6 = r11 - r6;
              r6 = Reflect.apply(r9, r10, [r4, r6]);
              r6 = Reflect.apply(r8, r5, [r7, r6]);
              r1[6] = r6;
              return r5;
            case 134:
              handler = -1;
              r5 = void 0;
              return r5;
            case 138:
              handler = -1;
              r2 = Reflect.apply(r2, r0, []);
              r1[7] = r2;
              handler = 180;
              r2 = r1[0];
              r1 = [];
              r15 = r1;
              r14 = r3;
              r13 = 0;
              r3 = H.append(r15, r14, r13);
              r15 = r2;
              r14 = r1;
              r13 = void 0;
              r1 = Reflect.apply(r15, r13, r14);
              block = 182; continue;
            case 180:
              handler = -1;
              r1 = caught;
            case 182:
              handler = -1;
              return r0;
            case 184:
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

  // F21727 · flush
  function make21727(env) {
    return H.capture(function flush() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r0 = r2[8];
      if (!(r0)) {
        r4 = r2[6];
        r0 = null;
        if (!(r4 === r0)) {
          r3 = r2[4];
          r1 = void 0;
          r3 = Reflect.apply(r3, r1, [r4]);
          r2[6] = r0;
        }
        r2 = r2[9];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, []);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F21728 · cancel
  function make21728(env) {
    return H.capture(function cancel() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r0 = true;
      r2[8] = r0;
      r0 = null;
      r2[5] = r0;
      r4 = r2[6];
      if (!(r4 === r0)) {
        r3 = r2[4];
        r1 = void 0;
        r3 = Reflect.apply(r3, r1, [r4]);
        r2[6] = r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F21729 · pending
  function make21729(env) {
    return H.capture(function pending() {
      const value = env[5];
      return value !== null;
    }, env);
  }

  return make1192(void 0);
};
