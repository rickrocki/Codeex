// Metro 1504 · rediscoverPairedLan
module.exports = function(H) {
  // F1505
  function make1505(env) {
    return H.capture(function module1504(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r3 = H.scope(env);
      r8 = metroRequire;
      r3[0] = r8;
      r4 = exports;
      r5 = dependencies;
      r3[1] = r5;
      r6 = make10878(r3);
      r3[7] = r6;
      r6 = make10880(r3);
      r3[8] = r6;
      r6 = globalThis;
      r10 = H.globalValue("Object");
      r9 = r10.defineProperty;
      r7 = "__esModule";
      r6 = {value: true};
      r6 = Reflect.apply(r9, r10, [r4, r7, r6]);
      r0 = void 0;
      r4.hasLanDiscovery = r0;
      r4.lanDiscoverySupported = r0;
      r6 = make10879(r3);
      r4.rediscoverPairedLan = r6;
      r6 = r5[0];
      r9 = Reflect.apply(r8, r0, [r6]);
      r7 = r9.default;
      r6 = r5[1];
      r6 = Reflect.apply(r8, r0, [r6]);
      r6 = Reflect.apply(r7, r9, [r6]);
      r3[2] = r6;
      r6 = r5[2];
      r7 = Reflect.apply(r8, r0, [r6]);
      r6 = r7.default;
      r5 = r5[3];
      r5 = Reflect.apply(r8, r0, [r5]);
      r5 = Reflect.apply(r6, r7, [r5]);
      r3[3] = r5;
      r5 = r5.NativeModules;
      r2 = null;
      r1 = r5 == r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r5.DSHLanDiscovery;
      }
      r3[4] = r6;
      r1 = r6 == r2;
      r5 = void 0;
      if (!(r1)) {
        r5 = r6.discover;
      }
      r1 = typeof r5 === "function";
      r4.hasLanDiscovery = r1;
      r4.lanDiscoverySupported = r1;
      r3[5] = r1;
      r3[6] = r2;
      return r0;
    }, env);
  }

  // F10878 · browse
  function make10878(env) {
    return H.capture(function browse() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = env;
      r1 = r3[6];
      if (!(r1)) {
        r2 = H.scope(env);
        r4 = globalThis;
        r6 = H.globalValue("Promise");
        r8 = void 0;
        r11 = make22825(r2);
        r12 = r8;
        r7 = Reflect.construct(r6, [r11]);
        r6 = H.globalValue("Promise");
        r5 = r6.race;
        r9 = H.globalValue("Promise");
        r4 = r9.resolve;
        r10 = Reflect.apply(r4, r9, []);
        r9 = r10.then;
        r4 = make22826(r3);
        r9 = Reflect.apply(r9, r10, [r4]);
        r4 = [];
        r4[0] = r9;
        r7 = H.isObject(r7) ? r7 : r8;
        r4[1] = r7;
        r6 = Reflect.apply(r5, r6, [r4]);
        r5 = r6.catch;
        r0 = void 0;
        r4 = make22827(r0);
        r5 = Reflect.apply(r5, r6, [r4]);
        r4 = r5.finally;
        r2 = make22828(r2);
        r2 = Reflect.apply(r4, r5, [r2]);
        r3[6] = r2;
        return r2;
      }
      return r1;
    }, env);
  }

  // F10879 · rediscoverPairedLan
  function make10879(env) {
    return H.capture(function rediscoverPairedLan(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[8];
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

  // F10880 · _rediscoverPairedLan
  function make10880(env) {
    return H.capture(function _rediscoverPairedLan() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22829(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[8] = r2;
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

  // F22825
  function make22825(env) {
    return H.capture(function fn22825(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const global_setTimeout = H.globalValue("setTimeout");
      const value = make31801(scope);
      const value2 = global_setTimeout(value, 6500);
      env[0] = value2;
      return void 0;
    }, env);
  }

  // F22826
  function make22826(env) {
    return H.capture(function fn22826() {
      const value = env[4];
      const get_discover = value.discover;
      return Reflect.apply(get_discover, value, [4000]);
    }, env);
  }

  // F22827
  function make22827(env) {
    return H.capture(function fn22827() {
      return [];
    }, env);
  }

  // F22828
  function make22828(env) {
    return H.capture(function fn22828() {
      const global_clearTimeout = H.globalValue("clearTimeout");
      const value = env[0];
      global_clearTimeout(value);
      const get_p = env.p;
      get_p[6] = null;
      return void 0;
    }, env);
  }

  // F22829
  function make22829(env) {
    return H.capture(function fn22829(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make31802(scope));
    }, env);
  }

  // F31801
  function make31801(env) {
    return H.capture(function fn31801() {
      const value = env[0];
      const value2 = [];
      return value(value2);
    }, env);
  }

  // F31802 · ?anon_0_
  function make31802(env) {
    return H.capture(function fn31802(arg1, arg2) {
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
              if (r0 === r4) { block = 816; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 779; continue; }
              handler = 768;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 562; continue; }
              r5 = 1;
              if (r5 === r7) { block = 432; continue; }
              if (r4 === r7) { block = 249; continue; }
              if (r3 === r5) { block = 240; continue; }
              if (r3 === r4) { block = 221; continue; }
              r11 = r1[2];
              r11[4] = r0;
              r7 = r11[4];
              if (!r7) { block = 194; continue; }
              r10 = r1[3];
              r8 = r10[0];
              r7 = r10[1];
              r7 = r7[4];
              r9 = void 0;
              r7 = Reflect.apply(r8, r9, [r7]);
              r8 = r7.noteLanProbeEvidence;
              r7 = {generation: null, round: null, attempted: 1, reachable: true, at: null};
              r11 = r11[2];
              r7.generation = r11;
              r11 = {};
              r7.round = r11;
              r11 = r10[0];
              r10 = r10[1];
              r10 = r10[4];
              r10 = Reflect.apply(r11, r9, [r10]);
              r10 = r10.localNetworkEvidenceNow;
              r10 = Reflect.apply(r10, r9, []);
              r7.at = r10;
              r7 = Reflect.apply(r8, r9, [r7]);
            case 194:
              handler = 768;
              r7 = r1[2];
              r8 = r7[4];
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 221:
              handler = 768;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 240:
              handler = 768;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 249:
              handler = 768;
              if (r3 === r5) { block = 423; continue; }
              if (r3 === r4) { block = 404; continue; }
              r8 = r1[2];
              r7 = r1[3];
              r8[3] = r0;
              r7 = r7[3];
              r7 = r7.AppState;
              r8 = null;
              r9 = r7 == r8;
              r11 = void 0;
              r8 = void 0;
              if (r9) { block = 304; continue; }
              r8 = r7.currentState;
            case 304:
              handler = 768;
              r7 = "active";
              if (!(r8 === r7)) { block = 389; continue; }
              r7 = r1[2];
              r8 = r1[3];
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[5];
              r8 = Reflect.apply(r9, r11, [r8]);
              r10 = r8.verifyDiscoveredLan;
              r9 = r7[3];
              r8 = r7[0];
              r7 = r7[1];
              r8 = Reflect.apply(r10, r11, [r9, r8, r7]);
              r1[4] = r6;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 389:
              handler = 768;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              return r7;
            case 404:
              handler = 768;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 423:
              handler = 768;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 432:
              handler = 768;
              if (r3 === r5) { block = 553; continue; }
              if (r3 === r4) { block = 534; continue; }
              if (r0) { block = 458; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              return r7;
            case 458:
              handler = 768;
              r10 = r1[2];
              r7 = r1[3];
              r11 = r7[0];
              r8 = r7[1];
              r9 = r8[4];
              r8 = void 0;
              r9 = Reflect.apply(r11, r8, [r9]);
              r9 = r9.localNetworkEvidenceGeneration;
              r9 = Reflect.apply(r9, r8, []);
              r10[2] = r9;
              r7 = r7[7];
              r7 = Reflect.apply(r7, r8, []);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 534:
              handler = 768;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 553:
              handler = 768;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 562:
              handler = 768;
              r5 = 1;
              if (r3 === r5) { block = 759; continue; }
              if (r3 === r4) { block = 740; continue; }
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
              r10[4] = r8;
              r10 = r7[5];
              if (!r10) { block = 725; continue; }
              if (!r9) { block = 725; continue; }
              r9 = r7[3];
              r9 = r9.AppState;
              r10 = null;
              r11 = r9 == r10;
              r10 = void 0;
              if (r11) { block = 663; continue; }
              r10 = r9.currentState;
            case 663:
              handler = 768;
              r9 = "active";
              if (!(r10 === r9)) { block = 725; continue; }
              r9 = r7[0];
              r7 = r7[1];
              r7 = r7[4];
              r7 = Reflect.apply(r9, r8, [r7]);
              r7 = r7.localNetworkPermissionReady;
              r7 = Reflect.apply(r7, r8, []);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 725:
              handler = 768;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              return r5;
            case 740:
              handler = 768;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 759:
              handler = 768;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 768:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 779:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 814; continue; }
              if (r3 === r4) { block = 802; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 802:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 814:
              handler = -1;
              throw r0;
            case 816:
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

  return make1505(void 0);
};
