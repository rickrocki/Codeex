// Metro 790 · JSReanimated
module.exports = function(H) {
  // F791
  function make791(env) {
    return H.capture(function module790(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = H.scope(env);
      r1 = metroRequire;
      r2[0] = r1;
      r3 = exports;
      r1 = dependencies;
      r2[1] = r1;
      r1 = globalThis;
      r6 = H.globalValue("Object");
      r5 = r6.defineProperty;
      r4 = "__esModule";
      r1 = {value: true};
      r1 = Reflect.apply(r5, r6, [r3, r4, r1]);
      r0 = void 0;
      r3.Platform = r0;
      r1 = make6952(r2);
      r3.createJSReanimatedModule = r1;
      r1 = make6953(r2); r4 = r1.prototype;
      r6 = r4;
      r5 = "registerEventHandler";
      r4 = make6954(r0);
      H.own(r6, r5, r4, false);
      r5 = "unregisterEventHandler";
      r4 = make6955(r0);
      H.own(r6, r5, r4, false);
      r5 = "configureLayoutAnimationBatch";
      r4 = make6956(r0);
      H.own(r6, r5, r4, false);
      r5 = "setShouldAnimateExitingForTag";
      r4 = make6957(r0);
      H.own(r6, r5, r4, false);
      r5 = "isSensorAvailable";
      r4 = make6958(r2);
      H.own(r6, r5, r4, false);
      r5 = "registerSensor";
      r4 = make6959(r2);
      H.own(r6, r5, r4, false);
      r5 = "unregisterSensor";
      r4 = make6960(r0);
      H.own(r6, r5, r4, false);
      r5 = "subscribeForKeyboardEvents";
      r4 = make6961(r2);
      H.own(r6, r5, r4, false);
      r5 = "unsubscribeFromKeyboardEvents";
      r4 = make6962(r0);
      H.own(r6, r5, r4, false);
      r5 = "initializeSensor";
      r4 = make6963(r2);
      H.own(r6, r5, r4, false);
      r5 = "getSensorName";
      r4 = make6964(r2);
      H.own(r6, r5, r4, false);
      r5 = "detectPlatform";
      r4 = make6965(r2);
      H.own(r6, r5, r4, false);
      r5 = "getViewProp";
      r4 = make6966(r0);
      H.own(r6, r5, r4, false);
      r5 = "getStaticFeatureFlag";
      r4 = make6967(r2);
      H.own(r6, r5, r4, false);
      r5 = "setDynamicFeatureFlag";
      r4 = make6968(r0);
      H.own(r6, r5, r4, false);
      r5 = "setViewStyle";
      r4 = make6969(r0);
      H.own(r6, r5, r4, false);
      r5 = "setCSSEventHandler";
      r4 = make6970(r0);
      H.own(r6, r5, r4, false);
      r5 = "createDetachedShadowNodeWrapper";
      r4 = make6971(r0);
      H.own(r6, r5, r4, false);
      r5 = "markNodeAsRemovable";
      r4 = make6972(r0);
      H.own(r6, r5, r4, false);
      r5 = "unmarkNodeAsRemovable";
      r4 = make6973(r0);
      H.own(r6, r5, r4, false);
      r5 = "registerCSSKeyframes";
      r4 = make6974(r0);
      H.own(r6, r5, r4, false);
      r5 = "unregisterCSSKeyframes";
      r4 = make6975(r0);
      H.own(r6, r5, r4, false);
      r5 = "applyCSSAnimations";
      r4 = make6976(r0);
      H.own(r6, r5, r4, false);
      r5 = "unregisterCSSAnimations";
      r4 = make6977(r0);
      H.own(r6, r5, r4, false);
      r5 = "runCSSTransition";
      r4 = make6978(r0);
      H.own(r6, r5, r4, false);
      r5 = "unregisterCSSTransition";
      r4 = make6979(r0);
      H.own(r6, r5, r4, false);
      r5 = "getSettledUpdates";
      r4 = make6980(r0);
      H.own(r6, r5, r4, false);
      r5 = "hasPendingSettledUpdates";
      r4 = make6981(r0);
      H.own(r6, r5, r4, false);
      r5 = "registerPseudoStyles";
      r4 = make6982(r0);
      H.own(r6, r5, r4, false);
      r5 = "unregisterPseudoStyles";
      r4 = make6983(r0);
      H.own(r6, r5, r4, false);
      r2[2] = r1;
      r1 = {};
      r4 = "web iOS";
      r1.WEB_IOS = r4;
      r4 = "web Android";
      r1.WEB_ANDROID = r4;
      r4 = "web";
      r1.WEB = r4;
      r4 = "unknown";
      r1.UNKNOWN = r4;
      r3.Platform = r1;
      r2[3] = r1;
      return r0;
    }, env);
  }

  // F6952 · createJSReanimatedModule
  function make6952(env) {
    return H.capture(function createJSReanimatedModule() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r2 = r2[2];
      r3 = void 0;
      if (!(typeof r2 === "function")) {
        r6 = "Trying to call a non-function";
        r3 = H.invalid(r6);
      }
      r2 = r2.prototype;
      r2 = H.objectOf(r2);
      r3 = H.scope(env);
      r3[0] = r2;
      r0 = 0;
      H.own(r2, "nextSensorId", r0);
      r4 = globalThis;
      r4 = H.globalValue("Map");
      r5 = void 0;
      r7 = r5;
      r4 = Reflect.construct(r4, []);
      r4 = H.isObject(r4) ? r4 : r5;
      H.own(r2, "sensors", r4);
      r1 = void 0;
      H.own(r2, "platform", r1);
      r3 = make20820(r3);
      H.own(r2, "getSensorCallback", r3);
      return r2;
    }, env);
  }

  // F6953 · JSReanimated
  function make6953(env) {
    return H.capture(function JSReanimated() {
      "use strict";
      const get_target = new.target;
      const get_prototype = get_target.prototype;
      const value = H.objectOf(get_prototype);
      const scope = H.scope(env);
      scope[0] = value;
      H.own(value, "nextSensorId", 0);
      const global_Map = H.globalValue("Map");
      const value2 = Reflect.construct(global_Map, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      H.own(value, "sensors", value3);
      H.own(value, "platform", void 0);
      const fn_getSensorCallback = make20820(scope);
      H.own(value, "getSensorCallback", fn_getSensorCallback);
      return value;
    }, env);
  }

  // F6954 · registerEventHandler
  function make6954(env) {
    return H.capture(function registerEventHandler(arg1, arg2, arg3) {
      "use strict";
      const global_Error = H.globalValue("Error");
      const value = Reflect.construct(global_Error, ["[Reanimated] registerEventHandler is not available in JSReanimated."]);
      const value2 = H.isObject(value) ? value : void 0;
      throw value2;
    }, env);
  }

  // F6955 · unregisterEventHandler
  function make6955(env) {
    return H.capture(function unregisterEventHandler(arg1) {
      "use strict";
      const global_Error = H.globalValue("Error");
      const value = Reflect.construct(global_Error, ["[Reanimated] unregisterEventHandler is not available in JSReanimated."]);
      const value2 = H.isObject(value) ? value : void 0;
      throw value2;
    }, env);
  }

  // F6956 · configureLayoutAnimationBatch
  function make6956(env) {
    return H.capture(function configureLayoutAnimationBatch() {
      "use strict";
      return void 0;
    }, env);
  }

  // F6957 · setShouldAnimateExitingForTag
  function make6957(env) {
    return H.capture(function setShouldAnimateExitingForTag() {
      "use strict";
      return void 0;
    }, env);
  }

  // F6958 · isSensorAvailable
  function make6958(env) {
    return H.capture(function isSensorAvailable(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[0];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r1 = r1.IS_WINDOW_AVAILABLE;
      if (r1) {
        r4 = this;
        r3 = arg1;
        r2 = r4.getSensorName;
        r3 = Reflect.apply(r2, r4, [r3]);
        r2 = globalThis;
        r2 = H.globalValue("window");
        r1 = r3 in r2;
      }
      return r1;
    }, env);
  }

  // F6959 · registerSensor
  function make6959(env) {
    return H.capture(function registerSensor(arg1, arg2, arg3, arg4) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r2 = env;
      r8 = r2[0];
      r6 = r2[1];
      r3 = r6[0];
      r1 = void 0;
      r3 = Reflect.apply(r8, r1, [r3]);
      r3 = r3.IS_WINDOW_AVAILABLE;
      if (!(r3)) {
        r0 = -1;
        return r0;
      }
      r4 = this;
      r3 = r4.platform;
      if (!(!(r3 === r1))) {
        r3 = r4.detectPlatform;
        r3 = Reflect.apply(r3, r4, []);
      }
      r7 = arg1;
      r3 = r4.isSensorAvailable;
      r3 = Reflect.apply(r3, r4, [r7]);
      if (!(r3)) {
        r3 = r6[0];
        r3 = Reflect.apply(r8, r1, [r3]);
        r5 = r3.logger;
        r3 = r5.warn;
        r6 = r6[0];
        r6 = Reflect.apply(r8, r1, [r6]);
        r6 = r6.IS_WEB;
        r9 = "";
        r8 = r9;
        if (r6) {
          r6 = globalThis;
          r6 = H.globalValue("location");
          r10 = r6.protocol;
          r6 = "https:";
          r8 = r9;
          if (!(r10 === r6)) {
            r8 = " Make sure you use secure origin with `npx expo start --web --https`.";
          }
        }
        r6 = r4.platform;
        r2 = r2[3];
        r2 = r2.WEB_IOS;
        if (!(!(r6 === r2))) {
          r9 = " For iOS web, you will also have to also grant permission in the browser: https://dev.to/li/how-to-requestpermission-for-devicemotion-and-deviceorientation-events-in-ios-13-46g2.";
        }
        r2 = globalThis;
        r2 = H.globalValue("HermesInternal");
        r6 = r2.concat;
        r2 = "Sensor is not available.";
        r2 = Reflect.apply(r6, r2, [r8, r9]);
        r2 = Reflect.apply(r3, r5, [r2]);
        r0 = -1;
        return r0;
      }
      r2 = r4.platform;
      if (!(!(r2 === r1))) {
        r2 = r4.detectPlatform;
        r2 = Reflect.apply(r2, r4, []);
      }
      r5 = arg2;
      r3 = arg4;
      r2 = r4.initializeSensor;
      r6 = Reflect.apply(r2, r4, [r7, r5]);
      r5 = r6.addEventListener;
      r2 = r4.getSensorCallback;
      r3 = Reflect.apply(r2, r4, [r6, r7, r3]);
      r2 = "reading";
      r2 = Reflect.apply(r5, r6, [r2, r3]);
      r2 = r6.start;
      r2 = Reflect.apply(r2, r6, []);
      r5 = r4.sensors;
      r3 = r5.set;
      r2 = r4.nextSensorId;
      r2 = Reflect.apply(r3, r5, [r2, r6]);
      r2 = r4.nextSensorId;
      r2 = H.numeric(r2);
      r3 = H.inc(r2);
      r4.nextSensorId = r3;
      return r2;
    }, env);
  }

  // F6960 · unregisterSensor
  function make6960(env) {
    return H.capture(function unregisterSensor(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = this;
      r3 = arg1;
      r4 = r1.sensors;
      r2 = r4.get;
      r4 = Reflect.apply(r2, r4, [r3]);
      r0 = void 0;
      if (!(r4 === r0)) {
        r2 = r4.stop;
        r2 = Reflect.apply(r2, r4, []);
        r2 = r1.sensors;
        r1 = r2.delete;
        r1 = Reflect.apply(r1, r2, [r3]);
      }
      return r0;
    }, env);
  }

  // F6961 · subscribeForKeyboardEvents
  function make6961(env) {
    return H.capture(function subscribeForKeyboardEvents(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r5 = r2[0];
            r4 = r2[1];
            r2 = r4[0];
            r1 = void 0;
            r2 = Reflect.apply(r5, r1, [r2]);
            r3 = r2.IS_WEB;
            r2 = r4[0];
            r2 = Reflect.apply(r5, r1, [r2]);
            if (r3) { block = 96; continue; }
            r3 = r2.IS_JEST;
            r4 = r4[0];
            r4 = Reflect.apply(r5, r1, [r4]);
            r5 = r4.logger;
            r4 = r5.warn;
            if (r3) { block = 83; continue; }
            r3 = "useAnimatedKeyboard is not available on this configuration.";
            r3 = Reflect.apply(r4, r5, [r3]);
            block = 119; continue;
          case 83:
            r3 = "useAnimatedKeyboard is not available when using Jest.";
            r3 = Reflect.apply(r4, r5, [r3]);
            block = 119; continue;
          case 96:
            r4 = r2.logger;
            r3 = r4.warn;
            r2 = "useAnimatedKeyboard is not available on web yet.";
            r2 = Reflect.apply(r3, r4, [r2]);
          case 119:
            r0 = -1;
            return r0;
        }
      }
    }, env);
  }

  // F6962 · unsubscribeFromKeyboardEvents
  function make6962(env) {
    return H.capture(function unsubscribeFromKeyboardEvents(arg1) {
      "use strict";
      return void 0;
    }, env);
  }

  // F6963 · initializeSensor
  function make6963(env) {
    return H.capture(function initializeSensor(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = arg2;
      r0 = 0;
      if (!(r2 <= r0)) {
        r4 = {frequency: null};
        r0 = 1000;
        r0 = r0 / r2;
        r4.frequency = r0;
      } else {
        r4 = {referenceFrame: "device"};
      }
      r2 = env;
      r3 = arg1;
      r5 = r2[0];
      r2 = r2[1];
      r6 = r2[1];
      r1 = void 0;
      r6 = Reflect.apply(r5, r1, [r6]);
      r6 = r6.SensorType;
      r6 = r6.ACCELEROMETER;
      if (!(r6 === r3)) {
        r6 = r2[1];
        r6 = Reflect.apply(r5, r1, [r6]);
        r6 = r6.SensorType;
        r6 = r6.GYROSCOPE;
        if (!(r6 === r3)) {
          r6 = r2[1];
          r6 = Reflect.apply(r5, r1, [r6]);
          r6 = r6.SensorType;
          r6 = r6.GRAVITY;
          if (!(r6 === r3)) {
            r6 = r2[1];
            r6 = Reflect.apply(r5, r1, [r6]);
            r6 = r6.SensorType;
            r6 = r6.MAGNETIC_FIELD;
            if (!(r6 === r3)) {
              r2 = r2[1];
              r2 = Reflect.apply(r5, r1, [r2]);
              r2 = r2.SensorType;
              r2 = r2.ROTATION;
              if (!(r2 === r3)) {
                return r1;
              }
              r2 = globalThis;
              r2 = H.globalValue("window");
              r2 = r2.AbsoluteOrientationSensor;
              r3 = void 0;
              r8 = r3;
              r7 = r4;
              r2 = Reflect.construct(r2, [r7]);
              r2 = H.isObject(r2) ? r2 : r3;
              return r2;
            }
            r2 = globalThis;
            r2 = H.globalValue("window");
            r2 = r2.Magnetometer;
            r3 = void 0;
            r8 = r3;
            r7 = r4;
            r2 = Reflect.construct(r2, [r7]);
            r2 = H.isObject(r2) ? r2 : r3;
            return r2;
          }
          r2 = globalThis;
          r2 = H.globalValue("window");
          r2 = r2.GravitySensor;
          r3 = void 0;
          r8 = r3;
          r7 = r4;
          r2 = Reflect.construct(r2, [r7]);
          r2 = H.isObject(r2) ? r2 : r3;
          return r2;
        }
        r2 = globalThis;
        r2 = H.globalValue("window");
        r2 = r2.Gyroscope;
        r3 = void 0;
        r8 = r3;
        r7 = r4;
        r2 = Reflect.construct(r2, [r7]);
        r2 = H.isObject(r2) ? r2 : r3;
        return r2;
      }
      r2 = globalThis;
      r2 = H.globalValue("window");
      r2 = r2.Accelerometer;
      r3 = void 0;
      r8 = r3;
      r7 = r4;
      r2 = Reflect.construct(r2, [r7]);
      r2 = H.isObject(r2) ? r2 : r3;
      return r2;
    }, env);
  }

  // F6964 · getSensorName
  function make6964(env) {
    return H.capture(function getSensorName(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = arg1;
      r3 = r1[0];
      r1 = r1[1];
      r4 = r1[1];
      r0 = void 0;
      r4 = Reflect.apply(r3, r0, [r4]);
      r4 = r4.SensorType;
      r4 = r4.ACCELEROMETER;
      if (!(r4 === r2)) {
        r4 = r1[1];
        r4 = Reflect.apply(r3, r0, [r4]);
        r4 = r4.SensorType;
        r4 = r4.GRAVITY;
        if (!(r4 === r2)) {
          r4 = r1[1];
          r4 = Reflect.apply(r3, r0, [r4]);
          r4 = r4.SensorType;
          r4 = r4.GYROSCOPE;
          if (!(r4 === r2)) {
            r4 = r1[1];
            r4 = Reflect.apply(r3, r0, [r4]);
            r4 = r4.SensorType;
            r4 = r4.MAGNETIC_FIELD;
            if (!(r4 === r2)) {
              r1 = r1[1];
              r1 = Reflect.apply(r3, r0, [r1]);
              r1 = r1.SensorType;
              r1 = r1.ROTATION;
              if (!(r1 === r2)) {
                return r0;
              }
              r1 = "AbsoluteOrientationSensor";
              return r1;
            }
            r1 = "Magnetometer";
            return r1;
          }
          r1 = "Gyroscope";
          return r1;
        }
        r1 = "GravitySensor";
        return r1;
      }
      r1 = "Accelerometer";
      return r1;
    }, env);
  }

  // F6965 · detectPlatform
  function make6965(env) {
    return H.capture(function detectPlatform() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = globalThis;
            r2 = H.globalValue("navigator");
            r5 = r2.userAgent;
            if (r5) { block = 29; continue; }
            r2 = H.globalValue("navigator");
            r5 = r2.vendor;
          case 29:
            if (r5) { block = 46; continue; }
            r1 = H.globalValue("window");
            r5 = r1.opera;
          case 46:
            r2 = this;
            r1 = env;
            r0 = void 0;
            if (r5 === r0) { block = 162; continue; }
            r4 = new RegExp("iPad|iPhone|iPod", "");
            r3 = r4.test;
            r3 = Reflect.apply(r3, r4, [r5]);
            if (r3) { block = 144; continue; }
            r4 = new RegExp("android", "i");
            r3 = r4.test;
            r4 = Reflect.apply(r3, r4, [r5]);
            r3 = r1[3];
            if (r4) { block = 130; continue; }
            r4 = r3.WEB;
            r2.platform = r4;
            block = 178; continue;
          case 130:
            r3 = r3.WEB_ANDROID;
            r2.platform = r3;
            block = 178; continue;
          case 144:
            r3 = r1[3];
            r3 = r3.WEB_IOS;
            r2.platform = r3;
            block = 178; continue;
          case 162:
            r1 = r1[3];
            r1 = r1.UNKNOWN;
            r2.platform = r1;
          case 178:
            return r0;
        }
      }
    }, env);
  }

  // F6966 · getViewProp
  function make6966(env) {
    return H.capture(function getViewProp(arg1, arg2, arg3, arg4) {
      "use strict";
      const global_Error = H.globalValue("Error");
      const value = Reflect.construct(global_Error, ["[Reanimated] getViewProp is not available in JSReanimated."]);
      const value2 = H.isObject(value) ? value : void 0;
      throw value2;
    }, env);
  }

  // F6967 · getStaticFeatureFlag
  function make6967(env) {
    return H.capture(function getStaticFeatureFlag(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[0];
      r1 = r1[1];
      r2 = r1[0];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r2 = r2.IS_JEST;
      if (!(r2)) {
        r2 = arg1;
        r1 = r1[2];
        r1 = Reflect.apply(r3, r0, [r1]);
        r1 = r1.DefaultStaticFeatureFlags;
        r1 = r1[r2];
        r0 = null;
        if (!(!(r1 == r0))) {
          r1 = false;
        }
        return r1;
      }
      r0 = false;
      return r0;
    }, env);
  }

  // F6968 · setDynamicFeatureFlag
  function make6968(env) {
    return H.capture(function setDynamicFeatureFlag() {
      "use strict";
      return void 0;
    }, env);
  }

  // F6969 · setViewStyle
  function make6969(env) {
    return H.capture(function setViewStyle(arg1, arg2) {
      "use strict";
      const global_Error = H.globalValue("Error");
      const value = Reflect.construct(global_Error, ["[Reanimated] setViewStyle is not available in JSReanimated."]);
      const value2 = H.isObject(value) ? value : void 0;
      throw value2;
    }, env);
  }

  // F6970 · setCSSEventHandler
  function make6970(env) {
    return H.capture(function setCSSEventHandler(arg1) {
      "use strict";
      const global_Error = H.globalValue("Error");
      const value = Reflect.construct(global_Error, ["[Reanimated] `setCSSEventHandler` is not available in JSReanimated."]);
      const value2 = H.isObject(value) ? value : void 0;
      throw value2;
    }, env);
  }

  // F6971 · createDetachedShadowNodeWrapper
  function make6971(env) {
    return H.capture(function createDetachedShadowNodeWrapper(arg1) {
      "use strict";
      return arg1;
    }, env);
  }

  // F6972 · markNodeAsRemovable
  function make6972(env) {
    return H.capture(function markNodeAsRemovable(arg1) {
      "use strict";
      const global_Error = H.globalValue("Error");
      const value = Reflect.construct(global_Error, ["[Reanimated] markNodeAsRemovable is not available in JSReanimated."]);
      const value2 = H.isObject(value) ? value : void 0;
      throw value2;
    }, env);
  }

  // F6973 · unmarkNodeAsRemovable
  function make6973(env) {
    return H.capture(function unmarkNodeAsRemovable(arg1) {
      "use strict";
      const global_Error = H.globalValue("Error");
      const value = Reflect.construct(global_Error, ["[Reanimated] unmarkNodeAsRemovable is not available in JSReanimated."]);
      const value2 = H.isObject(value) ? value : void 0;
      throw value2;
    }, env);
  }

  // F6974 · registerCSSKeyframes
  function make6974(env) {
    return H.capture(function registerCSSKeyframes(arg1, arg2, arg3) {
      "use strict";
      const global_Error = H.globalValue("Error");
      const value = Reflect.construct(global_Error, ["[Reanimated] `registerCSSKeyframes` is not available in JSReanimated."]);
      const value2 = H.isObject(value) ? value : void 0;
      throw value2;
    }, env);
  }

  // F6975 · unregisterCSSKeyframes
  function make6975(env) {
    return H.capture(function unregisterCSSKeyframes(arg1, arg2) {
      "use strict";
      const global_Error = H.globalValue("Error");
      const value = Reflect.construct(global_Error, ["[Reanimated] `unregisterCSSKeyframes` is not available in JSReanimated."]);
      const value2 = H.isObject(value) ? value : void 0;
      throw value2;
    }, env);
  }

  // F6976 · applyCSSAnimations
  function make6976(env) {
    return H.capture(function applyCSSAnimations(arg1, arg2, arg3) {
      "use strict";
      const global_Error = H.globalValue("Error");
      const value = Reflect.construct(global_Error, ["[Reanimated] `applyCSSAnimations` is not available in JSReanimated."]);
      const value2 = H.isObject(value) ? value : void 0;
      throw value2;
    }, env);
  }

  // F6977 · unregisterCSSAnimations
  function make6977(env) {
    return H.capture(function unregisterCSSAnimations(arg1) {
      "use strict";
      const global_Error = H.globalValue("Error");
      const value = Reflect.construct(global_Error, ["[Reanimated] `unregisterCSSAnimations` is not available in JSReanimated."]);
      const value2 = H.isObject(value) ? value : void 0;
      throw value2;
    }, env);
  }

  // F6978 · runCSSTransition
  function make6978(env) {
    return H.capture(function runCSSTransition(arg1, arg2, arg3) {
      "use strict";
      const global_Error = H.globalValue("Error");
      const value = Reflect.construct(global_Error, ["[Reanimated] `runCSSTransition` is not available in JSReanimated."]);
      const value2 = H.isObject(value) ? value : void 0;
      throw value2;
    }, env);
  }

  // F6979 · unregisterCSSTransition
  function make6979(env) {
    return H.capture(function unregisterCSSTransition(arg1) {
      "use strict";
      const global_Error = H.globalValue("Error");
      const value = Reflect.construct(global_Error, ["[Reanimated] `unregisterCSSTransition` is not available in JSReanimated."]);
      const value2 = H.isObject(value) ? value : void 0;
      throw value2;
    }, env);
  }

  // F6980 · getSettledUpdates
  function make6980(env) {
    return H.capture(function getSettledUpdates() {
      "use strict";
      const global_Error = H.globalValue("Error");
      const value = Reflect.construct(global_Error, ["[Reanimated] `getSettledUpdates` is not available in JSReanimated."]);
      const value2 = H.isObject(value) ? value : void 0;
      throw value2;
    }, env);
  }

  // F6981 · hasPendingSettledUpdates
  function make6981(env) {
    return H.capture(function hasPendingSettledUpdates() {
      "use strict";
      const global_Error = H.globalValue("Error");
      const value = Reflect.construct(global_Error, ["[Reanimated] `hasPendingSettledUpdates` is not available in JSReanimated."]);
      const value2 = H.isObject(value) ? value : void 0;
      throw value2;
    }, env);
  }

  // F6982 · registerPseudoStyles
  function make6982(env) {
    return H.capture(function registerPseudoStyles() {
      "use strict";
      const global_Error = H.globalValue("Error");
      const value = Reflect.construct(global_Error, ["[Reanimated] `registerPseudoStyles` is not available in JSReanimated."]);
      const value2 = H.isObject(value) ? value : void 0;
      throw value2;
    }, env);
  }

  // F6983 · unregisterPseudoStyles
  function make6983(env) {
    return H.capture(function unregisterPseudoStyles() {
      "use strict";
      const global_Error = H.globalValue("Error");
      const value = Reflect.construct(global_Error, ["[Reanimated] `unregisterPseudoStyles` is not available in JSReanimated."]);
      const value2 = H.isObject(value) ? value : void 0;
      throw value2;
    }, env);
  }

  // F20820 · getSensorCallback
  function make20820(env) {
    return H.capture(function getSensorCallback(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = H.scope(env);
      r2 = arg1;
      r1[0] = r2;
      r3 = arg2;
      r2 = arg3;
      r1[1] = r2;
      r2 = env.p;
      r4 = r2[0];
      r2 = r2[1];
      r5 = r2[1];
      r0 = void 0;
      r5 = Reflect.apply(r4, r0, [r5]);
      r5 = r5.SensorType;
      r5 = r5.ACCELEROMETER;
      if (!(r5 === r3)) {
        r5 = r2[1];
        r5 = Reflect.apply(r4, r0, [r5]);
        r5 = r5.SensorType;
        r5 = r5.GRAVITY;
        if (!(r5 === r3)) {
          r5 = r2[1];
          r5 = Reflect.apply(r4, r0, [r5]);
          r5 = r5.SensorType;
          r5 = r5.GYROSCOPE;
          if (!(r5 === r3)) {
            r5 = r2[1];
            r5 = Reflect.apply(r4, r0, [r5]);
            r5 = r5.SensorType;
            r5 = r5.MAGNETIC_FIELD;
            if (!(r5 === r3)) {
              r2 = r2[1];
              r2 = Reflect.apply(r4, r0, [r2]);
              r2 = r2.SensorType;
              r2 = r2.ROTATION;
              if (!(r2 === r3)) {
                return r0;
              }
              r2 = make30988(r1);
              return r2;
            }
          }
          r2 = make30987(r1);
          return r2;
        }
      }
      r1 = make30986(r1);
      return r1;
    }, env);
  }

  // F30986
  function make30986(env) {
    return H.capture(function fn30986() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      r3 = env;
      r5 = r3[0];
      r4 = r5.x;
      r9 = r5.y;
      r8 = r5.z;
      r5 = env.p;
      r5 = r5[0];
      r11 = r5.platform;
      r5 = env.p.p;
      r5 = r5[3];
      r10 = r5.WEB_ANDROID;
      r5 = r8;
      r6 = r9;
      r7 = r4;
      if (!(!(r11 === r10))) {
        r10 = -r4;
        r4 = [];
        r4[0] = r10;
        r9 = -r9;
        r4[1] = r9;
        r8 = -r8;
        r4[2] = r8;
        r11 = r4;
        r10 = H.begin(r11);
        r4 = r11;
        step = H.next(r10); if (step) { r8 = step.value; } else { r10 = r8 = void 0; };
        r4 = r10;
        r1 = void 0;
        r0 = r4 === r1;
        r4 = void 0;
        if (!(r0)) {
          r4 = r8;
        }
        r8 = void 0;
        if (!(r0)) {
          r9 = r11;
          step = H.next(r10); if (step) { r9 = step.value; } else { r10 = r9 = void 0; };
          r12 = r10;
          r2 = r12 === r1;
          r8 = void 0;
          r0 = r2;
          if (!(r2)) {
            r8 = r9;
            r0 = r2;
          }
        }
        r9 = void 0;
        if (!(r0)) {
          step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
          r12 = r10;
          r2 = r12 === r1;
          r9 = void 0;
          r0 = r2;
          if (!(r2)) {
            r9 = r11;
            r0 = r2;
          }
        }
        r5 = r9;
        r6 = r8;
        r7 = r4;
        if (!(r0)) {
          H.close(r10, false);
          r5 = r9;
          r6 = r8;
          r7 = r4;
        }
      }
      r4 = r3[1];
      r3 = {x: null, y: null, z: null, interfaceOrientation: 0};
      r3.x = r7;
      r3.y = r6;
      r3.z = r5;
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      return r0;
    }, env);
  }

  // F30987
  function make30987(env) {
    return H.capture(function fn30987() {
      "use strict";
      const value = env[0];
      const get_x = value.x;
      const get_y = value.y;
      const get_z = value.z;
      const value2 = env[1];
      const value3 = {x: null, y: null, z: null, interfaceOrientation: 0};
      value3.x = get_x;
      value3.y = get_y;
      value3.z = get_z;
      value2(value3);
      return void 0;
    }, env);
  }

  // F30988
  function make30988(env) {
    return H.capture(function fn30988() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step, caught;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r0 = env;
            r1 = r0[0];
            r3 = r1.quaternion;
            r5 = r3;
            r2 = H.begin(r5);
            r3 = r5;
            step = H.next(r2); if (step) { r6 = step.value; } else { r2 = r6 = void 0; };
            r4 = r2;
            r3 = void 0;
            r4 = r4 === r3;
            r11 = void 0;
            if (r4) { block = 43; continue; }
            r11 = r6;
          case 43:
            r10 = void 0;
            if (r4) { block = 73; continue; }
            step = H.next(r2); if (step) { r6 = step.value; } else { r2 = r6 = void 0; };
            r5 = r2;
            r5 = r5 === r3;
            r10 = void 0;
            r4 = r5;
            if (r5) { block = 73; continue; }
            r10 = r6;
            r4 = r5;
          case 73:
            if (r4) { block = 79; continue; }
            H.close(r2, false);
          case 79:
            r2 = r1.quaternion;
            r7 = r2;
            r1 = H.begin(r7);
            r2 = r7;
            step = H.next(r1); if (step) { r2 = step.value; } else { r1 = r2 = void 0; };
            r2 = r1;
            r2 = r2 === r3;
            r4 = r2;
            if (r2) { block = 125; continue; }
            r5 = r7;
            step = H.next(r1); if (step) { r5 = step.value; } else { r1 = r5 = void 0; };
            r5 = r1;
            r4 = r5 === r3;
          case 125:
            r5 = void 0;
            if (r4) { block = 158; continue; }
            r6 = r7;
            step = H.next(r1); if (step) { r8 = step.value; } else { r1 = r8 = void 0; };
            r6 = r1;
            r6 = r6 === r3;
            r5 = void 0;
            r4 = r6;
            if (r6) { block = 158; continue; }
            r5 = r8;
            r4 = r6;
          case 158:
            r6 = void 0;
            if (r4) { block = 188; continue; }
            step = H.next(r1); if (step) { r8 = step.value; } else { r1 = r8 = void 0; };
            r7 = r1;
            r7 = r7 === r3;
            r6 = void 0;
            r4 = r7;
            if (r7) { block = 188; continue; }
            r6 = r8;
            r4 = r7;
          case 188:
            if (r4) { block = 197; continue; }
            r4 = r1;
            H.close(r4, false);
          case 197:
            r4 = env.p;
            r4 = r4[0];
            r7 = r4.platform;
            r4 = env.p.p;
            r4 = r4[3];
            r4 = r4.WEB_ANDROID;
            r8 = r6;
            r9 = r5;
            if (!(r7 === r4)) { block = 324; continue; }
            r4 = [];
            r4[0] = r6;
            r5 = -r5;
            r4[1] = r5;
            r12 = r4;
            r6 = H.begin(r12);
            r4 = r12;
            step = H.next(r6); if (step) { r5 = step.value; } else { r6 = r5 = void 0; };
            r4 = r6;
            r7 = r4 === r3;
            r4 = void 0;
            if (r7) { block = 276; continue; }
            r4 = r5;
          case 276:
            r5 = void 0;
            if (r7) { block = 306; continue; }
            step = H.next(r6); if (step) { r13 = step.value; } else { r6 = r13 = void 0; };
            r12 = r6;
            r12 = r12 === r3;
            r5 = void 0;
            r7 = r12;
            if (r12) { block = 306; continue; }
            r5 = r13;
            r7 = r12;
          case 306:
            r8 = r5;
            r9 = r4;
            if (r7) { block = 324; continue; }
            H.close(r6, false);
            r8 = r5;
            r9 = r4;
          case 324:
            r4 = globalThis;
            r13 = H.globalValue("Math");
            r12 = r13.atan2;
            r6 = r9 * r8;
            r5 = r11 * r10;
            r6 = r6 + r5;
            r5 = 2;
            r7 = r5 * r6;
            r14 = r11 * r11;
            r6 = r10 * r10;
            r14 = r14 - r6;
            r6 = r9 * r9;
            r14 = r14 - r6;
            r6 = r8 * r8;
            r6 = r14 + r6;
            r6 = Reflect.apply(r12, r13, [r7, r6]);
            r7 = -r6;
            r13 = H.globalValue("Math");
            r12 = r13.sin;
            r14 = r10 * r8;
            r6 = r11 * r9;
            r14 = r14 - r6;
            r6 = -2;
            r6 = r6 * r14;
            r6 = Reflect.apply(r12, r13, [r6]);
            r13 = H.globalValue("Math");
            r12 = r13.atan2;
            r14 = r10 * r9;
            r4 = r11 * r8;
            r4 = r14 + r4;
            r5 = r5 * r4;
            r14 = r11 * r11;
            r4 = r10 * r10;
            r14 = r14 + r4;
            r4 = r9 * r9;
            r14 = r14 - r4;
            r4 = r8 * r8;
            r4 = r14 - r4;
            r4 = Reflect.apply(r12, r13, [r5, r4]);
            r5 = -r4;
            r4 = r0[1];
            r0 = {qw: null, qx: null, qy: null, qz: null, yaw: null, pitch: null, roll: null, interfaceOrientation: 0};
            r0.qw = r11;
            r0.qx = r10;
            r0.qy = r9;
            r0.qz = r8;
            r0.yaw = r7;
            r0.pitch = r6;
            r0.roll = r5;
            r0 = Reflect.apply(r4, r3, [r0]);
            return r3;
            r0 = caught;
            block = 555; continue;
            r0 = caught;
            r2 = void 0;
          case 555:
            if (r2) { block = 561; continue; }
            H.close(r1, true);
          case 561:
            throw r0;
        }
      }
    }, env);
  }

  return make791(void 0);
};
