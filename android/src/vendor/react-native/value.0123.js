// Metro 123 · value
module.exports = function(H) {
  // F124
  function make124(env) {
    return H.capture(function module123(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = globalThis;
      r3 = H.globalValue("Array");
      r6 = r3.prototype;
      r3 = r6.toSorted;
      r0 = null;
      if (!(!(r3 == r0))) {
        r7 = H.globalValue("Object");
        r5 = r7.defineProperty;
        r4 = {configurable: true, value: null, writable: true};
        r1 = void 0;
        r3 = make4101(r1);
        r4.value = r3;
        r3 = "toSorted";
        r3 = Reflect.apply(r5, r7, [r6, r3, r4]);
      }
      r3 = r6.toReversed;
      if (!(!(r3 == r0))) {
        r5 = H.globalValue("Object");
        r4 = r5.defineProperty;
        r3 = {configurable: true, value: null, writable: true};
        r0 = void 0;
        r2 = make4102(r0);
        r3.value = r2;
        r2 = "toReversed";
        r2 = Reflect.apply(r4, r5, [r6, r2, r3]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F4101 · value
  function make4101(env) {
    return H.capture(function value(arg1) {
      "use strict";
      const global_Array = H.globalValue("Array");
      const get_from = global_Array.from;
      const value = Reflect.apply(get_from, global_Array, [this]);
      const get_sort = value.sort;
      Reflect.apply(get_sort, value, [arg1]);
      return value;
    }, env);
  }

  // F4102 · value
  function make4102(env) {
    return H.capture(function value() {
      "use strict";
      const global_Array = H.globalValue("Array");
      const get_from = global_Array.from;
      const value = Reflect.apply(get_from, global_Array, [this]);
      const get_reverse = value.reverse;
      Reflect.apply(get_reverse, value, []);
      return value;
    }, env);
  }

  return make124(void 0);
};
