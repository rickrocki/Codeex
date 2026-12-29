// Metro 2101 · HISTORY_ENTRY
module.exports = function(H) {
  // F2102
  function make2102(env) {
    return H.capture(function module2101(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      value2.get = make14689(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "HISTORY_ENTRY", value2]);
      const global_Object3 = H.globalValue("Object");
      const get_defineProperty3 = global_Object3.defineProperty;
      const value3 = {enumerable: true, get: null};
      value3.get = make14690(scope);
      Reflect.apply(get_defineProperty3, global_Object3, [exports, "HISTORY_FORMAT", value3]);
      const global_Object4 = H.globalValue("Object");
      const get_defineProperty4 = global_Object4.defineProperty;
      const value4 = {enumerable: true, get: null};
      value4.get = make14691(scope);
      Reflect.apply(get_defineProperty4, global_Object4, [exports, "HISTORY_VERSION", value4]);
      const global_Object5 = H.globalValue("Object");
      const get_defineProperty5 = global_Object5.defineProperty;
      const value5 = {enumerable: true, get: null};
      value5.get = make14692(scope);
      Reflect.apply(get_defineProperty5, global_Object5, [exports, "applyHistory", value5]);
      const global_Object6 = H.globalValue("Object");
      const get_defineProperty6 = global_Object6.defineProperty;
      const value6 = {enumerable: true, get: null};
      value6.get = make14693(scope);
      Reflect.apply(get_defineProperty6, global_Object6, [exports, "buildHistoryBundle", value6]);
      const global_Object7 = H.globalValue("Object");
      const get_defineProperty7 = global_Object7.defineProperty;
      const value7 = {enumerable: true, get: null};
      value7.get = make14694(scope);
      Reflect.apply(get_defineProperty7, global_Object7, [exports, "clearHistory", value7]);
      const global_Object8 = H.globalValue("Object");
      const get_defineProperty8 = global_Object8.defineProperty;
      const value8 = {enumerable: true, get: null};
      value8.get = make14695(scope);
      Reflect.apply(get_defineProperty8, global_Object8, [exports, "exportHistory", value8]);
      const global_Object9 = H.globalValue("Object");
      const get_defineProperty9 = global_Object9.defineProperty;
      const value9 = {enumerable: true, get: null};
      value9.get = make14696(scope);
      Reflect.apply(get_defineProperty9, global_Object9, [exports, "getHistoryStorageUsage", value9]);
      const global_Object10 = H.globalValue("Object");
      const get_defineProperty10 = global_Object10.defineProperty;
      const value10 = {enumerable: true, get: null};
      value10.get = make14697(scope);
      Reflect.apply(get_defineProperty10, global_Object10, [exports, "importHistoryFromFile", value10]);
      const global_Object11 = H.globalValue("Object");
      const get_defineProperty11 = global_Object11.defineProperty;
      const value11 = {enumerable: true, get: null};
      value11.get = make14698(scope);
      Reflect.apply(get_defineProperty11, global_Object11, [exports, "parseHistoryJson", value11]);
      const global_Object12 = H.globalValue("Object");
      const get_defineProperty12 = global_Object12.defineProperty;
      const value12 = {enumerable: true, get: null};
      value12.get = make14699(scope);
      Reflect.apply(get_defineProperty12, global_Object12, [exports, "readHistoryFile", value12]);
      const global_Object13 = H.globalValue("Object");
      const get_defineProperty13 = global_Object13.defineProperty;
      const value13 = {enumerable: true, get: null};
      value13.get = make14700(scope);
      Reflect.apply(get_defineProperty13, global_Object13, [exports, "serializeHistory", value13]);
      const global_Object14 = H.globalValue("Object");
      const get_defineProperty14 = global_Object14.defineProperty;
      const value14 = {enumerable: true, get: null};
      value14.get = make14701(scope);
      Reflect.apply(get_defineProperty14, global_Object14, [exports, "summarize", value14]);
      const global_Object15 = H.globalValue("Object");
      const get_defineProperty15 = global_Object15.defineProperty;
      const value15 = {enumerable: true, get: null};
      value15.get = make14702(scope);
      Reflect.apply(get_defineProperty15, global_Object15, [exports, "validateHistory", value15]);
      return void 0;
    }, env);
  }

  // F14689 · get
  function make14689(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.HISTORY_ENTRY;
    }, env);
  }

  // F14690 · get
  function make14690(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.HISTORY_FORMAT;
    }, env);
  }

  // F14691 · get
  function make14691(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.HISTORY_VERSION;
    }, env);
  }

  // F14692 · get
  function make14692(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.applyHistory;
    }, env);
  }

  // F14693 · get
  function make14693(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      return value4.buildHistoryBundle;
    }, env);
  }

  // F14694 · get
  function make14694(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      return value4.clearHistory;
    }, env);
  }

  // F14695 · get
  function make14695(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      return value4.exportHistory;
    }, env);
  }

  // F14696 · get
  function make14696(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      return value4.getHistoryStorageUsage;
    }, env);
  }

  // F14697 · get
  function make14697(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.importHistoryFromFile;
    }, env);
  }

  // F14698 · get
  function make14698(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.parseHistoryJson;
    }, env);
  }

  // F14699 · get
  function make14699(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.readHistoryFile;
    }, env);
  }

  // F14700 · get
  function make14700(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.serializeHistory;
    }, env);
  }

  // F14701 · get
  function make14701(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.summarize;
    }, env);
  }

  // F14702 · get
  function make14702(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.validateHistory;
    }, env);
  }

  return make2102(void 0);
};
