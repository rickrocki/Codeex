// Metro 1759 · adoptOutdoorRoute
module.exports = function(H) {
  // F1760
  function make1760(env) {
    return H.capture(function module1759(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[6] = make12154(void 0);
      scope[7] = make12155(void 0);
      scope[8] = make12156(scope);
      scope[9] = make12158(scope);
      scope[10] = make12160(scope);
      scope[11] = make12161(scope);
      const fn_adoptOutdoorRoute = make12162(scope);
      scope[12] = fn_adoptOutdoorRoute;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.adoptOutdoorRoute = fn_adoptOutdoorRoute;
      exports.noteRouteLearnProbe = make12153(scope);
      exports.raceOutdoorRoutes = make12157(scope);
      exports.rankOutdoorRoutes = make12159(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const global_Map = H.globalValue("Map");
      const value5 = Reflect.construct(global_Map, []);
      const value6 = H.isObject(value5) ? value5 : void 0;
      scope[3] = value6;
      const global_Map2 = H.globalValue("Map");
      const value7 = Reflect.construct(global_Map2, []);
      const value8 = H.isObject(value7) ? value7 : void 0;
      scope[4] = value8;
      scope[5] = 5000;
      return void 0;
    }, env);
  }

  // F12153 · noteRouteLearnProbe
  function make12153(env) {
    return H.capture(function noteRouteLearnProbe(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r9 = arguments[1];
      r0 = void 0;
      if (!(!(r9 === r0))) {
        r9 = "";
      }
      r5 = arguments[2];
      if (!(!(r5 === r0))) {
        r2 = globalThis;
        r3 = H.globalValue("performance");
        r2 = r3.now;
        r5 = Reflect.apply(r2, r3, []);
      }
      r7 = arg1;
      r2 = globalThis;
      r4 = H.globalValue("String");
      r1 = null;
      r3 = r7;
      if (!(!(r7 == r1))) {
        r3 = "";
      }
      r4 = Reflect.apply(r4, r0, [r3]);
      r3 = r4.trim;
      r6 = Reflect.apply(r3, r4, []);
      r4 = r6.replace;
      r8 = "";
      r3 = new RegExp("\\/+$", "");
      r3 = Reflect.apply(r4, r6, [r3, r8]);
      if (!(r3)) {
        return r0;
      }
      r3 = env;
      r4 = r3[4];
      r3 = r4.set;
      r6 = H.globalValue("String");
      if (!(!(r7 == r1))) {
        r7 = r8;
      }
      r7 = Reflect.apply(r6, r0, [r7]);
      r6 = r7.trim;
      r10 = Reflect.apply(r6, r7, []);
      r7 = r10.replace;
      r6 = new RegExp("\\/+$", "");
      r7 = Reflect.apply(r7, r10, [r6, r8]);
      r2 = H.globalValue("HermesInternal");
      r6 = r2.concat;
      r2 = "\u0000";
      r2 = Reflect.apply(r6, r8, [r9, r2, r7]);
      r2 = Reflect.apply(r3, r4, [r2, r5]);
      return r0;
    }, env);
  }

  // F12154 · suspendedOf
  function make12154(env) {
    return H.capture(function suspendedOf(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r5 = arg1;
      r4 = r5.suspendedAmong;
      r0 = null;
      r1 = r4 == r0;
      r2 = void 0;
      if (!(r1)) {
        r3 = arg2;
        r2 = Reflect.apply(r4, r5, [r3]);
      }
      if (!(!(r2 == r0))) {
        r2 = [];
      }
      return r2;
    }, env);
  }

  // F12155 · trimBase
  function make12155(env) {
    return H.capture(function trimBase(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg1;
      r1 = globalThis;
      r1 = H.globalValue("String");
      r0 = null;
      if (!(!(r2 == r0))) {
        r2 = "";
      }
      r0 = void 0;
      r2 = Reflect.apply(r1, r0, [r2]);
      r1 = r2.trim;
      r4 = Reflect.apply(r1, r2, []);
      r3 = r4.replace;
      r2 = "";
      r1 = new RegExp("\\/+$", "");
      r1 = Reflect.apply(r3, r4, [r1, r2]);
      return r1;
    }, env);
  }

  // F12156 · probeOptions
  function make12156(env) {
    return H.capture(function probeOptions(arg1, arg2, arg3) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_candidateProbeBudgetMs = value4.candidateProbeBudgetMs;
      const value5 = value2[3];
      const value6 = value(value5);
      const get_freshRouteLatencyOf = value6.freshRouteLatencyOf;
      const get_url = arg2.url;
      const value7 = get_freshRouteLatencyOf(get_url, arg3);
      const value8 = get_candidateProbeBudgetMs(value7);
      const value9 = {};
      const value10 = value2[4];
      const value11 = value(value10);
      const get_outdoorProbeOptions = value11.outdoorProbeOptions;
      const get_channel = arg2.channel;
      const value12 = get_outdoorProbeOptions(get_channel, value8);
      H.spread(value9, value12);
      const get_channel2 = arg2.channel;
      H.own(value9, "channel", get_channel2);
      const get_session = arg1.session;
      const get_instanceId = get_session.instanceId;
      H.own(value9, "instanceId", get_instanceId);
      return value9;
    }, env);
  }

  // F12157 · raceOutdoorRoutes
  function make12157(env) {
    return H.capture(function raceOutdoorRoutes(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[9];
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

  // F12158 · _raceOutdoorRoutes
  function make12158(env) {
    return H.capture(function _raceOutdoorRoutes() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23595(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[9] = r2;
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

  // F12159 · rankOutdoorRoutes
  function make12159(env) {
    return H.capture(function rankOutdoorRoutes(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[10];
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

  // F12160 · _rankOutdoorRoutes
  function make12160(env) {
    return H.capture(function _rankOutdoorRoutes() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23596(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[10] = r2;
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

  // F12161 · adoptLeader
  function make12161(env) {
    return H.capture(function adoptLeader(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r4 = env;
      r6 = arg1;
      r9 = arg2;
      r5 = r4[0];
      r3 = r4[1];
      r3 = r3[3];
      r0 = void 0;
      r3 = Reflect.apply(r5, r0, [r3]);
      r8 = r3.orderRouteCandidates;
      r3 = r6.session;
      r7 = r3.baseUrl;
      r3 = r6.suspendedAmong;
      r1 = null;
      r2 = r3 == r1;
      r5 = void 0;
      if (!(r2)) {
        r5 = Reflect.apply(r3, r6, [r9]);
      }
      if (!(!(r5 == r1))) {
        r5 = [];
      }
      r10 = arg3;
      r14 = void 0;
      r13 = r9;
      r12 = r7;
      r11 = r5;
      r3 = Reflect.apply(r8, r14, [r13, r12, r11, r10]);
      r3 = r3[0];
      if (r3) {
        r5 = r4[12];
        r4 = r3.url;
        r3 = r3.channel;
        r1 = Reflect.apply(r5, r0, [r6, r4, r3]);
      }
      return r0;
    }, env);
  }

  // F12162 · adoptOutdoorRoute
  function make12162(env) {
    return H.capture(function adoptOutdoorRoute(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r6 = env;
      r5 = arg2;
      r11 = r6[7];
      r3 = globalThis;
      r4 = H.globalValue("String");
      r2 = null;
      if (!(!(r5 == r2))) {
        r5 = "";
      }
      r0 = void 0;
      r5 = Reflect.apply(r4, r0, [r5]);
      r4 = r5.trim;
      r7 = Reflect.apply(r4, r5, []);
      r5 = r7.replace;
      r8 = "";
      r4 = new RegExp("\\/+$", "");
      r4 = Reflect.apply(r5, r7, [r4, r8]);
      if (!(r4)) {
        r1 = false;
        return r1;
      }
      r5 = arg1;
      r9 = arg3;
      r7 = "ipv6";
      if (!(r9 === r7)) {
        r7 = "lan";
        if (!(r9 === r7)) {
          r1 = false;
          return r1;
        }
        r7 = r6[0];
        r6 = r6[1];
        r9 = r6[12];
        r9 = Reflect.apply(r7, r0, [r9]);
        r10 = r9.urlDialBase;
        r9 = r5.session;
        r9 = r9.lanManualBaseUrl;
        r9 = Reflect.apply(r10, r0, [r9]);
        if (!(r4 === r9)) {
          r10 = new RegExp("^https?:\\/\\/(?:127(?:\\.\\d+){3}|localhost|\\[::1\\])(?::|\\/|$)", "i");
          r9 = r10.test;
          r9 = Reflect.apply(r9, r10, [r4]);
          if (!(r9)) {
            r9 = r5.session;
            r9 = r9.tcpBaseUrl;
            r10 = [];
            r10[0] = r9;
            r9 = r5.session;
            r9 = r9.tunnelBaseUrl;
            r10[1] = r9;
            r9 = r5.session;
            r9 = r9.p2pBaseUrl;
            r10[2] = r9;
            r9 = r5.session;
            r12 = r9.tcpTarget;
            r9 = r8;
            if (r12) {
              r12 = r5.session;
              r14 = r12.tcpTarget;
              r12 = H.globalValue("HermesInternal");
              r13 = r12.concat;
              r12 = "http://";
              r9 = Reflect.apply(r13, r12, [r14]);
            }
            r10[3] = r9;
            r9 = r10.map;
            r10 = Reflect.apply(r9, r10, [r11]);
            r9 = r10.includes;
            r9 = Reflect.apply(r9, r10, [r4]);
            if (!(r9)) {
              r6 = r6[12];
              r6 = Reflect.apply(r7, r0, [r6]);
              r7 = r6.urlDialBase;
              r6 = r5.session;
              r6 = r6.lanBaseUrl;
              r6 = Reflect.apply(r7, r0, [r6]);
              if (!(!(r4 === r6))) {
                r1 = true;
                return r1;
              }
              r1 = false;
              return r1;
            }
          }
        }
        r1 = false;
        return r1;
      }
      r6 = r5.session;
      r6 = r6.ipv6BaseUrl;
      r3 = H.globalValue("String");
      if (!(!(r6 == r2))) {
        r6 = r8;
      }
      r6 = Reflect.apply(r3, r0, [r6]);
      r3 = r6.trim;
      r7 = Reflect.apply(r3, r6, []);
      r6 = r7.replace;
      r3 = new RegExp("\\/+$", "");
      r3 = Reflect.apply(r6, r7, [r3, r8]);
      r6 = r5.session;
      r6.ipv6BaseUrl = r4;
      if (!(r3 === r4)) {
        r4 = r5.onSessionChanged;
        if (!(r4 == r2)) {
          r3 = r5.session;
          r3 = Reflect.apply(r4, r5, [r3]);
        }
      }
      r2 = true;
      return r2;
    }, env);
  }

  // F23595
  function make23595(env) {
    return H.capture(function fn23595(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[5] = 0;
      scope[4] = 0;
      return H.generator(make32210(scope));
    }, env);
  }

  // F23596
  function make23596(env) {
    return H.capture(function fn23596(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[3] = 0;
      scope[6] = 0;
      scope[5] = 0;
      return H.generator(make32211(scope));
    }, env);
  }

  // F32210 · ?anon_0_
  function make32210(env) {
    return H.capture(function fn32210(arg1) {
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
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 672; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r12 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = void 0;
              r9 = env.p;
              r8 = null;
              if (r12 === r7) { block = 638; continue; }
            case 51:
              handler = 603;
              r2 = r4;
              r1[5] = r4;
              r12 = r1[2];
              if (r11 === r12) { block = 263; continue; }
              if (r5 === r12) { block = 214; continue; }
              if (r3 === r5) { block = 205; continue; }
              if (r3 === r4) { block = 146; continue; }
              r1[4] = r11;
              r12 = r1[1];
              r13 = r12[0];
              r13 = r13.outdoorRaceInFlight;
              r12 = r12[4];
              if (!(r13 === r12)) { block = 127; continue; }
              r12 = r1[1];
              r12 = r12[0];
              r12.outdoorRaceInFlight = r8;
            case 127:
              handler = 603;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r12 = {value: void 0, done: true};
              return r12;
            case 146:
              handler = 603;
              r1[4] = r11;
              r12 = r1[1];
              r13 = r12[0];
              r13 = r13.outdoorRaceInFlight;
              r12 = r12[4];
              if (!(r13 === r12)) { block = 186; continue; }
              r12 = r1[1];
              r12 = r12[0];
              r12.outdoorRaceInFlight = r8;
            case 186:
              handler = 603;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 205:
              handler = 603;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 214:
              handler = 603;
              r13 = r1[1];
              r12 = r1[3];
              r6 = r12;
              r1[4] = r11;
              r14 = r13[0];
              r14 = r14.outdoorRaceInFlight;
              r13 = r13[4];
              if (!(r14 === r13)) { block = 261; continue; }
              r13 = r1[1];
              r13 = r13[0];
              r13.outdoorRaceInFlight = r8;
            case 261:
              handler = 603;
              throw r12;
            case 263:
              handler = 603;
              if (r3 === r5) { block = 594; continue; }
              if (r3 === r4) { block = 575; continue; }
              r13 = H.scope(r9);
              r1[1] = r13;
              r12 = r1[0];
              r13[0] = r12;
              r13[1] = r10;
              r13[2] = r10;
              r13[3] = r10;
              r13[4] = r10;
              r14 = r12.outdoorRaceInFlight;
              if (r14) { block = 550; continue; }
              r16 = r9[0];
              r14 = r9[1];
              r15 = r14[4];
              r15 = Reflect.apply(r16, r10, [r15]);
              r18 = r15.outdoorRoutes;
              r17 = r12.session;
              r15 = {ipv6Allowed: null, candidates: null};
              r19 = r14[5];
              r19 = Reflect.apply(r16, r10, [r19]);
              r19 = r19.acceptsIpv6Candidates;
              r19 = Reflect.apply(r19, r10, []);
              r15.ipv6Allowed = r19;
              r19 = r12.connectionRoutes;
              r19 = Reflect.apply(r19, r12, []);
              r15.candidates = r19;
              r15 = Reflect.apply(r18, r10, [r17, r15]);
              r13[1] = r15;
              r15 = r15.length;
              if (r15 === r11) { block = 531; continue; }
              r15 = r14[6];
              r15 = Reflect.apply(r16, r10, [r15]);
              r17 = r15.sessionDeviceId;
              r15 = r12.session;
              r15 = Reflect.apply(r17, r10, [r15]);
              r13[2] = r15;
              r14 = r14[7];
              r14 = Reflect.apply(r16, r10, [r14]);
              r14 = r14.routeFactsGeneration;
              r14 = Reflect.apply(r14, r10, [r15]);
              r13[3] = r14;
              r14 = r9[2];
              r15 = r14.default;
              r14 = make36795(r13);
              r14 = Reflect.apply(r15, r10, [r14]);
              r14 = Reflect.apply(r14, r10, []);
              r13[4] = r14;
              r12.outdoorRaceInFlight = r14;
              r1[4] = r5;
              r1[2] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 531:
              handler = 603;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {value: void 0, done: true};
              return r13;
            case 550:
              handler = 603;
              r13 = r12.outdoorRaceInFlight;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r13;
              return r12;
            case 575:
              handler = 603;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 594:
              handler = 603;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 603:
              handler = -1;
              r12 = caught;
              r6 = r12;
              r1[3] = r12;
              r12 = r1[4];
              if (r11 === r12) { block = 629; continue; }
              r1[2] = r5;
              block = 51; continue;
            case 629:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 638:
              handler = -1;
              if (r3 === r5) { block = 670; continue; }
              if (r3 === r4) { block = 658; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 658:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 670:
              handler = -1;
              throw r0;
            case 672:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F32211 · ?anon_0_
  function make32211(env) {
    return H.capture(function fn32211(arg1, arg2) {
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
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1089; continue; }
              r0 = arg2;
              r3 = arg1;
              r13 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = void 0;
              r10 = globalThis;
              r9 = null;
              r8 = env.p;
              if (r13 === r7) { block = 1055; continue; }
            case 53:
              handler = 1020;
              r2 = r4;
              r1[6] = r4;
              r13 = r1[3];
              if (r12 === r13) { block = 265; continue; }
              if (r5 === r13) { block = 216; continue; }
              if (r3 === r5) { block = 207; continue; }
              if (r3 === r4) { block = 148; continue; }
              r1[5] = r12;
              r13 = r1[2];
              r14 = r13[0];
              r14 = r14.outdoorRankInFlight;
              r13 = r13[6];
              if (!(r14 === r13)) { block = 129; continue; }
              r13 = r1[2];
              r13 = r13[0];
              r13.outdoorRankInFlight = r9;
            case 129:
              handler = 1020;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r13 = {value: void 0, done: true};
              return r13;
            case 148:
              handler = 1020;
              r1[5] = r12;
              r13 = r1[2];
              r14 = r13[0];
              r14 = r14.outdoorRankInFlight;
              r13 = r13[6];
              if (!(r14 === r13)) { block = 188; continue; }
              r13 = r1[2];
              r13 = r13[0];
              r13.outdoorRankInFlight = r9;
            case 188:
              handler = 1020;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 207:
              handler = 1020;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 216:
              handler = 1020;
              r14 = r1[2];
              r13 = r1[4];
              r6 = r13;
              r1[5] = r12;
              r15 = r14[0];
              r15 = r15.outdoorRankInFlight;
              r14 = r14[6];
              if (!(r15 === r14)) { block = 263; continue; }
              r14 = r1[2];
              r14 = r14[0];
              r14.outdoorRankInFlight = r9;
            case 263:
              handler = 1020;
              throw r13;
            case 265:
              handler = 1020;
              if (r3 === r5) { block = 1011; continue; }
              if (r3 === r4) { block = 992; continue; }
              r14 = H.scope(r8);
              r1[2] = r14;
              r13 = r1[0];
              r14[0] = r13;
              r21 = r1[1];
              r14[1] = r11;
              r14[2] = r11;
              r14[3] = r11;
              r14[4] = r11;
              r14[5] = r11;
              r14[6] = r11;
              r15 = r13.outdoorRankInFlight;
              if (r15) { block = 967; continue; }
              r19 = r8[0];
              r15 = r8[1];
              r16 = r15[10];
              r16 = Reflect.apply(r19, r11, [r16]);
              r18 = r16.isInternalDirectChannel;
              r16 = r13.session;
              r17 = r16.connectionChannel;
              r16 = r13.session;
              r16 = r16.baseUrl;
              r22 = Reflect.apply(r18, r11, [r17, r16]);
              r16 = r15[4];
              r16 = Reflect.apply(r19, r11, [r16]);
              r18 = r16.outdoorRoutes;
              r17 = r13.session;
              r16 = {ipv6Allowed: null, includeInternalDirect: null, candidates: null};
              r20 = r15[5];
              r20 = Reflect.apply(r19, r11, [r20]);
              r20 = r20.acceptsIpv6Candidates;
              r20 = Reflect.apply(r20, r11, []);
              r16.ipv6Allowed = r20;
              r16.includeInternalDirect = r22;
              r20 = r13.connectionRoutes;
              r20 = Reflect.apply(r20, r13, []);
              r16.candidates = r20;
              r16 = Reflect.apply(r18, r11, [r17, r16]);
              r14[1] = r16;
              r18 = H.globalValue("performance");
              r17 = r18.now;
              r17 = Reflect.apply(r17, r18, []);
              r14[2] = r17;
              r18 = r15[4];
              r18 = Reflect.apply(r19, r11, [r18]);
              r20 = r18.shouldRankOutdoorRoutes;
              r18 = {routes: null, onInternalLan: null, online: null, stress: null, now: null, lastAt: null};
              r23 = r16.length;
              r18.routes = r23;
              r18.onInternalLan = r22;
              r18.online = r21;
              r21 = r15[11];
              r21 = Reflect.apply(r19, r11, [r21]);
              r21 = r21.currentNetworkStress;
              r21 = Reflect.apply(r21, r11, []);
              r18.stress = r21;
              r18.now = r17;
              r21 = r13.lastOutdoorRankAt;
              r18.lastAt = r21;
              r18 = Reflect.apply(r20, r11, [r18]);
              if (r18) { block = 594; continue; }
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r18 = {value: void 0, done: true};
              return r18;
            case 594:
              handler = 1020;
              r18 = r15[6];
              r18 = Reflect.apply(r19, r11, [r18]);
              r20 = r18.sessionDeviceId;
              r18 = r13.session;
              r18 = Reflect.apply(r20, r11, [r18]);
              r14[3] = r18;
              r20 = r15[7];
              r20 = Reflect.apply(r19, r11, [r20]);
              r20 = r20.routeFactsGeneration;
              r24 = Reflect.apply(r20, r11, [r18]);
              r14[4] = r24;
              r22 = r8[3];
              r20 = r22.get;
              r20 = Reflect.apply(r20, r22, [r18]);
              r23 = r20 == r9;
              r21 = void 0;
              if (r23) { block = 676; continue; }
              r21 = r20.generation;
            case 676:
              handler = 1020;
              r23 = 0;
              if (!(r21 === r24)) { block = 728; continue; }
              r21 = r20.cursor;
              r26 = H.globalValue("Math");
              r25 = r26.max;
              r20 = r15[4];
              r20 = Reflect.apply(r19, r11, [r20]);
              r20 = r20.MAX_RANK_PROBES;
              r20 = r20 - r5;
              r20 = Reflect.apply(r25, r26, [r5, r20]);
              r23 = r21 + r20;
            case 728:
              handler = 1020;
              r21 = r22.set;
              r20 = {generation: null, cursor: null};
              r20.generation = r24;
              r20.cursor = r23;
              r20 = Reflect.apply(r21, r22, [r18, r20]);
              r20 = r15[4];
              r20 = Reflect.apply(r19, r11, [r20]);
              r22 = r20.pickRankProbes;
              r20 = r13.session;
              r29 = r20.baseUrl;
              r20 = r15[4];
              r20 = Reflect.apply(r19, r11, [r20]);
              r28 = r20.MAX_RANK_PROBES;
              r31 = void 0;
              r30 = r16;
              r27 = r23;
              r22 = Reflect.apply(r22, r31, [r30, r29, r28, r27]);
              r20 = r22.length;
              if (r20 === r12) { block = 948; continue; }
              r21 = r22.filter;
              r20 = make36796(r14);
              r20 = Reflect.apply(r21, r22, [r20]);
              r14[5] = r20;
              r13.lastOutdoorRankAt = r17;
              r17 = r15[3];
              r17 = Reflect.apply(r19, r11, [r17]);
              r17 = r17.advanceRouteEvidenceRound;
              r16 = r16.length;
              r15 = r15[4];
              r15 = Reflect.apply(r19, r11, [r15]);
              r15 = r15.MAX_RANK_PROBES;
              r15 = Reflect.apply(r17, r11, [r16, r15, r18]);
              r15 = r8[2];
              r16 = r15.default;
              r15 = make36797(r14);
              r15 = Reflect.apply(r16, r11, [r15]);
              r15 = Reflect.apply(r15, r11, []);
              r14[6] = r15;
              r13.outdoorRankInFlight = r15;
              r1[5] = r5;
              r1[3] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 948:
              handler = 1020;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 967:
              handler = 1020;
              r14 = r13.outdoorRankInFlight;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r14;
              return r13;
            case 992:
              handler = 1020;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 1011:
              handler = 1020;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 1020:
              handler = -1;
              r13 = caught;
              r6 = r13;
              r1[4] = r13;
              r13 = r1[5];
              if (r12 === r13) { block = 1046; continue; }
              r1[3] = r5;
              block = 53; continue;
            case 1046:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 1055:
              handler = -1;
              if (r3 === r5) { block = 1087; continue; }
              if (r3 === r4) { block = 1075; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1075:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1087:
              handler = -1;
              throw r0;
            case 1089:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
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

  // F36795
  function make36795(env) {
    return H.capture(function fn36795() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[3] = 0;
      scope[2] = 0;
      return H.generator(make38342(scope));
    }, env);
  }

  // F36796
  function make36796(env) {
    return H.capture(function fn36796(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r4 = env;
      r5 = arg1;
      r6 = r5.url;
      r10 = r4[3];
      r8 = r4[2];
      r4 = globalThis;
      r5 = H.globalValue("String");
      r0 = null;
      if (!(!(r6 == r0))) {
        r6 = "";
      }
      r7 = env.p;
      r1 = void 0;
      r6 = Reflect.apply(r5, r1, [r6]);
      r5 = r6.trim;
      r11 = Reflect.apply(r5, r6, []);
      r6 = r11.replace;
      r9 = "";
      r5 = new RegExp("\\/+$", "");
      r6 = Reflect.apply(r6, r11, [r5, r9]);
      r4 = H.globalValue("HermesInternal");
      r5 = r4.concat;
      r4 = "\u0000";
      r6 = Reflect.apply(r5, r9, [r10, r4, r6]);
      r5 = r7[4];
      r4 = r5.get;
      r4 = Reflect.apply(r4, r5, [r6]);
      r0 = false;
      if (!(r4 === r1)) {
        r4 = r8 - r4;
        r1 = r7[5];
        r0 = true;
        if (!(!(r4 > r1))) {
          r4 = r5.delete;
          r4 = Reflect.apply(r4, r5, [r6]);
          r0 = false;
        }
      }
      r0 = !r0;
      return r0;
    }, env);
  }

  // F36797
  function make36797(env) {
    return H.capture(function fn36797() {
      const scope = H.scope(env);
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make38343(scope));
    }, env);
  }

  // F38342 · ?anon_0_
  function make38342(env) {
    return H.capture(function fn38342() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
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
              if (r0 === r4) { block = 625; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = env.p;
              r11 = void 0;
              r10 = r12.p;
              r9 = globalThis;
              r8 = "";
              if (r6 === r7) { block = 591; continue; }
            case 59:
              handler = 563;
              r2 = r4;
              r1[3] = r4;
              r6 = r1[1];
              if (r13 === r6) { block = 291; continue; }
              if (r5 === r6) { block = 268; continue; }
              if (r3 === r5) { block = 259; continue; }
              if (r3 === r4) { block = 236; continue; }
              r6 = r1[0];
              r14 = r6.p;
              r15 = r14[0];
              r14 = r14[1];
              r14 = r14[6];
              r14 = Reflect.apply(r15, r11, [r14]);
              r15 = r14.sessionDeviceId;
              r14 = r6[0];
              r14 = r14.session;
              r14 = Reflect.apply(r15, r11, [r14]);
              r6 = r6[2];
              if (!(r14 === r6)) { block = 230; continue; }
              r6 = r1[0];
              r14 = r6.p;
              r15 = r14[0];
              r14 = r14[1];
              r14 = r14[7];
              r14 = Reflect.apply(r15, r11, [r14]);
              r15 = r14.routeFactsGeneration;
              r14 = r6[2];
              r14 = Reflect.apply(r15, r11, [r14]);
              r6 = r6[3];
              if (!(r14 === r6)) { block = 230; continue; }
              r6 = r1[0];
              r14 = r6.p;
              r16 = r14[11];
              r15 = r6[0];
              r14 = r6[1];
              r6 = r6[2];
              r6 = Reflect.apply(r16, r11, [r15, r14, r6]);
            case 230:
              handler = 563;
              r1[2] = r13;
              block = 272; continue;
            case 236:
              handler = 563;
              r1[2] = r13;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 259:
              handler = 563;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 268:
              handler = 563;
              r1[2] = r13;
            case 272:
              handler = 563;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 291:
              handler = 563;
              if (r3 === r5) { block = 554; continue; }
              if (r3 === r4) { block = 535; continue; }
              r1[0] = r12;
              r6 = H.scope(r12);
              r6[0] = r11;
              r6[1] = r11;
              r1[2] = r5;
              r15 = r10[7];
              r14 = r12[0];
              r14 = r14.session;
              r14 = r14.baseUrl;
              r14 = Reflect.apply(r15, r11, [r14]);
              r6[0] = r14;
              r16 = H.globalValue("Set");
              r17 = r10[6];
              r15 = r12[0];
              r14 = r12[1];
              r20 = Reflect.apply(r17, r11, [r15, r14]);
              r15 = void 0;
              r21 = r15;
              r14 = Reflect.construct(r16, [r20]);
              r14 = H.isObject(r14) ? r14 : r15;
              r6[1] = r14;
              r15 = r10[0];
              r14 = r10[1];
              r14 = r14[4];
              r14 = Reflect.apply(r15, r11, [r14]);
              r15 = r14.pickRankProbes;
              r16 = r12[1];
              r14 = r16.filter;
              r6 = make38928(r6);
              r14 = Reflect.apply(r14, r16, [r6]);
              r16 = r10[0];
              r6 = r10[1];
              r6 = r6[4];
              r6 = Reflect.apply(r16, r11, [r6]);
              r6 = r6.MAX_RANK_PROBES;
              r15 = Reflect.apply(r15, r11, [r14, r8, r6]);
              r14 = r10[0];
              r6 = r10[1];
              r6 = r6[4];
              r6 = Reflect.apply(r14, r11, [r6]);
              r14 = r6.raceFirstReachable;
              r6 = make38929(r12);
              r6 = Reflect.apply(r6, r11, []);
              r14 = Reflect.apply(r14, r11, [r15, r6]);
              r1[1] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r14;
              return r6;
            case 535:
              handler = 563;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 554:
              handler = 563;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 563:
              handler = -1;
              r6 = caught;
              r14 = r1[2];
              if (r13 === r14) { block = 582; continue; }
              r1[1] = r5;
              block = 59; continue;
            case 582:
              handler = -1;
              r2 = r7;
              r1[3] = r7;
              throw r6;
            case 591:
              handler = -1;
              if (r3 === r5) { block = 623; continue; }
              if (r3 === r4) { block = 611; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 611:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 623:
              handler = -1;
              throw r0;
            case 625:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r20 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r20);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38343 · ?anon_0_
  function make38343(env) {
    return H.capture(function fn38343() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, step;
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
              if (r0 === r4) { block = 705; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r12 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = env.p;
              r9 = void 0;
              r8 = globalThis;
              if (r12 === r7) { block = 671; continue; }
            case 51:
              handler = 623;
              r2 = r4;
              r1[7] = r4;
              r12 = r1[6];
              if (r11 === r12) { block = 486; continue; }
              if (r5 === r12) { block = 463; continue; }
              if (r4 === r12) { block = 100; continue; }
              r12 = r1[4];
              r6 = r12;
              r1[5] = r5;
              r13 = r1[0];
              H.close(r13, true);
              throw r12;
            case 100:
              handler = 623;
              if (r3 === r5) { block = 454; continue; }
              if (r3 === r4) { block = 431; continue; }
              r13 = r1[2];
              r12 = r1[3];
              r13[0] = r0;
              r13 = r12.p;
              r14 = r13[0];
              r13 = r13[1];
              r13 = r13[6];
              r13 = Reflect.apply(r14, r9, [r13]);
              r14 = r13.sessionDeviceId;
              r13 = r12[0];
              r13 = r13.session;
              r13 = Reflect.apply(r14, r9, [r13]);
              r12 = r12[3];
              if (!(r13 === r12)) { block = 408; continue; }
              r12 = r1[3];
              r13 = r12.p;
              r14 = r13[0];
              r13 = r13[1];
              r13 = r13[7];
              r13 = Reflect.apply(r14, r9, [r13]);
              r14 = r13.routeFactsGeneration;
              r13 = r12[3];
              r13 = Reflect.apply(r14, r9, [r13]);
              r12 = r12[4];
              if (!(r13 === r12)) { block = 408; continue; }
              r12 = r1[2];
              r12 = r12[0];
              r1[1] = r12;
              r13 = r12;
              r12 = H.begin(r13);
              r1[1] = r13;
              r1[0] = r12;
            case 255:
              handler = 623;
              r13 = r1[1];
              r12 = r1[0];
              step = H.next(r12); if (step) { r14 = step.value; } else { r12 = r14 = void 0; };
              r1[0] = r12;
              if (r12 === r9) { block = 371; continue; }
              r12 = r1[2];
              r13 = r1[3];
              r1[5] = r4;
              r15 = r14.route;
              r12[1] = r15;
              r14 = r14.detail;
              r12[2] = r14;
              r14 = r13.p;
              r15 = r14[0];
              r14 = r14[1];
              r14 = r14[7];
              r14 = Reflect.apply(r15, r9, [r14]);
              r16 = r14.recordRouteProbe;
              r14 = r12[1];
              r20 = r14.url;
              r19 = r12[2];
              r18 = r13[3];
              r12 = r12[1];
              r17 = r12.channel;
              r21 = void 0;
              r12 = Reflect.apply(r16, r21, [r20, r19, r18, r17]);
              r1[5] = r5;
              block = 255; continue;
            case 371:
              handler = 623;
              r12 = r1[3];
              r13 = r12.p;
              r15 = r13[11];
              r14 = r12[0];
              r13 = r12[1];
              r12 = r12[3];
              r12 = Reflect.apply(r15, r9, [r14, r13, r12]);
              r1[5] = r11;
              block = 467; continue;
            case 408:
              handler = 623;
              r1[5] = r11;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r12 = {value: void 0, done: true};
              return r12;
            case 431:
              handler = 623;
              r1[5] = r11;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 454:
              handler = 623;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 463:
              handler = 623;
              r1[5] = r11;
            case 467:
              handler = 623;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r12 = {value: void 0, done: true};
              return r12;
            case 486:
              handler = 623;
              if (r3 === r5) { block = 614; continue; }
              if (r3 === r4) { block = 595; continue; }
              r1[3] = r10;
              r12 = H.scope(r10);
              r1[2] = r12;
              r12[0] = r9;
              r12[1] = r9;
              r12[2] = r9;
              r1[5] = r5;
              r14 = H.globalValue("Promise");
              r13 = r14.all;
              r16 = r10[5];
              r15 = r16.map;
              r12 = make38930(r10);
              r12 = Reflect.apply(r12, r9, []);
              r12 = Reflect.apply(r15, r16, [r12]);
              r13 = Reflect.apply(r13, r14, [r12]);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r12 = {value: null, done: false};
              r12.value = r13;
              return r12;
            case 595:
              handler = 623;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 614:
              handler = 623;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 623:
              handler = -1;
              r12 = caught;
              r6 = r12;
              r1[4] = r12;
              r12 = r1[5];
              if (r11 === r12) { block = 662; continue; }
              if (r5 === r12) { block = 653; continue; }
              r1[6] = r7;
              block = 51; continue;
            case 653:
              handler = -1;
              r1[6] = r5;
              block = 51; continue;
            case 662:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 671:
              handler = -1;
              if (r3 === r5) { block = 703; continue; }
              if (r3 === r4) { block = 691; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 691:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 703:
              handler = -1;
              throw r0;
            case 705:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r20 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r20);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38928
  function make38928(env) {
    return H.capture(function fn38928(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r6 = arg1;
      r7 = r6.url;
      r3 = globalThis;
      r5 = H.globalValue("String");
      r2 = null;
      if (!(!(r7 == r2))) {
        r7 = "";
      }
      r4 = env;
      r1 = void 0;
      r7 = Reflect.apply(r5, r1, [r7]);
      r5 = r7.trim;
      r9 = Reflect.apply(r5, r7, []);
      r7 = r9.replace;
      r8 = "";
      r5 = new RegExp("\\/+$", "");
      r7 = Reflect.apply(r7, r9, [r5, r8]);
      r5 = r4[0];
      r0 = r7 !== r5;
      if (r0) {
        r5 = r4[1];
        r4 = r5.has;
        r6 = r6.url;
        r3 = H.globalValue("String");
        if (!(!(r6 == r2))) {
          r6 = r8;
        }
        r6 = Reflect.apply(r3, r1, [r6]);
        r3 = r6.trim;
        r7 = Reflect.apply(r3, r6, []);
        r6 = r7.replace;
        r3 = new RegExp("\\/+$", "");
        r3 = Reflect.apply(r6, r7, [r3, r8]);
        r3 = Reflect.apply(r4, r5, [r3]);
        r0 = !r3;
      }
      return r0;
    }, env);
  }

  // F38929
  function make38929(env) {
    return H.capture(function fn38929() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make39200(scope);
      const value3 = get_default(value2);
      scope[0] = value3;
      return make39201(scope);
    }, env);
  }

  // F38930
  function make38930(env) {
    return H.capture(function fn38930() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make39202(scope);
      const value3 = get_default(value2);
      scope[0] = value3;
      return make39203(scope);
    }, env);
  }

  // F39200
  function make39200(env) {
    return H.capture(function fn39200(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make39283(scope));
    }, env);
  }

  // F39201
  function make39201(env) {
    return H.capture(function fn39201(arg1) {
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

  // F39202
  function make39202(env) {
    return H.capture(function fn39202(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make39284(scope));
    }, env);
  }

  // F39203
  function make39203(env) {
    return H.capture(function fn39203(arg1) {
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

  // F39283 · ?anon_0_
  function make39283(env) {
    return H.capture(function fn39283(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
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
              if (r0 === r4) { block = 654; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 617; continue; }
              handler = 606;
              r2 = r4;
              r1[4] = r4;
              r5 = r1[3];
              r8 = 0;
              if (r8 === r5) { block = 365; continue; }
              r5 = 1;
              if (r3 === r5) { block = 356; continue; }
              if (r3 === r4) { block = 337; continue; }
              r7 = r1[1];
              r5 = r1[2];
              r7[1] = r0;
              r7 = r5.p.p;
              r9 = r7[0];
              r7 = r7[1];
              r7 = r7[6];
              r12 = void 0;
              r7 = Reflect.apply(r9, r12, [r7]);
              r9 = r7.sessionDeviceId;
              r5 = r5.p;
              r7 = r5[0];
              r7 = r7.session;
              r7 = Reflect.apply(r9, r12, [r7]);
              r5 = r5[2];
              if (!(r7 === r5)) { block = 322; continue; }
              r5 = r1[2];
              r7 = r5.p.p;
              r9 = r7[0];
              r7 = r7[1];
              r7 = r7[7];
              r7 = Reflect.apply(r9, r12, [r7]);
              r9 = r7.routeFactsGeneration;
              r5 = r5.p;
              r7 = r5[2];
              r7 = Reflect.apply(r9, r12, [r7]);
              r5 = r5[3];
              if (!(r7 === r5)) { block = 322; continue; }
              r5 = r1[1];
              r7 = r1[2];
              r9 = r7.p.p;
              r10 = r9[0];
              r9 = r9[1];
              r9 = r9[7];
              r9 = Reflect.apply(r10, r12, [r9]);
              r11 = r9.recordRouteProbe;
              r9 = r5[0];
              r10 = r9.url;
              r9 = {};
              r18 = r5[1];
              r19 = r9;
              r13 = H.spread(r19, r18);
              H.own(r9, "attempts", r8);
              r7 = r7.p;
              r17 = r7[2];
              r7 = r5[0];
              r16 = r7.channel;
              r20 = void 0;
              r19 = r10;
              r18 = r9;
              r7 = Reflect.apply(r11, r20, [r19, r18, r17, r16]);
              r5 = r5[1];
              r7 = r5.minMs;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 322:
              handler = 606;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              return r5;
            case 337:
              handler = 606;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 356:
              handler = 606;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 365:
              handler = 606;
              r5 = 1;
              if (r3 === r5) { block = 597; continue; }
              if (r3 === r4) { block = 578; continue; }
              r8 = env.p;
              r1[2] = r8;
              r9 = H.scope(null);
              r1[1] = r9;
              r7 = r1[0];
              r9[0] = r7;
              r10 = void 0;
              r9[1] = r10;
              r11 = r8.p.p;
              r12 = r11[8];
              r8 = r8.p;
              r9 = r8[0];
              r8 = r8[2];
              r12 = Reflect.apply(r12, r10, [r9, r7, r8]);
              r9 = r11[0];
              r8 = r11[1];
              r8 = r8[8];
              r8 = Reflect.apply(r9, r10, [r8]);
              r9 = r8.probeRoundTripDetail;
              r8 = r7.url;
              r7 = {};
              r19 = r7;
              r18 = r12;
              r13 = H.spread(r19, r18);
              H.own(r7, "attempts", r5);
              r13 = globalThis;
              r14 = H.globalValue("Math");
              r13 = r14.min;
              r15 = r11[0];
              r11 = r11[1];
              r11 = r11[9];
              r11 = Reflect.apply(r15, r10, [r11]);
              r11 = r11.probeRoundBudgetMs;
              r12 = Reflect.apply(r11, r10, [r12]);
              r11 = 10000;
              r11 = Reflect.apply(r13, r14, [r11, r12]);
              H.own(r7, "timeoutMs", r11);
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 578:
              handler = 606;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 597:
              handler = 606;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 606:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 617:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 652; continue; }
              if (r3 === r4) { block = 640; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 640:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 652:
              handler = -1;
              throw r0;
            case 654:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F39284 · ?anon_0_
  function make39284(env) {
    return H.capture(function fn39284(arg1) {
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
              if (r0 === r4) { block = 327; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 290; continue; }
              handler = 279;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 128; continue; }
              r5 = 1;
              if (r3 === r5) { block = 119; continue; }
              if (r3 === r4) { block = 100; continue; }
              r5 = r1[1];
              H.own(r5, "detail", r0);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = r1[1];
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 100:
              handler = 279;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 119:
              handler = 279;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 128:
              handler = 279;
              r5 = 1;
              if (r3 === r5) { block = 270; continue; }
              if (r3 === r4) { block = 251; continue; }
              r7 = env.p;
              r13 = r1[0];
              r8 = {};
              r1[1] = r8;
              H.own(r8, "route", r13);
              r11 = r7.p.p;
              r9 = r11[0];
              r8 = r11[1];
              r8 = r8[8];
              r10 = void 0;
              r8 = Reflect.apply(r9, r10, [r8]);
              r9 = r8.probeRoundTripDetail;
              r8 = r13.url;
              r12 = r11[8];
              r7 = r7.p;
              r11 = r7[0];
              r7 = r7[3];
              r7 = Reflect.apply(r12, r10, [r11, r13, r7]);
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 251:
              handler = 279;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 270:
              handler = 279;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 279:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 290:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 325; continue; }
              if (r3 === r4) { block = 313; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 313:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 325:
              handler = -1;
              throw r0;
            case 327:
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

  return make1760(void 0);
};
