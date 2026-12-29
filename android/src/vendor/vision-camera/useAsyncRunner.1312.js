// Metro 1312 · useAsyncRunner
module.exports = function(H) {
  // F1313
  function make1313(env) {
    return H.capture(function module1312(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useAsyncRunner = make9963(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F9963 · useAsyncRunner
  function make9963(env) {
    return H.capture(function useAsyncRunner() {
      const value = env[2];
      const get_useMemo = value.useMemo;
      const value2 = [];
      const value3 = make22394(env);
      return get_useMemo(value3, value2);
    }, env);
  }

  // F22394
  function make22394(env) {
    return H.capture(function fn22394() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_VisionCameraWorkletsProxy = value4.VisionCameraWorkletsProxy;
      const get_createAsyncRunner = get_VisionCameraWorkletsProxy.createAsyncRunner;
      return Reflect.apply(get_createAsyncRunner, get_VisionCameraWorkletsProxy, []);
    }, env);
  }

  return make1313(void 0);
};
