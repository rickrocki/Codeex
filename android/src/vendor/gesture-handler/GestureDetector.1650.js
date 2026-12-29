// Metro 1650 · GestureDetector
module.exports = function(H) {
  // F1651
  function make1651(env) {
    return H.capture(function module1650(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      value2.get = make11670(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "GestureDetector", value2]);
      const global_Object3 = H.globalValue("Object");
      const get_defineProperty3 = global_Object3.defineProperty;
      const value3 = {enumerable: true, get: null};
      value3.get = make11671(scope);
      Reflect.apply(get_defineProperty3, global_Object3, [exports, "GestureDetectorType", value3]);
      const global_Object4 = H.globalValue("Object");
      const get_defineProperty4 = global_Object4.defineProperty;
      const value4 = {enumerable: true, get: null};
      value4.get = make11672(scope);
      Reflect.apply(get_defineProperty4, global_Object4, [exports, "InterceptingGestureDetector", value4]);
      const global_Object5 = H.globalValue("Object");
      const get_defineProperty5 = global_Object5.defineProperty;
      const value5 = {enumerable: true, get: null};
      value5.get = make11673(scope);
      Reflect.apply(get_defineProperty5, global_Object5, [exports, "VirtualGestureDetector", value5]);
      return void 0;
    }, env);
  }

  // F11670 · get
  function make11670(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.GestureDetector;
    }, env);
  }

  // F11671 · get
  function make11671(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.GestureDetectorType;
    }, env);
  }

  // F11672 · get
  function make11672(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      return value4.InterceptingGestureDetector;
    }, env);
  }

  // F11673 · get
  function make11673(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      return value4.VirtualDetector;
    }, env);
  }

  return make1651(void 0);
};
