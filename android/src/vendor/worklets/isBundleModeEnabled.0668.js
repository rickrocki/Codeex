// Metro 668 · isBundleModeEnabled
module.exports = function(H) {
  // F669
  function make669(env) {
    return H.capture(function module668(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.isBundleModeEnabled = make6334(scope);
      const global_globalThis = H.globalValue("globalThis");
      global_globalThis._WORKLETS_BUNDLE_MODE_ENABLED = false;
      const value2 = {code: "(function pnpm_bundleModeNativeTs1(){})"};
      scope[0] = value2;
      return void 0;
    }, env);
  }

  // F6334 · isBundleModeEnabled
  function make6334(env) {
    return H.capture(function isBundleModeEnabled() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, step;
      r4 = globalThis;
      r4 = H.globalValue("globalThis");
      r4 = r4._WORKLETS_BUNDLE_MODE_ENABLED;
      r1 = true;
      r1 = r4 === r1;
      if (r1) {
        r4 = env;
        r4 = r4[0];
        r6 = [];
        r6[0] = r4;
        r5 = r6;
        r4 = H.begin(r5);
        step = H.next(r4); if (step) { r6 = step.value; } else { r4 = r6 = void 0; };
        r5 = r4;
        r2 = void 0;
        r3 = r5 === r2;
        r5 = void 0;
        if (!(r3)) {
          r5 = r6;
        }
        if (!(r3)) {
          H.close(r4, false);
        }
        r4 = make30878(r2);
        r0 = 13952247308415.0;
        r4.__workletHash = r0;
        r4.__initData = r5;
        r4 = r4.__initData;
        r1 = r4 === r2;
      }
      return r1;
    }, env);
  }

  // F30878 · pnpm_bundleModeNativeTs1
  function make30878(env) {
    return H.capture(function pnpm_bundleModeNativeTs1() {
      "use strict";
      return void 0;
    }, env);
  }

  return make669(void 0);
};
