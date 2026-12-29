// Metro 443 · logError
module.exports = function(H) {
  // F444
  function make444(env) {
    return H.capture(function module443(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      exports.default = make5467(void 0);
      return void 0;
    }, env);
  }

  // F5467 · logError
  function make5467(env) {
    return H.capture(function logError() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = 0;
            r2 = H.rest(arguments, r7);
            r3 = r2.length;
            r0 = 1;
            if (!(r3 === r0)) { block = 37; continue; }
            r4 = r2[0];
            r3 = globalThis;
            r3 = H.globalValue("Error");
            r1 = r4 instanceof r3;
            if (r1) { block = 69; continue; }
          case 37:
            r3 = globalThis;
            r4 = H.globalValue("console");
            r5 = r4.error;
            r4 = r5.apply;
            r3 = H.globalValue("console");
            r3 = Reflect.apply(r4, r5, [r3, r2]);
            block = 73; continue;
          case 69:
            r2 = r2[0];
          case 73:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  return make444(void 0);
};
