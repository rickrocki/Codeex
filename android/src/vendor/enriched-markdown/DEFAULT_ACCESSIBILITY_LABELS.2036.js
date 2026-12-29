// Metro 2036 · DEFAULT_ACCESSIBILITY_LABELS
module.exports = function(H) {
  // F2037
  function make2037(env) {
    return H.capture(function module2036(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      const global_Object2 = H.globalValue("Object");
      const get_defineProperty2 = global_Object2.defineProperty;
      const value2 = {enumerable: true, get: null};
      value2.get = make14400(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "DEFAULT_ACCESSIBILITY_LABELS", value2]);
      const global_Object3 = H.globalValue("Object");
      const get_defineProperty3 = global_Object3.defineProperty;
      const value3 = {enumerable: true, get: null};
      value3.get = make14401(scope);
      Reflect.apply(get_defineProperty3, global_Object3, [exports, "EnrichedMarkdownText", value3]);
      const global_Object4 = H.globalValue("Object");
      const get_defineProperty4 = global_Object4.defineProperty;
      const value4 = {enumerable: true, get: null};
      value4.get = make14402(scope);
      Reflect.apply(get_defineProperty4, global_Object4, [exports, "EnrichedMarkdownTextInput", value4]);
      const global_Object5 = H.globalValue("Object");
      const get_defineProperty5 = global_Object5.defineProperty;
      const value5 = {enumerable: true, get: null};
      value5.get = make14403(scope);
      Reflect.apply(get_defineProperty5, global_Object5, [exports, "resolveAccessibilityLabels", value5]);
      const value6 = dependencies[2];
      const imported = metroRequire(value6);
      const get_default = imported.default;
      const value7 = dependencies[3];
      const imported2 = metroRequire(value7);
      const value8 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value8;
      return void 0;
    }, env);
  }

  // F14400 · get
  function make14400(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.DEFAULT_ACCESSIBILITY_LABELS;
    }, env);
  }

  // F14401 · get
  function make14401(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[2];
      return value.default;
    }, env);
  }

  // F14402 · get
  function make14402(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.EnrichedMarkdownTextInput;
    }, env);
  }

  // F14403 · get
  function make14403(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.resolveAccessibilityLabels;
    }, env);
  }

  return make2037(void 0);
};
