// Metro 1289 · VisionCamera
module.exports = function(H) {
  // F1290
  function make1290(env) {
    return H.capture(function module1289(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.VisionCamera = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_NitroModules = imported.NitroModules;
      const get_createHybridObject = get_NitroModules.createHybridObject;
      const value3 = Reflect.apply(get_createHybridObject, get_NitroModules, ["CameraFactory"]);
      exports.VisionCamera = value3;
      return void 0;
    }, env);
  }

  return make1290(void 0);
};
