// Metro 1421 · NativeFrameRendererView
module.exports = function(H) {
  // F1422
  function make1422(env) {
    return H.capture(function module1421(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.NativeFrameRendererView = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_getHostComponent = imported.getHostComponent;
      const value3 = make10008(scope);
      const value4 = get_getHostComponent("FrameRendererView", value3);
      exports.NativeFrameRendererView = value4;
      return void 0;
    }, env);
  }

  // F10008
  function make10008(env) {
    return H.capture(function fn10008() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      return value(value3);
    }, env);
  }

  return make1422(void 0);
};
