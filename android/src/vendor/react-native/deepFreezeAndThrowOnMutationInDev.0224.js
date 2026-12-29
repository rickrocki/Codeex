// Metro 224 · deepFreezeAndThrowOnMutationInDev
module.exports = function(H) {
  // F225
  function make225(env) {
    return H.capture(function module224(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      exports.default = make4560(void 0);
      return void 0;
    }, env);
  }

  // F4560 · deepFreezeAndThrowOnMutationInDev
  function make4560(env) {
    return H.capture(function deepFreezeAndThrowOnMutationInDev(arg1) {
      "use strict";
      return arg1;
    }, env);
  }

  return make225(void 0);
};
