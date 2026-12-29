// Metro 813 · CSSKeyframesRuleImpl
module.exports = function(H) {
  // F814
  function make814(env) {
    return H.capture(function module813(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      const global_Object2 = H.globalValue("Object");
      const get_defineProperty2 = global_Object2.defineProperty;
      const value2 = {enumerable: true, get: null};
      value2.get = make7100(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "CSSKeyframesRuleImpl", value2]);
      const global_Object3 = H.globalValue("Object");
      const get_defineProperty3 = global_Object3.defineProperty;
      const value3 = {enumerable: true, get: null};
      value3.get = make7101(scope);
      Reflect.apply(get_defineProperty3, global_Object3, [exports, "cssKeyframesRegistry", value3]);
      const value4 = dependencies[0];
      const imported = metroRequire(value4);
      const get_default = imported.default;
      const value5 = dependencies[1];
      const imported2 = metroRequire(value5);
      const value6 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value6;
      const value7 = dependencies[0];
      const imported3 = metroRequire(value7);
      const get_default2 = imported3.default;
      const value8 = dependencies[2];
      const imported4 = metroRequire(value8);
      const value9 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[1] = value9;
      return void 0;
    }, env);
  }

  // F7100 · get
  function make7100(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[1];
      return value.default;
    }, env);
  }

  // F7101 · get
  function make7101(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      return value.default;
    }, env);
  }

  return make814(void 0);
};
