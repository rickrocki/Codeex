// Metro 980 · RNSVGSvgViewAndroid
module.exports = function(H) {
  // F981
  function make981(env) {
    return H.capture(function module980(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      const value4 = {uiViewClassName: "RNSVGSvgViewAndroid", validAttributes: null};
      const value5 = {bbWidth: true, bbHeight: true, minX: true, minY: true, vbWidth: true, vbHeight: true, align: true, meetOrSlice: true, color: null, pointerEvents: true, hasTVPreferredFocus: true, borderBottomColor: null, nextFocusDown: true, borderRightColor: null, nextFocusRight: true, borderLeftColor: null, borderColor: null, removeClippedSubviews: true, nextFocusForward: true, nextFocusUp: true, accessible: true, borderStartColor: null, borderEndColor: null, focusable: true, nativeBackgroundAndroid: true, nativeForegroundAndroid: true, backfaceVisibility: true, borderStyle: true, needsOffscreenAlphaCompositing: true, hitSlop: true, borderTopColor: null, nextFocusLeft: true, borderBlockColor: null, borderBlockEndColor: null, borderBlockStartColor: null, borderRadius: true, borderTopLeftRadius: true, borderTopRightRadius: true, borderBottomRightRadius: true, borderBottomLeftRadius: true, borderTopStartRadius: true, borderTopEndRadius: true, borderBottomStartRadius: true, borderBottomEndRadius: true, borderEndEndRadius: true, borderEndStartRadius: true, borderStartEndRadius: true, borderStartStartRadius: true};
      const value6 = dependencies[2];
      const imported2 = metroRequire(value6);
      const get_colorAttribute = imported2.colorAttribute;
      value5.color = get_colorAttribute;
      const value7 = dependencies[2];
      const imported3 = metroRequire(value7);
      const get_colorAttribute2 = imported3.colorAttribute;
      value5.borderBottomColor = get_colorAttribute2;
      const value8 = dependencies[2];
      const imported4 = metroRequire(value8);
      const get_colorAttribute3 = imported4.colorAttribute;
      value5.borderRightColor = get_colorAttribute3;
      const value9 = dependencies[2];
      const imported5 = metroRequire(value9);
      const get_colorAttribute4 = imported5.colorAttribute;
      value5.borderLeftColor = get_colorAttribute4;
      const value10 = dependencies[2];
      const imported6 = metroRequire(value10);
      const get_colorAttribute5 = imported6.colorAttribute;
      value5.borderColor = get_colorAttribute5;
      const value11 = dependencies[2];
      const imported7 = metroRequire(value11);
      const get_colorAttribute6 = imported7.colorAttribute;
      value5.borderStartColor = get_colorAttribute6;
      const value12 = dependencies[2];
      const imported8 = metroRequire(value12);
      const get_colorAttribute7 = imported8.colorAttribute;
      value5.borderEndColor = get_colorAttribute7;
      const value13 = dependencies[2];
      const imported9 = metroRequire(value13);
      const get_colorAttribute8 = imported9.colorAttribute;
      value5.borderTopColor = get_colorAttribute8;
      const value14 = dependencies[2];
      const imported10 = metroRequire(value14);
      const get_colorAttribute9 = imported10.colorAttribute;
      value5.borderBlockColor = get_colorAttribute9;
      const value15 = dependencies[2];
      const imported11 = metroRequire(value15);
      const get_colorAttribute10 = imported11.colorAttribute;
      value5.borderBlockEndColor = get_colorAttribute10;
      const value16 = dependencies[2];
      const imported12 = metroRequire(value16);
      const get_colorAttribute11 = imported12.colorAttribute;
      value5.borderBlockStartColor = get_colorAttribute11;
      value4.validAttributes = value5;
      exports.__INTERNAL_VIEW_CONFIG = value4;
      scope[0] = value4;
      const get_get = get_NativeComponentRegistry.get;
      const value17 = make7720(scope);
      const value18 = Reflect.apply(get_get, get_NativeComponentRegistry, ["RNSVGSvgViewAndroid", value17]);
      exports.default = value18;
      return void 0;
    }, env);
  }

  // F7720
  function make7720(env) {
    return H.capture(function fn7720() {
      return env[0];
    }, env);
  }

  return make981(void 0);
};
