// Metro 2838 · isTrailingNewlineEnter
module.exports = function(H) {
  // F2839
  function make2839(env) {
    return H.capture(function module2838(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.isTrailingNewlineEnter = make18487(void 0);
      return void 0;
    }, env);
  }

  // F18487 · isTrailingNewlineEnter
  function make18487(env) {
    return H.capture(function isTrailingNewlineEnter(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      r4 = arg2;
      r2 = r4.length;
      r1 = r3.length;
      r0 = 1;
      r1 = r1 + r0;
      r1 = r2 === r1;
      if (r1) {
        r2 = r4.startsWith;
        r1 = Reflect.apply(r2, r4, [r3]);
      }
      if (r1) {
        r3 = r4.endsWith;
        r2 = "\n";
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  return make2839(void 0);
};
