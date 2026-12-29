// Metro 1108 · CanceledFetchError
module.exports = function(H) {
  // F1109
  function make1109(env) {
    return H.capture(function module1108(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      scope[0] = "ReactNativeBlobUtilCanceledFetch";
      const global_Error = H.globalValue("Error");
      const value2 = H.derived(make8245(scope), global_Error);
      scope[1] = value2;
      exports.default = value2;
      return void 0;
    }, env);
  }

  // F8245 · CanceledFetchError
  function make8245(env) {
    return H.capture(function CanceledFetchError(arg1) {
      "use strict";
      const get_target = new.target;
      const value = env[1];
      const value2 = H.proto(value);
      const value3 = Reflect.construct(value2, [arg1], get_target);
      const value4 = H.isObject(value3) ? value3 : void 0;
      const get_EMPTY = H.EMPTY;
      if (get_EMPTY !== H.EMPTY) H.invalid('Repeated super call');
      const value5 = env[0];
      value4.name = value5;
      value4.code = "ECANCELED";
      return value4;
    }, env);
  }

  return make1109(void 0);
};
