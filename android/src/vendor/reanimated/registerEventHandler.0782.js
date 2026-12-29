// Metro 782 · registerEventHandler
module.exports = function(H) {
  // F783
  function make783(env) {
    return H.capture(function module782(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      const global_Object2 = H.globalValue("Object");
      const get_defineProperty2 = global_Object2.defineProperty;
      const value2 = {enumerable: true, get: null};
      value2.get = make6910(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "configureLayoutAnimationBatch", value2]);
      const global_Object3 = H.globalValue("Object");
      const get_defineProperty3 = global_Object3.defineProperty;
      const value3 = {enumerable: true, get: null};
      value3.get = make6911(scope);
      Reflect.apply(get_defineProperty3, global_Object3, [exports, "enableLayoutAnimations", value3]);
      const global_Object4 = H.globalValue("Object");
      const get_defineProperty4 = global_Object4.defineProperty;
      const value4 = {enumerable: true, get: null};
      value4.get = make6912(scope);
      Reflect.apply(get_defineProperty4, global_Object4, [exports, "getViewProp", value4]);
      const global_Object5 = H.globalValue("Object");
      const get_defineProperty5 = global_Object5.defineProperty;
      const value5 = {enumerable: true, get: null};
      value5.get = make6913(scope);
      Reflect.apply(get_defineProperty5, global_Object5, [exports, "initializeSensor", value5]);
      const global_Object6 = H.globalValue("Object");
      const get_defineProperty6 = global_Object6.defineProperty;
      const value6 = {enumerable: true, get: null};
      value6.get = make6914(scope);
      Reflect.apply(get_defineProperty6, global_Object6, [exports, "isConfigured", value6]);
      const global_Object7 = H.globalValue("Object");
      const get_defineProperty7 = global_Object7.defineProperty;
      const value7 = {enumerable: true, get: null};
      value7.get = make6915(scope);
      Reflect.apply(get_defineProperty7, global_Object7, [exports, "isReanimated3", value7]);
      const global_Object8 = H.globalValue("Object");
      const get_defineProperty8 = global_Object8.defineProperty;
      const value8 = {enumerable: true, get: null};
      value8.get = make6916(scope);
      Reflect.apply(get_defineProperty8, global_Object8, [exports, "isSensorAvailable", value8]);
      const global_Object9 = H.globalValue("Object");
      const get_defineProperty9 = global_Object9.defineProperty;
      const value9 = {enumerable: true, get: null};
      value9.get = make6917(scope);
      Reflect.apply(get_defineProperty9, global_Object9, [exports, "makeMutable", value9]);
      exports.registerEventHandler = make6907(scope);
      exports.registerSensor = make6909(scope);
      const global_Object10 = H.globalValue("Object");
      const get_defineProperty10 = global_Object10.defineProperty;
      const value10 = {enumerable: true, get: null};
      value10.get = make6918(scope);
      Reflect.apply(get_defineProperty10, global_Object10, [exports, "setShouldAnimateExitingForTag", value10]);
      const global_Object11 = H.globalValue("Object");
      const get_defineProperty11 = global_Object11.defineProperty;
      const value11 = {enumerable: true, get: null};
      value11.get = make6919(scope);
      Reflect.apply(get_defineProperty11, global_Object11, [exports, "startMapper", value11]);
      const global_Object12 = H.globalValue("Object");
      const get_defineProperty12 = global_Object12.defineProperty;
      const value12 = {enumerable: true, get: null};
      value12.get = make6920(scope);
      Reflect.apply(get_defineProperty12, global_Object12, [exports, "stopMapper", value12]);
      exports.subscribeForKeyboardEvents = make6908(scope);
      const global_Object13 = H.globalValue("Object");
      const get_defineProperty13 = global_Object13.defineProperty;
      const value13 = {enumerable: true, get: null};
      value13.get = make6921(scope);
      Reflect.apply(get_defineProperty13, global_Object13, [exports, "unregisterEventHandler", value13]);
      const global_Object14 = H.globalValue("Object");
      const get_defineProperty14 = global_Object14.defineProperty;
      const value14 = {enumerable: true, get: null};
      value14.get = make6922(scope);
      Reflect.apply(get_defineProperty14, global_Object14, [exports, "unregisterSensor", value14]);
      const global_Object15 = H.globalValue("Object");
      const get_defineProperty15 = global_Object15.defineProperty;
      const value15 = {enumerable: true, get: null};
      value15.get = make6923(scope);
      Reflect.apply(get_defineProperty15, global_Object15, [exports, "unsubscribeFromKeyboardEvents", value15]);
      return void 0;
    }, env);
  }

  // F6907 · registerEventHandler
  function make6907(env) {
    return H.capture(function registerEventHandler(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r6 = arguments[2];
      r1 = void 0;
      if (!(!(r6 === r1))) {
        r6 = -1;
      }
      r2 = env;
      r8 = arg1;
      r5 = arg2;
      r9 = r2[0];
      r2 = r2[1];
      r3 = r2[1];
      r3 = Reflect.apply(r9, r1, [r3]);
      r4 = r3.ReanimatedModule;
      r3 = r4.registerEventHandler;
      r7 = r2[2];
      r7 = Reflect.apply(r9, r1, [r7]);
      r7 = r7.createSerializable;
      r2 = r2[0];
      r2 = Reflect.apply(r9, r1, [r2]);
      r2 = r2.createEventHandlerWorklet;
      r2 = Reflect.apply(r2, r1, [r8]);
      r2 = Reflect.apply(r7, r1, [r2]);
      r2 = Reflect.apply(r3, r4, [r2, r5, r6]);
      return r2;
    }, env);
  }

  // F6908 · subscribeForKeyboardEvents
  function make6908(env) {
    return H.capture(function subscribeForKeyboardEvents(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r2 = env;
      r7 = arg2;
      r8 = r2[0];
      r2 = r2[1];
      r3 = r2[1];
      r0 = void 0;
      r3 = Reflect.apply(r8, r0, [r3]);
      r6 = r3.ReanimatedModule;
      r5 = r6.subscribeForKeyboardEvents;
      r3 = r2[2];
      r3 = Reflect.apply(r8, r0, [r3]);
      r4 = r3.createSerializable;
      r3 = r2[0];
      r3 = Reflect.apply(r8, r0, [r3]);
      r9 = r3.createKeyboardEventHandlerWorklet;
      r3 = arg1;
      r3 = Reflect.apply(r9, r0, [r3]);
      r4 = Reflect.apply(r4, r0, [r3]);
      r3 = r2[0];
      r3 = Reflect.apply(r8, r0, [r3]);
      r3 = r3.EDGE_TO_EDGE;
      if (!(r3)) {
        r9 = r7.isStatusBarTranslucentAndroid;
        r1 = null;
        if (!(!(r9 == r1))) {
          r9 = false;
        }
        r3 = r9;
      }
      r2 = r2[0];
      r2 = Reflect.apply(r8, r0, [r2]);
      r2 = r2.EDGE_TO_EDGE;
      if (!(r2)) {
        r7 = r7.isNavigationBarTranslucentAndroid;
        r0 = null;
        if (!(!(r7 == r0))) {
          r7 = false;
        }
        r2 = r7;
      }
      r2 = Reflect.apply(r5, r6, [r4, r3, r2]);
      return r2;
    }, env);
  }

  // F6909 · registerSensor
  function make6909(env) {
    return H.capture(function registerSensor(arg1, arg2, arg3) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_getSensorContainer = value4.getSensorContainer;
      const value5 = get_getSensorContainer();
      const get_registerSensor = value5.registerSensor;
      const value6 = value2[2];
      const value7 = value(value6);
      const get_createSerializable = value7.createSerializable;
      const value8 = get_createSerializable(arg3);
      return Reflect.apply(get_registerSensor, value5, [arg1, arg2, value8]);
    }, env);
  }

  // F6910 · get
  function make6910(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.configureLayoutAnimationBatch;
    }, env);
  }

  // F6911 · get
  function make6911(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.enableLayoutAnimations;
    }, env);
  }

  // F6912 · get
  function make6912(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.getViewProp;
    }, env);
  }

  // F6913 · get
  function make6913(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.initializeSensor;
    }, env);
  }

  // F6914 · get
  function make6914(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.isConfigured;
    }, env);
  }

  // F6915 · get
  function make6915(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.isReanimated3;
    }, env);
  }

  // F6916 · get
  function make6916(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.isSensorAvailable;
    }, env);
  }

  // F6917 · get
  function make6917(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.makeMutable;
    }, env);
  }

  // F6918 · get
  function make6918(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.setShouldAnimateExitingForTag;
    }, env);
  }

  // F6919 · get
  function make6919(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.startMapper;
    }, env);
  }

  // F6920 · get
  function make6920(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.stopMapper;
    }, env);
  }

  // F6921 · get
  function make6921(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.unregisterEventHandler;
    }, env);
  }

  // F6922 · get
  function make6922(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.unregisterSensor;
    }, env);
  }

  // F6923 · get
  function make6923(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.unsubscribeFromKeyboardEvents;
    }, env);
  }

  return make783(void 0);
};
