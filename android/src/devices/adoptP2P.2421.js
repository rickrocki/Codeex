// Metro 2421 · adoptP2P
module.exports = function(H) {
  // F2422
  function make2422(env) {
    return H.capture(function module2421(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[3] = make16715(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.adoptP2P = make16714(scope);
      exports.hostHasP2P = make16713(void 0);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      return void 0;
    }, env);
  }

  // F16713 · hostHasP2P
  function make16713(env) {
    return H.capture(function hostHasP2P(arg1) {
      var r0, r1, r2, r3;
      r2 = arg1;
      r1 = false;
      if (!(r2)) {
        return r1;
      }
      r3 = r2.available;
      r0 = r3 !== r1;
      if (r0) {
        r2 = r2.enabled;
        r0 = r2 !== r1;
      }
      return r0;
    }, env);
  }

  // F16714 · adoptP2P
  function make16714(env) {
    return H.capture(function adoptP2P(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[3];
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

  // F16715 · _adoptP2P
  function make16715(env) {
    return H.capture(function _adoptP2P() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27247(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[3] = r2;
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

  // F27247
  function make27247(env) {
    return H.capture(function fn27247(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make34161(scope));
    }, env);
  }

  // F34161 · ?anon_0_
  function make34161(env) {
    return H.capture(function fn34161(arg1, arg2, arg3) {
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
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 2201; continue; }
              r0 = arg2;
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r18 = 0;
              r17 = void 0;
              r5 = 1;
              r16 = "";
              r15 = null;
              r14 = env.p;
              r13 = "unknown";
              r12 = 4;
              r11 = globalThis;
              r10 = "unreachable";
              r9 = "unavailable";
              r8 = "busy";
              if (r6 === r7) { block = 2167; continue; }
            case 78:
              handler = 2139;
              r2 = r4;
              r1[7] = r4;
              r6 = r1[6];
              if (r18 === r6) { block = 1539; continue; }
              if (r5 === r6) { block = 1196; continue; }
              if (r4 === r6) { block = 1163; continue; }
              if (r7 === r6) { block = 336; continue; }
              if (r3 === r5) { block = 327; continue; }
              if (r3 === r4) { block = 308; continue; }
              r19 = r1[3];
              r6 = r1[4];
              r19[13] = r0;
              r19 = r19[3];
              r20 = r6[0];
              r6 = r6[1];
              r6 = r6[2];
              r6 = Reflect.apply(r20, r17, [r6]);
              r6 = r6.p2pNetworkGeneration;
              r6 = Reflect.apply(r6, r17, []);
              if (!(r19 === r6)) { block = 279; continue; }
              r6 = r1[3];
              r19 = r6[13];
              if (!r19) { block = 250; continue; }
              r20 = r6[1];
              r19 = r6[13];
              r19 = r19.baseUrl;
              r20.p2pBaseUrl = r19;
              r6 = r6[13];
              r6 = r6.candidates;
              r6 = r6.length;
              if (!r6) { block = 250; continue; }
              r6 = r1[3];
              r19 = r6[12];
              r6 = r6[13];
              r6 = r6.candidates;
              r19.ownCandidates = r6;
            case 250:
              handler = 2139;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r19 = {ok: true};
              r6 = {value: null, done: true};
              r6.value = r19;
              return r6;
            case 279:
              handler = 2139;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r19 = {ok: false, reason: "unreachable"};
              r6 = {value: null, done: true};
              r6.value = r19;
              return r6;
            case 308:
              handler = 2139;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 327:
              handler = 2139;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 336:
              handler = 2139;
              if (r3 === r5) { block = 1154; continue; }
              if (r3 === r4) { block = 1131; continue; }
              r19 = r1[3];
              r19[8] = r0;
              r1[5] = r18;
              r6 = r1[4];
              r19 = r19[3];
              r20 = r6[0];
              r6 = r6[1];
              r6 = r6[2];
              r6 = Reflect.apply(r20, r17, [r6]);
              r6 = r6.p2pNetworkGeneration;
              r6 = Reflect.apply(r6, r17, []);
              if (!(r19 === r6)) { block = 1102; continue; }
              r6 = r1[3];
              r19 = r6[8];
              if (!r19) { block = 431; continue; }
              r6 = r6[8];
              r6 = r6.available;
              if (r6) { block = 566; continue; }
            case 431:
              handler = 2139;
              r6 = r1[3];
              r20 = H.globalValue("String");
              r6 = r6[8];
              r21 = r6 == r15;
              r19 = void 0;
              if (r21) { block = 459; continue; }
              r19 = r6.reason;
            case 459:
              handler = 2139;
              if (r19) { block = 465; continue; }
              r19 = r16;
            case 465:
              handler = 2139;
              r6 = r1[3];
              r19 = Reflect.apply(r20, r17, [r19]);
              r6[9] = r19;
              r6 = r6[9];
              if (r6 === r8) { block = 537; continue; }
              r6 = r1[3];
              r19 = r6[9];
              r6 = r9;
              if (!(r19 === r10)) { block = 504; continue; }
              r6 = r10;
            case 504:
              handler = 2139;
              r19 = {ok: false, reason: null};
              r19.reason = r6;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r19;
              return r6;
            case 537:
              handler = 2139;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r19 = {ok: false, reason: "busy"};
              r6 = {value: null, done: true};
              r6.value = r19;
              return r6;
            case 566:
              handler = 2139;
              r6 = r1[3];
              r20 = H.globalValue("String");
              r6 = r6[8];
              r19 = r6.publicKey;
              if (r19) { block = 615; continue; }
              r6 = r1[3];
              r21 = r6[4];
              r22 = r21 == r15;
              r6 = void 0;
              if (r22) { block = 612; continue; }
              r6 = r21.peerKey;
            case 612:
              handler = 2139;
              r19 = r6;
            case 615:
              handler = 2139;
              if (r19) { block = 621; continue; }
              r19 = r16;
            case 621:
              handler = 2139;
              r6 = r1[3];
              r19 = Reflect.apply(r20, r17, [r19]);
              r6[10] = r19;
              r6 = r6[10];
              if (r6) { block = 670; continue; }
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r19 = {ok: false, reason: "unavailable"};
              r6 = {value: null, done: true};
              r6.value = r19;
              return r6;
            case 670:
              handler = 2139;
              r6 = r1[3];
              r19 = H.globalValue("Number");
              r6 = r6[8];
              r6 = r6.port;
              r19 = Reflect.apply(r19, r17, [r6]);
              if (r19) { block = 699; continue; }
              r19 = 0;
            case 699:
              handler = 2139;
              r6 = r1[3];
              r6[11] = r19;
              r20 = H.globalValue("Number");
              r19 = r20.isFinite;
              r6 = r6[11];
              r6 = Reflect.apply(r19, r20, [r6]);
              if (!r6) { block = 1073; continue; }
              r6 = r1[3];
              r6 = r6[11];
              if (r6 <= r18) { block = 1073; continue; }
              r6 = r1[3];
              r20 = {privateKey: null, publicKey: null, peerKey: null, port: null, candidates: null, localCandidates: null, ownCandidates: null};
              r19 = r6[5];
              r20.privateKey = r19;
              r19 = r6[6];
              r20.publicKey = r19;
              r19 = r6[10];
              r20.peerKey = r19;
              r19 = r6[11];
              r20.port = r19;
              r21 = H.globalValue("Array");
              r19 = r21.isArray;
              r6 = r6[8];
              r6 = r6.candidates;
              r6 = Reflect.apply(r19, r21, [r6]);
              if (r6) { block = 829; continue; }
              r19 = [];
              block = 843; continue;
            case 829:
              handler = 2139;
              r6 = r1[3];
              r6 = r6[8];
              r19 = r6.candidates;
            case 843:
              handler = 2139;
              r6 = r1[3];
              r20.candidates = r19;
              r6 = r6[4];
              r19 = r6 == r15;
              r21 = void 0;
              if (r19) { block = 870; continue; }
              r21 = r6.localCandidates;
            case 870:
              handler = 2139;
              if (r21) { block = 877; continue; }
              r21 = [];
            case 877:
              handler = 2139;
              r6 = r1[3];
              r19 = r1[4];
              r20.localCandidates = r21;
              r21 = r6[7];
              r20.ownCandidates = r21;
              r6[12] = r20;
              r23 = H.globalValue("Object");
              r22 = r23.assign;
              r21 = r6[1];
              r20 = {p2p: null};
              r24 = r6[12];
              r20.p2p = r24;
              r20 = Reflect.apply(r22, r23, [r21, r20]);
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[2];
              r19 = Reflect.apply(r20, r17, [r19]);
              r20 = r19.startP2PTunnel;
              r19 = {peerKey: null, port: null, candidates: null, localCandidates: null};
              r21 = r6[10];
              r19.peerKey = r21;
              r21 = r6[11];
              r19.port = r21;
              r6 = r6[12];
              r21 = r6.candidates;
              if (r21) { block = 1003; continue; }
              r21 = [];
            case 1003:
              handler = 2139;
              r6 = r1[3];
              r19.candidates = r21;
              r6 = r6[12];
              r21 = r6.localCandidates;
              if (r21) { block = 1028; continue; }
              r21 = [];
            case 1028:
              handler = 2139;
              r6 = r1[3];
              r19.localCandidates = r21;
              r6 = r6[5];
              r19 = Reflect.apply(r20, r17, [r19, r6]);
              r1[6] = r12;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r19;
              return r6;
            case 1073:
              handler = 2139;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r19 = {ok: false, reason: "unavailable"};
              r6 = {value: null, done: true};
              r6.value = r19;
              return r6;
            case 1102:
              handler = 2139;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r19 = {ok: false, reason: "unreachable"};
              r6 = {value: null, done: true};
              r6.value = r19;
              return r6;
            case 1131:
              handler = 2139;
              r1[5] = r18;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 1154:
              handler = 2139;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 1163:
              handler = 2139;
              r1[5] = r18;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r19 = {ok: false, reason: "unreachable"};
              r6 = {value: null, done: true};
              r6.value = r19;
              return r6;
            case 1196:
              handler = 2139;
              if (r3 === r5) { block = 1530; continue; }
              if (r3 === r4) { block = 1511; continue; }
              r19 = r1[3];
              r6 = r1[4];
              r19[7] = r0;
              r19 = r19[3];
              r20 = r6[0];
              r6 = r6[1];
              r6 = r6[2];
              r6 = Reflect.apply(r20, r17, [r6]);
              r6 = r6.p2pNetworkGeneration;
              r6 = Reflect.apply(r6, r17, []);
              if (!(r19 === r6)) { block = 1482; continue; }
              r6 = r1[3];
              r19 = r1[4];
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[2];
              r19 = Reflect.apply(r20, r17, [r19]);
              r19 = r19.p2pCanRendezvous;
              r6 = r6[1];
              r6 = Reflect.apply(r19, r17, [r6]);
              if (r6) { block = 1332; continue; }
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r19 = {ok: false, reason: "noModule"};
              r6 = {value: null, done: true};
              r6.value = r19;
              return r6;
            case 1332:
              handler = 2139;
              r6 = r1[3];
              r19 = r1[4];
              r1[5] = r5;
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[2];
              r19 = Reflect.apply(r20, r17, [r19]);
              r20 = r19.requestP2PRendezvous;
              r19 = {phonePublicKey: null, candidates: null, localCandidates: null, via: null};
              r21 = r6[6];
              r19.phonePublicKey = r21;
              r21 = r6[7];
              r19.candidates = r21;
              r21 = [];
              r19.localCandidates = r21;
              r21 = r6[0];
              r22 = r21.connectionChannel;
              r21 = r13;
              if (!(typeof r22 === "function")) { block = 1440; continue; }
              r22 = r1[3];
              r23 = r22[0];
              r22 = r23.connectionChannel;
              r21 = Reflect.apply(r22, r23, []);
            case 1440:
              handler = 2139;
              r6 = make37466(r6);
              r19.via = r21;
              r19 = Reflect.apply(r20, r17, [r6, r19]);
              r1[6] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r19;
              return r6;
            case 1482:
              handler = 2139;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r19 = {ok: false, reason: "unreachable"};
              r6 = {value: null, done: true};
              r6.value = r19;
              return r6;
            case 1511:
              handler = 2139;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 1530:
              handler = 2139;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 1539:
              handler = 2139;
              if (r3 === r5) { block = 2130; continue; }
              if (r3 === r4) { block = 2111; continue; }
              r1[4] = r14;
              r20 = H.scope(null);
              r1[3] = r20;
              r6 = r1[0];
              r20[0] = r6;
              r19 = r1[1];
              r20[1] = r19;
              r6 = r1[2];
              r20[2] = r6;
              r20[3] = r17;
              r20[4] = r17;
              r20[5] = r17;
              r20[6] = r17;
              r20[7] = r17;
              r20[8] = r17;
              r20[9] = r17;
              r20[10] = r17;
              r20[11] = r17;
              r20[12] = r17;
              r20[13] = r17;
              r21 = r14[0];
              r6 = r14[1];
              r6 = r6[2];
              r6 = Reflect.apply(r21, r17, [r6]);
              r6 = r6.canUseP2P;
              r6 = Reflect.apply(r6, r17, []);
              if (!r6) { block = 1696; continue; }
              r21 = r14[0];
              r6 = r14[1];
              r6 = r6[2];
              r6 = Reflect.apply(r21, r17, [r6]);
              r6 = r6.p2pCanRendezvous;
              r6 = Reflect.apply(r6, r17, [r19]);
              if (r6) { block = 1725; continue; }
            case 1696:
              handler = 2139;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r21 = {ok: false, reason: "noModule"};
              r6 = {value: null, done: true};
              r6.value = r21;
              return r6;
            case 1725:
              handler = 2139;
              r21 = r14[0];
              r6 = r14[1];
              r6 = r6[2];
              r6 = Reflect.apply(r21, r17, [r6]);
              r6 = r6.p2pNetworkGeneration;
              r6 = Reflect.apply(r6, r17, []);
              r20[3] = r6;
              r6 = r19.p2p;
              r20[4] = r6;
              r22 = r6 == r15;
              r21 = void 0;
              if (r22) { block = 1781; continue; }
              r21 = r6.peerKey;
            case 1781:
              handler = 2139;
              if (!r21) { block = 1796; continue; }
              r21 = r19.p2pBaseUrl;
              if (r21) { block = 2082; continue; }
            case 1796:
              handler = 2139;
              r21 = r6 == r15;
              r22 = void 0;
              if (r21) { block = 1811; continue; }
              r22 = r6.privateKey;
            case 1811:
              handler = 2139;
              if (r22) { block = 1817; continue; }
              r22 = r16;
            case 1817:
              handler = 2139;
              r20[5] = r22;
              r23 = r6 == r15;
              r21 = void 0;
              if (r23) { block = 1836; continue; }
              r21 = r6.publicKey;
            case 1836:
              handler = 2139;
              if (r21) { block = 1842; continue; }
              r21 = r16;
            case 1842:
              handler = 2139;
              if (!r22) { block = 1848; continue; }
              if (r21) { block = 1926; continue; }
            case 1848:
              handler = 2139;
              r23 = r14[0];
              r6 = r14[1];
              r6 = r6[2];
              r6 = Reflect.apply(r23, r17, [r6]);
              r6 = r6.newP2PKeyPair;
              r23 = Reflect.apply(r6, r17, []);
              if (r23) { block = 1907; continue; }
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r24 = {ok: false, reason: "noModule"};
              r6 = {value: null, done: true};
              r6.value = r24;
              return r6;
            case 1907:
              handler = 2139;
              r6 = r23.privateKey;
              r20[5] = r6;
              r21 = r23.publicKey;
              r22 = r6;
            case 1926:
              handler = 2139;
              if (r21) { block = 1957; continue; }
              r23 = r14[0];
              r6 = r14[1];
              r6 = r6[2];
              r6 = Reflect.apply(r23, r17, [r6]);
              r6 = r6.p2pPublicKeyFrom;
              r21 = Reflect.apply(r6, r17, [r22]);
            case 1957:
              handler = 2139;
              if (r21) { block = 1989; continue; }
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r23 = {ok: false, reason: "noKey"};
              r6 = {value: null, done: true};
              r6.value = r23;
              return r6;
            case 1989:
              handler = 2139;
              r23 = r14[0];
              r6 = r14[1];
              r6 = r6[2];
              r6 = Reflect.apply(r23, r17, [r6]);
              r6 = r6.p2pPublicKeyFrom;
              r6 = Reflect.apply(r6, r17, [r22]);
              if (r6) { block = 2023; continue; }
              r6 = r21;
            case 2023:
              handler = 2139;
              r20[6] = r6;
              r20 = r14[0];
              r6 = r14[1];
              r6 = r6[2];
              r6 = Reflect.apply(r20, r17, [r6]);
              r6 = r6.ensureOwnCandidates;
              r19 = Reflect.apply(r6, r17, [r19]);
              r1[6] = r5;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r19;
              return r6;
            case 2082:
              handler = 2139;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r19 = {ok: false};
              r6 = {value: null, done: true};
              r6.value = r19;
              return r6;
            case 2111:
              handler = 2139;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 2130:
              handler = 2139;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 2139:
              handler = -1;
              r6 = caught;
              r19 = r1[5];
              if (r18 === r19) { block = 2158; continue; }
              r1[6] = r4;
              block = 78; continue;
            case 2158:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 2167:
              handler = -1;
              if (r3 === r5) { block = 2199; continue; }
              if (r3 === r4) { block = 2187; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 2187:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 2199:
              handler = -1;
              throw r0;
            case 2201:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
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

  // F37466
  function make37466(env) {
    return H.capture(function fn37466(arg1) {
      const value = env[0];
      const get_request = value.request;
      const get_base = value.base;
      const value2 = env[2];
      const get_apiBase = value2.apiBase;
      const get_rendezvous = value2.rendezvous;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value3 = Reflect.apply(get_concat, "", [get_apiBase, get_rendezvous]);
      const value4 = Reflect.apply(get_base, value, [value3]);
      const value5 = {method: "POST", headers: null, body: null, longRequest: true};
      const value6 = {};
      const get_headers = value.headers;
      const value7 = Reflect.apply(get_headers, value, [true]);
      H.spread(value6, value7);
      value5.headers = value6;
      const global_JSON = H.globalValue("JSON");
      const get_stringify = global_JSON.stringify;
      const value8 = Reflect.apply(get_stringify, global_JSON, [arg1]);
      value5.body = value8;
      const value9 = Reflect.apply(get_request, value, [value4, value5]);
      const get_then = value9.then;
      const value10 = make38580(env);
      return Reflect.apply(get_then, value9, [value10]);
    }, env);
  }

  // F38580
  function make38580(env) {
    return H.capture(function fn38580(arg1) {
      const value = env[0];
      const get_unwrap = value.unwrap;
      return Reflect.apply(get_unwrap, value, [arg1]);
    }, env);
  }

  return make2422(void 0);
};
