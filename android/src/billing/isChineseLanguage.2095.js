// Metro 2095 · isChineseLanguage
module.exports = function(H) {
  // F2096
  function make2096(env) {
    return H.capture(function module2095(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.isChineseLanguage = make14675(void 0);
      exports.paidModeOf = make14676(void 0);
      return void 0;
    }, env);
  }

  // F14675 · isChineseLanguage
  function make14675(env) {
    return H.capture(function isChineseLanguage(arg1) {
      var r0, r1, r2, r3;
      r3 = arg1;
      r2 = "zh-Hans";
      r0 = r3 === r2;
      if (!(r0)) {
        r2 = "zh-Hant";
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F14676 · paidModeOf
  function make14676(env) {
    return H.capture(function paidModeOf(arg1) {
      var r0, r1, r2, r3, r4;
      r2 = arg1;
      r4 = r2.language;
      r3 = "zh-Hans";
      r0 = r4 === r3;
      if (!(r0)) {
        r3 = "zh-Hant";
        r0 = r4 === r3;
      }
      if (!(r0)) {
        r4 = r2.platform;
        r3 = "ios";
        if (!(r4 === r3)) {
          r4 = r2.platform;
          r3 = "android";
          if (!(!(r4 === r3))) {
            r4 = r2.channel;
            r3 = "dev";
            if (!(r4 === r3)) {
              r0 = true;
              return r0;
            }
          }
          r0 = false;
          return r0;
        }
        r3 = r2.channel;
        r2 = "appstore";
        r0 = r3 === r2;
        return r0;
      }
      r0 = false;
      return r0;
    }, env);
  }

  return make2096(void 0);
};
