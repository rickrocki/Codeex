// Metro 315 · createAnimatedPropsHook
module.exports = function(H) {
  // F316
  function make316(env) {
    return H.capture(function module315(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[8] = make5010(void 0);
      scope[9] = make5011(scope);
      scope[10] = make5012(scope);
      scope[11] = make5013(scope);
      scope[12] = make5014(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make5009(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      Reflect.apply(get_default, imported, [imported2]);
      const value4 = dependencies[0];
      const imported3 = metroRequire(value4);
      const get_default2 = imported3.default;
      const value5 = dependencies[2];
      const imported4 = metroRequire(value5);
      const value6 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[2] = value6;
      const value7 = dependencies[0];
      const imported5 = metroRequire(value7);
      const get_default3 = imported5.default;
      const value8 = dependencies[3];
      const imported6 = metroRequire(value8);
      const value9 = Reflect.apply(get_default3, imported5, [imported6]);
      scope[3] = value9;
      const value10 = dependencies[0];
      const imported7 = metroRequire(value10);
      const get_default4 = imported7.default;
      const value11 = dependencies[4];
      const imported8 = metroRequire(value11);
      const value12 = Reflect.apply(get_default4, imported7, [imported8]);
      scope[4] = value12;
      const value13 = dependencies[5];
      const imported9 = metroRequire(value13);
      const get_default5 = imported9.default;
      const value14 = dependencies[6];
      const imported10 = metroRequire(value14);
      const value15 = Reflect.apply(get_default5, imported9, [imported10]);
      scope[5] = value15;
      const value16 = dependencies[0];
      const imported11 = metroRequire(value16);
      const get_default6 = imported11.default;
      const value17 = dependencies[7];
      const imported12 = metroRequire(value17);
      const value18 = Reflect.apply(get_default6, imported11, [imported12]);
      scope[6] = value18;
      const value19 = dependencies[8];
      const imported13 = metroRequire(value19);
      scope[7] = imported13;
      return void 0;
    }, env);
  }

  // F5009 · createAnimatedPropsHook
  function make5009(env) {
    return H.capture(function createAnimatedPropsHook(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[9];
      const value4 = value(value3);
      const get_createAnimatedPropsMemoHook = value4.createAnimatedPropsMemoHook;
      const value5 = get_createAnimatedPropsMemoHook(arg1);
      scope[1] = value5;
      return make19672(scope);
    }, env);
  }

  // F5010 · reduceAnimatedProps
  function make5010(env) {
    return H.capture(function reduceAnimatedProps(arg1, arg2) {
      const value = {};
      const get___getValueWithStaticProps = arg1.__getValueWithStaticProps;
      const value2 = Reflect.apply(get___getValueWithStaticProps, arg1, [arg2]);
      H.spread(value, value2);
      H.own(value, "collapsable", false);
      return value;
    }, env);
  }

  // F5011 · addListenersToPropsValue
  function make5011(env) {
    return H.capture(function addListenersToPropsValue(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = env;
              r4 = arg1;
              r2 = arg2;
              r0 = r5[3];
              r0 = r0.default;
              r0 = r4 instanceof r0;
              if (r0) { block = 114; continue; }
              r0 = globalThis;
              r3 = H.globalValue("Array");
              r1 = r3.isArray;
              r1 = Reflect.apply(r1, r3, [r4]);
              if (r1) { block = 73; continue; }
              r0 = H.globalValue("Object");
              r0 = r4 instanceof r0;
              if (!r0) { block = 156; continue; }
              r1 = r5[10];
              r0 = void 0;
              r0 = Reflect.apply(r1, r0, [r4, r2]);
              block = 156; continue;
            case 73:
              handler = -1;
              r3 = r4;
              r1 = H.begin(r3);
              r0 = void 0;
            case 81:
              handler = -1;
              r6 = r3;
              step = H.next(r1); if (step) { r7 = step.value; } else { r1 = r7 = void 0; };
              r6 = r1;
              if (r6 === r0) { block = 156; continue; }
              handler = 107;
              r6 = r5[9];
              r6 = Reflect.apply(r6, r0, [r7, r2]);
              block = 81; continue;
            case 107:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 114:
              handler = -1;
              r1 = r4.addListener;
              r0 = void 0;
              r0 = make19673(r0);
              r3 = Reflect.apply(r1, r4, [r0]);
              r1 = r2.push;
              r0 = {propValue: null, listenerId: null};
              r0.propValue = r4;
              r0.listenerId = r3;
              r0 = Reflect.apply(r1, r2, [r0]);
            case 156:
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

  // F5012 · addAnimatedValuesListenersToProps
  function make5012(env) {
    return H.capture(function addAnimatedValuesListenersToProps(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r8 = arg1;
            r7 = arg2;
            r5 = r8;
            r2 = void 0;
            r6 = H.keys(r5); r0 = 0; r1 = r6 && r6.length;
            if (r6 === void 0) { block = 50; continue; }
          case 22:
            r4 = r6[r0++];
            if (r4 === void 0) { block = 50; continue; }
            r10 = r4;
            r11 = r8[r10];
            r10 = r9[9];
            r3 = Reflect.apply(r10, r2, [r11, r7]);
            block = 22; continue;
          case 50:
            return r2;
        }
      }
    }, env);
  }

  // F5013 · useAnimatedPropsLifecycle
  function make5013(env) {
    return H.capture(function useAnimatedPropsLifecycle(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const value = env[7];
      const get_useRef = value.useRef;
      const value2 = get_useRef(false);
      scope[1] = value2;
      const get_useInsertionEffect = value.useInsertionEffect;
      const value3 = [];
      value3[0] = arg1;
      const value4 = make19674(scope);
      get_useInsertionEffect(value4, value3);
      return void 0;
    }, env);
  }

  // F5014 · getEventTarget
  function make5014(env) {
    return H.capture(function getEventTarget(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r1 = r3;
      if (!(!(typeof r3 === "object"))) {
        r0 = null;
        r0 = r3 == r0;
        r2 = void 0;
        if (!(r0)) {
          r2 = r3.getScrollableNode;
        }
        r1 = r3;
        if (!(!(typeof r2 === "function"))) {
          r2 = r3.getScrollableNode;
          r1 = Reflect.apply(r2, r3, []);
        }
      }
      return r1;
    }, env);
  }

  // F19672 · useAnimatedProps
  function make19672(env) {
    return H.capture(function useAnimatedProps(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step, caught;
      r2 = H.scope(env);
      r5 = arg1;
      r2[0] = r5;
      r0 = env.p;
      r6 = r0[7];
      r7 = r6.useReducer;
      r3 = 0;
      r4 = void 0;
      r1 = make30517(r4);
      r3 = Reflect.apply(r7, r4, [r1, r3]);
      r8 = r3;
      r1 = H.begin(r8);
      r3 = r8;
      step = H.next(r1); if (step) { r3 = step.value; } else { r1 = r3 = void 0; };
      r3 = r1;
      r3 = r3 === r4;
      r7 = void 0;
      if (!(r3)) {
        step = H.next(r1); if (step) { r9 = step.value; } else { r1 = r9 = void 0; };
        r8 = r1;
        r8 = r8 === r4;
        r7 = void 0;
        r3 = r8;
        if (!(r8)) {
          r7 = r9;
          r3 = r8;
        }
      }
      r2[1] = r7;
      if (!(r3)) {
        r3 = r1;
        H.close(r3, false);
      }
      r3 = env;
      r7 = r6.useRef;
      r8 = null;
      r7 = Reflect.apply(r7, r4, [r8]);
      r2[2] = r7;
      r7 = r6.useRef;
      r7 = Reflect.apply(r7, r4, [r8]);
      r2[3] = r7;
      r8 = r6.useContext;
      r9 = r0[0];
      r7 = r0[1];
      r7 = r7[10];
      r7 = Reflect.apply(r9, r4, [r7]);
      r7 = r7.RootTagContext;
      r7 = Reflect.apply(r8, r4, [r7]);
      r2[4] = r7;
      r7 = r3[1];
      r3 = make30518(r2);
      r3 = Reflect.apply(r7, r4, [r3, r5]);
      r2[5] = r3;
      r8 = r6.useEffect;
      r7 = make30519(r2);
      r7 = Reflect.apply(r8, r4, [r7]);
      r7 = r0[11];
      r7 = Reflect.apply(r7, r4, [r3]);
      r7 = r6.useCallback;
      r6 = [];
      r6[0] = r3;
      r2 = make30520(r2);
      r2 = Reflect.apply(r7, r4, [r2, r6]);
      r0 = r0[8];
      r3 = Reflect.apply(r0, r4, [r3, r5]);
      r0 = [];
      r0[0] = r3;
      r0[1] = r2;
      return r0;
      r0 = caught;
      H.close(r1, true);
      throw r0;
    }, env);
  }

  // F19673
  function make19673(env) {
    return H.capture(function fn19673() {
      return void 0;
    }, env);
  }

  // F19674
  function make19674(env) {
    return H.capture(function fn19674() {
      const value = env[1];
      value.current = true;
      const value2 = env[0];
      const get___attach = value2.__attach;
      Reflect.apply(get___attach, value2, []);
      return make30521(env);
    }, env);
  }

  // F30517
  function make30517(env) {
    return H.capture(function fn30517(arg1) {
      return arg1 + 1;
    }, env);
  }

  // F30518
  function make30518(env) {
    return H.capture(function fn30518() {
      const value = env.p.p;
      const value2 = value[2];
      const get_default = value2.default;
      const value3 = env[0];
      const get_p = env.p;
      const value4 = get_p[0];
      const value5 = env[4];
      const value6 = make35918(env);
      const value7 = Reflect.construct(get_default, [value3, value6, value4, value5]);
      return H.isObject(value7) ? value7 : void 0;
    }, env);
  }

  // F30519
  function make30519(env) {
    return H.capture(function fn30519() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env.p.p;
      r3 = r1[6];
      r1 = r3.default;
      r1 = r1.shouldSignalBatch;
      if (!(r1)) {
        r1 = r3.default;
        r2 = r1.API;
        r1 = r2.flushQueue;
        r1 = Reflect.apply(r1, r2, []);
      }
      r2 = env;
      r1 = H.scope(env);
      r0 = null;
      r1[0] = r0;
      r4 = r2[5];
      r4 = r4.__isNative;
      if (r4) {
        r3 = r3.default;
        r5 = r3.nativeEventEmitter;
        r4 = r5.addListener;
        r3 = "onUserDrivenAnimationEnded";
        r2 = make35919(r2);
        r2 = Reflect.apply(r4, r5, [r3, r2]);
        r1[0] = r2;
      }
      r1 = make35920(r1);
      return r1;
    }, env);
  }

  // F30520
  function make30520(env) {
    return H.capture(function fn30520(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = H.scope(env);
              r4 = arg1;
              r1[0] = r4;
              r0 = void 0;
              r8 = void 0;
              r7 = void 0;
              r2 = null;
              if (r4 == r2) { block = 230; continue; }
              r2 = env;
              r3 = r2[5];
              r5 = r3.setNativeView;
              r5 = Reflect.apply(r5, r3, [r4]);
              r5 = r2[2];
              r2 = make35921(r1);
              r5.current = r2;
              r6 = env.p.p;
              r2 = r6[12];
              r5 = Reflect.apply(r2, r0, [r4]);
              r1[1] = r5;
              r4 = [];
              r1[2] = r4;
              r2 = r3.__getNativeAnimatedEventTuples;
              r9 = Reflect.apply(r2, r3, []);
              r1[3] = r9;
              r2 = r9;
              r3 = H.begin(r2);
            case 102:
              handler = -1;
              r9 = r2;
              step = H.next(r3); if (step) { r10 = step.value; } else { r3 = r10 = void 0; };
              r9 = r3;
              if (r9 === r0) { block = 223; continue; }
              handler = 216;
              r12 = r10;
              r9 = H.begin(r12);
              r10 = r12;
              step = H.next(r9); if (step) { r13 = step.value; } else { r9 = r13 = void 0; };
              r10 = r9;
              r10 = r10 === r0;
              r11 = void 0;
              if (r10) { block = 144; continue; }
              r11 = r13;
            case 144:
              handler = 216;
              r8 = r11;
              r11 = void 0;
              if (r10) { block = 177; continue; }
              step = H.next(r9); if (step) { r13 = step.value; } else { r9 = r13 = void 0; };
              r12 = r9;
              r12 = r12 === r0;
              r11 = void 0;
              r10 = r12;
              if (r12) { block = 177; continue; }
              r11 = r13;
              r10 = r12;
            case 177:
              handler = 216;
              r7 = r11;
              if (r10) { block = 186; continue; }
              H.close(r9, false);
            case 186:
              handler = 216;
              r10 = r7;
              r11 = r10.__attach;
              r9 = r8;
              r9 = Reflect.apply(r11, r10, [r5, r9]);
              r9 = r6[9];
              r9 = Reflect.apply(r9, r0, [r10, r4]);
              block = 102; continue;
            case 216:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 223:
              handler = -1;
              r1 = make35922(r1);
              return r1;
            case 230:
              handler = -1;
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

  // F30521
  function make30521(env) {
    return H.capture(function fn30521() {
      const value = env[1];
      value.current = false;
      const global_queueMicrotask = H.globalValue("queueMicrotask");
      const value2 = make35923(env);
      global_queueMicrotask(value2);
      return void 0;
    }, env);
  }

  // F35918
  function make35918(env) {
    return H.capture(function fn35918() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r3 = r1[2];
      r2 = r3.current;
      r0 = null;
      r0 = r2 == r0;
      r1 = void 0;
      if (!(r0)) {
        r1 = Reflect.apply(r2, r3, []);
      }
      return r1;
    }, env);
  }

  // F35919
  function make35919(env) {
    return H.capture(function fn35919(arg1) {
      const value = env[5];
      const get_update = value.update;
      Reflect.apply(get_update, value, []);
      return void 0;
    }, env);
  }

  // F35920
  function make35920(env) {
    return H.capture(function fn35920() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r2 = r1[0];
      r0 = null;
      if (!(r2 == r0)) {
        r1 = r2.remove;
        r1 = Reflect.apply(r1, r2, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F35921
  function make35921(env) {
    return H.capture(function fn35921() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r5 = env.p.p.p;
      r4 = env;
      r9 = r4[0];
      r7 = r5[0];
      r4 = r5[1];
      r6 = r4[11];
      r1 = void 0;
      r6 = Reflect.apply(r7, r1, [r6]);
      r6 = r6.isPublicInstance;
      r6 = Reflect.apply(r6, r1, [r9]);
      if (!(r6)) {
        r8 = r4[11];
        r8 = Reflect.apply(r7, r1, [r8]);
        r10 = r8.isPublicInstance;
        r2 = null;
        r3 = r9 == r2;
        r8 = void 0;
        if (!(r3)) {
          r11 = r9.getNativeScrollRef;
          r2 = r11 == r2;
          r8 = void 0;
          if (!(r2)) {
            r8 = Reflect.apply(r11, r9, []);
          }
        }
        r6 = Reflect.apply(r10, r1, [r8]);
      }
      if (!(r6)) {
        r4 = r4[11];
        r4 = Reflect.apply(r7, r1, [r4]);
        r7 = r4.isPublicInstance;
        r2 = null;
        r3 = r9 == r2;
        r4 = void 0;
        if (!(r3)) {
          r8 = r9.getScrollResponder;
          r3 = r8 == r2;
          r4 = void 0;
          if (!(r3)) {
            r10 = Reflect.apply(r8, r9, []);
            r3 = r10 == r2;
            r4 = void 0;
            if (!(r3)) {
              r8 = r10.getNativeScrollRef;
              r2 = r8 == r2;
              r4 = void 0;
              if (!(r2)) {
                r4 = Reflect.apply(r8, r10, []);
              }
            }
          }
        }
        r6 = Reflect.apply(r7, r1, [r4]);
      }
      r4 = env.p;
      r10 = r4[5];
      r7 = r10.__isNative;
      if (!(r7)) {
        r7 = r5[6];
        r8 = r7.default;
        r7 = r8.isNativeDriverForced;
        r7 = Reflect.apply(r7, r8, []);
        if (!(r7)) {
          if (!(!(typeof r9 === "object"))) {
            r2 = null;
            r3 = r9 == r2;
            r7 = void 0;
            if (!(r3)) {
              r7 = r9.setNativeProps;
            }
            if (!(!(typeof r7 === "function"))) {
              if (!(r6)) {
                r8 = r9.setNativeProps;
                r7 = r10.__getAnimatedValue;
                r7 = Reflect.apply(r7, r10, []);
                r7 = Reflect.apply(r8, r9, [r7]);
                return r7;
              }
              r8 = r5[5];
              r7 = r8.shouldUseSetNativePropsInFabric;
              r7 = Reflect.apply(r7, r8, []);
              if (!(r7)) {
                r7 = r4[1];
                r7 = Reflect.apply(r7, r1, []);
                return r7;
              }
              r8 = r9.setNativeProps;
              r7 = r10.__getAnimatedValue;
              r7 = Reflect.apply(r7, r10, []);
              r7 = Reflect.apply(r8, r9, [r7]);
              r8 = r4[3];
              r7 = r8.current;
              if (!(r7 == r2)) {
                r7 = globalThis;
                r9 = H.globalValue("clearTimeout");
                r7 = r8.current;
                r7 = Reflect.apply(r9, r1, [r7]);
              }
              r7 = globalThis;
              r9 = H.globalValue("setTimeout");
              r0 = 48;
              r7 = make38053(r4);
              r7 = Reflect.apply(r9, r1, [r7, r0]);
              r8.current = r7;
              return r1;
            }
          }
          r7 = r4[1];
          r7 = Reflect.apply(r7, r1, []);
          return r7;
        }
        r7 = r5[4];
        r9 = r7.default;
        r8 = "Animated: Expected the animation node to use the native driver when the native driver is forced.";
        r7 = "animated-force-native-driver-js-update";
        r7 = Reflect.apply(r9, r1, [r7, r8]);
        return r1;
      }
      r7 = r5[5];
      r5 = r7.cxxNativeAnimatedEnabled;
      r5 = Reflect.apply(r5, r7, []);
      if (r6) {
        if (!(r5)) {
          r4 = r4[1];
          r4 = Reflect.apply(r4, r1, []);
        }
      }
      return r1;
    }, env);
  }

  // F35922
  function make35922(env) {
    return H.capture(function fn35922() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = void 0;
              r5 = void 0;
              r4 = void 0;
              r2 = env.p;
              r3 = r2[2];
              r2 = null;
              r3.current = r2;
              r6 = r1[3];
              r2 = r6;
              r3 = H.begin(r2);
            case 34:
              handler = -1;
              r6 = r2;
              step = H.next(r3); if (step) { r7 = step.value; } else { r3 = r7 = void 0; };
              r6 = r3;
              if (r6 === r0) { block = 149; continue; }
              handler = 142;
              r9 = r7;
              r6 = H.begin(r9);
              r7 = r9;
              step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
              r7 = r6;
              r7 = r7 === r0;
              r8 = void 0;
              if (r7) { block = 76; continue; }
              r8 = r10;
            case 76:
              handler = 142;
              r5 = r8;
              r8 = void 0;
              if (r7) { block = 109; continue; }
              step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
              r9 = r6;
              r9 = r9 === r0;
              r8 = void 0;
              r7 = r9;
              if (r9) { block = 109; continue; }
              r8 = r10;
              r7 = r9;
            case 109:
              handler = 142;
              r4 = r8;
              if (r7) { block = 118; continue; }
              H.close(r6, false);
            case 118:
              handler = 142;
              r9 = r4;
              r8 = r9.__detach;
              r7 = r1[1];
              r6 = r5;
              r6 = Reflect.apply(r8, r9, [r7, r6]);
              block = 34; continue;
            case 142:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 149:
              handler = -1;
              r3 = r1[2];
              r1 = r3;
              r2 = H.begin(r1);
            case 159:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 205; continue; }
              handler = 198;
              r5 = r3.propValue;
              r4 = r3.listenerId;
              r3 = r5.removeListener;
              r3 = Reflect.apply(r3, r5, [r4]);
              block = 159; continue;
            case 198:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 205:
              handler = -1;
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

  // F35923
  function make35923(env) {
    return H.capture(function fn35923() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = r1[1];
      r2 = r2.current;
      if (r2) {
        r3 = r1[0];
        r2 = r3.__restoreDefaultValues;
        r2 = Reflect.apply(r2, r3, []);
      }
      r2 = r1[0];
      r1 = r2.__detach;
      r1 = Reflect.apply(r1, r2, []);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F38053
  function make38053(env) {
    return H.capture(function fn38053() {
      const value = env[3];
      value.current = null;
      const value2 = env[1];
      value2();
      return void 0;
    }, env);
  }

  return make316(void 0);
};
