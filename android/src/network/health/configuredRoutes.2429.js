// Metro 2429 · configuredRoutes
module.exports = function(H) {
  // F2430
  function make2430(env) {
    return H.capture(function module2429(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_configuredRoutes = make16788(scope);
      scope[2] = fn_configuredRoutes;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.buildHealthContext = make16787(scope);
      exports.configuredRoutes = fn_configuredRoutes;
      exports.reportConfiguredRoutes = make16789(scope);
      return void 0;
    }, env);
  }

  // F16787 · buildHealthContext
  function make16787(env) {
    return H.capture(function buildHealthContext(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      r8 = arg1;
      r7 = r8.session;
      r13 = globalThis;
      r10 = H.globalValue("Array");
      r9 = r10.isArray;
      r6 = r7.lanCandidates;
      r6 = Reflect.apply(r9, r10, [r6]);
      if (!(r6)) {
        r6 = [];
      } else {
        r6 = r7.lanCandidates;
      }
      r11 = [];
      r1 = 0;
      r20 = r11;
      r19 = r6;
      r18 = 0;
      r0 = H.append(r20, r19, r18);
      r6 = r7.lanBaseUrl;
      if (!(r6)) {
        r9 = [];
      } else {
        r10 = r7.lanBaseUrl;
        r6 = [];
        r6[0] = r10;
        r9 = r6;
      }
      r6 = H.scope(env);
      r20 = r11;
      r19 = r9;
      r18 = r0;
      r0 = H.append(r20, r19, r18);
      r10 = r11.filter;
      r3 = void 0;
      r9 = make27263(r3);
      r10 = Reflect.apply(r10, r11, [r9]);
      r9 = r10.length;
      r4 = r9 > r1;
      r16 = r8.phoneAddress;
      r6[0] = r16;
      r2 = null;
      r5 = null;
      if (r4) {
        r4 = r16 == r2;
        r9 = void 0;
        if (!(r4)) {
          r9 = r16.ipAddress;
        }
        r5 = null;
        if (r9) {
          r4 = r16 == r2;
          r9 = void 0;
          if (!(r4)) {
            r9 = r16.subnet;
          }
          r5 = null;
          if (r9) {
            r9 = r10.map;
            r6 = make27264(r6);
            r10 = Reflect.apply(r9, r10, [r6]);
            r9 = r10.some;
            r6 = make27265(r3);
            r6 = Reflect.apply(r9, r10, [r6]);
            r5 = true;
            if (!(r6)) {
              r9 = r10.some;
              r6 = make27266(r3);
              r6 = Reflect.apply(r9, r10, [r6]);
              r5 = null;
              if (r6) {
                r5 = false;
              }
            }
          }
        }
      }
      r6 = r8.diag;
      r4 = r6 == r2;
      r9 = void 0;
      if (!(r4)) {
        r9 = r6.sidecar;
      }
      r14 = true;
      if (r9) {
        r12 = ["healthy", "running", "starting"];
        r10 = r12.includes;
        r6 = r9.state;
        if (!(r6)) {
          r6 = "";
        }
        r6 = Reflect.apply(r10, r12, [r6]);
        if (r6) {
          r9 = r9.restartError;
          r6 = !r9;
        }
        r14 = r6;
      }
      r9 = env;
      r6 = r9[2];
      r10 = Reflect.apply(r6, r3, [r7]);
      r12 = r8.diag;
      r7 = void 0;
      if (r12) {
        r6 = r12.host;
        r4 = r6 == r2;
        r15 = void 0;
        if (!(r4)) {
          r15 = r6.plugin;
        }
        r6 = {plugin: null, platform: null, arch: null, osVersion: null, webPort: null, sidecarState: null, sidecarRestarts: null, portInUse: null, tunnelState: null, relayEnabled: null, mirrorOk: null, faults: null};
        r6.plugin = r15;
        r17 = r12.host;
        r4 = r17 == r2;
        r15 = void 0;
        if (!(r4)) {
          r15 = r17.platform;
        }
        r6.platform = r15;
        r17 = r12.host;
        r4 = r17 == r2;
        r15 = void 0;
        if (!(r4)) {
          r15 = r17.arch;
        }
        r6.arch = r15;
        r17 = r12.host;
        r4 = r17 == r2;
        r15 = void 0;
        if (!(r4)) {
          r15 = r17.osVersion;
        }
        r6.osVersion = r15;
        r17 = r12.host;
        r4 = r17 == r2;
        r15 = void 0;
        if (!(r4)) {
          r15 = r17.webPort;
        }
        if (!(!(r15 == r2))) {
          r15 = null;
        }
        r6.webPort = r15;
        r17 = r12.sidecar;
        r4 = r17 == r2;
        r15 = void 0;
        if (!(r4)) {
          r15 = r17.state;
        }
        if (!(!(r15 == r2))) {
          r15 = null;
        }
        r6.sidecarState = r15;
        r17 = r12.sidecar;
        r4 = r17 == r2;
        r15 = void 0;
        if (!(r4)) {
          r15 = r17.restarts;
        }
        r6.sidecarRestarts = r15;
        r17 = r12.port;
        r4 = r17 == r2;
        r15 = void 0;
        if (!(r4)) {
          r15 = r17.inUse;
        }
        if (!(!(r15 == r2))) {
          r15 = null;
        }
        r6.portInUse = r15;
        r17 = r12.tunnel;
        r4 = r17 == r2;
        r15 = void 0;
        if (!(r4)) {
          r15 = r17.state;
        }
        if (!(!(r15 == r2))) {
          r15 = null;
        }
        r6.tunnelState = r15;
        r17 = r12.relay;
        r4 = r17 == r2;
        r15 = void 0;
        if (!(r4)) {
          r15 = r17.enabled;
        }
        r6.relayEnabled = r15;
        r17 = r12.mirror;
        r4 = r17 == r2;
        r15 = void 0;
        if (!(r4)) {
          r15 = r17.ok;
        }
        if (!(!(r15 == r2))) {
          r15 = null;
        }
        r6.mirrorOk = r15;
        r17 = r12.faults;
        r4 = r17 == r2;
        r15 = void 0;
        if (!(r4)) {
          r15 = r17.total;
        }
        r6.faults = r15;
        r7 = r6;
      }
      r6 = {networkType: null, phoneIp: null, phoneSubnet: null, sameLan: null, deviceReachable: null, credentialOk: null, serviceUp: null, portListening: null, configured: null, routes: null, p2pPath: null, channel: null, checkedAt: null, host: null};
      r15 = r8.networkType;
      r6.networkType = r15;
      r4 = r16 == r2;
      r15 = void 0;
      if (!(r4)) {
        r15 = r16.ipAddress;
      }
      if (!(!(r15 == r2))) {
        r15 = null;
      }
      r6.phoneIp = r15;
      r4 = r16 == r2;
      r15 = void 0;
      if (!(r4)) {
        r15 = r16.subnet;
      }
      if (!(!(r15 == r2))) {
        r15 = null;
      }
      r6.phoneSubnet = r15;
      r6.sameLan = r5;
      r15 = r8.deviceReachable;
      r6.deviceReachable = r15;
      r15 = r8.credentialOk;
      r6.credentialOk = r15;
      r6.serviceUp = r14;
      r11 = true;
      if (r12) {
        r13 = H.globalValue("Boolean");
        r14 = r12.port;
        r5 = r14 == r2;
        r12 = void 0;
        if (!(r5)) {
          r12 = r14.inUse;
        }
        r11 = Reflect.apply(r13, r3, [r12]);
      }
      r6.portListening = r11;
      r6.configured = r10;
      r11 = r8.routes;
      r10 = r11.map;
      r9 = make27267(r9);
      r9 = Reflect.apply(r10, r11, [r9]);
      r6.routes = r9;
      r9 = r8.p2pPath;
      r6.p2pPath = r9;
      r9 = r8.channel;
      if (!(!(r9 == r2))) {
        r9 = null;
      }
      r6.channel = r9;
      r8 = r8.checkedAt;
      r6.checkedAt = r8;
      r6.host = r7;
      return r6;
    }, env);
  }

  // F16788 · configuredRoutes
  function make16788(env) {
    return H.capture(function configuredRoutes(arg1) {
      return {
        lan: !!arg1.lanBaseUrl || !!arg1.lanCandidates?.length,
        relay: !!arg1.relayBaseUrl || !!arg1.relayUrls?.length,
      };
    }, env);
  }

  // F16789 · reportConfiguredRoutes
  function make16789(env) {
    return H.capture(function reportConfiguredRoutes(arg1) {
      return env[2](arg1);
    }, env);
  }

  // F27263
  function make27263(env) {
    return H.capture(function fn27263(arg1) {
      var r0, r1, r2, r3;
      r3 = arg1;
      r1 = typeof r3 === "string";
      if (!(!(typeof r3 === "string"))) {
        r3 = r3.length;
        r0 = 0;
        r1 = r3 > r0;
      }
      return r1;
    }, env);
  }

  // F27264
  function make27264(env) {
    return H.capture(function fn27264(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_sameSubnet = value4.sameSubnet;
      const value5 = env[0];
      const get_ipAddress = value5.ipAddress;
      const get_subnet = value5.subnet;
      return get_sameSubnet(get_ipAddress, get_subnet, arg1);
    }, env);
  }

  // F27265
  function make27265(env) {
    return H.capture(function fn27265(arg1) {
      return arg1 === true;
    }, env);
  }

  // F27266
  function make27266(env) {
    return H.capture(function fn27266(arg1) {
      return arg1 === false;
    }, env);
  }

  // F27267
  function make27267(env) {
    return H.capture(function fn27267(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            r1 = {route: null, state: null};
            r2 = r4.route;
            r1.route = r2;
            r3 = r4.state;
            r2 = "reachable";
            if (r3 === r2) { block = 56; continue; }
            r2 = "unreachable";
            if (r3 === r2) { block = 56; continue; }
            r2 = "unverified";
            r5 = "missing";
            if (!(r3 === r5)) { block = 59; continue; }
          case 56:
            r2 = r3;
          case 59:
            r1.state = r2;
            r2 = r4.reason;
            if (r2) { block = 75; continue; }
            r2 = {};
            block = 93; continue;
          case 75:
            r3 = {reason: null};
            r5 = r4.reason;
            r3.reason = r5;
            r2 = r3;
          case 93:
            r9 = r1;
            r8 = r2;
            r2 = H.spread(r9, r8);
            r3 = r4.route;
            r2 = "custom";
            if (!(r3 === r2)) { block = 133; continue; }
            r2 = r4.label;
            if (r2) { block = 137; continue; }
            r2 = r4.url;
            if (r2) { block = 137; continue; }
          case 133:
            r2 = {};
            block = 207; continue;
          case 137:
            r5 = env;
            r3 = {label: null};
            r6 = r5[0];
            r5 = r5[1];
            r5 = r5[1];
            r0 = void 0;
            r5 = Reflect.apply(r6, r0, [r5]);
            r6 = r5.customRouteLabel;
            r5 = {name: null, url: null};
            r7 = r4.label;
            r5.name = r7;
            r7 = r4.url;
            r5.url = r7;
            r5 = Reflect.apply(r6, r0, [r5]);
            r3.label = r5;
            r2 = r3;
          case 207:
            r9 = r1;
            r8 = r2;
            r2 = H.spread(r9, r8);
            r2 = r4.latencyMs;
            if (typeof r2 === "number") { block = 235; continue; }
            r2 = {};
            block = 254; continue;
          case 235:
            r3 = {latencyMs: null};
            r5 = r4.latencyMs;
            r3.latencyMs = r5;
            r2 = r3;
          case 254:
            r9 = r1;
            r8 = r2;
            r2 = H.spread(r9, r8);
            r2 = r4.note;
            if (r2) { block = 277; continue; }
            r2 = {};
            block = 296; continue;
          case 277:
            r3 = {note: null};
            r4 = r4.note;
            r3.note = r4;
            r2 = r3;
          case 296:
            r9 = r1;
            r8 = r2;
            r2 = H.spread(r9, r8);
            return r1;
        }
      }
    }, env);
  }

  return make2430(void 0);
};
