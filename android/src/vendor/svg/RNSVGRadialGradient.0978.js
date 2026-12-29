// Metro 978 · RNSVGRadialGradient
module.exports = function(H) {
  // F979
  function make979(env) {
    return H.capture(function module978(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      const value4 = {uiViewClassName: "RNSVGRadialGradient", validAttributes: null};
      const value5 = {name: true, opacity: true, matrix: true, mask: true, markerStart: true, markerMid: true, markerEnd: true, clipPath: true, clipRule: true, responsible: true, display: true, pointerEvents: true, fx: true, fy: true, cx: true, cy: true, rx: true, ry: true, gradient: true, gradientUnits: true, gradientTransform: true};
      value4.validAttributes = value5;
      exports.__INTERNAL_VIEW_CONFIG = value4;
      scope[0] = value4;
      const get_get = get_NativeComponentRegistry.get;
      const value6 = make7718(scope);
      const value7 = Reflect.apply(get_get, get_NativeComponentRegistry, ["RNSVGRadialGradient", value6]);
      exports.default = value7;
      return void 0;
    }, env);
  }

  // F7718
  function make7718(env) {
    return H.capture(function fn7718() {
      return env[0];
    }, env);
  }

  return make979(void 0);
};
