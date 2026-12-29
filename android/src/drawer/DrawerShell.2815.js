// Metro 2815 · DrawerShell
module.exports = function(H) {
  // F2816
  function make2816(env) {
    return H.capture(function module2815(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DrawerShell = make18401(scope);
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
      const value9 = dependencies[5];
      const imported6 = metroRequire(value9);
      scope[5] = imported6;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value10 = {dockedRoot: null, dockedPanel: null, backdrop: null, root: null, pushRoot: null, flowRoot: null};
      const value11 = {flex: 1, flexDirection: "column", borderRightWidth: 0, paddingHorizontal: 12, paddingTop: 0, paddingBottom: 0};
      value10.dockedRoot = value11;
      const value12 = {flex: 1, flexDirection: "column"};
      value10.dockedPanel = value12;
      const value13 = {position: "absolute", left: 0, right: 0, top: 0, bottom: 0, backgroundColor: null};
      const value14 = dependencies[7];
      const imported7 = metroRequire(value14);
      const get_overlay = imported7.overlay;
      const get_dim = get_overlay.dim;
      value13.backgroundColor = get_dim;
      value10.backdrop = value13;
      const value15 = {position: "absolute", left: 0, top: 0, bottom: 0, flexDirection: "column", borderRightWidth: null, paddingHorizontal: 12, paddingTop: 0, paddingBottom: 6};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value15.borderRightWidth = get_hairlineWidth;
      value10.root = value15;
      const value16 = {borderRightWidth: 0};
      value10.pushRoot = value16;
      const value17 = {position: "relative", left: void 0, right: void 0, top: void 0, bottom: void 0, height: "100%"};
      value10.flowRoot = value17;
      const value18 = Reflect.apply(get_create, get_StyleSheet, [value10]);
      scope[6] = value18;
      return void 0;
    }, env);
  }

  // F18401 · DrawerShell
  function make18401(env) {
    return H.capture(function DrawerShell(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33;
      r7 = env;
      r4 = H.scope(env);
      r5 = arg1;
      r14 = r5.visible;
      r4[0] = r14;
      r3 = r5.docked;
      r2 = r5.push;
      r13 = r5.flow;
      r4[1] = r13;
      r16 = r5.side;
      r4[2] = r16;
      r11 = r5.colors;
      r4[3] = r11;
      r21 = r5.onClose;
      r18 = r5.panelWidth;
      r4[4] = r18;
      r17 = r5.topPad;
      r4[5] = r17;
      r10 = r5.pushStyle;
      r8 = r5.bodyOrBlank;
      r1 = void 0;
      r4[6] = r1;
      r4[7] = r1;
      r6 = r7[0];
      r5 = r7[1];
      r5 = r5[6];
      r5 = Reflect.apply(r6, r1, [r5]);
      r5 = r5.useT;
      r22 = Reflect.apply(r5, r1, []);
      r6 = r7[2];
      r12 = r6.useRef;
      r5 = r7[3];
      r9 = r5.Animated;
      r19 = r9.Value;
      r25 = -r18;
      r15 = void 0;
      r26 = r15;
      r9 = Reflect.construct(r19, [r25]);
      r9 = H.isObject(r9) ? r9 : r15;
      r9 = Reflect.apply(r12, r1, [r9]);
      r15 = r9.current;
      r4[6] = r15;
      r12 = r6.useRef;
      r9 = r5.Animated;
      r9 = r9.Value;
      r19 = void 0;
      r25 = 0;
      r26 = r19;
      r9 = Reflect.construct(r9, [r25]);
      r9 = H.isObject(r9) ? r9 : r19;
      r9 = Reflect.apply(r12, r1, [r9]);
      r20 = r9.current;
      r4[7] = r20;
      r19 = r6.useEffect;
      r12 = [];
      r12[0] = r14;
      r12[1] = r18;
      r12[2] = r15;
      r12[3] = r20;
      r9 = make29187(r4);
      r9 = Reflect.apply(r19, r1, [r9, r12]);
      r19 = r6.useMemo;
      r12 = [];
      r12[0] = r13;
      r12[1] = r18;
      r12[2] = r17;
      r9 = r11.sidebarBackground;
      r12[3] = r9;
      r9 = r11.border;
      r12[4] = r9;
      r12[5] = r16;
      r9 = make29188(r4);
      r12 = Reflect.apply(r19, r1, [r9, r12]);
      r9 = r6.useMemo;
      r6 = [];
      r6[0] = r18;
      r6[1] = r17;
      r17 = r11.sidebarBackground;
      r6[2] = r17;
      r17 = r11.border;
      r6[3] = r17;
      r6[4] = r16;
      r6[5] = r15;
      r4 = make29189(r4);
      r18 = Reflect.apply(r9, r1, [r4, r6]);
      r6 = r7[5];
      if (!(r3)) {
        if (!(r2)) {
          r4 = r6.jsxs;
          r3 = r5.View;
          r2 = {style: null, pointerEvents: null, children: null};
          r9 = r5.StyleSheet;
          r9 = r9.absoluteFill;
          r2.style = r9;
          r9 = "none";
          if (r14) {
            r9 = "auto";
          }
          r2.pointerEvents = r9;
          r15 = r6.jsx;
          r9 = r5.Animated;
          r14 = r9.View;
          r9 = {style: null, children: null};
          r17 = r7[6];
          r19 = r17.backdrop;
          r16 = [];
          r16[0] = r19;
          r19 = {opacity: null};
          r19.opacity = r20;
          r16[1] = r19;
          r9.style = r16;
          r20 = r6.jsx;
          r19 = r5.Pressable;
          r16 = {style: null, onPress: null, accessibilityRole: "button", accessibilityLabel: null};
          r23 = r5.StyleSheet;
          r23 = r23.absoluteFill;
          r16.style = r23;
          r16.onPress = r21;
          r21 = "common.close";
          r21 = Reflect.apply(r22, r1, [r21]);
          r16.accessibilityLabel = r21;
          r16 = Reflect.apply(r20, r1, [r19, r16]);
          r9.children = r16;
          r14 = Reflect.apply(r15, r1, [r14, r9]);
          r9 = [];
          r9[0] = r14;
          r16 = r6.jsx;
          r14 = r5.Animated;
          r15 = r14.View;
          r14 = {style: null, children: null};
          r19 = r17.root;
          r17 = [];
          r17[0] = r19;
          r17[1] = r18;
          r14.style = r17;
          r14.children = r8;
          r14 = Reflect.apply(r16, r1, [r15, r14]);
          r9[1] = r14;
          r2.children = r9;
          r2 = Reflect.apply(r4, r1, [r3, r2]);
          return r2;
        }
        r4 = r6.jsx;
        r2 = r7[4];
        r2 = r2.default;
        r3 = r2.View;
        r2 = r7[6];
        r14 = r2.root;
        r9 = [];
        r9[0] = r14;
        r14 = r2.pushRoot;
        r9[1] = r14;
        if (r13) {
          r13 = r2.flowRoot;
        }
        r2 = {style: null, pointerEvents: "auto", children: null};
        r9[2] = r13;
        r9[3] = r12;
        r9[4] = r10;
        r2.style = r9;
        r2.children = r8;
        r2 = Reflect.apply(r4, r1, [r3, r2]);
        return r2;
      }
      r4 = r6.jsx;
      r3 = r5.View;
      r2 = {style: null, children: null};
      r9 = r7[6];
      r10 = r9.dockedRoot;
      r7 = [];
      r7[0] = r10;
      r10 = {backgroundColor: null};
      r11 = r11.sidebarBackground;
      r10.backgroundColor = r11;
      r7[1] = r10;
      r2.style = r7;
      r7 = r6.jsx;
      r6 = r5.View;
      r5 = {style: null, children: null};
      r9 = r9.dockedPanel;
      r5.style = r9;
      r5.children = r8;
      r5 = Reflect.apply(r7, r1, [r6, r5]);
      r2.children = r5;
      r2 = Reflect.apply(r4, r1, [r3, r2]);
      return r2;
    }, env);
  }

  // F29187
  function make29187(env) {
    return H.capture(function fn29187() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r4 = env;
      r0 = r4[0];
      r8 = env.p;
      r1 = r8[3];
      r3 = r1.Animated;
      r1 = r3.parallel;
      r2 = r8[3];
      r7 = r2.Animated;
      r6 = r7.timing;
      r5 = r4[6];
      if (!(r0)) {
        r0 = {toValue: null, duration: 240, easing: null, useNativeDriver: true};
        r2 = r4[4];
        r2 = -r2;
        r0.toValue = r2;
        r2 = r8[3];
        r10 = r2.Easing;
        r9 = r10.in;
        r2 = r8[3];
        r2 = r2.Easing;
        r2 = r2.cubic;
        r2 = Reflect.apply(r9, r10, [r2]);
        r0.easing = r2;
        r2 = Reflect.apply(r6, r7, [r5, r0]);
        r0 = [];
        r0[0] = r2;
        r2 = r8[3];
        r11 = r2.Animated;
        r10 = r11.timing;
        r9 = r4[7];
        r2 = {toValue: 0, duration: 240, easing: null, useNativeDriver: true};
        r12 = r8[3];
        r14 = r12.Easing;
        r13 = r14.in;
        r12 = r8[3];
        r12 = r12.Easing;
        r12 = r12.cubic;
        r12 = Reflect.apply(r13, r14, [r12]);
        r2.easing = r12;
        r2 = Reflect.apply(r10, r11, [r9, r2]);
        r0[1] = r2;
        r2 = Reflect.apply(r1, r3, [r0]);
      } else {
        r0 = {toValue: 0, duration: 260, easing: null, useNativeDriver: true};
        r9 = r8[3];
        r11 = r9.Easing;
        r10 = r11.out;
        r9 = r8[3];
        r9 = r9.Easing;
        r9 = r9.cubic;
        r9 = Reflect.apply(r10, r11, [r9]);
        r0.easing = r9;
        r5 = Reflect.apply(r6, r7, [r5, r0]);
        r0 = [];
        r0[0] = r5;
        r5 = r8[3];
        r7 = r5.Animated;
        r6 = r7.timing;
        r5 = r4[7];
        r4 = {toValue: 1, duration: 260, easing: null, useNativeDriver: true};
        r9 = r8[3];
        r10 = r9.Easing;
        r9 = r10.out;
        r8 = r8[3];
        r8 = r8.Easing;
        r8 = r8.cubic;
        r8 = Reflect.apply(r9, r10, [r8]);
        r4.easing = r8;
        r4 = Reflect.apply(r6, r7, [r5, r4]);
        r0[1] = r4;
        r2 = Reflect.apply(r1, r3, [r0]);
      }
      r0 = H.scope(null);
      r0[0] = r2;
      r1 = r2.start;
      r1 = Reflect.apply(r1, r2, []);
      r0 = make35159(r0);
      return r0;
    }, env);
  }

  // F29188
  function make29188(env) {
    return H.capture(function fn29188() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8;
      r5 = env;
      r6 = r5[1];
      r7 = "100%";
      if (!(r6)) {
        r7 = r5[4];
      }
      r4 = {width: null, paddingTop: null, backgroundColor: null, borderRightColor: null, left: null, right: null};
      r4.width = r7;
      r7 = r5[5];
      r4.paddingTop = r7;
      r7 = r5[3];
      r8 = r7.sidebarBackground;
      r4.backgroundColor = r8;
      r7 = r7.border;
      r4.borderRightColor = r7;
      r2 = void 0;
      if (!(r6)) {
        r8 = r5[2];
        r7 = "right";
        r3 = 0;
        if (!(!(r8 === r7))) {
          r3 = void 0;
        }
        r2 = r3;
      }
      r4.left = r2;
      r2 = void 0;
      if (!(r6)) {
        r6 = r5[2];
        r5 = "right";
        r1 = void 0;
        if (!(!(r6 === r5))) {
          r1 = 0;
        }
        r2 = r1;
      }
      r4.right = r2;
      return r4;
    }, env);
  }

  // F29189
  function make29189(env) {
    return H.capture(function fn29189() {
      var r0, r1, r2, r3, r4, r5, r6, r7;
      r5 = env;
      r4 = {width: null, paddingTop: null, backgroundColor: null, borderRightColor: null, left: null, right: null, transform: null};
      r6 = r5[4];
      r4.width = r6;
      r6 = r5[5];
      r4.paddingTop = r6;
      r6 = r5[3];
      r7 = r6.sidebarBackground;
      r4.backgroundColor = r7;
      r6 = r6.border;
      r4.borderRightColor = r6;
      r7 = r5[2];
      r6 = "right";
      r2 = r7 === r6;
      r1 = 0;
      if (r2) {
        r1 = void 0;
      }
      r4.left = r1;
      r1 = void 0;
      if (r2) {
        r1 = 0;
      }
      r4.right = r1;
      r6 = {translateX: null};
      r5 = r5[6];
      r6.translateX = r5;
      r5 = [];
      r5[0] = r6;
      r4.transform = r5;
      return r4;
    }, env);
  }

  // F35159
  function make35159(env) {
    return H.capture(function fn35159() {
      const value = env[0];
      const get_stop = value.stop;
      return Reflect.apply(get_stop, value, []);
    }, env);
  }

  return make2816(void 0);
};
