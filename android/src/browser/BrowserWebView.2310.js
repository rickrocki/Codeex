// Metro 2310 · BrowserWebView
module.exports = function(H) {
  // F2311
  function make2311(env) {
    return H.capture(function module2310(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      value2.get = make16198(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "BrowserWebView", value2]);
      const global_Object3 = H.globalValue("Object");
      const get_defineProperty3 = global_Object3.defineProperty;
      const value3 = {enumerable: true, get: null};
      value3.get = make16199(scope);
      Reflect.apply(get_defineProperty3, global_Object3, [exports, "PULL_REFRESH_KIND", value3]);
      const global_Object4 = H.globalValue("Object");
      const get_defineProperty4 = global_Object4.defineProperty;
      const value4 = {enumerable: true, get: null};
      value4.get = make16200(scope);
      Reflect.apply(get_defineProperty4, global_Object4, [exports, "TAB_SWIPE_KIND", value4]);
      const global_Object5 = H.globalValue("Object");
      const get_defineProperty5 = global_Object5.defineProperty;
      const value5 = {enumerable: true, get: null};
      value5.get = make16201(scope);
      Reflect.apply(get_defineProperty5, global_Object5, [exports, "pullRefreshLabelsScript", value5]);
      const global_Object6 = H.globalValue("Object");
      const get_defineProperty6 = global_Object6.defineProperty;
      const value6 = {enumerable: true, get: null};
      value6.get = make16202(scope);
      Reflect.apply(get_defineProperty6, global_Object6, [exports, "pullRefreshScript", value6]);
      const global_Object7 = H.globalValue("Object");
      const get_defineProperty7 = global_Object7.defineProperty;
      const value7 = {enumerable: true, get: null};
      value7.get = make16203(scope);
      Reflect.apply(get_defineProperty7, global_Object7, [exports, "tabSwipeOf", value7]);
      const global_Object8 = H.globalValue("Object");
      const get_defineProperty8 = global_Object8.defineProperty;
      const value8 = {enumerable: true, get: null};
      value8.get = make16204(scope);
      Reflect.apply(get_defineProperty8, global_Object8, [exports, "tabSwipeScript", value8]);
      return void 0;
    }, env);
  }

  // F16198 · get
  function make16198(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.BrowserWebView;
    }, env);
  }

  // F16199 · get
  function make16199(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.PULL_REFRESH_KIND;
    }, env);
  }

  // F16200 · get
  function make16200(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      return value4.TAB_SWIPE_KIND;
    }, env);
  }

  // F16201 · get
  function make16201(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.pullRefreshLabelsScript;
    }, env);
  }

  // F16202 · get
  function make16202(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.pullRefreshScript;
    }, env);
  }

  // F16203 · get
  function make16203(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      return value4.tabSwipeOf;
    }, env);
  }

  // F16204 · get
  function make16204(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      return value4.tabSwipeScript;
    }, env);
  }

  return make2311(void 0);
};
