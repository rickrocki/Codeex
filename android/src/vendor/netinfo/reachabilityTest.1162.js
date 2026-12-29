// Metro 1162 · reachabilityTest
module.exports = function(H) {
  // F1163
  function make1163(env) {
    return H.capture(function module1162(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      const value2 = {reachabilityUrl: "https://clients3.google.com/generate_204", reachabilityMethod: "HEAD", reachabilityHeaders: null, reachabilityTest: null, reachabilityShortTimeout: 5000, reachabilityLongTimeout: 60000, reachabilityRequestTimeout: 15000, reachabilityShouldRun: null, shouldFetchWiFiSSID: false, useNativeReachability: true};
      const value3 = {};
      value2.reachabilityHeaders = value3;
      value2.reachabilityTest = make8897(void 0);
      value2.reachabilityShouldRun = make8898(void 0);
      exports.default = value2;
      return void 0;
    }, env);
  }

  // F8897 · reachabilityTest
  function make8897(env) {
    return H.capture(function reachabilityTest(arg1) {
      const global_Promise = H.globalValue("Promise");
      const get_resolve = global_Promise.resolve;
      const get_status = arg1.status;
      const value = get_status === 204;
      return Reflect.apply(get_resolve, global_Promise, [value]);
    }, env);
  }

  // F8898 · reachabilityShouldRun
  function make8898(env) {
    return H.capture(function reachabilityShouldRun() {
      return true;
    }, env);
  }

  return make1163(void 0);
};
