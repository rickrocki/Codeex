// Metro 1882 · ExtensionsScreen
module.exports = function(H) {
  // F1883
  function make1883(env) {
    return H.capture(function module1882(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make13242(scope);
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
      scope[11] = 3;
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value25 = {flex: null, center: null, container: null, empty: null, card: null, cardBody: null, titleRow: null, title: null, desc: null, meta: null, actions: null, viewButton: null, button: null, buttonText: null, sectionHead: null, sectionHeadRight: null, sectionTitle: null, sectionHint: null};
      const value26 = {flex: 1};
      value25.flex = value26;
      const value27 = {flex: 1, alignItems: "center", justifyContent: "center"};
      value25.center = value27;
      const value28 = {padding: 16, gap: 12};
      value25.container = value28;
      const value29 = {fontSize: 13, lineHeight: 20, paddingVertical: 24, textAlign: "center"};
      value25.empty = value29;
      const value30 = {flexDirection: "row", flexWrap: "wrap", alignItems: "center", columnGap: 12, rowGap: 10, borderWidth: null, borderRadius: 16, borderCurve: "continuous", padding: 14};
      const get_StyleSheet2 = imported5.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value30.borderWidth = get_hairlineWidth;
      value25.card = value30;
      const value31 = {flex: 1, minWidth: 150, gap: 4};
      value25.cardBody = value31;
      const value32 = {flexDirection: "row", alignItems: "center", gap: 6};
      value25.titleRow = value32;
      const value33 = {flexShrink: 1, fontSize: 15, fontWeight: "600"};
      value25.title = value33;
      const value34 = {fontSize: 12, lineHeight: 18};
      value25.desc = value34;
      const value35 = {fontSize: 11, lineHeight: 16};
      value25.meta = value35;
      const value36 = {alignItems: "flex-end", gap: 8, marginLeft: "auto"};
      value25.actions = value36;
      const value37 = {padding: 1};
      value25.viewButton = value37;
      const value38 = {minWidth: 76, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 6, borderWidth: null, borderRadius: 999, borderCurve: "continuous", paddingHorizontal: 14, paddingVertical: 7};
      const get_StyleSheet3 = imported5.StyleSheet;
      const get_hairlineWidth2 = get_StyleSheet3.hairlineWidth;
      value38.borderWidth = get_hairlineWidth2;
      value25.button = value38;
      const value39 = {fontSize: 13, fontWeight: "600"};
      value25.buttonText = value39;
      const value40 = {flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: 18};
      value25.sectionHead = value40;
      const value41 = {flexDirection: "row", alignItems: "center", gap: 8, flexShrink: 1, minWidth: 0};
      value25.sectionHeadRight = value41;
      const value42 = {fontSize: 14, fontWeight: "600"};
      value25.sectionTitle = value42;
      const value43 = {fontSize: 12, lineHeight: 17, marginTop: -2};
      value25.sectionHint = value43;
      const value44 = Reflect.apply(get_create, get_StyleSheet, [value25]);
      scope[12] = value44;
      return void 0;
    }, env);
  }

  // F13242 · ExtensionsScreen
  function make13242(env) {
    return H.capture(function ExtensionsScreen(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56;
      r0 = null;
      return r0;
    }, env);
  }

  // F24277
  function make24277(env) {
    return H.capture(function fn24277() {
      const scope = H.scope(env);
      scope[10] = 0;
      scope[11] = 0;
      scope[8] = 0;
      return H.generator(make32651(scope));
    }, env);
  }

  // F24278
  function make24278(env) {
    return H.capture(function fn24278() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[4] = 0;
      scope[3] = 0;
      return H.generator(make32652(scope));
    }, env);
  }

  // F24279
  function make24279(env) {
    return H.capture(function fn24279() {
      const value = env[23];
      value();
      return void 0;
    }, env);
  }

  // F24280
  function make24280(env) {
    return H.capture(function fn24280() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[4] = 0;
      scope[3] = 0;
      return H.generator(make32653(scope));
    }, env);
  }

  // F24281
  function make24281(env) {
    return H.capture(function fn24281() {
      const scope = H.scope(env);
      scope[5] = 0;
      scope[6] = 0;
      scope[3] = 0;
      return H.generator(make32654(scope));
    }, env);
  }

  // F24282
  function make24282(env) {
    return H.capture(function fn24282() {
      const value = env[25];
      value();
      return void 0;
    }, env);
  }

  // F24283
  function make24283(env) {
    return H.capture(function fn24283() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[24];
      const value4 = value(value3);
      const get_subscribeExtensionsChanged = value4.subscribeExtensionsChanged;
      const value5 = make32655(env);
      return get_subscribeExtensionsChanged(value5);
    }, env);
  }

  // F24284 · metaOf
  function make24284(env) {
    return H.capture(function metaOf(arg1, arg2, arg3) {
    }, env);
  }

  // F24285 · capabilityRowsOf
  function make24285(env) {
    return H.capture(function capabilityRowsOf(arg1) {
    }, env);
  }

  // F24286 · detailOf
  function make24286(env) {
    return H.capture(function detailOf(arg1, arg2) {
    }, env);
  }

  // F24287 · appCardData
  function make24287(env) {
    return H.capture(function appCardData(arg1) {
    }, env);
  }

  // F24288 · deviceCardData
  function make24288(env) {
    return H.capture(function deviceCardData(arg1) {
    }, env);
  }

  // F24289 · renderRow
  function make24289(env) {
    return H.capture(function renderRow(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r27 = env;
            r24 = H.scope(env);
            r5 = arg1;
            r24[0] = r5;
            r7 = r27[10];
            r6 = r5.slug;
            r22 = r7[r6];
            r6 = r5.catalogVersion;
            r21 = null;
            r9 = null;
            if (r6 === r21) { block = 59; continue; }
            r6 = {versionName: null};
            r7 = r5.catalogVersion;
            r6.versionName = r7;
            r9 = r6;
          case 59:
            r34 = env.p;
            r33 = r34[0];
            r32 = r34[1];
            r6 = r32[16];
            r2 = void 0;
            r6 = Reflect.apply(r33, r2, [r6]);
            r8 = r6.extensionState;
            r6 = r5.installed;
            r7 = null;
            if (!r6) { block = 133; continue; }
            r6 = {versionName: null, intact: null};
            r10 = r5.installed;
            r10 = r10.versionName;
            r6.versionName = r10;
            r10 = r5.intact;
            r6.intact = r10;
            r7 = r6;
          case 133:
            r6 = null;
            if (!r22) { block = 148; continue; }
            r6 = {progress: 0};
          case 148:
            r10 = Reflect.apply(r8, r2, [r7, r9, r6]);
            r7 = r5.source;
            r6 = "local";
            r3 = r7 === r6;
            if (r3) { block = 290; continue; }
            r7 = r10.kind;
            r6 = "installing";
            if (r7 === r6) { block = 288; continue; }
            r7 = r10.kind;
            r6 = "absent";
            if (r7 === r6) { block = 272; continue; }
            r7 = r10.kind;
            r6 = "outdated";
            if (r7 === r6) { block = 257; continue; }
            r7 = r10.kind;
            r6 = "broken";
            if (r7 === r6) { block = 242; continue; }
            r7 = r27[3];
            r6 = "extensions.market.uninstall";
            r6 = Reflect.apply(r7, r2, [r6]);
            block = 255; continue;
          case 242:
            r8 = r27[3];
            r7 = "extensions.market.reinstall";
            r6 = Reflect.apply(r8, r2, [r7]);
          case 255:
            block = 270; continue;
          case 257:
            r8 = r27[3];
            r7 = "extensions.market.update";
            r6 = Reflect.apply(r8, r2, [r7]);
          case 270:
            block = 285; continue;
          case 272:
            r8 = r27[3];
            r7 = "extensions.market.install";
            r6 = Reflect.apply(r8, r2, [r7]);
          case 285:
            r22 = r6;
          case 288:
            block = 303; continue;
          case 290:
            r7 = r27[3];
            r6 = "extensions.market.uninstall";
            r22 = Reflect.apply(r7, r2, [r6]);
          case 303:
            r15 = r5.incompatible;
            if (!r15) { block = 315; continue; }
            r15 = !r3;
          case 315:
            if (!r15) { block = 331; continue; }
            r7 = r10.kind;
            r6 = "installed";
            r15 = r7 !== r6;
          case 331:
            if (!r15) { block = 347; continue; }
            r7 = r10.kind;
            r6 = "installing";
            r15 = r7 !== r6;
          case 347:
            if (r3) { block = 370; continue; }
            r7 = r10.kind;
            r6 = "installed";
            if (r7 === r6) { block = 370; continue; }
            r26 = make32664(r24);
            block = 375; continue;
          case 370:
            r26 = make32663(r24);
          case 375:
            r7 = r10.kind;
            r6 = "installing";
            r3 = r7 === r6;
            r24[1] = r3;
            r7 = r27[29];
            r9 = r10.kind;
            r11 = r10.kind;
            r6 = "";
            r8 = "outdated";
            if (!(r11 === r8)) { block = 426; continue; }
            r6 = r10.installedVersion;
          case 426:
            if (typeof r7 === "function") { block = 444; continue; }
            r39 = "Trying to call a non-function";
            r7 = H.invalid(r39);
          case 444:
            r31 = r27[3];
            r10 = {version: null, size: null, count: null};
            r7 = r5.versionName;
            r10.version = r7;
            r7 = r5.size;
            r0 = 1024;
            r1 = r7 / r0;
            r0 = r1 / r0;
            r7 = r0.toFixed;
            r1 = 1;
            r7 = Reflect.apply(r7, r0, [r1]);
            r10.size = r7;
            r7 = r5.fileCount;
            r10.count = r7;
            r7 = "extensions.market.version";
            r7 = Reflect.apply(r31, r2, [r7, r10]);
            r10 = "installed";
            if (r9 === r10) { block = 633; continue; }
            if (r9 === r8) { block = 585; continue; }
            r8 = "broken";
            r17 = r7;
            if (!(r9 === r8)) { block = 668; continue; }
            r8 = "extensions.market.broken";
            r10 = Reflect.apply(r31, r2, [r8]);
            r8 = globalThis;
            r8 = H.globalValue("HermesInternal");
            r9 = r8.concat;
            r8 = " · ";
            r8 = Reflect.apply(r9, r8, [r10]);
            r17 = r7 + r8;
            block = 668; continue;
          case 585:
            r8 = {version: null};
            r8.version = r6;
            r6 = "extensions.market.outdated";
            r9 = Reflect.apply(r31, r2, [r6, r8]);
            r6 = globalThis;
            r6 = H.globalValue("HermesInternal");
            r8 = r6.concat;
            r6 = " · ";
            r6 = Reflect.apply(r8, r6, [r9]);
            r17 = r7 + r6;
            block = 668; continue;
          case 633:
            r6 = "extensions.market.installed";
            r9 = Reflect.apply(r31, r2, [r6]);
            r6 = globalThis;
            r6 = H.globalValue("HermesInternal");
            r8 = r6.concat;
            r6 = " · ";
            r6 = Reflect.apply(r8, r6, [r9]);
            r17 = r7 + r6;
          case 668:
            r24[2] = r17;
            r20 = r34[10];
            r8 = r20.jsxs;
            r18 = r34[4];
            r7 = r18.View;
            r6 = {style: null, children: null};
            r23 = r34[12];
            r10 = r23.card;
            r9 = [];
            r9[0] = r10;
            r10 = {backgroundColor: null, borderColor: null};
            r25 = r27[5];
            r11 = r25.cardBg;
            r10.backgroundColor = r11;
            r11 = r25.border;
            r10.borderColor = r11;
            r9[1] = r10;
            r6.style = r9;
            r11 = r20.jsxs;
            r10 = r18.View;
            r9 = {style: null, children: null};
            r12 = r23.cardBody;
            r9.style = r12;
            r14 = r20.jsxs;
            r13 = r18.View;
            r12 = {style: null, children: null};
            r16 = r23.titleRow;
            r12.style = r16;
            r29 = r20.jsx;
            r19 = r34[7];
            r28 = r19.default;
            r16 = {style: null, numberOfLines: 1, children: null};
            r35 = r23.title;
            r30 = [];
            r30[0] = r35;
            r35 = {color: null};
            r36 = r25.text;
            r35.color = r36;
            r30[1] = r35;
            r16.style = r30;
            r30 = r5.name;
            r16.children = r30;
            r28 = Reflect.apply(r29, r2, [r28, r16]);
            r16 = [];
            r16[0] = r28;
            r30 = r20.jsx;
            r29 = r18.Pressable;
            r28 = {accessibilityRole: "button", accessibilityLabel: null, hitSlop: 12, onPress: null, style: null, children: null};
            r35 = "extensions.market.view";
            r35 = Reflect.apply(r31, r2, [r35]);
            r28.accessibilityLabel = r35;
            r35 = make32665(r24);
            r28.onPress = r35;
            r34 = make32666(r34);
            r28.style = r34;
            r34 = r20.jsx;
            r32 = r32[27];
            r32 = Reflect.apply(r33, r2, [r32]);
            r33 = r32.IconInfoOutline16;
            r32 = {size: 16, color: null};
            r35 = r25.textMuted;
            r32.color = r35;
            r32 = Reflect.apply(r34, r2, [r33, r32]);
            r28.children = r32;
            r28 = Reflect.apply(r30, r2, [r29, r28]);
            r16[1] = r28;
            r12.children = r16;
            r13 = Reflect.apply(r14, r2, [r13, r12]);
            r12 = [];
            r12[0] = r13;
            r16 = r20.jsx;
            r14 = r19.default;
            r13 = {style: null, numberOfLines: 1, children: null};
            r29 = r23.desc;
            r28 = [];
            r28[0] = r29;
            r29 = {color: null};
            r30 = r25.textMuted;
            r29.color = r30;
            r28[1] = r29;
            r13.style = r28;
            r28 = r5.description;
            if (r28) { block = 1082; continue; }
            r28 = r5.slug;
          case 1082:
            r13.children = r28;
            r13 = Reflect.apply(r16, r2, [r14, r13]);
            r12[1] = r13;
            r16 = r20.jsx;
            r14 = r19.default;
            r13 = {style: null, numberOfLines: 1, children: null};
            r29 = r23.meta;
            r28 = [];
            r28[0] = r29;
            r29 = {color: null};
            r30 = r25.textMuted;
            r29.color = r30;
            r28[1] = r29;
            r13.style = r28;
            r13.children = r17;
            r13 = Reflect.apply(r16, r2, [r14, r13]);
            r12[2] = r13;
            r14 = r5.incompatible;
            r13 = null;
            if (!r14) { block = 1255; continue; }
            r17 = r20.jsx;
            r16 = r19.default;
            r14 = {style: null, numberOfLines: 1, children: null};
            r29 = r23.meta;
            r28 = [];
            r28[0] = r29;
            r29 = {color: null};
            r30 = r25.danger;
            r29.color = r30;
            r28[1] = r29;
            r14.style = r28;
            r28 = "extensions.market.incompatible";
            r28 = Reflect.apply(r31, r2, [r28]);
            r14.children = r28;
            r13 = Reflect.apply(r17, r2, [r16, r14]);
          case 1255:
            r12[3] = r13;
            r14 = r5.retired;
            r13 = null;
            if (!r14) { block = 1346; continue; }
            r17 = r20.jsx;
            r16 = r19.default;
            r14 = {style: null, numberOfLines: 1, children: null};
            r29 = r23.meta;
            r28 = [];
            r28[0] = r29;
            r29 = {color: null};
            r30 = r25.textMuted;
            r29.color = r30;
            r28[1] = r29;
            r14.style = r28;
            r28 = "extensions.market.retired";
            r28 = Reflect.apply(r31, r2, [r28]);
            r14.children = r28;
            r13 = Reflect.apply(r17, r2, [r16, r14]);
          case 1346:
            r12[4] = r13;
            r9.children = r12;
            r10 = Reflect.apply(r11, r2, [r10, r9]);
            r9 = [];
            r9[0] = r10;
            r12 = r20.jsxs;
            r11 = r18.View;
            r10 = {style: null, children: null};
            r13 = r23.actions;
            r10.style = r13;
            r14 = r5.summary;
            if (!(r14 == r21)) { block = 1409; continue; }
            r14 = r5.pkg;
          case 1409:
            if (!(r14 == r21)) { block = 1419; continue; }
            r14 = r5.installed;
          case 1419:
            r4 = r14 == r21;
            r13 = void 0;
            if (r4) { block = 1434; continue; }
            r13 = r14.publicUrl;
          case 1434:
            r14 = null;
            if (!r13) { block = 1559; continue; }
            r17 = r20.jsx;
            r16 = r18.Pressable;
            r13 = {accessibilityRole: "link", onPress: null, style: null, children: null};
            r28 = make32667(r24);
            r13.onPress = r28;
            r27 = make32668(r27);
            r13.style = r27;
            r29 = r20.jsx;
            r28 = r19.default;
            r27 = {style: null, children: null};
            r32 = r23.buttonText;
            r30 = [];
            r30[0] = r32;
            r32 = {color: null};
            r33 = r25.text;
            r32.color = r33;
            r30[1] = r32;
            r27.style = r30;
            r30 = "extensionConsent.publicPage";
            r30 = Reflect.apply(r31, r2, [r30]);
            r27.children = r30;
            r27 = Reflect.apply(r29, r2, [r28, r27]);
            r13.children = r27;
            r14 = Reflect.apply(r17, r2, [r16, r13]);
          case 1559:
            r13 = [];
            r13[0] = r14;
            r14 = null;
            if (r15) { block = 1729; continue; }
            r17 = r20.jsxs;
            r16 = r18.Pressable;
            r15 = {onPress: null, disabled: null, style: null, children: null};
            r15.onPress = r26;
            r15.disabled = r3;
            r24 = make32669(r24);
            r15.style = r24;
            r21 = null;
            if (!r3) { block = 1644; continue; }
            r26 = r20.jsx;
            r24 = r18.ActivityIndicator;
            r18 = {size: "small"};
            r21 = Reflect.apply(r26, r2, [r24, r18]);
          case 1644:
            r18 = [];
            r18[0] = r21;
            r21 = r20.jsx;
            r20 = r19.default;
            r19 = {style: null, children: null};
            r24 = r23.buttonText;
            r23 = [];
            r23[0] = r24;
            r24 = {color: null};
            r25 = r25.text;
            r24.color = r25;
            r23[1] = r24;
            r19.style = r23;
            r19.children = r22;
            r19 = Reflect.apply(r21, r2, [r20, r19]);
            r18[1] = r19;
            r15.children = r18;
            r14 = Reflect.apply(r17, r2, [r16, r15]);
          case 1729:
            r13[1] = r14;
            r10.children = r13;
            r10 = Reflect.apply(r12, r2, [r11, r10]);
            r9[1] = r10;
            r6.children = r9;
            r5 = r5.slug;
            r5 = Reflect.apply(r8, r2, [r7, r6, r5]);
            return r5;
        }
      }
    }, env);
  }

  // F24290 · onRefresh
  function make24290(env) {
    return H.capture(function onRefresh() {
      const value = env[24];
      value();
      return void 0;
    }, env);
  }

  // F24291
  function make24291(env) {
    return H.capture(function fn24291(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r5 = env;
      r1 = env.p;
      r2 = r1[10];
      r4 = r2.jsx;
      r1 = r1[5];
      r3 = r1.default;
      r1 = r5[32];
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

  // F24292
  function make24292(env) {
    return H.capture(function fn24292(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r5 = env;
      r1 = env.p;
      r2 = r1[10];
      r4 = r2.jsx;
      r1 = r1[5];
      r3 = r1.default;
      r1 = r5[33];
      if (!(typeof r1 === "function")) {
        r11 = "Trying to call a non-function";
        r1 = H.invalid(r11);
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
      r6 = r1.installed;
      r8 = r5[3];
      r0 = void 0;
      if (!(r6)) {
        r6 = "devices.market.installAction";
        r6 = Reflect.apply(r8, r0, [r6]);
      } else {
        r7 = "extensionMarket.installed";
        r6 = Reflect.apply(r8, r0, [r7]);
      }
      r2.actionLabel = r6;
      r5 = r5[2];
      r2.onInstall = r5;
      r1 = r1.id;
      r1 = Reflect.apply(r4, r0, [r3, r2, r1]);
      return r1;
    }, env);
  }

  // F24293 · onValueChange
  function make24293(env) {
    return H.capture(function onValueChange(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[29];
      const value4 = value(value3);
      const get_setDevMode = value4.setDevMode;
      get_setDevMode(arg1);
      return void 0;
    }, env);
  }

  // F24294
  function make24294(env) {
    return H.capture(function fn24294(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39;
      r18 = env;
      r21 = H.scope(env);
      r4 = arg1;
      r21[0] = r4;
      r6 = r18[14];
      r5 = r4.slug;
      r5 = r6[r5];
      r12 = null;
      r3 = r5 == r12;
      r2 = void 0;
      r7 = void 0;
      if (!(r3)) {
        r7 = r5.origin;
      }
      r6 = "dev";
      r25 = null;
      if (!(!(r7 === r6))) {
        r25 = r5;
      }
      r5 = r18[7];
      r7 = r5.busy;
      r6 = r7.has;
      r5 = r4.slug;
      r15 = Reflect.apply(r6, r7, [r5]);
      r11 = env.p;
      r17 = r11[10];
      r7 = r17.jsxs;
      r13 = r11[4];
      r6 = r13.View;
      r5 = {style: null, children: null};
      r19 = r11[12];
      r9 = r19.card;
      r8 = [];
      r8[0] = r9;
      r9 = {backgroundColor: null, borderColor: null};
      r22 = r18[5];
      r10 = r22.cardBg;
      r9.backgroundColor = r10;
      r10 = r22.border;
      r9.borderColor = r10;
      r8[1] = r9;
      r5.style = r8;
      r10 = r17.jsxs;
      r9 = r13.View;
      r8 = {style: null, children: null};
      r14 = r19.cardBody;
      r8.style = r14;
      r20 = r17.jsx;
      r16 = r11[7];
      r14 = r16.default;
      r11 = {style: null, numberOfLines: 1, children: null};
      r24 = r19.title;
      r23 = [];
      r23[0] = r24;
      r24 = {color: null};
      r26 = r22.text;
      r24.color = r26;
      r23[1] = r24;
      r11.style = r23;
      r23 = r4.name;
      r11.children = r23;
      r14 = Reflect.apply(r20, r2, [r14, r11]);
      r11 = [];
      r11[0] = r14;
      r24 = r17.jsx;
      r23 = r16.default;
      r14 = {style: null, numberOfLines: 1, children: null};
      r26 = r19.meta;
      r20 = [];
      r20[0] = r26;
      r26 = {color: null};
      r27 = r22.textMuted;
      r26.color = r27;
      r20[1] = r26;
      r14.style = r20;
      r20 = r18[3];
      r27 = {version: null, size: null, count: null};
      r26 = r4.versionName;
      r27.version = r26;
      r26 = r4.size;
      r0 = 1024;
      r1 = r26 / r0;
      r0 = r1 / r0;
      r26 = r0.toFixed;
      r1 = 1;
      r26 = Reflect.apply(r26, r0, [r1]);
      r27.size = r26;
      r26 = r4.fileCount;
      r27.count = r26;
      r26 = "extensions.market.version";
      r26 = Reflect.apply(r20, r2, [r26, r27]);
      r14.children = r26;
      r14 = Reflect.apply(r24, r2, [r23, r14]);
      r11[1] = r14;
      if (!(!(r25 === r12))) {
        r14 = null;
        if (r15) {
          r24 = r17.jsx;
          r23 = r16.default;
          r15 = {style: null, numberOfLines: 1, children: null};
          r27 = r19.meta;
          r26 = [];
          r26[0] = r27;
          r27 = {color: null};
          r28 = r22.textMuted;
          r27.color = r28;
          r26[1] = r27;
          r15.style = r26;
          r26 = "extensions.market.preparing";
          r26 = Reflect.apply(r20, r2, [r26]);
          r15.children = r26;
          r14 = Reflect.apply(r24, r2, [r23, r15]);
        }
      } else {
        r24 = r17.jsx;
        r23 = r16.default;
        r15 = {style: null, numberOfLines: 1, children: null};
        r27 = r19.meta;
        r26 = [];
        r26[0] = r27;
        r27 = {color: null};
        r28 = r22.textMuted;
        r27.color = r28;
        r26[1] = r27;
        r15.style = r26;
        r26 = {version: null};
        r25 = r25.versionName;
        r26.version = r25;
        r25 = "extensions.dev.installed";
        r25 = Reflect.apply(r20, r2, [r25, r26]);
        r15.children = r25;
        r14 = Reflect.apply(r24, r2, [r23, r15]);
      }
      r11[2] = r14;
      r8.children = r11;
      r9 = Reflect.apply(r10, r2, [r9, r8]);
      r8 = [];
      r8[0] = r9;
      r11 = r17.jsx;
      r10 = r13.View;
      r9 = {style: null, children: null};
      r14 = r19.actions;
      r9.style = r14;
      r14 = r4.publicUrl;
      r12 = null;
      if (r14) {
        r15 = r17.jsx;
        r14 = r13.Pressable;
        r13 = {accessibilityRole: "link", onPress: null, style: null, children: null};
        r21 = make32670(r21);
        r13.onPress = r21;
        r18 = make32671(r18);
        r13.style = r18;
        r18 = r17.jsx;
        r17 = r16.default;
        r16 = {style: null, children: null};
        r21 = r19.buttonText;
        r19 = [];
        r19[0] = r21;
        r21 = {color: null};
        r22 = r22.text;
        r21.color = r22;
        r19[1] = r21;
        r16.style = r19;
        r19 = "extensionConsent.publicPage";
        r19 = Reflect.apply(r20, r2, [r19]);
        r16.children = r19;
        r16 = Reflect.apply(r18, r2, [r17, r16]);
        r13.children = r16;
        r12 = Reflect.apply(r15, r2, [r14, r13]);
      }
      r9.children = r12;
      r9 = Reflect.apply(r11, r2, [r10, r9]);
      r8[1] = r9;
      r5.children = r8;
      r4 = r4.slug;
      r4 = Reflect.apply(r7, r2, [r6, r5, r4]);
      return r4;
    }, env);
  }

  // F24295
  function make24295(env) {
    return H.capture(function fn24295(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = H.scope(null);
      r4 = arg1;
      r3[0] = r4;
      r5 = r4.origin;
      r4 = "dev";
      r0 = r5 === r4;
      if (r0) {
        r4 = env;
        r4 = r4[19];
        r1 = null;
        r2 = r4 == r1;
        r5 = void 0;
        if (!(r2)) {
          r5 = r4.packages;
        }
        if (!(!(r5 == r1))) {
          r5 = [];
        }
        r4 = r5.some;
        r3 = make32672(r3);
        r3 = Reflect.apply(r4, r5, [r3]);
        r0 = !r3;
      }
      return r0;
    }, env);
  }

  // F24296
  function make24296(env) {
    return H.capture(function fn24296(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const get_p = env.p;
      const value = get_p[10];
      const get_jsxs = value.jsxs;
      const value2 = get_p[4];
      const get_View = value2.View;
      const value3 = {style: null, children: null};
      const value4 = get_p[12];
      const get_card = value4.card;
      const value5 = [];
      value5[0] = get_card;
      const value6 = {backgroundColor: null, borderColor: null};
      const value7 = env[5];
      const get_cardBg = value7.cardBg;
      value6.backgroundColor = get_cardBg;
      const get_border = value7.border;
      value6.borderColor = get_border;
      value5[1] = value6;
      value3.style = value5;
      const get_jsxs2 = value.jsxs;
      const get_View2 = value2.View;
      const value8 = {style: null, children: null};
      const get_cardBody = value4.cardBody;
      value8.style = get_cardBody;
      const get_jsx = value.jsx;
      const value9 = get_p[7];
      const get_default = value9.default;
      const value10 = {style: null, numberOfLines: 1, children: null};
      const get_title = value4.title;
      const value11 = [];
      value11[0] = get_title;
      const value12 = {color: null};
      const get_text = value7.text;
      value12.color = get_text;
      value11[1] = value12;
      value10.style = value11;
      const get_name = arg1.name;
      value10.children = get_name;
      const value13 = get_jsx(get_default, value10);
      const value14 = [];
      value14[0] = value13;
      const get_jsx2 = value.jsx;
      const get_default2 = value9.default;
      const value15 = {style: null, numberOfLines: 1, children: null};
      const get_meta = value4.meta;
      const value16 = [];
      value16[0] = get_meta;
      const value17 = {color: null};
      const get_textMuted = value7.textMuted;
      value17.color = get_textMuted;
      value16[1] = value17;
      value15.style = value16;
      const value18 = env[3];
      const value19 = {version: null};
      const get_versionName = arg1.versionName;
      value19.version = get_versionName;
      const value20 = value18("extensions.dev.installed", value19);
      value15.children = value20;
      const value21 = get_jsx2(get_default2, value15);
      value14[1] = value21;
      value8.children = value14;
      const value22 = get_jsxs2(get_View2, value8);
      const value23 = [];
      value23[0] = value22;
      const get_jsx3 = value.jsx;
      const get_View3 = value2.View;
      const value24 = {style: null, children: null};
      const get_actions = value4.actions;
      value24.style = get_actions;
      const get_jsx4 = value.jsx;
      const get_Pressable = value2.Pressable;
      const value25 = {accessibilityRole: "button", onPress: null, style: null, children: null};
      value25.onPress = make32673(scope);
      value25.style = make32674(env);
      const get_jsx5 = value.jsx;
      const get_default3 = value9.default;
      const value26 = {style: null, children: null};
      const get_buttonText = value4.buttonText;
      const value27 = [];
      value27[0] = get_buttonText;
      const value28 = {color: null};
      const get_danger = value7.danger;
      value28.color = get_danger;
      value27[1] = value28;
      value26.style = value27;
      const value29 = value18("extensions.dev.delete");
      value26.children = value29;
      const value30 = get_jsx5(get_default3, value26);
      value25.children = value30;
      const value31 = get_jsx4(get_Pressable, value25);
      value24.children = value31;
      const value32 = get_jsx3(get_View3, value24);
      value23[1] = value32;
      value3.children = value23;
      const get_slug = arg1.slug;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value33 = Reflect.apply(get_concat, "orphan:", [get_slug]);
      return get_jsxs(get_View, value3, value33);
    }, env);
  }

  // F24297 · onClose
  function make24297(env) {
    return H.capture(function onClose() {
      const value = env[18];
      return value(null);
    }, env);
  }

  // F32651 · ?anon_0_
  function make32651(env) {
    return H.capture(function fn32651() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[11];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1474; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r14 = r2;
              r7 = 3;
              r13 = 0;
              r12 = void 0;
              r5 = 1;
              r11 = globalThis;
              r10 = env.p;
              r9 = r10.p;
              r8 = 4;
              if (r14 === r7) { block = 1440; continue; }
            case 58:
              handler = 1405;
              r2 = r4;
              r1[11] = r4;
              r14 = r1[10];
              if (r13 === r14) { block = 1081; continue; }
              if (r5 === r14) { block = 221; continue; }
              if (r4 === r14) { block = 179; continue; }
              if (r7 === r14) { block = 159; continue; }
              if (r3 === r5) { block = 150; continue; }
              if (r3 === r4) { block = 120; continue; }
              r15 = r1[4];
              r14 = r1[5];
              r14[r15] = r0;
              r1[8] = r13;
              block = 721; continue;
            case 120:
              handler = 1405;
              r1[8] = r13;
              r14 = r1[2];
              H.close(r14, false);
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 150:
              handler = 1405;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 159:
              handler = 1405;
              r14 = r1[9];
              r6 = r14;
              r1[8] = r13;
              r15 = r1[2];
              H.close(r15, true);
              throw r14;
            case 179:
              handler = 1405;
              if (r3 === r5) { block = 212; continue; }
              r16 = r0;
              if (!(r3 === r4)) { block = 600; continue; }
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 212:
              handler = 1405;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 221:
              handler = 1405;
              if (r3 === r5) { block = 1072; continue; }
              if (r3 === r4) { block = 1053; continue; }
              r1[0] = r0;
              r14 = r0;
              r17 = H.begin(r14);
              r1[0] = r14;
              r1[1] = r12;
              r15 = r17;
              step = H.next(r15); if (step) { r14 = step.value; } else { r15 = r14 = void 0; };
              r19 = r15;
              r15 = r19 === r12;
              if (r15) { block = 274; continue; }
              r1[1] = r14;
            case 274:
              handler = 1405;
              r17 = r1[6];
              r14 = r1[1];
              r17[0] = r14;
              r1[1] = r12;
              r18 = r19;
              if (r15) { block = 330; continue; }
              r17 = r1[0];
              r14 = r19;
              step = H.next(r14); if (step) { r19 = step.value; } else { r14 = r19 = void 0; };
              r17 = r14 === r12;
              r15 = r17;
              r18 = r14;
              if (r17) { block = 330; continue; }
              r1[1] = r19;
              r15 = r17;
              r18 = r14;
            case 330:
              handler = 1405;
              r17 = r1[6];
              r14 = r1[1];
              r17[1] = r14;
              r1[1] = r12;
              r19 = r18;
              if (r15) { block = 386; continue; }
              r17 = r1[0];
              r14 = r18;
              step = H.next(r14); if (step) { r18 = step.value; } else { r14 = r18 = void 0; };
              r17 = r14 === r12;
              r15 = r17;
              r19 = r14;
              if (r17) { block = 386; continue; }
              r1[1] = r18;
              r15 = r17;
              r19 = r14;
            case 386:
              handler = 1405;
              r17 = r1[6];
              r14 = r1[1];
              r17[2] = r14;
              r1[1] = r12;
              r14 = r19;
              if (r15) { block = 442; continue; }
              r18 = r1[0];
              r17 = r19;
              step = H.next(r17); if (step) { r19 = step.value; } else { r17 = r19 = void 0; };
              r18 = r17 === r12;
              r15 = r18;
              r14 = r17;
              if (r18) { block = 442; continue; }
              r1[1] = r19;
              r15 = r18;
              r14 = r17;
            case 442:
              handler = 1405;
              r18 = r1[6];
              r17 = r1[1];
              r18[3] = r17;
              if (r15) { block = 460; continue; }
              H.close(r14, false);
            case 460:
              handler = 1405;
              r17 = r1[6];
              r14 = r1[7];
              r18 = r14[15];
              r15 = r17[2];
              r15 = Reflect.apply(r18, r12, [r15]);
              r18 = r14[16];
              r15 = r17[3];
              r15 = Reflect.apply(r18, r12, [r15]);
              r15 = r14.p;
              r18 = r15[0];
              r15 = r15[1];
              r15 = r15[20];
              r15 = Reflect.apply(r18, r12, [r15]);
              r18 = r15.normalizeCatalogPage;
              r15 = {items: null, categories: null};
              r21 = r17[1];
              r20 = r21.map;
              r19 = make36975(r12);
              r19 = Reflect.apply(r20, r21, [r19]);
              r15.items = r19;
              r19 = [];
              r15.categories = r19;
              r15 = Reflect.apply(r18, r12, [r15]);
              r17[4] = r15;
              r14 = r14[0];
              if (!r14) { block = 596; continue; }
              r14 = r1[7];
              r14 = r14[0];
              r14 = r14.pluginMarket;
              if (typeof r14 === "function") { block = 978; continue; }
            case 596:
              handler = 1405;
              r16 = [];
            case 600:
              handler = 1405;
              r14 = r1[6];
              r15 = r1[7];
              r14[5] = r16;
              r16 = r15[17];
              r17 = r15.p;
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[21];
              r17 = Reflect.apply(r18, r12, [r17]);
              r18 = r17.marketItemsFromPage;
              r17 = r14[4];
              r15 = r15[4];
              r18 = Reflect.apply(r18, r12, [r17, r15]);
              r17 = r18.map;
              r15 = make36978(r14);
              r15 = Reflect.apply(r17, r18, [r15]);
              r15 = Reflect.apply(r16, r12, [r15]);
              r15 = {};
              r14[6] = r15;
              r16 = H.globalValue("Object");
              r15 = r16.values;
              r14 = r14[2];
              r14 = Reflect.apply(r15, r16, [r14]);
              r1[3] = r14;
              r15 = r14;
              r14 = H.begin(r15);
              r1[3] = r15;
              r1[2] = r14;
            case 721:
              handler = 1405;
              r15 = r1[3];
              r14 = r1[2];
              step = H.next(r14); if (step) { r16 = step.value; } else { r14 = r16 = void 0; };
              r1[2] = r14;
              if (r14 === r12) { block = 841; continue; }
              r14 = r1[6];
              r15 = r1[7];
              r1[8] = r5;
              r14[7] = r16;
              r16 = r14[6];
              r1[5] = r16;
              r16 = r14[7];
              r16 = r16.slug;
              r1[4] = r16;
              r15 = r15.p;
              r16 = r15[0];
              r15 = r15[1];
              r15 = r15[18];
              r15 = Reflect.apply(r16, r12, [r15]);
              r15 = r15.verifyVersion;
              r14 = r14[7];
              r15 = Reflect.apply(r15, r12, [r14]);
              r1[10] = r8;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 841:
              handler = 1405;
              r18 = r1[6];
              r14 = r1[7];
              r15 = r14[8];
              r17 = r14.p;
              r16 = r17[0];
              r14 = r17[1];
              r14 = r14[22];
              r14 = Reflect.apply(r16, r12, [r14]);
              r16 = r14.buildMarketRows;
              r14 = {store: null, plugin: null, installed: null, intact: null, apiVersion: null};
              r19 = r18[0];
              r14.store = r19;
              r19 = r18[1];
              r14.plugin = r19;
              r19 = r18[2];
              r14.installed = r19;
              r18 = r18[6];
              r14.intact = r18;
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[16];
              r17 = Reflect.apply(r18, r12, [r17]);
              r17 = r17.EXTENSION_API_VERSION;
              r14.apiVersion = r17;
              r14 = Reflect.apply(r16, r12, [r14]);
              r14 = Reflect.apply(r15, r12, [r14]);
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 978:
              handler = 1405;
              r14 = r1[7];
              r15 = r14[0];
              r14 = r15.pluginMarket;
              r16 = Reflect.apply(r14, r15, []);
              r15 = r16.then;
              r14 = make36976(r12);
              r16 = Reflect.apply(r15, r16, [r14]);
              r15 = r16.catch;
              r14 = make36977(r12);
              r15 = Reflect.apply(r15, r16, [r14]);
              r1[10] = r4;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 1053:
              handler = 1405;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 1072:
              handler = 1405;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 1081:
              handler = 1405;
              if (r3 === r5) { block = 1396; continue; }
              if (r3 === r4) { block = 1377; continue; }
              r1[7] = r10;
              r14 = H.scope(null);
              r1[6] = r14;
              r14[0] = r12;
              r14[1] = r12;
              r14[2] = r12;
              r14[3] = r12;
              r14[4] = r12;
              r14[5] = r12;
              r14[6] = r12;
              r14[7] = r12;
              r16 = H.globalValue("Promise");
              r15 = r16.all;
              r17 = r9[0];
              r14 = r9[1];
              r14 = r14[16];
              r14 = Reflect.apply(r17, r12, [r14]);
              r14 = r14.requestExtensionCatalog;
              r17 = Reflect.apply(r14, r12, []);
              r14 = [];
              r14[0] = r17;
              r17 = r10[0];
              if (r17) { block = 1217; continue; }
              r19 = H.globalValue("Promise");
              r18 = r19.resolve;
              r17 = [];
              r17 = Reflect.apply(r18, r19, [r17]);
              block = 1264; continue;
            case 1217:
              handler = 1405;
              r19 = r9[0];
              r18 = r9[1];
              r18 = r18[17];
              r18 = Reflect.apply(r19, r12, [r18]);
              r19 = r18.requestPluginCatalog;
              r18 = r10[0];
              r20 = Reflect.apply(r19, r12, [r18]);
              r19 = r20.catch;
              r18 = make36973(r12);
              r17 = Reflect.apply(r19, r20, [r18]);
            case 1264:
              handler = 1405;
              r14[1] = r17;
              r18 = r9[0];
              r17 = r9[1];
              r17 = r17[18];
              r17 = Reflect.apply(r18, r12, [r17]);
              r17 = r17.readInstalled;
              r17 = Reflect.apply(r17, r12, []);
              r14[2] = r17;
              r18 = r9[0];
              r17 = r9[1];
              r17 = r17[19];
              r17 = Reflect.apply(r18, r12, [r17]);
              r17 = r17.requestAppCatalog;
              r19 = Reflect.apply(r17, r12, []);
              r18 = r19.catch;
              r17 = make36974(r12);
              r17 = Reflect.apply(r18, r19, [r17]);
              r14[3] = r17;
              r15 = Reflect.apply(r15, r16, [r14]);
              r1[10] = r5;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 1377:
              handler = 1405;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 1396:
              handler = 1405;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 1405:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[9] = r14;
              r14 = r1[8];
              if (r13 === r14) { block = 1431; continue; }
              r1[10] = r7;
              block = 58; continue;
            case 1431:
              handler = -1;
              r2 = r7;
              r1[11] = r7;
              throw r6;
            case 1440:
              handler = -1;
              if (r3 === r5) { block = 1472; continue; }
              if (r3 === r4) { block = 1460; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1460:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1472:
              handler = -1;
              throw r0;
            case 1474:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[11] = r0;
              r23 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r23);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32652 · ?anon_0_
  function make32652(env) {
    return H.capture(function fn32652() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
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
              if (r0 === r4) { block = 344; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r13 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = env.p;
              r10 = true;
              r9 = void 0;
              r8 = false;
              if (r13 === r7) { block = 310; continue; }
            case 53:
              handler = 275;
              r2 = r4;
              r1[4] = r4;
              r13 = r1[1];
              if (r12 === r13) { block = 187; continue; }
              if (r5 === r13) { block = 161; continue; }
              if (r3 === r5) { block = 152; continue; }
              if (r3 === r4) { block = 116; continue; }
              r1[3] = r12;
              r13 = r1[0];
              r13 = r13[9];
              r13 = Reflect.apply(r13, r9, [r8]);
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r13 = {value: void 0, done: true};
              return r13;
            case 116:
              handler = 275;
              r1[3] = r12;
              r13 = r1[0];
              r13 = r13[9];
              r13 = Reflect.apply(r13, r9, [r8]);
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 152:
              handler = 275;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 161:
              handler = 275;
              r14 = r1[0];
              r13 = r1[2];
              r6 = r13;
              r1[3] = r12;
              r14 = r14[9];
              r14 = Reflect.apply(r14, r9, [r8]);
              throw r13;
            case 187:
              handler = 275;
              if (r3 === r5) { block = 266; continue; }
              if (r3 === r4) { block = 247; continue; }
              r1[0] = r11;
              r13 = r11[9];
              r13 = Reflect.apply(r13, r9, [r10]);
              r1[3] = r5;
              r13 = r11[22];
              r14 = Reflect.apply(r13, r9, []);
              r1[1] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 247:
              handler = 275;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 266:
              handler = 275;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 275:
              handler = -1;
              r13 = caught;
              r6 = r13;
              r1[2] = r13;
              r13 = r1[3];
              if (r12 === r13) { block = 301; continue; }
              r1[1] = r5;
              block = 53; continue;
            case 301:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 310:
              handler = -1;
              if (r3 === r5) { block = 342; continue; }
              if (r3 === r4) { block = 330; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 330:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 342:
              handler = -1;
              throw r0;
            case 344:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r15 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r15);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32653 · ?anon_0_
  function make32653(env) {
    return H.capture(function fn32653() {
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
              if (r0 === r4) { block = 418; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r13 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = true;
              r10 = void 0;
              r9 = env.p;
              r8 = false;
              if (r13 === r7) { block = 384; continue; }
            case 53:
              handler = 349;
              r2 = r4;
              r1[4] = r4;
              r13 = r1[1];
              if (r12 === r13) { block = 220; continue; }
              if (r5 === r13) { block = 184; continue; }
              if (r3 === r5) { block = 175; continue; }
              if (r3 === r4) { block = 129; continue; }
              r1[3] = r12;
              r13 = r1[0];
              r14 = r13[13];
              r14.current = r8;
              r13 = r13[12];
              r13 = Reflect.apply(r13, r10, [r8]);
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r13 = {value: void 0, done: true};
              return r13;
            case 129:
              handler = 349;
              r1[3] = r12;
              r13 = r1[0];
              r14 = r13[13];
              r14.current = r8;
              r13 = r13[12];
              r13 = Reflect.apply(r13, r10, [r8]);
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 175:
              handler = 349;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 184:
              handler = 349;
              r14 = r1[0];
              r13 = r1[2];
              r6 = r13;
              r1[3] = r12;
              r15 = r14[13];
              r15.current = r8;
              r14 = r14[12];
              r14 = Reflect.apply(r14, r10, [r8]);
              throw r13;
            case 220:
              handler = 349;
              if (r3 === r5) { block = 340; continue; }
              if (r3 === r4) { block = 321; continue; }
              r1[0] = r9;
              r13 = r9[13];
              r13 = r13.current;
              if (r13) { block = 302; continue; }
              r13 = r9[13];
              r13.current = r11;
              r13 = r9[12];
              r13 = Reflect.apply(r13, r10, [r11]);
              r1[3] = r5;
              r13 = r9[23];
              r14 = Reflect.apply(r13, r10, []);
              r1[1] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 302:
              handler = 349;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r13 = {value: void 0, done: true};
              return r13;
            case 321:
              handler = 349;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 340:
              handler = 349;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 349:
              handler = -1;
              r13 = caught;
              r6 = r13;
              r1[2] = r13;
              r13 = r1[3];
              if (r12 === r13) { block = 375; continue; }
              r1[1] = r5;
              block = 53; continue;
            case 375:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 384:
              handler = -1;
              if (r3 === r5) { block = 416; continue; }
              if (r3 === r4) { block = 404; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 404:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 416:
              handler = -1;
              throw r0;
            case 418:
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

  // F32654 · ?anon_0_
  function make32654(env) {
    return H.capture(function fn32654() {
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
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 561; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r15 = r2;
              r7 = 3;
              r5 = 1;
              r14 = 0;
              r13 = void 0;
              r12 = null;
              r11 = env.p;
              r10 = globalThis;
              r9 = "http-404";
              r8 = "http-401";
              if (r15 === r7) { block = 527; continue; }
            case 65:
              handler = 492;
              r2 = r4;
              r1[6] = r4;
              r15 = r1[5];
              if (r14 === r15) { block = 326; continue; }
              if (r5 === r15) { block = 158; continue; }
              if (r3 === r5) { block = 149; continue; }
              if (r3 === r4) { block = 126; continue; }
              r16 = r1[0];
              r15 = r1[2];
              r16 = Reflect.apply(r16, r13, [r0]);
              r15 = r15[21];
              r15 = Reflect.apply(r15, r13, [r12]);
              r1[3] = r14;
              block = 307; continue;
            case 126:
              handler = 492;
              r1[3] = r14;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 149:
              handler = 492;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 158:
              handler = 492;
              r15 = r1[1];
              r16 = r1[4];
              r6 = r16;
              r1[3] = r14;
              r15[1] = r16;
              r15 = r15[1];
              r16 = r15 == r12;
              r17 = void 0;
              if (r16) { block = 195; continue; }
              r17 = r15.code;
            case 195:
              handler = 492;
              r15 = r1[1];
              r16 = r1[2];
              r15[0] = r17;
              r18 = r16[20];
              r17 = {root: "", packages: null};
              r19 = [];
              r17.packages = r19;
              r17 = Reflect.apply(r18, r13, [r17]);
              r16 = r16[21];
              r17 = r15[0];
              r15 = null;
              if (r17 === r8) { block = 302; continue; }
              r17 = r1[1];
              r18 = r17[0];
              r15 = null;
              if (r18 === r9) { block = 302; continue; }
              r18 = H.globalValue("String");
              r19 = r17[1];
              r20 = r19 == r12;
              r17 = void 0;
              if (r20) { block = 286; continue; }
              r17 = r19.message;
            case 286:
              handler = 492;
              if (r17) { block = 297; continue; }
              r19 = r1[1];
              r17 = r19[1];
            case 297:
              handler = 492;
              r15 = Reflect.apply(r18, r13, [r17]);
            case 302:
              handler = 492;
              r15 = Reflect.apply(r16, r13, [r15]);
            case 307:
              handler = 492;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 326:
              handler = 492;
              if (r3 === r5) { block = 483; continue; }
              if (r3 === r4) { block = 464; continue; }
              r1[2] = r11;
              r15 = H.scope(null);
              r1[1] = r15;
              r15[0] = r13;
              r16 = r11[0];
              if (r16) { block = 393; continue; }
              r15 = r11[20];
              r15 = Reflect.apply(r15, r13, [r12]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 393:
              handler = 492;
              r1[3] = r5;
              r15 = r11[20];
              r1[0] = r15;
              r15 = r11.p;
              r17 = r15[0];
              r15 = r15[1];
              r15 = r15[23];
              r15 = Reflect.apply(r17, r13, [r15]);
              r15 = r15.requestDevPackages;
              r16 = Reflect.apply(r15, r13, [r16]);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 464:
              handler = 492;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 483:
              handler = 492;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 492:
              handler = -1;
              r15 = caught;
              r6 = r15;
              r1[4] = r15;
              r15 = r1[3];
              if (r14 === r15) { block = 518; continue; }
              r1[5] = r5;
              block = 65; continue;
            case 518:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 527:
              handler = -1;
              if (r3 === r5) { block = 559; continue; }
              if (r3 === r4) { block = 547; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 547:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 559:
              handler = -1;
              throw r0;
            case 561:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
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

  // F32655
  function make32655(env) {
    return H.capture(function fn32655() {
      const value = env[23];
      value();
      return void 0;
    }, env);
  }

  // F32656
  function make32656(env) {
    return H.capture(function fn32656(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make36979(scope));
    }, env);
  }

  // F32657
  function make32657(env) {
    return H.capture(function fn32657(arg1, arg2) {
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

  // F32658 · attempt
  function make32658(env) {
    return H.capture(function attempt(arg1) {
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

  // F32659
  function make32659(env) {
    return H.capture(function fn32659(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[13] = 0;
      scope[14] = 0;
      scope[11] = 0;
      return H.generator(make36980(scope));
    }, env);
  }

  // F32660
  function make32660(env) {
    return H.capture(function fn32660(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make36981(scope));
    }, env);
  }

  // F32661
  function make32661(env) {
    return H.capture(function fn32661(arg1) {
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

  // F32662
  function make32662(env) {
    return H.capture(function fn32662(arg1) {
      const value = {id: null, label: null};
      value.id = arg1;
      const value2 = env[3];
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value3 = Reflect.apply(get_concat, "extensions.capability.", [arg1]);
      const value4 = value2(value3);
      value.label = value4;
      return value;
    }, env);
  }

  // F32663
  function make32663(env) {
    return H.capture(function fn32663() {
      const get_p = env.p;
      const value = get_p[28];
      const value2 = env[0];
      value(value2);
      return void 0;
    }, env);
  }

  // F32664
  function make32664(env) {
    return H.capture(function fn32664() {
      const get_p = env.p;
      const value = get_p[27];
      const value2 = env[0];
      value(value2);
      return void 0;
    }, env);
  }

  // F32665 · onPress
  function make32665(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      r6 = env;
      r8 = env.p;
      r4 = r8[18];
      r3 = r8[31];
      r5 = r6[0];
      r9 = r6[2];
      if (!(typeof r3 === "function")) {
        r19 = "Trying to call a non-function";
        r3 = H.invalid(r19);
      }
      r6 = [];
      r3 = r5.description;
      if (r3) {
        r7 = r6.push;
        r3 = r5.description;
        r3 = Reflect.apply(r7, r6, [r3]);
      }
      r11 = r5.summary;
      r1 = null;
      if (!(!(r11 == r1))) {
        r11 = r5.pkg;
      }
      if (!(!(r11 == r1))) {
        r11 = r5.installed;
      }
      r10 = r6.push;
      r7 = r8[3];
      r2 = r11 == r1;
      r0 = void 0;
      r3 = void 0;
      if (!(r2)) {
        r3 = r11.sourceUrl;
      }
      if (!(!(r3 == r1))) {
        r16 = r5.source;
        r2 = r11 == r1;
        r15 = void 0;
        if (!(r2)) {
          r15 = r11.sourcePackage;
        }
        if (!(!(r15 == r1))) {
          r15 = r5.slug;
        }
        r12 = globalThis;
        r12 = H.globalValue("HermesInternal");
        r14 = r12.concat;
        r13 = ": ";
        r12 = "";
        r3 = Reflect.apply(r14, r12, [r16, r13, r15]);
      }
      r12 = {source: null};
      r12.source = r3;
      r3 = "extensionConsent.source";
      r3 = Reflect.apply(r7, r0, [r3, r12]);
      r3 = Reflect.apply(r10, r6, [r3]);
      r10 = r6.push;
      r2 = r11 == r1;
      r3 = void 0;
      if (!(r2)) {
        r3 = r11.purpose;
      }
      if (!(!(r3 == r1))) {
        r11 = "extensionConsent.notProvided";
        r3 = Reflect.apply(r7, r0, [r11]);
      }
      r11 = {purpose: null};
      r11.purpose = r3;
      r3 = "extensionConsent.purpose";
      r3 = Reflect.apply(r7, r0, [r3, r11]);
      r3 = Reflect.apply(r10, r6, [r3]);
      r3 = r5.author;
      if (r3) {
        r10 = r6.push;
        r11 = {name: null};
        r3 = r5.author;
        r11.name = r3;
        r3 = "extensions.market.author";
        r3 = Reflect.apply(r7, r0, [r3, r11]);
        r3 = Reflect.apply(r10, r6, [r3]);
      }
      r3 = r5.releaseNotes;
      if (r3) {
        r10 = r6.push;
        r11 = {notes: null};
        r3 = r5.releaseNotes;
        r11.notes = r3;
        r3 = "extensions.market.releaseNotes";
        r3 = Reflect.apply(r7, r0, [r3, r11]);
        r3 = Reflect.apply(r10, r6, [r3]);
      }
      r3 = {name: null, meta: null, paragraphs: null, capabilities: null, warning: null};
      r10 = r5.name;
      r3.name = r10;
      r3.meta = r9;
      r3.paragraphs = r6;
      r9 = r5.installed;
      r6 = void 0;
      if (r9) {
        r10 = r8[30];
        r11 = r8[14];
        r9 = r5.slug;
        r9 = r11[r9];
        if (!(!(r9 == r1))) {
          r9 = r5.installed;
        }
        if (!(typeof r10 === "function")) {
          r19 = "Trying to call a non-function";
          r10 = H.invalid(r19);
        }
        r10 = r9.capabilities;
        r9 = r10.map;
        r8 = make32662(r8);
        r6 = Reflect.apply(r9, r10, [r8]);
      }
      r3.capabilities = r6;
      r6 = r5.incompatible;
      r5 = void 0;
      if (r6) {
        r6 = "extensions.market.incompatible";
        r5 = Reflect.apply(r7, r0, [r6]);
      }
      r3.warning = r5;
      r3 = Reflect.apply(r4, r0, [r3]);
      return r0;
    }, env);
  }

  // F32666 · style
  function make32666(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4;
      r2 = arg1;
      r3 = r2.pressed;
      r2 = env;
      r2 = r2[12];
      r4 = r2.viewButton;
      r2 = [];
      r2[0] = r4;
      r0 = 1;
      if (r3) {
        r0 = 0.6;
      }
      r3 = {opacity: null};
      r3.opacity = r0;
      r2[1] = r3;
      return r2;
    }, env);
  }

  // F32667 · onPress
  function make32667(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env.p.p;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[28];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r3 = r2.openAddress;
      r2 = env;
      r4 = r2[0];
      r2 = r4.summary;
      r1 = null;
      if (!(!(r2 == r1))) {
        r2 = r4.pkg;
      }
      if (!(!(r2 == r1))) {
        r2 = r4.installed;
      }
      r2 = r2.publicUrl;
      r2 = Reflect.apply(r3, r0, [r2]);
      return r0;
    }, env);
  }

  // F32668 · style
  function make32668(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r2 = arg1;
      r4 = r2.pressed;
      r2 = env.p;
      r2 = r2[12];
      r3 = r2.button;
      r2 = [];
      r2[0] = r3;
      r3 = {borderColor: null, opacity: null};
      r5 = env;
      r5 = r5[5];
      r5 = r5.border;
      r3.borderColor = r5;
      r0 = 1;
      if (r4) {
        r0 = 0.7;
      }
      r3.opacity = r0;
      r2[1] = r3;
      return r2;
    }, env);
  }

  // F32669 · style
  function make32669(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7;
      r4 = arg1;
      r6 = r4.pressed;
      r4 = env.p.p;
      r4 = r4[12];
      r5 = r4.button;
      r4 = [];
      r4[0] = r5;
      r5 = {borderColor: null, opacity: null};
      r7 = env.p;
      r7 = r7[5];
      r7 = r7.border;
      r5.borderColor = r7;
      r7 = env;
      r3 = r7[1];
      r1 = 0.6;
      if (!(r3)) {
        r0 = 1;
        if (r6) {
          r0 = 0.7;
        }
        r1 = r0;
      }
      r5.opacity = r1;
      r4[1] = r5;
      return r4;
    }, env);
  }

  // F32670 · onPress
  function make32670(env) {
    return H.capture(function onPress() {
      const value = env.p.p;
      const value2 = value[0];
      const value3 = value[1];
      const value4 = value3[28];
      const value5 = value2(value4);
      const get_openAddress = value5.openAddress;
      const value6 = env[0];
      const get_publicUrl = value6.publicUrl;
      get_openAddress(get_publicUrl);
      return void 0;
    }, env);
  }

  // F32671 · style
  function make32671(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r2 = arg1;
      r4 = r2.pressed;
      r2 = env.p;
      r2 = r2[12];
      r3 = r2.button;
      r2 = [];
      r2[0] = r3;
      r3 = {borderColor: null, opacity: null};
      r5 = env;
      r5 = r5[5];
      r5 = r5.border;
      r3.borderColor = r5;
      r0 = 1;
      if (r4) {
        r0 = 0.7;
      }
      r3.opacity = r0;
      r2[1] = r3;
      return r2;
    }, env);
  }

  // F32672
  function make32672(env) {
    return H.capture(function fn32672(arg1) {
      const get_slug = arg1.slug;
      const value = env[0];
      const get_slug2 = value.slug;
      return get_slug === get_slug2;
    }, env);
  }

  // F32673 · onPress
  function make32673(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[26];
      const value2 = env[0];
      const get_slug = value2.slug;
      const get_name = value2.name;
      value(get_slug, get_name);
      return void 0;
    }, env);
  }

  // F32674 · style
  function make32674(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r2 = arg1;
      r4 = r2.pressed;
      r2 = env.p;
      r2 = r2[12];
      r3 = r2.button;
      r2 = [];
      r2[0] = r3;
      r3 = {borderColor: null, opacity: null};
      r5 = env;
      r5 = r5[5];
      r5 = r5.border;
      r3.borderColor = r5;
      r0 = 1;
      if (r4) {
        r0 = 0.7;
      }
      r3.opacity = r0;
      r2[1] = r3;
      return r2;
    }, env);
  }

  // F36973
  function make36973(env) {
    return H.capture(function fn36973() {
      return [];
    }, env);
  }

  // F36974
  function make36974(env) {
    return H.capture(function fn36974() {
      return [];
    }, env);
  }

  // F36975
  function make36975(env) {
    return H.capture(function fn36975(arg1) {
      var r0, r1, r2, r3, r4;
      r2 = arg1;
      r1 = {name: null, owner: null, repo: null, category: "tools", title: null, description: null, npm: null, version: null, installSpec: null};
      r3 = r2.slug;
      r1.name = r3;
      r3 = r2.author;
      r0 = null;
      if (!(!(r3 == r0))) {
        r3 = "";
      }
      r1.owner = r3;
      r3 = r2.sourceUrl;
      if (!(!(r3 == r0))) {
        r3 = "";
      }
      r1.repo = r3;
      r3 = {en: null};
      r4 = r2.name;
      r3.en = r4;
      r1.title = r3;
      r4 = r2.description;
      if (!(!(r4 == r0))) {
        r4 = "";
      }
      r3 = {en: null};
      r3.en = r4;
      r1.description = r3;
      r3 = r2.slug;
      r1.npm = r3;
      r3 = r2.versionName;
      r1.version = r3;
      r2 = r2.slug;
      r1.installSpec = r2;
      return r1;
    }, env);
  }

  // F36976
  function make36976(env) {
    return H.capture(function fn36976(arg1) {
      const get_filter = arg1.filter;
      const value = make38416(void 0);
      const value2 = Reflect.apply(get_filter, arg1, [value]);
      const get_map = value2.map;
      const value3 = make38417(void 0);
      return Reflect.apply(get_map, value2, [value3]);
    }, env);
  }

  // F36977
  function make36977(env) {
    return H.capture(function fn36977() {
      return [];
    }, env);
  }

  // F36978
  function make36978(env) {
    return H.capture(function fn36978(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r2 = H.scope(null);
      r1 = arg1;
      r2[0] = r1;
      r0 = {};
      r7 = r0;
      r6 = r1;
      r1 = H.spread(r7, r6);
      r5 = r3[5];
      r4 = r5.some;
      r1 = make38418(r2);
      r1 = Reflect.apply(r4, r5, [r1]);
      if (!(r1)) {
        r4 = globalThis;
        r5 = H.globalValue("Object");
        r4 = r5.keys;
        r3 = r3[2];
        r4 = Reflect.apply(r4, r5, [r3]);
        r3 = r4.some;
        r2 = make38419(r2);
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      H.own(r0, "installed", r1);
      return r0;
    }, env);
  }

  // F36979 · ?anon_0_
  function make36979(env) {
    return H.capture(function fn36979(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 589; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 552; continue; }
              handler = 541;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 351; continue; }
              r5 = 1;
              if (r5 === r7) { block = 209; continue; }
              if (r4 === r7) { block = 128; continue; }
              if (r3 === r5) { block = 119; continue; }
              if (r3 === r4) { block = 100; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 100:
              handler = 541;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 119:
              handler = 541;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 128:
              handler = 541;
              if (r3 === r5) { block = 200; continue; }
              if (r3 === r4) { block = 181; continue; }
              r7 = r1[3];
              r7 = r7.p;
              r8 = r7[23];
              r7 = void 0;
              r8 = Reflect.apply(r8, r7, []);
              r1[4] = r6;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 181:
              handler = 541;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 200:
              handler = 541;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 209:
              handler = 541;
              if (r3 === r5) { block = 342; continue; }
              if (r3 === r4) { block = 323; continue; }
              r7 = r1[2];
              r7[1] = r0;
              r8 = r7[1];
              if (r8) { block = 254; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r8 = {value: void 0, done: true};
              return r8;
            case 254:
              handler = 541;
              r8 = r1[3];
              r8 = r8.p.p;
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[18];
              r9 = void 0;
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.uninstallExtension;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 323:
              handler = 541;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 342:
              handler = 541;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 351:
              handler = 541;
              r5 = 1;
              if (r3 === r5) { block = 532; continue; }
              if (r3 === r4) { block = 513; continue; }
              r7 = env.p;
              r1[3] = r7;
              r8 = H.scope(null);
              r1[2] = r8;
              r9 = r1[0];
              r8[0] = r9;
              r10 = r1[1];
              r12 = void 0;
              r8[1] = r12;
              r11 = r7.p;
              r9 = r11[6];
              r8 = r9.confirm;
              r7 = {title: null, message: null, confirmText: null, destructive: true};
              r11 = r11[3];
              r13 = {name: null};
              r13.name = r10;
              r10 = "extensions.dev.deleteTitle";
              r10 = Reflect.apply(r11, r12, [r10, r13]);
              r7.title = r10;
              r10 = "extensions.dev.deleteMessage";
              r10 = Reflect.apply(r11, r12, [r10]);
              r7.message = r10;
              r10 = "extensions.dev.delete";
              r10 = Reflect.apply(r11, r12, [r10]);
              r7.confirmText = r10;
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 513:
              handler = 541;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 532:
              handler = 541;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 541:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 552:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 587; continue; }
              if (r3 === r4) { block = 575; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 575:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 587:
              handler = -1;
              throw r0;
            case 589:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r15 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r15);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36980 · ?anon_0_
  function make36980(env) {
    return H.capture(function fn36980(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[14];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 2278; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r33 = r2;
              r7 = 3;
              r5 = 1;
              r32 = 0;
              r31 = "extensionConsent.installBody";
              r30 = void 0;
              r29 = "extensions.market.install";
              r28 = 4;
              r27 = "extensionConsent.notProvided";
              r26 = null;
              r25 = globalThis;
              r24 = ": ";
              r23 = "";
              r22 = "extensionConsent.installTitle";
              r21 = env.p;
              r20 = "local";
              r19 = "extensions.market.installFailed";
              r18 = "extensions.market.retry";
              r17 = 15000;
              r16 = 5;
              r15 = 9;
              r14 = 6;
              r13 = "plugin";
              r12 = "store";
              r11 = 7;
              r10 = "extensions.market.manifestFailed";
              r9 = "extensions.market.noFiles";
              r8 = 8;
              if (r33 === r7) { block = 2244; continue; }
            case 131:
              handler = 2196;
              r2 = r4;
              r1[14] = r4;
              r33 = r1[13];
              if (r32 === r33) { block = 1665; continue; }
              if (r5 === r33) { block = 1626; continue; }
              if (r4 === r33) { block = 1467; continue; }
              if (r7 === r33) { block = 1352; continue; }
              if (r28 === r33) { block = 882; continue; }
              if (r16 === r33) { block = 654; continue; }
              if (r14 === r33) { block = 579; continue; }
              if (r11 === r33) { block = 340; continue; }
              if (r8 === r33) { block = 271; continue; }
              if (r3 === r5) { block = 262; continue; }
              if (!(r3 === r4)) { block = 1037; continue; }
              r1[11] = r32;
              r33 = r1[9];
              r34 = r1[10];
              r34 = r34.p;
              r34 = r34[11];
              r33 = make38423(r33);
              r33 = Reflect.apply(r34, r30, [r33]);
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r33 = {value: null, done: true};
              r33.value = r0;
              return r33;
            case 262:
              handler = 2196;
              r2 = r7;
              r1[14] = r7;
              throw r0;
            case 271:
              handler = 2196;
              if (r3 === r5) { block = 331; continue; }
              if (!(r3 === r4)) { block = 1037; continue; }
              r1[11] = r32;
              r33 = r1[9];
              r34 = r1[10];
              r34 = r34.p;
              r34 = r34[11];
              r33 = make38423(r33);
              r33 = Reflect.apply(r34, r30, [r33]);
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r33 = {value: null, done: true};
              r33.value = r0;
              return r33;
            case 331:
              handler = 2196;
              r2 = r7;
              r1[14] = r7;
              throw r0;
            case 340:
              handler = 2196;
              if (r3 === r5) { block = 570; continue; }
              if (r3 === r4) { block = 521; continue; }
              r34 = r1[8];
              r33 = r1[9];
              r34 = Reflect.apply(r34, r30, [r0]);
              r33[7] = r34;
              r33 = r33[7];
              r33 = r33.length;
              if (r33 === r32) { block = 481; continue; }
              r38 = r1[9];
              r33 = r1[10];
              r33 = r33.p.p;
              r34 = r33[0];
              r33 = r33[1];
              r33 = r33[18];
              r33 = Reflect.apply(r34, r30, [r33]);
              r37 = r33.installExtension;
              r47 = r38[5];
              r46 = r38[7];
              r45 = r38[1];
              r33 = {approved: null};
              r38 = r38[3];
              r33.approved = r38;
              r48 = void 0;
              r44 = r33;
              r34 = Reflect.apply(r37, r48, [r47, r46, r45, r44]);
              r1[13] = r8;
              r2 = r5;
              r1[14] = r5;
              handler = -1;
              r33 = {value: null, done: false};
              r33.value = r34;
              return r33;
            case 481:
              handler = 2196;
              r33 = r1[10];
              r35 = H.globalValue("Error");
              r33 = r33.p;
              r33 = r33[3];
              r47 = Reflect.apply(r33, r30, [r9]);
              r34 = void 0;
              r48 = r34;
              r33 = Reflect.construct(r35, [r47]);
              r33 = H.isObject(r33) ? r33 : r34;
              throw r33;
            case 521:
              handler = 2196;
              r1[11] = r32;
              r33 = r1[9];
              r34 = r1[10];
              r34 = r34.p;
              r34 = r34[11];
              r33 = make38423(r33);
              r33 = Reflect.apply(r34, r30, [r33]);
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r33 = {value: null, done: true};
              r33.value = r0;
              return r33;
            case 570:
              handler = 2196;
              r2 = r7;
              r1[14] = r7;
              throw r0;
            case 579:
              handler = 2196;
              if (r3 === r5) { block = 645; continue; }
              if (r3 === r4) { block = 596; continue; }
              r1[11] = r5;
              block = 1360; continue;
            case 596:
              handler = 2196;
              r1[11] = r32;
              r33 = r1[9];
              r34 = r1[10];
              r34 = r34.p;
              r34 = r34[11];
              r33 = make38423(r33);
              r33 = Reflect.apply(r34, r30, [r33]);
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r33 = {value: null, done: true};
              r33.value = r0;
              return r33;
            case 645:
              handler = 2196;
              r2 = r7;
              r1[14] = r7;
              throw r0;
            case 654:
              handler = 2196;
              if (r3 === r5) { block = 873; continue; }
              if (r3 === r4) { block = 824; continue; }
              r33 = r1[9];
              r33[6] = r0;
              r33 = r33[6];
              r35 = r33.ok;
              r33 = r1[9];
              r34 = r1[10];
              if (r35) { block = 752; continue; }
              r37 = H.globalValue("Error");
              r35 = r34.p;
              r36 = r35[3];
              r35 = {status: null};
              r38 = r33[6];
              r38 = r38.status;
              r35.status = r38;
              r47 = Reflect.apply(r36, r30, [r10, r35]);
              r36 = void 0;
              r48 = r36;
              r35 = Reflect.construct(r37, [r47]);
              r35 = H.isObject(r35) ? r35 : r36;
              throw r35;
            case 752:
              handler = 2196;
              r34 = r34.p.p;
              r35 = r34[0];
              r34 = r34[1];
              r34 = r34[16];
              r34 = Reflect.apply(r35, r30, [r34]);
              r34 = r34.parseExtensionFiles;
              r1[8] = r34;
              r34 = r33[6];
              r33 = r34.json;
              r34 = Reflect.apply(r33, r34, []);
              r1[13] = r11;
              r2 = r5;
              r1[14] = r5;
              handler = -1;
              r33 = {value: null, done: false};
              r33.value = r34;
              return r33;
            case 824:
              handler = 2196;
              r1[11] = r32;
              r33 = r1[9];
              r34 = r1[10];
              r34 = r34.p;
              r34 = r34[11];
              r33 = make38423(r33);
              r33 = Reflect.apply(r34, r30, [r33]);
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r33 = {value: null, done: true};
              r33.value = r0;
              return r33;
            case 873:
              handler = 2196;
              r2 = r7;
              r1[14] = r7;
              throw r0;
            case 882:
              handler = 2196;
              if (r3 === r5) { block = 1343; continue; }
              if (r3 === r4) { block = 1294; continue; }
              r33 = r1[9];
              r33[4] = r0;
              r34 = r33[4];
              if (r34) { block = 956; continue; }
              r1[11] = r32;
              r34 = r1[10];
              r34 = r34.p;
              r35 = r34[11];
              r34 = make38423(r33);
              r34 = Reflect.apply(r35, r30, [r34]);
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r34 = {value: void 0, done: true};
              return r34;
            case 956:
              handler = 2196;
              r33 = r33[0];
              r33 = r33.source;
              if (!(r33 === r12)) { block = 988; continue; }
              r33 = r1[9];
              r33 = r33[0];
              r33 = r33.summary;
              if (r33) { block = 1182; continue; }
            case 988:
              handler = 2196;
              r33 = r1[9];
              r33 = r33[0];
              r33 = r33.source;
              if (!(r33 === r13)) { block = 1037; continue; }
              r33 = r1[9];
              r33 = r33[0];
              r33 = r33.pkg;
              if (!r33) { block = 1037; continue; }
              r34 = r1[10];
              r33 = r34.p;
              r38 = r33[0];
              if (r38) { block = 1080; continue; }
            case 1037:
              handler = 2196;
              r33 = r1[10];
              r33 = r33.p;
              r33 = r33[23];
              r35 = Reflect.apply(r33, r30, []);
              r1[13] = r14;
              r2 = r5;
              r1[14] = r5;
              handler = -1;
              r33 = {value: null, done: false};
              r33.value = r35;
              return r33;
            case 1080:
              handler = 2196;
              r33 = r1[9];
              r34 = r34.p.p;
              r35 = r34[0];
              r34 = r34[1];
              r34 = r34[17];
              r34 = Reflect.apply(r35, r30, [r34]);
              r37 = r34.installPluginPackage;
              r34 = r33[0];
              r46 = r34.pkg;
              r35 = {approved: null};
              r34 = r33[3];
              r35.approved = r34;
              r44 = r33[1];
              r43 = r33[2];
              r48 = void 0;
              r47 = r38;
              r45 = r35;
              r34 = Reflect.apply(r37, r48, [r47, r46, r45, r44, r43]);
              r1[13] = r15;
              r2 = r5;
              r1[14] = r5;
              handler = -1;
              r33 = {value: null, done: false};
              r33.value = r34;
              return r33;
            case 1182:
              handler = 2196;
              r33 = r1[9];
              r34 = r1[10];
              r35 = r33[0];
              r35 = r35.summary;
              r33[5] = r35;
              r34 = r34.p.p;
              r35 = r34[0];
              r34 = r34[1];
              r34 = r34[25];
              r34 = Reflect.apply(r35, r30, [r34]);
              r35 = r34.requestWithTimeout;
              r33 = r33[5];
              r34 = r33.manifestUrl;
              r33 = {headers: null};
              r36 = {accept: "application/json"};
              r33.headers = r36;
              r34 = Reflect.apply(r35, r30, [r34, r33, r17]);
              r1[13] = r16;
              r2 = r5;
              r1[14] = r5;
              handler = -1;
              r33 = {value: null, done: false};
              r33.value = r34;
              return r33;
            case 1294:
              handler = 2196;
              r1[11] = r32;
              r33 = r1[9];
              r34 = r1[10];
              r34 = r34.p;
              r34 = r34[11];
              r33 = make38423(r33);
              r33 = Reflect.apply(r34, r30, [r33]);
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r33 = {value: null, done: true};
              r33.value = r0;
              return r33;
            case 1343:
              handler = 2196;
              r2 = r7;
              r1[14] = r7;
              throw r0;
            case 1352:
              handler = 2196;
              if (r3 === r5) { block = 1458; continue; }
              if (r3 === r4) { block = 1409; continue; }
            case 1360:
              handler = 2196;
              r1[11] = r32;
              r33 = r1[9];
              r34 = r1[10];
              r34 = r34.p;
              r34 = r34[11];
              r33 = make38423(r33);
              r33 = Reflect.apply(r34, r30, [r33]);
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r33 = {value: void 0, done: true};
              return r33;
            case 1409:
              handler = 2196;
              r1[11] = r32;
              r33 = r1[9];
              r34 = r1[10];
              r34 = r34.p;
              r34 = r34[11];
              r33 = make38423(r33);
              r33 = Reflect.apply(r34, r30, [r33]);
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r33 = {value: null, done: true};
              r33.value = r0;
              return r33;
            case 1458:
              handler = 2196;
              r2 = r7;
              r1[14] = r7;
              throw r0;
            case 1467:
              handler = 2196;
              r36 = r1[9];
              r38 = r1[10];
              r33 = r1[12];
              r6 = r33;
              r1[11] = r5;
              r36[8] = r33;
              r37 = r38.p;
              r35 = r37[6];
              r34 = r35.notice;
              r33 = {title: null, message: null, actionText: null, onAction: null};
              r39 = r37[3];
              r39 = Reflect.apply(r39, r30, [r19]);
              r33.title = r39;
              r38 = r38.p.p;
              r39 = r38[0];
              r38 = r38[1];
              r38 = r38[26];
              r38 = Reflect.apply(r39, r30, [r38]);
              r40 = r38.errMsg;
              r39 = r36[8];
              r38 = r37[3];
              r38 = Reflect.apply(r40, r30, [r39, r38]);
              r33.message = r38;
              r37 = r37[3];
              r37 = Reflect.apply(r37, r30, [r18]);
              r33.actionText = r37;
              r36 = make38424(r36);
              r33.onAction = r36;
              r34 = Reflect.apply(r34, r35, [r33]);
              r1[13] = r7;
              r2 = r5;
              r1[14] = r5;
              handler = -1;
              r33 = {value: null, done: false};
              r33.value = r34;
              return r33;
            case 1626:
              handler = 2196;
              r34 = r1[9];
              r35 = r1[10];
              r33 = r1[12];
              r6 = r33;
              r1[11] = r32;
              r35 = r35.p;
              r35 = r35[11];
              r34 = make38423(r34);
              r34 = Reflect.apply(r35, r30, [r34]);
              throw r33;
            case 1665:
              handler = 2196;
              if (r3 === r5) { block = 2187; continue; }
              if (r3 === r4) { block = 2168; continue; }
              r1[10] = r21;
              r34 = H.scope(r21);
              r1[9] = r34;
              r39 = r1[0];
              r34[0] = r39;
              r34[1] = r30;
              r34[2] = r30;
              r34[3] = r30;
              r34[4] = r30;
              r34[5] = r30;
              r34[6] = r30;
              r34[7] = r30;
              r33 = r39.source;
              if (r33 === r20) { block = 2149; continue; }
              r36 = r21.p;
              r35 = r36[11];
              r33 = make38420(r34);
              r33 = Reflect.apply(r35, r30, [r33]);
              r33 = make38421(r34);
              r34[1] = r33;
              r33 = make38422(r34);
              r34[2] = r33;
              r1[11] = r4;
              r35 = r39.installed;
              r37 = r35 == r26;
              r33 = void 0;
              if (r37) { block = 1803; continue; }
              r33 = r35.capabilities;
            case 1803:
              handler = 2196;
              r1[1] = r33;
              if (!(r33 == r26)) { block = 1819; continue; }
              r33 = [];
              r1[1] = r33;
            case 1819:
              handler = 2196;
              r33 = r1[1];
              r34[3] = r33;
              r33 = r39.summary;
              r1[3] = r33;
              if (!(r33 == r26)) { block = 1850; continue; }
              r33 = r39.pkg;
              r1[3] = r33;
            case 1850:
              handler = 2196;
              r33 = r1[3];
              r1[2] = r33;
              if (!(r33 == r26)) { block = 1872; continue; }
              r33 = r39.installed;
              r1[2] = r33;
            case 1872:
              handler = 2196;
              r41 = r1[2];
              r35 = r36[6];
              r34 = r35.confirm;
              r33 = {title: null, message: null, confirmText: null};
              r38 = r36[3];
              r37 = {name: null};
              r40 = r39.name;
              r37.name = r40;
              r37 = Reflect.apply(r38, r30, [r22, r37]);
              r33.title = r37;
              r38 = r36[3];
              r40 = r41 == r26;
              r37 = void 0;
              if (r40) { block = 1944; continue; }
              r37 = r41.sourceUrl;
            case 1944:
              handler = 2196;
              r1[4] = r37;
              if (!(r37 == r26)) { block = 2015; continue; }
              r42 = r39.source;
              r40 = r41 == r26;
              r37 = void 0;
              if (r40) { block = 1972; continue; }
              r37 = r41.sourcePackage;
            case 1972:
              handler = 2196;
              r1[5] = r37;
              if (!(r37 == r26)) { block = 1989; continue; }
              r37 = r39.slug;
              r1[5] = r37;
            case 1989:
              handler = 2196;
              r40 = r1[5];
              r37 = H.globalValue("HermesInternal");
              r37 = r37.concat;
              r37 = Reflect.apply(r37, r23, [r42, r24, r40]);
              r1[4] = r37;
            case 2015:
              handler = 2196;
              r37 = {source: null, purpose: null};
              r40 = r1[4];
              r37.source = r40;
              r42 = r41 == r26;
              r40 = void 0;
              if (r42) { block = 2044; continue; }
              r40 = r41.purpose;
            case 2044:
              handler = 2196;
              r1[7] = r40;
              if (!(r40 == r26)) { block = 2061; continue; }
              r39 = r39.description;
              r1[7] = r39;
            case 2061:
              handler = 2196;
              r39 = r1[7];
              r1[6] = r39;
              if (!(r39 == r26)) { block = 2086; continue; }
              r39 = r36[3];
              r39 = Reflect.apply(r39, r30, [r27]);
              r1[6] = r39;
            case 2086:
              handler = 2196;
              r39 = r1[6];
              r37.purpose = r39;
              r37 = Reflect.apply(r38, r30, [r31, r37]);
              r33.message = r37;
              r36 = r36[3];
              r36 = Reflect.apply(r36, r30, [r29]);
              r33.confirmText = r36;
              r34 = Reflect.apply(r34, r35, [r33]);
              r1[13] = r28;
              r2 = r5;
              r1[14] = r5;
              handler = -1;
              r33 = {value: null, done: false};
              r33.value = r34;
              return r33;
            case 2149:
              handler = 2196;
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r33 = {value: void 0, done: true};
              return r33;
            case 2168:
              handler = 2196;
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r33 = {value: null, done: true};
              r33.value = r0;
              return r33;
            case 2187:
              handler = 2196;
              r2 = r7;
              r1[14] = r7;
              throw r0;
            case 2196:
              handler = -1;
              r33 = caught;
              r6 = r33;
              r1[12] = r33;
              r33 = r1[11];
              if (r32 === r33) { block = 2235; continue; }
              if (r5 === r33) { block = 2226; continue; }
              r1[13] = r4;
              block = 131; continue;
            case 2226:
              handler = -1;
              r1[13] = r5;
              block = 131; continue;
            case 2235:
              handler = -1;
              r2 = r7;
              r1[14] = r7;
              throw r6;
            case 2244:
              handler = -1;
              if (r3 === r5) { block = 2276; continue; }
              if (r3 === r4) { block = 2264; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 2264:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 2276:
              handler = -1;
              throw r0;
            case 2278:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[14] = r0;
              r47 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r47);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36981 · ?anon_0_
  function make36981(env) {
    return H.capture(function fn36981(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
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
              if (r0 === r4) { block = 595; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 558; continue; }
              handler = 547;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 356; continue; }
              r5 = 1;
              if (r5 === r7) { block = 209; continue; }
              if (r4 === r7) { block = 128; continue; }
              if (r3 === r5) { block = 119; continue; }
              if (r3 === r4) { block = 100; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 100:
              handler = 547;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 119:
              handler = 547;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 128:
              handler = 547;
              if (r3 === r5) { block = 200; continue; }
              if (r3 === r4) { block = 181; continue; }
              r7 = r1[2];
              r7 = r7.p;
              r8 = r7[23];
              r7 = void 0;
              r8 = Reflect.apply(r8, r7, []);
              r1[3] = r6;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 181:
              handler = 547;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 200:
              handler = 547;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 209:
              handler = 547;
              if (r3 === r5) { block = 347; continue; }
              if (r3 === r4) { block = 328; continue; }
              r7 = r1[1];
              r7[1] = r0;
              r8 = r7[1];
              if (r8) { block = 254; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r8 = {value: void 0, done: true};
              return r8;
            case 254:
              handler = 547;
              r8 = r1[2];
              r8 = r8.p.p;
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[18];
              r9 = void 0;
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.uninstallExtension;
              r7 = r7[0];
              r7 = r7.slug;
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 328:
              handler = 547;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 347:
              handler = 547;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 356:
              handler = 547;
              r5 = 1;
              if (r3 === r5) { block = 538; continue; }
              if (r3 === r4) { block = 519; continue; }
              r7 = env.p;
              r1[2] = r7;
              r8 = H.scope(null);
              r1[1] = r8;
              r10 = r1[0];
              r8[0] = r10;
              r12 = void 0;
              r8[1] = r12;
              r11 = r7.p;
              r9 = r11[6];
              r8 = r9.confirm;
              r7 = {title: null, message: null, confirmText: null, destructive: true};
              r11 = r11[3];
              r13 = {name: null};
              r10 = r10.name;
              r13.name = r10;
              r10 = "extensions.market.uninstallTitle";
              r10 = Reflect.apply(r11, r12, [r10, r13]);
              r7.title = r10;
              r10 = "extensions.market.uninstallMessage";
              r10 = Reflect.apply(r11, r12, [r10]);
              r7.message = r10;
              r10 = "extensions.market.uninstallConfirm";
              r10 = Reflect.apply(r11, r12, [r10]);
              r7.confirmText = r10;
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 519:
              handler = 547;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 538:
              handler = 547;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 547:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 558:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 593; continue; }
              if (r3 === r4) { block = 581; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 581:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 593:
              handler = -1;
              throw r0;
            case 595:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r15 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r15);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38416
  function make38416(env) {
    return H.capture(function fn38416(arg1) {
      return arg1.installed;
    }, env);
  }

  // F38417
  function make38417(env) {
    return H.capture(function fn38417(arg1) {
      return arg1.name;
    }, env);
  }

  // F38418
  function make38418(env) {
    return H.capture(function fn38418(arg1) {
      const get_toLowerCase = arg1.toLowerCase;
      const value = Reflect.apply(get_toLowerCase, arg1, []);
      const value2 = env[0];
      const get_packageName = value2.packageName;
      const get_toLowerCase2 = get_packageName.toLowerCase;
      const value3 = Reflect.apply(get_toLowerCase2, get_packageName, []);
      return value === value3;
    }, env);
  }

  // F38419
  function make38419(env) {
    return H.capture(function fn38419(arg1) {
      const get_toLowerCase = arg1.toLowerCase;
      const value = Reflect.apply(get_toLowerCase, arg1, []);
      const get_startsWith = value.startsWith;
      const value2 = env[0];
      const get_packageName = value2.packageName;
      const get_toLowerCase2 = get_packageName.toLowerCase;
      const value3 = Reflect.apply(get_toLowerCase2, get_packageName, []);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value4 = Reflect.apply(get_concat, "", [value3, "."]);
      return Reflect.apply(get_startsWith, value, [value4]);
    }, env);
  }

  // F38420
  function make38420(env) {
    return H.capture(function fn38420(arg1) {
      const value = {};
      H.spread(value, arg1);
      const value2 = env[0];
      const get_slug = value2.slug;
      const value3 = env.p.p;
      const value4 = value3[3];
      const value5 = value4("extensions.market.preparing");
      H.own(value, get_slug, value5, true);
      return value;
    }, env);
  }

  // F38421 · onProgress
  function make38421(env) {
    return H.capture(function onProgress(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = env.p.p;
      const value2 = value[11];
      const value3 = make38966(scope);
      value2(value3);
      return void 0;
    }, env);
  }

  // F38422 · onPhase
  function make38422(env) {
    return H.capture(function onPhase(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env.p.p;
      const value2 = value[11];
      const value3 = make38967(scope);
      value2(value3);
      return void 0;
    }, env);
  }

  // F38423
  function make38423(env) {
    return H.capture(function fn38423(arg1) {
      const value = {};
      H.spread(value, arg1);
      const value2 = env[0];
      const get_slug = value2.slug;
      delete value[get_slug];
      return value;
    }, env);
  }

  // F38424 · onAction
  function make38424(env) {
    return H.capture(function onAction() {
      const get_p = env.p;
      const value = get_p[1];
      const value2 = env[0];
      value(value2);
      return void 0;
    }, env);
  }

  // F38966
  function make38966(env) {
    return H.capture(function fn38966(arg1) {
      const value = {};
      H.spread(value, arg1);
      const get_p = env.p;
      const value2 = get_p[0];
      const get_slug = value2.slug;
      const value3 = env.p.p.p;
      const value4 = value3[3];
      const value5 = {done: null, total: null};
      const value6 = env[0];
      value5.done = value6;
      const value7 = env[1];
      value5.total = value7;
      const value8 = value4("extensions.market.progress", value5);
      H.own(value, get_slug, value8, true);
      return value;
    }, env);
  }

  // F38967
  function make38967(env) {
    return H.capture(function fn38967(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = {};
      r7 = arg1;
      r8 = r1;
      r2 = H.spread(r8, r7);
      r2 = env.p;
      r2 = r2[0];
      r3 = r2.slug;
      r2 = env.p.p.p;
      r4 = r2[3];
      r2 = env;
      r6 = r2[0];
      r2 = "extensions.market.verifying";
      r5 = "downloading";
      if (!(!(r6 === r5))) {
        r2 = "extensions.market.downloading";
      }
      r0 = void 0;
      r2 = Reflect.apply(r4, r0, [r2]);
      H.own(r1, r3, r2, true);
      return r1;
    }, env);
  }

  return make1883(void 0);
};
