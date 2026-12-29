// Metro 925 · addWhitelistedNativeProps
module.exports = function(H) {
  // F926
  function make926(env) {
    return H.capture(function module925(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.addWhitelistedNativeProps = make7441(void 0);
      exports.addWhitelistedUIProps = make7442(void 0);
      return void 0;
    }, env);
  }

  // F7441 · addWhitelistedNativeProps
  function make7441(env) {
    return H.capture(function addWhitelistedNativeProps(arg1) {
      "use strict";
      return void 0;
    }, env);
  }

  // F7442 · addWhitelistedUIProps
  function make7442(env) {
    return H.capture(function addWhitelistedUIProps(arg1) {
      "use strict";
      return void 0;
    }, env);
  }

  return make926(void 0);
};
