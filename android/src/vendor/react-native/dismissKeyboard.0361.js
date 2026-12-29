// Metro 361 · dismissKeyboard
module.exports = function(H) {
  // F362
  function make362(env) {
    return H.capture(function module361(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      exports.default = make5287(scope);
      return void 0;
    }, env);
  }

  // F5287 · dismissKeyboard
  function make5287(env) {
    return H.capture(function dismissKeyboard() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_default = value4.default;
      const get_blurTextInput = get_default.blurTextInput;
      const value5 = value2[0];
      const value6 = value(value5);
      const get_default2 = value6.default;
      const get_currentlyFocusedInput = get_default2.currentlyFocusedInput;
      const value7 = Reflect.apply(get_currentlyFocusedInput, get_default2, []);
      Reflect.apply(get_blurTextInput, get_default, [value7]);
      return void 0;
    }, env);
  }

  return make362(void 0);
};
