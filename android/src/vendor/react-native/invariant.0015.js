// Metro 15 · invariant
module.exports = function(H) {
  // F16
  function make16(env) {
    return H.capture(function module15(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const fn_invariant = make3179(void 0);
      moduleRecord.exports = fn_invariant;
      return void 0;
    }, env);
  }

  // F3179 · invariant
  function make3179(env) {
    return H.capture(function invariant(arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r1 = void 0;
      r2 = arg1;
      if (!(r2)) {
        r6 = arg2;
        if (!(r6 === r1)) {
          r2 = H.scope(env);
          r10 = arg3;
          r9 = arg4;
          r8 = arg5;
          r7 = arg6;
          r5 = arg7;
          r4 = arg8;
          r3 = [];
          r3[0] = r10;
          r3[1] = r9;
          r3[2] = r8;
          r3[3] = r7;
          r3[4] = r5;
          r3[5] = r4;
          r2[0] = r3;
          r0 = 0;
          r2[1] = r0;
          r3 = globalThis;
          r4 = H.globalValue("Error");
          r5 = r6.replace;
          r3 = make19244(r2);
          r2 = new RegExp("%s", "g");
          r12 = Reflect.apply(r5, r6, [r2, r3]);
          r3 = void 0;
          r13 = r3;
          r2 = Reflect.construct(r4, [r12]);
          r2 = H.isObject(r2) ? r2 : r3;
          r3 = "Invariant Violation";
          r2.name = r3;
        } else {
          r3 = globalThis;
          r5 = H.globalValue("Error");
          r4 = void 0;
          r12 = "Minified exception occurred; use the non-minified dev environment for the full error message and additional helpful warnings.";
          r13 = r4;
          r3 = Reflect.construct(r5, [r12]);
          r2 = H.isObject(r3) ? r3 : r4;
        }
        r0 = 1;
        r2.framesToPop = r0;
        throw r2;
      }
      return r1;
    }, env);
  }

  // F19244
  function make19244(env) {
    return H.capture(function fn19244() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = H.numeric(value2);
      const value4 = H.inc(value3);
      env[1] = value4;
      return value[value3];
    }, env);
  }

  return make16(void 0);
};
