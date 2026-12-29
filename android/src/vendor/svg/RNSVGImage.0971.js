// Metro 971 · RNSVGImage
module.exports = function(H) {
  // F972
  function make972(env) {
    return H.capture(function module971(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      const get_Image = imported.Image;
      const get_NativeComponentRegistry = imported.NativeComponentRegistry;
      const value4 = {uiViewClassName: "RNSVGImage", directEventTypes: null, validAttributes: null};
      const value5 = {topLoad: null, topSvgLayout: null};
      const value6 = {registrationName: "onLoad"};
      value5.topLoad = value6;
      const value7 = {registrationName: "onSvgLayout"};
      value5.topSvgLayout = value7;
      value4.directEventTypes = value5;
      const value8 = {name: true, opacity: true, matrix: true, mask: true, markerStart: true, markerMid: true, markerEnd: true, clipPath: true, clipRule: true, responsible: true, display: true, pointerEvents: true, color: null, fill: true, fillOpacity: true, fillRule: true, stroke: true, strokeOpacity: true, strokeWidth: true, strokeLinecap: true, strokeLinejoin: true, strokeDasharray: true, strokeDashoffset: true, strokeMiterlimit: true, vectorEffect: true, propList: true, filter: true, x: true, y: true, width: true, height: true, src: null, align: true, meetOrSlice: true};
      const value9 = dependencies[2];
      const imported2 = metroRequire(value9);
      const get_colorAttribute = imported2.colorAttribute;
      value8.color = get_colorAttribute;
      const value10 = {process: null};
      const get_resolveAssetSource = get_Image.resolveAssetSource;
      value10.process = get_resolveAssetSource;
      value8.src = value10;
      const value11 = dependencies[2];
      const imported3 = metroRequire(value11);
      const get_ConditionallyIgnoredEventHandlers = imported3.ConditionallyIgnoredEventHandlers;
      const value12 = {onLoad: true, onSvgLayout: true};
      const value13 = Reflect.apply(get_ConditionallyIgnoredEventHandlers, imported3, [value12]);
      H.spread(value8, value13);
      value4.validAttributes = value8;
      exports.__INTERNAL_VIEW_CONFIG = value4;
      scope[0] = value4;
      const get_get = get_NativeComponentRegistry.get;
      const value14 = make7711(scope);
      const value15 = Reflect.apply(get_get, get_NativeComponentRegistry, ["RNSVGImage", value14]);
      exports.default = value15;
      return void 0;
    }, env);
  }

  // F7711
  function make7711(env) {
    return H.capture(function fn7711() {
      return env[0];
    }, env);
  }

  return make972(void 0);
};
