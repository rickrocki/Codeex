// Metro 645 · hasSuffix
module.exports = function(H) {
  // F646
  function make646(env) {
    return H.capture(function module645(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.hasSuffix = make6160(void 0);
      exports.maybeAddSuffix = make6161(void 0);
      return void 0;
    }, env);
  }

  // F6160 · hasSuffix
  function make6160(env) {
    return H.capture(function hasSuffix(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = arg1;
      r2 = typeof r3 === "string";
      if (!(!(typeof r3 === "string"))) {
        r5 = globalThis;
        r4 = H.globalValue("isNaN");
        r5 = H.globalValue("parseInt");
        r6 = r3.length;
        r0 = 1;
        r0 = r6 - r0;
        r3 = r3[r0];
        r1 = void 0;
        r3 = Reflect.apply(r5, r1, [r3]);
        r2 = Reflect.apply(r4, r1, [r3]);
      }
      return r2;
    }, env);
  }

  // F6161 · maybeAddSuffix
  function make6161(env) {
    return H.capture(function maybeAddSuffix(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = arg1;
      r3 = typeof r5 === "string";
      if (!(!(typeof r5 === "string"))) {
        r2 = globalThis;
        r4 = H.globalValue("isNaN");
        r6 = H.globalValue("parseInt");
        r2 = r5.length;
        r0 = 1;
        r0 = r2 - r0;
        r2 = r5[r0];
        r1 = void 0;
        r2 = Reflect.apply(r6, r1, [r2]);
        r3 = Reflect.apply(r4, r1, [r2]);
      }
      r2 = r5;
      if (!(r3)) {
        r6 = arg2;
        r3 = globalThis;
        r4 = H.globalValue("String");
        r1 = void 0;
        r5 = Reflect.apply(r4, r1, [r5]);
        r3 = H.globalValue("HermesInternal");
        r4 = r3.concat;
        r3 = "";
        r2 = Reflect.apply(r4, r3, [r5, r6]);
      }
      return r2;
    }, env);
  }

  return make646(void 0);
};
