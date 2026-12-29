// Metro 340 · VirtualizedListCellContextProvider
module.exports = function(H) {
  // F341
  function make341(env) {
    return H.capture(function module340(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.VirtualizedListCellContextProvider = make5225(scope);
      exports.VirtualizedListContext = void 0;
      exports.VirtualizedListContextProvider = make5224(scope);
      exports.VirtualizedListContextResetter = make5223(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[1] = imported3;
      const get_createContext = value4.createContext;
      const value6 = get_createContext(null);
      exports.VirtualizedListContext = value6;
      scope[2] = value6;
      return void 0;
    }, env);
  }

  // F5223 · VirtualizedListContextResetter
  function make5223(env) {
    return H.capture(function VirtualizedListContextResetter(arg1) {
      const get_children = arg1.children;
      const value = env[1];
      const get_jsx = value.jsx;
      const value2 = env[2];
      const get_Provider = value2.Provider;
      const value3 = {value: null, children: null};
      value3.children = get_children;
      return get_jsx(get_Provider, value3);
    }, env);
  }

  // F5224 · VirtualizedListContextProvider
  function make5224(env) {
    return H.capture(function VirtualizedListContextProvider(arg1) {
      const scope = H.scope(null);
      const get_children = arg1.children;
      const get_value = arg1.value;
      scope[0] = get_value;
      const value = env[0];
      const get_useMemo = value.useMemo;
      const get_getScrollMetrics = get_value.getScrollMetrics;
      const value2 = [];
      value2[0] = get_getScrollMetrics;
      const get_horizontal = get_value.horizontal;
      value2[1] = get_horizontal;
      const get_getOutermostParentListRef = get_value.getOutermostParentListRef;
      value2[2] = get_getOutermostParentListRef;
      const get_registerAsNestedChild = get_value.registerAsNestedChild;
      value2[3] = get_registerAsNestedChild;
      const get_unregisterAsNestedChild = get_value.unregisterAsNestedChild;
      value2[4] = get_unregisterAsNestedChild;
      const get_getCellVisibilityByKey = get_value.getCellVisibilityByKey;
      value2[5] = get_getCellVisibilityByKey;
      const value3 = make19748(scope);
      const value4 = get_useMemo(value3, value2);
      const value5 = env[1];
      const get_jsx = value5.jsx;
      const value6 = env[2];
      const get_Provider = value6.Provider;
      const value7 = {value: null, children: null};
      value7.value = value4;
      value7.children = get_children;
      return get_jsx(get_Provider, value7);
    }, env);
  }

  // F5225 · VirtualizedListCellContextProvider
  function make5225(env) {
    return H.capture(function VirtualizedListCellContextProvider(arg1) {
      const scope = H.scope(null);
      const get_cellKey = arg1.cellKey;
      scope[0] = get_cellKey;
      const get_children = arg1.children;
      scope[1] = void 0;
      const value = env[0];
      const get_useContext = value.useContext;
      const value2 = env[2];
      const value3 = get_useContext(value2);
      scope[1] = value3;
      const get_useMemo = value.useMemo;
      const value4 = [];
      value4[0] = value3;
      value4[1] = get_cellKey;
      const value5 = make19749(scope);
      const value6 = get_useMemo(value5, value4);
      const value7 = env[1];
      const get_jsx = value7.jsx;
      const get_Provider = value2.Provider;
      const value8 = {value: null, children: null};
      value8.value = value6;
      value8.children = get_children;
      return get_jsx(get_Provider, value8);
    }, env);
  }

  // F19748
  function make19748(env) {
    return H.capture(function fn19748() {
      const value = {cellKey: null, getScrollMetrics: null, horizontal: null, getOutermostParentListRef: null, registerAsNestedChild: null, unregisterAsNestedChild: null, getCellVisibilityByKey: null};
      const value2 = env[0];
      const get_getScrollMetrics = value2.getScrollMetrics;
      value.getScrollMetrics = get_getScrollMetrics;
      const get_horizontal = value2.horizontal;
      value.horizontal = get_horizontal;
      const get_getOutermostParentListRef = value2.getOutermostParentListRef;
      value.getOutermostParentListRef = get_getOutermostParentListRef;
      const get_registerAsNestedChild = value2.registerAsNestedChild;
      value.registerAsNestedChild = get_registerAsNestedChild;
      const get_unregisterAsNestedChild = value2.unregisterAsNestedChild;
      value.unregisterAsNestedChild = get_unregisterAsNestedChild;
      const get_getCellVisibilityByKey = value2.getCellVisibilityByKey;
      value.getCellVisibilityByKey = get_getCellVisibilityByKey;
      return value;
    }, env);
  }

  // F19749
  function make19749(env) {
    return H.capture(function fn19749() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r4 = r3[1];
      r1 = null;
      r0 = r4 == r1;
      if (!(r0)) {
        r2 = {};
        r6 = r2;
        r5 = r4;
        r4 = H.spread(r6, r5);
        r3 = r3[0];
        H.own(r2, "cellKey", r3);
        r1 = r2;
      }
      return r1;
    }, env);
  }

  return make341(void 0);
};
