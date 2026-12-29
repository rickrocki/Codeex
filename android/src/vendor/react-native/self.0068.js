// Metro 68 · self
module.exports = function(H) {
  // F69
  function make69(env) {
    return H.capture(function module68(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r1 = globalThis;
      r2 = H.globalValue("globalThis");
      r2 = r2.window;
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r6 = H.globalValue("Object");
        r5 = r6.defineProperty;
        r4 = H.globalValue("globalThis");
        r3 = {value: null, configurable: false, enumerable: true, writable: false};
        r2 = H.globalValue("globalThis");
        r3.value = r2;
        r2 = "window";
        r2 = Reflect.apply(r5, r6, [r4, r2, r3]);
      }
      r2 = H.globalValue("globalThis");
      r2 = r2.self;
      if (!(!(r2 === r0))) {
        r2 = H.globalValue("globalThis");
        r1 = H.globalValue("globalThis");
        r2.self = r1;
      }
      r1 = global;
      r2 = r1.process;
      if (!(r2)) {
        r2 = {};
      }
      r1.process = r2;
      r3 = r1.process;
      r2 = r1.process;
      r2 = r2.env;
      if (!(r2)) {
        r2 = {};
      }
      r3.env = r2;
      r2 = r1.process;
      r2 = r2.env;
      r2 = r2.NODE_ENV;
      if (!(r2)) {
        r1 = r1.process;
        r2 = r1.env;
        r1 = "production";
        r2.NODE_ENV = r1;
      }
      return r0;
    }, env);
  }

  return make69(void 0);
};
