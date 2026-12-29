// Metro 2789 · ROW_HEIGHT
module.exports = function(H) {
  // F2790
  function make2790(env) {
    return H.capture(function module2789(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      value2.get = make18317(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "ROW_HEIGHT", value2]);
      const global_Object3 = H.globalValue("Object");
      const get_defineProperty3 = global_Object3.defineProperty;
      const value3 = {enumerable: true, get: null};
      value3.get = make18318(scope);
      Reflect.apply(get_defineProperty3, global_Object3, [exports, "SessionDragList", value3]);
      const global_Object4 = H.globalValue("Object");
      const get_defineProperty4 = global_Object4.defineProperty;
      const value4 = {enumerable: true, get: null};
      value4.get = make18319(scope);
      Reflect.apply(get_defineProperty4, global_Object4, [exports, "forkCountText", value4]);
      const global_Object5 = H.globalValue("Object");
      const get_defineProperty5 = global_Object5.defineProperty;
      const value5 = {enumerable: true, get: null};
      value5.get = make18320(scope);
      Reflect.apply(get_defineProperty5, global_Object5, [exports, "lineageCaptionText", value5]);
      const global_Object6 = H.globalValue("Object");
      const get_defineProperty6 = global_Object6.defineProperty;
      const value6 = {enumerable: true, get: null};
      value6.get = make18321(scope);
      Reflect.apply(get_defineProperty6, global_Object6, [exports, "lineageNoteText", value6]);
      return void 0;
    }, env);
  }

  // F18317 · get
  function make18317(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.ROW_HEIGHT;
    }, env);
  }

  // F18318 · get
  function make18318(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.SessionDragList;
    }, env);
  }

  // F18319 · get
  function make18319(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      return value4.forkCountText;
    }, env);
  }

  // F18320 · get
  function make18320(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      return value4.lineageCaptionText;
    }, env);
  }

  // F18321 · get
  function make18321(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      return value4.lineageNoteText;
    }, env);
  }

  return make2790(void 0);
};
