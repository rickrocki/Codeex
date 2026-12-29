// Metro 2353 · styles
module.exports = function(H) {
  // F2354
  function make2354(env) {
    return H.capture(function module2353(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ROW_HEIGHT = void 0;
      exports.ROW_PRESS_PADDING = void 0;
      exports.styles = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      exports.ROW_HEIGHT = 32;
      exports.ROW_PRESS_PADDING = 8;
      const get_StyleSheet = imported.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value3 = {row: null, rowPress: null, title: null, titleFlush: null, titleStack: null, titleOnStack: null, titleCaption: null, titleCaptionFlush: null, rowActions: null, actionsGap: null, rowActionBtn: null, selectSlot: null, pinIndicator: null, pinPress: null, branchIndicator: null, time: null};
      const value4 = {flexDirection: "row", alignItems: "stretch", height: 32, borderRadius: 8, overflow: "hidden"};
      value3.row = value4;
      const value5 = {flex: 1, flexDirection: "row", alignItems: "center", paddingHorizontal: 8};
      value3.rowPress = value5;
      const value6 = {flex: 1, minWidth: 0, marginLeft: 4, marginRight: 6, fontSize: 14, lineHeight: 20};
      value3.title = value6;
      const value7 = {marginLeft: 0};
      value3.titleFlush = value7;
      const value8 = {flex: 1, minWidth: 0, justifyContent: "center"};
      value3.titleStack = value8;
      const value9 = {flex: 0};
      value3.titleOnStack = value9;
      const value10 = {marginLeft: 4, marginRight: 6, fontSize: 10, lineHeight: 12};
      value3.titleCaption = value10;
      const value11 = {marginLeft: 0};
      value3.titleCaptionFlush = value11;
      const value12 = {position: "absolute", top: 0, bottom: 0, right: 0, flexDirection: "row", alignItems: "center", gap: 10, paddingRight: 8, zIndex: 1};
      value3.rowActions = value12;
      const value13 = {width: 80, height: 20};
      value3.actionsGap = value13;
      const value14 = {width: 20, height: 20, borderRadius: 4, alignItems: "center", justifyContent: "center"};
      value3.rowActionBtn = value14;
      const value15 = {width: 16, height: 20, alignItems: "center", justifyContent: "center"};
      value3.selectSlot = value15;
      const value16 = {width: 16, height: 20, marginLeft: 6, alignItems: "center", justifyContent: "center"};
      value3.pinIndicator = value16;
      const value17 = {position: "absolute", top: null, right: 6, width: 20, height: 20, borderRadius: 4, alignItems: "center", justifyContent: "center", zIndex: 1};
      value17.top = 6;
      value3.pinPress = value17;
      const value18 = {width: 16, height: 20, marginLeft: 6, alignItems: "center", justifyContent: "center"};
      value3.branchIndicator = value18;
      const value19 = {fontSize: 12, lineHeight: 20};
      value3.time = value19;
      const value20 = Reflect.apply(get_create, get_StyleSheet, [value3]);
      exports.styles = value20;
      return void 0;
    }, env);
  }

  return make2354(void 0);
};
