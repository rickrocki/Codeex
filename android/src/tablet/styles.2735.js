// Metro 2735 · styles
module.exports = function(H) {
  // F2736
  function make2736(env) {
    return H.capture(function module2735(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.styles = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_StyleSheet = imported.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value3 = {viewport: null, track: null, content: null, rightColumn: null, rightCollapsed: null, sidebarCollapsed: null, sidebarSlot: null, handle: null};
      const value4 = {flex: 1, overflow: "hidden"};
      value3.viewport = value4;
      const value5 = {height: "100%", flexDirection: "row"};
      value3.track = value5;
      const value6 = {height: "100%", zIndex: 1};
      value3.content = value6;
      const value7 = {height: "100%", overflow: "hidden"};
      value3.rightColumn = value7;
      const value8 = {height: "100%", width: 0, overflow: "hidden"};
      value3.rightCollapsed = value8;
      const value9 = {height: "100%", width: 0, flexDirection: "row"};
      value3.sidebarCollapsed = value9;
      const value10 = {height: "100%", flexDirection: "row"};
      value3.sidebarSlot = value10;
      const value11 = {position: "absolute", top: "50%", right: null, height: null, width: null, marginTop: null, alignItems: "center", justifyContent: "center", zIndex: 2};
      const value12 = dependencies[1];
      const imported2 = metroRequire(value12);
      const get_HANDLE_HIT_W = imported2.HANDLE_HIT_W;
      const value13 = -get_HANDLE_HIT_W;
      const value14 = value13 / 2;
      value11.right = value14;
      const value15 = dependencies[1];
      const imported3 = metroRequire(value15);
      const get_HANDLE_HIT_H = imported3.HANDLE_HIT_H;
      value11.height = get_HANDLE_HIT_H;
      const value16 = dependencies[1];
      const imported4 = metroRequire(value16);
      const get_HANDLE_HIT_W2 = imported4.HANDLE_HIT_W;
      value11.width = get_HANDLE_HIT_W2;
      const value17 = dependencies[1];
      const imported5 = metroRequire(value17);
      const get_HANDLE_HIT_H2 = imported5.HANDLE_HIT_H;
      const value18 = -get_HANDLE_HIT_H2;
      const value19 = value18 / 2;
      value11.marginTop = value19;
      value3.handle = value11;
      const value20 = Reflect.apply(get_create, get_StyleSheet, [value3]);
      exports.styles = value20;
      return void 0;
    }, env);
  }

  return make2736(void 0);
};
