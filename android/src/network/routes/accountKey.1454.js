// Metro 1454 · accountKey
module.exports = function(H) {
  // F1455
  function make1455(env) {
    return H.capture(function module1454(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      r5 = H.scope(env);
      r10 = metroRequire;
      r5[0] = r10;
      r4 = exports;
      r9 = dependencies;
      r5[1] = r9;
      r7 = globalThis;
      r11 = H.globalValue("Object");
      r8 = r11.defineProperty;
      r6 = "__esModule";
      r3 = {value: true};
      r3 = Reflect.apply(r8, r11, [r4, r6, r3]);
      r1 = void 0;
      r4.CHANNELS = r1;
      r4.CHANNEL_MODES = r1;
      r4.LINE_ORDER = r1;
      r3 = make10243(r1);
      r4.accountKey = r3;
      r3 = make10238(r5);
      r4.budgetOf = r3;
      r3 = make10242(r5);
      r4.channelAvailable = r3;
      r3 = make10240(r5);
      r4.channelModeAllows = r3;
      r3 = make10241(r5);
      r4.channelSpec = r3;
      r3 = make10239(r5);
      r4.discoveryAllowed = r3;
      const relayList = make10237(r5);
      const common = {inAuto: true, backoffThreshold: 2, budget: 'lan'};
      r5[2] = r4.CHANNELS = [
        {...common, mode: 'lan', channel: 'lan', single: true, addressOf: make10244(r1)},
        {...common, mode: 'wan', channel: 'relay', addressOf: make10247(r5), addressesOf: relayList},
      ];
      r5[3] = {auto: ['lan', 'relay', 'control'], lan: ['lan'], wan: ['relay', 'control']};
      r4.LINE_ORDER = ['lan', 'relay'];
      r4.CHANNEL_MODES = ['auto', 'lan', 'wan'];
    }, env);
  }

  // F10237 · relayList
  function make10237(env) {
    return H.capture(function relayList(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_routableRelayAddresses = value4.routableRelayAddresses;
      return get_routableRelayAddresses(arg1);
    }, env);
  }

  // F10238 · budgetOf
  function make10238(env) {
    return H.capture(function budgetOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = H.scope(null);
      r4 = arg1;
      r3[0] = r4;
      if (!(r4)) {
        r0 = null;
        return r0;
      }
      r4 = env;
      r5 = r4[0];
      r4 = r4[1];
      r4 = r4[1];
      r1 = void 0;
      r4 = Reflect.apply(r5, r1, [r4]);
      r5 = r4.ROUTE_CHANNELS;
      r4 = r5.find;
      r3 = make22552(r3);
      r4 = Reflect.apply(r4, r5, [r3]);
      r0 = null;
      r2 = r4 == r0;
      r3 = void 0;
      if (!(r2)) {
        r3 = r4.budget;
      }
      if (!(!(r3 == r0))) {
        r3 = null;
      }
      return r3;
    }, env);
  }

  // F10239 · discoveryAllowed
  function make10239(env) {
    return H.capture(function discoveryAllowed(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = arg1;
      r1 = env;
      r1 = r1[3];
      r0 = null;
      if (!(!(r2 == r0))) {
        r2 = "auto";
      }
      r3 = r1[r2];
      if (!(!(r3 == r0))) {
        r3 = r1.auto;
      }
      r2 = arg2;
      r1 = r3.includes;
      r1 = Reflect.apply(r1, r3, [r2]);
      return r1;
    }, env);
  }

  // F10240 · channelModeAllows
  function make10240(env) {
    return H.capture(function channelModeAllows(arg1, arg2) {
      if (arg2 !== 'lan' && arg2 !== 'relay') return false;
      return arg1 === 'lan' ? arg2 === 'lan' : arg1 === 'wan' ? arg2 === 'relay' : true;
    }, env);
  }

  // F10241 · channelSpec
  function make10241(env) {
    return H.capture(function channelSpec(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = H.scope(null);
      r3 = arg1;
      r1[0] = r3;
      if (r3) {
        r2 = "auto";
        if (!(r3 === r2)) {
          r2 = env;
          r3 = r2[2];
          r2 = r3.find;
          r1 = make22553(r1);
          r1 = Reflect.apply(r2, r3, [r1]);
          if (!(r1)) {
            r1 = null;
          }
          return r1;
        }
      }
      r0 = null;
      return r0;
    }, env);
  }

  // F10242 · channelAvailable
  function make10242(env) {
    return H.capture(function channelAvailable(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r5 = arg1;
      r2 = H.scope(null);
      r2[0] = r5;
      r4 = null;
      if (r5) {
        r3 = "auto";
        r4 = null;
        if (!(r5 === r3)) {
          r3 = env;
          r5 = r3[2];
          r3 = r5.find;
          r2 = make22553(r2);
          r2 = Reflect.apply(r3, r5, [r2]);
          if (!(r2)) {
            r2 = null;
          }
          r4 = r2;
        }
      }
      if (!(r4)) {
        r1 = false;
        return r1;
      }
      r3 = arg2;
      r2 = r4.addressesOf;
      if (!(r2)) {
        r2 = globalThis;
        r5 = H.globalValue("Boolean");
        r2 = r4.addressOf;
        r2 = Reflect.apply(r2, r4, [r3]);
        r1 = void 0;
        r2 = Reflect.apply(r5, r1, [r2]);
        return r2;
      }
      r2 = r4.addressesOf;
      r2 = Reflect.apply(r2, r4, [r3]);
      r2 = r2.length;
      r0 = 0;
      r1 = r2 > r0;
      return r1;
    }, env);
  }

  // F10243 · accountKey
  function make10243(env) {
    return H.capture(function accountKey(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = arg2;
      r4 = "";
      r3 = r4;
      if (!(!(typeof r1 === "string"))) {
        r0 = r1.trim;
        r2 = Reflect.apply(r0, r1, []);
        r1 = r2.replace;
        r0 = new RegExp("\\/+$", "");
        r3 = Reflect.apply(r1, r2, [r0, r4]);
      }
      r2 = arg1;
      r0 = globalThis;
      r0 = H.globalValue("HermesInternal");
      r1 = r0.concat;
      r0 = "|";
      r0 = Reflect.apply(r1, r4, [r2, r0, r3]);
      return r0;
    }, env);
  }

  // F10244 · addressOf
  function make10244(env) {
    return H.capture(function addressOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r0 = arg1;
      r2 = r0.lanBaseUrl;
      r4 = "";
      r0 = r4;
      if (!(!(typeof r2 === "string"))) {
        r1 = r2.trim;
        r3 = Reflect.apply(r1, r2, []);
        r2 = r3.replace;
        r1 = new RegExp("\\/+$", "");
        r0 = Reflect.apply(r2, r3, [r1, r4]);
      }
      return r0;
    }, env);
  }

  // F10247 · addressOf
  function make10247(env) {
    return H.capture(function addressOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[0];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r2 = r1.routableRelayAddresses;
      r1 = arg1;
      r1 = Reflect.apply(r2, r0, [r1]);
      r1 = r1[0];
      if (!(r1)) {
        r1 = "";
      }
      return r1;
    }, env);
  }

  // F22552
  function make22552(env) {
    return H.capture(function fn22552(arg1) {
      const get_channel = arg1.channel;
      const value = env[0];
      return get_channel === value;
    }, env);
  }

  // F22553
  function make22553(env) {
    return H.capture(function fn22553(arg1) {
      const get_mode = arg1.mode;
      const value = env[0];
      return get_mode === value;
    }, env);
  }

  return make1455(void 0);
};
