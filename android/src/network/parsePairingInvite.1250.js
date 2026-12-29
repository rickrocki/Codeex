const pilotRoutes = require('./routes/pilotRoutes');
// Metro 1250 · parseP2PInvite
module.exports = function(H) {
  // F1251
  function make1251(env) {
    return H.capture(function module1250(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[4] = make9601(void 0);
      scope[5] = make9602(void 0);
      const fn_parseP2PInvite = make9604(void 0);
      scope[6] = fn_parseP2PInvite;
      const fn_parsePairRoutes = make9605(scope);
      scope[7] = fn_parsePairRoutes;
      const fn_pairRouteDialBase = make9606(void 0);
      scope[8] = fn_pairRouteDialBase;
      const fn_parseTailcatBootstrap = make9607(void 0);
      scope[9] = fn_parseTailcatBootstrap;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DIRECT_HTTPS_PORT = void 0;
      exports.IOS_CLEARTEXT_HINT = void 0;
      exports.cleartextRestriction = make9612(void 0);
      exports.isGlobalIpv6Host = make9610(void 0);
      exports.isPrivateLanHost = make9609(void 0);
      exports.pairRouteDialBase = fn_pairRouteDialBase;
      exports.pairTargets = make9608(scope);
      exports.parseDirectAddress = make9611(scope);
      exports.parseP2PInvite = fn_parseP2PInvite;
      exports.parsePairRoutes = fn_parsePairRoutes;
      exports.parsePairingInvite = make9603(scope);
      exports.parseTailcatBootstrap = fn_parseTailcatBootstrap;
      scope[2] = make9613(scope);
      scope[3] = "dshpair://v1?data=";
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_translate = imported.translate;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const get_MESSAGES = imported2.MESSAGES;
      const value4 = dependencies[2];
      const imported3 = metroRequire(value4);
      const get_SOURCE_LANGUAGE = imported3.SOURCE_LANGUAGE;
      const value5 = get_translate(get_MESSAGES, get_SOURCE_LANGUAGE, "svc.pair.iosCleartext", void 0);
      exports.IOS_CLEARTEXT_HINT = value5;
      exports.DIRECT_HTTPS_PORT = 443;
      scope[10] = 443;
      return void 0;
    }, env);
  }

  // F9601 · validDirectUrl
  function make9601(env) {
    return H.capture(function validDirectUrl(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r0 = typeof r4 === "string";
      if (!(!(typeof r4 === "string"))) {
        r3 = new RegExp("^https?:\\/\\/[^\\s/]+", "i");
        r2 = r3.test;
        r1 = r4.trim;
        r1 = Reflect.apply(r1, r4, []);
        r0 = Reflect.apply(r2, r3, [r1]);
      }
      return r0;
    }, env);
  }

  // F9602 · validRelayUrl
  function make9602(env) {
    return H.capture(function validRelayUrl(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r0 = typeof r4 === "string";
      if (!(!(typeof r4 === "string"))) {
        r3 = new RegExp("^https?:\\/\\/[^/\\s]+", "i");
        r2 = r3.test;
        r1 = r4.trim;
        r1 = Reflect.apply(r1, r4, []);
        r0 = Reflect.apply(r2, r3, [r1]);
      }
      return r0;
    }, env);
  }

  // F9603 · parsePairingInvite
  function make9603(env) {
    return H.capture(function parsePairingInvite(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r3 = arguments[1];
              r1 = void 0;
              if (!(r3 === r1)) { block = 16; continue; }
              r3 = r2[2];
            case 16:
              handler = -1;
              r4 = H.scope(null);
              r5 = arg1;
              r18 = void 0;
              r4[0] = r1;
              r4[1] = r1;
              r4[2] = r1;
              r0 = r5.trim;
              r10 = Reflect.apply(r0, r5, []);
              r0 = r10.startsWith;
              r5 = r2[3];
              r0 = Reflect.apply(r0, r10, [r5]);
              if (r0) { block = 99; continue; }
              r0 = globalThis;
              r7 = H.globalValue("Error");
              r0 = "svc.pair.notQr";
              r23 = Reflect.apply(r3, r1, [r0]);
              r6 = void 0;
              r24 = r6;
              r0 = Reflect.construct(r7, [r23]);
              r0 = H.isObject(r0) ? r0 : r6;
              throw r0;
            case 99:
              handler = 1493;
              r0 = globalThis;
              r7 = H.globalValue("JSON");
              r6 = r7.parse;
              r8 = H.globalValue("decodeURIComponent");
              r9 = r10.slice;
              r5 = r5.length;
              r5 = Reflect.apply(r9, r10, [r5]);
              r5 = Reflect.apply(r8, r1, [r5]);
              r5 = Reflect.apply(r6, r7, [r5]);
              r18 = r5;
              r4[0] = r5;
              handler = -1;
              r5 = r18;
              r9 = null;
              r6 = r5 == r9;
              r17 = void 0;
              if (r6) { block = 170; continue; }
              r17 = r5.relayUrl;
            case 170:
              handler = -1;
              if (r17) { block = 177; continue; }
              r17 = "";
            case 177:
              handler = -1;
              r4[1] = r17;
              r5 = make22074(r4);
              r16 = Reflect.apply(r5, r1, []);
              r5 = r18;
              r7 = r5 == r9;
              r6 = void 0;
              if (r7) { block = 208; continue; }
              r6 = r5.directUrl;
            case 208:
              handler = -1;
              r14 = "";
              r5 = r14;
              if (!(typeof r6 === "string")) { block = 241; continue; }
              r6 = r18;
              r7 = r6.directUrl;
              r6 = r7.trim;
              r5 = Reflect.apply(r6, r7, []);
            case 241:
              handler = -1;
              r6 = r2[4];
              r6 = Reflect.apply(r6, r1, [r5]);
              r13 = r14;
              if (!r6) { block = 259; continue; }
              r13 = r5;
            case 259:
              handler = -1;
              r4[2] = r13;
              r7 = H.globalValue("Array");
              r6 = r7.isArray;
              r8 = r18;
              r10 = r8 == r9;
              r5 = void 0;
              if (r10) { block = 292; continue; }
              r5 = r8.lanUrls;
            case 292:
              handler = -1;
              r5 = Reflect.apply(r6, r7, [r5]);
              if (r5) { block = 306; continue; }
              r6 = [];
              block = 330; continue;
            case 306:
              handler = -1;
              r5 = r18;
              r8 = r5.lanUrls;
              r7 = r8.filter;
              r5 = make22075(r1);
              r6 = Reflect.apply(r7, r8, [r5]);
            case 330:
              handler = -1;
              r5 = r6.filter;
              r4 = make22076(r4);
              r11 = Reflect.apply(r5, r6, [r4]);
              r6 = H.globalValue("Array");
              r5 = r6.isArray;
              r7 = r18;
              r8 = r7 == r9;
              r4 = void 0;
              if (r8) { block = 374; continue; }
              r4 = r7.ipv6Candidates;
            case 374:
              handler = -1;
              r4 = Reflect.apply(r5, r6, [r4]);
              if (r4) { block = 388; continue; }
              r10 = [];
              block = 412; continue;
            case 388:
              handler = -1;
              r4 = r18;
              r6 = r4.ipv6Candidates;
              r5 = r6.filter;
              r4 = make22077(r1);
              r10 = Reflect.apply(r5, r6, [r4]);
            case 412:
              handler = -1;
              r4 = r18;
              r6 = r4 == r9;
              r5 = void 0;
              if (r6) { block = 430; continue; }
              r5 = r4.tcpUrl;
            case 430:
              handler = -1;
              r4 = r14;
              if (!(typeof r5 === "string")) { block = 459; continue; }
              r5 = r18;
              r6 = r5.tcpUrl;
              r5 = r6.trim;
              r4 = Reflect.apply(r5, r6, []);
            case 459:
              handler = -1;
              r6 = new RegExp("^(\\[[^\\]]+\\]|[^\\s/:]+):(\\d+)$", "");
              r5 = r6.exec;
              r6 = Reflect.apply(r5, r6, [r4]);
              r5 = 0;
              r7 = 0;
              if (!r6) { block = 505; continue; }
              r12 = H.globalValue("Number");
              r8 = r6[2];
              r7 = Reflect.apply(r12, r1, [r8]);
            case 505:
              handler = -1;
              r12 = r14;
              if (!r6) { block = 566; continue; }
              r8 = H.globalValue("Number");
              r6 = r8.isInteger;
              r6 = Reflect.apply(r6, r8, [r7]);
              r12 = r14;
              if (!r6) { block = 566; continue; }
              r6 = 1;
              r6 = r7 >= r6;
              r12 = r14;
              if (!r6) { block = 566; continue; }
              r6 = 65535;
              r6 = r7 <= r6;
              r12 = r14;
              if (!r6) { block = 566; continue; }
              r12 = r4;
            case 566:
              handler = -1;
              r6 = r2[9];
              r7 = r18;
              r8 = r7 == r9;
              r4 = void 0;
              if (r8) { block = 588; continue; }
              r4 = r7.tailcat;
            case 588:
              handler = -1;
              r8 = Reflect.apply(r6, r1, [r4]);
              r6 = r2[6];
              r7 = r18;
              r15 = r7 == r9;
              r4 = void 0;
              if (r15) { block = 615; continue; }
              r4 = r7.p2p;
            case 615:
              handler = -1;
              r7 = Reflect.apply(r6, r1, [r4]);
              r6 = r2[7];
              r15 = r18;
              r19 = r15 == r9;
              r4 = void 0;
              if (r19) { block = 642; continue; }
              r4 = r15.routes;
            case 642:
              handler = -1;
              r6 = Reflect.apply(r6, r1, [r4]);
              r4 = r18;
              r19 = r4 == r9;
              r15 = void 0;
              if (r19) { block = 664; continue; }
              r15 = r4.type;
            case 664:
              handler = -1;
              r4 = "dsh-pair";
              if (!(r15 === r4)) { block = 1461; continue; }
              r4 = r18;
              r19 = r4 == r9;
              r15 = void 0;
              if (r19) { block = 694; continue; }
              r15 = r4.version;
            case 694:
              handler = -1;
              r4 = 1;
              if (!(r15 === r4)) { block = 1461; continue; }
              r19 = r18;
              r20 = r19 == r9;
              r15 = void 0;
              if (r20) { block = 721; continue; }
              r15 = r19.instanceId;
            case 721:
              handler = -1;
              if (!(typeof r15 === "string")) { block = 1429; continue; }
              r15 = r18;
              r19 = r15.instanceId;
              r15 = r19.trim;
              r15 = Reflect.apply(r15, r19, []);
              if (!r15) { block = 1429; continue; }
              r19 = r18;
              r20 = r19 == r9;
              r15 = void 0;
              if (r20) { block = 769; continue; }
              r15 = r19.code;
            case 769:
              handler = -1;
              if (!(typeof r15 === "string")) { block = 1397; continue; }
              r20 = new RegExp("^\\d{6}$", "");
              r19 = r20.test;
              r15 = r18;
              r15 = r15.code;
              r15 = Reflect.apply(r19, r20, [r15]);
              if (!r15) { block = 1397; continue; }
              r15 = r2[5];
              r2 = Reflect.apply(r15, r1, [r17]);
              if (r2) { block = 895; continue; }
              r2 = r11.length;
              if (!(r2 === r5)) { block = 895; continue; }
              r2 = r10.length;
              if (!(r2 === r5)) { block = 895; continue; }
              if (r8) { block = 895; continue; }
              if (r7) { block = 895; continue; }
              if (r13) { block = 895; continue; }
              r2 = r6.length;
              if (!(r2 === r5)) { block = 895; continue; }
              r19 = H.globalValue("Error");
              r2 = "svc.pair.noAddress";
              r23 = Reflect.apply(r3, r1, [r2]);
              r5 = void 0;
              r24 = r5;
              r2 = Reflect.construct(r19, [r23]);
              r2 = H.isObject(r2) ? r2 : r5;
              throw r2;
            case 895:
              handler = -1;
              r5 = H.globalValue("Number");
              r19 = r18;
              r20 = r19 == r9;
              r2 = void 0;
              if (r20) { block = 919; continue; }
              r2 = r19.proto;
            case 919:
              handler = -1;
              r2 = Reflect.apply(r5, r1, [r2]);
              r5 = 2;
              r19 = r4;
              if (!(r2 === r5)) { block = 937; continue; }
              r19 = r5;
            case 937:
              handler = -1;
              r2 = r18;
              r20 = r2 == r9;
              r9 = void 0;
              if (r20) { block = 955; continue; }
              r9 = r2.ticket;
            case 955:
              handler = -1;
              r2 = r14;
              if (!(typeof r9 === "string")) { block = 984; continue; }
              r9 = r18;
              r20 = r9.ticket;
              r9 = r20.trim;
              r2 = Reflect.apply(r9, r20, []);
            case 984:
              handler = -1;
              r9 = r14;
              if (!(r19 === r5)) { block = 1024; continue; }
              r20 = new RegExp("^[A-Za-z0-9_-]{43}$", "");
              r19 = r20.test;
              r19 = Reflect.apply(r19, r20, [r2]);
              r9 = r14;
              if (!r19) { block = 1024; continue; }
              r9 = r2;
            case 1024:
              handler = -1;
              r2 = r18;
              r2 = r2.name;
              r20 = "DeepSeek Harness";
              r19 = r20;
              if (!(typeof r2 === "string")) { block = 1089; continue; }
              r2 = r18;
              r21 = r2.name;
              r2 = r21.trim;
              r2 = Reflect.apply(r2, r21, []);
              r19 = r20;
              if (!r2) { block = 1089; continue; }
              r2 = r18;
              r20 = r2.name;
              r2 = r20.trim;
              r19 = Reflect.apply(r2, r20, []);
            case 1089:
              handler = -1;
              r2 = {name: null, instanceId: null, code: null, relayUrl: null};
              r2.name = r19;
              r20 = r18.instanceId;
              r19 = r20.trim;
              r19 = Reflect.apply(r19, r20, []);
              r2.instanceId = r19;
              r18 = r18.code;
              r2.code = r18;
              r15 = Reflect.apply(r15, r1, [r17]);
              if (!r15) { block = 1147; continue; }
              r15 = r17.trim;
              r14 = Reflect.apply(r15, r17, []);
            case 1147:
              handler = -1;
              r2.relayUrl = r14;
              r14 = r16.length;
              if (r14) { block = 1163; continue; }
              r14 = {};
              block = 1176; continue;
            case 1163:
              handler = -1;
              r15 = {relayUrls: null};
              r15.relayUrls = r16;
              r14 = r15;
            case 1176:
              handler = -1;
              r23 = r2;
              r22 = r14;
              r14 = H.spread(r23, r22);
              H.own(r2, "lanUrls", r11.filter(pilotRoutes.isLan));
              H.own(r2, "ipv6Candidates", []);
              if (!r9) { block = 1264; continue; }
              r4 = r5;
            case 1264:
              handler = -1;
              H.own(r2, "proto", r4);
              if (r9) H.own(r2, 'ticket', r9);
              return r2;
            case 1397:
              handler = -1;
              r5 = H.globalValue("Error");
              r2 = "svc.pair.noCode";
              r23 = Reflect.apply(r3, r1, [r2]);
              r4 = void 0;
              r24 = r4;
              r2 = Reflect.construct(r5, [r23]);
              r2 = H.isObject(r2) ? r2 : r4;
              throw r2;
            case 1429:
              handler = -1;
              r5 = H.globalValue("Error");
              r2 = "svc.pair.noInstance";
              r23 = Reflect.apply(r3, r1, [r2]);
              r4 = void 0;
              r24 = r4;
              r2 = Reflect.construct(r5, [r23]);
              r2 = H.isObject(r2) ? r2 : r4;
              throw r2;
            case 1461:
              handler = -1;
              r4 = H.globalValue("Error");
              r0 = "svc.pair.version";
              r23 = Reflect.apply(r3, r1, [r0]);
              r2 = void 0;
              r24 = r2;
              r0 = Reflect.construct(r4, [r23]);
              r0 = H.isObject(r0) ? r0 : r2;
              throw r0;
            case 1493:
              handler = -1;
              r0 = caught;
              r0 = globalThis;
              r2 = H.globalValue("Error");
              r0 = "svc.pair.badQr";
              r23 = Reflect.apply(r3, r1, [r0]);
              r1 = void 0;
              r24 = r1;
              r0 = Reflect.construct(r2, [r23]);
              r0 = H.isObject(r0) ? r0 : r1;
              throw r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F9604 · parseP2PInvite
  function make9604(env) {
    return H.capture(function parseP2PInvite(arg1) {
      return undefined;
    }, env);
  }

  // F9605 · parsePairRoutes
  function make9605(env) {
    return H.capture(function parsePairRoutes(arg1) {
      return [];
    }, env);
  }

  // F9606 · pairRouteDialBase
  function make9606(env) {
    return H.capture(function pairRouteDialBase(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = arg1;
      r0 = null;
      r1 = r4 == r0;
      r6 = void 0;
      if (!(r1)) {
        r6 = r4.url;
      }
      r2 = "";
      r3 = r2;
      if (!(!(typeof r6 === "string"))) {
        r7 = r4.url;
        r6 = r7.trim;
        r8 = Reflect.apply(r6, r7, []);
        r7 = r8.replace;
        r6 = new RegExp("\\/+$", "");
        r3 = Reflect.apply(r7, r8, [r6, r2]);
      }
      if (!(r3)) {
        return r2;
      }
      r1 = r4 == r0;
      r7 = void 0;
      if (!(r1)) {
        r7 = r4.transport;
      }
      r6 = "mqtt";
      if (!(r7 === r6)) {
        r0 = r4 == r0;
        r5 = void 0;
        if (!(r0)) {
          r5 = r4.transport;
        }
        r4 = "tcp";
        if (!(!(r5 === r4))) {
          r5 = new RegExp("^(\\[[^\\]]+\\]|[^\\s/:]+):\\d+$", "");
          r4 = r5.test;
          r5 = Reflect.apply(r4, r5, [r3]);
          r4 = r2;
          if (r5) {
            r5 = globalThis;
            r5 = H.globalValue("HermesInternal");
            r6 = r5.concat;
            r5 = "http://";
            r4 = Reflect.apply(r6, r5, [r3]);
          }
          return r4;
        }
        return r3;
      }
      return r2;
    }, env);
  }

  // F9607 · parseTailcatBootstrap
  function make9607(env) {
    return H.capture(function parseTailcatBootstrap(arg1) {
      return undefined;
    }, env);
  }

  // F9608 · pairTargets
  function make9608(env) {
    return H.capture(function pairTargets(arg1) {
      return pilotRoutes.pairTargets(arg1);
    }, env);
  }

  // F9609 · isPrivateLanHost
  function make9609(env) {
    return H.capture(function isPrivateLanHost(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = arg1;
      r2 = r3.trim;
      r5 = Reflect.apply(r2, r3, []);
      r4 = r5.replace;
      r3 = "";
      r2 = new RegExp("^\\[|\\]$", "g");
      r3 = Reflect.apply(r4, r5, [r2, r3]);
      r2 = r3.toLowerCase;
      r4 = Reflect.apply(r2, r3, []);
      if (!(r4)) {
        r1 = false;
        return r1;
      }
      r3 = new RegExp("^(10\\.|192\\.168\\.|172\\.(1[6-9]|2[0-9]|3[0-1])\\.|169\\.254\\.)", "");
      r2 = r3.test;
      r2 = Reflect.apply(r2, r3, [r4]);
      if (!(r2)) {
        r2 = "localhost";
        if (!(r4 === r2)) {
          r2 = "127.0.0.1";
          if (!(r4 === r2)) {
            r2 = "::1";
            if (!(r4 === r2)) {
              r3 = r4.includes;
              r2 = ":";
              r2 = Reflect.apply(r3, r4, [r2]);
              if (!(r2)) {
                r3 = r4.endsWith;
                r2 = ".local";
                r2 = Reflect.apply(r3, r4, [r2]);
                if (r2) {
                  r3 = r4.length;
                  r0 = 6;
                  r2 = r3 > r0;
                }
                return r2;
              }
              r3 = new RegExp("^(fc|fd|fe8|fe9|fea|feb)", "");
              r2 = r3.test;
              r2 = Reflect.apply(r2, r3, [r4]);
              return r2;
            }
          }
        }
        r1 = true;
        return r1;
      }
      r1 = true;
      return r1;
    }, env);
  }

  // F9610 · isGlobalIpv6Host
  function make9610(env) {
    return H.capture(function isGlobalIpv6Host(arg1) {
      const get_trim = arg1.trim;
      const value = Reflect.apply(get_trim, arg1, []);
      const get_replace = value.replace;
      const value2 = new RegExp("^\\[|\\]$", "g");
      const value3 = Reflect.apply(get_replace, value, [value2, ""]);
      const get_toLowerCase = value3.toLowerCase;
      const value4 = Reflect.apply(get_toLowerCase, value3, []);
      const value5 = new RegExp("^[23][0-9a-f]{3}:", "");
      const get_test = value5.test;
      return Reflect.apply(get_test, value5, [value4]);
    }, env);
  }

  // F9611 · parseDirectAddress
  function make9611(env) {
    return H.capture(function parseDirectAddress(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r7 = arguments[1];
            r2 = void 0;
            if (!(r7 === r2)) { block = 16; continue; }
            r7 = r6[2];
          case 16:
            r9 = arg1;
            r5 = globalThis;
            r8 = H.globalValue("String");
            if (r9) { block = 34; continue; }
            r9 = "";
          case 34:
            r9 = Reflect.apply(r8, r2, [r9]);
            r8 = r9.trim;
            r10 = Reflect.apply(r8, r9, []);
            if (r10) { block = 76; continue; }
            r8 = {ok: false, error: null};
            r9 = "svc.pair.addressRequired";
            r9 = Reflect.apply(r7, r2, [r9]);
            r8.error = r9;
            return r8;
          case 76:
            r9 = new RegExp("^(https?):\\/\\/(.*)$", "i");
            r8 = r9.exec;
            r8 = Reflect.apply(r8, r9, [r10]);
            r15 = "";
            r9 = r15;
            if (!r8) { block = 123; continue; }
            r12 = r8[1];
            r11 = r12.toLowerCase;
            r9 = Reflect.apply(r11, r12, []);
          case 123:
            if (!r8) { block = 130; continue; }
            r10 = r8[2];
          case 130:
            r8 = r10.trim;
            r8 = Reflect.apply(r8, r10, []);
            r12 = r10;
            if (r8) { block = 170; continue; }
            r8 = {ok: false, error: null};
            r10 = "svc.pair.addressRequired";
            r10 = Reflect.apply(r7, r2, [r10]);
            r8.error = r10;
            return r8;
          case 170:
            r10 = new RegExp("[/?#]", "");
            r8 = r10.test;
            r8 = Reflect.apply(r8, r10, [r12]);
            if (r8) { block = 1134; continue; }
            r11 = new RegExp("^(\\[[^\\]]+\\]|[^:]+)(?::(\\d+))?$", "");
            r10 = r11.exec;
            r8 = r12.trim;
            r8 = Reflect.apply(r8, r12, []);
            r10 = Reflect.apply(r10, r11, [r8]);
            if (r10) { block = 339; continue; }
            r13 = new RegExp("^[0-9a-f:.]+$", "i");
            r11 = r13.test;
            r8 = r12.trim;
            r8 = Reflect.apply(r8, r12, []);
            r8 = Reflect.apply(r11, r13, [r8]);
            if (!r8) { block = 289; continue; }
            r11 = r12.includes;
            r8 = ":";
            r8 = Reflect.apply(r11, r12, [r8]);
            if (r8) { block = 314; continue; }
          case 289:
            r8 = {ok: false, error: null};
            r11 = "svc.pair.badFormat";
            r11 = Reflect.apply(r7, r2, [r11]);
            r8.error = r11;
            return r8;
          case 314:
            r8 = {ok: false, error: null};
            r11 = "svc.pair.ipv6Bracket";
            r11 = Reflect.apply(r7, r2, [r11]);
            r8.error = r11;
            return r8;
          case 339:
            r12 = r10[1];
            r11 = r12.replace;
            r8 = new RegExp("^\\[|\\]$", "g");
            r11 = Reflect.apply(r11, r12, [r8, r15]);
            r8 = r11.trim;
            r11 = Reflect.apply(r8, r11, []);
            if (!r11) { block = 1109; continue; }
            r12 = new RegExp("\\s", "");
            r8 = r12.test;
            r8 = Reflect.apply(r8, r12, [r11]);
            if (r8) { block = 1109; continue; }
            r8 = r11.trim;
            r13 = Reflect.apply(r8, r11, []);
            r12 = r13.replace;
            r8 = new RegExp("^\\[|\\]$", "g");
            r12 = Reflect.apply(r12, r13, [r8, r15]);
            r8 = r12.toLowerCase;
            r14 = Reflect.apply(r8, r12, []);
            r8 = false;
            if (!r14) { block = 607; continue; }
            r13 = new RegExp("^(10\\.|192\\.168\\.|172\\.(1[6-9]|2[0-9]|3[0-1])\\.|169\\.254\\.)", "");
            r12 = r13.test;
            r12 = Reflect.apply(r12, r13, [r14]);
            r8 = true;
            if (r12) { block = 607; continue; }
            r12 = "localhost";
            r8 = true;
            if (r14 === r12) { block = 607; continue; }
            r12 = "127.0.0.1";
            r8 = true;
            if (r14 === r12) { block = 607; continue; }
            r12 = "::1";
            r8 = true;
            if (r14 === r12) { block = 607; continue; }
            r13 = r14.includes;
            r12 = ":";
            r12 = Reflect.apply(r13, r14, [r12]);
            if (r12) { block = 583; continue; }
            r13 = r14.endsWith;
            r12 = ".local";
            r12 = Reflect.apply(r13, r14, [r12]);
            if (!r12) { block = 578; continue; }
            r13 = r14.length;
            r0 = 6;
            r12 = r13 > r0;
          case 578:
            r8 = r12;
            block = 607; continue;
          case 583:
            r13 = new RegExp("^(fc|fd|fe8|fe9|fea|feb)", "");
            r12 = r13.test;
            r8 = Reflect.apply(r12, r13, [r14]);
          case 607:
            if (r8) { block = 681; continue; }
            r13 = r11.includes;
            r12 = ".";
            r12 = Reflect.apply(r13, r11, [r12]);
            if (r12) { block = 681; continue; }
            r13 = r11.includes;
            r12 = ":";
            r12 = Reflect.apply(r13, r11, [r12]);
            if (r12) { block = 681; continue; }
            r12 = "localhost";
            if (r11 === r12) { block = 681; continue; }
            r12 = {ok: false, error: null};
            r13 = "svc.pair.needHost";
            r13 = Reflect.apply(r7, r2, [r13]);
            r12.error = r13;
            return r12;
          case 681:
            if (r9) { block = 772; continue; }
            if (r8) { block = 763; continue; }
            r12 = r11.trim;
            r14 = Reflect.apply(r12, r11, []);
            r13 = r14.replace;
            r12 = new RegExp("^\\[|\\]$", "g");
            r13 = Reflect.apply(r13, r14, [r12, r15]);
            r12 = r13.toLowerCase;
            r14 = Reflect.apply(r12, r13, []);
            r13 = new RegExp("^[23][0-9a-f]{3}:", "");
            r12 = r13.test;
            r13 = Reflect.apply(r12, r13, [r14]);
            r12 = "https";
            if (!r13) { block = 769; continue; }
          case 763:
            r12 = "http";
          case 769:
            r9 = r12;
          case 772:
            r12 = r10[2];
            r3 = r12 === r2;
            if (!r3) { block = 796; continue; }
            r10 = "http";
            if (r9 === r10) { block = 1084; continue; }
          case 796:
            if (r3) { block = 812; continue; }
            r10 = H.globalValue("Number");
            r10 = Reflect.apply(r10, r2, [r12]);
            block = 816; continue;
          case 812:
            r10 = r6[10];
          case 816:
            if (r12 === r2) { block = 885; continue; }
            r12 = "https";
            r3 = r9 === r12;
            r0 = 1024;
            if (!r3) { block = 842; continue; }
            r0 = 1;
          case 842:
            r13 = H.globalValue("Number");
            r12 = r13.isInteger;
            r12 = Reflect.apply(r12, r13, [r10]);
            if (!r12) { block = 1052; continue; }
            if (r10 < r0) { block = 1052; continue; }
            r0 = 65535;
            if (r10 > r0) { block = 1052; continue; }
          case 885:
            r12 = r11.includes;
            r14 = ":";
            r12 = Reflect.apply(r12, r11, [r14]);
            r13 = r11;
            if (!r12) { block = 932; continue; }
            r12 = H.globalValue("HermesInternal");
            r17 = r12.concat;
            r16 = "]";
            r12 = "[";
            r13 = Reflect.apply(r17, r12, [r11, r16]);
          case 932:
            r12 = "https";
            if (!(r9 === r12)) { block = 950; continue; }
            r4 = r6[10];
            if (r10 === r4) { block = 988; continue; }
          case 950:
            r6 = H.globalValue("HermesInternal");
            r12 = r6.concat;
            r21 = "://";
            r23 = r15;
            r22 = r9;
            r20 = r13;
            r19 = r14;
            r18 = r10;
            r12 = Reflect.apply(r12, r23, [r22, r21, r20, r19, r18]);
            block = 1010; continue;
          case 988:
            r5 = H.globalValue("HermesInternal");
            r6 = r5.concat;
            r5 = "https://";
            r12 = Reflect.apply(r6, r5, [r13]);
          case 1010:
            r5 = {ok: true, target: null};
            r6 = {url: null, host: null, port: null, scheme: null, private: null};
            r6.url = r12;
            r6.host = r11;
            r6.port = r10;
            r6.scheme = r9;
            r6.private = r8;
            r5.target = r6;
            return r5;
          case 1052:
            r6 = "svc.pair.portRangeLan";
            if (!r3) { block = 1063; continue; }
            r6 = "svc.pair.portRange";
          case 1063:
            r5 = {ok: false, error: null};
            r6 = Reflect.apply(r7, r2, [r6]);
            r5.error = r6;
            return r5;
          case 1084:
            r5 = {ok: false, error: null};
            r6 = "svc.pair.badFormat";
            r6 = Reflect.apply(r7, r2, [r6]);
            r5.error = r6;
            return r5;
          case 1109:
            r5 = {ok: false, error: null};
            r6 = "svc.pair.badFormat";
            r6 = Reflect.apply(r7, r2, [r6]);
            r5.error = r6;
            return r5;
          case 1134:
            r5 = {ok: false, error: null};
            r6 = "svc.pair.noPath";
            r6 = Reflect.apply(r7, r2, [r6]);
            r5.error = r6;
            return r5;
        }
      }
    }, env);
  }

  // F9612 · cleartextRestriction
  function make9612(env) {
    return H.capture(function cleartextRestriction(arg1, arg2) {
      var r0, r1, r2;
      r2 = "ios";
      r1 = arg2;
      if (!(!(r1 === r2))) {
        r0 = null;
        return r0;
      }
      r0 = null;
      return r0;
    }, env);
  }

  // F9613 · sourcePairingText
  function make9613(env) {
    return H.capture(function sourcePairingText(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_translate = value4.translate;
      const value5 = value2[1];
      const value6 = value(value5);
      const get_MESSAGES = value6.MESSAGES;
      const value7 = value2[2];
      const value8 = value(value7);
      const get_SOURCE_LANGUAGE = value8.SOURCE_LANGUAGE;
      return get_translate(get_MESSAGES, get_SOURCE_LANGUAGE, arg1, arg2);
    }, env);
  }

  // F22074
  function make22074(env) {
    return H.capture(function fn22074() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r3 = globalThis;
      r6 = H.globalValue("Array");
      r5 = r6.isArray;
      r3 = r2[0];
      r0 = null;
      r1 = r3 == r0;
      r0 = void 0;
      r4 = void 0;
      if (!(r1)) {
        r4 = r3.relayUrls;
      }
      r4 = Reflect.apply(r5, r6, [r4]);
      if (!(r4)) {
        r4 = [];
      } else {
        r6 = r3.relayUrls;
        r5 = r6.filter;
        r3 = make31464(r0);
        r6 = Reflect.apply(r5, r6, [r3]);
        r5 = r6.map;
        r3 = make31465(r0);
        r4 = Reflect.apply(r5, r6, [r3]);
      }
      r3 = r2[1];
      r2 = typeof r3 === "string";
      if (!(!(typeof r3 === "string"))) {
        r7 = new RegExp("^https?:\\/\\/[^/\\s]+", "i");
        r6 = r7.test;
        r5 = r3.trim;
        r5 = Reflect.apply(r5, r3, []);
        r2 = Reflect.apply(r6, r7, [r5]);
      }
      r5 = "";
      if (r2) {
        r2 = r3.trim;
        r5 = Reflect.apply(r2, r3, []);
      }
      r2 = r4.length;
      if (!(r2)) {
        if (!(r5)) {
          r2 = [];
        } else {
          r3 = [];
          r3[0] = r5;
          r2 = r3;
        }
        r4 = r2;
      }
      r2 = H.scope(null);
      r2[0] = r4;
      r3 = r4.filter;
      r2 = make31466(r2);
      r2 = Reflect.apply(r3, r4, [r2]);
      return r2;
    }, env);
  }

  // F22075
  function make22075(env) {
    return H.capture(function fn22075(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r0 = typeof r4 === "string";
      if (!(!(typeof r4 === "string"))) {
        r3 = new RegExp("^https?:\\/\\/[^\\s/]+", "i");
        r2 = r3.test;
        r1 = r4.trim;
        r1 = Reflect.apply(r1, r4, []);
        r0 = Reflect.apply(r2, r3, [r1]);
      }
      return r0;
    }, env);
  }

  // F22076
  function make22076(env) {
    return H.capture(function fn22076(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r6 = r2[2];
      r0 = !r6;
      if (r6) {
        r3 = arg1;
        r2 = r3.trim;
        r4 = Reflect.apply(r2, r3, []);
        r3 = r4.replace;
        r5 = "";
        r2 = new RegExp("\\/+$", "");
        r3 = Reflect.apply(r3, r4, [r2, r5]);
        r4 = r6.replace;
        r2 = new RegExp("\\/+$", "");
        r2 = Reflect.apply(r4, r6, [r2, r5]);
        r0 = r3 !== r2;
      }
      return r0;
    }, env);
  }

  // F22077
  function make22077(env) {
    return H.capture(function fn22077(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg1;
      r1 = typeof r2 === "string";
      if (!(!(typeof r2 === "string"))) {
        r4 = r2.startsWith;
        r3 = "http://";
        r1 = Reflect.apply(r4, r2, [r3]);
      }
      if (r1) {
        r3 = r2.length;
        r2 = "http://";
        r2 = r2.length;
        r1 = r3 > r2;
      }
      return r1;
    }, env);
  }

  // F31464
  function make31464(env) {
    return H.capture(function fn31464(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r0 = typeof r4 === "string";
      if (!(!(typeof r4 === "string"))) {
        r3 = new RegExp("^https?:\\/\\/[^/\\s]+", "i");
        r2 = r3.test;
        r1 = r4.trim;
        r1 = Reflect.apply(r1, r4, []);
        r0 = Reflect.apply(r2, r3, [r1]);
      }
      return r0;
    }, env);
  }

  // F31465
  function make31465(env) {
    return H.capture(function fn31465(arg1) {
      const get_trim = arg1.trim;
      return Reflect.apply(get_trim, arg1, []);
    }, env);
  }

  // F31466
  function make31466(env) {
    return H.capture(function fn31466(arg1, arg2) {
      const value = env[0];
      const get_indexOf = value.indexOf;
      const value2 = Reflect.apply(get_indexOf, value, [arg1]);
      return value2 === arg2;
    }, env);
  }

  return make1251(void 0);
};
