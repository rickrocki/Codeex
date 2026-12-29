// Metro 1895 · ExtensionDetailDialog
module.exports = function(H) {
  // F1896
  function make1896(env) {
    return H.capture(function module1895(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_ExtensionDetailDialog = make13403(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ExtensionDetailDialog = fn_ExtensionDetailDialog;
      exports.default = void 0;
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
      const value6 = dependencies[0];
      const imported4 = metroRequire(value6);
      const get_default2 = imported4.default;
      const value7 = dependencies[3];
      const imported5 = metroRequire(value7);
      const value8 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[4] = value8;
      const value9 = dependencies[0];
      const imported6 = metroRequire(value9);
      const get_default3 = imported6.default;
      const value10 = dependencies[4];
      const imported7 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[5] = value11;
      const value12 = dependencies[0];
      const imported8 = metroRequire(value12);
      const get_default4 = imported8.default;
      const value13 = dependencies[5];
      const imported9 = metroRequire(value13);
      const value14 = Reflect.apply(get_default4, imported8, [imported9]);
      scope[6] = value14;
      const value15 = dependencies[6];
      const imported10 = metroRequire(value15);
      scope[7] = imported10;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value16 = {backdrop: null, card: null, title: null, meta: null, body: null, bodyContent: null, paragraph: null, capabilityRow: null, capabilityLabel: null, actions: null, action: null};
      const value17 = {flex: 1, alignItems: "center", justifyContent: "center", padding: 32};
      value16.backdrop = value17;
      const value18 = {width: "100%", maxWidth: 400, borderRadius: 16, borderCurve: "continuous", paddingTop: 20, paddingBottom: 12};
      value16.card = value18;
      const value19 = {fontSize: 16, fontWeight: "700", textAlign: "center", paddingHorizontal: 20};
      value16.title = value19;
      const value20 = {fontSize: 11, textAlign: "center", marginTop: 4, paddingHorizontal: 20};
      value16.meta = value20;
      const value21 = {flexGrow: 0, flexShrink: 1, maxHeight: 320, marginTop: 12, paddingHorizontal: 20};
      value16.body = value21;
      const value22 = {gap: 8, paddingBottom: 4};
      value16.bodyContent = value22;
      const value23 = {fontSize: 13, lineHeight: 20};
      value16.paragraph = value23;
      const value24 = {flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 12};
      value16.capabilityRow = value24;
      const value25 = {flexShrink: 1};
      value16.capabilityLabel = value25;
      const value26 = {flexDirection: "row", justifyContent: "center", marginTop: 14, paddingHorizontal: 12};
      value16.actions = value26;
      const value27 = {flex: 1};
      value16.action = value27;
      const value28 = Reflect.apply(get_create, get_StyleSheet, [value16]);
      scope[8] = value28;
      exports.default = fn_ExtensionDetailDialog;
      return void 0;
    }, env);
  }

  // F13403 · ExtensionDetailDialog
  function make13403(env) {
    return H.capture(function ExtensionDetailDialog(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45;
      r17 = env;
      r33 = H.scope(env);
      r3 = arg1;
      r4 = r3.detail;
      r21 = r3.onClose;
      r0 = void 0;
      r33[0] = r0;
      r19 = r17[0];
      r15 = r17[1];
      r3 = r15[7];
      r3 = Reflect.apply(r19, r0, [r3]);
      r3 = r3.useTheme;
      r3 = Reflect.apply(r3, r0, []);
      r32 = r3.colors;
      r33[0] = r32;
      r3 = r15[8];
      r3 = Reflect.apply(r19, r0, [r3]);
      r3 = r3.useT;
      r23 = Reflect.apply(r3, r0, []);
      r3 = r17[2];
      r5 = r3.default;
      r3 = r5.useRef;
      r3 = Reflect.apply(r3, r5, [r4]);
      r25 = null;
      r1 = r4 !== r25;
      if (r1) {
        r3.current = r4;
      }
      r29 = r4;
      if (!(!(r29 == r25))) {
        r29 = r3.current;
      }
      r3 = r15[9];
      r3 = Reflect.apply(r19, r0, [r3]);
      r4 = r3.useSpringPresence;
      r3 = {fromScale: 0.96};
      r2 = r29 !== r25;
      r16 = Reflect.apply(r4, r0, [r2, r3]);
      r3 = r16.mounted;
      if (!(r3)) {
        return r25;
      }
      r18 = r17[7];
      r5 = r18.jsx;
      r14 = r17[3];
      r4 = r14.Modal;
      r3 = {transparent: true, visible: null, animationType: "none", onRequestClose: null, children: null};
      r3.visible = r1;
      r3.onRequestClose = r21;
      r8 = r18.jsxs;
      r7 = r14.View;
      r6 = {style: null, children: null};
      r20 = r17[8];
      r9 = r20.backdrop;
      r6.style = r9;
      r12 = r18.jsx;
      r10 = r17[4];
      r9 = r10.default;
      r11 = r9.View;
      r9 = {style: null, pointerEvents: null, children: null};
      r13 = r14.StyleSheet;
      r22 = r13.absoluteFill;
      r13 = [];
      r13[0] = r22;
      r22 = r16.backdropStyle;
      r13[1] = r22;
      r9.style = r13;
      r13 = "none";
      r22 = r13;
      if (r1) {
        r22 = "auto";
      }
      r9.pointerEvents = r22;
      r24 = r18.jsx;
      r15 = r15[10];
      r15 = Reflect.apply(r19, r0, [r15]);
      r19 = r15.ModalBackdrop;
      r15 = {onDismiss: null, accessibilityLabel: null};
      r15.onDismiss = r21;
      r22 = "common.close";
      r26 = Reflect.apply(r23, r0, [r22]);
      r15.accessibilityLabel = r26;
      r15 = Reflect.apply(r24, r0, [r19, r15]);
      r9.children = r15;
      r11 = Reflect.apply(r12, r0, [r11, r9]);
      r9 = [];
      r9[0] = r11;
      r12 = r18.jsxs;
      r10 = r10.default;
      r11 = r10.View;
      r10 = {style: null, pointerEvents: null, accessibilityViewIsModal: true, importantForAccessibility: "yes", children: null};
      r19 = r20.card;
      r15 = [];
      r15[0] = r19;
      r19 = {backgroundColor: null};
      r24 = r32.menuBg;
      r19.backgroundColor = r24;
      r15[1] = r19;
      r16 = r16.contentStyle;
      r15[2] = r16;
      r10.style = r15;
      if (r1) {
        r13 = "auto";
      }
      r10.pointerEvents = r13;
      r16 = r18.jsx;
      r26 = r17[6];
      r15 = r26.default;
      r13 = {style: null, accessibilityRole: "header", children: null};
      r24 = r20.title;
      r19 = [];
      r19[0] = r24;
      r24 = {color: null};
      r27 = r32.text;
      r24.color = r27;
      r19[1] = r24;
      r13.style = r19;
      r1 = r29 == r25;
      r19 = void 0;
      if (!(r1)) {
        r19 = r29.name;
      }
      if (!(!(r19 == r25))) {
        r19 = "";
      }
      r13.children = r19;
      r15 = Reflect.apply(r16, r0, [r15, r13]);
      r13 = [];
      r13[0] = r15;
      r19 = r18.jsx;
      r16 = r26.default;
      r15 = {style: null, children: null};
      r27 = r20.meta;
      r24 = [];
      r24[0] = r27;
      r27 = {color: null};
      r28 = r32.textMuted;
      r27.color = r28;
      r24[1] = r27;
      r15.style = r24;
      r1 = r29 == r25;
      r24 = void 0;
      if (!(r1)) {
        r24 = r29.meta;
      }
      if (!(!(r24 == r25))) {
        r24 = "";
      }
      r15.children = r24;
      r15 = Reflect.apply(r19, r0, [r16, r15]);
      r13[1] = r15;
      r19 = r18.jsxs;
      r16 = r14.ScrollView;
      r15 = {style: null, contentContainerStyle: null, showsVerticalScrollIndicator: false, children: null};
      r24 = r20.body;
      r15.style = r24;
      r24 = r20.bodyContent;
      r15.contentContainerStyle = r24;
      r1 = r29 == r25;
      r28 = void 0;
      if (!(r1)) {
        r28 = r29.paragraphs;
      }
      if (!(!(r28 == r25))) {
        r28 = [];
      }
      r27 = r28.map;
      r24 = make24376(r33);
      r27 = Reflect.apply(r27, r28, [r24]);
      r24 = [];
      r24[0] = r27;
      r1 = r29 == r25;
      r28 = void 0;
      if (!(r1)) {
        r27 = r29.capabilities;
        r1 = r27 == r25;
        r28 = void 0;
        if (!(r1)) {
          r28 = r27.length;
        }
      }
      r27 = null;
      if (r28) {
        r31 = r18.jsx;
        r30 = r18.Fragment;
        r28 = {children: null};
        r35 = r29.capabilities;
        r34 = r35.map;
        r33 = make24377(r33);
        r33 = Reflect.apply(r34, r35, [r33]);
        r28.children = r33;
        r27 = Reflect.apply(r31, r0, [r30, r28]);
      }
      r24[1] = r27;
      r1 = r29 == r25;
      r27 = void 0;
      if (!(r1)) {
        r27 = r29.warning;
      }
      r25 = null;
      if (r27) {
        r28 = r18.jsx;
        r27 = r26.default;
        r26 = {style: null, children: null};
        r31 = r20.paragraph;
        r30 = [];
        r30[0] = r31;
        r31 = {color: null};
        r32 = r32.danger;
        r31.color = r32;
        r30[1] = r31;
        r26.style = r30;
        r29 = r29.warning;
        r26.children = r29;
        r25 = Reflect.apply(r28, r0, [r27, r26]);
      }
      r24[2] = r25;
      r15.children = r24;
      r15 = Reflect.apply(r19, r0, [r16, r15]);
      r13[2] = r15;
      r16 = r18.jsx;
      r15 = r14.View;
      r14 = {style: null, children: null};
      r19 = r20.actions;
      r14.style = r19;
      r19 = r18.jsx;
      r17 = r17[5];
      r18 = r17.default;
      r17 = {title: null, variant: "ghost", onPress: null, style: null};
      r22 = Reflect.apply(r23, r0, [r22]);
      r17.title = r22;
      r17.onPress = r21;
      r20 = r20.action;
      r17.style = r20;
      r17 = Reflect.apply(r19, r0, [r18, r17]);
      r14.children = r17;
      r14 = Reflect.apply(r16, r0, [r15, r14]);
      r13[3] = r14;
      r10.children = r13;
      r10 = Reflect.apply(r12, r0, [r11, r10]);
      r9[1] = r10;
      r6.children = r9;
      r6 = Reflect.apply(r8, r0, [r7, r6]);
      r3.children = r6;
      r3 = Reflect.apply(r5, r0, [r4, r3]);
      return r3;
    }, env);
  }

  // F24376
  function make24376(env) {
    return H.capture(function fn24376(arg1, arg2) {
      const get_p = env.p;
      const value = get_p[7];
      const get_jsx = value.jsx;
      const value2 = get_p[6];
      const get_default = value2.default;
      const value3 = {style: null, children: null};
      const value4 = get_p[8];
      const get_paragraph = value4.paragraph;
      const value5 = [];
      value5[0] = get_paragraph;
      const value6 = {color: null};
      const value7 = env[0];
      const get_textSecondary = value7.textSecondary;
      value6.color = get_textSecondary;
      value5[1] = value6;
      value3.style = value5;
      value3.children = arg1;
      return get_jsx(get_default, value3, arg2);
    }, env);
  }

  // F24377
  function make24377(env) {
    return H.capture(function fn24377(arg1) {
      const get_p = env.p;
      const value = get_p[7];
      const get_jsx = value.jsx;
      const value2 = get_p[3];
      const get_View = value2.View;
      const value3 = {style: null, children: null};
      const value4 = get_p[8];
      const get_capabilityRow = value4.capabilityRow;
      value3.style = get_capabilityRow;
      const get_jsx2 = value.jsx;
      const value5 = get_p[6];
      const get_default = value5.default;
      const value6 = {style: null, children: null};
      const get_paragraph = value4.paragraph;
      const value7 = [];
      value7[0] = get_paragraph;
      const get_capabilityLabel = value4.capabilityLabel;
      value7[1] = get_capabilityLabel;
      const value8 = {color: null};
      const value9 = env[0];
      const get_textSecondary = value9.textSecondary;
      value8.color = get_textSecondary;
      value7[2] = value8;
      value6.style = value7;
      const get_label = arg1.label;
      value6.children = get_label;
      const value10 = get_jsx2(get_default, value6);
      value3.children = value10;
      const get_id = arg1.id;
      return get_jsx(get_View, value3, get_id);
    }, env);
  }

  return make1896(void 0);
};
