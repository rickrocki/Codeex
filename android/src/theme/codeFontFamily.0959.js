// Metro 959 · codeFontFamily
module.exports = function(H) {
  // F960
  function make960(env) {
    return H.capture(function module959(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.codeFontFamily = make7510(void 0);
      exports.monoFamilyFor = make7511(void 0);
      exports.runtimePlatform = make7509(void 0);
      return void 0;
    }, env);
  }

  // F7509 · runtimePlatform
  function make7509(env) {
    return H.capture(function runtimePlatform(arg1) {
      var r0, r1, r2;
      r2 = arg1;
      r0 = "ios";
      if (!(r2 === r0)) {
        r1 = "harmony";
        if (!(r2 === r1)) {
          r2 = "android";
          return r2;
        }
        return r1;
      }
      return r0;
    }, env);
  }

  // F7510 · codeFontFamily
  function make7510(env) {
    return H.capture(function codeFontFamily(arg1) {
      var r0, r1, r2, r3;
      r3 = arg1;
      r0 = "Menlo";
      r1 = "ios";
      if (!(r3 === r1)) {
        r1 = "monospace";
        r2 = "harmony";
        if (!(!(r3 === r2))) {
          r1 = "Noto Sans Mono,monospace";
        }
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F7511 · monoFamilyFor
  function make7511(env) {
    return H.capture(function monoFamilyFor(arg1, arg2) {
      var r0, r1, r2;
      r0 = "Noto Sans Mono,monospace";
      r2 = "harmony";
      r1 = arg1;
      if (!(r1 === r2)) {
        r0 = arg2;
      }
      return r0;
    }, env);
  }

  return make960(void 0);
};
