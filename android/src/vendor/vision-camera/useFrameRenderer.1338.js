// Metro 1338 · useFrameRenderer
module.exports = function(H) {
  // F1339
  function make1339(env) {
    return H.capture(function module1338(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useFrameRenderer = make9994(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F9994 · useFrameRenderer
  function make9994(env) {
    return H.capture(function useFrameRenderer() {
      const value = env[2];
      const get_useMemo = value.useMemo;
      const value2 = [];
      const value3 = make22442(env);
      return get_useMemo(value3, value2);
    }, env);
  }

  // F22442
  function make22442(env) {
    return H.capture(function fn22442() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_VisionCamera = value4.VisionCamera;
      const get_createFrameRenderer = get_VisionCamera.createFrameRenderer;
      return Reflect.apply(get_createFrameRenderer, get_VisionCamera, []);
    }, env);
  }

  return make1339(void 0);
};
