// Metro 2901 · DockStatusDot
module.exports = function(H) {
  // F2902
  function make2902(env) {
    return H.capture(function module2901(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DOCK_DOT_SIZE = void 0;
      exports.DOCK_GAP = void 0;
      exports.DockStatusDot = make18729(scope);
      exports.dockStyles = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      Reflect.apply(get_default, imported, [imported2]);
      const value4 = dependencies[2];
      const imported3 = metroRequire(value4);
      scope[2] = imported3;
      const value5 = dependencies[3];
      const imported4 = metroRequire(value5);
      scope[3] = imported4;
      exports.DOCK_DOT_SIZE = 8;
      exports.DOCK_GAP = 6;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value6 = {dock: null, panel: null, chevronOpen: null, dot: null, header: null, headerText: null, stackedHeader: null, content: null, title: null, metadata: null, metadataField: null, row: null};
      const value7 = {flexDirection: "row", paddingHorizontal: 2, marginBottom: 6};
      value6.dock = value7;
      const value8 = {flex: 1, borderRadius: 12, borderCurve: "continuous", borderWidth: 1, overflow: "hidden"};
      value6.panel = value8;
      const value9 = {transform: null};
      const value10 = [];
      const value11 = {rotate: "90deg"};
      value10[0] = value11;
      value9.transform = value10;
      value6.chevronOpen = value9;
      const value12 = {width: 8, height: 8, borderRadius: null, flexShrink: 0};
      value12.borderRadius = 4;
      value6.dot = value12;
      const value13 = {flexDirection: "row", alignItems: "center", gap: 6, minHeight: 36, paddingHorizontal: 12};
      value6.header = value13;
      const value14 = {flex: 1, minWidth: 0, fontSize: 12, fontWeight: "500"};
      value6.headerText = value14;
      const value15 = {paddingVertical: 4};
      value6.stackedHeader = value15;
      const value16 = {flex: 1, minWidth: 0, gap: 2};
      value6.content = value16;
      const value17 = {minWidth: 0, fontSize: 12, fontWeight: "500"};
      value6.title = value17;
      const value18 = {flexDirection: "row", flexWrap: "wrap", alignItems: "center", columnGap: 8, rowGap: 2};
      value6.metadata = value18;
      const value19 = {maxWidth: "100%", flexShrink: 1, minWidth: 0};
      value6.metadataField = value19;
      const value20 = {flexDirection: "row", alignItems: "center", gap: 8, minHeight: 36, paddingHorizontal: 12, paddingVertical: 4};
      value6.row = value20;
      const value21 = Reflect.apply(get_create, get_StyleSheet, [value6]);
      exports.dockStyles = value21;
      scope[4] = value21;
      return void 0;
    }, env);
  }

  // F18729 · DockStatusDot
  function make18729(env) {
    return H.capture(function DockStatusDot(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r8 = env;
      r3 = r8[0];
      r2 = r8[1];
      r2 = r2[4];
      r1 = void 0;
      r2 = Reflect.apply(r3, r1, [r2]);
      r2 = r2.c;
      r0 = 2;
      r4 = Reflect.apply(r2, r1, [r0]);
      r2 = arg1;
      r5 = r2.color;
      r2 = r4[0];
      if (!(!(r2 === r5))) {
        r2 = r4[1];
      } else {
        r3 = r8[3];
        r7 = r3.jsx;
        r3 = r8[2];
        r6 = r3.View;
        r3 = {style: null};
        r8 = r8[4];
        r9 = r8.dot;
        r8 = [];
        r8[0] = r9;
        r9 = {backgroundColor: null};
        r9.backgroundColor = r5;
        r8[1] = r9;
        r3.style = r8;
        r3 = Reflect.apply(r7, r1, [r6, r3]);
        r0 = 0;
        r4[r0] = r5;
        r0 = 1;
        r4[r0] = r3;
        r2 = r3;
      }
      return r2;
    }, env);
  }

  return make2902(void 0);
};
