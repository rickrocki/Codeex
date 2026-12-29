// Metro 2736 · TabletSidebarMemo
module.exports = function(H) {
  // F2737
  function make2737(env) {
    return H.capture(function module2736(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[8] = make18140(scope);
      scope[9] = make18141(void 0);
      scope[10] = make18142(scope);
      scope[11] = make18143(void 0);
      scope[12] = make18144(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.SIDEBAR_WIDTH_DEFAULT = void 0;
      exports.TabletSidebar = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[3] = imported3;
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      const get_default2 = imported4.default;
      const value7 = dependencies[4];
      const imported5 = metroRequire(value7);
      const value8 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[4] = value8;
      const value9 = dependencies[3];
      const imported6 = metroRequire(value9);
      const get_default3 = imported6.default;
      const value10 = dependencies[5];
      const imported7 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[5] = value11;
      const value12 = dependencies[6];
      const imported8 = metroRequire(value12);
      scope[6] = imported8;
      exports.SIDEBAR_WIDTH_DEFAULT = 280;
      scope[7] = 280;
      const get_default4 = value4.default;
      const get_memo = get_default4.memo;
      const fn_TabletSidebarMemo = make18145(scope);
      const value13 = Reflect.apply(get_memo, get_default4, [fn_TabletSidebarMemo]);
      exports.TabletSidebar = value13;
      return void 0;
    }, env);
  }

  // F18140 · _temp
  function make18140(env) {
    return H.capture(function _temp() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[10];
      const value4 = value(value3);
      return value4.EMPTY_LINEAGE;
    }, env);
  }

  // F18141 · _temp2
  function make18141(env) {
    return H.capture(function _temp2(arg1) {
      return arg1.deviceId;
    }, env);
  }

  // F18142 · _temp3
  function make18142(env) {
    return H.capture(function _temp3(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[22];
      const value4 = value(value3);
      const get_drawerSessionKey = value4.drawerSessionKey;
      const get_deviceId = arg1.deviceId;
      const get_sessionId = arg1.sessionId;
      return get_drawerSessionKey(get_deviceId, get_sessionId);
    }, env);
  }

  // F18143 · _temp4
  function make18143(env) {
    return H.capture(function _temp4(arg1) {
      return arg1.sessions;
    }, env);
  }

  // F18144 · _temp5
  function make18144(env) {
    return H.capture(function _temp5() {
      return void 0;
    }, env);
  }

  // F18145 · TabletSidebarMemo
  function make18145(env) {
    return H.capture(function TabletSidebarMemo(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, r67, r68, r69;
      var r70, r71, r72, r73, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r8 = H.scope(env);
            r9 = arg1;
            r16 = r6[0];
            r5 = r6[1];
            r7 = r5[7];
            r1 = void 0;
            r7 = Reflect.apply(r16, r1, [r7]);
            r7 = r7.c;
            r0 = 249;
            r7 = Reflect.apply(r7, r1, [r0]);
            r22 = r9.api;
            r8[0] = r22;
            r51 = r9.deviceGroups;
            r52 = r9.deviceApis;
            r8[1] = r52;
            r42 = r9.deviceLoading;
            r36 = r9.onReorderDevice;
            r34 = r9.onReorderWorkspace;
            r35 = r9.onReorderSession;
            r21 = r9.onOpenSession;
            r8[2] = r21;
            r37 = r9.onNewInWorkspace;
            r39 = r9.onAddWorkspace;
            r13 = r9.collapsed;
            r15 = r9.refreshKey;
            r11 = r9.width;
            r12 = r9.activeSessionId;
            r10 = r9.activeDeviceId;
            r14 = r9.localChatOpen;
            r38 = r9.onCloseSession;
            r2 = false;
            r9 = false;
            if (r13 === r1) { block = 164; continue; }
            r9 = r13;
          case 164:
            r13 = 0;
            r20 = 0;
            if (r15 === r1) { block = 175; continue; }
            r20 = r15;
          case 175:
            if (!(r11 === r1)) { block = 183; continue; }
            r11 = r6[7];
          case 183:
            r3 = null;
            r17 = null;
            if (r12 === r1) { block = 194; continue; }
            r17 = r12;
          case 194:
            r12 = null;
            if (r10 === r1) { block = 203; continue; }
            r12 = r10;
          case 203:
            r10 = false;
            if (r14 === r1) { block = 212; continue; }
            r10 = r14;
          case 212:
            r14 = r5[8];
            r14 = Reflect.apply(r16, r1, [r14]);
            r14 = r14.useActiveChat;
            r14 = Reflect.apply(r14, r1, []);
            r49 = null;
            if (r10) { block = 260; continue; }
            r4 = r14 == r3;
            r15 = void 0;
            if (r4) { block = 250; continue; }
            r15 = r14.sessionId;
          case 250:
            if (!(r15 == r3)) { block = 257; continue; }
            r15 = r17;
          case 257:
            r49 = r15;
          case 260:
            r8[3] = r49;
            r26 = null;
            if (r10) { block = 293; continue; }
            r4 = r14 == r3;
            r10 = void 0;
            if (r4) { block = 283; continue; }
            r10 = r14.deviceId;
          case 283:
            if (!(r10 == r3)) { block = 290; continue; }
            r10 = r12;
          case 290:
            r26 = r10;
          case 293:
            r8[4] = r26;
            r10 = r5[9];
            r10 = Reflect.apply(r16, r1, [r10]);
            r10 = r10.useT;
            r17 = Reflect.apply(r10, r1, []);
            r8[5] = r17;
            r25 = r6[2];
            r15 = r25.useSyncExternalStore;
            r10 = r5[10];
            r10 = Reflect.apply(r16, r1, [r10]);
            r14 = r10.subscribeSessionLineage;
            r10 = r5[10];
            r10 = Reflect.apply(r16, r1, [r10]);
            r12 = r10.getSessionLineage;
            r10 = r6[8];
            r27 = Reflect.apply(r15, r1, [r14, r12, r10]);
            r12 = r7[0];
            r18 = globalThis;
            r14 = H.globalValue("Symbol");
            r10 = r14.for;
            r48 = "react.memo_cache_sentinel";
            r10 = Reflect.apply(r10, r14, [r48]);
            if (r12 === r10) { block = 406; continue; }
            r12 = r7[0];
            block = 423; continue;
          case 406:
            r10 = {decorateRows: false};
            r7[r13] = r10;
            r12 = r10;
          case 423:
            r10 = r5[11];
            r10 = Reflect.apply(r16, r1, [r10]);
            r10 = r10.useSessionsPoll;
            r63 = true;
            r66 = void 0;
            r65 = r22;
            r64 = r20;
            r62 = r17;
            r61 = r12;
            r10 = Reflect.apply(r10, r66, [r65, r64, r63, r62, r61]);
            r15 = r10.items;
            r12 = r10.workspaces;
            r40 = r10.loading;
            r24 = r10.refreshing;
            r29 = r10.refresh;
            r8[6] = r29;
            r30 = r10.decorationRevision;
            r23 = r10.readRevision;
            r28 = r10.decorateSession;
            r10 = H.globalValue("HermesInternal");
            r19 = r10.concat;
            r14 = ":";
            r10 = "";
            r23 = Reflect.apply(r19, r10, [r30, r14, r23]);
            r19 = r49;
            if (!(r19 == r3)) { block = 544; continue; }
            r19 = void 0;
          case 544:
            r10 = r7[1];
            if (!(r10 === r28)) { block = 598; continue; }
            r10 = r7[2];
            if (!(r10 === r27)) { block = 598; continue; }
            r10 = r7[3];
            if (!(r10 === r17)) { block = 598; continue; }
            r10 = r7[4];
            if (!(r10 === r23)) { block = 598; continue; }
            r10 = r7[5];
            if (!(r10 === r19)) { block = 598; continue; }
            r10 = r7[6];
            if (!(r10 === r12)) { block = 598; continue; }
            r14 = r7[7];
            block = 684; continue;
          case 598:
            r10 = {decorateSession: null, version: null, workspaces: null, activeSessionId: null, lineage: null, lineageText: null};
            r10.decorateSession = r28;
            r10.version = r23;
            r10.workspaces = r12;
            r10.activeSessionId = r19;
            r10.lineage = r27;
            r10.lineageText = r17;
            r0 = 1;
            r7[r0] = r28;
            r0 = 2;
            r7[r0] = r27;
            r0 = 3;
            r7[r0] = r17;
            r0 = 4;
            r7[r0] = r23;
            r0 = 5;
            r7[r0] = r19;
            r0 = 6;
            r7[r0] = r12;
            r0 = 7;
            r7[r0] = r10;
            r14 = r10;
          case 684:
            r10 = r5[12];
            r10 = Reflect.apply(r16, r1, [r10]);
            r12 = r10.useDeviceProjection;
            r10 = r22.session;
            r64 = r10.deviceId;
            r66 = void 0;
            r65 = r51;
            r63 = r15;
            r62 = r14;
            r10 = Reflect.apply(r12, r66, [r65, r64, r63, r62]);
            r41 = r10.groups;
            r55 = r10.rows;
            r10 = r5[13];
            r10 = Reflect.apply(r16, r1, [r10]);
            r10 = r10.useTheme;
            r10 = Reflect.apply(r10, r1, []);
            r23 = r10.colors;
            r10 = r5[14];
            r10 = Reflect.apply(r16, r1, [r10]);
            r10 = r10.useSafeAreaInsets;
            r15 = Reflect.apply(r10, r1, []);
            r10 = r5[15];
            r10 = Reflect.apply(r16, r1, [r10]);
            r10 = r10.useDuoPosture;
            r10 = Reflect.apply(r10, r1, []);
            r10 = r10.active;
            r12 = r7[8];
            if (!(r12 === r10)) { block = 830; continue; }
            r14 = r7[9];
            r12 = r15.top;
            if (!(r14 === r12)) { block = 830; continue; }
            r14 = r7[10];
            block = 905; continue;
          case 830:
            r12 = r5[16];
            r12 = Reflect.apply(r16, r1, [r12]);
            r19 = r12.duoTopInset;
            r12 = r5[16];
            r12 = Reflect.apply(r16, r1, [r12]);
            r27 = r12.getTopBarInset;
            r12 = r15.top;
            r12 = Reflect.apply(r27, r1, [r12]);
            r12 = Reflect.apply(r19, r1, [r12, r10]);
            r0 = 8;
            r7[r0] = r10;
            r15 = r15.top;
            r0 = 9;
            r7[r0] = r15;
            r0 = 10;
            r7[r0] = r12;
            r14 = r12;
          case 905:
            r4 = r51 == r3;
            r12 = void 0;
            if (r4) { block = 919; continue; }
            r12 = r51.length;
          case 919:
            r0 = 1;
            r33 = void 0;
            if (!(r12 === r0)) { block = 937; continue; }
            r12 = r51[0];
            r33 = r12.deviceId;
          case 937:
            r8[7] = r33;
            r12 = r7[11];
            if (!(r12 === r51)) { block = 955; continue; }
            r19 = r7[12];
            block = 982; continue;
          case 955:
            r12 = r51;
            if (r51) { block = 965; continue; }
            r12 = [];
          case 965:
            r0 = 11;
            r7[r0] = r51;
            r0 = 12;
            r7[r0] = r12;
            r19 = r12;
          case 982:
            r12 = r7[13];
            if (!(r12 === r19)) { block = 996; continue; }
            r15 = r7[14];
            block = 1027; continue;
          case 996:
            r27 = r19.map;
            r12 = r6[9];
            r12 = Reflect.apply(r27, r19, [r12]);
            r0 = 13;
            r7[r0] = r19;
            r0 = 14;
            r7[r0] = r12;
            r15 = r12;
          case 1027:
            r12 = r7[15];
            if (!(r12 === r22)) { block = 1057; continue; }
            r12 = r7[16];
            if (!(r12 === r52)) { block = 1057; continue; }
            r12 = r7[17];
            if (!(r12 === r15)) { block = 1057; continue; }
            r27 = r7[18];
            block = 1110; continue;
          case 1057:
            r12 = {api: null, deviceApis: null, enabledDeviceIds: null};
            r12.api = r22;
            r12.deviceApis = r52;
            r12.enabledDeviceIds = r15;
            r0 = 15;
            r7[r0] = r22;
            r0 = 16;
            r7[r0] = r52;
            r0 = 17;
            r7[r0] = r15;
            r0 = 18;
            r7[r0] = r12;
            r27 = r12;
          case 1110:
            r8[8] = r27;
            r12 = r7[19];
            if (!(r12 === r27)) { block = 1128; continue; }
            r54 = r7[20];
            block = 1165; continue;
          case 1128:
            r12 = r5[17];
            r12 = Reflect.apply(r16, r1, [r12]);
            r12 = r12.sidebarArchivedApis;
            r12 = Reflect.apply(r12, r1, [r27]);
            r0 = 19;
            r7[r0] = r27;
            r0 = 20;
            r7[r0] = r12;
            r54 = r12;
          case 1165:
            r12 = r7[21];
            if (!(r12 === r27)) { block = 1179; continue; }
            r50 = r7[22];
            block = 1201; continue;
          case 1179:
            r12 = make28714(r8);
            r0 = 21;
            r7[r0] = r27;
            r0 = 22;
            r7[r0] = r12;
            r50 = r12;
          case 1201:
            r12 = r5[18];
            r12 = Reflect.apply(r16, r1, [r12]);
            r12 = r12.useArchivedView;
            r43 = Reflect.apply(r12, r1, []);
            r8[9] = r43;
            r12 = r7[23];
            if (!(r12 === r17)) { block = 1238; continue; }
            r19 = r7[24];
            block = 1260; continue;
          case 1238:
            r12 = make28715(r8);
            r0 = 23;
            r7[r0] = r17;
            r0 = 24;
            r7[r0] = r12;
            r19 = r12;
          case 1260:
            r12 = r7[25];
            if (!(r12 === r22)) { block = 1314; continue; }
            r12 = r7[26];
            if (!(r12 === r54)) { block = 1314; continue; }
            r12 = r7[27];
            if (!(r12 === r43)) { block = 1314; continue; }
            r12 = r7[28];
            if (!(r12 === r20)) { block = 1314; continue; }
            r12 = r7[29];
            if (!(r12 === r19)) { block = 1314; continue; }
            r12 = r7[30];
            if (!(r12 === r17)) { block = 1314; continue; }
            r15 = r7[31];
            block = 1400; continue;
          case 1314:
            r12 = {api: null, deviceApis: null, archivedView: null, refreshKey: null, onError: null, t: null};
            r12.api = r22;
            r12.deviceApis = r54;
            r12.archivedView = r43;
            r12.refreshKey = r20;
            r12.onError = r19;
            r12.t = r17;
            r0 = 25;
            r7[r0] = r22;
            r0 = 26;
            r7[r0] = r54;
            r0 = 27;
            r7[r0] = r43;
            r0 = 28;
            r7[r0] = r20;
            r0 = 29;
            r7[r0] = r19;
            r0 = 30;
            r7[r0] = r17;
            r0 = 31;
            r7[r0] = r12;
            r15 = r12;
          case 1400:
            r12 = r5[21];
            r12 = Reflect.apply(r16, r1, [r12]);
            r12 = r12.useArchivedSessions;
            r12 = Reflect.apply(r12, r1, [r15]);
            r57 = r12.items;
            r47 = r12.hasMore;
            r44 = r12.readFailed;
            r46 = r12.loading;
            r45 = r12.loadingMore;
            r32 = r12.refreshing;
            r53 = r12.refresh;
            r28 = r12.refreshFromUser;
            r8[10] = r28;
            r20 = r12.loadMore;
            r8[11] = r20;
            r12 = r5[22];
            r12 = Reflect.apply(r16, r1, [r12]);
            r12 = r12.useUnarchivedSessions;
            r12 = Reflect.apply(r12, r1, [r57]);
            r15 = r12.hidden;
            r8[12] = r15;
            r56 = r12.hide;
            r30 = r12.hideMany;
            r8[13] = r30;
            r31 = r12.restore;
            r12 = r7[32];
            if (!(r12 === r57)) { block = 1555; continue; }
            r12 = r7[33];
            if (!(r12 === r15)) { block = 1555; continue; }
            r19 = r7[34];
            block = 1625; continue;
          case 1555:
            r12 = r7[35];
            if (!(r12 === r15)) { block = 1569; continue; }
            r58 = r7[36];
            block = 1591; continue;
          case 1569:
            r12 = make28716(r8);
            r0 = 35;
            r7[r0] = r15;
            r0 = 36;
            r7[r0] = r12;
            r58 = r12;
          case 1591:
            r12 = r57.filter;
            r12 = Reflect.apply(r12, r57, [r58]);
            r0 = 32;
            r7[r0] = r57;
            r0 = 33;
            r7[r0] = r15;
            r0 = 34;
            r7[r0] = r12;
            r19 = r12;
          case 1625:
            r8[14] = r19;
            r12 = r7[37];
            if (!(r12 === r26)) { block = 1750; continue; }
            r12 = r7[38];
            if (!(r12 === r49)) { block = 1750; continue; }
            r12 = r7[39];
            if (!(r12 === r22)) { block = 1750; continue; }
            r12 = r7[40];
            if (!(r12 === r43)) { block = 1750; continue; }
            r12 = r7[41];
            if (!(r12 === r52)) { block = 1750; continue; }
            r12 = r7[42];
            if (!(r12 === r51)) { block = 1750; continue; }
            r12 = r7[43];
            if (!(r12 === r56)) { block = 1750; continue; }
            r12 = r7[44];
            if (!(r12 === r55)) { block = 1750; continue; }
            r12 = r7[45];
            if (!(r12 === r38)) { block = 1750; continue; }
            r12 = r7[46];
            if (!(r12 === r21)) { block = 1750; continue; }
            r12 = r7[47];
            if (!(r12 === r53)) { block = 1750; continue; }
            r12 = r7[48];
            if (!(r12 === r50)) { block = 1750; continue; }
            r12 = r7[49];
            if (!(r12 === r31)) { block = 1750; continue; }
            r12 = r7[50];
            if (!(r12 === r33)) { block = 1750; continue; }
            r15 = r7[51];
            block = 1924; continue;
          case 1750:
            r12 = {api: null, items: null, deviceApis: null, deviceGroups: null, soleDeviceId: null, activeSessionId: null, activeDeviceId: null, onOpenSession: null, onCloseSession: null, archivedView: null, refreshDevice: null, refreshArchived: null, hideArchivedRow: null, restoreArchivedRow: null};
            r12.api = r22;
            r12.items = r55;
            r12.deviceApis = r52;
            r12.deviceGroups = r51;
            r12.soleDeviceId = r33;
            r12.activeSessionId = r49;
            r12.activeDeviceId = r26;
            r12.onOpenSession = r21;
            r12.onCloseSession = r38;
            r12.archivedView = r43;
            r12.refreshDevice = r50;
            r12.refreshArchived = r53;
            r12.hideArchivedRow = r56;
            r12.restoreArchivedRow = r31;
            r0 = 37;
            r7[r0] = r26;
            r0 = 38;
            r7[r0] = r49;
            r0 = 39;
            r7[r0] = r22;
            r0 = 40;
            r7[r0] = r43;
            r0 = 41;
            r7[r0] = r52;
            r0 = 42;
            r7[r0] = r51;
            r0 = 43;
            r7[r0] = r56;
            r0 = 44;
            r7[r0] = r55;
            r0 = 45;
            r7[r0] = r38;
            r0 = 46;
            r7[r0] = r21;
            r0 = 47;
            r7[r0] = r53;
            r0 = 48;
            r7[r0] = r50;
            r0 = 49;
            r7[r0] = r31;
            r0 = 50;
            r7[r0] = r33;
            r0 = 51;
            r7[r0] = r12;
            r15 = r12;
          case 1924:
            r12 = r5[23];
            r12 = Reflect.apply(r16, r1, [r12]);
            r12 = r12.useTabletSidebarActions;
            r15 = Reflect.apply(r12, r1, [r15]);
            r8[15] = r15;
            r12 = r7[52];
            if (!(r12 === r30)) { block = 1970; continue; }
            r12 = r7[53];
            if (!(r12 === r19)) { block = 1970; continue; }
            r31 = r7[54];
            block = 1999; continue;
          case 1970:
            r12 = make28717(r8);
            r0 = 52;
            r7[r0] = r30;
            r0 = 53;
            r7[r0] = r19;
            r0 = 54;
            r7[r0] = r12;
            r31 = r12;
          case 1999:
            r30 = r7[55];
            r12 = r15.reportActionFailure;
            if (!(r30 === r12)) { block = 2192; continue; }
            r30 = r7[56];
            r12 = r15.requireApiFor;
            if (!(r30 === r12)) { block = 2192; continue; }
            r30 = r7[57];
            r12 = r15.setBusy;
            if (!(r30 === r12)) { block = 2192; continue; }
            r30 = r7[58];
            r12 = r15.setClearingArchived;
            if (!(r30 === r12)) { block = 2192; continue; }
            r30 = r7[59];
            r12 = r15.setOptimisticArchived;
            if (!(r30 === r12)) { block = 2192; continue; }
            r30 = r7[60];
            r12 = r15.setOptimisticRemovedWorkspaces;
            if (!(r30 === r12)) { block = 2192; continue; }
            r12 = r7[61];
            if (!(r12 === r26)) { block = 2192; continue; }
            r12 = r7[62];
            if (!(r12 === r49)) { block = 2192; continue; }
            r12 = r7[63];
            if (!(r12 === r22)) { block = 2192; continue; }
            r12 = r7[64];
            if (!(r12 === r54)) { block = 2192; continue; }
            r12 = r7[65];
            if (!(r12 === r43)) { block = 2192; continue; }
            r12 = r7[66];
            if (!(r12 === r51)) { block = 2192; continue; }
            r12 = r7[67];
            if (!(r12 === r38)) { block = 2192; continue; }
            r12 = r7[68];
            if (!(r12 === r53)) { block = 2192; continue; }
            r12 = r7[69];
            if (!(r12 === r50)) { block = 2192; continue; }
            r12 = r7[70];
            if (!(r12 === r33)) { block = 2192; continue; }
            r12 = r7[71];
            if (!(r12 === r31)) { block = 2192; continue; }
            r30 = r7[72];
            block = 2471; continue;
          case 2192:
            r12 = {api: null, deviceGroups: null, soleDeviceId: null, activeSessionId: null, activeDeviceId: null, onCloseSession: null, archivedView: null, refreshDevice: null, refreshArchived: null, archivedDeviceApis: null, requireApiFor: null, reportActionFailure: null, setOptimisticArchived: null, setOptimisticRemovedWorkspaces: null, setBusy: null, setClearingArchived: null, hideArchivedForDevices: null};
            r12.api = r22;
            r12.deviceGroups = r51;
            r12.soleDeviceId = r33;
            r12.activeSessionId = r49;
            r12.activeDeviceId = r26;
            r12.onCloseSession = r38;
            r12.archivedView = r43;
            r12.refreshDevice = r50;
            r12.refreshArchived = r53;
            r12.archivedDeviceApis = r54;
            r55 = r15.requireApiFor;
            r12.requireApiFor = r55;
            r55 = r15.reportActionFailure;
            r12.reportActionFailure = r55;
            r55 = r15.setOptimisticArchived;
            r12.setOptimisticArchived = r55;
            r55 = r15.setOptimisticRemovedWorkspaces;
            r12.setOptimisticRemovedWorkspaces = r55;
            r55 = r15.setBusy;
            r12.setBusy = r55;
            r55 = r15.setClearingArchived;
            r12.setClearingArchived = r55;
            r12.hideArchivedForDevices = r31;
            r55 = r15.reportActionFailure;
            r0 = 55;
            r7[r0] = r55;
            r55 = r15.requireApiFor;
            r0 = 56;
            r7[r0] = r55;
            r55 = r15.setBusy;
            r0 = 57;
            r7[r0] = r55;
            r55 = r15.setClearingArchived;
            r0 = 58;
            r7[r0] = r55;
            r55 = r15.setOptimisticArchived;
            r0 = 59;
            r7[r0] = r55;
            r55 = r15.setOptimisticRemovedWorkspaces;
            r0 = 60;
            r7[r0] = r55;
            r0 = 61;
            r7[r0] = r26;
            r0 = 62;
            r7[r0] = r49;
            r0 = 63;
            r7[r0] = r22;
            r0 = 64;
            r7[r0] = r54;
            r0 = 65;
            r7[r0] = r43;
            r0 = 66;
            r7[r0] = r51;
            r0 = 67;
            r7[r0] = r38;
            r0 = 68;
            r7[r0] = r53;
            r0 = 69;
            r7[r0] = r50;
            r0 = 70;
            r7[r0] = r33;
            r0 = 71;
            r7[r0] = r31;
            r0 = 72;
            r7[r0] = r12;
            r30 = r12;
          case 2471:
            r12 = r5[24];
            r12 = Reflect.apply(r16, r1, [r12]);
            r12 = r12.useTabletSidebarBatchActions;
            r12 = Reflect.apply(r12, r1, [r30]);
            r8[16] = r12;
            if (r41) { block = 2547; continue; }
            r30 = r7[73];
            r31 = H.globalValue("Symbol");
            r18 = r31.for;
            r18 = Reflect.apply(r18, r31, [r48]);
            if (r30 === r18) { block = 2528; continue; }
            r30 = r7[73];
            block = 2542; continue;
          case 2528:
            r18 = [];
            r0 = 73;
            r7[r0] = r18;
            r30 = r18;
          case 2542:
            block = 2837; continue;
          case 2547:
            r31 = r7[74];
            r18 = r15.optimisticArchived;
            if (!(r31 === r18)) { block = 2642; continue; }
            r31 = r7[75];
            r18 = r15.optimisticPinned;
            if (!(r31 === r18)) { block = 2642; continue; }
            r31 = r7[76];
            r18 = r15.optimisticRemovedWorkspaces;
            if (!(r31 === r18)) { block = 2642; continue; }
            r31 = r7[77];
            r18 = r15.optimisticTitles;
            if (!(r31 === r18)) { block = 2642; continue; }
            r31 = r7[78];
            r18 = r15.optimisticWorkspaceNames;
            if (!(r31 === r18)) { block = 2642; continue; }
            r18 = r7[79];
            if (!(r18 === r41)) { block = 2642; continue; }
            r18 = r7[80];
            if (!(r18 === r33)) { block = 2642; continue; }
            r18 = r7[81];
            block = 2834; continue;
          case 2642:
            r31 = r7[82];
            if (!(r31 === r33)) { block = 2656; continue; }
            r48 = r7[83];
            block = 2678; continue;
          case 2656:
            r31 = make28718(r8);
            r0 = 82;
            r7[r0] = r33;
            r0 = 83;
            r7[r0] = r31;
            r48 = r31;
          case 2678:
            r31 = r41.map;
            r56 = Reflect.apply(r31, r41, [r48]);
            r31 = r5[22];
            r31 = Reflect.apply(r16, r1, [r31]);
            r55 = r31.applyDrawerOverrides;
            r63 = r15.optimisticArchived;
            r62 = r15.optimisticPinned;
            r61 = r15.optimisticTitles;
            r60 = r15.optimisticWorkspaceNames;
            r59 = r15.optimisticRemovedWorkspaces;
            r66 = void 0;
            r65 = r56;
            r64 = r33;
            r31 = Reflect.apply(r55, r66, [r65, r64, r63, r62, r61, r60, r59]);
            r48 = r15.optimisticArchived;
            r0 = 74;
            r7[r0] = r48;
            r48 = r15.optimisticPinned;
            r0 = 75;
            r7[r0] = r48;
            r48 = r15.optimisticRemovedWorkspaces;
            r0 = 76;
            r7[r0] = r48;
            r48 = r15.optimisticTitles;
            r0 = 77;
            r7[r0] = r48;
            r48 = r15.optimisticWorkspaceNames;
            r0 = 78;
            r7[r0] = r48;
            r0 = 79;
            r7[r0] = r41;
            r0 = 80;
            r7[r0] = r33;
            r0 = 81;
            r7[r0] = r31;
            r18 = r31;
          case 2834:
            r30 = r18;
          case 2837:
            r18 = r5[12];
            r18 = Reflect.apply(r16, r1, [r18]);
            r18 = r18.useDrawerGroups;
            r41 = Reflect.apply(r18, r1, [r30]);
            r18 = r7[84];
            if (!(r18 === r51)) { block = 2871; continue; }
            r31 = r7[85];
            block = 2899; continue;
          case 2871:
            r18 = r51;
            if (!(r18 == r3)) { block = 2882; continue; }
            r18 = [];
          case 2882:
            r0 = 84;
            r7[r0] = r51;
            r0 = 85;
            r7[r0] = r18;
            r31 = r18;
          case 2899:
            r30 = r7[86];
            r18 = r15.optimisticArchived;
            if (!(r30 === r18)) { block = 2986; continue; }
            r30 = r7[87];
            r18 = r15.optimisticPinned;
            if (!(r30 === r18)) { block = 2986; continue; }
            r30 = r7[88];
            r18 = r15.optimisticRemovedWorkspaces;
            if (!(r30 === r18)) { block = 2986; continue; }
            r30 = r7[89];
            r18 = r15.optimisticTitles;
            if (!(r30 === r18)) { block = 2986; continue; }
            r30 = r7[90];
            r18 = r15.optimisticWorkspaceNames;
            if (!(r30 === r18)) { block = 2986; continue; }
            r18 = r7[91];
            if (!(r18 === r31)) { block = 2986; continue; }
            r30 = r7[92];
            block = 3122; continue;
          case 2986:
            r18 = r5[22];
            r18 = Reflect.apply(r16, r1, [r18]);
            r54 = r18.applyDeviceOverrides;
            r64 = r15.optimisticArchived;
            r63 = r15.optimisticPinned;
            r62 = r15.optimisticTitles;
            r61 = r15.optimisticWorkspaceNames;
            r60 = r15.optimisticRemovedWorkspaces;
            r66 = void 0;
            r65 = r31;
            r18 = Reflect.apply(r54, r66, [r65, r64, r63, r62, r61, r60]);
            r33 = r15.optimisticArchived;
            r0 = 86;
            r7[r0] = r33;
            r33 = r15.optimisticPinned;
            r0 = 87;
            r7[r0] = r33;
            r33 = r15.optimisticRemovedWorkspaces;
            r0 = 88;
            r7[r0] = r33;
            r33 = r15.optimisticTitles;
            r0 = 89;
            r7[r0] = r33;
            r33 = r15.optimisticWorkspaceNames;
            r0 = 90;
            r7[r0] = r33;
            r0 = 91;
            r7[r0] = r31;
            r0 = 92;
            r7[r0] = r18;
            r30 = r18;
          case 3122:
            r18 = r5[12];
            r18 = Reflect.apply(r16, r1, [r18]);
            r18 = r18.useDrawerDeviceGroups;
            r18 = Reflect.apply(r18, r1, [r30]);
            r30 = r7[93];
            if (!(r30 === r22)) { block = 3164; continue; }
            r30 = r7[94];
            if (!(r30 === r52)) { block = 3164; continue; }
            r48 = r7[95];
            block = 3193; continue;
          case 3164:
            r30 = make28719(r8);
            r0 = 93;
            r7[r0] = r22;
            r0 = 94;
            r7[r0] = r52;
            r0 = 95;
            r7[r0] = r30;
            r48 = r30;
          case 3193:
            r8[17] = r48;
            r30 = r7[96];
            if (!(r30 === r26)) { block = 3250; continue; }
            r30 = r7[97];
            if (!(r30 === r49)) { block = 3250; continue; }
            r30 = r7[98];
            if (!(r30 === r22)) { block = 3250; continue; }
            r30 = r7[99];
            if (!(r30 === r52)) { block = 3250; continue; }
            r30 = r7[100];
            if (!(r30 === r51)) { block = 3250; continue; }
            r50 = r7[101];
            r33 = r7[102];
            block = 3483; continue;
          case 3250:
            r30 = r22;
            if (!r26) { block = 3278; continue; }
            r4 = r52 == r3;
            r31 = void 0;
            if (r4) { block = 3275; continue; }
            r53 = r52.get;
            r31 = Reflect.apply(r53, r52, [r26]);
          case 3275:
            r30 = r31;
          case 3278:
            r31 = void 0;
            if (!r49) { block = 3428; continue; }
            r31 = void 0;
            if (!r30) { block = 3428; continue; }
            if (!r26) { block = 3301; continue; }
            if (!(r30 === r22)) { block = 3353; continue; }
          case 3301:
            r53 = r5[25];
            r53 = Reflect.apply(r16, r1, [r53]);
            r53 = r53.getSessionStore;
            r54 = Reflect.apply(r53, r1, [r30]);
            r53 = r54.getSnapshot;
            r53 = Reflect.apply(r53, r54, []);
            r55 = r53.items;
            r54 = r55.find;
            r53 = make28722(r8);
            r53 = Reflect.apply(r54, r55, [r53]);
            block = 3425; continue;
          case 3353:
            r4 = r51 == r3;
            r54 = void 0;
            if (r4) { block = 3422; continue; }
            r56 = r51.find;
            r55 = make28720(r8);
            r55 = Reflect.apply(r56, r51, [r55]);
            r3 = r55 == r3;
            r54 = void 0;
            if (r3) { block = 3422; continue; }
            r57 = r55.groups;
            r56 = r57.flatMap;
            r55 = r6[11];
            r57 = Reflect.apply(r56, r57, [r55]);
            r56 = r57.find;
            r55 = make28721(r8);
            r54 = Reflect.apply(r56, r57, [r55]);
          case 3422:
            r53 = r54;
          case 3425:
            r31 = r53;
          case 3428:
            r0 = 96;
            r7[r0] = r26;
            r0 = 97;
            r7[r0] = r49;
            r0 = 98;
            r7[r0] = r22;
            r0 = 99;
            r7[r0] = r52;
            r0 = 100;
            r7[r0] = r51;
            r0 = 101;
            r7[r0] = r30;
            r0 = 102;
            r7[r0] = r31;
            r33 = r31;
            r50 = r30;
          case 3483:
            r31 = r26;
            if (r31) { block = 3493; continue; }
            r31 = "current";
          case 3493:
            r26 = r7[103];
            if (!(r26 === r50)) { block = 3531; continue; }
            r26 = r7[104];
            if (!(r26 === r49)) { block = 3531; continue; }
            r26 = r7[105];
            if (!(r26 === r33)) { block = 3531; continue; }
            r26 = r7[106];
            if (!(r26 === r31)) { block = 3531; continue; }
            r30 = r7[107];
            block = 3595; continue;
          case 3531:
            r26 = {api: null, deviceKey: null, sessionId: null, summary: null};
            r26.api = r50;
            r26.deviceKey = r31;
            r26.sessionId = r49;
            r26.summary = r33;
            r0 = 103;
            r7[r0] = r50;
            r0 = 104;
            r7[r0] = r49;
            r0 = 105;
            r7[r0] = r33;
            r0 = 106;
            r7[r0] = r31;
            r0 = 107;
            r7[r0] = r26;
            r30 = r26;
          case 3595:
            r26 = r5[26];
            r26 = Reflect.apply(r16, r1, [r26]);
            r26 = r26.useActiveSessionRead;
            r26 = Reflect.apply(r26, r1, [r30]);
            r25 = r25.useState;
            r25 = Reflect.apply(r25, r1, [r2]);
            r31 = r25;
            r26 = H.begin(r31);
            r25 = r31;
            step = H.next(r26); if (step) { r30 = step.value; } else { r26 = r30 = void 0; };
            r25 = r26;
            r2 = r25 === r1;
            r25 = void 0;
            if (r2) { block = 3653; continue; }
            r25 = r30;
          case 3653:
            r30 = void 0;
            if (r2) { block = 3683; continue; }
            step = H.next(r26); if (step) { r31 = step.value; } else { r26 = r31 = void 0; };
            r33 = r26;
            r3 = r33 === r1;
            r30 = void 0;
            r2 = r3;
            if (r3) { block = 3683; continue; }
            r30 = r31;
            r2 = r3;
          case 3683:
            r8[18] = r30;
            if (r2) { block = 3693; continue; }
            H.close(r26, false);
          case 3693:
            r26 = r7[108];
            if (!(r26 === r43)) { block = 3731; continue; }
            r26 = r7[109];
            if (!(r26 === r29)) { block = 3731; continue; }
            r26 = r7[110];
            if (!(r26 === r28)) { block = 3731; continue; }
            r26 = r7[111];
            if (!(r26 === r27)) { block = 3731; continue; }
            r33 = r7[112];
            block = 3774; continue;
          case 3731:
            r26 = make28723(r8);
            r0 = 108;
            r7[r0] = r43;
            r0 = 109;
            r7[r0] = r29;
            r0 = 110;
            r7[r0] = r28;
            r0 = 111;
            r7[r0] = r27;
            r0 = 112;
            r7[r0] = r26;
            r33 = r26;
          case 3774:
            r43 = r43;
            if (r24) { block = 3783; continue; }
            r24 = r25;
          case 3783:
            r32 = r24;
            r13 = 0;
            if (!r10) { block = 3806; continue; }
            r10 = r5[16];
            r10 = Reflect.apply(r16, r1, [r10]);
            r13 = r10.DUO_CORNER_INSET;
          case 3806:
            r10 = r7[113];
            if (!(r10 === r14)) { block = 3828; continue; }
            r10 = r7[114];
            if (!(r10 === r13)) { block = 3828; continue; }
            r25 = r7[115];
            block = 3866; continue;
          case 3828:
            r10 = {paddingTop: null, paddingLeft: null};
            r10.paddingTop = r14;
            r10.paddingLeft = r13;
            r0 = 113;
            r7[r0] = r14;
            r0 = 114;
            r7[r0] = r13;
            r0 = 115;
            r7[r0] = r10;
            r25 = r10;
          case 3866:
            r13 = r7[116];
            r10 = r23.sidebarBackground;
            if (!(r13 === r10)) { block = 3886; continue; }
            r24 = r7[117];
            block = 3925; continue;
          case 3886:
            r10 = {backgroundColor: null};
            r13 = r23.sidebarBackground;
            r10.backgroundColor = r13;
            r13 = r23.sidebarBackground;
            r0 = 116;
            r7[r0] = r13;
            r0 = 117;
            r7[r0] = r10;
            r24 = r10;
          case 3925:
            r10 = r7[118];
            if (!(r10 === r9)) { block = 3947; continue; }
            r10 = r7[119];
            if (!(r10 === r11)) { block = 3947; continue; }
            r14 = r7[120];
            block = 4006; continue;
          case 3947:
            if (r9) { block = 3962; continue; }
            r10 = {width: null};
            r10.width = r11;
            block = 3982; continue;
          case 3962:
            r13 = r5[27];
            r13 = Reflect.apply(r16, r1, [r13]);
            r13 = r13.styles;
            r10 = r13.rootCollapsed;
          case 3982:
            r0 = 118;
            r7[r0] = r9;
            r0 = 119;
            r7[r0] = r11;
            r0 = 120;
            r7[r0] = r10;
            r14 = r10;
          case 4006:
            r10 = r7[121];
            if (!(r10 === r25)) { block = 4036; continue; }
            r10 = r7[122];
            if (!(r10 === r24)) { block = 4036; continue; }
            r10 = r7[123];
            if (!(r10 === r14)) { block = 4036; continue; }
            r10 = r7[124];
            block = 4107; continue;
          case 4036:
            r13 = r5[27];
            r13 = Reflect.apply(r16, r1, [r13]);
            r13 = r13.styles;
            r26 = r13.root;
            r13 = [];
            r13[0] = r26;
            r13[1] = r25;
            r13[2] = r24;
            r13[3] = r14;
            r0 = 121;
            r7[r0] = r25;
            r0 = 122;
            r7[r0] = r24;
            r0 = 123;
            r7[r0] = r14;
            r0 = 124;
            r7[r0] = r13;
            r10 = r13;
          case 4107:
            r24 = r9;
            if (!r24) { block = 4133; continue; }
            r13 = r5[27];
            r13 = Reflect.apply(r16, r1, [r13]);
            r13 = r13.styles;
            r24 = r13.drawerHidden;
          case 4133:
            r13 = r7[125];
            if (!(r13 === r24)) { block = 4147; continue; }
            r14 = r7[126];
            block = 4196; continue;
          case 4147:
            r13 = r5[27];
            r13 = Reflect.apply(r16, r1, [r13]);
            r13 = r13.styles;
            r25 = r13.drawerFill;
            r13 = [];
            r13[0] = r25;
            r13[1] = r24;
            r0 = 125;
            r7[r0] = r24;
            r0 = 126;
            r7[r0] = r13;
            r14 = r13;
          case 4196:
            r13 = "auto";
            if (!r9) { block = 4207; continue; }
            r13 = "none";
          case 4207:
            r2 = !r9;
            r9 = r7[127];
            if (!(r9 === r22)) { block = 4240; continue; }
            r9 = r7[128];
            if (!(r9 === r48)) { block = 4240; continue; }
            r9 = r7[129];
            if (!(r9 === r43)) { block = 4240; continue; }
            r31 = r7[130];
            block = 4276; continue;
          case 4240:
            r9 = make28724(r8);
            r0 = 127;
            r7[r0] = r22;
            r0 = 128;
            r7[r0] = r48;
            r0 = 129;
            r7[r0] = r43;
            r0 = 130;
            r7[r0] = r9;
            r31 = r9;
          case 4276:
            r9 = r7[131];
            if (!(r9 === r43)) { block = 4298; continue; }
            r9 = r7[132];
            if (!(r9 === r21)) { block = 4298; continue; }
            r30 = r7[133];
            block = 4327; continue;
          case 4298:
            r9 = make28725(r8);
            r0 = 131;
            r7[r0] = r43;
            r0 = 132;
            r7[r0] = r21;
            r0 = 133;
            r7[r0] = r9;
            r30 = r9;
          case 4327:
            r9 = r7[134];
            if (!(r9 === r15)) { block = 4357; continue; }
            r29 = r7[135];
            r28 = r7[136];
            r27 = r7[137];
            r26 = r7[138];
            r25 = r7[139];
            block = 4439; continue;
          case 4357:
            r9 = make28726(r8);
            r21 = make28727(r8);
            r22 = make28728(r8);
            r24 = make28729(r8);
            r50 = make28730(r8);
            r0 = 134;
            r7[r0] = r15;
            r0 = 135;
            r7[r0] = r9;
            r0 = 136;
            r7[r0] = r21;
            r0 = 137;
            r7[r0] = r22;
            r0 = 138;
            r7[r0] = r24;
            r0 = 139;
            r7[r0] = r50;
            r25 = r50;
            r26 = r24;
            r27 = r22;
            r28 = r21;
            r29 = r9;
          case 4439:
            r9 = r7[140];
            if (!(r9 === r20)) { block = 4453; continue; }
            r24 = r7[141];
            block = 4475; continue;
          case 4453:
            r9 = make28731(r8);
            r0 = 140;
            r7[r0] = r20;
            r0 = 141;
            r7[r0] = r9;
            r24 = r9;
          case 4475:
            r9 = r7[142];
            if (!(r9 === r12)) { block = 4489; continue; }
            r22 = r7[143];
            block = 4511; continue;
          case 4489:
            r9 = make28732(r8);
            r0 = 142;
            r7[r0] = r12;
            r0 = 143;
            r7[r0] = r9;
            r22 = r9;
          case 4511:
            r9 = r7[144];
            if (!(r9 === r15)) { block = 4529; continue; }
            r21 = r7[145];
            r20 = r7[146];
            block = 4566; continue;
          case 4529:
            r9 = make28733(r8);
            r12 = make28734(r8);
            r0 = 144;
            r7[r0] = r15;
            r0 = 145;
            r7[r0] = r9;
            r0 = 146;
            r7[r0] = r12;
            r20 = r12;
            r21 = r9;
          case 4566:
            r12 = r7[147];
            r9 = r15.clearingArchived;
            if (!(r12 === r9)) { block = 4913; continue; }
            r9 = r7[148];
            if (!(r9 === r49)) { block = 4913; continue; }
            r9 = r7[149];
            if (!(r9 === r48)) { block = 4913; continue; }
            r9 = r7[150];
            if (!(r9 === r47)) { block = 4913; continue; }
            r9 = r7[151];
            if (!(r9 === r46)) { block = 4913; continue; }
            r9 = r7[152];
            if (!(r9 === r45)) { block = 4913; continue; }
            r9 = r7[153];
            if (!(r9 === r44)) { block = 4913; continue; }
            r9 = r7[154];
            if (!(r9 === r43)) { block = 4913; continue; }
            r9 = r7[155];
            if (!(r9 === r42)) { block = 4913; continue; }
            r9 = r7[156];
            if (!(r9 === r41)) { block = 4913; continue; }
            r9 = r7[157];
            if (!(r9 === r40)) { block = 4913; continue; }
            r9 = r7[158];
            if (!(r9 === r39)) { block = 4913; continue; }
            r9 = r7[159];
            if (!(r9 === r38)) { block = 4913; continue; }
            r9 = r7[160];
            if (!(r9 === r37)) { block = 4913; continue; }
            r9 = r7[161];
            if (!(r9 === r36)) { block = 4913; continue; }
            r9 = r7[162];
            if (!(r9 === r35)) { block = 4913; continue; }
            r9 = r7[163];
            if (!(r9 === r34)) { block = 4913; continue; }
            r9 = r7[164];
            if (!(r9 === r33)) { block = 4913; continue; }
            r9 = r7[165];
            if (!(r9 === r32)) { block = 4913; continue; }
            r9 = r7[166];
            if (!(r9 === r2)) { block = 4913; continue; }
            r9 = r7[167];
            if (!(r9 === r31)) { block = 4913; continue; }
            r9 = r7[168];
            if (!(r9 === r30)) { block = 4913; continue; }
            r9 = r7[169];
            if (!(r9 === r29)) { block = 4913; continue; }
            r9 = r7[170];
            if (!(r9 === r28)) { block = 4913; continue; }
            r9 = r7[171];
            if (!(r9 === r27)) { block = 4913; continue; }
            r9 = r7[172];
            if (!(r9 === r26)) { block = 4913; continue; }
            r9 = r7[173];
            if (!(r9 === r25)) { block = 4913; continue; }
            r9 = r7[174];
            if (!(r9 === r24)) { block = 4913; continue; }
            r9 = r7[175];
            if (!(r9 === r22)) { block = 4913; continue; }
            r9 = r7[176];
            if (!(r9 === r21)) { block = 4913; continue; }
            r9 = r7[177];
            if (!(r9 === r20)) { block = 4913; continue; }
            r9 = r7[178];
            if (!(r9 === r19)) { block = 4913; continue; }
            r9 = r7[179];
            if (!(r9 === r18)) { block = 4913; continue; }
            r9 = r7[180];
            if (!(r9 === r11)) { block = 4913; continue; }
            r12 = r7[181];
            block = 5368; continue;
          case 4913:
            r9 = r6[6];
            r51 = r9.jsx;
            r9 = r5[30];
            r9 = Reflect.apply(r16, r1, [r9]);
            r50 = r9.SideDrawer;
            r9 = {visible: true, live: null, groups: null, deviceGroups: null, activeSessionId: null, loading: null, deviceLoading: null, deviceApiFor: null, onRefresh: null, refreshing: null, onReorderDevice: null, onReorderWorkspace: null, onReorderSession: null, onSessionRead: null, onOpenSession: null, onNewInWorkspace: null, onGoHome: null, onAddWorkspace: null, onRenameSession: null, onForkSession: null, onArchiveSession: null, onTogglePinSession: null, onUnarchiveSession: null, archivedView: null, archivedSessions: null, archivedLoading: null, archivedReadFailed: null, archivedHasMore: null, archivedLoadingMore: null, onLoadMoreArchived: null, onToggleArchivedView: null, onClearArchivedSessions: null, clearingArchived: null, onRenameWorkspace: null, onDeleteWorkspace: null, docked: true, panelWidth: null};
            r9.live = r2;
            r9.groups = r41;
            r9.deviceGroups = r18;
            r9.activeSessionId = r49;
            r9.loading = r40;
            r9.deviceLoading = r42;
            r9.deviceApiFor = r48;
            r9.onRefresh = r33;
            r9.refreshing = r32;
            r9.onReorderDevice = r36;
            r9.onReorderWorkspace = r34;
            r9.onReorderSession = r35;
            r9.onSessionRead = r31;
            r9.onOpenSession = r30;
            r9.onNewInWorkspace = r37;
            r9.onGoHome = r38;
            r9.onAddWorkspace = r39;
            r9.onRenameSession = r29;
            r9.onForkSession = r28;
            r9.onArchiveSession = r27;
            r9.onTogglePinSession = r26;
            r9.onUnarchiveSession = r25;
            r9.archivedView = r43;
            r9.archivedSessions = r19;
            r9.archivedLoading = r46;
            r9.archivedReadFailed = r44;
            r9.archivedHasMore = r47;
            r9.archivedLoadingMore = r45;
            r9.onLoadMoreArchived = r24;
            r52 = r5[18];
            r52 = Reflect.apply(r16, r1, [r52]);
            r52 = r52.toggleArchivedView;
            r9.onToggleArchivedView = r52;
            r9.onClearArchivedSessions = r22;
            r52 = r15.clearingArchived;
            r9.clearingArchived = r52;
            r9.onRenameWorkspace = r21;
            r9.onDeleteWorkspace = r20;
            r9.panelWidth = r11;
            r9 = Reflect.apply(r51, r1, [r50, r9]);
            r50 = r15.clearingArchived;
            r0 = 147;
            r7[r0] = r50;
            r0 = 148;
            r7[r0] = r49;
            r0 = 149;
            r7[r0] = r48;
            r0 = 150;
            r7[r0] = r47;
            r0 = 151;
            r7[r0] = r46;
            r0 = 152;
            r7[r0] = r45;
            r0 = 153;
            r7[r0] = r44;
            r0 = 154;
            r7[r0] = r43;
            r0 = 155;
            r7[r0] = r42;
            r0 = 156;
            r7[r0] = r41;
            r0 = 157;
            r7[r0] = r40;
            r0 = 158;
            r7[r0] = r39;
            r0 = 159;
            r7[r0] = r38;
            r0 = 160;
            r7[r0] = r37;
            r0 = 161;
            r7[r0] = r36;
            r0 = 162;
            r7[r0] = r35;
            r0 = 163;
            r7[r0] = r34;
            r0 = 164;
            r7[r0] = r33;
            r0 = 165;
            r7[r0] = r32;
            r0 = 166;
            r7[r0] = r2;
            r0 = 167;
            r7[r0] = r31;
            r0 = 168;
            r7[r0] = r30;
            r0 = 169;
            r7[r0] = r29;
            r0 = 170;
            r7[r0] = r28;
            r0 = 171;
            r7[r0] = r27;
            r0 = 172;
            r7[r0] = r26;
            r0 = 173;
            r7[r0] = r25;
            r0 = 174;
            r7[r0] = r24;
            r0 = 175;
            r7[r0] = r22;
            r0 = 176;
            r7[r0] = r21;
            r0 = 177;
            r7[r0] = r20;
            r0 = 178;
            r7[r0] = r19;
            r0 = 179;
            r7[r0] = r18;
            r0 = 180;
            r7[r0] = r11;
            r0 = 181;
            r7[r0] = r9;
            r12 = r9;
          case 5368:
            r9 = r7[182];
            if (!(r9 === r14)) { block = 5398; continue; }
            r9 = r7[183];
            if (!(r9 === r13)) { block = 5398; continue; }
            r9 = r7[184];
            if (!(r9 === r12)) { block = 5398; continue; }
            r9 = r7[185];
            block = 5475; continue;
          case 5398:
            r11 = r6[6];
            r19 = r11.jsx;
            r11 = r6[3];
            r18 = r11.View;
            r11 = {style: null, pointerEvents: null, children: null};
            r11.style = r14;
            r11.pointerEvents = r13;
            r11.children = r12;
            r11 = Reflect.apply(r19, r1, [r18, r11]);
            r0 = 182;
            r7[r0] = r14;
            r0 = 183;
            r7[r0] = r13;
            r0 = 184;
            r7[r0] = r12;
            r0 = 185;
            r7[r0] = r11;
            r9 = r11;
          case 5475:
            r18 = r15.renameOpen;
            r12 = r7[186];
            r11 = r15.renameWorkspaceTarget;
            if (!(r12 === r11)) { block = 5509; continue; }
            r11 = r7[187];
            if (!(r11 === r17)) { block = 5509; continue; }
            r14 = r7[188];
            block = 5568; continue;
          case 5509:
            r11 = r15.renameWorkspaceTarget;
            if (r11) { block = 5529; continue; }
            r11 = "drawer.rename.titleSession";
            r11 = Reflect.apply(r17, r1, [r11]);
            block = 5538; continue;
          case 5529:
            r12 = "drawer.rename.titleWorkspace";
            r11 = Reflect.apply(r17, r1, [r12]);
          case 5538:
            r12 = r15.renameWorkspaceTarget;
            r0 = 186;
            r7[r0] = r12;
            r0 = 187;
            r7[r0] = r17;
            r0 = 188;
            r7[r0] = r11;
            r14 = r11;
          case 5568:
            r11 = r7[189];
            if (!(r11 === r15)) { block = 5582; continue; }
            r13 = r7[190];
            block = 5604; continue;
          case 5582:
            r8 = make28735(r8);
            r0 = 189;
            r7[r0] = r15;
            r0 = 190;
            r7[r0] = r8;
            r13 = r8;
          case 5604:
            r11 = r7[191];
            r8 = r23.inputBg;
            if (!(r11 === r8)) { block = 5637; continue; }
            r11 = r7[192];
            r8 = r23.text;
            if (!(r11 === r8)) { block = 5637; continue; }
            r19 = r7[193];
            block = 5729; continue;
          case 5637:
            r8 = r5[27];
            r8 = Reflect.apply(r16, r1, [r8]);
            r8 = r8.styles;
            r11 = r8.renameInput;
            r8 = [];
            r8[0] = r11;
            r11 = {backgroundColor: null, color: null};
            r12 = r23.inputBg;
            r11.backgroundColor = r12;
            r12 = r23.text;
            r11.color = r12;
            r8[1] = r11;
            r11 = r23.inputBg;
            r0 = 191;
            r7[r0] = r11;
            r11 = r23.text;
            r0 = 192;
            r7[r0] = r11;
            r0 = 193;
            r7[r0] = r8;
            r19 = r8;
          case 5729:
            r24 = r15.renameText;
            r22 = r15.setRenameText;
            r8 = r7[194];
            if (!(r8 === r17)) { block = 5755; continue; }
            r11 = r7[195];
            block = 5781; continue;
          case 5755:
            r8 = "drawer.rename.placeholder";
            r8 = Reflect.apply(r17, r1, [r8]);
            r0 = 194;
            r7[r0] = r17;
            r0 = 195;
            r7[r0] = r8;
            r11 = r8;
          case 5781:
            r12 = r7[196];
            r8 = r15.renameText;
            if (!(r12 === r8)) { block = 5844; continue; }
            r12 = r7[197];
            r8 = r15.setRenameText;
            if (!(r12 === r8)) { block = 5844; continue; }
            r12 = r7[198];
            r8 = r23.placeholder;
            if (!(r12 === r8)) { block = 5844; continue; }
            r8 = r7[199];
            if (!(r8 === r19)) { block = 5844; continue; }
            r8 = r7[200];
            if (!(r8 === r11)) { block = 5844; continue; }
            r12 = r7[201];
            block = 5965; continue;
          case 5844:
            r8 = r6[6];
            r21 = r8.jsx;
            r8 = r6[4];
            r20 = r8.default;
            r8 = {style: null, value: null, onChangeText: null, autoFocus: true, maxLength: 120, placeholder: null, placeholderTextColor: null};
            r8.style = r19;
            r8.value = r24;
            r8.onChangeText = r22;
            r8.placeholder = r11;
            r22 = r23.placeholder;
            r8.placeholderTextColor = r22;
            r8 = Reflect.apply(r21, r1, [r20, r8]);
            r20 = r15.renameText;
            r0 = 196;
            r7[r0] = r20;
            r20 = r15.setRenameText;
            r0 = 197;
            r7[r0] = r20;
            r20 = r23.placeholder;
            r0 = 198;
            r7[r0] = r20;
            r0 = 199;
            r7[r0] = r19;
            r0 = 200;
            r7[r0] = r11;
            r0 = 201;
            r7[r0] = r8;
            r12 = r8;
          case 5965:
            r11 = r7[202];
            r8 = r23.menuBorder;
            if (!(r11 === r8)) { block = 5985; continue; }
            r20 = r7[203];
            block = 6056; continue;
          case 5985:
            r8 = r5[27];
            r8 = Reflect.apply(r16, r1, [r8]);
            r8 = r8.styles;
            r11 = r8.renameGhost;
            r8 = [];
            r8[0] = r11;
            r11 = {backgroundColor: null};
            r19 = r23.menuBorder;
            r11.backgroundColor = r19;
            r8[1] = r11;
            r11 = r23.menuBorder;
            r0 = 202;
            r7[r0] = r11;
            r0 = 203;
            r7[r0] = r8;
            r20 = r8;
          case 6056:
            r25 = r15.busy;
            r24 = r15.closeRename;
            r11 = r7[204];
            r8 = r23.textSecondary;
            if (!(r11 === r8)) { block = 6086; continue; }
            r21 = r7[205];
            block = 6155; continue;
          case 6086:
            r8 = r5[27];
            r8 = Reflect.apply(r16, r1, [r8]);
            r8 = r8.styles;
            r11 = r8.renameGhostText;
            r8 = [];
            r8[0] = r11;
            r11 = {color: null};
            r19 = r23.textSecondary;
            r11.color = r19;
            r8[1] = r11;
            r11 = r23.textSecondary;
            r0 = 204;
            r7[r0] = r11;
            r0 = 205;
            r7[r0] = r8;
            r21 = r8;
          case 6155:
            r8 = r7[206];
            if (!(r8 === r17)) { block = 6169; continue; }
            r19 = r7[207];
            block = 6195; continue;
          case 6169:
            r8 = "common.cancel";
            r8 = Reflect.apply(r17, r1, [r8]);
            r0 = 206;
            r7[r0] = r17;
            r0 = 207;
            r7[r0] = r8;
            r19 = r8;
          case 6195:
            r8 = r7[208];
            if (!(r8 === r21)) { block = 6217; continue; }
            r8 = r7[209];
            if (!(r8 === r19)) { block = 6217; continue; }
            r11 = r7[210];
            block = 6279; continue;
          case 6217:
            r8 = r6[6];
            r26 = r8.jsx;
            r8 = r6[5];
            r22 = r8.default;
            r8 = {style: null, children: null};
            r8.style = r21;
            r8.children = r19;
            r8 = Reflect.apply(r26, r1, [r22, r8]);
            r0 = 208;
            r7[r0] = r21;
            r0 = 209;
            r7[r0] = r19;
            r0 = 210;
            r7[r0] = r8;
            r11 = r8;
          case 6279:
            r19 = r7[211];
            r8 = r15.busy;
            if (!(r19 === r8)) { block = 6328; continue; }
            r19 = r7[212];
            r8 = r15.closeRename;
            if (!(r19 === r8)) { block = 6328; continue; }
            r8 = r7[213];
            if (!(r8 === r20)) { block = 6328; continue; }
            r8 = r7[214];
            if (!(r8 === r11)) { block = 6328; continue; }
            r19 = r7[215];
            block = 6428; continue;
          case 6328:
            r8 = r6[6];
            r22 = r8.jsx;
            r8 = r6[3];
            r21 = r8.TouchableOpacity;
            r8 = {style: null, disabled: null, onPress: null, children: null};
            r8.style = r20;
            r8.disabled = r25;
            r8.onPress = r24;
            r8.children = r11;
            r8 = Reflect.apply(r22, r1, [r21, r8]);
            r21 = r15.busy;
            r0 = 211;
            r7[r0] = r21;
            r21 = r15.closeRename;
            r0 = 212;
            r7[r0] = r21;
            r0 = 213;
            r7[r0] = r20;
            r0 = 214;
            r7[r0] = r11;
            r0 = 215;
            r7[r0] = r8;
            r19 = r8;
          case 6428:
            r11 = r7[216];
            r8 = r23.primary;
            if (!(r11 === r8)) { block = 6447; continue; }
            r20 = r7[217];
            block = 6484; continue;
          case 6447:
            r8 = {backgroundColor: null};
            r11 = r23.primary;
            r8.backgroundColor = r11;
            r11 = r23.primary;
            r0 = 216;
            r7[r0] = r11;
            r0 = 217;
            r7[r0] = r8;
            r20 = r8;
          case 6484:
            r11 = r7[218];
            r8 = r15.busy;
            if (!(r11 === r8)) { block = 6517; continue; }
            r11 = r7[219];
            r8 = r15.renameText;
            if (!(r11 === r8)) { block = 6517; continue; }
            r11 = r7[220];
            block = 6601; continue;
          case 6517:
            r21 = r15.renameText;
            r8 = r21.trim;
            r21 = Reflect.apply(r8, r21, []);
            r8 = !r21;
            if (!r21) { block = 6543; continue; }
            r8 = r15.busy;
          case 6543:
            if (!r8) { block = 6566; continue; }
            r21 = r5[27];
            r21 = Reflect.apply(r16, r1, [r21]);
            r21 = r21.styles;
            r8 = r21.saveBtnDisabled;
          case 6566:
            r21 = r15.busy;
            r0 = 218;
            r7[r0] = r21;
            r21 = r15.renameText;
            r0 = 219;
            r7[r0] = r21;
            r0 = 220;
            r7[r0] = r8;
            r11 = r8;
          case 6601:
            r8 = r7[221];
            if (!(r8 === r20)) { block = 6623; continue; }
            r8 = r7[222];
            if (!(r8 === r11)) { block = 6623; continue; }
            r22 = r7[223];
            block = 6683; continue;
          case 6623:
            r8 = r5[27];
            r8 = Reflect.apply(r16, r1, [r8]);
            r8 = r8.styles;
            r21 = r8.renamePrimary;
            r8 = [];
            r8[0] = r21;
            r8[1] = r20;
            r8[2] = r11;
            r0 = 221;
            r7[r0] = r20;
            r0 = 222;
            r7[r0] = r11;
            r0 = 223;
            r7[r0] = r8;
            r22 = r8;
          case 6683:
            r11 = r7[224];
            r8 = r15.busy;
            if (!(r11 === r8)) { block = 6716; continue; }
            r11 = r7[225];
            r8 = r15.renameText;
            if (!(r11 === r8)) { block = 6716; continue; }
            r21 = r7[226];
            block = 6777; continue;
          case 6716:
            r11 = r15.renameText;
            r8 = r11.trim;
            r11 = Reflect.apply(r8, r11, []);
            r8 = !r11;
            if (!r11) { block = 6742; continue; }
            r8 = r15.busy;
          case 6742:
            r11 = r15.busy;
            r0 = 224;
            r7[r0] = r11;
            r11 = r15.renameText;
            r0 = 225;
            r7[r0] = r11;
            r0 = 226;
            r7[r0] = r8;
            r21 = r8;
          case 6777:
            r8 = r15.renameWorkspaceTarget;
            if (r8) { block = 6794; continue; }
            r20 = r15.doRename;
            block = 6800; continue;
          case 6794:
            r20 = r15.doWorkspaceRename;
          case 6800:
            r11 = r7[227];
            r8 = r15.busy;
            if (!(r11 === r8)) { block = 6844; continue; }
            r11 = r7[228];
            r8 = r23.white;
            if (!(r11 === r8)) { block = 6844; continue; }
            r8 = r7[229];
            if (!(r8 === r17)) { block = 6844; continue; }
            r11 = r7[230];
            block = 7042; continue;
          case 6844:
            r8 = r15.busy;
            r24 = r6[6];
            r26 = r24.jsx;
            if (r8) { block = 6949; continue; }
            r8 = r6[5];
            r24 = r8.default;
            r8 = {style: null, children: null};
            r25 = r5[27];
            r25 = Reflect.apply(r16, r1, [r25]);
            r25 = r25.styles;
            r27 = r25.renamePrimaryText;
            r25 = [];
            r25[0] = r27;
            r27 = {color: null};
            r28 = r23.white;
            r27.color = r28;
            r25[1] = r27;
            r8.style = r25;
            r25 = "common.save";
            r25 = Reflect.apply(r17, r1, [r25]);
            r8.children = r25;
            r8 = Reflect.apply(r26, r1, [r24, r8]);
            block = 7000; continue;
          case 6949:
            r24 = r6[3];
            r25 = r24.ActivityIndicator;
            r24 = {color: null, size: "small"};
            r27 = r5[31];
            r27 = Reflect.apply(r16, r1, [r27]);
            r27 = r27.ink;
            r27 = r27.onDark;
            r24.color = r27;
            r8 = Reflect.apply(r26, r1, [r25, r24]);
          case 7000:
            r24 = r15.busy;
            r0 = 227;
            r7[r0] = r24;
            r23 = r23.white;
            r0 = 228;
            r7[r0] = r23;
            r0 = 229;
            r7[r0] = r17;
            r0 = 230;
            r7[r0] = r8;
            r11 = r8;
          case 7042:
            r8 = r7[231];
            if (!(r8 === r22)) { block = 7080; continue; }
            r8 = r7[232];
            if (!(r8 === r21)) { block = 7080; continue; }
            r8 = r7[233];
            if (!(r8 === r20)) { block = 7080; continue; }
            r8 = r7[234];
            if (!(r8 === r11)) { block = 7080; continue; }
            r17 = r7[235];
            block = 7169; continue;
          case 7080:
            r8 = r6[6];
            r24 = r8.jsx;
            r8 = r6[3];
            r23 = r8.TouchableOpacity;
            r8 = {style: null, disabled: null, onPress: null, children: null};
            r8.style = r22;
            r8.disabled = r21;
            r8.onPress = r20;
            r8.children = r11;
            r8 = Reflect.apply(r24, r1, [r23, r8]);
            r0 = 231;
            r7[r0] = r22;
            r0 = 232;
            r7[r0] = r21;
            r0 = 233;
            r7[r0] = r20;
            r0 = 234;
            r7[r0] = r11;
            r0 = 235;
            r7[r0] = r8;
            r17 = r8;
          case 7169:
            r8 = r7[236];
            if (!(r8 === r19)) { block = 7191; continue; }
            r8 = r7[237];
            if (!(r8 === r17)) { block = 7191; continue; }
            r11 = r7[238];
            block = 7285; continue;
          case 7191:
            r8 = r6[6];
            r21 = r8.jsxs;
            r8 = r6[3];
            r20 = r8.View;
            r8 = {style: null, children: null};
            r22 = r5[27];
            r22 = Reflect.apply(r16, r1, [r22]);
            r22 = r22.styles;
            r22 = r22.renameActions;
            r8.style = r22;
            r22 = [];
            r22[0] = r19;
            r22[1] = r17;
            r8.children = r22;
            r8 = Reflect.apply(r21, r1, [r20, r8]);
            r0 = 236;
            r7[r0] = r19;
            r0 = 237;
            r7[r0] = r17;
            r0 = 238;
            r7[r0] = r8;
            r11 = r8;
          case 7285:
            r17 = r7[239];
            r8 = r15.renameOpen;
            if (!(r17 === r8)) { block = 7337; continue; }
            r8 = r7[240];
            if (!(r8 === r14)) { block = 7337; continue; }
            r8 = r7[241];
            if (!(r8 === r13)) { block = 7337; continue; }
            r8 = r7[242];
            if (!(r8 === r12)) { block = 7337; continue; }
            r8 = r7[243];
            if (!(r8 === r11)) { block = 7337; continue; }
            r8 = r7[244];
            block = 7456; continue;
          case 7337:
            r17 = r6[6];
            r17 = r17.jsxs;
            r5 = r5[32];
            r5 = Reflect.apply(r16, r1, [r5]);
            r16 = r5.BottomMenuModal;
            r5 = {visible: null, title: null, onCancel: null, children: null};
            r5.visible = r18;
            r5.title = r14;
            r5.onCancel = r13;
            r18 = [];
            r18[0] = r12;
            r18[1] = r11;
            r5.children = r18;
            r5 = Reflect.apply(r17, r1, [r16, r5]);
            r15 = r15.renameOpen;
            r0 = 239;
            r7[r0] = r15;
            r0 = 240;
            r7[r0] = r14;
            r0 = 241;
            r7[r0] = r13;
            r0 = 242;
            r7[r0] = r12;
            r0 = 243;
            r7[r0] = r11;
            r0 = 244;
            r7[r0] = r5;
            r8 = r5;
          case 7456:
            r5 = r7[245];
            if (!(r5 === r10)) { block = 7486; continue; }
            r5 = r7[246];
            if (!(r5 === r9)) { block = 7486; continue; }
            r5 = r7[247];
            if (!(r5 === r8)) { block = 7486; continue; }
            r5 = r7[248];
            block = 7567; continue;
          case 7486:
            r11 = r6[6];
            r12 = r11.jsxs;
            r6 = r6[3];
            r11 = r6.View;
            r6 = {style: null, children: null};
            r6.style = r10;
            r13 = [];
            r13[0] = r9;
            r13[1] = r8;
            r6.children = r13;
            r6 = Reflect.apply(r12, r1, [r11, r6]);
            r0 = 245;
            r7[r0] = r10;
            r0 = 246;
            r7[r0] = r9;
            r0 = 247;
            r7[r0] = r8;
            r0 = 248;
            r7[r0] = r6;
            r5 = r6;
          case 7567:
            return r5;
        }
      }
    }, env);
  }

  // F28714 · t16
  function make28714(env) {
    return H.capture(function t16(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[17];
      const value4 = value(value3);
      const get_refreshSidebar = value4.refreshSidebar;
      const value5 = env[8];
      return get_refreshSidebar(value5, "target", arg1);
    }, env);
  }

  // F28715 · t17
  function make28715(env) {
    return H.capture(function t17(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[19];
      const value4 = value(value3);
      const get_reportError = value4.reportError;
      const global_Error = H.globalValue("Error");
      const value5 = env[5];
      const value6 = {message: null};
      const value7 = value2[20];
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

  // F28716 · _t
  function make28716(env) {
    return H.capture(function _t(arg1) {
      const value = env[12];
      const get_has = value.has;
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[22];
      const value5 = value2(value4);
      const get_drawerSessionKey = value5.drawerSessionKey;
      const get_deviceId = arg1.deviceId;
      const get_sessionId = arg1.sessionId;
      const value6 = get_drawerSessionKey(get_deviceId, get_sessionId);
      const value7 = Reflect.apply(get_has, value, [value6]);
      return !value7;
    }, env);
  }

  // F28717 · t21
  function make28717(env) {
    return H.capture(function t21(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r3 = H.scope(null);
      r4 = globalThis;
      r6 = H.globalValue("Set");
      r5 = void 0;
      r7 = arg1;
      r8 = r5;
      r4 = Reflect.construct(r6, [r7]);
      r4 = H.isObject(r4) ? r4 : r5;
      r3[0] = r4;
      r5 = r2[14];
      r4 = r5.filter;
      r3 = make34968(r3);
      r5 = Reflect.apply(r4, r5, [r3]);
      r4 = r5.map;
      r3 = env.p;
      r3 = r3[10];
      r3 = Reflect.apply(r4, r5, [r3]);
      r4 = r3.length;
      r0 = 0;
      if (!(!(r4 > r0))) {
        r2 = r2[13];
        r1 = void 0;
        r2 = Reflect.apply(r2, r1, [r3]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F28718 · _t4
  function make28718(env) {
    return H.capture(function _t4(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r0 = {};
      r4 = arg1;
      r5 = r0;
      r1 = H.spread(r5, r4);
      r1 = env;
      r3 = r1[7];
      if (!(r3)) {
        r1 = {};
      } else {
        r2 = {deviceId: null};
        r2.deviceId = r3;
        r1 = r2;
      }
      r5 = r0;
      r4 = r1;
      r1 = H.spread(r5, r4);
      return r0;
    }, env);
  }

  // F28719 · t26
  function make28719(env) {
    return H.capture(function t26(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r5 = arg1;
      if (!(r5)) {
        r1 = r2[0];
      } else {
        r4 = r2[1];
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

  // F28720
  function make28720(env) {
    return H.capture(function fn28720(arg1) {
      const get_deviceId = arg1.deviceId;
      const value = env[4];
      return get_deviceId === value;
    }, env);
  }

  // F28721
  function make28721(env) {
    return H.capture(function fn28721(arg1) {
      const get_sessionId = arg1.sessionId;
      const value = env[3];
      return get_sessionId === value;
    }, env);
  }

  // F28722
  function make28722(env) {
    return H.capture(function fn28722(arg1) {
      const get_sessionId = arg1.sessionId;
      const value = env[3];
      return get_sessionId === value;
    }, env);
  }

  // F28723 · t30
  function make28723(env) {
    return H.capture(function t30() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r2 = env;
      r3 = r2[9];
      r3 = r3;
      r3 = r3;
      r3 = r2[18];
      r1 = true;
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, [r1]);
      r3 = env.p;
      r5 = r3[0];
      r4 = r3[1];
      r4 = r4[17];
      r4 = Reflect.apply(r5, r0, [r4]);
      r7 = r4.refreshSidebar;
      r12 = r2[8];
      r9 = "user";
      r11 = "enabled";
      r13 = void 0;
      r10 = void 0;
      r7 = Reflect.apply(r7, r13, [r12, r11, r10, r9]);
      r4 = globalThis;
      r6 = H.globalValue("Promise");
      r5 = r6.all;
      r4 = r2[6];
      r8 = Reflect.apply(r4, r0, []);
      r4 = [];
      r4[0] = r8;
      r4[1] = r7;
      r5 = Reflect.apply(r5, r6, [r4]);
      r4 = r5.then;
      r3 = r3[12];
      r5 = Reflect.apply(r4, r5, [r3]);
      r4 = r5.finally;
      r3 = make34969(r2);
      r3 = Reflect.apply(r4, r5, [r3]);
      return r3;
      r2 = r2[10];
      r0 = void 0;
      r2 = Reflect.apply(r2, r0, []);
      return r2;
    }, env);
  }

  // F28724 · t40
  function make28724(env) {
    return H.capture(function t40(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r2 = r1[9];
            r0 = void 0;
            if (r2) { block = 110; continue; }
            r3 = arg2;
            r2 = r1[17];
            r2 = Reflect.apply(r2, r0, [r3]);
            if (!r3) { block = 30; continue; }
            if (!r2) { block = 108; continue; }
          case 30:
            if (r2) { block = 37; continue; }
            r2 = r1[0];
          case 37:
            r3 = arg1;
            r1 = env.p;
            r4 = r1[0];
            r1 = r1[1];
            r5 = r1[28];
            r5 = Reflect.apply(r4, r0, [r5]);
            r6 = r5.noteSessionOpenedFromList;
            r5 = r2.session;
            r5 = Reflect.apply(r6, r0, [r5, r3]);
            r1 = r1[25];
            r1 = Reflect.apply(r4, r0, [r1]);
            r1 = r1.getSessionStore;
            r2 = Reflect.apply(r1, r0, [r2]);
            r1 = r2.markSessionReadOptimistic;
            r1 = Reflect.apply(r1, r2, [r3]);
          case 108:
            return r0;
          case 110:
            return r0;
        }
      }
    }, env);
  }

  // F28725 · t41
  function make28725(env) {
    return H.capture(function t41(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r7 = arg3;
      r4 = env.p;
      r5 = r4[0];
      r4 = r4[1];
      r4 = r4[29];
      r2 = void 0;
      r4 = Reflect.apply(r5, r2, [r4]);
      r9 = r4.traceMark;
      r3 = null;
      r11 = r7;
      if (!(!(r11 == r3))) {
        r11 = "";
      }
      r4 = env;
      r6 = arg1;
      r5 = globalThis;
      r5 = H.globalValue("HermesInternal");
      r10 = r5.concat;
      r8 = ":";
      r5 = "";
      r12 = Reflect.apply(r10, r5, [r11, r8, r6]);
      r13 = 0;
      r14 = 1;
      r15 = "input:open-chat";
      r16 = void 0;
      r5 = Reflect.apply(r9, r16, [r15, r14, r13, r12]);
      r5 = r4[9];
      if (!(r5)) {
        r5 = arg2;
        r4 = r4[2];
        r4 = Reflect.apply(r4, r2, [r6, r5, r7]);
        return r2;
      }
      return r2;
    }, env);
  }

  // F28726 · t42
  function make28726(env) {
    return H.capture(function t42(arg1) {
      const value = env[15];
      const get_openSessionRename = value.openSessionRename;
      Reflect.apply(get_openSessionRename, value, [arg1]);
      return void 0;
    }, env);
  }

  // F28727 · t43
  function make28727(env) {
    return H.capture(function t43(arg1) {
      const value = env[15];
      const get_doFork = value.doFork;
      Reflect.apply(get_doFork, value, [arg1]);
      return void 0;
    }, env);
  }

  // F28728 · t44
  function make28728(env) {
    return H.capture(function t44(arg1) {
      const value = env[15];
      const get_doArchive = value.doArchive;
      Reflect.apply(get_doArchive, value, [arg1]);
      return void 0;
    }, env);
  }

  // F28729 · t45
  function make28729(env) {
    return H.capture(function t45(arg1) {
      const value = env[15];
      const get_doTogglePin = value.doTogglePin;
      Reflect.apply(get_doTogglePin, value, [arg1]);
      return void 0;
    }, env);
  }

  // F28730 · t46
  function make28730(env) {
    return H.capture(function t46(arg1) {
      const value = env[15];
      const get_doUnarchive = value.doUnarchive;
      Reflect.apply(get_doUnarchive, value, [arg1]);
      return void 0;
    }, env);
  }

  // F28731 · t47
  function make28731(env) {
    return H.capture(function t47() {
      const value = env[11];
      value();
      return void 0;
    }, env);
  }

  // F28732 · t48
  function make28732(env) {
    return H.capture(function t48() {
      const value = env[16];
      const get_doClearArchived = value.doClearArchived;
      Reflect.apply(get_doClearArchived, value, []);
      return void 0;
    }, env);
  }

  // F28733 · t49
  function make28733(env) {
    return H.capture(function t49(arg1) {
      const value = env[15];
      const get_openWorkspaceRename = value.openWorkspaceRename;
      Reflect.apply(get_openWorkspaceRename, value, [arg1]);
      return void 0;
    }, env);
  }

  // F28734 · t50
  function make28734(env) {
    return H.capture(function t50(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = arg1;
      r2 = r1.workspaceId;
      if (r2) {
        r2 = env;
        r4 = r2[15];
        r3 = r4.doDeleteWorkspace;
        r2 = r1.workspaceId;
        r1 = r1.deviceId;
        r1 = Reflect.apply(r3, r4, [r2, r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F28735 · t55
  function make28735(env) {
    return H.capture(function t55() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r2 = r1[15];
      r1 = r2.busy;
      r0 = void 0;
      if (!(r1)) {
        r1 = r2.closeRename;
        r1 = Reflect.apply(r1, r2, []);
        return r0;
      }
      return r0;
    }, env);
  }

  // F34968
  function make34968(env) {
    return H.capture(function fn34968(arg1) {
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

  // F34969
  function make34969(env) {
    return H.capture(function fn34969() {
      const value = env[18];
      return value(false);
    }, env);
  }

  return make2737(void 0);
};
