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
              H.own(r2, "lanUrls", r11);
              H.own(r2, "ipv6Candidates", r10);
              if (r13) { block = 1205; continue; }
              r10 = {};
              block = 1218; continue;
            case 1205:
              handler = -1;
              r11 = {directUrl: null};
              r11.directUrl = r13;
              r10 = r11;
            case 1218:
              handler = -1;
              r23 = r2;
              r22 = r10;
              r10 = H.spread(r23, r22);
              if (r12) { block = 1235; continue; }
              r10 = {};
              block = 1248; continue;
            case 1235:
              handler = -1;
              r11 = {tcpUrl: null};
              r11.tcpUrl = r12;
              r10 = r11;
            case 1248:
              handler = -1;
              r23 = r2;
              r22 = r10;
              r10 = H.spread(r23, r22);
              if (!r9) { block = 1264; continue; }
              r4 = r5;
            case 1264:
              handler = -1;
              H.own(r2, "proto", r4);
              if (r9) { block = 1277; continue; }
              r4 = {};
              block = 1290; continue;
            case 1277:
              handler = -1;
              r5 = {ticket: null};
              r5.ticket = r9;
              r4 = r5;
            case 1290:
              handler = -1;
              r23 = r2;
              r22 = r4;
              r4 = H.spread(r23, r22);
              if (r8) { block = 1307; continue; }
              r4 = {};
              block = 1320; continue;
            case 1307:
              handler = -1;
              r5 = {tailcat: null};
              r5.tailcat = r8;
              r4 = r5;
            case 1320:
              handler = -1;
              r23 = r2;
              r22 = r4;
              r4 = H.spread(r23, r22);
              if (r7) { block = 1337; continue; }
              r4 = {};
              block = 1350; continue;
            case 1337:
              handler = -1;
              r5 = {p2p: null};
              r5.p2p = r7;
              r4 = r5;
            case 1350:
              handler = -1;
              r23 = r2;
              r22 = r4;
              r4 = H.spread(r23, r22);
              r4 = r6.length;
              if (r4) { block = 1372; continue; }
              r4 = {};
              block = 1385; continue;
            case 1372:
              handler = -1;
              r5 = {customRoutes: null};
              r5.customRoutes = r6;
              r4 = r5;
            case 1385:
              handler = -1;
              r23 = r2;
              r22 = r4;
              r4 = H.spread(r23, r22);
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
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r5 = arg1;
      if (r5) {
        if (!(!(typeof r5 === "object"))) {
          r4 = globalThis;
          r6 = H.globalValue("Number");
          r3 = r5.version;
          r2 = void 0;
          r3 = Reflect.apply(r6, r2, [r3]);
          r0 = 1;
          if (!(!(r3 === r0))) {
            r3 = r5.peerKey;
            r7 = "";
            if (!(!(typeof r3 === "string"))) {
              r6 = r5.peerKey;
              r3 = r6.trim;
              r7 = Reflect.apply(r3, r6, []);
            }
            r6 = H.globalValue("Number");
            r3 = r5.port;
            r6 = Reflect.apply(r6, r2, [r3]);
            if (r7) {
              r8 = H.globalValue("Number");
              r3 = r8.isFinite;
              r3 = Reflect.apply(r3, r8, [r6]);
              if (r3) {
                r1 = 0;
                if (!(r6 <= r1)) {
                  r0 = 65535;
                  if (!(r6 > r0)) {
                    r3 = {peerKey: null, port: null, candidates: null, localCandidates: null};
                    r3.peerKey = r7;
                    r3.port = r6;
                    r9 = r5.candidates;
                    r7 = H.globalValue("Array");
                    r6 = r7.isArray;
                    r6 = Reflect.apply(r6, r7, [r9]);
                    if (!(r6)) {
                      r6 = [];
                    } else {
                      r8 = r9.filter;
                      r7 = make31467(r2);
                      r8 = Reflect.apply(r8, r9, [r7]);
                      r7 = r8.slice;
                      r0 = 16;
                      r6 = Reflect.apply(r7, r8, [r1, r0]);
                    }
                    r3.candidates = r6;
                    r7 = r5.localCandidates;
                    r5 = H.globalValue("Array");
                    r4 = r5.isArray;
                    r4 = Reflect.apply(r4, r5, [r7]);
                    if (!(r4)) {
                      r4 = [];
                    } else {
                      r6 = r7.filter;
                      r5 = make31467(r2);
                      r6 = Reflect.apply(r6, r7, [r5]);
                      r5 = r6.slice;
                      r0 = 16;
                      r4 = Reflect.apply(r5, r6, [r1, r0]);
                    }
                    r3.localCandidates = r4;
                    return r3;
                  }
                }
              }
            }
            return r2;
          }
          return r2;
        }
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  // F9605 · parsePairRoutes
  function make9605(env) {
    return H.capture(function parsePairRoutes(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r23 = env;
              r1 = arg1;
              r14 = void 0;
              r22 = void 0;
              r21 = void 0;
              r20 = void 0;
              r19 = void 0;
              r18 = void 0;
              r17 = void 0;
              r16 = void 0;
              r15 = void 0;
              r13 = globalThis;
              r2 = H.globalValue("Array");
              r0 = r2.isArray;
              r2 = Reflect.apply(r0, r2, [r1]);
              r0 = [];
              if (r2) { block = 51; continue; }
              return r0;
            case 51:
              handler = -1;
              r2 = H.globalValue("Set");
              r3 = void 0;
              r31 = r3;
              r2 = Reflect.construct(r2, []);
              r12 = H.isObject(r2) ? r2 : r3;
              r11 = r1;
              r2 = H.begin(r11);
              r10 = 16;
              r9 = 80;
              r8 = 0;
              r7 = "";
              r6 = 65535;
              r5 = 1;
              r4 = "mqtt";
              r3 = "tcp";
              r1 = "http";
            case 113:
              handler = -1;
              r24 = r11;
              step = H.next(r2); if (step) { r24 = step.value; } else { r2 = r24 = void 0; };
              r25 = r2;
              if (r25 === r14) { block = 664; continue; }
              handler = 657;
              r22 = r24;
              if (!r24) { block = 652; continue; }
              r24 = r22;
              if (!(typeof r24 === "object")) { block = 652; continue; }
              r24 = r22;
              r21 = r24;
              r25 = r24.url;
              r24 = r7;
              if (!(typeof r25 === "string")) { block = 189; continue; }
              r25 = r21;
              r26 = r25.url;
              r25 = r26.trim;
              r24 = Reflect.apply(r25, r26, []);
            case 189:
              handler = 657;
              r20 = r24;
              if (r24) { block = 197; continue; }
              block = 113; continue;
            case 197:
              handler = 657;
              r24 = r21;
              r25 = r24.transport;
              r24 = r3;
              if (r25 === r24) { block = 235; continue; }
              r25 = r21;
              r26 = r25.transport;
              r25 = r1;
              if (!(r26 === r4)) { block = 232; continue; }
              r25 = r4;
            case 232:
              handler = 657;
              r24 = r25;
            case 235:
              handler = 657;
              r19 = r24;
              r18 = r7;
              if (r24 === r3) { block = 369; continue; }
              r24 = r19;
              if (r24 === r4) { block = 306; continue; }
              r25 = r23[4];
              r24 = r20;
              r24 = Reflect.apply(r25, r14, [r24]);
              if (!r24) { block = 471; continue; }
              r26 = r20;
              r25 = r26.replace;
              r24 = new RegExp("\\/+$", "");
              r18 = Reflect.apply(r25, r26, [r24, r7]);
              block = 471; continue;
            case 306:
              handler = 657;
              r26 = new RegExp("^wss:\\/\\/[^\\s/?#]+", "i");
              r25 = r26.test;
              r24 = r20;
              r24 = Reflect.apply(r25, r26, [r24]);
              if (!r24) { block = 471; continue; }
              r26 = r20;
              r25 = r26.replace;
              r24 = new RegExp("\\/+$", "");
              r18 = Reflect.apply(r25, r26, [r24, r7]);
              block = 471; continue;
            case 369:
              handler = 657;
              r26 = new RegExp("^(\\[[^\\]]+\\]|[^\\s/:]+):(\\d+)$", "");
              r25 = r26.exec;
              r24 = r20;
              r25 = Reflect.apply(r25, r26, [r24]);
              r17 = r25;
              r24 = 0;
              if (!r25) { block = 422; continue; }
              r26 = H.globalValue("Number");
              r25 = r17;
              r25 = r25[2];
              r24 = Reflect.apply(r26, r14, [r25]);
            case 422:
              handler = 657;
              r16 = r24;
              r24 = r17;
              if (!r24) { block = 471; continue; }
              r26 = H.globalValue("Number");
              r25 = r26.isInteger;
              r24 = r16;
              r24 = Reflect.apply(r25, r26, [r24]);
              if (!r24) { block = 471; continue; }
              r24 = r16;
              if (!(r24 >= r5)) { block = 471; continue; }
              r24 = r16;
              if (!(r24 <= r6)) { block = 471; continue; }
              r18 = r20;
            case 471:
              handler = 657;
              r24 = r18;
              if (!r24) { block = 647; continue; }
              r25 = r12.has;
              r24 = r18;
              r24 = Reflect.apply(r25, r12, [r24]);
              if (r24) { block = 647; continue; }
              r25 = r12.add;
              r24 = r18;
              r24 = Reflect.apply(r25, r12, [r24]);
              r24 = r21;
              r24 = r24.name;
              r26 = r7;
              if (!(typeof r24 === "string")) { block = 559; continue; }
              r24 = r21;
              r25 = r24.name;
              r24 = r25.trim;
              r25 = Reflect.apply(r24, r25, []);
              r24 = r25.slice;
              r26 = Reflect.apply(r24, r25, [r8, r9]);
            case 559:
              handler = 657;
              r15 = r26;
              r25 = r0.push;
              r24 = {url: null, transport: null};
              r27 = r18;
              r24.url = r27;
              r27 = r19;
              r24.transport = r27;
              if (r26) { block = 594; continue; }
              r26 = {};
              block = 610; continue;
            case 594:
              handler = 657;
              r27 = {name: null};
              r28 = r15;
              r27.name = r28;
              r26 = r27;
            case 610:
              handler = 657;
              r30 = r24;
              r29 = r26;
              r26 = H.spread(r30, r29);
              r24 = Reflect.apply(r25, r0, [r24]);
              r24 = r0.length;
              if (r24 >= r10) { block = 639; continue; }
              block = 113; continue;
            case 639:
              handler = -1;
              r24 = r2;
              H.close(r24, false);
              block = 664; continue;
            case 647:
              handler = 657;
              block = 113; continue;
            case 652:
              handler = 657;
              block = 113; continue;
            case 657:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 664:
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
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = arguments[1];
      r1 = void 0;
      if (!(!(r2 === r1))) {
        r3 = globalThis;
        r4 = H.globalValue("Date");
        r3 = r4.now;
        r2 = Reflect.apply(r3, r4, []);
      }
      r3 = arg1;
      if (r3) {
        if (!(!(typeof r3 === "object"))) {
          r8 = globalThis;
          r5 = H.globalValue("Number");
          r4 = r3.version;
          r4 = Reflect.apply(r5, r1, [r4]);
          r0 = 1;
          if (!(!(r4 === r0))) {
            r5 = r3.address;
            r4 = "";
            r7 = r4;
            if (!(!(typeof r5 === "string"))) {
              r6 = r3.address;
              r5 = r6.trim;
              r7 = Reflect.apply(r5, r6, []);
            }
            r6 = r3.key;
            r5 = r4;
            if (!(!(typeof r6 === "string"))) {
              r9 = r3.key;
              r6 = r9.trim;
              r5 = Reflect.apply(r6, r9, []);
            }
            r6 = r3.proof;
            if (!(!(typeof r6 === "string"))) {
              r9 = r3.proof;
              r6 = r9.trim;
              r4 = Reflect.apply(r6, r9, []);
            }
            r9 = H.globalValue("Number");
            r6 = r3.port;
            r6 = Reflect.apply(r9, r1, [r6]);
            r9 = H.globalValue("Number");
            r3 = r3.expiresAt;
            r3 = Reflect.apply(r9, r1, [r3]);
            r10 = new RegExp("^tc[\\x21-\\x7e]{1,4095}$", "");
            r9 = r10.test;
            r9 = Reflect.apply(r9, r10, [r7]);
            if (!(r9)) {
              return r1;
            }
            r10 = new RegExp("^privkey:[0-9a-f]{64}$", "");
            r9 = r10.test;
            r9 = Reflect.apply(r9, r10, [r5]);
            if (!(r9)) {
              return r1;
            }
            r10 = new RegExp("^[A-Za-z0-9_-]{43}$", "");
            r9 = r10.test;
            r9 = Reflect.apply(r9, r10, [r4]);
            if (!(r9)) {
              return r1;
            }
            r10 = H.globalValue("Number");
            r9 = r10.isInteger;
            r9 = Reflect.apply(r9, r10, [r6]);
            if (r9) {
              r0 = 0;
              if (!(r6 <= r0)) {
                r0 = 65535;
                if (!(r6 > r0)) {
                  r9 = H.globalValue("Number");
                  r8 = r9.isFinite;
                  r8 = Reflect.apply(r8, r9, [r3]);
                  if (r8) {
                    r0 = 1000;
                    r0 = r3 * r0;
                    if (!(r0 <= r2)) {
                      r2 = {version: 1, address: null, port: null, key: null, proof: null, expiresAt: null};
                      r2.address = r7;
                      r2.port = r6;
                      r2.key = r5;
                      r2.proof = r4;
                      r2.expiresAt = r3;
                      return r2;
                    }
                  }
                  return r1;
                }
              }
            }
            return r1;
          }
          return r1;
        }
      }
      return r1;
    }, env);
  }

  // F9608 · pairTargets
  function make9608(env) {
    return H.capture(function pairTargets(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = H.scope(null);
              r1 = arg1;
              r0 = [];
              r3[0] = r0;
              r4 = r1.tcpUrl;
              r7 = "";
              r2 = r7;
              if (!(typeof r4 === "string")) { block = 53; continue; }
              r5 = r1.tcpUrl;
              r4 = r5.trim;
              r2 = Reflect.apply(r4, r5, []);
            case 53:
              handler = -1;
              r5 = new RegExp("^(\\[[^\\]]+\\]|[^\\s/:]+):\\d+$", "");
              r4 = r5.test;
              r4 = Reflect.apply(r4, r5, [r2]);
              r6 = r2;
              r2 = r7;
              if (!r4) { block = 110; continue; }
              r4 = globalThis;
              r4 = H.globalValue("HermesInternal");
              r5 = r4.concat;
              r4 = "http://";
              r2 = Reflect.apply(r5, r4, [r6]);
            case 110:
              handler = -1;
              r4 = r1.directUrl;
              if (!(typeof r4 === "string")) { block = 139; continue; }
              r5 = r1.directUrl;
              r4 = r5.trim;
              r7 = Reflect.apply(r4, r5, []);
            case 139:
              handler = -1;
              r6 = env;
              r5 = make22078(r3);
              r3 = r1.mode;
              r8 = "relay";
              if (r3 === r8) { block = 368; continue; }
              r3 = r1.lanBaseUrl;
              if (r3) { block = 177; continue; }
              r3 = r1.baseUrl;
            case 177:
              handler = -1;
              r10 = "lan";
              r4 = void 0;
              r3 = Reflect.apply(r5, r4, [r10, r3]);
              r11 = r1.lanUrls;
              if (r11) { block = 202; continue; }
              r11 = [];
            case 202:
              handler = -1;
              r3 = r11;
              r9 = H.begin(r3);
            case 208:
              handler = -1;
              r11 = r3;
              step = H.next(r9); if (step) { r11 = step.value; } else { r9 = r11 = void 0; };
              r12 = r9;
              if (r12 === r4) { block = 237; continue; }
              handler = 230;
              r11 = Reflect.apply(r5, r4, [r10, r11]);
              block = 208; continue;
            case 230:
              handler = -1;
              r3 = caught;
              H.close(r9, true);
              throw r3;
            case 237:
              handler = -1;
              r11 = r1.ipv6Urls;
              if (r11) { block = 250; continue; }
              r11 = [];
            case 250:
              handler = -1;
              r3 = r11;
              r9 = H.begin(r3);
            case 256:
              handler = -1;
              r11 = r3;
              step = H.next(r9); if (step) { r11 = step.value; } else { r9 = r11 = void 0; };
              r12 = r9;
              if (r12 === r4) { block = 285; continue; }
              handler = 278;
              r11 = Reflect.apply(r5, r4, [r10, r11]);
              block = 256; continue;
            case 278:
              handler = -1;
              r3 = caught;
              H.close(r9, true);
              throw r3;
            case 285:
              handler = -1;
              r3 = Reflect.apply(r5, r4, [r10, r7]);
              r3 = Reflect.apply(r5, r4, [r10, r2]);
              r11 = r1.customRoutes;
              if (r11) { block = 310; continue; }
              r11 = [];
            case 310:
              handler = -1;
              r3 = r11;
              r9 = H.begin(r3);
            case 316:
              handler = -1;
              r11 = r3;
              step = H.next(r9); if (step) { r12 = step.value; } else { r9 = r12 = void 0; };
              r11 = r9;
              if (r11 === r4) { block = 354; continue; }
              handler = 347;
              r11 = r6[8];
              r11 = Reflect.apply(r11, r4, [r12]);
              r11 = Reflect.apply(r5, r4, [r10, r11]);
              block = 316; continue;
            case 347:
              handler = -1;
              r3 = caught;
              H.close(r9, true);
              throw r3;
            case 354:
              handler = -1;
              r3 = r1.relayBaseUrl;
              r3 = Reflect.apply(r5, r4, [r8, r3]);
              return r0;
            case 368:
              handler = -1;
              r3 = r1.relayBaseUrl;
              if (r3) { block = 382; continue; }
              r3 = r1.baseUrl;
            case 382:
              handler = -1;
              r4 = void 0;
              r3 = Reflect.apply(r5, r4, [r8, r3]);
              r8 = r1.lanBaseUrl;
              r3 = "lan";
              r8 = Reflect.apply(r5, r4, [r3, r8]);
              r10 = r1.lanUrls;
              if (r10) { block = 419; continue; }
              r10 = [];
            case 419:
              handler = -1;
              r8 = r10;
              r9 = H.begin(r8);
            case 425:
              handler = -1;
              r10 = r8;
              step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
              r11 = r9;
              if (r11 === r4) { block = 454; continue; }
              handler = 447;
              r10 = Reflect.apply(r5, r4, [r3, r10]);
              block = 425; continue;
            case 447:
              handler = -1;
              r8 = caught;
              H.close(r9, true);
              throw r8;
            case 454:
              handler = -1;
              r10 = r1.ipv6Urls;
              if (r10) { block = 467; continue; }
              r10 = [];
            case 467:
              handler = -1;
              r8 = r10;
              r9 = H.begin(r8);
            case 473:
              handler = -1;
              r10 = r8;
              step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
              r11 = r9;
              if (r11 === r4) { block = 502; continue; }
              handler = 495;
              r10 = Reflect.apply(r5, r4, [r3, r10]);
              block = 473; continue;
            case 495:
              handler = -1;
              r8 = caught;
              H.close(r9, true);
              throw r8;
            case 502:
              handler = -1;
              r7 = Reflect.apply(r5, r4, [r3, r7]);
              r2 = Reflect.apply(r5, r4, [r3, r2]);
              r7 = r1.customRoutes;
              if (r7) { block = 527; continue; }
              r7 = [];
            case 527:
              handler = -1;
              r1 = r7;
              r2 = H.begin(r1);
            case 533:
              handler = -1;
              r7 = r1;
              step = H.next(r2); if (step) { r8 = step.value; } else { r2 = r8 = void 0; };
              r7 = r2;
              if (r7 === r4) { block = 571; continue; }
              handler = 564;
              r7 = r6[8];
              r7 = Reflect.apply(r7, r4, [r8]);
              r7 = Reflect.apply(r5, r4, [r3, r7]);
              block = 533; continue;
            case 564:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 571:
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

  // F22078 · push
  function make22078(env) {
    return H.capture(function push(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = arg2;
      r5 = "";
      r3 = r5;
      if (!(!(typeof r2 === "string"))) {
        r1 = r2.trim;
        r4 = Reflect.apply(r1, r2, []);
        r2 = r4.replace;
        r1 = new RegExp("\\/+$", "");
        r3 = Reflect.apply(r2, r4, [r1, r5]);
      }
      r1 = H.scope(null);
      r1[0] = r3;
      r4 = new RegExp("^https?:\\/\\/[^/\\s]+", "i");
      r2 = r4.test;
      r2 = Reflect.apply(r2, r4, [r3]);
      r4 = r3;
      if (!(r2)) {
        r0 = void 0;
        return r0;
      }
      r2 = env;
      r3 = r2[0];
      r2 = r3.some;
      r1 = make31468(r1);
      r1 = Reflect.apply(r2, r3, [r1]);
      if (!(r1)) {
        r5 = arg1;
        r2 = r3.push;
        r1 = {mode: null, base: null};
        r1.mode = r5;
        r1.base = r4;
        r1 = Reflect.apply(r2, r3, [r1]);
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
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

  // F31467
  function make31467(env) {
    return H.capture(function fn31467(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r0 = typeof r4 === "string";
      if (!(!(typeof r4 === "string"))) {
        r3 = new RegExp("^[0-9a-f.:[\\]]+$", "i");
        r2 = r3.test;
        r1 = r4.trim;
        r1 = Reflect.apply(r1, r4, []);
        r0 = Reflect.apply(r2, r3, [r1]);
      }
      return r0;
    }, env);
  }

  // F31468
  function make31468(env) {
    return H.capture(function fn31468(arg1) {
      const get_base = arg1.base;
      const value = env[0];
      return get_base === value;
    }, env);
  }

  return make1251(void 0);
};
