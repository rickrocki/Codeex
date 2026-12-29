// Metro 793 · NativeReanimatedModule
module.exports = function(H) {
  // F794
  function make794(env) {
    return H.capture(function module793(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = H.scope(env);
      r1 = global;
      r2[0] = r1;
      r1 = metroRequire;
      r2[1] = r1;
      r3 = exports;
      r1 = dependencies;
      r2[2] = r1;
      r1 = globalThis;
      r6 = H.globalValue("Object");
      r5 = r6.defineProperty;
      r4 = "__esModule";
      r1 = {value: true};
      r1 = Reflect.apply(r5, r6, [r3, r4, r1]);
      r1 = make6984(r2);
      r3.createNativeReanimatedModule = r1;
      r1 = Symbol("#reanimatedModuleProxy");
      r2[4] = r1;
      r1 = make6985(r2); r3 = r1.prototype;
      r5 = r3;
      r4 = "isSensorAvailable";
      r3 = make6986(r2);
      H.own(r5, r4, r3, false);
      r4 = "registerSensor";
      r3 = make6987(r2);
      H.own(r5, r4, r3, false);
      r4 = "unregisterSensor";
      r3 = make6988(r2);
      H.own(r5, r4, r3, false);
      r4 = "registerEventHandler";
      r3 = make6989(r2);
      H.own(r5, r4, r3, false);
      r4 = "unregisterEventHandler";
      r3 = make6990(r2);
      H.own(r5, r4, r3, false);
      r4 = "getViewProp";
      r3 = make6991(r2);
      H.own(r5, r4, r3, false);
      r4 = "configureLayoutAnimationBatch";
      r3 = make6992(r2);
      H.own(r5, r4, r3, false);
      r4 = "setShouldAnimateExitingForTag";
      r3 = make6993(r2);
      H.own(r5, r4, r3, false);
      r4 = "getStaticFeatureFlag";
      r3 = make6994(r2);
      H.own(r5, r4, r3, false);
      r4 = "setDynamicFeatureFlag";
      r3 = make6995(r2);
      H.own(r5, r4, r3, false);
      r4 = "subscribeForKeyboardEvents";
      r3 = make6996(r2);
      H.own(r5, r4, r3, false);
      r4 = "unsubscribeFromKeyboardEvents";
      r3 = make6997(r2);
      H.own(r5, r4, r3, false);
      r4 = "setViewStyle";
      r3 = make6998(r2);
      H.own(r5, r4, r3, false);
      r4 = "setCSSEventHandler";
      r3 = make6999(r2);
      H.own(r5, r4, r3, false);
      r4 = "createDetachedShadowNodeWrapper";
      r3 = make7000(r2);
      H.own(r5, r4, r3, false);
      r4 = "markNodeAsRemovable";
      r3 = make7001(r2);
      H.own(r5, r4, r3, false);
      r4 = "unmarkNodeAsRemovable";
      r3 = make7002(r2);
      H.own(r5, r4, r3, false);
      r4 = "registerCSSKeyframes";
      r3 = make7003(r2);
      H.own(r5, r4, r3, false);
      r4 = "unregisterCSSKeyframes";
      r3 = make7004(r2);
      H.own(r5, r4, r3, false);
      r4 = "applyCSSAnimations";
      r3 = make7005(r2);
      H.own(r5, r4, r3, false);
      r4 = "unregisterCSSAnimations";
      r3 = make7006(r2);
      H.own(r5, r4, r3, false);
      r4 = "runCSSTransition";
      r3 = make7007(r2);
      H.own(r5, r4, r3, false);
      r4 = "unregisterCSSTransition";
      r3 = make7008(r2);
      H.own(r5, r4, r3, false);
      r4 = "getSettledUpdates";
      r3 = make7009(r2);
      H.own(r5, r4, r3, false);
      r4 = "hasPendingSettledUpdates";
      r3 = make7010(r2);
      H.own(r5, r4, r3, false);
      r4 = "registerPseudoStyles";
      r3 = make7011(r2);
      H.own(r5, r4, r3, false);
      r4 = "unregisterPseudoStyles";
      r3 = make7012(r2);
      H.own(r5, r4, r3, false);
      r2[3] = r1;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F6984 · createNativeReanimatedModule
  function make6984(env) {
    return H.capture(function createNativeReanimatedModule() {
      "use strict";
      const value = env[3];
      return Reflect.construct(value, []);
    }, env);
  }

  // F6985 · NativeReanimatedModule
  function make6985(env) {
    return H.capture(function NativeReanimatedModule() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r5 = env;
      r2 = new.target;
      r2 = r2.prototype;
      r2 = H.objectOf(r2);
      r4 = r5[4];
      r0 = r4 in r2;
      if (!(r0)) {
        r0 = void 0;
        H.own(r2, r4, r0, false);
        r3 = r5[0];
        r8 = r5[1];
        r7 = r5[2];
        r5 = r7[0];
        r5 = Reflect.apply(r8, r0, [r5]);
        r5 = r5.jsVersion;
        r3._REANIMATED_VERSION_JS = r5;
        r5 = r7[1];
        r5 = Reflect.apply(r8, r0, [r5]);
        r5 = r5.ReanimatedTurboModule;
        if (r5) {
          r5 = globalThis;
          r6 = H.globalValue("globalThis");
          r9 = r6.__reanimatedModuleProxy;
          r6 = true;
          if (!(r9)) {
            r10 = H.globalValue("globalThis");
            r9 = r7[3];
            r9 = Reflect.apply(r8, r0, [r9]);
            r9 = r9.getUIRuntimeHolder;
            r9 = Reflect.apply(r9, r0, []);
            r10.__UI_WORKLET_RUNTIME_HOLDER = r9;
            r10 = H.globalValue("globalThis");
            r9 = r7[3];
            r9 = Reflect.apply(r8, r0, [r9]);
            r9 = r9.getUISchedulerHolder;
            r9 = Reflect.apply(r9, r0, []);
            r10.__UI_SCHEDULER_HOLDER = r9;
            r7 = r7[1];
            r7 = Reflect.apply(r8, r0, [r7]);
            r8 = r7.ReanimatedTurboModule;
            r7 = r8.installTurboModule;
            r6 = Reflect.apply(r7, r8, []);
            r9 = H.globalValue("globalThis");
            r8 = "__UI_WORKLET_RUNTIME_HOLDER";
            r1 = delete r9[r8];
            r9 = H.globalValue("globalThis");
            r8 = "__UI_SCHEDULER_HOLDER";
            r1 = delete r9[r8];
          }
          if (!(r6)) {
            r7 = H.globalValue("Error");
            r6 = void 0;
            r11 = "[Reanimated] Failed to install the native module because React Native has no active surface on its discarded instance. This happens when the app is reloaded while a previous reload is still in progress, for example during an OTA update immediately upon launch. No action is required; the app will continue to function as usual.";
            r12 = r6;
            r5 = Reflect.construct(r7, [r11]);
            r5 = H.isObject(r5) ? r5 : r6;
            throw r5;
          }
        }
        r5 = r3.__reanimatedModuleProxy;
        if (!(r5 === r0)) {
          r3 = r3.__reanimatedModuleProxy;
          H.setPrivate(r2, r4, r3);
          return r2;
        }
        r2 = globalThis;
        r4 = H.globalValue("Error");
        r3 = void 0;
        r11 = "[Reanimated] Native part of Reanimated doesn't seem to be initialized.\nSee https://docs.swmansion.com/react-native-reanimated/docs/guides/troubleshooting#native-part-of-reanimated-doesnt-seem-to-be-initialized for more details.";
        r12 = r3;
        r2 = Reflect.construct(r4, [r11]);
        r2 = H.isObject(r2) ? r2 : r3;
        throw r2;
      }
      r11 = "Cannot initialize private field twice.";
      r2 = H.invalid(r11);
    }, env);
  }

  // F6986 · isSensorAvailable
  function make6986(env) {
    return H.capture(function isSensorAvailable(arg1) {
      "use strict";
      const value = env[4];
      const value2 = H.readPrivate(this, value);
      const get_isSensorAvailable = value2.isSensorAvailable;
      return Reflect.apply(get_isSensorAvailable, value2, [arg1]);
    }, env);
  }

  // F6987 · registerSensor
  function make6987(env) {
    return H.capture(function registerSensor(arg1, arg2, arg3, arg4) {
      "use strict";
      const value = env[4];
      const value2 = H.readPrivate(this, value);
      const get_registerSensor = value2.registerSensor;
      return Reflect.apply(get_registerSensor, value2, [arg1, arg2, arg3, arg4]);
    }, env);
  }

  // F6988 · unregisterSensor
  function make6988(env) {
    return H.capture(function unregisterSensor(arg1) {
      "use strict";
      const value = env[4];
      const value2 = H.readPrivate(this, value);
      const get_unregisterSensor = value2.unregisterSensor;
      return Reflect.apply(get_unregisterSensor, value2, [arg1]);
    }, env);
  }

  // F6989 · registerEventHandler
  function make6989(env) {
    return H.capture(function registerEventHandler(arg1, arg2, arg3) {
      "use strict";
      const value = env[4];
      const value2 = H.readPrivate(this, value);
      const get_registerEventHandler = value2.registerEventHandler;
      return Reflect.apply(get_registerEventHandler, value2, [arg1, arg2, arg3]);
    }, env);
  }

  // F6990 · unregisterEventHandler
  function make6990(env) {
    return H.capture(function unregisterEventHandler(arg1) {
      "use strict";
      const value = env[4];
      const value2 = H.readPrivate(this, value);
      const get_unregisterEventHandler = value2.unregisterEventHandler;
      return Reflect.apply(get_unregisterEventHandler, value2, [arg1]);
    }, env);
  }

  // F6991 · getViewProp
  function make6991(env) {
    return H.capture(function getViewProp(arg1, arg2, arg3, arg4) {
      "use strict";
      const value = env[1];
      const value2 = env[2];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_getShadowNodeWrapperFromRef = value4.getShadowNodeWrapperFromRef;
      const value5 = get_getShadowNodeWrapperFromRef(arg3);
      const value6 = env[4];
      const value7 = H.readPrivate(this, value6);
      const get_getViewProp = value7.getViewProp;
      return Reflect.apply(get_getViewProp, value7, [value5, arg2, arg4]);
    }, env);
  }

  // F6992 · configureLayoutAnimationBatch
  function make6992(env) {
    return H.capture(function configureLayoutAnimationBatch(arg1) {
      "use strict";
      const value = env[4];
      const value2 = H.readPrivate(this, value);
      const get_configureLayoutAnimationBatch = value2.configureLayoutAnimationBatch;
      Reflect.apply(get_configureLayoutAnimationBatch, value2, [arg1]);
      return void 0;
    }, env);
  }

  // F6993 · setShouldAnimateExitingForTag
  function make6993(env) {
    return H.capture(function setShouldAnimateExitingForTag(arg1, arg2) {
      "use strict";
      const value = env[4];
      const value2 = H.readPrivate(this, value);
      const get_setShouldAnimateExitingForTag = value2.setShouldAnimateExitingForTag;
      Reflect.apply(get_setShouldAnimateExitingForTag, value2, [arg1, arg2]);
      return void 0;
    }, env);
  }

  // F6994 · getStaticFeatureFlag
  function make6994(env) {
    return H.capture(function getStaticFeatureFlag(arg1) {
      "use strict";
      const value = env[4];
      const value2 = H.readPrivate(this, value);
      const get_getStaticFeatureFlag = value2.getStaticFeatureFlag;
      return Reflect.apply(get_getStaticFeatureFlag, value2, [arg1]);
    }, env);
  }

  // F6995 · setDynamicFeatureFlag
  function make6995(env) {
    return H.capture(function setDynamicFeatureFlag(arg1, arg2) {
      "use strict";
      const value = env[4];
      const value2 = H.readPrivate(this, value);
      const get_setDynamicFeatureFlag = value2.setDynamicFeatureFlag;
      Reflect.apply(get_setDynamicFeatureFlag, value2, [arg1, arg2]);
      return void 0;
    }, env);
  }

  // F6996 · subscribeForKeyboardEvents
  function make6996(env) {
    return H.capture(function subscribeForKeyboardEvents(arg1, arg2, arg3) {
      "use strict";
      const value = env[4];
      const value2 = H.readPrivate(this, value);
      const get_subscribeForKeyboardEvents = value2.subscribeForKeyboardEvents;
      return Reflect.apply(get_subscribeForKeyboardEvents, value2, [arg1, arg2, arg3]);
    }, env);
  }

  // F6997 · unsubscribeFromKeyboardEvents
  function make6997(env) {
    return H.capture(function unsubscribeFromKeyboardEvents(arg1) {
      "use strict";
      const value = env[4];
      const value2 = H.readPrivate(this, value);
      const get_unsubscribeFromKeyboardEvents = value2.unsubscribeFromKeyboardEvents;
      Reflect.apply(get_unsubscribeFromKeyboardEvents, value2, [arg1]);
      return void 0;
    }, env);
  }

  // F6998 · setViewStyle
  function make6998(env) {
    return H.capture(function setViewStyle(arg1, arg2) {
      "use strict";
      const value = env[4];
      const value2 = H.readPrivate(this, value);
      const get_setViewStyle = value2.setViewStyle;
      Reflect.apply(get_setViewStyle, value2, [arg1, arg2]);
      return void 0;
    }, env);
  }

  // F6999 · setCSSEventHandler
  function make6999(env) {
    return H.capture(function setCSSEventHandler(arg1) {
      "use strict";
      const value = env[4];
      const value2 = H.readPrivate(this, value);
      const get_setCSSEventHandler = value2.setCSSEventHandler;
      Reflect.apply(get_setCSSEventHandler, value2, [arg1]);
      return void 0;
    }, env);
  }

  // F7000 · createDetachedShadowNodeWrapper
  function make7000(env) {
    return H.capture(function createDetachedShadowNodeWrapper(arg1) {
      "use strict";
      const value = env[4];
      const value2 = H.readPrivate(this, value);
      const get_createDetachedShadowNodeWrapper = value2.createDetachedShadowNodeWrapper;
      return Reflect.apply(get_createDetachedShadowNodeWrapper, value2, [arg1]);
    }, env);
  }

  // F7001 · markNodeAsRemovable
  function make7001(env) {
    return H.capture(function markNodeAsRemovable(arg1) {
      "use strict";
      const value = env[4];
      const value2 = H.readPrivate(this, value);
      const get_markNodeAsRemovable = value2.markNodeAsRemovable;
      Reflect.apply(get_markNodeAsRemovable, value2, [arg1]);
      return void 0;
    }, env);
  }

  // F7002 · unmarkNodeAsRemovable
  function make7002(env) {
    return H.capture(function unmarkNodeAsRemovable(arg1) {
      "use strict";
      const value = env[4];
      const value2 = H.readPrivate(this, value);
      const get_unmarkNodeAsRemovable = value2.unmarkNodeAsRemovable;
      Reflect.apply(get_unmarkNodeAsRemovable, value2, [arg1]);
      return void 0;
    }, env);
  }

  // F7003 · registerCSSKeyframes
  function make7003(env) {
    return H.capture(function registerCSSKeyframes(arg1, arg2, arg3) {
      "use strict";
      const value = env[4];
      const value2 = H.readPrivate(this, value);
      const get_registerCSSKeyframes = value2.registerCSSKeyframes;
      Reflect.apply(get_registerCSSKeyframes, value2, [arg1, arg2, arg3]);
      return void 0;
    }, env);
  }

  // F7004 · unregisterCSSKeyframes
  function make7004(env) {
    return H.capture(function unregisterCSSKeyframes(arg1, arg2) {
      "use strict";
      const value = env[4];
      const value2 = H.readPrivate(this, value);
      const get_unregisterCSSKeyframes = value2.unregisterCSSKeyframes;
      Reflect.apply(get_unregisterCSSKeyframes, value2, [arg1, arg2]);
      return void 0;
    }, env);
  }

  // F7005 · applyCSSAnimations
  function make7005(env) {
    return H.capture(function applyCSSAnimations(arg1, arg2, arg3) {
      "use strict";
      const value = env[4];
      const value2 = H.readPrivate(this, value);
      const get_applyCSSAnimations = value2.applyCSSAnimations;
      Reflect.apply(get_applyCSSAnimations, value2, [arg1, arg2, arg3]);
      return void 0;
    }, env);
  }

  // F7006 · unregisterCSSAnimations
  function make7006(env) {
    return H.capture(function unregisterCSSAnimations(arg1) {
      "use strict";
      const value = env[4];
      const value2 = H.readPrivate(this, value);
      const get_unregisterCSSAnimations = value2.unregisterCSSAnimations;
      Reflect.apply(get_unregisterCSSAnimations, value2, [arg1]);
      return void 0;
    }, env);
  }

  // F7007 · runCSSTransition
  function make7007(env) {
    return H.capture(function runCSSTransition(arg1, arg2, arg3) {
      "use strict";
      const value = env[4];
      const value2 = H.readPrivate(this, value);
      const get_runCSSTransition = value2.runCSSTransition;
      Reflect.apply(get_runCSSTransition, value2, [arg1, arg2, arg3]);
      return void 0;
    }, env);
  }

  // F7008 · unregisterCSSTransition
  function make7008(env) {
    return H.capture(function unregisterCSSTransition(arg1) {
      "use strict";
      const value = env[4];
      const value2 = H.readPrivate(this, value);
      const get_unregisterCSSTransition = value2.unregisterCSSTransition;
      Reflect.apply(get_unregisterCSSTransition, value2, [arg1]);
      return void 0;
    }, env);
  }

  // F7009 · getSettledUpdates
  function make7009(env) {
    return H.capture(function getSettledUpdates(arg1) {
      "use strict";
      const value = env[4];
      const value2 = H.readPrivate(this, value);
      const get_getSettledUpdates = value2.getSettledUpdates;
      return Reflect.apply(get_getSettledUpdates, value2, [arg1]);
    }, env);
  }

  // F7010 · hasPendingSettledUpdates
  function make7010(env) {
    return H.capture(function hasPendingSettledUpdates(arg1) {
      "use strict";
      const value = env[4];
      const value2 = H.readPrivate(this, value);
      const get_hasPendingSettledUpdates = value2.hasPendingSettledUpdates;
      return Reflect.apply(get_hasPendingSettledUpdates, value2, [arg1]);
    }, env);
  }

  // F7011 · registerPseudoStyles
  function make7011(env) {
    return H.capture(function registerPseudoStyles(arg1, arg2) {
      "use strict";
      const value = env[4];
      const value2 = H.readPrivate(this, value);
      const get_registerPseudoStyles = value2.registerPseudoStyles;
      Reflect.apply(get_registerPseudoStyles, value2, [arg1, arg2]);
      return void 0;
    }, env);
  }

  // F7012 · unregisterPseudoStyles
  function make7012(env) {
    return H.capture(function unregisterPseudoStyles(arg1) {
      "use strict";
      const value = env[4];
      const value2 = H.readPrivate(this, value);
      const get_unregisterPseudoStyles = value2.unregisterPseudoStyles;
      Reflect.apply(get_unregisterPseudoStyles, value2, [arg1]);
      return void 0;
    }, env);
  }

  return make794(void 0);
};
