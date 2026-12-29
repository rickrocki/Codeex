// Metro 791 · DefaultStaticFeatureFlags
module.exports = function(H) {
  // F792
  function make792(env) {
    return H.capture(function module791(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DefaultStaticFeatureFlags = void 0;
      const value2 = {RUNTIME_TEST_FLAG: false, DISABLE_COMMIT_PAUSING_MECHANISM: false, ANDROID_SYNCHRONOUSLY_UPDATE_UI_PROPS: false, IOS_SYNCHRONOUSLY_UPDATE_UI_PROPS: false, EXPERIMENTAL_CSS_ANIMATIONS_FOR_SVG_COMPONENTS: true, IOS_CSS_CORE_ANIMATION: false, ANDROID_CSS_PLATFORM_TRANSITIONS: false, USE_COMMIT_HOOK_ONLY_FOR_REACT_COMMITS: true, ENABLE_SHARED_ELEMENT_TRANSITIONS: true, USE_LEGACY_LAYOUT_ANIMATIONS_PROXY: false, FORCE_REACT_RENDER_FOR_SETTLED_ANIMATIONS: true, USE_ANIMATION_BACKEND: false};
      exports.DefaultStaticFeatureFlags = value2;
      return void 0;
    }, env);
  }

  return make792(void 0);
};
