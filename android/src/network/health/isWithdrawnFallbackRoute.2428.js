// Metro 2428 · isWithdrawnFallbackRoute
module.exports = function(H) {
  // F2429
  function make2429(env) {
    return H.capture(function module2428(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const fn_isWithdrawnFallbackRoute = make16769(void 0);
      scope[0] = fn_isWithdrawnFallbackRoute;
      scope[1] = make16770(void 0);
      scope[5] = make16773(void 0);
      scope[6] = make16774(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.HEALTH_ROUTE_IDS = void 0;
      exports.evaluateNetworkHealth = make16775(scope);
      exports.isTryCloudFallbackUrl = make16768(void 0);
      exports.isWithdrawnFallbackRoute = fn_isWithdrawnFallbackRoute;
      exports.phoneLooksPublicV6 = make16772(void 0);
      exports.sameSubnet = make16771(scope);
      scope[2] = make16776(void 0);
      scope[3] = make16777(void 0);
      const value2 = {lan: null, ipv6: null, direct: null, tcp: null, relay: null, tunnel: null, p2p: null, cloudflare: null, custom: null};
      value2.lan = make16778(scope);
      value2.ipv6 = make16779(scope);
      value2.direct = make16780(scope);
      value2.tcp = make16781(scope);
      value2.relay = make16782(scope);
      value2.tunnel = make16783(scope);
      value2.p2p = make16784(scope);
      value2.cloudflare = make16785(scope);
      value2.custom = make16786(scope);
      scope[4] = value2;
      const global_Object2 = H.globalValue("Object");
      const get_keys = global_Object2.keys;
      const value3 = Reflect.apply(get_keys, global_Object2, [value2]);
      exports.HEALTH_ROUTE_IDS = value3;
      return void 0;
    }, env);
  }

  // F16768 · isTryCloudFallbackUrl
  function make16768(env) {
    return H.capture(function isTryCloudFallbackUrl(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = arg1;
      r5 = "";
      r2 = r5;
      if (!(!(typeof r1 === "string"))) {
        r2 = r1;
      }
      r1 = globalThis;
      r1 = H.globalValue("String");
      if (!(r2)) {
        r2 = r5;
      }
      r0 = void 0;
      r2 = Reflect.apply(r1, r0, [r2]);
      r1 = r2.trim;
      r4 = Reflect.apply(r1, r2, []);
      r2 = r5;
      if (r4) {
        r3 = r4.replace;
        r1 = new RegExp("^[a-z][a-z0-9+.-]*:\\/\\/", "i");
        r4 = Reflect.apply(r3, r4, [r1, r5]);
        r3 = r4.split;
        r1 = "/";
        r1 = Reflect.apply(r3, r4, [r1]);
        r4 = r1[0];
        r3 = r4.split;
        r1 = "?";
        r1 = Reflect.apply(r3, r4, [r1]);
        r5 = r1[0];
        r3 = new RegExp("^\\[([^\\]]+)\\]", "");
        r1 = r3.exec;
        r1 = Reflect.apply(r1, r3, [r5]);
        if (!(r1)) {
          r4 = r5.split;
          r3 = ":";
          r3 = Reflect.apply(r4, r5, [r3]);
          r2 = r3[0];
        } else {
          r2 = r1[1];
        }
      }
      r1 = r2.toLowerCase;
      r3 = Reflect.apply(r1, r2, []);
      r1 = r3.endsWith;
      r2 = ".trycloudflare.com";
      r1 = Reflect.apply(r1, r3, [r2]);
      if (r1) {
        r3 = r3.length;
        r2 = r2.length;
        r1 = r3 > r2;
      }
      return r1;
    }, env);
  }

  // F16769 · isWithdrawnFallbackRoute
  function make16769(env) {
    return H.capture(function isWithdrawnFallbackRoute(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r3 = arg2;
      r1 = void 0;
      if (!(r3 === r1)) {
        r8 = arg1;
        r0 = null;
        r2 = r8 == r0;
        r4 = void 0;
        if (!(r2)) {
          r4 = r8.url;
        }
        r5 = "";
        r7 = r5;
        if (!(!(typeof r4 === "string"))) {
          r7 = r4;
        }
        r4 = globalThis;
        r6 = H.globalValue("String");
        if (!(r7)) {
          r7 = r5;
        }
        r7 = Reflect.apply(r6, r1, [r7]);
        r6 = r7.trim;
        r10 = Reflect.apply(r6, r7, []);
        r7 = r5;
        if (r10) {
          r9 = r10.replace;
          r6 = new RegExp("^[a-z][a-z0-9+.-]*:\\/\\/", "i");
          r10 = Reflect.apply(r9, r10, [r6, r5]);
          r9 = r10.split;
          r6 = "/";
          r6 = Reflect.apply(r9, r10, [r6]);
          r10 = r6[0];
          r9 = r10.split;
          r6 = "?";
          r6 = Reflect.apply(r9, r10, [r6]);
          r11 = r6[0];
          r9 = new RegExp("^\\[([^\\]]+)\\]", "");
          r6 = r9.exec;
          r6 = Reflect.apply(r6, r9, [r11]);
          if (!(r6)) {
            r10 = r11.split;
            r9 = ":";
            r9 = Reflect.apply(r10, r11, [r9]);
            r7 = r9[0];
          } else {
            r7 = r6[1];
          }
        }
        r6 = r7.toLowerCase;
        r9 = Reflect.apply(r6, r7, []);
        r6 = r9.endsWith;
        r7 = ".trycloudflare.com";
        r6 = Reflect.apply(r6, r9, [r7]);
        if (r6) {
          r10 = r9.length;
          r9 = r7.length;
          r6 = r10 > r9;
        }
        if (!(r6)) {
          r2 = r8 == r0;
          r6 = void 0;
          if (!(r2)) {
            r6 = r8.label;
          }
          r8 = r5;
          if (!(!(typeof r6 === "string"))) {
            r8 = r6;
          }
          r6 = H.globalValue("String");
          if (!(r8)) {
            r8 = r5;
          }
          r8 = Reflect.apply(r6, r1, [r8]);
          r6 = r8.trim;
          r10 = Reflect.apply(r6, r8, []);
          r8 = r5;
          if (r10) {
            r9 = r10.replace;
            r6 = new RegExp("^[a-z][a-z0-9+.-]*:\\/\\/", "i");
            r10 = Reflect.apply(r9, r10, [r6, r5]);
            r9 = r10.split;
            r6 = "/";
            r6 = Reflect.apply(r9, r10, [r6]);
            r10 = r6[0];
            r9 = r10.split;
            r6 = "?";
            r6 = Reflect.apply(r9, r10, [r6]);
            r11 = r6[0];
            r9 = new RegExp("^\\[([^\\]]+)\\]", "");
            r6 = r9.exec;
            r6 = Reflect.apply(r6, r9, [r11]);
            if (!(r6)) {
              r10 = r11.split;
              r9 = ":";
              r9 = Reflect.apply(r10, r11, [r9]);
              r8 = r9[0];
            } else {
              r8 = r6[1];
            }
          }
          r6 = r8.toLowerCase;
          r8 = Reflect.apply(r6, r8, []);
          r6 = r8.endsWith;
          r6 = Reflect.apply(r6, r8, [r7]);
          if (r6) {
            r8 = r8.length;
            r7 = r7.length;
            r6 = r8 > r7;
          }
          if (!(r6)) {
            r2 = false;
            return r2;
          }
        }
        if (!(r3 === r0)) {
          r6 = r3.running;
          r0 = false;
          r0 = r6 === r0;
          if (r0) {
            r4 = H.globalValue("String");
            r3 = r3.url;
            if (!(r3)) {
              r3 = r5;
            }
            r4 = Reflect.apply(r4, r1, [r3]);
            r3 = r4.trim;
            r3 = Reflect.apply(r3, r4, []);
            r0 = !r3;
          }
          return r0;
        }
        r0 = true;
        return r0;
      }
      r0 = false;
      return r0;
    }, env);
  }

  // F16770 · ipv4ToInt
  function make16770(env) {
    return H.capture(function ipv4ToInt(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = arg1;
              r7 = void 0;
              r0 = void 0;
              r9 = void 0;
              r8 = void 0;
              r6 = globalThis;
              r1 = H.globalValue("String");
              if (r2) { block = 26; continue; }
              r2 = "";
            case 26:
              handler = -1;
              r3 = Reflect.apply(r1, r7, [r2]);
              r2 = r3.split;
              r1 = ".";
              r1 = Reflect.apply(r2, r3, [r1]);
              r3 = r1.length;
              r2 = 4;
              if (!(r3 === r2)) { block = 204; continue; }
              r5 = 0;
              r0 = 0;
              r4 = r1;
              r2 = H.begin(r4);
              r3 = 256;
              r1 = 255;
            case 81:
              handler = -1;
              r10 = r4;
              step = H.next(r2); if (step) { r12 = step.value; } else { r2 = r12 = void 0; };
              r10 = r2;
              if (r10 === r7) { block = 199; continue; }
              handler = 192;
              r9 = r12;
              r11 = new RegExp("^\\d{1,3}$", "");
              r10 = r11.test;
              r10 = Reflect.apply(r10, r11, [r12]);
              if (r10) { block = 135; continue; }
              handler = -1;
              r10 = r2;
              H.close(r10, false);
              r10 = null;
              return r10;
            case 135:
              handler = 192;
              r11 = H.globalValue("Number");
              r10 = r9;
              r10 = Reflect.apply(r11, r7, [r10]);
              r8 = r10;
              if (r10 < r5) { block = 182; continue; }
              r10 = r8;
              if (r10 > r1) { block = 182; continue; }
              r10 = r0;
              r11 = r8;
              r10 = r10 * r3;
              r10 = r10 + r11;
              r0 = r10 >>> 0;
              block = 81; continue;
            case 182:
              handler = -1;
              r1 = r2;
              H.close(r1, false);
              r1 = null;
              return r1;
            case 192:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 199:
              handler = -1;
              r0 = r0 >>> 0;
              return r0;
            case 204:
              handler = -1;
              r0 = null;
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

  // F16771 · sameSubnet
  function make16771(env) {
    return H.capture(function sameSubnet(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      r11 = arg1;
      r8 = env;
      r10 = r8[1];
      r8 = globalThis;
      r9 = H.globalValue("String");
      if (!(r11)) {
        r11 = "";
      }
      r4 = void 0;
      r11 = Reflect.apply(r9, r4, [r11]);
      r9 = r11.trim;
      r14 = Reflect.apply(r9, r11, []);
      r12 = "";
      r9 = r12;
      if (r14) {
        r13 = r14.replace;
        r11 = new RegExp("^[a-z][a-z0-9+.-]*:\\/\\/", "i");
        r14 = Reflect.apply(r13, r14, [r11, r12]);
        r13 = r14.split;
        r11 = "/";
        r11 = Reflect.apply(r13, r14, [r11]);
        r14 = r11[0];
        r13 = r14.split;
        r11 = "?";
        r11 = Reflect.apply(r13, r14, [r11]);
        r15 = r11[0];
        r13 = new RegExp("^\\[([^\\]]+)\\]", "");
        r11 = r13.exec;
        r11 = Reflect.apply(r11, r13, [r15]);
        if (!(r11)) {
          r14 = r15.split;
          r13 = ":";
          r13 = Reflect.apply(r14, r15, [r13]);
          r9 = r13[0];
        } else {
          r9 = r11[1];
        }
      }
      r11 = arg3;
      r6 = Reflect.apply(r10, r4, [r9]);
      r9 = H.globalValue("String");
      if (!(r11)) {
        r11 = r12;
      }
      r11 = Reflect.apply(r9, r4, [r11]);
      r9 = r11.trim;
      r14 = Reflect.apply(r9, r11, []);
      r9 = r12;
      if (r14) {
        r13 = r14.replace;
        r11 = new RegExp("^[a-z][a-z0-9+.-]*:\\/\\/", "i");
        r14 = Reflect.apply(r13, r14, [r11, r12]);
        r13 = r14.split;
        r11 = "/";
        r11 = Reflect.apply(r13, r14, [r11]);
        r14 = r11[0];
        r13 = r14.split;
        r11 = "?";
        r11 = Reflect.apply(r13, r14, [r11]);
        r15 = r11[0];
        r13 = new RegExp("^\\[([^\\]]+)\\]", "");
        r11 = r13.exec;
        r11 = Reflect.apply(r11, r13, [r15]);
        if (!(r11)) {
          r14 = r15.split;
          r13 = ":";
          r13 = Reflect.apply(r14, r15, [r13]);
          r9 = r13[0];
        } else {
          r9 = r11[1];
        }
      }
      r11 = arg2;
      r7 = Reflect.apply(r10, r4, [r9]);
      r9 = H.globalValue("String");
      if (!(r11)) {
        r11 = r12;
      }
      r11 = Reflect.apply(r9, r4, [r11]);
      r9 = r11.trim;
      r9 = Reflect.apply(r9, r11, []);
      r12 = new RegExp("^\\d{1,2}$", "");
      r11 = r12.test;
      r11 = Reflect.apply(r11, r12, [r9]);
      if (!(r11)) {
        r3 = Reflect.apply(r10, r4, [r9]);
      } else {
        r8 = H.globalValue("Number");
        r8 = Reflect.apply(r8, r4, [r9]);
        r0 = 1;
        r4 = r8 < r0;
        r3 = null;
        if (!(r4)) {
          r1 = 32;
          r4 = r8 > r1;
          r3 = null;
          if (!(r4)) {
            r0 = 0;
            if (!(r8 === r0)) {
              r2 = r1 - r8;
              r1 = 4294967295.0;
              r1 = r1 << r2;
              r0 = r1 >>> 0;
            }
            r3 = r0;
          }
        }
      }
      r4 = null;
      if (!(r6 === r4)) {
        if (!(r7 === r4)) {
          if (!(r3 === r4)) {
            r0 = r6 & r3;
            r1 = r0 >>> 0;
            r0 = r7 & r3;
            r0 = r0 >>> 0;
            r3 = r1 === r0;
            return r3;
          }
        }
      }
      return r4;
    }, env);
  }

  // F16772 · phoneLooksPublicV6
  function make16772(env) {
    return H.capture(function phoneLooksPublicV6(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg1;
      r1 = globalThis;
      r1 = H.globalValue("String");
      if (!(r2)) {
        r2 = "";
      }
      r0 = void 0;
      r2 = Reflect.apply(r1, r0, [r2]);
      r1 = r2.trim;
      r2 = Reflect.apply(r1, r2, []);
      r1 = r2.toLowerCase;
      r4 = Reflect.apply(r1, r2, []);
      r2 = r4.includes;
      r1 = ":";
      r1 = Reflect.apply(r2, r4, [r1]);
      if (!(r1)) {
        r0 = false;
        return r0;
      }
      r2 = new RegExp("^(fe80|fc|fd|::1|::)", "");
      r1 = r2.test;
      r1 = Reflect.apply(r1, r2, [r4]);
      if (!(r1)) {
        r2 = new RegExp("^2[0-9a-f]{3}:", "");
        r1 = r2.test;
        r1 = Reflect.apply(r1, r2, [r4]);
        if (!(r1)) {
          r3 = new RegExp("^3[0-9a-f]{3}:", "");
          r2 = r3.test;
          r1 = Reflect.apply(r2, r3, [r4]);
        }
        return r1;
      }
      r0 = false;
      return r0;
    }, env);
  }

  // F16773 · reasonOf
  function make16773(env) {
    return H.capture(function reasonOf(arg1, arg2, arg3) {
      var r0, r1, r2, r3;
      r2 = arg1;
      r1 = "lan";
      if (!(r1 === r2)) {
        r1 = "ipv6";
        if (!(r1 === r2)) {
          r1 = "direct";
          if (!(r1 === r2)) {
            r1 = "tcp";
            if (!(r1 === r2)) {
              r1 = "relay";
              if (!(r1 === r2)) {
                r1 = "tunnel";
                if (!(r1 === r2)) {
                  r1 = "p2p";
                  if (!(r1 === r2)) {
                    r1 = "cloudflare";
                    if (!(r1 === r2)) {
                      r1 = "custom";
                      if (!(r1 === r2)) {
                        r1 = "unknown";
                        return r1;
                      }
                      r1 = "custom-blocked";
                      return r1;
                    }
                    r1 = "cloudflare-blocked";
                    return r1;
                  }
                  r1 = "p2p-failed";
                  return r1;
                }
                r1 = "tunnel-downstream";
                return r1;
              }
              r1 = "relay-entry";
              return r1;
            }
            r1 = "tcp-blocked";
            return r1;
          }
          r1 = arg3;
          r0 = null;
          r0 = r1 == r0;
          r3 = void 0;
          if (!(r0)) {
            r3 = r1.reason;
          }
          r1 = "direct-blocked";
          r2 = "dns";
          if (!(!(r3 === r2))) {
            r1 = "direct-dns";
          }
          return r1;
        }
        r1 = "ipv6-blocked";
        return r1;
      }
      r1 = "lan-blocked";
      return r1;
    }, env);
  }

  // F16774 · applicableRoutes
  function make16774(env) {
    return H.capture(function applicableRoutes(arg1) {
      var r0, r1, r2;
      r1 = arg1;
      r1 = r1.sameLan;
      r0 = true;
      if (!(r1 === r0)) {
        r1 = ["ipv6", "direct", "tcp", "custom"];
      } else {
        r1 = ["lan"];
      }
      return r1;
    }, env);
  }

  // F16775 · evaluateNetworkHealth
  function make16775(env) {
    return H.capture(function evaluateNetworkHealth(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r10 = arg1;
              r9 = void 0;
              r2 = void 0;
              r13 = void 0;
              r12 = void 0;
              r11 = void 0;
              r0 = r10.credentialOk;
              if (!r0) { block = 31; continue; }
              r0 = r10.serviceUp;
              if (r0) { block = 51; continue; }
            case 31:
              handler = -1;
              r0 = {show: false, reason: "not-network", problems: null};
              r1 = [];
              r0.problems = r1;
              return r0;
            case 51:
              handler = -1;
              r0 = globalThis;
              r0 = H.globalValue("Map");
              r1 = void 0;
              r24 = r1;
              r0 = Reflect.construct(r0, []);
              r8 = H.isObject(r0) ? r0 : r1;
              r7 = [];
              r3 = r10.routes;
              if (r3) { block = 91; continue; }
              r3 = [];
            case 91:
              handler = -1;
              r0 = r3;
              r1 = H.begin(r0);
              r6 = "custom";
            case 101:
              handler = -1;
              r3 = r0;
              step = H.next(r1); if (step) { r3 = step.value; } else { r1 = r3 = void 0; };
              r4 = r1;
              if (r4 === r9) { block = 172; continue; }
              handler = 165;
              r2 = r3;
              r3 = r3.route;
              if (r3 === r6) { block = 150; continue; }
              r5 = r8.set;
              r4 = r2;
              r3 = r4.route;
              r3 = Reflect.apply(r5, r8, [r3, r4]);
              block = 163; continue;
            case 150:
              handler = 165;
              r4 = r7.push;
              r3 = r2;
              r3 = Reflect.apply(r4, r7, [r3]);
            case 163:
              handler = 165;
              block = 101; continue;
            case 165:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 172:
              handler = -1;
              r1 = [];
              r0 = r10.hostCloudflare;
              if (!(r0 === r9)) { block = 207; continue; }
              r0 = r10.configured;
              r0 = r0.cloudflare;
              r5 = null;
              if (!r0) { block = 205; continue; }
              r5 = void 0;
            case 205:
              handler = -1;
              block = 213; continue;
            case 207:
              handler = -1;
              r5 = r10.hostCloudflare;
            case 213:
              handler = -1;
              r4 = env;
              r0 = r4[6];
              r0 = Reflect.apply(r0, r9, [r10]);
              r3 = r0;
              r2 = H.begin(r3);
              r0 = "bad";
            case 235:
              handler = -1;
              r14 = r3;
              step = H.next(r2); if (step) { r14 = step.value; } else { r2 = r14 = void 0; };
              r15 = r2;
              if (r15 === r9) { block = 472; continue; }
              handler = 465;
              r13 = r14;
              if (r14 === r6) { block = 336; continue; }
              r15 = r8.get;
              r14 = r13;
              r16 = Reflect.apply(r15, r8, [r14]);
              r11 = r16;
              r15 = r4[4];
              r14 = r15[r14];
              r14 = Reflect.apply(r14, r15, [r10, r16]);
              if (!(r14 === r0)) { block = 334; continue; }
              r15 = r1.push;
              r14 = {route: null, reason: null};
              r18 = r13;
              r14.route = r18;
              r17 = r4[5];
              r16 = r11;
              r16 = Reflect.apply(r17, r9, [r18, r10, r16]);
              r14.reason = r16;
              r14 = Reflect.apply(r15, r1, [r14]);
            case 334:
              handler = 465;
              block = 235; continue;
            case 336:
              handler = 465;
              r14 = r7;
              r15 = H.begin(r14);
            case 342:
              handler = 465;
              r16 = r14;
              step = H.next(r15); if (step) { r17 = step.value; } else { r15 = r17 = void 0; };
              r16 = r15;
              if (r16 === r9) { block = 460; continue; }
              handler = 453;
              r12 = r17;
              r16 = r4[0];
              r16 = Reflect.apply(r16, r9, [r17, r5]);
              if (r16) { block = 451; continue; }
              r18 = r4[4];
              r17 = r18.custom;
              r16 = r12;
              r16 = Reflect.apply(r17, r18, [r10, r16]);
              if (!(r16 === r0)) { block = 449; continue; }
              r17 = r1.push;
              r16 = {route: null, reason: null, label: null};
              r20 = r13;
              r16.route = r20;
              r19 = r4[5];
              r18 = r12;
              r19 = Reflect.apply(r19, r9, [r20, r10, r18]);
              r16.reason = r19;
              r18 = r18.label;
              r16.label = r18;
              r16 = Reflect.apply(r17, r1, [r16]);
            case 449:
              handler = 453;
              block = 342; continue;
            case 451:
              handler = 453;
              block = 342; continue;
            case 453:
              handler = 465;
              r14 = caught;
              H.close(r15, true);
              throw r14;
            case 460:
              handler = 465;
              block = 235; continue;
            case 465:
              handler = -1;
              r0 = caught;
              H.close(r2, true);
              throw r0;
            case 472:
              handler = -1;
              r2 = r1.length;
              r0 = 0;
              if (r2 === r0) { block = 508; continue; }
              r0 = {show: true, reason: null, problems: null};
              r2 = r1[0];
              r2 = r2.reason;
              r0.reason = r2;
              r0.problems = r1;
              return r0;
            case 508:
              handler = -1;
              r0 = {show: false, reason: "healthy", problems: null};
              r0.problems = r1;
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

  // F16776 · reachable
  function make16776(env) {
    return H.capture(function reachable(arg1) {
    }, env);
  }

  // F16777 · failed
  function make16777(env) {
    return H.capture(function failed(arg1) {
    }, env);
  }

  // F16778 · lan
  function make16778(env) {
    return H.capture(function lan(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = arg1;
      r3 = r2.configured;
      r3 = r3.lan;
      if (!(r3)) {
        r3 = "na";
        return r3;
      }
      r3 = r2.sameLan;
      r0 = false;
      if (!(r3 === r0)) {
        r2 = r2.sameLan;
        r0 = null;
        if (!(r2 === r0)) {
          r3 = env;
          r2 = r3[2];
          if (!(typeof r2 === "function")) {
            r7 = "Trying to call a non-function";
            r2 = H.invalid(r7);
          }
          r2 = arg2;
          r1 = r2 == r0;
          r6 = void 0;
          if (!(r1)) {
            r6 = r2.state;
          }
          r5 = "reachable";
          if (!(r6 === r5)) {
            r3 = r3[3];
            if (!(typeof r3 === "function")) {
              r7 = "Trying to call a non-function";
              r3 = H.invalid(r7);
            }
            r0 = r2 == r0;
            r4 = void 0;
            if (!(r0)) {
              r4 = r2.state;
            }
            r2 = "unknown";
            r3 = "unreachable";
            if (!(!(r4 === r3))) {
              r2 = "bad";
            }
            return r2;
          }
          r2 = "ok";
          return r2;
        }
        r2 = "unknown";
        return r2;
      }
      r2 = "expected";
      return r2;
    }, env);
  }

  // F16779 · ipv6
  function make16779(env) {
    return H.capture(function ipv6(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = arg1;
      r4 = r3.configured;
      r4 = r4.ipv6;
      if (!(r4)) {
        r4 = "expected";
        return r4;
      }
      r4 = r3.sameLan;
      r0 = true;
      if (!(r4 === r0)) {
        r5 = env;
        r4 = r5[2];
        if (!(typeof r4 === "function")) {
          r8 = "Trying to call a non-function";
          r4 = H.invalid(r8);
        }
        r4 = arg2;
        r1 = null;
        r2 = r4 == r1;
        r0 = void 0;
        r7 = void 0;
        if (!(r2)) {
          r7 = r4.state;
        }
        r6 = "reachable";
        if (!(r7 === r6)) {
          r5 = r5[3];
          if (!(typeof r5 === "function")) {
            r8 = "Trying to call a non-function";
            r5 = H.invalid(r8);
          }
          r1 = r4 == r1;
          r5 = void 0;
          if (!(r1)) {
            r5 = r4.state;
          }
          r4 = "unreachable";
          if (!(r5 === r4)) {
            r4 = "unknown";
            return r4;
          }
          r4 = r3.phoneIp;
          r3 = globalThis;
          r3 = H.globalValue("String");
          if (!(r4)) {
            r4 = "";
          }
          r4 = Reflect.apply(r3, r0, [r4]);
          r3 = r4.trim;
          r4 = Reflect.apply(r3, r4, []);
          r3 = r4.toLowerCase;
          r7 = Reflect.apply(r3, r4, []);
          r4 = r7.includes;
          r3 = ":";
          r3 = Reflect.apply(r4, r7, [r3]);
          r4 = false;
          if (r3) {
            r5 = new RegExp("^(fe80|fc|fd|::1|::)", "");
            r3 = r5.test;
            r3 = Reflect.apply(r3, r5, [r7]);
            r4 = false;
            if (!(r3)) {
              r5 = new RegExp("^2[0-9a-f]{3}:", "");
              r3 = r5.test;
              r3 = Reflect.apply(r3, r5, [r7]);
              if (!(r3)) {
                r6 = new RegExp("^3[0-9a-f]{3}:", "");
                r5 = r6.test;
                r3 = Reflect.apply(r5, r6, [r7]);
              }
              r4 = r3;
            }
          }
          r3 = "unknown";
          if (r4) {
            r3 = "bad";
          }
          return r3;
        }
        r3 = "ok";
        return r3;
      }
      r3 = "expected";
      return r3;
    }, env);
  }

  // F16780 · direct
  function make16780(env) {
    return H.capture(function direct(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = arg1;
      r2 = r2.configured;
      r3 = r2.direct;
      r2 = "off";
      if (r3) {
        r5 = env;
        r3 = r5[2];
        if (!(typeof r3 === "function")) {
          r9 = "Trying to call a non-function";
          r3 = H.invalid(r9);
        }
        r4 = arg2;
        r0 = null;
        r1 = r4 == r0;
        r8 = void 0;
        if (!(r1)) {
          r8 = r4.state;
        }
        r3 = "ok";
        r7 = "reachable";
        if (!(r8 === r7)) {
          r5 = r5[3];
          if (!(typeof r5 === "function")) {
            r9 = "Trying to call a non-function";
            r5 = H.invalid(r9);
          }
          r0 = r4 == r0;
          r6 = void 0;
          if (!(r0)) {
            r6 = r4.state;
          }
          r4 = "unknown";
          r5 = "unreachable";
          if (!(!(r6 === r5))) {
            r4 = "bad";
          }
          r3 = r4;
        }
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F16781 · tcp
  function make16781(env) {
    return H.capture(function tcp(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = arg1;
      r2 = r2.configured;
      r3 = r2.tcp;
      r2 = "off";
      if (r3) {
        r5 = env;
        r3 = r5[2];
        if (!(typeof r3 === "function")) {
          r9 = "Trying to call a non-function";
          r3 = H.invalid(r9);
        }
        r4 = arg2;
        r0 = null;
        r1 = r4 == r0;
        r8 = void 0;
        if (!(r1)) {
          r8 = r4.state;
        }
        r3 = "ok";
        r7 = "reachable";
        if (!(r8 === r7)) {
          r5 = r5[3];
          if (!(typeof r5 === "function")) {
            r9 = "Trying to call a non-function";
            r5 = H.invalid(r9);
          }
          r0 = r4 == r0;
          r6 = void 0;
          if (!(r0)) {
            r6 = r4.state;
          }
          r4 = "unknown";
          r5 = "unreachable";
          if (!(!(r6 === r5))) {
            r4 = "bad";
          }
          r3 = r4;
        }
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F16782 · relay
  function make16782(env) {
    return H.capture(function relay(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = arg1;
      r2 = r2.configured;
      r3 = r2.relay;
      r2 = "off";
      if (r3) {
        r5 = env;
        r3 = r5[2];
        if (!(typeof r3 === "function")) {
          r9 = "Trying to call a non-function";
          r3 = H.invalid(r9);
        }
        r4 = arg2;
        r0 = null;
        r1 = r4 == r0;
        r8 = void 0;
        if (!(r1)) {
          r8 = r4.state;
        }
        r3 = "ok";
        r7 = "reachable";
        if (!(r8 === r7)) {
          r5 = r5[3];
          if (!(typeof r5 === "function")) {
            r9 = "Trying to call a non-function";
            r5 = H.invalid(r9);
          }
          r0 = r4 == r0;
          r6 = void 0;
          if (!(r0)) {
            r6 = r4.state;
          }
          r4 = "unknown";
          r5 = "unreachable";
          if (!(!(r6 === r5))) {
            r4 = "bad";
          }
          r3 = r4;
        }
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F16783 · tunnel
  function make16783(env) {
    return H.capture(function tunnel(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = arg1;
      r2 = r2.configured;
      r2 = r2.tunnel;
      if (!(r2)) {
        r2 = "off";
        return r2;
      }
      r3 = env;
      r2 = r3[2];
      if (!(typeof r2 === "function")) {
        r7 = "Trying to call a non-function";
        r2 = H.invalid(r7);
      }
      r2 = arg2;
      r0 = null;
      r1 = r2 == r0;
      r6 = void 0;
      if (!(r1)) {
        r6 = r2.state;
      }
      r5 = "reachable";
      if (!(r6 === r5)) {
        r3 = r3[3];
        if (!(typeof r3 === "function")) {
          r7 = "Trying to call a non-function";
          r3 = H.invalid(r7);
        }
        r0 = r2 == r0;
        r4 = void 0;
        if (!(r0)) {
          r4 = r2.state;
        }
        r2 = "unknown";
        r3 = "unreachable";
        if (!(!(r4 === r3))) {
          r2 = "bad";
        }
        return r2;
      }
      r2 = "ok";
      return r2;
    }, env);
  }

  // F16784 · p2p
  function make16784(env) {
    return H.capture(function p2p(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = arg1;
      r2 = r1.configured;
      r2 = r2.p2p;
      if (!(r2)) {
        r2 = "off";
        return r2;
      }
      r2 = env;
      r2 = r2[2];
      if (!(typeof r2 === "function")) {
        r4 = "Trying to call a non-function";
        r2 = H.invalid(r4);
      }
      r2 = arg2;
      r0 = null;
      r0 = r2 == r0;
      r3 = void 0;
      if (!(r0)) {
        r3 = r2.state;
      }
      r2 = "reachable";
      if (!(r3 === r2)) {
        r2 = r1.p2pPath;
        r1 = "failed";
        if (!(r2 === r1)) {
          r1 = "unknown";
          return r1;
        }
        r1 = "expected";
        return r1;
      }
      r1 = "ok";
      return r1;
    }, env);
  }

  // F16785 · cloudflare
  function make16785(env) {
    return H.capture(function cloudflare(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = arg1;
      r2 = r2.configured;
      r3 = r2.cloudflare;
      r2 = "off";
      if (r3) {
        r5 = env;
        r3 = r5[2];
        if (!(typeof r3 === "function")) {
          r9 = "Trying to call a non-function";
          r3 = H.invalid(r9);
        }
        r4 = arg2;
        r0 = null;
        r1 = r4 == r0;
        r8 = void 0;
        if (!(r1)) {
          r8 = r4.state;
        }
        r3 = "ok";
        r7 = "reachable";
        if (!(r8 === r7)) {
          r5 = r5[3];
          if (!(typeof r5 === "function")) {
            r9 = "Trying to call a non-function";
            r5 = H.invalid(r9);
          }
          r0 = r4 == r0;
          r6 = void 0;
          if (!(r0)) {
            r6 = r4.state;
          }
          r4 = "unknown";
          r5 = "unreachable";
          if (!(!(r6 === r5))) {
            r4 = "bad";
          }
          r3 = r4;
        }
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F16786 · custom
  function make16786(env) {
    return H.capture(function custom(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = arg1;
      r2 = r2.configured;
      r3 = r2.custom;
      r2 = "off";
      if (r3) {
        r5 = env;
        r3 = r5[2];
        if (!(typeof r3 === "function")) {
          r9 = "Trying to call a non-function";
          r3 = H.invalid(r9);
        }
        r4 = arg2;
        r0 = null;
        r1 = r4 == r0;
        r8 = void 0;
        if (!(r1)) {
          r8 = r4.state;
        }
        r3 = "ok";
        r7 = "reachable";
        if (!(r8 === r7)) {
          r5 = r5[3];
          if (!(typeof r5 === "function")) {
            r9 = "Trying to call a non-function";
            r5 = H.invalid(r9);
          }
          r0 = r4 == r0;
          r6 = void 0;
          if (!(r0)) {
            r6 = r4.state;
          }
          r4 = "unknown";
          r5 = "unreachable";
          if (!(!(r6 === r5))) {
            r4 = "bad";
          }
          r3 = r4;
        }
        r2 = r3;
      }
      return r2;
    }, env);
  }

  return make2429(void 0);
};
