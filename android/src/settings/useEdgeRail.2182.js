// Metro 2182 · useEdgeRail
module.exports = function(H) {
  // F2183
  function make2183(env) {
    return H.capture(function module2182(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_edgeRailDefaults = make15354(void 0);
      scope[3] = fn_edgeRailDefaults;
      const fn_edgeRailCatalog = make15355(void 0);
      scope[4] = fn_edgeRailCatalog;
      scope[16] = make15356(scope);
      scope[17] = make15357(scope);
      scope[18] = make15358(scope);
      scope[19] = make15359(void 0);
      scope[20] = make15361(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.EDGE_RAIL_ENTRY_ICONS = void 0;
      exports.EDGE_RAIL_GROUPS = void 0;
      exports.edgeRailCatalog = fn_edgeRailCatalog;
      exports.edgeRailDefaults = fn_edgeRailDefaults;
      exports.edgeRailState = make15360(scope);
      exports.hydrateEdgeRail = make15362(scope);
      exports.minimizeToEdgeRail = make15371(scope);
      exports.pruneMissingExtensions = make15369(void 0);
      exports.restoreFromEdgeRail = make15372(scope);
      exports.setEdgeRailActive = make15370(scope);
      exports.setEdgeRailEdge = make15366(scope);
      exports.setEdgeRailExpanded = make15365(scope);
      exports.setEdgeRailItems = make15368(scope);
      exports.setEdgeRailOffsetRatio = make15367(scope);
      exports.setEdgeRailVisible = make15363(scope);
      exports.toggleEdgeRailExpanded = make15364(scope);
      exports.useEdgeRail = make15373(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      const value3 = [];
      const value4 = {id: "pages", labelKey: "edgeRail.group.pages"};
      value3[0] = value4;
      const value5 = {id: "settings", labelKey: "edgeRail.group.settings"};
      value3[1] = value5;
      const value6 = {id: "quick", labelKey: "edgeRail.group.quick"};
      value3[2] = value6;
      exports.EDGE_RAIL_GROUPS = value3;
      const value7 = ["browser", "hostweb", "files", "feedback", "market", "stats", "timers", "bookmarks", "announcements", "settings", "devices", "models", "language", "about", "privacy", "permissions", "theme", "extension"];
      exports.EDGE_RAIL_ENTRY_ICONS = value7;
      scope[5] = true;
      scope[6] = false;
      scope[7] = false;
      scope[8] = "right";
      const value8 = dependencies[1];
      const imported2 = metroRequire(value8);
      const get_DEFAULT_OFFSET_RATIO = imported2.DEFAULT_OFFSET_RATIO;
      scope[9] = get_DEFAULT_OFFSET_RATIO;
      const value9 = [];
      const value10 = {id: "feedback", labelKey: "feedback.title", icon: "feedback", value: null, tone: "token", kind: "entry"};
      value9[0] = value10;
      scope[10] = value9;
      scope[11] = false;
      const value11 = {hydrated: false, visible: null, expanded: null, defaultExpanded: null, edge: null, offsetRatio: null, items: null};
      const value12 = scope[5];
      value11.visible = value12;
      const value13 = scope[7];
      value11.expanded = value13;
      const value14 = scope[6];
      value11.defaultExpanded = value14;
      const value15 = scope[8];
      value11.edge = value15;
      value11.offsetRatio = get_DEFAULT_OFFSET_RATIO;
      value11.items = value9;
      scope[12] = value11;
      const global_Set = H.globalValue("Set");
      const value16 = Reflect.construct(global_Set, []);
      const value17 = H.isObject(value16) ? value16 : void 0;
      scope[13] = value17;
      scope[14] = null;
      scope[15] = false;
      return void 0;
    }, env);
  }

  // F15354 · edgeRailDefaults
  function make15354(env) {
    return H.capture(function edgeRailDefaults() {
      const value = [];
      const value2 = {id: "feedback", labelKey: "feedback.title", icon: "feedback", value: null, tone: "token", kind: "entry"};
      value[0] = value2;
      return value;
    }, env);
  }

  // F15355 · edgeRailCatalog
  function make15355(env) {
    return H.capture(function edgeRailCatalog() {
      const value = [];
      const value2 = {id: "browser", labelKey: "misc.rail.browser", icon: "browser", value: null, tone: "token", kind: "entry", group: "pages"};
      value[0] = value2;
      const value3 = {id: "hostweb", labelKey: "hostWeb.title", icon: "hostweb", value: null, tone: "token", kind: "entry", group: "pages"};
      value[1] = value3;
      const value4 = {id: "files", labelKey: "misc.rail.directory", icon: "files", value: null, tone: "token", kind: "entry", group: "pages"};
      value[2] = value4;
      const value5 = {id: "feedback", labelKey: "feedback.title", icon: "feedback", value: null, tone: "token", kind: "entry", group: "pages"};
      value[3] = value5;
      const value6 = {id: "market", labelKey: "misc.rail.market", icon: "market", value: null, tone: "token", kind: "entry", group: "pages"};
      value[4] = value6;
      const value7 = {id: "timers", labelKey: "drawer.logo.timers", icon: "timers", value: null, tone: "token", kind: "entry", group: "pages"};
      value[5] = value7;
      const value8 = {id: "bookmarks", labelKey: "drawer.logo.bookmarks", icon: "bookmarks", value: null, tone: "token", kind: "entry", group: "pages"};
      value[6] = value8;
      const value9 = {id: "stats", labelKey: "drawer.logo.stats", icon: "stats", value: null, tone: "token", kind: "entry", group: "pages"};
      value[7] = value9;
      const value10 = {id: "announcements", labelKey: "drawer.logo.announcements", icon: "announcements", value: null, tone: "token", kind: "entry", group: "pages"};
      value[8] = value10;
      const value11 = {id: "settings", labelKey: "settings.title", icon: "settings", value: null, tone: "token", kind: "entry", group: "settings"};
      value[9] = value11;
      const value12 = {id: "devices", labelKey: "settings.devices.title", icon: "devices", value: null, tone: "token", kind: "entry", group: "settings"};
      value[10] = value12;
      const value13 = {id: "models", labelKey: "settings.models.title", icon: "models", value: null, tone: "token", kind: "entry", group: "settings"};
      value[11] = value13;
      const value14 = {id: "language", labelKey: "settings.language.title", icon: "language", value: null, tone: "token", kind: "entry", group: "settings"};
      value[12] = value14;
      const value15 = {id: "about", labelKey: "about.title", icon: "about", value: null, tone: "token", kind: "entry", group: "settings"};
      value[13] = value15;
      const value16 = {id: "privacy", labelKey: "settings.privacy.title", icon: "privacy", value: null, tone: "token", kind: "entry", group: "settings"};
      value[14] = value16;
      const value17 = {id: "permissions", labelKey: "settings.permissions.title", icon: "permissions", value: null, tone: "token", kind: "entry", group: "settings"};
      value[15] = value17;
      const value18 = {id: "theme", labelKey: "edgeRail.action.theme", icon: "theme", value: null, tone: "token", kind: "entry", group: "quick"};
      value[16] = value18;
      return value;
    }, env);
  }

  // F15356 · rebuild
  function make15356(env) {
    return H.capture(function rebuild() {
      const value = {hydrated: null, visible: null, expanded: null, defaultExpanded: null, edge: null, offsetRatio: null, items: null};
      const value2 = env[11];
      value.hydrated = value2;
      const value3 = env[5];
      value.visible = value3;
      const value4 = env[7];
      value.expanded = value4;
      const value5 = env[6];
      value.defaultExpanded = value5;
      const value6 = env[8];
      value.edge = value6;
      const value7 = env[9];
      value.offsetRatio = value7;
      const value8 = env[10];
      value.items = value8;
      env[12] = value;
      return void 0;
    }, env);
  }

  // F15357 · emit
  function make15357(env) {
    return H.capture(function emit() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = env;
              r1 = r3[16];
              r0 = void 0;
              r1 = Reflect.apply(r1, r0, []);
              r4 = r3[13];
              r1 = r4;
              r2 = H.begin(r1);
            case 23:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 55; continue; }
              handler = 48;
              r4 = r3[12];
              r4 = Reflect.apply(r5, r0, [r4]);
              block = 23; continue;
            case 48:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 55:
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

  // F15358 · persist
  function make15358(env) {
    return H.capture(function persist() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r0 = r1[11];
      if (!(r0)) {
        r0 = true;
        r1[15] = r0;
        r0 = void 0;
        return r0;
      }
      r0 = false;
      r1[15] = r0;
      r2 = {visible: null, expanded: null, edge: null, offsetRatio: null, itemIds: null, pinnedItems: null};
      r3 = r1[5];
      r2.visible = r3;
      r3 = r1[6];
      r2.expanded = r3;
      r3 = r1[8];
      r2.edge = r3;
      r3 = r1[9];
      r2.offsetRatio = r3;
      r5 = r1[10];
      r4 = r5.map;
      r0 = void 0;
      r3 = make25938(r0);
      r3 = Reflect.apply(r4, r5, [r3]);
      r2.itemIds = r3;
      r3 = globalThis;
      r5 = H.globalValue("Object");
      r4 = r5.fromEntries;
      r7 = r1[10];
      r6 = r7.filter;
      r3 = make25939(r0);
      r7 = Reflect.apply(r6, r7, [r3]);
      r6 = r7.map;
      r3 = make25940(r0);
      r3 = Reflect.apply(r6, r7, [r3]);
      r3 = Reflect.apply(r4, r5, [r3]);
      r2.pinnedItems = r3;
      r3 = r1[0];
      r1 = r1[1];
      r1 = r1[1];
      r1 = Reflect.apply(r3, r0, [r1]);
      r1 = r1.saveEdgeRailPrefs;
      r1 = Reflect.apply(r1, r0, [r2]);
      return r0;
    }, env);
  }

  // F15359 · normalizeItem
  function make15359(env) {
    return H.capture(function normalizeItem(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = arg1;
      r2 = {};
      r8 = r2;
      r7 = r3;
      r4 = H.spread(r8, r7);
      r6 = r3.kind;
      r4 = "ring";
      r5 = "entry";
      if (!(!(r6 === r5))) {
        r4 = r5;
      }
      H.own(r2, "kind", r4);
      r4 = r3.kind;
      r0 = void 0;
      if (!(!(r4 === r5))) {
        r3 = r3.active;
        r1 = true;
        r0 = r3 === r1;
      }
      H.own(r2, "active", r0);
      return r2;
    }, env);
  }

  // F15360 · edgeRailState
  function make15360(env) {
    return H.capture(function edgeRailState() {
      return env[12];
    }, env);
  }

  // F15361 · applyPrefs
  function make15361(env) {
    return H.capture(function applyPrefs(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r1 = arg1;
              r0 = void 0;
              r9 = void 0;
              r8 = void 0;
              r3 = r1.visible;
              r2[5] = r3;
              r3 = r1.expanded;
              r2[6] = r3;
              r2[7] = r3;
              r3 = r1.edge;
              r2[8] = r3;
              r4 = r2[0];
              r3 = r2[1];
              r3 = r3[1];
              r3 = Reflect.apply(r4, r0, [r3]);
              r4 = r3.clampOffsetRatio;
              r3 = r1.offsetRatio;
              r3 = Reflect.apply(r4, r0, [r3]);
              r2[9] = r3;
              r3 = globalThis;
              r4 = H.globalValue("Map");
              r5 = void 0;
              r15 = r5;
              r4 = Reflect.construct(r4, []);
              r7 = H.isObject(r4) ? r4 : r5;
              r4 = r2[4];
              r6 = Reflect.apply(r4, r0, []);
              r4 = r6;
              r5 = H.begin(r4);
            case 120:
              handler = -1;
              r6 = r4;
              step = H.next(r5); if (step) { r11 = step.value; } else { r5 = r11 = void 0; };
              r6 = r5;
              if (r6 === r0) { block = 159; continue; }
              handler = 152;
              r10 = r7.set;
              r6 = r11.id;
              r6 = Reflect.apply(r10, r7, [r6, r11]);
              block = 120; continue;
            case 152:
              handler = -1;
              r4 = caught;
              H.close(r5, true);
              throw r4;
            case 159:
              handler = -1;
              r6 = r2[10];
              r4 = r6;
              r5 = H.begin(r4);
            case 169:
              handler = -1;
              r6 = r4;
              step = H.next(r5); if (step) { r11 = step.value; } else { r5 = r11 = void 0; };
              r6 = r5;
              if (r6 === r0) { block = 208; continue; }
              handler = 201;
              r10 = r7.set;
              r6 = r11.id;
              r6 = Reflect.apply(r10, r7, [r6, r11]);
              block = 169; continue;
            case 201:
              handler = -1;
              r4 = caught;
              H.close(r5, true);
              throw r4;
            case 208:
              handler = -1;
              r6 = H.globalValue("Object");
              r5 = r6.values;
              r4 = r1.pinnedItems;
              r10 = null;
              if (!(r4 == r10)) { block = 233; continue; }
              r4 = {};
            case 233:
              handler = -1;
              r6 = Reflect.apply(r5, r6, [r4]);
              r4 = r6;
              r5 = H.begin(r4);
            case 244:
              handler = -1;
              r6 = r4;
              step = H.next(r5); if (step) { r11 = step.value; } else { r5 = r11 = void 0; };
              r6 = r5;
              if (r6 === r0) { block = 283; continue; }
              handler = 276;
              r10 = r7.set;
              r6 = r11.id;
              r6 = Reflect.apply(r10, r7, [r6, r11]);
              block = 244; continue;
            case 276:
              handler = -1;
              r4 = caught;
              H.close(r5, true);
              throw r4;
            case 283:
              handler = -1;
              r5 = [];
              r3 = H.globalValue("Set");
              r4 = void 0;
              r15 = r4;
              r3 = Reflect.construct(r3, []);
              r6 = H.isObject(r3) ? r3 : r4;
              r10 = r1.itemIds;
              r3 = r10;
              r4 = H.begin(r3);
            case 320:
              handler = -1;
              r10 = r3;
              step = H.next(r4); if (step) { r11 = step.value; } else { r4 = r11 = void 0; };
              r10 = r4;
              if (r10 === r0) { block = 415; continue; }
              handler = 408;
              r9 = r11;
              r10 = r7.get;
              r10 = Reflect.apply(r10, r7, [r11]);
              r8 = r10;
              if (!r10) { block = 406; continue; }
              r11 = r6.has;
              r10 = r9;
              r10 = Reflect.apply(r11, r6, [r10]);
              if (r10) { block = 406; continue; }
              r11 = r6.add;
              r10 = r9;
              r10 = Reflect.apply(r11, r6, [r10]);
              r11 = r5.push;
              r12 = r2[19];
              r10 = r8;
              r10 = Reflect.apply(r12, r0, [r10]);
              r10 = Reflect.apply(r11, r5, [r10]);
              block = 320; continue;
            case 406:
              handler = 408;
              block = 320; continue;
            case 408:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 415:
              handler = -1;
              r1 = r1.itemIds;
              r3 = r1.length;
              r4 = 0;
              r1 = r5;
              if (r3 === r4) { block = 455; continue; }
              r3 = r5.length;
              r1 = r5;
              if (r3 > r4) { block = 455; continue; }
              r3 = r2[3];
              r1 = Reflect.apply(r3, r0, []);
            case 455:
              handler = -1;
              r2[10] = r1;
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

  // F15362 · hydrateEdgeRail
  function make15362(env) {
    return H.capture(function hydrateEdgeRail() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r1 = r3[14];
      if (!(r1)) {
        r4 = r3[0];
        r2 = r3[1];
        r2 = r2[1];
        r0 = void 0;
        r2 = Reflect.apply(r4, r0, [r2]);
        r2 = r2.loadEdgeRailPrefs;
        r5 = Reflect.apply(r2, r0, []);
        r4 = r5.then;
        r2 = make25941(r3);
        r5 = Reflect.apply(r4, r5, [r2]);
        r4 = r5.catch;
        r2 = make25942(r0);
        r5 = Reflect.apply(r4, r5, [r2]);
        r4 = r5.then;
        r2 = make25943(r3);
        r2 = Reflect.apply(r4, r5, [r2]);
        r3[14] = r2;
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F15363 · setEdgeRailVisible
  function make15363(env) {
    return H.capture(function setEdgeRailVisible(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r3 = arg1;
      r4 = r2[5];
      if (!(r4 === r3)) {
        r2[5] = r3;
        r3 = r2[17];
        r0 = void 0;
        r1 = Reflect.apply(r3, r0, []);
        r1 = r2[11];
        if (!(r1)) {
          r1 = true;
          r2[15] = r1;
        } else {
          r1 = false;
          r2[15] = r1;
          r3 = {visible: null, expanded: null, edge: null, offsetRatio: null, itemIds: null, pinnedItems: null};
          r4 = r2[5];
          r3.visible = r4;
          r4 = r2[6];
          r3.expanded = r4;
          r4 = r2[8];
          r3.edge = r4;
          r4 = r2[9];
          r3.offsetRatio = r4;
          r6 = r2[10];
          r5 = r6.map;
          r4 = make25938(r0);
          r4 = Reflect.apply(r5, r6, [r4]);
          r3.itemIds = r4;
          r4 = globalThis;
          r6 = H.globalValue("Object");
          r5 = r6.fromEntries;
          r8 = r2[10];
          r7 = r8.filter;
          r4 = make25939(r0);
          r8 = Reflect.apply(r7, r8, [r4]);
          r7 = r8.map;
          r4 = make25940(r0);
          r4 = Reflect.apply(r7, r8, [r4]);
          r4 = Reflect.apply(r5, r6, [r4]);
          r3.pinnedItems = r4;
          r4 = r2[0];
          r2 = r2[1];
          r2 = r2[1];
          r2 = Reflect.apply(r4, r0, [r2]);
          r2 = r2.saveEdgeRailPrefs;
          r2 = Reflect.apply(r2, r0, [r3]);
        }
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F15364 · toggleEdgeRailExpanded
  function make15364(env) {
    return H.capture(function toggleEdgeRailExpanded() {
      const value = env[7];
      const value2 = !value;
      env[7] = value2;
      const value3 = env[17];
      value3();
      return void 0;
    }, env);
  }

  // F15365 · setEdgeRailExpanded
  function make15365(env) {
    return H.capture(function setEdgeRailExpanded(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r3 = arg1;
            r4 = r2[6];
            if (!(r4 === r3)) { block = 25; continue; }
            r4 = r2[7];
            if (r4 === r3) { block = 219; continue; }
          case 25:
            r2[6] = r3;
            r2[7] = r3;
            r3 = r2[17];
            r0 = void 0;
            r1 = Reflect.apply(r3, r0, []);
            r1 = r2[11];
            if (r1) { block = 61; continue; }
            r1 = true;
            r2[15] = r1;
            block = 217; continue;
          case 61:
            r1 = false;
            r2[15] = r1;
            r3 = {visible: null, expanded: null, edge: null, offsetRatio: null, itemIds: null, pinnedItems: null};
            r4 = r2[5];
            r3.visible = r4;
            r4 = r2[6];
            r3.expanded = r4;
            r4 = r2[8];
            r3.edge = r4;
            r4 = r2[9];
            r3.offsetRatio = r4;
            r6 = r2[10];
            r5 = r6.map;
            r4 = make25938(r0);
            r4 = Reflect.apply(r5, r6, [r4]);
            r3.itemIds = r4;
            r4 = globalThis;
            r6 = H.globalValue("Object");
            r5 = r6.fromEntries;
            r8 = r2[10];
            r7 = r8.filter;
            r4 = make25939(r0);
            r8 = Reflect.apply(r7, r8, [r4]);
            r7 = r8.map;
            r4 = make25940(r0);
            r4 = Reflect.apply(r7, r8, [r4]);
            r4 = Reflect.apply(r5, r6, [r4]);
            r3.pinnedItems = r4;
            r4 = r2[0];
            r2 = r2[1];
            r2 = r2[1];
            r2 = Reflect.apply(r4, r0, [r2]);
            r2 = r2.saveEdgeRailPrefs;
            r2 = Reflect.apply(r2, r0, [r3]);
          case 217:
            return r0;
          case 219:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F15366 · setEdgeRailEdge
  function make15366(env) {
    return H.capture(function setEdgeRailEdge(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r3 = arg1;
      r4 = r2[8];
      if (!(r4 === r3)) {
        r2[8] = r3;
        r3 = r2[17];
        r0 = void 0;
        r1 = Reflect.apply(r3, r0, []);
        r1 = r2[11];
        if (!(r1)) {
          r1 = true;
          r2[15] = r1;
        } else {
          r1 = false;
          r2[15] = r1;
          r3 = {visible: null, expanded: null, edge: null, offsetRatio: null, itemIds: null, pinnedItems: null};
          r4 = r2[5];
          r3.visible = r4;
          r4 = r2[6];
          r3.expanded = r4;
          r4 = r2[8];
          r3.edge = r4;
          r4 = r2[9];
          r3.offsetRatio = r4;
          r6 = r2[10];
          r5 = r6.map;
          r4 = make25938(r0);
          r4 = Reflect.apply(r5, r6, [r4]);
          r3.itemIds = r4;
          r4 = globalThis;
          r6 = H.globalValue("Object");
          r5 = r6.fromEntries;
          r8 = r2[10];
          r7 = r8.filter;
          r4 = make25939(r0);
          r8 = Reflect.apply(r7, r8, [r4]);
          r7 = r8.map;
          r4 = make25940(r0);
          r4 = Reflect.apply(r7, r8, [r4]);
          r4 = Reflect.apply(r5, r6, [r4]);
          r3.pinnedItems = r4;
          r4 = r2[0];
          r2 = r2[1];
          r2 = r2[1];
          r2 = Reflect.apply(r4, r0, [r2]);
          r2 = r2.saveEdgeRailPrefs;
          r2 = Reflect.apply(r2, r0, [r3]);
        }
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F15367 · setEdgeRailOffsetRatio
  function make15367(env) {
    return H.capture(function setEdgeRailOffsetRatio(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r5 = env;
      r4 = r5[0];
      r2 = r5[1];
      r3 = r2[1];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r6 = r3.clampOffsetRatio;
      r3 = arg1;
      r3 = Reflect.apply(r6, r0, [r3]);
      r6 = r5[9];
      if (!(r6 === r3)) {
        r5[9] = r3;
        r3 = r5[17];
        r1 = Reflect.apply(r3, r0, []);
        r1 = r5[11];
        if (!(r1)) {
          r1 = true;
          r5[15] = r1;
        } else {
          r1 = false;
          r5[15] = r1;
          r3 = {visible: null, expanded: null, edge: null, offsetRatio: null, itemIds: null, pinnedItems: null};
          r6 = r5[5];
          r3.visible = r6;
          r6 = r5[6];
          r3.expanded = r6;
          r6 = r5[8];
          r3.edge = r6;
          r6 = r5[9];
          r3.offsetRatio = r6;
          r8 = r5[10];
          r7 = r8.map;
          r6 = make25938(r0);
          r6 = Reflect.apply(r7, r8, [r6]);
          r3.itemIds = r6;
          r6 = globalThis;
          r7 = H.globalValue("Object");
          r6 = r7.fromEntries;
          r9 = r5[10];
          r8 = r9.filter;
          r5 = make25939(r0);
          r9 = Reflect.apply(r8, r9, [r5]);
          r8 = r9.map;
          r5 = make25940(r0);
          r5 = Reflect.apply(r8, r9, [r5]);
          r5 = Reflect.apply(r6, r7, [r5]);
          r3.pinnedItems = r5;
          r2 = r2[1];
          r2 = Reflect.apply(r4, r0, [r2]);
          r2 = r2.saveEdgeRailPrefs;
          r2 = Reflect.apply(r2, r0, [r3]);
        }
        return r0;
      }
      return r0;
    }, env);
  }

  // F15368 · setEdgeRailItems
  function make15368(env) {
    return H.capture(function setEdgeRailItems(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r2 = H.scope(null);
              r4 = arg1;
              r2[0] = r4;
              r0 = void 0;
              r6 = void 0;
              r3 = r1[10];
              if (r3 === r4) { block = 237; continue; }
              r3 = globalThis;
              r5 = H.globalValue("Set");
              r7 = r1[10];
              r3 = r7.filter;
              r2 = make25944(r2);
              r7 = Reflect.apply(r3, r7, [r2]);
              r3 = r7.map;
              r2 = make25945(r0);
              r9 = Reflect.apply(r3, r7, [r2]);
              r3 = void 0;
              r10 = r3;
              r2 = Reflect.construct(r5, [r9]);
              r5 = H.isObject(r2) ? r2 : r3;
              r3 = r1[0];
              r2 = r1[1];
              r2 = r2[2];
              r2 = Reflect.apply(r3, r0, [r2]);
              r2 = r2.edgeRailStackSnapshot;
              r7 = Reflect.apply(r2, r0, []);
              r2 = r7;
              r3 = H.begin(r2);
            case 121:
              handler = -1;
              r7 = r2;
              step = H.next(r3); if (step) { r7 = step.value; } else { r3 = r7 = void 0; };
              r8 = r3;
              if (r8 === r0) { block = 201; continue; }
              handler = 194;
              r6 = r7;
              r8 = r5.has;
              r7 = r7.key;
              r7 = Reflect.apply(r8, r5, [r7]);
              if (!r7) { block = 192; continue; }
              r8 = r1[0];
              r7 = r1[1];
              r7 = r7[2];
              r7 = Reflect.apply(r8, r0, [r7]);
              r8 = r7.removeFromStack;
              r7 = r6;
              r7 = r7.key;
              r7 = Reflect.apply(r8, r0, [r7]);
            case 192:
              handler = 194;
              block = 121; continue;
            case 194:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 201:
              handler = -1;
              r3 = r4.map;
              r2 = r1[19];
              r2 = Reflect.apply(r3, r4, [r2]);
              r1[10] = r2;
              r2 = r1[17];
              r2 = Reflect.apply(r2, r0, []);
              r1 = r1[18];
              r1 = Reflect.apply(r1, r0, []);
              return r0;
            case 237:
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

  // F15369 · pruneMissingExtensions
  function make15369(env) {
    return H.capture(function pruneMissingExtensions(arg1, arg2) {
      const scope = H.scope(env);
      const global_Set = H.globalValue("Set");
      const value = Reflect.construct(global_Set, [arg2]);
      const value2 = H.isObject(value) ? value : void 0;
      scope[0] = value2;
      const get_filter = arg1.filter;
      const value3 = make25946(scope);
      return Reflect.apply(get_filter, arg1, [value3]);
    }, env);
  }

  // F15370 · setEdgeRailActive
  function make15370(env) {
    return H.capture(function setEdgeRailActive(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = env;
      r4 = H.scope(null);
      r5 = arg1;
      r4[0] = r5;
      r6 = r3[10];
      r5 = r6.findIndex;
      r4 = make25947(r4);
      r6 = Reflect.apply(r5, r6, [r4]);
      r0 = 0;
      if (!(r6 < r0)) {
        r7 = arg2;
        r4 = r3[10];
        r8 = r4[r6];
        r4 = r8.active;
        r1 = true;
        r1 = r4 === r1;
        if (!(r1 === r7)) {
          r5 = r3[10];
          r4 = r5.slice;
          r4 = Reflect.apply(r4, r5, []);
          r5 = {};
          r10 = r5;
          r9 = r8;
          r8 = H.spread(r10, r9);
          H.own(r5, "active", r7);
          r4[r6] = r5;
          r3[10] = r4;
          r3 = r3[17];
          r1 = void 0;
          r2 = Reflect.apply(r3, r1, []);
          return r1;
        }
        r1 = void 0;
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F15371 · minimizeToEdgeRail
  function make15371(env) {
    return H.capture(function minimizeToEdgeRail(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r6 = H.scope(null);
      r7 = arg1;
      r6[0] = r7;
      r5 = {};
      r16 = r5;
      r15 = r7;
      r7 = H.spread(r16, r15);
      r3 = true;
      H.own(r5, "active", r3);
      r9 = {};
      r16 = r9;
      r15 = r5;
      r7 = H.spread(r16, r15);
      r10 = r5.kind;
      r7 = "ring";
      r8 = "entry";
      if (!(!(r10 === r8))) {
        r7 = r8;
      }
      H.own(r9, "kind", r7);
      r7 = r5.kind;
      r1 = void 0;
      r2 = void 0;
      if (!(!(r7 === r8))) {
        r5 = r5.active;
        r2 = r5 === r3;
      }
      r5 = env;
      H.own(r9, "active", r2);
      r8 = r5[10];
      r7 = r8.findIndex;
      r6 = make25948(r6);
      r8 = Reflect.apply(r7, r8, [r6]);
      r7 = r5[10];
      r6 = r7.slice;
      r6 = Reflect.apply(r6, r7, []);
      r0 = 0;
      if (!(r8 >= r0)) {
        r7 = r6.push;
        r7 = Reflect.apply(r7, r6, [r9]);
        r5[10] = r6;
        r7 = r5[17];
        r2 = Reflect.apply(r7, r1, []);
        r2 = r5[11];
        if (!(r2)) {
          r5[15] = r3;
        } else {
          r3 = false;
          r5[15] = r3;
          r10 = {visible: null, expanded: null, edge: null, offsetRatio: null, itemIds: null, pinnedItems: null};
          r7 = r5[5];
          r10.visible = r7;
          r7 = r5[6];
          r10.expanded = r7;
          r7 = r5[8];
          r10.edge = r7;
          r7 = r5[9];
          r10.offsetRatio = r7;
          r12 = r5[10];
          r11 = r12.map;
          r7 = make25938(r1);
          r7 = Reflect.apply(r11, r12, [r7]);
          r10.itemIds = r7;
          r7 = globalThis;
          r12 = H.globalValue("Object");
          r11 = r12.fromEntries;
          r14 = r5[10];
          r13 = r14.filter;
          r7 = make25939(r1);
          r14 = Reflect.apply(r13, r14, [r7]);
          r13 = r14.map;
          r7 = make25940(r1);
          r7 = Reflect.apply(r13, r14, [r7]);
          r7 = Reflect.apply(r11, r12, [r7]);
          r10.pinnedItems = r7;
          r11 = r5[0];
          r7 = r5[1];
          r7 = r7[1];
          r7 = Reflect.apply(r11, r1, [r7]);
          r7 = r7.saveEdgeRailPrefs;
          r7 = Reflect.apply(r7, r1, [r10]);
        }
        return r1;
      }
      r7 = {};
      r15 = r6[r8];
      r16 = r7;
      r10 = H.spread(r16, r15);
      r16 = r7;
      r15 = r9;
      r9 = H.spread(r16, r15);
      r6[r8] = r7;
      r5[10] = r6;
      r5 = r5[17];
      r3 = Reflect.apply(r5, r1, []);
      return r1;
    }, env);
  }

  // F15372 · restoreFromEdgeRail
  function make15372(env) {
    return H.capture(function restoreFromEdgeRail(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = env;
      r4 = H.scope(null);
      r5 = arg1;
      r4[0] = r5;
      r6 = r3[10];
      r5 = r6.findIndex;
      r4 = make25947(r4);
      r6 = Reflect.apply(r5, r6, [r4]);
      r0 = 0;
      if (!(r6 < r0)) {
        r4 = r3[10];
        r7 = r4[r6];
        r4 = r7.active;
        r1 = false;
        r2 = true;
        r2 = r4 === r2;
        if (!(r2 === r1)) {
          r5 = r3[10];
          r4 = r5.slice;
          r4 = Reflect.apply(r4, r5, []);
          r5 = {};
          r9 = r5;
          r8 = r7;
          r7 = H.spread(r9, r8);
          H.own(r5, "active", r1);
          r4[r6] = r5;
          r3[10] = r4;
          r3 = r3[17];
          r1 = void 0;
          r1 = Reflect.apply(r3, r1, []);
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F15373 · useEdgeRail
  function make15373(env) {
    return H.capture(function useEdgeRail() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      r4 = env;
      r6 = r4[0];
      r5 = r4[1];
      r5 = r5[3];
      r2 = void 0;
      r5 = Reflect.apply(r6, r2, [r5]);
      r5 = r5.c;
      r0 = 2;
      r10 = Reflect.apply(r5, r2, [r0]);
      r5 = r4[2];
      r6 = r5.useState;
      r4 = r4[12];
      r4 = Reflect.apply(r6, r2, [r4]);
      r8 = r4;
      r6 = H.begin(r8);
      r4 = r8;
      step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
      r4 = r6;
      r1 = r4 === r2;
      r4 = void 0;
      if (!(r1)) {
        r4 = r7;
      }
      r7 = void 0;
      if (!(r1)) {
        step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
        r9 = r6;
        r3 = r9 === r2;
        r7 = void 0;
        r1 = r3;
        if (!(r3)) {
          r7 = r8;
          r1 = r3;
        }
      }
      r8 = H.scope(env);
      r8[0] = r7;
      if (!(r1)) {
        H.close(r6, false);
      }
      r7 = r10[0];
      r6 = globalThis;
      r11 = H.globalValue("Symbol");
      r9 = r11.for;
      r6 = "react.memo_cache_sentinel";
      r6 = Reflect.apply(r9, r11, [r6]);
      if (!(r7 === r6)) {
        r7 = r10[0];
        r6 = r10[1];
      } else {
        r8 = make25949(r8);
        r9 = [];
        r0 = 0;
        r10[r0] = r8;
        r0 = 1;
        r10[r0] = r9;
        r6 = r9;
        r7 = r8;
      }
      r5 = r5.useEffect;
      r5 = Reflect.apply(r5, r2, [r7, r6]);
      return r4;
    }, env);
  }

  // F25938
  function make25938(env) {
    return H.capture(function fn25938(arg1) {
      return arg1.id;
    }, env);
  }

  // F25939
  function make25939(env) {
    return H.capture(function fn25939(arg1) {
      const get_id = arg1.id;
      const get_startsWith = get_id.startsWith;
      return Reflect.apply(get_startsWith, get_id, ["extension:"]);
    }, env);
  }

  // F25940
  function make25940(env) {
    return H.capture(function fn25940(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = arg1;
      r2 = r5.id;
      r1 = [];
      r1[0] = r2;
      r2 = {id: null, labelKey: null};
      r3 = r5.id;
      r2.id = r3;
      r3 = r5.labelKey;
      r2.labelKey = r3;
      r3 = r5.label;
      r0 = void 0;
      if (!(!(r3 === r0))) {
        r3 = {};
      } else {
        r4 = {label: null};
        r6 = r5.label;
        r4.label = r6;
        r3 = r4;
      }
      r8 = r2;
      r7 = r3;
      r3 = H.spread(r8, r7);
      r3 = r5.iconUri;
      if (!(!(r3 === r0))) {
        r3 = {};
      } else {
        r4 = {iconUri: null};
        r6 = r5.iconUri;
        r4.iconUri = r6;
        r3 = r4;
      }
      r8 = r2;
      r7 = r3;
      r3 = H.spread(r8, r7);
      r3 = r5.icon;
      H.own(r2, "icon", r3);
      r3 = r5.group;
      if (!(!(r3 === r0))) {
        r3 = {};
      } else {
        r4 = {group: null};
        r5 = r5.group;
        r4.group = r5;
        r3 = r4;
      }
      r8 = r2;
      r7 = r3;
      r3 = H.spread(r8, r7);
      r3 = "token";
      H.own(r2, "tone", r3);
      r3 = "entry";
      H.own(r2, "kind", r3);
      r1[1] = r2;
      return r1;
    }, env);
  }

  // F25941
  function make25941(env) {
    return H.capture(function fn25941(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = arg1;
      if (r2) {
        r1 = env;
        r0 = r1[15];
        if (!(r0)) {
          r1 = r1[20];
          r0 = void 0;
          r0 = Reflect.apply(r1, r0, [r2]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F25942
  function make25942(env) {
    return H.capture(function fn25942() {
      return void 0;
    }, env);
  }

  // F25943
  function make25943(env) {
    return H.capture(function fn25943() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = env;
      r2 = true;
      r3[11] = r2;
      r4 = r3[17];
      r0 = void 0;
      r1 = Reflect.apply(r4, r0, []);
      r1 = r3[15];
      if (r1) {
        r1 = r3[11];
        if (!(r1)) {
          r3[15] = r2;
        } else {
          r2 = false;
          r3[15] = r2;
          r4 = {visible: null, expanded: null, edge: null, offsetRatio: null, itemIds: null, pinnedItems: null};
          r5 = r3[5];
          r4.visible = r5;
          r5 = r3[6];
          r4.expanded = r5;
          r5 = r3[8];
          r4.edge = r5;
          r5 = r3[9];
          r4.offsetRatio = r5;
          r7 = r3[10];
          r6 = r7.map;
          r5 = make25938(r0);
          r5 = Reflect.apply(r6, r7, [r5]);
          r4.itemIds = r5;
          r5 = globalThis;
          r7 = H.globalValue("Object");
          r6 = r7.fromEntries;
          r9 = r3[10];
          r8 = r9.filter;
          r5 = make25939(r0);
          r9 = Reflect.apply(r8, r9, [r5]);
          r8 = r9.map;
          r5 = make25940(r0);
          r5 = Reflect.apply(r8, r9, [r5]);
          r5 = Reflect.apply(r6, r7, [r5]);
          r4.pinnedItems = r5;
          r5 = r3[0];
          r3 = r3[1];
          r3 = r3[1];
          r3 = Reflect.apply(r5, r0, [r3]);
          r3 = r3.saveEdgeRailPrefs;
          r3 = Reflect.apply(r3, r0, [r4]);
        }
      }
      return r0;
    }, env);
  }

  // F25944
  function make25944(env) {
    return H.capture(function fn25944(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const value = env[0];
      const get_some = value.some;
      const value2 = make33464(scope);
      const value3 = Reflect.apply(get_some, value, [value2]);
      return !value3;
    }, env);
  }

  // F25945
  function make25945(env) {
    return H.capture(function fn25945(arg1) {
      return arg1.id;
    }, env);
  }

  // F25946
  function make25946(env) {
    return H.capture(function fn25946(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      r2 = r4.id;
      r0 = r2.startsWith;
      r1 = "extension:";
      r2 = Reflect.apply(r0, r2, [r1]);
      r0 = !r2;
      if (r2) {
        r2 = env;
        r3 = r2[0];
        r2 = r3.has;
        r5 = r4.id;
        r4 = r5.slice;
        r1 = r1.length;
        r1 = Reflect.apply(r4, r5, [r1]);
        r0 = Reflect.apply(r2, r3, [r1]);
      }
      return r0;
    }, env);
  }

  // F25947
  function make25947(env) {
    return H.capture(function fn25947(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id === value;
    }, env);
  }

  // F25948
  function make25948(env) {
    return H.capture(function fn25948(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      const get_id2 = value.id;
      return get_id === get_id2;
    }, env);
  }

  // F25949 · t0
  function make25949(env) {
    return H.capture(function t0() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r3 = env.p;
      r5 = r3[13];
      r2 = r5.add;
      r4 = r1[0];
      r2 = Reflect.apply(r2, r5, [r4]);
      r2 = r3[12];
      r0 = void 0;
      r2 = Reflect.apply(r4, r0, [r2]);
      r2 = r3[14];
      if (!(r2)) {
        r4 = r3[0];
        r2 = r3[1];
        r2 = r2[1];
        r2 = Reflect.apply(r4, r0, [r2]);
        r2 = r2.loadEdgeRailPrefs;
        r5 = Reflect.apply(r2, r0, []);
        r4 = r5.then;
        r2 = make25941(r3);
        r5 = Reflect.apply(r4, r5, [r2]);
        r4 = r5.catch;
        r2 = make25942(r0);
        r5 = Reflect.apply(r4, r5, [r2]);
        r4 = r5.then;
        r2 = make25943(r3);
        r2 = Reflect.apply(r4, r5, [r2]);
        r3[14] = r2;
      }
      r1 = make33465(r1);
      return r1;
    }, env);
  }

  // F33464
  function make33464(env) {
    return H.capture(function fn33464(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      const get_id2 = value.id;
      return get_id === get_id2;
    }, env);
  }

  // F33465
  function make33465(env) {
    return H.capture(function fn33465() {
      const get_p = env.p;
      const value = get_p[13];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  return make2183(void 0);
};
