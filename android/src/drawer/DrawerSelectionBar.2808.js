// Metro 2808 · DrawerSelectionBar
module.exports = function(H) {
  // F2809
  function make2809(env) {
    return H.capture(function module2808(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[6] = make18373(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DrawerSelectionBar = make18372(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      Reflect.apply(get_default, imported, [imported2]);
      const value4 = dependencies[2];
      const imported3 = metroRequire(value4);
      scope[2] = imported3;
      const value5 = dependencies[0];
      const imported4 = metroRequire(value5);
      const get_default2 = imported4.default;
      const value6 = dependencies[3];
      const imported5 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[3] = value7;
      const value8 = dependencies[0];
      const imported6 = metroRequire(value8);
      const get_default3 = imported6.default;
      const value9 = dependencies[4];
      const imported7 = metroRequire(value9);
      const value10 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[4] = value10;
      const value11 = dependencies[5];
      const imported8 = metroRequire(value11);
      scope[5] = imported8;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value12 = {bar: null, label: null, action: null, actionText: null, cancel: null, cancelText: null};
      const value13 = {flexDirection: "row", alignItems: "center", height: 44, marginTop: 8, marginBottom: 4, marginHorizontal: 4, paddingLeft: 12, paddingRight: 4, borderRadius: 14, borderCurve: "continuous", borderWidth: null, shadowColor: null, shadowOpacity: 0.18, shadowRadius: 10, shadowOffset: null, elevation: 4};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value13.borderWidth = get_hairlineWidth;
      const value14 = dependencies[11];
      const imported9 = metroRequire(value14);
      const get_ink = imported9.ink;
      const get_shadow = get_ink.shadow;
      value13.shadowColor = get_shadow;
      const value15 = {width: 0, height: 3};
      value13.shadowOffset = value15;
      value12.bar = value13;
      const value16 = {flex: 1, minWidth: 0, fontSize: 13, lineHeight: 18, marginRight: 8};
      value12.label = value16;
      const value17 = {height: 32, paddingHorizontal: 10, borderRadius: 10, alignItems: "center", justifyContent: "center"};
      value12.action = value17;
      const value18 = {fontSize: 13, lineHeight: 18, fontWeight: "600"};
      value12.actionText = value18;
      const value19 = {height: 32, paddingHorizontal: 10, borderRadius: 10, alignItems: "center", justifyContent: "center"};
      value12.cancel = value19;
      const value20 = {fontSize: 13, lineHeight: 18};
      value12.cancelText = value20;
      const value21 = Reflect.apply(get_create, get_StyleSheet, [value12]);
      scope[7] = value21;
      return void 0;
    }, env);
  }

  // F18372 · DrawerSelectionBar
  function make18372(env) {
    return H.capture(function DrawerSelectionBar(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r3 = H.scope(env);
            r6 = arg1;
            r17 = r4[0];
            r16 = r4[1];
            r5 = r16[6];
            r1 = void 0;
            r5 = Reflect.apply(r17, r1, [r5]);
            r5 = r5.c;
            r0 = 54;
            r5 = Reflect.apply(r5, r1, [r0]);
            r13 = r6.colors;
            r3[0] = r13;
            r8 = r6.palette;
            r3[1] = r8;
            r6 = r16[7];
            r6 = Reflect.apply(r17, r1, [r6]);
            r6 = r6.useT;
            r11 = Reflect.apply(r6, r1, []);
            r6 = r16[8];
            r6 = Reflect.apply(r17, r1, [r6]);
            r6 = r6.useDrawerSelection;
            r7 = Reflect.apply(r6, r1, []);
            r3[2] = r7;
            r6 = r7.active;
            if (r6) { block = 114; continue; }
            r2 = null;
            return r2;
          case 114:
            r9 = r5[0];
            r6 = r7.count;
            if (!(r9 === r6)) { block = 157; continue; }
            r9 = r5[1];
            r6 = r7.kind;
            if (!(r9 === r6)) { block = 157; continue; }
            r6 = r5[2];
            if (!(r6 === r11)) { block = 157; continue; }
            r10 = r5[3];
            block = 282; continue;
          case 157:
            r6 = r7.count;
            r0 = 0;
            if (r6 === r0) { block = 235; continue; }
            r9 = r7.kind;
            r6 = "workspaces";
            if (r9 === r6) { block = 208; continue; }
            r9 = {count: null};
            r6 = r7.count;
            r9.count = r6;
            r6 = "drawer.select.countSessions";
            r6 = Reflect.apply(r11, r1, [r6, r9]);
            block = 233; continue;
          case 208:
            r12 = {count: null};
            r9 = r7.count;
            r12.count = r9;
            r9 = "drawer.select.countWorkspaces";
            r6 = Reflect.apply(r11, r1, [r9, r12]);
          case 233:
            block = 244; continue;
          case 235:
            r9 = "drawer.select.hint";
            r6 = Reflect.apply(r11, r1, [r9]);
          case 244:
            r9 = r7.count;
            r5[r0] = r9;
            r9 = r7.kind;
            r0 = 1;
            r5[r0] = r9;
            r0 = 2;
            r5[r0] = r11;
            r0 = 3;
            r5[r0] = r6;
            r10 = r6;
          case 282:
            r6 = r7.count;
            r0 = 0;
            r2 = r6 === r0;
            r3[3] = r2;
            r6 = r5[4];
            if (!(r6 === r7)) { block = 311; continue; }
            r18 = r5[5];
            block = 333; continue;
          case 311:
            r6 = make29149(r3);
            r0 = 4;
            r5[r0] = r7;
            r0 = 5;
            r5[r0] = r6;
            r18 = r6;
          case 333:
            r6 = r5[6];
            if (!(r6 === r7)) { block = 347; continue; }
            r12 = r5[7];
            block = 369; continue;
          case 347:
            r6 = make29150(r3);
            r0 = 6;
            r5[r0] = r7;
            r0 = 7;
            r5[r0] = r6;
            r12 = r6;
          case 369:
            r9 = r5[8];
            r6 = r7.sessionTargets;
            if (!(r9 === r6)) { block = 389; continue; }
            r9 = r5[9];
            block = 417; continue;
          case 389:
            r6 = make29151(r3);
            r14 = r7.sessionTargets;
            r0 = 8;
            r5[r0] = r14;
            r0 = 9;
            r5[r0] = r6;
            r9 = r6;
          case 417:
            r14 = r5[10];
            r6 = r7.sessionTargets;
            if (!(r14 === r6)) { block = 437; continue; }
            r15 = r5[11];
            block = 465; continue;
          case 437:
            r6 = make29152(r3);
            r14 = r7.sessionTargets;
            r0 = 10;
            r5[r0] = r14;
            r0 = 11;
            r5[r0] = r6;
            r15 = r6;
          case 465:
            r6 = r5[12];
            if (!(r6 === r18)) { block = 527; continue; }
            r6 = r5[13];
            if (!(r6 === r15)) { block = 527; continue; }
            r6 = r5[14];
            if (!(r6 === r12)) { block = 527; continue; }
            r6 = r5[15];
            if (!(r6 === r9)) { block = 527; continue; }
            r14 = r5[16];
            r6 = r7.kind;
            if (!(r14 === r6)) { block = 527; continue; }
            r6 = r5[17];
            if (!(r6 === r11)) { block = 527; continue; }
            r14 = r5[18];
            block = 734; continue;
          case 527:
            r19 = r7.kind;
            r6 = "workspaces";
            if (r19 === r6) { block = 639; continue; }
            r19 = {key: "tag", label: null, onPress: null};
            r6 = "drawer.select.tag";
            r6 = Reflect.apply(r11, r1, [r6]);
            r19.label = r6;
            r19.onPress = r9;
            r6 = [];
            r6[0] = r19;
            r19 = {key: "read", label: null, onPress: null};
            r20 = "drawer.select.markRead";
            r20 = Reflect.apply(r11, r1, [r20]);
            r19.label = r20;
            r19.onPress = r15;
            r6[1] = r19;
            block = 637; continue;
            r6 = r6;
            r6 = r6;
            r6 = r6;
            r6 = r6;
            r6 = r6;
            r6 = r6;
            r6 = r6;
            r6 = r6;
            r6 = r6;
            r19 = void 0;
          case 637:
            block = 677; continue;
          case 639:
            r20 = {key: "remove", label: null, onPress: null};
            r19 = "drawer.select.remove";
            r19 = Reflect.apply(r11, r1, [r19]);
            r20.label = r19;
            r20.onPress = r12;
            r19 = [];
            r19[0] = r20;
            r6 = r19;
          case 677:
            r0 = 12;
            r5[r0] = r18;
            r0 = 13;
            r5[r0] = r15;
            r0 = 14;
            r5[r0] = r12;
            r0 = 15;
            r5[r0] = r9;
            r7 = r7.kind;
            r0 = 16;
            r5[r0] = r7;
            r0 = 17;
            r5[r0] = r11;
            r0 = 18;
            r5[r0] = r6;
            r14 = r6;
          case 734:
            r7 = r5[19];
            r6 = r13.menuBg;
            if (!(r7 === r6)) { block = 768; continue; }
            r7 = r5[20];
            r6 = r13.menuBorder;
            if (!(r7 === r6)) { block = 768; continue; }
            r7 = r5[21];
            block = 852; continue;
          case 768:
            r6 = r4[7];
            r9 = r6.bar;
            r6 = [];
            r6[0] = r9;
            r9 = {backgroundColor: null, borderColor: null};
            r12 = r13.menuBg;
            r9.backgroundColor = r12;
            r12 = r13.menuBorder;
            r9.borderColor = r12;
            r6[1] = r9;
            r9 = r13.menuBg;
            r0 = 19;
            r5[r0] = r9;
            r9 = r13.menuBorder;
            r0 = 20;
            r5[r0] = r9;
            r0 = 21;
            r5[r0] = r6;
            r7 = r6;
          case 852:
            r9 = r5[22];
            r6 = r8.secondary;
            if (!(r9 === r6)) { block = 872; continue; }
            r12 = r5[23];
            block = 932; continue;
          case 872:
            r6 = r4[7];
            r9 = r6.label;
            r6 = [];
            r6[0] = r9;
            r9 = {color: null};
            r15 = r8.secondary;
            r9.color = r15;
            r6[1] = r9;
            r9 = r8.secondary;
            r0 = 22;
            r5[r0] = r9;
            r0 = 23;
            r5[r0] = r6;
            r12 = r6;
          case 932:
            r6 = r5[24];
            if (!(r6 === r10)) { block = 954; continue; }
            r6 = r5[25];
            if (!(r6 === r12)) { block = 954; continue; }
            r6 = r5[26];
            block = 1020; continue;
          case 954:
            r9 = r4[5];
            r18 = r9.jsx;
            r9 = r4[4];
            r15 = r9.default;
            r9 = {style: null, numberOfLines: 1, children: null};
            r9.style = r12;
            r9.children = r10;
            r9 = Reflect.apply(r18, r1, [r15, r9]);
            r0 = 24;
            r5[r0] = r10;
            r0 = 25;
            r5[r0] = r12;
            r0 = 26;
            r5[r0] = r9;
            r6 = r9;
          case 1020:
            r9 = r5[27];
            if (!(r9 === r14)) { block = 1083; continue; }
            r12 = r5[28];
            r9 = r13.text;
            if (!(r12 === r9)) { block = 1083; continue; }
            r9 = r5[29];
            if (!(r9 === r2)) { block = 1083; continue; }
            r12 = r5[30];
            r9 = r8.hover;
            if (!(r12 === r9)) { block = 1083; continue; }
            r12 = r5[31];
            r9 = r8.tertiary;
            if (!(r12 === r9)) { block = 1083; continue; }
            r9 = r5[32];
            block = 1160; continue;
          case 1083:
            r15 = r14.map;
            r12 = make29153(r3);
            r12 = Reflect.apply(r15, r14, [r12]);
            r0 = 27;
            r5[r0] = r14;
            r13 = r13.text;
            r0 = 28;
            r5[r0] = r13;
            r0 = 29;
            r5[r0] = r2;
            r13 = r8.hover;
            r0 = 30;
            r5[r0] = r13;
            r13 = r8.tertiary;
            r0 = 31;
            r5[r0] = r13;
            r0 = 32;
            r5[r0] = r12;
            r9 = r12;
          case 1160:
            r12 = r5[33];
            if (!(r12 === r11)) { block = 1174; continue; }
            r13 = r5[34];
            block = 1200; continue;
          case 1174:
            r12 = "drawer.select.cancel";
            r12 = Reflect.apply(r11, r1, [r12]);
            r0 = 33;
            r5[r0] = r11;
            r0 = 34;
            r5[r0] = r12;
            r13 = r12;
          case 1200:
            r14 = r5[35];
            r12 = r8.hover;
            if (!(r14 === r12)) { block = 1220; continue; }
            r12 = r5[36];
            block = 1248; continue;
          case 1220:
            r3 = make29154(r3);
            r14 = r8.hover;
            r0 = 35;
            r5[r0] = r14;
            r0 = 36;
            r5[r0] = r3;
            r12 = r3;
          case 1248:
            r14 = r5[37];
            r3 = r8.tertiary;
            if (!(r14 === r3)) { block = 1268; continue; }
            r14 = r5[38];
            block = 1329; continue;
          case 1268:
            r3 = r4[7];
            r15 = r3.cancelText;
            r3 = [];
            r3[0] = r15;
            r15 = {color: null};
            r18 = r8.tertiary;
            r15.color = r18;
            r3[1] = r15;
            r8 = r8.tertiary;
            r0 = 37;
            r5[r0] = r8;
            r0 = 38;
            r5[r0] = r3;
            r14 = r3;
          case 1329:
            r3 = r5[39];
            if (!(r3 === r11)) { block = 1343; continue; }
            r8 = r5[40];
            block = 1369; continue;
          case 1343:
            r3 = "drawer.select.cancel";
            r3 = Reflect.apply(r11, r1, [r3]);
            r0 = 39;
            r5[r0] = r11;
            r0 = 40;
            r5[r0] = r3;
            r8 = r3;
          case 1369:
            r3 = r5[41];
            if (!(r3 === r14)) { block = 1391; continue; }
            r3 = r5[42];
            if (!(r3 === r8)) { block = 1391; continue; }
            r11 = r5[43];
            block = 1453; continue;
          case 1391:
            r3 = r4[5];
            r18 = r3.jsx;
            r3 = r4[4];
            r15 = r3.default;
            r3 = {style: null, children: null};
            r3.style = r14;
            r3.children = r8;
            r3 = Reflect.apply(r18, r1, [r15, r3]);
            r0 = 41;
            r5[r0] = r14;
            r0 = 42;
            r5[r0] = r8;
            r0 = 43;
            r5[r0] = r3;
            r11 = r3;
          case 1453:
            r3 = r5[44];
            if (!(r3 === r13)) { block = 1483; continue; }
            r3 = r5[45];
            if (!(r3 === r12)) { block = 1483; continue; }
            r3 = r5[46];
            if (!(r3 === r11)) { block = 1483; continue; }
            r8 = r5[47];
            block = 1579; continue;
          case 1483:
            r3 = r4[5];
            r15 = r3.jsx;
            r3 = r4[3];
            r14 = r3.default;
            r3 = {accessibilityRole: "button", accessibilityLabel: null, style: null, onPress: null, children: null};
            r3.accessibilityLabel = r13;
            r3.style = r12;
            r16 = r16[8];
            r16 = Reflect.apply(r17, r1, [r16]);
            r16 = r16.exitDrawerSelection;
            r3.onPress = r16;
            r3.children = r11;
            r3 = Reflect.apply(r15, r1, [r14, r3]);
            r0 = 44;
            r5[r0] = r13;
            r0 = 45;
            r5[r0] = r12;
            r0 = 46;
            r5[r0] = r11;
            r0 = 47;
            r5[r0] = r3;
            r8 = r3;
          case 1579:
            r3 = r5[48];
            if (!(r3 === r10)) { block = 1625; continue; }
            r3 = r5[49];
            if (!(r3 === r9)) { block = 1625; continue; }
            r3 = r5[50];
            if (!(r3 === r8)) { block = 1625; continue; }
            r3 = r5[51];
            if (!(r3 === r7)) { block = 1625; continue; }
            r3 = r5[52];
            if (!(r3 === r6)) { block = 1625; continue; }
            r3 = r5[53];
            block = 1732; continue;
          case 1625:
            r11 = r4[5];
            r12 = r11.jsxs;
            r4 = r4[2];
            r11 = r4.View;
            r4 = {style: null, accessibilityRole: "toolbar", accessibilityLabel: null, children: null};
            r4.style = r7;
            r4.accessibilityLabel = r10;
            r13 = [];
            r13[0] = r6;
            r13[1] = r9;
            r13[2] = r8;
            r4.children = r13;
            r4 = Reflect.apply(r12, r1, [r11, r4]);
            r0 = 48;
            r5[r0] = r10;
            r0 = 49;
            r5[r0] = r9;
            r0 = 50;
            r5[r0] = r8;
            r0 = 51;
            r5[r0] = r7;
            r0 = 52;
            r5[r0] = r6;
            r0 = 53;
            r5[r0] = r4;
            r3 = r4;
          case 1732:
            return r3;
        }
      }
    }, env);
  }

  // F18373 · _temp
  function make18373(env) {
    return H.capture(function _temp(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r2 = arg1;
      r4 = r3[0];
      r3 = r3[1];
      r3 = r3[10];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r4 = r3.tagKeyOf;
      r3 = r2.deviceId;
      r1 = null;
      if (!(!(r3 == r1))) {
        r3 = "";
      }
      r2 = r2.session;
      r2 = r2.sessionId;
      r2 = Reflect.apply(r4, r0, [r3, r2]);
      return r2;
    }, env);
  }

  // F29149 · t2
  function make29149(env) {
    return H.capture(function t2() {
      const value = env[2];
      const get_sessions = value.sessions;
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[8];
      const value5 = value2(value4);
      const get_exitDrawerSelection = value5.exitDrawerSelection;
      get_exitDrawerSelection();
      const value6 = value3[9];
      const value7 = value2(value6);
      const get_runArchiveMany = value7.runArchiveMany;
      get_runArchiveMany(get_sessions);
      return void 0;
    }, env);
  }

  // F29150 · t3
  function make29150(env) {
    return H.capture(function t3() {
      const value = env[2];
      const get_workspaces = value.workspaces;
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[8];
      const value5 = value2(value4);
      const get_exitDrawerSelection = value5.exitDrawerSelection;
      get_exitDrawerSelection();
      const value6 = value3[9];
      const value7 = value2(value6);
      const get_runRemoveWorkspaces = value7.runRemoveWorkspaces;
      get_runRemoveWorkspaces(get_workspaces);
      return void 0;
    }, env);
  }

  // F29151 · t4
  function make29151(env) {
    return H.capture(function t4() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r2 = r2[2];
      r3 = r2.sessionTargets;
      r5 = r3.map;
      r2 = env.p;
      r4 = r2[6];
      r5 = Reflect.apply(r5, r3, [r4]);
      r6 = r3.length;
      r1 = void 0;
      r0 = 1;
      r4 = void 0;
      if (!(!(r6 === r0))) {
        r3 = r3[0];
        r3 = r3.session;
        r4 = r3.title;
      }
      r3 = r2[0];
      r2 = r2[1];
      r6 = r2[8];
      r6 = Reflect.apply(r3, r1, [r6]);
      r6 = r6.exitDrawerSelection;
      r6 = Reflect.apply(r6, r1, []);
      r2 = r2[10];
      r2 = Reflect.apply(r3, r1, [r2]);
      r3 = r2.openSessionTagSheet;
      r2 = {keys: null, title: null};
      r2.keys = r5;
      r2.title = r4;
      r2 = Reflect.apply(r3, r1, [r2]);
      return r1;
    }, env);
  }

  // F29152 · t5
  function make29152(env) {
    return H.capture(function t5() {
      const value = env[2];
      const get_sessionTargets = value.sessionTargets;
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[8];
      const value5 = value2(value4);
      const get_exitDrawerSelection = value5.exitDrawerSelection;
      get_exitDrawerSelection();
      const value6 = value3[9];
      const value7 = value2(value6);
      const get_runMarkRead = value7.runMarkRead;
      get_runMarkRead(get_sessionTargets);
      return void 0;
    }, env);
  }

  // F29153
  function make29153(env) {
    return H.capture(function fn29153(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r5 = env;
      r1 = arg1;
      r8 = env.p;
      r6 = r8[5];
      r4 = r6.jsx;
      r2 = r8[3];
      r3 = r2.default;
      r2 = {disabled: null, accessibilityRole: "button", accessibilityLabel: null, style: null, onPress: null, children: null};
      r0 = r5[3];
      r2.disabled = r0;
      r7 = r1.label;
      r2.accessibilityLabel = r7;
      r7 = make35144(r5);
      r2.style = r7;
      r7 = r1.onPress;
      r2.onPress = r7;
      r7 = r6.jsx;
      r6 = r8[4];
      r6 = r6.default;
      r8 = r8[7];
      r9 = r8.actionText;
      r8 = [];
      r8[0] = r9;
      if (!(r0)) {
        r9 = r5[0];
        r10 = r9.text;
      } else {
        r5 = r5[1];
        r10 = r5.tertiary;
      }
      r5 = {style: null, children: null};
      r9 = {color: null};
      r9.color = r10;
      r8[1] = r9;
      r5.style = r8;
      r8 = r1.label;
      r5.children = r8;
      r0 = void 0;
      r5 = Reflect.apply(r7, r0, [r6, r5]);
      r2.children = r5;
      r1 = r1.key;
      r1 = Reflect.apply(r4, r0, [r3, r2, r1]);
      return r1;
    }, env);
  }

  // F29154 · t12
  function make29154(env) {
    return H.capture(function t12(arg1) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p;
      r0 = r0[7];
      r2 = r0.cancel;
      r0 = [];
      r0[0] = r2;
      if (r1) {
        r3 = env;
        r2 = {backgroundColor: null};
        r3 = r3[1];
        r3 = r3.hover;
        r2.backgroundColor = r3;
        r1 = r2;
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F35144 · style
  function make35144(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p;
      r0 = r0[7];
      r2 = r0.action;
      r0 = [];
      r0[0] = r2;
      if (r1) {
        r3 = env;
        r2 = {backgroundColor: null};
        r3 = r3[1];
        r3 = r3.hover;
        r2.backgroundColor = r3;
        r1 = r2;
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  return make2809(void 0);
};
