// Metro 2671 · hasHarmonyKeyboardHeight
module.exports = function(H) {
  // F2672
  function make2672(env) {
    return H.capture(function module2671(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.HARMONY_KEYBOARD_HEIGHT_EVENT = void 0;
      exports.hasHarmonyKeyboardHeight = make17877(void 0);
      exports.subscribeHarmonyKeyboardHeight = make17878(void 0);
      const value2 = dependencies[0];
      metroRequire(value2);
      exports.HARMONY_KEYBOARD_HEIGHT_EVENT = "dsh.keyboardHeight.change";
      const global_Set = H.globalValue("Set");
      Reflect.construct(global_Set, []);
      return void 0;
    }, env);
  }

  // F17877 · hasHarmonyKeyboardHeight
  function make17877(env) {
    return H.capture(function hasHarmonyKeyboardHeight() {
      const global_Boolean = H.globalValue("Boolean");
      return global_Boolean(void 0);
    }, env);
  }

  // F17878 · subscribeHarmonyKeyboardHeight
  function make17878(env) {
    return H.capture(function subscribeHarmonyKeyboardHeight(arg1) {
      return make28322(void 0);
    }, env);
  }

  // F28322
  function make28322(env) {
    return H.capture(function fn28322() {
      return void 0;
    }, env);
  }

  return make2672(void 0);
};
