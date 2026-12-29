// Metro 191 · HeadlessJsTaskError
module.exports = function(H) {
  // F192
  function make192(env) {
    return H.capture(function module191(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      const global_Error = H.globalValue("Error");
      const value2 = H.derived(make4445(scope), global_Error);
      scope[0] = value2;
      exports.default = value2;
      return void 0;
    }, env);
  }

  // F4445 · HeadlessJsTaskError
  function make4445(env) {
    return H.capture(function HeadlessJsTaskError() {
      "use strict";
      const value = env[0];
      const value2 = H.proto(value);
      const get_target = new.target;
      return Reflect.construct(value2, arguments, get_target);
    }, env);
  }

  return make192(void 0);
};
