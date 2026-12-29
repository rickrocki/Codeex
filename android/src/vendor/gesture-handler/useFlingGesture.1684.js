// Metro 1684 · useFlingGesture
module.exports = function(H) {
  // F1685
  function make1685(env) {
    return H.capture(function module1684(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      value2.get = make11741(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "useFlingGesture", value2]);
      const global_Object3 = H.globalValue("Object");
      const get_defineProperty3 = global_Object3.defineProperty;
      const value3 = {enumerable: true, get: null};
      value3.get = make11742(scope);
      Reflect.apply(get_defineProperty3, global_Object3, [exports, "useHoverGesture", value3]);
      const global_Object4 = H.globalValue("Object");
      const get_defineProperty4 = global_Object4.defineProperty;
      const value4 = {enumerable: true, get: null};
      value4.get = make11743(scope);
      Reflect.apply(get_defineProperty4, global_Object4, [exports, "useLongPressGesture", value4]);
      const global_Object5 = H.globalValue("Object");
      const get_defineProperty5 = global_Object5.defineProperty;
      const value5 = {enumerable: true, get: null};
      value5.get = make11744(scope);
      Reflect.apply(get_defineProperty5, global_Object5, [exports, "useManualGesture", value5]);
      const global_Object6 = H.globalValue("Object");
      const get_defineProperty6 = global_Object6.defineProperty;
      const value6 = {enumerable: true, get: null};
      value6.get = make11745(scope);
      Reflect.apply(get_defineProperty6, global_Object6, [exports, "useNativeGesture", value6]);
      const global_Object7 = H.globalValue("Object");
      const get_defineProperty7 = global_Object7.defineProperty;
      const value7 = {enumerable: true, get: null};
      value7.get = make11746(scope);
      Reflect.apply(get_defineProperty7, global_Object7, [exports, "usePanGesture", value7]);
      const global_Object8 = H.globalValue("Object");
      const get_defineProperty8 = global_Object8.defineProperty;
      const value8 = {enumerable: true, get: null};
      value8.get = make11747(scope);
      Reflect.apply(get_defineProperty8, global_Object8, [exports, "usePinchGesture", value8]);
      const global_Object9 = H.globalValue("Object");
      const get_defineProperty9 = global_Object9.defineProperty;
      const value9 = {enumerable: true, get: null};
      value9.get = make11748(scope);
      Reflect.apply(get_defineProperty9, global_Object9, [exports, "useRotationGesture", value9]);
      const global_Object10 = H.globalValue("Object");
      const get_defineProperty10 = global_Object10.defineProperty;
      const value10 = {enumerable: true, get: null};
      value10.get = make11749(scope);
      Reflect.apply(get_defineProperty10, global_Object10, [exports, "useTapGesture", value10]);
      return void 0;
    }, env);
  }

  // F11741 · get
  function make11741(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.useFlingGesture;
    }, env);
  }

  // F11742 · get
  function make11742(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.useHoverGesture;
    }, env);
  }

  // F11743 · get
  function make11743(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      return value4.useLongPressGesture;
    }, env);
  }

  // F11744 · get
  function make11744(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      return value4.useManualGesture;
    }, env);
  }

  // F11745 · get
  function make11745(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      return value4.useNativeGesture;
    }, env);
  }

  // F11746 · get
  function make11746(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      return value4.usePanGesture;
    }, env);
  }

  // F11747 · get
  function make11747(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[6];
      const value4 = value(value3);
      return value4.usePinchGesture;
    }, env);
  }

  // F11748 · get
  function make11748(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[7];
      const value4 = value(value3);
      return value4.useRotationGesture;
    }, env);
  }

  // F11749 · get
  function make11749(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[8];
      const value4 = value(value3);
      return value4.useTapGesture;
    }, env);
  }

  return make1685(void 0);
};
