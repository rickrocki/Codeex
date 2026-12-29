// Metro 1678 · useDetectorAttachmentGuard
module.exports = function(H) {
  // F1679
  function make1679(env) {
    return H.capture(function module1678(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useDetectorAttachmentGuard = make11735(void 0);
      const value2 = dependencies[0];
      metroRequire(value2);
      const global_Map = H.globalValue("Map");
      Reflect.construct(global_Map, []);
      return void 0;
    }, env);
  }

  // F11735 · useDetectorAttachmentGuard
  function make11735(env) {
    return H.capture(function useDetectorAttachmentGuard(arg1) {
      return void 0;
    }, env);
  }

  return make1679(void 0);
};
