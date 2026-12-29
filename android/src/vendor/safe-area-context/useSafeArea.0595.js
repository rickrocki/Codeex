// Metro 595 · useSafeArea
module.exports = function(H) {
  // F596
  function make596(env) {
    return H.capture(function module595(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.SafeAreaConsumer = void 0;
      exports.SafeAreaContext = void 0;
      exports.SafeAreaCornerAdaptedInsetsContext = void 0;
      exports.SafeAreaFrameContext = void 0;
      exports.SafeAreaInsetsContext = void 0;
      exports.SafeAreaListener = make5796(scope);
      exports.SafeAreaProvider = make5795(scope);
      exports.useSafeArea = make5800(scope);
      exports.useSafeAreaFrame = make5798(scope);
      exports.useSafeAreaInsets = make5797(scope);
      exports.withSafeAreaInsets = make5799(scope);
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
      scope[4] = imported4;
      const get_createContext = value4.createContext;
      const value7 = Reflect.apply(get_createContext, value4, [null]);
      exports.SafeAreaInsetsContext = value7;
      scope[5] = value7;
      const get_createContext2 = value4.createContext;
      const value8 = Reflect.apply(get_createContext2, value4, [null]);
      exports.SafeAreaFrameContext = value8;
      scope[6] = value8;
      const get_createContext3 = value4.createContext;
      const value9 = Reflect.apply(get_createContext3, value4, [null]);
      exports.SafeAreaCornerAdaptedInsetsContext = value9;
      scope[7] = value9;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value10 = {fill: null};
      const value11 = {flex: 1};
      value10.fill = value11;
      const value12 = Reflect.apply(get_create, get_StyleSheet, [value10]);
      scope[8] = value12;
      scope[9] = "No safe area value available. Make sure you are rendering `<SafeAreaProvider>` at the top of your app.";
      const get_Consumer = value7.Consumer;
      exports.SafeAreaConsumer = get_Consumer;
      exports.SafeAreaContext = value7;
      return void 0;
    }, env);
  }

  // F5795 · SafeAreaProvider
  function make5795(env) {
    return H.capture(function SafeAreaProvider(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, step;
      r12 = env;
      r3 = H.scope(null);
      r7 = arg1;
      r16 = r7.children;
      r11 = r7.initialMetrics;
      r20 = r7.initialSafeAreaInsets;
      r18 = r7.style;
      r19 = r7.ref;
      r25 = {};
      r6 = null;
      r23 = Object.setPrototypeOf({children: 0, initialMetrics: 0, initialSafeAreaInsets: 0, style: 0, ref: 0}, r6);
      r24 = r7;
      r8 = H.spread(r25, r24, r23);
      r1 = void 0;
      r3[0] = r1;
      r3[1] = r1;
      r3[2] = r1;
      r3[3] = r1;
      r3[4] = r1;
      r14 = r12[2];
      r4 = r14.useContext;
      r10 = r12[5];
      r17 = Reflect.apply(r4, r14, [r10]);
      r4 = r14.useContext;
      r7 = r12[6];
      r9 = Reflect.apply(r4, r14, [r7]);
      r4 = r14.useContext;
      r13 = r12[7];
      r4 = Reflect.apply(r4, r14, [r13]);
      r15 = r14.useState;
      r0 = r11 == r6;
      r5 = void 0;
      if (!(r0)) {
        r5 = r11.insets;
      }
      if (!(!(r5 == r6))) {
        r5 = r20;
      }
      if (!(!(r5 == r6))) {
        r5 = r17;
      }
      if (!(!(r5 == r6))) {
        r5 = null;
      }
      r15 = Reflect.apply(r15, r14, [r5]);
      r21 = r15;
      r5 = H.begin(r21);
      r15 = r21;
      step = H.next(r5); if (step) { r17 = step.value; } else { r5 = r17 = void 0; };
      r15 = r5;
      r0 = r15 === r1;
      r15 = void 0;
      if (!(r0)) {
        r15 = r17;
      }
      r3[0] = r15;
      r17 = void 0;
      if (!(r0)) {
        step = H.next(r5); if (step) { r21 = step.value; } else { r5 = r21 = void 0; };
        r22 = r5;
        r2 = r22 === r1;
        r17 = void 0;
        r0 = r2;
        if (!(r2)) {
          r17 = r21;
          r0 = r2;
        }
      }
      r3[1] = r17;
      if (!(r0)) {
        H.close(r5, false);
      }
      r5 = r14.useState;
      if (!(r11)) {
        if (r20) {
          r17 = {vertical: null, horizontal: null};
          r17.vertical = r20;
          r17.horizontal = r20;
          r4 = r17;
        }
      } else {
        r20 = r11.verticalCornerAdaptedInsets;
        if (!(!(r20 == r6))) {
          r20 = r11.insets;
        }
        r17 = {vertical: null, horizontal: null};
        r17.vertical = r20;
        r20 = r11.horizontalCornerAdaptedInsets;
        if (!(!(r20 == r6))) {
          r20 = r11.insets;
        }
        r17.horizontal = r20;
        r4 = r17;
      }
      r5 = Reflect.apply(r5, r14, [r4]);
      r20 = r5;
      r4 = H.begin(r20);
      r5 = r20;
      step = H.next(r4); if (step) { r5 = step.value; } else { r4 = r5 = void 0; };
      r17 = r4;
      r0 = r17 === r1;
      r17 = void 0;
      if (!(r0)) {
        r17 = r5;
      }
      r3[2] = r17;
      r5 = void 0;
      if (!(r0)) {
        step = H.next(r4); if (step) { r20 = step.value; } else { r4 = r20 = void 0; };
        r21 = r4;
        r2 = r21 === r1;
        r5 = void 0;
        r0 = r2;
        if (!(r2)) {
          r5 = r20;
          r0 = r2;
        }
      }
      r3[3] = r5;
      if (!(r0)) {
        H.close(r4, false);
      }
      r5 = r14.useState;
      r0 = r11 == r6;
      r4 = void 0;
      if (!(r0)) {
        r4 = r11.frame;
      }
      if (!(!(r4 == r6))) {
        r4 = r9;
      }
      if (!(!(r4 == r6))) {
        r9 = {x: 0, y: 0, width: null, height: null};
        r11 = r12[3];
        r22 = r11.Dimensions;
        r20 = r22.get;
        r21 = "window";
        r20 = Reflect.apply(r20, r22, [r21]);
        r20 = r20.width;
        r9.width = r20;
        r20 = r11.Dimensions;
        r11 = r20.get;
        r11 = Reflect.apply(r11, r20, [r21]);
        r11 = r11.height;
        r9.height = r11;
        r4 = r9;
      }
      r5 = Reflect.apply(r5, r14, [r4]);
      r9 = r5;
      r4 = H.begin(r9);
      r5 = r9;
      step = H.next(r4); if (step) { r5 = step.value; } else { r4 = r5 = void 0; };
      r11 = r4;
      r0 = r11 === r1;
      r11 = void 0;
      if (!(r0)) {
        r11 = r5;
      }
      r5 = void 0;
      if (!(r0)) {
        step = H.next(r4); if (step) { r9 = step.value; } else { r4 = r9 = void 0; };
        r20 = r4;
        r2 = r20 === r1;
        r5 = void 0;
        r0 = r2;
        if (!(r2)) {
          r5 = r9;
          r0 = r2;
        }
      }
      r3[4] = r5;
      if (!(r0)) {
        H.close(r4, false);
      }
      r9 = r14.useCallback;
      r5 = [];
      r4 = make20250(r3);
      r9 = Reflect.apply(r9, r14, [r4, r5]);
      r5 = r14.useMemo;
      r4 = [];
      r4[0] = r17;
      r4[1] = r15;
      r3 = make20251(r3);
      r17 = Reflect.apply(r5, r14, [r3, r4]);
      r14 = r12[4];
      r5 = r14.jsx;
      r4 = r12[0];
      r3 = r12[1];
      r3 = r3[4];
      r3 = Reflect.apply(r4, r1, [r3]);
      r4 = r3.NativeSafeAreaProvider;
      r3 = {ref: null, style: null, onInsetsChange: null};
      r3.ref = r19;
      r12 = r12[8];
      r19 = r12.fill;
      r12 = [];
      r12[0] = r19;
      r12[1] = r18;
      r3.style = r12;
      r3.onInsetsChange = r9;
      r25 = r3;
      r24 = r8;
      r8 = H.spread(r25, r24);
      r0 = r15 != r6;
      r6 = null;
      if (r0) {
        r9 = r14.jsx;
        r8 = r7.Provider;
        r7 = {value: null, children: null};
        r7.value = r11;
        r12 = r14.jsx;
        r11 = r10.Provider;
        r10 = {value: null, children: null};
        r10.value = r15;
        r15 = r14.jsx;
        r14 = r13.Provider;
        r13 = {value: null, children: null};
        r13.value = r17;
        r13.children = r16;
        r13 = Reflect.apply(r15, r1, [r14, r13]);
        r10.children = r13;
        r10 = Reflect.apply(r12, r1, [r11, r10]);
        r7.children = r10;
        r6 = Reflect.apply(r9, r1, [r8, r7]);
      }
      H.own(r3, "children", r6);
      r3 = Reflect.apply(r5, r1, [r4, r3]);
      return r3;
    }, env);
  }

  // F5796 · SafeAreaListener
  function make5796(env) {
    return H.capture(function SafeAreaListener(arg1) {
      const scope = H.scope(null);
      const get_onChange = arg1.onChange;
      scope[0] = get_onChange;
      const get_style = arg1.style;
      const get_children = arg1.children;
      const value = {};
      const value2 = Object.setPrototypeOf({onChange: 0, style: 0, children: 0}, null);
      const value3 = H.spread(value, arg1, value2);
      const value4 = env[4];
      const get_jsx = value4.jsx;
      const value5 = env[0];
      const value6 = env[1];
      const value7 = value6[4];
      const value8 = value5(value7);
      const get_NativeSafeAreaProvider = value8.NativeSafeAreaProvider;
      const value9 = {};
      H.spread(value9, value3);
      const value10 = env[8];
      const get_fill = value10.fill;
      const value11 = [];
      value11[0] = get_fill;
      value11[1] = get_style;
      H.own(value9, "style", value11);
      const fn_onInsetsChange = make20252(scope);
      H.own(value9, "onInsetsChange", fn_onInsetsChange);
      H.own(value9, "children", get_children);
      return get_jsx(get_NativeSafeAreaProvider, value9);
    }, env);
  }

  // F5797 · useSafeAreaInsets
  function make5797(env) {
    return H.capture(function useSafeAreaInsets(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = arg1;
      r0 = null;
      r1 = r2 == r0;
      r7 = void 0;
      if (!(r1)) {
        r7 = r2.cornerAdaptation;
      }
      r2 = env;
      r8 = r2[2];
      r5 = r8.useContext;
      r3 = r2[5];
      r5 = Reflect.apply(r5, r8, [r3]);
      r6 = r8.useContext;
      if (r7) {
        r3 = r2[7];
      }
      r6 = Reflect.apply(r6, r8, [r3]);
      r3 = r5;
      if (r7) {
        r1 = r6 == r0;
        r4 = void 0;
        if (!(r1)) {
          r4 = r6[r7];
        }
        if (!(!(r4 == r0))) {
          r4 = r5;
        }
        r3 = r4;
      }
      if (!(r3 == r0)) {
        return r3;
      }
      r3 = globalThis;
      r4 = H.globalValue("Error");
      r10 = r2[9];
      r3 = void 0;
      r11 = r3;
      r2 = Reflect.construct(r4, [r10]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  // F5798 · useSafeAreaFrame
  function make5798(env) {
    return H.capture(function useSafeAreaFrame() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r4 = r1[2];
      r3 = r4.useContext;
      r2 = r1[6];
      r2 = Reflect.apply(r3, r4, [r2]);
      r0 = null;
      if (!(r2 == r0)) {
        return r2;
      }
      r2 = globalThis;
      r3 = H.globalValue("Error");
      r5 = r1[9];
      r2 = void 0;
      r6 = r2;
      r1 = Reflect.construct(r3, [r5]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F5799 · withSafeAreaInsets
  function make5799(env) {
    return H.capture(function withSafeAreaInsets(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[2];
      const get_forwardRef = value.forwardRef;
      const value2 = make20253(scope);
      return Reflect.apply(get_forwardRef, value, [value2]);
    }, env);
  }

  // F5800 · useSafeArea
  function make5800(env) {
    return H.capture(function useSafeArea() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r5 = r1[2];
      r2 = r5.useContext;
      r4 = r1[5];
      r2 = Reflect.apply(r2, r5, [r4]);
      r3 = r5.useContext;
      r3 = Reflect.apply(r3, r5, [r4]);
      r0 = null;
      if (!(r2 == r0)) {
        return r2;
      }
      r2 = globalThis;
      r3 = H.globalValue("Error");
      r6 = r1[9];
      r2 = void 0;
      r7 = r2;
      r1 = Reflect.construct(r3, [r6]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F20250
  function make20250(env) {
    return H.capture(function fn20250(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = H.scope(null);
      r2 = arg1;
      r3 = r2.nativeEvent;
      r2 = r3.frame;
      r1[0] = r2;
      r2 = r3.insets;
      r1[1] = r2;
      r4 = r3.verticalCornerAdaptedInsets;
      r0 = void 0;
      if (!(!(r4 === r0))) {
        r4 = r2;
      }
      r1[2] = r4;
      r3 = r3.horizontalCornerAdaptedInsets;
      if (!(!(r3 === r0))) {
        r3 = r2;
      }
      r2 = env;
      r1[3] = r3;
      r4 = r2[4];
      r3 = make30796(r1);
      r3 = Reflect.apply(r4, r0, [r3]);
      r4 = r2[1];
      r3 = make30797(r1);
      r3 = Reflect.apply(r4, r0, [r3]);
      r2 = r2[3];
      r1 = make30798(r1);
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F20251
  function make20251(env) {
    return H.capture(function fn20251() {
      var r0, r1, r2, r3, r4;
      r3 = env;
      r1 = r3[2];
      r2 = null;
      if (!(!(r1 == r2))) {
        r4 = r3[0];
        r0 = r4 != r2;
        r2 = null;
        if (r0) {
          r3 = {vertical: null, horizontal: null};
          r3.vertical = r4;
          r3.horizontal = r4;
          r2 = r3;
        }
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F20252 · onInsetsChange
  function make20252(env) {
    return H.capture(function onInsetsChange(arg1) {
      const value = env[0];
      const value2 = {insets: null, frame: null};
      const get_nativeEvent = arg1.nativeEvent;
      const get_insets = get_nativeEvent.insets;
      value2.insets = get_insets;
      const get_nativeEvent2 = arg1.nativeEvent;
      const get_frame = get_nativeEvent2.frame;
      value2.frame = get_frame;
      value(value2);
      return void 0;
    }, env);
  }

  // F20253
  function make20253(env) {
    return H.capture(function fn20253(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r1 = env.p;
      r4 = r1[2];
      r2 = r4.useContext;
      r3 = r1[5];
      r6 = Reflect.apply(r2, r4, [r3]);
      r2 = r4.useContext;
      r2 = Reflect.apply(r2, r4, [r3]);
      r0 = null;
      if (!(r6 == r0)) {
        r2 = env;
        r8 = arg1;
        r5 = arg2;
        r3 = r1[4];
        r4 = r3.jsx;
        r3 = r2[0];
        r2 = {};
        r9 = r2;
        r7 = H.spread(r9, r8);
        H.own(r2, "insets", r6);
        H.own(r2, "ref", r5);
        r0 = void 0;
        r2 = Reflect.apply(r4, r0, [r3, r2]);
        return r2;
      }
      r2 = globalThis;
      r3 = H.globalValue("Error");
      r9 = r1[9];
      r2 = void 0;
      r10 = r2;
      r1 = Reflect.construct(r3, [r9]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F30796
  function make30796(env) {
    return H.capture(function fn30796(arg1) {
      var r0, r1, r2, r3;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = arg1;
            r0 = env;
            r0 = r0[0];
            if (!r0) { block = 69; continue; }
            r3 = r0.height;
            r2 = r1.height;
            if (!(r3 === r2)) { block = 71; continue; }
            r3 = r0.width;
            r2 = r1.width;
            if (!(r3 === r2)) { block = 71; continue; }
            r3 = r0.x;
            r2 = r1.x;
            if (!(r3 === r2)) { block = 71; continue; }
            r3 = r0.y;
            r2 = r1.y;
            if (!(r3 === r2)) { block = 71; continue; }
          case 69:
            return r1;
          case 71:
            return r0;
        }
      }
    }, env);
  }

  // F30797
  function make30797(env) {
    return H.capture(function fn30797(arg1) {
      var r0, r1, r2, r3, r4;
      r1 = arg1;
      r0 = env;
      r4 = r0[1];
      r0 = r4;
      if (r1) {
        r3 = r4.bottom;
        r2 = r1.bottom;
        r0 = r4;
        if (!(!(r3 === r2))) {
          r3 = r4.left;
          r2 = r1.left;
          r0 = r4;
          if (!(!(r3 === r2))) {
            r3 = r4.right;
            r2 = r1.right;
            r0 = r4;
            if (!(!(r3 === r2))) {
              r3 = r4.top;
              r2 = r1.top;
              r0 = r4;
              if (!(!(r3 === r2))) {
                r0 = r1;
              }
            }
          }
        }
      }
      return r0;
    }, env);
  }

  // F30798
  function make30798(env) {
    return H.capture(function fn30798(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            r0 = null;
            r1 = r2 == r0;
            r6 = void 0;
            if (r1) { block = 20; continue; }
            r6 = r2.vertical;
          case 20:
            if (!(r6 == r0)) { block = 26; continue; }
            r6 = null;
          case 26:
            r4 = env;
            r9 = r4[2];
            r5 = r9;
            if (!r6) { block = 110; continue; }
            r8 = r9.bottom;
            r7 = r6.bottom;
            r5 = r9;
            if (!(r8 === r7)) { block = 110; continue; }
            r8 = r9.left;
            r7 = r6.left;
            r5 = r9;
            if (!(r8 === r7)) { block = 110; continue; }
            r8 = r9.right;
            r7 = r6.right;
            r5 = r9;
            if (!(r8 === r7)) { block = 110; continue; }
            r8 = r9.top;
            r7 = r6.top;
            r5 = r9;
            if (!(r8 === r7)) { block = 110; continue; }
            r5 = r6;
          case 110:
            r1 = r2 == r0;
            r3 = void 0;
            if (r1) { block = 125; continue; }
            r3 = r2.horizontal;
          case 125:
            if (!(r3 == r0)) { block = 131; continue; }
            r3 = null;
          case 131:
            r8 = r4[3];
            r4 = r8;
            if (!r3) { block = 212; continue; }
            r7 = r8.bottom;
            r6 = r3.bottom;
            r4 = r8;
            if (!(r7 === r6)) { block = 212; continue; }
            r7 = r8.left;
            r6 = r3.left;
            r4 = r8;
            if (!(r7 === r6)) { block = 212; continue; }
            r7 = r8.right;
            r6 = r3.right;
            r4 = r8;
            if (!(r7 === r6)) { block = 212; continue; }
            r7 = r8.top;
            r6 = r3.top;
            r4 = r8;
            if (!(r7 === r6)) { block = 212; continue; }
            r4 = r3;
          case 212:
            if (!r2) { block = 235; continue; }
            r3 = r2.vertical;
            if (!(r5 === r3)) { block = 235; continue; }
            r3 = r2.horizontal;
            if (r4 === r3) { block = 251; continue; }
          case 235:
            r3 = {vertical: null, horizontal: null};
            r3.vertical = r5;
            r3.horizontal = r4;
            return r3;
          case 251:
            return r2;
        }
      }
    }, env);
  }

  return make596(void 0);
};
