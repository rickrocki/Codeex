// Metro 2156 · SessionStore
module.exports = function(H) {
  // F2157
  function make2157(env) {
    return H.capture(function module2156(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r4 = H.scope(env);
      r7 = metroRequire;
      r4[0] = r7;
      r6 = exports;
      r5 = dependencies;
      r4[1] = r5;
      r2 = void 0;
      r3 = make15162(r2);
      r4[17] = r3;
      r3 = make15163(r4);
      r4[20] = r3;
      r3 = globalThis;
      r11 = H.globalValue("Object");
      r10 = r11.defineProperty;
      r9 = "__esModule";
      r8 = {value: true};
      r8 = Reflect.apply(r10, r11, [r6, r9, r8]);
      r6.SessionStore = r2;
      r8 = make15165(r4);
      r6.getSessionStore = r8;
      r8 = make15164(r4);
      r6.subscribeDeviceSignal = r8;
      r8 = r5[0];
      r10 = Reflect.apply(r7, r2, [r8]);
      r9 = r10.default;
      r8 = r5[1];
      r8 = Reflect.apply(r7, r2, [r8]);
      r8 = Reflect.apply(r9, r10, [r8]);
      r4[2] = r8;
      r5 = r5[2];
      r5 = Reflect.apply(r7, r2, [r5]);
      r4[3] = r5;
      r0 = 10000;
      r4[4] = r0;
      r0 = 250;
      r4[5] = r0;
      r1 = 50;
      r4[6] = r1;
      r4[7] = r0;
      r0 = 3000;
      r4[8] = r0;
      r0 = 30000;
      r4[9] = r0;
      r1 = 15000;
      r4[10] = r1;
      r4[11] = r0;
      r4[12] = r0;
      r0 = 1024;
      r4[13] = r0;
      r0 = 600000;
      r4[14] = r0;
      r0 = 64;
      r4[15] = r0;
      r5 = make15166(r4); r7 = r5.prototype;
      r9 = r7;
      r8 = "armSuspendRetry";
      r7 = make15167(r4);
      H.own(r9, r8, r7, false);
      r8 = "clearSuspendRetry";
      r7 = make15168(r2);
      H.own(r9, r8, r7, false);
      r8 = "missedDrawerState";
      r7 = make15169(r4);
      H.own(r9, r8, r7, false);
      r8 = "hasData";
      r7 = make15170(r2);
      H.own(r9, r8, r7, false);
      r8 = "connect";
      r7 = make15171(r4);
      H.own(r9, r8, r7, false);
      r8 = "readKey";
      r7 = make15172(r4);
      H.own(r9, r8, r7, false);
      r8 = "armOptimisticSessionExpiry";
      r7 = make15173(r2);
      H.own(r9, r8, r7, false);
      r8 = "markOptimisticSessionsClean";
      r7 = make15174(r4);
      H.own(r9, r8, r7, false);
      r8 = "optimisticSummary";
      r7 = make15175(r4);
      H.own(r9, r8, r7, false);
      r8 = "mergeOptimisticRows";
      r7 = make15176(r2);
      H.own(r9, r8, r7, false);
      r8 = "migrateOverlayKey";
      r7 = make15177(r2);
      H.own(r9, r8, r7, false);
      r8 = "settleExpiredOptimistic";
      r7 = make15178(r4);
      H.own(r9, r8, r7, false);
      r8 = "confirmServerRunning";
      r7 = make15179(r2);
      H.own(r9, r8, r7, false);
      r8 = "applyRunningSignal";
      r7 = make15180(r4);
      H.own(r9, r8, r7, false);
      r8 = "applySessionState";
      r7 = make15181(r4);
      H.own(r9, r8, r7, false);
      r8 = "applySessionStateInner";
      r7 = make15182(r4);
      H.own(r9, r8, r7, false);
      r8 = "landSessionState";
      r7 = make15183(r4);
      H.own(r9, r8, r7, false);
      r8 = "notifyListeners";
      r7 = make15184(r4);
      H.own(r9, r8, r7, false);
      r8 = "notifyListenersInner";
      r7 = make15185(r2);
      H.own(r9, r8, r7, false);
      r8 = "settleExpiredSidebarOverlays";
      r7 = make15186(r4);
      H.own(r9, r8, r7, false);
      r8 = "armOptimisticExpiry";
      r7 = make15187(r2);
      H.own(r9, r8, r7, false);
      r8 = "pruneOptimisticRunning";
      r7 = make15188(r2);
      H.own(r9, r8, r7, false);
      r8 = "pruneReadAcks";
      r7 = make15189(r4);
      H.own(r9, r8, r7, false);
      r8 = "prefetchRecent";
      r7 = make15190(r4);
      H.own(r9, r8, r7, false);
      r8 = "archiveBlankForReaper";
      r7 = make15191(r4);
      H.own(r9, r8, r7, false);
      r8 = "noteSessionActivity";
      r7 = make15192(r2);
      H.own(r9, r8, r7, false);
      r8 = "clearSessionActivity";
      r7 = make15193(r2);
      H.own(r9, r8, r7, false);
      r8 = "purgeRemovedSessionCaches";
      r7 = make15194(r4);
      H.own(r9, r8, r7, false);
      r8 = "updateSessionMembership";
      r7 = make15195(r4);
      H.own(r9, r8, r7, false);
      r8 = "refresh";
      r7 = make15196(r4);
      H.own(r9, r8, r7, false);
      r8 = "scheduleListRetry";
      r7 = make15197(r4);
      H.own(r9, r8, r7, false);
      r8 = "clearListRetry";
      r7 = make15198(r2);
      H.own(r9, r8, r7, false);
      r8 = "signalCaughtUp";
      r7 = make15199(r2);
      H.own(r9, r8, r7, false);
      r8 = "openDeviceSignal";
      r7 = make15200(r4);
      H.own(r9, r8, r7, false);
      r8 = "deliverDeviceSignal";
      r7 = make15201(r2);
      H.own(r9, r8, r7, false);
      r8 = "deliverDeviceSignalClosed";
      r7 = make15202(r2);
      H.own(r9, r8, r7, false);
      r8 = "deliverDeviceSignalStatus";
      r7 = make15203(r2);
      H.own(r9, r8, r7, false);
      r8 = "noteSignalFrame";
      r7 = make15204(r2);
      H.own(r9, r8, r7, false);
      r8 = "startSignalWatchdog";
      r7 = make15205(r4);
      H.own(r9, r8, r7, false);
      r8 = "stopSignalWatchdog";
      r7 = make15206(r2);
      H.own(r9, r8, r7, false);
      r8 = "noteReplayVerify";
      r7 = make15207(r2);
      H.own(r9, r8, r7, false);
      r8 = "ingestBodySignal";
      r7 = make15208(r4);
      H.own(r9, r8, r7, false);
      r8 = "mergeNativeSettledLogs";
      r7 = make15209(r4);
      H.own(r9, r8, r7, false);
      r8 = "scheduleSignalReconnect";
      r7 = make15210(r4);
      H.own(r9, r8, r7, false);
      r8 = "closeDeviceSignal";
      r7 = make15211(r2);
      H.own(r9, r8, r7, false);
      r8 = "armPolling";
      r7 = make15212(r4);
      H.own(r9, r8, r7, false);
      r8 = "pollTick";
      r7 = make15213(r4);
      H.own(r9, r8, r7, false);
      r8 = "pollJobId";
      r7 = make15214(r2);
      H.own(r9, r8, r7, false);
      r8 = "armNativePolling";
      r7 = make15215(r4);
      H.own(r9, r8, r7, false);
      r8 = "resyncPollInterval";
      r7 = make15216(r4);
      H.own(r9, r8, r7, false);
      r8 = "stopNativePolling";
      r7 = make15217(r4);
      H.own(r9, r8, r7, false);
      r8 = "pollIntervalMs";
      r7 = make15218(r4);
      H.own(r9, r8, r7, false);
      r8 = "hasRunningSession";
      r7 = make15219(r2);
      H.own(r9, r8, r7, false);
      r8 = "hydrate";
      r7 = make15220(r4);
      H.own(r9, r8, r7, false);
      r8 = "cancelRecoveryWatchdog";
      r7 = make15221(r2);
      H.own(r9, r8, r7, false);
      r8 = "update";
      r7 = make15222(r4);
      H.own(r9, r8, r7, false);
      r8 = "updateInner";
      r7 = make15223(r2);
      H.own(r9, r8, r7, false);
      r4[16] = r5;
      r6.SessionStore = r5;
      r5 = H.globalValue("WeakMap");
      r6 = void 0;
      r15 = r6;
      r5 = Reflect.construct(r5, []);
      r5 = H.isObject(r5) ? r5 : r6;
      r4[18] = r5;
      r3 = H.globalValue("Set");
      r5 = void 0;
      r15 = r5;
      r3 = Reflect.construct(r3, []);
      r3 = H.isObject(r3) ? r3 : r5;
      r4[19] = r3;
      return r2;
    }, env);
  }

  // F15162 · sameJsonValue
  function make15162(env) {
    return H.capture(function sameJsonValue(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = arg1;
              r3 = arg2;
              if (r4 === r3) { block = 56; continue; }
              handler = 50;
              r0 = globalThis;
              r2 = H.globalValue("JSON");
              r1 = r2.stringify;
              r1 = Reflect.apply(r1, r2, [r4]);
              r2 = H.globalValue("JSON");
              r0 = r2.stringify;
              r0 = Reflect.apply(r0, r2, [r3]);
              handler = -1;
              r0 = r1 === r0;
              return r0;
            case 50:
              handler = -1;
              r0 = caught;
              r0 = false;
              return r0;
            case 56:
              handler = -1;
              r0 = true;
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

  // F15163 · broadcastDeviceSignal
  function make15163(env) {
    return H.capture(function broadcastDeviceSignal(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = arg1;
              r3 = arg2;
              r0 = void 0;
              r5 = void 0;
              r1 = env;
              r6 = r1[19];
              r1 = r6;
              r2 = H.begin(r1);
            case 23:
              handler = -1;
              r6 = r1;
              step = H.next(r2); if (step) { r6 = step.value; } else { r2 = r6 = void 0; };
              r7 = r2;
              if (r7 === r0) { block = 62; continue; }
              handler = 55;
              r5 = r6;
              handler = 51;
              r6 = r5;
              r6 = Reflect.apply(r6, r0, [r4, r3]);
              block = 53; continue;
            case 51:
              handler = 55;
              r6 = caught;
            case 53:
              handler = 55;
              block = 23; continue;
            case 55:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 62:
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

  // F15164 · subscribeDeviceSignal
  function make15164(env) {
    return H.capture(function subscribeDeviceSignal(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[19];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make25726(scope);
    }, env);
  }

  // F15165 · getSessionStore
  function make15165(env) {
    return H.capture(function getSessionStore(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r5 = arg1;
      r4 = r2[18];
      r1 = r4.get;
      r1 = Reflect.apply(r1, r4, [r5]);
      if (!(r1)) {
        r2 = r2[16];
        r3 = void 0;
        r8 = void 0;
        r7 = r5;
        r2 = Reflect.construct(r2, [r7]);
        r3 = r4.set;
        r3 = Reflect.apply(r3, r4, [r5, r2]);
        return r2;
      }
      return r1;
    }, env);
  }

  // F15166 · SessionStore
  function make15166(env) {
    return H.capture(function SessionStore(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r10 = env;
      r7 = H.scope(null);
      r5 = new.target;
      r5 = r5.prototype;
      r5 = H.objectOf(r5);
      r7[0] = r5;
      r9 = H.scope(env);
      r9[0] = r5;
      r6 = {items: null, workspaces: null, loading: true, syncing: false, drawerSyncState: "syncing", error: "", cachedAt: 0, syncedAt: 0, sessionsSyncedAt: 0, workspacesSyncedAt: 0, sourceAt: 0, sessionsSourceAt: 0, workspacesSourceAt: 0, revision: "", sessionsRevision: "", workspacesRevision: "", derived: false, stale: false, servedBy: "", degraded: false};
      r8 = [];
      r6.items = r8;
      r8 = [];
      r6.workspaces = r8;
      H.own(r5, "snapshot", r6);
      r8 = r10[0];
      r6 = r10[1];
      r11 = r6[3];
      r2 = void 0;
      r11 = Reflect.apply(r8, r2, [r11]);
      r11 = r11.createSessionDecoration;
      r11 = Reflect.apply(r11, r2, []);
      H.own(r5, "decorateLocal", r11);
      r11 = globalThis;
      r12 = H.globalValue("Map");
      r13 = void 0;
      r16 = r13;
      r12 = Reflect.construct(r12, []);
      r12 = H.isObject(r12) ? r12 : r13;
      H.own(r5, "decorateErrorCache", r12);
      r1 = 0;
      H.own(r5, "decorationRevision", r1);
      r12 = make25727(r9);
      H.own(r5, "getDecorationRevision", r12);
      r12 = H.globalValue("Set");
      r13 = void 0;
      r16 = r13;
      r12 = Reflect.construct(r12, []);
      r12 = H.isObject(r12) ? r12 : r13;
      H.own(r5, "listeners", r12);
      r12 = H.globalValue("Set");
      r13 = void 0;
      r16 = r13;
      r12 = Reflect.construct(r12, []);
      r12 = H.isObject(r12) ? r12 : r13;
      H.own(r5, "suspendListeners", r12);
      r12 = H.globalValue("Set");
      r13 = void 0;
      r16 = r13;
      r12 = Reflect.construct(r12, []);
      r12 = H.isObject(r12) ? r12 : r13;
      H.own(r5, "removedSessionListeners", r12);
      r4 = null;
      H.own(r5, "syncInFlight", r4);
      r12 = r6[4];
      r12 = Reflect.apply(r8, r2, [r12]);
      r12 = r12.createListRefreshControl;
      r12 = Reflect.apply(r12, r2, []);
      H.own(r5, "listRefresh", r12);
      r0 = -1;
      H.own(r5, "listResumeGeneration", r0);
      r3 = false;
      H.own(r5, "syncForced", r3);
      H.own(r5, "lastRefreshDoneAt", r1);
      H.own(r5, "listDoneEpoch", r1);
      H.own(r5, "hydrationInFlight", r4);
      H.own(r5, "consumers", r1);
      H.own(r5, "appStateSubscription", r4);
      H.own(r5, "appResumeSubscription", r4);
      H.own(r5, "networkSubscription", r4);
      H.own(r5, "recoveryWatchdog", r4);
      H.own(r5, "pollTimer", r4);
      H.own(r5, "cadencePollSubscription", r4);
      H.own(r5, "cadencePollIntervalMs", r4);
      H.own(r5, "listRetryTimer", r4);
      H.own(r5, "listRetryAttempt", r1);
      H.own(r5, "suspendRetryTimer", r4);
      H.own(r5, "restartPolling", r4);
      r12 = r10[3];
      r12 = r12.AppState;
      r12 = r12.currentState;
      if (!(r12)) {
        r12 = "active";
      }
      H.own(r5, "appState", r12);
      r12 = H.globalValue("Set");
      r13 = void 0;
      r16 = r13;
      r12 = Reflect.construct(r12, []);
      r12 = H.isObject(r12) ? r12 : r13;
      H.own(r5, "archivedSessionIds", r12);
      r12 = H.globalValue("Set");
      r13 = void 0;
      r16 = r13;
      r12 = Reflect.construct(r12, []);
      r12 = H.isObject(r12) ? r12 : r13;
      H.own(r5, "knownSessionIds", r12);
      r12 = H.globalValue("Set");
      r13 = void 0;
      r16 = r13;
      r12 = Reflect.construct(r12, []);
      r12 = H.isObject(r12) ? r12 : r13;
      H.own(r5, "lastAuthoritativeSessionIds", r12);
      H.own(r5, "membershipRevision", r1);
      r12 = H.globalValue("Map");
      r13 = void 0;
      r16 = r13;
      r12 = Reflect.construct(r12, []);
      r12 = H.isObject(r12) ? r12 : r13;
      H.own(r5, "optimisticRunning", r12);
      r12 = H.globalValue("Map");
      r13 = void 0;
      r16 = r13;
      r12 = Reflect.construct(r12, []);
      r12 = H.isObject(r12) ? r12 : r13;
      H.own(r5, "optimisticPending", r12);
      r12 = H.globalValue("Map");
      r13 = void 0;
      r16 = r13;
      r12 = Reflect.construct(r12, []);
      r12 = H.isObject(r12) ? r12 : r13;
      H.own(r5, "optimisticErrors", r12);
      r12 = H.globalValue("Map");
      r13 = void 0;
      r16 = r13;
      r12 = Reflect.construct(r12, []);
      r12 = H.isObject(r12) ? r12 : r13;
      H.own(r5, "optimisticSessions", r12);
      H.own(r5, "optimisticSessionDirty", r3);
      H.own(r5, "optimisticSessionTimer", r4);
      H.own(r5, "optimisticExpiryTimer", r4);
      r12 = H.globalValue("Map");
      r13 = void 0;
      r16 = r13;
      r12 = Reflect.construct(r12, []);
      r12 = H.isObject(r12) ? r12 : r13;
      H.own(r5, "serverRunning", r12);
      r12 = H.globalValue("Map");
      r13 = void 0;
      r16 = r13;
      r12 = Reflect.construct(r12, []);
      r12 = H.isObject(r12) ? r12 : r13;
      H.own(r5, "serverPending", r12);
      r12 = H.globalValue("Map");
      r13 = void 0;
      r16 = r13;
      r12 = Reflect.construct(r12, []);
      r12 = H.isObject(r12) ? r12 : r13;
      H.own(r5, "serverLastTurnError", r12);
      r12 = H.globalValue("Map");
      r13 = void 0;
      r16 = r13;
      r12 = Reflect.construct(r12, []);
      r12 = H.isObject(r12) ? r12 : r13;
      H.own(r5, "serverPendingAt", r12);
      r12 = H.globalValue("Map");
      r13 = void 0;
      r16 = r13;
      r12 = Reflect.construct(r12, []);
      r12 = H.isObject(r12) ? r12 : r13;
      H.own(r5, "serverLastTurnErrorAt", r12);
      r12 = H.globalValue("Map");
      r13 = void 0;
      r16 = r13;
      r12 = Reflect.construct(r12, []);
      r12 = H.isObject(r12) ? r12 : r13;
      H.own(r5, "liveRunning", r12);
      r12 = H.globalValue("Set");
      r13 = void 0;
      r16 = r13;
      r12 = Reflect.construct(r12, []);
      r12 = H.isObject(r12) ? r12 : r13;
      H.own(r5, "contentSessions", r12);
      r12 = H.globalValue("Map");
      r13 = void 0;
      r16 = r13;
      r12 = Reflect.construct(r12, []);
      r12 = H.isObject(r12) ? r12 : r13;
      H.own(r5, "provisionalTitles", r12);
      H.own(r5, "contentNotifyScheduled", r3);
      r12 = r6[5];
      r12 = Reflect.apply(r8, r2, [r12]);
      r12 = r12.createEmptyListTracker;
      r12 = Reflect.apply(r12, r2, []);
      H.own(r5, "emptyLists", r12);
      H.own(r5, "openSessionId", r4);
      r11 = H.globalValue("Map");
      r12 = void 0;
      r16 = r12;
      r11 = Reflect.construct(r11, []);
      r11 = H.isObject(r11) ? r11 : r12;
      H.own(r5, "readAcks", r11);
      H.own(r5, "signalDesired", r3);
      H.own(r5, "suspended", r3);
      H.own(r5, "viewingCurrent", r3);
      H.own(r5, "signalStream", r4);
      H.own(r5, "signalConnected", r3);
      H.own(r5, "signalConnectedAt", r1);
      H.own(r5, "signalLastFrameAt", r1);
      H.own(r5, "signalLastContentAt", r1);
      H.own(r5, "signalLive", r3);
      H.own(r5, "signalAttempts", r1);
      H.own(r5, "signalRetryTimer", r4);
      H.own(r5, "signalRefreshTimer", r4);
      H.own(r5, "signalRefreshAt", r1);
      H.own(r5, "lastReplayVerifyAt", r1);
      H.own(r5, "signalVerifyPending", r3);
      H.own(r5, "optimisticFreshAt", r1);
      H.own(r5, "emptyListConfirmed", r3);
      r11 = "";
      H.own(r5, "signalRevision", r11);
      H.own(r5, "signalWorkspaceRevision", r11);
      H.own(r5, "signalVersion", r1);
      H.own(r5, "signalRefreshPending", r4);
      r11 = [];
      H.own(r5, "pendingBodyFrames", r11);
      H.own(r5, "readNotifyScheduled", r3);
      H.own(r5, "statePublishTimer", r4);
      H.own(r5, "statePublishDirty", r3);
      H.own(r5, "bodyFlushTimer", r4);
      H.own(r5, "signalWatchdogTimer", r4);
      H.own(r5, "signalEpoch", r1);
      H.own(r5, "writeRefreshTimer", r4);
      r11 = [];
      H.own(r5, "writeRefreshWaiters", r11);
      H.own(r5, "writeRefreshPending", r4);
      r11 = make25728(r9);
      H.own(r5, "getSnapshot", r11);
      r11 = make25729(r9);
      H.own(r5, "signalIsLive", r11);
      r11 = make25730(r9);
      H.own(r5, "isSuspended", r11);
      r11 = make25731(r9);
      H.own(r5, "subscribeSuspend", r11);
      r11 = make25732(r9);
      H.own(r5, "emitSuspend", r11);
      r11 = make25733(r9);
      H.own(r5, "suspend", r11);
      r11 = make25734(r9);
      H.own(r5, "resume", r11);
      r11 = make25735(r9);
      H.own(r5, "subscribe", r11);
      r11 = make25736(r9);
      H.own(r5, "subscribeRemovedSessions", r11);
      r11 = make25737(r9);
      H.own(r5, "setError", r11);
      r11 = make25738(r9);
      H.own(r5, "getClockSkew", r11);
      r11 = make25739(r9);
      H.own(r5, "decorateSession", r11);
      r11 = make25740(r9);
      H.own(r5, "markSessionContent", r11);
      r11 = make25741(r9);
      H.own(r5, "recordFork", r11);
      r11 = make25742(r10);
      H.own(r5, "lineageTable", r11);
      r11 = make25743(r9);
      H.own(r5, "notifyContentChangeSoon", r11);
      r11 = make25744(r9);
      H.own(r5, "markSessionReadOptimistic", r11);
      r11 = make25745(r9);
      H.own(r5, "setOpenSession", r11);
      r11 = make25746(r9);
      H.own(r5, "clearOpenSession", r11);
      r11 = make25747(r9);
      H.own(r5, "addOptimisticSession", r11);
      r11 = make25748(r9);
      H.own(r5, "adoptOptimisticSession", r11);
      r11 = make25749(r9);
      H.own(r5, "removeOptimisticSession", r11);
      r11 = make25750(r9);
      H.own(r5, "noteSessionTurnStarted", r11);
      r11 = make25751(r9);
      H.own(r5, "setSessionRunningOptimistic", r11);
      r11 = make25752(r9);
      H.own(r5, "clearSessionPendingOptimistic", r11);
      r11 = make25753(r9);
      H.own(r5, "markSessionPendingOptimistic", r11);
      r11 = make25754(r9);
      H.own(r5, "markSessionErrorOptimistic", r11);
      r11 = make25755(r9);
      H.own(r5, "clearSessionErrorOptimistic", r11);
      r11 = make25756(r9);
      H.own(r5, "runningClaim", r11);
      r11 = H.scope(env);
      r11[0] = r5;
      r11 = H.scope(r11);
      r11[0] = r2;
      r10 = r10[2];
      r13 = r10.default;
      r12 = make37222(r11);
      r12 = Reflect.apply(r13, r2, [r12]);
      r11[0] = r12;
      r11 = make37223(r11);
      H.own(r5, "ackSessionRead", r11);
      r11 = H.scope(null);
      r11[0] = r5;
      r11 = H.scope(r11);
      r11[0] = r2;
      r13 = r10.default;
      r12 = make37224(r11);
      r12 = Reflect.apply(r13, r2, [r12]);
      r11[0] = r12;
      r11 = make37225(r11);
      H.own(r5, "markSessionRead", r11);
      r11 = make25757(r9);
      H.own(r5, "markSessionsReadOptimistic", r11);
      r11 = make25758(r9);
      H.own(r5, "ackSessionsRead", r11);
      r11 = make25759(r9);
      H.own(r5, "refreshFromUser", r11);
      r11 = make25760(r9);
      H.own(r5, "refreshAfterWrite", r11);
      r11 = make25761(r9);
      H.own(r5, "flushWriteRefresh", r11);
      r11 = make25762(r9);
      H.own(r5, "refreshFromSignal", r11);
      r11 = make25763(r9);
      H.own(r5, "scheduleSignalRefresh", r11);
      r11 = make25764(r9);
      H.own(r5, "checkSignalLiveness", r11);
      r11 = make25765(r9);
      H.own(r5, "handleDeviceSignal", r11);
      r11 = make25766(r9);
      H.own(r5, "handleDeviceSignalStatus", r11);
      r11 = make25767(r9);
      H.own(r5, "handleDeviceSignalClosed", r11);
      r11 = make25768(r9);
      H.own(r5, "setCurrent", r11);
      r9 = make25769(r9);
      H.own(r5, "handleAppLeave", r9);
      r9 = H.scope(env);
      r9[0] = r5;
      r9 = H.scope(r9);
      r9[0] = r2;
      r11 = r10.default;
      r10 = make37228(r9);
      r10 = Reflect.apply(r11, r2, [r10]);
      r9[0] = r10;
      r9 = make37229(r9);
      H.own(r5, "handleResume", r9);
      r9 = arg1;
      r5.api = r9;
      r10 = r6[6];
      r10 = Reflect.apply(r8, r2, [r10]);
      r11 = r10.sessionDeviceId;
      r10 = r9.session;
      r10 = Reflect.apply(r11, r2, [r10]);
      r5.pollPhaseKey = r10;
      r6 = r6[7];
      r6 = Reflect.apply(r8, r2, [r6]);
      r8 = r6.SessionWarmer;
      r6 = {openSession: null, items: null, archived: null};
      r10 = make25770(r7);
      r6.openSession = r10;
      r10 = make25771(r7);
      r6.items = r10;
      r7 = make25772(r7);
      r6.archived = r7;
      r7 = void 0;
      r16 = r7;
      r15 = r9;
      r14 = r6;
      r6 = Reflect.construct(r8, [r15, r14]);
      r6 = H.isObject(r6) ? r6 : r7;
      r5.warmer = r6;
      return r5;
    }, env);
  }

  // F15167 · armSuspendRetry
  function make15167(env) {
    return H.capture(function armSuspendRetry() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = this;
      r1 = H.scope(null);
      r1[0] = r2;
      r3 = r2.suspendRetryTimer;
      r0 = null;
      if (!(!(r3 === r0))) {
        r3 = r2.suspended;
        if (r3) {
          r3 = env;
          r4 = globalThis;
          r4 = H.globalValue("setTimeout");
          r5 = r3[0];
          r3 = r3[1];
          r3 = r3[8];
          r0 = void 0;
          r3 = Reflect.apply(r5, r0, [r3]);
          r3 = r3.SUSPEND_RETRY_MS;
          r1 = make25773(r1);
          r1 = Reflect.apply(r4, r0, [r1, r3]);
          r2.suspendRetryTimer = r1;
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F15168 · clearSuspendRetry
  function make15168(env) {
    return H.capture(function clearSuspendRetry() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = this;
      r3 = r2.suspendRetryTimer;
      r1 = null;
      if (!(r3 === r1)) {
        r3 = globalThis;
        r4 = H.globalValue("clearTimeout");
        r3 = r2.suspendRetryTimer;
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r2.suspendRetryTimer = r1;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F15169 · missedDrawerState
  function make15169(env) {
    return H.capture(function missedDrawerState() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[9];
      const value4 = value(value3);
      const get_drawerStateAfterMiss = value4.drawerStateAfterMiss;
      const get_snapshot = this.snapshot;
      const get_drawerSyncState = get_snapshot.drawerSyncState;
      const get_listRetryAttempt = this.listRetryAttempt;
      return get_drawerStateAfterMiss(get_drawerSyncState, get_listRetryAttempt);
    }, env);
  }

  // F15170 · hasData
  function make15170(env) {
    return H.capture(function hasData() {
      "use strict";
      var r0, r1, r2, r3, r4;
      r3 = this;
      r4 = r3.snapshot;
      r4 = r4.items;
      r4 = r4.length;
      r0 = 0;
      r1 = r4 > r0;
      if (!(r1)) {
        r3 = r3.snapshot;
        r3 = r3.workspaces;
        r3 = r3.length;
        r1 = r3 > r0;
      }
      return r1;
    }, env);
  }

  // F15171 · connect
  function make15171(env) {
    return H.capture(function connect() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r5 = this;
      r3 = H.scope(env);
      r3[3] = r5;
      r4 = arguments[0];
      r1 = void 0;
      if (!(!(r4 === r1))) {
        r4 = true;
      }
      r3[1] = r1;
      r3[2] = r1;
      r3[0] = r1;
      r6 = r5.consumers;
      r0 = 1;
      r6 = r6 + r0;
      r5.consumers = r6;
      r6 = r5.consumers;
      if (!(!(r6 === r0))) {
        r6 = r5.snapshot;
        r7 = r6.drawerSyncState;
        r6 = "settled";
        if (!(!(r7 === r6))) {
          r7 = r5.update;
          r6 = {drawerSyncState: "syncing"};
          r6 = Reflect.apply(r7, r5, [r6]);
        }
        r6 = env;
        r7 = {remove: null};
        r8 = r6[0];
        r6 = r6[1];
        r9 = r6[10];
        r9 = Reflect.apply(r8, r1, [r9]);
        r10 = r9.onAppLeave;
        r9 = r5.handleAppLeave;
        r9 = Reflect.apply(r10, r1, [r9]);
        r7.remove = r9;
        r5.appStateSubscription = r7;
        r7 = r6[11];
        r7 = Reflect.apply(r8, r1, [r7]);
        r11 = r7.recoveryDevice;
        r10 = r5.pollPhaseKey;
        r9 = "list";
        r7 = make25774(r3);
        r7 = Reflect.apply(r11, r1, [r10, r9, r7]);
        r3[1] = r7;
        r7 = r6[10];
        r7 = Reflect.apply(r8, r1, [r7]);
        r9 = r7.onAppResume;
        r7 = make25775(r3);
        r7 = Reflect.apply(r9, r1, [r7]);
        r3[2] = r7;
        r7 = {remove: null};
        r9 = make25776(r3);
        r7.remove = r9;
        r5.appResumeSubscription = r7;
        r7 = r6[12];
        r7 = Reflect.apply(r8, r1, [r7]);
        r9 = r7.subscribeNetworkChange;
        r7 = make25777(r3);
        r7 = Reflect.apply(r9, r1, [r7]);
        r5.networkSubscription = r7;
        r7 = r6[10];
        r7 = Reflect.apply(r8, r1, [r7]);
        r7 = r7.isAppActive;
        r9 = Reflect.apply(r7, r1, []);
        r7 = "background";
        if (r9) {
          r7 = "active";
        }
        r5.appState = r7;
        r7 = r5.hydrate;
        r7 = Reflect.apply(r7, r5, []);
        r7 = make25778(r3);
        r5.restartPolling = r7;
        r7 = r5.consumers;
        r0 = 0;
        if (!(r7 === r0)) {
          r9 = r5.appState;
          r7 = "active";
          if (!(!(r9 === r7))) {
            r7 = r5.suspended;
            if (!(r7)) {
              r7 = r5.armPolling;
              r6 = r6[8];
              r6 = Reflect.apply(r8, r1, [r6]);
              r9 = r6.pollPhaseOffsetMs;
              r8 = r5.pollPhaseKey;
              r6 = r5.pollIntervalMs;
              r6 = Reflect.apply(r6, r5, []);
              r6 = Reflect.apply(r9, r1, [r8, r6]);
              r6 = Reflect.apply(r7, r5, [r6]);
            }
          }
        }
        if (r4) {
          r1 = true;
          r5.signalDesired = r1;
          r4 = r5.openDeviceSignal;
          r4 = Reflect.apply(r4, r5, []);
        }
      }
      r1 = false;
      r3[0] = r1;
      r3 = make25779(r3);
      return r3;
    }, env);
  }

  // F15172 · readKey
  function make15172(env) {
    return H.capture(function readKey(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[6];
      const value4 = value(value3);
      const get_sessionDeviceId = value4.sessionDeviceId;
      const get_api = this.api;
      const get_session = get_api.session;
      const value5 = get_sessionDeviceId(get_session);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [value5, ":", arg1]);
    }, env);
  }

  // F15173 · armOptimisticSessionExpiry
  function make15173(env) {
    return H.capture(function armOptimisticSessionExpiry() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = this;
              r1 = H.scope(env);
              r1[0] = r2;
              r0 = void 0;
              r5 = void 0;
              r7 = void 0;
              r4 = r2.optimisticSessionTimer;
              r3 = null;
              if (r4 === r3) { block = 53; continue; }
              r4 = globalThis;
              r6 = H.globalValue("clearTimeout");
              r4 = r2.optimisticSessionTimer;
              r4 = Reflect.apply(r6, r0, [r4]);
              r2.optimisticSessionTimer = r3;
            case 53:
              handler = -1;
              r3 = globalThis;
              r4 = H.globalValue("Number");
              r5 = r4.POSITIVE_INFINITY;
              r6 = r2.optimisticSessions;
              r4 = r6.values;
              r8 = Reflect.apply(r4, r6, []);
              r4 = r8;
              r6 = H.begin(r4);
            case 88:
              handler = -1;
              r8 = r4;
              step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
              r9 = r6;
              if (r9 === r0) { block = 148; continue; }
              handler = 141;
              r7 = r8;
              r8 = r8.sawCleanList;
              if (!r8) { block = 139; continue; }
              r8 = r7;
              r9 = r8.expiresAt;
              r8 = r5;
              if (!(r9 < r8)) { block = 139; continue; }
              r8 = r7;
              r5 = r8.expiresAt;
            case 139:
              handler = 141;
              block = 88; continue;
            case 141:
              handler = -1;
              r4 = caught;
              H.close(r6, true);
              throw r4;
            case 148:
              handler = -1;
              r7 = H.globalValue("Number");
              r6 = r7.isFinite;
              r4 = r5;
              r4 = Reflect.apply(r6, r7, [r4]);
              if (r4) { block = 172; continue; }
              return r0;
            case 172:
              handler = -1;
              r4 = H.globalValue("setTimeout");
              r7 = H.globalValue("Math");
              r6 = r7.max;
              r8 = H.globalValue("Date");
              r3 = r8.now;
              r3 = Reflect.apply(r3, r8, []);
              r5 = r5 - r3;
              r3 = 0;
              r5 = Reflect.apply(r6, r7, [r3, r5]);
              r3 = 1;
              r3 = r5 + r3;
              r1 = make25780(r1);
              r1 = Reflect.apply(r4, r0, [r1, r3]);
              r2.optimisticSessionTimer = r1;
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

  // F15174 · markOptimisticSessionsClean
  function make15174(env) {
    return H.capture(function markOptimisticSessionsClean(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = this;
              r10 = env;
              r0 = void 0;
              r2 = void 0;
              r9 = void 0;
              r8 = void 0;
              r1 = r3.optimisticSessions;
              r4 = r1.size;
              r1 = 0;
              if (r4 === r1) { block = 336; continue; }
              r7 = arg1;
              r1 = globalThis;
              r6 = H.globalValue("Set");
              r5 = r7.filter;
              r4 = make25781(r0);
              r7 = Reflect.apply(r5, r7, [r4]);
              r5 = r7.map;
              r4 = make25782(r0);
              r16 = Reflect.apply(r5, r7, [r4]);
              r5 = void 0;
              r17 = r5;
              r4 = Reflect.construct(r6, [r16]);
              r7 = H.isObject(r4) ? r4 : r5;
              r4 = H.globalValue("Date");
              r1 = r4.now;
              r6 = Reflect.apply(r1, r4, []);
              r2 = false;
              r1 = r3.optimisticSessions;
              r4 = r1;
              r5 = H.begin(r4);
              r1 = true;
            case 121:
              handler = -1;
              r11 = r4;
              step = H.next(r5); if (step) { r12 = step.value; } else { r5 = r12 = void 0; };
              r11 = r5;
              if (r11 === r0) { block = 302; continue; }
              handler = 295;
              r14 = r12;
              r11 = H.begin(r14);
              r12 = r14;
              step = H.next(r11); if (step) { r15 = step.value; } else { r11 = r15 = void 0; };
              r12 = r11;
              r12 = r12 === r0;
              r13 = void 0;
              if (r12) { block = 166; continue; }
              r13 = r15;
            case 166:
              handler = 295;
              r9 = r13;
              r13 = void 0;
              if (r12) { block = 199; continue; }
              step = H.next(r11); if (step) { r15 = step.value; } else { r11 = r15 = void 0; };
              r14 = r11;
              r14 = r14 === r0;
              r13 = void 0;
              r12 = r14;
              if (r14) { block = 199; continue; }
              r13 = r15;
              r12 = r14;
            case 199:
              handler = 295;
              r8 = r13;
              if (r12) { block = 208; continue; }
              H.close(r11, false);
            case 208:
              handler = 295;
              r12 = r7.has;
              r11 = r8;
              r11 = r11.sessionId;
              r11 = Reflect.apply(r12, r7, [r11]);
              if (r11) { block = 269; continue; }
              r11 = r8;
              r11 = r11.sawCleanList;
              if (r11) { block = 264; continue; }
              r12 = r8;
              r12.sawCleanList = r1;
              r11 = r10[11];
              r11 = r6 + r11;
              r12.expiresAt = r11;
            case 264:
              handler = 295;
              block = 121; continue;
            case 269:
              handler = 295;
              r13 = r3.optimisticSessions;
              r12 = r13.delete;
              r11 = r9;
              r11 = Reflect.apply(r12, r13, [r11]);
              r2 = true;
              block = 121; continue;
            case 295:
              handler = -1;
              r4 = caught;
              H.close(r5, true);
              throw r4;
            case 302:
              handler = -1;
              r4 = r3.armOptimisticSessionExpiry;
              r4 = Reflect.apply(r4, r3, []);
              if (!r2) { block = 334; continue; }
              r3.optimisticSessionDirty = r1;
              r2 = r3.update;
              r1 = {};
              r1 = Reflect.apply(r2, r3, [r1]);
            case 334:
              handler = -1;
              return r0;
            case 336:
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

  // F15175 · optimisticSummary
  function make15175(env) {
    return H.capture(function optimisticSummary(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = this;
            r3 = env;
            r7 = arg2;
            r4 = globalThis;
            r5 = H.globalValue("Date");
            r4 = r5.now;
            r5 = Reflect.apply(r4, r5, []);
            r6 = r2.readKey;
            r4 = r7.sessionId;
            r8 = Reflect.apply(r6, r2, [r4]);
            r6 = r2.optimisticRunning;
            r4 = r6.get;
            r10 = Reflect.apply(r4, r6, [r8]);
            r6 = true;
            if (!r10) { block = 116; continue; }
            r9 = r3[0];
            r4 = r3[1];
            r4 = r4[17];
            r0 = void 0;
            r4 = Reflect.apply(r9, r0, [r4]);
            r9 = r4.paintedRunning;
            r4 = {listed: true, listedAt: 0, liveAt: 0, liveRunning: false, claim: null, now: null};
            r4.claim = r10;
            r4.now = r5;
            r4 = Reflect.apply(r9, r0, [r4]);
            r6 = r4.running;
          case 116:
            r4 = arg1;
            r10 = {deviceId: null, sessionId: null, optimisticKey: null, hostBacked: null, title: null, running: null, blank: false, cwd: null, updatedAt: null, lastMessage: null};
            r9 = r7.deviceId;
            r10.deviceId = r9;
            r9 = r7.sessionId;
            r10.sessionId = r9;
            r10.optimisticKey = r4;
            r4 = r3[0];
            r3 = r3[1];
            r9 = r3[18];
            r0 = void 0;
            r9 = Reflect.apply(r4, r0, [r9]);
            r11 = r9.isLocalPendingSessionId;
            r9 = r7.sessionId;
            r9 = Reflect.apply(r11, r0, [r9]);
            r1 = !r9;
            r10.hostBacked = r1;
            r9 = r7.title;
            r10.title = r9;
            r10.running = r6;
            r10.workspaceId = r7.workspaceId;
            r6 = r7.cwd;
            r10.cwd = r6;
            r6 = r7.createdAt;
            r10.updatedAt = r6;
            r6 = {role: "user", text: null, at: null};
            r9 = r7.title;
            r6.text = r9;
            r7 = r7.createdAt;
            r6.at = r7;
            r10.lastMessage = r6;
            r7 = r2.optimisticPending;
            r6 = r7.get;
            r11 = Reflect.apply(r6, r7, [r8]);
            r6 = r10;
            if (!r11) { block = 372; continue; }
            r7 = r11.expiresAt;
            r6 = r10;
            if (!(r7 > r5)) { block = 372; continue; }
            r7 = r3[19];
            r7 = Reflect.apply(r4, r0, [r7]);
            r9 = r7.paintedPending;
            r7 = {listed: void 0, listedAt: 0, claim: null, now: null};
            r7.claim = r11;
            r7.now = r5;
            r9 = Reflect.apply(r9, r0, [r7]);
            r7 = r9.pendingInteraction;
            r6 = r10;
            if (r7 === r0) { block = 372; continue; }
            r7 = {};
            r13 = r7;
            r12 = r10;
            r10 = H.spread(r13, r12);
            r9 = r9.pendingInteraction;
            H.own(r7, "pendingInteraction", r9);
            r6 = r7;
          case 372:
            r7 = r2.optimisticErrors;
            r2 = r7.get;
            r7 = Reflect.apply(r2, r7, [r8]);
            r2 = r6;
            if (!r7) { block = 578; continue; }
            r8 = r7.expiresAt;
            r2 = r6;
            if (!(r8 > r5)) { block = 578; continue; }
            r3 = r3[3];
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.paintedTurnError;
            r3 = {listed: void 0, listedAt: 0, claim: null, now: null};
            r3.claim = r7;
            r3.now = r5;
            r3 = Reflect.apply(r4, r0, [r3]);
            r5 = r3.lastTurnError;
            r4 = r6.lastTurnError;
            if (r4) { block = 472; continue; }
            r3 = r6;
            if (!r5) { block = 575; continue; }
          case 472:
            if (!r4) { block = 537; continue; }
            if (!r5) { block = 537; continue; }
            r8 = r4.turn;
            r7 = r5.turn;
            if (!(r8 === r7)) { block = 537; continue; }
            r8 = r4.at;
            r7 = r5.at;
            if (!(r8 === r7)) { block = 537; continue; }
            r8 = r4.code;
            r7 = r5.code;
            if (!(r8 === r7)) { block = 537; continue; }
            r7 = r4.message;
            r4 = r5.message;
            r3 = r6;
            if (r7 === r4) { block = 575; continue; }
          case 537:
            r4 = {};
            r13 = r4;
            r12 = r6;
            r6 = H.spread(r13, r12);
            if (r5) { block = 566; continue; }
            r6 = "lastTurnError";
            r0 = delete r4[r6];
            r3 = r4;
            block = 575; continue;
          case 566:
            r4.lastTurnError = r5;
            r3 = r4;
          case 575:
            r2 = r3;
          case 578:
            return r2;
        }
      }
    }, env);
  }

  // F15176 · mergeOptimisticRows
  function make15176(env) {
    return H.capture(function mergeOptimisticRows(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = this;
              r4 = arg1;
              r0 = void 0;
              r1 = void 0;
              r13 = void 0;
              r12 = void 0;
              r2 = r5.optimisticSessions;
              r3 = r2.size;
              r2 = 0;
              if (!(r3 === r2)) { block = 59; continue; }
              r6 = r4.some;
              r3 = make25783(r0);
              r3 = Reflect.apply(r6, r4, [r3]);
              if (r3) { block = 59; continue; }
              r3 = false;
              r5.optimisticSessionDirty = r3;
              return r4;
            case 59:
              handler = -1;
              r3 = globalThis;
              r8 = H.globalValue("Set");
              r7 = r4.filter;
              r6 = make25784(r0);
              r9 = Reflect.apply(r7, r4, [r6]);
              r7 = r9.map;
              r6 = make25785(r0);
              r21 = Reflect.apply(r7, r9, [r6]);
              r7 = void 0;
              r22 = r7;
              r6 = Reflect.construct(r8, [r21]);
              r11 = H.isObject(r6) ? r6 : r7;
              r6 = H.globalValue("Date");
              r3 = r6.now;
              r10 = Reflect.apply(r3, r6, []);
              r3 = [];
              r6 = false;
              r1 = false;
              r7 = r5.optimisticSessions;
              r9 = r7;
              r8 = H.begin(r9);
            case 147:
              handler = -1;
              r14 = r9;
              step = H.next(r8); if (step) { r15 = step.value; } else { r8 = r15 = void 0; };
              r14 = r8;
              if (r14 === r0) { block = 346; continue; }
              handler = 339;
              r17 = r15;
              r14 = H.begin(r17);
              r15 = r17;
              step = H.next(r14); if (step) { r18 = step.value; } else { r14 = r18 = void 0; };
              r15 = r14;
              r15 = r15 === r0;
              r16 = void 0;
              if (r15) { block = 192; continue; }
              r16 = r18;
            case 192:
              handler = 339;
              r13 = r16;
              r16 = void 0;
              if (r15) { block = 225; continue; }
              step = H.next(r14); if (step) { r18 = step.value; } else { r14 = r18 = void 0; };
              r17 = r14;
              r17 = r17 === r0;
              r16 = void 0;
              r15 = r17;
              if (r17) { block = 225; continue; }
              r16 = r18;
              r15 = r17;
            case 225:
              handler = 339;
              r12 = r16;
              if (r15) { block = 234; continue; }
              H.close(r14, false);
            case 234:
              handler = 339;
              r15 = r11.has;
              r14 = r12;
              r14 = r14.sessionId;
              r14 = Reflect.apply(r15, r11, [r14]);
              if (r14) { block = 313; continue; }
              r14 = r12;
              r14 = r14.sawCleanList;
              if (!r14) { block = 280; continue; }
              r14 = r12;
              r14 = r14.expiresAt;
              if (r14 <= r10) { block = 313; continue; }
            case 280:
              handler = 339;
              r15 = r3.push;
              r17 = r5.optimisticSummary;
              r16 = r13;
              r14 = r12;
              r14 = Reflect.apply(r17, r5, [r16, r14]);
              r14 = Reflect.apply(r15, r3, [r14]);
              block = 147; continue;
            case 313:
              handler = 339;
              r16 = r5.optimisticSessions;
              r15 = r16.delete;
              r14 = r13;
              r14 = Reflect.apply(r15, r16, [r14]);
              r1 = true;
              block = 147; continue;
            case 339:
              handler = -1;
              r7 = caught;
              H.close(r8, true);
              throw r7;
            case 346:
              handler = -1;
              r5.optimisticSessionDirty = r6;
              if (!r1) { block = 365; continue; }
              r1 = r5.armOptimisticSessionExpiry;
              r1 = Reflect.apply(r1, r5, []);
            case 365:
              handler = -1;
              r1 = r4.filter;
              r0 = make25786(r0);
              r0 = Reflect.apply(r1, r4, [r0]);
              r1 = r3.length;
              if (r1 === r2) { block = 417; continue; }
              r1 = [];
              r21 = r1;
              r20 = r0;
              r19 = 0;
              r19 = H.append(r21, r20, r19);
              r21 = r1;
              r20 = r3;
              r2 = H.append(r21, r20, r19);
              return r1;
            case 417:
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

  // F15177 · migrateOverlayKey
  function make15177(env) {
    return H.capture(function migrateOverlayKey(arg1, arg2, arg3, arg4) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg2;
            r5 = arg3;
            if (r3 === r5) { block = 103; continue; }
            r2 = arg1;
            r1 = r2.get;
            r7 = Reflect.apply(r1, r2, [r3]);
            if (r7) { block = 30; continue; }
            r0 = void 0;
            return r0;
          case 30:
            r1 = r2.get;
            r1 = Reflect.apply(r1, r2, [r5]);
            if (!r1) { block = 57; continue; }
            r4 = r7.at;
            r1 = r1.at;
            if (!(r4 >= r1)) { block = 89; continue; }
          case 57:
            r6 = arg4;
            r4 = r2.set;
            r1 = {};
            r9 = r1;
            r8 = r7;
            r7 = H.spread(r9, r8);
            H.own(r1, "sessionId", r6);
            r1 = Reflect.apply(r4, r2, [r5, r1]);
          case 89:
            r1 = r2.delete;
            r1 = Reflect.apply(r1, r2, [r3]);
            r0 = void 0;
            return r0;
          case 103:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F15178 · settleExpiredOptimistic
  function make15178(env) {
    return H.capture(function settleExpiredOptimistic() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = this;
              r1 = H.scope(env);
              r1[4] = r3;
              r2 = arguments[0];
              r0 = void 0;
              if (!(r2 === r0)) { block = 36; continue; }
              r4 = globalThis;
              r5 = H.globalValue("Date");
              r4 = r5.now;
              r2 = Reflect.apply(r4, r5, []);
            case 36:
              handler = -1;
              r1[1] = r2;
              r1[2] = r0;
              r1[3] = r0;
              r1[0] = r0;
              r2 = r3.api;
              r2 = r2.session;
              r2 = r2.clockSkewMs;
              if (r2) { block = 73; continue; }
              r2 = 0;
            case 73:
              handler = -1;
              r1[2] = r2;
              r6 = [];
              r1[3] = r6;
              r2 = false;
              r1[0] = r2;
              r2 = r3.snapshot;
              r5 = r2.items;
              r4 = r5.map;
              r2 = make25787(r1);
              r4 = Reflect.apply(r4, r5, [r2]);
              r2 = r6;
              r5 = H.begin(r2);
            case 123:
              handler = -1;
              r6 = r2;
              step = H.next(r5); if (step) { r8 = step.value; } else { r5 = r8 = void 0; };
              r6 = r5;
              if (r6 === r0) { block = 162; continue; }
              handler = 155;
              r7 = r3.optimisticRunning;
              r6 = r7.delete;
              r6 = Reflect.apply(r6, r7, [r8]);
              block = 123; continue;
            case 155:
              handler = -1;
              r2 = caught;
              H.close(r5, true);
              throw r2;
            case 162:
              handler = -1;
              r1 = r1[0];
              if (!r1) { block = 190; continue; }
              r2 = r3.update;
              r1 = {items: null};
              r1.items = r4;
              r1 = Reflect.apply(r2, r3, [r1]);
            case 190:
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

  // F15179 · confirmServerRunning
  function make15179(env) {
    return H.capture(function confirmServerRunning() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = arguments[0];
              r0 = void 0;
              if (!(r3 === r0)) { block = 26; continue; }
              r1 = globalThis;
              r2 = H.globalValue("Date");
              r1 = r2.now;
              r3 = Reflect.apply(r1, r2, []);
            case 26:
              handler = -1;
              r1 = this;
              r2 = r1.serverRunning;
              r1 = r2.values;
              r4 = Reflect.apply(r1, r2, []);
              r1 = r4;
              r2 = H.begin(r1);
            case 50:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r4 = step.value; } else { r2 = r4 = void 0; };
              r5 = r2;
              if (r5 === r0) { block = 79; continue; }
              handler = 72;
              r4.at = r3;
              block = 50; continue;
            case 72:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 79:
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

  // F15180 · applyRunningSignal
  function make15180(env) {
    return H.capture(function applyRunningSignal(arg1, arg2, arg3, arg4) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = this;
            r6 = H.scope(null);
            r4 = arg1;
            r6[0] = r4;
            r11 = arg2;
            r6[1] = r11;
            r3 = r5.readKey;
            r9 = Reflect.apply(r3, r5, [r4]);
            r3 = r5.snapshot;
            r7 = r3.items;
            r4 = r7.find;
            r3 = make25788(r6);
            r3 = Reflect.apply(r4, r7, [r3]);
            if (r3) { block = 77; continue; }
            r4 = r5.scheduleSignalRefresh;
            r4 = Reflect.apply(r4, r5, []);
            r1 = void 0;
            return r1;
          case 77:
            r4 = r5.api;
            r4 = r4.session;
            r15 = r4.clockSkewMs;
            if (r15) { block = 98; continue; }
            r15 = 0;
          case 98:
            r7 = env;
            r10 = arg3;
            r8 = arg4;
            r0 = 0;
            r12 = r8;
            if (!(r10 > r0)) { block = 147; continue; }
            r13 = r7[0];
            r4 = r7[1];
            r4 = r4[3];
            r1 = void 0;
            r4 = Reflect.apply(r13, r1, [r4]);
            r4 = r4.hostToLocal;
            r12 = Reflect.apply(r4, r1, [r10, r15]);
          case 147:
            r10 = r5.serverRunning;
            r4 = r10.get;
            r4 = Reflect.apply(r4, r10, [r9]);
            r14 = r7[0];
            r7 = r7[1];
            r10 = r7[3];
            r1 = void 0;
            r10 = Reflect.apply(r14, r1, [r10]);
            r13 = r10.hostToLocal;
            r10 = r5.snapshot;
            r10 = r10.sessionsSourceAt;
            r13 = Reflect.apply(r13, r1, [r10, r15]);
            r15 = r5.optimisticRunning;
            r10 = r15.get;
            r10 = Reflect.apply(r10, r15, [r9]);
            if (r10) { block = 295; continue; }
            if (!(r13 > r0)) { block = 233; continue; }
            if (r13 > r12) { block = 293; continue; }
          case 233:
            r15 = r3.running;
            if (r15 === r11) { block = 291; continue; }
            r16 = r5.update;
            r15 = {items: null};
            r17 = r5.snapshot;
            r19 = r17.items;
            r18 = r19.map;
            r17 = make25789(r6);
            r17 = Reflect.apply(r18, r19, [r17]);
            r15.items = r17;
            r15 = Reflect.apply(r16, r5, [r15]);
            return r1;
          case 291:
            return r1;
          case 293:
            return r1;
          case 295:
            r7 = r7[17];
            r7 = Reflect.apply(r14, r1, [r7]);
            r7 = r7.paintedRunning;
            if (r4) { block = 326; continue; }
            r14 = r3.running;
            r2 = true;
            r14 = r14 === r2;
            block = 331; continue;
          case 326:
            r14 = r4.running;
          case 331:
            r4 = {listed: null, listedAt: null, liveAt: null, liveRunning: null, claim: null, now: null};
            r4.listed = r14;
            r4.listedAt = r13;
            r4.liveAt = r12;
            r4.liveRunning = r11;
            r4.claim = r10;
            r4.now = r8;
            r4 = Reflect.apply(r7, r1, [r4]);
            r6[2] = r4;
            r7 = r4.settled;
            if (!r7) { block = 399; continue; }
            r8 = r5.optimisticRunning;
            r7 = r8.delete;
            r7 = Reflect.apply(r7, r8, [r9]);
          case 399:
            r4 = r4.running;
            r3 = r3.running;
            if (r4 === r3) { block = 462; continue; }
            r4 = r5.update;
            r3 = {items: null};
            r7 = r5.snapshot;
            r8 = r7.items;
            r7 = r8.map;
            r6 = make25790(r6);
            r6 = Reflect.apply(r7, r8, [r6]);
            r3.items = r6;
            r3 = Reflect.apply(r4, r5, [r3]);
            return r1;
          case 462:
            return r1;
        }
      }
    }, env);
  }

  // F15181 · applySessionState
  function make15181(env) {
    return H.capture(function applySessionState(arg1) {
      "use strict";
      const scope = H.scope(null);
      scope[1] = this;
      scope[0] = arg1;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[20];
      const value4 = value(value3);
      const get_measureSync = value4.measureSync;
      const value5 = make25791(scope);
      get_measureSync("store.apply", value5);
      return void 0;
    }, env);
  }

  // F15182 · applySessionStateInner
  function make15182(env) {
    return H.capture(function applySessionStateInner(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = this;
            r5 = H.scope(null);
            r8 = arg1;
            r9 = r8.sessionId;
            r5[0] = r9;
            r6 = r7.readKey;
            r14 = Reflect.apply(r6, r7, [r9]);
            r6 = globalThis;
            r9 = H.globalValue("Date");
            r6 = r9.now;
            r12 = Reflect.apply(r6, r9, []);
            r6 = r7.api;
            r6 = r6.session;
            r22 = r6.clockSkewMs;
            if (r22) { block = 70; continue; }
            r22 = 0;
          case 70:
            r9 = env;
            r6 = r8.at;
            r0 = 0;
            r15 = r12;
            if (!(r6 > r0)) { block = 123; continue; }
            r10 = r9[0];
            r6 = r9[1];
            r6 = r6[3];
            r2 = void 0;
            r6 = Reflect.apply(r10, r2, [r6]);
            r10 = r6.hostToLocal;
            r6 = r8.at;
            r15 = Reflect.apply(r10, r2, [r6, r22]);
          case 123:
            r11 = r9[0];
            r10 = r9[1];
            r6 = r10[3];
            r2 = void 0;
            r6 = Reflect.apply(r11, r2, [r6]);
            r13 = r6.hostToLocal;
            r6 = r7.snapshot;
            r6 = r6.sessionsSourceAt;
            r18 = Reflect.apply(r13, r2, [r6, r22]);
            r1 = r18 > r0;
            if (!r1) { block = 177; continue; }
            r1 = r18 > r15;
          case 177:
            r3 = !r1;
            r6 = r8.at;
            if (!(r6 > r0)) { block = 266; continue; }
            if (!r3) { block = 266; continue; }
            r13 = r7.liveRunning;
            r6 = r13.get;
            r6 = Reflect.apply(r6, r13, [r14]);
            if (!r6) { block = 225; continue; }
            r13 = r8.at;
            r6 = r6.at;
            if (!(r13 > r6)) { block = 266; continue; }
          case 225:
            r16 = r7.liveRunning;
            r13 = r16.set;
            r6 = {running: null, at: null};
            r17 = r8.running;
            r6.running = r17;
            r17 = r8.at;
            r6.at = r17;
            r6 = Reflect.apply(r13, r16, [r14, r6]);
          case 266:
            if (!r3) { block = 305; continue; }
            r16 = r7.serverRunning;
            r13 = r16.set;
            r6 = {running: null, at: null};
            r17 = r8.running;
            r6.running = r17;
            r6.at = r15;
            r6 = Reflect.apply(r13, r16, [r14, r6]);
          case 305:
            r13 = r7.serverPendingAt;
            r6 = r13.get;
            r6 = Reflect.apply(r6, r13, [r14]);
            r1 = null;
            if (!(r6 == r1)) { block = 329; continue; }
            r6 = 0;
          case 329:
            if (!(r15 >= r6)) { block = 373; continue; }
            r16 = r7.serverPending;
            r13 = r16.set;
            r6 = r8.pendingInteraction;
            r6 = Reflect.apply(r13, r16, [r14, r6]);
            r13 = r7.serverPendingAt;
            r6 = r13.set;
            r6 = Reflect.apply(r6, r13, [r14, r15]);
          case 373:
            r13 = r7.serverLastTurnErrorAt;
            r6 = r13.get;
            r6 = Reflect.apply(r6, r13, [r14]);
            if (!(r6 == r1)) { block = 395; continue; }
            r6 = 0;
          case 395:
            if (!(r15 >= r6)) { block = 439; continue; }
            r16 = r7.serverLastTurnError;
            r13 = r16.set;
            r6 = r8.lastTurnError;
            r6 = Reflect.apply(r13, r16, [r14, r6]);
            r13 = r7.serverLastTurnErrorAt;
            r6 = r13.set;
            r6 = Reflect.apply(r6, r13, [r14, r15]);
          case 439:
            r6 = r7.snapshot;
            r15 = r6.items;
            r13 = r15.find;
            r6 = make25792(r5);
            r6 = Reflect.apply(r13, r15, [r6]);
            if (r6) { block = 480; continue; }
            r13 = r7.scheduleSignalRefresh;
            r13 = Reflect.apply(r13, r7, []);
            return r2;
          case 480:
            r15 = r7.serverRunning;
            r13 = r15.get;
            r13 = Reflect.apply(r13, r15, [r14]);
            r4 = r13 == r1;
            r20 = void 0;
            if (r4) { block = 510; continue; }
            r20 = r13.running;
          case 510:
            if (!(r20 == r1)) { block = 525; continue; }
            r13 = r6.running;
            r4 = true;
            r20 = r13 === r4;
          case 525:
            r15 = r7.optimisticRunning;
            r13 = r15.get;
            r17 = Reflect.apply(r13, r15, [r14]);
            r15 = r20;
            if (!r3) { block = 552; continue; }
            r15 = r8.running;
          case 552:
            if (!r17) { block = 699; continue; }
            r16 = r7.liveRunning;
            r13 = r16.get;
            r19 = Reflect.apply(r13, r16, [r14]);
            r13 = r10[17];
            r13 = Reflect.apply(r11, r2, [r13]);
            r16 = r13.paintedRunning;
            r13 = {listed: null, listedAt: null, liveAt: null, liveRunning: null, claim: null, now: null};
            r13.listed = r20;
            r13.listedAt = r18;
            r18 = 0;
            if (!r19) { block = 638; continue; }
            r20 = r10[3];
            r20 = Reflect.apply(r11, r2, [r20]);
            r21 = r20.hostToLocal;
            r20 = r19.at;
            r18 = Reflect.apply(r21, r2, [r20, r22]);
          case 638:
            r13.liveAt = r18;
            r18 = false;
            if (!r19) { block = 652; continue; }
            r18 = r19.running;
          case 652:
            r13.liveRunning = r18;
            r13.claim = r17;
            r13.now = r12;
            r13 = Reflect.apply(r16, r2, [r13]);
            r16 = r13.settled;
            if (!r16) { block = 694; continue; }
            r17 = r7.optimisticRunning;
            r16 = r17.delete;
            r16 = Reflect.apply(r16, r17, [r14]);
          case 694:
            r15 = r13.running;
          case 699:
            r13 = {};
            r24 = r13;
            r23 = r6;
            r16 = H.spread(r24, r23);
            H.own(r13, "running", r15);
            r5[1] = r13;
            if (!r3) { block = 784; continue; }
            r15 = r8.completed;
            if (r15) { block = 744; continue; }
            r15 = "completed";
            r3 = delete r13[r15];
            block = 752; continue;
          case 744:
            r3 = true;
            r13.completed = r3;
          case 752:
            r15 = r8.lastTurn;
            if (r15) { block = 772; continue; }
            r15 = "lastTurn";
            r3 = delete r13[r15];
            block = 784; continue;
          case 772:
            r8 = r8.lastTurn;
            r13.lastTurn = r8;
          case 784:
            r15 = r7.optimisticPending;
            r8 = r15.get;
            r16 = Reflect.apply(r8, r15, [r14]);
            if (r16) { block = 864; continue; }
            r15 = r7.serverPending;
            r8 = r15.get;
            r8 = Reflect.apply(r8, r15, [r14]);
            if (!(r8 === r2)) { block = 837; continue; }
            r8 = "pendingInteraction";
            r3 = delete r13[r8];
            block = 1006; continue;
          case 837:
            r15 = r7.serverPending;
            r8 = r15.get;
            r8 = Reflect.apply(r8, r15, [r14]);
            r13.pendingInteraction = r8;
            block = 1006; continue;
          case 864:
            r8 = r10[19];
            r8 = Reflect.apply(r11, r2, [r8]);
            r15 = r8.paintedPending;
            r8 = {listed: null, listedAt: null, claim: null, now: null};
            r18 = r7.serverPending;
            r17 = r18.get;
            r17 = Reflect.apply(r17, r18, [r14]);
            r8.listed = r17;
            r18 = r7.serverPendingAt;
            r17 = r18.get;
            r17 = Reflect.apply(r17, r18, [r14]);
            if (!(r17 == r1)) { block = 931; continue; }
            r17 = 0;
          case 931:
            r8.listedAt = r17;
            r8.claim = r16;
            r8.now = r12;
            r8 = Reflect.apply(r15, r2, [r8]);
            r15 = r8.settled;
            if (!r15) { block = 973; continue; }
            r16 = r7.optimisticPending;
            r15 = r16.delete;
            r15 = Reflect.apply(r15, r16, [r14]);
          case 973:
            r15 = r8.pendingInteraction;
            if (!(r15 === r2)) { block = 994; continue; }
            r15 = "pendingInteraction";
            r3 = delete r13[r15];
            block = 1006; continue;
          case 994:
            r8 = r8.pendingInteraction;
            r13.pendingInteraction = r8;
          case 1006:
            r15 = r7.optimisticErrors;
            r8 = r15.get;
            r15 = Reflect.apply(r8, r15, [r14]);
            if (r15) { block = 1171; continue; }
            r16 = r7.serverLastTurnError;
            r8 = r16.get;
            r17 = Reflect.apply(r8, r16, [r14]);
            r16 = r13.lastTurnError;
            if (r16) { block = 1059; continue; }
            r8 = r13;
            if (!r17) { block = 1162; continue; }
          case 1059:
            if (!r16) { block = 1124; continue; }
            if (!r17) { block = 1124; continue; }
            r19 = r16.turn;
            r18 = r17.turn;
            if (!(r19 === r18)) { block = 1124; continue; }
            r19 = r16.at;
            r18 = r17.at;
            if (!(r19 === r18)) { block = 1124; continue; }
            r19 = r16.code;
            r18 = r17.code;
            if (!(r19 === r18)) { block = 1124; continue; }
            r18 = r16.message;
            r16 = r17.message;
            r8 = r13;
            if (r18 === r16) { block = 1162; continue; }
          case 1124:
            r16 = {};
            r24 = r16;
            r23 = r13;
            r18 = H.spread(r24, r23);
            if (r17) { block = 1153; continue; }
            r18 = "lastTurnError";
            r3 = delete r16[r18];
            r8 = r16;
            block = 1162; continue;
          case 1153:
            r16.lastTurnError = r17;
            r8 = r16;
          case 1162:
            r5[1] = r8;
            block = 1411; continue;
          case 1171:
            r10 = r10[3];
            r10 = Reflect.apply(r11, r2, [r10]);
            r11 = r10.paintedTurnError;
            r10 = {listed: null, listedAt: null, claim: null, now: null};
            r17 = r7.serverLastTurnError;
            r16 = r17.get;
            r16 = Reflect.apply(r16, r17, [r14]);
            r10.listed = r16;
            r17 = r7.serverLastTurnErrorAt;
            r16 = r17.get;
            r16 = Reflect.apply(r16, r17, [r14]);
            if (!(r16 == r1)) { block = 1238; continue; }
            r16 = 0;
          case 1238:
            r10.listedAt = r16;
            r10.claim = r15;
            r10.now = r12;
            r10 = Reflect.apply(r11, r2, [r10]);
            r11 = r10.settled;
            if (!r11) { block = 1280; continue; }
            r12 = r7.optimisticErrors;
            r11 = r12.delete;
            r11 = Reflect.apply(r11, r12, [r14]);
          case 1280:
            r12 = r10.lastTurnError;
            r11 = r13.lastTurnError;
            if (r11) { block = 1301; continue; }
            r10 = r13;
            if (!r12) { block = 1404; continue; }
          case 1301:
            if (!r11) { block = 1366; continue; }
            if (!r12) { block = 1366; continue; }
            r15 = r11.turn;
            r14 = r12.turn;
            if (!(r15 === r14)) { block = 1366; continue; }
            r15 = r11.at;
            r14 = r12.at;
            if (!(r15 === r14)) { block = 1366; continue; }
            r15 = r11.code;
            r14 = r12.code;
            if (!(r15 === r14)) { block = 1366; continue; }
            r14 = r11.message;
            r11 = r12.message;
            r10 = r13;
            if (r14 === r11) { block = 1404; continue; }
          case 1366:
            r11 = {};
            r24 = r11;
            r23 = r13;
            r13 = H.spread(r24, r23);
            if (r12) { block = 1395; continue; }
            r13 = "lastTurnError";
            r1 = delete r11[r13];
            r10 = r11;
            block = 1404; continue;
          case 1395:
            r11.lastTurnError = r12;
            r10 = r11;
          case 1404:
            r5[1] = r10;
            r8 = r10;
          case 1411:
            r11 = r8.running;
            r10 = r6.running;
            r1 = r11 !== r10;
            if (r1) { block = 1444; continue; }
            r11 = r8.completed;
            r10 = r6.completed;
            r1 = r11 !== r10;
          case 1444:
            if (r1) { block = 1463; continue; }
            r11 = r8.pendingInteraction;
            r10 = r6.pendingInteraction;
            r1 = r11 !== r10;
          case 1463:
            if (r1) { block = 1491; continue; }
            r12 = r9[17];
            r11 = r8.lastTurnError;
            r10 = r6.lastTurnError;
            r3 = Reflect.apply(r12, r2, [r11, r10]);
            r1 = !r3;
          case 1491:
            if (r1) { block = 1519; continue; }
            r9 = r9[17];
            r8 = r8.lastTurn;
            r6 = r6.lastTurn;
            r3 = Reflect.apply(r9, r2, [r8, r6]);
            r1 = !r3;
          case 1519:
            if (r1) { block = 1524; continue; }
            return r2;
          case 1524:
            r6 = r7.landSessionState;
            r8 = r7.snapshot;
            r9 = r8.items;
            r8 = r9.map;
            r5 = make25793(r5);
            r5 = Reflect.apply(r8, r9, [r5]);
            r5 = Reflect.apply(r6, r7, [r5]);
            return r2;
        }
      }
    }, env);
  }

  // F15183 · landSessionState
  function make15183(env) {
    return H.capture(function landSessionState(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = this;
      r3 = H.scope(null);
      r3[0] = r2;
      r4 = {};
      r7 = r2.snapshot;
      r8 = r4;
      r5 = H.spread(r8, r7);
      r6 = r2.mergeOptimisticRows;
      r5 = arg1;
      r5 = Reflect.apply(r6, r2, [r5]);
      H.own(r4, "items", r5);
      r2.snapshot = r4;
      r4 = r2.statePublishTimer;
      r0 = null;
      if (!(!(r4 === r0))) {
        r5 = env;
        r0 = false;
        r2.statePublishDirty = r0;
        r4 = r2.notifyListeners;
        r4 = Reflect.apply(r4, r2, []);
        r4 = globalThis;
        r4 = H.globalValue("setTimeout");
        r1 = r5[7];
        r0 = void 0;
        r3 = make25794(r3);
        r3 = Reflect.apply(r4, r0, [r3, r1]);
        r2.statePublishTimer = r3;
        return r0;
      }
      r0 = true;
      r2.statePublishDirty = r0;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F15184 · notifyListeners
  function make15184(env) {
    return H.capture(function notifyListeners() {
      "use strict";
      const scope = H.scope(null);
      scope[0] = this;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[20];
      const value4 = value(value3);
      const get_measureSync = value4.measureSync;
      const value5 = make25795(scope);
      get_measureSync("store.notify", value5);
      return void 0;
    }, env);
  }

  // F15185 · notifyListenersInner
  function make15185(env) {
    return H.capture(function notifyListenersInner() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = this;
              r0 = r0.listeners;
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 17:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 44; continue; }
              handler = 37;
              r3 = Reflect.apply(r3, r0, []);
              block = 17; continue;
            case 37:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 44:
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

  // F15186 · settleExpiredSidebarOverlays
  function make15186(env) {
    return H.capture(function settleExpiredSidebarOverlays() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = this;
              r1 = H.scope(env);
              r1[5] = r3;
              r11 = arguments[0];
              r0 = void 0;
              if (!(r11 === r0)) { block = 36; continue; }
              r2 = globalThis;
              r4 = H.globalValue("Date");
              r2 = r4.now;
              r11 = Reflect.apply(r2, r4, []);
            case 36:
              handler = -1;
              r1[1] = r11;
              r1[2] = r0;
              r1[3] = r0;
              r1[4] = r0;
              r1[0] = r0;
              r13 = void 0;
              r12 = void 0;
              r10 = void 0;
              r9 = void 0;
              r2 = r3.optimisticPending;
              r2 = r2.size;
              r8 = 0;
              if (!(r2 === r8)) { block = 99; continue; }
              r2 = r3.optimisticErrors;
              r2 = r2.size;
              if (r2 === r8) { block = 724; continue; }
            case 99:
              handler = -1;
              r2 = r3.api;
              r2 = r2.session;
              r5 = r2.clockSkewMs;
              if (r5) { block = 120; continue; }
              r5 = 0;
            case 120:
              handler = -1;
              r2 = env;
              r4 = r2[0];
              r2 = r2[1];
              r2 = r2[3];
              r2 = Reflect.apply(r4, r0, [r2]);
              r4 = r2.hostToLocal;
              r2 = r3.snapshot;
              r2 = r2.sessionsSourceAt;
              r7 = Reflect.apply(r4, r0, [r2, r5]);
              r1[2] = r7;
              r14 = [];
              r1[3] = r14;
              r6 = [];
              r1[4] = r6;
              r2 = false;
              r1[0] = r2;
              r2 = r3.snapshot;
              r5 = r2.items;
              r4 = r5.map;
              r2 = make25796(r1);
              r4 = Reflect.apply(r4, r5, [r2]);
              r2 = r14;
              r5 = H.begin(r2);
            case 222:
              handler = -1;
              r14 = r2;
              step = H.next(r5); if (step) { r16 = step.value; } else { r5 = r16 = void 0; };
              r14 = r5;
              if (r14 === r0) { block = 261; continue; }
              handler = 254;
              r15 = r3.optimisticPending;
              r14 = r15.delete;
              r14 = Reflect.apply(r14, r15, [r16]);
              block = 222; continue;
            case 254:
              handler = -1;
              r2 = caught;
              H.close(r5, true);
              throw r2;
            case 261:
              handler = -1;
              r2 = r6;
              r5 = H.begin(r2);
            case 267:
              handler = -1;
              r6 = r2;
              step = H.next(r5); if (step) { r15 = step.value; } else { r5 = r15 = void 0; };
              r6 = r5;
              if (r6 === r0) { block = 306; continue; }
              handler = 299;
              r14 = r3.optimisticErrors;
              r6 = r14.delete;
              r6 = Reflect.apply(r6, r14, [r15]);
              block = 267; continue;
            case 299:
              handler = -1;
              r2 = caught;
              H.close(r5, true);
              throw r2;
            case 306:
              handler = -1;
              r2 = globalThis;
              r6 = H.globalValue("Set");
              r5 = r4.map;
              r2 = make25797(r1);
              r20 = Reflect.apply(r5, r4, [r2]);
              r5 = void 0;
              r21 = r5;
              r2 = Reflect.construct(r6, [r20]);
              r6 = H.isObject(r2) ? r2 : r5;
              r14 = r3.optimisticPending;
              r2 = r14;
              r5 = H.begin(r2);
            case 356:
              handler = -1;
              r14 = r2;
              step = H.next(r5); if (step) { r15 = step.value; } else { r5 = r15 = void 0; };
              r14 = r5;
              if (r14 === r0) { block = 519; continue; }
              handler = 512;
              r17 = r15;
              r14 = H.begin(r17);
              r15 = r17;
              step = H.next(r14); if (step) { r18 = step.value; } else { r14 = r18 = void 0; };
              r15 = r14;
              r15 = r15 === r0;
              r16 = void 0;
              if (r15) { block = 401; continue; }
              r16 = r18;
            case 401:
              handler = 512;
              r13 = r16;
              r16 = void 0;
              if (r15) { block = 434; continue; }
              step = H.next(r14); if (step) { r18 = step.value; } else { r14 = r18 = void 0; };
              r17 = r14;
              r17 = r17 === r0;
              r16 = void 0;
              r15 = r17;
              if (r17) { block = 434; continue; }
              r16 = r18;
              r15 = r17;
            case 434:
              handler = 512;
              r12 = r16;
              if (r15) { block = 443; continue; }
              H.close(r14, false);
            case 443:
              handler = 512;
              r15 = r6.has;
              r14 = r13;
              r14 = Reflect.apply(r15, r6, [r14]);
              if (!r14) { block = 488; continue; }
              r14 = r12;
              r14 = r14.expiresAt;
              if (r14 <= r11) { block = 488; continue; }
              if (!(r7 > r8)) { block = 507; continue; }
              r14 = r12;
              r14 = r14.at;
              if (!(r7 > r14)) { block = 507; continue; }
            case 488:
              handler = 512;
              r16 = r3.optimisticPending;
              r15 = r16.delete;
              r14 = r13;
              r14 = Reflect.apply(r15, r16, [r14]);
            case 507:
              handler = 512;
              block = 356; continue;
            case 512:
              handler = -1;
              r2 = caught;
              H.close(r5, true);
              throw r2;
            case 519:
              handler = -1;
              r12 = r3.optimisticErrors;
              r2 = r12;
              r5 = H.begin(r2);
            case 531:
              handler = -1;
              r12 = r2;
              step = H.next(r5); if (step) { r13 = step.value; } else { r5 = r13 = void 0; };
              r12 = r5;
              if (r12 === r0) { block = 694; continue; }
              handler = 687;
              r15 = r13;
              r12 = H.begin(r15);
              r13 = r15;
              step = H.next(r12); if (step) { r16 = step.value; } else { r12 = r16 = void 0; };
              r13 = r12;
              r13 = r13 === r0;
              r14 = void 0;
              if (r13) { block = 576; continue; }
              r14 = r16;
            case 576:
              handler = 687;
              r10 = r14;
              r14 = void 0;
              if (r13) { block = 609; continue; }
              step = H.next(r12); if (step) { r16 = step.value; } else { r12 = r16 = void 0; };
              r15 = r12;
              r15 = r15 === r0;
              r14 = void 0;
              r13 = r15;
              if (r15) { block = 609; continue; }
              r14 = r16;
              r13 = r15;
            case 609:
              handler = 687;
              r9 = r14;
              if (r13) { block = 618; continue; }
              H.close(r12, false);
            case 618:
              handler = 687;
              r13 = r6.has;
              r12 = r10;
              r12 = Reflect.apply(r13, r6, [r12]);
              if (!r12) { block = 663; continue; }
              r12 = r9;
              r12 = r12.expiresAt;
              if (r12 <= r11) { block = 663; continue; }
              if (!(r7 > r8)) { block = 682; continue; }
              r12 = r9;
              r12 = r12.at;
              if (!(r7 > r12)) { block = 682; continue; }
            case 663:
              handler = 687;
              r14 = r3.optimisticErrors;
              r13 = r14.delete;
              r12 = r10;
              r12 = Reflect.apply(r13, r14, [r12]);
            case 682:
              handler = 687;
              block = 531; continue;
            case 687:
              handler = -1;
              r2 = caught;
              H.close(r5, true);
              throw r2;
            case 694:
              handler = -1;
              r1 = r1[0];
              if (!r1) { block = 722; continue; }
              r2 = r3.update;
              r1 = {items: null};
              r1.items = r4;
              r1 = Reflect.apply(r2, r3, [r1]);
            case 722:
              handler = -1;
              return r0;
            case 724:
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

  // F15187 · armOptimisticExpiry
  function make15187(env) {
    return H.capture(function armOptimisticExpiry() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = this;
              r1 = H.scope(env);
              r1[0] = r2;
              r0 = void 0;
              r4 = void 0;
              r9 = void 0;
              r8 = void 0;
              r7 = void 0;
              r5 = r2.optimisticExpiryTimer;
              r3 = null;
              if (r5 === r3) { block = 57; continue; }
              r5 = globalThis;
              r6 = H.globalValue("clearTimeout");
              r5 = r2.optimisticExpiryTimer;
              r5 = Reflect.apply(r6, r0, [r5]);
              r2.optimisticExpiryTimer = r3;
            case 57:
              handler = -1;
              r3 = globalThis;
              r5 = H.globalValue("Number");
              r4 = r5.POSITIVE_INFINITY;
              r6 = r2.optimisticRunning;
              r5 = r6.values;
              r10 = Reflect.apply(r5, r6, []);
              r5 = r10;
              r6 = H.begin(r5);
            case 92:
              handler = -1;
              r10 = r5;
              step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
              r11 = r6;
              if (r11 === r0) { block = 140; continue; }
              handler = 133;
              r9 = r10;
              r11 = r10.expiresAt;
              r10 = r4;
              if (!(r11 < r10)) { block = 131; continue; }
              r10 = r9;
              r4 = r10.expiresAt;
            case 131:
              handler = 133;
              block = 92; continue;
            case 133:
              handler = -1;
              r5 = caught;
              H.close(r6, true);
              throw r5;
            case 140:
              handler = -1;
              r6 = r2.optimisticPending;
              r5 = r6.values;
              r9 = Reflect.apply(r5, r6, []);
              r5 = r9;
              r6 = H.begin(r5);
            case 161:
              handler = -1;
              r9 = r5;
              step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
              r10 = r6;
              if (r10 === r0) { block = 209; continue; }
              handler = 202;
              r8 = r9;
              r10 = r9.expiresAt;
              r9 = r4;
              if (!(r10 < r9)) { block = 200; continue; }
              r9 = r8;
              r4 = r9.expiresAt;
            case 200:
              handler = 202;
              block = 161; continue;
            case 202:
              handler = -1;
              r5 = caught;
              H.close(r6, true);
              throw r5;
            case 209:
              handler = -1;
              r6 = r2.optimisticErrors;
              r5 = r6.values;
              r8 = Reflect.apply(r5, r6, []);
              r5 = r8;
              r6 = H.begin(r5);
            case 230:
              handler = -1;
              r8 = r5;
              step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
              r9 = r6;
              if (r9 === r0) { block = 278; continue; }
              handler = 271;
              r7 = r8;
              r9 = r8.expiresAt;
              r8 = r4;
              if (!(r9 < r8)) { block = 269; continue; }
              r8 = r7;
              r4 = r8.expiresAt;
            case 269:
              handler = 271;
              block = 230; continue;
            case 271:
              handler = -1;
              r5 = caught;
              H.close(r6, true);
              throw r5;
            case 278:
              handler = -1;
              r7 = H.globalValue("Number");
              r6 = r7.isFinite;
              r5 = r4;
              r5 = Reflect.apply(r6, r7, [r5]);
              if (r5) { block = 302; continue; }
              return r0;
            case 302:
              handler = -1;
              r7 = H.globalValue("Math");
              r6 = r7.max;
              r5 = r4;
              r8 = H.globalValue("Date");
              r4 = r8.now;
              r4 = Reflect.apply(r4, r8, []);
              r5 = r5 - r4;
              r4 = 0;
              r5 = Reflect.apply(r6, r7, [r4, r5]);
              r4 = 1;
              r4 = r5 + r4;
              r3 = H.globalValue("setTimeout");
              r1 = make25798(r1);
              r1 = Reflect.apply(r3, r0, [r1, r4]);
              r2.optimisticExpiryTimer = r1;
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

  // F15188 · pruneOptimisticRunning
  function make15188(env) {
    return H.capture(function pruneOptimisticRunning() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = arguments[0];
              r0 = void 0;
              if (!(r3 === r0)) { block = 26; continue; }
              r1 = globalThis;
              r2 = H.globalValue("Date");
              r1 = r2.now;
              r3 = Reflect.apply(r1, r2, []);
            case 26:
              handler = -1;
              r2 = this;
              r4 = arguments[1];
              r9 = void 0;
              r8 = void 0;
              r7 = void 0;
              r6 = void 0;
              r5 = void 0;
              r1 = r2.settleExpiredOptimistic;
              r1 = Reflect.apply(r1, r2, [r3]);
              r1 = r2.settleExpiredSidebarOverlays;
              r1 = Reflect.apply(r1, r2, [r3]);
              if (!r4) { block = 590; continue; }
              r10 = r2.optimisticRunning;
              r1 = r10;
              r3 = H.begin(r1);
            case 82:
              handler = -1;
              r10 = r1;
              step = H.next(r3); if (step) { r12 = step.value; } else { r3 = r12 = void 0; };
              r10 = r3;
              if (r10 === r0) { block = 174; continue; }
              handler = 167;
              r11 = r12;
              r10 = H.begin(r11);
              step = H.next(r10); if (step) { r13 = step.value; } else { r10 = r13 = void 0; };
              r11 = r10;
              r11 = r11 === r0;
              r12 = void 0;
              if (r11) { block = 121; continue; }
              r12 = r13;
            case 121:
              handler = 167;
              r9 = r12;
              if (r11) { block = 130; continue; }
              H.close(r10, false);
            case 130:
              handler = 167;
              r11 = r4.has;
              r10 = r9;
              r10 = Reflect.apply(r11, r4, [r10]);
              if (r10) { block = 165; continue; }
              r12 = r2.optimisticRunning;
              r11 = r12.delete;
              r10 = r9;
              r10 = Reflect.apply(r11, r12, [r10]);
            case 165:
              handler = 167;
              block = 82; continue;
            case 167:
              handler = -1;
              r1 = caught;
              H.close(r3, true);
              throw r1;
            case 174:
              handler = -1;
              r9 = r2.optimisticPending;
              r1 = r9;
              r3 = H.begin(r1);
            case 186:
              handler = -1;
              r9 = r1;
              step = H.next(r3); if (step) { r11 = step.value; } else { r3 = r11 = void 0; };
              r9 = r3;
              if (r9 === r0) { block = 278; continue; }
              handler = 271;
              r10 = r11;
              r9 = H.begin(r10);
              step = H.next(r9); if (step) { r12 = step.value; } else { r9 = r12 = void 0; };
              r10 = r9;
              r10 = r10 === r0;
              r11 = void 0;
              if (r10) { block = 225; continue; }
              r11 = r12;
            case 225:
              handler = 271;
              r8 = r11;
              if (r10) { block = 234; continue; }
              H.close(r9, false);
            case 234:
              handler = 271;
              r10 = r4.has;
              r9 = r8;
              r9 = Reflect.apply(r10, r4, [r9]);
              if (r9) { block = 269; continue; }
              r11 = r2.optimisticPending;
              r10 = r11.delete;
              r9 = r8;
              r9 = Reflect.apply(r10, r11, [r9]);
            case 269:
              handler = 271;
              block = 186; continue;
            case 271:
              handler = -1;
              r1 = caught;
              H.close(r3, true);
              throw r1;
            case 278:
              handler = -1;
              r8 = r2.optimisticErrors;
              r1 = r8;
              r3 = H.begin(r1);
            case 290:
              handler = -1;
              r8 = r1;
              step = H.next(r3); if (step) { r10 = step.value; } else { r3 = r10 = void 0; };
              r8 = r3;
              if (r8 === r0) { block = 382; continue; }
              handler = 375;
              r9 = r10;
              r8 = H.begin(r9);
              step = H.next(r8); if (step) { r11 = step.value; } else { r8 = r11 = void 0; };
              r9 = r8;
              r9 = r9 === r0;
              r10 = void 0;
              if (r9) { block = 329; continue; }
              r10 = r11;
            case 329:
              handler = 375;
              r7 = r10;
              if (r9) { block = 338; continue; }
              H.close(r8, false);
            case 338:
              handler = 375;
              r9 = r4.has;
              r8 = r7;
              r8 = Reflect.apply(r9, r4, [r8]);
              if (r8) { block = 373; continue; }
              r10 = r2.optimisticErrors;
              r9 = r10.delete;
              r8 = r7;
              r8 = Reflect.apply(r9, r10, [r8]);
            case 373:
              handler = 375;
              block = 290; continue;
            case 375:
              handler = -1;
              r1 = caught;
              H.close(r3, true);
              throw r1;
            case 382:
              handler = -1;
              r7 = r2.serverPendingAt;
              r1 = r7;
              r3 = H.begin(r1);
            case 394:
              handler = -1;
              r7 = r1;
              step = H.next(r3); if (step) { r9 = step.value; } else { r3 = r9 = void 0; };
              r7 = r3;
              if (r7 === r0) { block = 486; continue; }
              handler = 479;
              r8 = r9;
              r7 = H.begin(r8);
              step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
              r8 = r7;
              r8 = r8 === r0;
              r9 = void 0;
              if (r8) { block = 433; continue; }
              r9 = r10;
            case 433:
              handler = 479;
              r6 = r9;
              if (r8) { block = 442; continue; }
              H.close(r7, false);
            case 442:
              handler = 479;
              r8 = r4.has;
              r7 = r6;
              r7 = Reflect.apply(r8, r4, [r7]);
              if (r7) { block = 477; continue; }
              r9 = r2.serverPendingAt;
              r8 = r9.delete;
              r7 = r6;
              r7 = Reflect.apply(r8, r9, [r7]);
            case 477:
              handler = 479;
              block = 394; continue;
            case 479:
              handler = -1;
              r1 = caught;
              H.close(r3, true);
              throw r1;
            case 486:
              handler = -1;
              r6 = r2.serverLastTurnErrorAt;
              r1 = r6;
              r3 = H.begin(r1);
            case 498:
              handler = -1;
              r6 = r1;
              step = H.next(r3); if (step) { r8 = step.value; } else { r3 = r8 = void 0; };
              r6 = r3;
              if (r6 === r0) { block = 590; continue; }
              handler = 583;
              r7 = r8;
              r6 = H.begin(r7);
              step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
              r7 = r6;
              r7 = r7 === r0;
              r8 = void 0;
              if (r7) { block = 537; continue; }
              r8 = r9;
            case 537:
              handler = 583;
              r5 = r8;
              if (r7) { block = 546; continue; }
              H.close(r6, false);
            case 546:
              handler = 583;
              r7 = r4.has;
              r6 = r5;
              r6 = Reflect.apply(r7, r4, [r6]);
              if (r6) { block = 581; continue; }
              r8 = r2.serverLastTurnErrorAt;
              r7 = r8.delete;
              r6 = r5;
              r6 = Reflect.apply(r7, r8, [r6]);
            case 581:
              handler = 583;
              block = 498; continue;
            case 583:
              handler = -1;
              r1 = caught;
              H.close(r3, true);
              throw r1;
            case 590:
              handler = -1;
              r1 = r2.armOptimisticExpiry;
              r1 = Reflect.apply(r1, r2, []);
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

  // F15189 · pruneReadAcks
  function make15189(env) {
    return H.capture(function pruneReadAcks() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = this;
              r4 = env;
              r0 = void 0;
              r3 = void 0;
              r1 = r5.readAcks;
              r2 = r1.size;
              r1 = r4[15];
              if (r2 <= r1) { block = 146; continue; }
              r6 = r5.readAcks;
              r1 = r6;
              r2 = H.begin(r1);
            case 41:
              handler = -1;
              r6 = r1;
              step = H.next(r2); if (step) { r8 = step.value; } else { r2 = r8 = void 0; };
              r6 = r2;
              if (r6 === r0) { block = 144; continue; }
              handler = 137;
              r7 = r8;
              r6 = H.begin(r7);
              step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
              r7 = r6;
              r7 = r7 === r0;
              r8 = void 0;
              if (r7) { block = 80; continue; }
              r8 = r9;
            case 80:
              handler = 137;
              r3 = r8;
              if (r7) { block = 89; continue; }
              H.close(r6, false);
            case 89:
              handler = 137;
              r6 = r5.readAcks;
              r7 = r6.size;
              r6 = r4[15];
              if (r7 <= r6) { block = 129; continue; }
              r8 = r5.readAcks;
              r7 = r8.delete;
              r6 = r3;
              r6 = Reflect.apply(r7, r8, [r6]);
              block = 41; continue;
            case 129:
              handler = -1;
              r1 = r2;
              H.close(r1, false);
              block = 144; continue;
            case 137:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 144:
              handler = -1;
              return r0;
            case 146:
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

  // F15190 · prefetchRecent
  function make15190(env) {
    return H.capture(function prefetchRecent(arg1) {
      "use strict";
      const scope = H.scope(null);
      scope[0] = arg1;
      scope[1] = this;
      const value = env[2];
      const get_default = value.default;
      const value2 = make25799(scope);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F15191 · archiveBlankForReaper
  function make15191(env) {
    return H.capture(function archiveBlankForReaper(arg1) {
      "use strict";
      const scope = H.scope(null);
      scope[0] = arg1;
      scope[1] = this;
      const value = env[2];
      const get_default = value.default;
      const value2 = make25800(scope);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F15192 · noteSessionActivity
  function make15192(env) {
    return H.capture(function noteSessionActivity(arg1, arg2) {
      "use strict";
      const get_warmer = this.warmer;
      const get_noteSessionActivity = get_warmer.noteSessionActivity;
      Reflect.apply(get_noteSessionActivity, get_warmer, [arg1, arg2]);
      return void 0;
    }, env);
  }

  // F15193 · clearSessionActivity
  function make15193(env) {
    return H.capture(function clearSessionActivity() {
      "use strict";
      const get_warmer = this.warmer;
      const get_clearSessionActivity = get_warmer.clearSessionActivity;
      Reflect.apply(get_clearSessionActivity, get_warmer, []);
      return void 0;
    }, env);
  }

  // F15194 · purgeRemovedSessionCaches
  function make15194(env) {
    return H.capture(function purgeRemovedSessionCaches(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = this;
              r1 = H.scope(env);
              r1[0] = r3;
              r2 = globalThis;
              r5 = H.globalValue("Set");
              r4 = void 0;
              r13 = arg1;
              r14 = r4;
              r0 = Reflect.construct(r5, [r13]);
              r5 = [];
              r6 = 0;
              r12 = H.isObject(r0) ? r0 : r4;
              r13 = r5;
              r11 = 0;
              r0 = H.append(r13, r12, r11);
              r4 = r5;
              r7 = H.begin(r4);
              r0 = void 0;
            case 59:
              handler = -1;
              r8 = r4;
              step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
              r8 = r7;
              if (r8 === r0) { block = 131; continue; }
              handler = 124;
              r9 = r3.knownSessionIds;
              r8 = r9.delete;
              r8 = Reflect.apply(r8, r9, [r10]);
              r9 = r3.archivedSessionIds;
              r8 = r9.add;
              r8 = Reflect.apply(r8, r9, [r10]);
              r9 = r3.warmer;
              r8 = r9.forgetSession;
              r8 = Reflect.apply(r8, r9, [r10]);
              block = 59; continue;
            case 124:
              handler = -1;
              r4 = caught;
              H.close(r7, true);
              throw r4;
            case 131:
              handler = -1;
              r4 = r5.length;
              if (!(r4 > r6)) { block = 242; continue; }
              r4 = env;
              r7 = r4[0];
              r4 = r4[1];
              r6 = r4[15];
              r6 = Reflect.apply(r7, r0, [r6]);
              r6 = r6.forgetSessionLineage;
              r4 = r4[6];
              r4 = Reflect.apply(r7, r0, [r4]);
              r7 = r4.sessionDeviceId;
              r4 = r3.api;
              r4 = r4.session;
              r4 = Reflect.apply(r7, r0, [r4]);
              r4 = Reflect.apply(r6, r0, [r4, r5]);
              r6 = r3.removedSessionListeners;
              r3 = r6;
              r4 = H.begin(r3);
            case 214:
              handler = -1;
              r6 = r3;
              step = H.next(r4); if (step) { r6 = step.value; } else { r4 = r6 = void 0; };
              r7 = r4;
              if (r7 === r0) { block = 242; continue; }
              handler = 235;
              r6 = Reflect.apply(r6, r0, [r5]);
              block = 214; continue;
            case 235:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 242:
              handler = -1;
              r3 = H.globalValue("Promise");
              r2 = r3.all;
              r4 = r5.map;
              r1 = make25801(r1);
              r1 = Reflect.apply(r4, r5, [r1]);
              r2 = Reflect.apply(r2, r3, [r1]);
              r1 = r2.then;
              r0 = make25802(r0);
              r0 = Reflect.apply(r1, r2, [r0]);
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

  // F15195 · updateSessionMembership
  function make15195(env) {
    return H.capture(function updateSessionMembership(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = this;
              r5 = env;
              r0 = H.scope(null);
              r8 = arg1;
              r1 = globalThis;
              r7 = H.globalValue("Set");
              r6 = r8.map;
              r4 = void 0;
              r3 = make25803(r4);
              r13 = Reflect.apply(r6, r8, [r3]);
              r6 = void 0;
              r14 = r6;
              r3 = Reflect.construct(r7, [r13]);
              r6 = H.isObject(r3) ? r3 : r6;
              r0[0] = r6;
              r3 = r6;
              r7 = H.begin(r3);
            case 65:
              handler = -1;
              r8 = r3;
              step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
              r8 = r7;
              if (r8 === r4) { block = 104; continue; }
              handler = 97;
              r9 = r2.knownSessionIds;
              r8 = r9.add;
              r8 = Reflect.apply(r8, r9, [r10]);
              block = 65; continue;
            case 97:
              handler = -1;
              r3 = caught;
              H.close(r7, true);
              throw r3;
            case 104:
              handler = -1;
              r3 = arg2;
              if (r3) { block = 127; continue; }
              r3 = H.globalValue("Promise");
              r1 = r3.resolve;
              r1 = Reflect.apply(r1, r3, []);
              return r1;
            case 127:
              handler = -1;
              r12 = r2.knownSessionIds;
              r3 = [];
              r11 = 0;
              r13 = r3;
              r1 = H.append(r13, r12, r11);
              r1 = r3.filter;
              r0 = make25804(r0);
              r1 = Reflect.apply(r1, r3, [r0]);
              r3 = r2.knownSessionIds;
              r0 = r3.clear;
              r0 = Reflect.apply(r0, r3, []);
              r3 = r2.lastAuthoritativeSessionIds;
              r0 = r3.clear;
              r0 = Reflect.apply(r0, r3, []);
              r0 = r6;
              r3 = H.begin(r0);
            case 199:
              handler = -1;
              r6 = r0;
              step = H.next(r3); if (step) { r8 = step.value; } else { r3 = r8 = void 0; };
              r6 = r3;
              if (r6 === r4) { block = 309; continue; }
              handler = 302;
              r7 = r2.knownSessionIds;
              r6 = r7.add;
              r6 = Reflect.apply(r6, r7, [r8]);
              r7 = r2.lastAuthoritativeSessionIds;
              r6 = r7.add;
              r6 = Reflect.apply(r6, r7, [r8]);
              r7 = r2.archivedSessionIds;
              r6 = r7.delete;
              r6 = Reflect.apply(r6, r7, [r8]);
              r7 = r5[0];
              r6 = r5[1];
              r6 = r6[21];
              r6 = Reflect.apply(r7, r4, [r6]);
              r7 = r6.markSessionCachesActive;
              r6 = r2.api;
              r6 = r6.session;
              r6 = Reflect.apply(r7, r4, [r6, r8]);
              block = 199; continue;
            case 302:
              handler = -1;
              r0 = caught;
              H.close(r3, true);
              throw r0;
            case 309:
              handler = -1;
              r3 = r2.membershipRevision;
              r0 = 1;
              r0 = r3 + r0;
              r2.membershipRevision = r0;
              r0 = r2.purgeRemovedSessionCaches;
              r0 = Reflect.apply(r0, r2, [r1]);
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

  // F15196 · refresh
  function make15196(env) {
    return H.capture(function refresh() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r0 = void 0;
      r1 = void 0;
      r3 = this;
      r2 = H.scope(env);
      r2[0] = r3;
      r4 = env;
      r4 = r4[2];
      r4 = r4.default;
      r2 = make25805(r2);
      r2 = Reflect.apply(r4, r0, [r2]);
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

  // F15197 · scheduleListRetry
  function make15197(env) {
    return H.capture(function scheduleListRetry() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = this;
      r3 = H.scope(null);
      r3[0] = r4;
      r5 = r4.listRetryTimer;
      r2 = null;
      if (!(!(r5 === r2))) {
        r5 = env;
        r6 = r5[0];
        r5 = r5[1];
        r5 = r5[22];
        r1 = void 0;
        r5 = Reflect.apply(r6, r1, [r5]);
        r6 = r5.listRetryDelayMs;
        r5 = r4.listRetryAttempt;
        r0 = 1;
        r5 = r5 + r0;
        r6 = Reflect.apply(r6, r1, [r5]);
        if (!(r6 === r2)) {
          r5 = globalThis;
          r5 = H.globalValue("setTimeout");
          r3 = make25806(r3);
          r3 = Reflect.apply(r5, r1, [r3, r6]);
          r4.listRetryTimer = r3;
          return r1;
        }
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F15198 · clearListRetry
  function make15198(env) {
    return H.capture(function clearListRetry() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = this;
      r4 = r3.listRetryTimer;
      r2 = null;
      if (!(r4 === r2)) {
        r4 = globalThis;
        r5 = H.globalValue("clearTimeout");
        r4 = r3.listRetryTimer;
        r1 = void 0;
        r4 = Reflect.apply(r5, r1, [r4]);
        r3.listRetryTimer = r2;
      }
      r0 = 0;
      r3.listRetryAttempt = r0;
      r2 = void 0;
      return r2;
    }, env);
  }

  // F15199 · signalCaughtUp
  function make15199(env) {
    return H.capture(function signalCaughtUp() {
      "use strict";
      var r0, r1, r2, r3, r4, r5;
      r3 = this;
      r4 = r3.signalVerifyPending;
      if (!(r4)) {
        r4 = r3.signalRevision;
        if (!(r4)) {
          r4 = r3.signalWorkspaceRevision;
          if (!(r4)) {
            r0 = false;
            return r0;
          }
        }
        r4 = r3.signalRevision;
        r0 = !r4;
        if (r4) {
          r5 = r3.signalRevision;
          r4 = r3.snapshot;
          r4 = r4.sessionsRevision;
          r0 = r5 === r4;
        }
        r4 = r3.signalWorkspaceRevision;
        r1 = !r4;
        if (r4) {
          r5 = r3.signalWorkspaceRevision;
          r4 = r3.snapshot;
          r4 = r4.workspacesRevision;
          r1 = r5 === r4;
        }
        if (r0) {
          r0 = r1;
        }
        return r0;
      }
      r0 = false;
      r3.signalVerifyPending = r0;
      return r0;
    }, env);
  }

  // F15200 · openDeviceSignal
  function make15200(env) {
    return H.capture(function openDeviceSignal() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = this;
              r4 = H.scope(null);
              r4[2] = r2;
              r0 = void 0;
              r3 = void 0;
              r1 = r2.signalDesired;
              if (!r1) { block = 323; continue; }
              r1 = r2.signalStream;
              if (r1) { block = 323; continue; }
              r5 = r2.consumers;
              r1 = 0;
              if (r5 === r1) { block = 323; continue; }
              r5 = r2.appState;
              r1 = "active";
              if (!(r5 === r1)) { block = 321; continue; }
              r1 = r2.suspended;
              if (r1) { block = 319; continue; }
              r5 = r2.signalRetryTimer;
              r1 = null;
              if (r5 === r1) { block = 122; continue; }
              r5 = globalThis;
              r6 = H.globalValue("clearTimeout");
              r5 = r2.signalRetryTimer;
              r5 = Reflect.apply(r6, r0, [r5]);
              r2.signalRetryTimer = r1;
            case 122:
              handler = -1;
              r6 = env;
              r5 = r2.signalEpoch;
              r5 = H.inc(r5);
              r2.signalEpoch = r5;
              r4[1] = r5;
              r7 = r6[0];
              r6 = r6[1];
              r8 = r6[10];
              r8 = Reflect.apply(r7, r0, [r8]);
              r8 = r8.resumeGeneration;
              r8 = Reflect.apply(r8, r0, []);
              r4[0] = r8;
              handler = 299;
              r6 = r6[30];
              r6 = Reflect.apply(r7, r0, [r6]);
              r11 = r6.openDeviceEventStream;
              r6 = r2.api;
              r17 = r6.session;
              r9 = {onRouteFailed: null, watchRoutes: null};
              r6 = make25811(r4);
              r9.onRouteFailed = r6;
              r6 = make25812(r4);
              r9.watchRoutes = r6;
              r13 = make25810(r4);
              r14 = make25809(r4);
              r15 = make25808(r4);
              r16 = make25807(r4);
              r18 = void 0;
              r12 = r9;
              r3 = Reflect.apply(r11, r18, [r17, r16, r15, r14, r13, r12]);
              handler = -1;
              r4 = r2.signalEpoch;
              if (!(r5 === r4)) { block = 284; continue; }
              r4 = r3;
              r2.signalStream = r4;
              r4 = r2.startSignalWatchdog;
              r4 = Reflect.apply(r4, r2, []);
              return r0;
            case 284:
              handler = -1;
              r4 = r3;
              r3 = r4.close;
              r3 = Reflect.apply(r3, r4, []);
              return r0;
            case 299:
              handler = -1;
              r3 = caught;
              r2.signalStream = r1;
              r1 = r2.scheduleSignalReconnect;
              r1 = Reflect.apply(r1, r2, []);
              return r0;
            case 319:
              handler = -1;
              return r0;
            case 321:
              handler = -1;
              return r0;
            case 323:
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

  // F15201 · deliverDeviceSignal
  function make15201(env) {
    return H.capture(function deliverDeviceSignal(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = this;
      r2 = r3.signalEpoch;
      r1 = arg1;
      if (!(!(r1 === r2))) {
        r2 = arg2;
        r1 = r3.handleDeviceSignal;
        r1 = Reflect.apply(r1, r3, [r2]);
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F15202 · deliverDeviceSignalClosed
  function make15202(env) {
    return H.capture(function deliverDeviceSignalClosed(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = this;
      r4 = r3.signalEpoch;
      r2 = arg1;
      if (!(!(r2 === r4))) {
        r2 = r3.signalEpoch;
        r0 = 1;
        r2 = r2 + r0;
        r3.signalEpoch = r2;
        r2 = r3.handleDeviceSignalClosed;
        r2 = Reflect.apply(r2, r3, []);
        r1 = void 0;
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F15203 · deliverDeviceSignalStatus
  function make15203(env) {
    return H.capture(function deliverDeviceSignalStatus(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = this;
      r2 = r4.signalEpoch;
      r1 = arg1;
      if (!(!(r1 === r2))) {
        r3 = arg2;
        r2 = arg3;
        r1 = r4.handleDeviceSignalStatus;
        r1 = Reflect.apply(r1, r4, [r3, r2]);
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F15204 · noteSignalFrame
  function make15204(env) {
    return H.capture(function noteSignalFrame(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = this;
      r1 = globalThis;
      r3 = H.globalValue("Date");
      r1 = r3.now;
      r1 = Reflect.apply(r1, r3, []);
      r2.signalLastFrameAt = r1;
      r3 = arg1;
      if (!(r3)) {
        r0 = void 0;
        return r0;
      }
      r2.signalLastContentAt = r1;
      r1 = r2.signalLive;
      if (!(r1)) {
        r0 = true;
        r2.signalLive = r0;
        r1 = r2.restartPolling;
        r0 = null;
        if (!(r1 == r0)) {
          r1 = Reflect.apply(r1, r2, []);
        }
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F15205 · startSignalWatchdog
  function make15205(env) {
    return H.capture(function startSignalWatchdog() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = this;
      r2 = r3.signalWatchdogTimer;
      r0 = null;
      if (!(!(r2 === r0))) {
        r5 = env;
        r2 = globalThis;
        r4 = H.globalValue("setInterval");
        r2 = r3.checkSignalLiveness;
        r1 = r5[4];
        r0 = void 0;
        r2 = Reflect.apply(r4, r0, [r2, r1]);
        r3.signalWatchdogTimer = r2;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F15206 · stopSignalWatchdog
  function make15206(env) {
    return H.capture(function stopSignalWatchdog() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = this;
      r3 = r2.signalWatchdogTimer;
      r1 = null;
      if (!(r3 === r1)) {
        r3 = globalThis;
        r4 = H.globalValue("clearInterval");
        r3 = r2.signalWatchdogTimer;
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r2.signalWatchdogTimer = r1;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F15207 · noteReplayVerify
  function make15207(env) {
    return H.capture(function noteReplayVerify() {
      "use strict";
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value = Reflect.apply(get_now, global_Date, []);
      this.lastReplayVerifyAt = value;
      this.signalVerifyPending = true;
      const get_signalVersion = this.signalVersion;
      const value2 = get_signalVersion + 1;
      this.signalVersion = value2;
      return void 0;
    }, env);
  }

  // F15208 · ingestBodySignal
  function make15208(env) {
    return H.capture(function ingestBodySignal(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = this;
      r2 = H.scope(env);
      r2[0] = r3;
      r5 = arg1;
      r4 = r5.sessionId;
      if (!(!(typeof r4 === "string"))) {
        r4 = r5.sessionId;
        if (r4) {
          r4 = r5.seq;
          if (!(!(typeof r4 === "number"))) {
            r4 = globalThis;
            r8 = H.globalValue("Number");
            r7 = r8.isFinite;
            r6 = r5.seq;
            r6 = Reflect.apply(r7, r8, [r6]);
            if (r6) {
              r7 = r3.openSessionId;
              r6 = r5.sessionId;
              if (!(r7 === r6)) {
                r7 = {sessionId: null, seq: null, deltaJson: null};
                r6 = r5.sessionId;
                r7.sessionId = r6;
                r6 = r5.seq;
                r7.seq = r6;
                r9 = H.globalValue("JSON");
                r8 = r9.stringify;
                r6 = r5.delta;
                r0 = null;
                if (!(!(r6 == r0))) {
                  r6 = null;
                }
                r6 = Reflect.apply(r8, r9, [r6]);
                r7.deltaJson = r6;
                r6 = r5.ts;
                if (!(!(typeof r6 === "number"))) {
                  r9 = H.globalValue("Number");
                  r8 = r9.isFinite;
                  r6 = r5.ts;
                  r6 = Reflect.apply(r8, r9, [r6]);
                  if (r6) {
                    r5 = r5.ts;
                    r7.ts = r5;
                  }
                }
                r6 = r3.pendingBodyFrames;
                r5 = r6.push;
                r5 = Reflect.apply(r5, r6, [r7]);
                r5 = r3.bodyFlushTimer;
                if (!(!(r5 === r0))) {
                  r5 = env;
                  r4 = H.globalValue("setTimeout");
                  r1 = r5[6];
                  r0 = void 0;
                  r2 = make25813(r2);
                  r2 = Reflect.apply(r4, r0, [r2, r1]);
                  r3.bodyFlushTimer = r2;
                  return r0;
                }
                r0 = void 0;
                return r0;
              }
              r0 = void 0;
              return r0;
            }
          }
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F15209 · mergeNativeSettledLogs
  function make15209(env) {
    return H.capture(function mergeNativeSettledLogs(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = this;
      const value = env[2];
      const get_default = value.default;
      const value2 = make25814(scope);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F15210 · scheduleSignalReconnect
  function make15210(env) {
    return H.capture(function scheduleSignalReconnect() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r5 = this;
      r4 = H.scope(null);
      r4[0] = r5;
      r6 = r5.signalDesired;
      if (r6) {
        r6 = r5.signalRetryTimer;
        r2 = null;
        if (!(!(r6 === r2))) {
          r6 = r5.signalStream;
          if (!(r6)) {
            r6 = r5.consumers;
            r0 = 0;
            if (!(r6 === r0)) {
              r7 = r5.appState;
              r6 = "active";
              if (!(!(r7 === r6))) {
                r6 = r5.suspended;
                if (!(r6)) {
                  r9 = env;
                  r6 = r5.signalAttempts;
                  r11 = H.numeric(r6);
                  r6 = H.inc(r11);
                  r5.signalAttempts = r6;
                  r6 = globalThis;
                  r8 = H.globalValue("Math");
                  r7 = r8.min;
                  r2 = r9[9];
                  r3 = r9[8];
                  r10 = H.globalValue("Math");
                  r9 = r10.min;
                  r0 = 4;
                  r12 = Reflect.apply(r9, r10, [r11, r0]);
                  r13 = 2;
                  r0 = r13 ** r12;
                  r0 = r3 * r0;
                  r7 = Reflect.apply(r7, r8, [r2, r0]);
                  r9 = H.globalValue("Math");
                  r8 = r9.random;
                  r8 = Reflect.apply(r8, r9, []);
                  r0 = 0.4;
                  r1 = r8 * r0;
                  r0 = 0.8;
                  r0 = r0 + r1;
                  r0 = r7 * r0;
                  r6 = H.globalValue("setTimeout");
                  r2 = void 0;
                  r4 = make25815(r4);
                  r4 = Reflect.apply(r6, r2, [r4, r0]);
                  r5.signalRetryTimer = r4;
                  return r2;
                }
                r2 = void 0;
                return r2;
              }
            }
            r2 = void 0;
            return r2;
          }
        }
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  // F15211 · closeDeviceSignal
  function make15211(env) {
    return H.capture(function closeDeviceSignal() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = this;
      r4 = r3.signalRetryTimer;
      r2 = null;
      if (!(r4 === r2)) {
        r4 = globalThis;
        r5 = H.globalValue("clearTimeout");
        r4 = r3.signalRetryTimer;
        r1 = void 0;
        r4 = Reflect.apply(r5, r1, [r4]);
        r3.signalRetryTimer = r2;
      }
      r4 = r3.signalRefreshTimer;
      if (!(r4 === r2)) {
        r4 = globalThis;
        r5 = H.globalValue("clearTimeout");
        r4 = r3.signalRefreshTimer;
        r1 = void 0;
        r4 = Reflect.apply(r5, r1, [r4]);
        r3.signalRefreshTimer = r2;
      }
      r4 = r3.stopSignalWatchdog;
      r4 = Reflect.apply(r4, r3, []);
      r4 = r3.clearSessionActivity;
      r4 = Reflect.apply(r4, r3, []);
      r4 = r3.signalEpoch;
      r0 = 1;
      r4 = r4 + r0;
      r3.signalEpoch = r4;
      r4 = r3.signalStream;
      r3.signalStream = r2;
      r1 = false;
      r3.signalConnected = r1;
      r3.signalLive = r1;
      r0 = 0;
      r3.signalLastFrameAt = r0;
      r3.signalLastContentAt = r0;
      r3.signalConnectedAt = r0;
      r3.signalAttempts = r0;
      r5 = "";
      r3.signalRevision = r5;
      r3.signalWorkspaceRevision = r5;
      r3.signalVersion = r0;
      r3.signalRefreshPending = r2;
      r3.signalVerifyPending = r1;
      if (!(r4 == r2)) {
        r3 = r4.close;
        r3 = Reflect.apply(r3, r4, []);
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  // F15212 · armPolling
  function make15212(env) {
    return H.capture(function armPolling(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = this;
      r5 = env;
      r2 = H.scope(null);
      r2[0] = r4;
      r3 = arg1;
      r6 = r5[0];
      r5 = r5[1];
      r5 = r5[39];
      r0 = void 0;
      r5 = Reflect.apply(r6, r0, [r5]);
      r5 = r5.canNativeCadence;
      r5 = Reflect.apply(r5, r0, []);
      if (!(r5)) {
        r5 = r4.pollTimer;
        r1 = null;
        if (!(r5 === r1)) {
          r5 = globalThis;
          r6 = H.globalValue("clearTimeout");
          r5 = r4.pollTimer;
          r5 = Reflect.apply(r6, r0, [r5]);
        }
        r5 = globalThis;
        r5 = H.globalValue("setTimeout");
        r2 = make25816(r2);
        r2 = Reflect.apply(r5, r0, [r2, r3]);
        r4.pollTimer = r2;
        return r0;
      }
      r2 = r4.armNativePolling;
      r2 = Reflect.apply(r2, r4, [r3]);
      return r0;
    }, env);
  }

  // F15213 · pollTick
  function make15213(env) {
    return H.capture(function pollTick() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = this;
      r3 = r4.consumers;
      r0 = 0;
      if (!(r3 === r0)) {
        r5 = r4.appState;
        r3 = "active";
        if (!(!(r5 === r3))) {
          r3 = r4.suspended;
          if (!(r3)) {
            r3 = env;
            r5 = r4.refresh;
            r2 = false;
            r1 = true;
            r5 = Reflect.apply(r5, r4, [r1, r2]);
            r5 = r3[0];
            r3 = r3[1];
            r3 = r3[39];
            r1 = void 0;
            r3 = Reflect.apply(r5, r1, [r3]);
            r3 = r3.canNativeCadence;
            r3 = Reflect.apply(r3, r1, []);
            if (!(r3)) {
              r5 = r4.armPolling;
              r3 = r4.pollIntervalMs;
              r3 = Reflect.apply(r3, r4, []);
              r3 = Reflect.apply(r5, r4, [r3]);
              return r1;
            }
            r3 = r4.resyncPollInterval;
            r3 = Reflect.apply(r3, r4, []);
            return r1;
          }
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F15214 · pollJobId
  function make15214(env) {
    return H.capture(function pollJobId() {
      "use strict";
      const get_pollPhaseKey = this.pollPhaseKey;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "poll:", [get_pollPhaseKey]);
    }, env);
  }

  // F15215 · armNativePolling
  function make15215(env) {
    return H.capture(function armNativePolling(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r6 = this;
      r2 = env;
      r1 = H.scope(null);
      r1[1] = r6;
      r3 = r6.cadencePollSubscription;
      r0 = null;
      if (!(!(r3 === r0))) {
        r3 = r6.pollJobId;
        r3 = Reflect.apply(r3, r6, []);
        r1[0] = r3;
        r4 = r2[0];
        r3 = r2[1];
        r3 = r3[39];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r3 = r3.subscribeCadenceTick;
        r1 = make25817(r1);
        r1 = Reflect.apply(r3, r0, [r1]);
        r6.cadencePollSubscription = r1;
      }
      r1 = arg1;
      r3 = r6.pollIntervalMs;
      r4 = Reflect.apply(r3, r6, []);
      r6.cadencePollIntervalMs = r4;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[39];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r2 = r2.setCadenceJobs;
      r3 = {id: null, intervalMs: null, phaseMs: null};
      r5 = r6.pollJobId;
      r5 = Reflect.apply(r5, r6, []);
      r3.id = r5;
      r3.intervalMs = r4;
      r3.phaseMs = r1;
      r1 = [];
      r1[0] = r3;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F15216 · resyncPollInterval
  function make15216(env) {
    return H.capture(function resyncPollInterval() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r5 = this;
      r1 = r5.pollIntervalMs;
      r1 = Reflect.apply(r1, r5, []);
      r2 = r5.cadencePollIntervalMs;
      if (!(r1 === r2)) {
        r2 = env;
        r5.cadencePollIntervalMs = r1;
        r3 = r2[0];
        r2 = r2[1];
        r2 = r2[39];
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
        r2 = r2.setCadenceJobs;
        r3 = {id: null, intervalMs: null, phaseMs: 0};
        r4 = r5.pollJobId;
        r4 = Reflect.apply(r4, r5, []);
        r3.id = r4;
        r3.intervalMs = r1;
        r1 = [];
        r1[0] = r3;
        r1 = Reflect.apply(r2, r0, [r1]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F15217 · stopNativePolling
  function make15217(env) {
    return H.capture(function stopNativePolling() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = this;
      r1 = r3.cadencePollSubscription;
      r0 = null;
      if (!(r1 == r0)) {
        r1 = Reflect.apply(r1, r3, []);
      }
      r1 = env;
      r3.cadencePollSubscription = r0;
      r3.cadencePollIntervalMs = r0;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[39];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r2 = r1.removeCadenceJob;
      r1 = r3.pollJobId;
      r1 = Reflect.apply(r1, r3, []);
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F15218 · pollIntervalMs
  function make15218(env) {
    return H.capture(function pollIntervalMs() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r7 = this;
      r1 = env;
      r4 = r1[0];
      r3 = r1[1];
      r1 = r3[40];
      r0 = void 0;
      r1 = Reflect.apply(r4, r0, [r1]);
      r1 = r1.currentLoadBudget;
      r5 = Reflect.apply(r1, r0, []);
      r1 = r7.hasRunningSession;
      r6 = Reflect.apply(r1, r7, []);
      r1 = r3[40];
      r1 = Reflect.apply(r4, r0, [r1]);
      r1 = r1.noteSessionRunning;
      r1 = Reflect.apply(r1, r0, [r7, r6]);
      r8 = r7.signalConnected;
      if (r8) {
        r8 = r7.signalLive;
      }
      r1 = r3[8];
      r1 = Reflect.apply(r4, r0, [r1]);
      r2 = r1.pollIntervalFor;
      r1 = {signalLive: null, tier: null};
      r1.signalLive = r8;
      r3 = r3[8];
      r3 = Reflect.apply(r4, r0, [r3]);
      r4 = r3.pollTier;
      r3 = {isCurrent: null, anyRunning: null, budget: null};
      r7 = r7.viewingCurrent;
      r3.isCurrent = r7;
      r3.anyRunning = r6;
      r3.budget = r5;
      r3 = Reflect.apply(r4, r0, [r3]);
      r1.tier = r3;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F15219 · hasRunningSession
  function make15219(env) {
    return H.capture(function hasRunningSession() {
      "use strict";
      const get_snapshot = this.snapshot;
      const get_items = get_snapshot.items;
      const get_some = get_items.some;
      const value = make25818(void 0);
      return Reflect.apply(get_some, get_items, [value]);
    }, env);
  }

  // F15220 · hydrate
  function make15220(env) {
    return H.capture(function hydrate() {
      "use strict";
      const scope = H.scope(env);
      scope[0] = this;
      const value = env[2];
      const get_default = value.default;
      const value2 = make25819(scope);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F15221 · cancelRecoveryWatchdog
  function make15221(env) {
    return H.capture(function cancelRecoveryWatchdog() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = this;
      r2 = r1.recoveryWatchdog;
      r0 = null;
      if (!(r2 == r0)) {
        r2 = Reflect.apply(r2, r1, []);
      }
      r1.recoveryWatchdog = r0;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F15222 · update
  function make15222(env) {
    return H.capture(function update(arg1) {
      "use strict";
      const scope = H.scope(null);
      scope[1] = this;
      scope[0] = arg1;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[20];
      const value4 = value(value3);
      const get_measureSync = value4.measureSync;
      const value5 = make25820(scope);
      get_measureSync("store.update", value5);
      return void 0;
    }, env);
  }

  // F15223 · updateInner
  function make15223(env) {
    return H.capture(function updateInner(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = this;
            r3 = r4.statePublishTimer;
            r1 = null;
            if (r3 === r1) { block = 42; continue; }
            r3 = globalThis;
            r5 = H.globalValue("clearTimeout");
            r3 = r4.statePublishTimer;
            r2 = void 0;
            r3 = Reflect.apply(r5, r2, [r3]);
            r4.statePublishTimer = r1;
          case 42:
            r5 = arg1;
            r1 = false;
            r4.statePublishDirty = r1;
            r3 = globalThis;
            r6 = H.globalValue("Object");
            r3 = r6.keys;
            r3 = Reflect.apply(r3, r6, [r5]);
            r3 = r3.length;
            r0 = 0;
            if (!(r3 === r0)) { block = 101; continue; }
            r3 = r4.decorationRevision;
            r0 = 1;
            r3 = r3 + r0;
            r4.decorationRevision = r3;
          case 101:
            r3 = {};
            r7 = r4.snapshot;
            r8 = r3;
            r6 = H.spread(r8, r7);
            r8 = r3;
            r7 = r5;
            r6 = H.spread(r8, r7);
            r5 = r5.items;
            r1 = void 0;
            if (!(r5 === r1)) { block = 146; continue; }
            r5 = r4.optimisticSessionDirty;
            if (!r5) { block = 168; continue; }
          case 146:
            r6 = r4.mergeOptimisticRows;
            r5 = r3.items;
            r5 = Reflect.apply(r6, r4, [r5]);
            r3.items = r5;
          case 168:
            r4.snapshot = r3;
            r3 = r4.notifyListeners;
            r3 = Reflect.apply(r3, r4, []);
            return r1;
        }
      }
    }, env);
  }

  // F25726
  function make25726(env) {
    return H.capture(function fn25726() {
      const get_p = env.p;
      const value = get_p[19];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F25727 · getDecorationRevision
  function make25727(env) {
    return H.capture(function getDecorationRevision() {
      "use strict";
      const value = env[0];
      return value.decorationRevision;
    }, env);
  }

  // F25728 · getSnapshot
  function make25728(env) {
    return H.capture(function getSnapshot() {
      "use strict";
      const value = env[0];
      return value.snapshot;
    }, env);
  }

  // F25729 · signalIsLive
  function make25729(env) {
    return H.capture(function signalIsLive() {
      "use strict";
      var r0, r1;
      r0 = env;
      r1 = r0[0];
      r0 = r1.signalConnected;
      if (r0) {
        r0 = r1.signalLive;
      }
      return r0;
    }, env);
  }

  // F25730 · isSuspended
  function make25730(env) {
    return H.capture(function isSuspended() {
      "use strict";
      const value = env[0];
      return value.suspended;
    }, env);
  }

  // F25731 · subscribeSuspend
  function make25731(env) {
    return H.capture(function subscribeSuspend(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[0];
      const get_suspendListeners = value.suspendListeners;
      const get_add = get_suspendListeners.add;
      Reflect.apply(get_add, get_suspendListeners, [arg1]);
      return make33373(scope);
    }, env);
  }

  // F25732 · emitSuspend
  function make25732(env) {
    return H.capture(function emitSuspend() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = void 0;
              r3 = void 0;
              r1 = env;
              r1 = r1[0];
              r7 = r1.suspendListeners;
              r4 = [];
              r6 = 0;
              r8 = r4;
              r1 = H.append(r8, r7, r6);
              r1 = r4;
              r2 = H.begin(r1);
            case 36:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r4 = step.value; } else { r2 = r4 = void 0; };
              r5 = r2;
              if (r5 === r0) { block = 73; continue; }
              handler = 66;
              r3 = r4;
              handler = 62;
              r4 = r3;
              r4 = Reflect.apply(r4, r0, []);
              block = 64; continue;
            case 62:
              handler = 66;
              r4 = caught;
            case 64:
              handler = 66;
              block = 36; continue;
            case 66:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 73:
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

  // F25733 · suspend
  function make25733(env) {
    return H.capture(function suspend() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r2 = r1[0];
      r1 = r2.suspended;
      if (!(r1)) {
        r0 = true;
        r2.suspended = r0;
        r1 = r2.clearListRetry;
        r1 = Reflect.apply(r1, r2, []);
        r1 = r2.restartPolling;
        r0 = null;
        if (!(r1 == r0)) {
          r1 = Reflect.apply(r1, r2, []);
        }
        r1 = r2.stopNativePolling;
        r1 = Reflect.apply(r1, r2, []);
        r1 = r2.closeDeviceSignal;
        r1 = Reflect.apply(r1, r2, []);
        r1 = r2.armSuspendRetry;
        r1 = Reflect.apply(r1, r2, []);
        r1 = r2.emitSuspend;
        r1 = Reflect.apply(r1, r2, []);
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F25734 · resume
  function make25734(env) {
    return H.capture(function resume() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r3 = r2[0];
      r2 = r3.suspended;
      if (!(r2)) {
        r0 = void 0;
        return r0;
      }
      r2 = r3.clearSuspendRetry;
      r2 = Reflect.apply(r2, r3, []);
      r1 = false;
      r3.suspended = r1;
      r2 = r3.restartPolling;
      r0 = null;
      if (!(r2 == r0)) {
        r2 = Reflect.apply(r2, r3, []);
      }
      r2 = r3.signalDesired;
      if (r2) {
        r2 = r3.openDeviceSignal;
        r2 = Reflect.apply(r2, r3, []);
      }
      r4 = r3.appState;
      r2 = "active";
      if (!(!(r4 === r2))) {
        r2 = r3.refresh;
        r9 = r3;
        r8 = true;
        r7 = true;
        r6 = false;
        r5 = false;
        r2 = Reflect.apply(r2, r9, [r8, r7, r6, r5]);
      }
      r2 = r3.emitSuspend;
      r2 = Reflect.apply(r2, r3, []);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F25735 · subscribe
  function make25735(env) {
    return H.capture(function subscribe(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[0];
      const get_listeners = value.listeners;
      const get_add = get_listeners.add;
      Reflect.apply(get_add, get_listeners, [arg1]);
      return make33374(scope);
    }, env);
  }

  // F25736 · subscribeRemovedSessions
  function make25736(env) {
    return H.capture(function subscribeRemovedSessions(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[0];
      const get_removedSessionListeners = value.removedSessionListeners;
      const get_add = get_removedSessionListeners.add;
      Reflect.apply(get_add, get_removedSessionListeners, [arg1]);
      return make33375(scope);
    }, env);
  }

  // F25737 · setError
  function make25737(env) {
    return H.capture(function setError(arg1) {
      "use strict";
      const value = env[0];
      const get_update = value.update;
      const value2 = {error: null};
      value2.error = arg1;
      Reflect.apply(get_update, value, [value2]);
      return void 0;
    }, env);
  }

  // F25738 · getClockSkew
  function make25738(env) {
    return H.capture(function getClockSkew() {
      "use strict";
      var r0, r1;
      r1 = env;
      r1 = r1[0];
      r1 = r1.api;
      r1 = r1.session;
      r1 = r1.clockSkewMs;
      if (!(r1)) {
        r1 = 0;
      }
      return r1;
    }, env);
  }

  // F25739 · decorateSession
  function make25739(env) {
    return H.capture(function decorateSession(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r12 = arg1;
            r2 = env;
            r5 = r2[0];
            r4 = r5.optimisticErrors;
            r3 = r4.get;
            r6 = r5.readKey;
            r2 = r12.sessionId;
            r2 = Reflect.apply(r6, r5, [r2]);
            r11 = Reflect.apply(r3, r4, [r2]);
            r8 = r5.decorateLocal;
            r6 = env.p;
            r3 = r6[0];
            r2 = r6[1];
            r2 = r2[13];
            r1 = void 0;
            r2 = Reflect.apply(r3, r1, [r2]);
            r4 = r2.sessionReadAt;
            r2 = r5.api;
            r3 = r2.session;
            r2 = r12.sessionId;
            r7 = Reflect.apply(r4, r1, [r3, r2]);
            r2 = r5.api;
            r2 = r2.session;
            r4 = r2.clockSkewMs;
            if (r11) { block = 184; continue; }
            r9 = r4;
            if (r4) { block = 124; continue; }
            r9 = 0;
          case 124:
            r10 = r5.provisionalTitles;
            r3 = r10.get;
            r2 = r12.sessionId;
            r16 = Reflect.apply(r3, r10, [r2]);
            r13 = r5.contentSessions;
            r10 = r13.has;
            r2 = r12.sessionId;
            r15 = Reflect.apply(r10, r13, [r2]);
            r20 = r5;
            r19 = r12;
            r18 = r7;
            r17 = r9;
            r2 = Reflect.apply(r8, r20, [r19, r18, r17, r16, r15]);
            return r2;
          case 184:
            if (r4) { block = 189; continue; }
            r4 = 0;
          case 189:
            r9 = r5.provisionalTitles;
            r3 = r9.get;
            r2 = r12.sessionId;
            r16 = Reflect.apply(r3, r9, [r2]);
            r10 = r5.contentSessions;
            r9 = r10.has;
            r2 = r12.sessionId;
            r15 = Reflect.apply(r9, r10, [r2]);
            r20 = r5;
            r19 = r12;
            r18 = r7;
            r17 = r4;
            r10 = Reflect.apply(r8, r20, [r19, r18, r17, r16, r15]);
            r4 = r5.decorateErrorCache;
            r3 = r4.get;
            r2 = r12.sessionId;
            r2 = Reflect.apply(r3, r4, [r2]);
            if (!r2) { block = 303; continue; }
            r3 = r2.source;
            if (!(r3 === r12)) { block = 303; continue; }
            r3 = r2.claim;
            if (!(r3 === r11)) { block = 303; continue; }
            r3 = r2.decorated;
            if (r3 === r10) { block = 843; continue; }
          case 303:
            r3 = r5.api;
            r3 = r3.session;
            r13 = r3.clockSkewMs;
            if (r13) { block = 324; continue; }
            r13 = 0;
          case 324:
            r3 = r11.error;
            r7 = r11;
            if (!r3) { block = 479; continue; }
            r3 = {};
            r19 = r3;
            r18 = r11;
            r4 = H.spread(r19, r18);
            r4 = {};
            r18 = r11.error;
            r19 = r4;
            r8 = H.spread(r19, r18);
            r8 = r11.error;
            r8 = r8.at;
            if (!(typeof r8 === "number")) { block = 413; continue; }
            r8 = globalThis;
            r14 = H.globalValue("Number");
            r9 = r14.isFinite;
            r8 = r11.error;
            r8 = r8.at;
            r8 = Reflect.apply(r9, r14, [r8]);
            if (r8) { block = 425; continue; }
          case 413:
            r8 = r11.error;
            r8 = r8.at;
            block = 464; continue;
          case 425:
            r14 = r6[0];
            r9 = r6[1];
            r9 = r9[3];
            r9 = Reflect.apply(r14, r1, [r9]);
            r14 = r9.hostToLocal;
            r9 = r11.error;
            r9 = r9.at;
            r8 = Reflect.apply(r14, r1, [r9, r13]);
          case 464:
            H.own(r4, "at", r8);
            H.own(r3, "error", r4);
            r7 = r3;
          case 479:
            r4 = r6[0];
            r3 = r6[1];
            r3 = r3[3];
            r3 = Reflect.apply(r4, r1, [r3]);
            r4 = r3.paintedTurnError;
            r3 = {listed: null, listedAt: null, claim: null, now: null};
            r8 = r10.lastTurnError;
            r3.listed = r8;
            r9 = r6[0];
            r8 = r6[1];
            r8 = r8[3];
            r8 = Reflect.apply(r9, r1, [r8]);
            r9 = r8.hostToLocal;
            r8 = r5.snapshot;
            r8 = r8.sessionsSourceAt;
            r8 = Reflect.apply(r9, r1, [r8, r13]);
            r3.listedAt = r8;
            r3.claim = r7;
            r7 = globalThis;
            r8 = H.globalValue("Date");
            r7 = r8.now;
            r7 = Reflect.apply(r7, r8, []);
            r3.now = r7;
            r3 = Reflect.apply(r4, r1, [r3]);
            r7 = r3.lastTurnError;
            r4 = r10.lastTurnError;
            if (r4) { block = 618; continue; }
            r3 = r10;
            if (!r7) { block = 721; continue; }
          case 618:
            if (!r4) { block = 683; continue; }
            if (!r7) { block = 683; continue; }
            r9 = r4.turn;
            r8 = r7.turn;
            if (!(r9 === r8)) { block = 683; continue; }
            r9 = r4.at;
            r8 = r7.at;
            if (!(r9 === r8)) { block = 683; continue; }
            r9 = r4.code;
            r8 = r7.code;
            if (!(r9 === r8)) { block = 683; continue; }
            r8 = r4.message;
            r4 = r7.message;
            r3 = r10;
            if (r8 === r4) { block = 721; continue; }
          case 683:
            r4 = {};
            r19 = r4;
            r18 = r10;
            r8 = H.spread(r19, r18);
            if (r7) { block = 712; continue; }
            r8 = "lastTurnError";
            r1 = delete r4[r8];
            r3 = r4;
            block = 721; continue;
          case 712:
            r4.lastTurnError = r7;
            r3 = r4;
          case 721:
            r9 = r5.decorateErrorCache;
            r8 = r9.set;
            r7 = r12.sessionId;
            r4 = {source: null, claim: null, decorated: null, result: null};
            r4.source = r12;
            r4.claim = r11;
            r4.decorated = r10;
            r4.result = r3;
            r4 = Reflect.apply(r8, r9, [r7, r4]);
            r4 = r5.decorateErrorCache;
            r4 = r4.size;
            r1 = r6[13];
            if (!(r4 > r1)) { block = 841; continue; }
            r6 = r5.decorateErrorCache;
            r4 = r6.keys;
            r6 = Reflect.apply(r4, r6, []);
            r4 = r6.next;
            r4 = Reflect.apply(r4, r6, []);
            r6 = r4.done;
            if (r6) { block = 841; continue; }
            r6 = r5.decorateErrorCache;
            r5 = r6.delete;
            r4 = r4.value;
            r4 = Reflect.apply(r5, r6, [r4]);
          case 841:
            return r3;
          case 843:
            r2 = r2.result;
            return r2;
        }
      }
    }, env);
  }

  // F25740 · markSessionContent
  function make25740(env) {
    return H.capture(function markSessionContent(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r7 = arg1;
      if (!(r7)) {
        r2 = void 0;
        return r2;
      }
      r3 = env;
      r4 = r3[0];
      r5 = r4.contentSessions;
      r3 = r5.has;
      r3 = Reflect.apply(r3, r5, [r7]);
      r0 = false;
      if (!(r3)) {
        r5 = r4.contentSessions;
        r3 = r5.add;
        r3 = Reflect.apply(r3, r5, [r7]);
        r0 = true;
      }
      r5 = arg2;
      r3 = env.p;
      r6 = r3[0];
      r3 = r3[1];
      r3 = r3[14];
      r2 = void 0;
      r3 = Reflect.apply(r6, r2, [r3]);
      r3 = r3.provisionalTitleFrom;
      r6 = Reflect.apply(r3, r2, [r5]);
      r1 = r0;
      if (r6) {
        r5 = r4.provisionalTitles;
        r3 = r5.has;
        r3 = Reflect.apply(r3, r5, [r7]);
        r1 = r0;
        if (!(r3)) {
          r5 = r4.provisionalTitles;
          r3 = r5.set;
          r3 = Reflect.apply(r3, r5, [r7, r6]);
          r1 = true;
        }
      }
      if (r1) {
        r3 = r4.notifyContentChangeSoon;
        r3 = Reflect.apply(r3, r4, []);
      }
      return r2;
    }, env);
  }

  // F25741 · recordFork
  function make25741(env) {
    return H.capture(function recordFork(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arg1;
            if (!r6) { block = 12; continue; }
            r5 = arg2;
            if (r5) { block = 16; continue; }
          case 12:
            r0 = void 0;
            return r0;
          case 16:
            r1 = env;
            r8 = arg3;
            r2 = env.p;
            r7 = r2[0];
            r3 = r2[1];
            r2 = r3[15];
            r0 = void 0;
            r2 = Reflect.apply(r7, r0, [r2]);
            r2 = r2.recordSessionFork;
            r3 = r3[6];
            r3 = Reflect.apply(r7, r0, [r3]);
            r7 = r3.sessionDeviceId;
            r3 = r1[0];
            r1 = r3.api;
            r1 = r1.session;
            r11 = Reflect.apply(r7, r0, [r1]);
            r12 = void 0;
            r10 = r6;
            r9 = r5;
            r1 = Reflect.apply(r2, r12, [r11, r10, r9, r8]);
            r2 = r3.update;
            r1 = {};
            r1 = Reflect.apply(r2, r3, [r1]);
            return r0;
        }
      }
    }, env);
  }

  // F25742 · lineageTable
  function make25742(env) {
    return H.capture(function lineageTable() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[15];
      const value4 = value(value3);
      const get_getSessionLineage = value4.getSessionLineage;
      return get_getSessionLineage();
    }, env);
  }

  // F25743 · notifyContentChangeSoon
  function make25743(env) {
    return H.capture(function notifyContentChangeSoon() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r3 = r2[0];
      r4 = r3.contentNotifyScheduled;
      if (!(r4)) {
        r1 = true;
        r3.contentNotifyScheduled = r1;
        r3 = globalThis;
        r4 = r3.requestAnimationFrame;
        if (!(typeof r4 === "function")) {
          r5 = H.globalValue("setTimeout");
          r0 = 0;
          r1 = void 0;
          r4 = make33377(r2);
          r4 = Reflect.apply(r5, r1, [r4, r0]);
          return r1;
        }
        r3 = H.globalValue("requestAnimationFrame");
        r1 = void 0;
        r2 = make33376(r2);
        r2 = Reflect.apply(r3, r1, [r2]);
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F25744 · markSessionReadOptimistic
  function make25744(env) {
    return H.capture(function markSessionReadOptimistic(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = env;
      r4 = env.p;
      r5 = r4[0];
      r4 = r4[1];
      r4 = r4[13];
      r1 = void 0;
      r4 = Reflect.apply(r5, r1, [r4]);
      r7 = r4.markSessionReadLocally;
      r4 = r3[0];
      r5 = r4.api;
      r6 = r5.session;
      r5 = arg1;
      r5 = Reflect.apply(r7, r1, [r6, r5]);
      r5 = r4.readNotifyScheduled;
      if (!(r5)) {
        r2 = true;
        r4.readNotifyScheduled = r2;
        r4 = globalThis;
        r4 = H.globalValue("setTimeout");
        r0 = 0;
        r3 = make33378(r3);
        r3 = Reflect.apply(r4, r1, [r3, r0]);
        return r1;
      }
      return r1;
    }, env);
  }

  // F25745 · setOpenSession
  function make25745(env) {
    return H.capture(function setOpenSession(arg1) {
      "use strict";
      var r0, r1, r2;
      r2 = arg1;
      r0 = void 0;
      if (!(r2)) {
        return r0;
      }
      r1 = env;
      r1 = r1[0];
      r1.openSessionId = r2;
      return r0;
    }, env);
  }

  // F25746 · clearOpenSession
  function make25746(env) {
    return H.capture(function clearOpenSession(arg1) {
      "use strict";
      var r0, r1, r2, r3;
      r1 = env;
      r1 = r1[0];
      r3 = r1.openSessionId;
      r2 = arg1;
      if (!(!(r3 === r2))) {
        r0 = null;
        r1.openSessionId = r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F25747 · addOptimisticSession
  function make25747(env) {
    return H.capture(function addOptimisticSession(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r8 = arg1;
      r2 = r8.chatKey;
      if (!(r2)) {
        r1 = void 0;
        return r1;
      }
      r2 = env;
      r3 = globalThis;
      r4 = H.globalValue("Date");
      r3 = r4.now;
      r7 = Reflect.apply(r3, r4, []);
      r4 = r2[0];
      r6 = r4.optimisticSessions;
      r5 = r6.set;
      r3 = r8.chatKey;
      r2 = {sessionId: null, title: null, cwd: null, deviceId: null, createdAt: null, expiresAt: 0, sawCleanList: false};
      r9 = r8.chatKey;
      r2.sessionId = r9;
      r9 = r8.title;
      r2.title = r9;
      r2.workspaceId = r8.workspaceId;
      r9 = r8.cwd;
      r1 = null;
      if (!(!(r9 == r1))) {
        r9 = null;
      }
      r2.cwd = r9;
      r8 = r8.deviceId;
      if (!(r8)) {
        r9 = env.p;
        r10 = r9[0];
        r9 = r9[1];
        r9 = r9[6];
        r1 = void 0;
        r9 = Reflect.apply(r10, r1, [r9]);
        r10 = r9.sessionDeviceId;
        r9 = r4.api;
        r9 = r9.session;
        r8 = Reflect.apply(r10, r1, [r9]);
      }
      r2.deviceId = r8;
      r2.createdAt = r7;
      r2 = Reflect.apply(r5, r6, [r3, r2]);
      r1 = true;
      r4.optimisticSessionDirty = r1;
      r0 = 0;
      r4.optimisticFreshAt = r0;
      r2 = r4.armOptimisticSessionExpiry;
      r2 = Reflect.apply(r2, r4, []);
      r3 = r4.update;
      r2 = {};
      r2 = Reflect.apply(r3, r4, [r2]);
      r1 = void 0;
      return r1;
    }, env);
  }

  // F25748 · adoptOptimisticSession
  function make25748(env) {
    return H.capture(function adoptOptimisticSession(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = arg1;
            r3 = env;
            r4 = r3[0];
            r5 = r4.optimisticSessions;
            r3 = r5.get;
            r3 = Reflect.apply(r3, r5, [r7]);
            if (!r3) { block = 35; continue; }
            r9 = arg2;
            if (r9) { block = 39; continue; }
          case 35:
            r1 = void 0;
            return r1;
          case 39:
            r6 = r4.readKey;
            r5 = r3.sessionId;
            r8 = Reflect.apply(r6, r4, [r5]);
            r3.sessionId = r9;
            r5 = env.p;
            r6 = r5[0];
            r5 = r5[1];
            r5 = r5[16];
            r1 = void 0;
            r5 = Reflect.apply(r6, r1, [r5]);
            r6 = r5.flushDeferredSessionActions;
            r5 = r3.deviceId;
            r5 = Reflect.apply(r6, r1, [r7, r9, r5]);
            r7 = r4.migrateOverlayKey;
            r6 = r4.optimisticRunning;
            r5 = r4.readKey;
            r11 = Reflect.apply(r5, r4, [r9]);
            r14 = r4;
            r13 = r6;
            r12 = r8;
            r10 = r9;
            r5 = Reflect.apply(r7, r14, [r13, r12, r11, r10]);
            r2 = false;
            r3.sawCleanList = r2;
            r0 = 0;
            r3.expiresAt = r0;
            r2 = true;
            r4.optimisticSessionDirty = r2;
            r5 = r4.update;
            r3 = {};
            r3 = Reflect.apply(r5, r4, [r3]);
            r3 = r4.armOptimisticSessionExpiry;
            r3 = Reflect.apply(r3, r4, []);
            return r1;
        }
      }
    }, env);
  }

  // F25749 · removeOptimisticSession
  function make25749(env) {
    return H.capture(function removeOptimisticSession(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arg1;
      r2 = env;
      r4 = r2[0];
      r5 = r4.optimisticSessions;
      r2 = r5.delete;
      r2 = Reflect.apply(r2, r5, [r3]);
      r0 = void 0;
      if (!(r2)) {
        return r0;
      }
      r2 = env.p;
      r5 = r2[0];
      r2 = r2[1];
      r2 = r2[16];
      r2 = Reflect.apply(r5, r0, [r2]);
      r2 = r2.dropDeferredSessionActions;
      r2 = Reflect.apply(r2, r0, [r3]);
      r1 = true;
      r4.optimisticSessionDirty = r1;
      r2 = r4.armOptimisticSessionExpiry;
      r2 = Reflect.apply(r2, r4, []);
      r3 = r4.update;
      r2 = {};
      r2 = Reflect.apply(r3, r4, [r2]);
      return r0;
    }, env);
  }

  // F25750 · noteSessionTurnStarted
  function make25750(env) {
    return H.capture(function noteSessionTurnStarted(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r4 = arg1;
              r0 = r1[0];
              r2 = r0.optimisticSessions;
              r0 = r2.values;
              r0 = Reflect.apply(r0, r2, []);
              r3 = r0;
              r2 = H.begin(r3);
              r0 = void 0;
            case 33:
              handler = -1;
              r5 = r3;
              step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
              r6 = r2;
              if (r6 === r0) { block = 87; continue; }
              handler = 80;
              r5 = r5.sessionId;
              if (r5 === r4) { block = 58; continue; }
              block = 33; continue;
            case 58:
              handler = 80;
              r3 = r1[0];
              r1 = r3.refreshAfterWrite;
              r1 = Reflect.apply(r1, r3, []);
              handler = -1;
              r1 = r2;
              H.close(r1, false);
              return r0;
            case 80:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 87:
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

  // F25751 · setSessionRunningOptimistic
  function make25751(env) {
    return H.capture(function setSessionRunningOptimistic(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r2 = H.scope(null);
      r10 = arg1;
      r2[0] = r10;
      r5 = arg2;
      r2[1] = r5;
      r3 = env;
      r4 = r3[0];
      r3 = r4.readKey;
      r8 = Reflect.apply(r3, r4, [r10]);
      r3 = globalThis;
      r6 = H.globalValue("Date");
      r3 = r6.now;
      r9 = Reflect.apply(r3, r6, []);
      r7 = r4.optimisticRunning;
      r6 = r7.set;
      r3 = {sessionId: null, running: null, at: null, expiresAt: null};
      r3.sessionId = r10;
      r3.running = r5;
      r3.at = r9;
      r0 = 30000;
      r9 = r9 + r0;
      r3.expiresAt = r9;
      r3 = Reflect.apply(r6, r7, [r8, r3]);
      r3 = r4.armOptimisticExpiry;
      r3 = Reflect.apply(r3, r4, []);
      r3 = r4.snapshot;
      r7 = r3.items;
      r6 = r7.find;
      r3 = make33379(r2);
      r3 = Reflect.apply(r6, r7, [r3]);
      if (r3) {
        r3 = r3.running;
        if (!(r3 === r5)) {
          r3 = r4.snapshot;
          r5 = r3.items;
          r3 = r5.map;
          r2 = make33380(r2);
          r5 = Reflect.apply(r3, r5, [r2]);
          r3 = r4.update;
          r2 = {items: null};
          r2.items = r5;
          r2 = Reflect.apply(r3, r4, [r2]);
          r1 = void 0;
          return r1;
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F25752 · clearSessionPendingOptimistic
  function make25752(env) {
    return H.capture(function clearSessionPendingOptimistic(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r1 = H.scope(null);
      r9 = arg1;
      r1[0] = r9;
      if (!(r9)) {
        r0 = void 0;
        return r0;
      }
      r2 = env;
      r3 = r2[0];
      r2 = r3.readKey;
      r7 = Reflect.apply(r2, r3, [r9]);
      r2 = globalThis;
      r4 = H.globalValue("Date");
      r2 = r4.now;
      r8 = Reflect.apply(r2, r4, []);
      r2 = r3.snapshot;
      r5 = r2.items;
      r4 = r5.find;
      r2 = make33381(r1);
      r2 = Reflect.apply(r4, r5, [r2]);
      r6 = r3.optimisticPending;
      r5 = r6.set;
      r4 = {sessionId: null, at: null, expiresAt: null};
      r4.sessionId = r9;
      r4.at = r8;
      r9 = env.p;
      r0 = r9[12];
      r8 = r8 + r0;
      r4.expiresAt = r8;
      r4 = Reflect.apply(r5, r6, [r7, r4]);
      r4 = r3.armOptimisticExpiry;
      r4 = Reflect.apply(r4, r3, []);
      if (r2) {
        r2 = r2.pendingInteraction;
        r0 = void 0;
        if (!(r2 === r0)) {
          r2 = r3.snapshot;
          r4 = r2.items;
          r2 = r4.map;
          r1 = make33382(r1);
          r4 = Reflect.apply(r2, r4, [r1]);
          r2 = r3.update;
          r1 = {items: null};
          r1.items = r4;
          r1 = Reflect.apply(r2, r3, [r1]);
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F25753 · markSessionPendingOptimistic
  function make25753(env) {
    return H.capture(function markSessionPendingOptimistic(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r1 = H.scope(null);
      r10 = arg1;
      r1[0] = r10;
      r4 = arg2;
      r1[1] = r4;
      if (!(r10)) {
        r0 = void 0;
        return r0;
      }
      r2 = env;
      r3 = r2[0];
      r2 = r3.readKey;
      r8 = Reflect.apply(r2, r3, [r10]);
      r2 = globalThis;
      r5 = H.globalValue("Date");
      r2 = r5.now;
      r9 = Reflect.apply(r2, r5, []);
      r2 = r3.snapshot;
      r6 = r2.items;
      r5 = r6.find;
      r2 = make33383(r1);
      r2 = Reflect.apply(r5, r6, [r2]);
      r7 = r3.optimisticPending;
      r6 = r7.set;
      r5 = {sessionId: null, pendingInteraction: null, at: null, expiresAt: null};
      r5.sessionId = r10;
      r5.pendingInteraction = r4;
      r5.at = r9;
      r10 = env.p;
      r0 = r10[12];
      r9 = r9 + r0;
      r5.expiresAt = r9;
      r5 = Reflect.apply(r6, r7, [r8, r5]);
      r5 = r3.armOptimisticExpiry;
      r5 = Reflect.apply(r5, r3, []);
      if (r2) {
        r2 = r2.pendingInteraction;
        if (!(r2 === r4)) {
          r2 = r3.snapshot;
          r4 = r2.items;
          r2 = r4.map;
          r1 = make33384(r1);
          r4 = Reflect.apply(r2, r4, [r1]);
          r2 = r3.update;
          r1 = {items: null};
          r1.items = r4;
          r1 = Reflect.apply(r2, r3, [r1]);
          r0 = void 0;
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F25754 · markSessionErrorOptimistic
  function make25754(env) {
    return H.capture(function markSessionErrorOptimistic(arg1, arg2, arg3, arg4) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = H.scope(null);
            r13 = arg1;
            r4[0] = r13;
            if (r13) { block = 20; continue; }
            r2 = void 0;
            return r2;
          case 20:
            r5 = env;
            r6 = r5[0];
            r5 = r6.readKey;
            r10 = Reflect.apply(r5, r6, [r13]);
            r9 = globalThis;
            r7 = H.globalValue("Date");
            r5 = r7.now;
            r11 = Reflect.apply(r5, r7, []);
            r5 = r6.snapshot;
            r8 = r5.items;
            r7 = r8.find;
            r5 = make33385(r4);
            r5 = Reflect.apply(r7, r8, [r5]);
            r8 = r6.serverLastTurnError;
            r7 = r8.get;
            r14 = Reflect.apply(r7, r8, [r10]);
            r1 = null;
            r3 = r5 == r1;
            r2 = void 0;
            r7 = void 0;
            if (r3) { block = 131; continue; }
            r8 = r5.lastTurn;
            r3 = r8 == r1;
            r7 = void 0;
            if (r3) { block = 131; continue; }
            r7 = r8.endedAt;
          case 131:
            r8 = r6.api;
            r8 = r8.session;
            r8 = r8.clockSkewMs;
            if (r8) { block = 152; continue; }
            r8 = 0;
          case 152:
            if (!(typeof r7 === "number")) { block = 185; continue; }
            r15 = H.globalValue("Number");
            r12 = r15.isFinite;
            r12 = Reflect.apply(r12, r15, [r7]);
            if (!r12) { block = 185; continue; }
            r0 = 0;
            if (r7 > r0) { block = 189; continue; }
          case 185:
            r7 = r11 - r8;
          case 189:
            r8 = arg2;
            if (!(typeof r8 === "number")) { block = 219; continue; }
            r12 = H.globalValue("Number");
            r9 = r12.isFinite;
            r9 = Reflect.apply(r9, r12, [r8]);
            if (r9) { block = 242; continue; }
          case 219:
            r3 = r14 == r1;
            r9 = void 0;
            if (r3) { block = 233; continue; }
            r9 = r14.turn;
          case 233:
            if (!(r9 == r1)) { block = 239; continue; }
            r9 = 0;
          case 239:
            r8 = r9;
          case 242:
            r9 = arg3;
            r12 = {turn: null, code: null, message: null, at: null};
            r12.turn = r8;
            if (!(r9 == r1)) { block = 280; continue; }
            r3 = r14 == r1;
            r8 = void 0;
            if (r3) { block = 277; continue; }
            r8 = r14.code;
          case 277:
            r9 = r8;
          case 280:
            if (!(r9 == r1)) { block = 286; continue; }
            r9 = null;
          case 286:
            r8 = arg4;
            r12.code = r9;
            if (!(r8 == r1)) { block = 314; continue; }
            r3 = r14 == r1;
            r9 = void 0;
            if (r3) { block = 311; continue; }
            r9 = r14.message;
          case 311:
            r8 = r9;
          case 314:
            if (!(r8 == r1)) { block = 320; continue; }
            r8 = null;
          case 320:
            r12.message = r8;
            r12.at = r7;
            r4[1] = r12;
            r9 = r6.optimisticErrors;
            r8 = r9.set;
            r7 = {sessionId: null, error: null, at: null, expiresAt: null};
            r7.sessionId = r13;
            r7.error = r12;
            r7.at = r11;
            r12 = env.p;
            r1 = r12[12];
            r11 = r11 + r1;
            r7.expiresAt = r11;
            r7 = Reflect.apply(r8, r9, [r10, r7]);
            r7 = r6.armOptimisticExpiry;
            r7 = Reflect.apply(r7, r6, []);
            if (r5) { block = 401; continue; }
            return r2;
          case 401:
            r5 = r6.snapshot;
            r7 = r5.items;
            r5 = r7.map;
            r4 = make33386(r4);
            r7 = Reflect.apply(r5, r7, [r4]);
            r5 = r6.update;
            r4 = {items: null};
            r4.items = r7;
            r4 = Reflect.apply(r5, r6, [r4]);
            return r2;
        }
      }
    }, env);
  }

  // F25755 · clearSessionErrorOptimistic
  function make25755(env) {
    return H.capture(function clearSessionErrorOptimistic(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = H.scope(null);
            r9 = arg1;
            r1[0] = r9;
            if (r9) { block = 20; continue; }
            r0 = void 0;
            return r0;
          case 20:
            r2 = env;
            r3 = r2[0];
            r2 = r3.readKey;
            r7 = Reflect.apply(r2, r3, [r9]);
            r2 = globalThis;
            r4 = H.globalValue("Date");
            r2 = r4.now;
            r8 = Reflect.apply(r2, r4, []);
            r2 = r3.snapshot;
            r5 = r2.items;
            r4 = r5.find;
            r2 = make33387(r1);
            r2 = Reflect.apply(r4, r5, [r2]);
            r6 = r3.optimisticErrors;
            r5 = r6.set;
            r4 = {sessionId: null, at: null, expiresAt: null};
            r4.sessionId = r9;
            r4.at = r8;
            r9 = env.p;
            r0 = r9[12];
            r8 = r8 + r0;
            r4.expiresAt = r8;
            r4 = Reflect.apply(r5, r6, [r7, r4]);
            r4 = r3.armOptimisticExpiry;
            r4 = Reflect.apply(r4, r3, []);
            if (!r2) { block = 153; continue; }
            r2 = r2.lastTurnError;
            if (r2) { block = 157; continue; }
          case 153:
            r0 = void 0;
            return r0;
          case 157:
            r2 = r3.snapshot;
            r4 = r2.items;
            r2 = r4.map;
            r1 = make33388(r1);
            r4 = Reflect.apply(r2, r4, [r1]);
            r2 = r3.update;
            r1 = {items: null};
            r1.items = r4;
            r1 = Reflect.apply(r2, r3, [r1]);
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F25756 · runningClaim
  function make25756(env) {
    return H.capture(function runningClaim(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = env;
      r3 = r3[0];
      r5 = r3.readKey;
      r4 = arg1;
      r7 = Reflect.apply(r5, r3, [r4]);
      r5 = r3.optimisticRunning;
      r4 = r5.get;
      r6 = Reflect.apply(r4, r5, [r7]);
      r1 = void 0;
      r5 = null;
      if (!(r6 === r1)) {
        r8 = r6.expiresAt;
        r4 = globalThis;
        r9 = H.globalValue("Date");
        r4 = r9.now;
        r4 = Reflect.apply(r4, r9, []);
        r2 = r8 > r4;
        r5 = null;
        if (r2) {
          r4 = {running: null, at: null};
          r8 = r6.running;
          r4.running = r8;
          r6 = r6.at;
          r4.at = r6;
          r5 = r4;
        }
      }
      r4 = env.p;
      r6 = r4[0];
      r4 = r4[1];
      r4 = r4[17];
      r4 = Reflect.apply(r6, r1, [r4]);
      r4 = r4.pickRunningClaim;
      r6 = r3.serverRunning;
      r3 = r6.get;
      r3 = Reflect.apply(r3, r6, [r7]);
      r3 = Reflect.apply(r4, r1, [r3, r5]);
      return r3;
    }, env);
  }

  // F25757 · markSessionsReadOptimistic
  function make25757(env) {
    return H.capture(function markSessionsReadOptimistic(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env.p;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[13];
      r1 = void 0;
      r2 = Reflect.apply(r3, r1, [r2]);
      r5 = r2.markSessionsReadLocally;
      r2 = env;
      r4 = r2[0];
      r2 = r4.api;
      r3 = r2.session;
      r2 = arg1;
      r2 = Reflect.apply(r5, r1, [r3, r2]);
      r2 = r2.length;
      r0 = 0;
      if (!(r2 === r0)) {
        r3 = r4.update;
        r2 = {};
        r2 = Reflect.apply(r3, r4, [r2]);
        return r1;
      }
      return r1;
    }, env);
  }

  // F25758 · ackSessionsRead
  function make25758(env) {
    return H.capture(function ackSessionsRead(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = H.scope(null);
      r3 = arg1;
      r2[0] = r3;
      r4 = env;
      r4 = r4[0];
      r2[1] = r4;
      r3 = r3.length;
      r0 = 0;
      if (!(r3 === r0)) {
        r3 = env.p;
        r3 = r3[2];
        r3 = r3.default;
        r1 = void 0;
        r2 = make33389(r2);
        r2 = Reflect.apply(r3, r1, [r2]);
        r2 = Reflect.apply(r2, r1, []);
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F25759 · refreshFromUser
  function make25759(env) {
    return H.capture(function refreshFromUser() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r1 = r1[0];
            r2 = r1.syncForced;
            if (!r2) { block = 44; continue; }
            r2 = r1.syncInFlight;
            if (!r2) { block = 44; continue; }
            r3 = r1.listRefresh;
            r2 = r3.canJoin;
            r2 = Reflect.apply(r2, r3, []);
            if (r2) { block = 61; continue; }
          case 44:
            r2 = r1.refresh;
            r0 = true;
            r2 = Reflect.apply(r2, r1, [r0, r0, r0]);
            return r2;
          case 61:
            r1 = r1.syncInFlight;
            return r1;
        }
      }
    }, env);
  }

  // F25760 · refreshAfterWrite
  function make25760(env) {
    return H.capture(function refreshAfterWrite() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r0 = r1[0];
      r2 = r0.writeRefreshPending;
      if (!(r2)) {
        r2 = globalThis;
        r3 = H.globalValue("Promise");
        r2 = void 0;
        r4 = make33390(r1);
        r5 = r2;
        r1 = Reflect.construct(r3, [r4]);
        r1 = H.isObject(r1) ? r1 : r2;
        r0.writeRefreshPending = r1;
        return r1;
      }
      r0 = r0.writeRefreshPending;
      return r0;
    }, env);
  }

  // F25761 · flushWriteRefresh
  function make25761(env) {
    return H.capture(function flushWriteRefresh() {
      "use strict";
      const scope = H.scope(null);
      const value = env[0];
      value.writeRefreshTimer = null;
      const get_writeRefreshWaiters = value.writeRefreshWaiters;
      scope[0] = get_writeRefreshWaiters;
      const value2 = [];
      value.writeRefreshWaiters = value2;
      value.writeRefreshPending = null;
      const get_refresh = value.refresh;
      const value3 = Reflect.apply(get_refresh, value, [true, true, false]);
      const get_finally = value3.finally;
      const value4 = make33391(scope);
      Reflect.apply(get_finally, value3, [value4]);
      return void 0;
    }, env);
  }

  // F25762 · refreshFromSignal
  function make25762(env) {
    return H.capture(function refreshFromSignal() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = H.scope(env);
            r3 = env;
            r4 = r3[0];
            r5[0] = r4;
            r3 = r4.optimisticSessions;
            r3 = r3.size;
            r0 = 0;
            if (!(r3 > r0)) { block = 73; continue; }
            r3 = env.p;
            r6 = r3[0];
            r3 = r3[1];
            r3 = r3[22];
            r1 = void 0;
            r3 = Reflect.apply(r6, r1, [r3]);
            r6 = r3.optimisticFreshDue;
            r3 = r4.optimisticFreshAt;
            r3 = Reflect.apply(r6, r1, [r3]);
            if (r3) { block = 166; continue; }
          case 73:
            r3 = r4.signalRefreshPending;
            if (r3) { block = 158; continue; }
            r3 = r4.signalEpoch;
            r5[1] = r3;
            r3 = r4.signalVersion;
            r5[2] = r3;
            r3 = env.p;
            r3 = r3[2];
            r6 = r3.default;
            r1 = void 0;
            r3 = make33392(r5);
            r3 = Reflect.apply(r6, r1, [r3]);
            r7 = Reflect.apply(r3, r1, []);
            r6 = r7.finally;
            r3 = make33393(r5);
            r3 = Reflect.apply(r6, r7, [r3]);
            r5[3] = r3;
            r4.signalRefreshPending = r3;
            return r3;
          case 158:
            r3 = r4.signalRefreshPending;
            return r3;
          case 166:
            r3 = globalThis;
            r5 = H.globalValue("Date");
            r3 = r5.now;
            r3 = Reflect.apply(r3, r5, []);
            r4.optimisticFreshAt = r3;
            r3 = r4.refresh;
            r2 = false;
            r1 = true;
            r3 = Reflect.apply(r3, r4, [r1, r1, r2]);
            return r3;
        }
      }
    }, env);
  }

  // F25763 · scheduleSignalRefresh
  function make25763(env) {
    return H.capture(function scheduleSignalRefresh() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r1 = env;
      r2 = r1[0];
      r3 = r2.signalRefreshTimer;
      r0 = null;
      if (!(!(r3 === r0))) {
        r3 = globalThis;
        r4 = H.globalValue("setTimeout");
        r5 = env.p;
        r6 = r5[0];
        r5 = r5[1];
        r5 = r5[22];
        r0 = void 0;
        r5 = Reflect.apply(r6, r0, [r5]);
        r7 = r5.signalRefreshDelayMs;
        r6 = r2.signalRefreshAt;
        r5 = H.globalValue("Date");
        r3 = r5.now;
        r5 = Reflect.apply(r3, r5, []);
        r3 = r2.hasRunningSession;
        r3 = Reflect.apply(r3, r2, []);
        r3 = Reflect.apply(r7, r0, [r6, r5, r3]);
        r1 = make33394(r1);
        r1 = Reflect.apply(r4, r0, [r1, r3]);
        r2.signalRefreshTimer = r1;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F25764 · checkSignalLiveness
  function make25764(env) {
    return H.capture(function checkSignalLiveness() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r4 = env;
      r6 = r4[0];
      r4 = r6.signalStream;
      r3 = null;
      if (!(r4 === r3)) {
        r4 = r6.signalConnected;
        if (r4) {
          r4 = globalThis;
          r5 = H.globalValue("Date");
          r4 = r5.now;
          r7 = Reflect.apply(r4, r5, []);
          r4 = r6.signalLastFrameAt;
          r0 = 0;
          if (!(r4 > r0)) {
            r9 = r6.signalConnectedAt;
          } else {
            r9 = r6.signalLastFrameAt;
          }
          r4 = env.p;
          r5 = r4[0];
          r4 = r4[1];
          r8 = r4[31];
          r1 = void 0;
          r8 = Reflect.apply(r5, r1, [r8]);
          r8 = r8.shouldRestartSilentStream;
          r8 = Reflect.apply(r8, r1, [r9, r7]);
          if (!(r8)) {
            r4 = r4[32];
            r4 = Reflect.apply(r5, r1, [r4]);
            r5 = r4.signalIsLive;
            r4 = r6.signalLastContentAt;
            r2 = true;
            r4 = Reflect.apply(r5, r1, [r2, r4, r7]);
            r5 = r6.signalLive;
            if (!(r4 === r5)) {
              r6.signalLive = r4;
              r4 = r6.restartPolling;
              if (!(r4 == r3)) {
                r4 = Reflect.apply(r4, r6, []);
              }
              return r1;
            }
            return r1;
          }
          r5 = r6.deliverDeviceSignalClosed;
          r4 = r6.signalEpoch;
          r4 = Reflect.apply(r5, r6, [r4]);
          return r1;
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F25765 · handleDeviceSignal
  function make25765(env) {
    return H.capture(function handleDeviceSignal(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r6 = arg1;
            if (!r6) { block = 27; continue; }
            r7 = r6.type;
            r5 = "session/body";
            if (r7 === r5) { block = 1485; continue; }
          case 27:
            r5 = env.p;
            r8 = r5[20];
            r9 = r4[0];
            r7 = r9.api;
            r1 = void 0;
            r2 = Reflect.apply(r8, r1, [r7, r6]);
            r2 = !r6;
            r11 = !r2;
            if (!r11) { block = 88; continue; }
            r8 = r5[0];
            r7 = r5[1];
            r7 = r7[30];
            r7 = Reflect.apply(r8, r1, [r7]);
            r7 = r7.isDeviceListChanged;
            r11 = Reflect.apply(r7, r1, [r6]);
          case 88:
            if (!r11) { block = 103; continue; }
            r7 = r6.revision;
            r2 = !r7;
            r11 = !r2;
          case 103:
            if (!r11) { block = 128; continue; }
            r8 = r6.revision;
            r7 = r9.snapshot;
            r7 = r7.revision;
            r11 = r8 === r7;
          case 128:
            r2 = !r6;
            r12 = !r2;
            if (!r12) { block = 165; continue; }
            r8 = r5[0];
            r7 = r5[1];
            r7 = r7[30];
            r7 = Reflect.apply(r8, r1, [r7]);
            r7 = r7.isDeviceWorkspacesChanged;
            r12 = Reflect.apply(r7, r1, [r6]);
          case 165:
            if (!r12) { block = 180; continue; }
            r7 = r6.revision;
            r2 = !r7;
            r12 = !r2;
          case 180:
            if (!r12) { block = 205; continue; }
            r8 = r6.revision;
            r7 = r9.snapshot;
            r7 = r7.workspacesRevision;
            r12 = r8 === r7;
          case 205:
            r7 = r9.snapshot;
            r8 = r7.drawerSyncState;
            r7 = "settled";
            r10 = r8 !== r7;
            if (r10) { block = 256; continue; }
            r7 = r9.hasData;
            r7 = Reflect.apply(r7, r9, []);
            r2 = !r7;
            if (r7) { block = 253; continue; }
            r7 = r9.emptyListConfirmed;
            r2 = !r7;
          case 253:
            r10 = r2;
          case 256:
            if (r10) { block = 271; continue; }
            r7 = r9.snapshot;
            r10 = r7.stale;
          case 271:
            if (r10) { block = 286; continue; }
            r7 = r9.snapshot;
            r10 = r7.derived;
          case 286:
            if (!r10) { block = 301; continue; }
            r7 = r11;
            if (r11) { block = 298; continue; }
            r7 = r12;
          case 298:
            r10 = r7;
          case 301:
            if (!r10) { block = 338; continue; }
            r8 = r5[0];
            r7 = r5[1];
            r7 = r7[22];
            r7 = Reflect.apply(r8, r1, [r7]);
            r8 = r7.replayVerifyDue;
            r7 = r9.lastReplayVerifyAt;
            r10 = Reflect.apply(r8, r1, [r7]);
          case 338:
            r8 = r6;
            if (!r8) { block = 515; continue; }
            r14 = r5[0];
            r13 = r5[1];
            r7 = r13[30];
            r7 = Reflect.apply(r14, r1, [r7]);
            r7 = r7.isDeviceHeartbeat;
            r7 = Reflect.apply(r7, r1, [r6]);
            if (r7) { block = 398; continue; }
            r15 = r13[30];
            r15 = Reflect.apply(r14, r1, [r15]);
            r15 = r15.isDeviceRouteState;
            r7 = Reflect.apply(r15, r1, [r6]);
          case 398:
            if (r7) { block = 421; continue; }
            r15 = r13[30];
            r15 = Reflect.apply(r14, r1, [r15]);
            r15 = r15.isDeviceSessionActivity;
            r7 = Reflect.apply(r15, r1, [r6]);
          case 421:
            if (r7) { block = 444; continue; }
            r15 = r13[30];
            r15 = Reflect.apply(r14, r1, [r15]);
            r15 = r15.isDeviceSessionState;
            r7 = Reflect.apply(r15, r1, [r6]);
          case 444:
            if (r7) { block = 467; continue; }
            r13 = r13[30];
            r13 = Reflect.apply(r14, r1, [r13]);
            r13 = r13.isDeviceCatalogChanged;
            r7 = Reflect.apply(r13, r1, [r6]);
          case 467:
            if (r7) { block = 494; continue; }
            r13 = r6;
            if (!r6) { block = 491; continue; }
            r15 = r6.type;
            r14 = "session/queue";
            r13 = r15 === r14;
          case 491:
            r7 = r13;
          case 494:
            if (r7) { block = 512; continue; }
            if (r11) { block = 503; continue; }
            r11 = r12;
          case 503:
            if (!r11) { block = 509; continue; }
            r11 = !r10;
          case 509:
            r7 = r11;
          case 512:
            r8 = r7;
          case 515:
            r7 = r9.noteSignalFrame;
            r2 = !r8;
            r7 = Reflect.apply(r7, r9, [r2]);
            if (r6) { block = 579; continue; }
            r7 = "";
            r9.signalRevision = r7;
            r9.signalWorkspaceRevision = r7;
            r7 = r9.signalVersion;
            r0 = 1;
            r7 = r7 + r0;
            r9.signalVersion = r7;
            r7 = r9.scheduleSignalRefresh;
            r7 = Reflect.apply(r7, r9, []);
            return r7;
          case 579:
            r8 = r5[0];
            r5 = r5[1];
            r7 = r5[30];
            r7 = Reflect.apply(r8, r1, [r7]);
            r7 = r7.isDeviceHeartbeat;
            r7 = Reflect.apply(r7, r1, [r6]);
            if (r7) { block = 1483; continue; }
            r7 = r5[30];
            r7 = Reflect.apply(r8, r1, [r7]);
            r7 = r7.isDeviceRouteState;
            r7 = Reflect.apply(r7, r1, [r6]);
            if (r7) { block = 1481; continue; }
            r7 = r5[30];
            r7 = Reflect.apply(r8, r1, [r7]);
            r7 = r7.isDeviceCatalogChanged;
            r7 = Reflect.apply(r7, r1, [r6]);
            if (r7) { block = 1309; continue; }
            r7 = r5[30];
            r7 = Reflect.apply(r8, r1, [r7]);
            r7 = r7.isDeviceSessionState;
            r11 = Reflect.apply(r7, r1, [r6]);
            r7 = r5[30];
            r7 = Reflect.apply(r8, r1, [r7]);
            if (r11) { block = 1282; continue; }
            r11 = r7.isDeviceWorkspacesChanged;
            r11 = Reflect.apply(r11, r1, [r6]);
            if (r11) { block = 1186; continue; }
            r11 = r5[30];
            r11 = Reflect.apply(r8, r1, [r11]);
            r11 = r11.deviceTurnRunningSignalOf;
            r11 = Reflect.apply(r11, r1, [r6]);
            if (!r11) { block = 967; continue; }
            r13 = r9.readKey;
            r12 = r11.sessionId;
            r15 = Reflect.apply(r13, r9, [r12]);
            r12 = r9.api;
            r12 = r12.session;
            r14 = r12.clockSkewMs;
            if (r14) { block = 780; continue; }
            r14 = 0;
          case 780:
            r12 = r11.at;
            r0 = 0;
            if (r12 > r0) { block = 810; continue; }
            r12 = globalThis;
            r13 = H.globalValue("Date");
            r12 = r13.now;
            r16 = Reflect.apply(r12, r13, []);
            block = 836; continue;
          case 810:
            r12 = r5[3];
            r12 = Reflect.apply(r8, r1, [r12]);
            r13 = r12.hostToLocal;
            r12 = r11.at;
            r16 = Reflect.apply(r13, r1, [r12, r14]);
          case 836:
            r12 = r11.at;
            if (!(r12 > r0)) { block = 886; continue; }
            r14 = r9.liveRunning;
            r13 = r14.set;
            r12 = {running: null, at: null};
            r17 = r11.running;
            r12.running = r17;
            r17 = r11.at;
            r12.at = r17;
            r12 = Reflect.apply(r13, r14, [r15, r12]);
          case 886:
            r14 = r9.serverRunning;
            r13 = r14.set;
            r12 = {running: null, at: null};
            r17 = r11.running;
            r12.running = r17;
            r12.at = r16;
            r12 = Reflect.apply(r13, r14, [r15, r12]);
            r15 = r9.applyRunningSignal;
            r21 = r11.sessionId;
            r20 = r11.running;
            r19 = r11.at;
            r11 = globalThis;
            r16 = H.globalValue("Date");
            r11 = r16.now;
            r18 = Reflect.apply(r11, r16, []);
            r22 = r9;
            r11 = Reflect.apply(r15, r22, [r21, r20, r19, r18]);
          case 967:
            r11 = r5[30];
            r11 = Reflect.apply(r8, r1, [r11]);
            r11 = r11.isDeviceSessionActivity;
            r11 = Reflect.apply(r11, r1, [r6]);
            if (r11) { block = 1162; continue; }
            r11 = r5[30];
            r11 = Reflect.apply(r8, r1, [r11]);
            r11 = r11.isDeviceListChanged;
            r11 = Reflect.apply(r11, r1, [r6]);
            if (!r11) { block = 1047; continue; }
            r11 = r6.revision;
            if (!r11) { block = 1047; continue; }
            r12 = r6.revision;
            r11 = r9.snapshot;
            r11 = r11.revision;
            if (r12 === r11) { block = 1135; continue; }
          case 1047:
            r11 = r5[30];
            r11 = Reflect.apply(r8, r1, [r11]);
            r11 = r11.isDeviceListChanged;
            r13 = Reflect.apply(r11, r1, [r6]);
            r11 = "";
            r12 = r11;
            if (!r13) { block = 1092; continue; }
            r13 = r6.revision;
            if (r13) { block = 1089; continue; }
            r13 = r11;
          case 1089:
            r12 = r13;
          case 1092:
            r9.signalRevision = r12;
            r9.signalWorkspaceRevision = r11;
            r11 = r9.signalVersion;
            r0 = 1;
            r11 = r11 + r0;
            r9.signalVersion = r11;
            r11 = r9.scheduleSignalRefresh;
            r11 = Reflect.apply(r11, r9, []);
            return r1;
          case 1135:
            if (r10) { block = 1140; continue; }
            return r1;
          case 1140:
            r11 = r9.noteReplayVerify;
            r11 = Reflect.apply(r11, r9, []);
            r11 = r9.scheduleSignalRefresh;
            r11 = Reflect.apply(r11, r9, []);
            return r11;
          case 1162:
            r13 = r9.noteSessionActivity;
            r12 = r6.sessionId;
            r11 = r6.seq;
            r11 = Reflect.apply(r13, r9, [r12, r11]);
            return r11;
          case 1186:
            r11 = r6.revision;
            if (r11) { block = 1199; continue; }
            r11 = "";
          case 1199:
            if (!r11) { block = 1218; continue; }
            r12 = r9.snapshot;
            r12 = r12.workspacesRevision;
            if (r11 === r12) { block = 1255; continue; }
          case 1218:
            r9.signalWorkspaceRevision = r11;
            r11 = r9.signalVersion;
            r0 = 1;
            r11 = r11 + r0;
            r9.signalVersion = r11;
            r11 = r9.scheduleSignalRefresh;
            r11 = Reflect.apply(r11, r9, []);
            return r11;
          case 1255:
            if (r10) { block = 1260; continue; }
            return r1;
          case 1260:
            r10 = r9.noteReplayVerify;
            r10 = Reflect.apply(r10, r9, []);
            r10 = r9.scheduleSignalRefresh;
            r10 = Reflect.apply(r10, r9, []);
            return r10;
          case 1282:
            r7 = r7.deviceSessionStateOf;
            r10 = Reflect.apply(r7, r1, [r6]);
            if (!r10) { block = 1307; continue; }
            r7 = r9.applySessionState;
            r7 = Reflect.apply(r7, r9, [r10]);
          case 1307:
            return r1;
          case 1309:
            r7 = r5[33];
            r7 = Reflect.apply(r8, r1, [r7]);
            r10 = r7.catalogKindsOf;
            r7 = r6.kinds;
            r7 = Reflect.apply(r10, r1, [r7]);
            r11 = r7.includes;
            r10 = "commands";
            r10 = Reflect.apply(r11, r7, [r10]);
            if (!r10) { block = 1397; continue; }
            r10 = r5[34];
            r10 = Reflect.apply(r8, r1, [r10]);
            r11 = r10.forgetCommandCatalogCommands;
            r10 = r9.api;
            r10 = r10.session;
            r12 = Reflect.apply(r11, r1, [r10]);
            r11 = r12.catch;
            r10 = make33395(r1);
            r10 = Reflect.apply(r11, r12, [r10]);
          case 1397:
            r11 = r7.includes;
            r10 = "models";
            r10 = Reflect.apply(r11, r7, [r10]);
            if (!r10) { block = 1459; continue; }
            r10 = r5[35];
            r10 = Reflect.apply(r8, r1, [r10]);
            r10 = r10.dropModelCatalogCache;
            r9 = r9.api;
            r9 = r9.session;
            r11 = Reflect.apply(r10, r1, [r9]);
            r10 = r11.catch;
            r9 = make33396(r1);
            r9 = Reflect.apply(r10, r11, [r9]);
          case 1459:
            r5 = r5[33];
            r5 = Reflect.apply(r8, r1, [r5]);
            r5 = r5.notifyCatalogChanged;
            r5 = Reflect.apply(r5, r1, [r7]);
            return r1;
          case 1481:
            return r1;
          case 1483:
            return r1;
          case 1485:
            r5 = r4[0];
            r4 = r5.noteSignalFrame;
            r1 = false;
            r4 = Reflect.apply(r4, r5, [r1]);
            r4 = r5.ingestBodySignal;
            r4 = Reflect.apply(r4, r5, [r6]);
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F25766 · handleDeviceSignalStatus
  function make25766(env) {
    return H.capture(function handleDeviceSignalStatus(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = arg1;
      r4 = r3.phase;
      r3 = "open";
      r1 = r4 === r3;
      if (r1) {
        r5 = arg2;
        r3 = env.p;
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[10];
        r2 = void 0;
        r3 = Reflect.apply(r4, r2, [r3]);
        r4 = r3.reportResumeStage;
        r3 = "signal";
        r3 = Reflect.apply(r4, r2, [r3, r2, r5]);
      }
      r3 = env;
      if (r1) {
        r5 = r3[0];
        r4 = globalThis;
        r6 = H.globalValue("Date");
        r4 = r6.now;
        r4 = Reflect.apply(r4, r6, []);
        r5.signalConnectedAt = r4;
      }
      if (r1) {
        r4 = r3[0];
        r0 = 0;
        r4.signalLastContentAt = r0;
      }
      if (r1) {
        r4 = r3[0];
        r0 = 0;
        r4.signalLastFrameAt = r0;
      }
      r4 = r3[0];
      r3 = r4.signalConnected;
      if (!(r3 === r1)) {
        r4.signalConnected = r1;
        if (!(r1)) {
          r1 = false;
          r4.signalLive = r1;
        }
        r3 = r4.restartPolling;
        r1 = null;
        if (!(r3 == r1)) {
          r3 = Reflect.apply(r3, r4, []);
        }
        r1 = void 0;
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F25767 · handleDeviceSignalClosed
  function make25767(env) {
    return H.capture(function handleDeviceSignalClosed() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = env;
      r5 = r4[0];
      r4 = r5.signalConnectedAt;
      r0 = 0;
      if (!(!(r4 > r0))) {
        r4 = globalThis;
        r6 = H.globalValue("Date");
        r4 = r6.now;
        r6 = Reflect.apply(r4, r6, []);
        r4 = r5.signalConnectedAt;
        r4 = r6 - r4;
        r6 = env.p;
        r1 = r6[10];
        if (!(!(r4 >= r1))) {
          r5.signalAttempts = r0;
        }
      }
      r6 = r5.signalStream;
      r1 = null;
      r5.signalStream = r1;
      if (!(r6 == r1)) {
        r4 = r6.close;
        r4 = Reflect.apply(r4, r6, []);
      }
      r5.signalRefreshPending = r1;
      r3 = false;
      r5.signalVerifyPending = r3;
      r4 = "";
      r5.signalRevision = r4;
      r5.signalWorkspaceRevision = r4;
      r5.signalVersion = r0;
      r4 = r5.signalRefreshTimer;
      if (!(r4 === r1)) {
        r4 = globalThis;
        r6 = H.globalValue("clearTimeout");
        r4 = r5.signalRefreshTimer;
        r2 = void 0;
        r4 = Reflect.apply(r6, r2, [r4]);
      }
      r5.signalRefreshTimer = r1;
      r4 = r5.stopSignalWatchdog;
      r4 = Reflect.apply(r4, r5, []);
      r5.signalLive = r3;
      r4 = r5.signalConnected;
      if (r4) {
        r5.signalConnected = r3;
        r4 = r5.restartPolling;
        if (!(r4 == r1)) {
          r4 = Reflect.apply(r4, r5, []);
        }
      }
      r4 = r5.scheduleSignalReconnect;
      r4 = Reflect.apply(r4, r5, []);
      r1 = void 0;
      return r1;
    }, env);
  }

  // F25768 · setCurrent
  function make25768(env) {
    return H.capture(function setCurrent(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = arg1;
      r2 = env;
      r2 = r2[0];
      r3 = r2.viewingCurrent;
      if (!(r3 === r1)) {
        r2.viewingCurrent = r1;
        r1 = r2.restartPolling;
        r0 = null;
        if (!(r1 == r0)) {
          r1 = Reflect.apply(r1, r2, []);
        }
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F25769 · handleAppLeave
  function make25769(env) {
    return H.capture(function handleAppLeave() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[0];
      r2 = "background";
      r3.appState = r2;
      r4 = r3.listRefresh;
      r2 = r4.cancel;
      r2 = Reflect.apply(r2, r4, []);
      r2 = r3.cancelRecoveryWatchdog;
      r2 = Reflect.apply(r2, r3, []);
      r2 = r3.clearListRetry;
      r2 = Reflect.apply(r2, r3, []);
      r2 = r3.clearSuspendRetry;
      r2 = Reflect.apply(r2, r3, []);
      r2 = r3.pollTimer;
      r0 = null;
      if (!(r2 === r0)) {
        r2 = globalThis;
        r4 = H.globalValue("clearTimeout");
        r2 = r3.pollTimer;
        r1 = void 0;
        r2 = Reflect.apply(r4, r1, [r2]);
        r3.pollTimer = r0;
      }
      r2 = env.p;
      r4 = r2[0];
      r2 = r2[1];
      r2 = r2[39];
      r0 = void 0;
      r2 = Reflect.apply(r4, r0, [r2]);
      r2 = r2.clearCadenceJobs;
      r2 = Reflect.apply(r2, r0, []);
      r2 = r3.closeDeviceSignal;
      r2 = Reflect.apply(r2, r3, []);
      return r0;
    }, env);
  }

  // F25770 · openSession
  function make25770(env) {
    return H.capture(function openSession() {
      "use strict";
      const value = env[0];
      return value.openSessionId;
    }, env);
  }

  // F25771 · items
  function make25771(env) {
    return H.capture(function items() {
      "use strict";
      const value = env[0];
      const get_snapshot = value.snapshot;
      return get_snapshot.items;
    }, env);
  }

  // F25772 · archived
  function make25772(env) {
    return H.capture(function archived(arg1) {
      "use strict";
      const value = env[0];
      const get_archivedSessionIds = value.archivedSessionIds;
      const get_has = get_archivedSessionIds.has;
      return Reflect.apply(get_has, get_archivedSessionIds, [arg1]);
    }, env);
  }

  // F25773
  function make25773(env) {
    return H.capture(function fn25773() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r3 = r2[0];
      r1 = null;
      r3.suspendRetryTimer = r1;
      r2 = r3.suspended;
      if (r2) {
        r2 = r3.consumers;
        r0 = 0;
        if (!(r2 === r0)) {
          r4 = r3.appState;
          r2 = "active";
          if (!(!(r4 === r2))) {
            r2 = r3.resume;
            r2 = Reflect.apply(r2, r3, []);
            r1 = void 0;
            return r1;
          }
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F25774
  function make25774(env) {
    return H.capture(function fn25774(arg1) {
      "use strict";
      const value = env[3];
      const get_handleResume = value.handleResume;
      return Reflect.apply(get_handleResume, value, [arg1]);
    }, env);
  }

  // F25775
  function make25775(env) {
    return H.capture(function fn25775(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env.p;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[11];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r1 = r1.hasNativeRecovery;
      r1 = Reflect.apply(r1, r0, []);
      if (!(r1)) {
        r1 = env;
        r3 = arg1;
        r2 = r1[3];
        r1 = r2.handleResume;
        r1 = Reflect.apply(r1, r2, [r3]);
      }
      return r0;
    }, env);
  }

  // F25776 · remove
  function make25776(env) {
    return H.capture(function remove() {
      "use strict";
      const value = env[1];
      value();
      const value2 = env[2];
      value2();
      return void 0;
    }, env);
  }

  // F25777
  function make25777(env) {
    return H.capture(function fn25777(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = "restored";
            r4 = arg1;
            if (!(r4 === r5)) { block = 142; continue; }
            r4 = env.p;
            r5 = r4[0];
            r4 = r4[1];
            r6 = r4[11];
            r1 = void 0;
            r6 = Reflect.apply(r5, r1, [r6]);
            r6 = r6.hasNativeRecovery;
            r6 = Reflect.apply(r6, r1, []);
            if (!r6) { block = 73; continue; }
            r4 = r4[11];
            r4 = Reflect.apply(r5, r1, [r4]);
            r4 = r4.currentRecovery;
            r4 = Reflect.apply(r4, r1, []);
            if (r4) { block = 140; continue; }
          case 73:
            r4 = env;
            r5 = r4[3];
            r4 = r5.consumers;
            r0 = 0;
            if (r4 === r0) { block = 138; continue; }
            r6 = r5.appState;
            r4 = "active";
            if (!(r6 === r4)) { block = 138; continue; }
            r4 = r5.suspended;
            if (r4) { block = 138; continue; }
            r4 = r5.refresh;
            r11 = r5;
            r10 = true;
            r9 = true;
            r8 = false;
            r7 = false;
            r4 = Reflect.apply(r4, r11, [r10, r9, r8, r7]);
            return r1;
          case 138:
            return r1;
          case 140:
            return r1;
          case 142:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F25778 · startPolling
  function make25778(env) {
    return H.capture(function startPolling() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r4 = r2[3];
      r2 = r4.consumers;
      r0 = 0;
      if (!(r2 === r0)) {
        r3 = r4.appState;
        r2 = "active";
        if (!(!(r3 === r2))) {
          r2 = r4.suspended;
          if (!(r2)) {
            r3 = r4.armPolling;
            r2 = env.p;
            r5 = r2[0];
            r2 = r2[1];
            r2 = r2[8];
            r1 = void 0;
            r2 = Reflect.apply(r5, r1, [r2]);
            r6 = r2.pollPhaseOffsetMs;
            r5 = r4.pollPhaseKey;
            r2 = r4.pollIntervalMs;
            r2 = Reflect.apply(r2, r4, []);
            r2 = Reflect.apply(r6, r1, [r5, r2]);
            r2 = Reflect.apply(r3, r4, [r2]);
            return r1;
          }
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F25779
  function make25779(env) {
    return H.capture(function fn25779() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = env;
      r2 = r4[0];
      if (!(r2)) {
        r2 = true;
        r4[0] = r2;
        r5 = r4[3];
        r4 = globalThis;
        r7 = H.globalValue("Math");
        r6 = r7.max;
        r8 = r5.consumers;
        r0 = 1;
        r1 = r8 - r0;
        r0 = 0;
        r6 = Reflect.apply(r6, r7, [r0, r1]);
        r5.consumers = r6;
        r6 = r5.consumers;
        if (!(!(r6 === r0))) {
          r6 = r5.pollTimer;
          r2 = null;
          if (!(r6 === r2)) {
            r7 = H.globalValue("clearTimeout");
            r6 = r5.pollTimer;
            r3 = void 0;
            r6 = Reflect.apply(r7, r3, [r6]);
          }
          r5.pollTimer = r2;
          r6 = r5.stopNativePolling;
          r6 = Reflect.apply(r6, r5, []);
          r5.restartPolling = r2;
          r3 = false;
          r5.signalDesired = r3;
          r6 = r5.closeDeviceSignal;
          r6 = Reflect.apply(r6, r5, []);
          r6 = r5.signalRefreshTimer;
          if (!(r6 === r2)) {
            r6 = H.globalValue("clearTimeout");
            r4 = r5.signalRefreshTimer;
            r3 = void 0;
            r4 = Reflect.apply(r6, r3, [r4]);
          }
          r5.signalRefreshTimer = r2;
          r6 = r5.appStateSubscription;
          if (!(r6 == r2)) {
            r4 = r6.remove;
            r4 = Reflect.apply(r4, r6, []);
          }
          r5.appStateSubscription = r2;
          r6 = r5.appResumeSubscription;
          if (!(r6 == r2)) {
            r4 = r6.remove;
            r4 = Reflect.apply(r4, r6, []);
          }
          r5.appResumeSubscription = r2;
          r4 = r5.networkSubscription;
          if (!(r4 == r2)) {
            r4 = Reflect.apply(r4, r5, []);
          }
          r5.networkSubscription = r2;
          r4 = r5.cancelRecoveryWatchdog;
          r4 = Reflect.apply(r4, r5, []);
          r4 = r5.clearListRetry;
          r4 = Reflect.apply(r4, r5, []);
          r4 = r5.clearSuspendRetry;
          r4 = Reflect.apply(r4, r5, []);
          r2 = void 0;
          return r2;
        }
        r2 = void 0;
        return r2;
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  // F25780
  function make25780(env) {
    return H.capture(function fn25780() {
      "use strict";
      const value = env[0];
      value.optimisticSessionTimer = null;
      value.optimisticSessionDirty = true;
      const get_update = value.update;
      const value2 = {};
      Reflect.apply(get_update, value, [value2]);
      const get_armOptimisticSessionExpiry = value.armOptimisticSessionExpiry;
      Reflect.apply(get_armOptimisticSessionExpiry, value, []);
      return void 0;
    }, env);
  }

  // F25781
  function make25781(env) {
    return H.capture(function fn25781(arg1) {
      "use strict";
      const get_optimisticKey = arg1.optimisticKey;
      return !get_optimisticKey;
    }, env);
  }

  // F25782
  function make25782(env) {
    return H.capture(function fn25782(arg1) {
      "use strict";
      return arg1.sessionId;
    }, env);
  }

  // F25783
  function make25783(env) {
    return H.capture(function fn25783(arg1) {
      "use strict";
      return arg1.optimisticKey;
    }, env);
  }

  // F25784
  function make25784(env) {
    return H.capture(function fn25784(arg1) {
      "use strict";
      const get_optimisticKey = arg1.optimisticKey;
      return !get_optimisticKey;
    }, env);
  }

  // F25785
  function make25785(env) {
    return H.capture(function fn25785(arg1) {
      "use strict";
      return arg1.sessionId;
    }, env);
  }

  // F25786
  function make25786(env) {
    return H.capture(function fn25786(arg1) {
      "use strict";
      const get_optimisticKey = arg1.optimisticKey;
      return !get_optimisticKey;
    }, env);
  }

  // F25787
  function make25787(env) {
    return H.capture(function fn25787(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      r3 = env;
      r2 = arg1;
      r9 = r3[4];
      r5 = r9.readKey;
      r4 = r2.sessionId;
      r7 = Reflect.apply(r5, r9, [r4]);
      r5 = r9.optimisticRunning;
      r4 = r5.get;
      r8 = Reflect.apply(r4, r5, [r7]);
      if (!(r8)) {
        return r2;
      }
      r4 = r8.expiresAt;
      r6 = r3[1];
      if (!(r4 > r6)) {
        r5 = r9.liveRunning;
        r4 = r5.get;
        r10 = Reflect.apply(r4, r5, [r7]);
        r5 = r9.serverRunning;
        r4 = r5.get;
        r13 = Reflect.apply(r4, r5, [r7]);
        r4 = env.p;
        r12 = r4[0];
        r11 = r4[1];
        r4 = r11[17];
        r0 = void 0;
        r4 = Reflect.apply(r12, r0, [r4]);
        r5 = r4.paintedRunning;
        if (!(r13)) {
          r4 = r2.running;
          r1 = true;
          r14 = r4 === r1;
        } else {
          r14 = r13.running;
        }
        r4 = {listed: null, listedAt: null, liveAt: null, liveRunning: null, claim: null, now: null};
        r4.listed = r14;
        if (!(r13)) {
          r14 = r11[3];
          r14 = Reflect.apply(r12, r0, [r14]);
          r15 = r14.hostToLocal;
          r9 = r9.snapshot;
          r14 = r9.sessionsSourceAt;
          r9 = r3[2];
          r9 = Reflect.apply(r15, r0, [r14, r9]);
        } else {
          r9 = r13.at;
        }
        r4.listedAt = r9;
        r9 = 0;
        if (r10) {
          r11 = r11[3];
          r11 = Reflect.apply(r12, r0, [r11]);
          r13 = r11.hostToLocal;
          r12 = r10.at;
          r11 = r3[2];
          r9 = Reflect.apply(r13, r0, [r12, r11]);
        }
        r4.liveAt = r9;
        r9 = false;
        if (r10) {
          r9 = r10.running;
        }
        r4.liveRunning = r9;
        r4.claim = r8;
        r4.now = r6;
        r4 = Reflect.apply(r5, r0, [r4]);
        r5 = r4.settled;
        if (r5) {
          r6 = r3[3];
          r5 = r6.push;
          r5 = Reflect.apply(r5, r6, [r7]);
        }
        r6 = r4.running;
        r5 = r2.running;
        if (!(r6 === r5)) {
          r0 = true;
          r3[0] = r0;
          r3 = {};
          r17 = r3;
          r16 = r2;
          r5 = H.spread(r17, r16);
          r4 = r4.running;
          H.own(r3, "running", r4);
          return r3;
        }
        return r2;
      }
      return r2;
    }, env);
  }

  // F25788
  function make25788(env) {
    return H.capture(function fn25788(arg1) {
      "use strict";
      const get_sessionId = arg1.sessionId;
      const value = env[0];
      return get_sessionId === value;
    }, env);
  }

  // F25789
  function make25789(env) {
    return H.capture(function fn25789(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = arg1;
      r4 = r3.sessionId;
      r1 = r2[0];
      r0 = r3;
      if (!(!(r4 === r1))) {
        r1 = {};
        r6 = r1;
        r5 = r3;
        r3 = H.spread(r6, r5);
        r2 = r2[1];
        H.own(r1, "running", r2);
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F25790
  function make25790(env) {
    return H.capture(function fn25790(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = arg1;
      r4 = r3.sessionId;
      r1 = r2[0];
      r0 = r3;
      if (!(!(r4 === r1))) {
        r1 = {};
        r6 = r1;
        r5 = r3;
        r3 = H.spread(r6, r5);
        r2 = r2[2];
        r2 = r2.running;
        H.own(r1, "running", r2);
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F25791
  function make25791(env) {
    return H.capture(function fn25791() {
      "use strict";
      const value = env[1];
      const get_applySessionStateInner = value.applySessionStateInner;
      const value2 = env[0];
      return Reflect.apply(get_applySessionStateInner, value, [value2]);
    }, env);
  }

  // F25792
  function make25792(env) {
    return H.capture(function fn25792(arg1) {
      "use strict";
      const get_sessionId = arg1.sessionId;
      const value = env[0];
      return get_sessionId === value;
    }, env);
  }

  // F25793
  function make25793(env) {
    return H.capture(function fn25793(arg1) {
      "use strict";
      var r0, r1, r2, r3;
      r1 = env;
      r0 = arg1;
      r3 = r0.sessionId;
      r2 = r1[0];
      if (!(!(r3 === r2))) {
        r0 = r1[1];
      }
      return r0;
    }, env);
  }

  // F25794
  function make25794(env) {
    return H.capture(function fn25794() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = env;
      r3 = r2[0];
      r0 = null;
      r3.statePublishTimer = r0;
      r2 = r3.statePublishDirty;
      r0 = void 0;
      if (!(r2)) {
        return r0;
      }
      r1 = false;
      r3.statePublishDirty = r1;
      r2 = r3.notifyListeners;
      r2 = Reflect.apply(r2, r3, []);
      return r0;
    }, env);
  }

  // F25795
  function make25795(env) {
    return H.capture(function fn25795() {
      "use strict";
      const value = env[0];
      const get_notifyListenersInner = value.notifyListenersInner;
      return Reflect.apply(get_notifyListenersInner, value, []);
    }, env);
  }

  // F25796
  function make25796(env) {
    return H.capture(function fn25796(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r1 = arg1;
            r10 = r3[5];
            r4 = r10.readKey;
            r2 = r1.sessionId;
            r8 = Reflect.apply(r4, r10, [r2]);
            r4 = r10.optimisticPending;
            r2 = r4.get;
            r6 = Reflect.apply(r2, r4, [r8]);
            r5 = r1;
            if (!r6) { block = 249; continue; }
            r4 = r10.serverPendingAt;
            r2 = r4.get;
            r7 = Reflect.apply(r2, r4, [r8]);
            r0 = null;
            if (!(r7 == r0)) { block = 77; continue; }
            r7 = r3[2];
          case 77:
            r2 = env.p;
            r4 = r2[0];
            r2 = r2[1];
            r2 = r2[19];
            r0 = void 0;
            r2 = Reflect.apply(r4, r0, [r2]);
            r4 = r2.paintedPending;
            r2 = {listed: null, listedAt: null, claim: null, now: null};
            r11 = r10.serverPending;
            r9 = r11.get;
            r9 = Reflect.apply(r9, r11, [r8]);
            r2.listed = r9;
            r2.listedAt = r7;
            r2.claim = r6;
            r6 = r3[1];
            r2.now = r6;
            r4 = Reflect.apply(r4, r0, [r2]);
            r2 = r4.settled;
            if (!r2) { block = 179; continue; }
            r6 = r3[3];
            r2 = r6.push;
            r2 = Reflect.apply(r2, r6, [r8]);
          case 179:
            r6 = r4.pendingInteraction;
            r2 = r1.pendingInteraction;
            r5 = r1;
            if (r6 === r2) { block = 249; continue; }
            r2 = {};
            r13 = r2;
            r12 = r1;
            r6 = H.spread(r13, r12);
            r6 = r4.pendingInteraction;
            if (r6 === r0) { block = 237; continue; }
            r4 = r4.pendingInteraction;
            r2.pendingInteraction = r4;
            r5 = r2;
            block = 249; continue;
          case 237:
            r4 = "pendingInteraction";
            r0 = delete r2[r4];
            r5 = r2;
          case 249:
            r4 = r10.optimisticErrors;
            r2 = r4.get;
            r7 = Reflect.apply(r2, r4, [r8]);
            r2 = r5;
            if (!r7) { block = 536; continue; }
            r6 = r10.serverLastTurnErrorAt;
            r4 = r6.get;
            r9 = Reflect.apply(r4, r6, [r8]);
            r0 = null;
            if (!(r9 == r0)) { block = 300; continue; }
            r9 = r3[2];
          case 300:
            r4 = env.p;
            r6 = r4[0];
            r4 = r4[1];
            r4 = r4[3];
            r0 = void 0;
            r4 = Reflect.apply(r6, r0, [r4]);
            r6 = r4.paintedTurnError;
            r4 = {listed: null, listedAt: null, claim: null, now: null};
            r11 = r10.serverLastTurnError;
            r10 = r11.get;
            r10 = Reflect.apply(r10, r11, [r8]);
            r4.listed = r10;
            r4.listedAt = r9;
            r4.claim = r7;
            r7 = r3[1];
            r4.now = r7;
            r4 = Reflect.apply(r6, r0, [r4]);
            r6 = r4.settled;
            if (!r6) { block = 402; continue; }
            r7 = r3[4];
            r6 = r7.push;
            r6 = Reflect.apply(r6, r7, [r8]);
          case 402:
            r7 = r4.lastTurnError;
            r6 = r5.lastTurnError;
            if (r6) { block = 423; continue; }
            r4 = r5;
            if (!r7) { block = 526; continue; }
          case 423:
            if (!r6) { block = 488; continue; }
            if (!r7) { block = 488; continue; }
            r9 = r6.turn;
            r8 = r7.turn;
            if (!(r9 === r8)) { block = 488; continue; }
            r9 = r6.at;
            r8 = r7.at;
            if (!(r9 === r8)) { block = 488; continue; }
            r9 = r6.code;
            r8 = r7.code;
            if (!(r9 === r8)) { block = 488; continue; }
            r8 = r6.message;
            r6 = r7.message;
            r4 = r5;
            if (r8 === r6) { block = 526; continue; }
          case 488:
            r6 = {};
            r13 = r6;
            r12 = r5;
            r8 = H.spread(r13, r12);
            if (r7) { block = 517; continue; }
            r8 = "lastTurnError";
            r0 = delete r6[r8];
            r4 = r6;
            block = 526; continue;
          case 517:
            r6.lastTurnError = r7;
            r4 = r6;
          case 526:
            r2 = r5;
            if (r4 === r5) { block = 536; continue; }
            r2 = r4;
          case 536:
            if (r2 === r1) { block = 548; continue; }
            r0 = true;
            r3[0] = r0;
            return r2;
          case 548:
            return r1;
        }
      }
    }, env);
  }

  // F25797
  function make25797(env) {
    return H.capture(function fn25797(arg1) {
      "use strict";
      const value = env[5];
      const get_readKey = value.readKey;
      const get_sessionId = arg1.sessionId;
      return Reflect.apply(get_readKey, value, [get_sessionId]);
    }, env);
  }

  // F25798
  function make25798(env) {
    return H.capture(function fn25798() {
      "use strict";
      const value = env[0];
      value.optimisticExpiryTimer = null;
      const get_settleExpiredOptimistic = value.settleExpiredOptimistic;
      Reflect.apply(get_settleExpiredOptimistic, value, []);
      const get_settleExpiredSidebarOverlays = value.settleExpiredSidebarOverlays;
      Reflect.apply(get_settleExpiredSidebarOverlays, value, []);
      const get_armOptimisticExpiry = value.armOptimisticExpiry;
      Reflect.apply(get_armOptimisticExpiry, value, []);
      return void 0;
    }, env);
  }

  // F25799
  function make25799(env) {
    return H.capture(function fn25799() {
      "use strict";
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      return H.generator(make33397(scope));
    }, env);
  }

  // F25800
  function make25800(env) {
    return H.capture(function fn25800() {
      "use strict";
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      return H.generator(make33398(scope));
    }, env);
  }

  // F25801
  function make25801(env) {
    return H.capture(function fn25801(arg1) {
      "use strict";
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[21];
      const value4 = value(value3);
      const get_purgeSessionCaches = value4.purgeSessionCaches;
      const value5 = env[0];
      const get_api = value5.api;
      const get_session = get_api.session;
      return get_purgeSessionCaches(get_session, arg1);
    }, env);
  }

  // F25802
  function make25802(env) {
    return H.capture(function fn25802() {
      "use strict";
      return void 0;
    }, env);
  }

  // F25803
  function make25803(env) {
    return H.capture(function fn25803(arg1) {
      "use strict";
      return arg1.sessionId;
    }, env);
  }

  // F25804
  function make25804(env) {
    return H.capture(function fn25804(arg1) {
      "use strict";
      const value = env[0];
      const get_has = value.has;
      const value2 = Reflect.apply(get_has, value, [arg1]);
      return !value2;
    }, env);
  }

  // F25805
  function make25805(env) {
    return H.capture(function fn25805() {
      "use strict";
      const scope = H.scope(env);
      const value = arguments[0];
      scope[0] = value;
      const value2 = arguments[1];
      scope[1] = value2;
      const value3 = arguments[2];
      scope[2] = value3;
      const value4 = arguments[3];
      scope[3] = value4;
      const value5 = arguments[4];
      scope[4] = value5;
      scope[10] = 0;
      scope[11] = 0;
      scope[9] = 0;
      const value6 = H.generator(make33399(scope));
      const get_next = value6.next;
      Reflect.apply(get_next, value6, []);
      return value6;
    }, env);
  }

  // F25806
  function make25806(env) {
    return H.capture(function fn25806() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r4 = r3[0];
      r1 = null;
      r4.listRetryTimer = r1;
      r3 = r4.listRetryAttempt;
      r0 = 1;
      r3 = r3 + r0;
      r4.listRetryAttempt = r3;
      r3 = r4.consumers;
      r0 = 0;
      if (!(r3 === r0)) {
        r3 = r4.suspended;
        if (!(r3)) {
          r5 = r4.appState;
          r3 = "active";
          if (!(!(r5 === r3))) {
            r3 = r4.refresh;
            r2 = false;
            r1 = true;
            r3 = Reflect.apply(r3, r4, [r1, r2]);
            r1 = void 0;
            return r1;
          }
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F25807
  function make25807(env) {
    return H.capture(function fn25807(arg1) {
      "use strict";
      const value = env[2];
      const get_deliverDeviceSignal = value.deliverDeviceSignal;
      const value2 = env[1];
      return Reflect.apply(get_deliverDeviceSignal, value, [value2, arg1]);
    }, env);
  }

  // F25808
  function make25808(env) {
    return H.capture(function fn25808() {
      "use strict";
      const value = env[2];
      const get_deliverDeviceSignalClosed = value.deliverDeviceSignalClosed;
      const value2 = env[1];
      return Reflect.apply(get_deliverDeviceSignalClosed, value, [value2]);
    }, env);
  }

  // F25809
  function make25809(env) {
    return H.capture(function fn25809(arg1) {
      "use strict";
      const value = env[2];
      const get_deliverDeviceSignalStatus = value.deliverDeviceSignalStatus;
      const value2 = env[1];
      const value3 = env[0];
      return Reflect.apply(get_deliverDeviceSignalStatus, value, [value2, arg1, value3]);
    }, env);
  }

  // F25810
  function make25810(env) {
    return H.capture(function fn25810() {
      "use strict";
      const value = env[2];
      const get_api = value.api;
      const get_connectionBases = get_api.connectionBases;
      return Reflect.apply(get_connectionBases, get_api, []);
    }, env);
  }

  // F25811 · onRouteFailed
  function make25811(env) {
    return H.capture(function onRouteFailed(arg1, arg2) {
      "use strict";
      const value = env[2];
      const get_api = value.api;
      const get_noteStreamRouteFailed = get_api.noteStreamRouteFailed;
      return Reflect.apply(get_noteStreamRouteFailed, get_api, [arg1, arg2]);
    }, env);
  }

  // F25812 · watchRoutes
  function make25812(env) {
    return H.capture(function watchRoutes(arg1) {
      "use strict";
      const value = env[2];
      const get_api = value.api;
      const get_watchRoutes = get_api.watchRoutes;
      return Reflect.apply(get_watchRoutes, get_api, [arg1]);
    }, env);
  }

  // F25813
  function make25813(env) {
    return H.capture(function fn25813() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = env;
              r0 = r5[0];
              r1 = null;
              r0.bodyFlushTimer = r1;
              r4 = r0.pendingBodyFrames;
              r1 = [];
              r0.pendingBodyFrames = r1;
              handler = 93;
              r1 = env.p;
              r2 = r1[0];
              r1 = r1[1];
              r1 = r1[36];
              r3 = void 0;
              r1 = Reflect.apply(r2, r3, [r1]);
              r2 = r1.ingestBodyFrames;
              r0 = r0.api;
              r1 = r0.session;
              r0 = {isOpen: null};
              r5 = make33400(r5);
              r0.isOpen = r5;
              r0 = Reflect.apply(r2, r3, [r1, r4, r0]);
              block = 95; continue;
            case 93:
              handler = -1;
              r0 = caught;
            case 95:
              handler = -1;
              r0 = void 0;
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

  // F25814
  function make25814(env) {
    return H.capture(function fn25814() {
      "use strict";
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      scope[2] = 0;
      return H.generator(make33401(scope));
    }, env);
  }

  // F25815
  function make25815(env) {
    return H.capture(function fn25815() {
      "use strict";
      const value = env[0];
      value.signalRetryTimer = null;
      const get_openDeviceSignal = value.openDeviceSignal;
      Reflect.apply(get_openDeviceSignal, value, []);
      return void 0;
    }, env);
  }

  // F25816
  function make25816(env) {
    return H.capture(function fn25816() {
      "use strict";
      const value = env[0];
      value.pollTimer = null;
      const get_pollTick = value.pollTick;
      Reflect.apply(get_pollTick, value, []);
      return void 0;
    }, env);
  }

  // F25817
  function make25817(env) {
    return H.capture(function fn25817(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = arg1;
      r3 = r2.id;
      r2 = r1[0];
      if (!(!(r3 === r2))) {
        r2 = r1[1];
        r1 = r2.pollTick;
        r1 = Reflect.apply(r1, r2, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F25818
  function make25818(env) {
    return H.capture(function fn25818(arg1) {
      "use strict";
      const get_running = arg1.running;
      return get_running === true;
    }, env);
  }

  // F25819
  function make25819(env) {
    return H.capture(function fn25819() {
      "use strict";
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make33402(scope));
    }, env);
  }

  // F25820
  function make25820(env) {
    return H.capture(function fn25820() {
      "use strict";
      const value = env[1];
      const get_updateInner = value.updateInner;
      const value2 = env[0];
      return Reflect.apply(get_updateInner, value, [value2]);
    }, env);
  }

  // F33373
  function make33373(env) {
    return H.capture(function fn33373() {
      "use strict";
      const get_p = env.p;
      const value = get_p[0];
      const get_suspendListeners = value.suspendListeners;
      const get_delete = get_suspendListeners.delete;
      const value2 = env[0];
      return Reflect.apply(get_delete, get_suspendListeners, [value2]);
    }, env);
  }

  // F33374
  function make33374(env) {
    return H.capture(function fn33374() {
      "use strict";
      const get_p = env.p;
      const value = get_p[0];
      const get_listeners = value.listeners;
      const get_delete = get_listeners.delete;
      const value2 = env[0];
      return Reflect.apply(get_delete, get_listeners, [value2]);
    }, env);
  }

  // F33375
  function make33375(env) {
    return H.capture(function fn33375() {
      "use strict";
      const get_p = env.p;
      const value = get_p[0];
      const get_removedSessionListeners = value.removedSessionListeners;
      const get_delete = get_removedSessionListeners.delete;
      const value2 = env[0];
      return Reflect.apply(get_delete, get_removedSessionListeners, [value2]);
    }, env);
  }

  // F33376
  function make33376(env) {
    return H.capture(function fn33376() {
      "use strict";
      const value = env[0];
      value.contentNotifyScheduled = false;
      const get_update = value.update;
      const value2 = {};
      Reflect.apply(get_update, value, [value2]);
      return void 0;
    }, env);
  }

  // F33377
  function make33377(env) {
    return H.capture(function fn33377() {
      "use strict";
      const value = env[0];
      value.contentNotifyScheduled = false;
      const get_update = value.update;
      const value2 = {};
      Reflect.apply(get_update, value, [value2]);
      return void 0;
    }, env);
  }

  // F33378
  function make33378(env) {
    return H.capture(function fn33378() {
      "use strict";
      const value = env[0];
      value.readNotifyScheduled = false;
      const get_update = value.update;
      const value2 = {};
      Reflect.apply(get_update, value, [value2]);
      return void 0;
    }, env);
  }

  // F33379
  function make33379(env) {
    return H.capture(function fn33379(arg1) {
      "use strict";
      const get_sessionId = arg1.sessionId;
      const value = env[0];
      return get_sessionId === value;
    }, env);
  }

  // F33380
  function make33380(env) {
    return H.capture(function fn33380(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = arg1;
      r4 = r3.sessionId;
      r1 = r2[0];
      r0 = r3;
      if (!(!(r4 === r1))) {
        r1 = {};
        r6 = r1;
        r5 = r3;
        r3 = H.spread(r6, r5);
        r2 = r2[1];
        H.own(r1, "running", r2);
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F33381
  function make33381(env) {
    return H.capture(function fn33381(arg1) {
      "use strict";
      const get_sessionId = arg1.sessionId;
      const value = env[0];
      return get_sessionId === value;
    }, env);
  }

  // F33382
  function make33382(env) {
    return H.capture(function fn33382(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = arg1;
      r3 = r5.sessionId;
      r1 = env;
      r2 = r1[0];
      r1 = r5;
      if (!(!(r3 === r2))) {
        r3 = r5.pendingInteraction;
        r0 = void 0;
        r2 = r5;
        if (!(r3 === r0)) {
          r3 = r5.pendingInteraction;
          r8 = {};
          r0 = null;
          r6 = Object.setPrototypeOf({pendingInteraction: 0}, r0);
          r7 = r5;
          r2 = H.spread(r8, r7, r6);
        }
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F33383
  function make33383(env) {
    return H.capture(function fn33383(arg1) {
      "use strict";
      const get_sessionId = arg1.sessionId;
      const value = env[0];
      return get_sessionId === value;
    }, env);
  }

  // F33384
  function make33384(env) {
    return H.capture(function fn33384(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = arg1;
      r4 = r3.sessionId;
      r1 = r2[0];
      r0 = r3;
      if (!(!(r4 === r1))) {
        r1 = {};
        r6 = r1;
        r5 = r3;
        r3 = H.spread(r6, r5);
        r2 = r2[1];
        H.own(r1, "pendingInteraction", r2);
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F33385
  function make33385(env) {
    return H.capture(function fn33385(arg1) {
      "use strict";
      const get_sessionId = arg1.sessionId;
      const value = env[0];
      return get_sessionId === value;
    }, env);
  }

  // F33386
  function make33386(env) {
    return H.capture(function fn33386(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r5 = arg1;
            r4 = r5.sessionId;
            r3 = r2[0];
            r1 = r5;
            if (!(r4 === r3)) { block = 150; continue; }
            r4 = r2[1];
            r3 = r5.lastTurnError;
            if (r3) { block = 44; continue; }
            r2 = r5;
            if (!r4) { block = 147; continue; }
          case 44:
            if (!r3) { block = 109; continue; }
            if (!r4) { block = 109; continue; }
            r7 = r3.turn;
            r6 = r4.turn;
            if (!(r7 === r6)) { block = 109; continue; }
            r7 = r3.at;
            r6 = r4.at;
            if (!(r7 === r6)) { block = 109; continue; }
            r7 = r3.code;
            r6 = r4.code;
            if (!(r7 === r6)) { block = 109; continue; }
            r6 = r3.message;
            r3 = r4.message;
            r2 = r5;
            if (r6 === r3) { block = 147; continue; }
          case 109:
            r3 = {};
            r9 = r3;
            r8 = r5;
            r5 = H.spread(r9, r8);
            if (r4) { block = 138; continue; }
            r5 = "lastTurnError";
            r0 = delete r3[r5];
            r2 = r3;
            block = 147; continue;
          case 138:
            r3.lastTurnError = r4;
            r2 = r3;
          case 147:
            r1 = r2;
          case 150:
            return r1;
        }
      }
    }, env);
  }

  // F33387
  function make33387(env) {
    return H.capture(function fn33387(arg1) {
      "use strict";
      const get_sessionId = arg1.sessionId;
      const value = env[0];
      return get_sessionId === value;
    }, env);
  }

  // F33388
  function make33388(env) {
    return H.capture(function fn33388(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      r3 = r4.sessionId;
      r1 = env;
      r2 = r1[0];
      r1 = r4;
      if (!(!(r3 === r2))) {
        r3 = r4.lastTurnError;
        r2 = r4;
        if (r3) {
          r3 = {};
          r6 = r3;
          r5 = r4;
          r4 = H.spread(r6, r5);
          r4 = "lastTurnError";
          r0 = delete r3[r4];
          r2 = r3;
        }
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F33389
  function make33389(env) {
    return H.capture(function fn33389() {
      "use strict";
      const scope = H.scope(env);
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make37226(scope));
    }, env);
  }

  // F33390
  function make33390(env) {
    return H.capture(function fn33390(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r3 = r2[0];
      r5 = r3.writeRefreshWaiters;
      r4 = r5.push;
      r2 = arg1;
      r2 = Reflect.apply(r4, r5, [r2]);
      r2 = r3.writeRefreshTimer;
      r0 = null;
      if (!(!(r2 === r0))) {
        r2 = globalThis;
        r4 = H.globalValue("setTimeout");
        r2 = r3.flushWriteRefresh;
        r5 = env.p;
        r1 = r5[5];
        r0 = void 0;
        r2 = Reflect.apply(r4, r0, [r2, r1]);
        r3.writeRefreshTimer = r2;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F33391
  function make33391(env) {
    return H.capture(function fn33391() {
      "use strict";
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

  // F33392
  function make33392(env) {
    return H.capture(function fn33392() {
      "use strict";
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make37227(scope));
    }, env);
  }

  // F33393
  function make33393(env) {
    return H.capture(function fn33393() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = env.p;
      r2 = r2[0];
      r4 = r2.signalRefreshPending;
      r3 = r1[3];
      if (!(!(r4 === r3))) {
        r0 = null;
        r2.signalRefreshPending = r0;
        r4 = r1[1];
        r3 = r2.signalEpoch;
        if (!(!(r4 === r3))) {
          r3 = r1[2];
          r1 = r2.signalVersion;
          if (!(r3 === r1)) {
            r1 = r2.signalCaughtUp;
            r1 = Reflect.apply(r1, r2, []);
            if (!(r1)) {
              r1 = r2.scheduleSignalRefresh;
              r1 = Reflect.apply(r1, r2, []);
            }
          }
        }
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F33394
  function make33394(env) {
    return H.capture(function fn33394() {
      "use strict";
      const value = env[0];
      value.signalRefreshTimer = null;
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value2 = Reflect.apply(get_now, global_Date, []);
      value.signalRefreshAt = value2;
      const get_refreshFromSignal = value.refreshFromSignal;
      Reflect.apply(get_refreshFromSignal, value, []);
      return void 0;
    }, env);
  }

  // F33395
  function make33395(env) {
    return H.capture(function fn33395() {
      "use strict";
      return void 0;
    }, env);
  }

  // F33396
  function make33396(env) {
    return H.capture(function fn33396() {
      "use strict";
      return void 0;
    }, env);
  }

  // F33397 · ?anon_0_
  function make33397(env) {
    return H.capture(function fn33397() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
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
              if (r0 === r4) { block = 256; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 219; continue; }
              handler = 208;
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
              handler = 208;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 208;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 114:
              handler = 208;
              r5 = 1;
              if (r3 === r5) { block = 199; continue; }
              if (r3 === r4) { block = 180; continue; }
              r7 = env.p;
              r8 = r7[1];
              r9 = r8.warmer;
              r8 = r9.prefetchRecent;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[1] = r5;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 180:
              handler = 208;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 199:
              handler = 208;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 208:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 219:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 254; continue; }
              if (r3 === r4) { block = 242; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 242:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 254:
              handler = -1;
              throw r0;
            case 256:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r10 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r10);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33398 · ?anon_0_
  function make33398(env) {
    return H.capture(function fn33398() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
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
              if (r0 === r4) { block = 255; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 218; continue; }
              handler = 207;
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
              handler = 207;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 207;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 114:
              handler = 207;
              r5 = 1;
              if (r3 === r5) { block = 198; continue; }
              if (r3 === r4) { block = 179; continue; }
              r7 = env.p;
              r8 = r7[1];
              r9 = r8.api;
              r8 = r9.archiveSession;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[1] = r5;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 179:
              handler = 207;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 198:
              handler = 207;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 207:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 218:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 253; continue; }
              if (r3 === r4) { block = 241; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 241:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 253:
              handler = -1;
              throw r0;
            case 255:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r10 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r10);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33399 · ?anon_0_
  function make33399(env) {
    return H.capture(function fn33399() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38;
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
              if (r0 === r4) { block = 2685; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r22 = r2;
              r7 = 3;
              r21 = 0;
              r20 = void 0;
              r5 = 1;
              r19 = false;
              r18 = env.p;
              r17 = 4;
              r16 = null;
              r15 = "await-then-run";
              r14 = "join";
              r13 = "list";
              r12 = "settled";
              r11 = "syncing";
              r10 = "ride";
              r9 = globalThis;
              r8 = true;
              if (r22 === r7) { block = 2651; continue; }
            case 88:
              handler = 2616;
              r2 = r4;
              r1[11] = r4;
              r22 = r1[10];
              if (r21 === r22) { block = 2401; continue; }
              if (r5 === r22) { block = 1118; continue; }
              if (r4 === r22) { block = 1079; continue; }
              if (r7 === r22) { block = 776; continue; }
              if (r3 === r5) { block = 767; continue; }
              if (r3 === r4) { block = 454; continue; }
              r1[9] = r21;
              r22 = r1[6];
              r23 = r1[7];
              r24 = r22[11];
              r24 = Reflect.apply(r24, r21, []);
              r22[15] = r24;
              r23 = r23[0];
              r26 = r23.listRefresh;
              r25 = r26.complete;
              r24 = r22[10];
              r23 = r22[12];
              r23 = Reflect.apply(r25, r26, [r24, r23]);
              r22 = r22[15];
              if (!r22) { block = 385; continue; }
              r22 = r1[6];
              r23 = r1[7];
              r25 = r23[0];
              r26 = H.globalValue("Date");
              r24 = r26.now;
              r24 = Reflect.apply(r24, r26, []);
              r25.lastRefreshDoneAt = r24;
              r24 = r23[0];
              r23 = r22[10];
              r23 = r23.epoch;
              r24.listDoneEpoch = r23;
              r22 = r22[12];
              if (!r22) { block = 311; continue; }
              r22 = r1[6];
              r23 = r1[7];
              r23 = r23.p;
              r24 = r23[0];
              r23 = r23[1];
              r23 = r23[10];
              r23 = Reflect.apply(r24, r20, [r23]);
              r23 = r23.reportResumeStage;
              r22 = r22[5];
              r22 = Reflect.apply(r23, r20, [r13, r20, r22]);
            case 311:
              handler = 2616;
              r22 = r1[7];
              r22 = r22[0];
              r22 = r22.snapshot;
              r22 = r22.drawerSyncState;
              if (!(r22 === r12)) { block = 385; continue; }
              r22 = r1[6];
              r23 = r1[7];
              r23 = r23[0];
              r23 = r23.snapshot;
              r23 = r23.syncedAt;
              r22 = r22[14];
              if (r23 === r22) { block = 385; continue; }
              r22 = r1[7];
              r23 = r22[0];
              r22 = r23.clearListRetry;
              r22 = Reflect.apply(r22, r23, []);
            case 385:
              handler = 2616;
              r22 = r1[6];
              r23 = r1[7];
              r23 = r23[0];
              r23 = r23.syncInFlight;
              r22 = r22[13];
              if (!(r23 === r22)) { block = 435; continue; }
              r22 = r1[7];
              r23 = r22[0];
              r23.syncInFlight = r16;
              r22 = r22[0];
              r22.syncForced = r19;
            case 435:
              handler = 2616;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r22 = {value: void 0, done: true};
              return r22;
            case 454:
              handler = 2616;
              r1[9] = r21;
              r22 = r1[6];
              r23 = r1[7];
              r24 = r22[11];
              r24 = Reflect.apply(r24, r21, []);
              r22[15] = r24;
              r23 = r23[0];
              r26 = r23.listRefresh;
              r25 = r26.complete;
              r24 = r22[10];
              r23 = r22[12];
              r23 = Reflect.apply(r25, r26, [r24, r23]);
              r22 = r22[15];
              if (!r22) { block = 698; continue; }
              r22 = r1[6];
              r23 = r1[7];
              r25 = r23[0];
              r26 = H.globalValue("Date");
              r24 = r26.now;
              r24 = Reflect.apply(r24, r26, []);
              r25.lastRefreshDoneAt = r24;
              r24 = r23[0];
              r23 = r22[10];
              r23 = r23.epoch;
              r24.listDoneEpoch = r23;
              r22 = r22[12];
              if (!r22) { block = 624; continue; }
              r22 = r1[6];
              r23 = r1[7];
              r23 = r23.p;
              r24 = r23[0];
              r23 = r23[1];
              r23 = r23[10];
              r23 = Reflect.apply(r24, r20, [r23]);
              r23 = r23.reportResumeStage;
              r22 = r22[5];
              r22 = Reflect.apply(r23, r20, [r13, r20, r22]);
            case 624:
              handler = 2616;
              r22 = r1[7];
              r22 = r22[0];
              r22 = r22.snapshot;
              r22 = r22.drawerSyncState;
              if (!(r22 === r12)) { block = 698; continue; }
              r22 = r1[6];
              r23 = r1[7];
              r23 = r23[0];
              r23 = r23.snapshot;
              r23 = r23.syncedAt;
              r22 = r22[14];
              if (r23 === r22) { block = 698; continue; }
              r22 = r1[7];
              r23 = r22[0];
              r22 = r23.clearListRetry;
              r22 = Reflect.apply(r22, r23, []);
            case 698:
              handler = 2616;
              r22 = r1[6];
              r23 = r1[7];
              r23 = r23[0];
              r23 = r23.syncInFlight;
              r22 = r22[13];
              if (!(r23 === r22)) { block = 748; continue; }
              r22 = r1[7];
              r23 = r22[0];
              r23.syncInFlight = r16;
              r22 = r22[0];
              r22.syncForced = r19;
            case 748:
              handler = 2616;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 767:
              handler = 2616;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 776:
              handler = 2616;
              r23 = r1[6];
              r24 = r1[7];
              r22 = r1[8];
              r6 = r22;
              r1[9] = r21;
              r25 = r23[11];
              r25 = Reflect.apply(r25, r21, []);
              r23[15] = r25;
              r24 = r24[0];
              r27 = r24.listRefresh;
              r26 = r27.complete;
              r25 = r23[10];
              r24 = r23[12];
              r24 = Reflect.apply(r26, r27, [r25, r24]);
              r23 = r23[15];
              if (!r23) { block = 1027; continue; }
              r23 = r1[6];
              r24 = r1[7];
              r26 = r24[0];
              r27 = H.globalValue("Date");
              r25 = r27.now;
              r25 = Reflect.apply(r25, r27, []);
              r26.lastRefreshDoneAt = r25;
              r25 = r24[0];
              r24 = r23[10];
              r24 = r24.epoch;
              r25.listDoneEpoch = r24;
              r23 = r23[12];
              if (!r23) { block = 953; continue; }
              r23 = r1[6];
              r24 = r1[7];
              r24 = r24.p;
              r25 = r24[0];
              r24 = r24[1];
              r24 = r24[10];
              r24 = Reflect.apply(r25, r20, [r24]);
              r24 = r24.reportResumeStage;
              r23 = r23[5];
              r23 = Reflect.apply(r24, r20, [r13, r20, r23]);
            case 953:
              handler = 2616;
              r23 = r1[7];
              r23 = r23[0];
              r23 = r23.snapshot;
              r23 = r23.drawerSyncState;
              if (!(r23 === r12)) { block = 1027; continue; }
              r23 = r1[6];
              r24 = r1[7];
              r24 = r24[0];
              r24 = r24.snapshot;
              r24 = r24.syncedAt;
              r23 = r23[14];
              if (r24 === r23) { block = 1027; continue; }
              r23 = r1[7];
              r24 = r23[0];
              r23 = r24.clearListRetry;
              r23 = Reflect.apply(r23, r24, []);
            case 1027:
              handler = 2616;
              r23 = r1[6];
              r24 = r1[7];
              r24 = r24[0];
              r24 = r24.syncInFlight;
              r23 = r23[13];
              if (!(r24 === r23)) { block = 1077; continue; }
              r23 = r1[7];
              r24 = r23[0];
              r24.syncInFlight = r16;
              r23 = r23[0];
              r23.syncForced = r19;
            case 1077:
              handler = 2616;
              throw r22;
            case 1079:
              handler = 2616;
              if (r3 === r5) { block = 1109; continue; }
              if (!(r3 === r4)) { block = 1940; continue; }
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 1109:
              handler = 2616;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 1118:
              handler = 2616;
              if (r3 === r5) { block = 2392; continue; }
              if (r3 === r4) { block = 2373; continue; }
              r22 = r1[6];
              r22 = r22[4];
              r23 = r22.signal;
              r24 = r23 == r16;
              r22 = void 0;
              if (r24) { block = 1160; continue; }
              r22 = r23.aborted;
            case 1160:
              handler = 2616;
              if (r22) { block = 2354; continue; }
              r22 = r1[6];
              r22 = r22[4];
              r22 = r22.replace;
              if (!r22) { block = 1227; continue; }
              r22 = r1[7];
              r22 = r22[0];
              r22 = r22.api;
              r23 = r22.sessionsInFlight;
              r24 = r23 == r16;
              r22 = void 0;
              if (r24) { block = 1216; continue; }
              r22 = r23.fresh;
            case 1216:
              handler = 2616;
              if (!r22) { block = 1227; continue; }
              r22 = r1[6];
              r22[3] = r8;
            case 1227:
              handler = 2616;
              r22 = r1[6];
              r22 = r22[3];
              if (!r22) { block = 1262; continue; }
              r22 = r1[7];
              r22 = r22[0];
              r23 = r22.listRefresh;
              r22 = r23.requireFresh;
              r22 = Reflect.apply(r22, r23, []);
            case 1262:
              handler = 2616;
              r22 = r1[6];
              r22 = r22[4];
              r22 = r22.resumeGeneration;
              r1[5] = r22;
              if (!(r22 == r16)) { block = 1323; continue; }
              r22 = r1[7];
              r22 = r22.p;
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[10];
              r22 = Reflect.apply(r23, r20, [r22]);
              r22 = r22.resumeGeneration;
              r22 = Reflect.apply(r22, r20, []);
              r1[5] = r22;
            case 1323:
              handler = 2616;
              r24 = r1[6];
              r22 = r1[7];
              r23 = r1[5];
              r24[5] = r23;
              r22 = r22[0];
              r23 = r22.listRefresh;
              r22 = r23.canJoin;
              r22 = Reflect.apply(r22, r23, []);
              r23 = null;
              if (!r22) { block = 1378; continue; }
              r22 = r1[7];
              r22 = r22[0];
              r23 = r22.syncInFlight;
            case 1378:
              handler = 2616;
              r25 = r1[6];
              r22 = r1[7];
              r25[6] = r23;
              r23 = r22.p;
              r24 = r23[0];
              r23 = r23[1];
              r23 = r23[22];
              r23 = Reflect.apply(r24, r20, [r23]);
              r24 = r23.catchUpRefreshDecision;
              r23 = {force: null, fresh: null, hasInFlight: null, sinceLastDone: null};
              r26 = r25[1];
              r23.force = r26;
              r26 = r25[3];
              r23.fresh = r26;
              r25 = r25[6];
              r25 = r25 !== r16;
              r23.hasInFlight = r25;
              r22 = r22[0];
              r22 = r22.lastRefreshDoneAt;
              if (r22 > r21) { block = 1483; continue; }
              r22 = H.globalValue("Number");
              r25 = r22.POSITIVE_INFINITY;
              block = 1516; continue;
            case 1483:
              handler = 2616;
              r22 = r1[7];
              r27 = H.globalValue("Date");
              r26 = r27.now;
              r26 = Reflect.apply(r26, r27, []);
              r22 = r22[0];
              r22 = r22.lastRefreshDoneAt;
              r25 = r26 - r22;
            case 1516:
              handler = 2616;
              r22 = r1[6];
              r23.sinceLastDone = r25;
              r23 = Reflect.apply(r24, r20, [r23]);
              r22[7] = r23;
              r22 = r22[4];
              r22 = r22.replace;
              if (r22) { block = 1587; continue; }
              r22 = r1[6];
              r23 = r22[7];
              if (!(r23 === r10)) { block = 1587; continue; }
              r23 = r22[6];
              if (!r23) { block = 1587; continue; }
              r23 = r22[6];
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r23;
              return r22;
            case 1587:
              handler = 2616;
              r22 = r1[6];
              r22 = r22[4];
              r22 = r22.replace;
              if (r22) { block = 1763; continue; }
              r22 = r1[6];
              r22 = r22[7];
              if (!(r22 === r12)) { block = 1763; continue; }
              r22 = r1[7];
              r22 = r22[0];
              r22 = r22.snapshot;
              r22 = r22.drawerSyncState;
              if (!(r22 === r11)) { block = 1674; continue; }
              r22 = r1[7];
              r24 = r22[0];
              r23 = r24.update;
              r22 = {drawerSyncState: "settled"};
              r22 = Reflect.apply(r23, r24, [r22]);
            case 1674:
              handler = 2616;
              r22 = r1[7];
              r22 = r22[0];
              r22 = r22.snapshot;
              r22 = r22.drawerSyncState;
              if (!(r22 === r12)) { block = 1744; continue; }
              r22 = r1[6];
              r23 = r1[7];
              r23 = r23.p;
              r24 = r23[0];
              r23 = r23[1];
              r23 = r23[10];
              r23 = Reflect.apply(r24, r20, [r23]);
              r23 = r23.reportResumeStage;
              r22 = r22[5];
              r22 = Reflect.apply(r23, r20, [r13, r20, r22]);
            case 1744:
              handler = 2616;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r22 = {value: void 0, done: true};
              return r22;
            case 1763:
              handler = 2616;
              r22 = r1[6];
              r23 = r1[7];
              r23 = r23.p;
              r24 = r23[0];
              r23 = r23[1];
              r23 = r23[22];
              r23 = Reflect.apply(r24, r20, [r23]);
              r25 = r23.refreshPlan;
              r23 = r22[6];
              r24 = r22[1];
              r23 = r23 !== r16;
              r23 = Reflect.apply(r25, r20, [r23, r24]);
              r22[8] = r23;
              r22 = r22[4];
              r22 = r22.replace;
              if (r22) { block = 1874; continue; }
              r22 = r1[6];
              r23 = r22[6];
              if (!r23) { block = 1874; continue; }
              r23 = r22[8];
              if (!(r23 === r14)) { block = 1874; continue; }
              r23 = r22[6];
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r23;
              return r22;
            case 1874:
              handler = 2616;
              r22 = r1[6];
              r22 = r22[4];
              r22 = r22.replace;
              if (r22) { block = 1940; continue; }
              r22 = r1[6];
              r23 = r22[6];
              if (!r23) { block = 1940; continue; }
              r23 = r22[8];
              if (!(r23 === r15)) { block = 1940; continue; }
              r23 = r22[6];
              r1[10] = r4;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r23;
              return r22;
            case 1940:
              handler = 2616;
              r22 = r1[7];
              r22 = r22[0];
              r23 = r22.listRefresh;
              r22 = r23.canJoin;
              r22 = Reflect.apply(r22, r23, []);
              r23 = null;
              if (!r22) { block = 1983; continue; }
              r22 = r1[7];
              r22 = r22[0];
              r23 = r22.syncInFlight;
            case 1983:
              handler = 2616;
              r22 = r1[6];
              r22[9] = r23;
              r22 = r22[4];
              r22 = r22.replace;
              if (r22) { block = 2037; continue; }
              r22 = r1[6];
              r23 = r22[9];
              if (!r23) { block = 2037; continue; }
              r23 = r22[9];
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r23;
              return r22;
            case 2037:
              handler = 2616;
              r22 = r1[6];
              r23 = r1[7];
              r23 = r23[0];
              r26 = r23.listRefresh;
              r25 = r26.begin;
              r24 = r22[3];
              r23 = {};
              r29 = r22[4];
              r30 = r23;
              r27 = H.spread(r30, r29);
              r27 = r22[5];
              H.own(r23, "resumeGeneration", r27);
              r23 = Reflect.apply(r25, r26, [r24, r23]);
              r22[10] = r23;
              r23 = make37230(r22);
              r22[11] = r23;
              r23 = r22[10];
              r23 = r23.fresh;
              r22[3] = r23;
              r22[12] = r19;
              r22 = r22[0];
              if (r22) { block = 2189; continue; }
              r22 = r1[7];
              r22 = r22[0];
              r22 = r22.snapshot;
              r22 = r22.items;
              r22 = r22.length;
              if (!(r22 === r21)) { block = 2189; continue; }
              r22 = r1[7];
              r24 = r22[0];
              r23 = r24.update;
              r22 = {loading: true};
              r22 = Reflect.apply(r23, r24, [r22]);
            case 2189:
              handler = 2616;
              r23 = r1[6];
              r22 = r1[7];
              r26 = r22[0];
              r25 = r26.update;
              r24 = {syncing: true};
              r24 = Reflect.apply(r25, r26, [r24]);
              r25 = r22[0];
              r24 = r25.pruneOptimisticRunning;
              r24 = Reflect.apply(r24, r25, []);
              r24 = r22.p;
              r24 = r24[2];
              r25 = r24.default;
              r24 = make37231(r23);
              r24 = Reflect.apply(r25, r20, [r24]);
              r24 = Reflect.apply(r24, r20, []);
              r23[13] = r24;
              r25 = r22[0];
              r24 = r23[13];
              r25.syncInFlight = r24;
              r25 = r22[0];
              r24 = r23[1];
              r25.syncForced = r24;
              r22 = r22[0];
              r22 = r22.snapshot;
              r22 = r22.syncedAt;
              r23[14] = r22;
              r22 = r1[6];
              r1[9] = r5;
              r23 = r22[13];
              r1[10] = r17;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r23;
              return r22;
            case 2354:
              handler = 2616;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r22 = {value: void 0, done: true};
              return r22;
            case 2373:
              handler = 2616;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 2392:
              handler = 2616;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 2401:
              handler = 2616;
              if (r3 === r5) { block = 2607; continue; }
              if (r3 === r4) { block = 2588; continue; }
              r1[7] = r18;
              r22 = H.scope(r18);
              r1[6] = r22;
              r22[0] = r20;
              r22[1] = r20;
              r22[2] = r20;
              r22[3] = r20;
              r22[4] = r20;
              r23 = r1[0];
              if (!(r23 === r20)) { block = 2460; continue; }
              r23 = false;
            case 2460:
              handler = 2616;
              r22[0] = r23;
              r24 = r1[1];
              if (!(r24 === r20)) { block = 2474; continue; }
              r24 = false;
            case 2474:
              handler = 2616;
              r22[1] = r24;
              r23 = r1[2];
              if (!(r23 === r20)) { block = 2488; continue; }
              r23 = false;
            case 2488:
              handler = 2616;
              r22[2] = r23;
              r23 = r1[3];
              if (!(r23 === r20)) { block = 2503; continue; }
              r23 = r24;
            case 2503:
              handler = 2616;
              r22[3] = r23;
              r23 = r1[4];
              if (!(r23 === r20)) { block = 2517; continue; }
              r23 = {};
            case 2517:
              handler = 2616;
              r22[4] = r23;
              r22[5] = r20;
              r22[6] = r20;
              r22[7] = r20;
              r22[8] = r20;
              r22[9] = r20;
              r22[10] = r20;
              r22[11] = r20;
              r22[12] = r20;
              r22[13] = r20;
              r22[14] = r20;
              r22[15] = r20;
              r1[10] = r5;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r22 = {value: void 0, done: false};
              return r22;
            case 2588:
              handler = 2616;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 2607:
              handler = 2616;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 2616:
              handler = -1;
              r22 = caught;
              r6 = r22;
              r1[8] = r22;
              r22 = r1[9];
              if (r21 === r22) { block = 2642; continue; }
              r1[10] = r7;
              block = 88; continue;
            case 2642:
              handler = -1;
              r2 = r7;
              r1[11] = r7;
              throw r6;
            case 2651:
              handler = -1;
              if (r3 === r5) { block = 2683; continue; }
              if (r3 === r4) { block = 2671; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 2671:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 2683:
              handler = -1;
              throw r0;
            case 2685:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[11] = r0;
              r30 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r30);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33400 · isOpen
  function make33400(env) {
    return H.capture(function isOpen(arg1) {
      "use strict";
      const value = env[0];
      const get_openSessionId = value.openSessionId;
      return get_openSessionId === arg1;
    }, env);
  }

  // F33401 · ?anon_0_
  function make33401(env) {
    return H.capture(function fn33401() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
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
              if (r0 === r4) { block = 452; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = void 0;
              r9 = env.p;
              r8 = null;
              if (r6 === r7) { block = 418; continue; }
            case 51:
              handler = 390;
              r2 = r4;
              r1[0] = r4;
              r6 = r1[1];
              if (r11 === r6) { block = 139; continue; }
              if (r5 === r6) { block = 116; continue; }
              if (r3 === r5) { block = 107; continue; }
              if (r3 === r4) { block = 84; continue; }
              r1[2] = r11;
              block = 120; continue;
            case 84:
              handler = 390;
              r1[2] = r11;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 107:
              handler = 390;
              r2 = r7;
              r1[0] = r7;
              throw r0;
            case 116:
              handler = 390;
              r1[2] = r11;
            case 120:
              handler = 390;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 139:
              handler = 390;
              if (r3 === r5) { block = 381; continue; }
              if (r3 === r4) { block = 362; continue; }
              r6 = r9[0];
              r12 = r6.signal;
              r13 = r12 == r8;
              r6 = void 0;
              if (r13) { block = 177; continue; }
              r6 = r12.aborted;
            case 177:
              handler = 390;
              if (r6) { block = 343; continue; }
              r1[2] = r5;
              r6 = r9.p;
              r12 = r6[0];
              r6 = r6[1];
              r6 = r6[37];
              r6 = Reflect.apply(r12, r10, [r6]);
              r12 = r6.mergeSettledLogsOnResume;
              r6 = {session: null, sessionIds: null, messages: null, isArchived: null};
              r13 = r9[1];
              r14 = r13.api;
              r14 = r14.session;
              r6.session = r14;
              r14 = r13.snapshot;
              r16 = r14.items;
              r15 = r16.map;
              r14 = make37232(r10);
              r14 = Reflect.apply(r15, r16, [r14]);
              r6.sessionIds = r14;
              r14 = r13.api;
              r15 = r14.messages;
              r14 = r15.bind;
              r13 = r13.api;
              r13 = Reflect.apply(r14, r15, [r13]);
              r6.messages = r13;
              r13 = make37233(r9);
              r6.isArchived = r13;
              r12 = Reflect.apply(r12, r10, [r6]);
              r1[1] = r4;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 343:
              handler = 390;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 362:
              handler = 390;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 381:
              handler = 390;
              r2 = r7;
              r1[0] = r7;
              throw r0;
            case 390:
              handler = -1;
              r6 = caught;
              r12 = r1[2];
              if (r11 === r12) { block = 409; continue; }
              r1[1] = r5;
              block = 51; continue;
            case 409:
              handler = -1;
              r2 = r7;
              r1[0] = r7;
              throw r6;
            case 418:
              handler = -1;
              if (r3 === r5) { block = 450; continue; }
              if (r3 === r4) { block = 438; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 438:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 450:
              handler = -1;
              throw r0;
            case 452:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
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

  // F33402 · ?anon_0_
  function make33402(env) {
    return H.capture(function fn33402() {
      "use strict";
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
              if (r0 === r4) { block = 519; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r12 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = void 0;
              r9 = env.p;
              r8 = null;
              if (r12 === r7) { block = 485; continue; }
            case 51:
              handler = 450;
              r2 = r4;
              r1[5] = r4;
              r12 = r1[4];
              if (r11 === r12) { block = 275; continue; }
              if (r5 === r12) { block = 222; continue; }
              if (r3 === r5) { block = 213; continue; }
              if (r3 === r4) { block = 150; continue; }
              r1[3] = r11;
              r12 = r1[0];
              r13 = r1[1];
              r13 = r13[0];
              r13 = r13.hydrationInFlight;
              r12 = r12[0];
              if (!(r13 === r12)) { block = 131; continue; }
              r12 = r1[1];
              r12 = r12[0];
              r12.hydrationInFlight = r8;
            case 131:
              handler = 450;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r12 = {value: void 0, done: true};
              return r12;
            case 150:
              handler = 450;
              r1[3] = r11;
              r12 = r1[0];
              r13 = r1[1];
              r13 = r13[0];
              r13 = r13.hydrationInFlight;
              r12 = r12[0];
              if (!(r13 === r12)) { block = 194; continue; }
              r12 = r1[1];
              r12 = r12[0];
              r12.hydrationInFlight = r8;
            case 194:
              handler = 450;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 213:
              handler = 450;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 222:
              handler = 450;
              r13 = r1[0];
              r14 = r1[1];
              r12 = r1[2];
              r6 = r12;
              r1[3] = r11;
              r14 = r14[0];
              r14 = r14.hydrationInFlight;
              r13 = r13[0];
              if (!(r14 === r13)) { block = 273; continue; }
              r13 = r1[1];
              r13 = r13[0];
              r13.hydrationInFlight = r8;
            case 273:
              handler = 450;
              throw r12;
            case 275:
              handler = 450;
              if (r3 === r5) { block = 441; continue; }
              if (r3 === r4) { block = 422; continue; }
              r1[1] = r9;
              r12 = H.scope(r9);
              r1[0] = r12;
              r12[0] = r10;
              r13 = r9[0];
              r13 = r13.hydrationInFlight;
              if (r13) { block = 393; continue; }
              r13 = r9.p;
              r13 = r13[2];
              r14 = r13.default;
              r13 = make37234(r12);
              r13 = Reflect.apply(r14, r10, [r13]);
              r13 = Reflect.apply(r13, r10, []);
              r12[0] = r13;
              r12 = r9[0];
              r12.hydrationInFlight = r13;
              r1[3] = r5;
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r12 = {value: null, done: false};
              r12.value = r13;
              return r12;
            case 393:
              handler = 450;
              r12 = r9[0];
              r13 = r12.hydrationInFlight;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r13;
              return r12;
            case 422:
              handler = 450;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 441:
              handler = 450;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 450:
              handler = -1;
              r12 = caught;
              r6 = r12;
              r1[2] = r12;
              r12 = r1[3];
              if (r11 === r12) { block = 476; continue; }
              r1[4] = r5;
              block = 51; continue;
            case 476:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 485:
              handler = -1;
              if (r3 === r5) { block = 517; continue; }
              if (r3 === r4) { block = 505; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 505:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 517:
              handler = -1;
              throw r0;
            case 519:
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

  // F37222
  function make37222(env) {
    return H.capture(function fn37222(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make38507(scope));
    }, env);
  }

  // F37223
  function make37223(env) {
    return H.capture(function fn37223(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = this;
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

  // F37224
  function make37224(env) {
    return H.capture(function fn37224(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      return H.generator(make38508(scope));
    }, env);
  }

  // F37225
  function make37225(env) {
    return H.capture(function fn37225(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = this;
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

  // F37226 · ?anon_0_
  function make37226(env) {
    return H.capture(function fn37226() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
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
              if (r0 === r4) { block = 420; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r11 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = void 0;
              r8 = env.p;
              if (r11 === r7) { block = 386; continue; }
            case 49:
              handler = 338;
              r2 = r4;
              r1[7] = r4;
              r11 = r1[6];
              if (r10 === r11) { block = 155; continue; }
              if (r5 === r11) { block = 135; continue; }
              if (r4 === r11) { block = 125; continue; }
              if (r3 === r5) { block = 116; continue; }
              if (r3 === r4) { block = 86; continue; }
              r1[5] = r5;
              block = 129; continue;
            case 86:
              handler = 338;
              r1[5] = r10;
              r11 = r1[0];
              H.close(r11, false);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r11 = {value: null, done: true};
              r11.value = r0;
              return r11;
            case 116:
              handler = 338;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 125:
              handler = 338;
              r1[5] = r5;
            case 129:
              handler = 338;
              r1[5] = r10;
              block = 209; continue;
            case 135:
              handler = 338;
              r11 = r1[4];
              r6 = r11;
              r1[5] = r10;
              r12 = r1[0];
              H.close(r12, true);
              throw r11;
            case 155:
              handler = 338;
              if (r3 === r5) { block = 329; continue; }
              if (r3 === r4) { block = 310; continue; }
              r1[3] = r8;
              r11 = H.scope(null);
              r1[2] = r11;
              r11[0] = r9;
              r11 = r8[0];
              r1[1] = r11;
              r12 = r11;
              r11 = H.begin(r12);
              r1[1] = r12;
              r1[0] = r11;
            case 209:
              handler = 338;
              r12 = r1[1];
              r11 = r1[0];
              step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
              r1[0] = r11;
              if (r11 === r9) { block = 291; continue; }
              r11 = r1[2];
              r11[0] = r12;
              r12 = r1[3];
              r1[5] = r4;
              r13 = r12[1];
              r12 = r13.ackSessionRead;
              r11 = r11[0];
              r12 = Reflect.apply(r12, r13, [r11]);
              r1[6] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r11 = {value: null, done: false};
              r11.value = r12;
              return r11;
            case 291:
              handler = 338;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r11 = {value: void 0, done: true};
              return r11;
            case 310:
              handler = 338;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r11 = {value: null, done: true};
              r11.value = r0;
              return r11;
            case 329:
              handler = 338;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 338:
              handler = -1;
              r11 = caught;
              r6 = r11;
              r1[4] = r11;
              r11 = r1[5];
              if (r10 === r11) { block = 377; continue; }
              if (r5 === r11) { block = 368; continue; }
              r1[6] = r4;
              block = 49; continue;
            case 368:
              handler = -1;
              r1[6] = r5;
              block = 49; continue;
            case 377:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 386:
              handler = -1;
              if (r3 === r5) { block = 418; continue; }
              if (r3 === r4) { block = 406; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 406:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 418:
              handler = -1;
              throw r0;
            case 420:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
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

  // F37227 · ?anon_0_
  function make37227(env) {
    return H.capture(function fn37227() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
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
              if (r0 === r4) { block = 658; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 621; continue; }
              handler = 610;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 253; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 610;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 610;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 121:
              handler = 610;
              if (r3 === r5) { block = 244; continue; }
              if (r3 === r4) { block = 225; continue; }
              r5 = r1[1];
              r7 = r5[1];
              r5 = r5[0];
              r5 = r5.signalEpoch;
              if (!(r7 === r5)) { block = 206; continue; }
              r5 = r1[1];
              r5 = r5[0];
              r7 = r5.listRefresh;
              r5 = r7.canJoin;
              r5 = Reflect.apply(r5, r7, []);
              if (!r5) { block = 332; continue; }
              r5 = r1[1];
              r5 = r5[0];
              r5 = r5.syncInFlight;
              if (r5) { block = 526; continue; }
              block = 332; continue;
            case 206:
              handler = 610;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 225:
              handler = 610;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 244:
              handler = 610;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 253:
              handler = 610;
              r5 = 1;
              if (r3 === r5) { block = 601; continue; }
              if (r3 === r4) { block = 582; continue; }
              r5 = env.p;
              r1[1] = r5;
              r8 = H.scope(null);
              r1[0] = r8;
              r7 = void 0;
              r8[0] = r7;
              r7 = r5[0];
              r8 = r7.listRefresh;
              r7 = r8.canJoin;
              r7 = Reflect.apply(r7, r8, []);
              if (!r7) { block = 332; continue; }
              r5 = r5[0];
              r5 = r5.syncInFlight;
              if (r5) { block = 526; continue; }
            case 332:
              handler = 610;
              r5 = r1[1];
              r7 = r5[1];
              r5 = r5[0];
              r5 = r5.signalEpoch;
              if (!(r7 === r5)) { block = 507; continue; }
              r5 = r1[1];
              r5 = r5[0];
              r5 = r5.suspended;
              if (r5) { block = 507; continue; }
              r5 = r1[1];
              r5 = r5[0];
              r7 = r5.appState;
              r5 = "active";
              if (!(r7 === r5)) { block = 507; continue; }
              r5 = r1[1];
              r7 = r5[0];
              r7 = r7.signalVersion;
              r5[2] = r7;
              r7 = r5[0];
              r5 = r7.signalCaughtUp;
              r5 = Reflect.apply(r5, r7, []);
              if (r5) { block = 488; continue; }
              r5 = r1[1];
              r9 = r5[0];
              r8 = r9.refresh;
              r7 = false;
              r5 = true;
              r7 = Reflect.apply(r8, r9, [r5, r7]);
              r1[2] = r4;
              r5 = 1;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 488:
              handler = 610;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 507:
              handler = 610;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 526:
              handler = 610;
              r5 = r1[0];
              r7 = r1[1];
              r7 = r7[0];
              r7 = r7.syncInFlight;
              r5[0] = r7;
              r7 = r5[0];
              r5 = 1;
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 582:
              handler = 610;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 601:
              handler = 610;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 610:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 621:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 656; continue; }
              if (r3 === r4) { block = 644; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 644:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 656:
              handler = -1;
              throw r0;
            case 658:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r11 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r11);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37228
  function make37228(env) {
    return H.capture(function fn37228(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make38509(scope));
    }, env);
  }

  // F37229
  function make37229(env) {
    return H.capture(function fn37229(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = this;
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

  // F37230 · current
  function make37230(env) {
    return H.capture(function current() {
      "use strict";
      const get_p = env.p;
      const value = get_p[0];
      const get_listRefresh = value.listRefresh;
      const get_isCurrent = get_listRefresh.isCurrent;
      const value2 = env[10];
      return Reflect.apply(get_isCurrent, get_listRefresh, [value2]);
    }, env);
  }

  // F37231
  function make37231(env) {
    return H.capture(function fn37231() {
      "use strict";
      const scope = H.scope(env);
      scope[42] = 0;
      scope[43] = 0;
      scope[40] = 0;
      return H.generator(make38510(scope));
    }, env);
  }

  // F37232
  function make37232(env) {
    return H.capture(function fn37232(arg1) {
      "use strict";
      return arg1.sessionId;
    }, env);
  }

  // F37233 · isArchived
  function make37233(env) {
    return H.capture(function isArchived(arg1) {
      "use strict";
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[38];
      const value4 = value(value3);
      const get_isConversationSessionArchived = value4.isConversationSessionArchived;
      const value5 = env[1];
      const get_api = value5.api;
      const get_session = get_api.session;
      return get_isConversationSessionArchived(get_session, arg1);
    }, env);
  }

  // F37234
  function make37234(env) {
    return H.capture(function fn37234() {
      "use strict";
      const scope = H.scope(env);
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make38511(scope));
    }, env);
  }

  // F38507 · ?anon_0_
  function make38507(env) {
    return H.capture(function fn38507(arg1) {
      "use strict";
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
              if (r0 === r4) { block = 949; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r15 = r2;
              r7 = 3;
              r5 = 1;
              r14 = 0;
              r13 = globalThis;
              r12 = env.p;
              r11 = r12.p;
              r10 = void 0;
              r9 = r12.p.p;
              r8 = null;
              if (r15 === r7) { block = 915; continue; }
            case 61:
              handler = 880;
              r2 = r4;
              r1[6] = r4;
              r15 = r1[5];
              if (r14 === r15) { block = 534; continue; }
              if (r5 === r15) { block = 399; continue; }
              if (r3 === r5) { block = 390; continue; }
              if (r3 === r4) { block = 245; continue; }
              r1[4] = r14;
              r15 = r1[1];
              r16 = r1[2];
              r16 = r16.p;
              r16 = r16[0];
              r18 = r16.readAcks;
              r17 = r18.get;
              r16 = r15[0];
              r16 = Reflect.apply(r17, r18, [r16]);
              r15[2] = r16;
              r15 = r15[2];
              r17 = r15 == r8;
              r16 = void 0;
              if (r17) { block = 162; continue; }
              r16 = r15.pending;
            case 162:
              handler = 880;
              r19 = r1[1];
              r15 = r19[1];
              if (!(r16 === r15)) { block = 226; continue; }
              r15 = r1[2];
              r15 = r15.p;
              r15 = r15[0];
              r18 = r15.readAcks;
              r17 = r18.set;
              r16 = r19[0];
              r15 = {at: null};
              r19 = r19[2];
              r19 = r19.at;
              r15.at = r19;
              r15 = Reflect.apply(r17, r18, [r16, r15]);
            case 226:
              handler = 880;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 245:
              handler = 880;
              r1[4] = r14;
              r15 = r1[1];
              r16 = r1[2];
              r16 = r16.p;
              r16 = r16[0];
              r18 = r16.readAcks;
              r17 = r18.get;
              r16 = r15[0];
              r16 = Reflect.apply(r17, r18, [r16]);
              r15[2] = r16;
              r15 = r15[2];
              r17 = r15 == r8;
              r16 = void 0;
              if (r17) { block = 307; continue; }
              r16 = r15.pending;
            case 307:
              handler = 880;
              r19 = r1[1];
              r15 = r19[1];
              if (!(r16 === r15)) { block = 371; continue; }
              r15 = r1[2];
              r15 = r15.p;
              r15 = r15[0];
              r18 = r15.readAcks;
              r17 = r18.set;
              r16 = r19[0];
              r15 = {at: null};
              r19 = r19[2];
              r19 = r19.at;
              r15.at = r19;
              r15 = Reflect.apply(r17, r18, [r16, r15]);
            case 371:
              handler = 880;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 390:
              handler = 880;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 399:
              handler = 880;
              r16 = r1[1];
              r17 = r1[2];
              r15 = r1[3];
              r6 = r15;
              r1[4] = r14;
              r17 = r17.p;
              r17 = r17[0];
              r19 = r17.readAcks;
              r18 = r19.get;
              r17 = r16[0];
              r17 = Reflect.apply(r18, r19, [r17]);
              r16[2] = r17;
              r16 = r16[2];
              r18 = r16 == r8;
              r17 = void 0;
              if (r18) { block = 468; continue; }
              r17 = r16.pending;
            case 468:
              handler = 880;
              r20 = r1[1];
              r16 = r20[1];
              if (!(r17 === r16)) { block = 532; continue; }
              r16 = r1[2];
              r16 = r16.p;
              r16 = r16[0];
              r19 = r16.readAcks;
              r18 = r19.set;
              r17 = r20[0];
              r16 = {at: null};
              r20 = r20[2];
              r20 = r20.at;
              r16.at = r20;
              r16 = Reflect.apply(r18, r19, [r17, r16]);
            case 532:
              handler = 880;
              throw r15;
            case 534:
              handler = 880;
              if (r3 === r5) { block = 871; continue; }
              if (r3 === r4) { block = 852; continue; }
              r1[2] = r12;
              r16 = H.scope(r11);
              r1[1] = r16;
              r20 = r1[0];
              r16[0] = r20;
              r16[1] = r10;
              r16[2] = r10;
              r17 = r9[0];
              r15 = r9[1];
              r15 = r15[18];
              r15 = Reflect.apply(r17, r10, [r15]);
              r15 = r15.isLocalPendingSessionId;
              r15 = Reflect.apply(r15, r10, [r20]);
              if (r15) { block = 833; continue; }
              r15 = r11[0];
              r17 = r15.readAcks;
              r15 = r17.get;
              r15 = Reflect.apply(r15, r17, [r20]);
              if (!r15) { block = 679; continue; }
              r17 = r15.pending;
              if (r17) { block = 809; continue; }
              r18 = H.globalValue("Date");
              r17 = r18.now;
              r18 = Reflect.apply(r17, r18, []);
              r17 = r15.at;
              r18 = r18 - r17;
              r17 = r9[14];
              if (r18 < r17) { block = 790; continue; }
            case 679:
              handler = 880;
              r17 = r11[0];
              r18 = r17.api;
              r17 = r18.markSessionRead;
              r21 = Reflect.apply(r17, r18, [r20]);
              r19 = r21.then;
              r18 = make39014(r16);
              r17 = make39013(r16);
              r17 = Reflect.apply(r19, r21, [r17, r18]);
              r16[1] = r17;
              r16 = r11[0];
              r19 = r16.readAcks;
              r18 = r19.set;
              r16 = {at: 0, pending: null};
              r16.pending = r17;
              r16 = Reflect.apply(r18, r19, [r20, r16]);
              r1[4] = r5;
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 790:
              handler = 880;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r16 = {value: void 0, done: true};
              return r16;
            case 809:
              handler = 880;
              r16 = r15.pending;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r16;
              return r15;
            case 833:
              handler = 880;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 852:
              handler = 880;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 871:
              handler = 880;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 880:
              handler = -1;
              r15 = caught;
              r6 = r15;
              r1[3] = r15;
              r15 = r1[4];
              if (r14 === r15) { block = 906; continue; }
              r1[5] = r5;
              block = 61; continue;
            case 906:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 915:
              handler = -1;
              if (r3 === r5) { block = 947; continue; }
              if (r3 === r4) { block = 935; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 935:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 947:
              handler = -1;
              throw r0;
            case 949:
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

  // F38508 · ?anon_0_
  function make38508(env) {
    return H.capture(function fn38508(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[1];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 265; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 228; continue; }
              handler = 217;
              r2 = r4;
              r1[1] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 217;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 217;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 114:
              handler = 217;
              r5 = 1;
              if (r3 === r5) { block = 208; continue; }
              if (r3 === r4) { block = 189; continue; }
              r9 = r1[0];
              r7 = env.p;
              r7 = r7.p;
              r8 = r7[0];
              r7 = r8.markSessionReadOptimistic;
              r7 = Reflect.apply(r7, r8, [r9]);
              r7 = r8.ackSessionRead;
              r7 = Reflect.apply(r7, r8, [r9]);
              r1[2] = r5;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 189:
              handler = 217;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 208:
              handler = 217;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 217:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 228:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 263; continue; }
              if (r3 === r4) { block = 251; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 251:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 263:
              handler = -1;
              throw r0;
            case 265:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
              r10 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r10);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38509 · ?anon_0_
  function make38509(env) {
    return H.capture(function fn38509(arg1) {
      "use strict";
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
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1043; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 1006; continue; }
              handler = 995;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r13 = 0;
              if (r13 === r7) { block = 425; continue; }
              r5 = 1;
              if (r5 === r7) { block = 334; continue; }
              if (r4 === r7) { block = 112; continue; }
              if (r3 === r5) { block = 103; continue; }
              if (!(r3 === r4)) { block = 219; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 103:
              handler = 995;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 112:
              handler = 995;
              if (r3 === r5) { block = 325; continue; }
              if (r3 === r4) { block = 306; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r8 = r8.p;
              r8 = r8[0];
              r8 = r8.listResumeGeneration;
              r7 = r7[0];
              r7 = r7.generation;
              if (!(r8 === r7)) { block = 287; continue; }
              r7 = r1[1];
              r7 = r7[0];
              r8 = r7.signal;
              r7 = null;
              r9 = r8 == r7;
              r7 = void 0;
              if (r9) { block = 195; continue; }
              r7 = r8.aborted;
            case 195:
              handler = 995;
              if (r7) { block = 287; continue; }
              r7 = r1[2];
              r7 = r7.p;
              r7 = r7[0];
              r7 = r7.syncInFlight;
              if (r7) { block = 242; continue; }
            case 219:
              handler = 995;
              r7 = r1[2];
              r7 = r7.p;
              r7 = r7[0];
              r7 = r7.syncInFlight;
              if (r7) { block = 342; continue; }
              block = 287; continue;
            case 242:
              handler = 995;
              r7 = r1[2];
              r7 = r7.p;
              r7 = r7[0];
              r8 = r7.syncInFlight;
              r1[3] = r6;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 287:
              handler = 995;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 306:
              handler = 995;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 325:
              handler = 995;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 334:
              handler = 995;
              if (r3 === r5) { block = 416; continue; }
              if (r3 === r4) { block = 397; continue; }
            case 342:
              handler = 995;
              r7 = r1[2];
              r7 = r7.p;
              r7 = r7[0];
              r8 = r7.listRefresh;
              r7 = r8.drain;
              r7 = Reflect.apply(r7, r8, []);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 397:
              handler = 995;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 416:
              handler = 995;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 425:
              handler = 995;
              r5 = 1;
              if (r3 === r5) { block = 986; continue; }
              if (r3 === r4) { block = 967; continue; }
              r11 = env.p;
              r1[2] = r11;
              r8 = r11.p;
              r19 = H.scope(r8);
              r1[1] = r19;
              r7 = r1[0];
              r19[0] = r7;
              r12 = void 0;
              r19[1] = r12;
              r10 = r7.signal;
              r14 = null;
              r15 = r10 == r14;
              r9 = void 0;
              if (r15) { block = 500; continue; }
              r9 = r10.aborted;
            case 500:
              handler = 995;
              if (r9) { block = 948; continue; }
              r9 = r8[0];
              r10 = r9.listResumeGeneration;
              r9 = r7.generation;
              r16 = r8[0];
              r15 = r7.generation;
              r16.listResumeGeneration = r15;
              r16 = r8[0];
              r15 = "active";
              r16.appState = r15;
              r16 = r8[0];
              r15 = r16.mergeNativeSettledLogs;
              r15 = Reflect.apply(r15, r16, [r7]);
              r16 = r8[0];
              r15 = r16.cancelRecoveryWatchdog;
              r15 = Reflect.apply(r15, r16, []);
              r15 = r8[0];
              r15 = r15.listDoneEpoch;
              r19[1] = r15;
              r17 = r8[0];
              r11 = r11.p.p;
              r15 = r11[0];
              r11 = r11[1];
              r16 = r11[10];
              r16 = Reflect.apply(r15, r12, [r16]);
              r18 = r16.armRecoveryRetry;
              r16 = {label: "session-list", landed: null, retry: null};
              r20 = make39015(r19);
              r16.landed = r20;
              r19 = make39016(r19);
              r16.retry = r19;
              r16 = Reflect.apply(r18, r12, [r16]);
              r17.recoveryWatchdog = r16;
              r17 = r7.kind;
              r16 = "long";
              if (r17 === r16) { block = 689; continue; }
              r16 = r7.manual;
              if (!r16) { block = 733; continue; }
            case 689:
              handler = 995;
              r11 = r11[11];
              r11 = Reflect.apply(r15, r12, [r11]);
              r11 = r11.hasNativeRecovery;
              r11 = Reflect.apply(r11, r12, []);
              if (r11) { block = 733; continue; }
              r11 = r8[0];
              r15 = r11.api;
              r12 = r15.resetRouteWindows;
              r11 = true;
              r11 = Reflect.apply(r12, r15, [r11]);
            case 733:
              handler = 995;
              r11 = r7.manual;
              if (!r11) { block = 756; continue; }
              r12 = r8[0];
              r11 = r12.closeDeviceSignal;
              r11 = Reflect.apply(r11, r12, []);
            case 756:
              handler = 995;
              r11 = r8[0];
              r11 = r11.suspended;
              if (!r11) { block = 783; continue; }
              r12 = r8[0];
              r11 = r12.resume;
              r11 = Reflect.apply(r11, r12, []);
            case 783:
              handler = 995;
              r11 = r8[0];
              r15 = r11.api;
              r12 = r15.discoverLan;
              r11 = true;
              r12 = Reflect.apply(r12, r15, [r11]);
              r12 = r7.manual;
              if (!r12) { block = 824; continue; }
              r12 = r8[0];
              r12.lastRefreshDoneAt = r13;
            case 824:
              handler = 995;
              r13 = r8[0];
              r12 = r13.openDeviceSignal;
              r12 = Reflect.apply(r12, r13, []);
              r13 = r8[0];
              r12 = r13.restartPolling;
              if (r12 == r14) { block = 856; continue; }
              r12 = Reflect.apply(r12, r13, []);
            case 856:
              handler = 995;
              r12 = r10 !== r9;
              r10 = r8[0];
              r9 = r10.refresh;
              r8 = {replace: null, signal: null, resumeGeneration: null};
              r8.replace = r12;
              r12 = r7.signal;
              r8.signal = r12;
              r7 = r7.generation;
              r8.resumeGeneration = r7;
              r26 = r10;
              r25 = true;
              r24 = true;
              r23 = false;
              r22 = false;
              r21 = r8;
              r7 = Reflect.apply(r9, r26, [r25, r24, r23, r22, r21]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 948:
              handler = 995;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 967:
              handler = 995;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 986:
              handler = 995;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 995:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 1006:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 1041; continue; }
              if (r3 === r4) { block = 1029; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1029:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1041:
              handler = -1;
              throw r0;
            case 1043:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F38510 · ?anon_0_
  function make38510(env) {
    return H.capture(function fn38510() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[43];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 8725; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r45 = r2;
              r43 = 3;
              r42 = 20;
              r5 = 1;
              r41 = 4;
              r40 = 5;
              r39 = 6;
              r38 = 7;
              r37 = 8;
              r36 = 9;
              r35 = 10;
              r34 = 11;
              r33 = 12;
              r32 = 13;
              r31 = 14;
              r30 = 15;
              r29 = 17;
              r28 = 18;
              r27 = 0;
              r26 = void 0;
              r25 = env.p;
              r24 = true;
              r23 = false;
              r22 = "err.sync.emptyList";
              r21 = 21;
              r20 = globalThis;
              r19 = "settled";
              r18 = "waiting";
              r17 = 19;
              r16 = "iterator.next() did not return an object";
              r15 = 16;
              r14 = Symbol;
              r13 = "iterator is not an object";
              r12 = "hold";
              r11 = "g";
              r10 = "";
              r9 = "iterator.return() did not return an object";
              r8 = "return";
              r7 = "iterator.throw() did not return an object";
              r6 = "throw";
              if (r45 === r43) { block = 8691; continue; }
            case 170:
              handler = 8495;
              r2 = r4;
              r1[43] = r4;
              r45 = r1[42];
              switch (r45) {
                case 0: block = 7906; break;
                case 1: block = 7518; break;
                case 2: block = 1069; break;
                case 3: block = 1049; break;
                case 4: block = 1029; break;
                case 5: block = 1009; break;
                case 6: block = 989; break;
                case 7: block = 969; break;
                case 8: block = 949; break;
                case 9: block = 929; break;
                case 10: block = 909; break;
                case 11: block = 889; break;
                case 12: block = 869; break;
                case 13: block = 849; break;
                case 14: block = 829; break;
                case 15: block = 809; break;
                case 16: block = 629; break;
                case 17: block = 514; break;
                case 18: block = 494; break;
                case 19: block = 314; break;
                case 20: block = 199; break;
                default: block = 8353;
              }
              continue;
            case 199:
              handler = 8495;
              r57 = r1[35];
              r47 = r1[41];
              r44 = r47;
              r1[40] = r15;
              r56 = r6;
              r46 = H.method(r57, r56);
              if (r46 === r26) { block = 274; continue; }
              r45 = r1[35];
              r45 = Reflect.apply(r46, r45, [r47]);
              r57 = r45;
              r56 = r7;
              r46 = H.verify(r57, r56);
              r46 = r45.done;
              if (r46) { block = 265; continue; }
              r1[42] = r17;
              r2 = r5;
              r1[43] = r5;
              handler = -1;
              return r45;
            case 265:
              handler = 8495;
              r1[33] = r45;
              block = 5647; continue;
            case 274:
              handler = 8495;
              r57 = r1[35];
              r56 = r8;
              r46 = H.method(r57, r56);
              if (r46 === r26) { block = 304; continue; }
              r45 = r1[35];
              r57 = Reflect.apply(r46, r45, []);
              r56 = r9;
              r45 = H.verify(r57, r56);
            case 304:
              handler = 8495;
              r57 = "yield* delegate must have a .throw() method";
              r45 = H.invalid(r57);
            case 314:
              handler = 8495;
              r1[40] = r29;
              if (r3 === r5) { block = 485; continue; }
              r1[32] = r0;
              if (r3 === r4) { block = 345; continue; }
              r1[40] = r15;
              r47 = r0;
              block = 5599; continue;
            case 345:
              handler = 8495;
              r1[32] = r0;
              r1[40] = r15;
              r57 = r1[35];
              r56 = r8;
              r48 = H.method(r57, r56);
              if (r48 === r26) { block = 451; continue; }
              r46 = r1[35];
              r45 = r1[32];
              r45 = Reflect.apply(r48, r46, [r45]);
              r57 = r45;
              r56 = r9;
              r46 = H.verify(r57, r56);
              r46 = r45.done;
              if (r46) { block = 412; continue; }
              r1[42] = r17;
              r2 = r5;
              r1[43] = r5;
              handler = -1;
              return r45;
            case 412:
              handler = 8495;
              r46 = r45.value;
              r1[40] = r5;
              r45 = r1[28];
              H.close(r45, false);
              r1[40] = r27;
              r2 = r43;
              r1[43] = r43;
              handler = -1;
              r45 = {value: null, done: true};
              r45.value = r46;
              return r45;
            case 451:
              handler = 8495;
              r1[40] = r5;
              r45 = r1[28];
              H.close(r45, false);
              r1[40] = r27;
              r2 = r43;
              r1[43] = r43;
              handler = -1;
              r45 = {value: null, done: true};
              r45.value = r0;
              return r45;
            case 485:
              handler = 8495;
              r2 = r43;
              r1[43] = r43;
              throw r0;
            case 494:
              handler = 8495;
              r45 = r1[41];
              r44 = r45;
              r1[40] = r5;
              r46 = r1[28];
              H.close(r46, true);
              throw r45;
            case 514:
              handler = 8495;
              r57 = r1[37];
              r48 = r1[41];
              r44 = r48;
              r1[40] = r31;
              r56 = r6;
              r46 = H.method(r57, r56);
              if (r46 === r26) { block = 589; continue; }
              r45 = r1[37];
              r45 = Reflect.apply(r46, r45, [r48]);
              r57 = r45;
              r56 = r7;
              r46 = H.verify(r57, r56);
              r46 = r45.done;
              if (r46) { block = 580; continue; }
              r1[42] = r15;
              r2 = r5;
              r1[43] = r5;
              handler = -1;
              return r45;
            case 580:
              handler = 8495;
              r1[31] = r45;
              block = 5432; continue;
            case 589:
              handler = 8495;
              r57 = r1[37];
              r56 = r8;
              r46 = H.method(r57, r56);
              if (r46 === r26) { block = 619; continue; }
              r45 = r1[37];
              r57 = Reflect.apply(r46, r45, []);
              r56 = r9;
              r45 = H.verify(r57, r56);
            case 619:
              handler = 8495;
              r57 = "yield* delegate must have a .throw() method";
              r45 = H.invalid(r57);
            case 629:
              handler = 8495;
              r1[40] = r30;
              if (r3 === r5) { block = 800; continue; }
              r1[30] = r0;
              if (r3 === r4) { block = 660; continue; }
              r1[40] = r31;
              r48 = r0;
              block = 5384; continue;
            case 660:
              handler = 8495;
              r1[30] = r0;
              r1[40] = r31;
              r57 = r1[37];
              r56 = r8;
              r49 = H.method(r57, r56);
              if (r49 === r26) { block = 766; continue; }
              r46 = r1[37];
              r45 = r1[30];
              r45 = Reflect.apply(r49, r46, [r45]);
              r57 = r45;
              r56 = r9;
              r46 = H.verify(r57, r56);
              r46 = r45.done;
              if (r46) { block = 727; continue; }
              r1[42] = r15;
              r2 = r5;
              r1[43] = r5;
              handler = -1;
              return r45;
            case 727:
              handler = 8495;
              r46 = r45.value;
              r1[40] = r5;
              r45 = r1[26];
              H.close(r45, false);
              r1[40] = r27;
              r2 = r43;
              r1[43] = r43;
              handler = -1;
              r45 = {value: null, done: true};
              r45.value = r46;
              return r45;
            case 766:
              handler = 8495;
              r1[40] = r5;
              r45 = r1[26];
              H.close(r45, false);
              r1[40] = r27;
              r2 = r43;
              r1[43] = r43;
              handler = -1;
              r45 = {value: null, done: true};
              r45.value = r0;
              return r45;
            case 800:
              handler = 8495;
              r2 = r43;
              r1[43] = r43;
              throw r0;
            case 809:
              handler = 8495;
              r45 = r1[41];
              r44 = r45;
              r1[40] = r5;
              r46 = r1[26];
              H.close(r46, true);
              throw r45;
            case 829:
              handler = 8495;
              r45 = r1[41];
              r44 = r45;
              r1[40] = r5;
              r46 = r1[24];
              H.close(r46, true);
              throw r45;
            case 849:
              handler = 8495;
              r45 = r1[41];
              r44 = r45;
              r1[40] = r5;
              r46 = r1[22];
              H.close(r46, true);
              throw r45;
            case 869:
              handler = 8495;
              r45 = r1[41];
              r44 = r45;
              r1[40] = r5;
              r46 = r1[20];
              H.close(r46, true);
              throw r45;
            case 889:
              handler = 8495;
              r45 = r1[41];
              r44 = r45;
              r1[40] = r5;
              r46 = r1[18];
              H.close(r46, true);
              throw r45;
            case 909:
              handler = 8495;
              r45 = r1[41];
              r44 = r45;
              r1[40] = r5;
              r46 = r1[16];
              H.close(r46, true);
              throw r45;
            case 929:
              handler = 8495;
              r45 = r1[41];
              r44 = r45;
              r1[40] = r5;
              r46 = r1[14];
              H.close(r46, true);
              throw r45;
            case 949:
              handler = 8495;
              r45 = r1[41];
              r44 = r45;
              r1[40] = r5;
              r46 = r1[12];
              H.close(r46, true);
              throw r45;
            case 969:
              handler = 8495;
              r45 = r1[41];
              r44 = r45;
              r1[40] = r5;
              r46 = r1[10];
              H.close(r46, true);
              throw r45;
            case 989:
              handler = 8495;
              r45 = r1[41];
              r44 = r45;
              r1[40] = r5;
              r46 = r1[8];
              H.close(r46, true);
              throw r45;
            case 1009:
              handler = 8495;
              r45 = r1[41];
              r44 = r45;
              r1[40] = r5;
              r46 = r1[6];
              H.close(r46, true);
              throw r45;
            case 1029:
              handler = 8495;
              r45 = r1[41];
              r44 = r45;
              r1[40] = r5;
              r46 = r1[4];
              H.close(r46, true);
              throw r45;
            case 1049:
              handler = 8495;
              r45 = r1[41];
              r44 = r45;
              r1[40] = r5;
              r46 = r1[2];
              H.close(r46, true);
              throw r45;
            case 1069:
              handler = 8495;
              if (r3 === r5) { block = 7509; continue; }
              if (r3 === r4) { block = 7486; continue; }
              r46 = r1[39];
              r45 = r1[38];
              r46[2] = r0;
              r45 = r45[11];
              r45 = Reflect.apply(r45, r27, []);
              if (!r45) { block = 1117; continue; }
              r45 = r1[39];
              r46 = r45[2];
              if (r46) { block = 1140; continue; }
            case 1117:
              handler = 8495;
              r1[40] = r27;
              r2 = r43;
              r1[43] = r43;
              handler = -1;
              r46 = {value: void 0, done: true};
              return r46;
            case 1140:
              handler = 8495;
              r46 = r45[2];
              r1[0] = r46;
              r45 = r46;
              r49 = H.begin(r45);
              r1[0] = r45;
              r1[1] = r26;
              r46 = r49;
              step = H.next(r46); if (step) { r45 = step.value; } else { r46 = r45 = void 0; };
              r51 = r46;
              r46 = r51 === r26;
              if (r46) { block = 1183; continue; }
              r1[1] = r45;
            case 1183:
              handler = 8495;
              r49 = r1[39];
              r45 = r1[1];
              r49[3] = r45;
              r1[1] = r26;
              r45 = r51;
              if (r46) { block = 1239; continue; }
              r50 = r1[0];
              r49 = r51;
              step = H.next(r49); if (step) { r51 = step.value; } else { r49 = r51 = void 0; };
              r50 = r49 === r26;
              r46 = r50;
              r45 = r49;
              if (r50) { block = 1239; continue; }
              r1[1] = r51;
              r46 = r50;
              r45 = r49;
            case 1239:
              handler = 8495;
              r50 = r1[39];
              r49 = r1[1];
              r50[4] = r49;
              if (r46) { block = 1257; continue; }
              H.close(r45, false);
            case 1257:
              handler = 8495;
              r45 = r1[39];
              r46 = r45[3];
              r50 = [];
              r50[0] = r46;
              r46 = r45[4];
              r50[1] = r46;
              r49 = r50.filter;
              r46 = make39018(r26);
              r46 = Reflect.apply(r49, r50, [r46]);
              r45[5] = r46;
              r45 = r45[5];
              r45 = r45.length;
              r46 = r45 === r27;
              if (r46) { block = 1343; continue; }
              r45 = r1[39];
              r50 = r45[5];
              r49 = r50.every;
              r45 = make39019(r26);
              r45 = Reflect.apply(r49, r50, [r45]);
              r46 = !r45;
            case 1343:
              handler = 8495;
              r45 = r1[39];
              r45[0] = r46;
              r45 = r45[3];
              r45 = r45.ok;
              if (r45) { block = 1394; continue; }
              r45 = r1[39];
              r45 = r45[4];
              r45 = r45.ok;
              if (r45) { block = 1394; continue; }
              r45 = r1[39];
              r45 = r45[3];
              r45 = r45.error;
              throw r45;
            case 1394:
              handler = 8495;
              r45 = r1[39];
              r46 = r45[3];
              r46 = r46.ok;
              r46 = !r46;
              r45[6] = r46;
              r46 = r45[4];
              r46 = r46.ok;
              r46 = !r46;
              r45[7] = r46;
              r46 = r45[6];
              if (r46) { block = 1445; continue; }
              r45 = r1[39];
              r46 = r45[7];
            case 1445:
              handler = 8495;
              r45 = r1[39];
              r49 = r1[38];
              r45[8] = r46;
              r46 = {items: null, hasMore: false, generatedAt: 0, revision: null, emptyConfirmed: false, unchanged: true, derived: true, stale: false, servedAt: 0, servedBy: ""};
              r50 = [];
              r46.items = r50;
              r49 = r49.p;
              r50 = r49[0];
              r50 = r50.snapshot;
              r50 = r50.sessionsRevision;
              r46.revision = r50;
              r45[9] = r46;
              r46 = {items: null, generatedAt: 0, revision: null, emptyConfirmed: false, unchanged: true, derived: true, stale: false, servedAt: 0, servedBy: ""};
              r50 = [];
              r46.items = r50;
              r49 = r49[0];
              r49 = r49.snapshot;
              r49 = r49.workspacesRevision;
              r46.revision = r49;
              r45[10] = r46;
              r45 = r45[3];
              r46 = r45.ok;
              r45 = r1[39];
              if (r46) { block = 1567; continue; }
              r46 = r45[9];
              block = 1577; continue;
            case 1567:
              handler = 8495;
              r45 = r45[3];
              r46 = r45.page;
            case 1577:
              handler = 8495;
              r45 = r1[39];
              r45[11] = r46;
              r45 = r45[4];
              r46 = r45.ok;
              r45 = r1[39];
              if (r46) { block = 1607; continue; }
              r46 = r45[10];
              block = 1617; continue;
            case 1607:
              handler = 8495;
              r45 = r45[4];
              r46 = r45.page;
            case 1617:
              handler = 8495;
              r45 = r1[39];
              r45[12] = r46;
              r49 = H.globalValue("Date");
              r46 = r49.now;
              r46 = Reflect.apply(r46, r49, []);
              r45[13] = r46;
              r45 = r45[3];
              r46 = r45.ok;
              r45 = r1[39];
              if (r46) { block = 1671; continue; }
              r46 = r45[3];
              r46 = r46.error;
              block = 1701; continue;
            case 1671:
              handler = 8495;
              r45 = r45[4];
              r49 = r45.ok;
              r45 = void 0;
              if (r49) { block = 1698; continue; }
              r49 = r1[39];
              r49 = r49[4];
              r45 = r49.error;
            case 1698:
              handler = 8495;
              r46 = r45;
            case 1701:
              handler = 8495;
              r45 = r1[39];
              r45[14] = r46;
              r46 = r45[8];
              if (!r46) { block = 1809; continue; }
              r46 = r1[38];
              r46 = r46.p.p;
              r49 = r46[0];
              r46 = r46[1];
              r46 = r46[23];
              r46 = Reflect.apply(r49, r26, [r46]);
              r46 = r46.isHostNotReady;
              r45 = r45[14];
              r45 = Reflect.apply(r46, r26, [r45]);
              if (!r45) { block = 1809; continue; }
              r45 = r1[38];
              r46 = r45.p.p;
              r49 = r46[0];
              r46 = r46[1];
              r46 = r46[23];
              r46 = Reflect.apply(r49, r26, [r46]);
              r46 = r46.noteDeviceServiceDown;
              r45 = r45.p;
              r45 = r45[0];
              r45 = r45.pollPhaseKey;
              r45 = Reflect.apply(r46, r26, [r45]);
            case 1809:
              handler = 8495;
              r49 = r1[39];
              r45 = r49[8];
              r46 = r10;
              if (!r45) { block = 1969; continue; }
              r45 = r1[38];
              r50 = r45.p.p;
              r51 = r50[0];
              r50 = r50[1];
              r50 = r50[22];
              r50 = Reflect.apply(r51, r26, [r50]);
              r50 = r50.shouldSurfaceRefreshError;
              r49 = r49[14];
              r45 = r45[2];
              r45 = Reflect.apply(r50, r26, [r49, r45]);
              if (r45) { block = 1899; continue; }
              r45 = r1[38];
              r45 = r45.p;
              r45 = r45[0];
              r45 = r45.snapshot;
              r45 = r45.error;
              block = 1966; continue;
            case 1899:
              handler = 8495;
              r50 = r1[39];
              r49 = r1[38];
              r49 = r49.p.p;
              r52 = r49[0];
              r51 = r49[1];
              r51 = r51[24];
              r51 = Reflect.apply(r52, r26, [r51]);
              r51 = r51.errMsg;
              r50 = r50[14];
              r52 = r49[0];
              r49 = r49[1];
              r49 = r49[25];
              r49 = Reflect.apply(r52, r26, [r49]);
              r49 = r49.t;
              r45 = Reflect.apply(r51, r26, [r50, r49]);
            case 1966:
              handler = 8495;
              r46 = r45;
            case 1969:
              handler = 8495;
              r45 = r1[39];
              r45[15] = r46;
              r46 = r45[8];
              if (r46) { block = 2706; continue; }
              r45 = r45[11];
              r45 = r45.unchanged;
              if (!r45) { block = 2706; continue; }
              r45 = r1[39];
              r45 = r45[12];
              r45 = r45.unchanged;
              if (!r45) { block = 2706; continue; }
              r45 = r1[39];
              r45 = r45[11];
              r49 = r45.stale;
              if (r49) { block = 2054; continue; }
              r45 = r1[39];
              r45 = r45[12];
              r49 = r45.stale;
            case 2054:
              handler = 8495;
              r46 = r1[39];
              r45 = r1[38];
              r46[16] = r49;
              r45 = r45.p;
              r45 = r45[0];
              r45 = r45.snapshot;
              r45 = r45.items;
              r45 = r45.length;
              r46 = r45 === r27;
              if (!r46) { block = 2130; continue; }
              r45 = r1[38];
              r45 = r45.p;
              r45 = r45[0];
              r45 = r45.snapshot;
              r45 = r45.workspaces;
              r45 = r45.length;
              r46 = r45 === r27;
            case 2130:
              handler = 8495;
              r45 = r1[39];
              r45[17] = r46;
              r46 = r45[17];
              if (!r46) { block = 2159; continue; }
              r45 = r45[11];
              r45 = r45.generatedAt;
              r46 = r45 > r27;
            case 2159:
              handler = 8495;
              if (!r46) { block = 2183; continue; }
              r45 = r1[38];
              r45 = r45.p;
              r45 = r45[0];
              r45 = r45.emptyListConfirmed;
              r46 = !r45;
            case 2183:
              handler = 8495;
              r45 = r1[39];
              r45[18] = r46;
              r49 = r45[16];
              if (r49) { block = 2208; continue; }
              r45 = r45[11];
              r49 = r45.derived;
            case 2208:
              handler = 8495;
              if (r49) { block = 2225; continue; }
              r45 = r1[39];
              r45 = r45[12];
              r49 = r45.derived;
            case 2225:
              handler = 8495;
              if (r49) { block = 2236; continue; }
              r45 = r1[39];
              r49 = r45[18];
            case 2236:
              handler = 8495;
              r45 = r1[39];
              r46 = r1[38];
              r45[19] = r49;
              r49 = r45[19];
              r49 = !r49;
              r46[12] = r49;
              r46 = r46.p;
              r50 = r46[0];
              r49 = r50.update;
              r45 = r45[19];
              r51 = r19;
              if (!r45) { block = 2305; continue; }
              r45 = r1[38];
              r45 = r45.p;
              r46 = r45[0];
              r45 = r46.missedDrawerState;
              r51 = Reflect.apply(r45, r46, []);
            case 2305:
              handler = 8495;
              r46 = {loading: false, syncing: false, drawerSyncState: null, error: "", syncedAt: null, degraded: false, stale: null, sessionsSyncedAt: null, workspacesSyncedAt: null};
              r45 = r1[39];
              r46.drawerSyncState = r51;
              r51 = r45[13];
              r46.syncedAt = r51;
              r51 = r45[16];
              r46.stale = r51;
              r51 = r45[13];
              r46.sessionsSyncedAt = r51;
              r51 = r45[13];
              r46.workspacesSyncedAt = r51;
              r51 = r45[18];
              if (r51) { block = 2366; continue; }
              r51 = {};
              block = 2376; continue;
            case 2366:
              handler = 8495;
              r51 = {sessionsRevision: "", workspacesRevision: ""};
            case 2376:
              handler = 8495;
              r57 = r46;
              r56 = r51;
              r51 = H.spread(r57, r56);
              r46 = Reflect.apply(r49, r50, [r46]);
              r45 = r45[11];
              r45 = r45.stale;
              r46 = !r45;
              if (r45) { block = 2424; continue; }
              r45 = r1[39];
              r45 = r45[11];
              r45 = r45.derived;
              r46 = !r45;
            case 2424:
              handler = 8495;
              if (!r46) { block = 2445; continue; }
              r45 = r1[39];
              r45 = r45[11];
              r45 = r45.generatedAt;
              r46 = r45 > r27;
            case 2445:
              handler = 8495;
              if (!r46) { block = 2490; continue; }
              r49 = r1[39];
              r45 = r1[38];
              r49 = r49[11];
              r49 = r49.generatedAt;
              r45 = r45.p;
              r45 = r45[0];
              r45 = r45.snapshot;
              r45 = r45.sessionsSourceAt;
              r46 = r49 >= r45;
            case 2490:
              handler = 8495;
              r45 = r1[39];
              r45[20] = r46;
              r45 = r45[20];
              if (!r45) { block = 2543; continue; }
              r45 = r1[38];
              r45 = r45.p;
              r49 = r45[0];
              r46 = r49.markOptimisticSessionsClean;
              r45 = r45[0];
              r45 = r45.snapshot;
              r45 = r45.items;
              r45 = Reflect.apply(r46, r49, [r45]);
            case 2543:
              handler = 8495;
              r45 = r1[39];
              r46 = r45[20];
              if (!r46) { block = 2581; continue; }
              r46 = r1[38];
              r46 = r46.p;
              r49 = r46[0];
              r46 = r49.confirmServerRunning;
              r45 = r45[13];
              r45 = Reflect.apply(r46, r49, [r45]);
            case 2581:
              handler = 8495;
              r45 = r1[39];
              r46 = r1[38];
              r49 = r46.p.p;
              r50 = r49[0];
              r49 = r49[1];
              r49 = r49[23];
              r49 = Reflect.apply(r50, r26, [r49]);
              r50 = r49.clearDeviceServiceDown;
              r46 = r46.p;
              r49 = r46[0];
              r49 = r49.pollPhaseKey;
              r49 = Reflect.apply(r50, r26, [r49]);
              r50 = r46[0];
              r49 = r50.settleExpiredOptimistic;
              r46 = r45[13];
              r46 = Reflect.apply(r49, r50, [r46]);
              r45 = r45[19];
              if (!r45) { block = 2683; continue; }
              r45 = r1[38];
              r45 = r45.p;
              r46 = r45[0];
              r45 = r46.scheduleListRetry;
              r45 = Reflect.apply(r45, r46, []);
            case 2683:
              handler = 8495;
              r1[40] = r27;
              r2 = r43;
              r1[43] = r43;
              handler = -1;
              r45 = {value: void 0, done: true};
              return r45;
            case 2706:
              handler = 8495;
              r45 = r1[39];
              r45 = r45[11];
              r45 = r45.unchanged;
              if (r45) { block = 2794; continue; }
              r45 = r1[39];
              r46 = r1[38];
              r49 = r46.p.p;
              r50 = r49[0];
              r49 = r49[1];
              r49 = r49[26];
              r49 = Reflect.apply(r50, r26, [r49]);
              r49 = r49.reuseUnchangedSessionRows;
              r46 = r46.p;
              r46 = r46[0];
              r46 = r46.snapshot;
              r46 = r46.items;
              r45 = r45[11];
              r45 = r45.items;
              r46 = Reflect.apply(r49, r26, [r46, r45]);
              block = 2817; continue;
            case 2794:
              handler = 8495;
              r45 = r1[38];
              r45 = r45.p;
              r45 = r45[0];
              r45 = r45.snapshot;
              r46 = r45.items;
            case 2817:
              handler = 8495;
              r45 = r1[39];
              r45[21] = r46;
              r45 = r45[12];
              r45 = r45.unchanged;
              if (r45) { block = 2853; continue; }
              r45 = r1[39];
              r45 = r45[12];
              r46 = r45.items;
              block = 2877; continue;
            case 2853:
              handler = 8495;
              r45 = r1[38];
              r45 = r45.p;
              r45 = r45[0];
              r45 = r45.snapshot;
              r46 = r45.workspaces;
            case 2877:
              handler = 8495;
              r45 = r1[39];
              r45[22] = r46;
              r45 = r45[11];
              r49 = r45.unchanged;
              if (r49) { block = 2912; continue; }
              r45 = r1[39];
              r45 = r45[12];
              r49 = r45.unchanged;
            case 2912:
              handler = 8495;
              r45 = r1[39];
              r46 = r1[38];
              r45[23] = r49;
              r46 = r46.p;
              r50 = r46[0];
              r49 = r50.hasData;
              r49 = Reflect.apply(r49, r50, []);
              r45[24] = r49;
              r46 = r46[0];
              r49 = r46.emptyLists;
              r46 = r49.decide;
              r45 = r45[21];
              r45 = r45.length;
              r51 = r45 === r27;
              if (!r51) { block = 2995; continue; }
              r45 = r1[39];
              r45 = r45[22];
              r45 = r45.length;
              r51 = r45 === r27;
            case 2995:
              handler = 8495;
              if (!r51) { block = 3009; continue; }
              r45 = r1[39];
              r45 = r45[23];
              r51 = !r45;
            case 3009:
              handler = 8495;
              r45 = {empty: null, hadData: null, ownConfirmed: null, emptyStamp: null};
              r50 = r1[39];
              r45.empty = r51;
              r51 = r50[24];
              r45.hadData = r51;
              r51 = r50[24];
              if (!r51) { block = 3052; continue; }
              r50 = r50[11];
              r51 = r50.emptyConfirmed;
            case 3052:
              handler = 8495;
              r50 = r1[39];
              r45.ownConfirmed = r51;
              r50 = r50[11];
              r50 = r50.revision;
              if (r50) { block = 3126; continue; }
              r51 = r1[39];
              r51 = r51[11];
              r52 = r51.generatedAt;
              r51 = r10;
              if (!r52) { block = 3123; continue; }
              r52 = r1[39];
              r52 = r52[11];
              r53 = r52.generatedAt;
              r52 = H.globalValue("HermesInternal");
              r52 = r52.concat;
              r51 = Reflect.apply(r52, r11, [r53]);
            case 3123:
              handler = 8495;
              r50 = r51;
            case 3126:
              handler = 8495;
              r45.emptyStamp = r50;
              r45 = Reflect.apply(r46, r49, [r45]);
              if (r45 === r12) { block = 7351; continue; }
              r49 = r1[39];
              r45 = r1[38];
              r51 = H.globalValue("Set");
              r52 = r49[21];
              r50 = r52.map;
              r46 = r49.p.p;
              r46 = make39020(r46);
              r57 = Reflect.apply(r50, r52, [r46]);
              r50 = void 0;
              r58 = r50;
              r46 = Reflect.construct(r51, [r57]);
              r46 = H.isObject(r46) ? r46 : r50;
              r49[25] = r46;
              r51 = H.globalValue("Set");
              r57 = r49[25];
              r50 = void 0;
              r58 = r50;
              r46 = Reflect.construct(r51, [r57]);
              r46 = H.isObject(r46) ? r46 : r50;
              r49[26] = r46;
              r45 = r45.p;
              r45 = r45[0];
              r46 = r45.optimisticSessions;
              r45 = r46.values;
              r45 = Reflect.apply(r45, r46, []);
              r1[3] = r45;
              r46 = r45;
              r45 = H.begin(r46);
              r1[3] = r46;
              r1[2] = r45;
            case 3268:
              handler = 8495;
              r46 = r1[3];
              r45 = r1[2];
              step = H.next(r45); if (step) { r46 = step.value; } else { r45 = r46 = void 0; };
              r1[2] = r45;
              if (r45 === r26) { block = 3352; continue; }
              r45 = r1[39];
              r50 = r1[38];
              r1[40] = r4;
              r45[27] = r46;
              r49 = r45[26];
              r46 = r49.add;
              r50 = r50.p;
              r51 = r50[0];
              r50 = r51.readKey;
              r45 = r45[27];
              r45 = r45.sessionId;
              r45 = Reflect.apply(r50, r51, [r45]);
              r45 = Reflect.apply(r46, r49, [r45]);
              r1[40] = r5;
              block = 3268; continue;
            case 3352:
              handler = 8495;
              r45 = r1[38];
              r45 = r45.p;
              r45 = r45[0];
              r46 = r45.serverRunning;
              r45 = r46.keys;
              r45 = Reflect.apply(r45, r46, []);
              r1[5] = r45;
              r46 = r45;
              r45 = H.begin(r46);
              r1[5] = r46;
              r1[4] = r45;
            case 3397:
              handler = 8495;
              r46 = r1[5];
              r45 = r1[4];
              step = H.next(r45); if (step) { r46 = step.value; } else { r45 = r46 = void 0; };
              r1[4] = r45;
              if (r45 === r26) { block = 3492; continue; }
              r45 = r1[39];
              r1[40] = r43;
              r45[28] = r46;
              r49 = r45[25];
              r46 = r49.has;
              r45 = r45[28];
              r45 = Reflect.apply(r46, r49, [r45]);
              if (r45) { block = 3486; continue; }
              r45 = r1[39];
              r46 = r1[38];
              r46 = r46.p;
              r46 = r46[0];
              r49 = r46.serverRunning;
              r46 = r49.delete;
              r45 = r45[28];
              r45 = Reflect.apply(r46, r49, [r45]);
            case 3486:
              handler = 8495;
              r1[40] = r5;
              block = 3397; continue;
            case 3492:
              handler = 8495;
              r45 = r1[38];
              r45 = r45.p;
              r45 = r45[0];
              r46 = r45.serverPending;
              r45 = r46.keys;
              r45 = Reflect.apply(r45, r46, []);
              r1[7] = r45;
              r46 = r45;
              r45 = H.begin(r46);
              r1[7] = r46;
              r1[6] = r45;
            case 3537:
              handler = 8495;
              r46 = r1[7];
              r45 = r1[6];
              step = H.next(r45); if (step) { r46 = step.value; } else { r45 = r46 = void 0; };
              r1[6] = r45;
              if (r45 === r26) { block = 3632; continue; }
              r45 = r1[39];
              r1[40] = r41;
              r45[29] = r46;
              r49 = r45[25];
              r46 = r49.has;
              r45 = r45[29];
              r45 = Reflect.apply(r46, r49, [r45]);
              if (r45) { block = 3626; continue; }
              r45 = r1[39];
              r46 = r1[38];
              r46 = r46.p;
              r46 = r46[0];
              r49 = r46.serverPending;
              r46 = r49.delete;
              r45 = r45[29];
              r45 = Reflect.apply(r46, r49, [r45]);
            case 3626:
              handler = 8495;
              r1[40] = r5;
              block = 3537; continue;
            case 3632:
              handler = 8495;
              r45 = r1[38];
              r45 = r45.p;
              r45 = r45[0];
              r46 = r45.serverLastTurnError;
              r45 = r46.keys;
              r45 = Reflect.apply(r45, r46, []);
              r1[9] = r45;
              r46 = r45;
              r45 = H.begin(r46);
              r1[9] = r46;
              r1[8] = r45;
            case 3677:
              handler = 8495;
              r46 = r1[9];
              r45 = r1[8];
              step = H.next(r45); if (step) { r46 = step.value; } else { r45 = r46 = void 0; };
              r1[8] = r45;
              if (r45 === r26) { block = 3772; continue; }
              r45 = r1[39];
              r1[40] = r40;
              r45[30] = r46;
              r49 = r45[25];
              r46 = r49.has;
              r45 = r45[30];
              r45 = Reflect.apply(r46, r49, [r45]);
              if (r45) { block = 3766; continue; }
              r45 = r1[39];
              r46 = r1[38];
              r46 = r46.p;
              r46 = r46[0];
              r49 = r46.serverLastTurnError;
              r46 = r49.delete;
              r45 = r45[30];
              r45 = Reflect.apply(r46, r49, [r45]);
            case 3766:
              handler = 8495;
              r1[40] = r5;
              block = 3677; continue;
            case 3772:
              handler = 8495;
              r45 = r1[38];
              r45 = r45.p;
              r45 = r45[0];
              r46 = r45.serverPendingAt;
              r45 = r46.keys;
              r45 = Reflect.apply(r45, r46, []);
              r1[11] = r45;
              r46 = r45;
              r45 = H.begin(r46);
              r1[11] = r46;
              r1[10] = r45;
            case 3817:
              handler = 8495;
              r46 = r1[11];
              r45 = r1[10];
              step = H.next(r45); if (step) { r46 = step.value; } else { r45 = r46 = void 0; };
              r1[10] = r45;
              if (r45 === r26) { block = 3912; continue; }
              r45 = r1[39];
              r1[40] = r39;
              r45[31] = r46;
              r49 = r45[25];
              r46 = r49.has;
              r45 = r45[31];
              r45 = Reflect.apply(r46, r49, [r45]);
              if (r45) { block = 3906; continue; }
              r45 = r1[39];
              r46 = r1[38];
              r46 = r46.p;
              r46 = r46[0];
              r49 = r46.serverPendingAt;
              r46 = r49.delete;
              r45 = r45[31];
              r45 = Reflect.apply(r46, r49, [r45]);
            case 3906:
              handler = 8495;
              r1[40] = r5;
              block = 3817; continue;
            case 3912:
              handler = 8495;
              r45 = r1[38];
              r45 = r45.p;
              r45 = r45[0];
              r46 = r45.serverLastTurnErrorAt;
              r45 = r46.keys;
              r45 = Reflect.apply(r45, r46, []);
              r1[13] = r45;
              r46 = r45;
              r45 = H.begin(r46);
              r1[13] = r46;
              r1[12] = r45;
            case 3957:
              handler = 8495;
              r46 = r1[13];
              r45 = r1[12];
              step = H.next(r45); if (step) { r46 = step.value; } else { r45 = r46 = void 0; };
              r1[12] = r45;
              if (r45 === r26) { block = 4052; continue; }
              r45 = r1[39];
              r1[40] = r38;
              r45[32] = r46;
              r49 = r45[25];
              r46 = r49.has;
              r45 = r45[32];
              r45 = Reflect.apply(r46, r49, [r45]);
              if (r45) { block = 4046; continue; }
              r45 = r1[39];
              r46 = r1[38];
              r46 = r46.p;
              r46 = r46[0];
              r49 = r46.serverLastTurnErrorAt;
              r46 = r49.delete;
              r45 = r45[32];
              r45 = Reflect.apply(r46, r49, [r45]);
            case 4046:
              handler = 8495;
              r1[40] = r5;
              block = 3957; continue;
            case 4052:
              handler = 8495;
              r45 = r1[38];
              r45 = r45.p;
              r45 = r45[0];
              r46 = r45.liveRunning;
              r45 = r46.keys;
              r45 = Reflect.apply(r45, r46, []);
              r1[15] = r45;
              r46 = r45;
              r45 = H.begin(r46);
              r1[15] = r46;
              r1[14] = r45;
            case 4097:
              handler = 8495;
              r46 = r1[15];
              r45 = r1[14];
              step = H.next(r45); if (step) { r46 = step.value; } else { r45 = r46 = void 0; };
              r1[14] = r45;
              if (r45 === r26) { block = 4192; continue; }
              r45 = r1[39];
              r1[40] = r37;
              r45[33] = r46;
              r49 = r45[25];
              r46 = r49.has;
              r45 = r45[33];
              r45 = Reflect.apply(r46, r49, [r45]);
              if (r45) { block = 4186; continue; }
              r45 = r1[39];
              r46 = r1[38];
              r46 = r46.p;
              r46 = r46[0];
              r49 = r46.liveRunning;
              r46 = r49.delete;
              r45 = r45[33];
              r45 = Reflect.apply(r46, r49, [r45]);
            case 4186:
              handler = 8495;
              r1[40] = r5;
              block = 4097; continue;
            case 4192:
              handler = 8495;
              r45 = r1[38];
              r45 = r45.p;
              r45 = r45[0];
              r45 = r45.api;
              r45 = r45.session;
              r49 = r45.clockSkewMs;
              if (r49) { block = 4225; continue; }
              r49 = 0;
            case 4225:
              handler = 8495;
              r45 = r1[39];
              r46 = r1[38];
              r45[34] = r49;
              r46 = r46.p.p;
              r49 = r46[0];
              r46 = r46[1];
              r46 = r46[3];
              r46 = Reflect.apply(r49, r26, [r46]);
              r50 = r46.hostToLocal;
              r46 = r45[11];
              r49 = r46.generatedAt;
              r46 = r45[34];
              r46 = Reflect.apply(r50, r26, [r49, r46]);
              r45[35] = r46;
              r46 = [];
              r45[36] = r46;
              r46 = [];
              r45[37] = r46;
              r46 = [];
              r45[38] = r46;
              r45 = r45[11];
              r45 = r45.unchanged;
              r46 = !r45;
              if (r45) { block = 4394; continue; }
              r45 = r1[39];
              r45 = r45[11];
              r45 = r45.generatedAt;
              r45 = r45 > r27;
              if (!r45) { block = 4391; continue; }
              r50 = r1[39];
              r49 = r1[38];
              r50 = r50[11];
              r50 = r50.generatedAt;
              r49 = r49.p;
              r49 = r49[0];
              r49 = r49.snapshot;
              r49 = r49.sessionsSourceAt;
              r45 = r50 < r49;
            case 4391:
              handler = 8495;
              r46 = !r45;
            case 4394:
              handler = 8495;
              r45 = r1[39];
              r45[39] = r46;
              r50 = r45[21];
              r49 = r50.map;
              r46 = make39021(r45);
              r46 = Reflect.apply(r49, r50, [r46]);
              r45[40] = r46;
              r45 = r45[36];
              r1[17] = r45;
              r46 = r45;
              r45 = H.begin(r46);
              r1[17] = r46;
              r1[16] = r45;
            case 4447:
              handler = 8495;
              r46 = r1[17];
              r45 = r1[16];
              step = H.next(r45); if (step) { r49 = step.value; } else { r45 = r49 = void 0; };
              r1[16] = r45;
              if (r45 === r26) { block = 4517; continue; }
              r45 = r1[39];
              r46 = r1[38];
              r1[40] = r36;
              r45[41] = r49;
              r46 = r46.p;
              r46 = r46[0];
              r49 = r46.optimisticRunning;
              r46 = r49.delete;
              r45 = r45[41];
              r45 = Reflect.apply(r46, r49, [r45]);
              r1[40] = r5;
              block = 4447; continue;
            case 4517:
              handler = 8495;
              r45 = r1[39];
              r45 = r45[37];
              r1[19] = r45;
              r46 = r45;
              r45 = H.begin(r46);
              r1[19] = r46;
              r1[18] = r45;
            case 4543:
              handler = 8495;
              r46 = r1[19];
              r45 = r1[18];
              step = H.next(r45); if (step) { r49 = step.value; } else { r45 = r49 = void 0; };
              r1[18] = r45;
              if (r45 === r26) { block = 4613; continue; }
              r45 = r1[39];
              r46 = r1[38];
              r1[40] = r35;
              r45[42] = r49;
              r46 = r46.p;
              r46 = r46[0];
              r49 = r46.optimisticPending;
              r46 = r49.delete;
              r45 = r45[42];
              r45 = Reflect.apply(r46, r49, [r45]);
              r1[40] = r5;
              block = 4543; continue;
            case 4613:
              handler = 8495;
              r45 = r1[39];
              r45 = r45[38];
              r1[21] = r45;
              r46 = r45;
              r45 = H.begin(r46);
              r1[21] = r46;
              r1[20] = r45;
            case 4639:
              handler = 8495;
              r46 = r1[21];
              r45 = r1[20];
              step = H.next(r45); if (step) { r49 = step.value; } else { r45 = r49 = void 0; };
              r1[20] = r45;
              if (r45 === r26) { block = 4709; continue; }
              r45 = r1[39];
              r46 = r1[38];
              r1[40] = r34;
              r45[43] = r49;
              r46 = r46.p;
              r46 = r46[0];
              r49 = r46.optimisticErrors;
              r46 = r49.delete;
              r45 = r45[43];
              r45 = Reflect.apply(r46, r49, [r45]);
              r1[40] = r5;
              block = 4639; continue;
            case 4709:
              handler = 8495;
              r45 = r1[38];
              r45 = r45.p;
              r45 = r45[0];
              r46 = r45.optimisticPending;
              r45 = r46.keys;
              r45 = Reflect.apply(r45, r46, []);
              r1[23] = r45;
              r46 = r45;
              r45 = H.begin(r46);
              r1[23] = r46;
              r1[22] = r45;
            case 4754:
              handler = 8495;
              r46 = r1[23];
              r45 = r1[22];
              step = H.next(r45); if (step) { r46 = step.value; } else { r45 = r46 = void 0; };
              r1[22] = r45;
              if (r45 === r26) { block = 4849; continue; }
              r45 = r1[39];
              r1[40] = r33;
              r45[44] = r46;
              r49 = r45[26];
              r46 = r49.has;
              r45 = r45[44];
              r45 = Reflect.apply(r46, r49, [r45]);
              if (r45) { block = 4843; continue; }
              r45 = r1[39];
              r46 = r1[38];
              r46 = r46.p;
              r46 = r46[0];
              r49 = r46.optimisticPending;
              r46 = r49.delete;
              r45 = r45[44];
              r45 = Reflect.apply(r46, r49, [r45]);
            case 4843:
              handler = 8495;
              r1[40] = r5;
              block = 4754; continue;
            case 4849:
              handler = 8495;
              r45 = r1[38];
              r45 = r45.p;
              r45 = r45[0];
              r46 = r45.optimisticErrors;
              r45 = r46.keys;
              r45 = Reflect.apply(r45, r46, []);
              r1[25] = r45;
              r46 = r45;
              r45 = H.begin(r46);
              r1[25] = r46;
              r1[24] = r45;
            case 4894:
              handler = 8495;
              r46 = r1[25];
              r45 = r1[24];
              step = H.next(r45); if (step) { r46 = step.value; } else { r45 = r46 = void 0; };
              r1[24] = r45;
              if (r45 === r26) { block = 4989; continue; }
              r45 = r1[39];
              r1[40] = r32;
              r45[45] = r46;
              r49 = r45[26];
              r46 = r49.has;
              r45 = r45[45];
              r45 = Reflect.apply(r46, r49, [r45]);
              if (r45) { block = 4983; continue; }
              r45 = r1[39];
              r46 = r1[38];
              r46 = r46.p;
              r46 = r46[0];
              r49 = r46.optimisticErrors;
              r46 = r49.delete;
              r45 = r45[45];
              r45 = Reflect.apply(r46, r49, [r45]);
            case 4983:
              handler = 8495;
              r1[40] = r5;
              block = 4894; continue;
            case 4989:
              handler = 8495;
              r45 = r1[39];
              r46 = r1[38];
              r46 = r46.p;
              r51 = r46[0];
              r50 = r51.pruneOptimisticRunning;
              r49 = r45[13];
              r46 = r45[26];
              r46 = Reflect.apply(r50, r51, [r49, r46]);
              r45 = r45[11];
              r45 = r45.generatedAt;
              r46 = r45 > r27;
              if (!r46) { block = 5084; continue; }
              r49 = r1[39];
              r45 = r1[38];
              r49 = r49[11];
              r49 = r49.generatedAt;
              r45 = r45.p;
              r45 = r45[0];
              r45 = r45.snapshot;
              r45 = r45.sessionsSourceAt;
              r46 = r49 < r45;
            case 5084:
              handler = 8495;
              r45 = r1[39];
              r45[46] = r46;
              r45 = r45[12];
              r45 = r45.generatedAt;
              r46 = r45 > r27;
              if (!r46) { block = 5151; continue; }
              r49 = r1[39];
              r45 = r1[38];
              r49 = r49[12];
              r49 = r49.generatedAt;
              r45 = r45.p;
              r45 = r45[0];
              r45 = r45.snapshot;
              r45 = r45.workspacesSourceAt;
              r46 = r49 < r45;
            case 5151:
              handler = 8495;
              r45 = r1[39];
              r45[47] = r46;
              r46 = r45[46];
              if (r46) { block = 5172; continue; }
              r46 = r45[40];
              block = 5195; continue;
            case 5172:
              handler = 8495;
              r45 = r1[38];
              r45 = r45.p;
              r45 = r45[0];
              r45 = r45.snapshot;
              r46 = r45.items;
            case 5195:
              handler = 8495;
              r45 = r1[39];
              r45[48] = r46;
              r46 = r45[47];
              if (r46) { block = 5216; continue; }
              r46 = r45[22];
              block = 5240; continue;
            case 5216:
              handler = 8495;
              r45 = r1[38];
              r45 = r45.p;
              r45 = r45[0];
              r45 = r45.snapshot;
              r46 = r45.workspaces;
            case 5240:
              handler = 8495;
              r49 = r1[39];
              r45 = r1[38];
              r49[49] = r46;
              r46 = make39022(r49);
              r49[50] = r46;
              r45 = r45.p;
              r45 = r45[0];
              r45 = r45.contentSessions;
              r1[27] = r45;
              r46 = r45;
              r45 = H.begin(r46);
              r1[27] = r46;
              r1[26] = r45;
            case 5293:
              handler = 8495;
              r46 = r1[27];
              r45 = r1[26];
              step = H.next(r45); if (step) { r46 = step.value; } else { r45 = r46 = void 0; };
              r1[26] = r45;
              if (r45 === r26) { block = 5450; continue; }
              r45 = r1[39];
              r1[40] = r31;
              r45[51] = r46;
              r46 = r45[50];
              r45 = r45[51];
              r46 = Reflect.apply(r46, r26, [r45]);
              r45 = r14.iterator;
              r45 = r46[r45];
              r45 = Reflect.apply(r45, r46, []);
              r1[37] = r45;
              r57 = r45;
              r56 = r13;
              r46 = H.verify(r57, r56);
              r45 = r45.next;
              r1[36] = r45;
              r1[30] = r26;
              r48 = void 0;
            case 5384:
              handler = 8495;
              r46 = r1[36];
              r45 = r1[37];
              r45 = Reflect.apply(r46, r45, [r48]);
              r57 = r45;
              r56 = r16;
              r46 = H.verify(r57, r56);
              r1[31] = r45;
              r46 = r45.done;
              if (r46) { block = 5432; continue; }
              r1[42] = r15;
              r2 = r5;
              r1[43] = r5;
              handler = -1;
              return r45;
            case 5432:
              handler = 8495;
              r45 = r1[31];
              r45 = r45.value;
              r1[40] = r5;
              block = 5293; continue;
            case 5450:
              handler = 8495;
              r48 = r1[39];
              r45 = r1[38];
              r46 = make39023(r48);
              r48[52] = r46;
              r45 = r45.p;
              r45 = r45[0];
              r46 = r45.provisionalTitles;
              r45 = r46.keys;
              r45 = Reflect.apply(r45, r46, []);
              r1[29] = r45;
              r46 = r45;
              r45 = H.begin(r46);
              r1[29] = r46;
              r1[28] = r45;
            case 5508:
              handler = 8495;
              r46 = r1[29];
              r45 = r1[28];
              step = H.next(r45); if (step) { r46 = step.value; } else { r45 = r46 = void 0; };
              r1[28] = r45;
              if (r45 === r26) { block = 5665; continue; }
              r45 = r1[39];
              r1[40] = r15;
              r45[53] = r46;
              r46 = r45[52];
              r45 = r45[53];
              r46 = Reflect.apply(r46, r26, [r45]);
              r45 = r14.iterator;
              r45 = r46[r45];
              r45 = Reflect.apply(r45, r46, []);
              r1[35] = r45;
              r57 = r45;
              r56 = r13;
              r46 = H.verify(r57, r56);
              r45 = r45.next;
              r1[34] = r45;
              r1[32] = r26;
              r47 = void 0;
            case 5599:
              handler = 8495;
              r46 = r1[34];
              r45 = r1[35];
              r45 = Reflect.apply(r46, r45, [r47]);
              r57 = r45;
              r56 = r16;
              r46 = H.verify(r57, r56);
              r1[33] = r45;
              r46 = r45.done;
              if (r46) { block = 5647; continue; }
              r1[42] = r17;
              r2 = r5;
              r1[43] = r5;
              handler = -1;
              return r45;
            case 5647:
              handler = 8495;
              r45 = r1[33];
              r45 = r45.value;
              r1[40] = r5;
              block = 5508; continue;
            case 5665:
              handler = 8495;
              r45 = r1[39];
              r46 = r1[38];
              r46 = r46.p;
              r49 = r46[0];
              r48 = r49.updateSessionMembership;
              r47 = r45[48];
              r45 = r45[46];
              r46 = !r45;
              if (r45) { block = 5718; continue; }
              r45 = r1[39];
              r45 = r45[11];
              r45 = r45.stale;
              r46 = !r45;
            case 5718:
              handler = 8495;
              if (!r46) { block = 5738; continue; }
              r45 = r1[39];
              r45 = r45[12];
              r45 = r45.stale;
              r46 = !r45;
            case 5738:
              handler = 8495;
              r45 = r1[39];
              r46 = Reflect.apply(r48, r49, [r47, r46]);
              r45[54] = r46;
              r45 = r45[11];
              r45 = r45.unchanged;
              if (r45) { block = 5822; continue; }
              r45 = r1[39];
              r46 = r1[38];
              r48 = H.globalValue("Math");
              r47 = r48.max;
              r46 = r46.p;
              r46 = r46[0];
              r46 = r46.snapshot;
              r46 = r46.sessionsSourceAt;
              r45 = r45[11];
              r45 = r45.generatedAt;
              r46 = Reflect.apply(r47, r48, [r46, r45]);
              block = 5846; continue;
            case 5822:
              handler = 8495;
              r45 = r1[38];
              r45 = r45.p;
              r45 = r45[0];
              r45 = r45.snapshot;
              r46 = r45.sessionsSourceAt;
            case 5846:
              handler = 8495;
              r45 = r1[39];
              r45[55] = r46;
              r45 = r45[12];
              r45 = r45.unchanged;
              if (r45) { block = 5924; continue; }
              r45 = r1[39];
              r46 = r1[38];
              r48 = H.globalValue("Math");
              r47 = r48.max;
              r46 = r46.p;
              r46 = r46[0];
              r46 = r46.snapshot;
              r46 = r46.workspacesSourceAt;
              r45 = r45[12];
              r45 = r45.generatedAt;
              r46 = Reflect.apply(r47, r48, [r46, r45]);
              block = 5948; continue;
            case 5924:
              handler = 8495;
              r45 = r1[38];
              r45 = r45.p;
              r45 = r45[0];
              r45 = r45.snapshot;
              r46 = r45.workspacesSourceAt;
            case 5948:
              handler = 8495;
              r45 = r1[39];
              r45[56] = r46;
              r46 = r45[55];
              r45[57] = r46;
              r46 = r45[46];
              if (r46) { block = 5990; continue; }
              r46 = r45[6];
              if (r46) { block = 5990; continue; }
              r45 = r45[11];
              r46 = r45.revision;
              block = 6014; continue;
            case 5990:
              handler = 8495;
              r45 = r1[38];
              r45 = r45.p;
              r45 = r45[0];
              r45 = r45.snapshot;
              r46 = r45.revision;
            case 6014:
              handler = 8495;
              r45 = r1[39];
              r45[58] = r46;
              r45 = r45[11];
              r45 = r45.stale;
              r46 = r18;
              if (r45) { block = 6085; continue; }
              r45 = r1[39];
              r45 = r45[12];
              r45 = r45.stale;
              r46 = r18;
              if (r45) { block = 6085; continue; }
              r45 = r1[39];
              r47 = r45[46];
              r46 = r18;
              if (r47) { block = 6085; continue; }
              r45 = r45[47];
              r46 = r18;
              if (r45) { block = 6085; continue; }
              r46 = r19;
            case 6085:
              handler = 8495;
              r45 = r1[39];
              r45[59] = r46;
              r46 = r45[8];
              if (r46) { block = 6106; continue; }
              r47 = r45[59];
              block = 6128; continue;
            case 6106:
              handler = 8495;
              r45 = r1[38];
              r45 = r45.p;
              r46 = r45[0];
              r45 = r46.missedDrawerState;
              r47 = Reflect.apply(r45, r46, []);
            case 6128:
              handler = 8495;
              r45 = r1[39];
              r46 = r1[38];
              r45[60] = r47;
              r47 = r45[60];
              r47 = r47 === r19;
              r46[12] = r47;
              r46 = r46.p;
              r48 = r46[0];
              r47 = r48.update;
              r46 = {items: null, workspaces: null, loading: false, syncing: false, drawerSyncState: null, error: null, syncedAt: null, sessionsSyncedAt: null, workspacesSyncedAt: null, sourceAt: null, sessionsSourceAt: null, workspacesSourceAt: null, revision: null, sessionsRevision: null, workspacesRevision: null, derived: null, stale: null, servedBy: null, degraded: false};
              r49 = r45[48];
              r46.items = r49;
              r49 = r45[49];
              r46.workspaces = r49;
              r49 = r45[60];
              r46.drawerSyncState = r49;
              r49 = r45[15];
              r46.error = r49;
              r45 = r45[6];
              if (r45) { block = 6225; continue; }
              r45 = r1[39];
              r49 = r45[13];
              block = 6249; continue;
            case 6225:
              handler = 8495;
              r45 = r1[38];
              r45 = r45.p;
              r45 = r45[0];
              r45 = r45.snapshot;
              r49 = r45.syncedAt;
            case 6249:
              handler = 8495;
              r45 = r1[39];
              r46.syncedAt = r49;
              r49 = r45[6];
              if (r49) { block = 6270; continue; }
              r49 = r45[13];
              block = 6294; continue;
            case 6270:
              handler = 8495;
              r45 = r1[38];
              r45 = r45.p;
              r45 = r45[0];
              r45 = r45.snapshot;
              r49 = r45.sessionsSyncedAt;
            case 6294:
              handler = 8495;
              r45 = r1[39];
              r46.sessionsSyncedAt = r49;
              r49 = r45[7];
              if (r49) { block = 6315; continue; }
              r49 = r45[13];
              block = 6339; continue;
            case 6315:
              handler = 8495;
              r45 = r1[38];
              r45 = r45.p;
              r45 = r45[0];
              r45 = r45.snapshot;
              r49 = r45.workspacesSyncedAt;
            case 6339:
              handler = 8495;
              r45 = r1[39];
              r46.workspacesSyncedAt = r49;
              r49 = r45[57];
              r46.sourceAt = r49;
              r49 = r45[55];
              r46.sessionsSourceAt = r49;
              r49 = r45[56];
              r46.workspacesSourceAt = r49;
              r49 = r45[58];
              r46.revision = r49;
              r49 = r45[46];
              if (r49) { block = 6398; continue; }
              r45 = r45[11];
              r49 = r45.revision;
              block = 6422; continue;
            case 6398:
              handler = 8495;
              r45 = r1[38];
              r45 = r45.p;
              r45 = r45[0];
              r45 = r45.snapshot;
              r49 = r45.sessionsRevision;
            case 6422:
              handler = 8495;
              r45 = r1[39];
              r46.sessionsRevision = r49;
              r49 = r45[47];
              if (r49) { block = 6449; continue; }
              r45 = r45[12];
              r49 = r45.revision;
              block = 6473; continue;
            case 6449:
              handler = 8495;
              r45 = r1[38];
              r45 = r45.p;
              r45 = r45[0];
              r45 = r45.snapshot;
              r49 = r45.workspacesRevision;
            case 6473:
              handler = 8495;
              r45 = r1[39];
              r46.workspacesRevision = r49;
              r49 = r45[6];
              if (r49) { block = 6500; continue; }
              r45 = r45[11];
              r49 = r45.derived;
              block = 6524; continue;
            case 6500:
              handler = 8495;
              r45 = r1[38];
              r45 = r45.p;
              r45 = r45[0];
              r45 = r45.snapshot;
              r49 = r45.derived;
            case 6524:
              handler = 8495;
              if (r49) { block = 6577; continue; }
              r45 = r1[39];
              r50 = r45[7];
              if (r50) { block = 6550; continue; }
              r45 = r45[12];
              r45 = r45.derived;
              block = 6574; continue;
            case 6550:
              handler = 8495;
              r50 = r1[38];
              r50 = r50.p;
              r50 = r50[0];
              r50 = r50.snapshot;
              r45 = r50.derived;
            case 6574:
              handler = 8495;
              r49 = r45;
            case 6577:
              handler = 8495;
              r45 = r1[39];
              r46.derived = r49;
              r49 = r45[6];
              if (r49) { block = 6604; continue; }
              r45 = r45[11];
              r49 = r45.stale;
              block = 6628; continue;
            case 6604:
              handler = 8495;
              r45 = r1[38];
              r45 = r45.p;
              r45 = r45[0];
              r45 = r45.snapshot;
              r49 = r45.stale;
            case 6628:
              handler = 8495;
              if (r49) { block = 6681; continue; }
              r45 = r1[39];
              r50 = r45[7];
              if (r50) { block = 6654; continue; }
              r45 = r45[12];
              r45 = r45.stale;
              block = 6678; continue;
            case 6654:
              handler = 8495;
              r50 = r1[38];
              r50 = r50.p;
              r50 = r50[0];
              r50 = r50.snapshot;
              r45 = r50.stale;
            case 6678:
              handler = 8495;
              r49 = r45;
            case 6681:
              handler = 8495;
              r45 = r1[39];
              r46.stale = r49;
              r45 = r45[11];
              r49 = r45.servedBy;
              if (r49) { block = 6716; continue; }
              r45 = r1[39];
              r45 = r45[12];
              r49 = r45.servedBy;
            case 6716:
              handler = 8495;
              r45 = r1[39];
              r46.servedBy = r49;
              r46 = Reflect.apply(r47, r48, [r46]);
              r45 = r45[11];
              r45 = r45.unchanged;
              r46 = !r45;
              if (r45) { block = 6756; continue; }
              r45 = r1[39];
              r45 = r45[46];
              r46 = !r45;
            case 6756:
              handler = 8495;
              if (!r46) { block = 6776; continue; }
              r45 = r1[39];
              r45 = r45[11];
              r45 = r45.stale;
              r46 = !r45;
            case 6776:
              handler = 8495;
              if (!r46) { block = 6796; continue; }
              r45 = r1[39];
              r45 = r45[11];
              r45 = r45.derived;
              r46 = !r45;
            case 6796:
              handler = 8495;
              r45 = r1[39];
              r45[61] = r46;
              r46 = r45[61];
              if (!r46) { block = 6838; continue; }
              r46 = r1[38];
              r46 = r46.p;
              r47 = r46[0];
              r46 = r47.markOptimisticSessionsClean;
              r45 = r45[48];
              r45 = Reflect.apply(r46, r47, [r45]);
            case 6838:
              handler = 8495;
              r45 = r1[39];
              r46 = r1[38];
              r46 = r46.p;
              r47 = r46[0];
              r45 = r45[48];
              r45 = r45.length;
              r46 = r45 === r27;
              if (!r46) { block = 6887; continue; }
              r45 = r1[39];
              r45 = r45[49];
              r45 = r45.length;
              r46 = r45 === r27;
            case 6887:
              handler = 8495;
              if (!r46) { block = 6908; continue; }
              r45 = r1[39];
              r45 = r45[11];
              r45 = r45.emptyConfirmed;
              r46 = r45 === r24;
            case 6908:
              handler = 8495;
              r45 = r1[39];
              r47.emptyListConfirmed = r46;
              r45 = r45[60];
              if (r45 === r19) { block = 6959; continue; }
              r45 = r1[39];
              r45 = r45[0];
              if (!r45) { block = 6959; continue; }
              r45 = r1[38];
              r45 = r45.p;
              r46 = r45[0];
              r45 = r46.scheduleListRetry;
              r45 = Reflect.apply(r45, r46, []);
            case 6959:
              handler = 8495;
              r51 = r1[39];
              r45 = r1[38];
              r48 = r45.p;
              r49 = r48[0];
              r47 = r49.prefetchRecent;
              r46 = r51[48];
              r46 = Reflect.apply(r47, r49, [r46]);
              r49 = r45.p.p;
              r46 = r49[0];
              r45 = r49[1];
              r45 = r45[27];
              r45 = Reflect.apply(r46, r26, [r45]);
              r52 = r45.reapBlankSessions;
              r45 = r51.p.p;
              r50 = H.globalValue("Set");
              r47 = r49[0];
              r46 = r49[1];
              r46 = r46[28];
              r46 = Reflect.apply(r47, r26, [r46]);
              r46 = r46.listOutbox;
              r53 = Reflect.apply(r46, r26, []);
              r47 = r53.map;
              r46 = make39026(r26);
              r53 = Reflect.apply(r47, r53, [r46]);
              r47 = r53.filter;
              r46 = H.globalValue("Boolean");
              r57 = Reflect.apply(r47, r53, [r46]);
              r47 = void 0;
              r58 = r47;
              r46 = Reflect.construct(r50, [r57]);
              r54 = make39027(r45);
              r55 = H.isObject(r46) ? r46 : r47;
              r56 = make39025(r45);
              r57 = make39024(r51);
              r58 = void 0;
              r45 = Reflect.apply(r52, r58, [r57, r56, r55, r54]);
              r47 = H.globalValue("Promise");
              r46 = r47.all;
              r50 = r51[54];
              r45 = [];
              r45[0] = r50;
              r50 = r49[0];
              r49 = r49[1];
              r49 = r49[29];
              r49 = Reflect.apply(r50, r26, [r49]);
              r50 = r49.saveSessionCache;
              r48 = r48[0];
              r48 = r48.api;
              r49 = r48.session;
              r48 = {savedAt: null, items: null, workspaces: null, generatedAt: null, revision: null};
              r52 = r51[13];
              r48.savedAt = r52;
              r51 = r51[46];
              if (r51) { block = 7217; continue; }
              r51 = r1[39];
              r52 = r51[21];
              block = 7240; continue;
            case 7217:
              handler = 8495;
              r51 = r1[38];
              r51 = r51.p;
              r51 = r51[0];
              r51 = r51.snapshot;
              r52 = r51.items;
            case 7240:
              handler = 8495;
              r51 = r1[39];
              r48.items = r52;
              r52 = r51[47];
              if (r52) { block = 7261; continue; }
              r52 = r51[22];
              block = 7285; continue;
            case 7261:
              handler = 8495;
              r51 = r1[38];
              r51 = r51.p;
              r51 = r51[0];
              r51 = r51.snapshot;
              r52 = r51.workspaces;
            case 7285:
              handler = 8495;
              r51 = r1[39];
              r48.workspaces = r52;
              r52 = r51[57];
              r48.generatedAt = r52;
              r51 = r51[58];
              r48.revision = r51;
              r48 = Reflect.apply(r50, r26, [r49, r48]);
              r45[1] = r48;
              r46 = Reflect.apply(r46, r47, [r45]);
              r1[42] = r21;
              r2 = r5;
              r1[43] = r5;
              handler = -1;
              r45 = {value: null, done: false};
              r45.value = r46;
              return r45;
            case 7351:
              handler = 8495;
              r49 = r1[39];
              r50 = r1[38];
              r45 = r50.p;
              r48 = r45[0];
              r47 = r48.update;
              r46 = {loading: false, syncing: false, drawerSyncState: null, error: null, degraded: true, syncedAt: null};
              r52 = r45[0];
              r51 = r52.missedDrawerState;
              r51 = Reflect.apply(r51, r52, []);
              r46.drawerSyncState = r51;
              r50 = r50.p.p;
              r51 = r50[0];
              r50 = r50[1];
              r50 = r50[25];
              r50 = Reflect.apply(r51, r26, [r50]);
              r50 = r50.t;
              r50 = Reflect.apply(r50, r26, [r22]);
              r46.error = r50;
              r49 = r49[13];
              r46.syncedAt = r49;
              r46 = Reflect.apply(r47, r48, [r46]);
              r46 = r45[0];
              r45 = r46.scheduleListRetry;
              r45 = Reflect.apply(r45, r46, []);
              r1[40] = r27;
              r2 = r43;
              r1[43] = r43;
              handler = -1;
              r45 = {value: void 0, done: true};
              return r45;
            case 7486:
              handler = 8495;
              r1[40] = r27;
              r2 = r43;
              r1[43] = r43;
              handler = -1;
              r45 = {value: null, done: true};
              r45.value = r0;
              return r45;
            case 7509:
              handler = 8495;
              r2 = r43;
              r1[43] = r43;
              throw r0;
            case 7518:
              handler = 8495;
              r47 = r1[39];
              r45 = r1[38];
              r46 = r1[41];
              r44 = r46;
              r1[40] = r27;
              r47[62] = r46;
              r45 = r45[11];
              r45 = Reflect.apply(r45, r27, []);
              if (r45) { block = 7571; continue; }
              r2 = r43;
              r1[43] = r43;
              handler = -1;
              r45 = {value: void 0, done: true};
              return r45;
            case 7571:
              handler = 8495;
              r45 = r1[39];
              r46 = r1[38];
              r46[12] = r23;
              r46 = r46.p.p;
              r47 = r46[0];
              r46 = r46[1];
              r46 = r46[23];
              r46 = Reflect.apply(r47, r26, [r46]);
              r46 = r46.isHostNotReady;
              r45 = r45[62];
              r45 = Reflect.apply(r46, r26, [r45]);
              if (!r45) { block = 7672; continue; }
              r45 = r1[38];
              r46 = r45.p.p;
              r47 = r46[0];
              r46 = r46[1];
              r46 = r46[23];
              r46 = Reflect.apply(r47, r26, [r46]);
              r46 = r46.noteDeviceServiceDown;
              r45 = r45.p;
              r45 = r45[0];
              r45 = r45.pollPhaseKey;
              r45 = Reflect.apply(r46, r26, [r45]);
            case 7672:
              handler = 8495;
              r49 = r1[39];
              r45 = r1[38];
              r50 = r45.p;
              r48 = r50[0];
              r47 = r48.update;
              r46 = {loading: false, syncing: false, drawerSyncState: null};
              r51 = r50[0];
              r50 = r51.missedDrawerState;
              r50 = Reflect.apply(r50, r51, []);
              r46.drawerSyncState = r50;
              r50 = r45.p.p;
              r51 = r50[0];
              r50 = r50[1];
              r50 = r50[22];
              r50 = Reflect.apply(r51, r26, [r50]);
              r50 = r50.shouldSurfaceRefreshError;
              r49 = r49[62];
              r45 = r45[2];
              r45 = Reflect.apply(r50, r26, [r49, r45]);
              if (r45) { block = 7770; continue; }
              r49 = {};
              block = 7850; continue;
            case 7770:
              handler = 8495;
              r51 = r1[39];
              r50 = r1[38];
              r45 = {error: null};
              r50 = r50.p.p;
              r53 = r50[0];
              r52 = r50[1];
              r52 = r52[24];
              r52 = Reflect.apply(r53, r26, [r52]);
              r52 = r52.errMsg;
              r51 = r51[62];
              r53 = r50[0];
              r50 = r50[1];
              r50 = r50[25];
              r50 = Reflect.apply(r53, r26, [r50]);
              r50 = r50.t;
              r50 = Reflect.apply(r52, r26, [r51, r50]);
              r45.error = r50;
              r49 = r45;
            case 7850:
              handler = 8495;
              r45 = r1[39];
              r57 = r46;
              r56 = r49;
              r49 = H.spread(r57, r56);
              r46 = Reflect.apply(r47, r48, [r46]);
              r45 = r45[0];
              if (!r45) { block = 8444; continue; }
              r45 = r1[38];
              r45 = r45.p;
              r46 = r45[0];
              r45 = r46.scheduleListRetry;
              r45 = Reflect.apply(r45, r46, []);
              block = 8444; continue;
            case 7906:
              handler = 8495;
              if (r3 === r5) { block = 8344; continue; }
              if (r3 === r4) { block = 8325; continue; }
              r1[38] = r25;
              r45 = H.scope(r25);
              r1[39] = r45;
              r45[1] = r26;
              r45[2] = r26;
              r45[3] = r26;
              r45[4] = r26;
              r45[5] = r26;
              r45[6] = r26;
              r45[7] = r26;
              r45[8] = r26;
              r45[9] = r26;
              r45[10] = r26;
              r45[11] = r26;
              r45[12] = r26;
              r45[13] = r26;
              r45[14] = r26;
              r45[15] = r26;
              r45[16] = r26;
              r45[17] = r26;
              r45[18] = r26;
              r45[19] = r26;
              r45[20] = r26;
              r45[21] = r26;
              r45[22] = r26;
              r45[23] = r26;
              r45[24] = r26;
              r45[25] = r26;
              r45[26] = r26;
              r45[27] = r26;
              r45[28] = r26;
              r45[29] = r26;
              r45[30] = r26;
              r45[31] = r26;
              r45[32] = r26;
              r45[33] = r26;
              r45[34] = r26;
              r45[35] = r26;
              r45[36] = r26;
              r45[37] = r26;
              r45[38] = r26;
              r45[39] = r26;
              r45[40] = r26;
              r45[41] = r26;
              r45[42] = r26;
              r45[43] = r26;
              r45[44] = r26;
              r45[45] = r26;
              r45[46] = r26;
              r45[47] = r26;
              r45[48] = r26;
              r45[49] = r26;
              r45[50] = r26;
              r45[51] = r26;
              r45[52] = r26;
              r45[53] = r26;
              r45[54] = r26;
              r45[55] = r26;
              r45[56] = r26;
              r45[57] = r26;
              r45[58] = r26;
              r45[59] = r26;
              r45[60] = r26;
              r45[61] = r26;
              r45[0] = r24;
              r1[40] = r5;
              r46 = r25[11];
              r46 = Reflect.apply(r46, r27, []);
              if (r46) { block = 8221; continue; }
              r1[40] = r27;
              r2 = r43;
              r1[43] = r43;
              handler = -1;
              r46 = {value: void 0, done: true};
              return r46;
            case 8221:
              handler = 8495;
              r46 = {signal: null, replace: null};
              r47 = r25[10];
              r47 = r47.controller;
              r47 = r47.signal;
              r46.signal = r47;
              r47 = r25[4];
              r47 = r47.replace;
              r46.replace = r47;
              r45[1] = r46;
              r46 = r25.p;
              r46 = r46[0];
              r48 = r46.listRefresh;
              r47 = r48.read;
              r46 = r25[10];
              r45 = make39017(r45);
              r46 = Reflect.apply(r47, r48, [r46, r45]);
              r1[42] = r4;
              r2 = r5;
              r1[43] = r5;
              handler = -1;
              r45 = {value: null, done: false};
              r45.value = r46;
              return r45;
            case 8325:
              handler = 8495;
              r2 = r43;
              r1[43] = r43;
              handler = -1;
              r45 = {value: null, done: true};
              r45.value = r0;
              return r45;
            case 8344:
              handler = 8495;
              r2 = r43;
              r1[43] = r43;
              throw r0;
            case 8353:
              handler = 8495;
              if (r3 === r5) { block = 8486; continue; }
              if (r3 === r4) { block = 8463; continue; }
              r45 = r1[38];
              r45 = r45[11];
              r45 = Reflect.apply(r45, r27, []);
              if (!r45) { block = 8440; continue; }
              r45 = r1[39];
              r45 = r45[8];
              if (r45) { block = 8440; continue; }
              r45 = r1[38];
              r46 = r45.p.p;
              r47 = r46[0];
              r46 = r46[1];
              r46 = r46[23];
              r46 = Reflect.apply(r47, r26, [r46]);
              r46 = r46.clearDeviceServiceDown;
              r45 = r45.p;
              r45 = r45[0];
              r45 = r45.pollPhaseKey;
              r45 = Reflect.apply(r46, r26, [r45]);
            case 8440:
              handler = 8495;
              r1[40] = r27;
            case 8444:
              handler = 8495;
              r2 = r43;
              r1[43] = r43;
              handler = -1;
              r45 = {value: void 0, done: true};
              return r45;
            case 8463:
              handler = 8495;
              r1[40] = r27;
              r2 = r43;
              r1[43] = r43;
              handler = -1;
              r45 = {value: null, done: true};
              r45.value = r0;
              return r45;
            case 8486:
              handler = 8495;
              r2 = r43;
              r1[43] = r43;
              throw r0;
            case 8495:
              handler = -1;
              r45 = caught;
              r44 = r45;
              r1[41] = r45;
              r45 = r1[40];
              switch (r45) {
                case 0: block = 8670; break;
                case 1: block = 8661; break;
                case 2: block = 8652; break;
                case 3: block = 8643; break;
                case 4: block = 8634; break;
                case 5: block = 8625; break;
                case 6: block = 8616; break;
                case 7: block = 8607; break;
                case 8: block = 8598; break;
                case 9: block = 8589; break;
                case 10: block = 8580; break;
                case 11: block = 8571; break;
                case 12: block = 8562; break;
                case 13: block = 8553; break;
                case 14: block = 8544; break;
                case 15: block = 8535; break;
                case 16: block = 8526; break;
                default: block = 8682;
              }
              continue;
            case 8526:
              handler = -1;
              r1[42] = r28;
              block = 170; continue;
            case 8535:
              handler = -1;
              r1[42] = r29;
              block = 170; continue;
            case 8544:
              handler = -1;
              r1[42] = r30;
              block = 170; continue;
            case 8553:
              handler = -1;
              r1[42] = r31;
              block = 170; continue;
            case 8562:
              handler = -1;
              r1[42] = r32;
              block = 170; continue;
            case 8571:
              handler = -1;
              r1[42] = r33;
              block = 170; continue;
            case 8580:
              handler = -1;
              r1[42] = r34;
              block = 170; continue;
            case 8589:
              handler = -1;
              r1[42] = r35;
              block = 170; continue;
            case 8598:
              handler = -1;
              r1[42] = r36;
              block = 170; continue;
            case 8607:
              handler = -1;
              r1[42] = r37;
              block = 170; continue;
            case 8616:
              handler = -1;
              r1[42] = r38;
              block = 170; continue;
            case 8625:
              handler = -1;
              r1[42] = r39;
              block = 170; continue;
            case 8634:
              handler = -1;
              r1[42] = r40;
              block = 170; continue;
            case 8643:
              handler = -1;
              r1[42] = r41;
              block = 170; continue;
            case 8652:
              handler = -1;
              r1[42] = r43;
              block = 170; continue;
            case 8661:
              handler = -1;
              r1[42] = r5;
              block = 170; continue;
            case 8670:
              handler = -1;
              r2 = r43;
              r1[43] = r43;
              r45 = r44;
              throw r45;
            case 8682:
              handler = -1;
              r1[42] = r42;
              block = 170; continue;
            case 8691:
              handler = -1;
              if (r3 === r5) { block = 8723; continue; }
              if (r3 === r4) { block = 8711; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 8711:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 8723:
              handler = -1;
              throw r0;
            case 8725:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[43] = r0;
              r57 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r57);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38511 · ?anon_0_
  function make38511(env) {
    return H.capture(function fn38511() {
      "use strict";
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
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1413; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r17 = r2;
              r7 = 3;
              r16 = 0;
              r15 = env.p;
              r14 = r15.p;
              r13 = void 0;
              r12 = r15.p.p;
              r11 = false;
              r5 = 1;
              r10 = 4;
              r9 = "";
              r8 = 5;
              if (r17 === r7) { block = 1379; continue; }
            case 69:
              handler = 1344;
              r2 = r4;
              r1[7] = r4;
              r17 = r1[6];
              if (r16 === r17) { block = 1096; continue; }
              if (r5 === r17) { block = 1021; continue; }
              if (r4 === r17) { block = 425; continue; }
              if (r7 === r17) { block = 405; continue; }
              if (r10 === r17) { block = 148; continue; }
              if (r3 === r5) { block = 139; continue; }
              if (!(r3 === r4)) { block = 199; continue; }
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 139:
              handler = 1344;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 148:
              handler = 1344;
              if (r3 === r5) { block = 396; continue; }
              if (r3 === r4) { block = 377; continue; }
              r17 = r1[2];
              r18 = r17[3];
              if (!r18) { block = 199; continue; }
              r18 = r1[3];
              r18 = r18.p;
              r18 = r18[0];
              r18 = r18.membershipRevision;
              r17 = r17[0];
              if (r18 > r17) { block = 272; continue; }
            case 199:
              handler = 1344;
              r17 = r1[3];
              r18 = r17.p.p;
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[35];
              r18 = Reflect.apply(r19, r13, [r18]);
              r18 = r18.pruneModelSessionCaches;
              r17 = r17.p;
              r17 = r17[0];
              r17 = r17.api;
              r17 = r17.session;
              r17 = Reflect.apply(r18, r13, [r17]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 272:
              handler = 1344;
              r17 = r1[2];
              r18 = r1[3];
              r19 = r17[3];
              r21 = r19.items;
              r20 = r21.map;
              r19 = make39029(r13);
              r21 = Reflect.apply(r20, r21, [r19]);
              r20 = r21.filter;
              r19 = r17.p;
              r19 = make39030(r19);
              r19 = Reflect.apply(r20, r21, [r19]);
              r17[6] = r19;
              r18 = r18.p;
              r19 = r18[0];
              r18 = r19.purgeRemovedSessionCaches;
              r17 = r17[6];
              r18 = Reflect.apply(r18, r19, [r17]);
              r1[6] = r8;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 377:
              handler = 1344;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 396:
              handler = 1344;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 405:
              handler = 1344;
              r17 = r1[4];
              r6 = r17;
              r1[5] = r16;
              r18 = r1[0];
              H.close(r18, true);
              throw r17;
            case 425:
              handler = 1344;
              if (r3 === r5) { block = 1012; continue; }
              if (r3 === r4) { block = 993; continue; }
              r17 = r1[2];
              r18 = r17[3];
              if (!r18) { block = 552; continue; }
              r17 = r17[3];
              r17 = r17.items;
              r1[1] = r17;
              r18 = r17;
              r17 = H.begin(r18);
              r1[1] = r18;
              r1[0] = r17;
            case 477:
              handler = 1344;
              r18 = r1[1];
              r17 = r1[0];
              step = H.next(r17); if (step) { r19 = step.value; } else { r17 = r19 = void 0; };
              r1[0] = r17;
              if (r17 === r13) { block = 552; continue; }
              r17 = r1[2];
              r18 = r1[3];
              r1[5] = r5;
              r17[4] = r19;
              r18 = r18.p;
              r18 = r18[0];
              r19 = r18.knownSessionIds;
              r18 = r19.add;
              r17 = r17[4];
              r17 = r17.sessionId;
              r17 = Reflect.apply(r18, r19, [r17]);
              r1[5] = r16;
              block = 477; continue;
            case 552:
              handler = 1344;
              r17 = r1[2];
              r18 = r17[3];
              if (!r18) { block = 587; continue; }
              r17 = r1[3];
              r17 = r17.p;
              r17 = r17[0];
              r17 = r17.snapshot;
              r18 = r17.stale;
            case 587:
              handler = 1344;
              if (!r18) { block = 655; continue; }
              r17 = r1[2];
              r17 = r17[3];
              r19 = r17.generatedAt;
              r17 = !r19;
              if (!r19) { block = 652; continue; }
              r20 = r1[2];
              r19 = r1[3];
              r20 = r20[3];
              r20 = r20.generatedAt;
              r19 = r19.p;
              r19 = r19[0];
              r19 = r19.snapshot;
              r19 = r19.sourceAt;
              r17 = r20 >= r19;
            case 652:
              handler = 1344;
              r18 = r17;
            case 655:
              handler = 1344;
              r17 = r1[2];
              r17[5] = r18;
              r17 = r17[3];
              if (!r17) { block = 958; continue; }
              r17 = r1[3];
              r17 = r17.p;
              r17 = r17[0];
              r17 = r17.snapshot;
              r17 = r17.syncedAt;
              if (r17 === r16) { block = 715; continue; }
              r17 = r1[2];
              r17 = r17[5];
              if (!r17) { block = 958; continue; }
            case 715:
              handler = 1344;
              r17 = r1[2];
              r18 = r1[3];
              r18 = r18.p;
              r19 = r18[0];
              r20 = r19.emptyLists;
              r19 = r20.reset;
              r19 = Reflect.apply(r19, r20, []);
              r21 = r18[0];
              r20 = r21.update;
              r19 = {items: null, workspaces: null, loading: false, syncing: null, error: "", cachedAt: null, sourceAt: null, sessionsSourceAt: null, workspacesSourceAt: null, revision: null, sessionsRevision: "", workspacesRevision: "", derived: false, stale: false, servedBy: "", degraded: false};
              r22 = r17[3];
              r22 = r22.items;
              r19.items = r22;
              r22 = r17[3];
              r22 = r22.workspaces;
              r19.workspaces = r22;
              r18 = r18[0];
              r18 = r18.snapshot;
              r18 = r18.syncing;
              r19.syncing = r18;
              r18 = r17[3];
              r18 = r18.savedAt;
              r19.cachedAt = r18;
              r17 = r17[3];
              r18 = r17.generatedAt;
              if (r18) { block = 843; continue; }
              r18 = 0;
            case 843:
              handler = 1344;
              r17 = r1[2];
              r19.sourceAt = r18;
              r17 = r17[3];
              r18 = r17.generatedAt;
              if (r18) { block = 866; continue; }
              r18 = 0;
            case 866:
              handler = 1344;
              r17 = r1[2];
              r19.sessionsSourceAt = r18;
              r17 = r17[3];
              r18 = r17.generatedAt;
              if (r18) { block = 889; continue; }
              r18 = 0;
            case 889:
              handler = 1344;
              r17 = r1[2];
              r19.workspacesSourceAt = r18;
              r17 = r17[3];
              r22 = r17.revision;
              if (r22) { block = 913; continue; }
              r22 = r9;
            case 913:
              handler = 1344;
              r17 = r1[2];
              r18 = r1[3];
              r19.revision = r22;
              r19 = Reflect.apply(r20, r21, [r19]);
              r18 = r18.p;
              r19 = r18[0];
              r18 = r19.prefetchRecent;
              r17 = r17[3];
              r17 = r17.items;
              r17 = Reflect.apply(r18, r19, [r17]);
            case 958:
              handler = 1344;
              r17 = r1[2];
              r18 = r17[2];
              r1[6] = r10;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 993:
              handler = 1344;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 1012:
              handler = 1344;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 1021:
              handler = 1344;
              if (r3 === r5) { block = 1087; continue; }
              if (r3 === r4) { block = 1068; continue; }
              r17 = r1[2];
              r17[3] = r0;
              r18 = r17[1];
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 1068:
              handler = 1344;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 1087:
              handler = 1344;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 1096:
              handler = 1344;
              if (r3 === r5) { block = 1335; continue; }
              if (r3 === r4) { block = 1316; continue; }
              r1[3] = r15;
              r19 = H.scope(r14);
              r1[2] = r19;
              r19[0] = r13;
              r19[1] = r13;
              r19[2] = r13;
              r19[3] = r13;
              r19[4] = r13;
              r19[5] = r13;
              r19[6] = r13;
              r17 = r14[0];
              r17 = r17.membershipRevision;
              r19[0] = r17;
              r18 = r12[0];
              r17 = r12[1];
              r17 = r17[29];
              r17 = Reflect.apply(r18, r13, [r17]);
              r18 = r17.loadSessionCache;
              r17 = r14[0];
              r17 = r17.api;
              r17 = r17.session;
              r18 = Reflect.apply(r18, r13, [r17]);
              r20 = r12[0];
              r17 = r12[1];
              r17 = r17[13];
              r17 = Reflect.apply(r20, r13, [r17]);
              r20 = r17.hydrateSessionReadState;
              r17 = r14[0];
              r17 = r17.api;
              r17 = r17.session;
              r21 = Reflect.apply(r20, r13, [r17]);
              r20 = r21.then;
              r17 = make39028(r14);
              r17 = Reflect.apply(r20, r21, [r17]);
              r19[1] = r17;
              r20 = r14[0];
              r17 = r20.refresh;
              r17 = Reflect.apply(r17, r20, [r11]);
              r19[2] = r17;
              r1[6] = r5;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 1316:
              handler = 1344;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 1335:
              handler = 1344;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 1344:
              handler = -1;
              r17 = caught;
              r6 = r17;
              r1[4] = r17;
              r17 = r1[5];
              if (r16 === r17) { block = 1370; continue; }
              r1[6] = r7;
              block = 69; continue;
            case 1370:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 1379:
              handler = -1;
              if (r3 === r5) { block = 1411; continue; }
              if (r3 === r4) { block = 1399; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1399:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1411:
              handler = -1;
              throw r0;
            case 1413:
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

  // F39013
  function make39013(env) {
    return H.capture(function fn39013() {
      "use strict";
      const get_p = env.p;
      const value = get_p[0];
      const get_readAcks = value.readAcks;
      const get_set = get_readAcks.set;
      const value2 = env[0];
      const value3 = {at: null};
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value4 = Reflect.apply(get_now, global_Date, []);
      value3.at = value4;
      Reflect.apply(get_set, get_readAcks, [value2, value3]);
      const get_pruneReadAcks = value.pruneReadAcks;
      Reflect.apply(get_pruneReadAcks, value, []);
      return void 0;
    }, env);
  }

  // F39014
  function make39014(env) {
    return H.capture(function fn39014(arg1) {
      "use strict";
      const get_p = env.p;
      const value = get_p[0];
      const get_readAcks = value.readAcks;
      const get_delete = get_readAcks.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, get_readAcks, [value2]);
      throw arg1;
    }, env);
  }

  // F39015 · landed
  function make39015(env) {
    return H.capture(function landed() {
      "use strict";
      var r0, r1, r2, r3, r4, r5;
      r2 = env;
      r3 = env.p;
      r3 = r3[0];
      r5 = r3.listDoneEpoch;
      r4 = r2[1];
      r0 = r5 !== r4;
      if (!(r0)) {
        r5 = r3.appState;
        r4 = "active";
        r0 = r5 !== r4;
      }
      if (!(r0)) {
        r4 = r3.listResumeGeneration;
        r3 = r2[0];
        r3 = r3.generation;
        r0 = r4 !== r3;
      }
      if (!(r0)) {
        r2 = r2[0];
        r3 = r2.signal;
        r1 = null;
        r1 = r3 == r1;
        r2 = void 0;
        if (!(r1)) {
          r2 = r3.aborted;
        }
        r1 = true;
        r0 = r2 === r1;
      }
      return r0;
    }, env);
  }

  // F39016 · retry
  function make39016(env) {
    return H.capture(function retry() {
      "use strict";
      const get_p = env.p;
      const value = get_p[0];
      const get_refresh = value.refresh;
      const value2 = {replace: true, signal: null, resumeGeneration: null};
      const value3 = env[0];
      const get_signal = value3.signal;
      value2.signal = get_signal;
      const get_generation = value3.generation;
      value2.resumeGeneration = get_generation;
      Reflect.apply(get_refresh, value, [true, true, false, false, value2]);
      return void 0;
    }, env);
  }

  // F39017
  function make39017(env) {
    return H.capture(function fn39017() {
      "use strict";
      const value = env.p.p.p;
      const value2 = value[0];
      const value3 = value[1];
      const value4 = value3[4];
      const value5 = value2(value4);
      const get_readSessionLists = value5.readSessionLists;
      const get_p = env.p;
      const value6 = get_p[10];
      const get_controller = value6.controller;
      const value7 = make39224(env);
      const value8 = make39223(env);
      return get_readSessionLists(get_controller, value8, value7);
    }, env);
  }

  // F39018
  function make39018(env) {
    return H.capture(function fn39018(arg1) {
      "use strict";
      const get_ok = arg1.ok;
      return !get_ok;
    }, env);
  }

  // F39019
  function make39019(env) {
    return H.capture(function fn39019(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4;
      r3 = arg1;
      r4 = r3.ok;
      r1 = !r4;
      if (!(r4)) {
        r3 = r3.error;
        r0 = !r3;
        r0 = !r0;
        if (r0) {
          r0 = typeof r3 === "object";
        }
        if (r0) {
          r4 = r3.code;
          r3 = "mirror-envelope-unreadable";
          r0 = r4 === r3;
        }
        r1 = r0;
      }
      return r1;
    }, env);
  }

  // F39020
  function make39020(env) {
    return H.capture(function fn39020(arg1) {
      "use strict";
      const value = env[0];
      const get_readKey = value.readKey;
      const get_sessionId = arg1.sessionId;
      return Reflect.apply(get_readKey, value, [get_sessionId]);
    }, env);
  }

  // F39021
  function make39021(env) {
    return H.capture(function fn39021(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r3 = arg1;
            r4 = env.p.p;
            r10 = r4[0];
            r6 = r10.readKey;
            r4 = r3.sessionId;
            r8 = Reflect.apply(r6, r10, [r4]);
            r0 = r5[39];
            if (r0) { block = 55; continue; }
            r6 = r10.serverPending;
            r4 = r6.has;
            r4 = Reflect.apply(r4, r6, [r8]);
            if (r4) { block = 99; continue; }
          case 55:
            r7 = r10.serverPending;
            r6 = r7.set;
            r4 = r3.pendingInteraction;
            r4 = Reflect.apply(r6, r7, [r8, r4]);
            r7 = r10.serverPendingAt;
            r6 = r7.set;
            r4 = r5[35];
            r4 = Reflect.apply(r6, r7, [r8, r4]);
          case 99:
            r0 = r5[39];
            if (r0) { block = 125; continue; }
            r6 = r10.serverLastTurnError;
            r4 = r6.has;
            r4 = Reflect.apply(r4, r6, [r8]);
            if (r4) { block = 169; continue; }
          case 125:
            r7 = r10.serverLastTurnError;
            r6 = r7.set;
            r4 = r3.lastTurnError;
            r4 = Reflect.apply(r6, r7, [r8, r4]);
            r7 = r10.serverLastTurnErrorAt;
            r6 = r7.set;
            r4 = r5[35];
            r4 = Reflect.apply(r6, r7, [r8, r4]);
          case 169:
            r6 = r10.liveRunning;
            r4 = r6.get;
            r12 = Reflect.apply(r4, r6, [r8]);
            r0 = r5[39];
            if (r0) { block = 211; continue; }
            r6 = r10.serverRunning;
            r4 = r6.has;
            r4 = Reflect.apply(r4, r6, [r8]);
            if (r4) { block = 302; continue; }
          case 211:
            r7 = r10.serverRunning;
            r6 = r7.set;
            r4 = {running: null, at: null};
            r9 = env.p.p.p;
            r11 = r9[0];
            r9 = r9[1];
            r9 = r9[17];
            r1 = void 0;
            r9 = Reflect.apply(r11, r1, [r9]);
            r11 = r9.pickListedRunning;
            r13 = r3.running;
            r9 = r5[11];
            r9 = r9.generatedAt;
            r0 = true;
            r0 = r13 === r0;
            r9 = Reflect.apply(r11, r1, [r0, r9, r12]);
            r4.running = r9;
            r9 = r5[13];
            r4.at = r9;
            r4 = Reflect.apply(r6, r7, [r8, r4]);
          case 302:
            r6 = r10.serverRunning;
            r4 = r6.get;
            r4 = Reflect.apply(r4, r6, [r8]);
            r1 = null;
            r2 = r4 == r1;
            r0 = void 0;
            r11 = void 0;
            if (r2) { block = 336; continue; }
            r11 = r4.running;
          case 336:
            if (!(r11 == r1)) { block = 351; continue; }
            r4 = r3.running;
            r2 = true;
            r11 = r4 === r2;
          case 351:
            r6 = r10.optimisticRunning;
            r4 = r6.get;
            r9 = Reflect.apply(r4, r6, [r8]);
            r6 = r3;
            if (!r9) { block = 568; continue; }
            r13 = env.p.p.p;
            r7 = r13[0];
            r4 = r13[1];
            r4 = r4[17];
            r4 = Reflect.apply(r7, r0, [r4]);
            r7 = r4.paintedRunning;
            r4 = {listed: null, listedAt: null, liveAt: null, liveRunning: null, claim: null, now: null};
            r4.listed = r11;
            r11 = r5[35];
            r4.listedAt = r11;
            r11 = 0;
            if (!r12) { block = 467; continue; }
            r14 = r13[0];
            r13 = r13[1];
            r13 = r13[3];
            r13 = Reflect.apply(r14, r0, [r13]);
            r15 = r13.hostToLocal;
            r14 = r12.at;
            r13 = r5[34];
            r11 = Reflect.apply(r15, r0, [r14, r13]);
          case 467:
            r4.liveAt = r11;
            r11 = false;
            if (!r12) { block = 481; continue; }
            r11 = r12.running;
          case 481:
            r4.liveRunning = r11;
            r4.claim = r9;
            r9 = r5[13];
            r4.now = r9;
            r7 = Reflect.apply(r7, r0, [r4]);
            r4 = r7.settled;
            if (!r4) { block = 525; continue; }
            r9 = r5[36];
            r4 = r9.push;
            r4 = Reflect.apply(r4, r9, [r8]);
          case 525:
            r9 = r7.running;
            r4 = r3.running;
            r6 = r3;
            if (r9 === r4) { block = 568; continue; }
            r4 = {};
            r18 = r4;
            r17 = r3;
            r9 = H.spread(r18, r17);
            r7 = r7.running;
            H.own(r4, "running", r7);
            r6 = r4;
          case 568:
            r7 = r10.optimisticPending;
            r4 = r7.get;
            r9 = Reflect.apply(r4, r7, [r8]);
            r7 = r6;
            if (!r9) { block = 814; continue; }
            r4 = env.p.p.p;
            r11 = r4[0];
            r4 = r4[1];
            r4 = r4[19];
            r4 = Reflect.apply(r11, r0, [r4]);
            r4 = r4.paintedPending;
            r12 = r10.serverPending;
            r11 = r12.has;
            r11 = Reflect.apply(r11, r12, [r8]);
            if (r11) { block = 646; continue; }
            r11 = r3.pendingInteraction;
            block = 662; continue;
          case 646:
            r12 = r10.serverPending;
            r3 = r12.get;
            r11 = Reflect.apply(r3, r12, [r8]);
          case 662:
            r3 = {listed: null, listedAt: null, claim: null, now: null};
            r3.listed = r11;
            r12 = r10.serverPendingAt;
            r11 = r12.get;
            r11 = Reflect.apply(r11, r12, [r8]);
            if (!(r11 == r1)) { block = 700; continue; }
            r11 = r5[35];
          case 700:
            r3.listedAt = r11;
            r3.claim = r9;
            r9 = r5[13];
            r3.now = r9;
            r4 = Reflect.apply(r4, r0, [r3]);
            r3 = r4.settled;
            if (!r3) { block = 744; continue; }
            r9 = r5[37];
            r3 = r9.push;
            r3 = Reflect.apply(r3, r9, [r8]);
          case 744:
            r9 = r4.pendingInteraction;
            r3 = r6.pendingInteraction;
            r7 = r6;
            if (r9 === r3) { block = 814; continue; }
            r3 = {};
            r18 = r3;
            r17 = r6;
            r6 = H.spread(r18, r17);
            r6 = r4.pendingInteraction;
            if (r6 === r0) { block = 802; continue; }
            r4 = r4.pendingInteraction;
            r3.pendingInteraction = r4;
            r7 = r3;
            block = 814; continue;
          case 802:
            r4 = "pendingInteraction";
            r2 = delete r3[r4];
            r7 = r3;
          case 814:
            r4 = r10.optimisticErrors;
            r3 = r4.get;
            r9 = Reflect.apply(r3, r4, [r8]);
            r3 = r7;
            if (!r9) { block = 1117; continue; }
            r4 = env.p.p.p;
            r6 = r4[0];
            r4 = r4[1];
            r4 = r4[3];
            r4 = Reflect.apply(r6, r0, [r4]);
            r6 = r4.paintedTurnError;
            r11 = r10.serverLastTurnError;
            r4 = r11.has;
            r4 = Reflect.apply(r4, r11, [r8]);
            if (r4) { block = 892; continue; }
            r11 = r7.lastTurnError;
            block = 908; continue;
          case 892:
            r12 = r10.serverLastTurnError;
            r4 = r12.get;
            r11 = Reflect.apply(r4, r12, [r8]);
          case 908:
            r4 = {listed: null, listedAt: null, claim: null, now: null};
            r4.listed = r11;
            r11 = r10.serverLastTurnErrorAt;
            r10 = r11.get;
            r10 = Reflect.apply(r10, r11, [r8]);
            if (!(r10 == r1)) { block = 946; continue; }
            r10 = r5[35];
          case 946:
            r4.listedAt = r10;
            r4.claim = r9;
            r9 = r5[13];
            r4.now = r9;
            r4 = Reflect.apply(r6, r0, [r4]);
            r6 = r4.settled;
            if (!r6) { block = 990; continue; }
            r6 = r5[38];
            r5 = r6.push;
            r5 = Reflect.apply(r5, r6, [r8]);
          case 990:
            r6 = r4.lastTurnError;
            r5 = r7.lastTurnError;
            if (r5) { block = 1011; continue; }
            r4 = r7;
            if (!r6) { block = 1114; continue; }
          case 1011:
            if (!r5) { block = 1076; continue; }
            if (!r6) { block = 1076; continue; }
            r9 = r5.turn;
            r8 = r6.turn;
            if (!(r9 === r8)) { block = 1076; continue; }
            r9 = r5.at;
            r8 = r6.at;
            if (!(r9 === r8)) { block = 1076; continue; }
            r9 = r5.code;
            r8 = r6.code;
            if (!(r9 === r8)) { block = 1076; continue; }
            r8 = r5.message;
            r5 = r6.message;
            r4 = r7;
            if (r8 === r5) { block = 1114; continue; }
          case 1076:
            r5 = {};
            r18 = r5;
            r17 = r7;
            r7 = H.spread(r18, r17);
            if (r6) { block = 1105; continue; }
            r7 = "lastTurnError";
            r0 = delete r5[r7];
            r4 = r5;
            block = 1114; continue;
          case 1105:
            r5.lastTurnError = r6;
            r4 = r5;
          case 1114:
            r3 = r4;
          case 1117:
            return r3;
        }
      }
    }, env);
  }

  // F39022 · _loop
  function make39022(env) {
    return H.capture(function _loop(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = 0;
      return H.generator(make39225(scope));
    }, env);
  }

  // F39023 · _loop2
  function make39023(env) {
    return H.capture(function _loop2(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = 0;
      return H.generator(make39226(scope));
    }, env);
  }

  // F39024
  function make39024(env) {
    return H.capture(function fn39024(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r0 = H.scope(null);
      r1 = arg1;
      r0[0] = r1;
      r1 = env;
      r2 = r1[48];
      r1 = r2.find;
      r0 = make39227(r0);
      r3 = Reflect.apply(r1, r2, [r0]);
      r0 = void 0;
      if (r3) {
        r1 = env.p.p;
        r2 = r1[0];
        r1 = r2.decorateSession;
        r1 = Reflect.apply(r1, r2, [r3]);
        r0 = r1.blank;
      }
      return r0;
    }, env);
  }

  // F39025
  function make39025(env) {
    return H.capture(function fn39025(arg1) {
      "use strict";
      const value = env[0];
      const get_openSessionId = value.openSessionId;
      return get_openSessionId === arg1;
    }, env);
  }

  // F39026
  function make39026(env) {
    return H.capture(function fn39026(arg1) {
      "use strict";
      return arg1.sessionId;
    }, env);
  }

  // F39027
  function make39027(env) {
    return H.capture(function fn39027(arg1) {
      "use strict";
      const value = env[0];
      const get_archiveBlankForReaper = value.archiveBlankForReaper;
      return Reflect.apply(get_archiveBlankForReaper, value, [arg1]);
    }, env);
  }

  // F39028
  function make39028(env) {
    return H.capture(function fn39028() {
      "use strict";
      const value = env[0];
      const get_update = value.update;
      const value2 = {};
      return Reflect.apply(get_update, value, [value2]);
    }, env);
  }

  // F39029
  function make39029(env) {
    return H.capture(function fn39029(arg1) {
      "use strict";
      return arg1.sessionId;
    }, env);
  }

  // F39030
  function make39030(env) {
    return H.capture(function fn39030(arg1) {
      "use strict";
      const value = env[0];
      const get_lastAuthoritativeSessionIds = value.lastAuthoritativeSessionIds;
      const get_has = get_lastAuthoritativeSessionIds.has;
      const value2 = Reflect.apply(get_has, get_lastAuthoritativeSessionIds, [arg1]);
      return !value2;
    }, env);
  }

  // F39223
  function make39223(env) {
    return H.capture(function fn39223() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env.p.p;
      r1 = r1[0];
      r5 = r1.api;
      r4 = r5.sessionsPage;
      r2 = env.p;
      r3 = r2[3];
      r2 = void 0;
      if (!(r3)) {
        r1 = r1.snapshot;
        r1 = r1.sessionsRevision;
        if (!(r1)) {
          r1 = void 0;
        }
        r2 = r1;
      }
      r1 = env;
      r1 = r1[1];
      r1 = Reflect.apply(r4, r5, [r3, r2, r1]);
      return r1;
    }, env);
  }

  // F39224
  function make39224(env) {
    return H.capture(function fn39224() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env.p.p;
      r1 = r1[0];
      r5 = r1.api;
      r4 = r5.workspacesPage;
      r2 = env.p;
      r3 = r2[3];
      r2 = void 0;
      if (!(r3)) {
        r1 = r1.snapshot;
        r1 = r1.workspacesRevision;
        if (!(r1)) {
          r1 = void 0;
        }
        r2 = r1;
      }
      r1 = env;
      r1 = r1[1];
      r1 = Reflect.apply(r4, r5, [r3, r2, r1]);
      return r1;
    }, env);
  }

  // F39225 · _loop
  function make39225(env) {
    return H.capture(function _loop(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[1];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 215; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 178; continue; }
              handler = 167;
              r2 = r4;
              r1[1] = r4;
              r5 = 1;
              if (r3 === r5) { block = 158; continue; }
              if (r3 === r4) { block = 139; continue; }
              r5 = env.p;
              r7 = H.scope(null);
              r8 = r1[0];
              r7[0] = r8;
              r10 = r5[48];
              r9 = r10.some;
              r7 = make39293(r7);
              r7 = Reflect.apply(r9, r10, [r7]);
              if (r7) { block = 120; continue; }
              r5 = r5.p.p;
              r5 = r5[0];
              r7 = r5.contentSessions;
              r5 = r7.delete;
              r5 = Reflect.apply(r5, r7, [r8]);
            case 120:
              handler = 167;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 139:
              handler = 167;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 158:
              handler = 167;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 167:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 178:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 213; continue; }
              if (r3 === r4) { block = 201; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 201:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 213:
              handler = -1;
              throw r0;
            case 215:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
              r11 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r11);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F39226 · _loop2
  function make39226(env) {
    return H.capture(function _loop2(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[1];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 215; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 178; continue; }
              handler = 167;
              r2 = r4;
              r1[1] = r4;
              r5 = 1;
              if (r3 === r5) { block = 158; continue; }
              if (r3 === r4) { block = 139; continue; }
              r5 = env.p;
              r7 = H.scope(null);
              r8 = r1[0];
              r7[0] = r8;
              r10 = r5[48];
              r9 = r10.some;
              r7 = make39294(r7);
              r7 = Reflect.apply(r9, r10, [r7]);
              if (r7) { block = 120; continue; }
              r5 = r5.p.p;
              r5 = r5[0];
              r7 = r5.provisionalTitles;
              r5 = r7.delete;
              r5 = Reflect.apply(r5, r7, [r8]);
            case 120:
              handler = 167;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 139:
              handler = 167;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 158:
              handler = 167;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 167:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 178:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 213; continue; }
              if (r3 === r4) { block = 201; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 201:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 213:
              handler = -1;
              throw r0;
            case 215:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
              r11 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r11);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F39227
  function make39227(env) {
    return H.capture(function fn39227(arg1) {
      "use strict";
      const get_sessionId = arg1.sessionId;
      const value = env[0];
      return get_sessionId === value;
    }, env);
  }

  // F39293
  function make39293(env) {
    return H.capture(function fn39293(arg1) {
      "use strict";
      const get_sessionId = arg1.sessionId;
      const value = env[0];
      return get_sessionId === value;
    }, env);
  }

  // F39294
  function make39294(env) {
    return H.capture(function fn39294(arg1) {
      "use strict";
      const get_sessionId = arg1.sessionId;
      const value = env[0];
      return get_sessionId === value;
    }, env);
  }

  return make2157(void 0);
};
