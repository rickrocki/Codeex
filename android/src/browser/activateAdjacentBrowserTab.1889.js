// Metro 1889 · activateAdjacentBrowserTab
module.exports = function(H) {
  // F1890
  function make1890(env) {
    return H.capture(function module1889(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[10] = make13322(void 0);
      scope[11] = make13323(scope);
      scope[12] = make13326(scope);
      scope[13] = make13351(scope);
      scope[14] = make13352(scope);
      scope[15] = make13355(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.activateAdjacentBrowserTab = make13339(scope);
      exports.activateBrowserTab = make13338(scope);
      exports.clearBrowserSelection = make13334(scope);
      exports.clearClosedTabs = make13341(scope);
      exports.closeAllBrowserTabs = make13328(scope);
      exports.closeBrowser = make13354(scope);
      exports.closeBrowserTab = make13329(scope);
      exports.closeBrowserTabsByIds = make13335(scope);
      exports.closeOtherTabsExcept = make13336(scope);
      exports.createBrowserTabGroup = make13343(scope);
      exports.deleteBrowserTabGroup = make13346(scope);
      exports.flushBrowser = make13353(scope);
      exports.getBrowserSelection = make13330(scope);
      exports.getBrowserSnapshot = make13324(scope);
      exports.moveBrowserTabToGroup = make13345(scope);
      exports.openBrowserTab = make13327(scope);
      exports.renameBrowserTabGroup = make13344(scope);
      exports.restoreBrowser = make13350(scope);
      exports.restoreClosedBrowserTab = make13342(scope);
      exports.setBrowserSelection = make13333(scope);
      exports.showBrowserHome = make13347(scope);
      exports.showBrowserPage = make13349(scope);
      exports.showBrowserTabs = make13348(scope);
      exports.subscribeBrowser = make13325(scope);
      exports.subscribeBrowserSelection = make13331(scope);
      exports.toggleBrowserTabPinned = make13337(scope);
      exports.toggleBrowserTabSelected = make13332(scope);
      exports.updateBrowserTab = make13340(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = {tabs: null, activeId: null, mode: "home", closed: null, origin: "rail", groups: null};
      const value6 = [];
      value5.tabs = value6;
      const value7 = [];
      value5.closed = value7;
      const value8 = [];
      value5.groups = value8;
      scope[3] = value5;
      const value9 = dependencies[2];
      const imported3 = metroRequire(value9);
      const get_snapshotOf = imported3.snapshotOf;
      const value10 = get_snapshotOf(value5);
      scope[4] = value10;
      scope[5] = false;
      scope[6] = null;
      const global_Set = H.globalValue("Set");
      const value11 = Reflect.construct(global_Set, []);
      const value12 = H.isObject(value11) ? value11 : void 0;
      scope[7] = value12;
      const value13 = [];
      scope[8] = value13;
      const global_Set2 = H.globalValue("Set");
      const value14 = Reflect.construct(global_Set2, []);
      const value15 = H.isObject(value14) ? value14 : void 0;
      scope[9] = value15;
      return void 0;
    }, env);
  }

  // F13322 · sameIds
  function make13322(env) {
    return H.capture(function sameIds(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = H.scope(env);
      r3 = arg1;
      r0 = arg2;
      r1[0] = r0;
      r2 = r3.length;
      r0 = r0.length;
      r0 = r2 === r0;
      if (r0) {
        r2 = r3.every;
        r1 = make24327(r1);
        r0 = Reflect.apply(r2, r3, [r1]);
      }
      return r0;
    }, env);
  }

  // F13323 · publishSelection
  function make13323(env) {
    return H.capture(function publishSelection(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r3 = arg1;
              r2 = r3.filter;
              r0 = make24328(r1);
              r2 = Reflect.apply(r2, r3, [r0]);
              r4 = r1[10];
              r3 = r1[8];
              r0 = void 0;
              r3 = Reflect.apply(r4, r0, [r2, r3]);
              if (r3) { block = 83; continue; }
              r1[8] = r2;
              r3 = r1[9];
              r1 = r3;
              r2 = H.begin(r1);
            case 54:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 81; continue; }
              handler = 74;
              r3 = Reflect.apply(r3, r0, []);
              block = 54; continue;
            case 74:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 81:
              handler = -1;
              return r0;
            case 83:
              handler = -1;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F13324 · getBrowserSnapshot
  function make13324(env) {
    return H.capture(function getBrowserSnapshot() {
      return env[4];
    }, env);
  }

  // F13325 · subscribeBrowser
  function make13325(env) {
    return H.capture(function subscribeBrowser(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[7];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make24329(scope);
    }, env);
  }

  // F13326 · publish
  function make13326(env) {
    return H.capture(function publish(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = arguments[1];
              r0 = void 0;
              if (!(r5 === r0)) { block = 11; continue; }
              r5 = true;
            case 11:
              handler = -1;
              r1 = env;
              r3 = arg1;
              r1[3] = r3;
              r4 = r1[0];
              r2 = r1[1];
              r6 = r2[2];
              r6 = Reflect.apply(r4, r0, [r6]);
              r6 = r6.snapshotOf;
              r6 = Reflect.apply(r6, r0, [r3]);
              r1[4] = r6;
              r7 = r1[11];
              r6 = r1[8];
              r6 = Reflect.apply(r7, r0, [r6]);
              if (!r5) { block = 89; continue; }
              r2 = r2[3];
              r2 = Reflect.apply(r4, r0, [r2]);
              r2 = r2.queueBrowserPersist;
              r2 = Reflect.apply(r2, r0, [r3]);
            case 89:
              handler = -1;
              r3 = r1[7];
              r1 = r3;
              r2 = H.begin(r1);
            case 99:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 126; continue; }
              handler = 119;
              r3 = Reflect.apply(r3, r0, []);
              block = 99; continue;
            case 119:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 126:
              handler = -1;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F13327 · openBrowserTab
  function make13327(env) {
    return H.capture(function openBrowserTab(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      r5 = arg1;
      r8 = arg2;
      r4 = r5.trim;
      r12 = Reflect.apply(r4, r5, []);
      r3 = null;
      r2 = r8 == r3;
      r0 = void 0;
      r7 = void 0;
      if (!(r2)) {
        r7 = r8.activate;
      }
      r2 = r8 == r3;
      r6 = void 0;
      if (!(r2)) {
        r6 = r8.incognito;
      }
      r4 = env;
      r1 = true;
      r4[5] = r1;
      r5 = "";
      if (!(r12 === r5)) {
        r2 = false;
        r2 = r7 !== r2;
        r1 = r6 === r1;
        r9 = r4[0];
        r7 = r4[1];
        r6 = r7[2];
        r6 = Reflect.apply(r9, r0, [r6]);
        r10 = r6.tabForUrl;
        r6 = r4[3];
        r6 = Reflect.apply(r10, r0, [r6, r12, r1]);
        if (!(r6)) {
          r10 = r7[2];
          r10 = Reflect.apply(r9, r0, [r10]);
          r11 = r10.createTab;
          r10 = globalThis;
          r13 = H.globalValue("Date");
          r10 = r13.now;
          r10 = Reflect.apply(r10, r13, []);
          r10 = Reflect.apply(r11, r0, [r12, r10, r1]);
          r11 = r7[2];
          r11 = Reflect.apply(r9, r0, [r11]);
          r12 = r11.addTab;
          r11 = r4[3];
          r14 = Reflect.apply(r12, r0, [r11, r10, r2]);
          r1 = r8 == r3;
          r11 = void 0;
          if (!(r1)) {
            r11 = r8.origin;
          }
          r12 = r14;
          if (r11) {
            r11 = r7[2];
            r11 = Reflect.apply(r9, r0, [r11]);
            r13 = r11.setOrigin;
            r11 = r8.origin;
            r12 = Reflect.apply(r13, r0, [r14, r11]);
          }
          r11 = r4[12];
          r1 = Reflect.apply(r11, r0, [r12]);
          r10 = r10.id;
          return r10;
        }
        r12 = r4[3];
        r1 = r8 == r3;
        r10 = void 0;
        if (!(r1)) {
          r10 = r8.origin;
        }
        r11 = r12;
        if (r10) {
          r10 = r7[2];
          r10 = Reflect.apply(r9, r0, [r10]);
          r10 = r10.setOrigin;
          r8 = r8.origin;
          r11 = Reflect.apply(r10, r0, [r12, r8]);
        }
        r8 = r11;
        if (r2) {
          r7 = r7[2];
          r7 = Reflect.apply(r9, r0, [r7]);
          r10 = r7.focusTab;
          r9 = r6.id;
          r7 = globalThis;
          r12 = H.globalValue("Date");
          r7 = r12.now;
          r7 = Reflect.apply(r7, r12, []);
          r8 = Reflect.apply(r10, r0, [r11, r9, r7]);
        }
        r7 = r4[3];
        if (!(r8 === r7)) {
          r7 = r4[12];
          r0 = Reflect.apply(r7, r0, [r8]);
        }
        r6 = r6.id;
        return r6;
      }
      r4 = r4[3];
      r4 = r4.activeId;
      if (!(!(r4 == r3))) {
        r4 = r5;
      }
      return r4;
    }, env);
  }

  // F13328 · closeAllBrowserTabs
  function make13328(env) {
    return H.capture(function closeAllBrowserTabs() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r1 = true;
            r5[5] = r1;
            r3 = r5[3];
            r3 = r3.tabs;
            r3 = r3.length;
            r0 = 0;
            if (!(r3 === r0)) { block = 82; continue; }
            r3 = r5[3];
            r3 = r3.activeId;
            r1 = null;
            if (!(r3 === r1)) { block = 82; continue; }
            r3 = r5[3];
            r4 = r3.mode;
            r3 = "home";
            if (!(r4 === r3)) { block = 82; continue; }
            r3 = r5[3];
            r3 = r3.groups;
            r3 = r3.length;
            if (r3 === r0) { block = 146; continue; }
          case 82:
            r4 = r5[12];
            r3 = {};
            r6 = r5[3];
            r7 = r3;
            r5 = H.spread(r7, r6);
            r5 = [];
            H.own(r3, "tabs", r5);
            r1 = null;
            H.own(r3, "activeId", r1);
            r5 = "home";
            H.own(r3, "mode", r5);
            r5 = [];
            H.own(r3, "groups", r5);
            r1 = void 0;
            r2 = Reflect.apply(r4, r1, [r3]);
            return r1;
          case 146:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F13329 · closeBrowserTab
  function make13329(env) {
    return H.capture(function closeBrowserTab(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r0 = true;
      r2[5] = r0;
      r4 = r2[0];
      r3 = r2[1];
      r3 = r3[2];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r5 = r3.removeTab;
      r4 = r2[3];
      r3 = arg1;
      r3 = Reflect.apply(r5, r0, [r4, r3]);
      r4 = r2[3];
      if (!(r3 === r4)) {
        r2 = r2[12];
        r1 = Reflect.apply(r2, r0, [r3]);
      }
      return r0;
    }, env);
  }

  // F13330 · getBrowserSelection
  function make13330(env) {
    return H.capture(function getBrowserSelection() {
      return env[8];
    }, env);
  }

  // F13331 · subscribeBrowserSelection
  function make13331(env) {
    return H.capture(function subscribeBrowserSelection(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[9];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make24330(scope);
    }, env);
  }

  // F13332 · toggleBrowserTabSelected
  function make13332(env) {
    return H.capture(function toggleBrowserTabSelected(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r7 = env;
      r5 = H.scope(null);
      r6 = arg1;
      r5[0] = r6;
      r3 = r7[3];
      r8 = r3.tabs;
      r4 = r8.some;
      r3 = make24331(r5);
      r3 = Reflect.apply(r4, r8, [r3]);
      if (!(r3)) {
        r1 = void 0;
        return r1;
      }
      r4 = r7[11];
      r8 = r7[8];
      r3 = r8.includes;
      r3 = Reflect.apply(r3, r8, [r6]);
      r7 = r7[8];
      if (!(r3)) {
        r3 = [];
        r9 = 0;
        r11 = r3;
        r10 = r7;
        r0 = H.append(r11, r10, r9);
        H.own(r3, r0, r6, true);
      } else {
        r6 = r7.filter;
        r5 = make24332(r5);
        r3 = Reflect.apply(r6, r7, [r5]);
      }
      r1 = void 0;
      r2 = Reflect.apply(r4, r1, [r3]);
      return r1;
    }, env);
  }

  // F13333 · setBrowserSelection
  function make13333(env) {
    return H.capture(function setBrowserSelection(arg1) {
      const value = env[11];
      const value2 = [];
      H.append(value2, arg1, 0);
      value(value2);
      return void 0;
    }, env);
  }

  // F13334 · clearBrowserSelection
  function make13334(env) {
    return H.capture(function clearBrowserSelection() {
      const value = env[11];
      const value2 = [];
      value(value2);
      return void 0;
    }, env);
  }

  // F13335 · closeBrowserTabsByIds
  function make13335(env) {
    return H.capture(function closeBrowserTabsByIds(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = env;
      r7 = arg1;
      r1 = true;
      r3[5] = r1;
      r4 = r7.length;
      r0 = 0;
      if (!(r4 === r0)) {
        r5 = r3[12];
        r6 = r3[0];
        r4 = r3[1];
        r4 = r4[2];
        r1 = void 0;
        r4 = Reflect.apply(r6, r1, [r4]);
        r6 = r4.removeTabs;
        r4 = r3[3];
        r4 = Reflect.apply(r6, r1, [r4, r7]);
        r2 = Reflect.apply(r5, r1, [r4]);
        r4 = r3[11];
        r3 = [];
        r2 = Reflect.apply(r4, r1, [r3]);
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F13336 · closeOtherTabsExcept
  function make13336(env) {
    return H.capture(function closeOtherTabsExcept(arg1) {
      env[5] = true;
      const value = env[12];
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[2];
      const value5 = value2(value4);
      const get_removeOtherTabs = value5.removeOtherTabs;
      const value6 = env[3];
      const value7 = get_removeOtherTabs(value6, arg1);
      value(value7);
      const value8 = env[11];
      const value9 = [];
      value8(value9);
      return void 0;
    }, env);
  }

  // F13337 · toggleBrowserTabPinned
  function make13337(env) {
    return H.capture(function toggleBrowserTabPinned(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r0 = true;
      r2[5] = r0;
      r4 = r2[0];
      r3 = r2[1];
      r3 = r3[2];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r5 = r3.togglePinned;
      r4 = r2[3];
      r3 = arg1;
      r3 = Reflect.apply(r5, r0, [r4, r3]);
      r4 = r2[3];
      if (!(r3 === r4)) {
        r2 = r2[12];
        r1 = Reflect.apply(r2, r0, [r3]);
      }
      return r0;
    }, env);
  }

  // F13338 · activateBrowserTab
  function make13338(env) {
    return H.capture(function activateBrowserTab(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r0 = true;
      r2[5] = r0;
      r4 = r2[0];
      r3 = r2[1];
      r3 = r3[2];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r6 = r3.focusTab;
      r5 = r2[3];
      r3 = globalThis;
      r4 = H.globalValue("Date");
      r3 = r4.now;
      r4 = Reflect.apply(r3, r4, []);
      r3 = arg1;
      r3 = Reflect.apply(r6, r0, [r5, r3, r4]);
      r4 = r2[3];
      if (!(r3 === r4)) {
        r2 = r2[12];
        r1 = Reflect.apply(r2, r0, [r3]);
      }
      return r0;
    }, env);
  }

  // F13339 · activateAdjacentBrowserTab
  function make13339(env) {
    return H.capture(function activateAdjacentBrowserTab(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r6 = env;
      r3 = r6[3];
      r3 = r3.activeId;
      r1 = null;
      if (!(r3 === r1)) {
        r8 = r6[0];
        r7 = r6[1];
        r3 = r7[2];
        r1 = void 0;
        r3 = Reflect.apply(r8, r1, [r3]);
        r4 = r3.tabsInDisplayOrder;
        r3 = r6[3];
        r3 = r3.tabs;
        r5 = Reflect.apply(r4, r1, [r3]);
        r3 = r5.length;
        r0 = 2;
        if (!(r3 < r0)) {
          r4 = r5.findIndex;
          r3 = make24333(r6);
          r4 = Reflect.apply(r4, r5, [r3]);
          r0 = 0;
          if (!(r4 < r0)) {
            r3 = arg1;
            r3 = r4 + r3;
            if (!(r3 < r0)) {
              r4 = r5.length;
              if (!(r3 >= r4)) {
                r2 = true;
                r6[5] = r2;
                r4 = r6[12];
                r7 = r7[2];
                r7 = Reflect.apply(r8, r1, [r7]);
                r7 = r7.focusTab;
                r6 = r6[3];
                r3 = r5[r3];
                r5 = r3.id;
                r3 = globalThis;
                r8 = H.globalValue("Date");
                r3 = r8.now;
                r3 = Reflect.apply(r3, r8, []);
                r3 = Reflect.apply(r7, r1, [r6, r5, r3]);
                r2 = Reflect.apply(r4, r1, [r3]);
                return r1;
              }
            }
            return r1;
          }
          return r1;
        }
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F13340 · updateBrowserTab
  function make13340(env) {
    return H.capture(function updateBrowserTab(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r0 = true;
      r2[5] = r0;
      r4 = r2[0];
      r3 = r2[1];
      r3 = r3[2];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r6 = r3.patchTab;
      r5 = r2[3];
      r4 = arg2;
      r3 = arg1;
      r3 = Reflect.apply(r6, r0, [r5, r3, r4]);
      r4 = r2[3];
      if (!(r3 === r4)) {
        r2 = r2[12];
        r1 = Reflect.apply(r2, r0, [r3]);
      }
      return r0;
    }, env);
  }

  // F13341 · clearClosedTabs
  function make13341(env) {
    return H.capture(function clearClosedTabs() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r0 = true;
      r2[5] = r0;
      r4 = r2[0];
      r3 = r2[1];
      r3 = r3[2];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r4 = r3.clearClosed;
      r3 = r2[3];
      r3 = Reflect.apply(r4, r0, [r3]);
      r4 = r2[3];
      if (!(r3 === r4)) {
        r2 = r2[12];
        r1 = Reflect.apply(r2, r0, [r3]);
      }
      return r0;
    }, env);
  }

  // F13342 · restoreClosedBrowserTab
  function make13342(env) {
    return H.capture(function restoreClosedBrowserTab(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r0 = true;
      r2[5] = r0;
      r4 = r2[0];
      r3 = r2[1];
      r3 = r3[2];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r6 = r3.restoreClosedTab;
      r5 = r2[3];
      r3 = globalThis;
      r4 = H.globalValue("Date");
      r3 = r4.now;
      r4 = Reflect.apply(r3, r4, []);
      r3 = arg1;
      r3 = Reflect.apply(r6, r0, [r5, r3, r4]);
      r4 = r2[3];
      if (!(r3 === r4)) {
        r2 = r2[12];
        r1 = Reflect.apply(r2, r0, [r3]);
      }
      return r0;
    }, env);
  }

  // F13343 · createBrowserTabGroup
  function make13343(env) {
    return H.capture(function createBrowserTabGroup(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r7 = arguments[1];
      r0 = void 0;
      if (!(!(r7 === r0))) {
        r7 = [];
      }
      r2 = env;
      r11 = arg1;
      r1 = true;
      r2[5] = r1;
      r4 = r2[0];
      r3 = r2[1];
      r3 = r3[2];
      r3 = Reflect.apply(r4, r0, [r3]);
      r5 = r3.createTabGroup;
      r12 = r2[3];
      r3 = globalThis;
      r8 = H.globalValue("Date");
      r3 = r8.now;
      r10 = Reflect.apply(r3, r8, []);
      r13 = void 0;
      r9 = r7;
      r3 = Reflect.apply(r5, r13, [r12, r11, r10, r9]);
      r4 = r2[3];
      if (!(r3 === r4)) {
        r2 = r2[12];
        r1 = Reflect.apply(r2, r0, [r3]);
      }
      return r0;
    }, env);
  }

  // F13344 · renameBrowserTabGroup
  function make13344(env) {
    return H.capture(function renameBrowserTabGroup(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r0 = true;
      r2[5] = r0;
      r4 = r2[0];
      r3 = r2[1];
      r3 = r3[2];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r6 = r3.renameTabGroup;
      r5 = r2[3];
      r4 = arg2;
      r3 = arg1;
      r3 = Reflect.apply(r6, r0, [r5, r3, r4]);
      r4 = r2[3];
      if (!(r3 === r4)) {
        r2 = r2[12];
        r1 = Reflect.apply(r2, r0, [r3]);
      }
      return r0;
    }, env);
  }

  // F13345 · moveBrowserTabToGroup
  function make13345(env) {
    return H.capture(function moveBrowserTabToGroup(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r0 = true;
      r2[5] = r0;
      r4 = r2[0];
      r3 = r2[1];
      r3 = r3[2];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r6 = r3.setTabGroup;
      r5 = r2[3];
      r4 = arg2;
      r3 = arg1;
      r3 = Reflect.apply(r6, r0, [r5, r3, r4]);
      r4 = r2[3];
      if (!(r3 === r4)) {
        r2 = r2[12];
        r1 = Reflect.apply(r2, r0, [r3]);
      }
      return r0;
    }, env);
  }

  // F13346 · deleteBrowserTabGroup
  function make13346(env) {
    return H.capture(function deleteBrowserTabGroup(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r0 = true;
      r2[5] = r0;
      r4 = r2[0];
      r3 = r2[1];
      r3 = r3[2];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r5 = r3.removeTabGroup;
      r4 = r2[3];
      r3 = arg1;
      r3 = Reflect.apply(r5, r0, [r4, r3]);
      r4 = r2[3];
      if (!(r3 === r4)) {
        r2 = r2[12];
        r1 = Reflect.apply(r2, r0, [r3]);
      }
      return r0;
    }, env);
  }

  // F13347 · showBrowserHome
  function make13347(env) {
    return H.capture(function showBrowserHome() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r0 = true;
      r2[5] = r0;
      r4 = r2[0];
      r3 = r2[1];
      r3 = r3[2];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r5 = r3.setMode;
      r4 = r2[3];
      r3 = "home";
      r3 = Reflect.apply(r5, r0, [r4, r3]);
      r4 = r2[3];
      if (!(r3 === r4)) {
        r2 = r2[12];
        r1 = Reflect.apply(r2, r0, [r3]);
      }
      return r0;
    }, env);
  }

  // F13348 · showBrowserTabs
  function make13348(env) {
    return H.capture(function showBrowserTabs() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r0 = true;
      r2[5] = r0;
      r4 = r2[0];
      r3 = r2[1];
      r3 = r3[2];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r5 = r3.setMode;
      r4 = r2[3];
      r3 = "tabs";
      r3 = Reflect.apply(r5, r0, [r4, r3]);
      r4 = r2[3];
      if (!(r3 === r4)) {
        r2 = r2[12];
        r1 = Reflect.apply(r2, r0, [r3]);
      }
      return r0;
    }, env);
  }

  // F13349 · showBrowserPage
  function make13349(env) {
    return H.capture(function showBrowserPage() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r0 = true;
      r2[5] = r0;
      r4 = r2[0];
      r3 = r2[1];
      r3 = r3[2];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r5 = r3.setMode;
      r4 = r2[3];
      r3 = "page";
      r3 = Reflect.apply(r5, r0, [r4, r3]);
      r4 = r2[3];
      if (!(r3 === r4)) {
        r2 = r2[12];
        r1 = Reflect.apply(r2, r0, [r3]);
      }
      return r0;
    }, env);
  }

  // F13350 · restoreBrowser
  function make13350(env) {
    return H.capture(function restoreBrowser() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r3 = env;
      r1 = r3[6];
      if (!(r1)) {
        r2 = r3[13];
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, []);
        r3[6] = r2;
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F13351 · runRestore
  function make13351(env) {
    return H.capture(function runRestore() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[14];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F13352 · _runRestore
  function make13352(env) {
    return H.capture(function _runRestore() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24334(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[14] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F13353 · flushBrowser
  function make13353(env) {
    return H.capture(function flushBrowser() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_flushBrowserPersist = value4.flushBrowserPersist;
      const value5 = env[3];
      return get_flushBrowserPersist(value5);
    }, env);
  }

  // F13354 · closeBrowser
  function make13354(env) {
    return H.capture(function closeBrowser() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[15];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F13355 · _closeBrowser
  function make13355(env) {
    return H.capture(function _closeBrowser() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24335(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[15] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F24327
  function make24327(env) {
    return H.capture(function fn24327(arg1, arg2) {
      const value = env[0];
      const value2 = value[arg2];
      return arg1 === value2;
    }, env);
  }

  // F24328
  function make24328(env) {
    return H.capture(function fn24328(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const value = env[3];
      const get_tabs = value.tabs;
      const get_some = get_tabs.some;
      const value2 = make32688(scope);
      return Reflect.apply(get_some, get_tabs, [value2]);
    }, env);
  }

  // F24329
  function make24329(env) {
    return H.capture(function fn24329() {
      const get_p = env.p;
      const value = get_p[7];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F24330
  function make24330(env) {
    return H.capture(function fn24330() {
      const get_p = env.p;
      const value = get_p[9];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F24331
  function make24331(env) {
    return H.capture(function fn24331(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id === value;
    }, env);
  }

  // F24332
  function make24332(env) {
    return H.capture(function fn24332(arg1) {
      const value = env[0];
      return arg1 !== value;
    }, env);
  }

  // F24333
  function make24333(env) {
    return H.capture(function fn24333(arg1) {
      const get_id = arg1.id;
      const value = env[3];
      const get_activeId = value.activeId;
      return get_id === get_activeId;
    }, env);
  }

  // F24334
  function make24334(env) {
    return H.capture(function fn24334() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      scope[2] = 0;
      return H.generator(make32689(scope));
    }, env);
  }

  // F24335
  function make24335(env) {
    return H.capture(function fn24335() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      return H.generator(make32690(scope));
    }, env);
  }

  // F32688
  function make32688(env) {
    return H.capture(function fn32688(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id === value;
    }, env);
  }

  // F32689 · ?anon_0_
  function make32689(env) {
    return H.capture(function fn32689() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 388; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = env.p;
              r10 = null;
              r9 = void 0;
              r8 = false;
              if (r6 === r7) { block = 354; continue; }
            case 53:
              handler = 326;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[3];
              if (r12 === r6) { block = 214; continue; }
              if (r5 === r6) { block = 129; continue; }
              if (r3 === r5) { block = 120; continue; }
              if (r3 === r4) { block = 97; continue; }
              r6 = r1[0];
              r6[0] = r0;
              r1[2] = r12;
              block = 144; continue;
            case 97:
              handler = 326;
              r1[2] = r12;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 120:
              handler = 326;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 129:
              handler = 326;
              r13 = r1[0];
              r1[2] = r12;
              r13[0] = r10;
              r6 = r13;
            case 144:
              handler = 326;
              r13 = r6[0];
              if (!r13) { block = 195; continue; }
              r13 = r1[1];
              r14 = r13[5];
              if (r14) { block = 195; continue; }
              r13 = r13[12];
              r6 = r6[0];
              r6 = Reflect.apply(r13, r9, [r6, r8]);
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 195:
              handler = 326;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 214:
              handler = 326;
              if (r3 === r5) { block = 317; continue; }
              if (r3 === r4) { block = 298; continue; }
              r1[1] = r11;
              r6 = H.scope(null);
              r1[0] = r6;
              r6[0] = r10;
              r1[2] = r5;
              r13 = r11[0];
              r6 = r11[1];
              r6 = r6[3];
              r6 = Reflect.apply(r13, r9, [r6]);
              r6 = r6.readBrowserSession;
              r13 = Reflect.apply(r6, r9, []);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r13;
              return r6;
            case 298:
              handler = 326;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 317:
              handler = 326;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 326:
              handler = -1;
              r6 = caught;
              r13 = r1[2];
              if (r12 === r13) { block = 345; continue; }
              r1[3] = r5;
              block = 53; continue;
            case 345:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 354:
              handler = -1;
              if (r3 === r5) { block = 386; continue; }
              if (r3 === r4) { block = 374; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 374:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 386:
              handler = -1;
              throw r0;
            case 388:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r16 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r16);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32690 · ?anon_0_
  function make32690(env) {
    return H.capture(function fn32690() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[0];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 345; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 308; continue; }
              handler = 297;
              r2 = r4;
              r1[0] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 297;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 297;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 114:
              handler = 297;
              r5 = 1;
              if (r3 === r5) { block = 288; continue; }
              if (r3 === r4) { block = 269; continue; }
              r7 = env.p;
              r8 = true;
              r7[5] = r8;
              r11 = r7[12];
              r10 = {};
              r12 = r7[3];
              r13 = r10;
              r8 = H.spread(r13, r12);
              r8 = [];
              H.own(r10, "tabs", r8);
              r8 = null;
              H.own(r10, "activeId", r8);
              r8 = "home";
              H.own(r10, "mode", r8);
              r8 = [];
              H.own(r10, "closed", r8);
              r8 = [];
              H.own(r10, "groups", r8);
              r9 = false;
              r8 = void 0;
              r9 = Reflect.apply(r11, r8, [r10, r9]);
              r9 = r7[0];
              r7 = r7[1];
              r7 = r7[3];
              r7 = Reflect.apply(r9, r8, [r7]);
              r7 = r7.clearBrowserSession;
              r7 = Reflect.apply(r7, r8, []);
              r1[1] = r5;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 269:
              handler = 297;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 288:
              handler = 297;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 297:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 308:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 343; continue; }
              if (r3 === r4) { block = 331; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 331:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 343:
              handler = -1;
              throw r0;
            case 345:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r13 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r13);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make1890(void 0);
};
