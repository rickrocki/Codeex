// Metro 500 · AsyncStorageError
module.exports = function(H) {
  // F501
  function make501(env) {
    return H.capture(function module500(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      value2.get = make5652(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "AsyncStorageError", value2]);
      const global_Object3 = H.globalValue("Object");
      const get_defineProperty3 = global_Object3.defineProperty;
      const value3 = {enumerable: true, get: null};
      value3.get = make5653(scope);
      Reflect.apply(get_defineProperty3, global_Object3, [exports, "createAsyncStorage", value3]);
      exports.default = void 0;
      const value4 = dependencies[1];
      const imported = metroRequire(value4);
      const get_getLegacyStorage = imported.getLegacyStorage;
      const value5 = get_getLegacyStorage();
      exports.default = value5;
      return void 0;
    }, env);
  }

  // F5652 · get
  function make5652(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.AsyncStorageError;
    }, env);
  }

  // F5653 · get
  function make5653(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.createAsyncStorage;
    }, env);
  }

  return make501(void 0);
};
