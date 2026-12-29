// Metro 181 · bindings-BatchedBridge
module.exports = function(H) {
  // F182
  function make182(env) {
    return H.capture(function module181(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = H.scope(env);
      r5 = global;
      r4[0] = r5;
      r3 = exports;
      r2 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = "__esModule";
      r2 = {value: true};
      r2 = Reflect.apply(r7, r8, [r3, r6, r2]);
      r0 = void 0;
      r3.default = r0;
      r2 = H.scope(r4);
      r2[0] = r0;
      r5 = r5.RN$Bridgeless;
      r1 = true;
      if (!(r5 === r1)) {
        r6 = metroRequire;
        r5 = dependencies;
        r5 = r5[0];
        r5 = Reflect.apply(r6, r0, [r5]);
        r5 = r5.default;
        r2[0] = r5;
        r2 = make19517(r2);
      } else {
        r2 = make19516(r4);
      }
      r3.default = r2;
      return r0;
    }, env);
  }

  // F19516
  function make19516(env) {
    return H.capture(function fn19516(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r2 = H.scope(null);
      r4 = arg1;
      r3 = arg2;
      r2[0] = r3;
      if (!(typeof r3 === "function")) {
        r6 = r1[0];
        r5 = r6.RN$registerCallableModule;
        r2 = make30485(r2);
        r2 = Reflect.apply(r5, r6, [r4, r2]);
        r0 = void 0;
        return r0;
      }
      r2 = r1[0];
      r1 = r2.RN$registerCallableModule;
      r1 = Reflect.apply(r1, r2, [r4, r3]);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19517
  function make19517(env) {
    return H.capture(function fn19517(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r4 = arg1;
      r3 = arg2;
      if (!(typeof r3 === "function")) {
        r5 = r1[0];
        r2 = r5.registerCallableModule;
        r2 = Reflect.apply(r2, r5, [r4, r3]);
        r0 = void 0;
        return r0;
      }
      r2 = r1[0];
      r1 = r2.registerLazyCallableModule;
      r1 = Reflect.apply(r1, r2, [r4, r3]);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F30485
  function make30485(env) {
    return H.capture(function fn30485() {
      "use strict";
      return env[0];
    }, env);
  }

  return make182(void 0);
};
