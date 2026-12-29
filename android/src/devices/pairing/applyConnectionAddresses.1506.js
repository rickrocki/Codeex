// Metro 1506 · applyConnectionAddresses
module.exports = function(H) {
  // F1507
  function make1507(env) {
    return H.capture(function module1506(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[2] = make10884(scope);
      scope[4] = make10888(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.applyConnectionAddresses = make10887(scope);
      exports.buildConnectionAddresses = make10886(scope);
      exports.displayIpv6Address = make10889(scope);
      exports.explicitLanPort = make10885(scope);
      exports.isLanSlotAddress = make10890(scope);
      scope[3] = make10891(scope);
      scope[5] = make10892(void 0);
      return void 0;
    }, env);
  }

  // F10884 · sourceT
  function make10884(env) {
    return H.capture(function sourceT(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_translate = value4.translate;
      const value5 = value2[1];
      const value6 = value(value5);
      const get_MESSAGES = value6.MESSAGES;
      return get_translate(get_MESSAGES, "zh-Hans", arg1, arg2);
    }, env);
  }

  // F10885 · explicitLanPort
  function make10885(env) {
    return H.capture(function explicitLanPort(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = arg1;
      r1 = globalThis;
      r3 = H.globalValue("String");
      r1 = r2;
      if (!(r1)) {
        r1 = "";
      }
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, [r1]);
      r1 = r3.trim;
      r5 = Reflect.apply(r1, r3, []);
      r4 = r5.replace;
      r3 = "";
      r1 = new RegExp("^https?:\\/\\/", "i");
      r4 = Reflect.apply(r4, r5, [r1, r3]);
      r3 = new RegExp("^(?:\\[[^\\]]+\\]|[^:]+):\\d+$", "");
      r1 = r3.test;
      r1 = Reflect.apply(r1, r3, [r4]);
      if (!(r1)) {
        return r0;
      }
      r1 = env;
      r3 = r1[0];
      r1 = r1[1];
      r1 = r1[2];
      r1 = Reflect.apply(r3, r0, [r1]);
      r1 = r1.parseDirectAddress;
      r2 = Reflect.apply(r1, r0, [r2]);
      r3 = r2.ok;
      r1 = void 0;
      if (r3) {
        r2 = r2.target;
        r1 = r2.port;
      }
      return r1;
    }, env);
  }

  // F10886 · buildConnectionAddresses
  function make10886(env) {
    return H.capture(function buildConnectionAddresses(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r2 = r5[3];
            if (typeof r2 === "function") { block = 25; continue; }
            r18 = "Trying to call a non-function";
            r2 = H.invalid(r18);
          case 25:
            r4 = arg3;
            r1 = null;
            if (!(r4 == r1)) { block = 38; continue; }
            r4 = r5[2];
          case 38:
            r3 = arg1;
            r2 = r3.relay;
            r12 = "";
            r11 = r12;
            if (!(typeof r2 === "string")) { block = 77; continue; }
            r6 = r3.relay;
            r2 = r6.trim;
            r11 = Reflect.apply(r2, r6, []);
          case 77:
            if (!r11) { block = 134; continue; }
            r6 = new RegExp("^https?:\\/\\/[^\\s]+$", "i");
            r2 = r6.test;
            r2 = Reflect.apply(r2, r6, [r11]);
            if (r2) { block = 134; continue; }
            r2 = {ok: false, error: null};
            r6 = "devices.plugin.relayUrlProblem";
            r1 = void 0;
            r6 = Reflect.apply(r4, r1, [r6]);
            r2.error = r6;
            return r2;
          case 134:
            r6 = r3.lan;
            r9 = r12;
            if (!(typeof r6 === "string")) { block = 160; continue; }
            r2 = r6.trim;
            r9 = Reflect.apply(r2, r6, []);
          case 160:
            r13 = arg2;
            if (r9) { block = 181; continue; }
            r6 = {ok: true, url: ""};
            block = 316; continue;
          case 181:
            r7 = r5[0];
            r2 = r5[1];
            r8 = r2[2];
            r1 = void 0;
            r8 = Reflect.apply(r7, r1, [r8]);
            r8 = r8.parseDirectAddress;
            r8 = Reflect.apply(r8, r1, [r9, r4]);
            r9 = r8.ok;
            if (r9) { block = 244; continue; }
            r9 = {ok: false, error: null};
            r10 = r8.error;
            r9.error = r10;
            r6 = r9;
            block = 316; continue;
          case 244:
            r2 = r2[2];
            r2 = Reflect.apply(r7, r1, [r2]);
            r7 = r2.cleartextRestriction;
            r2 = r8.target;
            r7 = Reflect.apply(r7, r1, [r2, r13, r4]);
            if (r7) { block = 299; continue; }
            r2 = {ok: true, url: null};
            r8 = r8.target;
            r8 = r8.url;
            r2.url = r8;
            r6 = r2;
            block = 316; continue;
          case 299:
            r2 = {ok: false, error: null};
            r2.error = r7;
            r6 = r2;
          case 316:
            r2 = r6.ok;
            if (r2) { block = 326; continue; }
            return r6;
          case 326:
            r9 = r3.lan;
            r2 = globalThis;
            r8 = H.globalValue("String");
            r7 = r9;
            if (r7) { block = 349; continue; }
            r7 = r12;
          case 349:
            r1 = void 0;
            r8 = Reflect.apply(r8, r1, [r7]);
            r7 = r8.trim;
            r10 = Reflect.apply(r7, r8, []);
            r8 = r10.replace;
            r7 = new RegExp("^https?:\\/\\/", "i");
            r10 = Reflect.apply(r8, r10, [r7, r12]);
            r8 = new RegExp("^(?:\\[[^\\]]+\\]|[^:]+):\\d+$", "");
            r7 = r8.test;
            r8 = Reflect.apply(r7, r8, [r10]);
            r7 = void 0;
            if (!r8) { block = 470; continue; }
            r10 = r5[0];
            r8 = r5[1];
            r8 = r8[2];
            r8 = Reflect.apply(r10, r1, [r8]);
            r8 = r8.parseDirectAddress;
            r9 = Reflect.apply(r8, r1, [r9]);
            r10 = r9.ok;
            r8 = void 0;
            if (!r10) { block = 467; continue; }
            r9 = r9.target;
            r8 = r9.port;
          case 467:
            r7 = r8;
          case 470:
            if (r7 === r1) { block = 487; continue; }
            r0 = 1024;
            if (r7 < r0) { block = 1169; continue; }
          case 487:
            r8 = r6.url;
            r7 = r3.direct;
            r14 = r12;
            if (!(typeof r7 === "string")) { block = 518; continue; }
            r6 = r7.trim;
            r14 = Reflect.apply(r6, r7, []);
          case 518:
            if (r14) { block = 536; continue; }
            r6 = {ok: true, url: ""};
            block = 669; continue;
          case 536:
            r9 = r5[0];
            r7 = r5[1];
            r10 = r7[2];
            r10 = Reflect.apply(r9, r1, [r10]);
            r10 = r10.parseDirectAddress;
            r10 = Reflect.apply(r10, r1, [r14, r4]);
            r14 = r10.ok;
            if (r14) { block = 597; continue; }
            r14 = {ok: false, error: null};
            r15 = r10.error;
            r14.error = r15;
            r6 = r14;
            block = 669; continue;
          case 597:
            r7 = r7[2];
            r7 = Reflect.apply(r9, r1, [r7]);
            r9 = r7.cleartextRestriction;
            r7 = r10.target;
            r9 = Reflect.apply(r9, r1, [r7, r13, r4]);
            if (r9) { block = 652; continue; }
            r7 = {ok: true, url: null};
            r10 = r10.target;
            r10 = r10.url;
            r7.url = r10;
            r6 = r7;
            block = 669; continue;
          case 652:
            r7 = {ok: false, error: null};
            r7.error = r9;
            r6 = r7;
          case 669:
            r7 = r6.ok;
            if (r7) { block = 679; continue; }
            return r6;
          case 679:
            r7 = r6.url;
            r9 = r3.ipv6;
            r14 = r12;
            if (!(typeof r9 === "string")) { block = 710; continue; }
            r6 = r9.trim;
            r14 = Reflect.apply(r6, r9, []);
          case 710:
            if (r14) { block = 728; continue; }
            r6 = {ok: true, url: ""};
            block = 861; continue;
          case 728:
            r9 = r5[0];
            r5 = r5[1];
            r10 = r5[2];
            r10 = Reflect.apply(r9, r1, [r10]);
            r10 = r10.parseDirectAddress;
            r10 = Reflect.apply(r10, r1, [r14, r4]);
            r14 = r10.ok;
            if (r14) { block = 789; continue; }
            r14 = {ok: false, error: null};
            r15 = r10.error;
            r14.error = r15;
            r6 = r14;
            block = 861; continue;
          case 789:
            r5 = r5[2];
            r5 = Reflect.apply(r9, r1, [r5]);
            r9 = r5.cleartextRestriction;
            r5 = r10.target;
            r9 = Reflect.apply(r9, r1, [r5, r13, r4]);
            if (r9) { block = 844; continue; }
            r5 = {ok: true, url: null};
            r10 = r10.target;
            r10 = r10.url;
            r5.url = r10;
            r6 = r5;
            block = 861; continue;
          case 844:
            r5 = {ok: false, error: null};
            r5.error = r9;
            r6 = r5;
          case 861:
            r5 = r6.ok;
            if (r5) { block = 871; continue; }
            return r6;
          case 871:
            r5 = r3.tcp;
            r10 = r12;
            if (!(typeof r5 === "string")) { block = 953; continue; }
            r5 = r3.tcp;
            r3 = r5.trim;
            r9 = Reflect.apply(r3, r5, []);
            r5 = r9.replace;
            r3 = new RegExp("^https?:\\/\\/", "i");
            r9 = Reflect.apply(r5, r9, [r3, r12]);
            r5 = r9.replace;
            r3 = new RegExp("\\/+$", "");
            r10 = Reflect.apply(r5, r9, [r3, r12]);
          case 953:
            r5 = r12;
            if (!r10) { block = 1072; continue; }
            r9 = new RegExp("^(\\[[^\\]]+\\]|[^\\s/:?#]+):(\\d+)$", "");
            r3 = r9.exec;
            r3 = Reflect.apply(r3, r9, [r10]);
            r10 = 0;
            if (!r3) { block = 1003; continue; }
            r13 = H.globalValue("Number");
            r9 = r3[2];
            r10 = Reflect.apply(r13, r1, [r9]);
          case 1003:
            if (!r3) { block = 1144; continue; }
            r13 = H.globalValue("Number");
            r9 = r13.isInteger;
            r9 = Reflect.apply(r9, r13, [r10]);
            if (!r9) { block = 1144; continue; }
            r0 = 1;
            if (r10 < r0) { block = 1144; continue; }
            r0 = 65535;
            if (r10 > r0) { block = 1144; continue; }
            r9 = r3[1];
            r2 = H.globalValue("HermesInternal");
            r3 = r2.concat;
            r2 = ":";
            r5 = Reflect.apply(r3, r12, [r9, r2, r10]);
          case 1072:
            r2 = {ok: true, addresses: null};
            r3 = {relay: null, lan: null, direct: null, ipv6: null, tcp: null};
            r10 = r11.replace;
            r9 = new RegExp("\\/+$", "");
            r9 = Reflect.apply(r10, r11, [r9, r12]);
            r3.relay = r9;
            r3.lan = r8;
            r3.direct = r7;
            r6 = r6.url;
            r3.ipv6 = r6;
            r3.tcp = r5;
            r2.addresses = r3;
            return r2;
          case 1144:
            r2 = {ok: false, error: null};
            r3 = "devices.network.tcpBadFormat";
            r3 = Reflect.apply(r4, r1, [r3]);
            r2.error = r3;
            return r2;
          case 1169:
            r2 = {ok: false, error: null};
            r3 = "svc.pair.portRangeLan";
            r3 = Reflect.apply(r4, r1, [r3]);
            r2.error = r3;
            return r2;
        }
      }
    }, env);
  }

  // F10887 · applyConnectionAddresses
  function make10887(env) {
    return H.capture(function applyConnectionAddresses(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r5 = env;
      r3 = arg1;
      r2 = arg2;
      r4 = r2.relay;
      r6 = r5[0];
      r7 = r5[1];
      r5 = r7[3];
      r0 = void 0;
      r8 = Reflect.apply(r6, r0, [r5]);
      if (!(r4)) {
        r5 = r8.applyConfiguredRelayAddresses;
        r4 = [];
        r4 = Reflect.apply(r5, r0, [r3, r4]);
        r4 = r7;
        r5 = r6;
      } else {
        r10 = r8.relayAddressesWithPrimary;
        r8 = r7[3];
        r8 = Reflect.apply(r6, r0, [r8]);
        r8 = r8.configuredRelayAddresses;
        r9 = Reflect.apply(r8, r0, [r3]);
        r8 = r2.relay;
        r9 = Reflect.apply(r10, r0, [r9, r8]);
        r8 = r7[3];
        r8 = Reflect.apply(r6, r0, [r8]);
        r8 = r8.applyConfiguredRelayAddresses;
        r8 = Reflect.apply(r8, r0, [r3, r9]);
        r4 = r7;
        r5 = r6;
      }
      r6 = r2.lan;
      if (!(r6)) {
        r6 = "lanBaseUrl";
        r1 = delete r3[r6];
        r6 = "lanCandidates";
        r1 = delete r3[r6];
      } else {
        r6 = r2.lan;
        r3.lanBaseUrl = r6;
        r6 = globalThis;
        r8 = H.globalValue("Array");
        r7 = r8.isArray;
        r6 = r3.lanCandidates;
        r6 = Reflect.apply(r7, r8, [r6]);
        if (!(r6)) {
          r9 = [];
        } else {
          r9 = r3.lanCandidates;
        }
        r6 = r4[3];
        r6 = Reflect.apply(r5, r0, [r6]);
        r8 = r6.mergeAddressCandidates;
        r6 = r2.lan;
        r7 = [];
        r7[0] = r6;
        r10 = r2.lan;
        r6 = [];
        r6[0] = r10;
        r10 = r3.lanManualBaseUrl;
        r6[1] = r10;
        r6 = Reflect.apply(r8, r0, [r7, r9, r6]);
        r3.lanCandidates = r6;
      }
      r6 = r2.direct;
      if (!(r6 === r0)) {
        r6 = r2.direct;
        if (!(r6)) {
          r6 = "lanManualBaseUrl";
          r1 = delete r3[r6];
        } else {
          r6 = r2.direct;
          r3.lanManualBaseUrl = r6;
        }
      }
      r6 = r2.ipv6;
      if (!(r6 === r0)) {
        r6 = r2.ipv6;
        if (!(r6)) {
          r6 = "ipv6BaseUrl";
          r1 = delete r3[r6];
          r6 = "ipv6Candidates";
          r1 = delete r3[r6];
        } else {
          r6 = r2.ipv6;
          r3.ipv6BaseUrl = r6;
          r6 = globalThis;
          r8 = H.globalValue("Array");
          r7 = r8.isArray;
          r6 = r3.ipv6Candidates;
          r6 = Reflect.apply(r7, r8, [r6]);
          if (!(r6)) {
            r7 = [];
          } else {
            r7 = r3.ipv6Candidates;
          }
          r4 = r4[3];
          r4 = Reflect.apply(r5, r0, [r4]);
          r6 = r4.mergeAddressCandidates;
          r4 = r2.ipv6;
          r5 = [];
          r5[0] = r4;
          r8 = r2.ipv6;
          r4 = [];
          r4[0] = r8;
          r4 = Reflect.apply(r6, r0, [r5, r7, r4]);
          r3.ipv6Candidates = r4;
        }
      }
      r4 = r2.tcp;
      if (!(r4 === r0)) {
        r4 = r2.tcp;
        if (!(r4)) {
          r4 = "tcpTarget";
          r1 = delete r3[r4];
        } else {
          r2 = r2.tcp;
          r3.tcpTarget = r2;
        }
      }
      return r0;
    }, env);
  }

  // F10888 · isLoopbackUrl
  function make10888(env) {
    return H.capture(function isLoopbackUrl(arg1) {
      const value = new RegExp("^https?:\\/\\/(?:127\\.0\\.0\\.1|localhost|\\[::1\\])(?::|\\/|$)", "i");
      const get_test = value.test;
      return Reflect.apply(get_test, value, [arg1]);
    }, env);
  }

  // F10889 · displayIpv6Address
  function make10889(env) {
    return H.capture(function displayIpv6Address(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = arg1;
              r4 = void 0;
              r5 = void 0;
              r1 = null;
              r2 = r0 == r1;
              r6 = void 0;
              if (r2) { block = 24; continue; }
              r6 = r0.ipv6BaseUrl;
            case 24:
              handler = -1;
              r3 = env;
              r2 = make22831(r4);
              r6 = Reflect.apply(r2, r4, [r6]);
              if (!r6) { block = 54; continue; }
              r7 = r3[4];
              r7 = Reflect.apply(r7, r4, [r6]);
              if (r7) { block = 54; continue; }
              return r6;
            case 54:
              handler = -1;
              r6 = globalThis;
              r7 = H.globalValue("Array");
              r6 = r7.isArray;
              r8 = r0 == r1;
              r1 = void 0;
              if (r8) { block = 82; continue; }
              r1 = r0.ipv6Candidates;
            case 82:
              handler = -1;
              r1 = Reflect.apply(r6, r7, [r1]);
              if (r1) { block = 96; continue; }
              r6 = [];
              block = 102; continue;
            case 96:
              handler = -1;
              r6 = r0.ipv6Candidates;
            case 102:
              handler = -1;
              r0 = r6;
              r1 = H.begin(r0);
            case 108:
              handler = -1;
              r6 = r0;
              step = H.next(r1); if (step) { r6 = step.value; } else { r1 = r6 = void 0; };
              r7 = r1;
              if (r7 === r4) { block = 168; continue; }
              handler = 161;
              r6 = Reflect.apply(r2, r4, [r6]);
              r5 = r6;
              if (!r6) { block = 159; continue; }
              r7 = r3[4];
              r6 = r5;
              r6 = Reflect.apply(r7, r4, [r6]);
              if (r6) { block = 159; continue; }
              r6 = r5;
              handler = -1;
              r7 = r1;
              H.close(r7, false);
              return r6;
            case 159:
              handler = 161;
              block = 108; continue;
            case 161:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 168:
              handler = -1;
              r0 = "";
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

  // F10890 · isLanSlotAddress
  function make10890(env) {
    return H.capture(function isLanSlotAddress(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r7 = r4[5];
            if (typeof r7 === "function") { block = 25; continue; }
            r16 = "Trying to call a non-function";
            r4 = H.invalid(r16);
          case 25:
            r6 = arg2;
            r4 = globalThis;
            r5 = H.globalValue("String");
            r3 = null;
            if (!(r6 == r3)) { block = 46; continue; }
            r6 = "";
          case 46:
            r9 = H.scope(env);
            r1 = void 0;
            r6 = Reflect.apply(r5, r1, [r6]);
            r5 = r6.trim;
            r10 = Reflect.apply(r5, r6, []);
            r6 = r10.replace;
            r8 = "";
            r5 = new RegExp("\\/+$", "");
            r5 = Reflect.apply(r6, r10, [r5, r8]);
            r9[0] = r5;
            if (!r5) { block = 107; continue; }
            r6 = arg1;
            if (r6) { block = 111; continue; }
          case 107:
            r2 = false;
            return r2;
          case 111:
            r12 = H.globalValue("Set");
            r10 = r6.relayBaseUrl;
            r11 = [];
            r11[0] = r10;
            r10 = r6.connectedRelayUrl;
            r11[1] = r10;
            r10 = r6.relayUrls;
            if (!(r10 == r3)) { block = 155; continue; }
            r10 = [];
          case 155:
            r14 = 2;
            r16 = r11;
            r15 = r10;
            r0 = H.append(r16, r15, r14);
            r10 = r6.relayConfiguredUrls;
            if (!(r10 == r3)) { block = 182; continue; }
            r10 = [];
          case 182:
            r16 = r11;
            r15 = r10;
            r14 = r0;
            r0 = H.append(r16, r15, r14);
            r10 = r11.map;
            r13 = Reflect.apply(r10, r11, [r7]);
            r11 = r13.filter;
            r10 = H.globalValue("Boolean");
            r16 = Reflect.apply(r11, r13, [r10]);
            r11 = void 0;
            r17 = r11;
            r10 = Reflect.construct(r12, [r16]);
            r11 = H.isObject(r10) ? r10 : r11;
            r10 = r11.has;
            r10 = Reflect.apply(r10, r11, [r5]);
            if (r10) { block = 973; continue; }
            r10 = r6.lanManualBaseUrl;
            if (!r10) { block = 344; continue; }
            r11 = r6.lanManualBaseUrl;
            if (typeof r7 === "function") { block = 285; continue; }
            r16 = "Trying to call a non-function";
            r10 = H.invalid(r16);
          case 285:
            r10 = H.globalValue("String");
            if (!(r11 == r3)) { block = 298; continue; }
            r11 = r8;
          case 298:
            r11 = Reflect.apply(r10, r1, [r11]);
            r10 = r11.trim;
            r12 = Reflect.apply(r10, r11, []);
            r11 = r12.replace;
            r10 = new RegExp("\\/+$", "");
            r10 = Reflect.apply(r11, r12, [r10, r8]);
            if (r5 === r10) { block = 969; continue; }
          case 344:
            r10 = r6.ipv6BaseUrl;
            if (!r10) { block = 436; continue; }
            r11 = r6.ipv6BaseUrl;
            if (typeof r7 === "function") { block = 377; continue; }
            r16 = "Trying to call a non-function";
            r10 = H.invalid(r16);
          case 377:
            r10 = H.globalValue("String");
            if (!(r11 == r3)) { block = 390; continue; }
            r11 = r8;
          case 390:
            r11 = Reflect.apply(r10, r1, [r11]);
            r10 = r11.trim;
            r12 = Reflect.apply(r10, r11, []);
            r11 = r12.replace;
            r10 = new RegExp("\\/+$", "");
            r10 = Reflect.apply(r11, r12, [r10, r8]);
            if (r5 === r10) { block = 965; continue; }
          case 436:
            r11 = r6.ipv6Candidates;
            if (!(r11 == r3)) { block = 450; continue; }
            r11 = [];
          case 450:
            r10 = r11.some;
            r9 = make22832(r9);
            r9 = Reflect.apply(r10, r11, [r9]);
            if (r9) { block = 961; continue; }
            r9 = r6.tcpBaseUrl;
            if (!r9) { block = 563; continue; }
            r10 = r6.tcpBaseUrl;
            if (typeof r7 === "function") { block = 504; continue; }
            r16 = "Trying to call a non-function";
            r9 = H.invalid(r16);
          case 504:
            r9 = H.globalValue("String");
            if (!(r10 == r3)) { block = 517; continue; }
            r10 = r8;
          case 517:
            r10 = Reflect.apply(r9, r1, [r10]);
            r9 = r10.trim;
            r11 = Reflect.apply(r9, r10, []);
            r10 = r11.replace;
            r9 = new RegExp("\\/+$", "");
            r9 = Reflect.apply(r10, r11, [r9, r8]);
            if (r5 === r9) { block = 957; continue; }
          case 563:
            r9 = r6.tcpTarget;
            if (!r9) { block = 763; continue; }
            r10 = r6.tcpTarget;
            if (typeof r7 === "function") { block = 599; continue; }
            r16 = "Trying to call a non-function";
            r9 = H.invalid(r16);
          case 599:
            r9 = H.globalValue("String");
            if (!(r10 == r3)) { block = 612; continue; }
            r10 = r8;
          case 612:
            r10 = Reflect.apply(r9, r1, [r10]);
            r9 = r10.trim;
            r11 = Reflect.apply(r9, r10, []);
            r10 = r11.replace;
            r9 = new RegExp("\\/+$", "");
            r9 = Reflect.apply(r10, r11, [r9, r8]);
            if (r5 === r9) { block = 953; continue; }
            r10 = r6.tcpTarget;
            if (typeof r7 === "function") { block = 682; continue; }
            r16 = "Trying to call a non-function";
            r9 = H.invalid(r16);
          case 682:
            r9 = H.globalValue("String");
            if (!(r10 == r3)) { block = 695; continue; }
            r10 = r8;
          case 695:
            r10 = Reflect.apply(r9, r1, [r10]);
            r9 = r10.trim;
            r11 = Reflect.apply(r9, r10, []);
            r10 = r11.replace;
            r9 = new RegExp("\\/+$", "");
            r11 = Reflect.apply(r10, r11, [r9, r8]);
            r9 = H.globalValue("HermesInternal");
            r10 = r9.concat;
            r9 = "http://";
            r9 = Reflect.apply(r10, r9, [r11]);
            if (r5 === r9) { block = 953; continue; }
          case 763:
            r9 = r6.tunnelBaseUrl;
            if (!r9) { block = 852; continue; }
            r10 = r6.tunnelBaseUrl;
            if (typeof r7 === "function") { block = 796; continue; }
            r16 = "Trying to call a non-function";
            r9 = H.invalid(r16);
          case 796:
            r9 = H.globalValue("String");
            if (!(r10 == r3)) { block = 809; continue; }
            r10 = r8;
          case 809:
            r10 = Reflect.apply(r9, r1, [r10]);
            r9 = r10.trim;
            r11 = Reflect.apply(r9, r10, []);
            r10 = r11.replace;
            r9 = new RegExp("\\/+$", "");
            r9 = Reflect.apply(r10, r11, [r9, r8]);
            if (r5 === r9) { block = 949; continue; }
          case 852:
            r9 = r6.p2pBaseUrl;
            if (!r9) { block = 941; continue; }
            r6 = r6.p2pBaseUrl;
            if (typeof r7 === "function") { block = 885; continue; }
            r16 = "Trying to call a non-function";
            r7 = H.invalid(r16);
          case 885:
            r4 = H.globalValue("String");
            if (!(r6 == r3)) { block = 898; continue; }
            r6 = r8;
          case 898:
            r6 = Reflect.apply(r4, r1, [r6]);
            r4 = r6.trim;
            r7 = Reflect.apply(r4, r6, []);
            r6 = r7.replace;
            r4 = new RegExp("\\/+$", "");
            r4 = Reflect.apply(r6, r7, [r4, r8]);
            if (r5 === r4) { block = 945; continue; }
          case 941:
            r1 = true;
            return r1;
          case 945:
            r1 = false;
            return r1;
          case 949:
            r1 = false;
            return r1;
          case 953:
            r1 = false;
            return r1;
          case 957:
            r1 = false;
            return r1;
          case 961:
            r1 = false;
            return r1;
          case 965:
            r1 = false;
            return r1;
          case 969:
            r1 = false;
            return r1;
          case 973:
            r1 = false;
            return r1;
        }
      }
    }, env);
  }

  // F10891 · picker
  function make10891(env) {
    return H.capture(function picker(arg1) {
    }, env);
  }

  // F10892 · normSlot
  function make10892(env) {
    return H.capture(function normSlot(arg1) {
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

  // F22831 · clean
  function make22831(env) {
    return H.capture(function clean(arg1) {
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

  // F22832
  function make22832(env) {
    return H.capture(function fn22832(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env.p;
      r1 = r1[5];
      if (!(typeof r1 === "function")) {
        r7 = "Trying to call a non-function";
        r1 = H.invalid(r7);
      }
      r3 = arg1;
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

  return make1507(void 0);
};
