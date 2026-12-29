// Metro 1330 · useCameraDeviceFactory
module.exports = function(H) {
  // F1331
  function make1331(env) {
    return H.capture(function module1330(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useCameraDeviceFactory = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_createPromiseHook = imported.createPromiseHook;
      const value3 = make9987(scope);
      const value4 = get_createPromiseHook(value3);
      exports.useCameraDeviceFactory = value4;
      return void 0;
    }, env);
  }

  // F9987
  function make9987(env) {
    return H.capture(function fn9987() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_VisionCamera = value4.VisionCamera;
      const get_createDeviceFactory = get_VisionCamera.createDeviceFactory;
      return Reflect.apply(get_createDeviceFactory, get_VisionCamera, []);
    }, env);
  }

  return make1331(void 0);
};
