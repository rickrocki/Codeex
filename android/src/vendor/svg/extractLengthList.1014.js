// Metro 1014 · extractLengthList
module.exports = function(H) {
  // F1015
  function make1015(env) {
    return H.capture(function module1014(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make7887(scope);
      const value2 = new RegExp("\\s+", "");
      scope[0] = value2;
      const value3 = new RegExp(",", "g");
      scope[1] = value3;
      return void 0;
    }, env);
  }

  // F7887 · extractLengthList
  function make7887(env) {
    return H.capture(function extractLengthList(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = arg1;
      r1 = globalThis;
      r2 = H.globalValue("Array");
      r1 = r2.isArray;
      r1 = Reflect.apply(r1, r2, [r0]);
      if (!(r1)) {
        if (!(typeof r0 === "number")) {
          if (!(typeof r0 === "string")) {
            r1 = [];
            return r1;
          }
          r1 = env;
          r2 = r0.trim;
          r5 = Reflect.apply(r2, r0, []);
          r4 = r5.replace;
          r3 = r1[1];
          r2 = " ";
          r3 = Reflect.apply(r4, r5, [r3, r2]);
          r2 = r3.split;
          r1 = r1[0];
          r1 = Reflect.apply(r2, r3, [r1]);
          return r1;
        }
        r1 = [];
        r1[0] = r0;
        return r1;
      }
      return r0;
    }, env);
  }

  return make1015(void 0);
};
