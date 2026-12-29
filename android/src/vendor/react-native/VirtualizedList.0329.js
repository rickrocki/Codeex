// Metro 329 · VirtualizedList
module.exports = function(H) {
  // F330
  function make330(env) {
    return H.capture(function module329(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      const value2 = {keyExtractor: null};
      const value3 = dependencies[0];
      const imported = metroRequire(value3);
      const get_keyExtractor = imported.keyExtractor;
      value2.keyExtractor = get_keyExtractor;
      const fn_getVirtualizedList = make5103(scope);
      H.accessors(value2, "VirtualizedList", fn_getVirtualizedList, void 0, true);
      const fn_getVirtualizedSectionList = make5104(scope);
      H.accessors(value2, "VirtualizedSectionList", fn_getVirtualizedSectionList, void 0, true);
      const fn_getVirtualizedListContextResetter = make5105(scope);
      H.accessors(value2, "VirtualizedListContextResetter", fn_getVirtualizedListContextResetter, void 0, true);
      const fn_getViewabilityHelper = make5106(scope);
      H.accessors(value2, "ViewabilityHelper", fn_getViewabilityHelper, void 0, true);
      const fn_getFillRateHelper = make5107(scope);
      H.accessors(value2, "FillRateHelper", fn_getFillRateHelper, void 0, true);
      exports.default = value2;
      return void 0;
    }, env);
  }

  // F5103 · get VirtualizedList
  function make5103(env) {
    return H.capture(function fn5103() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F5104 · get VirtualizedSectionList
  function make5104(env) {
    return H.capture(function fn5104() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F5105 · get VirtualizedListContextResetter
  function make5105(env) {
    return H.capture(function fn5105() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      return value4.VirtualizedListContextResetter;
    }, env);
  }

  // F5106 · get ViewabilityHelper
  function make5106(env) {
    return H.capture(function fn5106() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F5107 · get FillRateHelper
  function make5107(env) {
    return H.capture(function fn5107() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  return make330(void 0);
};
