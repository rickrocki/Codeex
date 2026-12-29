// Metro 1892 · clearBrowserSession
module.exports = function(H) {
  // F1893
  function make1893(env) {
    return H.capture(function module1892(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[9] = make13381(void 0);
      scope[10] = make13382(scope);
      scope[11] = make13387(scope);
      scope[12] = make13388(void 0);
      scope[13] = make13389(scope);
      scope[14] = make13390(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.BROWSER_STORAGE_KEY = void 0;
      exports.clearBrowserSession = make13385(scope);
      exports.flushBrowserPersist = make13384(scope);
      exports.queueBrowserPersist = make13383(scope);
      exports.readBrowserSession = make13386(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value7;
      exports.BROWSER_STORAGE_KEY = "dsh.browser.session.v1";
      scope[4] = "dsh.browser.session.v1";
      scope[5] = 500;
      scope[6] = null;
      scope[7] = null;
      const global_Promise = H.globalValue("Promise");
      const get_resolve = global_Promise.resolve;
      const value8 = Reflect.apply(get_resolve, global_Promise, []);
      scope[8] = value8;
      return void 0;
    }, env);
  }

  // F13381 · tabRecord
  function make13381(env) {
    return H.capture(function tabRecord(arg1) {
      const value = {id: null, url: null, title: null, favicon: null, scrollY: null, lastActiveAt: null, pinned: null, desktopUa: null, readerStyle: null, groupId: null};
      const get_id = arg1.id;
      value.id = get_id;
      const get_url = arg1.url;
      value.url = get_url;
      const get_title = arg1.title;
      value.title = get_title;
      const get_favicon = arg1.favicon;
      value.favicon = get_favicon;
      const get_scrollY = arg1.scrollY;
      value.scrollY = get_scrollY;
      const get_lastActiveAt = arg1.lastActiveAt;
      value.lastActiveAt = get_lastActiveAt;
      const get_pinned = arg1.pinned;
      value.pinned = get_pinned;
      const get_desktopUa = arg1.desktopUa;
      value.desktopUa = get_desktopUa;
      const get_readerStyle = arg1.readerStyle;
      value.readerStyle = get_readerStyle;
      const get_groupId = arg1.groupId;
      value.groupId = get_groupId;
      return value;
    }, env);
  }

  // F13382 · writePending
  function make13382(env) {
    return H.capture(function writePending() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r3 = env;
      r7 = r3[7];
      r8 = null;
      r3[7] = r8;
      if (!(r7)) {
        r2 = r3[8];
        return r2;
      }
      r2 = H.scope(null);
      r2[0] = r7;
      r6 = r7.tabs;
      r5 = r6.filter;
      r1 = void 0;
      r4 = make24364(r1);
      r11 = Reflect.apply(r5, r6, [r4]);
      r4 = r11.some;
      r2 = make24365(r2);
      r2 = Reflect.apply(r4, r11, [r2]);
      r8 = null;
      if (r2) {
        r8 = r7.activeId;
      }
      r2 = H.scope(env);
      r4 = globalThis;
      r6 = H.globalValue("JSON");
      r5 = r6.stringify;
      r4 = {tabs: null, activeId: null, closed: null, groups: null};
      r9 = r11.map;
      r10 = r3[9];
      r9 = Reflect.apply(r9, r11, [r10]);
      r4.tabs = r9;
      r4.activeId = r8;
      r11 = r7.closed;
      r9 = r11.filter;
      r8 = make24366(r1);
      r11 = Reflect.apply(r9, r11, [r8]);
      r9 = r11.slice;
      r12 = r3[0];
      r8 = r3[1];
      r8 = r8[3];
      r8 = Reflect.apply(r12, r1, [r8]);
      r8 = r8.MAX_CLOSED_TABS;
      r0 = 0;
      r9 = Reflect.apply(r9, r11, [r0, r8]);
      r8 = r9.map;
      r8 = Reflect.apply(r8, r9, [r10]);
      r4.closed = r8;
      r9 = r7.groups;
      r8 = r9.map;
      r7 = make24367(r1);
      r7 = Reflect.apply(r8, r9, [r7]);
      r4.groups = r7;
      r4 = Reflect.apply(r5, r6, [r4]);
      r2[0] = r4;
      r5 = r3[8];
      r4 = r5.then;
      r2 = make24368(r2);
      r5 = Reflect.apply(r4, r5, [r2]);
      r4 = r5.catch;
      r2 = make24369(r1);
      r2 = Reflect.apply(r4, r5, [r2]);
      r3[8] = r2;
      return r2;
    }, env);
  }

  // F13383 · queueBrowserPersist
  function make13383(env) {
    return H.capture(function queueBrowserPersist(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r2 = arg1;
      r3[7] = r2;
      r2 = r3[6];
      r0 = null;
      if (!(!(r2 === r0))) {
        r2 = globalThis;
        r4 = H.globalValue("setTimeout");
        r1 = r3[5];
        r0 = void 0;
        r2 = make24370(r3);
        r2 = Reflect.apply(r4, r0, [r2, r1]);
        r3[6] = r2;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F13384 · flushBrowserPersist
  function make13384(env) {
    return H.capture(function flushBrowserPersist(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[6];
      r0 = null;
      if (!(r3 === r0)) {
        r3 = globalThis;
        r4 = H.globalValue("clearTimeout");
        r3 = r2[6];
        r1 = void 0;
        r3 = Reflect.apply(r4, r1, [r3]);
        r2[6] = r0;
      }
      r3 = arg1;
      r2[7] = r3;
      r2 = r2[10];
      r0 = void 0;
      r2 = Reflect.apply(r2, r0, []);
      return r2;
    }, env);
  }

  // F13385 · clearBrowserSession
  function make13385(env) {
    return H.capture(function clearBrowserSession() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r2 = r3[6];
      r0 = null;
      if (!(r2 === r0)) {
        r2 = globalThis;
        r4 = H.globalValue("clearTimeout");
        r2 = r3[6];
        r1 = void 0;
        r2 = Reflect.apply(r4, r1, [r2]);
        r3[6] = r0;
      }
      r3[7] = r0;
      r5 = r3[8];
      r4 = r5.then;
      r2 = make24371(r3);
      r5 = Reflect.apply(r4, r5, [r2]);
      r4 = r5.catch;
      r0 = void 0;
      r2 = make24372(r0);
      r2 = Reflect.apply(r4, r5, [r2]);
      r3[8] = r2;
      return r2;
    }, env);
  }

  // F13386 · readBrowserSession
  function make13386(env) {
    return H.capture(function readBrowserSession() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[11];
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

  // F13387 · _readBrowserSession
  function make13387(env) {
    return H.capture(function _readBrowserSession() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24373(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[11] = r2;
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

  // F13388 · parseGroups
  function make13388(env) {
    return H.capture(function parseGroups(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = arg1;
              r5 = void 0;
              r7 = void 0;
              r6 = void 0;
              r0 = globalThis;
              r3 = H.globalValue("Array");
              r2 = r3.isArray;
              r2 = Reflect.apply(r2, r3, [r1]);
              if (r2) { block = 36; continue; }
              r2 = [];
              return r2;
            case 36:
              handler = -1;
              r0 = H.globalValue("Set");
              r2 = void 0;
              r13 = r2;
              r0 = Reflect.construct(r0, []);
              r4 = H.isObject(r0) ? r0 : r2;
              r0 = [];
              r3 = r1;
              r2 = H.begin(r3);
              r1 = "";
            case 71:
              handler = -1;
              r8 = r3;
              step = H.next(r2); if (step) { r8 = step.value; } else { r2 = r8 = void 0; };
              r9 = r2;
              if (r9 === r5) { block = 276; continue; }
              handler = 269;
              r7 = r8;
              if (!r8) { block = 264; continue; }
              r8 = r7;
              if (!(typeof r8 === "object")) { block = 264; continue; }
              r8 = r7;
              r6 = r8;
              r8 = r8.id;
              if (!(typeof r8 === "string")) { block = 259; continue; }
              r8 = r6;
              r8 = r8.id;
              if (r8 === r1) { block = 259; continue; }
              r9 = r4.has;
              r8 = r6;
              r8 = r8.id;
              r8 = Reflect.apply(r9, r4, [r8]);
              if (r8) { block = 259; continue; }
              r8 = r6;
              r8 = r8.name;
              if (!(typeof r8 === "string")) { block = 254; continue; }
              r8 = r6;
              r9 = r8.name;
              r8 = r9.trim;
              r8 = Reflect.apply(r8, r9, []);
              if (r8 === r1) { block = 254; continue; }
              r9 = r4.add;
              r10 = r6;
              r8 = r10.id;
              r8 = Reflect.apply(r9, r4, [r8]);
              r9 = r0.push;
              r8 = {id: null, name: null};
              r11 = r10.id;
              r8.id = r11;
              r10 = r10.name;
              r8.name = r10;
              r8 = Reflect.apply(r9, r0, [r8]);
              block = 71; continue;
            case 254:
              handler = 269;
              block = 71; continue;
            case 259:
              handler = 269;
              block = 71; continue;
            case 264:
              handler = 269;
              block = 71; continue;
            case 269:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 276:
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

  // F13389 · parseTabs
  function make13389(env) {
    return H.capture(function parseTabs(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r7 = env;
              r8 = arg1;
              r5 = arg2;
              r4 = void 0;
              r6 = void 0;
              r0 = globalThis;
              r2 = H.globalValue("Array");
              r1 = r2.isArray;
              r1 = Reflect.apply(r1, r2, [r8]);
              if (r1) { block = 40; continue; }
              r1 = [];
              return r1;
            case 40:
              handler = -1;
              r0 = H.globalValue("Set");
              r1 = void 0;
              r14 = r1;
              r0 = Reflect.construct(r0, []);
              r3 = H.isObject(r0) ? r0 : r1;
              r0 = [];
              r1 = r8;
              r2 = H.begin(r1);
            case 71:
              handler = -1;
              r8 = r1;
              step = H.next(r2); if (step) { r9 = step.value; } else { r2 = r9 = void 0; };
              r8 = r2;
              if (r8 === r4) { block = 141; continue; }
              handler = 134;
              r8 = r7[14];
              r8 = Reflect.apply(r8, r4, [r9, r3, r5]);
              r6 = r8;
              if (r8) { block = 104; continue; }
              block = 71; continue;
            case 104:
              handler = 134;
              r10 = r3.add;
              r9 = r6;
              r8 = r9.id;
              r8 = Reflect.apply(r10, r3, [r8]);
              r8 = r0.push;
              r8 = Reflect.apply(r8, r0, [r9]);
              block = 71; continue;
            case 134:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 141:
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

  // F13390 · parseTab
  function make13390(env) {
    return H.capture(function parseTab(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = arg1;
            if (!r7) { block = 773; continue; }
            if (!(typeof r7 === "object")) { block = 773; continue; }
            r5 = r7.url;
            if (!(typeof r5 === "string")) { block = 769; continue; }
            r6 = r7.url;
            r5 = r6.trim;
            r6 = Reflect.apply(r5, r6, []);
            r5 = "";
            if (r6 === r5) { block = 769; continue; }
            r5 = r7.incognito;
            r3 = true;
            if (r5 === r3) { block = 765; continue; }
            r5 = r7.lastActiveAt;
            if (!(typeof r5 === "number")) { block = 111; continue; }
            r5 = globalThis;
            r8 = H.globalValue("Number");
            r6 = r8.isFinite;
            r5 = r7.lastActiveAt;
            r5 = Reflect.apply(r6, r8, [r5]);
            if (r5) { block = 130; continue; }
          case 111:
            r5 = globalThis;
            r6 = H.globalValue("Date");
            r5 = r6.now;
            r8 = Reflect.apply(r5, r6, []);
            block = 136; continue;
          case 130:
            r8 = r7.lastActiveAt;
          case 136:
            r5 = env;
            r10 = r5[0];
            r9 = r5[1];
            r5 = r9[3];
            r1 = void 0;
            r5 = Reflect.apply(r10, r1, [r5]);
            r6 = r5.createTab;
            r5 = r7.url;
            r5 = Reflect.apply(r6, r1, [r5, r8]);
            r6 = r7.id;
            if (!(typeof r6 === "string")) { block = 236; continue; }
            r6 = r7.id;
            r6 = r6.length;
            r0 = 0;
            if (!(r6 > r0)) { block = 236; continue; }
            r11 = arg2;
            r8 = r11.has;
            r6 = r7.id;
            r6 = Reflect.apply(r8, r11, [r6]);
            if (r6) { block = 236; continue; }
            r6 = r7.id;
            r5.id = r6;
          case 236:
            r6 = r7.title;
            if (!(typeof r6 === "string")) { block = 260; continue; }
            r6 = r7.title;
            r5.title = r6;
          case 260:
            r6 = r7.favicon;
            r2 = null;
            if (r6 === r2) { block = 286; continue; }
            r6 = r7.favicon;
            if (!(typeof r6 === "string")) { block = 298; continue; }
          case 286:
            r6 = r7.favicon;
            r5.favicon = r6;
          case 298:
            r6 = r7.scrollY;
            if (!(typeof r6 === "number")) { block = 363; continue; }
            r6 = globalThis;
            r11 = H.globalValue("Number");
            r8 = r11.isFinite;
            r6 = r7.scrollY;
            r6 = Reflect.apply(r8, r11, [r6]);
            if (!r6) { block = 363; continue; }
            r6 = r7.scrollY;
            r0 = 0;
            if (!(r6 > r0)) { block = 363; continue; }
            r6 = r7.scrollY;
            r5.scrollY = r6;
          case 363:
            r6 = r7.pinned;
            r4 = r6 === r3;
            r5.pinned = r4;
            r6 = r7.desktopUa;
            r3 = r6 === r3;
            r5.desktopUa = r3;
            r11 = r7.readerStyle;
            if (!r11) { block = 664; continue; }
            if (!(typeof r11 === "object")) { block = 664; continue; }
            r6 = r11.fontSize;
            if (!(typeof r6 === "number")) { block = 465; continue; }
            r6 = globalThis;
            r12 = H.globalValue("Number");
            r8 = r12.isFinite;
            r6 = r11.fontSize;
            r6 = Reflect.apply(r8, r12, [r6]);
            if (!r6) { block = 465; continue; }
            r6 = r11.fontSize;
            r0 = 0;
            if (r6 > r0) { block = 487; continue; }
          case 465:
            r6 = r9[4];
            r6 = Reflect.apply(r10, r1, [r6]);
            r6 = r6.READER_DEFAULTS;
            r8 = r6.fontSize;
            block = 492; continue;
          case 487:
            r8 = r11.fontSize;
          case 492:
            r6 = {fontSize: null, theme: null, width: null};
            r6.fontSize = r8;
            r12 = r11.theme;
            r8 = "light";
            if (r12 === r8) { block = 571; continue; }
            r12 = r11.theme;
            r8 = "sepia";
            if (r12 === r8) { block = 571; continue; }
            r12 = r11.theme;
            r8 = "dark";
            if (r12 === r8) { block = 571; continue; }
            r8 = r9[4];
            r8 = Reflect.apply(r10, r1, [r8]);
            r8 = r8.READER_DEFAULTS;
            r8 = r8.theme;
            block = 577; continue;
          case 571:
            r8 = r11.theme;
          case 577:
            r6.theme = r8;
            r8 = r11.width;
            if (!(typeof r8 === "number")) { block = 631; continue; }
            r8 = globalThis;
            r13 = H.globalValue("Number");
            r12 = r13.isFinite;
            r8 = r11.width;
            r8 = Reflect.apply(r12, r13, [r8]);
            if (!r8) { block = 631; continue; }
            r8 = r11.width;
            r0 = 0;
            if (r8 > r0) { block = 653; continue; }
          case 631:
            r8 = r9[4];
            r8 = Reflect.apply(r10, r1, [r8]);
            r8 = r8.READER_DEFAULTS;
            r8 = r8.width;
            block = 658; continue;
          case 653:
            r8 = r11.width;
          case 658:
            r6.width = r8;
            block = 691; continue;
          case 664:
            r8 = {};
            r9 = r9[4];
            r9 = Reflect.apply(r10, r1, [r9]);
            r14 = r9.READER_DEFAULTS;
            r15 = r8;
            r9 = H.spread(r15, r14);
            r6 = r8;
          case 691:
            r5.readerStyle = r6;
            r8 = r7.groupId;
            r6 = null;
            if (!(typeof r8 === "string")) { block = 743; continue; }
            r10 = arg3;
            r9 = r10.has;
            r8 = r7.groupId;
            r8 = Reflect.apply(r9, r10, [r8]);
            r6 = null;
            if (!r8) { block = 743; continue; }
            r6 = r7.groupId;
          case 743:
            r5.groupId = r6;
            r5.thumb = r2;
            r2 = false;
            r5.loading = r2;
            return r5;
          case 765:
            r2 = null;
            return r2;
          case 769:
            r2 = null;
            return r2;
          case 773:
            r2 = null;
            return r2;
        }
      }
    }, env);
  }

  // F24364
  function make24364(env) {
    return H.capture(function fn24364(arg1) {
      const get_incognito = arg1.incognito;
      return !get_incognito;
    }, env);
  }

  // F24365
  function make24365(env) {
    return H.capture(function fn24365(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      const get_activeId = value.activeId;
      return get_id === get_activeId;
    }, env);
  }

  // F24366
  function make24366(env) {
    return H.capture(function fn24366(arg1) {
      const get_incognito = arg1.incognito;
      return !get_incognito;
    }, env);
  }

  // F24367
  function make24367(env) {
    return H.capture(function fn24367(arg1) {
      const value = {id: null, name: null};
      const get_id = arg1.id;
      value.id = get_id;
      const get_name = arg1.name;
      value.name = get_name;
      return value;
    }, env);
  }

  // F24368
  function make24368(env) {
    return H.capture(function fn24368() {
      const get_p = env.p;
      const value = get_p[3];
      const get_default = value.default;
      const get_setItem = get_default.setItem;
      const value2 = get_p[4];
      const value3 = env[0];
      return Reflect.apply(get_setItem, get_default, [value2, value3]);
    }, env);
  }

  // F24369
  function make24369(env) {
    return H.capture(function fn24369() {
      return void 0;
    }, env);
  }

  // F24370
  function make24370(env) {
    return H.capture(function fn24370() {
      env[6] = null;
      const value = env[10];
      value();
      return void 0;
    }, env);
  }

  // F24371
  function make24371(env) {
    return H.capture(function fn24371() {
      const value = env[3];
      const get_default = value.default;
      const get_removeItem = get_default.removeItem;
      const value2 = env[4];
      return Reflect.apply(get_removeItem, get_default, [value2]);
    }, env);
  }

  // F24372
  function make24372(env) {
    return H.capture(function fn24372() {
      return void 0;
    }, env);
  }

  // F24373
  function make24373(env) {
    return H.capture(function fn24373() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      scope[2] = 0;
      return H.generator(make32691(scope));
    }, env);
  }

  // F32691 · ?anon_0_
  function make32691(env) {
    return H.capture(function fn32691() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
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
              if (r0 === r4) { block = 809; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r14 = 0;
              r13 = env.p;
              r12 = void 0;
              r11 = null;
              r10 = "page";
              r9 = "home";
              r8 = globalThis;
              if (r6 === r7) { block = 775; continue; }
            case 61:
              handler = 734;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[3];
              if (r14 === r6) { block = 594; continue; }
              if (r5 === r6) { block = 575; continue; }
              if (r4 === r6) { block = 109; continue; }
              r1[2] = r14;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 109:
              handler = 734;
              if (r3 === r5) { block = 566; continue; }
              if (r3 === r4) { block = 543; continue; }
              r15 = r1[0];
              r15[0] = r0;
              r1[2] = r14;
              r6 = r15[0];
              if (r6) { block = 157; continue; }
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 157:
              handler = 734;
              r1[2] = r4;
              r17 = H.globalValue("JSON");
              r16 = r17.parse;
              r6 = r15[0];
              r6 = Reflect.apply(r16, r17, [r6]);
              r15[1] = r6;
              r1[2] = r14;
              r6 = r1[0];
              r15 = r6[1];
              if (!r15) { block = 528; continue; }
              r15 = r6[1];
              if (!(typeof r15 === "object")) { block = 528; continue; }
              r15 = r1[1];
              r16 = r6[1];
              r6[2] = r16;
              r17 = r15[12];
              r16 = r6[2];
              r16 = r16.groups;
              r16 = Reflect.apply(r17, r12, [r16]);
              r6[3] = r16;
              r18 = H.globalValue("Set");
              r19 = r6[3];
              r17 = r19.map;
              r16 = make36983(r12);
              r21 = Reflect.apply(r17, r19, [r16]);
              r17 = void 0;
              r22 = r17;
              r16 = Reflect.construct(r18, [r21]);
              r16 = H.isObject(r16) ? r16 : r17;
              r6[4] = r16;
              r18 = r15[13];
              r16 = r6[2];
              r17 = r16.tabs;
              r16 = r6[4];
              r16 = Reflect.apply(r18, r12, [r17, r16]);
              r6[5] = r16;
              r16 = r6[2];
              r17 = r16.closed;
              r16 = r6[4];
              r17 = Reflect.apply(r18, r12, [r17, r16]);
              r16 = r17.slice;
              r18 = r15[0];
              r15 = r15[1];
              r15 = r15[3];
              r15 = Reflect.apply(r18, r12, [r15]);
              r15 = r15.MAX_CLOSED_TABS;
              r15 = Reflect.apply(r16, r17, [r14, r15]);
              r6[6] = r15;
              r6 = r6[2];
              r6 = r6.activeId;
              r15 = null;
              if (!(typeof r6 === "string")) { block = 442; continue; }
              r6 = r1[0];
              r17 = r6[5];
              r16 = r17.some;
              r6 = make36984(r6);
              r6 = Reflect.apply(r16, r17, [r6]);
              r15 = null;
              if (!r6) { block = 442; continue; }
              r6 = r1[0];
              r6 = r6[2];
              r15 = r6.activeId;
            case 442:
              handler = 734;
              r6 = r1[0];
              r6[7] = r15;
              r15 = {tabs: null, activeId: null, mode: null, closed: null, origin: "rail", groups: null};
              r16 = r6[5];
              r15.tabs = r16;
              r16 = r6[7];
              r15.activeId = r16;
              r17 = r6[7];
              r16 = r9;
              if (!r17) { block = 489; continue; }
              r16 = r10;
            case 489:
              handler = 734;
              r15.mode = r16;
              r16 = r6[6];
              r15.closed = r16;
              r6 = r6[3];
              r15.groups = r6;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r15;
              return r6;
            case 528:
              handler = 734;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 543:
              handler = 734;
              r1[2] = r14;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 566:
              handler = 734;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 575:
              handler = 734;
              r1[2] = r14;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 594:
              handler = 734;
              if (r3 === r5) { block = 725; continue; }
              if (r3 === r4) { block = 706; continue; }
              r1[1] = r13;
              r6 = H.scope(null);
              r1[0] = r6;
              r6[1] = r12;
              r6[2] = r12;
              r6[3] = r12;
              r6[4] = r12;
              r6[5] = r12;
              r6[6] = r12;
              r6[7] = r12;
              r6[0] = r11;
              r1[2] = r5;
              r6 = r13[3];
              r16 = r6.default;
              r15 = r16.getItem;
              r6 = r13[4];
              r15 = Reflect.apply(r15, r16, [r6]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r15;
              return r6;
            case 706:
              handler = 734;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 725:
              handler = 734;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 734:
              handler = -1;
              r6 = caught;
              r15 = r1[2];
              if (r14 === r15) { block = 766; continue; }
              if (r5 === r15) { block = 757; continue; }
              r1[3] = r7;
              block = 61; continue;
            case 757:
              handler = -1;
              r1[3] = r5;
              block = 61; continue;
            case 766:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 775:
              handler = -1;
              if (r3 === r5) { block = 807; continue; }
              if (r3 === r4) { block = 795; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 795:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 807:
              handler = -1;
              throw r0;
            case 809:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r21 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r21);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36983
  function make36983(env) {
    return H.capture(function fn36983(arg1) {
      return arg1.id;
    }, env);
  }

  // F36984
  function make36984(env) {
    return H.capture(function fn36984(arg1) {
      const get_id = arg1.id;
      const value = env[2];
      const get_activeId = value.activeId;
      return get_id === get_activeId;
    }, env);
  }

  return make1893(void 0);
};
