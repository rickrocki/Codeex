// Metro 1890 · removeTab
module.exports = function(H) {
  // F1891
  function make1891(env) {
    return H.capture(function module1890(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_removeTab = make13367(scope);
      scope[3] = fn_removeTab;
      const fn_patchTab = make13369(void 0);
      scope[4] = fn_patchTab;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.MAX_CLOSED_TABS = void 0;
      exports.activeTab = make13358(void 0);
      exports.addTab = make13365(void 0);
      exports.clearClosed = make13372(void 0);
      exports.createTab = make13356(scope);
      exports.createTabGroup = make13373(void 0);
      exports.focusTab = make13366(void 0);
      exports.patchTab = fn_patchTab;
      exports.removeOtherTabs = make13363(scope);
      exports.removeTab = fn_removeTab;
      exports.removeTabGroup = make13376(void 0);
      exports.removeTabs = make13362(scope);
      exports.renameTabGroup = make13374(void 0);
      exports.restoreClosedTab = make13368(void 0);
      exports.searchTabs = make13360(void 0);
      exports.setMode = make13370(void 0);
      exports.setOrigin = make13371(void 0);
      exports.setTabGroup = make13375(void 0);
      exports.snapshotOf = make13364(void 0);
      exports.tabForUrl = make13357(void 0);
      exports.tabsInDisplayOrder = make13359(void 0);
      exports.togglePinned = make13361(scope);
      exports.MAX_CLOSED_TABS = 10;
      scope[2] = 10;
      return void 0;
    }, env);
  }

  // F13356 · createTab
  function make13356(env) {
    return H.capture(function createTab(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r5 = arguments[2];
      r2 = void 0;
      if (!(!(r5 === r2))) {
        r5 = false;
      }
      r7 = env;
      r8 = arg1;
      r6 = arg2;
      r4 = {id: null, url: null, title: "", favicon: null, thumb: null, scrollY: 0, lastActiveAt: null, pinned: false, loading: true, desktopUa: false, readerStyle: null, incognito: null, groupId: null};
      r9 = r6.toString;
      r0 = 36;
      r13 = Reflect.apply(r9, r6, [r0]);
      r9 = globalThis;
      r11 = H.globalValue("Math");
      r10 = r11.random;
      r11 = Reflect.apply(r10, r11, []);
      r10 = r11.toString;
      r11 = Reflect.apply(r10, r11, [r0]);
      r10 = r11.slice;
      r1 = 8;
      r0 = 2;
      r12 = Reflect.apply(r10, r11, [r0, r1]);
      r9 = H.globalValue("HermesInternal");
      r11 = r9.concat;
      r10 = "-";
      r9 = "tab-";
      r9 = Reflect.apply(r11, r9, [r13, r10, r12]);
      r4.id = r9;
      r4.url = r8;
      r4.lastActiveAt = r6;
      r6 = {};
      r8 = r7[0];
      r7 = r7[1];
      r7 = r7[0];
      r7 = Reflect.apply(r8, r2, [r7]);
      r15 = r7.READER_DEFAULTS;
      r16 = r6;
      r7 = H.spread(r16, r15);
      r4.readerStyle = r6;
      r4.incognito = r5;
      return r4;
    }, env);
  }

  // F13357 · tabForUrl
  function make13357(env) {
    return H.capture(function tabForUrl(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = H.scope(env);
      r2 = arg2;
      r1[0] = r2;
      r3 = arguments[2];
      r0 = void 0;
      if (!(!(r3 === r0))) {
        r3 = false;
      }
      r2 = arg1;
      r1[1] = r3;
      r3 = r2.tabs;
      r2 = r3.find;
      r1 = make24336(r1);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F13358 · activeTab
  function make13358(env) {
    return H.capture(function activeTab(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = H.scope(env);
      r2 = arg1;
      r1[0] = r2;
      r3 = r2.activeId;
      r0 = null;
      if (!(r3)) {
        return r0;
      }
      r3 = r2.tabs;
      r2 = r3.find;
      r1 = make24337(r1);
      r1 = Reflect.apply(r2, r3, [r1]);
      if (!(!(r1 == r0))) {
        r1 = null;
      }
      return r1;
    }, env);
  }

  // F13359 · tabsInDisplayOrder
  function make13359(env) {
    return H.capture(function tabsInDisplayOrder(arg1) {
      const get_filter = arg1.filter;
      const value = make24338(void 0);
      const value2 = Reflect.apply(get_filter, arg1, [value]);
      const value3 = [];
      const value4 = H.append(value3, value2, 0);
      const get_filter2 = arg1.filter;
      const value5 = make24339(void 0);
      const value6 = Reflect.apply(get_filter2, arg1, [value5]);
      H.append(value3, value6, value4);
      return value3;
    }, env);
  }

  // F13360 · searchTabs
  function make13360(env) {
    return H.capture(function searchTabs(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = H.scope(env);
      r2 = arg1;
      r4 = arg2;
      r3 = r4.trim;
      r4 = Reflect.apply(r3, r4, []);
      r3 = r4.toLowerCase;
      r4 = Reflect.apply(r3, r4, []);
      r1[0] = r4;
      r3 = "";
      if (!(r4 === r3)) {
        r3 = r2.filter;
        r1 = make24340(r1);
        r1 = Reflect.apply(r3, r2, [r1]);
        return r1;
      }
      r1 = [];
      r5 = 0;
      r7 = r1;
      r6 = r2;
      r0 = H.append(r7, r6, r5);
      return r1;
    }, env);
  }

  // F13361 · togglePinned
  function make13361(env) {
    return H.capture(function togglePinned(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = H.scope(null);
      r4 = arg1;
      r3 = arg2;
      r1[0] = r3;
      r5 = r4.tabs;
      r2 = r5.find;
      r1 = make24341(r1);
      r5 = Reflect.apply(r2, r5, [r1]);
      if (!(r5)) {
        return r4;
      }
      r1 = env;
      r2 = r1[4];
      r1 = {pinned: null};
      r5 = r5.pinned;
      r0 = !r5;
      r1.pinned = r0;
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r4, r3, r1]);
      return r1;
    }, env);
  }

  // F13362 · removeTabs
  function make13362(env) {
    return H.capture(function removeTabs(arg1, arg2) {
      const get_reduce = arg2.reduce;
      const value = make24342(env);
      return Reflect.apply(get_reduce, arg2, [value, arg1]);
    }, env);
  }

  // F13363 · removeOtherTabs
  function make13363(env) {
    return H.capture(function removeOtherTabs(arg1, arg2) {
      const scope = H.scope(null);
      const global_Set = H.globalValue("Set");
      const value = Reflect.construct(global_Set, [arg2]);
      const value2 = H.isObject(value) ? value : void 0;
      scope[0] = value2;
      const get_tabs = arg1.tabs;
      const get_filter = get_tabs.filter;
      const value3 = make24343(scope);
      const value4 = Reflect.apply(get_filter, get_tabs, [value3]);
      const get_map = value4.map;
      const value5 = make24344(void 0);
      const value6 = Reflect.apply(get_map, value4, [value5]);
      const get_reduce = value6.reduce;
      const value7 = make24342(env);
      return Reflect.apply(get_reduce, value6, [value7, arg1]);
    }, env);
  }

  // F13364 · snapshotOf
  function make13364(env) {
    return H.capture(function snapshotOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r5 = arg1;
      r2 = {};
      r10 = r2;
      r9 = r5;
      r3 = H.spread(r10, r9);
      r7 = r5.tabs;
      r4 = r7.filter;
      r1 = void 0;
      r3 = make24338(r1);
      r9 = Reflect.apply(r4, r7, [r3]);
      r3 = [];
      r8 = 0;
      r10 = r3;
      r8 = H.append(r10, r9, r8);
      r6 = r7.filter;
      r4 = make24339(r1);
      r9 = Reflect.apply(r6, r7, [r4]);
      r10 = r3;
      r0 = H.append(r10, r9, r8);
      H.own(r2, "tabs", r3);
      r4 = H.scope(env);
      r4[0] = r5;
      r6 = r5.activeId;
      r1 = null;
      r3 = null;
      if (r6) {
        r6 = r5.tabs;
        r5 = r6.find;
        r4 = make24337(r4);
        r4 = Reflect.apply(r5, r6, [r4]);
        if (!(!(r4 == r1))) {
          r4 = null;
        }
        r3 = r4;
      }
      H.own(r2, "active", r3);
      return r2;
    }, env);
  }

  // F13365 · addTab
  function make13365(env) {
    return H.capture(function addTab(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg1;
      r2 = arg2;
      r6 = r4.tabs;
      r3 = [];
      r5 = 0;
      r7 = r3;
      r0 = H.append(r7, r6, r5);
      H.own(r3, r0, r2, true);
      r1 = {};
      r7 = r1;
      r6 = r4;
      r4 = H.spread(r7, r6);
      H.own(r1, "tabs", r3);
      r3 = arg3;
      if (!(r3)) {
        return r1;
      }
      r2 = r2.id;
      H.own(r1, "activeId", r2);
      r2 = "page";
      H.own(r1, "mode", r2);
      return r1;
    }, env);
  }

  // F13366 · focusTab
  function make13366(env) {
    return H.capture(function focusTab(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = H.scope(env);
      r3 = arg1;
      r1 = arg2;
      r0[0] = r1;
      r2 = arg3;
      r0[1] = r2;
      r5 = r3.tabs;
      r4 = r5.some;
      r2 = make24345(r0);
      r2 = Reflect.apply(r4, r5, [r2]);
      if (!(r2)) {
        return r3;
      }
      r4 = r3.tabs;
      r2 = r4.map;
      r0 = make24346(r0);
      r2 = Reflect.apply(r2, r4, [r0]);
      r0 = {};
      r7 = r0;
      r6 = r3;
      r3 = H.spread(r7, r6);
      H.own(r0, "tabs", r2);
      H.own(r0, "activeId", r1);
      r1 = "page";
      H.own(r0, "mode", r1);
      return r0;
    }, env);
  }

  // F13367 · removeTab
  function make13367(env) {
    return H.capture(function removeTab(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = H.scope(null);
      r5 = arg1;
      r6 = arg2;
      r2[0] = r6;
      r7 = r5.tabs;
      r4 = r7.some;
      r3 = make24347(r2);
      r3 = Reflect.apply(r4, r7, [r3]);
      if (!(r3)) {
        return r5;
      }
      r7 = r5.tabs;
      r4 = r7.find;
      r3 = make24348(r2);
      r3 = Reflect.apply(r4, r7, [r3]);
      r7 = r5.tabs;
      r4 = r7.filter;
      r2 = make24349(r2);
      r4 = Reflect.apply(r4, r7, [r2]);
      r2 = r3.incognito;
      if (!(r2)) {
        r7 = env;
        r2 = {};
        r10 = r2;
        r9 = r3;
        r3 = H.spread(r10, r9);
        r1 = false;
        H.own(r2, "loading", r1);
        r3 = [];
        r3[0] = r2;
        r9 = r5.closed;
        r8 = 1;
        r10 = r3;
        r0 = H.append(r10, r9, r8);
        r2 = r3.slice;
        r1 = r7[2];
        r0 = 0;
        r3 = Reflect.apply(r2, r3, [r0, r1]);
      } else {
        r3 = r5.closed;
      }
      r2 = r4.length;
      r0 = 0;
      if (!(r2 === r0)) {
        r2 = r5.activeId;
        if (!(r2 === r6)) {
          r6 = r5.activeId;
        } else {
          r7 = r4.reduce;
          r1 = void 0;
          r2 = make24352(r1);
          r2 = Reflect.apply(r7, r4, [r2]);
          r6 = r2.id;
        }
        r2 = {};
        r10 = r2;
        r9 = r5;
        r7 = H.spread(r10, r9);
        H.own(r2, "tabs", r4);
        H.own(r2, "activeId", r6);
        H.own(r2, "closed", r3);
        return r2;
      }
      r2 = {};
      r10 = r2;
      r9 = r5;
      r5 = H.spread(r10, r9);
      H.own(r2, "tabs", r4);
      r1 = null;
      H.own(r2, "activeId", r1);
      H.own(r2, "closed", r3);
      r3 = "home";
      H.own(r2, "mode", r3);
      return r2;
    }, env);
  }

  // F13368 · restoreClosedTab
  function make13368(env) {
    return H.capture(function restoreClosedTab(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r4 = H.scope(env);
      r5 = arg1;
      r3 = arg2;
      r4[0] = r3;
      r7 = r5.closed;
      r6 = r7.find;
      r3 = make24350(r4);
      r7 = Reflect.apply(r6, r7, [r3]);
      if (!(r7)) {
        return r5;
      }
      r3 = arg3;
      r6 = {};
      r14 = r6;
      r13 = r7;
      r7 = H.spread(r14, r13);
      r7 = r3.toString;
      r0 = 36;
      r11 = Reflect.apply(r7, r3, [r0]);
      r7 = globalThis;
      r9 = H.globalValue("Math");
      r8 = r9.random;
      r9 = Reflect.apply(r8, r9, []);
      r8 = r9.toString;
      r9 = Reflect.apply(r8, r9, [r0]);
      r8 = r9.slice;
      r1 = 8;
      r0 = 2;
      r10 = Reflect.apply(r8, r9, [r0, r1]);
      r7 = H.globalValue("HermesInternal");
      r9 = r7.concat;
      r8 = "-";
      r7 = "tab-";
      r7 = Reflect.apply(r9, r7, [r11, r8, r10]);
      H.own(r6, "id", r7);
      H.own(r6, "lastActiveAt", r3);
      r2 = true;
      H.own(r6, "loading", r2);
      r2 = false;
      H.own(r6, "incognito", r2);
      r3 = {};
      r14 = r3;
      r13 = r5;
      r7 = H.spread(r14, r13);
      r13 = r5.tabs;
      r7 = [];
      r12 = 0;
      r14 = r7;
      r0 = H.append(r14, r13, r12);
      H.own(r7, r0, r6, true);
      H.own(r3, "tabs", r7);
      r6 = r6.id;
      H.own(r3, "activeId", r6);
      r6 = "page";
      H.own(r3, "mode", r6);
      r6 = r5.closed;
      r5 = r6.filter;
      r4 = make24351(r4);
      r4 = Reflect.apply(r5, r6, [r4]);
      H.own(r3, "closed", r4);
      return r3;
    }, env);
  }

  // F13369 · patchTab
  function make13369(env) {
    return H.capture(function patchTab(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r6 = H.scope(env);
      r5 = arg1;
      r7 = arg2;
      r6[0] = r7;
      r9 = r5.tabs;
      r8 = r9.find;
      r7 = make24353(r6);
      r7 = Reflect.apply(r8, r9, [r7]);
      if (!(r7)) {
        return r5;
      }
      r9 = arg3;
      r8 = {};
      r10 = r9.url;
      r2 = void 0;
      if (!(r10 === r2)) {
        r10 = r9.url;
        r8.url = r10;
      }
      r10 = r9.title;
      if (!(r10 === r2)) {
        r10 = r9.title;
        r8.title = r10;
      }
      r10 = r9.favicon;
      if (!(r10 === r2)) {
        r10 = r9.favicon;
        r8.favicon = r10;
      }
      r10 = r9.thumb;
      if (!(r10 === r2)) {
        r10 = r9.thumb;
        r8.thumb = r10;
      }
      r10 = r9.scrollY;
      if (!(r10 === r2)) {
        r10 = r9.scrollY;
        r8.scrollY = r10;
      }
      r10 = r9.lastActiveAt;
      if (!(r10 === r2)) {
        r10 = r9.lastActiveAt;
        r8.lastActiveAt = r10;
      }
      r10 = r9.pinned;
      if (!(r10 === r2)) {
        r10 = r9.pinned;
        r8.pinned = r10;
      }
      r10 = r9.loading;
      if (!(r10 === r2)) {
        r10 = r9.loading;
        r8.loading = r10;
      }
      r10 = r9.desktopUa;
      if (!(r10 === r2)) {
        r10 = r9.desktopUa;
        r8.desktopUa = r10;
      }
      r10 = r9.readerStyle;
      if (!(r10 === r2)) {
        r10 = r9.readerStyle;
        r8.readerStyle = r10;
      }
      r10 = r9.incognito;
      if (!(r10 === r2)) {
        r10 = r9.incognito;
        r8.incognito = r10;
      }
      r10 = r9.groupId;
      if (!(r10 === r2)) {
        r9 = r9.groupId;
        r8.groupId = r9;
      }
      r6[1] = r8;
      r9 = r8.url;
      r0 = r9 === r2;
      if (!(r0)) {
        r10 = r8.url;
        r9 = r7.url;
        r0 = r10 === r9;
      }
      if (r0) {
        r9 = r8.title;
        r1 = r9 === r2;
        if (!(r1)) {
          r10 = r8.title;
          r9 = r7.title;
          r1 = r10 === r9;
        }
        r0 = r1;
      }
      if (r0) {
        r9 = r8.favicon;
        r1 = r9 === r2;
        if (!(r1)) {
          r10 = r8.favicon;
          r9 = r7.favicon;
          r1 = r10 === r9;
        }
        r0 = r1;
      }
      if (r0) {
        r9 = r8.thumb;
        r1 = r9 === r2;
        if (!(r1)) {
          r10 = r8.thumb;
          r9 = r7.thumb;
          r1 = r10 === r9;
        }
        r0 = r1;
      }
      if (r0) {
        r9 = r8.scrollY;
        r1 = r9 === r2;
        if (!(r1)) {
          r10 = r8.scrollY;
          r9 = r7.scrollY;
          r1 = r10 === r9;
        }
        r0 = r1;
      }
      if (r0) {
        r9 = r8.lastActiveAt;
        r1 = r9 === r2;
        if (!(r1)) {
          r10 = r8.lastActiveAt;
          r9 = r7.lastActiveAt;
          r1 = r10 === r9;
        }
        r0 = r1;
      }
      if (r0) {
        r9 = r8.pinned;
        r1 = r9 === r2;
        if (!(r1)) {
          r10 = r8.pinned;
          r9 = r7.pinned;
          r1 = r10 === r9;
        }
        r0 = r1;
      }
      if (r0) {
        r9 = r8.loading;
        r1 = r9 === r2;
        if (!(r1)) {
          r10 = r8.loading;
          r9 = r7.loading;
          r1 = r10 === r9;
        }
        r0 = r1;
      }
      if (r0) {
        r9 = r8.desktopUa;
        r1 = r9 === r2;
        if (!(r1)) {
          r10 = r8.desktopUa;
          r9 = r7.desktopUa;
          r1 = r10 === r9;
        }
        r0 = r1;
      }
      if (r0) {
        r9 = r8.readerStyle;
        r1 = r9 === r2;
        if (!(r1)) {
          r10 = r8.readerStyle;
          r9 = r7.readerStyle;
          r12 = r10.fontSize;
          r11 = r9.fontSize;
          r3 = r12 === r11;
          if (r3) {
            r12 = r10.theme;
            r11 = r9.theme;
            r3 = r12 === r11;
          }
          if (r3) {
            r10 = r10.width;
            r9 = r9.width;
            r3 = r10 === r9;
          }
          r1 = r3;
        }
        r0 = r1;
      }
      if (r0) {
        r9 = r8.incognito;
        r1 = r9 === r2;
        if (!(r1)) {
          r10 = r8.incognito;
          r9 = r7.incognito;
          r1 = r10 === r9;
        }
        r0 = r1;
      }
      if (r0) {
        r9 = r8.groupId;
        r2 = r9 === r2;
        if (!(r2)) {
          r8 = r8.groupId;
          r7 = r7.groupId;
          r2 = r8 === r7;
        }
        r0 = r2;
      }
      if (!(r0)) {
        r8 = r5.tabs;
        r7 = r8.map;
        r6 = make24354(r6);
        r7 = Reflect.apply(r7, r8, [r6]);
        r6 = {};
        r14 = r6;
        r13 = r5;
        r8 = H.spread(r14, r13);
        H.own(r6, "tabs", r7);
        return r6;
      }
      return r5;
    }, env);
  }

  // F13370 · setMode
  function make13370(env) {
    return H.capture(function setMode(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = arg1;
      r3 = arg2;
      r1 = "page";
      if (!(!(r3 === r1))) {
        r2 = H.scope(env);
        r2[0] = r4;
        r5 = r4.activeId;
        r0 = null;
        r1 = null;
        if (r5) {
          r6 = r4.tabs;
          r5 = r6.find;
          r2 = make24337(r2);
          r2 = Reflect.apply(r5, r6, [r2]);
          if (!(!(r2 == r0))) {
            r2 = null;
          }
          r1 = r2;
        }
        if (!(r1)) {
          r2 = r4.mode;
          r5 = "home";
          r1 = r4;
          if (!(r2 === r5)) {
            r2 = {};
            r8 = r2;
            r7 = r4;
            r6 = H.spread(r8, r7);
            H.own(r2, "mode", r5);
            r1 = r2;
          }
          return r1;
        }
      }
      r2 = r4.mode;
      r1 = r4;
      if (!(r2 === r3)) {
        r2 = {};
        r8 = r2;
        r7 = r4;
        r4 = H.spread(r8, r7);
        H.own(r2, "mode", r3);
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F13371 · setOrigin
  function make13371(env) {
    return H.capture(function setOrigin(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      r2 = arg2;
      r1 = r3.origin;
      r0 = r3;
      if (!(r1 === r2)) {
        r1 = {};
        r5 = r1;
        r4 = r3;
        r3 = H.spread(r5, r4);
        H.own(r1, "origin", r2);
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F13372 · clearClosed
  function make13372(env) {
    return H.capture(function clearClosed(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      r1 = r3.closed;
      r2 = r1.length;
      r0 = 0;
      r1 = r3;
      if (!(r2 === r0)) {
        r2 = {};
        r5 = r2;
        r4 = r3;
        r3 = H.spread(r5, r4);
        r3 = [];
        H.own(r2, "closed", r3);
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F13373 · createTabGroup
  function make13373(env) {
    return H.capture(function createTabGroup(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r9 = arguments[3];
      r2 = void 0;
      if (!(!(r9 === r2))) {
        r9 = [];
      }
      r4 = H.scope(env);
      r3 = arg1;
      r6 = arg2;
      r4[0] = r2;
      r4[1] = r2;
      r5 = r6.trim;
      r7 = Reflect.apply(r5, r6, []);
      r5 = "";
      if (!(r7 === r5)) {
        r6 = arg3;
        r5 = r6.toString;
        r0 = 36;
        r12 = Reflect.apply(r5, r6, [r0]);
        r5 = globalThis;
        r8 = H.globalValue("Math");
        r6 = r8.random;
        r8 = Reflect.apply(r6, r8, []);
        r6 = r8.toString;
        r8 = Reflect.apply(r6, r8, [r0]);
        r6 = r8.slice;
        r1 = 8;
        r0 = 2;
        r11 = Reflect.apply(r6, r8, [r0, r1]);
        r6 = H.globalValue("HermesInternal");
        r10 = r6.concat;
        r8 = "-";
        r6 = "group-";
        r8 = Reflect.apply(r10, r6, [r12, r8, r11]);
        r4[0] = r8;
        r5 = H.globalValue("Set");
        r6 = void 0;
        r16 = r6;
        r15 = r9;
        r5 = Reflect.construct(r5, [r15]);
        r5 = H.isObject(r5) ? r5 : r6;
        r4[1] = r5;
        r14 = r3.groups;
        r6 = [];
        r13 = 0;
        r15 = r6;
        r0 = H.append(r15, r14, r13);
        r5 = {id: null, name: null};
        r5.id = r8;
        r5.name = r7;
        H.own(r6, r0, r5, true);
        r7 = r3.tabs;
        r5 = r7.map;
        r4 = make24355(r4);
        r5 = Reflect.apply(r5, r7, [r4]);
        r4 = {};
        r15 = r4;
        r14 = r3;
        r7 = H.spread(r15, r14);
        H.own(r4, "groups", r6);
        H.own(r4, "tabs", r5);
        return r4;
      }
      return r3;
    }, env);
  }

  // F13374 · renameTabGroup
  function make13374(env) {
    return H.capture(function renameTabGroup(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = H.scope(env);
      r0 = arg1;
      r1 = arg2;
      r2[0] = r1;
      r3 = arg3;
      r1 = r3.trim;
      r3 = Reflect.apply(r1, r3, []);
      r2[1] = r3;
      r1 = "";
      if (!(r3 === r1)) {
        r5 = r0.groups;
        r4 = r5.find;
        r1 = make24356(r2);
        r1 = Reflect.apply(r4, r5, [r1]);
        if (r1) {
          r1 = r1.name;
          if (!(r1 === r3)) {
            r1 = {};
            r7 = r1;
            r6 = r0;
            r3 = H.spread(r7, r6);
            r4 = r0.groups;
            r3 = r4.map;
            r2 = make24357(r2);
            r2 = Reflect.apply(r3, r4, [r2]);
            H.own(r1, "groups", r2);
            return r1;
          }
        }
        return r0;
      }
      return r0;
    }, env);
  }

  // F13375 · setTabGroup
  function make13375(env) {
    return H.capture(function setTabGroup(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = H.scope(env);
      r1 = arg1;
      r2 = arg2;
      r3[0] = r2;
      r2 = arg3;
      r3[1] = r2;
      r6 = r1.tabs;
      r5 = r6.find;
      r4 = make24358(r3);
      r4 = Reflect.apply(r5, r6, [r4]);
      if (r4) {
        r4 = r4.groupId;
        if (!(r4 === r2)) {
          r0 = null;
          if (!(r2 === r0)) {
            r5 = r1.groups;
            r4 = r5.some;
            r2 = make24359(r3);
            r2 = Reflect.apply(r4, r5, [r2]);
            if (!(r2)) {
              return r1;
            }
          }
          r2 = {};
          r8 = r2;
          r7 = r1;
          r4 = H.spread(r8, r7);
          r5 = r1.tabs;
          r4 = r5.map;
          r3 = make24360(r3);
          r3 = Reflect.apply(r4, r5, [r3]);
          H.own(r2, "tabs", r3);
          return r2;
        }
      }
      return r1;
    }, env);
  }

  // F13376 · removeTabGroup
  function make13376(env) {
    return H.capture(function removeTabGroup(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = H.scope(env);
      r2 = arg1;
      r0 = arg2;
      r1[0] = r0;
      r4 = r2.groups;
      r3 = r4.some;
      r0 = make24361(r1);
      r0 = Reflect.apply(r3, r4, [r0]);
      if (!(r0)) {
        return r2;
      }
      r0 = {};
      r7 = r0;
      r6 = r2;
      r3 = H.spread(r7, r6);
      r5 = r2.groups;
      r4 = r5.filter;
      r3 = make24362(r1);
      r3 = Reflect.apply(r4, r5, [r3]);
      H.own(r0, "groups", r3);
      r3 = r2.tabs;
      r2 = r3.map;
      r1 = make24363(r1);
      r1 = Reflect.apply(r2, r3, [r1]);
      H.own(r0, "tabs", r1);
      return r0;
    }, env);
  }

  // F24336
  function make24336(env) {
    return H.capture(function fn24336(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r2 = env;
      r3 = arg1;
      r5 = r3.url;
      r4 = r2[0];
      r0 = r5 === r4;
      if (r0) {
        r3 = r3.incognito;
        r2 = r2[1];
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F24337
  function make24337(env) {
    return H.capture(function fn24337(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      const get_activeId = value.activeId;
      return get_id === get_activeId;
    }, env);
  }

  // F24338
  function make24338(env) {
    return H.capture(function fn24338(arg1) {
      return arg1.pinned;
    }, env);
  }

  // F24339
  function make24339(env) {
    return H.capture(function fn24339(arg1) {
      const get_pinned = arg1.pinned;
      return !get_pinned;
    }, env);
  }

  // F24340
  function make24340(env) {
    return H.capture(function fn24340(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = arg1;
      r2 = r1.title;
      r0 = r2.toLowerCase;
      r2 = Reflect.apply(r0, r2, []);
      r0 = r2.includes;
      r3 = env;
      r3 = r3[0];
      r0 = Reflect.apply(r0, r2, [r3]);
      if (!(r0)) {
        r2 = r1.url;
        r1 = r2.toLowerCase;
        r2 = Reflect.apply(r1, r2, []);
        r1 = r2.includes;
        r0 = Reflect.apply(r1, r2, [r3]);
      }
      return r0;
    }, env);
  }

  // F24341
  function make24341(env) {
    return H.capture(function fn24341(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id === value;
    }, env);
  }

  // F24342
  function make24342(env) {
    return H.capture(function fn24342(arg1, arg2) {
      const value = env[3];
      return value(arg1, arg2);
    }, env);
  }

  // F24343
  function make24343(env) {
    return H.capture(function fn24343(arg1) {
      const value = env[0];
      const get_has = value.has;
      const get_id = arg1.id;
      const value2 = Reflect.apply(get_has, value, [get_id]);
      return !value2;
    }, env);
  }

  // F24344
  function make24344(env) {
    return H.capture(function fn24344(arg1) {
      return arg1.id;
    }, env);
  }

  // F24345
  function make24345(env) {
    return H.capture(function fn24345(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id === value;
    }, env);
  }

  // F24346
  function make24346(env) {
    return H.capture(function fn24346(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = arg1;
      r4 = r3.id;
      r1 = r2[0];
      r0 = r3;
      if (!(!(r4 === r1))) {
        r1 = {};
        r6 = r1;
        r5 = r3;
        r3 = H.spread(r6, r5);
        r2 = r2[1];
        H.own(r1, "lastActiveAt", r2);
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F24347
  function make24347(env) {
    return H.capture(function fn24347(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id === value;
    }, env);
  }

  // F24348
  function make24348(env) {
    return H.capture(function fn24348(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id === value;
    }, env);
  }

  // F24349
  function make24349(env) {
    return H.capture(function fn24349(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id !== value;
    }, env);
  }

  // F24350
  function make24350(env) {
    return H.capture(function fn24350(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id === value;
    }, env);
  }

  // F24351
  function make24351(env) {
    return H.capture(function fn24351(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id !== value;
    }, env);
  }

  // F24352
  function make24352(env) {
    return H.capture(function fn24352(arg1, arg2) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r1 = arg2;
      r3 = r1.lastActiveAt;
      r2 = r0.lastActiveAt;
      if (!(!(r3 > r2))) {
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F24353
  function make24353(env) {
    return H.capture(function fn24353(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id === value;
    }, env);
  }

  // F24354
  function make24354(env) {
    return H.capture(function fn24354(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = arg1;
      r4 = r3.id;
      r1 = r2[0];
      r0 = r3;
      if (!(!(r4 === r1))) {
        r1 = {};
        r6 = r1;
        r5 = r3;
        r3 = H.spread(r6, r5);
        r5 = r2[1];
        r6 = r1;
        r2 = H.spread(r6, r5);
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F24355
  function make24355(env) {
    return H.capture(function fn24355(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = arg1;
      r4 = r2[1];
      r1 = r4.has;
      r0 = r3.id;
      r1 = Reflect.apply(r1, r4, [r0]);
      r0 = r3;
      if (r1) {
        r1 = {};
        r6 = r1;
        r5 = r3;
        r3 = H.spread(r6, r5);
        r2 = r2[0];
        H.own(r1, "groupId", r2);
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F24356
  function make24356(env) {
    return H.capture(function fn24356(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id === value;
    }, env);
  }

  // F24357
  function make24357(env) {
    return H.capture(function fn24357(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = arg1;
      r4 = r3.id;
      r1 = r2[0];
      r0 = r3;
      if (!(!(r4 === r1))) {
        r1 = {};
        r6 = r1;
        r5 = r3;
        r3 = H.spread(r6, r5);
        r2 = r2[1];
        H.own(r1, "name", r2);
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F24358
  function make24358(env) {
    return H.capture(function fn24358(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id === value;
    }, env);
  }

  // F24359
  function make24359(env) {
    return H.capture(function fn24359(arg1) {
      const get_id = arg1.id;
      const value = env[1];
      return get_id === value;
    }, env);
  }

  // F24360
  function make24360(env) {
    return H.capture(function fn24360(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = arg1;
      r4 = r3.id;
      r1 = r2[0];
      r0 = r3;
      if (!(!(r4 === r1))) {
        r1 = {};
        r6 = r1;
        r5 = r3;
        r3 = H.spread(r6, r5);
        r2 = r2[1];
        H.own(r1, "groupId", r2);
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F24361
  function make24361(env) {
    return H.capture(function fn24361(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id === value;
    }, env);
  }

  // F24362
  function make24362(env) {
    return H.capture(function fn24362(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id !== value;
    }, env);
  }

  // F24363
  function make24363(env) {
    return H.capture(function fn24363(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arg1;
      r4 = r3.groupId;
      r1 = env;
      r2 = r1[0];
      r1 = r3;
      if (!(!(r4 === r2))) {
        r2 = {};
        r6 = r2;
        r5 = r3;
        r3 = H.spread(r6, r5);
        r0 = null;
        H.own(r2, "groupId", r0);
        r1 = r2;
      }
      return r1;
    }, env);
  }

  return make1891(void 0);
};
