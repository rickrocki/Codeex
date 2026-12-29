// Metro 2644 · WrittenBodyLine
module.exports = function(H) {
  // F2645
  function make2645(env) {
    return H.capture(function module2644(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_deliverableKindIcon = make17773(scope);
      scope[18] = fn_deliverableKindIcon;
      scope[19] = make17774(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      exports.deliverableKindIcon = fn_deliverableKindIcon;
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
      const value9 = dependencies[2];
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
      const value24 = dependencies[0];
      const imported16 = metroRequire(value24);
      const get_default8 = imported16.default;
      const value25 = dependencies[10];
      const imported17 = metroRequire(value25);
      const value26 = Reflect.apply(get_default8, imported16, [imported17]);
      scope[10] = value26;
      const value27 = dependencies[0];
      const imported18 = metroRequire(value27);
      const get_default9 = imported18.default;
      const value28 = dependencies[11];
      const imported19 = metroRequire(value28);
      const value29 = Reflect.apply(get_default9, imported18, [imported19]);
      scope[11] = value29;
      const value30 = dependencies[12];
      const imported20 = metroRequire(value30);
      scope[12] = imported20;
      scope[13] = 320;
      scope[14] = 4;
      scope[15] = 150;
      const global_Set = H.globalValue("Set");
      const value31 = ["md", "mdx", "markdown"];
      const value32 = Reflect.construct(global_Set, [value31]);
      const value33 = H.isObject(value32) ? value32 : void 0;
      scope[16] = value33;
      const global_Set2 = H.globalValue("Set");
      const value34 = ["js", "mjs", "cjs", "jsx", "ts", "tsx", "json", "jsonc", "py", "rb", "go", "rs", "java", "kt", "kts", "swift", "c", "h", "cc", "cpp", "cxx", "hpp", "cs", "php", "sh", "bash", "zsh", "sql", "css", "scss", "sass", "less", "vue", "svelte", "lua", "r", "pl", "dart", "yaml", "yml", "toml", "ini", "conf", "xml", "gradle", "dockerfile", "makefile", "proto", "graphql", "gql"];
      const value35 = Reflect.construct(global_Set2, [value34]);
      const value36 = H.isObject(value35) ? value35 : void 0;
      scope[17] = value36;
      const get_default10 = value7.default;
      const get_memo = get_default10.memo;
      const fn_TurnTailCards = make17775(scope);
      const value37 = Reflect.apply(get_memo, get_default10, [fn_TurnTailCards]);
      exports.default = value37;
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value38 = {root: null, card: null, row: null, pressed: null, disabled: null, leading: null, body: null, title: null, fileTitleRow: null, fileTitle: null, versionBadge: null, meta: null, openLink: null, openButton: null, openText: null, stack: null, planBody: null, planBodyContent: null, deliverableGroup: null, fileList: null, fileTileFull: null, fileRow: null, splitGroup: null, splitSegment: null, splitDivider: null, actionMenuItem: null, actionMenuText: null, shareTargetIcon: null, shareTargetRow: null, shareTargetMain: null, sharePinButton: null, progressRow: null, progressTrack: null, progressFill: null, progressText: null, filesToggle: null, filesToggleText: null, moreHint: null};
      const value39 = {marginBottom: 16, gap: 6};
      value38.root = value39;
      const value40 = {flexDirection: "row", alignItems: "center", gap: 10, minHeight: 44, paddingVertical: 8, paddingHorizontal: 10, borderRadius: 16, borderCurve: "continuous", borderWidth: null};
      const get_StyleSheet2 = imported5.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value40.borderWidth = get_hairlineWidth;
      value38.card = value40;
      const value41 = {flexDirection: "row", alignItems: "center", gap: 10, flex: 1, minWidth: 0};
      value38.row = value41;
      const value42 = {opacity: 0.75};
      value38.pressed = value42;
      const value43 = {opacity: 0.45};
      value38.disabled = value43;
      const value44 = {width: 40, height: 40, borderRadius: 10, borderWidth: null, alignItems: "center", justifyContent: "center"};
      const get_StyleSheet3 = imported5.StyleSheet;
      const get_hairlineWidth2 = get_StyleSheet3.hairlineWidth;
      value44.borderWidth = get_hairlineWidth2;
      value38.leading = value44;
      const value45 = {flex: 1, minWidth: 0};
      value38.body = value45;
      const value46 = {fontSize: 13, lineHeight: 20, fontWeight: "500"};
      value38.title = value46;
      const value47 = {flexDirection: "row", alignItems: "center", gap: 6};
      value38.fileTitleRow = value47;
      const value48 = {flex: 1, minWidth: 0};
      value38.fileTitle = value48;
      const value49 = {flexShrink: 0};
      value38.versionBadge = value49;
      const value50 = {fontSize: 10, lineHeight: 16};
      value38.meta = value50;
      const value51 = {fontSize: 12, lineHeight: 20, flexShrink: 0};
      value38.openLink = value51;
      const value52 = {borderWidth: null, borderRadius: 8, height: 28, paddingHorizontal: 8, alignItems: "center", justifyContent: "center", flexShrink: 0};
      const get_StyleSheet4 = imported5.StyleSheet;
      const get_hairlineWidth3 = get_StyleSheet4.hairlineWidth;
      value52.borderWidth = get_hairlineWidth3;
      value38.openButton = value52;
      const value53 = {fontSize: 12, lineHeight: 18};
      value38.openText = value53;
      const value54 = {gap: 6};
      value38.stack = value54;
      const value55 = {paddingHorizontal: 12, paddingVertical: 12};
      value38.planBody = value55;
      const value56 = {paddingBottom: 0};
      value38.planBodyContent = value56;
      const value57 = {gap: 10};
      value38.deliverableGroup = value57;
      const value58 = {flexDirection: "row", flexWrap: "wrap", gap: null};
      const value59 = dependencies[34];
      const imported21 = metroRequire(value59);
      const get_DELIVERABLE_TILE_GAP = imported21.DELIVERABLE_TILE_GAP;
      value58.gap = get_DELIVERABLE_TILE_GAP;
      value38.fileList = value58;
      const value60 = {width: "100%"};
      value38.fileTileFull = value60;
      const value61 = {flexDirection: "row", alignItems: "center", gap: 10, minHeight: 60, paddingVertical: 8, paddingHorizontal: 10, borderRadius: 16, borderCurve: "continuous", borderWidth: null};
      const get_StyleSheet5 = imported5.StyleSheet;
      const get_hairlineWidth4 = get_StyleSheet5.hairlineWidth;
      value61.borderWidth = get_hairlineWidth4;
      value38.fileRow = value61;
      const value62 = {flexDirection: "row", alignItems: "stretch", height: 28, borderRadius: 8, borderWidth: null, overflow: "hidden", flexShrink: 0};
      const get_StyleSheet6 = imported5.StyleSheet;
      const get_hairlineWidth5 = get_StyleSheet6.hairlineWidth;
      value62.borderWidth = get_hairlineWidth5;
      value38.splitGroup = value62;
      const value63 = {minWidth: 34, alignItems: "center", justifyContent: "center", paddingHorizontal: 8};
      value38.splitSegment = value63;
      const value64 = {width: null, alignSelf: "stretch"};
      const get_StyleSheet7 = imported5.StyleSheet;
      const get_hairlineWidth6 = get_StyleSheet7.hairlineWidth;
      value64.width = get_hairlineWidth6;
      value38.splitDivider = value64;
      const value65 = {flexDirection: "row", alignItems: "center", gap: 10};
      value38.actionMenuItem = value65;
      const value66 = {flex: 1, minWidth: 0};
      value38.actionMenuText = value66;
      const value67 = {width: 18, height: 18, borderRadius: 4};
      value38.shareTargetIcon = value67;
      const value68 = {flexDirection: "row", alignItems: "center"};
      value38.shareTargetRow = value68;
      const value69 = {flex: 1, flexDirection: "row", alignItems: "center", gap: 10, minWidth: 0};
      value38.shareTargetMain = value69;
      const value70 = {paddingLeft: 8, paddingRight: 12, paddingVertical: 13, alignItems: "center", justifyContent: "center"};
      value38.sharePinButton = value70;
      const value71 = {flexDirection: "row", alignItems: "center", gap: 6, height: 16};
      value38.progressRow = value71;
      const value72 = {flex: 1, height: 3, borderRadius: 2, overflow: "hidden"};
      value38.progressTrack = value72;
      const value73 = {height: 3, borderRadius: 2};
      value38.progressFill = value73;
      const value74 = {fontSize: 10, lineHeight: 16, flexShrink: 0};
      value38.progressText = value74;
      const value75 = {alignSelf: "center", flexDirection: "row", alignItems: "center", gap: 4, paddingVertical: 1, paddingHorizontal: 11, borderRadius: 6};
      value38.filesToggle = value75;
      const value76 = {fontSize: 12, lineHeight: 18};
      value38.filesToggleText = value76;
      const value77 = {alignSelf: "center", paddingVertical: 1};
      value38.moreHint = value77;
      const value78 = Reflect.apply(get_create, get_StyleSheet, [value38]);
      scope[20] = value78;
      return void 0;
    }, env);
  }

  // F17773 · deliverableKindIcon
  function make17773(env) {
    return H.capture(function deliverableKindIcon(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r4 = arg1;
            r6 = arg2;
            r5 = "text";
            if (r4 === r5) { block = 654; continue; }
            switch (r4) {
              case "video": block = 542; break;
              case "audio": block = 486; break;
              case "image": block = 430; break;
              case "svg": block = 374; break;
              case "docx": block = 318; break;
              case "xlsx": block = 262; break;
              case "pptx": block = 206; break;
              case "pdf": block = 150; break;
              case "archive": block = 94; break;
              case "web": block = 38; break;
              default: block = 598;
            }
            continue;
          case 38:
            r4 = r3[12];
            r7 = r4.jsx;
            r5 = r3[0];
            r4 = r3[1];
            r4 = r4[13];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
            r5 = r4.FileTypeIcon;
            r4 = {kind: "html", size: 20, color: null};
            r4.color = r6;
            r4 = Reflect.apply(r7, r1, [r5, r4]);
            return r4;
          case 94:
            r4 = r3[12];
            r7 = r4.jsx;
            r5 = r3[0];
            r4 = r3[1];
            r4 = r4[14];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
            r5 = r4.IconArchiveOutline16;
            r4 = {size: 18, color: null};
            r4.color = r6;
            r4 = Reflect.apply(r7, r1, [r5, r4]);
            return r4;
          case 150:
            r4 = r3[12];
            r7 = r4.jsx;
            r5 = r3[0];
            r4 = r3[1];
            r4 = r4[13];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
            r5 = r4.FileTypeIcon;
            r4 = {kind: "pdf", size: 20, color: null};
            r4.color = r6;
            r4 = Reflect.apply(r7, r1, [r5, r4]);
            return r4;
          case 206:
            r4 = r3[12];
            r7 = r4.jsx;
            r5 = r3[0];
            r4 = r3[1];
            r4 = r4[13];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
            r5 = r4.FileTypeIcon;
            r4 = {kind: "ppt", size: 20, color: null};
            r4.color = r6;
            r4 = Reflect.apply(r7, r1, [r5, r4]);
            return r4;
          case 262:
            r4 = r3[12];
            r7 = r4.jsx;
            r5 = r3[0];
            r4 = r3[1];
            r4 = r4[13];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
            r5 = r4.FileTypeIcon;
            r4 = {kind: "excel", size: 20, color: null};
            r4.color = r6;
            r4 = Reflect.apply(r7, r1, [r5, r4]);
            return r4;
          case 318:
            r4 = r3[12];
            r7 = r4.jsx;
            r5 = r3[0];
            r4 = r3[1];
            r4 = r4[13];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
            r5 = r4.FileTypeIcon;
            r4 = {kind: "word", size: 20, color: null};
            r4.color = r6;
            r4 = Reflect.apply(r7, r1, [r5, r4]);
            return r4;
          case 374:
            r4 = r3[12];
            r7 = r4.jsx;
            r5 = r3[0];
            r4 = r3[1];
            r4 = r4[13];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
            r5 = r4.FileTypeIcon;
            r4 = {kind: "image", size: 20, color: null};
            r4.color = r6;
            r4 = Reflect.apply(r7, r1, [r5, r4]);
            return r4;
          case 430:
            r4 = r3[12];
            r7 = r4.jsx;
            r5 = r3[0];
            r4 = r3[1];
            r4 = r4[13];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
            r5 = r4.FileTypeIcon;
            r4 = {kind: "image", size: 20, color: null};
            r4.color = r6;
            r4 = Reflect.apply(r7, r1, [r5, r4]);
            return r4;
          case 486:
            r4 = r3[12];
            r7 = r4.jsx;
            r5 = r3[0];
            r4 = r3[1];
            r4 = r4[14];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
            r5 = r4.IconAudioOutline16;
            r4 = {size: 18, color: null};
            r4.color = r6;
            r4 = Reflect.apply(r7, r1, [r5, r4]);
            return r4;
          case 542:
            r4 = r3[12];
            r7 = r4.jsx;
            r5 = r3[0];
            r4 = r3[1];
            r4 = r4[13];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
            r5 = r4.FileTypeIcon;
            r4 = {kind: "video", size: 20, color: null};
            r4.color = r6;
            r4 = Reflect.apply(r7, r1, [r5, r4]);
            return r4;
          case 598:
            r4 = r3[12];
            r7 = r4.jsx;
            r5 = r3[0];
            r4 = r3[1];
            r4 = r4[13];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
            r5 = r4.FileTypeIcon;
            r4 = {kind: "other", size: 20, color: null};
            r4.color = r6;
            r4 = Reflect.apply(r7, r1, [r5, r4]);
            return r4;
          case 654:
            r9 = arg3;
            r4 = "";
            r1 = void 0;
            r5 = r4;
            if (r9 === r1) { block = 725; continue; }
            r8 = r9.lastIndexOf;
            r7 = ".";
            r7 = Reflect.apply(r8, r9, [r7]);
            r0 = 0;
            r2 = r7 < r0;
            if (r2) { block = 722; continue; }
            r8 = r9.slice;
            r0 = 1;
            r7 = r7 + r0;
            r8 = Reflect.apply(r8, r9, [r7]);
            r7 = r8.toLowerCase;
            r4 = Reflect.apply(r7, r8, []);
          case 722:
            r5 = r4;
          case 725:
            r7 = r3[16];
            r4 = r7.has;
            r4 = Reflect.apply(r4, r7, [r5]);
            r7 = r5;
            if (r4) { block = 838; continue; }
            r5 = r3[17];
            r4 = r5.has;
            r4 = Reflect.apply(r4, r5, [r7]);
            r5 = r3[12];
            r7 = r5.jsx;
            r8 = r3[0];
            r5 = r3[1];
            r5 = r5[13];
            r5 = Reflect.apply(r8, r1, [r5]);
            r5 = r5.FileTypeIcon;
            if (r4) { block = 816; continue; }
            r4 = {kind: "other", size: 20, color: null};
            r4.color = r6;
            r4 = Reflect.apply(r7, r1, [r5, r4]);
            return r4;
          case 816:
            r4 = {kind: "code", size: 20, color: null};
            r4.color = r6;
            r4 = Reflect.apply(r7, r1, [r5, r4]);
            return r4;
          case 838:
            r4 = r3[12];
            r5 = r4.jsx;
            r4 = r3[0];
            r3 = r3[1];
            r3 = r3[13];
            r3 = Reflect.apply(r4, r1, [r3]);
            r4 = r3.FileTypeIcon;
            r3 = {kind: "markdown", size: 20, color: null};
            r3.color = r6;
            r3 = Reflect.apply(r5, r1, [r4, r3]);
            return r3;
        }
      }
    }, env);
  }

  // F17774 · WrittenBodyLine
  function make17774(env) {
    return H.capture(function WrittenBodyLine(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r6 = H.scope(env);
            r3 = arg1;
            r8 = r9[0];
            r2 = r9[1];
            r4 = r2[16];
            r1 = void 0;
            r4 = Reflect.apply(r8, r1, [r4]);
            r4 = r4.c;
            r0 = 11;
            r4 = Reflect.apply(r4, r1, [r0]);
            r11 = r3.sessionId;
            r6[0] = r11;
            r10 = r3.turn;
            r6[1] = r10;
            r3 = r2[17];
            r3 = Reflect.apply(r8, r1, [r3]);
            r3 = r3.useT;
            r3 = Reflect.apply(r3, r1, []);
            r5 = r2[18];
            r5 = Reflect.apply(r8, r1, [r5]);
            r5 = r5.useTheme;
            r5 = Reflect.apply(r5, r1, []);
            r5 = r5.colors;
            r7 = r4[0];
            if (!(r7 === r11)) { block = 122; continue; }
            r7 = r4[1];
            if (!(r7 === r10)) { block = 122; continue; }
            r7 = r4[2];
            block = 150; continue;
          case 122:
            r6 = make28211(r6);
            r0 = 0;
            r4[r0] = r11;
            r0 = 1;
            r4[r0] = r10;
            r0 = 2;
            r4[r0] = r6;
            r7 = r6;
          case 150:
            r6 = r9[3];
            r6 = r6.useSyncExternalStore;
            r2 = r2[15];
            r2 = Reflect.apply(r8, r1, [r2]);
            r2 = r2.subscribeWrittenBody;
            r7 = Reflect.apply(r6, r1, [r2, r7, r7]);
            r2 = "";
            if (r7 === r2) { block = 471; continue; }
            r6 = r4[3];
            r2 = r5.textMuted;
            if (!(r6 === r2)) { block = 212; continue; }
            r6 = r4[4];
            block = 271; continue;
          case 212:
            r2 = r9[20];
            r8 = r2.filesToggleText;
            r2 = [];
            r2[0] = r8;
            r8 = {color: null};
            r10 = r5.textMuted;
            r8.color = r10;
            r2[1] = r8;
            r5 = r5.textMuted;
            r0 = 3;
            r4[r0] = r5;
            r0 = 4;
            r4[r0] = r2;
            r6 = r2;
          case 271:
            r2 = r4[5];
            if (!(r2 === r7)) { block = 293; continue; }
            r2 = r4[6];
            if (!(r2 === r3)) { block = 293; continue; }
            r5 = r4[7];
            block = 337; continue;
          case 293:
            r8 = {name: null};
            r8.name = r7;
            r2 = "notes.write.card";
            r2 = Reflect.apply(r3, r1, [r2, r8]);
            r0 = 5;
            r4[r0] = r7;
            r0 = 6;
            r4[r0] = r3;
            r0 = 7;
            r4[r0] = r2;
            r5 = r2;
          case 337:
            r2 = r4[8];
            if (!(r2 === r6)) { block = 359; continue; }
            r2 = r4[9];
            if (!(r2 === r5)) { block = 359; continue; }
            r2 = r4[10];
            block = 469; continue;
          case 359:
            r10 = r9[12];
            r8 = r10.jsx;
            r3 = r9[4];
            r7 = r3.View;
            r3 = {style: null, children: null};
            r11 = r9[20];
            r11 = r11.moreHint;
            r3.style = r11;
            r11 = r10.jsx;
            r9 = r9[11];
            r10 = r9.default;
            r9 = {style: null, numberOfLines: 1, children: null};
            r9.style = r6;
            r9.children = r5;
            r9 = Reflect.apply(r11, r1, [r10, r9]);
            r3.children = r9;
            r3 = Reflect.apply(r8, r1, [r7, r3]);
            r0 = 8;
            r4[r0] = r6;
            r0 = 9;
            r4[r0] = r5;
            r0 = 10;
            r4[r0] = r3;
            r2 = r3;
          case 469:
            return r2;
          case 471:
            r1 = null;
            return r1;
        }
      }
    }, env);
  }

  // F17775 · TurnTailCards
  function make17775(env) {
    return H.capture(function TurnTailCards(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r14 = env;
            r19 = H.scope(env);
            r6 = arg1;
            r11 = r6.cards;
            r18 = r6.api;
            r19[0] = r18;
            r28 = r6.bookmarkSource;
            r19[1] = r28;
            r7 = r6.onOpenTask;
            r19[2] = r7;
            r9 = r6.onFetchFile;
            r19[3] = r9;
            r15 = r6.onFetchAsset;
            r19[4] = r15;
            r7 = void 0;
            r19[5] = r7;
            r6 = r6.onOpenPage;
            r19[6] = r6;
            r1 = void 0;
            r19[7] = r1;
            r19[8] = r1;
            r19[9] = r1;
            r19[10] = r1;
            r19[11] = r1;
            r19[12] = r1;
            r19[13] = r1;
            r19[14] = r1;
            r19[15] = r1;
            r19[16] = r1;
            r19[17] = r1;
            r19[18] = r1;
            r19[19] = r1;
            r19[20] = r1;
            r19[21] = r1;
            r19[22] = r1;
            r19[23] = r1;
            r19[24] = r1;
            r19[25] = r1;
            r19[26] = r1;
            r19[27] = r1;
            r19[28] = r1;
            r19[29] = r1;
            r19[30] = r1;
            r19[31] = r1;
            r19[32] = r1;
            r19[33] = r1;
            r19[34] = r1;
            r19[35] = r1;
            r19[36] = r1;
            r19[37] = r1;
            r19[38] = r1;
            r19[39] = r1;
            r19[40] = r1;
            r19[41] = r1;
            r19[42] = r1;
            r19[43] = r1;
            r19[44] = r1;
            r19[45] = r1;
            r19[46] = r1;
            r19[47] = r1;
            r19[48] = r1;
            r24 = r14[0];
            r21 = r14[1];
            r6 = r21[18];
            r6 = Reflect.apply(r24, r1, [r6]);
            r6 = r6.useTheme;
            r6 = Reflect.apply(r6, r1, []);
            r29 = r6.colors;
            r19[7] = r29;
            r6 = r21[17];
            r6 = Reflect.apply(r24, r1, [r6]);
            r6 = r6.useT;
            r26 = Reflect.apply(r6, r1, []);
            r19[8] = r26;
            r6 = r14[3];
            r7 = r6.useState;
            r5 = null;
            r8 = Reflect.apply(r7, r1, [r5]);
            r10 = r8;
            r7 = H.begin(r10);
            r8 = r10;
            step = H.next(r7); if (step) { r12 = step.value; } else { r7 = r12 = void 0; };
            r8 = r7;
            r4 = r8 === r1;
            r8 = void 0;
            if (r4) { block = 351; continue; }
            r8 = r12;
          case 351:
            r19[9] = r8;
            r8 = void 0;
            if (r4) { block = 385; continue; }
            step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
            r12 = r7;
            r2 = r12 === r1;
            r8 = void 0;
            r4 = r2;
            if (r2) { block = 385; continue; }
            r8 = r10;
            r4 = r2;
          case 385:
            r19[10] = r8;
            if (r4) { block = 395; continue; }
            H.close(r7, false);
          case 395:
            r7 = r6.useState;
            r4 = false;
            r8 = Reflect.apply(r7, r1, [r4]);
            r10 = r8;
            r7 = H.begin(r10);
            r8 = r10;
            step = H.next(r7); if (step) { r12 = step.value; } else { r7 = r12 = void 0; };
            r8 = r7;
            r2 = r8 === r1;
            r8 = void 0;
            if (r2) { block = 435; continue; }
            r8 = r12;
          case 435:
            r19[11] = r8;
            r8 = void 0;
            if (r2) { block = 469; continue; }
            step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
            r12 = r7;
            r3 = r12 === r1;
            r8 = void 0;
            r2 = r3;
            if (r3) { block = 469; continue; }
            r8 = r10;
            r2 = r3;
          case 469:
            r19[12] = r8;
            if (r2) { block = 479; continue; }
            H.close(r7, false);
          case 479:
            r7 = r21[19];
            r7 = Reflect.apply(r24, r1, [r7]);
            r7 = r7.useSettledMeasured;
            r0 = 0;
            r7 = Reflect.apply(r7, r1, [r0]);
            r19[13] = r7;
            r8 = r7.value;
            r19[14] = r8;
            r8 = r21[20];
            r8 = Reflect.apply(r24, r1, [r8]);
            r8 = r8.useDeliverableActionsRevision;
            r8 = Reflect.apply(r8, r1, []);
            r8 = r21[21];
            r8 = Reflect.apply(r24, r1, [r8]);
            r8 = r8.useOfflineReason;
            r8 = Reflect.apply(r8, r1, [r18]);
            r19[15] = r8;
            r10 = r6.useRef;
            r8 = {};
            r8 = Reflect.apply(r10, r1, [r8]);
            r19[16] = r8;
            r10 = r6.useRef;
            r8 = {};
            r8 = Reflect.apply(r10, r1, [r8]);
            r19[17] = r8;
            r10 = r6.useRef;
            r8 = {};
            r8 = Reflect.apply(r10, r1, [r8]);
            r19[18] = r8;
            r8 = r6.useState;
            r10 = Reflect.apply(r8, r1, [r5]);
            r12 = r10;
            r8 = H.begin(r12);
            r10 = r12;
            step = H.next(r8); if (step) { r13 = step.value; } else { r8 = r13 = void 0; };
            r10 = r8;
            r2 = r10 === r1;
            r10 = void 0;
            if (r2) { block = 643; continue; }
            r10 = r13;
          case 643:
            r19[19] = r10;
            r10 = void 0;
            if (r2) { block = 677; continue; }
            step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
            r13 = r8;
            r3 = r13 === r1;
            r10 = void 0;
            r2 = r3;
            if (r3) { block = 677; continue; }
            r10 = r12;
            r2 = r3;
          case 677:
            r19[20] = r10;
            if (r2) { block = 687; continue; }
            H.close(r8, false);
          case 687:
            r8 = r6.useState;
            r10 = Reflect.apply(r8, r1, [r4]);
            r12 = r10;
            r8 = H.begin(r12);
            r10 = r12;
            step = H.next(r8); if (step) { r13 = step.value; } else { r8 = r13 = void 0; };
            r10 = r8;
            r2 = r10 === r1;
            r10 = void 0;
            if (r2) { block = 725; continue; }
            r10 = r13;
          case 725:
            r19[21] = r10;
            r10 = void 0;
            if (r2) { block = 759; continue; }
            step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
            r13 = r8;
            r3 = r13 === r1;
            r10 = void 0;
            r2 = r3;
            if (r3) { block = 759; continue; }
            r10 = r12;
            r2 = r3;
          case 759:
            r19[22] = r10;
            if (r2) { block = 769; continue; }
            H.close(r8, false);
          case 769:
            r8 = r6.useState;
            r10 = Reflect.apply(r8, r1, [r5]);
            r12 = r10;
            r8 = H.begin(r12);
            r10 = r12;
            step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
            r13 = r8;
            r2 = r13 === r1;
            r36 = void 0;
            if (r2) { block = 807; continue; }
            r36 = r10;
          case 807:
            r19[23] = r36;
            r10 = void 0;
            if (r2) { block = 841; continue; }
            step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
            r13 = r8;
            r3 = r13 === r1;
            r10 = void 0;
            r2 = r3;
            if (r3) { block = 841; continue; }
            r10 = r12;
            r2 = r3;
          case 841:
            r19[24] = r10;
            if (r2) { block = 851; continue; }
            H.close(r8, false);
          case 851:
            r8 = r6.useState;
            r10 = Reflect.apply(r8, r1, [r5]);
            r12 = r10;
            r8 = H.begin(r12);
            r10 = r12;
            step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
            r13 = r8;
            r2 = r13 === r1;
            r16 = void 0;
            if (r2) { block = 889; continue; }
            r16 = r10;
          case 889:
            r10 = void 0;
            if (r2) { block = 919; continue; }
            step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
            r13 = r8;
            r3 = r13 === r1;
            r10 = void 0;
            r2 = r3;
            if (r3) { block = 919; continue; }
            r10 = r12;
            r2 = r3;
          case 919:
            r19[25] = r10;
            if (r2) { block = 929; continue; }
            H.close(r8, false);
          case 929:
            r8 = r6.useState;
            r10 = Reflect.apply(r8, r1, [r4]);
            r12 = r10;
            r8 = H.begin(r12);
            r10 = r12;
            step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
            r13 = r8;
            r2 = r13 === r1;
            r17 = void 0;
            if (r2) { block = 967; continue; }
            r17 = r10;
          case 967:
            r10 = void 0;
            if (r2) { block = 997; continue; }
            step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
            r13 = r8;
            r3 = r13 === r1;
            r10 = void 0;
            r2 = r3;
            if (r3) { block = 997; continue; }
            r10 = r12;
            r2 = r3;
          case 997:
            r19[26] = r10;
            if (r2) { block = 1007; continue; }
            H.close(r8, false);
          case 1007:
            r10 = r6.useState;
            r8 = make28212(r14);
            r10 = Reflect.apply(r10, r1, [r8]);
            r12 = r10;
            r8 = H.begin(r12);
            r10 = r12;
            step = H.next(r8); if (step) { r13 = step.value; } else { r8 = r13 = void 0; };
            r10 = r8;
            r2 = r10 === r1;
            r10 = void 0;
            if (r2) { block = 1050; continue; }
            r10 = r13;
          case 1050:
            r19[27] = r10;
            r10 = void 0;
            if (r2) { block = 1084; continue; }
            step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
            r13 = r8;
            r3 = r13 === r1;
            r10 = void 0;
            r2 = r3;
            if (r3) { block = 1084; continue; }
            r10 = r12;
            r2 = r3;
          case 1084:
            r19[28] = r10;
            if (r2) { block = 1094; continue; }
            H.close(r8, false);
          case 1094:
            r12 = r6.useEffect;
            r10 = [];
            r8 = make28213(r19);
            r8 = Reflect.apply(r12, r1, [r8, r10]);
            r8 = r6.useRef;
            r8 = Reflect.apply(r8, r1, [r0]);
            r19[29] = r8;
            r10 = r6.useRef;
            r8 = {};
            r8 = Reflect.apply(r10, r1, [r8]);
            r19[30] = r8;
            r8 = r21[23];
            r8 = Reflect.apply(r24, r1, [r8]);
            r8 = r8.useAttachmentScope;
            r8 = Reflect.apply(r8, r1, []);
            r2 = r8 == r5;
            r33 = void 0;
            if (r2) { block = 1177; continue; }
            r33 = r8.sessionId;
          case 1177:
            if (!(r33 == r5)) { block = 1185; continue; }
            r33 = "";
          case 1185:
            r19[31] = r33;
            r8 = r21[24];
            r8 = Reflect.apply(r24, r1, [r8]);
            r8 = r8.useArtifactSelection;
            r10 = Reflect.apply(r8, r1, []);
            r19[32] = r10;
            r8 = r10.active;
            if (!r8) { block = 1230; continue; }
            r10 = r10.sessionId;
            r8 = r10 === r33;
          case 1230:
            r19[33] = r8;
            r12 = r6.useMemo;
            r10 = [];
            r10[0] = r29;
            r8 = make28214(r19);
            r25 = Reflect.apply(r12, r1, [r8, r10]);
            r19[34] = r25;
            r10 = r6.useRef;
            r8 = {};
            r8 = Reflect.apply(r10, r1, [r8]);
            r19[35] = r8;
            r12 = r6.useEffect;
            r10 = [];
            r8 = make28215(r19);
            r8 = Reflect.apply(r12, r1, [r8, r10]);
            r8 = r21[26];
            r8 = Reflect.apply(r24, r1, [r8]);
            r8 = r8.useChatImagePreview;
            r13 = Reflect.apply(r8, r1, []);
            r19[36] = r13;
            r8 = r21[27];
            r8 = Reflect.apply(r24, r1, [r8]);
            r8 = r8.useReduceMotionPreference;
            r8 = Reflect.apply(r8, r1, []);
            r4 = r8 === r4;
            r19[37] = r4;
            r8 = r21[28];
            r8 = Reflect.apply(r24, r1, [r8]);
            r8 = r8.canSaveLocalFiles;
            r8 = Reflect.apply(r8, r1, []);
            r19[38] = r8;
            r8 = r21[29];
            r8 = Reflect.apply(r24, r1, [r8]);
            r8 = r8.canShareFileToOtherApp;
            r20 = Reflect.apply(r8, r1, []);
            r12 = r6.useEffect;
            r10 = [];
            r10[0] = r33;
            r8 = make28216(r19);
            r8 = Reflect.apply(r12, r1, [r8, r10]);
            r10 = r6.useCallback;
            r7 = r7.report;
            r8 = [];
            r8[0] = r7;
            r7 = make28217(r19);
            r7 = Reflect.apply(r10, r1, [r7, r8]);
            r19[39] = r7;
            r10 = r6.useCallback;
            r8 = [];
            r8[0] = r33;
            r7 = make28218(r19);
            r8 = Reflect.apply(r10, r1, [r7, r8]);
            r19[40] = r8;
            r22 = r6.useCallback;
            r10 = H.scope(r19);
            r10[0] = r1;
            r7 = r14[2];
            r23 = r7.default;
            r12 = make34686(r10);
            r12 = Reflect.apply(r23, r1, [r12]);
            r10[0] = r12;
            r12 = [];
            r12[0] = r18;
            r12[1] = r28;
            r12[2] = r9;
            r12[3] = r15;
            r12[4] = r13;
            r12[5] = r8;
            r12[6] = r33;
            r12[7] = r26;
            r10 = make34687(r10);
            r23 = r21[30];
            r23 = Reflect.apply(r24, r1, [r23]);
            r40 = [];
            r40[0] = r23;
            r40[1] = r26;
            r40[2] = r13;
            r41 = r33;
            r42 = r18;
            r43 = r10;
            r44 = void 0;
            r23 = H.pilot.codeexCard;
            r10 = Reflect.apply(r23, r44, [r43, r42, r41, r40]);
            r10 = Reflect.apply(r22, r1, [r10, r12]);
            r19[41] = r10;
            r22 = r6.useCallback;
            r12 = [];
            r12[0] = r33;
            r12[1] = r26;
            r10 = make28219(r19);
            r10 = Reflect.apply(r22, r1, [r10, r12]);
            r19[42] = r10;
            r12 = r6.useCallback;
            r10 = [];
            r10[0] = r9;
            r10[1] = r8;
            r8 = make28220(r19);
            r8 = Reflect.apply(r12, r1, [r8, r10]);
            r19[43] = r8;
            r12 = r6.useCallback;
            r8 = H.scope(r19);
            r8[0] = r1;
            r22 = r7.default;
            r10 = make34693(r8);
            r10 = Reflect.apply(r22, r1, [r10]);
            r8[0] = r10;
            r10 = [];
            r8 = make34694(r8);
            r8 = Reflect.apply(r12, r1, [r8, r10]);
            r19[44] = r8;
            r12 = r6.useCallback;
            r8 = H.scope(r19);
            r8[0] = r1;
            r22 = r7.default;
            r10 = make34695(r8);
            r10 = Reflect.apply(r22, r1, [r10]);
            r8[0] = r10;
            r10 = [];
            r10[0] = r33;
            r8 = make34696(r8);
            r8 = Reflect.apply(r12, r1, [r8, r10]);
            r19[45] = r8;
            r12 = r6.useCallback;
            r8 = H.scope(r19);
            r8[0] = r1;
            r22 = r7.default;
            r10 = make34697(r8);
            r10 = Reflect.apply(r22, r1, [r10]);
            r8[0] = r10;
            r10 = [];
            r10[0] = r18;
            r10[1] = r28;
            r10[2] = r9;
            r10[3] = r15;
            r10[4] = r13;
            r10[5] = r33;
            r10[6] = r26;
            r8 = make34698(r8);
            r8 = Reflect.apply(r12, r1, [r8, r10]);
            r19[46] = r8;
            r8 = r6.useCallback;
            r6 = H.scope(r19);
            r6[0] = r1;
            r10 = r7.default;
            r7 = make34699(r6);
            r7 = Reflect.apply(r10, r1, [r7]);
            r6[0] = r7;
            r7 = [];
            r7[0] = r9;
            r7[1] = r26;
            r6 = make34700(r6);
            r6 = Reflect.apply(r8, r1, [r6, r7]);
            r19[47] = r6;
            r6 = r11.length;
            if (r6 === r0) { block = 3065; continue; }
            r6 = make28221(r19);
            r19[48] = r6;
            r23 = r14[12];
            r8 = r23.jsxs;
            r18 = r14[4];
            r7 = r18.View;
            r6 = {style: null, children: null};
            r27 = r14[20];
            r9 = r27.root;
            r6.style = r9;
            r10 = r11.map;
            r9 = make28222(r19);
            r10 = Reflect.apply(r10, r11, [r9]);
            r9 = [];
            r9[0] = r10;
            r10 = null;
            if (r36 === r10) { block = 3049; continue; }
            r13 = r23.jsxs;
            r11 = r14[10];
            r12 = r11.default;
            r11 = {visible: true, anchor: null, title: null, onClose: null, children: null};
            r15 = r36.anchor;
            r11.anchor = r15;
            r15 = r36.file;
            r15 = r15.name;
            r11.title = r15;
            r15 = make28223(r19);
            r11.onClose = r15;
            r30 = r23.jsx;
            r22 = r14[11];
            r15 = r22.default;
            r14 = {style: null, numberOfLines: 1, children: null};
            r32 = r25.item;
            r31 = [];
            r31[0] = r32;
            r32 = r25.itemText;
            r31[1] = r32;
            r32 = {color: null};
            r34 = r29.textMuted;
            r32.color = r34;
            r31[2] = r32;
            r14.style = r31;
            r31 = r21[31];
            r31 = Reflect.apply(r24, r1, [r31]);
            r32 = r31.deliverableActionOf;
            r31 = r36.file;
            r31 = r31.path;
            r31 = Reflect.apply(r32, r1, [r33, r31]);
            r31 = r31.progress;
            if (r31) { block = 2202; continue; }
            r31 = "chat.tail.readyToShare";
            r31 = Reflect.apply(r26, r1, [r31]);
            block = 2233; continue;
          case 2202:
            r33 = {name: null};
            r32 = r36.file;
            r32 = r32.name;
            r33.name = r32;
            r32 = "chat.tail.downloadingFile";
            r31 = Reflect.apply(r26, r1, [r32, r33]);
          case 2233:
            r14.children = r31;
            r15 = Reflect.apply(r30, r1, [r15, r14]);
            r14 = [];
            r14[0] = r15;
            r15 = null;
            if (!r28) { block = 2467; continue; }
            r31 = r23.jsx;
            r30 = r18.Pressable;
            r28 = {style: null, onPress: null, children: null};
            r32 = r25.item;
            r28.style = r32;
            r32 = make28224(r19);
            r28.onPress = r32;
            r34 = r23.jsxs;
            r33 = r18.View;
            r32 = {style: null, children: null};
            r35 = r27.actionMenuItem;
            r32.style = r35;
            r38 = r23.jsx;
            r35 = r21[14];
            r35 = Reflect.apply(r24, r1, [r35]);
            r37 = r35.IconBookmarkOutline16;
            r35 = {size: 18, color: null};
            r39 = r29.textSecondary;
            r35.color = r39;
            r37 = Reflect.apply(r38, r1, [r37, r35]);
            r35 = [];
            r35[0] = r37;
            r39 = r23.jsx;
            r38 = r22.default;
            r37 = {style: null, numberOfLines: 1, children: null};
            r41 = r25.itemText;
            r40 = [];
            r40[0] = r41;
            r41 = r27.actionMenuText;
            r40[1] = r41;
            r37.style = r40;
            r40 = "bookmarks.action.save";
            r40 = Reflect.apply(r26, r1, [r40]);
            r37.children = r40;
            r37 = Reflect.apply(r39, r1, [r38, r37]);
            r35[1] = r37;
            r32.children = r35;
            r32 = Reflect.apply(r34, r1, [r33, r32]);
            r28.children = r32;
            r15 = Reflect.apply(r31, r1, [r30, r28]);
          case 2467:
            r14[1] = r15;
            r15 = r21[29];
            r15 = Reflect.apply(r24, r1, [r15]);
            r15 = r15.canListShareTargets;
            r28 = Reflect.apply(r15, r1, []);
            r15 = null;
            if (!r28) { block = 2530; continue; }
            r15 = null;
            if (r16 === r5) { block = 2530; continue; }
            r28 = r16.length;
            r4 = r28 > r0;
            r15 = null;
            if (!r4) { block = 2530; continue; }
            r30 = r16.map;
            r28 = make28225(r19);
            r15 = Reflect.apply(r30, r16, [r28]);
          case 2530:
            r14[2] = r15;
            r15 = null;
            if (!r20) { block = 2823; continue; }
            r15 = null;
            if (r17) { block = 2823; continue; }
            r17 = r21[29];
            r17 = Reflect.apply(r24, r1, [r17]);
            r17 = r17.canListShareTargets;
            r17 = Reflect.apply(r17, r1, []);
            if (!r17) { block = 2593; continue; }
            if (r16 === r5) { block = 2593; continue; }
            r16 = r16.length;
            r4 = r16 > r0;
            r15 = null;
            if (r4) { block = 2823; continue; }
          case 2593:
            r20 = r23.jsx;
            r17 = r18.Pressable;
            r16 = {style: null, onPress: null, children: null};
            r28 = r25.item;
            r16.style = r28;
            r28 = make28226(r19);
            r16.onPress = r28;
            r31 = r23.jsxs;
            r30 = r18.View;
            r28 = {style: null, children: null};
            r32 = r27.actionMenuItem;
            r28.style = r32;
            r34 = r23.jsx;
            r32 = r21[14];
            r32 = Reflect.apply(r24, r1, [r32]);
            r33 = r32.IconShareOutline16;
            r32 = {size: 18, color: null};
            r35 = r29.textSecondary;
            r32.color = r35;
            r33 = Reflect.apply(r34, r1, [r33, r32]);
            r32 = [];
            r32[0] = r33;
            r35 = r23.jsx;
            r34 = r22.default;
            r33 = {style: null, numberOfLines: 1, children: null};
            r38 = r25.itemText;
            r37 = [];
            r37[0] = r38;
            r38 = r27.actionMenuText;
            r37[1] = r38;
            r33.style = r37;
            r37 = {name: null};
            r36 = r36.file;
            r36 = r36.name;
            r37.name = r36;
            r36 = "chat.tail.shareFile";
            r36 = Reflect.apply(r26, r1, [r36, r37]);
            r33.children = r36;
            r33 = Reflect.apply(r35, r1, [r34, r33]);
            r32[1] = r33;
            r28.children = r32;
            r28 = Reflect.apply(r31, r1, [r30, r28]);
            r16.children = r28;
            r15 = Reflect.apply(r20, r1, [r17, r16]);
          case 2823:
            r14[3] = r15;
            r17 = r23.jsx;
            r16 = r18.Pressable;
            r15 = {style: null, onPress: null, children: null};
            r20 = r25.item;
            r15.style = r20;
            r19 = make28227(r19);
            r15.onPress = r19;
            r20 = r23.jsxs;
            r19 = r18.View;
            r18 = {style: null, children: null};
            r28 = r27.actionMenuItem;
            r18.style = r28;
            r28 = r23.jsx;
            r21 = r21[14];
            r21 = Reflect.apply(r24, r1, [r21]);
            r24 = r21.IconCopyOutline16;
            r21 = {size: 18, color: null};
            r29 = r29.textSecondary;
            r21.color = r29;
            r24 = Reflect.apply(r28, r1, [r24, r21]);
            r21 = [];
            r21[0] = r24;
            r24 = r23.jsx;
            r23 = r22.default;
            r22 = {style: null, numberOfLines: 1, children: null};
            r28 = r25.itemText;
            r25 = [];
            r25[0] = r28;
            r27 = r27.actionMenuText;
            r25[1] = r27;
            r22.style = r25;
            r25 = "artifacts.action.copyPath";
            r25 = Reflect.apply(r26, r1, [r25]);
            r22.children = r25;
            r22 = Reflect.apply(r24, r1, [r23, r22]);
            r21[1] = r22;
            r18.children = r21;
            r18 = Reflect.apply(r20, r1, [r19, r18]);
            r15.children = r18;
            r15 = Reflect.apply(r17, r1, [r16, r15]);
            r14[4] = r15;
            r11.children = r14;
            r10 = Reflect.apply(r13, r1, [r12, r11]);
          case 3049:
            r9[1] = r10;
            r6.children = r9;
            r6 = Reflect.apply(r8, r1, [r7, r6]);
            return r6;
          case 3065:
            return r5;
        }
      }
    }, env);
  }

  // F28211 · t1
  function make28211(env) {
    return H.capture(function t1() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = env;
      r7 = r3[0];
      r6 = r3[1];
      r5 = "";
      r3 = r5;
      if (!(r7 === r5)) {
        r3 = r5;
        if (!(!(typeof r6 === "number"))) {
          r4 = env.p;
          r8 = r4[0];
          r4 = r4[1];
          r4 = r4[15];
          r0 = void 0;
          r4 = Reflect.apply(r8, r0, [r4]);
          r4 = r4.writtenBodyFor;
          r6 = Reflect.apply(r4, r0, [r7, r6]);
          r1 = null;
          r2 = r6 == r1;
          r4 = void 0;
          if (!(r2)) {
            r4 = r6.name;
          }
          if (!(!(r4 == r1))) {
            r4 = r5;
          }
          r3 = r4;
        }
      }
      return r3;
    }, env);
  }

  // F28212
  function make28212(env) {
    return H.capture(function fn28212() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[22];
      const value4 = value(value3);
      const get_getPinnedShareTargets = value4.getPinnedShareTargets;
      return get_getPinnedShareTargets();
    }, env);
  }

  // F28213
  function make28213(env) {
    return H.capture(function fn28213() {
      const scope = H.scope(env);
      scope[0] = true;
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[22];
      const value4 = value(value3);
      const get_hydrateShareTargetPins = value4.hydrateShareTargetPins;
      const value5 = get_hydrateShareTargetPins();
      const get_then = value5.then;
      const value6 = make34678(scope);
      const value7 = Reflect.apply(get_then, value5, [value6]);
      const get_catch = value7.catch;
      const value8 = make34679(void 0);
      Reflect.apply(get_catch, value7, [value8]);
      return make34680(scope);
    }, env);
  }

  // F28214
  function make28214(env) {
    return H.capture(function fn28214() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[25];
      const value4 = value(value3);
      const get_menuStyles = value4.menuStyles;
      const value5 = env[7];
      return get_menuStyles(value5);
    }, env);
  }

  // F28215
  function make28215(env) {
    return H.capture(function fn28215() {
      return make34681(env);
    }, env);
  }

  // F28216
  function make28216(env) {
    return H.capture(function fn28216() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[30];
      const value4 = value(value3);
      const get_subscribeMediaStreamFails = value4.subscribeMediaStreamFails;
      const value5 = make34682(env);
      return get_subscribeMediaStreamFails(value5);
    }, env);
  }

  // F28217
  function make28217(env) {
    return H.capture(function fn28217(arg1) {
      const value = env[13];
      const get_report = value.report;
      const get_nativeEvent = arg1.nativeEvent;
      const get_layout = get_nativeEvent.layout;
      const get_width = get_layout.width;
      Reflect.apply(get_report, value, [get_width]);
      return void 0;
    }, env);
  }

  // F28218
  function make28218(env) {
    return H.capture(function fn28218(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7;
      r4 = env;
      r3 = H.scope(env);
      r2 = arg1;
      r3[0] = r2;
      r5 = r4[17];
      r7 = r5.current;
      r6 = r2.path;
      r6 = r7[r6];
      r1 = null;
      if (!(!(r6 == r1))) {
        r6 = 0;
      }
      r0 = 1;
      r7 = r6 + r0;
      r3[1] = r7;
      r6 = r5.current;
      r5 = r2.path;
      r6[r5] = r7;
      r4 = r4[16];
      r4 = r4.current;
      r2 = r2.path;
      r0 = -1;
      r4[r2] = r0;
      r2 = {onProgress: null, onStart: null, clear: null};
      r4 = make34683(r3);
      r2.onProgress = r4;
      r4 = make34684(r3);
      r2.onStart = r4;
      r3 = make34685(r3);
      r2.clear = r3;
      return r2;
    }, env);
  }

  // F28219
  function make28219(env) {
    return H.capture(function fn28219(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const get_p = env.p;
      const value = get_p[4];
      const get_Clipboard = value.Clipboard;
      const get_setString = get_Clipboard.setString;
      const get_path = arg1.path;
      Reflect.apply(get_setString, get_Clipboard, [get_path]);
      const global_clearTimeout = H.globalValue("clearTimeout");
      const value2 = env[35];
      const get_current = value2.current;
      const get_path2 = arg1.path;
      const value3 = get_current[get_path2];
      global_clearTimeout(value3);
      const value4 = get_p[0];
      const value5 = get_p[1];
      const value6 = value5[31];
      const value7 = value4(value6);
      const get_setDeliverableNote = value7.setDeliverableNote;
      const value8 = env[31];
      const get_path3 = arg1.path;
      const value9 = {tone: "copied", text: null};
      const value10 = env[8];
      const value11 = value10("chat.tail.pathCopied");
      value9.text = value11;
      get_setDeliverableNote(value8, get_path3, value9);
      const get_current2 = value2.current;
      const get_path4 = arg1.path;
      const global_setTimeout = H.globalValue("setTimeout");
      const value12 = make34688(scope);
      const value13 = global_setTimeout(value12, 2400);
      get_current2[get_path4] = value13;
      return void 0;
    }, env);
  }

  // F28220
  function make28220(env) {
    return H.capture(function fn28220(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      r4 = env;
      r2 = H.scope(env);
      r3 = arg1;
      r10 = arg2;
      r6 = r4[29];
      r5 = r6.current;
      r5 = H.inc(r5);
      r6.current = r5;
      r2[0] = r5;
      r6 = r4[24];
      r5 = {file: null, presentation: null, anchor: null};
      r5.file = r3;
      r5.presentation = r10;
      r7 = r4[30];
      r8 = r7.current;
      r7 = arg3;
      r8 = r8[r7];
      r1 = null;
      if (!(!(r8 == r1))) {
        r8 = null;
      }
      r7 = {current: null};
      r7.current = r8;
      r5.anchor = r7;
      r0 = void 0;
      r5 = Reflect.apply(r6, r0, [r5]);
      r5 = r4[25];
      r5 = Reflect.apply(r5, r0, [r1]);
      r6 = r4[26];
      r1 = false;
      r5 = Reflect.apply(r6, r0, [r1]);
      r9 = r4[3];
      if (r9) {
        r4 = r4[40];
        r4 = Reflect.apply(r4, r0, [r3]);
        r16 = r4.onProgress;
        r12 = r4.onStart;
        r7 = r4.clear;
        r11 = true;
        r13 = "share";
        r18 = void 0;
        r17 = r3;
        r15 = r10;
        r14 = void 0;
        r8 = Reflect.apply(r9, r18, [r17, r16, r15, r14, r13, r12, r11]);
        r5 = r8.catch;
        r4 = make34689(r0);
        r5 = Reflect.apply(r5, r8, [r4]);
        r4 = r5.finally;
        r4 = Reflect.apply(r4, r5, [r7]);
      }
      r4 = env.p;
      r5 = r4[0];
      r4 = r4[1];
      r7 = r4[29];
      r7 = Reflect.apply(r5, r0, [r7]);
      r7 = r7.canListShareTargets;
      r7 = Reflect.apply(r7, r0, []);
      if (!(r7)) {
        return r0;
      }
      r1 = true;
      r6 = Reflect.apply(r6, r0, [r1]);
      r4 = r4[29];
      r4 = Reflect.apply(r5, r0, [r4]);
      r4 = r4.listShareTargets;
      r3 = r3.name;
      r5 = Reflect.apply(r4, r0, [r3]);
      r4 = r5.then;
      r3 = make34690(r2);
      r5 = Reflect.apply(r4, r5, [r3]);
      r4 = r5.catch;
      r3 = make34691(r2);
      r4 = Reflect.apply(r4, r5, [r3]);
      r3 = r4.finally;
      r2 = make34692(r2);
      r2 = Reflect.apply(r3, r4, [r2]);
      return r0;
    }, env);
  }

  // F28221 · leadingBlock
  function make28221(env) {
    return H.capture(function leadingBlock(arg1) {
    }, env);
  }

  // F28222
  function make28222(env) {
    return H.capture(function fn28222(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44;
      r9 = env;
      r13 = H.scope(env);
      r8 = arg1;
      r13[0] = r8;
      r11 = r8.kind;
      r10 = "action";
      if (!(r11 === r10)) {
        r11 = r8.kind;
        r10 = "schedule";
        if (!(r11 === r10)) {
          r11 = r8.kind;
          r10 = "extension";
          if (!(r11 === r10)) {
            r11 = r8.kind;
            r10 = "stopSummary";
            if (!(r11 === r10)) {
              r11 = r8.kind;
              r10 = "plan";
              if (!(r11 === r10)) {
                r22 = env.p;
                r11 = r22[0];
                r10 = r22[1];
                r10 = r10[34];
                r3 = void 0;
                r10 = Reflect.apply(r11, r3, [r10]);
                r14 = r10.deliverableRows;
                r12 = r8.files;
                r20 = r9[11];
                if (!(r20)) {
                  r11 = r22[14];
                } else {
                  r10 = globalThis;
                  r17 = H.globalValue("Math");
                  r16 = r17.min;
                  r10 = r8.files;
                  r15 = r10.length;
                  r18 = r22[0];
                  r10 = r22[1];
                  r10 = r10[34];
                  r10 = Reflect.apply(r18, r3, [r10]);
                  r10 = r10.OUTLIST_MAX_ITEMS;
                  r11 = Reflect.apply(r16, r17, [r15, r10]);
                }
                r26 = r9[8];
                r33 = r8.durations;
                r37 = void 0;
                r36 = r12;
                r35 = r11;
                r34 = r26;
                r10 = Reflect.apply(r14, r37, [r36, r35, r34, r33]);
                r21 = r10.rows;
                r13[2] = r21;
                r12 = r10.hidden;
                r11 = r22[0];
                r10 = r22[1];
                r10 = r10[34];
                r10 = Reflect.apply(r11, r3, [r10]);
                r11 = r10.outlistExtraRows;
                r14 = r22[0];
                r10 = r22[1];
                r10 = r10[34];
                r10 = Reflect.apply(r14, r3, [r10]);
                r10 = r10.OUTLIST_MAX_ITEMS;
                r10 = Reflect.apply(r11, r3, [r8, r10, r26]);
                r11 = r10.rows;
                r11 = r11.length;
                r10 = r10.hidden;
                r10 = r11 + r10;
                r11 = r21.length;
                r24 = r11 + r12;
                r10 = r24 + r10;
                r4 = r22[14];
                r5 = r10 > r4;
                r13[3] = r5;
                r11 = r22[0];
                r10 = r22[1];
                r10 = r10[34];
                r10 = Reflect.apply(r11, r3, [r10]);
                r12 = r10.outlistExtraRows;
                r11 = globalThis;
                r16 = H.globalValue("Math");
                r15 = r16.max;
                if (!(r20)) {
                  r10 = r21.length;
                  r0 = r4 - r10;
                  r1 = 0;
                  r10 = Reflect.apply(r15, r16, [r1, r0]);
                } else {
                  r17 = r22[0];
                  r14 = r22[1];
                  r14 = r14[34];
                  r14 = Reflect.apply(r17, r3, [r14]);
                  r17 = r14.OUTLIST_MAX_ITEMS;
                  r14 = r21.length;
                  r14 = r17 - r14;
                  r1 = 0;
                  r10 = Reflect.apply(r15, r16, [r1, r14]);
                }
                r18 = Reflect.apply(r12, r3, [r8, r10, r26]);
                r12 = r22[0];
                r10 = r22[1];
                r10 = r10[34];
                r10 = Reflect.apply(r12, r3, [r10]);
                r10 = r10.deliverableColumns;
                r15 = r9[14];
                r10 = Reflect.apply(r10, r3, [r15]);
                r1 = 1;
                r12 = r15;
                if (!(!(r10 > r1))) {
                  r14 = H.globalValue("Math");
                  r11 = r14.floor;
                  r17 = r22[0];
                  r16 = r22[1];
                  r16 = r16[34];
                  r16 = Reflect.apply(r17, r3, [r16]);
                  r16 = r16.DELIVERABLE_TILE_GAP;
                  r0 = r10 - r1;
                  r0 = r16 * r0;
                  r0 = r15 - r0;
                  r0 = r0 / r10;
                  r12 = Reflect.apply(r11, r14, [r0]);
                }
                if (!(r10 > r1)) {
                  r10 = r22[20];
                  r10 = r10.fileTileFull;
                } else {
                  r11 = {width: null};
                  r11.width = r12;
                  r10 = r11;
                }
                r13[4] = r10;
                r10 = r8.turn;
                if (!(typeof r10 === "number")) {
                  r10 = r8.id;
                } else {
                  r12 = r22[0];
                  r11 = r22[1];
                  r11 = r11[39];
                  r11 = Reflect.apply(r12, r3, [r11]);
                  r12 = r11.presentationOfTurn;
                  r11 = r8.turn;
                  r10 = Reflect.apply(r12, r3, [r11]);
                }
                r13[5] = r10;
                r10 = r8.versions;
                r13[6] = r10;
                r10 = make34710(r9);
                r13[7] = r10;
                r10 = r22[12];
                r14 = r10.jsxs;
                r10 = r22[4];
                r12 = r10.View;
                r11 = {style: null, children: null};
                r10 = r22[20];
                r10 = r10.deliverableGroup;
                r11.style = r10;
                r10 = r22[12];
                r16 = r10.jsxs;
                r10 = r22[4];
                r15 = r10.View;
                r10 = {style: null, onLayout: null, accessibilityLabel: null, children: null};
                r17 = r22[20];
                r17 = r17.fileList;
                r10.style = r17;
                r17 = r9[39];
                r10.onLayout = r17;
                r19 = {count: null};
                r19.count = r24;
                r17 = "chat.tail.fileCount";
                r17 = Reflect.apply(r26, r3, [r17, r19]);
                r10.accessibilityLabel = r17;
                r19 = r21.map;
                r17 = make34711(r13);
                r19 = Reflect.apply(r19, r21, [r17]);
                r17 = [];
                r17[0] = r19;
                r21 = r18.rows;
                r19 = r21.map;
                r18 = make34712(r13);
                r18 = Reflect.apply(r19, r21, [r18]);
                r17[1] = r18;
                r10.children = r17;
                r15 = Reflect.apply(r16, r3, [r15, r10]);
                r10 = [];
                r10[0] = r15;
                r4 = null;
                r15 = null;
                if (r5) {
                  r16 = r22[12];
                  r18 = r16.jsxs;
                  r16 = r22[4];
                  r17 = r16.Pressable;
                  r16 = {onPress: null, hitSlop: null, style: null, accessibilityRole: "button", accessibilityState: null, accessibilityLabel: null, children: null};
                  r19 = make34713(r9);
                  r16.onPress = r19;
                  r19 = {top: 10, bottom: 10, left: 8, right: 8};
                  r16.hitSlop = r19;
                  r19 = make34714(r22);
                  r16.style = r19;
                  r19 = {expanded: null};
                  r19.expanded = r20;
                  r16.accessibilityState = r19;
                  if (!(r20)) {
                    r21 = {count: null};
                    r21.count = r24;
                    r19 = "chat.tail.expandFiles";
                    r19 = Reflect.apply(r26, r3, [r19, r21]);
                  } else {
                    r21 = "chat.tail.collapseFiles";
                    r19 = Reflect.apply(r26, r3, [r21]);
                  }
                  r16.accessibilityLabel = r19;
                  r19 = r22[12];
                  r23 = r19.jsx;
                  r19 = r22[11];
                  r21 = r19.default;
                  r19 = {style: null, children: null};
                  r25 = r22[20];
                  r27 = r25.filesToggleText;
                  r25 = [];
                  r25[0] = r27;
                  r27 = {color: null};
                  r28 = r9[7];
                  r29 = r28.textMuted;
                  r27.color = r29;
                  r25[1] = r27;
                  r19.style = r25;
                  if (!(r20)) {
                    r25 = {count: null};
                    r25.count = r24;
                    r24 = "chat.tail.allFiles";
                    r24 = Reflect.apply(r26, r3, [r24, r25]);
                  } else {
                    r25 = "chat.tail.collapse";
                    r24 = Reflect.apply(r26, r3, [r25]);
                  }
                  r19.children = r24;
                  r21 = Reflect.apply(r23, r3, [r21, r19]);
                  r19 = [];
                  r19[0] = r21;
                  r21 = r22[12];
                  r23 = r21.jsx;
                  r24 = r22[0];
                  r21 = r22[1];
                  r21 = r21[46];
                  r21 = Reflect.apply(r24, r3, [r21]);
                  r21 = r21.SpringRotate;
                  r0 = 0;
                  if (r20) {
                    r0 = 180;
                  }
                  r20 = {degrees: null, children: null};
                  r20.degrees = r0;
                  r24 = r22[12];
                  r27 = r24.jsx;
                  r25 = r22[0];
                  r24 = r22[1];
                  r24 = r24[14];
                  r24 = Reflect.apply(r25, r3, [r24]);
                  r25 = r24.IconChevronDownOutline14;
                  r24 = {size: 14, color: null};
                  r28 = r28.textMuted;
                  r24.color = r28;
                  r24 = Reflect.apply(r27, r3, [r25, r24]);
                  r20.children = r24;
                  r20 = Reflect.apply(r23, r3, [r21, r20]);
                  r19[1] = r20;
                  r16.children = r19;
                  r15 = Reflect.apply(r18, r3, [r17, r16]);
                }
                r10[1] = r15;
                r15 = r22[12];
                r17 = r15.jsx;
                r16 = r22[19];
                r15 = {sessionId: null, turn: null};
                r18 = r9[31];
                r15.sessionId = r18;
                r18 = r8.turn;
                r15.turn = r18;
                r15 = Reflect.apply(r17, r3, [r16, r15]);
                r10[2] = r15;
                r15 = r22[12];
                r17 = r15.jsxs;
                r16 = r22[0];
                r15 = r22[1];
                r15 = r15[25];
                r15 = Reflect.apply(r16, r3, [r15]);
                r16 = r15.BottomMenuModal;
                r24 = r9[19];
                r5 = r24 !== r4;
                r6 = r5;
                if (r6) {
                  r18 = r24.cardId;
                  r15 = r8.id;
                  r6 = r18 === r15;
                }
                r15 = {visible: null, title: null, onCancel: null, children: null};
                r15.visible = r6;
                r18 = void 0;
                if (r5) {
                  r19 = r24.items;
                  r19 = r19.length;
                  r0 = 0;
                  r6 = r19 > r0;
                  r18 = void 0;
                  if (r6) {
                    r20 = {count: null};
                    r19 = r24.items;
                    r19 = r19.length;
                    r20.count = r19;
                    r19 = "versions.menu.title";
                    r18 = Reflect.apply(r26, r3, [r19, r20]);
                  }
                }
                r15.title = r18;
                r18 = make34715(r9);
                r15.onCancel = r18;
                r6 = r24 === r4;
                r19 = null;
                if (!(r6)) {
                  r21 = r24.items;
                  r20 = r21.map;
                  r18 = make34716(r9);
                  r19 = Reflect.apply(r20, r21, [r18]);
                }
                r18 = [];
                r18[0] = r19;
                r19 = null;
                if (!(r6)) {
                  r23 = r24.items;
                  r21 = r23.find;
                  r20 = make37739(r3);
                  r20 = Reflect.apply(r21, r23, [r20]);
                  if (!(!(r20 == r4))) {
                    r21 = r24.items;
                    r20 = r21[0];
                  }
                  r27 = H.scope(env);
                  r27[0] = r20;
                  r23 = r24.items;
                  r21 = r23.indexOf;
                  r21 = Reflect.apply(r21, r23, [r20]);
                  r23 = r24.items;
                  r21 = r21 + r1;
                  r32 = r23[r21];
                  r27[1] = r32;
                  r30 = r20;
                  r20 = null;
                  if (!(r32 === r3)) {
                    r21 = r24.file;
                    r23 = r21.kind;
                    r21 = "text";
                    r20 = null;
                    if (!(!(r23 === r21))) {
                      r23 = r24.local;
                      r21 = r32.version;
                      r21 = r23[r21];
                      r6 = true;
                      r20 = null;
                      if (!(!(r21 === r6))) {
                        r21 = r22[12];
                        r25 = r21.jsx;
                        r21 = r22[4];
                        r23 = r21.Pressable;
                        r21 = {onPress: null, disabled: null, style: null, children: null};
                        r27 = make37740(r27);
                        r21.onPress = r27;
                        r27 = r9[21];
                        r21.disabled = r27;
                        r31 = r9[34];
                        r27 = r31.item;
                        r21.style = r27;
                        r27 = r22[12];
                        r29 = r27.jsx;
                        r27 = r22[11];
                        r28 = r27.default;
                        r27 = {style: null, children: null};
                        r31 = r31.itemText;
                        r27.style = r31;
                        r31 = {from: null, to: null};
                        r32 = r32.version;
                        r31.from = r32;
                        r30 = r30.version;
                        r31.to = r30;
                        r30 = "versions.menu.compare";
                        r30 = Reflect.apply(r26, r3, [r30, r31]);
                        r27.children = r30;
                        r27 = Reflect.apply(r29, r3, [r28, r27]);
                        r21.children = r27;
                        r20 = Reflect.apply(r25, r3, [r23, r21]);
                      }
                    }
                  }
                  r19 = r20;
                }
                r18[1] = r19;
                r19 = null;
                if (r5) {
                  r20 = r24.notice;
                  r19 = null;
                  if (!(r20 === r3)) {
                    r20 = r22[12];
                    r23 = r20.jsx;
                    r20 = r22[11];
                    r21 = r20.default;
                    r20 = {style: null, children: null};
                    r25 = r22[20];
                    r27 = r25.meta;
                    r25 = [];
                    r25[0] = r27;
                    r27 = {color: null};
                    r28 = r9[7];
                    r28 = r28.textMuted;
                    r27.color = r28;
                    r25[1] = r27;
                    r20.style = r25;
                    r24 = r24.notice;
                    r20.children = r24;
                    r19 = Reflect.apply(r23, r3, [r21, r20]);
                  }
                }
                r18[2] = r19;
                r19 = r22[12];
                r21 = r19.jsx;
                r19 = r22[4];
                r20 = r19.Pressable;
                r19 = {style: null, onPress: null, children: null};
                r25 = r9[34];
                r24 = r25.item;
                r23 = [];
                r23[0] = r24;
                r24 = r25.cancel;
                r23[1] = r24;
                r19.style = r23;
                r23 = make34717(r9);
                r19.onPress = r23;
                r23 = r22[12];
                r24 = r23.jsx;
                r22 = r22[11];
                r23 = r22.default;
                r22 = {style: null, children: null};
                r25 = r25.cancelText;
                r22.style = r25;
                r25 = "common.cancel";
                r25 = Reflect.apply(r26, r3, [r25]);
                r22.children = r25;
                r22 = Reflect.apply(r24, r3, [r23, r22]);
                r19.children = r22;
                r19 = Reflect.apply(r21, r3, [r20, r19]);
                r18[3] = r19;
                r15.children = r18;
                r15 = Reflect.apply(r17, r3, [r16, r15]);
                r10[3] = r15;
                r11.children = r10;
                r10 = r8.id;
                r10 = Reflect.apply(r14, r3, [r12, r11, r10]);
                return r10;
              }
              r11 = r9[9];
              r10 = r8.id;
              r4 = r11 === r10;
              r13[1] = r4;
              r21 = env.p;
              r10 = r21[12];
              r14 = r10.jsxs;
              r10 = r21[4];
              r12 = r10.View;
              r11 = {style: null, children: null};
              r10 = r21[20];
              r10 = r10.stack;
              r11.style = r10;
              r10 = r21[12];
              r16 = r10.jsxs;
              r10 = r21[4];
              r15 = r10.Pressable;
              r10 = {onPress: null, style: null, accessibilityRole: "button", accessibilityState: null, accessibilityLabel: null, children: null};
              r17 = make34708(r13);
              r10.onPress = r17;
              r17 = make34709(r9);
              r10.style = r17;
              r17 = {expanded: null};
              r17.expanded = r4;
              r10.accessibilityState = r17;
              r23 = r9[8];
              r18 = {title: null, state: null};
              r17 = r8.title;
              r18.title = r17;
              r17 = "chat.tail.planExpand";
              if (r4) {
                r17 = "chat.tail.planCollapse";
              }
              r3 = void 0;
              r17 = Reflect.apply(r23, r3, [r17]);
              r18.state = r17;
              r17 = "chat.tail.planToggle";
              r17 = Reflect.apply(r23, r3, [r17, r18]);
              r10.accessibilityLabel = r17;
              r17 = r9[48];
              r18 = r21[12];
              r20 = r18.jsx;
              r19 = r21[0];
              r18 = r21[1];
              r18 = r18[14];
              r18 = Reflect.apply(r19, r3, [r18]);
              r19 = r18.IconDocOutline16;
              r18 = {size: 18, color: null};
              r25 = r9[7];
              r22 = r25.textMuted;
              r18.color = r22;
              r20 = Reflect.apply(r20, r3, [r19, r18]);
              if (!(typeof r17 === "function")) {
                r36 = "Trying to call a non-function";
                r17 = H.invalid(r36);
              }
              r17 = r21[12];
              r19 = r17.jsx;
              r17 = r21[4];
              r18 = r17.View;
              r17 = r21[20];
              r17 = r17.leading;
              r22 = [];
              r22[0] = r17;
              r17 = {borderColor: null};
              r24 = r25.border;
              r17.borderColor = r24;
              r22[1] = r17;
              r17 = {style: null, children: null};
              r5 = false;
              r22[2] = r5;
              r17.style = r22;
              r17.children = r20;
              r18 = Reflect.apply(r19, r3, [r18, r17]);
              r17 = [];
              r17[0] = r18;
              r18 = r21[12];
              r20 = r18.jsxs;
              r18 = r21[4];
              r19 = r18.View;
              r18 = {style: null, children: null};
              r22 = r21[20];
              r22 = r22.body;
              r18.style = r22;
              r22 = r21[12];
              r26 = r22.jsx;
              r22 = r21[11];
              r24 = r22.default;
              r22 = {style: null, numberOfLines: 1, children: null};
              r27 = r21[20];
              r28 = r27.title;
              r27 = [];
              r27[0] = r28;
              r28 = {color: null};
              r29 = r25.text;
              r28.color = r29;
              r27[1] = r28;
              r22.style = r27;
              r27 = r8.title;
              r22.children = r27;
              r24 = Reflect.apply(r26, r3, [r24, r22]);
              r22 = [];
              r22[0] = r24;
              r24 = r21[12];
              r27 = r24.jsx;
              r24 = r21[11];
              r26 = r24.default;
              r24 = {style: null, numberOfLines: 1, children: null};
              r28 = r21[20];
              r29 = r28.meta;
              r28 = [];
              r28[0] = r29;
              r29 = {color: null};
              r30 = r25.textMuted;
              r29.color = r30;
              r28[1] = r29;
              r24.style = r28;
              r28 = "chat.tail.planMeta";
              r28 = Reflect.apply(r23, r3, [r28]);
              r24.children = r28;
              r24 = Reflect.apply(r27, r3, [r26, r24]);
              r22[1] = r24;
              r18.children = r22;
              r18 = Reflect.apply(r20, r3, [r19, r18]);
              r17[1] = r18;
              r18 = r21[12];
              r20 = r18.jsx;
              r18 = r21[11];
              r19 = r18.default;
              r18 = {style: null, children: null};
              r22 = r21[20];
              r24 = r22.openLink;
              r22 = [];
              r22[0] = r24;
              r24 = {color: null};
              r25 = r25.accent;
              r24.color = r25;
              r22[1] = r24;
              r18.style = r22;
              r22 = "chat.tail.open";
              if (r4) {
                r22 = "chat.tail.collapse";
              }
              r22 = Reflect.apply(r23, r3, [r22]);
              r18.children = r22;
              r18 = Reflect.apply(r20, r3, [r19, r18]);
              r17[2] = r18;
              r10.children = r17;
              r15 = Reflect.apply(r16, r3, [r15, r10]);
              r10 = [];
              r10[0] = r15;
              r15 = r21[12];
              r17 = r15.jsx;
              r15 = r21[9];
              r16 = r15.default;
              r15 = {open: null, fade: null, children: null};
              r15.open = r4;
              r4 = r9[37];
              r15.fade = r4;
              r18 = r21[12];
              r20 = r18.jsx;
              r18 = r21[4];
              r19 = r18.ScrollView;
              r18 = {style: null, contentContainerStyle: null, nestedScrollEnabled: true, showsVerticalScrollIndicator: false, children: null};
              r22 = r21[20];
              r23 = r22.planBody;
              r22 = [];
              r22[0] = r23;
              r23 = {maxHeight: null};
              r4 = r21[13];
              r23.maxHeight = r4;
              r22[1] = r23;
              r18.style = r22;
              r22 = r21[20];
              r22 = r22.planBodyContent;
              r18.contentContainerStyle = r22;
              r22 = r21[12];
              r23 = r22.jsx;
              r21 = r21[6];
              r22 = r21.default;
              r21 = {children: null};
              r24 = r8.markdown;
              r21.children = r24;
              r21 = Reflect.apply(r23, r3, [r22, r21]);
              r18.children = r21;
              r18 = Reflect.apply(r20, r3, [r19, r18]);
              r15.children = r18;
              r15 = Reflect.apply(r17, r3, [r16, r15]);
              r10[1] = r15;
              r11.children = r10;
              r10 = r8.id;
              r10 = Reflect.apply(r14, r3, [r12, r11, r10]);
              return r10;
            }
            r10 = env.p;
            r11 = r10[12];
            r14 = r11.jsx;
            r10 = r10[7];
            r12 = r10.default;
            r11 = {summary: null};
            r10 = r8.view;
            r11.summary = r10;
            r10 = r8.id;
            r3 = void 0;
            r10 = Reflect.apply(r14, r3, [r12, r11, r10]);
            return r10;
          }
          r10 = r9[5];
          r3 = void 0;
          r4 = r10 !== r3;
          r25 = env.p;
          r10 = r25[12];
          r14 = r10.jsx;
          r10 = r25[4];
          r12 = r10.Pressable;
          r10 = void 0;
          if (r4) {
            r10 = make34706(r13);
          }
          r11 = {onPress: null, disabled: null, style: null, accessibilityRole: null, accessibilityLabel: null, children: null};
          r11.onPress = r10;
          r5 = !r4;
          r11.disabled = r5;
          r10 = make34707(r9);
          r11.style = r10;
          r10 = void 0;
          if (r4) {
            r10 = "button";
          }
          r11.accessibilityRole = r10;
          r10 = void 0;
          if (r4) {
            r10 = r8.title;
          }
          r11.accessibilityLabel = r10;
          r10 = r25[12];
          r16 = r10.jsxs;
          r10 = r25[4];
          r15 = r10.View;
          r10 = {style: null, children: null};
          r17 = r25[20];
          r17 = r17.row;
          r10.style = r17;
          r17 = r9[48];
          r18 = r25[12];
          r20 = r18.jsx;
          r19 = r25[0];
          r18 = r25[1];
          r18 = r18[14];
          r18 = Reflect.apply(r19, r3, [r18]);
          r19 = r18.IconDocOutline16;
          r18 = {size: 18, color: null};
          r27 = r9[7];
          r21 = r27.textMuted;
          r18.color = r21;
          r20 = Reflect.apply(r20, r3, [r19, r18]);
          if (!(typeof r17 === "function")) {
            r36 = "Trying to call a non-function";
            r17 = H.invalid(r36);
          }
          r17 = r25[12];
          r19 = r17.jsx;
          r17 = r25[4];
          r18 = r17.View;
          r17 = r25[20];
          r17 = r17.leading;
          r21 = [];
          r21[0] = r17;
          r17 = {borderColor: null};
          r22 = r27.border;
          r17.borderColor = r22;
          r21[1] = r17;
          r17 = {style: null, children: null};
          r5 = false;
          r21[2] = r5;
          r17.style = r21;
          r17.children = r20;
          r18 = Reflect.apply(r19, r3, [r18, r17]);
          r17 = [];
          r17[0] = r18;
          r18 = r25[12];
          r21 = r18.jsxs;
          r18 = r25[4];
          r20 = r18.View;
          r19 = {style: null, children: null};
          r18 = r25[20];
          r18 = r18.body;
          r19.style = r18;
          r18 = r25[12];
          r23 = r18.jsx;
          r18 = r25[11];
          r22 = r18.default;
          r18 = {style: null, numberOfLines: 1, children: null};
          r24 = r25[20];
          r26 = r24.title;
          r24 = [];
          r24[0] = r26;
          r26 = {color: null};
          r28 = r27.text;
          r26.color = r28;
          r24[1] = r26;
          r18.style = r24;
          r24 = r8.title;
          r18.children = r24;
          r18 = Reflect.apply(r23, r3, [r22, r18]);
          r22 = [];
          r22[0] = r18;
          r18 = r25[12];
          r26 = r18.jsx;
          r18 = r25[11];
          r24 = r18.default;
          r23 = {style: null, numberOfLines: 1, children: null};
          r18 = r25[20];
          r28 = r18.meta;
          r18 = [];
          r18[0] = r28;
          r28 = {color: null};
          r29 = r27.textMuted;
          r28.color = r29;
          r18[1] = r28;
          r23.style = r18;
          r28 = r8.detail;
          r18 = null;
          if (!(!(r28 == r18))) {
            r28 = r8.extension;
          }
          r23.children = r28;
          r23 = Reflect.apply(r26, r3, [r24, r23]);
          r22[1] = r23;
          r19.children = r22;
          r19 = Reflect.apply(r21, r3, [r20, r19]);
          r17[1] = r19;
          r18 = null;
          if (r4) {
            r19 = r25[12];
            r21 = r19.jsx;
            r19 = r25[4];
            r20 = r19.View;
            r19 = {style: null, children: null};
            r22 = r25[20];
            r23 = r22.openButton;
            r22 = [];
            r22[0] = r23;
            r23 = {borderColor: null};
            r24 = r27.border;
            r23.borderColor = r24;
            r22[1] = r23;
            r19.style = r22;
            r22 = r25[12];
            r24 = r22.jsx;
            r22 = r25[11];
            r23 = r22.default;
            r22 = {style: null, children: null};
            r25 = r25[20];
            r26 = r25.openText;
            r25 = [];
            r25[0] = r26;
            r26 = {color: null};
            r27 = r27.textSecondary;
            r26.color = r27;
            r25[1] = r26;
            r22.style = r25;
            r26 = r9[8];
            r25 = "chat.tail.open";
            r25 = Reflect.apply(r26, r3, [r25]);
            r22.children = r25;
            r22 = Reflect.apply(r24, r3, [r23, r22]);
            r19.children = r22;
            r18 = Reflect.apply(r21, r3, [r20, r19]);
          }
          r17[2] = r18;
          r10.children = r17;
          r10 = Reflect.apply(r16, r3, [r15, r10]);
          r11.children = r10;
          r10 = r8.id;
          r10 = Reflect.apply(r14, r3, [r12, r11, r10]);
          return r10;
        }
        r10 = r9[2];
        r3 = void 0;
        r4 = r10 !== r3;
        r25 = env.p;
        r10 = r25[12];
        r14 = r10.jsx;
        r10 = r25[4];
        r12 = r10.Pressable;
        r10 = void 0;
        if (r4) {
          r10 = make34702(r13);
        }
        r11 = {onPress: null, disabled: null, style: null, accessibilityRole: null, accessibilityLabel: null, children: null};
        r11.onPress = r10;
        r5 = !r4;
        r11.disabled = r5;
        r10 = make34703(r9);
        r11.style = r10;
        r10 = void 0;
        if (r4) {
          r10 = "button";
        }
        r11.accessibilityRole = r10;
        r16 = r9[8];
        if (!(r4)) {
          r15 = {title: null};
          r10 = r8.title;
          r15.title = r10;
          r10 = "chat.tail.scheduleDeleted";
          r10 = Reflect.apply(r16, r3, [r10, r15]);
          r26 = r16;
        } else {
          r17 = {title: null, frequency: null};
          r15 = r8.title;
          r17.title = r15;
          r15 = r8.frequency;
          r17.frequency = r15;
          r15 = "chat.tail.scheduleOpen";
          r10 = Reflect.apply(r16, r3, [r15, r17]);
          r26 = r16;
        }
        r11.accessibilityLabel = r10;
        r10 = r25[12];
        r16 = r10.jsxs;
        r10 = r25[4];
        r15 = r10.View;
        r10 = {style: null, children: null};
        r17 = r25[20];
        r17 = r17.row;
        r10.style = r17;
        r17 = r9[48];
        r18 = r25[12];
        r20 = r18.jsx;
        r19 = r25[0];
        r18 = r25[1];
        r18 = r18[14];
        r18 = Reflect.apply(r19, r3, [r18]);
        r19 = r18.IconClockOutline16;
        r18 = {size: 18, color: null};
        r28 = r9[7];
        r21 = r28.textMuted;
        r18.color = r21;
        r20 = Reflect.apply(r20, r3, [r19, r18]);
        if (!(typeof r17 === "function")) {
          r36 = "Trying to call a non-function";
          r17 = H.invalid(r36);
        }
        r17 = r25[12];
        r19 = r17.jsx;
        r17 = r25[4];
        r18 = r17.View;
        r17 = r25[20];
        r17 = r17.leading;
        r21 = [];
        r21[0] = r17;
        r17 = {borderColor: null};
        r22 = r28.border;
        r17.borderColor = r22;
        r21[1] = r17;
        r17 = {style: null, children: null};
        r5 = false;
        r21[2] = r5;
        r17.style = r21;
        r17.children = r20;
        r18 = Reflect.apply(r19, r3, [r18, r17]);
        r17 = [];
        r17[0] = r18;
        r18 = r25[12];
        r20 = r18.jsxs;
        r18 = r25[4];
        r19 = r18.View;
        r18 = {style: null, children: null};
        r21 = r25[20];
        r21 = r21.body;
        r18.style = r21;
        r21 = r25[12];
        r23 = r21.jsx;
        r21 = r25[11];
        r22 = r21.default;
        r21 = {style: null, numberOfLines: 1, children: null};
        r24 = r25[20];
        r27 = r24.title;
        r24 = [];
        r24[0] = r27;
        r27 = {color: null};
        r29 = r28.text;
        r27.color = r29;
        r24[1] = r27;
        r21.style = r24;
        r24 = r8.title;
        r21.children = r24;
        r22 = Reflect.apply(r23, r3, [r22, r21]);
        r21 = [];
        r21[0] = r22;
        r22 = r25[12];
        r24 = r22.jsx;
        r22 = r25[11];
        r23 = r22.default;
        r22 = {style: null, numberOfLines: 1, children: null};
        r27 = r25[20];
        r29 = r27.meta;
        r27 = [];
        r27[0] = r29;
        r29 = {color: null};
        r30 = r28.textMuted;
        r29.color = r30;
        r27[1] = r29;
        r22.style = r27;
        if (!(r4)) {
          r27 = "chat.tail.deleted";
          r27 = Reflect.apply(r26, r3, [r27]);
        } else {
          r27 = r8.frequency;
        }
        r22.children = r27;
        r22 = Reflect.apply(r24, r3, [r23, r22]);
        r21[1] = r22;
        r18.children = r21;
        r18 = Reflect.apply(r20, r3, [r19, r18]);
        r17[1] = r18;
        r18 = null;
        if (r4) {
          r19 = r25[12];
          r21 = r19.jsx;
          r19 = r25[4];
          r20 = r19.Pressable;
          r19 = {onPress: null, style: null, accessibilityRole: "button", accessibilityLabel: null, children: null};
          r22 = make34704(r13);
          r19.onPress = r22;
          r22 = make34705(r9);
          r19.style = r22;
          r23 = {title: null};
          r22 = r8.title;
          r23.title = r22;
          r22 = "chat.tail.openTask";
          r22 = Reflect.apply(r26, r3, [r22, r23]);
          r19.accessibilityLabel = r22;
          r22 = r25[12];
          r24 = r22.jsx;
          r22 = r25[11];
          r23 = r22.default;
          r22 = {style: null, children: null};
          r25 = r25[20];
          r27 = r25.openText;
          r25 = [];
          r25[0] = r27;
          r27 = {color: null};
          r28 = r28.textSecondary;
          r27.color = r28;
          r25[1] = r27;
          r22.style = r25;
          r25 = "chat.tail.open";
          r25 = Reflect.apply(r26, r3, [r25]);
          r22.children = r25;
          r22 = Reflect.apply(r24, r3, [r23, r22]);
          r19.children = r22;
          r18 = Reflect.apply(r21, r3, [r20, r19]);
        }
        r17[2] = r18;
        r10.children = r17;
        r10 = Reflect.apply(r16, r3, [r15, r10]);
        r11.children = r10;
        r10 = r8.id;
        r10 = Reflect.apply(r14, r3, [r12, r11, r10]);
        return r10;
      }
      r10 = r9[0];
      r3 = void 0;
      r4 = r10 !== r3;
      if (r4) {
        r10 = r9[31];
        r9 = "";
        r4 = r10 !== r9;
      }
      r12 = env.p;
      r9 = r12[12];
      r11 = r9.jsx;
      r9 = r12[8];
      r10 = r9.default;
      r9 = {card: null, styles: null, bodyMaxHeight: null, onAct: null};
      r9.card = r8;
      r14 = r12[20];
      r9.styles = r14;
      r5 = r12[13];
      r9.bodyMaxHeight = r5;
      r12 = void 0;
      if (r4) {
        r12 = make34701(r13);
      }
      r9.onAct = r12;
      r8 = r8.id;
      r8 = Reflect.apply(r11, r3, [r10, r9, r8]);
      return r8;
    }, env);
  }

  // F28223 · onClose
  function make28223(env) {
    return H.capture(function onClose() {
      const value = env[24];
      return value(null);
    }, env);
  }

  // F28224 · onPress
  function make28224(env) {
    return H.capture(function onPress() {
      const value = env[23];
      const value2 = env[24];
      value2(null);
      const value3 = env[41];
      const get_file = value.file;
      const get_presentation = value.presentation;
      value3(get_file, "bookmark", get_presentation);
      return void 0;
    }, env);
  }

  // F28225
  function make28225(env) {
    return H.capture(function fn28225(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      r13 = env;
      r12 = H.scope(env);
      r1 = arg1;
      r12[0] = r1;
      r4 = r13[27];
      r3 = r4.includes;
      r2 = r1.packageName;
      r9 = Reflect.apply(r3, r4, [r2]);
      r10 = env.p;
      r11 = r10[12];
      r4 = r11.jsxs;
      r6 = r10[4];
      r3 = r6.View;
      r2 = {style: null, children: null};
      r14 = r10[20];
      r5 = r14.shareTargetRow;
      r2.style = r5;
      r8 = r11.jsxs;
      r7 = r6.Pressable;
      r5 = {style: null, onPress: null, children: null};
      r19 = r13[34];
      r16 = r19.item;
      r15 = [];
      r15[0] = r16;
      r16 = r14.shareTargetMain;
      r15[1] = r16;
      r5.style = r15;
      r15 = make34718(r12);
      r5.onPress = r15;
      r15 = r1.iconUri;
      r18 = r11.jsx;
      if (!(r15)) {
        r16 = r10[0];
        r15 = r10[1];
        r15 = r15[14];
        r0 = void 0;
        r15 = Reflect.apply(r16, r0, [r15]);
        r16 = r15.IconShareOutline16;
        r15 = {size: 18, color: null};
        r17 = r13[7];
        r17 = r17.textSecondary;
        r15.color = r17;
        r16 = Reflect.apply(r18, r0, [r16, r15]);
      } else {
        r17 = r6.Image;
        r15 = {source: null, style: null};
        r20 = {uri: null};
        r21 = r1.iconUri;
        r20.uri = r21;
        r15.source = r20;
        r20 = r14.shareTargetIcon;
        r15.style = r20;
        r0 = void 0;
        r16 = Reflect.apply(r18, r0, [r17, r15]);
      }
      r15 = [];
      r15[0] = r16;
      r18 = r11.jsx;
      r16 = r10[11];
      r17 = r16.default;
      r16 = {style: null, numberOfLines: 1, children: null};
      r20 = r19.itemText;
      r19 = [];
      r19[0] = r20;
      r20 = r14.actionMenuText;
      r19[1] = r20;
      r16.style = r19;
      r19 = r1.label;
      r16.children = r19;
      r0 = void 0;
      r16 = Reflect.apply(r18, r0, [r17, r16]);
      r15[1] = r16;
      r5.children = r15;
      r7 = Reflect.apply(r8, r0, [r7, r5]);
      r5 = [];
      r5[0] = r7;
      r8 = r11.jsx;
      r7 = r6.Pressable;
      r6 = {style: null, hitSlop: 8, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
      r14 = r14.sharePinButton;
      r6.style = r14;
      r15 = r13[8];
      r14 = "chat.tail.pinShareTarget";
      if (r9) {
        r14 = "chat.tail.unpinShareTarget";
      }
      r14 = Reflect.apply(r15, r0, [r14]);
      r6.accessibilityLabel = r14;
      r12 = make34719(r12);
      r6.onPress = r12;
      r12 = r11.jsx;
      r11 = r10[0];
      r10 = r10[1];
      r10 = r10[14];
      r10 = Reflect.apply(r11, r0, [r10]);
      if (!(r9)) {
        r11 = r10.IconPinOutline16;
        r9 = {size: 16, color: null};
        r14 = r13[7];
        r14 = r14.textSecondary;
        r9.color = r14;
        r9 = Reflect.apply(r12, r0, [r11, r9]);
      } else {
        r11 = r10.IconPinFill16;
        r10 = {size: 16, color: null};
        r13 = r13[7];
        r13 = r13.textSecondary;
        r10.color = r13;
        r9 = Reflect.apply(r12, r0, [r11, r10]);
      }
      r6.children = r9;
      r6 = Reflect.apply(r8, r0, [r7, r6]);
      r5[1] = r6;
      r2.children = r5;
      r1 = r1.packageName;
      r1 = Reflect.apply(r4, r0, [r3, r2, r1]);
      return r1;
    }, env);
  }

  // F28226 · onPress
  function make28226(env) {
    return H.capture(function onPress() {
      const value = env[23];
      const value2 = env[24];
      value2(null);
      const value3 = env[41];
      const get_file = value.file;
      const get_presentation = value.presentation;
      value3(get_file, "share", get_presentation);
      return void 0;
    }, env);
  }

  // F28227 · onPress
  function make28227(env) {
    return H.capture(function onPress() {
      const value = env[23];
      const value2 = env[24];
      value2(null);
      const value3 = env[42];
      const get_file = value.file;
      value3(get_file);
      return void 0;
    }, env);
  }

  // F34678
  function make34678(env) {
    return H.capture(function fn34678() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r0 = r1[0];
      if (r0) {
        r1 = env.p;
        r2 = r1[28];
        r1 = env.p.p;
        r3 = r1[0];
        r1 = r1[1];
        r1 = r1[22];
        r0 = void 0;
        r1 = Reflect.apply(r3, r0, [r1]);
        r1 = r1.getPinnedShareTargets;
        r1 = Reflect.apply(r1, r0, []);
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F34679
  function make34679(env) {
    return H.capture(function fn34679() {
      return void 0;
    }, env);
  }

  // F34680
  function make34680(env) {
    return H.capture(function fn34680() {
      env[0] = false;
      return void 0;
    }, env);
  }

  // F34681
  function make34681(env) {
    return H.capture(function fn34681() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r2 = globalThis;
              r4 = H.globalValue("Object");
              r3 = r4.values;
              r0 = r1[35];
              r0 = r0.current;
              r0 = Reflect.apply(r3, r4, [r0]);
              r3 = r0;
              r4 = H.begin(r3);
              r0 = void 0;
            case 38:
              handler = -1;
              r5 = r3;
              step = H.next(r4); if (step) { r6 = step.value; } else { r4 = r6 = void 0; };
              r5 = r4;
              if (r5 === r0) { block = 72; continue; }
              handler = 65;
              r5 = H.globalValue("clearTimeout");
              r5 = Reflect.apply(r5, r0, [r6]);
              block = 38; continue;
            case 65:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 72:
              handler = -1;
              r3 = H.globalValue("Object");
              r2 = r3.values;
              r1 = r1[18];
              r1 = r1.current;
              r3 = Reflect.apply(r2, r3, [r1]);
              r1 = r3;
              r2 = H.begin(r1);
            case 103:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r4 = step.value; } else { r2 = r4 = void 0; };
              r3 = r2;
              if (r3 === r0) { block = 136; continue; }
              handler = 129;
              r3 = r4.abort;
              r3 = Reflect.apply(r3, r4, []);
              block = 103; continue;
            case 129:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 136:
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

  // F34682
  function make34682(env) {
    return H.capture(function fn34682(arg1, arg2) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[31];
      const value4 = value(value3);
      const get_setDeliverableNote = value4.setDeliverableNote;
      const value5 = env[31];
      const value6 = {tone: "error", text: null};
      value6.text = arg2;
      get_setDeliverableNote(value5, arg1, value6);
      return void 0;
    }, env);
  }

  // F34683 · onProgress
  function make34683(env) {
    return H.capture(function onProgress(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r8 = arg1;
      r7 = arg2;
      r0 = -1;
      r9 = r0;
      if (r7) {
        r1 = 0;
        r2 = r7 > r1;
        r9 = r0;
        if (r2) {
          r3 = globalThis;
          r5 = H.globalValue("Math");
          r4 = r5.min;
          r6 = H.globalValue("Math");
          r3 = r6.floor;
          r10 = r8 / r7;
          r0 = 100;
          r1 = r10 * r0;
          r3 = Reflect.apply(r3, r6, [r1]);
          r9 = Reflect.apply(r4, r5, [r0, r3]);
        }
      }
      r3 = env;
      r4 = env.p;
      r5 = r4[16];
      r10 = r5.current;
      r3 = r3[0];
      r6 = r3.path;
      r6 = r10[r6];
      if (!(r6 === r9)) {
        r6 = r5.current;
        r5 = r3.path;
        r6[r5] = r9;
        r5 = env.p.p;
        r6 = r5[0];
        r5 = r5[1];
        r5 = r5[31];
        r2 = void 0;
        r5 = Reflect.apply(r6, r2, [r5]);
        r6 = r5.setDeliverableProgress;
        r5 = r4[31];
        r4 = r3.path;
        r3 = {loaded: null, total: null};
        r3.loaded = r8;
        r3.total = r7;
        r3 = Reflect.apply(r6, r2, [r5, r4, r3]);
        return r2;
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  // F34684 · onStart
  function make34684(env) {
    return H.capture(function onStart() {
      const value = env.p.p;
      const value2 = value[0];
      const value3 = value[1];
      const value4 = value3[31];
      const value5 = value2(value4);
      const get_setDeliverableProgress = value5.setDeliverableProgress;
      const get_p = env.p;
      const value6 = get_p[31];
      const value7 = env[0];
      const get_path = value7.path;
      const value8 = {loaded: 0, total: null};
      return get_setDeliverableProgress(value6, get_path, value8);
    }, env);
  }

  // F34685 · clear
  function make34685(env) {
    return H.capture(function clear() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = env;
      r3 = env.p;
      r2 = r3[17];
      r6 = r2.current;
      r2 = r4[0];
      r5 = r2.path;
      r5 = r6[r5];
      r4 = r4[1];
      if (!(!(r5 === r4))) {
        r4 = env.p.p;
        r5 = r4[0];
        r4 = r4[1];
        r4 = r4[31];
        r1 = void 0;
        r4 = Reflect.apply(r5, r1, [r4]);
        r6 = r4.clearDeliverableProgress;
        r5 = r3[31];
        r4 = r2.path;
        r4 = Reflect.apply(r6, r1, [r5, r4]);
        r3 = r3[16];
        r3 = r3.current;
        r2 = r2.path;
        r0 = -1;
        r3[r2] = r0;
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F34686
  function make34686(env) {
    return H.capture(function fn34686(arg1, arg2, arg3, arg4, arg5) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[4] = arg5;
      scope[9] = 0;
      scope[10] = 0;
      scope[8] = 0;
      return H.generator(make37713(scope));
    }, env);
  }

  // F34687
  function make34687(env) {
    return H.capture(function fn34687(arg1, arg2, arg3, arg4, arg5) {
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

  // F34688
  function make34688(env) {
    return H.capture(function fn34688() {
      const value = env.p.p;
      const value2 = value[0];
      const value3 = value[1];
      const value4 = value3[31];
      const value5 = value2(value4);
      const get_clearDeliverableNoteIf = value5.clearDeliverableNoteIf;
      const get_p = env.p;
      const value6 = get_p[31];
      const value7 = env[0];
      const get_path = value7.path;
      get_clearDeliverableNoteIf(value6, get_path, "copied");
      return void 0;
    }, env);
  }

  // F34689
  function make34689(env) {
    return H.capture(function fn34689() {
      return void 0;
    }, env);
  }

  // F34690
  function make34690(env) {
    return H.capture(function fn34690(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env.p;
      r2 = r1[29];
      r3 = r2.current;
      r2 = env;
      r2 = r2[0];
      if (!(!(r3 === r2))) {
        r4 = arg1;
        r2 = r1[25];
        r1 = env.p.p;
        r5 = r1[0];
        r1 = r1[1];
        r3 = r1[38];
        r0 = void 0;
        r3 = Reflect.apply(r5, r0, [r3]);
        r3 = r3.orderShareTargets;
        r1 = r1[22];
        r1 = Reflect.apply(r5, r0, [r1]);
        r1 = r1.getPinnedShareTargets;
        r1 = Reflect.apply(r1, r0, []);
        r1 = Reflect.apply(r3, r0, [r4, r1]);
        r1 = Reflect.apply(r2, r0, [r1]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F34691
  function make34691(env) {
    return H.capture(function fn34691() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env.p;
      r2 = r1[29];
      r3 = r2.current;
      r2 = env;
      r2 = r2[0];
      if (!(!(r3 === r2))) {
        r2 = r1[25];
        r0 = void 0;
        r1 = [];
        r1 = Reflect.apply(r2, r0, [r1]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F34692
  function make34692(env) {
    return H.capture(function fn34692() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env.p;
      r3 = r2[29];
      r4 = r3.current;
      r3 = env;
      r3 = r3[0];
      if (!(!(r4 === r3))) {
        r2 = r2[26];
        r1 = false;
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, [r1]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F34693
  function make34693(env) {
    return H.capture(function fn34693(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make37714(scope));
    }, env);
  }

  // F34694
  function make34694(env) {
    return H.capture(function fn34694(arg1) {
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

  // F34695
  function make34695(env) {
    return H.capture(function fn34695(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[5] = 0;
      scope[6] = 0;
      return H.generator(make37715(scope));
    }, env);
  }

  // F34696
  function make34696(env) {
    return H.capture(function fn34696(arg1, arg2, arg3) {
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

  // F34697
  function make34697(env) {
    return H.capture(function fn34697(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make37716(scope));
    }, env);
  }

  // F34698
  function make34698(env) {
    return H.capture(function fn34698(arg1, arg2) {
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

  // F34699
  function make34699(env) {
    return H.capture(function fn34699(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      return H.generator(make37717(scope));
    }, env);
  }

  // F34700
  function make34700(env) {
    return H.capture(function fn34700(arg1, arg2, arg3) {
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

  // F34701
  function make34701(env) {
    return H.capture(function fn34701(arg1, arg2) {
      const get_p = env.p;
      const value = get_p[0];
      const get_respondActionCard = value.respondActionCard;
      const value2 = get_p[31];
      const value3 = env[0];
      const get_cardId = value3.cardId;
      return Reflect.apply(get_respondActionCard, value, [value2, get_cardId, arg1, arg2]);
    }, env);
  }

  // F34702
  function make34702(env) {
    return H.capture(function fn34702() {
      const get_p = env.p;
      const value = get_p[2];
      const value2 = env[0];
      return value(value2);
    }, env);
  }

  // F34703 · style
  function make34703(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p;
      r2 = r0[20];
      r3 = r2.card;
      r0 = [];
      r0[0] = r3;
      r3 = {borderColor: null, backgroundColor: null};
      r4 = env;
      r4 = r4[7];
      r5 = r4.border;
      r3.borderColor = r5;
      r4 = r4.cardBg;
      r3.backgroundColor = r4;
      r0[1] = r3;
      if (r1) {
        r1 = r2.pressed;
      }
      r0[2] = r1;
      return r0;
    }, env);
  }

  // F34704 · onPress
  function make34704(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[2];
      const value2 = env[0];
      return value(value2);
    }, env);
  }

  // F34705 · style
  function make34705(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p;
      r2 = r0[20];
      r3 = r2.openButton;
      r0 = [];
      r0[0] = r3;
      r3 = {borderColor: null};
      r4 = env;
      r4 = r4[7];
      r4 = r4.border;
      r3.borderColor = r4;
      r0[1] = r3;
      if (r1) {
        r1 = r2.pressed;
      }
      r0[2] = r1;
      return r0;
    }, env);
  }

  // F34706
  function make34706(env) {
    return H.capture(function fn34706() {
      const get_p = env.p;
      const value = get_p[5];
      const value2 = env[0];
      return value(value2);
    }, env);
  }

  // F34707 · style
  function make34707(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p;
      r2 = r0[20];
      r3 = r2.card;
      r0 = [];
      r0[0] = r3;
      r3 = {borderColor: null, backgroundColor: null};
      r4 = env;
      r4 = r4[7];
      r5 = r4.border;
      r3.borderColor = r5;
      r4 = r4.cardBg;
      r3.backgroundColor = r4;
      r0[1] = r3;
      if (r1) {
        r1 = r2.pressed;
      }
      r0[2] = r1;
      return r0;
    }, env);
  }

  // F34708 · onPress
  function make34708(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = env;
      r1 = env.p;
      r2 = r1[10];
      r0 = r3[1];
      r1 = null;
      if (!(r0)) {
        r3 = r3[0];
        r1 = r3.id;
      }
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F34709 · style
  function make34709(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p;
      r2 = r0[20];
      r3 = r2.card;
      r0 = [];
      r0[0] = r3;
      r3 = {borderColor: null, backgroundColor: null};
      r4 = env;
      r4 = r4[7];
      r5 = r4.border;
      r3.borderColor = r5;
      r4 = r4.cardBg;
      r3.backgroundColor = r4;
      r0[1] = r3;
      if (r1) {
        r1 = r2.pressed;
      }
      r0[2] = r1;
      return r0;
    }, env);
  }

  // F34710 · outlistExtraRowOf
  function make34710(env) {
    return H.capture(function outlistExtraRowOf(arg1) {
    }, env);
  }

  // F34711
  function make34711(env) {
    return H.capture(function fn34711(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r27 = H.scope(env);
            r6 = arg1;
            r27[0] = r6;
            r14 = env.p.p;
            r24 = r14[0];
            r23 = r14[1];
            r8 = r23[31];
            r2 = void 0;
            r8 = Reflect.apply(r24, r2, [r8]);
            r9 = r8.deliverableActionOf;
            r11 = env.p;
            r34 = r11[31];
            r8 = r6.path;
            r8 = Reflect.apply(r9, r2, [r34, r8]);
            r28 = r8.busy;
            r27[1] = r28;
            r32 = r8.note;
            r41 = r8.progress;
            r8 = r23[34];
            r8 = Reflect.apply(r24, r2, [r8]);
            r9 = r8.deliverableOpenable;
            r8 = r6.kind;
            r9 = Reflect.apply(r9, r2, [r8]);
            r8 = r11[3];
            r10 = r7[0];
            r16 = r10.id;
            r15 = r6.path;
            r25 = globalThis;
            r12 = H.globalValue("HermesInternal");
            r13 = r12.concat;
            r12 = "::";
            r30 = "";
            r12 = Reflect.apply(r13, r30, [r16, r12, r15]);
            r27[2] = r12;
            r12 = r23[34];
            r12 = Reflect.apply(r24, r2, [r12]);
            r13 = r12.deliverableVersionOf;
            r18 = r7[6];
            r12 = r6.path;
            r46 = Reflect.apply(r13, r2, [r18, r12]);
            r27[3] = r46;
            r1 = 0;
            if (r46 > r1) { block = 203; continue; }
            r12 = [];
            block = 241; continue;
          case 203:
            r13 = r23[34];
            r13 = Reflect.apply(r24, r2, [r13]);
            r17 = r13.deliverableVersionMenu;
            r51 = r6.path;
            r50 = r10.turn;
            r49 = r11[8];
            r53 = void 0;
            r52 = r18;
            r12 = Reflect.apply(r17, r53, [r52, r51, r50, r49]);
          case 241:
            r27[4] = r12;
            r12 = r23[34];
            r12 = Reflect.apply(r24, r2, [r12]);
            r16 = r12.deliverableNewerVersions;
            r15 = r10.newerVersions;
            r13 = r6.path;
            r12 = r10.turn;
            r12 = Reflect.apply(r16, r2, [r15, r13, r12]);
            r36 = [];
            if (!(r12 > r1)) { block = 325; continue; }
            r13 = r36.push;
            r16 = r11[8];
            r15 = {n: null};
            r15.n = r12;
            r12 = "outlist.newerVersions";
            r12 = Reflect.apply(r16, r2, [r12, r15]);
            r12 = Reflect.apply(r13, r36, [r12]);
          case 325:
            r12 = r11[15];
            r20 = null;
            if (r12 === r20) { block = 417; continue; }
            if (r34 === r30) { block = 417; continue; }
            r12 = r23[42];
            r12 = Reflect.apply(r24, r2, [r12]);
            r13 = r12.cachedEntry;
            r12 = r23[43];
            r12 = Reflect.apply(r24, r2, [r12]);
            r16 = r12.deliverableCacheKey;
            r15 = r7[5];
            r12 = r6.path;
            r12 = Reflect.apply(r16, r2, [r34, r15, r12]);
            r12 = Reflect.apply(r13, r2, [r12]);
            if (r12 === r2) { block = 417; continue; }
            r13 = r36.push;
            r15 = r11[8];
            r12 = "chat.tail.localCached";
            r12 = Reflect.apply(r15, r2, [r12]);
            r12 = Reflect.apply(r13, r36, [r12]);
          case 417:
            r15 = r10.turn;
            r10 = {path: null, name: null};
            r12 = r6.path;
            r10.path = r12;
            r12 = r6.name;
            r10.name = r12;
            if (typeof r15 === "number") { block = 458; continue; }
            r12 = {};
            block = 478; continue;
          case 458:
            r13 = {turn: null};
            r0 = 1;
            r15 = r15 + r0;
            r13.turn = r15;
            r12 = r13;
          case 478:
            r52 = r10;
            r51 = r12;
            r12 = H.spread(r52, r51);
            r12 = r6.size;
            if (typeof r12 === "number") { block = 505; continue; }
            r12 = {};
            block = 523; continue;
          case 505:
            r13 = {size: null};
            r15 = r6.size;
            r13.size = r15;
            r12 = r13;
          case 523:
            r52 = r10;
            r51 = r12;
            r12 = H.spread(r52, r51);
            r27[5] = r10;
            r16 = r11[33];
            r21 = r16;
            if (!r21) { block = 572; continue; }
            r10 = r11[32];
            r13 = r10.files;
            r12 = r13.some;
            r10 = make37720(r27);
            r21 = Reflect.apply(r12, r13, [r10]);
          case 572:
            r4 = r8 !== r2;
            r8 = r14[12];
            r12 = r8.jsxs;
            r8 = r14[4];
            r10 = r8.Pressable;
            if (r16) { block = 647; continue; }
            r8 = "bookmark";
            if (r28 === r8) { block = 640; continue; }
            r8 = void 0;
            r9 = r9;
            r8 = void 0;
            if (!r4) { block = 638; continue; }
            r9 = "open";
            if (r28 === r9) { block = 630; continue; }
            r9 = make37724(r27);
            block = 635; continue;
          case 630:
            r9 = make37723(r27);
          case 635:
            r8 = r9;
          case 638:
            block = 645; continue;
          case 640:
            r8 = make37722(r27);
          case 645:
            block = 652; continue;
          case 647:
            r8 = make37721(r27);
          case 652:
            r9 = {onPress: null, onLongPress: null, delayLongPress: 350, accessibilityState: null, style: null, children: null};
            r9.onPress = r8;
            r8 = void 0;
            if (r16) { block = 676; continue; }
            r8 = make37725(r27);
          case 676:
            r9.onLongPress = r8;
            r8 = void 0;
            if (!r16) { block = 698; continue; }
            r13 = {selected: null};
            r13.selected = r21;
            r8 = r13;
          case 698:
            r9.accessibilityState = r8;
            r8 = r14[20];
            r13 = r8.fileRow;
            r8 = [];
            r8[0] = r13;
            r13 = r7[4];
            r8[1] = r13;
            r18 = r11[7];
            if (r21) { block = 745; continue; }
            r17 = r18.border;
            r26 = r18;
            block = 753; continue;
          case 745:
            r17 = r18.accent;
            r26 = r18;
          case 753:
            r15 = {borderColor: null, backgroundColor: null};
            r15.borderColor = r17;
            r17 = r26.cardBg;
            r15.backgroundColor = r17;
            r8[2] = r15;
            r9.style = r8;
            r8 = r11[48];
            if (r16) { block = 815; continue; }
            r19 = r14[18];
            r18 = r6.kind;
            r17 = r26.accent;
            r15 = r6.name;
            r18 = Reflect.apply(r19, r2, [r18, r17, r15]);
            block = 883; continue;
          case 815:
            r15 = r14[12];
            r19 = r15.jsx;
            r15 = r23[44];
            r15 = Reflect.apply(r24, r2, [r15]);
            r17 = r15.DrawerSelectBox;
            r15 = {checked: null, palette: null};
            r15.checked = r21;
            r21 = {primary: null, tertiary: null};
            r22 = r26.accent;
            r21.primary = r22;
            r22 = r26.textMuted;
            r21.tertiary = r22;
            r15.palette = r21;
            r18 = Reflect.apply(r19, r2, [r17, r15]);
          case 883:
            if (typeof r8 === "function") { block = 901; continue; }
            r52 = "Trying to call a non-function";
            r8 = H.invalid(r52);
          case 901:
            r8 = r11.p;
            r15 = r8[12];
            r17 = r15.jsx;
            r15 = r8[4];
            r15 = r15.View;
            r8 = r8[20];
            r8 = r8.leading;
            r19 = [];
            r19[0] = r8;
            r8 = {borderColor: null};
            r21 = r26.border;
            r8.borderColor = r21;
            r19[1] = r8;
            r21 = {backgroundColor: null};
            r8 = r26.innerBlockBg;
            r21.backgroundColor = r8;
            r8 = {style: null, children: null};
            r19[2] = r21;
            r8.style = r19;
            r8.children = r18;
            r15 = Reflect.apply(r17, r2, [r15, r8]);
            r8 = [];
            r8[0] = r15;
            r15 = r14[12];
            r18 = r15.jsxs;
            r15 = r14[4];
            r17 = r15.View;
            r15 = {style: null, children: null};
            r19 = r14[20];
            r19 = r19.body;
            r15.style = r19;
            r19 = r14[12];
            r29 = r19.jsxs;
            r19 = r14[4];
            r21 = r19.View;
            r19 = {style: null, children: null};
            r22 = r14[20];
            r22 = r22.fileTitleRow;
            r19.style = r22;
            r22 = r14[12];
            r35 = r22.jsx;
            r22 = r14[11];
            r33 = r22.default;
            r31 = {style: null, numberOfLines: 1, ellipsizeMode: "middle", children: null};
            r37 = r14[20];
            r38 = r37.title;
            r37 = [];
            r37[0] = r38;
            r38 = r14[20];
            r38 = r38.fileTitle;
            r37[1] = r38;
            r38 = {color: null};
            r39 = r26.text;
            r38.color = r39;
            r37[2] = r38;
            r31.style = r37;
            r37 = r6.name;
            r31.children = r37;
            r33 = Reflect.apply(r35, r2, [r33, r31]);
            r31 = [];
            r31[0] = r33;
            r3 = r46 > r1;
            r33 = null;
            if (!r3) { block = 1389; continue; }
            r35 = r14[12];
            r38 = r35.jsx;
            r35 = r14[4];
            r37 = r35.Pressable;
            r35 = {onPress: null, hitSlop: null, style: null, accessibilityRole: "button", accessibilityLabel: null, children: null};
            r39 = make37726(r27);
            r35.onPress = r39;
            r39 = {top: 10, bottom: 10, left: 8, right: 8};
            r35.hitSlop = r39;
            r39 = make37727(r14);
            r35.style = r39;
            r45 = r11[8];
            r39 = {n: null};
            r39.n = r46;
            r44 = "versions.badge";
            r39 = Reflect.apply(r45, r2, [r44, r39]);
            r35.accessibilityLabel = r39;
            r39 = r14[12];
            r42 = r39.jsx;
            r40 = r22.default;
            r39 = {style: null, numberOfLines: 1, children: null};
            r43 = r14[20];
            r47 = r43.meta;
            r43 = [];
            r43[0] = r47;
            r47 = {color: null};
            r48 = r26.textMuted;
            r47.color = r48;
            r43[1] = r47;
            r39.style = r43;
            r43 = {n: null};
            r43.n = r46;
            r43 = Reflect.apply(r45, r2, [r44, r43]);
            r39.children = r43;
            r39 = Reflect.apply(r42, r2, [r40, r39]);
            r35.children = r39;
            r33 = Reflect.apply(r38, r2, [r37, r35]);
          case 1389:
            r31[1] = r33;
            r35 = r11[0];
            r33 = null;
            if (r35 === r2) { block = 1648; continue; }
            r33 = null;
            if (r34 === r30) { block = 1648; continue; }
            r35 = r6.kind;
            r34 = "video";
            if (r35 === r34) { block = 1446; continue; }
            r35 = r6.kind;
            r34 = "audio";
            r33 = null;
            if (!(r35 === r34)) { block = 1648; continue; }
          case 1446:
            r34 = r14[12];
            r37 = r34.jsx;
            r34 = r14[4];
            r35 = r34.Pressable;
            r34 = {onPress: null, disabled: null, hitSlop: null, style: null, accessibilityRole: "button", accessibilityLabel: null, children: null};
            r38 = make37728(r27);
            r34.onPress = r38;
            r3 = r28 !== r2;
            r34.disabled = r3;
            r38 = {top: 10, bottom: 10, left: 8, right: 8};
            r34.hitSlop = r38;
            r38 = make37729(r27);
            r34.style = r38;
            r43 = r11[8];
            r42 = "media.action.captions";
            r44 = Reflect.apply(r43, r2, [r42]);
            r40 = r6.name;
            r38 = H.globalValue("HermesInternal");
            r39 = r38.concat;
            r38 = " · ";
            r38 = Reflect.apply(r39, r30, [r44, r38, r40]);
            r34.accessibilityLabel = r38;
            r38 = r14[12];
            r40 = r38.jsx;
            r39 = r22.default;
            r38 = {style: null, numberOfLines: 1, children: null};
            r44 = r14[20];
            r45 = r44.meta;
            r44 = [];
            r44[0] = r45;
            r45 = {color: null};
            r46 = r26.textMuted;
            r45.color = r46;
            r44[1] = r45;
            r38.style = r44;
            r42 = Reflect.apply(r43, r2, [r42]);
            r38.children = r42;
            r38 = Reflect.apply(r40, r2, [r39, r38]);
            r34.children = r38;
            r33 = Reflect.apply(r37, r2, [r35, r34]);
          case 1648:
            r31[2] = r33;
            r19.children = r31;
            r21 = Reflect.apply(r29, r2, [r21, r19]);
            r19 = [];
            r19[0] = r21;
            r29 = r36.length;
            r21 = null;
            if (r29 === r1) { block = 1770; continue; }
            r29 = r14[12];
            r33 = r29.jsx;
            r31 = r22.default;
            r29 = {style: null, numberOfLines: 1, children: null};
            r34 = r14[20];
            r35 = r34.meta;
            r34 = [];
            r34[0] = r35;
            r35 = {color: null};
            r37 = r26.textMuted;
            r35.color = r37;
            r34[1] = r35;
            r29.style = r34;
            r35 = r36.join;
            r34 = " · ";
            r34 = Reflect.apply(r35, r36, [r34]);
            r29.children = r34;
            r21 = Reflect.apply(r33, r2, [r31, r29]);
          case 1770:
            r19[1] = r21;
            r29 = r14[12];
            if (r32) { block = 2312; continue; }
            if (r41) { block = 1868; continue; }
            r33 = r29.jsx;
            r31 = r22.default;
            r21 = {style: null, numberOfLines: 1, children: null};
            r34 = r14[20];
            r35 = r34.meta;
            r34 = [];
            r34[0] = r35;
            r35 = {color: null};
            r36 = r26.textMuted;
            r35.color = r36;
            r34[1] = r35;
            r21.style = r34;
            r34 = r6.detail;
            r21.children = r34;
            r21 = Reflect.apply(r33, r2, [r31, r21]);
            block = 2310; continue;
          case 1868:
            r34 = r29.jsxs;
            r31 = r14[4];
            r33 = r31.View;
            r31 = {style: null, accessibilityRole: "progressbar", accessibilityLabel: null, accessibilityValue: null, children: null};
            r35 = r14[20];
            r35 = r35.progressRow;
            r31.style = r35;
            r35 = "bookmark";
            if (r28 === r35) { block = 1948; continue; }
            r36 = r11[8];
            r37 = {name: null};
            r35 = r6.name;
            r37.name = r35;
            r35 = "chat.tail.downloadingFile";
            r35 = Reflect.apply(r36, r2, [r35, r37]);
            r40 = r36;
            block = 1964; continue;
          case 1948:
            r37 = r11[8];
            r36 = "bookmarks.action.cancel";
            r35 = Reflect.apply(r37, r2, [r36]);
            r40 = r37;
          case 1964:
            r31.accessibilityLabel = r35;
            r35 = {text: null};
            r36 = r23[45];
            r36 = Reflect.apply(r24, r2, [r36]);
            r36 = r36.percentLabelOf;
            r36 = Reflect.apply(r36, r2, [r41, r40]);
            r35.text = r36;
            r31.accessibilityValue = r35;
            r35 = r14[12];
            r37 = r35.jsx;
            r35 = r14[4];
            r36 = r35.View;
            r35 = {style: null, children: null};
            r38 = r14[20];
            r39 = r38.progressTrack;
            r38 = [];
            r38[0] = r39;
            r39 = {backgroundColor: null};
            r42 = r26.border;
            r39.backgroundColor = r42;
            r38[1] = r39;
            r35.style = r38;
            r38 = r14[12];
            r42 = r38.jsx;
            r38 = r14[4];
            r39 = r38.View;
            r38 = {style: null};
            r43 = r14[20];
            r44 = r43.progressFill;
            r43 = [];
            r43[0] = r44;
            r44 = {backgroundColor: null, width: null};
            r45 = r26.accent;
            r44.backgroundColor = r45;
            r45 = r23[45];
            r45 = Reflect.apply(r24, r2, [r45]);
            r45 = r45.progressWidthOf;
            r47 = Reflect.apply(r45, r2, [r41]);
            r45 = H.globalValue("HermesInternal");
            r46 = r45.concat;
            r45 = "%";
            r45 = Reflect.apply(r46, r30, [r47, r45]);
            r44.width = r45;
            r43[1] = r44;
            r38.style = r43;
            r38 = Reflect.apply(r42, r2, [r39, r38]);
            r35.children = r38;
            r36 = Reflect.apply(r37, r2, [r36, r35]);
            r35 = [];
            r35[0] = r36;
            r36 = r14[12];
            r38 = r36.jsx;
            r37 = r22.default;
            r36 = {style: null, children: null};
            r39 = r14[20];
            r42 = r39.progressText;
            r39 = [];
            r39[0] = r42;
            r42 = {color: null};
            r43 = r26.textMuted;
            r42.color = r43;
            r39[1] = r42;
            r36.style = r39;
            r39 = r23[45];
            r39 = Reflect.apply(r24, r2, [r39]);
            r39 = r39.percentLabelOf;
            r39 = Reflect.apply(r39, r2, [r41, r40]);
            r36.children = r39;
            r36 = Reflect.apply(r38, r2, [r37, r36]);
            r35[1] = r36;
            r31.children = r35;
            r21 = Reflect.apply(r34, r2, [r33, r31]);
          case 2310:
            block = 2409; continue;
          case 2312:
            r31 = r29.jsx;
            r29 = r22.default;
            r22 = r14[20];
            r22 = r22.meta;
            r33 = [];
            r33[0] = r22;
            r34 = r32.tone;
            r22 = "error";
            if (r34 === r22) { block = 2361; continue; }
            r35 = r26.success;
            block = 2366; continue;
          case 2361:
            r35 = r26.error;
          case 2366:
            r22 = {style: null, numberOfLines: 1, children: null};
            r34 = {color: null};
            r34.color = r35;
            r33[1] = r34;
            r22.style = r33;
            r32 = r32.text;
            r22.children = r32;
            r21 = Reflect.apply(r31, r2, [r29, r22]);
          case 2409:
            r19[2] = r21;
            r15.children = r19;
            r15 = Reflect.apply(r18, r2, [r17, r15]);
            r8[1] = r15;
            r15 = null;
            if (!r4) { block = 3110; continue; }
            r15 = null;
            if (r16) { block = 3110; continue; }
            r16 = r14[12];
            r18 = r16.jsxs;
            r16 = r14[4];
            r17 = r16.View;
            r16 = {style: null, children: null};
            r19 = r14[20];
            r21 = r19.splitGroup;
            r19 = [];
            r19[0] = r21;
            r21 = {borderColor: null};
            r22 = r26.border;
            r21.borderColor = r22;
            r19[1] = r21;
            r16.style = r19;
            r21 = r11[38];
            r22 = null;
            if (!r21) { block = 2828; continue; }
            r19 = r14[12];
            r31 = r19.jsx;
            r19 = r14[4];
            r29 = r19.Pressable;
            r32 = "save";
            r4 = r28 === r32;
            if (r4) { block = 2564; continue; }
            r19 = "bookmark";
            if (r28 === r19) { block = 2564; continue; }
            r33 = make37731(r27);
            block = 2569; continue;
          case 2564:
            r33 = make37730(r27);
          case 2569:
            r19 = {onPress: null, disabled: null, hitSlop: null, style: null, accessibilityRole: "button", accessibilityLabel: null, children: null};
            r19.onPress = r33;
            r3 = r28 !== r2;
            if (!r3) { block = 2594; continue; }
            r3 = r28 !== r32;
          case 2594:
            if (!r3) { block = 2605; continue; }
            r32 = "bookmark";
            r3 = r28 !== r32;
          case 2605:
            r19.disabled = r3;
            r32 = {top: 8, bottom: 8, left: 6, right: 6};
            r19.hitSlop = r32;
            r32 = make37732(r27);
            r19.style = r32;
            if (r4) { block = 2674; continue; }
            r32 = "bookmark";
            if (r28 === r32) { block = 2674; continue; }
            r34 = r11[8];
            r33 = {name: null};
            r32 = r6.name;
            r33.name = r32;
            r32 = "chat.tail.saveFile";
            r32 = Reflect.apply(r34, r2, [r32, r33]);
            block = 2703; continue;
          case 2674:
            r35 = r11[8];
            r34 = {name: null};
            r33 = r6.name;
            r34.name = r33;
            r33 = "chat.tail.cancelDownload";
            r32 = Reflect.apply(r35, r2, [r33, r34]);
          case 2703:
            r19.accessibilityLabel = r32;
            if (r4) { block = 2769; continue; }
            r32 = "bookmark";
            if (r28 === r32) { block = 2769; continue; }
            r32 = r14[12];
            r34 = r32.jsx;
            r32 = r23[14];
            r32 = Reflect.apply(r24, r2, [r32]);
            r33 = r32.IconDownloadOutline16;
            r32 = {size: 16, color: null};
            r35 = r26.textSecondary;
            r32.color = r35;
            r32 = Reflect.apply(r34, r2, [r33, r32]);
            block = 2818; continue;
          case 2769:
            r33 = r14[12];
            r35 = r33.jsx;
            r33 = r23[14];
            r33 = Reflect.apply(r24, r2, [r33]);
            r34 = r33.IconCloseOutline16;
            r33 = {size: 16, color: null};
            r36 = r26.textSecondary;
            r33.color = r36;
            r32 = Reflect.apply(r35, r2, [r34, r33]);
          case 2818:
            r19.children = r32;
            r22 = Reflect.apply(r31, r2, [r29, r19]);
          case 2828:
            r19 = [];
            r19[0] = r22;
            r20 = null;
            if (!r21) { block = 2912; continue; }
            r21 = r14[12];
            r29 = r21.jsx;
            r21 = r14[4];
            r22 = r21.View;
            r21 = {style: null};
            r31 = r14[20];
            r32 = r31.splitDivider;
            r31 = [];
            r31[0] = r32;
            r32 = {backgroundColor: null};
            r33 = r26.border;
            r32.backgroundColor = r33;
            r31[1] = r32;
            r21.style = r31;
            r20 = Reflect.apply(r29, r2, [r22, r21]);
          case 2912:
            r19[1] = r20;
            r20 = r14[12];
            r22 = r20.jsx;
            r20 = r14[4];
            r21 = r20.Pressable;
            r20 = {ref: null, onPress: null, disabled: null, hitSlop: null, style: null, accessibilityRole: "button", accessibilityLabel: null, children: null};
            r29 = make37733(r27);
            r20.ref = r29;
            r29 = make37734(r27);
            r20.onPress = r29;
            r4 = r28 !== r2;
            r20.disabled = r4;
            r28 = {top: 8, bottom: 8, left: 6, right: 6};
            r20.hitSlop = r28;
            r27 = make37735(r27);
            r20.style = r27;
            r28 = r11[8];
            r27 = "devices.plugin.moreActions";
            r29 = Reflect.apply(r28, r2, [r27]);
            r28 = r6.name;
            r25 = H.globalValue("HermesInternal");
            r27 = r25.concat;
            r25 = " · ";
            r25 = Reflect.apply(r27, r30, [r29, r25, r28]);
            r20.accessibilityLabel = r25;
            r25 = r14[12];
            r25 = r25.jsx;
            r23 = r23[14];
            r23 = Reflect.apply(r24, r2, [r23]);
            r24 = r23.IconChevronDownOutline14;
            r23 = {size: 14, color: null};
            r26 = r26.textSecondary;
            r23.color = r26;
            r23 = Reflect.apply(r25, r2, [r24, r23]);
            r20.children = r23;
            r20 = Reflect.apply(r22, r2, [r21, r20]);
            r19[2] = r20;
            r16.children = r19;
            r15 = Reflect.apply(r18, r2, [r17, r16]);
          case 3110:
            r8[2] = r15;
            r9.children = r8;
            r8 = r6.path;
            r10 = Reflect.apply(r12, r2, [r10, r9, r8]);
            r8 = r11[11];
            if (!r8) { block = 3155; continue; }
            r4 = r7[3];
            if (!r4) { block = 3155; continue; }
            r7 = arg2;
            r4 = r14[14];
            if (r7 >= r4) { block = 3202; continue; }
          case 3155:
            r7 = r14[12];
            r12 = r7.jsx;
            r7 = r14[3];
            r7 = r7.default;
            r9 = r7.Fragment;
            r8 = {children: null};
            r8.children = r10;
            r7 = r6.path;
            r7 = Reflect.apply(r12, r2, [r9, r8, r7]);
            return r7;
          case 3202:
            r7 = r14[12];
            r9 = r7.jsx;
            r12 = r14[5];
            r7 = r12.default;
            r8 = r7.View;
            r7 = {style: null, entering: null, children: null};
            r7.style = r13;
            r4 = r11[37];
            r11 = void 0;
            if (!r4) { block = 3268; continue; }
            r13 = r12.FadeIn;
            r12 = r13.duration;
            r4 = r14[15];
            r11 = Reflect.apply(r12, r13, [r4]);
          case 3268:
            r7.entering = r11;
            r7.children = r10;
            r6 = r6.path;
            r6 = Reflect.apply(r9, r2, [r8, r7, r6]);
            return r6;
        }
      }
    }, env);
  }

  // F34712
  function make34712(env) {
    return H.capture(function fn34712(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      r7 = env;
      r2 = r7[7];
      if (!(typeof r2 === "function")) {
        r24 = "Trying to call a non-function";
        r2 = H.invalid(r24);
      }
      r4 = arg1;
      r6 = env.p;
      r8 = H.scope(r6);
      r8[0] = r4;
      r3 = r4.kind;
      r2 = "page";
      if (!(r3 === r2)) {
        r2 = {id: null, label: null, detail: null, icon: null, onPress: null};
        r3 = r4.image;
        r3 = r3.id;
        r2.id = r3;
        r3 = r4.image;
        r3 = r3.name;
        r2.label = r3;
        r5 = r6[8];
        r3 = "artifacts.group.image";
        r0 = void 0;
        r3 = Reflect.apply(r5, r0, [r3]);
        r2.detail = r3;
        r3 = env.p.p;
        r5 = r3[12];
        r9 = r5.jsx;
        r5 = r3[0];
        r3 = r3[1];
        r3 = r3[14];
        r3 = Reflect.apply(r5, r0, [r3]);
        r5 = r3.IconImageOutline16;
        r3 = {size: 17, color: null};
        r16 = r6[7];
        r10 = r16.textMuted;
        r3.color = r10;
        r3 = Reflect.apply(r9, r0, [r5, r3]);
        r2.icon = r3;
        r3 = make37719(r8);
        r2.onPress = r3;
      } else {
        r3 = {id: null, label: null, detail: null, icon: null};
        r5 = r4.page;
        r5 = r5.id;
        r3.id = r5;
        r5 = r4.page;
        r5 = r5.title;
        r3.label = r5;
        r4 = r4.page;
        r4 = r4.url;
        r3.detail = r4;
        r4 = env.p.p;
        r5 = r4[12];
        r10 = r5.jsx;
        r5 = r4[0];
        r4 = r4[1];
        r4 = r4[14];
        r0 = void 0;
        r4 = Reflect.apply(r5, r0, [r4]);
        r9 = r4.IconGlobeOutline18;
        r5 = {size: 17, color: null};
        r4 = r6[7];
        r11 = r4.textMuted;
        r5.color = r11;
        r5 = Reflect.apply(r10, r0, [r9, r5]);
        r3.icon = r5;
        r5 = r6[6];
        if (!(r5 === r0)) {
          r5 = {onPress: null};
          r8 = make37718(r8);
          r5.onPress = r8;
        } else {
          r5 = {};
        }
        r24 = r3;
        r23 = r5;
        r5 = H.spread(r24, r23);
        r16 = r4;
        r2 = r3;
      }
      r14 = env.p.p;
      r3 = r14[12];
      r5 = r3.jsxs;
      r3 = r14[4];
      r4 = r3.Pressable;
      r3 = {onPress: null, disabled: null, style: null, accessibilityRole: null, accessibilityLabel: null, children: null};
      r8 = r2.onPress;
      r3.onPress = r8;
      r8 = r2.onPress;
      r0 = void 0;
      r1 = r8 === r0;
      r3.disabled = r1;
      r7 = make37736(r7);
      r3.style = r7;
      r8 = r2.onPress;
      r7 = "button";
      if (!(!(r8 === r0))) {
        r7 = void 0;
      }
      r3.accessibilityRole = r7;
      r7 = r2.label;
      r3.accessibilityLabel = r7;
      r7 = r6[48];
      r9 = r2.icon;
      if (!(typeof r7 === "function")) {
        r24 = "Trying to call a non-function";
        r7 = H.invalid(r24);
      }
      r6 = r6.p;
      r7 = r6[12];
      r8 = r7.jsx;
      r7 = r6[4];
      r7 = r7.View;
      r6 = r6[20];
      r6 = r6.leading;
      r10 = [];
      r10[0] = r6;
      r6 = {borderColor: null};
      r11 = r16.border;
      r6.borderColor = r11;
      r10[1] = r6;
      r6 = {style: null, children: null};
      r1 = false;
      r10[2] = r1;
      r6.style = r10;
      r6.children = r9;
      r7 = Reflect.apply(r8, r0, [r7, r6]);
      r6 = [];
      r6[0] = r7;
      r7 = r14[12];
      r9 = r7.jsxs;
      r7 = r14[4];
      r8 = r7.View;
      r7 = {style: null, children: null};
      r10 = r14[20];
      r10 = r10.body;
      r7.style = r10;
      r10 = r14[12];
      r13 = r10.jsx;
      r10 = r14[4];
      r12 = r10.View;
      r10 = {style: null, children: null};
      r11 = r14[20];
      r11 = r11.fileTitleRow;
      r10.style = r11;
      r11 = r14[12];
      r18 = r11.jsx;
      r11 = r14[11];
      r17 = r11.default;
      r15 = {style: null, numberOfLines: 1, ellipsizeMode: "middle", children: null};
      r19 = r14[20];
      r20 = r19.title;
      r19 = [];
      r19[0] = r20;
      r20 = r14[20];
      r20 = r20.fileTitle;
      r19[1] = r20;
      r20 = {color: null};
      r21 = r16.text;
      r20.color = r21;
      r19[2] = r20;
      r15.style = r19;
      r19 = r2.label;
      r15.children = r19;
      r15 = Reflect.apply(r18, r0, [r17, r15]);
      r10.children = r15;
      r12 = Reflect.apply(r13, r0, [r12, r10]);
      r10 = [];
      r10[0] = r12;
      r12 = r14[12];
      r13 = r12.jsx;
      r12 = r11.default;
      r11 = {style: null, numberOfLines: 1, children: null};
      r14 = r14[20];
      r15 = r14.meta;
      r14 = [];
      r14[0] = r15;
      r15 = {color: null};
      r16 = r16.textMuted;
      r15.color = r16;
      r14[1] = r15;
      r11.style = r14;
      r14 = r2.detail;
      r11.children = r14;
      r11 = Reflect.apply(r13, r0, [r12, r11]);
      r10[1] = r11;
      r7.children = r10;
      r7 = Reflect.apply(r9, r0, [r8, r7]);
      r6[1] = r7;
      r3.children = r6;
      r2 = r2.id;
      r2 = Reflect.apply(r5, r0, [r4, r3, r2]);
      return r2;
    }, env);
  }

  // F34713 · onPress
  function make34713(env) {
    return H.capture(function onPress() {
      const value = env[12];
      const value2 = make37737(void 0);
      return value(value2);
    }, env);
  }

  // F34714 · style
  function make34714(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env;
      r2 = r0[20];
      r3 = r2.filesToggle;
      r0 = [];
      r0[0] = r3;
      if (r1) {
        r1 = r2.pressed;
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F34715 · onCancel
  function make34715(env) {
    return H.capture(function onCancel() {
      const value = env[20];
      return value(null);
    }, env);
  }

  // F34716
  function make34716(env) {
    return H.capture(function fn34716(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r10 = env;
      r5 = H.scope(env);
      r1 = arg1;
      r5[0] = r1;
      r9 = r1.current;
      if (!(r9)) {
        r2 = r10[19];
        r3 = r2.local;
        r2 = r1.version;
        r2 = r3[r2];
        r0 = true;
        r9 = r2 === r0;
      }
      r2 = r10[19];
      r5[1] = r2;
      r11 = env.p;
      r8 = r11[12];
      r4 = r8.jsxs;
      r2 = r11[4];
      r3 = r2.Pressable;
      r2 = {onPress: null, disabled: null, style: null, children: null};
      r5 = make37738(r5);
      r2.onPress = r5;
      r5 = r10[21];
      r2.disabled = r5;
      r13 = r10[34];
      r5 = r13.item;
      r2.style = r5;
      r12 = r8.jsx;
      r7 = r11[11];
      r6 = r7.default;
      r5 = {style: null, children: null};
      r13 = r13.itemText;
      r5.style = r13;
      r13 = r1.label;
      r5.children = r13;
      r0 = void 0;
      r6 = Reflect.apply(r12, r0, [r6, r5]);
      r5 = [];
      r5[0] = r6;
      r6 = null;
      if (!(r9)) {
        r9 = r8.jsx;
        r8 = r7.default;
        r7 = {style: null, numberOfLines: 2, children: null};
        r11 = r11[20];
        r12 = r11.meta;
        r11 = [];
        r11[0] = r12;
        r12 = {color: null};
        r13 = r10[7];
        r13 = r13.textMuted;
        r12.color = r13;
        r11[1] = r12;
        r7.style = r11;
        r11 = r10[8];
        r10 = "versions.menu.missing";
        r10 = Reflect.apply(r11, r0, [r10]);
        r7.children = r10;
        r6 = Reflect.apply(r9, r0, [r8, r7]);
      }
      r5[1] = r6;
      r2.children = r5;
      r1 = r1.version;
      r1 = Reflect.apply(r4, r0, [r3, r2, r1]);
      return r1;
    }, env);
  }

  // F34717 · onPress
  function make34717(env) {
    return H.capture(function onPress() {
      const value = env[20];
      return value(null);
    }, env);
  }

  // F34718 · onPress
  function make34718(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[23];
      const value2 = get_p[24];
      value2(null);
      const value3 = get_p[41];
      const get_file = value.file;
      const get_presentation = value.presentation;
      const value4 = env[0];
      const get_packageName = value4.packageName;
      value3(get_file, "share", get_presentation, void 0, get_packageName);
      return void 0;
    }, env);
  }

  // F34719 · onPress
  function make34719(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[44];
      const value2 = env[0];
      const get_packageName = value2.packageName;
      value(get_packageName);
      return void 0;
    }, env);
  }

  // F37713 · ?anon_0_
  function make37713(env) {
    return H.capture(function fn37713(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, r67, r68, r69;
      var r70, r71, r72, r73, r74, r75, r76;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[10];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 5539; continue; }
              r0 = arg2;
              r3 = arg1;
              r46 = r2;
              r7 = 3;
              r45 = 9;
              r5 = 1;
              r44 = 0;
              r43 = void 0;
              r42 = "chat.tail.offlineNetwork";
              r41 = "chat.tail.offlineDevice";
              r40 = "network";
              r39 = "";
              r38 = 4;
              r37 = "media.captions.empty";
              r35 = "share";
              r34 = 5;
              r33 = "save";
              r32 = "bookmark";
              r31 = "chat.tail.cannotOpen";
              r30 = "open";
              r29 = globalThis;
              r28 = "captions";
              r27 = null;
              r26 = env.p;
              r25 = r26.p;
              r24 = "chat.tail.downloadCancelled";
              r23 = "chat.tail.fetchFailed";
              r22 = "AbortError";
              r21 = ":";
              r20 = "file:";
              r19 = 6;
              r18 = 7;
              r17 = 12;
              r16 = 10;
              r15 = 8;
              r14 = "bookmarks.action.saved";
              r13 = "empty";
              r12 = "chat.tail.savedToPhone";
              r11 = 2400;
              r10 = "unsupported";
              r9 = "image";
              r8 = 11;
              if (r46 === r7) { block = 5505; continue; }
            case 176:
              handler = 5444;
              r2 = r4;
              r1[10] = r4;
              r46 = r1[9];
              switch (r46) {
                case 0: block = 3462; break;
                case 1: block = 3415; break;
                case 2: block = 3313; break;
                case 3: block = 2622; break;
                case 4: block = 2484; break;
                case 5: block = 1393; break;
                case 6: block = 1150; break;
                case 7: block = 875; break;
                case 8: block = 559; break;
                case 9: block = 469; break;
                case 10: block = 337; break;
                case 11: block = 205; break;
                default: block = 5192;
              }
              continue;
            case 205:
              handler = 5444;
              if (r3 === r5) { block = 328; continue; }
              if (!(r3 === r4)) { block = 5207; continue; }
              r1[8] = r44;
              r46 = r1[5];
              r48 = r1[6];
              r47 = r48.p;
              r49 = r47[18];
              r50 = r49.current;
              r49 = r46[0];
              r49 = r49.path;
              r49 = delete r50[r49];
              r48 = r48.p.p;
              r49 = r48[0];
              r48 = r48[1];
              r48 = r48[31];
              r48 = Reflect.apply(r49, r43, [r48]);
              r49 = r48.endDeliverableAction;
              r48 = r47[31];
              r47 = r46[0];
              r47 = r47.path;
              r47 = Reflect.apply(r49, r43, [r48, r47]);
              r46 = r46[10];
              r46 = Reflect.apply(r46, r43, []);
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r46 = {value: null, done: true};
              r46.value = r0;
              return r46;
            case 328:
              handler = 5444;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 337:
              handler = 5444;
              if (r3 === r5) { block = 460; continue; }
              if (!(r3 === r4)) { block = 5207; continue; }
              r1[8] = r44;
              r46 = r1[5];
              r48 = r1[6];
              r47 = r48.p;
              r49 = r47[18];
              r50 = r49.current;
              r49 = r46[0];
              r49 = r49.path;
              r49 = delete r50[r49];
              r48 = r48.p.p;
              r49 = r48[0];
              r48 = r48[1];
              r48 = r48[31];
              r48 = Reflect.apply(r49, r43, [r48]);
              r49 = r48.endDeliverableAction;
              r48 = r47[31];
              r47 = r46[0];
              r47 = r47.path;
              r47 = Reflect.apply(r49, r43, [r48, r47]);
              r46 = r46[10];
              r46 = Reflect.apply(r46, r43, []);
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r46 = {value: null, done: true};
              r46.value = r0;
              return r46;
            case 460:
              handler = 5444;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 469:
              handler = 5444;
              r46 = r1[5];
              r47 = r1[6];
              r1[8] = r4;
              r47 = r47.p.p;
              r48 = r47[0];
              r47 = r47[1];
              r47 = r47[29];
              r47 = Reflect.apply(r48, r43, [r47]);
              r48 = r47.shareFileToOtherApp;
              r47 = r46[13];
              r47 = r47.path;
              r46 = r46[0];
              r46 = r46.name;
              r47 = Reflect.apply(r48, r43, [r47, r46]);
              r1[9] = r8;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r46 = {value: null, done: false};
              r46.value = r47;
              return r46;
            case 559:
              handler = 5444;
              if (r3 === r5) { block = 866; continue; }
              if (r3 === r4) { block = 754; continue; }
              r46 = r1[5];
              r46[17] = r0;
              r46 = r46[17];
              r46 = r46.type;
              if (r46 === r9) { block = 701; continue; }
              r46 = r1[5];
              r46 = r46[17];
              r46 = r46.type;
              if (!(r46 === r10)) { block = 5207; continue; }
              r46 = r1[5];
              r47 = r1[6];
              r48 = r47.p.p;
              r49 = r48[0];
              r48 = r48[1];
              r48 = r48[31];
              r48 = Reflect.apply(r49, r43, [r48]);
              r49 = r48.setDeliverableNote;
              r50 = r47.p;
              r48 = r50[31];
              r46 = r46[0];
              r47 = r46.path;
              r46 = {tone: "error", text: null};
              r50 = r50[8];
              r50 = Reflect.apply(r50, r43, [r31]);
              r46.text = r50;
              r46 = Reflect.apply(r49, r43, [r48, r47, r46]);
              block = 5207; continue;
            case 701:
              handler = 5444;
              r46 = r1[5];
              r47 = r1[6];
              r47 = r47.p;
              r49 = r47[36];
              r47 = r46[17];
              r68 = r47.uri;
              r47 = r46[0];
              r67 = r47.name;
              r64 = r46[14];
              r69 = void 0;
              r66 = void 0;
              r65 = void 0;
              r46 = Reflect.apply(r49, r69, [r68, r67, r66, r65, r64]);
              block = 5207; continue;
            case 754:
              handler = 5444;
              r1[8] = r44;
              r46 = r1[5];
              r48 = r1[6];
              r47 = r48.p;
              r49 = r47[18];
              r50 = r49.current;
              r49 = r46[0];
              r49 = r49.path;
              r49 = delete r50[r49];
              r48 = r48.p.p;
              r49 = r48[0];
              r48 = r48[1];
              r48 = r48[31];
              r48 = Reflect.apply(r49, r43, [r48]);
              r49 = r48.endDeliverableAction;
              r48 = r47[31];
              r47 = r46[0];
              r47 = r47.path;
              r47 = Reflect.apply(r49, r43, [r48, r47]);
              r46 = r46[10];
              r46 = Reflect.apply(r46, r43, []);
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r46 = {value: null, done: true};
              r46.value = r0;
              return r46;
            case 866:
              handler = 5444;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 875:
              handler = 5444;
              if (r3 === r5) { block = 1141; continue; }
              if (r3 === r4) { block = 1029; continue; }
              r46 = r1[5];
              r46[16] = r0;
              r47 = r46[16];
              if (!r47) { block = 5207; continue; }
              r47 = r1[6];
              r48 = r47.p.p;
              r49 = r48[0];
              r48 = r48[1];
              r48 = r48[31];
              r48 = Reflect.apply(r49, r43, [r48]);
              r51 = r48.setDeliverableNote;
              r47 = r47.p;
              r50 = r47[31];
              r48 = r46[0];
              r49 = r48.path;
              r48 = {tone: "saved", text: null};
              r52 = r47[8];
              r52 = Reflect.apply(r52, r43, [r12]);
              r48.text = r52;
              r48 = Reflect.apply(r51, r43, [r50, r49, r48]);
              r47 = r47[35];
              r48 = r47.current;
              r47 = r46[0];
              r47 = r47.path;
              r49 = H.globalValue("setTimeout");
              r46 = make38676(r46);
              r46 = Reflect.apply(r49, r43, [r46, r11]);
              r48[r47] = r46;
              block = 5207; continue;
            case 1029:
              handler = 5444;
              r1[8] = r44;
              r46 = r1[5];
              r48 = r1[6];
              r47 = r48.p;
              r49 = r47[18];
              r50 = r49.current;
              r49 = r46[0];
              r49 = r49.path;
              r49 = delete r50[r49];
              r48 = r48.p.p;
              r49 = r48[0];
              r48 = r48[1];
              r48 = r48[31];
              r48 = Reflect.apply(r49, r43, [r48]);
              r49 = r48.endDeliverableAction;
              r48 = r47[31];
              r47 = r46[0];
              r47 = r47.path;
              r47 = Reflect.apply(r49, r43, [r48, r47]);
              r46 = r46[10];
              r46 = Reflect.apply(r46, r43, []);
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r46 = {value: null, done: true};
              r46.value = r0;
              return r46;
            case 1141:
              handler = 5444;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 1150:
              handler = 5444;
              if (r3 === r5) { block = 1384; continue; }
              if (r3 === r4) { block = 1272; continue; }
              r46 = r1[5];
              r46[15] = r0;
              r46 = r46[15];
              r46 = r46.status;
              if (r46 === r13) { block = 5207; continue; }
              r46 = r1[5];
              r47 = r1[6];
              r48 = r47.p.p;
              r49 = r48[0];
              r48 = r48[1];
              r48 = r48[31];
              r48 = Reflect.apply(r49, r43, [r48]);
              r49 = r48.setDeliverableNote;
              r50 = r47.p;
              r48 = r50[31];
              r46 = r46[0];
              r47 = r46.path;
              r46 = {tone: "saved", text: null};
              r50 = r50[8];
              r50 = Reflect.apply(r50, r43, [r14]);
              r46.text = r50;
              r46 = Reflect.apply(r49, r43, [r48, r47, r46]);
              block = 5207; continue;
            case 1272:
              handler = 5444;
              r1[8] = r44;
              r46 = r1[5];
              r48 = r1[6];
              r47 = r48.p;
              r49 = r47[18];
              r50 = r49.current;
              r49 = r46[0];
              r49 = r49.path;
              r49 = delete r50[r49];
              r48 = r48.p.p;
              r49 = r48[0];
              r48 = r48[1];
              r48 = r48[31];
              r48 = Reflect.apply(r49, r43, [r48]);
              r49 = r48.endDeliverableAction;
              r48 = r47[31];
              r47 = r46[0];
              r47 = r47.path;
              r47 = Reflect.apply(r49, r43, [r48, r47]);
              r46 = r46[10];
              r46 = Reflect.apply(r46, r43, []);
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r46 = {value: null, done: true};
              r46.value = r0;
              return r46;
            case 1384:
              handler = 5444;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 1393:
              handler = 5444;
              if (r3 === r5) { block = 2475; continue; }
              if (r3 === r4) { block = 2363; continue; }
              r47 = r1[5];
              r46 = r1[6];
              r47[13] = r0;
              r46 = r46.p;
              r48 = r46[1];
              r46 = void 0;
              if (!r48) { block = 1497; continue; }
              r47 = {};
              r68 = r47;
              r67 = r48;
              r49 = H.spread(r68, r67);
              r48 = r48.messageId;
              if (r48) { block = 1488; continue; }
              r49 = r1[5];
              r51 = r49[2];
              r49 = r49[0];
              r50 = r49.path;
              r49 = H.globalValue("HermesInternal");
              r49 = r49.concat;
              r48 = Reflect.apply(r49, r20, [r51, r21, r50]);
            case 1488:
              handler = 5444;
              H.own(r47, "messageId", r48);
              r46 = r47;
            case 1497:
              handler = 5444;
              r49 = r1[5];
              r49[14] = r46;
              r46 = r49[1];
              if (r46 === r32) { block = 1996; continue; }
              r46 = r49[1];
              if (r46 === r33) { block = 1861; continue; }
              r46 = r49[1];
              if (r46 === r35) { block = 1634; continue; }
              r46 = r1[6];
              r47 = r46.p.p;
              r48 = r47[0];
              r47 = r47[1];
              r47 = r47[30];
              r47 = Reflect.apply(r48, r43, [r47]);
              r53 = r47.openDeliverableFile;
              r68 = r49[0];
              r67 = r49[13];
              r46 = r46.p;
              r66 = r46[8];
              r65 = r46[4];
              r46 = r49[11];
              r63 = r46.signal;
              r62 = r49[14];
              r69 = void 0;
              r64 = void 0;
              r47 = Reflect.apply(r53, r69, [r68, r67, r66, r65, r64, r63, r62]);
              r1[9] = r15;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r46 = {value: null, done: false};
              r46.value = r47;
              return r46;
            case 1634:
              handler = 5444;
              r46 = r49[4];
              if (r46 === r43) { block = 1680; continue; }
              r46 = r1[6];
              r46 = r46.p.p;
              r47 = r46[0];
              r46 = r46[1];
              r46 = r46[29];
              r46 = Reflect.apply(r47, r43, [r46]);
              r46 = r46.canShareFileToApp;
              r46 = Reflect.apply(r46, r43, []);
              if (r46) { block = 1766; continue; }
            case 1680:
              handler = 5444;
              r46 = r1[5];
              r47 = r1[6];
              r47 = r47.p.p;
              r48 = r47[0];
              r47 = r47[1];
              r47 = r47[29];
              r47 = Reflect.apply(r48, r43, [r47]);
              r48 = r47.shareFileToOtherApp;
              r47 = r46[13];
              r47 = r47.path;
              r46 = r46[0];
              r46 = r46.name;
              r47 = Reflect.apply(r48, r43, [r47, r46]);
              r1[9] = r16;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r46 = {value: null, done: false};
              r46.value = r47;
              return r46;
            case 1766:
              handler = 5444;
              r46 = r1[5];
              r47 = r1[6];
              r1[8] = r7;
              r47 = r47.p.p;
              r48 = r47[0];
              r47 = r47[1];
              r47 = r47[29];
              r47 = Reflect.apply(r48, r43, [r47]);
              r50 = r47.shareFileToApp;
              r47 = r46[13];
              r48 = r47.path;
              r47 = r46[4];
              r46 = r46[0];
              r46 = r46.name;
              r47 = Reflect.apply(r50, r43, [r48, r47, r46]);
              r1[9] = r17;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r46 = {value: null, done: false};
              r46.value = r47;
              return r46;
            case 1861:
              handler = 5444;
              r46 = r1[6];
              r47 = r46.p.p;
              r48 = r47[0];
              r47 = r47[1];
              r47 = r47[30];
              r47 = Reflect.apply(r48, r43, [r47]);
              r52 = r47.saveDeliverableFile;
              r51 = r49[0];
              r50 = r49[13];
              r46 = r46.p;
              r48 = r46[8];
              r46 = r49[3];
              r53 = r46 == r27;
              r47 = void 0;
              if (r53) { block = 1926; continue; }
              r47 = r46.turn;
            case 1926:
              handler = 5444;
              r46 = r1[5];
              r53 = r46[3];
              r54 = r53 == r27;
              r46 = void 0;
              if (r54) { block = 1948; continue; }
              r46 = r53.version;
            case 1948:
              handler = 5444;
              r69 = void 0;
              r68 = r51;
              r67 = r50;
              r66 = r48;
              r65 = r47;
              r64 = r46;
              r47 = Reflect.apply(r52, r69, [r68, r67, r66, r65, r64]);
              r1[9] = r18;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r46 = {value: null, done: false};
              r46.value = r47;
              return r46;
            case 1996:
              handler = 5444;
              r46 = r49[14];
              if (r46) { block = 2111; continue; }
              r1[8] = r44;
              r47 = r1[6];
              r46 = r47.p;
              r48 = r46[18];
              r50 = r48.current;
              r48 = r49[0];
              r48 = r48.path;
              r48 = delete r50[r48];
              r47 = r47.p.p;
              r48 = r47[0];
              r47 = r47[1];
              r47 = r47[31];
              r47 = Reflect.apply(r48, r43, [r47]);
              r48 = r47.endDeliverableAction;
              r47 = r46[31];
              r46 = r49[0];
              r46 = r46.path;
              r46 = Reflect.apply(r48, r43, [r47, r46]);
              r46 = r49[10];
              r46 = Reflect.apply(r46, r43, []);
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r46 = {value: void 0, done: true};
              return r46;
            case 2111:
              handler = 5444;
              r50 = r1[6];
              r46 = r50.p.p;
              r47 = r46[0];
              r46 = r46[1];
              r46 = r46[35];
              r46 = Reflect.apply(r47, r43, [r46]);
              r48 = r46.saveFileBookmark;
              r47 = {source: null, asset: null, context: null, captureKey: null};
              r46 = r49[14];
              r47.source = r46;
              r46 = {name: null, uri: null, mediaType: null};
              r51 = r49[0];
              r51 = r51.name;
              r46.name = r51;
              r51 = r49[13];
              r51 = r51.uri;
              r46.uri = r51;
              r51 = r49[13];
              r51 = r51.mediaType;
              r46.mediaType = r51;
              r47.asset = r46;
              r46 = {api: null, documentPath: null, fetchAsset: null, text: null};
              r50 = r50.p;
              r51 = r50[0];
              r46.api = r51;
              r51 = r49[0];
              r51 = r51.path;
              r46.documentPath = r51;
              r51 = r50[4];
              r46.fetchAsset = r51;
              r50 = r50[8];
              r46.text = r50;
              r47.context = r46;
              r51 = r49[2];
              r46 = r49[0];
              r50 = r46.path;
              r46 = H.globalValue("HermesInternal");
              r46 = r46.concat;
              r46 = Reflect.apply(r46, r20, [r51, r21, r50]);
              r47.captureKey = r46;
              r46 = {signal: null, onProgress: null};
              r50 = r49[11];
              r50 = r50.signal;
              r46.signal = r50;
              r49 = r49[8];
              r46.onProgress = r49;
              r47 = Reflect.apply(r48, r43, [r47, r46]);
              r1[9] = r19;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r46 = {value: null, done: false};
              r46.value = r47;
              return r46;
            case 2363:
              handler = 5444;
              r1[8] = r44;
              r46 = r1[5];
              r48 = r1[6];
              r47 = r48.p;
              r49 = r47[18];
              r50 = r49.current;
              r49 = r46[0];
              r49 = r49.path;
              r49 = delete r50[r49];
              r48 = r48.p.p;
              r49 = r48[0];
              r48 = r48[1];
              r48 = r48[31];
              r48 = Reflect.apply(r49, r43, [r48]);
              r49 = r48.endDeliverableAction;
              r48 = r47[31];
              r47 = r46[0];
              r47 = r47.path;
              r47 = Reflect.apply(r49, r43, [r48, r47]);
              r46 = r46[10];
              r46 = Reflect.apply(r46, r43, []);
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r46 = {value: null, done: true};
              r46.value = r0;
              return r46;
            case 2475:
              handler = 5444;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 2484:
              handler = 5444;
              if (r3 === r5) { block = 2613; continue; }
              r54 = r0;
              if (!(r3 === r4)) { block = 4513; continue; }
              r1[8] = r44;
              r46 = r1[5];
              r48 = r1[6];
              r47 = r48.p;
              r49 = r47[18];
              r50 = r49.current;
              r49 = r46[0];
              r49 = r49.path;
              r49 = delete r50[r49];
              r48 = r48.p.p;
              r49 = r48[0];
              r48 = r48[1];
              r48 = r48[31];
              r48 = Reflect.apply(r49, r43, [r48]);
              r49 = r48.endDeliverableAction;
              r48 = r47[31];
              r47 = r46[0];
              r47 = r47.path;
              r47 = Reflect.apply(r49, r43, [r48, r47]);
              r46 = r46[10];
              r46 = Reflect.apply(r46, r43, []);
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r46 = {value: null, done: true};
              r46.value = r0;
              return r46;
            case 2613:
              handler = 5444;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 2622:
              handler = 5444;
              r46 = r1[5];
              r47 = r1[7];
              r6 = r47;
              r1[8] = r5;
              r46[19] = r47;
              r46 = r46[11];
              r46 = r46.signal;
              r46 = r46.aborted;
              if (r46) { block = 3119; continue; }
              r47 = r1[5];
              r46 = r1[6];
              r47 = r47[19];
              r46 = r46.p.p;
              r48 = r46[0];
              r46 = r46[1];
              r46 = r46[36];
              r46 = Reflect.apply(r48, r43, [r46]);
              r46 = r46.DeliverableCancelledError;
              r46 = r47 instanceof r46;
              if (r46) { block = 3119; continue; }
              r46 = r1[5];
              r47 = r46[19];
              r46 = H.globalValue("Error");
              r46 = r47 instanceof r46;
              if (!r46) { block = 2752; continue; }
              r46 = r1[5];
              r46 = r46[19];
              r46 = r46.name;
              if (r46 === r22) { block = 3119; continue; }
            case 2752:
              handler = 5444;
              r46 = r1[5];
              r46 = r46[11];
              r46 = r46.signal;
              r46 = r46.aborted;
              if (r46) { block = 5211; continue; }
              r47 = r1[5];
              r46 = r1[6];
              r47 = r47[19];
              r46 = r46.p.p;
              r48 = r46[0];
              r46 = r46[1];
              r46 = r46[36];
              r46 = Reflect.apply(r48, r43, [r46]);
              r46 = r46.DeliverableCancelledError;
              r46 = r47 instanceof r46;
              if (r46) { block = 5211; continue; }
              r46 = r1[5];
              r47 = r46[19];
              r46 = H.globalValue("Error");
              r46 = r47 instanceof r46;
              if (!r46) { block = 2867; continue; }
              r46 = r1[5];
              r46 = r46[19];
              r46 = r46.name;
              if (r46 === r22) { block = 5211; continue; }
            case 2867:
              handler = 5444;
              r47 = r1[5];
              r46 = r1[6];
              r47 = r47[19];
              r46 = r46.p.p;
              r48 = r46[0];
              r46 = r46[1];
              r46 = r46[37];
              r46 = Reflect.apply(r48, r43, [r46]);
              r46 = r46.LocalizedError;
              r46 = r47 instanceof r46;
              r48 = r1[5];
              if (r46) { block = 2984; continue; }
              r47 = r48[19];
              r46 = H.globalValue("Error");
              r46 = r47 instanceof r46;
              if (!r46) { block = 2950; continue; }
              r46 = r1[5];
              r46 = r46[19];
              r46 = r46.message;
              if (r46) { block = 2969; continue; }
            case 2950:
              handler = 5444;
              r46 = r1[6];
              r46 = r46.p;
              r46 = r46[8];
              r47 = Reflect.apply(r46, r43, [r23]);
              block = 2982; continue;
            case 2969:
              handler = 5444;
              r46 = r1[5];
              r46 = r46[19];
              r47 = r46.message;
            case 2982:
              handler = 5444;
              block = 3033; continue;
            case 2984:
              handler = 5444;
              r46 = r1[6];
              r49 = r46.p.p;
              r50 = r49[0];
              r49 = r49[1];
              r49 = r49[37];
              r49 = Reflect.apply(r50, r43, [r49]);
              r49 = r49.errMsg;
              r48 = r48[19];
              r46 = r46.p;
              r46 = r46[8];
              r47 = Reflect.apply(r49, r43, [r48, r46]);
            case 3033:
              handler = 5444;
              r50 = r1[5];
              r46 = r1[6];
              r50[18] = r47;
              r47 = r46.p.p;
              r48 = r47[0];
              r47 = r47[1];
              r47 = r47[31];
              r47 = Reflect.apply(r48, r43, [r47]);
              r49 = r47.setDeliverableNote;
              r46 = r46.p;
              r48 = r46[31];
              r46 = r50[0];
              r47 = r46.path;
              r46 = {tone: "error", text: null};
              r50 = r50[18];
              r46.text = r50;
              r46 = Reflect.apply(r49, r43, [r48, r47, r46]);
              block = 5211; continue;
            case 3119:
              handler = 5444;
              r46 = r1[5];
              r47 = r1[6];
              r48 = r47.p.p;
              r49 = r48[0];
              r48 = r48[1];
              r48 = r48[31];
              r48 = Reflect.apply(r49, r43, [r48]);
              r49 = r48.setDeliverableNote;
              r50 = r47.p;
              r48 = r50[31];
              r46 = r46[0];
              r47 = r46.path;
              r46 = {tone: "error", text: null};
              r50 = r50[8];
              r50 = Reflect.apply(r50, r43, [r24]);
              r46.text = r50;
              r46 = Reflect.apply(r49, r43, [r48, r47, r46]);
              r1[8] = r44;
              r46 = r1[5];
              r48 = r1[6];
              r47 = r48.p;
              r49 = r47[18];
              r50 = r49.current;
              r49 = r46[0];
              r49 = r49.path;
              r49 = delete r50[r49];
              r48 = r48.p.p;
              r49 = r48[0];
              r48 = r48[1];
              r48 = r48[31];
              r48 = Reflect.apply(r49, r43, [r48]);
              r49 = r48.endDeliverableAction;
              r48 = r47[31];
              r47 = r46[0];
              r47 = r47.path;
              r47 = Reflect.apply(r49, r43, [r48, r47]);
              r46 = r46[10];
              r46 = Reflect.apply(r46, r43, []);
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r46 = {value: void 0, done: true};
              return r46;
            case 3313:
              handler = 5444;
              r47 = r1[5];
              r49 = r1[6];
              r46 = r1[7];
              r6 = r46;
              r1[8] = r44;
              r48 = r49.p;
              r50 = r48[18];
              r51 = r50.current;
              r50 = r47[0];
              r50 = r50.path;
              r50 = delete r51[r50];
              r49 = r49.p.p;
              r50 = r49[0];
              r49 = r49[1];
              r49 = r49[31];
              r49 = Reflect.apply(r50, r43, [r49]);
              r50 = r49.endDeliverableAction;
              r49 = r48[31];
              r48 = r47[0];
              r48 = r48.path;
              r48 = Reflect.apply(r50, r43, [r49, r48]);
              r47 = r47[10];
              r47 = Reflect.apply(r47, r43, []);
              throw r46;
            case 3415:
              handler = 5444;
              if (r3 === r5) { block = 3453; continue; }
              if (r3 === r4) { block = 3434; continue; }
              if (r0) { block = 3649; continue; }
              block = 4964; continue;
            case 3434:
              handler = 5444;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r46 = {value: null, done: true};
              r46.value = r0;
              return r46;
            case 3453:
              handler = 5444;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 3462:
              handler = 5444;
              if (r3 === r5) { block = 5183; continue; }
              if (r3 === r4) { block = 5164; continue; }
              r1[6] = r26;
              r50 = H.scope(r25);
              r1[5] = r50;
              r46 = r1[0];
              r50[0] = r46;
              r48 = r1[1];
              r50[1] = r48;
              r49 = r1[2];
              r50[2] = r49;
              r47 = r1[3];
              r50[3] = r47;
              r47 = r1[4];
              r50[4] = r47;
              r50[6] = r43;
              r50[7] = r43;
              r50[8] = r43;
              r50[9] = r43;
              r50[10] = r43;
              r50[11] = r43;
              r50[12] = r43;
              r50[13] = r43;
              r50[14] = r43;
              r50[15] = r43;
              r50[16] = r43;
              r50[17] = r43;
              r50[18] = r43;
              r47 = r25[3];
              r50[5] = r47;
              if (r48 === r28) { block = 3602; continue; }
              if (r47 === r43) { block = 5145; continue; }
            case 3602:
              handler = 5444;
              r47 = r26.p.p;
              r51 = r47[0];
              r48 = r47[1];
              r48 = r48[32];
              r48 = Reflect.apply(r51, r43, [r48]);
              r51 = r48.offlineReasonOf;
              r48 = r25[0];
              r48 = Reflect.apply(r51, r43, [r48]);
              r50[6] = r48;
              if (!(r48 === r27)) { block = 4956; continue; }
            case 3649:
              handler = 5444;
              r48 = r1[5];
              r50 = r1[6];
              r51 = r50.p.p;
              r52 = r51[0];
              r51 = r51[1];
              r51 = r51[30];
              r51 = Reflect.apply(r52, r43, [r51]);
              r55 = r51.deliverableTooLargeError;
              r51 = r48[0];
              r53 = r51.kind;
              r51 = r48[0];
              r52 = r51.size;
              r50 = r50.p;
              r51 = r50[8];
              r48 = r48[1];
              r50 = r30;
              if (r48 === r30) { block = 3753; continue; }
              r48 = r1[5];
              r56 = r48[1];
              r50 = r30;
              if (r56 === r28) { block = 3753; continue; }
              r56 = r48[1];
              r48 = r33;
              if (!(r56 === r35)) { block = 3750; continue; }
              r48 = r35;
            case 3750:
              handler = 5444;
              r50 = r48;
            case 3753:
              handler = 5444;
              r48 = r1[5];
              r69 = void 0;
              r68 = r53;
              r67 = r52;
              r66 = r51;
              r65 = r50;
              r50 = Reflect.apply(r55, r69, [r68, r67, r66, r65]);
              r48[7] = r50;
              r50 = r48[7];
              r53 = r1[5];
              r48 = r1[6];
              if (r50) { block = 4863; continue; }
              r52 = H.globalValue("clearTimeout");
              r50 = r48.p;
              r51 = r50[35];
              r55 = r51.current;
              r51 = r53[0];
              r51 = r51.path;
              r51 = r55[r51];
              r51 = Reflect.apply(r52, r43, [r51]);
              r51 = r48.p.p;
              r52 = r51[0];
              r51 = r51[1];
              r51 = r51[31];
              r51 = Reflect.apply(r52, r43, [r51]);
              r56 = r51.beginDeliverableAction;
              r55 = r50[31];
              r51 = r53[0];
              r52 = r51.path;
              r51 = r53[1];
              r51 = Reflect.apply(r56, r43, [r55, r52, r51]);
              r52 = r50[40];
              r51 = r53[0];
              r51 = Reflect.apply(r52, r43, [r51]);
              r52 = r51.onProgress;
              r53[8] = r52;
              r52 = r51.onStart;
              r53[9] = r52;
              r51 = r51.clear;
              r53[10] = r51;
              r51 = H.globalValue("AbortController");
              r52 = void 0;
              r69 = r52;
              r51 = Reflect.construct(r51, []);
              r51 = H.isObject(r51) ? r51 : r52;
              r53[11] = r51;
              r50 = r50[18];
              r52 = r50.current;
              r50 = r53[0];
              r51 = r50.path;
              r50 = r53[11];
              r52[r51] = r50;
              r50 = r1[5];
              r1[8] = r4;
              r51 = r50[1];
              if (r51 === r28) { block = 4482; continue; }
              r51 = r50[1];
              if (!(r51 === r30)) { block = 4254; continue; }
              r51 = r1[6];
              r51 = r51.p.p;
              r52 = r51[0];
              r51 = r51[1];
              r51 = r51[34];
              r51 = Reflect.apply(r52, r43, [r51]);
              r52 = r51.deliverableOpenable;
              r51 = r50[0];
              r51 = r51.kind;
              r51 = Reflect.apply(r52, r43, [r51]);
              if (r51) { block = 4254; continue; }
              r51 = r1[5];
              r52 = r1[6];
              r55 = r52.p.p;
              r56 = r55[0];
              r55 = r55[1];
              r55 = r55[31];
              r55 = Reflect.apply(r56, r43, [r55]);
              r56 = r55.setDeliverableNote;
              r57 = r52.p;
              r55 = r57[31];
              r51 = r51[0];
              r52 = r51.path;
              r51 = {tone: "error", text: null};
              r57 = r57[8];
              r57 = Reflect.apply(r57, r43, [r31]);
              r51.text = r57;
              r51 = Reflect.apply(r56, r43, [r55, r52, r51]);
              r1[8] = r44;
              r51 = r1[5];
              r55 = r1[6];
              r52 = r55.p;
              r56 = r52[18];
              r57 = r56.current;
              r56 = r51[0];
              r56 = r56.path;
              r56 = delete r57[r56];
              r55 = r55.p.p;
              r56 = r55[0];
              r55 = r55[1];
              r55 = r55[31];
              r55 = Reflect.apply(r56, r43, [r55]);
              r56 = r55.endDeliverableAction;
              r55 = r52[31];
              r52 = r51[0];
              r52 = r52.path;
              r52 = Reflect.apply(r56, r43, [r55, r52]);
              r51 = r51[10];
              r51 = Reflect.apply(r51, r43, []);
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r51 = {value: void 0, done: true};
              return r51;
            case 4254:
              handler = 5444;
              r51 = r1[5];
              r52 = r51[5];
              if (r52 === r43) { block = 4374; continue; }
              r61 = r51[5];
              r60 = r51[0];
              r59 = r51[8];
              r58 = r51[2];
              r52 = r51[11];
              r57 = r52.signal;
              r52 = r51[1];
              r56 = r33;
              if (r52 === r32) { block = 4310; continue; }
              r52 = r1[5];
              r56 = r52[1];
            case 4310:
              handler = 5444;
              r52 = r1[5];
              r63 = r52[9];
              r52 = r52[1];
              r62 = r52 === r35;
              r69 = void 0;
              r68 = r60;
              r67 = r59;
              r66 = r58;
              r65 = r57;
              r64 = r56;
              r55 = Reflect.apply(r61, r69, [r68, r67, r66, r65, r64, r63, r62]);
              r1[9] = r34;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r52 = {value: null, done: false};
              r52.value = r55;
              return r52;
            case 4374:
              handler = 5444;
              r1[8] = r44;
              r55 = r1[6];
              r52 = r55.p;
              r56 = r52[18];
              r57 = r56.current;
              r56 = r51[0];
              r56 = r56.path;
              r56 = delete r57[r56];
              r55 = r55.p.p;
              r56 = r55[0];
              r55 = r55[1];
              r55 = r55[31];
              r55 = Reflect.apply(r56, r43, [r55]);
              r56 = r55.endDeliverableAction;
              r55 = r52[31];
              r52 = r51[0];
              r52 = r52.path;
              r52 = Reflect.apply(r56, r43, [r55, r52]);
              r51 = r51[10];
              r51 = Reflect.apply(r51, r43, []);
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r51 = {value: void 0, done: true};
              return r51;
            case 4482:
              handler = 5444;
              r51 = r1[6];
              r56 = r51.p;
              r52 = r56[0];
              r54 = false;
              if (r52 === r43) { block = 4513; continue; }
              r52 = r56[31];
              r54 = false;
              if (!(r52 === r39)) { block = 4718; continue; }
            case 4513:
              handler = 5444;
              r52 = r1[5];
              r52[12] = r54;
              r54 = r52[12];
              if (r54) { block = 4606; continue; }
              r54 = r1[6];
              r55 = r54.p.p;
              r57 = r55[0];
              r55 = r55[1];
              r55 = r55[31];
              r55 = Reflect.apply(r57, r43, [r55]);
              r57 = r55.setDeliverableNote;
              r58 = r54.p;
              r55 = r58[31];
              r52 = r52[0];
              r54 = r52.path;
              r52 = {tone: "error", text: null};
              r58 = r58[8];
              r58 = Reflect.apply(r58, r43, [r37]);
              r52.text = r58;
              r52 = Reflect.apply(r57, r43, [r55, r54, r52]);
            case 4606:
              handler = 5444;
              r1[8] = r44;
              r52 = r1[5];
              r55 = r1[6];
              r54 = r55.p;
              r57 = r54[18];
              r58 = r57.current;
              r57 = r52[0];
              r57 = r57.path;
              r57 = delete r58[r57];
              r55 = r55.p.p;
              r57 = r55[0];
              r55 = r55[1];
              r55 = r55[31];
              r55 = Reflect.apply(r57, r43, [r55]);
              r57 = r55.endDeliverableAction;
              r55 = r54[31];
              r54 = r52[0];
              r54 = r54.path;
              r54 = Reflect.apply(r57, r43, [r55, r54]);
              r52 = r52[10];
              r52 = Reflect.apply(r52, r43, []);
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r52 = {value: void 0, done: true};
              return r52;
            case 4718:
              handler = 5444;
              r51 = r51.p.p;
              r52 = r51[0];
              r51 = r51[1];
              r51 = r51[33];
              r51 = Reflect.apply(r52, r43, [r51]);
              r55 = r51.openMediaCaptions;
              r68 = r56[0];
              r67 = r56[31];
              r51 = {presentation: null, path: null, name: null, kind: null};
              r57 = r50[2];
              r51.presentation = r57;
              r57 = r50[0];
              r57 = r57.path;
              r51.path = r57;
              r57 = r50[0];
              r57 = r57.name;
              r51.name = r57;
              r50 = r50[0];
              r50 = r50.kind;
              r51.kind = r50;
              r50 = {text: null};
              r56 = r56[8];
              r50.text = r56;
              r69 = void 0;
              r66 = r51;
              r65 = r50;
              r51 = Reflect.apply(r55, r69, [r68, r67, r66, r65]);
              r1[9] = r38;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r50 = {value: null, done: false};
              r50.value = r51;
              return r50;
            case 4863:
              handler = 5444;
              r50 = r48.p.p;
              r51 = r50[0];
              r50 = r50[1];
              r50 = r50[31];
              r50 = Reflect.apply(r51, r43, [r50]);
              r52 = r50.setDeliverableNote;
              r48 = r48.p;
              r51 = r48[31];
              r48 = r53[0];
              r50 = r48.path;
              r48 = {tone: "error", text: null};
              r53 = r53[7];
              r53 = r53.message;
              r48.text = r53;
              r48 = Reflect.apply(r52, r43, [r51, r50, r48]);
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r48 = {value: void 0, done: true};
              return r48;
            case 4956:
              handler = 5444;
              r48 = r25[31];
              if (!(r48 === r39)) { block = 5079; continue; }
            case 4964:
              handler = 5444;
              r48 = r1[5];
              r50 = r1[6];
              r51 = r50.p.p;
              r52 = r51[0];
              r51 = r51[1];
              r51 = r51[31];
              r51 = Reflect.apply(r52, r43, [r51]);
              r52 = r51.setDeliverableNote;
              r53 = r50.p;
              r51 = r53[31];
              r50 = r48[0];
              r50 = r50.path;
              r54 = r53[8];
              r48 = r48[6];
              r53 = r41;
              if (!(r48 === r40)) { block = 5034; continue; }
              r53 = r42;
            case 5034:
              handler = 5444;
              r48 = {tone: "error", text: null};
              r53 = Reflect.apply(r54, r43, [r53]);
              r48.text = r53;
              r48 = Reflect.apply(r52, r43, [r51, r50, r48]);
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r48 = {value: void 0, done: true};
              return r48;
            case 5079:
              handler = 5444;
              r48 = r47[0];
              r47 = r47[1];
              r47 = r47[30];
              r47 = Reflect.apply(r48, r43, [r47]);
              r48 = r47.hasLocalDeliverable;
              r47 = r25[31];
              r46 = r46.path;
              r47 = Reflect.apply(r48, r43, [r47, r49, r46]);
              r1[9] = r5;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r46 = {value: null, done: false};
              r46.value = r47;
              return r46;
            case 5145:
              handler = 5444;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r46 = {value: void 0, done: true};
              return r46;
            case 5164:
              handler = 5444;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r46 = {value: null, done: true};
              r46.value = r0;
              return r46;
            case 5183:
              handler = 5444;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 5192:
              handler = 5444;
              if (r3 === r5) { block = 5435; continue; }
              if (r3 === r4) { block = 5323; continue; }
              r1[8] = r4;
            case 5207:
              handler = 5444;
              r1[8] = r5;
            case 5211:
              handler = 5444;
              r1[8] = r44;
              r46 = r1[5];
              r48 = r1[6];
              r47 = r48.p;
              r49 = r47[18];
              r50 = r49.current;
              r49 = r46[0];
              r49 = r49.path;
              r49 = delete r50[r49];
              r48 = r48.p.p;
              r49 = r48[0];
              r48 = r48[1];
              r48 = r48[31];
              r48 = Reflect.apply(r49, r43, [r48]);
              r49 = r48.endDeliverableAction;
              r48 = r47[31];
              r47 = r46[0];
              r47 = r47.path;
              r47 = Reflect.apply(r49, r43, [r48, r47]);
              r46 = r46[10];
              r46 = Reflect.apply(r46, r43, []);
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r46 = {value: void 0, done: true};
              return r46;
            case 5323:
              handler = 5444;
              r1[8] = r44;
              r46 = r1[5];
              r48 = r1[6];
              r47 = r48.p;
              r49 = r47[18];
              r50 = r49.current;
              r49 = r46[0];
              r49 = r49.path;
              r49 = delete r50[r49];
              r48 = r48.p.p;
              r49 = r48[0];
              r48 = r48[1];
              r48 = r48[31];
              r48 = Reflect.apply(r49, r43, [r48]);
              r49 = r48.endDeliverableAction;
              r48 = r47[31];
              r47 = r46[0];
              r47 = r47.path;
              r47 = Reflect.apply(r49, r43, [r48, r47]);
              r46 = r46[10];
              r46 = Reflect.apply(r46, r43, []);
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r46 = {value: null, done: true};
              r46.value = r0;
              return r46;
            case 5435:
              handler = 5444;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 5444:
              handler = -1;
              r46 = caught;
              r6 = r46;
              r1[7] = r46;
              r46 = r1[8];
              if (r44 === r46) { block = 5496; continue; }
              if (r5 === r46) { block = 5487; continue; }
              if (r4 === r46) { block = 5478; continue; }
              r1[9] = r45;
              block = 176; continue;
            case 5478:
              handler = -1;
              r1[9] = r7;
              block = 176; continue;
            case 5487:
              handler = -1;
              r1[9] = r4;
              block = 176; continue;
            case 5496:
              handler = -1;
              r2 = r7;
              r1[10] = r7;
              throw r6;
            case 5505:
              handler = -1;
              if (r3 === r5) { block = 5537; continue; }
              if (r3 === r4) { block = 5525; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 5525:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 5537:
              handler = -1;
              throw r0;
            case 5539:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[10] = r0;
              r68 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r68);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37714 · ?anon_0_
  function make37714(env) {
    return H.capture(function fn37714(arg1) {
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
              if (r0 === r4) { block = 364; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = env.p;
              r9 = r10.p.p;
              r8 = void 0;
              if (r6 === r7) { block = 330; continue; }
            case 53:
              handler = 302;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[4];
              if (r11 === r6) { block = 184; continue; }
              if (r5 === r6) { block = 161; continue; }
              if (r3 === r5) { block = 152; continue; }
              if (r3 === r4) { block = 129; continue; }
              r6 = r1[1];
              r12 = r1[2];
              r6[0] = r0;
              r12 = r12.p;
              r14 = r12[28];
              r13 = r6[0];
              r13 = Reflect.apply(r14, r8, [r13]);
              r12 = r12[25];
              r6 = make38677(r6);
              r6 = Reflect.apply(r12, r8, [r6]);
              r1[3] = r11;
              block = 165; continue;
            case 129:
              handler = 302;
              r1[3] = r11;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 152:
              handler = 302;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 161:
              handler = 302;
              r1[3] = r11;
            case 165:
              handler = 302;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 184:
              handler = 302;
              if (r3 === r5) { block = 293; continue; }
              if (r3 === r4) { block = 274; continue; }
              r1[2] = r10;
              r6 = H.scope(r9);
              r1[1] = r6;
              r12 = r1[0];
              r6[0] = r8;
              r1[3] = r5;
              r13 = r9[0];
              r6 = r9[1];
              r6 = r6[22];
              r6 = Reflect.apply(r13, r8, [r6]);
              r6 = r6.toggleShareTargetPin;
              r12 = Reflect.apply(r6, r8, [r12]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 274:
              handler = 302;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 293:
              handler = 302;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 302:
              handler = -1;
              r6 = caught;
              r12 = r1[3];
              if (r11 === r12) { block = 321; continue; }
              r1[4] = r5;
              block = 53; continue;
            case 321:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 330:
              handler = -1;
              if (r3 === r5) { block = 362; continue; }
              if (r3 === r4) { block = 350; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 350:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 362:
              handler = -1;
              throw r0;
            case 364:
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

  // F37715 · ?anon_0_
  function make37715(env) {
    return H.capture(function fn37715(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 511; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 474; continue; }
              handler = 463;
              r2 = r4;
              r1[6] = r4;
              r5 = r1[5];
              r7 = 0;
              if (r7 === r5) { block = 260; continue; }
              r8 = 1;
              if (r3 === r8) { block = 251; continue; }
              if (r3 === r4) { block = 232; continue; }
              r5 = r1[3];
              r5[3] = r0;
              r9 = {};
              r5[4] = r9;
              r5[5] = r7;
              r7 = r5[5];
              r5 = r5[2];
              r5 = r5.length;
              if (!(r7 < r5)) { block = 185; continue; }
            case 111:
              handler = 463;
              r5 = r1[3];
              r9 = r5[4];
              r10 = r5[2];
              r7 = r5[5];
              r7 = r10[r7];
              r7 = r7.version;
              r10 = r5[3];
              r5 = r5[5];
              r5 = r10[r5];
              r9[r7] = r5;
              r5 = r1[3];
              r7 = r5[5];
              r7 = r7 + r8;
              r5[5] = r7;
              r7 = r5[5];
              r5 = r5[2];
              r5 = r5.length;
              if (r7 < r5) { block = 111; continue; }
            case 185:
              handler = 463;
              r5 = r1[3];
              r7 = r1[4];
              r7 = r7.p;
              r8 = r7[20];
              r7 = void 0;
              r5 = make38679(r5);
              r5 = Reflect.apply(r8, r7, [r5]);
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 232:
              handler = 463;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 251:
              handler = 463;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 260:
              handler = 463;
              r5 = 1;
              if (r3 === r5) { block = 454; continue; }
              if (r3 === r4) { block = 435; continue; }
              r7 = env.p;
              r1[4] = r7;
              r8 = r7.p;
              r7 = H.scope(r8);
              r1[3] = r7;
              r13 = r1[0];
              r7[0] = r13;
              r12 = r1[1];
              r7[1] = r12;
              r11 = r1[2];
              r7[2] = r11;
              r10 = void 0;
              r7[3] = r10;
              r7[4] = r10;
              r7[5] = r10;
              r9 = r8[20];
              r8 = {cardId: null, file: null, items: null, local: null};
              r8.cardId = r13;
              r8.file = r12;
              r8.items = r11;
              r12 = {};
              r8.local = r12;
              r8 = Reflect.apply(r9, r10, [r8]);
              r8 = globalThis;
              r9 = H.globalValue("Promise");
              r8 = r9.all;
              r10 = r11.map;
              r7 = make38678(r7);
              r7 = Reflect.apply(r10, r11, [r7]);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 435:
              handler = 463;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 454:
              handler = 463;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 463:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[6] = r6;
              throw r5;
            case 474:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 509; continue; }
              if (r3 === r4) { block = 497; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 497:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 509:
              handler = -1;
              throw r0;
            case 511:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r14 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r14);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37716 · ?anon_0_
  function make37716(env) {
    return H.capture(function fn37716(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44;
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
              if (r0 === r4) { block = 1738; continue; }
              r0 = arg2;
              r3 = arg1;
              r23 = r2;
              r7 = 3;
              r5 = 1;
              r22 = 0;
              r21 = globalThis;
              r20 = true;
              r19 = void 0;
              r18 = 4;
              r17 = "";
              r16 = null;
              r15 = env.p;
              r14 = r15.p;
              r13 = false;
              r12 = "chat.tail.fetchFailed";
              r11 = 5;
              r10 = "chat.tail.cannotOpen";
              r9 = "unsupported";
              r8 = "image";
              if (r23 === r7) { block = 1704; continue; }
            case 87:
              handler = 1656;
              r2 = r4;
              r1[7] = r4;
              r23 = r1[6];
              if (r22 === r23) { block = 1053; continue; }
              if (r5 === r23) { block = 990; continue; }
              if (r4 === r23) { block = 943; continue; }
              if (r7 === r23) { block = 641; continue; }
              if (r18 === r23) { block = 423; continue; }
              if (r3 === r5) { block = 414; continue; }
              if (r3 === r4) { block = 341; continue; }
              r23 = r1[2];
              r23[5] = r0;
              r23 = r23[5];
              r23 = r23.type;
              if (r23 === r8) { block = 278; continue; }
              r23 = r1[2];
              r23 = r23[5];
              r23 = r23.type;
              if (!(r23 === r9)) { block = 332; continue; }
              r23 = r1[2];
              r24 = r1[3];
              r25 = r24.p.p;
              r26 = r25[0];
              r25 = r25[1];
              r25 = r25[31];
              r25 = Reflect.apply(r26, r19, [r25]);
              r26 = r25.setDeliverableNote;
              r27 = r24.p;
              r25 = r27[31];
              r23 = r23[0];
              r23 = r23.file;
              r24 = r23.path;
              r23 = {tone: "error", text: null};
              r27 = r27[8];
              r27 = Reflect.apply(r27, r19, [r10]);
              r23.text = r27;
              r23 = Reflect.apply(r26, r19, [r25, r24, r23]);
              block = 332; continue;
            case 278:
              handler = 1656;
              r24 = r1[2];
              r23 = r1[3];
              r23 = r23.p;
              r26 = r23[36];
              r25 = r24[5];
              r36 = r25.uri;
              r24 = r24[0];
              r24 = r24.file;
              r35 = r24.name;
              r32 = r23[1];
              r37 = void 0;
              r34 = void 0;
              r33 = void 0;
              r23 = Reflect.apply(r26, r37, [r36, r35, r34, r33, r32]);
            case 332:
              handler = 1656;
              r1[5] = r5;
              block = 870; continue;
            case 341:
              handler = 1656;
              r1[5] = r22;
              r24 = r1[2];
              r23 = r1[3];
              r23 = r23.p;
              r25 = r23[18];
              r25 = r25.current;
              r24 = r24[0];
              r24 = r24.file;
              r24 = r24.path;
              r24 = delete r25[r24];
              r23 = r23[22];
              r23 = Reflect.apply(r23, r19, [r13]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 414:
              handler = 1656;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 423:
              handler = 1656;
              if (r3 === r5) { block = 632; continue; }
              if (r3 === r4) { block = 559; continue; }
              r24 = r1[2];
              r25 = r1[3];
              r24[4] = r0;
              r23 = r25.p;
              r26 = r23[20];
              r26 = Reflect.apply(r26, r19, [r16]);
              r25 = r25.p.p;
              r26 = r25[0];
              r25 = r25[1];
              r25 = r25[30];
              r25 = Reflect.apply(r26, r19, [r25]);
              r29 = r25.openDeliverableFile;
              r25 = r24[0];
              r36 = r25.file;
              r35 = r24[4];
              r34 = r23[8];
              r33 = r23[4];
              r24 = r24[3];
              r31 = r24.signal;
              r30 = r23[1];
              r37 = void 0;
              r32 = void 0;
              r24 = Reflect.apply(r29, r37, [r36, r35, r34, r33, r32, r31, r30]);
              r1[6] = r11;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 559:
              handler = 1656;
              r1[5] = r22;
              r24 = r1[2];
              r23 = r1[3];
              r23 = r23.p;
              r25 = r23[18];
              r25 = r25.current;
              r24 = r24[0];
              r24 = r24.file;
              r24 = r24.path;
              r24 = delete r25[r24];
              r23 = r23[22];
              r23 = Reflect.apply(r23, r19, [r13]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 632:
              handler = 1656;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 641:
              handler = 1656;
              r24 = r1[2];
              r23 = r1[3];
              r25 = r1[4];
              r6 = r25;
              r1[5] = r5;
              r24[7] = r25;
              r24 = r24[7];
              r23 = r23.p.p;
              r25 = r23[0];
              r23 = r23[1];
              r23 = r23[36];
              r23 = Reflect.apply(r25, r19, [r23]);
              r23 = r23.DeliverableCancelledError;
              r23 = r24 instanceof r23;
              if (r23) { block = 870; continue; }
              r23 = r1[2];
              r24 = r23[7];
              r23 = H.globalValue("Error");
              r23 = r24 instanceof r23;
              if (!r23) { block = 742; continue; }
              r23 = r1[2];
              r23 = r23[7];
              r23 = r23.message;
              if (r23) { block = 761; continue; }
            case 742:
              handler = 1656;
              r23 = r1[3];
              r23 = r23.p;
              r23 = r23[8];
              r23 = Reflect.apply(r23, r19, [r12]);
              block = 774; continue;
            case 761:
              handler = 1656;
              r24 = r1[2];
              r24 = r24[7];
              r23 = r24.message;
            case 774:
              handler = 1656;
              r27 = r1[2];
              r24 = r1[3];
              r27[6] = r23;
              r23 = r24.p;
              r25 = r23[20];
              r25 = Reflect.apply(r25, r19, [r16]);
              r24 = r24.p.p;
              r25 = r24[0];
              r24 = r24[1];
              r24 = r24[31];
              r24 = Reflect.apply(r25, r19, [r24]);
              r26 = r24.setDeliverableNote;
              r25 = r23[31];
              r23 = r27[0];
              r23 = r23.file;
              r24 = r23.path;
              r23 = {tone: "error", text: null};
              r27 = r27[6];
              r23.text = r27;
              r23 = Reflect.apply(r26, r19, [r25, r24, r23]);
            case 870:
              handler = 1656;
              r1[5] = r22;
              r24 = r1[2];
              r23 = r1[3];
              r23 = r23.p;
              r25 = r23[18];
              r25 = r25.current;
              r24 = r24[0];
              r24 = r24.file;
              r24 = r24.path;
              r24 = delete r25[r24];
              r23 = r23[22];
              r23 = Reflect.apply(r23, r19, [r13]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 943:
              handler = 1656;
              if (r3 === r5) { block = 981; continue; }
              if (r3 === r4) { block = 962; continue; }
              if (r0) { block = 1429; continue; }
              block = 1279; continue;
            case 962:
              handler = 1656;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 981:
              handler = 1656;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 990:
              handler = 1656;
              r25 = r1[2];
              r24 = r1[3];
              r23 = r1[4];
              r6 = r23;
              r1[5] = r22;
              r24 = r24.p;
              r26 = r24[18];
              r26 = r26.current;
              r25 = r25[0];
              r25 = r25.file;
              r25 = r25.path;
              r25 = delete r26[r25];
              r24 = r24[22];
              r24 = Reflect.apply(r24, r19, [r13]);
              throw r23;
            case 1053:
              handler = 1656;
              if (r3 === r5) { block = 1647; continue; }
              if (r3 === r4) { block = 1628; continue; }
              r1[3] = r15;
              r26 = H.scope(r14);
              r1[2] = r26;
              r23 = r1[0];
              r26[0] = r23;
              r24 = r1[1];
              r26[1] = r24;
              r26[2] = r19;
              r26[3] = r19;
              r26[4] = r19;
              r26[5] = r19;
              r26[6] = r19;
              r25 = r14[3];
              if (r25) { block = 1144; continue; }
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r25 = {value: void 0, done: true};
              return r25;
            case 1144:
              handler = 1656;
              r25 = r24.current;
              if (r25) { block = 1203; continue; }
              r27 = r23.local;
              r25 = r24.version;
              r25 = r27[r25];
              if (r25) { block = 1203; continue; }
              r27 = r14[20];
              r25 = make38680(r14);
              r25 = Reflect.apply(r27, r19, [r25]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r25 = {value: void 0, done: true};
              return r25;
            case 1203:
              handler = 1656;
              r27 = r15.p.p;
              r28 = r27[0];
              r25 = r27[1];
              r25 = r25[32];
              r25 = Reflect.apply(r28, r19, [r25]);
              r28 = r25.offlineReasonOf;
              r25 = r14[0];
              r25 = Reflect.apply(r28, r19, [r25]);
              r26[2] = r25;
              if (r25 === r16) { block = 1429; continue; }
              r26 = r23.local;
              r25 = r24.version;
              r25 = r26[r25];
              if (r25) { block = 1429; continue; }
              r25 = r14[31];
              if (!(r25 === r17)) { block = 1324; continue; }
            case 1279:
              handler = 1656;
              r25 = r1[2];
              r26 = r1[3];
              r26 = r26.p;
              r26 = r26[20];
              r25 = make38681(r25);
              r25 = Reflect.apply(r26, r19, [r25]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r25 = {value: void 0, done: true};
              return r25;
            case 1324:
              handler = 1656;
              r26 = r27[0];
              r25 = r27[1];
              r25 = r25[30];
              r25 = Reflect.apply(r26, r19, [r25]);
              r26 = r25.hasLocalDeliverable;
              r25 = r14[31];
              r28 = r27[0];
              r27 = r27[1];
              r27 = r27[39];
              r27 = Reflect.apply(r28, r19, [r27]);
              r27 = r27.presentationOfTurn;
              r24 = r24.turn;
              r24 = Reflect.apply(r27, r19, [r24]);
              r23 = r23.file;
              r23 = r23.path;
              r24 = Reflect.apply(r26, r19, [r25, r24, r23]);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 1429:
              handler = 1656;
              r24 = r1[2];
              r23 = r1[3];
              r25 = H.globalValue("AbortController");
              r26 = void 0;
              r37 = r26;
              r25 = Reflect.construct(r25, []);
              r25 = H.isObject(r25) ? r25 : r26;
              r24[3] = r25;
              r23 = r23.p;
              r25 = r23[18];
              r26 = r25.current;
              r25 = r24[0];
              r25 = r25.file;
              r25 = r25.path;
              r24 = r24[3];
              r26[r25] = r24;
              r23 = r23[22];
              r23 = Reflect.apply(r23, r19, [r20]);
              r23 = r1[2];
              r24 = r1[3];
              r1[5] = r4;
              r25 = r24.p;
              r27 = r25[3];
              r25 = r23[0];
              r26 = r25.file;
              r24 = r24.p.p;
              r25 = r24[0];
              r24 = r24[1];
              r24 = r24[39];
              r24 = Reflect.apply(r25, r19, [r24]);
              r25 = r24.presentationOfTurn;
              r24 = r23[1];
              r24 = r24.turn;
              r34 = Reflect.apply(r25, r19, [r24]);
              r23 = r23[3];
              r33 = r23.signal;
              r35 = make38682(r19);
              r37 = void 0;
              r36 = r26;
              r24 = Reflect.apply(r27, r37, [r36, r35, r34, r33]);
              r1[6] = r18;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 1628:
              handler = 1656;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 1647:
              handler = 1656;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 1656:
              handler = -1;
              r23 = caught;
              r6 = r23;
              r1[4] = r23;
              r23 = r1[5];
              if (r22 === r23) { block = 1695; continue; }
              if (r5 === r23) { block = 1686; continue; }
              r1[6] = r7;
              block = 87; continue;
            case 1686:
              handler = -1;
              r1[6] = r5;
              block = 87; continue;
            case 1695:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 1704:
              handler = -1;
              if (r3 === r5) { block = 1736; continue; }
              if (r3 === r4) { block = 1724; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1724:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1736:
              handler = -1;
              throw r0;
            case 1738:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r36 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r36);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37717 · ?anon_0_
  function make37717(env) {
    return H.capture(function fn37717(arg1, arg2, arg3) {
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
              r0 = r1[8];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 807; continue; }
              r0 = arg2;
              r3 = arg1;
              r18 = r2;
              r7 = 3;
              r5 = 1;
              r17 = 0;
              r16 = true;
              r15 = void 0;
              r14 = env.p;
              r13 = r14.p;
              r12 = false;
              r11 = "chat.tail.fetchFailed";
              r10 = globalThis;
              r9 = "versions.diff.title";
              r8 = null;
              if (r18 === r7) { block = 773; continue; }
            case 69:
              handler = 725;
              r2 = r4;
              r1[8] = r4;
              r18 = r1[7];
              if (r17 === r18) { block = 527; continue; }
              if (r5 === r18) { block = 497; continue; }
              if (r4 === r18) { block = 343; continue; }
              if (r3 === r5) { block = 334; continue; }
              if (r3 === r4) { block = 294; continue; }
              r21 = r1[3];
              r18 = r1[4];
              r21[3] = r0;
              r19 = r18.p.p;
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[41];
              r19 = Reflect.apply(r20, r15, [r19]);
              r20 = r19.openVersionDiff;
              r19 = {title: null, beforeLabel: null, afterLabel: null, result: null};
              r18 = r18.p;
              r23 = r18[8];
              r22 = {name: null, from: null, to: null};
              r24 = r21[0];
              r24 = r24.file;
              r24 = r24.name;
              r22.name = r24;
              r24 = r21[1];
              r24 = r24.version;
              r22.from = r24;
              r24 = r21[2];
              r24 = r24.version;
              r22.to = r24;
              r22 = Reflect.apply(r23, r15, [r9, r22]);
              r19.title = r22;
              r22 = r21[1];
              r22 = r22.label;
              r19.beforeLabel = r22;
              r22 = r21[2];
              r22 = r22.label;
              r19.afterLabel = r22;
              r21 = r21[3];
              r19.result = r21;
              r19 = Reflect.apply(r20, r15, [r19]);
              r18 = r18[20];
              r18 = Reflect.apply(r18, r15, [r8]);
              r1[6] = r5;
              block = 457; continue;
            case 294:
              handler = 725;
              r1[6] = r17;
              r18 = r1[4];
              r18 = r18.p;
              r18 = r18[22];
              r18 = Reflect.apply(r18, r15, [r12]);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 334:
              handler = 725;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 343:
              handler = 725;
              r18 = r1[3];
              r19 = r1[5];
              r6 = r19;
              r1[6] = r5;
              r18[5] = r19;
              r19 = r18[5];
              r18 = H.globalValue("Error");
              r18 = r19 instanceof r18;
              if (!r18) { block = 395; continue; }
              r18 = r1[3];
              r18 = r18[5];
              r18 = r18.message;
              if (r18) { block = 414; continue; }
            case 395:
              handler = 725;
              r18 = r1[4];
              r18 = r18.p;
              r18 = r18[8];
              r20 = Reflect.apply(r18, r15, [r11]);
              block = 427; continue;
            case 414:
              handler = 725;
              r18 = r1[3];
              r18 = r18[5];
              r20 = r18.message;
            case 427:
              handler = 725;
              r18 = r1[3];
              r19 = r1[4];
              r18[4] = r20;
              r19 = r19.p;
              r19 = r19[20];
              r18 = make38685(r18);
              r18 = Reflect.apply(r19, r15, [r18]);
            case 457:
              handler = 725;
              r1[6] = r17;
              r18 = r1[4];
              r18 = r18.p;
              r18 = r18[22];
              r18 = Reflect.apply(r18, r15, [r12]);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r18 = {value: void 0, done: true};
              return r18;
            case 497:
              handler = 725;
              r19 = r1[4];
              r18 = r1[5];
              r6 = r18;
              r1[6] = r17;
              r19 = r19.p;
              r19 = r19[22];
              r19 = Reflect.apply(r19, r15, [r12]);
              throw r18;
            case 527:
              handler = 725;
              if (r3 === r5) { block = 716; continue; }
              if (r3 === r4) { block = 697; continue; }
              r1[4] = r14;
              r18 = H.scope(r13);
              r1[3] = r18;
              r19 = r1[0];
              r18[0] = r19;
              r19 = r1[1];
              r18[1] = r19;
              r19 = r1[2];
              r18[2] = r19;
              r18[3] = r15;
              r18[4] = r15;
              r19 = r13[3];
              if (r19) { block = 614; continue; }
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r19 = {value: void 0, done: true};
              return r19;
            case 614:
              handler = 725;
              r19 = r13[22];
              r19 = Reflect.apply(r19, r15, [r16]);
              r1[6] = r4;
              r19 = r14.p.p;
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[40];
              r19 = Reflect.apply(r20, r15, [r19]);
              r20 = r19.compareTwoVersions;
              r19 = make38684(r18);
              r18 = make38683(r18);
              r19 = Reflect.apply(r20, r15, [r18, r19]);
              r1[7] = r7;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 697:
              handler = 725;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 716:
              handler = 725;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 725:
              handler = -1;
              r18 = caught;
              r6 = r18;
              r1[5] = r18;
              r18 = r1[6];
              if (r17 === r18) { block = 764; continue; }
              if (r5 === r18) { block = 755; continue; }
              r1[7] = r4;
              block = 69; continue;
            case 755:
              handler = -1;
              r1[7] = r5;
              block = 69; continue;
            case 764:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 773:
              handler = -1;
              if (r3 === r5) { block = 805; continue; }
              if (r3 === r4) { block = 793; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 793:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 805:
              handler = -1;
              throw r0;
            case 807:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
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

  // F37718 · onPress
  function make37718(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[6];
      const value2 = env[0];
      const get_page = value2.page;
      const get_url = get_page.url;
      return value(get_url);
    }, env);
  }

  // F37719 · onPress
  function make37719(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[36];
      const value2 = env[0];
      const get_image = value2.image;
      const get_uri = get_image.uri;
      const get_image2 = value2.image;
      const get_name = get_image2.name;
      return value(get_uri, get_name);
    }, env);
  }

  // F37720
  function make37720(env) {
    return H.capture(function fn37720(arg1) {
      const value = env.p.p.p;
      const value2 = value[0];
      const value3 = value[1];
      const value4 = value3[24];
      const value5 = value2(value4);
      const get_selectionKeyOf = value5.selectionKeyOf;
      const value6 = get_selectionKeyOf(arg1);
      const value7 = value3[24];
      const value8 = value2(value7);
      const get_selectionKeyOf2 = value8.selectionKeyOf;
      const value9 = env[5];
      const value10 = get_selectionKeyOf2(value9);
      return value6 === value10;
    }, env);
  }

  // F37721
  function make37721(env) {
    return H.capture(function fn37721() {
      const value = env.p.p.p;
      const value2 = value[0];
      const value3 = value[1];
      const value4 = value3[24];
      const value5 = value2(value4);
      const get_toggleArtifactSelection = value5.toggleArtifactSelection;
      const value6 = env[5];
      return get_toggleArtifactSelection(value6);
    }, env);
  }

  // F37722
  function make37722(env) {
    return H.capture(function fn37722() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env.p.p;
      r1 = r1[18];
      r2 = r1.current;
      r1 = env;
      r1 = r1[0];
      r1 = r1.path;
      r3 = r2[r1];
      r0 = null;
      r0 = r3 == r0;
      r1 = void 0;
      if (!(r0)) {
        r2 = r3.abort;
        r1 = Reflect.apply(r2, r3, []);
      }
      return r1;
    }, env);
  }

  // F37723
  function make37723(env) {
    return H.capture(function fn37723() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env.p.p;
      r1 = r1[18];
      r2 = r1.current;
      r1 = env;
      r1 = r1[0];
      r1 = r1.path;
      r3 = r2[r1];
      r0 = null;
      r0 = r3 == r0;
      r1 = void 0;
      if (!(r0)) {
        r2 = r3.abort;
        r1 = Reflect.apply(r2, r3, []);
      }
      return r1;
    }, env);
  }

  // F37724
  function make37724(env) {
    return H.capture(function fn37724() {
      const value = env.p.p;
      const value2 = value[41];
      const value3 = env[0];
      const get_p = env.p;
      const value4 = get_p[5];
      value2(value3, "open", value4);
      return void 0;
    }, env);
  }

  // F37725
  function make37725(env) {
    return H.capture(function fn37725() {
      const value = env.p.p.p;
      const value2 = value[0];
      const value3 = value[1];
      const value4 = value3[24];
      const value5 = value2(value4);
      const get_enterArtifactSelection = value5.enterArtifactSelection;
      const value6 = env.p.p;
      const value7 = value6[31];
      const value8 = env[5];
      const get_p = env.p;
      const value9 = get_p[2];
      const get_map = value9.map;
      const value10 = make38686(get_p);
      const value11 = Reflect.apply(get_map, value9, [value10]);
      return get_enterArtifactSelection(value7, value8, value11);
    }, env);
  }

  // F37726 · onPress
  function make37726(env) {
    return H.capture(function onPress() {
      const value = env.p.p;
      const value2 = value[45];
      const get_p = env.p;
      const value3 = get_p[0];
      const get_id = value3.id;
      const value4 = env[0];
      const value5 = env[4];
      value2(get_id, value4, value5);
      return void 0;
    }, env);
  }

  // F37727 · style
  function make37727(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env;
      r2 = r0[20];
      r3 = r2.versionBadge;
      r0 = [];
      r0[0] = r3;
      if (r1) {
        r1 = r2.pressed;
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F37728 · onPress
  function make37728(env) {
    return H.capture(function onPress() {
      const value = env.p.p;
      const value2 = value[41];
      const value3 = env[0];
      const get_p = env.p;
      const value4 = get_p[5];
      value2(value3, "captions", value4);
      return void 0;
    }, env);
  }

  // F37729 · style
  function make37729(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r1 = arg1;
      r2 = r1.pressed;
      r1 = env.p.p.p;
      r3 = r1[20];
      r4 = r3.versionBadge;
      r1 = [];
      r1[0] = r4;
      r4 = env;
      r4 = r4[1];
      r0 = void 0;
      r4 = r4 !== r0;
      if (r4) {
        r4 = r3.disabled;
      }
      r1[1] = r4;
      if (r2) {
        r2 = r3.pressed;
      }
      r1[2] = r2;
      return r1;
    }, env);
  }

  // F37730
  function make37730(env) {
    return H.capture(function fn37730() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env.p.p;
      r1 = r1[18];
      r2 = r1.current;
      r1 = env;
      r1 = r1[0];
      r1 = r1.path;
      r3 = r2[r1];
      r0 = null;
      r0 = r3 == r0;
      r1 = void 0;
      if (!(r0)) {
        r2 = r3.abort;
        r1 = Reflect.apply(r2, r3, []);
      }
      return r1;
    }, env);
  }

  // F37731
  function make37731(env) {
    return H.capture(function fn37731() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r2 = env;
      r3 = env.p.p;
      r6 = r3[41];
      r5 = r2[0];
      r3 = env.p;
      r4 = r3[5];
      r8 = r3[0];
      r3 = r8.turn;
      if (!(typeof r3 === "number")) {
        r7 = {};
      } else {
        r3 = {turn: null};
        r8 = r8.turn;
        r0 = 1;
        r8 = r8 + r0;
        r3.turn = r8;
        r7 = r3;
      }
      r3 = {};
      r12 = r3;
      r11 = r7;
      r7 = H.spread(r12, r11);
      r8 = r2[3];
      r0 = 0;
      if (!(r8 > r0)) {
        r2 = {};
      } else {
        r7 = {version: null};
        r7.version = r8;
        r2 = r7;
      }
      r12 = r3;
      r11 = r2;
      r2 = H.spread(r12, r11);
      r11 = "save";
      r1 = void 0;
      r13 = void 0;
      r12 = r5;
      r10 = r4;
      r9 = r3;
      r2 = Reflect.apply(r6, r13, [r12, r11, r10, r9]);
      return r1;
    }, env);
  }

  // F37732 · style
  function make37732(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4, r5, r6;
      r1 = arg1;
      r2 = r1.pressed;
      r1 = env.p.p.p;
      r3 = r1[20];
      r4 = r3.splitSegment;
      r1 = [];
      r1[0] = r4;
      r4 = env;
      r6 = r4[1];
      r0 = void 0;
      r4 = r6 !== r0;
      if (r4) {
        r5 = "save";
        r4 = r6 !== r5;
      }
      if (r4) {
        r5 = "bookmark";
        r4 = r6 !== r5;
      }
      if (r4) {
        r4 = r3.disabled;
      }
      r1[1] = r4;
      if (r2) {
        r2 = r3.pressed;
      }
      r1[2] = r2;
      return r1;
    }, env);
  }

  // F37733 · ref
  function make37733(env) {
    return H.capture(function ref(arg1) {
      const value = env.p.p;
      const value2 = value[30];
      const get_current = value2.current;
      const value3 = env[2];
      get_current[value3] = arg1;
      return void 0;
    }, env);
  }

  // F37734 · onPress
  function make37734(env) {
    return H.capture(function onPress() {
      const value = env.p.p;
      const value2 = value[43];
      const value3 = env[0];
      const get_p = env.p;
      const value4 = get_p[5];
      const value5 = env[2];
      return value2(value3, value4, value5);
    }, env);
  }

  // F37735 · style
  function make37735(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r1 = arg1;
      r2 = r1.pressed;
      r1 = env.p.p.p;
      r3 = r1[20];
      r4 = r3.splitSegment;
      r1 = [];
      r1[0] = r4;
      r4 = env;
      r4 = r4[1];
      r0 = void 0;
      r4 = r4 !== r0;
      if (r4) {
        r4 = r3.disabled;
      }
      r1[1] = r4;
      if (r2) {
        r2 = r3.pressed;
      }
      r1[2] = r2;
      return r1;
    }, env);
  }

  // F37736 · style
  function make37736(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p.p;
      r2 = r0[20];
      r3 = r2.fileRow;
      r0 = [];
      r0[0] = r3;
      r3 = env;
      r3 = r3[4];
      r0[1] = r3;
      r3 = {borderColor: null, backgroundColor: null};
      r4 = env.p;
      r4 = r4[7];
      r5 = r4.border;
      r3.borderColor = r5;
      r4 = r4.cardBg;
      r3.backgroundColor = r4;
      r0[2] = r3;
      if (r1) {
        r1 = r2.pressed;
      }
      r0[3] = r1;
      return r0;
    }, env);
  }

  // F37737
  function make37737(env) {
    return H.capture(function fn37737(arg1) {
      return !arg1;
    }, env);
  }

  // F37738 · onPress
  function make37738(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[46];
      const value2 = env[1];
      const value3 = env[0];
      value(value2, value3);
      return void 0;
    }, env);
  }

  // F37739
  function make37739(env) {
    return H.capture(function fn37739(arg1) {
      return arg1.current;
    }, env);
  }

  // F37740 · onPress
  function make37740(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[47];
      const value2 = get_p[19];
      const value3 = env[1];
      const value4 = env[0];
      value(value2, value3, value4);
      return void 0;
    }, env);
  }

  // F38676
  function make38676(env) {
    return H.capture(function fn38676() {
      const value = env.p.p;
      const value2 = value[0];
      const value3 = value[1];
      const value4 = value3[31];
      const value5 = value2(value4);
      const get_clearDeliverableNoteIf = value5.clearDeliverableNoteIf;
      const get_p = env.p;
      const value6 = get_p[31];
      const value7 = env[0];
      const get_path = value7.path;
      get_clearDeliverableNoteIf(value6, get_path, "saved");
      return void 0;
    }, env);
  }

  // F38677
  function make38677(env) {
    return H.capture(function fn38677(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg1;
      r1 = r4;
      if (r1) {
        r2 = env;
        r3 = env.p;
        r5 = r3[0];
        r3 = r3[1];
        r3 = r3[38];
        r0 = void 0;
        r3 = Reflect.apply(r5, r0, [r3]);
        r3 = r3.orderShareTargets;
        r2 = r2[0];
        r1 = Reflect.apply(r3, r0, [r4, r2]);
      }
      return r1;
    }, env);
  }

  // F38678
  function make38678(env) {
    return H.capture(function fn38678(arg1) {
      const value = env.p.p;
      const value2 = value[0];
      const value3 = value[1];
      const value4 = value3[30];
      const value5 = value2(value4);
      const get_hasLocalDeliverable = value5.hasLocalDeliverable;
      const get_p = env.p;
      const value6 = get_p[31];
      const value7 = value3[39];
      const value8 = value2(value7);
      const get_presentationOfTurn = value8.presentationOfTurn;
      const get_turn = arg1.turn;
      const value9 = get_presentationOfTurn(get_turn);
      const value10 = env[1];
      const get_path = value10.path;
      return get_hasLocalDeliverable(value6, value9, get_path);
    }, env);
  }

  // F38679
  function make38679(env) {
    return H.capture(function fn38679(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg1;
      r0 = null;
      r1 = r4;
      if (!(r4 === r0)) {
        r3 = env;
        r5 = r4.cardId;
        r2 = r3[0];
        r1 = r4;
        if (!(!(r5 === r2))) {
          r2 = r4.file;
          r5 = r2.path;
          r2 = r3[1];
          r2 = r2.path;
          r1 = r4;
          if (!(!(r5 === r2))) {
            r2 = {};
            r7 = r2;
            r6 = r4;
            r4 = H.spread(r7, r6);
            r3 = r3[4];
            H.own(r2, "local", r3);
            r1 = r2;
          }
        }
      }
      return r1;
    }, env);
  }

  // F38680
  function make38680(env) {
    return H.capture(function fn38680(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      r0 = null;
      r1 = r4;
      if (!(r1 === r0)) {
        r3 = env;
        r2 = {};
        r6 = r2;
        r5 = r4;
        r4 = H.spread(r6, r5);
        r4 = r3[8];
        r3 = "versions.menu.missing";
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        H.own(r2, "notice", r3);
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F38681
  function make38681(env) {
    return H.capture(function fn38681(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = arg1;
      r0 = null;
      r1 = r4;
      if (!(r1 === r0)) {
        r3 = env;
        r2 = {};
        r8 = r2;
        r7 = r4;
        r4 = H.spread(r8, r7);
        r4 = env.p;
        r4 = r4[8];
        r6 = r3[2];
        r3 = "chat.tail.offlineDevice";
        r5 = "network";
        if (!(!(r6 === r5))) {
          r3 = "chat.tail.offlineNetwork";
        }
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        H.own(r2, "notice", r3);
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F38682
  function make38682(env) {
    return H.capture(function fn38682() {
      return void 0;
    }, env);
  }

  // F38683
  function make38683(env) {
    return H.capture(function fn38683() {
      const get_p = env.p;
      const value = get_p[3];
      const value2 = env[0];
      const get_file = value2.file;
      const value3 = env.p.p;
      const value4 = value3[0];
      const value5 = value3[1];
      const value6 = value5[39];
      const value7 = value4(value6);
      const get_presentationOfTurn = value7.presentationOfTurn;
      const value8 = env[1];
      const get_turn = value8.turn;
      const value9 = get_presentationOfTurn(get_turn);
      const value10 = make39113(void 0);
      return value(get_file, value10, value9, void 0, "save");
    }, env);
  }

  // F38684
  function make38684(env) {
    return H.capture(function fn38684() {
      const get_p = env.p;
      const value = get_p[3];
      const value2 = env[0];
      const get_file = value2.file;
      const value3 = env.p.p;
      const value4 = value3[0];
      const value5 = value3[1];
      const value6 = value5[39];
      const value7 = value4(value6);
      const get_presentationOfTurn = value7.presentationOfTurn;
      const value8 = env[2];
      const get_turn = value8.turn;
      const value9 = get_presentationOfTurn(get_turn);
      const value10 = make39114(void 0);
      return value(get_file, value10, value9, void 0, "save");
    }, env);
  }

  // F38685
  function make38685(env) {
    return H.capture(function fn38685(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      r0 = null;
      r1 = r4;
      if (!(r1 === r0)) {
        r3 = env;
        r2 = {};
        r6 = r2;
        r5 = r4;
        r4 = H.spread(r6, r5);
        r3 = r3[4];
        H.own(r2, "notice", r3);
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F38686
  function make38686(env) {
    return H.capture(function fn38686(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg1;
      r1 = env;
      r1 = r1[0];
      r5 = r1.turn;
      r1 = {path: null, name: null};
      r2 = r4.path;
      r1.path = r2;
      r2 = r4.name;
      r1.name = r2;
      if (!(typeof r5 === "number")) {
        r2 = {};
      } else {
        r3 = {turn: null};
        r0 = 1;
        r5 = r5 + r0;
        r3.turn = r5;
        r2 = r3;
      }
      r7 = r1;
      r6 = r2;
      r2 = H.spread(r7, r6);
      r2 = r4.size;
      if (!(typeof r2 === "number")) {
        r2 = {};
      } else {
        r3 = {size: null};
        r4 = r4.size;
        r3.size = r4;
        r2 = r3;
      }
      r7 = r1;
      r6 = r2;
      r2 = H.spread(r7, r6);
      return r1;
    }, env);
  }

  // F39113
  function make39113(env) {
    return H.capture(function fn39113() {
      return void 0;
    }, env);
  }

  // F39114
  function make39114(env) {
    return H.capture(function fn39114() {
      return void 0;
    }, env);
  }

  return make2645(void 0);
};
