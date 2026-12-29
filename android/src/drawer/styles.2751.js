// Metro 2751 · styles
module.exports = function(H) {
  // F2752
  function make2752(env) {
    return H.capture(function module2751(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.styles = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_StyleSheet = imported.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value3 = {root: null, rootCollapsed: null, drawerFill: null, drawerHidden: null, renameInput: null, renameActions: null, renameGhost: null, renameGhostText: null, renamePrimary: null, renamePrimaryText: null, saveBtnDisabled: null};
      const value4 = {flexDirection: "row", overflow: "hidden", borderRightWidth: 0};
      value3.root = value4;
      const value5 = {width: 0};
      value3.rootCollapsed = value5;
      const value6 = {flex: 1};
      value3.drawerFill = value6;
      const value7 = {opacity: 0};
      value3.drawerHidden = value7;
      const value8 = {borderRadius: 10, paddingHorizontal: 12, paddingVertical: 11, fontSize: 15, marginHorizontal: 4};
      value3.renameInput = value8;
      const value9 = {flexDirection: "row", gap: 10, marginTop: 14, padding: 4};
      value3.renameActions = value9;
      const value10 = {flex: 1, borderRadius: 12, borderCurve: "continuous", paddingVertical: 12, alignItems: "center"};
      value3.renameGhost = value10;
      const value11 = {fontSize: 15, fontWeight: "600"};
      value3.renameGhostText = value11;
      const value12 = {flex: 2, borderRadius: 12, borderCurve: "continuous", paddingVertical: 12, alignItems: "center"};
      value3.renamePrimary = value12;
      const value13 = {fontSize: 15, fontWeight: "600"};
      value3.renamePrimaryText = value13;
      const value14 = {opacity: 0.5};
      value3.saveBtnDisabled = value14;
      const value15 = Reflect.apply(get_create, get_StyleSheet, [value3]);
      exports.styles = value15;
      return void 0;
    }, env);
  }

  return make2752(void 0);
};
