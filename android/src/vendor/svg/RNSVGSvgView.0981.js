// Metro 981 · RNSVGSvgView
module.exports = function(H) {
  // F982
  function make982(env) {
    return H.capture(function module981(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.__INTERNAL_VIEW_CONFIG = void 0;
      exports.default = void 0;
      const value2 = dependencies[0];
      metroRequire(value2);
      const value3 = dependencies[1];
      const imported = metroRequire(value3);
      const get_NativeComponentRegistry = imported.NativeComponentRegistry;
      const value4 = {uiViewClassName: "RNSVGSvgView", validAttributes: null};
      const value5 = {bbWidth: true, bbHeight: true, minX: true, minY: true, vbWidth: true, vbHeight: true, align: true, meetOrSlice: true, color: null, pointerEvents: true, hitSlop: true};
      const value6 = dependencies[2];
      const imported2 = metroRequire(value6);
      const get_colorAttribute = imported2.colorAttribute;
      value5.color = get_colorAttribute;
      value4.validAttributes = value5;
      exports.__INTERNAL_VIEW_CONFIG = value4;
      scope[0] = value4;
      const get_get = get_NativeComponentRegistry.get;
      const value7 = make7721(scope);
      const value8 = Reflect.apply(get_get, get_NativeComponentRegistry, ["RNSVGSvgView", value7]);
      exports.default = value8;
      return void 0;
    }, env);
  }

  // F7721
  function make7721(env) {
    return H.capture(function fn7721() {
      return env[0];
    }, env);
  }

  return make982(void 0);
};
