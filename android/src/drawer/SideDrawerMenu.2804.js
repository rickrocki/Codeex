// Metro 2804 · SideDrawerMenu
module.exports = function(H) {
  // F2805
  function make2805(env) {
    return H.capture(function module2804(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.SideDrawerMenu = make18360(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value7;
      const value8 = dependencies[4];
      const imported5 = metroRequire(value8);
      scope[4] = imported5;
      const value9 = dependencies[0];
      const imported6 = metroRequire(value9);
      const get_default3 = imported6.default;
      const value10 = dependencies[5];
      const imported7 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[5] = value11;
      const value12 = dependencies[0];
      const imported8 = metroRequire(value12);
      const get_default4 = imported8.default;
      const value13 = dependencies[6];
      const imported9 = metroRequire(value13);
      const value14 = Reflect.apply(get_default4, imported8, [imported9]);
      scope[6] = value14;
      const value15 = dependencies[0];
      const imported10 = metroRequire(value15);
      const get_default5 = imported10.default;
      const value16 = dependencies[7];
      const imported11 = metroRequire(value16);
      const value17 = Reflect.apply(get_default5, imported10, [imported11]);
      scope[7] = value17;
      const value18 = dependencies[8];
      const imported12 = metroRequire(value18);
      scope[8] = imported12;
      scope[9] = 128;
      scope[10] = 200;
      scope[11] = 16;
      scope[12] = 46;
      scope[13] = 8;
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value19 = {item: null, itemText: null, panel: null};
      const value20 = {paddingVertical: 13, paddingHorizontal: 12, borderRadius: 10};
      value19.item = value20;
      const value21 = {fontSize: 15};
      value19.itemText = value21;
      const value22 = {position: "absolute", minWidth: 128, borderRadius: 12, borderCurve: "continuous", borderWidth: 1, paddingVertical: 4};
      value19.panel = value22;
      const value23 = Reflect.apply(get_create, get_StyleSheet, [value19]);
      scope[14] = value23;
      return void 0;
    }, env);
  }

  // F18360 · SideDrawerMenu
  function make18360(env) {
    return H.capture(function SideDrawerMenu(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, step;
      r31 = env;
      r12 = H.scope(env);
      r5 = arg1;
      r14 = r5.target;
      r12[0] = r14;
      r7 = r5.point;
      r12[1] = r7;
      r37 = r5.colors;
      r17 = r5.onClose;
      r12[2] = r17;
      r27 = r5.onRenameSession;
      r12[3] = r27;
      r20 = r5.onForkSession;
      r12[4] = r20;
      r29 = r5.onRenameWorkspace;
      r12[5] = r29;
      r21 = r5.onDeleteWorkspace;
      r12[6] = r21;
      r32 = r5.onToggleWorkspacePin;
      r12[7] = r32;
      r5 = r5.onNewInWorkspace;
      r12[8] = r5;
      r1 = void 0;
      r12[9] = r1;
      r12[10] = r1;
      r12[11] = r1;
      r12[12] = r1;
      r12[13] = r1;
      r12[14] = r1;
      r12[15] = r1;
      r12[16] = r1;
      r12[17] = r1;
      r12[18] = r1;
      r12[19] = r1;
      r12[20] = r1;
      r12[21] = r1;
      r12[22] = r1;
      r12[23] = r1;
      r12[24] = r1;
      r10 = r31[0];
      r9 = r31[1];
      r5 = r9[9];
      r5 = Reflect.apply(r10, r1, [r5]);
      r5 = r5.useDialog;
      r5 = Reflect.apply(r5, r1, []);
      r5 = r5.confirm;
      r12[9] = r5;
      r11 = r31[3];
      r5 = r11.useState;
      r3 = null;
      r6 = Reflect.apply(r5, r1, [r3]);
      r8 = r6;
      r5 = H.begin(r8);
      r6 = r8;
      step = H.next(r5); if (step) { r6 = step.value; } else { r5 = r6 = void 0; };
      r13 = r5;
      r2 = r13 === r1;
      r13 = void 0;
      if (!(r2)) {
        r13 = r6;
      }
      r6 = void 0;
      if (!(r2)) {
        step = H.next(r5); if (step) { r8 = step.value; } else { r5 = r8 = void 0; };
        r15 = r5;
        r4 = r15 === r1;
        r6 = void 0;
        r2 = r4;
        if (!(r4)) {
          r6 = r8;
          r2 = r4;
        }
      }
      r12[10] = r6;
      if (!(r2)) {
        H.close(r5, false);
      }
      r5 = r9[10];
      r5 = Reflect.apply(r10, r1, [r5]);
      r5 = r5.useT;
      r35 = Reflect.apply(r5, r1, []);
      r12[11] = r35;
      r5 = r9[11];
      r5 = Reflect.apply(r10, r1, [r5]);
      r5 = r5.useWindowSize;
      r5 = Reflect.apply(r5, r1, []);
      r12[12] = r5;
      r5 = r9[12];
      r5 = Reflect.apply(r10, r1, [r5]);
      r5 = r5.useSafeAreaInsets;
      r5 = Reflect.apply(r5, r1, []);
      r12[13] = r5;
      r5 = r11.useRef;
      r8 = Reflect.apply(r5, r1, [r3]);
      r12[14] = r8;
      r5 = r11.useRef;
      r5 = Reflect.apply(r5, r1, [r3]);
      r12[15] = r5;
      r5 = r11.useState;
      r6 = Reflect.apply(r5, r1, [r3]);
      r15 = r6;
      r5 = H.begin(r15);
      r6 = r15;
      step = H.next(r5); if (step) { r6 = step.value; } else { r5 = r6 = void 0; };
      r16 = r5;
      r2 = r16 === r1;
      r16 = void 0;
      if (!(r2)) {
        r16 = r6;
      }
      r6 = void 0;
      if (!(r2)) {
        step = H.next(r5); if (step) { r15 = step.value; } else { r5 = r15 = void 0; };
        r18 = r5;
        r4 = r18 === r1;
        r6 = void 0;
        r2 = r4;
        if (!(r4)) {
          r6 = r15;
          r2 = r4;
        }
      }
      r12[16] = r6;
      if (!(r2)) {
        H.close(r5, false);
      }
      r5 = r11.useRef;
      r6 = Reflect.apply(r5, r1, [r3]);
      r5 = r11.useRef;
      r5 = Reflect.apply(r5, r1, [r3]);
      r15 = r11.useRef;
      r15 = Reflect.apply(r15, r1, [r3]);
      r12[17] = r15;
      r15 = r11.useRef;
      r0 = 0;
      r15 = Reflect.apply(r15, r1, [r0]);
      r12[18] = r15;
      r15 = r11.useRef;
      r2 = false;
      r15 = Reflect.apply(r15, r1, [r2]);
      r12[19] = r15;
      r24 = "";
      r19 = r24;
      if (r7) {
        r23 = r7.x;
        r22 = r7.y;
        r15 = globalThis;
        r15 = H.globalValue("HermesInternal");
        r18 = r15.concat;
        r15 = ":";
        r19 = Reflect.apply(r18, r24, [r23, r15, r22]);
      }
      r12[20] = r19;
      r22 = r11.useMemo;
      r18 = [];
      r18[0] = r14;
      r18[1] = r7;
      r15 = make29108(r12);
      r22 = Reflect.apply(r22, r1, [r15, r18]);
      r15 = r22;
      if (r16) {
        r18 = r16.key;
        r15 = r22;
        if (!(!(r18 === r19))) {
          r15 = r16.box;
        }
      }
      r12[21] = r15;
      if (r15) {
        r6.current = r15;
      }
      if (r14) {
        r5.current = r14;
      }
      r2 = !r14;
      r2 = !r2;
      if (r2) {
        r4 = !r15;
        r2 = !r4;
      }
      r12[22] = r2;
      r15 = r9[14];
      r15 = Reflect.apply(r10, r1, [r15]);
      r15 = r15.useMenuPresence;
      r24 = Reflect.apply(r15, r1, [r2]);
      r15 = r11.useEffect;
      r11 = [];
      r11[0] = r14;
      r11[1] = r7;
      r7 = make29109(r12);
      r7 = Reflect.apply(r15, r1, [r7, r11]);
      r7 = H.scope(r12);
      r7[0] = r1;
      r11 = r31[2];
      r15 = r11.default;
      r11 = make35136(r7);
      r11 = Reflect.apply(r15, r1, [r11]);
      r7[0] = r11;
      r7 = make35137(r7);
      r12[23] = r7;
      r25 = r6.current;
      r28 = r14;
      if (!(!(r28 == r3))) {
        r28 = r5.current;
      }
      r12[24] = r28;
      r11 = r31[8];
      r7 = r11.jsxs;
      r18 = r31[4];
      r6 = r18.View;
      r5 = {ref: null, style: null, pointerEvents: null, children: null};
      r5.ref = r8;
      r8 = r18.StyleSheet;
      r8 = r8.absoluteFill;
      r5.style = r8;
      r22 = "none";
      r8 = r22;
      if (r14) {
        r8 = "auto";
      }
      r5.pointerEvents = r8;
      r8 = r24.mounted;
      r14 = null;
      if (r8) {
        r14 = null;
        if (r25) {
          r14 = null;
          if (r28) {
            r16 = r11.jsx;
            r15 = r18.TouchableOpacity;
            r8 = {activeOpacity: 1, style: null, onPress: null, importantForAccessibility: "no", accessibilityElementsHidden: true, children: null};
            r18 = r18.StyleSheet;
            r18 = r18.absoluteFill;
            r8.style = r18;
            r8.onPress = r17;
            r19 = r11.jsx;
            r17 = r31[5];
            r17 = r17.default;
            r18 = r17.View;
            r17 = {style: null, pointerEvents: null, onLayout: null, children: null};
            r34 = r31[14];
            r26 = r34.panel;
            r23 = [];
            r23[0] = r26;
            r23[1] = r25;
            r25 = {backgroundColor: null, borderColor: null};
            r26 = r37.menuBg;
            r25.backgroundColor = r26;
            r26 = r37.menuBorder;
            r25.borderColor = r26;
            r23[2] = r25;
            r24 = r24.contentStyle;
            r23[3] = r24;
            r17.style = r23;
            if (r2) {
              r22 = "auto";
            }
            r17.pointerEvents = r22;
            r22 = make29110(r12);
            r17.onLayout = r22;
            r23 = r28.kind;
            r22 = "workspace";
            if (!(r23 === r22)) {
              r23 = r11.jsxs;
              r22 = r11.Fragment;
              r33 = r11.jsx;
              r25 = r31[7];
              r26 = r25.default;
              r24 = {activeOpacity: 0.2, style: null, onPress: null, children: null};
              r30 = r34.item;
              r24.style = r30;
              r30 = make29117(r12);
              r24.onPress = r30;
              r39 = r11.jsx;
              r30 = r31[6];
              r38 = r30.default;
              r36 = {style: null, children: null};
              r41 = r34.itemText;
              r40 = [];
              r40[0] = r41;
              r41 = {color: null};
              r42 = r37.text;
              r41.color = r42;
              r40[1] = r41;
              r36.style = r40;
              r40 = "taskNotifications.title";
              r40 = Reflect.apply(r35, r1, [r40]);
              r36.children = r40;
              r36 = Reflect.apply(r39, r1, [r38, r36]);
              r24.children = r36;
              r26 = Reflect.apply(r33, r1, [r26, r24]);
              r24 = [];
              r24[0] = r26;
              r36 = r11.jsx;
              r33 = r25.default;
              r26 = {activeOpacity: 0.2, style: null, onPress: null, children: null};
              r38 = r34.item;
              r26.style = r38;
              r38 = make29118(r12);
              r26.onPress = r38;
              r40 = r11.jsx;
              r39 = r30.default;
              r38 = {style: null, children: null};
              r42 = r34.itemText;
              r41 = [];
              r41[0] = r42;
              r42 = {color: null};
              r43 = r37.text;
              r42.color = r43;
              r41[1] = r42;
              r38.style = r41;
              r41 = "drawer.action.tag";
              r41 = Reflect.apply(r35, r1, [r41]);
              r38.children = r41;
              r38 = Reflect.apply(r40, r1, [r39, r38]);
              r26.children = r38;
              r26 = Reflect.apply(r36, r1, [r33, r26]);
              r24[1] = r26;
              r26 = null;
              if (r27) {
                r36 = r11.jsx;
                r33 = r25.default;
                r27 = {activeOpacity: 0.2, style: null, onPress: null, children: null};
                r38 = r34.item;
                r27.style = r38;
                r38 = make29119(r12);
                r27.onPress = r38;
                r40 = r11.jsx;
                r39 = r30.default;
                r38 = {style: null, children: null};
                r42 = r34.itemText;
                r41 = [];
                r41[0] = r42;
                r42 = {color: null};
                r43 = r37.text;
                r42.color = r43;
                r41[1] = r42;
                r38.style = r41;
                r41 = "drawer.action.rename";
                r41 = Reflect.apply(r35, r1, [r41]);
                r38.children = r41;
                r38 = Reflect.apply(r40, r1, [r39, r38]);
                r27.children = r38;
                r26 = Reflect.apply(r36, r1, [r33, r27]);
              }
              r24[2] = r26;
              r26 = null;
              if (r20) {
                r33 = r11.jsx;
                r27 = r25.default;
                r20 = {activeOpacity: 0.2, style: null, onPress: null, children: null};
                r36 = r34.item;
                r20.style = r36;
                r36 = make29120(r12);
                r20.onPress = r36;
                r39 = r11.jsx;
                r38 = r30.default;
                r36 = {style: null, children: null};
                r41 = r34.itemText;
                r40 = [];
                r40[0] = r41;
                r41 = {color: null};
                r42 = r37.text;
                r41.color = r42;
                r40[1] = r41;
                r36.style = r40;
                r40 = "misc.drawer.action.fork";
                r40 = Reflect.apply(r35, r1, [r40]);
                r36.children = r40;
                r36 = Reflect.apply(r39, r1, [r38, r36]);
                r20.children = r36;
                r26 = Reflect.apply(r33, r1, [r27, r20]);
              }
              r20 = {children: null};
              r24[3] = r26;
              r27 = r11.jsx;
              r26 = r25.default;
              r25 = {activeOpacity: 0.2, style: null, onPress: null, children: null};
              r33 = r34.item;
              r25.style = r33;
              r33 = make29121(r12);
              r25.onPress = r33;
              r36 = r11.jsx;
              r33 = r30.default;
              r30 = {style: null, children: null};
              r39 = r34.itemText;
              r38 = [];
              r38[0] = r39;
              r39 = {color: null};
              r40 = r37.text;
              r39.color = r40;
              r38[1] = r39;
              r30.style = r38;
              r38 = "drawer.menu.copySessionId";
              r38 = Reflect.apply(r35, r1, [r38]);
              r30.children = r38;
              r30 = Reflect.apply(r36, r1, [r33, r30]);
              r25.children = r30;
              r25 = Reflect.apply(r27, r1, [r26, r25]);
              r24[4] = r25;
              r20.children = r24;
              r20 = Reflect.apply(r23, r1, [r22, r20]);
            } else {
              r23 = r11.jsx;
              r22 = r11.Fragment;
              r24 = r28.value;
              r24 = r24.registered;
              if (!(r24)) {
                r26 = r11.jsx;
                r24 = r31[7];
                r25 = r24.default;
                r24 = {activeOpacity: 0.2, style: null, onPress: null, children: null};
                r27 = r34.item;
                r24.style = r27;
                r27 = make29116(r12);
                r24.onPress = r27;
                r33 = r11.jsx;
                r27 = r31[6];
                r30 = r27.default;
                r27 = {style: null, children: null};
                r38 = r34.itemText;
                r36 = [];
                r36[0] = r38;
                r38 = {color: null};
                r39 = r37.text;
                r38.color = r39;
                r36[1] = r38;
                r27.style = r36;
                r36 = "drawer.menu.newSession";
                r36 = Reflect.apply(r35, r1, [r36]);
                r27.children = r36;
                r27 = Reflect.apply(r33, r1, [r30, r27]);
                r24.children = r27;
                r24 = Reflect.apply(r26, r1, [r25, r24]);
              } else {
                r26 = r11.jsxs;
                r25 = r11.Fragment;
                r27 = r28.value;
                r27 = r27.workspaceId;
                r30 = null;
                if (r27) {
                  r36 = r11.jsx;
                  r27 = r31[7];
                  r33 = r27.default;
                  r27 = {activeOpacity: 0.2, style: null, onPress: null, children: null};
                  r38 = r34.item;
                  r27.style = r38;
                  r38 = make29111(r12);
                  r27.onPress = r38;
                  r40 = r11.jsx;
                  r38 = r31[6];
                  r39 = r38.default;
                  r38 = {style: null, children: null};
                  r42 = r34.itemText;
                  r41 = [];
                  r41[0] = r42;
                  r42 = {color: null};
                  r43 = r37.text;
                  r42.color = r43;
                  r41[1] = r42;
                  r38.style = r41;
                  r41 = "taskNotifications.title";
                  r41 = Reflect.apply(r35, r1, [r41]);
                  r38.children = r41;
                  r38 = Reflect.apply(r40, r1, [r39, r38]);
                  r27.children = r38;
                  r30 = Reflect.apply(r36, r1, [r33, r27]);
                }
                r27 = [];
                r27[0] = r30;
                r30 = null;
                if (r32) {
                  r32 = r28.value;
                  r32 = r32.workspaceId;
                  r30 = null;
                  if (r32) {
                    r36 = r11.jsx;
                    r32 = r31[7];
                    r33 = r32.default;
                    r32 = {activeOpacity: 0.2, style: null, onPress: null, children: null};
                    r38 = r34.item;
                    r32.style = r38;
                    r38 = make29112(r12);
                    r32.onPress = r38;
                    r40 = r11.jsx;
                    r38 = r31[6];
                    r39 = r38.default;
                    r38 = {style: null, children: null};
                    r42 = r34.itemText;
                    r41 = [];
                    r41[0] = r42;
                    r42 = {color: null};
                    r43 = r37.text;
                    r42.color = r43;
                    r41[1] = r42;
                    r38.style = r41;
                    r41 = r28.value;
                    r42 = r41.pinned;
                    r41 = "drawer.action.pinWorkspace";
                    if (r42) {
                      r41 = "drawer.action.unpinWorkspace";
                    }
                    r41 = Reflect.apply(r35, r1, [r41]);
                    r38.children = r41;
                    r38 = Reflect.apply(r40, r1, [r39, r38]);
                    r32.children = r38;
                    r30 = Reflect.apply(r36, r1, [r33, r32]);
                  }
                }
                r27[1] = r30;
                r28 = r28.value;
                r28 = r28.git;
                r2 = r28 == r3;
                r30 = void 0;
                if (!(r2)) {
                  r30 = r28.isRepo;
                }
                r2 = true;
                r28 = null;
                if (!(!(r30 === r2))) {
                  r33 = r11.jsx;
                  r30 = r31[7];
                  r32 = r30.default;
                  r30 = {activeOpacity: 0.2, style: null, onPress: null, children: null};
                  r36 = r34.item;
                  r30.style = r36;
                  r36 = make29113(r12);
                  r30.onPress = r36;
                  r39 = r11.jsx;
                  r36 = r31[6];
                  r38 = r36.default;
                  r36 = {style: null, children: null};
                  r41 = r34.itemText;
                  r40 = [];
                  r40[0] = r41;
                  r41 = {color: null};
                  r42 = r37.text;
                  r41.color = r42;
                  r40[1] = r41;
                  r36.style = r40;
                  r40 = "drawer.menu.git";
                  r40 = Reflect.apply(r35, r1, [r40]);
                  r36.children = r40;
                  r36 = Reflect.apply(r39, r1, [r38, r36]);
                  r30.children = r36;
                  r28 = Reflect.apply(r33, r1, [r32, r30]);
                }
                r27[2] = r28;
                r28 = null;
                if (r29) {
                  r32 = r11.jsx;
                  r29 = r31[7];
                  r30 = r29.default;
                  r29 = {activeOpacity: 0.2, style: null, onPress: null, children: null};
                  r33 = r34.item;
                  r29.style = r33;
                  r33 = make29114(r12);
                  r29.onPress = r33;
                  r38 = r11.jsx;
                  r33 = r31[6];
                  r36 = r33.default;
                  r33 = {style: null, children: null};
                  r40 = r34.itemText;
                  r39 = [];
                  r39[0] = r40;
                  r40 = {color: null};
                  r41 = r37.text;
                  r40.color = r41;
                  r39[1] = r40;
                  r33.style = r39;
                  r39 = "drawer.action.rename";
                  r39 = Reflect.apply(r35, r1, [r39]);
                  r33.children = r39;
                  r33 = Reflect.apply(r38, r1, [r36, r33]);
                  r29.children = r33;
                  r28 = Reflect.apply(r32, r1, [r30, r29]);
                }
                r27[3] = r28;
                r28 = null;
                if (r21) {
                  r30 = r11.jsx;
                  r21 = r31[7];
                  r29 = r21.default;
                  r21 = {activeOpacity: 0.2, style: null, onPress: null, children: null};
                  r32 = r34.item;
                  r21.style = r32;
                  r32 = make29115(r12);
                  r21.onPress = r32;
                  r33 = r11.jsx;
                  r31 = r31[6];
                  r32 = r31.default;
                  r31 = {style: null, children: null};
                  r36 = r34.itemText;
                  r34 = [];
                  r34[0] = r36;
                  r36 = {color: null};
                  r37 = r37.text;
                  r36.color = r37;
                  r34[1] = r36;
                  r31.style = r34;
                  r34 = "drawer.menu.deleteWorkspace";
                  r34 = Reflect.apply(r35, r1, [r34]);
                  r31.children = r34;
                  r31 = Reflect.apply(r33, r1, [r32, r31]);
                  r21.children = r31;
                  r28 = Reflect.apply(r30, r1, [r29, r21]);
                }
                r21 = {children: null};
                r27[4] = r28;
                r21.children = r27;
                r24 = Reflect.apply(r26, r1, [r25, r21]);
              }
              r21 = {children: null};
              r21.children = r24;
              r20 = Reflect.apply(r23, r1, [r22, r21]);
            }
            r17.children = r20;
            r17 = Reflect.apply(r19, r1, [r18, r17]);
            r8.children = r17;
            r14 = Reflect.apply(r16, r1, [r15, r8]);
          }
        }
      }
      r8 = [];
      r8[0] = r14;
      r11 = r11.jsx;
      r9 = r9[18];
      r9 = Reflect.apply(r10, r1, [r9]);
      r10 = r9.TaskNotificationPreferencesModal;
      r9 = {visible: null, scope: null, onClose: null};
      r3 = r13 !== r3;
      r9.visible = r3;
      r9.scope = r13;
      r12 = make29122(r12);
      r9.onClose = r12;
      r9 = Reflect.apply(r11, r1, [r10, r9]);
      r8[1] = r9;
      r5.children = r8;
      r5 = Reflect.apply(r7, r1, [r6, r5]);
      return r5;
    }, env);
  }

  // F29108
  function make29108(env) {
    return H.capture(function fn29108() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r15 = env;
            r14 = r15[0];
            if (!r14) { block = 17; continue; }
            r10 = r15[1];
            if (r10) { block = 21; continue; }
          case 17:
            r4 = null;
            return r4;
          case 21:
            r7 = r15[17];
            r9 = r7.current;
            r5 = null;
            if (!(r9 == r5)) { block = 73; continue; }
            r7 = env.p;
            r8 = r7[0];
            r7 = r7[1];
            r7 = r7[13];
            r4 = void 0;
            r7 = Reflect.apply(r8, r4, [r7]);
            r8 = r7.recallMenuLayer;
            r7 = r15[12];
            r9 = Reflect.apply(r8, r4, [r7]);
          case 73:
            if (!(r9 == r5)) { block = 135; continue; }
            r7 = env.p;
            r8 = r7[0];
            r7 = r7[1];
            r7 = r7[13];
            r4 = void 0;
            r7 = Reflect.apply(r8, r4, [r7]);
            r12 = r7.menuLayerRectEstimate;
            r7 = r15[12];
            r11 = r7.width;
            r8 = r7.height;
            r7 = r15[13];
            r7 = r7.top;
            r9 = Reflect.apply(r12, r4, [r11, r8, r7]);
          case 135:
            r12 = env.p;
            r8 = r12[0];
            r7 = r12[1];
            r7 = r7[13];
            r4 = void 0;
            r7 = Reflect.apply(r8, r4, [r7]);
            r8 = r7.menuBoxForPoint;
            r7 = {topGap: null, minWidth: null, maxWidth: null, height: null};
            r6 = r12[11];
            r7.topGap = r6;
            r6 = r12[9];
            r7.minWidth = r6;
            r6 = r12[10];
            r7.maxWidth = r6;
            r11 = r15[18];
            r11 = r11.current;
            if (r11) { block = 392; continue; }
            r17 = r15[3];
            r16 = r15[4];
            r13 = r15[6];
            r15 = r15[7];
            r19 = r14.kind;
            r18 = "workspace";
            if (r19 === r18) { block = 272; continue; }
            r0 = 2;
            if (!r17) { block = 250; continue; }
            r0 = 3;
          case 250:
            r1 = r0;
            if (!r16) { block = 263; continue; }
            r2 = 1;
            r1 = r0 + r2;
          case 263:
            r2 = 1;
            r2 = r1 + r2;
            block = 376; continue;
          case 272:
            r14 = r14.value;
            r16 = r14.registered;
            r3 = 1;
            r2 = r3;
            if (!r16) { block = 376; continue; }
            r16 = r14.workspaceId;
            r0 = r3;
            if (!r16) { block = 307; continue; }
            r0 = 2;
          case 307:
            r1 = r0;
            if (!r15) { block = 329; continue; }
            r15 = r14.workspaceId;
            r1 = r0;
            if (!r15) { block = 329; continue; }
            r1 = r0 + r3;
          case 329:
            r15 = r14.git;
            r5 = r15 == r5;
            r14 = void 0;
            if (r5) { block = 350; continue; }
            r14 = r15.isRepo;
          case 350:
            r5 = true;
            r0 = r1;
            if (!(r14 === r5)) { block = 363; continue; }
            r0 = r1 + r3;
          case 363:
            r1 = r0;
            if (!r13) { block = 373; continue; }
            r1 = r0 + r3;
          case 373:
            r2 = r1;
          case 376:
            r6 = r12[12];
            r5 = r12[13];
            r2 = r2 * r6;
            r11 = r2 + r5;
          case 392:
            r7.height = r11;
            r7 = Reflect.apply(r8, r4, [r10, r9, r7]);
            return r7;
        }
      }
    }, env);
  }

  // F29109
  function make29109(env) {
    return H.capture(function fn29109() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = r3[0];
            if (!r2) { block = 17; continue; }
            r4 = r3[1];
            if (r4) { block = 42; continue; }
          case 17:
            r2 = r3[15];
            r1 = null;
            r2.current = r1;
            r2 = r3[16];
            r0 = void 0;
            r2 = Reflect.apply(r2, r0, [r1]);
            return r0;
          case 42:
            r2 = H.scope(env);
            r5 = r3[15];
            r5.current = r4;
            r5 = r3[19];
            r0 = false;
            r5.current = r0;
            r8 = r4.x;
            r7 = r4.y;
            r4 = globalThis;
            r4 = H.globalValue("HermesInternal");
            r6 = r4.concat;
            r5 = ":";
            r4 = "";
            r4 = Reflect.apply(r6, r4, [r8, r5, r7]);
            r2[0] = r4;
            r3 = r3[14];
            r4 = r3.current;
            r0 = null;
            if (r4 == r0) { block = 140; continue; }
            r3 = r4.measureInWindow;
            r2 = make35135(r2);
            r2 = Reflect.apply(r3, r4, [r2]);
          case 140:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F29110 · onLayout
  function make29110(env) {
    return H.capture(function onLayout(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r3 = r3.nativeEvent;
            r3 = r3.layout;
            r10 = r3.height;
            r0 = 0;
            if (r10 > r0) { block = 29; continue; }
            r1 = void 0;
            return r1;
          case 29:
            r6 = env;
            r3 = r6[18];
            r3.current = r10;
            r1 = r6[22];
            if (!r1) { block = 228; continue; }
            r3 = r6[19];
            r4 = r3.current;
            if (r4) { block = 228; continue; }
            r4 = r6[15];
            r9 = r4.current;
            r4 = r6[17];
            r8 = r4.current;
            if (!r9) { block = 98; continue; }
            if (!r8) { block = 98; continue; }
            r4 = r6[21];
            if (r4) { block = 102; continue; }
          case 98:
            r1 = void 0;
            return r1;
          case 102:
            r11 = env.p;
            r7 = r11[0];
            r5 = r11[1];
            r5 = r5[13];
            r1 = void 0;
            r5 = Reflect.apply(r7, r1, [r5]);
            r7 = r5.menuBoxForPoint;
            r5 = {topGap: null, minWidth: null, maxWidth: null, height: null};
            r2 = r11[11];
            r5.topGap = r2;
            r2 = r11[9];
            r5.minWidth = r2;
            r2 = r11[10];
            r5.maxWidth = r2;
            r5.height = r10;
            r5 = Reflect.apply(r7, r1, [r9, r8, r5]);
            r7 = r5.top;
            r4 = r4.top;
            if (r7 === r4) { block = 226; continue; }
            r2 = true;
            r3.current = r2;
            r4 = r6[16];
            r3 = {key: null, box: null};
            r6 = r6[20];
            r3.key = r6;
            r3.box = r5;
            r3 = Reflect.apply(r4, r1, [r3]);
            return r1;
          case 226:
            return r1;
          case 228:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F29111 · onPress
  function make29111(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = r1[24];
      r3 = r2.value;
      r2 = r1[2];
      r0 = void 0;
      r2 = Reflect.apply(r2, r0, []);
      r2 = r1[10];
      r4 = r3.workspaceId;
      if (!(r4)) {
        r4 = "";
      }
      r1 = {kind: "workspace", id: null, title: null};
      r1.id = r4;
      r3 = r3.name;
      r1.title = r3;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F29112 · onPress
  function make29112(env) {
    return H.capture(function onPress() {
      const value = env[24];
      const get_value = value.value;
      const value2 = env[2];
      value2();
      const value3 = env[7];
      value3(get_value);
      return void 0;
    }, env);
  }

  // F29113 · onPress
  function make29113(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r3 = r2[24];
      r6 = r3.value;
      r2 = r2[2];
      r0 = void 0;
      r2 = Reflect.apply(r2, r0, []);
      r2 = env.p;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[16];
      r2 = Reflect.apply(r3, r0, [r2]);
      r3 = r2.openGitPage;
      r2 = {name: null, cwd: null};
      r4 = r6.name;
      r2.name = r4;
      r4 = r6.cwd;
      r2.cwd = r4;
      r4 = r6.workspaceId;
      if (!(r4)) {
        r4 = {};
      } else {
        r5 = {workspaceId: null};
        r7 = r6.workspaceId;
        r5.workspaceId = r7;
        r4 = r5;
      }
      r9 = r2;
      r8 = r4;
      r4 = H.spread(r9, r8);
      r4 = r6.deviceId;
      if (!(r4)) {
        r4 = {};
      } else {
        r5 = {deviceId: null};
        r7 = r6.deviceId;
        r5.deviceId = r7;
        r4 = r5;
      }
      r9 = r2;
      r8 = r4;
      r4 = H.spread(r9, r8);
      r5 = r6.git;
      r1 = null;
      r1 = r5 == r1;
      r4 = void 0;
      if (!(r1)) {
        r4 = r5.root;
      }
      if (!(r4)) {
        r4 = {};
      } else {
        r5 = {repo: null};
        r6 = r6.git;
        r6 = r6.root;
        r5.repo = r6;
        r4 = r5;
      }
      r9 = r2;
      r8 = r4;
      r4 = H.spread(r9, r8);
      r2 = Reflect.apply(r3, r0, [r2]);
      return r0;
    }, env);
  }

  // F29114 · onPress
  function make29114(env) {
    return H.capture(function onPress() {
      const value = env[24];
      const get_value = value.value;
      const value2 = env[2];
      value2();
      const value3 = env[5];
      value3(get_value);
      return void 0;
    }, env);
  }

  // F29115 · onPress
  function make29115(env) {
    return H.capture(function onPress() {
      const scope = H.scope(env);
      const value = env[24];
      const get_value = value.value;
      scope[0] = get_value;
      const value2 = env[6];
      scope[1] = value2;
      const value3 = env[2];
      value3();
      const get_p = env.p;
      const value4 = get_p[2];
      const get_default = value4.default;
      const value5 = make35138(scope);
      const value6 = get_default(value5);
      value6();
      return void 0;
    }, env);
  }

  // F29116 · onPress
  function make29116(env) {
    return H.capture(function onPress() {
      const value = env[24];
      const get_value = value.value;
      const value2 = env[2];
      value2();
      const value3 = env[8];
      const get_cwd = get_value.cwd;
      const get_workspaceId = get_value.workspaceId;
      const get_deviceId = get_value.deviceId;
      value3(get_cwd, get_workspaceId, get_deviceId);
      return void 0;
    }, env);
  }

  // F29117 · onPress
  function make29117(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r2 = r1[24];
      r3 = r2.value;
      r2 = r1[2];
      r0 = void 0;
      r2 = Reflect.apply(r2, r0, []);
      r2 = r1[10];
      r1 = {kind: "session", id: null, title: null, workspaceId: null};
      r4 = r3.sessionId;
      r1.id = r4;
      r4 = r3.title;
      if (!(r4)) {
        r4 = r3.sessionId;
      }
      r1.title = r4;
      r3 = r3.workspaceId;
      r1.workspaceId = r3;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F29118 · onPress
  function make29118(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = r1[24];
      r3 = r2.value;
      r1 = r1[2];
      r0 = void 0;
      r1 = Reflect.apply(r1, r0, []);
      r1 = env.p;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[17];
      r1 = Reflect.apply(r2, r0, [r1]);
      r2 = r1.openSessionTagSheet;
      r4 = r3.deviceId;
      if (!(r4)) {
        r4 = "";
      }
      r1 = {deviceId: null, sessionId: null, title: null};
      r1.deviceId = r4;
      r4 = r3.sessionId;
      r1.sessionId = r4;
      r3 = r3.title;
      if (!(r3)) {
        r3 = "";
      }
      r1.title = r3;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F29119 · onPress
  function make29119(env) {
    return H.capture(function onPress() {
      const value = env[24];
      const get_value = value.value;
      const value2 = env[2];
      value2();
      const value3 = env[3];
      value3(get_value);
      return void 0;
    }, env);
  }

  // F29120 · onPress
  function make29120(env) {
    return H.capture(function onPress() {
      const value = env[24];
      const get_value = value.value;
      const value2 = env[2];
      value2();
      const value3 = env[4];
      value3(get_value);
      return void 0;
    }, env);
  }

  // F29121 · onPress
  function make29121(env) {
    return H.capture(function onPress() {
      const value = env[23];
      const value2 = env[24];
      const get_value = value2.value;
      const get_sessionId = get_value.sessionId;
      value(get_sessionId);
      return void 0;
    }, env);
  }

  // F29122 · onClose
  function make29122(env) {
    return H.capture(function onClose() {
      const value = env[10];
      return value(null);
    }, env);
  }

  // F35135
  function make35135(env) {
    return H.capture(function fn35135(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      r17 = env.p;
      r7 = r17[15];
      r7 = r7.current;
      if (!(r7)) {
        r4 = void 0;
        return r4;
      }
      r10 = arg1;
      r9 = arg2;
      r8 = arg3;
      r7 = arg4;
      r12 = {x: null, y: null, width: null, height: null};
      r12.x = r10;
      r12.y = r9;
      r12.width = r8;
      r12.height = r7;
      r14 = env.p.p;
      r10 = r14[0];
      r9 = r14[1];
      r7 = r9[13];
      r4 = void 0;
      r7 = Reflect.apply(r10, r4, [r7]);
      r7 = r7.menuLayerFitsPoint;
      r11 = r17[1];
      r7 = Reflect.apply(r7, r4, [r12, r11]);
      if (!(r7)) {
        return r4;
      }
      r13 = env;
      r7 = r17[17];
      r7.current = r12;
      r7 = r9[13];
      r7 = Reflect.apply(r10, r4, [r7]);
      r8 = r7.rememberMenuLayer;
      r7 = r17[12];
      r7 = Reflect.apply(r8, r4, [r12, r7]);
      r8 = r17[16];
      r7 = {key: null, box: null};
      r13 = r13[0];
      r7.key = r13;
      r9 = r9[13];
      r9 = Reflect.apply(r10, r4, [r9]);
      r10 = r9.menuBoxForPoint;
      r9 = {topGap: null, minWidth: null, maxWidth: null, height: null};
      r5 = r14[11];
      r9.topGap = r5;
      r5 = r14[9];
      r9.minWidth = r5;
      r5 = r14[10];
      r9.maxWidth = r5;
      r13 = r17[18];
      r13 = r13.current;
      if (!(r13)) {
        r16 = r17[0];
        r19 = r17[3];
        r18 = r17[4];
        r15 = r17[6];
        r17 = r17[7];
        r21 = r16.kind;
        r20 = "workspace";
        if (!(r21 === r20)) {
          r0 = 2;
          if (r19) {
            r0 = 3;
          }
          r1 = r0;
          if (r18) {
            r2 = 1;
            r1 = r0 + r2;
          }
          r2 = 1;
          r2 = r1 + r2;
        } else {
          r16 = r16.value;
          r18 = r16.registered;
          r3 = 1;
          r2 = r3;
          if (r18) {
            r18 = r16.workspaceId;
            r0 = r3;
            if (r18) {
              r0 = 2;
            }
            r1 = r0;
            if (r17) {
              r17 = r16.workspaceId;
              r1 = r0;
              if (r17) {
                r1 = r0 + r3;
              }
            }
            r17 = r16.git;
            r5 = null;
            r5 = r17 == r5;
            r16 = void 0;
            if (!(r5)) {
              r16 = r17.isRepo;
            }
            r5 = true;
            r0 = r1;
            if (!(!(r16 === r5))) {
              r0 = r1 + r3;
            }
            r1 = r0;
            if (r15) {
              r1 = r0 + r3;
            }
            r2 = r1;
          }
        }
        r6 = r14[12];
        r5 = r14[13];
        r2 = r2 * r6;
        r13 = r2 + r5;
      }
      r9.height = r13;
      r9 = Reflect.apply(r10, r4, [r11, r12, r9]);
      r7.box = r9;
      r7 = Reflect.apply(r8, r4, [r7]);
      return r4;
    }, env);
  }

  // F35136
  function make35136(env) {
    return H.capture(function fn35136(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[4] = 0;
      scope[3] = 0;
      return H.generator(make37859(scope));
    }, env);
  }

  // F35137 · copySessionId
  function make35137(env) {
    return H.capture(function copySessionId(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F35138
  function make35138(env) {
    return H.capture(function fn35138() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[2] = 0;
      return H.generator(make37860(scope));
    }, env);
  }

  // F37859 · ?anon_0_
  function make37859(env) {
    return H.capture(function fn37859(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 442; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r14 = 0;
              r13 = env.p;
              r12 = r13.p;
              r11 = void 0;
              r10 = r13.p.p;
              r9 = "drawer.menu.copySessionId.failed";
              r8 = "drawer.menu.copySessionId.done";
              if (r6 === r7) { block = 408; continue; }
            case 65:
              handler = 380;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[2];
              if (r14 === r6) { block = 276; continue; }
              if (r5 === r6) { block = 191; continue; }
              if (r3 === r5) { block = 182; continue; }
              if (r3 === r4) { block = 159; continue; }
              r16 = r1[1];
              r6 = r16.p.p;
              r15 = r6[0];
              r6 = r6[1];
              r6 = r6[15];
              r6 = Reflect.apply(r15, r11, [r6]);
              r15 = r6.showToast;
              r6 = {text: null};
              r16 = r16.p;
              r16 = r16[11];
              r16 = Reflect.apply(r16, r11, [r8]);
              r6.text = r16;
              r6 = Reflect.apply(r15, r11, [r6]);
              r1[3] = r14;
              block = 257; continue;
            case 159:
              handler = 380;
              r1[3] = r14;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 182:
              handler = 380;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 191:
              handler = 380;
              r16 = r1[1];
              r1[3] = r14;
              r6 = r16.p.p;
              r15 = r6[0];
              r6 = r6[1];
              r6 = r6[15];
              r6 = Reflect.apply(r15, r11, [r6]);
              r15 = r6.showToast;
              r6 = {text: null, tone: "warn"};
              r16 = r16.p;
              r16 = r16[11];
              r16 = Reflect.apply(r16, r11, [r9]);
              r6.text = r16;
              r6 = Reflect.apply(r15, r11, [r6]);
            case 257:
              handler = 380;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 276:
              handler = 380;
              if (r3 === r5) { block = 371; continue; }
              if (r3 === r4) { block = 352; continue; }
              r1[1] = r13;
              r16 = r1[0];
              r6 = r12[2];
              r6 = Reflect.apply(r6, r11, []);
              r1[3] = r5;
              r6 = r10[4];
              r15 = r6.Clipboard;
              r6 = r15.setString;
              r15 = Reflect.apply(r6, r15, [r16]);
              r1[2] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r15;
              return r6;
            case 352:
              handler = 380;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 371:
              handler = 380;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 380:
              handler = -1;
              r6 = caught;
              r15 = r1[3];
              if (r14 === r15) { block = 399; continue; }
              r1[2] = r5;
              block = 65; continue;
            case 399:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 408:
              handler = -1;
              if (r3 === r5) { block = 440; continue; }
              if (r3 === r4) { block = 428; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 428:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 440:
              handler = -1;
              throw r0;
            case 442:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r17 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r17);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37860 · ?anon_0_
  function make37860(env) {
    return H.capture(function fn37860() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[2];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 351; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 314; continue; }
              handler = 303;
              r2 = r4;
              r1[2] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 136; continue; }
              r5 = 1;
              if (r3 === r5) { block = 127; continue; }
              if (r3 === r4) { block = 108; continue; }
              if (!r0) { block = 89; continue; }
              r5 = r1[0];
              r8 = r5[1];
              r7 = r5[0];
              r5 = void 0;
              r5 = Reflect.apply(r8, r5, [r7]);
            case 89:
              handler = 303;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 108:
              handler = 303;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 127:
              handler = 303;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 136:
              handler = 303;
              r5 = 1;
              if (r3 === r5) { block = 294; continue; }
              if (r3 === r4) { block = 275; continue; }
              r10 = env.p;
              r1[0] = r10;
              r7 = r10.p;
              r9 = r7[9];
              r8 = {title: null, message: null, confirmText: null, destructive: true};
              r11 = r7[11];
              r12 = "drawer.menu.deleteWorkspace";
              r7 = void 0;
              r12 = Reflect.apply(r11, r7, [r12]);
              r8.title = r12;
              r12 = {name: null};
              r10 = r10[0];
              r10 = r10.name;
              r12.name = r10;
              r10 = "drawer.deleteWorkspace.message";
              r10 = Reflect.apply(r11, r7, [r10, r12]);
              r8.message = r10;
              r10 = "common.delete";
              r10 = Reflect.apply(r11, r7, [r10]);
              r8.confirmText = r10;
              r7 = Reflect.apply(r9, r7, [r8]);
              r1[1] = r5;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 275:
              handler = 303;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 294:
              handler = 303;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 303:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 314:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 349; continue; }
              if (r3 === r4) { block = 337; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 337:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 349:
              handler = -1;
              throw r0;
            case 351:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
              r14 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r14);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2805(void 0);
};
