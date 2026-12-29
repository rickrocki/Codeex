// Metro 2803 · DrawerAgentFooter
module.exports = function(H) {
  // F2804
  function make2804(env) {
    return H.capture(function module2803(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[10] = make18358(scope);
      scope[11] = make18359(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DrawerAgentFooter = make18357(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[3] = imported3;
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      const get_default2 = imported4.default;
      const value7 = dependencies[4];
      const imported5 = metroRequire(value7);
      const value8 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[4] = value8;
      const value9 = dependencies[3];
      const imported6 = metroRequire(value9);
      const get_default3 = imported6.default;
      const value10 = dependencies[5];
      const imported7 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[5] = value11;
      const value12 = dependencies[6];
      const imported8 = metroRequire(value12);
      scope[6] = imported8;
      scope[7] = 28;
      scope[8] = 14;
      scope[9] = 8;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value13 = {footer: null, bar: null, accountRow: null, identity: null, identitySpacer: null, texts: null, name: null, iconBtn: null};
      const value14 = {flexDirection: "column"};
      value13.footer = value14;
      const value15 = {paddingTop: 8, paddingBottom: 8};
      value13.bar = value15;
      const value16 = {flexDirection: "row", alignItems: "center", gap: 8};
      value13.accountRow = value16;
      const value17 = {flex: 1, minWidth: 0, flexDirection: "row", alignItems: "center", gap: 10, paddingVertical: 2, borderRadius: 8};
      value13.identity = value17;
      const value18 = {flex: 1, minWidth: 0};
      value13.identitySpacer = value18;
      const value19 = {flex: 1, minWidth: 0};
      value13.texts = value19;
      const value20 = {fontSize: 14, fontWeight: "600", lineHeight: 19};
      value13.name = value20;
      const value21 = {width: 28, height: 28, borderRadius: 14, borderCurve: "continuous", alignItems: "center", justifyContent: "center"};
      value13.iconBtn = value21;
      const value22 = Reflect.apply(get_create, get_StyleSheet, [value13]);
      scope[12] = value22;
      return void 0;
    }, env);
  }

  // F18357 · DrawerAgentFooter
  function make18357(env) {
    return H.capture(function DrawerAgentFooter(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51;
      r1 = env;
      r2 = arg1;
      r0 = void 0;
      r3 = [];
      r4 = r1[2];
      r3[0] = r4;
      r4 = r1[3];
      r3[1] = r4;
      r5 = r1[0];
      r6 = r1[1];
      r4 = r6[9];
      r4 = Reflect.apply(r5, r0, [r4]);
      r3[2] = r4;
      r4 = r6[8];
      r4 = Reflect.apply(r5, r0, [r4]);
      r3[3] = r4;
      r4 = r6[19];
      r4 = Reflect.apply(r5, r0, [r4]);
      r3[4] = r4;
      r4 = r6[13];
      r4 = Reflect.apply(r5, r0, [r4]);
      r3[5] = r4;
      r4 = r1[10];
      r3[6] = r4;
      r4 = H.pilot.codeexAppearance;
      r3[7] = r4;
      r4 = H.pilot.codeexFooter;
      r4 = Reflect.apply(r4, r0, [r3, r2]);
      return r4;
    }, env);
  }

  // F18358 · _temp2
  function make18358(env) {
    return H.capture(function _temp2() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[21];
      const value4 = value(value3);
      const get_openSettingsHome = value4.openSettingsHome;
      return get_openSettingsHome();
    }, env);
  }

  // F18359 · _temp
  function make18359(env) {
    return H.capture(function _temp() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[11];
      const value4 = value(value3);
      const get_ensureLocalAgentConfigLoaded = value4.ensureLocalAgentConfigLoaded;
      get_ensureLocalAgentConfigLoaded();
      return void 0;
    }, env);
  }

  // F29105 · t6
  function make29105(env) {
    return H.capture(function t6(arg1) {
      var r0, r1, r2, r3, r4;
      r3 = env;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p;
      r0 = r0[12];
      r2 = r0.iconBtn;
      r0 = [];
      r0[0] = r2;
      r2 = {backgroundColor: null};
      r4 = r3[1];
      r4 = r4.border;
      r2.backgroundColor = r4;
      r0[1] = r2;
      if (r1) {
        r2 = {backgroundColor: null};
        r3 = r3[3];
        r3 = r3.hover;
        r2.backgroundColor = r3;
        r1 = r2;
      }
      r0[2] = r1;
      return r0;
    }, env);
  }

  // F29106
  function make29106(env) {
    return H.capture(function fn29106(arg1) {
      const value = env[0];
      const get_nativeEvent = arg1.nativeEvent;
      const get_layout = get_nativeEvent.layout;
      const get_height = get_layout.height;
      return value(get_height);
    }, env);
  }

  // F29107 · t12
  function make29107(env) {
    return H.capture(function t12(arg1) {
      const value = env[2];
      return value(arg1);
    }, env);
  }

  return make2804(void 0);
};
