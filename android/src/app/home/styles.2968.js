// Metro 2968 · styles
module.exports = function(H) {
  // F2969
  function make2969(env) {
    return H.capture(function module2968(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.styles = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_StyleSheet = imported.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value3 = {heroHeader: null, headerRight: null, headerTabs: null, headerSpacer: null, flex: null, mainPage: null, mainPageClip: null, middleStack: null, middleLayer: null};
      const value4 = {position: "absolute", top: 0, left: 0, right: 0};
      value3.heroHeader = value4;
      const value5 = {flexDirection: "row", alignItems: "center", gap: 8};
      value3.headerRight = value5;
      const value6 = {flex: 1, alignItems: "center", justifyContent: "center"};
      value3.headerTabs = value6;
      const value7 = {width: null};
      const value8 = dependencies[1];
      const imported2 = metroRequire(value8);
      const get_TOP_BAR_CONTROL_SIZE = imported2.TOP_BAR_CONTROL_SIZE;
      value7.width = get_TOP_BAR_CONTROL_SIZE;
      value3.headerSpacer = value7;
      const value9 = {flex: 1};
      value3.flex = value9;
      const value10 = {flex: 1, backgroundColor: null, borderRadius: null, borderCurve: "continuous", shadowColor: null, shadowOffset: null, shadowOpacity: null, shadowRadius: null, elevation: null};
      const value11 = dependencies[2];
      const imported3 = metroRequire(value11);
      const get_colors = imported3.colors;
      const get_background = get_colors.background;
      value10.backgroundColor = get_background;
      const value12 = dependencies[3];
      const imported4 = metroRequire(value12);
      const get_PAGE_CARD_RADIUS = imported4.PAGE_CARD_RADIUS;
      value10.borderRadius = get_PAGE_CARD_RADIUS;
      const value13 = dependencies[4];
      const imported5 = metroRequire(value13);
      const get_ink = imported5.ink;
      const get_shadow = get_ink.shadow;
      value10.shadowColor = get_shadow;
      const value14 = {width: 0, height: 8};
      value10.shadowOffset = value14;
      const value15 = dependencies[3];
      const imported6 = metroRequire(value15);
      const get_PAGE_CARD_SHADOW_OPACITY = imported6.PAGE_CARD_SHADOW_OPACITY;
      value10.shadowOpacity = get_PAGE_CARD_SHADOW_OPACITY;
      const value16 = dependencies[5];
      const imported7 = metroRequire(value16);
      const get_PAGE_CARD_SHADOW_RADIUS = imported7.PAGE_CARD_SHADOW_RADIUS;
      value10.shadowRadius = get_PAGE_CARD_SHADOW_RADIUS;
      const value17 = dependencies[3];
      const imported8 = metroRequire(value17);
      const get_PAGE_CARD_ELEVATION = imported8.PAGE_CARD_ELEVATION;
      value10.elevation = get_PAGE_CARD_ELEVATION;
      value3.mainPage = value10;
      const value18 = {flex: 1, borderRadius: null, borderCurve: "continuous", overflow: "hidden"};
      const value19 = dependencies[3];
      const imported9 = metroRequire(value19);
      const get_PAGE_CARD_RADIUS2 = imported9.PAGE_CARD_RADIUS;
      value18.borderRadius = get_PAGE_CARD_RADIUS2;
      value3.mainPageClip = value18;
      const value20 = {flex: 1};
      value3.middleStack = value20;
      const value21 = {position: "absolute", top: 0, left: 0, right: 0, bottom: 0};
      value3.middleLayer = value21;
      const value22 = Reflect.apply(get_create, get_StyleSheet, [value3]);
      exports.styles = value22;
      return void 0;
    }, env);
  }

  return make2969(void 0);
};
