// Metro 2256 · feedbackFileUri
module.exports = function(H) {
  // F2257
  function make2257(env) {
    return H.capture(function module2256(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.feedbackFileUri = make15922(void 0);
      exports.reportPlatform = make15921(void 0);
      return void 0;
    }, env);
  }

  // F15921 · reportPlatform
  function make15921(env) {
    return H.capture(function reportPlatform(arg1) {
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

  // F15922 · feedbackFileUri
  function make15922(env) {
    return H.capture(function feedbackFileUri(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r2 = "harmony";
      r1 = arg2;
      r0 = r3;
      if (!(!(r1 === r2))) {
        r2 = r3.startsWith;
        r1 = "file://";
        r2 = Reflect.apply(r2, r3, [r1]);
        r0 = r3;
        if (r2) {
          r2 = r3.slice;
          r1 = r1.length;
          r0 = Reflect.apply(r2, r3, [r1]);
        }
      }
      return r0;
    }, env);
  }

  return make2257(void 0);
};
