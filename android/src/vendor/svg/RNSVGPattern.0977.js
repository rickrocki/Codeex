// Metro 977 · RNSVGPattern
module.exports = function(H) {
  // F978
  function make978(env) {
    return H.capture(function module977(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      const value4 = {uiViewClassName: "RNSVGPattern", validAttributes: null};
      const value5 = {name: true, opacity: true, matrix: true, mask: true, markerStart: true, markerMid: true, markerEnd: true, clipPath: true, clipRule: true, responsible: true, display: true, pointerEvents: true, color: null, fill: true, fillOpacity: true, fillRule: true, stroke: true, strokeOpacity: true, strokeWidth: true, strokeLinecap: true, strokeLinejoin: true, strokeDasharray: true, strokeDashoffset: true, strokeMiterlimit: true, vectorEffect: true, propList: true, filter: true, fontSize: true, fontWeight: true, font: true, x: true, y: true, height: true, width: true, patternUnits: true, patternContentUnits: true, patternTransform: true, minX: true, minY: true, vbWidth: true, vbHeight: true, align: true, meetOrSlice: true};
      const value6 = dependencies[2];
      const imported2 = metroRequire(value6);
      const get_colorAttribute = imported2.colorAttribute;
      value5.color = get_colorAttribute;
      value4.validAttributes = value5;
      exports.__INTERNAL_VIEW_CONFIG = value4;
      scope[0] = value4;
      const get_get = get_NativeComponentRegistry.get;
      const value7 = make7717(scope);
      const value8 = Reflect.apply(get_get, get_NativeComponentRegistry, ["RNSVGPattern", value7]);
      exports.default = value8;
      return void 0;
    }, env);
  }

  // F7717
  function make7717(env) {
    return H.capture(function fn7717() {
      return env[0];
    }, env);
  }

  return make978(void 0);
};
