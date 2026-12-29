// Metro 261 · requireNativeComponent
module.exports = function(H) {
  // F262
  function make262(env) {
    return H.capture(function module261(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      exports.default = make4660(scope);
      return void 0;
    }, env);
  }

  // F4660 · requireNativeComponent
  function make4660(env) {
    return H.capture(function requireNativeComponent(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_default = value4.default;
      const value5 = make19554(scope);
      return Reflect.apply(get_default, value4, [arg1, value5]);
    }, env);
  }

  // F19554
  function make19554(env) {
    return H.capture(function fn19554() {
      "use strict";
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_default = value4.default;
      const value5 = env[0];
      return Reflect.apply(get_default, value4, [value5]);
    }, env);
  }

  return make262(void 0);
};
