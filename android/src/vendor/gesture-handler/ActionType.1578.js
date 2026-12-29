// Metro 1578 · ActionType
module.exports = function(H) {
  // F1579
  function make1579(env) {
    return H.capture(function module1578(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ActionType = void 0;
      const value2 = {NONE: 0, REANIMATED_WORKLET: 1, NATIVE_ANIMATED_EVENT: 2, JS_FUNCTION_OLD_API: 3, JS_FUNCTION_NEW_API: 4, NATIVE_DETECTOR: 5, VIRTUAL_DETECTOR: 6};
      exports.ActionType = value2;
      return void 0;
    }, env);
  }

  return make1579(void 0);
};
