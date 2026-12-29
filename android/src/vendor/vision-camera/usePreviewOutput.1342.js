// Metro 1342 · usePreviewOutput
module.exports = function(H) {
  // F1343
  function make1343(env) {
    return H.capture(function module1342(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.usePreviewOutput = make10001(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F10001 · usePreviewOutput
  function make10001(env) {
    return H.capture(function usePreviewOutput() {
      const value = env[2];
      const get_useMemo = value.useMemo;
      const value2 = [];
      const value3 = make22447(env);
      return get_useMemo(value3, value2);
    }, env);
  }

  // F22447
  function make22447(env) {
    return H.capture(function fn22447() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_VisionCamera = value4.VisionCamera;
      const get_createPreviewOutput = get_VisionCamera.createPreviewOutput;
      return Reflect.apply(get_createPreviewOutput, get_VisionCamera, []);
    }, env);
  }

  return make1343(void 0);
};
