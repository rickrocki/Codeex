// Metro 70 · polyfillGlobal
module.exports = function(H) {
  // F71
  function make71(env) {
    return H.capture(function module70(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = global;
      scope[1] = metroRequire;
      scope[2] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.polyfillGlobal = make3720(scope);
      exports.polyfillObjectProperty = make3719(scope);
      return void 0;
    }, env);
  }

  // F3719 · polyfillObjectProperty
  function make3719(env) {
    return H.capture(function polyfillObjectProperty(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r7 = arg1;
      r6 = arg2;
      r3 = globalThis;
      r4 = H.globalValue("Object");
      r3 = r4.getOwnPropertyDescriptor;
      r4 = Reflect.apply(r3, r4, [r7, r6]);
      r3 = r4;
      if (!(r3)) {
        r3 = {};
      }
      r9 = r3.enumerable;
      r8 = r3.writable;
      r3 = r3.configurable;
      r1 = void 0;
      if (!(!(r3 === r1))) {
        r3 = false;
      }
      if (r4) {
        if (!(r3)) {
          return r1;
        }
      }
      r3 = env;
      r10 = arg3;
      r4 = r3[1];
      r3 = r3[2];
      r3 = r3[0];
      r5 = Reflect.apply(r4, r1, [r3]);
      r4 = r5.default;
      r3 = {get: null, enumerable: null, writable: null};
      r3.get = r10;
      r0 = false;
      r2 = r9 !== r0;
      r3.enumerable = r2;
      r0 = r8 !== r0;
      r3.writable = r0;
      r3 = Reflect.apply(r4, r5, [r7, r6, r3]);
      return r1;
    }, env);
  }

  // F3720 · polyfillGlobal
  function make3720(env) {
    return H.capture(function polyfillGlobal(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r7 = arg1;
            r6 = r3[0];
            r4 = globalThis;
            r5 = H.globalValue("Object");
            r4 = r5.getOwnPropertyDescriptor;
            r5 = Reflect.apply(r4, r5, [r6, r7]);
            r4 = r5;
            if (r4) { block = 38; continue; }
            r4 = {};
          case 38:
            r9 = r4.enumerable;
            r8 = r4.writable;
            r4 = r4.configurable;
            r1 = void 0;
            if (!(r4 === r1)) { block = 63; continue; }
            r4 = false;
          case 63:
            if (!r5) { block = 69; continue; }
            if (!r4) { block = 133; continue; }
          case 69:
            r10 = arg2;
            r4 = r3[1];
            r3 = r3[2];
            r3 = r3[0];
            r5 = Reflect.apply(r4, r1, [r3]);
            r4 = r5.default;
            r3 = {get: null, enumerable: null, writable: null};
            r3.get = r10;
            r0 = false;
            r2 = r9 !== r0;
            r3.enumerable = r2;
            r0 = r8 !== r0;
            r3.writable = r0;
            r3 = Reflect.apply(r4, r5, [r6, r7, r3]);
          case 133:
            return r1;
        }
      }
    }, env);
  }

  return make71(void 0);
};
