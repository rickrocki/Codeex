// Metro 930 · keyframes
module.exports = function(H) {
  // F931
  function make931(env) {
    return H.capture(function module930(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make7450(scope);
      return void 0;
    }, env);
  }

  // F7450 · keyframes
  function make7450(env) {
    return H.capture(function keyframes(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_CSSKeyframesRuleImpl = value4.CSSKeyframesRuleImpl;
      const value5 = Reflect.construct(get_CSSKeyframesRuleImpl, [arg1]);
      return H.isObject(value5) ? value5 : void 0;
    }, env);
  }

  return make931(void 0);
};
