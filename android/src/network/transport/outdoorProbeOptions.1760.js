// Metro 1760 · outdoorProbeOptions
module.exports = function(H) {
  // F1761
  function make1761(env) {
    return H.capture(function module1760(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[6] = make12164(void 0);
      scope[9] = make12169(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.MAX_RANK_PROBES = void 0;
      exports.OUTDOOR_PROBE_TIMEOUT_MS = void 0;
      exports.OUTDOOR_RANK_HOME_INTERVAL_MS = void 0;
      exports.OUTDOOR_RANK_MIN_INTERVAL_MS = void 0;
      exports.outdoorProbeOptions = make12163(scope);
      exports.outdoorRoutes = make12165(scope);
      exports.pickRankProbes = make12167(scope);
      exports.raceFirstReachable = make12168(scope);
      exports.shouldRankOutdoorRoutes = make12166(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      exports.OUTDOOR_RANK_MIN_INTERVAL_MS = 20000;
      scope[3] = 20000;
      exports.OUTDOOR_RANK_HOME_INTERVAL_MS = 180000;
      scope[4] = 180000;
      exports.OUTDOOR_PROBE_TIMEOUT_MS = 2500;
      scope[5] = 2500;
      const value5 = {good: 1, shaky: 3, dead: 9};
      scope[7] = value5;
      exports.MAX_RANK_PROBES = 4;
      scope[8] = 4;
      return void 0;
    }, env);
  }

  // F12163 · outdoorProbeOptions
  function make12163(env) {
    return H.capture(function outdoorProbeOptions(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = env;
      r5 = r4[0];
      r3 = r4[1];
      r3 = r3[2];
      r1 = void 0;
      r3 = Reflect.apply(r5, r1, [r3]);
      r5 = r3.probeOptionsFor;
      r3 = arg1;
      r3 = Reflect.apply(r5, r1, [r3]);
      if (!(r3)) {
        r6 = arg2;
        r5 = void 0;
        if (!(!(typeof r6 === "number"))) {
          r7 = globalThis;
          r8 = H.globalValue("Number");
          r7 = r8.isFinite;
          r7 = Reflect.apply(r7, r8, [r6]);
          r5 = void 0;
          if (r7) {
            r0 = 0;
            r2 = r6 > r0;
            r5 = void 0;
            if (r2) {
              r5 = r6;
            }
          }
        }
        r2 = null;
        if (!(!(r5 == r2))) {
          r5 = r4[5];
        }
        r4 = {timeoutMs: null};
        r4.timeoutMs = r5;
        return r4;
      }
      return r3;
    }, env);
  }

  // F12164 · trimBase
  function make12164(env) {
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

  // F12165 · outdoorRoutes
  function make12165(env) {
    return H.capture(function outdoorRoutes(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      r6 = H.scope(env);
      r7 = arg1;
      r6[0] = r7;
      r14 = arg2;
      r6[1] = r14;
      r8 = r7.channelMode;
      r3 = null;
      if (!(!(r8 == r3))) {
        r8 = "auto";
      }
      r6[2] = r8;
      r12 = "lan";
      if (!(r8 === r12)) {
        r5 = "direct";
        if (!(r8 === r5)) {
          r5 = "tunnel";
          if (!(r8 === r5)) {
            r5 = "p2p";
            if (!(r8 === r5)) {
              r5 = "tcp";
              if (!(r8 === r5)) {
                r5 = "cloudflare";
                if (!(r8 === r5)) {
                  r10 = env;
                  r11 = r10[6];
                  r8 = r7.baseUrl;
                  r9 = globalThis;
                  r5 = H.globalValue("String");
                  if (!(!(r8 == r3))) {
                    r8 = "";
                  }
                  r2 = void 0;
                  r8 = Reflect.apply(r5, r2, [r8]);
                  r5 = r8.trim;
                  r13 = Reflect.apply(r5, r8, []);
                  r8 = r13.replace;
                  r16 = "";
                  r5 = new RegExp("\\/+$", "");
                  r13 = Reflect.apply(r8, r13, [r5, r16]);
                  if (!(r13)) {
                    r8 = r7.lanBaseUrl;
                    r5 = H.globalValue("String");
                    if (!(!(r8 == r3))) {
                      r8 = r16;
                    }
                    r8 = Reflect.apply(r5, r2, [r8]);
                    r5 = r8.trim;
                    r15 = Reflect.apply(r5, r8, []);
                    r8 = r15.replace;
                    r5 = new RegExp("\\/+$", "");
                    r13 = Reflect.apply(r8, r15, [r5, r16]);
                  }
                  r6[3] = r13;
                  r8 = r14.candidates;
                  if (!(!(r8 == r3))) {
                    r15 = r10[0];
                    r5 = r10[1];
                    r5 = r5[3];
                    r5 = Reflect.apply(r15, r2, [r5]);
                    r16 = r5.CHANNELS;
                    r15 = r16.filter;
                    r5 = make23597(r6);
                    r16 = Reflect.apply(r15, r16, [r5]);
                    r15 = r16.flatMap;
                    r5 = make23598(r6);
                    r8 = Reflect.apply(r15, r16, [r5]);
                  }
                  r5 = [];
                  r6[4] = r5;
                  r14 = r14.includeInternalDirect;
                  r1 = true;
                  r1 = r14 === r1;
                  if (r1) {
                    r14 = r10[0];
                    r10 = r10[1];
                    r10 = r10[4];
                    r10 = Reflect.apply(r14, r2, [r10]);
                    r10 = r10.directChannelKind;
                    r10 = Reflect.apply(r10, r2, [r13]);
                    r1 = r10 === r12;
                  }
                  r6[5] = r1;
                  r10 = H.globalValue("Set");
                  r12 = r7.relayBaseUrl;
                  r9 = [];
                  r9[0] = r12;
                  r12 = r7.relayUrls;
                  if (!(!(r12 == r3))) {
                    r12 = [];
                  }
                  r17 = 1;
                  r19 = r9;
                  r18 = r12;
                  r0 = H.append(r19, r18, r17);
                  r7 = r7.relayConfiguredUrls;
                  if (!(!(r7 == r3))) {
                    r7 = [];
                  }
                  r19 = r9;
                  r18 = r7;
                  r17 = r0;
                  r0 = H.append(r19, r18, r17);
                  r7 = r9.map;
                  r19 = Reflect.apply(r7, r9, [r11]);
                  r9 = void 0;
                  r20 = r9;
                  r7 = Reflect.construct(r10, [r19]);
                  r7 = H.isObject(r7) ? r7 : r9;
                  r6[6] = r7;
                  r7 = make23599(r6);
                  r9 = r8.find;
                  r6 = make23600(r6);
                  r6 = Reflect.apply(r9, r8, [r6]);
                  if (r6) {
                    r2 = Reflect.apply(r7, r2, [r6]);
                  }
                  r6 = r8.forEach;
                  r6 = Reflect.apply(r6, r8, [r7]);
                  return r5;
                }
              }
            }
          }
        }
      }
      r5 = [];
      return r5;
    }, env);
  }

  // F12166 · shouldRankOutdoorRoutes
  function make12166(env) {
    return H.capture(function shouldRankOutdoorRoutes(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8;
      r6 = arg1;
      r5 = r6.routes;
      r1 = 2;
      if (!(r5 < r1)) {
        r5 = r6.online;
        r3 = false;
        if (!(r5 === r3)) {
          r5 = env;
          r7 = r6.onInternalLan;
          if (!(r7)) {
            r2 = r5[3];
          } else {
            r2 = r5[4];
          }
          r7 = r5[7];
          r5 = r6.stress;
          r4 = null;
          if (!(!(r5 == r4))) {
            r5 = "good";
          }
          r5 = r7[r5];
          if (!(!(r5 == r4))) {
            r5 = 1;
          }
          r1 = r2 * r5;
          r7 = r6.now;
          r5 = r6.lastAt;
          r5 = r7 - r5;
          r6 = r6.lastAt;
          r0 = 0;
          r2 = r6 === r0;
          if (!(r2)) {
            r2 = r5 < r0;
          }
          if (!(r2)) {
            r2 = r5 >= r1;
          }
          return r2;
        }
        return r3;
      }
      r3 = false;
      return r3;
    }, env);
  }

  // F12167 · pickRankProbes
  function make12167(env) {
    return H.capture(function pickRankProbes(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = arguments[2];
            r3 = void 0;
            if (!(r10 === r3)) { block = 16; continue; }
            r5 = env;
            r10 = r5[8];
          case 16:
            r9 = arguments[3];
            if (!(r9 === r3)) { block = 25; continue; }
            r9 = 0;
          case 25:
            r7 = H.scope(null);
            r6 = arg1;
            r7[0] = r3;
            r7[1] = r3;
            r5 = r6.length;
            if (r5 <= r10) { block = 261; continue; }
            r8 = arg2;
            r5 = globalThis;
            r5 = H.globalValue("String");
            r4 = null;
            if (!(r8 == r4)) { block = 75; continue; }
            r8 = "";
          case 75:
            r8 = Reflect.apply(r5, r3, [r8]);
            r5 = r8.trim;
            r12 = Reflect.apply(r5, r8, []);
            r11 = r12.replace;
            r8 = "";
            r5 = new RegExp("\\/+$", "");
            r5 = Reflect.apply(r11, r12, [r5, r8]);
            r7[0] = r5;
            r8 = r6.findIndex;
            r5 = make23601(r7);
            r8 = Reflect.apply(r8, r6, [r5]);
            r7[1] = r8;
            r5 = [];
            r0 = 0;
            if (!(r8 >= r0)) { block = 166; continue; }
            r11 = r5.push;
            r8 = r6[r8];
            r8 = Reflect.apply(r11, r5, [r8]);
          case 166:
            r8 = r6.filter;
            r7 = make23602(r7);
            r8 = Reflect.apply(r8, r6, [r7]);
            r7 = r8.length;
            if (!(r0 < r7)) { block = 259; continue; }
            r7 = r5.length;
            r3 = r7 < r10;
            r2 = 1;
            r0 = 0;
            if (!r3) { block = 259; continue; }
          case 207:
            r11 = r5.push;
            r12 = r9 + r0;
            r7 = r8.length;
            r1 = r12 % r7;
            r7 = r8[r1];
            r7 = Reflect.apply(r11, r5, [r7]);
            r1 = r0 + r2;
            r7 = r8.length;
            if (!(r1 < r7)) { block = 259; continue; }
            r7 = r5.length;
            r0 = r1;
            if (r7 < r10) { block = 207; continue; }
          case 259:
            return r5;
          case 261:
            r5 = [];
            r13 = 0;
            r15 = r5;
            r14 = r6;
            r2 = H.append(r15, r14, r13);
            return r5;
        }
      }
    }, env);
  }

  // F12168 · raceFirstReachable
  function make12168(env) {
    return H.capture(function raceFirstReachable(arg1, arg2, arg3) {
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

  // F12169 · _raceFirstReachable
  function make12169(env) {
    return H.capture(function _raceFirstReachable() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23603(r4);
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

  // F23597
  function make23597(env) {
    return H.capture(function fn23597(arg1) {
      var r0, r1, r2;
      r1 = arg1;
      r0 = env;
      r2 = r0[2];
      r0 = "auto";
      if (!(r2 === r0)) {
        r0 = r1.mode;
        r0 = r0 === r2;
      } else {
        r0 = r1.inAuto;
      }
      return r0;
    }, env);
  }

  // F23598
  function make23598(env) {
    return H.capture(function fn23598(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r0 = H.scope(null);
      r4 = arg1;
      r0[0] = r4;
      r2 = r4.addressesOf;
      if (!(r2)) {
        r3 = r4.addressOf;
        r2 = r1[0];
        r2 = Reflect.apply(r3, r4, [r2]);
        r3 = [];
        r3[0] = r2;
      } else {
        r2 = r4.addressesOf;
        r1 = r1[0];
        r3 = Reflect.apply(r2, r4, [r1]);
      }
      r2 = r3.filter;
      r1 = globalThis;
      r1 = H.globalValue("Boolean");
      r2 = Reflect.apply(r2, r3, [r1]);
      r1 = r2.map;
      r0 = make32212(r0);
      r0 = Reflect.apply(r1, r2, [r0]);
      return r0;
    }, env);
  }

  // F23599 · push
  function make23599(env) {
    return H.capture(function push(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = H.scope(null);
            r5 = arg1;
            r3[0] = r5;
            r4 = r5.url;
            r2 = globalThis;
            r2 = H.globalValue("String");
            r0 = null;
            if (!(r4 == r0)) { block = 36; continue; }
            r4 = "";
          case 36:
            r0 = void 0;
            r4 = Reflect.apply(r2, r0, [r4]);
            r2 = r4.trim;
            r7 = Reflect.apply(r2, r4, []);
            r6 = r7.replace;
            r4 = "";
            r2 = new RegExp("\\/+$", "");
            r6 = Reflect.apply(r6, r7, [r2, r4]);
            r3[1] = r6;
            if (!r6) { block = 541; continue; }
            r2 = env;
            r4 = r2[4];
            r7 = r4.some;
            r3 = make32213(r3);
            r3 = Reflect.apply(r7, r4, [r3]);
            if (r3) { block = 541; continue; }
            r7 = r5.channel;
            r3 = "cloudflare";
            if (r7 === r3) { block = 539; continue; }
            r7 = r5.channel;
            r3 = "p2p";
            if (!(r7 === r3)) { block = 165; continue; }
            r3 = r2[1];
            r3 = r3.candidates;
            if (r3 === r0) { block = 537; continue; }
          case 165:
            r3 = r5.channel;
            r7 = "ipv6";
            if (!(r3 === r7)) { block = 231; continue; }
            r3 = r2[1];
            r3 = r3.ipv6Allowed;
            if (!r3) { block = 229; continue; }
            r3 = env.p;
            r8 = r3[0];
            r3 = r3[1];
            r3 = r3[2];
            r3 = Reflect.apply(r8, r0, [r3]);
            r8 = r3.ipv6ChannelAllowed;
            r3 = r2[2];
            r3 = Reflect.apply(r8, r0, [r3]);
            if (r3) { block = 231; continue; }
          case 229:
            return r0;
          case 231:
            r3 = r2[2];
            r8 = "wan";
            if (r3 === r8) { block = 258; continue; }
            if (!(r3 === r7)) { block = 274; continue; }
            r3 = r5.channel;
            if (r3 === r7) { block = 274; continue; }
            return r0;
          case 258:
            r8 = r5.channel;
            r3 = "relay";
            if (!(r8 === r3)) { block = 535; continue; }
          case 274:
            r8 = r5.channel;
            r3 = "lan";
            if (!(r8 === r3)) { block = 430; continue; }
            r9 = r2[6];
            r8 = r9.has;
            r8 = Reflect.apply(r8, r9, [r6]);
            if (r8) { block = 533; continue; }
            r8 = r2[0];
            r9 = r8.tcpBaseUrl;
            r10 = [];
            r10[0] = r9;
            r9 = r8.tunnelBaseUrl;
            r10[1] = r9;
            r8 = r8.p2pBaseUrl;
            r10[2] = r8;
            r9 = r10.map;
            r8 = env.p;
            r8 = r8[6];
            r9 = Reflect.apply(r9, r10, [r8]);
            r8 = r9.includes;
            r8 = Reflect.apply(r8, r9, [r6]);
            if (r8) { block = 533; continue; }
            r9 = new RegExp("^https?:\\/\\/(?:127(?:\\.\\d+){3}|localhost|\\[::1\\])(?::|\\/|$)", "i");
            r8 = r9.test;
            r8 = Reflect.apply(r8, r9, [r6]);
            if (!r8) { block = 430; continue; }
            r8 = r2[3];
            if (r6 === r8) { block = 430; continue; }
            r8 = r2[1];
            r8 = r8.candidates;
            if (r8 === r0) { block = 531; continue; }
          case 430:
            r1 = r2[5];
            if (!r1) { block = 498; continue; }
            r2 = r2[3];
            if (r6 === r2) { block = 498; continue; }
            r2 = r5.channel;
            if (r2 === r7) { block = 529; continue; }
            r2 = r5.channel;
            if (!(r2 === r3)) { block = 498; continue; }
            r2 = env.p;
            r7 = r2[0];
            r2 = r2[1];
            r2 = r2[4];
            r2 = Reflect.apply(r7, r0, [r2]);
            r2 = r2.directChannelKind;
            r2 = Reflect.apply(r2, r0, [r6]);
            if (!(r2 === r3)) { block = 529; continue; }
          case 498:
            r3 = r4.push;
            r2 = {url: null, channel: null};
            r2.url = r6;
            r5 = r5.channel;
            r2.channel = r5;
            r2 = Reflect.apply(r3, r4, [r2]);
            return r0;
          case 529:
            return r0;
          case 531:
            return r0;
          case 533:
            return r0;
          case 535:
            return r0;
          case 537:
            return r0;
          case 539:
            return r0;
          case 541:
            return r0;
        }
      }
    }, env);
  }

  // F23600
  function make23600(env) {
    return H.capture(function fn23600(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = arg1;
      r3 = r1.url;
      r1 = globalThis;
      r2 = H.globalValue("String");
      r0 = null;
      if (!(!(r3 == r0))) {
        r3 = "";
      }
      r1 = env;
      r0 = void 0;
      r3 = Reflect.apply(r2, r0, [r3]);
      r2 = r3.trim;
      r5 = Reflect.apply(r2, r3, []);
      r4 = r5.replace;
      r3 = "";
      r2 = new RegExp("\\/+$", "");
      r2 = Reflect.apply(r4, r5, [r2, r3]);
      r1 = r1[3];
      r0 = r2 === r1;
      return r0;
    }, env);
  }

  // F23601
  function make23601(env) {
    return H.capture(function fn23601(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = arg1;
      r3 = r1.url;
      r1 = globalThis;
      r2 = H.globalValue("String");
      r0 = null;
      if (!(!(r3 == r0))) {
        r3 = "";
      }
      r1 = env;
      r0 = void 0;
      r3 = Reflect.apply(r2, r0, [r3]);
      r2 = r3.trim;
      r5 = Reflect.apply(r2, r3, []);
      r4 = r5.replace;
      r3 = "";
      r2 = new RegExp("\\/+$", "");
      r2 = Reflect.apply(r4, r5, [r2, r3]);
      r1 = r1[0];
      r0 = r2 === r1;
      return r0;
    }, env);
  }

  // F23602
  function make23602(env) {
    return H.capture(function fn23602(arg1, arg2) {
      const value = env[1];
      return arg2 !== value;
    }, env);
  }

  // F23603
  function make23603(env) {
    return H.capture(function fn23603(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = 0;
      return H.generator(make32214(scope));
    }, env);
  }

  // F32212
  function make32212(env) {
    return H.capture(function fn32212(arg1) {
      const value = {url: null, channel: null};
      value.url = arg1;
      const value2 = env[0];
      const get_channel = value2.channel;
      value.channel = get_channel;
      return value;
    }, env);
  }

  // F32213
  function make32213(env) {
    return H.capture(function fn32213(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r2 = env;
      r3 = arg1;
      r5 = r3.url;
      r4 = r2[1];
      r0 = r5 === r4;
      if (r0) {
        r3 = r3.channel;
        r2 = r2[0];
        r2 = r2.channel;
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F32214 · ?anon_0_
  function make32214(env) {
    return H.capture(function fn32214(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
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
              if (r0 === r4) { block = 239; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 202; continue; }
              handler = 191;
              r2 = r4;
              r1[3] = r4;
              r5 = 1;
              if (r3 === r5) { block = 182; continue; }
              if (r3 === r4) { block = 163; continue; }
              r5 = H.scope(null);
              r7 = r1[0];
              r5[0] = r7;
              r8 = r1[1];
              r5[1] = r8;
              r8 = r1[2];
              r5[2] = r8;
              r8 = r7.length;
              r7 = 0;
              if (r8 === r7) { block = 148; continue; }
              r7 = globalThis;
              r8 = H.globalValue("Promise");
              r7 = void 0;
              r9 = make36798(r5);
              r10 = r7;
              r5 = Reflect.construct(r8, [r9]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = H.isObject(r5) ? r5 : r7;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 148:
              handler = 191;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              return r5;
            case 163:
              handler = 191;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 182:
              handler = 191;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 191:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 202:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 237; continue; }
              if (r3 === r4) { block = 225; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 225:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 237:
              handler = -1;
              throw r0;
            case 239:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r9 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r9);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36798
  function make36798(env) {
    return H.capture(function fn36798(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = H.scope(env);
              r0 = arg1;
              r1[0] = r0;
              r0 = env;
              r0 = r0[0];
              r2 = r0.length;
              r1[1] = r2;
              r2 = false;
              r1[2] = r2;
              r3 = make38344(r1);
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 45:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r4 = step.value; } else { r2 = r4 = void 0; };
              r5 = r2;
              if (r5 === r0) { block = 73; continue; }
              handler = 66;
              r4 = Reflect.apply(r3, r0, [r4]);
              block = 45; continue;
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

  // F38344 · _loop
  function make38344(env) {
    return H.capture(function _loop(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const get_p = env.p;
      const value = get_p[1];
      const value2 = value(arg1);
      const get_then = value2.then;
      const value3 = make38931(scope);
      Reflect.apply(get_then, value2, [value3]);
      return void 0;
    }, env);
  }

  // F38931
  function make38931(env) {
    return H.capture(function fn38931(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r7 = env;
      r6 = arg1;
      r4 = env.p.p;
      r5 = r4[2];
      r3 = null;
      if (!(r5 == r3)) {
        r4 = r7[0];
        r2 = void 0;
        r4 = Reflect.apply(r5, r2, [r4, r6]);
      }
      r4 = env.p;
      r2 = r4[2];
      if (!(r2)) {
        if (!(!(r6 === r3))) {
          r5 = r4[1];
          r0 = 1;
          r1 = r5 - r0;
          r4[1] = r1;
          r0 = 0;
          if (!(!(r1 === r0))) {
            r2 = true;
            r4[2] = r2;
            r5 = r4[0];
            r2 = void 0;
            r5 = Reflect.apply(r5, r2, [r3]);
          }
          r2 = void 0;
          return r2;
        }
        r2 = true;
        r4[2] = r2;
        r5 = r4[0];
        r4 = {item: null, ms: null};
        r7 = r7[0];
        r4.item = r7;
        r4.ms = r6;
        r2 = void 0;
        r4 = Reflect.apply(r5, r2, [r4]);
        return r2;
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  return make1761(void 0);
};
