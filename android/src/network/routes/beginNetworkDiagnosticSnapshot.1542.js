// Metro 1542 · beginNetworkDiagnosticSnapshot
module.exports = function(H) {
  // F1543
  function make1543(env) {
    return H.capture(function module1542(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.beginNetworkDiagnosticSnapshot = make11193(scope);
      exports.networkDiagnosticHintKeys = make11196(void 0);
      exports.networkDiagnosticSnapshots = make11195(scope);
      exports.updateNetworkDiagnosticSnapshot = make11194(scope);
      const global_Map = H.globalValue("Map");
      const value2 = Reflect.construct(global_Map, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[0] = value3;
      scope[1] = 32;
      return void 0;
    }, env);
  }

  // F11193 · beginNetworkDiagnosticSnapshot
  function make11193(env) {
    return H.capture(function beginNetworkDiagnosticSnapshot(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r2 = arg1;
      r1 = {};
      r8 = r1;
      r7 = r2;
      r4 = H.spread(r8, r7);
      r0 = null;
      H.own(r1, "completedAt", r0);
      H.own(r1, "deviceReachable", r0);
      r4 = [];
      H.own(r1, "routes", r4);
      r4 = r3[0];
      r6 = r4.delete;
      r5 = r2.deviceId;
      r5 = Reflect.apply(r6, r4, [r5]);
      r5 = r4.set;
      r2 = r2.deviceId;
      r2 = Reflect.apply(r5, r4, [r2, r1]);
      r2 = r4.size;
      r0 = r3[1];
      if (!(!(r2 > r0))) {
        r3 = r4.delete;
        r2 = r4.keys;
        r5 = Reflect.apply(r2, r4, []);
        r2 = r5.next;
        r2 = Reflect.apply(r2, r5, []);
        r2 = r2.value;
        r2 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F11194 · updateNetworkDiagnosticSnapshot
  function make11194(env) {
    return H.capture(function updateNetworkDiagnosticSnapshot(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r2 = env;
      r4 = r2[0];
      r3 = r4.get;
      r2 = arg1;
      r3 = Reflect.apply(r3, r4, [r2]);
      if (r3) {
        r2 = arg2;
        if (!(!(r3 === r2))) {
          r2 = arg3;
          r4 = r2.route;
          if (r4) {
            r4 = H.scope(null);
            r5 = r2.route;
            r11 = r5.route;
            r4[0] = r11;
            r10 = r5.state;
            r9 = r5.latencyMs;
            r8 = r5.reason;
            r7 = r5.attempted;
            r6 = r5.succeeded;
            r5 = {route: null, state: null, latencyMs: null, reason: null, attempted: null, succeeded: null};
            r5.route = r11;
            r5.state = r10;
            r5.latencyMs = r9;
            r5.reason = r8;
            r5.attempted = r7;
            r5.succeeded = r6;
            r7 = r3.routes;
            r6 = r7.filter;
            r4 = make22994(r4);
            r13 = Reflect.apply(r6, r7, [r4]);
            r4 = [];
            r12 = 0;
            r14 = r4;
            r0 = H.append(r14, r13, r12);
            H.own(r4, r0, r5, true);
            r3.routes = r4;
          }
          r4 = r2.p2p;
          if (r4) {
            r4 = {};
            r13 = r2.p2p;
            r14 = r4;
            r5 = H.spread(r14, r13);
            r3.p2p = r4;
          }
          r4 = r2.tunnel;
          if (r4) {
            r4 = {};
            r13 = r2.tunnel;
            r14 = r4;
            r5 = H.spread(r14, r13);
            r3.tunnel = r4;
          }
          r4 = r2.deviceReachable;
          r1 = void 0;
          if (!(r4 === r1)) {
            r4 = r2.deviceReachable;
            r3.deviceReachable = r4;
          }
          r4 = r2.completedAt;
          if (!(r4 === r1)) {
            r2 = r2.completedAt;
            r3.completedAt = r2;
          }
          return r1;
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F11195 · networkDiagnosticSnapshots
  function make11195(env) {
    return H.capture(function networkDiagnosticSnapshots(arg1) {
      const get_flatMap = arg1.flatMap;
      const value = make22995(env);
      return Reflect.apply(get_flatMap, arg1, [value]);
    }, env);
  }

  // F11196 · networkDiagnosticHintKeys
  function make11196(env) {
    return H.capture(function networkDiagnosticHintKeys(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = H.scope(env);
      r4 = arg1;
      r6 = r4.networkType;
      r5 = r4.routes;
      r2 = r4.deviceReachable;
      r4 = r4.hostCloudflare;
      r3[0] = r4;
      r0 = void 0;
      r4 = make22996(r0);
      r3[1] = r4;
      r4 = make22997(r3);
      r3[2] = r4;
      r7 = make22998(r3);
      r3[3] = r7;
      r1 = false;
      r4 = r2 === r1;
      if (!(r4)) {
        r2 = r5.some;
        r4 = Reflect.apply(r2, r5, [r7]);
      }
      r2 = [];
      if (r4) {
        r4 = "cellular";
        if (!(!(r6 === r4))) {
          r6 = r2.push;
          r4 = "svc.net.cellularNext";
          r4 = Reflect.apply(r6, r2, [r4]);
        }
      }
      r6 = r5.some;
      r4 = make22999(r0);
      r4 = Reflect.apply(r6, r5, [r4]);
      if (r4) {
        r4 = r5.some;
        r3 = make23000(r3);
        r3 = Reflect.apply(r4, r5, [r3]);
        if (r3) {
          r4 = r2.push;
          r3 = "svc.net.ipv6Next";
          r3 = Reflect.apply(r4, r2, [r3]);
        }
      }
      return r2;
    }, env);
  }

  // F22994
  function make22994(env) {
    return H.capture(function fn22994(arg1) {
      const get_route = arg1.route;
      const value = env[0];
      return get_route !== value;
    }, env);
  }

  // F22995
  function make22995(env) {
    return H.capture(function fn22995(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r1 = env;
      r3 = r1[0];
      r2 = r3.get;
      r1 = arg1;
      r6 = Reflect.apply(r2, r3, [r1]);
      if (!(r6)) {
        r1 = [];
      } else {
        r3 = {};
        r9 = r3;
        r8 = r6;
        r2 = H.spread(r9, r8);
        r5 = r6.routes;
        r4 = r5.map;
        r0 = void 0;
        r2 = make31911(r0);
        r2 = Reflect.apply(r4, r5, [r2]);
        H.own(r3, "routes", r2);
        r2 = r6.p2p;
        r5 = {};
        if (!(r2)) {
          r2 = r5;
        } else {
          r4 = {p2p: null};
          r8 = r6.p2p;
          r9 = r5;
          r7 = H.spread(r9, r8);
          r4.p2p = r5;
          r2 = r4;
        }
        r9 = r3;
        r8 = r2;
        r2 = H.spread(r9, r8);
        r2 = r6.tunnel;
        r5 = {};
        if (!(r2)) {
          r2 = r5;
        } else {
          r4 = {tunnel: null};
          r8 = r6.tunnel;
          r9 = r5;
          r6 = H.spread(r9, r8);
          r4.tunnel = r5;
          r2 = r4;
        }
        r9 = r3;
        r8 = r2;
        r2 = H.spread(r9, r8);
        r2 = [];
        r2[0] = r3;
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F22996 · tryCloudHost
  function make22996(env) {
    return H.capture(function tryCloudHost(arg1) {
    }, env);
  }

  // F22997 · withdrawn
  function make22997(env) {
    return H.capture(function withdrawn(arg1) {
    }, env);
  }

  // F22998 · faulty
  function make22998(env) {
    return H.capture(function faulty(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = arg1;
            r7 = r10.state;
            r6 = "unreachable";
            r0 = r7 === r6;
            if (!r0) { block = 35; continue; }
            r7 = r10.route;
            r6 = "lan";
            r0 = r7 !== r6;
          case 35:
            if (!r0) { block = 483; continue; }
            r7 = env;
            r6 = r7[2];
            if (typeof r6 === "function") { block = 66; continue; }
            r19 = "Trying to call a non-function";
            r6 = H.invalid(r19);
          case 66:
            r6 = r7[0];
            r1 = false;
            r3 = void 0;
            r2 = false;
            if (r6 === r3) { block = 480; continue; }
            r9 = r7[1];
            r11 = r10.url;
            if (typeof r9 === "function") { block = 110; continue; }
            r19 = "Trying to call a non-function";
            r7 = H.invalid(r19);
          case 110:
            r7 = globalThis;
            r8 = H.globalValue("String");
            if (r11) { block = 125; continue; }
            r11 = "";
          case 125:
            r11 = Reflect.apply(r8, r3, [r11]);
            r8 = r11.trim;
            r13 = Reflect.apply(r8, r11, []);
            r12 = r13.replace;
            r8 = "";
            r11 = new RegExp("^[a-z][a-z0-9+.-]*:\\/\\/", "i");
            r12 = Reflect.apply(r12, r13, [r11, r8]);
            r11 = r12.split;
            r13 = "/";
            r11 = Reflect.apply(r11, r12, [r13]);
            r14 = r11[0];
            r11 = r14.split;
            r12 = "?";
            r11 = Reflect.apply(r11, r14, [r12]);
            r14 = r11[0];
            r11 = r14.toLowerCase;
            r15 = Reflect.apply(r11, r14, []);
            r14 = r15.endsWith;
            r11 = ".trycloudflare.com";
            r16 = Reflect.apply(r14, r15, [r11]);
            r14 = r8;
            if (!r16) { block = 261; continue; }
            r17 = r15.length;
            r16 = r11.length;
            r4 = r17 > r16;
            r14 = r8;
            if (!r4) { block = 261; continue; }
            r14 = r15;
          case 261:
            if (r14) { block = 423; continue; }
            r10 = r10.label;
            if (typeof r9 === "function") { block = 290; continue; }
            r19 = "Trying to call a non-function";
            r9 = H.invalid(r19);
          case 290:
            r9 = H.globalValue("String");
            if (r10) { block = 302; continue; }
            r10 = r8;
          case 302:
            r10 = Reflect.apply(r9, r3, [r10]);
            r9 = r10.trim;
            r14 = Reflect.apply(r9, r10, []);
            r10 = r14.replace;
            r9 = new RegExp("^[a-z][a-z0-9+.-]*:\\/\\/", "i");
            r10 = Reflect.apply(r10, r14, [r9, r8]);
            r9 = r10.split;
            r9 = Reflect.apply(r9, r10, [r13]);
            r10 = r9[0];
            r9 = r10.split;
            r9 = Reflect.apply(r9, r10, [r12]);
            r10 = r9[0];
            r9 = r10.toLowerCase;
            r10 = Reflect.apply(r9, r10, []);
            r9 = r10.endsWith;
            r12 = Reflect.apply(r9, r10, [r11]);
            r9 = r8;
            if (!r12) { block = 418; continue; }
            r12 = r10.length;
            r11 = r11.length;
            r4 = r12 > r11;
            r9 = r8;
            if (!r4) { block = 418; continue; }
            r9 = r10;
          case 418:
            r2 = false;
            if (!r9) { block = 480; continue; }
          case 423:
            r2 = true;
            r4 = null;
            if (r6 === r4) { block = 480; continue; }
            r9 = r6.running;
            r1 = r9 === r1;
            if (!r1) { block = 477; continue; }
            r7 = H.globalValue("String");
            r6 = r6.url;
            if (r6) { block = 460; continue; }
            r6 = r8;
          case 460:
            r7 = Reflect.apply(r7, r3, [r6]);
            r6 = r7.trim;
            r6 = Reflect.apply(r6, r7, []);
            r1 = !r6;
          case 477:
            r2 = r1;
          case 480:
            r0 = !r2;
          case 483:
            return r0;
        }
      }
    }, env);
  }

  // F22999
  function make22999(env) {
    return H.capture(function fn22999(arg1) {
      var r0, r1, r2, r3, r4;
      r2 = arg1;
      r4 = r2.route;
      r3 = "ipv6";
      r0 = r4 === r3;
      if (r0) {
        r3 = r2.state;
        r2 = "reachable";
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F23000
  function make23000(env) {
    return H.capture(function fn23000(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      r4 = r3.route;
      r2 = "ipv6";
      r0 = r4 !== r2;
      if (r0) {
        r2 = env;
        r2 = r2[3];
        r1 = void 0;
        r0 = Reflect.apply(r2, r1, [r3]);
      }
      return r0;
    }, env);
  }

  // F31911
  function make31911(env) {
    return H.capture(function fn31911(arg1) {
      const value = {};
      H.spread(value, arg1);
      return value;
    }, env);
  }

  return make1543(void 0);
};
