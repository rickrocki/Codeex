// Metro 2816 · ChatInputBar
module.exports = function(H) {
  // F2817
  function make2817(env) {
    return H.capture(function module2816(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      const global_Object2 = H.globalValue("Object");
      const get_defineProperty2 = global_Object2.defineProperty;
      const value2 = {enumerable: true, get: null};
      value2.get = make18403(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "COMMAND_MENU_MAX_HEIGHT", value2]);
      exports.default = void 0;
      const value3 = dependencies[0];
      const imported = metroRequire(value3);
      const get_default = imported.default;
      const value4 = dependencies[1];
      const imported2 = metroRequire(value4);
      const value5 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value5;
      const value6 = dependencies[2];
      const imported3 = metroRequire(value6);
      scope[3] = imported3;
      const value7 = dependencies[3];
      const imported4 = metroRequire(value7);
      const get_default2 = imported4.default;
      const value8 = dependencies[4];
      const imported5 = metroRequire(value8);
      const value9 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[4] = value9;
      const value10 = dependencies[0];
      const imported6 = metroRequire(value10);
      const get_default3 = imported6.default;
      const value11 = dependencies[5];
      const imported7 = metroRequire(value11);
      const value12 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[5] = value12;
      const value13 = dependencies[3];
      const imported8 = metroRequire(value13);
      const get_default4 = imported8.default;
      const value14 = dependencies[6];
      const imported9 = metroRequire(value14);
      const value15 = Reflect.apply(get_default4, imported8, [imported9]);
      scope[6] = value15;
      const value16 = dependencies[3];
      const imported10 = metroRequire(value16);
      const get_default5 = imported10.default;
      const value17 = dependencies[7];
      const imported11 = metroRequire(value17);
      const value18 = Reflect.apply(get_default5, imported10, [imported11]);
      scope[7] = value18;
      const value19 = dependencies[3];
      const imported12 = metroRequire(value19);
      const get_default6 = imported12.default;
      const value20 = dependencies[8];
      const imported13 = metroRequire(value20);
      const value21 = Reflect.apply(get_default6, imported12, [imported13]);
      scope[8] = value21;
      const value22 = dependencies[3];
      const imported14 = metroRequire(value22);
      const get_default7 = imported14.default;
      const value23 = dependencies[9];
      const imported15 = metroRequire(value23);
      const value24 = Reflect.apply(get_default7, imported14, [imported15]);
      scope[9] = value24;
      const value25 = dependencies[0];
      const imported16 = metroRequire(value25);
      const get_default8 = imported16.default;
      const value26 = dependencies[10];
      const imported17 = metroRequire(value26);
      const value27 = Reflect.apply(get_default8, imported16, [imported17]);
      scope[10] = value27;
      const value28 = dependencies[3];
      const imported18 = metroRequire(value28);
      const get_default9 = imported18.default;
      const value29 = dependencies[11];
      const imported19 = metroRequire(value29);
      const value30 = Reflect.apply(get_default9, imported18, [imported19]);
      scope[11] = value30;
      const value31 = dependencies[3];
      const imported20 = metroRequire(value31);
      const get_default10 = imported20.default;
      const value32 = dependencies[12];
      const imported21 = metroRequire(value32);
      const value33 = Reflect.apply(get_default10, imported20, [imported21]);
      scope[12] = value33;
      const value34 = dependencies[3];
      const imported22 = metroRequire(value34);
      const get_default11 = imported22.default;
      const value35 = dependencies[13];
      const imported23 = metroRequire(value35);
      const value36 = Reflect.apply(get_default11, imported22, [imported23]);
      scope[13] = value36;
      const value37 = dependencies[14];
      const imported24 = metroRequire(value37);
      scope[14] = imported24;
      const get_default12 = value5.default;
      const get_memo = get_default12.memo;
      const fn_ChatInputBarInner = make18402(scope);
      const value38 = Reflect.apply(get_memo, get_default12, [fn_ChatInputBarInner]);
      exports.default = value38;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value39 = {wrap: null, presetChipRow: null, cardHeaderRow: null, contextTrimmedRow: null, card: null};
      const value40 = {paddingHorizontal: 12, paddingBottom: 2, paddingTop: 2};
      value39.wrap = value40;
      const value41 = {width: "100%", alignSelf: "center", maxWidth: null, flexDirection: "row", alignItems: "center", paddingHorizontal: 4, paddingBottom: 6};
      const value42 = dependencies[42];
      const imported25 = metroRequire(value42);
      const get_ds = imported25.ds;
      const get_composerMaxWidth = get_ds.composerMaxWidth;
      value41.maxWidth = get_composerMaxWidth;
      value39.presetChipRow = value41;
      const value43 = {width: "100%", alignSelf: "center", maxWidth: null, flexDirection: "row", alignItems: "center", paddingRight: 10, paddingBottom: 8};
      const value44 = dependencies[42];
      const imported26 = metroRequire(value44);
      const get_ds2 = imported26.ds;
      const get_composerMaxWidth2 = get_ds2.composerMaxWidth;
      value43.maxWidth = get_composerMaxWidth2;
      value39.cardHeaderRow = value43;
      const value45 = {width: "100%", alignSelf: "center", maxWidth: null, paddingTop: 4, paddingBottom: 6};
      const value46 = dependencies[42];
      const imported27 = metroRequire(value46);
      const get_ds3 = imported27.ds;
      const get_composerMaxWidth3 = get_ds3.composerMaxWidth;
      value45.maxWidth = get_composerMaxWidth3;
      value39.contextTrimmedRow = value45;
      const value47 = {position: "relative", width: "100%", alignSelf: "center", maxWidth: null, borderWidth: 1, borderRadius: null, borderCurve: "continuous", flexDirection: "column", gap: 8, paddingTop: 10, paddingBottom: 6};
      const value48 = dependencies[42];
      const imported28 = metroRequire(value48);
      const get_ds4 = imported28.ds;
      const get_composerMaxWidth4 = get_ds4.composerMaxWidth;
      value47.maxWidth = get_composerMaxWidth4;
      const value49 = dependencies[42];
      const imported29 = metroRequire(value49);
      const get_ds5 = imported29.ds;
      const get_composerCardRadius = get_ds5.composerCardRadius;
      value47.borderRadius = get_composerCardRadius;
      value39.card = value47;
      const value50 = Reflect.apply(get_create, get_StyleSheet, [value39]);
      scope[15] = value50;
      return void 0;
    }, env);
  }

  // F18402 · ChatInputBarInner
  function make18402(env) {
    return H.capture(function ChatInputBarInner(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, r67, r68, r69;
      var r70, r71, r72, r73, r74, r75, r76, r77, r78, r79, r80, r81, r82, r83;
      var r84, r85, r86, r87, r88, r89, r90, r91, r92, r93, r94, r95, r96, r97;
      var r98, r99, r100, r101, r102, r103, r104, r105, r106, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = arg1;
            r71 = r8.draftKey;
            r1 = void 0;
            if (!(r71 === r1)) { block = 19; continue; }
            r71 = "";
          case 19:
            r14 = H.scope(env);
            r13 = r8.input;
            r31 = r8.onChangeInput;
            r14[0] = r31;
            r30 = r8.sending;
            r9 = r8.sendingKey;
            r57 = r8.running;
            if (!(r57 === r1)) { block = 61; continue; }
            r57 = false;
          case 61:
            r12 = r8.onSend;
            r28 = r8.onStop;
            r86 = r8.onPickImage;
            r14[1] = r86;
            r87 = r8.onPickCamera;
            r14[2] = r87;
            r78 = r8.attachments;
            r22 = r8.attachmentsKey;
            r77 = r8.onRemoveAttachment;
            r75 = r8.onRetryAttachment;
            r62 = r8.onComposerFocus;
            r82 = r8.commands;
            if (!(r82 === r1)) { block = 137; continue; }
            r82 = [];
          case 137:
            r76 = r8.skills;
            if (!(r76 === r1)) { block = 151; continue; }
            r76 = [];
          case 151:
            r85 = r8.hasMessages;
            if (!(r85 === r1)) { block = 163; continue; }
            r85 = false;
          case 163:
            r29 = r8.sessionId;
            r6 = H.pilot.codeexPinStop;
            r28 = Reflect.apply(r6, r1, [r29, r28]);
            if (!(r29 === r1)) { block = 187; continue; }
            r29 = "";
          case 187:
            r26 = r8.plain;
            if (!(r26 === r1)) { block = 199; continue; }
            r26 = false;
          case 199:
            r53 = r8.inlineControls;
            r79 = r8.cardHeader;
            r66 = r8.placeholder;
            r43 = r8.modelLabel;
            r42 = r8.modelBadge;
            r41 = r8.modelBadgeTone;
            r40 = r8.modelEffortLabel;
            r39 = r8.modelEffortColor;
            r38 = r8.modelOpen;
            if (!(r38 === r1)) { block = 258; continue; }
            r38 = false;
          case 258:
            r37 = r8.onOpenModel;
            r20 = r8.stats;
            r60 = r8.permissions;
            r59 = r8.onPermissionChange;
            r46 = r8.permissionPending;
            if (!(r46 === r1)) { block = 294; continue; }
            r46 = false;
          case 294:
            r45 = r8.planMode;
            r44 = r8.onExitPlanMode;
            r61 = r8.bottomInset;
            if (!(r61 === r1)) { block = 318; continue; }
            r61 = 0;
          case 318:
            r14[3] = r61;
            r80 = r8.cardBackdrop;
            r65 = r8.onBelowCardHeight;
            r14[4] = r65;
            r6 = r8.onCardTop;
            r14[5] = r6;
            r19 = r8.statsKeyboardStyle;
            r81 = r8.presetChip;
            r23 = r8.contextTrimmed;
            if (!(r23 === r1)) { block = 372; continue; }
            r23 = false;
          case 372:
            r72 = r8.forwardedFiles;
            r70 = r8.forwardedKey;
            r68 = r8.onRetryForwarded;
            r67 = r8.onCancelForwarded;
            r69 = r8.onRemoveForwardedFile;
            r7 = r8.onMentionQuery;
            r10 = r8.mentionResult;
            r90 = r8.mentionLoading;
            if (!(r90 === r1)) { block = 426; continue; }
            r90 = false;
          case 426:
            r73 = r8.launcherOpen;
            r64 = r8.onLauncherOpenChange;
            r63 = r8.commandsOpen;
            r54 = r8.onCommandsOpenChange;
            r84 = r8.onPickFile;
            r14[6] = r84;
            r56 = r8.onAddDiagnosticBundle;
            r14[7] = r56;
            r15 = r8.onAddNetworkReport;
            r14[8] = r15;
            r25 = r8.busySendOpen;
            r34 = r8.onBusySendOpenChange;
            r6 = r8.skipBusySendMenu;
            if (!(r6 === r1)) { block = 504; continue; }
            r6 = false;
          case 504:
            r55 = H.pilot.codeexImmediate;
            r6 = Reflect.apply(r55, r1, [r29, r6]);
            r55 = r8.busySendModes;
            r47 = r8.permissionOpen;
            r21 = r8.onPermissionOpenChange;
            r14[9] = r21;
            r58 = r8.globalPermission;
            r11 = r8.onRunCommand;
            r14[10] = r11;
            r33 = r8.showRecentPhotoToggle;
            if (!(r33 === r1)) { block = 565; continue; }
            r33 = false;
          case 565:
            r83 = r8.fanLauncher;
            if (!(r83 === r1)) { block = 577; continue; }
            r83 = false;
          case 577:
            r16 = r8.offlineReadOnly;
            if (!(r16 === r1)) { block = 589; continue; }
            r16 = false;
          case 589:
            r11 = env;
            r14[11] = r1;
            r14[12] = r1;
            r14[13] = r1;
            r14[14] = r1;
            r14[15] = r1;
            r14[16] = r1;
            r14[17] = r1;
            r14[18] = r1;
            r14[19] = r1;
            r14[20] = r1;
            r14[21] = r1;
            r14[22] = r1;
            r14[23] = r1;
            r14[24] = r1;
            r14[25] = r1;
            r14[26] = r1;
            r14[27] = r1;
            r14[28] = r1;
            r14[29] = r1;
            r14[30] = r1;
            r18 = r11[0];
            r17 = r11[1];
            r8 = r17[15];
            r8 = Reflect.apply(r18, r1, [r8]);
            r8 = r8.useT;
            r35 = Reflect.apply(r8, r1, []);
            r14[11] = r35;
            r8 = r17[16];
            r8 = Reflect.apply(r18, r1, [r8]);
            r8 = r8.useRawPhotoSend;
            r36 = Reflect.apply(r8, r1, []);
            r14[12] = r36;
            r8 = r17[17];
            r8 = Reflect.apply(r18, r1, [r8]);
            r8 = r8.useRecentPhotoPreview;
            r27 = Reflect.apply(r8, r1, []);
            r14[13] = r27;
            r8 = r17[18];
            r8 = Reflect.apply(r18, r1, [r8]);
            r8 = r8.useComposerDraftText;
            r32 = Reflect.apply(r8, r1, [r71, r13]);
            r14[14] = r32;
            r8 = r17[19];
            r8 = Reflect.apply(r18, r1, [r8]);
            r8 = r8.useComposerAttachments;
            r4 = null;
            if (!(r22 == r4)) { block = 798; continue; }
            r22 = "";
          case 798:
            r24 = Reflect.apply(r8, r1, [r22]);
            r8 = r24;
            r22 = H.begin(r8);
            step = H.next(r22); if (step) { r24 = step.value; } else { r22 = r24 = void 0; };
            r8 = r22;
            r2 = r8 === r1;
            r8 = void 0;
            if (r2) { block = 828; continue; }
            r8 = r24;
          case 828:
            if (r2) { block = 834; continue; }
            H.close(r22, false);
          case 834:
            if (!(r78 == r4)) { block = 841; continue; }
            r78 = r8;
          case 841:
            r8 = r17[20];
            r8 = Reflect.apply(r18, r1, [r8]);
            r8 = r8.useComposerSending;
            if (!(r9 == r4)) { block = 864; continue; }
            r9 = "";
          case 864:
            r8 = Reflect.apply(r8, r1, [r9]);
            if (!(r30 == r4)) { block = 876; continue; }
            r30 = r8;
          case 876:
            r8 = r17[21];
            r8 = Reflect.apply(r18, r1, [r8]);
            r9 = r8.useLongTextDraft;
            r8 = {input: null, onChangeInput: null, draftKey: null, controlled: null};
            r8.input = r32;
            r8.onChangeInput = r31;
            r8.draftKey = r71;
            r2 = r13 !== r1;
            r8.controlled = r2;
            r74 = Reflect.apply(r9, r1, [r8]);
            r8 = r17[22];
            r8 = Reflect.apply(r18, r1, [r8]);
            r8 = r8.useTheme;
            r8 = Reflect.apply(r8, r1, []);
            r24 = r8.colors;
            r8 = H.pilot.codeexAppearance;
            r24 = Reflect.apply(r8, r1, [r24]);
            r8 = r17[23];
            r8 = Reflect.apply(r18, r1, [r8]);
            r8 = r8.useStreamDraftPresence;
            r8 = Reflect.apply(r8, r1, [r29]);
            if (!(r66 == r4)) { block = 1012; continue; }
            if (r85) { block = 1000; continue; }
            if (r8) { block = 1000; continue; }
            r8 = "chat.composer.placeholderHero";
            r8 = Reflect.apply(r35, r1, [r8]);
            block = 1009; continue;
          case 1000:
            r9 = "chat.composer.placeholder";
            r8 = Reflect.apply(r35, r1, [r9]);
          case 1009:
            r66 = r8;
          case 1012:
            r8 = r17[24];
            r8 = Reflect.apply(r18, r1, [r8]);
            r8 = r8.useWindowSize;
            r8 = Reflect.apply(r8, r1, []);
            r49 = r8.width;
            r8 = r17[25];
            r8 = Reflect.apply(r18, r1, [r8]);
            r8 = r8.isTabletLayout;
            r52 = Reflect.apply(r8, r1, [r49]);
            r9 = r11[2];
            r8 = r9.useState;
            r22 = Reflect.apply(r8, r1, [r4]);
            r13 = r22;
            r8 = H.begin(r13);
            r22 = r13;
            step = H.next(r8); if (step) { r22 = step.value; } else { r8 = r22 = void 0; };
            r48 = r8;
            r2 = r48 === r1;
            r48 = void 0;
            if (r2) { block = 1098; continue; }
            r48 = r22;
          case 1098:
            r50 = void 0;
            if (r2) { block = 1128; continue; }
            step = H.next(r8); if (step) { r13 = step.value; } else { r8 = r13 = void 0; };
            r22 = r8;
            r3 = r22 === r1;
            r50 = void 0;
            r2 = r3;
            if (r3) { block = 1128; continue; }
            r50 = r13;
            r2 = r3;
          case 1128:
            if (r2) { block = 1134; continue; }
            H.close(r8, false);
          case 1134:
            r2 = r45 == r4;
            r8 = void 0;
            if (r2) { block = 1149; continue; }
            r8 = r45.active;
          case 1149:
            r3 = true;
            r2 = r8 === r3;
            if (r2) { block = 1176; continue; }
            r5 = r45 == r4;
            r8 = void 0;
            if (r5) { block = 1172; continue; }
            r8 = r45.pending;
          case 1172:
            r2 = r8 === r3;
          case 1176:
            r51 = r52;
            if (r51) { block = 1232; continue; }
            r8 = !r2;
            if (r2) { block = 1229; continue; }
            r13 = r17[25];
            r13 = Reflect.apply(r18, r1, [r13]);
            r22 = r13.permissionIconFits;
            r13 = r17[25];
            r13 = Reflect.apply(r18, r1, [r13]);
            r13 = r13.composerCardWidth;
            r13 = Reflect.apply(r13, r1, [r49]);
            r8 = Reflect.apply(r22, r1, [r13, r48]);
          case 1229:
            r51 = r8;
          case 1232:
            r14[15] = r51;
            r22 = r11[10];
            r8 = r22.currentPermissionOf;
            r48 = Reflect.apply(r8, r1, [r60]);
            r8 = r17[26];
            r8 = Reflect.apply(r18, r1, [r8]);
            r13 = r8.useComposerPopovers;
            r8 = {input: null, commands: null, skills: null, plain: null, launcherOpen: null, onLauncherOpenChange: null, commandsOpen: null, onCommandsOpenChange: null, showCamera: null, showMedia: null, showFile: null, showDiag: null, showNetworkReport: null, rawPhotoSend: null, recentPhotoPreview: null, permissionSummary: null, running: null};
            r8.input = r32;
            r8.commands = r82;
            r8.skills = r76;
            r8.plain = r26;
            r8.launcherOpen = r73;
            r8.onLauncherOpenChange = r64;
            r8.commandsOpen = r63;
            r8.onCommandsOpenChange = r54;
            r2 = !r87;
            r2 = !r2;
            r8.showCamera = r2;
            r2 = !r86;
            r2 = !r2;
            r8.showMedia = r2;
            r2 = !r84;
            r2 = !r2;
            r8.showFile = r2;
            r2 = !r56;
            r2 = !r2;
            r8.showDiag = r2;
            r2 = !r15;
            r2 = !r2;
            r8.showNetworkReport = r2;
            r15 = void 0;
            if (!r86) { block = 1366; continue; }
            r15 = r36;
          case 1366:
            r8.rawPhotoSend = r15;
            r15 = void 0;
            if (!r33) { block = 1402; continue; }
            r33 = r17[27];
            r33 = Reflect.apply(r18, r1, [r33]);
            r33 = r33.canCatchAlbumPhoto;
            r33 = Reflect.apply(r33, r1, []);
            r15 = void 0;
            if (!r33) { block = 1402; continue; }
            r15 = r27;
          case 1402:
            r8.recentPhotoPreview = r15;
            r15 = void 0;
            if (r52) { block = 1445; continue; }
            r15 = void 0;
            if (!r48) { block = 1445; continue; }
            if (r46) { block = 1433; continue; }
            r27 = r22.permissionLabel;
            r27 = Reflect.apply(r27, r1, [r48, r35]);
            block = 1442; continue;
          case 1433:
            r33 = "chat.composer.permissionSwitching";
            r27 = Reflect.apply(r35, r1, [r33]);
          case 1442:
            r15 = r27;
          case 1445:
            r8.permissionSummary = r15;
            r8.running = r57;
            r8 = Reflect.apply(r13, r1, [r8]);
            r88 = r8.launcherOpen;
            r56 = r8.menuVisible;
            r14[16] = r56;
            r95 = r8.sections;
            r94 = r8.launcherEmpty;
            r93 = r8.menuCommands;
            r63 = r8.setCommandsOpen;
            r13 = r8.setLauncherOpen;
            r14[17] = r13;
            r8 = r8.closePanels;
            r14[18] = r8;
            r8 = r9.useState;
            r13 = Reflect.apply(r8, r1, [r4]);
            r27 = r13;
            r8 = H.begin(r27);
            r13 = r27;
            step = H.next(r8); if (step) { r13 = step.value; } else { r8 = r13 = void 0; };
            r15 = r8;
            r2 = r15 === r1;
            r15 = void 0;
            if (r2) { block = 1556; continue; }
            r15 = r13;
          case 1556:
            r13 = void 0;
            if (r2) { block = 1586; continue; }
            step = H.next(r8); if (step) { r27 = step.value; } else { r8 = r27 = void 0; };
            r33 = r8;
            r3 = r33 === r1;
            r13 = void 0;
            r2 = r3;
            if (r3) { block = 1586; continue; }
            r13 = r27;
            r2 = r3;
          case 1586:
            r14[19] = r13;
            if (r2) { block = 1596; continue; }
            H.close(r8, false);
          case 1596:
            r8 = r9.useRef;
            r0 = 0;
            r8 = Reflect.apply(r8, r1, [r0]);
            r14[20] = r8;
            r27 = r9.useCallback;
            r13 = [];
            r8 = make29196(r14);
            r76 = Reflect.apply(r27, r1, [r8, r13]);
            r8 = r17[28];
            r8 = Reflect.apply(r18, r1, [r8]);
            r8 = r8.useSendGuard;
            r33 = H.pilot.codeexUseSendGuard;
            r33 = Reflect.apply(r33, r1, [r8, r12, r16]);
            r13 = r72;
            if (!(r13 == r4)) { block = 1670; continue; }
            r13 = [];
          case 1670:
            r12 = r13.some;
            r8 = make29197(r1);
            r8 = Reflect.apply(r12, r13, [r8]);
            r12 = r32.trim;
            r12 = Reflect.apply(r12, r32, []);
            r12 = r12.length;
            r36 = r12 > r0;
            if (r36) { block = 1715; continue; }
            r12 = r78.length;
            r36 = r12 > r0;
          case 1715:
            if (r36) { block = 1721; continue; }
            r36 = r8;
          case 1721:
            r8 = r32.trim;
            r13 = Reflect.apply(r8, r32, []);
            r12 = r13.startsWith;
            r8 = "/";
            r8 = Reflect.apply(r12, r13, [r8]);
            r35 = r36;
            if (!r35) { block = 1753; continue; }
            r35 = !r57;
          case 1753:
            if (!r35) { block = 1759; continue; }
            r35 = !r16;
          case 1759:
            r12 = r17[29];
            r12 = Reflect.apply(r18, r1, [r12]);
            r13 = r12.useComposerBusySend;
            r12 = {open: null, onOpenChange: null, running: null, hasDraft: null, sending: null, input: null, onChangeInput: null, onSend: null, onStop: null, modes: null};
            r12.open = r25;
            r12.onOpenChange = r34;
            r12.running = r57;
            r12.hasDraft = r36;
            r12.sending = r30;
            r27 = r74.longText;
            r25 = "";
            if (r27) { block = 1820; continue; }
            r25 = r32;
          case 1820:
            r12.input = r25;
            r12.onChangeInput = r31;
            r12.onSend = r33;
            r12.onStop = r28;
            r12.modes = r55;
            r25 = Reflect.apply(r13, r1, [r12]);
            r14[21] = r25;
            r12 = r17[29];
            r12 = Reflect.apply(r18, r1, [r12]);
            r13 = r12.useQueuedSend;
            r12 = {draftKey: null, sending: null, running: null, hasDraft: null, onSend: null};
            r12.draftKey = r71;
            r12.sending = r30;
            r12.running = r57;
            r12.hasDraft = r36;
            r12.onSend = r33;
            r12 = Reflect.apply(r13, r1, [r12]);
            r27 = r12.queueSend;
            r12 = r9.useState;
            r2 = false;
            r12 = Reflect.apply(r12, r1, [r2]);
            r82 = r12;
            r13 = H.begin(r82);
            r12 = r82;
            step = H.next(r13); if (step) { r73 = step.value; } else { r13 = r73 = void 0; };
            r12 = r13;
            r2 = r12 === r1;
            r12 = void 0;
            if (r2) { block = 1945; continue; }
            r12 = r73;
          case 1945:
            r73 = void 0;
            if (r2) { block = 1975; continue; }
            step = H.next(r13); if (step) { r82 = step.value; } else { r13 = r82 = void 0; };
            r89 = r13;
            r3 = r89 === r1;
            r73 = void 0;
            r2 = r3;
            if (r3) { block = 1975; continue; }
            r73 = r82;
            r2 = r3;
          case 1975:
            r14[22] = r73;
            if (r2) { block = 1985; continue; }
            H.close(r13, false);
          case 1985:
            if (!(r47 == r4)) { block = 1992; continue; }
            r47 = r12;
          case 1992:
            r14[23] = r47;
            r73 = r9.useCallback;
            r13 = [];
            r13[0] = r21;
            r12 = make29198(r14);
            r12 = Reflect.apply(r73, r1, [r12, r13]);
            r14[24] = r12;
            r13 = r9.useRef;
            r13 = Reflect.apply(r13, r1, [r51]);
            r14[25] = r13;
            r73 = r9.useEffect;
            r13 = [];
            r13[0] = r51;
            r13[1] = r47;
            r13[2] = r12;
            r12 = make29199(r14);
            r12 = Reflect.apply(r73, r1, [r12, r13]);
            r12 = r17[30];
            r12 = Reflect.apply(r18, r1, [r12]);
            r13 = r12.useComposerUnmountReport;
            r12 = {onBelowCardHeight: null, onLauncherOpenChange: null, onCommandsOpenChange: null, onBusySendOpenChange: null, onPermissionOpenChange: null};
            r12.onBelowCardHeight = r65;
            r12.onLauncherOpenChange = r64;
            r12.onCommandsOpenChange = r54;
            r12.onBusySendOpenChange = r34;
            r12.onPermissionOpenChange = r21;
            r12 = Reflect.apply(r13, r1, [r12]);
            r12 = r17[31];
            r12 = Reflect.apply(r18, r1, [r12]);
            r12 = r12.splitCommandDraft;
            r73 = Reflect.apply(r12, r1, [r32, r93]);
            r34 = r8;
            if (r34) { block = 2150; continue; }
            r34 = r6;
          case 2150:
            r6 = r17[32];
            r6 = Reflect.apply(r18, r1, [r6]);
            r8 = r6.useComposerMentions;
            r6 = {input: null, onChangeInput: null, onMentionQuery: null, mentionResult: null};
            r6.input = r32;
            r6.onChangeInput = r31;
            r6.onMentionQuery = r7;
            r6.mentionResult = r10;
            r6 = Reflect.apply(r8, r1, [r6]);
            r8 = r6.token;
            r92 = r6.rows;
            r14[26] = r92;
            r89 = r6.error;
            r91 = r6.loading;
            r82 = r6.choose;
            r14[27] = r82;
            r6 = r9.useState;
            r6 = Reflect.apply(r6, r1, [r4]);
            r13 = r6;
            r10 = H.begin(r13);
            r6 = r13;
            step = H.next(r10); if (step) { r12 = step.value; } else { r10 = r12 = void 0; };
            r6 = r10;
            r2 = r6 === r1;
            r6 = void 0;
            if (r2) { block = 2271; continue; }
            r6 = r12;
          case 2271:
            r12 = void 0;
            if (r2) { block = 2301; continue; }
            step = H.next(r10); if (step) { r13 = step.value; } else { r10 = r13 = void 0; };
            r21 = r10;
            r3 = r21 === r1;
            r12 = void 0;
            r2 = r3;
            if (r3) { block = 2301; continue; }
            r12 = r13;
            r2 = r3;
          case 2301:
            r14[28] = r12;
            if (r2) { block = 2311; continue; }
            H.close(r10, false);
          case 2311:
            r12 = r9.useEffect;
            r10 = [];
            r10[0] = r32;
            r9 = make29200(r14);
            r9 = Reflect.apply(r12, r1, [r9, r10]);
            r2 = r8 !== r4;
            if (!r2) { block = 2348; continue; }
            r3 = !r7;
            r2 = !r3;
          case 2348:
            if (!r2) { block = 2354; continue; }
            r2 = !r56;
          case 2354:
            if (!r2) { block = 2361; continue; }
            r2 = r6 !== r32;
          case 2361:
            r7 = r56;
            if (r7) { block = 2370; continue; }
            r7 = r2;
          case 2370:
            r14[29] = r7;
            r6 = r17[33];
            r6 = Reflect.apply(r18, r1, [r6]);
            r6 = r6.useComposerAnchors;
            r54 = Reflect.apply(r6, r1, [r7, r88]);
            r14[30] = r54;
            r6 = r17[29];
            r6 = Reflect.apply(r18, r1, [r6]);
            r7 = r6.useComposerEnter;
            r6 = {menuVisible: null, mentionVisible: null, mentionCount: null, confirmMention: null, running: null, hasDraft: null, canSend: null, directSendWhileRunning: null, sending: null, busySend: null, queueSend: null, onSend: null};
            r6.menuVisible = r56;
            r6.mentionVisible = r2;
            r8 = r17[34];
            r8 = Reflect.apply(r18, r1, [r8]);
            r8 = r8.mentionItemCount;
            r8 = Reflect.apply(r8, r1, [r92]);
            r6.mentionCount = r8;
            r8 = make29201(r14);
            r6.confirmMention = r8;
            r6.running = r57;
            r6.hasDraft = r36;
            r6.canSend = r35;
            r6.directSendWhileRunning = r34;
            r6.sending = r30;
            r6.busySend = r25;
            r6.queueSend = r27;
            r6.onSend = r33;
            r6 = Reflect.apply(r7, r1, [r6]);
            r65 = r6.submitFromKeyboard;
            r64 = r6.submitHardwareEnter;
            r12 = r11[14];
            r8 = r12.jsxs;
            r10 = r11[3];
            r7 = r10.View;
            r6 = {style: null, children: null};
            r21 = r11[15];
            r13 = r21.wrap;
            r9 = [];
            r9[0] = r13;
            r13 = {paddingBottom: null};
            r0 = 2;
            r61 = r0 + r61;
            r13.paddingBottom = r61;
            r9[1] = r13;
            r6.style = r9;
            r61 = r12.jsx;
            r9 = r11[5];
            r13 = r9.default;
            r9 = {menuVisible: null, sections: null, launcherEmpty: null, commandCount: null, anchor: null, attachAnchor: null, onClose: null, onPressEntry: null, onToggleEntry: null, onToggleRecentPhoto: null, mentionVisible: null, mentionRows: null, mentionLoading: null, mentionError: null, onChooseMention: null, fanLauncher: null};
            r9.menuVisible = r56;
            r9.sections = r95;
            r9.launcherEmpty = r94;
            r93 = r93.length;
            r9.commandCount = r93;
            r93 = r54.cardAnchor;
            r9.anchor = r93;
            r96 = null;
            if (!r88) { block = 2647; continue; }
            r96 = r54.addAnchor;
          case 2647:
            r88 = make29190(r14);
            r95 = make29193(r14);
            r94 = make29194(r14);
            r93 = make29195(r14);
            r9.attachAnchor = r96;
            r9.onClose = r88;
            r9.onPressEntry = r95;
            r9.onToggleEntry = r94;
            r9.onToggleRecentPhoto = r93;
            r9.mentionVisible = r2;
            r9.mentionRows = r92;
            if (r90) { block = 2701; continue; }
            r90 = r91;
          case 2701:
            r9.mentionLoading = r90;
            r9.mentionError = r89;
            r9.onChooseMention = r82;
            r82 = void 0;
            if (!r83) { block = 2761; continue; }
            r83 = {open: null, anchor: null, onClose: null, onPickCamera: null, onPickMedia: null, onPickFile: null};
            r83.open = r56;
            r89 = r54.addAnchor;
            r83.anchor = r89;
            r83.onClose = r88;
            r83.onPickCamera = r87;
            r83.onPickMedia = r86;
            r83.onPickFile = r84;
            r82 = r83;
          case 2761:
            r9.fanLauncher = r82;
            r13 = Reflect.apply(r61, r1, [r13, r9]);
            r94 = r11[2];
            r93 = [];
            r93[0] = r29;
            r93[1] = r32;
            r95 = r74.onChangeInput;
            r93[2] = r95;
            r93[3] = r79;
            r93[4] = r66;
            r93[5] = r24;
            r93[6] = r30;
            r93[7] = r57;
            r93[8] = r16;
            r93[9] = r78;
            r93[10] = r72;
            r95 = r74.nativeRevision;
            r93[11] = r95;
            r95 = r74.focusRevision;
            r93[12] = r95;
            r95 = r74.longText;
            r93[13] = r95;
            r93[14] = r73;
            r93[15] = r33;
            r92 = H.pilot.codeexComposerPrediction;
            r93 = Reflect.apply(r92, r1, [r94, r10, r93]);
            r79 = r93[1];
            r66 = r93[2];
            r95 = r93[6];
            if (!r95) { block = 2901; continue; }
            r36 = true;
            r35 = true;
            r33 = r95;
          case 2901:
            r9 = [];
            r9[0] = r13;
            r13 = null;
            if (!r23) { block = 2978; continue; }
            r82 = r12.jsx;
            r61 = r10.View;
            r23 = {style: null, children: null};
            r83 = r21.contextTrimmedRow;
            r23.style = r83;
            r86 = r12.jsx;
            r83 = r17[28];
            r83 = Reflect.apply(r18, r1, [r83]);
            r84 = r83.ContextTrimmedNotice;
            r83 = {};
            r83 = Reflect.apply(r86, r1, [r84, r83]);
            r23.children = r83;
            r13 = Reflect.apply(r82, r1, [r61, r23]);
          case 2978:
            r9[1] = r13;
            r13 = null;
            if (!r16) { block = 3059; continue; }
            r61 = r12.jsx;
            r23 = r10.View;
            r16 = {style: null, children: null};
            r82 = r21.contextTrimmedRow;
            r16.style = r82;
            r84 = r12.jsx;
            r82 = r17[28];
            r82 = Reflect.apply(r18, r1, [r82]);
            r83 = r82.OfflineReadOnlyNotice;
            r82 = {hasContent: null};
            r82.hasContent = r85;
            r82.recoveringLink = arg1.recoveringLink;
            r82 = Reflect.apply(r84, r1, [r83, r82]);
            r16.children = r82;
            r13 = Reflect.apply(r61, r1, [r23, r16]);
          case 3059:
            r9[2] = r13;
            r13 = null;
            if (!r81) { block = 3104; continue; }
            r61 = r12.jsx;
            r23 = r10.View;
            r16 = {style: null, children: null};
            r82 = r21.presetChipRow;
            r16.style = r82;
            r16.children = r81;
            r13 = Reflect.apply(r61, r1, [r23, r16]);
          case 3104:
            r9[3] = r13;
            r13 = null;
            if (!r79) { block = 3149; continue; }
            r61 = r12.jsx;
            r23 = r10.View;
            r16 = {style: null, children: null};
            r81 = r21.cardHeaderRow;
            r16.style = r81;
            r16.children = r79;
            r13 = Reflect.apply(r61, r1, [r23, r16]);
          case 3149:
            r9[4] = r13;
            r16 = r12.jsxs;
            r13 = r10.View;
            r10 = {ref: null, collapsable: false, style: null, onLayout: null, children: null};
            r23 = r54.cardRef;
            r10.ref = r23;
            r23 = r21.card;
            r21 = H.pilot.codeexComposerStyle;
            r23 = Reflect.apply(r21, r1, [r23]);
            r21 = [];
            r21[0] = r23;
            r2 = r80 == r4;
            r23 = void 0;
            if (r2) { block = 3221; continue; }
            r23 = r80.onCard;
          case 3221:
            if (r23) { block = 3232; continue; }
            r61 = r24.inputBg;
            block = 3238; continue;
          case 3232:
            r61 = r24.background;
          case 3238:
            r23 = {backgroundColor: null, borderColor: null};
            r23.backgroundColor = r61;
            r24 = r24.border;
            r23.borderColor = r24;
            r21[1] = r23;
            r10.style = r21;
            r21 = make29202(r14);
            r10.onLayout = r21;
            r24 = r12.jsx;
            r21 = r11[8];
            r23 = r21.default;
            r21 = {};
            r23 = Reflect.apply(r24, r1, [r23, r21]);
            r21 = [];
            r21[0] = r23;
            r2 = r80 == r4;
            r24 = void 0;
            if (r2) { block = 3319; continue; }
            r24 = r80.onCard;
          case 3319:
            r23 = null;
            if (!r24) { block = 3362; continue; }
            r79 = r12.jsx;
            r24 = r17[39];
            r24 = Reflect.apply(r18, r1, [r24]);
            r61 = r24.ComposerCardWallpaper;
            r24 = {};
            r98 = r24;
            r97 = r80;
            r80 = H.spread(r98, r97);
            r23 = Reflect.apply(r79, r1, [r61, r24]);
          case 3362:
            r21[1] = r23;
            r61 = r12.jsx;
            r23 = r11[11];
            r24 = r23.default;
            r23 = {attachments: null, onRemove: null, onPreview: null, onRetryOne: null};
            r23.attachments = r78;
            r23.onRemove = r77;
            r23.onPreview = r76;
            r23.onRetryOne = r75;
            r23 = Reflect.apply(r61, r1, [r24, r23]);
            r21[2] = r23;
            r61 = r12.jsx;
            r23 = r11[9];
            r24 = r23.default;
            r23 = {draftKey: null, input: null, onChangeInput: null, longText: null, nativeRevision: null, focusRevision: null, commandChip: null, fileMentions: null, fileMentionKey: null, onRemoveFileMention: null, onRetryFileMentions: null, onCancelFileMentions: null, placeholder: null, onSubmit: null, onHardwareEnter: null, onCommandsOpenChange: null, onDismissBusyMenu: null, onInputFocus: null};
            r23.draftKey = r71;
            r23.input = r32;
            r75 = r93[0];
            r23.onChangeInput = r75;
            r75 = r74.longText;
            r23.longText = r75;
            r75 = r93[3];
            r23.nativeRevision = r75;
            r74 = r93[4];
            r23.focusRevision = r74;
            r23.commandChip = r73;
            r23.fileMentions = r72;
            if (r70) { block = 3496; continue; }
            r70 = r29;
          case 3496:
            if (r70) { block = 3502; continue; }
            r70 = r71;
          case 3502:
            r23.fileMentionKey = r70;
            r23.onRemoveFileMention = r69;
            r23.onRetryFileMentions = r68;
            r23.onCancelFileMentions = r67;
            r23.placeholder = r66;
            r23.onSubmit = r65;
            r23.onHardwareEnter = r64;
            r23.onCommandsOpenChange = r63;
            r63 = make29203(r14);
            r23.onDismissBusyMenu = r63;
            r23.onInputFocus = r62;
            r23 = Reflect.apply(r61, r1, [r24, r23]);
            r75 = r93[5];
            r23 = Reflect.apply(r75, r1, [r23]);
            r21[3] = r23;
            r24 = r12.jsx;
            r23 = r22.default;
            r22 = {open: null, permissions: null, onChange: null, onClose: null, globalDefault: null};
            r22.open = r47;
            r22.permissions = r60;
            r22.onChange = r59;
            r59 = make29204(r14);
            r22.onClose = r59;
            r22.globalDefault = r58;
            r21[4] = r22.open ? r24(r23, r22) : null;
            r24 = r12.jsx;
            r22 = r11[7];
            r23 = r22.default;
            r22 = {visible: null, choice: null, sending: null, modes: null, onChoose: null, onStop: null};
            r58 = r25.open;
            r22.visible = r58;
            r58 = r25.choice;
            r22.choice = r58;
            r22.sending = r30;
            r22.modes = r55;
            r55 = r25.choose;
            r22.onChoose = r55;
            r58 = void 0;
            if (!r28) { block = 3694; continue; }
            r58 = r25.chooseStop;
          case 3694:
            r55 = make29191(r14);
            r22.onStop = r58;
            r21[5] = r22.visible ? r24(r23, r22) : null;
            r24 = r12.jsx;
            r22 = r11[6];
            r23 = r22.default;
            r22 = {plain: null, sending: null, running: null, menuVisible: null, onPressAdd: null, addRef: null, onAddLayout: null, inlineControls: null, isTablet: null, showPermissionSeat: null, onModelChipWidth: null, windowWidth: null, currentPermission: null, permissionOpen: null, permissionPending: null, onTogglePermission: null, planMode: null, onExitPlanMode: null, modelLabel: null, modelBadge: null, modelBadgeTone: null, modelEffortLabel: null, modelEffortColor: null, modelOpen: null, onOpenModel: null, hasDraft: null, canSend: null, directSendWhileRunning: null, busySendOpen: null, onSendNow: null, queueSend: null, onStop: null, onDismissKeyboard: null, onToggleBusyMenu: null, voiceInput: null};
            r22.plain = r26;
            r22.sending = r30;
            r22.running = r57;
            r22.menuVisible = r56;
            r22.onPressAdd = r55;
            r55 = r54.addRef;
            r22.addRef = r55;
            r54 = r54.onAddLayout;
            r22.onAddLayout = r54;
            r22.inlineControls = r53;
            r22.isTablet = r52;
            r22.showPermissionSeat = r51;
            r22.onModelChipWidth = r50;
            r22.windowWidth = r49;
            r22.currentPermission = r48;
            r22.permissionOpen = r47;
            r22.permissionPending = r46;
            r46 = make29205(r14);
            r22.onTogglePermission = r46;
            r22.planMode = r45;
            r22.onExitPlanMode = r44;
            r22.modelLabel = r43;
            r22.modelBadge = r42;
            r22.modelBadgeTone = r41;
            r22.modelEffortLabel = r40;
            r22.modelEffortColor = r39;
            r22.modelOpen = r38;
            r22.onOpenModel = r37;
            r22.hasDraft = r36;
            r22.canSend = r35;
            r22.directSendWhileRunning = r34;
            r34 = r25.open;
            r22.busySendOpen = r34;
            r22.onSendNow = r33;
            r22.queueSend = r27;
            r27 = void 0;
            if (!r28) { block = 3895; continue; }
            r27 = r25.chooseStop;
          case 3895:
            r25 = make29192(r14);
            r22.onStop = r27;
            r27 = r17[40];
            r27 = Reflect.apply(r18, r1, [r27]);
            r27 = r27.dismissActiveComposerKeyboard;
            r22.onDismissKeyboard = r27;
            r22.onToggleBusyMenu = r25;
            r25 = void 0;
            if (r26) { block = 3984; continue; }
            r28 = r12.jsx;
            r26 = r11[13];
            r27 = r26.default;
            r26 = {value: null, onChangeText: null, disabled: null, sessionId: null};
            r26.value = r32;
            r26.onChangeText = r31;
            r2 = !r30;
            r2 = !r2;
            r26.disabled = r2;
            r26.sessionId = r29;
            r25 = Reflect.apply(r28, r1, [r27, r26]);
          case 3984:
            r22.voiceInput = r25;
            r22 = Reflect.apply(r24, r1, [r23, r22]);
            r21[6] = r22;
            r10.children = r21;
            r10 = Reflect.apply(r16, r1, [r13, r10]);
            r9[5] = r10;
            r16 = r12.jsx;
            r10 = r11[12];
            r13 = r10.default;
            r10 = {mode: "sink", closedInset: 0, animatedFallback: null, onLayout: null, children: null};
            r10.animatedFallback = r19;
            r19 = make29206(r14);
            r10.onLayout = r19;
            r19 = r12.jsx;
            r17 = r17[41];
            r17 = Reflect.apply(r18, r1, [r17]);
            r18 = r17.ComposerStatsBar;
            r17 = {stats: null};
            r17.stats = r20;
            r17 = Reflect.apply(r19, r1, [r18, r17]);
            r10.children = r17;
            r10 = Reflect.apply(r16, r1, [r13, r10]);
            r9[6] = r10;
            r10 = null;
            if (!r15) { block = 4172; continue; }
            r13 = r12.jsx;
            r11 = r11[4];
            r12 = r11.default;
            r11 = {uri: null, origin: null, requestId: null, onClose: null};
            r16 = r15.uri;
            r11.uri = r16;
            r16 = r15.origin;
            r11.origin = r16;
            r15 = r15.requestId;
            r11.requestId = r15;
            r14 = make29207(r14);
            r11.onClose = r14;
            r10 = Reflect.apply(r13, r1, [r12, r11]);
          case 4172:
            r9[7] = r10;
            r6.children = r9;
            r6 = Reflect.apply(r8, r1, [r7, r6]);
            return r6;
        }
      }
    }, env);
  }

  // F18403 · get
  function make18403(env) {
    return H.capture(function get() {
      const value = env[5];
      return value.COMMAND_MENU_MAX_HEIGHT;
    }, env);
  }

  // F29190 · closeMenus
  function make29190(env) {
    return H.capture(function closeMenus() {
      const value = env[18];
      value();
      const value2 = env[28];
      const value3 = env[14];
      value2(value3);
      const value4 = env[21];
      const get_setOpen = value4.setOpen;
      Reflect.apply(get_setOpen, value4, [false]);
      return void 0;
    }, env);
  }

  // F29191 · toggleLauncher
  function make29191(env) {
    return H.capture(function toggleLauncher() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[16];
      if (!(r3)) {
        r4 = r2[21];
        r3 = r4.setOpen;
        r0 = false;
        r3 = Reflect.apply(r3, r4, [r0]);
        r3 = r2[17];
        r1 = true;
        r0 = void 0;
        r3 = Reflect.apply(r3, r0, [r1]);
      } else {
        r3 = r2[18];
        r0 = void 0;
        r3 = Reflect.apply(r3, r0, []);
        r4 = r2[28];
        r3 = r2[14];
        r3 = Reflect.apply(r4, r0, [r3]);
        r3 = r2[21];
        r2 = r3.setOpen;
        r0 = false;
        r2 = Reflect.apply(r2, r3, [r0]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29192 · toggleBusySendMenu
  function make29192(env) {
    return H.capture(function toggleBusySendMenu() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[21];
      r4 = r3.open;
      r0 = !r4;
      if (!(r4)) {
        r2 = r2[18];
        r1 = void 0;
        r2 = Reflect.apply(r2, r1, []);
      }
      r2 = r3.setOpen;
      r2 = Reflect.apply(r2, r3, [r0]);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29193 · pressLauncherEntry
  function make29193(env) {
    return H.capture(function pressLauncherEntry(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r3 = arg1;
            r7 = r3.key;
            r4 = env.p;
            r5 = r4[0];
            r4 = r4[1];
            r6 = r4[35];
            r0 = void 0;
            r6 = Reflect.apply(r5, r0, [r6]);
            r6 = r6.LAUNCHER_CAMERA_KEY;
            if (r7 === r6) { block = 686; continue; }
            r7 = r3.key;
            r6 = r4[35];
            r6 = Reflect.apply(r5, r0, [r6]);
            r6 = r6.LAUNCHER_MEDIA_KEY;
            if (r7 === r6) { block = 617; continue; }
            r7 = r3.key;
            r6 = r4[35];
            r6 = Reflect.apply(r5, r0, [r6]);
            r6 = r6.LAUNCHER_FILE_KEY;
            if (r7 === r6) { block = 563; continue; }
            r7 = r3.key;
            r6 = r4[35];
            r6 = Reflect.apply(r5, r0, [r6]);
            r6 = r6.LAUNCHER_DIAG_KEY;
            if (r7 === r6) { block = 509; continue; }
            r7 = r3.key;
            r6 = r4[35];
            r6 = Reflect.apply(r5, r0, [r6]);
            r6 = r6.LAUNCHER_NETWORK_REPORT_KEY;
            if (r7 === r6) { block = 455; continue; }
            r6 = r3.command;
            if (!r6) { block = 453; continue; }
            r3 = r3.command;
            r4 = r4[35];
            r4 = Reflect.apply(r5, r0, [r4]);
            r5 = r4.LAUNCHER_INSTANT_COMMANDS;
            r4 = r3.name;
            r5 = r5[r4];
            r4 = "permission";
            if (r5 === r4) { block = 404; continue; }
            r4 = "send";
            if (r5 === r4) { block = 344; continue; }
            r6 = r2[10];
            r1 = null;
            r1 = r6 == r1;
            r4 = void 0;
            if (r1) { block = 243; continue; }
            r5 = r3.name;
            r4 = Reflect.apply(r6, r0, [r5]);
          case 243:
            if (r4) { block = 304; continue; }
            r5 = r2[0];
            r4 = r3.insert;
            r4 = Reflect.apply(r5, r0, [r4]);
            r4 = r2[18];
            r4 = Reflect.apply(r4, r0, []);
            r5 = r2[28];
            r4 = r2[14];
            r4 = Reflect.apply(r5, r0, [r4]);
            r5 = r2[21];
            r4 = r5.setOpen;
            r1 = false;
            r4 = Reflect.apply(r4, r5, [r1]);
            block = 453; continue;
          case 304:
            r4 = r2[18];
            r4 = Reflect.apply(r4, r0, []);
            r5 = r2[28];
            r4 = r2[14];
            r4 = Reflect.apply(r5, r0, [r4]);
            r5 = r2[21];
            r4 = r5.setOpen;
            r1 = false;
            r4 = Reflect.apply(r4, r5, [r1]);
            block = 453; continue;
          case 344:
            r4 = r2[18];
            r4 = Reflect.apply(r4, r0, []);
            r5 = r2[28];
            r4 = r2[14];
            r4 = Reflect.apply(r5, r0, [r4]);
            r5 = r2[21];
            r4 = r5.setOpen;
            r1 = false;
            r4 = Reflect.apply(r4, r5, [r1]);
            r4 = r2[10];
            r1 = null;
            if (r4 == r1) { block = 453; continue; }
            r3 = r3.name;
            r3 = Reflect.apply(r4, r0, [r3]);
            block = 453; continue;
          case 404:
            r3 = r2[24];
            r1 = true;
            r3 = Reflect.apply(r3, r0, [r1]);
            r3 = r2[18];
            r3 = Reflect.apply(r3, r0, []);
            r4 = r2[28];
            r3 = r2[14];
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r2[21];
            r3 = r4.setOpen;
            r1 = false;
            r3 = Reflect.apply(r3, r4, [r1]);
          case 453:
            return r0;
          case 455:
            r3 = r2[8];
            r1 = null;
            if (r3 == r1) { block = 469; continue; }
            r3 = Reflect.apply(r3, r0, []);
          case 469:
            r3 = r2[18];
            r3 = Reflect.apply(r3, r0, []);
            r4 = r2[28];
            r3 = r2[14];
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r2[21];
            r3 = r4.setOpen;
            r1 = false;
            r3 = Reflect.apply(r3, r4, [r1]);
            return r0;
          case 509:
            r3 = r2[7];
            r1 = null;
            if (r3 == r1) { block = 523; continue; }
            r3 = Reflect.apply(r3, r0, []);
          case 523:
            r3 = r2[18];
            r3 = Reflect.apply(r3, r0, []);
            r4 = r2[28];
            r3 = r2[14];
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r2[21];
            r3 = r4.setOpen;
            r1 = false;
            r3 = Reflect.apply(r3, r4, [r1]);
            return r0;
          case 563:
            r3 = r2[6];
            r1 = null;
            if (r3 == r1) { block = 577; continue; }
            r3 = Reflect.apply(r3, r0, []);
          case 577:
            r3 = r2[18];
            r3 = Reflect.apply(r3, r0, []);
            r4 = r2[28];
            r3 = r2[14];
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r2[21];
            r3 = r4.setOpen;
            r1 = false;
            r3 = Reflect.apply(r3, r4, [r1]);
            return r0;
          case 617:
            r4 = r2[1];
            r1 = null;
            if (r4 == r1) { block = 646; continue; }
            r5 = r2[6];
            r3 = void 0;
            if (!r5) { block = 641; continue; }
            r3 = make35160(r2);
          case 641:
            r3 = Reflect.apply(r4, r0, [r3]);
          case 646:
            r3 = r2[18];
            r3 = Reflect.apply(r3, r0, []);
            r4 = r2[28];
            r3 = r2[14];
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r2[21];
            r3 = r4.setOpen;
            r1 = false;
            r3 = Reflect.apply(r3, r4, [r1]);
            return r0;
          case 686:
            r3 = r2[2];
            r1 = null;
            if (r3 == r1) { block = 700; continue; }
            r3 = Reflect.apply(r3, r0, []);
          case 700:
            r3 = r2[18];
            r3 = Reflect.apply(r3, r0, []);
            r4 = r2[28];
            r3 = r2[14];
            r3 = Reflect.apply(r4, r0, [r3]);
            r3 = r2[21];
            r2 = r3.setOpen;
            r1 = false;
            r2 = Reflect.apply(r2, r3, [r1]);
            return r0;
        }
      }
    }, env);
  }

  // F29194 · toggleLauncherEntry
  function make29194(env) {
    return H.capture(function toggleLauncherEntry(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = env;
      r2 = arg1;
      r3 = r2.kind;
      r6 = "camera";
      if (!(r3 === r6)) {
        r3 = r2.kind;
        r2 = "media";
        if (!(!(r3 === r2))) {
          r2 = env.p;
          r5 = r2[0];
          r3 = r2[1];
          r3 = r3[36];
          r0 = void 0;
          r3 = Reflect.apply(r5, r0, [r3]);
          r7 = r3.setRawPhotoSend;
          r3 = r4[12];
          r5 = r3.library;
          r1 = !r5;
          r5 = "library";
          r5 = Reflect.apply(r7, r0, [r5, r1]);
          r3 = r3.library;
          if (!(r3)) {
            r3 = r2[0];
            r2 = r2[1];
            r2 = r2[37];
            r2 = Reflect.apply(r3, r0, [r2]);
            r3 = r2.showToast;
            r2 = {text: null, tone: "warn"};
            r7 = r4[11];
            r5 = "chat.photo.rawOnWarning";
            r5 = Reflect.apply(r7, r0, [r5]);
            r2.text = r5;
            r2 = Reflect.apply(r3, r0, [r2]);
          }
        }
        r0 = void 0;
        return r0;
      }
      r2 = env.p;
      r5 = r2[0];
      r3 = r2[1];
      r3 = r3[36];
      r0 = void 0;
      r3 = Reflect.apply(r5, r0, [r3]);
      r5 = r3.setRawPhotoSend;
      r3 = r4[12];
      r7 = r3.camera;
      r1 = !r7;
      r5 = Reflect.apply(r5, r0, [r6, r1]);
      r3 = r3.camera;
      if (!(r3)) {
        r3 = r2[0];
        r2 = r2[1];
        r2 = r2[37];
        r2 = Reflect.apply(r3, r0, [r2]);
        r3 = r2.showToast;
        r2 = {text: null, tone: "warn"};
        r5 = r4[11];
        r4 = "chat.photo.rawOnWarning";
        r4 = Reflect.apply(r5, r0, [r4]);
        r2.text = r4;
        r2 = Reflect.apply(r3, r0, [r2]);
      }
      return r0;
    }, env);
  }

  // F29195 · toggleRecentPhoto
  function make29195(env) {
    return H.capture(function toggleRecentPhoto() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[38];
      const value4 = value(value3);
      const get_setRecentPhotoPreview = value4.setRecentPhotoPreview;
      const value5 = env[13];
      const value6 = !value5;
      get_setRecentPhotoPreview(value6);
      return void 0;
    }, env);
  }

  // F29196
  function make29196(env) {
    return H.capture(function fn29196(arg1, arg2) {
      const value = env[20];
      const get_current = value.current;
      const value2 = get_current + 1;
      value.current = value2;
      const value3 = env[19];
      const value4 = {uri: null, origin: null, requestId: null};
      value4.uri = arg1;
      value4.origin = arg2;
      const get_current2 = value.current;
      value4.requestId = get_current2;
      value3(value4);
      return void 0;
    }, env);
  }

  // F29197
  function make29197(env) {
    return H.capture(function fn29197(arg1) {
      const get_sent = arg1.sent;
      return !get_sent;
    }, env);
  }

  // F29198
  function make29198(env) {
    return H.capture(function fn29198(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = arg1;
      r4 = r2[22];
      r0 = void 0;
      r4 = Reflect.apply(r4, r0, [r3]);
      r2 = r2[9];
      r1 = null;
      if (!(r2 == r1)) {
        r2 = Reflect.apply(r2, r0, [r3]);
      }
      return r0;
    }, env);
  }

  // F29199
  function make29199(env) {
    return H.capture(function fn29199() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[25];
      r4 = r3.current;
      if (r4) {
        r4 = r2[15];
        if (!(r4)) {
          r4 = r2[23];
          if (r4) {
            r4 = r2[24];
            r1 = false;
            r0 = void 0;
            r4 = Reflect.apply(r4, r0, [r1]);
          }
        }
      }
      r2 = r2[15];
      r3.current = r2;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29200
  function make29200(env) {
    return H.capture(function fn29200() {
      const value = env[28];
      value(null);
      return void 0;
    }, env);
  }

  // F29201 · confirmMention
  function make29201(env) {
    return H.capture(function confirmMention() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r4 = r1[26];
      r3 = r4.find;
      r0 = void 0;
      r2 = make35161(r0);
      r2 = Reflect.apply(r3, r4, [r2]);
      if (r2) {
        r1 = r1[27];
        r1 = Reflect.apply(r1, r0, [r2]);
      }
      return r0;
    }, env);
  }

  // F29202 · onLayout
  function make29202(env) {
    return H.capture(function onLayout(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r1 = arg1;
      r4 = r2[30];
      r3 = r4.onCardLayout;
      r3 = Reflect.apply(r3, r4, [r1]);
      r3 = r2[29];
      if (r3) {
        r3 = r4.remeasure;
        r3 = Reflect.apply(r3, r4, []);
      }
      r4 = r2[5];
      r0 = null;
      if (!(r4 == r0)) {
        r2 = r1.nativeEvent;
        r2 = r2.layout;
        r3 = r2.y;
        r2 = r1.nativeEvent;
        r2 = r2.layout;
        r2 = r2.height;
        r1 = r1.nativeEvent;
        r1 = r1.layout;
        r1 = r1.width;
        r0 = void 0;
        r1 = Reflect.apply(r4, r0, [r3, r2, r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29203 · onDismissBusyMenu
  function make29203(env) {
    return H.capture(function onDismissBusyMenu() {
      const value = env[21];
      const get_setOpen = value.setOpen;
      return Reflect.apply(get_setOpen, value, [false]);
    }, env);
  }

  // F29204 · onClose
  function make29204(env) {
    return H.capture(function onClose() {
      const value = env[24];
      return value(false);
    }, env);
  }

  // F29205 · onTogglePermission
  function make29205(env) {
    return H.capture(function onTogglePermission() {
      const value = env[24];
      const value2 = env[23];
      const value3 = !value2;
      return value(value3);
    }, env);
  }

  // F29206 · onLayout
  function make29206(env) {
    return H.capture(function onLayout(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = env;
      r5 = r4[4];
      r1 = null;
      r2 = r5 == r1;
      r1 = void 0;
      r3 = void 0;
      if (!(r2)) {
        r6 = arg1;
        r6 = r6.nativeEvent;
        r6 = r6.layout;
        r6 = r6.height;
        r0 = 2;
        r6 = r6 + r0;
        r4 = r4[3];
        r4 = r6 + r4;
        r3 = Reflect.apply(r5, r1, [r4]);
      }
      return r3;
    }, env);
  }

  // F29207 · onClose
  function make29207(env) {
    return H.capture(function onClose() {
      const value = env[19];
      return value(null);
    }, env);
  }

  // F35160
  function make35160(env) {
    return H.capture(function fn35160(arg1) {
      const value = env[6];
      return value(arg1);
    }, env);
  }

  // F35161
  function make35161(env) {
    return H.capture(function fn35161(arg1) {
      return arg1.item;
    }, env);
  }

  return make2817(void 0);
};
