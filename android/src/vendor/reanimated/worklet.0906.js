// Metro 906 · worklet
module.exports = function(H) {
  // F907
  function make907(env) {
    return H.capture(function module906(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.cloneWorklet = void 0;
      exports.worklet = void 0;
      const fn_worklet = make7412(void 0);
      scope[0] = fn_worklet;
      exports.worklet = fn_worklet;
      exports.cloneWorklet = make7413(scope);
      return void 0;
    }, env);
  }

  // F7412 · worklet
  function make7412(env) {
    return H.capture(function worklet(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = arg1;
      r0 = null;
      if (!(!(r1 == r0))) {
        r0 = void 0;
        r1 = make21000(r0);
      }
      r2 = globalThis;
      r3 = H.globalValue("Math");
      r2 = r3.random;
      r2 = Reflect.apply(r2, r3, []);
      r1.__workletHash = r2;
      return r1;
    }, env);
  }

  // F7413 · cloneWorklet
  function make7413(env) {
    return H.capture(function cloneWorklet(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r2 = r2[0];
      if (!(typeof r2 === "function")) {
        r8 = "Trying to call a non-function";
        r2 = H.invalid(r8);
      }
      r3 = arg1;
      r1 = void 0;
      r2 = make21000(r1);
      r4 = globalThis;
      r5 = H.globalValue("Math");
      r4 = r5.random;
      r4 = Reflect.apply(r4, r5, []);
      r2.__workletHash = r4;
      r4 = r3.__workletHash;
      r2.__workletHash = r4;
      r4 = r3.__closure;
      if (!(r4 === r1)) {
        r7 = r3.__closure;
        r3 = [];
        r6 = 0;
        r8 = r3;
        r0 = H.append(r8, r7, r6);
        r2.__closure = r3;
      }
      return r2;
    }, env);
  }

  // F21000
  function make21000(env) {
    return H.capture(function fn21000() {
      "use strict";
      return void 0;
    }, env);
  }

  return make907(void 0);
};
