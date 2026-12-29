// Metro 1921 · ExtensionMarketScreen
module.exports = function(H) {
  // F1922
  function make1922(env) {
    return H.capture(function module1921(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make13577(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value7;
      const value8 = dependencies[4];
      const imported5 = metroRequire(value8);
      scope[4] = imported5;
      const value9 = dependencies[0];
      const imported6 = metroRequire(value9);
      const get_default3 = imported6.default;
      const value10 = dependencies[5];
      const imported7 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[5] = value11;
      const value12 = dependencies[0];
      const imported8 = metroRequire(value12);
      const get_default4 = imported8.default;
      const value13 = dependencies[6];
      const imported9 = metroRequire(value13);
      const value14 = Reflect.apply(get_default4, imported8, [imported9]);
      scope[6] = value14;
      const value15 = dependencies[0];
      const imported10 = metroRequire(value15);
      const get_default5 = imported10.default;
      const value16 = dependencies[7];
      const imported11 = metroRequire(value16);
      const value17 = Reflect.apply(get_default5, imported10, [imported11]);
      scope[7] = value17;
      const value18 = dependencies[8];
      const imported12 = metroRequire(value18);
      scope[8] = imported12;
      scope[9] = 3;
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value19 = {flex: null, content: null, section: null, sectionHead: null, sectionTitle: null, sectionHint: null, more: null, moreText: null, empty: null};
      const value20 = {flex: 1};
      value19.flex = value20;
      const value21 = {paddingHorizontal: 16, paddingTop: 12, paddingBottom: 32, gap: 20};
      value19.content = value21;
      const value22 = {gap: 12};
      value19.section = value22;
      const value23 = {flexDirection: "row", alignItems: "flex-start", justifyContent: "space-between", gap: 8};
      value19.sectionHead = value23;
      const value24 = {fontSize: 17, fontWeight: "700"};
      value19.sectionTitle = value24;
      const value25 = {fontSize: 12.5, lineHeight: 18, marginTop: 2};
      value19.sectionHint = value25;
      const value26 = {flexDirection: "row", alignItems: "center", gap: 2, paddingVertical: 4};
      value19.more = value26;
      const value27 = {fontSize: 13, fontWeight: "600"};
      value19.moreText = value27;
      const value28 = {fontSize: 13, textAlign: "center", paddingVertical: 20};
      value19.empty = value28;
      const value29 = Reflect.apply(get_create, get_StyleSheet, [value19]);
      scope[10] = value29;
      return void 0;
    }, env);
  }

  // F13577 · ExtensionMarketScreen
  function make13577(env) {
    return H.capture(function ExtensionMarketScreen(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49;
      r0 = null;
      return r0;
    }, env);
  }

  // F24435
  function make24435(env) {
    return H.capture(function fn24435() {
      return make32732(env);
    }, env);
  }

  // F24436
  function make24436(env) {
    return H.capture(function fn24436() {
      const value = env[7];
      value(true);
      const get_p = env.p;
      const value2 = get_p[2];
      const get_default = value2.default;
      const value3 = make32733(env);
      const value4 = get_default(value3);
      value4();
      return void 0;
    }, env);
  }

  // F24437 · appCardData
  function make24437(env) {
    return H.capture(function appCardData(arg1) {
    }, env);
  }

  // F24438 · deviceCardData
  function make24438(env) {
    return H.capture(function deviceCardData(arg1) {
    }, env);
  }

  // F24439
  function make24439(env) {
    return H.capture(function fn24439(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r5 = env;
      r1 = env.p;
      r2 = r1[8];
      r4 = r2.jsx;
      r1 = r1[5];
      r3 = r1.default;
      r1 = r5[9];
      if (!(typeof r1 === "function")) {
        r10 = "Trying to call a non-function";
        r1 = H.invalid(r10);
      }
      r1 = arg1;
      r6 = {id: null, name: null, author: null, version: null, downloads: "", description: null, icon: null, screenshots: null, publicUrl: null};
      r2 = r1.slug;
      r6.id = r2;
      r2 = r1.name;
      r6.name = r2;
      r2 = r1.author;
      r0 = null;
      if (!(!(r2 == r0))) {
        r2 = null;
      }
      r6.author = r2;
      r2 = r1.versionName;
      r6.version = r2;
      r7 = r1.description;
      if (!(!(r7 == r0))) {
        r7 = r1.purpose;
      }
      if (!(!(r7 == r0))) {
        r7 = null;
      }
      r2 = {item: null, actionLabel: null, canInstall: true, onInstall: null};
      r6.description = r7;
      r7 = r1.iconUrl;
      r6.icon = r7;
      r7 = [];
      r6.screenshots = r7;
      r7 = r1.publicUrl;
      r6.publicUrl = r7;
      r2.item = r6;
      r7 = r5[3];
      r6 = "extensionMarket.viewDetail";
      r0 = void 0;
      r6 = Reflect.apply(r7, r0, [r6]);
      r2.actionLabel = r6;
      r5 = r5[1];
      r2.onInstall = r5;
      r1 = r1.slug;
      r1 = Reflect.apply(r4, r0, [r3, r2, r1]);
      return r1;
    }, env);
  }

  // F24440
  function make24440(env) {
    return H.capture(function fn24440(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r5 = env;
      r1 = env.p;
      r2 = r1[8];
      r4 = r2.jsx;
      r1 = r1[5];
      r3 = r1.default;
      r1 = r5[10];
      if (!(typeof r1 === "function")) {
        r10 = "Trying to call a non-function";
        r1 = H.invalid(r10);
      }
      r1 = arg1;
      r2 = {item: null, actionLabel: null, canInstall: true, onInstall: null};
      r6 = {id: null, name: null, author: null, version: null, downloads: null, description: null, icon: null, screenshots: null, publicUrl: null};
      r7 = r1.id;
      r6.id = r7;
      r7 = r1.name;
      r6.name = r7;
      r7 = r1.author;
      r6.author = r7;
      r7 = r1.version;
      r6.version = r7;
      r7 = r1.downloads;
      r6.downloads = r7;
      r7 = r1.description;
      r6.description = r7;
      r7 = r1.icon;
      r6.icon = r7;
      r7 = r1.screenshots;
      r6.screenshots = r7;
      r7 = r1.publicUrl;
      r6.publicUrl = r7;
      r2.item = r6;
      r7 = r5[3];
      r6 = "extensionMarket.viewDetail";
      r0 = void 0;
      r6 = Reflect.apply(r7, r0, [r6]);
      r2.actionLabel = r6;
      r5 = r5[2];
      r2.onInstall = r5;
      r1 = r1.id;
      r1 = Reflect.apply(r4, r0, [r3, r2, r1]);
      return r1;
    }, env);
  }

  // F32732
  function make32732(env) {
    return H.capture(function fn32732() {
      const value = env[8];
      value.current = false;
      return void 0;
    }, env);
  }

  // F32733
  function make32733(env) {
    return H.capture(function fn32733() {
      const scope = H.scope(env);
      scope[8] = 0;
      scope[9] = 0;
      scope[7] = 0;
      return H.generator(make37010(scope));
    }, env);
  }

  // F37010 · ?anon_0_
  function make37010(env) {
    return H.capture(function fn37010() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[9];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1342; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r16 = r2;
              r7 = 3;
              r5 = 1;
              r15 = 4;
              r14 = 0;
              r13 = env.p;
              r12 = void 0;
              r11 = globalThis;
              r10 = r13.p;
              r9 = false;
              r8 = 5;
              if (r16 === r7) { block = 1308; continue; }
            case 63:
              handler = 1247;
              r2 = r4;
              r1[9] = r4;
              r16 = r1[8];
              if (r14 === r16) { block = 1042; continue; }
              if (r5 === r16) { block = 1000; continue; }
              if (r4 === r16) { block = 944; continue; }
              if (r7 === r16) { block = 533; continue; }
              if (r15 === r16) { block = 524; continue; }
              if (r3 === r5) { block = 515; continue; }
              if (r3 === r4) { block = 463; continue; }
              r1[2] = r0;
              r16 = r0;
              r18 = H.begin(r16);
              r1[2] = r16;
              r1[3] = r12;
              r17 = r18;
              step = H.next(r17); if (step) { r16 = step.value; } else { r17 = r16 = void 0; };
              r20 = r17;
              r17 = r20 === r12;
              if (r17) { block = 162; continue; }
              r1[3] = r16;
            case 162:
              handler = 1247;
              r18 = r1[4];
              r16 = r1[3];
              r18[2] = r16;
              r1[3] = r12;
              r16 = r20;
              if (r17) { block = 218; continue; }
              r19 = r1[2];
              r18 = r20;
              step = H.next(r18); if (step) { r20 = step.value; } else { r18 = r20 = void 0; };
              r19 = r18 === r12;
              r17 = r19;
              r16 = r18;
              if (r19) { block = 218; continue; }
              r1[3] = r20;
              r17 = r19;
              r16 = r18;
            case 218:
              handler = 1247;
              r19 = r1[4];
              r18 = r1[3];
              r19[3] = r18;
              if (r17) { block = 236; continue; }
              H.close(r16, false);
            case 236:
              handler = 1247;
              r16 = r1[5];
              r16 = r16[8];
              r16 = r16.current;
              if (r16) { block = 304; continue; }
              r1[7] = r14;
              r16 = r1[5];
              r16 = r16[8];
              r16 = r16.current;
              if (!r16) { block = 285; continue; }
              r16 = r1[5];
              r16 = r16[7];
              r16 = Reflect.apply(r16, r12, [r9]);
            case 285:
              handler = 1247;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r16 = {value: void 0, done: true};
              return r16;
            case 304:
              handler = 1247;
              r16 = r1[4];
              r18 = r1[5];
              r20 = r16[3];
              r19 = r20.filter;
              r17 = make38441(r12);
              r20 = Reflect.apply(r19, r20, [r17]);
              r19 = r20.map;
              r17 = make38442(r12);
              r17 = Reflect.apply(r19, r20, [r17]);
              r16[4] = r17;
              r17 = r18[6];
              r19 = r18.p;
              r21 = r19[0];
              r20 = r19[1];
              r20 = r20[13];
              r20 = Reflect.apply(r21, r12, [r20]);
              r20 = r20.markInstalled;
              r21 = r19[0];
              r19 = r19[1];
              r19 = r19[13];
              r19 = Reflect.apply(r21, r12, [r19]);
              r21 = r19.marketItemsFromPage;
              r19 = r16[2];
              r18 = r18[4];
              r19 = Reflect.apply(r21, r12, [r19, r18]);
              r18 = r16[4];
              r22 = H.globalValue("Object");
              r21 = r22.keys;
              r16 = r16[1];
              r16 = Reflect.apply(r21, r22, [r16]);
              r16 = Reflect.apply(r20, r12, [r19, r18, r16]);
              r16 = Reflect.apply(r17, r12, [r16]);
              r1[7] = r4;
              block = 756; continue;
            case 463:
              handler = 1247;
              r1[7] = r14;
              r16 = r1[5];
              r16 = r16[8];
              r16 = r16.current;
              if (!r16) { block = 496; continue; }
              r16 = r1[5];
              r16 = r16[7];
              r16 = Reflect.apply(r16, r12, [r9]);
            case 496:
              handler = 1247;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 515:
              handler = 1247;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 524:
              handler = 1247;
              r1[7] = r4;
              block = 756; continue;
            case 533:
              handler = 1247;
              if (r3 === r5) { block = 935; continue; }
              if (r3 === r4) { block = 883; continue; }
              r1[0] = r0;
              r16 = r0;
              r18 = H.begin(r16);
              r1[0] = r16;
              r1[1] = r12;
              r17 = r18;
              step = H.next(r17); if (step) { r16 = step.value; } else { r17 = r16 = void 0; };
              r20 = r17;
              r17 = r20 === r12;
              if (r17) { block = 586; continue; }
              r1[1] = r16;
            case 586:
              handler = 1247;
              r18 = r1[4];
              r16 = r1[1];
              r18[0] = r16;
              r1[1] = r12;
              r16 = r20;
              if (r17) { block = 642; continue; }
              r19 = r1[0];
              r18 = r20;
              step = H.next(r18); if (step) { r20 = step.value; } else { r18 = r20 = void 0; };
              r19 = r18 === r12;
              r17 = r19;
              r16 = r18;
              if (r19) { block = 642; continue; }
              r1[1] = r20;
              r17 = r19;
              r16 = r18;
            case 642:
              handler = 1247;
              r19 = r1[4];
              r18 = r1[1];
              r19[1] = r18;
              if (r17) { block = 660; continue; }
              H.close(r16, false);
            case 660:
              handler = 1247;
              r16 = r1[5];
              r16 = r16[8];
              r16 = r16.current;
              if (r16) { block = 728; continue; }
              r1[7] = r14;
              r16 = r1[5];
              r16 = r16[8];
              r16 = r16.current;
              if (!r16) { block = 709; continue; }
              r16 = r1[5];
              r16 = r16[7];
              r16 = Reflect.apply(r16, r12, [r9]);
            case 709:
              handler = 1247;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r16 = {value: void 0, done: true};
              return r16;
            case 728:
              handler = 1247;
              r17 = r1[4];
              r16 = r1[5];
              r18 = r16[5];
              r17 = r17[0];
              r17 = Reflect.apply(r18, r12, [r17]);
              r16 = r16[0];
              if (r16) { block = 765; continue; }
            case 756:
              handler = 1247;
              r1[7] = r5;
              block = 948; continue;
            case 765:
              handler = 1247;
              r19 = r1[5];
              r1[7] = r7;
              r18 = H.globalValue("Promise");
              r17 = r18.all;
              r21 = r19[0];
              r20 = r21.pluginCatalog;
              r16 = {source: "registry"};
              r20 = Reflect.apply(r20, r21, [r16]);
              r16 = [];
              r16[0] = r20;
              r20 = r19[0];
              r19 = r20.pluginMarket;
              r21 = Reflect.apply(r19, r20, []);
              r20 = r21.catch;
              r19 = make38440(r12);
              r19 = Reflect.apply(r20, r21, [r19]);
              r16[1] = r19;
              r17 = Reflect.apply(r17, r18, [r16]);
              r1[8] = r8;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 883:
              handler = 1247;
              r1[7] = r14;
              r16 = r1[5];
              r16 = r16[8];
              r16 = r16.current;
              if (!r16) { block = 916; continue; }
              r16 = r1[5];
              r16 = r16[7];
              r16 = Reflect.apply(r16, r12, [r9]);
            case 916:
              handler = 1247;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 935:
              handler = 1247;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 944:
              handler = 1247;
              r1[7] = r5;
            case 948:
              handler = 1247;
              r1[7] = r14;
              r16 = r1[5];
              r16 = r16[8];
              r16 = r16.current;
              if (!r16) { block = 981; continue; }
              r16 = r1[5];
              r16 = r16[7];
              r16 = Reflect.apply(r16, r12, [r9]);
            case 981:
              handler = 1247;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r16 = {value: void 0, done: true};
              return r16;
            case 1000:
              handler = 1247;
              r17 = r1[5];
              r16 = r1[6];
              r6 = r16;
              r1[7] = r14;
              r17 = r17[8];
              r17 = r17.current;
              if (!r17) { block = 1040; continue; }
              r17 = r1[5];
              r17 = r17[7];
              r17 = Reflect.apply(r17, r12, [r9]);
            case 1040:
              handler = 1247;
              throw r16;
            case 1042:
              handler = 1247;
              if (r3 === r5) { block = 1238; continue; }
              if (r3 === r4) { block = 1219; continue; }
              r1[5] = r13;
              r16 = H.scope(null);
              r1[4] = r16;
              r16[0] = r12;
              r16[1] = r12;
              r16[2] = r12;
              r16[3] = r12;
              r16[4] = r12;
              r1[7] = r4;
              r18 = H.globalValue("Promise");
              r17 = r18.all;
              r19 = r10[0];
              r16 = r10[1];
              r16 = r16[11];
              r16 = Reflect.apply(r19, r12, [r16]);
              r16 = r16.requestAppCatalog;
              r19 = Reflect.apply(r16, r12, []);
              r16 = [];
              r16[0] = r19;
              r20 = r10[0];
              r19 = r10[1];
              r19 = r19[12];
              r19 = Reflect.apply(r20, r12, [r19]);
              r19 = r19.readInstalled;
              r21 = Reflect.apply(r19, r12, []);
              r20 = r21.catch;
              r19 = make38439(r12);
              r19 = Reflect.apply(r20, r21, [r19]);
              r16[1] = r19;
              r17 = Reflect.apply(r17, r18, [r16]);
              r1[8] = r7;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 1219:
              handler = 1247;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 1238:
              handler = 1247;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 1247:
              handler = -1;
              r16 = caught;
              r6 = r16;
              r1[6] = r16;
              r16 = r1[7];
              if (r14 === r16) { block = 1299; continue; }
              if (r5 === r16) { block = 1290; continue; }
              if (r4 === r16) { block = 1281; continue; }
              r1[8] = r15;
              block = 63; continue;
            case 1281:
              handler = -1;
              r1[8] = r4;
              block = 63; continue;
            case 1290:
              handler = -1;
              r1[8] = r5;
              block = 63; continue;
            case 1299:
              handler = -1;
              r2 = r7;
              r1[9] = r7;
              throw r6;
            case 1308:
              handler = -1;
              if (r3 === r5) { block = 1340; continue; }
              if (r3 === r4) { block = 1328; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1328:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1340:
              handler = -1;
              throw r0;
            case 1342:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
              r25 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r25);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38439
  function make38439(env) {
    return H.capture(function fn38439() {
      return {};
    }, env);
  }

  // F38440
  function make38440(env) {
    return H.capture(function fn38440() {
      return [];
    }, env);
  }

  // F38441
  function make38441(env) {
    return H.capture(function fn38441(arg1) {
      return arg1.installed;
    }, env);
  }

  // F38442
  function make38442(env) {
    return H.capture(function fn38442(arg1) {
      return arg1.name;
    }, env);
  }

  return make1922(void 0);
};
