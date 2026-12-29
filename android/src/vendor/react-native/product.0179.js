// Metro 179 · product
module.exports = function(H) {
  // F180
  function make180(env) {
    return H.capture(function module179(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = global;
      r6 = r5.navigator;
      r0 = void 0;
      if (!(r6 === r0)) {
        r2 = metroRequire;
        r1 = dependencies;
        r1 = r1[0];
        r4 = Reflect.apply(r2, r0, [r1]);
        r3 = r4.polyfillObjectProperty;
        r2 = "product";
        r1 = make4388(r0);
        r1 = Reflect.apply(r3, r4, [r6, r2, r1]);
      } else {
        r1 = globalThis;
        r4 = H.globalValue("Object");
        r3 = r4.defineProperty;
        r2 = {value: null, configurable: true, enumerable: true, writable: false};
        r1 = {product: "ReactNative"};
        r2.value = r1;
        r1 = "navigator";
        r1 = Reflect.apply(r3, r4, [r5, r1, r2]);
      }
      return r0;
    }, env);
  }

  // F4388
  function make4388(env) {
    return H.capture(function fn4388() {
      "use strict";
      return "ReactNative";
    }, env);
  }

  return make180(void 0);
};
