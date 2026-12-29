// Metro 373 · RCTScrollView
module.exports = function(H) {
  // F374
  function make374(env) {
    return H.capture(function module373(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      Reflect.apply(get_default2, imported3, [imported4]);
      const value7 = {uiViewClassName: "RCTScrollView", bubblingEventTypes: null, directEventTypes: null, validAttributes: null};
      const value8 = {};
      value7.bubblingEventTypes = value8;
      const value9 = {topMomentumScrollBegin: null, topMomentumScrollEnd: null, topScroll: null, topScrollBeginDrag: null, topScrollEndDrag: null};
      const value10 = {registrationName: "onMomentumScrollBegin"};
      value9.topMomentumScrollBegin = value10;
      const value11 = {registrationName: "onMomentumScrollEnd"};
      value9.topMomentumScrollEnd = value11;
      const value12 = {registrationName: "onScroll"};
      value9.topScroll = value12;
      const value13 = {registrationName: "onScrollBeginDrag"};
      value9.topScrollBeginDrag = value13;
      const value14 = {registrationName: "onScrollEndDrag"};
      value9.topScrollEndDrag = value14;
      value7.directEventTypes = value9;
      const value15 = {contentOffset: null, decelerationRate: true, disableIntervalMomentum: true, maintainVisibleContentPosition: true, pagingEnabled: true, scrollEnabled: true, showsVerticalScrollIndicator: true, snapToAlignment: true, snapToEnd: true, snapToInterval: true, snapToOffsets: true, snapToStart: true, borderBottomLeftRadius: true, borderBottomRightRadius: true, sendMomentumEvents: true, borderRadius: true, nestedScrollEnabled: true, scrollEventThrottle: true, borderStyle: true, borderRightColor: null, borderColor: null, borderBottomColor: null, persistentScrollbar: true, horizontal: true, endFillColor: null, fadingEdgeLength: true, overScrollMode: true, borderTopLeftRadius: true, scrollPerfTag: true, borderTopColor: null, removeClippedSubviews: true, borderTopRightRadius: true, borderLeftColor: null, pointerEvents: true, isInvertedVirtualizedList: true, scrollsChildToFocus: true};
      const value16 = {diff: null};
      const value17 = dependencies[4];
      const imported5 = metroRequire(value17);
      const get_default3 = imported5.default;
      value16.diff = get_default3;
      value15.contentOffset = value16;
      const value18 = dependencies[5];
      const imported6 = metroRequire(value18);
      const get_colorAttribute = imported6.colorAttribute;
      value15.borderRightColor = get_colorAttribute;
      const value19 = dependencies[5];
      const imported7 = metroRequire(value19);
      const get_colorAttribute2 = imported7.colorAttribute;
      value15.borderColor = get_colorAttribute2;
      const value20 = dependencies[5];
      const imported8 = metroRequire(value20);
      const get_colorAttribute3 = imported8.colorAttribute;
      value15.borderBottomColor = get_colorAttribute3;
      const value21 = dependencies[5];
      const imported9 = metroRequire(value21);
      const get_colorAttribute4 = imported9.colorAttribute;
      value15.endFillColor = get_colorAttribute4;
      const value22 = dependencies[5];
      const imported10 = metroRequire(value22);
      const get_colorAttribute5 = imported10.colorAttribute;
      value15.borderTopColor = get_colorAttribute5;
      const value23 = dependencies[5];
      const imported11 = metroRequire(value23);
      const get_colorAttribute6 = imported11.colorAttribute;
      value15.borderLeftColor = get_colorAttribute6;
      value7.validAttributes = value15;
      exports.__INTERNAL_VIEW_CONFIG = value7;
      scope[0] = value7;
      const get_get = value4.get;
      const value24 = make5305(scope);
      const value25 = Reflect.apply(get_get, value4, ["RCTScrollView", value24]);
      exports.default = value25;
      return void 0;
    }, env);
  }

  // F5305
  function make5305(env) {
    return H.capture(function fn5305() {
      return env[0];
    }, env);
  }

  return make374(void 0);
};
