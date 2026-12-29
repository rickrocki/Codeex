// Metro 344 · areInputsEqual
module.exports = function(H) {
  // F345
  function make345(env) {
    return H.capture(function module344(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4;
      r4 = H.scope(env);
      r1 = make5246(r4);
      r4[1] = r1;
      r1 = globalThis;
      r1 = H.globalValue("Number");
      r3 = r1.isNaN;
      if (!(r3)) {
        r0 = void 0;
        r3 = make5248(r0);
      }
      r2 = moduleRecord;
      r1 = make5247(r4);
      r4[0] = r3;
      r2.exports = r1;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F5246 · areInputsEqual
  function make5246(env) {
    return H.capture(function areInputsEqual(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = env;
            r9 = arg1;
            r8 = arg2;
            r11 = r9.length;
            r7 = r8.length;
            if (!(r11 === r7)) { block = 109; continue; }
            r7 = r9.length;
            r0 = 0;
            r3 = r0 < r7;
            r2 = 1;
            r4 = true;
            r5 = void 0;
            r6 = false;
            if (!r3) { block = 107; continue; }
          case 46:
            r12 = r9[r0];
            r11 = r8[r0];
            r1 = r0;
            r3 = true;
            if (r12 === r11) { block = 89; continue; }
            r7 = r10[0];
            r12 = Reflect.apply(r7, r5, [r12]);
            r3 = false;
            if (!r12) { block = 89; continue; }
            r7 = Reflect.apply(r7, r5, [r11]);
            r3 = false;
            if (!r7) { block = 89; continue; }
            r3 = true;
          case 89:
            if (r3) { block = 94; continue; }
            return r6;
          case 94:
            r0 = r1 + r2;
            r7 = r9.length;
            if (r0 < r7) { block = 46; continue; }
          case 107:
            return r4;
          case 109:
            r4 = false;
            return r4;
        }
      }
    }, env);
  }

  // F5247 · memoizeOne
  function make5247(env) {
    return H.capture(function memoizeOne(arg1, arg2) {
      "use strict";
      var r0, r1, r2;
      r2 = H.scope(null);
      r1 = arg1;
      r2[0] = r1;
      r1 = arg2;
      r2[1] = r1;
      r0 = void 0;
      if (!(!(r1 === r0))) {
        r1 = env;
        r1 = r1[1];
        r2[1] = r1;
      }
      r1 = make19766(r2);
      r0 = null;
      r2[2] = r0;
      r2 = make19767(r2);
      r1.clear = r2;
      return r1;
    }, env);
  }

  // F5248 · ponyfill
  function make5248(env) {
    return H.capture(function ponyfill(arg1) {
      "use strict";
      var r0, r1, r2;
      r2 = arg1;
      r0 = typeof r2 === "number";
      if (!(!(typeof r2 === "number"))) {
        r0 = r2 !== r2;
      }
      return r0;
    }, env);
  }

  // F19766 · memoized
  function make19766(env) {
    return H.capture(function memoized() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = void 0;
            r6 = void 0;
            r9 = [];
            r5 = r6;
            r5 = arguments.length;
            r0 = 0;
            r4 = r0 < r5;
            r1 = 1;
            if (!r4) { block = 48; continue; }
          case 26:
            r5 = arguments[r0];
            r9[r0] = r5;
            r0 = r0 + r1;
            r5 = r6;
            r5 = arguments.length;
            if (r0 < r5) { block = 26; continue; }
          case 48:
            r8 = this;
            r5 = env;
            r6 = r5[2];
            if (!r6) { block = 94; continue; }
            r6 = r6.lastThis;
            if (!(r6 === r8)) { block = 94; continue; }
            r7 = r5[1];
            r6 = r5[2];
            r6 = r6.lastArgs;
            r6 = Reflect.apply(r7, r3, [r9, r6]);
            if (r6) { block = 137; continue; }
          case 94:
            r7 = r5[0];
            r6 = r7.apply;
            r6 = Reflect.apply(r6, r7, [r8, r9]);
            r7 = {lastResult: null, lastArgs: null, lastThis: null};
            r7.lastResult = r6;
            r7.lastArgs = r9;
            r7.lastThis = r8;
            r5[2] = r7;
            return r6;
          case 137:
            r5 = r5[2];
            r5 = r5.lastResult;
            return r5;
        }
      }
    }, env);
  }

  // F19767 · clear
  function make19767(env) {
    return H.capture(function clear() {
      "use strict";
      env[2] = null;
      return void 0;
    }, env);
  }

  return make345(void 0);
};
