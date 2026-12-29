// Metro 984 · RNSVGTextPath
module.exports = function(H) {
  // F985
  function make985(env) {
    return H.capture(function module984(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      const value4 = {uiViewClassName: "RNSVGTextPath", directEventTypes: null, validAttributes: null};
      const value5 = {topSvgLayout: null};
      const value6 = {registrationName: "onSvgLayout"};
      value5.topSvgLayout = value6;
      value4.directEventTypes = value5;
      const value7 = {name: true, opacity: true, matrix: true, mask: true, markerStart: true, markerMid: true, markerEnd: true, clipPath: true, clipRule: true, responsible: true, display: true, pointerEvents: true, color: null, fill: true, fillOpacity: true, fillRule: true, stroke: true, strokeOpacity: true, strokeWidth: true, strokeLinecap: true, strokeLinejoin: true, strokeDasharray: true, strokeDashoffset: true, strokeMiterlimit: true, vectorEffect: true, propList: true, filter: true, fontSize: true, fontWeight: true, font: true, dx: true, dy: true, x: true, y: true, rotate: true, inlineSize: true, textLength: true, baselineShift: true, lengthAdjust: true, alignmentBaseline: true, verticalAlign: true, href: true, side: true, method: true, midLine: true, spacing: true, startOffset: true};
      const value8 = dependencies[2];
      const imported2 = metroRequire(value8);
      const get_colorAttribute = imported2.colorAttribute;
      value7.color = get_colorAttribute;
      const value9 = dependencies[2];
      const imported3 = metroRequire(value9);
      const get_ConditionallyIgnoredEventHandlers = imported3.ConditionallyIgnoredEventHandlers;
      const value10 = {onSvgLayout: true};
      const value11 = Reflect.apply(get_ConditionallyIgnoredEventHandlers, imported3, [value10]);
      H.spread(value7, value11);
      value4.validAttributes = value7;
      exports.__INTERNAL_VIEW_CONFIG = value4;
      scope[0] = value4;
      const get_get = get_NativeComponentRegistry.get;
      const value12 = make7724(scope);
      const value13 = Reflect.apply(get_get, get_NativeComponentRegistry, ["RNSVGTextPath", value12]);
      exports.default = value13;
      return void 0;
    }, env);
  }

  // F7724
  function make7724(env) {
    return H.capture(function fn7724() {
      return env[0];
    }, env);
  }

  return make985(void 0);
};
