// Metro 783 · configureLayoutAnimationBatch
module.exports = function(H) {
  // F784
  function make784(env) {
    return H.capture(function module783(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.EDGE_TO_EDGE = void 0;
      exports.configureLayoutAnimationBatch = make6934(scope);
      exports.createEventHandlerWorklet = make6926(scope);
      exports.createKeyboardEventHandlerWorklet = make6928(scope);
      exports.enableLayoutAnimations = make6933(scope);
      exports.getSensorContainer = make6925(scope);
      exports.getViewProp = make6924(scope);
      exports.initializeSensor = make6931(scope);
      exports.isConfigured = void 0;
      exports.isReanimated3 = void 0;
      exports.isSensorAvailable = make6930(scope);
      const global_Object2 = H.globalValue("Object");
      const get_defineProperty2 = global_Object2.defineProperty;
      const value2 = {enumerable: true, get: null};
      value2.get = make6936(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "makeMutable", value2]);
      exports.setShouldAnimateExitingForTag = make6935(scope);
      const global_Object3 = H.globalValue("Object");
      const get_defineProperty3 = global_Object3.defineProperty;
      const value3 = {enumerable: true, get: null};
      value3.get = make6937(scope);
      Reflect.apply(get_defineProperty3, global_Object3, [exports, "startMapper", value3]);
      const global_Object4 = H.globalValue("Object");
      const get_defineProperty4 = global_Object4.defineProperty;
      const value4 = {enumerable: true, get: null};
      value4.get = make6938(scope);
      Reflect.apply(get_defineProperty4, global_Object4, [exports, "stopMapper", value4]);
      exports.unregisterEventHandler = make6927(scope);
      exports.unregisterSensor = make6932(scope);
      exports.unsubscribeFromKeyboardEvents = make6929(scope);
      const value5 = dependencies[2];
      const imported = metroRequire(value5);
      const get_isEdgeToEdge = imported.isEdgeToEdge;
      const value6 = get_isEdgeToEdge();
      exports.EDGE_TO_EDGE = value6;
      const fn_isReanimated3 = make6939(scope);
      exports.isReanimated3 = fn_isReanimated3;
      exports.isConfigured = fn_isReanimated3;
      const value7 = {code: "(function handleEvent_Pnpm_coreCommonTs1(_eventTimestamp,event){let[eventHandler]=this.__closure;var _globalThis$__mapperR;eventHandler(event);(_globalThis$__mapperR=globalThis.__mapperRun)===null||_globalThis$__mapperR===void 0||_globalThis$__mapperR.call(globalThis);})"};
      scope[2] = value7;
      const value8 = {code: "(function handleEvent_Pnpm_coreCommonTs2(state,height){let[eventHandler]=this.__closure;var _globalThis$__mapperR;eventHandler(state,height);(_globalThis$__mapperR=globalThis.__mapperRun)===null||_globalThis$__mapperR===void 0||_globalThis$__mapperR.call(globalThis);})"};
      scope[3] = value8;
      return void 0;
    }, env);
  }

  // F6924 · getViewProp
  function make6924(env) {
    return H.capture(function getViewProp(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r0 = H.scope(env);
      r1 = arg1;
      r0[0] = r1;
      r1 = arg2;
      r0[1] = r1;
      r2 = arg3;
      r0[2] = r2;
      r1 = globalThis;
      if (!(r2)) {
        r4 = H.globalValue("Error");
        r3 = void 0;
        r5 = "[Reanimated] Function `getViewProp` requires a component to be passed as an argument on Fabric.";
        r6 = r3;
        r2 = Reflect.construct(r4, [r5]);
        r2 = H.isObject(r2) ? r2 : r3;
        throw r2;
      }
      r2 = H.globalValue("Promise");
      r1 = void 0;
      r5 = make20815(r0);
      r6 = r1;
      r0 = Reflect.construct(r2, [r5]);
      r0 = H.isObject(r0) ? r0 : r1;
      return r0;
    }, env);
  }

  // F6925 · getSensorContainer
  function make6925(env) {
    return H.capture(function getSensorContainer() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = globalThis;
      r2 = H.globalValue("globalThis");
      r2 = r2.__sensorContainer;
      if (!(r2)) {
        r2 = env;
        r3 = H.globalValue("globalThis");
        r4 = r2[0];
        r2 = r2[1];
        r2 = r2[5];
        r0 = void 0;
        r2 = Reflect.apply(r4, r0, [r2]);
        r2 = r2.SensorContainer;
        r4 = void 0;
        r6 = r4;
        r2 = Reflect.construct(r2, []);
        r2 = H.isObject(r2) ? r2 : r4;
        r3.__sensorContainer = r2;
      }
      r1 = H.globalValue("globalThis");
      r1 = r1.__sensorContainer;
      return r1;
    }, env);
  }

  // F6926 · createEventHandlerWorklet
  function make6926(env) {
    return H.capture(function createEventHandlerWorklet(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, step;
      r4 = env;
      r4 = r4[2];
      r5 = [];
      r5[0] = r4;
      r4 = arg1;
      r5[1] = r4;
      r4 = r5;
      r6 = H.begin(r4);
      r5 = r4;
      step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
      r5 = r6;
      r2 = void 0;
      r1 = r5 === r2;
      r5 = void 0;
      if (!(r1)) {
        r5 = r7;
      }
      r7 = void 0;
      if (!(r1)) {
        step = H.next(r6); if (step) { r4 = step.value; } else { r6 = r4 = void 0; };
        r8 = r6;
        r3 = r8 === r2;
        r7 = void 0;
        r1 = r3;
        if (!(r3)) {
          r7 = r4;
          r1 = r3;
        }
      }
      r4 = H.scope(null);
      r4[0] = r7;
      if (!(r1)) {
        H.close(r6, false);
      }
      r4 = make30973(r4);
      r6 = [];
      r6[0] = r7;
      r4.__closure = r6;
      r0 = 7803836017566.0;
      r4.__workletHash = r0;
      r4.__initData = r5;
      return r4;
    }, env);
  }

  // F6927 · unregisterEventHandler
  function make6927(env) {
    return H.capture(function unregisterEventHandler(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_ReanimatedModule = value4.ReanimatedModule;
      const get_unregisterEventHandler = get_ReanimatedModule.unregisterEventHandler;
      return Reflect.apply(get_unregisterEventHandler, get_ReanimatedModule, [arg1]);
    }, env);
  }

  // F6928 · createKeyboardEventHandlerWorklet
  function make6928(env) {
    return H.capture(function createKeyboardEventHandlerWorklet(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, step;
      r4 = env;
      r4 = r4[3];
      r5 = [];
      r5[0] = r4;
      r4 = arg1;
      r5[1] = r4;
      r4 = r5;
      r6 = H.begin(r4);
      r5 = r4;
      step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
      r5 = r6;
      r2 = void 0;
      r1 = r5 === r2;
      r5 = void 0;
      if (!(r1)) {
        r5 = r7;
      }
      r7 = void 0;
      if (!(r1)) {
        step = H.next(r6); if (step) { r4 = step.value; } else { r6 = r4 = void 0; };
        r8 = r6;
        r3 = r8 === r2;
        r7 = void 0;
        r1 = r3;
        if (!(r3)) {
          r7 = r4;
          r1 = r3;
        }
      }
      r4 = H.scope(null);
      r4[0] = r7;
      if (!(r1)) {
        H.close(r6, false);
      }
      r4 = make30974(r4);
      r6 = [];
      r6[0] = r7;
      r4.__closure = r6;
      r0 = 2085956922380.0;
      r4.__workletHash = r0;
      r4.__initData = r5;
      return r4;
    }, env);
  }

  // F6929 · unsubscribeFromKeyboardEvents
  function make6929(env) {
    return H.capture(function unsubscribeFromKeyboardEvents(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_ReanimatedModule = value4.ReanimatedModule;
      const get_unsubscribeFromKeyboardEvents = get_ReanimatedModule.unsubscribeFromKeyboardEvents;
      return Reflect.apply(get_unsubscribeFromKeyboardEvents, get_ReanimatedModule, [arg1]);
    }, env);
  }

  // F6930 · isSensorAvailable
  function make6930(env) {
    return H.capture(function isSensorAvailable(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = globalThis;
      r2 = H.globalValue("globalThis");
      r2 = r2.__sensorContainer;
      if (!(r2)) {
        r2 = env;
        r3 = H.globalValue("globalThis");
        r4 = r2[0];
        r2 = r2[1];
        r2 = r2[5];
        r0 = void 0;
        r2 = Reflect.apply(r4, r0, [r2]);
        r2 = r2.SensorContainer;
        r4 = void 0;
        r6 = r4;
        r2 = Reflect.construct(r2, []);
        r2 = H.isObject(r2) ? r2 : r4;
        r3.__sensorContainer = r2;
      }
      r3 = arg1;
      r1 = H.globalValue("globalThis");
      r2 = r1.__sensorContainer;
      r1 = r2.isSensorAvailable;
      r1 = Reflect.apply(r1, r2, [r3]);
      return r1;
    }, env);
  }

  // F6931 · initializeSensor
  function make6931(env) {
    return H.capture(function initializeSensor(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = globalThis;
      r2 = H.globalValue("globalThis");
      r2 = r2.__sensorContainer;
      if (!(r2)) {
        r2 = env;
        r3 = H.globalValue("globalThis");
        r4 = r2[0];
        r2 = r2[1];
        r2 = r2[5];
        r0 = void 0;
        r2 = Reflect.apply(r4, r0, [r2]);
        r2 = r2.SensorContainer;
        r4 = void 0;
        r7 = r4;
        r2 = Reflect.construct(r2, []);
        r2 = H.isObject(r2) ? r2 : r4;
        r3.__sensorContainer = r2;
      }
      r4 = arg1;
      r3 = arg2;
      r1 = H.globalValue("globalThis");
      r2 = r1.__sensorContainer;
      r1 = r2.initializeSensor;
      r1 = Reflect.apply(r1, r2, [r4, r3]);
      return r1;
    }, env);
  }

  // F6932 · unregisterSensor
  function make6932(env) {
    return H.capture(function unregisterSensor(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = globalThis;
      r2 = H.globalValue("globalThis");
      r2 = r2.__sensorContainer;
      if (!(r2)) {
        r2 = env;
        r3 = H.globalValue("globalThis");
        r4 = r2[0];
        r2 = r2[1];
        r2 = r2[5];
        r0 = void 0;
        r2 = Reflect.apply(r4, r0, [r2]);
        r2 = r2.SensorContainer;
        r4 = void 0;
        r6 = r4;
        r2 = Reflect.construct(r2, []);
        r2 = H.isObject(r2) ? r2 : r4;
        r3.__sensorContainer = r2;
      }
      r3 = arg1;
      r1 = H.globalValue("globalThis");
      r2 = r1.__sensorContainer;
      r1 = r2.unregisterSensor;
      r1 = Reflect.apply(r1, r2, [r3]);
      return r1;
    }, env);
  }

  // F6933 · enableLayoutAnimations
  function make6933(env) {
    return H.capture(function enableLayoutAnimations(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_logger = value4.logger;
      const get_warn = get_logger.warn;
      Reflect.apply(get_warn, get_logger, ["`enableLayoutAnimations` is deprecated and will be removed in the future."]);
      return void 0;
    }, env);
  }

  // F6934 · configureLayoutAnimationBatch
  function make6934(env) {
    return H.capture(function configureLayoutAnimationBatch(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_ReanimatedModule = value4.ReanimatedModule;
      const get_configureLayoutAnimationBatch = get_ReanimatedModule.configureLayoutAnimationBatch;
      Reflect.apply(get_configureLayoutAnimationBatch, get_ReanimatedModule, [arg1]);
      return void 0;
    }, env);
  }

  // F6935 · setShouldAnimateExitingForTag
  function make6935(env) {
    return H.capture(function setShouldAnimateExitingForTag(arg1, arg2) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_ReanimatedModule = value4.ReanimatedModule;
      const get_setShouldAnimateExitingForTag = get_ReanimatedModule.setShouldAnimateExitingForTag;
      Reflect.apply(get_setShouldAnimateExitingForTag, get_ReanimatedModule, [arg1, arg2]);
      return void 0;
    }, env);
  }

  // F6936 · get
  function make6936(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.makeMutable;
    }, env);
  }

  // F6937 · get
  function make6937(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.startMapper;
    }, env);
  }

  // F6938 · get
  function make6938(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.stopMapper;
    }, env);
  }

  // F6939 · isReanimated3
  function make6939(env) {
    return H.capture(function isReanimated3() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_logger = value4.logger;
      const get_warn = get_logger.warn;
      Reflect.apply(get_warn, get_logger, ["The `isReanimated3` function is deprecated. Please use the exported variable `reanimatedVersion` instead."]);
      return false;
    }, env);
  }

  // F20815
  function make20815(env) {
    return H.capture(function fn20815(arg1, arg2) {
      "use strict";
      const scope = H.scope(null);
      scope[0] = arg1;
      scope[1] = arg2;
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_ReanimatedModule = value4.ReanimatedModule;
      const get_getViewProp = get_ReanimatedModule.getViewProp;
      const value5 = env[0];
      const value6 = env[1];
      const value7 = env[2];
      const value8 = make30972(scope);
      return Reflect.apply(get_getViewProp, get_ReanimatedModule, [value5, value6, value7, value8]);
    }, env);
  }

  // F30972
  function make30972(env) {
    return H.capture(function fn30972(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r4 = arg1;
            if (!(typeof r4 === "string")) { block = 40; continue; }
            r5 = r4.slice;
            r0 = 6;
            r1 = 0;
            r6 = Reflect.apply(r5, r4, [r1, r0]);
            r5 = "error:";
            if (r6 === r5) { block = 53; continue; }
          case 40:
            r5 = r3[0];
            r2 = void 0;
            r5 = Reflect.apply(r5, r2, [r4]);
            block = 64; continue;
          case 53:
            r3 = r3[1];
            r2 = void 0;
            r3 = Reflect.apply(r3, r2, [r4]);
          case 64:
            r2 = void 0;
            return r2;
        }
      }
    }, env);
  }

  // F30973 · handleEvent
  function make30973(env) {
    return H.capture(function handleEvent(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r3 = r2[0];
      r0 = void 0;
      r2 = arg2;
      r2 = Reflect.apply(r3, r0, [r2]);
      r2 = globalThis;
      r3 = H.globalValue("globalThis");
      r2 = r3.__mapperRun;
      r1 = null;
      if (!(r2 == r1)) {
        r2 = Reflect.apply(r2, r3, []);
      }
      return r0;
    }, env);
  }

  // F30974 · handleEvent
  function make30974(env) {
    return H.capture(function handleEvent(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r4 = r2[0];
      r0 = void 0;
      r3 = arg2;
      r2 = arg1;
      r2 = Reflect.apply(r4, r0, [r2, r3]);
      r2 = globalThis;
      r3 = H.globalValue("globalThis");
      r2 = r3.__mapperRun;
      r1 = null;
      if (!(r2 == r1)) {
        r2 = Reflect.apply(r2, r3, []);
      }
      return r0;
    }, env);
  }

  return make784(void 0);
};
