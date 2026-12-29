// Metro 1509 · canUseP2P
module.exports = function(H) {
  // F1510
  function make1510(env) {
    return H.capture(function module1509(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[4] = make10901(scope);
      const fn_canUseP2P = make10902(scope);
      scope[5] = fn_canUseP2P;
      scope[6] = make10903(void 0);
      scope[7] = make10906(void 0);
      scope[12] = make10907(scope);
      scope[15] = make10910(void 0);
      const fn_startP2PTunnel = make10911(scope);
      scope[16] = fn_startP2PTunnel;
      scope[17] = make10912(scope);
      scope[18] = make10913(scope);
      scope[19] = make10914(scope);
      scope[20] = make10915(scope);
      scope[21] = make10916(scope);
      const fn_p2pState = make10919(scope);
      scope[23] = fn_p2pState;
      scope[24] = make10921(scope);
      scope[25] = make10923(scope);
      const fn_stopP2PTunnel = make10925(scope);
      scope[26] = fn_stopP2PTunnel;
      const fn_p2pTunnelFor = make10927(scope);
      scope[27] = fn_p2pTunnelFor;
      scope[28] = make10928(void 0);
      const fn_p2pPath = make10929(scope);
      scope[29] = fn_p2pPath;
      scope[30] = make10932(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.canUseP2P = fn_canUseP2P;
      exports.ensureOwnCandidates = make10922(scope);
      exports.invalidateP2PNetwork = make10924(scope);
      exports.newP2PKeyPair = make10904(scope);
      exports.p2pAddressKnown = make10908(scope);
      exports.p2pCanRendezvous = make10917(scope);
      exports.p2pMonitorFields = make10930(void 0);
      exports.p2pNetworkGeneration = make10909(scope);
      exports.p2pPath = fn_p2pPath;
      exports.p2pPublicKeyFrom = make10905(scope);
      exports.p2pRouteReady = make10918(scope);
      exports.p2pState = fn_p2pState;
      exports.p2pTunnelFor = fn_p2pTunnelFor;
      exports.readP2PState = make10920(scope);
      exports.requestP2PRendezvous = make10931(scope);
      exports.startP2PTunnel = fn_startP2PTunnel;
      exports.stopOrphanP2P = make10926(scope);
      exports.stopP2PTunnel = fn_stopP2PTunnel;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[1] = imported3;
      scope[2] = 30000;
      scope[3] = 180000;
      const global_Map = H.globalValue("Map");
      const value6 = Reflect.construct(global_Map, []);
      const value7 = H.isObject(value6) ? value6 : void 0;
      scope[8] = value7;
      const global_Map2 = H.globalValue("Map");
      const value8 = Reflect.construct(global_Map2, []);
      const value9 = H.isObject(value8) ? value8 : void 0;
      scope[9] = value9;
      const global_Map3 = H.globalValue("Map");
      const value10 = Reflect.construct(global_Map3, []);
      const value11 = H.isObject(value10) ? value10 : void 0;
      scope[10] = value11;
      const global_WeakMap = H.globalValue("WeakMap");
      const value12 = Reflect.construct(global_WeakMap, []);
      const value13 = H.isObject(value12) ? value12 : void 0;
      scope[11] = value13;
      scope[13] = 0;
      scope[14] = true;
      const global_WeakSet = H.globalValue("WeakSet");
      const value14 = Reflect.construct(global_WeakSet, []);
      const value15 = H.isObject(value14) ? value14 : void 0;
      scope[22] = value15;
      return void 0;
    }, env);
  }

  // F10901 · native
  function make10901(env) {
    return H.capture(function native() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r0 = env;
      r0 = r0[1];
      r1 = void 0;
      r2 = H.pilot.codeexTunnel;
      r3 = true;
      r0 = Reflect.apply(r2, r1, [r0, r3]);
      return r0;
    }, env);
  }

  // F10902 · canUseP2P
  function make10902(env) {
    return H.capture(function canUseP2P() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r2 = r2[1];
      r4 = void 0;
      r5 = H.pilot.codeexTunnel;
      r6 = true;
      r2 = Reflect.apply(r5, r4, [r2, r6]);
      if (r2) {
        r3 = r2.stop;
        if (!(!(typeof r3 === "function"))) {
          r3 = r2.path;
          if (!(!(typeof r3 === "function"))) {
            r3 = r2.diagnose;
            if (!(!(typeof r3 === "function"))) {
              r3 = r2.startAsync;
              r0 = typeof r3 === "function";
              if (!(typeof r3 === "function")) {
                r2 = r2.start;
                r0 = typeof r2 === "function";
              }
              return r0;
            }
          }
        }
      }
      r0 = false;
      return r0;
    }, env);
  }

  // F10903 · parseNativeReply
  function make10903(env) {
    return H.capture(function parseNativeReply(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = arg1;
              r1 = void 0;
              if (!(typeof r4 === "string")) { block = 118; continue; }
              if (!r4) { block = 118; continue; }
              handler = 104;
              r2 = globalThis;
              r3 = H.globalValue("JSON");
              r2 = r3.parse;
              r2 = Reflect.apply(r2, r3, [r4]);
              r1 = r2;
              r3 = null;
              r3 = r2 == r3;
              r0 = void 0;
              if (r3) { block = 53; continue; }
              r0 = r2.error;
            case 53:
              handler = 104;
              if (typeof r0 === "string") { block = 83; continue; }
              r0 = {ok: true};
              r5 = r1;
              r6 = r0;
              r2 = H.spread(r6, r5);
              handler = -1;
              return r0;
            case 83:
              handler = 104;
              r0 = {ok: false, code: null};
              r1 = r1.error;
              r0.code = r1;
              handler = -1;
              return r0;
            case 104:
              handler = -1;
              r0 = caught;
              r0 = {ok: false, code: "unreadable"};
              return r0;
            case 118:
              handler = -1;
              r0 = {ok: false, code: "unreadable"};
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

  // F10904 · newP2PKeyPair
  function make10904(env) {
    return H.capture(function newP2PKeyPair() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r2 = r1[1];
            r14 = void 0;
            r15 = H.pilot.codeexTunnel;
            r16 = true;
            r3 = Reflect.apply(r15, r14, [r2, r16]);
            if (!r3) { block = 145; continue; }
            r2 = r3.newKeyPair;
            if (!(typeof r2 === "function")) { block = 145; continue; }
            r2 = r1[6];
            r1 = r3.newKeyPair;
            r1 = Reflect.apply(r1, r3, []);
            r0 = void 0;
            r1 = Reflect.apply(r2, r0, [r1]);
            r2 = r1.ok;
            if (r2) { block = 72; continue; }
            r0 = null;
            return r0;
          case 72:
            r4 = r1.private;
            r2 = "";
            r3 = r2;
            if (!(typeof r4 === "string")) { block = 99; continue; }
            r3 = r1.private;
          case 99:
            r4 = r1.public;
            if (!(typeof r4 === "string")) { block = 119; continue; }
            r2 = r1.public;
          case 119:
            if (!r3) { block = 125; continue; }
            if (r2) { block = 129; continue; }
          case 125:
            r0 = null;
            return r0;
          case 129:
            r1 = {privateKey: null, publicKey: null};
            r1.privateKey = r3;
            r1.publicKey = r2;
            return r1;
          case 145:
            r0 = null;
            return r0;
        }
      }
    }, env);
  }

  // F10905 · p2pPublicKeyFrom
  function make10905(env) {
    return H.capture(function p2pPublicKeyFrom(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r3 = void 0;
              r1 = void 0;
              r2 = r0[4];
              r5 = Reflect.apply(r2, r3, []);
              if (!r5) { block = 112; continue; }
              r2 = r5.publicKey;
              if (!(typeof r2 === "function")) { block = 112; continue; }
              r4 = arg1;
              if (!r4) { block = 112; continue; }
              handler = 104;
              r2 = r0[6];
              r0 = r5.publicKey;
              r0 = Reflect.apply(r0, r5, [r4]);
              r0 = Reflect.apply(r2, r3, [r0]);
              r1 = r0;
              r0 = r0.ok;
              if (r0) { block = 75; continue; }
              handler = -1;
              r0 = "";
              return r0;
            case 75:
              handler = 104;
              r0 = r1;
              r2 = r0.public;
              r0 = "";
              if (!(typeof r2 === "string")) { block = 102; continue; }
              r0 = r1.public;
            case 102:
              handler = -1;
              return r0;
            case 104:
              handler = -1;
              r0 = caught;
              r0 = "";
              return r0;
            case 112:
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

  // F10906 · normalizeCandidates
  function make10906(env) {
    return H.capture(function normalizeCandidates(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = arg1;
              r0 = r3;
              if (!(typeof r3 === "string")) { block = 32; continue; }
              handler = 100;
              r1 = globalThis;
              r2 = H.globalValue("JSON");
              r1 = r2.parse;
              r0 = Reflect.apply(r1, r2, [r3]);
            case 32:
              handler = -1;
              r1 = globalThis;
              r3 = H.globalValue("Array");
              r2 = r3.isArray;
              r1 = r0;
              r1 = Reflect.apply(r2, r3, [r1]);
              if (r1) { block = 62; continue; }
              r1 = [];
              return r1;
            case 62:
              handler = -1;
              r2 = r0;
              r1 = r2.filter;
              r0 = void 0;
              r0 = make22833(r0);
              r3 = Reflect.apply(r1, r2, [r0]);
              r2 = r3.slice;
              r1 = 16;
              r0 = 0;
              r0 = Reflect.apply(r2, r3, [r0, r1]);
              return r0;
            case 100:
              handler = -1;
              r0 = caught;
              r0 = [];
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

  // F10907 · rememberRetiredAddress
  function make10907(env) {
    return H.capture(function rememberRetiredAddress(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r5 = arg1;
      r3 = globalThis;
      r4 = H.globalValue("String");
      r2 = r5.baseUrl;
      if (!(r2)) {
        r2 = "";
      }
      r0 = void 0;
      r6 = Reflect.apply(r4, r0, [r2]);
      r4 = r6.replace;
      r7 = "";
      r2 = new RegExp("\\/+$", "");
      r2 = Reflect.apply(r4, r6, [r2, r7]);
      r4 = H.globalValue("String");
      r3 = r5.p2pBaseUrl;
      if (!(r3)) {
        r3 = r7;
      }
      r6 = Reflect.apply(r4, r0, [r3]);
      r4 = r6.replace;
      r3 = new RegExp("\\/+$", "");
      r6 = Reflect.apply(r4, r6, [r3, r7]);
      if (!(r6)) {
        return r0;
      }
      r3 = env;
      r4 = r3[11];
      r3 = r4.get;
      r8 = Reflect.apply(r3, r4, [r5]);
      r3 = r4.set;
      r7 = r6;
      if (!(r2 === r7)) {
        r1 = null;
        r1 = r8 == r1;
        r2 = void 0;
        if (!(r1)) {
          r2 = r8.business;
        }
        if (!(r2)) {
          r2 = r6;
        }
        r7 = r2;
      }
      r2 = {business: null, previous: null};
      r2.business = r7;
      r2.previous = r6;
      r2 = Reflect.apply(r3, r4, [r5, r2]);
      return r0;
    }, env);
  }

  // F10908 · p2pAddressKnown
  function make10908(env) {
    return H.capture(function p2pAddressKnown(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r4 = arg1;
      r7 = arg2;
      r3 = env;
      r5 = r3[11];
      r3 = r5.get;
      r8 = Reflect.apply(r3, r5, [r4]);
      r0 = !r7;
      r3 = !r0;
      if (r3) {
        r6 = r4.p2pBaseUrl;
        r4 = globalThis;
        r5 = H.globalValue("String");
        if (!(r6)) {
          r6 = "";
        }
        r0 = void 0;
        r10 = Reflect.apply(r5, r0, [r6]);
        r6 = r10.replace;
        r9 = "";
        r5 = new RegExp("\\/+$", "");
        r5 = Reflect.apply(r6, r10, [r5, r9]);
        r6 = [];
        r6[0] = r5;
        r1 = null;
        r2 = r8 == r1;
        r5 = void 0;
        if (!(r2)) {
          r5 = r8.business;
        }
        r6[1] = r5;
        r1 = r8 == r1;
        r5 = void 0;
        if (!(r1)) {
          r5 = r8.previous;
        }
        r6[2] = r5;
        r5 = r6.includes;
        r4 = H.globalValue("String");
        if (!(r7)) {
          r7 = r9;
        }
        r8 = Reflect.apply(r4, r0, [r7]);
        r7 = r8.replace;
        r4 = new RegExp("\\/+$", "");
        r4 = Reflect.apply(r7, r8, [r4, r9]);
        r3 = Reflect.apply(r5, r6, [r4]);
      }
      return r3;
    }, env);
  }

  // F10909 · p2pNetworkGeneration
  function make10909(env) {
    return H.capture(function p2pNetworkGeneration() {
      return env[13];
    }, env);
  }

  // F10910 · tunnelKey
  function make10910(env) {
    return H.capture(function tunnelKey(arg1, arg2) {
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [arg1, "|", arg2]);
    }, env);
  }

  // F10911 · startP2PTunnel
  function make10911(env) {
    return H.capture(function startP2PTunnel(arg1, arg2) {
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

  // F10912 · _startP2PTunnel
  function make10912(env) {
    return H.capture(function _startP2PTunnel() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make22834(r4);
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

  // F10913 · startP2POnce
  function make10913(env) {
    return H.capture(function startP2POnce(arg1, arg2) {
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

  // F10914 · _startP2POnce
  function make10914(env) {
    return H.capture(function _startP2POnce() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make22835(r4);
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

  // F10915 · readP2PDiagnostic
  function make10915(env) {
    return H.capture(function readP2PDiagnostic(arg1) {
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

  // F10916 · _readP2PDiagnostic
  function make10916(env) {
    return H.capture(function _readP2PDiagnostic() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make22836(r4);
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

  // F10917 · p2pCanRendezvous
  function make10917(env) {
    return H.capture(function p2pCanRendezvous(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36;
      r4 = env;
      r5 = r4[1];
      r23 = void 0;
      r24 = H.pilot.codeexTunnel;
      r25 = true;
      r7 = Reflect.apply(r24, r23, [r5, r25]);
      r5 = r7;
      r2 = false;
      r0 = false;
      if (r5) {
        r6 = r5.stop;
        r0 = false;
        if (!(!(typeof r6 === "function"))) {
          r6 = r5.path;
          r0 = false;
          if (!(!(typeof r6 === "function"))) {
            r6 = r5.diagnose;
            r0 = false;
            if (!(!(typeof r6 === "function"))) {
              r6 = r5.startAsync;
              r1 = typeof r6 === "function";
              if (!(typeof r6 === "function")) {
                r5 = r5.start;
                r1 = typeof r5 === "function";
              }
              r0 = r1;
            }
          }
        }
      }
      if (r0) {
        if (r7) {
          r5 = r4[14];
          if (r5) {
            r6 = r4[22];
            r5 = r6.has;
            r5 = Reflect.apply(r5, r6, [r7]);
            if (!(r5)) {
              r5 = arg1;
              r5 = r5.p2p;
              r0 = !r5;
              if (r5) {
                r10 = r5.peerKey;
                r9 = r5.port;
                r1 = null;
                r5 = null;
                if (r10) {
                  r5 = null;
                  if (r9) {
                    r7 = r4[8];
                    r6 = r7.get;
                    r4 = globalThis;
                    r8 = H.globalValue("String");
                    r3 = void 0;
                    r10 = Reflect.apply(r8, r3, [r10]);
                    r8 = r10.trim;
                    r11 = Reflect.apply(r8, r10, []);
                    r8 = H.globalValue("Number");
                    r10 = Reflect.apply(r8, r3, [r9]);
                    r4 = H.globalValue("HermesInternal");
                    r9 = r4.concat;
                    r8 = "|";
                    r4 = "";
                    r4 = Reflect.apply(r9, r4, [r11, r8, r10]);
                    r4 = Reflect.apply(r6, r7, [r4]);
                    if (!(r4)) {
                      r4 = null;
                    }
                    r5 = r4;
                  }
                }
                r1 = r5 == r1;
                r4 = void 0;
                if (!(r1)) {
                  r4 = r5.snapshotSupported;
                }
                r0 = r4 !== r2;
              }
              return r0;
            }
          }
        }
      }
      return r2;
    }, env);
  }

  // F10918 · p2pRouteReady
  function make10918(env) {
    return H.capture(function p2pRouteReady(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r3 = arg1;
      r6 = arguments[1];
      r1 = void 0;
      if (!(!(r6 === r1))) {
        r6 = r3.p2pBaseUrl;
      }
      r4 = env;
      r5 = r3.p2p;
      r3 = r5;
      if (r3) {
        r12 = r5.peerKey;
        r11 = r5.port;
        r5 = null;
        if (r12) {
          r5 = null;
          if (r11) {
            r9 = r4[8];
            r8 = r9.get;
            r7 = globalThis;
            r10 = H.globalValue("String");
            r12 = Reflect.apply(r10, r1, [r12]);
            r10 = r12.trim;
            r13 = Reflect.apply(r10, r12, []);
            r10 = H.globalValue("Number");
            r12 = Reflect.apply(r10, r1, [r11]);
            r7 = H.globalValue("HermesInternal");
            r11 = r7.concat;
            r10 = "|";
            r7 = "";
            r7 = Reflect.apply(r11, r7, [r13, r10, r12]);
            r7 = Reflect.apply(r8, r9, [r7]);
            if (!(r7)) {
              r7 = null;
            }
            r5 = r7;
          }
        }
        r3 = r5;
      }
      r0 = !r3;
      r0 = !r0;
      if (r0) {
        r5 = r3.snapshotSupported;
        r2 = true;
        r0 = r5 === r2;
      }
      if (r0) {
        r5 = globalThis;
        r5 = H.globalValue("String");
        if (!(r6)) {
          r6 = "";
        }
        r8 = Reflect.apply(r5, r1, [r6]);
        r7 = r8.replace;
        r6 = "";
        r5 = new RegExp("\\/+$", "");
        r6 = Reflect.apply(r7, r8, [r5, r6]);
        r5 = r3.baseUrl;
        r0 = r6 === r5;
      }
      if (r0) {
        r4 = r4[29];
        r3 = r3.handle;
        r4 = Reflect.apply(r4, r1, [r3]);
        r3 = "direct";
        r0 = r4 === r3;
      }
      return r0;
    }, env);
  }

  // F10919 · p2pState
  function make10919(env) {
    return H.capture(function p2pState(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37;
      r3 = env;
      r4 = arg1;
      r5 = r4.p2p;
      r4 = r5;
      if (r4) {
        r11 = r5.peerKey;
        r10 = r5.port;
        r5 = null;
        if (r11) {
          r5 = null;
          if (r10) {
            r8 = r3[8];
            r7 = r8.get;
            r6 = globalThis;
            r9 = H.globalValue("String");
            r1 = void 0;
            r11 = Reflect.apply(r9, r1, [r11]);
            r9 = r11.trim;
            r12 = Reflect.apply(r9, r11, []);
            r9 = H.globalValue("Number");
            r11 = Reflect.apply(r9, r1, [r10]);
            r6 = H.globalValue("HermesInternal");
            r10 = r6.concat;
            r9 = "|";
            r6 = "";
            r6 = Reflect.apply(r10, r6, [r12, r9, r11]);
            r6 = Reflect.apply(r7, r8, [r6]);
            if (!(r6)) {
              r6 = null;
            }
            r5 = r6;
          }
        }
        r4 = r5;
      }
      if (!(r4)) {
        r5 = r3[1];
        r24 = void 0;
        r25 = H.pilot.codeexTunnel;
        r26 = true;
        r5 = Reflect.apply(r25, r24, [r5, r26]);
        r0 = false;
        if (r5) {
          r6 = r5.stop;
          r0 = false;
          if (!(!(typeof r6 === "function"))) {
            r6 = r5.path;
            r0 = false;
            if (!(!(typeof r6 === "function"))) {
              r6 = r5.diagnose;
              r0 = false;
              if (!(!(typeof r6 === "function"))) {
                r6 = r5.startAsync;
                r1 = typeof r6 === "function";
                if (!(typeof r6 === "function")) {
                  r5 = r5.start;
                  r1 = typeof r5 === "function";
                }
                r0 = r1;
              }
            }
          }
        }
        r6 = "noModule";
        if (r0) {
          r6 = "not-started";
        }
        r5 = {path: "unknown", reason: null, diagnostic: null};
        r5.reason = r6;
        return r5;
      }
      r5 = r4.snapshotSupported;
      r0 = true;
      if (!(!(r5 === r0))) {
        r5 = r3[29];
        r3 = r4.handle;
        r1 = void 0;
        r6 = Reflect.apply(r5, r1, [r3]);
        r3 = {path: null, reason: null, diagnostic: null};
        r3.path = r6;
        r5 = "";
        r7 = "failed";
        if (!(!(r6 === r7))) {
          r8 = r4.snapshot;
          r0 = null;
          r0 = r8 == r0;
          r6 = void 0;
          if (!(r0)) {
            r6 = r8.path;
          }
          r6 = r6 === r7;
          if (r6) {
            r8 = r4.snapshot;
            r6 = r8.error;
          }
          if (!(r6)) {
            r6 = r7;
          }
          r5 = r6;
        }
        r3.reason = r5;
        r4 = r4.snapshot;
        r3.diagnostic = r4;
        return r3;
      }
      r3 = {path: "unknown", reason: "unsupported-health", diagnostic: null};
      return r3;
    }, env);
  }

  // F10920 · readP2PState
  function make10920(env) {
    return H.capture(function readP2PState(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[24];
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

  // F10921 · _readP2PState
  function make10921(env) {
    return H.capture(function _readP2PState() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make22837(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[24] = r2;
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

  // F10922 · ensureOwnCandidates
  function make10922(env) {
    return H.capture(function ensureOwnCandidates(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[25];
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

  // F10923 · _ensureOwnCandidates
  function make10923(env) {
    return H.capture(function _ensureOwnCandidates() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make22838(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[25] = r2;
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

  // F10924 · invalidateP2PNetwork
  function make10924(env) {
    return H.capture(function invalidateP2PNetwork(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = arguments[1];
              r0 = void 0;
              if (!(r1 === r0)) { block = 11; continue; }
              r1 = true;
            case 11:
              handler = -1;
              r5 = env;
              r9 = void 0;
              r8 = void 0;
              r4 = void 0;
              r2 = r5[13];
              r7 = 1;
              r2 = r2 + r7;
              r5[13] = r2;
              r5[14] = r1;
              r1 = globalThis;
              r2 = H.globalValue("Set");
              r3 = r5[8];
              r10 = r3;
              r1 = r3.keys;
              r16 = Reflect.apply(r1, r3, []);
              r1 = [];
              r17 = r1;
              r15 = 0;
              r15 = H.append(r17, r16, r15);
              r12 = r5[9];
              r3 = r12.keys;
              r16 = Reflect.apply(r3, r12, []);
              r17 = r1;
              r3 = H.append(r17, r16, r15);
              r11 = void 0;
              r18 = r11;
              r17 = r1;
              r1 = Reflect.construct(r2, [r17]);
              r3 = H.isObject(r1) ? r1 : r11;
              r2 = H.begin(r3);
              r1 = null;
            case 119:
              handler = -1;
              r11 = r3;
              step = H.next(r2); if (step) { r14 = step.value; } else { r2 = r14 = void 0; };
              r11 = r2;
              if (r11 === r0) { block = 261; continue; }
              handler = 254;
              r9 = r14;
              r12 = r5[8];
              r10 = r12;
              r11 = r12.get;
              r8 = Reflect.apply(r11, r12, [r14]);
              r13 = r5[10];
              r12 = r13.set;
              r11 = r13.get;
              r11 = Reflect.apply(r11, r13, [r14]);
              if (!(r11 == r1)) { block = 181; continue; }
              r11 = 0;
            case 181:
              handler = 254;
              r11 = r11 + r7;
              r11 = Reflect.apply(r12, r13, [r14, r11]);
              r13 = r10;
              r12 = r13.delete;
              r11 = r9;
              r11 = Reflect.apply(r12, r13, [r11]);
              r11 = r8;
              if (!r11) { block = 249; continue; }
              handler = 247;
              r11 = r5[4];
              r13 = Reflect.apply(r11, r0, []);
              if (r13 == r1) { block = 245; continue; }
              r12 = r13.stop;
              r11 = r8;
              r11 = r11.handle;
              r11 = Reflect.apply(r12, r13, [r11]);
            case 245:
              handler = 247;
              block = 249; continue;
            case 247:
              handler = 254;
              r11 = caught;
            case 249:
              handler = 254;
              block = 119; continue;
            case 254:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 261:
              handler = -1;
              r1 = arg1;
              r3 = r1;
              r2 = H.begin(r3);
              r1 = "p2pBaseUrl";
            case 274:
              handler = -1;
              r6 = r3;
              step = H.next(r2); if (step) { r6 = step.value; } else { r2 = r6 = void 0; };
              r7 = r2;
              if (r7 === r0) { block = 342; continue; }
              handler = 335;
              r4 = r6;
              r7 = r5[12];
              r7 = Reflect.apply(r7, r0, [r6]);
              r7 = delete r6[r1];
              r6 = r6.p2p;
              if (!r6) { block = 333; continue; }
              r6 = r4;
              r7 = r6.p2p;
              r6 = [];
              r7.ownCandidates = r6;
            case 333:
              handler = 335;
              block = 274; continue;
            case 335:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 342:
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

  // F10925 · stopP2PTunnel
  function make10925(env) {
    return H.capture(function stopP2PTunnel(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r7 = arg1;
              r2 = r1[4];
              r0 = void 0;
              r3 = Reflect.apply(r2, r0, []);
              r5 = r1[15];
              r2 = globalThis;
              r4 = H.globalValue("String");
              if (r7) { block = 35; continue; }
              r7 = "";
            case 35:
              handler = -1;
              r6 = arg2;
              r7 = Reflect.apply(r4, r0, [r7]);
              r4 = r7.trim;
              r4 = Reflect.apply(r4, r7, []);
              r2 = H.globalValue("Number");
              r2 = Reflect.apply(r2, r0, [r6]);
              r6 = Reflect.apply(r5, r0, [r4, r2]);
              r7 = r1[10];
              r5 = r7.set;
              r2 = r7.get;
              r8 = Reflect.apply(r2, r7, [r6]);
              r2 = null;
              if (!(r8 == r2)) { block = 96; continue; }
              r8 = 0;
            case 96:
              handler = -1;
              r4 = 1;
              r4 = r8 + r4;
              r4 = Reflect.apply(r5, r7, [r6, r4]);
              r5 = r1[8];
              r1 = r5.get;
              r1 = Reflect.apply(r1, r5, [r6]);
              r4 = r5.delete;
              r4 = Reflect.apply(r4, r5, [r6]);
              if (r1) { block = 138; continue; }
              return r0;
            case 138:
              handler = 161;
              if (r3 == r2) { block = 159; continue; }
              r2 = r3.stop;
              r1 = r1.handle;
              r1 = Reflect.apply(r2, r3, [r1]);
            case 159:
              handler = 161;
              block = 163; continue;
            case 161:
              handler = -1;
              r1 = caught;
            case 163:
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

  // F10926 · stopOrphanP2P
  function make10926(env) {
    return H.capture(function stopOrphanP2P(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r9 = env;
              r0 = void 0;
              r8 = void 0;
              r7 = globalThis;
              r3 = H.globalValue("Set");
              r2 = void 0;
              r18 = arg1;
              r19 = r2;
              r1 = Reflect.construct(r3, [r18]);
              r6 = H.isObject(r1) ? r1 : r2;
              r2 = H.globalValue("Set");
              r3 = r9[8];
              r1 = r3.keys;
              r17 = Reflect.apply(r1, r3, []);
              r1 = [];
              r5 = 0;
              r18 = r1;
              r16 = 0;
              r16 = H.append(r18, r17, r16);
              r10 = r9[9];
              r3 = r10.keys;
              r17 = Reflect.apply(r3, r10, []);
              r18 = r1;
              r3 = H.append(r18, r17, r16);
              r3 = void 0;
              r19 = r3;
              r18 = r1;
              r1 = Reflect.construct(r2, [r18]);
              r4 = H.isObject(r1) ? r1 : r3;
              r2 = H.begin(r4);
              r3 = "|";
              r1 = 1;
            case 117:
              handler = -1;
              r10 = r4;
              step = H.next(r2); if (step) { r11 = step.value; } else { r2 = r11 = void 0; };
              r10 = r2;
              if (r10 === r0) { block = 218; continue; }
              handler = 211;
              r8 = r11;
              r10 = r6.has;
              r10 = Reflect.apply(r10, r6, [r11]);
              if (r10) { block = 209; continue; }
              r15 = r8;
              r10 = r15.lastIndexOf;
              r10 = Reflect.apply(r10, r15, [r3]);
              r12 = r9[26];
              r11 = r15.slice;
              r11 = Reflect.apply(r11, r15, [r5, r10]);
              r13 = H.globalValue("Number");
              r14 = r15.slice;
              r10 = r10 + r1;
              r10 = Reflect.apply(r14, r15, [r10]);
              r10 = Reflect.apply(r13, r0, [r10]);
              r10 = Reflect.apply(r12, r0, [r11, r10]);
              block = 117; continue;
            case 209:
              handler = 211;
              block = 117; continue;
            case 211:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 218:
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

  // F10927 · p2pTunnelFor
  function make10927(env) {
    return H.capture(function p2pTunnelFor(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arg1;
            if (!r6) { block = 12; continue; }
            r5 = arg2;
            if (r5) { block = 16; continue; }
          case 12:
            r0 = null;
            return r0;
          case 16:
            r1 = env;
            r3 = r1[8];
            r2 = r3.get;
            r1 = globalThis;
            r4 = H.globalValue("String");
            r0 = void 0;
            r6 = Reflect.apply(r4, r0, [r6]);
            r4 = r6.trim;
            r7 = Reflect.apply(r4, r6, []);
            r4 = H.globalValue("Number");
            r6 = Reflect.apply(r4, r0, [r5]);
            r1 = H.globalValue("HermesInternal");
            r5 = r1.concat;
            r4 = "|";
            r1 = "";
            r1 = Reflect.apply(r5, r1, [r7, r4, r6]);
            r1 = Reflect.apply(r2, r3, [r1]);
            if (r1) { block = 101; continue; }
            r1 = null;
          case 101:
            return r1;
        }
      }
    }, env);
  }

  // F10928 · normalizePath
  function make10928(env) {
    return H.capture(function normalizePath(arg1) {
      var r0, r1, r2;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = arg1;
            r0 = "direct";
            if (r1 === r0) { block = 41; continue; }
            r0 = "failed";
            if (r1 === r0) { block = 41; continue; }
            r0 = "punching";
            if (r1 === r0) { block = 41; continue; }
            r0 = "unknown";
            r2 = "waiting";
            if (!(r1 === r2)) { block = 44; continue; }
          case 41:
            r0 = r1;
          case 44:
            return r0;
        }
      }
    }, env);
  }

  // F10929 · p2pPath
  function make10929(env) {
    return H.capture(function p2pPath(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r1 = H.scope(null);
              r4 = arg1;
              r1[0] = r4;
              r3 = r0[4];
              r2 = void 0;
              r3 = Reflect.apply(r3, r2, []);
              if (!r3) { block = 140; continue; }
              r5 = r3.path;
              if (!(typeof r5 === "function")) { block = 140; continue; }
              r6 = r0[8];
              r5 = r6.values;
              r9 = Reflect.apply(r5, r6, []);
              r6 = [];
              r8 = 0;
              r10 = r6;
              r5 = H.append(r10, r9, r8);
              r5 = r6.find;
              r1 = make22839(r1);
              r1 = Reflect.apply(r5, r6, [r1]);
              if (!r1) { block = 134; continue; }
              r5 = r1.snapshotSupported;
              r1 = true;
              if (!(r5 === r1)) { block = 134; continue; }
              r1 = r0[14];
              if (!r1) { block = 134; continue; }
              handler = 126;
              r1 = r0[28];
              r0 = r3.path;
              r0 = Reflect.apply(r0, r3, [r4]);
              r0 = Reflect.apply(r1, r2, [r0]);
              handler = -1;
              return r0;
            case 126:
              handler = -1;
              r0 = caught;
              r0 = "unknown";
              return r0;
            case 134:
              handler = -1;
              r0 = "unknown";
              return r0;
            case 140:
              handler = -1;
              r0 = "unknown";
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

  // F10930 · p2pMonitorFields
  function make10930(env) {
    return H.capture(function p2pMonitorFields(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = arg1;
            r3 = r1.p2p;
            if (!r3) { block = 30; continue; }
            r1 = r3.privateKey;
            if (!r1) { block = 30; continue; }
            r1 = r3.peerKey;
            if (r1) { block = 34; continue; }
          case 30:
            r1 = {};
            return r1;
          case 34:
            r4 = globalThis;
            r5 = H.globalValue("Number");
            r2 = r5.isInteger;
            r1 = r3.port;
            r1 = Reflect.apply(r2, r5, [r1]);
            if (!r1) { block = 228; continue; }
            r1 = r3.port;
            r0 = 0;
            if (r1 <= r0) { block = 228; continue; }
            r1 = {p2pPrivateKey: null, p2pPeerKey: null, p2pPort: null, p2pCandidates: null, p2pLocalCandidates: null};
            r2 = r3.privateKey;
            r1.p2pPrivateKey = r2;
            r2 = r3.peerKey;
            r1.p2pPeerKey = r2;
            r2 = r3.port;
            r1.p2pPort = r2;
            r6 = H.globalValue("Array");
            r5 = r6.isArray;
            r2 = r3.candidates;
            r6 = Reflect.apply(r5, r6, [r2]);
            r2 = "";
            r5 = r2;
            if (!r6) { block = 171; continue; }
            r8 = r3.candidates;
            r7 = r8.join;
            r6 = ",";
            r5 = Reflect.apply(r7, r8, [r6]);
          case 171:
            r1.p2pCandidates = r5;
            r6 = H.globalValue("Array");
            r5 = r6.isArray;
            r4 = r3.localCandidates;
            r4 = Reflect.apply(r5, r6, [r4]);
            if (!r4) { block = 222; continue; }
            r5 = r3.localCandidates;
            r4 = r5.join;
            r3 = ",";
            r2 = Reflect.apply(r4, r5, [r3]);
          case 222:
            r1.p2pLocalCandidates = r2;
            return r1;
          case 228:
            r1 = {};
            return r1;
        }
      }
    }, env);
  }

  // F10931 · requestP2PRendezvous
  function make10931(env) {
    return H.capture(function requestP2PRendezvous(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[30];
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

  // F10932 · _requestP2PRendezvous
  function make10932(env) {
    return H.capture(function _requestP2PRendezvous() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make22840(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[30] = r2;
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

  // F22833
  function make22833(env) {
    return H.capture(function fn22833(arg1) {
      var r0, r1, r2, r3, r4;
      r3 = arg1;
      r1 = typeof r3 === "string";
      if (!(!(typeof r3 === "string"))) {
        r4 = r3.length;
        r0 = 0;
        r1 = r4 > r0;
      }
      if (r1) {
        r3 = r3.length;
        r0 = 64;
        r1 = r3 <= r0;
      }
      return r1;
    }, env);
  }

  // F22834
  function make22834(env) {
    return H.capture(function fn22834(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make31804(scope));
    }, env);
  }

  // F22835
  function make22835(env) {
    return H.capture(function fn22835(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[10] = 0;
      scope[11] = 0;
      scope[9] = 0;
      return H.generator(make31805(scope));
    }, env);
  }

  // F22836
  function make22836(env) {
    return H.capture(function fn22836(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[11] = 0;
      scope[12] = 0;
      scope[9] = 0;
      return H.generator(make31806(scope));
    }, env);
  }

  // F22837
  function make22837(env) {
    return H.capture(function fn22837(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make31807(scope));
    }, env);
  }

  // F22838
  function make22838(env) {
    return H.capture(function fn22838(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make31808(scope));
    }, env);
  }

  // F22839
  function make22839(env) {
    return H.capture(function fn22839(arg1) {
      const get_handle = arg1.handle;
      const value = env[0];
      return get_handle === value;
    }, env);
  }

  // F22840
  function make22840(env) {
    return H.capture(function fn22840(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[3] = 0;
      scope[6] = 0;
      scope[5] = 0;
      return H.generator(make31809(scope));
    }, env);
  }

  // F31804 · ?anon_0_
  function make31804(env) {
    return H.capture(function fn31804(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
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
              if (r0 === r4) { block = 557; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 520; continue; }
              handler = 509;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 200; continue; }
              r5 = 1;
              if (r3 === r5) { block = 191; continue; }
              if (r3 === r4) { block = 172; continue; }
              r7 = r1[2];
              r7[4] = r0;
              r5 = r7[4];
              if (r5) { block = 125; continue; }
              r5 = r1[3];
              r7 = r7[3];
              r7 = r7.network;
              r5 = r5[13];
              if (!(r7 === r5)) { block = 125; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              return r5;
            case 125:
              handler = 509;
              r5 = r1[2];
              r7 = r1[3];
              r9 = r7[16];
              r8 = r5[0];
              r7 = r5[1];
              r5 = void 0;
              r7 = Reflect.apply(r9, r5, [r8, r7]);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 172:
              handler = 509;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 191:
              handler = 509;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 200:
              handler = 509;
              r5 = 1;
              if (r3 === r5) { block = 500; continue; }
              if (r3 === r4) { block = 481; continue; }
              r10 = env.p;
              r1[3] = r10;
              r8 = H.scope(r10);
              r1[2] = r8;
              r15 = r1[0];
              r8[0] = r15;
              r14 = r1[1];
              r8[1] = r14;
              r9 = void 0;
              r8[2] = r9;
              r8[3] = r9;
              r8[4] = r9;
              r8[5] = r9;
              r12 = r10[15];
              r7 = globalThis;
              r13 = H.globalValue("String");
              r11 = r15.peerKey;
              if (r11) { block = 294; continue; }
              r11 = "";
            case 294:
              handler = 509;
              r13 = Reflect.apply(r13, r9, [r11]);
              r11 = r13.trim;
              r11 = Reflect.apply(r11, r13, []);
              r13 = H.globalValue("Number");
              r7 = r15.port;
              r7 = Reflect.apply(r13, r9, [r7]);
              r13 = Reflect.apply(r12, r9, [r11, r7]);
              r8[2] = r13;
              r12 = r10[9];
              r7 = r12.get;
              r7 = Reflect.apply(r7, r12, [r13]);
              r8[3] = r7;
              if (r7) { block = 448; continue; }
              r11 = r10[18];
              r14 = Reflect.apply(r11, r9, [r15, r14]);
              r11 = r14.catch;
              r9 = make36565(r9);
              r9 = Reflect.apply(r11, r14, [r9]);
              r11 = {network: null, task: null};
              r10 = r10[13];
              r11.network = r10;
              r11.task = r9;
              r8[5] = r11;
              r10 = r12.set;
              r10 = Reflect.apply(r10, r12, [r13, r11]);
              r10 = make36566(r8);
              r8 = r9.then;
              r8 = Reflect.apply(r8, r9, [r10, r10]);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r8 = {value: null, done: true};
              r8.value = r9;
              return r8;
            case 448:
              handler = 509;
              r7 = r7.task;
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 481:
              handler = 509;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 500:
              handler = 509;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 509:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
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
              r1[5] = r0;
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

  // F31805 · ?anon_0_
  function make31805(env) {
    return H.capture(function fn31805(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47;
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
              if (r0 === r4) { block = 2346; continue; }
              r0 = arg2;
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r20 = 5;
              r19 = 0;
              r18 = 4;
              r17 = void 0;
              r16 = 6;
              r15 = null;
              r14 = globalThis;
              r13 = "";
              r12 = ",";
              r11 = "direct";
              r10 = "failed";
              r9 = env.p;
              r8 = true;
              if (r6 === r7) { block = 2312; continue; }
            case 82:
              handler = 2271;
              r2 = r4;
              r1[11] = r4;
              r6 = r1[10];
              if (r19 === r6) { block = 710; continue; }
              if (r5 === r6) { block = 629; continue; }
              if (r4 === r6) { block = 322; continue; }
              if (r7 === r6) { block = 279; continue; }
              if (r18 === r6) { block = 237; continue; }
              if (r20 === r6) { block = 228; continue; }
              if (r3 === r5) { block = 219; continue; }
              if (r3 === r4) { block = 200; continue; }
              r6 = r1[7];
              r21 = r1[8];
              r23 = r21[8];
              r22 = r23.get;
              r21 = r6[1];
              r22 = Reflect.apply(r22, r23, [r21]);
              r6 = r6[13];
              r21 = null;
              if (!(r22 === r6)) { block = 181; continue; }
              r6 = r1[7];
              r21 = r6[13];
            case 181:
              handler = 2271;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r21;
              return r6;
            case 200:
              handler = 2271;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 219:
              handler = 2271;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 228:
              handler = 2271;
              r1[9] = r19;
              block = 2109; continue;
            case 237:
              handler = 2271;
              if (r3 === r5) { block = 270; continue; }
              r29 = r0;
              if (!(r3 === r4)) { block = 1712; continue; }
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 270:
              handler = 2271;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 279:
              handler = 2271;
              if (r3 === r5) { block = 313; continue; }
              if (!(r3 === r4)) { block = 493; continue; }
              r1[9] = r19;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 313:
              handler = 2271;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 322:
              handler = 2271;
              if (r3 === r5) { block = 620; continue; }
              if (r3 === r4) { block = 597; continue; }
              r22 = r1[6];
              r21 = r1[7];
              r6 = r1[8];
              r22 = Reflect.apply(r22, r17, [r0]);
              r21[7] = r22;
              r21 = r21[5];
              r6 = r6[13];
              if (!(r21 === r6)) { block = 578; continue; }
              r6 = r1[7];
              r21 = r1[8];
              r22 = r21[10];
              r21 = r22.get;
              r6 = r6[1];
              r6 = Reflect.apply(r21, r22, [r6]);
              r1[3] = r6;
              if (!(r6 == r15)) { block = 410; continue; }
              r1[3] = r19;
            case 410:
              handler = 2271;
              r6 = r1[7];
              r22 = r1[3];
              r21 = r6[6];
              if (!(r22 === r21)) { block = 578; continue; }
              r21 = r1[8];
              r23 = r21[8];
              r22 = r23.get;
              r21 = r6[1];
              r21 = Reflect.apply(r22, r23, [r21]);
              r6 = r6[4];
              if (!(r21 === r6)) { block = 578; continue; }
              r6 = r1[7];
              r6 = r6[7];
              r6 = r6.ok;
              if (!r6) { block = 493; continue; }
              r6 = r1[7];
              r6 = r6[7];
              r6 = r6.updated;
              if (r6 === r8) { block = 502; continue; }
            case 493:
              handler = 2271;
              r1[9] = r19;
              block = 633; continue;
            case 502:
              handler = 2271;
              r6 = r1[7];
              r21 = r1[8];
              r23 = r6[4];
              r22 = r6[2];
              r23.startedWith = r22;
              r23 = r6[4];
              r22 = r6[3];
              r23.localTargets = r22;
              r21 = r21[20];
              r6 = r6[4];
              r21 = Reflect.apply(r21, r17, [r6]);
              r1[10] = r7;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r21;
              return r6;
            case 578:
              handler = 2271;
              r1[9] = r19;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 597:
              handler = 2271;
              r1[9] = r19;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 620:
              handler = 2271;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 629:
              handler = 2271;
              r1[9] = r19;
            case 633:
              handler = 2271;
              r6 = r1[7];
              r22 = r1[8];
              r24 = r6[5];
              r23 = r22[13];
              r21 = null;
              if (!(r24 === r23)) { block = 691; continue; }
              r24 = r22[8];
              r23 = r24.get;
              r22 = r6[1];
              r22 = Reflect.apply(r23, r24, [r22]);
              r6 = r6[4];
              r21 = null;
              if (!(r22 === r6)) { block = 691; continue; }
              r6 = r1[7];
              r21 = r6[4];
            case 691:
              handler = 2271;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r21;
              return r6;
            case 710:
              handler = 2271;
              if (r3 === r5) { block = 2262; continue; }
              if (r3 === r4) { block = 2243; continue; }
              r1[8] = r9;
              r23 = H.scope(null);
              r1[7] = r23;
              r6 = r1[0];
              r27 = r1[1];
              r23[0] = r17;
              r23[1] = r17;
              r23[2] = r17;
              r23[3] = r17;
              r23[4] = r17;
              r23[5] = r17;
              r23[6] = r17;
              r23[7] = r17;
              r23[8] = r17;
              r23[9] = r17;
              r23[10] = r17;
              r23[11] = r17;
              r23[12] = r17;
              r23[13] = r17;
              r21 = r9[4];
              r26 = Reflect.apply(r21, r17, []);
              r23[0] = r26;
              if (!r26) { block = 835; continue; }
              r21 = r9[5];
              r21 = Reflect.apply(r21, r17, []);
              if (!r21) { block = 835; continue; }
              r21 = r9[14];
              if (r21) { block = 850; continue; }
            case 835:
              handler = 2271;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              return r21;
            case 850:
              handler = 2271;
              r21 = r26.startAsync;
              if (typeof r21 === "function") { block = 877; continue; }
              r21 = r26.start;
              if (!(typeof r21 === "function")) { block = 2228; continue; }
            case 877:
              handler = 2271;
              r22 = H.globalValue("String");
              r21 = r6.peerKey;
              if (r21) { block = 895; continue; }
              r21 = r13;
            case 895:
              handler = 2271;
              r22 = Reflect.apply(r22, r17, [r21]);
              r21 = r22.trim;
              r25 = Reflect.apply(r21, r22, []);
              r22 = H.globalValue("Number");
              r21 = r6.port;
              r24 = Reflect.apply(r22, r17, [r21]);
              if (!r25) { block = 2213; continue; }
              r22 = H.globalValue("Number");
              r21 = r22.isFinite;
              r21 = Reflect.apply(r21, r22, [r24]);
              if (!r21) { block = 2213; continue; }
              if (r24 <= r19) { block = 2213; continue; }
              if (r27) { block = 978; continue; }
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              return r21;
            case 978:
              handler = 2271;
              r21 = r9[15];
              r30 = Reflect.apply(r21, r17, [r25, r24]);
              r23[1] = r30;
              r28 = H.globalValue("Array");
              r22 = r28.isArray;
              r21 = r6.candidates;
              r21 = Reflect.apply(r22, r28, [r21]);
              if (r21) { block = 1023; continue; }
              r31 = [];
              block = 1044; continue;
            case 1023:
              handler = 2271;
              r28 = r6.candidates;
              r22 = r28.filter;
              r21 = make36567(r17);
              r31 = Reflect.apply(r22, r28, [r21]);
            case 1044:
              handler = 2271;
              r23[2] = r31;
              r28 = H.globalValue("Array");
              r22 = r28.isArray;
              r21 = r6.localCandidates;
              r21 = Reflect.apply(r22, r28, [r21]);
              if (r21) { block = 1079; continue; }
              r34 = [];
              block = 1100; continue;
            case 1079:
              handler = 2271;
              r28 = r6.localCandidates;
              r22 = r28.filter;
              r21 = make36568(r17);
              r34 = Reflect.apply(r22, r28, [r21]);
            case 1100:
              handler = 2271;
              r23[3] = r34;
              r22 = r9[8];
              r21 = r22.get;
              r21 = Reflect.apply(r21, r22, [r30]);
              r23[4] = r21;
              r28 = r21;
              if (!r21) { block = 1148; continue; }
              r22 = r21.startedWith;
              r32 = r22.length;
              r22 = r31.length;
              r28 = r32 === r22;
            case 1148:
              handler = 2271;
              if (!r28) { block = 1173; continue; }
              r33 = r21.startedWith;
              r32 = r33.every;
              r22 = make36569(r23);
              r28 = Reflect.apply(r32, r33, [r22]);
            case 1173:
              handler = 2271;
              if (!r28) { block = 1196; continue; }
              r22 = r21.localTargets;
              r32 = r22.length;
              r22 = r34.length;
              r28 = r32 === r22;
            case 1196:
              handler = 2271;
              if (!r28) { block = 1221; continue; }
              r33 = r21.localTargets;
              r32 = r33.every;
              r22 = make36570(r23);
              r28 = Reflect.apply(r32, r33, [r22]);
            case 1221:
              handler = 2271;
              r22 = r21;
              if (!r22) { block = 1246; continue; }
              r33 = r9[29];
              r32 = r21.handle;
              r32 = Reflect.apply(r33, r17, [r32]);
              r22 = r32 === r10;
            case 1246:
              handler = 2271;
              if (!r21) { block = 1274; continue; }
              if (r22) { block = 1274; continue; }
              if (!r28) { block = 1274; continue; }
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r32 = {value: null, done: true};
              r32.value = r21;
              return r32;
            case 1274:
              handler = 2271;
              if (!r21) { block = 1299; continue; }
              r33 = r9[29];
              r32 = r21.handle;
              r32 = Reflect.apply(r33, r17, [r32]);
              if (r32 === r11) { block = 2194; continue; }
            case 1299:
              handler = 2271;
              if (!r21) { block = 1466; continue; }
              if (r28) { block = 1466; continue; }
              r32 = r31.length;
              r28 = r34.length;
              r28 = r32 + r28;
              if (!(r28 > r19)) { block = 1466; continue; }
              r28 = r26.updateCandidates;
              if (!(typeof r28 === "function")) { block = 1466; continue; }
              r28 = r9[13];
              r23[5] = r28;
              r32 = r9[10];
              r28 = r32.get;
              r28 = Reflect.apply(r28, r32, [r30]);
              r1[2] = r28;
              if (!(r28 == r15)) { block = 1380; continue; }
              r1[2] = r19;
            case 1380:
              handler = 2271;
              r28 = r1[2];
              r23[6] = r28;
              r1[9] = r5;
              r28 = r9[6];
              r1[6] = r28;
              r33 = r26.updateCandidates;
              r32 = r21.handle;
              r28 = r31.join;
              r31 = Reflect.apply(r28, r31, [r12]);
              r28 = r34.join;
              r28 = Reflect.apply(r28, r34, [r12]);
              r31 = Reflect.apply(r33, r26, [r32, r31, r28]);
              r1[10] = r4;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r28 = {value: null, done: false};
              r28.value = r31;
              return r28;
            case 1466:
              handler = 2271;
              if (!r21) { block = 1506; continue; }
              r28 = r21.startedWith;
              r28 = r28.length;
              if (!(r28 > r19)) { block = 1506; continue; }
              if (r22) { block = 1506; continue; }
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r21;
              return r22;
            case 1506:
              handler = 2271;
              if (!r21) { block = 1519; continue; }
              r22 = r9[26];
              r22 = Reflect.apply(r22, r17, [r25, r24]);
            case 1519:
              handler = 2271;
              r28 = r9[10];
              r22 = r28.get;
              r22 = Reflect.apply(r22, r28, [r30]);
              r1[4] = r22;
              if (!(r22 == r15)) { block = 1545; continue; }
              r1[4] = r19;
            case 1545:
              handler = 2271;
              r22 = r1[4];
              r23[8] = r22;
              r28 = H.globalValue("Array");
              r23 = r28.isArray;
              r22 = r6.candidates;
              r22 = Reflect.apply(r23, r28, [r22]);
              r23 = r13;
              if (!r22) { block = 1612; continue; }
              r30 = r6.candidates;
              r28 = r30.filter;
              r22 = make36571(r17);
              r28 = Reflect.apply(r28, r30, [r22]);
              r22 = r28.join;
              r23 = Reflect.apply(r22, r28, [r12]);
            case 1612:
              handler = 2271;
              r30 = H.globalValue("Array");
              r28 = r30.isArray;
              r22 = r6.localCandidates;
              r28 = Reflect.apply(r28, r30, [r22]);
              r22 = r13;
              if (!r28) { block = 1671; continue; }
              r30 = r6.localCandidates;
              r28 = r30.filter;
              r6 = make36572(r17);
              r28 = Reflect.apply(r28, r30, [r6]);
              r6 = r28.join;
              r22 = Reflect.apply(r6, r28, [r12]);
            case 1671:
              handler = 2271;
              r6 = r26.startAsync;
              if (typeof r6 === "function") { block = 2139; continue; }
              r6 = r26.start;
              r40 = r26;
              r39 = r27;
              r38 = r25;
              r37 = r23;
              r36 = r22;
              r35 = r24;
              r29 = Reflect.apply(r6, r40, [r39, r38, r37, r36, r35]);
            case 1712:
              handler = 2271;
              r6 = r1[7];
              r28 = r1[8];
              r6[9] = r29;
              r29 = r28[6];
              r28 = r6[9];
              r28 = Reflect.apply(r29, r17, [r28]);
              r6[10] = r28;
              r6 = r6[10];
              r6 = r6.ok;
              if (r6) { block = 1768; continue; }
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 1768:
              handler = 2271;
              r6 = r1[7];
              r29 = H.globalValue("Number");
              r28 = r6[10];
              r28 = r28.handle;
              r28 = Reflect.apply(r29, r17, [r28]);
              r6[11] = r28;
              r6 = r6[10];
              r6 = r6.url;
              r28 = r13;
              if (!(typeof r6 === "string")) { block = 1830; continue; }
              r6 = r1[7];
              r6 = r6[10];
              r28 = r6.url;
            case 1830:
              handler = 2271;
              r6 = r1[7];
              r6[12] = r28;
              r29 = H.globalValue("Number");
              r28 = r29.isFinite;
              r6 = r6[11];
              r6 = Reflect.apply(r28, r29, [r6]);
              if (!r6) { block = 2124; continue; }
              r6 = r1[7];
              r6 = r6[11];
              if (r6 <= r19) { block = 2124; continue; }
              r6 = r1[7];
              r28 = r6[12];
              if (!r28) { block = 2124; continue; }
              r28 = r1[8];
              r29 = r28[10];
              r28 = r29.get;
              r6 = r6[1];
              r6 = Reflect.apply(r28, r29, [r6]);
              r1[5] = r6;
              if (!(r6 == r15)) { block = 1927; continue; }
              r1[5] = r19;
            case 1927:
              handler = 2271;
              r6 = r1[7];
              r29 = r1[5];
              r28 = r6[8];
              if (!(r29 === r28)) { block = 2082; continue; }
              r28 = r1[8];
              r29 = {handle: null, baseUrl: null, candidates: null, startedWith: null, localTargets: null, snapshotSupported: null, snapshot: null};
              r30 = r6[11];
              r29.handle = r30;
              r30 = r6[12];
              r29.baseUrl = r30;
              r31 = r28[7];
              r30 = r6[10];
              r30 = r30.candidates;
              r30 = Reflect.apply(r31, r17, [r30]);
              r29.candidates = r30;
              r30 = r6[2];
              r29.startedWith = r30;
              r30 = r6[3];
              r29.localTargets = r30;
              r6[13] = r29;
              r32 = r28[8];
              r31 = r32.set;
              r30 = r6[1];
              r29 = r6[13];
              r29 = Reflect.apply(r31, r32, [r30, r29]);
              r29 = r28[20];
              r28 = r6[13];
              r29 = Reflect.apply(r29, r17, [r28]);
              r1[10] = r16;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r28 = {value: null, done: false};
              r28.value = r29;
              return r28;
            case 2082:
              handler = 2271;
              r1[9] = r4;
              r29 = r6[0];
              r28 = r29.stop;
              r6 = r6[11];
              r6 = Reflect.apply(r28, r29, [r6]);
              r1[9] = r19;
            case 2109:
              handler = 2271;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 2124:
              handler = 2271;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 2139:
              handler = 2271;
              r6 = r26.startAsync;
              r40 = r26;
              r39 = r27;
              r38 = r25;
              r37 = r23;
              r36 = r22;
              r35 = r24;
              r22 = Reflect.apply(r6, r40, [r39, r38, r37, r36, r35]);
              r1[10] = r18;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r22;
              return r6;
            case 2194:
              handler = 2271;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r21;
              return r6;
            case 2213:
              handler = 2271;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 2228:
              handler = 2271;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 2243:
              handler = 2271;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 2262:
              handler = 2271;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 2271:
              handler = -1;
              r6 = caught;
              r21 = r1[9];
              if (r19 === r21) { block = 2303; continue; }
              if (r5 === r21) { block = 2294; continue; }
              r1[10] = r20;
              block = 82; continue;
            case 2294:
              handler = -1;
              r1[10] = r5;
              block = 82; continue;
            case 2303:
              handler = -1;
              r2 = r7;
              r1[11] = r7;
              throw r6;
            case 2312:
              handler = -1;
              if (r3 === r5) { block = 2344; continue; }
              if (r3 === r4) { block = 2332; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 2332:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 2344:
              handler = -1;
              throw r0;
            case 2346:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[11] = r0;
              r39 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r39);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31806 · ?anon_0_
  function make31806(env) {
    return H.capture(function fn31806(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, step;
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
              if (r0 === r4) { block = 1336; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r16 = r2;
              r7 = 3;
              r5 = 1;
              r15 = 0;
              r14 = globalThis;
              r13 = env.p;
              r12 = void 0;
              r11 = null;
              r10 = "";
              r9 = 1200;
              r8 = "no-peer";
              if (r16 === r7) { block = 1302; continue; }
            case 69:
              handler = 1254;
              r2 = r4;
              r1[12] = r4;
              r16 = r1[11];
              if (r15 === r16) { block = 1051; continue; }
              if (r5 === r16) { block = 1004; continue; }
              if (r4 === r16) { block = 118; continue; }
              r16 = r1[10];
              r6 = r16;
              r1[9] = r5;
              r17 = r1[1];
              H.close(r17, true);
              throw r16;
            case 118:
              handler = 1254;
              if (r3 === r5) { block = 995; continue; }
              if (r3 === r4) { block = 972; continue; }
              r18 = r1[5];
              r17 = r1[6];
              r16 = r1[7];
              r17 = Reflect.apply(r18, r17, [r0]);
              r16[2] = r17;
              r16 = r16[2];
              if (!r16) { block = 176; continue; }
              r16 = r1[7];
              r17 = r16[2];
              if (typeof r17 === "object") { block = 180; continue; }
            case 176:
              handler = 1254;
              r17 = {};
              block = 184; continue;
            case 180:
              handler = 1254;
              r17 = r16[2];
            case 184:
              handler = 1254;
              r16 = r1[7];
              r16[3] = r17;
              r16 = r16[3];
              r16 = r16.error;
              if (!(r16 === r8)) { block = 225; continue; }
              r16 = r1[7];
              r16 = r16[3];
              r16 = r16.path;
              if (r16 === r12) { block = 712; continue; }
            case 225:
              handler = 1254;
              r16 = r1[7];
              r18 = H.globalValue("Array");
              r17 = r18.isArray;
              r16 = r16[3];
              r16 = r16.candidates;
              r17 = Reflect.apply(r17, r18, [r16]);
              if (!r17) { block = 284; continue; }
              r18 = r1[7];
              r16 = r1[8];
              r18 = r18[3];
              r18 = r18.candidateMaxAgeMs;
              r16 = r16[2];
              r17 = r18 === r16;
            case 284:
              handler = 1254;
              if (!r17) { block = 313; continue; }
              r18 = r1[7];
              r16 = r1[8];
              r18 = r18[3];
              r18 = r18.healthMaxAgeMs;
              r16 = r16[3];
              r17 = r18 === r16;
            case 313:
              handler = 1254;
              if (!r17) { block = 334; continue; }
              r16 = r1[7];
              r16 = r16[3];
              r16 = r16.mtu;
              r17 = r16 === r9;
            case 334:
              handler = 1254;
              r16 = r1[7];
              r16[6] = r17;
              r18 = r16[0];
              r17 = r16[6];
              r18.snapshotSupported = r17;
              r17 = r16[6];
              r16 = r1[7];
              r18 = r1[8];
              r20 = r18[22];
              if (r17) { block = 432; continue; }
              r19 = r20.add;
              r17 = r16[1];
              r17 = Reflect.apply(r19, r20, [r17]);
              r17 = r16[0];
              r17.snapshot = r11;
              r19 = r16[0];
              r17 = [];
              r19.candidates = r17;
              r1[9] = r15;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              return r17;
            case 432:
              handler = 1254;
              r19 = r20.delete;
              r17 = r16[1];
              r17 = Reflect.apply(r19, r20, [r17]);
              r17 = {path: null, peer: null, error: null, attempts: null, candidates: null, candidateMaxAgeMs: null, healthMaxAgeMs: null, mtu: 1200};
              r19 = r18[28];
              r18 = r16[3];
              r18 = r18.path;
              r18 = Reflect.apply(r19, r12, [r18]);
              r17.path = r18;
              r16 = r16[3];
              r16 = r16.peer;
              r18 = r10;
              if (!(typeof r16 === "string")) { block = 513; continue; }
              r16 = r1[7];
              r16 = r16[3];
              r18 = r16.peer;
            case 513:
              handler = 1254;
              r16 = r1[7];
              r17.peer = r18;
              r16 = r16[3];
              r16 = r16.error;
              r18 = r10;
              if (!(typeof r16 === "string")) { block = 554; continue; }
              r16 = r1[7];
              r16 = r16[3];
              r18 = r16.error;
            case 554:
              handler = 1254;
              r16 = r1[7];
              r17.error = r18;
              r16 = r16[3];
              r16 = r16.attempts;
              r19 = 0;
              if (!(typeof r16 === "number")) { block = 596; continue; }
              r16 = r1[7];
              r16 = r16[3];
              r19 = r16.attempts;
            case 596:
              handler = 1254;
              r16 = r1[7];
              r18 = r1[8];
              r17.attempts = r19;
              r20 = r18[7];
              r19 = r16[3];
              r19 = r19.candidates;
              r19 = Reflect.apply(r20, r12, [r19]);
              r17.candidates = r19;
              r19 = r18[2];
              r17.candidateMaxAgeMs = r19;
              r18 = r18[3];
              r17.healthMaxAgeMs = r18;
              r16[7] = r17;
              r18 = r16[0];
              r17 = r16[7];
              r18.snapshot = r17;
              r18 = r16[0];
              r17 = r16[7];
              r17 = r17.candidates;
              r18.candidates = r17;
              r17 = r16[7];
              r1[9] = r15;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r17;
              return r16;
            case 712:
              handler = 1254;
              r16 = r1[8];
              r16 = r16[8];
              r1[2] = r16;
              r17 = r16;
              r16 = H.begin(r17);
              r1[2] = r17;
              r1[1] = r16;
            case 738:
              handler = 1254;
              r17 = r1[2];
              r16 = r1[1];
              step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
              r1[1] = r16;
              if (r16 === r12) { block = 925; continue; }
              r1[9] = r4;
              r1[3] = r17;
              r16 = r17;
              r18 = H.begin(r16);
              r1[3] = r16;
              r1[4] = r12;
              r17 = r18;
              step = H.next(r17); if (step) { r16 = step.value; } else { r17 = r16 = void 0; };
              r20 = r17;
              r17 = r20 === r12;
              if (r17) { block = 804; continue; }
              r1[4] = r16;
            case 804:
              handler = 1254;
              r18 = r1[7];
              r16 = r1[4];
              r18[4] = r16;
              r1[4] = r12;
              r16 = r20;
              if (r17) { block = 860; continue; }
              r19 = r1[3];
              r18 = r20;
              step = H.next(r18); if (step) { r20 = step.value; } else { r18 = r20 = void 0; };
              r19 = r18 === r12;
              r17 = r19;
              r16 = r18;
              if (r19) { block = 860; continue; }
              r1[4] = r20;
              r17 = r19;
              r16 = r18;
            case 860:
              handler = 1254;
              r19 = r1[7];
              r18 = r1[4];
              r19[5] = r18;
              if (r17) { block = 878; continue; }
              H.close(r16, false);
            case 878:
              handler = 1254;
              r16 = r1[7];
              r18 = r16[5];
              r17 = r16[0];
              if (!(r18 === r17)) { block = 916; continue; }
              r17 = r1[8];
              r18 = r17[8];
              r17 = r18.delete;
              r16 = r16[4];
              r16 = Reflect.apply(r17, r18, [r16]);
            case 916:
              handler = 1254;
              r1[9] = r5;
              block = 738; continue;
            case 925:
              handler = 1254;
              r16 = r1[7];
              r17 = r16[0];
              r17.snapshot = r11;
              r17 = r16[0];
              r16 = [];
              r17.candidates = r16;
              r1[9] = r15;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              return r16;
            case 972:
              handler = 1254;
              r1[9] = r15;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 995:
              handler = 1254;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 1004:
              handler = 1254;
              r16 = r1[7];
              r1[9] = r15;
              r17 = r16[0];
              r17.snapshot = r11;
              r17 = r16[0];
              r16 = [];
              r17.candidates = r16;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              return r16;
            case 1051:
              handler = 1254;
              if (r3 === r5) { block = 1245; continue; }
              if (r3 === r4) { block = 1226; continue; }
              r1[8] = r13;
              r17 = H.scope(null);
              r1[7] = r17;
              r16 = r1[0];
              r17[0] = r16;
              r17[1] = r12;
              r17[2] = r12;
              r17[3] = r12;
              r17[4] = r12;
              r17[5] = r12;
              r17[6] = r12;
              r17[7] = r12;
              r18 = r13[4];
              r18 = Reflect.apply(r18, r12, []);
              r17[1] = r18;
              if (!r18) { block = 1211; continue; }
              r17 = r18.diagnose;
              if (!(typeof r17 === "function")) { block = 1211; continue; }
              r1[9] = r5;
              r17 = H.globalValue("JSON");
              r1[6] = r17;
              r17 = r17.parse;
              r1[5] = r17;
              r17 = r18.diagnose;
              r16 = r16.handle;
              r17 = Reflect.apply(r17, r18, [r16]);
              r1[11] = r4;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 1211:
              handler = 1254;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              return r16;
            case 1226:
              handler = 1254;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 1245:
              handler = 1254;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 1254:
              handler = -1;
              r16 = caught;
              r6 = r16;
              r1[10] = r16;
              r16 = r1[9];
              if (r15 === r16) { block = 1293; continue; }
              if (r5 === r16) { block = 1284; continue; }
              r1[11] = r7;
              block = 69; continue;
            case 1284:
              handler = -1;
              r1[11] = r5;
              block = 69; continue;
            case 1293:
              handler = -1;
              r2 = r7;
              r1[12] = r7;
              throw r6;
            case 1302:
              handler = -1;
              if (r3 === r5) { block = 1334; continue; }
              if (r3 === r4) { block = 1322; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1322:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1334:
              handler = -1;
              throw r0;
            case 1336:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[12] = r0;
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

  // F31807 · ?anon_0_
  function make31807(env) {
    return H.capture(function fn31807(arg1) {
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
              if (r0 === r4) { block = 331; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 294; continue; }
              handler = 283;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 95; continue; }
              r5 = 1;
              if (r3 === r5) { block = 86; continue; }
              if (!(r3 === r4)) { block = 175; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 86:
              handler = 283;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 95:
              handler = 283;
              r5 = 1;
              if (r3 === r5) { block = 274; continue; }
              if (r3 === r4) { block = 255; continue; }
              r7 = env.p;
              r1[2] = r7;
              r9 = H.scope(null);
              r1[1] = r9;
              r8 = r1[0];
              r9[0] = r8;
              r8 = r8.p2p;
              r9 = r8;
              if (!r9) { block = 172; continue; }
              r12 = r7[27];
              r11 = r8.peerKey;
              r10 = r8.port;
              r8 = void 0;
              r9 = Reflect.apply(r12, r8, [r11, r10]);
            case 172:
              handler = 283;
              if (r9) { block = 217; continue; }
            case 175:
              handler = 283;
              r8 = r1[1];
              r10 = r1[2];
              r11 = r10[23];
              r10 = r8[0];
              r8 = void 0;
              r10 = Reflect.apply(r11, r8, [r10]);
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r8 = {value: null, done: true};
              r8.value = r10;
              return r8;
            case 217:
              handler = 283;
              r8 = r7[20];
              r7 = void 0;
              r7 = Reflect.apply(r8, r7, [r9]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 255:
              handler = 283;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 274:
              handler = 283;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 283:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 294:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 329; continue; }
              if (r3 === r4) { block = 317; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 317:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 329:
              handler = -1;
              throw r0;
            case 331:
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

  // F31808 · ?anon_0_
  function make31808(env) {
    return H.capture(function fn31808(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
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
              if (r0 === r4) { block = 906; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 869; continue; }
              handler = 858;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r12 = 0;
              if (r12 === r7) { block = 555; continue; }
              r5 = 1;
              if (r5 === r7) { block = 391; continue; }
              if (r3 === r5) { block = 382; continue; }
              if (r3 === r4) { block = 363; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r7[4] = r0;
              r9 = r8[13];
              r8 = r7[2];
              if (!(r9 === r8)) { block = 340; continue; }
              r8 = r7[0];
              r8 = r8.p2p;
              r7 = r7[1];
              if (!(r8 === r7)) { block = 340; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r11 = r8[27];
              r8 = r7[1];
              r10 = r8.peerKey;
              r8 = r7[1];
              r9 = r8.port;
              r8 = void 0;
              r9 = Reflect.apply(r11, r8, [r10, r9]);
              r7 = r7[3];
              if (!(r9 === r7)) { block = 340; continue; }
              r7 = r1[1];
              r7 = r7[0];
              r7 = r7.p2pBaseUrl;
              if (!r7) { block = 246; continue; }
              r7 = r1[1];
              r9 = r7[0];
              r9 = r9.p2pBaseUrl;
              r7 = r7[3];
              r7 = r7.baseUrl;
              if (r9 === r7) { block = 246; continue; }
              r7 = r1[1];
              r9 = r1[2];
              r9 = r9[12];
              r7 = r7[0];
              r7 = Reflect.apply(r9, r8, [r7]);
            case 246:
              handler = 858;
              r7 = r1[1];
              r10 = r7[0];
              r9 = r7[3];
              r9 = r9.baseUrl;
              r10.p2pBaseUrl = r9;
              r9 = r7[1];
              r7 = r7[4];
              r10 = null;
              r10 = r7 == r10;
              r8 = void 0;
              if (r10) { block = 294; continue; }
              r8 = r7.candidates;
            case 294:
              handler = 858;
              if (r8) { block = 301; continue; }
              r8 = [];
            case 301:
              handler = 858;
              r7 = r1[1];
              r9.ownCandidates = r8;
              r7 = r7[1];
              r8 = r7.ownCandidates;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 340:
              handler = 858;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r8 = [];
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 363:
              handler = 858;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 382:
              handler = 858;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 391:
              handler = 858;
              if (r3 === r5) { block = 546; continue; }
              if (r3 === r4) { block = 527; continue; }
              r7 = r1[1];
              r7[3] = r0;
              r8 = r7[3];
              if (!r8) { block = 504; continue; }
              r8 = r1[2];
              r9 = r8[13];
              r8 = r7[2];
              if (!(r9 === r8)) { block = 504; continue; }
              r8 = r7[0];
              r8 = r8.p2p;
              r7 = r7[1];
              if (!(r8 === r7)) { block = 504; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r9 = r8[20];
              r8 = r7[3];
              r7 = void 0;
              r7 = Reflect.apply(r9, r7, [r8]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 504:
              handler = 858;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = [];
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 527:
              handler = 858;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 546:
              handler = 858;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 555:
              handler = 858;
              r5 = 1;
              if (r3 === r5) { block = 849; continue; }
              if (r3 === r4) { block = 830; continue; }
              r8 = env.p;
              r1[2] = r8;
              r11 = H.scope(null);
              r1[1] = r11;
              r7 = r1[0];
              r11[0] = r7;
              r10 = void 0;
              r11[1] = r10;
              r11[2] = r10;
              r11[3] = r10;
              r11[4] = r10;
              r7 = r7.p2p;
              r11[1] = r7;
              if (!r7) { block = 807; continue; }
              r9 = r7.privateKey;
              if (!r9) { block = 807; continue; }
              r9 = r7.peerKey;
              if (!r9) { block = 807; continue; }
              r9 = globalThis;
              r14 = H.globalValue("Number");
              r13 = r14.isFinite;
              r9 = r7.port;
              r9 = Reflect.apply(r13, r14, [r9]);
              if (!r9) { block = 807; continue; }
              r9 = r7.port;
              if (r9 <= r12) { block = 807; continue; }
              r9 = r8[13];
              r11[2] = r9;
              r9 = r8[16];
              r8 = {peerKey: null, port: null, candidates: null, localCandidates: null};
              r11 = r7.peerKey;
              r8.peerKey = r11;
              r11 = r7.port;
              r8.port = r11;
              r11 = r7.candidates;
              if (r11) { block = 747; continue; }
              r11 = [];
            case 747:
              handler = 858;
              r8.candidates = r11;
              r11 = r7.localCandidates;
              if (r11) { block = 764; continue; }
              r11 = [];
            case 764:
              handler = 858;
              r8.localCandidates = r11;
              r7 = r7.privateKey;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 807:
              handler = 858;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = [];
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 830:
              handler = 858;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 849:
              handler = 858;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 858:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 869:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 904; continue; }
              if (r3 === r4) { block = 892; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 892:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 904:
              handler = -1;
              throw r0;
            case 906:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F31809 · ?anon_0_
  function make31809(env) {
    return H.capture(function fn31809(arg1, arg2) {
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
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1039; continue; }
              r0 = arg2;
              r3 = arg1;
              r15 = r2;
              r7 = 3;
              r5 = 1;
              r14 = 0;
              r13 = void 0;
              r12 = globalThis;
              r11 = "";
              r10 = null;
              r9 = "unavailable";
              r8 = true;
              if (r15 === r7) { block = 1005; continue; }
            case 60:
              handler = 970;
              r2 = r4;
              r1[6] = r4;
              r15 = r1[3];
              if (r14 === r15) { block = 700; continue; }
              if (r5 === r15) { block = 651; continue; }
              if (r3 === r5) { block = 642; continue; }
              if (r3 === r4) { block = 619; continue; }
              r15 = r1[2];
              r15[0] = r0;
              r1[5] = r14;
              r16 = r15[0];
              if (!r16) { block = 590; continue; }
              r16 = r15[0];
              if (!(typeof r16 === "object")) { block = 590; continue; }
              r16 = r15[0];
              r15[1] = r16;
              r15 = r15[1];
              r15 = r15.available;
              if (!(r15 === r8)) { block = 508; continue; }
              r15 = r1[2];
              r17 = H.globalValue("Number");
              r16 = r15[1];
              r16 = r16.port;
              r16 = Reflect.apply(r17, r13, [r16]);
              r15[3] = r16;
              r17 = H.globalValue("Array");
              r16 = r17.isArray;
              r15 = r15[1];
              r15 = r15.candidates;
              r15 = Reflect.apply(r16, r17, [r15]);
              if (r15) { block = 221; continue; }
              r16 = [];
              block = 250; continue;
            case 221:
              handler = 970;
              r15 = r1[2];
              r15 = r15[1];
              r18 = r15.candidates;
              r17 = r18.filter;
              r15 = make36573(r13);
              r16 = Reflect.apply(r17, r18, [r15]);
            case 250:
              handler = 970;
              r15 = r1[2];
              r15[4] = r16;
              r15 = r15[4];
              r15 = r15.length;
              if (r15) { block = 299; continue; }
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r16 = {available: false, reason: "no-candidates"};
              r15 = {value: null, done: true};
              r15.value = r16;
              return r15;
            case 299:
              handler = 970;
              r15 = r1[2];
              r17 = H.globalValue("Number");
              r16 = r17.isFinite;
              r15 = r15[3];
              r15 = Reflect.apply(r16, r17, [r15]);
              if (!r15) { block = 479; continue; }
              r15 = r1[2];
              r15 = r15[3];
              if (r15 <= r14) { block = 479; continue; }
              r15 = r1[2];
              r15 = r15[1];
              r16 = r15.publicKey;
              r15 = r11;
              if (!(typeof r16 === "string")) { block = 392; continue; }
              r16 = r1[2];
              r16 = r16[1];
              r17 = r16.publicKey;
              r16 = r17.trim;
              r15 = Reflect.apply(r16, r17, []);
            case 392:
              handler = 970;
              r18 = r1[2];
              r18[5] = r15;
              r16 = {available: true, port: null, candidates: null};
              r15 = r18[3];
              r16.port = r15;
              r15 = r18[4];
              r16.candidates = r15;
              r15 = r18[5];
              if (r15) { block = 433; continue; }
              r15 = {};
              block = 450; continue;
            case 433:
              handler = 970;
              r17 = {publicKey: null};
              r18 = r18[5];
              r17.publicKey = r18;
              r15 = r17;
            case 450:
              handler = 970;
              r22 = r16;
              r21 = r15;
              r15 = H.spread(r22, r21);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r16;
              return r15;
            case 479:
              handler = 970;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r16 = {available: false, reason: "bad-port"};
              r15 = {value: null, done: true};
              r15.value = r16;
              return r15;
            case 508:
              handler = 970;
              r15 = r1[2];
              r15 = r15[1];
              r15 = r15.reason;
              r16 = r9;
              if (!(typeof r15 === "string")) { block = 545; continue; }
              r15 = r1[2];
              r15 = r15[1];
              r16 = r15.reason;
            case 545:
              handler = 970;
              r15 = r1[2];
              r15[2] = r16;
              r16 = {available: false, reason: null};
              r15 = r15[2];
              r16.reason = r15;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r16;
              return r15;
            case 590:
              handler = 970;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r16 = {available: false, reason: "bad-reply"};
              r15 = {value: null, done: true};
              r15.value = r16;
              return r15;
            case 619:
              handler = 970;
              r1[5] = r14;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 642:
              handler = 970;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 651:
              handler = 970;
              r15 = r1[4];
              r6 = r15;
              r1[5] = r14;
              if (r15 == r10) { block = 671; continue; }
              r15 = r15.code;
            case 671:
              handler = 970;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r16 = {available: false, reason: "unreachable"};
              r15 = {value: null, done: true};
              r15.value = r16;
              return r15;
            case 700:
              handler = 970;
              if (r3 === r5) { block = 961; continue; }
              if (r3 === r4) { block = 942; continue; }
              r15 = H.scope(null);
              r1[2] = r15;
              r16 = r1[0];
              r18 = r1[1];
              r15[0] = r13;
              r15[1] = r13;
              r15[2] = r13;
              r15[3] = r13;
              r15[4] = r13;
              r15[5] = r13;
              r15 = r18.via;
              r19 = H.globalValue("Array");
              r17 = r19.isArray;
              r15 = r18.candidates;
              r15 = Reflect.apply(r17, r19, [r15]);
              if (!r15) { block = 798; continue; }
              r15 = r18.candidates;
              r15 = r15.length;
            case 798:
              handler = 970;
              r1[5] = r5;
              r17 = r18.phonePublicKey;
              if (r17) { block = 814; continue; }
              r17 = r11;
            case 814:
              handler = 970;
              r15 = {phonePublicKey: null, candidates: null, localCandidates: null};
              r15.phonePublicKey = r17;
              r20 = H.globalValue("Array");
              r19 = r20.isArray;
              r17 = r18.candidates;
              r17 = Reflect.apply(r19, r20, [r17]);
              if (r17) { block = 859; continue; }
              r17 = [];
              block = 865; continue;
            case 859:
              handler = 970;
              r17 = r18.candidates;
            case 865:
              handler = 970;
              r15.candidates = r17;
              r20 = H.globalValue("Array");
              r19 = r20.isArray;
              r17 = r18.localCandidates;
              r17 = Reflect.apply(r19, r20, [r17]);
              if (r17) { block = 900; continue; }
              r17 = [];
              block = 906; continue;
            case 900:
              handler = 970;
              r17 = r18.localCandidates;
            case 906:
              handler = 970;
              r15.localCandidates = r17;
              r16 = Reflect.apply(r16, r13, [r15]);
              r1[3] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 942:
              handler = 970;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 961:
              handler = 970;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 970:
              handler = -1;
              r15 = caught;
              r6 = r15;
              r1[4] = r15;
              r15 = r1[5];
              if (r14 === r15) { block = 996; continue; }
              r1[3] = r5;
              block = 60; continue;
            case 996:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 1005:
              handler = -1;
              if (r3 === r5) { block = 1037; continue; }
              if (r3 === r4) { block = 1025; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1025:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1037:
              handler = -1;
              throw r0;
            case 1039:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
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

  // F36565
  function make36565(env) {
    return H.capture(function fn36565() {
      return null;
    }, env);
  }

  // F36566 · cleanup
  function make36566(env) {
    return H.capture(function cleanup() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = env.p;
      r3 = r2[9];
      r4 = r3.get;
      r2 = r1[2];
      r4 = Reflect.apply(r4, r3, [r2]);
      r1 = r1[5];
      if (!(!(r4 === r1))) {
        r1 = r3.delete;
        r1 = Reflect.apply(r1, r3, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F36567
  function make36567(env) {
    return H.capture(function fn36567(arg1) {
      return typeof arg1 === "string";
    }, env);
  }

  // F36568
  function make36568(env) {
    return H.capture(function fn36568(arg1) {
      return typeof arg1 === "string";
    }, env);
  }

  // F36569
  function make36569(env) {
    return H.capture(function fn36569(arg1) {
      const value = env[2];
      const get_includes = value.includes;
      return Reflect.apply(get_includes, value, [arg1]);
    }, env);
  }

  // F36570
  function make36570(env) {
    return H.capture(function fn36570(arg1) {
      const value = env[3];
      const get_includes = value.includes;
      return Reflect.apply(get_includes, value, [arg1]);
    }, env);
  }

  // F36571
  function make36571(env) {
    return H.capture(function fn36571(arg1) {
      return typeof arg1 === "string";
    }, env);
  }

  // F36572
  function make36572(env) {
    return H.capture(function fn36572(arg1) {
      return typeof arg1 === "string";
    }, env);
  }

  // F36573
  function make36573(env) {
    return H.capture(function fn36573(arg1) {
      return typeof arg1 === "string";
    }, env);
  }

  return make1510(void 0);
};
