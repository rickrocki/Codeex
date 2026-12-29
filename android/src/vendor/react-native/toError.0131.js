// Metro 131 · toError
module.exports = function(H) {
  // F132
  function make132(env) {
    return H.capture(function module131(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make4130(void 0);
      return void 0;
    }, env);
  }

  // F4130 · toError
  function make4130(env) {
    return H.capture(function toError(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = arg1;
      r2 = globalThis;
      r3 = H.globalValue("Error");
      r0 = r1 instanceof r3;
      if (!(r0)) {
        r4 = H.globalValue("Error");
        r2 = H.globalValue("String");
        r0 = void 0;
        r5 = Reflect.apply(r2, r0, [r1]);
        r3 = void 0;
        r6 = r3;
        r2 = Reflect.construct(r4, [r5]);
        r2 = H.isObject(r2) ? r2 : r3;
        return r2;
      }
      return r1;
    }, env);
  }

  return make132(void 0);
};
