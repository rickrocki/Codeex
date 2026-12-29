// Metro 1447 · pairApi
module.exports = function(H) {
  // F1448
  function make1448(env) {
    return H.capture(function module1447(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_cancelPairing = make10061(scope);
      scope[12] = fn_cancelPairing;
      scope[13] = make10062(scope);
      scope[14] = make10063(scope);
      scope[16] = make10064(scope);
      scope[17] = make10065(scope);
      scope[18] = make10066(scope);
      scope[19] = make10067(scope);
      scope[20] = make10068(scope);
      scope[21] = make10069(scope);
      scope[22] = make10070(scope);
      scope[23] = make10071(scope);
      scope[25] = make10072(void 0);
      scope[26] = make10073(void 0);
      scope[27] = make10074(scope);
      const fn_probeLatency = make10075(scope);
      scope[28] = fn_probeLatency;
      scope[29] = make10076(scope);
      scope[31] = make10077(scope);
      scope[32] = make10078(scope);
      scope[33] = make10079(void 0);
      scope[34] = make10080(scope);
      scope[35] = make10081(scope);
      scope[36] = make10082(scope);
      const fn_acceptsIpv6Candidates = make10083(void 0);
      scope[37] = fn_acceptsIpv6Candidates;
      scope[38] = make10084(void 0);
      const fn_absorbIpv6Bookkeeping = make10085(scope);
      scope[39] = fn_absorbIpv6Bookkeeping;
      scope[40] = make10086(scope);
      scope[41] = make10087(scope);
      scope[42] = make10088(scope);
      const fn_fetchConnectionInfo = make10089(scope);
      scope[43] = fn_fetchConnectionInfo;
      scope[44] = make10090(scope);
      scope[45] = make10091(scope);
      scope[46] = make10092(scope);
      const fn_applyTcpTarget = make10093(void 0);
      scope[47] = fn_applyTcpTarget;
      const fn_applyCloudflareAddress = make10094(void 0);
      scope[48] = fn_applyCloudflareAddress;
      const fn_applyReportedDirectUrl = make10095(void 0);
      scope[49] = fn_applyReportedDirectUrl;
      scope[51] = make10096(scope);
      scope[52] = make10097(scope);
      scope[53] = make10098(scope);
      scope[54] = make10099(scope);
      scope[55] = make10100(scope);
      scope[56] = make10101(scope);
      scope[57] = make10102(scope);
      scope[58] = make10103(scope);
      scope[59] = make10105(scope);
      scope[61] = make10107(void 0);
      scope[62] = make10108(scope);
      scope[63] = make10109(scope);
      scope[64] = make10110(scope);
      scope[65] = make10111(scope);
      const fn_doPair = make10112(scope);
      scope[66] = fn_doPair;
      scope[67] = make10113(scope);
      scope[69] = make10115(scope);
      scope[70] = make10116(scope);
      scope[71] = make10118(scope);
      scope[72] = make10120(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.PAIR_TOTAL_BUDGET_MS = void 0;
      exports.PairCancelledError = void 0;
      exports.PairTimeoutError = void 0;
      exports.absorbIpv6Bookkeeping = fn_absorbIpv6Bookkeeping;
      exports.acceptsIpv6Candidates = fn_acceptsIpv6Candidates;
      exports.applyCloudflareAddress = fn_applyCloudflareAddress;
      exports.applyReportedDirectUrl = fn_applyReportedDirectUrl;
      exports.applyTcpTarget = fn_applyTcpTarget;
      exports.cancelPairing = fn_cancelPairing;
      exports.discoverLanFromRelay = make10104(scope);
      exports.doPair = fn_doPair;
      exports.fetchConnectionInfo = fn_fetchConnectionInfo;
      exports.pairRequestFromInvite = make10106(scope);
      exports.pairWithProbe = make10117(scope);
      exports.probeLatency = fn_probeLatency;
      exports.probePairedLan = (session, url) => {
        const id = metroRequire(dependencies[10]).sessionDeviceId(session);
        const generation = metroRequire(dependencies[11]).routeFactsGeneration(id);
        return scope[31](url, session, generation);
      };
      exports.verifyPairedSession = make10119(scope);
      exports.watchPairProbe = make10114(scope);
      exports.watchPairProgress = make10060(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      metroRequire(value5);
      scope[3] = make10121(scope);
      scope[4] = 15000;
      exports.PAIR_TOTAL_BUDGET_MS = 45000;
      scope[5] = 45000;
      scope[6] = 5000;
      scope[7] = 5000;
      const global_Error = H.globalValue("Error");
      const value6 = H.derived(make10122(scope), global_Error);
      scope[73] = value6;
      scope[8] = value6;
      exports.PairCancelledError = value6;
      scope[9] = null;
      scope[10] = false;
      const value7 = [];
      scope[11] = value7;
      const global_Error2 = H.globalValue("Error");
      const value8 = H.derived(make10123(scope), global_Error2);
      scope[74] = value8;
      scope[15] = value8;
      exports.PairTimeoutError = value8;
      scope[24] = 6000;
      const global_WeakMap = H.globalValue("WeakMap");
      const value9 = Reflect.construct(global_WeakMap, []);
      const value10 = H.isObject(value9) ? value9 : void 0;
      scope[30] = value10;
      scope[50] = 250;
      const global_Error3 = H.globalValue("Error");
      const value11 = H.derived(make10124(scope), global_Error3);
      scope[75] = value11;
      scope[60] = value11;
      scope[68] = null;
      return void 0;
    }, env);
  }

  // F10060 · watchPairProgress
  function make10060(env) {
    return H.capture(function watchPairProgress(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      env[9] = arg1;
      return make22493(scope);
    }, env);
  }

  // F10061 · cancelPairing
  function make10061(env) {
    return H.capture(function cancelPairing() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = env;
              r0 = true;
              r3[10] = r0;
              r0 = r3[11];
              r1 = [];
              r3[11] = r1;
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 29:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 71; continue; }
              handler = 64;
              r4 = r3[8];
              r6 = void 0;
              r8 = void 0;
              r4 = Reflect.construct(r4, []);
              r4 = Reflect.apply(r5, r0, [r4]);
              block = 29; continue;
            case 64:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 71:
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

  // F10062 · reportPairProgress
  function make10062(env) {
    return H.capture(function reportPairProgress(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = 25;
              r0 = env;
              r2 = r0[9];
              r0 = null;
              if (r2 == r0) { block = 23; continue; }
              r1 = arg1;
              r0 = void 0;
              r0 = Reflect.apply(r2, r0, [r1]);
            case 23:
              handler = 25;
              block = 27; continue;
            case 25:
              handler = -1;
              r0 = caught;
            case 27:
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

  // F10063 · armCancel
  function make10063(env) {
    return H.capture(function armCancel() {
      const scope = H.scope(env);
      scope[0] = make22494(void 0);
      const global_Promise = H.globalValue("Promise");
      const value = make22495(scope);
      const value2 = Reflect.construct(global_Promise, [value]);
      const value3 = env[11];
      const get_push = value3.push;
      const value4 = scope[0];
      Reflect.apply(get_push, value3, [value4]);
      const value5 = {promise: null, release: null};
      const value6 = H.isObject(value2) ? value2 : void 0;
      value5.promise = value6;
      value5.release = make22496(scope);
      return value5;
    }, env);
  }

  // F10064 · withPairBudget
  function make10064(env) {
    return H.capture(function withPairBudget(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[17];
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

  // F10065 · _withPairBudget
  function make10065(env) {
    return H.capture(function _withPairBudget() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22497(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[17] = r2;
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

  // F10066 · ensureLocalNetworkPermission
  function make10066(env) {
    return H.capture(function ensureLocalNetworkPermission() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[19];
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

  // F10067 · _ensureLocalNetworkPermission
  function make10067(env) {
    return H.capture(function _ensureLocalNetworkPermission() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22498(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[19] = r2;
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

  // F10068 · dialBaseForUrl
  function make10068(env) {
    return H.capture(function dialBaseForUrl(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[21];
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

  // F10069 · _dialBaseForUrl
  function make10069(env) {
    return H.capture(function _dialBaseForUrl() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22499(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[21] = r2;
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

  // F10070 · startTcpForward
  function make10070(env) {
    return H.capture(function startTcpForward(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[23];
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

  // F10071 · _startTcpForward
  function make10071(env) {
    return H.capture(function _startTcpForward() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22500(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[23] = r2;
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

  // F10072 · trimSlash
  function make10072(env) {
    return H.capture(function trimSlash(arg1) {
      const get_replace = arg1.replace;
      const value = new RegExp("\\/+$", "");
      return Reflect.apply(get_replace, arg1, [value, ""]);
    }, env);
  }

  // F10073 · dedupeKey
  function make10073(env) {
    return H.capture(function dedupeKey(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg1;
      r1 = r2.replace;
      r3 = "";
      r0 = new RegExp("^https?:\\/\\/", "i");
      r2 = Reflect.apply(r1, r2, [r0, r3]);
      r1 = r2.split;
      r0 = new RegExp("[/?#]", "");
      r0 = Reflect.apply(r1, r2, [r0]);
      r1 = r0[0];
      r2 = r1.includes;
      r0 = "[";
      r0 = Reflect.apply(r2, r1, [r0]);
      if (!(r0)) {
        r0 = r1.toLowerCase;
        r4 = Reflect.apply(r0, r1, []);
        r2 = r4.replace;
        r0 = new RegExp(":$", "");
        r0 = Reflect.apply(r2, r4, [r0, r3]);
        return r0;
      }
      r0 = r1.trim;
      r1 = Reflect.apply(r0, r1, []);
      r0 = r1.toLowerCase;
      r2 = Reflect.apply(r0, r1, []);
      r1 = r2.replace;
      r0 = new RegExp("^\\[", "");
      r2 = Reflect.apply(r1, r2, [r0, r3]);
      r1 = r2.replace;
      r0 = new RegExp("\\]$", "");
      r0 = Reflect.apply(r1, r2, [r0, r3]);
      return r0;
    }, env);
  }

  // F10074 · normalizeUrls
  function make10074(env) {
    return H.capture(function normalizeUrls(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r10 = env;
              r7 = void 0;
              r9 = void 0;
              r8 = void 0;
              r0 = [];
              r6 = globalThis;
              r1 = H.globalValue("Set");
              r2 = void 0;
              r15 = r2;
              r1 = Reflect.construct(r1, []);
              r5 = H.isObject(r1) ? r1 : r2;
              r4 = arg1;
              r2 = H.begin(r4);
              r3 = "";
              r1 = null;
            case 48:
              handler = -1;
              r11 = r4;
              step = H.next(r2); if (step) { r13 = step.value; } else { r2 = r13 = void 0; };
              r11 = r2;
              if (r11 === r7) { block = 204; continue; }
              handler = 197;
              r12 = r10[25];
              r11 = H.globalValue("String");
              if (!(r13 == r1)) { block = 82; continue; }
              r13 = r3;
            case 82:
              handler = 197;
              r13 = Reflect.apply(r11, r7, [r13]);
              r11 = r13.trim;
              r11 = Reflect.apply(r11, r13, []);
              r13 = Reflect.apply(r12, r7, [r11]);
              r9 = r13;
              r12 = new RegExp("^https?:\\/\\/", "i");
              r11 = r12.test;
              r11 = Reflect.apply(r11, r12, [r13]);
              if (r11) { block = 133; continue; }
              block = 48; continue;
            case 133:
              handler = 197;
              r12 = r10[26];
              r11 = r9;
              r12 = Reflect.apply(r12, r7, [r11]);
              r8 = r12;
              r11 = r5.has;
              r11 = Reflect.apply(r11, r5, [r12]);
              if (r11) { block = 192; continue; }
              r12 = r5.add;
              r11 = r8;
              r11 = Reflect.apply(r12, r5, [r11]);
              r12 = r0.push;
              r11 = r9;
              r11 = Reflect.apply(r12, r0, [r11]);
              block = 48; continue;
            case 192:
              handler = 197;
              block = 48; continue;
            case 197:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 204:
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

  // F10075 · probeLatency
  function make10075(env) {
    return H.capture(function probeLatency(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[29];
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

  // F10076 · _probeLatency
  function make10076(env) {
    return H.capture(function _probeLatency() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22501(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[29] = r2;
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

  // F10077 · probeLan
  function make10077(env) {
    return H.capture(function probeLan(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[32];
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

  // F10078 · _probeLan
  function make10078(env) {
    return H.capture(function _probeLan() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22502(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[32] = r2;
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

  // F10079 · candidateUrls
  function make10079(env) {
    return H.capture(function candidateUrls(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r1 = globalThis;
      r2 = H.globalValue("Array");
      r1 = r2.isArray;
      r1 = Reflect.apply(r1, r2, [r3]);
      if (!(r1)) {
        r1 = [];
        return r1;
      }
      r2 = r3.flatMap;
      r0 = void 0;
      r1 = make22503(r0);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F10080 · relaySaidHostOffline
  function make10080(env) {
    return H.capture(function relaySaidHostOffline(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[35];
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

  // F10081 · _relaySaidHostOffline
  function make10081(env) {
    return H.capture(function _relaySaidHostOffline() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22504(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[35] = r2;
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

  // F10082 · lanCandidateUrls
  function make10082(env) {
    return H.capture(function lanCandidateUrls(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r5 = arg1;
      r4 = r2[0];
      r3 = r2[1];
      r3 = r3[15];
      r1 = void 0;
      r3 = Reflect.apply(r4, r1, [r3]);
      r3 = r3.mergeAddressCandidates;
      r4 = r2[27];
      r6 = r5.lanManualBaseUrl;
      r2 = [];
      r2[0] = r6;
      r6 = r5.lanBaseUrl;
      r2[1] = r6;
      r5 = r5.lanCandidates;
      if (!(r5)) {
        r5 = [];
      }
      r7 = 2;
      r9 = r2;
      r8 = r5;
      r0 = H.append(r9, r8, r7);
      r2 = Reflect.apply(r4, r1, [r2]);
      r2 = Reflect.apply(r3, r1, [r2]);
      return r2;
    }, env);
  }

  // F10083 · acceptsIpv6Candidates
  function make10083(env) {
    return H.capture(function acceptsIpv6Candidates() {
      return true;
    }, env);
  }

  // F10084 · ipv6Prefix64
  function make10084(env) {
    return H.capture(function ipv6Prefix64(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      r8 = arg1;
      r7 = new RegExp("^https?:\\/\\/(\\[[^\\]]+\\]|[^/:]+)", "i");
      r6 = r7.exec;
      r9 = globalThis;
      r5 = H.globalValue("String");
      if (!(r8)) {
        r8 = "";
      }
      r3 = void 0;
      r8 = Reflect.apply(r5, r3, [r8]);
      r5 = r8.trim;
      r5 = Reflect.apply(r5, r8, []);
      r5 = Reflect.apply(r6, r7, [r5]);
      if (!(r5)) {
        r6 = "";
        return r6;
      }
      r7 = r5[1];
      r6 = r7.startsWith;
      r5 = "[";
      r5 = Reflect.apply(r6, r7, [r5]);
      r10 = r7;
      r6 = r10;
      if (r5) {
        r8 = r7.endsWith;
        r5 = "]";
        r5 = Reflect.apply(r8, r7, [r5]);
        r10 = r7;
        r6 = r10;
        if (r5) {
          r5 = r7.slice;
          r1 = -1;
          r0 = 1;
          r10 = Reflect.apply(r5, r7, [r0, r1]);
          r6 = r10;
        }
      }
      r5 = r6.includes;
      r7 = ":";
      r5 = Reflect.apply(r5, r6, [r7]);
      if (!(r5)) {
        r5 = "";
        return r5;
      }
      r5 = r10.includes;
      r8 = "::";
      r6 = Reflect.apply(r5, r10, [r8]);
      r5 = r10.split;
      if (!(r6)) {
        r11 = Reflect.apply(r5, r10, [r7]);
        r12 = r11.length;
        r0 = 8;
        r6 = null;
        if (!(!(r12 === r0))) {
          r6 = r11;
        }
      } else {
        r8 = Reflect.apply(r5, r10, [r8]);
        r10 = r8;
        r5 = H.begin(r10);
        r8 = r10;
        step = H.next(r5); if (step) { r11 = step.value; } else { r5 = r11 = void 0; };
        r8 = r5;
        r2 = r8 === r3;
        r8 = void 0;
        if (!(r2)) {
          r8 = r11;
        }
        r11 = void 0;
        if (!(r2)) {
          step = H.next(r5); if (step) { r10 = step.value; } else { r5 = r10 = void 0; };
          r12 = r5;
          r4 = r12 === r3;
          r11 = void 0;
          r2 = r4;
          if (!(r4)) {
            r11 = r10;
            r2 = r4;
          }
        }
        if (!(r2)) {
          H.close(r5, false);
        }
        if (!(r8)) {
          r10 = [];
        } else {
          r5 = r8.split;
          r10 = Reflect.apply(r5, r8, [r7]);
        }
        if (!(r11)) {
          r8 = [];
        } else {
          r5 = r11.split;
          r8 = Reflect.apply(r5, r11, [r7]);
        }
        r5 = r10.length;
        r0 = 8;
        r0 = r0 - r5;
        r5 = r8.length;
        r1 = r0 - r5;
        r0 = 0;
        r6 = null;
        if (!(r1 < r0)) {
          r5 = [];
          r15 = r5;
          r14 = r10;
          r13 = 0;
          r13 = H.append(r15, r14, r13);
          r9 = H.globalValue("Array");
          r11 = Reflect.apply(r9, r3, [r1]);
          r10 = r11.fill;
          r9 = "0";
          r14 = Reflect.apply(r10, r11, [r9]);
          r15 = r5;
          r13 = H.append(r15, r14, r13);
          r15 = r5;
          r14 = r8;
          r0 = H.append(r15, r14, r13);
          r6 = r5;
        }
      }
      if (!(r6)) {
        r5 = "";
        return r5;
      }
      r5 = r6.slice;
      r1 = 4;
      r0 = 0;
      r8 = Reflect.apply(r5, r6, [r0, r1]);
      r6 = r8.map;
      r5 = make22505(r3);
      r6 = Reflect.apply(r6, r8, [r5]);
      r5 = r6.join;
      r5 = Reflect.apply(r5, r6, [r7]);
      return r5;
    }, env);
  }

  // F10085 · absorbIpv6Bookkeeping
  function make10085(env) {
    return H.capture(function absorbIpv6Bookkeeping(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = H.scope(env);
            r4 = arg1;
            r5[0] = r4;
            r10 = arg2;
            r11 = globalThis;
            r6 = H.globalValue("Array");
            r3 = r6.isArray;
            r3 = Reflect.apply(r3, r6, [r10]);
            if (!r3) { block = 42; continue; }
            r3 = r10.length;
            if (r3) { block = 46; continue; }
          case 42:
            r2 = false;
            return r2;
          case 46:
            r7 = H.globalValue("Array");
            r6 = r7.isArray;
            r3 = r4.ipv6Candidates;
            r3 = Reflect.apply(r6, r7, [r3]);
            if (r3) { block = 77; continue; }
            r6 = [];
            block = 83; continue;
          case 77:
            r6 = r4.ipv6Candidates;
          case 83:
            r5[1] = r6;
            r8 = new RegExp("^https?:\\/\\/(?:127\\.|localhost|\\[::1\\])", "i");
            r7 = r8.test;
            r3 = r4.ipv6BaseUrl;
            r2 = null;
            if (!(r3 == r2)) { block = 122; continue; }
            r3 = "";
          case 122:
            r3 = Reflect.apply(r7, r8, [r3]);
            if (r3) { block = 146; continue; }
            r3 = r4.ipv6BaseUrl;
            r8 = [];
            r8[0] = r3;
            block = 177; continue;
          case 146:
            r7 = r6.filter;
            r3 = make22506(r5);
            r7 = Reflect.apply(r7, r6, [r3]);
            r3 = r7.slice;
            r0 = 1;
            r1 = 0;
            r8 = Reflect.apply(r3, r7, [r1, r0]);
          case 177:
            r7 = env;
            r13 = H.globalValue("Set");
            r3 = r7[27];
            r2 = void 0;
            r14 = Reflect.apply(r3, r2, [r10]);
            r12 = r14.map;
            r9 = r7[38];
            r14 = Reflect.apply(r12, r14, [r9]);
            r12 = r14.filter;
            r9 = H.globalValue("Boolean");
            r17 = Reflect.apply(r12, r14, [r9]);
            r12 = void 0;
            r18 = r12;
            r9 = Reflect.construct(r13, [r17]);
            r9 = H.isObject(r9) ? r9 : r12;
            r5[2] = r9;
            r11 = H.globalValue("Set");
            r12 = void 0;
            r18 = r12;
            r17 = r8;
            r11 = Reflect.construct(r11, [r17]);
            r11 = H.isObject(r11) ? r11 : r12;
            r5[3] = r11;
            r11 = r9.size;
            r9 = r8;
            r8 = r6;
            if (!r11) { block = 303; continue; }
            r12 = r6.filter;
            r11 = make22507(r5);
            r8 = Reflect.apply(r12, r6, [r11]);
          case 303:
            r11 = r7[0];
            r7 = r7[1];
            r7 = r7[15];
            r7 = Reflect.apply(r11, r2, [r7]);
            r7 = r7.mergeAddressCandidates;
            r3 = Reflect.apply(r3, r2, [r10]);
            r3 = Reflect.apply(r7, r2, [r3, r8, r9]);
            r7 = r3.length;
            r6 = r6.length;
            if (!(r7 === r6)) { block = 371; continue; }
            r6 = r3.every;
            r5 = make22508(r5);
            r5 = Reflect.apply(r6, r3, [r5]);
            if (r5) { block = 381; continue; }
          case 371:
            r4.ipv6Candidates = r3;
            r2 = true;
            return r2;
          case 381:
            r2 = false;
            return r2;
        }
      }
    }, env);
  }

  // F10086 · ipv6CandidateUrls
  function make10086(env) {
    return H.capture(function ipv6CandidateUrls(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = env;
      r5 = arg1;
      r4 = r2[0];
      r3 = r2[1];
      r6 = r3[16];
      r1 = void 0;
      r6 = Reflect.apply(r4, r1, [r6]);
      r7 = r6.ipv6ChannelAllowed;
      r6 = r5.channelMode;
      r6 = Reflect.apply(r7, r1, [r6]);
      if (!(r6)) {
        r6 = [];
        return r6;
      }
      r7 = r5.ipv6BaseUrl;
      r6 = [];
      r6[0] = r7;
      r3 = r3[15];
      r3 = Reflect.apply(r4, r1, [r3]);
      r3 = r3.mergeAddressCandidates;
      r4 = r2[27];
      r2 = [];
      r8 = 0;
      r10 = r2;
      r9 = r6;
      r0 = H.append(r10, r9, r8);
      r5 = r5.ipv6Candidates;
      if (!(r5)) {
        r5 = [];
      }
      r10 = r2;
      r9 = r5;
      r8 = r0;
      r0 = H.append(r10, r9, r8);
      r2 = Reflect.apply(r4, r1, [r2]);
      r2 = Reflect.apply(r3, r1, [r2]);
      return r2;
    }, env);
  }

  // F10087 · relayBaseFor
  function make10087(env) {
    return H.capture(function relayBaseFor(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r2 = arg1;
      r3 = r1[0];
      r1 = r1[1];
      r4 = r1[17];
      r0 = void 0;
      r4 = Reflect.apply(r3, r0, [r4]);
      r6 = r4.discoveryAllowed;
      r5 = r2.channelMode;
      r4 = "relay";
      r4 = Reflect.apply(r6, r0, [r5, r4]);
      if (!(r4)) {
        r4 = "";
        return r4;
      }
      r1 = r1[15];
      r1 = Reflect.apply(r3, r0, [r1]);
      r1 = r1.relayDiscoveryBase;
      r1 = Reflect.apply(r1, r0, [r2]);
      return r1;
    }, env);
  }

  // F10088 · relayUrlsOfInfo
  function make10088(env) {
    return H.capture(function relayUrlsOfInfo(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            r1 = env;
            r3 = r1[27];
            r1 = globalThis;
            r5 = H.globalValue("Array");
            r4 = r5.isArray;
            r1 = r2.relayUrls;
            r1 = Reflect.apply(r4, r5, [r1]);
            if (r1) { block = 43; continue; }
            r1 = [];
            block = 49; continue;
          case 43:
            r1 = r2.relayUrls;
          case 49:
            r0 = void 0;
            r1 = Reflect.apply(r3, r0, [r1]);
            r3 = r1.length;
            if (r3) { block = 174; continue; }
            r3 = r2.relayUrl;
            r6 = "";
            r4 = r6;
            if (!(typeof r3 === "string")) { block = 125; continue; }
            r3 = r2.relayUrl;
            r2 = r3.trim;
            r5 = Reflect.apply(r2, r3, []);
            r3 = r5.replace;
            r2 = new RegExp("\\/+$", "");
            r4 = Reflect.apply(r3, r5, [r2, r6]);
          case 125:
            if (!r4) { block = 155; continue; }
            r3 = new RegExp("^https?:\\/\\/", "i");
            r2 = r3.test;
            r2 = Reflect.apply(r2, r3, [r4]);
            if (r2) { block = 161; continue; }
          case 155:
            r2 = [];
            block = 172; continue;
          case 161:
            r3 = [];
            r3[0] = r4;
            r2 = r3;
          case 172:
            return r2;
          case 174:
            return r1;
        }
      }
    }, env);
  }

  // F10089 · fetchConnectionInfo
  function make10089(env) {
    return H.capture(function fetchConnectionInfo(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[44];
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

  // F10090 · _fetchConnectionInfo
  function make10090(env) {
    return H.capture(function _fetchConnectionInfo() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22509(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[44] = r2;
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

  // F10091 · fetchCandidatesFromRelay
  function make10091(env) {
    return H.capture(function fetchCandidatesFromRelay(arg1) {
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

  // F10092 · _fetchCandidatesFromRelay
  function make10092(env) {
    return H.capture(function _fetchCandidatesFromRelay() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22510(r4);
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

  // F10093 · applyTcpTarget
  function make10093(env) {
    return H.capture(function applyTcpTarget(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = arg2;
      if (r3) {
        r1 = r3.tcpDeclared;
        r0 = true;
        if (!(!(r1 === r0))) {
          r2 = arg1;
          r7 = r2.pendingHostAddressPatch;
          r0 = !r7;
          r1 = !r0;
          if (r1) {
            r4 = globalThis;
            r4 = H.globalValue("Object");
            r4 = r4.prototype;
            r6 = r4.hasOwnProperty;
            r5 = r6.call;
            if (!(r5 === Function.prototype.call)) {
              r4 = "manualTcpUrl";
              r4 = Reflect.apply(r5, r6, [r7, r4]);
            } else {
              r5 = "manualTcpUrl";
              r4 = Reflect.apply(r6, r7, [r5]);
            }
            r1 = r4;
          }
          if (!(r1)) {
            r5 = r3.tcpUrl;
            r4 = "";
            r1 = r4;
            if (!(!(typeof r5 === "string"))) {
              r5 = r3.tcpUrl;
              r3 = r5.trim;
              r1 = Reflect.apply(r3, r5, []);
            }
            r3 = r2.tcpTarget;
            if (!(r3)) {
              r3 = r4;
            }
            if (!(r1 === r3)) {
              if (!(r1)) {
                r3 = "tcpTarget";
                r0 = delete r2[r3];
              } else {
                r2.tcpTarget = r1;
              }
              r1 = "tcpBaseUrl";
              r0 = delete r2[r1];
              r0 = void 0;
              return r0;
            }
            r0 = void 0;
            return r0;
          }
          r0 = void 0;
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F10094 · applyCloudflareAddress
  function make10094(env) {
    return H.capture(function applyCloudflareAddress(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = arg2;
      if (r2) {
        r3 = r2.cloudflareDeclared;
        r1 = true;
        if (!(!(r3 === r1))) {
          r4 = r2.cloudflareUrl;
          r6 = "";
          r3 = r6;
          if (!(!(typeof r4 === "string"))) {
            r4 = r2.cloudflareUrl;
            r2 = r4.trim;
            r5 = Reflect.apply(r2, r4, []);
            r4 = r5.replace;
            r2 = new RegExp("\\/+$", "");
            r3 = Reflect.apply(r4, r5, [r2, r6]);
          }
          r2 = arg1;
          if (!(r3)) {
            r4 = r2.cloudflareBaseUrl;
            if (!(r4)) {
              r0 = false;
              return r0;
            }
            r4 = "cloudflareBaseUrl";
            r0 = delete r2[r4];
            return r1;
          }
          r5 = new RegExp("^https?:\\/\\/", "i");
          r4 = r5.test;
          r4 = Reflect.apply(r4, r5, [r3]);
          if (!(r4)) {
            r0 = false;
            return r0;
          }
          r4 = r2.cloudflareBaseUrl;
          if (!(r3 === r4)) {
            r2.cloudflareBaseUrl = r3;
            return r1;
          }
          r1 = false;
          return r1;
        }
      }
      r1 = false;
      return r1;
    }, env);
  }

  // F10095 · applyReportedDirectUrl
  function make10095(env) {
    return H.capture(function applyReportedDirectUrl(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = arg2;
      if (r3) {
        r1 = r3.directDeclared;
        r0 = true;
        if (!(!(r1 === r0))) {
          r1 = arg1;
          r7 = r1.pendingHostAddressPatch;
          r0 = !r7;
          r2 = !r0;
          if (r2) {
            r4 = globalThis;
            r4 = H.globalValue("Object");
            r4 = r4.prototype;
            r6 = r4.hasOwnProperty;
            r5 = r6.call;
            if (!(r5 === Function.prototype.call)) {
              r4 = "manualLanUrl";
              r4 = Reflect.apply(r5, r6, [r7, r4]);
            } else {
              r5 = "manualLanUrl";
              r4 = Reflect.apply(r6, r7, [r5]);
            }
            r2 = r4;
          }
          if (!(r2)) {
            r4 = r3.directUrl;
            r8 = "";
            r2 = r8;
            if (!(!(typeof r4 === "string"))) {
              r4 = r3.directUrl;
              r3 = r4.trim;
              r5 = Reflect.apply(r3, r4, []);
              r4 = r5.replace;
              r3 = new RegExp("\\/+$", "");
              r2 = Reflect.apply(r4, r5, [r3, r8]);
            }
            r4 = new RegExp("^https?:\\/\\/", "i");
            r3 = r4.test;
            r4 = Reflect.apply(r3, r4, [r2]);
            r3 = r8;
            if (r4) {
              r3 = r2;
            }
            r2 = globalThis;
            r5 = H.globalValue("Array");
            r4 = r5.isArray;
            r2 = r1.lanCandidates;
            r2 = Reflect.apply(r4, r5, [r2]);
            if (r2) {
              r2 = r8;
              if (r3) {
                r5 = r3.replace;
                r4 = new RegExp("^https?:\\/\\/", "i");
                r6 = Reflect.apply(r5, r3, [r4, r8]);
                r5 = r6.split;
                r4 = new RegExp("[/?#]", "");
                r4 = Reflect.apply(r5, r6, [r4]);
                r6 = r4[0];
                r5 = r6.includes;
                r4 = "[";
                r4 = Reflect.apply(r5, r6, [r4]);
                if (!(r4)) {
                  r4 = r6.toLowerCase;
                  r7 = Reflect.apply(r4, r6, []);
                  r5 = r7.replace;
                  r4 = new RegExp(":$", "");
                  r4 = Reflect.apply(r5, r7, [r4, r8]);
                } else {
                  r5 = r6.trim;
                  r6 = Reflect.apply(r5, r6, []);
                  r5 = r6.toLowerCase;
                  r7 = Reflect.apply(r5, r6, []);
                  r6 = r7.replace;
                  r5 = new RegExp("^\\[", "");
                  r7 = Reflect.apply(r6, r7, [r5, r8]);
                  r6 = r7.replace;
                  r5 = new RegExp("\\]$", "");
                  r4 = Reflect.apply(r6, r7, [r5, r8]);
                }
                r2 = r4;
              }
              r4 = H.scope(env);
              r4[0] = r2;
              r6 = r1.lanCandidates;
              if (!(r2)) {
                r2 = r6;
              } else {
                r5 = r6.filter;
                r4 = make22511(r4);
                r2 = Reflect.apply(r5, r6, [r4]);
              }
              r5 = r2.length;
              r4 = r1.lanCandidates;
              r4 = r4.length;
              if (!(r5 === r4)) {
                r1.lanCandidates = r2;
              }
            }
            r2 = r1.lanManualBaseUrl;
            if (!(r3)) {
              r4 = "lanManualBaseUrl";
              r0 = delete r1[r4];
            } else {
              r1.lanManualBaseUrl = r3;
            }
            r1 = r1.lanManualBaseUrl;
            r0 = r2 !== r1;
            return r0;
          }
          r0 = false;
          return r0;
        }
      }
      r0 = false;
      return r0;
    }, env);
  }

  // F10096 · firstReachablePreferringLeader
  function make10096(env) {
    return H.capture(function firstReachablePreferringLeader(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[52];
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

  // F10097 · _firstReachablePreferringLeader
  function make10097(env) {
    return H.capture(function _firstReachablePreferringLeader() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22512(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[52] = r2;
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

  // F10098 · firstReachableKeepingLeader
  function make10098(env) {
    return H.capture(function firstReachableKeepingLeader(arg1, arg2, arg3) {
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

  // F10099 · _firstReachableKeepingLeader
  function make10099(env) {
    return H.capture(function _firstReachableKeepingLeader() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22513(r4);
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

  // F10100 · firstReachable
  function make10100(env) {
    return H.capture(function firstReachable(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[56];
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

  // F10101 · _firstReachable
  function make10101(env) {
    return H.capture(function _firstReachable() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22514(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[56] = r2;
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

  // F10102 · probeDirectGroups
  function make10102(env) {
    return H.capture(function probeDirectGroups(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[58];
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

  // F10103 · _probeDirectGroups
  function make10103(env) {
    return H.capture(function _probeDirectGroups() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22515(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[58] = r2;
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

  // F10104 · discoverLanFromRelay
  function make10104(env) {
    return H.capture(function discoverLanFromRelay(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[59];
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

  // F10105 · _discoverLanFromRelay
  function make10105(env) {
    return H.capture(function _discoverLanFromRelay() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22516(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[59] = r2;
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

  // F10106 · pairRequestFromInvite
  function make10106(env) {
    return H.capture(function pairRequestFromInvite(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      r14 = env;
      r11 = arguments[1];
      r1 = void 0;
      if (!(!(r11 === r1))) {
        r11 = r14[3];
      }
      r3 = arg1;
      r5 = r14[27];
      r4 = r3.lanUrls;
      r7 = Reflect.apply(r5, r1, [r4]);
      r4 = r3.ipv6Candidates;
      r6 = Reflect.apply(r5, r1, [r4]);
      r4 = r3.relayUrls;
      r2 = null;
      if (!(!(r4 == r2))) {
        r4 = [];
      }
      r12 = Reflect.apply(r5, r1, [r4]);
      r4 = r12[0];
      if (!(!(r4 == r2))) {
        r4 = r3.relayUrl;
      }
      r10 = globalThis;
      r9 = H.globalValue("Array");
      r8 = r9.isArray;
      r5 = r3.customRoutes;
      r5 = Reflect.apply(r8, r9, [r5]);
      if (!(r5)) {
        r9 = [];
      } else {
        r9 = r3.customRoutes;
      }
      r8 = r9.filter;
      r5 = make22517(r1);
      r9 = Reflect.apply(r8, r9, [r5]);
      r8 = r9.map;
      r5 = make22518(r1);
      r13 = Reflect.apply(r8, r9, [r5]);
      r5 = {lanUrls: null, ipv6Candidates: null};
      r5.lanUrls = r7;
      r5.ipv6Candidates = r6;
      r8 = r3.tcpUrl;
      if (!(r8)) {
        r8 = {};
      } else {
        r9 = {tcpTarget: null};
        r15 = r3.tcpUrl;
        r9.tcpTarget = r15;
        r8 = r9;
      }
      r18 = r5;
      r17 = r8;
      r8 = H.spread(r18, r17);
      r8 = r3.directUrl;
      if (!(r8)) {
        r8 = {};
      } else {
        r9 = {directUrl: null};
        r15 = r3.directUrl;
        r9.directUrl = r15;
        r8 = r9;
      }
      r18 = r5;
      r17 = r8;
      r8 = H.spread(r18, r17);
      r8 = r13.length;
      if (!(r8)) {
        r8 = {};
      } else {
        r9 = {customRoutes: null};
        r9.customRoutes = r13;
        r8 = r9;
      }
      r18 = r5;
      r17 = r8;
      r8 = H.spread(r18, r17);
      r8 = r12.length;
      r0 = 1;
      if (!(r8 > r0)) {
        r8 = {};
      } else {
        r9 = {relayUrls: null};
        r9.relayUrls = r12;
        r8 = r9;
      }
      r18 = r5;
      r17 = r8;
      r8 = H.spread(r18, r17);
      r8 = r3.instanceId;
      H.own(r5, "instanceId", r8);
      r8 = r3.code;
      H.own(r5, "code", r8);
      r8 = r3.proto;
      H.own(r5, "proto", r8);
      r8 = r3.ticket;
      if (!(r8)) {
        r8 = {};
      } else {
        r9 = {ticket: null};
        r12 = r3.ticket;
        r9.ticket = r12;
        r8 = r9;
      }
      r18 = r5;
      r17 = r8;
      r8 = H.spread(r18, r17);
      r8 = r3.tailcat;
      if (!(r8)) {
        r8 = {};
      } else {
        r9 = {tailcat: null};
        r12 = r3.tailcat;
        r9.tailcat = r12;
        r8 = r9;
      }
      r18 = r5;
      r17 = r8;
      r8 = H.spread(r18, r17);
      r8 = r3.p2p;
      if (!(r8)) {
        r8 = {};
      } else {
        r9 = {p2p: null};
        r12 = r3.p2p;
        r9.p2p = r12;
        r8 = r9;
      }
      r18 = r5;
      r17 = r8;
      r8 = H.spread(r18, r17);
      if (!(r4)) {
        r7 = r7[0];
        r8 = r3.tcpUrl;
        r12 = "";
        r9 = r12;
        if (r8) {
          r16 = r3.tcpUrl;
          r8 = H.globalValue("HermesInternal");
          r15 = r8.concat;
          r8 = "http://";
          r9 = Reflect.apply(r15, r8, [r16]);
        }
        r15 = r3.directUrl;
        r8 = r12;
        if (!(!(typeof r15 === "string"))) {
          r15 = r3.directUrl;
          r3 = r15.trim;
          r16 = Reflect.apply(r3, r15, []);
          r15 = r16.replace;
          r3 = new RegExp("\\/+$", "");
          r8 = Reflect.apply(r15, r16, [r3, r12]);
        }
        r15 = r13.length;
        r3 = r12;
        if (r15) {
          r15 = r14[0];
          r14 = r14[1];
          r14 = r14[23];
          r14 = Reflect.apply(r15, r1, [r14]);
          r14 = r14.pairRouteDialBase;
          r13 = r13[0];
          r3 = Reflect.apply(r14, r1, [r13]);
        }
        r6 = r6[0];
        if (!(!(r6 == r2))) {
          r6 = r12;
        }
        if (!(r7)) {
          if (!(r9)) {
            if (!(r8)) {
              if (!(r3)) {
                if (!(r6)) {
                  r12 = H.globalValue("Error");
                  r10 = "svc.pair.noAddress";
                  r18 = Reflect.apply(r11, r1, [r10]);
                  r11 = void 0;
                  r19 = r11;
                  r10 = Reflect.construct(r12, [r18]);
                  r10 = H.isObject(r10) ? r10 : r11;
                  throw r10;
                }
              }
            }
          }
        }
        if (!(r7)) {
          r7 = r9;
        }
        if (!(r7)) {
          r7 = r8;
        }
        if (!(r7)) {
          r7 = r3;
        }
        if (!(r7)) {
          r7 = r6;
        }
        r3 = {};
        r18 = r3;
        r17 = r5;
        r8 = H.spread(r18, r17);
        r8 = "lan";
        H.own(r3, "mode", r8);
        H.own(r3, "baseUrl", r7);
        if (!(r7 === r6)) {
          r6 = {lanBaseUrl: null};
          r6.lanBaseUrl = r7;
        } else {
          r6 = {};
        }
        r18 = r3;
        r17 = r6;
        r6 = H.spread(r18, r17);
        return r3;
      }
      r3 = {};
      r18 = r3;
      r17 = r5;
      r5 = H.spread(r18, r17);
      r5 = "relay";
      H.own(r3, "mode", r5);
      H.own(r3, "baseUrl", r4);
      H.own(r3, "relayBaseUrl", r4);
      return r3;
    }, env);
  }

  // F10107 · pairUnreachableKey
  function make10107(env) {
    return H.capture(function pairUnreachableKey(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            r7 = arg2;
            r6 = arg3;
            if (!r5) { block = 22; continue; }
            if (!r7) { block = 22; continue; }
            r0 = "svc.pair.unreachableAll";
            if (r6) { block = 95; continue; }
          case 22:
            if (!r5) { block = 32; continue; }
            r1 = "svc.pair.unreachableRelayProvider";
            if (r6) { block = 92; continue; }
          case 32:
            if (!r7) { block = 42; continue; }
            r2 = "svc.pair.unreachableLanProvider";
            if (r6) { block = 89; continue; }
          case 42:
            if (!r5) { block = 52; continue; }
            r3 = "svc.pair.unreachableBoth";
            if (r7) { block = 86; continue; }
          case 52:
            r4 = "svc.pair.unreachableRelay";
            if (r5) { block = 83; continue; }
            r5 = "svc.pair.unreachableProvider";
            if (r6) { block = 80; continue; }
            r6 = "svc.net.tunnelUnreachable";
            if (!r7) { block = 77; continue; }
            r6 = "svc.pair.unreachableLan";
          case 77:
            r5 = r6;
          case 80:
            r4 = r5;
          case 83:
            r3 = r4;
          case 86:
            r2 = r3;
          case 89:
            r1 = r2;
          case 92:
            r0 = r1;
          case 95:
            return r0;
        }
      }
    }, env);
  }

  // F10108 · pairProviderBases
  function make10108(env) {
    return H.capture(function pairProviderBases(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = arg1;
      r2 = globalThis;
      r4 = H.globalValue("Set");
      r6 = r3.customRoutes;
      r0 = null;
      if (!(!(r6 == r0))) {
        r6 = [];
      }
      r1 = env;
      r5 = r6.map;
      r1 = make22519(r1);
      r6 = Reflect.apply(r5, r6, [r1]);
      r5 = r6.filter;
      r1 = H.globalValue("Boolean");
      r9 = Reflect.apply(r5, r6, [r1]);
      r6 = void 0;
      r10 = r6;
      r1 = Reflect.construct(r4, [r9]);
      r5 = H.globalValue("String");
      r4 = r3.directUrl;
      if (!(r4)) {
        r4 = "";
      }
      r1 = H.isObject(r1) ? r1 : r6;
      r0 = void 0;
      r5 = Reflect.apply(r5, r0, [r4]);
      r4 = r5.trim;
      r7 = Reflect.apply(r4, r5, []);
      r6 = r7.replace;
      r5 = "";
      r4 = new RegExp("\\/+$", "");
      r6 = Reflect.apply(r6, r7, [r4, r5]);
      if (r6) {
        r4 = r1.add;
        r4 = Reflect.apply(r4, r1, [r6]);
      }
      r4 = H.globalValue("String");
      r3 = r3.tcpTarget;
      if (!(r3)) {
        r3 = r5;
      }
      r4 = Reflect.apply(r4, r0, [r3]);
      r3 = r4.trim;
      r5 = Reflect.apply(r3, r4, []);
      if (r5) {
        r3 = r1.add;
        r2 = H.globalValue("HermesInternal");
        r4 = r2.concat;
        r2 = "http://";
        r2 = Reflect.apply(r4, r2, [r5]);
        r2 = Reflect.apply(r3, r1, [r2]);
      }
      return r1;
    }, env);
  }

  // F10109 · pairOnce
  function make10109(env) {
    return H.capture(function pairOnce(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[64];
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

  // F10110 · _pairOnce
  function make10110(env) {
    return H.capture(function _pairOnce() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22520(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[64] = r2;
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

  // F10111 · settlePairP2P
  function make10111(env) {
    return H.capture(function settlePairP2P(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = H.scope(null);
            r8 = arg1;
            r2[0] = r8;
            r3 = arg2;
            r6 = r3.p2p;
            if (!r6) { block = 60; continue; }
            r3 = env;
            r5 = r3[0];
            r4 = r3[1];
            r3 = r4[30];
            r0 = void 0;
            r3 = Reflect.apply(r5, r0, [r3]);
            r3 = r3.canUseP2P;
            r3 = Reflect.apply(r3, r0, []);
            if (r3) { block = 64; continue; }
          case 60:
            r1 = void 0;
            return r1;
          case 64:
            r3 = r4[30];
            r3 = Reflect.apply(r5, r0, [r3]);
            r3 = r3.newP2PKeyPair;
            r3 = Reflect.apply(r3, r0, []);
            if (r3) { block = 88; continue; }
            return r0;
          case 88:
            r7 = {privateKey: null, publicKey: null, peerKey: null, port: null, candidates: null, localCandidates: null};
            r9 = r3.privateKey;
            r7.privateKey = r9;
            r9 = r3.publicKey;
            r7.publicKey = r9;
            r9 = r6.peerKey;
            r7.peerKey = r9;
            r9 = r6.port;
            r7.port = r9;
            r9 = r6.candidates;
            r7.candidates = r9;
            r9 = r6.localCandidates;
            r7.localCandidates = r9;
            r8.p2p = r7;
            r4 = r4[30];
            r4 = Reflect.apply(r5, r0, [r4]);
            r5 = r4.startP2PTunnel;
            r4 = {peerKey: null, port: null, candidates: null, localCandidates: null};
            r7 = r6.peerKey;
            r4.peerKey = r7;
            r7 = r6.port;
            r4.port = r7;
            r7 = r6.candidates;
            r4.candidates = r7;
            r6 = r6.localCandidates;
            r4.localCandidates = r6;
            r3 = r3.privateKey;
            r4 = Reflect.apply(r5, r0, [r4, r3]);
            r3 = r4.then;
            r2 = make22521(r2);
            r2 = Reflect.apply(r3, r4, [r2]);
            return r0;
        }
      }
    }, env);
  }

  // F10112 · doPair
  function make10112(env) {
    return H.capture(function doPair(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[67];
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

  // F10113 · _doPair
  function make10113(env) {
    return H.capture(function _doPair() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22522(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[67] = r2;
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

  // F10114 · watchPairProbe
  function make10114(env) {
    return H.capture(function watchPairProbe(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      env[68] = arg1;
      return make22523(scope);
    }, env);
  }

  // F10115 · reportPairProbe
  function make10115(env) {
    return H.capture(function reportPairProbe(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = 25;
              r0 = env;
              r2 = r0[68];
              r0 = null;
              if (r2 == r0) { block = 23; continue; }
              r1 = arg1;
              r0 = void 0;
              r0 = Reflect.apply(r2, r0, [r1]);
            case 23:
              handler = 25;
              block = 27; continue;
            case 25:
              handler = -1;
              r0 = caught;
            case 27:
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

  // F10116 · narrowPairRequest
  function make10116(env) {
    return H.capture(function narrowPairRequest(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r5 = arg1;
      r7 = arg2;
      r2 = r5.tcpTarget;
      r0 = void 0;
      r3 = void 0;
      if (r2) {
        r4 = r7.base;
        r8 = r5.tcpTarget;
        r2 = globalThis;
        r2 = H.globalValue("HermesInternal");
        r6 = r2.concat;
        r2 = "http://";
        r2 = Reflect.apply(r6, r2, [r8]);
        r3 = void 0;
        if (!(!(r4 === r2))) {
          r3 = r5.tcpTarget;
        }
      }
      r2 = globalThis;
      r6 = H.globalValue("Set");
      r9 = r5.customRoutes;
      r1 = null;
      if (!(!(r9 == r1))) {
        r9 = [];
      }
      r4 = env;
      r8 = r9.map;
      r4 = make22519(r4);
      r9 = Reflect.apply(r8, r9, [r4]);
      r8 = r9.filter;
      r4 = H.globalValue("Boolean");
      r12 = Reflect.apply(r8, r9, [r4]);
      r9 = void 0;
      r13 = r9;
      r8 = Reflect.construct(r6, [r12]);
      r6 = H.globalValue("String");
      r4 = r5.directUrl;
      if (!(r4)) {
        r4 = "";
      }
      r9 = H.isObject(r8) ? r8 : r9;
      r6 = Reflect.apply(r6, r0, [r4]);
      r4 = r6.trim;
      r10 = Reflect.apply(r4, r6, []);
      r6 = r10.replace;
      r8 = "";
      r4 = new RegExp("\\/+$", "");
      r6 = Reflect.apply(r6, r10, [r4, r8]);
      if (r6) {
        r4 = r9.add;
        r4 = Reflect.apply(r4, r9, [r6]);
      }
      r6 = H.globalValue("String");
      r4 = r5.tcpTarget;
      if (!(r4)) {
        r4 = r8;
      }
      r6 = Reflect.apply(r6, r0, [r4]);
      r4 = r6.trim;
      r8 = Reflect.apply(r4, r6, []);
      if (r8) {
        r4 = r9.add;
        r2 = H.globalValue("HermesInternal");
        r6 = r2.concat;
        r2 = "http://";
        r2 = Reflect.apply(r6, r2, [r8]);
        r2 = Reflect.apply(r4, r9, [r2]);
      }
      r2 = r7.mode;
      r6 = "relay";
      r4 = r6;
      if (!(r2 === r4)) {
        r8 = r9.has;
        r2 = r7.base;
        r8 = Reflect.apply(r8, r9, [r2]);
        r2 = "lan";
        if (r8) {
          r2 = "provider";
        }
        r4 = r2;
      }
      r2 = {};
      r12 = r2;
      r11 = r5;
      r5 = H.spread(r12, r11);
      r5 = r7.mode;
      H.own(r2, "mode", r5);
      r5 = r7.base;
      H.own(r2, "baseUrl", r5);
      r5 = r7.mode;
      if (!(r5 === r6)) {
        r5 = {lanBaseUrl: null, relayBaseUrl: void 0, relayUrls: void 0};
        r6 = r7.base;
        r5.lanBaseUrl = r6;
      } else {
        r6 = {relayBaseUrl: null, relayUrls: null, lanBaseUrl: void 0};
        r8 = r7.base;
        r6.relayBaseUrl = r8;
        r8 = r7.base;
        r7 = [];
        r7[0] = r8;
        r6.relayUrls = r7;
        r5 = r6;
      }
      r12 = r2;
      r11 = r5;
      r5 = H.spread(r12, r11);
      r5 = [];
      H.own(r2, "lanUrls", r5);
      H.own(r2, "directUrl", r0);
      r0 = true;
      H.own(r2, "pairSingle", r0);
      H.own(r2, "pairTargetKind", r4);
      H.own(r2, "tcpTarget", r3);
      return r2;
    }, env);
  }

  // F10117 · pairWithProbe
  function make10117(env) {
    return H.capture(function pairWithProbe(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[71];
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

  // F10118 · _pairWithProbe
  function make10118(env) {
    return H.capture(function _pairWithProbe() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22524(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[71] = r2;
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

  // F10119 · verifyPairedSession
  function make10119(env) {
    return H.capture(function verifyPairedSession(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[72];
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

  // F10120 · _verifyPairedSession
  function make10120(env) {
    return H.capture(function _verifyPairedSession() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22525(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[72] = r2;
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

  // F10121 · sourcePairApiText
  function make10121(env) {
    return H.capture(function sourcePairApiText(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_translate = value4.translate;
      const value5 = value2[4];
      const value6 = value(value5);
      const get_MESSAGES = value6.MESSAGES;
      const value7 = value2[5];
      const value8 = value(value7);
      const get_SOURCE_LANGUAGE = value8.SOURCE_LANGUAGE;
      return get_translate(get_MESSAGES, get_SOURCE_LANGUAGE, arg1, arg2);
    }, env);
  }

  // F10122 · PairCancelledError
  function make10122(env) {
    return H.capture(function PairCancelledError() {
      "use strict";
      const get_target = new.target;
      const value = env[73];
      const value2 = H.proto(value);
      const value3 = Reflect.construct(value2, ["pair-cancelled"], get_target);
      const value4 = H.isObject(value3) ? value3 : void 0;
      const get_EMPTY = H.EMPTY;
      if (get_EMPTY !== H.EMPTY) H.invalid('Repeated super call');
      value4.name = "PairCancelledError";
      return value4;
    }, env);
  }

  // F10123 · PairTimeoutError
  function make10123(env) {
    return H.capture(function PairTimeoutError(arg1) {
      "use strict";
      const get_target = new.target;
      const value = env[74];
      const value2 = H.proto(value);
      const value3 = Reflect.construct(value2, [arg1], get_target);
      const value4 = H.isObject(value3) ? value3 : void 0;
      const get_EMPTY = H.EMPTY;
      if (get_EMPTY !== H.EMPTY) H.invalid('Repeated super call');
      value4.name = "PairTimeoutError";
      return value4;
    }, env);
  }

  // F10124 · PairUnreachableError
  function make10124(env) {
    return H.capture(function PairUnreachableError() {
      "use strict";
      const value = env[75];
      const value2 = H.proto(value);
      const get_target = new.target;
      return Reflect.construct(value2, arguments, get_target);
    }, env);
  }

  // F22493
  function make22493(env) {
    return H.capture(function fn22493() {
      var r0, r1, r2, r3;
      r1 = env.p;
      r3 = r1[9];
      r2 = env;
      r2 = r2[0];
      if (!(!(r3 === r2))) {
        r0 = null;
        r1[9] = r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F22494 · rejectFn
  function make22494(env) {
    return H.capture(function rejectFn() {
      return void 0;
    }, env);
  }

  // F22495
  function make22495(env) {
    return H.capture(function fn22495(arg1, arg2) {
      env[0] = arg2;
      return void 0;
    }, env);
  }

  // F22496 · release
  function make22496(env) {
    return H.capture(function release() {
      const get_p = env.p;
      const value = get_p[11];
      const get_filter = value.filter;
      const value2 = make31648(env);
      const value3 = Reflect.apply(get_filter, value, [value2]);
      get_p[11] = value3;
      return void 0;
    }, env);
  }

  // F22497
  function make22497(env) {
    return H.capture(function fn22497(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[3] = 0;
      scope[6] = 0;
      scope[5] = 0;
      return H.generator(make31649(scope));
    }, env);
  }

  // F22498
  function make22498(env) {
    return H.capture(function fn22498() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[4] = 0;
      scope[3] = 0;
      return H.generator(make31650(scope));
    }, env);
  }

  // F22499
  function make22499(env) {
    return H.capture(function fn22499(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[5] = 0;
      scope[4] = 0;
      return H.generator(make31651(scope));
    }, env);
  }

  // F22500
  function make22500(env) {
    return H.capture(function fn22500(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[3] = 0;
      scope[6] = 0;
      scope[5] = 0;
      return H.generator(make31652(scope));
    }, env);
  }

  // F22501
  function make22501(env) {
    return H.capture(function fn22501(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = arguments[1];
      scope[1] = value;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      const value2 = H.generator(make31653(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F22502
  function make22502(env) {
    return H.capture(function fn22502(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[5] = 0;
      scope[6] = 0;
      return H.generator(make31654(scope));
    }, env);
  }

  // F22503
  function make22503(env) {
    return H.capture(function fn22503(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg1;
      if (!(typeof r2 === "string")) {
        if (r2) {
          if (!(!(typeof r2 === "object"))) {
            r1 = r2.url;
            r4 = [];
            r4[0] = r1;
            r1 = r2.baseUrl;
            r4[1] = r1;
            r1 = r2.lanUrl;
            r4[2] = r1;
            r3 = r4.filter;
            r0 = void 0;
            r1 = make31655(r0);
            r1 = Reflect.apply(r3, r4, [r1]);
            return r1;
          }
        }
        r1 = [];
        return r1;
      }
      r1 = [];
      r1[0] = r2;
      return r1;
    }, env);
  }

  // F22504
  function make22504(env) {
    return H.capture(function fn22504(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make31656(scope));
    }, env);
  }

  // F22505
  function make22505(env) {
    return H.capture(function fn22505(arg1) {
      const get_toLowerCase = arg1.toLowerCase;
      const value = Reflect.apply(get_toLowerCase, arg1, []);
      const get_replace = value.replace;
      const value2 = new RegExp("^0+(?=.)", "");
      return Reflect.apply(get_replace, value, [value2, ""]);
    }, env);
  }

  // F22506
  function make22506(env) {
    return H.capture(function fn22506(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[7];
      const value4 = value(value3);
      const get_urlDialBase = value4.urlDialBase;
      const value5 = get_urlDialBase(arg1);
      const value6 = env[0];
      const get_ipv6BaseUrl = value6.ipv6BaseUrl;
      return value5 === get_ipv6BaseUrl;
    }, env);
  }

  // F22507
  function make22507(env) {
    return H.capture(function fn22507(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r5 = arg1;
      r3 = r2[3];
      r1 = r3.has;
      r1 = Reflect.apply(r1, r3, [r5]);
      if (!(r1)) {
        r3 = env.p;
        r3 = r3[38];
        r0 = void 0;
        r3 = Reflect.apply(r3, r0, [r5]);
        r1 = !r3;
      }
      if (!(r1)) {
        r4 = r2[2];
        r3 = r4.has;
        r2 = env.p;
        r2 = r2[38];
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, [r5]);
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F22508
  function make22508(env) {
    return H.capture(function fn22508(arg1, arg2) {
      const value = env[1];
      const value2 = value[arg2];
      return arg1 === value2;
    }, env);
  }

  // F22509
  function make22509(env) {
    return H.capture(function fn22509(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      return H.generator(make31657(scope));
    }, env);
  }

  // F22510
  function make22510(env) {
    return H.capture(function fn22510(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make31658(scope));
    }, env);
  }

  // F22511
  function make22511(env) {
    return H.capture(function fn22511(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = arg1;
      r2 = r3.replace;
      r5 = "";
      r1 = new RegExp("^https?:\\/\\/", "i");
      r3 = Reflect.apply(r2, r3, [r1, r5]);
      r2 = r3.split;
      r1 = new RegExp("[/?#]", "");
      r1 = Reflect.apply(r2, r3, [r1]);
      r3 = r1[0];
      r2 = r3.includes;
      r1 = "[";
      r1 = Reflect.apply(r2, r3, [r1]);
      if (!(r1)) {
        r1 = r3.toLowerCase;
        r4 = Reflect.apply(r1, r3, []);
        r2 = r4.replace;
        r1 = new RegExp(":$", "");
        r2 = Reflect.apply(r2, r4, [r1, r5]);
      } else {
        r1 = r3.trim;
        r3 = Reflect.apply(r1, r3, []);
        r1 = r3.toLowerCase;
        r4 = Reflect.apply(r1, r3, []);
        r3 = r4.replace;
        r1 = new RegExp("^\\[", "");
        r4 = Reflect.apply(r3, r4, [r1, r5]);
        r3 = r4.replace;
        r1 = new RegExp("\\]$", "");
        r2 = Reflect.apply(r3, r4, [r1, r5]);
      }
      r1 = env;
      r1 = r1[0];
      r0 = r2 !== r1;
      return r0;
    }, env);
  }

  // F22512
  function make22512(env) {
    return H.capture(function fn22512(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[13] = 0;
      scope[14] = 0;
      scope[12] = 0;
      return H.generator(make31659(scope));
    }, env);
  }

  // F22513
  function make22513(env) {
    return H.capture(function fn22513(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[13] = 0;
      scope[14] = 0;
      scope[12] = 0;
      return H.generator(make31660(scope));
    }, env);
  }

  // F22514
  function make22514(env) {
    return H.capture(function fn22514(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = 0;
      return H.generator(make31661(scope));
    }, env);
  }

  // F22515
  function make22515(env) {
    return H.capture(function fn22515(arg1, arg2, arg3, arg4) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[10] = 0;
      scope[11] = 0;
      scope[9] = 0;
      return H.generator(make31662(scope));
    }, env);
  }

  // F22516
  function make22516(env) {
    return H.capture(function fn22516(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = arguments[1];
      scope[1] = value;
      scope[10] = 0;
      scope[11] = 0;
      scope[9] = 0;
      const value2 = H.generator(make31663(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F22517
  function make22517(env) {
    return H.capture(function fn22517(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = arg1;
      r1 = r2;
      if (r1) {
        r3 = r2.url;
        r1 = typeof r3 === "string";
      }
      if (r1) {
        r3 = r2.url;
        r2 = r3.trim;
        r1 = Reflect.apply(r2, r3, []);
      }
      return r1;
    }, env);
  }

  // F22518
  function make22518(env) {
    return H.capture(function fn22518(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = arg1;
      r0 = {url: null, transport: null};
      r2 = r3.url;
      r1 = r2.trim;
      r1 = Reflect.apply(r1, r2, []);
      r0.url = r1;
      r2 = r3.transport;
      r1 = "tcp";
      if (!(r2 === r1)) {
        r5 = r3.transport;
        r2 = "http";
        r4 = "mqtt";
        if (!(!(r5 === r4))) {
          r2 = r4;
        }
        r1 = r2;
      }
      r0.transport = r1;
      r1 = r3.name;
      if (!(r1)) {
        r1 = {};
      } else {
        r2 = {name: null};
        r3 = r3.name;
        r2.name = r3;
        r1 = r2;
      }
      r7 = r0;
      r6 = r1;
      r1 = H.spread(r7, r6);
      return r0;
    }, env);
  }

  // F22519
  function make22519(env) {
    return H.capture(function fn22519(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[23];
      const value4 = value(value3);
      const get_pairRouteDialBase = value4.pairRouteDialBase;
      return get_pairRouteDialBase(arg1);
    }, env);
  }

  // F22520
  function make22520(env) {
    return H.capture(function fn22520(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[11] = 0;
      scope[12] = 0;
      scope[10] = 0;
      return H.generator(make31664(scope));
    }, env);
  }

  // F22521
  function make22521(env) {
    return H.capture(function fn22521(arg1) {
      var r0, r1, r2, r3;
      r1 = arg1;
      if (r1) {
        r2 = env;
        r2 = r2[0];
        r3 = r1.baseUrl;
        r2.p2pBaseUrl = r3;
        r3 = r1.candidates;
        r3 = r3.length;
        if (r3) {
          r3 = r2.p2p;
          if (r3) {
            r2 = r2.p2p;
            r1 = r1.candidates;
            r2.ownCandidates = r1;
          }
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F22522
  function make22522(env) {
    return H.capture(function fn22522(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = arguments[1];
      scope[1] = value;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      const value2 = H.generator(make31665(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F22523
  function make22523(env) {
    return H.capture(function fn22523() {
      var r0, r1, r2, r3;
      r1 = env.p;
      r3 = r1[68];
      r2 = env;
      r2 = r2[0];
      if (!(!(r3 === r2))) {
        r0 = null;
        r1[68] = r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F22524
  function make22524(env) {
    return H.capture(function fn22524(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = arguments[1];
      scope[1] = value;
      scope[4] = 0;
      scope[5] = 0;
      const value2 = H.generator(make31666(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F22525
  function make22525(env) {
    return H.capture(function fn22525(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = arguments[1];
      scope[1] = value;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      const value2 = H.generator(make31667(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F31648
  function make31648(env) {
    return H.capture(function fn31648(arg1) {
      const value = env[0];
      return arg1 !== value;
    }, env);
  }

  // F31649 · ?anon_0_
  function make31649(env) {
    return H.capture(function fn31649(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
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
              if (r0 === r4) { block = 451; continue; }
              r0 = arg2;
              r3 = arg1;
              r12 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = env.p;
              r9 = void 0;
              r8 = globalThis;
              if (r12 === r7) { block = 417; continue; }
            case 51:
              handler = 382;
              r2 = r4;
              r1[6] = r4;
              r12 = r1[3];
              if (r11 === r12) { block = 230; continue; }
              if (r5 === r12) { block = 190; continue; }
              if (r3 === r5) { block = 181; continue; }
              if (r3 === r4) { block = 131; continue; }
              r1[5] = r11;
              r12 = r1[2];
              r13 = r12[1];
              if (r13 === r9) { block = 112; continue; }
              r13 = H.globalValue("clearTimeout");
              r12 = r12[1];
              r12 = Reflect.apply(r13, r9, [r12]);
            case 112:
              handler = 382;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 131:
              handler = 382;
              r1[5] = r11;
              r12 = r1[2];
              r13 = r12[1];
              if (r13 === r9) { block = 162; continue; }
              r13 = H.globalValue("clearTimeout");
              r12 = r12[1];
              r12 = Reflect.apply(r13, r9, [r12]);
            case 162:
              handler = 382;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 181:
              handler = 382;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 190:
              handler = 382;
              r13 = r1[2];
              r12 = r1[4];
              r6 = r12;
              r1[5] = r11;
              r14 = r13[1];
              if (r14 === r9) { block = 228; continue; }
              r14 = H.globalValue("clearTimeout");
              r13 = r13[1];
              r13 = Reflect.apply(r14, r9, [r13]);
            case 228:
              handler = 382;
              throw r12;
            case 230:
              handler = 382;
              if (r3 === r5) { block = 373; continue; }
              if (r3 === r4) { block = 354; continue; }
              r12 = H.scope(r10);
              r1[2] = r12;
              r17 = r1[0];
              r13 = r1[1];
              r12[0] = r13;
              r12[1] = r9;
              r13 = H.globalValue("Promise");
              r16 = void 0;
              r18 = make36448(r12);
              r19 = r16;
              r15 = Reflect.construct(r13, [r18]);
              r1[5] = r5;
              r14 = H.globalValue("Promise");
              r13 = r14.race;
              r12 = [];
              r12[0] = r17;
              r15 = H.isObject(r15) ? r15 : r16;
              r12[1] = r15;
              r13 = Reflect.apply(r13, r14, [r12]);
              r1[3] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r12 = {value: null, done: false};
              r12.value = r13;
              return r12;
            case 354:
              handler = 382;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 373:
              handler = 382;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 382:
              handler = -1;
              r12 = caught;
              r6 = r12;
              r1[4] = r12;
              r12 = r1[5];
              if (r11 === r12) { block = 408; continue; }
              r1[3] = r5;
              block = 51; continue;
            case 408:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 417:
              handler = -1;
              if (r3 === r5) { block = 449; continue; }
              if (r3 === r4) { block = 437; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 437:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 449:
              handler = -1;
              throw r0;
            case 451:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r18 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r18);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31650 · ?anon_0_
  function make31650(env) {
    return H.capture(function fn31650() {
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
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 506; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r14 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = env.p;
              r11 = void 0;
              r10 = globalThis;
              r9 = "denied";
              r8 = "timeout";
              if (r14 === r7) { block = 472; continue; }
            case 59:
              handler = 437;
              r2 = r4;
              r1[4] = r4;
              r14 = r1[1];
              if (r13 === r14) { block = 263; continue; }
              if (r5 === r14) { block = 223; continue; }
              if (r3 === r5) { block = 214; continue; }
              if (r3 === r4) { block = 164; continue; }
              r14 = r1[0];
              r14[1] = r0;
              r16 = r14[1];
              r15 = r9;
              if (r16 === r8) { block = 118; continue; }
              r15 = r14[1];
            case 118:
              handler = 437;
              r1[3] = r13;
              r16 = r14[0];
              if (r16 === r11) { block = 145; continue; }
              r16 = H.globalValue("clearTimeout");
              r14 = r14[0];
              r14 = Reflect.apply(r16, r11, [r14]);
            case 145:
              handler = 437;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r15;
              return r14;
            case 164:
              handler = 437;
              r1[3] = r13;
              r14 = r1[0];
              r15 = r14[0];
              if (r15 === r11) { block = 195; continue; }
              r15 = H.globalValue("clearTimeout");
              r14 = r14[0];
              r14 = Reflect.apply(r15, r11, [r14]);
            case 195:
              handler = 437;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 214:
              handler = 437;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 223:
              handler = 437;
              r15 = r1[0];
              r14 = r1[2];
              r6 = r14;
              r1[3] = r13;
              r16 = r15[0];
              if (r16 === r11) { block = 261; continue; }
              r16 = H.globalValue("clearTimeout");
              r15 = r15[0];
              r15 = Reflect.apply(r16, r11, [r15]);
            case 261:
              handler = 437;
              throw r14;
            case 263:
              handler = 437;
              if (r3 === r5) { block = 428; continue; }
              if (r3 === r4) { block = 409; continue; }
              r14 = H.scope(r12);
              r1[0] = r14;
              r14[0] = r11;
              r14[1] = r11;
              r15 = H.globalValue("Promise");
              r18 = void 0;
              r20 = make36449(r14);
              r21 = r18;
              r17 = Reflect.construct(r15, [r20]);
              r1[3] = r5;
              r16 = H.globalValue("Promise");
              r15 = r16.race;
              r19 = r12[0];
              r14 = r12[1];
              r14 = r14[6];
              r14 = Reflect.apply(r19, r11, [r14]);
              r14 = r14.ensureLocalNetworkPermission;
              r19 = Reflect.apply(r14, r11, []);
              r14 = [];
              r14[0] = r19;
              r17 = H.isObject(r17) ? r17 : r18;
              r14[1] = r17;
              r15 = Reflect.apply(r15, r16, [r14]);
              r1[1] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 409:
              handler = 437;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 428:
              handler = 437;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 437:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[2] = r14;
              r14 = r1[3];
              if (r13 === r14) { block = 463; continue; }
              r1[1] = r5;
              block = 59; continue;
            case 463:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 472:
              handler = -1;
              if (r3 === r5) { block = 504; continue; }
              if (r3 === r4) { block = 492; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 492:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 504:
              handler = -1;
              throw r0;
            case 506:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F31651 · ?anon_0_
  function make31651(env) {
    return H.capture(function fn31651(arg1) {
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
              if (r0 === r4) { block = 540; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r13 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = void 0;
              r10 = "";
              r9 = globalThis;
              r8 = env.p;
              if (r13 === r7) { block = 506; continue; }
            case 55:
              handler = 471;
              r2 = r4;
              r1[5] = r4;
              r13 = r1[2];
              if (r12 === r13) { block = 234; continue; }
              if (r5 === r13) { block = 194; continue; }
              if (r3 === r5) { block = 185; continue; }
              if (r3 === r4) { block = 135; continue; }
              r1[4] = r12;
              r13 = r1[1];
              r14 = r13[1];
              if (r14 === r11) { block = 116; continue; }
              r14 = H.globalValue("clearTimeout");
              r13 = r13[1];
              r13 = Reflect.apply(r14, r11, [r13]);
            case 116:
              handler = 471;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 135:
              handler = 471;
              r1[4] = r12;
              r13 = r1[1];
              r14 = r13[1];
              if (r14 === r11) { block = 166; continue; }
              r14 = H.globalValue("clearTimeout");
              r13 = r13[1];
              r13 = Reflect.apply(r14, r11, [r13]);
            case 166:
              handler = 471;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 185:
              handler = 471;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 194:
              handler = 471;
              r14 = r1[1];
              r13 = r1[3];
              r6 = r13;
              r1[4] = r12;
              r15 = r14[1];
              if (r15 === r11) { block = 232; continue; }
              r15 = H.globalValue("clearTimeout");
              r14 = r14[1];
              r14 = Reflect.apply(r15, r11, [r14]);
            case 232:
              handler = 471;
              throw r13;
            case 234:
              handler = 471;
              if (r3 === r5) { block = 462; continue; }
              if (r3 === r4) { block = 443; continue; }
              r13 = H.scope(r8);
              r1[1] = r13;
              r18 = r1[0];
              r13[0] = r11;
              r13[1] = r11;
              r15 = H.globalValue("String");
              r14 = r18;
              if (r14) { block = 286; continue; }
              r14 = r10;
            case 286:
              handler = 471;
              r15 = Reflect.apply(r15, r11, [r14]);
              r14 = r15.trim;
              r16 = Reflect.apply(r14, r15, []);
              r15 = r16.replace;
              r14 = new RegExp("\\/+$", "");
              r14 = Reflect.apply(r15, r16, [r14, r10]);
              r13[0] = r14;
              r14 = H.globalValue("Promise");
              r17 = void 0;
              r21 = make36450(r13);
              r22 = r17;
              r16 = Reflect.construct(r14, [r21]);
              r1[4] = r5;
              r15 = H.globalValue("Promise");
              r14 = r15.race;
              r19 = r8[0];
              r13 = r8[1];
              r13 = r13[7];
              r13 = Reflect.apply(r19, r11, [r13]);
              r13 = r13.dialBaseForUrl;
              r18 = Reflect.apply(r13, r11, [r18]);
              r13 = [];
              r13[0] = r18;
              r16 = H.isObject(r16) ? r16 : r17;
              r13[1] = r16;
              r14 = Reflect.apply(r14, r15, [r13]);
              r1[2] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 443:
              handler = 471;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 462:
              handler = 471;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 471:
              handler = -1;
              r13 = caught;
              r6 = r13;
              r1[3] = r13;
              r13 = r1[4];
              if (r12 === r13) { block = 497; continue; }
              r1[2] = r5;
              block = 55; continue;
            case 497:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 506:
              handler = -1;
              if (r3 === r5) { block = 538; continue; }
              if (r3 === r4) { block = 526; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 526:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 538:
              handler = -1;
              throw r0;
            case 540:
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

  // F31652 · ?anon_0_
  function make31652(env) {
    return H.capture(function fn31652(arg1, arg2) {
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
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 479; continue; }
              r0 = arg2;
              r3 = arg1;
              r12 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = env.p;
              r9 = void 0;
              r8 = globalThis;
              if (r12 === r7) { block = 445; continue; }
            case 51:
              handler = 410;
              r2 = r4;
              r1[6] = r4;
              r12 = r1[3];
              if (r11 === r12) { block = 230; continue; }
              if (r5 === r12) { block = 190; continue; }
              if (r3 === r5) { block = 181; continue; }
              if (r3 === r4) { block = 131; continue; }
              r1[5] = r11;
              r12 = r1[2];
              r13 = r12[0];
              if (r13 === r9) { block = 112; continue; }
              r13 = H.globalValue("clearTimeout");
              r12 = r12[0];
              r12 = Reflect.apply(r13, r9, [r12]);
            case 112:
              handler = 410;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 131:
              handler = 410;
              r1[5] = r11;
              r12 = r1[2];
              r13 = r12[0];
              if (r13 === r9) { block = 162; continue; }
              r13 = H.globalValue("clearTimeout");
              r12 = r12[0];
              r12 = Reflect.apply(r13, r9, [r12]);
            case 162:
              handler = 410;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 181:
              handler = 410;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 190:
              handler = 410;
              r13 = r1[2];
              r12 = r1[4];
              r6 = r12;
              r1[5] = r11;
              r14 = r13[0];
              if (r14 === r9) { block = 228; continue; }
              r14 = H.globalValue("clearTimeout");
              r13 = r13[0];
              r13 = Reflect.apply(r14, r9, [r13]);
            case 228:
              handler = 410;
              throw r12;
            case 230:
              handler = 410;
              if (r3 === r5) { block = 401; continue; }
              if (r3 === r4) { block = 382; continue; }
              r12 = H.scope(r10);
              r1[2] = r12;
              r18 = r1[0];
              r17 = r1[1];
              r12[0] = r9;
              r13 = H.globalValue("Promise");
              r16 = void 0;
              r21 = make36451(r12);
              r22 = r16;
              r15 = Reflect.construct(r13, [r21]);
              r1[5] = r5;
              r14 = H.globalValue("Promise");
              r13 = r14.race;
              r19 = r10[0];
              r12 = r10[1];
              r12 = r12[7];
              r12 = Reflect.apply(r19, r9, [r12]);
              r12 = r12.startTcpForward;
              r17 = Reflect.apply(r12, r9, [r18, r17]);
              r12 = [];
              r12[0] = r17;
              r15 = H.isObject(r15) ? r15 : r16;
              r12[1] = r15;
              r13 = Reflect.apply(r13, r14, [r12]);
              r1[3] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r12 = {value: null, done: false};
              r12.value = r13;
              return r12;
            case 382:
              handler = 410;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 401:
              handler = 410;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 410:
              handler = -1;
              r12 = caught;
              r6 = r12;
              r1[4] = r12;
              r12 = r1[5];
              if (r11 === r12) { block = 436; continue; }
              r1[3] = r5;
              block = 51; continue;
            case 436:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 445:
              handler = -1;
              if (r3 === r5) { block = 477; continue; }
              if (r3 === r4) { block = 465; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 465:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 477:
              handler = -1;
              throw r0;
            case 479:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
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

  // F31653 · ?anon_0_
  function make31653(env) {
    return H.capture(function fn31653(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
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
              if (r0 === r4) { block = 560; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r11 = 0;
              r10 = void 0;
              r5 = 1;
              r9 = env.p;
              r8 = globalThis;
              if (r6 === r7) { block = 526; continue; }
            case 51:
              handler = 498;
              r2 = r4;
              r1[6] = r4;
              r6 = r1[5];
              if (r11 === r6) { block = 370; continue; }
              if (r5 === r6) { block = 231; continue; }
              if (r4 === r6) { block = 212; continue; }
              if (r3 === r5) { block = 203; continue; }
              if (r3 === r4) { block = 180; continue; }
              r6 = r1[2];
              r6[3] = r0;
              r6 = r6[3];
              r6 = r6.ok;
              if (r6) { block = 130; continue; }
              r1[4] = r11;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 130:
              handler = 498;
              r6 = r1[2];
              r13 = H.globalValue("Date");
              r12 = r13.now;
              r12 = Reflect.apply(r12, r13, []);
              r6 = r6[2];
              r12 = r12 - r6;
              r1[4] = r11;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r12;
              return r6;
            case 180:
              handler = 498;
              r1[4] = r11;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 203:
              handler = 498;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 212:
              handler = 498;
              r1[4] = r11;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 231:
              handler = 498;
              if (r3 === r5) { block = 361; continue; }
              if (r3 === r4) { block = 342; continue; }
              r12 = r1[2];
              r13 = H.globalValue("Date");
              r6 = r13.now;
              r6 = Reflect.apply(r6, r13, []);
              r12[2] = r6;
              r6 = r1[2];
              r12 = r1[3];
              r1[4] = r5;
              r13 = r12[0];
              r12 = r12[1];
              r12 = r12[9];
              r12 = Reflect.apply(r13, r10, [r12]);
              r13 = r12.requestWithTimeout;
              r12 = r6[0];
              r6 = r6[1];
              r12 = Reflect.apply(r13, r10, [r12, r10, r6]);
              r1[5] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 342:
              handler = 498;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 361:
              handler = 498;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 370:
              handler = 498;
              if (r3 === r5) { block = 489; continue; }
              if (r3 === r4) { block = 470; continue; }
              r1[3] = r9;
              r6 = H.scope(null);
              r1[2] = r6;
              r6[1] = r10;
              r12 = r1[0];
              r6[0] = r12;
              r12 = r1[1];
              if (!(r12 === r10)) { block = 435; continue; }
              r14 = r9[0];
              r13 = r9[1];
              r13 = r13[8];
              r13 = Reflect.apply(r14, r10, [r13]);
              r12 = r13.NET_PROBE_TIMEOUT_MS;
            case 435:
              handler = 498;
              r6[1] = r12;
              r6[2] = r10;
              r6[3] = r10;
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r6 = {value: void 0, done: false};
              return r6;
            case 470:
              handler = 498;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 489:
              handler = 498;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 498:
              handler = -1;
              r6 = caught;
              r12 = r1[4];
              if (r11 === r12) { block = 517; continue; }
              r1[5] = r4;
              block = 51; continue;
            case 517:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 526:
              handler = -1;
              if (r3 === r5) { block = 558; continue; }
              if (r3 === r4) { block = 546; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 546:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 558:
              handler = -1;
              throw r0;
            case 560:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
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

  // F31654 · ?anon_0_
  function make31654(env) {
    return H.capture(function fn31654(arg1, arg2, arg3) {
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
              if (r0 === r4) { block = 1169; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 1132; continue; }
              handler = 1121;
              r2 = r4;
              r1[6] = r4;
              r7 = r1[5];
              r5 = 0;
              if (r5 === r7) { block = 898; continue; }
              r5 = 1;
              if (r5 === r7) { block = 569; continue; }
              if (r3 === r5) { block = 560; continue; }
              if (r3 === r4) { block = 541; continue; }
              r7 = r1[3];
              r8 = r1[4];
              r7[5] = r0;
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[10];
              r9 = void 0;
              r8 = Reflect.apply(r10, r9, [r8]);
              r10 = r8.sessionDeviceId;
              r8 = r7[1];
              r8 = Reflect.apply(r10, r9, [r8]);
              r7 = r7[3];
              if (!(r8 === r7)) { block = 522; continue; }
              r7 = r1[3];
              r8 = r1[4];
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[11];
              r8 = Reflect.apply(r10, r9, [r8]);
              r10 = r8.routeFactsGeneration;
              r8 = r7[3];
              r8 = Reflect.apply(r10, r9, [r8]);
              r7 = r7[2];
              if (!(r8 === r7)) { block = 522; continue; }
              r7 = r1[3];
              r8 = r1[4];
              r11 = r8[0];
              r10 = r8[1];
              r10 = r10[11];
              r10 = Reflect.apply(r11, r9, [r10]);
              r14 = r10.recordRouteProbe;
              r19 = r7[4];
              r18 = r7[5];
              r17 = r7[3];
              r16 = "lan";
              r20 = void 0;
              r10 = Reflect.apply(r14, r20, [r19, r18, r17, r16]);
              r11 = r8[30];
              r10 = r11.get;
              r8 = r7[1];
              r8 = Reflect.apply(r10, r11, [r8]);
              r7[6] = r8;
              r7 = r7[6];
              if (!r7) { block = 483; continue; }
              r7 = r1[3];
              r8 = r1[4];
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[14];
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.splitDirectCandidates;
              r10 = r7[0];
              r7 = [];
              r7[0] = r10;
              r7 = Reflect.apply(r8, r9, [r7]);
              r7 = r7.lan;
              r7 = r7.length;
              if (!r7) { block = 483; continue; }
              r7 = r1[3];
              r7 = r7[5];
              r7 = r7.foreign;
              if (r7) { block = 483; continue; }
              r7 = r1[3];
              r10 = new RegExp("^https?:\\/\\/(?:127(?:\\.\\d+){3}|localhost|\\[::1\\])(?::|\\/|$)", "i");
              r8 = r10.test;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r10, [r7]);
              if (r7) { block = 483; continue; }
              r10 = r1[3];
              r7 = r1[4];
              r8 = r7[0];
              r7 = r7[1];
              r7 = r7[6];
              r7 = Reflect.apply(r8, r9, [r7]);
              r8 = r7.noteLanProbeEvidence;
              r7 = {};
              r18 = r10[6];
              r19 = r7;
              r11 = H.spread(r19, r18);
              r11 = r10[5];
              r11 = r11.attempts;
              H.own(r7, "attempted", r11);
              r10 = r10[5];
              r11 = r10.verified;
              r10 = true;
              r10 = r11 === r10;
              H.own(r7, "reachable", r10);
              r7 = Reflect.apply(r8, r9, [r7]);
            case 483:
              handler = 1121;
              r7 = r1[3];
              r7 = r7[5];
              r8 = r7.minMs;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = null;
              r8 = r8 !== r7;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 522:
              handler = 1121;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: false, done: true};
              return r7;
            case 541:
              handler = 1121;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 560:
              handler = 1121;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 569:
              handler = 1121;
              if (r3 === r5) { block = 889; continue; }
              if (r3 === r4) { block = 870; continue; }
              r7 = r1[3];
              r8 = r1[4];
              r7[4] = r0;
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[10];
              r10 = void 0;
              r8 = Reflect.apply(r9, r10, [r8]);
              r9 = r8.sessionDeviceId;
              r8 = r7[1];
              r8 = Reflect.apply(r9, r10, [r8]);
              r7 = r7[3];
              if (!(r8 === r7)) { block = 851; continue; }
              r7 = r1[3];
              r8 = r1[4];
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[11];
              r8 = Reflect.apply(r9, r10, [r8]);
              r9 = r8.routeFactsGeneration;
              r8 = r7[3];
              r8 = Reflect.apply(r9, r10, [r8]);
              r7 = r7[2];
              if (!(r8 === r7)) { block = 851; continue; }
              r11 = r1[3];
              r12 = r1[4];
              r8 = r12[0];
              r7 = r12[1];
              r7 = r7[8];
              r7 = Reflect.apply(r8, r10, [r7]);
              r9 = r7.probeRoundTripDetail;
              r8 = r11[4];
              r7 = {timeoutMs: null, channel: "lan", instanceId: null};
              r14 = r12[0];
              r13 = r12[1];
              r13 = r13[12];
              r13 = Reflect.apply(r14, r10, [r13]);
              r13 = r13.candidateProbeBudgetMs;
              r14 = r12[0];
              r12 = r12[1];
              r12 = r12[13];
              r12 = Reflect.apply(r14, r10, [r12]);
              r15 = r12.freshRouteLatencyOf;
              r14 = r11[4];
              r12 = r11[3];
              r12 = Reflect.apply(r15, r10, [r14, r12]);
              r12 = Reflect.apply(r13, r10, [r12]);
              r7.timeoutMs = r12;
              r11 = r11[1];
              r11 = r11.instanceId;
              r7.instanceId = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 851:
              handler = 1121;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: false, done: true};
              return r5;
            case 870:
              handler = 1121;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 889:
              handler = 1121;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 898:
              handler = 1121;
              r5 = 1;
              if (r3 === r5) { block = 1112; continue; }
              if (r3 === r4) { block = 1093; continue; }
              r7 = env.p;
              r1[4] = r7;
              r10 = H.scope(null);
              r1[3] = r10;
              r9 = r1[0];
              r10[0] = r9;
              r13 = r1[1];
              r10[1] = r13;
              r11 = r1[2];
              r10[2] = r11;
              r8 = void 0;
              r10[3] = r8;
              r10[4] = r8;
              r10[5] = r8;
              r10[6] = r8;
              r14 = r7[0];
              r12 = r7[1];
              r12 = r12[10];
              r12 = Reflect.apply(r14, r8, [r12]);
              r12 = r12.sessionDeviceId;
              r12 = Reflect.apply(r12, r8, [r13]);
              r10[3] = r12;
              r13 = r7[0];
              r10 = r7[1];
              r10 = r10[11];
              r10 = Reflect.apply(r13, r8, [r10]);
              r10 = r10.routeFactsGeneration;
              r10 = Reflect.apply(r10, r8, [r12]);
              if (!(r10 === r11)) { block = 1074; continue; }
              r7 = r7[20];
              r7 = Reflect.apply(r7, r8, [r9]);
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 1074:
              handler = 1121;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: false, done: true};
              return r5;
            case 1093:
              handler = 1121;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1112:
              handler = 1121;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 1121:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[6] = r6;
              throw r5;
            case 1132:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 1167; continue; }
              if (r3 === r4) { block = 1155; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1155:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1167:
              handler = -1;
              throw r0;
            case 1169:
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

  // F31655
  function make31655(env) {
    return H.capture(function fn31655(arg1) {
      return typeof arg1 === "string";
    }, env);
  }

  // F31656 · ?anon_0_
  function make31656(env) {
    return H.capture(function fn31656(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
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
              if (r0 === r4) { block = 388; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 351; continue; }
              handler = 340;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 219; continue; }
              r5 = 1;
              if (r3 === r5) { block = 210; continue; }
              if (r3 === r4) { block = 191; continue; }
              r5 = r1[1];
              r5[0] = r0;
              r10 = globalThis;
              r7 = H.globalValue("Boolean");
              r5 = r5[0];
              r11 = void 0;
              r7 = Reflect.apply(r7, r11, [r5]);
              if (!r7) { block = 121; continue; }
              r5 = r1[1];
              r5 = r5[0];
              r5 = r5.error;
              r7 = typeof r5 === "string";
            case 121:
              handler = 340;
              if (!r7) { block = 172; continue; }
              r5 = r1[1];
              r9 = new RegExp("not connected to this relay", "i");
              r8 = r9.test;
              r10 = H.globalValue("String");
              r5 = r5[0];
              r5 = r5.error;
              r5 = Reflect.apply(r10, r11, [r5]);
              r7 = Reflect.apply(r8, r9, [r5]);
            case 172:
              handler = 340;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 191:
              handler = 340;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 210:
              handler = 340;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 219:
              handler = 340;
              r5 = 1;
              if (r3 === r5) { block = 331; continue; }
              if (r3 === r4) { block = 312; continue; }
              r8 = H.scope(null);
              r1[1] = r8;
              r9 = r1[0];
              r7 = void 0;
              r8[0] = r7;
              r8 = r9.clone;
              r9 = Reflect.apply(r8, r9, []);
              r8 = r9.json;
              r9 = Reflect.apply(r8, r9, []);
              r8 = r9.catch;
              r7 = make36452(r7);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 312:
              handler = 340;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 331:
              handler = 340;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 340:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 351:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 386; continue; }
              if (r3 === r4) { block = 374; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 374:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 386:
              handler = -1;
              throw r0;
            case 388:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F31657 · ?anon_0_
  function make31657(env) {
    return H.capture(function fn31657(arg1, arg2) {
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
              r0 = r1[8];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1732; continue; }
              r0 = arg2;
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r18 = 0;
              r17 = env.p;
              r16 = void 0;
              r15 = globalThis;
              r14 = "";
              r13 = "foreign";
              r12 = null;
              r11 = true;
              r10 = "unknown";
              r9 = 403;
              r8 = 401;
              if (r6 === r7) { block = 1698; continue; }
            case 79:
              handler = 1670;
              r2 = r4;
              r1[8] = r4;
              r6 = r1[7];
              if (r18 === r6) { block = 1247; continue; }
              if (r5 === r6) { block = 1216; continue; }
              if (r3 === r5) { block = 1207; continue; }
              if (r3 === r4) { block = 1184; continue; }
              r6 = r1[4];
              r19 = r1[5];
              r6[5] = r0;
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[10];
              r19 = Reflect.apply(r20, r16, [r19]);
              r20 = r19.sessionDeviceId;
              r19 = r6[0];
              r19 = Reflect.apply(r20, r16, [r19]);
              r6 = r6[3];
              if (!(r19 === r6)) { block = 1153; continue; }
              r6 = r1[4];
              r19 = r1[5];
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[11];
              r19 = Reflect.apply(r20, r16, [r19]);
              r20 = r19.routeFactsGeneration;
              r19 = r6[3];
              r19 = Reflect.apply(r20, r16, [r19]);
              r6 = r6[4];
              if (!(r19 === r6)) { block = 1153; continue; }
              r6 = r1[4];
              r6 = r6[5];
              r19 = r6.ok;
              r6 = r1[4];
              r6 = r6[5];
              if (r19) { block = 340; continue; }
              r19 = r6.status;
              r20 = r19 === r8;
              if (r20) { block = 277; continue; }
              r19 = r1[4];
              r19 = r19[5];
              r19 = r19.status;
              r20 = r19 === r9;
            case 277:
              handler = 1670;
              r19 = r1[4];
              r19[6] = r20;
              r20 = {};
              r26 = r19[2];
              r27 = r20;
              r21 = H.spread(r27, r26);
              r21 = r19[6];
              r19 = r10;
              if (!r21) { block = 311; continue; }
              r19 = r13;
            case 311:
              handler = 1670;
              H.own(r20, "identity", r19);
              r1[6] = r18;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r20;
              return r19;
            case 340:
              handler = 1670;
              r19 = r6.body;
              if (r19) { block = 350; continue; }
              r19 = {};
            case 350:
              handler = 1670;
              r6 = r1[4];
              r6[7] = r19;
              r6 = r6[7];
              r6 = r6.ok;
              if (!(r6 === r11)) { block = 1122; continue; }
              r6 = r1[4];
              r6 = r6[7];
              r6 = r6.instanceId;
              if (!r6) { block = 435; continue; }
              r6 = r1[4];
              r6 = r6[0];
              r6 = r6.instanceId;
              if (!r6) { block = 435; continue; }
              r6 = r1[4];
              r19 = r6[7];
              r19 = r19.instanceId;
              r6 = r6[0];
              r6 = r6.instanceId;
              if (!(r19 === r6)) { block = 1076; continue; }
            case 435:
              handler = 1670;
              r6 = r1[4];
              r6 = r6[7];
              r6 = r6.instanceId;
              if (!r6) { block = 522; continue; }
              r6 = r1[4];
              r19 = r6[7];
              r19 = r19.instanceId;
              r6 = r6[0];
              r6 = r6.instanceId;
              if (!(r19 === r6)) { block = 522; continue; }
              r6 = r1[4];
              r19 = r1[5];
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[13];
              r19 = Reflect.apply(r20, r16, [r19]);
              r20 = r19.noteRouteVerified;
              r19 = r6[1];
              r6 = r6[3];
              r6 = Reflect.apply(r20, r16, [r19, r6]);
            case 522:
              handler = 1670;
              r6 = r1[4];
              r19 = r1[5];
              r20 = r19[42];
              r19 = r6[7];
              r19 = Reflect.apply(r20, r16, [r19]);
              r6[8] = r19;
              r19 = r6[7];
              r19 = r19.tcpUrl;
              r6[9] = r19;
              r19 = r6[9];
              r19 = typeof r19 === "string";
              r6[10] = r19;
              r19 = make36453(r6);
              r19 = Reflect.apply(r19, r16, []);
              r6[11] = r19;
              r19 = r6[7];
              r19 = r19.directUrl;
              r6[12] = r19;
              r19 = r6[12];
              r19 = typeof r19 === "string";
              r6[13] = r19;
              r19 = make36454(r6);
              r19 = Reflect.apply(r19, r16, []);
              r6[14] = r19;
              r19 = r6[7];
              r19 = r19.cloudflareUrl;
              r6[15] = r19;
              r19 = r6[15];
              r19 = typeof r19 === "string";
              r6[16] = r19;
              r6 = r6[15];
              r20 = r14;
              if (!(typeof r6 === "string")) { block = 699; continue; }
              r6 = r1[4];
              r19 = r1[5];
              r19 = r19[25];
              r21 = r6[15];
              r6 = r21.trim;
              r6 = Reflect.apply(r6, r21, []);
              r20 = Reflect.apply(r19, r16, [r6]);
            case 699:
              handler = 1670;
              r6 = r1[4];
              r19 = r1[5];
              r6[17] = r20;
              r21 = r19[27];
              r1[2] = r18;
              r22 = r19[33];
              r19 = r6[7];
              r19 = r19.lanUrls;
              r26 = Reflect.apply(r22, r16, [r19]);
              r19 = [];
              r25 = r1[2];
              r27 = r19;
              r20 = H.append(r27, r26, r25);
              r1[2] = r20;
              r20 = r6[7];
              r20 = r20.lanCandidates;
              r26 = Reflect.apply(r22, r16, [r20]);
              r25 = r1[2];
              r27 = r19;
              r20 = H.append(r27, r26, r25);
              r1[2] = r20;
              r23 = Reflect.apply(r21, r16, [r19]);
              r20 = r23.filter;
              r19 = make36455(r6);
              r19 = Reflect.apply(r20, r23, [r19]);
              r6[18] = r19;
              r19 = {lanCandidates: null, ipv6Candidates: null, relayUrl: null, relayUrls: null, relayDeclared: null, tcpUrl: null, tcpDeclared: null, directUrl: null, directDeclared: null, cloudflareUrl: null, cloudflareDeclared: null, identity: "ok"};
              r20 = r6[18];
              r19.lanCandidates = r20;
              r20 = r6[7];
              r20 = r20.ipv6Candidates;
              r20 = Reflect.apply(r22, r16, [r20]);
              r20 = Reflect.apply(r21, r16, [r20]);
              r19.ipv6Candidates = r20;
              r6 = r6[8];
              r6 = r6[0];
              r1[3] = r6;
              if (!(r6 == r12)) { block = 873; continue; }
              r1[3] = r14;
            case 873:
              handler = 1670;
              r6 = r1[4];
              r20 = r1[3];
              r19.relayUrl = r20;
              r20 = r6[8];
              r19.relayUrls = r20;
              r6 = r6[7];
              r6 = r6.relayUrl;
              r20 = r6 !== r16;
              if (r20) { block = 940; continue; }
              r6 = r1[4];
              r22 = H.globalValue("Array");
              r21 = r22.isArray;
              r6 = r6[7];
              r6 = r6.relayUrls;
              r20 = Reflect.apply(r21, r22, [r6]);
            case 940:
              handler = 1670;
              r6 = r1[4];
              r19.relayDeclared = r20;
              r20 = r6[11];
              r19.tcpUrl = r20;
              r20 = r6[10];
              r19.tcpDeclared = r20;
              r20 = r6[14];
              r19.directUrl = r20;
              r20 = r6[13];
              r19.directDeclared = r20;
              r20 = r6[17];
              r19.cloudflareUrl = r20;
              r20 = r6[16];
              r19.cloudflareDeclared = r20;
              r6 = r6[7];
              r6 = r6.instanceId;
              if (typeof r6 === "string") { block = 1017; continue; }
              r6 = {};
              block = 1043; continue;
            case 1017:
              handler = 1670;
              r21 = r1[4];
              r20 = {instanceId: null};
              r21 = r21[7];
              r21 = r21.instanceId;
              r20.instanceId = r21;
              r6 = r20;
            case 1043:
              handler = 1670;
              r27 = r19;
              r26 = r6;
              r6 = H.spread(r27, r26);
              r1[6] = r18;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r19;
              return r6;
            case 1076:
              handler = 1670;
              r6 = r1[4];
              r19 = {};
              r26 = r6[2];
              r27 = r19;
              r6 = H.spread(r27, r26);
              H.own(r19, "identity", r13);
              r1[6] = r18;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r19;
              return r6;
            case 1122:
              handler = 1670;
              r6 = r1[4];
              r19 = r6[2];
              r1[6] = r18;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r19;
              return r6;
            case 1153:
              handler = 1670;
              r6 = r1[4];
              r19 = r6[2];
              r1[6] = r18;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r19;
              return r6;
            case 1184:
              handler = 1670;
              r1[6] = r18;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 1207:
              handler = 1670;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 1216:
              handler = 1670;
              r6 = r1[4];
              r1[6] = r18;
              r19 = r6[2];
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r19;
              return r6;
            case 1247:
              handler = 1670;
              if (r3 === r5) { block = 1661; continue; }
              if (r3 === r4) { block = 1642; continue; }
              r1[5] = r17;
              r20 = H.scope(null);
              r1[4] = r20;
              r22 = r1[0];
              r20[0] = r22;
              r19 = r1[1];
              r20[1] = r19;
              r20[3] = r16;
              r20[4] = r16;
              r20[5] = r16;
              r20[6] = r16;
              r20[7] = r16;
              r20[8] = r16;
              r20[9] = r16;
              r20[10] = r16;
              r20[11] = r16;
              r20[12] = r16;
              r20[13] = r16;
              r20[14] = r16;
              r20[15] = r16;
              r20[16] = r16;
              r20[17] = r16;
              r20[18] = r16;
              r6 = {lanCandidates: null, ipv6Candidates: null, relayUrl: "", relayUrls: null, relayDeclared: false, tcpUrl: "", tcpDeclared: false, directUrl: "", directDeclared: false, cloudflareUrl: "", cloudflareDeclared: false, identity: "unknown"};
              r21 = [];
              r6.lanCandidates = r21;
              r21 = [];
              r6.ipv6Candidates = r21;
              r21 = [];
              r6.relayUrls = r21;
              r20[2] = r6;
              r21 = r17[0];
              r6 = r17[1];
              r6 = r6[10];
              r6 = Reflect.apply(r21, r16, [r6]);
              r6 = r6.sessionDeviceId;
              r21 = Reflect.apply(r6, r16, [r22]);
              r20[3] = r21;
              r23 = r17[0];
              r6 = r17[1];
              r6 = r6[11];
              r6 = Reflect.apply(r23, r16, [r6]);
              r6 = r6.routeFactsGeneration;
              r6 = Reflect.apply(r6, r16, [r21]);
              r20[4] = r6;
              r1[6] = r5;
              r20 = r17[0];
              r6 = r17[1];
              r6 = r6[18];
              r6 = Reflect.apply(r20, r16, [r6]);
              r21 = r6.requestSealedJson;
              r6 = r17[25];
              r23 = Reflect.apply(r6, r16, [r19]);
              r19 = r17[0];
              r6 = r17[1];
              r6 = r6[19];
              r6 = Reflect.apply(r19, r16, [r6]);
              r20 = r6.API_BASE;
              r19 = r17[0];
              r6 = r17[1];
              r6 = r6[19];
              r6 = Reflect.apply(r19, r16, [r6]);
              r6 = r6.PATH;
              r19 = r6.connectionInfo;
              r6 = H.globalValue("HermesInternal");
              r6 = r6.concat;
              r26 = Reflect.apply(r6, r14, [r23, r20, r19]);
              r19 = {headers: null};
              r23 = r17[0];
              r6 = r17[1];
              r6 = r6[20];
              r6 = Reflect.apply(r23, r16, [r6]);
              r6 = r6.authHeaders;
              r6 = Reflect.apply(r6, r16, [r22]);
              r19.headers = r6;
              r24 = r17[24];
              r28 = void 0;
              r27 = r22;
              r25 = r19;
              r19 = Reflect.apply(r21, r28, [r27, r26, r25, r24]);
              r1[7] = r4;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r19;
              return r6;
            case 1642:
              handler = 1670;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 1661:
              handler = 1670;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 1670:
              handler = -1;
              r6 = caught;
              r19 = r1[6];
              if (r18 === r19) { block = 1689; continue; }
              r1[7] = r5;
              block = 79; continue;
            case 1689:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 1698:
              handler = -1;
              if (r3 === r5) { block = 1730; continue; }
              if (r3 === r4) { block = 1718; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1718:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1730:
              handler = -1;
              throw r0;
            case 1732:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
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

  // F31658 · ?anon_0_
  function make31658(env) {
    return H.capture(function fn31658(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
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
              if (r0 === r4) { block = 557; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 520; continue; }
              handler = 509;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 286; continue; }
              r5 = 1;
              if (r3 === r5) { block = 277; continue; }
              if (r3 === r4) { block = 258; continue; }
              r5 = r1[1];
              r5[2] = r0;
              r7 = r5[1];
              if (!r7) { block = 135; continue; }
              r5 = r5[2];
              r7 = r5.identity;
              r5 = "ok";
              if (!(r7 === r5)) { block = 162; continue; }
              r5 = r1[1];
              r7 = r5[2];
              r7 = r7.instanceId;
              r5 = r5[0];
              r5 = r5.instanceId;
              if (!(r7 === r5)) { block = 162; continue; }
            case 135:
              handler = 509;
              r5 = r1[1];
              r7 = r5[2];
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 162:
              handler = 509;
              r5 = r1[1];
              r7 = {};
              r14 = r5[2];
              r15 = r7;
              r5 = H.spread(r15, r14);
              r5 = [];
              H.own(r7, "lanCandidates", r5);
              r5 = [];
              H.own(r7, "ipv6Candidates", r5);
              r8 = "";
              H.own(r7, "relayUrl", r8);
              r5 = [];
              H.own(r7, "relayUrls", r5);
              r5 = false;
              H.own(r7, "relayDeclared", r5);
              H.own(r7, "tcpUrl", r8);
              H.own(r7, "tcpDeclared", r5);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 258:
              handler = 509;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 277:
              handler = 509;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 286:
              handler = 509;
              r5 = 1;
              if (r3 === r5) { block = 500; continue; }
              if (r3 === r4) { block = 481; continue; }
              r7 = env.p;
              r12 = H.scope(null);
              r1[1] = r12;
              r10 = r1[0];
              r12[0] = r10;
              r9 = void 0;
              r12[1] = r9;
              r12[2] = r9;
              r8 = r7[41];
              r8 = Reflect.apply(r8, r9, [r10]);
              if (r8) { block = 399; continue; }
              r13 = {lanCandidates: null, ipv6Candidates: null, relayUrl: "", relayUrls: null, relayDeclared: false, tcpUrl: "", tcpDeclared: false, directUrl: "", directDeclared: false, cloudflareUrl: "", cloudflareDeclared: false, identity: "unknown"};
              r11 = [];
              r13.lanCandidates = r11;
              r11 = [];
              r13.ipv6Candidates = r11;
              r11 = [];
              r13.relayUrls = r11;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r11 = {value: null, done: true};
              r11.value = r13;
              return r11;
            case 399:
              handler = 509;
              r13 = r7[0];
              r11 = r7[1];
              r11 = r11[15];
              r11 = Reflect.apply(r13, r9, [r11]);
              r11 = r11.routableRelayAddresses;
              r13 = Reflect.apply(r11, r9, [r10]);
              r11 = r13.includes;
              r11 = Reflect.apply(r11, r13, [r8]);
              r11 = !r11;
              r12[1] = r11;
              r7 = r7[43];
              r7 = Reflect.apply(r7, r9, [r10, r8]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 481:
              handler = 509;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 500:
              handler = 509;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 509:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 520:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 555; continue; }
              if (r3 === r4) { block = 543; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 543:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 555:
              handler = -1;
              throw r0;
            case 557:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F31659 · ?anon_0_
  function make31659(env) {
    return H.capture(function fn31659(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[14];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1025; continue; }
              r0 = arg2;
              r3 = arg1;
              r15 = r2;
              r7 = 3;
              r5 = 1;
              r14 = 0;
              r13 = void 0;
              r12 = globalThis;
              r11 = env.p;
              r9 = 4;
              r8 = 5;
              if (r15 === r7) { block = 991; continue; }
            case 57:
              handler = 956;
              r2 = r4;
              r1[14] = r4;
              r15 = r1[13];
              if (r14 === r15) { block = 545; continue; }
              if (r5 === r15) { block = 510; continue; }
              if (r4 === r15) { block = 442; continue; }
              if (r7 === r15) { block = 260; continue; }
              if (r9 === r15) { block = 155; continue; }
              if (r3 === r5) { block = 146; continue; }
              if (r3 === r4) { block = 127; continue; }
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 127:
              handler = 956;
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 146:
              handler = 956;
              r2 = r7;
              r1[14] = r7;
              throw r0;
            case 155:
              handler = 956;
              if (r3 === r5) { block = 251; continue; }
              if (r3 === r4) { block = 232; continue; }
              r15 = r1[9];
              r15[6] = r0;
              r16 = r15[6];
              if (r16) { block = 209; continue; }
              r17 = r15[4];
              r1[13] = r8;
              r2 = r5;
              r1[14] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 209:
              handler = 956;
              r16 = r15[6];
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r16;
              return r15;
            case 232:
              handler = 956;
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 251:
              handler = 956;
              r2 = r7;
              r1[14] = r7;
              throw r0;
            case 260:
              handler = 956;
              if (r3 === r5) { block = 433; continue; }
              if (r3 === r4) { block = 414; continue; }
              r15 = r1[9];
              r15[5] = r0;
              r16 = r15[5];
              if (r16) { block = 391; continue; }
              r16 = r1[10];
              r18 = H.globalValue("Promise");
              r17 = r18.race;
              r21 = r16[55];
              r20 = r15[3];
              r19 = r15[0];
              r16 = r15[1];
              r19 = Reflect.apply(r21, r13, [r20, r19, r16]);
              r16 = [];
              r16[0] = r19;
              r21 = r15[4];
              r20 = r21.then;
              r19 = make36458(r13);
              r19 = Reflect.apply(r20, r21, [r19]);
              r16[1] = r19;
              r17 = Reflect.apply(r17, r18, [r16]);
              r1[13] = r9;
              r2 = r5;
              r1[14] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 391:
              handler = 956;
              r16 = r15[5];
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r16;
              return r15;
            case 414:
              handler = 956;
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 433:
              handler = 956;
              r2 = r7;
              r1[14] = r7;
              throw r0;
            case 442:
              handler = 956;
              if (r3 === r5) { block = 501; continue; }
              if (r3 === r4) { block = 482; continue; }
              r16 = null;
              if (!r0) { block = 463; continue; }
              r15 = r1[9];
              r16 = r15[2];
            case 463:
              handler = 956;
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r16;
              return r15;
            case 482:
              handler = 956;
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 501:
              handler = 956;
              r2 = r7;
              r1[14] = r7;
              throw r0;
            case 510:
              handler = 956;
              r15 = r1[11];
              r6 = r15;
              r1[12] = r14;
              r1[7] = r15;
              r15 = r1[5];
              if (r15) { block = 539; continue; }
              r15 = r1[3];
              H.close(r15, true);
            case 539:
              handler = 956;
              r15 = r1[7];
              throw r15;
            case 545:
              handler = 956;
              if (r3 === r5) { block = 947; continue; }
              if (r3 === r4) { block = 928; continue; }
              r1[10] = r11;
              r15 = H.scope(r11);
              r1[9] = r15;
              r19 = r1[0];
              r18 = r1[1];
              r15[0] = r18;
              r17 = r1[2];
              r15[1] = r17;
              r15[2] = r13;
              r15[3] = r13;
              r15[4] = r13;
              r15[5] = r13;
              r15[6] = r13;
              r16 = r19.length;
              if (r16 === r14) { block = 913; continue; }
              r1[4] = r19;
              r16 = r19;
              r20 = H.begin(r16);
              r1[4] = r16;
              r1[3] = r20;
              r1[5] = r13;
              r1[6] = r13;
              r19 = r20;
              step = H.next(r19); if (step) { r16 = step.value; } else { r19 = r16 = void 0; };
              r1[3] = r19;
              r20 = r19 === r13;
              r1[5] = r20;
              if (r20) { block = 678; continue; }
              r1[6] = r16;
            case 678:
              handler = 956;
              r16 = r1[6];
              r15[2] = r16;
              r19 = [];
              r1[8] = r14;
              if (r20) { block = 750; continue; }
            case 697:
              handler = 956;
              r21 = r1[4];
              r20 = r1[3];
              step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
              r1[3] = r20;
              r20 = r20 === r13;
              r1[5] = r20;
              if (r20) { block = 750; continue; }
              r20 = r1[8];
              r1[12] = r5;
              r19[r20] = r21;
              r1[12] = r14;
              r20 = r20 + r5;
              r1[8] = r20;
              block = 697; continue;
            case 750:
              handler = 956;
              r15[3] = r19;
              r19 = r19.length;
              if (r19 === r14) { block = 875; continue; }
              r19 = r11[31];
              r21 = Reflect.apply(r19, r13, [r16, r18, r17]);
              r20 = r21.then;
              r19 = make36456(r15);
              r21 = Reflect.apply(r20, r21, [r19]);
              r15[4] = r21;
              r20 = H.globalValue("Promise");
              r19 = r20.race;
              r15 = [];
              r15[0] = r21;
              r23 = H.globalValue("Promise");
              r22 = void 0;
              r26 = make36457(r11);
              r27 = r22;
              r21 = Reflect.construct(r23, [r26]);
              r21 = H.isObject(r21) ? r21 : r22;
              r15[1] = r21;
              r19 = Reflect.apply(r19, r20, [r15]);
              r1[13] = r7;
              r2 = r5;
              r1[14] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r19;
              return r15;
            case 875:
              handler = 956;
              r15 = r11[31];
              r16 = Reflect.apply(r15, r13, [r16, r18, r17]);
              r1[13] = r4;
              r2 = r5;
              r1[14] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 913:
              handler = 956;
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              return r15;
            case 928:
              handler = 956;
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 947:
              handler = 956;
              r2 = r7;
              r1[14] = r7;
              throw r0;
            case 956:
              handler = -1;
              r15 = caught;
              r6 = r15;
              r1[11] = r15;
              r15 = r1[12];
              if (r14 === r15) { block = 982; continue; }
              r1[13] = r5;
              block = 57; continue;
            case 982:
              handler = -1;
              r2 = r7;
              r1[14] = r7;
              throw r6;
            case 991:
              handler = -1;
              if (r3 === r5) { block = 1023; continue; }
              if (r3 === r4) { block = 1011; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1011:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1023:
              handler = -1;
              throw r0;
            case 1025:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[14] = r0;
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

  // F31660 · ?anon_0_
  function make31660(env) {
    return H.capture(function fn31660(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[14];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 975; continue; }
              r0 = arg2;
              r3 = arg1;
              r15 = r2;
              r7 = 3;
              r5 = 1;
              r14 = 0;
              r13 = void 0;
              r12 = globalThis;
              r11 = env.p;
              r9 = 4;
              r8 = 5;
              if (r15 === r7) { block = 941; continue; }
            case 57:
              handler = 906;
              r2 = r4;
              r1[14] = r4;
              r15 = r1[13];
              if (r14 === r15) { block = 495; continue; }
              if (r5 === r15) { block = 460; continue; }
              if (r4 === r15) { block = 392; continue; }
              if (r7 === r15) { block = 264; continue; }
              if (r9 === r15) { block = 189; continue; }
              if (r3 === r5) { block = 180; continue; }
              if (r3 === r4) { block = 161; continue; }
              r15 = r1[9];
              if (r0) { block = 138; continue; }
              r17 = r15[6];
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r17;
              return r16;
            case 138:
              handler = 906;
              r16 = r15[2];
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r16;
              return r15;
            case 161:
              handler = 906;
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 180:
              handler = 906;
              r2 = r7;
              r1[14] = r7;
              throw r0;
            case 189:
              handler = 906;
              if (r3 === r5) { block = 255; continue; }
              if (r3 === r4) { block = 236; continue; }
              r15 = r1[9];
              r15[6] = r0;
              r16 = r15[4];
              r1[13] = r8;
              r2 = r5;
              r1[14] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 236:
              handler = 906;
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 255:
              handler = 906;
              r2 = r7;
              r1[14] = r7;
              throw r0;
            case 264:
              handler = 906;
              if (r3 === r5) { block = 383; continue; }
              if (r3 === r4) { block = 364; continue; }
              r15 = r1[9];
              r15[5] = r0;
              r16 = r15[5];
              if (r16) { block = 341; continue; }
              r16 = r1[10];
              r19 = r16[55];
              r18 = r15[3];
              r17 = r15[0];
              r16 = r15[1];
              r17 = Reflect.apply(r19, r13, [r18, r17, r16]);
              r1[13] = r9;
              r2 = r5;
              r1[14] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 341:
              handler = 906;
              r16 = r15[5];
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r16;
              return r15;
            case 364:
              handler = 906;
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 383:
              handler = 906;
              r2 = r7;
              r1[14] = r7;
              throw r0;
            case 392:
              handler = 906;
              if (r3 === r5) { block = 451; continue; }
              if (r3 === r4) { block = 432; continue; }
              r16 = null;
              if (!r0) { block = 413; continue; }
              r15 = r1[9];
              r16 = r15[2];
            case 413:
              handler = 906;
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r16;
              return r15;
            case 432:
              handler = 906;
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 451:
              handler = 906;
              r2 = r7;
              r1[14] = r7;
              throw r0;
            case 460:
              handler = 906;
              r15 = r1[11];
              r6 = r15;
              r1[12] = r14;
              r1[7] = r15;
              r15 = r1[5];
              if (r15) { block = 489; continue; }
              r15 = r1[3];
              H.close(r15, true);
            case 489:
              handler = 906;
              r15 = r1[7];
              throw r15;
            case 495:
              handler = 906;
              if (r3 === r5) { block = 897; continue; }
              if (r3 === r4) { block = 878; continue; }
              r1[10] = r11;
              r15 = H.scope(r11);
              r1[9] = r15;
              r19 = r1[0];
              r18 = r1[1];
              r15[0] = r18;
              r17 = r1[2];
              r15[1] = r17;
              r15[2] = r13;
              r15[3] = r13;
              r15[4] = r13;
              r15[5] = r13;
              r15[6] = r13;
              r16 = r19.length;
              if (r16 === r14) { block = 863; continue; }
              r1[4] = r19;
              r16 = r19;
              r20 = H.begin(r16);
              r1[4] = r16;
              r1[3] = r20;
              r1[5] = r13;
              r1[6] = r13;
              r19 = r20;
              step = H.next(r19); if (step) { r16 = step.value; } else { r19 = r16 = void 0; };
              r1[3] = r19;
              r20 = r19 === r13;
              r1[5] = r20;
              if (r20) { block = 628; continue; }
              r1[6] = r16;
            case 628:
              handler = 906;
              r16 = r1[6];
              r15[2] = r16;
              r19 = [];
              r1[8] = r14;
              if (r20) { block = 700; continue; }
            case 647:
              handler = 906;
              r21 = r1[4];
              r20 = r1[3];
              step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
              r1[3] = r20;
              r20 = r20 === r13;
              r1[5] = r20;
              if (r20) { block = 700; continue; }
              r20 = r1[8];
              r1[12] = r5;
              r19[r20] = r21;
              r1[12] = r14;
              r20 = r20 + r5;
              r1[8] = r20;
              block = 647; continue;
            case 700:
              handler = 906;
              r15[3] = r19;
              r19 = r19.length;
              if (r19 === r14) { block = 825; continue; }
              r19 = r11[31];
              r22 = Reflect.apply(r19, r13, [r16, r18, r17]);
              r15[4] = r22;
              r20 = H.globalValue("Promise");
              r19 = r20.race;
              r21 = r22.then;
              r15 = make36459(r15);
              r21 = Reflect.apply(r21, r22, [r15]);
              r15 = [];
              r15[0] = r21;
              r23 = H.globalValue("Promise");
              r22 = void 0;
              r26 = make36460(r11);
              r27 = r22;
              r21 = Reflect.construct(r23, [r26]);
              r21 = H.isObject(r21) ? r21 : r22;
              r15[1] = r21;
              r19 = Reflect.apply(r19, r20, [r15]);
              r1[13] = r7;
              r2 = r5;
              r1[14] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r19;
              return r15;
            case 825:
              handler = 906;
              r15 = r11[31];
              r16 = Reflect.apply(r15, r13, [r16, r18, r17]);
              r1[13] = r4;
              r2 = r5;
              r1[14] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 863:
              handler = 906;
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              return r15;
            case 878:
              handler = 906;
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 897:
              handler = 906;
              r2 = r7;
              r1[14] = r7;
              throw r0;
            case 906:
              handler = -1;
              r15 = caught;
              r6 = r15;
              r1[11] = r15;
              r15 = r1[12];
              if (r14 === r15) { block = 932; continue; }
              r1[13] = r5;
              block = 57; continue;
            case 932:
              handler = -1;
              r2 = r7;
              r1[14] = r7;
              throw r6;
            case 941:
              handler = -1;
              if (r3 === r5) { block = 973; continue; }
              if (r3 === r4) { block = 961; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 961:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 973:
              handler = -1;
              throw r0;
            case 975:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[14] = r0;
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

  // F31661 · ?anon_0_
  function make31661(env) {
    return H.capture(function fn31661(arg1, arg2, arg3) {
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
              if (r0 === r4) { block = 243; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 206; continue; }
              handler = 195;
              r2 = r4;
              r1[3] = r4;
              r5 = 1;
              if (r3 === r5) { block = 186; continue; }
              if (r3 === r4) { block = 167; continue; }
              r5 = env.p;
              r5 = H.scope(r5);
              r7 = r1[0];
              r5[0] = r7;
              r8 = r1[1];
              r5[1] = r8;
              r8 = r1[2];
              r5[2] = r8;
              r8 = r7.length;
              r7 = 0;
              if (r8 === r7) { block = 152; continue; }
              r7 = globalThis;
              r8 = H.globalValue("Promise");
              r7 = void 0;
              r9 = make36461(r5);
              r10 = r7;
              r5 = Reflect.construct(r8, [r9]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = H.isObject(r5) ? r5 : r7;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 152:
              handler = 195;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              return r5;
            case 167:
              handler = 195;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 186:
              handler = 195;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 195:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 206:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 241; continue; }
              if (r3 === r4) { block = 229; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 229:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 241:
              handler = -1;
              throw r0;
            case 243:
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

  // F31662 · ?anon_0_
  function make31662(env) {
    return H.capture(function fn31662(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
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
              if (r0 === r4) { block = 740; continue; }
              r0 = arg2;
              r3 = arg1;
              r11 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = void 0;
              r8 = env.p;
              if (r11 === r7) { block = 706; continue; }
            case 49:
              handler = 671;
              r2 = r4;
              r1[11] = r4;
              r11 = r1[10];
              if (r10 === r11) { block = 250; continue; }
              if (r5 === r11) { block = 230; continue; }
              if (r4 === r11) { block = 125; continue; }
              if (r3 === r5) { block = 116; continue; }
              if (!(r3 === r4)) { block = 133; continue; }
              r1[9] = r10;
              r11 = r1[4];
              H.close(r11, false);
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r11 = {value: null, done: true};
              r11.value = r0;
              return r11;
            case 116:
              handler = 671;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 125:
              handler = 671;
              if (r3 === r5) { block = 221; continue; }
              if (r3 === r4) { block = 191; continue; }
            case 133:
              handler = 671;
              r11 = r1[6];
              r11[3] = r0;
              r12 = r11[3];
              if (r12) { block = 157; continue; }
              r1[9] = r10;
              block = 432; continue;
            case 157:
              handler = 671;
              r12 = r11[3];
              r1[9] = r10;
              r11 = r1[4];
              H.close(r11, false);
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r11 = {value: null, done: true};
              r11.value = r12;
              return r11;
            case 191:
              handler = 671;
              r1[9] = r10;
              r11 = r1[4];
              H.close(r11, false);
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r11 = {value: null, done: true};
              r11.value = r0;
              return r11;
            case 221:
              handler = 671;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 230:
              handler = 671;
              r11 = r1[8];
              r6 = r11;
              r1[9] = r10;
              r12 = r1[4];
              H.close(r12, true);
              throw r11;
            case 250:
              handler = 671;
              if (r3 === r5) { block = 662; continue; }
              if (r3 === r4) { block = 643; continue; }
              r1[7] = r8;
              r12 = H.scope(null);
              r1[6] = r12;
              r14 = r1[0];
              r11 = r1[1];
              r13 = r1[2];
              r12[0] = r13;
              r13 = r1[3];
              r12[1] = r13;
              r12[2] = r9;
              r12[3] = r9;
              if (r11) { block = 363; continue; }
              r12 = {list: null, keep: false};
              r11 = r14.lan;
              r12.list = r11;
              r11 = [];
              r11[0] = r12;
              r12 = {list: null, keep: true};
              r13 = r14.wan;
              r12.list = r13;
              r11[1] = r12;
              block = 414; continue;
            case 363:
              handler = 671;
              r13 = {list: null, keep: true};
              r12 = r14.wan;
              r13.list = r12;
              r12 = [];
              r12[0] = r13;
              r13 = {list: null, keep: false};
              r14 = r14.lan;
              r13.list = r14;
              r12[1] = r13;
              r11 = r12;
            case 414:
              handler = 671;
              r1[5] = r11;
              r12 = r11;
              r11 = H.begin(r12);
              r1[5] = r12;
              r1[4] = r11;
            case 432:
              handler = 671;
              r12 = r1[5];
              r11 = r1[4];
              step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
              r1[4] = r11;
              if (r11 === r9) { block = 628; continue; }
              r11 = r1[6];
              r1[9] = r5;
              r11[2] = r12;
              r11 = r11[2];
              r11 = r11.list;
              r11 = r11.length;
              if (r11) { block = 491; continue; }
              r1[9] = r10;
              block = 432; continue;
            case 491:
              handler = 671;
              r11 = r1[6];
              r11 = r11[2];
              r13 = r11.keep;
              r11 = r1[6];
              r12 = r1[7];
              if (r13) { block = 572; continue; }
              r16 = r12[51];
              r13 = r11[2];
              r15 = r13.list;
              r14 = r11[0];
              r13 = r11[1];
              r14 = Reflect.apply(r16, r9, [r15, r14, r13]);
              r1[10] = r4;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 572:
              handler = 671;
              r14 = r12[53];
              r12 = r11[2];
              r13 = r12.list;
              r12 = r11[0];
              r11 = r11[1];
              r12 = Reflect.apply(r14, r9, [r13, r12, r11]);
              r1[10] = r7;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r11 = {value: null, done: false};
              r11.value = r12;
              return r11;
            case 628:
              handler = 671;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r11 = {value: null, done: true};
              return r11;
            case 643:
              handler = 671;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r11 = {value: null, done: true};
              r11.value = r0;
              return r11;
            case 662:
              handler = 671;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 671:
              handler = -1;
              r11 = caught;
              r6 = r11;
              r1[8] = r11;
              r11 = r1[9];
              if (r10 === r11) { block = 697; continue; }
              r1[10] = r5;
              block = 49; continue;
            case 697:
              handler = -1;
              r2 = r7;
              r1[11] = r7;
              throw r6;
            case 706:
              handler = -1;
              if (r3 === r5) { block = 738; continue; }
              if (r3 === r4) { block = 726; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 726:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 738:
              handler = -1;
              throw r0;
            case 740:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[11] = r0;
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

  // F31663 · ?anon_0_
  function make31663(env) {
    return H.capture(function fn31663(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, step;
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
              if (r0 === r4) { block = 4174; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r27 = r2;
              r7 = 3;
              r26 = 7;
              r25 = 0;
              r24 = void 0;
              r5 = 1;
              r23 = env.p;
              r22 = "lan";
              r21 = globalThis;
              r20 = null;
              r19 = 9;
              r18 = "ipv6";
              r17 = 8;
              r16 = 5;
              r15 = "relay";
              r14 = false;
              r13 = 4;
              r12 = true;
              r11 = "direct";
              r10 = "foreign";
              r9 = "ok";
              r8 = 6;
              if (r27 === r7) { block = 4140; continue; }
            case 99:
              handler = 4105;
              r2 = r4;
              r1[11] = r4;
              r27 = r1[10];
              if (r25 === r27) { block = 3911; continue; }
              if (r5 === r27) { block = 1781; continue; }
              if (r4 === r27) { block = 1739; continue; }
              if (r7 === r27) { block = 1221; continue; }
              if (r13 === r27) { block = 1028; continue; }
              if (r16 === r27) { block = 388; continue; }
              if (r8 === r27) { block = 339; continue; }
              if (r26 === r27) { block = 319; continue; }
              if (r17 === r27) { block = 212; continue; }
              if (r3 === r5) { block = 203; continue; }
              r29 = r0;
              if (!(r3 === r4)) { block = 2981; continue; }
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r27 = {value: null, done: true};
              r27.value = r0;
              return r27;
            case 203:
              handler = 4105;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 212:
              handler = 4105;
              if (r3 === r5) { block = 310; continue; }
              if (r3 === r4) { block = 280; continue; }
              r31 = r1[6];
              r31[22] = r0;
              r27 = r31[22];
              if (!r27) { block = 271; continue; }
              r30 = r31[19];
              r28 = r30.push;
              r27 = {url: null, base: null};
              r32 = r31[20];
              r27.url = r32;
              r31 = r31[22];
              r27.base = r31;
              r27 = Reflect.apply(r28, r30, [r27]);
            case 271:
              handler = 4105;
              r1[9] = r25;
              block = 2805; continue;
            case 280:
              handler = 4105;
              r1[9] = r25;
              r27 = r1[2];
              H.close(r27, false);
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r27 = {value: null, done: true};
              r27.value = r0;
              return r27;
            case 310:
              handler = 4105;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 319:
              handler = 4105;
              r27 = r1[8];
              r6 = r27;
              r1[9] = r25;
              r28 = r1[2];
              H.close(r28, true);
              throw r27;
            case 339:
              handler = 4105;
              if (r3 === r5) { block = 379; continue; }
              if (r3 === r4) { block = 360; continue; }
              r27 = r1[6];
              r27[13] = r0;
              block = 829; continue;
            case 360:
              handler = 4105;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r27 = {value: null, done: true};
              r27.value = r0;
              return r27;
            case 379:
              handler = 4105;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 388:
              handler = 4105;
              if (r3 === r5) { block = 1019; continue; }
              if (r3 === r4) { block = 1000; continue; }
              r27 = r1[6];
              r27[17] = r0;
              r27 = r27[4];
              r28 = Reflect.apply(r27, r24, []);
              r27 = r1[6];
              if (r28) { block = 458; continue; }
              r30 = {url: null, candidates: null};
              r28 = r27[10];
              r30.candidates = r28;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r28 = {value: null, done: true};
              r28.value = r30;
              return r28;
            case 458:
              handler = 4105;
              r28 = r27[7];
              if (r28) { block = 700; continue; }
              r27 = r27[17];
              r27 = r27.lanCandidates;
              r27 = r27.length;
              if (!r27) { block = 700; continue; }
              r28 = r1[6];
              r27 = r1[7];
              r30 = r28[10];
              r28[18] = r30;
              r31 = r28[9];
              r32 = r27[0];
              r30 = r27[1];
              r30 = r30[15];
              r30 = Reflect.apply(r32, r24, [r30]);
              r34 = r30.mergeAddressCandidates;
              r30 = r28[17];
              r33 = r30.lanCandidates;
              r32 = r28[18];
              r30 = r28[0];
              r35 = r30.lanManualBaseUrl;
              r30 = [];
              r30[0] = r35;
              r35 = r28[0];
              r35 = r35.lanBaseUrl;
              r30[1] = r35;
              r30 = Reflect.apply(r34, r24, [r33, r32, r30]);
              r30 = Reflect.apply(r31, r24, [r30]);
              r28[10] = r30;
              r32 = r27[57];
              r30 = r27[0];
              r27 = r27[1];
              r27 = r27[14];
              r27 = Reflect.apply(r30, r24, [r27]);
              r30 = r27.splitDirectCandidates;
              r33 = r28[10];
              r31 = r33.filter;
              r27 = make36466(r28);
              r27 = Reflect.apply(r31, r33, [r27]);
              r40 = Reflect.apply(r30, r24, [r27]);
              r27 = r28[1];
              r27 = r27.preferWan;
              r38 = r28[5];
              r37 = r28[3];
              r39 = r27 === r12;
              r41 = void 0;
              r28 = Reflect.apply(r32, r41, [r40, r39, r38, r37]);
              r1[10] = r8;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r27 = {value: null, done: false};
              r27.value = r28;
              return r27;
            case 700:
              handler = 4105;
              r27 = r1[6];
              r28 = r27[7];
              if (!r28) { block = 829; continue; }
              r27 = r27[17];
              r27 = r27.lanCandidates;
              r27 = r27.length;
              if (!r27) { block = 829; continue; }
              r33 = r1[6];
              r27 = r1[7];
              r28 = r33[0];
              r30 = r27[0];
              r27 = r27[1];
              r27 = r27[15];
              r27 = Reflect.apply(r30, r24, [r27]);
              r32 = r27.mergeAddressCandidates;
              r27 = r33[17];
              r31 = r27.lanCandidates;
              r27 = r33[0];
              r30 = r27.lanCandidates;
              r27 = r33[0];
              r34 = r27.lanManualBaseUrl;
              r27 = [];
              r27[0] = r34;
              r33 = r33[0];
              r33 = r33.lanBaseUrl;
              r27[1] = r33;
              r27 = Reflect.apply(r32, r24, [r31, r30, r27]);
              r28.lanCandidates = r27;
            case 829:
              handler = 4105;
              r27 = r1[6];
              r27 = r27[4];
              r28 = Reflect.apply(r27, r24, []);
              r27 = r1[6];
              if (r28) { block = 881; continue; }
              r30 = {url: null, candidates: null};
              r28 = r27[10];
              r30.candidates = r28;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r28 = {value: null, done: true};
              r28.value = r30;
              return r28;
            case 881:
              handler = 4105;
              r28 = r1[7];
              r31 = r27[14];
              r30 = r27[17];
              r30 = r30.ipv6Candidates;
              r30 = Reflect.apply(r31, r24, [r30]);
              r31 = r28[0];
              r30 = r28[1];
              r30 = r30[15];
              r30 = Reflect.apply(r31, r24, [r30]);
              r32 = r30.applyReportedRelayAddress;
              r31 = r27[0];
              r30 = r27[17];
              r30 = Reflect.apply(r32, r24, [r31, r30]);
              r32 = r28[49];
              r31 = r27[0];
              r30 = r27[17];
              r30 = Reflect.apply(r32, r24, [r31, r30]);
              r32 = r28[47];
              r31 = r27[0];
              r30 = r27[17];
              r30 = Reflect.apply(r32, r24, [r31, r30]);
              r30 = r28[48];
              r28 = r27[0];
              r27 = r27[17];
              r27 = Reflect.apply(r30, r24, [r28, r27]);
              block = 2726; continue;
            case 1000:
              handler = 4105;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r27 = {value: null, done: true};
              r27.value = r0;
              return r27;
            case 1019:
              handler = 4105;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 1028:
              handler = 4105;
              if (r3 === r5) { block = 1212; continue; }
              if (r3 === r4) { block = 1193; continue; }
              r27 = r1[6];
              r27[13] = r0;
              r27 = r27[4];
              r27 = Reflect.apply(r27, r24, []);
              r28 = r1[6];
              if (r27) { block = 1098; continue; }
              r30 = {url: null, candidates: null};
              r27 = r28[10];
              r30.candidates = r27;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r27 = {value: null, done: true};
              r27.value = r30;
              return r27;
            case 1098:
              handler = 4105;
              r27 = r28[13];
              if (!r27) { block = 2609; continue; }
              r27 = r1[7];
              r30 = r27[0];
              r27 = r27[1];
              r27 = r27[15];
              r27 = Reflect.apply(r30, r24, [r27]);
              r32 = r27.mergeAddressCandidates;
              r27 = r28[13];
              r31 = [];
              r31[0] = r27;
              r30 = r28[10];
              r27 = r28[0];
              r33 = r27.lanManualBaseUrl;
              r27 = [];
              r27[0] = r33;
              r33 = r28[13];
              r27[1] = r33;
              r27 = Reflect.apply(r32, r24, [r31, r30, r27]);
              r28[10] = r27;
              block = 2609; continue;
            case 1193:
              handler = 4105;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r27 = {value: null, done: true};
              r27.value = r0;
              return r27;
            case 1212:
              handler = 4105;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 1221:
              handler = 4105;
              if (r3 === r5) { block = 1730; continue; }
              if (r3 === r4) { block = 1711; continue; }
              r27 = r1[6];
              r27[15] = r0;
              r27 = r27[4];
              r28 = Reflect.apply(r27, r24, []);
              r27 = r1[6];
              if (r28) { block = 1291; continue; }
              r30 = {url: null, candidates: null};
              r28 = r27[10];
              r30.candidates = r28;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r28 = {value: null, done: true};
              r28.value = r30;
              return r28;
            case 1291:
              handler = 4105;
              r27 = r27[15];
              r27 = r27.identity;
              if (!(r27 === r9)) { block = 1544; continue; }
              r27 = r1[6];
              r28 = r1[7];
              r31 = r28[0];
              r30 = r28[1];
              r30 = r30[15];
              r30 = Reflect.apply(r31, r24, [r30]);
              r32 = r30.applyReportedRelayAddress;
              r31 = r27[0];
              r30 = r27[15];
              r30 = Reflect.apply(r32, r24, [r31, r30]);
              r31 = r28[49];
              r30 = r27[0];
              r28 = r27[15];
              r28 = Reflect.apply(r31, r24, [r30, r28]);
              r27 = r27[15];
              r27 = r27.lanCandidates;
              r27 = r27.length;
              if (!r27) { block = 1494; continue; }
              r28 = r1[6];
              r27 = r1[7];
              r30 = r28[10];
              r28[16] = r30;
              r30 = r28[9];
              r31 = r27[0];
              r27 = r27[1];
              r27 = r27[15];
              r27 = Reflect.apply(r31, r24, [r27]);
              r33 = r27.mergeAddressCandidates;
              r27 = r28[15];
              r32 = r27.lanCandidates;
              r31 = r28[16];
              r27 = r28[0];
              r34 = r27.lanManualBaseUrl;
              r27 = [];
              r27[0] = r34;
              r34 = r28[0];
              r34 = r34.lanBaseUrl;
              r27[1] = r34;
              r27 = Reflect.apply(r33, r24, [r32, r31, r27]);
              r27 = Reflect.apply(r30, r24, [r27]);
              r28[10] = r27;
            case 1494:
              handler = 4105;
              r27 = r1[6];
              r28 = r1[7];
              r31 = r27[14];
              r30 = r27[15];
              r30 = r30.ipv6Candidates;
              r30 = Reflect.apply(r31, r24, [r30]);
              r30 = r28[47];
              r28 = r27[0];
              r27 = r27[15];
              r27 = Reflect.apply(r30, r24, [r28, r27]);
              block = 2443; continue;
            case 1544:
              handler = 4105;
              r27 = r1[6];
              r27 = r27[15];
              r27 = r27.identity;
              if (!(r27 === r10)) { block = 1698; continue; }
              r27 = r1[6];
              r28 = r1[7];
              r31 = r28[0];
              r30 = r28[1];
              r30 = r30[13];
              r30 = Reflect.apply(r31, r24, [r30]);
              r31 = r30.noteRouteForeign;
              r32 = r28[0];
              r30 = r28[1];
              r30 = r30[7];
              r30 = Reflect.apply(r32, r24, [r30]);
              r32 = r30.urlDialBase;
              r30 = r27[13];
              r30 = Reflect.apply(r32, r24, [r30]);
              r32 = r28[0];
              r28 = r28[1];
              r28 = r28[10];
              r28 = Reflect.apply(r32, r24, [r28]);
              r32 = r28.sessionDeviceId;
              r28 = r27[0];
              r28 = Reflect.apply(r32, r24, [r28]);
              r28 = Reflect.apply(r31, r24, [r30, r28]);
              r28 = r27[0];
              r28 = r28.lanBaseUrl;
              r27 = r27[13];
              if (!(r28 === r27)) { block = 1698; continue; }
              r27 = r1[6];
              r27 = r27[0];
              r27.lanBaseUrl = r24;
            case 1698:
              handler = 4105;
              r27 = r1[6];
              r27[13] = r20;
              block = 2443; continue;
            case 1711:
              handler = 4105;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r27 = {value: null, done: true};
              r27.value = r0;
              return r27;
            case 1730:
              handler = 4105;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 1739:
              handler = 4105;
              if (r3 === r5) { block = 1772; continue; }
              r28 = r0;
              if (!(r3 === r4)) { block = 2368; continue; }
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r27 = {value: null, done: true};
              r27.value = r0;
              return r27;
            case 1772:
              handler = 4105;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 1781:
              handler = 4105;
              if (r3 === r5) { block = 3902; continue; }
              if (r3 === r4) { block = 3883; continue; }
              r27 = r1[6];
              r34 = r1[7];
              r31 = r34[0];
              r30 = r34[1];
              r30 = r30[10];
              r30 = Reflect.apply(r31, r24, [r30]);
              r31 = r30.sessionDeviceId;
              r30 = r27[0];
              r30 = Reflect.apply(r31, r24, [r30]);
              r27[2] = r30;
              r31 = r34[0];
              r30 = r34[1];
              r30 = r30[11];
              r30 = Reflect.apply(r31, r24, [r30]);
              r31 = r30.routeFactsGeneration;
              r30 = r27[2];
              r30 = Reflect.apply(r31, r24, [r30]);
              r27[3] = r30;
              r30 = make36462(r27);
              r27[4] = r30;
              r30 = {};
              r39 = r27[0];
              r40 = r30;
              r31 = H.spread(r40, r39);
              r27[5] = r30;
              r33 = r34[30];
              r32 = r33.set;
              r31 = r27[5];
              r30 = {generation: null, round: null, at: null};
              r36 = r34[0];
              r35 = r34[1];
              r35 = r35[6];
              r35 = Reflect.apply(r36, r24, [r35]);
              r35 = r35.localNetworkEvidenceGeneration;
              r35 = Reflect.apply(r35, r24, []);
              r30.generation = r35;
              r35 = {};
              r30.round = r35;
              r35 = r34[0];
              r34 = r34[1];
              r34 = r34[6];
              r34 = Reflect.apply(r35, r24, [r34]);
              r34 = r34.localNetworkEvidenceNow;
              r34 = Reflect.apply(r34, r24, []);
              r30.at = r34;
              r30 = Reflect.apply(r32, r33, [r31, r30]);
              r30 = r27[0];
              r30 = r30.channelMode;
              r27[6] = r30;
              r27 = r27[1];
              r27 = r27.skipLan;
              r31 = r27 === r12;
              if (r31) { block = 2123; continue; }
              r27 = r1[6];
              r30 = r1[7];
              r32 = r30[0];
              r30 = r30[1];
              r30 = r30[17];
              r30 = Reflect.apply(r32, r24, [r30]);
              r30 = r30.discoveryAllowed;
              r27 = r27[6];
              r30 = Reflect.apply(r30, r24, [r27, r22]);
              r27 = !r30;
              if (r30) { block = 2120; continue; }
              r30 = r1[6];
              r32 = r1[7];
              r33 = r32[0];
              r32 = r32[1];
              r32 = r32[17];
              r32 = Reflect.apply(r33, r24, [r32]);
              r32 = r32.discoveryAllowed;
              r30 = r30[6];
              r30 = Reflect.apply(r32, r24, [r30, r11]);
              r27 = !r30;
            case 2120:
              handler = 4105;
              r31 = r27;
            case 2123:
              handler = 4105;
              r27 = r1[6];
              r30 = r1[7];
              r27[7] = r31;
              r31 = r30[0];
              r30 = r30[1];
              r30 = r30[16];
              r30 = Reflect.apply(r31, r24, [r30]);
              r31 = r30.ipv6ChannelAllowed;
              r30 = r27[6];
              r30 = Reflect.apply(r31, r24, [r30]);
              r27[8] = r30;
              r30 = make36463(r27);
              r27[9] = r30;
              r27 = r27[7];
              if (r27) { block = 2219; continue; }
              r27 = r1[6];
              r31 = r1[7];
              r30 = r27[9];
              r31 = r31[36];
              r27 = r27[0];
              r27 = Reflect.apply(r31, r24, [r27]);
              r31 = Reflect.apply(r30, r24, [r27]);
              block = 2223; continue;
            case 2219:
              handler = 4105;
              r31 = [];
            case 2223:
              handler = 4105;
              r27 = r1[6];
              r30 = r1[7];
              r27[10] = r31;
              r31 = r30[40];
              r30 = r27[0];
              r30 = Reflect.apply(r31, r24, [r30]);
              r27[11] = r30;
              r30 = [];
              r27[12] = r30;
              r27 = r27[7];
              r28 = null;
              if (r27) { block = 2368; continue; }
              r30 = r1[6];
              r27 = r1[7];
              r33 = r27[57];
              r31 = r27[0];
              r27 = r27[1];
              r27 = r27[14];
              r27 = Reflect.apply(r31, r24, [r27]);
              r31 = r27.splitDirectCandidates;
              r27 = r30[10];
              r40 = Reflect.apply(r31, r24, [r27]);
              r27 = r30[1];
              r27 = r27.preferWan;
              r38 = r30[5];
              r37 = r30[3];
              r39 = r27 === r12;
              r41 = void 0;
              r30 = Reflect.apply(r33, r41, [r40, r39, r38, r37]);
              r1[10] = r4;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r27 = {value: null, done: false};
              r27.value = r30;
              return r27;
            case 2368:
              handler = 4105;
              r27 = r1[6];
              r27[13] = r28;
              r27 = r27[4];
              r28 = Reflect.apply(r27, r24, []);
              r27 = r1[6];
              if (r28) { block = 2424; continue; }
              r30 = {url: null, candidates: null};
              r28 = r27[10];
              r30.candidates = r28;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r28 = {value: null, done: true};
              r28.value = r30;
              return r28;
            case 2424:
              handler = 4105;
              r28 = make36464(r27);
              r27[14] = r28;
              r28 = r27[13];
              if (r28) { block = 3806; continue; }
            case 2443:
              handler = 4105;
              r28 = r1[6];
              r30 = r28[13];
              if (r30) { block = 2609; continue; }
              r30 = r28[7];
              if (r30) { block = 2609; continue; }
              r28 = r28[1];
              r28 = r28.skipInternalLan;
              if (r28) { block = 2609; continue; }
              r28 = r1[6];
              r30 = r1[7];
              r31 = r30[0];
              r30 = r30[1];
              r30 = r30[17];
              r30 = Reflect.apply(r31, r24, [r30]);
              r30 = r30.discoveryAllowed;
              r28 = r28[6];
              r28 = Reflect.apply(r30, r24, [r28, r22]);
              if (!r28) { block = 2609; continue; }
              r28 = r1[6];
              r30 = r1[7];
              r31 = r30[0];
              r30 = r30[1];
              r30 = r30[21];
              r30 = Reflect.apply(r31, r24, [r30]);
              r31 = r30.rediscoverPairedLan;
              r30 = r28[0];
              r30 = r30.instanceId;
              r28 = make36465(r28);
              r28 = Reflect.apply(r28, r24, []);
              r30 = Reflect.apply(r31, r24, [r30, r28]);
              r1[10] = r13;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r28 = {value: null, done: false};
              r28.value = r30;
              return r28;
            case 2609:
              handler = 4105;
              r28 = r1[6];
              r30 = r28[13];
              if (r30) { block = 2726; continue; }
              r28 = r28[1];
              r28 = r28.refreshFromRelay;
              if (r28 === r14) { block = 2726; continue; }
              r28 = r1[6];
              r30 = r1[7];
              r31 = r30[0];
              r30 = r30[1];
              r30 = r30[17];
              r30 = Reflect.apply(r31, r24, [r30]);
              r30 = r30.discoveryAllowed;
              r28 = r28[6];
              r28 = Reflect.apply(r30, r24, [r28, r15]);
              if (!r28) { block = 2726; continue; }
              r28 = r1[6];
              r30 = r1[7];
              r30 = r30[45];
              r28 = r28[0];
              r30 = Reflect.apply(r30, r24, [r28]);
              r1[10] = r16;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r28 = {value: null, done: false};
              r28.value = r30;
              return r28;
            case 2726:
              handler = 4105;
              r28 = r1[6];
              r28 = r28[13];
              if (r28) { block = 3443; continue; }
              r28 = r1[7];
              r28 = r28[37];
              r28 = Reflect.apply(r28, r24, []);
              r28 = r1[6];
              r28 = r28[11];
              r28 = r28.length;
              if (!r28) { block = 3443; continue; }
              r28 = r1[6];
              r30 = [];
              r28[19] = r30;
              r28 = r28[11];
              r1[3] = r28;
              r30 = r28;
              r28 = H.begin(r30);
              r1[3] = r30;
              r1[2] = r28;
            case 2805:
              handler = 4105;
              r30 = r1[3];
              r28 = r1[2];
              step = H.next(r28); if (step) { r31 = step.value; } else { r28 = r31 = void 0; };
              r1[2] = r28;
              if (r28 === r24) { block = 2960; continue; }
              r28 = r1[6];
              r30 = r1[7];
              r1[9] = r5;
              r28[20] = r31;
              r31 = r30[0];
              r30 = r30[1];
              r30 = r30[7];
              r30 = Reflect.apply(r31, r24, [r30]);
              r31 = r30.parseUrlTarget;
              r30 = r28[20];
              r30 = Reflect.apply(r31, r24, [r30]);
              r28[21] = r30;
              r28 = r28[21];
              if (r28) { block = 2893; continue; }
              r1[9] = r25;
              block = 2805; continue;
            case 2893:
              handler = 4105;
              r28 = r1[6];
              r30 = r1[7];
              r31 = r30[0];
              r30 = r30[1];
              r30 = r30[7];
              r30 = Reflect.apply(r31, r24, [r30]);
              r30 = r30.tcpChannelBase;
              r28 = r28[21];
              r30 = Reflect.apply(r30, r24, [r28]);
              r1[10] = r17;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r28 = {value: null, done: false};
              r28.value = r30;
              return r28;
            case 2960:
              handler = 4105;
              r28 = r1[6];
              r28 = r28[19];
              r28 = r28.length;
              r29 = null;
              if (r28) { block = 3370; continue; }
            case 2981:
              handler = 4105;
              r28 = r1[6];
              r28[23] = r29;
              r28 = r28[4];
              r29 = Reflect.apply(r28, r24, []);
              r28 = r1[6];
              if (r29) { block = 3037; continue; }
              r30 = {url: null, candidates: null};
              r29 = r28[10];
              r30.candidates = r29;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r29 = {value: null, done: true};
              r29.value = r30;
              return r29;
            case 3037:
              handler = 4105;
              r29 = r28[23];
              if (!r29) { block = 3443; continue; }
              r29 = r1[7];
              r31 = r28[0];
              r30 = r28[23];
              r31.ipv6BaseUrl = r30;
              r30 = r28[0];
              r31 = r29[0];
              r29 = r29[1];
              r29 = r29[15];
              r29 = Reflect.apply(r31, r24, [r29]);
              r33 = r29.mergeAddressCandidates;
              r32 = r28[12];
              r31 = r28[11];
              r34 = r28[19];
              r29 = r34.find;
              r28 = make36468(r28);
              r28 = Reflect.apply(r29, r34, [r28]);
              r29 = r28 == r20;
              r34 = void 0;
              if (r29) { block = 3133; continue; }
              r34 = r28.url;
            case 3133:
              handler = 4105;
              r28 = r1[6];
              r29 = [];
              r29[0] = r34;
              r29 = Reflect.apply(r33, r24, [r32, r31, r29]);
              r30.ipv6Candidates = r29;
              r29 = r28[0];
              r29.connectionChannel = r18;
              r30 = r28[0];
              r31 = H.globalValue("Date");
              r29 = r31.now;
              r29 = Reflect.apply(r29, r31, []);
              r30.connectionCheckedAt = r29;
              r29 = r28[0];
              r29.connectionLatencyMs = r24;
              r28 = r28[10];
              r28 = r28.length;
              if (!r28) { block = 3333; continue; }
              r33 = r1[6];
              r28 = r1[7];
              r29 = r33[0];
              r30 = r28[0];
              r28 = r28[1];
              r28 = r28[15];
              r28 = Reflect.apply(r30, r24, [r28]);
              r32 = r28.mergeAddressCandidates;
              r31 = r33[10];
              r28 = r33[0];
              r30 = r28.lanCandidates;
              r28 = r33[0];
              r34 = r28.lanManualBaseUrl;
              r28 = [];
              r28[0] = r34;
              r33 = r33[13];
              r1[4] = r33;
              if (!(r33 == r20)) { block = 3312; continue; }
              r33 = r1[6];
              r33 = r33[0];
              r33 = r33.lanBaseUrl;
              r1[4] = r33;
            case 3312:
              handler = 4105;
              r33 = r1[4];
              r28[1] = r33;
              r28 = Reflect.apply(r32, r24, [r31, r30, r28]);
              r29.lanCandidates = r28;
            case 3333:
              handler = 4105;
              r28 = r1[6];
              r29 = {url: null, candidates: null};
              r28 = r28[10];
              r29.candidates = r28;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r28 = {value: null, done: true};
              r28.value = r29;
              return r28;
            case 3370:
              handler = 4105;
              r28 = r1[6];
              r29 = r1[7];
              r31 = r29[53];
              r32 = r28[19];
              r30 = r32.map;
              r29 = make36467(r24);
              r30 = Reflect.apply(r30, r32, [r29]);
              r29 = r28[5];
              r28 = r28[3];
              r29 = Reflect.apply(r31, r24, [r30, r29, r28]);
              r1[10] = r19;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r28 = {value: null, done: false};
              r28.value = r29;
              return r28;
            case 3443:
              handler = 4105;
              r28 = r1[6];
              r28 = r28[10];
              r28 = r28.length;
              if (!r28) { block = 3577; continue; }
              r33 = r1[6];
              r28 = r1[7];
              r29 = r33[0];
              r30 = r28[0];
              r28 = r28[1];
              r28 = r28[15];
              r28 = Reflect.apply(r30, r24, [r28]);
              r32 = r28.mergeAddressCandidates;
              r31 = r33[10];
              r28 = r33[0];
              r30 = r28.lanCandidates;
              r28 = r33[0];
              r34 = r28.lanManualBaseUrl;
              r28 = [];
              r28[0] = r34;
              r33 = r33[13];
              r1[5] = r33;
              if (!(r33 == r20)) { block = 3556; continue; }
              r33 = r1[6];
              r33 = r33[0];
              r33 = r33.lanBaseUrl;
              r1[5] = r33;
            case 3556:
              handler = 4105;
              r33 = r1[5];
              r28[1] = r33;
              r28 = Reflect.apply(r32, r24, [r31, r30, r28]);
              r29.lanCandidates = r28;
            case 3577:
              handler = 4105;
              r28 = r1[7];
              r28 = r28[37];
              r28 = Reflect.apply(r28, r24, []);
              r31 = r1[6];
              r28 = r1[7];
              r30 = r28[39];
              r29 = r31[0];
              r39 = r31[11];
              r28 = [];
              r40 = r28;
              r38 = 0;
              r38 = H.append(r40, r39, r38);
              r39 = r31[12];
              r40 = r28;
              r31 = H.append(r40, r39, r38);
              r28 = Reflect.apply(r30, r24, [r29, r28]);
              r28 = r1[6];
              r29 = r28[13];
              if (!r29) { block = 3761; continue; }
              r29 = r1[7];
              r30 = r29[0];
              r29 = r29[1];
              r29 = r29[22];
              r29 = Reflect.apply(r30, r24, [r29]);
              r30 = r29.isLanSlotAddress;
              r29 = r28[0];
              r28 = r28[13];
              r28 = Reflect.apply(r30, r24, [r29, r28]);
              if (!r28) { block = 3712; continue; }
              r28 = r1[6];
              r29 = r28[0];
              r28 = r28[13];
              r29.lanBaseUrl = r28;
            case 3712:
              handler = 4105;
              r28 = r1[6];
              r29 = r28[0];
              r29.connectionChannel = r22;
              r30 = r28[0];
              r31 = H.globalValue("Date");
              r29 = r31.now;
              r29 = Reflect.apply(r29, r31, []);
              r30.connectionCheckedAt = r29;
              r28 = r28[0];
              r28.connectionLatencyMs = r24;
            case 3761:
              handler = 4105;
              r28 = r1[6];
              r29 = {url: null, candidates: null};
              r30 = r28[13];
              r29.url = r30;
              r28 = r28[10];
              r29.candidates = r28;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r28 = {value: null, done: true};
              r28.value = r29;
              return r28;
            case 3806:
              handler = 4105;
              r30 = r1[7];
              r29 = r30[43];
              r28 = r27[0];
              r31 = r30[0];
              r30 = r30[1];
              r30 = r30[7];
              r30 = Reflect.apply(r31, r24, [r30]);
              r30 = r30.urlDialBase;
              r27 = r27[13];
              r27 = Reflect.apply(r30, r24, [r27]);
              r28 = Reflect.apply(r29, r24, [r28, r27]);
              r1[10] = r7;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r27 = {value: null, done: false};
              r27.value = r28;
              return r27;
            case 3883:
              handler = 4105;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r27 = {value: null, done: true};
              r27.value = r0;
              return r27;
            case 3902:
              handler = 4105;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 3911:
              handler = 4105;
              if (r3 === r5) { block = 4096; continue; }
              if (r3 === r4) { block = 4077; continue; }
              r1[7] = r23;
              r27 = H.scope(r23);
              r1[6] = r27;
              r27[1] = r24;
              r28 = r1[0];
              r27[0] = r28;
              r28 = r1[1];
              if (!(r28 === r24)) { block = 3962; continue; }
              r28 = {};
            case 3962:
              handler = 4105;
              r27[1] = r28;
              r27[2] = r24;
              r27[3] = r24;
              r27[4] = r24;
              r27[5] = r24;
              r27[6] = r24;
              r27[7] = r24;
              r27[8] = r24;
              r27[9] = r24;
              r27[10] = r24;
              r27[11] = r24;
              r27[12] = r24;
              r27[13] = r24;
              r27[14] = r24;
              r27[15] = r24;
              r27[16] = r24;
              r27[17] = r24;
              r27[18] = r24;
              r27[19] = r24;
              r27[20] = r24;
              r27[21] = r24;
              r27[22] = r24;
              r27[23] = r24;
              r1[10] = r5;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r27 = {value: void 0, done: false};
              return r27;
            case 4077:
              handler = 4105;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r27 = {value: null, done: true};
              r27.value = r0;
              return r27;
            case 4096:
              handler = 4105;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 4105:
              handler = -1;
              r27 = caught;
              r6 = r27;
              r1[8] = r27;
              r27 = r1[9];
              if (r25 === r27) { block = 4131; continue; }
              r1[10] = r26;
              block = 99; continue;
            case 4131:
              handler = -1;
              r2 = r7;
              r1[11] = r7;
              throw r6;
            case 4140:
              handler = -1;
              if (r3 === r5) { block = 4172; continue; }
              if (r3 === r4) { block = 4160; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 4160:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 4172:
              handler = -1;
              throw r0;
            case 4174:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[11] = r0;
              r40 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r40);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31664 · ?anon_0_
  function make31664(env) {
    return H.capture(function fn31664(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, r67, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[12];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 5760; continue; }
              r0 = arg2;
              r3 = arg1;
              r48 = r2;
              r7 = 3;
              r47 = 5;
              r46 = 7;
              r5 = 1;
              r45 = 0;
              r44 = void 0;
              r43 = 96;
              r42 = globalThis;
              r41 = "svc.pair.expired";
              r40 = "";
              r39 = "svc.pair.lanMissing";
              r38 = "svc.pair.relayMissing";
              r37 = "relay";
              r36 = "lan";
              r35 = env.p;
              r34 = 4;
              r33 = null;
              r32 = false;
              r31 = -1;
              r30 = 6;
              r29 = true;
              r28 = "provider";
              r27 = 32;
              r26 = 8;
              r25 = 12;
              r24 = "svc.pair.tooFast";
              r23 = "svc.pair.relayHostOffline";
              r22 = "svc.pair.approvalUnavailable";
              r21 = "svc.pair.ticketUsed";
              r20 = "svc.pair.rejected";
              r19 = "svc.pair.failedHttp";
              r18 = 410;
              r17 = 404;
              r16 = 403;
              r15 = 401;
              r14 = "transfer-ticket-invalid";
              r13 = "approval-unavailable";
              r12 = 429;
              r11 = "svc.pair.notEncrypted";
              r10 = "svc.pair.failed";
              r9 = "svc.pair.noInstanceId";
              r8 = "svc.pair.noToken";
              if (r48 === r7) { block = 5726; continue; }
            case 197:
              handler = 5678;
              r2 = r4;
              r1[12] = r4;
              r48 = r1[11];
              if (r45 === r48) { block = 4758; continue; }
              if (r5 === r48) { block = 4716; continue; }
              if (r4 === r48) { block = 3431; continue; }
              if (r7 === r48) { block = 3392; continue; }
              if (r34 === r48) { block = 3353; continue; }
              if (r47 === r48) { block = 3333; continue; }
              if (r30 === r48) { block = 3050; continue; }
              if (r46 === r48) { block = 315; continue; }
              if (r3 === r5) { block = 306; continue; }
              if (r3 === r4) { block = 283; continue; }
              r48 = r1[7];
              r48[37] = r0;
              r1[10] = r45;
              block = 319; continue;
            case 283:
              handler = 5678;
              r1[10] = r45;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r48 = {value: null, done: true};
              r48.value = r0;
              return r48;
            case 306:
              handler = 5678;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 315:
              handler = 5678;
              r1[10] = r45;
            case 319:
              handler = 5678;
              r48 = r1[7];
              r48 = r48[35];
              r48 = r48.ok;
              if (!r48) { block = 2608; continue; }
              r48 = r1[7];
              r49 = r48[37];
              if (!r49) { block = 2608; continue; }
              r48 = r48[37];
              r48 = r48.ok;
              if (!(r48 === r29)) { block = 2608; continue; }
              r48 = r1[7];
              r48 = r48[37];
              r48 = r48.sealed;
              if (r48 === r44) { block = 2572; continue; }
              r48 = r1[7];
              r49 = r1[8];
              r50 = r49[0];
              r49 = r49[1];
              r49 = r49[26];
              r49 = Reflect.apply(r50, r44, [r49]);
              r52 = r49.openPairResponse;
              r51 = r48[13];
              r50 = r48[5];
              r49 = r50.trim;
              r50 = Reflect.apply(r49, r50, []);
              r49 = r48[37];
              r49 = Reflect.apply(r52, r44, [r51, r50, r49]);
              r48[37] = r49;
              r48 = r48[37];
              if (!r48) { block = 2355; continue; }
              r48 = r1[7];
              r48 = r48[37];
              r48 = r48.ok;
              if (!(r48 === r29)) { block = 2355; continue; }
              r48 = r1[7];
              r48 = r48[37];
              r48 = r48.token;
              if (!r48) { block = 516; continue; }
              r48 = r1[7];
              r48 = r48[37];
              r48 = r48.cookie;
              if (r48) { block = 552; continue; }
            case 516:
              handler = 5678;
              r48 = r1[7];
              r50 = H.globalValue("Error");
              r48 = r48[1];
              r59 = Reflect.apply(r48, r44, [r8]);
              r49 = void 0;
              r60 = r49;
              r48 = Reflect.construct(r50, [r59]);
              r48 = H.isObject(r48) ? r48 : r49;
              throw r48;
            case 552:
              handler = 5678;
              r48 = r1[7];
              r48 = r48[37];
              r48 = r48.instanceId;
              r49 = r40;
              if (!(typeof r48 === "string")) { block = 598; continue; }
              r48 = r1[7];
              r48 = r48[37];
              r50 = r48.instanceId;
              r48 = r50.trim;
              r49 = Reflect.apply(r48, r50, []);
            case 598:
              handler = 5678;
              r48 = r1[7];
              r48[40] = r49;
              r50 = r48[5];
              r49 = r40;
              if (!(typeof r50 === "string")) { block = 634; continue; }
              r50 = r48[5];
              r48 = r50.trim;
              r49 = Reflect.apply(r48, r50, []);
            case 634:
              handler = 5678;
              r48 = r1[7];
              r48[41] = r49;
              r49 = r48[40];
              if (r49) { block = 653; continue; }
              r49 = r48[41];
            case 653:
              handler = 5678;
              r48[42] = r49;
              r49 = r48[42];
              if (r49) { block = 696; continue; }
              r51 = H.globalValue("Error");
              r49 = r48[1];
              r59 = Reflect.apply(r49, r44, [r9]);
              r50 = void 0;
              r60 = r50;
              r49 = Reflect.construct(r51, [r59]);
              r49 = H.isObject(r49) ? r49 : r50;
              throw r49;
            case 696:
              handler = 5678;
              r49 = r1[8];
              r50 = make36478(r48);
              r50 = Reflect.apply(r50, r44, []);
              r48[43] = r50;
              r50 = r49[27];
              r1[4] = r45;
              r51 = H.globalValue("Array");
              r49 = r51.isArray;
              r48 = r48[0];
              r48 = r48.lanUrls;
              r48 = Reflect.apply(r49, r51, [r48]);
              if (r48) { block = 756; continue; }
              r53 = [];
              block = 770; continue;
            case 756:
              handler = 5678;
              r48 = r1[7];
              r48 = r48[0];
              r53 = r48.lanUrls;
            case 770:
              handler = 5678;
              r48 = r1[7];
              r51 = r1[8];
              r49 = [];
              r57 = r1[4];
              r59 = r49;
              r58 = r53;
              r52 = H.append(r59, r58, r57);
              r1[4] = r52;
              r53 = r51[33];
              r52 = r48[37];
              r52 = r52.lanUrls;
              r58 = Reflect.apply(r53, r44, [r52]);
              r57 = r1[4];
              r59 = r49;
              r52 = H.append(r59, r58, r57);
              r1[4] = r52;
              r52 = r51[33];
              r51 = r48[37];
              r51 = r51.lanCandidates;
              r58 = Reflect.apply(r52, r44, [r51]);
              r57 = r1[4];
              r59 = r49;
              r51 = H.append(r59, r58, r57);
              r1[4] = r51;
              r51 = Reflect.apply(r50, r44, [r49]);
              r50 = r51.filter;
              r49 = make36479(r48);
              r49 = Reflect.apply(r50, r51, [r49]);
              r48[44] = r49;
              r48 = r48[2];
              r50 = r40;
              if (!r48) { block = 938; continue; }
              r48 = r1[7];
              r49 = r1[8];
              r49 = r49[25];
              r48 = r48[0];
              r51 = r48.lanBaseUrl;
              r48 = r51.trim;
              r48 = Reflect.apply(r48, r51, []);
              r50 = Reflect.apply(r49, r44, [r48]);
            case 938:
              handler = 5678;
              r48 = r1[7];
              r49 = r1[8];
              r48[45] = r50;
              r51 = r49[27];
              r1[5] = r45;
              r50 = H.globalValue("Array");
              r49 = r50.isArray;
              r48 = r48[0];
              r48 = r48.ipv6Candidates;
              r48 = Reflect.apply(r49, r50, [r48]);
              if (r48) { block = 993; continue; }
              r53 = [];
              block = 1007; continue;
            case 993:
              handler = 5678;
              r48 = r1[7];
              r48 = r48[0];
              r53 = r48.ipv6Candidates;
            case 1007:
              handler = 5678;
              r48 = r1[7];
              r49 = r1[8];
              r50 = [];
              r57 = r1[5];
              r59 = r50;
              r58 = r53;
              r52 = H.append(r59, r58, r57);
              r1[5] = r52;
              r53 = r49[33];
              r52 = r48[37];
              r52 = r52.ipv6Candidates;
              r58 = Reflect.apply(r53, r44, [r52]);
              r57 = r1[5];
              r59 = r50;
              r52 = H.append(r59, r58, r57);
              r1[5] = r52;
              r50 = Reflect.apply(r51, r44, [r50]);
              r48[46] = r50;
              r52 = r48[46];
              r51 = r52.some;
              r50 = make36480(r48);
              r50 = Reflect.apply(r51, r52, [r50]);
              r48[47] = r50;
              r50 = r49[0];
              r49 = r49[1];
              r49 = r49[15];
              r49 = Reflect.apply(r50, r44, [r49]);
              r53 = r49.mergeAddressCandidates;
              r52 = r48[44];
              r49 = r48[45];
              r51 = [];
              r51[0] = r49;
              r1[6] = r5;
              r48 = r48[36];
              r48 = r48.mode;
              if (!(r48 === r36)) { block = 1189; continue; }
              r48 = r1[7];
              r49 = r48[47];
              if (r49) { block = 1189; continue; }
              r48 = r48[36];
              r48 = r48.base;
              r55 = [];
              r55[0] = r48;
              block = 1193; continue;
            case 1189:
              handler = 5678;
              r55 = [];
            case 1193:
              handler = 5678;
              r49 = [];
              r50 = r1[7];
              r48 = r1[8];
              r57 = r1[6];
              r59 = r51;
              r58 = r55;
              r54 = H.append(r59, r58, r57);
              r1[6] = r54;
              r49 = Reflect.apply(r53, r44, [r52, r49, r51]);
              r50[48] = r49;
              r48 = r48[37];
              r48 = Reflect.apply(r48, r44, []);
              r48 = r1[7];
              r49 = r48[46];
              r48[49] = r49;
              r50 = {mode: null, baseUrl: null};
              r49 = r48[36];
              r49 = r49.mode;
              r50.mode = r49;
              r49 = r48[36];
              r49 = r49.base;
              r50.baseUrl = r49;
              r48 = r48[45];
              r51 = r1[7];
              if (r48) { block = 1346; continue; }
              r48 = r51[36];
              r48 = r48.mode;
              if (!(r48 === r36)) { block = 1342; continue; }
              r48 = r1[7];
              r49 = r48[47];
              if (r49) { block = 1342; continue; }
              r49 = {lanBaseUrl: null};
              r48 = r48[36];
              r48 = r48.base;
              r49.lanBaseUrl = r48;
              block = 1344; continue;
            case 1342:
              handler = 5678;
              r49 = {};
            case 1344:
              handler = 5678;
              block = 1363; continue;
            case 1346:
              handler = 5678;
              r48 = {lanBaseUrl: null};
              r51 = r51[45];
              r48.lanBaseUrl = r51;
              r49 = r48;
            case 1363:
              handler = 5678;
              r48 = r1[7];
              r59 = r50;
              r58 = r49;
              r49 = H.spread(r59, r58);
              r49 = make36481(r48);
              r58 = Reflect.apply(r49, r44, []);
              r59 = r50;
              r49 = H.spread(r59, r58);
              r48 = r48[43];
              if (r48) { block = 1404; continue; }
              r49 = {};
              block = 1425; continue;
            case 1404:
              handler = 5678;
              r51 = r1[7];
              r48 = {lanManualBaseUrl: null};
              r51 = r51[43];
              r48.lanManualBaseUrl = r51;
              r49 = r48;
            case 1425:
              handler = 5678;
              r48 = r1[7];
              r59 = r50;
              r58 = r49;
              r49 = H.spread(r59, r58);
              r48 = r48[48];
              r48 = r48.length;
              if (r48) { block = 1455; continue; }
              r49 = {};
              block = 1476; continue;
            case 1455:
              handler = 5678;
              r51 = r1[7];
              r48 = {lanCandidates: null};
              r51 = r51[48];
              r48.lanCandidates = r51;
              r49 = r48;
            case 1476:
              handler = 5678;
              r48 = r1[7];
              r59 = r50;
              r58 = r49;
              r49 = H.spread(r59, r58);
              r48 = r48[49];
              r48 = r48.length;
              if (r48) { block = 1506; continue; }
              r49 = {};
              block = 1559; continue;
            case 1506:
              handler = 5678;
              r51 = r1[7];
              r52 = r1[8];
              r48 = {ipv6Candidates: null};
              r53 = r52[0];
              r52 = r52[1];
              r52 = r52[15];
              r52 = Reflect.apply(r53, r44, [r52]);
              r52 = r52.mergeAddressCandidates;
              r51 = r51[49];
              r51 = Reflect.apply(r52, r44, [r51]);
              r48.ipv6Candidates = r51;
              r49 = r48;
            case 1559:
              handler = 5678;
              r48 = r1[7];
              r59 = r50;
              r58 = r49;
              r49 = H.spread(r59, r58);
              r51 = H.globalValue("Array");
              r49 = r51.isArray;
              r48 = r48[0];
              r48 = r48.customRoutes;
              r48 = Reflect.apply(r49, r51, [r48]);
              if (!r48) { block = 1624; continue; }
              r48 = r1[7];
              r48 = r48[0];
              r48 = r48.customRoutes;
              r48 = r48.length;
              if (r48) { block = 1628; continue; }
            case 1624:
              handler = 5678;
              r49 = {};
              block = 1670; continue;
            case 1628:
              handler = 5678;
              r51 = r1[7];
              r48 = {customRoutes: null};
              r51 = r51[0];
              r53 = r51.customRoutes;
              r52 = r53.map;
              r51 = make36482(r44);
              r51 = Reflect.apply(r52, r53, [r51]);
              r48.customRoutes = r51;
              r49 = r48;
            case 1670:
              handler = 5678;
              r48 = r1[7];
              r59 = r50;
              r58 = r49;
              r49 = H.spread(r59, r58);
              r48 = r48[36];
              r48 = r48.mode;
              if (r48 === r37) { block = 1701; continue; }
              r49 = {};
              block = 1727; continue;
            case 1701:
              handler = 5678;
              r51 = r1[7];
              r48 = {connectedRelayUrl: null};
              r51 = r51[36];
              r51 = r51.base;
              r48.connectedRelayUrl = r51;
              r49 = r48;
            case 1727:
              handler = 5678;
              r48 = r1[7];
              r59 = r50;
              r58 = r49;
              r49 = H.spread(r59, r58);
              r49 = make36483(r48);
              r58 = Reflect.apply(r49, r44, []);
              r59 = r50;
              r49 = H.spread(r59, r58);
              r49 = r48[42];
              H.own(r50, "instanceId", r49);
              r51 = H.globalValue("String");
              r49 = r48[37];
              r49 = r49.token;
              r49 = Reflect.apply(r51, r44, [r49]);
              H.own(r50, "token", r49);
              r51 = H.globalValue("String");
              r49 = r48[37];
              r49 = r49.cookie;
              r49 = Reflect.apply(r51, r44, [r49]);
              H.own(r50, "cookie", r49);
              r49 = r48[7];
              H.own(r50, "name", r49);
              r49 = r48[6];
              H.own(r50, "deviceId", r49);
              r48 = r48[37];
              r48 = r48.hostPlatform;
              if (!(typeof r48 === "string")) { block = 1876; continue; }
              r48 = r1[7];
              r48 = r48[37];
              r48 = r48.hostPlatform;
              if (r48) { block = 1880; continue; }
            case 1876:
              handler = 5678;
              r49 = {};
              block = 1907; continue;
            case 1880:
              handler = 5678;
              r51 = r1[7];
              r48 = {hostPlatform: null};
              r51 = r51[37];
              r51 = r51.hostPlatform;
              r48.hostPlatform = r51;
              r49 = r48;
            case 1907:
              handler = 5678;
              r48 = r1[7];
              r59 = r50;
              r58 = r49;
              r49 = H.spread(r59, r58);
              r48 = r48[37];
              r48 = r48.deviceCredential;
              if (!(typeof r48 === "string")) { block = 1956; continue; }
              r48 = r1[7];
              r48 = r48[37];
              r48 = r48.deviceCredential;
              if (r48) { block = 1960; continue; }
            case 1956:
              handler = 5678;
              r49 = {};
              block = 1987; continue;
            case 1960:
              handler = 5678;
              r51 = r1[7];
              r48 = {deviceCredential: null};
              r51 = r51[37];
              r51 = r51.deviceCredential;
              r48.deviceCredential = r51;
              r49 = r48;
            case 1987:
              handler = 5678;
              r48 = r1[7];
              r59 = r50;
              r58 = r49;
              r49 = H.spread(r59, r58);
              r48 = r48[37];
              r48 = r48.credentialExpiresAt;
              if (typeof r48 === "number") { block = 2023; continue; }
              r49 = {};
              block = 2050; continue;
            case 2023:
              handler = 5678;
              r51 = r1[7];
              r48 = {credentialExpiresAt: null};
              r51 = r51[37];
              r51 = r51.credentialExpiresAt;
              r48.credentialExpiresAt = r51;
              r49 = r48;
            case 2050:
              handler = 5678;
              r48 = r1[7];
              r59 = r50;
              r58 = r49;
              r49 = H.spread(r59, r58);
              r49 = make36484(r48);
              r58 = Reflect.apply(r49, r44, []);
              r59 = r50;
              r49 = H.spread(r59, r58);
              r49 = make36485(r48);
              r58 = Reflect.apply(r49, r44, []);
              r59 = r50;
              r49 = H.spread(r59, r58);
              r51 = {proto: 2, deviceKey: null, keyId: null};
              r49 = r48[11];
              r49 = r49.deviceKey;
              r51.deviceKey = r49;
              r49 = r48[11];
              r49 = r49.keyId;
              r51.keyId = r49;
              r48 = r48[37];
              r48 = r48.historyKey;
              if (!(typeof r48 === "string")) { block = 2169; continue; }
              r48 = r1[7];
              r48 = r48[37];
              r48 = r48.historyKey;
              if (r48) { block = 2173; continue; }
            case 2169:
              handler = 5678;
              r49 = {};
              block = 2200; continue;
            case 2173:
              handler = 5678;
              r52 = r1[7];
              r48 = {historyKey: null};
              r52 = r52[37];
              r52 = r52.historyKey;
              r48.historyKey = r52;
              r49 = r48;
            case 2200:
              handler = 5678;
              r48 = r1[7];
              r59 = r51;
              r58 = r49;
              r49 = H.spread(r59, r58);
              r48 = r48[37];
              r48 = r48.serverTime;
              if (typeof r48 === "number") { block = 2236; continue; }
              r52 = {};
              block = 2282; continue;
            case 2236:
              handler = 5678;
              r49 = r1[7];
              r48 = {clockSkewMs: null};
              r54 = H.globalValue("Date");
              r53 = r54.now;
              r53 = Reflect.apply(r53, r54, []);
              r49 = r49[37];
              r49 = r49.serverTime;
              r49 = r53 - r49;
              r48.clockSkewMs = r49;
              r52 = r48;
            case 2282:
              handler = 5678;
              r48 = r1[7];
              r49 = r1[8];
              r59 = r51;
              r58 = r52;
              r52 = H.spread(r59, r58);
              r59 = r50;
              r58 = r51;
              r51 = H.spread(r59, r58);
              r48[50] = r50;
              r51 = r49[65];
              r50 = r48[50];
              r49 = r48[0];
              r49 = Reflect.apply(r51, r44, [r50, r49]);
              r49 = r48[50];
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r48 = {value: null, done: true};
              r48.value = r49;
              return r48;
            case 2355:
              handler = 5678;
              r48 = r1[7];
              r50 = r48[37];
              r49 = r40;
              if (!r50) { block = 2411; continue; }
              r48 = r48[37];
              r48 = r48.error;
              r49 = r40;
              if (!(typeof r48 === "string")) { block = 2411; continue; }
              r48 = r1[7];
              r48 = r48[37];
              r50 = r48.error;
              r48 = r50.trim;
              r49 = Reflect.apply(r48, r50, []);
            case 2411:
              handler = 5678;
              r48 = r1[7];
              r48[39] = r49;
              r49 = r48[39];
              if (!r49) { block = 2462; continue; }
              r49 = r1[8];
              r50 = r49[0];
              r49 = r49[1];
              r49 = r49[28];
              r49 = Reflect.apply(r50, r44, [r49]);
              r49 = r49.looksChinese;
              r48 = r48[39];
              r48 = Reflect.apply(r49, r44, [r48]);
            case 2462:
              handler = 5678;
              r48 = r1[7];
              r50 = H.globalValue("Error");
              r49 = r48[39];
              r48 = r40;
              if (!r49) { block = 2536; continue; }
              r49 = r1[7];
              r51 = r1[8];
              r52 = r51[0];
              r51 = r51[1];
              r51 = r51[28];
              r51 = Reflect.apply(r52, r44, [r51]);
              r51 = r51.looksChinese;
              r49 = r49[39];
              r49 = Reflect.apply(r51, r44, [r49]);
              r48 = r40;
              if (!r49) { block = 2536; continue; }
              r49 = r1[7];
              r48 = r49[39];
            case 2536:
              handler = 5678;
              if (r48) { block = 2552; continue; }
              r49 = r1[7];
              r49 = r49[1];
              r48 = Reflect.apply(r49, r44, [r10]);
            case 2552:
              handler = 5678;
              r49 = void 0;
              r60 = r49;
              r59 = r48;
              r48 = Reflect.construct(r50, [r59]);
              r48 = H.isObject(r48) ? r48 : r49;
              throw r48;
            case 2572:
              handler = 5678;
              r48 = r1[7];
              r50 = H.globalValue("Error");
              r48 = r48[1];
              r59 = Reflect.apply(r48, r44, [r11]);
              r49 = void 0;
              r60 = r49;
              r48 = Reflect.construct(r50, [r59]);
              r48 = H.isObject(r48) ? r48 : r49;
              throw r48;
            case 2608:
              handler = 5678;
              r48 = r1[7];
              r48 = r48[35];
              r48 = r48.status;
              if (r48 === r12) { block = 3014; continue; }
              r48 = r1[7];
              r49 = r48[32];
              if (r49) { block = 2982; continue; }
              r49 = r48[37];
              if (!r49) { block = 2665; continue; }
              r49 = r48[37];
              r49 = r49.code;
              if (r49 === r13) { block = 2946; continue; }
            case 2665:
              handler = 5678;
              r49 = r1[7];
              r50 = r49[37];
              if (!r50) { block = 2692; continue; }
              r49 = r49[37];
              r49 = r49.code;
              if (r49 === r14) { block = 2910; continue; }
            case 2692:
              handler = 5678;
              r49 = r1[7];
              r50 = r49[37];
              r51 = r50 == r33;
              r49 = void 0;
              if (r51) { block = 2714; continue; }
              r49 = r50.error;
            case 2714:
              handler = 5678;
              if (!(typeof r49 === "string")) { block = 2744; continue; }
              r49 = r1[7];
              r49 = r49[37];
              r50 = r49.error;
              r49 = r50.trim;
              r49 = Reflect.apply(r49, r50, []);
            case 2744:
              handler = 5678;
              r49 = r1[7];
              r49 = r49[35];
              r49 = r49.status;
              if (r49 === r15) { block = 2862; continue; }
              r49 = r1[7];
              r49 = r49[35];
              r49 = r49.status;
              if (r49 === r16) { block = 2862; continue; }
              r49 = r1[7];
              r49 = r49[35];
              r49 = r49.status;
              if (r49 === r17) { block = 2847; continue; }
              r49 = r1[7];
              r49 = r49[35];
              r49 = r49.status;
              if (r49 === r18) { block = 2847; continue; }
              r51 = r1[7];
              r50 = r51[1];
              r49 = {status: null};
              r51 = r51[35];
              r51 = r51.status;
              r49.status = r51;
              r50 = Reflect.apply(r50, r44, [r19, r49]);
              block = 2860; continue;
            case 2847:
              handler = 5678;
              r49 = r1[7];
              r49 = r49[1];
              r50 = Reflect.apply(r49, r44, [r41]);
            case 2860:
              handler = 5678;
              block = 2875; continue;
            case 2862:
              handler = 5678;
              r49 = r1[7];
              r49 = r49[1];
              r50 = Reflect.apply(r49, r44, [r20]);
            case 2875:
              handler = 5678;
              r49 = r1[7];
              r49[38] = r50;
              r51 = H.globalValue("Error");
              r59 = r49[38];
              r50 = void 0;
              r60 = r50;
              r49 = Reflect.construct(r51, [r59]);
              r49 = H.isObject(r49) ? r49 : r50;
              throw r49;
            case 2910:
              handler = 5678;
              r49 = r1[7];
              r51 = H.globalValue("Error");
              r49 = r49[1];
              r59 = Reflect.apply(r49, r44, [r21]);
              r50 = void 0;
              r60 = r50;
              r49 = Reflect.construct(r51, [r59]);
              r49 = H.isObject(r49) ? r49 : r50;
              throw r49;
            case 2946:
              handler = 5678;
              r49 = r1[7];
              r51 = H.globalValue("Error");
              r49 = r49[1];
              r59 = Reflect.apply(r49, r44, [r22]);
              r50 = void 0;
              r60 = r50;
              r49 = Reflect.construct(r51, [r59]);
              r49 = H.isObject(r49) ? r49 : r50;
              throw r49;
            case 2982:
              handler = 5678;
              r50 = H.globalValue("Error");
              r48 = r48[1];
              r59 = Reflect.apply(r48, r44, [r23]);
              r49 = void 0;
              r60 = r49;
              r48 = Reflect.construct(r50, [r59]);
              r48 = H.isObject(r48) ? r48 : r49;
              throw r48;
            case 3014:
              handler = 5678;
              r48 = r1[7];
              r50 = H.globalValue("Error");
              r48 = r48[1];
              r59 = Reflect.apply(r48, r44, [r24]);
              r49 = void 0;
              r60 = r49;
              r48 = Reflect.construct(r50, [r59]);
              r48 = H.isObject(r48) ? r48 : r49;
              throw r48;
            case 3050:
              handler = 5678;
              if (r3 === r5) { block = 3324; continue; }
              if (r3 === r4) { block = 3305; continue; }
              r48 = r1[8];
              r49 = r48[10];
              if (r49) { block = 3289; continue; }
              r49 = r1[7];
              r49 = r49[29];
              r49 = r49.res;
              if (r49) { block = 3134; continue; }
              r49 = r1[7];
              r50 = r49[30];
              if (!r50) { block = 3134; continue; }
              r51 = r49[29];
              r50 = r49[30];
              r51.res = r50;
              r50 = r49[29];
              r49 = r49[31];
              r50.winner = r49;
            case 3134:
              handler = 5678;
              r49 = r1[7];
              r50 = r49[29];
              r50 = r50.res;
              r49[35] = r50;
              r50 = r49[29];
              r50 = r50.winner;
              r49[36] = r50;
              r49 = r49[35];
              if (!r49) { block = 3184; continue; }
              r49 = r1[7];
              r50 = r49[36];
              if (r50) { block = 3240; continue; }
            case 3184:
              handler = 5678;
              r50 = r1[7];
              r53 = r1[8];
              r51 = r53[60];
              r52 = r50[1];
              r55 = r53[61];
              r54 = r50[25];
              r53 = r50[26];
              r50 = r50[27];
              r50 = Reflect.apply(r55, r44, [r54, r53, r50]);
              r59 = Reflect.apply(r52, r44, [r50]);
              r52 = void 0;
              r60 = void 0;
              r50 = Reflect.construct(r51, [r59]);
              throw r50;
            case 3240:
              handler = 5678;
              r49[37] = r33;
              r1[10] = r4;
              r50 = r49[35];
              r49 = r50.json;
              r50 = Reflect.apply(r49, r50, []);
              r1[11] = r26;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r49 = {value: null, done: false};
              r49.value = r50;
              return r49;
            case 3289:
              handler = 5678;
              r48 = r48[8];
              r49 = void 0;
              r60 = void 0;
              r48 = Reflect.construct(r48, []);
              throw r48;
            case 3305:
              handler = 5678;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r48 = {value: null, done: true};
              r48.value = r0;
              return r48;
            case 3324:
              handler = 5678;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 3333:
              handler = 5678;
              r48 = r1[9];
              r6 = r48;
              r1[10] = r45;
              r49 = r1[2];
              H.close(r49, true);
              throw r48;
            case 3353:
              handler = 5678;
              if (r3 === r5) { block = 3383; continue; }
              if (!(r3 === r4)) { block = 4216; continue; }
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r48 = {value: null, done: true};
              r48.value = r0;
              return r48;
            case 3383:
              handler = 5678;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 3392:
              handler = 5678;
              if (r3 === r5) { block = 3422; continue; }
              if (!(r3 === r4)) { block = 4179; continue; }
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r48 = {value: null, done: true};
              r48.value = r0;
              return r48;
            case 3422:
              handler = 5678;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 3431:
              handler = 5678;
              if (r3 === r5) { block = 4707; continue; }
              if (r3 === r4) { block = 4688; continue; }
              r48 = r1[7];
              r51 = r1[8];
              r50 = r51[0];
              r49 = r51[1];
              r49 = r49[26];
              r49 = Reflect.apply(r50, r44, [r49]);
              r52 = r49.createDeviceSecret;
              r50 = r51[0];
              r49 = r51[1];
              r49 = r49[25];
              r49 = Reflect.apply(r50, r44, [r49]);
              r49 = r49.randomBytes;
              r50 = Reflect.apply(r49, r44, [r27]);
              r53 = r51[0];
              r49 = r51[1];
              r49 = r49[25];
              r49 = Reflect.apply(r53, r44, [r49]);
              r49 = r49.randomBytes;
              r49 = Reflect.apply(r49, r44, [r26]);
              r49 = Reflect.apply(r52, r44, [r50, r49]);
              r48[11] = r49;
              r50 = r51[0];
              r49 = r51[1];
              r49 = r49[26];
              r49 = Reflect.apply(r50, r44, [r49]);
              r50 = r49.sealPairRequest;
              r49 = {ticket: null, instanceId: null, secret: null, device: null, nonce: null};
              r52 = r48[10];
              r49.ticket = r52;
              r53 = r48[5];
              r52 = r53.trim;
              r52 = Reflect.apply(r52, r53, []);
              r49.instanceId = r52;
              r52 = r48[11];
              r49.secret = r52;
              r52 = r48[9];
              r49.device = r52;
              r52 = r51[0];
              r51 = r51[1];
              r51 = r51[25];
              r51 = Reflect.apply(r52, r44, [r51]);
              r51 = r51.randomBytes;
              r51 = Reflect.apply(r51, r44, [r25]);
              r49.nonce = r51;
              r49 = Reflect.apply(r50, r44, [r49]);
              r48[12] = r49;
              r49 = r48[12];
              r49 = r49.pairKey;
              r48[13] = r49;
              r50 = {};
              r49 = r48[12];
              r58 = r49.body;
              r59 = r50;
              r49 = H.spread(r59, r58);
              r48 = r48[0];
              r48 = r48.ticketId;
              if (r48) { block = 3706; continue; }
              r51 = {};
              block = 3733; continue;
            case 3706:
              handler = 5678;
              r49 = r1[7];
              r48 = {ticketId: null};
              r49 = r49[0];
              r49 = r49.ticketId;
              r48.ticketId = r49;
              r51 = r48;
            case 3733:
              handler = 5678;
              r48 = r1[7];
              r49 = r1[8];
              r59 = r50;
              r58 = r51;
              r51 = H.spread(r59, r58);
              r48[14] = r50;
              r50 = H.globalValue("Map");
              r51 = void 0;
              r60 = r51;
              r50 = Reflect.construct(r50, []);
              r50 = H.isObject(r50) ? r50 : r51;
              r48[15] = r50;
              r50 = make36469(r48);
              r48[16] = r50;
              r50 = make36470(r48);
              r50 = Reflect.apply(r50, r44, []);
              r48[17] = r50;
              r48[18] = r4;
              r50 = make36471(r44);
              r48[19] = r50;
              r50 = make36472(r48);
              r50 = Reflect.apply(r50, r44, []);
              r48[20] = r50;
              r50 = r49[25];
              r51 = H.globalValue("String");
              r48 = r48[0];
              r49 = r48.baseUrl;
              if (r49) { block = 3900; continue; }
              r48 = r1[7];
              r48 = r48[0];
              r48 = r48.mode;
              if (r48 === r37) { block = 3883; continue; }
              r48 = r1[7];
              r48 = r48[0];
              r48 = r48.lanBaseUrl;
              block = 3897; continue;
            case 3883:
              handler = 5678;
              r52 = r1[7];
              r52 = r52[0];
              r48 = r52.relayBaseUrl;
            case 3897:
              handler = 5678;
              r49 = r48;
            case 3900:
              handler = 5678;
              if (r49) { block = 3906; continue; }
              r49 = r40;
            case 3906:
              handler = 5678;
              r48 = r1[7];
              r51 = Reflect.apply(r51, r44, [r49]);
              r49 = r51.trim;
              r49 = Reflect.apply(r49, r51, []);
              r49 = Reflect.apply(r50, r44, [r49]);
              r48[21] = r49;
              r48 = r48[0];
              r48 = r48.pairSingle;
              if (!r48) { block = 3957; continue; }
              r48 = r1[7];
              r49 = r48[21];
              if (r49) { block = 4046; continue; }
            case 3957:
              handler = 5678;
              r51 = r1[7];
              r49 = r1[8];
              r50 = r49[0];
              r49 = r49[1];
              r49 = r49[23];
              r49 = Reflect.apply(r50, r44, [r49]);
              r50 = r49.pairTargets;
              r49 = {};
              r58 = r51[0];
              r59 = r49;
              r52 = H.spread(r59, r58);
              r52 = r51[0];
              r52 = r52.ipv6Candidates;
              H.own(r49, "ipv6Urls", r52);
              r51 = r51[0];
              r51 = r51.tcpTarget;
              if (r51) { block = 4033; continue; }
              r51 = r40;
            case 4033:
              handler = 5678;
              H.own(r49, "tcpUrl", r51);
              r49 = Reflect.apply(r50, r44, [r49]);
              block = 4084; continue;
            case 4046:
              handler = 5678;
              r50 = {mode: null, base: null};
              r51 = r48[0];
              r51 = r51.mode;
              r50.mode = r51;
              r48 = r48[21];
              r50.base = r48;
              r48 = [];
              r48[0] = r50;
              r49 = r48;
            case 4084:
              handler = 5678;
              r48 = r1[7];
              r48[22] = r49;
              r48 = r48[22];
              r49 = r48.length;
              r48 = r1[7];
              if (r49) { block = 4154; continue; }
              r51 = H.globalValue("Error");
              r50 = r48[1];
              r52 = r48[4];
              r49 = r39;
              if (!(r52 === r37)) { block = 4132; continue; }
              r49 = r38;
            case 4132:
              handler = 5678;
              r59 = Reflect.apply(r50, r44, [r49]);
              r50 = void 0;
              r60 = r50;
              r49 = Reflect.construct(r51, [r59]);
              r49 = H.isObject(r49) ? r49 : r50;
              throw r49;
            case 4154:
              handler = 5678;
              r50 = r48[22];
              r49 = r50.some;
              r48 = make36473(r44);
              r48 = Reflect.apply(r49, r50, [r48]);
              if (r48) { block = 4649; continue; }
            case 4179:
              handler = 5678;
              r48 = r1[8];
              r49 = r48[0];
              r48 = r48[1];
              r48 = r48[7];
              r48 = Reflect.apply(r49, r44, [r48]);
              r48 = r48.canUseTcpForward;
              r48 = Reflect.apply(r48, r44, []);
              if (r48) { block = 4578; continue; }
            case 4216:
              handler = 5678;
              r48 = r1[7];
              r49 = r1[8];
              r50 = make36475(r48);
              r50 = Reflect.apply(r50, r44, []);
              r48[23] = r50;
              r50 = r49[62];
              r49 = r48[0];
              r49 = Reflect.apply(r50, r44, [r49]);
              r48[24] = r49;
              r48[25] = r32;
              r48[26] = r32;
              r48[27] = r32;
              r48 = r48[22];
              r1[3] = r48;
              r49 = r48;
              r48 = H.begin(r49);
              r1[3] = r49;
              r1[2] = r48;
            case 4288:
              handler = 5678;
              r49 = r1[3];
              r48 = r1[2];
              step = H.next(r48); if (step) { r49 = step.value; } else { r48 = r49 = void 0; };
              r1[2] = r48;
              if (r48 === r44) { block = 4415; continue; }
              r48 = r1[7];
              r1[10] = r5;
              r48[28] = r49;
              r48 = r48[28];
              r48 = r48.mode;
              if (r48 === r37) { block = 4401; continue; }
              r48 = r1[7];
              r48 = r48[0];
              r48 = r48.pairTargetKind;
              if (r48 === r28) { block = 4391; continue; }
              r48 = r1[7];
              r50 = r48[24];
              r49 = r50.has;
              r48 = r48[28];
              r48 = r48.base;
              r48 = Reflect.apply(r49, r50, [r48]);
              if (r48) { block = 4391; continue; }
              r48 = r1[7];
              r48[26] = r29;
              block = 4409; continue;
            case 4391:
              handler = 5678;
              r48 = r1[7];
              r48[27] = r29;
              block = 4409; continue;
            case 4401:
              handler = 5678;
              r48 = r1[7];
              r48[25] = r29;
            case 4409:
              handler = 5678;
              r1[10] = r45;
              block = 4288; continue;
            case 4415:
              handler = 5678;
              r48 = r1[7];
              r49 = r1[8];
              r50 = r49[13];
              r48 = r48[22];
              r48 = r48[0];
              r48 = r48.mode;
              r51 = r36;
              if (!(r48 === r37)) { block = 4450; continue; }
              r51 = r37;
            case 4450:
              handler = 5678;
              r49 = {route: null, index: 0, total: null};
              r48 = r1[7];
              r49.route = r51;
              r51 = r48[22];
              r51 = r51.length;
              r49.total = r51;
              r49 = Reflect.apply(r50, r44, [r49]);
              r49 = {res: null, winner: null};
              r48[29] = r49;
              r48[30] = r33;
              r48[31] = r33;
              r48[32] = r32;
              r48[33] = r31;
              r49 = make36476(r48);
              r49 = Reflect.apply(r49, r44, []);
              r48[34] = r49;
              r50 = H.globalValue("Promise");
              r49 = void 0;
              r59 = make36477(r48);
              r60 = r49;
              r48 = Reflect.construct(r50, [r59]);
              r1[11] = r30;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r49 = H.isObject(r48) ? r48 : r49;
              r48 = {value: null, done: false};
              r48.value = r49;
              return r48;
            case 4578:
              handler = 5678;
              r48 = r1[7];
              r50 = H.globalValue("Promise");
              r49 = r50.all;
              r52 = r48[22];
              r51 = r52.map;
              r48 = make36474(r48);
              r48 = Reflect.apply(r48, r44, []);
              r48 = Reflect.apply(r51, r52, [r48]);
              r49 = Reflect.apply(r49, r50, [r48]);
              r1[11] = r34;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r48 = {value: null, done: false};
              r48.value = r49;
              return r48;
            case 4649:
              handler = 5678;
              r48 = r1[8];
              r48 = r48[18];
              r49 = Reflect.apply(r48, r44, []);
              r1[11] = r7;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r48 = {value: null, done: false};
              r48.value = r49;
              return r48;
            case 4688:
              handler = 5678;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r48 = {value: null, done: true};
              r48.value = r0;
              return r48;
            case 4707:
              handler = 5678;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 4716:
              handler = 5678;
              if (r3 === r5) { block = 4749; continue; }
              r49 = r0;
              if (!(r3 === r4)) { block = 5289; continue; }
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r48 = {value: null, done: true};
              r48.value = r0;
              return r48;
            case 4749:
              handler = 5678;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 4758:
              handler = 5678;
              if (r3 === r5) { block = 5669; continue; }
              if (r3 === r4) { block = 5650; continue; }
              r1[8] = r35;
              r51 = H.scope(r35);
              r1[7] = r51;
              r48 = r1[0];
              r51[0] = r48;
              r50 = r1[1];
              r51[1] = r50;
              r51[2] = r44;
              r51[3] = r44;
              r51[4] = r44;
              r51[5] = r44;
              r51[6] = r44;
              r51[7] = r44;
              r51[8] = r44;
              r51[9] = r44;
              r51[10] = r44;
              r51[11] = r44;
              r51[12] = r44;
              r51[13] = r44;
              r51[14] = r44;
              r51[15] = r44;
              r51[16] = r44;
              r51[17] = r44;
              r51[18] = r44;
              r51[19] = r44;
              r51[20] = r44;
              r51[21] = r44;
              r51[22] = r44;
              r51[23] = r44;
              r51[24] = r44;
              r51[25] = r44;
              r51[26] = r44;
              r51[27] = r44;
              r51[28] = r44;
              r51[29] = r44;
              r51[30] = r44;
              r51[31] = r44;
              r51[32] = r44;
              r51[33] = r44;
              r51[34] = r44;
              r51[35] = r44;
              r51[36] = r44;
              r51[37] = r44;
              r51[38] = r44;
              r51[39] = r44;
              r51[40] = r44;
              r51[41] = r44;
              r51[42] = r44;
              r51[43] = r44;
              r51[44] = r44;
              r51[45] = r44;
              r51[46] = r44;
              r51[47] = r44;
              r51[48] = r44;
              r51[49] = r44;
              r51[50] = r44;
              r53 = r48.lanBaseUrl;
              r52 = typeof r53 === "string";
              if (!(typeof r53 === "string")) { block = 5042; continue; }
              r54 = r48.lanBaseUrl;
              r53 = r54.trim;
              r53 = Reflect.apply(r53, r54, []);
              r53 = r53.length;
              r52 = r53 > r45;
            case 5042:
              handler = 5678;
              r51[2] = r52;
              r53 = r48.relayBaseUrl;
              r52 = typeof r53 === "string";
              if (!(typeof r53 === "string")) { block = 5089; continue; }
              r54 = r48.relayBaseUrl;
              r53 = r54.trim;
              r53 = Reflect.apply(r53, r54, []);
              r53 = r53.length;
              r52 = r53 > r45;
            case 5089:
              handler = 5678;
              r51[3] = r52;
              r54 = r48.mode;
              r51[4] = r54;
              r53 = r54 === r36;
              if (r53) { block = 5117; continue; }
              r56 = r48.relayBaseUrl;
              block = 5123; continue;
            case 5117:
              handler = 5678;
              r56 = r48.lanBaseUrl;
            case 5123:
              handler = 5678;
              r55 = r35[25];
              if (r56) { block = 5135; continue; }
              r56 = r48.baseUrl;
            case 5135:
              handler = 5678;
              r52 = r56.trim;
              r52 = Reflect.apply(r52, r56, []);
              r52 = Reflect.apply(r55, r44, [r52]);
              if (!(r54 === r37)) { block = 5184; continue; }
              if (r52) { block = 5184; continue; }
              r56 = H.globalValue("Error");
              r59 = Reflect.apply(r50, r44, [r38]);
              r55 = void 0;
              r60 = r55;
              r54 = Reflect.construct(r56, [r59]);
              r54 = H.isObject(r54) ? r54 : r55;
              throw r54;
            case 5184:
              handler = 5678;
              if (!r53) { block = 5218; continue; }
              if (r52) { block = 5218; continue; }
              r53 = H.globalValue("Error");
              r59 = Reflect.apply(r50, r44, [r39]);
              r52 = void 0;
              r60 = r52;
              r50 = Reflect.construct(r53, [r59]);
              r50 = H.isObject(r50) ? r50 : r52;
              throw r50;
            case 5218:
              handler = 5678;
              r50 = r48.instanceId;
              r51[5] = r50;
              r49 = r48.deviceId;
              if (r49) { block = 5289; continue; }
              r50 = r35[0];
              r48 = r35[1];
              r48 = r48[10];
              r48 = Reflect.apply(r50, r44, [r48]);
              r48 = r48.getMobileDeviceId;
              r50 = Reflect.apply(r48, r44, []);
              r1[11] = r5;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r48 = {value: null, done: false};
              r48.value = r50;
              return r48;
            case 5289:
              handler = 5678;
              r48 = r1[7];
              r48[6] = r49;
              r48 = r48[0];
              r51 = r48.deviceName;
              if (r51) { block = 5313; continue; }
              r51 = r40;
            case 5313:
              handler = 5678;
              r48 = r1[7];
              r49 = r1[8];
              r50 = r51.trim;
              r50 = Reflect.apply(r50, r51, []);
              r48[7] = r50;
              r50 = r49[0];
              r49 = r49[1];
              r49 = r49[24];
              r49 = Reflect.apply(r50, r44, [r49]);
              r49 = r49.deviceIdentity;
              r49 = Reflect.apply(r49, r44, []);
              r48[8] = r49;
              r49 = {id: null, deviceId: null};
              r50 = r48[6];
              r49.id = r50;
              r50 = r48[6];
              r49.deviceId = r50;
              r48 = r48[7];
              if (r48) { block = 5398; continue; }
              r50 = {};
              block = 5419; continue;
            case 5398:
              handler = 5678;
              r51 = r1[7];
              r48 = {name: null};
              r51 = r51[7];
              r48.name = r51;
              r50 = r48;
            case 5419:
              handler = 5678;
              r48 = r1[7];
              r59 = r49;
              r58 = r50;
              r50 = H.spread(r59, r58);
              r50 = r48[8];
              r50 = r50.model;
              H.own(r49, "model", r50);
              r50 = r48[8];
              r50 = r50.platform;
              H.own(r49, "platform", r50);
              r50 = r48[8];
              r50 = r50.osVersion;
              H.own(r49, "osVersion", r50);
              r50 = r48[8];
              r50 = r50.appVersion;
              H.own(r49, "appVersion", r50);
              r48[9] = r49;
              r48 = r48[0];
              r48 = r48.ticket;
              r49 = r40;
              if (!(typeof r48 === "string")) { block = 5544; continue; }
              r48 = r1[7];
              r48 = r48[0];
              r50 = r48.ticket;
              r48 = r50.trim;
              r49 = Reflect.apply(r48, r50, []);
            case 5544:
              handler = 5678;
              r48 = r1[7];
              r48[10] = r49;
              r49 = r48[10];
              if (r49) { block = 5591; continue; }
              r50 = H.globalValue("Error");
              r48 = r48[1];
              r59 = Reflect.apply(r48, r44, [r41]);
              r49 = void 0;
              r60 = r49;
              r48 = Reflect.construct(r50, [r59]);
              r48 = H.isObject(r48) ? r48 : r49;
              throw r48;
            case 5591:
              handler = 5678;
              r48 = r1[8];
              r49 = r48[0];
              r48 = r48[1];
              r48 = r48[25];
              r48 = Reflect.apply(r49, r44, [r48]);
              r48 = r48.warmUpRandom;
              r49 = Reflect.apply(r48, r44, [r43]);
              r1[11] = r4;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r48 = {value: null, done: false};
              r48.value = r49;
              return r48;
            case 5650:
              handler = 5678;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r48 = {value: null, done: true};
              r48.value = r0;
              return r48;
            case 5669:
              handler = 5678;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 5678:
              handler = -1;
              r48 = caught;
              r6 = r48;
              r1[9] = r48;
              r48 = r1[10];
              if (r45 === r48) { block = 5717; continue; }
              if (r5 === r48) { block = 5708; continue; }
              r1[11] = r46;
              block = 197; continue;
            case 5708:
              handler = -1;
              r1[11] = r47;
              block = 197; continue;
            case 5717:
              handler = -1;
              r2 = r7;
              r1[12] = r7;
              throw r6;
            case 5726:
              handler = -1;
              if (r3 === r5) { block = 5758; continue; }
              if (r3 === r4) { block = 5746; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 5746:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 5758:
              handler = -1;
              throw r0;
            case 5760:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[12] = r0;
              r59 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r59);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31665 · ?anon_0_
  function make31665(env) {
    return H.capture(function fn31665(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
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
              if (r0 === r4) { block = 496; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r13 = r2;
              r7 = 3;
              r12 = 0;
              r5 = 1;
              r11 = env.p;
              r10 = void 0;
              r9 = false;
              r8 = null;
              if (r13 === r7) { block = 462; continue; }
            case 53:
              handler = 427;
              r2 = r4;
              r1[7] = r4;
              r13 = r1[6];
              if (r12 === r13) { block = 326; continue; }
              if (r5 === r13) { block = 221; continue; }
              if (r4 === r13) { block = 187; continue; }
              if (r3 === r5) { block = 178; continue; }
              if (r3 === r4) { block = 134; continue; }
              r1[5] = r12;
              r13 = r1[3];
              r14 = [];
              r13[11] = r14;
              r13 = r13[13];
              r13 = Reflect.apply(r13, r10, [r8]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 134:
              handler = 427;
              r1[5] = r12;
              r13 = r1[3];
              r14 = [];
              r13[11] = r14;
              r13 = r13[13];
              r13 = Reflect.apply(r13, r10, [r8]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 178:
              handler = 427;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 187:
              handler = 427;
              r14 = r1[3];
              r13 = r1[4];
              r6 = r13;
              r1[5] = r12;
              r15 = [];
              r14[11] = r15;
              r14 = r14[13];
              r14 = Reflect.apply(r14, r10, [r8]);
              throw r13;
            case 221:
              handler = 427;
              if (r3 === r5) { block = 317; continue; }
              if (r3 === r4) { block = 298; continue; }
              r14 = r1[3];
              r14[10] = r9;
              r13 = [];
              r14[11] = r13;
              r13 = r1[2];
              r1[5] = r5;
              r15 = r14[63];
              r14 = r13[0];
              r13 = r13[1];
              r14 = Reflect.apply(r15, r10, [r14, r13]);
              r1[6] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 298:
              handler = 427;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 317:
              handler = 427;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 326:
              handler = 427;
              if (r3 === r5) { block = 418; continue; }
              if (r3 === r4) { block = 399; continue; }
              r1[3] = r11;
              r14 = H.scope(null);
              r1[2] = r14;
              r14[1] = r10;
              r13 = r1[0];
              r14[0] = r13;
              r13 = r1[1];
              if (!(r13 === r10)) { block = 372; continue; }
              r13 = r11[3];
            case 372:
              handler = 427;
              r14[1] = r13;
              r1[6] = r5;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r13 = {value: void 0, done: false};
              return r13;
            case 399:
              handler = 427;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 418:
              handler = 427;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 427:
              handler = -1;
              r13 = caught;
              r6 = r13;
              r1[4] = r13;
              r13 = r1[5];
              if (r12 === r13) { block = 453; continue; }
              r1[6] = r4;
              block = 53; continue;
            case 453:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 462:
              handler = -1;
              if (r3 === r5) { block = 494; continue; }
              if (r3 === r4) { block = 482; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 482:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 494:
              handler = -1;
              throw r0;
            case 496:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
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

  // F31666 · ?anon_0_
  function make31666(env) {
    return H.capture(function fn31666(arg1) {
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
              if (r0 === r4) { block = 566; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 529; continue; }
              handler = 518;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 404; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 93:
              handler = 518;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 518;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 121:
              handler = 518;
              if (r3 === r5) { block = 395; continue; }
              if (r3 === r4) { block = 376; continue; }
              r7 = r1[2];
              r8 = r1[3];
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[23];
              r10 = void 0;
              r8 = Reflect.apply(r9, r10, [r8]);
              r9 = r8.pairTargets;
              r8 = {};
              r14 = r7[0];
              r15 = r8;
              r11 = H.spread(r15, r14);
              r11 = r7[0];
              r11 = r11.ipv6Candidates;
              H.own(r8, "ipv6Urls", r11);
              r7 = r7[0];
              r11 = r7.tcpTarget;
              if (r11) { block = 214; continue; }
              r11 = "";
            case 214:
              handler = 518;
              r7 = r1[2];
              H.own(r8, "tcpUrl", r11);
              r8 = Reflect.apply(r9, r10, [r8]);
              r7[2] = r8;
              r7 = r7[2];
              r8 = r7.length;
              r7 = r1[2];
              if (r8) { block = 308; continue; }
              r8 = globalThis;
              r11 = H.globalValue("Error");
              r9 = r7[1];
              r8 = r7[0];
              r13 = r8.mode;
              r8 = "svc.pair.lanMissing";
              r12 = "relay";
              if (!(r13 === r12)) { block = 286; continue; }
              r8 = "svc.pair.relayMissing";
            case 286:
              handler = 518;
              r15 = Reflect.apply(r9, r10, [r8]);
              r9 = void 0;
              r16 = r9;
              r8 = Reflect.construct(r11, [r15]);
              r8 = H.isObject(r8) ? r8 : r9;
              throw r8;
            case 308:
              handler = 518;
              r8 = r1[3];
              r9 = r8[16];
              r8 = r8[2];
              r11 = r8.default;
              r8 = make36486(r7);
              r8 = Reflect.apply(r11, r10, [r8]);
              r8 = Reflect.apply(r8, r10, []);
              r7 = r7[1];
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 376:
              handler = 518;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 395:
              handler = 518;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 404:
              handler = 518;
              r5 = 1;
              if (r3 === r5) { block = 509; continue; }
              if (r3 === r4) { block = 490; continue; }
              r10 = env.p;
              r1[3] = r10;
              r8 = H.scope(r10);
              r1[2] = r8;
              r7 = void 0;
              r8[1] = r7;
              r9 = r1[0];
              r8[0] = r9;
              r9 = r1[1];
              if (!(r9 === r7)) { block = 459; continue; }
              r9 = r10[3];
            case 459:
              handler = 518;
              r8[1] = r9;
              r8[2] = r7;
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 490:
              handler = 518;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 509:
              handler = 518;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 518:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 529:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 564; continue; }
              if (r3 === r4) { block = 552; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 552:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 564:
              handler = -1;
              throw r0;
            case 566:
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

  // F31667 · ?anon_0_
  function make31667(env) {
    return H.capture(function fn31667(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40;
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
              if (r0 === r4) { block = 1277; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r21 = r2;
              r7 = 3;
              r20 = 0;
              r19 = void 0;
              r5 = 1;
              r18 = env.p;
              r17 = globalThis;
              r16 = "";
              r15 = "svc.pair.noAddress";
              r14 = "svc.pair.verifyFailed";
              r13 = "pair verify · ";
              r12 = " · ";
              r11 = "cause";
              r10 = "svc.pair.verifyRejected";
              r9 = "svc.pair.failedHttp";
              r8 = 401;
              if (r21 === r7) { block = 1243; continue; }
            case 91:
              handler = 1208;
              r2 = r4;
              r1[7] = r4;
              r21 = r1[6];
              if (r20 === r21) { block = 1095; continue; }
              if (r5 === r21) { block = 711; continue; }
              if (r4 === r21) { block = 321; continue; }
              if (r3 === r5) { block = 312; continue; }
              if (r3 === r4) { block = 289; continue; }
              r21 = r1[2];
              r21[3] = r0;
              r1[5] = r20;
              r21 = r21[3];
              r21 = r21.ok;
              if (r21) { block = 270; continue; }
              r21 = r1[2];
              r21 = r21[3];
              r21 = r21.status;
              if (r21 === r8) { block = 234; continue; }
              r24 = r1[2];
              r23 = H.globalValue("Error");
              r22 = r24[1];
              r21 = {status: null};
              r24 = r24[3];
              r24 = r24.status;
              r21.status = r24;
              r32 = Reflect.apply(r22, r19, [r9, r21]);
              r22 = void 0;
              r33 = r22;
              r21 = Reflect.construct(r23, [r32]);
              r21 = H.isObject(r21) ? r21 : r22;
              throw r21;
            case 234:
              handler = 1208;
              r21 = r1[2];
              r23 = H.globalValue("Error");
              r21 = r21[1];
              r32 = Reflect.apply(r21, r19, [r10]);
              r22 = void 0;
              r33 = r22;
              r21 = Reflect.construct(r23, [r32]);
              r21 = H.isObject(r21) ? r21 : r22;
              throw r21;
            case 270:
              handler = 1208;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r21 = {value: void 0, done: true};
              return r21;
            case 289:
              handler = 1208;
              r1[5] = r20;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 312:
              handler = 1208;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 321:
              handler = 1208;
              r21 = r1[2];
              r22 = r1[4];
              r6 = r22;
              r1[5] = r20;
              r21[5] = r22;
              r22 = r21[5];
              r23 = void 0;
              if (!r22) { block = 390; continue; }
              r22 = r21[5];
              r23 = void 0;
              if (!(typeof r22 === "object")) { block = 390; continue; }
              r21 = r21[5];
              r21 = r11 in r21;
              r23 = void 0;
              if (!r21) { block = 390; continue; }
              r21 = r1[2];
              r21 = r21[5];
              r23 = r21.cause;
            case 390:
              handler = 1208;
              r21 = r1[2];
              r22 = r1[3];
              r21[4] = r23;
              r24 = r22[0];
              r23 = r22[1];
              r23 = r23[27];
              r23 = Reflect.apply(r24, r19, [r23]);
              r23 = r23.noteDiagnosticError;
              r25 = r22[0];
              r24 = r22[1];
              r24 = r24[31];
              r24 = Reflect.apply(r25, r19, [r24]);
              r25 = r24.scrubDiagnosticText;
              r24 = r22[0];
              r22 = r22[1];
              r22 = r22[28];
              r22 = Reflect.apply(r24, r19, [r22]);
              r24 = r22.errMsg;
              r22 = r21[5];
              r27 = Reflect.apply(r24, r19, [r22]);
              r21 = r21[4];
              r26 = r16;
              if (!r21) { block = 546; continue; }
              r21 = r1[2];
              r22 = r1[3];
              r24 = r22[0];
              r22 = r22[1];
              r22 = r22[28];
              r22 = Reflect.apply(r24, r19, [r22]);
              r22 = r22.errMsg;
              r21 = r21[4];
              r22 = Reflect.apply(r22, r19, [r21]);
              r21 = H.globalValue("HermesInternal");
              r21 = r21.concat;
              r26 = Reflect.apply(r21, r12, [r22]);
            case 546:
              handler = 1208;
              r22 = {message: null, stack: null};
              r21 = r1[2];
              r24 = H.globalValue("HermesInternal");
              r24 = r24.concat;
              r24 = Reflect.apply(r24, r13, [r27, r26]);
              r24 = Reflect.apply(r25, r19, [r24]);
              r22.message = r24;
              r24 = r21[5];
              r21 = H.globalValue("Error");
              r21 = r24 instanceof r21;
              r24 = void 0;
              if (!r21) { block = 666; continue; }
              r21 = r1[2];
              r21 = r21[5];
              r21 = r21.stack;
              r24 = void 0;
              if (!r21) { block = 666; continue; }
              r21 = r1[2];
              r25 = r1[3];
              r26 = r25[0];
              r25 = r25[1];
              r25 = r25[31];
              r25 = Reflect.apply(r26, r19, [r25]);
              r25 = r25.scrubDiagnosticText;
              r21 = r21[5];
              r21 = r21.stack;
              r24 = Reflect.apply(r25, r19, [r21]);
            case 666:
              handler = 1208;
              r21 = r1[2];
              r22.stack = r24;
              r22 = Reflect.apply(r23, r19, [r22]);
              r23 = H.globalValue("Error");
              r21 = r21[1];
              r32 = Reflect.apply(r21, r19, [r14]);
              r22 = void 0;
              r33 = r22;
              r21 = Reflect.construct(r23, [r32]);
              r21 = H.isObject(r21) ? r21 : r22;
              throw r21;
            case 711:
              handler = 1208;
              if (r3 === r5) { block = 1086; continue; }
              if (r3 === r4) { block = 1067; continue; }
              r21 = r1[2];
              r22 = r1[3];
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[7];
              r22 = Reflect.apply(r23, r19, [r22]);
              r23 = r22.urlDialBase;
              r24 = H.globalValue("String");
              r21 = r21[0];
              r22 = r21.baseUrl;
              if (r22) { block = 788; continue; }
              r21 = r1[2];
              r21 = r21[0];
              r22 = r21.lanBaseUrl;
            case 788:
              handler = 1208;
              if (r22) { block = 805; continue; }
              r21 = r1[2];
              r21 = r21[0];
              r22 = r21.relayBaseUrl;
            case 805:
              handler = 1208;
              if (r22) { block = 811; continue; }
              r22 = r16;
            case 811:
              handler = 1208;
              r21 = r1[2];
              r22 = Reflect.apply(r24, r19, [r22]);
              r22 = Reflect.apply(r23, r19, [r22]);
              r21[2] = r22;
              r21 = r21[2];
              r26 = r1[2];
              if (r21) { block = 872; continue; }
              r23 = H.globalValue("Error");
              r21 = r26[1];
              r32 = Reflect.apply(r21, r19, [r15]);
              r22 = void 0;
              r33 = r22;
              r21 = Reflect.construct(r23, [r32]);
              r21 = H.isObject(r21) ? r21 : r22;
              throw r21;
            case 872:
              handler = 1208;
              r21 = r1[3];
              r1[5] = r5;
              r23 = r21[0];
              r22 = r21[1];
              r22 = r22[18];
              r22 = Reflect.apply(r23, r19, [r22]);
              r25 = r22.requestSealedJson;
              r24 = r26[0];
              r28 = r26[2];
              r23 = r21[0];
              r22 = r21[1];
              r22 = r22[19];
              r22 = Reflect.apply(r23, r19, [r22]);
              r27 = r22.API_BASE;
              r23 = r21[0];
              r22 = r21[1];
              r22 = r22[19];
              r22 = Reflect.apply(r23, r19, [r22]);
              r22 = r22.PATH;
              r23 = r22.status;
              r22 = H.globalValue("HermesInternal");
              r22 = r22.concat;
              r31 = Reflect.apply(r22, r16, [r28, r27, r23]);
              r22 = {method: "GET", headers: null};
              r28 = r21[0];
              r27 = r21[1];
              r27 = r27[20];
              r27 = Reflect.apply(r28, r19, [r27]);
              r27 = r27.authHeaders;
              r26 = r26[0];
              r26 = Reflect.apply(r27, r19, [r26]);
              r22.headers = r26;
              r29 = r21[4];
              r33 = void 0;
              r32 = r24;
              r30 = r22;
              r22 = Reflect.apply(r25, r33, [r32, r31, r30, r29]);
              r1[6] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 1067:
              handler = 1208;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 1086:
              handler = 1208;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 1095:
              handler = 1208;
              if (r3 === r5) { block = 1199; continue; }
              if (r3 === r4) { block = 1180; continue; }
              r1[3] = r18;
              r21 = H.scope(null);
              r1[2] = r21;
              r21[1] = r19;
              r22 = r1[0];
              r21[0] = r22;
              r22 = r1[1];
              if (!(r22 === r19)) { block = 1141; continue; }
              r22 = r18[3];
            case 1141:
              handler = 1208;
              r21[1] = r22;
              r21[2] = r19;
              r21[3] = r19;
              r21[4] = r19;
              r1[6] = r5;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r21 = {value: void 0, done: false};
              return r21;
            case 1180:
              handler = 1208;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 1199:
              handler = 1208;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 1208:
              handler = -1;
              r21 = caught;
              r6 = r21;
              r1[4] = r21;
              r21 = r1[5];
              if (r20 === r21) { block = 1234; continue; }
              r1[6] = r4;
              block = 91; continue;
            case 1234:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 1243:
              handler = -1;
              if (r3 === r5) { block = 1275; continue; }
              if (r3 === r4) { block = 1263; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1263:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1275:
              handler = -1;
              throw r0;
            case 1277:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r32 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r32);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36448
  function make36448(env) {
    return H.capture(function fn36448(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg2;
      const global_setTimeout = H.globalValue("setTimeout");
      const get_p = env.p;
      const value = get_p[5];
      const value2 = make38229(scope);
      const value3 = global_setTimeout(value2, value);
      env[1] = value3;
      return void 0;
    }, env);
  }

  // F36449
  function make36449(env) {
    return H.capture(function fn36449(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const global_setTimeout = H.globalValue("setTimeout");
      const get_p = env.p;
      const value = get_p[6];
      const value2 = make38230(scope);
      const value3 = global_setTimeout(value2, value);
      env[0] = value3;
      return void 0;
    }, env);
  }

  // F36450
  function make36450(env) {
    return H.capture(function fn36450(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const global_setTimeout = H.globalValue("setTimeout");
      const get_p = env.p;
      const value = get_p[7];
      const value2 = make38231(scope);
      const value3 = global_setTimeout(value2, value);
      env[1] = value3;
      return void 0;
    }, env);
  }

  // F36451
  function make36451(env) {
    return H.capture(function fn36451(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const global_setTimeout = H.globalValue("setTimeout");
      const get_p = env.p;
      const value = get_p[7];
      const value2 = make38232(scope);
      const value3 = global_setTimeout(value2, value);
      env[0] = value3;
      return void 0;
    }, env);
  }

  // F36452
  function make36452(env) {
    return H.capture(function fn36452() {
      return null;
    }, env);
  }

  // F36453
  function make36453(env) {
    return H.capture(function fn36453() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r0 = env;
      r3 = r0[9];
      r0 = "";
      r1 = r0;
      if (!(!(typeof r3 === "string"))) {
        r2 = r3.trim;
        r1 = Reflect.apply(r2, r3, []);
      }
      r3 = new RegExp("^(\\[[^\\]]+\\]|[^\\s/:]+):\\d+$", "");
      r2 = r3.test;
      r2 = Reflect.apply(r2, r3, [r1]);
      if (r2) {
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F36454
  function make36454(env) {
    return H.capture(function fn36454() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r0 = env;
      r3 = r0[12];
      r0 = "";
      r1 = r0;
      if (!(!(typeof r3 === "string"))) {
        r2 = r3.trim;
        r4 = Reflect.apply(r2, r3, []);
        r3 = r4.replace;
        r2 = new RegExp("\\/+$", "");
        r1 = Reflect.apply(r3, r4, [r2, r0]);
      }
      r3 = new RegExp("^https?:\\/\\/", "i");
      r2 = r3.test;
      r2 = Reflect.apply(r2, r3, [r1]);
      if (r2) {
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F36455
  function make36455(env) {
    return H.capture(function fn36455(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = env;
      r3 = r2[14];
      r0 = !r3;
      if (r3) {
        r5 = arg1;
        r4 = r5.replace;
        r7 = "";
        r3 = new RegExp("^https?:\\/\\/", "i");
        r5 = Reflect.apply(r4, r5, [r3, r7]);
        r4 = r5.split;
        r3 = new RegExp("[/?#]", "");
        r3 = Reflect.apply(r4, r5, [r3]);
        r6 = r3[0];
        r3 = r6.includes;
        r4 = "[";
        r3 = Reflect.apply(r3, r6, [r4]);
        if (!(r3)) {
          r3 = r6.toLowerCase;
          r8 = Reflect.apply(r3, r6, []);
          r5 = r8.replace;
          r3 = new RegExp(":$", "");
          r3 = Reflect.apply(r5, r8, [r3, r7]);
        } else {
          r5 = r6.trim;
          r6 = Reflect.apply(r5, r6, []);
          r5 = r6.toLowerCase;
          r8 = Reflect.apply(r5, r6, []);
          r6 = r8.replace;
          r5 = new RegExp("^\\[", "");
          r8 = Reflect.apply(r6, r8, [r5, r7]);
          r6 = r8.replace;
          r5 = new RegExp("\\]$", "");
          r3 = Reflect.apply(r6, r8, [r5, r7]);
        }
        r6 = r2[14];
        r5 = r6.replace;
        r2 = new RegExp("^https?:\\/\\/", "i");
        r6 = Reflect.apply(r5, r6, [r2, r7]);
        r5 = r6.split;
        r2 = new RegExp("[/?#]", "");
        r2 = Reflect.apply(r5, r6, [r2]);
        r5 = r2[0];
        r2 = r5.includes;
        r2 = Reflect.apply(r2, r5, [r4]);
        if (!(r2)) {
          r2 = r5.toLowerCase;
          r6 = Reflect.apply(r2, r5, []);
          r4 = r6.replace;
          r2 = new RegExp(":$", "");
          r2 = Reflect.apply(r4, r6, [r2, r7]);
        } else {
          r4 = r5.trim;
          r5 = Reflect.apply(r4, r5, []);
          r4 = r5.toLowerCase;
          r6 = Reflect.apply(r4, r5, []);
          r5 = r6.replace;
          r4 = new RegExp("^\\[", "");
          r6 = Reflect.apply(r5, r6, [r4, r7]);
          r5 = r6.replace;
          r4 = new RegExp("\\]$", "");
          r2 = Reflect.apply(r5, r6, [r4, r7]);
        }
        r0 = r3 !== r2;
      }
      return r0;
    }, env);
  }

  // F36456
  function make36456(env) {
    return H.capture(function fn36456(arg1) {
      var r0, r1;
      r1 = arg1;
      r0 = null;
      if (r1) {
        r1 = env;
        r0 = r1[2];
      }
      return r0;
    }, env);
  }

  // F36457
  function make36457(env) {
    return H.capture(function fn36457(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const global_setTimeout = H.globalValue("setTimeout");
      const value = env[50];
      const value2 = make38233(scope);
      return global_setTimeout(value2, value);
    }, env);
  }

  // F36458
  function make36458(env) {
    return H.capture(function fn36458(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = arg1;
      if (!(r1)) {
        r2 = globalThis;
        r4 = H.globalValue("Promise");
        r3 = void 0;
        r0 = void 0;
        r5 = make38234(r0);
        r6 = r3;
        r2 = Reflect.construct(r4, [r5]);
        r1 = H.isObject(r2) ? r2 : r3;
      }
      return r1;
    }, env);
  }

  // F36459
  function make36459(env) {
    return H.capture(function fn36459(arg1) {
      var r0, r1;
      r1 = arg1;
      r0 = null;
      if (r1) {
        r1 = env;
        r0 = r1[2];
      }
      return r0;
    }, env);
  }

  // F36460
  function make36460(env) {
    return H.capture(function fn36460(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const global_setTimeout = H.globalValue("setTimeout");
      const value = env[50];
      const value2 = make38235(scope);
      return global_setTimeout(value2, value);
    }, env);
  }

  // F36461
  function make36461(env) {
    return H.capture(function fn36461(arg1) {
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
              r3 = make38236(r1);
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

  // F36462 · stillCurrent
  function make36462(env) {
    return H.capture(function stillCurrent() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r3 = env.p;
      r4 = r3[0];
      r3 = r3[1];
      r5 = r3[10];
      r1 = void 0;
      r5 = Reflect.apply(r4, r1, [r5]);
      r6 = r5.sessionDeviceId;
      r5 = r2[0];
      r6 = Reflect.apply(r6, r1, [r5]);
      r5 = r2[2];
      r0 = r6 === r5;
      if (r0) {
        r3 = r3[11];
        r3 = Reflect.apply(r4, r1, [r3]);
        r4 = r3.routeFactsGeneration;
        r3 = r2[2];
        r3 = Reflect.apply(r4, r1, [r3]);
        r2 = r2[3];
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F36463 · allowedDirect
  function make36463(env) {
    return H.capture(function allowedDirect(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r2 = env;
      r3 = env.p;
      r7 = r3[0];
      r6 = r3[1];
      r3 = r6[14];
      r1 = void 0;
      r3 = Reflect.apply(r7, r1, [r3]);
      r4 = r3.splitDirectCandidates;
      r3 = arg1;
      r3 = Reflect.apply(r4, r1, [r3]);
      r4 = r2[1];
      r4 = r4.skipInternalLan;
      if (!(r4)) {
        r5 = r3.lan;
      } else {
        r5 = [];
      }
      r4 = r2[6];
      r8 = "direct";
      if (!(r4 === r8)) {
        r4 = r6[17];
        r4 = Reflect.apply(r7, r1, [r4]);
        r10 = r4.discoveryAllowed;
        r9 = r2[6];
        r4 = "lan";
        r4 = Reflect.apply(r10, r1, [r9, r4]);
        r9 = r5;
        if (!(r4)) {
          r9 = [];
        }
        r4 = [];
        r11 = 0;
        r13 = r4;
        r12 = r9;
        r0 = H.append(r13, r12, r11);
        r6 = r6[17];
        r6 = Reflect.apply(r7, r1, [r6]);
        r7 = r6.discoveryAllowed;
        r6 = r2[6];
        r6 = Reflect.apply(r7, r1, [r6, r8]);
        if (!(r6)) {
          r6 = [];
        } else {
          r6 = r3.wan;
        }
        r13 = r4;
        r12 = r6;
        r11 = r0;
        r0 = H.append(r13, r12, r11);
        return r4;
      }
      r4 = [];
      r11 = 0;
      r13 = r4;
      r12 = r5;
      r11 = H.append(r13, r12, r11);
      r12 = r3.wan;
      r13 = r4;
      r0 = H.append(r13, r12, r11);
      r3 = r4.filter;
      r2 = make38237(r2);
      r2 = Reflect.apply(r3, r4, [r2]);
      return r2;
    }, env);
  }

  // F36464 · absorbIpv6
  function make36464(env) {
    return H.capture(function absorbIpv6(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = arg1;
      r1 = r4.length;
      r0 = void 0;
      if (!(r1)) {
        return r0;
      }
      r2 = env;
      r1 = env.p;
      r3 = r1[0];
      r1 = r1[1];
      r5 = r1[15];
      r5 = Reflect.apply(r3, r0, [r5]);
      r6 = r5.mergeAddressCandidates;
      r5 = r2[12];
      r5 = Reflect.apply(r6, r0, [r4, r5]);
      r2[12] = r5;
      r5 = r2[8];
      if (r5) {
        r1 = r1[15];
        r1 = Reflect.apply(r3, r0, [r1]);
        r3 = r1.mergeAddressCandidates;
        r1 = r2[11];
        r1 = Reflect.apply(r3, r0, [r4, r1]);
        r2[11] = r1;
      }
      return r0;
    }, env);
  }

  // F36465
  function make36465(env) {
    return H.capture(function fn36465() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make38238(scope);
      const value3 = get_default(value2);
      scope[0] = value3;
      return make38239(scope);
    }, env);
  }

  // F36466
  function make36466(env) {
    return H.capture(function fn36466(arg1) {
      const value = env[18];
      const get_includes = value.includes;
      const value2 = Reflect.apply(get_includes, value, [arg1]);
      return !value2;
    }, env);
  }

  // F36467
  function make36467(env) {
    return H.capture(function fn36467(arg1) {
      return arg1.base;
    }, env);
  }

  // F36468
  function make36468(env) {
    return H.capture(function fn36468(arg1) {
      const get_base = arg1.base;
      const value = env[23];
      return get_base === value;
    }, env);
  }

  // F36469 · postPair
  function make36469(env) {
    return H.capture(function postPair(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r5 = env;
      r3 = arg1;
      r2 = r5[15];
      r1 = r2.get;
      r7 = Reflect.apply(r1, r2, [r3]);
      r0 = null;
      if (!(!(r7 == r0))) {
        r7 = r3.base;
      }
      r1 = env.p;
      r2 = r1[0];
      r1 = r1[1];
      r4 = r1[9];
      r0 = void 0;
      r4 = Reflect.apply(r2, r0, [r4]);
      r4 = r4.requestWithTimeout;
      r8 = r3.mode;
      r3 = "/__lan_pair";
      r6 = "relay";
      if (!(!(r8 === r6))) {
        r6 = r1[19];
        r6 = Reflect.apply(r2, r0, [r6]);
        r8 = r6.API_BASE;
        r1 = r1[19];
        r1 = Reflect.apply(r2, r0, [r1]);
        r1 = r1.PATH;
        r6 = r1.pair;
        r1 = globalThis;
        r1 = H.globalValue("HermesInternal");
        r2 = r1.concat;
        r1 = "";
        r3 = Reflect.apply(r2, r1, [r8, r6]);
      }
      r6 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r2 = r1.concat;
      r1 = "";
      r3 = Reflect.apply(r2, r1, [r7, r3]);
      r7 = r5[5];
      r2 = r1;
      if (!(!(typeof r7 === "string"))) {
        r1 = r7.trim;
        r2 = Reflect.apply(r1, r7, []);
      }
      if (!(r2)) {
        r8 = {};
      } else {
        r1 = {"X-Dsh-Instance": null};
        r1["X-Dsh-Instance"] = r2;
        r8 = r1;
      }
      r2 = arg2;
      r1 = {method: "POST", headers: null, body: null};
      r7 = {"content-type": "application/json"};
      r11 = r7;
      r10 = r8;
      r8 = H.spread(r11, r10);
      r1.headers = r7;
      r7 = H.globalValue("JSON");
      r6 = r7.stringify;
      r5 = r5[14];
      r5 = Reflect.apply(r6, r7, [r5]);
      r1.body = r5;
      r1 = Reflect.apply(r4, r0, [r3, r1, r2]);
      return r1;
    }, env);
  }

  // F36470
  function make36470(env) {
    return H.capture(function fn36470() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make38240(scope);
      const value3 = get_default(value2);
      scope[0] = value3;
      return make38241(scope);
    }, env);
  }

  // F36471 · throttledRetryDelay
  function make36471(env) {
    return H.capture(function throttledRetryDelay(arg1) {
    }, env);
  }

  // F36472
  function make36472(env) {
    return H.capture(function fn36472() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make38242(scope);
      const value3 = get_default(value2);
      scope[0] = value3;
      return make38243(scope);
    }, env);
  }

  // F36473
  function make36473(env) {
    return H.capture(function fn36473(arg1) {
      const get_mode = arg1.mode;
      return get_mode !== "relay";
    }, env);
  }

  // F36474
  function make36474(env) {
    return H.capture(function fn36474() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make38244(scope);
      const value3 = get_default(value2);
      scope[0] = value3;
      return make38245(scope);
    }, env);
  }

  // F36475
  function make36475(env) {
    return H.capture(function fn36475() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make38246(scope);
      const value3 = get_default(value2);
      scope[0] = value3;
      return make38247(scope);
    }, env);
  }

  // F36476
  function make36476(env) {
    return H.capture(function fn36476() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make38248(scope);
      const value3 = get_default(value2);
      scope[0] = value3;
      return make38249(scope);
    }, env);
  }

  // F36477
  function make36477(env) {
    return H.capture(function fn36477(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r0 = H.scope(env);
              r1 = arg1;
              r0[0] = r1;
              r1 = arg2;
              r0[1] = r1;
              r1 = r2[22];
              r1 = r1.length;
              r0[2] = r1;
              r3 = false;
              r0[3] = r3;
              r1 = make38250(r0);
              r0[4] = r1;
              r4 = [];
              r0[5] = r4;
              r0[6] = r3;
              r3 = make38251(r0);
              r0[7] = r3;
              r5 = make38252(r0);
              r0 = r2[22];
              r3 = r0;
              r4 = H.begin(r3);
              r0 = void 0;
            case 86:
              handler = -1;
              r6 = r3;
              step = H.next(r4); if (step) { r6 = step.value; } else { r4 = r6 = void 0; };
              r7 = r4;
              if (r7 === r0) { block = 114; continue; }
              handler = 107;
              r6 = Reflect.apply(r5, r0, [r6]);
              block = 86; continue;
            case 107:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 114:
              handler = -1;
              r2 = r2[22];
              r3 = r2.length;
              r2 = 0;
              if (!(r3 === r2)) { block = 133; continue; }
              r1 = Reflect.apply(r1, r0, []);
            case 133:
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

  // F36478
  function make36478(env) {
    return H.capture(function fn36478() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r1 = r2[0];
            r0 = r1.directUrl;
            if (!(typeof r0 === "string")) { block = 39; continue; }
            r3 = r1.directUrl;
            r0 = r3.trim;
            r0 = Reflect.apply(r0, r3, []);
            if (r0) { block = 82; continue; }
          case 39:
            r0 = r2[37];
            r3 = r0.directUrl;
            r0 = "";
            if (!(typeof r3 === "string")) { block = 80; continue; }
            r2 = r2[37];
            r3 = r2.directUrl;
            r2 = r3.trim;
            r0 = Reflect.apply(r2, r3, []);
          case 80:
            block = 97; continue;
          case 82:
            r2 = r1.directUrl;
            r1 = r2.trim;
            r0 = Reflect.apply(r1, r2, []);
          case 97:
            r2 = new RegExp("^https?:\\/\\/[^\\s/]+", "i");
            r1 = r2.test;
            r1 = Reflect.apply(r1, r2, [r0]);
            r4 = "";
            r3 = r0;
            r0 = r4;
            if (!r1) { block = 159; continue; }
            r2 = r3.replace;
            r1 = new RegExp("\\/+$", "");
            r0 = Reflect.apply(r2, r3, [r1, r4]);
          case 159:
            return r0;
        }
      }
    }, env);
  }

  // F36479
  function make36479(env) {
    return H.capture(function fn36479(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = env;
      r3 = r2[43];
      r0 = !r3;
      if (r3) {
        r5 = arg1;
        r4 = r5.replace;
        r7 = "";
        r3 = new RegExp("^https?:\\/\\/", "i");
        r5 = Reflect.apply(r4, r5, [r3, r7]);
        r4 = r5.split;
        r3 = new RegExp("[/?#]", "");
        r3 = Reflect.apply(r4, r5, [r3]);
        r6 = r3[0];
        r3 = r6.includes;
        r4 = "[";
        r3 = Reflect.apply(r3, r6, [r4]);
        if (!(r3)) {
          r3 = r6.toLowerCase;
          r8 = Reflect.apply(r3, r6, []);
          r5 = r8.replace;
          r3 = new RegExp(":$", "");
          r3 = Reflect.apply(r5, r8, [r3, r7]);
        } else {
          r5 = r6.trim;
          r6 = Reflect.apply(r5, r6, []);
          r5 = r6.toLowerCase;
          r8 = Reflect.apply(r5, r6, []);
          r6 = r8.replace;
          r5 = new RegExp("^\\[", "");
          r8 = Reflect.apply(r6, r8, [r5, r7]);
          r6 = r8.replace;
          r5 = new RegExp("\\]$", "");
          r3 = Reflect.apply(r6, r8, [r5, r7]);
        }
        r6 = r2[43];
        r5 = r6.replace;
        r2 = new RegExp("^https?:\\/\\/", "i");
        r6 = Reflect.apply(r5, r6, [r2, r7]);
        r5 = r6.split;
        r2 = new RegExp("[/?#]", "");
        r2 = Reflect.apply(r5, r6, [r2]);
        r5 = r2[0];
        r2 = r5.includes;
        r2 = Reflect.apply(r2, r5, [r4]);
        if (!(r2)) {
          r2 = r5.toLowerCase;
          r6 = Reflect.apply(r2, r5, []);
          r4 = r6.replace;
          r2 = new RegExp(":$", "");
          r2 = Reflect.apply(r4, r6, [r2, r7]);
        } else {
          r4 = r5.trim;
          r5 = Reflect.apply(r4, r5, []);
          r4 = r5.toLowerCase;
          r6 = Reflect.apply(r4, r5, []);
          r5 = r6.replace;
          r4 = new RegExp("^\\[", "");
          r6 = Reflect.apply(r5, r6, [r4, r7]);
          r5 = r6.replace;
          r4 = new RegExp("\\]$", "");
          r2 = Reflect.apply(r5, r6, [r4, r7]);
        }
        r0 = r3 !== r2;
      }
      return r0;
    }, env);
  }

  // F36480
  function make36480(env) {
    return H.capture(function fn36480(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = arg1;
      r2 = r3.replace;
      r6 = "";
      r1 = new RegExp("^https?:\\/\\/", "i");
      r3 = Reflect.apply(r2, r3, [r1, r6]);
      r2 = r3.split;
      r1 = new RegExp("[/?#]", "");
      r1 = Reflect.apply(r2, r3, [r1]);
      r4 = r1[0];
      r1 = r4.includes;
      r3 = "[";
      r1 = Reflect.apply(r1, r4, [r3]);
      if (!(r1)) {
        r1 = r4.toLowerCase;
        r5 = Reflect.apply(r1, r4, []);
        r2 = r5.replace;
        r1 = new RegExp(":$", "");
        r2 = Reflect.apply(r2, r5, [r1, r6]);
      } else {
        r1 = r4.trim;
        r4 = Reflect.apply(r1, r4, []);
        r1 = r4.toLowerCase;
        r5 = Reflect.apply(r1, r4, []);
        r4 = r5.replace;
        r1 = new RegExp("^\\[", "");
        r5 = Reflect.apply(r4, r5, [r1, r6]);
        r4 = r5.replace;
        r1 = new RegExp("\\]$", "");
        r2 = Reflect.apply(r4, r5, [r1, r6]);
      }
      r1 = env;
      r1 = r1[36];
      r5 = r1.base;
      r4 = r5.replace;
      r1 = new RegExp("^https?:\\/\\/", "i");
      r5 = Reflect.apply(r4, r5, [r1, r6]);
      r4 = r5.split;
      r1 = new RegExp("[/?#]", "");
      r1 = Reflect.apply(r4, r5, [r1]);
      r4 = r1[0];
      r1 = r4.includes;
      r1 = Reflect.apply(r1, r4, [r3]);
      if (!(r1)) {
        r1 = r4.toLowerCase;
        r5 = Reflect.apply(r1, r4, []);
        r3 = r5.replace;
        r1 = new RegExp(":$", "");
        r1 = Reflect.apply(r3, r5, [r1, r6]);
      } else {
        r3 = r4.trim;
        r4 = Reflect.apply(r3, r4, []);
        r3 = r4.toLowerCase;
        r5 = Reflect.apply(r3, r4, []);
        r4 = r5.replace;
        r3 = new RegExp("^\\[", "");
        r5 = Reflect.apply(r4, r5, [r3, r6]);
        r4 = r5.replace;
        r3 = new RegExp("\\]$", "");
        r1 = Reflect.apply(r4, r5, [r3, r6]);
      }
      r0 = r2 === r1;
      return r0;
    }, env);
  }

  // F36481
  function make36481(env) {
    return H.capture(function fn36481() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r0 = r1[0];
      r5 = r0.tcpTarget;
      r2 = typeof r5 === "string";
      if (!(!(typeof r5 === "string"))) {
        r4 = new RegExp("^(\\[[^\\]]+\\]|[^\\s/:]+):\\d+$", "");
        r3 = r4.test;
        r2 = Reflect.apply(r3, r4, [r5]);
      }
      if (!(r2)) {
        r2 = r1[37];
        r5 = r2.tcpUrl;
        r3 = typeof r5 === "string";
        if (!(!(typeof r5 === "string"))) {
          r4 = new RegExp("^(\\[[^\\]]+\\]|[^\\s/:]+):\\d+$", "");
          r2 = r4.test;
          r3 = Reflect.apply(r2, r4, [r5]);
        }
        r2 = "";
        if (r3) {
          r1 = r1[37];
          r2 = r1.tcpUrl;
        }
      } else {
        r2 = r0.tcpTarget;
      }
      if (!(r2)) {
        r0 = {};
      } else {
        r1 = {tcpTarget: null};
        r1.tcpTarget = r2;
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F36482
  function make36482(env) {
    return H.capture(function fn36482(arg1) {
      const value = {};
      H.spread(value, arg1);
      return value;
    }, env);
  }

  // F36483
  function make36483(env) {
    return H.capture(function fn36483() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r7 = env;
      r1 = r7[3];
      if (!(r1)) {
        r2 = r7[36];
        r3 = r2.mode;
        r4 = "";
        r2 = "relay";
        if (!(!(r3 === r2))) {
          r2 = r7[36];
          r4 = r2.base;
        }
      } else {
        r2 = r7[0];
        r3 = r2.relayBaseUrl;
        r2 = r3.trim;
        r6 = Reflect.apply(r2, r3, []);
        r5 = r6.replace;
        r3 = "";
        r2 = new RegExp("\\/+$", "");
        r4 = Reflect.apply(r5, r6, [r2, r3]);
      }
      r2 = env.p;
      r5 = r2[27];
      r6 = globalThis;
      r10 = H.globalValue("Array");
      r9 = r10.isArray;
      r3 = r7[0];
      r8 = r3.relayUrls;
      r8 = Reflect.apply(r9, r10, [r8]);
      if (!(r8)) {
        r8 = [];
      } else {
        r8 = r3.relayUrls;
      }
      r3 = [];
      r11 = 0;
      r13 = r3;
      r12 = r8;
      r0 = H.append(r13, r12, r11);
      r7 = r7[37];
      r9 = r7.relayUrls;
      r7 = H.globalValue("Array");
      r6 = r7.isArray;
      r6 = Reflect.apply(r6, r7, [r9]);
      if (!(r6)) {
        r6 = [];
      } else {
        r8 = r9.flatMap;
        r1 = void 0;
        r7 = make22503(r1);
        r6 = Reflect.apply(r8, r9, [r7]);
      }
      r13 = r3;
      r12 = r6;
      r11 = r0;
      r0 = H.append(r13, r12, r11);
      r1 = void 0;
      r3 = Reflect.apply(r5, r1, [r3]);
      r5 = r2[0];
      r2 = r2[1];
      r2 = r2[15];
      r2 = Reflect.apply(r5, r1, [r2]);
      r2 = r2.relayAddressesWithPrimary;
      r5 = Reflect.apply(r2, r1, [r3, r4]);
      r2 = {relayConfiguredUrls: null};
      r2.relayConfiguredUrls = r5;
      r3 = r5.length;
      if (!(r3)) {
        r3 = {};
      } else {
        r4 = {relayBaseUrl: null};
        r6 = r5[0];
        r4.relayBaseUrl = r6;
        r3 = r4;
      }
      r13 = r2;
      r12 = r3;
      r3 = H.spread(r13, r12);
      r3 = r5.length;
      r0 = 1;
      if (!(r3 > r0)) {
        r3 = {};
      } else {
        r4 = {relayUrls: null};
        r4.relayUrls = r5;
        r3 = r4;
      }
      r13 = r2;
      r12 = r3;
      r3 = H.spread(r13, r12);
      return r2;
    }, env);
  }

  // F36484
  function make36484(env) {
    return H.capture(function fn36484() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r0 = env;
            r0 = r0[37];
            r0 = r0.control;
            if (!r0) { block = 206; continue; }
            if (!(typeof r0 === "object")) { block = 206; continue; }
            r1 = r0.url;
            r4 = "";
            r3 = r4;
            if (!(typeof r1 === "string")) { block = 86; continue; }
            r2 = r0.url;
            r1 = r2.trim;
            r5 = Reflect.apply(r1, r2, []);
            r2 = r5.replace;
            r1 = new RegExp("\\/+$", "");
            r3 = Reflect.apply(r2, r5, [r1, r4]);
          case 86:
            r1 = r0.token;
            r2 = r4;
            if (!(typeof r1 === "string")) { block = 118; continue; }
            r5 = r0.token;
            r1 = r5.trim;
            r2 = Reflect.apply(r1, r5, []);
          case 118:
            r1 = r0.readToken;
            if (!(typeof r1 === "string")) { block = 147; continue; }
            r1 = r0.readToken;
            r0 = r1.trim;
            r4 = Reflect.apply(r0, r1, []);
          case 147:
            if (!r3) { block = 153; continue; }
            if (r2) { block = 157; continue; }
          case 153:
            r0 = {};
            block = 204; continue;
          case 157:
            r1 = {controlBaseUrl: null, controlToken: null};
            r1.controlBaseUrl = r3;
            r1.controlToken = r2;
            if (r4) { block = 178; continue; }
            r2 = {};
            block = 191; continue;
          case 178:
            r3 = {controlReadToken: null};
            r3.controlReadToken = r4;
            r2 = r3;
          case 191:
            r7 = r1;
            r6 = r2;
            r2 = H.spread(r7, r6);
            r0 = r1;
          case 204:
            return r0;
          case 206:
            r0 = {};
            return r0;
        }
      }
    }, env);
  }

  // F36485
  function make36485(env) {
    return H.capture(function fn36485() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env.p;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[29];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r2 = r1.sanitizePermissions;
      r1 = env;
      r1 = r1[37];
      r1 = r1.permissions;
      r3 = Reflect.apply(r2, r0, [r1]);
      if (!(!(r3 === r0))) {
        r1 = {};
      } else {
        r2 = {permissions: null};
        r2.permissions = r3;
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F36486
  function make36486(env) {
    return H.capture(function fn36486() {
      const scope = H.scope(env);
      scope[8] = 0;
      scope[9] = 0;
      scope[7] = 0;
      return H.generator(make38253(scope));
    }, env);
  }

  // F38229
  function make38229(env) {
    return H.capture(function fn38229() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env.p.p;
      r3 = r2[12];
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, []);
      r3 = env;
      r3 = r3[0];
      r6 = r2[15];
      r4 = env.p;
      r5 = r4[0];
      r4 = "svc.pair.failed";
      r5 = Reflect.apply(r5, r0, [r4]);
      r4 = void 0;
      if (!(typeof r6 === "function")) {
        r7 = "Trying to call a non-function";
        r4 = H.invalid(r7);
      }
      r2 = r2[74];
      r2 = H.proto(r2);
      r4 = void 0;
      r8 = r4;
      r7 = r5;
      r2 = Reflect.construct(r2, [r7], r6);
      r2 = H.isObject(r2) ? r2 : r4;
      r4 = H.EMPTY;
      if (r4 !== H.EMPTY) H.invalid('Repeated super call');
      r4 = "PairTimeoutError";
      r2.name = r4;
      r2 = Reflect.apply(r3, r0, [r2]);
      return r0;
    }, env);
  }

  // F38230
  function make38230(env) {
    return H.capture(function fn38230() {
      const value = env[0];
      return value("timeout");
    }, env);
  }

  // F38231
  function make38231(env) {
    return H.capture(function fn38231() {
      const value = env[0];
      const get_p = env.p;
      const value2 = get_p[0];
      return value(value2);
    }, env);
  }

  // F38232
  function make38232(env) {
    return H.capture(function fn38232() {
      const value = env[0];
      return value(null);
    }, env);
  }

  // F38233
  function make38233(env) {
    return H.capture(function fn38233() {
      const value = env[0];
      return value(null);
    }, env);
  }

  // F38234
  function make38234(env) {
    return H.capture(function fn38234() {
      return void 0;
    }, env);
  }

  // F38235
  function make38235(env) {
    return H.capture(function fn38235() {
      const value = env[0];
      return value(null);
    }, env);
  }

  // F38236 · _loop
  function make38236(env) {
    return H.capture(function _loop(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env.p.p;
      const value2 = value[31];
      const get_p = env.p;
      const value3 = get_p[1];
      const value4 = get_p[2];
      const value5 = value2(arg1, value3, value4);
      const get_then = value5.then;
      const value6 = make38855(scope);
      Reflect.apply(get_then, value5, [value6]);
      return void 0;
    }, env);
  }

  // F38237
  function make38237(env) {
    return H.capture(function fn38237(arg1) {
      const value = env[0];
      const get_lanManualBaseUrl = value.lanManualBaseUrl;
      return arg1 === get_lanManualBaseUrl;
    }, env);
  }

  // F38238
  function make38238(env) {
    return H.capture(function fn38238(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make38856(scope));
    }, env);
  }

  // F38239
  function make38239(env) {
    return H.capture(function fn38239(arg1) {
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

  // F38240
  function make38240(env) {
    return H.capture(function fn38240(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make38857(scope));
    }, env);
  }

  // F38241 · attempt
  function make38241(env) {
    return H.capture(function attempt(arg1, arg2) {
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

  // F38242
  function make38242(env) {
    return H.capture(function fn38242(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make38858(scope));
    }, env);
  }

  // F38243 · attemptWithThrottle
  function make38243(env) {
    return H.capture(function attemptWithThrottle(arg1, arg2) {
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

  // F38244
  function make38244(env) {
    return H.capture(function fn38244(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make38859(scope));
    }, env);
  }

  // F38245
  function make38245(env) {
    return H.capture(function fn38245(arg1) {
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

  // F38246
  function make38246(env) {
    return H.capture(function fn38246(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[3] = 0;
      scope[6] = 0;
      scope[5] = 0;
      return H.generator(make38860(scope));
    }, env);
  }

  // F38247 · attemptCancellable
  function make38247(env) {
    return H.capture(function attemptCancellable(arg1, arg2) {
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

  // F38248
  function make38248(env) {
    return H.capture(function fn38248(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make38861(scope));
    }, env);
  }

  // F38249 · better
  function make38249(env) {
    return H.capture(function better(arg1, arg2) {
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

  // F38250 · finish
  function make38250(env) {
    return H.capture(function finish() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9;
      r1 = env;
      r0 = r1[3];
      if (!(r0)) {
        r0 = true;
        r1[3] = r0;
        r1 = r1[0];
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F38251 · flush
  function make38251(env) {
    return H.capture(function flush() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r0 = r1[3];
      if (!(r0)) {
        r2 = r1[5];
        r3 = r2.length;
        if (r3) {
          r4 = r2.sort;
          r0 = void 0;
          r3 = make38862(r0);
          r3 = Reflect.apply(r4, r2, [r3]);
          r3 = env.p;
          r5 = r3[29];
          r4 = r2[0];
          r4 = r4.response;
          r5.res = r4;
          r3 = r3[29];
          r2 = r2[0];
          r2 = r2.target;
          r3.winner = r2;
        }
        r2 = r1[4];
        if (!(typeof r2 === "function")) {
          r6 = "Trying to call a non-function";
          r2 = H.invalid(r6);
        }
        r0 = r1[3];
        if (!(r0)) {
          r0 = true;
          r1[3] = r0;
          r1 = r1[0];
          r0 = void 0;
          r1 = Reflect.apply(r1, r0, []);
        }
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F38252 · _loop2
  function make38252(env) {
    return H.capture(function _loop2(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const get_p = env.p;
      const value = get_p[23];
      const value2 = env.p.p;
      const value3 = value2[4];
      const value4 = value(arg1, value3);
      const get_then = value4.then;
      const scope2 = H.scope(scope);
      scope2[0] = void 0;
      const value5 = value2[2];
      const get_default = value5.default;
      const value6 = make39182(scope2);
      const value7 = get_default(value6);
      scope2[0] = value7;
      const value8 = make39183(scope2);
      const value9 = Reflect.apply(get_then, value4, [value8]);
      const get_catch = value9.catch;
      const value10 = make38863(env);
      Reflect.apply(get_catch, value9, [value10]);
      return void 0;
    }, env);
  }

  // F38253 · ?anon_0_
  function make38253(env) {
    return H.capture(function fn38253() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[9];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1389; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r21 = r2;
              r7 = 3;
              r20 = 4;
              r19 = 5;
              r5 = 1;
              r18 = 0;
              r17 = void 0;
              r16 = Infinity;
              r15 = globalThis;
              r14 = env.p;
              r13 = r14.p;
              r12 = null;
              r11 = 6;
              r10 = true;
              r9 = false;
              r8 = "relay";
              if (r21 === r7) { block = 1355; continue; }
            case 84:
              handler = 1294;
              r2 = r4;
              r1[9] = r4;
              r21 = r1[8];
              if (r18 === r21) { block = 917; continue; }
              if (r5 === r21) { block = 878; continue; }
              if (r4 === r21) { block = 351; continue; }
              if (r7 === r21) { block = 331; continue; }
              if (r20 === r21) { block = 311; continue; }
              if (r19 === r21) { block = 211; continue; }
              if (r3 === r5) { block = 202; continue; }
              if (r3 === r4) { block = 172; continue; }
              r1[7] = r18;
              r21 = r1[2];
              H.close(r21, false);
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 172:
              handler = 1294;
              r1[7] = r18;
              r21 = r1[2];
              H.close(r21, false);
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 202:
              handler = 1294;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 211:
              handler = 1294;
              r21 = r1[4];
              r22 = r1[5];
              r23 = r1[6];
              r6 = r23;
              r1[7] = r4;
              r21[17] = r23;
              r22 = r22.p;
              r23 = r22[10];
              r21 = r21[17];
              if (r23) { block = 309; continue; }
              r22 = r22[60];
              r22 = r21 instanceof r22;
              if (r22) { block = 288; continue; }
              r22 = r1[4];
              r22[15] = r9;
              r22 = r22[14];
              if (!(r22 == r12)) { block = 288; continue; }
              r23 = r1[4];
              r22 = r23[17];
              r23[14] = r22;
            case 288:
              handler = 1294;
              r23 = r1[4];
              r22 = r23[17];
              r23[13] = r22;
              r1[7] = r18;
              block = 664; continue;
            case 309:
              handler = 1294;
              throw r21;
            case 311:
              handler = 1294;
              r21 = r1[6];
              r6 = r21;
              r1[7] = r18;
              r22 = r1[2];
              H.close(r22, true);
              throw r21;
            case 331:
              handler = 1294;
              r21 = r1[6];
              r6 = r21;
              r1[7] = r18;
              r22 = r1[0];
              H.close(r22, true);
              throw r21;
            case 351:
              handler = 1294;
              if (r3 === r5) { block = 869; continue; }
              if (r3 === r4) { block = 850; continue; }
              r21 = r1[4];
              r22 = r1[5];
              r29 = r22[2];
              r24 = [];
              r30 = r24;
              r28 = 0;
              r22 = H.append(r30, r29, r28);
              r23 = r24.sort;
              r22 = make38868(r21);
              r24 = Reflect.apply(r23, r24, [r22]);
              r23 = r24.filter;
              r22 = make38869(r21);
              r22 = Reflect.apply(r23, r24, [r22]);
              r21[6] = r22;
              r21 = r21[6];
              r21 = r21.length;
              if (r21) { block = 446; continue; }
              r21 = r1[5];
              r23 = r21[2];
              block = 454; continue;
            case 446:
              handler = 1294;
              r21 = r1[4];
              r23 = r21[6];
            case 454:
              handler = 1294;
              r22 = r1[4];
              r21 = r1[5];
              r22[7] = r23;
              r23 = r21.p;
              r24 = r23[62];
              r23 = r21[0];
              r23 = Reflect.apply(r24, r17, [r23]);
              r22[8] = r23;
              r22[9] = r9;
              r22[10] = r9;
              r22[11] = r9;
              r21 = r21[2];
              r1[1] = r21;
              r22 = r21;
              r21 = H.begin(r22);
              r1[1] = r22;
              r1[0] = r21;
            case 521:
              handler = 1294;
              r22 = r1[1];
              r21 = r1[0];
              step = H.next(r21); if (step) { r22 = step.value; } else { r21 = r22 = void 0; };
              r1[0] = r21;
              if (r21 === r17) { block = 626; continue; }
              r21 = r1[4];
              r1[7] = r5;
              r21[12] = r22;
              r21 = r21[12];
              r21 = r21.mode;
              if (r21 === r8) { block = 612; continue; }
              r21 = r1[4];
              r23 = r21[8];
              r22 = r23.has;
              r21 = r21[12];
              r21 = r21.base;
              r22 = Reflect.apply(r22, r23, [r21]);
              r21 = r1[4];
              if (r22) { block = 606; continue; }
              r21[10] = r10;
              block = 620; continue;
            case 606:
              handler = 1294;
              r21[11] = r10;
              block = 620; continue;
            case 612:
              handler = 1294;
              r21 = r1[4];
              r21[9] = r10;
            case 620:
              handler = 1294;
              r1[7] = r18;
              block = 521; continue;
            case 626:
              handler = 1294;
              r21 = r1[4];
              r21[13] = r12;
              r21[14] = r12;
              r21[15] = r10;
              r21 = r21[7];
              r1[3] = r21;
              r22 = r21;
              r21 = H.begin(r22);
              r1[3] = r22;
              r1[2] = r21;
            case 664:
              handler = 1294;
              r21 = r1[3];
              r22 = r1[2];
              step = H.next(r22); if (step) { r21 = step.value; } else { r22 = r21 = void 0; };
              r1[2] = r22;
              if (r22 === r17) { block = 763; continue; }
              r22 = r1[4];
              r22[16] = r21;
              r21 = r1[5];
              r1[7] = r7;
              r24 = r21.p;
              r23 = r24[66];
              r25 = r24[70];
              r24 = r21[0];
              r22 = r22[16];
              r22 = Reflect.apply(r25, r17, [r24, r22]);
              r21 = r21[1];
              r22 = Reflect.apply(r23, r17, [r22, r21]);
              r1[8] = r11;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 763:
              handler = 1294;
              r21 = r1[4];
              r22 = r21[14];
              if (!(r22 === r12)) { block = 844; continue; }
              r22 = r21[15];
              if (r22) { block = 788; continue; }
              r22 = r21[13];
              throw r22;
            case 788:
              handler = 1294;
              r24 = r1[5];
              r22 = r24.p;
              r23 = r22[60];
              r24 = r24[1];
              r27 = r22[61];
              r26 = r21[9];
              r25 = r21[10];
              r22 = r21[11];
              r22 = Reflect.apply(r27, r17, [r26, r25, r22]);
              r30 = Reflect.apply(r24, r17, [r22]);
              r24 = void 0;
              r31 = void 0;
              r22 = Reflect.construct(r23, [r30]);
              throw r22;
            case 844:
              handler = 1294;
              r21 = r21[14];
              throw r21;
            case 850:
              handler = 1294;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 869:
              handler = 1294;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 878:
              handler = 1294;
              if (r3 === r5) { block = 908; continue; }
              if (!(r3 === r4)) { block = 1039; continue; }
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 908:
              handler = 1294;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 917:
              handler = 1294;
              if (r3 === r5) { block = 1285; continue; }
              if (r3 === r4) { block = 1266; continue; }
              r1[5] = r14;
              r21 = H.scope(r13);
              r1[4] = r21;
              r21[0] = r17;
              r21[1] = r17;
              r21[2] = r17;
              r21[3] = r17;
              r21[4] = r17;
              r21[5] = r17;
              r21[6] = r17;
              r21[7] = r17;
              r21[8] = r17;
              r21[9] = r17;
              r21[10] = r17;
              r21[11] = r17;
              r21[12] = r17;
              r21[13] = r17;
              r21[14] = r17;
              r21[15] = r17;
              r21[16] = r17;
              r23 = r14[2];
              r22 = r23.some;
              r21 = make38864(r17);
              r21 = Reflect.apply(r22, r23, [r21]);
              if (r21) { block = 1231; continue; }
            case 1039:
              handler = 1294;
              r24 = r1[4];
              r21 = r1[5];
              r24[0] = r16;
              r22 = H.globalValue("Map");
              r23 = void 0;
              r31 = r23;
              r22 = Reflect.construct(r22, []);
              r22 = H.isObject(r22) ? r22 : r23;
              r24[1] = r22;
              r22 = make38865(r17);
              r24[2] = r22;
              r25 = H.globalValue("Promise");
              r23 = void 0;
              r30 = make38866(r24);
              r31 = r23;
              r22 = Reflect.construct(r25, [r30]);
              r22 = H.isObject(r22) ? r22 : r23;
              r24[3] = r22;
              r23 = r21[2];
              r22 = r23.map;
              r21 = make38867(r24);
              r21 = Reflect.apply(r21, r17, []);
              r21 = Reflect.apply(r22, r23, [r21]);
              r24[4] = r21;
              r23 = H.globalValue("Promise");
              r22 = r23.allSettled;
              r21 = r24[4];
              r21 = Reflect.apply(r22, r23, [r21]);
              r24[5] = r21;
              r23 = H.globalValue("Promise");
              r22 = r23.race;
              r25 = r24[3];
              r21 = [];
              r21[0] = r25;
              r24 = r24[5];
              r21[1] = r24;
              r22 = Reflect.apply(r22, r23, [r21]);
              r1[8] = r4;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 1231:
              handler = 1294;
              r21 = r13[18];
              r22 = Reflect.apply(r21, r17, []);
              r1[8] = r5;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 1266:
              handler = 1294;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 1285:
              handler = 1294;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 1294:
              handler = -1;
              r21 = caught;
              r6 = r21;
              r1[6] = r21;
              r21 = r1[7];
              if (r18 === r21) { block = 1346; continue; }
              if (r5 === r21) { block = 1337; continue; }
              if (r4 === r21) { block = 1328; continue; }
              r1[8] = r19;
              block = 84; continue;
            case 1328:
              handler = -1;
              r1[8] = r20;
              block = 84; continue;
            case 1337:
              handler = -1;
              r1[8] = r7;
              block = 84; continue;
            case 1346:
              handler = -1;
              r2 = r7;
              r1[9] = r7;
              throw r6;
            case 1355:
              handler = -1;
              if (r3 === r5) { block = 1387; continue; }
              if (r3 === r4) { block = 1375; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1375:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1387:
              handler = -1;
              throw r0;
            case 1389:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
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

  // F38855
  function make38855(env) {
    return H.capture(function fn38855(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r5 = env.p;
      r2 = r5[2];
      if (!(r2)) {
        r4 = arg1;
        if (!(r4)) {
          r4 = r5[1];
          r0 = 1;
          r1 = r4 - r0;
          r5[1] = r1;
          r0 = 0;
          if (!(!(r1 === r0))) {
            r2 = true;
            r5[2] = r2;
            r4 = r5[0];
            r3 = null;
            r2 = void 0;
            r4 = Reflect.apply(r4, r2, [r3]);
          }
          r2 = void 0;
          return r2;
        }
        r4 = env;
        r2 = true;
        r5[2] = r2;
        r5 = r5[0];
        r4 = r4[0];
        r2 = void 0;
        r4 = Reflect.apply(r5, r2, [r4]);
        return r2;
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  // F38856 · ?anon_0_
  function make38856(env) {
    return H.capture(function fn38856(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 374; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 337; continue; }
              handler = 326;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 180; continue; }
              r5 = 1;
              if (r3 === r5) { block = 171; continue; }
              if (r3 === r4) { block = 152; continue; }
              r5 = r1[1];
              r5[0] = r0;
              r5 = r5[0];
              r7 = r5.identity;
              r5 = "ok";
              r7 = r7 === r5;
              if (!r7) { block = 133; continue; }
              r8 = r1[1];
              r5 = r1[2];
              r8 = r8[0];
              r8 = r8.instanceId;
              r5 = r5.p;
              r5 = r5[0];
              r5 = r5.instanceId;
              r7 = r8 === r5;
            case 133:
              handler = 326;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 152:
              handler = 326;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 171:
              handler = 326;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 180:
              handler = 326;
              r5 = 1;
              if (r3 === r5) { block = 317; continue; }
              if (r3 === r4) { block = 298; continue; }
              r8 = env.p;
              r1[2] = r8;
              r7 = H.scope(null);
              r1[1] = r7;
              r11 = r1[0];
              r10 = void 0;
              r7[0] = r10;
              r7 = r8.p.p;
              r9 = r7[43];
              r8 = r8.p;
              r8 = r8[0];
              r12 = r7[0];
              r7 = r7[1];
              r7 = r7[7];
              r7 = Reflect.apply(r12, r10, [r7]);
              r7 = r7.urlDialBase;
              r7 = Reflect.apply(r7, r10, [r11]);
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 298:
              handler = 326;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 317:
              handler = 326;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 326:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 337:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 372; continue; }
              if (r3 === r4) { block = 360; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 360:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 372:
              handler = -1;
              throw r0;
            case 374:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F38857 · ?anon_0_
  function make38857(env) {
    return H.capture(function fn38857(arg1, arg2) {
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
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 519; continue; }
              r0 = arg2;
              r3 = arg1;
              r17 = r2;
              r7 = 3;
              r5 = 1;
              r16 = 0;
              r15 = env.p;
              r14 = void 0;
              r13 = r15.p;
              r12 = globalThis;
              r11 = ": ";
              r10 = " ";
              r9 = "pair target ";
              r8 = null;
              if (r17 === r7) { block = 485; continue; }
            case 73:
              handler = 450;
              r2 = r4;
              r1[7] = r4;
              r17 = r1[6];
              if (r16 === r17) { block = 343; continue; }
              if (r5 === r17) { block = 158; continue; }
              if (r3 === r5) { block = 149; continue; }
              if (r3 === r4) { block = 126; continue; }
              r1[5] = r16;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 126:
              handler = 450;
              r1[5] = r16;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 149:
              handler = 450;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 158:
              handler = 450;
              r17 = r1[2];
              r18 = r1[4];
              r6 = r18;
              r1[5] = r16;
              r17[2] = r18;
              r20 = H.globalValue("String");
              r17 = r17[2];
              r18 = r17 == r8;
              r19 = void 0;
              if (r18) { block = 201; continue; }
              r19 = r17.message;
            case 201:
              handler = 450;
              if (r19) { block = 212; continue; }
              r17 = r1[2];
              r19 = r17[2];
            case 212:
              handler = 450;
              r17 = r1[2];
              r18 = r1[3];
              r19 = Reflect.apply(r20, r14, [r19]);
              r17[1] = r19;
              r18 = r18.p.p;
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[27];
              r18 = Reflect.apply(r19, r14, [r18]);
              r18 = r18.noteDiagnosticError;
              r20 = H.globalValue("Error");
              r19 = r17[0];
              r27 = r19.mode;
              r19 = r17[0];
              r25 = r19.base;
              r23 = r17[1];
              r17 = H.globalValue("HermesInternal");
              r17 = r17.concat;
              r28 = r9;
              r26 = r10;
              r24 = r11;
              r27 = Reflect.apply(r17, r28, [r27, r26, r25, r24, r23]);
              r19 = void 0;
              r28 = r19;
              r17 = Reflect.construct(r20, [r27]);
              r17 = H.isObject(r17) ? r17 : r19;
              r17 = Reflect.apply(r18, r14, [r17]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              return r17;
            case 343:
              handler = 450;
              if (r3 === r5) { block = 441; continue; }
              if (r3 === r4) { block = 422; continue; }
              r1[3] = r15;
              r17 = H.scope(null);
              r1[2] = r17;
              r19 = r1[0];
              r17[0] = r19;
              r18 = r1[1];
              r17[1] = r14;
              r1[5] = r5;
              r17 = r13[16];
              r18 = Reflect.apply(r17, r14, [r19, r18]);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 422:
              handler = 450;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 441:
              handler = 450;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 450:
              handler = -1;
              r17 = caught;
              r6 = r17;
              r1[4] = r17;
              r17 = r1[5];
              if (r16 === r17) { block = 476; continue; }
              r1[6] = r5;
              block = 73; continue;
            case 476:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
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
              r1[7] = r0;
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

  // F38858 · ?anon_0_
  function make38858(env) {
    return H.capture(function fn38858(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 669; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 632; continue; }
              handler = 621;
              r2 = r4;
              r1[5] = r4;
              r5 = r1[4];
              r9 = 0;
              if (r9 === r5) { block = 497; continue; }
              r8 = 1;
              if (r8 === r5) { block = 311; continue; }
              if (r4 === r5) { block = 189; continue; }
              if (r3 === r8) { block = 180; continue; }
              if (r3 === r4) { block = 161; continue; }
              r5 = r1[2];
              r5[2] = r0;
              r7 = r5[3];
              r7 = r7 + r8;
              r5[3] = r7;
              r7 = r1[3];
              r10 = r5[3];
              r7 = r7.p;
              r7 = r7[18];
              if (!(r10 < r7)) { block = 383; continue; }
              r7 = r5[2];
              if (!r7) { block = 383; continue; }
              r5 = r5[2];
              r7 = r5.status;
              r5 = 429;
              if (r7 === r5) { block = 410; continue; }
              block = 383; continue;
            case 161:
              handler = 621;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 180:
              handler = 621;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 189:
              handler = 621;
              if (r3 === r8) { block = 302; continue; }
              if (r3 === r4) { block = 283; continue; }
              r10 = r1[3];
              r5 = r10.p.p;
              r7 = r5[10];
              if (r7) { block = 267; continue; }
              r7 = r1[2];
              r10 = r10.p;
              r12 = r10[17];
              r11 = r7[0];
              r10 = r7[1];
              r7 = void 0;
              r10 = Reflect.apply(r12, r7, [r11, r10]);
              r1[4] = r6;
              r2 = r8;
              r1[5] = r8;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r10;
              return r7;
            case 267:
              handler = 621;
              r7 = r5[8];
              r5 = void 0;
              r15 = void 0;
              r5 = Reflect.construct(r7, []);
              throw r5;
            case 283:
              handler = 621;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 302:
              handler = 621;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 311:
              handler = 621;
              if (r3 === r8) { block = 488; continue; }
              if (r3 === r4) { block = 469; continue; }
              r5 = r1[2];
              r7 = r1[3];
              r5[2] = r0;
              r5[3] = r9;
              r9 = r5[3];
              r7 = r7.p;
              r7 = r7[18];
              if (!(r9 < r7)) { block = 383; continue; }
              r7 = r5[2];
              if (!r7) { block = 383; continue; }
              r5 = r5[2];
              r7 = r5.status;
              r5 = 429;
              if (r7 === r5) { block = 410; continue; }
            case 383:
              handler = 621;
              r5 = r1[2];
              r7 = r5[2];
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 410:
              handler = 621;
              r5 = r1[2];
              r7 = globalThis;
              r9 = H.globalValue("Promise");
              r7 = void 0;
              r14 = make39180(r5);
              r15 = r7;
              r5 = Reflect.construct(r9, [r14]);
              r1[4] = r4;
              r2 = r8;
              r1[5] = r8;
              handler = -1;
              r7 = H.isObject(r5) ? r5 : r7;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 469:
              handler = 621;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 488:
              handler = 621;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 497:
              handler = 621;
              r5 = 1;
              if (r3 === r5) { block = 612; continue; }
              if (r3 === r4) { block = 593; continue; }
              r7 = env.p;
              r1[3] = r7;
              r7 = r7.p;
              r11 = H.scope(r7);
              r1[2] = r11;
              r10 = r1[0];
              r11[0] = r10;
              r9 = r1[1];
              r11[1] = r9;
              r8 = void 0;
              r11[2] = r8;
              r11[3] = r8;
              r7 = r7[17];
              r7 = Reflect.apply(r7, r8, [r10, r9]);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 593:
              handler = 621;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 612:
              handler = 621;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 621:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 632:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 667; continue; }
              if (r3 === r4) { block = 655; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 655:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 667:
              handler = -1;
              throw r0;
            case 669:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F38859 · ?anon_0_
  function make38859(env) {
    return H.capture(function fn38859(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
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
              if (r0 === r4) { block = 428; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 391; continue; }
              handler = 380;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 165; continue; }
              r5 = 1;
              if (r3 === r5) { block = 156; continue; }
              if (r3 === r4) { block = 137; continue; }
              r5 = r1[1];
              r5[1] = r0;
              r7 = r5[1];
              if (!r7) { block = 118; continue; }
              r7 = r1[2];
              r7 = r7.p;
              r9 = r7[15];
              r8 = r9.set;
              r7 = r5[0];
              r5 = r5[1];
              r5 = r5.baseUrl;
              r5 = Reflect.apply(r8, r9, [r7, r5]);
            case 118:
              handler = 380;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 137:
              handler = 380;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 156:
              handler = 380;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 165:
              handler = 380;
              r5 = 1;
              if (r3 === r5) { block = 371; continue; }
              if (r3 === r4) { block = 352; continue; }
              r8 = env.p;
              r1[2] = r8;
              r9 = H.scope(null);
              r1[1] = r9;
              r7 = r1[0];
              r9[0] = r7;
              r10 = void 0;
              r9[1] = r10;
              r11 = r7.mode;
              r9 = "relay";
              if (r11 === r9) { block = 333; continue; }
              r8 = r8.p.p;
              r11 = r8[0];
              r9 = r8[1];
              r9 = r9[7];
              r9 = Reflect.apply(r11, r10, [r9]);
              r9 = r9.parseHttpForwardTarget;
              r7 = r7.base;
              r7 = Reflect.apply(r9, r10, [r7]);
              if (r7) { block = 285; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r9 = {value: void 0, done: true};
              return r9;
            case 285:
              handler = 380;
              r9 = r8[22];
              r8 = r7.host;
              r7 = r7.port;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 333:
              handler = 380;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 352:
              handler = 380;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 371:
              handler = 380;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 380:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 391:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 426; continue; }
              if (r3 === r4) { block = 414; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 414:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 426:
              handler = -1;
              throw r0;
            case 428:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F38860 · ?anon_0_
  function make38860(env) {
    return H.capture(function fn38860(arg1, arg2) {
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
              if (r0 === r4) { block = 496; continue; }
              r0 = arg2;
              r3 = arg1;
              r13 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = void 0;
              r10 = globalThis;
              r9 = env.p;
              r8 = r9.p.p;
              if (r13 === r7) { block = 462; continue; }
            case 55:
              handler = 427;
              r2 = r4;
              r1[6] = r4;
              r13 = r1[3];
              if (r12 === r13) { block = 207; continue; }
              if (r5 === r13) { block = 176; continue; }
              if (r3 === r5) { block = 167; continue; }
              if (r3 === r4) { block = 126; continue; }
              r1[5] = r12;
              r13 = r1[2];
              r14 = r13[0];
              r13 = r14.release;
              r13 = Reflect.apply(r13, r14, []);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 126:
              handler = 427;
              r1[5] = r12;
              r13 = r1[2];
              r14 = r13[0];
              r13 = r14.release;
              r13 = Reflect.apply(r13, r14, []);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 167:
              handler = 427;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 176:
              handler = 427;
              r14 = r1[2];
              r13 = r1[4];
              r6 = r13;
              r1[5] = r12;
              r15 = r14[0];
              r14 = r15.release;
              r14 = Reflect.apply(r14, r15, []);
              throw r13;
            case 207:
              handler = 427;
              if (r3 === r5) { block = 418; continue; }
              if (r3 === r4) { block = 399; continue; }
              r14 = H.scope(null);
              r1[2] = r14;
              r16 = r1[0];
              r15 = r1[1];
              r14[0] = r11;
              r13 = r8[10];
              if (r13) { block = 383; continue; }
              r13 = r9.p;
              r13 = r13[20];
              r17 = Reflect.apply(r13, r11, [r16, r15]);
              r15 = r17.catch;
              r13 = make39181(r11);
              r13 = Reflect.apply(r15, r17, [r13]);
              r13 = r8[14];
              r13 = Reflect.apply(r13, r11, []);
              r14[0] = r13;
              r16 = r13.promise;
              r1[5] = r5;
              r13 = r8[10];
              if (r13) { block = 367; continue; }
              r15 = H.globalValue("Promise");
              r14 = r15.race;
              r13 = [];
              r13[0] = r17;
              r13[1] = r16;
              r14 = Reflect.apply(r14, r15, [r13]);
              r1[3] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 367:
              handler = 427;
              r13 = r8[8];
              r14 = void 0;
              r20 = void 0;
              r13 = Reflect.construct(r13, []);
              throw r13;
            case 383:
              handler = 427;
              r13 = r8[8];
              r14 = void 0;
              r20 = void 0;
              r13 = Reflect.construct(r13, []);
              throw r13;
            case 399:
              handler = 427;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 418:
              handler = 427;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 427:
              handler = -1;
              r13 = caught;
              r6 = r13;
              r1[4] = r13;
              r13 = r1[5];
              if (r12 === r13) { block = 453; continue; }
              r1[3] = r5;
              block = 55; continue;
            case 453:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 462:
              handler = -1;
              if (r3 === r5) { block = 494; continue; }
              if (r3 === r4) { block = 482; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 482:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 494:
              handler = -1;
              throw r0;
            case 496:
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

  // F38861 · ?anon_0_
  function make38861(env) {
    return H.capture(function fn38861(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 426; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 389; continue; }
              handler = 378;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 101; continue; }
              r5 = 1;
              if (r3 === r5) { block = 92; continue; }
              r11 = r0;
              if (!(r3 === r4)) { block = 201; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 92:
              handler = 378;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 101:
              handler = 378;
              r5 = 1;
              if (r3 === r5) { block = 369; continue; }
              if (r3 === r4) { block = 350; continue; }
              r7 = env.p;
              r1[3] = r7;
              r10 = H.scope(null);
              r1[2] = r10;
              r9 = r1[0];
              r10[0] = r9;
              r8 = r1[1];
              r10[1] = r8;
              r8 = void 0;
              r10[2] = r8;
              r10[3] = r8;
              if (r9) { block = 183; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r10 = {value: void 0, done: true};
              return r10;
            case 183:
              handler = 378;
              r12 = r9.status;
              r10 = 503;
              r11 = r12 === r10;
              if (r11) { block = 310; continue; }
            case 201:
              handler = 378;
              r10 = r1[2];
              r10[2] = r11;
              r11 = r10[2];
              if (!r11) { block = 230; continue; }
              r11 = r1[3];
              r12 = true;
              r11 = r11.p;
              r11[32] = r12;
            case 230:
              handler = 378;
              r11 = r10[2];
              r12 = r4;
              if (!r11) { block = 243; continue; }
              r12 = 1;
            case 243:
              handler = 378;
              r11 = r1[3];
              r10[3] = r12;
              r13 = r10[3];
              r11 = r11.p;
              r12 = r11[33];
              if (!(r13 > r12)) { block = 291; continue; }
              r12 = r10[3];
              r11[33] = r12;
              r12 = r10[0];
              r11[30] = r12;
              r10 = r10[1];
              r11[31] = r10;
            case 291:
              handler = 378;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r10 = {value: void 0, done: true};
              return r10;
            case 310:
              handler = 378;
              r7 = r7.p.p;
              r7 = r7[34];
              r7 = Reflect.apply(r7, r8, [r9]);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 350:
              handler = 378;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 369:
              handler = 378;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 378:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 389:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 424; continue; }
              if (r3 === r4) { block = 412; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 412:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 424:
              handler = -1;
              throw r0;
            case 426:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F38862
  function make38862(env) {
    return H.capture(function fn38862(arg1, arg2) {
      const get_index = arg1.index;
      const get_index2 = arg2.index;
      return get_index - get_index2;
    }, env);
  }

  // F38863
  function make38863(env) {
    return H.capture(function fn38863(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r1 = r2[3];
      if (!(r1)) {
        r3 = arg1;
        r4 = r2[2];
        r0 = 1;
        r0 = r4 - r0;
        r2[2] = r0;
        r4 = env.p.p;
        r4 = r4[8];
        r1 = r3 instanceof r4;
        if (!(r1)) {
          r4 = r2[2];
          r0 = 0;
          if (!(!(r4 === r0))) {
            r4 = r2[5];
            r4 = r4.length;
            if (!(r4)) {
              r4 = r2[4];
              if (!(typeof r4 === "function")) {
                r5 = "Trying to call a non-function";
                r4 = H.invalid(r5);
              }
              r1 = r2[3];
              if (!(r1)) {
                r1 = true;
                r2[3] = r1;
                r4 = r2[0];
                r1 = void 0;
                r4 = Reflect.apply(r4, r1, []);
              }
            }
          }
          r1 = void 0;
          return r1;
        }
        r1 = true;
        r2[3] = r1;
        r2 = r2[1];
        r1 = void 0;
        r2 = Reflect.apply(r2, r1, [r3]);
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F38864
  function make38864(env) {
    return H.capture(function fn38864(arg1) {
      const get_mode = arg1.mode;
      return get_mode !== "relay";
    }, env);
  }

  // F38865 · markReached
  function make38865(env) {
    return H.capture(function markReached() {
      return void 0;
    }, env);
  }

  // F38866
  function make38866(env) {
    return H.capture(function fn38866(arg1) {
      env[2] = arg1;
      return void 0;
    }, env);
  }

  // F38867
  function make38867(env) {
    return H.capture(function fn38867() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make39184(scope);
      const value3 = get_default(value2);
      scope[0] = value3;
      return make39185(scope);
    }, env);
  }

  // F38868
  function make38868(env) {
    return H.capture(function fn38868(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = env;
      r5 = r4[1];
      r3 = r5.get;
      r2 = arg1;
      r2 = r2.base;
      r3 = Reflect.apply(r3, r5, [r2]);
      r1 = null;
      if (!(!(r3 == r1))) {
        r3 = Infinity;
      }
      r2 = arg2;
      r5 = r4[1];
      r4 = r5.get;
      r2 = r2.base;
      r2 = Reflect.apply(r4, r5, [r2]);
      if (!(!(r2 == r1))) {
        r2 = Infinity;
      }
      r2 = r3 - r2;
      return r2;
    }, env);
  }

  // F38869
  function make38869(env) {
    return H.capture(function fn38869(arg1) {
      const value = env[1];
      const get_has = value.has;
      const get_base = arg1.base;
      return Reflect.apply(get_has, value, [get_base]);
    }, env);
  }

  // F39180
  function make39180(env) {
    return H.capture(function fn39180(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r7 = globalThis;
      r6 = H.globalValue("setTimeout");
      r5 = env.p;
      r8 = r5[19];
      r5 = env;
      r5 = r5[2];
      if (!(typeof r8 === "function")) {
        r14 = "Trying to call a non-function";
        r8 = H.invalid(r14);
      }
      r8 = H.globalValue("Number");
      r11 = r5.headers;
      r3 = null;
      r4 = r11 == r3;
      r2 = void 0;
      r5 = void 0;
      if (!(r4)) {
        r10 = r11.get;
        r4 = r10 == r3;
        r5 = void 0;
        if (!(r4)) {
          r9 = "retry-after";
          r5 = Reflect.apply(r10, r11, [r9]);
        }
      }
      if (!(!(r5 == r3))) {
        r5 = 0;
      }
      r5 = Reflect.apply(r8, r2, [r5]);
      r9 = H.globalValue("Math");
      r8 = r9.min;
      r11 = H.globalValue("Math");
      r10 = r11.max;
      r12 = H.globalValue("Number");
      r7 = r12.isFinite;
      r12 = Reflect.apply(r7, r12, [r5]);
      r0 = 2;
      r7 = r0;
      if (r12) {
        r1 = 0;
        r3 = r5 > r1;
        r7 = r0;
        if (r3) {
          r7 = r5;
        }
      }
      r5 = arg1;
      r0 = 1;
      r7 = Reflect.apply(r10, r11, [r7, r0]);
      r0 = 5;
      r7 = Reflect.apply(r8, r9, [r7, r0]);
      r0 = 1000;
      r0 = r7 * r0;
      r5 = Reflect.apply(r6, r2, [r5, r0]);
      return r5;
    }, env);
  }

  // F39181
  function make39181(env) {
    return H.capture(function fn39181() {
      return void 0;
    }, env);
  }

  // F39182
  function make39182(env) {
    return H.capture(function fn39182(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make39277(scope));
    }, env);
  }

  // F39183
  function make39183(env) {
    return H.capture(function fn39183(arg1) {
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

  // F39184
  function make39184(env) {
    return H.capture(function fn39184(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make39278(scope));
    }, env);
  }

  // F39185
  function make39185(env) {
    return H.capture(function fn39185(arg1) {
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

  // F39277 · ?anon_0_
  function make39277(env) {
    return H.capture(function fn39277(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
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
              if (r0 === r4) { block = 512; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 475; continue; }
              handler = 464;
              r2 = r4;
              r1[3] = r4;
              r5 = r1[2];
              r9 = 0;
              if (r9 === r5) { block = 183; continue; }
              r8 = 1;
              if (r3 === r8) { block = 174; continue; }
              if (r3 === r4) { block = 155; continue; }
              r5 = r1[1];
              r5 = r5.p.p;
              r7 = r5[2];
              r7 = r7 - r8;
              r5[2] = r7;
              r5 = r5[2];
              if (!(r5 === r9)) { block = 136; continue; }
              r5 = r1[1];
              r5 = r5.p.p;
              r5 = r5[5];
              r5 = r5.length;
              if (r5) { block = 136; continue; }
              r5 = r1[1];
              r5 = r5.p.p;
              r7 = r5[4];
              r5 = void 0;
              r5 = Reflect.apply(r7, r5, []);
            case 136:
              handler = 464;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 155:
              handler = 464;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 174:
              handler = 464;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 183:
              handler = 464;
              r8 = 1;
              if (r3 === r8) { block = 455; continue; }
              if (r3 === r4) { block = 436; continue; }
              r12 = env.p;
              r1[1] = r12;
              r13 = r1[0];
              r5 = r12.p.p;
              r7 = r5[3];
              if (r7) { block = 417; continue; }
              if (!r13) { block = 236; continue; }
              r7 = r13.ok;
              if (r7) { block = 287; continue; }
            case 236:
              handler = 464;
              r7 = r12.p.p.p;
              r11 = r7[34];
              r7 = r12.p;
              r10 = r7[0];
              r7 = void 0;
              r10 = Reflect.apply(r11, r7, [r13, r10]);
              r1[2] = r8;
              r2 = r8;
              r1[3] = r8;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r10;
              return r7;
            case 287:
              handler = 464;
              r11 = r5[5];
              r10 = r11.push;
              r7 = {index: null, response: null, target: null};
              r14 = r12.p.p.p;
              r16 = r14[22];
              r15 = r16.indexOf;
              r12 = r12.p;
              r14 = r12[0];
              r14 = Reflect.apply(r15, r16, [r14]);
              r7.index = r14;
              r7.response = r13;
              r12 = r12[0];
              r7.target = r12;
              r7 = Reflect.apply(r10, r11, [r7]);
              r7 = r5[2];
              r7 = r7 - r8;
              r5[2] = r7;
              r7 = r5[6];
              if (r7) { block = 398; continue; }
              r7 = true;
              r5[6] = r7;
              r7 = globalThis;
              r8 = H.globalValue("setTimeout");
              r7 = r5[7];
              r5 = void 0;
              r5 = Reflect.apply(r8, r5, [r7, r9]);
            case 398:
              handler = 464;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 417:
              handler = 464;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 436:
              handler = 464;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 455:
              handler = 464;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 464:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 475:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 510; continue; }
              if (r3 === r4) { block = 498; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 498:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 510:
              handler = -1;
              throw r0;
            case 512:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r18 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r18);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F39278 · ?anon_0_
  function make39278(env) {
    return H.capture(function fn39278(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 600; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 563; continue; }
              handler = 552;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 433; continue; }
              r5 = 1;
              if (r5 === r7) { block = 311; continue; }
              if (r3 === r5) { block = 302; continue; }
              if (r3 === r4) { block = 283; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r7[2] = r0;
              r8 = r8.p.p;
              r10 = r8[69];
              r9 = {mode: null, base: null, ms: null};
              r8 = r7[0];
              r8 = r8.mode;
              r9.mode = r8;
              r8 = r7[0];
              r8 = r8.base;
              r9.base = r8;
              r8 = r7[2];
              r9.ms = r8;
              r8 = void 0;
              r9 = Reflect.apply(r10, r8, [r9]);
              r7 = r7[2];
              r10 = null;
              if (r7 === r10) { block = 204; continue; }
              r7 = r1[1];
              r9 = r1[2];
              r9 = r9.p;
              r12 = r9[1];
              r11 = r12.set;
              r9 = r7[0];
              r9 = r9.base;
              r7 = r7[2];
              r7 = Reflect.apply(r11, r12, [r9, r7]);
            case 204:
              handler = 552;
              r9 = r1[1];
              r7 = r9[2];
              if (r7 === r10) { block = 264; continue; }
              r7 = r1[2];
              r9 = r9[2];
              r7 = r7.p;
              r7 = r7[0];
              if (!(r9 < r7)) { block = 264; continue; }
              r9 = r1[1];
              r7 = r1[2];
              r9 = r9[2];
              r7 = r7.p;
              r7[0] = r9;
              r7 = r7[2];
              r7 = Reflect.apply(r7, r8, []);
            case 264:
              handler = 552;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 283:
              handler = 552;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 302:
              handler = 552;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 311:
              handler = 552;
              if (r3 === r5) { block = 424; continue; }
              if (r3 === r4) { block = 405; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r7[1] = r0;
              r8 = r8.p.p;
              r9 = r8[28];
              r11 = r8[0];
              r8 = r8[1];
              r10 = r8[16];
              r8 = void 0;
              r10 = Reflect.apply(r11, r8, [r10]);
              r10 = r10.probeHealthUrl;
              r7 = r7[1];
              r7 = Reflect.apply(r10, r8, [r7]);
              r7 = Reflect.apply(r9, r8, [r7]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 405:
              handler = 552;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 424:
              handler = 552;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 433:
              handler = 552;
              r5 = 1;
              if (r3 === r5) { block = 543; continue; }
              if (r3 === r4) { block = 524; continue; }
              r8 = env.p;
              r1[2] = r8;
              r10 = H.scope(null);
              r1[1] = r10;
              r7 = r1[0];
              r10[0] = r7;
              r9 = void 0;
              r10[1] = r9;
              r10[2] = r9;
              r8 = r8.p.p;
              r8 = r8[20];
              r7 = r7.base;
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 524:
              handler = 552;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 543:
              handler = 552;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 552:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 563:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 598; continue; }
              if (r3 === r4) { block = 586; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 586:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 598:
              handler = -1;
              throw r0;
            case 600:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  return make1448(void 0);
};
