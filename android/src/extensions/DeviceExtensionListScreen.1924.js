// Metro 1924 · DeviceExtensionListScreen
module.exports = function(H) {
  // F1925
  function make1925(env) {
    return H.capture(function module1924(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make13585(scope);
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
      const value18 = dependencies[0];
      const imported12 = metroRequire(value18);
      const get_default6 = imported12.default;
      const value19 = dependencies[8];
      const imported13 = metroRequire(value19);
      const value20 = Reflect.apply(get_default6, imported12, [imported13]);
      scope[8] = value20;
      const value21 = dependencies[0];
      const imported14 = metroRequire(value21);
      const get_default7 = imported14.default;
      const value22 = dependencies[9];
      const imported15 = metroRequire(value22);
      const value23 = Reflect.apply(get_default7, imported14, [imported15]);
      scope[9] = value23;
      const value24 = dependencies[10];
      const imported16 = metroRequire(value24);
      scope[10] = imported16;
      scope[11] = 1500;
      scope[12] = 180;
      const value25 = [];
      const value26 = {value: "downloads", label: "extensionMarket.sortDownloads"};
      value25[0] = value26;
      const value27 = {value: "recent", label: "extensionMarket.sortRecent"};
      value25[1] = value27;
      const value28 = {value: "name", label: "extensionMarket.sortName"};
      value25[2] = value28;
      scope[13] = value25;
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value29 = {flex: null, header: null, intro: null, search: null, categoryRow: null, categoryPill: null, categoryText: null, sort: null, content: null, listLoading: null, hint: null, retry: null, actionText: null};
      const value30 = {flex: 1};
      value29.flex = value30;
      const value31 = {paddingHorizontal: 16, paddingTop: 8, paddingBottom: 4, gap: 8};
      value29.header = value31;
      const value32 = {fontSize: 12.5, lineHeight: 18};
      value29.intro = value32;
      const value33 = {height: 36, borderRadius: 10, borderWidth: null, paddingHorizontal: 12, fontSize: 14};
      const get_StyleSheet2 = imported5.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value33.borderWidth = get_hairlineWidth;
      value29.search = value33;
      const value34 = {flexDirection: "row", gap: 8, paddingVertical: 2};
      value29.categoryRow = value34;
      const value35 = {paddingHorizontal: 12, paddingVertical: 5, borderRadius: 999, borderCurve: "continuous", borderWidth: null};
      const get_StyleSheet3 = imported5.StyleSheet;
      const get_hairlineWidth2 = get_StyleSheet3.hairlineWidth;
      value35.borderWidth = get_hairlineWidth2;
      value29.categoryPill = value35;
      const value36 = {fontSize: 12.5, fontWeight: "500"};
      value29.categoryText = value36;
      const value37 = {fontSize: 12.5, fontWeight: "500"};
      value29.sort = value37;
      const value38 = {paddingHorizontal: 16, paddingTop: 8, paddingBottom: 32, gap: 12};
      value29.content = value38;
      const value39 = {alignItems: "center", gap: 8, paddingVertical: 40};
      value29.listLoading = value39;
      const value40 = {fontSize: 13, textAlign: "center"};
      value29.hint = value40;
      const value41 = {flexDirection: "row", alignItems: "center", justifyContent: "center", paddingHorizontal: 16, paddingVertical: 8, borderRadius: 999, borderWidth: 1, marginTop: 4};
      value29.retry = value41;
      const value42 = {fontSize: 13, fontWeight: "500"};
      value29.actionText = value42;
      const value43 = Reflect.apply(get_create, get_StyleSheet, [value29]);
      scope[14] = value43;
      return void 0;
    }, env);
  }

  // F13585 · DeviceExtensionListScreen
  function make13585(env) {
    return H.capture(function DeviceExtensionListScreen(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48;
      r0 = null;
      return r0;
    }, env);
  }

  // F24452
  function make24452(env) {
    return H.capture(function fn24452() {
      return make32747(env);
    }, env);
  }

  // F24453
  function make24453(env) {
    return H.capture(function fn24453() {
      const scope = H.scope(env);
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make32748(scope));
    }, env);
  }

  // F24454
  function make24454(env) {
    return H.capture(function fn24454() {
      const value = env[23];
      value();
      return void 0;
    }, env);
  }

  // F24455
  function make24455(env) {
    return H.capture(function fn24455() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[15];
      const value4 = value(value3);
      const get_selectAppExtensionMarket = value4.selectAppExtensionMarket;
      const value5 = env[8];
      const value6 = env[12];
      const value7 = env[13];
      const value8 = env[15];
      return get_selectAppExtensionMarket(value5, value6, value7, value8);
    }, env);
  }

  // F24456
  function make24456(env) {
    return H.capture(function fn24456() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r4 = r2[6];
      if (!(r4)) {
        r1 = [];
      } else {
        r3 = env.p;
        r5 = r3[0];
        r3 = r3[1];
        r3 = r3[15];
        r0 = void 0;
        r3 = Reflect.apply(r5, r0, [r3]);
        r3 = r3.marketCategories;
        r2 = r2[3];
        r1 = Reflect.apply(r3, r0, [r4, r2]);
      }
      return r1;
    }, env);
  }

  // F24457 · cardData
  function make24457(env) {
    return H.capture(function cardData(arg1) {
    }, env);
  }

  // F24458
  function make24458(env) {
    return H.capture(function fn24458(arg1) {
      const get_value = arg1.value;
      const value = env[15];
      return get_value === value;
    }, env);
  }

  // F24459
  function make24459(env) {
    return H.capture(function fn24459(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      r14 = env;
      r6 = H.scope(env);
      r1 = arg1;
      r6[0] = r1;
      r9 = env.p;
      r10 = r9[10];
      r4 = r10.jsx;
      r5 = r9[4];
      r3 = r5.Pressable;
      r2 = {onPress: null, accessibilityRole: "button", children: null};
      r6 = make32755(r6);
      r2.onPress = r6;
      r7 = r10.jsx;
      r6 = r5.View;
      r11 = r9[14];
      r5 = r11.categoryPill;
      r12 = [];
      r12[0] = r5;
      r13 = r14[13];
      r5 = r1.id;
      if (!(r13 === r5)) {
        r8 = r14[4];
        r5 = r8.surface;
      } else {
        r15 = r14[4];
        r5 = r15.accent;
        r8 = r15;
      }
      r14 = {backgroundColor: null, borderColor: null};
      r14.backgroundColor = r5;
      r5 = r1.id;
      if (!(r13 === r5)) {
        r15 = r8.border;
      } else {
        r15 = r8.accent;
      }
      r5 = {style: null, children: null};
      r14.borderColor = r15;
      r12[1] = r14;
      r5.style = r12;
      r10 = r10.jsx;
      r9 = r9[7];
      r9 = r9.default;
      r12 = r11.categoryText;
      r11 = [];
      r11[0] = r12;
      r12 = r1.id;
      if (!(r13 === r12)) {
        r13 = r8.text;
      } else {
        r13 = r8.white;
      }
      r8 = {style: null, children: null};
      r12 = {color: null};
      r12.color = r13;
      r11[1] = r12;
      r8.style = r11;
      r11 = r1.title;
      r8.children = r11;
      r0 = void 0;
      r8 = Reflect.apply(r10, r0, [r9, r8]);
      r5.children = r8;
      r5 = Reflect.apply(r7, r0, [r6, r5]);
      r2.children = r5;
      r1 = r1.id;
      r1 = Reflect.apply(r4, r0, [r3, r2, r1]);
      return r1;
    }, env);
  }

  // F24460 · onPress
  function make24460(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[13];
      const get_findIndex = value.findIndex;
      const value2 = make32756(env);
      const value3 = Reflect.apply(get_findIndex, value, [value2]);
      const value4 = env[16];
      const value5 = value3 + 1;
      const get_length = value.length;
      const value6 = value5 % get_length;
      const value7 = value[value6];
      const get_value = value7.value;
      value4(get_value);
      return void 0;
    }, env);
  }

  // F24461 · onPress
  function make24461(env) {
    return H.capture(function onPress() {
      const value = env[23];
      value();
      return void 0;
    }, env);
  }

  // F24462
  function make24462(env) {
    return H.capture(function fn24462(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      r8 = env;
      r10 = H.scope(env);
      r3 = arg1;
      r10[0] = r3;
      r4 = globalThis;
      r7 = H.globalValue("Object");
      r5 = r7.entries;
      r6 = r8[17];
      r9 = Reflect.apply(r5, r7, [r6]);
      r7 = r9.some;
      r5 = make32757(r10);
      r12 = Reflect.apply(r7, r9, [r5]);
      r7 = H.globalValue("Object");
      r5 = r7.entries;
      r9 = Reflect.apply(r5, r7, [r6]);
      r7 = r9.filter;
      r5 = make32758(r10);
      r9 = Reflect.apply(r7, r9, [r5]);
      r7 = r9.map;
      r5 = make32759(r8);
      r9 = Reflect.apply(r7, r9, [r5]);
      r7 = r9.filter;
      r5 = H.globalValue("Boolean");
      r14 = Reflect.apply(r7, r9, [r5]);
      r5 = H.globalValue("Object");
      r4 = r5.entries;
      r6 = Reflect.apply(r4, r5, [r6]);
      r5 = r6.find;
      r4 = make32760(r10);
      r11 = Reflect.apply(r5, r6, [r4]);
      r10[1] = r11;
      if (!(r11)) {
        r7 = [];
      } else {
        r4 = env.p;
        r5 = r4[0];
        r4 = r4[1];
        r4 = r4[16];
        r1 = void 0;
        r4 = Reflect.apply(r5, r1, [r4]);
        r5 = r4.pendingBuildsOf;
        r4 = r11[1];
        r4 = r4.progress;
        r7 = Reflect.apply(r5, r1, [r4]);
      }
      r4 = env.p;
      r5 = r4[10];
      r6 = r5.jsx;
      r4 = r4[5];
      r5 = r4.default;
      r4 = r8[27];
      if (!(typeof r4 === "function")) {
        r19 = "Trying to call a non-function";
        r4 = H.invalid(r19);
      }
      r4 = {item: null, actionLabel: null, canInstall: null, onInstall: null, progress: null, onAllowBuilds: null, allowBuildsLabel: null};
      r9 = {id: null, name: null, author: null, version: null, downloads: null, description: null, icon: null, screenshots: null, publicUrl: null};
      r13 = r3.id;
      r9.id = r13;
      r13 = r3.name;
      r9.name = r13;
      r13 = r3.author;
      r9.author = r13;
      r13 = r3.version;
      r9.version = r13;
      r13 = r3.downloads;
      r9.downloads = r13;
      r13 = r3.description;
      r9.description = r13;
      r13 = r3.icon;
      r9.icon = r13;
      r13 = r3.screenshots;
      r9.screenshots = r13;
      r13 = r3.publicUrl;
      r9.publicUrl = r13;
      r4.item = r9;
      if (!(r12)) {
        r9 = r3.installed;
        r16 = r8[2];
        r1 = void 0;
        if (!(r9)) {
          r9 = "devices.market.installAction";
          r13 = Reflect.apply(r16, r1, [r9]);
          r9 = r16;
        } else {
          r15 = "extensionMarket.installed";
          r13 = Reflect.apply(r16, r1, [r15]);
          r9 = r16;
        }
      } else {
        r16 = r8[2];
        r15 = "devices.market.installing";
        r1 = void 0;
        r13 = Reflect.apply(r16, r1, [r15]);
        r9 = r16;
      }
      r4.actionLabel = r13;
      r13 = r3.installed;
      r1 = !r13;
      if (!(r13)) {
        r1 = !r12;
      }
      if (r1) {
        r8 = r8[1];
        r8 = r8.length;
        r0 = 0;
        r1 = r8 > r0;
      }
      r4.canInstall = r1;
      r8 = make32761(r10);
      r4.onInstall = r8;
      r8 = r14.length;
      r0 = 0;
      r1 = r8 > r0;
      r8 = null;
      if (r1) {
        r13 = r14.join;
        r12 = " · ";
        r8 = Reflect.apply(r13, r14, [r12]);
      }
      r4.progress = r8;
      r8 = r7.length;
      r2 = r8 > r0;
      r1 = void 0;
      r8 = void 0;
      if (r2) {
        r8 = void 0;
        if (r11) {
          r8 = make32762(r10);
        }
      }
      r4.onAllowBuilds = r8;
      r7 = r7.length;
      r2 = r7 > r0;
      r7 = void 0;
      if (r2) {
        r8 = "devices.market.allowBuilds";
        r7 = Reflect.apply(r9, r1, [r8]);
      }
      r4.allowBuildsLabel = r7;
      r3 = r3.id;
      r3 = Reflect.apply(r6, r1, [r5, r4, r3]);
      return r3;
    }, env);
  }

  // F24463
  function make24463(env) {
    return H.capture(function fn24463(arg1) {
      const value = {deviceId: null, name: null, online: null};
      const get_deviceId = arg1.deviceId;
      value.deviceId = get_deviceId;
      const get_name = arg1.name;
      value.name = get_name;
      const get_online = arg1.online;
      value.online = get_online;
      return value;
    }, env);
  }

  // F24464 · onCancel
  function make24464(env) {
    return H.capture(function onCancel() {
      const value = env[20];
      return value(null);
    }, env);
  }

  // F24465 · onConfirm
  function make24465(env) {
    return H.capture(function onConfirm(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r4 = r2[19];
      r3 = r2[20];
      r1 = null;
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, [r1]);
      if (r4) {
        r3 = arg1;
        r2 = r2[25];
        r2 = Reflect.apply(r2, r0, [r4, r3]);
      }
      return r0;
    }, env);
  }

  // F32747
  function make32747(env) {
    return H.capture(function fn32747() {
      const value = env[21];
      value.current = false;
      return void 0;
    }, env);
  }

  // F32748 · ?anon_0_
  function make32748(env) {
    return H.capture(function fn32748() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 993; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r17 = r2;
              r7 = 3;
              r5 = 1;
              r16 = 0;
              r15 = "";
              r14 = globalThis;
              r13 = void 0;
              r12 = "extensionMarket.noDevice";
              r11 = false;
              r10 = env.p;
              r9 = true;
              r8 = "extensionMarket.loadFailed";
              if (r17 === r7) { block = 959; continue; }
            case 67:
              handler = 911;
              r2 = r4;
              r1[7] = r4;
              r17 = r1[6];
              if (r16 === r17) { block = 653; continue; }
              if (r5 === r17) { block = 611; continue; }
              if (r4 === r17) { block = 474; continue; }
              if (r3 === r5) { block = 465; continue; }
              if (r3 === r4) { block = 413; continue; }
              r1[0] = r0;
              r17 = r0;
              r19 = H.begin(r17);
              r1[0] = r17;
              r1[1] = r13;
              r18 = r19;
              step = H.next(r18); if (step) { r17 = step.value; } else { r18 = r17 = void 0; };
              r21 = r18;
              r18 = r21 === r13;
              if (r18) { block = 152; continue; }
              r1[1] = r17;
            case 152:
              handler = 911;
              r19 = r1[2];
              r17 = r1[1];
              r19[0] = r17;
              r1[1] = r13;
              r17 = r21;
              if (r18) { block = 208; continue; }
              r20 = r1[0];
              r19 = r21;
              step = H.next(r19); if (step) { r21 = step.value; } else { r19 = r21 = void 0; };
              r20 = r19 === r13;
              r18 = r20;
              r17 = r19;
              if (r20) { block = 208; continue; }
              r1[1] = r21;
              r18 = r20;
              r17 = r19;
            case 208:
              handler = 911;
              r20 = r1[2];
              r19 = r1[1];
              r20[1] = r19;
              if (r18) { block = 226; continue; }
              H.close(r17, false);
            case 226:
              handler = 911;
              r17 = r1[3];
              r17 = r17[21];
              r17 = r17.current;
              if (r17) { block = 294; continue; }
              r1[5] = r16;
              r17 = r1[3];
              r17 = r17[21];
              r17 = r17.current;
              if (!r17) { block = 275; continue; }
              r17 = r1[3];
              r17 = r17[10];
              r17 = Reflect.apply(r17, r13, [r11]);
            case 275:
              handler = 911;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 294:
              handler = 911;
              r17 = r1[2];
              r18 = r1[3];
              r19 = r18.p;
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[15];
              r19 = Reflect.apply(r20, r13, [r19]);
              r21 = r19.marketItemsFromPage;
              r20 = r17[0];
              r19 = r18[3];
              r19 = Reflect.apply(r21, r13, [r20, r19]);
              r17[2] = r19;
              r20 = r18[7];
              r19 = r17[0];
              r19 = Reflect.apply(r20, r13, [r19]);
              r19 = r18[0];
              r18 = r19.pluginMarket;
              r20 = Reflect.apply(r18, r19, []);
              r19 = r20.then;
              r18 = make37017(r17);
              r19 = Reflect.apply(r19, r20, [r18]);
              r18 = r19.catch;
              r17 = make37018(r17);
              r17 = Reflect.apply(r18, r19, [r17]);
              r1[5] = r5;
              block = 559; continue;
            case 413:
              handler = 911;
              r1[5] = r16;
              r17 = r1[3];
              r17 = r17[21];
              r17 = r17.current;
              if (!r17) { block = 446; continue; }
              r17 = r1[3];
              r17 = r17[10];
              r17 = Reflect.apply(r17, r13, [r11]);
            case 446:
              handler = 911;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 465:
              handler = 911;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 474:
              handler = 911;
              r17 = r1[3];
              r1[5] = r5;
              r17 = r17[21];
              r17 = r17.current;
              if (r17) { block = 546; continue; }
              r1[5] = r16;
              r17 = r1[3];
              r17 = r17[21];
              r17 = r17.current;
              if (!r17) { block = 527; continue; }
              r17 = r1[3];
              r17 = r17[10];
              r17 = Reflect.apply(r17, r13, [r11]);
            case 527:
              handler = 911;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 546:
              handler = 911;
              r17 = r1[3];
              r17 = r17[11];
              r17 = Reflect.apply(r17, r13, [r8]);
            case 559:
              handler = 911;
              r1[5] = r16;
              r17 = r1[3];
              r17 = r17[21];
              r17 = r17.current;
              if (!r17) { block = 592; continue; }
              r17 = r1[3];
              r17 = r17[10];
              r17 = Reflect.apply(r17, r13, [r11]);
            case 592:
              handler = 911;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 611:
              handler = 911;
              r18 = r1[3];
              r17 = r1[4];
              r6 = r17;
              r1[5] = r16;
              r18 = r18[21];
              r18 = r18.current;
              if (!r18) { block = 651; continue; }
              r18 = r1[3];
              r18 = r18[10];
              r18 = Reflect.apply(r18, r13, [r11]);
            case 651:
              handler = 911;
              throw r17;
            case 653:
              handler = 911;
              if (r3 === r5) { block = 902; continue; }
              if (r3 === r4) { block = 883; continue; }
              r1[3] = r10;
              r17 = H.scope(r10);
              r1[2] = r17;
              r17[0] = r13;
              r17[1] = r13;
              r17[2] = r13;
              r17 = r10[10];
              r17 = Reflect.apply(r17, r13, [r9]);
              r18 = r10[0];
              r17 = r10[11];
              if (r18) { block = 747; continue; }
              r18 = Reflect.apply(r17, r13, [r12]);
              r18 = r10[10];
              r18 = Reflect.apply(r18, r13, [r11]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r18 = {value: void 0, done: true};
              return r18;
            case 747:
              handler = 911;
              r17 = Reflect.apply(r17, r13, [r15]);
              r1[5] = r4;
              r19 = H.globalValue("Promise");
              r18 = r19.all;
              r21 = r10[0];
              r20 = r21.pluginCatalog;
              r17 = {source: "registry"};
              r20 = Reflect.apply(r20, r21, [r17]);
              r17 = [];
              r17[0] = r20;
              r20 = r10.p;
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[14];
              r20 = Reflect.apply(r21, r13, [r20]);
              r20 = r20.readInstalled;
              r22 = Reflect.apply(r20, r13, []);
              r21 = r22.catch;
              r20 = make37016(r13);
              r20 = Reflect.apply(r21, r22, [r20]);
              r17[1] = r20;
              r18 = Reflect.apply(r18, r19, [r17]);
              r1[6] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 883:
              handler = 911;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 902:
              handler = 911;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 911:
              handler = -1;
              r17 = caught;
              r6 = r17;
              r1[4] = r17;
              r17 = r1[5];
              if (r16 === r17) { block = 950; continue; }
              if (r5 === r17) { block = 941; continue; }
              r1[6] = r4;
              block = 67; continue;
            case 941:
              handler = -1;
              r1[6] = r5;
              block = 67; continue;
            case 950:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 959:
              handler = -1;
              if (r3 === r5) { block = 991; continue; }
              if (r3 === r4) { block = 979; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 979:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 991:
              handler = -1;
              throw r0;
            case 993:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r24 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r24);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32749
  function make32749(env) {
    return H.capture(function fn32749(arg1, arg2, arg3, arg4, arg5) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[4] = arg5;
      scope[12] = 0;
      scope[13] = 0;
      scope[10] = 0;
      return H.generator(make37019(scope));
    }, env);
  }

  // F32750
  function make32750(env) {
    return H.capture(function fn32750(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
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

  // F32751
  function make32751(env) {
    return H.capture(function fn32751(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[12] = 0;
      scope[13] = 0;
      scope[10] = 0;
      return H.generator(make37020(scope));
    }, env);
  }

  // F32752
  function make32752(env) {
    return H.capture(function fn32752(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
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

  // F32753
  function make32753(env) {
    return H.capture(function fn32753(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[7] = 0;
      scope[8] = 0;
      return H.generator(make37021(scope));
    }, env);
  }

  // F32754
  function make32754(env) {
    return H.capture(function fn32754(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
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

  // F32755 · onPress
  function make32755(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[14];
      const value2 = env[0];
      const get_id = value2.id;
      return value(get_id);
    }, env);
  }

  // F32756
  function make32756(env) {
    return H.capture(function fn32756(arg1) {
      const get_value = arg1.value;
      const value = env[15];
      return get_value === value;
    }, env);
  }

  // F32757
  function make32757(env) {
    return H.capture(function fn32757(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      r5 = arg1;
      r2 = H.begin(r5);
      r3 = r5;
      step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
      r6 = r2;
      r4 = void 0;
      r0 = r6 === r4;
      r6 = void 0;
      if (!(r0)) {
        r6 = r3;
      }
      r3 = void 0;
      if (!(r0)) {
        step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
        r7 = r2;
        r1 = r7 === r4;
        r3 = void 0;
        r0 = r1;
        if (!(r1)) {
          r3 = r5;
          r0 = r1;
        }
      }
      if (!(r0)) {
        H.close(r2, false);
      }
      r2 = env;
      r5 = r6.startsWith;
      r2 = r2[0];
      r9 = r2.id;
      r2 = globalThis;
      r2 = H.globalValue("HermesInternal");
      r8 = r2.concat;
      r7 = "::";
      r2 = "";
      r2 = Reflect.apply(r8, r2, [r9, r7]);
      r2 = Reflect.apply(r5, r6, [r2]);
      if (r2) {
        r3 = r3.progress;
        r0 = null;
        r0 = r3 == r0;
        r4 = void 0;
        if (!(r0)) {
          r4 = r3.state;
        }
        r3 = "running";
        r2 = r4 === r3;
      }
      return r2;
    }, env);
  }

  // F32758
  function make32758(env) {
    return H.capture(function fn32758(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, step;
      r2 = arg1;
      r1 = H.begin(r2);
      step = H.next(r1); if (step) { r2 = step.value; } else { r1 = r2 = void 0; };
      r4 = r1;
      r3 = void 0;
      r0 = r4 === r3;
      if (!(r0)) {
        r3 = r2;
      }
      if (!(r0)) {
        H.close(r1, false);
      }
      r1 = env;
      r2 = r3.startsWith;
      r1 = r1[0];
      r6 = r1.id;
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r5 = r1.concat;
      r4 = "::";
      r1 = "";
      r1 = Reflect.apply(r5, r1, [r6, r4]);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F32759
  function make32759(env) {
    return H.capture(function fn32759(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      r5 = arg1;
      r3 = H.begin(r5);
      r4 = r5;
      step = H.next(r3); if (step) { r4 = step.value; } else { r3 = r4 = void 0; };
      r6 = r3;
      r1 = void 0;
      r0 = r6 === r1;
      r6 = void 0;
      if (!(r0)) {
        r6 = r4;
      }
      r4 = void 0;
      if (!(r0)) {
        step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
        r7 = r3;
        r2 = r7 === r1;
        r4 = void 0;
        r0 = r2;
        if (!(r2)) {
          r4 = r5;
          r0 = r2;
        }
      }
      if (!(r0)) {
        H.close(r3, false);
      }
      r5 = r6.split;
      r3 = "::";
      r3 = Reflect.apply(r5, r6, [r3]);
      r7 = r3[1];
      r3 = r4.progress;
      if (!(r3)) {
        r6 = r4.error;
      } else {
        r3 = env;
        r5 = env.p;
        r8 = r5[0];
        r5 = r5[1];
        r5 = r5[16];
        r5 = Reflect.apply(r8, r1, [r5]);
        r5 = r5.progressText;
        r4 = r4.progress;
        r3 = r3[2];
        r6 = Reflect.apply(r5, r1, [r4, r3]);
      }
      r3 = globalThis;
      r3 = H.globalValue("HermesInternal");
      r5 = r3.concat;
      r4 = ": ";
      r3 = "";
      r3 = Reflect.apply(r5, r3, [r7, r4, r6]);
      return r3;
    }, env);
  }

  // F32760
  function make32760(env) {
    return H.capture(function fn32760(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      r5 = arg1;
      r3 = H.begin(r5);
      r4 = r5;
      step = H.next(r3); if (step) { r4 = step.value; } else { r3 = r4 = void 0; };
      r6 = r3;
      r1 = void 0;
      r0 = r6 === r1;
      r6 = void 0;
      if (!(r0)) {
        r6 = r4;
      }
      r4 = void 0;
      if (!(r0)) {
        step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
        r7 = r3;
        r2 = r7 === r1;
        r4 = void 0;
        r0 = r2;
        if (!(r2)) {
          r4 = r5;
          r0 = r2;
        }
      }
      if (!(r0)) {
        H.close(r3, false);
      }
      r3 = env;
      r5 = r6.startsWith;
      r3 = r3[0];
      r9 = r3.id;
      r3 = globalThis;
      r3 = H.globalValue("HermesInternal");
      r8 = r3.concat;
      r7 = "::";
      r3 = "";
      r3 = Reflect.apply(r8, r3, [r9, r7]);
      r3 = Reflect.apply(r5, r6, [r3]);
      if (r3) {
        r3 = r4.progress;
      }
      if (r3) {
        r4 = r4.progress;
        r5 = r4.state;
        r4 = "running";
        r3 = r5 !== r4;
      }
      return r3;
    }, env);
  }

  // F32761 · onInstall
  function make32761(env) {
    return H.capture(function onInstall() {
      const get_p = env.p;
      const value = get_p[26];
      const value2 = env[0];
      value(value2);
      return void 0;
    }, env);
  }

  // F32762
  function make32762(env) {
    return H.capture(function fn32762() {
      const get_p = env.p;
      const value = get_p[25];
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[0];
      const get_split = value4.split;
      const value5 = Reflect.apply(get_split, value4, ["::"]);
      const value6 = value5[1];
      const value7 = [];
      value7[0] = value6;
      value(value2, value7);
      return void 0;
    }, env);
  }

  // F37016
  function make37016(env) {
    return H.capture(function fn37016() {
      return {};
    }, env);
  }

  // F37017
  function make37017(env) {
    return H.capture(function fn37017(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = arg1;
      r2 = r3.filter;
      r0 = void 0;
      r1 = make38451(r0);
      r3 = Reflect.apply(r2, r3, [r1]);
      r2 = r3.map;
      r1 = make38452(r0);
      r5 = Reflect.apply(r2, r3, [r1]);
      r2 = env.p;
      r1 = r2[21];
      r1 = r1.current;
      if (r1) {
        r1 = env;
        r2 = r2[9];
        r3 = env.p.p;
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[15];
        r3 = Reflect.apply(r4, r0, [r3]);
        r4 = r3.markInstalled;
        r3 = r1[2];
        r6 = globalThis;
        r7 = H.globalValue("Object");
        r6 = r7.keys;
        r1 = r1[1];
        r1 = Reflect.apply(r6, r7, [r1]);
        r1 = Reflect.apply(r4, r0, [r3, r5, r1]);
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      return r0;
    }, env);
  }

  // F37018
  function make37018(env) {
    return H.capture(function fn37018() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env.p;
      r1 = r2[21];
      r1 = r1.current;
      if (r1) {
        r1 = env;
        r2 = r2[9];
        r3 = env.p.p;
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[15];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r5 = r3.markInstalled;
        r4 = r1[2];
        r3 = globalThis;
        r6 = H.globalValue("Object");
        r3 = r6.keys;
        r1 = r1[1];
        r3 = Reflect.apply(r3, r6, [r1]);
        r1 = [];
        r1 = Reflect.apply(r5, r0, [r4, r1, r3]);
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F37019 · ?anon_0_
  function make37019(env) {
    return H.capture(function fn37019(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[13];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 808; continue; }
              r0 = arg2;
              r3 = arg1;
              r22 = r2;
              r7 = 3;
              r21 = 0;
              r5 = 1;
              r20 = 40;
              r19 = "iterator.next() did not return an object";
              r18 = void 0;
              r17 = Symbol;
              r16 = "iterator is not an object";
              r8 = env.p;
              r15 = r8.p;
              r14 = globalThis;
              r13 = "::";
              r12 = "";
              r11 = "iterator.return() did not return an object";
              r10 = "return";
              r9 = "iterator.throw() did not return an object";
              r8 = "throw";
              if (r22 === r7) { block = 774; continue; }
            case 103:
              handler = 739;
              r2 = r4;
              r1[13] = r4;
              r22 = r1[12];
              if (r21 === r22) { block = 390; continue; }
              if (r5 === r22) { block = 240; continue; }
              r29 = r1[8];
              r24 = r1[11];
              r6 = r24;
              r1[10] = r21;
              r28 = r8;
              r23 = H.method(r29, r28);
              if (r23 === r18) { block = 200; continue; }
              r22 = r1[8];
              r22 = Reflect.apply(r23, r22, [r24]);
              r29 = r22;
              r28 = r9;
              r23 = H.verify(r29, r28);
              r23 = r22.done;
              if (r23) { block = 191; continue; }
              r1[12] = r5;
              r2 = r5;
              r1[13] = r5;
              handler = -1;
              return r22;
            case 191:
              handler = 739;
              r1[6] = r22;
              block = 612; continue;
            case 200:
              handler = 739;
              r29 = r1[8];
              r28 = r10;
              r23 = H.method(r29, r28);
              if (r23 === r18) { block = 230; continue; }
              r22 = r1[8];
              r29 = Reflect.apply(r23, r22, []);
              r28 = r11;
              r22 = H.verify(r29, r28);
            case 230:
              handler = 739;
              r29 = "yield* delegate must have a .throw() method";
              r22 = H.invalid(r29);
            case 240:
              handler = 739;
              r1[10] = r5;
              if (r3 === r5) { block = 381; continue; }
              r1[5] = r0;
              if (r3 === r4) { block = 271; continue; }
              r1[10] = r21;
              r24 = r0;
              block = 564; continue;
            case 271:
              handler = 739;
              r1[5] = r0;
              r1[10] = r21;
              r29 = r1[8];
              r28 = r10;
              r25 = H.method(r29, r28);
              if (r25 === r18) { block = 362; continue; }
              r23 = r1[8];
              r22 = r1[5];
              r22 = Reflect.apply(r25, r23, [r22]);
              r29 = r22;
              r28 = r11;
              r23 = H.verify(r29, r28);
              r23 = r22.done;
              if (r23) { block = 338; continue; }
              r1[12] = r5;
              r2 = r5;
              r1[13] = r5;
              handler = -1;
              return r22;
            case 338:
              handler = 739;
              r23 = r22.value;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r23;
              return r22;
            case 362:
              handler = 739;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 381:
              handler = 739;
              r2 = r7;
              r1[13] = r7;
              throw r0;
            case 390:
              handler = 739;
              if (r3 === r5) { block = 730; continue; }
              if (r3 === r4) { block = 711; continue; }
              r22 = H.scope(r15);
              r1[9] = r22;
              r26 = r1[0];
              r25 = r1[1];
              r23 = r1[2];
              r22[0] = r23;
              r23 = r1[3];
              r22[1] = r23;
              r23 = r1[4];
              r22[2] = r23;
              r22[3] = r18;
              r22[4] = r18;
              r22[5] = r18;
              r22[6] = r18;
              r23 = H.globalValue("HermesInternal");
              r23 = r23.concat;
              r23 = Reflect.apply(r23, r12, [r26, r13, r25]);
              r22[3] = r23;
              r23 = make38453(r22);
              r22[4] = r23;
              r22[6] = r21;
              r22 = r22[6];
              if (!(r22 < r20)) { block = 663; continue; }
            case 509:
              handler = 739;
              r22 = r1[9];
              r22 = r22[4];
              r23 = Reflect.apply(r22, r18, []);
              r22 = r17.iterator;
              r22 = r23[r22];
              r22 = Reflect.apply(r22, r23, []);
              r1[8] = r22;
              r29 = r22;
              r28 = r16;
              r23 = H.verify(r29, r28);
              r22 = r22.next;
              r1[7] = r22;
              r1[5] = r18;
              r24 = void 0;
            case 564:
              handler = 739;
              r23 = r1[7];
              r22 = r1[8];
              r22 = Reflect.apply(r23, r22, [r24]);
              r29 = r22;
              r28 = r19;
              r23 = H.verify(r29, r28);
              r1[6] = r22;
              r23 = r22.done;
              if (r23) { block = 612; continue; }
              r1[12] = r5;
              r2 = r5;
              r1[13] = r5;
              handler = -1;
              return r22;
            case 612:
              handler = 739;
              r22 = r1[9];
              r23 = r1[6];
              r23 = r23.value;
              r22[5] = r23;
              r23 = r22[5];
              r22 = r1[9];
              if (r23) { block = 682; continue; }
              r23 = r22[6];
              r23 = r23 + r5;
              r22[6] = r23;
              r23 = r22[6];
              if (r23 < r20) { block = 509; continue; }
            case 663:
              handler = 739;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 682:
              handler = 739;
              r22 = r22[5];
              r23 = r22.v;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r23;
              return r22;
            case 711:
              handler = 739;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 730:
              handler = 739;
              r2 = r7;
              r1[13] = r7;
              throw r0;
            case 739:
              handler = -1;
              r22 = caught;
              r6 = r22;
              r1[11] = r22;
              r22 = r1[10];
              if (r21 === r22) { block = 765; continue; }
              r1[12] = r4;
              block = 103; continue;
            case 765:
              handler = -1;
              r2 = r7;
              r1[13] = r7;
              throw r6;
            case 774:
              handler = -1;
              if (r3 === r5) { block = 806; continue; }
              if (r3 === r4) { block = 794; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 794:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 806:
              handler = -1;
              throw r0;
            case 808:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[13] = r0;
              r29 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r29);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37020 · ?anon_0_
  function make37020(env) {
    return H.capture(function fn37020(arg1, arg2) {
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
              r0 = r1[13];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 911; continue; }
              r0 = arg2;
              r3 = arg1;
              r20 = r2;
              r7 = 3;
              r5 = 1;
              r19 = 4;
              r18 = 0;
              r17 = void 0;
              r16 = "iterator.next() did not return an object";
              r15 = Symbol;
              r14 = "iterator is not an object";
              r13 = env.p;
              r12 = r13.p;
              r11 = "iterator.return() did not return an object";
              r10 = "return";
              r9 = "iterator.throw() did not return an object";
              r8 = "throw";
              if (r20 === r7) { block = 877; continue; }
            case 91:
              handler = 829;
              r2 = r4;
              r1[13] = r4;
              r20 = r1[12];
              if (r18 === r20) { block = 489; continue; }
              if (r5 === r20) { block = 469; continue; }
              if (r4 === r20) { block = 414; continue; }
              if (r7 === r20) { block = 242; continue; }
              r25 = r1[7];
              r22 = r1[11];
              r6 = r22;
              r1[10] = r5;
              r24 = r8;
              r21 = H.method(r25, r24);
              if (r21 === r17) { block = 202; continue; }
              r20 = r1[7];
              r20 = Reflect.apply(r21, r20, [r22]);
              r25 = r20;
              r24 = r9;
              r21 = H.verify(r25, r24);
              r21 = r20.done;
              if (r21) { block = 193; continue; }
              r1[12] = r7;
              r2 = r5;
              r1[13] = r5;
              handler = -1;
              return r20;
            case 193:
              handler = 829;
              r1[5] = r20;
              block = 732; continue;
            case 202:
              handler = 829;
              r25 = r1[7];
              r24 = r10;
              r21 = H.method(r25, r24);
              if (r21 === r17) { block = 232; continue; }
              r20 = r1[7];
              r25 = Reflect.apply(r21, r20, []);
              r24 = r11;
              r20 = H.verify(r25, r24);
            case 232:
              handler = 829;
              r25 = "yield* delegate must have a .throw() method";
              r20 = H.invalid(r25);
            case 242:
              handler = 829;
              r1[10] = r4;
              if (r3 === r5) { block = 405; continue; }
              r1[4] = r0;
              if (r3 === r4) { block = 273; continue; }
              r1[10] = r5;
              r22 = r0;
              block = 684; continue;
            case 273:
              handler = 829;
              r1[4] = r0;
              r1[10] = r5;
              r25 = r1[7];
              r24 = r10;
              r23 = H.method(r25, r24);
              if (r23 === r17) { block = 375; continue; }
              r21 = r1[7];
              r20 = r1[4];
              r20 = Reflect.apply(r23, r21, [r20]);
              r25 = r20;
              r24 = r11;
              r21 = H.verify(r25, r24);
              r21 = r20.done;
              if (r21) { block = 340; continue; }
              r1[12] = r7;
              r2 = r5;
              r1[13] = r5;
              handler = -1;
              return r20;
            case 340:
              handler = 829;
              r21 = r20.value;
              r1[10] = r18;
              r20 = r1[2];
              H.close(r20, false);
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r21;
              return r20;
            case 375:
              handler = 829;
              r1[10] = r18;
              r20 = r1[2];
              H.close(r20, false);
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 405:
              handler = 829;
              r2 = r7;
              r1[13] = r7;
              throw r0;
            case 414:
              handler = 829;
              if (r3 === r5) { block = 460; continue; }
              if (r3 === r4) { block = 441; continue; }
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r20 = {value: void 0, done: true};
              return r20;
            case 441:
              handler = 829;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 460:
              handler = 829;
              r2 = r7;
              r1[13] = r7;
              throw r0;
            case 469:
              handler = 829;
              r20 = r1[11];
              r6 = r20;
              r1[10] = r18;
              r21 = r1[2];
              H.close(r21, true);
              throw r20;
            case 489:
              handler = 829;
              if (r3 === r5) { block = 820; continue; }
              if (r3 === r4) { block = 801; continue; }
              r1[9] = r13;
              r23 = H.scope(r12);
              r1[8] = r23;
              r21 = r1[0];
              r23[0] = r21;
              r20 = r1[1];
              r23[1] = r17;
              r23[2] = r17;
              r21 = r21.installSpec;
              if (r21) { block = 566; continue; }
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r21 = {value: void 0, done: true};
              return r21;
            case 566:
              handler = 829;
              r21 = make38454(r23);
              r23[1] = r21;
              r1[3] = r20;
              r21 = r20;
              r20 = H.begin(r21);
              r1[3] = r21;
              r1[2] = r20;
            case 593:
              handler = 829;
              r21 = r1[3];
              r20 = r1[2];
              step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
              r1[2] = r20;
              if (r20 === r17) { block = 758; continue; }
              r20 = r1[8];
              r1[10] = r5;
              r20[2] = r21;
              r21 = r20[1];
              r20 = r20[2];
              r21 = Reflect.apply(r21, r17, [r20]);
              r20 = r15.iterator;
              r20 = r21[r20];
              r20 = Reflect.apply(r20, r21, []);
              r1[7] = r20;
              r25 = r20;
              r24 = r14;
              r21 = H.verify(r25, r24);
              r20 = r20.next;
              r1[6] = r20;
              r1[4] = r17;
              r22 = void 0;
            case 684:
              handler = 829;
              r21 = r1[6];
              r20 = r1[7];
              r20 = Reflect.apply(r21, r20, [r22]);
              r25 = r20;
              r24 = r16;
              r21 = H.verify(r25, r24);
              r1[5] = r20;
              r21 = r20.done;
              if (r21) { block = 732; continue; }
              r1[12] = r7;
              r2 = r5;
              r1[13] = r5;
              handler = -1;
              return r20;
            case 732:
              handler = 829;
              r20 = r1[5];
              r20 = r20.value;
              r1[10] = r18;
              if (r20) { block = 753; continue; }
              block = 593; continue;
            case 753:
              handler = 829;
              block = 593; continue;
            case 758:
              handler = 829;
              r20 = r1[9];
              r20 = r20.p;
              r20 = r20[23];
              r21 = Reflect.apply(r20, r17, []);
              r1[12] = r4;
              r2 = r5;
              r1[13] = r5;
              handler = -1;
              r20 = {value: null, done: false};
              r20.value = r21;
              return r20;
            case 801:
              handler = 829;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 820:
              handler = 829;
              r2 = r7;
              r1[13] = r7;
              throw r0;
            case 829:
              handler = -1;
              r20 = caught;
              r6 = r20;
              r1[11] = r20;
              r20 = r1[10];
              if (r18 === r20) { block = 868; continue; }
              if (r5 === r20) { block = 859; continue; }
              r1[12] = r19;
              block = 91; continue;
            case 859:
              handler = -1;
              r1[12] = r5;
              block = 91; continue;
            case 868:
              handler = -1;
              r2 = r7;
              r1[13] = r7;
              throw r6;
            case 877:
              handler = -1;
              if (r3 === r5) { block = 909; continue; }
              if (r3 === r4) { block = 897; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 897:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 909:
              handler = -1;
              throw r0;
            case 911:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[13] = r0;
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

  // F37021 · ?anon_0_
  function make37021(env) {
    return H.capture(function fn37021(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[8];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 533; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 496; continue; }
              handler = 485;
              r2 = r4;
              r1[8] = r4;
              r7 = r1[7];
              r5 = 0;
              if (r5 === r7) { block = 163; continue; }
              r5 = 1;
              if (r3 === r5) { block = 154; continue; }
              if (r3 === r4) { block = 135; continue; }
              if (r0) { block = 89; continue; }
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 89:
              handler = 485;
              r5 = r1[5];
              r7 = r1[6];
              r7 = r7.p;
              r8 = r7[20];
              r7 = r5[0];
              r5 = void 0;
              r5 = Reflect.apply(r8, r5, [r7]);
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 135:
              handler = 485;
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 154:
              handler = 485;
              r2 = r6;
              r1[8] = r6;
              throw r0;
            case 163:
              handler = 485;
              r5 = 1;
              if (r3 === r5) { block = 476; continue; }
              if (r3 === r4) { block = 457; continue; }
              r7 = env.p;
              r1[6] = r7;
              r8 = H.scope(null);
              r1[5] = r8;
              r10 = r1[0];
              r8[0] = r10;
              r11 = r7.p;
              r9 = r11[5];
              r8 = r9.confirm;
              r7 = {title: null, message: null, confirmText: null};
              r12 = r11[2];
              r14 = {name: null};
              r11 = r10.name;
              r14.name = r11;
              r13 = "extensionConsent.installTitle";
              r11 = void 0;
              r13 = Reflect.apply(r12, r11, [r13, r14]);
              r7.title = r13;
              r13 = r10.sourceUrl;
              r1[3] = r13;
              r14 = null;
              if (!(r13 == r14)) { block = 290; continue; }
              r13 = r10.sourcePackage;
              r1[3] = r13;
            case 290:
              handler = 485;
              r13 = r1[3];
              r1[2] = r13;
              if (!(r13 == r14)) { block = 312; continue; }
              r13 = r10.installSpec;
              r1[2] = r13;
            case 312:
              handler = 485;
              r13 = r1[2];
              r1[1] = r13;
              if (!(r13 == r14)) { block = 332; continue; }
              r13 = "";
              r1[1] = r13;
            case 332:
              handler = 485;
              r13 = {source: null, purpose: null, capabilities: null};
              r15 = r1[1];
              r13.source = r15;
              r10 = r10.purpose;
              r1[4] = r10;
              if (!(r10 == r14)) { block = 377; continue; }
              r10 = "extensionConsent.notProvided";
              r10 = Reflect.apply(r12, r11, [r10]);
              r1[4] = r10;
            case 377:
              handler = 485;
              r10 = r1[4];
              r13.purpose = r10;
              r10 = "extensionMarket.appOnly";
              r10 = Reflect.apply(r12, r11, [r10]);
              r13.capabilities = r10;
              r10 = "extensionConsent.installBody";
              r10 = Reflect.apply(r12, r11, [r10, r13]);
              r7.message = r10;
              r10 = "extensions.market.install";
              r10 = Reflect.apply(r12, r11, [r10]);
              r7.confirmText = r10;
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[7] = r5;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 457:
              handler = 485;
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 476:
              handler = 485;
              r2 = r6;
              r1[8] = r6;
              throw r0;
            case 485:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[8] = r6;
              throw r5;
            case 496:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 531; continue; }
              if (r3 === r4) { block = 519; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 519:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 531:
              handler = -1;
              throw r0;
            case 533:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
              r17 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r17);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38451
  function make38451(env) {
    return H.capture(function fn38451(arg1) {
      return arg1.installed;
    }, env);
  }

  // F38452
  function make38452(env) {
    return H.capture(function fn38452(arg1) {
      return arg1.name;
    }, env);
  }

  // F38453 · _loop
  function make38453(env) {
    return H.capture(function _loop() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      scope[2] = 0;
      return H.generator(make38978(scope));
    }, env);
  }

  // F38454 · _loop2
  function make38454(env) {
    return H.capture(function _loop2(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make38979(scope));
    }, env);
  }

  // F38978 · _loop
  function make38978(env) {
    return H.capture(function _loop() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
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
              if (r0 === r4) { block = 788; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r14 = 0;
              r13 = env.p;
              r12 = void 0;
              r11 = globalThis;
              r10 = r13.p.p;
              r5 = 1;
              r9 = 4;
              r8 = "running";
              if (r6 === r7) { block = 754; continue; }
            case 62:
              handler = 726;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[3];
              if (r14 === r6) { block = 618; continue; }
              if (r5 === r6) { block = 440; continue; }
              if (r4 === r6) { block = 371; continue; }
              if (r7 === r6) { block = 152; continue; }
              if (r3 === r5) { block = 143; continue; }
              if (r3 === r4) { block = 120; continue; }
              r6 = r1[0];
              r6[0] = r0;
              r1[2] = r14;
              block = 174; continue;
            case 120:
              handler = 726;
              r1[2] = r14;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 143:
              handler = 726;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 152:
              handler = 726;
              if (r3 === r5) { block = 362; continue; }
              if (r3 === r4) { block = 343; continue; }
              r6 = r1[0];
              r6[0] = r0;
            case 174:
              handler = 726;
              r6 = r1[1];
              r6 = r6.p;
              r6 = r6[21];
              r6 = r6.current;
              if (!r6) { block = 314; continue; }
              r6 = r1[1];
              r15 = r6.p;
              r15 = r15[22];
              r16 = r15.current;
              r15 = r6[3];
              r15 = r16[r15];
              r6 = r6[2];
              if (!(r15 === r6)) { block = 314; continue; }
              r6 = r1[0];
              r15 = r1[1];
              r15 = r15.p;
              r16 = r15[18];
              r15 = make39213(r6);
              r15 = Reflect.apply(r16, r12, [r15]);
              r6 = r6[0];
              r6 = r6.state;
              if (!(r6 === r8)) { block = 285; continue; }
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 285:
              handler = 726;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r15 = {v: void 0};
              r6 = {value: null, done: true};
              r6.value = r15;
              return r6;
            case 314:
              handler = 726;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r15 = {v: void 0};
              r6 = {value: null, done: true};
              r6.value = r15;
              return r6;
            case 343:
              handler = 726;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 362:
              handler = 726;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 371:
              handler = 726;
              r6 = r1[1];
              r1[2] = r14;
              r16 = r6[1];
              r15 = r16.pluginMarketProgress;
              r6 = r6[0];
              r16 = Reflect.apply(r15, r16, [r6]);
              r15 = r16.catch;
              r6 = make39212(r12);
              r15 = Reflect.apply(r15, r16, [r6]);
              r1[3] = r7;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r15;
              return r6;
            case 440:
              handler = 726;
              if (r3 === r5) { block = 609; continue; }
              if (r3 === r4) { block = 590; continue; }
              r6 = r1[1];
              r6 = r6.p;
              r6 = r6[21];
              r6 = r6.current;
              if (!r6) { block = 561; continue; }
              r6 = r1[1];
              r15 = r6.p;
              r15 = r15[22];
              r16 = r15.current;
              r15 = r6[3];
              r15 = r16[r15];
              r6 = r6[2];
              if (!(r15 === r6)) { block = 561; continue; }
              r6 = r1[1];
              r1[2] = r5;
              r16 = r6[1];
              r15 = r16.pluginMarketProgress;
              r6 = r6[0];
              r15 = Reflect.apply(r15, r16, [r6]);
              r1[3] = r9;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r15;
              return r6;
            case 561:
              handler = 726;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r15 = {v: void 0};
              r6 = {value: null, done: true};
              r6.value = r15;
              return r6;
            case 590:
              handler = 726;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 609:
              handler = 726;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 618:
              handler = 726;
              if (r3 === r5) { block = 717; continue; }
              if (r3 === r4) { block = 698; continue; }
              r1[1] = r13;
              r6 = H.scope(r13);
              r1[0] = r6;
              r6[0] = r12;
              r16 = H.globalValue("Promise");
              r15 = void 0;
              r17 = make39211(r10);
              r18 = r15;
              r6 = Reflect.construct(r16, [r17]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r15 = H.isObject(r6) ? r6 : r15;
              r6 = {value: null, done: false};
              r6.value = r15;
              return r6;
            case 698:
              handler = 726;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 717:
              handler = 726;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 726:
              handler = -1;
              r6 = caught;
              r15 = r1[2];
              if (r14 === r15) { block = 745; continue; }
              r1[3] = r4;
              block = 62; continue;
            case 745:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 754:
              handler = -1;
              if (r3 === r5) { block = 786; continue; }
              if (r3 === r4) { block = 774; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 774:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 786:
              handler = -1;
              throw r0;
            case 788:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r17 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r17);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38979 · _loop2
  function make38979(env) {
    return H.capture(function _loop2(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 703; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r15 = r2;
              r7 = 3;
              r5 = 1;
              r14 = 0;
              r13 = globalThis;
              r12 = "::";
              r11 = "";
              r10 = void 0;
              r9 = env.p;
              r8 = r9.p;
              if (r15 === r7) { block = 669; continue; }
            case 65:
              handler = 634;
              r2 = r4;
              r1[6] = r4;
              r15 = r1[5];
              if (r14 === r15) { block = 400; continue; }
              if (r5 === r15) { block = 340; continue; }
              if (r4 === r15) { block = 143; continue; }
              if (r3 === r5) { block = 134; continue; }
              if (r3 === r4) { block = 111; continue; }
              r1[4] = r14;
              block = 381; continue;
            case 111:
              handler = 634;
              r1[4] = r14;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 134:
              handler = 634;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 143:
              handler = 634;
              if (r3 === r5) { block = 331; continue; }
              if (r3 === r4) { block = 308; continue; }
              r15 = r1[1];
              r16 = r1[2];
              r15[3] = r0;
              r16 = r16.p;
              r17 = r16[22];
              r19 = r17.current;
              r18 = r15[2];
              r16 = r16[22];
              r16 = r16.current;
              r15 = r15[2];
              r17 = r16[r15];
              if (r17) { block = 208; continue; }
              r17 = 0;
            case 208:
              handler = 634;
              r15 = r1[1];
              r16 = r1[2];
              r17 = r17 + r5;
              r19[r18] = r17;
              r21 = r16.p;
              r20 = r21[24];
              r16 = r16[0];
              r26 = r16.id;
              r25 = r15[0];
              r24 = r15[3];
              r16 = r15[1];
              r23 = r16.api;
              r21 = r21[22];
              r21 = r21.current;
              r15 = r15[2];
              r22 = r21[r15];
              r27 = void 0;
              r16 = Reflect.apply(r20, r27, [r26, r25, r24, r23, r22]);
              r1[5] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 308:
              handler = 634;
              r1[4] = r14;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 331:
              handler = 634;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 340:
              handler = 634;
              r15 = r1[1];
              r16 = r1[2];
              r17 = r1[3];
              r6 = r17;
              r1[4] = r14;
              r15[4] = r17;
              r16 = r16.p;
              r16 = r16[18];
              r15 = make39216(r15);
              r15 = Reflect.apply(r16, r10, [r15]);
            case 381:
              handler = 634;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 400:
              handler = 634;
              if (r3 === r5) { block = 625; continue; }
              if (r3 === r4) { block = 606; continue; }
              r1[2] = r9;
              r16 = H.scope(r8);
              r1[1] = r16;
              r19 = r1[0];
              r16[0] = r19;
              r16[1] = r10;
              r16[2] = r10;
              r16[3] = r10;
              r18 = r8[1];
              r17 = r18.find;
              r15 = make39214(r16);
              r15 = Reflect.apply(r17, r18, [r15]);
              r16[1] = r15;
              if (r15) { block = 494; continue; }
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r17 = {value: 1, done: true};
              return r17;
            case 494:
              handler = 634;
              r17 = r9[0];
              r18 = r17.id;
              r17 = H.globalValue("HermesInternal");
              r17 = r17.concat;
              r17 = Reflect.apply(r17, r11, [r18, r12, r19]);
              r16[2] = r17;
              r17 = r8[18];
              r16 = make39215(r16);
              r16 = Reflect.apply(r17, r10, [r16]);
              r1[4] = r5;
              r17 = r15.api;
              r16 = r17.pluginMarketInstall;
              r15 = {spec: null};
              r18 = r9[0];
              r18 = r18.installSpec;
              r15.spec = r18;
              r16 = Reflect.apply(r16, r17, [r15]);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 606:
              handler = 634;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 625:
              handler = 634;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 634:
              handler = -1;
              r15 = caught;
              r6 = r15;
              r1[3] = r15;
              r15 = r1[4];
              if (r14 === r15) { block = 660; continue; }
              r1[5] = r5;
              block = 65; continue;
            case 660:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 669:
              handler = -1;
              if (r3 === r5) { block = 701; continue; }
              if (r3 === r4) { block = 689; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 689:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 701:
              handler = -1;
              throw r0;
            case 703:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r26 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r26);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F39211
  function make39211(env) {
    return H.capture(function fn39211(arg1) {
      const global_setTimeout = H.globalValue("setTimeout");
      const value = env[11];
      return global_setTimeout(arg1, value);
    }, env);
  }

  // F39212
  function make39212(env) {
    return H.capture(function fn39212() {
      return {state: "done", ok: false, operation: null, error: null, spec: null, stage: null};
    }, env);
  }

  // F39213
  function make39213(env) {
    return H.capture(function fn39213(arg1) {
      const value = {};
      H.spread(value, arg1);
      const get_p = env.p;
      const value2 = get_p[3];
      const value3 = {progress: null, error: ""};
      const value4 = env[0];
      value3.progress = value4;
      H.own(value, value2, value3, true);
      return value;
    }, env);
  }

  // F39214
  function make39214(env) {
    return H.capture(function fn39214(arg1) {
      const get_deviceId = arg1.deviceId;
      const value = env[0];
      return get_deviceId === value;
    }, env);
  }

  // F39215
  function make39215(env) {
    return H.capture(function fn39215(arg1) {
      const value = {};
      H.spread(value, arg1);
      const value2 = env[2];
      const value3 = {progress: null, error: ""};
      const value4 = {state: "running"};
      value3.progress = value4;
      H.own(value, value2, value3, true);
      return value;
    }, env);
  }

  // F39216
  function make39216(env) {
    return H.capture(function fn39216(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = env;
      r2 = {};
      r8 = arg1;
      r9 = r2;
      r4 = H.spread(r9, r8);
      r4 = r3[2];
      r5 = env.p.p;
      r6 = r5[0];
      r5 = r5[1];
      r5 = r5[16];
      r0 = void 0;
      r5 = Reflect.apply(r6, r0, [r5]);
      r7 = r5.operationErrorText;
      r6 = r3[4];
      r5 = globalThis;
      r5 = H.globalValue("Error");
      r1 = r6 instanceof r5;
      r5 = "";
      if (r1) {
        r3 = r3[4];
        r5 = r3.message;
      }
      r3 = {progress: null, error: null};
      r6 = {code: "", message: null};
      r6.message = r5;
      r5 = env.p;
      r5 = r5[2];
      r5 = Reflect.apply(r7, r0, [r6, r5]);
      r3.error = r5;
      H.own(r2, r4, r3, true);
      return r2;
    }, env);
  }

  return make1925(void 0);
};
