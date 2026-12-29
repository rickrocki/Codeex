// Metro 882 · areDependenciesEqual
module.exports = function(H) {
  // F883
  function make883(env) {
    return H.capture(function module882(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = H.scope(env);
      r5 = exports;
      r1 = make7367(r2);
      r4 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = "__esModule";
      r3 = {value: true};
      r3 = Reflect.apply(r7, r8, [r5, r6, r3]);
      r5.areDependenciesEqual = r1;
      r3 = make7366(r2);
      r5.areWorkletHandlersEqual = r3;
      r0 = void 0;
      r3 = make7365(r0);
      r5.ensureWorkletHandlers = r3;
      r3 = H.globalValue("Object");
      r3 = r3.is;
      if (!(typeof r3 === "function")) {
        r3 = make7368(r0);
      } else {
        r4 = H.globalValue("Object");
        r3 = r4.is;
      }
      r2[0] = r3;
      r2[1] = r1;
      return r0;
    }, env);
  }

  // F7365 · ensureWorkletHandlers
  function make7365(env) {
    return H.capture(function ensureWorkletHandlers(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = H.scope(env);
      r2 = arg2;
      r3[0] = r2;
      r2 = globalThis;
      r6 = H.globalValue("Object");
      r5 = r6.entries;
      r4 = arg1;
      r6 = Reflect.apply(r5, r6, [r4]);
      r5 = r6.reduce;
      r4 = [];
      r3 = make20941(r3);
      r6 = Reflect.apply(r5, r6, [r3, r4]);
      r3 = r6.length;
      r0 = 0;
      if (!(r3 > r0)) {
        r1 = void 0;
        return r1;
      }
      r4 = H.globalValue("Error");
      r5 = r6.join;
      r3 = ", ";
      r6 = Reflect.apply(r5, r6, [r3]);
      r2 = H.globalValue("HermesInternal");
      r5 = r2.concat;
      r3 = "\" are not worklets.";
      r2 = "[Reanimated] Passed handlers that are not worklets. Only worklet functions are allowed. Handlers \"";
      r8 = Reflect.apply(r5, r2, [r6, r3]);
      r3 = void 0;
      r9 = r3;
      r2 = Reflect.construct(r4, [r8]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  // F7366 · areWorkletHandlersEqual
  function make7366(env) {
    return H.capture(function areWorkletHandlersEqual(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = H.scope(env);
            r6 = arg1;
            r1[0] = r6;
            r5 = arg2;
            r1[1] = r5;
            if (!r6) { block = 23; continue; }
            if (r5) { block = 27; continue; }
          case 23:
            r0 = false;
            return r0;
          case 27:
            r2 = globalThis;
            r4 = H.globalValue("Object");
            r3 = r4.keys;
            r3 = Reflect.apply(r3, r4, [r6]);
            r4 = H.globalValue("Object");
            r2 = r4.keys;
            r2 = Reflect.apply(r2, r4, [r5]);
            r4 = r3.length;
            r2 = r2.length;
            if (!(r4 === r2)) { block = 93; continue; }
            r2 = r3.every;
            r1 = make20942(r1);
            r1 = Reflect.apply(r2, r3, [r1]);
            return r1;
          case 93:
            r0 = false;
            return r0;
        }
      }
    }, env);
  }

  // F7367 · areDependenciesEqual
  function make7367(env) {
    return H.capture(function areDependenciesEqual(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = H.scope(env);
      r3 = arg1;
      r2 = arg2;
      r1[0] = r2;
      if (r3) {
        if (r2) {
          r4 = r3.length;
          r2 = r2.length;
          if (!(!(r4 === r2))) {
            r2 = r3.every;
            r1 = make20943(r1);
            r1 = Reflect.apply(r2, r3, [r1]);
            return r1;
          }
        }
      }
      r0 = false;
      return r0;
    }, env);
  }

  // F7368
  function make7368(env) {
    return H.capture(function fn7368(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r9 = arg1;
      r8 = arg2;
      r4 = r9 === r8;
      if (r4) {
        r0 = 0;
        r2 = r9 !== r0;
        if (!(r2)) {
          r0 = 1;
          r1 = r0 / r9;
          r0 = r0 / r8;
          r2 = r1 === r0;
        }
        r4 = r2;
      }
      if (!(r4)) {
        r6 = globalThis;
        r7 = H.globalValue("Number");
        r5 = r7.isNaN;
        r5 = Reflect.apply(r5, r7, [r9]);
        if (r5) {
          r7 = H.globalValue("Number");
          r6 = r7.isNaN;
          r5 = Reflect.apply(r6, r7, [r8]);
        }
        r4 = r5;
      }
      return r4;
    }, env);
  }

  // F20941
  function make20941(env) {
    return H.capture(function fn20941(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, step;
      r4 = arg2;
      r3 = H.begin(r4);
      r5 = r4;
      step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
      r5 = r3;
      r1 = void 0;
      r0 = r5 === r1;
      r5 = void 0;
      if (!(r0)) {
        r5 = r6;
      }
      r6 = void 0;
      if (!(r0)) {
        step = H.next(r3); if (step) { r4 = step.value; } else { r3 = r4 = void 0; };
        r7 = r3;
        r2 = r7 === r1;
        r6 = void 0;
        r0 = r2;
        if (!(r2)) {
          r6 = r4;
          r0 = r2;
        }
      }
      if (!(r0)) {
        H.close(r3, false);
      }
      r4 = env;
      r3 = arg1;
      r4 = r4[0];
      r4 = Reflect.apply(r4, r1, [r6]);
      if (!(r4)) {
        r4 = r3.push;
        r4 = Reflect.apply(r4, r3, [r5]);
      }
      return r3;
    }, env);
  }

  // F20942
  function make20942(env) {
    return H.capture(function fn20942(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r2 = arg1;
            r3 = r1[0];
            r7 = r3[r2];
            r1 = r1[1];
            r6 = r1[r2];
            if (!r7) { block = 28; continue; }
            if (r6) { block = 32; continue; }
          case 28:
            r0 = false;
            return r0;
          case 32:
            r4 = env.p;
            r1 = r4[0];
            r0 = void 0;
            r2 = Reflect.apply(r1, r0, [r7, r6]);
            r1 = true;
            if (r2) { block = 190; continue; }
            r3 = r7.__workletHash;
            r2 = r6.__workletHash;
            r2 = r3 === r2;
            if (!r2) { block = 187; continue; }
            r3 = r7.__closure;
            r3 = r3 === r0;
            if (!r3) { block = 93; continue; }
            r5 = r6.__closure;
            r3 = r5 === r0;
          case 93:
            if (r3) { block = 184; continue; }
            r5 = r4[1];
            r7 = r7.__closure;
            r6 = r6.__closure;
            if (typeof r5 === "function") { block = 128; continue; }
            r10 = "Trying to call a non-function";
            r5 = H.invalid(r10);
          case 128:
            r5 = H.scope(r4);
            r5[0] = r6;
            r4 = false;
            if (!r7) { block = 181; continue; }
            r4 = false;
            if (!r6) { block = 181; continue; }
            r8 = r7.length;
            r6 = r6.length;
            r4 = false;
            if (!(r8 === r6)) { block = 181; continue; }
            r6 = r7.every;
            r5 = make20943(r5);
            r4 = Reflect.apply(r6, r7, [r5]);
          case 181:
            r3 = r4;
          case 184:
            r2 = r3;
          case 187:
            r1 = r2;
          case 190:
            return r1;
        }
      }
    }, env);
  }

  // F20943
  function make20943(env) {
    return H.capture(function fn20943(arg1, arg2) {
      "use strict";
      const get_p = env.p;
      const value = get_p[0];
      const value2 = env[0];
      const value3 = value2[arg2];
      return value(arg1, value3);
    }, env);
  }

  return make883(void 0);
};
