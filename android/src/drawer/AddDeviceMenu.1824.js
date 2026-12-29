// Metro 1824 · AddDeviceMenu
module.exports = function(H) {
  // F1825
  function make1825(env) {
    return H.capture(function module1824(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[11] = make12687(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.AddDeviceMenu = make12686(scope);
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
      scope[7] = 148;
      scope[8] = 240;
      scope[9] = 4;
      scope[10] = 8;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value13 = {button: null, layer: null, panel: null, row: null, rowLabel: null};
      const value14 = {width: null, height: null, alignItems: "center", justifyContent: "center"};
      const value15 = dependencies[12];
      const imported9 = metroRequire(value15);
      const get_TOP_BAR_CONTROL_SIZE = imported9.TOP_BAR_CONTROL_SIZE;
      value14.width = get_TOP_BAR_CONTROL_SIZE;
      const value16 = dependencies[12];
      const imported10 = metroRequire(value16);
      const get_TOP_BAR_CONTROL_SIZE2 = imported10.TOP_BAR_CONTROL_SIZE;
      value14.height = get_TOP_BAR_CONTROL_SIZE2;
      value13.button = value14;
      const value17 = {flex: 1};
      value13.layer = value17;
      const value18 = {position: "absolute", borderRadius: 12, borderCurve: "continuous", borderWidth: 1, paddingVertical: 4};
      value13.panel = value18;
      const value19 = {paddingVertical: 10, paddingHorizontal: 12};
      value13.row = value19;
      const value20 = {fontSize: 15};
      value13.rowLabel = value20;
      const value21 = Reflect.apply(get_create, get_StyleSheet, [value13]);
      scope[12] = value21;
      return void 0;
    }, env);
  }

  // F12686 · AddDeviceMenu
  function make12686(env) {
    return H.capture(function AddDeviceMenu(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var step;
      r21 = env;
      r25 = H.scope(null);
      r7 = arg1;
      r8 = r7.onScan;
      r25[0] = r8;
      r7 = r7.onPickAlbum;
      r25[1] = r7;
      r1 = void 0;
      r25[2] = r1;
      r25[3] = r1;
      r25[4] = r1;
      r25[5] = r1;
      r25[6] = r1;
      r15 = r21[0];
      r13 = r21[1];
      r7 = r13[7];
      r7 = Reflect.apply(r15, r1, [r7]);
      r7 = r7.useTheme;
      r7 = Reflect.apply(r7, r1, []);
      r28 = r7.colors;
      r7 = r13[8];
      r7 = Reflect.apply(r15, r1, [r7]);
      r7 = r7.useT;
      r27 = Reflect.apply(r7, r1, []);
      r26 = r21[3];
      r7 = r26.useWindowDimensions;
      r7 = Reflect.apply(r7, r1, []);
      r12 = r7.width;
      r8 = r21[2];
      r7 = r8.useRef;
      r4 = null;
      r17 = Reflect.apply(r7, r1, [r4]);
      r25[2] = r17;
      r7 = r8.useState;
      r9 = Reflect.apply(r7, r1, [r4]);
      r10 = r9;
      r7 = H.begin(r10);
      r9 = r10;
      step = H.next(r7); if (step) { r9 = step.value; } else { r7 = r9 = void 0; };
      r11 = r7;
      r2 = r11 === r1;
      r18 = void 0;
      if (!(r2)) {
        r18 = r9;
      }
      r9 = void 0;
      if (!(r2)) {
        step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
        r11 = r7;
        r3 = r11 === r1;
        r9 = void 0;
        r2 = r3;
        if (!(r3)) {
          r9 = r10;
          r2 = r3;
        }
      }
      r25[3] = r9;
      if (!(r2)) {
        H.close(r7, false);
      }
      r7 = r8.useRef;
      r9 = Reflect.apply(r7, r1, [r4]);
      if (r18) {
        r9.current = r18;
      }
      r7 = r18;
      if (!(!(r7 == r4))) {
        r7 = r9.current;
      }
      r8 = r8.useRef;
      r8 = Reflect.apply(r8, r1, [r4]);
      r25[4] = r8;
      r14 = make23867(r25);
      r8 = r13[9];
      r8 = Reflect.apply(r15, r1, [r8]);
      r9 = r8.useMenuPresence;
      r2 = !r18;
      r8 = {onHidden: null};
      r8.onHidden = r14;
      r2 = !r2;
      r24 = Reflect.apply(r9, r1, [r2, r8]);
      r20 = make23869(r25);
      r25[5] = r20;
      r8 = make23870(r25);
      r25[6] = r8;
      r31 = 0;
      if (r7) {
        r8 = globalThis;
        r10 = H.globalValue("Math");
        r9 = r10.max;
        r2 = r21[10];
        r11 = r7.x;
        r8 = r7.width;
        r8 = r11 + r8;
        r8 = r12 - r8;
        r31 = Reflect.apply(r9, r10, [r2, r8]);
      }
      if (!(r7)) {
        r2 = r21[7];
        r29 = r2;
      } else {
        r8 = globalThis;
        r10 = H.globalValue("Math");
        r9 = r10.min;
        r6 = r21[8];
        r11 = H.globalValue("Math");
        r8 = r11.max;
        r3 = r21[7];
        r12 = r12 - r31;
        r5 = r21[10];
        r0 = r12 - r5;
        r8 = Reflect.apply(r8, r11, [r3, r0]);
        r29 = Reflect.apply(r9, r10, [r6, r8]);
        r2 = r3;
      }
      r30 = 0;
      if (r7) {
        r9 = r7.y;
        r8 = r7.height;
        r8 = r9 + r8;
        r3 = r21[9];
        r30 = r8 + r3;
      }
      r16 = make23868(r25);
      r22 = r21[6];
      r9 = r22.jsxs;
      r8 = r22.Fragment;
      r12 = r22.jsx;
      r11 = r26.TouchableOpacity;
      r10 = {ref: null, style: null, onPress: null, accessibilityRole: "button", accessibilityLabel: null, accessibilityState: null, hitSlop: 8, children: null};
      r10.ref = r17;
      r23 = r21[12];
      r17 = r23.button;
      r10.style = r17;
      r10.onPress = r16;
      r16 = "devices.add.title";
      r16 = Reflect.apply(r27, r1, [r16]);
      r10.accessibilityLabel = r16;
      r16 = {expanded: null};
      r3 = !r18;
      r3 = !r3;
      r16.expanded = r3;
      r10.accessibilityState = r16;
      r16 = r22.jsx;
      r13 = r13[10];
      r13 = Reflect.apply(r15, r1, [r13]);
      r15 = r13.IconPlusOutline16;
      if (!(r18)) {
        r17 = r28.text;
      } else {
        r17 = r28.accent;
      }
      r13 = {size: 20, color: null};
      r13.color = r17;
      r13 = Reflect.apply(r16, r1, [r15, r13]);
      r10.children = r13;
      r11 = Reflect.apply(r12, r1, [r11, r10]);
      r10 = [];
      r10[0] = r11;
      r12 = r24.mounted;
      r11 = null;
      if (r12) {
        r11 = null;
        if (r7) {
          r13 = r22.jsx;
          r12 = r26.Modal;
          r7 = {transparent: true, visible: null, animationType: "none", onRequestClose: null, onDismiss: null, statusBarTranslucent: true, children: null};
          r4 = !r18;
          r4 = !r4;
          r7.visible = r4;
          r7.onRequestClose = r20;
          r7.onDismiss = r14;
          r16 = r22.jsxs;
          r15 = r26.View;
          r14 = {style: null, pointerEvents: null, children: null};
          r17 = r23.layer;
          r14.style = r17;
          r17 = "none";
          if (r18) {
            r17 = "auto";
          }
          r14.pointerEvents = r17;
          r19 = r22.jsx;
          r18 = r26.TouchableOpacity;
          r17 = {activeOpacity: 1, style: null, onPress: null, importantForAccessibility: "no", accessibilityElementsHidden: true};
          r26 = r26.StyleSheet;
          r26 = r26.absoluteFill;
          r17.style = r26;
          r17.onPress = r20;
          r18 = Reflect.apply(r19, r1, [r18, r17]);
          r17 = [];
          r17[0] = r18;
          r20 = r22.jsxs;
          r18 = r21[4];
          r18 = r18.default;
          r19 = r18.View;
          r18 = {style: null, accessibilityViewIsModal: true, children: null};
          r26 = r23.panel;
          r23 = [];
          r23[0] = r26;
          r26 = {right: null, top: null, minWidth: null, maxWidth: null, backgroundColor: null, borderColor: null};
          r26.right = r31;
          r26.top = r30;
          r26.minWidth = r2;
          r26.maxWidth = r29;
          r29 = r28.menuBg;
          r26.backgroundColor = r29;
          r28 = r28.menuBorder;
          r26.borderColor = r28;
          r23[1] = r26;
          r24 = r24.contentStyle;
          r23[2] = r24;
          r18.style = r23;
          r23 = r22.jsx;
          r24 = r21[11];
          r21 = {label: null, onPress: null};
          r26 = "pair.scanAdd";
          r26 = Reflect.apply(r27, r1, [r26]);
          r21.label = r26;
          r26 = make23871(r25);
          r21.onPress = r26;
          r23 = Reflect.apply(r23, r1, [r24, r21]);
          r21 = [];
          r21[0] = r23;
          r23 = r22.jsx;
          r22 = {label: null, onPress: null};
          r26 = "pair.scanFromAlbum";
          r26 = Reflect.apply(r27, r1, [r26]);
          r22.label = r26;
          r25 = make23872(r25);
          r22.onPress = r25;
          r22 = Reflect.apply(r23, r1, [r24, r22]);
          r21[1] = r22;
          r18.children = r21;
          r18 = Reflect.apply(r20, r1, [r19, r18]);
          r17[1] = r18;
          r14.children = r17;
          r14 = Reflect.apply(r16, r1, [r15, r14]);
          r7.children = r14;
          r11 = Reflect.apply(r13, r1, [r12, r7]);
        }
      }
      r7 = {children: null};
      r10[1] = r11;
      r7.children = r10;
      r7 = Reflect.apply(r9, r1, [r8, r7]);
      return r7;
    }, env);
  }

  // F12687 · MenuRow
  function make12687(env) {
    return H.capture(function MenuRow(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = env;
            r5 = arg1;
            r3 = r10[0];
            r2 = r10[1];
            r4 = r2[11];
            r1 = void 0;
            r4 = Reflect.apply(r3, r1, [r4]);
            r4 = r4.c;
            r0 = 9;
            r4 = Reflect.apply(r4, r1, [r0]);
            r7 = r5.label;
            r6 = r5.onPress;
            r2 = r2[7];
            r2 = Reflect.apply(r3, r1, [r2]);
            r2 = r2.useTheme;
            r2 = Reflect.apply(r2, r1, []);
            r5 = r2.colors;
            r3 = r4[0];
            r2 = r5.text;
            if (!(r3 === r2)) { block = 90; continue; }
            r3 = r4[1];
            block = 148; continue;
          case 90:
            r2 = r10[12];
            r8 = r2.rowLabel;
            r2 = [];
            r2[0] = r8;
            r8 = {color: null};
            r9 = r5.text;
            r8.color = r9;
            r2[1] = r8;
            r5 = r5.text;
            r0 = 0;
            r4[r0] = r5;
            r0 = 1;
            r4[r0] = r2;
            r3 = r2;
          case 148:
            r2 = r4[2];
            if (!(r2 === r7)) { block = 170; continue; }
            r2 = r4[3];
            if (!(r2 === r3)) { block = 170; continue; }
            r5 = r4[4];
            block = 236; continue;
          case 170:
            r2 = r10[6];
            r9 = r2.jsx;
            r2 = r10[5];
            r8 = r2.default;
            r2 = {style: null, numberOfLines: 1, children: null};
            r2.style = r3;
            r2.children = r7;
            r2 = Reflect.apply(r9, r1, [r8, r2]);
            r0 = 2;
            r4[r0] = r7;
            r0 = 3;
            r4[r0] = r3;
            r0 = 4;
            r4[r0] = r2;
            r5 = r2;
          case 236:
            r2 = r4[5];
            if (!(r2 === r7)) { block = 266; continue; }
            r2 = r4[6];
            if (!(r2 === r6)) { block = 266; continue; }
            r2 = r4[7];
            if (!(r2 === r5)) { block = 266; continue; }
            r2 = r4[8];
            block = 357; continue;
          case 266:
            r3 = r10[6];
            r9 = r3.jsx;
            r3 = r10[3];
            r8 = r3.TouchableOpacity;
            r3 = {style: null, activeOpacity: 0.6, onPress: null, accessibilityRole: "menuitem", accessibilityLabel: null, children: null};
            r10 = r10[12];
            r10 = r10.row;
            r3.style = r10;
            r3.onPress = r6;
            r3.accessibilityLabel = r7;
            r3.children = r5;
            r3 = Reflect.apply(r9, r1, [r8, r3]);
            r0 = 5;
            r4[r0] = r7;
            r0 = 6;
            r4[r0] = r6;
            r0 = 7;
            r4[r0] = r5;
            r0 = 8;
            r4[r0] = r3;
            r2 = r3;
          case 357:
            return r2;
        }
      }
    }, env);
  }

  // F23867 · flush
  function make23867(env) {
    return H.capture(function flush() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r2 = r1[4];
      r1 = r2.current;
      r0 = null;
      r2.current = r0;
      if (!(r1 == r0)) {
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F23868 · open
  function make23868(env) {
    return H.capture(function open() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[2];
      r3 = r2.current;
      r0 = null;
      if (!(r3 == r0)) {
        r2 = r3.measureInWindow;
        r1 = make32410(r1);
        r1 = Reflect.apply(r2, r3, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F23869 · close
  function make23869(env) {
    return H.capture(function close() {
      const value = env[3];
      return value(null);
    }, env);
  }

  // F23870 · run
  function make23870(env) {
    return H.capture(function run(arg1) {
    }, env);
  }

  // F23871 · onPress
  function make23871(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[6];
      r4 = r2[0];
      if (!(typeof r3 === "function")) {
        r5 = "Trying to call a non-function";
        r3 = H.invalid(r5);
      }
      r3 = r2[4];
      r3.current = r4;
      r3 = r2[5];
      if (!(typeof r3 === "function")) {
        r5 = "Trying to call a non-function";
        r3 = H.invalid(r5);
      }
      r2 = r2[3];
      r0 = null;
      r1 = void 0;
      r2 = Reflect.apply(r2, r1, [r0]);
      return r1;
    }, env);
  }

  // F23872 · onPress
  function make23872(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[6];
      r4 = r2[1];
      if (!(typeof r3 === "function")) {
        r5 = "Trying to call a non-function";
        r3 = H.invalid(r5);
      }
      r3 = r2[4];
      r3.current = r4;
      r3 = r2[5];
      if (!(typeof r3 === "function")) {
        r5 = "Trying to call a non-function";
        r3 = H.invalid(r5);
      }
      r2 = r2[3];
      r0 = null;
      r1 = void 0;
      r2 = Reflect.apply(r2, r1, [r0]);
      return r1;
    }, env);
  }

  // F32410
  function make32410(env) {
    return H.capture(function fn32410(arg1, arg2, arg3, arg4) {
      const value = env[3];
      const value2 = {x: null, y: null, width: null, height: null};
      value2.x = arg1;
      value2.y = arg2;
      value2.width = arg3;
      value2.height = arg4;
      return value(value2);
    }, env);
  }

  return make1825(void 0);
};
