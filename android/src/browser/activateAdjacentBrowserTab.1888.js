// Metro 1888 · activateAdjacentBrowserTab
module.exports = function(H) {
  // F1889
  function make1889(env) {
    return H.capture(function module1888(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      value2.get = make13284(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "activateAdjacentBrowserTab", value2]);
      const global_Object3 = H.globalValue("Object");
      const get_defineProperty3 = global_Object3.defineProperty;
      const value3 = {enumerable: true, get: null};
      value3.get = make13285(scope);
      Reflect.apply(get_defineProperty3, global_Object3, [exports, "activateBrowserTab", value3]);
      const global_Object4 = H.globalValue("Object");
      const get_defineProperty4 = global_Object4.defineProperty;
      const value4 = {enumerable: true, get: null};
      value4.get = make13286(scope);
      Reflect.apply(get_defineProperty4, global_Object4, [exports, "canBrowsePrivately", value4]);
      const global_Object5 = H.globalValue("Object");
      const get_defineProperty5 = global_Object5.defineProperty;
      const value5 = {enumerable: true, get: null};
      value5.get = make13287(scope);
      Reflect.apply(get_defineProperty5, global_Object5, [exports, "clearBrowserSelection", value5]);
      const global_Object6 = H.globalValue("Object");
      const get_defineProperty6 = global_Object6.defineProperty;
      const value6 = {enumerable: true, get: null};
      value6.get = make13288(scope);
      Reflect.apply(get_defineProperty6, global_Object6, [exports, "clearClosedTabs", value6]);
      const global_Object7 = H.globalValue("Object");
      const get_defineProperty7 = global_Object7.defineProperty;
      const value7 = {enumerable: true, get: null};
      value7.get = make13289(scope);
      Reflect.apply(get_defineProperty7, global_Object7, [exports, "closeAllBrowserTabs", value7]);
      const global_Object8 = H.globalValue("Object");
      const get_defineProperty8 = global_Object8.defineProperty;
      const value8 = {enumerable: true, get: null};
      value8.get = make13290(scope);
      Reflect.apply(get_defineProperty8, global_Object8, [exports, "closeBrowser", value8]);
      const global_Object9 = H.globalValue("Object");
      const get_defineProperty9 = global_Object9.defineProperty;
      const value9 = {enumerable: true, get: null};
      value9.get = make13291(scope);
      Reflect.apply(get_defineProperty9, global_Object9, [exports, "closeBrowserTab", value9]);
      const global_Object10 = H.globalValue("Object");
      const get_defineProperty10 = global_Object10.defineProperty;
      const value10 = {enumerable: true, get: null};
      value10.get = make13292(scope);
      Reflect.apply(get_defineProperty10, global_Object10, [exports, "closeBrowserTabsByIds", value10]);
      const global_Object11 = H.globalValue("Object");
      const get_defineProperty11 = global_Object11.defineProperty;
      const value11 = {enumerable: true, get: null};
      value11.get = make13293(scope);
      Reflect.apply(get_defineProperty11, global_Object11, [exports, "closeOtherTabsExcept", value11]);
      const global_Object12 = H.globalValue("Object");
      const get_defineProperty12 = global_Object12.defineProperty;
      const value12 = {enumerable: true, get: null};
      value12.get = make13294(scope);
      Reflect.apply(get_defineProperty12, global_Object12, [exports, "createBrowserTabGroup", value12]);
      const global_Object13 = H.globalValue("Object");
      const get_defineProperty13 = global_Object13.defineProperty;
      const value13 = {enumerable: true, get: null};
      value13.get = make13295(scope);
      Reflect.apply(get_defineProperty13, global_Object13, [exports, "deleteBrowserTabGroup", value13]);
      const global_Object14 = H.globalValue("Object");
      const get_defineProperty14 = global_Object14.defineProperty;
      const value14 = {enumerable: true, get: null};
      value14.get = make13296(scope);
      Reflect.apply(get_defineProperty14, global_Object14, [exports, "flushBrowser", value14]);
      const global_Object15 = H.globalValue("Object");
      const get_defineProperty15 = global_Object15.defineProperty;
      const value15 = {enumerable: true, get: null};
      value15.get = make13297(scope);
      Reflect.apply(get_defineProperty15, global_Object15, [exports, "getBrowserSelection", value15]);
      const global_Object16 = H.globalValue("Object");
      const get_defineProperty16 = global_Object16.defineProperty;
      const value16 = {enumerable: true, get: null};
      value16.get = make13298(scope);
      Reflect.apply(get_defineProperty16, global_Object16, [exports, "getBrowserSnapshot", value16]);
      const global_Object17 = H.globalValue("Object");
      const get_defineProperty17 = global_Object17.defineProperty;
      const value17 = {enumerable: true, get: null};
      value17.get = make13299(scope);
      Reflect.apply(get_defineProperty17, global_Object17, [exports, "hostKind", value17]);
      const global_Object18 = H.globalValue("Object");
      const get_defineProperty18 = global_Object18.defineProperty;
      const value18 = {enumerable: true, get: null};
      value18.get = make13300(scope);
      Reflect.apply(get_defineProperty18, global_Object18, [exports, "initBrowserHost", value18]);
      const global_Object19 = H.globalValue("Object");
      const get_defineProperty19 = global_Object19.defineProperty;
      const value19 = {enumerable: true, get: null};
      value19.get = make13301(scope);
      Reflect.apply(get_defineProperty19, global_Object19, [exports, "initialAddress", value19]);
      const global_Object20 = H.globalValue("Object");
      const get_defineProperty20 = global_Object20.defineProperty;
      const value20 = {enumerable: true, get: null};
      value20.get = make13302(scope);
      Reflect.apply(get_defineProperty20, global_Object20, [exports, "launchStandaloneBrowser", value20]);
      const global_Object21 = H.globalValue("Object");
      const get_defineProperty21 = global_Object21.defineProperty;
      const value21 = {enumerable: true, get: null};
      value21.get = make13303(scope);
      Reflect.apply(get_defineProperty21, global_Object21, [exports, "moveBrowserTabToGroup", value21]);
      const global_Object22 = H.globalValue("Object");
      const get_defineProperty22 = global_Object22.defineProperty;
      const value22 = {enumerable: true, get: null};
      value22.get = make13304(scope);
      Reflect.apply(get_defineProperty22, global_Object22, [exports, "openBrowserTab", value22]);
      const global_Object23 = H.globalValue("Object");
      const get_defineProperty23 = global_Object23.defineProperty;
      const value23 = {enumerable: true, get: null};
      value23.get = make13305(scope);
      Reflect.apply(get_defineProperty23, global_Object23, [exports, "renameBrowserTabGroup", value23]);
      const global_Object24 = H.globalValue("Object");
      const get_defineProperty24 = global_Object24.defineProperty;
      const value24 = {enumerable: true, get: null};
      value24.get = make13306(scope);
      Reflect.apply(get_defineProperty24, global_Object24, [exports, "requestCloseHost", value24]);
      const global_Object25 = H.globalValue("Object");
      const get_defineProperty25 = global_Object25.defineProperty;
      const value25 = {enumerable: true, get: null};
      value25.get = make13307(scope);
      Reflect.apply(get_defineProperty25, global_Object25, [exports, "requestMinimizeHost", value25]);
      const global_Object26 = H.globalValue("Object");
      const get_defineProperty26 = global_Object26.defineProperty;
      const value26 = {enumerable: true, get: null};
      value26.get = make13308(scope);
      Reflect.apply(get_defineProperty26, global_Object26, [exports, "restoreBrowser", value26]);
      const global_Object27 = H.globalValue("Object");
      const get_defineProperty27 = global_Object27.defineProperty;
      const value27 = {enumerable: true, get: null};
      value27.get = make13309(scope);
      Reflect.apply(get_defineProperty27, global_Object27, [exports, "restoreClosedBrowserTab", value27]);
      const global_Object28 = H.globalValue("Object");
      const get_defineProperty28 = global_Object28.defineProperty;
      const value28 = {enumerable: true, get: null};
      value28.get = make13310(scope);
      Reflect.apply(get_defineProperty28, global_Object28, [exports, "searchTabs", value28]);
      const global_Object29 = H.globalValue("Object");
      const get_defineProperty29 = global_Object29.defineProperty;
      const value29 = {enumerable: true, get: null};
      value29.get = make13311(scope);
      Reflect.apply(get_defineProperty29, global_Object29, [exports, "setBrowserSelection", value29]);
      const global_Object30 = H.globalValue("Object");
      const get_defineProperty30 = global_Object30.defineProperty;
      const value30 = {enumerable: true, get: null};
      value30.get = make13312(scope);
      Reflect.apply(get_defineProperty30, global_Object30, [exports, "showBrowserHome", value30]);
      const global_Object31 = H.globalValue("Object");
      const get_defineProperty31 = global_Object31.defineProperty;
      const value31 = {enumerable: true, get: null};
      value31.get = make13313(scope);
      Reflect.apply(get_defineProperty31, global_Object31, [exports, "showBrowserPage", value31]);
      const global_Object32 = H.globalValue("Object");
      const get_defineProperty32 = global_Object32.defineProperty;
      const value32 = {enumerable: true, get: null};
      value32.get = make13314(scope);
      Reflect.apply(get_defineProperty32, global_Object32, [exports, "showBrowserTabs", value32]);
      const global_Object33 = H.globalValue("Object");
      const get_defineProperty33 = global_Object33.defineProperty;
      const value33 = {enumerable: true, get: null};
      value33.get = make13315(scope);
      Reflect.apply(get_defineProperty33, global_Object33, [exports, "standaloneCapable", value33]);
      const global_Object34 = H.globalValue("Object");
      const get_defineProperty34 = global_Object34.defineProperty;
      const value34 = {enumerable: true, get: null};
      value34.get = make13316(scope);
      Reflect.apply(get_defineProperty34, global_Object34, [exports, "subscribeBrowser", value34]);
      const global_Object35 = H.globalValue("Object");
      const get_defineProperty35 = global_Object35.defineProperty;
      const value35 = {enumerable: true, get: null};
      value35.get = make13317(scope);
      Reflect.apply(get_defineProperty35, global_Object35, [exports, "subscribeBrowserSelection", value35]);
      const global_Object36 = H.globalValue("Object");
      const get_defineProperty36 = global_Object36.defineProperty;
      const value36 = {enumerable: true, get: null};
      value36.get = make13318(scope);
      Reflect.apply(get_defineProperty36, global_Object36, [exports, "tabsInDisplayOrder", value36]);
      const global_Object37 = H.globalValue("Object");
      const get_defineProperty37 = global_Object37.defineProperty;
      const value37 = {enumerable: true, get: null};
      value37.get = make13319(scope);
      Reflect.apply(get_defineProperty37, global_Object37, [exports, "toggleBrowserTabPinned", value37]);
      const global_Object38 = H.globalValue("Object");
      const get_defineProperty38 = global_Object38.defineProperty;
      const value38 = {enumerable: true, get: null};
      value38.get = make13320(scope);
      Reflect.apply(get_defineProperty38, global_Object38, [exports, "toggleBrowserTabSelected", value38]);
      const global_Object39 = H.globalValue("Object");
      const get_defineProperty39 = global_Object39.defineProperty;
      const value39 = {enumerable: true, get: null};
      value39.get = make13321(scope);
      Reflect.apply(get_defineProperty39, global_Object39, [exports, "updateBrowserTab", value39]);
      return void 0;
    }, env);
  }

  // F13284 · get
  function make13284(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.activateAdjacentBrowserTab;
    }, env);
  }

  // F13285 · get
  function make13285(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.activateBrowserTab;
    }, env);
  }

  // F13286 · get
  function make13286(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.canBrowsePrivately;
    }, env);
  }

  // F13287 · get
  function make13287(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.clearBrowserSelection;
    }, env);
  }

  // F13288 · get
  function make13288(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.clearClosedTabs;
    }, env);
  }

  // F13289 · get
  function make13289(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.closeAllBrowserTabs;
    }, env);
  }

  // F13290 · get
  function make13290(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.closeBrowser;
    }, env);
  }

  // F13291 · get
  function make13291(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.closeBrowserTab;
    }, env);
  }

  // F13292 · get
  function make13292(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.closeBrowserTabsByIds;
    }, env);
  }

  // F13293 · get
  function make13293(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.closeOtherTabsExcept;
    }, env);
  }

  // F13294 · get
  function make13294(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.createBrowserTabGroup;
    }, env);
  }

  // F13295 · get
  function make13295(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.deleteBrowserTabGroup;
    }, env);
  }

  // F13296 · get
  function make13296(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.flushBrowser;
    }, env);
  }

  // F13297 · get
  function make13297(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.getBrowserSelection;
    }, env);
  }

  // F13298 · get
  function make13298(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.getBrowserSnapshot;
    }, env);
  }

  // F13299 · get
  function make13299(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.hostKind;
    }, env);
  }

  // F13300 · get
  function make13300(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.initBrowserHost;
    }, env);
  }

  // F13301 · get
  function make13301(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.initialAddress;
    }, env);
  }

  // F13302 · get
  function make13302(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.launchStandaloneBrowser;
    }, env);
  }

  // F13303 · get
  function make13303(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.moveBrowserTabToGroup;
    }, env);
  }

  // F13304 · get
  function make13304(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.openBrowserTab;
    }, env);
  }

  // F13305 · get
  function make13305(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.renameBrowserTabGroup;
    }, env);
  }

  // F13306 · get
  function make13306(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.requestCloseHost;
    }, env);
  }

  // F13307 · get
  function make13307(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.requestMinimizeHost;
    }, env);
  }

  // F13308 · get
  function make13308(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.restoreBrowser;
    }, env);
  }

  // F13309 · get
  function make13309(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.restoreClosedBrowserTab;
    }, env);
  }

  // F13310 · get
  function make13310(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      return value4.searchTabs;
    }, env);
  }

  // F13311 · get
  function make13311(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.setBrowserSelection;
    }, env);
  }

  // F13312 · get
  function make13312(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.showBrowserHome;
    }, env);
  }

  // F13313 · get
  function make13313(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.showBrowserPage;
    }, env);
  }

  // F13314 · get
  function make13314(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.showBrowserTabs;
    }, env);
  }

  // F13315 · get
  function make13315(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.standaloneCapable;
    }, env);
  }

  // F13316 · get
  function make13316(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.subscribeBrowser;
    }, env);
  }

  // F13317 · get
  function make13317(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.subscribeBrowserSelection;
    }, env);
  }

  // F13318 · get
  function make13318(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      return value4.tabsInDisplayOrder;
    }, env);
  }

  // F13319 · get
  function make13319(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.toggleBrowserTabPinned;
    }, env);
  }

  // F13320 · get
  function make13320(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.toggleBrowserTabSelected;
    }, env);
  }

  // F13321 · get
  function make13321(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.updateBrowserTab;
    }, env);
  }

  return make1889(void 0);
};
