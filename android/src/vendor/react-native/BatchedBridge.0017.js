// Metro 17 · BatchedBridge
module.exports = function(H) {
  // F18
  function make18(env) {
    return H.capture(function module17(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = Reflect.construct(get_default, []);
      const value4 = H.isObject(value3) ? value3 : void 0;
      const global_Object2 = H.globalValue("Object");
      const get_defineProperty2 = global_Object2.defineProperty;
      const value5 = {configurable: true, value: null};
      value5.value = value4;
      Reflect.apply(get_defineProperty2, global_Object2, [global, "__fbBatchedBridge", value5]);
      exports.default = value4;
      return void 0;
    }, env);
  }

  return make18(void 0);
};
