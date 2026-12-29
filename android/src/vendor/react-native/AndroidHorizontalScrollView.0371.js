// Metro 371 · AndroidHorizontalScrollView
module.exports = function(H) {
  // F372
  function make372(env) {
    return H.capture(function module371(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.__INTERNAL_VIEW_CONFIG = void 0;
      exports.default = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      const value5 = {uiViewClassName: "AndroidHorizontalScrollView", bubblingEventTypes: null, directEventTypes: null, validAttributes: null};
      const value6 = {};
      value5.bubblingEventTypes = value6;
      const value7 = {};
      value5.directEventTypes = value7;
      const value8 = {decelerationRate: true, disableIntervalMomentum: true, maintainVisibleContentPosition: true, endFillColor: null, fadingEdgeLength: true, nestedScrollEnabled: true, overScrollMode: true, pagingEnabled: true, persistentScrollbar: true, horizontal: true, scrollEnabled: true, scrollEventThrottle: true, scrollPerfTag: true, sendMomentumEvents: true, showsHorizontalScrollIndicator: true, snapToAlignment: true, snapToEnd: true, snapToInterval: true, snapToStart: true, snapToOffsets: true, contentOffset: true, borderBottomLeftRadius: true, borderBottomRightRadius: true, borderRadius: true, borderStyle: true, borderRightColor: null, borderColor: null, borderBottomColor: null, borderTopLeftRadius: true, borderTopColor: null, removeClippedSubviews: true, borderTopRightRadius: true, borderLeftColor: null, pointerEvents: true, scrollsChildToFocus: true};
      const value9 = dependencies[2];
      const imported3 = metroRequire(value9);
      const get_colorAttribute = imported3.colorAttribute;
      value8.endFillColor = get_colorAttribute;
      const value10 = dependencies[2];
      const imported4 = metroRequire(value10);
      const get_colorAttribute2 = imported4.colorAttribute;
      value8.borderRightColor = get_colorAttribute2;
      const value11 = dependencies[2];
      const imported5 = metroRequire(value11);
      const get_colorAttribute3 = imported5.colorAttribute;
      value8.borderColor = get_colorAttribute3;
      const value12 = dependencies[2];
      const imported6 = metroRequire(value12);
      const get_colorAttribute4 = imported6.colorAttribute;
      value8.borderBottomColor = get_colorAttribute4;
      const value13 = dependencies[2];
      const imported7 = metroRequire(value13);
      const get_colorAttribute5 = imported7.colorAttribute;
      value8.borderTopColor = get_colorAttribute5;
      const value14 = dependencies[2];
      const imported8 = metroRequire(value14);
      const get_colorAttribute6 = imported8.colorAttribute;
      value8.borderLeftColor = get_colorAttribute6;
      value5.validAttributes = value8;
      exports.__INTERNAL_VIEW_CONFIG = value5;
      scope[0] = value5;
      const get_get = value4.get;
      const value15 = make5303(scope);
      const value16 = Reflect.apply(get_get, value4, ["AndroidHorizontalScrollView", value15]);
      exports.default = value16;
      return void 0;
    }, env);
  }

  // F5303
  function make5303(env) {
    return H.capture(function fn5303() {
      return env[0];
    }, env);
  }

  return make372(void 0);
};
