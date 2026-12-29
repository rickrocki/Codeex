// Metro 2508 · SessionListScreen
module.exports = function(H) {
  // F2509
  function make2509(env) {
    return H.capture(function module2508(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[22] = make17181(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make17182(scope);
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
      const value30 = dependencies[0];
      const imported20 = metroRequire(value30);
      const get_default10 = imported20.default;
      const value31 = dependencies[12];
      const imported21 = metroRequire(value31);
      const value32 = Reflect.apply(get_default10, imported20, [imported21]);
      scope[12] = value32;
      const value33 = dependencies[0];
      const imported22 = metroRequire(value33);
      const get_default11 = imported22.default;
      const value34 = dependencies[13];
      const imported23 = metroRequire(value34);
      const value35 = Reflect.apply(get_default11, imported22, [imported23]);
      scope[13] = value35;
      const value36 = dependencies[0];
      const imported24 = metroRequire(value36);
      const get_default12 = imported24.default;
      const value37 = dependencies[14];
      const imported25 = metroRequire(value37);
      const value38 = Reflect.apply(get_default12, imported24, [imported25]);
      scope[14] = value38;
      const value39 = dependencies[15];
      const imported26 = metroRequire(value39);
      scope[15] = imported26;
      const value40 = [];
      scope[16] = value40;
      const value41 = [];
      scope[17] = value41;
      const value42 = [];
      scope[18] = value42;
      const value43 = [];
      scope[19] = value43;
      scope[20] = make17184(void 0);
      scope[21] = make17185(void 0);
      const get_default13 = value7.default;
      const get_memo = get_default13.memo;
      const fn_SessionListScreenInner = make17183(scope);
      const value44 = Reflect.apply(get_memo, get_default13, [fn_SessionListScreenInner]);
      scope[23] = value44;
      return void 0;
    }, env);
  }

  // F17181 · ReThrowRenderError
  function make17181(env) {
    return H.capture(function ReThrowRenderError(arg1) {
      const get_error = arg1.error;
      throw get_error;
    }, env);
  }

  // F17182 · SessionListScreen
  function make17182(env) {
    return H.capture(function SessionListScreen(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r6 = arg1;
            r11 = r4[0];
            r3 = r4[1];
            r5 = r3[16];
            r1 = void 0;
            r5 = Reflect.apply(r11, r1, [r5]);
            r5 = r5.c;
            r0 = 27;
            r5 = Reflect.apply(r5, r1, [r0]);
            r7 = r3[17];
            r7 = Reflect.apply(r11, r1, [r7]);
            r7 = r7.useActiveChat;
            r9 = Reflect.apply(r7, r1, []);
            r2 = null;
            if (!(r9 == r2)) { block = 69; continue; }
            r9 = r6.activeChat;
          case 69:
            if (!(r9 == r2)) { block = 75; continue; }
            r9 = null;
          case 75:
            r8 = r5[0];
            r7 = r6.onAddWorkspace;
            if (!(r8 === r7)) { block = 383; continue; }
            r8 = r5[1];
            r7 = r6.onCancelForwardedFiles;
            if (!(r8 === r7)) { block = 383; continue; }
            r8 = r5[2];
            r7 = r6.onChatGone;
            if (!(r8 === r7)) { block = 383; continue; }
            r8 = r5[3];
            r7 = r6.onClearForwardedFiles;
            if (!(r8 === r7)) { block = 383; continue; }
            r8 = r5[4];
            r7 = r6.onCloseChat;
            if (!(r8 === r7)) { block = 383; continue; }
            r8 = r5[5];
            r7 = r6.onCollectForwardedMentions;
            if (!(r8 === r7)) { block = 383; continue; }
            r8 = r5[6];
            r7 = r6.onDropLocalFiles;
            if (!(r8 === r7)) { block = 383; continue; }
            r8 = r5[7];
            r7 = r6.onManageModels;
            if (!(r8 === r7)) { block = 383; continue; }
            r8 = r5[8];
            r7 = r6.onNewSessionOpenChange;
            if (!(r8 === r7)) { block = 383; continue; }
            r8 = r5[9];
            r7 = r6.onOpen;
            if (!(r8 === r7)) { block = 383; continue; }
            r8 = r5[10];
            r7 = r6.onOpenChat;
            if (!(r8 === r7)) { block = 383; continue; }
            r8 = r5[11];
            r7 = r6.onOpenInbox;
            if (!(r8 === r7)) { block = 383; continue; }
            r8 = r5[12];
            r7 = r6.onOpenSubagent;
            if (!(r8 === r7)) { block = 383; continue; }
            r8 = r5[13];
            r7 = r6.onPickLocalFile;
            if (!(r8 === r7)) { block = 383; continue; }
            r8 = r5[14];
            r7 = r6.onReorderDevice;
            if (!(r8 === r7)) { block = 383; continue; }
            r8 = r5[15];
            r7 = r6.onReorderWorkspace;
            if (!(r8 === r7)) { block = 383; continue; }
            r8 = r5[16];
            r7 = r6.onRetryForwardedFiles;
            if (!(r8 === r7)) { block = 383; continue; }
            r8 = r5[17];
            r7 = r6.onSessionRunningChange;
            if (!(r8 === r7)) { block = 383; continue; }
            r8 = r5[18];
            r7 = r6.onSwitchChannelAuto;
            if (!(r8 === r7)) { block = 383; continue; }
            r10 = r5[19];
            block = 839; continue;
          case 383:
            r7 = {onOpen: null, onOpenChat: null, onOpenSubagent: null, onChatGone: null, onCloseChat: null, onManageModels: null, onOpenInbox: null, onAddWorkspace: null, onNewSessionOpenChange: null, onClearForwardedFiles: null, onRetryForwardedFiles: null, onCancelForwardedFiles: null, onCollectForwardedMentions: null, onPickLocalFile: null, onDropLocalFiles: null, onReorderDevice: null, onReorderWorkspace: null, onSessionRunningChange: null, onSwitchChannelAuto: null};
            r8 = r6.onOpen;
            r7.onOpen = r8;
            r8 = r6.onOpenChat;
            r7.onOpenChat = r8;
            r8 = r6.onOpenSubagent;
            r7.onOpenSubagent = r8;
            r8 = r6.onChatGone;
            r7.onChatGone = r8;
            r8 = r6.onCloseChat;
            r7.onCloseChat = r8;
            r8 = r6.onManageModels;
            r7.onManageModels = r8;
            r8 = r6.onOpenInbox;
            r7.onOpenInbox = r8;
            r8 = r6.onAddWorkspace;
            r7.onAddWorkspace = r8;
            r8 = r6.onNewSessionOpenChange;
            r7.onNewSessionOpenChange = r8;
            r8 = r6.onClearForwardedFiles;
            r7.onClearForwardedFiles = r8;
            r8 = r6.onRetryForwardedFiles;
            r7.onRetryForwardedFiles = r8;
            r8 = r6.onCancelForwardedFiles;
            r7.onCancelForwardedFiles = r8;
            r8 = r6.onCollectForwardedMentions;
            r7.onCollectForwardedMentions = r8;
            r8 = r6.onPickLocalFile;
            r7.onPickLocalFile = r8;
            r8 = r6.onDropLocalFiles;
            r7.onDropLocalFiles = r8;
            r8 = r6.onReorderDevice;
            r7.onReorderDevice = r8;
            r8 = r6.onReorderWorkspace;
            r7.onReorderWorkspace = r8;
            r8 = r6.onSessionRunningChange;
            r7.onSessionRunningChange = r8;
            r8 = r6.onSwitchChannelAuto;
            r7.onSwitchChannelAuto = r8;
            r8 = r6.onAddWorkspace;
            r0 = 0;
            r5[r0] = r8;
            r8 = r6.onCancelForwardedFiles;
            r0 = 1;
            r5[r0] = r8;
            r8 = r6.onChatGone;
            r0 = 2;
            r5[r0] = r8;
            r8 = r6.onClearForwardedFiles;
            r0 = 3;
            r5[r0] = r8;
            r8 = r6.onCloseChat;
            r0 = 4;
            r5[r0] = r8;
            r8 = r6.onCollectForwardedMentions;
            r0 = 5;
            r5[r0] = r8;
            r8 = r6.onDropLocalFiles;
            r0 = 6;
            r5[r0] = r8;
            r8 = r6.onManageModels;
            r0 = 7;
            r5[r0] = r8;
            r8 = r6.onNewSessionOpenChange;
            r0 = 8;
            r5[r0] = r8;
            r8 = r6.onOpen;
            r0 = 9;
            r5[r0] = r8;
            r8 = r6.onOpenChat;
            r0 = 10;
            r5[r0] = r8;
            r8 = r6.onOpenInbox;
            r0 = 11;
            r5[r0] = r8;
            r8 = r6.onOpenSubagent;
            r0 = 12;
            r5[r0] = r8;
            r8 = r6.onPickLocalFile;
            r0 = 13;
            r5[r0] = r8;
            r8 = r6.onReorderDevice;
            r0 = 14;
            r5[r0] = r8;
            r8 = r6.onReorderWorkspace;
            r0 = 15;
            r5[r0] = r8;
            r8 = r6.onRetryForwardedFiles;
            r0 = 16;
            r5[r0] = r8;
            r8 = r6.onSessionRunningChange;
            r0 = 17;
            r5[r0] = r8;
            r8 = r6.onSwitchChannelAuto;
            r0 = 18;
            r5[r0] = r8;
            r0 = 19;
            r5[r0] = r7;
            r10 = r7;
          case 839:
            r7 = r5[20];
            if (!(r7 === r9)) { block = 853; continue; }
            r15 = r5[21];
            block = 897; continue;
          case 853:
            r7 = r3[17];
            r7 = Reflect.apply(r11, r1, [r7]);
            r7 = r7.chatKeyOf;
            r7 = Reflect.apply(r7, r1, [r9]);
            if (r7) { block = 880; continue; }
            r7 = "home";
          case 880:
            r0 = 20;
            r5[r0] = r9;
            r0 = 21;
            r5[r0] = r7;
            r15 = r7;
          case 897:
            r7 = r3[18];
            r7 = Reflect.apply(r11, r1, [r7]);
            r8 = r7.useStableHandlers;
            r2 = r9 == r2;
            r14 = void 0;
            if (r2) { block = 926; continue; }
            r14 = r9.deviceId;
          case 926:
            if (r14) { block = 935; continue; }
            r14 = r6.currentDeviceId;
          case 935:
            if (r14) { block = 942; continue; }
            r14 = "";
          case 942:
            r7 = globalThis;
            r7 = H.globalValue("HermesInternal");
            r13 = r7.concat;
            r12 = ":";
            r7 = "";
            r7 = Reflect.apply(r13, r7, [r14, r12, r15]);
            r7 = Reflect.apply(r8, r1, [r10, r7]);
            if (!r9) { block = 988; continue; }
            r8 = r6.forwardedFilesMap;
            if (r8) { block = 996; continue; }
          case 988:
            r8 = r6.forwardedFiles;
            block = 1026; continue;
          case 996:
            r10 = r6.forwardedFilesMap;
            r3 = r3[17];
            r3 = Reflect.apply(r11, r1, [r3]);
            r3 = r3.chatKeyOf;
            r3 = Reflect.apply(r3, r1, [r9]);
            r8 = r10[r3];
          case 1026:
            r3 = r5[22];
            if (!(r3 === r9)) { block = 1064; continue; }
            r3 = r5[23];
            if (!(r3 === r8)) { block = 1064; continue; }
            r3 = r5[24];
            if (!(r3 === r7)) { block = 1064; continue; }
            r3 = r5[25];
            if (!(r3 === r6)) { block = 1064; continue; }
            r3 = r5[26];
            block = 1155; continue;
          case 1064:
            r10 = r4[15];
            r11 = r10.jsx;
            r10 = r4[23];
            r4 = {};
            r18 = r4;
            r17 = r6;
            r12 = H.spread(r18, r17);
            H.own(r4, "activeChat", r9);
            H.own(r4, "forwardedFiles", r8);
            r18 = r4;
            r17 = r7;
            r12 = H.spread(r18, r17);
            r4 = Reflect.apply(r11, r1, [r10, r4]);
            r0 = 22;
            r5[r0] = r9;
            r0 = 23;
            r5[r0] = r8;
            r0 = 24;
            r5[r0] = r7;
            r0 = 25;
            r5[r0] = r6;
            r0 = 26;
            r5[r0] = r4;
            r3 = r4;
          case 1155:
            return r3;
        }
      }
    }, env);
  }

  // F17183 · SessionListScreenInner
  function make17183(env) {
    return H.capture(function SessionListScreenInner(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, r67, r68, r69;
      var r70, r71, r72, r73, r74, r75, r76, r77, r78, r79, r80, r81, r82, r83;
      var r84, r85, r86, r87, r88, r89, r90, r91, r92, r93, r94, r95, r96, r97;
      var r98, r99, r100, r101, step, caught;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r23 = env;
            r31 = H.scope(env);
            r2 = arg1;
            r0 = r2.api;
            r31[0] = r0;
            r69 = r2.onOpen;
            r31[1] = r69;
            r61 = r2.onOpenChat;
            r31[2] = r61;
            r32 = r2.onOpenSubagent;
            r31[3] = r32;
            r35 = r2.onChatGone;
            r88 = r2.parentChats;
            r4 = void 0;
            if (!(r88 === r4)) { block = 70; continue; }
            r88 = r23[18];
          case 70:
            r31[4] = r88;
            r60 = r2.onCloseChat;
            r31[5] = r60;
            r78 = void 0;
            r11 = void 0;
            r1 = r2.onAddWorkspace;
            r31[6] = r1;
            r1 = r2.newSessionOpen;
            if (!(r1 === r4)) { block = 110; continue; }
            r1 = false;
          case 110:
            r3 = r2.onNewSessionOpenChange;
            r31[7] = r3;
            r59 = r2.currentDeviceId;
            r31[8] = r59;
            r8 = r2.activeChat;
            if (!(r8 === r4)) { block = 142; continue; }
            r8 = null;
          case 142:
            r31[9] = r8;
            r17 = r2.localChat;
            if (!(r17 === r4)) { block = 158; continue; }
            r17 = null;
          case 158:
            r31[10] = r17;
            r22 = r2.onCloseLocalChat;
            r18 = r2.onLocalChatSettings;
            r25 = r2.chatClosing;
            if (!(r25 === r4)) { block = 186; continue; }
            r25 = false;
          case 186:
            r3 = r2.forwardedFiles;
            r31[11] = r3;
            r85 = r2.onRemoveForwardedFile;
            r86 = r2.onClearForwardedFiles;
            r84 = r2.onRetryForwardedFiles;
            r83 = r2.onCancelForwardedFiles;
            r82 = r2.onCollectForwardedMentions;
            r81 = r2.onPickLocalFile;
            r79 = r2.onDropLocalFiles;
            r58 = r2.deviceGroups;
            r31[12] = r58;
            r41 = r2.showMenu;
            if (!(r41 === r4)) { block = 260; continue; }
            r41 = true;
          case 260:
            r31[13] = r41;
            r36 = r2.refreshKey;
            if (!(r36 === r4)) { block = 276; continue; }
            r36 = 0;
          case 276:
            r16 = r2.deviceApis;
            r31[14] = r16;
            r3 = r2.deviceLoading;
            r31[15] = r3;
            r3 = r2.onReorderDevice;
            r31[16] = r3;
            r26 = r2.onSessionRunningChange;
            r31[17] = r26;
            r10 = r2.overlay;
            r40 = r2.overlaySwipeDisabled;
            r64 = r2.onSwitchChannelAuto;
            r31[18] = r4;
            r31[19] = r4;
            r31[20] = r4;
            r31[21] = r4;
            r31[22] = r4;
            r31[23] = r4;
            r31[24] = r4;
            r31[25] = r4;
            r31[26] = r4;
            r31[27] = r4;
            r31[28] = r4;
            r31[29] = r4;
            r31[30] = r4;
            r31[31] = r4;
            r31[32] = r4;
            r31[33] = r4;
            r31[34] = r4;
            r31[35] = r4;
            r31[36] = r4;
            r31[37] = r4;
            r31[38] = r4;
            r31[39] = r4;
            r31[40] = r4;
            r31[41] = r4;
            r31[42] = r4;
            r31[43] = r4;
            r31[44] = r4;
            r31[45] = r4;
            r31[46] = r4;
            r31[47] = r4;
            r31[48] = r4;
            r31[49] = r4;
            r31[50] = r4;
            r31[51] = r4;
            r31[52] = r4;
            r31[53] = r4;
            r31[54] = r4;
            r31[55] = r4;
            r31[56] = r4;
            r31[57] = r4;
            r31[58] = r4;
            r31[59] = r4;
            r31[60] = r4;
            r31[61] = r4;
            r31[62] = r4;
            r31[63] = r4;
            r31[64] = r4;
            r31[65] = r4;
            r31[66] = r4;
            r31[67] = r4;
            r31[68] = r4;
            r31[69] = r4;
            r31[70] = r4;
            r31[71] = r4;
            r31[72] = r4;
            r31[73] = r4;
            r31[74] = r4;
            r31[75] = r4;
            r31[76] = r4;
            r31[77] = r4;
            r31[78] = r4;
            r31[79] = r4;
            r31[80] = r4;
            r31[81] = r4;
            r31[82] = r4;
            r31[83] = r4;
            r31[84] = r4;
            r31[85] = r4;
            r31[86] = r4;
            r31[87] = r4;
            r31[88] = r4;
            r31[89] = r4;
            r31[90] = r4;
            r31[91] = r4;
            r31[92] = r4;
            r31[93] = r4;
            r31[94] = r4;
            r31[95] = r4;
            r31[96] = r4;
            r31[97] = r4;
            r31[98] = r4;
            r31[101] = r4;
            r31[102] = r4;
            r31[103] = r4;
            r31[104] = r4;
            r31[105] = r4;
            r31[106] = r4;
            r62 = make27491(r31);
            r31[99] = r62;
            r2 = make27493(r31);
            r31[100] = r2;
            r15 = r23[0];
            r14 = r23[1];
            r2 = r14[19];
            r2 = Reflect.apply(r15, r4, [r2]);
            r3 = r2.useActionTraceRegion;
            r2 = "home";
            r2 = Reflect.apply(r3, r4, [r2]);
            r2 = r14[20];
            r2 = Reflect.apply(r15, r4, [r2]);
            r2 = r2.useTheme;
            r2 = Reflect.apply(r2, r4, []);
            r9 = r2.colors;
            r2 = r14[21];
            r2 = Reflect.apply(r15, r4, [r2]);
            r2 = r2.useT;
            r68 = Reflect.apply(r2, r4, []);
            r31[18] = r68;
            r2 = r14[22];
            r2 = Reflect.apply(r15, r4, [r2]);
            r2 = r2.useBrand;
            r2 = Reflect.apply(r2, r4, []);
            r3 = r14[23];
            r3 = Reflect.apply(r15, r4, [r3]);
            r3 = r3.useSafeAreaInsets;
            r21 = Reflect.apply(r3, r4, []);
            r3 = r14[24];
            r3 = Reflect.apply(r15, r4, [r3]);
            r3 = r3.useDuoPosture;
            r3 = Reflect.apply(r3, r4, []);
            r5 = r3.active;
            r13 = globalThis;
            r6 = H.globalValue("Boolean");
            r3 = r2.backgroundUri;
            r48 = Reflect.apply(r6, r4, [r3]);
            if (!r48) { block = 876; continue; }
            r3 = r2.backgroundScope;
            r2 = "page";
            r48 = r3 === r2;
          case 876:
            r2 = r14[25];
            r2 = Reflect.apply(r15, r4, [r2]);
            r3 = r2.duoTopInset;
            r2 = r14[25];
            r2 = Reflect.apply(r15, r4, [r2]);
            r6 = r2.getTopBarInset;
            r2 = r21.top;
            r2 = Reflect.apply(r6, r4, [r2]);
            r3 = Reflect.apply(r3, r4, [r2, r5]);
            r2 = r14[26];
            r2 = Reflect.apply(r15, r4, [r2]);
            r2 = r2.TOP_BAR_CONTENT_HEIGHT;
            r37 = r3 + r2;
            r2 = r14[27];
            r2 = Reflect.apply(r15, r4, [r2]);
            r2 = r2.useHomeMode;
            r28 = Reflect.apply(r2, r4, []);
            r7 = !r8;
            if (r8) { block = 974; continue; }
            r2 = "chat";
            r7 = r28 === r2;
          case 974:
            if (!r7) { block = 983; continue; }
            r2 = null;
            r7 = r17 !== r2;
          case 983:
            r46 = !r8;
            if (r8) { block = 992; continue; }
            r46 = !r7;
          case 992:
            r2 = r23[3];
            r6 = r2.useEffect;
            r5 = [];
            r5[0] = r8;
            r5[1] = r17;
            r3 = make27494(r31);
            r3 = Reflect.apply(r6, r4, [r3, r5]);
            r3 = r14[28];
            r3 = Reflect.apply(r15, r4, [r3]);
            r3 = r3.useNewChatDraftBackfill;
            r30 = Reflect.apply(r3, r4, []);
            r31[19] = r30;
            r12 = r2.useSyncExternalStore;
            r3 = r14[29];
            r3 = Reflect.apply(r15, r4, [r3]);
            r6 = r3.subscribeSessionLineage;
            r3 = r14[29];
            r3 = Reflect.apply(r15, r4, [r3]);
            r5 = r3.getSessionLineage;
            r3 = make27495(r23);
            r27 = Reflect.apply(r12, r4, [r6, r5, r3]);
            r3 = r14[30];
            r3 = Reflect.apply(r15, r4, [r3]);
            r5 = r3.useSessionsPoll;
            r52 = true;
            r89 = {decorateRows: false};
            r94 = void 0;
            r93 = r0;
            r92 = r36;
            r91 = true;
            r90 = r68;
            r3 = Reflect.apply(r5, r94, [r93, r92, r91, r90, r89]);
            r6 = r3.items;
            r56 = r3.workspaces;
            r31[20] = r56;
            r5 = r3.loading;
            r31[21] = r5;
            r12 = r3.refreshing;
            r45 = r3.refresh;
            r31[22] = r45;
            r39 = r3.error;
            r33 = r3.load;
            r63 = r3.setError;
            r31[23] = r63;
            r34 = r3.decorationRevision;
            r29 = r3.readRevision;
            r19 = r3.decorateSession;
            r3 = r14[31];
            r3 = Reflect.apply(r15, r4, [r3]);
            r5 = r3.useDeviceProjection;
            r3 = {decorateSession: null, version: null, workspaces: null, activeSessionId: null, lineage: null, lineageText: null};
            r3.decorateSession = r19;
            r19 = H.globalValue("HermesInternal");
            r24 = r19.concat;
            r20 = ":";
            r19 = "";
            r24 = Reflect.apply(r24, r19, [r34, r20, r29]);
            r3.version = r24;
            r3.workspaces = r56;
            r24 = null;
            r34 = r8 == r24;
            r29 = void 0;
            if (r34) { block = 1298; continue; }
            r29 = r8.sessionId;
          case 1298:
            r3.activeSessionId = r29;
            r3.lineage = r27;
            r3.lineageText = r68;
            r94 = void 0;
            r93 = r58;
            r92 = r59;
            r91 = r6;
            r90 = r3;
            r3 = Reflect.apply(r5, r94, [r93, r92, r91, r90]);
            r5 = r3.groups;
            r31[24] = r5;
            r3 = r3.rows;
            r31[25] = r3;
            r29 = r2.useCallback;
            r27 = [];
            r27[0] = r0;
            r27[1] = r16;
            r6 = make27496(r31);
            r65 = Reflect.apply(r29, r4, [r6, r27]);
            r31[26] = r65;
            r29 = r2.useCallback;
            r27 = [];
            r27[0] = r65;
            r27[1] = r68;
            r6 = make27497(r31);
            r70 = Reflect.apply(r29, r4, [r6, r27]);
            r31[27] = r70;
            r29 = r2.useMemo;
            r27 = [];
            r27[0] = r58;
            r6 = make27498(r31);
            r6 = Reflect.apply(r29, r4, [r6, r27]);
            r31[28] = r6;
            r29 = r2.useMemo;
            r27 = [];
            r27[0] = r0;
            r27[1] = r59;
            r27[2] = r16;
            r27[3] = r6;
            r6 = make27499(r31);
            r42 = Reflect.apply(r29, r4, [r6, r27]);
            r31[29] = r42;
            r29 = r2.useCallback;
            r27 = [];
            r27[0] = r42;
            r6 = make27500(r31);
            r66 = Reflect.apply(r29, r4, [r6, r27]);
            r31[30] = r66;
            r29 = r2.useMemo;
            r27 = [];
            r27[0] = r42;
            r6 = make27501(r31);
            r29 = Reflect.apply(r29, r4, [r6, r27]);
            r6 = r14[33];
            r6 = Reflect.apply(r15, r4, [r6]);
            r6 = r6.useArchivedView;
            r67 = Reflect.apply(r6, r4, []);
            r31[31] = r67;
            r34 = r2.useCallback;
            r27 = [];
            r27[0] = r68;
            r6 = make27502(r31);
            r34 = Reflect.apply(r34, r4, [r6, r27]);
            r6 = r14[36];
            r6 = Reflect.apply(r15, r4, [r6]);
            r27 = r6.useArchivedSessions;
            r6 = {api: null, deviceApis: null, currentDeviceId: null, archivedView: null, refreshKey: null, onError: null, t: null};
            r6.api = r0;
            r6.deviceApis = r29;
            r38 = r59;
            if (r59) { block = 1620; continue; }
            r38 = void 0;
          case 1620:
            r6.currentDeviceId = r38;
            r6.archivedView = r67;
            r6.refreshKey = r36;
            r6.onError = r34;
            r6.t = r68;
            r27 = Reflect.apply(r27, r4, [r6]);
            r49 = r27.items;
            r31[32] = r49;
            r6 = r27.hasMore;
            r31[33] = r6;
            r6 = r27.readFailed;
            r31[34] = r6;
            r6 = r27.loading;
            r31[35] = r6;
            r6 = r27.loadingMore;
            r31[36] = r6;
            r6 = r27.refreshing;
            r34 = r27.refresh;
            r47 = r27.refreshFromUser;
            r31[37] = r47;
            r53 = r27.loadMore;
            r27 = r14[37];
            r27 = Reflect.apply(r15, r4, [r27]);
            r27 = r27.useUnarchivedSessions;
            r36 = Reflect.apply(r27, r4, [r49]);
            r27 = r36.hidden;
            r31[38] = r27;
            r38 = r36.hide;
            r43 = r36.hideMany;
            r31[39] = r43;
            r36 = r36.restore;
            r44 = r2.useMemo;
            r43 = [];
            r43[0] = r49;
            r43[1] = r27;
            r27 = make27503(r31);
            r27 = Reflect.apply(r44, r4, [r27, r43]);
            r31[40] = r27;
            r27 = r2.useState;
            r54 = false;
            r27 = Reflect.apply(r27, r4, [r54]);
            r50 = r27;
            r43 = H.begin(r50);
            r27 = r50;
            step = H.next(r43); if (step) { r49 = step.value; } else { r43 = r49 = void 0; };
            r27 = r43;
            r44 = r27 === r4;
            r27 = void 0;
            if (r44) { block = 1846; continue; }
            r27 = r49;
          case 1846:
            r49 = void 0;
            if (r44) { block = 1876; continue; }
            step = H.next(r43); if (step) { r51 = step.value; } else { r43 = r51 = void 0; };
            r50 = r43;
            r50 = r50 === r4;
            r49 = void 0;
            r44 = r50;
            if (r50) { block = 1876; continue; }
            r49 = r51;
            r44 = r50;
          case 1876:
            r31[41] = r49;
            if (r44) { block = 1886; continue; }
            H.close(r43, false);
          case 1886:
            r44 = r2.useCallback;
            r43 = [];
            r43[0] = r67;
            r43[1] = r47;
            r43[2] = r45;
            r43[3] = r42;
            r42 = make27504(r31);
            r42 = Reflect.apply(r44, r4, [r42, r43]);
            r31[42] = r42;
            r67 = r67;
            if (r12) { block = 1935; continue; }
            r12 = r27;
          case 1935:
            r6 = r12;
            r31[43] = r6;
            r27 = r2.useCallback;
            r12 = [];
            r12[0] = r68;
            r6 = make27505(r31);
            r27 = Reflect.apply(r27, r4, [r6, r12]);
            r6 = r14[38];
            r6 = Reflect.apply(r15, r4, [r6]);
            r12 = r6.useTabletSidebarActions;
            r6 = {api: null, items: null, deviceApis: null, deviceGroups: null, soleDeviceId: null, activeSessionId: null, activeDeviceId: null, onOpenSession: null, onCloseSession: null, archivedView: null, refreshDevice: null, refreshArchived: null, hideArchivedRow: null, restoreArchivedRow: null, reportActionFailure: null, softError: null};
            r6.api = r0;
            r6.items = r3;
            r6.deviceApis = r16;
            r6.deviceGroups = r58;
            r42 = r59;
            if (r59) { block = 2015; continue; }
            r42 = void 0;
          case 2015:
            r6.soleDeviceId = r42;
            r43 = r8 == r24;
            r42 = void 0;
            if (r43) { block = 2033; continue; }
            r42 = r8.sessionId;
          case 2033:
            if (!(r42 == r24)) { block = 2039; continue; }
            r42 = null;
          case 2039:
            r6.activeSessionId = r42;
            r43 = r8 == r24;
            r42 = void 0;
            if (r43) { block = 2057; continue; }
            r42 = r8.deviceId;
          case 2057:
            if (r42) { block = 2063; continue; }
            r42 = r59;
          case 2063:
            if (r42) { block = 2068; continue; }
            r42 = null;
          case 2068:
            r6.activeDeviceId = r42;
            r42 = make27506(r31);
            r6.onOpenSession = r42;
            r6.onCloseSession = r60;
            r6.archivedView = r67;
            r6.refreshDevice = r66;
            r6.refreshArchived = r34;
            r6.hideArchivedRow = r38;
            r6.restoreArchivedRow = r36;
            r6.reportActionFailure = r27;
            r27 = make27507(r23);
            r6.softError = r27;
            r6 = Reflect.apply(r12, r4, [r6]);
            r31[44] = r6;
            r12 = r14[39];
            r12 = Reflect.apply(r15, r4, [r12]);
            r27 = r12.useTabletSidebarBatchActions;
            r12 = {api: null, deviceGroups: null, soleDeviceId: null, activeSessionId: null, activeDeviceId: null, onCloseSession: null, archivedView: null, refreshDevice: null, refreshArchived: null, archivedDeviceApis: null, requireApiFor: null, reportActionFailure: null, setOptimisticArchived: null, setOptimisticRemovedWorkspaces: null, setBusy: null, setClearingArchived: null, hideArchivedForDevices: null, batchOptimisticAll: true, softBatchError: null, onAfterClear: null};
            r12.api = r0;
            r12.deviceGroups = r58;
            r36 = r59;
            if (r59) { block = 2168; continue; }
            r36 = void 0;
          case 2168:
            r12.soleDeviceId = r36;
            r38 = r8 == r24;
            r36 = void 0;
            if (r38) { block = 2186; continue; }
            r36 = r8.sessionId;
          case 2186:
            if (!(r36 == r24)) { block = 2192; continue; }
            r36 = null;
          case 2192:
            r12.activeSessionId = r36;
            r38 = r8 == r24;
            r36 = void 0;
            if (r38) { block = 2210; continue; }
            r36 = r8.deviceId;
          case 2210:
            if (r36) { block = 2216; continue; }
            r36 = r59;
          case 2216:
            if (r36) { block = 2221; continue; }
            r36 = null;
          case 2221:
            r12.activeDeviceId = r36;
            r12.onCloseSession = r60;
            r12.archivedView = r67;
            r12.refreshDevice = r66;
            r12.refreshArchived = r34;
            r12.archivedDeviceApis = r29;
            r29 = r6.requireApiFor;
            r12.requireApiFor = r29;
            r29 = r6.reportActionFailure;
            r12.reportActionFailure = r29;
            r29 = r6.setOptimisticArchived;
            r12.setOptimisticArchived = r29;
            r29 = r6.setOptimisticRemovedWorkspaces;
            r12.setOptimisticRemovedWorkspaces = r29;
            r29 = r6.setBusy;
            r12.setBusy = r29;
            r29 = r6.setClearingArchived;
            r12.setClearingArchived = r29;
            r29 = make27508(r31);
            r12.hideArchivedForDevices = r29;
            r29 = make27509(r23);
            r12.softBatchError = r29;
            r29 = make27510(r31);
            r12.onAfterClear = r29;
            r55 = Reflect.apply(r27, r4, [r12]);
            // Keep the drawer's per-device read handler for the home board.
            var markHomeRead = r55.doMarkRead;
            var homeSearch = r2.useRef(null);
            r12 = r2.useState;
            r27 = Reflect.apply(r12, r4, [r54]);
            r34 = r27;
            r12 = H.begin(r34);
            r27 = r34;
            step = H.next(r12); if (step) { r29 = step.value; } else { r12 = r29 = void 0; };
            r27 = r12;
            r27 = r27 === r4;
            r49 = void 0;
            if (r27) { block = 2375; continue; }
            r49 = r29;
          case 2375:
            r29 = void 0;
            if (r27) { block = 2405; continue; }
            step = H.next(r12); if (step) { r36 = step.value; } else { r12 = r36 = void 0; };
            r34 = r12;
            r34 = r34 === r4;
            r29 = void 0;
            r27 = r34;
            if (r34) { block = 2405; continue; }
            r29 = r36;
            r27 = r34;
          case 2405:
            r31[45] = r29;
            if (r27) { block = 2415; continue; }
            H.close(r12, false);
          case 2415:
            r12 = r2.useState;
            r27 = Reflect.apply(r12, r4, [r54]);
            r34 = r27;
            r12 = H.begin(r34);
            r27 = r34;
            step = H.next(r12); if (step) { r29 = step.value; } else { r12 = r29 = void 0; };
            r27 = r12;
            r27 = r27 === r4;
            r47 = void 0;
            if (r27) { block = 2453; continue; }
            r47 = r29;
          case 2453:
            r31[46] = r47;
            r29 = void 0;
            if (r27) { block = 2487; continue; }
            step = H.next(r12); if (step) { r36 = step.value; } else { r12 = r36 = void 0; };
            r34 = r12;
            r34 = r34 === r4;
            r29 = void 0;
            r27 = r34;
            if (r34) { block = 2487; continue; }
            r29 = r36;
            r27 = r34;
          case 2487:
            r31[47] = r29;
            if (r27) { block = 2497; continue; }
            H.close(r12, false);
          case 2497:
            r27 = r2.useState;
            r12 = r59;
            if (r59) { block = 2510; continue; }
            r12 = void 0;
          case 2510:
            r27 = Reflect.apply(r27, r4, [r12]);
            r29 = r27;
            r12 = H.begin(r29);
            r27 = r29;
            step = H.next(r12); if (step) { r34 = step.value; } else { r12 = r34 = void 0; };
            r27 = r12;
            r27 = r27 === r4;
            r43 = void 0;
            if (r27) { block = 2543; continue; }
            r43 = r34;
          case 2543:
            r31[48] = r43;
            r42 = void 0;
            if (r27) { block = 2577; continue; }
            step = H.next(r12); if (step) { r34 = step.value; } else { r12 = r34 = void 0; };
            r29 = r12;
            r29 = r29 === r4;
            r42 = void 0;
            r27 = r29;
            if (r29) { block = 2577; continue; }
            r42 = r34;
            r27 = r29;
          case 2577:
            r31[49] = r42;
            if (r27) { block = 2587; continue; }
            H.close(r12, false);
          case 2587:
            if (r49) { block = 2593; continue; }
            r49 = r1;
          case 2593:
            r1 = r14[31];
            r1 = Reflect.apply(r15, r4, [r1]);
            r12 = r1.useDrawerDevices;
            r1 = r58;
            if (!(r58 == r24)) { block = 2619; continue; }
            r1 = r23[17];
          case 2619:
            r44 = Reflect.apply(r12, r4, [r1]);
            r31[50] = r44;
            r1 = r2.useState;
            r12 = Reflect.apply(r1, r4, [r54]);
            r34 = r12;
            r1 = H.begin(r34);
            r12 = r34;
            step = H.next(r1); if (step) { r29 = step.value; } else { r1 = r29 = void 0; };
            r12 = r1;
            r12 = r12 === r4;
            r27 = void 0;
            if (r12) { block = 2666; continue; }
            r27 = r29;
          case 2666:
            r29 = void 0;
            if (r12) { block = 2696; continue; }
            step = H.next(r1); if (step) { r36 = step.value; } else { r1 = r36 = void 0; };
            r34 = r1;
            r34 = r34 === r4;
            r29 = void 0;
            r12 = r34;
            if (r34) { block = 2696; continue; }
            r29 = r36;
            r12 = r34;
          case 2696:
            r31[51] = r29;
            if (r12) { block = 2706; continue; }
            H.close(r1, false);
          case 2706:
            r1 = r14[40];
            r1 = Reflect.apply(r15, r4, [r1]);
            r1 = r1.useReduceMotionPreference;
            r12 = Reflect.apply(r1, r4, []);
            r1 = r2.useRef;
            r1 = Reflect.apply(r1, r4, [r54]);
            r31[52] = r1;
            r1 = r2.useRef;
            r1 = Reflect.apply(r1, r4, [r54]);
            r31[53] = r1;
            r34 = r2.useCallback;
            r29 = [];
            r1 = make27511(r31);
            r50 = Reflect.apply(r34, r4, [r1, r29]);
            r34 = r2.useEffect;
            r29 = [];
            r29[0] = r8;
            r29[1] = r17;
            r29[2] = r41;
            r1 = make27512(r31);
            r1 = Reflect.apply(r34, r4, [r1, r29]);
            r1 = r2.useRef;
            r1 = Reflect.apply(r1, r4, [r59]);
            r31[54] = r1;
            r34 = r2.useEffect;
            r29 = [];
            r29[0] = r59;
            r1 = make27513(r31);
            r1 = Reflect.apply(r34, r4, [r1, r29]);
            r29 = r2.useRef;
            r1 = H.globalValue("Map");
            r34 = void 0;
            r94 = r34;
            r1 = Reflect.construct(r1, []);
            r1 = H.isObject(r1) ? r1 : r34;
            r1 = Reflect.apply(r29, r4, [r1]);
            r31[55] = r1;
            r34 = r2.useCallback;
            r1 = r0.session;
            r1 = r1.instanceId;
            r29 = [];
            r29[0] = r1;
            r1 = make27514(r31);
            r75 = Reflect.apply(r34, r4, [r1, r29]);
            r31[56] = r75;
            r34 = r2.useCallback;
            r29 = [];
            r29[0] = r75;
            r29[1] = r30;
            r1 = make27515(r31);
            r74 = Reflect.apply(r34, r4, [r1, r29]);
            r31[57] = r74;
            r1 = r2.useState;
            r29 = 0;
            r34 = Reflect.apply(r1, r4, [r29]);
            r38 = r34;
            r1 = H.begin(r38);
            r34 = r38;
            step = H.next(r1); if (step) { r34 = step.value; } else { r1 = r34 = void 0; };
            r34 = r1;
            r34 = r34 === r4;
            r36 = void 0;
            if (r34) { block = 3010; continue; }
            step = H.next(r1); if (step) { r45 = step.value; } else { r1 = r45 = void 0; };
            r38 = r1;
            r38 = r38 === r4;
            r36 = void 0;
            r34 = r38;
            if (r38) { block = 3010; continue; }
            r36 = r45;
            r34 = r38;
          case 3010:
            r31[58] = r36;
            if (r34) { block = 3023; continue; }
            r34 = r1;
            H.close(r34, false);
          case 3023:
            r38 = r2.useEffect;
            r36 = [];
            r34 = make27516(r31);
            r34 = Reflect.apply(r38, r4, [r34, r36]);
            r36 = r2.useState;
            r34 = {};
            r36 = Reflect.apply(r36, r4, [r34]);
            r45 = r36;
            r34 = H.begin(r45);
            r36 = r45;
            step = H.next(r34); if (step) { r38 = step.value; } else { r34 = r38 = void 0; };
            r36 = r34;
            r36 = r36 === r4;
            r51 = void 0;
            if (r36) { block = 3083; continue; }
            r51 = r38;
          case 3083:
            r31[59] = r51;
            r38 = void 0;
            if (r36) { block = 3117; continue; }
            step = H.next(r34); if (step) { r57 = step.value; } else { r34 = r57 = void 0; };
            r45 = r34;
            r45 = r45 === r4;
            r38 = void 0;
            r36 = r45;
            if (r45) { block = 3117; continue; }
            r38 = r57;
            r36 = r45;
          case 3117:
            r31[60] = r38;
            if (r36) { block = 3127; continue; }
            H.close(r34, false);
          case 3127:
            r36 = r2.useCallback;
            r34 = [];
            r34[0] = r32;
            r32 = make27517(r31);
            r38 = Reflect.apply(r36, r4, [r32, r34]);
            r36 = r2.useSyncExternalStore;
            r32 = r14[43];
            r32 = Reflect.apply(r15, r4, [r32]);
            r34 = r32.subscribeChatViewMode;
            r32 = r14[43];
            r32 = Reflect.apply(r15, r4, [r32]);
            r32 = r32.getChatViewMode;
            r32 = Reflect.apply(r36, r4, [r34, r32]);
            r34 = r14[31];
            r34 = Reflect.apply(r15, r4, [r34]);
            r34 = r34.useDrawerGroups;
            r45 = r2.useMemo;
            r36 = [];
            r36[0] = r41;
            r36[1] = r5;
            r36[2] = r59;
            r5 = r6.optimisticArchived;
            r36[3] = r5;
            r5 = r6.optimisticPinned;
            r36[4] = r5;
            r5 = r6.optimisticTitles;
            r36[5] = r5;
            r5 = r6.optimisticWorkspaceNames;
            r36[6] = r5;
            r5 = r6.optimisticRemovedWorkspaces;
            r36[7] = r5;
            r5 = make27518(r31);
            r5 = Reflect.apply(r45, r4, [r5, r36]);
            r57 = Reflect.apply(r34, r4, [r5]);
            r31[61] = r57;
            r5 = r14[31];
            r5 = Reflect.apply(r15, r4, [r5]);
            r34 = r5.useDrawerDeviceGroups;
            r45 = r2.useMemo;
            r36 = [];
            r36[0] = r41;
            r36[1] = r58;
            r5 = r6.optimisticArchived;
            r36[2] = r5;
            r5 = r6.optimisticPinned;
            r36[3] = r5;
            r5 = r6.optimisticTitles;
            r36[4] = r5;
            r5 = r6.optimisticWorkspaceNames;
            r36[5] = r5;
            r5 = r6.optimisticRemovedWorkspaces;
            r36[6] = r5;
            r5 = make27519(r31);
            r5 = Reflect.apply(r45, r4, [r5, r36]);
            r5 = Reflect.apply(r34, r4, [r5]);
            r31[62] = r5;
            r34 = r2.useMemo;
            r5 = [];
            r5[0] = r58;
            r5[1] = r3;
            r5[2] = r43;
            r5[3] = r56;
            r3 = make27520(r31);
            r45 = Reflect.apply(r34, r4, [r3, r5]);
            r3 = r8 == r24;
            r72 = void 0;
            if (r3) { block = 3451; continue; }
            r72 = r8.sessionId;
          case 3451:
            r31[63] = r72;
            r80 = r19;
            if (!r8) { block = 3478; continue; }
            r3 = r8.chatKey;
            if (r3) { block = 3475; continue; }
            r3 = r8.sessionId;
          case 3475:
            r80 = r3;
          case 3478:
            r36 = r19;
            if (!r8) { block = 3500; continue; }
            r3 = r8.pending;
            r36 = r19;
            if (r3) { block = 3500; continue; }
            r36 = r8.sessionId;
          case 3500:
            r3 = r14[43];
            r3 = Reflect.apply(r15, r4, [r3]);
            r5 = r3.chatViewModeFor;
            r3 = void 0;
            if (!r8) { block = 3529; continue; }
            r34 = r8.sessionId;
            r3 = r51[r34];
          case 3529:
            r51 = Reflect.apply(r5, r4, [r32, r3]);
            r3 = r2.useState;
            r5 = Reflect.apply(r3, r4, [r19]);
            r32 = r5;
            r3 = H.begin(r32);
            r5 = r32;
            step = H.next(r3); if (step) { r71 = step.value; } else { r3 = r71 = void 0; };
            r5 = r3;
            r5 = r5 === r4;
            r34 = void 0;
            if (r5) { block = 3573; continue; }
            r34 = r71;
          case 3573:
            r31[64] = r34;
            r73 = void 0;
            if (r5) { block = 3607; continue; }
            step = H.next(r3); if (step) { r34 = step.value; } else { r3 = r34 = void 0; };
            r32 = r3;
            r32 = r32 === r4;
            r73 = void 0;
            r5 = r32;
            if (r32) { block = 3607; continue; }
            r73 = r34;
            r5 = r32;
          case 3607:
            r31[65] = r73;
            if (r5) { block = 3617; continue; }
            H.close(r3, false);
          case 3617:
            r5 = r2.useState;
            r3 = make27521(r31);
            r3 = Reflect.apply(r5, r4, [r3]);
            r71 = r3;
            r32 = H.begin(r71);
            r3 = r71;
            step = H.next(r32); if (step) { r3 = step.value; } else { r32 = r3 = void 0; };
            r5 = r32;
            r34 = r5 === r4;
            r5 = void 0;
            if (r34) { block = 3660; continue; }
            r5 = r3;
          case 3660:
            r3 = void 0;
            if (r34) { block = 3690; continue; }
            step = H.next(r32); if (step) { r76 = step.value; } else { r32 = r76 = void 0; };
            r71 = r32;
            r71 = r71 === r4;
            r3 = void 0;
            r34 = r71;
            if (r71) { block = 3690; continue; }
            r3 = r76;
            r34 = r71;
          case 3690:
            if (r34) { block = 3696; continue; }
            H.close(r32, false);
          case 3696:
            if (r5) { block = 3708; continue; }
            if (!(r8 === r24)) { block = 3708; continue; }
            r3 = Reflect.apply(r3, r4, [r52]);
          case 3708:
            r3 = r2.useRef;
            r3 = Reflect.apply(r3, r4, [r54]);
            r31[66] = r3;
            r3 = r2.useRef;
            r3 = Reflect.apply(r3, r4, [r24]);
            r31[67] = r3;
            r3 = r2.useRef;
            r3 = Reflect.apply(r3, r4, [r80]);
            r31[68] = r3;
            r3.current = r80;
            r32 = r2.useRef;
            r3 = [];
            r32 = Reflect.apply(r32, r4, [r3]);
            r34 = r32.current;
            if (r8) { block = 3784; continue; }
            r3 = [];
            block = 3820; continue;
          case 3784:
            r77 = [];
            r93 = r77;
            r92 = r88;
            r91 = 0;
            r71 = H.append(r93, r92, r91);
            H.own(r77, r71, r8, true);
            r76 = r77.map;
            r71 = make27522(r4);
            r3 = Reflect.apply(r76, r77, [r71]);
          case 3820:
            r32.current = r3;
            r3 = r14[44];
            r3 = Reflect.apply(r15, r4, [r3]);
            r32 = r3.useChatSwitchLoading;
            r71 = r8 == r24;
            r3 = void 0;
            if (r71) { block = 3855; continue; }
            r3 = r8.pending;
          case 3855:
            r3 = r3 === r52;
            r3 = Reflect.apply(r32, r4, [r80, r3, r34]);
            r31[69] = r3;
            r3 = r3.reportReady;
            r31[70] = r3;
            r34 = r2.useCallback;
            r32 = [];
            r32[0] = r3;
            r3 = make27523(r31);
            r71 = Reflect.apply(r34, r4, [r3, r32]);
            r32 = r8 == r24;
            r3 = void 0;
            if (r32) { block = 3918; continue; }
            r3 = r8.deviceId;
          case 3918:
            r32 = Reflect.apply(r65, r4, [r3]);
            r3 = void 0;
            if (!r72) { block = 4094; continue; }
            r52 = r8 == r24;
            r34 = void 0;
            if (r52) { block = 3945; continue; }
            r34 = r8.deviceId;
          case 3945:
            if (!r34) { block = 3957; continue; }
            r34 = r8.deviceId;
            if (!(r34 === r59)) { block = 4018; continue; }
          case 3957:
            r34 = r14[45];
            r34 = Reflect.apply(r15, r4, [r34]);
            r52 = r34.getSessionStore;
            r34 = r32;
            if (r32) { block = 3981; continue; }
            r34 = r0;
          case 3981:
            r52 = Reflect.apply(r52, r4, [r34]);
            r34 = r52.getSnapshot;
            r34 = Reflect.apply(r34, r52, []);
            r76 = r34.items;
            r52 = r76.find;
            r34 = make27527(r31);
            r34 = Reflect.apply(r52, r76, [r34]);
            block = 4091; continue;
          case 4018:
            r76 = r58 == r24;
            r52 = void 0;
            if (r76) { block = 4088; continue; }
            r77 = r58.find;
            r76 = make27524(r31);
            r76 = Reflect.apply(r77, r58, [r76]);
            r77 = r76 == r24;
            r52 = void 0;
            if (r77) { block = 4088; continue; }
            r87 = r76.groups;
            r77 = r87.flatMap;
            r76 = make27525(r4);
            r87 = Reflect.apply(r77, r87, [r76]);
            r77 = r87.find;
            r76 = make27526(r31);
            r52 = Reflect.apply(r77, r87, [r76]);
          case 4088:
            r34 = r52;
          case 4091:
            r3 = r34;
          case 4094:
            r31[71] = r3;
            r34 = r14[46];
            r34 = Reflect.apply(r15, r4, [r34]);
            r52 = r34.useActiveSessionRead;
            r34 = {api: null, deviceKey: null, sessionId: null, summary: null};
            r34.api = r32;
            r77 = r8 == r24;
            r76 = void 0;
            if (r77) { block = 4141; continue; }
            r76 = r8.deviceId;
          case 4141:
            if (r76) { block = 4147; continue; }
            r76 = r59;
          case 4147:
            if (r76) { block = 4154; continue; }
            r76 = "default";
          case 4154:
            r34.deviceKey = r76;
            r34.sessionId = r72;
            r34.summary = r3;
            r34 = Reflect.apply(r52, r4, [r34]);
            r72 = r2.useCallback;
            r52 = [];
            r34 = make27528(r4);
            r76 = Reflect.apply(r72, r4, [r34, r52]);
            r31[72] = r76;
            r72 = r2.useCallback;
            r52 = [];
            r52[0] = r76;
            r34 = make27529(r31);
            r34 = Reflect.apply(r72, r4, [r34, r52]);
            r31[73] = r34;
            r52 = r14[47];
            r52 = Reflect.apply(r15, r4, [r52]);
            r52 = r52.useChatHandover;
            r52 = Reflect.apply(r52, r4, [r8, r34]);
            r31[74] = r52;
            r87 = r52.slot;
            r31[75] = r87;
            r77 = r52.retained;
            r31[76] = r77;
            r72 = r2.useMemo;
            r52 = [];
            r52[0] = r88;
            r52[1] = r8;
            r52[2] = r87;
            r52[3] = r77;
            r52[4] = r34;
            r34 = make27530(r31);
            r34 = Reflect.apply(r72, r4, [r34, r52]);
            r77 = r2.useCallback;
            r72 = [];
            r72[0] = r75;
            r72[1] = r30;
            r52 = make27531(r31);
            r52 = Reflect.apply(r77, r4, [r52, r72]);
            r31[77] = r52;
            r72 = r2.useCallback;
            r52 = [];
            r52[0] = r75;
            r52[1] = r74;
            r52[2] = r30;
            r30 = make27532(r31);
            r75 = Reflect.apply(r72, r4, [r30, r52]);
            r52 = r2.useCallback;
            r30 = [];
            r30[0] = r65;
            r30[1] = r0;
            r30[2] = r26;
            r26 = make27533(r31);
            r74 = Reflect.apply(r52, r4, [r26, r30]);
            r30 = r2.useRef;
            r26 = r23[2];
            r52 = r26.default;
            r26 = make27534(r4);
            r26 = Reflect.apply(r52, r4, [r26]);
            r52 = Reflect.apply(r30, r4, [r26]);
            r31[78] = r52;
            r72 = r2.useCallback;
            r30 = [];
            r26 = make27535(r31);
            r72 = Reflect.apply(r72, r4, [r26, r30]);
            r26 = r14[18];
            r26 = Reflect.apply(r15, r4, [r26]);
            r77 = r26.useStableHandlers;
            r30 = {openSession: null};
            r30.openSession = r62;
            r26 = r0.session;
            r26 = r26.deviceId;
            if (r26) { block = 4501; continue; }
            r26 = "phone-home";
          case 4501:
            r77 = Reflect.apply(r77, r4, [r30, r26]);
            r26 = r14[49];
            r26 = Reflect.apply(r15, r4, [r26]);
            r30 = r26.useHomeComposer;
            r26 = r0.session;
            r87 = r26.deviceId;
            if (r87) { block = 4541; continue; }
            r87 = "phone-home";
          case 4541:
            r26 = {phoneId: null, currentDeviceId: null, devices: null, activeChat: null, creating: null, apiFor: null, openSession: null, onPendingSend: null, createSession: null, onError: null};
            r26.phoneId = r87;
            r26.currentDeviceId = r59;
            r87 = r58;
            if (r87) { block = 4569; continue; }
            r87 = r23[17];
          case 4569:
            r26.devices = r87;
            r26.activeChat = r8;
            r26.creating = r47;
            r26.apiFor = r65;
            r77 = r77.openSession;
            r26.openSession = r77;
            r26.onPendingSend = r73;
            r26.createSession = r72;
            r26.onError = r63;
            r63 = Reflect.apply(r30, r4, [r26]);
            r26 = r63.complete;
            r31[79] = r26;
            r26 = r63.titleOf;
            r31[80] = r26;
            r93 = {};
            r91 = Object.setPrototypeOf({complete: 0, titleOf: 0}, r24);
            r92 = r63;
            r30 = H.spread(r93, r92, r91);
            r26 = r2.useRef;
            r26 = Reflect.apply(r26, r4, [r64]);
            r31[81] = r26;
            r26.current = r64;
            r77 = r2.useCallback;
            r63 = [];
            r26 = make27536(r31);
            r63 = Reflect.apply(r77, r4, [r26, r63]);
            r26 = r2.useRef;
            r26 = Reflect.apply(r26, r4, [r35]);
            r31[82] = r26;
            r26.current = r35;
            r77 = r2.useCallback;
            r35 = [];
            r26 = make27537(r31);
            r35 = Reflect.apply(r77, r4, [r26, r35]);
            r26 = r14[18];
            r26 = Reflect.apply(r15, r4, [r26]);
            r77 = r26.useStableHandlers;
            r26 = {onClearForwardedFiles: null, onRemoveForwardedFile: null, onRetryForwardedFiles: null, onCancelForwardedFiles: null, onCollectForwardedMentions: null, onPickLocalFile: null, onDropLocalFiles: null, onManageModels: null, onOpenInbox: null};
            r26.onClearForwardedFiles = r86;
            r26.onRemoveForwardedFile = r85;
            r26.onRetryForwardedFiles = r84;
            r26.onCancelForwardedFiles = r83;
            r26.onCollectForwardedMentions = r82;
            r26.onPickLocalFile = r81;
            r26.onDropLocalFiles = r79;
            r26.onManageModels = r78;
            r26.onOpenInbox = r11;
            r11 = r19;
            if (!r8) { block = 4828; continue; }
            r79 = r8.deviceId;
            if (r79) { block = 4810; continue; }
            r79 = r19;
          case 4810:
            r78 = H.globalValue("HermesInternal");
            r78 = r78.concat;
            r11 = Reflect.apply(r78, r19, [r79, r20, r80]);
          case 4828:
            r11 = Reflect.apply(r77, r4, [r26, r11]);
            r31[83] = r11;
            r11 = r14[50];
            r11 = Reflect.apply(r15, r4, [r11]);
            r26 = r11.useChatSlotCallbacks;
            r11 = {keyOf: null, handleDraftChange: null, handleRunningChange: null, setPendingSendKey: null, createPendingSession: null, reportChatReady: null, onOpenChat: null, onOpenSubagent: null, onSwitchChannelAuto: null, onSessionGone: null};
            r11.keyOf = r76;
            r11.handleDraftChange = r75;
            r11.handleRunningChange = r74;
            r11.setPendingSendKey = r73;
            r11.createPendingSession = r72;
            r11.reportChatReady = r71;
            r11.onOpenChat = r61;
            r11.onOpenSubagent = r38;
            r38 = void 0;
            if (!r64) { block = 4903; continue; }
            r38 = r63;
          case 4903:
            r11.onSwitchChannelAuto = r38;
            r11.onSessionGone = r35;
            r11 = Reflect.apply(r26, r4, [r11]);
            r31[84] = r11;
            r11 = r14[51];
            r11 = Reflect.apply(r15, r4, [r11]);
            r11 = r11.useWindowSize;
            r11 = Reflect.apply(r11, r4, []);
            r26 = r11.width;
            r35 = r11.height;
            r11 = r23[5];
            r38 = r11.useSharedValue;
            r63 = r35 > r29;
            r29 = 0;
            if (!r63) { block = 4970; continue; }
            r29 = r35;
          case 4970:
            r35 = make27492(r31);
            r12 = r12 === r54;
            r64 = Reflect.apply(r38, r4, [r29]);
            r31[85] = r64;
            r38 = r11.useSharedValue;
            r29 = r14[52];
            r29 = Reflect.apply(r15, r4, [r29]);
            r29 = r29.HERO_COMPOSER_HEIGHT_FALLBACK;
            r63 = Reflect.apply(r38, r4, [r29]);
            r31[86] = r63;
            r29 = r11.useSharedValue;
            r21 = r21.bottom;
            r54 = Reflect.apply(r29, r4, [r21]);
            r31[87] = r54;
            r29 = r11.useSharedValue;
            r21 = r14[52];
            r21 = Reflect.apply(r15, r4, [r21]);
            r21 = r21.HERO_HEADER_HEIGHT_FALLBACK;
            r21 = Reflect.apply(r29, r4, [r21]);
            r31[88] = r21;
            r38 = r2.useMemo;
            r29 = [];
            r29[0] = r64;
            r29[1] = r63;
            r29[2] = r54;
            r29[3] = r21;
            r21 = make27538(r31);
            r38 = Reflect.apply(r38, r4, [r21, r29]);
            r54 = !r41;
            r21 = r14[52];
            r21 = Reflect.apply(r15, r4, [r21]);
            r21 = r21.homeDrawerPanelWidth;
            r29 = Reflect.apply(r21, r4, [r26]);
            r31[89] = r29;
            r21 = r14[53];
            r21 = Reflect.apply(r15, r4, [r21]);
            r26 = r21.useHomeDrawerGesture;
            r21 = {wideWindow: null, motionEnabled: null, panelWidth: null, dismissSwipeHint: null};
            r21.wideWindow = r54;
            r21.motionEnabled = r12;
            r21.panelWidth = r29;
            r21.dismissSwipeHint = r50;
            r26 = Reflect.apply(r26, r4, [r21]);
            r21 = r26.progress;
            r31[90] = r21;
            r21 = r26.rightProgress;
            r31[91] = r21;
            r21 = r26.drawerGesture;
            r31[92] = r21;
            r21 = r26.openDrawer;
            r31[93] = r21;
            r64 = r26.closeDrawer;
            r31[94] = r64;
            r54 = r26.closeRightDrawer;
            r31[95] = r54;
            r72 = r2.useEffect;
            r71 = [];
            r71[0] = r64;
            r63 = make27539(r31);
            r63 = Reflect.apply(r72, r4, [r63, r71]);
            r72 = r2.useEffect;
            r71 = [];
            r63 = make27540(r31);
            r63 = Reflect.apply(r72, r4, [r63, r71]);
            r72 = r2.useMemo;
            r71 = [];
            r71[0] = r21;
            r63 = make27541(r31);
            r63 = Reflect.apply(r72, r4, [r63, r71]);
            r31[96] = r63;
            r71 = r2.useCallback;
            r63 = [];
            r63[0] = r61;
            r61 = make27542(r31);
            r63 = Reflect.apply(r71, r4, [r61, r63]);
            r72 = r2.useCallback;
            r61 = make27543(r31);
            r71 = Reflect.apply(r61, r4, []);
            r61 = [];
            r61[0] = r59;
            r61[1] = r58;
            r61[2] = r57;
            r61 = Reflect.apply(r72, r4, [r71, r61]);
            r31[97] = r61;
            r72 = r2.useCallback;
            r61 = make27544(r31);
            r71 = Reflect.apply(r61, r4, []);
            r61 = [];
            r61[0] = r59;
            r61[1] = r58;
            r61[2] = r57;
            r61 = Reflect.apply(r72, r4, [r71, r61]);
            r31[98] = r61;
            r52.current = r35;
            r61 = r2.useCallback;
            r35 = r8 == r24;
            r71 = void 0;
            if (r35) { block = 5435; continue; }
            r71 = r8.deviceId;
          case 5435:
            r35 = "web";
            r35 = r51 === r35;
            r52 = make27545(r31);
            r51 = [];
            r51[0] = r71;
            r51[1] = r59;
            r51[2] = r70;
            r51[3] = r69;
            r51[4] = r68;
            r51[5] = r66;
            r61 = Reflect.apply(r61, r4, [r52, r51]);
            r51 = r14[64];
            r51 = Reflect.apply(r15, r4, [r51]);
            r51 = r51.useCloseDrawerOnSession;
            r66 = Reflect.apply(r51, r4, []);
            r51 = r14[65];
            r51 = Reflect.apply(r15, r4, [r51]);
            r52 = r51.useDrawerCallbacks;
            r51 = {archivedView: null, closeDrawerOnSession: null, apiFor: null, api: null, closeDrawer: null, openChatFromList: null, openNewSession: null, onCloseChat: null, createWebSession: null, activeChat: null, activeChatSummary: null, currentDeviceId: null, deviceGroups: null, drawerGroups: null, workspaces: null, actions: null, batchActions: null, loadMoreArchived: null};
            r51.archivedView = r67;
            r51.closeDrawerOnSession = r66;
            r51.apiFor = r65;
            r51.api = r0;
            r51.closeDrawer = r64;
            r51.openChatFromList = r63;
            r51.openNewSession = r62;
            r51.onCloseChat = r60;
            r60 = void 0;
            if (!r35) { block = 5566; continue; }
            r60 = r61;
          case 5566:
            r51.createWebSession = r60;
            r51.activeChat = r8;
            r51.activeChatSummary = r3;
            if (r59) { block = 5583; continue; }
            r59 = void 0;
          case 5583:
            r51.currentDeviceId = r59;
            r51.deviceGroups = r58;
            r51.drawerGroups = r57;
            r51.workspaces = r56;
            r51.actions = r6;
            r51.batchActions = r55;
            r51.loadMoreArchived = r53;
            r51 = Reflect.apply(r52, r4, [r51]);
            r31[101] = r51;
            r51 = r8 == r24;
            r53 = void 0;
            if (r51) { block = 5634; continue; }
            r53 = r8.sessionId;
          case 5634:
            r31[102] = r53;
            r51 = r8 == r24;
            r52 = void 0;
            if (r51) { block = 5652; continue; }
            r52 = r8.deviceId;
          case 5652:
            r31[103] = r52;
            r55 = r3 == r24;
            r51 = void 0;
            if (r55) { block = 5671; continue; }
            r51 = r3.cwd;
          case 5671:
            if (!(r51 == r24)) { block = 5708; continue; }
            r55 = r8 == r24;
            r3 = void 0;
            if (r55) { block = 5705; continue; }
            r55 = r8.newSession;
            r56 = r55 == r24;
            r3 = void 0;
            if (r56) { block = 5705; continue; }
            r3 = r55.cwd;
          case 5705:
            r51 = r3;
          case 5708:
            r31[104] = r51;
            r3 = r2.useMemo;
            r2 = [];
            r2[0] = r54;
            r2[1] = r53;
            r2[2] = r52;
            r2[3] = r51;
            r2[4] = r44;
            r2[5] = r16;
            r2[6] = r0;
            r0 = make27546(r31);
            r0 = Reflect.apply(r3, r4, [r0, r2]);
            r31[105] = r0;
            r0 = make27547(r31);
            r31[106] = r0;
            r16 = r23[15];
            r3 = r16.jsxs;
            r0 = r14[70];
            r0 = Reflect.apply(r15, r4, [r0]);
            r2 = r0.HomeDrawerShell;
            r0 = {showMenu: null, overlaySwipeDisabled: null, panelWidth: null, drawer: null, leftPanel: null, rightPanel: null, onCardLayout: null, onStackLayout: null, overlay: null, after: null, children: null};
            r0.showMenu = r41;
            r0.overlaySwipeDisabled = r40;
            r0.panelWidth = r29;
            r0.drawer = r26;
            r26 = make27548(r31);
            r0.leftPanel = r26;
            r26 = make27549(r31);
            r0.rightPanel = r26;
            r26 = make27550(r4);
            r0.onCardLayout = r26;
            r26 = make27551(r4);
            r0.onStackLayout = r26;
            r0.overlay = r10;
            r26 = r16.jsxs;
            r10 = r16.Fragment;
            r29 = null;
            r27 = [];
            r27[0] = r29;
            r41 = r16.jsx;
            r29 = r14[75];
            r29 = Reflect.apply(r15, r4, [r29]);
            r40 = r29.NewSessionModal;
            r29 = {visible: null, creating: null, cwds: null, devices: null, selectedDeviceId: null, onDeviceSelect: null, onSelect: null, onCancel: null};
            r29.visible = r49;
            r29.creating = r47;
            r29.cwds = r45;
            r29.devices = r44;
            r29.selectedDeviceId = r43;
            r29.onDeviceSelect = r42;
            r42 = make27552(r31);
            r29.onSelect = r42;
            r42 = make27553(r31);
            r29.onCancel = r42;
            r29 = Reflect.apply(r41, r4, [r40, r29]);
            r27[1] = r29;
            r41 = r16.jsx;
            r29 = r23[11];
            r40 = r29.default;
            r29 = {visible: null, workspace: null, value: null, onChangeText: null, onCancel: null, busy: null, onSave: null};
            r42 = r6.renameOpen;
            r29.visible = r42;
            r43 = H.globalValue("Boolean");
            r42 = r6.renameWorkspaceTarget;
            r42 = Reflect.apply(r43, r4, [r42]);
            r29.workspace = r42;
            r42 = r6.renameText;
            r29.value = r42;
            r42 = r6.setRenameText;
            r29.onChangeText = r42;
            r42 = make27554(r31);
            r29.onCancel = r42;
            r42 = r6.busy;
            r29.busy = r42;
            r42 = r6.renameWorkspaceTarget;
            if (r42) { block = 6071; continue; }
            r42 = r6.doRename;
            block = 6077; continue;
          case 6071:
            r42 = r6.doWorkspaceRename;
          case 6077:
            r6 = {children: null};
            r29.onSave = r42;
            r29 = Reflect.apply(r41, r4, [r40, r29]);
            r27[2] = r29;
            r6.children = r27;
            r6 = Reflect.apply(r26, r4, [r10, r6]);
            r0.after = r6;
            r6 = null;
            if (!r5) { block = 6703; continue; }
            r26 = r16.jsxs;
            r5 = r11.default;
            r10 = r5.View;
            r5 = r14[68];
            r5 = Reflect.apply(r15, r4, [r5]);
            r5 = r5.styles;
            r27 = r5.flex;
            r5 = [];
            r5[0] = r27;
            r47 = "transparent";
            r29 = r47;
            if (r48) { block = 6177; continue; }
            r29 = r9.background;
          case 6177:
            r9 = {style: null, pointerEvents: null, children: null};
            r27 = {backgroundColor: null};
            r27.backgroundColor = r29;
            r5[1] = r27;
            r9.style = r5;
            r5 = "auto";
            if (!r8) { block = 6216; continue; }
            r5 = "none";
          case 6216:
            r9.pointerEvents = r5;
            r29 = r16.jsx;
            r5 = r14[76];
            r5 = Reflect.apply(r15, r4, [r5]);
            r27 = r5.ChatBackground;
            r5 = {};
            r27 = Reflect.apply(r29, r4, [r27, r5]);
            r5 = [];
            r5[0] = r27;
            r40 = r16.jsx;
            r45 = r23[4];
            r29 = r45.Pressable;
            r27 = {style: null, onPress: null, accessibilityElementsHidden: true, importantForAccessibility: "no"};
            r41 = r45.StyleSheet;
            r41 = r41.absoluteFill;
            r27.style = r41;
            r41 = make27555(r23);
            r27.onPress = r41;
            r27 = Reflect.apply(r40, r4, [r29, r27]);
            r5[1] = r27;
            r40 = r16.jsx;
            r29 = r45.View;
            r27 = {style: null, pointerEvents: "box-none", children: null};
            r41 = r14[68];
            r41 = Reflect.apply(r15, r4, [r41]);
            r41 = r41.styles;
            r41 = r41.heroHeader;
            r27.style = r41;
            r43 = r16.jsx;
            r41 = r23[6];
            r42 = r41.default;
            r41 = {title: "", left: null, background: null, right: null};
            r50 = r16.jsx;
            r44 = r23[10];
            r49 = r44.default;
            r44 = {onPress: null};
            r44.onPress = r21;
            r44 = Reflect.apply(r50, r4, [r49, r44]);
            r41.left = r44;
            r44 = void 0;
            if (!r48) { block = 6420; continue; }
            r44 = r47;
          case 6420:
            r41.background = r44;
            r44 = void 0;
            if (!r46) { block = 6522; continue; }
            r47 = r16.jsx;
            r46 = r45.View;
            r45 = {style: null, children: null};
            r48 = r14[68];
            r48 = Reflect.apply(r15, r4, [r48]);
            r48 = r48.styles;
            r48 = r48.headerRight;
            r45.style = r48;
            r50 = r16.jsx;
            r48 = r23[13];
            r49 = r48.default;
            r48 = {value: null, onChange: null, visible: true};
            r48.value = r28;
            r51 = make27556(r23);
            r48.onChange = r51;
            r48 = Reflect.apply(r50, r4, [r49, r48]);
            r45.children = r48;
            r44 = Reflect.apply(r47, r4, [r46, r45]);
          case 6522:
            r41.right = r44;
            if (r31[13] && !r8 && r28 !== "chat") {
              r41.title = "Pilot";
              r41.right = H.pilot.codeexHomeSearch(homeSearch, r44);
            }
            r41 = Reflect.apply(r43, r4, [r42, r41]);
            r27.children = r41;
            r27 = Reflect.apply(r40, r4, [r29, r27]);
            r5[2] = r27;
            r27 = "chat";
            if (r28 === r27) { block = 6619; continue; }
            r29 = r16.jsx;
            r27 = r23[12];
            r28 = r27.default;
            r40 = !r8;
            if (r8) { block = 6577; continue; }
            r40 = !r7;
          case 6577:
            r27 = {active: null, error: null, onRetry: null, composer: null, heroMetrics: null, topBarHeight: null};
            r27.active = r40;
            r27.error = r39;
            r27.onRetry = r33;
            r27.composer = r30;
            r27.heroMetrics = r38;
            r27.topBarHeight = r37;
            if (r31[13] && r40) {
              r27.board = {
                project: H.pilot.codeexSessionRows, groups: r31[61], devices: r31[62], deviceId: r31[8],
                actions: r31[101], markRead: markHomeRead, search: homeSearch,
                refreshing: r31[43], refresh: r31[42]
              };
            }
            r27 = Reflect.apply(r29, r4, [r28, r27]);
            block = 6682; continue;
          case 6619:
            r28 = null;
            if (r17) { block = 6679; continue; }
            r33 = r16.jsx;
            r29 = r23[14];
            r30 = r29.default;
            r39 = !r8;
            if (r8) { block = 6647; continue; }
            r39 = !r17;
          case 6647:
            r29 = {active: null, heroMetrics: null, topBarHeight: null, onOpenSettings: null};
            r29.active = r39;
            r29.heroMetrics = r38;
            r29.topBarHeight = r37;
            r29.onOpenSettings = r18;
            r28 = Reflect.apply(r33, r4, [r30, r29]);
          case 6679:
            r27 = r28;
          case 6682:
            r5[3] = r27;
            r9.children = r5;
            r5 = "welcome";
            r6 = Reflect.apply(r26, r4, [r10, r9, r5]);
          case 6703:
            r5 = [];
            r5[0] = r6;
            r6 = null;
            if (!r8) { block = 6983; continue; }
            r10 = r16.jsx;
            r8 = r14[77];
            r8 = Reflect.apply(r15, r4, [r8]);
            r9 = r8.SuppressExiting;
            r8 = {when: null, children: null};
            r8.when = r25;
            r28 = r16.jsx;
            r25 = r11.default;
            r27 = r25.View;
            r26 = {style: null, pointerEvents: "auto", entering: null, children: null};
            r25 = r14[68];
            r25 = Reflect.apply(r15, r4, [r25]);
            r25 = r25.styles;
            r25 = r25.middleLayer;
            r26.style = r25;
            r25 = void 0;
            if (!r12) { block = 6822; continue; }
            r33 = r11.FadeIn;
            r30 = r33.duration;
            r29 = 140;
            r25 = Reflect.apply(r30, r33, [r29]);
          case 6822:
            r26.entering = r25;
            r30 = r16.jsxs;
            r25 = r11.default;
            r29 = r25.View;
            r25 = {style: null, children: null};
            r33 = r14[68];
            r33 = Reflect.apply(r15, r4, [r33]);
            r33 = r33.styles;
            r33 = r33.flex;
            r25.style = r33;
            r33 = r34.map;
            r31 = make27557(r31);
            r33 = Reflect.apply(r33, r34, [r31]);
            r31 = [];
            r31[0] = r33;
            r34 = r16.jsx;
            r33 = r23[9];
            r33 = r33.default;
            r37 = r32;
            if (!(r37 == r24)) { block = 6916; continue; }
            r37 = null;
          case 6916:
            r32 = {api: null, sessionId: null, visible: null};
            r32.api = r37;
            r32.sessionId = r36;
            r32.visible = r35;
            r32 = Reflect.apply(r34, r4, [r33, r32]);
            r31[1] = r32;
            r25.children = r31;
            r25 = Reflect.apply(r30, r4, [r29, r25]);
            r26.children = r25;
            r25 = "chat";
            r25 = Reflect.apply(r28, r4, [r27, r26, r25]);
            r8.children = r25;
            r6 = Reflect.apply(r10, r4, [r9, r8]);
          case 6983:
            r5[1] = r6;
            r6 = null;
            if (!r7) { block = 7267; continue; }
            r9 = r16.jsx;
            r7 = r11.default;
            r8 = r7.View;
            r7 = {style: null, entering: null, children: null};
            r10 = r14[68];
            r10 = Reflect.apply(r15, r4, [r10]);
            r10 = r10.styles;
            r10 = r10.middleLayer;
            r7.style = r10;
            r10 = void 0;
            if (!r12) { block = 7068; continue; }
            r25 = r11.FadeIn;
            r12 = r25.duration;
            r11 = 140;
            r10 = Reflect.apply(r12, r25, [r11]);
          case 7068:
            r7.entering = r10;
            r12 = r16.jsx;
            r10 = r14[69];
            r10 = Reflect.apply(r15, r4, [r10]);
            r11 = r10.RegionBoundary;
            r10 = {resetKey: null, onLeave: null, children: null};
            r27 = r17.identityId;
            r26 = r17.chatId;
            r25 = H.globalValue("HermesInternal");
            r25 = r25.concat;
            r25 = Reflect.apply(r25, r19, [r27, r20, r26]);
            r10.resetKey = r25;
            r10.onLeave = r22;
            r16 = r16.jsx;
            r14 = r14[78];
            r14 = Reflect.apply(r15, r4, [r14]);
            r15 = r14.LocalAgentChatRoute;
            r14 = {identityId: null, chatId: null, onBack: null, onOpenDrawer: null, onOpenSettings: null};
            r25 = r17.identityId;
            r14.identityId = r25;
            r25 = r17.chatId;
            r14.chatId = r25;
            if (!(r22 == r24)) { block = 7198; continue; }
            r22 = r23[20];
          case 7198:
            r14.onBack = r22;
            r14.onOpenDrawer = r21;
            r14.onOpenSettings = r18;
            r18 = r17.identityId;
            r17 = r17.chatId;
            r13 = H.globalValue("HermesInternal");
            r13 = r13.concat;
            r13 = Reflect.apply(r13, r19, [r18, r20, r17]);
            r13 = Reflect.apply(r16, r4, [r15, r14, r13]);
            r10.children = r13;
            r10 = Reflect.apply(r12, r4, [r11, r10]);
            r7.children = r10;
            r6 = Reflect.apply(r9, r4, [r8, r7]);
          case 7267:
            r5[2] = r6;
            r0.children = r5;
            r0 = Reflect.apply(r3, r4, [r2, r0]);
            return r0;
            r0 = caught;
            H.close(r1, true);
            throw r0;
        }
      }
    }, env);
  }

  // F17184 · noop
  function make17184(env) {
    return H.capture(function noop() {
      return void 0;
    }, env);
  }

  // F17185 · noopSessionOpen
  function make17185(env) {
    return H.capture(function noopSessionOpen() {
      return void 0;
    }, env);
  }

  // F27491 · openNewSession
  function make27491(env) {
    return H.capture(function openNewSession(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg5;
            r7 = r5;
            if (r7) { block = 50; continue; }
            r4 = env.p;
            r6 = r4[0];
            r4 = r4[1];
            r4 = r4[48];
            r1 = void 0;
            r4 = Reflect.apply(r6, r1, [r4]);
            r4 = r4.takePendingNewSessionDraft;
            r4 = Reflect.apply(r4, r1, []);
            r7 = r5;
            if (!r4) { block = 50; continue; }
            r7 = r4;
          case 50:
            r8 = arg3;
            r15 = r8;
            if (r15) { block = 63; continue; }
            r15 = "";
          case 63:
            r11 = arg2;
            r14 = r11;
            if (r14) { block = 76; continue; }
            r14 = "";
          case 76:
            r12 = arg1;
            r13 = r12;
            if (r12) { block = 89; continue; }
            r13 = "";
          case 89:
            r5 = env;
            r4 = globalThis;
            r6 = H.globalValue("HermesInternal");
            r10 = r6.concat;
            r9 = "|";
            r21 = "";
            r20 = r15;
            r19 = r9;
            r18 = r14;
            r17 = r9;
            r16 = r13;
            r10 = Reflect.apply(r10, r21, [r20, r19, r18, r17, r16]);
            r9 = H.globalValue("Date");
            r6 = r9.now;
            r9 = Reflect.apply(r6, r9, []);
            r13 = r5[67];
            r6 = r13.current;
            r14 = r5[45];
            r2 = false;
            r1 = void 0;
            r14 = Reflect.apply(r14, r1, [r2]);
            r14 = r5[7];
            r3 = null;
            if (r14 == r3) { block = 186; continue; }
            r14 = Reflect.apply(r14, r1, [r2]);
          case 186:
            if (!r6) { block = 220; continue; }
            r14 = r6.key;
            if (!(r14 === r10)) { block = 220; continue; }
            r6 = r6.at;
            r6 = r9 - r6;
            r0 = 500;
            if (r6 < r0) { block = 432; continue; }
          case 220:
            r6 = {key: null, at: null};
            r6.key = r10;
            r6.at = r9;
            r13.current = r6;
            r4 = H.globalValue("HermesInternal");
            r6 = r4.concat;
            r4 = "pending-";
            r4 = Reflect.apply(r6, r4, [r9]);
            r9 = r5[19];
            r6 = r9.seed;
            r6 = Reflect.apply(r6, r9, [r4, r10]);
            if (!r7) { block = 324; continue; }
            r6 = env.p;
            r9 = r6[0];
            r6 = r6[1];
            r6 = r6[48];
            r6 = Reflect.apply(r9, r1, [r6]);
            r6 = r6.seedNewChatDraft;
            r6 = Reflect.apply(r6, r1, [r4, r7]);
            r6 = r5[57];
            r6 = Reflect.apply(r6, r1, [r4, r7, r8]);
          case 324:
            r7 = r5[1];
            r6 = r5[18];
            r5 = "sessions.newSession";
            r6 = Reflect.apply(r6, r1, [r5]);
            r5 = {pending: true, chatKey: null, newSession: null};
            r5.chatKey = r4;
            if (r12) { block = 356; continue; }
            r12 = void 0;
          case 356:
            r10 = arg4;
            r9 = {cwd: null, workspaceId: null, deviceId: null};
            r9.cwd = r12;
            r9.workspaceId = r11;
            r9.deviceId = r8;
            if (r10) { block = 388; continue; }
            r10 = {};
            block = 398; continue;
          case 388:
            r10 = {isolate: true};
          case 398:
            r20 = r9;
            r19 = r10;
            r10 = H.spread(r20, r19);
            r5.newSession = r9;
            r21 = void 0;
            r20 = r4;
            r19 = r6;
            r18 = r8;
            r17 = r5;
            r5 = Reflect.apply(r7, r21, [r20, r19, r18, r17]);
            return r4;
          case 432:
            return r1;
        }
      }
    }, env);
  }

  // F27492 · createPendingSession
  function make27492(env) {
    return H.capture(function createPendingSession() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[100];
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

  // F27493 · _createPendingSession
  function make27493(env) {
    return H.capture(function _createPendingSession() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = env.p;
      r2 = r2[2];
      r5 = r2.default;
      r2 = make34333(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[100] = r2;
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

  // F27494
  function make27494(env) {
    return H.capture(function fn27494() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[9];
      if (!(r2)) {
        r1 = r1[10];
        if (r1) {
          r1 = env.p;
          r3 = r1[0];
          r2 = r1[1];
          r2 = r2[27];
          r0 = void 0;
          r2 = Reflect.apply(r3, r0, [r2]);
          r2 = r2.getHomeMode;
          r3 = Reflect.apply(r2, r0, []);
          r2 = "chat";
          if (!(r3 === r2)) {
            r3 = r1[0];
            r1 = r1[1];
            r1 = r1[27];
            r1 = Reflect.apply(r3, r0, [r1]);
            r1 = r1.setHomeMode;
            r1 = Reflect.apply(r1, r0, [r2]);
          }
        }
        r0 = void 0;
        return r0;
      }
      r1 = env.p;
      r3 = r1[0];
      r2 = r1[1];
      r2 = r2[27];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r2 = r2.getHomeMode;
      r3 = Reflect.apply(r2, r0, []);
      r2 = "work";
      if (!(r3 === r2)) {
        r3 = r1[0];
        r1 = r1[1];
        r1 = r1[27];
        r1 = Reflect.apply(r3, r0, [r1]);
        r1 = r1.setHomeMode;
        r1 = Reflect.apply(r1, r0, [r2]);
      }
      return r0;
    }, env);
  }

  // F27495
  function make27495(env) {
    return H.capture(function fn27495() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[29];
      const value4 = value(value3);
      return value4.EMPTY_LINEAGE;
    }, env);
  }

  // F27496
  function make27496(env) {
    return H.capture(function fn27496(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r5 = arg1;
      if (!(r5)) {
        r1 = r2[0];
      } else {
        r4 = r2[14];
        r0 = null;
        r0 = r4 == r0;
        r2 = void 0;
        if (!(r0)) {
          r3 = r4.get;
          r2 = Reflect.apply(r3, r4, [r5]);
        }
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F27497
  function make27497(env) {
    return H.capture(function fn27497(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[26];
      r0 = void 0;
      r1 = arg1;
      r1 = Reflect.apply(r3, r0, [r1]);
      if (!(r1)) {
        r3 = globalThis;
        r4 = H.globalValue("Error");
        r3 = r2[18];
        r2 = "sessions.deviceMissing";
        r5 = Reflect.apply(r3, r0, [r2]);
        r3 = void 0;
        r6 = r3;
        r2 = Reflect.construct(r4, [r5]);
        r2 = H.isObject(r2) ? r2 : r3;
        throw r2;
      }
      return r1;
    }, env);
  }

  // F27498
  function make27498(env) {
    return H.capture(function fn27498() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[12];
      if (!(r3)) {
        r3 = [];
      }
      r2 = r3.map;
      r0 = void 0;
      r1 = make34334(r0);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F27499
  function make27499(env) {
    return H.capture(function fn27499() {
      var r0, r1, r2, r3;
      r2 = env;
      r1 = {api: null, currentDeviceId: null, deviceApis: null, enabledDeviceIds: null};
      r3 = r2[0];
      r1.api = r3;
      r3 = r2[8];
      if (!(r3)) {
        r3 = void 0;
      }
      r1.currentDeviceId = r3;
      r3 = r2[14];
      r1.deviceApis = r3;
      r2 = r2[28];
      r1.enabledDeviceIds = r2;
      return r1;
    }, env);
  }

  // F27500
  function make27500(env) {
    return H.capture(function fn27500(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[32];
      const value4 = value(value3);
      const get_refreshSidebar = value4.refreshSidebar;
      const value5 = env[29];
      return get_refreshSidebar(value5, "target", arg1);
    }, env);
  }

  // F27501
  function make27501(env) {
    return H.capture(function fn27501() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[32];
      const value4 = value(value3);
      const get_sidebarArchivedApis = value4.sidebarArchivedApis;
      const value5 = env[29];
      return get_sidebarArchivedApis(value5);
    }, env);
  }

  // F27502
  function make27502(env) {
    return H.capture(function fn27502(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[34];
      const value4 = value(value3);
      const get_reportError = value4.reportError;
      const global_Error = H.globalValue("Error");
      const value5 = env[18];
      const value6 = {message: null};
      const value7 = value2[35];
      const value8 = value(value7);
      const get_errMsg = value8.errMsg;
      const value9 = get_errMsg(arg1, value5);
      value6.message = value9;
      const value10 = value5("sessions.archived.readError", value6);
      const value11 = Reflect.construct(global_Error, [value10]);
      const value12 = H.isObject(value11) ? value11 : void 0;
      get_reportError(value12);
      return void 0;
    }, env);
  }

  // F27503
  function make27503(env) {
    return H.capture(function fn27503() {
      const value = env[32];
      const get_filter = value.filter;
      const value2 = make34335(env);
      return Reflect.apply(get_filter, value, [value2]);
    }, env);
  }

  // F27504
  function make27504(env) {
    return H.capture(function fn27504() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = env;
      r3 = r2[31];
      r3 = r3;
      r3 = r3;
      r3 = r2[41];
      r1 = true;
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, [r1]);
      r3 = env.p;
      r4 = r3[0];
      r3 = r3[1];
      r3 = r3[32];
      r3 = Reflect.apply(r4, r0, [r3]);
      r6 = r3.refreshSidebar;
      r11 = r2[29];
      r8 = "user";
      r10 = "enabled";
      r12 = void 0;
      r9 = void 0;
      r6 = Reflect.apply(r6, r12, [r11, r10, r9, r8]);
      r3 = globalThis;
      r5 = H.globalValue("Promise");
      r4 = r5.all;
      r3 = r2[22];
      r7 = Reflect.apply(r3, r0, []);
      r3 = [];
      r3[0] = r7;
      r3[1] = r6;
      r5 = Reflect.apply(r4, r5, [r3]);
      r4 = r5.then;
      r3 = make34336(r0);
      r5 = Reflect.apply(r4, r5, [r3]);
      r4 = r5.finally;
      r3 = make34337(r2);
      r3 = Reflect.apply(r4, r5, [r3]);
      return r3;
      r2 = r2[37];
      r0 = void 0;
      r2 = Reflect.apply(r2, r0, []);
      return r2;
    }, env);
  }

  // F27505
  function make27505(env) {
    return H.capture(function fn27505(arg1, arg2) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[35];
      const value4 = value(value3);
      const get_failureText = value4.failureText;
      const value5 = env[18];
      const value6 = get_failureText(arg2, value5);
      const value7 = value2[34];
      const value8 = value(value7);
      const get_reportError = value8.reportError;
      const global_Error = H.globalValue("Error");
      const value9 = {action: null, message: null};
      value9.action = arg1;
      value9.message = value6;
      const value10 = value5("drawer.action.failed", value9);
      const value11 = Reflect.construct(global_Error, [value10]);
      const value12 = H.isObject(value11) ? value11 : void 0;
      get_reportError(value12);
      return void 0;
    }, env);
  }

  // F27506 · onOpenSession
  function make27506(env) {
    return H.capture(function onOpenSession(arg1, arg2, arg3) {
      const value = env[1];
      return value(arg1, arg2, arg3);
    }, env);
  }

  // F27507 · softError
  function make27507(env) {
    return H.capture(function softError(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[34];
      const value4 = value(value3);
      const get_reportError = value4.reportError;
      const global_Error = H.globalValue("Error");
      const value5 = Reflect.construct(global_Error, [arg1]);
      const value6 = H.isObject(value5) ? value5 : void 0;
      return get_reportError(value6);
    }, env);
  }

  // F27508 · hideArchivedForDevices
  function make27508(env) {
    return H.capture(function hideArchivedForDevices(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r3 = env.p;
      r4 = H.scope(r3);
      r5 = globalThis;
      r7 = H.globalValue("Set");
      r6 = void 0;
      r8 = arg1;
      r9 = r6;
      r5 = Reflect.construct(r7, [r8]);
      r5 = H.isObject(r5) ? r5 : r6;
      r4[0] = r5;
      r6 = r2[40];
      r5 = r6.filter;
      r4 = make34338(r4);
      r5 = Reflect.apply(r5, r6, [r4]);
      r4 = r5.map;
      r3 = make34339(r3);
      r3 = Reflect.apply(r4, r5, [r3]);
      r4 = r3.length;
      r0 = 0;
      if (!(!(r4 > r0))) {
        r2 = r2[39];
        r1 = void 0;
        r2 = Reflect.apply(r2, r1, [r3]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F27509 · softBatchError
  function make27509(env) {
    return H.capture(function softBatchError(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[34];
      const value4 = value(value3);
      const get_reportError = value4.reportError;
      const global_Error = H.globalValue("Error");
      const value5 = Reflect.construct(global_Error, [arg1]);
      const value6 = H.isObject(value5) ? value5 : void 0;
      return get_reportError(value6);
    }, env);
  }

  // F27510 · onAfterClear
  function make27510(env) {
    return H.capture(function onAfterClear() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[32];
      const value4 = value(value3);
      const get_refreshSidebar = value4.refreshSidebar;
      const value5 = env[29];
      return get_refreshSidebar(value5, "enabled");
    }, env);
  }

  // F27511
  function make27511(env) {
    return H.capture(function fn27511() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[52];
      r4 = r3.current;
      r0 = void 0;
      if (!(r4)) {
        r1 = true;
        r3.current = r1;
        r2 = r2[51];
        r1 = false;
        r2 = Reflect.apply(r2, r0, [r1]);
        r2 = env.p;
        r3 = r2[0];
        r2 = r2[1];
        r2 = r2[41];
        r2 = Reflect.apply(r3, r0, [r2]);
        r2 = r2.markSwipeHintSeen;
        r2 = Reflect.apply(r2, r0, []);
        return r0;
      }
      return r0;
    }, env);
  }

  // F27512
  function make27512(env) {
    return H.capture(function fn27512() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F27513
  function make27513(env) {
    return H.capture(function fn27513() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r4 = r2[54];
      r5 = r4.current;
      r3 = r2[8];
      if (!(r5 === r3)) {
        r4.current = r3;
        r6 = r2[44];
        r4 = r6.closeRename;
        r4 = Reflect.apply(r4, r6, []);
        r5 = r6.setRenameText;
        r4 = "";
        r4 = Reflect.apply(r5, r6, [r4]);
        r4 = r2[45];
        r1 = false;
        r0 = void 0;
        r4 = Reflect.apply(r4, r0, [r1]);
        r2 = r2[49];
        if (!(r3)) {
          r3 = void 0;
        }
        r2 = Reflect.apply(r2, r0, [r3]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F27514
  function make27514(env) {
    return H.capture(function fn27514(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg2;
      if (!(r4)) {
        r0 = env;
        r0 = r0[0];
        r0 = r0.session;
        r4 = r0.instanceId;
      }
      r3 = arg1;
      r0 = globalThis;
      r0 = H.globalValue("HermesInternal");
      r2 = r0.concat;
      r1 = ":";
      r0 = "";
      r0 = Reflect.apply(r2, r0, [r4, r1, r3]);
      return r0;
    }, env);
  }

  // F27515
  function make27515(env) {
    return H.capture(function fn27515(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r6 = arg1;
            r5 = arg2;
            r4 = r2[56];
            r1 = void 0;
            r3 = arg3;
            r4 = Reflect.apply(r4, r1, [r6, r3]);
            r3 = r5.text;
            if (r3) { block = 70; continue; }
            r3 = r5.attachments;
            r3 = r3.length;
            r0 = 0;
            if (!(r3 === r0)) { block = 70; continue; }
            r3 = r2[55];
            r7 = r3.current;
            r3 = r7.delete;
            r3 = Reflect.apply(r3, r7, [r4]);
            block = 90; continue;
          case 70:
            r3 = r2[55];
            r7 = r3.current;
            r3 = r7.set;
            r3 = Reflect.apply(r3, r7, [r4, r5]);
          case 90:
            r3 = env.p;
            r7 = r3[0];
            r3 = r3[1];
            r3 = r3[42];
            r3 = Reflect.apply(r7, r1, [r3]);
            r7 = r3.saveDraftText;
            r3 = r5.text;
            r3 = Reflect.apply(r7, r1, [r4, r3]);
            r3 = r2[19];
            r2 = r3.remember;
            r2 = Reflect.apply(r2, r3, [r6, r4, r5]);
            return r1;
        }
      }
    }, env);
  }

  // F27516
  function make27516(env) {
    return H.capture(function fn27516() {
      const scope = H.scope(env);
      scope[0] = true;
      const fn_apply = make34342(scope);
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[42];
      const value4 = value(value3);
      const get_ensureDraftsLoaded = value4.ensureDraftsLoaded;
      const value5 = get_ensureDraftsLoaded();
      const get_then = value5.then;
      Reflect.apply(get_then, value5, [fn_apply]);
      const value6 = value2[42];
      const value7 = value(value6);
      const get_subscribeDrafts = value7.subscribeDrafts;
      const value8 = get_subscribeDrafts(fn_apply);
      scope[1] = value8;
      return make34343(scope);
    }, env);
  }

  // F27517
  function make27517(env) {
    return H.capture(function fn27517(arg1, arg2, arg3, arg4) {
      const scope = H.scope(null);
      scope[0] = arg2;
      scope[1] = arg4;
      const value = env[60];
      const value2 = make34344(scope);
      value(value2);
      const value3 = env[3];
      value3(arg1, arg2, arg3);
      return void 0;
    }, env);
  }

  // F27518
  function make27518(env) {
    return H.capture(function fn27518() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r2 = r1[13];
            if (!r2) { block = 17; continue; }
            r4 = r1[24];
            if (r4) { block = 26; continue; }
          case 17:
            r2 = env.p;
            r2 = r2[16];
            return r2;
          case 26:
            r3 = r4.map;
            r2 = make34345(r1);
            r8 = Reflect.apply(r3, r4, [r2]);
            r2 = env.p;
            r3 = r2[0];
            r2 = r2[1];
            r2 = r2[37];
            r0 = void 0;
            r2 = Reflect.apply(r3, r0, [r2]);
            r7 = r2.applyDrawerOverrides;
            r6 = r1[8];
            if (r6) { block = 78; continue; }
            r6 = void 0;
          case 78:
            r1 = r1[44];
            r13 = r1.optimisticArchived;
            r12 = r1.optimisticPinned;
            r11 = r1.optimisticTitles;
            r10 = r1.optimisticWorkspaceNames;
            r9 = r1.optimisticRemovedWorkspaces;
            r16 = void 0;
            r15 = r8;
            r14 = r6;
            r1 = Reflect.apply(r7, r16, [r15, r14, r13, r12, r11, r10, r9]);
            return r1;
        }
      }
    }, env);
  }

  // F27519
  function make27519(env) {
    return H.capture(function fn27519() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r3 = env;
      r2 = r3[13];
      r4 = env.p;
      if (!(r2)) {
        r2 = r4[17];
      } else {
        r6 = r4[0];
        r5 = r4[1];
        r5 = r5[37];
        r0 = void 0;
        r5 = Reflect.apply(r6, r0, [r5]);
        r9 = r5.applyDeviceOverrides;
        r8 = r3[12];
        r1 = null;
        if (!(!(r8 == r1))) {
          r8 = r4[17];
        }
        r3 = r3[44];
        r14 = r3.optimisticArchived;
        r13 = r3.optimisticPinned;
        r12 = r3.optimisticTitles;
        r11 = r3.optimisticWorkspaceNames;
        r10 = r3.optimisticRemovedWorkspaces;
        r16 = void 0;
        r15 = r8;
        r2 = Reflect.apply(r9, r16, [r15, r14, r13, r12, r11, r10]);
      }
      return r2;
    }, env);
  }

  // F27520
  function make27520(env) {
    return H.capture(function fn27520() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r4 = void 0;
              r8 = void 0;
              r5 = void 0;
              r1 = globalThis;
              r1 = H.globalValue("Map");
              r2 = void 0;
              r14 = r2;
              r1 = Reflect.construct(r1, []);
              r1 = H.isObject(r1) ? r1 : r2;
              r3 = r0[48];
              r2 = void 0;
              if (!r3) { block = 81; continue; }
              r7 = r0[12];
              r3 = null;
              r6 = r7 == r3;
              r3 = void 0;
              if (r6) { block = 61; continue; }
              r3 = r7.length;
            case 61:
              handler = -1;
              r2 = void 0;
              if (!r3) { block = 81; continue; }
              r6 = r7.find;
              r3 = make34346(r0);
              r2 = Reflect.apply(r6, r7, [r3]);
            case 81:
              handler = -1;
              r3 = null;
              r6 = r2 == r3;
              r3 = void 0;
              if (r6) { block = 98; continue; }
              r3 = r2.groups;
            case 98:
              handler = -1;
              if (r3) { block = 120; continue; }
              r9 = r0[20];
              r7 = r9.map;
              r6 = make34347(r4);
              r3 = Reflect.apply(r7, r9, [r6]);
            case 120:
              handler = -1;
              r6 = r3;
              r7 = H.begin(r6);
              r3 = "";
            case 130:
              handler = -1;
              r9 = r6;
              step = H.next(r7); if (step) { r9 = step.value; } else { r7 = r9 = void 0; };
              r10 = r7;
              if (r10 === r4) { block = 194; continue; }
              handler = 187;
              r10 = r9.cwd;
              if (r10) { block = 156; continue; }
              r10 = r3;
            case 156:
              handler = 187;
              r9 = r10.trim;
              r9 = Reflect.apply(r9, r10, []);
              r8 = r9;
              if (!r9) { block = 185; continue; }
              r10 = r1.set;
              r9 = r8;
              r9 = Reflect.apply(r10, r1, [r9, r9]);
            case 185:
              handler = 187;
              block = 130; continue;
            case 187:
              handler = -1;
              r6 = caught;
              H.close(r7, true);
              throw r6;
            case 194:
              handler = -1;
              if (r2) { block = 271; continue; }
              r6 = r0[25];
              r0 = r6;
              r2 = H.begin(r0);
            case 207:
              handler = -1;
              r6 = r0;
              step = H.next(r2); if (step) { r6 = step.value; } else { r2 = r6 = void 0; };
              r7 = r2;
              if (r7 === r4) { block = 271; continue; }
              handler = 264;
              r7 = r6.cwd;
              if (r7) { block = 233; continue; }
              r7 = r3;
            case 233:
              handler = 264;
              r6 = r7.trim;
              r6 = Reflect.apply(r6, r7, []);
              r5 = r6;
              if (!r6) { block = 262; continue; }
              r7 = r1.set;
              r6 = r5;
              r6 = Reflect.apply(r7, r1, [r6, r6]);
            case 262:
              handler = 264;
              block = 207; continue;
            case 264:
              handler = -1;
              r0 = caught;
              H.close(r2, true);
              throw r0;
            case 271:
              handler = -1;
              r0 = r1.keys;
              r12 = Reflect.apply(r0, r1, []);
              r0 = [];
              r11 = 0;
              r13 = r0;
              r1 = H.append(r13, r12, r11);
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

  // F27521
  function make27521(env) {
    return H.capture(function fn27521() {
      const value = env[9];
      return value === null;
    }, env);
  }

  // F27522
  function make27522(env) {
    return H.capture(function fn27522(arg1) {
      var r0, r1;
      r1 = arg1;
      r0 = r1.chatKey;
      if (!(r0)) {
        r0 = r1.sessionId;
      }
      return r0;
    }, env);
  }

  // F27523
  function make27523(env) {
    return H.capture(function fn27523(arg1) {
      const value = env[70];
      value(arg1);
      return void 0;
    }, env);
  }

  // F27524
  function make27524(env) {
    return H.capture(function fn27524(arg1) {
      const get_deviceId = arg1.deviceId;
      const value = env[9];
      const get_deviceId2 = value.deviceId;
      return get_deviceId === get_deviceId2;
    }, env);
  }

  // F27525
  function make27525(env) {
    return H.capture(function fn27525(arg1) {
      return arg1.sessions;
    }, env);
  }

  // F27526
  function make27526(env) {
    return H.capture(function fn27526(arg1) {
      const get_sessionId = arg1.sessionId;
      const value = env[63];
      return get_sessionId === value;
    }, env);
  }

  // F27527
  function make27527(env) {
    return H.capture(function fn27527(arg1) {
      const get_sessionId = arg1.sessionId;
      const value = env[63];
      return get_sessionId === value;
    }, env);
  }

  // F27528
  function make27528(env) {
    return H.capture(function fn27528(arg1) {
      var r0, r1;
      r1 = arg1;
      r0 = r1.chatKey;
      if (!(r0)) {
        r0 = r1.sessionId;
      }
      return r0;
    }, env);
  }

  // F27529
  function make27529(env) {
    return H.capture(function fn27529(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = arg1;
      r5 = r2.deviceId;
      if (!(r5)) {
        r5 = "default";
      }
      r1 = env;
      r1 = r1[72];
      r0 = void 0;
      r4 = Reflect.apply(r1, r0, [r2]);
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r3 = r1.concat;
      r2 = ":";
      r1 = "";
      r1 = Reflect.apply(r3, r1, [r5, r2, r4]);
      return r1;
    }, env);
  }

  // F27530
  function make27530(env) {
    return H.capture(function fn27530() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = env;
      r4 = r3[9];
      if (!(r4)) {
        r5 = env.p;
        r5 = r5[19];
        return r5;
      }
      r5 = r3[73];
      r1 = void 0;
      r8 = Reflect.apply(r5, r1, [r4]);
      r7 = r3[75];
      r2 = null;
      if (!(!(r7 == r2))) {
        r7 = r3[76];
      }
      r6 = "";
      if (r7) {
        r6 = Reflect.apply(r5, r1, [r7]);
      }
      r5 = H.scope(env);
      r5[0] = r6;
      if (r7) {
        if (r6) {
          if (!(r6 === r8)) {
            r6 = r3[4];
            r8 = r6.some;
            r5 = make34348(r5);
            r5 = Reflect.apply(r8, r6, [r5]);
            if (!(r5)) {
              r5 = [];
              r5[0] = r7;
              r9 = 1;
              r11 = r5;
              r10 = r6;
              r0 = H.append(r11, r10, r9);
              H.own(r5, r0, r4, true);
              return r5;
            }
          }
        }
      }
      r10 = r3[4];
      r3 = [];
      r9 = 0;
      r11 = r3;
      r0 = H.append(r11, r10, r9);
      H.own(r3, r0, r4, true);
      return r3;
    }, env);
  }

  // F27531
  function make27531(env) {
    return H.capture(function fn27531(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r7 = arg1;
      r8 = r7.chatKey;
      if (!(r8)) {
        r8 = r7.sessionId;
      }
      r0 = void 0;
      r2 = void 0;
      if (r8) {
        r3 = env;
        r6 = r3[19];
        r5 = r6.fill;
        r12 = r3[56];
        r4 = r7.deviceId;
        r4 = Reflect.apply(r12, r0, [r8, r4]);
        r9 = r3[55];
        r11 = r9.current;
        r10 = r11.get;
        r3 = r7.deviceId;
        r3 = Reflect.apply(r12, r0, [r8, r3]);
        r3 = Reflect.apply(r10, r11, [r3]);
        r1 = null;
        if (!(!(r3 == r1))) {
          r10 = r9.current;
          r9 = r10.get;
          r11 = r7.sessionId;
          r7 = r7.deviceId;
          r7 = Reflect.apply(r12, r0, [r11, r7]);
          r3 = Reflect.apply(r9, r10, [r7]);
        }
        if (!(!(r3 == r1))) {
          r7 = env.p;
          r9 = r7[0];
          r7 = r7[1];
          r7 = r7[48];
          r7 = Reflect.apply(r9, r0, [r7]);
          r7 = r7.seededNewChatDraft;
          r3 = Reflect.apply(r7, r0, [r8]);
        }
        r2 = Reflect.apply(r5, r6, [r4, r3]);
      }
      return r2;
    }, env);
  }

  // F27532
  function make27532(env) {
    return H.capture(function fn27532(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = env;
      r4 = arg1;
      r3 = arg2;
      r5 = r4.sessionId;
      if (r5) {
        r7 = r2[57];
        r6 = r4.sessionId;
        r5 = r4.deviceId;
        r1 = void 0;
        r5 = Reflect.apply(r7, r1, [r6, r3, r5]);
      }
      r5 = r4.chatKey;
      if (r5) {
        r6 = r2[56];
        r5 = r4.chatKey;
        r4 = r4.deviceId;
        r1 = void 0;
        r4 = Reflect.apply(r6, r1, [r5, r4]);
        r5 = r2[55];
        r6 = r5.current;
        r5 = r6.set;
        r5 = Reflect.apply(r5, r6, [r4, r3]);
        r6 = r3.text;
        r5 = r6.trim;
        r5 = Reflect.apply(r5, r6, []);
        if (!(r5)) {
          r3 = r3.attachments;
          r3 = r3.length;
          r0 = 0;
          if (!(!(r3 === r0))) {
            r3 = r2[19];
            r2 = r3.forget;
            r2 = Reflect.apply(r2, r3, [r4]);
          }
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F27533
  function make27533(env) {
    return H.capture(function fn27533(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r1 = arg1;
      r2 = r1.sessionId;
      if (!(r2)) {
        r0 = void 0;
        return r0;
      }
      r6 = env;
      r4 = arg2;
      r3 = r6[17];
      if (!(r3)) {
        r2 = env.p;
        r5 = r2[0];
        r2 = r2[1];
        r2 = r2[45];
        r0 = void 0;
        r2 = Reflect.apply(r5, r0, [r2]);
        r5 = r2.getSessionStore;
        r7 = r6[26];
        r2 = r1.deviceId;
        r2 = Reflect.apply(r7, r0, [r2]);
        if (!(r2)) {
          r2 = r6[0];
        }
        r6 = Reflect.apply(r5, r0, [r2]);
        r5 = r6.setSessionRunningOptimistic;
        r2 = r1.sessionId;
        r2 = Reflect.apply(r5, r6, [r2, r4]);
      } else {
        r2 = r1.sessionId;
        r1 = r1.deviceId;
        r0 = void 0;
        r1 = Reflect.apply(r3, r0, [r2, r4, r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F27534
  function make27534(env) {
    return H.capture(function fn27534() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make34349(scope));
    }, env);
  }

  // F27535
  function make27535(env) {
    return H.capture(function fn27535(arg1, arg2) {
      const value = env[78];
      const get_current = value.current;
      return Reflect.apply(get_current, value, [arg1, arg2]);
    }, env);
  }

  // F27536
  function make27536(env) {
    return H.capture(function fn27536(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[81];
      r2 = r3.current;
      r0 = null;
      if (!(r2 == r0)) {
        r1 = arg1;
        r1 = Reflect.apply(r2, r3, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F27537
  function make27537(env) {
    return H.capture(function fn27537(arg1) {
      const value = env[82];
      const get_current = value.current;
      Reflect.apply(get_current, value, [arg1]);
      return void 0;
    }, env);
  }

  // F27538
  function make27538(env) {
    return H.capture(function fn27538() {
      const value = {pageHeight: null, composerHeight: null, composerLift: null, headerHeight: null};
      const value2 = env[85];
      value.pageHeight = value2;
      const value3 = env[86];
      value.composerHeight = value3;
      const value4 = env[87];
      value.composerLift = value4;
      const value5 = env[88];
      value.headerHeight = value5;
      return value;
    }, env);
  }

  // F27539
  function make27539(env) {
    return H.capture(function fn27539() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[54];
      const value4 = value(value3);
      const get_subscribeDrawerClose = value4.subscribeDrawerClose;
      const value5 = make34350(env);
      return get_subscribeDrawerClose(value5);
    }, env);
  }

  // F27540
  function make27540(env) {
    return H.capture(function fn27540() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[55];
      const value4 = value(value3);
      const get_subscribeAutoSendRequest = value4.subscribeAutoSendRequest;
      const value5 = make34351(env);
      return get_subscribeAutoSendRequest(value5);
    }, env);
  }

  // F27541
  function make27541(env) {
    return H.capture(function fn27541() {
      const get_p = env.p;
      const value = get_p[15];
      const get_jsx = value.jsx;
      const value2 = get_p[10];
      const get_default = value2.default;
      const value3 = {onPress: null};
      const value4 = env[93];
      value3.onPress = value4;
      return get_jsx(get_default, value3);
    }, env);
  }

  // F27542
  function make27542(env) {
    return H.capture(function fn27542(arg1, arg2, arg3) {
      const value = env[2];
      value(arg1, arg2, arg3);
      return void 0;
    }, env);
  }

  // F27543
  function make27543(env) {
    return H.capture(function fn27543() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make34352(scope);
      const value3 = get_default(value2);
      scope[0] = value3;
      return make34353(scope);
    }, env);
  }

  // F27544
  function make27544(env) {
    return H.capture(function fn27544() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make34354(scope);
      const value3 = get_default(value2);
      scope[0] = value3;
      return make34355(scope);
    }, env);
  }

  // F27545
  function make27545(env) {
    return H.capture(function fn27545() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r2 = r3[9];
      r0 = null;
      r1 = r2 == r0;
      r0 = void 0;
      r4 = void 0;
      if (!(r1)) {
        r4 = r2.deviceId;
      }
      if (!(r4)) {
        r4 = r3[8];
      }
      if (!(r4)) {
        r4 = void 0;
      }
      r2 = H.scope(env);
      r2[0] = r4;
      r3 = r3[27];
      r3 = Reflect.apply(r3, r0, [r4]);
      r2[1] = r3;
      r3 = env.p;
      r3 = r3[2];
      r3 = r3.default;
      r2 = make34356(r2);
      r2 = Reflect.apply(r3, r0, [r2]);
      r2 = Reflect.apply(r2, r0, []);
      return r0;
    }, env);
  }

  // F27546
  function make27546(env) {
    return H.capture(function fn27546() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = env;
      r1 = env.p;
      r2 = r1[15];
      r3 = r2.jsx;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[66];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r2 = r1.RightPanel;
      r1 = {onNavigate: null, activeChat: null, devices: null, deviceApis: null, api: null};
      r5 = r4[95];
      r1.onNavigate = r5;
      r7 = r4[102];
      r5 = null;
      if (r7) {
        r6 = {sessionId: null, deviceId: null, cwd: null};
        r6.sessionId = r7;
        r7 = r4[103];
        r6.deviceId = r7;
        r7 = r4[104];
        r6.cwd = r7;
        r5 = r6;
      }
      r1.activeChat = r5;
      r5 = r4[50];
      r1.devices = r5;
      r5 = r4[14];
      r1.deviceApis = r5;
      r4 = r4[0];
      r1.api = r4;
      r1 = Reflect.apply(r3, r0, [r2, r1]);
      return r1;
    }, env);
  }

  // F27547 · renderChat
  function make27547(env) {
    return H.capture(function renderChat(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r20 = H.scope(env);
              r9 = arg1;
              r20[0] = r9;
              r3 = void 0;
              r19 = void 0;
              r21 = void 0;
              r18 = void 0;
              r17 = void 0;
              r0 = env.p;
              r5 = r0[0];
              r4 = r0[1];
              r1 = r4[67];
              r1 = Reflect.apply(r5, r3, [r1]);
              r1 = r1.isChatPageFrozen;
              r1 = Reflect.apply(r1, r3, []);
              if (r1) { block = 891; continue; }
              r13 = env;
              r1 = r13[72];
              r12 = Reflect.apply(r1, r3, [r9]);
              handler = 728;
              r1 = r13[84];
              r19 = Reflect.apply(r1, r3, [r9]);
              r6 = r13[26];
              r1 = r9.deviceId;
              r1 = Reflect.apply(r6, r3, [r1]);
              r21 = r1;
              if (r1) { block = 101; continue; }
              handler = -1;
              r1 = null;
              return r1;
            case 101:
              handler = 728;
              r1 = r13[80];
              r18 = Reflect.apply(r1, r3, [r9]);
              r1 = r13[77];
              r17 = Reflect.apply(r1, r3, [r9]);
              r1 = r0[15];
              r2 = r1;
              r8 = r1.jsx;
              r1 = r4[69];
              r1 = Reflect.apply(r5, r3, [r1]);
              r7 = r1.RegionBoundary;
              r15 = r9.deviceId;
              if (r15) { block = 158; continue; }
              r15 = "default";
            case 158:
              handler = 728;
              r6 = {resetKey: null, onLeave: null, children: null};
              r1 = globalThis;
              r10 = H.globalValue("HermesInternal");
              r10 = r10.concat;
              r14 = ":";
              r11 = "";
              r10 = Reflect.apply(r10, r11, [r15, r14, r12]);
              r6.resetKey = r10;
              r10 = make34357(r13);
              r6.onLeave = r10;
              r10 = r2;
              r16 = r10.jsx;
              r10 = r0[7];
              r15 = r10.default;
              r10 = {api: null, sessionId: null, initialTitle: null, initialDraft: null, summaryCwd: null, deviceName: null, onDraftChange: null, onRunningChange: null, onPendingSend: null, autoSend: null, onAutoSendDone: null, onForkedSession: null, onOpenSubagent: null, subagentAddress: null, onSessionGone: null, forwardedFiles: null, forwardedKey: null, onClearForwardedFiles: null, onRemoveForwardedFile: null, onRetryForwardedFiles: null, onCancelForwardedFiles: null, onCollectForwardedMentions: null, onPickLocalFile: null, onDropLocalFiles: null, onManageModels: null, onOpenInbox: null, onBackHome: null, onReady: null, onSwitchChannelAuto: null, switchLoadingCovered: null, expectRunning: null, headerLeft: null, headerLeftSidebarOpen: null};
              r10.api = r21;
              r22 = r9.pending;
              r21 = r11;
              if (r22) { block = 256; continue; }
              r21 = r9.sessionId;
            case 256:
              handler = 728;
              r10.sessionId = r21;
              r10.initialTitle = r18;
              r10.initialDraft = r17;
              r17 = r13[71];
              r18 = null;
              r22 = r17 == r18;
              r21 = void 0;
              if (r22) { block = 289; continue; }
              r21 = r17.cwd;
            case 289:
              handler = 728;
              if (r21) { block = 316; continue; }
              r23 = r9.newSession;
              r24 = r23 == r18;
              r22 = void 0;
              if (r24) { block = 313; continue; }
              r22 = r23.cwd;
            case 313:
              handler = 728;
              r21 = r22;
            case 316:
              handler = 728;
              if (r21) { block = 321; continue; }
              r21 = void 0;
            case 321:
              handler = 728;
              r10.summaryCwd = r21;
              r22 = r13[12];
              if (r22) { block = 336; continue; }
              r22 = [];
            case 336:
              handler = 728;
              r21 = r22.find;
              r20 = make34358(r20);
              r21 = Reflect.apply(r21, r22, [r20]);
              r22 = r21 == r18;
              r20 = void 0;
              if (r22) { block = 365; continue; }
              r20 = r21.name;
            case 365:
              handler = 728;
              if (r20) { block = 370; continue; }
              r20 = void 0;
            case 370:
              handler = 728;
              r10.deviceName = r20;
              r20 = r19;
              r21 = r20.onDraftChange;
              r10.onDraftChange = r21;
              r21 = r20.onRunningChange;
              r10.onRunningChange = r21;
              r20 = r20.onPendingSend;
              r10.onPendingSend = r20;
              r21 = r13[64];
              r20 = r21 !== r11;
              if (!r20) { block = 422; continue; }
              r20 = r21 === r12;
            case 422:
              handler = 728;
              r10.autoSend = r20;
              r20 = r19;
              r21 = r20.onAutoSendDone;
              r10.onAutoSendDone = r21;
              r21 = r20.onForkedSession;
              r10.onForkedSession = r21;
              r20 = r20.onOpenSubagent;
              r10.onOpenSubagent = r20;
              r21 = r13[59];
              r20 = r9.sessionId;
              r20 = r21[r20];
              if (!(r20 == r18)) { block = 478; continue; }
              r20 = null;
            case 478:
              handler = 728;
              r10.subagentAddress = r20;
              r20 = r19.onSessionGone;
              r10.onSessionGone = r20;
              r20 = r13[11];
              r10.forwardedFiles = r20;
              r10.forwardedKey = r12;
              r20 = r13[83];
              r21 = r20.onClearForwardedFiles;
              r10.onClearForwardedFiles = r21;
              r21 = r20.onRemoveForwardedFile;
              r10.onRemoveForwardedFile = r21;
              r21 = r20.onRetryForwardedFiles;
              r10.onRetryForwardedFiles = r21;
              r21 = r20.onCancelForwardedFiles;
              r10.onCancelForwardedFiles = r21;
              r21 = r20.onCollectForwardedMentions;
              r10.onCollectForwardedMentions = r21;
              r21 = r20.onPickLocalFile;
              r10.onPickLocalFile = r21;
              r21 = r20.onDropLocalFiles;
              r10.onDropLocalFiles = r21;
              r21 = r20.onManageModels;
              r10.onManageModels = r21;
              r20 = r20.onOpenInbox;
              r10.onOpenInbox = r20;
              r20 = r13[5];
              r10.onBackHome = r20;
              r20 = r19.onReady;
              r10.onReady = r20;
              r19 = r19.onSwitchChannelAuto;
              r10.onSwitchChannelAuto = r19;
              r19 = r13[69];
              r19 = r19.visible;
              r10.switchLoadingCovered = r19;
              r19 = r17 == r18;
              r18 = void 0;
              if (r19) { block = 653; continue; }
              r18 = r17.running;
            case 653:
              handler = 728;
              r17 = true;
              r17 = r18 === r17;
              r10.expectRunning = r17;
              r17 = r13[96];
              r10.headerLeft = r17;
              r17 = r13[93];
              r10.headerLeftSidebarOpen = r17;
              r10 = Reflect.apply(r16, r3, [r15, r10]);
              r6.children = r10;
              r10 = r9.deviceId;
              if (r10) { block = 701; continue; }
              r10 = "default";
            case 701:
              handler = 728;
              r1 = H.globalValue("HermesInternal");
              r1 = r1.concat;
              r1 = Reflect.apply(r1, r11, [r10, r14, r12]);
              r1 = Reflect.apply(r8, r3, [r7, r6, r1]);
              handler = -1;
              return r1;
            case 728:
              handler = -1;
              r16 = caught;
              r1 = r0[15];
              r2 = r1;
              r8 = r1.jsx;
              r1 = r4[69];
              r1 = Reflect.apply(r5, r3, [r1]);
              r7 = r1.RegionBoundary;
              r15 = r9.deviceId;
              if (r15) { block = 769; continue; }
              r15 = "default";
            case 769:
              handler = -1;
              r6 = {resetKey: null, onLeave: null, children: null};
              r1 = globalThis;
              r10 = H.globalValue("HermesInternal");
              r14 = r10.concat;
              r11 = ":";
              r10 = "";
              r14 = Reflect.apply(r14, r10, [r15, r11, r12]);
              r6.resetKey = r14;
              r13 = make34359(r13);
              r6.onLeave = r13;
              r13 = r2;
              r15 = r13.jsx;
              r14 = r0[22];
              r13 = {error: null};
              r13.error = r16;
              r13 = Reflect.apply(r15, r3, [r14, r13]);
              r6.children = r13;
              r9 = r9.deviceId;
              if (r9) { block = 864; continue; }
              r9 = "default";
            case 864:
              handler = -1;
              r1 = H.globalValue("HermesInternal");
              r1 = r1.concat;
              r1 = Reflect.apply(r1, r10, [r9, r11, r12]);
              r1 = Reflect.apply(r8, r3, [r7, r6, r1]);
              return r1;
            case 891:
              handler = -1;
              r1 = r0[15];
              r2 = r1;
              r2 = r1.jsx;
              r0 = r0[4];
              r1 = r0.View;
              r0 = {style: null};
              r4 = r4[68];
              r4 = Reflect.apply(r5, r3, [r4]);
              r4 = r4.styles;
              r4 = r4.flex;
              r0.style = r4;
              r0 = Reflect.apply(r2, r3, [r1, r0]);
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

  // F27548 · leftPanel
  function make27548(env) {
    return H.capture(function leftPanel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r7 = env;
      r1 = env.p;
      r4 = r1[15];
      r3 = r4.jsx;
      r10 = r1[0];
      r9 = r1[1];
      r1 = r9[71];
      r0 = void 0;
      r1 = Reflect.apply(r10, r0, [r1]);
      r2 = r1.ZoneFontScale;
      r1 = {zone: "left", children: null};
      r6 = r4.jsx;
      r4 = r9[72];
      r4 = Reflect.apply(r10, r0, [r4]);
      r5 = r4.SideDrawer;
      r4 = {push: true, panelWidth: null, visible: true, openProgress: null, onClose: null, pushStyle: null, groups: null, deviceGroups: null, loading: null, deviceLoading: null, deviceApiFor: null, onRefresh: null, refreshing: null, onSessionRead: null, onOpenSession: null, activeSessionId: null, onNewInWorkspace: null, onGoHome: null, onRenameSession: null, onForkSession: null, onArchiveSession: null, onTogglePinSession: null, onUnarchiveSession: null, archivedView: null, archivedSessions: null, archivedHasMore: null, archivedLoading: null, archivedReadFailed: null, archivedLoadingMore: null, onLoadMoreArchived: null, onToggleArchivedView: null, onClearArchivedSessions: null, clearingArchived: null, onReorderSession: null, onReorderDevice: null, onReorderWorkspace: null, onRenameWorkspace: null, onDeleteWorkspace: null, onAddWorkspace: null};
      r8 = r7[89];
      r4.panelWidth = r8;
      r8 = r7[90];
      r4.openProgress = r8;
      r8 = r7[94];
      r4.onClose = r8;
      r8 = arg1;
      r4.pushStyle = r8;
      r8 = r7[61];
      r4.groups = r8;
      r8 = r7[62];
      r4.deviceGroups = r8;
      r8 = r7[21];
      r4.loading = r8;
      r8 = r7[15];
      r4.deviceLoading = r8;
      r8 = r7[26];
      r4.deviceApiFor = r8;
      r8 = r7[42];
      r4.onRefresh = r8;
      r8 = r7[43];
      r4.refreshing = r8;
      r8 = r7[101];
      r11 = r8.onSessionRead;
      r4.onSessionRead = r11;
      r11 = r8.onOpenSession;
      r4.onOpenSession = r11;
      r11 = r7[63];
      r4.activeSessionId = r11;
      r11 = r8.onNewInWorkspace;
      r4.onNewInWorkspace = r11;
      r11 = r8.onGoHome;
      r4.onGoHome = r11;
      r11 = r8.onRenameSession;
      r4.onRenameSession = r11;
      r11 = r8.onForkSession;
      r4.onForkSession = r11;
      r11 = void 0;
      r11 = void 0;
      r11 = void 0;
      r4.onArchiveSession = r11;
      r11 = r8.onTogglePinSession;
      r4.onTogglePinSession = r11;
      r11 = void 0;
      r11 = void 0;
      r11 = void 0;
      r4.onUnarchiveSession = r11;
      r11 = r7[31];
      r4.archivedView = r11;
      r11 = r7[40];
      r4.archivedSessions = r11;
      r11 = r7[33];
      r4.archivedHasMore = r11;
      r11 = r7[35];
      r4.archivedLoading = r11;
      r11 = r7[34];
      r4.archivedReadFailed = r11;
      r11 = r7[36];
      r4.archivedLoadingMore = r11;
      r11 = r8.onLoadMoreArchived;
      r4.onLoadMoreArchived = r11;
      r9 = r9[33];
      r9 = Reflect.apply(r10, r0, [r9]);
      r9 = r9.toggleArchivedView;
      r4.onToggleArchivedView = r9;
      r9 = void 0;
      r9 = void 0;
      r9 = void 0;
      r4.onClearArchivedSessions = r9;
      r9 = r7[44];
      r9 = r9.clearingArchived;
      r4.clearingArchived = r9;
      r9 = r7[98];
      r4.onReorderSession = r9;
      r9 = r7[16];
      r4.onReorderDevice = r9;
      r9 = r7[97];
      r4.onReorderWorkspace = r9;
      r9 = r8.onRenameWorkspace;
      r4.onRenameWorkspace = r9;
      r8 = r8.onDeleteWorkspace;
      r4.onDeleteWorkspace = r8;
      r7 = r7[6];
      r4.onAddWorkspace = r7;
      r4 = Reflect.apply(r6, r0, [r5, r4]);
      r1.children = r4;
      r1 = Reflect.apply(r3, r0, [r2, r1]);
      return r1;
    }, env);
  }

  // F27549 · rightPanel
  function make27549(env) {
    return H.capture(function rightPanel(arg1) {
      const get_p = env.p;
      const value = get_p[15];
      const get_jsx = value.jsx;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[71];
      const value5 = value2(value4);
      const get_ZoneFontScale = value5.ZoneFontScale;
      const value6 = {zone: "right", children: null};
      const get_jsx2 = value.jsx;
      const value7 = value3[72];
      const value8 = value2(value7);
      const get_SideDrawer = value8.SideDrawer;
      const value9 = {push: true, side: "right", openProgress: null, panelWidth: null, visible: true, onClose: null, pushStyle: null, blank: true, groups: null, onOpenSession: null, onNewInWorkspace: null, onAddWorkspace: null, customContent: null};
      const value10 = env[91];
      value9.openProgress = value10;
      const value11 = env[89];
      value9.panelWidth = value11;
      const value12 = env[95];
      value9.onClose = value12;
      value9.pushStyle = arg1;
      const value13 = get_p[16];
      value9.groups = value13;
      const value14 = get_p[21];
      value9.onOpenSession = value14;
      const value15 = get_p[20];
      value9.onNewInWorkspace = value15;
      value9.onAddWorkspace = value15;
      const get_jsx3 = value.jsx;
      const value16 = value3[73];
      const value17 = value2(value16);
      const get_DrawerSwipeGestureContext = value17.DrawerSwipeGestureContext;
      const get_Provider = get_DrawerSwipeGestureContext.Provider;
      const value18 = {value: null, children: null};
      const value19 = env[92];
      value18.value = value19;
      const value20 = env[105];
      value18.children = value20;
      const value21 = get_jsx3(get_Provider, value18);
      value9.customContent = value21;
      const value22 = get_jsx2(get_SideDrawer, value9);
      value6.children = value22;
      return get_jsx(get_ZoneFontScale, value6);
    }, env);
  }

  // F27550 · onCardLayout
  function make27550(env) {
    return H.capture(function onCardLayout(arg1) {
      return void 0;
    }, env);
  }

  // F27551 · onStackLayout
  function make27551(env) {
    return H.capture(function onStackLayout(arg1) {
      return void 0;
    }, env);
  }

  // F27552 · onSelect
  function make27552(env) {
    return H.capture(function onSelect(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r4 = arg3;
      r3 = r1[99];
      if (!(r4)) {
        r4 = r1[48];
      }
      r2 = arg1;
      r1 = arg2;
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r2, r1, r4]);
      return r1;
    }, env);
  }

  // F27553 · onCancel
  function make27553(env) {
    return H.capture(function onCancel() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r4 = r3[46];
      if (!(r4)) {
        r4 = r3[45];
        r1 = false;
        r0 = void 0;
        r4 = Reflect.apply(r4, r0, [r1]);
        r3 = r3[7];
        r2 = null;
        if (!(r3 == r2)) {
          r3 = Reflect.apply(r3, r0, [r1]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F27554 · onCancel
  function make27554(env) {
    return H.capture(function onCancel() {
      const value = env[44];
      const get_closeRename = value.closeRename;
      Reflect.apply(get_closeRename, value, []);
      return void 0;
    }, env);
  }

  // F27555 · onPress
  function make27555(env) {
    return H.capture(function onPress() {
      const value = env[4];
      const get_Keyboard = value.Keyboard;
      const get_dismiss = get_Keyboard.dismiss;
      return Reflect.apply(get_dismiss, get_Keyboard, []);
    }, env);
  }

  // F27556 · onChange
  function make27556(env) {
    return H.capture(function onChange(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[27];
      const value4 = value(value3);
      const get_setHomeMode = value4.setHomeMode;
      get_setHomeMode(arg1);
      return void 0;
    }, env);
  }

  // F27557
  function make27557(env) {
    return H.capture(function fn27557(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = env;
      r9 = H.scope(env);
      r7 = arg1;
      r9[0] = r7;
      r4 = env.p;
      r5 = r4[15];
      r6 = r5.jsx;
      r4 = r4[8];
      r5 = r4.default;
      r4 = r3[9];
      r1 = r7 === r4;
      r0 = r1;
      if (!(r1)) {
        r4 = r3[75];
        r0 = r7 === r4;
      }
      r4 = {visible: null, holding: null, backed: null, onReveal: null, children: null};
      r4.visible = r0;
      r8 = r3[75];
      r0 = r7 === r8;
      r4.holding = r0;
      r0 = r1;
      if (r0) {
        r2 = null;
        r0 = r8 !== r2;
      }
      r4.backed = r0;
      r0 = void 0;
      r8 = void 0;
      if (r1) {
        r8 = make34360(r9);
      }
      r4.onReveal = r8;
      r8 = null;
      if (r1) {
        r9 = r3[106];
        r8 = Reflect.apply(r9, r0, [r7]);
      }
      r4.children = r8;
      r3 = r3[73];
      r3 = Reflect.apply(r3, r0, [r7]);
      r3 = Reflect.apply(r6, r0, [r5, r4, r3]);
      return r3;
    }, env);
  }

  // F34333
  function make34333(env) {
    return H.capture(function fn34333() {
      const scope = H.scope(env);
      const value = arguments[0];
      scope[0] = value;
      const value2 = arguments[1];
      scope[1] = value2;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      const value3 = H.generator(make37564(scope));
      const get_next = value3.next;
      Reflect.apply(get_next, value3, []);
      return value3;
    }, env);
  }

  // F34334
  function make34334(env) {
    return H.capture(function fn34334(arg1) {
      return arg1.deviceId;
    }, env);
  }

  // F34335
  function make34335(env) {
    return H.capture(function fn34335(arg1) {
      const value = env[38];
      const get_has = value.has;
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[37];
      const value5 = value2(value4);
      const get_drawerSessionKey = value5.drawerSessionKey;
      const get_deviceId = arg1.deviceId;
      const get_sessionId = arg1.sessionId;
      const value6 = get_drawerSessionKey(get_deviceId, get_sessionId);
      const value7 = Reflect.apply(get_has, value, [value6]);
      return !value7;
    }, env);
  }

  // F34336
  function make34336(env) {
    return H.capture(function fn34336() {
      return void 0;
    }, env);
  }

  // F34337
  function make34337(env) {
    return H.capture(function fn34337() {
      const value = env[41];
      return value(false);
    }, env);
  }

  // F34338
  function make34338(env) {
    return H.capture(function fn34338(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r0 = env;
      r2 = r0[0];
      r1 = r2.has;
      r0 = arg1;
      r0 = r0.deviceId;
      if (!(r0)) {
        r0 = "";
      }
      r0 = Reflect.apply(r1, r2, [r0]);
      return r0;
    }, env);
  }

  // F34339
  function make34339(env) {
    return H.capture(function fn34339(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[37];
      const value4 = value(value3);
      const get_drawerSessionKey = value4.drawerSessionKey;
      const get_deviceId = arg1.deviceId;
      const get_sessionId = arg1.sessionId;
      return get_drawerSessionKey(get_deviceId, get_sessionId);
    }, env);
  }

  // F34340
  function make34340(env) {
    return H.capture(function fn34340(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r0 = r2[0];
      if (!(r0)) {
        r2 = arg1;
        if (!(r2)) {
          r2 = env.p;
          r3 = r2[52];
          r3 = r3.current;
          if (!(r3)) {
            r2 = r2[51];
            r1 = true;
            r0 = void 0;
            r2 = Reflect.apply(r2, r0, [r1]);
          }
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F34341
  function make34341(env) {
    return H.capture(function fn34341() {
      env[0] = true;
      return void 0;
    }, env);
  }

  // F34342 · apply
  function make34342(env) {
    return H.capture(function apply() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = void 0;
              r5 = void 0;
              r4 = void 0;
              r1 = env;
              r1 = r1[0];
              if (r1) { block = 18; continue; }
              return r0;
            case 18:
              handler = -1;
              r1 = globalThis;
              r3 = H.globalValue("Object");
              r2 = r3.entries;
              r1 = env.p.p;
              r6 = r1[0];
              r1 = r1[1];
              r1 = r1[42];
              r1 = Reflect.apply(r6, r0, [r1]);
              r1 = r1.getDrafts;
              r1 = Reflect.apply(r1, r0, []);
              r1 = Reflect.apply(r2, r3, [r1]);
              r2 = r1;
              r3 = H.begin(r2);
              r1 = env.p;
            case 75:
              handler = -1;
              r6 = r2;
              step = H.next(r3); if (step) { r7 = step.value; } else { r3 = r7 = void 0; };
              r6 = r3;
              if (r6 === r0) { block = 260; continue; }
              handler = 253;
              r9 = r7;
              r6 = H.begin(r9);
              r7 = r9;
              step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
              r7 = r6;
              r7 = r7 === r0;
              r8 = void 0;
              if (r7) { block = 120; continue; }
              r8 = r10;
            case 120:
              handler = 253;
              r5 = r8;
              r8 = void 0;
              if (r7) { block = 153; continue; }
              step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
              r9 = r6;
              r9 = r9 === r0;
              r8 = void 0;
              r7 = r9;
              if (r9) { block = 153; continue; }
              r8 = r10;
              r7 = r9;
            case 153:
              handler = 253;
              r4 = r8;
              if (r7) { block = 162; continue; }
              H.close(r6, false);
            case 162:
              handler = 253;
              r6 = r1[55];
              r9 = r6.current;
              r8 = r9.has;
              r7 = r5;
              r7 = Reflect.apply(r8, r9, [r7]);
              if (r7) { block = 248; continue; }
              r7 = r4;
              r7 = r7.text;
              if (!r7) { block = 248; continue; }
              r9 = r6.current;
              r8 = r9.set;
              r7 = r5;
              r6 = {text: null, attachments: null};
              r10 = r4;
              r10 = r10.text;
              r6.text = r10;
              r10 = [];
              r6.attachments = r10;
              r6 = Reflect.apply(r8, r9, [r7, r6]);
              block = 75; continue;
            case 248:
              handler = 253;
              block = 75; continue;
            case 253:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 260:
              handler = -1;
              r2 = r1[58];
              r1 = make37565(r0);
              r1 = Reflect.apply(r2, r0, [r1]);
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

  // F34343
  function make34343(env) {
    return H.capture(function fn34343() {
      env[0] = false;
      const value = env[1];
      value();
      return void 0;
    }, env);
  }

  // F34344
  function make34344(env) {
    return H.capture(function fn34344(arg1) {
      const value = {};
      H.spread(value, arg1);
      const value2 = env[0];
      const value3 = env[1];
      H.own(value, value2, value3, true);
      return value;
    }, env);
  }

  // F34345
  function make34345(env) {
    return H.capture(function fn34345(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = arg1;
      r0 = {};
      r4 = r0;
      r3 = r2;
      r1 = H.spread(r4, r3);
      r1 = env;
      r1 = r1[8];
      if (!(r1)) {
        r1 = r2.deviceId;
      }
      H.own(r0, "deviceId", r1);
      return r0;
    }, env);
  }

  // F34346
  function make34346(env) {
    return H.capture(function fn34346(arg1) {
      const get_deviceId = arg1.deviceId;
      const value = env[48];
      return get_deviceId === value;
    }, env);
  }

  // F34347
  function make34347(env) {
    return H.capture(function fn34347(arg1) {
      const value = {cwd: null};
      const get_path = arg1.path;
      value.cwd = get_path;
      return value;
    }, env);
  }

  // F34348
  function make34348(env) {
    return H.capture(function fn34348(arg1) {
      const get_p = env.p;
      const value = get_p[73];
      const value2 = value(arg1);
      const value3 = env[0];
      return value2 === value3;
    }, env);
  }

  // F34349 · ?anon_0_
  function make34349(env) {
    return H.capture(function fn34349() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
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
              if (r0 === r4) { block = 149; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 112; continue; }
              handler = 101;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 92; continue; }
              if (r3 === r4) { block = 73; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 73:
              handler = 101;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 92:
              handler = 101;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 101:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 112:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 147; continue; }
              if (r3 === r4) { block = 135; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 135:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 147:
              handler = -1;
              throw r0;
            case 149:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r7 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r7);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34350
  function make34350(env) {
    return H.capture(function fn34350() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env.p;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[54];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r1 = r1.consumeDrawerClose;
      r1 = Reflect.apply(r1, r0, []);
      if (r1) {
        r1 = env;
        r1 = r1[94];
        r1 = Reflect.apply(r1, r0, []);
      }
      return r0;
    }, env);
  }

  // F34351
  function make34351(env) {
    return H.capture(function fn34351() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env.p;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[55];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r1 = r1.consumeAutoSendRequest;
      r2 = Reflect.apply(r1, r0, []);
      if (r2) {
        r1 = env;
        r1 = r1[65];
        r1 = Reflect.apply(r1, r0, [r2]);
      }
      return r0;
    }, env);
  }

  // F34352
  function make34352(env) {
    return H.capture(function fn34352(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = 0;
      return H.generator(make37566(scope));
    }, env);
  }

  // F34353
  function make34353(env) {
    return H.capture(function fn34353(arg1, arg2, arg3) {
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

  // F34354
  function make34354(env) {
    return H.capture(function fn34354(arg1, arg2, arg3, arg4) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[4] = 0;
      return H.generator(make37567(scope));
    }, env);
  }

  // F34355
  function make34355(env) {
    return H.capture(function fn34355(arg1, arg2, arg3, arg4) {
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

  // F34356
  function make34356(env) {
    return H.capture(function fn34356() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make37568(scope));
    }, env);
  }

  // F34357 · onLeave
  function make34357(env) {
    return H.capture(function onLeave() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = env;
      r3 = r2[5];
      r0 = null;
      r1 = r3 == r0;
      r0 = void 0;
      r2 = void 0;
      if (!(r1)) {
        r2 = Reflect.apply(r3, r0, []);
      }
      return r2;
    }, env);
  }

  // F34358
  function make34358(env) {
    return H.capture(function fn34358(arg1) {
      var r0, r1, r2, r3;
      r1 = arg1;
      r2 = r1.deviceId;
      r1 = env;
      r1 = r1[0];
      r1 = r1.deviceId;
      if (!(r1)) {
        r3 = env.p;
        r1 = r3[8];
      }
      r0 = r2 === r1;
      return r0;
    }, env);
  }

  // F34359 · onLeave
  function make34359(env) {
    return H.capture(function onLeave() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = env;
      r3 = r2[5];
      r0 = null;
      r1 = r3 == r0;
      r0 = void 0;
      r2 = void 0;
      if (!(r1)) {
        r2 = Reflect.apply(r3, r0, []);
      }
      return r2;
    }, env);
  }

  // F34360
  function make34360(env) {
    return H.capture(function fn34360() {
      const get_p = env.p;
      const value = get_p[74];
      const get_claimReveal = value.claimReveal;
      const value2 = env[0];
      return Reflect.apply(get_claimReveal, value, [value2]);
    }, env);
  }

  // F37564 · ?anon_0_
  function make37564(env) {
    return H.capture(function fn37564() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54;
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
              if (r0 === r4) { block = 3417; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r34 = r2;
              r7 = 3;
              r5 = 1;
              r33 = 0;
              r32 = void 0;
              r31 = env.p;
              r30 = 4;
              r29 = "sessions.newSession";
              r28 = true;
              r27 = null;
              r26 = "default";
              r25 = "";
              r24 = false;
              r23 = "create-total";
              r22 = "create-error";
              r21 = globalThis;
              r20 = "/permission ";
              r19 = 5;
              r18 = 6;
              r17 = "session=";
              r16 = "abandoned";
              r15 = "refresh-dispatch";
              r14 = "center";
              r13 = "handoff-dispatch";
              r12 = "configure-start";
              r11 = "handoff";
              r10 = "sessions.isolateUnsupported";
              r9 = "create-await";
              r8 = "created";
              if (r34 === r7) { block = 3383; continue; }
            case 150:
              handler = 3335;
              r2 = r4;
              r1[7] = r4;
              r34 = r1[6];
              if (r33 === r34) { block = 3178; continue; }
              if (r5 === r34) { block = 2486; continue; }
              if (r4 === r34) { block = 2409; continue; }
              if (r7 === r34) { block = 2004; continue; }
              if (r30 === r34) { block = 414; continue; }
              if (r19 === r34) { block = 307; continue; }
              if (r3 === r5) { block = 298; continue; }
              if (!(r3 === r4)) { block = 773; continue; }
              r1[5] = r33;
              r34 = r1[2];
              r35 = r1[3];
              r36 = r35[66];
              r36.current = r24;
              r36 = r35[47];
              r36 = Reflect.apply(r36, r32, [r24]);
              r35 = r35.p;
              r36 = r35[0];
              r35 = r35[1];
              r35 = r35[57];
              r35 = Reflect.apply(r36, r32, [r35]);
              r35 = r35.sessionTracePhase;
              r34 = r34[5];
              r34 = Reflect.apply(r35, r32, [r34, r23]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r34 = {value: null, done: true};
              r34.value = r0;
              return r34;
            case 298:
              handler = 3335;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 307:
              handler = 3335;
              if (r3 === r5) { block = 405; continue; }
              if (!(r3 === r4)) { block = 692; continue; }
              r1[5] = r33;
              r34 = r1[2];
              r35 = r1[3];
              r36 = r35[66];
              r36.current = r24;
              r36 = r35[47];
              r36 = Reflect.apply(r36, r32, [r24]);
              r35 = r35.p;
              r36 = r35[0];
              r35 = r35[1];
              r35 = r35[57];
              r35 = Reflect.apply(r36, r32, [r35]);
              r35 = r35.sessionTracePhase;
              r34 = r34[5];
              r34 = Reflect.apply(r35, r32, [r34, r23]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r34 = {value: null, done: true};
              r34.value = r0;
              return r34;
            case 405:
              handler = 3335;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 414:
              handler = 3335;
              if (r3 === r5) { block = 1995; continue; }
              if (r3 === r4) { block = 1908; continue; }
              r34 = r1[2];
              r35 = r1[3];
              r34[9] = r0;
              r35 = r35.p;
              r37 = r35[0];
              r36 = r35[1];
              r36 = r36[57];
              r36 = Reflect.apply(r37, r32, [r36]);
              r37 = r36.sessionTracePhase;
              r36 = r34[5];
              r36 = Reflect.apply(r37, r32, [r36, r9]);
              r36 = r35[0];
              r35 = r35[1];
              r35 = r35[57];
              r35 = Reflect.apply(r36, r32, [r35]);
              r37 = r35.sessionTraceMark;
              r36 = r34[5];
              r35 = r34[9];
              r38 = r35.sessionId;
              r35 = H.globalValue("HermesInternal");
              r35 = r35.concat;
              r35 = Reflect.apply(r35, r17, [r38]);
              r35 = Reflect.apply(r37, r32, [r36, r8, r35]);
              r34 = r34[2];
              r34 = r34.isolate;
              if (!r34) { block = 624; continue; }
              r34 = r1[2];
              r34 = r34[9];
              r34 = r34.isolated;
              if (r34) { block = 624; continue; }
              r36 = r1[3];
              r34 = r36.p;
              r35 = r34[0];
              r34 = r34[1];
              r34 = r34[59];
              r34 = Reflect.apply(r35, r32, [r34]);
              r35 = r34.showToast;
              r34 = {text: null, tone: "warn"};
              r36 = r36[18];
              r36 = Reflect.apply(r36, r32, [r10]);
              r34.text = r36;
              r34 = Reflect.apply(r35, r32, [r34]);
            case 624:
              handler = 3335;
              r34 = r1[2];
              r35 = r1[3];
              r35 = r35.p;
              r36 = r35[0];
              r35 = r35[1];
              r35 = r35[60];
              r35 = Reflect.apply(r36, r32, [r35]);
              r37 = r35.takePendingNewSessionPermission;
              r35 = r34[6];
              r36 = r35.session;
              r35 = r34[3];
              r35 = Reflect.apply(r37, r32, [r36, r35]);
              r34[10] = r35;
              r34 = r34[10];
              if (r34) { block = 1798; continue; }
            case 692:
              handler = 3335;
              r34 = r1[2];
              r35 = r1[3];
              r35 = r35.p;
              r36 = r35[0];
              r35 = r35[1];
              r35 = r35[61];
              r35 = Reflect.apply(r36, r32, [r35]);
              r39 = r35.applyPendingNewSessionTeam;
              r46 = r34[6];
              r35 = r34[9];
              r45 = r35.sessionId;
              r44 = r34[3];
              r35 = r34.p;
              r43 = make38603(r35);
              r47 = void 0;
              r35 = Reflect.apply(r39, r47, [r46, r45, r44, r43]);
              r34[11] = r35;
              r34 = r34[11];
              if (r34) { block = 1763; continue; }
            case 773:
              handler = 3335;
              r34 = r1[2];
              r35 = r1[3];
              r35 = r35[68];
              r35 = r35.current;
              r34 = r34[3];
              if (!(r35 === r34)) { block = 1474; continue; }
              r34 = r1[2];
              r36 = r1[3];
              r35 = r36.p;
              r38 = r35[0];
              r37 = r35[1];
              r37 = r37[62];
              r37 = Reflect.apply(r38, r32, [r37]);
              r40 = r37.seedPendingNewSessionModel;
              r37 = r34[6];
              r39 = r37.session;
              r37 = r34[9];
              r38 = r37.sessionId;
              r37 = r34[3];
              r37 = Reflect.apply(r40, r32, [r39, r38, r37]);
              r38 = r36[79];
              r37 = r34[3];
              r37 = Reflect.apply(r38, r32, [r37, r28]);
              r38 = r36[19];
              r37 = r38.forget;
              r40 = r36[56];
              r39 = r34[3];
              r36 = r34[4];
              r36 = Reflect.apply(r40, r32, [r39, r36]);
              r36 = Reflect.apply(r37, r38, [r36]);
              r36 = r35[0];
              r35 = r35[1];
              r35 = r35[57];
              r35 = Reflect.apply(r36, r32, [r35]);
              r37 = r35.sessionTraceMark;
              r36 = r34[5];
              r35 = r34[9];
              r38 = r35.sessionId;
              r35 = H.globalValue("HermesInternal");
              r35 = r35.concat;
              r35 = Reflect.apply(r35, r17, [r38]);
              r35 = Reflect.apply(r37, r32, [r36, r11, r35]);
              r34 = r34[5];
              r35 = null;
              if (!r34) { block = 1016; continue; }
              r34 = r1[3];
              r34 = r34.p;
              r36 = r34[0];
              r34 = r34[1];
              r34 = r34[63];
              r34 = Reflect.apply(r36, r32, [r34]);
              r34 = r34.beginActionWork;
              r35 = Reflect.apply(r34, r32, [r14]);
            case 1016:
              handler = 3335;
              r34 = r1[2];
              r36 = r1[3];
              r34[12] = r35;
              r35 = r36.p;
              r38 = r35[0];
              r37 = r35[1];
              r37 = r37[45];
              r37 = Reflect.apply(r38, r32, [r37]);
              r38 = r37.getSessionStore;
              r37 = r34[6];
              r40 = Reflect.apply(r38, r32, [r37]);
              r39 = r40.adoptOptimisticSession;
              r38 = r34[3];
              r37 = r34[9];
              r37 = r37.sessionId;
              r37 = Reflect.apply(r39, r40, [r38, r37]);
              r40 = r36[1];
              r37 = r34[9];
              r39 = r37.sessionId;
              r36 = r36[18];
              r45 = Reflect.apply(r36, r32, [r29]);
              r44 = r34[4];
              r36 = {chatKey: null};
              r41 = r34[3];
              r36.chatKey = r41;
              r47 = void 0;
              r46 = r39;
              r43 = r36;
              r36 = Reflect.apply(r40, r47, [r46, r45, r44, r43]);
              r37 = r35[0];
              r36 = r35[1];
              r36 = r36[57];
              r36 = Reflect.apply(r37, r32, [r36]);
              r38 = r36.sessionTracePhase;
              r37 = r34[5];
              r36 = r34[12];
              r36 = Reflect.apply(r38, r32, [r37, r13, r36]);
              r36 = r35[0];
              r35 = r35[1];
              r35 = r35[57];
              r35 = Reflect.apply(r36, r32, [r35]);
              r37 = r35.sessionTraceMark;
              r36 = r34[5];
              r35 = r34[9];
              r38 = r35.sessionId;
              r35 = H.globalValue("HermesInternal");
              r35 = r35.concat;
              r35 = Reflect.apply(r35, r17, [r38]);
              r35 = Reflect.apply(r37, r32, [r36, r12, r35]);
              r34 = r34[5];
              r36 = null;
              if (!r34) { block = 1283; continue; }
              r34 = r1[3];
              r34 = r34.p;
              r35 = r34[0];
              r34 = r34[1];
              r34 = r34[63];
              r34 = Reflect.apply(r35, r32, [r34]);
              r34 = r34.beginActionWork;
              r36 = Reflect.apply(r34, r32, [r14]);
            case 1283:
              handler = 3335;
              r34 = r1[2];
              r35 = r1[3];
              r34[13] = r36;
              r36 = r35.p;
              r38 = r36[0];
              r37 = r36[1];
              r37 = r37[62];
              r37 = Reflect.apply(r38, r32, [r37]);
              r41 = r37.configureNewSessionAfterHandoff;
              r46 = r34[6];
              r37 = r34[9];
              r45 = r37.sessionId;
              r44 = r34[3];
              r37 = {onModelError: null, onTeamError: null, onDone: null};
              r42 = r34.p.p;
              r42 = make38606(r42);
              r37.onModelError = r42;
              r42 = r34.p;
              r42 = make38607(r42);
              r37.onTeamError = r42;
              r42 = make38608(r34);
              r37.onDone = r42;
              r47 = void 0;
              r43 = r37;
              r37 = Reflect.apply(r41, r47, [r46, r45, r44, r43]);
              r37 = r36[0];
              r36 = r36[1];
              r36 = r36[57];
              r36 = Reflect.apply(r37, r32, [r36]);
              r38 = r36.sessionTraceMark;
              r37 = r34[5];
              r36 = r34[9];
              r39 = r36.sessionId;
              r36 = H.globalValue("HermesInternal");
              r36 = r36.concat;
              r36 = Reflect.apply(r36, r17, [r39]);
              r36 = Reflect.apply(r38, r32, [r37, r15, r36]);
              r35 = r35[30];
              r34 = r34[4];
              r34 = Reflect.apply(r35, r32, [r34]);
              r1[5] = r5;
              block = 2322; continue;
            case 1474:
              handler = 3335;
              r34 = r1[2];
              r36 = r1[3];
              r35 = r36.p;
              r38 = r35[0];
              r37 = r35[1];
              r37 = r37[57];
              r37 = Reflect.apply(r38, r32, [r37]);
              r39 = r37.sessionTraceMark;
              r38 = r34[5];
              r37 = r34[9];
              r40 = r37.sessionId;
              r37 = H.globalValue("HermesInternal");
              r37 = r37.concat;
              r37 = Reflect.apply(r37, r17, [r40]);
              r37 = Reflect.apply(r39, r32, [r38, r16, r37]);
              r38 = r36[79];
              r37 = r34[3];
              r37 = Reflect.apply(r38, r32, [r37, r24]);
              r39 = r36[19];
              r38 = r39.forget;
              r41 = r36[56];
              r40 = r34[3];
              r37 = r34[4];
              r37 = Reflect.apply(r41, r32, [r40, r37]);
              r37 = Reflect.apply(r38, r39, [r37]);
              r38 = r35[0];
              r37 = r35[1];
              r37 = r37[45];
              r37 = Reflect.apply(r38, r32, [r37]);
              r38 = r37.getSessionStore;
              r37 = r34[6];
              r39 = Reflect.apply(r38, r32, [r37]);
              r38 = r39.removeOptimisticSession;
              r37 = r34[3];
              r37 = Reflect.apply(r38, r39, [r37]);
              r37 = r36[65];
              r36 = make38604(r34);
              r36 = Reflect.apply(r37, r32, [r36]);
              r35 = r35[2];
              r35 = r35.default;
              r34 = make38605(r34);
              r34 = Reflect.apply(r35, r32, [r34]);
              r34 = Reflect.apply(r34, r32, []);
              r1[5] = r33;
              r34 = r1[2];
              r35 = r1[3];
              r36 = r35[66];
              r36.current = r24;
              r36 = r35[47];
              r36 = Reflect.apply(r36, r32, [r24]);
              r35 = r35.p;
              r36 = r35[0];
              r35 = r35[1];
              r35 = r35[57];
              r35 = Reflect.apply(r36, r32, [r35]);
              r35 = r35.sessionTracePhase;
              r34 = r34[5];
              r34 = Reflect.apply(r35, r32, [r34, r23]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r34 = {value: void 0, done: true};
              return r34;
            case 1763:
              handler = 3335;
              r34 = r1[2];
              r35 = r34[11];
              r1[6] = r18;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r34 = {value: null, done: false};
              r34.value = r35;
              return r34;
            case 1798:
              handler = 3335;
              r34 = r1[2];
              r38 = r34[6];
              r37 = r38.send;
              r35 = r34[9];
              r36 = r35.sessionId;
              r39 = r34[10];
              r35 = H.globalValue("HermesInternal");
              r35 = r35.concat;
              r35 = Reflect.apply(r35, r20, [r39]);
              r37 = Reflect.apply(r37, r38, [r36, r35]);
              r36 = r37.then;
              r35 = make38601(r34);
              r36 = Reflect.apply(r36, r37, [r35]);
              r35 = r36.catch;
              r34 = r34.p;
              r34 = make38602(r34);
              r35 = Reflect.apply(r35, r36, [r34]);
              r1[6] = r19;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r34 = {value: null, done: false};
              r34.value = r35;
              return r34;
            case 1908:
              handler = 3335;
              r1[5] = r33;
              r34 = r1[2];
              r35 = r1[3];
              r36 = r35[66];
              r36.current = r24;
              r36 = r35[47];
              r36 = Reflect.apply(r36, r32, [r24]);
              r35 = r35.p;
              r36 = r35[0];
              r35 = r35[1];
              r35 = r35[57];
              r35 = Reflect.apply(r36, r32, [r35]);
              r35 = r35.sessionTracePhase;
              r34 = r34[5];
              r34 = Reflect.apply(r35, r32, [r34, r23]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r34 = {value: null, done: true};
              r34.value = r0;
              return r34;
            case 1995:
              handler = 3335;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 2004:
              handler = 3335;
              r34 = r1[2];
              r35 = r1[3];
              r36 = r1[4];
              r6 = r36;
              r1[5] = r5;
              r34[14] = r36;
              r36 = r35.p;
              r38 = r36[0];
              r37 = r36[1];
              r37 = r37[57];
              r37 = Reflect.apply(r38, r32, [r37]);
              r38 = r37.sessionTraceMark;
              r37 = r34[5];
              r37 = Reflect.apply(r38, r32, [r37, r22]);
              r38 = r35[79];
              r37 = r34[3];
              r37 = Reflect.apply(r38, r32, [r37, r24]);
              r37 = r36[0];
              r36 = r36[1];
              r36 = r36[45];
              r36 = Reflect.apply(r37, r32, [r36]);
              r37 = r36.getSessionStore;
              r38 = r35[27];
              r36 = r34[4];
              r36 = Reflect.apply(r38, r32, [r36]);
              r38 = Reflect.apply(r37, r32, [r36]);
              r37 = r38.removeOptimisticSession;
              r36 = r34[3];
              r36 = Reflect.apply(r37, r38, [r36]);
              r35 = r35[68];
              r35 = r35.current;
              r34 = r34[3];
              if (r35 === r34) { block = 2175; continue; }
              r34 = r1[2];
              r35 = r1[3];
              r35 = r35[65];
              r34 = make38609(r34);
              r34 = Reflect.apply(r35, r32, [r34]);
              block = 2264; continue;
            case 2175:
              handler = 3335;
              r34 = r1[2];
              r35 = r1[3];
              r38 = r35[19];
              r37 = r38.stash;
              r40 = r35[56];
              r39 = r34[3];
              r34 = r34[0];
              r35 = r34 == r27;
              r36 = void 0;
              if (r35) { block = 2219; continue; }
              r36 = r34.deviceId;
            case 2219:
              handler = 3335;
              r35 = r1[2];
              r34 = r1[3];
              r36 = Reflect.apply(r40, r32, [r39, r36]);
              r35 = r35[2];
              r35 = Reflect.apply(r37, r38, [r36, r35]);
              r35 = r34[65];
              r35 = Reflect.apply(r35, r32, [r25]);
              r34 = r34[5];
              if (r34 == r27) { block = 2264; continue; }
              r34 = Reflect.apply(r34, r32, []);
            case 2264:
              handler = 3335;
              r36 = r1[2];
              r34 = r1[3];
              r35 = r34[23];
              r37 = r34.p;
              r38 = r37[0];
              r37 = r37[1];
              r37 = r37[35];
              r37 = Reflect.apply(r38, r32, [r37]);
              r37 = r37.failureText;
              r36 = r36[14];
              r34 = r34[18];
              r34 = Reflect.apply(r37, r32, [r36, r34]);
              r34 = Reflect.apply(r35, r32, [r34]);
            case 2322:
              handler = 3335;
              r1[5] = r33;
              r34 = r1[2];
              r35 = r1[3];
              r36 = r35[66];
              r36.current = r24;
              r36 = r35[47];
              r36 = Reflect.apply(r36, r32, [r24]);
              r35 = r35.p;
              r36 = r35[0];
              r35 = r35[1];
              r35 = r35[57];
              r35 = Reflect.apply(r36, r32, [r35]);
              r35 = r35.sessionTracePhase;
              r34 = r34[5];
              r34 = Reflect.apply(r35, r32, [r34, r23]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r34 = {value: void 0, done: true};
              return r34;
            case 2409:
              handler = 3335;
              r35 = r1[2];
              r36 = r1[3];
              r34 = r1[4];
              r6 = r34;
              r1[5] = r33;
              r37 = r36[66];
              r37.current = r24;
              r37 = r36[47];
              r37 = Reflect.apply(r37, r32, [r24]);
              r36 = r36.p;
              r37 = r36[0];
              r36 = r36[1];
              r36 = r36[57];
              r36 = Reflect.apply(r37, r32, [r36]);
              r36 = r36.sessionTracePhase;
              r35 = r35[5];
              r35 = Reflect.apply(r36, r32, [r35, r23]);
              throw r34;
            case 2486:
              handler = 3335;
              if (r3 === r5) { block = 3169; continue; }
              if (r3 === r4) { block = 3150; continue; }
              r34 = r1[2];
              r34 = r34[0];
              r36 = r34 == r27;
              r35 = void 0;
              if (r36) { block = 2523; continue; }
              r35 = r34.newSession;
            case 2523:
              handler = 3335;
              r34 = r1[2];
              r34[2] = r35;
              r36 = r34[0];
              r35 = r25;
              if (!r36) { block = 2558; continue; }
              r36 = r1[3];
              r36 = r36[72];
              r34 = r34[0];
              r35 = Reflect.apply(r36, r32, [r34]);
            case 2558:
              handler = 3335;
              r34 = r1[2];
              r34[3] = r35;
              r35 = r34[2];
              if (!r35) { block = 3131; continue; }
              r34 = r34[3];
              if (!r34) { block = 3131; continue; }
              r34 = r1[3];
              r34 = r34[66];
              r34 = r34.current;
              if (r34) { block = 3131; continue; }
              r34 = r1[2];
              r34 = r34[2];
              r36 = r34.deviceId;
              if (r36) { block = 2646; continue; }
              r34 = r1[2];
              r35 = r34[0];
              r37 = r35 == r27;
              r34 = void 0;
              if (r37) { block = 2643; continue; }
              r34 = r35.deviceId;
            case 2643:
              handler = 3335;
              r36 = r34;
            case 2646:
              handler = 3335;
              if (r36) { block = 2651; continue; }
              r36 = void 0;
            case 2651:
              handler = 3335;
              r34 = r1[2];
              r35 = r1[3];
              r34[4] = r36;
              r35 = r35.p;
              r36 = r35[0];
              r35 = r35[1];
              r35 = r35[57];
              r35 = Reflect.apply(r36, r32, [r35]);
              r38 = r35.beginSessionTrace;
              r37 = r34[3];
              r35 = r34[4];
              if (r35) { block = 2709; continue; }
              r34 = r1[3];
              r35 = r34[8];
            case 2709:
              handler = 3335;
              if (r35) { block = 2715; continue; }
              r35 = r26;
            case 2715:
              handler = 3335;
              r36 = r1[2];
              r34 = r1[3];
              r35 = Reflect.apply(r38, r32, [r37, r35]);
              r36[5] = r35;
              r35 = r34[66];
              r35.current = r28;
              r34 = r34[47];
              r34 = Reflect.apply(r34, r32, [r28]);
              r34 = r1[2];
              r35 = r1[3];
              r1[5] = r4;
              r36 = r35[27];
              r35 = r34[4];
              r35 = Reflect.apply(r36, r32, [r35]);
              r34[6] = r35;
              r36 = r34[1];
              r34 = r36 == r27;
              r35 = void 0;
              if (r34) { block = 2803; continue; }
              r34 = r36.trim;
              r35 = Reflect.apply(r34, r36, []);
            case 2803:
              handler = 3335;
              if (r35) { block = 2819; continue; }
              r34 = r1[3];
              r34 = r34[18];
              r35 = Reflect.apply(r34, r32, [r29]);
            case 2819:
              handler = 3335;
              r37 = r1[2];
              r34 = r1[3];
              r37[7] = r35;
              r34 = r34.p;
              r36 = r34[0];
              r35 = r34[1];
              r35 = r35[45];
              r35 = Reflect.apply(r36, r32, [r35]);
              r36 = r35.getSessionStore;
              r35 = r37[6];
              r38 = Reflect.apply(r36, r32, [r35]);
              r36 = r38.addOptimisticSession;
              r35 = {chatKey: null, title: null, cwd: null, deviceId: null};
              r39 = r37[3];
              r35.chatKey = r39;
              r39 = r37[7];
              r35.title = r39;
              r39 = r37[2];
              r39 = r39.cwd;
              r35.cwd = r39;
              r39 = r37[4];
              r35.deviceId = r39;
              r35 = Reflect.apply(r36, r38, [r35]);
              r35 = r34[0];
              r34 = r34[1];
              r34 = r34[58];
              r34 = Reflect.apply(r35, r32, [r34]);
              r36 = r34.takePendingAgentPreset;
              r34 = r37[6];
              r35 = r34.session;
              r34 = r37[3];
              r34 = Reflect.apply(r36, r32, [r35, r34]);
              r37[8] = r34;
              r36 = r37[6];
              r35 = r36.newSession;
              r34 = {cwd: null, workspaceId: null};
              r38 = r37[2];
              r38 = r38.cwd;
              r34.cwd = r38;
              r38 = r37[2];
              r38 = r38.workspaceId;
              r34.workspaceId = r38;
              r37 = r37[8];
              if (r37) { block = 3027; continue; }
              r38 = {};
              block = 3048; continue;
            case 3027:
              handler = 3335;
              r39 = r1[2];
              r37 = {agentPreset: null};
              r39 = r39[8];
              r37.agentPreset = r39;
              r38 = r37;
            case 3048:
              handler = 3335;
              r37 = r1[2];
              r46 = r34;
              r45 = r38;
              r38 = H.spread(r46, r45);
              r37 = r37[2];
              r37 = r37.isolate;
              if (r37) { block = 3079; continue; }
              r37 = {};
              block = 3089; continue;
            case 3079:
              handler = 3335;
              r37 = {isolate: true};
            case 3089:
              handler = 3335;
              r46 = r34;
              r45 = r37;
              r37 = H.spread(r46, r45);
              r35 = Reflect.apply(r35, r36, [r34]);
              r1[6] = r30;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r34 = {value: null, done: false};
              r34.value = r35;
              return r34;
            case 3131:
              handler = 3335;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r34 = {value: void 0, done: true};
              return r34;
            case 3150:
              handler = 3335;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r34 = {value: null, done: true};
              r34.value = r0;
              return r34;
            case 3169:
              handler = 3335;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 3178:
              handler = 3335;
              if (r3 === r5) { block = 3326; continue; }
              if (r3 === r4) { block = 3307; continue; }
              r1[3] = r31;
              r34 = H.scope(r31);
              r1[2] = r34;
              r34[0] = r32;
              r34[1] = r32;
              r35 = r1[0];
              if (!(r35 === r32)) { block = 3224; continue; }
              r35 = r31[9];
            case 3224:
              handler = 3335;
              r34[0] = r35;
              r35 = r1[1];
              r34[1] = r35;
              r34[2] = r32;
              r34[3] = r32;
              r34[4] = r32;
              r34[5] = r32;
              r34[6] = r32;
              r34[7] = r32;
              r34[8] = r32;
              r34[9] = r32;
              r34[10] = r32;
              r34[11] = r32;
              r34[12] = r32;
              r34[13] = r32;
              r1[6] = r5;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r34 = {value: void 0, done: false};
              return r34;
            case 3307:
              handler = 3335;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r34 = {value: null, done: true};
              r34.value = r0;
              return r34;
            case 3326:
              handler = 3335;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 3335:
              handler = -1;
              r34 = caught;
              r6 = r34;
              r1[4] = r34;
              r34 = r1[5];
              if (r33 === r34) { block = 3374; continue; }
              if (r5 === r34) { block = 3365; continue; }
              r1[6] = r7;
              block = 150; continue;
            case 3365:
              handler = -1;
              r1[6] = r4;
              block = 150; continue;
            case 3374:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 3383:
              handler = -1;
              if (r3 === r5) { block = 3415; continue; }
              if (r3 === r4) { block = 3403; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 3403:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 3415:
              handler = -1;
              throw r0;
            case 3417:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r46 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r46);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37565
  function make37565(env) {
    return H.capture(function fn37565(arg1) {
      return arg1 + 1;
    }, env);
  }

  // F37566 · ?anon_0_
  function make37566(env) {
    return H.capture(function fn37566(arg1, arg2, arg3) {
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
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 305; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 268; continue; }
              handler = 257;
              r2 = r4;
              r1[3] = r4;
              r5 = 1;
              if (r3 === r5) { block = 248; continue; }
              if (r3 === r4) { block = 229; continue; }
              r5 = env.p;
              r13 = H.scope(null);
              r11 = r1[0];
              r10 = r1[1];
              r9 = r1[2];
              r13[0] = r9;
              r12 = r5.p;
              if (r9) { block = 101; continue; }
              r8 = r12[61];
              block = 149; continue;
            case 101:
              handler = 257;
              r17 = r12[12];
              r14 = null;
              r16 = r17 == r14;
              r7 = void 0;
              if (r16) { block = 146; continue; }
              r16 = r17.find;
              r13 = make38610(r13);
              r13 = Reflect.apply(r16, r17, [r13]);
              r14 = r13 == r14;
              r7 = void 0;
              if (r14) { block = 146; continue; }
              r7 = r13.groups;
            case 146:
              handler = 257;
              r8 = r7;
            case 149:
              handler = 257;
              r5 = r5.p.p;
              r13 = r5[0];
              r5 = r5[1];
              r5 = r5[56];
              r7 = void 0;
              r5 = Reflect.apply(r13, r7, [r5]);
              r5 = r5.reorderWorkspaceIn;
              if (r9) { block = 185; continue; }
              r9 = r12[8];
            case 185:
              handler = 257;
              if (r9) { block = 192; continue; }
              r9 = "";
            case 192:
              handler = 257;
              r22 = void 0;
              r21 = r8;
              r20 = r9;
              r19 = r11;
              r18 = r10;
              r5 = Reflect.apply(r5, r22, [r21, r20, r19, r18]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 229:
              handler = 257;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 248:
              handler = 257;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 257:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 268:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 303; continue; }
              if (r3 === r4) { block = 291; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 291:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 303:
              handler = -1;
              throw r0;
            case 305:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F37567 · ?anon_0_
  function make37567(env) {
    return H.capture(function fn37567(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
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
              if (r0 === r4) { block = 312; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 275; continue; }
              handler = 264;
              r2 = r4;
              r1[4] = r4;
              r5 = 1;
              if (r3 === r5) { block = 255; continue; }
              if (r3 === r4) { block = 236; continue; }
              r5 = env.p;
              r14 = H.scope(null);
              r12 = r1[0];
              r11 = r1[1];
              r10 = r1[2];
              r9 = r1[3];
              r14[0] = r9;
              r13 = r5.p;
              if (r9) { block = 105; continue; }
              r8 = r13[61];
              block = 153; continue;
            case 105:
              handler = 264;
              r18 = r13[12];
              r15 = null;
              r17 = r18 == r15;
              r7 = void 0;
              if (r17) { block = 150; continue; }
              r17 = r18.find;
              r14 = make38611(r14);
              r14 = Reflect.apply(r17, r18, [r14]);
              r15 = r14 == r15;
              r7 = void 0;
              if (r15) { block = 150; continue; }
              r7 = r14.groups;
            case 150:
              handler = 264;
              r8 = r7;
            case 153:
              handler = 264;
              r5 = r5.p.p;
              r14 = r5[0];
              r5 = r5[1];
              r5 = r5[56];
              r7 = void 0;
              r5 = Reflect.apply(r14, r7, [r5]);
              r5 = r5.reorderSessionIn;
              if (r9) { block = 189; continue; }
              r9 = r13[8];
            case 189:
              handler = 264;
              if (r9) { block = 196; continue; }
              r9 = "";
            case 196:
              handler = 264;
              r24 = void 0;
              r23 = r8;
              r22 = r9;
              r21 = r12;
              r20 = r11;
              r19 = r10;
              r5 = Reflect.apply(r5, r24, [r23, r22, r21, r20, r19]);
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 236:
              handler = 264;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 255:
              handler = 264;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 264:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 275:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 310; continue; }
              if (r3 === r4) { block = 298; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 298:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 310:
              handler = -1;
              throw r0;
            case 312:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F37568 · ?anon_0_
  function make37568(env) {
    return H.capture(function fn37568() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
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
              if (r0 === r4) { block = 443; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r12 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = env.p;
              r9 = void 0;
              r8 = "sessions.newSession";
              if (r12 === r7) { block = 409; continue; }
            case 53:
              handler = 374;
              r2 = r4;
              r1[5] = r4;
              r12 = r1[4];
              if (r11 === r12) { block = 275; continue; }
              if (r5 === r12) { block = 179; continue; }
              if (r3 === r5) { block = 170; continue; }
              if (r3 === r4) { block = 147; continue; }
              r14 = r1[0];
              r13 = r1[1];
              r14[0] = r0;
              r12 = r13.p;
              r16 = r12[1];
              r14 = r14[0];
              r15 = r14.sessionId;
              r14 = r12[18];
              r14 = Reflect.apply(r14, r9, [r8]);
              r13 = r13[0];
              r14 = Reflect.apply(r16, r9, [r15, r14, r13]);
              r12 = r12[30];
              r12 = Reflect.apply(r12, r9, [r13]);
              r1[3] = r11;
              block = 256; continue;
            case 147:
              handler = 374;
              r1[3] = r11;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 170:
              handler = 374;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 179:
              handler = 374;
              r14 = r1[0];
              r15 = r1[1];
              r12 = r1[2];
              r6 = r12;
              r1[3] = r11;
              r14[1] = r12;
              r12 = r15.p;
              r13 = r12[23];
              r15 = r15.p.p;
              r16 = r15[0];
              r15 = r15[1];
              r15 = r15[35];
              r15 = Reflect.apply(r16, r9, [r15]);
              r15 = r15.failureText;
              r14 = r14[1];
              r12 = r12[18];
              r12 = Reflect.apply(r15, r9, [r14, r12]);
              r12 = Reflect.apply(r13, r9, [r12]);
            case 256:
              handler = 374;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r12 = {value: void 0, done: true};
              return r12;
            case 275:
              handler = 374;
              if (r3 === r5) { block = 365; continue; }
              if (r3 === r4) { block = 346; continue; }
              r1[1] = r10;
              r12 = H.scope(null);
              r1[0] = r12;
              r12[0] = r9;
              r1[3] = r5;
              r13 = r10[1];
              r12 = r13.newSession;
              r13 = Reflect.apply(r12, r13, []);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r12 = {value: null, done: false};
              r12.value = r13;
              return r12;
            case 346:
              handler = 374;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 365:
              handler = 374;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 374:
              handler = -1;
              r12 = caught;
              r6 = r12;
              r1[2] = r12;
              r12 = r1[3];
              if (r11 === r12) { block = 400; continue; }
              r1[4] = r5;
              block = 53; continue;
            case 400:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 409:
              handler = -1;
              if (r3 === r5) { block = 441; continue; }
              if (r3 === r4) { block = 429; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 429:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 441:
              handler = -1;
              throw r0;
            case 443:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r19 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r19);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38601
  function make38601(env) {
    return H.capture(function fn38601() {
      const value = env.p.p;
      const value2 = value[0];
      const value3 = value[1];
      const value4 = value3[60];
      const value5 = value2(value4);
      const get_rememberPermission = value5.rememberPermission;
      const value6 = env[6];
      const get_session = value6.session;
      const value7 = {currentValue: null};
      const value8 = env[10];
      value7.currentValue = value8;
      get_rememberPermission(get_session, value7);
      return void 0;
    }, env);
  }

  // F38602
  function make38602(env) {
    return H.capture(function fn38602() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[59];
      const value4 = value(value3);
      const get_showToast = value4.showToast;
      const value5 = {text: null, tone: "warn"};
      const value6 = env[18];
      const value7 = value6("chat.notice.permissionFailed");
      value5.text = value7;
      get_showToast(value5);
      return void 0;
    }, env);
  }

  // F38603
  function make38603(env) {
    return H.capture(function fn38603(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[59];
      const value4 = value(value3);
      const get_showToast = value4.showToast;
      const value5 = {text: null, tone: "warn"};
      const value6 = env[18];
      const value7 = {message: null};
      const value8 = value2[35];
      const value9 = value(value8);
      const get_errMsg = value9.errMsg;
      const value10 = get_errMsg(arg1, value6);
      value7.message = value10;
      const value11 = value6("models.picker.teamFailed", value7);
      value5.text = value11;
      get_showToast(value5);
      return void 0;
    }, env);
  }

  // F38604
  function make38604(env) {
    return H.capture(function fn38604(arg1) {
      var r0, r1, r2;
      r1 = arg1;
      r0 = env;
      r2 = r0[3];
      r0 = "";
      if (!(r1 === r2)) {
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F38605
  function make38605(env) {
    return H.capture(function fn38605() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[4] = 0;
      scope[3] = 0;
      return H.generator(make39089(scope));
    }, env);
  }

  // F38606 · onModelError
  function make38606(env) {
    return H.capture(function onModelError(arg1) {
      const global_console = H.globalValue("console");
      const get_warn = global_console.warn;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[35];
      const value4 = value(value3);
      const get_errMsg = value4.errMsg;
      const value5 = get_errMsg(arg1);
      return Reflect.apply(get_warn, global_console, ["[new-session] 补写模型选择失败", value5]);
    }, env);
  }

  // F38607 · onTeamError
  function make38607(env) {
    return H.capture(function onTeamError(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[59];
      const value4 = value(value3);
      const get_showToast = value4.showToast;
      const value5 = {text: null, tone: "warn"};
      const value6 = env[18];
      const value7 = {message: null};
      const value8 = value2[35];
      const value9 = value(value8);
      const get_errMsg = value9.errMsg;
      const value10 = get_errMsg(arg1, value6);
      value7.message = value10;
      const value11 = value6("models.picker.teamFailed", value7);
      value5.text = value11;
      return get_showToast(value5);
    }, env);
  }

  // F38608 · onDone
  function make38608(env) {
    return H.capture(function onDone() {
      const value = env.p.p;
      const value2 = value[0];
      const value3 = value[1];
      const value4 = value3[57];
      const value5 = value2(value4);
      const get_sessionTracePhase = value5.sessionTracePhase;
      const value6 = env[5];
      const value7 = env[13];
      return get_sessionTracePhase(value6, "configure-await", value7);
    }, env);
  }

  // F38609
  function make38609(env) {
    return H.capture(function fn38609(arg1) {
      var r0, r1, r2;
      r1 = arg1;
      r0 = env;
      r2 = r0[3];
      r0 = "";
      if (!(r1 === r2)) {
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F38610
  function make38610(env) {
    return H.capture(function fn38610(arg1) {
      const get_deviceId = arg1.deviceId;
      const value = env[0];
      return get_deviceId === value;
    }, env);
  }

  // F38611
  function make38611(env) {
    return H.capture(function fn38611(arg1) {
      const get_deviceId = arg1.deviceId;
      const value = env[0];
      return get_deviceId === value;
    }, env);
  }

  // F39089 · ?anon_0_
  function make39089(env) {
    return H.capture(function fn39089() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 406; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r11 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = env.p;
              r8 = void 0;
              if (r11 === r7) { block = 372; continue; }
            case 49:
              handler = 337;
              r2 = r4;
              r1[4] = r4;
              r11 = r1[1];
              if (r10 === r11) { block = 242; continue; }
              if (r5 === r11) { block = 215; continue; }
              if (r4 === r11) { block = 127; continue; }
              if (r3 === r5) { block = 118; continue; }
              if (r3 === r4) { block = 95; continue; }
              r1[3] = r10;
              block = 223; continue;
            case 95:
              handler = 337;
              r1[3] = r10;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r11 = {value: null, done: true};
              r11.value = r0;
              return r11;
            case 118:
              handler = 337;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 127:
              handler = 337;
              if (r3 === r5) { block = 206; continue; }
              if (r3 === r4) { block = 183; continue; }
              r11 = r1[0];
              r12 = r11.p;
              r12 = r12[30];
              r11 = r11[4];
              r12 = Reflect.apply(r12, r8, [r11]);
              r1[1] = r7;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r11 = {value: null, done: false};
              r11.value = r12;
              return r11;
            case 183:
              handler = 337;
              r1[3] = r10;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r11 = {value: null, done: true};
              r11.value = r0;
              return r11;
            case 206:
              handler = 337;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 215:
              handler = 337;
              r6 = r1[2];
              r1[3] = r10;
            case 223:
              handler = 337;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r11 = {value: void 0, done: true};
              return r11;
            case 242:
              handler = 337;
              if (r3 === r5) { block = 328; continue; }
              if (r3 === r4) { block = 309; continue; }
              r1[0] = r9;
              r1[3] = r5;
              r13 = r9[6];
              r12 = r13.archiveSession;
              r11 = r9[9];
              r11 = r11.sessionId;
              r12 = Reflect.apply(r12, r13, [r11]);
              r1[1] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r11 = {value: null, done: false};
              r11.value = r12;
              return r11;
            case 309:
              handler = 337;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r11 = {value: null, done: true};
              r11.value = r0;
              return r11;
            case 328:
              handler = 337;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 337:
              handler = -1;
              r11 = caught;
              r6 = r11;
              r1[2] = r11;
              r11 = r1[3];
              if (r10 === r11) { block = 363; continue; }
              r1[1] = r5;
              block = 49; continue;
            case 363:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 372:
              handler = -1;
              if (r3 === r5) { block = 404; continue; }
              if (r3 === r4) { block = 392; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 392:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 404:
              handler = -1;
              throw r0;
            case 406:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  return make2509(void 0);
};
