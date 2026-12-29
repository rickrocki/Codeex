// Metro 633 · IS_ANDROID
module.exports = function(H) {
  // F634
  function make634(env) {
    return H.capture(function module633(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r4 = exports;
      r5 = globalThis;
      r9 = H.globalValue("Object");
      r8 = r9.defineProperty;
      r7 = "__esModule";
      r6 = {value: true};
      r6 = Reflect.apply(r8, r9, [r4, r7, r6]);
      r2 = void 0;
      r4.IS_ANDROID = r2;
      r4.IS_IOS = r2;
      r4.IS_JEST = r2;
      r4.IS_WEB = r2;
      r4.IS_WINDOWS = r2;
      r4.IS_WINDOW_AVAILABLE = r2;
      r6 = dependencies;
      r7 = r6[0];
      r6 = metroRequire;
      r6 = Reflect.apply(r6, r2, [r7]);
      r7 = r6.Platform;
      r1 = null;
      r0 = r7 == r1;
      r8 = void 0;
      if (!(r0)) {
        r8 = r7.OS;
      }
      r7 = "android";
      r0 = r8 === r7;
      r4.IS_ANDROID = r0;
      r7 = r6.Platform;
      r0 = r7 == r1;
      r8 = void 0;
      if (!(r0)) {
        r8 = r7.OS;
      }
      r7 = "ios";
      r0 = r8 === r7;
      r4.IS_IOS = r0;
      r7 = r6.Platform;
      r0 = r7 == r1;
      r8 = void 0;
      if (!(r0)) {
        r8 = r7.OS;
      }
      r7 = "web";
      r0 = r8 === r7;
      r4.IS_WEB = r0;
      r7 = H.globalValue("globalThis");
      r7 = r7.jest;
      r0 = !(typeof r7 === "undefined");
      if (!(!(typeof r7 === "undefined"))) {
        r0 = false;
      }
      r4.IS_JEST = r0;
      r6 = r6.Platform;
      r1 = r6 == r1;
      r7 = void 0;
      if (!(r1)) {
        r7 = r6.OS;
      }
      r6 = "windows";
      r1 = r7 === r6;
      r4.IS_WINDOWS = r1;
      r5 = r5.window;
      r1 = !(typeof r5 === "undefined");
      r4.IS_WINDOW_AVAILABLE = r1;
      return r2;
    }, env);
  }

  return make634(void 0);
};
