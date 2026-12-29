// Metro 1751 · ApiTransport
const {createAutoRoute} = require('./autoRoute');
module.exports = function(H) {
  // F1752
  function make1752(env) {
    return H.capture(function module1751(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r5 = H.scope(env);
      r9 = metroRequire;
      r5[0] = r9;
      r4 = exports;
      r6 = dependencies;
      r5[1] = r6;
      r3 = globalThis;
      r11 = H.globalValue("Object");
      r10 = r11.defineProperty;
      r8 = "__esModule";
      r7 = {value: true};
      r7 = Reflect.apply(r10, r11, [r4, r8, r7]);
      r2 = void 0;
      r4.ApiTransport = r2;
      r7 = r6[0];
      r8 = Reflect.apply(r9, r2, [r7]);
      r7 = r8.default;
      r6 = r6[1];
      r6 = Reflect.apply(r9, r2, [r6]);
      r6 = Reflect.apply(r7, r8, [r6]);
      r5[2] = r6;
      r1 = 1;
      r5[3] = r1;
      r1 = 4;
      r5[4] = r1;
      r1 = 60000;
      r5[5] = r1;
      r0 = 600000;
      r5[6] = r0;
      r0 = 120000;
      r5[7] = r0;
      r0 = 600;
      r5[8] = r0;
      r0 = 3000;
      r5[9] = r0;
      r0 = 30000;
      r5[10] = r0;
      r5[11] = r1;
      r6 = H.globalValue("WeakSet");
      r7 = void 0;
      r15 = r7;
      r6 = Reflect.construct(r6, []);
      r6 = H.isObject(r6) ? r6 : r7;
      r5[12] = r6;
      r3 = H.globalValue("WeakMap");
      r6 = void 0;
      r15 = r6;
      r3 = Reflect.construct(r3, []);
      r3 = H.isObject(r3) ? r3 : r6;
      r5[13] = r3;
      r3 = make12038(r5); r6 = r3.prototype;
      r7 = r6;
      r8 = "watchRoutes";
      r6 = make12039(r2);
      H.own(r7, r8, r6, false);
      r8 = "notifyRouteFollowers";
      r6 = make12040(r2);
      H.own(r7, r8, r6, false);
      r8 = "notifyChannelPreferenceChanged";
      r6 = make12041(r2);
      H.own(r7, r8, r6, false);
      r8 = "suspendedAmong";
      r6 = make12042(r2);
      H.own(r7, r8, r6, false);
      r8 = "noteStreamRouteFailed";
      r6 = make12043(r5);
      H.own(r7, r8, r6, false);
      r8 = "resetRouteWindows";
      r6 = make12044(r5);
      H.own(r7, r8, r6, false);
      r8 = "noteNetworkChanged";
      r6 = make12045(r5);
      H.own(r7, r8, r6, false);
      r8 = "noteProbeSample";
      r6 = make12046(r5);
      H.own(r7, r8, r6, false);
      r8 = "budget";
      r6 = make12047(r2);
      H.own(r7, r8, r6, false);
      r8 = "probeBudgetMs";
      r6 = make12048(r5);
      H.own(r7, r8, r6, false);
      r8 = "longRequestBudget";
      r6 = make12049(r5);
      H.own(r7, r8, r6, false);
      r8 = "warmUpLanOnce";
      r6 = make12050(r5);
      H.own(r7, r8, r6, false);
      r8 = "discoverLan";
      r6 = make12051(r5);
      H.own(r7, r8, r6, false);
      r8 = "lanExcludedByMode";
      r6 = make12052(r5);
      H.own(r7, r8, r6, false);
      r8 = "isLanRouteUsable";
      r6 = make12053(r5);
      H.own(r7, r8, r6, false);
      r8 = "runLanDiscovery";
      r6 = make12054(r5);
      H.own(r7, r8, r6, false);
      r8 = "noteLanUnreachable";
      r6 = make12055(r5);
      H.own(r7, r8, r6, false);
      r8 = "refreshRelayInfo";
      r6 = make12056(r5);
      H.own(r7, r8, r6, false);
      r8 = "base";
      r6 = make12057(r2);
      H.own(r7, r8, r6, false);
      r8 = "connectionBases";
      r6 = make12058(r2);
      H.own(r7, r8, r6, false);
      r8 = "connectionBasesForWrite";
      r6 = make12059(r5);
      H.own(r7, r8, r6, false);
      r8 = "connectionRoutes";
      r6 = make12060(r5);
      H.own(r7, r8, r6, false);
      r8 = "connectionChannel";
      r6 = make12061(r2);
      H.own(r7, r8, r6, false);
      r8 = "isRelayAddressWaiting";
      r6 = make12062(r2);
      H.own(r7, r8, r6, false);
      r8 = "lanProvenAt";
      r6 = make12063(r2);
      H.accessors(r7, r8, r6, r2, false);
      r8 = "ipv6ProvenAt";
      r6 = make12064(r2);
      H.accessors(r7, r8, r6, r2, false);
      r8 = "rankOutdoorRoutes";
      r6 = make12065(r5);
      H.own(r7, r8, r6, false);
      r8 = "markChannelProven";
      r6 = make12066(r2);
      H.own(r7, r8, r6, false);
      r8 = "channelAddress";
      r6 = make12067(r5);
      H.own(r7, r8, r6, false);
      r8 = "headers";
      r6 = make12068(r5);
      H.own(r7, r8, r6, false);
      r8 = "routeCandidates";
      r6 = make12069(r5);
      H.own(r7, r8, r6, false);
      r8 = "publishRoute";
      r6 = make12070(r5);
      H.own(r7, r8, r6, false);
      r8 = "noteChannelFailure";
      r6 = make12071(r5);
      H.own(r7, r8, r6, false);
      r8 = "isSuspectChannel";
      r6 = make12072(r2);
      H.own(r7, r8, r6, false);
      r8 = "noteRouteFailure";
      r6 = make12073(r2);
      H.own(r7, r8, r6, false);
      r8 = "controlBody";
      r6 = make12074(r5);
      H.own(r7, r8, r6, false);
      r8 = "adoptRelayMigration";
      r6 = make12075(r5);
      H.own(r7, r8, r6, false);
      r8 = "muxRetain";
      r6 = make12076(r2);
      H.own(r7, r8, r6, false);
      r8 = "muxWarm";
      r6 = make12077(r2);
      H.own(r7, r8, r6, false);
      r8 = "muxPause";
      r6 = make12078(r2);
      H.own(r7, r8, r6, false);
      r8 = "muxClose";
      r6 = make12079(r2);
      H.own(r7, r8, r6, false);
      r8 = "tryMuxRequest";
      r6 = make12080(r5);
      H.own(r7, r8, r6, false);
      r8 = "correctClock";
      r6 = make12081(r5);
      H.own(r7, r8, r6, false);
      r8 = "request";
      r6 = make12082(r5);
      H.own(r7, r8, r6, false);
      r8 = "envelopeContext";
      r6 = make12083(r5);
      H.own(r7, r8, r6, false);
      r8 = "prepareEnvelope";
      r6 = make12084(r5);
      H.own(r7, r8, r6, false);
      r6 = "unwrap";
      r5 = make12085(r5);
      H.own(r7, r6, r5, false);
      r4.ApiTransport = r3;
      return r2;
    }, env);
  }

  // F12038 · ApiTransport
  function make12038(env) {
    return H.capture(function ApiTransport(arg1, arg2) {
      "use strict";
      const scope = H.scope(env);
      const get_target = new.target;
      const get_prototype = get_target.prototype;
      const value = H.objectOf(get_prototype);
      scope[0] = value;
      const scope2 = H.scope(env);
      scope2[0] = value;
      H.own(value, "sessionsInFlight", null);
      H.own(value, "routeUpdateOrdinal", 0);
      H.own(value, "consecutiveRouteFailures", 0);
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[2];
      const value5 = value2(value4);
      const get_createTimebase = value5.createTimebase;
      const value6 = {stress: null};
      value6.stress = make23512(env);
      const value7 = get_createTimebase(value6);
      H.own(value, "timebase", value7);
      const value8 = value3[4];
      const value9 = value2(value8);
      const get_createChannelLedger = value9.createChannelLedger;
      const value10 = {backoffMs: null, addressOf: null};
      value10.backoffMs = make23513(scope2);
      value10.addressOf = make23514(scope2);
      const value11 = get_createChannelLedger(value10);
      H.own(value, "ledger", value11);
      H.own(value, "outdoorRaceInFlight", null);
      H.own(value, "outdoorRankInFlight", null);
      H.own(value, "lastOutdoorRankAt", 0);
      H.own(value, "lastLanDiscoveryAt", 0);
      H.own(value, "lanDiscoveryInFlight", null);
      H.own(value, "relayInfoInFlight", null);
      H.own(value, "lastRelayInfoAt", 0);
      H.own(value, "subagentCatalogUnsupported", false);
      const global_Set = H.globalValue("Set");
      const value12 = Reflect.construct(global_Set, []);
      const value13 = H.isObject(value12) ? value12 : void 0;
      H.own(value, "routeFollowers", value13);
      H.own(value, "notifiedRoute", "");
      H.own(value, "writesAvoidLanUntil", 0);
      H.own(value, "lanWarmupStarted", false);
      value.s = arg1;
      value.session = arg1;
      value.onSessionChanged = arg2;
      const value14 = value3[5];
      const value15 = value2(value14);
      const get_MuxManager = value15.MuxManager;
      const value16 = {urlsProvider: null, headersProvider: null, connectTimeoutMs: null, rttMs: null, backoffMs: null, onDead: null};
      value16.urlsProvider = make23515(scope);
      value16.headersProvider = make23516(scope);
      value16.connectTimeoutMs = make23517(scope);
      value16.rttMs = make23518(scope);
      value16.backoffMs = make23519(scope);
      value16.onDead = make23520(scope);
      const value17 = Reflect.construct(get_MuxManager, [value16]);
      const value18 = H.isObject(value17) ? value17 : void 0;
      value.muxManager = value18;
      const load = slot => value2(value3[slot]);
      value.autoRoute = createAutoRoute(value, {
        warmupMs: env[8],
        network: () => load(11),
        isLocal: (channel, url) => load(23).isInternalDirectChannel(channel, url),
        canProbe: () => load(17).localNetworkPermissionReady(),
        probeLan: (session, url) => load(18).probePairedLan(session, url),
        connectionInfo: (session, url) => load(18).fetchConnectionInfo(session, url),
      });
      return value;
    }, env);
  }

  // F12039 · watchRoutes
  function make12039(env) {
    return H.capture(function watchRoutes(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[1] = this;
      scope[0] = arg1;
      const get_routeFollowers = this.routeFollowers;
      const get_add = get_routeFollowers.add;
      Reflect.apply(get_add, get_routeFollowers, [arg1]);
      return make23521(scope);
    }, env);
  }

  // F12040 · notifyRouteFollowers
  function make12040(env) {
    return H.capture(function notifyRouteFollowers() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = arguments[0];
              r0 = void 0;
              if (!(r4 === r0)) { block = 11; continue; }
              r4 = false;
            case 11:
              handler = -1;
              r1 = this;
              r3 = void 0;
              r8 = r1.routeFollowers;
              r5 = [];
              r7 = 0;
              r9 = r5;
              r1 = H.append(r9, r8, r7);
              r1 = r5;
              r2 = H.begin(r1);
            case 41:
              handler = -1;
              r5 = r1;
              step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
              r6 = r2;
              if (r6 === r0) { block = 79; continue; }
              handler = 72;
              r3 = r5;
              handler = 68;
              r5 = r3;
              r5 = Reflect.apply(r5, r0, [r4]);
              block = 70; continue;
            case 68:
              handler = 72;
              r5 = caught;
            case 70:
              handler = 72;
              block = 41; continue;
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

  // F12041 · notifyChannelPreferenceChanged
  function make12041(env) {
    return H.capture(function notifyChannelPreferenceChanged() {
      "use strict";
      this.autoRoute.reset();
      const get_muxManager = this.muxManager;
      const get_wake = get_muxManager.wake;
      Reflect.apply(get_wake, get_muxManager, [true]);
      const get_notifyRouteFollowers = this.notifyRouteFollowers;
      Reflect.apply(get_notifyRouteFollowers, this, [true]);
      return void 0;
    }, env);
  }

  // F12042 · suspendedAmong
  function make12042(env) {
    return H.capture(function suspendedAmong(arg1) {
      "use strict";
      const get_ledger = this.ledger;
      const get_suspendedAmong = get_ledger.suspendedAmong;
      return Reflect.apply(get_suspendedAmong, get_ledger, [arg1]);
    }, env);
  }

  // F12043 · noteStreamRouteFailed
  function make12043(env) {
    return H.capture(function noteStreamRouteFailed(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = arg1;
      if (!(r3)) {
        r0 = void 0;
        return r0;
      }
      r1 = this;
      r2 = env;
      r6 = arg2;
      r5 = r1.noteChannelFailure;
      r4 = {url: null, channel: null};
      r4.url = r3;
      r4.channel = r6;
      r4 = Reflect.apply(r5, r1, [r4]);
      r5 = r2[0];
      r4 = r2[1];
      r2 = r4[8];
      r0 = void 0;
      r2 = Reflect.apply(r5, r0, [r2]);
      r2 = r2.noteStreamDrop;
      r4 = r4[9];
      r4 = Reflect.apply(r5, r0, [r4]);
      r4 = r4.sessionDeviceId;
      r1 = r1.s;
      r1 = Reflect.apply(r4, r0, [r1]);
      r1 = Reflect.apply(r2, r0, [r3, r1]);
      return r0;
    }, env);
  }

  // F12044 · resetRouteWindows
  function make12044(env) {
    return H.capture(function resetRouteWindows() {
      "use strict";
      this.autoRoute.reset();
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r6 = arguments[0];
      r1 = void 0;
      if (!(!(r6 === r1))) {
        r6 = false;
      }
      r3 = this;
      r4 = env;
      r7 = r3.muxManager;
      r5 = r7.wake;
      r2 = !r3.autoRoute.busy();
      r5 = Reflect.apply(r5, r7, [r2]);
      r7 = r4[0];
      r4 = r4[1];
      r5 = r4[10];
      r5 = Reflect.apply(r7, r1, [r5]);
      r5 = r5.resetRouteFacts;
      r4 = r4[9];
      r4 = Reflect.apply(r7, r1, [r4]);
      r7 = r4.sessionDeviceId;
      r4 = r3.s;
      r4 = Reflect.apply(r7, r1, [r4]);
      r4 = Reflect.apply(r5, r1, [r4]);
      r4 = r3.routeUpdateOrdinal;
      r0 = 1;
      r4 = r4 + r0;
      r3.routeUpdateOrdinal = r4;
      r2 = null;
      r3.outdoorRaceInFlight = r2;
      r3.outdoorRankInFlight = r2;
      r0 = 0;
      r3.lastOutdoorRankAt = r0;
      r5 = r3.ledger;
      r4 = r5.clear;
      r4 = Reflect.apply(r4, r5, [r6]);
      r4 = r3.timebase;
      r3 = r4.reset;
      r3 = Reflect.apply(r3, r4, []);
      return r1;
    }, env);
  }

  // F12045 · noteNetworkChanged
  function make12045(env) {
    return H.capture(function noteNetworkChanged(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r4 = r2[0];
      r2 = r2[1];
      r3 = r2[11];
      r1 = void 0;
      r3 = Reflect.apply(r4, r1, [r3]);
      r3 = r3.isRecentFlapRestore;
      r3 = Reflect.apply(r3, r1, []);
      if (!(r3)) {
        r3 = this;
        r5 = arg1;
        r6 = r3.resetRouteWindows;
        r6 = Reflect.apply(r6, r3, [r5]);
        r6 = globalThis;
        r7 = H.globalValue("Date");
        r6 = r7.now;
        r7 = Reflect.apply(r6, r7, []);
        r8 = r3.budget;
        r6 = "writeGrace";
        r6 = Reflect.apply(r8, r3, [r6]);
        r6 = r7 + r6;
        r3.writesAvoidLanUntil = r6;
        r6 = r3.s;
        r6.connectionLatencyMs = r1;
        r0 = 0;
        r3.lastLanDiscoveryAt = r0;
        r3.lastOutdoorRankAt = r0;
        if (r5) r3.autoRoute.prepare();
        if (!(r5)) {
          r5 = r3.noteLanUnreachable;
          r5 = Reflect.apply(r5, r3, []);
          r2 = r2[12];
          r2 = Reflect.apply(r4, r1, [r2]);
          r2 = r2.raceOutdoorRoutes;
          r2 = Reflect.apply(r2, r1, [r3]);
        }
        return r1;
      }
      return r1;
    }, env);
  }

  // F12046 · noteProbeSample
  function make12046(env) {
    return H.capture(function noteProbeSample(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = this;
      r3 = env;
      r4 = arg1;
      r5 = r3[0];
      r3 = r3[1];
      r6 = r3[13];
      r1 = void 0;
      r6 = Reflect.apply(r5, r1, [r6]);
      r7 = r6.budgetOf;
      r6 = arg2;
      r7 = Reflect.apply(r7, r1, [r6]);
      r6 = "tunnel";
      if (!(r7 === r6)) {
        r7 = r2.timebase;
        r6 = r7.noteRoundTrip;
        r6 = Reflect.apply(r6, r7, [r4]);
        if (!(!(typeof r4 === "number"))) {
          r6 = globalThis;
          r7 = H.globalValue("Number");
          r6 = r7.isFinite;
          r6 = Reflect.apply(r6, r7, [r4]);
          if (r6) {
            r0 = 0;
            if (!(!(r4 >= r0))) {
              r3 = r3[3];
              r3 = Reflect.apply(r5, r1, [r3]);
              r3 = r3.recordNetworkRequestMs;
              r3 = Reflect.apply(r3, r1, [r4]);
            }
          }
        }
        return r1;
      }
      r3 = r2.timebase;
      r2 = r3.noteTunnelConnect;
      r2 = Reflect.apply(r2, r3, [r4]);
      return r1;
    }, env);
  }

  // F12047 · budget
  function make12047(env) {
    return H.capture(function budget(arg1) {
      "use strict";
      const get_timebase = this.timebase;
      const get_budget = get_timebase.budget;
      return Reflect.apply(get_budget, get_timebase, [arg1]);
    }, env);
  }

  // F12048 · probeBudgetMs
  function make12048(env) {
    return H.capture(function probeBudgetMs() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = this;
      r4 = arguments[0];
      r0 = void 0;
      if (!(!(r4 === r0))) {
        r2 = r1.s;
        r4 = r2.baseUrl;
      }
      r2 = env;
      r6 = r2[0];
      r5 = r2[1];
      r2 = r5[14];
      r2 = Reflect.apply(r6, r0, [r2]);
      r2 = r2.candidateProbeBudgetMs;
      r3 = r5[8];
      r3 = Reflect.apply(r6, r0, [r3]);
      r3 = r3.freshRouteLatencyOf;
      r5 = r5[9];
      r5 = Reflect.apply(r6, r0, [r5]);
      r5 = r5.sessionDeviceId;
      r1 = r1.s;
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = Reflect.apply(r3, r0, [r4, r1]);
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F12049 · longRequestBudget
  function make12049(env) {
    return H.capture(function longRequestBudget() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = arguments[0];
      r1 = void 0;
      if (!(!(r5 === r1))) {
        r5 = "";
      }
      r2 = env;
      r7 = r5.includes;
      r6 = r2[0];
      r3 = r2[1];
      r4 = r3[15];
      r4 = Reflect.apply(r6, r1, [r4]);
      r4 = r4.PATH;
      r4 = r4.extensionCatalogArchive;
      r4 = Reflect.apply(r7, r5, [r4]);
      if (!(r4)) {
        r4 = r5.includes;
        r3 = r3[15];
        r3 = Reflect.apply(r6, r1, [r3]);
        r3 = r3.PATH;
        r3 = r3.extensionDevArchive;
        r3 = Reflect.apply(r4, r5, [r3]);
        if (!(r3)) {
          r7 = this;
          r3 = globalThis;
          r4 = H.globalValue("Math");
          r3 = r4.min;
          r6 = r7.budget;
          r5 = "request";
          r5 = Reflect.apply(r6, r7, [r5]);
          r1 = r2[4];
          r0 = r5 * r1;
          r1 = r2[5];
          r3 = Reflect.apply(r3, r4, [r0, r1]);
          return r3;
        }
      }
      r1 = r2[6];
      return r1;
    }, env);
  }

  // F12050 · warmUpLanOnce
  function make12050(env) {
    return H.capture(function warmUpLanOnce() {
      "use strict";
      const scope = H.scope(env);
      scope[0] = this;
      const value = env[2];
      const get_default = value.default;
      const value2 = make23522(scope);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F12051 · discoverLan
  function make12051(env) {
    return H.capture(function discoverLan() {
      "use strict";
      const discovery = this.autoRoute.discover();
      if (discovery) return discovery;
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r0 = void 0;
      r1 = void 0;
      r3 = this;
      r2 = H.scope(null);
      r2[0] = r3;
      r4 = env;
      r4 = r4[2];
      r4 = r4.default;
      r2 = make23523(r2);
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

  // F12052 · lanExcludedByMode
  function make12052(env) {
    return H.capture(function lanExcludedByMode() {
      "use strict";
      if (this.autoRoute.cellular()) return true;
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = this;
      r1 = r1.s;
      r3 = r1.channelMode;
      if (!(r3)) {
        r0 = false;
        return r0;
      }
      r1 = env;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[13];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r2 = r1.CHANNEL_MODES;
      r1 = r2.includes;
      r1 = Reflect.apply(r1, r2, [r3]);
      if (r1) {
        r2 = "auto";
        r1 = r3 !== r2;
      }
      if (r1) {
        r2 = "lan";
        r1 = r3 !== r2;
      }
      return r1;
    }, env);
  }

  // F12053 · isLanRouteUsable
  function make12053(env) {
    return H.capture(function isLanRouteUsable() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = this;
      r3 = env;
      r6 = r3[0];
      r3 = r3[1];
      r4 = r3[16];
      r1 = void 0;
      r4 = Reflect.apply(r6, r1, [r4]);
      r5 = r4.urlDialBase;
      r4 = r2.s;
      r4 = r4.lanBaseUrl;
      r4 = Reflect.apply(r5, r1, [r4]);
      r0 = !r4;
      r0 = !r0;
      if (r0) {
        r5 = r2.ledger;
        r4 = r5.isSuspended;
        r3 = r3[16];
        r3 = Reflect.apply(r6, r1, [r3]);
        r3 = r3.urlDialBase;
        r2 = r2.s;
        r2 = r2.lanBaseUrl;
        r3 = Reflect.apply(r3, r1, [r2]);
        r2 = "lan";
        r2 = Reflect.apply(r4, r5, [r2, r3]);
        r0 = !r2;
      }
      return r0;
    }, env);
  }

  // F12054 · runLanDiscovery
  function make12054(env) {
    return H.capture(function runLanDiscovery() {
      "use strict";
      const scope = H.scope(env);
      scope[0] = this;
      const value = env[2];
      const get_default = value.default;
      const value2 = make23524(scope);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F12055 · noteLanUnreachable
  function make12055(env) {
    return H.capture(function noteLanUnreachable() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      r4 = this;
      r5 = r4.s;
      r5 = r5.channelMode;
      r8 = "lan";
      if (!(r5 === r8)) {
        r5 = r4.s;
        r6 = r5.channelMode;
        r5 = "direct";
        if (!(r6 === r5)) {
          r5 = env;
          r11 = r4.ledger;
          r7 = r11.forgetProven;
          r10 = r5[0];
          r9 = r5[1];
          r6 = r9[16];
          r2 = void 0;
          r6 = Reflect.apply(r10, r2, [r6]);
          r12 = r6.urlDialBase;
          r6 = r4.s;
          r6 = r6.lanBaseUrl;
          r6 = Reflect.apply(r12, r2, [r6]);
          r6 = Reflect.apply(r7, r11, [r8, r6]);
          r6 = r9[3];
          r6 = Reflect.apply(r10, r2, [r6]);
          r6 = r6.currentNetworkStress;
          r7 = Reflect.apply(r6, r2, []);
          r6 = "good";
          if (!(r7 === r6)) {
            r1 = r5[11];
          } else {
            r1 = r5[10];
          }
          r7 = r4.ledger;
          r6 = r7.suspend;
          r12 = globalThis;
          r11 = H.globalValue("Math");
          r5 = r11.round;
          r14 = H.globalValue("Math");
          r13 = r14.max;
          r15 = r4.budget;
          r12 = "discovery";
          r12 = Reflect.apply(r15, r4, [r12]);
          r12 = Reflect.apply(r13, r14, [r12, r1]);
          r0 = 1.7;
          r0 = r12 * r0;
          r5 = Reflect.apply(r5, r11, [r0]);
          r9 = r9[16];
          r9 = Reflect.apply(r10, r2, [r9]);
          r9 = r9.urlDialBase;
          r4 = r4.s;
          r4 = r4.lanBaseUrl;
          r4 = Reflect.apply(r9, r2, [r4]);
          r4 = Reflect.apply(r6, r7, [r8, r5, r4]);
          return r2;
        }
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  // F12056 · refreshRelayInfo
  function make12056(env) {
    return H.capture(function refreshRelayInfo() {
      "use strict";
      const scope = H.scope(env);
      scope[0] = this;
      const value = env[2];
      const get_default = value.default;
      const value2 = make23525(scope);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F12057 · base
  function make12057(env) {
    return H.capture(function base(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r0 = this;
      r1 = r0.s;
      r1 = r1.baseUrl;
      r4 = "";
      r3 = r4;
      if (!(!(typeof r1 === "string"))) {
        r0 = r0.s;
        r3 = r0.baseUrl;
      }
      r1 = arg1;
      r2 = r3.replace;
      r0 = new RegExp("\\/+$", "");
      r0 = Reflect.apply(r2, r3, [r0, r4]);
      r0 = r0 + r1;
      return r0;
    }, env);
  }

  // F12058 · connectionBases
  function make12058(env) {
    return H.capture(function connectionBases() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arguments[0];
      r0 = void 0;
      if (!(!(r4 === r0))) {
        r4 = false;
      }
      r3 = this;
      r2 = r3.connectionRoutes;
      r4 = Reflect.apply(r2, r3, [r4]);
      r3 = r4.map;
      r2 = make23526(r0);
      r2 = Reflect.apply(r3, r4, [r2]);
      return r2;
    }, env);
  }

  // F12059 · connectionBasesForWrite
  function make12059(env) {
    return H.capture(function connectionBasesForWrite() {
      "use strict";
      const scope = H.scope(null);
      scope[0] = this;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[8];
      const value4 = value(value3);
      const get_urlsForWrite = value4.urlsForWrite;
      const get_connectionRoutes = this.connectionRoutes;
      const value5 = Reflect.apply(get_connectionRoutes, this, [true]);
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value6 = Reflect.apply(get_now, global_Date, []);
      const get_writesAvoidLanUntil = this.writesAvoidLanUntil;
      const value7 = value6 < get_writesAvoidLanUntil;
      const value8 = make23527(scope);
      return get_urlsForWrite(value5, value7, value8);
    }, env);
  }

  // F12060 · connectionRoutes
  function make12060(env) {
    return H.capture(function connectionRoutes() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arguments[0];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r2 = false;
      }
      r5 = this;
      if (!(r2)) {
        r2 = r5.routeCandidates;
        r2 = Reflect.apply(r2, r5, []);
      } else {
        r3 = env;
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[20];
        r3 = Reflect.apply(r4, r0, [r3]);
        r4 = r3.withoutMqtt;
        r3 = r5.routeCandidates;
        r3 = Reflect.apply(r3, r5, []);
        r2 = Reflect.apply(r4, r0, [r3]);
      }
      return r2;
    }, env);
  }

  // F12061 · connectionChannel
  function make12061(env) {
    return H.capture(function connectionChannel() {
      "use strict";
      var r0, r1;
      r0 = this;
      r0 = r0.s;
      r0 = r0.connectionChannel;
      if (!(r0)) {
        r0 = "unknown";
      }
      return r0;
    }, env);
  }

  // F12062 · isRelayAddressWaiting
  function make12062(env) {
    return H.capture(function isRelayAddressWaiting(arg1) {
      "use strict";
      const get_ledger = this.ledger;
      const get_isSuspended = get_ledger.isSuspended;
      return Reflect.apply(get_isSuspended, get_ledger, ["relay", arg1]);
    }, env);
  }

  // F12063 · get lanProvenAt
  function make12063(env) {
    return H.capture(function fn12063() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r0 = this;
      r3 = r0.ledger;
      r2 = r3.provenAtOf;
      r0 = r0.s;
      r1 = r0.lanBaseUrl;
      if (!(r1)) {
        r1 = "";
      }
      r0 = "lan";
      r0 = Reflect.apply(r2, r3, [r0, r1]);
      return r0;
    }, env);
  }

  // F12064 · get ipv6ProvenAt
  function make12064(env) {
    return H.capture(function fn12064() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r0 = this;
      r3 = r0.ledger;
      r2 = r3.provenAtOf;
      r0 = r0.s;
      r1 = r0.ipv6BaseUrl;
      if (!(r1)) {
        r1 = "";
      }
      r0 = "ipv6";
      r0 = Reflect.apply(r2, r3, [r0, r1]);
      return r0;
    }, env);
  }

  // F12065 · rankOutdoorRoutes
  function make12065(env) {
    return H.capture(function rankOutdoorRoutes(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[12];
      const value4 = value(value3);
      const get_rankOutdoorRoutes = value4.rankOutdoorRoutes;
      return get_rankOutdoorRoutes(this, arg1);
    }, env);
  }

  // F12066 · markChannelProven
  function make12066(env) {
    return H.capture(function markChannelProven(arg1, arg2) {
      "use strict";
      const get_ledger = this.ledger;
      const get_noteProven = get_ledger.noteProven;
      Reflect.apply(get_noteProven, get_ledger, [arg1, arg2]);
      return void 0;
    }, env);
  }

  // F12067 · channelAddress
  function make12067(env) {
    return H.capture(function channelAddress(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[21];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r3 = r2.specForChannel;
      r2 = arg1;
      r5 = Reflect.apply(r3, r0, [r2]);
      r1 = null;
      r1 = r5 == r1;
      r2 = void 0;
      if (!(r1)) {
        r3 = this;
        r4 = r5.addressOf;
        r3 = r3.s;
        r2 = Reflect.apply(r4, r5, [r3]);
      }
      if (!(r2)) {
        r2 = "";
      }
      return r2;
    }, env);
  }

  // F12068 · headers
  function make12068(env) {
    return H.capture(function headers() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = arguments[0];
      r0 = void 0;
      if (!(!(r5 === r0))) {
        r5 = false;
      }
      r2 = this;
      r3 = env;
      r4 = r3[0];
      r3 = r3[1];
      r3 = r3[7];
      r3 = Reflect.apply(r4, r0, [r3]);
      r4 = r3.authHeaders;
      r3 = r2.s;
      r2 = arguments[1];
      r2 = Reflect.apply(r4, r0, [r3, r5, r2]);
      return r2;
    }, env);
  }

  // F12069 · routeCandidates
  function make12069(env) {
    return H.capture(function routeCandidates() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r29 = this;
            r23 = H.scope(env);
            r23[10] = r29;
            r28 = arguments[0];
            r2 = void 0;
            if (!(r28 === r2)) { block = 21; continue; }
            r28 = false;
          case 21:
            r23[1] = r2;
            r23[2] = r2;
            r23[3] = r2;
            r23[4] = r2;
            r23[5] = r2;
            r23[6] = r2;
            r23[7] = r2;
            r23[8] = r2;
            r23[9] = r2;
            r23[0] = r2;
            r8 = r29.s;
            r23[1] = r8;
            r7 = r8.baseUrl;
            r21 = "";
            r11 = r21;
            if (!(typeof r7 === "string")) { block = 129; continue; }
            r9 = r8.baseUrl;
            r7 = r9.trim;
            r10 = Reflect.apply(r7, r9, []);
            r9 = r10.replace;
            r7 = new RegExp("\\/+$", "");
            r11 = Reflect.apply(r9, r10, [r7, r21]);
          case 129:
            r7 = env;
            r23[2] = r11;
            r12 = r7[0];
            r7 = r7[1];
            r9 = r7[16];
            r9 = Reflect.apply(r12, r2, [r9]);
            r10 = r9.urlDialBase;
            r9 = r8.lanBaseUrl;
            r14 = Reflect.apply(r10, r2, [r9]);
            r23[3] = r14;
            r9 = r7[16];
            r9 = Reflect.apply(r12, r2, [r9]);
            r10 = r9.urlDialBase;
            r9 = r8.lanManualBaseUrl;
            r15 = Reflect.apply(r10, r2, [r9]);
            r9 = r8.ipv6BaseUrl;
            r20 = r21;
            if (!(typeof r9 === "string")) { block = 257; continue; }
            r10 = r8.ipv6BaseUrl;
            r9 = r10.trim;
            r13 = Reflect.apply(r9, r10, []);
            r10 = r13.replace;
            r9 = new RegExp("\\/+$", "");
            r20 = Reflect.apply(r10, r13, [r9, r21]);
          case 257:
            r9 = r7[19];
            r9 = Reflect.apply(r12, r2, [r9]);
            r9 = r9.routableRelayAddresses;
            r37 = Reflect.apply(r9, r2, [r8]);
            r23[4] = r37;
            r10 = [];
            r23[5] = r10;
            r13 = make23528(r23);
            r23[6] = r13;
            r18 = r29.ledger;
            r17 = r18.isSuspended;
            r16 = r14;
            if (r16) { block = 319; continue; }
            r16 = r21;
          case 319:
            r9 = "lan";
            r33 = Reflect.apply(r17, r18, [r9, r16]);
            r19 = r29.ledger;
            r18 = r19.isSuspended;
            r17 = r20;
            if (r17) { block = 350; continue; }
            r17 = r21;
          case 350:
            r16 = "ipv6";
            r30 = Reflect.apply(r18, r19, [r16, r17]);
            r19 = r29.ledger;
            r18 = r19.isSuspended;
            r17 = r7[21];
            r17 = Reflect.apply(r12, r2, [r17]);
            r17 = r17.p2pAddressOf;
            r17 = Reflect.apply(r17, r2, [r8]);
            r27 = "p2p";
            r24 = Reflect.apply(r18, r19, [r27, r17]);
            r18 = r8.tunnelBaseUrl;
            r17 = r21;
            if (!(typeof r18 === "string")) { block = 459; continue; }
            r19 = r8.tunnelBaseUrl;
            r18 = r19.trim;
            r22 = Reflect.apply(r18, r19, []);
            r19 = r22.replace;
            r18 = new RegExp("\\/+$", "");
            r17 = Reflect.apply(r19, r22, [r18, r21]);
          case 459:
            r19 = r8.p2pBaseUrl;
            r18 = r21;
            if (!(typeof r19 === "string")) { block = 516; continue; }
            r22 = r8.p2pBaseUrl;
            r19 = r22.trim;
            r25 = Reflect.apply(r19, r22, []);
            r22 = r25.replace;
            r19 = new RegExp("\\/+$", "");
            r18 = Reflect.apply(r22, r25, [r19, r21]);
          case 516:
            r22 = r8.tcpBaseUrl;
            r19 = r21;
            if (!(typeof r22 === "string")) { block = 573; continue; }
            r25 = r8.tcpBaseUrl;
            r22 = r25.trim;
            r26 = Reflect.apply(r22, r25, []);
            r25 = r26.replace;
            r22 = new RegExp("\\/+$", "");
            r19 = Reflect.apply(r25, r26, [r22, r21]);
          case 573:
            r25 = r8.cloudflareBaseUrl;
            r22 = r21;
            if (!(typeof r25 === "string")) { block = 630; continue; }
            r26 = r8.cloudflareBaseUrl;
            r25 = r26.trim;
            r31 = Reflect.apply(r25, r26, []);
            r26 = r31.replace;
            r25 = new RegExp("\\/+$", "");
            r22 = Reflect.apply(r26, r31, [r25, r21]);
          case 630:
            r23[7] = r22;
            r25 = r8.channelMode;
            if (r25 === r9) { block = 752; continue; }
            r26 = r8.channelMode;
            r25 = "direct";
            if (r26 === r25) { block = 752; continue; }
            r26 = r8.channelMode;
            r25 = "wan";
            if (r26 === r25) { block = 752; continue; }
            r25 = r8.channelMode;
            if (r25 === r16) { block = 752; continue; }
            r26 = r8.channelMode;
            r25 = "tunnel";
            if (r26 === r25) { block = 752; continue; }
            r25 = r8.channelMode;
            if (r25 === r27) { block = 752; continue; }
            r26 = r8.channelMode;
            r25 = "tcp";
            if (r26 === r25) { block = 752; continue; }
            r26 = r8.channelMode;
            r25 = "cloudflare";
            if (r26 === r25) { block = 752; continue; }
            r26 = r8.channelMode;
            r32 = "auto";
            r25 = "custom";
            if (!(r26 === r25)) { block = 758; continue; }
          case 752:
            r32 = r8.channelMode;
          case 758:
            r25 = r7[24];
            r25 = Reflect.apply(r12, r2, [r25]);
            r31 = r25.mqttLockableRoute;
            r26 = r8.customRoutes;
            r34 = r8.customRouteUrl;
            r25 = r21;
            if (!(typeof r34 === "string")) { block = 836; continue; }
            r35 = r8.customRouteUrl;
            r34 = r35.trim;
            r36 = Reflect.apply(r34, r35, []);
            r35 = r36.replace;
            r34 = new RegExp("\\/+$", "");
            r25 = Reflect.apply(r35, r36, [r34, r21]);
          case 836:
            r25 = Reflect.apply(r31, r2, [r26, r25]);
            r26 = "custom";
            if (!(r32 === r26)) { block = 857; continue; }
            r31 = "auto";
            if (!r25) { block = 860; continue; }
          case 857:
            r31 = r32;
          case 860:
            r5 = r31 === r9;
            r3 = r5;
            if (!r3) { block = 873; continue; }
            r3 = !r14;
          case 873:
            if (r3) { block = 893; continue; }
            r32 = "direct";
            r4 = r31 === r32;
            if (!r4) { block = 890; continue; }
            r4 = !r15;
          case 890:
            r3 = r4;
          case 893:
            if (r3) { block = 909; continue; }
            r4 = r31 === r16;
            if (!r4) { block = 906; continue; }
            r4 = !r20;
          case 906:
            r3 = r4;
          case 909:
            if (r3) { block = 929; continue; }
            r32 = "tunnel";
            r4 = r31 === r32;
            if (!r4) { block = 926; continue; }
            r4 = !r17;
          case 926:
            r3 = r4;
          case 929:
            if (r3) { block = 966; continue; }
            r4 = r31 === r27;
            if (!r4) { block = 963; continue; }
            r32 = r7[22];
            r32 = Reflect.apply(r12, r2, [r32]);
            r32 = r32.p2pRouteReady;
            r32 = Reflect.apply(r32, r2, [r8, r18]);
            r4 = !r32;
          case 963:
            r3 = r4;
          case 966:
            if (r3) { block = 986; continue; }
            r32 = "tcp";
            r4 = r31 === r32;
            if (!r4) { block = 983; continue; }
            r4 = !r19;
          case 983:
            r3 = r4;
          case 986:
            if (r3) { block = 1006; continue; }
            r32 = "cloudflare";
            r4 = r31 === r32;
            if (!r4) { block = 1003; continue; }
            r4 = !r22;
          case 1003:
            r3 = r4;
          case 1006:
            if (r3) { block = 2641; continue; }
            r23[8] = r31;
            if (r5) { block = 2577; continue; }
            r32 = "direct";
            if (r31 === r32) { block = 2513; continue; }
            r32 = "tunnel";
            if (r31 === r32) { block = 2438; continue; }
            if (r31 === r27) { block = 2333; continue; }
            r27 = "tcp";
            if (r31 === r27) { block = 2258; continue; }
            if (r31 === r16) { block = 2197; continue; }
            r27 = "cloudflare";
            if (r31 === r27) { block = 2122; continue; }
            if (r31 === r26) { block = 1982; continue; }
            r26 = r7[13];
            r26 = Reflect.apply(r12, r2, [r26]);
            r35 = r26.CHANNELS;
            r34 = r35.filter;
            r26 = make23530(r2);
            r38 = Reflect.apply(r34, r35, [r26]);
            r23[9] = r38;
            r26 = make23531(r23);
            r34 = "wan";
            r5 = r31 === r34;
            r0 = 0;
            if (r5) { block = 1148; continue; }
            r3 = false;
            r3 = Reflect.apply(r26, r0, [r3]);
            block = 1157; continue;
          case 1148:
            r34 = make23529(r23);
            r3 = Reflect.apply(r34, r0, []);
          case 1157:
            r34 = make23532(r23);
            r23[0] = r34;
            if (!r33) { block = 1172; continue; }
            if (r14) { block = 1178; continue; }
          case 1172:
            r33 = [];
            block = 1189; continue;
          case 1178:
            r34 = [];
            r34[0] = r14;
            r33 = r34;
          case 1189:
            r35 = [];
            r43 = r35;
            r42 = r33;
            r41 = 0;
            r1 = H.append(r43, r42, r41);
            if (!r30) { block = 1211; continue; }
            if (r20) { block = 1217; continue; }
          case 1211:
            r30 = [];
            block = 1228; continue;
          case 1217:
            r33 = [];
            r33[0] = r20;
            r30 = r33;
          case 1228:
            r43 = r35;
            r42 = r30;
            r41 = r1;
            r1 = H.append(r43, r42, r41);
            if (!r24) { block = 1247; continue; }
            if (r18) { block = 1253; continue; }
          case 1247:
            r24 = [];
            block = 1264; continue;
          case 1253:
            r30 = [];
            r30[0] = r18;
            r24 = r30;
          case 1264:
            r43 = r35;
            r42 = r24;
            r41 = r1;
            r1 = H.append(r43, r42, r41);
            if (!r17) { block = 1301; continue; }
            r30 = r29.ledger;
            r24 = r30.isSuspended;
            r24 = Reflect.apply(r24, r30, [r32, r17]);
            if (r24) { block = 1307; continue; }
          case 1301:
            r24 = [];
            block = 1318; continue;
          case 1307:
            r30 = [];
            r30[0] = r17;
            r24 = r30;
          case 1318:
            r43 = r35;
            r42 = r24;
            r41 = r1;
            r1 = H.append(r43, r42, r41);
            r24 = r7[19];
            r24 = Reflect.apply(r12, r2, [r24]);
            r24 = r24.configuredRelayAddresses;
            r30 = Reflect.apply(r24, r2, [r8]);
            r24 = r30.includes;
            r30 = Reflect.apply(r24, r30, [r11]);
            r34 = "relay";
            r24 = r34;
            if (r30) { block = 1392; continue; }
            r30 = r7[9];
            r30 = Reflect.apply(r12, r2, [r30]);
            r30 = r30.channelOfAddress;
            r24 = Reflect.apply(r30, r2, [r8, r11]);
          case 1392:
            r30 = r35.includes;
            r30 = Reflect.apply(r30, r35, [r11]);
            if (r30) { block = 1573; continue; }
            r33 = H.scope(r23);
            r33[0] = r24;
            r33[1] = r11;
            if (!r5) { block = 1432; continue; }
            r30 = false;
            if (!(r24 === r34)) { block = 1546; continue; }
          case 1432:
            if (!(r24 === r34)) { block = 1451; continue; }
            r32 = r37.includes;
            r32 = Reflect.apply(r32, r37, [r11]);
            r30 = false;
            if (!r32) { block = 1546; continue; }
          case 1451:
            r30 = true;
            r32 = "auto";
            if (!(r31 === r32)) { block = 1546; continue; }
            r32 = r7[13];
            r32 = Reflect.apply(r12, r2, [r32]);
            r39 = r32.CHANNELS;
            r36 = r39.filter;
            r32 = make32190(r33);
            r39 = Reflect.apply(r36, r39, [r32]);
            r32 = r39.length;
            if (r32 > r0) { block = 1528; continue; }
            r32 = "unknown";
            r32 = r24 === r32;
            if (r32) { block = 1526; continue; }
            r36 = r38.some;
            r33 = make32192(r33);
            r32 = Reflect.apply(r36, r38, [r33]);
          case 1526:
            block = 1543; continue;
          case 1528:
            r36 = r39.some;
            r33 = make32191(r2);
            r32 = Reflect.apply(r36, r39, [r33]);
          case 1543:
            r30 = r32;
          case 1546:
            if (!r30) { block = 1573; continue; }
            r32 = r10.some;
            r30 = make23533(r23);
            r30 = Reflect.apply(r32, r10, [r30]);
            if (r30) { block = 1573; continue; }
            r3 = Reflect.apply(r13, r0, [r11, r24]);
          case 1573:
            r32 = r11;
            if (r11) { block = 1583; continue; }
            r32 = r37[0];
          case 1583:
            if (r32) { block = 1589; continue; }
            r32 = r21;
          case 1589:
            r30 = r34;
            if (!r11) { block = 1598; continue; }
            r30 = r24;
          case 1598:
            r33 = r10.length;
            if (r33) { block = 1782; continue; }
            r33 = r35.includes;
            r33 = Reflect.apply(r33, r35, [r32]);
            if (r33) { block = 1782; continue; }
            r35 = H.scope(r23);
            r35[0] = r30;
            r36 = r32;
            if (!(r36 === r2)) { block = 1646; continue; }
            r36 = r11;
          case 1646:
            r35[1] = r36;
            if (!r5) { block = 1659; continue; }
            r33 = false;
            if (!(r30 === r34)) { block = 1773; continue; }
          case 1659:
            if (!(r30 === r34)) { block = 1678; continue; }
            r34 = r37.includes;
            r34 = Reflect.apply(r34, r37, [r36]);
            r33 = false;
            if (!r34) { block = 1773; continue; }
          case 1678:
            r33 = true;
            r34 = "auto";
            if (!(r31 === r34)) { block = 1773; continue; }
            r34 = r7[13];
            r34 = Reflect.apply(r12, r2, [r34]);
            r37 = r34.CHANNELS;
            r36 = r37.filter;
            r34 = make32190(r35);
            r37 = Reflect.apply(r36, r37, [r34]);
            r34 = r37.length;
            if (r34 > r0) { block = 1755; continue; }
            r34 = "unknown";
            r34 = r30 === r34;
            if (r34) { block = 1753; continue; }
            r36 = r38.some;
            r35 = make32192(r35);
            r34 = Reflect.apply(r36, r38, [r35]);
          case 1753:
            block = 1770; continue;
          case 1755:
            r36 = r37.some;
            r35 = make32191(r2);
            r34 = Reflect.apply(r36, r37, [r35]);
          case 1770:
            r33 = r34;
          case 1773:
            if (!r33) { block = 1782; continue; }
            r5 = Reflect.apply(r13, r0, [r32, r30]);
          case 1782:
            r30 = "auto";
            r5 = r31 === r30;
            if (!r5) { block = 1800; continue; }
            r3 = true;
            r3 = Reflect.apply(r26, r0, [r3]);
          case 1800:
            r26 = r7[8];
            r26 = Reflect.apply(r12, r2, [r26]);
            r31 = r26.orderRouteCandidates;
            r30 = r29.ledger;
            r26 = r30.suspendedAmong;
            r41 = Reflect.apply(r26, r30, [r10]);
            r26 = r7[9];
            r26 = Reflect.apply(r12, r2, [r26]);
            r26 = r26.sessionDeviceId;
            r40 = Reflect.apply(r26, r2, [r8]);
            r44 = void 0;
            r43 = r10;
            r42 = r11;
            r26 = Reflect.apply(r31, r44, [r43, r42, r41, r40]);
            if (!r5) { block = 1940; continue; }
            if (!r22) { block = 1940; continue; }
            r30 = r29.ledger;
            r29 = r30.isSuspended;
            r29 = Reflect.apply(r29, r30, [r27, r22]);
            if (r29) { block = 1940; continue; }
            if (!r28) { block = 1898; continue; }
            if (!(r24 === r27)) { block = 1940; continue; }
          case 1898:
            r24 = r26.some;
            r23 = make23534(r23);
            r23 = Reflect.apply(r24, r26, [r23]);
            if (r23) { block = 1940; continue; }
            r24 = r26.push;
            r23 = {url: null, channel: "cloudflare"};
            r23.url = r22;
            r23 = Reflect.apply(r24, r26, [r23]);
          case 1940:
            r23 = r7[25];
            r23 = Reflect.apply(r12, r2, [r23]);
            r24 = r23.pinPublicLast;
            r23 = r7[20];
            r23 = Reflect.apply(r12, r2, [r23]);
            r23 = r23.pinMqttLast;
            r23 = Reflect.apply(r23, r2, [r26]);
            r23 = Reflect.apply(r24, r2, [r23]);
            return r5 ? this.autoRoute.order(r23) : r23;
          case 1982:
            r24 = r21;
            if (!r25) { block = 2014; continue; }
            r21 = r7[16];
            r21 = Reflect.apply(r12, r2, [r21]);
            r23 = r21.customRouteDialBase;
            r21 = r8.instanceId;
            r24 = Reflect.apply(r23, r2, [r25, r21]);
          case 2014:
            if (r24) { block = 2023; continue; }
            r21 = [];
            block = 2120; continue;
          case 2023:
            r23 = r7[8];
            r23 = Reflect.apply(r12, r2, [r23]);
            r26 = r23.orderRouteCandidates;
            r23 = {url: null, channel: "custom", transport: null};
            r23.url = r24;
            r24 = r7[20];
            r24 = Reflect.apply(r12, r2, [r24]);
            r24 = r24.mqttTransportOf;
            r24 = Reflect.apply(r24, r2, [r25]);
            r23.transport = r24;
            r25 = [];
            r25[0] = r23;
            r23 = r7[9];
            r23 = Reflect.apply(r12, r2, [r23]);
            r23 = r23.sessionDeviceId;
            r40 = Reflect.apply(r23, r2, [r8]);
            r41 = [];
            r44 = void 0;
            r43 = r25;
            r42 = r11;
            r21 = Reflect.apply(r26, r44, [r43, r42, r41, r40]);
          case 2120:
            return r21;
          case 2122:
            r21 = r7[8];
            r21 = Reflect.apply(r12, r2, [r21]);
            r24 = r21.orderRouteCandidates;
            r21 = {url: null, channel: "cloudflare"};
            r21.url = r22;
            r23 = [];
            r23[0] = r21;
            r21 = r7[9];
            r21 = Reflect.apply(r12, r2, [r21]);
            r21 = r21.sessionDeviceId;
            r40 = Reflect.apply(r21, r2, [r8]);
            r41 = [];
            r44 = void 0;
            r43 = r23;
            r42 = r11;
            r21 = Reflect.apply(r24, r44, [r43, r42, r41, r40]);
            return r21;
          case 2197:
            r0 = 0;
            r5 = Reflect.apply(r13, r0, [r20, r16]);
            r16 = r7[8];
            r16 = Reflect.apply(r12, r2, [r16]);
            r21 = r16.orderRouteCandidates;
            r16 = r7[9];
            r16 = Reflect.apply(r12, r2, [r16]);
            r16 = r16.sessionDeviceId;
            r40 = Reflect.apply(r16, r2, [r8]);
            r41 = [];
            r44 = void 0;
            r43 = r10;
            r42 = r11;
            r16 = Reflect.apply(r21, r44, [r43, r42, r41, r40]);
            return r16;
          case 2258:
            r16 = r7[8];
            r16 = Reflect.apply(r12, r2, [r16]);
            r21 = r16.orderRouteCandidates;
            r16 = {url: null, channel: "tcp"};
            r16.url = r19;
            r20 = [];
            r20[0] = r16;
            r16 = r7[9];
            r16 = Reflect.apply(r12, r2, [r16]);
            r16 = r16.sessionDeviceId;
            r40 = Reflect.apply(r16, r2, [r8]);
            r41 = [];
            r44 = void 0;
            r43 = r20;
            r42 = r11;
            r16 = Reflect.apply(r21, r44, [r43, r42, r41, r40]);
            return r16;
          case 2333:
            r16 = r7[22];
            r16 = Reflect.apply(r12, r2, [r16]);
            r16 = r16.p2pRouteReady;
            r16 = Reflect.apply(r16, r2, [r8, r18]);
            if (r16) { block = 2363; continue; }
            r16 = [];
            return r16;
          case 2363:
            r16 = r7[8];
            r16 = Reflect.apply(r12, r2, [r16]);
            r20 = r16.orderRouteCandidates;
            r16 = {url: null, channel: "p2p"};
            r16.url = r18;
            r19 = [];
            r19[0] = r16;
            r16 = r7[9];
            r16 = Reflect.apply(r12, r2, [r16]);
            r16 = r16.sessionDeviceId;
            r40 = Reflect.apply(r16, r2, [r8]);
            r41 = [];
            r44 = void 0;
            r43 = r19;
            r42 = r11;
            r16 = Reflect.apply(r20, r44, [r43, r42, r41, r40]);
            return r16;
          case 2438:
            r16 = r7[8];
            r16 = Reflect.apply(r12, r2, [r16]);
            r19 = r16.orderRouteCandidates;
            r16 = {url: null, channel: "tunnel"};
            r16.url = r17;
            r18 = [];
            r18[0] = r16;
            r16 = r7[9];
            r16 = Reflect.apply(r12, r2, [r16]);
            r16 = r16.sessionDeviceId;
            r40 = Reflect.apply(r16, r2, [r8]);
            r41 = [];
            r44 = void 0;
            r43 = r18;
            r42 = r11;
            r16 = Reflect.apply(r19, r44, [r43, r42, r41, r40]);
            return r16;
          case 2513:
            if (!r15) { block = 2524; continue; }
            r0 = 0;
            r5 = Reflect.apply(r13, r0, [r15, r9]);
          case 2524:
            r15 = r7[8];
            r15 = Reflect.apply(r12, r2, [r15]);
            r17 = r15.orderRouteCandidates;
            r15 = r7[9];
            r15 = Reflect.apply(r12, r2, [r15]);
            r15 = r15.sessionDeviceId;
            r40 = Reflect.apply(r15, r2, [r8]);
            r41 = [];
            r44 = void 0;
            r43 = r10;
            r42 = r11;
            r15 = Reflect.apply(r17, r44, [r43, r42, r41, r40]);
            return r15;
          case 2577:
            if (!r14) { block = 2588; continue; }
            r0 = 0;
            r5 = Reflect.apply(r13, r0, [r14, r9]);
          case 2588:
            r9 = r7[8];
            r9 = Reflect.apply(r12, r2, [r9]);
            r9 = r9.orderRouteCandidates;
            r7 = r7[9];
            r7 = Reflect.apply(r12, r2, [r7]);
            r7 = r7.sessionDeviceId;
            r40 = Reflect.apply(r7, r2, [r8]);
            r41 = [];
            r44 = void 0;
            r43 = r10;
            r42 = r11;
            r7 = Reflect.apply(r9, r44, [r43, r42, r41, r40]);
            return r7;
          case 2641:
            r7 = [];
            return r7;
        }
      }
    }, env);
  }

  // F12070 · publishRoute
  function make12070(env) {
    return H.capture(function publishRoute(arg1, arg2) {
      "use strict";
      if (!this.autoRoute.prefer(arg1)) return;
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r6 = arguments[2];
      r0 = void 0;
      if (!(!(r6 === r0))) {
        r6 = false;
      }
      r5 = this;
      r2 = env;
      r4 = arg1;
      r11 = arg2;
      r9 = r5.markChannelProven;
      r8 = r4.channel;
      r7 = r4.url;
      r7 = Reflect.apply(r9, r5, [r8, r7]);
      r7 = r2[0];
      r2 = r2[1];
      r2 = r2[26];
      r2 = Reflect.apply(r7, r0, [r2]);
      r2 = r2.publishRoute;
      r14 = void 0;
      r13 = r5;
      r12 = r4;
      r10 = r6;
      r2 = Reflect.apply(r2, r14, [r13, r12, r11, r10]);
      return r0;
    }, env);
  }

  // F12071 · noteChannelFailure
  function make12071(env) {
    return H.capture(function noteChannelFailure(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = this;
      r2 = arg1;
      r6 = r1.ledger;
      r5 = r6.noteFailure;
      r4 = r2.channel;
      r3 = r2.url;
      r3 = Reflect.apply(r5, r6, [r4, r3]);
      this.autoRoute.failed(arg1);
      r0 = void 0;
      if (!(r3)) {
        return r0;
      }
      r3 = env;
      r5 = r3[0];
      r4 = r3[1];
      r3 = r4[8];
      r3 = Reflect.apply(r5, r0, [r3]);
      r3 = r3.noteRouteFailure;
      r2 = r2.url;
      r4 = r4[9];
      r4 = Reflect.apply(r5, r0, [r4]);
      r4 = r4.sessionDeviceId;
      r1 = r1.s;
      r1 = Reflect.apply(r4, r0, [r1]);
      r1 = Reflect.apply(r3, r0, [r2, r1]);
      return r0;
    }, env);
  }

  // F12072 · isSuspectChannel
  function make12072(env) {
    return H.capture(function isSuspectChannel(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arguments[1];
      r0 = void 0;
      if (!(!(r4 === r0))) {
        r4 = "";
      }
      r1 = this;
      r3 = arg1;
      r2 = r1.ledger;
      r1 = r2.isSuspect;
      r1 = Reflect.apply(r1, r2, [r3, r4]);
      return r1;
    }, env);
  }

  // F12073 · noteRouteFailure
  function make12073(env) {
    return H.capture(function noteRouteFailure(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = this;
      r3 = r4.routeUpdateOrdinal;
      r2 = arg1;
      if (!(!(r2 === r3))) {
        r2 = r4.consecutiveRouteFailures;
        r0 = 1;
        r2 = r2 + r0;
        r4.consecutiveRouteFailures = r2;
        r2 = r4.consecutiveRouteFailures;
        r0 = 2;
        r1 = r2 >= r0;
        r3 = r4.s;
        r2 = "unknown";
        r3.connectionChannel = r2;
        r3 = r4.s;
        r2 = globalThis;
        r5 = H.globalValue("Date");
        r2 = r5.now;
        r2 = Reflect.apply(r2, r5, []);
        r3.connectionCheckedAt = r2;
        if (r1) {
          r2 = r4.s;
          r1 = void 0;
          r2.connectionLatencyMs = r1;
        }
        r3 = r4.onSessionChanged;
        r1 = null;
        if (!(r3 == r1)) {
          r2 = r4.s;
          r2 = Reflect.apply(r3, r4, [r2]);
        }
        r1 = void 0;
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F12074 · controlBody
  function make12074(env) {
    return H.capture(function controlBody(arg1, arg2, arg3) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = this;
      const value = env[2];
      const get_default = value.default;
      const value2 = make23535(scope);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F12075 · adoptRelayMigration
  function make12075(env) {
    return H.capture(function adoptRelayMigration(arg1, arg2) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = this;
      const value = env[2];
      const get_default = value.default;
      const value2 = make23536(scope);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F12076 · muxRetain
  function make12076(env) {
    return H.capture(function muxRetain() {
      "use strict";
      const get_muxManager = this.muxManager;
      const get_retain = get_muxManager.retain;
      return Reflect.apply(get_retain, get_muxManager, []);
    }, env);
  }

  // F12077 · muxWarm
  function make12077(env) {
    return H.capture(function muxWarm() {
      "use strict";
      const ready = this.autoRoute.prepare();
      if (ready) {
        ready.then(() => {
          if (this.muxManager.retained) this.muxManager.ensureConnected();
        });
        return;
      }
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r5 = arguments[0];
      r0 = void 0;
      if (!(!(r5 === r0))) {
        r5 = false;
      }
      r2 = this;
      r4 = r2.muxManager;
      r3 = r4.wake;
      r3 = Reflect.apply(r3, r4, [r5 && !this.autoRoute.busy()]);
      r3 = r2.muxManager;
      r2 = r3.ensureConnected;
      r2 = Reflect.apply(r2, r3, []);
      return r0;
    }, env);
  }

  // F12078 · muxPause
  function make12078(env) {
    return H.capture(function muxPause() {
      "use strict";
      const get_muxManager = this.muxManager;
      const get_invalidate = get_muxManager.invalidate;
      Reflect.apply(get_invalidate, get_muxManager, []);
      return void 0;
    }, env);
  }

  // F12079 · muxClose
  function make12079(env) {
    return H.capture(function muxClose() {
      "use strict";
      this.autoRoute.reset();
      const get_muxManager = this.muxManager;
      const get_close = get_muxManager.close;
      Reflect.apply(get_close, get_muxManager, []);
      return void 0;
    }, env);
  }

  // F12080 · tryMuxRequest
  function make12080(env) {
    return H.capture(function tryMuxRequest(arg1, arg2, arg3, arg4, arg5) {
      "use strict";
      if (this.autoRoute.bypassMux()) return Promise.resolve();
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[4] = arg5;
      scope[5] = this;
      const value = env[2];
      const get_default = value.default;
      const value2 = make23537(scope);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F12081 · correctClock
  function make12081(env) {
    return H.capture(function correctClock(arg1, arg2) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = this;
      const value = env[2];
      const get_default = value.default;
      const value2 = make23538(scope);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F12082 · request
  function make12082(env) {
    return H.capture(function request(arg1) {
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
      r2 = make23539(r2);
      r2 = Reflect.apply(r4, r0, [r2]);
      const ready = this.autoRoute.prepare();
      if (ready) return ready.then(() => Reflect.apply(r2, this, arguments));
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

  // F12083 · envelopeContext
  function make12083(env) {
    return H.capture(function envelopeContext() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[27];
      const value4 = value(value3);
      const get_e2eeContextOf = value4.e2eeContextOf;
      const get_s = this.s;
      return get_e2eeContextOf(get_s);
    }, env);
  }

  // F12084 · prepareEnvelope
  function make12084(env) {
    return H.capture(function prepareEnvelope(arg1, arg2, arg3) {
      "use strict";
      const scope = H.scope(null);
      scope[0] = this;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[27];
      const value4 = value(value3);
      const get_prepareSessionEnvelope = value4.prepareSessionEnvelope;
      const get_s = this.s;
      const value5 = make23540(scope);
      return get_prepareSessionEnvelope(get_s, arg1, arg2, arg3, value5);
    }, env);
  }

  // F12085 · unwrap
  function make12085(env) {
    return H.capture(function unwrap(arg1) {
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
      r2 = make23541(r2);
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

  // F23512 · stress
  function make23512(env) {
    return H.capture(function stress() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_currentNetworkStress = value4.currentNetworkStress;
      return get_currentNetworkStress();
    }, env);
  }

  // F23513 · backoffMs
  function make23513(env) {
    return H.capture(function backoffMs(arg1) {
      "use strict";
      const value = env[0];
      const get_timebase = value.timebase;
      const get_backoff = get_timebase.backoff;
      return Reflect.apply(get_backoff, get_timebase, [arg1]);
    }, env);
  }

  // F23514 · addressOf
  function make23514(env) {
    return H.capture(function addressOf(arg1) {
      "use strict";
      const value = env[0];
      const get_channelAddress = value.channelAddress;
      return Reflect.apply(get_channelAddress, value, [arg1]);
    }, env);
  }

  // F23515 · urlsProvider
  function make23515(env) {
    return H.capture(function urlsProvider() {
      "use strict";
      const value = env[0];
      const get_connectionBases = value.connectionBases;
      const value2 = Reflect.apply(get_connectionBases, value, []);
      const get_map = value2.map;
      const get_p = env.p;
      const value3 = get_p[0];
      const value4 = get_p[1];
      const value5 = value4[6];
      const value6 = value3(value5);
      const get_muxUrlFromBase = value6.muxUrlFromBase;
      return Reflect.apply(get_map, value2, [get_muxUrlFromBase]);
    }, env);
  }

  // F23516 · headersProvider
  function make23516(env) {
    return H.capture(function headersProvider() {
      "use strict";
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[7];
      const value4 = value(value3);
      const get_authHeaders = value4.authHeaders;
      const value5 = env[0];
      const get_s = value5.s;
      return get_authHeaders(get_s);
    }, env);
  }

  // F23517 · connectTimeoutMs
  function make23517(env) {
    return H.capture(function connectTimeoutMs(arg1) {
      "use strict";
      const value = env[0];
      const get_probeBudgetMs = value.probeBudgetMs;
      return Reflect.apply(get_probeBudgetMs, value, [arg1]);
    }, env);
  }

  // F23518 · rttMs
  function make23518(env) {
    return H.capture(function rttMs(arg1) {
      "use strict";
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[8];
      const value4 = value(value3);
      const get_freshRouteLatencyOf = value4.freshRouteLatencyOf;
      const value5 = value2[9];
      const value6 = value(value5);
      const get_sessionDeviceId = value6.sessionDeviceId;
      const value7 = env[0];
      const get_s = value7.s;
      const value8 = get_sessionDeviceId(get_s);
      return get_freshRouteLatencyOf(arg1, value8);
    }, env);
  }

  // F23519 · backoffMs
  function make23519(env) {
    return H.capture(function backoffMs(arg1) {
      "use strict";
      const value = env[0];
      const get_timebase = value.timebase;
      const get_backoff = get_timebase.backoff;
      return Reflect.apply(get_backoff, get_timebase, [arg1]);
    }, env);
  }

  // F23520 · onDead
  function make23520(env) {
    return H.capture(function onDead(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = arg1;
      if (!(r3)) {
        r0 = void 0;
        return r0;
      }
      r1 = env;
      r1 = r1[0];
      r6 = r1.noteChannelFailure;
      r2 = {url: null, channel: null};
      r2.url = r3;
      r4 = env.p;
      r5 = r4[0];
      r4 = r4[1];
      r7 = r4[9];
      r0 = void 0;
      r7 = Reflect.apply(r5, r0, [r7]);
      r8 = r7.channelOfAddress;
      r7 = r1.s;
      r7 = Reflect.apply(r8, r0, [r7, r3]);
      r2.channel = r7;
      r2 = Reflect.apply(r6, r1, [r2]);
      r2 = r4[8];
      r2 = Reflect.apply(r5, r0, [r2]);
      r2 = r2.noteStreamDrop;
      r4 = r4[9];
      r4 = Reflect.apply(r5, r0, [r4]);
      r4 = r4.sessionDeviceId;
      r1 = r1.s;
      r1 = Reflect.apply(r4, r0, [r1]);
      r1 = Reflect.apply(r2, r0, [r3, r1]);
      return r0;
    }, env);
  }

  // F23521
  function make23521(env) {
    return H.capture(function fn23521() {
      "use strict";
      const value = env[1];
      const get_routeFollowers = value.routeFollowers;
      const get_delete = get_routeFollowers.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, get_routeFollowers, [value2]);
      return void 0;
    }, env);
  }

  // F23522
  function make23522(env) {
    return H.capture(function fn23522() {
      "use strict";
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32183(scope));
    }, env);
  }

  // F23523
  function make23523(env) {
    return H.capture(function fn23523() {
      "use strict";
      const scope = H.scope(env);
      const value = arguments[0];
      scope[0] = value;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      const value2 = H.generator(make32184(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F23524
  function make23524(env) {
    return H.capture(function fn23524() {
      "use strict";
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      scope[2] = 0;
      return H.generator(make32185(scope));
    }, env);
  }

  // F23525
  function make23525(env) {
    return H.capture(function fn23525() {
      "use strict";
      const scope = H.scope(env);
      scope[1] = 0;
      scope[4] = 0;
      scope[3] = 0;
      return H.generator(make32186(scope));
    }, env);
  }

  // F23526
  function make23526(env) {
    return H.capture(function fn23526(arg1) {
      "use strict";
      return arg1.url;
    }, env);
  }

  // F23527
  function make23527(env) {
    return H.capture(function fn23527(arg1, arg2) {
      "use strict";
      const value = env[0];
      const get_isSuspectChannel = value.isSuspectChannel;
      return Reflect.apply(get_isSuspectChannel, value, [arg1, arg2]);
    }, env);
  }

  // F23528 · push
  function make23528(env) {
    return H.capture(function push(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = H.scope(null);
            r8 = arg1;
            r2[0] = r8;
            r7 = arg2;
            r2[1] = r7;
            r3 = "cloudflare";
            if (r7 === r3) { block = 341; continue; }
            if (!r8) { block = 337; continue; }
            r3 = env;
            r4 = env.p;
            r6 = r4[0];
            r5 = r4[1];
            r4 = r5[13];
            r1 = void 0;
            r4 = Reflect.apply(r6, r1, [r4]);
            r10 = r4.channelModeAllows;
            r4 = r3[1];
            r9 = r4.channelMode;
            r9 = Reflect.apply(r10, r1, [r9, r7]);
            if (!r9) { block = 337; continue; }
            r9 = "p2p";
            if (r7 === r9) { block = 122; continue; }
            r9 = r5[22];
            r9 = Reflect.apply(r6, r1, [r9]);
            r9 = r9.p2pAddressKnown;
            r9 = Reflect.apply(r9, r1, [r4, r8]);
            if (!r9) { block = 149; continue; }
          case 122:
            r9 = r5[22];
            r9 = Reflect.apply(r6, r1, [r9]);
            r9 = r9.p2pRouteReady;
            r9 = Reflect.apply(r9, r1, [r4, r8]);
            if (!r9) { block = 337; continue; }
          case 149:
            r9 = "lan";
            if (!(r7 === r9)) { block = 256; continue; }
            r9 = r5[17];
            r9 = Reflect.apply(r6, r1, [r9]);
            r9 = r9.localNetworkAccessEvidence;
            r9 = Reflect.apply(r9, r1, []);
            r9 = r9.suspected;
            if (!r9) { block = 256; continue; }
            r5 = r5[23];
            r5 = Reflect.apply(r6, r1, [r5]);
            r5 = r5.splitDirectCandidates;
            r9 = r3[3];
            r6 = r8;
            if (!(r6 === r9)) { block = 226; continue; }
            r4 = r4.lanBaseUrl;
            if (r4) { block = 223; continue; }
            r4 = r8;
          case 223:
            r6 = r4;
          case 226:
            r4 = [];
            r4[0] = r6;
            r4 = Reflect.apply(r5, r1, [r4]);
            r4 = r4.lan;
            r4 = r4.length;
            r0 = 0;
            if (r4 > r0) { block = 337; continue; }
          case 256:
            r4 = r3[5];
            r3 = r4.some;
            r2 = make32187(r2);
            r2 = Reflect.apply(r3, r4, [r2]);
            if (r2) { block = 337; continue; }
            r6 = arg3;
            r3 = r4.push;
            if (r6) { block = 305; continue; }
            r2 = {url: null, channel: null};
            r2.url = r8;
            r2.channel = r7;
            block = 330; continue;
          case 305:
            r5 = {url: null, channel: null, transport: null};
            r5.url = r8;
            r5.channel = r7;
            r5.transport = r6;
            r2 = r5;
          case 330:
            r2 = Reflect.apply(r3, r4, [r2]);
            return r1;
          case 337:
            r1 = void 0;
            return r1;
          case 341:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F23529 · pushRelayBatch
  function make23529(env) {
    return H.capture(function pushRelayBatch() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = void 0;
              r7 = void 0;
              r5 = [];
              r4 = [];
              r2 = r1[4];
              r6 = r2;
              r3 = H.begin(r6);
              r2 = "relay";
            case 29:
              handler = -1;
              r8 = r6;
              step = H.next(r3); if (step) { r10 = step.value; } else { r3 = r10 = void 0; };
              r8 = r3;
              if (r8 === r0) { block = 99; continue; }
              handler = 92;
              r7 = r10;
              r8 = r1[10];
              r9 = r8.ledger;
              r8 = r9.isSuspended;
              r8 = Reflect.apply(r8, r9, [r2, r10]);
              r10 = r5;
              if (!r8) { block = 77; continue; }
              r10 = r4;
            case 77:
              handler = 92;
              r9 = r10.push;
              r8 = r7;
              r8 = Reflect.apply(r9, r10, [r8]);
              block = 29; continue;
            case 92:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 99:
              handler = -1;
              r3 = [];
              r11 = 0;
              r13 = r3;
              r12 = r5;
              r11 = H.append(r13, r12, r11);
              r13 = r3;
              r12 = r4;
              r2 = H.append(r13, r12, r11);
              r2 = r3.forEach;
              r1 = make32188(r1);
              r1 = Reflect.apply(r2, r3, [r1]);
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

  // F23530
  function make23530(env) {
    return H.capture(function fn23530(arg1) {
      "use strict";
      return arg1.inAuto;
    }, env);
  }

  // F23531 · pushAutoBatch
  function make23531(env) {
    return H.capture(function pushAutoBatch(arg1) {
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
              r8 = env;
              r2 = arg1;
              r0 = void 0;
              r14 = void 0;
              r13 = void 0;
              r12 = void 0;
              r7 = void 0;
              r1 = r8[9];
              r11 = r1;
              r4 = H.begin(r11);
              r6 = 0;
              r10 = "relay";
              r5 = env.p;
              r3 = "lan";
              r1 = globalThis;
            case 41:
              handler = -1;
              r15 = r11;
              step = H.next(r4); if (step) { r15 = step.value; } else { r4 = r15 = void 0; };
              r16 = r4;
              if (r16 === r0) { block = 346; continue; }
              handler = 339;
              r14 = r15;
              r15 = r15.autoTail;
              if (r15) { block = 334; continue; }
              r16 = H.globalValue("Boolean");
              r15 = r14;
              r15 = r15.afterCurrentFallback;
              r15 = Reflect.apply(r16, r0, [r15]);
              if (!(r15 === r2)) { block = 329; continue; }
              r15 = r14;
              r15 = r15.addressesOf;
              r18 = r14;
              if (r15) { block = 143; continue; }
              r16 = r18.addressOf;
              r15 = r8[1];
              r9 = r15;
              r15 = Reflect.apply(r16, r18, [r15]);
              r17 = [];
              r17[0] = r15;
              block = 161; continue;
            case 143:
              handler = 339;
              r16 = r18.addressesOf;
              r15 = r8[1];
              r9 = r15;
              r17 = Reflect.apply(r16, r18, [r15]);
            case 161:
              handler = 339;
              r15 = r17;
              r16 = H.begin(r15);
            case 167:
              handler = 339;
              r17 = r15;
              step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
              r18 = r16;
              if (r18 === r0) { block = 324; continue; }
              handler = 317;
              r13 = r17;
              r17 = r14;
              r17 = r17.channel;
              if (r17 === r3) { block = 204; continue; }
              r17 = r13;
              block = 235; continue;
            case 204:
              handler = 317;
              r19 = r5[0];
              r18 = r5[1];
              r18 = r18[16];
              r18 = Reflect.apply(r19, r0, [r18]);
              r19 = r18.urlDialBase;
              r18 = r13;
              r17 = Reflect.apply(r19, r0, [r18]);
            case 235:
              handler = 317;
              r12 = r17;
              r17 = r14;
              r17 = r17.channel;
              if (r17 === r10) { block = 286; continue; }
              r17 = r8[10];
              r20 = r17.ledger;
              r19 = r20.isSuspended;
              r17 = r14;
              r18 = r17.channel;
              r17 = r12;
              r17 = Reflect.apply(r19, r20, [r18, r17]);
              if (r17) { block = 312; continue; }
            case 286:
              handler = 317;
              r19 = r8[6];
              r18 = r12;
              r17 = r14;
              r17 = r17.channel;
              r17 = Reflect.apply(r19, r6, [r18, r17]);
              block = 167; continue;
            case 312:
              handler = 317;
              block = 167; continue;
            case 317:
              handler = 339;
              r15 = caught;
              H.close(r16, true);
              throw r15;
            case 324:
              handler = 339;
              block = 41; continue;
            case 329:
              handler = 339;
              block = 41; continue;
            case 334:
              handler = 339;
              block = 41; continue;
            case 339:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 346:
              handler = -1;
              r4 = r8[8];
              r3 = "auto";
              if (!(r4 === r3)) { block = 570; continue; }
              if (r2) { block = 570; continue; }
              r3 = H.globalValue("Array");
              r2 = r3.isArray;
              r1 = r8[1];
              r9 = r1;
              r1 = r1.customRoutes;
              r1 = Reflect.apply(r2, r3, [r1]);
              if (!r1) { block = 570; continue; }
              r1 = r9;
              r1 = r1.customRoutes;
              r4 = r1;
              r2 = H.begin(r4);
              r3 = "custom";
              r1 = null;
            case 423:
              handler = -1;
              r10 = r4;
              step = H.next(r2); if (step) { r13 = step.value; } else { r2 = r13 = void 0; };
              r10 = r2;
              if (r10 === r0) { block = 570; continue; }
              handler = 563;
              r7 = r13;
              r12 = r8[6];
              r11 = r5[0];
              r10 = r5[1];
              r10 = r10[16];
              r10 = Reflect.apply(r11, r0, [r10]);
              r11 = r10.customRouteDialBase;
              r10 = r8[1];
              r9 = r10;
              r10 = r10.instanceId;
              r11 = Reflect.apply(r11, r0, [r13, r10]);
              r14 = r5[0];
              r10 = r5[1];
              r10 = r10[25];
              r10 = Reflect.apply(r14, r0, [r10]);
              r10 = r10.publicTransportOf;
              r10 = Reflect.apply(r10, r0, [r13]);
              if (!(r10 == r1)) { block = 551; continue; }
              r14 = r5[0];
              r13 = r5[1];
              r13 = r13[20];
              r13 = Reflect.apply(r14, r0, [r13]);
              r14 = r13.mqttTransportOf;
              r13 = r7;
              r10 = Reflect.apply(r14, r0, [r13]);
            case 551:
              handler = 563;
              r10 = Reflect.apply(r12, r6, [r11, r3, r10]);
              block = 423; continue;
            case 563:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 570:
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

  // F23532 · matchesAddress
  function make23532(env) {
    return H.capture(function matchesAddress(arg1, arg2) {
      "use strict";
    }, env);
  }

  // F23533
  function make23533(env) {
    return H.capture(function fn23533(arg1) {
      "use strict";
      const get_url = arg1.url;
      const value = env[2];
      return get_url === value;
    }, env);
  }

  // F23534
  function make23534(env) {
    return H.capture(function fn23534(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4;
      r2 = arg1;
      r4 = r2.url;
      r3 = env;
      r3 = r3[7];
      r0 = r4 === r3;
      if (r0) {
        r3 = r2.channel;
        r2 = "cloudflare";
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F23535
  function make23535(env) {
    return H.capture(function fn23535() {
      "use strict";
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32193(scope));
    }, env);
  }

  // F23536
  function make23536(env) {
    return H.capture(function fn23536() {
      "use strict";
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32194(scope));
    }, env);
  }

  // F23537
  function make23537(env) {
    return H.capture(function fn23537() {
      "use strict";
      const scope = H.scope(env);
      scope[5] = 0;
      scope[6] = 0;
      scope[3] = 0;
      return H.generator(make32195(scope));
    }, env);
  }

  // F23538
  function make23538(env) {
    return H.capture(function fn23538() {
      "use strict";
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make32196(scope));
    }, env);
  }

  // F23539
  function make23539(env) {
    return H.capture(function fn23539(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = arguments[1];
      scope[1] = value;
      scope[14] = 0;
      scope[15] = 0;
      scope[12] = 0;
      const value2 = H.generator(make32197(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F23540
  function make23540(env) {
    return H.capture(function fn23540() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r4 = r1[0];
      r3 = r4.onSessionChanged;
      r0 = null;
      r0 = r3 == r0;
      r1 = void 0;
      if (!(r0)) {
        r2 = r4.s;
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F23541
  function make23541(env) {
    return H.capture(function fn23541(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = arguments[1];
      scope[1] = value;
      const value2 = arguments[2];
      scope[2] = value2;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      const value3 = H.generator(make32198(scope));
      const get_next = value3.next;
      Reflect.apply(get_next, value3, []);
      return value3;
    }, env);
  }

  // F32183 · ?anon_0_
  function make32183(env) {
    return H.capture(function fn32183() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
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
              if (r0 === r4) { block = 485; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 448; continue; }
              handler = 437;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 167; continue; }
              r5 = 1;
              if (r3 === r5) { block = 158; continue; }
              if (r3 === r4) { block = 139; continue; }
              r5 = r1[0];
              r5[0] = r0;
              r5 = r5[0];
              if (r5) { block = 120; continue; }
              r5 = r1[1];
              r7 = r5[0];
              r9 = r7.ledger;
              r8 = r9.suspend;
              r5 = r5.p;
              r7 = r5[9];
              r5 = "lan";
              r5 = Reflect.apply(r8, r9, [r5, r7]);
            case 120:
              handler = 437;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 139:
              handler = 437;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 158:
              handler = 437;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 167:
              handler = 437;
              r5 = 1;
              if (r3 === r5) { block = 428; continue; }
              if (r3 === r4) { block = 409; continue; }
              r12 = env.p;
              r1[1] = r12;
              r10 = r12.p;
              r8 = H.scope(r10);
              r1[0] = r8;
              r7 = void 0;
              r8[0] = r7;
              r8 = r12[0];
              r8 = r8.lanWarmupStarted;
              if (r8) { block = 390; continue; }
              r8 = r12[0];
              r14 = true;
              r8.lanWarmupStarted = r14;
              r9 = r12[0];
              r8 = r9.lanExcludedByMode;
              r8 = Reflect.apply(r8, r9, []);
              if (r8) { block = 371; continue; }
              r11 = globalThis;
              r9 = H.globalValue("Promise");
              r8 = r9.race;
              r13 = r12[0];
              r12 = r13.discoverLan;
              r13 = Reflect.apply(r12, r13, [r14]);
              r12 = r13.catch;
              r7 = make36774(r7);
              r12 = Reflect.apply(r12, r13, [r7]);
              r7 = [];
              r7[0] = r12;
              r12 = H.globalValue("Promise");
              r11 = void 0;
              r16 = make36775(r10);
              r17 = r11;
              r10 = Reflect.construct(r12, [r16]);
              r10 = H.isObject(r10) ? r10 : r11;
              r7[1] = r10;
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 371:
              handler = 437;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 390:
              handler = 437;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 409:
              handler = 437;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 428:
              handler = 437;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 437:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 448:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 483; continue; }
              if (r3 === r4) { block = 471; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 471:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 483:
              handler = -1;
              throw r0;
            case 485:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F32184 · ?anon_0_
  function make32184(env) {
    return H.capture(function fn32184() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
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
              if (r0 === r4) { block = 721; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r15 = r2;
              r7 = 3;
              r14 = 0;
              r13 = void 0;
              r5 = 1;
              r11 = env.p;
              r10 = globalThis;
              r9 = "discovery";
              r8 = null;
              if (r15 === r7) { block = 687; continue; }
            case 59:
              handler = 652;
              r2 = r4;
              r1[6] = r4;
              r15 = r1[5];
              if (r14 === r15) { block = 553; continue; }
              if (r5 === r15) { block = 218; continue; }
              if (r4 === r15) { block = 191; continue; }
              if (r3 === r5) { block = 182; continue; }
              if (r3 === r4) { block = 145; continue; }
              r15 = r1[1];
              r15[2] = r0;
              r16 = r15[2];
              r1[4] = r14;
              r15 = r1[2];
              r15 = r15[0];
              r15.lanDiscoveryInFlight = r8;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r16;
              return r15;
            case 145:
              handler = 652;
              r1[4] = r14;
              r15 = r1[2];
              r15 = r15[0];
              r15.lanDiscoveryInFlight = r8;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 182:
              handler = 652;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 191:
              handler = 652;
              r16 = r1[2];
              r15 = r1[3];
              r6 = r15;
              r1[4] = r14;
              r16 = r16[0];
              r16.lanDiscoveryInFlight = r8;
              throw r15;
            case 218:
              handler = 652;
              if (r3 === r5) { block = 544; continue; }
              if (r3 === r4) { block = 525; continue; }
              r15 = r1[2];
              r15 = r15[0];
              r15 = r15.lanDiscoveryInFlight;
              if (r15) { block = 492; continue; }
              r15 = r1[1];
              r16 = r1[2];
              r18 = H.globalValue("Date");
              r17 = r18.now;
              r17 = Reflect.apply(r17, r18, []);
              r16 = r16[0];
              r16 = r16.lastLanDiscoveryAt;
              r16 = r17 - r16;
              r15[1] = r16;
              r15 = r15[0];
              if (r15) { block = 394; continue; }
              r15 = r1[2];
              r15 = r15[0];
              r15 = r15.lastLanDiscoveryAt;
              if (!(r15 > r14)) { block = 394; continue; }
              r16 = r1[1];
              r15 = r16[1];
              if (!(r15 >= r14)) { block = 394; continue; }
              r15 = r1[2];
              r16 = r16[1];
              r17 = r15[0];
              r15 = r17.budget;
              r15 = Reflect.apply(r15, r17, [r9]);
              if (!(r16 < r15)) { block = 394; continue; }
              r15 = r1[2];
              r16 = r15[0];
              r15 = r16.isLanRouteUsable;
              r16 = Reflect.apply(r15, r16, []);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r16;
              return r15;
            case 394:
              handler = 652;
              r15 = r1[2];
              r17 = r15[0];
              r18 = H.globalValue("Date");
              r16 = r18.now;
              r16 = Reflect.apply(r16, r18, []);
              r17.lastLanDiscoveryAt = r16;
              r16 = r15[0];
              r17 = r15[0];
              r15 = r17.runLanDiscovery;
              r15 = Reflect.apply(r15, r17, []);
              r16.lanDiscoveryInFlight = r15;
              r15 = r1[2];
              r1[4] = r5;
              r15 = r15[0];
              r16 = r15.lanDiscoveryInFlight;
              r1[5] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 492:
              handler = 652;
              r15 = r1[2];
              r15 = r15[0];
              r16 = r15.lanDiscoveryInFlight;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r16;
              return r15;
            case 525:
              handler = 652;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 544:
              handler = 652;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 553:
              handler = 652;
              if (r3 === r5) { block = 643; continue; }
              if (r3 === r4) { block = 624; continue; }
              r1[2] = r11;
              r15 = H.scope(null);
              r1[1] = r15;
              r15[0] = r13;
              r16 = r1[0];
              if (!(r16 === r13)) { block = 589; continue; }
              r16 = false;
            case 589:
              handler = 652;
              r15[0] = r16;
              r15[1] = r13;
              r15[2] = r13;
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r15 = {value: void 0, done: false};
              return r15;
            case 624:
              handler = 652;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 643:
              handler = 652;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 652:
              handler = -1;
              r15 = caught;
              r6 = r15;
              r1[3] = r15;
              r15 = r1[4];
              if (r14 === r15) { block = 678; continue; }
              r1[5] = r4;
              block = 59; continue;
            case 678:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 687:
              handler = -1;
              if (r3 === r5) { block = 719; continue; }
              if (r3 === r4) { block = 707; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 707:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 719:
              handler = -1;
              throw r0;
            case 721:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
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

  // F32185 · ?anon_0_
  function make32185(env) {
    return H.capture(function fn32185() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36;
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
              if (r0 === r4) { block = 1545; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r17 = 0;
              r16 = void 0;
              r5 = 1;
              r15 = "lan";
              r14 = "probe";
              r13 = "direct";
              r12 = "relay";
              r11 = env.p;
              r10 = r11.p;
              r9 = globalThis;
              r8 = null;
              if (r6 === r7) { block = 1511; continue; }
            case 73:
              handler = 1483;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[3];
              if (r17 === r6) { block = 849; continue; }
              if (r5 === r6) { block = 807; continue; }
              if (r4 === r6) { block = 647; continue; }
              if (r3 === r5) { block = 638; continue; }
              if (r3 === r4) { block = 615; continue; }
              r6 = r1[0];
              r18 = r1[1];
              r6[3] = r0;
              r19 = r18.p;
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[9];
              r19 = Reflect.apply(r20, r16, [r19]);
              r19 = r19.sessionDeviceId;
              r18 = r18[0];
              r18 = r18.s;
              r18 = Reflect.apply(r19, r16, [r18]);
              r6 = r6[0];
              if (!(r18 === r6)) { block = 592; continue; }
              r6 = r1[0];
              r18 = r1[1];
              r18 = r18.p;
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[10];
              r18 = Reflect.apply(r19, r16, [r18]);
              r19 = r18.routeFactsGeneration;
              r18 = r6[0];
              r18 = Reflect.apply(r19, r16, [r18]);
              r6 = r6[1];
              if (!(r18 === r6)) { block = 592; continue; }
              r6 = r1[0];
              r6 = r6[3];
              r6 = r6.candidates;
              r6 = r6.length;
              if (!r6) { block = 387; continue; }
              r6 = r1[0];
              r22 = r1[1];
              r18 = r22[0];
              r18 = r18.s;
              r19 = r22.p;
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[19];
              r19 = Reflect.apply(r20, r16, [r19]);
              r21 = r19.mergeAddressCandidates;
              r6 = r6[3];
              r20 = r6.candidates;
              r6 = r22[0];
              r6 = r6.s;
              r19 = r6.lanCandidates;
              r6 = r22[0];
              r6 = r6.s;
              r23 = r6.lanManualBaseUrl;
              r6 = [];
              r6[0] = r23;
              r22 = r22[0];
              r22 = r22.s;
              r22 = r22.lanBaseUrl;
              r6[1] = r22;
              r6 = Reflect.apply(r21, r16, [r20, r19, r6]);
              r18.lanCandidates = r6;
            case 387:
              handler = 1483;
              r6 = r1[0];
              r6 = r6[3];
              r6 = r6.url;
              r18 = r1[0];
              if (r6) { block = 455; continue; }
              r6 = r18[2];
              if (!r6) { block = 432; continue; }
              r6 = r1[1];
              r19 = r6[0];
              r6 = r19.noteLanUnreachable;
              r6 = Reflect.apply(r6, r19, []);
            case 432:
              handler = 1483;
              r1[2] = r17;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: false, done: true};
              return r6;
            case 455:
              handler = 1483;
              r6 = r1[1];
              r20 = r6[0];
              r19 = r20.markChannelProven;
              r21 = r6.p;
              r22 = r21[0];
              r21 = r21[1];
              r21 = r21[16];
              r21 = Reflect.apply(r22, r16, [r21]);
              r21 = r21.urlDialBase;
              r18 = r18[3];
              r18 = r18.url;
              r18 = Reflect.apply(r21, r16, [r18]);
              r18 = Reflect.apply(r19, r20, [r15, r18]);
              r19 = r6[0];
              r20 = H.globalValue("Date");
              r18 = r20.now;
              r18 = Reflect.apply(r18, r20, []);
              r19.lastRelayInfoAt = r18;
              r19 = r6[0];
              r18 = r19.onSessionChanged;
              if (r18 == r8) { block = 573; continue; }
              r6 = r1[1];
              r6 = r6[0];
              r6 = r6.s;
              r6 = Reflect.apply(r18, r19, [r6]);
            case 573:
              handler = 1483;
              r1[2] = r17;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: true, done: true};
              return r6;
            case 592:
              handler = 1483;
              r1[2] = r17;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: false, done: true};
              return r6;
            case 615:
              handler = 1483;
              r1[2] = r17;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 638:
              handler = 1483;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 647:
              handler = 1483;
              r6 = r1[0];
              r1[2] = r17;
              r18 = r6[2];
              if (!r18) { block = 788; continue; }
              r18 = r1[1];
              r19 = r18.p;
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[9];
              r19 = Reflect.apply(r20, r16, [r19]);
              r19 = r19.sessionDeviceId;
              r18 = r18[0];
              r18 = r18.s;
              r18 = Reflect.apply(r19, r16, [r18]);
              r6 = r6[0];
              if (!(r18 === r6)) { block = 788; continue; }
              r6 = r1[0];
              r18 = r1[1];
              r18 = r18.p;
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[10];
              r18 = Reflect.apply(r19, r16, [r18]);
              r19 = r18.routeFactsGeneration;
              r18 = r6[0];
              r18 = Reflect.apply(r19, r16, [r18]);
              r6 = r6[1];
              if (!(r18 === r6)) { block = 788; continue; }
              r6 = r1[1];
              r18 = r6[0];
              r6 = r18.noteLanUnreachable;
              r6 = Reflect.apply(r6, r18, []);
            case 788:
              handler = 1483;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: false, done: true};
              return r6;
            case 807:
              handler = 1483;
              if (r3 === r5) { block = 840; continue; }
              r18 = r0;
              if (!(r3 === r4)) { block = 1037; continue; }
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 840:
              handler = 1483;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 849:
              handler = 1483;
              if (r3 === r5) { block = 1474; continue; }
              if (r3 === r4) { block = 1455; continue; }
              r1[1] = r11;
              r19 = H.scope(null);
              r1[0] = r19;
              r19[0] = r16;
              r19[1] = r16;
              r19[2] = r16;
              r19[3] = r16;
              r20 = r10[0];
              r6 = r10[1];
              r6 = r6[9];
              r6 = Reflect.apply(r20, r16, [r6]);
              r20 = r6.sessionDeviceId;
              r6 = r11[0];
              r6 = r6.s;
              r20 = Reflect.apply(r20, r16, [r6]);
              r19[0] = r20;
              r21 = r10[0];
              r6 = r10[1];
              r6 = r6[10];
              r6 = Reflect.apply(r21, r16, [r6]);
              r6 = r6.routeFactsGeneration;
              r6 = Reflect.apply(r6, r16, [r20]);
              r19[1] = r6;
              r19 = r11[0];
              r6 = r19.lanExcludedByMode;
              r18 = Reflect.apply(r6, r19, []);
              if (r18) { block = 1037; continue; }
              r19 = r10[0];
              r6 = r10[1];
              r6 = r6[17];
              r6 = Reflect.apply(r19, r16, [r6]);
              r6 = r6.localNetworkPermissionReady;
              r19 = Reflect.apply(r6, r16, []);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r19;
              return r6;
            case 1037:
              handler = 1483;
              r6 = r1[0];
              r6[2] = r18;
              r20 = r1[1];
              r1[2] = r5;
              r21 = r20.p;
              r18 = r21[0];
              r6 = r21[1];
              r6 = r6[18];
              r6 = Reflect.apply(r18, r16, [r6]);
              r19 = r6.discoverLanFromRelay;
              r6 = r20[0];
              r18 = r6.s;
              r6 = {refreshFromRelay: null, skipLan: null, skipInternalLan: null, preferWan: null};
              r23 = r21[0];
              r22 = r21[1];
              r22 = r22[13];
              r22 = Reflect.apply(r23, r16, [r22]);
              r23 = r22.discoveryAllowed;
              r22 = r20[0];
              r22 = r22.s;
              r22 = r22.channelMode;
              r22 = Reflect.apply(r23, r16, [r22, r12]);
              r6.refreshFromRelay = r22;
              r22 = r21[0];
              r21 = r21[1];
              r21 = r21[13];
              r21 = Reflect.apply(r22, r16, [r21]);
              r21 = r21.discoveryAllowed;
              r20 = r20[0];
              r20 = r20.s;
              r20 = r20.channelMode;
              r20 = Reflect.apply(r21, r16, [r20, r15]);
              r21 = !r20;
              if (r20) { block = 1252; continue; }
              r20 = r1[1];
              r22 = r20.p;
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[13];
              r22 = Reflect.apply(r23, r16, [r22]);
              r22 = r22.discoveryAllowed;
              r20 = r20[0];
              r20 = r20.s;
              r20 = r20.channelMode;
              r20 = Reflect.apply(r22, r16, [r20, r13]);
              r21 = !r20;
            case 1252:
              handler = 1483;
              if (r21) { block = 1316; continue; }
              r20 = r1[0];
              r22 = r20[2];
              r20 = !r22;
              if (r22) { block = 1313; continue; }
              r22 = r1[1];
              r22 = r22.p;
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[17];
              r22 = Reflect.apply(r23, r16, [r22]);
              r22 = r22.localNetworkAccessEvidence;
              r22 = Reflect.apply(r22, r16, []);
              r22 = r22.source;
              r20 = r22 !== r14;
            case 1313:
              handler = 1483;
              r21 = r20;
            case 1316:
              handler = 1483;
              r20 = r1[0];
              r6.skipLan = r21;
              r21 = r20[2];
              r21 = !r21;
              r6.skipInternalLan = r21;
              r21 = r20[2];
              r20 = !r21;
              if (!r21) { block = 1418; continue; }
              r21 = r1[1];
              r22 = r21[0];
              r23 = r22.ledger;
              r22 = r23.isSuspended;
              r24 = r21.p;
              r25 = r24[0];
              r24 = r24[1];
              r24 = r24[16];
              r24 = Reflect.apply(r25, r16, [r24]);
              r24 = r24.urlDialBase;
              r21 = r21[0];
              r21 = r21.s;
              r21 = r21.lanBaseUrl;
              r21 = Reflect.apply(r24, r16, [r21]);
              r20 = Reflect.apply(r22, r23, [r15, r21]);
            case 1418:
              handler = 1483;
              r6.preferWan = r20;
              r18 = Reflect.apply(r19, r16, [r18, r6]);
              r1[3] = r7;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r18;
              return r6;
            case 1455:
              handler = 1483;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 1474:
              handler = 1483;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 1483:
              handler = -1;
              r6 = caught;
              r18 = r1[2];
              if (r17 === r18) { block = 1502; continue; }
              r1[3] = r4;
              block = 73; continue;
            case 1502:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 1511:
              handler = -1;
              if (r3 === r5) { block = 1543; continue; }
              if (r3 === r4) { block = 1531; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1531:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1543:
              handler = -1;
              throw r0;
            case 1545:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r28 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r28);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32186 · ?anon_0_
  function make32186(env) {
    return H.capture(function fn32186() {
      "use strict";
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
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 676; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r14 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = globalThis;
              r11 = void 0;
              r10 = "lan";
              r9 = env.p;
              r8 = null;
              if (r14 === r7) { block = 642; continue; }
            case 57:
              handler = 607;
              r2 = r4;
              r1[4] = r4;
              r14 = r1[1];
              if (r13 === r14) { block = 197; continue; }
              if (r5 === r14) { block = 170; continue; }
              if (r3 === r5) { block = 161; continue; }
              if (r3 === r4) { block = 124; continue; }
              r1[3] = r13;
              r14 = r1[0];
              r14 = r14[0];
              r14.relayInfoInFlight = r8;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 124:
              handler = 607;
              r1[3] = r13;
              r14 = r1[0];
              r14 = r14[0];
              r14.relayInfoInFlight = r8;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 161:
              handler = 607;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 170:
              handler = 607;
              r15 = r1[0];
              r14 = r1[2];
              r6 = r14;
              r1[3] = r13;
              r15 = r15[0];
              r15.relayInfoInFlight = r8;
              throw r14;
            case 197:
              handler = 607;
              if (r3 === r5) { block = 598; continue; }
              if (r3 === r4) { block = 579; continue; }
              r1[0] = r9;
              r15 = H.scope(r9);
              r15[0] = r11;
              r14 = r9[0];
              r16 = r14.relayInfoInFlight;
              r14 = r9[0];
              if (r16) { block = 554; continue; }
              r16 = r14.lanExcludedByMode;
              r16 = Reflect.apply(r16, r14, []);
              if (r16) { block = 535; continue; }
              r17 = r9.p;
              r18 = r17[0];
              r16 = r17[1];
              r16 = r16[16];
              r16 = Reflect.apply(r18, r11, [r16]);
              r18 = r16.urlDialBase;
              r16 = r9[0];
              r16 = r16.s;
              r16 = r16.lanBaseUrl;
              r19 = Reflect.apply(r18, r11, [r16]);
              r15[0] = r19;
              if (!r19) { block = 516; continue; }
              r16 = r9[0];
              r18 = r16.ledger;
              r16 = r18.isSuspended;
              r16 = Reflect.apply(r16, r18, [r10, r19]);
              if (r16) { block = 516; continue; }
              r16 = r9[0];
              r16 = r16.lastRelayInfoAt;
              if (!(r16 > r13)) { block = 398; continue; }
              r18 = H.globalValue("Date");
              r16 = r18.now;
              r18 = Reflect.apply(r16, r18, []);
              r16 = r9[0];
              r16 = r16.lastRelayInfoAt;
              r18 = r18 - r16;
              r16 = r17[7];
              if (r18 < r16) { block = 497; continue; }
            case 398:
              handler = 607;
              r18 = r9[0];
              r19 = H.globalValue("Date");
              r16 = r19.now;
              r16 = Reflect.apply(r16, r19, []);
              r18.lastRelayInfoAt = r16;
              r16 = r9[0];
              r17 = r17[2];
              r17 = r17.default;
              r15 = make36776(r15);
              r15 = Reflect.apply(r17, r11, [r15]);
              r15 = Reflect.apply(r15, r11, []);
              r16.relayInfoInFlight = r15;
              r1[3] = r5;
              r15 = r9[0];
              r16 = r15.relayInfoInFlight;
              r1[1] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 497:
              handler = 607;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 516:
              handler = 607;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 535:
              handler = 607;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 554:
              handler = 607;
              r15 = r14.relayInfoInFlight;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r15;
              return r14;
            case 579:
              handler = 607;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 598:
              handler = 607;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 607:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[2] = r14;
              r14 = r1[3];
              if (r13 === r14) { block = 633; continue; }
              r1[1] = r5;
              block = 57; continue;
            case 633:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 642:
              handler = -1;
              if (r3 === r5) { block = 674; continue; }
              if (r3 === r4) { block = 662; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 662:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 674:
              handler = -1;
              throw r0;
            case 676:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F32187
  function make32187(env) {
    return H.capture(function fn32187(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5;
      r2 = env;
      r3 = arg1;
      r5 = r3.url;
      r4 = r2[0];
      r0 = r5 === r4;
      if (r0) {
        r3 = r3.channel;
        r2 = r2[1];
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F32188
  function make32188(env) {
    return H.capture(function fn32188(arg1) {
      "use strict";
      const value = env[6];
      Reflect.apply(value, 0, [arg1, "relay"]);
      return void 0;
    }, env);
  }

  // F32189
  function make32189(env) {
    return H.capture(function fn32189(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r4 = arg1;
      r2 = r1[0];
      r5 = r2.channel;
      r3 = "lan";
      r2 = r4;
      if (!(!(r5 === r3))) {
        r3 = env.p;
        r5 = r3[0];
        r3 = r3[1];
        r3 = r3[16];
        r0 = void 0;
        r3 = Reflect.apply(r5, r0, [r3]);
        r3 = r3.urlDialBase;
        r2 = Reflect.apply(r3, r0, [r4]);
      }
      r1 = r1[1];
      r0 = r2 === r1;
      return r0;
    }, env);
  }

  // F32190
  function make32190(env) {
    return H.capture(function fn32190(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r5 = arg1;
      r1 = r5.channel;
      r0 = r3[0];
      r0 = r1 === r0;
      if (r0) {
        r2 = env.p;
        r1 = r2[0];
        r3 = r3[1];
        if (!(typeof r1 === "function")) {
          r6 = "Trying to call a non-function";
          r1 = H.invalid(r6);
        }
        r1 = r2.p;
        r1 = H.scope(r1);
        r1[0] = r5;
        r1[1] = r3;
        r3 = r5.addressesOf;
        if (!(r3)) {
          r4 = r5.addressOf;
          r3 = r2[1];
          r4 = Reflect.apply(r4, r5, [r3]);
          r3 = [];
          r3[0] = r4;
        } else {
          r4 = r5.addressesOf;
          r2 = r2[1];
          r3 = Reflect.apply(r4, r5, [r2]);
        }
        r2 = r3.some;
        r1 = make32189(r1);
        r0 = Reflect.apply(r2, r3, [r1]);
      }
      return r0;
    }, env);
  }

  // F32191
  function make32191(env) {
    return H.capture(function fn32191(arg1) {
      "use strict";
      return arg1.inAuto;
    }, env);
  }

  // F32192
  function make32192(env) {
    return H.capture(function fn32192(arg1) {
      "use strict";
      const get_channel = arg1.channel;
      const value = env[0];
      return get_channel === value;
    }, env);
  }

  // F32193 · ?anon_0_
  function make32193(env) {
    return H.capture(function fn32193() {
      "use strict";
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
              if (r0 === r4) { block = 587; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 550; continue; }
              handler = 539;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 386; continue; }
              r5 = 1;
              if (r5 === r7) { block = 112; continue; }
              if (r3 === r5) { block = 103; continue; }
              if (r3 === r4) { block = 84; continue; }
              r10 = r1[0];
              r10[1] = r0;
              block = 157; continue;
            case 84:
              handler = 539;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 103:
              handler = 539;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 112:
              handler = 539;
              if (r3 === r5) { block = 377; continue; }
              if (r3 === r4) { block = 358; continue; }
              r9 = r1[0];
              r9[1] = r0;
              r7 = r9[0];
              r10 = r9;
              if (!r7) { block = 157; continue; }
              r8 = r9[1];
              r7 = null;
              r10 = r9;
              if (!(r8 === r7)) { block = 228; continue; }
            case 157:
              handler = 539;
              r8 = r1[1];
              r11 = r8.p;
              r12 = r11[0];
              r11 = r11[1];
              r11 = r11[27];
              r13 = void 0;
              r11 = Reflect.apply(r12, r13, [r11]);
              r12 = r11.trustedControlBody;
              r11 = r8[0];
              r10 = r10[1];
              r8 = r8[2];
              r10 = Reflect.apply(r12, r13, [r11, r10, r8]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r8 = {value: null, done: true};
              r8.value = r10;
              return r8;
            case 228:
              handler = 539;
              r8 = r1[1];
              r10 = r8.p;
              r11 = r10[0];
              r10 = r10[1];
              r10 = r10[27];
              r14 = void 0;
              r10 = Reflect.apply(r11, r14, [r10]);
              r13 = r10.openEnvelopeBody;
              r12 = r9[0];
              r11 = r9[1];
              r9 = r8[0];
              r10 = r9.status;
              r8 = r8[1];
              r15 = r8 == r7;
              r9 = void 0;
              if (r15) { block = 296; continue; }
              r9 = r8.request;
            case 296:
              handler = 539;
              if (r9) { block = 301; continue; }
              r9 = null;
            case 301:
              handler = 539;
              r7 = r1[1];
              r16 = r7[0];
              r18 = "";
              r22 = void 0;
              r21 = r12;
              r20 = r11;
              r19 = r10;
              r17 = r9;
              r7 = Reflect.apply(r13, r22, [r21, r20, r19, r18, r17, r16]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 358:
              handler = 539;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 377:
              handler = 539;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 386:
              handler = 539;
              r5 = 1;
              if (r3 === r5) { block = 530; continue; }
              if (r3 === r4) { block = 511; continue; }
              r8 = env.p;
              r1[1] = r8;
              r10 = H.scope(null);
              r1[0] = r10;
              r7 = void 0;
              r10[0] = r7;
              r10[1] = r7;
              r11 = r8[3];
              r9 = r11.envelopeContext;
              r9 = Reflect.apply(r9, r11, []);
              r10[0] = r9;
              r9 = r8[0];
              r8 = r9.clone;
              r9 = Reflect.apply(r8, r9, []);
              r8 = r9.json;
              r9 = Reflect.apply(r8, r9, []);
              r8 = r9.catch;
              r7 = make36777(r7);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 511:
              handler = 539;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 530:
              handler = 539;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 539:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 550:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 585; continue; }
              if (r3 === r4) { block = 573; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 573:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 585:
              handler = -1;
              throw r0;
            case 587:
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

  // F32194 · ?anon_0_
  function make32194(env) {
    return H.capture(function fn32194() {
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
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 802; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 765; continue; }
              handler = 754;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 570; continue; }
              r5 = 1;
              if (r3 === r5) { block = 561; continue; }
              if (r3 === r4) { block = 542; continue; }
              r5 = r1[0];
              r7 = r1[1];
              r5[1] = r0;
              r12 = r7.p;
              r9 = r12[0];
              r8 = r12[1];
              r8 = r8[19];
              r11 = void 0;
              r8 = Reflect.apply(r9, r11, [r8]);
              r10 = r8.relayMigrationUpdate;
              r9 = r5[1];
              r8 = r5[0];
              r13 = r12[0];
              r12 = r12[1];
              r12 = r12[19];
              r12 = Reflect.apply(r13, r11, [r12]);
              r12 = r12.relayMigrateRecentAt;
              r7 = r7[2];
              r7 = r7.s;
              r7 = Reflect.apply(r12, r11, [r7]);
              r7 = Reflect.apply(r10, r11, [r9, r8, r7]);
              r5[2] = r7;
              r5 = r5[2];
              if (r5) { block = 199; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 199:
              handler = 754;
              r5 = r1[0];
              r7 = r1[1];
              r8 = r7.p;
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[19];
              r8 = Reflect.apply(r9, r11, [r8]);
              r8 = r8.relayMigrationTargetKnown;
              r7 = r7[2];
              r7 = r7.s;
              r5 = r5[2];
              r5 = r5.address;
              r5 = Reflect.apply(r8, r11, [r7, r5]);
              if (r5) { block = 281; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 281:
              handler = 754;
              r7 = r1[0];
              r5 = r1[1];
              r8 = r5.p;
              r10 = r8[0];
              r9 = r8[1];
              r9 = r9[19];
              r9 = Reflect.apply(r10, r11, [r9]);
              r12 = r9.applyConfiguredRelayAddresses;
              r9 = r5[2];
              r10 = r9.s;
              r13 = r8[0];
              r9 = r8[1];
              r9 = r9[19];
              r9 = Reflect.apply(r13, r11, [r9]);
              r14 = r9.relayAddressesWithPrimary;
              r13 = r8[0];
              r9 = r8[1];
              r9 = r9[19];
              r9 = Reflect.apply(r13, r11, [r9]);
              r13 = r9.configuredRelayAddresses;
              r9 = r5[2];
              r9 = r9.s;
              r13 = Reflect.apply(r13, r11, [r9]);
              r9 = r7[2];
              r9 = r9.address;
              r9 = Reflect.apply(r14, r11, [r13, r9]);
              r9 = Reflect.apply(r12, r11, [r10, r9]);
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[19];
              r8 = Reflect.apply(r9, r11, [r8]);
              r10 = r8.applyReportedRelayAddress;
              r8 = r5[2];
              r9 = r8.s;
              r8 = {relayUrl: null};
              r12 = r7[2];
              r12 = r12.address;
              r8.relayUrl = r12;
              r8 = Reflect.apply(r10, r11, [r9, r8]);
              r8 = r5[2];
              r8 = r8.s;
              r7 = r7[2];
              r7 = r7.at;
              r8.relayMigratedAt = r7;
              r8 = r5[2];
              r7 = r8.onSessionChanged;
              r5 = null;
              if (r7 == r5) { block = 523; continue; }
              r5 = r1[1];
              r5 = r5[2];
              r5 = r5.s;
              r5 = Reflect.apply(r7, r8, [r5]);
            case 523:
              handler = 754;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 542:
              handler = 754;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 561:
              handler = 754;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 570:
              handler = 754;
              r5 = 1;
              if (r3 === r5) { block = 745; continue; }
              if (r3 === r4) { block = 726; continue; }
              r7 = env.p;
              r1[1] = r7;
              r8 = H.scope(null);
              r1[0] = r8;
              r11 = void 0;
              r8[0] = r11;
              r8[1] = r11;
              r8[2] = r11;
              r9 = r7.p;
              r10 = r9[0];
              r9 = r9[1];
              r9 = r9[19];
              r9 = Reflect.apply(r10, r11, [r9]);
              r10 = r9.routableRelayAddresses;
              r9 = r7[2];
              r9 = r9.s;
              r9 = Reflect.apply(r10, r11, [r9]);
              r11 = r9[0];
              r8[0] = r11;
              r10 = r7[2];
              r9 = r10.controlBody;
              r8 = r7[0];
              r7 = r7[1];
              if (r11) { block = 692; continue; }
              r11 = "";
            case 692:
              handler = 754;
              r7 = Reflect.apply(r9, r10, [r8, r7, r11]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 726:
              handler = 754;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 745:
              handler = 754;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 754:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 765:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 800; continue; }
              if (r3 === r4) { block = 788; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 788:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 800:
              handler = -1;
              throw r0;
            case 802:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F32195 · ?anon_0_
  function make32195(env) {
    return H.capture(function fn32195() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36;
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
              if (r0 === r4) { block = 1209; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r16 = r2;
              r7 = 3;
              r5 = 1;
              r15 = 0;
              r14 = void 0;
              r13 = globalThis;
              r12 = null;
              r11 = env.p;
              r10 = "";
              r9 = 200;
              r8 = "mux";
              if (r16 === r7) { block = 1175; continue; }
            case 66:
              handler = 1140;
              r2 = r4;
              r1[6] = r4;
              r16 = r1[5];
              if (r15 === r16) { block = 706; continue; }
              if (r5 === r16) { block = 497; continue; }
              if (r3 === r5) { block = 488; continue; }
              if (r3 === r4) { block = 465; continue; }
              r18 = r1[0];
              r17 = r1[1];
              r16 = r1[2];
              r18 = Reflect.apply(r18, r14, [r0]);
              r17[4] = r18;
              r18 = r16.p;
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[27];
              r18 = Reflect.apply(r19, r14, [r18]);
              r20 = r18.tagResponseTarget;
              r18 = r17[4];
              r22 = r17[2];
              r16 = r16[2];
              r17 = r16 == r12;
              r21 = void 0;
              if (r17) { block = 180; continue; }
              r21 = r16.suffix;
            case 180:
              handler = 1140;
              if (r21) { block = 191; continue; }
              r16 = r1[2];
              r21 = r16[3];
            case 191:
              handler = 1140;
              r16 = r1[1];
              r19 = r1[2];
              r17 = H.globalValue("HermesInternal");
              r17 = r17.concat;
              r17 = Reflect.apply(r17, r10, [r22, r21]);
              r17 = Reflect.apply(r20, r14, [r18, r17]);
              r17 = r19.p;
              r20 = r17[0];
              r18 = r17[1];
              r18 = r18[29];
              r18 = Reflect.apply(r20, r14, [r18]);
              r22 = r18.tagFailureContext;
              r28 = r16[4];
              r27 = r19[0];
              r26 = r19[3];
              r29 = void 0;
              r25 = r8;
              r18 = Reflect.apply(r22, r29, [r28, r27, r26, r25]);
              r20 = r17[0];
              r18 = r17[1];
              r18 = r18[21];
              r18 = Reflect.apply(r20, r14, [r18]);
              r21 = r18.muxClockResponses;
              r20 = r21.add;
              r18 = r16[4];
              r18 = Reflect.apply(r20, r21, [r18]);
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[30];
              r17 = Reflect.apply(r18, r14, [r17]);
              r18 = r17.noteNet;
              r17 = {at: null, method: null, path: null, channel: "mux", url: null, status: null, ms: null};
              r20 = r16[1];
              r17.at = r20;
              r20 = r19[0];
              r17.method = r20;
              r20 = r19[3];
              r17.path = r20;
              r21 = r16[2];
              r20 = r19[3];
              r19 = H.globalValue("HermesInternal");
              r19 = r19.concat;
              r19 = Reflect.apply(r19, r10, [r21, r20]);
              r17.url = r19;
              r19 = r16[4];
              r19 = r19.status;
              r17.status = r19;
              r20 = H.globalValue("Date");
              r19 = r20.now;
              r20 = Reflect.apply(r19, r20, []);
              r19 = r16[1];
              r19 = r20 - r19;
              r17.ms = r19;
              r17 = Reflect.apply(r18, r14, [r17]);
              r17 = r16[4];
              r1[3] = r15;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r17;
              return r16;
            case 465:
              handler = 1140;
              r1[3] = r15;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 488:
              handler = 1140;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 497:
              handler = 1140;
              r16 = r1[1];
              r19 = r1[2];
              r17 = r1[4];
              r6 = r17;
              r1[3] = r15;
              r16[5] = r17;
              r17 = r19.p;
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[30];
              r17 = Reflect.apply(r18, r14, [r17]);
              r18 = r17.noteNet;
              r17 = {at: null, method: null, path: null, channel: "mux", url: null, ms: null, error: "transport", detail: null};
              r20 = r16[1];
              r17.at = r20;
              r20 = r19[0];
              r17.method = r20;
              r20 = r19[3];
              r17.path = r20;
              r21 = r16[2];
              r20 = r19[3];
              r19 = H.globalValue("HermesInternal");
              r19 = r19.concat;
              r19 = Reflect.apply(r19, r10, [r21, r20]);
              r17.url = r19;
              r20 = H.globalValue("Date");
              r19 = r20.now;
              r20 = Reflect.apply(r19, r20, []);
              r19 = r16[1];
              r19 = r20 - r19;
              r17.ms = r19;
              r20 = H.globalValue("String");
              r19 = r16[5];
              r20 = Reflect.apply(r20, r14, [r19]);
              r19 = r20.slice;
              r19 = Reflect.apply(r19, r20, [r15, r9]);
              r17.detail = r19;
              r17 = Reflect.apply(r18, r14, [r17]);
              r18 = r16[0];
              r17 = r18.markBroken;
              r16 = r16[3];
              r16 = Reflect.apply(r17, r18, [r16]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              return r16;
            case 706:
              handler = 1140;
              if (r3 === r5) { block = 1131; continue; }
              if (r3 === r4) { block = 1112; continue; }
              r1[2] = r11;
              r18 = H.scope(null);
              r1[1] = r18;
              r18[0] = r14;
              r18[1] = r14;
              r18[2] = r14;
              r18[3] = r14;
              r18[4] = r14;
              r17 = r11[5];
              r22 = r17.muxManager;
              r18[0] = r22;
              r16 = r22.isOpen;
              if (r16) { block = 811; continue; }
              r16 = r22.retained;
              if (!r16) { block = 796; continue; }
              r16 = r22.ensureConnected;
              r16 = Reflect.apply(r16, r22, []);
            case 796:
              handler = 1140;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              return r16;
            case 811:
              handler = 1140;
              r16 = r11[2];
              if (r16) { block = 893; continue; }
              r16 = {};
              r19 = r11.p;
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[7];
              r19 = Reflect.apply(r20, r14, [r19]);
              r19 = r19.authHeaders;
              r17 = r17.s;
              r27 = Reflect.apply(r19, r14, [r17]);
              r28 = r16;
              r17 = H.spread(r28, r27);
              r17 = r11[1];
              r17 = r17.headers;
              if (r17) { block = 878; continue; }
              r17 = {};
            case 878:
              handler = 1140;
              r28 = r16;
              r27 = r17;
              r17 = H.spread(r28, r27);
              r21 = r16;
              block = 908; continue;
            case 893:
              handler = 1140;
              r16 = r11[2];
              r16 = r16.init;
              r21 = r16.headers;
            case 908:
              handler = 1140;
              r16 = r11[2];
              if (r16) { block = 926; continue; }
              r16 = r11[1];
              r16 = r16.body;
              block = 941; continue;
            case 926:
              handler = 1140;
              r17 = r11[2];
              r17 = r17.init;
              r16 = r17.body;
            case 941:
              handler = 1140;
              r19 = H.globalValue("Date");
              r17 = r19.now;
              r17 = Reflect.apply(r17, r19, []);
              r18[1] = r17;
              r17 = r22.base;
              r18[2] = r17;
              r17 = r22.connection;
              r18[3] = r17;
              r1[3] = r5;
              r17 = r11.p;
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[28];
              r17 = Reflect.apply(r18, r14, [r17]);
              r17 = r17.muxResponse;
              r1[0] = r17;
              r20 = r22.request;
              r19 = r11[0];
              r17 = r11[2];
              r23 = r17 == r12;
              r18 = void 0;
              if (r23) { block = 1042; continue; }
              r18 = r17.suffix;
            case 1042:
              handler = 1140;
              if (r18) { block = 1049; continue; }
              r18 = r11[3];
            case 1049:
              handler = 1140;
              r17 = void 0;
              if (!(typeof r16 === "string")) { block = 1062; continue; }
              r17 = r16;
            case 1062:
              handler = 1140;
              r24 = r11[4];
              r29 = r22;
              r28 = r19;
              r27 = r18;
              r26 = r21;
              r25 = r17;
              r17 = Reflect.apply(r20, r29, [r28, r27, r26, r25, r24]);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 1112:
              handler = 1140;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 1131:
              handler = 1140;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 1140:
              handler = -1;
              r16 = caught;
              r6 = r16;
              r1[4] = r16;
              r16 = r1[3];
              if (r15 === r16) { block = 1166; continue; }
              r1[5] = r5;
              block = 66; continue;
            case 1166:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 1175:
              handler = -1;
              if (r3 === r5) { block = 1207; continue; }
              if (r3 === r4) { block = 1195; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1195:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1207:
              handler = -1;
              throw r0;
            case 1209:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r28 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r28);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32196 · ?anon_0_
  function make32196(env) {
    return H.capture(function fn32196() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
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
              if (r0 === r4) { block = 209; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 172; continue; }
              handler = 161;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 152; continue; }
              if (r3 === r4) { block = 133; continue; }
              r5 = env.p;
              r7 = r5.p;
              r8 = r7[0];
              r7 = r7[1];
              r7 = r7[21];
              r10 = void 0;
              r7 = Reflect.apply(r8, r10, [r7]);
              r9 = r7.applyClockCorrection;
              r8 = r5[0];
              r7 = r5[1];
              r7 = r7.s;
              r5 = make36778(r5);
              r7 = Reflect.apply(r9, r10, [r8, r7, r5]);
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 133:
              handler = 161;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 152:
              handler = 161;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 161:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 172:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 207; continue; }
              if (r3 === r4) { block = 195; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 195:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 207:
              handler = -1;
              throw r0;
            case 209:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r13 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r13);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32197 · ?anon_0_
  function make32197(env) {
    return H.capture(function fn32197(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[15];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 4050; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r41 = r2;
              r7 = 3;
              r40 = 4;
              r39 = 8;
              r38 = 10;
              r5 = 1;
              r37 = 0;
              r36 = 9;
              r35 = "iterator.next() did not return an object";
              r34 = void 0;
              r33 = "err.net.connectFailed";
              r32 = globalThis;
              r31 = "iterator.throw() did not return an object";
              r30 = "throw";
              r29 = env.p;
              r28 = "err.net.mqttTextOnly";
              r27 = 5;
              r26 = "net:prepare-random";
              r25 = 6;
              r24 = "wan";
              r23 = "auto";
              r22 = true;
              r21 = "GET";
              r20 = "";
              r19 = "net:prepare-warmup";
              r18 = " device=";
              r17 = " ";
              r16 = "net:prepare-envelope";
              r15 = false;
              r14 = "user";
              r13 = 7;
              r12 = Symbol;
              r11 = "iterator is not an object";
              r10 = "request";
              r9 = "iterator.return() did not return an object";
              r8 = "return";
              if (r41 === r7) { block = 4016; continue; }
            case 173:
              handler = 3942;
              r2 = r4;
              r1[15] = r4;
              r41 = r1[14];
              switch (r41) {
                case 0: block = 3272; break;
                case 1: block = 2018; break;
                case 2: block = 1932; break;
                case 3: block = 1874; break;
                case 4: block = 1711; break;
                case 5: block = 1623; break;
                case 6: block = 617; break;
                case 7: block = 467; break;
                case 8: block = 352; break;
                case 9: block = 202; break;
                default: block = 3522;
              }
              continue;
            case 202:
              handler = 3942;
              r1[12] = r40;
              if (r3 === r5) { block = 343; continue; }
              r1[4] = r0;
              if (r3 === r4) { block = 233; continue; }
              r1[12] = r37;
              r43 = r0;
              block = 3851; continue;
            case 233:
              handler = 3942;
              r1[4] = r0;
              r1[12] = r37;
              r56 = r1[7];
              r55 = r8;
              r44 = H.method(r56, r55);
              if (r44 === r34) { block = 324; continue; }
              r42 = r1[7];
              r41 = r1[4];
              r41 = Reflect.apply(r44, r42, [r41]);
              r56 = r41;
              r55 = r9;
              r42 = H.verify(r56, r55);
              r42 = r41.done;
              if (r42) { block = 300; continue; }
              r1[14] = r36;
              r2 = r5;
              r1[15] = r5;
              handler = -1;
              return r41;
            case 300:
              handler = 3942;
              r42 = r41.value;
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r41 = {value: null, done: true};
              r41.value = r42;
              return r41;
            case 324:
              handler = 3942;
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r41 = {value: null, done: true};
              r41.value = r0;
              return r41;
            case 343:
              handler = 3942;
              r2 = r7;
              r1[15] = r7;
              throw r0;
            case 352:
              handler = 3942;
              r56 = r1[9];
              r44 = r1[13];
              r6 = r44;
              r1[12] = r37;
              r55 = r30;
              r42 = H.method(r56, r55);
              if (r42 === r34) { block = 427; continue; }
              r41 = r1[9];
              r41 = Reflect.apply(r42, r41, [r44]);
              r56 = r41;
              r55 = r31;
              r42 = H.verify(r56, r55);
              r42 = r41.done;
              if (r42) { block = 418; continue; }
              r1[14] = r13;
              r2 = r5;
              r1[15] = r5;
              handler = -1;
              return r41;
            case 418:
              handler = 3942;
              r1[3] = r41;
              block = 1068; continue;
            case 427:
              handler = 3942;
              r56 = r1[9];
              r55 = r8;
              r42 = H.method(r56, r55);
              if (r42 === r34) { block = 457; continue; }
              r41 = r1[9];
              r56 = Reflect.apply(r42, r41, []);
              r55 = r9;
              r41 = H.verify(r56, r55);
            case 457:
              handler = 3942;
              r56 = "yield* delegate must have a .throw() method";
              r41 = H.invalid(r56);
            case 467:
              handler = 3942;
              r1[12] = r7;
              if (r3 === r5) { block = 608; continue; }
              r1[2] = r0;
              if (r3 === r4) { block = 498; continue; }
              r1[12] = r37;
              r44 = r0;
              block = 1020; continue;
            case 498:
              handler = 3942;
              r1[2] = r0;
              r1[12] = r37;
              r56 = r1[9];
              r55 = r8;
              r45 = H.method(r56, r55);
              if (r45 === r34) { block = 589; continue; }
              r42 = r1[9];
              r41 = r1[2];
              r41 = Reflect.apply(r45, r42, [r41]);
              r56 = r41;
              r55 = r9;
              r42 = H.verify(r56, r55);
              r42 = r41.done;
              if (r42) { block = 565; continue; }
              r1[14] = r13;
              r2 = r5;
              r1[15] = r5;
              handler = -1;
              return r41;
            case 565:
              handler = 3942;
              r42 = r41.value;
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r41 = {value: null, done: true};
              r41.value = r42;
              return r41;
            case 589:
              handler = 3942;
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r41 = {value: null, done: true};
              r41.value = r0;
              return r41;
            case 608:
              handler = 3942;
              r2 = r7;
              r1[15] = r7;
              throw r0;
            case 617:
              handler = 3942;
              if (r3 === r5) { block = 1614; continue; }
              if (r3 === r4) { block = 1441; continue; }
              r47 = r1[11];
              r47[21] = r0;
              r1[12] = r37;
              r41 = r1[10];
              r46 = r41.p;
              r45 = r46[0];
              r42 = r46[1];
              r42 = r42[32];
              r42 = Reflect.apply(r45, r34, [r42]);
              r45 = r42.endActionPhase;
              r42 = r47[20];
              r48 = r47[3];
              r50 = r47[0];
              r49 = r50.replace;
              r47 = new RegExp("^https?:\\/\\/[^/]+", "");
              r54 = Reflect.apply(r49, r50, [r47, r20]);
              r49 = r46[0];
              r46 = r46[1];
              r46 = r46[9];
              r46 = Reflect.apply(r49, r34, [r46]);
              r46 = r46.sessionDeviceId;
              r41 = r41[0];
              r41 = r41.s;
              r52 = Reflect.apply(r46, r34, [r41]);
              r41 = H.globalValue("HermesInternal");
              r41 = r41.concat;
              r57 = r20;
              r56 = r48;
              r55 = r17;
              r53 = r18;
              r53 = Reflect.apply(r41, r57, [r56, r55, r54, r53, r52]);
              r57 = void 0;
              r56 = r16;
              r55 = r42;
              r54 = 0;
              r41 = Reflect.apply(r45, r57, [r56, r55, r54, r53]);
              r41 = r1[11];
              r42 = r41[2];
              r42 = Reflect.apply(r42, r37, []);
              r42 = make36783(r41);
              r41[22] = r42;
              r41[23] = r15;
              r45 = H.globalValue("Date");
              r42 = r45.now;
              r45 = Reflect.apply(r42, r45, []);
              r41 = r41[5];
              if (r41) { block = 857; continue; }
              r41 = r1[10];
              r42 = r41[0];
              r41 = r42.budget;
              r42 = Reflect.apply(r41, r42, [r10]);
              block = 884; continue;
            case 857:
              handler = 3942;
              r41 = r1[11];
              r46 = r1[10];
              r47 = r46[0];
              r46 = r47.longRequestBudget;
              r41 = r41[6];
              r42 = Reflect.apply(r46, r47, [r41]);
            case 884:
              handler = 3942;
              r41 = r1[11];
              r42 = r45 + r42;
              r41[24] = r42;
              r42 = make36784(r41);
              r41[25] = r42;
              r41 = r41[5];
              if (r41) { block = 1194; continue; }
              r41 = r1[11];
              r42 = r1[10];
              r42 = r42.p;
              r45 = r42[0];
              r42 = r42[1];
              r42 = r42[37];
              r42 = Reflect.apply(r45, r34, [r42]);
              r42 = r42.isMuxEligible;
              r41 = r41[6];
              r41 = Reflect.apply(r42, r34, [r41]);
              if (!r41) { block = 1194; continue; }
            case 965:
              handler = 3942;
              r41 = r1[11];
              r41 = r41[25];
              r42 = Reflect.apply(r41, r34, []);
              r41 = r12.iterator;
              r41 = r42[r41];
              r41 = Reflect.apply(r41, r42, []);
              r1[9] = r41;
              r56 = r41;
              r55 = r11;
              r42 = H.verify(r56, r55);
              r41 = r41.next;
              r1[8] = r41;
              r1[2] = r34;
              r44 = void 0;
            case 1020:
              handler = 3942;
              r42 = r1[8];
              r41 = r1[9];
              r41 = Reflect.apply(r42, r41, [r44]);
              r56 = r41;
              r55 = r35;
              r42 = H.verify(r56, r55);
              r1[3] = r41;
              r42 = r41.done;
              if (r42) { block = 1068; continue; }
              r1[14] = r13;
              r2 = r5;
              r1[15] = r5;
              handler = -1;
              return r41;
            case 1068:
              handler = 3942;
              r41 = r1[11];
              r42 = r1[3];
              r42 = r42.value;
              r41[26] = r42;
              r41 = r41[26];
              if (r41 === r37) { block = 1194; continue; }
              r41 = r1[11];
              r42 = r41[26];
              if (r42 === r5) { block = 1141; continue; }
              r42 = r41[26];
              if (!r42) { block = 1141; continue; }
              r42 = r41[26];
              r44 = r42.v;
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r42 = {value: null, done: true};
              r42.value = r44;
              return r42;
            case 1141:
              handler = 3942;
              r42 = r41[5];
              if (r42) { block = 1194; continue; }
              r42 = r1[10];
              r42 = r42.p;
              r44 = r42[0];
              r42 = r42[1];
              r42 = r42[37];
              r42 = Reflect.apply(r44, r34, [r42]);
              r42 = r42.isMuxEligible;
              r41 = r41[6];
              r41 = Reflect.apply(r42, r34, [r41]);
              if (r41) { block = 965; continue; }
            case 1194:
              handler = 3942;
              r41 = r1[11];
              r42 = r1[10];
              r41[28] = r20;
              r44 = make36785(r41);
              r41[29] = r44;
              r44 = make36786(r41);
              r41[30] = r44;
              r42 = r42.p;
              r44 = r42[0];
              r42 = r42[1];
              r42 = r42[33];
              r42 = Reflect.apply(r44, r34, [r42]);
              r44 = r42.requestPriorityOf;
              r42 = r41[0];
              r41 = r41[1];
              r41 = Reflect.apply(r44, r34, [r42, r41]);
              r42 = r41 === r14;
              if (!r42) { block = 1319; continue; }
              r41 = r1[11];
              r44 = r1[10];
              r44 = r44.p;
              r45 = r44[0];
              r44 = r44[1];
              r44 = r44[33];
              r44 = Reflect.apply(r45, r34, [r44]);
              r44 = r44.isProbePath;
              r41 = r41[0];
              r41 = Reflect.apply(r44, r34, [r41]);
              r42 = !r41;
            case 1319:
              handler = 3942;
              r41 = r1[11];
              r41[31] = r42;
              r41 = r41[31];
              r42 = r20;
              if (!r41) { block = 1382; continue; }
              r41 = r1[10];
              r44 = r41.p;
              r45 = r44[0];
              r44 = r44[1];
              r44 = r44[9];
              r44 = Reflect.apply(r45, r34, [r44]);
              r44 = r44.sessionDeviceId;
              r41 = r41[0];
              r41 = r41.s;
              r42 = Reflect.apply(r44, r34, [r41]);
            case 1382:
              handler = 3942;
              r41 = r1[11];
              r41[32] = r42;
              r41[33] = r15;
              r42 = make36787(r41);
              r41[34] = r42;
              r42 = make36788(r41);
              r41[35] = r42;
              r41[37] = r37;
              r42 = r41[37];
              r41 = r41[18];
              r41 = r41.length;
              if (r42 < r41) { block = 3791; continue; }
              block = 3693; continue;
            case 1441:
              handler = 3942;
              r1[12] = r37;
              r46 = r1[11];
              r41 = r1[10];
              r45 = r41.p;
              r44 = r45[0];
              r42 = r45[1];
              r42 = r42[32];
              r42 = Reflect.apply(r44, r34, [r42]);
              r44 = r42.endActionPhase;
              r42 = r46[20];
              r47 = r46[3];
              r49 = r46[0];
              r48 = r49.replace;
              r46 = new RegExp("^https?:\\/\\/[^/]+", "");
              r54 = Reflect.apply(r48, r49, [r46, r20]);
              r48 = r45[0];
              r45 = r45[1];
              r45 = r45[9];
              r45 = Reflect.apply(r48, r34, [r45]);
              r45 = r45.sessionDeviceId;
              r41 = r41[0];
              r41 = r41.s;
              r52 = Reflect.apply(r45, r34, [r41]);
              r41 = H.globalValue("HermesInternal");
              r41 = r41.concat;
              r57 = r20;
              r56 = r47;
              r55 = r17;
              r53 = r18;
              r53 = Reflect.apply(r41, r57, [r56, r55, r54, r53, r52]);
              r57 = void 0;
              r56 = r16;
              r55 = r42;
              r54 = 0;
              r41 = Reflect.apply(r44, r57, [r56, r55, r54, r53]);
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r41 = {value: null, done: true};
              r41.value = r0;
              return r41;
            case 1614:
              handler = 3942;
              r2 = r7;
              r1[15] = r7;
              throw r0;
            case 1623:
              handler = 3942;
              if (r3 === r5) { block = 1702; continue; }
              if (!(r3 === r4)) { block = 2935; continue; }
              r1[12] = r37;
              r41 = r1[11];
              r42 = r1[10];
              r42 = r42.p;
              r44 = r42[0];
              r42 = r42[1];
              r42 = r42[32];
              r42 = Reflect.apply(r44, r34, [r42]);
              r42 = r42.endActionPhase;
              r41 = r41[19];
              r41 = Reflect.apply(r42, r34, [r26, r41]);
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r41 = {value: null, done: true};
              r41.value = r0;
              return r41;
            case 1702:
              handler = 3942;
              r2 = r7;
              r1[15] = r7;
              throw r0;
            case 1711:
              handler = 3942;
              r47 = r1[11];
              r42 = r1[10];
              r41 = r1[13];
              r6 = r41;
              r1[12] = r37;
              r46 = r42.p;
              r45 = r46[0];
              r44 = r46[1];
              r44 = r44[32];
              r44 = Reflect.apply(r45, r34, [r44]);
              r45 = r44.endActionPhase;
              r44 = r47[20];
              r48 = r47[3];
              r50 = r47[0];
              r49 = r50.replace;
              r47 = new RegExp("^https?:\\/\\/[^/]+", "");
              r54 = Reflect.apply(r49, r50, [r47, r20]);
              r49 = r46[0];
              r46 = r46[1];
              r46 = r46[9];
              r46 = Reflect.apply(r49, r34, [r46]);
              r46 = r46.sessionDeviceId;
              r42 = r42[0];
              r42 = r42.s;
              r52 = Reflect.apply(r46, r34, [r42]);
              r42 = H.globalValue("HermesInternal");
              r42 = r42.concat;
              r57 = r20;
              r56 = r48;
              r55 = r17;
              r53 = r18;
              r53 = Reflect.apply(r42, r57, [r56, r55, r54, r53, r52]);
              r57 = void 0;
              r56 = r16;
              r55 = r44;
              r54 = 0;
              r42 = Reflect.apply(r45, r57, [r56, r55, r54, r53]);
              throw r41;
            case 1874:
              handler = 3942;
              r42 = r1[11];
              r44 = r1[10];
              r41 = r1[13];
              r6 = r41;
              r1[12] = r37;
              r44 = r44.p;
              r45 = r44[0];
              r44 = r44[1];
              r44 = r44[32];
              r44 = Reflect.apply(r45, r34, [r44]);
              r44 = r44.endActionPhase;
              r42 = r42[19];
              r42 = Reflect.apply(r44, r34, [r26, r42]);
              throw r41;
            case 1932:
              handler = 3942;
              if (r3 === r5) { block = 2009; continue; }
              if (r3 === r4) { block = 1990; continue; }
              r41 = r1[11];
              r42 = r1[10];
              r42 = r42.p;
              r44 = r42[0];
              r42 = r42[1];
              r42 = r42[32];
              r42 = Reflect.apply(r44, r34, [r42]);
              r42 = r42.endActionPhase;
              r41 = r41[8];
              r41 = Reflect.apply(r42, r34, [r19, r41]);
              block = 2278; continue;
            case 1990:
              handler = 3942;
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r41 = {value: null, done: true};
              r41.value = r0;
              return r41;
            case 2009:
              handler = 3942;
              r2 = r7;
              r1[15] = r7;
              throw r0;
            case 2018:
              handler = 3942;
              if (r3 === r5) { block = 3263; continue; }
              if (r3 === r4) { block = 3244; continue; }
              r41 = r1[11];
              r42 = make36779(r41);
              r41[2] = r42;
              r42 = r41[2];
              r42 = Reflect.apply(r42, r37, []);
              r45 = H.globalValue("String");
              r41 = r41[1];
              r44 = r41.method;
              if (r44) { block = 2074; continue; }
              r44 = r21;
            case 2074:
              handler = 3942;
              r41 = r1[11];
              r42 = r1[10];
              r45 = Reflect.apply(r45, r34, [r44]);
              r44 = r45.toUpperCase;
              r44 = Reflect.apply(r44, r45, []);
              r41[3] = r44;
              r44 = r41[3];
              r44 = r44 === r21;
              r41[4] = r44;
              r44 = r41[1];
              r44 = r44.longRequest;
              r44 = r44 === r22;
              r41[5] = r44;
              r46 = r41[0];
              r45 = r46.replace;
              r44 = new RegExp("^https?:\\/\\/[^/]+", "");
              r44 = Reflect.apply(r45, r46, [r44, r20]);
              r41[6] = r44;
              r44 = r42[0];
              r42 = r44.warmUpLanOnce;
              r45 = Reflect.apply(r42, r44, []);
              r44 = r45.catch;
              r42 = make36780(r34);
              r42 = Reflect.apply(r44, r45, [r42]);
              r41[7] = r42;
              r41 = r41[4];
              if (r41) { block = 2278; continue; }
              r41 = r1[11];
              r42 = r1[10];
              r42 = r42.p;
              r44 = r42[0];
              r42 = r42[1];
              r42 = r42[32];
              r42 = Reflect.apply(r44, r34, [r42]);
              r42 = r42.beginActionWork;
              r42 = Reflect.apply(r42, r34, []);
              r41[8] = r42;
              r42 = r41[7];
              r1[14] = r4;
              r2 = r5;
              r1[15] = r5;
              handler = -1;
              r41 = {value: null, done: false};
              r41.value = r42;
              return r41;
            case 2278:
              handler = 3942;
              r41 = r1[11];
              r44 = r1[10];
              r42 = r41[2];
              r42 = Reflect.apply(r42, r37, []);
              r42 = r44.p;
              r46 = r42[0];
              r45 = r42[1];
              r45 = r45[20];
              r45 = Reflect.apply(r46, r34, [r45]);
              r46 = r45.mqttRoutesFor;
              r47 = r44[0];
              r45 = r47.routeCandidates;
              r44 = r41[1];
              r44 = r44.suppressCloudflareFallback;
              r44 = r44 === r22;
              r45 = Reflect.apply(r45, r47, [r44]);
              r44 = r41[6];
              r44 = Reflect.apply(r46, r34, [r45, r44]);
              r45 = r44.routes;
              r41[9] = r45;
              r44 = r44.blocked;
              r41[10] = r44;
              r44 = r42[0];
              r42 = r42[1];
              r42 = r42[25];
              r42 = Reflect.apply(r44, r34, [r42]);
              r45 = r42.publicRoutesFor;
              r44 = r41[9];
              r42 = r41[6];
              r42 = Reflect.apply(r45, r34, [r44, r42]);
              r44 = r42.routes;
              r41[11] = r44;
              r42 = r42.blocked;
              r41[12] = r42;
              r41 = r41[11];
              r41 = r41.length;
              if (r41 === r37) { block = 3165; continue; }
              r41 = r1[11];
              r42 = r1[10];
              r44 = r42.p;
              r46 = r44[0];
              r45 = r44[1];
              r45 = r45[33];
              r45 = Reflect.apply(r46, r34, [r45]);
              r45 = r45.secondaryReadGate;
              r46 = r44[0];
              r44 = r44[1];
              r44 = r44[9];
              r44 = Reflect.apply(r46, r34, [r44]);
              r44 = r44.sessionDeviceId;
              r42 = r42[0];
              r42 = r42.s;
              r44 = Reflect.apply(r44, r34, [r42]);
              r42 = r41[6];
              r41 = r41[1];
              r41 = Reflect.apply(r45, r34, [r44, r42, r41]);
              if (r41) { block = 3165; continue; }
              r44 = r1[11];
              r41 = r1[10];
              r45 = r41[0];
              r42 = r45.routeUpdateOrdinal;
              r42 = H.inc(r42);
              r45.routeUpdateOrdinal = r42;
              r44[13] = r42;
              r42 = r41.p;
              r46 = r42[0];
              r45 = r42[1];
              r45 = r45[9];
              r45 = Reflect.apply(r46, r34, [r45]);
              r46 = r45.sessionDeviceId;
              r45 = r41[0];
              r45 = r45.s;
              r45 = Reflect.apply(r46, r34, [r45]);
              r44[14] = r45;
              r45 = r42[0];
              r42 = r42[1];
              r42 = r42[10];
              r42 = Reflect.apply(r45, r34, [r42]);
              r45 = r42.routeFactsGeneration;
              r42 = r44[14];
              r42 = Reflect.apply(r45, r34, [r42]);
              r44[15] = r42;
              r42 = make36781(r44);
              r44[16] = r42;
              r41 = r41[0];
              r41 = r41.s;
              r41 = r41.channelMode;
              r42 = r41 !== r23;
              if (!r42) { block = 2712; continue; }
              r41 = r1[10];
              r41 = r41[0];
              r41 = r41.s;
              r41 = r41.channelMode;
              r42 = r41 !== r24;
            case 2712:
              handler = 3942;
              r41 = r1[11];
              r41[17] = r42;
              r42 = r41[4];
              if (r42) { block = 2856; continue; }
              r42 = r41[17];
              if (r42) { block = 2856; continue; }
              r42 = r1[10];
              r44 = r42.p;
              r45 = r44[0];
              r44 = r44[1];
              r44 = r44[8];
              r44 = Reflect.apply(r45, r34, [r44]);
              r49 = r44.verifiedWriteRoutes;
              r56 = r41[11];
              r44 = r42[0];
              r44 = r44.s;
              r55 = r44.baseUrl;
              r54 = r41[14];
              r45 = H.globalValue("Date");
              r44 = r45.now;
              r45 = Reflect.apply(r44, r45, []);
              r44 = r42[0];
              r44 = r44.writesAvoidLanUntil;
              r53 = r45 < r44;
              r42 = r42[0];
              r44 = r42.ledger;
              r42 = r44.inResumeGrace;
              r51 = Reflect.apply(r42, r44, []);
              r42 = r41.p;
              r52 = make36782(r42);
              r57 = void 0;
              r44 = Reflect.apply(r49, r57, [r56, r55, r54, r53, r52, r51]);
              block = 2860; continue;
            case 2856:
              handler = 3942;
              r44 = r41[11];
            case 2860:
              handler = 3942;
              r42 = r1[11];
              r41 = r1[10];
              r42[18] = r44;
              r41 = r41.p;
              r44 = r41[0];
              r41 = r41[1];
              r41 = r41[32];
              r41 = Reflect.apply(r44, r34, [r41]);
              r41 = r41.beginActionWork;
              r41 = Reflect.apply(r41, r34, []);
              r42[19] = r41;
              r41 = r1[10];
              r1[12] = r5;
              r42 = r41[0];
              r41 = r42.envelopeContext;
              r41 = Reflect.apply(r41, r42, []);
              if (r41) { block = 3103; continue; }
            case 2935:
              handler = 3942;
              r1[12] = r37;
              r41 = r1[11];
              r42 = r1[10];
              r42 = r42.p;
              r44 = r42[0];
              r42 = r42[1];
              r42 = r42[32];
              r42 = Reflect.apply(r44, r34, [r42]);
              r42 = r42.endActionPhase;
              r41 = r41[19];
              r41 = Reflect.apply(r42, r34, [r26, r41]);
              r42 = r1[11];
              r41 = r1[10];
              r44 = r42[2];
              r44 = Reflect.apply(r44, r37, []);
              r41 = r41.p;
              r44 = r41[0];
              r41 = r41[1];
              r41 = r41[32];
              r41 = Reflect.apply(r44, r34, [r41]);
              r41 = r41.beginActionWork;
              r41 = Reflect.apply(r41, r34, []);
              r42[20] = r41;
              r41 = r1[11];
              r42 = r1[10];
              r1[12] = r4;
              r46 = r42[0];
              r45 = r46.prepareEnvelope;
              r44 = r41[0];
              r42 = r41[1];
              r41 = r41[3];
              r42 = Reflect.apply(r45, r46, [r44, r42, r41]);
              r1[14] = r25;
              r2 = r5;
              r1[15] = r5;
              handler = -1;
              r41 = {value: null, done: false};
              r41.value = r42;
              return r41;
            case 3103:
              handler = 3942;
              r41 = r1[10];
              r41 = r41.p;
              r42 = r41[0];
              r41 = r41[1];
              r41 = r41[35];
              r41 = Reflect.apply(r42, r34, [r41]);
              r41 = r41.ensureRandom;
              r42 = Reflect.apply(r41, r34, []);
              r1[14] = r27;
              r2 = r5;
              r1[15] = r5;
              handler = -1;
              r41 = {value: null, done: false};
              r41.value = r42;
              return r41;
            case 3165:
              handler = 3942;
              r41 = r1[11];
              r42 = r1[10];
              r42 = r42.p;
              r44 = r42[0];
              r42 = r42[1];
              r42 = r42[34];
              r42 = Reflect.apply(r44, r34, [r42]);
              r44 = r42.LocalizedError;
              r41 = r41[10];
              if (r41) { block = 3221; continue; }
              r41 = r1[11];
              r42 = r41[12];
              r41 = r33;
              if (!r42) { block = 3224; continue; }
            case 3221:
              handler = 3942;
              r41 = r28;
            case 3224:
              handler = 3942;
              r42 = void 0;
              r57 = r42;
              r56 = r41;
              r41 = Reflect.construct(r44, [r56]);
              r41 = H.isObject(r41) ? r41 : r42;
              throw r41;
            case 3244:
              handler = 3942;
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r41 = {value: null, done: true};
              r41.value = r0;
              return r41;
            case 3263:
              handler = 3942;
              r2 = r7;
              r1[15] = r7;
              throw r0;
            case 3272:
              handler = 3942;
              if (r3 === r5) { block = 3513; continue; }
              if (r3 === r4) { block = 3494; continue; }
              r1[10] = r29;
              r41 = H.scope(r29);
              r1[11] = r41;
              r41[1] = r34;
              r42 = r1[0];
              r41[0] = r42;
              r42 = r1[1];
              if (!(r42 === r34)) { block = 3323; continue; }
              r42 = {};
            case 3323:
              handler = 3942;
              r41[1] = r42;
              r41[2] = r34;
              r41[3] = r34;
              r41[4] = r34;
              r41[5] = r34;
              r41[6] = r34;
              r41[7] = r34;
              r41[8] = r34;
              r41[9] = r34;
              r41[10] = r34;
              r41[11] = r34;
              r41[12] = r34;
              r41[13] = r34;
              r41[14] = r34;
              r41[15] = r34;
              r41[16] = r34;
              r41[17] = r34;
              r41[18] = r34;
              r41[19] = r34;
              r41[20] = r34;
              r41[21] = r34;
              r41[22] = r34;
              r41[23] = r34;
              r41[24] = r34;
              r41[25] = r34;
              r41[26] = r34;
              r41[27] = r34;
              r41[28] = r34;
              r41[29] = r34;
              r41[30] = r34;
              r41[31] = r34;
              r41[32] = r34;
              r41[33] = r34;
              r41[34] = r34;
              r41[35] = r34;
              r41[36] = r34;
              r41[37] = r34;
              r1[14] = r5;
              r2 = r5;
              r1[15] = r5;
              handler = -1;
              r41 = {value: void 0, done: false};
              return r41;
            case 3494:
              handler = 3942;
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r41 = {value: null, done: true};
              r41.value = r0;
              return r41;
            case 3513:
              handler = 3942;
              r2 = r7;
              r1[15] = r7;
              throw r0;
            case 3522:
              handler = 3942;
              r56 = r1[7];
              r44 = r1[13];
              r6 = r44;
              r1[12] = r37;
              r55 = r30;
              r42 = H.method(r56, r55);
              if (r42 === r34) { block = 3902; continue; }
              r41 = r1[7];
              r41 = Reflect.apply(r42, r41, [r44]);
              r56 = r41;
              r55 = r31;
              r42 = H.verify(r56, r55);
              r42 = r41.done;
              if (r42) { block = 3591; continue; }
              r1[14] = r36;
              r2 = r5;
              r1[15] = r5;
              handler = -1;
              return r41;
            case 3591:
              handler = 3942;
              r1[5] = r41;
            case 3595:
              handler = 3942;
              r41 = r1[11];
              r42 = r1[5];
              r42 = r42.value;
              r41[36] = r42;
              r41 = r41[36];
              if (r41 === r37) { block = 3660; continue; }
              r41 = r1[11];
              r42 = r41[36];
              if (!r42) { block = 3660; continue; }
              r41 = r41[36];
              r42 = r41.v;
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r41 = {value: null, done: true};
              r41.value = r42;
              return r41;
            case 3660:
              handler = 3942;
              r41 = r1[11];
              r42 = r41[37];
              r42 = r42 + r5;
              r41[37] = r42;
              r42 = r41[37];
              r41 = r41[18];
              r41 = r41.length;
              if (r42 < r41) { block = 3791; continue; }
            case 3693:
              handler = 3942;
              r41 = r1[11];
              r42 = r41[34];
              r42 = Reflect.apply(r42, r37, []);
              r42 = r41[30];
              r42 = Reflect.apply(r42, r37, []);
              r42 = r41[27];
              r41 = H.globalValue("Error");
              r41 = r42 instanceof r41;
              if (r41) { block = 3781; continue; }
              r41 = r1[10];
              r41 = r41.p;
              r42 = r41[0];
              r41 = r41[1];
              r41 = r41[34];
              r41 = Reflect.apply(r42, r34, [r41]);
              r41 = r41.LocalizedError;
              r42 = void 0;
              r57 = r42;
              r56 = r33;
              r41 = Reflect.construct(r41, [r56]);
              r41 = H.isObject(r41) ? r41 : r42;
              block = 3789; continue;
            case 3781:
              handler = 3942;
              r42 = r1[11];
              r41 = r42[27];
            case 3789:
              handler = 3942;
              throw r41;
            case 3791:
              handler = 3942;
              r41 = r1[11];
              r42 = r41[35];
              r41 = r41[37];
              r42 = Reflect.apply(r42, r34, [r41]);
              r41 = r12.iterator;
              r41 = r42[r41];
              r41 = Reflect.apply(r41, r42, []);
              r1[7] = r41;
              r56 = r41;
              r55 = r11;
              r42 = H.verify(r56, r55);
              r41 = r41.next;
              r1[6] = r41;
              r1[4] = r34;
              r43 = void 0;
            case 3851:
              handler = 3942;
              r42 = r1[6];
              r41 = r1[7];
              r41 = Reflect.apply(r42, r41, [r43]);
              r56 = r41;
              r55 = r35;
              r42 = H.verify(r56, r55);
              r1[5] = r41;
              r42 = r41.done;
              if (r42) { block = 3595; continue; }
              r1[14] = r36;
              r2 = r5;
              r1[15] = r5;
              handler = -1;
              return r41;
            case 3902:
              handler = 3942;
              r56 = r1[7];
              r55 = r8;
              r42 = H.method(r56, r55);
              if (r42 === r34) { block = 3932; continue; }
              r41 = r1[7];
              r56 = Reflect.apply(r42, r41, []);
              r55 = r9;
              r41 = H.verify(r56, r55);
            case 3932:
              handler = 3942;
              r56 = "yield* delegate must have a .throw() method";
              r41 = H.invalid(r56);
            case 3942:
              handler = -1;
              r41 = caught;
              r6 = r41;
              r1[13] = r41;
              r41 = r1[12];
              if (r37 === r41) { block = 4007; continue; }
              if (r5 === r41) { block = 3998; continue; }
              if (r4 === r41) { block = 3989; continue; }
              if (r7 === r41) { block = 3980; continue; }
              r1[14] = r38;
              block = 173; continue;
            case 3980:
              handler = -1;
              r1[14] = r39;
              block = 173; continue;
            case 3989:
              handler = -1;
              r1[14] = r40;
              block = 173; continue;
            case 3998:
              handler = -1;
              r1[14] = r7;
              block = 173; continue;
            case 4007:
              handler = -1;
              r2 = r7;
              r1[15] = r7;
              throw r6;
            case 4016:
              handler = -1;
              if (r3 === r5) { block = 4048; continue; }
              if (r3 === r4) { block = 4036; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 4036:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 4048:
              handler = -1;
              throw r0;
            case 4050:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[15] = r0;
              r56 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r56);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32198 · ?anon_0_
  function make32198(env) {
    return H.capture(function fn32198(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49;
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
              if (r0 === r4) { block = 2768; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r27 = r2;
              r7 = 3;
              r26 = 4;
              r25 = 6;
              r5 = 1;
              r24 = 0;
              r23 = void 0;
              r22 = false;
              r21 = env.p;
              r20 = 5;
              r19 = null;
              r18 = "net:body";
              r17 = 7;
              r16 = "";
              r15 = "x-dsh-proto";
              r14 = globalThis;
              r13 = 8;
              r12 = "revoked";
              r11 = "expired";
              r10 = "device-revoked";
              r9 = "device-expired";
              r8 = "net:decode";
              if (r27 === r7) { block = 2734; continue; }
            case 112:
              handler = 2660;
              r2 = r4;
              r1[8] = r4;
              r27 = r1[7];
              if (r24 === r27) { block = 2502; continue; }
              if (r5 === r27) { block = 2134; continue; }
              if (r4 === r27) { block = 2071; continue; }
              if (r7 === r27) { block = 1969; continue; }
              if (r26 === r27) { block = 593; continue; }
              if (r20 === r27) { block = 489; continue; }
              if (r25 === r27) { block = 426; continue; }
              if (r17 === r27) { block = 266; continue; }
              if (r3 === r5) { block = 257; continue; }
              if (r3 === r4) { block = 234; continue; }
              if (!r0) { block = 1353; continue; }
              r27 = r1[4];
              r29 = r27[0];
              r28 = r29.onSessionChanged;
              if (r28 == r19) { block = 1353; continue; }
              r27 = r1[4];
              r27 = r27[0];
              r27 = r27.s;
              r27 = Reflect.apply(r28, r29, [r27]);
              block = 1353; continue;
            case 234:
              handler = 2660;
              r1[6] = r24;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r27 = {value: null, done: true};
              r27.value = r0;
              return r27;
            case 257:
              handler = 2660;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 266:
              handler = 2660;
              if (r3 === r5) { block = 417; continue; }
              if (r3 === r4) { block = 340; continue; }
              r27 = r1[3];
              r27[3] = r0;
              r1[6] = r4;
              r28 = r1[4];
              r28 = r28.p;
              r29 = r28[0];
              r28 = r28[1];
              r28 = r28[32];
              r28 = Reflect.apply(r29, r23, [r28]);
              r29 = r28.endActionPhase;
              r28 = r27[8];
              r27 = r27[5];
              r27 = Reflect.apply(r29, r23, [r8, r28, r27]);
              block = 755; continue;
            case 340:
              handler = 2660;
              r1[6] = r4;
              r27 = r1[3];
              r28 = r1[4];
              r28 = r28.p;
              r29 = r28[0];
              r28 = r28[1];
              r28 = r28[32];
              r28 = Reflect.apply(r29, r23, [r28]);
              r29 = r28.endActionPhase;
              r28 = r27[8];
              r27 = r27[5];
              r27 = Reflect.apply(r29, r23, [r8, r28, r27]);
              r1[6] = r24;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r27 = {value: null, done: true};
              r27.value = r0;
              return r27;
            case 417:
              handler = 2660;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 426:
              handler = 2660;
              r28 = r1[3];
              r29 = r1[4];
              r27 = r1[5];
              r6 = r27;
              r1[6] = r4;
              r29 = r29.p;
              r30 = r29[0];
              r29 = r29[1];
              r29 = r29[32];
              r29 = Reflect.apply(r30, r23, [r29]);
              r30 = r29.endActionPhase;
              r29 = r28[8];
              r28 = r28[5];
              r28 = Reflect.apply(r30, r23, [r8, r29, r28]);
              throw r27;
            case 489:
              handler = 2660;
              if (r3 === r5) { block = 584; continue; }
              if (r3 === r4) { block = 511; continue; }
              r27 = r1[3];
              r27[3] = r0;
              r1[6] = r5;
              block = 597; continue;
            case 511:
              handler = 2660;
              r1[6] = r24;
              r27 = r1[3];
              r28 = r1[4];
              r28 = r28.p;
              r29 = r28[0];
              r28 = r28[1];
              r28 = r28[32];
              r28 = Reflect.apply(r29, r23, [r28]);
              r29 = r28.endActionPhase;
              r28 = r27[6];
              r27 = r27[5];
              r27 = Reflect.apply(r29, r23, [r18, r28, r27]);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r27 = {value: null, done: true};
              r27.value = r0;
              return r27;
            case 584:
              handler = 2660;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 593:
              handler = 2660;
              r1[6] = r5;
            case 597:
              handler = 2660;
              r1[6] = r24;
              r27 = r1[3];
              r28 = r1[4];
              r28 = r28.p;
              r29 = r28[0];
              r28 = r28[1];
              r28 = r28[32];
              r28 = Reflect.apply(r29, r23, [r28]);
              r29 = r28.endActionPhase;
              r28 = r27[6];
              r27 = r27[5];
              r27 = Reflect.apply(r29, r23, [r18, r28, r27]);
              r27 = r1[3];
              r28 = r1[4];
              r28 = r28.p;
              r29 = r28[0];
              r28 = r28[1];
              r28 = r28[31];
              r28 = Reflect.apply(r29, r23, [r28]);
              r28 = r28.throwIfAborted;
              r27 = r27[2];
              r27 = Reflect.apply(r28, r23, [r27]);
              r27 = r1[3];
              r28 = r1[4];
              r1[6] = r4;
              r29 = r28[0];
              r28 = r29.envelopeContext;
              r28 = Reflect.apply(r28, r29, []);
              r27[7] = r28;
              r27 = r27[7];
              if (!r27) { block = 755; continue; }
              r28 = r1[3];
              r27 = r28[3];
              if (r27 === r19) { block = 755; continue; }
              r27 = r28[3];
              if (!(r27 === r23)) { block = 1730; continue; }
            case 755:
              handler = 2660;
              r27 = r1[3];
              r29 = r1[4];
              r29 = r29.p;
              r30 = r29[0];
              r29 = r29[1];
              r29 = r29[31];
              r29 = Reflect.apply(r30, r23, [r29]);
              r30 = r29.throwIfAborted;
              r29 = r27[2];
              r29 = Reflect.apply(r30, r23, [r29]);
              r27 = r27[0];
              r31 = r27.ok;
              r27 = r1[3];
              r29 = r1[4];
              r29 = r29.p;
              r30 = r29[0];
              r29 = r29[1];
              if (r31) { block = 1457; continue; }
              r31 = r29[27];
              r31 = Reflect.apply(r30, r23, [r31]);
              r33 = r31.trustedControlBody;
              r32 = r27[0];
              r31 = r27[3];
              r31 = Reflect.apply(r33, r23, [r32, r31]);
              r27[9] = r31;
              r32 = r27[9];
              r31 = r16;
              if (!r32) { block = 933; continue; }
              r32 = r1[3];
              r32 = r32[9];
              r33 = r32.error;
              r34 = r33 == r19;
              r32 = void 0;
              if (r34) { block = 904; continue; }
              r32 = r33.code;
            case 904:
              handler = 2660;
              r31 = r16;
              if (!(typeof r32 === "string")) { block = 933; continue; }
              r32 = r1[3];
              r32 = r32[9];
              r32 = r32.error;
              r31 = r32.code;
            case 933:
              handler = 2660;
              r32 = r1[3];
              r32[10] = r31;
              r33 = r32[10];
              r31 = r32;
              if (r33) { block = 1093; continue; }
              r33 = r32[1];
              r31 = r32;
              if (r33) { block = 1093; continue; }
              r33 = r1[4];
              r33 = r33.p;
              r34 = r33[0];
              r33 = r33[1];
              r33 = r33[27];
              r33 = Reflect.apply(r34, r23, [r33]);
              r35 = r33.trustedDirectBody;
              r34 = r32[0];
              r33 = r32[3];
              r33 = Reflect.apply(r35, r23, [r34, r33]);
              r32[11] = r33;
              r32 = r32[11];
              r33 = r16;
              if (!r32) { block = 1082; continue; }
              r32 = r1[3];
              r32 = r32[11];
              r34 = r32.error;
              r35 = r34 == r19;
              r32 = void 0;
              if (r35) { block = 1053; continue; }
              r32 = r34.code;
            case 1053:
              handler = 2660;
              r33 = r16;
              if (!(typeof r32 === "string")) { block = 1082; continue; }
              r32 = r1[3];
              r32 = r32[11];
              r32 = r32.error;
              r33 = r32.code;
            case 1082:
              handler = 2660;
              r32 = r1[3];
              r32[10] = r33;
              r31 = r32;
            case 1093:
              handler = 2660;
              r32 = r31[1];
              if (r32) { block = 1252; continue; }
              r32 = r31[10];
              if (r32 === r10) { block = 1122; continue; }
              r31 = r31[10];
              if (!(r31 === r9)) { block = 1252; continue; }
            case 1122:
              handler = 2660;
              r31 = r1[4];
              r31 = r31[0];
              r31 = r31.s;
              r31 = r31.credentialRevokedAt;
              if (r31) { block = 1252; continue; }
              r31 = r1[3];
              r32 = r1[4];
              r33 = r32[0];
              r34 = r33.s;
              r35 = H.globalValue("Date");
              r33 = r35.now;
              r33 = Reflect.apply(r33, r35, []);
              r34.credentialRevokedAt = r33;
              r32 = r32[0];
              r33 = r32.s;
              r31 = r31[10];
              r32 = r11;
              if (!(r31 === r10)) { block = 1205; continue; }
              r32 = r12;
            case 1205:
              handler = 2660;
              r31 = r1[4];
              r33.credentialRevokedReason = r32;
              r33 = r31[0];
              r32 = r33.onSessionChanged;
              if (r32 == r19) { block = 1353; continue; }
              r31 = r1[4];
              r31 = r31[0];
              r31 = r31.s;
              r31 = Reflect.apply(r32, r33, [r31]);
              block = 1353; continue;
            case 1252:
              handler = 2660;
              r31 = r1[3];
              r32 = r31[1];
              if (r32) { block = 1353; continue; }
              r32 = r1[4];
              r33 = r32.p;
              r34 = r33[0];
              r33 = r33[1];
              r33 = r33[39];
              r33 = Reflect.apply(r34, r23, [r33]);
              r35 = r33.recoverRejectedCredential;
              r32 = r32[0];
              r41 = r32.s;
              r40 = r31[10];
              r32 = r31[0];
              r39 = r32.status;
              r38 = r31[2];
              r42 = void 0;
              r32 = Reflect.apply(r35, r42, [r41, r40, r39, r38]);
              r1[7] = r13;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r31 = {value: null, done: false};
              r31.value = r32;
              return r31;
            case 1353:
              handler = 2660;
              r31 = r1[3];
              r32 = r1[4];
              r32 = r32.p;
              r33 = r32[0];
              r32 = r32[1];
              r32 = r32[28];
              r32 = Reflect.apply(r33, r23, [r32]);
              r33 = r32.unwrapResult;
              r34 = r31[3];
              if (r34) { block = 1397; continue; }
              r34 = {};
            case 1397:
              handler = 2660;
              r32 = {};
              r31 = r1[3];
              r41 = r32;
              r40 = r34;
              r34 = H.spread(r41, r40);
              H.own(r32, "ok", r22);
              r31 = r31[0];
              r31 = r31.status;
              r32 = Reflect.apply(r33, r23, [r32, r31]);
              r1[6] = r24;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r31 = {value: null, done: true};
              r31.value = r32;
              return r31;
            case 1457:
              handler = 2660;
              r29 = r29[28];
              r29 = Reflect.apply(r30, r23, [r29]);
              r31 = r29.unwrapResult;
              r30 = r27[3];
              if (r30) { block = 1489; continue; }
              r30 = {ok: false};
            case 1489:
              handler = 2660;
              r27 = r1[3];
              r29 = r27[0];
              r29 = r29.status;
              r29 = Reflect.apply(r31, r23, [r30, r29]);
              r27[12] = r29;
              r27 = r27[1];
              if (r27) { block = 1699; continue; }
              r27 = r1[3];
              r29 = r1[4];
              r29 = r29.p;
              r30 = r29[0];
              r29 = r29[1];
              r29 = r29[27];
              r29 = Reflect.apply(r30, r23, [r29]);
              r30 = r29.trustedControlBody;
              r29 = r27[0];
              r27 = r27[3];
              r27 = Reflect.apply(r30, r23, [r29, r27]);
              if (!r27) { block = 1699; continue; }
              r27 = r1[3];
              r29 = r1[4];
              r31 = H.globalValue("Boolean");
              r30 = r29[0];
              r30 = r30.s;
              r30 = r30.credentialRejectStreak;
              r30 = Reflect.apply(r31, r23, [r30]);
              r27[13] = r30;
              r30 = r29.p;
              r31 = r30[0];
              r30 = r30[1];
              r30 = r30[39];
              r30 = Reflect.apply(r31, r23, [r30]);
              r30 = r30.noteCredentialSuccess;
              r29 = r29[0];
              r29 = r29.s;
              r29 = Reflect.apply(r30, r23, [r29]);
              r27 = r27[13];
              if (!r27) { block = 1699; continue; }
              r27 = r1[4];
              r30 = r27[0];
              r29 = r30.onSessionChanged;
              if (r29 == r19) { block = 1699; continue; }
              r27 = r1[4];
              r27 = r27[0];
              r27 = r27.s;
              r27 = Reflect.apply(r29, r30, [r27]);
            case 1699:
              handler = 2660;
              r27 = r1[3];
              r29 = r27[12];
              r1[6] = r24;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r27 = {value: null, done: true};
              r27.value = r29;
              return r27;
            case 1730:
              handler = 2660;
              r27 = r1[4];
              r27 = r27.p;
              r29 = r27[0];
              r27 = r27[1];
              r27 = r27[32];
              r27 = Reflect.apply(r29, r23, [r27]);
              r27 = r27.beginActionWork;
              r27 = Reflect.apply(r27, r23, []);
              r28[8] = r27;
              r27 = r1[3];
              r28 = r1[4];
              r1[6] = r26;
              r28 = r28.p;
              r29 = r28[0];
              r28 = r28[1];
              r28 = r28[27];
              r28 = Reflect.apply(r29, r23, [r28]);
              r33 = r28.openEnvelopeBody;
              r32 = r27[7];
              r31 = r27[3];
              r28 = r27[0];
              r30 = r28.status;
              r34 = H.globalValue("String");
              r27 = r27[0];
              r28 = r27.headers;
              r27 = r28 == r19;
              r29 = void 0;
              if (r27) { block = 1868; continue; }
              r27 = r28.get;
              r35 = r27 == r19;
              r29 = void 0;
              if (r35) { block = 1868; continue; }
              r29 = Reflect.apply(r27, r28, [r15]);
            case 1868:
              handler = 2660;
              if (r29) { block = 1874; continue; }
              r29 = r16;
            case 1874:
              handler = 2660;
              r27 = r1[3];
              r28 = r1[4];
              r38 = Reflect.apply(r34, r23, [r29]);
              r28 = r28.p;
              r34 = r28[0];
              r28 = r28[1];
              r28 = r28[27];
              r28 = Reflect.apply(r34, r23, [r28]);
              r34 = r28.taggedRequest;
              r28 = r27[0];
              r37 = Reflect.apply(r34, r23, [r28]);
              r36 = r27[0];
              r42 = void 0;
              r41 = r32;
              r40 = r31;
              r39 = r30;
              r28 = Reflect.apply(r33, r42, [r41, r40, r39, r38, r37, r36]);
              r1[7] = r17;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r27 = {value: null, done: false};
              r27.value = r28;
              return r27;
            case 1969:
              handler = 2660;
              r27 = r1[3];
              r28 = r1[4];
              r29 = r1[5];
              r6 = r29;
              r1[6] = r24;
              r27[14] = r29;
              r28 = r28.p;
              r30 = r28[0];
              r29 = r28[1];
              r29 = r29[31];
              r29 = Reflect.apply(r30, r23, [r29]);
              r30 = r29.throwIfAborted;
              r29 = r27[2];
              r29 = Reflect.apply(r30, r23, [r29]);
              r29 = r28[0];
              r28 = r28[1];
              r28 = r28[29];
              r28 = Reflect.apply(r29, r23, [r28]);
              r30 = r28.recordResponseFailure;
              r29 = r27[0];
              r28 = r27[14];
              r28 = Reflect.apply(r30, r23, [r29, r28]);
              r27 = r27[14];
              throw r27;
            case 2071:
              handler = 2660;
              r28 = r1[3];
              r29 = r1[4];
              r27 = r1[5];
              r6 = r27;
              r1[6] = r24;
              r29 = r29.p;
              r30 = r29[0];
              r29 = r29[1];
              r29 = r29[32];
              r29 = Reflect.apply(r30, r23, [r29]);
              r30 = r29.endActionPhase;
              r29 = r28[6];
              r28 = r28[5];
              r28 = Reflect.apply(r30, r23, [r18, r29, r28]);
              throw r27;
            case 2134:
              handler = 2660;
              if (r3 === r5) { block = 2493; continue; }
              if (r3 === r4) { block = 2474; continue; }
              r27 = r1[3];
              r28 = r1[4];
              r28 = r28.p;
              r30 = r28[0];
              r29 = r28[1];
              r29 = r29[31];
              r29 = Reflect.apply(r30, r23, [r29]);
              r30 = r29.throwIfAborted;
              r29 = r27[2];
              r29 = Reflect.apply(r30, r23, [r29]);
              r29 = r28[12];
              r28 = r29.has;
              r27 = r27[0];
              r27 = Reflect.apply(r28, r29, [r27]);
              if (r27) { block = 2449; continue; }
              r27 = r1[3];
              r28 = r1[4];
              r27[3] = r19;
              r28 = r28.p;
              r30 = r28[13];
              r29 = r30.get;
              r28 = r27[0];
              r28 = Reflect.apply(r29, r30, [r28]);
              r27[4] = r28;
              r27 = r27[4];
              r29 = r27 == r19;
              r28 = void 0;
              if (r29) { block = 2273; continue; }
              r28 = r27.run;
            case 2273:
              handler = 2660;
              r27 = r1[4];
              r27 = r27.p;
              r29 = r27[0];
              r27 = r27[1];
              r27 = r27[32];
              r27 = Reflect.apply(r29, r23, [r27]);
              r27 = r27.actionTraceGeneration;
              r27 = Reflect.apply(r27, r23, []);
              r29 = 0;
              if (!(r28 === r27)) { block = 2327; continue; }
              r27 = r1[3];
              r27 = r27[4];
              r29 = r27.id;
            case 2327:
              handler = 2660;
              r28 = r1[3];
              r27 = r1[4];
              r28[5] = r29;
              r27 = r27.p;
              r29 = r27[0];
              r27 = r27[1];
              r27 = r27[32];
              r27 = Reflect.apply(r29, r23, [r27]);
              r27 = r27.beginActionWork;
              r27 = Reflect.apply(r27, r23, []);
              r28[6] = r27;
              r27 = r1[3];
              r28 = r1[4];
              r1[6] = r7;
              r28 = r28.p;
              r29 = r28[0];
              r28 = r28[1];
              r28 = r28[28];
              r28 = Reflect.apply(r29, r23, [r28]);
              r28 = r28.responseJson;
              r27 = r27[0];
              r28 = Reflect.apply(r28, r23, [r27]);
              r1[7] = r20;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r27 = {value: null, done: false};
              r27.value = r28;
              return r27;
            case 2449:
              handler = 2660;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r28 = {ok: true, accepted: true, replayed: true};
              r27 = {value: null, done: true};
              r27.value = r28;
              return r27;
            case 2474:
              handler = 2660;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r27 = {value: null, done: true};
              r27.value = r0;
              return r27;
            case 2493:
              handler = 2660;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 2502:
              handler = 2660;
              if (r3 === r5) { block = 2651; continue; }
              if (r3 === r4) { block = 2632; continue; }
              r1[4] = r21;
              r27 = H.scope(null);
              r1[3] = r27;
              r27[1] = r23;
              r27[2] = r23;
              r28 = r1[0];
              r27[0] = r28;
              r28 = r1[1];
              if (!(r28 === r23)) { block = 2553; continue; }
              r28 = false;
            case 2553:
              handler = 2660;
              r27[1] = r28;
              r28 = r1[2];
              r27[2] = r28;
              r27[3] = r23;
              r27[4] = r23;
              r27[5] = r23;
              r27[6] = r23;
              r27[7] = r23;
              r27[8] = r23;
              r27[9] = r23;
              r27[10] = r23;
              r27[11] = r23;
              r27[12] = r23;
              r27[13] = r23;
              r1[7] = r5;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r27 = {value: void 0, done: false};
              return r27;
            case 2632:
              handler = 2660;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r27 = {value: null, done: true};
              r27.value = r0;
              return r27;
            case 2651:
              handler = 2660;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 2660:
              handler = -1;
              r27 = caught;
              r6 = r27;
              r1[5] = r27;
              r27 = r1[6];
              if (r24 === r27) { block = 2725; continue; }
              if (r5 === r27) { block = 2716; continue; }
              if (r4 === r27) { block = 2707; continue; }
              if (r7 === r27) { block = 2698; continue; }
              r1[7] = r25;
              block = 112; continue;
            case 2698:
              handler = -1;
              r1[7] = r26;
              block = 112; continue;
            case 2707:
              handler = -1;
              r1[7] = r7;
              block = 112; continue;
            case 2716:
              handler = -1;
              r1[7] = r4;
              block = 112; continue;
            case 2725:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 2734:
              handler = -1;
              if (r3 === r5) { block = 2766; continue; }
              if (r3 === r4) { block = 2754; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 2754:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 2766:
              handler = -1;
              throw r0;
            case 2768:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
              r41 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r41);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36774
  function make36774(env) {
    return H.capture(function fn36774() {
      "use strict";
      return false;
    }, env);
  }

  // F36775
  function make36775(env) {
    return H.capture(function fn36775(arg1) {
      "use strict";
      const scope = H.scope(null);
      scope[0] = arg1;
      const global_setTimeout = H.globalValue("setTimeout");
      const value = env[8];
      const value2 = make38338(scope);
      return global_setTimeout(value2, value);
    }, env);
  }

  // F36776
  function make36776(env) {
    return H.capture(function fn36776() {
      "use strict";
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      scope[2] = 0;
      return H.generator(make38339(scope));
    }, env);
  }

  // F36777
  function make36777(env) {
    return H.capture(function fn36777() {
      "use strict";
      return null;
    }, env);
  }

  // F36778
  function make36778(env) {
    return H.capture(function fn36778() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r4 = r1[1];
      r3 = r4.onSessionChanged;
      r0 = null;
      r0 = r3 == r0;
      r1 = void 0;
      if (!(r0)) {
        r2 = r4.s;
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F36779 · checkActive
  function make36779(env) {
    return H.capture(function checkActive() {
      "use strict";
      const value = env.p.p;
      const value2 = value[0];
      const value3 = value[1];
      const value4 = value3[31];
      const value5 = value2(value4);
      const get_throwIfAborted = value5.throwIfAborted;
      const value6 = env[1];
      const get_signal = value6.signal;
      return get_throwIfAborted(get_signal);
    }, env);
  }

  // F36780
  function make36780(env) {
    return H.capture(function fn36780() {
      "use strict";
      return void 0;
    }, env);
  }

  // F36781 · currentRouteFacts
  function make36781(env) {
    return H.capture(function currentRouteFacts() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r4 = r3[1];
      r5 = r4.signal;
      r0 = null;
      r0 = r5 == r0;
      r1 = void 0;
      r4 = void 0;
      if (!(r0)) {
        r4 = r5.aborted;
      }
      r0 = !r4;
      if (!(r4)) {
        r4 = env.p.p;
        r5 = r4[0];
        r4 = r4[1];
        r4 = r4[9];
        r4 = Reflect.apply(r5, r1, [r4]);
        r5 = r4.sessionDeviceId;
        r4 = env.p;
        r4 = r4[0];
        r4 = r4.s;
        r5 = Reflect.apply(r5, r1, [r4]);
        r4 = r3[14];
        r0 = r5 === r4;
      }
      if (r0) {
        r4 = env.p.p;
        r5 = r4[0];
        r4 = r4[1];
        r4 = r4[10];
        r4 = Reflect.apply(r5, r1, [r4]);
        r5 = r4.routeFactsGeneration;
        r4 = r3[14];
        r4 = Reflect.apply(r5, r1, [r4]);
        r3 = r3[15];
        r0 = r4 === r3;
      }
      return r0;
    }, env);
  }

  // F36782
  function make36782(env) {
    return H.capture(function fn36782(arg1, arg2) {
      "use strict";
      const value = env[0];
      const get_isSuspectChannel = value.isSuspectChannel;
      return Reflect.apply(get_isSuspectChannel, value, [arg1, arg2]);
    }, env);
  }

  // F36783 · suffixFor
  function make36783(env) {
    return H.capture(function suffixFor(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r0 = env;
      r1 = r0[21];
      if (!(r1)) {
        r4 = arg1;
        r3 = r4.replace;
        r2 = "";
        r0 = new RegExp("^https?:\\/\\/[^/]+", "");
        r0 = Reflect.apply(r3, r4, [r0, r2]);
      } else {
        r0 = r1.suffix;
      }
      return r0;
    }, env);
  }

  // F36784 · _loop
  function make36784(env) {
    return H.capture(function _loop() {
      "use strict";
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make38340(scope));
    }, env);
  }

  // F36785 · noteRevocation
  function make36785(env) {
    return H.capture(function noteRevocation(arg1) {
      "use strict";
      var r0, r1, r2, r3;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            r0 = null;
            r1 = r2 == r0;
            r0 = void 0;
            r3 = void 0;
            if (r1) { block = 21; continue; }
            r3 = r2.code;
          case 21:
            r2 = "device-revoked";
            if (r3 === r2) { block = 41; continue; }
            r2 = "device-expired";
            if (!(r3 === r2)) { block = 48; continue; }
          case 41:
            r2 = env;
            r2[28] = r3;
          case 48:
            return r0;
        }
      }
    }, env);
  }

  // F36786 · recordRevocation
  function make36786(env) {
    return H.capture(function recordRevocation() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r4 = r3[1];
      r5 = r4.signal;
      r0 = null;
      r2 = r5 == r0;
      r1 = void 0;
      r4 = void 0;
      if (!(r2)) {
        r4 = r5.aborted;
      }
      if (!(r4)) {
        r4 = r3[28];
        if (r4) {
          r4 = env.p;
          r5 = r4[0];
          r4 = r5.s;
          r4 = r4.credentialRevokedAt;
          if (!(r4)) {
            r6 = r5.s;
            r4 = globalThis;
            r7 = H.globalValue("Date");
            r4 = r7.now;
            r4 = Reflect.apply(r4, r7, []);
            r6.credentialRevokedAt = r4;
            r4 = r5.s;
            r7 = r3[28];
            r3 = "expired";
            r6 = "device-revoked";
            if (!(!(r7 === r6))) {
              r3 = "revoked";
            }
            r4.credentialRevokedReason = r3;
            r4 = r5.onSessionChanged;
            if (!(r4 == r0)) {
              r3 = r5.s;
              r3 = Reflect.apply(r4, r5, [r3]);
            }
            return r1;
          }
        }
      }
      return r1;
    }, env);
  }

  // F36787 · settleRouteSwitch
  function make36787(env) {
    return H.capture(function settleRouteSwitch() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r0 = r1[33];
      if (!(r0)) {
        r0 = void 0;
        return r0;
      }
      r0 = false;
      r1[33] = r0;
      r2 = env.p.p;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[38];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r2 = r2.clearRouteSwitch;
      r1 = r1[32];
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F36788 · _loop2
  function make36788(env) {
    return H.capture(function _loop2(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make38341(scope));
    }, env);
  }

  // F38338
  function make38338(env) {
    return H.capture(function fn38338() {
      "use strict";
      const value = env[0];
      return value(false);
    }, env);
  }

  // F38339 · ?anon_0_
  function make38339(env) {
    return H.capture(function fn38339() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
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
              if (r0 === r4) { block = 847; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r15 = 0;
              r14 = env.p;
              r13 = void 0;
              r12 = r14.p.p;
              r11 = r14.p;
              r10 = null;
              r9 = "foreign";
              r8 = "ok";
              if (r6 === r7) { block = 813; continue; }
            case 67:
              handler = 785;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[3];
              if (r15 === r6) { block = 643; continue; }
              if (r5 === r6) { block = 620; continue; }
              if (r3 === r5) { block = 611; continue; }
              if (r3 === r4) { block = 588; continue; }
              r6 = r1[0];
              r6[0] = r0;
              r6 = r6[0];
              r6 = r6.identity;
              if (!(r6 === r8)) { block = 411; continue; }
              r16 = r1[0];
              r6 = r1[1];
              r16 = r16[0];
              r16 = r16.instanceId;
              r6 = r6.p;
              r6 = r6[0];
              r6 = r6.s;
              r6 = r6.instanceId;
              if (!(r16 === r6)) { block = 411; continue; }
              r6 = r1[0];
              r16 = r1[1];
              r17 = r16.p.p;
              r19 = r17[0];
              r18 = r17[1];
              r18 = r18[19];
              r18 = Reflect.apply(r19, r13, [r18]);
              r20 = r18.applyReportedRelayAddress;
              r16 = r16.p;
              r18 = r16[0];
              r19 = r18.s;
              r18 = r6[0];
              r18 = Reflect.apply(r20, r13, [r19, r18]);
              r6[1] = r18;
              r19 = r17[0];
              r18 = r17[1];
              r18 = r18[18];
              r18 = Reflect.apply(r19, r13, [r18]);
              r20 = r18.absorbIpv6Bookkeeping;
              r18 = r16[0];
              r19 = r18.s;
              r18 = r6[0];
              r18 = r18.ipv6Candidates;
              r18 = Reflect.apply(r20, r13, [r19, r18]);
              r6[2] = r18;
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[18];
              r17 = Reflect.apply(r18, r13, [r17]);
              r18 = r17.applyCloudflareAddress;
              r16 = r16[0];
              r17 = r16.s;
              r16 = r6[0];
              r16 = Reflect.apply(r18, r13, [r17, r16]);
              r6[3] = r16;
              r6 = r6[1];
              if (r6) { block = 358; continue; }
              r6 = r1[0];
              r16 = r6[2];
              if (r16) { block = 358; continue; }
              r6 = r6[3];
              if (!r6) { block = 402; continue; }
            case 358:
              handler = 785;
              r6 = r1[1];
              r6 = r6.p;
              r17 = r6[0];
              r16 = r17.onSessionChanged;
              if (r16 == r10) { block = 402; continue; }
              r6 = r1[1];
              r6 = r6.p;
              r6 = r6[0];
              r6 = r6.s;
              r6 = Reflect.apply(r16, r17, [r6]);
            case 402:
              handler = 785;
              r1[2] = r15;
              block = 624; continue;
            case 411:
              handler = 785;
              r6 = r1[0];
              r6 = r6[0];
              r6 = r6.identity;
              if (!(r6 === r9)) { block = 565; continue; }
              r6 = r1[1];
              r16 = r6.p.p;
              r18 = r16[0];
              r17 = r16[1];
              r17 = r17[8];
              r17 = Reflect.apply(r18, r13, [r17]);
              r18 = r17.noteRouteForeign;
              r17 = r6[0];
              r19 = r16[0];
              r16 = r16[1];
              r16 = r16[9];
              r16 = Reflect.apply(r19, r13, [r16]);
              r19 = r16.sessionDeviceId;
              r6 = r6.p;
              r16 = r6[0];
              r16 = r16.s;
              r16 = Reflect.apply(r19, r13, [r16]);
              r16 = Reflect.apply(r18, r13, [r17, r16]);
              r16 = r6[0];
              r16 = r16.s;
              r16.lanBaseUrl = r13;
              r17 = r6[0];
              r16 = r17.onSessionChanged;
              if (r16 == r10) { block = 565; continue; }
              r6 = r1[1];
              r6 = r6.p;
              r6 = r6[0];
              r6 = r6.s;
              r6 = Reflect.apply(r16, r17, [r6]);
            case 565:
              handler = 785;
              r1[2] = r15;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 588:
              handler = 785;
              r1[2] = r15;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 611:
              handler = 785;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 620:
              handler = 785;
              r1[2] = r15;
            case 624:
              handler = 785;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 643:
              handler = 785;
              if (r3 === r5) { block = 776; continue; }
              if (r3 === r4) { block = 757; continue; }
              r1[1] = r14;
              r6 = H.scope(null);
              r1[0] = r6;
              r6[0] = r13;
              r6[1] = r13;
              r6[2] = r13;
              r6[3] = r13;
              r1[2] = r5;
              r16 = r12[0];
              r6 = r12[1];
              r6 = r6[18];
              r6 = Reflect.apply(r16, r13, [r6]);
              r17 = r6.fetchConnectionInfo;
              r6 = r11[0];
              r16 = r6.s;
              r6 = r14[0];
              r16 = Reflect.apply(r17, r13, [r16, r6]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r16;
              return r6;
            case 757:
              handler = 785;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 776:
              handler = 785;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 785:
              handler = -1;
              r6 = caught;
              r16 = r1[2];
              if (r15 === r16) { block = 804; continue; }
              r1[3] = r5;
              block = 67; continue;
            case 804:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 813:
              handler = -1;
              if (r3 === r5) { block = 845; continue; }
              if (r3 === r4) { block = 833; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 833:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 845:
              handler = -1;
              throw r0;
            case 847:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r22 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r22);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38340 · _loop
  function make38340(env) {
    return H.capture(function _loop() {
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
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1938; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 1901; continue; }
              handler = 1890;
              r2 = r4;
              r1[3] = r4;
              r9 = r1[2];
              r8 = 0;
              if (r8 === r9) { block = 1681; continue; }
              r5 = 1;
              if (r5 === r9) { block = 1301; continue; }
              if (r4 === r9) { block = 1238; continue; }
              if (r6 === r9) { block = 1126; continue; }
              r7 = 4;
              if (r7 === r9) { block = 278; continue; }
              r7 = 5;
              if (r7 === r9) { block = 201; continue; }
              r7 = 6;
              if (r7 === r9) { block = 162; continue; }
              if (r3 === r5) { block = 153; continue; }
              if (r3 === r4) { block = 134; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: 0, done: true};
              return r7;
            case 134:
              handler = 1890;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 153:
              handler = 1890;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 162:
              handler = 1890;
              if (r3 === r5) { block = 192; continue; }
              if (!(r3 === r4)) { block = 743; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 192:
              handler = 1890;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 201:
              handler = 1890;
              if (r3 === r5) { block = 269; continue; }
              if (r3 === r4) { block = 250; continue; }
              if (!r0) { block = 1470; continue; }
              r7 = r1[0];
              r9 = r1[1];
              r9 = r9.p.p;
              r10 = r9[12];
              r9 = r10.add;
              r7 = r7[1];
              r7 = Reflect.apply(r9, r10, [r7]);
              block = 1470; continue;
            case 250:
              handler = 1890;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 269:
              handler = 1890;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 278:
              handler = 1890;
              if (r3 === r5) { block = 1117; continue; }
              if (r3 === r4) { block = 1098; continue; }
              r7 = r1[1];
              r9 = r7.p.p;
              r10 = r9[0];
              r9 = r9[1];
              r9 = r9[36];
              r11 = void 0;
              r9 = Reflect.apply(r10, r11, [r9]);
              r10 = r9.noteRequestTraffic;
              r9 = {deviceId: null, path: null, channel: null, init: null, response: null};
              r12 = r7[14];
              r9.deviceId = r12;
              r12 = r7[6];
              r9.path = r12;
              r7 = r7.p;
              r7 = r7[0];
              r7 = r7.s;
              r12 = r7.connectionChannel;
              if (r0) { block = 662; continue; }
              r13 = r12;
              if (r12) { block = 386; continue; }
              r13 = "unknown";
            case 386:
              handler = 1890;
              r7 = r1[1];
              r9.channel = r13;
              r13 = r7[21];
              if (r13) { block = 407; continue; }
              r13 = r7[1];
              block = 417; continue;
            case 407:
              handler = 1890;
              r7 = r7[21];
              r13 = r7.init;
            case 417:
              handler = 1890;
              r16 = r1[0];
              r7 = r1[1];
              r9.init = r13;
              r13 = r16[1];
              r9.response = r13;
              r13 = Reflect.apply(r10, r11, [r9]);
              r13 = r7.p.p;
              r14 = r13[0];
              r13 = r13[1];
              r13 = r13[30];
              r13 = Reflect.apply(r14, r11, [r13]);
              r15 = r13.noteNet;
              r14 = {at: null, method: null, path: null, channel: "mux", status: null, ms: 0, error: "invalid-response"};
              r13 = globalThis;
              r18 = H.globalValue("Date");
              r17 = r18.now;
              r17 = Reflect.apply(r17, r18, []);
              r14.at = r17;
              r17 = r7[3];
              r14.method = r17;
              r17 = r7[6];
              r14.path = r17;
              r16 = r16[1];
              r16 = r16.status;
              r14.status = r16;
              r14 = Reflect.apply(r15, r11, [r14]);
              r7 = r7[16];
              r7 = Reflect.apply(r7, r8, []);
              if (!r7) { block = 582; continue; }
              r7 = r1[0];
              r14 = r1[1];
              r14 = r14.p;
              r14 = r14[0];
              r15 = r14.muxManager;
              r14 = r15.markBroken;
              r7 = r7[0];
              r7 = Reflect.apply(r14, r15, [r7]);
            case 582:
              handler = 1890;
              r7 = r1[1];
              r15 = H.globalValue("Object");
              r14 = r15.assign;
              r7 = r7.p.p;
              r13 = r7[0];
              r7 = r7[1];
              r7 = r7[34];
              r7 = Reflect.apply(r13, r11, [r7]);
              r13 = r7.LocalizedError;
              r16 = void 0;
              r23 = "err.net.failed";
              r24 = r16;
              r7 = Reflect.construct(r13, [r23]);
              r13 = {code: "response-unknown"};
              r7 = H.isObject(r7) ? r7 : r16;
              r7 = Reflect.apply(r14, r15, [r7, r13]);
              throw r7;
            case 662:
              handler = 1890;
              if (r12) { block = 669; continue; }
              r12 = "unknown";
            case 669:
              handler = 1890;
              r7 = r1[1];
              r9.channel = r12;
              r12 = r7[21];
              if (r12) { block = 690; continue; }
              r12 = r7[1];
              block = 700; continue;
            case 690:
              handler = 1890;
              r7 = r7[21];
              r12 = r7.init;
            case 700:
              handler = 1890;
              r7 = r1[0];
              r9.init = r12;
              r12 = r7[1];
              r9.response = r12;
              r9 = Reflect.apply(r10, r11, [r9]);
              r7 = r7[1];
              r9 = r7.status;
              r7 = 503;
              if (r9 === r7) { block = 1032; continue; }
            case 743:
              handler = 1890;
              r9 = r1[1];
              r7 = r9[21];
              if (!r7) { block = 825; continue; }
              r7 = r1[0];
              r10 = r9.p.p;
              r11 = r10[0];
              r10 = r10[1];
              r10 = r10[27];
              r13 = void 0;
              r10 = Reflect.apply(r11, r13, [r10]);
              r12 = r10.tagResponse;
              r11 = r7[1];
              r10 = r9[21];
              r10 = r10.request;
              r10 = Reflect.apply(r12, r13, [r11, r10]);
              r10 = r9[21];
              r9 = r10.memo;
              r7 = r7[1];
              r7 = Reflect.apply(r9, r10, [r7]);
            case 825:
              handler = 1890;
              r7 = r1[0];
              r9 = r1[1];
              r9 = r9.p.p;
              r10 = r9[12];
              r9 = r10.has;
              r7 = r7[1];
              r7 = Reflect.apply(r9, r10, [r7]);
              if (r7) { block = 995; continue; }
              r7 = r1[0];
              r9 = r1[1];
              r9 = r9.p.p;
              r10 = r9[0];
              r9 = r9[1];
              r9 = r9[37];
              r11 = void 0;
              r9 = Reflect.apply(r10, r11, [r9]);
              r9 = r9.shouldFallbackMux;
              r7 = r7[1];
              r7 = r7.status;
              r7 = Reflect.apply(r9, r11, [r7]);
              if (!r7) { block = 995; continue; }
              r7 = r1[0];
              r9 = r1[1];
              r9 = r9.p.p;
              r10 = r9[0];
              r9 = r9[1];
              r9 = r9[29];
              r9 = Reflect.apply(r10, r11, [r9]);
              r10 = r9.responseFailure;
              r9 = r7[1];
              r7 = make38924(r7);
              r9 = Reflect.apply(r10, r11, [r9, r7]);
              r7 = 7;
              r1[2] = r7;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r9;
              return r7;
            case 995:
              handler = 1890;
              r7 = r1[0];
              r9 = {v: null};
              r7 = r7[1];
              r9.v = r7;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r9;
              return r7;
            case 1032:
              handler = 1890;
              r9 = r1[0];
              r7 = r1[1];
              r10 = r7.p;
              r11 = r10[0];
              r10 = r11.adoptRelayMigration;
              r9 = r9[1];
              r7 = r7[21];
              r9 = Reflect.apply(r10, r11, [r9, r7]);
              r7 = 6;
              r1[2] = r7;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r9;
              return r7;
            case 1098:
              handler = 1890;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 1117:
              handler = 1890;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 1126:
              handler = 1890;
              if (r3 === r5) { block = 1229; continue; }
              if (r3 === r4) { block = 1210; continue; }
              if (!r0) { block = 1436; continue; }
              r7 = r1[1];
              r9 = true;
              r7[23] = r9;
              r9 = r7.p;
              r12 = r9[0];
              r11 = r12.prepareEnvelope;
              r10 = r7[0];
              r9 = r7[1];
              r7 = r7[3];
              r9 = Reflect.apply(r11, r12, [r10, r9, r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r9;
              return r7;
            case 1210:
              handler = 1890;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 1229:
              handler = 1890;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 1238:
              handler = 1890;
              if (r3 === r5) { block = 1292; continue; }
              if (r3 === r4) { block = 1273; continue; }
              r7 = r1[1];
              r7[21] = r0;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: 1, done: true};
              return r7;
            case 1273:
              handler = 1890;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 1292:
              handler = 1890;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 1301:
              handler = 1890;
              if (r3 === r5) { block = 1672; continue; }
              if (r3 === r4) { block = 1653; continue; }
              r7 = r1[0];
              r7[1] = r0;
              r7 = r7[1];
              if (r7) { block = 1349; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: 0, done: true};
              return r7;
            case 1349:
              handler = 1890;
              r7 = r1[1];
              r9 = r7[21];
              if (!r9) { block = 1436; continue; }
              r9 = r7[23];
              if (r9) { block = 1436; continue; }
              r7 = r7[16];
              r7 = Reflect.apply(r7, r8, []);
              if (!r7) { block = 1436; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r8 = r8.p;
              r9 = r8[0];
              r8 = r9.correctClock;
              r7 = r7[1];
              r8 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r6;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 1436:
              handler = 1890;
              r7 = r1[1];
              r7 = r7[21];
              if (!r7) { block = 1470; continue; }
              r7 = r1[0];
              r7 = r7[1];
              r8 = r7.status;
              r7 = 409;
              if (r8 === r7) { block = 1577; continue; }
            case 1470:
              handler = 1890;
              r8 = r1[0];
              r7 = r1[1];
              r9 = r7.p.p;
              r10 = r9[0];
              r9 = r9[1];
              r9 = r9[28];
              r11 = void 0;
              r9 = Reflect.apply(r10, r11, [r9]);
              r10 = r9.hasJsonObjectResponse;
              r9 = r8[1];
              r8 = r7[6];
              r12 = r7[24];
              r7 = globalThis;
              r13 = H.globalValue("Date");
              r7 = r13.now;
              r7 = Reflect.apply(r7, r13, []);
              r7 = r12 - r7;
              r8 = Reflect.apply(r10, r11, [r9, r8, r7]);
              r7 = 4;
              r1[2] = r7;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 1577:
              handler = 1890;
              r7 = r1[0];
              r8 = r1[1];
              r8 = r8.p.p;
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[21];
              r9 = void 0;
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.isReplayResponse;
              r7 = r7[1];
              r7 = Reflect.apply(r8, r9, [r7]);
              r8 = 5;
              r1[2] = r8;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 1653:
              handler = 1890;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1672:
              handler = 1890;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 1681:
              handler = 1890;
              r5 = 1;
              if (r3 === r5) { block = 1881; continue; }
              if (r3 === r4) { block = 1862; continue; }
              r16 = env.p;
              r1[1] = r16;
              r7 = r16.p;
              r9 = H.scope(r7);
              r1[0] = r9;
              r8 = void 0;
              r9[0] = r8;
              r9[1] = r8;
              r8 = r7[0];
              r8 = r8.muxManager;
              r8 = r8.connection;
              r9[0] = r8;
              r13 = r7[0];
              r12 = r13.tryMuxRequest;
              r11 = r16[3];
              r10 = r16[1];
              r21 = r16[21];
              r20 = r16[6];
              r7 = globalThis;
              r15 = H.globalValue("Math");
              r14 = r15.max;
              r16 = r16[24];
              r17 = H.globalValue("Date");
              r7 = r17.now;
              r7 = Reflect.apply(r7, r17, []);
              r7 = r16 - r7;
              r7 = r7 / r4;
              r19 = Reflect.apply(r14, r15, [r5, r7]);
              r24 = r13;
              r23 = r11;
              r22 = r10;
              r7 = Reflect.apply(r12, r24, [r23, r22, r21, r20, r19]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 1862:
              handler = 1890;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1881:
              handler = 1890;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 1890:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 1901:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 1936; continue; }
              if (r3 === r4) { block = 1924; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1924:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1936:
              handler = -1;
              throw r0;
            case 1938:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F38341 · _loop2
  function make38341(env) {
    return H.capture(function _loop2(arg1) {
      "use strict";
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
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 5183; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r31 = r2;
              r7 = 3;
              r5 = 1;
              r30 = 9;
              r29 = 0;
              r28 = void 0;
              r27 = globalThis;
              r26 = "suspect";
              r25 = true;
              r24 = "";
              r23 = false;
              r22 = null;
              r21 = env.p;
              r20 = 200;
              r19 = "transport";
              r18 = "canceled";
              r17 = 6;
              r16 = 7;
              r15 = 4;
              r14 = 409;
              r13 = "err.net.connectFailed";
              r12 = 8;
              r11 = 10;
              r10 = 503;
              r9 = "err.net.failed";
              r8 = 5;
              if (r31 === r7) { block = 5149; continue; }
            case 119:
              handler = 5101;
              r2 = r4;
              r1[6] = r4;
              r31 = r1[5];
              switch (r31) {
                case 0: block = 4160; break;
                case 1: block = 3054; break;
                case 2: block = 2382; break;
                case 3: block = 1968; break;
                case 4: block = 1739; break;
                case 5: block = 1652; break;
                case 6: block = 443; break;
                case 7: block = 196; break;
                case 8: block = 157; break;
                case 9: block = 148; break;
                default: block = 4856;
              }
              continue;
            case 148:
              handler = 5101;
              r1[4] = r29;
              block = 1332; continue;
            case 157:
              handler = 5101;
              if (r3 === r5) { block = 187; continue; }
              if (!(r3 === r4)) { block = 1006; continue; }
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r31 = {value: null, done: true};
              r31.value = r0;
              return r31;
            case 187:
              handler = 5101;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 196:
              handler = 5101;
              if (r3 === r5) { block = 434; continue; }
              if (r3 === r4) { block = 415; continue; }
              if (!r0) { block = 2922; continue; }
              r34 = r1[1];
              r31 = r1[2];
              r32 = r31.p.p;
              r33 = r32[0];
              r32 = r32[1];
              r32 = r32[30];
              r32 = Reflect.apply(r33, r28, [r32]);
              r33 = r32.noteNet;
              r32 = {at: null, method: null, path: null, channel: null, url: null, status: null, ms: null};
              r35 = r34[3];
              r32.at = r35;
              r35 = r31[3];
              r32.method = r35;
              r35 = r31[6];
              r32.path = r35;
              r35 = r34[1];
              r35 = r35.channel;
              r32.channel = r35;
              r35 = r34[2];
              r32.url = r35;
              r35 = r34[4];
              r35 = r35.status;
              r32.status = r35;
              r36 = H.globalValue("Date");
              r35 = r36.now;
              r35 = Reflect.apply(r35, r36, []);
              r34 = r34[3];
              r34 = r35 - r34;
              r32.ms = r34;
              r32 = Reflect.apply(r33, r28, [r32]);
              r31[23] = r25;
              r32 = r31.p;
              r35 = r32[0];
              r34 = r35.prepareEnvelope;
              r33 = r31[0];
              r32 = r31[1];
              r31 = r31[3];
              r32 = Reflect.apply(r34, r35, [r33, r32, r31]);
              r1[5] = r8;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r31 = {value: null, done: false};
              r31.value = r32;
              return r31;
            case 415:
              handler = 5101;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r31 = {value: null, done: true};
              r31.value = r0;
              return r31;
            case 434:
              handler = 5101;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 443:
              handler = 5101;
              if (r3 === r5) { block = 1643; continue; }
              if (r3 === r4) { block = 1624; continue; }
              r32 = r1[1];
              r31 = r1[2];
              r32[9] = r0;
              r33 = r31.p.p;
              r34 = r33[0];
              r33 = r33[1];
              r33 = r33[36];
              r33 = Reflect.apply(r34, r28, [r33]);
              r34 = r33.noteRequestTraffic;
              r33 = {deviceId: null, path: null, channel: null, init: null, response: null};
              r35 = r31[14];
              r33.deviceId = r35;
              r35 = r31[6];
              r33.path = r35;
              r32 = r32[1];
              r32 = r32.channel;
              r33.channel = r32;
              r32 = r31[21];
              r31 = r1[2];
              if (r32) { block = 552; continue; }
              r35 = r31[1];
              block = 562; continue;
            case 552:
              handler = 5101;
              r31 = r31[21];
              r35 = r31.init;
            case 562:
              handler = 5101;
              r31 = r1[1];
              r32 = r1[2];
              r33.init = r35;
              r35 = r31[4];
              r33.response = r35;
              r33 = Reflect.apply(r34, r28, [r33]);
              r32 = r32[2];
              r32 = Reflect.apply(r32, r29, []);
              r36 = r31[9];
              r31 = r1[1];
              r32 = r1[2];
              r35 = r32.p.p;
              r34 = r35[0];
              r33 = r35[1];
              if (r36) { block = 952; continue; }
              r36 = r33[30];
              r36 = Reflect.apply(r34, r28, [r36]);
              r37 = r36.noteNet;
              r36 = {at: null, method: null, path: null, channel: null, url: null, status: null, ms: null, error: "invalid-response"};
              r38 = r31[3];
              r36.at = r38;
              r38 = r32[3];
              r36.method = r38;
              r38 = r32[6];
              r36.path = r38;
              r38 = r31[1];
              r38 = r38.channel;
              r36.channel = r38;
              r38 = r31[2];
              r36.url = r38;
              r38 = r31[4];
              r38 = r38.status;
              r36.status = r38;
              r39 = H.globalValue("Date");
              r38 = r39.now;
              r39 = Reflect.apply(r38, r39, []);
              r38 = r31[3];
              r38 = r39 - r38;
              r36.ms = r38;
              r36 = Reflect.apply(r37, r28, [r36]);
              r38 = H.globalValue("Object");
              r37 = r38.assign;
              r36 = r35[0];
              r35 = r35[1];
              r35 = r35[34];
              r35 = Reflect.apply(r36, r28, [r35]);
              r35 = r35.LocalizedError;
              r39 = void 0;
              r47 = r39;
              r46 = r9;
              r35 = Reflect.construct(r35, [r46]);
              r36 = {code: "response-unknown"};
              r35 = H.isObject(r35) ? r35 : r39;
              r35 = Reflect.apply(r37, r38, [r35, r36]);
              r32[27] = r35;
              r35 = r32[4];
              if (!r35) { block = 849; continue; }
              r36 = r1[1];
              r35 = r1[2];
              r36 = r36[0];
              r35 = r35[18];
              r35 = r35.length;
              r35 = r35 - r5;
              if (r36 < r35) { block = 917; continue; }
            case 849:
              handler = 5101;
              r35 = r1[2];
              r35 = r35[16];
              r35 = Reflect.apply(r35, r29, []);
              if (!r35) { block = 891; continue; }
              r35 = r1[2];
              r36 = r35.p;
              r37 = r36[0];
              r36 = r37.noteRouteFailure;
              r35 = r35[13];
              r35 = Reflect.apply(r36, r37, [r35]);
            case 891:
              handler = 5101;
              r35 = r1[2];
              r36 = r35[30];
              r36 = Reflect.apply(r36, r29, []);
              r36 = r35[34];
              r36 = Reflect.apply(r36, r29, []);
              r35 = r35[27];
              throw r35;
            case 917:
              handler = 5101;
              r35 = r1[1];
              r36 = r1[2];
              r35 = r35[0];
              r36[37] = r35;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r35 = {value: 0, done: true};
              return r35;
            case 952:
              handler = 5101;
              r33 = r33[37];
              r33 = Reflect.apply(r34, r28, [r33]);
              r34 = r33.shouldTryNextRoute;
              r33 = r31[4];
              r33 = r33.status;
              r32 = r32[4];
              r32 = Reflect.apply(r34, r28, [r33, r32]);
              r31[10] = r32;
              r31 = r31[4];
              r31 = r31.status;
              if (r31 === r10) { block = 1561; continue; }
            case 1006:
              handler = 5101;
              r33 = r1[1];
              r34 = r1[2];
              r31 = r34.p.p;
              r32 = r31[0];
              r31 = r31[1];
              r31 = r31[30];
              r31 = Reflect.apply(r32, r28, [r31]);
              r32 = r31.noteNet;
              r31 = {at: null, method: null, path: null, channel: null, url: null, status: null, ms: null};
              r35 = r33[3];
              r31.at = r35;
              r35 = r34[3];
              r31.method = r35;
              r34 = r34[6];
              r31.path = r34;
              r34 = r33[1];
              r34 = r34.channel;
              r31.channel = r34;
              r34 = r33[2];
              r31.url = r34;
              r34 = r33[4];
              r34 = r34.status;
              r31.status = r34;
              r35 = H.globalValue("Date");
              r34 = r35.now;
              r34 = Reflect.apply(r34, r35, []);
              r33 = r33[3];
              r33 = r34 - r33;
              r31.ms = r33;
              r31 = Reflect.apply(r32, r28, [r31]);
              r31 = r1[1];
              r1[4] = r4;
              r31 = r31[4];
              r31 = r31.ok;
              if (!r31) { block = 1230; continue; }
              r31 = r1[2];
              r31 = r31[16];
              r31 = Reflect.apply(r31, r29, []);
              if (!r31) { block = 1230; continue; }
              r32 = r1[1];
              r31 = r1[2];
              r33 = r31.p.p;
              r34 = r33[0];
              r33 = r33[1];
              r33 = r33[8];
              r33 = Reflect.apply(r34, r28, [r33]);
              r33 = r33.noteRouteProven;
              r32 = r32[1];
              r32 = r32.url;
              r31 = r31[14];
              r31 = Reflect.apply(r33, r28, [r32, r31]);
            case 1230:
              handler = 5101;
              r31 = r1[1];
              r31 = r31[4];
              r31 = r31.ok;
              if (!r31) { block = 1328; continue; }
              r31 = r1[2];
              r31 = r31[16];
              r31 = Reflect.apply(r31, r29, []);
              if (!r31) { block = 1328; continue; }
              r31 = r1[2];
              r32 = r31[13];
              r31 = r31.p;
              r31 = r31[0];
              r31 = r31.routeUpdateOrdinal;
              if (!(r32 === r31)) { block = 1328; continue; }
              r32 = r1[1];
              r31 = r1[2];
              r33 = r31.p;
              r35 = r33[0];
              r34 = r35.publishRoute;
              r33 = r32[1];
              r32 = r32[3];
              r31 = r31[5];
              r31 = Reflect.apply(r34, r35, [r33, r32, r31]);
            case 1328:
              handler = 5101;
              r1[4] = r29;
            case 1332:
              handler = 5101;
              r32 = r1[2];
              r31 = r32[21];
              if (!r31) { block = 1412; continue; }
              r31 = r1[1];
              r33 = r32.p.p;
              r34 = r33[0];
              r33 = r33[1];
              r33 = r33[27];
              r33 = Reflect.apply(r34, r28, [r33]);
              r35 = r33.tagResponse;
              r34 = r31[4];
              r33 = r32[21];
              r33 = r33.request;
              r33 = Reflect.apply(r35, r28, [r34, r33]);
              r33 = r32[21];
              r32 = r33.memo;
              r31 = r31[4];
              r31 = Reflect.apply(r32, r33, [r31]);
            case 1412:
              handler = 5101;
              r31 = r1[1];
              r31 = r31[4];
              r31 = r31.ok;
              if (r31) { block = 1512; continue; }
              r31 = r1[1];
              r32 = r31[10];
              if (!r32) { block = 1512; continue; }
              r32 = r1[2];
              r32 = r32.p.p;
              r33 = r32[0];
              r32 = r32[1];
              r32 = r32[29];
              r32 = Reflect.apply(r33, r28, [r32]);
              r33 = r32.responseFailure;
              r32 = r31[4];
              r31 = make38927(r31);
              r32 = Reflect.apply(r33, r28, [r32, r31]);
              r1[5] = r11;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r31 = {value: null, done: false};
              r31.value = r32;
              return r31;
            case 1512:
              handler = 5101;
              r31 = r1[1];
              r32 = r1[2];
              r32 = r32[34];
              r32 = Reflect.apply(r32, r29, []);
              r32 = {v: null};
              r31 = r31[4];
              r32.v = r31;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r31 = {value: null, done: true};
              r31.value = r32;
              return r31;
            case 1561:
              handler = 5101;
              r32 = r1[1];
              r31 = r1[2];
              r33 = r31.p;
              r34 = r33[0];
              r33 = r34.adoptRelayMigration;
              r32 = r32[4];
              r31 = r31[21];
              r32 = Reflect.apply(r33, r34, [r32, r31]);
              r1[5] = r12;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r31 = {value: null, done: false};
              r31.value = r32;
              return r31;
            case 1624:
              handler = 5101;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r31 = {value: null, done: true};
              r31.value = r0;
              return r31;
            case 1643:
              handler = 5101;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 1652:
              handler = 5101;
              if (r3 === r5) { block = 1730; continue; }
              if (r3 === r4) { block = 1711; continue; }
              r31 = r1[1];
              r32 = r1[2];
              r32[21] = r0;
              r33 = r31[0];
              r33 = r33 - r5;
              r31[0] = r33;
              r31 = r31[0];
              r32[37] = r31;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r31 = {value: 0, done: true};
              return r31;
            case 1711:
              handler = 5101;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r31 = {value: null, done: true};
              r31.value = r0;
              return r31;
            case 1730:
              handler = 5101;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 1739:
              handler = 5101;
              if (r3 === r5) { block = 1959; continue; }
              if (r3 === r4) { block = 1940; continue; }
              if (!r0) { block = 2835; continue; }
              r31 = r1[1];
              r32 = r1[2];
              r33 = r32.p.p;
              r35 = r33[0];
              r34 = r33[1];
              r34 = r34[30];
              r34 = Reflect.apply(r35, r28, [r34]);
              r35 = r34.noteNet;
              r34 = {at: null, method: null, path: null, channel: null, url: null, status: 409, ms: null};
              r36 = r31[3];
              r34.at = r36;
              r36 = r32[3];
              r34.method = r36;
              r36 = r32[6];
              r34.path = r36;
              r36 = r31[1];
              r36 = r36.channel;
              r34.channel = r36;
              r36 = r31[2];
              r34.url = r36;
              r37 = H.globalValue("Date");
              r36 = r37.now;
              r37 = Reflect.apply(r36, r37, []);
              r36 = r31[3];
              r36 = r37 - r36;
              r34.ms = r36;
              r34 = Reflect.apply(r35, r28, [r34]);
              r35 = r33[12];
              r34 = r35.add;
              r33 = r31[4];
              r33 = Reflect.apply(r34, r35, [r33]);
              r32 = r32[34];
              r32 = Reflect.apply(r32, r29, []);
              r32 = {v: null};
              r31 = r31[4];
              r32.v = r31;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r31 = {value: null, done: true};
              r31.value = r32;
              return r31;
            case 1940:
              handler = 5101;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r31 = {value: null, done: true};
              r31.value = r0;
              return r31;
            case 1959:
              handler = 5101;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 1968:
              handler = 5101;
              if (r3 === r5) { block = 2373; continue; }
              if (r3 === r4) { block = 2354; continue; }
              r31 = r1[1];
              if (r0) { block = 2323; continue; }
              r32 = r31[7];
              if (!r32) { block = 2059; continue; }
              r32 = r1[2];
              r33 = r31[0];
              r32 = r32[18];
              r32 = r32.length;
              r32 = r32 - r5;
              if (r33 === r32) { block = 2059; continue; }
              r32 = r1[1];
              r33 = r1[2];
              r32 = r32[0];
              r33[37] = r32;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r32 = {value: 0, done: true};
              return r32;
            case 2059:
              handler = 5101;
              r32 = r1[2];
              r32 = r32[16];
              r32 = Reflect.apply(r32, r29, []);
              if (!r32) { block = 2109; continue; }
              r32 = r1[2];
              r32 = r32.p.p;
              r33 = r32[0];
              r32 = r32[1];
              r32 = r32[3];
              r32 = Reflect.apply(r33, r28, [r32]);
              r32 = r32.recordNetworkRequestFailure;
              r32 = Reflect.apply(r32, r28, []);
            case 2109:
              handler = 5101;
              r32 = r1[2];
              r32 = r32[16];
              r32 = Reflect.apply(r32, r29, []);
              if (!r32) { block = 2151; continue; }
              r32 = r1[2];
              r33 = r32.p;
              r34 = r33[0];
              r33 = r34.noteRouteFailure;
              r32 = r32[13];
              r32 = Reflect.apply(r33, r34, [r32]);
            case 2151:
              handler = 5101;
              r32 = r1[2];
              r33 = r32[30];
              r33 = Reflect.apply(r33, r29, []);
              r33 = r32[34];
              r33 = Reflect.apply(r33, r29, []);
              r33 = r32.p.p;
              r35 = r33[0];
              r34 = r33[1];
              r34 = r34[33];
              r34 = Reflect.apply(r35, r28, [r34]);
              r35 = r34.noteSecondaryReadFailure;
              r34 = r33[0];
              r33 = r33[1];
              r33 = r33[9];
              r33 = Reflect.apply(r34, r28, [r33]);
              r34 = r33.sessionDeviceId;
              r33 = r32.p;
              r33 = r33[0];
              r33 = r33.s;
              r34 = Reflect.apply(r34, r28, [r33]);
              r33 = r32[6];
              r33 = Reflect.apply(r35, r28, [r34, r33]);
              r33 = r32[27];
              r32 = H.globalValue("Error");
              r32 = r33 instanceof r32;
              r33 = r1[2];
              if (r32) { block = 2317; continue; }
              r32 = r33.p.p;
              r34 = r32[0];
              r32 = r32[1];
              r32 = r32[34];
              r32 = Reflect.apply(r34, r28, [r32]);
              r32 = r32.LocalizedError;
              r34 = void 0;
              r47 = r34;
              r46 = r13;
              r32 = Reflect.construct(r32, [r46]);
              r32 = H.isObject(r32) ? r32 : r34;
              block = 2321; continue;
            case 2317:
              handler = 5101;
              r32 = r33[27];
            case 2321:
              handler = 5101;
              throw r32;
            case 2323:
              handler = 5101;
              r32 = r1[2];
              r31 = r31[0];
              r32[37] = r31;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r31 = {value: 0, done: true};
              return r31;
            case 2354:
              handler = 5101;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r31 = {value: null, done: true};
              r31.value = r0;
              return r31;
            case 2373:
              handler = 5101;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 2382:
              handler = 5101;
              if (r3 === r5) { block = 3045; continue; }
              if (r3 === r4) { block = 3022; continue; }
              r31 = r1[1];
              r33 = r1[2];
              r31[4] = r0;
              r32 = r33[2];
              r32 = Reflect.apply(r32, r29, []);
              r32 = r33.p.p;
              r35 = r32[0];
              r34 = r32[1];
              r34 = r34[27];
              r34 = Reflect.apply(r35, r28, [r34]);
              r36 = r34.tagResponseTarget;
              r35 = r31[4];
              r34 = r31[2];
              r34 = Reflect.apply(r36, r28, [r35, r34]);
              r35 = r32[0];
              r34 = r32[1];
              r34 = r34[29];
              r34 = Reflect.apply(r35, r28, [r34]);
              r37 = r34.tagFailureContext;
              r46 = r31[4];
              r45 = r33[3];
              r44 = r33[6];
              r33 = r31[1];
              r43 = r33.channel;
              r47 = void 0;
              r33 = Reflect.apply(r37, r47, [r46, r45, r44, r43]);
              r33 = r32[0];
              r32 = r32[1];
              r32 = r32[32];
              r32 = Reflect.apply(r33, r28, [r32]);
              r34 = r32.endActionRequest;
              r33 = r31[6];
              r32 = r31[4];
              r32 = r32.status;
              r32 = Reflect.apply(r34, r28, [r33, r32]);
              r31 = r31[6];
              if (!r31) { block = 2620; continue; }
              r35 = r1[1];
              r31 = r1[2];
              r31 = r31.p.p;
              r34 = r31[13];
              r33 = r34.set;
              r32 = r35[4];
              r31 = {id: null, run: null};
              r36 = r35[6];
              r36 = r36.id;
              r31.id = r36;
              r35 = r35[6];
              r35 = r35.run;
              r31.run = r35;
              r31 = Reflect.apply(r33, r34, [r32, r31]);
            case 2620:
              handler = 5101;
              r1[4] = r29;
              r32 = r1[2];
              r31 = r32[21];
              if (!r31) { block = 2680; continue; }
              r31 = r1[1];
              r32 = r32.p.p;
              r33 = r32[0];
              r32 = r32[1];
              r32 = r32[21];
              r32 = Reflect.apply(r33, r28, [r32]);
              r33 = r32.sealedClockResponses;
              r32 = r33.add;
              r31 = r31[4];
              r31 = Reflect.apply(r32, r33, [r31]);
            case 2680:
              handler = 5101;
              r31 = r1[2];
              r32 = r31[4];
              if (r32) { block = 2835; continue; }
              r31 = r31[21];
              if (!r31) { block = 2835; continue; }
              r31 = r1[1];
              r31 = r31[4];
              r31 = r31.status;
              if (!(r31 === r14)) { block = 2835; continue; }
              r31 = r1[2];
              r32 = r31.p.p;
              r33 = r32[0];
              r32 = r32[1];
              r32 = r32[37];
              r32 = Reflect.apply(r33, r28, [r32]);
              r32 = r32.isMuxEligible;
              r31 = r31[6];
              r31 = Reflect.apply(r32, r28, [r31]);
              if (!r31) { block = 2835; continue; }
              r31 = r1[1];
              r32 = r1[2];
              r32 = r32.p.p;
              r33 = r32[0];
              r32 = r32[1];
              r32 = r32[21];
              r32 = Reflect.apply(r33, r28, [r32]);
              r32 = r32.isReplayResponse;
              r31 = r31[4];
              r32 = Reflect.apply(r32, r28, [r31]);
              r1[5] = r15;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r31 = {value: null, done: false};
              r31.value = r32;
              return r31;
            case 2835:
              handler = 5101;
              r31 = r1[2];
              r32 = r31[21];
              if (!r32) { block = 2922; continue; }
              r32 = r31[23];
              if (r32) { block = 2922; continue; }
              r31 = r31[16];
              r31 = Reflect.apply(r31, r29, []);
              if (!r31) { block = 2922; continue; }
              r31 = r1[1];
              r32 = r1[2];
              r32 = r32.p;
              r33 = r32[0];
              r32 = r33.correctClock;
              r31 = r31[4];
              r32 = Reflect.apply(r32, r33, [r31]);
              r1[5] = r16;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r31 = {value: null, done: false};
              r31.value = r32;
              return r31;
            case 2922:
              handler = 5101;
              r32 = r1[1];
              r31 = r1[2];
              r33 = r31.p.p;
              r34 = r33[0];
              r33 = r33[1];
              r33 = r33[28];
              r33 = Reflect.apply(r34, r28, [r33]);
              r34 = r33.hasJsonObjectResponse;
              r33 = r32[4];
              r32 = r31[6];
              r35 = r31[24];
              r36 = H.globalValue("Date");
              r31 = r36.now;
              r31 = Reflect.apply(r31, r36, []);
              r31 = r35 - r31;
              r32 = Reflect.apply(r34, r28, [r33, r32, r31]);
              r1[5] = r17;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r31 = {value: null, done: false};
              r31.value = r32;
              return r31;
            case 3022:
              handler = 5101;
              r1[4] = r29;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r31 = {value: null, done: true};
              r31.value = r0;
              return r31;
            case 3045:
              handler = 5101;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 3054:
              handler = 5101;
              r32 = r1[1];
              r31 = r1[2];
              r33 = r1[3];
              r6 = r33;
              r1[4] = r29;
              r32[11] = r33;
              r33 = r31.p.p;
              r34 = r33[0];
              r33 = r33[1];
              r33 = r33[32];
              r33 = Reflect.apply(r34, r28, [r33]);
              r34 = r33.endActionRequest;
              r33 = r32[6];
              r31 = r31[1];
              r32 = r31.signal;
              r35 = r32 == r22;
              r31 = void 0;
              if (r35) { block = 3132; continue; }
              r31 = r32.aborted;
            case 3132:
              handler = 5101;
              r32 = r18;
              if (r31) { block = 3203; continue; }
              r35 = r1[1];
              r31 = r1[2];
              r35 = r35[11];
              r31 = r31.p.p;
              r36 = r31[0];
              r31 = r31[1];
              r31 = r31[28];
              r31 = Reflect.apply(r36, r28, [r31]);
              r31 = r31.ApiError;
              r35 = r35 instanceof r31;
              r31 = r19;
              if (!r35) { block = 3200; continue; }
              r35 = r1[1];
              r35 = r35[11];
              r31 = r35.code;
            case 3200:
              handler = 5101;
              r32 = r31;
            case 3203:
              handler = 5101;
              r31 = r1[2];
              r32 = Reflect.apply(r34, r28, [r33, r29, r32]);
              r31 = r31[1];
              r32 = r31.signal;
              r33 = r32 == r22;
              r31 = void 0;
              if (r33) { block = 3238; continue; }
              r31 = r32.aborted;
            case 3238:
              handler = 5101;
              if (!r31) { block = 3261; continue; }
              r31 = r1[2];
              r32 = r31[34];
              r32 = Reflect.apply(r32, r29, []);
              r31 = r31[2];
              r31 = Reflect.apply(r31, r29, []);
            case 3261:
              handler = 5101;
              r34 = r1[1];
              r33 = r1[2];
              r31 = r34[11];
              r33[27] = r31;
              r31 = r34[5];
              if (!r31) { block = 3386; continue; }
              r31 = r33.p.p;
              r32 = r31[0];
              r31 = r31[1];
              r31 = r31[36];
              r31 = Reflect.apply(r32, r28, [r31]);
              r32 = r31.noteRequestTraffic;
              r31 = {deviceId: null, path: null, channel: null, init: null};
              r35 = r33[14];
              r31.deviceId = r35;
              r35 = r33[6];
              r31.path = r35;
              r34 = r34[1];
              r34 = r34.channel;
              r31.channel = r34;
              r33 = r33[21];
              r34 = r1[2];
              if (r33) { block = 3367; continue; }
              r33 = r34[1];
              block = 3377; continue;
            case 3367:
              handler = 5101;
              r34 = r34[21];
              r33 = r34.init;
            case 3377:
              handler = 5101;
              r31.init = r33;
              r31 = Reflect.apply(r32, r28, [r31]);
            case 3386:
              handler = 5101;
              r34 = r1[1];
              r35 = r1[2];
              r31 = r35.p.p;
              r33 = r31[0];
              r32 = r31[1];
              r32 = r32[30];
              r32 = Reflect.apply(r33, r28, [r32]);
              r33 = r32.noteNet;
              r32 = {at: null, method: null, path: null, channel: null, url: null, ms: null, error: null, detail: null};
              r36 = r34[3];
              r32.at = r36;
              r36 = r35[3];
              r32.method = r36;
              r35 = r35[6];
              r32.path = r35;
              r35 = r34[1];
              r35 = r35.channel;
              r32.channel = r35;
              r35 = r34[2];
              r32.url = r35;
              r36 = H.globalValue("Date");
              r35 = r36.now;
              r36 = Reflect.apply(r35, r36, []);
              r35 = r34[3];
              r35 = r36 - r35;
              r32.ms = r35;
              r34 = r34[11];
              r35 = r31[0];
              r31 = r31[1];
              r31 = r31[28];
              r31 = Reflect.apply(r35, r28, [r31]);
              r31 = r31.ApiError;
              r31 = r34 instanceof r31;
              r34 = r19;
              if (!r31) { block = 3549; continue; }
              r31 = r1[1];
              r31 = r31[11];
              r34 = r31.code;
            case 3549:
              handler = 5101;
              r31 = r1[1];
              r32.error = r34;
              r35 = H.globalValue("String");
              r31 = r31[11];
              r36 = r31 == r22;
              r34 = void 0;
              if (r36) { block = 3596; continue; }
              r31 = r31.cause;
              r36 = r31 == r22;
              r34 = void 0;
              if (r36) { block = 3596; continue; }
              r34 = r31.message;
            case 3596:
              handler = 5101;
              if (r34) { block = 3624; continue; }
              r31 = r1[1];
              r36 = r31[11];
              r37 = r36 == r22;
              r31 = void 0;
              if (r37) { block = 3621; continue; }
              r31 = r36.message;
            case 3621:
              handler = 5101;
              r34 = r31;
            case 3624:
              handler = 5101;
              if (r34) { block = 3635; continue; }
              r31 = r1[1];
              r34 = r31[11];
            case 3635:
              handler = 5101;
              r31 = r1[1];
              r35 = Reflect.apply(r35, r28, [r34]);
              r34 = r35.slice;
              r34 = Reflect.apply(r34, r35, [r29, r20]);
              r32.detail = r34;
              r32 = Reflect.apply(r33, r28, [r32]);
              r31 = r31[5];
              r32 = false;
              if (!r31) { block = 3862; continue; }
              r33 = r1[2];
              r31 = r33[4];
              r34 = r1[1];
              r38 = r33.p.p;
              r36 = r38[0];
              r35 = r38[1];
              if (r31) { block = 3830; continue; }
              r31 = r35[37];
              r31 = Reflect.apply(r36, r28, [r31]);
              r37 = r31.mayRetryWriteTransport;
              r31 = {channel: null, url: null, networkType: null, apiError: null};
              r39 = r34[1];
              r39 = r39.channel;
              r31.channel = r39;
              r39 = r34[1];
              r39 = r39.url;
              r31.url = r39;
              r40 = r38[0];
              r39 = r38[1];
              r39 = r39[11];
              r39 = Reflect.apply(r40, r28, [r39]);
              r39 = r39.currentNetworkType;
              r39 = Reflect.apply(r39, r28, []);
              r31.networkType = r39;
              r39 = r34[11];
              r40 = r38[0];
              r38 = r38[1];
              r38 = r38[28];
              r38 = Reflect.apply(r40, r28, [r38]);
              r38 = r38.ApiError;
              r38 = r39 instanceof r38;
              r31.apiError = r38;
              r31 = Reflect.apply(r37, r28, [r31]);
              block = 3859; continue;
            case 3830:
              handler = 5101;
              r35 = r35[21];
              r35 = Reflect.apply(r36, r28, [r35]);
              r35 = r35.isTransportFailure;
              r34 = r34[11];
              r33 = r33[4];
              r31 = Reflect.apply(r35, r28, [r34, r33]);
            case 3859:
              handler = 5101;
              r32 = r31;
            case 3862:
              handler = 5101;
              r31 = r1[1];
              r31[7] = r32;
              r31 = r31[5];
              if (!r31) { block = 3923; continue; }
              r31 = r1[2];
              r31 = r31[16];
              r31 = Reflect.apply(r31, r29, []);
              if (!r31) { block = 3923; continue; }
              r31 = r1[1];
              r32 = r1[2];
              r32 = r32.p;
              r33 = r32[0];
              r32 = r33.noteChannelFailure;
              r31 = r31[1];
              r31 = Reflect.apply(r32, r33, [r31]);
            case 3923:
              handler = 5101;
              r34 = r1[1];
              r33 = r1[2];
              r35 = r33[18];
              r32 = r35.map;
              r31 = make38925(r28);
              r31 = Reflect.apply(r32, r35, [r31]);
              r34[8] = r31;
              r31 = r33.p.p;
              r32 = r31[0];
              r31 = r31[1];
              r31 = r31[24];
              r31 = Reflect.apply(r32, r28, [r31]);
              r32 = r31.mqttRescueCandidate;
              r31 = {session: null, path: null, error: null, transportFailed: null, last: null, active: null, aborted: null, routes: null, onAdded: null};
              r35 = r33.p;
              r35 = r35[0];
              r35 = r35.s;
              r31.session = r35;
              r35 = r33[6];
              r31.path = r35;
              r35 = r33[27];
              r31.error = r35;
              r35 = r34[7];
              r31.transportFailed = r35;
              r35 = r34[0];
              r34 = r33[18];
              r34 = r34.length;
              r34 = r34 - r5;
              r34 = r35 === r34;
              r31.last = r34;
              r34 = r33[16];
              r34 = Reflect.apply(r34, r29, []);
              r31.active = r34;
              r33 = r33[1];
              r33 = r33.signal;
              r35 = r33 == r22;
              r34 = void 0;
              if (r35) { block = 4093; continue; }
              r34 = r33.aborted;
            case 4093:
              handler = 5101;
              r33 = r1[1];
              r34 = !r34;
              r34 = !r34;
              r31.aborted = r34;
              r34 = r33[8];
              r31.routes = r34;
              r33 = r33.p;
              r33 = make38926(r33);
              r31.onAdded = r33;
              r32 = Reflect.apply(r32, r28, [r31]);
              r1[5] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r31 = {value: null, done: false};
              r31.value = r32;
              return r31;
            case 4160:
              handler = 5101;
              if (r3 === r5) { block = 4847; continue; }
              if (r3 === r4) { block = 4828; continue; }
              r1[2] = r21;
              r32 = H.scope(r21);
              r1[1] = r32;
              r31 = r1[0];
              r32[0] = r31;
              r32[1] = r28;
              r32[2] = r28;
              r32[3] = r28;
              r32[4] = r28;
              r32[5] = r28;
              r32[6] = r28;
              r32[7] = r28;
              r32[8] = r28;
              r32[9] = r28;
              r32[10] = r28;
              r31 = r21[2];
              r31 = Reflect.apply(r31, r29, []);
              r33 = r21[18];
              r31 = r32[0];
              r33 = r33[r31];
              r32[1] = r33;
              r31 = r32[0];
              if (!(r31 > r29)) { block = 4335; continue; }
              r31 = r21[31];
              if (!r31) { block = 4335; continue; }
              r31 = r21.p.p;
              r34 = r31[0];
              r31 = r31[1];
              r31 = r31[38];
              r31 = Reflect.apply(r34, r28, [r31]);
              r36 = r31.noteRouteSwitch;
              r35 = r21[32];
              r31 = r32[0];
              r34 = r21[18];
              r34 = r34.length;
              r31 = r31 + r5;
              r31 = Reflect.apply(r36, r28, [r35, r31, r34]);
              r21[33] = r25;
            case 4335:
              handler = 5101;
              r35 = r33.url;
              r34 = r21[22];
              r31 = r21[6];
              r34 = Reflect.apply(r34, r29, [r31]);
              r31 = H.globalValue("HermesInternal");
              r31 = r31.concat;
              r34 = Reflect.apply(r31, r24, [r35, r34]);
              r32[2] = r34;
              r35 = H.globalValue("Date");
              r31 = r35.now;
              r31 = Reflect.apply(r31, r35, []);
              r32[3] = r31;
              r32[5] = r23;
              r32[6] = r22;
              r1[4] = r5;
              r35 = r21[24];
              r36 = H.globalValue("Date");
              r31 = r36.now;
              r31 = Reflect.apply(r31, r36, []);
              r37 = r35 - r31;
              if (r37 <= r29) { block = 4785; continue; }
              r32[5] = r25;
              r31 = r21.p.p;
              r36 = r31[0];
              r35 = r31[1];
              r35 = r35[32];
              r35 = Reflect.apply(r36, r28, [r35]);
              r39 = r35.beginActionRequest;
              r38 = r21[3];
              r36 = r21[6];
              r35 = r33.channel;
              r35 = Reflect.apply(r39, r28, [r38, r36, r35]);
              r32[6] = r35;
              r35 = r21[18];
              r35 = r35.length;
              r32 = r32[0];
              r32 = r35 - r32;
              r35 = r32 - r5;
              r38 = r37;
              if (!(r29 < r35)) { block = 4566; continue; }
              r40 = H.globalValue("Math");
              r39 = r40.min;
              r36 = r37 / r4;
              r32 = r21.p;
              r41 = r32[0];
              r32 = r41.budget;
              r32 = Reflect.apply(r32, r41, [r26]);
              r32 = r35 * r32;
              r32 = Reflect.apply(r39, r40, [r36, r32]);
              r38 = r37 - r32;
            case 4566:
              handler = 5101;
              r32 = r21[5];
              if (r32) { block = 4684; continue; }
              r32 = r38;
              if (!(r29 < r35)) { block = 4681; continue; }
              r39 = r21.p;
              r41 = r39[0];
              r40 = r41.isSuspectChannel;
              r36 = r33.channel;
              r35 = r33.url;
              r35 = Reflect.apply(r40, r41, [r36, r35]);
              r32 = r38;
              if (!r35) { block = 4681; continue; }
              r36 = H.globalValue("Math");
              r35 = r36.min;
              r40 = r39[0];
              r39 = r40.budget;
              r42 = r31[0];
              r41 = r31[1];
              r41 = r41[21];
              r41 = Reflect.apply(r42, r28, [r41]);
              r41 = r41.specBudgetOf;
              r33 = r33.channel;
              r33 = Reflect.apply(r41, r28, [r33]);
              r33 = Reflect.apply(r39, r40, [r33]);
              r32 = Reflect.apply(r35, r36, [r38, r33]);
            case 4681:
              handler = 5101;
              r37 = r32;
            case 4684:
              handler = 5101;
              r33 = r31[0];
              r32 = r31[1];
              r32 = r32[28];
              r32 = Reflect.apply(r33, r28, [r32]);
              r33 = r32.requestWithTimeout;
              r32 = r21[21];
              if (r32) { block = 4720; continue; }
              r32 = r21[1];
              block = 4730; continue;
            case 4720:
              handler = 5101;
              r35 = r21[21];
              r32 = r35.init;
            case 4730:
              handler = 5101;
              r36 = H.globalValue("Math");
              r35 = r36.max;
              r31 = r31[3];
              r31 = Reflect.apply(r35, r36, [r31, r37]);
              r32 = Reflect.apply(r33, r28, [r34, r32, r31]);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r31 = {value: null, done: false};
              r31.value = r32;
              return r31;
            case 4785:
              handler = 5101;
              r31 = r21.p.p;
              r32 = r31[0];
              r31 = r31[1];
              r31 = r31[28];
              r31 = Reflect.apply(r32, r28, [r31]);
              r33 = r31.timeoutError;
              r32 = r21[3];
              r31 = r21[6];
              r31 = Reflect.apply(r33, r28, [r32, r31]);
              throw r31;
            case 4828:
              handler = 5101;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r31 = {value: null, done: true};
              r31.value = r0;
              return r31;
            case 4847:
              handler = 5101;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 4856:
              handler = 5101;
              if (r3 === r5) { block = 5092; continue; }
              if (r3 === r4) { block = 5073; continue; }
              r31 = r1[2];
              r31[27] = r0;
              r32 = r31[2];
              r32 = Reflect.apply(r32, r29, []);
              r33 = r31[29];
              r32 = r31[27];
              r32 = Reflect.apply(r33, r29, [r32]);
              r31 = r31[16];
              r31 = Reflect.apply(r31, r29, []);
              if (!r31) { block = 4941; continue; }
              r31 = r1[1];
              r32 = r1[2];
              r32 = r32.p;
              r33 = r32[0];
              r32 = r33.noteChannelFailure;
              r31 = r31[1];
              r31 = Reflect.apply(r32, r33, [r31]);
            case 4941:
              handler = 5101;
              r32 = r1[1];
              r31 = r1[2];
              r32 = r32[0];
              r31 = r31[18];
              r31 = r31.length;
              r31 = r31 - r5;
              if (r32 === r31) { block = 5005; continue; }
              r31 = r1[1];
              r32 = r1[2];
              r31 = r31[0];
              r32[37] = r31;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r31 = {value: void 0, done: true};
              return r31;
            case 5005:
              handler = 5101;
              r31 = r1[2];
              r31 = r31[16];
              r31 = Reflect.apply(r31, r29, []);
              if (!r31) { block = 5047; continue; }
              r31 = r1[2];
              r32 = r31.p;
              r33 = r32[0];
              r32 = r33.noteRouteFailure;
              r31 = r31[13];
              r31 = Reflect.apply(r32, r33, [r31]);
            case 5047:
              handler = 5101;
              r31 = r1[2];
              r32 = r31[30];
              r32 = Reflect.apply(r32, r29, []);
              r32 = r31[34];
              r32 = Reflect.apply(r32, r29, []);
              r31 = r31[27];
              throw r31;
            case 5073:
              handler = 5101;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r31 = {value: null, done: true};
              r31.value = r0;
              return r31;
            case 5092:
              handler = 5101;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 5101:
              handler = -1;
              r31 = caught;
              r6 = r31;
              r1[3] = r31;
              r31 = r1[4];
              if (r29 === r31) { block = 5140; continue; }
              if (r5 === r31) { block = 5131; continue; }
              r1[5] = r30;
              block = 119; continue;
            case 5131:
              handler = -1;
              r1[5] = r5;
              block = 119; continue;
            case 5140:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 5149:
              handler = -1;
              if (r3 === r5) { block = 5181; continue; }
              if (r3 === r4) { block = 5169; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 5169:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 5181:
              handler = -1;
              throw r0;
            case 5183:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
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

  // F38924
  function make38924(env) {
    return H.capture(function fn38924() {
      "use strict";
      const get_p = env.p;
      const value = get_p[0];
      const get_unwrap = value.unwrap;
      const value2 = env[1];
      return Reflect.apply(get_unwrap, value, [value2, true]);
    }, env);
  }

  // F38925
  function make38925(env) {
    return H.capture(function fn38925(arg1) {
      "use strict";
      var r0, r1, r2, r3;
      r1 = arg1;
      r0 = {url: null, channel: null, transport: null};
      r2 = r1.url;
      r0.url = r2;
      r2 = r1.channel;
      r0.channel = r2;
      r3 = r1.transport;
      r2 = "mqtt";
      r1 = void 0;
      if (!(!(r3 === r2))) {
        r1 = r2;
      }
      r0.transport = r1;
      return r0;
    }, env);
  }

  // F38926 · onAdded
  function make38926(env) {
    return H.capture(function onAdded(arg1) {
      "use strict";
      const value = env[18];
      const get_push = value.push;
      const value2 = {url: null, channel: "custom", transport: "mqtt"};
      value2.url = arg1;
      Reflect.apply(get_push, value, [value2]);
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value3 = Reflect.apply(get_now, global_Date, []);
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const value4 = env.p.p;
      const value5 = value4[3];
      const get_p = env.p;
      const value6 = get_p[0];
      const get_budget = value6.budget;
      const value7 = Reflect.apply(get_budget, value6, ["suspect"]);
      const value8 = Reflect.apply(get_max, global_Math, [value5, value7]);
      const value9 = value3 + value8;
      env[24] = value9;
      return void 0;
    }, env);
  }

  // F38927
  function make38927(env) {
    return H.capture(function fn38927() {
      "use strict";
      const value = env.p.p;
      const value2 = value[0];
      const get_unwrap = value2.unwrap;
      const value3 = env[4];
      const value4 = env[0];
      const get_p = env.p;
      const value5 = get_p[18];
      const get_length = value5.length;
      const value6 = get_length - 1;
      const value7 = get_p[1];
      const get_signal = value7.signal;
      const value8 = value4 < value6;
      return Reflect.apply(get_unwrap, value2, [value3, value8, get_signal]);
    }, env);
  }

  return make1752(void 0);
};
