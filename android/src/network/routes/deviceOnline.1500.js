// Metro 1500 · deviceOnline
module.exports = function(H) {
  // F1501
  function make1501(env) {
    return H.capture(function module1500(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_hostOfAddress = make10841(void 0);
      scope[6] = fn_hostOfAddress;
      const fn_directChannelKind = make10843(scope);
      scope[7] = fn_directChannelKind;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DEVICE_NETWORK_SLOW_MS = void 0;
      exports.DEVICE_OFFLINE_CONFIRMATIONS = void 0;
      exports.DEVICE_OFFLINE_RETRY_MS = void 0;
      exports.DIRECT_CHANNEL_KEYS = void 0;
      exports.PROBE_MIN_GAP_MS = void 0;
      exports.PROBE_ROUND_CONCURRENCY = void 0;
      exports.RECOVERY_PROBE_LADDER_MS = void 0;
      exports.customRouteLabel = make10842(void 0);
      exports.deviceLinkDisplay = make10847(scope);
      exports.deviceStatusNote = make10854(scope);
      exports.directChannelKind = fn_directChannelKind;
      exports.drawerReadFailed = make10852(void 0);
      exports.drawerStateAfterMiss = make10853(void 0);
      exports.hostOfAddress = fn_hostOfAddress;
      exports.isInternalDirectChannel = make10846(scope);
      exports.latencyQuality = make10840(scope);
      exports.nextDeviceOnline = make10848(scope);
      exports.probeRoundSlots = make10850(scope);
      exports.probeTooSoon = make10851(scope);
      exports.recoveryProbeDelayMs = make10849(scope);
      exports.sessionDirectKind = make10844(scope);
      exports.sourceDeviceText = void 0;
      exports.splitDirectCandidates = make10845(scope);
      const fn_sourceDeviceText = make10855(scope);
      scope[2] = fn_sourceDeviceText;
      exports.sourceDeviceText = fn_sourceDeviceText;
      exports.DEVICE_OFFLINE_CONFIRMATIONS = 2;
      scope[3] = 2;
      exports.DEVICE_OFFLINE_RETRY_MS = 2000;
      const value2 = [];
      value2[0] = 2000;
      value2[1] = 5000;
      value2[2] = 10000;
      value2[3] = 20000;
      value2[4] = 30000;
      exports.RECOVERY_PROBE_LADDER_MS = value2;
      scope[4] = value2;
      exports.DEVICE_NETWORK_SLOW_MS = 500;
      scope[5] = 500;
      const value3 = {lan: "drawer.device.channel.lan", wan: "drawer.device.channel.publicDirect", direct: "drawer.device.channel.direct"};
      exports.DIRECT_CHANNEL_KEYS = value3;
      exports.PROBE_MIN_GAP_MS = 5000;
      scope[8] = 5000;
      exports.PROBE_ROUND_CONCURRENCY = 3;
      scope[9] = 3;
      return void 0;
    }, env);
  }

  // F10840 · latencyQuality
  function make10840(env) {
    return H.capture(function latencyQuality(latencyMs) {
      if (typeof latencyMs !== 'number' || !Number.isFinite(latencyMs) || latencyMs < 0) return;
      return latencyMs <= env[5] ? 'good' : 'poor';
    }, env);
  }

  // F10841 · hostOfAddress
  function make10841(env) {
    return H.capture(function hostOfAddress(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg1;
      r1 = r2.trim;
      r4 = Reflect.apply(r1, r2, []);
      r2 = r4.replace;
      r3 = "";
      r1 = new RegExp("^https?:\\/\\/", "i");
      r4 = Reflect.apply(r2, r4, [r1, r3]);
      r2 = r4.split;
      r1 = new RegExp("[/?#]", "");
      r1 = Reflect.apply(r2, r4, [r1]);
      r4 = r1[0];
      r2 = r4.startsWith;
      r1 = "[";
      r1 = Reflect.apply(r2, r4, [r1]);
      if (!(r1)) {
        r2 = r4.replace;
        r1 = new RegExp(":\\d+$", "");
        r1 = Reflect.apply(r2, r4, [r1, r3]);
        return r1;
      }
      r2 = r4.indexOf;
      r1 = "]";
      r3 = Reflect.apply(r2, r4, [r1]);
      r0 = 0;
      r1 = r4;
      if (!(!(r3 > r0))) {
        r2 = r4.slice;
        r0 = 1;
        r1 = Reflect.apply(r2, r4, [r0, r3]);
      }
      return r1;
    }, env);
  }

  // F10842 · customRouteLabel
  function make10842(env) {
    return H.capture(function customRouteLabel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = arg1;
      r1 = null;
      r2 = r4 == r1;
      r5 = void 0;
      if (!(r2)) {
        r5 = r4.name;
      }
      r6 = "";
      r3 = r6;
      if (!(!(typeof r5 === "string"))) {
        r8 = r4.name;
        r5 = r8.trim;
        r3 = Reflect.apply(r5, r8, []);
      }
      if (!(r3)) {
        r1 = r4 == r1;
        r7 = void 0;
        if (!(r1)) {
          r7 = r4.url;
        }
        r5 = r6;
        if (!(!(typeof r7 === "string"))) {
          r5 = r4.url;
        }
        r4 = r5.trim;
        r7 = Reflect.apply(r4, r5, []);
        r5 = r7.replace;
        r4 = new RegExp("^https?:\\/\\/", "i");
        r7 = Reflect.apply(r5, r7, [r4, r6]);
        r5 = r7.split;
        r4 = new RegExp("[/?#]", "");
        r4 = Reflect.apply(r5, r7, [r4]);
        r8 = r4[0];
        r5 = r8.startsWith;
        r4 = "[";
        r4 = Reflect.apply(r5, r8, [r4]);
        if (!(r4)) {
          r5 = r8.replace;
          r4 = new RegExp(":\\d+$", "");
          r4 = Reflect.apply(r5, r8, [r4, r6]);
        } else {
          r6 = r8.indexOf;
          r5 = "]";
          r7 = Reflect.apply(r6, r8, [r5]);
          r0 = 0;
          r5 = r8;
          if (!(!(r7 > r0))) {
            r6 = r8.slice;
            r0 = 1;
            r5 = Reflect.apply(r6, r8, [r0, r7]);
          }
          r4 = r5;
        }
        return r4;
      }
      return r3;
    }, env);
  }

  // F10843 · directChannelKind
  function make10843(env) {
    return H.capture(function directChannelKind(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r2 = globalThis;
            r2 = H.globalValue("String");
            if (r3) { block = 18; continue; }
            r3 = "";
          case 18:
            r1 = void 0;
            r3 = Reflect.apply(r2, r1, [r3]);
            r2 = r3.trim;
            r3 = Reflect.apply(r2, r3, []);
            if (r3) { block = 43; continue; }
            r2 = "lan";
            return r2;
          case 43:
            r2 = r3.trim;
            r5 = Reflect.apply(r2, r3, []);
            r3 = r5.replace;
            r4 = "";
            r2 = new RegExp("^https?:\\/\\/", "i");
            r5 = Reflect.apply(r3, r5, [r2, r4]);
            r3 = r5.split;
            r2 = new RegExp("[/?#]", "");
            r2 = Reflect.apply(r3, r5, [r2]);
            r6 = r2[0];
            r3 = r6.startsWith;
            r2 = "[";
            r2 = Reflect.apply(r3, r6, [r2]);
            if (r2) { block = 153; continue; }
            r3 = r6.replace;
            r2 = new RegExp(":\\d+$", "");
            r3 = Reflect.apply(r3, r6, [r2, r4]);
            block = 195; continue;
          case 153:
            r4 = r6.indexOf;
            r2 = "]";
            r5 = Reflect.apply(r4, r6, [r2]);
            r0 = 0;
            r2 = r6;
            if (!(r5 > r0)) { block = 192; continue; }
            r4 = r6.slice;
            r0 = 1;
            r2 = Reflect.apply(r4, r6, [r0, r5]);
          case 192:
            r3 = r2;
          case 195:
            r2 = env;
            r4 = r2[0];
            r2 = r2[1];
            r2 = r2[3];
            r2 = Reflect.apply(r4, r1, [r2]);
            r2 = r2.isPrivateLanHost;
            r2 = Reflect.apply(r2, r1, [r3]);
            r4 = r3;
            if (r2) { block = 309; continue; }
            r3 = r4.split;
            r2 = ".";
            r6 = Reflect.apply(r3, r4, [r2]);
            r2 = r6.length;
            r0 = 4;
            r2 = r2 === r0;
            if (!r2) { block = 279; continue; }
            r5 = r6.every;
            r3 = make22814(r1);
            r2 = Reflect.apply(r5, r6, [r3]);
          case 279:
            if (r2) { block = 303; continue; }
            r3 = r4.includes;
            r2 = ":";
            r3 = Reflect.apply(r3, r4, [r2]);
            r2 = "direct";
            if (!r3) { block = 307; continue; }
          case 303:
            r2 = "wan";
          case 307:
            return r2;
          case 309:
            r2 = "lan";
            return r2;
        }
      }
    }, env);
  }

  // F10844 · sessionDirectKind
  function make10844(env) {
    return H.capture(function sessionDirectKind(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r6 = arg1;
      r3 = globalThis;
      r5 = H.globalValue("String");
      r1 = null;
      r2 = r6 == r1;
      r0 = void 0;
      r4 = void 0;
      if (!(r2)) {
        r4 = r6.baseUrl;
      }
      if (!(r4)) {
        r4 = "";
      }
      r5 = Reflect.apply(r5, r0, [r4]);
      r4 = r5.trim;
      r5 = Reflect.apply(r4, r5, []);
      if (!(r5)) {
        r7 = H.globalValue("String");
        r2 = r6 == r1;
        r4 = void 0;
        if (!(r2)) {
          r4 = r6.lanBaseUrl;
        }
        if (!(r4)) {
          r4 = "";
        }
        r7 = Reflect.apply(r7, r0, [r4]);
        r4 = r7.trim;
        r5 = Reflect.apply(r4, r7, []);
      }
      if (!(r5)) {
        r4 = H.globalValue("String");
        r1 = r6 == r1;
        r3 = void 0;
        if (!(r1)) {
          r3 = r6.lanManualBaseUrl;
        }
        if (!(r3)) {
          r3 = "";
        }
        r4 = Reflect.apply(r4, r0, [r3]);
        r3 = r4.trim;
        r5 = Reflect.apply(r3, r4, []);
      }
      r4 = env;
      r3 = arg2;
      r4 = r4[7];
      r3 = Reflect.apply(r3, r0, [r5]);
      if (!(r3)) {
        r3 = r5;
      }
      r3 = Reflect.apply(r4, r0, [r3]);
      return r3;
    }, env);
  }

  // F10845 · splitDirectCandidates
  function make10845(env) {
    return H.capture(function splitDirectCandidates(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r7 = env;
              r4 = void 0;
              r6 = void 0;
              r5 = void 0;
              r0 = {lan: null, wan: null};
              r1 = [];
              r0.lan = r1;
              r1 = [];
              r0.wan = r1;
              r3 = arg1;
              r2 = H.begin(r3);
              r1 = "";
            case 41:
              handler = -1;
              r8 = r3;
              step = H.next(r2); if (step) { r9 = step.value; } else { r2 = r9 = void 0; };
              r8 = r2;
              if (r8 === r4) { block = 168; continue; }
              handler = 161;
              r6 = r9;
              r8 = r1;
              if (!(typeof r9 === "string")) { block = 81; continue; }
              r10 = r6;
              r9 = r10.trim;
              r8 = Reflect.apply(r9, r10, []);
            case 81:
              handler = 161;
              r5 = r8;
              if (r8) { block = 89; continue; }
              block = 41; continue;
            case 89:
              handler = 161;
              r9 = r7[0];
              r8 = r7[1];
              r8 = r8[3];
              r8 = Reflect.apply(r9, r4, [r8]);
              r9 = r8.isPrivateLanHost;
              r10 = r7[6];
              r8 = r5;
              r8 = Reflect.apply(r10, r4, [r8]);
              r8 = Reflect.apply(r9, r4, [r8]);
              if (r8) { block = 140; continue; }
              r10 = r0.wan;
              block = 146; continue;
            case 140:
              handler = 161;
              r10 = r0.lan;
            case 146:
              handler = 161;
              r9 = r10.push;
              r8 = r5;
              r8 = Reflect.apply(r9, r10, [r8]);
              block = 41; continue;
            case 161:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 168:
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

  // F10846 · isInternalDirectChannel
  function make10846(env) {
    return H.capture(function isInternalDirectChannel(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = "lan";
      r2 = arg1;
      if (!(!(r2 === r3))) {
        r4 = arg2;
        r2 = globalThis;
        r3 = H.globalValue("String");
        if (!(r4)) {
          r4 = "";
        }
        r1 = void 0;
        r4 = Reflect.apply(r3, r1, [r4]);
        r3 = r4.trim;
        r5 = Reflect.apply(r3, r4, []);
        r2 = H.globalValue("Boolean");
        r2 = Reflect.apply(r2, r1, [r5]);
        if (r2) {
          r3 = env;
          r4 = r3[0];
          r3 = r3[1];
          r3 = r3[3];
          r3 = Reflect.apply(r4, r1, [r3]);
          r4 = r3.isPrivateLanHost;
          r3 = r5.trim;
          r7 = Reflect.apply(r3, r5, []);
          r5 = r7.replace;
          r6 = "";
          r3 = new RegExp("^https?:\\/\\/", "i");
          r7 = Reflect.apply(r5, r7, [r3, r6]);
          r5 = r7.split;
          r3 = new RegExp("[/?#]", "");
          r3 = Reflect.apply(r5, r7, [r3]);
          r8 = r3[0];
          r5 = r8.startsWith;
          r3 = "[";
          r3 = Reflect.apply(r5, r8, [r3]);
          if (!(r3)) {
            r5 = r8.replace;
            r3 = new RegExp(":\\d+$", "");
            r3 = Reflect.apply(r5, r8, [r3, r6]);
          } else {
            r6 = r8.indexOf;
            r5 = "]";
            r7 = Reflect.apply(r6, r8, [r5]);
            r0 = 0;
            r5 = r8;
            if (!(!(r7 > r0))) {
              r6 = r8.slice;
              r0 = 1;
              r5 = Reflect.apply(r6, r8, [r0, r7]);
            }
            r3 = r5;
          }
          r2 = Reflect.apply(r4, r1, [r3]);
        }
        return r2;
      }
      r1 = false;
      return r1;
    }, env);
  }

  // F10847 · deviceLinkDisplay
  function make10847(env) {
    return H.capture(function deviceLinkDisplay(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      r6 = arg1;
      r7 = r6.viaMqttRescue;
      r2 = void 0;
      r8 = void 0;
      if (!(r7)) {
        r9 = r6.connectionChannel;
        r8 = "relay";
        if (!(r9 === r8)) {
          r8 = "ipv6";
          if (!(r9 === r8)) {
            r8 = "tunnel";
            if (!(r9 === r8)) {
              r8 = "p2p";
              if (!(r9 === r8)) {
                r8 = "tcp";
                if (!(r9 === r8)) {
                  r8 = "cloudflare";
                  if (!(r9 === r8)) {
                    r8 = "custom";
                    if (!(r9 === r8)) {
                      r7 = "lan";
                      r8 = void 0;
                      if (!(!(r9 === r7))) {
                        r7 = env;
                        r9 = r7[7];
                        r7 = r6.originBaseUrl;
                        if (!(r7)) {
                          r7 = r6.baseUrl;
                        }
                        if (!(r7)) {
                          r7 = r6.lanBaseUrl;
                        }
                        r8 = Reflect.apply(r9, r2, [r7]);
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
      r11 = arg2;
      if (!(r8)) {
        r3 = null;
        r3 = r11 == r3;
        r7 = void 0;
        if (!(r3)) {
          r7 = r11.kind;
        }
        r8 = r7;
      }
      r7 = r6.online;
      r3 = false;
      r3 = r7 !== r3;
      r10 = void 0;
      if (r3) {
        r9 = r6.connectionLatencyMs;
        r7 = void 0;
        if (!(!(typeof r9 === "number"))) {
          r12 = globalThis;
          r13 = H.globalValue("Number");
          r12 = r13.isFinite;
          r12 = Reflect.apply(r12, r13, [r9]);
          r7 = void 0;
          if (r12) {
            r0 = 0;
            r4 = r9 >= r0;
            r7 = void 0;
            if (r4) {
              r7 = r9;
            }
          }
        }
        r10 = r7;
      }
      if (!(!(r10 === r2))) {
        r7 = void 0;
        if (r3) {
          r7 = void 0;
          if (r8) {
            r3 = null;
            r4 = r11 == r3;
            r9 = void 0;
            if (!(r4)) {
              r9 = r11.kind;
            }
            r7 = void 0;
            if (!(!(r9 === r8))) {
              r3 = r11 == r3;
              r12 = void 0;
              if (!(r3)) {
                r12 = r11.latencyMs;
              }
              r9 = void 0;
              if (!(!(typeof r12 === "number"))) {
                r13 = globalThis;
                r14 = H.globalValue("Number");
                r13 = r14.isFinite;
                r13 = Reflect.apply(r13, r14, [r12]);
                r9 = void 0;
                if (r13) {
                  r0 = 0;
                  r3 = r12 >= r0;
                  r9 = void 0;
                  if (r3) {
                    r9 = r12;
                  }
                }
              }
              r7 = r9;
            }
          }
        }
        r10 = r7;
      }
      r12 = "custom";
      r3 = r8 === r12;
      r9 = void 0;
      if (r3) {
        r7 = r6.customRoutes;
        r15 = r6.originBaseUrl;
        if (!(r15)) {
          r15 = r6.baseUrl;
        }
        r13 = globalThis;
        r14 = H.globalValue("Array");
        r6 = r14.isArray;
        r6 = Reflect.apply(r6, r14, [r7]);
        r14 = r7;
        if (!(r6)) {
          r14 = [];
        }
        r7 = r14.length;
        r0 = 0;
        r6 = void 0;
        if (!(r7 === r0)) {
          r7 = H.scope(null);
          r16 = make22815(r2);
          r7[0] = r16;
          r13 = H.globalValue("String");
          if (!(r15)) {
            r15 = "";
          }
          r15 = Reflect.apply(r13, r2, [r15]);
          r13 = r15.trim;
          r17 = Reflect.apply(r13, r15, []);
          r16 = r17.replace;
          r15 = "";
          r13 = new RegExp("\\/+$", "");
          r16 = Reflect.apply(r16, r17, [r13, r15]);
          r7[1] = r16;
          r13 = void 0;
          if (r16) {
            r16 = r14.find;
            r7 = make22816(r7);
            r13 = Reflect.apply(r16, r14, [r7]);
          }
          if (!(r13)) {
            r16 = r14.length;
            r1 = 1;
            r7 = void 0;
            if (!(!(r16 === r1))) {
              r7 = r14[0];
            }
            r13 = r7;
          }
          r6 = void 0;
          if (r13) {
            r4 = null;
            r5 = r13 == r4;
            r14 = void 0;
            if (!(r5)) {
              r14 = r13.name;
            }
            r7 = r15;
            if (!(!(typeof r14 === "string"))) {
              r16 = r13.name;
              r14 = r16.trim;
              r7 = Reflect.apply(r14, r16, []);
            }
            if (!(r7)) {
              r4 = r13 == r4;
              r16 = void 0;
              if (!(r4)) {
                r16 = r13.url;
              }
              r14 = r15;
              if (!(!(typeof r16 === "string"))) {
                r14 = r13.url;
              }
              r13 = r14.trim;
              r16 = Reflect.apply(r13, r14, []);
              r14 = r16.replace;
              r13 = new RegExp("^https?:\\/\\/", "i");
              r16 = Reflect.apply(r14, r16, [r13, r15]);
              r14 = r16.split;
              r13 = new RegExp("[/?#]", "");
              r13 = Reflect.apply(r14, r16, [r13]);
              r17 = r13[0];
              r14 = r17.startsWith;
              r13 = "[";
              r13 = Reflect.apply(r14, r17, [r13]);
              if (!(r13)) {
                r14 = r17.replace;
                r13 = new RegExp(":\\d+$", "");
                r13 = Reflect.apply(r14, r17, [r13, r15]);
              } else {
                r15 = r17.indexOf;
                r14 = "]";
                r16 = Reflect.apply(r15, r17, [r14]);
                r14 = r17;
                if (!(!(r16 > r0))) {
                  r15 = r17.slice;
                  r0 = 1;
                  r14 = Reflect.apply(r15, r17, [r0, r16]);
                }
                r13 = r14;
              }
              r7 = r13;
            }
            if (!(r7)) {
              r7 = void 0;
            }
            r6 = r7;
          }
        }
        r9 = r6;
      }
      if (!(r9)) {
        r6 = void 0;
        if (r3) {
          r3 = null;
          r4 = r11 == r3;
          r7 = void 0;
          if (!(r4)) {
            r7 = r11.kind;
          }
          r6 = void 0;
          if (!(!(r7 === r12))) {
            r3 = r11 == r3;
            r7 = void 0;
            if (!(r3)) {
              r7 = r11.label;
            }
            r6 = r7;
          }
        }
        r9 = r6;
      }
      if (!(r8)) {
        r7 = {};
      } else {
        r6 = {kind: null};
        r6.kind = r8;
        r7 = r6;
      }
      r6 = {};
      r19 = r6;
      r18 = r7;
      r7 = H.spread(r19, r18);
      if (!(!(r10 === r2))) {
        r7 = {};
      } else {
        r8 = {latencyMs: null};
        r8.latencyMs = r10;
        r7 = r8;
      }
      r19 = r6;
      r18 = r7;
      r7 = H.spread(r19, r18);
      if (!(r9)) {
        r7 = {};
      } else {
        r8 = {label: null};
        r8.label = r9;
        r7 = r8;
      }
      r19 = r6;
      r18 = r7;
      r7 = H.spread(r19, r18);
      return r6;
    }, env);
  }

  // F10848 · nextDeviceOnline
  function make10848(env) {
    return H.capture(function nextDeviceOnline(previous, consecutiveMisses) {
      const confirmations = env[3];
      return consecutiveMisses >= confirmations ? false : previous;
    }, env);
  }

  // F10849 · recoveryProbeDelayMs
  function make10849(env) {
    return H.capture(function recoveryProbeDelayMs(misses) {
      if (!Number.isFinite(misses) || misses <= 0) return null;
      const delays = env[4];
      return delays[Math.min(Math.floor(misses) - 1, delays.length - 1)];
    }, env);
  }

  // F10850 · probeRoundSlots
  function make10850(env) {
    return H.capture(function probeRoundSlots(count) {
      if (!Number.isFinite(count) || count <= 0) return 0;
      return Math.min(Math.floor(count), env[9]);
    }, env);
  }

  // F10851 · probeTooSoon
  function make10851(env) {
    return H.capture(function probeTooSoon(lastProbeAt, now, gapMs = env[8], force = false) {
      if (force || !(lastProbeAt > 0)) return false;
      return now - lastProbeAt < gapMs;
    }, env);
  }

  // F10852 · drawerReadFailed
  function make10852(env) {
    return H.capture(function drawerReadFailed(devices) {
      if (devices.length === 0 || devices.some(device => device.dataReady === true)) return false;
      return devices.some(device => device.drawerSyncState === 'waiting');
    }, env);
  }

  // F10853 · drawerStateAfterMiss
  function make10853(env) {
    return H.capture(function drawerStateAfterMiss(previousState, misses) {
      if (previousState === 'syncing' && !(misses > 0)) return 'syncing';
      return 'waiting';
    }, env);
  }

  // F10854 · deviceStatusNote
  function make10854(env) {
    return H.capture(function deviceStatusNote(device, translate = env[2]) {
      if (device.credentialState) {
        if (device.credentialState === 'unpaired') return translate('devices.status.unpaired');
        if (device.credentialState === 'expired') return translate('devices.paired.revokedExpired');
        return translate('devices.paired.revoked');
      }
      if (device.online === false) {
        return translate(device.degraded ? 'devices.status.offlineDegraded' : 'devices.status.offline');
      }
      return device.degraded ? translate('devices.status.degraded') : undefined;
    }, env);
  }

  // F10855 · sourceDeviceText
  function make10855(env) {
    return H.capture(function sourceDeviceText(arg1, arg2) {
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

  // F22814
  function make22814(env) {
    return H.capture(function fn22814(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r3 = new RegExp("^\\d{1,3}$", "");
      r2 = r3.test;
      r2 = Reflect.apply(r2, r3, [r4]);
      if (r2) {
        r3 = globalThis;
        r3 = H.globalValue("Number");
        r1 = void 0;
        r3 = Reflect.apply(r3, r1, [r4]);
        r0 = 255;
        r2 = r3 <= r0;
      }
      return r2;
    }, env);
  }

  // F22815 · norm
  function make22815(env) {
    return H.capture(function norm(arg1) {
    }, env);
  }

  // F22816
  function make22816(env) {
    return H.capture(function fn22816(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r4 = arg1;
      r2 = r1[0];
      r3 = r4;
      if (r3) {
        r3 = r4.url;
      }
      if (!(typeof r2 === "function")) {
        r7 = "Trying to call a non-function";
        r2 = H.invalid(r7);
      }
      r2 = globalThis;
      r2 = H.globalValue("String");
      if (!(r3)) {
        r3 = "";
      }
      r0 = void 0;
      r3 = Reflect.apply(r2, r0, [r3]);
      r2 = r3.trim;
      r5 = Reflect.apply(r2, r3, []);
      r4 = r5.replace;
      r3 = "";
      r2 = new RegExp("\\/+$", "");
      r2 = Reflect.apply(r4, r5, [r2, r3]);
      r1 = r1[1];
      r0 = r2 === r1;
      return r0;
    }, env);
  }

  // F22817
  function make22817(env) {
    return H.capture(function fn22817(arg1) {
      const get_dataReady = arg1.dataReady;
      return get_dataReady === true;
    }, env);
  }

  // F22818
  function make22818(env) {
    return H.capture(function fn22818(arg1) {
      const get_drawerSyncState = arg1.drawerSyncState;
      return get_drawerSyncState === "waiting";
    }, env);
  }

  return make1501(void 0);
};
