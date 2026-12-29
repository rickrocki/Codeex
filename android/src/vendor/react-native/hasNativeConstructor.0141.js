// Metro 141 · hasNativeConstructor
module.exports = function(H) {
  // F142
  function make142(env) {
    return H.capture(function module141(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.hasNativeConstructor = make4152(void 0);
      exports.isNativeFunction = make4151(void 0);
      return void 0;
    }, env);
  }

  // F4151 · isNativeFunction
  function make4151(env) {
    return H.capture(function isNativeFunction(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      r1 = typeof r4 === "function";
      if (!(!(typeof r4 === "function"))) {
        r3 = r4.toString;
        r5 = Reflect.apply(r3, r4, []);
        r4 = r5.indexOf;
        r3 = "[native code]";
        r3 = Reflect.apply(r4, r5, [r3]);
        r0 = -1;
        r1 = r3 > r0;
      }
      return r1;
    }, env);
  }

  // F4152 · hasNativeConstructor
  function make4152(env) {
    return H.capture(function hasNativeConstructor(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = globalThis;
      r6 = H.globalValue("Object");
      r5 = r6.getPrototypeOf;
      r4 = arg1;
      r4 = Reflect.apply(r5, r6, [r4]);
      r5 = r4.constructor;
      r6 = r5.name;
      r4 = arg2;
      r1 = r6 === r4;
      if (r1) {
        r2 = typeof r5 === "function";
        if (!(!(typeof r5 === "function"))) {
          r4 = r5.toString;
          r6 = Reflect.apply(r4, r5, []);
          r5 = r6.indexOf;
          r4 = "[native code]";
          r4 = Reflect.apply(r5, r6, [r4]);
          r0 = -1;
          r2 = r4 > r0;
        }
        r1 = r2;
      }
      return r1;
    }, env);
  }

  return make142(void 0);
};
