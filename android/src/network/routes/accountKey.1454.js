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
      r3 = {mode: "lan", channel: "lan", addressOf: null, inAuto: true};
      r6 = make10244(r1);
      r3.addressOf = r6;
      r6 = H.scope(env);
      r15 = "lan";
      r6[0] = r15;
      r8 = r9[1];
      r8 = Reflect.apply(r10, r1, [r8]);
      r11 = r8.ROUTE_CHANNELS;
      r8 = r11.find;
      r6 = make22551(r6);
      r8 = Reflect.apply(r8, r11, [r6]);
      if (!(r8)) {
        r12 = H.globalValue("Error");
        r6 = H.globalValue("HermesInternal");
        r13 = r6.concat;
        r11 = " 不在 route-channels 表里";
        r6 = "通道 ";
        r18 = Reflect.apply(r13, r6, [r15, r11]);
        r11 = void 0;
        r19 = r11;
        r6 = Reflect.construct(r12, [r18]);
        r6 = H.isObject(r6) ? r6 : r11;
        throw r6;
      }
      r6 = {backoffThreshold: null, budget: null};
      r11 = r8.backoffThreshold;
      r6.backoffThreshold = r11;
      r8 = r8.budget;
      r6.budget = r8;
      r18 = r3;
      r17 = r6;
      r6 = H.spread(r18, r17);
      r2 = true;
      H.own(r3, "single", r2);
      r6 = [];
      r6[0] = r3;
      r3 = {mode: "direct", channel: "lan", addressOf: null, inAuto: true};
      r8 = make10245(r1);
      r3.addressOf = r8;
      r8 = H.scope(env);
      r8[0] = r15;
      r11 = r9[1];
      r11 = Reflect.apply(r10, r1, [r11]);
      r12 = r11.ROUTE_CHANNELS;
      r11 = r12.find;
      r8 = make22551(r8);
      r11 = Reflect.apply(r11, r12, [r8]);
      if (!(r11)) {
        r13 = H.globalValue("Error");
        r8 = H.globalValue("HermesInternal");
        r14 = r8.concat;
        r12 = " 不在 route-channels 表里";
        r8 = "通道 ";
        r18 = Reflect.apply(r14, r8, [r15, r12]);
        r12 = void 0;
        r19 = r12;
        r8 = Reflect.construct(r13, [r18]);
        r8 = H.isObject(r8) ? r8 : r12;
        throw r8;
      }
      r8 = {backoffThreshold: null, budget: null};
      r12 = r11.backoffThreshold;
      r8.backoffThreshold = r12;
      r11 = r11.budget;
      r8.budget = r11;
      r18 = r3;
      r17 = r8;
      r8 = H.spread(r18, r17);
      H.own(r3, "single", r2);
      r6[1] = r3;
      r3 = {mode: "ipv6", channel: "ipv6", addressOf: null, inAuto: true};
      r8 = make10246(r1);
      r3.addressOf = r8;
      r8 = H.scope(env);
      r15 = "ipv6";
      r8[0] = r15;
      r11 = r9[1];
      r11 = Reflect.apply(r10, r1, [r11]);
      r12 = r11.ROUTE_CHANNELS;
      r11 = r12.find;
      r8 = make22551(r8);
      r12 = Reflect.apply(r11, r12, [r8]);
      if (!(r12)) {
        r13 = H.globalValue("Error");
        r8 = H.globalValue("HermesInternal");
        r14 = r8.concat;
        r11 = " 不在 route-channels 表里";
        r8 = "通道 ";
        r18 = Reflect.apply(r14, r8, [r15, r11]);
        r11 = void 0;
        r19 = r11;
        r8 = Reflect.construct(r13, [r18]);
        r8 = H.isObject(r8) ? r8 : r11;
        throw r8;
      }
      r8 = make10237(r5);
      r11 = {backoffThreshold: null, budget: null};
      r13 = r12.backoffThreshold;
      r11.backoffThreshold = r13;
      r12 = r12.budget;
      r11.budget = r12;
      r18 = r3;
      r17 = r11;
      r11 = H.spread(r18, r17);
      H.own(r3, "single", r2);
      r6[2] = r3;
      r3 = {mode: "wan", channel: "relay", addressOf: null, addressesOf: null, inAuto: true};
      r11 = make10247(r5);
      r3.addressOf = r11;
      r3.addressesOf = r8;
      r8 = H.scope(env);
      r15 = "relay";
      r8[0] = r15;
      r11 = r9[1];
      r11 = Reflect.apply(r10, r1, [r11]);
      r12 = r11.ROUTE_CHANNELS;
      r11 = r12.find;
      r8 = make22551(r8);
      r11 = Reflect.apply(r11, r12, [r8]);
      if (!(r11)) {
        r13 = H.globalValue("Error");
        r8 = H.globalValue("HermesInternal");
        r14 = r8.concat;
        r12 = " 不在 route-channels 表里";
        r8 = "通道 ";
        r18 = Reflect.apply(r14, r8, [r15, r12]);
        r12 = void 0;
        r19 = r12;
        r8 = Reflect.construct(r13, [r18]);
        r8 = H.isObject(r8) ? r8 : r12;
        throw r8;
      }
      r8 = {backoffThreshold: null, budget: null};
      r12 = r11.backoffThreshold;
      r8.backoffThreshold = r12;
      r11 = r11.budget;
      r8.budget = r11;
      r18 = r3;
      r17 = r8;
      r8 = H.spread(r18, r17);
      r6[3] = r3;
      r3 = {mode: "tunnel", channel: "tunnel", addressOf: null, inAuto: true, afterCurrentFallback: true};
      r8 = make10248(r1);
      r3.addressOf = r8;
      r8 = H.scope(env);
      r15 = "tunnel";
      r8[0] = r15;
      r11 = r9[1];
      r11 = Reflect.apply(r10, r1, [r11]);
      r12 = r11.ROUTE_CHANNELS;
      r11 = r12.find;
      r8 = make22551(r8);
      r11 = Reflect.apply(r11, r12, [r8]);
      if (!(r11)) {
        r13 = H.globalValue("Error");
        r8 = H.globalValue("HermesInternal");
        r14 = r8.concat;
        r12 = " 不在 route-channels 表里";
        r8 = "通道 ";
        r18 = Reflect.apply(r14, r8, [r15, r12]);
        r12 = void 0;
        r19 = r12;
        r8 = Reflect.construct(r13, [r18]);
        r8 = H.isObject(r8) ? r8 : r12;
        throw r8;
      }
      r8 = {backoffThreshold: null, budget: null};
      r12 = r11.backoffThreshold;
      r8.backoffThreshold = r12;
      r11 = r11.budget;
      r8.budget = r11;
      r18 = r3;
      r17 = r8;
      r8 = H.spread(r18, r17);
      H.own(r3, "single", r2);
      r6[4] = r3;
      r3 = {mode: "p2p", channel: "p2p", addressOf: null, inAuto: true, afterCurrentFallback: true};
      r8 = make10249(r1);
      r3.addressOf = r8;
      r8 = H.scope(env);
      r15 = "p2p";
      r8[0] = r15;
      r11 = r9[1];
      r11 = Reflect.apply(r10, r1, [r11]);
      r12 = r11.ROUTE_CHANNELS;
      r11 = r12.find;
      r8 = make22551(r8);
      r11 = Reflect.apply(r11, r12, [r8]);
      if (!(r11)) {
        r13 = H.globalValue("Error");
        r8 = H.globalValue("HermesInternal");
        r14 = r8.concat;
        r12 = " 不在 route-channels 表里";
        r8 = "通道 ";
        r18 = Reflect.apply(r14, r8, [r15, r12]);
        r12 = void 0;
        r19 = r12;
        r8 = Reflect.construct(r13, [r18]);
        r8 = H.isObject(r8) ? r8 : r12;
        throw r8;
      }
      r8 = {backoffThreshold: null, budget: null};
      r12 = r11.backoffThreshold;
      r8.backoffThreshold = r12;
      r11 = r11.budget;
      r8.budget = r11;
      r18 = r3;
      r17 = r8;
      r8 = H.spread(r18, r17);
      H.own(r3, "single", r2);
      r6[5] = r3;
      r3 = {mode: "tcp", channel: "tcp", addressOf: null, inAuto: true, afterCurrentFallback: true};
      r8 = make10250(r1);
      r3.addressOf = r8;
      r8 = H.scope(env);
      r15 = "tcp";
      r8[0] = r15;
      r11 = r9[1];
      r11 = Reflect.apply(r10, r1, [r11]);
      r12 = r11.ROUTE_CHANNELS;
      r11 = r12.find;
      r8 = make22551(r8);
      r11 = Reflect.apply(r11, r12, [r8]);
      if (!(r11)) {
        r13 = H.globalValue("Error");
        r8 = H.globalValue("HermesInternal");
        r14 = r8.concat;
        r12 = " 不在 route-channels 表里";
        r8 = "通道 ";
        r18 = Reflect.apply(r14, r8, [r15, r12]);
        r12 = void 0;
        r19 = r12;
        r8 = Reflect.construct(r13, [r18]);
        r8 = H.isObject(r8) ? r8 : r12;
        throw r8;
      }
      r8 = {backoffThreshold: null, budget: null};
      r12 = r11.backoffThreshold;
      r8.backoffThreshold = r12;
      r11 = r11.budget;
      r8.budget = r11;
      r18 = r3;
      r17 = r8;
      r8 = H.spread(r18, r17);
      H.own(r3, "single", r2);
      r6[6] = r3;
      r3 = {mode: "cloudflare", channel: "cloudflare", addressOf: null, inAuto: true, autoTail: true};
      r8 = make10251(r1);
      r3.addressOf = r8;
      r8 = H.scope(env);
      r12 = "cloudflare";
      r8[0] = r12;
      r9 = r9[1];
      r9 = Reflect.apply(r10, r1, [r9]);
      r10 = r9.ROUTE_CHANNELS;
      r9 = r10.find;
      r8 = make22551(r8);
      r8 = Reflect.apply(r9, r10, [r8]);
      if (!(r8)) {
        r10 = H.globalValue("Error");
        r7 = H.globalValue("HermesInternal");
        r11 = r7.concat;
        r9 = " 不在 route-channels 表里";
        r7 = "通道 ";
        r18 = Reflect.apply(r11, r7, [r12, r9]);
        r9 = void 0;
        r19 = r9;
        r7 = Reflect.construct(r10, [r18]);
        r7 = H.isObject(r7) ? r7 : r9;
        throw r7;
      }
      r7 = {backoffThreshold: null, budget: null};
      r9 = r8.backoffThreshold;
      r7.backoffThreshold = r9;
      r8 = r8.budget;
      r7.budget = r8;
      r18 = r3;
      r17 = r7;
      r7 = H.spread(r18, r17);
      H.own(r3, "single", r2);
      r6[7] = r3;
      r4.CHANNELS = r6;
      r5[2] = r6;
      r3 = {auto: null, lan: null, direct: null, ipv6: null, wan: null, tunnel: null, p2p: null, tcp: null, cloudflare: null, custom: null};
      r7 = ["lan", "direct", "ipv6", "relay", "control"];
      r3.auto = r7;
      r7 = ["lan"];
      r3.lan = r7;
      r7 = ["direct"];
      r3.direct = r7;
      r7 = ["ipv6", "relay", "control"];
      r3.ipv6 = r7;
      r7 = ["relay", "control"];
      r3.wan = r7;
      r7 = [];
      r3.tunnel = r7;
      r7 = [];
      r3.p2p = r7;
      r7 = [];
      r3.tcp = r7;
      r7 = ["control"];
      r3.cloudflare = r7;
      r7 = ["control"];
      r3.custom = r7;
      r5[3] = r3;
      r3 = ["lan", "ipv6", "direct", "tcp", "p2p", "tunnel", "relay", "cloudflare", "custom"];
      r4.LINE_ORDER = r3;
      r5 = r6.map;
      r3 = make10252(r1);
      r17 = Reflect.apply(r5, r6, [r3]);
      r3 = ["auto"];
      r16 = 1;
      r18 = r3;
      r0 = H.append(r18, r17, r16);
      r5 = "custom";
      H.own(r3, r0, r5, true);
      r4.CHANNEL_MODES = r3;
      return r1;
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
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r6 = arg1;
      if (r6) {
        r7 = "auto";
        r1 = r6 === r7;
        if (!(r1)) {
          r3 = arg2;
          r2 = "custom";
          if (!(r6 === r2)) {
            r4 = env;
            r9 = "lan";
            if (!(r3 === r9)) {
              r10 = "ipv6";
              if (!(r3 === r10)) {
                r12 = "relay";
                if (!(r3 === r12)) {
                  r5 = H.scope(null);
                  r5[0] = r6;
                  r0 = null;
                  r8 = null;
                  if (r6) {
                    r8 = null;
                    if (!(r1)) {
                      r13 = r4[2];
                      r11 = r13.find;
                      r5 = make22553(r5);
                      r5 = Reflect.apply(r11, r13, [r5]);
                      if (!(r5)) {
                        r5 = null;
                      }
                      r8 = r5;
                    }
                  }
                  r0 = r8 == r0;
                  r5 = void 0;
                  if (!(r0)) {
                    r5 = r8.channel;
                  }
                  r0 = r5 === r3;
                  return r0;
                }
                r5 = r6 !== r10;
                if (r5) {
                  r8 = r4[3];
                  r0 = null;
                  r11 = r6;
                  if (!(!(r6 == r0))) {
                    r11 = r7;
                  }
                  r11 = r8[r11];
                  if (!(!(r11 == r0))) {
                    r11 = r8.auto;
                  }
                  r8 = r11.includes;
                  r5 = Reflect.apply(r8, r11, [r12]);
                }
                return r5;
              }
              r5 = r4[3];
              r0 = null;
              r8 = r6;
              if (!(!(r6 == r0))) {
                r8 = r7;
              }
              r8 = r5[r8];
              if (!(!(r8 == r0))) {
                r8 = r5.auto;
              }
              r5 = r8.includes;
              r5 = Reflect.apply(r5, r8, [r10]);
              return r5;
            }
            r5 = r4[3];
            r0 = null;
            r4 = r6;
            if (!(!(r6 == r0))) {
              r4 = r7;
            }
            r8 = r5[r4];
            if (!(!(r8 == r0))) {
              r8 = r5.auto;
            }
            r4 = r8.includes;
            r4 = Reflect.apply(r4, r8, [r9]);
            if (!(r4)) {
              if (!(!(r6 == r0))) {
                r6 = r7;
              }
              r7 = r5[r6];
              if (!(!(r7 == r0))) {
                r7 = r5.auto;
              }
              r6 = r7.includes;
              r5 = "direct";
              r4 = Reflect.apply(r6, r7, [r5]);
            }
            return r4;
          }
          r0 = r3 === r2;
          return r0;
        }
      }
      r0 = true;
      return r0;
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

  // F10245 · addressOf
  function make10245(env) {
    return H.capture(function addressOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r0 = arg1;
      r2 = r0.lanManualBaseUrl;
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

  // F10246 · addressOf
  function make10246(env) {
    return H.capture(function addressOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r0 = arg1;
      r2 = r0.ipv6BaseUrl;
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

  // F10248 · addressOf
  function make10248(env) {
    return H.capture(function addressOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r0 = arg1;
      r2 = r0.tunnelBaseUrl;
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

  // F10249 · addressOf
  function make10249(env) {
    return H.capture(function addressOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r0 = arg1;
      r2 = r0.p2pBaseUrl;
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

  // F10250 · addressOf
  function make10250(env) {
    return H.capture(function addressOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r0 = arg1;
      r2 = r0.tcpBaseUrl;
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

  // F10251 · addressOf
  function make10251(env) {
    return H.capture(function addressOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r0 = arg1;
      r2 = r0.cloudflareBaseUrl;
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

  // F10252
  function make10252(env) {
    return H.capture(function fn10252(arg1) {
      return arg1.mode;
    }, env);
  }

  // F22551
  function make22551(env) {
    return H.capture(function fn22551(arg1) {
      const get_channel = arg1.channel;
      const value = env[0];
      return get_channel === value;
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
