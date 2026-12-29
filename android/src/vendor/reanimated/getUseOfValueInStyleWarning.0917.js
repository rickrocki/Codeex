// Metro 917 · getUseOfValueInStyleWarning
module.exports = function(H) {
  // F918
  function make918(env) {
    return H.capture(function module917(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.getUseOfValueInStyleWarning = make7427(void 0);
      return void 0;
    }, env);
  }

  // F7427 · getUseOfValueInStyleWarning
  function make7427(env) {
    return H.capture(function getUseOfValueInStyleWarning() {
      "use strict";
      return "It looks like you might be using shared value's .value inside reanimated inline style. If you want a component to update when shared value changes you should use the shared value directly instead of its current state represented by `.value`. See documentation here: https://docs.swmansion.com/react-native-reanimated/docs/fundamentals/glossary/#animations-in-inline-styling";
    }, env);
  }

  return make918(void 0);
};
