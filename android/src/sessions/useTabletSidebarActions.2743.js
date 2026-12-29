// Metro 2743 · useTabletSidebarActions
module.exports = function(H) {
  // F2744
  function make2744(env) {
    return H.capture(function module2743(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_archiveKey = make18170(void 0);
      scope[4] = fn_archiveKey;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.archiveKey = fn_archiveKey;
      exports.markSessionReadOptimistic = make18172(scope);
      exports.useTabletSidebarActions = make18171(scope);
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
      return void 0;
    }, env);
  }

  // F18170 · archiveKey
  function make18170(env) {
    return H.capture(function archiveKey(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg1;
      if (!(r4)) {
        r4 = "";
      }
      r3 = arg2;
      r0 = globalThis;
      r0 = H.globalValue("HermesInternal");
      r2 = r0.concat;
      r1 = ":";
      r0 = "";
      r0 = Reflect.apply(r2, r0, [r4, r1, r3]);
      return r0;
    }, env);
  }

  // F18171 · useTabletSidebarActions
  function make18171(env) {
    return H.capture(function useTabletSidebarActions(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, step;
      r15 = env;
      r5 = H.scope(env);
      r10 = arg1;
      r5[0] = r10;
      r6 = make28767(r5);
      r5[44] = r6;
      r6 = make28768(r5);
      r5[45] = r6;
      r6 = make28770(r5);
      r5[46] = r6;
      r6 = make28772(r5);
      r5[47] = r6;
      r6 = make28774(r5);
      r5[48] = r6;
      r9 = make28775(r5);
      r5[49] = r9;
      r6 = make28776(r5);
      r5[50] = r6;
      r8 = make28777(r5);
      r5[51] = r8;
      r7 = make28778(r5);
      r5[52] = r7;
      r6 = make28779(r5);
      r5[53] = r6;
      r6 = make28781(r5);
      r5[54] = r6;
      r28 = r10.api;
      r5[1] = r28;
      r13 = r10.deviceApis;
      r5[2] = r13;
      r37 = r10.items;
      r5[3] = r37;
      r36 = r10.deviceGroups;
      r5[4] = r36;
      r14 = r10.soleDeviceId;
      r5[5] = r14;
      r18 = r10.activeSessionId;
      r17 = r10.activeDeviceId;
      r6 = r10.onOpenSession;
      r5[6] = r6;
      r6 = r10.onCloseSession;
      r5[7] = r6;
      r6 = false;
      r6 = false;
      r6 = false;
      r5[8] = r6;
      r6 = r10.refreshDevice;
      r5[9] = r6;
      r6 = r10.refreshArchived;
      r5[10] = r6;
      r6 = r10.hideArchivedRow;
      r5[11] = r6;
      r6 = r10.restoreArchivedRow;
      r5[12] = r6;
      r12 = r15[0];
      r11 = r15[1];
      r6 = r11[3];
      r0 = void 0;
      r6 = Reflect.apply(r12, r0, [r6]);
      r6 = r6.useT;
      r6 = Reflect.apply(r6, r0, []);
      r5[13] = r6;
      r16 = r11[4];
      r16 = Reflect.apply(r12, r0, [r16]);
      r16 = r16.useDialog;
      r16 = Reflect.apply(r16, r0, []);
      r16 = r16.confirm;
      r5[14] = r16;
      r35 = r15[3];
      r16 = r35.useRef;
      r15 = {sessionId: null, deviceId: null};
      r15.sessionId = r18;
      r15.deviceId = r17;
      r16 = Reflect.apply(r16, r0, [r15]);
      r5[15] = r16;
      r15 = {sessionId: null, deviceId: null};
      r15.sessionId = r18;
      r15.deviceId = r17;
      r16.current = r15;
      r15 = r11[5];
      r15 = Reflect.apply(r12, r0, [r15]);
      r15 = r15.useArchivedSessionOverrides;
      r15 = Reflect.apply(r15, r0, [r37, r36, r14]);
      r34 = r15.hidden;
      r33 = r15.setHidden;
      r5[16] = r33;
      r16 = r35.useState;
      r15 = make28782(r0);
      r16 = Reflect.apply(r16, r0, [r15]);
      r17 = r16;
      r15 = H.begin(r17);
      r16 = r17;
      step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
      r18 = r15;
      r3 = r18 === r0;
      r27 = void 0;
      if (!(r3)) {
        r27 = r16;
      }
      r16 = void 0;
      if (!(r3)) {
        step = H.next(r15); if (step) { r17 = step.value; } else { r15 = r17 = void 0; };
        r18 = r15;
        r2 = r18 === r0;
        r16 = void 0;
        r3 = r2;
        if (!(r2)) {
          r16 = r17;
          r3 = r2;
        }
      }
      r5[17] = r16;
      if (!(r3)) {
        H.close(r15, false);
      }
      r15 = r11[5];
      r15 = Reflect.apply(r12, r0, [r15]);
      r15 = r15.usePinnedOverrideHold;
      r15 = Reflect.apply(r15, r0, [r16]);
      r5[18] = r15;
      r16 = r35.useState;
      r15 = make28783(r0);
      r16 = Reflect.apply(r16, r0, [r15]);
      r17 = r16;
      r15 = H.begin(r17);
      r16 = r17;
      step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
      r18 = r15;
      r3 = r18 === r0;
      r26 = void 0;
      if (!(r3)) {
        r26 = r16;
      }
      r16 = void 0;
      if (!(r3)) {
        step = H.next(r15); if (step) { r17 = step.value; } else { r15 = r17 = void 0; };
        r18 = r15;
        r2 = r18 === r0;
        r16 = void 0;
        r3 = r2;
        if (!(r2)) {
          r16 = r17;
          r3 = r2;
        }
      }
      r5[19] = r16;
      if (!(r3)) {
        H.close(r15, false);
      }
      r16 = r35.useState;
      r15 = make28784(r0);
      r16 = Reflect.apply(r16, r0, [r15]);
      r17 = r16;
      r15 = H.begin(r17);
      r16 = r17;
      step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
      r18 = r15;
      r3 = r18 === r0;
      r25 = void 0;
      if (!(r3)) {
        r25 = r16;
      }
      r16 = void 0;
      if (!(r3)) {
        step = H.next(r15); if (step) { r17 = step.value; } else { r15 = r17 = void 0; };
        r18 = r15;
        r2 = r18 === r0;
        r16 = void 0;
        r3 = r2;
        if (!(r2)) {
          r16 = r17;
          r3 = r2;
        }
      }
      r5[20] = r16;
      if (!(r3)) {
        H.close(r15, false);
      }
      r16 = r35.useState;
      r15 = make28785(r0);
      r17 = Reflect.apply(r16, r0, [r15]);
      r16 = r17;
      r15 = H.begin(r16);
      r17 = r16;
      step = H.next(r15); if (step) { r17 = step.value; } else { r15 = r17 = void 0; };
      r18 = r15;
      r3 = r18 === r0;
      r24 = void 0;
      if (!(r3)) {
        r24 = r17;
      }
      r32 = void 0;
      if (!(r3)) {
        step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
        r17 = r15;
        r2 = r17 === r0;
        r32 = void 0;
        r3 = r2;
        if (!(r2)) {
          r32 = r16;
          r3 = r2;
        }
      }
      r5[21] = r32;
      if (!(r3)) {
        H.close(r15, false);
      }
      r15 = r35.useState;
      r3 = null;
      r16 = Reflect.apply(r15, r0, [r3]);
      r17 = r16;
      r15 = H.begin(r17);
      r16 = r17;
      step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
      r18 = r15;
      r2 = r18 === r0;
      r21 = void 0;
      if (!(r2)) {
        r21 = r16;
      }
      r5[22] = r21;
      r16 = void 0;
      if (!(r2)) {
        step = H.next(r15); if (step) { r17 = step.value; } else { r15 = r17 = void 0; };
        r18 = r15;
        r1 = r18 === r0;
        r16 = void 0;
        r2 = r1;
        if (!(r1)) {
          r16 = r17;
          r2 = r1;
        }
      }
      r5[23] = r16;
      if (!(r2)) {
        H.close(r15, false);
      }
      r15 = r35.useState;
      r2 = false;
      r16 = Reflect.apply(r15, r0, [r2]);
      r17 = r16;
      r15 = H.begin(r17);
      r16 = r17;
      step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
      r18 = r15;
      r1 = r18 === r0;
      r22 = void 0;
      if (!(r1)) {
        r22 = r16;
      }
      r16 = void 0;
      if (!(r1)) {
        step = H.next(r15); if (step) { r17 = step.value; } else { r15 = r17 = void 0; };
        r18 = r15;
        r4 = r18 === r0;
        r16 = void 0;
        r1 = r4;
        if (!(r4)) {
          r16 = r17;
          r1 = r4;
        }
      }
      r5[24] = r16;
      if (!(r1)) {
        H.close(r15, false);
      }
      r15 = r35.useState;
      r16 = Reflect.apply(r15, r0, [r3]);
      r17 = r16;
      r15 = H.begin(r17);
      r16 = r17;
      step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
      r18 = r15;
      r1 = r18 === r0;
      r20 = void 0;
      if (!(r1)) {
        r20 = r16;
      }
      r5[25] = r20;
      r16 = void 0;
      if (!(r1)) {
        step = H.next(r15); if (step) { r17 = step.value; } else { r15 = r17 = void 0; };
        r18 = r15;
        r4 = r18 === r0;
        r16 = void 0;
        r1 = r4;
        if (!(r4)) {
          r16 = r17;
          r1 = r4;
        }
      }
      r5[26] = r16;
      if (!(r1)) {
        H.close(r15, false);
      }
      r16 = r35.useState;
      r15 = "";
      r17 = Reflect.apply(r16, r0, [r15]);
      r16 = r17;
      r15 = H.begin(r16);
      r17 = r16;
      step = H.next(r15); if (step) { r17 = step.value; } else { r15 = r17 = void 0; };
      r18 = r15;
      r1 = r18 === r0;
      r19 = void 0;
      if (!(r1)) {
        r19 = r17;
      }
      r5[27] = r19;
      r18 = void 0;
      if (!(r1)) {
        step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
        r17 = r15;
        r4 = r17 === r0;
        r18 = void 0;
        r1 = r4;
        if (!(r4)) {
          r18 = r16;
          r1 = r4;
        }
      }
      r5[28] = r18;
      if (!(r1)) {
        H.close(r15, false);
      }
      r15 = r35.useState;
      r17 = Reflect.apply(r15, r0, [r2]);
      r16 = r17;
      r15 = H.begin(r16);
      r17 = r16;
      step = H.next(r15); if (step) { r23 = step.value; } else { r15 = r23 = void 0; };
      r17 = r15;
      r1 = r17 === r0;
      r17 = void 0;
      if (!(r1)) {
        r17 = r23;
      }
      r31 = void 0;
      if (!(r1)) {
        step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
        r23 = r15;
        r4 = r23 === r0;
        r31 = void 0;
        r1 = r4;
        if (!(r4)) {
          r31 = r16;
          r1 = r4;
        }
      }
      r5[29] = r31;
      if (!(r1)) {
        H.close(r15, false);
      }
      r15 = r35.useState;
      r16 = Reflect.apply(r15, r0, [r2]);
      r23 = r16;
      r15 = H.begin(r23);
      r16 = r23;
      step = H.next(r15); if (step) { r29 = step.value; } else { r15 = r29 = void 0; };
      r16 = r15;
      r2 = r16 === r0;
      r16 = void 0;
      if (!(r2)) {
        r16 = r29;
      }
      r30 = void 0;
      if (!(r2)) {
        step = H.next(r15); if (step) { r23 = step.value; } else { r15 = r23 = void 0; };
        r29 = r15;
        r1 = r29 === r0;
        r30 = void 0;
        r2 = r1;
        if (!(r1)) {
          r30 = r23;
          r2 = r1;
        }
      }
      if (!(r2)) {
        H.close(r15, false);
      }
      r23 = r35.useRef;
      r15 = globalThis;
      r15 = H.globalValue("Set");
      r29 = void 0;
      r43 = r29;
      r15 = Reflect.construct(r15, []);
      r15 = H.isObject(r15) ? r15 : r29;
      r15 = Reflect.apply(r23, r0, [r15]);
      r5[30] = r15;
      r23 = r35.useState;
      r15 = make28786(r0);
      r23 = Reflect.apply(r23, r0, [r15]);
      r38 = r23;
      r15 = H.begin(r38);
      r23 = r38;
      step = H.next(r15); if (step) { r29 = step.value; } else { r15 = r29 = void 0; };
      r23 = r15;
      r2 = r23 === r0;
      r23 = void 0;
      if (!(r2)) {
        r23 = r29;
      }
      r29 = void 0;
      if (!(r2)) {
        step = H.next(r15); if (step) { r38 = step.value; } else { r15 = r38 = void 0; };
        r39 = r15;
        r1 = r39 === r0;
        r29 = void 0;
        r2 = r1;
        if (!(r1)) {
          r29 = r38;
          r2 = r1;
        }
      }
      r5[31] = r29;
      if (!(r2)) {
        H.close(r15, false);
      }
      r38 = r35.useCallback;
      r29 = [];
      r15 = make28787(r5);
      r15 = Reflect.apply(r38, r0, [r15, r29]);
      r5[32] = r15;
      r29 = r35.useEffect;
      r15 = [];
      r15[0] = r37;
      r15[1] = r36;
      r15[2] = r14;
      r14 = make28788(r5);
      r14 = Reflect.apply(r29, r0, [r14, r15]);
      r29 = r35.useCallback;
      r15 = [];
      r14 = make28789(r5);
      r14 = Reflect.apply(r29, r0, [r14, r15]);
      r5[33] = r14;
      r14 = r11[6];
      r14 = Reflect.apply(r12, r0, [r14]);
      r14 = r14.useArchiveWriteChain;
      r14 = Reflect.apply(r14, r0, []);
      r15 = r14.enqueue;
      r5[34] = r15;
      r15 = r14.wasCancelled;
      r5[35] = r15;
      r15 = r14.clearCancelled;
      r5[36] = r15;
      r15 = r14.dismissBubble;
      r5[37] = r15;
      r14 = r14.showArchiveBubble;
      r5[38] = r14;
      r29 = r35.useCallback;
      r15 = [];
      r14 = make28790(r0);
      r14 = Reflect.apply(r29, r0, [r14, r15]);
      r5[39] = r14;
      r15 = r35.useCallback;
      r14 = [];
      r14[0] = r28;
      r14[1] = r13;
      r13 = make28791(r5);
      r13 = Reflect.apply(r15, r0, [r13, r14]);
      r5[40] = r13;
      r15 = r35.useCallback;
      r14 = [];
      r14[0] = r13;
      r14[1] = r6;
      r13 = make28792(r5);
      r29 = Reflect.apply(r15, r0, [r13, r14]);
      r5[41] = r29;
      r11 = r11[7];
      r11 = Reflect.apply(r12, r0, [r11]);
      r11 = r11.sessionArchiveTexts;
      r11 = Reflect.apply(r11, r0, [r6]);
      r5[42] = r11;
      r12 = r35.useCallback;
      r11 = [];
      r11[0] = r6;
      r6 = make28793(r5);
      r6 = Reflect.apply(r12, r0, [r6, r11]);
      r28 = r10.reportActionFailure;
      if (!(!(r28 == r3))) {
        r28 = r6;
      }
      r12 = make28769(r5);
      r11 = make28771(r5);
      r10 = make28773(r5);
      r6 = make28780(r5);
      r5[43] = r28;
      r15 = r35.useCallback;
      r14 = [];
      r13 = make28794(r5);
      r15 = Reflect.apply(r15, r0, [r13, r14]);
      r36 = r35.useCallback;
      r14 = [];
      r13 = make28795(r5);
      r14 = Reflect.apply(r36, r0, [r13, r14]);
      r37 = r35.useCallback;
      r36 = [];
      r13 = make28796(r5);
      r13 = Reflect.apply(r37, r0, [r13, r36]);
      r37 = r35.useRef;
      r36 = make28797(r0);
      r36 = Reflect.apply(r37, r0, [r36]);
      r5[55] = r36;
      r37 = r35.useEffect;
      r36 = make28798(r5);
      r36 = Reflect.apply(r37, r0, [r36]);
      r36 = r35.useEffect;
      r35 = [];
      r5 = make28799(r5);
      r5 = Reflect.apply(r36, r0, [r5, r35]);
      r5 = {optimisticArchived: null, setOptimisticArchived: null, setOptimisticRemovedWorkspaces: null, setBusy: null, setClearingArchived: null, requireApiFor: null, reportActionFailure: null, optimisticPinned: null, optimisticTitles: null, optimisticWorkspaceNames: null, optimisticRemovedWorkspaces: null, pendingWriteKeys: null, renameOpen: null, renameTarget: null, renameWorkspaceTarget: null, renameText: null, setRenameText: null, busy: null, clearingArchived: null, openSessionRename: null, openWorkspaceRename: null, closeRename: null, doRename: null, doWorkspaceRename: null, doDeleteWorkspace: null, doFork: null, doArchive: null, doTogglePin: null, doUnarchive: null};
      r5.optimisticArchived = r34;
      r5.setOptimisticArchived = r33;
      r5.setOptimisticRemovedWorkspaces = r32;
      r5.setBusy = r31;
      r5.setClearingArchived = r30;
      r5.requireApiFor = r29;
      r5.reportActionFailure = r28;
      r5.optimisticPinned = r27;
      r5.optimisticTitles = r26;
      r5.optimisticWorkspaceNames = r25;
      r5.optimisticRemovedWorkspaces = r24;
      r5.pendingWriteKeys = r23;
      r5.renameOpen = r22;
      r5.renameTarget = r21;
      r5.renameWorkspaceTarget = r20;
      r5.renameText = r19;
      r5.setRenameText = r18;
      r5.busy = r17;
      r5.clearingArchived = r16;
      r5.openSessionRename = r15;
      r5.openWorkspaceRename = r14;
      r5.closeRename = r13;
      r5.doRename = r12;
      r5.doWorkspaceRename = r11;
      r5.doDeleteWorkspace = r10;
      r5.doFork = r9;
      r5.doArchive = r8;
      r5.doTogglePin = r7;
      r5.doUnarchive = r6;
      return r5;
    }, env);
  }

  // F18172 · markSessionReadOptimistic
  function make18172(env) {
    return H.capture(function markSessionReadOptimistic(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[14];
      const value4 = value(value3);
      const get_getSessionStore = value4.getSessionStore;
      const value5 = get_getSessionStore(arg1);
      const get_markSessionReadOptimistic = value5.markSessionReadOptimistic;
      Reflect.apply(get_markSessionReadOptimistic, value5, [arg2]);
      return void 0;
    }, env);
  }

  // F28767 · renameSessionWith
  function make28767(env) {
    return H.capture(function renameSessionWith(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[45];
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

  // F28768 · _renameSessionWith
  function make28768(env) {
    return H.capture(function _renameSessionWith() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = env.p;
      r2 = r2[2];
      r5 = r2.default;
      r2 = make34991(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[45] = r2;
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

  // F28769 · doRename
  function make28769(env) {
    return H.capture(function doRename() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[46];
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

  // F28770 · _doRename
  function make28770(env) {
    return H.capture(function _doRename() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = env.p;
      r2 = r2[2];
      r5 = r2.default;
      r2 = make34992(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[46] = r2;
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

  // F28771 · doWorkspaceRename
  function make28771(env) {
    return H.capture(function doWorkspaceRename() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[47];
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

  // F28772 · _doWorkspaceRename
  function make28772(env) {
    return H.capture(function _doWorkspaceRename() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = env.p;
      r2 = r2[2];
      r5 = r2.default;
      r2 = make34993(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[47] = r2;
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

  // F28773 · doDeleteWorkspace
  function make28773(env) {
    return H.capture(function doDeleteWorkspace(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[48];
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

  // F28774 · _doDeleteWorkspace
  function make28774(env) {
    return H.capture(function _doDeleteWorkspace() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = env.p;
      r2 = r2[2];
      r5 = r2.default;
      r2 = make34994(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[48] = r2;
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

  // F28775 · doFork
  function make28775(env) {
    return H.capture(function doFork(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[50];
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

  // F28776 · _doFork
  function make28776(env) {
    return H.capture(function _doFork() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = env.p;
      r2 = r2[2];
      r5 = r2.default;
      r2 = make34995(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[50] = r2;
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

  // F28777 · doArchive
  function make28777(env) {
    return H.capture(function doArchive(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r3 = env;
      r2 = H.scope(env);
      r6 = arg1;
      r2[0] = r6;
      r10 = r6.deviceId;
      if (!(r10)) {
        r10 = r3[5];
      }
      r2[1] = r10;
      r9 = r6.sessionId;
      r8 = r10;
      if (!(r8)) {
        r8 = "";
      }
      r4 = globalThis;
      r4 = H.globalValue("HermesInternal");
      r7 = r4.concat;
      r5 = ":";
      r4 = "";
      r4 = Reflect.apply(r7, r4, [r8, r5, r9]);
      r2[2] = r4;
      r5 = r3[32];
      r0 = void 0;
      r5 = Reflect.apply(r5, r0, [r4]);
      if (!(r5)) {
        return r0;
      }
      r5 = env.p;
      r9 = r5[0];
      r7 = r5[1];
      r8 = r7[10];
      r8 = Reflect.apply(r9, r0, [r8]);
      r11 = r8.noteRecentAction;
      r12 = r3[13];
      r8 = "drawer.action.archive";
      r8 = Reflect.apply(r12, r0, [r8]);
      r8 = Reflect.apply(r11, r0, [r8]);
      r8 = r3[12];
      r7 = r7[5];
      r7 = Reflect.apply(r9, r0, [r7]);
      r9 = r7.drawerSessionKey;
      r7 = r6.sessionId;
      r7 = Reflect.apply(r9, r0, [r10, r7]);
      r7 = Reflect.apply(r8, r0, [r7]);
      r8 = r3[16];
      r7 = make34996(r2);
      r7 = Reflect.apply(r8, r0, [r7]);
      r7 = r3[29];
      r1 = true;
      r7 = Reflect.apply(r7, r0, [r1]);
      r7 = make34997(r2);
      r2[3] = r7;
      r6 = r6.running;
      if (!(r6)) {
        r8 = r3[38];
        r7 = r3[42];
        r6 = {undoRequest: null, undoOptimistic: null, undoFail: null, refresh: null};
        r9 = make37819(r2);
        r6.undoRequest = r9;
        r9 = make37820(r2);
        r6.undoOptimistic = r9;
        r9 = make37821(r2);
        r6.undoFail = r9;
        r9 = make37822(r2);
        r6.refresh = r9;
        r6 = Reflect.apply(r8, r0, [r4, r7, r6]);
      }
      r3 = r3[34];
      r5 = r5[2];
      r5 = r5.default;
      r2 = make34998(r2);
      r2 = Reflect.apply(r5, r0, [r2]);
      r2 = Reflect.apply(r3, r0, [r4, r2]);
      return r0;
    }, env);
  }

  // F28778 · doTogglePin
  function make28778(env) {
    return H.capture(function doTogglePin(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[53];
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

  // F28779 · _doTogglePin
  function make28779(env) {
    return H.capture(function _doTogglePin() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = env.p;
      r2 = r2[2];
      r5 = r2.default;
      r2 = make34999(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[53] = r2;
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

  // F28780 · doUnarchive
  function make28780(env) {
    return H.capture(function doUnarchive(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[54];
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

  // F28781 · _doUnarchive
  function make28781(env) {
    return H.capture(function _doUnarchive() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = env.p;
      r2 = r2[2];
      r5 = r2.default;
      r2 = make35000(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[54] = r2;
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

  // F28782
  function make28782(env) {
    return H.capture(function fn28782() {
      const global_Map = H.globalValue("Map");
      const value = Reflect.construct(global_Map, []);
      return H.isObject(value) ? value : void 0;
    }, env);
  }

  // F28783
  function make28783(env) {
    return H.capture(function fn28783() {
      const global_Map = H.globalValue("Map");
      const value = Reflect.construct(global_Map, []);
      return H.isObject(value) ? value : void 0;
    }, env);
  }

  // F28784
  function make28784(env) {
    return H.capture(function fn28784() {
      const global_Map = H.globalValue("Map");
      const value = Reflect.construct(global_Map, []);
      return H.isObject(value) ? value : void 0;
    }, env);
  }

  // F28785
  function make28785(env) {
    return H.capture(function fn28785() {
      const global_Set = H.globalValue("Set");
      const value = Reflect.construct(global_Set, []);
      return H.isObject(value) ? value : void 0;
    }, env);
  }

  // F28786
  function make28786(env) {
    return H.capture(function fn28786() {
      const global_Set = H.globalValue("Set");
      const value = Reflect.construct(global_Set, []);
      return H.isObject(value) ? value : void 0;
    }, env);
  }

  // F28787
  function make28787(env) {
    return H.capture(function fn28787(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r1 = H.scope(null);
      r5 = arg1;
      r1[0] = r5;
      r3 = r2[30];
      r6 = r3.current;
      r4 = r6.has;
      r4 = Reflect.apply(r4, r6, [r5]);
      if (!(r4)) {
        r4 = r3.current;
        r3 = r4.add;
        r3 = Reflect.apply(r3, r4, [r5]);
        r2 = r2[31];
        r0 = void 0;
        r1 = make35001(r1);
        r1 = Reflect.apply(r2, r0, [r1]);
        r0 = true;
        return r0;
      }
      r0 = false;
      return r0;
    }, env);
  }

  // F28788
  function make28788(env) {
    return H.capture(function fn28788() {
      const value = env[17];
      const value2 = make35002(env);
      value(value2);
      return void 0;
    }, env);
  }

  // F28789
  function make28789(env) {
    return H.capture(function fn28789(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const value = env[30];
      const get_current = value.current;
      const get_delete = get_current.delete;
      Reflect.apply(get_delete, get_current, [arg1]);
      const value2 = env[31];
      const value3 = make35003(scope);
      value2(value3);
      return void 0;
    }, env);
  }

  // F28790
  function make28790(env) {
    return H.capture(function fn28790(arg1) {
      var r0, r1, r2;
      r2 = arg1;
      r1 = r2.chatKey;
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = r2.sessionId;
      }
      return r1;
    }, env);
  }

  // F28791
  function make28791(env) {
    return H.capture(function fn28791(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r5 = arg1;
      if (!(r5)) {
        r1 = r2[1];
      } else {
        r4 = r2[2];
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

  // F28792
  function make28792(env) {
    return H.capture(function fn28792(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r3 = r2[40];
      r0 = void 0;
      r1 = arg1;
      r1 = Reflect.apply(r3, r0, [r1]);
      if (!(r1)) {
        r3 = globalThis;
        r5 = H.globalValue("Object");
        r4 = r5.assign;
        r3 = H.globalValue("Error");
        r6 = r2[13];
        r2 = "sessions.deviceMissing";
        r8 = Reflect.apply(r6, r0, [r2]);
        r6 = void 0;
        r9 = r6;
        r2 = Reflect.construct(r3, [r8]);
        r3 = {code: "device/missing"};
        r2 = H.isObject(r2) ? r2 : r6;
        r2 = Reflect.apply(r4, r5, [r2, r3]);
        throw r2;
      }
      return r1;
    }, env);
  }

  // F28793
  function make28793(env) {
    return H.capture(function fn28793(arg1, arg2) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[8];
      const value4 = value(value3);
      const get_reportError = value4.reportError;
      const global_Error = H.globalValue("Error");
      const value5 = env[13];
      const value6 = {action: null, message: null};
      value6.action = arg1;
      const value7 = value2[9];
      const value8 = value(value7);
      const get_errMsg = value8.errMsg;
      const value9 = get_errMsg(arg2, value5);
      value6.message = value9;
      const value10 = value5("drawer.action.failed", value6);
      const value11 = Reflect.construct(global_Error, [value10]);
      const value12 = H.isObject(value11) ? value11 : void 0;
      get_reportError(value12);
      return void 0;
    }, env);
  }

  // F28794
  function make28794(env) {
    return H.capture(function fn28794(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r4 = arg1;
      r5 = r2[28];
      r3 = r4.title;
      if (!(r3)) {
        r3 = "";
      }
      r0 = void 0;
      r3 = Reflect.apply(r5, r0, [r3]);
      r3 = r2[26];
      r1 = null;
      r3 = Reflect.apply(r3, r0, [r1]);
      r3 = r2[23];
      r3 = Reflect.apply(r3, r0, [r4]);
      r2 = r2[24];
      r1 = true;
      r2 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F28795
  function make28795(env) {
    return H.capture(function fn28795(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = arg1;
      r2 = r3.workspaceId;
      r0 = void 0;
      if (!(r2)) {
        return r0;
      }
      r2 = env;
      r4 = r2[23];
      r1 = null;
      r4 = Reflect.apply(r4, r0, [r1]);
      r5 = r2[26];
      r4 = {workspaceId: null, name: null, deviceId: null};
      r6 = r3.workspaceId;
      r4.workspaceId = r6;
      r6 = r3.name;
      r4.name = r6;
      r6 = r3.deviceId;
      r4.deviceId = r6;
      r4 = Reflect.apply(r5, r0, [r4]);
      r4 = r2[28];
      r3 = r3.name;
      r3 = Reflect.apply(r4, r0, [r3]);
      r2 = r2[24];
      r1 = true;
      r2 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F28796
  function make28796(env) {
    return H.capture(function fn28796() {
      const value = env[24];
      value(false);
      const value2 = env[23];
      value2(null);
      const value3 = env[26];
      value3(null);
      return void 0;
    }, env);
  }

  // F28797
  function make28797(env) {
    return H.capture(function fn28797() {
      return void 0;
    }, env);
  }

  // F28798
  function make28798(env) {
    return H.capture(function fn28798() {
      const value = env[55];
      value.current = make35004(env);
      return void 0;
    }, env);
  }

  // F28799
  function make28799(env) {
    return H.capture(function fn28799() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[12];
      const value4 = value(value3);
      const get_setDeferredActionHandler = value4.setDeferredActionHandler;
      const value5 = make35005(env);
      get_setDeferredActionHandler(value5);
      return make35006(get_p);
    }, env);
  }

  // F34991
  function make34991(env) {
    return H.capture(function fn34991(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make37814(scope));
    }, env);
  }

  // F34992
  function make34992(env) {
    return H.capture(function fn34992() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      return H.generator(make37815(scope));
    }, env);
  }

  // F34993
  function make34993(env) {
    return H.capture(function fn34993() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make37816(scope));
    }, env);
  }

  // F34994
  function make34994(env) {
    return H.capture(function fn34994(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make37817(scope));
    }, env);
  }

  // F34995
  function make34995(env) {
    return H.capture(function fn34995(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make37818(scope));
    }, env);
  }

  // F34996
  function make34996(env) {
    return H.capture(function fn34996(arg1) {
      const global_Map = H.globalValue("Map");
      const value = Reflect.construct(global_Map, [arg1]);
      const value2 = H.isObject(value) ? value : void 0;
      const get_set = value2.set;
      const value3 = env[2];
      return Reflect.apply(get_set, value2, [value3, false]);
    }, env);
  }

  // F34997 · emitBubble
  function make34997(env) {
    return H.capture(function emitBubble() {
      const get_p = env.p;
      const value = get_p[38];
      const value2 = env[2];
      const value3 = get_p[42];
      const value4 = {undoRequest: null, undoOptimistic: null, undoFail: null, refresh: null};
      value4.undoRequest = make37819(env);
      value4.undoOptimistic = make37820(env);
      value4.undoFail = make37821(env);
      value4.refresh = make37822(env);
      value(value2, value3, value4);
      return void 0;
    }, env);
  }

  // F34998
  function make34998(env) {
    return H.capture(function fn34998() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make37823(scope));
    }, env);
  }

  // F34999
  function make34999(env) {
    return H.capture(function fn34999(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make37824(scope));
    }, env);
  }

  // F35000
  function make35000(env) {
    return H.capture(function fn35000(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make37825(scope));
    }, env);
  }

  // F35001
  function make35001(env) {
    return H.capture(function fn35001(arg1) {
      const global_Set = H.globalValue("Set");
      const value = Reflect.construct(global_Set, [arg1]);
      const value2 = H.isObject(value) ? value : void 0;
      const get_add = value2.add;
      const value3 = env[0];
      return Reflect.apply(get_add, value2, [value3]);
    }, env);
  }

  // F35002
  function make35002(env) {
    return H.capture(function fn35002(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const get_reconcilePinnedOverrides = value4.reconcilePinnedOverrides;
      const value5 = env[3];
      const value6 = env[4];
      const value7 = env[5];
      return get_reconcilePinnedOverrides(arg1, value5, value6, value7);
    }, env);
  }

  // F35003
  function make35003(env) {
    return H.capture(function fn35003(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r0 = r3.has;
      r1 = env;
      r2 = r1[0];
      r0 = Reflect.apply(r0, r3, [r2]);
      if (!(r0)) {
        return r3;
      }
      r0 = globalThis;
      r0 = H.globalValue("Set");
      r1 = void 0;
      r5 = r1;
      r4 = r3;
      r0 = Reflect.construct(r0, [r4]);
      r0 = H.isObject(r0) ? r0 : r1;
      r1 = r0.delete;
      r1 = Reflect.apply(r1, r0, [r2]);
      return r0;
    }, env);
  }

  // F35004
  function make35004(env) {
    return H.capture(function fn35004(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r3 = arg3;
            r4 = {sessionId: null, deviceId: null, title: ""};
            r2 = arg1;
            r4.sessionId = r2;
            r2 = arg2;
            r4.deviceId = r2;
            r5 = r3.kind;
            r2 = "pin";
            if (r5 === r2) { block = 114; continue; }
            r5 = r3.kind;
            r2 = "archive";
            if (r5 === r2) { block = 101; continue; }
            r5 = r3.kind;
            r2 = "rename";
            if (r5 === r2) { block = 82; continue; }
            r2 = r1[49];
            r0 = void 0;
            r2 = Reflect.apply(r2, r0, [r4]);
            block = 152; continue;
          case 82:
            r5 = r1[44];
            r2 = r3.title;
            r0 = void 0;
            r2 = Reflect.apply(r5, r0, [r4, r2]);
            block = 152; continue;
          case 101:
            r2 = r1[51];
            r0 = void 0;
            r0 = Reflect.apply(r2, r0, [r4]);
            block = 152; continue;
          case 114:
            r2 = r1[52];
            r1 = {};
            r7 = r1;
            r6 = r4;
            r4 = H.spread(r7, r6);
            r3 = r3.pinned;
            r0 = !r3;
            H.own(r1, "pinned", r0);
            r0 = void 0;
            r1 = Reflect.apply(r2, r0, [r1]);
          case 152:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F35005
  function make35005(env) {
    return H.capture(function fn35005(arg1, arg2, arg3) {
      const value = env[55];
      const get_current = value.current;
      Reflect.apply(get_current, value, [arg1, arg2, arg3]);
      return void 0;
    }, env);
  }

  // F35006
  function make35006(env) {
    return H.capture(function fn35006() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[12];
      const value4 = value(value3);
      const get_setDeferredActionHandler = value4.setDeferredActionHandler;
      get_setDeferredActionHandler(null);
      return void 0;
    }, env);
  }

  // F37814 · ?anon_0_
  function make37814(env) {
    return H.capture(function fn37814(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33;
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
              if (r0 === r4) { block = 1233; continue; }
              r0 = arg2;
              r3 = arg1;
              r17 = r2;
              r7 = 3;
              r5 = 1;
              r16 = 0;
              r15 = void 0;
              r14 = null;
              r13 = false;
              r12 = "drawer.action.rename";
              r11 = true;
              r10 = env.p;
              r9 = 5;
              r8 = 4;
              if (r17 === r7) { block = 1199; continue; }
            case 65:
              handler = 1151;
              r2 = r4;
              r1[7] = r4;
              r17 = r1[6];
              if (r16 === r17) { block = 722; continue; }
              if (r5 === r17) { block = 670; continue; }
              if (r4 === r17) { block = 456; continue; }
              if (r7 === r17) { block = 324; continue; }
              if (r8 === r17) { block = 214; continue; }
              if (r3 === r5) { block = 205; continue; }
              if (r3 === r4) { block = 143; continue; }
              r17 = r1[2];
              r18 = r1[3];
              r18 = r18[19];
              r17 = make38706(r17);
              r17 = Reflect.apply(r18, r15, [r17]);
              block = 563; continue;
            case 143:
              handler = 1151;
              r1[5] = r16;
              r17 = r1[2];
              r18 = r1[3];
              r19 = r18[23];
              r19 = Reflect.apply(r19, r15, [r14]);
              r19 = r18[29];
              r19 = Reflect.apply(r19, r15, [r13]);
              r18 = r18[33];
              r17 = r17[2];
              r17 = Reflect.apply(r18, r15, [r17]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 205:
              handler = 1151;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 214:
              handler = 1151;
              if (r3 === r5) { block = 315; continue; }
              if (r3 === r4) { block = 253; continue; }
              r17 = r1[2];
              r18 = r1[3];
              r18 = r18[19];
              r17 = make38705(r17);
              r17 = Reflect.apply(r18, r15, [r17]);
              r1[5] = r5;
              block = 563; continue;
            case 253:
              handler = 1151;
              r1[5] = r16;
              r17 = r1[2];
              r18 = r1[3];
              r19 = r18[23];
              r19 = Reflect.apply(r19, r15, [r14]);
              r19 = r18[29];
              r19 = Reflect.apply(r19, r15, [r13]);
              r18 = r18[33];
              r17 = r17[2];
              r17 = Reflect.apply(r18, r15, [r17]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 315:
              handler = 1151;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 324:
              handler = 1151;
              if (r3 === r5) { block = 447; continue; }
              if (r3 === r4) { block = 385; continue; }
              r17 = r1[2];
              r18 = r1[3];
              r18 = r18[9];
              r17 = r17[0];
              r17 = r17.deviceId;
              r18 = Reflect.apply(r18, r15, [r17]);
              r1[6] = r8;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 385:
              handler = 1151;
              r1[5] = r16;
              r17 = r1[2];
              r18 = r1[3];
              r19 = r18[23];
              r19 = Reflect.apply(r19, r15, [r14]);
              r19 = r18[29];
              r19 = Reflect.apply(r19, r15, [r13]);
              r18 = r18[33];
              r17 = r17[2];
              r17 = Reflect.apply(r18, r15, [r17]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 447:
              handler = 1151;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 456:
              handler = 1151;
              r17 = r1[2];
              r18 = r1[3];
              r19 = r1[4];
              r6 = r19;
              r1[5] = r5;
              r17[3] = r19;
              r18 = r18.p;
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[13];
              r18 = Reflect.apply(r19, r15, [r18]);
              r18 = r18.isAmbiguousWriteFailure;
              r17 = r17[3];
              r19 = Reflect.apply(r18, r15, [r17]);
              r17 = r1[2];
              r18 = r1[3];
              if (r19) { block = 625; continue; }
              r20 = r18[19];
              r19 = make38707(r17);
              r19 = Reflect.apply(r20, r15, [r19]);
              r21 = r18[43];
              r19 = r18[13];
              r20 = Reflect.apply(r19, r15, [r12]);
              r19 = r17[3];
              r19 = Reflect.apply(r21, r15, [r20, r19]);
            case 563:
              handler = 1151;
              r1[5] = r16;
              r19 = r1[2];
              r20 = r1[3];
              r21 = r20[23];
              r21 = Reflect.apply(r21, r15, [r14]);
              r21 = r20[29];
              r21 = Reflect.apply(r21, r15, [r13]);
              r20 = r20[33];
              r19 = r19[2];
              r19 = Reflect.apply(r20, r15, [r19]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r19 = {value: void 0, done: true};
              return r19;
            case 625:
              handler = 1151;
              r18 = r18[9];
              r17 = r17[0];
              r17 = r17.deviceId;
              r18 = Reflect.apply(r18, r15, [r17]);
              r1[6] = r9;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 670:
              handler = 1151;
              r18 = r1[2];
              r19 = r1[3];
              r17 = r1[4];
              r6 = r17;
              r1[5] = r16;
              r20 = r19[23];
              r20 = Reflect.apply(r20, r15, [r14]);
              r20 = r19[29];
              r20 = Reflect.apply(r20, r15, [r13]);
              r19 = r19[33];
              r18 = r18[2];
              r18 = Reflect.apply(r19, r15, [r18]);
              throw r17;
            case 722:
              handler = 1151;
              if (r3 === r5) { block = 1142; continue; }
              if (r3 === r4) { block = 1123; continue; }
              r1[3] = r10;
              r21 = H.scope(null);
              r1[2] = r21;
              r17 = r1[0];
              r21[0] = r17;
              r20 = r1[1];
              r21[1] = r20;
              r21[2] = r15;
              r23 = r17.deviceId;
              if (r23) { block = 782; continue; }
              r23 = r10[5];
            case 782:
              handler = 1151;
              r18 = r10.p;
              r22 = r18[0];
              r19 = r18[1];
              r19 = r19[5];
              r19 = Reflect.apply(r22, r15, [r19]);
              r22 = r19.drawerSessionKey;
              r19 = r17.sessionId;
              r19 = Reflect.apply(r22, r15, [r23, r19]);
              r21[2] = r19;
              r22 = r10[32];
              r22 = Reflect.apply(r22, r15, [r19]);
              if (r22) { block = 855; continue; }
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r22 = {value: void 0, done: true};
              return r22;
            case 855:
              handler = 1151;
              r1[5] = r5;
              r23 = r18[0];
              r22 = r18[1];
              r22 = r22[10];
              r22 = Reflect.apply(r23, r15, [r22]);
              r23 = r22.noteRecentAction;
              r22 = r10[13];
              r22 = Reflect.apply(r22, r15, [r12]);
              r22 = Reflect.apply(r23, r15, [r22]);
              r22 = r10[24];
              r22 = Reflect.apply(r22, r15, [r13]);
              r22 = r10[19];
              r21 = make38704(r21);
              r21 = Reflect.apply(r22, r15, [r21]);
              r21 = r10[29];
              r21 = Reflect.apply(r21, r15, [r11]);
              r22 = r18[0];
              r21 = r18[1];
              r21 = r21[11];
              r21 = Reflect.apply(r22, r15, [r21]);
              r21 = r21.isHostBackedSession;
              r21 = Reflect.apply(r21, r15, [r17]);
              if (r21) { block = 1061; continue; }
              r21 = r18[0];
              r18 = r18[1];
              r18 = r18[12];
              r18 = Reflect.apply(r21, r15, [r18]);
              r22 = r18.deferSessionAction;
              r18 = r10[39];
              r21 = Reflect.apply(r18, r15, [r17]);
              r18 = {kind: "rename", title: null};
              r18.title = r20;
              r18 = Reflect.apply(r22, r15, [r21, r18]);
              r1[5] = r16;
              r18 = r10[23];
              r18 = Reflect.apply(r18, r15, [r14]);
              r18 = r10[29];
              r18 = Reflect.apply(r18, r15, [r13]);
              r18 = r10[33];
              r18 = Reflect.apply(r18, r15, [r19]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r18 = {value: void 0, done: true};
              return r18;
            case 1061:
              handler = 1151;
              r1[5] = r4;
              r19 = r10[41];
              r18 = r17.deviceId;
              r19 = Reflect.apply(r19, r15, [r18]);
              r18 = r19.rename;
              r17 = r17.sessionId;
              r18 = Reflect.apply(r18, r19, [r17, r20]);
              r1[6] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 1123:
              handler = 1151;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 1142:
              handler = 1151;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 1151:
              handler = -1;
              r17 = caught;
              r6 = r17;
              r1[4] = r17;
              r17 = r1[5];
              if (r16 === r17) { block = 1190; continue; }
              if (r5 === r17) { block = 1181; continue; }
              r1[6] = r4;
              block = 65; continue;
            case 1181:
              handler = -1;
              r1[6] = r5;
              block = 65; continue;
            case 1190:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 1199:
              handler = -1;
              if (r3 === r5) { block = 1231; continue; }
              if (r3 === r4) { block = 1219; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1219:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1231:
              handler = -1;
              throw r0;
            case 1233:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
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

  // F37815 · ?anon_0_
  function make37815(env) {
    return H.capture(function fn37815() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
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
              if (r0 === r4) { block = 285; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 248; continue; }
              handler = 237;
              r2 = r4;
              r1[0] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 237;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 237;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 114:
              handler = 237;
              r5 = 1;
              if (r3 === r5) { block = 228; continue; }
              if (r3 === r4) { block = 209; continue; }
              r7 = env.p;
              r10 = r7[22];
              r9 = r7[27];
              r8 = r9.trim;
              r9 = Reflect.apply(r8, r9, []);
              if (!r10) { block = 151; continue; }
              if (r9) { block = 170; continue; }
            case 151:
              handler = 237;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r8 = {value: void 0, done: true};
              return r8;
            case 170:
              handler = 237;
              r8 = r7[44];
              r7 = void 0;
              r7 = Reflect.apply(r8, r7, [r10, r9]);
              r1[1] = r5;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 209:
              handler = 237;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 228:
              handler = 237;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 237:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 248:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 283; continue; }
              if (r3 === r4) { block = 271; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 271:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 283:
              handler = -1;
              throw r0;
            case 285:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r12 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r12);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37816 · ?anon_0_
  function make37816(env) {
    return H.capture(function fn37816() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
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
              if (r0 === r4) { block = 803; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r16 = r2;
              r7 = 3;
              r5 = 1;
              r15 = 0;
              r14 = void 0;
              r13 = false;
              r12 = true;
              r11 = "drawer.action.renameWorkspace";
              r10 = env.p;
              r9 = null;
              r8 = 4;
              if (r16 === r7) { block = 769; continue; }
            case 62:
              handler = 721;
              r2 = r4;
              r1[5] = r4;
              r16 = r1[4];
              if (r15 === r16) { block = 428; continue; }
              if (r5 === r16) { block = 402; continue; }
              if (r4 === r16) { block = 297; continue; }
              if (r7 === r16) { block = 182; continue; }
              if (r3 === r5) { block = 173; continue; }
              if (r3 === r4) { block = 137; continue; }
              r16 = r1[0];
              r17 = r1[1];
              r17 = r17[20];
              r16 = make38709(r16);
              r16 = Reflect.apply(r17, r14, [r16]);
              r1[3] = r5;
              block = 366; continue;
            case 137:
              handler = 721;
              r1[3] = r15;
              r16 = r1[1];
              r16 = r16[29];
              r16 = Reflect.apply(r16, r14, [r13]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 173:
              handler = 721;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 182:
              handler = 721;
              if (r3 === r5) { block = 288; continue; }
              if (r3 === r4) { block = 252; continue; }
              r16 = r1[0];
              r17 = r1[1];
              r18 = r17[26];
              r18 = Reflect.apply(r18, r14, [r9]);
              r17 = r17[9];
              r16 = r16[0];
              r16 = r16.deviceId;
              r17 = Reflect.apply(r17, r14, [r16]);
              r1[4] = r8;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 252:
              handler = 721;
              r1[3] = r15;
              r16 = r1[1];
              r16 = r16[29];
              r16 = Reflect.apply(r16, r14, [r13]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 288:
              handler = 721;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 297:
              handler = 721;
              r16 = r1[0];
              r17 = r1[1];
              r18 = r1[2];
              r6 = r18;
              r1[3] = r5;
              r16[3] = r18;
              r19 = r17[20];
              r18 = make38710(r16);
              r18 = Reflect.apply(r19, r14, [r18]);
              r18 = r17[26];
              r18 = Reflect.apply(r18, r14, [r9]);
              r18 = r17[43];
              r17 = r17[13];
              r17 = Reflect.apply(r17, r14, [r11]);
              r16 = r16[3];
              r16 = Reflect.apply(r18, r14, [r17, r16]);
            case 366:
              handler = 721;
              r1[3] = r15;
              r16 = r1[1];
              r16 = r16[29];
              r16 = Reflect.apply(r16, r14, [r13]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: void 0, done: true};
              return r16;
            case 402:
              handler = 721;
              r17 = r1[1];
              r16 = r1[2];
              r6 = r16;
              r1[3] = r15;
              r17 = r17[29];
              r17 = Reflect.apply(r17, r14, [r13]);
              throw r16;
            case 428:
              handler = 721;
              if (r3 === r5) { block = 712; continue; }
              if (r3 === r4) { block = 693; continue; }
              r1[1] = r10;
              r17 = H.scope(null);
              r1[0] = r17;
              r17[1] = r14;
              r17[2] = r14;
              r16 = r10[25];
              r17[0] = r16;
              r19 = r10[27];
              r18 = r19.trim;
              r19 = Reflect.apply(r18, r19, []);
              r17[1] = r19;
              if (!r16) { block = 495; continue; }
              if (r19) { block = 514; continue; }
            case 495:
              handler = 721;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r18 = {value: void 0, done: true};
              return r18;
            case 514:
              handler = 721;
              r18 = r10.p;
              r20 = r18[0];
              r18 = r18[1];
              r21 = r18[10];
              r21 = Reflect.apply(r20, r14, [r21]);
              r22 = r21.noteRecentAction;
              r21 = r10[13];
              r21 = Reflect.apply(r21, r14, [r11]);
              r21 = Reflect.apply(r22, r14, [r21]);
              r18 = r18[5];
              r18 = Reflect.apply(r20, r14, [r18]);
              r21 = r18.drawerWorkspaceKey;
              r20 = r16.deviceId;
              if (r20) { block = 582; continue; }
              r20 = r10[5];
            case 582:
              handler = 721;
              r18 = r16.workspaceId;
              r18 = Reflect.apply(r21, r14, [r20, r18]);
              r17[2] = r18;
              r18 = r10[24];
              r18 = Reflect.apply(r18, r14, [r13]);
              r18 = r10[20];
              r17 = make38708(r17);
              r17 = Reflect.apply(r18, r14, [r17]);
              r17 = r10[29];
              r17 = Reflect.apply(r17, r14, [r12]);
              r1[3] = r4;
              r18 = r10[41];
              r17 = r16.deviceId;
              r18 = Reflect.apply(r18, r14, [r17]);
              r17 = r18.renameWorkspace;
              r16 = r16.workspaceId;
              r17 = Reflect.apply(r17, r18, [r16, r19]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 693:
              handler = 721;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 712:
              handler = 721;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 721:
              handler = -1;
              r16 = caught;
              r6 = r16;
              r1[2] = r16;
              r16 = r1[3];
              if (r15 === r16) { block = 760; continue; }
              if (r5 === r16) { block = 751; continue; }
              r1[4] = r4;
              block = 62; continue;
            case 751:
              handler = -1;
              r1[4] = r5;
              block = 62; continue;
            case 760:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 769:
              handler = -1;
              if (r3 === r5) { block = 801; continue; }
              if (r3 === r4) { block = 789; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 789:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 801:
              handler = -1;
              throw r0;
            case 803:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F37817 · ?anon_0_
  function make37817(env) {
    return H.capture(function fn37817(arg1, arg2) {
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
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 794; continue; }
              r0 = arg2;
              r3 = arg1;
              r16 = r2;
              r7 = 3;
              r5 = 1;
              r15 = 0;
              r14 = void 0;
              r13 = true;
              r12 = env.p;
              r11 = r12.p;
              r10 = "misc.drawer.action.deleteWorkspace";
              r9 = false;
              r8 = 4;
              if (r16 === r7) { block = 760; continue; }
            case 64:
              handler = 712;
              r2 = r4;
              r1[7] = r4;
              r16 = r1[6];
              if (r15 === r16) { block = 486; continue; }
              if (r5 === r16) { block = 460; continue; }
              if (r4 === r16) { block = 285; continue; }
              if (r7 === r16) { block = 184; continue; }
              if (r3 === r5) { block = 175; continue; }
              if (r3 === r4) { block = 139; continue; }
              r16 = r1[2];
              r17 = r1[3];
              r17 = r17[21];
              r16 = make38712(r16);
              r16 = Reflect.apply(r17, r14, [r16]);
              r1[5] = r5;
              block = 424; continue;
            case 139:
              handler = 712;
              r1[5] = r15;
              r16 = r1[3];
              r16 = r16[29];
              r16 = Reflect.apply(r16, r14, [r9]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 175:
              handler = 712;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 184:
              handler = 712;
              if (r3 === r5) { block = 276; continue; }
              if (r3 === r4) { block = 240; continue; }
              r16 = r1[2];
              r17 = r1[3];
              r17 = r17[9];
              r16 = r16[0];
              r17 = Reflect.apply(r17, r14, [r16]);
              r1[6] = r8;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 240:
              handler = 712;
              r1[5] = r15;
              r16 = r1[3];
              r16 = r16[29];
              r16 = Reflect.apply(r16, r14, [r9]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 276:
              handler = 712;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 285:
              handler = 712;
              r17 = r1[2];
              r16 = r1[3];
              r18 = r1[4];
              r6 = r18;
              r1[5] = r5;
              r17[2] = r18;
              r18 = r16[21];
              r17 = make38713(r17);
              r17 = Reflect.apply(r18, r14, [r17]);
              r16 = r16[0];
              r17 = r16.softError;
              r19 = r1[2];
              r16 = r1[3];
              if (r17) { block = 368; continue; }
              r20 = r16[43];
              r17 = r16[13];
              r18 = Reflect.apply(r17, r14, [r10]);
              r17 = r19[2];
              r17 = Reflect.apply(r20, r14, [r18, r17]);
              block = 424; continue;
            case 368:
              handler = 712;
              r18 = r16[0];
              r17 = r18.softError;
              r20 = r16.p;
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[9];
              r20 = Reflect.apply(r21, r14, [r20]);
              r20 = r20.errMsg;
              r19 = r19[2];
              r16 = r16[13];
              r16 = Reflect.apply(r20, r14, [r19, r16]);
              r16 = Reflect.apply(r17, r18, [r16]);
            case 424:
              handler = 712;
              r1[5] = r15;
              r16 = r1[3];
              r16 = r16[29];
              r16 = Reflect.apply(r16, r14, [r9]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r16 = {value: void 0, done: true};
              return r16;
            case 460:
              handler = 712;
              r17 = r1[3];
              r16 = r1[4];
              r6 = r16;
              r1[5] = r15;
              r17 = r17[29];
              r17 = Reflect.apply(r17, r14, [r9]);
              throw r16;
            case 486:
              handler = 712;
              if (r3 === r5) { block = 703; continue; }
              if (r3 === r4) { block = 684; continue; }
              r1[3] = r12;
              r16 = H.scope(null);
              r1[2] = r16;
              r18 = r1[0];
              r17 = r1[1];
              r16[0] = r17;
              r16[1] = r14;
              r20 = r11[0];
              r19 = r11[1];
              r19 = r19[10];
              r19 = Reflect.apply(r20, r14, [r19]);
              r20 = r19.noteRecentAction;
              r19 = r12[13];
              r19 = Reflect.apply(r19, r14, [r10]);
              r19 = Reflect.apply(r20, r14, [r19]);
              r20 = r11[0];
              r19 = r11[1];
              r19 = r19[5];
              r19 = Reflect.apply(r20, r14, [r19]);
              r20 = r19.drawerWorkspaceKey;
              r19 = r17;
              if (r19) { block = 600; continue; }
              r19 = r12[5];
            case 600:
              handler = 712;
              r19 = Reflect.apply(r20, r14, [r19, r18]);
              r16[1] = r19;
              r19 = r12[21];
              r16 = make38711(r16);
              r16 = Reflect.apply(r19, r14, [r16]);
              r16 = r12[29];
              r16 = Reflect.apply(r16, r14, [r13]);
              r1[5] = r4;
              r16 = r12[41];
              r17 = Reflect.apply(r16, r14, [r17]);
              r16 = r17.deleteWorkspace;
              r17 = Reflect.apply(r16, r17, [r18]);
              r1[6] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 684:
              handler = 712;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 703:
              handler = 712;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 712:
              handler = -1;
              r16 = caught;
              r6 = r16;
              r1[4] = r16;
              r16 = r1[5];
              if (r15 === r16) { block = 751; continue; }
              if (r5 === r16) { block = 742; continue; }
              r1[6] = r4;
              block = 64; continue;
            case 742:
              handler = -1;
              r1[6] = r5;
              block = 64; continue;
            case 751:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 760:
              handler = -1;
              if (r3 === r5) { block = 792; continue; }
              if (r3 === r4) { block = 780; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 780:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 792:
              handler = -1;
              throw r0;
            case 794:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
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

  // F37818 · ?anon_0_
  function make37818(env) {
    return H.capture(function fn37818(arg1) {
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
              if (r0 === r4) { block = 1349; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r18 = r2;
              r7 = 3;
              r5 = 1;
              r17 = 0;
              r16 = void 0;
              r15 = false;
              r14 = "misc.drawer.action.fork";
              r13 = true;
              r12 = env.p;
              r11 = r12.p;
              r10 = 5;
              r9 = 4;
              r8 = "sessions.newSession";
              if (r18 === r7) { block = 1315; continue; }
            case 71:
              handler = 1267;
              r2 = r4;
              r1[6] = r4;
              r18 = r1[5];
              if (r17 === r18) { block = 875; continue; }
              if (r5 === r18) { block = 832; continue; }
              if (r4 === r18) { block = 555; continue; }
              if (r7 === r18) { block = 346; continue; }
              if (r9 === r18) { block = 187; continue; }
              if (r3 === r5) { block = 178; continue; }
              if (!(r3 === r4)) { block = 726; continue; }
              r1[4] = r17;
              r19 = r1[1];
              r18 = r1[2];
              r20 = r18[33];
              r19 = r19[1];
              r19 = Reflect.apply(r20, r16, [r19]);
              r18 = r18[29];
              r18 = Reflect.apply(r18, r16, [r15]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 178:
              handler = 1267;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 187:
              handler = 1267;
              if (r3 === r5) { block = 337; continue; }
              if (r3 === r4) { block = 284; continue; }
              r18 = r1[1];
              r19 = r1[2];
              r21 = r19[6];
              r20 = r18[3];
              r18 = r18[0];
              r18 = r18.blank;
              if (r18) { block = 242; continue; }
              r18 = r1[1];
              r18 = r18[0];
              r19 = r18.title;
              block = 255; continue;
            case 242:
              handler = 1267;
              r18 = r1[2];
              r18 = r18[13];
              r19 = Reflect.apply(r18, r16, [r8]);
            case 255:
              handler = 1267;
              r18 = r1[1];
              r18 = r18[0];
              r18 = r18.deviceId;
              r18 = Reflect.apply(r21, r16, [r20, r19, r18]);
              r1[4] = r5;
              block = 726; continue;
            case 284:
              handler = 1267;
              r1[4] = r17;
              r19 = r1[1];
              r18 = r1[2];
              r20 = r18[33];
              r19 = r19[1];
              r19 = Reflect.apply(r20, r16, [r19]);
              r18 = r18[29];
              r18 = Reflect.apply(r18, r16, [r15]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 337:
              handler = 1267;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 346:
              handler = 1267;
              if (r3 === r5) { block = 546; continue; }
              if (r3 === r4) { block = 493; continue; }
              r18 = r1[1];
              r18[3] = r0;
              r19 = r18[3];
              if (!r19) { block = 440; continue; }
              r19 = r1[2];
              r19 = r19.p;
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[14];
              r19 = Reflect.apply(r20, r16, [r19]);
              r20 = r19.getSessionStore;
              r19 = r18[2];
              r21 = Reflect.apply(r20, r16, [r19]);
              r20 = r21.recordFork;
              r19 = r18[3];
              r18 = r18[0];
              r18 = r18.sessionId;
              r18 = Reflect.apply(r20, r21, [r19, r18]);
            case 440:
              handler = 1267;
              r18 = r1[1];
              r19 = r1[2];
              r19 = r19[9];
              r18 = r18[0];
              r18 = r18.deviceId;
              r19 = Reflect.apply(r19, r16, [r18]);
              r1[5] = r9;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 493:
              handler = 1267;
              r1[4] = r17;
              r19 = r1[1];
              r18 = r1[2];
              r20 = r18[33];
              r19 = r19[1];
              r19 = Reflect.apply(r20, r16, [r19]);
              r18 = r18[29];
              r18 = Reflect.apply(r18, r16, [r15]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 546:
              handler = 1267;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 555:
              handler = 1267;
              r18 = r1[1];
              r19 = r1[2];
              r20 = r1[3];
              r6 = r20;
              r1[4] = r5;
              r18[4] = r20;
              r19 = r19.p;
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[13];
              r19 = Reflect.apply(r20, r16, [r19]);
              r19 = r19.isAmbiguousWriteFailure;
              r18 = r18[4];
              r18 = Reflect.apply(r19, r16, [r18]);
              if (r18) { block = 779; continue; }
              r18 = r1[2];
              r18 = r18[0];
              r19 = r18.softError;
              r21 = r1[1];
              r18 = r1[2];
              if (r19) { block = 670; continue; }
              r22 = r18[43];
              r19 = r18[13];
              r20 = Reflect.apply(r19, r16, [r14]);
              r19 = r21[4];
              r19 = Reflect.apply(r22, r16, [r20, r19]);
              block = 726; continue;
            case 670:
              handler = 1267;
              r20 = r18[0];
              r19 = r20.softError;
              r22 = r18.p;
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[9];
              r22 = Reflect.apply(r23, r16, [r22]);
              r22 = r22.errMsg;
              r21 = r21[4];
              r18 = r18[13];
              r18 = Reflect.apply(r22, r16, [r21, r18]);
              r18 = Reflect.apply(r19, r20, [r18]);
            case 726:
              handler = 1267;
              r1[4] = r17;
              r19 = r1[1];
              r18 = r1[2];
              r20 = r18[33];
              r19 = r19[1];
              r19 = Reflect.apply(r20, r16, [r19]);
              r18 = r18[29];
              r18 = Reflect.apply(r18, r16, [r15]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r18 = {value: void 0, done: true};
              return r18;
            case 779:
              handler = 1267;
              r18 = r1[1];
              r19 = r1[2];
              r19 = r19[9];
              r18 = r18[0];
              r18 = r18.deviceId;
              r19 = Reflect.apply(r19, r16, [r18]);
              r1[5] = r10;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 832:
              handler = 1267;
              r20 = r1[1];
              r19 = r1[2];
              r18 = r1[3];
              r6 = r18;
              r1[4] = r17;
              r21 = r19[33];
              r20 = r20[1];
              r20 = Reflect.apply(r21, r16, [r20]);
              r19 = r19[29];
              r19 = Reflect.apply(r19, r16, [r15]);
              throw r18;
            case 875:
              handler = 1267;
              if (r3 === r5) { block = 1258; continue; }
              if (r3 === r4) { block = 1239; continue; }
              r1[2] = r12;
              r19 = H.scope(null);
              r1[1] = r19;
              r18 = r1[0];
              r19[0] = r18;
              r19[1] = r16;
              r19[2] = r16;
              r19[3] = r16;
              r21 = r11[0];
              r20 = r11[1];
              r20 = r20[5];
              r20 = Reflect.apply(r21, r16, [r20]);
              r22 = r20.drawerSessionKey;
              r21 = r18.deviceId;
              if (r21) { block = 958; continue; }
              r21 = r12[5];
            case 958:
              handler = 1267;
              r20 = r18.sessionId;
              r21 = Reflect.apply(r22, r16, [r21, r20]);
              r19[1] = r21;
              r20 = r12[32];
              r20 = Reflect.apply(r20, r16, [r21]);
              if (r20) { block = 1004; continue; }
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r20 = {value: void 0, done: true};
              return r20;
            case 1004:
              handler = 1267;
              r1[4] = r5;
              r22 = r11[0];
              r20 = r11[1];
              r20 = r20[10];
              r20 = Reflect.apply(r22, r16, [r20]);
              r22 = r20.noteRecentAction;
              r20 = r12[13];
              r20 = Reflect.apply(r20, r16, [r14]);
              r20 = Reflect.apply(r22, r16, [r20]);
              r20 = r12[29];
              r20 = Reflect.apply(r20, r16, [r13]);
              r22 = r11[0];
              r20 = r11[1];
              r20 = r20[11];
              r20 = Reflect.apply(r22, r16, [r20]);
              r20 = r20.isHostBackedSession;
              r20 = Reflect.apply(r20, r16, [r18]);
              if (r20) { block = 1174; continue; }
              r22 = r11[0];
              r20 = r11[1];
              r20 = r20[12];
              r20 = Reflect.apply(r22, r16, [r20]);
              r23 = r20.deferSessionAction;
              r20 = r12[39];
              r22 = Reflect.apply(r20, r16, [r18]);
              r20 = {kind: "fork"};
              r20 = Reflect.apply(r23, r16, [r22, r20]);
              r1[4] = r17;
              r20 = r12[33];
              r20 = Reflect.apply(r20, r16, [r21]);
              r20 = r12[29];
              r20 = Reflect.apply(r20, r16, [r15]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r20 = {value: void 0, done: true};
              return r20;
            case 1174:
              handler = 1267;
              r1[4] = r4;
              r21 = r12[41];
              r20 = r18.deviceId;
              r20 = Reflect.apply(r21, r16, [r20]);
              r19[2] = r20;
              r19 = r20.fork;
              r18 = r18.sessionId;
              r19 = Reflect.apply(r19, r20, [r18]);
              r1[5] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 1239:
              handler = 1267;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 1258:
              handler = 1267;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 1267:
              handler = -1;
              r18 = caught;
              r6 = r18;
              r1[3] = r18;
              r18 = r1[4];
              if (r17 === r18) { block = 1306; continue; }
              if (r5 === r18) { block = 1297; continue; }
              r1[5] = r4;
              block = 71; continue;
            case 1297:
              handler = -1;
              r1[5] = r5;
              block = 71; continue;
            case 1306:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 1315:
              handler = -1;
              if (r3 === r5) { block = 1347; continue; }
              if (r3 === r4) { block = 1335; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1335:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1347:
              handler = -1;
              throw r0;
            case 1349:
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

  // F37819 · undoRequest
  function make37819(env) {
    return H.capture(function undoRequest() {
      const get_p = env.p;
      const value = get_p[41];
      const value2 = env[1];
      const value3 = value(value2);
      const get_unarchiveSession = value3.unarchiveSession;
      const value4 = env[0];
      const get_sessionId = value4.sessionId;
      return Reflect.apply(get_unarchiveSession, value3, [get_sessionId]);
    }, env);
  }

  // F37820 · undoOptimistic
  function make37820(env) {
    return H.capture(function undoOptimistic() {
      const get_p = env.p;
      const value = get_p[16];
      const value2 = make38714(env);
      return value(value2);
    }, env);
  }

  // F37821 · undoFail
  function make37821(env) {
    return H.capture(function undoFail(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r5 = arg1;
      r2 = env.p;
      r4 = r2[16];
      r0 = void 0;
      r3 = make38715(r1);
      r3 = Reflect.apply(r4, r0, [r3]);
      r3 = env.p.p;
      r4 = r3[0];
      r3 = r3[1];
      r3 = r3[13];
      r3 = Reflect.apply(r4, r0, [r3]);
      r3 = r3.isAmbiguousWriteFailure;
      r3 = Reflect.apply(r3, r0, [r5]);
      if (!(r3)) {
        r4 = r2[43];
        r6 = r2[13];
        r3 = "drawer.action.unarchive";
        r3 = Reflect.apply(r6, r0, [r3]);
        r3 = Reflect.apply(r4, r0, [r3, r5]);
      } else {
        r2 = r2[9];
        r1 = r1[1];
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      return r0;
    }, env);
  }

  // F37822 · refresh
  function make37822(env) {
    return H.capture(function refresh() {
      const get_p = env.p;
      const value = get_p[9];
      const value2 = env[1];
      value(value2);
      const value3 = get_p[10];
      value3();
      return void 0;
    }, env);
  }

  // F37823 · ?anon_0_
  function make37823(env) {
    return H.capture(function fn37823() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35;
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
              if (r0 === r4) { block = 1746; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r19 = r2;
              r7 = 3;
              r5 = 1;
              r18 = 0;
              r17 = void 0;
              r16 = false;
              r15 = true;
              r14 = env.p;
              r13 = r14.p.p;
              r12 = 5;
              r11 = "drawer.action.archive";
              r10 = 4;
              r9 = null;
              r8 = "cancelled";
              if (r19 === r7) { block = 1712; continue; }
            case 73:
              handler = 1664;
              r2 = r4;
              r1[5] = r4;
              r19 = r1[4];
              if (r18 === r19) { block = 1293; continue; }
              if (r5 === r19) { block = 1200; continue; }
              if (r4 === r19) { block = 923; continue; }
              if (r7 === r19) { block = 397; continue; }
              if (r10 === r19) { block = 242; continue; }
              if (r3 === r5) { block = 233; continue; }
              if (!(r3 === r4)) { block = 1035; continue; }
              r1[3] = r18;
              r19 = r1[0];
              r20 = r19[0];
              if (r20) { block = 171; continue; }
              r20 = r1[1];
              r20 = r20.p;
              r20 = r20[16];
              r19 = r19.p;
              r19 = make38717(r19);
              r19 = Reflect.apply(r20, r17, [r19]);
            case 171:
              handler = 1664;
              r19 = r1[1];
              r20 = r19.p;
              r22 = r20[36];
              r21 = r19[2];
              r21 = Reflect.apply(r22, r17, [r21]);
              r21 = r20[29];
              r21 = Reflect.apply(r21, r17, [r16]);
              r20 = r20[33];
              r19 = r19[2];
              r19 = Reflect.apply(r20, r17, [r19]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 233:
              handler = 1664;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 242:
              handler = 1664;
              if (r3 === r5) { block = 388; continue; }
              if (r3 === r4) { block = 285; continue; }
              r19 = r1[1];
              r19 = r19.p;
              r20 = r19[8];
              if (!r20) { block = 276; continue; }
              r19 = r19[10];
              r19 = Reflect.apply(r19, r17, []);
            case 276:
              handler = 1664;
              r1[3] = r5;
              block = 1035; continue;
            case 285:
              handler = 1664;
              r1[3] = r18;
              r19 = r1[0];
              r20 = r19[0];
              if (r20) { block = 326; continue; }
              r20 = r1[1];
              r20 = r20.p;
              r20 = r20[16];
              r19 = r19.p;
              r19 = make38717(r19);
              r19 = Reflect.apply(r20, r17, [r19]);
            case 326:
              handler = 1664;
              r19 = r1[1];
              r20 = r19.p;
              r22 = r20[36];
              r21 = r19[2];
              r21 = Reflect.apply(r22, r17, [r21]);
              r21 = r20[29];
              r21 = Reflect.apply(r21, r17, [r16]);
              r20 = r20[33];
              r19 = r19[2];
              r19 = Reflect.apply(r20, r17, [r19]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 388:
              handler = 1664;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 397:
              handler = 1664;
              if (r3 === r5) { block = 914; continue; }
              if (r3 === r4) { block = 811; continue; }
              r19 = r1[0];
              r19[1] = r0;
              r19 = r19[1];
              if (r19 === r8) { block = 692; continue; }
              r19 = r1[1];
              r20 = r19.p;
              r20 = r20[35];
              r19 = r19[2];
              r19 = Reflect.apply(r20, r17, [r19]);
              if (r19) { block = 692; continue; }
              r20 = r1[0];
              r19 = r1[1];
              r20[0] = r15;
              r21 = r19.p;
              r21 = r21[16];
              r20 = r20.p;
              r20 = make38719(r20);
              r20 = Reflect.apply(r21, r17, [r20]);
              r19 = r19[0];
              r19 = r19.running;
              if (!r19) { block = 515; continue; }
              r19 = r1[1];
              r19 = r19[3];
              r19 = Reflect.apply(r19, r17, []);
            case 515:
              handler = 1664;
              r19 = r1[0];
              r20 = r1[1];
              r21 = r20.p;
              r21 = r21[15];
              r21 = r21.current;
              r19[2] = r21;
              r20 = r20[0];
              r20 = r20.sessionId;
              r19 = r19[2];
              r19 = r19.sessionId;
              if (!(r20 === r19)) { block = 644; continue; }
              r19 = r1[0];
              r19 = r19[2];
              r19 = r19.deviceId;
              if (!r19) { block = 624; continue; }
              r19 = r1[1];
              r19 = r19[0];
              r19 = r19.deviceId;
              if (!r19) { block = 624; continue; }
              r19 = r1[0];
              r20 = r1[1];
              r20 = r20[0];
              r20 = r20.deviceId;
              r19 = r19[2];
              r19 = r19.deviceId;
              if (!(r20 === r19)) { block = 644; continue; }
            case 624:
              handler = 1664;
              r19 = r1[1];
              r19 = r19.p;
              r19 = r19[7];
              if (r19 == r9) { block = 644; continue; }
              r19 = Reflect.apply(r19, r17, []);
            case 644:
              handler = 1664;
              r19 = r1[1];
              r20 = r19.p;
              r20 = r20[9];
              r19 = r19[1];
              r20 = Reflect.apply(r20, r17, [r19]);
              r1[4] = r10;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r19 = {value: null, done: false};
              r19.value = r20;
              return r19;
            case 692:
              handler = 1664;
              r19 = r1[1];
              r19 = r19.p;
              r19 = r19[37];
              r19 = Reflect.apply(r19, r17, []);
              r1[3] = r18;
              r19 = r1[0];
              r20 = r19[0];
              if (r20) { block = 749; continue; }
              r20 = r1[1];
              r20 = r20.p;
              r20 = r20[16];
              r19 = r19.p;
              r19 = make38717(r19);
              r19 = Reflect.apply(r20, r17, [r19]);
            case 749:
              handler = 1664;
              r19 = r1[1];
              r20 = r19.p;
              r22 = r20[36];
              r21 = r19[2];
              r21 = Reflect.apply(r22, r17, [r21]);
              r21 = r20[29];
              r21 = Reflect.apply(r21, r17, [r16]);
              r20 = r20[33];
              r19 = r19[2];
              r19 = Reflect.apply(r20, r17, [r19]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r19 = {value: void 0, done: true};
              return r19;
            case 811:
              handler = 1664;
              r1[3] = r18;
              r19 = r1[0];
              r20 = r19[0];
              if (r20) { block = 852; continue; }
              r20 = r1[1];
              r20 = r20.p;
              r20 = r20[16];
              r19 = r19.p;
              r19 = make38717(r19);
              r19 = Reflect.apply(r20, r17, [r19]);
            case 852:
              handler = 1664;
              r19 = r1[1];
              r20 = r19.p;
              r22 = r20[36];
              r21 = r19[2];
              r21 = Reflect.apply(r22, r17, [r21]);
              r21 = r20[29];
              r21 = Reflect.apply(r21, r17, [r16]);
              r20 = r20[33];
              r19 = r19[2];
              r19 = Reflect.apply(r20, r17, [r19]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 914:
              handler = 1664;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 923:
              handler = 1664;
              r19 = r1[0];
              r20 = r1[1];
              r21 = r1[2];
              r6 = r21;
              r1[3] = r5;
              r19[3] = r21;
              r21 = r20.p;
              r21 = r21[37];
              r21 = Reflect.apply(r21, r17, []);
              r20 = r20.p.p;
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[13];
              r20 = Reflect.apply(r21, r17, [r20]);
              r20 = r20.isAmbiguousWriteFailure;
              r19 = r19[3];
              r22 = Reflect.apply(r20, r17, [r19]);
              r21 = r1[0];
              r19 = r1[1];
              r20 = r19.p;
              if (r22) { block = 1138; continue; }
              r24 = r20[43];
              r22 = r20[13];
              r23 = Reflect.apply(r22, r17, [r11]);
              r22 = r21[3];
              r22 = Reflect.apply(r24, r17, [r23, r22]);
            case 1035:
              handler = 1664;
              r1[3] = r18;
              r22 = r1[0];
              r23 = r22[0];
              if (r23) { block = 1076; continue; }
              r23 = r1[1];
              r23 = r23.p;
              r23 = r23[16];
              r22 = r22.p;
              r22 = make38717(r22);
              r22 = Reflect.apply(r23, r17, [r22]);
            case 1076:
              handler = 1664;
              r22 = r1[1];
              r23 = r22.p;
              r25 = r23[36];
              r24 = r22[2];
              r24 = Reflect.apply(r25, r17, [r24]);
              r24 = r23[29];
              r24 = Reflect.apply(r24, r17, [r16]);
              r23 = r23[33];
              r22 = r22[2];
              r22 = Reflect.apply(r23, r17, [r22]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r22 = {value: void 0, done: true};
              return r22;
            case 1138:
              handler = 1664;
              r21[0] = r15;
              r22 = r20[16];
              r21 = r21.p;
              r21 = make38720(r21);
              r21 = Reflect.apply(r22, r17, [r21]);
              r20 = r20[9];
              r19 = r19[1];
              r20 = Reflect.apply(r20, r17, [r19]);
              r1[4] = r12;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r19 = {value: null, done: false};
              r19.value = r20;
              return r19;
            case 1200:
              handler = 1664;
              r20 = r1[0];
              r19 = r1[2];
              r6 = r19;
              r1[3] = r18;
              r21 = r20[0];
              if (r21) { block = 1248; continue; }
              r21 = r1[1];
              r21 = r21.p;
              r21 = r21[16];
              r20 = r20.p;
              r20 = make38717(r20);
              r20 = Reflect.apply(r21, r17, [r20]);
            case 1248:
              handler = 1664;
              r20 = r1[1];
              r21 = r20.p;
              r23 = r21[36];
              r22 = r20[2];
              r22 = Reflect.apply(r23, r17, [r22]);
              r22 = r21[29];
              r22 = Reflect.apply(r22, r17, [r16]);
              r21 = r21[33];
              r20 = r20[2];
              r20 = Reflect.apply(r21, r17, [r20]);
              throw r19;
            case 1293:
              handler = 1664;
              if (r3 === r5) { block = 1655; continue; }
              if (r3 === r4) { block = 1636; continue; }
              r1[1] = r14;
              r22 = H.scope(r14);
              r1[0] = r22;
              r22[1] = r17;
              r22[2] = r17;
              r22[0] = r16;
              r1[3] = r4;
              r20 = r13[0];
              r19 = r13[1];
              r19 = r19[11];
              r19 = Reflect.apply(r20, r17, [r19]);
              r20 = r19.isHostBackedSession;
              r19 = r14[0];
              r21 = Reflect.apply(r20, r17, [r19]);
              r20 = r13[0];
              r19 = r13[1];
              if (r21) { block = 1537; continue; }
              r21 = r19[12];
              r21 = Reflect.apply(r20, r17, [r21]);
              r25 = r21.deferSessionAction;
              r21 = r14.p;
              r24 = r21[39];
              r23 = r14[0];
              r24 = Reflect.apply(r24, r17, [r23]);
              r23 = {kind: "archive"};
              r23 = Reflect.apply(r25, r17, [r24, r23]);
              r22[0] = r15;
              r24 = r21[16];
              r23 = make38716(r14);
              r23 = Reflect.apply(r24, r17, [r23]);
              r23 = r14[3];
              r23 = Reflect.apply(r23, r17, []);
              r1[3] = r18;
              r22 = r22[0];
              if (r22) { block = 1483; continue; }
              r23 = r21[16];
              r22 = make38717(r14);
              r22 = Reflect.apply(r23, r17, [r22]);
            case 1483:
              handler = 1664;
              r23 = r21[36];
              r22 = r14[2];
              r22 = Reflect.apply(r23, r17, [r22]);
              r22 = r21[29];
              r22 = Reflect.apply(r22, r17, [r16]);
              r22 = r21[33];
              r21 = r14[2];
              r21 = Reflect.apply(r22, r17, [r21]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r21 = {value: void 0, done: true};
              return r21;
            case 1537:
              handler = 1664;
              r19 = r19[7];
              r19 = Reflect.apply(r20, r17, [r19]);
              r20 = r19.archiveSessionFlow;
              r19 = {sessionId: null, archive: null, confirm: null, texts: null};
              r21 = r14[0];
              r21 = r21.sessionId;
              r19.sessionId = r21;
              r21 = make38718(r14);
              r19.archive = r21;
              r21 = r14.p;
              r22 = r21[14];
              r19.confirm = r22;
              r21 = r21[42];
              r19.texts = r21;
              r20 = Reflect.apply(r20, r17, [r19]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r19 = {value: null, done: false};
              r19.value = r20;
              return r19;
            case 1636:
              handler = 1664;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 1655:
              handler = 1664;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 1664:
              handler = -1;
              r19 = caught;
              r6 = r19;
              r1[2] = r19;
              r19 = r1[3];
              if (r18 === r19) { block = 1703; continue; }
              if (r5 === r19) { block = 1694; continue; }
              r1[4] = r4;
              block = 73; continue;
            case 1694:
              handler = -1;
              r1[4] = r5;
              block = 73; continue;
            case 1703:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 1712:
              handler = -1;
              if (r3 === r5) { block = 1744; continue; }
              if (r3 === r4) { block = 1732; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1732:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1744:
              handler = -1;
              throw r0;
            case 1746:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r27 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r27);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37824 · ?anon_0_
  function make37824(env) {
    return H.capture(function fn37824(arg1) {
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
              if (r0 === r4) { block = 1186; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r17 = r2;
              r7 = 3;
              r5 = 1;
              r16 = 0;
              r15 = void 0;
              r14 = false;
              r13 = true;
              r12 = "drawer.action.unpin";
              r11 = "drawer.action.pin";
              r10 = env.p;
              r9 = 5;
              r8 = 4;
              if (r17 === r7) { block = 1152; continue; }
            case 67:
              handler = 1104;
              r2 = r4;
              r1[6] = r4;
              r17 = r1[5];
              if (r16 === r17) { block = 662; continue; }
              if (r5 === r17) { block = 619; continue; }
              if (r4 === r17) { block = 424; continue; }
              if (r7 === r17) { block = 306; continue; }
              if (r8 === r17) { block = 206; continue; }
              if (r3 === r5) { block = 197; continue; }
              if (r3 === r4) { block = 144; continue; }
              r17 = r1[1];
              r18 = r1[2];
              r18 = r18[18];
              r17 = r17[2];
              r17 = Reflect.apply(r18, r15, [r17]);
              block = 526; continue;
            case 144:
              handler = 1104;
              r1[4] = r16;
              r18 = r1[1];
              r17 = r1[2];
              r19 = r17[33];
              r18 = r18[2];
              r18 = Reflect.apply(r19, r15, [r18]);
              r17 = r17[29];
              r17 = Reflect.apply(r17, r15, [r14]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 197:
              handler = 1104;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 206:
              handler = 1104;
              if (r3 === r5) { block = 297; continue; }
              if (r3 === r4) { block = 244; continue; }
              r17 = r1[1];
              r18 = r1[2];
              r18 = r18[18];
              r17 = r17[2];
              r17 = Reflect.apply(r18, r15, [r17]);
              r1[4] = r5;
              block = 526; continue;
            case 244:
              handler = 1104;
              r1[4] = r16;
              r18 = r1[1];
              r17 = r1[2];
              r19 = r17[33];
              r18 = r18[2];
              r18 = Reflect.apply(r19, r15, [r18]);
              r17 = r17[29];
              r17 = Reflect.apply(r17, r15, [r14]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 297:
              handler = 1104;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 306:
              handler = 1104;
              if (r3 === r5) { block = 415; continue; }
              if (r3 === r4) { block = 362; continue; }
              r17 = r1[1];
              r18 = r1[2];
              r18 = r18[9];
              r17 = r17[0];
              r18 = Reflect.apply(r18, r15, [r17]);
              r1[5] = r8;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 362:
              handler = 1104;
              r1[4] = r16;
              r18 = r1[1];
              r17 = r1[2];
              r19 = r17[33];
              r18 = r18[2];
              r18 = Reflect.apply(r19, r15, [r18]);
              r17 = r17[29];
              r17 = Reflect.apply(r17, r15, [r14]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 415:
              handler = 1104;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 424:
              handler = 1104;
              r17 = r1[1];
              r18 = r1[2];
              r19 = r1[3];
              r6 = r19;
              r1[4] = r5;
              r17[4] = r19;
              r18 = r18.p;
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[13];
              r18 = Reflect.apply(r19, r15, [r18]);
              r18 = r18.isAmbiguousWriteFailure;
              r17 = r17[4];
              r19 = Reflect.apply(r18, r15, [r17]);
              r17 = r1[1];
              r18 = r1[2];
              if (r19) { block = 579; continue; }
              r20 = r18[17];
              r19 = make38722(r17);
              r19 = Reflect.apply(r20, r15, [r19]);
              r21 = r18[43];
              r20 = r17[3];
              r19 = r17[4];
              r19 = Reflect.apply(r21, r15, [r20, r19]);
            case 526:
              handler = 1104;
              r1[4] = r16;
              r20 = r1[1];
              r19 = r1[2];
              r21 = r19[33];
              r20 = r20[2];
              r20 = Reflect.apply(r21, r15, [r20]);
              r19 = r19[29];
              r19 = Reflect.apply(r19, r15, [r14]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r19 = {value: void 0, done: true};
              return r19;
            case 579:
              handler = 1104;
              r18 = r18[9];
              r17 = r17[0];
              r18 = Reflect.apply(r18, r15, [r17]);
              r1[5] = r9;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 619:
              handler = 1104;
              r19 = r1[1];
              r18 = r1[2];
              r17 = r1[3];
              r6 = r17;
              r1[4] = r16;
              r20 = r18[33];
              r19 = r19[2];
              r19 = Reflect.apply(r20, r15, [r19]);
              r18 = r18[29];
              r18 = Reflect.apply(r18, r15, [r14]);
              throw r17;
            case 662:
              handler = 1104;
              if (r3 === r5) { block = 1095; continue; }
              if (r3 === r4) { block = 1076; continue; }
              r1[2] = r10;
              r21 = H.scope(null);
              r1[1] = r21;
              r17 = r1[0];
              r21[0] = r15;
              r21[1] = r15;
              r21[2] = r15;
              r21[3] = r15;
              r24 = r17.deviceId;
              if (r24) { block = 722; continue; }
              r24 = r10[5];
            case 722:
              handler = 1104;
              r21[0] = r24;
              r23 = r17.pinned;
              r20 = !r23;
              r21[1] = r20;
              r18 = r10.p;
              r22 = r18[0];
              r19 = r18[1];
              r19 = r19[5];
              r19 = Reflect.apply(r22, r15, [r19]);
              r22 = r19.drawerSessionKey;
              r19 = r17.sessionId;
              r19 = Reflect.apply(r22, r15, [r24, r19]);
              r21[2] = r19;
              r22 = r10[32];
              r22 = Reflect.apply(r22, r15, [r19]);
              if (r22) { block = 812; continue; }
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r22 = {value: void 0, done: true};
              return r22;
            case 812:
              handler = 1104;
              r1[4] = r5;
              r22 = r10[13];
              if (r23) { block = 830; continue; }
              r23 = Reflect.apply(r22, r15, [r11]);
              block = 835; continue;
            case 830:
              handler = 1104;
              r23 = Reflect.apply(r22, r15, [r12]);
            case 835:
              handler = 1104;
              r21[3] = r23;
              r24 = r18[0];
              r22 = r18[1];
              r22 = r22[10];
              r22 = Reflect.apply(r24, r15, [r22]);
              r22 = r22.noteRecentAction;
              r22 = Reflect.apply(r22, r15, [r23]);
              r22 = r10[17];
              r21 = make38721(r21);
              r21 = Reflect.apply(r22, r15, [r21]);
              r21 = r10[29];
              r21 = Reflect.apply(r21, r15, [r13]);
              r22 = r18[0];
              r21 = r18[1];
              r21 = r21[11];
              r21 = Reflect.apply(r22, r15, [r21]);
              r21 = r21.isHostBackedSession;
              r21 = Reflect.apply(r21, r15, [r17]);
              if (r21) { block = 1014; continue; }
              r21 = r18[0];
              r18 = r18[1];
              r18 = r18[12];
              r18 = Reflect.apply(r21, r15, [r18]);
              r22 = r18.deferSessionAction;
              r18 = r10[39];
              r21 = Reflect.apply(r18, r15, [r17]);
              r18 = {kind: "pin", pinned: null};
              r18.pinned = r20;
              r18 = Reflect.apply(r22, r15, [r21, r18]);
              r1[4] = r16;
              r18 = r10[33];
              r18 = Reflect.apply(r18, r15, [r19]);
              r18 = r10[29];
              r18 = Reflect.apply(r18, r15, [r14]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r18 = {value: void 0, done: true};
              return r18;
            case 1014:
              handler = 1104;
              r1[4] = r4;
              r19 = r10[41];
              r18 = r17.deviceId;
              r19 = Reflect.apply(r19, r15, [r18]);
              r18 = r19.pinSession;
              r17 = r17.sessionId;
              r18 = Reflect.apply(r18, r19, [r17, r20]);
              r1[5] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 1076:
              handler = 1104;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 1095:
              handler = 1104;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 1104:
              handler = -1;
              r17 = caught;
              r6 = r17;
              r1[3] = r17;
              r17 = r1[4];
              if (r16 === r17) { block = 1143; continue; }
              if (r5 === r17) { block = 1134; continue; }
              r1[5] = r4;
              block = 67; continue;
            case 1134:
              handler = -1;
              r1[5] = r5;
              block = 67; continue;
            case 1143:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 1152:
              handler = -1;
              if (r3 === r5) { block = 1184; continue; }
              if (r3 === r4) { block = 1172; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1172:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1184:
              handler = -1;
              throw r0;
            case 1186:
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

  // F37825 · ?anon_0_
  function make37825(env) {
    return H.capture(function fn37825(arg1) {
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
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1149; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r17 = r2;
              r7 = 3;
              r5 = 1;
              r16 = 0;
              r15 = void 0;
              r14 = "drawer.action.unarchive";
              r13 = true;
              r12 = false;
              r11 = env.p;
              r10 = r11.p;
              r9 = 5;
              r8 = 4;
              if (r17 === r7) { block = 1115; continue; }
            case 67:
              handler = 1067;
              r2 = r4;
              r1[6] = r4;
              r17 = r1[5];
              if (r16 === r17) { block = 698; continue; }
              if (r5 === r17) { block = 655; continue; }
              if (r4 === r17) { block = 451; continue; }
              if (r7 === r17) { block = 311; continue; }
              if (r8 === r17) { block = 220; continue; }
              if (r3 === r5) { block = 211; continue; }
              if (r3 === r4) { block = 158; continue; }
              r17 = r1[1];
              r18 = r1[2];
              r20 = r18[16];
              r19 = make38724(r17);
              r19 = Reflect.apply(r20, r15, [r19]);
              r18 = r18[12];
              r17 = r17[1];
              r17 = Reflect.apply(r18, r15, [r17]);
              block = 557; continue;
            case 158:
              handler = 1067;
              r1[4] = r16;
              r18 = r1[1];
              r17 = r1[2];
              r19 = r17[33];
              r18 = r18[1];
              r18 = Reflect.apply(r19, r15, [r18]);
              r17 = r17[29];
              r17 = Reflect.apply(r17, r15, [r12]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 211:
              handler = 1067;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 220:
              handler = 1067;
              if (r3 === r5) { block = 302; continue; }
              if (r3 === r4) { block = 249; continue; }
              r17 = r1[2];
              r17 = r17[10];
              r17 = Reflect.apply(r17, r15, []);
              r1[4] = r5;
              block = 557; continue;
            case 249:
              handler = 1067;
              r1[4] = r16;
              r18 = r1[1];
              r17 = r1[2];
              r19 = r17[33];
              r18 = r18[1];
              r18 = Reflect.apply(r19, r15, [r18]);
              r17 = r17[29];
              r17 = Reflect.apply(r17, r15, [r12]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 302:
              handler = 1067;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 311:
              handler = 1067;
              if (r3 === r5) { block = 442; continue; }
              if (r3 === r4) { block = 389; continue; }
              r17 = r1[1];
              r18 = r1[2];
              r20 = r18[16];
              r19 = make38723(r17);
              r19 = Reflect.apply(r20, r15, [r19]);
              r18 = r18[9];
              r17 = r17[0];
              r17 = r17.deviceId;
              r18 = Reflect.apply(r18, r15, [r17]);
              r1[5] = r8;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 389:
              handler = 1067;
              r1[4] = r16;
              r18 = r1[1];
              r17 = r1[2];
              r19 = r17[33];
              r18 = r18[1];
              r18 = Reflect.apply(r19, r15, [r18]);
              r17 = r17[29];
              r17 = Reflect.apply(r17, r15, [r12]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 442:
              handler = 1067;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 451:
              handler = 1067;
              r17 = r1[1];
              r18 = r1[2];
              r19 = r1[3];
              r6 = r19;
              r1[4] = r5;
              r17[3] = r19;
              r18 = r18.p;
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[13];
              r18 = Reflect.apply(r19, r15, [r18]);
              r18 = r18.isAmbiguousWriteFailure;
              r17 = r17[3];
              r19 = Reflect.apply(r18, r15, [r17]);
              r17 = r1[1];
              r18 = r1[2];
              if (r19) { block = 610; continue; }
              r20 = r18[12];
              r19 = r17[1];
              r19 = Reflect.apply(r20, r15, [r19]);
              r21 = r18[43];
              r19 = r18[13];
              r20 = Reflect.apply(r19, r15, [r14]);
              r19 = r17[3];
              r19 = Reflect.apply(r21, r15, [r20, r19]);
            case 557:
              handler = 1067;
              r1[4] = r16;
              r20 = r1[1];
              r19 = r1[2];
              r21 = r19[33];
              r20 = r20[1];
              r20 = Reflect.apply(r21, r15, [r20]);
              r19 = r19[29];
              r19 = Reflect.apply(r19, r15, [r12]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r19 = {value: void 0, done: true};
              return r19;
            case 610:
              handler = 1067;
              r18 = r18[9];
              r17 = r17[0];
              r17 = r17.deviceId;
              r18 = Reflect.apply(r18, r15, [r17]);
              r1[5] = r9;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 655:
              handler = 1067;
              r19 = r1[1];
              r18 = r1[2];
              r17 = r1[3];
              r6 = r17;
              r1[4] = r16;
              r20 = r18[33];
              r19 = r19[1];
              r19 = Reflect.apply(r20, r15, [r19]);
              r18 = r18[29];
              r18 = Reflect.apply(r18, r15, [r12]);
              throw r17;
            case 698:
              handler = 1067;
              if (r3 === r5) { block = 1058; continue; }
              if (r3 === r4) { block = 1039; continue; }
              r1[2] = r11;
              r19 = H.scope(null);
              r1[1] = r19;
              r17 = r1[0];
              r19[0] = r17;
              r19[1] = r15;
              r19[2] = r15;
              r20 = r10[0];
              r18 = r10[1];
              r18 = r18[5];
              r18 = Reflect.apply(r20, r15, [r18]);
              r21 = r18.drawerSessionKey;
              r20 = r17.deviceId;
              r18 = r17.sessionId;
              r20 = Reflect.apply(r21, r15, [r20, r18]);
              r19[1] = r20;
              r18 = r11[32];
              r18 = Reflect.apply(r18, r15, [r20]);
              if (r18) { block = 816; continue; }
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r18 = {value: void 0, done: true};
              return r18;
            case 816:
              handler = 1067;
              r1[4] = r5;
              r21 = r10[0];
              r18 = r10[1];
              r18 = r18[11];
              r18 = Reflect.apply(r21, r15, [r18]);
              r18 = r18.isHostBackedSession;
              r18 = Reflect.apply(r18, r15, [r17]);
              if (r18) { block = 892; continue; }
              r1[4] = r16;
              r18 = r11[33];
              r18 = Reflect.apply(r18, r15, [r20]);
              r18 = r11[29];
              r18 = Reflect.apply(r18, r15, [r12]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r18 = {value: void 0, done: true};
              return r18;
            case 892:
              handler = 1067;
              r21 = r10[0];
              r18 = r10[1];
              r18 = r18[10];
              r18 = Reflect.apply(r21, r15, [r18]);
              r21 = r18.noteRecentAction;
              r18 = r11[13];
              r18 = Reflect.apply(r18, r15, [r14]);
              r18 = Reflect.apply(r21, r15, [r18]);
              r18 = r11[11];
              r18 = Reflect.apply(r18, r15, [r20]);
              r18 = r11[29];
              r18 = Reflect.apply(r18, r15, [r13]);
              r21 = r10[4];
              r20 = r17.deviceId;
              if (r20) { block = 963; continue; }
              r20 = r11[5];
            case 963:
              handler = 1067;
              r18 = r17.sessionId;
              r18 = Reflect.apply(r21, r15, [r20, r18]);
              r19[2] = r18;
              r1[4] = r4;
              r19 = r11[41];
              r18 = r17.deviceId;
              r19 = Reflect.apply(r19, r15, [r18]);
              r18 = r19.unarchiveSession;
              r17 = r17.sessionId;
              r18 = Reflect.apply(r18, r19, [r17]);
              r1[5] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 1039:
              handler = 1067;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 1058:
              handler = 1067;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 1067:
              handler = -1;
              r17 = caught;
              r6 = r17;
              r1[3] = r17;
              r17 = r1[4];
              if (r16 === r17) { block = 1106; continue; }
              if (r5 === r17) { block = 1097; continue; }
              r1[5] = r4;
              block = 67; continue;
            case 1097:
              handler = -1;
              r1[5] = r5;
              block = 67; continue;
            case 1106:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 1115:
              handler = -1;
              if (r3 === r5) { block = 1147; continue; }
              if (r3 === r4) { block = 1135; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1135:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1147:
              handler = -1;
              throw r0;
            case 1149:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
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

  // F38704
  function make38704(env) {
    return H.capture(function fn38704(arg1) {
      const global_Map = H.globalValue("Map");
      const value = Reflect.construct(global_Map, [arg1]);
      const value2 = H.isObject(value) ? value : void 0;
      const get_set = value2.set;
      const value3 = env[2];
      const value4 = env[1];
      return Reflect.apply(get_set, value2, [value3, value4]);
    }, env);
  }

  // F38705
  function make38705(env) {
    return H.capture(function fn38705(arg1) {
      const global_Map = H.globalValue("Map");
      const value = Reflect.construct(global_Map, [arg1]);
      const value2 = H.isObject(value) ? value : void 0;
      const get_delete = value2.delete;
      const value3 = env[2];
      Reflect.apply(get_delete, value2, [value3]);
      return value2;
    }, env);
  }

  // F38706
  function make38706(env) {
    return H.capture(function fn38706(arg1) {
      const global_Map = H.globalValue("Map");
      const value = Reflect.construct(global_Map, [arg1]);
      const value2 = H.isObject(value) ? value : void 0;
      const get_delete = value2.delete;
      const value3 = env[2];
      Reflect.apply(get_delete, value2, [value3]);
      return value2;
    }, env);
  }

  // F38707
  function make38707(env) {
    return H.capture(function fn38707(arg1) {
      const global_Map = H.globalValue("Map");
      const value = Reflect.construct(global_Map, [arg1]);
      const value2 = H.isObject(value) ? value : void 0;
      const get_delete = value2.delete;
      const value3 = env[2];
      Reflect.apply(get_delete, value2, [value3]);
      return value2;
    }, env);
  }

  // F38708
  function make38708(env) {
    return H.capture(function fn38708(arg1) {
      const global_Map = H.globalValue("Map");
      const value = Reflect.construct(global_Map, [arg1]);
      const value2 = H.isObject(value) ? value : void 0;
      const get_set = value2.set;
      const value3 = env[2];
      const value4 = env[1];
      return Reflect.apply(get_set, value2, [value3, value4]);
    }, env);
  }

  // F38709
  function make38709(env) {
    return H.capture(function fn38709(arg1) {
      const global_Map = H.globalValue("Map");
      const value = Reflect.construct(global_Map, [arg1]);
      const value2 = H.isObject(value) ? value : void 0;
      const get_delete = value2.delete;
      const value3 = env[2];
      Reflect.apply(get_delete, value2, [value3]);
      return value2;
    }, env);
  }

  // F38710
  function make38710(env) {
    return H.capture(function fn38710(arg1) {
      const global_Map = H.globalValue("Map");
      const value = Reflect.construct(global_Map, [arg1]);
      const value2 = H.isObject(value) ? value : void 0;
      const get_delete = value2.delete;
      const value3 = env[2];
      Reflect.apply(get_delete, value2, [value3]);
      return value2;
    }, env);
  }

  // F38711
  function make38711(env) {
    return H.capture(function fn38711(arg1) {
      const global_Set = H.globalValue("Set");
      const value = Reflect.construct(global_Set, [arg1]);
      const value2 = H.isObject(value) ? value : void 0;
      const get_add = value2.add;
      const value3 = env[1];
      return Reflect.apply(get_add, value2, [value3]);
    }, env);
  }

  // F38712
  function make38712(env) {
    return H.capture(function fn38712(arg1) {
      const global_Set = H.globalValue("Set");
      const value = Reflect.construct(global_Set, [arg1]);
      const value2 = H.isObject(value) ? value : void 0;
      const get_delete = value2.delete;
      const value3 = env[1];
      Reflect.apply(get_delete, value2, [value3]);
      return value2;
    }, env);
  }

  // F38713
  function make38713(env) {
    return H.capture(function fn38713(arg1) {
      const global_Set = H.globalValue("Set");
      const value = Reflect.construct(global_Set, [arg1]);
      const value2 = H.isObject(value) ? value : void 0;
      const get_delete = value2.delete;
      const value3 = env[1];
      Reflect.apply(get_delete, value2, [value3]);
      return value2;
    }, env);
  }

  // F38714
  function make38714(env) {
    return H.capture(function fn38714(arg1) {
      const global_Map = H.globalValue("Map");
      const value = Reflect.construct(global_Map, [arg1]);
      const value2 = H.isObject(value) ? value : void 0;
      const get_delete = value2.delete;
      const value3 = env[2];
      Reflect.apply(get_delete, value2, [value3]);
      return value2;
    }, env);
  }

  // F38715
  function make38715(env) {
    return H.capture(function fn38715(arg1) {
      const global_Map = H.globalValue("Map");
      const value = Reflect.construct(global_Map, [arg1]);
      const value2 = H.isObject(value) ? value : void 0;
      const get_set = value2.set;
      const value3 = env[2];
      return Reflect.apply(get_set, value2, [value3, true]);
    }, env);
  }

  // F38716
  function make38716(env) {
    return H.capture(function fn38716(arg1) {
      const global_Map = H.globalValue("Map");
      const value = Reflect.construct(global_Map, [arg1]);
      const value2 = H.isObject(value) ? value : void 0;
      const get_set = value2.set;
      const value3 = env[2];
      return Reflect.apply(get_set, value2, [value3, true]);
    }, env);
  }

  // F38717
  function make38717(env) {
    return H.capture(function fn38717(arg1) {
      const global_Map = H.globalValue("Map");
      const value = Reflect.construct(global_Map, [arg1]);
      const value2 = H.isObject(value) ? value : void 0;
      const get_delete = value2.delete;
      const value3 = env[2];
      Reflect.apply(get_delete, value2, [value3]);
      return value2;
    }, env);
  }

  // F38718 · archive
  function make38718(env) {
    return H.capture(function archive(arg1, arg2) {
      const get_p = env.p;
      const value = get_p[41];
      const value2 = env[0];
      const get_deviceId = value2.deviceId;
      const value3 = value(get_deviceId);
      const get_archiveSession = value3.archiveSession;
      return Reflect.apply(get_archiveSession, value3, [arg1, arg2]);
    }, env);
  }

  // F38719
  function make38719(env) {
    return H.capture(function fn38719(arg1) {
      const global_Map = H.globalValue("Map");
      const value = Reflect.construct(global_Map, [arg1]);
      const value2 = H.isObject(value) ? value : void 0;
      const get_set = value2.set;
      const value3 = env[2];
      return Reflect.apply(get_set, value2, [value3, true]);
    }, env);
  }

  // F38720
  function make38720(env) {
    return H.capture(function fn38720(arg1) {
      const global_Map = H.globalValue("Map");
      const value = Reflect.construct(global_Map, [arg1]);
      const value2 = H.isObject(value) ? value : void 0;
      const get_set = value2.set;
      const value3 = env[2];
      return Reflect.apply(get_set, value2, [value3, true]);
    }, env);
  }

  // F38721
  function make38721(env) {
    return H.capture(function fn38721(arg1) {
      const global_Map = H.globalValue("Map");
      const value = Reflect.construct(global_Map, [arg1]);
      const value2 = H.isObject(value) ? value : void 0;
      const get_set = value2.set;
      const value3 = env[2];
      const value4 = env[1];
      return Reflect.apply(get_set, value2, [value3, value4]);
    }, env);
  }

  // F38722
  function make38722(env) {
    return H.capture(function fn38722(arg1) {
      const global_Map = H.globalValue("Map");
      const value = Reflect.construct(global_Map, [arg1]);
      const value2 = H.isObject(value) ? value : void 0;
      const get_delete = value2.delete;
      const value3 = env[2];
      Reflect.apply(get_delete, value2, [value3]);
      return value2;
    }, env);
  }

  // F38723
  function make38723(env) {
    return H.capture(function fn38723(arg1) {
      const global_Map = H.globalValue("Map");
      const value = Reflect.construct(global_Map, [arg1]);
      const value2 = H.isObject(value) ? value : void 0;
      const get_delete = value2.delete;
      const value3 = env[2];
      Reflect.apply(get_delete, value2, [value3]);
      return value2;
    }, env);
  }

  // F38724
  function make38724(env) {
    return H.capture(function fn38724(arg1) {
      const global_Map = H.globalValue("Map");
      const value = Reflect.construct(global_Map, [arg1]);
      const value2 = H.isObject(value) ? value : void 0;
      const get_delete = value2.delete;
      const value3 = env[2];
      Reflect.apply(get_delete, value2, [value3]);
      return value2;
    }, env);
  }

  return make2744(void 0);
};
