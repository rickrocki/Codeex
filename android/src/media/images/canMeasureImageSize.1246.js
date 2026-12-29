// Metro 1246 · canMeasureImageSize
module.exports = function(H) {
  // F1247
  function make1247(env) {
    return H.capture(function module1246(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.canMeasureImageSize = make9579(scope);
      exports.imageSourceUri = make9578(void 0);
      return void 0;
    }, env);
  }

  // F9578 · imageSourceUri
  function make9578(env) {
    return H.capture(function imageSourceUri(arg1, arg2) {
      return arg1;
    }, env);
  }

  // F9579 · canMeasureImageSize
  function make9579(env) {
    return H.capture(function canMeasureImageSize(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = "harmony";
      r2 = arg2;
      r1 = r2 !== r3;
      if (!(r1)) {
        r4 = arg1;
        r0 = null;
        r2 = null;
        if (!(r1)) {
          r3 = env;
          r5 = r3[0];
          r3 = r3[1];
          r3 = r3[0];
          r1 = void 0;
          r3 = Reflect.apply(r5, r1, [r3]);
          r3 = r3.localPathOf;
          r5 = Reflect.apply(r3, r1, [r4]);
          r6 = r5.startsWith;
          r3 = "/";
          r6 = Reflect.apply(r6, r5, [r3]);
          r3 = null;
          if (r6) {
            r3 = r5;
          }
          r2 = r3;
        }
        if (!(!(r2 === r0))) {
          r3 = new RegExp("^(https?|data):", "i");
          r2 = r3.test;
          r2 = Reflect.apply(r2, r3, [r4]);
          return r2;
        }
        r0 = true;
        return r0;
      }
      r0 = true;
      return r0;
    }, env);
  }

  return make1247(void 0);
};
