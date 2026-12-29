// Metro 2484 · useEdgeRailPages
module.exports = function(H) {
  // F2485
  function make2485(env) {
    return H.capture(function module2484(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useEdgeRailPages = make17084(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      const value3 = {feedback: "feedback.title", timers: "drawer.logo.timers", bookmarks: "drawer.logo.bookmarks", stats: "drawer.logo.stats", announcements: "drawer.logo.announcements", market: "misc.rail.market", settings: "settings.title", hostweb: "hostWeb.title", devices: "settings.devices.title", models: "settings.models.title", language: "settings.language.title", about: "about.title", privacy: "settings.privacy.title", permissions: "settings.permissions.title", theme: "edgeRail.action.theme"};
      scope[3] = value3;
      const value4 = ["feedback", "timers", "bookmarks", "stats", "announcements"];
      scope[4] = value4;
      const value5 = ["market", "settings", "hostweb"];
      scope[5] = value5;
      const value6 = ["devices", "models", "language", "about", "privacy", "permissions"];
      scope[6] = value6;
      const get_filter = value5.filter;
      const value7 = make17085(void 0);
      const value8 = Reflect.apply(get_filter, value5, [value7]);
      const value9 = [];
      const value10 = H.append(value9, value8, 0);
      H.append(value9, value6, value10);
      scope[7] = value9;
      const value11 = ["theme"];
      scope[8] = value11;
      return void 0;
    }, env);
  }

  // F17084 · useEdgeRailPages
  function make17084(env) {
    return H.capture(function useEdgeRailPages(arg1) {
      const scope = H.scope(env);
      const get_activeKey = arg1.activeKey;
      scope[0] = get_activeKey;
      const get_openKey = arg1.openKey;
      const get_closeTop = arg1.closeTop;
      const get_openExtra = arg1.openExtra;
      const get_closeExtra = arg1.closeExtra;
      const get_runAction = arg1.runAction;
      const get_extensionEntries = arg1.extensionEntries;
      scope[1] = get_extensionEntries;
      const get_openExtensionRail = arg1.openExtensionRail;
      scope[2] = get_openExtensionRail;
      scope[3] = void 0;
      scope[4] = void 0;
      scope[5] = void 0;
      scope[6] = void 0;
      scope[7] = void 0;
      scope[8] = void 0;
      const value = env[2];
      const get_useRef = value.useRef;
      const value2 = get_useRef(get_openKey);
      scope[3] = value2;
      value2.current = get_openKey;
      const get_useRef2 = value.useRef;
      const value3 = get_useRef2(get_closeTop);
      scope[4] = value3;
      value3.current = get_closeTop;
      const get_useRef3 = value.useRef;
      const value4 = get_useRef3(get_openExtra);
      scope[5] = value4;
      value4.current = get_openExtra;
      const get_useRef4 = value.useRef;
      const value5 = get_useRef4(get_closeExtra);
      scope[6] = value5;
      value5.current = get_closeExtra;
      const get_useRef5 = value.useRef;
      const value6 = get_useRef5(get_runAction);
      scope[7] = value6;
      value6.current = get_runAction;
      const get_useRef6 = value.useRef;
      const value7 = get_useRef6(get_openExtensionRail);
      scope[8] = value7;
      value7.current = get_openExtensionRail;
      const get_useEffect = value.useEffect;
      const value8 = [];
      const value9 = make27446(scope);
      get_useEffect(value9, value8);
      const get_useEffect2 = value.useEffect;
      const value10 = [];
      value10[0] = get_activeKey;
      value10[1] = get_extensionEntries;
      const value11 = make27447(scope);
      get_useEffect2(value11, value10);
      const get_useEffect3 = value.useEffect;
      const value12 = [];
      value12[0] = get_extensionEntries;
      value12[1] = get_openExtensionRail;
      const value13 = make27448(scope);
      get_useEffect3(value13, value12);
      return void 0;
    }, env);
  }

  // F17085
  function make17085(env) {
    return H.capture(function fn17085(arg1) {
      return arg1 !== "hostweb";
    }, env);
  }

  // F27446
  function make27446(env) {
    return H.capture(function fn27446() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[4];
      const get_map = value.map;
      const value2 = make34298(env);
      const value3 = Reflect.apply(get_map, value, [value2]);
      const value4 = [];
      const value5 = H.append(value4, value3, 0);
      const value6 = get_p[5];
      const value7 = [];
      const value8 = H.append(value7, value6, 0);
      const value9 = get_p[6];
      H.append(value7, value9, value8);
      const get_map2 = value7.map;
      const value10 = make34299(env);
      const value11 = Reflect.apply(get_map2, value7, [value10]);
      const value12 = H.append(value4, value11, value5);
      const value13 = get_p[8];
      const get_map3 = value13.map;
      const value14 = make34300(env);
      const value15 = Reflect.apply(get_map3, value13, [value14]);
      H.append(value4, value15, value12);
      scope[0] = value4;
      return make34301(scope);
    }, env);
  }

  // F27447
  function make27447(env) {
    return H.capture(function fn27447() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r7 = env;
              r0 = void 0;
              r3 = void 0;
              r10 = void 0;
              r6 = void 0;
              r5 = env.p;
              r14 = r5[4];
              r4 = [];
              r13 = 0;
              r15 = r4;
              r13 = H.append(r15, r14, r13);
              r14 = r5[7];
              r15 = r4;
              r1 = H.append(r15, r14, r13);
              r1 = r4;
              r2 = H.begin(r1);
            case 48:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r9 = step.value; } else { r2 = r9 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 171; continue; }
              handler = 164;
              r3 = r9;
              r4 = r7[0];
              r8 = r4;
              if (r9 === r4) { block = 109; continue; }
              r9 = r5[0];
              r4 = r5[1];
              r4 = r4[2];
              r4 = Reflect.apply(r9, r0, [r4]);
              r9 = r4.restoreFromStack;
              r4 = r3;
              r4 = Reflect.apply(r9, r0, [r4]);
              block = 162; continue;
            case 109:
              handler = 164;
              r9 = r5[0];
              r4 = r5[1];
              r4 = r4[2];
              r4 = Reflect.apply(r9, r0, [r4]);
              r9 = r4.minimizeToStack;
              r4 = {key: null, labelKey: null};
              r12 = r3;
              r4.key = r12;
              r11 = r5[3];
              r11 = r11[r12];
              r4.labelKey = r11;
              r4 = Reflect.apply(r9, r0, [r4]);
            case 162:
              handler = 164;
              block = 48; continue;
            case 164:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 171:
              handler = -1;
              r9 = r7[0];
              r8 = r9;
              r1 = null;
              r3 = r9 == r1;
              r2 = void 0;
              if (r3) { block = 205; continue; }
              r4 = r9.startsWith;
              r3 = "extension:";
              r2 = Reflect.apply(r4, r9, [r3]);
            case 205:
              handler = -1;
              if (!r2) { block = 361; continue; }
              r2 = H.scope(null);
              r9 = r8;
              r4 = r9.slice;
              r3 = "extension:";
              r3 = r3.length;
              r3 = Reflect.apply(r4, r9, [r3]);
              r2[0] = r3;
              r9 = r7[1];
              r3 = r9 == r1;
              r4 = void 0;
              if (r3) { block = 273; continue; }
              r3 = r9.find;
              r2 = make34302(r2);
              r4 = Reflect.apply(r3, r9, [r2]);
            case 273:
              handler = -1;
              if (!r4) { block = 361; continue; }
              r3 = r5[0];
              r2 = r5[1];
              r2 = r2[2];
              r2 = Reflect.apply(r3, r0, [r2]);
              r3 = r2.minimizeToStack;
              r2 = {key: null, labelKey: null, label: null, iconUri: null};
              r9 = r8;
              r2.key = r9;
              r9 = r4.entry;
              r9 = r9.name;
              r2.labelKey = r9;
              r9 = r4.entry;
              r9 = r9.name;
              r2.label = r9;
              r4 = r4.iconUri;
              r2.iconUri = r4;
              r2 = Reflect.apply(r3, r0, [r2]);
            case 361:
              handler = -1;
              r2 = r7[1];
              if (!(r2 == r1)) { block = 373; continue; }
              r2 = [];
            case 373:
              handler = -1;
              r3 = r2;
              r9 = H.begin(r3);
              r2 = globalThis;
              r4 = "extension:";
            case 387:
              handler = -1;
              r11 = r3;
              step = H.next(r9); if (step) { r11 = step.value; } else { r9 = r11 = void 0; };
              r12 = r9;
              if (r12 === r0) { block = 476; continue; }
              handler = 469;
              r12 = r11.slug;
              r11 = H.globalValue("HermesInternal");
              r11 = r11.concat;
              r12 = Reflect.apply(r11, r4, [r12]);
              r10 = r12;
              r11 = r7[0];
              r8 = r11;
              if (r12 === r11) { block = 467; continue; }
              r12 = r5[0];
              r11 = r5[1];
              r11 = r11[2];
              r11 = Reflect.apply(r12, r0, [r11]);
              r12 = r11.restoreFromStack;
              r11 = r10;
              r11 = Reflect.apply(r12, r0, [r11]);
            case 467:
              handler = 469;
              block = 387; continue;
            case 469:
              handler = -1;
              r3 = caught;
              H.close(r9, true);
              throw r3;
            case 476:
              handler = -1;
              r3 = H.globalValue("Set");
              r9 = r7[1];
              if (!(r9 == r1)) { block = 494; continue; }
              r9 = [];
            case 494:
              handler = -1;
              r2 = r9.map;
              r1 = make34303(r0);
              r15 = Reflect.apply(r2, r9, [r1]);
              r2 = void 0;
              r16 = r2;
              r1 = Reflect.construct(r3, [r15]);
              r3 = H.isObject(r1) ? r1 : r2;
              r2 = r5[0];
              r1 = r5[1];
              r1 = r1[2];
              r1 = Reflect.apply(r2, r0, [r1]);
              r1 = r1.edgeRailStackSnapshot;
              r9 = Reflect.apply(r1, r0, []);
              r1 = r9;
              r2 = H.begin(r1);
            case 557:
              handler = -1;
              r9 = r1;
              step = H.next(r2); if (step) { r9 = step.value; } else { r2 = r9 = void 0; };
              r10 = r2;
              if (r10 === r0) { block = 699; continue; }
              handler = 692;
              r6 = r9;
              r9 = r9.key;
              if (!(typeof r9 === "string")) { block = 687; continue; }
              r9 = r6;
              r10 = r9.key;
              r9 = r10.startsWith;
              r9 = Reflect.apply(r9, r10, [r4]);
              if (!r9) { block = 687; continue; }
              r10 = r3.has;
              r9 = r6;
              r9 = r9.key;
              r9 = Reflect.apply(r10, r3, [r9]);
              if (r9) { block = 687; continue; }
              r9 = r6;
              r10 = r9.key;
              r9 = r7[0];
              r8 = r9;
              if (r10 === r9) { block = 687; continue; }
              r10 = r5[0];
              r9 = r5[1];
              r9 = r9[2];
              r9 = Reflect.apply(r10, r0, [r9]);
              r10 = r9.removeFromStack;
              r9 = r6;
              r9 = r9.key;
              r9 = Reflect.apply(r10, r0, [r9]);
            case 687:
              handler = 692;
              block = 557; continue;
            case 692:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 699:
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

  // F27448
  function make27448(env) {
    return H.capture(function fn27448() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r4 = r2[1];
            if (!r4) { block = 17; continue; }
            r1 = r2[2];
            if (r1) { block = 21; continue; }
          case 17:
            r0 = void 0;
            return r0;
          case 21:
            r1 = H.scope(env);
            r3 = r4.map;
            r2 = make34304(r2);
            r2 = Reflect.apply(r3, r4, [r2]);
            r1[0] = r2;
            r1 = make34305(r1);
            return r1;
        }
      }
    }, env);
  }

  // F34298
  function make34298(env) {
    return H.capture(function fn34298(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_registerEdgeRailEntry = value4.registerEdgeRailEntry;
      const value5 = {labelKey: null, restore: null, minimize: null};
      const value6 = get_p[3];
      const value7 = value6[arg1];
      value5.labelKey = value7;
      value5.restore = make37551(scope);
      value5.minimize = make37552(env);
      return get_registerEdgeRailEntry(arg1, value5);
    }, env);
  }

  // F34299
  function make34299(env) {
    return H.capture(function fn34299(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_registerEdgeRailEntry = value4.registerEdgeRailEntry;
      const value5 = {labelKey: null, restore: null, minimize: null};
      const value6 = get_p[3];
      const value7 = value6[arg1];
      value5.labelKey = value7;
      value5.restore = make37553(scope);
      value5.minimize = make37554(scope);
      return get_registerEdgeRailEntry(arg1, value5);
    }, env);
  }

  // F34300
  function make34300(env) {
    return H.capture(function fn34300(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_registerEdgeRailEntry = value4.registerEdgeRailEntry;
      const value5 = {labelKey: null, run: null};
      const value6 = get_p[3];
      const value7 = value6[arg1];
      value5.labelKey = value7;
      value5.run = make37555(scope);
      return get_registerEdgeRailEntry(arg1, value5);
    }, env);
  }

  // F34301
  function make34301(env) {
    return H.capture(function fn34301() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r0 = r0[0];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 15:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 42; continue; }
              handler = 35;
              r3 = Reflect.apply(r3, r0, []);
              block = 15; continue;
            case 35:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 42:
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

  // F34302
  function make34302(env) {
    return H.capture(function fn34302(arg1) {
      const get_slug = arg1.slug;
      const value = env[0];
      return get_slug === value;
    }, env);
  }

  // F34303
  function make34303(env) {
    return H.capture(function fn34303(arg1) {
      const get_slug = arg1.slug;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "extension:", [get_slug]);
    }, env);
  }

  // F34304
  function make34304(env) {
    return H.capture(function fn34304(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const get_slug = arg1.slug;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value = Reflect.apply(get_concat, "extension:", [get_slug]);
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[1];
      const value5 = value2(value4);
      const get_registerEdgeRailEntry = value5.registerEdgeRailEntry;
      const value6 = {labelKey: null, label: null, iconUri: null, restore: null, minimize: null};
      const get_entry = arg1.entry;
      const get_name = get_entry.name;
      value6.labelKey = get_name;
      const get_entry2 = arg1.entry;
      const get_name2 = get_entry2.name;
      value6.label = get_name2;
      const get_iconUri = arg1.iconUri;
      value6.iconUri = get_iconUri;
      value6.restore = make37556(scope);
      value6.minimize = make37557(env);
      return get_registerEdgeRailEntry(value, value6);
    }, env);
  }

  // F34305
  function make34305(env) {
    return H.capture(function fn34305() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r0 = r0[0];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 15:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 42; continue; }
              handler = 35;
              r3 = Reflect.apply(r3, r0, []);
              block = 15; continue;
            case 35:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 42:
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

  // F37551
  function make37551(env) {
    return H.capture(function fn37551() {
      const get_p = env.p;
      const value = get_p[3];
      const get_current = value.current;
      const value2 = env[0];
      return Reflect.apply(get_current, value, [value2]);
    }, env);
  }

  // F37552
  function make37552(env) {
    return H.capture(function fn37552() {
      const value = env[4];
      const get_current = value.current;
      return Reflect.apply(get_current, value, []);
    }, env);
  }

  // F37553
  function make37553(env) {
    return H.capture(function fn37553() {
      const get_p = env.p;
      const value = get_p[5];
      const get_current = value.current;
      const value2 = env[0];
      return Reflect.apply(get_current, value, [value2]);
    }, env);
  }

  // F37554
  function make37554(env) {
    return H.capture(function fn37554() {
      const get_p = env.p;
      const value = get_p[6];
      const get_current = value.current;
      const value2 = env[0];
      return Reflect.apply(get_current, value, [value2]);
    }, env);
  }

  // F37555 · run
  function make37555(env) {
    return H.capture(function run() {
      const get_p = env.p;
      const value = get_p[7];
      const get_current = value.current;
      const value2 = env[0];
      return Reflect.apply(get_current, value, [value2]);
    }, env);
  }

  // F37556 · restore
  function make37556(env) {
    return H.capture(function restore() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env.p;
      r4 = r1[8];
      r3 = r4.current;
      r0 = null;
      r0 = r3 == r0;
      r1 = void 0;
      if (!(r0)) {
        r2 = env;
        r2 = r2[0];
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F37557 · minimize
  function make37557(env) {
    return H.capture(function minimize() {
      const value = env[4];
      const get_current = value.current;
      return Reflect.apply(get_current, value, []);
    }, env);
  }

  return make2485(void 0);
};
