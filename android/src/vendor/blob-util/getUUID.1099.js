// Metro 1099 · getUUID
module.exports = function(H) {
  // F1100
  function make1100(env) {
    return H.capture(function module1099(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const fn_getUUID = make8214(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      exports.getUUID = fn_getUUID;
      exports.default = fn_getUUID;
      return void 0;
    }, env);
  }

  // F8214 · getUUID
  function make8214(env) {
    return H.capture(function getUUID() {
      const value = "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace;
      const value2 = make21287(void 0);
      const value3 = new RegExp("[xy]", "g");
      return Reflect.apply(value, "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx", [value3, value2]);
    }, env);
  }

  // F21287
  function make21287(env) {
    return H.capture(function fn21287(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = globalThis;
      r4 = H.globalValue("Math");
      r3 = r4.floor;
      r6 = H.globalValue("Math");
      r5 = r6.random;
      r5 = Reflect.apply(r5, r6, []);
      r1 = 16;
      r0 = r5 * r1;
      r3 = Reflect.apply(r3, r4, [r0]);
      r6 = "x";
      r5 = arg1;
      r4 = r3;
      if (!(r5 === r6)) {
        r0 = 3;
        r2 = r3 & r0;
        r0 = 8;
        r4 = r2 | r0;
      }
      r3 = r4.toString;
      r3 = Reflect.apply(r3, r4, [r1]);
      return r3;
    }, env);
  }

  return make1100(void 0);
};
