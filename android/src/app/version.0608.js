// Metro 608 · version
module.exports = function(H) {
  // F609
  function make609(env) {
    return H.capture(function module608(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = exports;
      r1 = globalThis;
      r5 = H.globalValue("Object");
      r4 = r5.defineProperty;
      r3 = "__esModule";
      r1 = {value: true};
      r1 = Reflect.apply(r4, r5, [r2, r3, r1]);
      r0 = void 0;
      r2.APP_BUILD_NUMBER = r0;
      r2.APP_VERSION = r0;
      r2.DEFAULT_UPDATE_SERVER = r0;
      r2.PACKAGE_ID = r0;
      r2.RUNTIME_VERSION = r0;
      r1 = H.build.version;
      r2.APP_VERSION = r1;
      r1 = String(H.build.code);
      r2.APP_BUILD_NUMBER = r1;
      r1 = "app.codeex.mobile";
      r2.PACKAGE_ID = r1;
      r1 = "215";
      r2.RUNTIME_VERSION = r1;
      r1 = "https://app.wnluo.com";
      r2.DEFAULT_UPDATE_SERVER = r1;
      return r0;
    }, env);
  }

  return make609(void 0);
};
