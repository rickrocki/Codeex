// Metro 1701 · ScrollViewResponderProvider
module.exports = function(H) {
  // F1702
  function make1702(env) {
    return H.capture(function module1701(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[7] = make11773(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ScrollViewResponderProvider = void 0;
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
      scope[5] = 0;
      const value7 = [];
      scope[6] = value7;
      exports.ScrollViewResponderProvider = make11774(scope);
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value8 = {logicalResponder: null};
      const value9 = {display: "contents"};
      value8.logicalResponder = value9;
      const value10 = Reflect.apply(get_create, get_StyleSheet, [value8]);
      scope[8] = value10;
      return void 0;
    }, env);
  }

  // F11773 · unsubscribeFromKeyboardVisibility
  function make11773(env) {
    return H.capture(function unsubscribeFromKeyboardVisibility() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[5];
              r2 = H.dec(r0);
              r1[5] = r2;
              r0 = 0;
              if (r0 < r2) { block = 105; continue; }
              r0 = r1[6];
              r2 = r0;
              r3 = H.begin(r2);
              r0 = void 0;
            case 32:
              handler = -1;
              r4 = r2;
              step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
              r4 = r3;
              if (r4 === r0) { block = 65; continue; }
              handler = 58;
              r4 = r5.remove;
              r4 = Reflect.apply(r4, r5, []);
              block = 32; continue;
            case 58:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 65:
              handler = -1;
              r2 = [];
              r1[6] = r2;
              r2 = r1[0];
              r1 = r1[1];
              r1 = r1[4];
              r1 = Reflect.apply(r2, r0, [r1]);
              r2 = r1.setKeyboardVisibility;
              r1 = false;
              r1 = Reflect.apply(r2, r0, [r1]);
              return r0;
            case 105:
              handler = -1;
              r0 = void 0;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F11774 · ScrollViewResponderProvider
  function make11774(env) {
    return H.capture(function ScrollViewResponderProvider(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      r15 = env;
      r6 = H.scope(env);
      r4 = arg1;
      r10 = r4.children;
      r7 = r4.keyboardShouldPersistTaps;
      r6[0] = r7;
      r4 = r4.disableScrollViewPanResponder;
      r0 = void 0;
      r6[1] = r0;
      r6[2] = r0;
      r6[3] = r0;
      r6[4] = r0;
      r9 = r15[2];
      r5 = r9.useRef;
      r2 = false;
      r5 = Reflect.apply(r5, r0, [r2]);
      r6[1] = r5;
      r8 = r9.useRef;
      r8 = Reflect.apply(r8, r0, [r2]);
      r6[2] = r8;
      r8 = r9.useRef;
      r8 = Reflect.apply(r8, r0, [r2]);
      r6[3] = r8;
      r8 = r9.useRef;
      r8 = Reflect.apply(r8, r0, [r2]);
      r6[4] = r8;
      r11 = r9.useMemo;
      r8 = [];
      r8[0] = r5;
      r8[1] = r7;
      r5 = make23313(r6);
      r8 = Reflect.apply(r11, r0, [r5, r8]);
      r12 = r9.useEffect;
      r11 = [];
      r5 = make23314(r15);
      r5 = Reflect.apply(r12, r0, [r5, r11]);
      r12 = r9.useCallback;
      r11 = [];
      r5 = make23315(r6);
      r20 = Reflect.apply(r12, r0, [r5, r11]);
      r12 = r9.useCallback;
      r11 = [];
      r5 = make23316(r6);
      r19 = Reflect.apply(r12, r0, [r5, r11]);
      r12 = r9.useCallback;
      r11 = [];
      r5 = make23317(r6);
      r18 = Reflect.apply(r12, r0, [r5, r11]);
      r12 = r9.useCallback;
      r11 = [];
      r5 = make23318(r6);
      r17 = Reflect.apply(r12, r0, [r5, r11]);
      r12 = r9.useCallback;
      r11 = [];
      r5 = make23319(r6);
      r16 = Reflect.apply(r12, r0, [r5, r11]);
      r12 = r9.useCallback;
      r11 = [];
      r5 = make23320(r6);
      r5 = Reflect.apply(r12, r0, [r5, r11]);
      r13 = r9.useCallback;
      r12 = [];
      r11 = make23321(r6);
      r14 = Reflect.apply(r13, r0, [r11, r12]);
      r13 = r9.useCallback;
      r12 = [];
      r11 = make23322(r6);
      r13 = Reflect.apply(r13, r0, [r11, r12]);
      r11 = r9.useCallback;
      r9 = [];
      r6 = make23323(r6);
      r12 = Reflect.apply(r11, r0, [r6, r9]);
      r6 = "handled";
      r2 = r7 === r6;
      r1 = r2;
      if (r1) {
        r3 = true;
        r1 = r4 !== r3;
      }
      r11 = void 0;
      if (r1) {
        r4 = {onScrollShouldSetResponder: null};
        r4.onScrollShouldSetResponder = r5;
        r11 = r4;
      }
      r7 = r15[4];
      r6 = r7.jsx;
      r5 = r15[0];
      r4 = r15[1];
      r4 = r4[4];
      r4 = Reflect.apply(r5, r0, [r4]);
      r5 = r4.JSResponderContext;
      r4 = {value: null, children: null};
      r4.value = r8;
      r9 = r7.jsx;
      r7 = r15[3];
      r8 = r7.View;
      r7 = {collapsable: false, pointerEvents: "box-none", style: null, onStartShouldSetResponderCapture: null, onStartShouldSetResponder: null, onTouchStart: null, onTouchEnd: null, onTouchCancel: null};
      r15 = r15[8];
      r15 = r15.logicalResponder;
      r7.style = r15;
      r15 = void 0;
      if (r2) {
        r15 = r20;
      }
      r7.onStartShouldSetResponderCapture = r15;
      r15 = void 0;
      if (r2) {
        r15 = r19;
      }
      r7.onStartShouldSetResponder = r15;
      r15 = void 0;
      if (r1) {
        r15 = r18;
      }
      r7.onTouchStart = r15;
      r15 = void 0;
      if (r1) {
        r15 = r17;
      }
      r7.onTouchEnd = r15;
      r15 = void 0;
      if (r1) {
        r15 = r16;
      }
      r7.onTouchCancel = r15;
      r22 = r7;
      r21 = r11;
      r11 = H.spread(r22, r21);
      r11 = void 0;
      if (r1) {
        r11 = r14;
      }
      H.own(r7, "onResponderTerminationRequest", r11);
      r11 = void 0;
      if (r2) {
        r11 = r13;
      }
      H.own(r7, "onResponderRelease", r11);
      r11 = void 0;
      if (r2) {
        r11 = r12;
      }
      H.own(r7, "onResponderTerminate", r11);
      H.own(r7, "children", r10);
      r7 = Reflect.apply(r9, r0, [r8, r7]);
      r4.children = r7;
      r4 = Reflect.apply(r6, r0, [r5, r4]);
      return r4;
    }, env);
  }

  // F23311 · setVisible
  function make23311(env) {
    return H.capture(function setVisible(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = env;
      r5 = r4[0];
      r4 = r4[1];
      r4 = r4[4];
      r2 = void 0;
      r4 = Reflect.apply(r5, r2, [r4]);
      r4 = r4.setKeyboardVisibility;
      r5 = arg1;
      r6 = r5.endCoordinates;
      r1 = null;
      r3 = r6 == r1;
      r5 = void 0;
      if (!(r3)) {
        r5 = r6.height;
      }
      r1 = r5 != r1;
      if (r1) {
        r0 = 0;
        r1 = r5 > r0;
      }
      r4 = Reflect.apply(r4, r2, [r1]);
      return r2;
    }, env);
  }

  // F23312 · setHidden
  function make23312(env) {
    return H.capture(function setHidden() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_setKeyboardVisibility = value4.setKeyboardVisibility;
      get_setKeyboardVisibility(false);
      return void 0;
    }, env);
  }

  // F23313
  function make23313(env) {
    return H.capture(function fn23313() {
      const value = {isRNGHResponderEvent: null, keyboardShouldPersistTaps: null};
      const value2 = env[1];
      value.isRNGHResponderEvent = value2;
      const value3 = env[0];
      value.keyboardShouldPersistTaps = value3;
      return value;
    }, env);
  }

  // F23314
  function make23314(env) {
    return H.capture(function fn23314() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r5 = env;
      r2 = r5[5];
      r1 = H.inc(r2);
      r5[5] = r1;
      r0 = 1;
      if (!(r0 < r1)) {
        r7 = r5[3];
        r8 = r7.Keyboard;
        r2 = null;
        r4 = r8 == r2;
        r3 = void 0;
        r6 = void 0;
        if (!(r4)) {
          r6 = r8.addListener;
        }
        if (!(r6 == r2)) {
          r8 = r5[0];
          r6 = r5[1];
          r6 = r6[4];
          r6 = Reflect.apply(r8, r3, [r6]);
          r6 = r6.setKeyboardVisibility;
          r10 = r7.Keyboard;
          r9 = r10.metrics;
          r4 = r9 == r2;
          r8 = void 0;
          if (!(r4)) {
            r9 = Reflect.apply(r9, r10, []);
            r4 = r9 == r2;
            r8 = void 0;
            if (!(r4)) {
              r8 = r9.height;
            }
          }
          r2 = r8 != r2;
          if (r2) {
            r0 = 0;
            r2 = r8 > r0;
          }
          r12 = make23311(r5);
          r10 = make23312(r5);
          r6 = Reflect.apply(r6, r3, [r2]);
          r9 = r7.Keyboard;
          r8 = r9.addListener;
          r6 = "keyboardDidShow";
          r8 = Reflect.apply(r8, r9, [r6, r12]);
          r6 = [];
          r6[0] = r8;
          r11 = r7.Keyboard;
          r9 = r11.addListener;
          r8 = "keyboardWillShow";
          r8 = Reflect.apply(r9, r11, [r8, r12]);
          r6[1] = r8;
          r9 = r7.Keyboard;
          r8 = r9.addListener;
          r7 = "keyboardDidHide";
          r7 = Reflect.apply(r8, r9, [r7, r10]);
          r6[2] = r7;
          r5[6] = r6;
        }
      }
      r5 = make32058(r5);
      return r5;
    }, env);
  }

  // F23315
  function make23315(env) {
    return H.capture(function fn23315() {
      const value = env[1];
      value.current = false;
      return false;
    }, env);
  }

  // F23316
  function make23316(env) {
    return H.capture(function fn23316(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r6 = env;
      r7 = r6[4];
      r5 = false;
      r7.current = r5;
      r7 = r6[1];
      r8 = r7.current;
      if (!(r8)) {
        r8 = env.p;
        r8 = r8[3];
        r9 = r8.TextInput;
        r10 = r9.State;
        r9 = r10.currentlyFocusedInput;
        r9 = Reflect.apply(r9, r10, []);
        r2 = null;
        r1 = r9 == r2;
        r3 = false;
        if (!(r1)) {
          r11 = r8.Keyboard;
          r10 = r11.metrics;
          r1 = r10 == r2;
          r4 = void 0;
          r9 = void 0;
          if (!(r1)) {
            r9 = Reflect.apply(r10, r11, []);
          }
          r1 = r9 != r2;
          if (!(r1)) {
            r10 = globalThis;
            r11 = H.globalValue("Number");
            r10 = r8.Platform;
            r10 = r10.Version;
            r10 = Reflect.apply(r11, r4, [r10]);
            r0 = 30;
            r1 = r10 < r0;
          }
          r2 = r9 != r2;
          if (r2) {
            r9 = r9.height;
            r0 = 0;
            r2 = r9 === r0;
          }
          if (r1) {
            r1 = !r2;
          }
          r3 = r1;
        }
        if (r3) {
          r9 = arg1;
          r9 = r9.target;
          r8 = r8.TextInput;
          r10 = r8.State;
          r8 = r10.currentlyFocusedInput;
          r8 = Reflect.apply(r8, r10, []);
          r3 = r9 !== r8;
        }
        r8 = r6[2];
        r8.current = r3;
        return r3;
      }
      r7.current = r5;
      r6 = r6[2];
      r6.current = r5;
      r5 = true;
      return r5;
    }, env);
  }

  // F23317
  function make23317(env) {
    return H.capture(function fn23317() {
      const value = env[3];
      value.current = true;
      return void 0;
    }, env);
  }

  // F23318
  function make23318(env) {
    return H.capture(function fn23318(arg1) {
      const value = env[3];
      const get_nativeEvent = arg1.nativeEvent;
      const get_touches = get_nativeEvent.touches;
      const get_length = get_touches.length;
      const value2 = get_length !== 0;
      value.current = value2;
      return void 0;
    }, env);
  }

  // F23319
  function make23319(env) {
    return H.capture(function fn23319() {
      const value = env[3];
      value.current = false;
      return void 0;
    }, env);
  }

  // F23320
  function make23320(env) {
    return H.capture(function fn23320() {
      var r0, r1, r2;
      r1 = env;
      r2 = r1[3];
      r2 = r2.current;
      if (!(r2)) {
        r0 = false;
        return r0;
      }
      r1 = r1[4];
      r0 = true;
      r1.current = r0;
      return r0;
    }, env);
  }

  // F23321
  function make23321(env) {
    return H.capture(function fn23321() {
      const value = env[4];
      const get_current = value.current;
      return !get_current;
    }, env);
  }

  // F23322
  function make23322(env) {
    return H.capture(function fn23322(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r5 = env;
      r6 = r5[4];
      r3 = false;
      r6.current = r3;
      r5 = r5[2];
      r6 = r5.current;
      if (!(r6)) {
        r1 = void 0;
        return r1;
      }
      r5.current = r3;
      r5 = env.p;
      r5 = r5[3];
      r6 = r5.TextInput;
      r7 = r6.State;
      r6 = r7.currentlyFocusedInput;
      r7 = Reflect.apply(r6, r7, []);
      r2 = null;
      if (!(r7 == r2)) {
        r6 = r5.TextInput;
        r8 = r6.State;
        r6 = r8.currentlyFocusedInput;
        r6 = Reflect.apply(r6, r8, []);
        r1 = r6 == r2;
        r3 = false;
        if (!(r1)) {
          r9 = r5.Keyboard;
          r8 = r9.metrics;
          r1 = r8 == r2;
          r4 = void 0;
          r6 = void 0;
          if (!(r1)) {
            r6 = Reflect.apply(r8, r9, []);
          }
          r1 = r6 != r2;
          if (!(r1)) {
            r8 = globalThis;
            r9 = H.globalValue("Number");
            r8 = r5.Platform;
            r8 = r8.Version;
            r8 = Reflect.apply(r9, r4, [r8]);
            r0 = 30;
            r1 = r8 < r0;
          }
          r2 = r6 != r2;
          if (r2) {
            r6 = r6.height;
            r0 = 0;
            r2 = r6 === r0;
          }
          if (r1) {
            r1 = !r2;
          }
          r3 = r1;
        }
        if (r3) {
          r6 = arg1;
          r6 = r6.target;
          if (!(r6 === r7)) {
            r5 = r5.TextInput;
            r6 = r5.State;
            r5 = r6.blurTextInput;
            r5 = Reflect.apply(r5, r6, [r7]);
          }
        }
      }
      r3 = void 0;
      return r3;
    }, env);
  }

  // F23323
  function make23323(env) {
    return H.capture(function fn23323() {
      const value = env[2];
      value.current = false;
      const value2 = env[4];
      value2.current = false;
      return void 0;
    }, env);
  }

  // F32058
  function make32058(env) {
    return H.capture(function fn32058() {
      const value = env[7];
      value();
      return void 0;
    }, env);
  }

  return make1702(void 0);
};
