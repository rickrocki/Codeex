// Metro 2726 · FileBrowserActions
module.exports = function(H) {
  // F2727
  function make2727(env) {
    return H.capture(function module2726(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.FileBrowserActions = make18127(scope);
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
      const value12 = dependencies[3];
      const imported8 = metroRequire(value12);
      const get_default4 = imported8.default;
      const value13 = dependencies[6];
      const imported9 = metroRequire(value13);
      const value14 = Reflect.apply(get_default4, imported8, [imported9]);
      scope[6] = value14;
      const value15 = dependencies[7];
      const imported10 = metroRequire(value15);
      scope[7] = imported10;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value16 = {layer: null, buttonSeat: null, button: null, item: null, label: null};
      const value17 = {};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_absoluteFill = get_StyleSheet2.absoluteFill;
      H.spread(value17, get_absoluteFill);
      H.own(value17, "zIndex", 10);
      value16.layer = value17;
      const value18 = {position: "absolute", right: 12, bottom: 12};
      value16.buttonSeat = value18;
      const value19 = {width: 44, height: 44, borderRadius: 22, borderCurve: "continuous", borderWidth: null, alignItems: "center", justifyContent: "center"};
      const get_StyleSheet3 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet3.hairlineWidth;
      value19.borderWidth = get_hairlineWidth;
      value16.button = value19;
      const value20 = {flexDirection: "row", alignItems: "center", gap: 8};
      value16.item = value20;
      const value21 = {flex: 1};
      value16.label = value21;
      const value22 = Reflect.apply(get_create, get_StyleSheet, [value16]);
      scope[8] = value22;
      return void 0;
    }, env);
  }

  // F18127 · FileBrowserActions
  function make18127(env) {
    return H.capture(function FileBrowserActions(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, step;
      r9 = env;
      r15 = H.scope(env);
      r14 = arg1;
      r15[0] = r14;
      r19 = r9[0];
      r13 = r9[1];
      r4 = r13[8];
      r0 = void 0;
      r4 = Reflect.apply(r19, r0, [r4]);
      r4 = r4.useTheme;
      r4 = Reflect.apply(r4, r0, []);
      r21 = r4.colors;
      r15[1] = r21;
      r4 = r13[9];
      r4 = Reflect.apply(r19, r0, [r4]);
      r4 = r4.useT;
      r16 = Reflect.apply(r4, r0, []);
      r15[2] = r16;
      r4 = r9[2];
      r7 = r4.useMemo;
      r6 = [];
      r6[0] = r21;
      r5 = make28687(r15);
      r5 = Reflect.apply(r7, r0, [r5, r6]);
      r15[3] = r5;
      r4 = r4.useState;
      r2 = null;
      r5 = Reflect.apply(r4, r0, [r2]);
      r6 = r5;
      r4 = H.begin(r6);
      r5 = r6;
      step = H.next(r4); if (step) { r5 = step.value; } else { r4 = r5 = void 0; };
      r7 = r4;
      r1 = r7 === r0;
      r18 = void 0;
      if (!(r1)) {
        r18 = r5;
      }
      r5 = void 0;
      if (!(r1)) {
        step = H.next(r4); if (step) { r6 = step.value; } else { r4 = r6 = void 0; };
        r7 = r4;
        r3 = r7 === r0;
        r5 = void 0;
        r1 = r3;
        if (!(r3)) {
          r5 = r6;
          r1 = r3;
        }
      }
      r15[4] = r5;
      if (!(r1)) {
        H.close(r4, false);
      }
      r4 = r13[11];
      r4 = Reflect.apply(r19, r0, [r4]);
      r4 = r4.useComposerMenuAnchor;
      r23 = Reflect.apply(r4, r0, [r5]);
      r4 = make28688(r15);
      r15[5] = r4;
      r20 = r9[7];
      r6 = r20.jsxs;
      r7 = r9[3];
      r5 = r7.View;
      r4 = {pointerEvents: "box-none", style: null, children: null};
      r11 = r9[8];
      r8 = r11.layer;
      r4.style = r8;
      r10 = r20.jsx;
      r8 = r7.View;
      r7 = {ref: null, collapsable: false, onLayout: null, style: null, children: null};
      r12 = r23.ref;
      r7.ref = r12;
      r12 = r23.onLayout;
      r7.onLayout = r12;
      r11 = r11.buttonSeat;
      r7.style = r11;
      r22 = r20.jsx;
      r11 = r9[4];
      r17 = r11.default;
      r11 = {style: null, accessibilityRole: "button", accessibilityLabel: null, accessibilityState: null, onPress: null, children: null};
      r12 = make28690(r15);
      r11.style = r12;
      r12 = "misc.files.more";
      r24 = Reflect.apply(r16, r0, [r12]);
      r11.accessibilityLabel = r24;
      r24 = {expanded: null};
      r1 = r18 !== r2;
      r24.expanded = r1;
      r11.accessibilityState = r24;
      r23 = r23.onPress;
      r11.onPress = r23;
      r25 = r20.jsx;
      r23 = r13[12];
      r23 = Reflect.apply(r19, r0, [r23]);
      r24 = r23.IconEllipsisOutline16;
      r23 = {size: 20, color: null};
      r26 = r21.text;
      r23.color = r26;
      r23 = Reflect.apply(r25, r0, [r24, r23]);
      r11.children = r23;
      r11 = Reflect.apply(r22, r0, [r17, r11]);
      r7.children = r11;
      r8 = Reflect.apply(r10, r0, [r8, r7]);
      r7 = [];
      r7[0] = r8;
      r8 = null;
      if (r18) {
        r17 = make28689(r15);
        r11 = r20.jsxs;
        r9 = r9[5];
        r10 = r9.default;
        r9 = {anchor: null, title: null, onClose: null, children: null};
        r9.anchor = r18;
        r12 = Reflect.apply(r16, r0, [r12]);
        r9.title = r12;
        r12 = make28691(r15);
        r9.onClose = r12;
        r12 = r14.onSelect;
        r16 = null;
        if (r12) {
          r18 = r14.onSelect;
          r12 = "misc.files.select";
          r16 = Reflect.apply(r17, r0, [r12, r18]);
        }
        r12 = [];
        r12[0] = r16;
        r18 = r14.onProjectRoot;
        r16 = null;
        if (r18) {
          r22 = r14.onProjectRoot;
          r18 = "misc.files.projectRoot";
          r16 = Reflect.apply(r17, r0, [r18, r22]);
        }
        r12[1] = r16;
        r22 = r14.sort;
        r16 = "misc.files.sortName";
        r18 = "name";
        if (!(!(r22 === r18))) {
          r16 = "misc.files.sortModified";
        }
        r15 = make28692(r15);
        r15 = Reflect.apply(r17, r0, [r16, r15]);
        r12[2] = r15;
        r15 = r14.uploading;
        if (!(!(r15 === r2))) {
          r16 = r14.onUpload;
          r15 = null;
          if (r16) {
            r22 = r14.onUpload;
            r23 = r20.jsx;
            r16 = r13[12];
            r16 = Reflect.apply(r19, r0, [r16]);
            r18 = r16.IconUploadOutline16;
            r16 = {size: 16, color: null};
            r24 = r21.textSecondary;
            r16.color = r24;
            r27 = Reflect.apply(r23, r0, [r18, r16]);
            r30 = "misc.files.upload";
            r31 = void 0;
            r29 = r22;
            r28 = void 0;
            r15 = Reflect.apply(r17, r31, [r30, r29, r28, r27]);
          }
        } else {
          r18 = r14.onCancelUpload;
          r16 = null;
          if (r18) {
            r22 = r14.onCancelUpload;
            r18 = "misc.files.cancelUpload";
            r16 = Reflect.apply(r17, r0, [r18, r22]);
          }
          r15 = r16;
        }
        r12[3] = r15;
        r16 = r14.onCreateFolder;
        r15 = null;
        if (r16) {
          r18 = r14.onCreateFolder;
          r16 = "misc.files.newFolder";
          r15 = Reflect.apply(r17, r0, [r16, r18]);
        }
        r12[4] = r15;
        r18 = r14.onToggleHidden;
        r16 = r14.showHidden;
        r15 = r14.showHidden;
        r20 = r20.jsx;
        r13 = r13[12];
        r13 = Reflect.apply(r19, r0, [r13]);
        if (!(r15)) {
          r19 = r13.IconEyeClosedOutline16;
          r15 = {size: 16, color: null};
          r22 = r21.textMuted;
          r15.color = r22;
          r15 = Reflect.apply(r20, r0, [r19, r15]);
        } else {
          r19 = r13.IconEyeOutline16;
          r13 = {size: 16, color: null};
          r21 = r21.primary;
          r13.color = r21;
          r15 = Reflect.apply(r20, r0, [r19, r13]);
        }
        r30 = "misc.files.showHidden";
        r31 = void 0;
        r29 = r18;
        r28 = r16;
        r27 = r15;
        r13 = Reflect.apply(r17, r31, [r30, r29, r28, r27]);
        r12[5] = r13;
        r15 = r14.onToggleWritesPaused;
        r13 = null;
        if (r15) {
          r16 = r14.onToggleWritesPaused;
          r15 = r14.writesPaused;
          r14 = "misc.files.pauseWrites";
          r13 = Reflect.apply(r17, r0, [r14, r16, r15]);
        }
        r12[6] = r13;
        r9.children = r12;
        r8 = Reflect.apply(r11, r0, [r10, r9]);
      }
      r7[1] = r8;
      r4.children = r7;
      r4 = Reflect.apply(r6, r0, [r5, r4]);
      return r4;
    }, env);
  }

  // F28687
  function make28687(env) {
    return H.capture(function fn28687() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[10];
      const value4 = value(value3);
      const get_menuStyles = value4.menuStyles;
      const value5 = env[1];
      return get_menuStyles(value5);
    }, env);
  }

  // F28688 · run
  function make28688(env) {
    return H.capture(function run(arg1) {
    }, env);
  }

  // F28689 · item
  function make28689(env) {
    return H.capture(function item(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      r11 = env;
      r6 = H.scope(env);
      r2 = arg2;
      r6[0] = r2;
      r10 = arg3;
      r8 = env.p;
      r9 = r8[7];
      r5 = r9.jsxs;
      r2 = r8[4];
      r4 = r2.default;
      r3 = {style: null, accessibilityRole: null, accessibilityState: null, onPress: null, children: null};
      r2 = make34943(r11);
      r3.style = r2;
      r0 = void 0;
      r1 = r10 === r0;
      r2 = "switch";
      if (r1) {
        r2 = "button";
      }
      r3.accessibilityRole = r2;
      r12 = void 0;
      if (!(r1)) {
        r2 = {checked: null};
        r2.checked = r10;
        r12 = r2;
      }
      r2 = arg1;
      r7 = arg4;
      r3.accessibilityState = r12;
      r6 = make34944(r6);
      r3.onPress = r6;
      r6 = [];
      r6[0] = r7;
      r13 = r9.jsx;
      r7 = r8[6];
      r12 = r7.default;
      r7 = {style: null, children: null};
      r14 = r11[3];
      r15 = r14.itemText;
      r14 = [];
      r14[0] = r15;
      r15 = r8[8];
      r15 = r15.label;
      r14[1] = r15;
      r7.style = r14;
      r14 = r11[2];
      r14 = Reflect.apply(r14, r0, [r2]);
      r7.children = r14;
      r7 = Reflect.apply(r13, r0, [r12, r7]);
      r6[1] = r7;
      r7 = null;
      if (r10) {
        r10 = r9.jsx;
        r9 = r8[0];
        r8 = r8[1];
        r8 = r8[12];
        r8 = Reflect.apply(r9, r0, [r8]);
        r9 = r8.IconCheckOutline16;
        r8 = {size: 16, color: null};
        r11 = r11[1];
        r11 = r11.primary;
        r8.color = r11;
        r7 = Reflect.apply(r10, r0, [r9, r8]);
      }
      r6[2] = r7;
      r3.children = r6;
      r2 = Reflect.apply(r5, r0, [r4, r3, r2]);
      return r2;
    }, env);
  }

  // F28690 · style
  function make28690(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p;
      r0 = r0[8];
      r2 = r0.button;
      r0 = [];
      r0[0] = r2;
      r2 = {backgroundColor: null, borderColor: null};
      r3 = env;
      r3 = r3[1];
      r4 = r3.surface;
      r2.backgroundColor = r4;
      r3 = r3.border;
      r2.borderColor = r3;
      r0[1] = r2;
      if (r1) {
        r1 = {opacity: 0.7};
      }
      r0[2] = r1;
      return r0;
    }, env);
  }

  // F28691 · onClose
  function make28691(env) {
    return H.capture(function onClose() {
      const value = env[4];
      return value(null);
    }, env);
  }

  // F28692
  function make28692(env) {
    return H.capture(function fn28692() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r0 = env;
      r2 = r0[0];
      r1 = r2.onSort;
      r3 = r2.sort;
      r0 = "name";
      if (!(!(r3 === r0))) {
        r0 = "modified";
      }
      r0 = Reflect.apply(r1, r2, [r0]);
      return r0;
    }, env);
  }

  // F34943 · style
  function make34943(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3;
      r3 = env;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = r3[3];
      r2 = r0.item;
      r0 = [];
      r0[0] = r2;
      r2 = env.p;
      r2 = r2[8];
      r2 = r2.item;
      r0[1] = r2;
      if (r1) {
        r2 = {backgroundColor: null};
        r3 = r3[1];
        r3 = r3.surface;
        r2.backgroundColor = r3;
        r1 = r2;
      }
      r0[2] = r1;
      return r0;
    }, env);
  }

  // F34944 · onPress
  function make34944(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env.p;
      r4 = r3[5];
      r2 = env;
      r2 = r2[0];
      if (!(typeof r4 === "function")) {
        r5 = "Trying to call a non-function";
        r4 = H.invalid(r5);
      }
      r3 = r3[4];
      r1 = null;
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, [r1]);
      r2 = Reflect.apply(r2, r0, []);
      return r0;
    }, env);
  }

  return make2727(void 0);
};
