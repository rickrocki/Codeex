// Metro 1648 · RawButton
module.exports = function(H) {
  // F1649
  function make1649(env) {
    return H.capture(function module1648(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.BaseButton = void 0;
      exports.BorderlessButton = void 0;
      const global_Object2 = H.globalValue("Object");
      const get_defineProperty2 = global_Object2.defineProperty;
      const value2 = {enumerable: true, get: null};
      value2.get = make11664(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "PureNativeButton", value2]);
      exports.RawButton = void 0;
      exports.RectButton = void 0;
      const value3 = dependencies[0];
      const imported = metroRequire(value3);
      const get_default = imported.default;
      const value4 = dependencies[1];
      const imported2 = metroRequire(value4);
      const value5 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value5;
      const value6 = dependencies[2];
      const imported3 = metroRequire(value6);
      scope[3] = imported3;
      const value7 = dependencies[3];
      const imported4 = metroRequire(value7);
      const get_default2 = imported4.default;
      const value8 = dependencies[4];
      const imported5 = metroRequire(value8);
      const value9 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[4] = value9;
      const value10 = dependencies[3];
      const imported6 = metroRequire(value10);
      const get_default3 = imported6.default;
      const value11 = dependencies[5];
      const imported7 = metroRequire(value11);
      const value12 = Reflect.apply(get_default3, imported6, [imported7]);
      const value13 = dependencies[6];
      const imported8 = metroRequire(value13);
      scope[5] = imported8;
      const get_default4 = value12.default;
      const get_default5 = value9.default;
      const value14 = {shouldCancelWhenOutside: false, shouldActivateOnStart: false};
      const value15 = get_default4(get_default5, value14);
      scope[6] = value15;
      const fn_RawButton = make11665(scope);
      scope[7] = fn_RawButton;
      exports.RawButton = fn_RawButton;
      const fn_BaseButton = make11666(scope);
      scope[8] = fn_BaseButton;
      exports.BaseButton = fn_BaseButton;
      const get_Animated = imported3.Animated;
      const get_createAnimatedComponent = get_Animated.createAnimatedComponent;
      const value16 = Reflect.apply(get_createAnimatedComponent, get_Animated, [fn_BaseButton]);
      scope[9] = value16;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value17 = {underlay: null};
      const value18 = {position: "absolute", left: 0, right: 0, bottom: 0, top: 0};
      value17.underlay = value18;
      const value19 = Reflect.apply(get_create, get_StyleSheet, [value17]);
      scope[10] = value19;
      const fn_RectButton = make11667(scope);
      exports.RectButton = fn_RectButton;
      const fn_BorderlessButton = make11668(scope);
      exports.BorderlessButton = fn_BorderlessButton;
      const value20 = dependencies[8];
      const imported9 = metroRequire(value20);
      const get_registerNativeWrappers = imported9.registerNativeWrappers;
      const value21 = {RawButton: null, BaseButton: null, RectButton: null, BorderlessButton: null};
      value21.RawButton = fn_RawButton;
      value21.BaseButton = fn_BaseButton;
      value21.RectButton = fn_RectButton;
      value21.BorderlessButton = fn_BorderlessButton;
      get_registerNativeWrappers(value21);
      return void 0;
    }, env);
  }

  // F11664 · get
  function make11664(env) {
    return H.capture(function get() {
      const value = env[4];
      return value.default;
    }, env);
  }

  // F11665 · RawButton
  function make11665(env) {
    return H.capture(function RawButton(arg1) {
      const value = env[5];
      const get_jsx = value.jsx;
      const value2 = env[6];
      const value3 = {};
      H.spread(value3, arg1);
      H.own(value3, "needsOffscreenAlphaCompositing", true);
      return get_jsx(value2, value3);
    }, env);
  }

  // F11666 · BaseButton
  function make11666(env) {
    return H.capture(function BaseButton(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = env;
      r6 = H.scope(null);
      r7 = arg1;
      r6[0] = r7;
      r4 = r3[2];
      r5 = r4.useRef;
      r2 = false;
      r1 = void 0;
      r5 = Reflect.apply(r5, r1, [r2]);
      r6[1] = r5;
      r4 = r4.useRef;
      r4 = Reflect.apply(r4, r1, [r1]);
      r6[2] = r4;
      r4 = r7.delayLongPress;
      r2 = null;
      if (!(!(r4 == r2))) {
        r4 = 600;
      }
      r6[3] = r4;
      r4 = r7.onLongPress;
      r6[4] = r4;
      r4 = r7.onPress;
      r6[5] = r4;
      r4 = r7.onActiveStateChange;
      r6[6] = r4;
      r11 = {};
      r9 = Object.setPrototypeOf({onLongPress: 0, onPress: 0, onActiveStateChange: 0}, r2);
      r10 = r7;
      r8 = H.spread(r11, r10, r9);
      r4 = make23228(r6);
      r6[7] = r4;
      r5 = r3[0];
      r4 = r3[1];
      r4 = r4[7];
      r4 = Reflect.apply(r5, r1, [r4]);
      r4 = r4.getTVProps;
      r7 = Reflect.apply(r4, r1, [r8]);
      r4 = r3[5];
      r5 = r4.jsx;
      r4 = r3[7];
      r3 = {};
      r11 = r3;
      r10 = r8;
      r8 = H.spread(r11, r10);
      r11 = r3;
      r10 = r7;
      r7 = H.spread(r11, r10);
      r7 = make23229(r6);
      H.own(r3, "onBegin", r7);
      r7 = make23230(r6);
      H.own(r3, "onActivate", r7);
      r7 = make23231(r6);
      H.own(r3, "onDeactivate", r7);
      r6 = make23232(r6);
      H.own(r3, "onFinalize", r6);
      r3 = Reflect.apply(r5, r1, [r4, r3]);
      return r3;
    }, env);
  }

  // F11667 · RectButton
  function make11667(env) {
    return H.capture(function RectButton(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      r7 = H.scope(null);
      r9 = arg1;
      r7[0] = r9;
      r8 = r9.children;
      r6 = r9.style;
      r4 = r9.activeOpacity;
      r13 = r9.underlayColor;
      r1 = void 0;
      if (!(!(r13 === r1))) {
        r13 = "black";
      }
      r11 = env;
      r18 = {};
      r2 = null;
      r16 = Object.setPrototypeOf({children: 0, style: 0, activeOpacity: 0, underlayColor: 0}, r2);
      r17 = r9;
      r15 = H.spread(r18, r17, r16);
      r4 = r11[2];
      r5 = r4.useRef;
      r9 = r11[3];
      r4 = r9.Animated;
      r4 = r4.Value;
      r10 = void 0;
      r18 = 0;
      r19 = r10;
      r4 = Reflect.construct(r4, [r18]);
      r4 = H.isObject(r4) ? r4 : r10;
      r4 = Reflect.apply(r5, r1, [r4]);
      r14 = r4.current;
      r5 = r9.StyleSheet;
      r4 = r5.flatten;
      if (!(!(r6 == r2))) {
        r6 = {};
      }
      r12 = make23233(r7);
      r7 = Reflect.apply(r4, r5, [r6]);
      r10 = r11[5];
      r6 = r10.jsxs;
      r5 = r11[8];
      r4 = {};
      r18 = r4;
      r17 = r15;
      r15 = H.spread(r18, r17);
      H.own(r4, "style", r7);
      H.own(r4, "onActiveStateChange", r12);
      r10 = r10.jsx;
      r9 = r9.Animated;
      r9 = r9.View;
      r11 = r11[10];
      r12 = r11.underlay;
      r11 = [];
      r11[0] = r12;
      r12 = {opacity: null};
      r12.opacity = r14;
      r11[1] = r12;
      r12 = {backgroundColor: null, borderRadius: null, borderTopLeftRadius: null, borderTopRightRadius: null, borderBottomLeftRadius: null, borderBottomRightRadius: null};
      r12.backgroundColor = r13;
      r3 = r7 == r2;
      r13 = void 0;
      if (!(r3)) {
        r13 = r7.borderRadius;
      }
      r12.borderRadius = r13;
      r3 = r7 == r2;
      r13 = void 0;
      if (!(r3)) {
        r13 = r7.borderTopLeftRadius;
      }
      r12.borderTopLeftRadius = r13;
      r3 = r7 == r2;
      r13 = void 0;
      if (!(r3)) {
        r13 = r7.borderTopRightRadius;
      }
      r12.borderTopRightRadius = r13;
      r3 = r7 == r2;
      r13 = void 0;
      if (!(r3)) {
        r13 = r7.borderBottomLeftRadius;
      }
      r12.borderBottomLeftRadius = r13;
      r2 = r7 == r2;
      r13 = void 0;
      if (!(r2)) {
        r13 = r7.borderBottomRightRadius;
      }
      r7 = {style: null};
      r12.borderBottomRightRadius = r13;
      r11[2] = r12;
      r7.style = r11;
      r9 = Reflect.apply(r10, r1, [r9, r7]);
      r7 = [];
      r7[0] = r9;
      r7[1] = r8;
      H.own(r4, "children", r7);
      r4 = Reflect.apply(r6, r1, [r5, r4]);
      return r4;
    }, env);
  }

  // F11668 · BorderlessButton
  function make11668(env) {
    return H.capture(function BorderlessButton(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r3 = env;
      r7 = H.scope(null);
      r10 = arg1;
      r7[0] = r10;
      r4 = r10.activeOpacity;
      r1 = null;
      r2 = r4 == r1;
      r4 = r3[2];
      r5 = r4.useRef;
      r4 = r3[3];
      r4 = r4.Animated;
      r4 = r4.Value;
      r6 = void 0;
      r13 = 1;
      r14 = r6;
      r4 = Reflect.construct(r4, [r13]);
      r2 = void 0;
      r4 = H.isObject(r4) ? r4 : r6;
      r4 = Reflect.apply(r5, r2, [r4]);
      r4 = r4.current;
      r6 = r10.children;
      r8 = r10.style;
      r9 = r10.ref;
      r13 = {};
      r11 = Object.setPrototypeOf({children: 0, style: 0, ref: 0}, r1);
      r12 = r10;
      r12 = H.spread(r13, r12, r11);
      r4 = r3[5];
      r5 = r4.jsx;
      r4 = r3[9];
      r3 = {borderless: true};
      r13 = r3;
      r10 = H.spread(r13, r12);
      if (!(!(r9 == r1))) {
        r9 = null;
      }
      r7 = make23234(r7);
      H.own(r3, "ref", r9);
      H.own(r3, "onActiveStateChange", r7);
      r7 = [];
      r7[0] = r8;
      r1 = false;
      r7[1] = r1;
      H.own(r3, "style", r7);
      H.own(r3, "children", r6);
      r3 = Reflect.apply(r5, r2, [r4, r3]);
      return r3;
    }, env);
  }

  // F23228 · wrappedLongPress
  function make23228(env) {
    return H.capture(function wrappedLongPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r2 = r1[1];
      r0 = true;
      r2.current = r0;
      r1 = r1[4];
      r0 = null;
      if (!(r1 == r0)) {
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F23229 · onBegin
  function make23229(env) {
    return H.capture(function onBegin(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r5 = arg1;
      r3 = r5.pointerInside;
      if (!(r3)) {
        r1 = void 0;
        return r1;
      }
      r3 = env;
      r4 = r3[6];
      r1 = null;
      if (!(r4 == r1)) {
        r2 = true;
        r0 = void 0;
        r4 = Reflect.apply(r4, r0, [r2]);
      }
      r4 = r3[1];
      r0 = false;
      r4.current = r0;
      r4 = r3[4];
      if (r4) {
        r6 = r3[2];
        r4 = globalThis;
        r8 = H.globalValue("setTimeout");
        r7 = r3[7];
        r4 = r3[3];
        r0 = void 0;
        r4 = Reflect.apply(r8, r0, [r7, r4]);
        r6.current = r4;
      }
      r4 = r3[0];
      r3 = r4.onBegin;
      if (!(r3 == r1)) {
        r3 = Reflect.apply(r3, r4, [r5]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F23230 · onActivate
  function make23230(env) {
    return H.capture(function onActivate(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r3 = arg1;
      r2 = r3.pointerInside;
      if (!(r2)) {
        r2 = r1[2];
        r4 = r2.current;
        r0 = void 0;
        if (!(r4 === r0)) {
          r4 = globalThis;
          r5 = H.globalValue("clearTimeout");
          r4 = r2.current;
          r4 = Reflect.apply(r5, r0, [r4]);
          r2.current = r0;
        }
      }
      r2 = r1[0];
      r1 = r2.onActivate;
      r0 = null;
      if (!(r1 == r0)) {
        r1 = Reflect.apply(r1, r2, [r3]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F23231 · onDeactivate
  function make23231(env) {
    return H.capture(function onDeactivate(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[0];
      r2 = r3.onDeactivate;
      r0 = null;
      if (!(r2 == r0)) {
        r1 = arg1;
        r1 = Reflect.apply(r2, r3, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F23232 · onFinalize
  function make23232(env) {
    return H.capture(function onFinalize(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r4 = r3[6];
      r2 = null;
      if (!(r4 == r2)) {
        r1 = false;
        r0 = void 0;
        r4 = Reflect.apply(r4, r0, [r1]);
      }
      r5 = arg1;
      r4 = r5.canceled;
      if (!(r4)) {
        r4 = r3[1];
        r4 = r4.current;
        if (!(r4)) {
          r6 = r3[5];
          if (!(r6 == r2)) {
            r4 = r5.pointerInside;
            r0 = void 0;
            r4 = Reflect.apply(r6, r0, [r4]);
          }
        }
      }
      r4 = r3[2];
      r6 = r4.current;
      r0 = void 0;
      if (!(r6 === r0)) {
        r6 = globalThis;
        r7 = H.globalValue("clearTimeout");
        r6 = r4.current;
        r6 = Reflect.apply(r7, r0, [r6]);
        r4.current = r0;
      }
      r4 = r3[0];
      r3 = r4.onFinalize;
      if (!(r3 == r2)) {
        r3 = Reflect.apply(r3, r4, [r5]);
      }
      return r0;
    }, env);
  }

  // F23233 · onActiveStateChange
  function make23233(env) {
    return H.capture(function onActiveStateChange(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[0];
      r2 = r3.onActiveStateChange;
      r0 = null;
      if (!(r2 == r0)) {
        r1 = arg1;
        r1 = Reflect.apply(r2, r3, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F23234 · onActiveStateChange
  function make23234(env) {
    return H.capture(function onActiveStateChange(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[0];
      r2 = r3.onActiveStateChange;
      r0 = null;
      if (!(r2 == r0)) {
        r1 = arg1;
        r1 = Reflect.apply(r2, r3, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make1649(void 0);
};
