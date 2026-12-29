// Metro 2721 · FileBrowserPane
module.exports = function(H) {
  // F2722
  function make2722(env) {
    return H.capture(function module2721(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_FileBrowserPane = make18108(scope);
      scope[11] = make18109(void 0);
      scope[12] = make18110(scope);
      scope[13] = make18111(void 0);
      scope[14] = make18112(void 0);
      scope[15] = make18113(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.FileBrowserPane = fn_FileBrowserPane;
      exports.default = void 0;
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
      const value19 = {kinds: null, exts: null};
      const value20 = ["image"];
      value19.kinds = value20;
      const value21 = ["png", "jpg", "jpeg", "gif", "webp", "heic", "bmp", "svg", "ico", "tiff"];
      value19.exts = value21;
      const value22 = [];
      value22[0] = value19;
      const value23 = {kinds: null, exts: null};
      const value24 = ["audio"];
      value23.kinds = value24;
      const value25 = ["mp3", "wav", "m4a", "flac", "aac", "ogg", "opus"];
      value23.exts = value25;
      value22[1] = value23;
      const value26 = {kinds: null, exts: null};
      const value27 = ["video"];
      value26.kinds = value27;
      const value28 = ["mp4", "mov", "mkv", "avi", "webm", "m4v", "flv"];
      value26.exts = value28;
      value22[2] = value26;
      const value29 = {kinds: null, exts: null};
      const value30 = ["pdf"];
      value29.kinds = value30;
      const value31 = ["pdf"];
      value29.exts = value31;
      value22[3] = value29;
      const value32 = {kinds: null, exts: null};
      const value33 = ["word"];
      value32.kinds = value33;
      const value34 = ["doc", "docx", "rtf", "pages"];
      value32.exts = value34;
      value22[4] = value32;
      const value35 = {kinds: null, exts: null};
      const value36 = ["excel"];
      value35.kinds = value36;
      const value37 = ["xls", "xlsx", "csv", "numbers"];
      value35.exts = value37;
      value22[5] = value35;
      const value38 = {kinds: null, exts: null};
      const value39 = ["ppt"];
      value38.kinds = value39;
      const value40 = ["ppt", "pptx", "key"];
      value38.exts = value40;
      value22[6] = value38;
      const value41 = {kinds: null, exts: null};
      const value42 = ["zip"];
      value41.kinds = value42;
      const value43 = ["zip", "tar", "gz", "tgz", "rar", "7z", "bz2", "xz"];
      value41.exts = value43;
      value22[7] = value41;
      const value44 = {kinds: null, exts: null};
      const value45 = ["code"];
      value44.kinds = value45;
      const value46 = ["ts", "tsx", "js", "jsx", "json", "mjs", "cjs", "py", "rs", "go", "sh", "bash", "zsh", "yml", "yaml", "toml", "css", "scss", "html", "kt", "swift", "java", "c", "h", "cpp", "sql", "xml"];
      value44.exts = value46;
      value22[8] = value44;
      const value47 = {kinds: null, exts: null};
      const value48 = ["text"];
      value47.kinds = value48;
      const value49 = ["md", "markdown", "txt", "log", "lock", "env", "gitignore"];
      value47.exts = value49;
      value22[9] = value47;
      scope[9] = value22;
      scope[10] = 300;
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value50 = {body: null, crumbBar: null, crumbScroll: null, crumbTrail: null, crumbSeat: null, crumb: null, crumbText: null, toolRow: null, count: null, iconButton: null, list: null, listContent: null, truncated: null, section: null, row: null, name: null, selectionBar: null, selectionButton: null, selectedCount: null, meta: null, day: null, empty: null, emptyText: null, notice: null, noticeText: null, noticeReason: null, retry: null, retryText: null, loadingOverlay: null};
      const value51 = {flex: 1};
      value50.body = value51;
      const value52 = {flexDirection: "row", alignItems: "center", paddingLeft: 10, paddingRight: 6, paddingVertical: 3, borderBottomWidth: null};
      const get_StyleSheet2 = imported5.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value52.borderBottomWidth = get_hairlineWidth;
      value50.crumbBar = value52;
      const value53 = {flex: 1};
      value50.crumbScroll = value53;
      const value54 = {alignItems: "center", paddingRight: 2};
      value50.crumbTrail = value54;
      const value55 = {flexDirection: "row", alignItems: "center", gap: 2};
      value50.crumbSeat = value55;
      const value56 = {paddingHorizontal: 5, paddingVertical: 4, borderRadius: 6};
      value50.crumb = value56;
      const value57 = {fontSize: 12};
      value50.crumbText = value57;
      const value58 = {flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 10, paddingTop: 2, paddingBottom: 0, gap: 8};
      value50.toolRow = value58;
      const value59 = {fontSize: 11, flexShrink: 1};
      value50.count = value59;
      const value60 = {width: 26, height: 26, borderRadius: 8, alignItems: "center", justifyContent: "center"};
      value50.iconButton = value60;
      const value61 = {flex: 1};
      value50.list = value61;
      const value62 = {paddingHorizontal: 4, paddingBottom: 72};
      value50.listContent = value62;
      const value63 = {fontSize: 10.5, paddingHorizontal: 8, paddingTop: 8};
      value50.truncated = value63;
      const value64 = {fontSize: 11, paddingHorizontal: 7, paddingTop: 4, paddingBottom: 0};
      value50.section = value64;
      const value65 = {flexDirection: "row", alignItems: "center", minHeight: 32, paddingHorizontal: 7, borderRadius: 10, gap: 5};
      value50.row = value65;
      const value66 = {flex: 1, minWidth: 0, fontSize: 13.5, paddingRight: 2};
      value50.name = value66;
      const value67 = {flexDirection: "row", alignItems: "center", borderTopWidth: null, paddingHorizontal: 8, minHeight: 44, gap: 4};
      const get_StyleSheet3 = imported5.StyleSheet;
      const get_hairlineWidth2 = get_StyleSheet3.hairlineWidth;
      value67.borderTopWidth = get_hairlineWidth2;
      value50.selectionBar = value67;
      const value68 = {paddingHorizontal: 4, paddingVertical: 12};
      value50.selectionButton = value68;
      const value69 = {flex: 1, fontSize: 11, textAlign: "center"};
      value50.selectedCount = value69;
      const value70 = {fontSize: 10.5, maxWidth: 100, flexShrink: 1, textAlign: "right"};
      value50.meta = value70;
      const value71 = {fontSize: 10.5, minWidth: 48, textAlign: "right"};
      value50.day = value71;
      const value72 = {alignItems: "center", justifyContent: "center", paddingTop: 56, gap: 10};
      value50.empty = value72;
      const value73 = {fontSize: 12};
      value50.emptyText = value73;
      const value74 = {flex: 1, alignItems: "center", justifyContent: "center", paddingHorizontal: 24, paddingBottom: 40, gap: 10};
      value50.notice = value74;
      const value75 = {fontSize: 13, textAlign: "center"};
      value50.noticeText = value75;
      const value76 = {fontSize: 11.5, textAlign: "center"};
      value50.noticeReason = value76;
      const value77 = {marginTop: 4, paddingHorizontal: 14, paddingVertical: 6, borderRadius: 999, borderWidth: null};
      const get_StyleSheet4 = imported5.StyleSheet;
      const get_hairlineWidth3 = get_StyleSheet4.hairlineWidth;
      value77.borderWidth = get_hairlineWidth3;
      value50.retry = value77;
      const value78 = {fontSize: 12};
      value50.retryText = value78;
      const value79 = {};
      const get_StyleSheet5 = imported5.StyleSheet;
      const get_absoluteFill = get_StyleSheet5.absoluteFill;
      H.spread(value79, get_absoluteFill);
      H.own(value79, "alignItems", "center");
      H.own(value79, "justifyContent", "center");
      H.own(value79, "zIndex", 5);
      value50.loadingOverlay = value79;
      const value80 = Reflect.apply(get_create, get_StyleSheet, [value50]);
      scope[16] = value80;
      exports.default = fn_FileBrowserPane;
      return void 0;
    }, env);
  }

  // F18108 · FileBrowserPane
  function make18108(env) {
    return H.capture(function FileBrowserPane(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r38 = H.scope(env);
              r2 = arg1;
              r34 = r1[0];
              r4 = r1[1];
              r0 = r4[10];
              r14 = void 0;
              r0 = Reflect.apply(r34, r14, [r0]);
              r3 = r0.c;
              r0 = 147;
              r3 = Reflect.apply(r3, r14, [r0]);
              r6 = r2.listing;
              r38[0] = r6;
              r15 = r2.loading;
              r38[1] = r15;
              r31 = r2.notice;
              r38[2] = r31;
              r10 = r2.reason;
              r38[3] = r10;
              r11 = r2.onRetry;
              r38[4] = r11;
              r44 = r2.onNavigate;
              r38[5] = r44;
              r20 = r2.showHidden;
              r38[6] = r20;
              r40 = r2.filter;
              r26 = r2.onToggleHidden;
              r8 = r2.onRefresh;
              r29 = r2.onCreateFolder;
              r0 = r2.writesPaused;
              r25 = r2.onToggleWritesPaused;
              r24 = r2.onUpload;
              r13 = r2.uploading;
              r30 = r2.onCancelUpload;
              r45 = r2.canOpen;
              r38[7] = r45;
              r37 = r2.onOpenFile;
              r38[8] = r37;
              r17 = r2.onFileMenu;
              r38[9] = r17;
              r12 = r2.referenceKey;
              r27 = r2.onReference;
              r38[10] = r27;
              r28 = r2.onProjectRoot;
              r7 = r2.busyPath;
              r5 = r2.failedPath;
              r2 = r2.failedReason;
              r9 = false;
              r16 = false;
              if (r0 === r14) { block = 244; continue; }
              r16 = r0;
            case 244:
              handler = -1;
              r0 = null;
              r18 = null;
              if (r13 === r14) { block = 255; continue; }
              r18 = r13;
            case 255:
              handler = -1;
              r36 = "";
              r22 = r36;
              if (r12 === r14) { block = 269; continue; }
              r22 = r12;
            case 269:
              handler = -1;
              r38[11] = r22;
              r46 = null;
              if (r7 === r14) { block = 282; continue; }
              r46 = r7;
            case 282:
              handler = -1;
              r38[12] = r46;
              r43 = null;
              if (r5 === r14) { block = 295; continue; }
              r43 = r5;
            case 295:
              handler = -1;
              r38[13] = r43;
              r42 = null;
              if (r2 === r14) { block = 308; continue; }
              r42 = r2;
            case 308:
              handler = -1;
              r38[14] = r42;
              r2 = r4[11];
              r2 = Reflect.apply(r34, r14, [r2]);
              r2 = r2.useTheme;
              r2 = Reflect.apply(r2, r14, []);
              r2 = r2.colors;
              r38[15] = r2;
              r5 = r4[12];
              r5 = Reflect.apply(r34, r14, [r5]);
              r5 = r5.useT;
              r32 = Reflect.apply(r5, r14, []);
              r38[16] = r32;
              r7 = r1[3];
              r5 = r7.useState;
              r12 = Reflect.apply(r5, r14, [r9]);
              r21 = r12;
              r5 = H.begin(r21);
              r12 = r21;
              step = H.next(r5); if (step) { r19 = step.value; } else { r5 = r19 = void 0; };
              r12 = r5;
              r13 = r12 === r14;
              r12 = void 0;
              if (r13) { block = 403; continue; }
              r12 = r19;
            case 403:
              handler = -1;
              r38[17] = r12;
              r19 = void 0;
              if (r13) { block = 437; continue; }
              step = H.next(r5); if (step) { r23 = step.value; } else { r5 = r23 = void 0; };
              r21 = r5;
              r21 = r21 === r14;
              r19 = void 0;
              r13 = r21;
              if (r21) { block = 437; continue; }
              r19 = r23;
              r13 = r21;
            case 437:
              handler = -1;
              r38[18] = r19;
              if (r13) { block = 447; continue; }
              H.close(r5, false);
            case 447:
              handler = -1;
              r13 = r7.useState;
              r5 = "name";
              r13 = Reflect.apply(r13, r14, [r5]);
              r21 = r13;
              r5 = H.begin(r21);
              r13 = r21;
              step = H.next(r5); if (step) { r23 = step.value; } else { r5 = r23 = void 0; };
              r13 = r5;
              r13 = r13 === r14;
              r19 = void 0;
              if (r13) { block = 489; continue; }
              r19 = r23;
            case 489:
              handler = -1;
              r35 = void 0;
              if (r13) { block = 519; continue; }
              step = H.next(r5); if (step) { r23 = step.value; } else { r5 = r23 = void 0; };
              r21 = r5;
              r21 = r21 === r14;
              r35 = void 0;
              r13 = r21;
              if (r21) { block = 519; continue; }
              r35 = r23;
              r13 = r21;
            case 519:
              handler = -1;
              if (r13) { block = 525; continue; }
              H.close(r5, false);
            case 525:
              handler = -1;
              r5 = r7.useState;
              r9 = Reflect.apply(r5, r14, [r9]);
              r23 = r9;
              r5 = H.begin(r23);
              r9 = r23;
              step = H.next(r5); if (step) { r13 = step.value; } else { r5 = r13 = void 0; };
              r9 = r5;
              r9 = r9 === r14;
              r21 = void 0;
              if (r9) { block = 563; continue; }
              r21 = r13;
            case 563:
              handler = -1;
              r38[19] = r21;
              r13 = void 0;
              if (r9) { block = 597; continue; }
              step = H.next(r5); if (step) { r33 = step.value; } else { r5 = r33 = void 0; };
              r23 = r5;
              r23 = r23 === r14;
              r13 = void 0;
              r9 = r23;
              if (r23) { block = 597; continue; }
              r13 = r33;
              r9 = r23;
            case 597:
              handler = -1;
              r38[20] = r13;
              if (r9) { block = 607; continue; }
              H.close(r5, false);
            case 607:
              handler = -1;
              r13 = r3[0];
              r5 = globalThis;
              r23 = H.globalValue("Symbol");
              r9 = r23.for;
              r39 = "react.memo_cache_sentinel";
              r9 = Reflect.apply(r9, r23, [r39]);
              if (r13 === r9) { block = 643; continue; }
              r13 = r3[0];
              block = 673; continue;
            case 643:
              handler = -1;
              r9 = H.globalValue("Set");
              r23 = void 0;
              r59 = r23;
              r9 = Reflect.construct(r9, []);
              r9 = H.isObject(r9) ? r9 : r23;
              r23 = 0;
              r3[r23] = r9;
              r13 = r9;
            case 673:
              handler = -1;
              r9 = r7.useState;
              r13 = Reflect.apply(r9, r14, [r13]);
              r41 = r13;
              r9 = H.begin(r41);
              r13 = r41;
              step = H.next(r9); if (step) { r23 = step.value; } else { r9 = r23 = void 0; };
              r13 = r9;
              r13 = r13 === r14;
              r33 = void 0;
              if (r13) { block = 711; continue; }
              r33 = r23;
            case 711:
              handler = -1;
              r38[21] = r33;
              r23 = void 0;
              if (r13) { block = 745; continue; }
              step = H.next(r9); if (step) { r47 = step.value; } else { r9 = r47 = void 0; };
              r41 = r9;
              r41 = r41 === r14;
              r23 = void 0;
              r13 = r41;
              if (r41) { block = 745; continue; }
              r23 = r47;
              r13 = r41;
            case 745:
              handler = -1;
              r38[22] = r23;
              if (r13) { block = 755; continue; }
              H.close(r9, false);
            case 755:
              handler = -1;
              r9 = r7.useRef;
              r9 = Reflect.apply(r9, r14, [r0]);
              r38[23] = r9;
              r9 = r6 == r0;
              r23 = void 0;
              if (r9) { block = 783; continue; }
              r23 = r6.path;
            case 783:
              handler = -1;
              if (!(r23 == r0)) { block = 790; continue; }
              r23 = r36;
            case 790:
              handler = -1;
              r13 = r3[1];
              r41 = H.globalValue("Symbol");
              r9 = r41.for;
              r9 = Reflect.apply(r9, r41, [r39]);
              if (r13 === r9) { block = 820; continue; }
              r41 = r3[1];
              block = 835; continue;
            case 820:
              handler = -1;
              r9 = make28660(r38);
              r13 = 1;
              r3[r13] = r9;
              r41 = r9;
            case 835:
              handler = -1;
              r9 = r3[2];
              if (!(r9 === r23)) { block = 857; continue; }
              r9 = r3[3];
              if (!(r9 === r22)) { block = 857; continue; }
              r13 = r3[4];
              block = 893; continue;
            case 857:
              handler = -1;
              r9 = [];
              r9[0] = r23;
              r9[1] = r22;
              r47 = 2;
              r3[r47] = r23;
              r47 = 3;
              r3[r47] = r22;
              r47 = 4;
              r3[r47] = r9;
              r13 = r9;
            case 893:
              handler = -1;
              r9 = r7.useEffect;
              r9 = Reflect.apply(r9, r14, [r41, r13]);
              r13 = r3[5];
              r41 = r6 == r0;
              r9 = void 0;
              if (r41) { block = 922; continue; }
              r9 = r6.entries;
            case 922:
              handler = -1;
              if (!(r13 === r9)) { block = 932; continue; }
              r13 = r3[6];
              block = 968; continue;
            case 932:
              handler = -1;
              r9 = r6 == r0;
              r47 = void 0;
              if (r9) { block = 946; continue; }
              r47 = r6.entries;
            case 946:
              handler = -1;
              r9 = make28661(r38);
              r41 = 5;
              r3[r41] = r47;
              r41 = 6;
              r3[r41] = r9;
              r13 = r9;
            case 968:
              handler = -1;
              r9 = r3[7];
              if (!(r9 === r6)) { block = 982; continue; }
              r9 = r3[8];
              block = 1007; continue;
            case 982:
              handler = -1;
              r41 = [];
              r41[0] = r6;
              r47 = 7;
              r3[r47] = r6;
              r47 = 8;
              r3[r47] = r41;
              r9 = r41;
            case 1007:
              handler = -1;
              r7 = r7.useEffect;
              r7 = Reflect.apply(r7, r14, [r13, r9]);
              r9 = r3[9];
              r13 = H.globalValue("Symbol");
              r7 = r13.for;
              r7 = Reflect.apply(r7, r13, [r39]);
              if (r9 === r7) { block = 1048; continue; }
              r7 = r3[9];
              block = 1063; continue;
            case 1048:
              handler = -1;
              r9 = make28662(r38);
              r13 = 9;
              r3[r13] = r9;
              r7 = r9;
            case 1063:
              handler = -1;
              r38[24] = r7;
              r7 = r3[10];
              if (!(r7 === r40)) { block = 1126; continue; }
              r9 = r3[11];
              r13 = r6 == r0;
              r7 = void 0;
              if (r13) { block = 1093; continue; }
              r7 = r6.entries;
            case 1093:
              handler = -1;
              if (!(r9 === r7)) { block = 1126; continue; }
              r7 = r3[12];
              if (!(r7 === r20)) { block = 1126; continue; }
              r7 = r3[13];
              if (!(r7 === r19)) { block = 1126; continue; }
              r13 = r3[14];
              r9 = r3[15];
              block = 1352; continue;
            case 1126:
              handler = -1;
              r7 = r6 == r0;
              r41 = void 0;
              if (r7) { block = 1140; continue; }
              r41 = r6.entries;
            case 1140:
              handler = -1;
              if (!(r41 == r0)) { block = 1148; continue; }
              r41 = [];
            case 1148:
              handler = -1;
              r39 = r40;
              if (!(r40 == r0)) { block = 1158; continue; }
              r39 = r36;
            case 1158:
              handler = -1;
              r7 = r39.trim;
              r39 = Reflect.apply(r7, r39, []);
              r7 = r39.toLowerCase;
              r7 = Reflect.apply(r7, r39, []);
              r38[25] = r7;
              r7 = r3[16];
              if (!(r7 === r20)) { block = 1194; continue; }
              r39 = r3[17];
              block = 1216; continue;
            case 1194:
              handler = -1;
              r7 = make28663(r38);
              r47 = 16;
              r3[r47] = r20;
              r47 = 17;
              r3[r47] = r7;
              r39 = r7;
            case 1216:
              handler = -1;
              r7 = r41.filter;
              r41 = Reflect.apply(r7, r41, [r39]);
              r39 = r41.filter;
              r7 = make28664(r38);
              r7 = Reflect.apply(r39, r41, [r7]);
              r4 = r4[13];
              r4 = Reflect.apply(r34, r14, [r4]);
              r4 = r4.sortedDirectoryEntries;
              r39 = Reflect.apply(r4, r14, [r7, r19]);
              r7 = r39.filter;
              r4 = r1[14];
              r4 = Reflect.apply(r7, r39, [r4]);
              r34 = r39.filter;
              r7 = r1[13];
              r7 = Reflect.apply(r34, r39, [r7]);
              r34 = 10;
              r3[r34] = r40;
              r34 = r6 == r0;
              r39 = void 0;
              if (r34) { block = 1311; continue; }
              r39 = r6.entries;
            case 1311:
              handler = -1;
              r34 = 11;
              r3[r34] = r39;
              r34 = 12;
              r3[r34] = r20;
              r34 = 13;
              r3[r34] = r19;
              r34 = 14;
              r3[r34] = r4;
              r34 = 15;
              r3[r34] = r7;
              r9 = r7;
              r13 = r4;
            case 1352:
              handler = -1;
              r4 = r3[18];
              if (!(r4 === r13)) { block = 1374; continue; }
              r4 = r3[19];
              if (!(r4 === r9)) { block = 1374; continue; }
              r41 = r3[20];
              block = 1412; continue;
            case 1374:
              handler = -1;
              r4 = {folders: null, files: null};
              r4.folders = r13;
              r4.files = r9;
              r7 = 18;
              r3[r7] = r13;
              r7 = 19;
              r3[r7] = r9;
              r7 = 20;
              r3[r7] = r4;
              r41 = r4;
            case 1412:
              handler = -1;
              r4 = r41.folders;
              r7 = r4.length;
              r4 = r41.files;
              r4 = r4.length;
              r34 = r7 + r4;
              r7 = r3[21];
              r4 = r41.files;
              if (!(r7 === r4)) { block = 1483; continue; }
              r7 = r3[22];
              r4 = r41.folders;
              if (!(r7 === r4)) { block = 1483; continue; }
              r4 = r3[23];
              if (!(r4 === r32)) { block = 1483; continue; }
              r39 = r3[24];
              block = 1894; continue;
            case 1483:
              handler = -1;
              r4 = [];
              r7 = r41.folders;
              r7 = r7.length;
              r9 = 0;
              if (!(r7 > r9)) { block = 1670; continue; }
              r7 = r3[25];
              if (!(r7 === r32)) { block = 1521; continue; }
              r48 = r3[26];
              block = 1547; continue;
            case 1521:
              handler = -1;
              r7 = "misc.files.folders";
              r7 = Reflect.apply(r32, r14, [r7]);
              r13 = 25;
              r3[r13] = r32;
              r13 = 26;
              r3[r13] = r7;
              r48 = r7;
            case 1547:
              handler = -1;
              r7 = r3[27];
              if (!(r7 === r48)) { block = 1561; continue; }
              r13 = r3[28];
              block = 1592; continue;
            case 1561:
              handler = -1;
              r7 = {kind: "section", key: "section:folders", title: null};
              r7.title = r48;
              r47 = 27;
              r3[r47] = r48;
              r47 = 28;
              r3[r47] = r7;
              r13 = r7;
            case 1592:
              handler = -1;
              r7 = r4.push;
              r7 = Reflect.apply(r7, r4, [r13]);
              r47 = r41.folders;
              r7 = r47;
              r13 = H.begin(r7);
            case 1614:
              handler = -1;
              r47 = r7;
              step = H.next(r13); if (step) { r49 = step.value; } else { r13 = r49 = void 0; };
              r47 = r13;
              if (r47 === r14) { block = 1670; continue; }
              handler = 1663;
              r48 = r4.push;
              r47 = {kind: "row", key: null, entry: null};
              r50 = r49.path;
              r47.key = r50;
              r47.entry = r49;
              r47 = Reflect.apply(r48, r4, [r47]);
              block = 1614; continue;
            case 1663:
              handler = -1;
              r7 = caught;
              H.close(r13, true);
              throw r7;
            case 1670:
              handler = -1;
              r7 = r41.files;
              r7 = r7.length;
              if (!(r7 > r9)) { block = 1851; continue; }
              r7 = r3[29];
              if (!(r7 === r32)) { block = 1702; continue; }
              r47 = r3[30];
              block = 1728; continue;
            case 1702:
              handler = -1;
              r7 = "misc.files.files";
              r7 = Reflect.apply(r32, r14, [r7]);
              r9 = 29;
              r3[r9] = r32;
              r9 = 30;
              r3[r9] = r7;
              r47 = r7;
            case 1728:
              handler = -1;
              r7 = r3[31];
              if (!(r7 === r47)) { block = 1742; continue; }
              r9 = r3[32];
              block = 1773; continue;
            case 1742:
              handler = -1;
              r7 = {kind: "section", key: "section:files", title: null};
              r7.title = r47;
              r13 = 31;
              r3[r13] = r47;
              r13 = 32;
              r3[r13] = r7;
              r9 = r7;
            case 1773:
              handler = -1;
              r7 = r4.push;
              r7 = Reflect.apply(r7, r4, [r9]);
              r13 = r41.files;
              r7 = r13;
              r9 = H.begin(r7);
            case 1795:
              handler = -1;
              r13 = r7;
              step = H.next(r9); if (step) { r48 = step.value; } else { r9 = r48 = void 0; };
              r13 = r9;
              if (r13 === r14) { block = 1851; continue; }
              handler = 1844;
              r47 = r4.push;
              r13 = {kind: "row", key: null, entry: null};
              r49 = r48.path;
              r13.key = r49;
              r13.entry = r48;
              r13 = Reflect.apply(r47, r4, [r13]);
              block = 1795; continue;
            case 1844:
              handler = -1;
              r7 = caught;
              H.close(r9, true);
              throw r7;
            case 1851:
              handler = -1;
              r9 = r41.files;
              r7 = 21;
              r3[r7] = r9;
              r9 = r41.folders;
              r7 = 22;
              r3[r7] = r9;
              r7 = 23;
              r3[r7] = r32;
              r7 = 24;
              r3[r7] = r4;
              r39 = r4;
            case 1894:
              handler = -1;
              r4 = r3[33];
              if (!(r4 === r12)) { block = 1908; continue; }
              r9 = r3[34];
              block = 1930; continue;
            case 1908:
              handler = -1;
              r4 = make28665(r38);
              r7 = 33;
              r3[r7] = r12;
              r7 = 34;
              r3[r7] = r4;
              r9 = r4;
            case 1930:
              handler = -1;
              r4 = r3[35];
              if (!(r4 === r45)) { block = 1968; continue; }
              r4 = r3[36];
              if (!(r4 === r44)) { block = 1968; continue; }
              r4 = r3[37];
              if (!(r4 === r37)) { block = 1968; continue; }
              r4 = r3[38];
              if (!(r4 === r21)) { block = 1968; continue; }
              r13 = r3[39];
              block = 2011; continue;
            case 1968:
              handler = -1;
              r4 = make28666(r38);
              r7 = 35;
              r3[r7] = r45;
              r7 = 36;
              r3[r7] = r44;
              r7 = 37;
              r3[r7] = r37;
              r7 = 38;
              r3[r7] = r21;
              r7 = 39;
              r3[r7] = r4;
              r13 = r4;
            case 2011:
              handler = -1;
              r38[26] = r13;
              r4 = r3[40];
              if (!(r4 === r46)) { block = 2182; continue; }
              r4 = r3[41];
              if (!(r4 === r45)) { block = 2182; continue; }
              r7 = r3[42];
              r4 = r2.text;
              if (!(r7 === r4)) { block = 2182; continue; }
              r7 = r3[43];
              r4 = r2.textMuted;
              if (!(r7 === r4)) { block = 2182; continue; }
              r7 = r3[44];
              r4 = r2.textSecondary;
              if (!(r7 === r4)) { block = 2182; continue; }
              r7 = r3[45];
              r4 = r2.warn;
              if (!(r7 === r4)) { block = 2182; continue; }
              r4 = r3[46];
              if (!(r4 === r43)) { block = 2182; continue; }
              r4 = r3[47];
              if (!(r4 === r42)) { block = 2182; continue; }
              r4 = r3[48];
              if (!(r4 === r17)) { block = 2182; continue; }
              r4 = r3[49];
              if (!(r4 === r27)) { block = 2182; continue; }
              r4 = r3[50];
              if (!(r4 === r13)) { block = 2182; continue; }
              r4 = r3[51];
              if (!(r4 === r22)) { block = 2182; continue; }
              r4 = r3[52];
              if (!(r4 === r33)) { block = 2182; continue; }
              r4 = r3[53];
              if (!(r4 === r21)) { block = 2182; continue; }
              r4 = r3[54];
              if (!(r4 === r32)) { block = 2182; continue; }
              r4 = r3[55];
              if (!(r4 === r12)) { block = 2182; continue; }
              r37 = r3[56];
              block = 2330; continue;
            case 2182:
              handler = -1;
              r4 = make28667(r38);
              r7 = 40;
              r3[r7] = r46;
              r7 = 41;
              r3[r7] = r45;
              r45 = r2.text;
              r7 = 42;
              r3[r7] = r45;
              r45 = r2.textMuted;
              r7 = 43;
              r3[r7] = r45;
              r45 = r2.textSecondary;
              r7 = 44;
              r3[r7] = r45;
              r45 = r2.warn;
              r7 = 45;
              r3[r7] = r45;
              r7 = 46;
              r3[r7] = r43;
              r7 = 47;
              r3[r7] = r42;
              r7 = 48;
              r3[r7] = r17;
              r7 = 49;
              r3[r7] = r27;
              r7 = 50;
              r3[r7] = r13;
              r7 = 51;
              r3[r7] = r22;
              r7 = 52;
              r3[r7] = r33;
              r7 = 53;
              r3[r7] = r21;
              r7 = 54;
              r3[r7] = r32;
              r7 = 55;
              r3[r7] = r12;
              r7 = 56;
              r3[r7] = r4;
              r37 = r4;
            case 2330:
              handler = -1;
              r38[27] = r37;
              r7 = r3[57];
              r4 = r2.border;
              if (!(r7 === r4)) { block = 2432; continue; }
              r7 = r3[58];
              r4 = r2.surface;
              if (!(r7 === r4)) { block = 2432; continue; }
              r7 = r3[59];
              r4 = r2.text;
              if (!(r7 === r4)) { block = 2432; continue; }
              r7 = r3[60];
              r4 = r2.textMuted;
              if (!(r7 === r4)) { block = 2432; continue; }
              r4 = r3[61];
              if (!(r4 === r15)) { block = 2432; continue; }
              r4 = r3[62];
              if (!(r4 === r31)) { block = 2432; continue; }
              r4 = r3[63];
              if (!(r4 === r11)) { block = 2432; continue; }
              r4 = r3[64];
              if (!(r4 === r10)) { block = 2432; continue; }
              r4 = r3[65];
              if (!(r4 === r32)) { block = 2432; continue; }
              r17 = r3[66];
              block = 2530; continue;
            case 2432:
              handler = -1;
              r4 = make28668(r38);
              r12 = r2.border;
              r7 = 57;
              r3[r7] = r12;
              r12 = r2.surface;
              r7 = 58;
              r3[r7] = r12;
              r12 = r2.text;
              r7 = 59;
              r3[r7] = r12;
              r12 = r2.textMuted;
              r7 = 60;
              r3[r7] = r12;
              r7 = 61;
              r3[r7] = r15;
              r7 = 62;
              r3[r7] = r31;
              r7 = 63;
              r3[r7] = r11;
              r7 = 64;
              r3[r7] = r10;
              r7 = 65;
              r3[r7] = r32;
              r7 = 66;
              r3[r7] = r4;
              r17 = r4;
            case 2530:
              handler = -1;
              r7 = r3[67];
              r4 = r2.border;
              if (!(r7 === r4)) { block = 2731; continue; }
              r7 = r3[68];
              r4 = r2.surface;
              if (!(r7 === r4)) { block = 2731; continue; }
              r7 = r3[69];
              r4 = r2.text;
              if (!(r7 === r4)) { block = 2731; continue; }
              r7 = r3[70];
              r4 = r2.textMuted;
              if (!(r7 === r4)) { block = 2731; continue; }
              r7 = r3[71];
              r4 = r2.textSecondary;
              if (!(r7 === r4)) { block = 2731; continue; }
              r7 = r3[72];
              r10 = r6 == r0;
              r4 = void 0;
              if (r10) { block = 2629; continue; }
              r4 = r6.crumbs;
            case 2629:
              handler = -1;
              if (!(r7 === r4)) { block = 2731; continue; }
              r7 = r3[73];
              r10 = r6 == r0;
              r4 = void 0;
              if (r10) { block = 2652; continue; }
              r4 = r6.home;
            case 2652:
              handler = -1;
              if (!(r7 === r4)) { block = 2731; continue; }
              r7 = r3[74];
              r10 = r6 == r0;
              r4 = void 0;
              if (r10) { block = 2674; continue; }
              r4 = r6.path;
            case 2674:
              handler = -1;
              if (!(r7 === r4)) { block = 2731; continue; }
              r4 = r3[75];
              if (!(r4 === r31)) { block = 2731; continue; }
              r4 = r3[76];
              if (!(r4 === r9)) { block = 2731; continue; }
              r4 = r3[77];
              if (!(r4 === r44)) { block = 2731; continue; }
              r4 = r3[78];
              if (!(r4 === r32)) { block = 2731; continue; }
              r13 = r3[79];
              r12 = r3[80];
              r11 = r3[81];
              r10 = r3[82];
              block = 2957; continue;
            case 2731:
              handler = -1;
              r4 = r1[4];
              r4 = r4.View;
              r7 = r1[16];
              r7 = r7.body;
              r42 = null;
              if (!(r31 === r0)) { block = 2764; continue; }
              r43 = make28669(r38);
              r42 = Reflect.apply(r43, r14, []);
            case 2764:
              handler = -1;
              r45 = r2.border;
              r43 = 67;
              r3[r43] = r45;
              r45 = r2.surface;
              r43 = 68;
              r3[r43] = r45;
              r45 = r2.text;
              r43 = 69;
              r3[r43] = r45;
              r45 = r2.textMuted;
              r43 = 70;
              r3[r43] = r45;
              r45 = r2.textSecondary;
              r43 = 71;
              r3[r43] = r45;
              r43 = r6 == r0;
              r45 = void 0;
              if (r43) { block = 2839; continue; }
              r45 = r6.crumbs;
            case 2839:
              handler = -1;
              r43 = 72;
              r3[r43] = r45;
              r43 = r6 == r0;
              r45 = void 0;
              if (r43) { block = 2861; continue; }
              r45 = r6.home;
            case 2861:
              handler = -1;
              r43 = 73;
              r3[r43] = r45;
              r43 = r6 == r0;
              r45 = void 0;
              if (r43) { block = 2882; continue; }
              r45 = r6.path;
            case 2882:
              handler = -1;
              r43 = 74;
              r3[r43] = r45;
              r43 = 75;
              r3[r43] = r31;
              r43 = 76;
              r3[r43] = r9;
              r43 = 77;
              r3[r43] = r44;
              r43 = 78;
              r3[r43] = r32;
              r43 = 79;
              r3[r43] = r4;
              r43 = 80;
              r3[r43] = r7;
              r43 = 81;
              r3[r43] = r9;
              r43 = 82;
              r3[r43] = r42;
              r10 = r42;
              r11 = r9;
              r12 = r7;
              r13 = r4;
            case 2957:
              handler = -1;
              r7 = r3[83];
              r4 = r2.textMuted;
              if (!(r7 === r4)) { block = 3035; continue; }
              r4 = r3[84];
              if (!(r4 === r41)) { block = 3035; continue; }
              r4 = r3[85];
              if (!(r4 === r15)) { block = 3035; continue; }
              r4 = r3[86];
              if (!(r4 === r31)) { block = 3035; continue; }
              r4 = r3[87];
              if (!(r4 === r8)) { block = 3035; continue; }
              r4 = r3[88];
              if (!(r4 === r32)) { block = 3035; continue; }
              r4 = r3[89];
              if (!(r4 === r34)) { block = 3035; continue; }
              r4 = r3[90];
              if (!(r4 === r18)) { block = 3035; continue; }
              r9 = r3[91];
              block = 3464; continue;
            case 3035:
              handler = -1;
              r4 = null;
              if (!(r31 === r0)) { block = 3393; continue; }
              r48 = r1[8];
              r43 = r48.jsxs;
              r7 = r1[4];
              r42 = r7.View;
              r7 = {style: null, children: null};
              r47 = r1[16];
              r44 = r47.toolRow;
              r7.style = r44;
              r46 = r48.jsx;
              r44 = r1[6];
              r45 = r44.default;
              r44 = {style: null, numberOfLines: 1, children: null};
              r49 = r47.count;
              r47 = [];
              r47[0] = r49;
              r49 = {color: null};
              r50 = r2.textMuted;
              r49.color = r50;
              r47[1] = r49;
              r44.style = r47;
              r47 = r18;
              if (!(r47 === r0)) { block = 3223; continue; }
              r50 = 0;
              r49 = r36;
              if (r34 === r50) { block = 3220; continue; }
              r51 = {folders: null, files: null};
              r50 = r41.folders;
              r50 = r50.length;
              r51.folders = r50;
              r50 = r41.files;
              r50 = r50.length;
              r51.files = r50;
              r50 = "misc.files.count";
              r51 = Reflect.apply(r32, r14, [r50, r51]);
              r50 = H.globalValue("HermesInternal");
              r50 = r50.concat;
              r49 = Reflect.apply(r50, r36, [r51]);
            case 3220:
              handler = -1;
              r47 = r49;
            case 3223:
              handler = -1;
              r44.children = r47;
              r45 = Reflect.apply(r46, r14, [r45, r44]);
              r44 = [];
              r44[0] = r45;
              r47 = r48.jsx;
              r45 = r1[5];
              r46 = r45.default;
              r45 = {style: null, accessibilityRole: "button", accessibilityLabel: null, disabled: null, accessibilityState: null, hitSlop: 6, onPress: null, children: null};
              r49 = r1[12];
              r45.style = r49;
              if (r15) { block = 3287; continue; }
              r49 = "misc.files.refresh";
              r49 = Reflect.apply(r32, r14, [r49]);
              block = 3296; continue;
            case 3287:
              handler = -1;
              r50 = "common.retrying";
              r49 = Reflect.apply(r32, r14, [r50]);
            case 3296:
              handler = -1;
              r45.accessibilityLabel = r49;
              r45.disabled = r15;
              r49 = {busy: null, disabled: null};
              r49.busy = r15;
              r49.disabled = r15;
              r45.accessibilityState = r49;
              r45.onPress = r8;
              r50 = r48.jsx;
              r48 = r1[2];
              r49 = r48.default;
              r48 = {busy: null, size: 16, color: null};
              r48.busy = r15;
              r51 = r2.textMuted;
              r48.color = r51;
              r48 = Reflect.apply(r50, r14, [r49, r48]);
              r45.children = r48;
              r45 = Reflect.apply(r47, r14, [r46, r45]);
              r44[1] = r45;
              r7.children = r44;
              r4 = Reflect.apply(r43, r14, [r42, r7]);
            case 3393:
              handler = -1;
              r42 = r2.textMuted;
              r7 = 83;
              r3[r7] = r42;
              r7 = 84;
              r3[r7] = r41;
              r7 = 85;
              r3[r7] = r15;
              r7 = 86;
              r3[r7] = r31;
              r7 = 87;
              r3[r7] = r8;
              r7 = 88;
              r3[r7] = r32;
              r7 = 89;
              r3[r7] = r34;
              r7 = 90;
              r3[r7] = r18;
              r7 = 91;
              r3[r7] = r4;
              r9 = r4;
            case 3464:
              handler = -1;
              r7 = r3[92];
              r4 = r2.textMuted;
              if (!(r7 === r4)) { block = 3550; continue; }
              r4 = r3[93];
              if (!(r4 === r40)) { block = 3550; continue; }
              r4 = r3[94];
              if (!(r4 === r39)) { block = 3550; continue; }
              r4 = r3[95];
              if (!(r4 === r6)) { block = 3550; continue; }
              r4 = r3[96];
              if (!(r4 === r31)) { block = 3550; continue; }
              r4 = r3[97];
              if (!(r4 === r23)) { block = 3550; continue; }
              r4 = r3[98];
              if (!(r4 === r37)) { block = 3550; continue; }
              r4 = r3[99];
              if (!(r4 === r32)) { block = 3550; continue; }
              r4 = r3[100];
              if (!(r4 === r34)) { block = 3550; continue; }
              r8 = r3[101];
              block = 4064; continue;
            case 3550:
              handler = -1;
              r4 = null;
              if (!(r31 === r0)) { block = 3986; continue; }
              r44 = r1[8];
              r42 = r44.jsx;
              r45 = r1[4];
              r41 = r45.FlatList;
              r7 = {data: null, keyExtractor: null, keyboardShouldPersistTaps: "handled", style: null, contentContainerStyle: null, showsVerticalScrollIndicator: false, renderItem: null, ListEmptyComponent: null, ListFooterComponent: null};
              r7.data = r39;
              r43 = r1[11];
              r7.keyExtractor = r43;
              r47 = r1[16];
              r43 = r47.list;
              r7.style = r43;
              r43 = r47.listContent;
              r7.contentContainerStyle = r43;
              r43 = make28670(r38);
              r7.renderItem = r43;
              r46 = 0;
              r43 = void 0;
              if (!(r34 === r46)) { block = 3854; continue; }
              r48 = r44.jsxs;
              r46 = r45.View;
              r45 = {style: null, children: null};
              r49 = r47.empty;
              r45.style = r49;
              r51 = r44.jsx;
              r50 = r1[0];
              r49 = r1[1];
              r49 = r49[9];
              r49 = Reflect.apply(r50, r14, [r49]);
              r50 = r49.IconFolderClose16;
              r49 = {size: 28, color: null};
              r52 = r2.textMuted;
              r49.color = r52;
              r50 = Reflect.apply(r51, r14, [r50, r49]);
              r49 = [];
              r49[0] = r50;
              r52 = r44.jsx;
              r50 = r1[6];
              r51 = r50.default;
              r50 = {style: null, children: null};
              r54 = r47.emptyText;
              r53 = [];
              r53[0] = r54;
              r54 = {color: null};
              r55 = r2.textMuted;
              r54.color = r55;
              r53[1] = r54;
              r50.style = r53;
              r54 = r40;
              if (!(r54 == r0)) { block = 3798; continue; }
              r54 = r36;
            case 3798:
              handler = -1;
              r53 = r54.trim;
              r53 = Reflect.apply(r53, r54, []);
              if (r53) { block = 3821; continue; }
              r53 = "misc.files.empty";
              r53 = Reflect.apply(r32, r14, [r53]);
              block = 3830; continue;
            case 3821:
              handler = -1;
              r54 = "misc.files.filterNone";
              r53 = Reflect.apply(r32, r14, [r54]);
            case 3830:
              handler = -1;
              r50.children = r53;
              r50 = Reflect.apply(r52, r14, [r51, r50]);
              r49[1] = r50;
              r45.children = r49;
              r43 = Reflect.apply(r48, r14, [r46, r45]);
            case 3854:
              handler = -1;
              r7.ListEmptyComponent = r43;
              r43 = r6 == r0;
              r45 = void 0;
              if (r43) { block = 3873; continue; }
              r45 = r6.truncated;
            case 3873:
              handler = -1;
              r43 = void 0;
              if (!r45) { block = 3975; continue; }
              r46 = r44.jsx;
              r44 = r1[6];
              r45 = r44.default;
              r44 = {style: null, children: null};
              r48 = r47.truncated;
              r47 = [];
              r47[0] = r48;
              r48 = {color: null};
              r49 = r2.textMuted;
              r48.color = r49;
              r47[1] = r48;
              r44.style = r47;
              r48 = {count: null};
              r47 = r6.entries;
              r47 = r47.length;
              r48.count = r47;
              r47 = "misc.files.truncated";
              r47 = Reflect.apply(r32, r14, [r47, r48]);
              r44.children = r47;
              r43 = Reflect.apply(r46, r14, [r45, r44]);
            case 3975:
              handler = -1;
              r7.ListFooterComponent = r43;
              r4 = Reflect.apply(r42, r14, [r41, r7, r23]);
            case 3986:
              handler = -1;
              r41 = r2.textMuted;
              r7 = 92;
              r3[r7] = r41;
              r7 = 93;
              r3[r7] = r40;
              r7 = 94;
              r3[r7] = r39;
              r7 = 95;
              r3[r7] = r6;
              r7 = 96;
              r3[r7] = r31;
              r7 = 97;
              r3[r7] = r23;
              r7 = 98;
              r3[r7] = r37;
              r7 = 99;
              r3[r7] = r32;
              r7 = 100;
              r3[r7] = r34;
              r7 = 101;
              r3[r7] = r4;
              r8 = r4;
            case 4064:
              handler = -1;
              r7 = r3[102];
              r4 = r2.border;
              if (!(r7 === r4)) { block = 4204; continue; }
              r7 = r3[103];
              r4 = r2.primary;
              if (!(r7 === r4)) { block = 4204; continue; }
              r7 = r3[104];
              r4 = r2.sidebarBackground;
              if (!(r7 === r4)) { block = 4204; continue; }
              r7 = r3[105];
              r4 = r2.textMuted;
              if (!(r7 === r4)) { block = 4204; continue; }
              r7 = r3[106];
              r4 = r2.textSecondary;
              if (!(r7 === r4)) { block = 4204; continue; }
              r7 = r3[107];
              r34 = r6 == r0;
              r4 = void 0;
              if (r34) { block = 4151; continue; }
              r4 = r6.entries;
            case 4151:
              handler = -1;
              if (!(r7 === r4)) { block = 4204; continue; }
              r4 = r3[108];
              if (!(r4 === r31)) { block = 4204; continue; }
              r4 = r3[109];
              if (!(r4 === r27)) { block = 4204; continue; }
              r4 = r3[110];
              if (!(r4 === r33)) { block = 4204; continue; }
              r4 = r3[111];
              if (!(r4 === r21)) { block = 4204; continue; }
              r4 = r3[112];
              if (!(r4 === r32)) { block = 4204; continue; }
              r7 = r3[113];
              block = 4808; continue;
            case 4204:
              handler = -1;
              r4 = null;
              if (!(r31 === r0)) { block = 4681; continue; }
              r4 = null;
              if (!r21) { block = 4681; continue; }
              r45 = r1[8];
              r39 = r45.jsxs;
              r34 = r1[4];
              r37 = r34.View;
              r34 = {style: null, children: null};
              r46 = r1[16];
              r41 = r46.selectionBar;
              r40 = [];
              r40[0] = r41;
              r41 = {borderTopColor: null, backgroundColor: null};
              r42 = r2.border;
              r41.borderTopColor = r42;
              r42 = r2.sidebarBackground;
              r41.backgroundColor = r42;
              r40[1] = r41;
              r34.style = r40;
              r43 = r45.jsx;
              r41 = r1[5];
              r42 = r41.default;
              r40 = {onPress: null, accessibilityRole: "button", style: null, children: null};
              r44 = make28671(r38);
              r40.onPress = r44;
              r44 = r46.selectionButton;
              r40.style = r44;
              r49 = r45.jsx;
              r44 = r1[6];
              r48 = r44.default;
              r47 = {style: null, children: null};
              r50 = {color: null};
              r51 = r2.textSecondary;
              r50.color = r51;
              r47.style = r50;
              r50 = "common.cancel";
              r50 = Reflect.apply(r32, r14, [r50]);
              r47.children = r50;
              r47 = Reflect.apply(r49, r14, [r48, r47]);
              r40.children = r47;
              r42 = Reflect.apply(r43, r14, [r42, r40]);
              r40 = [];
              r40[0] = r42;
              r47 = r45.jsx;
              r43 = r44.default;
              r42 = {style: null, numberOfLines: 1, children: null};
              r49 = r46.selectedCount;
              r48 = [];
              r48[0] = r49;
              r49 = {color: null};
              r50 = r2.textMuted;
              r49.color = r50;
              r48[1] = r49;
              r42.style = r48;
              r49 = {count: null};
              r48 = r33.size;
              r49.count = r48;
              r48 = "misc.files.selected";
              r48 = Reflect.apply(r32, r14, [r48, r49]);
              r42.children = r48;
              r42 = Reflect.apply(r47, r14, [r43, r42]);
              r40[1] = r42;
              r43 = r45.jsx;
              r42 = r41.default;
              r41 = {disabled: null, accessibilityState: null, accessibilityRole: "button", style: null, onPress: null, children: null};
              r47 = r33.size;
              r49 = 0;
              r47 = r47 === r49;
              r41.disabled = r47;
              r47 = {disabled: null};
              r48 = r33.size;
              r48 = r48 === r49;
              r47.disabled = r48;
              r41.accessibilityState = r47;
              r46 = r46.selectionButton;
              r41.style = r46;
              r46 = make28672(r38);
              r41.onPress = r46;
              r46 = r45.jsx;
              r45 = r44.default;
              r44 = r33.size;
              if (r44) { block = 4613; continue; }
              r48 = r2.textMuted;
              block = 4618; continue;
            case 4613:
              handler = -1;
              r48 = r2.primary;
            case 4618:
              handler = -1;
              r44 = {style: null, children: null};
              r47 = {color: null};
              r47.color = r48;
              r44.style = r47;
              r47 = "misc.files.addSelected";
              r47 = Reflect.apply(r32, r14, [r47]);
              r44.children = r47;
              r44 = Reflect.apply(r46, r14, [r45, r44]);
              r41.children = r44;
              r41 = Reflect.apply(r43, r14, [r42, r41]);
              r40[2] = r41;
              r34.children = r40;
              r4 = Reflect.apply(r39, r14, [r37, r34]);
            case 4681:
              handler = -1;
              r37 = r2.border;
              r34 = 102;
              r3[r34] = r37;
              r37 = r2.primary;
              r34 = 103;
              r3[r34] = r37;
              r37 = r2.sidebarBackground;
              r34 = 104;
              r3[r34] = r37;
              r37 = r2.textMuted;
              r34 = 105;
              r3[r34] = r37;
              r37 = r2.textSecondary;
              r34 = 106;
              r3[r34] = r37;
              r37 = r6 == r0;
              r34 = void 0;
              if (r37) { block = 4756; continue; }
              r34 = r6.entries;
            case 4756:
              handler = -1;
              r6 = 107;
              r3[r6] = r34;
              r6 = 108;
              r3[r6] = r31;
              r6 = 109;
              r3[r6] = r27;
              r6 = 110;
              r3[r6] = r33;
              r6 = 111;
              r3[r6] = r21;
              r6 = 112;
              r3[r6] = r32;
              r6 = 113;
              r3[r6] = r4;
              r7 = r4;
            case 4808:
              handler = -1;
              r4 = r3[114];
              if (!(r4 === r15)) { block = 4951; continue; }
              r4 = r3[115];
              if (!(r4 === r31)) { block = 4951; continue; }
              r4 = r3[116];
              if (!(r4 === r30)) { block = 4951; continue; }
              r4 = r3[117];
              if (!(r4 === r29)) { block = 4951; continue; }
              r4 = r3[118];
              if (!(r4 === r28)) { block = 4951; continue; }
              r4 = r3[119];
              if (!(r4 === r27)) { block = 4951; continue; }
              r4 = r3[120];
              if (!(r4 === r26)) { block = 4951; continue; }
              r4 = r3[121];
              if (!(r4 === r25)) { block = 4951; continue; }
              r4 = r3[122];
              if (!(r4 === r24)) { block = 4951; continue; }
              r4 = r3[123];
              if (!(r4 === r23)) { block = 4951; continue; }
              r4 = r3[124];
              if (!(r4 === r22)) { block = 4951; continue; }
              r4 = r3[125];
              if (!(r4 === r21)) { block = 4951; continue; }
              r4 = r3[126];
              if (!(r4 === r20)) { block = 4951; continue; }
              r4 = r3[127];
              if (!(r4 === r19)) { block = 4951; continue; }
              r4 = r3[128];
              if (!(r4 === r18)) { block = 4951; continue; }
              r4 = r3[129];
              if (!(r4 === r16)) { block = 4951; continue; }
              r6 = r3[130];
              block = 5227; continue;
            case 4951:
              handler = -1;
              r4 = null;
              if (!(r31 === r0)) { block = 5105; continue; }
              r4 = null;
              if (r21) { block = 5105; continue; }
              r4 = null;
              if (r15) { block = 5105; continue; }
              r32 = r1[8];
              r34 = r32.jsx;
              r33 = r1[0];
              r32 = r1[1];
              r32 = r32[15];
              r32 = Reflect.apply(r33, r14, [r32]);
              r33 = r32.FileBrowserActions;
              r32 = {showHidden: null, onToggleHidden: null, writesPaused: null, onToggleWritesPaused: null, onCreateFolder: null, onUpload: null, uploading: null, onCancelUpload: null, onSelect: null, onProjectRoot: null, sort: null, onSort: null};
              r32.showHidden = r20;
              r32.onToggleHidden = r26;
              r32.writesPaused = r16;
              r32.onToggleWritesPaused = r25;
              r32.onCreateFolder = r29;
              r32.onUpload = r24;
              r32.uploading = r18;
              r32.onCancelUpload = r30;
              r37 = void 0;
              if (!r27) { block = 5060; continue; }
              r37 = make28673(r38);
            case 5060:
              handler = -1;
              r32.onSelect = r37;
              r32.onProjectRoot = r28;
              r32.sort = r19;
              r32.onSort = r35;
              r5 = H.globalValue("HermesInternal");
              r35 = r5.concat;
              r5 = ":";
              r5 = Reflect.apply(r35, r36, [r23, r5, r22]);
              r4 = Reflect.apply(r34, r14, [r33, r32, r5]);
            case 5105:
              handler = -1;
              r5 = 114;
              r3[r5] = r15;
              r5 = 115;
              r3[r5] = r31;
              r5 = 116;
              r3[r5] = r30;
              r5 = 117;
              r3[r5] = r29;
              r5 = 118;
              r3[r5] = r28;
              r5 = 119;
              r3[r5] = r27;
              r5 = 120;
              r3[r5] = r26;
              r5 = 121;
              r3[r5] = r25;
              r5 = 122;
              r3[r5] = r24;
              r5 = 123;
              r3[r5] = r23;
              r5 = 124;
              r3[r5] = r22;
              r5 = 125;
              r3[r5] = r21;
              r5 = 126;
              r3[r5] = r20;
              r5 = 127;
              r3[r5] = r19;
              r5 = 128;
              r3[r5] = r18;
              r5 = 129;
              r3[r5] = r16;
              r5 = 130;
              r3[r5] = r4;
              r6 = r4;
            case 5227:
              handler = -1;
              r4 = r3[131];
              if (!(r4 === r17)) { block = 5241; continue; }
              r5 = r3[132];
              block = 5262; continue;
            case 5241:
              handler = -1;
              r4 = Reflect.apply(r17, r14, []);
              r16 = 131;
              r3[r16] = r17;
              r16 = 132;
              r3[r16] = r4;
              r5 = r4;
            case 5262:
              handler = -1;
              r16 = r3[133];
              r4 = r2.text;
              if (!(r16 === r4)) { block = 5289; continue; }
              r4 = r3[134];
              if (!(r4 === r15)) { block = 5289; continue; }
              r4 = r3[135];
              block = 5410; continue;
            case 5289:
              handler = -1;
              r0 = null;
              if (!r15) { block = 5381; continue; }
              r19 = r1[8];
              r18 = r19.jsx;
              r16 = r1[4];
              r17 = r16.View;
              r16 = {style: null, pointerEvents: "none", children: null};
              r20 = r1[16];
              r20 = r20.loadingOverlay;
              r16.style = r20;
              r21 = r19.jsx;
              r19 = r1[7];
              r20 = r19.default;
              r19 = {color: null};
              r22 = r2.text;
              r19.color = r22;
              r19 = Reflect.apply(r21, r14, [r20, r19]);
              r16.children = r19;
              r0 = Reflect.apply(r18, r14, [r17, r16]);
            case 5381:
              handler = -1;
              r16 = r2.text;
              r2 = 133;
              r3[r2] = r16;
              r2 = 134;
              r3[r2] = r15;
              r2 = 135;
              r3[r2] = r0;
              r4 = r0;
            case 5410:
              handler = -1;
              r0 = r3[136];
              if (!(r0 === r13)) { block = 5499; continue; }
              r0 = r3[137];
              if (!(r0 === r12)) { block = 5499; continue; }
              r0 = r3[138];
              if (!(r0 === r11)) { block = 5499; continue; }
              r0 = r3[139];
              if (!(r0 === r10)) { block = 5499; continue; }
              r0 = r3[140];
              if (!(r0 === r9)) { block = 5499; continue; }
              r0 = r3[141];
              if (!(r0 === r8)) { block = 5499; continue; }
              r0 = r3[142];
              if (!(r0 === r7)) { block = 5499; continue; }
              r0 = r3[143];
              if (!(r0 === r6)) { block = 5499; continue; }
              r0 = r3[144];
              if (!(r0 === r5)) { block = 5499; continue; }
              r0 = r3[145];
              if (!(r0 === r4)) { block = 5499; continue; }
              r0 = r3[146];
              block = 5648; continue;
            case 5499:
              handler = -1;
              r1 = r1[8];
              r2 = r1.jsxs;
              r1 = {style: null, onLayout: null, children: null};
              r1.style = r12;
              r1.onLayout = r11;
              r15 = [];
              r15[0] = r10;
              r15[1] = r9;
              r15[2] = r8;
              r15[3] = r7;
              r15[4] = r6;
              r15[5] = r5;
              r15[6] = r4;
              r1.children = r15;
              r1 = Reflect.apply(r2, r14, [r13, r1]);
              r2 = 136;
              r3[r2] = r13;
              r2 = 137;
              r3[r2] = r12;
              r2 = 138;
              r3[r2] = r11;
              r2 = 139;
              r3[r2] = r10;
              r2 = 140;
              r3[r2] = r9;
              r2 = 141;
              r3[r2] = r8;
              r2 = 142;
              r3[r2] = r7;
              r2 = 143;
              r3[r2] = r6;
              r2 = 144;
              r3[r2] = r5;
              r2 = 145;
              r3[r2] = r4;
              r2 = 146;
              r3[r2] = r1;
              r0 = r1;
            case 5648:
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

  // F18109 · _temp5
  function make18109(env) {
    return H.capture(function _temp5(arg1) {
      return arg1.key;
    }, env);
  }

  // F18110 · _temp4
  function make18110(env) {
    return H.capture(function _temp4(arg1) {
      var r0, r1, r2;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env;
      r0 = r0[16];
      r2 = r0.iconButton;
      r0 = [];
      r0[0] = r2;
      if (r1) {
        r1 = {opacity: 0.6};
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F18111 · _temp3
  function make18111(env) {
    return H.capture(function _temp3(arg1) {
      const get_kind = arg1.kind;
      return get_kind === "file";
    }, env);
  }

  // F18112 · _temp2
  function make18112(env) {
    return H.capture(function _temp2(arg1) {
      const get_kind = arg1.kind;
      return get_kind === "folder";
    }, env);
  }

  // F18113 · _temp
  function make18113(env) {
    return H.capture(function _temp(arg1) {
      return arg1.path;
    }, env);
  }

  // F28659
  function make28659(env) {
    return H.capture(function fn28659(arg1) {
      const get_exts = arg1.exts;
      const get_includes = get_exts.includes;
      const value = env[0];
      return Reflect.apply(get_includes, get_exts, [value]);
    }, env);
  }

  // F28660 · t8
  function make28660(env) {
    return H.capture(function t8() {
      const value = env[20];
      value(false);
      const value2 = env[22];
      const global_Set = H.globalValue("Set");
      const value3 = Reflect.construct(global_Set, []);
      const value4 = H.isObject(value3) ? value3 : void 0;
      value2(value4);
      return void 0;
    }, env);
  }

  // F28661 · t10
  function make28661(env) {
    return H.capture(function t10() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = env;
      r3 = globalThis;
      r7 = H.globalValue("Set");
      r3 = r4[0];
      r1 = null;
      r2 = r3 == r1;
      r0 = void 0;
      r5 = void 0;
      if (!(r2)) {
        r8 = r3.entries;
        r6 = r8.map;
        r3 = env.p;
        r3 = r3[15];
        r5 = Reflect.apply(r6, r8, [r3]);
      }
      if (!(!(r5 == r1))) {
        r5 = [];
      }
      r3 = H.scope(null);
      r6 = void 0;
      r10 = r6;
      r9 = r5;
      r5 = Reflect.construct(r7, [r9]);
      r5 = H.isObject(r5) ? r5 : r6;
      r3[0] = r5;
      r4 = r4[22];
      r3 = make34930(r3);
      r3 = Reflect.apply(r4, r0, [r3]);
      return r0;
    }, env);
  }

  // F28662 · t12
  function make28662(env) {
    return H.capture(function t12(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const value = env[22];
      const value2 = make34931(scope);
      return value(value2);
    }, env);
  }

  // F28663 · _t
  function make28663(env) {
    return H.capture(function _t(arg1) {
      var r0, r1, r2;
      r1 = env;
      r1 = r1[6];
      if (!(r1)) {
        r2 = arg1;
        r2 = r2.hidden;
        r1 = !r2;
      }
      return r1;
    }, env);
  }

  // F28664
  function make28664(env) {
    return H.capture(function fn28664(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r0 = env;
      r3 = r0[25];
      r0 = !r3;
      if (r3) {
        r1 = arg1;
        r2 = r1.name;
        r1 = r2.toLowerCase;
        r2 = Reflect.apply(r1, r2, []);
        r1 = r2.includes;
        r0 = Reflect.apply(r1, r2, [r3]);
      }
      return r0;
    }, env);
  }

  // F28665 · t16
  function make28665(env) {
    return H.capture(function t16(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = arg1;
      r3 = r3.nativeEvent;
      r3 = r3.layout;
      r3 = r3.width;
      r4 = env.p;
      r0 = r4[10];
      r1 = r3 >= r0;
      r3 = r2[17];
      if (!(r1 === r3)) {
        r2 = r2[18];
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F28666 · t17
  function make28666(env) {
    return H.capture(function t17(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = arg1;
      r3 = r1[19];
      if (!(r3)) {
        r4 = r2.kind;
        r3 = "folder";
        if (!(r4 === r3)) {
          r3 = r1[7];
          r0 = void 0;
          r3 = Reflect.apply(r3, r0, [r2]);
          if (r3) {
            r3 = r1[8];
            r3 = Reflect.apply(r3, r0, [r2]);
          }
          return r0;
        }
        r4 = r1[5];
        r3 = r2.path;
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        return r0;
      }
      r1 = r1[24];
      r0 = void 0;
      r1 = Reflect.apply(r1, r0, [r2]);
      return r0;
    }, env);
  }

  // F28667 · t18
  function make28667(env) {
    return H.capture(function t18(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r22 = env;
            r16 = H.scope(env);
            r11 = arg1;
            r16[0] = r11;
            r12 = r22[17];
            r24 = "";
            r26 = r24;
            if (!r12) { block = 126; continue; }
            r18 = r11.modified;
            r17 = r22[16];
            r9 = void 0;
            r13 = r24;
            if (r18 === r9) { block = 123; continue; }
            r14 = globalThis;
            r14 = H.globalValue("Date");
            r15 = void 0;
            r37 = r15;
            r36 = r18;
            r14 = Reflect.construct(r14, [r36]);
            r18 = H.isObject(r14) ? r14 : r15;
            r15 = {month: null, day: null};
            r14 = r18.getMonth;
            r14 = Reflect.apply(r14, r18, []);
            r2 = 1;
            r14 = r14 + r2;
            r15.month = r14;
            r14 = r18.getDate;
            r14 = Reflect.apply(r14, r18, []);
            r15.day = r14;
            r14 = "misc.files.date";
            r13 = Reflect.apply(r17, r9, [r14, r15]);
          case 123:
            r26 = r13;
          case 126:
            r14 = r22[12];
            r13 = r11.path;
            r17 = r22[13];
            r15 = r11.path;
            r9 = r17 === r15;
            if (r14 === r13) { block = 442; continue; }
            if (r9) { block = 412; continue; }
            r30 = r24;
            if (!r12) { block = 410; continue; }
            r13 = r11.kind;
            r12 = "file";
            r30 = r24;
            if (!(r13 === r12)) { block = 410; continue; }
            r15 = r11.size;
            r10 = void 0;
            r12 = r24;
            if (r15 === r10) { block = 407; continue; }
            r8 = 1024;
            if (r15 < r8) { block = 382; continue; }
            r13 = ["KB", "MB", "GB", "TB"];
            r3 = r15 / r8;
            r2 = 0;
            r5 = r3;
            if (!(r8 <= r3)) { block = 311; continue; }
            r14 = r13.length;
            r6 = 1;
            r7 = r14 - r6;
            r0 = 0;
            r1 = r3;
            r5 = r1;
            r2 = 0;
            if (!(r2 < r7)) { block = 311; continue; }
          case 268:
            r3 = r1 / r8;
            r4 = r0 + r6;
            r2 = r4;
            r5 = r3;
            if (!(r8 <= r3)) { block = 311; continue; }
            r14 = r13.length;
            r7 = r14 - r6;
            r0 = r4;
            r1 = r3;
            r5 = r1;
            r2 = r0;
            if (r2 < r7) { block = 268; continue; }
          case 311:
            r7 = 10;
            if (r5 < r7) { block = 338; continue; }
            r14 = globalThis;
            r17 = H.globalValue("Math");
            r14 = r17.round;
            r18 = Reflect.apply(r14, r17, [r5]);
            block = 352; continue;
          case 338:
            r14 = r5.toFixed;
            r7 = 1;
            r18 = Reflect.apply(r14, r5, [r7]);
          case 352:
            r17 = r13[r2];
            r13 = globalThis;
            r13 = H.globalValue("HermesInternal");
            r14 = r13.concat;
            r13 = " ";
            r12 = Reflect.apply(r14, r24, [r18, r13, r17]);
            block = 407; continue;
          case 382:
            r13 = globalThis;
            r13 = H.globalValue("HermesInternal");
            r14 = r13.concat;
            r13 = " B";
            r12 = Reflect.apply(r14, r24, [r15, r13]);
          case 407:
            r30 = r12;
          case 410:
            block = 440; continue;
          case 412:
            r12 = r22[14];
            r10 = null;
            if (!(r12 == r10)) { block = 437; continue; }
            r14 = r22[16];
            r13 = "misc.files.openFailed";
            r10 = void 0;
            r12 = Reflect.apply(r14, r10, [r13]);
          case 437:
            r30 = r12;
          case 440:
            block = 457; continue;
          case 442:
            r13 = r22[16];
            r12 = "misc.files.opening";
            r10 = void 0;
            r30 = Reflect.apply(r13, r10, [r12]);
          case 457:
            r13 = r22[15];
            if (r9) { block = 474; continue; }
            r33 = r13.textMuted;
            r20 = r13;
            block = 483; continue;
          case 474:
            r33 = r13.warn;
            r20 = r13;
          case 483:
            r15 = env.p;
            r19 = r15[8];
            r14 = r19.jsxs;
            r18 = r15[0];
            r17 = r15[1];
            r12 = r17[14];
            r9 = void 0;
            r12 = Reflect.apply(r18, r9, [r12]);
            r13 = r12.FileBrowserRow;
            r12 = {name: null, referenceKey: null, referenceText: null, onReference: null, style: null, selecting: null, selected: null, canPress: null, onPress: null, onMenu: null, icon: null, children: null};
            r21 = r11.name;
            r12.name = r21;
            r21 = r22[11];
            r12.referenceKey = r21;
            r21 = r17[13];
            r21 = Reflect.apply(r18, r9, [r21]);
            r23 = r21.directoryReferenceText;
            r21 = [];
            r21[0] = r11;
            r21 = Reflect.apply(r23, r9, [r21]);
            r12.referenceText = r21;
            r23 = r22[10];
            r21 = void 0;
            if (!r23) { block = 593; continue; }
            r21 = make34932(r16);
          case 593:
            r12.onReference = r21;
            r27 = r15[16];
            r21 = r27.row;
            r12.style = r21;
            r21 = r22[19];
            r12.selecting = r21;
            r28 = r22[21];
            r25 = r28.has;
            r23 = r11.path;
            r23 = Reflect.apply(r25, r28, [r23]);
            r12.selected = r23;
            if (r21) { block = 659; continue; }
            r25 = r11.kind;
            r23 = "folder";
            r21 = r25 === r23;
          case 659:
            if (r21) { block = 671; continue; }
            r22 = r22[7];
            r21 = Reflect.apply(r22, r9, [r11]);
          case 671:
            r12.canPress = r21;
            r21 = make34933(r16);
            r12.onPress = r21;
            r16 = make34934(r16);
            r12.onMenu = r16;
            r16 = r11.kind;
            r22 = "folder";
            if (r16 === r22) { block = 1346; continue; }
            r25 = r11.name;
            r16 = r11.hidden;
            if (r16) { block = 732; continue; }
            r28 = r20.textSecondary;
            block = 737; continue;
          case 732:
            r28 = r20.textMuted;
          case 737:
            r21 = r25.lastIndexOf;
            r16 = ".";
            r16 = Reflect.apply(r21, r25, [r16]);
            r2 = 0;
            r10 = r16 <= r2;
            r21 = r24;
            if (r10) { block = 792; continue; }
            r23 = r25.slice;
            r2 = 1;
            r16 = r16 + r2;
            r23 = Reflect.apply(r23, r25, [r16]);
            r16 = r23.toLowerCase;
            r21 = Reflect.apply(r16, r23, []);
          case 792:
            r16 = H.scope(null);
            r16[0] = r21;
            r23 = r15[9];
            r21 = r23.find;
            r16 = make28659(r16);
            r21 = Reflect.apply(r21, r23, [r16]);
            r10 = null;
            r10 = r21 == r10;
            r16 = void 0;
            if (r10) { block = 842; continue; }
            r21 = r21.kinds;
            r16 = r21[0];
          case 842:
            switch (r16) {
              case "image": block = 1262; break;
              case "audio": block = 1220; break;
              case "video": block = 1175; break;
              case "pdf": block = 1130; break;
              case "word": block = 1085; break;
              case "excel": block = 1040; break;
              case "ppt": block = 995; break;
              case "zip": block = 950; break;
              case "code": block = 905; break;
              case "text": block = 860; break;
              default: block = 1304;
            }
            continue;
          case 860:
            r23 = r19.jsx;
            r16 = r17[9];
            r16 = Reflect.apply(r18, r9, [r16]);
            r21 = r16.IconDocOutline16;
            r16 = {size: 16, color: null};
            r16.color = r28;
            r16 = Reflect.apply(r23, r9, [r21, r16]);
            block = 1344; continue;
          case 905:
            r25 = r19.jsx;
            r21 = r17[9];
            r21 = Reflect.apply(r18, r9, [r21]);
            r23 = r21.IconCodeOutline16;
            r21 = {size: 16, color: null};
            r21.color = r28;
            r16 = Reflect.apply(r25, r9, [r23, r21]);
            block = 1344; continue;
          case 950:
            r25 = r19.jsx;
            r21 = r17[9];
            r21 = Reflect.apply(r18, r9, [r21]);
            r23 = r21.IconZipOutline16;
            r21 = {size: 16, color: null};
            r21.color = r28;
            r16 = Reflect.apply(r25, r9, [r23, r21]);
            block = 1344; continue;
          case 995:
            r25 = r19.jsx;
            r21 = r17[9];
            r21 = Reflect.apply(r18, r9, [r21]);
            r23 = r21.IconPptOutline18;
            r21 = {size: 16, color: null};
            r21.color = r28;
            r16 = Reflect.apply(r25, r9, [r23, r21]);
            block = 1344; continue;
          case 1040:
            r25 = r19.jsx;
            r21 = r17[9];
            r21 = Reflect.apply(r18, r9, [r21]);
            r23 = r21.IconExcelOutline18;
            r21 = {size: 16, color: null};
            r21.color = r28;
            r16 = Reflect.apply(r25, r9, [r23, r21]);
            block = 1344; continue;
          case 1085:
            r25 = r19.jsx;
            r21 = r17[9];
            r21 = Reflect.apply(r18, r9, [r21]);
            r23 = r21.IconWordOutline18;
            r21 = {size: 16, color: null};
            r21.color = r28;
            r16 = Reflect.apply(r25, r9, [r23, r21]);
            block = 1344; continue;
          case 1130:
            r25 = r19.jsx;
            r21 = r17[9];
            r21 = Reflect.apply(r18, r9, [r21]);
            r23 = r21.IconPdfOutline18;
            r21 = {size: 16, color: null};
            r21.color = r28;
            r16 = Reflect.apply(r25, r9, [r23, r21]);
            block = 1344; continue;
          case 1175:
            r25 = r19.jsx;
            r21 = r17[9];
            r21 = Reflect.apply(r18, r9, [r21]);
            r23 = r21.IconVideoOutline16;
            r21 = {size: 16, color: null};
            r21.color = r28;
            r16 = Reflect.apply(r25, r9, [r23, r21]);
            block = 1344; continue;
          case 1220:
            r25 = r19.jsx;
            r21 = r17[9];
            r21 = Reflect.apply(r18, r9, [r21]);
            r23 = r21.IconAudioOutline16;
            r21 = {size: 16, color: null};
            r21.color = r28;
            r16 = Reflect.apply(r25, r9, [r23, r21]);
            block = 1344; continue;
          case 1262:
            r25 = r19.jsx;
            r21 = r17[9];
            r21 = Reflect.apply(r18, r9, [r21]);
            r23 = r21.IconImageOutline16;
            r21 = {size: 16, color: null};
            r21.color = r28;
            r16 = Reflect.apply(r25, r9, [r23, r21]);
            block = 1344; continue;
          case 1304:
            r25 = r19.jsx;
            r21 = r17[9];
            r21 = Reflect.apply(r18, r9, [r21]);
            r23 = r21.IconFileOutline16;
            r21 = {size: 16, color: null};
            r21.color = r28;
            r16 = Reflect.apply(r25, r9, [r23, r21]);
          case 1344:
            block = 1391; continue;
          case 1346:
            r25 = r19.jsx;
            r21 = r17[9];
            r21 = Reflect.apply(r18, r9, [r21]);
            r23 = r21.IconFolderClose16;
            r21 = {size: 16, color: null};
            r28 = r20.textSecondary;
            r21.color = r28;
            r16 = Reflect.apply(r25, r9, [r23, r21]);
          case 1391:
            r12.icon = r16;
            r21 = r19.jsx;
            r23 = r15[6];
            r16 = r23.default;
            r15 = r27.name;
            r25 = [];
            r25[0] = r15;
            r15 = r11.hidden;
            if (r15) { block = 1438; continue; }
            r29 = r20.text;
            block = 1443; continue;
          case 1438:
            r29 = r20.textMuted;
          case 1443:
            r15 = {style: null, numberOfLines: 1, ellipsizeMode: "middle", children: null};
            r28 = {color: null};
            r28.color = r29;
            r25[1] = r28;
            r15.style = r25;
            r25 = r11.name;
            r15.children = r25;
            r16 = Reflect.apply(r21, r9, [r16, r15]);
            r15 = [];
            r15[0] = r16;
            r21 = null;
            if (r30 === r24) { block = 1562; continue; }
            r29 = r19.jsx;
            r28 = r23.default;
            r25 = {style: null, numberOfLines: 1, children: null};
            r32 = r27.meta;
            r31 = [];
            r31[0] = r32;
            r32 = {color: null};
            r32.color = r33;
            r31[1] = r32;
            r25.style = r31;
            r25.children = r30;
            r21 = Reflect.apply(r29, r9, [r28, r25]);
          case 1562:
            r15[1] = r21;
            r21 = null;
            if (r26 === r24) { block = 1639; continue; }
            r25 = r19.jsx;
            r24 = r23.default;
            r23 = {style: null, numberOfLines: 1, children: null};
            r28 = r27.day;
            r27 = [];
            r27[0] = r28;
            r28 = {color: null};
            r29 = r20.textMuted;
            r28.color = r29;
            r27[1] = r28;
            r23.style = r27;
            r23.children = r26;
            r21 = Reflect.apply(r25, r9, [r24, r23]);
          case 1639:
            r15[2] = r21;
            r21 = r11.kind;
            r16 = null;
            if (!(r21 === r22)) { block = 1699; continue; }
            r19 = r19.jsx;
            r17 = r17[9];
            r17 = Reflect.apply(r18, r9, [r17]);
            r18 = r17.IconChevronRightOutline14;
            r17 = {size: 14, color: null};
            r20 = r20.textMuted;
            r17.color = r20;
            r16 = Reflect.apply(r19, r9, [r18, r17]);
          case 1699:
            r15[3] = r16;
            r12.children = r15;
            r11 = r11.path;
            r11 = Reflect.apply(r14, r9, [r13, r12, r11]);
            return r11;
        }
      }
    }, env);
  }

  // F28668 · t19
  function make28668(env) {
    return H.capture(function t19() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      r14 = env;
      r9 = r14[2];
      r1 = null;
      if (!(r9 === r1)) {
        r3 = "unsupported";
        if (!(r9 === r3)) {
          r3 = "noProject";
          if (!(r9 === r3)) {
            r4 = r14[16];
            r3 = "misc.files.unavailable";
            r0 = void 0;
            r17 = Reflect.apply(r4, r0, [r3]);
            r16 = r4;
          } else {
            r4 = r14[16];
            r3 = "misc.files.noProject";
            r0 = void 0;
            r17 = Reflect.apply(r4, r0, [r3]);
            r16 = r4;
          }
        } else {
          r4 = r14[16];
          r3 = "misc.files.unsupported";
          r0 = void 0;
          r17 = Reflect.apply(r4, r0, [r3]);
          r16 = r4;
        }
        r8 = env.p;
        r12 = r8[8];
        r5 = r12.jsxs;
        r3 = r8[4];
        r4 = r3.View;
        r3 = {style: null, children: null};
        r15 = r8[16];
        r6 = r15.notice;
        r3.style = r6;
        r10 = r12.jsx;
        r7 = r8[0];
        r6 = r8[1];
        r6 = r6[9];
        r0 = void 0;
        r6 = Reflect.apply(r7, r0, [r6]);
        r7 = r6.IconFolderClose16;
        r6 = {size: 28, color: null};
        r18 = r14[15];
        r11 = r18.textMuted;
        r6.color = r11;
        r7 = Reflect.apply(r10, r0, [r7, r6]);
        r6 = [];
        r6[0] = r7;
        r13 = r12.jsx;
        r11 = r8[6];
        r10 = r11.default;
        r7 = {style: null, children: null};
        r20 = r15.noticeText;
        r19 = [];
        r19[0] = r20;
        r20 = {color: null};
        r21 = r18.text;
        r20.color = r21;
        r19[1] = r20;
        r7.style = r19;
        r7.children = r17;
        r7 = Reflect.apply(r13, r0, [r10, r7]);
        r6[1] = r7;
        r7 = "unavailable";
        r2 = r9 === r7;
        r7 = null;
        if (r2) {
          r17 = r14[3];
          r7 = null;
          if (r17) {
            r13 = r12.jsx;
            r10 = r11.default;
            r9 = {style: null, children: null};
            r20 = r15.noticeReason;
            r19 = [];
            r19[0] = r20;
            r20 = {color: null};
            r21 = r18.textMuted;
            r20.color = r21;
            r19[1] = r20;
            r9.style = r19;
            r9.children = r17;
            r7 = Reflect.apply(r13, r0, [r10, r9]);
          }
        }
        r6[2] = r7;
        r7 = null;
        if (r2) {
          r13 = r14[4];
          r7 = null;
          if (r13) {
            r10 = r12.jsx;
            r8 = r8[5];
            r9 = r8.default;
            r8 = {style: null, accessibilityRole: "button", accessibilityLabel: null, disabled: null, accessibilityState: null, onPress: null, children: null};
            r17 = make34935(r14);
            r8.style = r17;
            r14 = r14[1];
            if (!(r14)) {
              r17 = "misc.files.retry";
              r17 = Reflect.apply(r16, r0, [r17]);
            } else {
              r19 = "common.retrying";
              r17 = Reflect.apply(r16, r0, [r19]);
            }
            r8.accessibilityLabel = r17;
            r8.disabled = r14;
            r17 = {busy: null, disabled: null};
            r17.busy = r14;
            r17.disabled = r14;
            r8.accessibilityState = r17;
            r8.onPress = r13;
            r13 = r12.jsx;
            r12 = r11.default;
            r11 = {style: null, children: null};
            r17 = r15.retryText;
            r15 = [];
            r15[0] = r17;
            r17 = {color: null};
            r18 = r18.text;
            r17.color = r18;
            r15[1] = r17;
            r11.style = r15;
            if (!(r14)) {
              r14 = "misc.files.retry";
              r14 = Reflect.apply(r16, r0, [r14]);
            } else {
              r15 = "common.retrying";
              r14 = Reflect.apply(r16, r0, [r15]);
            }
            r11.children = r14;
            r11 = Reflect.apply(r13, r0, [r12, r11]);
            r8.children = r11;
            r7 = Reflect.apply(r10, r0, [r9, r8]);
          }
        }
        r6[3] = r7;
        r3.children = r6;
        r3 = Reflect.apply(r5, r0, [r4, r3]);
        return r3;
      }
      return r1;
    }, env);
  }

  // F28669 · renderCrumbs
  function make28669(env) {
    return H.capture(function renderCrumbs() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r9 = env;
      r8 = env.p;
      r7 = r8[8];
      r5 = r7.jsx;
      r6 = r8[4];
      r4 = r6.View;
      r3 = {style: null, children: null};
      r10 = r8[16];
      r11 = r10.crumbBar;
      r8 = [];
      r8[0] = r11;
      r11 = {borderBottomColor: null};
      r12 = r9[15];
      r12 = r12.border;
      r11.borderBottomColor = r12;
      r8[1] = r11;
      r3.style = r8;
      r8 = r7.jsx;
      r7 = r6.ScrollView;
      r6 = {ref: null, horizontal: true, style: null, showsHorizontalScrollIndicator: false, contentContainerStyle: null, onContentSizeChange: null, onLayout: null, children: null};
      r11 = r9[23];
      r6.ref = r11;
      r11 = r10.crumbScroll;
      r6.style = r11;
      r10 = r10.crumbTrail;
      r6.contentContainerStyle = r10;
      r10 = make34936(r9);
      r6.onContentSizeChange = r10;
      r10 = make34937(r9);
      r6.onLayout = r10;
      r10 = r9[0];
      r1 = null;
      r2 = r10 == r1;
      r0 = void 0;
      r11 = void 0;
      if (!(r2)) {
        r11 = r10.crumbs;
      }
      if (!(!(r11 == r1))) {
        r11 = [];
      }
      r10 = r11.map;
      r9 = make34938(r9);
      r9 = Reflect.apply(r10, r11, [r9]);
      r6.children = r9;
      r6 = Reflect.apply(r8, r0, [r7, r6]);
      r3.children = r6;
      r3 = Reflect.apply(r5, r0, [r4, r3]);
      return r3;
    }, env);
  }

  // F28670 · renderItem
  function make28670(env) {
    return H.capture(function renderItem(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r8 = env;
      r1 = arg1;
      r5 = r1.item;
      r2 = r5.kind;
      r1 = "section";
      if (!(r2 === r1)) {
        r2 = r8[27];
        r1 = r5.entry;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      } else {
        r6 = env.p;
        r2 = r6[8];
        r4 = r2.jsx;
        r2 = r6[6];
        r3 = r2.default;
        r2 = {style: null, children: null};
        r6 = r6[16];
        r7 = r6.section;
        r6 = [];
        r6[0] = r7;
        r7 = {color: null};
        r8 = r8[15];
        r8 = r8.textMuted;
        r7.color = r8;
        r6[1] = r7;
        r2.style = r6;
        r5 = r5.title;
        r2.children = r5;
        r0 = void 0;
        r1 = Reflect.apply(r4, r0, [r3, r2]);
      }
      return r1;
    }, env);
  }

  // F28671 · onPress
  function make28671(env) {
    return H.capture(function onPress() {
      const value = env[20];
      value(false);
      const value2 = env[22];
      const global_Set = H.globalValue("Set");
      const value3 = Reflect.construct(global_Set, []);
      const value4 = H.isObject(value3) ? value3 : void 0;
      value2(value4);
      return void 0;
    }, env);
  }

  // F28672 · onPress
  function make28672(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r5 = r3[10];
      r1 = null;
      if (!(r5 == r1)) {
        r4 = r3[0];
        r2 = r4 == r1;
        r0 = void 0;
        r7 = void 0;
        if (!(r2)) {
          r7 = r4.entries;
        }
        if (!(!(r7 == r1))) {
          r7 = [];
        }
        r6 = r7.filter;
        r4 = make34939(r3);
        r4 = Reflect.apply(r6, r7, [r4]);
        r4 = Reflect.apply(r5, r0, [r4]);
      }
      r4 = r3[20];
      r1 = false;
      r0 = void 0;
      r4 = Reflect.apply(r4, r0, [r1]);
      r4 = r3[22];
      r3 = globalThis;
      r3 = H.globalValue("Set");
      r5 = void 0;
      r9 = r5;
      r3 = Reflect.construct(r3, []);
      r3 = H.isObject(r3) ? r3 : r5;
      r3 = Reflect.apply(r4, r0, [r3]);
      return r0;
    }, env);
  }

  // F28673
  function make28673(env) {
    return H.capture(function fn28673() {
      const value = env[20];
      return value(true);
    }, env);
  }

  // F34930
  function make34930(env) {
    return H.capture(function fn34930(arg1) {
      const global_Set = H.globalValue("Set");
      const value = [];
      H.append(value, arg1, 0);
      const get_filter = value.filter;
      const value2 = make37788(env);
      const value3 = Reflect.apply(get_filter, value, [value2]);
      const value4 = Reflect.construct(global_Set, [value3]);
      return H.isObject(value4) ? value4 : void 0;
    }, env);
  }

  // F34931
  function make34931(env) {
    return H.capture(function fn34931(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r0 = globalThis;
      r2 = H.globalValue("Set");
      r1 = void 0;
      r4 = arg1;
      r5 = r1;
      r0 = Reflect.construct(r2, [r4]);
      r0 = H.isObject(r0) ? r0 : r1;
      r3 = r0.has;
      r1 = env;
      r1 = r1[0];
      r2 = r1.path;
      r2 = Reflect.apply(r3, r0, [r2]);
      if (!(r2)) {
        r3 = r0.add;
        r2 = r1.path;
        r2 = Reflect.apply(r3, r0, [r2]);
      } else {
        r2 = r0.delete;
        r1 = r1.path;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      return r0;
    }, env);
  }

  // F34932
  function make34932(env) {
    return H.capture(function fn34932() {
      const get_p = env.p;
      const value = get_p[10];
      const value2 = env[0];
      const value3 = [];
      value3[0] = value2;
      return value(value3);
    }, env);
  }

  // F34933 · onPress
  function make34933(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[26];
      const value2 = env[0];
      return value(value2);
    }, env);
  }

  // F34934 · onMenu
  function make34934(env) {
    return H.capture(function onMenu() {
      const get_p = env.p;
      const value = get_p[9];
      const value2 = env[0];
      return value(value2);
    }, env);
  }

  // F34935 · style
  function make34935(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p;
      r0 = r0[16];
      r2 = r0.retry;
      r0 = [];
      r0[0] = r2;
      r2 = {borderColor: null};
      r3 = env;
      r3 = r3[15];
      r4 = r3.border;
      r2.borderColor = r4;
      r0[1] = r2;
      if (r1) {
        r2 = {backgroundColor: null};
        r3 = r3.surface;
        r2.backgroundColor = r3;
        r1 = r2;
      }
      r0[2] = r1;
      return r0;
    }, env);
  }

  // F34936 · onContentSizeChange
  function make34936(env) {
    return H.capture(function onContentSizeChange() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r1 = r1[23];
      r4 = r1.current;
      r0 = null;
      r0 = r4 == r0;
      r1 = void 0;
      if (!(r0)) {
        r3 = r4.scrollToEnd;
        r2 = {animated: false};
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F34937 · onLayout
  function make34937(env) {
    return H.capture(function onLayout() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r1 = r1[23];
      r4 = r1.current;
      r0 = null;
      r0 = r4 == r0;
      r1 = void 0;
      if (!(r0)) {
        r3 = r4.scrollToEnd;
        r2 = {animated: false};
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F34938
  function make34938(env) {
    return H.capture(function fn34938(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      r12 = env;
      r19 = H.scope(env);
      r4 = arg1;
      r19[0] = r4;
      r6 = r4.path;
      r18 = r12[0];
      r2 = null;
      r3 = r18 == r2;
      r1 = void 0;
      r5 = void 0;
      if (!(r3)) {
        r5 = r18.home;
      }
      if (!(r6 === r5)) {
        r15 = r4.name;
      } else {
        r6 = r12[16];
        r5 = "misc.files.home";
        r15 = Reflect.apply(r6, r1, [r5]);
      }
      r17 = arg2;
      r13 = env.p;
      r14 = r13[8];
      r7 = r14.jsxs;
      r5 = r13[4];
      r6 = r5.View;
      r5 = {style: null, children: null};
      r16 = r13[16];
      r8 = r16.crumbSeat;
      r5.style = r8;
      r0 = 0;
      r3 = r17 > r0;
      r9 = null;
      if (r3) {
        r11 = r14.jsx;
        r10 = r13[0];
        r8 = r13[1];
        r8 = r8[9];
        r8 = Reflect.apply(r10, r1, [r8]);
        r10 = r8.IconChevronRightOutline14;
        r8 = {size: 14, color: null};
        r20 = r12[15];
        r20 = r20.textMuted;
        r8.color = r20;
        r9 = Reflect.apply(r11, r1, [r10, r8]);
      }
      r8 = [];
      r8[0] = r9;
      r11 = r14.jsx;
      r9 = r13[5];
      r10 = r9.default;
      r9 = {style: null, accessibilityRole: "button", accessibilityLabel: null, feedbackDisabled: null, onPress: null, children: null};
      r20 = make37789(r12);
      r9.style = r20;
      r9.accessibilityLabel = r15;
      r21 = r4.path;
      r2 = r18 == r2;
      r20 = void 0;
      if (!(r2)) {
        r20 = r18.path;
      }
      r18 = arg3;
      r2 = r21 === r20;
      r9.feedbackDisabled = r2;
      r19 = make37790(r19);
      r9.onPress = r19;
      r14 = r14.jsx;
      r13 = r13[6];
      r13 = r13.default;
      r19 = r16.crumbText;
      r16 = [];
      r16[0] = r19;
      r18 = r18.length;
      r0 = 1;
      r0 = r18 - r0;
      if (!(r17 === r0)) {
        r17 = r12[15];
        r18 = r17.textSecondary;
      } else {
        r12 = r12[15];
        r18 = r12.text;
      }
      r12 = {style: null, numberOfLines: 1, children: null};
      r17 = {color: null};
      r17.color = r18;
      r16[1] = r17;
      r12.style = r16;
      r12.children = r15;
      r12 = Reflect.apply(r14, r1, [r13, r12]);
      r9.children = r12;
      r9 = Reflect.apply(r11, r1, [r10, r9]);
      r8[1] = r9;
      r5.children = r8;
      r4 = r4.path;
      r4 = Reflect.apply(r7, r1, [r6, r5, r4]);
      return r4;
    }, env);
  }

  // F34939
  function make34939(env) {
    return H.capture(function fn34939(arg1) {
      const value = env[21];
      const get_has = value.has;
      const get_path = arg1.path;
      return Reflect.apply(get_has, value, [get_path]);
    }, env);
  }

  // F37788
  function make37788(env) {
    return H.capture(function fn37788(arg1) {
      const value = env[0];
      const get_has = value.has;
      return Reflect.apply(get_has, value, [arg1]);
    }, env);
  }

  // F37789 · style
  function make37789(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p;
      r0 = r0[16];
      r2 = r0.crumb;
      r0 = [];
      r0[0] = r2;
      if (r1) {
        r3 = env;
        r2 = {backgroundColor: null};
        r3 = r3[15];
        r3 = r3.surface;
        r2.backgroundColor = r3;
        r1 = r2;
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F37790 · onPress
  function make37790(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[5];
      const value2 = env[0];
      const get_path = value2.path;
      return value(get_path);
    }, env);
  }

  return make2722(void 0);
};
