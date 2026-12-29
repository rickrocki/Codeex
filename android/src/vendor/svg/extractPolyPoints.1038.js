// Metro 1038 · extractPolyPoints
module.exports = function(H) {
  // F1039
  function make1039(env) {
    return H.capture(function module1038(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make7943(void 0);
      return void 0;
    }, env);
  }

  // F7943 · extractPolyPoints
  function make7943(env) {
    return H.capture(function extractPolyPoints(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg1;
      r0 = globalThis;
      r1 = H.globalValue("Array");
      r0 = r1.isArray;
      r0 = Reflect.apply(r0, r1, [r2]);
      r3 = r2;
      if (r0) {
        r1 = r2.join;
        r0 = ",";
        r3 = Reflect.apply(r1, r2, [r0]);
      }
      r2 = r3.replace;
      r1 = " -";
      r0 = new RegExp("[^eE]-", "");
      r2 = Reflect.apply(r2, r3, [r0, r1]);
      r1 = r2.split;
      r0 = new RegExp("(?:\\s+|\\s*,\\s*)", "g");
      r2 = Reflect.apply(r1, r2, [r0]);
      r1 = r2.join;
      r0 = " ";
      r0 = Reflect.apply(r1, r2, [r0]);
      return r0;
    }, env);
  }

  return make1039(void 0);
};
