// Metro 116 · classPrivateFieldBase
module.exports = function(H) {
  // F117
  function make117(env) {
    return H.capture(function module116(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      moduleRecord.exports = make4076(void 0);
      const get_exports = moduleRecord.exports;
      get_exports.__esModule = true;
      const get_exports2 = moduleRecord.exports;
      const get_exports3 = moduleRecord.exports;
      get_exports2.default = get_exports3;
      return void 0;
    }, env);
  }

  // F4076 · _classPrivateFieldBase
  function make4076(env) {
    return H.capture(function _classPrivateFieldBase(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r0 = arg1;
      r3 = arg2;
      r1 = {};
      r2 = r1.hasOwnProperty;
      r1 = r2.call;
      if (!(r1 === Function.prototype.call)) {
        r1 = Reflect.apply(r1, r2, [r0, r3]);
      } else {
        r1 = Reflect.apply(r2, r0, [r3]);
      }
      if (!(r1)) {
        r1 = globalThis;
        r3 = H.globalValue("TypeError");
        r2 = void 0;
        r5 = "attempted to use private field on non-instance";
        r6 = r2;
        r1 = Reflect.construct(r3, [r5]);
        r1 = H.isObject(r1) ? r1 : r2;
        throw r1;
      }
      return r0;
    }, env);
  }

  return make117(void 0);
};
