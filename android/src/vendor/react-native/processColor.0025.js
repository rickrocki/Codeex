// Metro 25 · processColor
module.exports = function(H) {
  // F26
  function make26(env) {
    return H.capture(function module25(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      Reflect.apply(get_default, imported, [imported2]);
      exports.default = make3222(scope);
      return void 0;
    }, env);
  }

  // F3222 · processColor
  function make3222(env) {
    return H.capture(function processColor(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            r2 = void 0;
            if (r4 === r2) { block = 125; continue; }
            r3 = null;
            if (r4 === r3) { block = 125; continue; }
            r5 = env;
            r7 = r5[0];
            r5 = r5[1];
            r6 = r5[2];
            r8 = Reflect.apply(r7, r2, [r6]);
            r6 = r8.default;
            r6 = Reflect.apply(r6, r8, [r4]);
            if (r6 === r3) { block = 123; continue; }
            if (r6 === r2) { block = 123; continue; }
            if (!(typeof r6 === "object")) { block = 85; continue; }
            r5 = r5[3];
            r5 = Reflect.apply(r7, r2, [r5]);
            r5 = r5.processColorObject;
            r5 = Reflect.apply(r5, r2, [r6]);
            if (!(r5 == r3)) { block = 121; continue; }
          case 85:
            if (!(typeof r6 === "number")) { block = 119; continue; }
            r0 = 24;
            r1 = r6 << r0;
            r0 = 8;
            r0 = r6 >>> r0;
            r0 = r1 | r0;
            r0 = r0 >>> 0;
            r0 = r0 | 0;
            return r0;
          case 119:
            return r3;
          case 121:
            return r5;
          case 123:
            return r2;
          case 125:
            return r4;
        }
      }
    }, env);
  }

  return make26(void 0);
};
