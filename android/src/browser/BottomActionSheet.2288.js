// Metro 2288 · BottomActionSheet
module.exports = function(H) {
  // F2289
  function make2289(env) {
    return H.capture(function module2288(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.BottomActionSheet = make16084(scope);
      exports.SheetCloseActionContext = void 0;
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
      const value9 = dependencies[4];
      const imported6 = metroRequire(value9);
      const get_default3 = imported6.default;
      const value10 = dependencies[5];
      const imported7 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[5] = value11;
      const value12 = dependencies[4];
      const imported8 = metroRequire(value12);
      const get_default4 = imported8.default;
      const value13 = dependencies[6];
      const imported9 = metroRequire(value13);
      const value14 = Reflect.apply(get_default4, imported8, [imported9]);
      scope[6] = value14;
      const value15 = dependencies[7];
      const imported10 = metroRequire(value15);
      scope[7] = imported10;
      const get_default5 = value4.default;
      const get_createContext = get_default5.createContext;
      const value16 = Reflect.apply(get_createContext, get_default5, [null]);
      exports.SheetCloseActionContext = value16;
      scope[8] = value16;
      const value17 = {code: "(function BottomActionSheetTsx1(){let[backdropProgress]=this.__closure;return{opacity:backdropProgress.value};})"};
      scope[9] = value17;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value18 = {wrap: null, card: null, title: null, scroll: null, closeRow: null, closeLabel: null};
      const value19 = {flex: 1};
      value18.wrap = value19;
      const value20 = {position: "absolute", left: 0, right: 0, bottom: 0, maxHeight: "88%", borderTopLeftRadius: 20, borderTopRightRadius: 20, paddingHorizontal: 16, paddingTop: 14};
      value18.card = value20;
      const value21 = {fontSize: 15, fontWeight: "700", paddingHorizontal: 12, paddingBottom: 8};
      value18.title = value21;
      const value22 = {flexGrow: 0};
      value18.scroll = value22;
      const value23 = {flexDirection: "row", alignItems: "center", gap: 10, paddingHorizontal: 12, paddingVertical: 10};
      value18.closeRow = value23;
      const value24 = {fontSize: 15};
      value18.closeLabel = value24;
      const value25 = Reflect.apply(get_create, get_StyleSheet, [value18]);
      scope[10] = value25;
      return void 0;
    }, env);
  }

  // F16084 · BottomActionSheet
  function make16084(env) {
    return H.capture(function BottomActionSheet(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, step;
      r22 = env;
      r19 = H.scope(env);
      r6 = arg1;
      r17 = r6.visible;
      r19[0] = r17;
      r30 = r6.title;
      r34 = r6.onClose;
      r27 = r6.children;
      r3 = void 0;
      r19[1] = r3;
      r19[2] = r3;
      r19[3] = r3;
      r7 = r22[2];
      r8 = r7.useContext;
      r6 = r22[8];
      r25 = Reflect.apply(r8, r3, [r6]);
      r24 = r22[0];
      r21 = r22[1];
      r6 = r21[8];
      r6 = Reflect.apply(r24, r3, [r6]);
      r6 = r6.useTheme;
      r6 = Reflect.apply(r6, r3, []);
      r28 = r6.colors;
      r6 = r21[9];
      r6 = Reflect.apply(r24, r3, [r6]);
      r6 = r6.useSafeAreaInsets;
      r31 = Reflect.apply(r6, r3, []);
      r6 = r21[10];
      r6 = Reflect.apply(r24, r3, [r6]);
      r6 = r6.useWindowSize;
      r6 = Reflect.apply(r6, r3, []);
      r12 = r6.height;
      r6 = r21[11];
      r6 = Reflect.apply(r24, r3, [r6]);
      r6 = r6.useReduceMotionPreference;
      r6 = Reflect.apply(r6, r3, []);
      r5 = false;
      r4 = r6 === r5;
      r19[1] = r4;
      r6 = r7.useRef;
      r0 = 0;
      r8 = Reflect.apply(r6, r3, [r0]);
      r19[2] = r8;
      r6 = r7.useRef;
      r9 = Reflect.apply(r6, r3, [r0]);
      r6 = r7.useRef;
      r6 = Reflect.apply(r6, r3, [r5]);
      if (r17) {
        r10 = r6.current;
        if (!(r10)) {
          r8 = r8.current;
          if (!(r8)) {
            r10 = globalThis;
            r11 = H.globalValue("Math");
            r10 = r11.min;
            r1 = 0.62;
            r2 = r12 * r1;
            r1 = 520;
            r8 = Reflect.apply(r10, r11, [r2, r1]);
          }
          r9.current = r8;
        }
      }
      r6.current = r17;
      r6 = r21[12];
      r6 = Reflect.apply(r24, r3, [r6]);
      r8 = r6.useSpringPresence;
      r6 = {fromY: null, fromScale: 0.98, preset: "sheet"};
      r9 = r9.current;
      r6.fromY = r9;
      r20 = Reflect.apply(r8, r3, [r17, r6]);
      r13 = r22[4];
      r6 = r13.useSharedValue;
      r0 = 0;
      if (r17) {
        r0 = 1;
      }
      r6 = Reflect.apply(r6, r3, [r0]);
      r19[3] = r6;
      r9 = r7.useEffect;
      r8 = [];
      r8[0] = r17;
      r8[1] = r4;
      r8[2] = r6;
      r7 = make26531(r19);
      r7 = Reflect.apply(r9, r3, [r7, r8]);
      r7 = r13.useAnimatedStyle;
      r9 = r22[9];
      r8 = [];
      r8[0] = r9;
      r8[1] = r6;
      r6 = H.scope(null);
      r6[0] = r3;
      r11 = r8;
      r9 = H.begin(r11);
      r8 = r11;
      step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
      r8 = r9;
      r4 = r8 === r3;
      r8 = void 0;
      if (!(r4)) {
        r8 = r10;
      }
      r10 = void 0;
      if (!(r4)) {
        step = H.next(r9); if (step) { r11 = step.value; } else { r9 = r11 = void 0; };
        r12 = r9;
        r5 = r12 === r3;
        r10 = void 0;
        r4 = r5;
        if (!(r5)) {
          r10 = r11;
          r4 = r5;
        }
      }
      r6[0] = r10;
      if (!(r4)) {
        H.close(r9, false);
      }
      r6 = make33779(r6);
      r9 = [];
      r9[0] = r10;
      r6.__closure = r9;
      r0 = 8614111820422.0;
      r6.__workletHash = r0;
      r6.__initData = r8;
      r32 = Reflect.apply(r7, r3, [r6]);
      r6 = r20.mounted;
      if (!(r6)) {
        r4 = null;
        return r4;
      }
      r23 = r22[7];
      r8 = r23.jsx;
      r18 = r22[3];
      r7 = r18.Modal;
      r6 = {transparent: true, visible: null, animationType: "none", onRequestClose: null, children: null};
      r9 = r20.mounted;
      r6.visible = r9;
      r6.onRequestClose = r34;
      r11 = r23.jsxs;
      r10 = r18.View;
      r9 = {style: null, pointerEvents: null, children: null};
      r26 = r22[10];
      r12 = r26.wrap;
      r9.style = r12;
      r16 = "none";
      r12 = r16;
      if (r17) {
        r12 = "auto";
      }
      r9.pointerEvents = r12;
      r15 = r23.jsx;
      r12 = r13.default;
      r14 = r12.View;
      r12 = {style: null, pointerEvents: null, children: null};
      r29 = r18.StyleSheet;
      r33 = r29.absoluteFill;
      r29 = [];
      r29[0] = r33;
      r29[1] = r32;
      r12.style = r29;
      r29 = r16;
      if (r17) {
        r29 = "auto";
      }
      r12.pointerEvents = r29;
      r33 = r23.jsx;
      r29 = r21[13];
      r29 = Reflect.apply(r24, r3, [r29]);
      r32 = r29.ModalBackdrop;
      r29 = {onDismiss: null, dim: "dimMedium"};
      r29.onDismiss = r34;
      r29 = Reflect.apply(r33, r3, [r32, r29]);
      r12.children = r29;
      r14 = Reflect.apply(r15, r3, [r14, r12]);
      r12 = [];
      r12[0] = r14;
      r15 = r23.jsxs;
      r13 = r13.default;
      r14 = r13.View;
      r13 = {onLayout: null, style: null, pointerEvents: null, children: null};
      r19 = make26532(r19);
      r13.onLayout = r19;
      r29 = r26.card;
      r19 = [];
      r19[0] = r29;
      r29 = {backgroundColor: null, paddingBottom: null};
      r32 = r28.cardBg;
      r29.backgroundColor = r32;
      r31 = r31.bottom;
      r0 = 16;
      r31 = r0 + r31;
      r29.paddingBottom = r31;
      r19[1] = r29;
      r20 = r20.contentStyle;
      r19[2] = r20;
      r13.style = r19;
      if (r17) {
        r16 = "box-none";
      }
      r13.pointerEvents = r16;
      r19 = null;
      if (r30) {
        r29 = r23.jsx;
        r16 = r22[6];
        r20 = r16.default;
        r16 = {style: null, children: null};
        r32 = r26.title;
        r31 = [];
        r31[0] = r32;
        r32 = {color: null};
        r33 = r28.text;
        r32.color = r33;
        r31[1] = r32;
        r16.style = r31;
        r16.children = r30;
        r19 = Reflect.apply(r29, r3, [r20, r16]);
      }
      r16 = [];
      r16[0] = r19;
      r20 = r23.jsx;
      r19 = r18.ScrollView;
      r18 = {showsVerticalScrollIndicator: false, style: null, children: null};
      r29 = r26.scroll;
      r18.style = r29;
      r18.children = r27;
      r18 = Reflect.apply(r20, r3, [r19, r18]);
      r16[1] = r18;
      r17 = null;
      if (r25) {
        r20 = r23.jsxs;
        r18 = r22[5];
        r19 = r18.default;
        r18 = {style: null, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
        r27 = r26.closeRow;
        r18.style = r27;
        r27 = r25.label;
        r18.accessibilityLabel = r27;
        r27 = r25.onPress;
        r18.onPress = r27;
        r27 = r23.jsx;
        r21 = r21[14];
        r21 = Reflect.apply(r24, r3, [r21]);
        r24 = r21.IconCloseOutline16;
        r21 = {size: 16, color: null};
        r29 = r28.textSecondary;
        r21.color = r29;
        r24 = Reflect.apply(r27, r3, [r24, r21]);
        r21 = [];
        r21[0] = r24;
        r24 = r23.jsx;
        r22 = r22[6];
        r23 = r22.default;
        r22 = {numberOfLines: 1, style: null, children: null};
        r27 = r26.closeLabel;
        r26 = [];
        r26[0] = r27;
        r27 = {color: null};
        r28 = r28.text;
        r27.color = r28;
        r26[1] = r27;
        r22.style = r26;
        r25 = r25.label;
        r22.children = r25;
        r22 = Reflect.apply(r24, r3, [r23, r22]);
        r21[1] = r22;
        r18.children = r21;
        r17 = Reflect.apply(r20, r3, [r19, r18]);
      }
      r16[2] = r17;
      r13.children = r16;
      r13 = Reflect.apply(r15, r3, [r14, r13]);
      r12[1] = r13;
      r9.children = r12;
      r9 = Reflect.apply(r11, r3, [r10, r9]);
      r6.children = r9;
      r6 = Reflect.apply(r8, r3, [r7, r6]);
      return r6;
    }, env);
  }

  // F26531
  function make26531(env) {
    return H.capture(function fn26531() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = env;
      r3 = r4[1];
      r5 = r4[3];
      if (!(r3)) {
        r6 = r4[0];
        r0 = 0;
        if (r6) {
          r0 = 1;
        }
        r5.value = r0;
        r3 = void 0;
        return r3;
      }
      r6 = env.p;
      r6 = r6[4];
      r6 = r6.withTiming;
      r4 = r4[0];
      r0 = 0;
      if (r4) {
        r0 = 1;
      }
      r1 = 160;
      if (r4) {
        r1 = 200;
      }
      r4 = {duration: null};
      r4.duration = r1;
      r3 = void 0;
      r4 = Reflect.apply(r6, r3, [r0, r4]);
      r5.value = r4;
      return r3;
    }, env);
  }

  // F26532 · onLayout
  function make26532(env) {
    return H.capture(function onLayout(arg1) {
      const value = env[2];
      const get_nativeEvent = arg1.nativeEvent;
      const get_layout = get_nativeEvent.layout;
      const get_height = get_layout.height;
      value.current = get_height;
      return void 0;
    }, env);
  }

  // F33779 · BottomActionSheetTsx1
  function make33779(env) {
    return H.capture(function BottomActionSheetTsx1() {
      const value = {opacity: null};
      const value2 = env[0];
      const get_value = value2.value;
      value.opacity = get_value;
      return value;
    }, env);
  }

  return make2289(void 0);
};
