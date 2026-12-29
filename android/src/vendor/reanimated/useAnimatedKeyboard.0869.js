// Metro 869 · useAnimatedKeyboard
module.exports = function(H) {
  // F870
  function make870(env) {
    return H.capture(function module869(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      value2.get = make7336(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "useAnimatedKeyboard", value2]);
      const global_Object3 = H.globalValue("Object");
      const get_defineProperty3 = global_Object3.defineProperty;
      const value3 = {enumerable: true, get: null};
      value3.get = make7337(scope);
      Reflect.apply(get_defineProperty3, global_Object3, [exports, "useAnimatedProps", value3]);
      const global_Object4 = H.globalValue("Object");
      const get_defineProperty4 = global_Object4.defineProperty;
      const value4 = {enumerable: true, get: null};
      value4.get = make7338(scope);
      Reflect.apply(get_defineProperty4, global_Object4, [exports, "useAnimatedReaction", value4]);
      const global_Object5 = H.globalValue("Object");
      const get_defineProperty5 = global_Object5.defineProperty;
      const value5 = {enumerable: true, get: null};
      value5.get = make7339(scope);
      Reflect.apply(get_defineProperty5, global_Object5, [exports, "useAnimatedRef", value5]);
      const global_Object6 = H.globalValue("Object");
      const get_defineProperty6 = global_Object6.defineProperty;
      const value6 = {enumerable: true, get: null};
      value6.get = make7340(scope);
      Reflect.apply(get_defineProperty6, global_Object6, [exports, "useAnimatedScrollHandler", value6]);
      const global_Object7 = H.globalValue("Object");
      const get_defineProperty7 = global_Object7.defineProperty;
      const value7 = {enumerable: true, get: null};
      value7.get = make7341(scope);
      Reflect.apply(get_defineProperty7, global_Object7, [exports, "useAnimatedSensor", value7]);
      const global_Object8 = H.globalValue("Object");
      const get_defineProperty8 = global_Object8.defineProperty;
      const value8 = {enumerable: true, get: null};
      value8.get = make7342(scope);
      Reflect.apply(get_defineProperty8, global_Object8, [exports, "useAnimatedStyle", value8]);
      const global_Object9 = H.globalValue("Object");
      const get_defineProperty9 = global_Object9.defineProperty;
      const value9 = {enumerable: true, get: null};
      value9.get = make7343(scope);
      Reflect.apply(get_defineProperty9, global_Object9, [exports, "useComposedEventHandler", value9]);
      const global_Object10 = H.globalValue("Object");
      const get_defineProperty10 = global_Object10.defineProperty;
      const value10 = {enumerable: true, get: null};
      value10.get = make7344(scope);
      Reflect.apply(get_defineProperty10, global_Object10, [exports, "useDerivedValue", value10]);
      const global_Object11 = H.globalValue("Object");
      const get_defineProperty11 = global_Object11.defineProperty;
      const value11 = {enumerable: true, get: null};
      value11.get = make7345(scope);
      Reflect.apply(get_defineProperty11, global_Object11, [exports, "useEvent", value11]);
      const global_Object12 = H.globalValue("Object");
      const get_defineProperty12 = global_Object12.defineProperty;
      const value12 = {enumerable: true, get: null};
      value12.get = make7346(scope);
      Reflect.apply(get_defineProperty12, global_Object12, [exports, "useFrameCallback", value12]);
      const global_Object13 = H.globalValue("Object");
      const get_defineProperty13 = global_Object13.defineProperty;
      const value13 = {enumerable: true, get: null};
      value13.get = make7347(scope);
      Reflect.apply(get_defineProperty13, global_Object13, [exports, "useHandler", value13]);
      const global_Object14 = H.globalValue("Object");
      const get_defineProperty14 = global_Object14.defineProperty;
      const value14 = {enumerable: true, get: null};
      value14.get = make7348(scope);
      Reflect.apply(get_defineProperty14, global_Object14, [exports, "useReducedMotion", value14]);
      const global_Object15 = H.globalValue("Object");
      const get_defineProperty15 = global_Object15.defineProperty;
      const value15 = {enumerable: true, get: null};
      value15.get = make7349(scope);
      Reflect.apply(get_defineProperty15, global_Object15, [exports, "useScrollOffset", value15]);
      const global_Object16 = H.globalValue("Object");
      const get_defineProperty16 = global_Object16.defineProperty;
      const value16 = {enumerable: true, get: null};
      value16.get = make7350(scope);
      Reflect.apply(get_defineProperty16, global_Object16, [exports, "useSharedValue", value16]);
      const global_Object17 = H.globalValue("Object");
      const get_defineProperty17 = global_Object17.defineProperty;
      const value17 = {enumerable: true, get: null};
      value17.get = make7351(scope);
      Reflect.apply(get_defineProperty17, global_Object17, [exports, "useTimestamp", value17]);
      return void 0;
    }, env);
  }

  // F7336 · get
  function make7336(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.useAnimatedKeyboard;
    }, env);
  }

  // F7337 · get
  function make7337(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.useAnimatedProps;
    }, env);
  }

  // F7338 · get
  function make7338(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      return value4.useAnimatedReaction;
    }, env);
  }

  // F7339 · get
  function make7339(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      return value4.useAnimatedRef;
    }, env);
  }

  // F7340 · get
  function make7340(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      return value4.useAnimatedScrollHandler;
    }, env);
  }

  // F7341 · get
  function make7341(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      return value4.useAnimatedSensor;
    }, env);
  }

  // F7342 · get
  function make7342(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[6];
      const value4 = value(value3);
      return value4.useAnimatedStyle;
    }, env);
  }

  // F7343 · get
  function make7343(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[7];
      const value4 = value(value3);
      return value4.useComposedEventHandler;
    }, env);
  }

  // F7344 · get
  function make7344(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[8];
      const value4 = value(value3);
      return value4.useDerivedValue;
    }, env);
  }

  // F7345 · get
  function make7345(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[9];
      const value4 = value(value3);
      return value4.useEvent;
    }, env);
  }

  // F7346 · get
  function make7346(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[10];
      const value4 = value(value3);
      return value4.useFrameCallback;
    }, env);
  }

  // F7347 · get
  function make7347(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[11];
      const value4 = value(value3);
      return value4.useHandler;
    }, env);
  }

  // F7348 · get
  function make7348(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[12];
      const value4 = value(value3);
      return value4.useReducedMotion;
    }, env);
  }

  // F7349 · get
  function make7349(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[13];
      const value4 = value(value3);
      return value4.useScrollOffset;
    }, env);
  }

  // F7350 · get
  function make7350(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[14];
      const value4 = value(value3);
      return value4.useSharedValue;
    }, env);
  }

  // F7351 · get
  function make7351(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[15];
      const value4 = value(value3);
      return value4.useTimestamp;
    }, env);
  }

  return make870(void 0);
};
