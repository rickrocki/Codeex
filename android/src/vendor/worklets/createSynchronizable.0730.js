// Metro 730 · createSynchronizable
module.exports = function(H) {
  // F731
  function make731(env) {
    return H.capture(function module730(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.createSynchronizable = make6610(scope);
      return void 0;
    }, env);
  }

  // F6610 · createSynchronizable
  function make6610(env) {
    return H.capture(function createSynchronizable(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = arg2;
      r0 = null;
      r0 = r2 == r0;
      r1 = void 0;
      r3 = void 0;
      if (!(r0)) {
        r3 = r2.fixedType;
      }
      r2 = env;
      r6 = arg1;
      r0 = !r3;
      r0 = !r0;
      r7 = r2[0];
      r5 = r2[1];
      r2 = r5[0];
      r2 = Reflect.apply(r7, r1, [r2]);
      r4 = r2.WorkletsModule;
      r3 = r4.createSynchronizable;
      r2 = r6;
      if (!(r0)) {
        r5 = r5[1];
        r5 = Reflect.apply(r7, r1, [r5]);
        r5 = r5.createSerializable;
        r2 = Reflect.apply(r5, r1, [r6]);
      }
      r4 = Reflect.apply(r3, r4, [r2, r0]);
      r2 = globalThis;
      r3 = H.globalValue("globalThis");
      r2 = r3.__synchronizableUnpacker;
      r2 = Reflect.apply(r2, r3, [r4, r0]);
      return r2;
    }, env);
  }

  return make731(void 0);
};
