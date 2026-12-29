// Metro 1541 · testDeviceRoutes
module.exports = function(H) {
  // F1542
  function make1542(env) {
    return H.capture(function module1541(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[7] = make11183(scope);
      scope[8] = make11184(scope);
      scope[10] = make11185(scope);
      scope[11] = make11186(scope);
      scope[12] = make11188(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.testDeviceRoutes = make11187(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      scope[3] = make11189(scope);
      const value5 = {lan: "lan", direct: "direct", ipv6: "ipv6", wan: "relay", tunnel: "tunnel", p2p: "p2p", tcp: "tcp", cloudflare: "cloudflare"};
      scope[4] = value5;
      const value6 = dependencies[5];
      const imported3 = metroRequire(value6);
      const get_CHANNELS = imported3.CHANNELS;
      const get_map = get_CHANNELS.map;
      const value7 = make11190(scope);
      const value8 = Reflect.apply(get_map, get_CHANNELS, [value7]);
      const get_filter = value8.filter;
      const value9 = make11191(void 0);
      const value10 = Reflect.apply(get_filter, value8, [value9]);
      scope[5] = value10;
      scope[6] = make11192(void 0);
      const global_Set = H.globalValue("Set");
      const value11 = ["unauthorized", "e2ee-unknown-device", "device-revoked", "device-expired"];
      const value12 = Reflect.construct(global_Set, [value11]);
      const value13 = H.isObject(value12) ? value12 : void 0;
      scope[9] = value13;
      return void 0;
    }, env);
  }

  // F11183 · customTargetsOf
  function make11183(env) {
    return H.capture(function customTargetsOf(arg1) {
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

  // F11184 · _customTargetsOf
  function make11184(env) {
    return H.capture(function _customTargetsOf() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22991(r4);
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

  // F11185 · testRoute
  function make11185(env) {
    return H.capture(function testRoute(arg1, arg2, arg3, arg4, arg5, arg6, arg7) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[11];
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

  // F11186 · _testRoute
  function make11186(env) {
    return H.capture(function _testRoute() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22992(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[11] = r2;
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

  // F11187 · testDeviceRoutes
  function make11187(env) {
    return H.capture(function testDeviceRoutes(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[12];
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

  // F11188 · _testDeviceRoutes
  function make11188(env) {
    return H.capture(function _testDeviceRoutes() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22993(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[12] = r2;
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

  // F11189 · sourceNetworkText
  function make11189(env) {
    return H.capture(function sourceNetworkText(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_translate = value4.translate;
      const value5 = value2[3];
      const value6 = value(value5);
      const get_MESSAGES = value6.MESSAGES;
      const value7 = value2[4];
      const value8 = value(value7);
      const get_SOURCE_LANGUAGE = value8.SOURCE_LANGUAGE;
      return get_translate(get_MESSAGES, get_SOURCE_LANGUAGE, arg1, arg2);
    }, env);
  }

  // F11190
  function make11190(env) {
    return H.capture(function fn11190(arg1) {
      const value = env[4];
      const get_mode = arg1.mode;
      return value[get_mode];
    }, env);
  }

  // F11191
  function make11191(env) {
    return H.capture(function fn11191(arg1) {
      const global_Boolean = H.globalValue("Boolean");
      return global_Boolean(arg1);
    }, env);
  }

  // F11192 · address
  function make11192(env) {
    return H.capture(function address(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r2 = arg1;
      r0 = "";
      if (!(!(typeof r2 === "string"))) {
        r1 = r2.trim;
        r0 = Reflect.apply(r1, r2, []);
      }
      return r0;
    }, env);
  }

  // F22991
  function make22991(env) {
    return H.capture(function fn22991(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      return H.generator(make31908(scope));
    }, env);
  }

  // F22992
  function make22992(env) {
    return H.capture(function fn22992(arg1, arg2, arg3, arg4, arg5, arg6, arg7) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[4] = arg5;
      scope[5] = arg6;
      scope[6] = arg7;
      scope[10] = 0;
      scope[11] = 0;
      return H.generator(make31909(scope));
    }, env);
  }

  // F22993
  function make22993(env) {
    return H.capture(function fn22993(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = arguments[1];
      scope[1] = value;
      const value2 = arguments[2];
      scope[2] = value2;
      scope[14] = 0;
      scope[15] = 0;
      const value3 = H.generator(make31910(scope));
      const get_next = value3.next;
      Reflect.apply(get_next, value3, []);
      return value3;
    }, env);
  }

  // F31908 · ?anon_0_
  function make31908(env) {
    return H.capture(function fn31908(arg1) {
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
              r0 = r1[8];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 910; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r13 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = void 0;
              r10 = "";
              r9 = "tcp";
              r8 = env.p;
              if (r13 === r7) { block = 876; continue; }
            case 57:
              handler = 841;
              r2 = r4;
              r1[8] = r4;
              r13 = r1[7];
              if (r12 === r13) { block = 235; continue; }
              if (r5 === r13) { block = 215; continue; }
              if (r4 === r13) { block = 155; continue; }
              if (r3 === r5) { block = 146; continue; }
              if (r3 === r4) { block = 116; continue; }
              r14 = r0;
              if (r14) { block = 103; continue; }
              r14 = r10;
            case 103:
              handler = 841;
              r13 = r1[3];
              r13[3] = r14;
              block = 590; continue;
            case 116:
              handler = 841;
              r1[6] = r12;
              r13 = r1[1];
              H.close(r13, false);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 146:
              handler = 841;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 155:
              handler = 841;
              if (r3 === r5) { block = 206; continue; }
              if (r3 === r4) { block = 176; continue; }
              r13 = r1[3];
              r13[3] = r0;
              block = 590; continue;
            case 176:
              handler = 841;
              r1[6] = r12;
              r13 = r1[1];
              H.close(r13, false);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 206:
              handler = 841;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 215:
              handler = 841;
              r13 = r1[5];
              r6 = r13;
              r1[6] = r12;
              r14 = r1[1];
              H.close(r14, true);
              throw r13;
            case 235:
              handler = 841;
              if (r3 === r5) { block = 832; continue; }
              if (r3 === r4) { block = 813; continue; }
              r1[4] = r8;
              r15 = H.scope(null);
              r1[3] = r15;
              r13 = r1[0];
              r15[1] = r11;
              r15[2] = r11;
              r15[3] = r11;
              r15[4] = r11;
              r14 = [];
              r15[0] = r14;
              r15 = r8[0];
              r14 = r8[1];
              r14 = r14[6];
              r14 = Reflect.apply(r15, r11, [r14]);
              r14 = r14.visibleCustomRoutes;
              r13 = r13.customRoutes;
              r13 = Reflect.apply(r14, r11, [r13]);
              r1[2] = r13;
              r14 = r13;
              r13 = H.begin(r14);
              r1[2] = r14;
              r1[1] = r13;
            case 343:
              handler = 841;
              r14 = r1[2];
              r13 = r1[1];
              step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
              r1[1] = r13;
              if (r13 === r11) { block = 786; continue; }
              r13 = r1[3];
              r1[6] = r5;
              r13[1] = r14;
              r15 = r13[1];
              r14 = r10;
              if (!r15) { block = 430; continue; }
              r13 = r13[1];
              r13 = r13.url;
              r14 = r10;
              if (!(typeof r13 === "string")) { block = 430; continue; }
              r13 = r1[3];
              r13 = r13[1];
              r15 = r13.url;
              r13 = r15.trim;
              r14 = Reflect.apply(r13, r15, []);
            case 430:
              handler = 841;
              r13 = r1[3];
              r13[2] = r14;
              r14 = r13[2];
              if (r14) { block = 451; continue; }
              r1[6] = r12;
              block = 343; continue;
            case 451:
              handler = 841;
              r13[3] = r10;
              r13 = r13[1];
              r13 = r13.transport;
              if (r13 === r9) { block = 536; continue; }
              r13 = r1[3];
              r14 = r1[4];
              r15 = r14[0];
              r14 = r14[1];
              r14 = r14[7];
              r14 = Reflect.apply(r15, r11, [r14]);
              r14 = r14.dialBaseForUrl;
              r13 = r13[2];
              r14 = Reflect.apply(r14, r11, [r13]);
              r1[7] = r4;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 536:
              handler = 841;
              r13 = r1[3];
              r14 = r1[4];
              r15 = r14[0];
              r14 = r14[1];
              r14 = r14[7];
              r14 = Reflect.apply(r15, r11, [r14]);
              r15 = r14.parseTcpTarget;
              r14 = r13[2];
              r14 = Reflect.apply(r15, r11, [r14]);
              r13[4] = r14;
              r13 = r13[4];
              if (r13) { block = 719; continue; }
            case 590:
              handler = 841;
              r16 = r1[3];
              r15 = r16[0];
              r14 = r15.push;
              r13 = {url: null, label: null, base: null};
              r17 = r16[2];
              r13.url = r17;
              r16 = r16[1];
              r16 = r16.name;
              r17 = void 0;
              if (!(typeof r16 === "string")) { block = 689; continue; }
              r16 = r1[3];
              r16 = r16[1];
              r18 = r16.name;
              r16 = r18.trim;
              r16 = Reflect.apply(r16, r18, []);
              r17 = void 0;
              if (!r16) { block = 689; continue; }
              r16 = r1[3];
              r16 = r16[1];
              r18 = r16.name;
              r16 = r18.trim;
              r17 = Reflect.apply(r16, r18, []);
            case 689:
              handler = 841;
              r16 = r1[3];
              r13.label = r17;
              r16 = r16[3];
              r13.base = r16;
              r13 = Reflect.apply(r14, r15, [r13]);
              r1[6] = r12;
              block = 343; continue;
            case 719:
              handler = 841;
              r13 = r1[3];
              r14 = r1[4];
              r15 = r14[0];
              r14 = r14[1];
              r14 = r14[7];
              r14 = Reflect.apply(r15, r11, [r14]);
              r14 = r14.tcpChannelBase;
              r13 = r13[4];
              r14 = Reflect.apply(r14, r11, [r13]);
              r1[7] = r7;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 786:
              handler = 841;
              r13 = r1[3];
              r14 = r13[0];
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r14;
              return r13;
            case 813:
              handler = 841;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 832:
              handler = 841;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 841:
              handler = -1;
              r13 = caught;
              r6 = r13;
              r1[5] = r13;
              r13 = r1[6];
              if (r12 === r13) { block = 867; continue; }
              r1[7] = r5;
              block = 57; continue;
            case 867:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 876:
              handler = -1;
              if (r3 === r5) { block = 908; continue; }
              if (r3 === r4) { block = 896; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 896:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 908:
              handler = -1;
              throw r0;
            case 910:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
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

  // F31909 · ?anon_0_
  function make31909(env) {
    return H.capture(function fn31909(arg1, arg2, arg3, arg4, arg5, arg6, arg7) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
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
              if (r0 === r4) { block = 1766; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 1729; continue; }
              handler = 1718;
              r2 = r4;
              r1[11] = r4;
              r5 = r1[10];
              r7 = 0;
              if (r7 === r5) { block = 874; continue; }
              r5 = 1;
              if (r3 === r5) { block = 865; continue; }
              if (r3 === r4) { block = 846; continue; }
              r5 = r1[8];
              r5[4] = r0;
              r8 = {route: null};
              r9 = r5[0];
              r8.route = r9;
              r23 = r5[3];
              r24 = r8;
              r9 = H.spread(r24, r23);
              r9 = r5[4];
              r9 = r9.attempts;
              H.own(r8, "attempted", r9);
              r9 = r5[4];
              r9 = r9.ok;
              H.own(r8, "succeeded", r9);
              r5[5] = r8;
              r5 = r5[4];
              r5 = r5.attempts;
              if (r5 === r7) { block = 771; continue; }
              r5 = r1[8];
              r5 = r5[4];
              r7 = r5.minMs;
              r5 = null;
              if (r7 === r5) { block = 495; continue; }
              r5 = r1[8];
              r7 = {};
              r23 = r5[5];
              r24 = r7;
              r8 = H.spread(r24, r23);
              r8 = "reachable";
              H.own(r7, "state", r8);
              r8 = "verified";
              H.own(r7, "reason", r8);
              r8 = r5[4];
              r8 = r8.minMs;
              H.own(r7, "latencyMs", r8);
              r8 = r5[0];
              r10 = "relay";
              r8 = r8 === r10;
              H.own(r7, "entryOnly", r8);
              r8 = r5[0];
              r5 = "ipv6";
              if (r8 === r5) { block = 412; continue; }
              r12 = r1[8];
              r9 = r12[2];
              r5 = r12[0];
              r8 = "svc.net.relayOk";
              if (r5 === r10) { block = 403; continue; }
              r11 = r12[0];
              r13 = "svc.net.directOk";
              r10 = "direct";
              r5 = r13;
              if (r11 === r10) { block = 400; continue; }
              r11 = r12[0];
              r10 = "tcp";
              r5 = r13;
              if (r11 === r10) { block = 400; continue; }
              r11 = r12[0];
              r10 = "custom";
              r5 = r13;
              if (r11 === r10) { block = 400; continue; }
              r13 = r12[0];
              r10 = "svc.net.tunnelOk";
              r11 = "tunnel";
              if (r13 === r11) { block = 397; continue; }
              r14 = r12[0];
              r11 = "svc.net.p2pOk";
              r13 = "p2p";
              if (r14 === r13) { block = 394; continue; }
              r14 = r12[0];
              r12 = "svc.net.reachable";
              r13 = "cloudflare";
              if (!(r14 === r13)) { block = 391; continue; }
              r12 = "svc.net.cloudflareOk";
            case 391:
              handler = 1718;
              r11 = r12;
            case 394:
              handler = 1718;
              r10 = r11;
            case 397:
              handler = 1718;
              r5 = r10;
            case 400:
              handler = 1718;
              r8 = r5;
            case 403:
              handler = 1718;
              r5 = void 0;
              r5 = Reflect.apply(r9, r5, [r8]);
              block = 470; continue;
            case 412:
              handler = 1718;
              r8 = r1[8];
              r9 = r1[9];
              r10 = r9[0];
              r9 = r9[1];
              r9 = r9[10];
              r11 = void 0;
              r9 = Reflect.apply(r10, r11, [r9]);
              r10 = r9.ipv6TestNote;
              r9 = r8[1];
              if (r9) { block = 456; continue; }
              r9 = "unknown";
            case 456:
              handler = 1718;
              r8 = r1[8];
              r8 = r8[2];
              r5 = Reflect.apply(r10, r11, [r9, r8]);
            case 470:
              handler = 1718;
              H.own(r7, "note", r5);
              r2 = r6;
              r1[11] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 495:
              handler = 1718;
              r5 = r1[8];
              r7 = {};
              r23 = r5[5];
              r24 = r7;
              r8 = H.spread(r24, r23);
              r8 = "unreachable";
              H.own(r7, "state", r8);
              r5 = r5[4];
              r5 = r5.foreign;
              r8 = "no-response";
              if (!r5) { block = 547; continue; }
              r8 = "foreign";
            case 547:
              handler = 1718;
              r5 = r1[8];
              H.own(r7, "reason", r8);
              r9 = r5[2];
              r5 = r5[4];
              r5 = r5.foreign;
              r8 = "svc.net.foreign";
              if (r5) { block = 739; continue; }
              r14 = r1[8];
              r11 = r14[0];
              r5 = "svc.net.lanUnreachable";
              r10 = "lan";
              if (r11 === r10) { block = 736; continue; }
              r12 = r14[0];
              r13 = "svc.net.directUnreachable";
              r11 = "direct";
              r10 = r13;
              if (r12 === r11) { block = 733; continue; }
              r12 = r14[0];
              r11 = "tcp";
              r10 = r13;
              if (r12 === r11) { block = 733; continue; }
              r12 = r14[0];
              r11 = "custom";
              r10 = r13;
              if (r12 === r11) { block = 733; continue; }
              r13 = r14[0];
              r11 = "svc.net.ipv6Hint";
              r12 = "ipv6";
              if (r13 === r12) { block = 730; continue; }
              r15 = r14[0];
              r12 = "svc.net.tunnelUnreachable";
              r13 = "tunnel";
              if (r15 === r13) { block = 727; continue; }
              r16 = r14[0];
              r13 = "svc.net.p2pUnreachable";
              r15 = "p2p";
              if (r16 === r15) { block = 724; continue; }
              r16 = r14[0];
              r14 = "svc.net.relayUnreachable";
              r15 = "cloudflare";
              if (!(r16 === r15)) { block = 721; continue; }
              r14 = "svc.net.cloudflareUnreachable";
            case 721:
              handler = 1718;
              r13 = r14;
            case 724:
              handler = 1718;
              r12 = r13;
            case 727:
              handler = 1718;
              r11 = r12;
            case 730:
              handler = 1718;
              r10 = r11;
            case 733:
              handler = 1718;
              r5 = r10;
            case 736:
              handler = 1718;
              r8 = r5;
            case 739:
              handler = 1718;
              r5 = void 0;
              r5 = Reflect.apply(r9, r5, [r8]);
              H.own(r7, "note", r5);
              r2 = r6;
              r1[11] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 771:
              handler = 1718;
              r5 = r1[8];
              r7 = {};
              r23 = r5[5];
              r24 = r7;
              r8 = H.spread(r24, r23);
              r8 = "unverified";
              H.own(r7, "state", r8);
              H.own(r7, "reason", r8);
              r9 = r5[2];
              r8 = "svc.net.unverified";
              r5 = void 0;
              r5 = Reflect.apply(r9, r5, [r8]);
              H.own(r7, "note", r5);
              r2 = r6;
              r1[11] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 846:
              handler = 1718;
              r2 = r6;
              r1[11] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 865:
              handler = 1718;
              r2 = r6;
              r1[11] = r6;
              throw r0;
            case 874:
              handler = 1718;
              r7 = 1;
              if (r3 === r7) { block = 1709; continue; }
              if (r3 === r4) { block = 1690; continue; }
              r11 = env.p;
              r1[9] = r11;
              r12 = H.scope(null);
              r1[8] = r12;
              r14 = r1[0];
              r10 = r1[1];
              r12[0] = r10;
              r13 = r1[2];
              r17 = r1[3];
              r12[1] = r17;
              r9 = r1[4];
              r12[2] = r9;
              r18 = r1[5];
              r20 = r1[6];
              r8 = void 0;
              r12[3] = r8;
              r12[4] = r8;
              r12[5] = r8;
              r15 = null;
              r16 = r20 == r15;
              r5 = void 0;
              if (r16) { block = 978; continue; }
              r5 = r20.label;
            case 978:
              handler = 1718;
              if (r5) { block = 985; continue; }
              r16 = {};
              block = 1003; continue;
            case 985:
              handler = 1718;
              r5 = {label: null};
              r19 = r20.label;
              r5.label = r19;
              r16 = r5;
            case 1003:
              handler = 1718;
              r5 = {};
              r24 = r5;
              r23 = r16;
              r16 = H.spread(r24, r23);
              r19 = r20 == r15;
              r16 = void 0;
              if (r19) { block = 1029; continue; }
              r16 = r20.url;
            case 1029:
              handler = 1718;
              if (r16) { block = 1036; continue; }
              r16 = {};
              block = 1054; continue;
            case 1036:
              handler = 1718;
              r19 = {url: null};
              r20 = r20.url;
              r19.url = r20;
              r16 = r19;
            case 1054:
              handler = 1718;
              r24 = r5;
              r23 = r16;
              r16 = H.spread(r24, r23);
              r12[3] = r5;
              r12 = "p2p";
              if (!(r10 === r12)) { block = 1336; continue; }
              r16 = r11[0];
              r12 = r11[1];
              r12 = r12[8];
              r12 = Reflect.apply(r16, r8, [r12]);
              r16 = r12.p2pRouteReady;
              r12 = r14.session;
              r12 = Reflect.apply(r16, r8, [r12, r13]);
              if (r12) { block = 1336; continue; }
              r12 = r14.session;
              r12 = r12.hostP2P;
              r19 = r12 == r15;
              r16 = void 0;
              if (r19) { block = 1145; continue; }
              r16 = r12.available;
            case 1145:
              handler = 1718;
              r12 = true;
              r19 = r16 === r12;
              if (r19) { block = 1193; continue; }
              r12 = globalThis;
              r16 = H.globalValue("Boolean");
              r12 = r14.session;
              r20 = r12.p2p;
              r21 = r20 == r15;
              r12 = void 0;
              if (r21) { block = 1188; continue; }
              r12 = r20.peerKey;
            case 1188:
              handler = 1718;
              r19 = Reflect.apply(r16, r8, [r12]);
            case 1193:
              handler = 1718;
              r16 = {route: null};
              r16.route = r10;
              r24 = r16;
              r23 = r5;
              r12 = H.spread(r24, r23);
              r12 = "missing";
              if (!r19) { block = 1248; continue; }
              r22 = r18.path;
              r20 = "unverified";
              r21 = "failed";
              if (!(r22 === r21)) { block = 1245; continue; }
              r20 = "unreachable";
            case 1245:
              handler = 1718;
              r12 = r20;
            case 1248:
              handler = 1718;
              H.own(r16, "state", r12);
              r12 = "no-address";
              if (!r19) { block = 1269; continue; }
              r12 = "not-ready";
            case 1269:
              handler = 1718;
              H.own(r16, "reason", r12);
              r12 = "svc.net.noAddress";
              if (!r19) { block = 1306; continue; }
              r20 = r18.path;
              r18 = "svc.net.p2pNotLinked";
              r19 = "failed";
              if (!(r20 === r19)) { block = 1303; continue; }
              r18 = "svc.net.p2pUnreachable";
            case 1303:
              handler = 1718;
              r12 = r18;
            case 1306:
              handler = 1718;
              r12 = Reflect.apply(r9, r8, [r12]);
              H.own(r16, "note", r12);
              r2 = r6;
              r1[11] = r6;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r16;
              return r12;
            case 1336:
              handler = 1718;
              if (r13) { block = 1415; continue; }
              r16 = {route: null};
              r16.route = r10;
              r24 = r16;
              r23 = r5;
              r12 = H.spread(r24, r23);
              r12 = "missing";
              H.own(r16, "state", r12);
              r12 = "no-address";
              H.own(r16, "reason", r12);
              r12 = "svc.net.noAddress";
              r12 = Reflect.apply(r9, r8, [r12]);
              H.own(r16, "note", r12);
              r2 = r6;
              r1[11] = r6;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r16;
              return r12;
            case 1415:
              handler = 1718;
              r16 = "lan";
              if (!(r10 === r16)) { block = 1466; continue; }
              r12 = "cellular";
              if (!(r17 === r12)) { block = 1466; continue; }
              r17 = r11[0];
              r12 = r11[1];
              r12 = r12[9];
              r12 = Reflect.apply(r17, r8, [r12]);
              r12 = r12.isInternalDirectChannel;
              r12 = Reflect.apply(r12, r8, [r16, r13]);
              if (r12) { block = 1618; continue; }
            case 1466:
              handler = 1718;
              r16 = r11[0];
              r12 = r11[1];
              r12 = r12[10];
              r12 = Reflect.apply(r16, r8, [r12]);
              r12 = r12.probeOptionsFor;
              r12 = Reflect.apply(r12, r8, [r10]);
              r1[7] = r12;
              if (!(r12 == r15)) { block = 1527; continue; }
              r12 = {timeoutMs: null};
              r15 = r14.probeBudgetMs;
              r15 = Reflect.apply(r15, r14, [r13]);
              r12.timeoutMs = r15;
              r1[7] = r12;
            case 1527:
              handler = 1718;
              r23 = r1[7];
              r12 = r11[0];
              r11 = r11[1];
              r11 = r11[11];
              r11 = Reflect.apply(r12, r8, [r11]);
              r12 = r11.probeRoundTripDetail;
              r11 = {};
              r24 = r11;
              r15 = H.spread(r24, r23);
              H.own(r11, "channel", r10);
              r14 = r14.session;
              r14 = r14.instanceId;
              H.own(r11, "instanceId", r14);
              r11 = Reflect.apply(r12, r8, [r13, r11]);
              r1[10] = r7;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r11;
              return r7;
            case 1618:
              handler = 1718;
              r7 = {route: null};
              r7.route = r10;
              r24 = r7;
              r23 = r5;
              r5 = H.spread(r24, r23);
              r5 = "unverified";
              H.own(r7, "state", r5);
              H.own(r7, "reason", r5);
              r5 = "svc.net.lanCellular";
              r5 = Reflect.apply(r9, r8, [r5]);
              H.own(r7, "note", r5);
              r2 = r6;
              r1[11] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 1690:
              handler = 1718;
              r2 = r6;
              r1[11] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1709:
              handler = 1718;
              r2 = r6;
              r1[11] = r6;
              throw r0;
            case 1718:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[11] = r6;
              throw r5;
            case 1729:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 1764; continue; }
              if (r3 === r4) { block = 1752; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1752:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1764:
              handler = -1;
              throw r0;
            case 1766:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[11] = r0;
              r24 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r24);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31910 · ?anon_0_
  function make31910(env) {
    return H.capture(function fn31910(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[15];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 2694; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 2657; continue; }
              handler = 2642;
              r2 = r4;
              r1[15] = r4;
              r8 = r1[14];
              r11 = 0;
              if (r11 === r8) { block = 2396; continue; }
              r5 = 1;
              if (r5 === r8) { block = 1652; continue; }
              if (r4 === r8) { block = 1279; continue; }
              if (r6 === r8) { block = 560; continue; }
              r7 = 4;
              if (r7 === r8) { block = 135; continue; }
              r7 = 5;
              if (r7 === r8) { block = 107; continue; }
              r7 = r1[13];
              r1[9] = r7;
              block = 115; continue;
            case 107:
              handler = 2642;
              r7 = r1[13];
              r1[9] = r7;
            case 115:
              handler = 2642;
              r7 = r1[7];
              if (r7) { block = 129; continue; }
              r7 = r1[5];
              H.close(r7, true);
            case 129:
              handler = 2642;
              r7 = r1[9];
              throw r7;
            case 135:
              handler = 2642;
              if (r3 === r5) { block = 551; continue; }
              if (r3 === r4) { block = 532; continue; }
              r1[6] = r0;
              r7 = r0;
              r9 = H.begin(r7);
              r1[6] = r7;
              r1[5] = r9;
              r13 = void 0;
              r1[7] = r13;
              r1[8] = r13;
              r8 = r9;
              step = H.next(r8); if (step) { r7 = step.value; } else { r8 = r7 = void 0; };
              r10 = r8;
              r1[5] = r10;
              r8 = r10 === r13;
              r1[7] = r8;
              if (r8) { block = 206; continue; }
              r1[8] = r7;
            case 206:
              handler = 2642;
              r1[8] = r13;
              r12 = r10;
              if (r8) { block = 258; continue; }
              r9 = r1[6];
              r7 = r10;
              step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
              r1[5] = r7;
              r9 = r7 === r13;
              r1[7] = r9;
              r8 = r9;
              r12 = r7;
              if (r9) { block = 258; continue; }
              r1[8] = r10;
              r8 = r9;
              r12 = r7;
            case 258:
              handler = 2642;
              r1[8] = r13;
              r7 = r12;
              if (r8) { block = 310; continue; }
              r10 = r1[6];
              r9 = r12;
              step = H.next(r9); if (step) { r12 = step.value; } else { r9 = r12 = void 0; };
              r1[5] = r9;
              r10 = r9 === r13;
              r1[7] = r10;
              r8 = r10;
              r7 = r9;
              if (r10) { block = 310; continue; }
              r1[8] = r12;
              r8 = r10;
              r7 = r9;
            case 310:
              handler = 2642;
              r10 = r1[11];
              r9 = r1[8];
              r10[29] = r9;
              if (r8) { block = 328; continue; }
              H.close(r7, false);
            case 328:
              handler = 2642;
              r7 = r1[11];
              r8 = r1[12];
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[14];
              r8 = Reflect.apply(r9, r13, [r8]);
              r12 = r8.updateNetworkDiagnosticSnapshot;
              r10 = r7[4];
              r9 = r7[8];
              r8 = {completedAt: null};
              r14 = globalThis;
              r15 = H.globalValue("Date");
              r14 = r15.now;
              r14 = Reflect.apply(r14, r15, []);
              r8.completedAt = r14;
              r8 = Reflect.apply(r12, r13, [r10, r9, r8]);
              r10 = r7[28];
              r9 = r10.flatMap;
              r8 = make36638(r7);
              r8 = Reflect.apply(r9, r10, [r8]);
              r7[30] = r8;
              r8 = {routes: null, deviceReachable: null, hint: null};
              r1[10] = r11;
              r19 = r7[30];
              r9 = [];
              r20 = r9;
              r18 = 0;
              r10 = H.append(r20, r19, r18);
              r1[10] = r10;
              r12 = r7[17];
              r11 = r12.map;
              r10 = r7[24];
              r19 = Reflect.apply(r11, r12, [r10]);
              r18 = r1[10];
              r20 = r9;
              r10 = H.append(r20, r19, r18);
              r1[10] = r10;
              r8.routes = r9;
              r9 = r7[29];
              r8.deviceReachable = r9;
              r7 = r7[21];
              r8.hint = r7;
              r2 = r6;
              r1[15] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 532:
              handler = 2642;
              r2 = r6;
              r1[15] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 551:
              handler = 2642;
              r2 = r6;
              r1[15] = r6;
              throw r0;
            case 560:
              handler = 2642;
              if (r3 === r5) { block = 1270; continue; }
              if (r3 === r4) { block = 1251; continue; }
              r7 = r1[11];
              r9 = r1[12];
              r7[14] = r0;
              r10 = {lan: null, direct: null, ipv6: null, relay: null, tunnel: null, p2p: null, tcp: null, cloudflare: null, custom: ""};
              r8 = r7[9];
              r10.lan = r8;
              r8 = r7[10];
              r10.direct = r8;
              r8 = r7[11];
              r10.ipv6 = r8;
              r12 = r9[6];
              r8 = r7[3];
              r11 = r8.relayBaseUrl;
              r8 = void 0;
              r11 = Reflect.apply(r12, r8, [r11]);
              r10.relay = r11;
              r12 = r9[6];
              r11 = r7[3];
              r11 = r11.tunnelBaseUrl;
              r11 = Reflect.apply(r12, r8, [r11]);
              r10.tunnel = r11;
              r12 = r9[6];
              r11 = r7[3];
              r11 = r11.p2pBaseUrl;
              r11 = Reflect.apply(r12, r8, [r11]);
              r10.p2p = r11;
              r12 = r9[6];
              r11 = r7[3];
              r11 = r11.tcpBaseUrl;
              r11 = Reflect.apply(r12, r8, [r11]);
              r10.tcp = r11;
              r9 = r9[6];
              r7 = r7[3];
              r7 = r7.cloudflareBaseUrl;
              r11 = Reflect.apply(r9, r8, [r7]);
              if (r11) { block = 779; continue; }
              r7 = r1[11];
              r9 = r1[12];
              r9 = r9[6];
              r7 = r7[3];
              r12 = r7.hostCloudflare;
              r7 = null;
              r13 = r12 == r7;
              r7 = void 0;
              if (r13) { block = 774; continue; }
              r7 = r12.url;
            case 774:
              handler = 2642;
              r11 = Reflect.apply(r9, r8, [r7]);
            case 779:
              handler = 2642;
              r7 = r1[11];
              r9 = r1[12];
              r10.cloudflare = r11;
              r7[15] = r10;
              r10 = r9[0];
              r9 = r9[1];
              r9 = r9[14];
              r9 = Reflect.apply(r10, r8, [r9]);
              r13 = r9.updateNetworkDiagnosticSnapshot;
              r12 = r7[4];
              r11 = r7[8];
              r14 = {path: null, reason: null};
              r9 = r7[12];
              r9 = r9.path;
              r14.path = r9;
              r7 = r7[12];
              r7 = r7.path;
              r15 = "failed";
              if (r7 === r15) { block = 895; continue; }
              r7 = r1[11];
              r7 = r7[12];
              r10 = r7.reason;
              r7 = "";
              r9 = "noModule";
              if (!(r10 === r9)) { block = 892; continue; }
              r7 = r9;
            case 892:
              handler = 2642;
              r15 = r7;
            case 895:
              handler = 2642;
              r9 = {p2p: null, tunnel: null};
              r10 = r1[11];
              r7 = r1[12];
              r14.reason = r15;
              r9.p2p = r14;
              r14 = r10[13];
              r9.tunnel = r14;
              r9 = Reflect.apply(r13, r8, [r12, r11, r9]);
              r11 = globalThis;
              r9 = H.globalValue("Map");
              r12 = void 0;
              r21 = r12;
              r9 = Reflect.construct(r9, []);
              r9 = H.isObject(r9) ? r9 : r12;
              r10[16] = r9;
              r9 = [];
              r10[17] = r9;
              r9 = null;
              r10[18] = r9;
              r10[19] = r9;
              r9 = false;
              r10[20] = r9;
              r9 = "";
              r10[21] = r9;
              r9 = make36627(r10);
              r10[22] = r9;
              r9 = make36628(r10);
              r10[23] = r9;
              r9 = make36629(r10);
              r10[24] = r9;
              r9 = make36630(r10);
              r10[25] = r9;
              r9 = make36631(r10);
              r10[26] = r9;
              r12 = r10[0];
              r9 = r12.status;
              r13 = Reflect.apply(r9, r12, []);
              r12 = r13.then;
              r9 = make36633(r10);
              r8 = make36632(r8);
              r12 = Reflect.apply(r12, r13, [r8, r9]);
              r9 = r12.then;
              r8 = make36634(r10);
              r8 = Reflect.apply(r9, r12, [r8]);
              r10[27] = r8;
              r9 = r7[5];
              r8 = r9.filter;
              r7 = make36635(r10);
              r7 = Reflect.apply(r8, r9, [r7]);
              r10[28] = r7;
              r9 = H.globalValue("Promise");
              r8 = r9.all;
              r13 = H.globalValue("Promise");
              r12 = r13.all;
              r15 = r10[28];
              r14 = r15.map;
              r7 = make36636(r10);
              r7 = Reflect.apply(r14, r15, [r7]);
              r12 = Reflect.apply(r12, r13, [r7]);
              r7 = [];
              r7[0] = r12;
              r13 = H.globalValue("Promise");
              r12 = r13.all;
              r15 = r10[14];
              r14 = r15.map;
              r11 = make36637(r10);
              r11 = Reflect.apply(r14, r15, [r11]);
              r11 = Reflect.apply(r12, r13, [r11]);
              r7[1] = r11;
              r10 = r10[27];
              r7[2] = r10;
              r8 = Reflect.apply(r8, r9, [r7]);
              r7 = 4;
              r1[14] = r7;
              r2 = r5;
              r1[15] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 1251:
              handler = 2642;
              r2 = r6;
              r1[15] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 1270:
              handler = 2642;
              r2 = r6;
              r1[15] = r6;
              throw r0;
            case 1279:
              handler = 2642;
              if (r3 === r5) { block = 1643; continue; }
              if (r3 === r4) { block = 1624; continue; }
              r1[3] = r0;
              r7 = r0;
              r10 = H.begin(r7);
              r1[3] = r7;
              r9 = void 0;
              r1[4] = r9;
              r8 = r10;
              step = H.next(r8); if (step) { r7 = step.value; } else { r8 = r7 = void 0; };
              r11 = r8;
              r8 = r11 === r9;
              if (r8) { block = 1334; continue; }
              r1[4] = r7;
            case 1334:
              handler = 2642;
              r10 = r1[11];
              r7 = r1[4];
              r10[9] = r7;
              r1[4] = r9;
              r12 = r11;
              if (r8) { block = 1390; continue; }
              r10 = r1[3];
              r7 = r11;
              step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
              r10 = r7 === r9;
              r8 = r10;
              r12 = r7;
              if (r10) { block = 1390; continue; }
              r1[4] = r11;
              r8 = r10;
              r12 = r7;
            case 1390:
              handler = 2642;
              r10 = r1[11];
              r7 = r1[4];
              r10[10] = r7;
              r1[4] = r9;
              r11 = r12;
              if (r8) { block = 1446; continue; }
              r10 = r1[3];
              r7 = r12;
              step = H.next(r7); if (step) { r12 = step.value; } else { r7 = r12 = void 0; };
              r10 = r7 === r9;
              r8 = r10;
              r11 = r7;
              if (r10) { block = 1446; continue; }
              r1[4] = r12;
              r8 = r10;
              r11 = r7;
            case 1446:
              handler = 2642;
              r10 = r1[11];
              r7 = r1[4];
              r10[11] = r7;
              r1[4] = r9;
              r12 = r11;
              if (r8) { block = 1502; continue; }
              r10 = r1[3];
              r7 = r11;
              step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
              r10 = r7 === r9;
              r8 = r10;
              r12 = r7;
              if (r10) { block = 1502; continue; }
              r1[4] = r11;
              r8 = r10;
              r12 = r7;
            case 1502:
              handler = 2642;
              r10 = r1[11];
              r7 = r1[4];
              r10[12] = r7;
              r1[4] = r9;
              r7 = r12;
              if (r8) { block = 1558; continue; }
              r11 = r1[3];
              r10 = r12;
              step = H.next(r10); if (step) { r12 = step.value; } else { r10 = r12 = void 0; };
              r11 = r10 === r9;
              r8 = r11;
              r7 = r10;
              if (r11) { block = 1558; continue; }
              r1[4] = r12;
              r8 = r11;
              r7 = r10;
            case 1558:
              handler = 2642;
              r11 = r1[11];
              r10 = r1[4];
              r11[13] = r10;
              if (r8) { block = 1576; continue; }
              H.close(r7, false);
            case 1576:
              handler = 2642;
              r7 = r1[11];
              r8 = r1[12];
              r8 = r8[7];
              r7 = r7[3];
              r8 = Reflect.apply(r8, r9, [r7]);
              r1[14] = r6;
              r2 = r5;
              r1[15] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 1624:
              handler = 2642;
              r2 = r6;
              r1[15] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 1643:
              handler = 2642;
              r2 = r6;
              r1[15] = r6;
              throw r0;
            case 1652:
              handler = 2642;
              if (r3 === r5) { block = 2387; continue; }
              if (r3 === r4) { block = 2368; continue; }
              r7 = r1[11];
              r8 = r1[12];
              r9 = r7[0];
              r9 = r9.session;
              r7[3] = r9;
              r10 = r8[0];
              r9 = r8[1];
              r9 = r9[12];
              r13 = void 0;
              r9 = Reflect.apply(r10, r13, [r9]);
              r10 = r9.sessionDeviceId;
              r9 = r7[3];
              r9 = Reflect.apply(r10, r13, [r9]);
              r7[4] = r9;
              r10 = r8[0];
              r9 = r8[1];
              r9 = r9[13];
              r9 = Reflect.apply(r10, r13, [r9]);
              r9 = r9.currentNetworkType;
              r9 = Reflect.apply(r9, r13, []);
              r7[5] = r9;
              r10 = r8[0];
              r9 = r8[1];
              r9 = r9[13];
              r9 = Reflect.apply(r10, r13, [r9]);
              r9 = r9.isExpensiveNetwork;
              r9 = Reflect.apply(r9, r13, []);
              r7[6] = r9;
              r10 = globalThis;
              r11 = H.globalValue("Date");
              r9 = r11.now;
              r9 = Reflect.apply(r9, r11, []);
              r7[7] = r9;
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[14];
              r8 = Reflect.apply(r9, r13, [r8]);
              r9 = r8.beginNetworkDiagnosticSnapshot;
              r8 = {deviceId: null, startedAt: null, networkType: null, expensive: null, channelMode: null};
              r11 = r7[4];
              r8.deviceId = r11;
              r11 = r7[7];
              r8.startedAt = r11;
              r11 = r7[5];
              r8.networkType = r11;
              r11 = r7[6];
              r8.expensive = r11;
              r7 = r7[3];
              r12 = r7.channelMode;
              if (r12) { block = 1890; continue; }
              r12 = "auto";
            case 1890:
              handler = 2642;
              r7 = r1[11];
              r11 = r1[12];
              r8.channelMode = r12;
              r8 = Reflect.apply(r9, r13, [r8]);
              r7[8] = r8;
              r9 = H.globalValue("Promise");
              r8 = r9.all;
              r14 = r11[0];
              r12 = r11[1];
              r12 = r12[7];
              r12 = Reflect.apply(r14, r13, [r12]);
              r14 = r12.dialBaseForUrl;
              r11 = r11[6];
              r7 = r7[3];
              r7 = r7.lanBaseUrl;
              r7 = Reflect.apply(r11, r13, [r7]);
              if (r7) { block = 2010; continue; }
              r11 = r1[11];
              r12 = r1[12];
              r12 = r12[6];
              r11 = r11[3];
              r15 = r11.lanCandidates;
              r11 = null;
              r16 = r15 == r11;
              r11 = void 0;
              if (r16) { block = 2005; continue; }
              r11 = r15[0];
            case 2005:
              handler = 2642;
              r7 = Reflect.apply(r12, r13, [r11]);
            case 2010:
              handler = 2642;
              r11 = r1[11];
              r12 = r1[12];
              r14 = Reflect.apply(r14, r13, [r7]);
              r7 = [];
              r7[0] = r14;
              r15 = r12[0];
              r14 = r12[1];
              r14 = r14[7];
              r14 = Reflect.apply(r15, r13, [r14]);
              r15 = r14.dialBaseForUrl;
              r16 = r12[6];
              r14 = r11[3];
              r14 = r14.lanManualBaseUrl;
              r14 = Reflect.apply(r16, r13, [r14]);
              r14 = Reflect.apply(r15, r13, [r14]);
              r7[1] = r14;
              r15 = r12[0];
              r14 = r12[1];
              r14 = r14[7];
              r14 = Reflect.apply(r15, r13, [r14]);
              r15 = r14.dialBaseForUrl;
              r12 = r12[6];
              r11 = r11[3];
              r11 = r11.ipv6BaseUrl;
              r14 = Reflect.apply(r12, r13, [r11]);
              if (r14) { block = 2169; continue; }
              r11 = r1[11];
              r12 = r1[12];
              r12 = r12[6];
              r11 = r11[3];
              r16 = r11.ipv6Candidates;
              r11 = null;
              r17 = r16 == r11;
              r11 = void 0;
              if (r17) { block = 2164; continue; }
              r11 = r16[0];
            case 2164:
              handler = 2642;
              r14 = Reflect.apply(r12, r13, [r11]);
            case 2169:
              handler = 2642;
              r11 = r1[11];
              r12 = r1[12];
              r14 = Reflect.apply(r15, r13, [r14]);
              r7[2] = r14;
              r14 = r12[0];
              r12 = r12[1];
              r12 = r12[8];
              r12 = Reflect.apply(r14, r13, [r12]);
              r14 = r12.readP2PState;
              r12 = r11[3];
              r12 = Reflect.apply(r14, r13, [r12]);
              r7[3] = r12;
              r11 = r11[3];
              r12 = r11.tailcat;
              r11 = null;
              r14 = r12 == r11;
              r11 = void 0;
              if (r14) { block = 2249; continue; }
              r11 = r12.address;
            case 2249:
              handler = 2642;
              if (r11) { block = 2280; continue; }
              r12 = H.globalValue("Promise");
              r11 = r12.resolve;
              r10 = {route: "unknown"};
              r10 = Reflect.apply(r11, r12, [r10]);
              block = 2332; continue;
            case 2280:
              handler = 2642;
              r11 = r1[11];
              r12 = r1[12];
              r14 = r12[0];
              r12 = r12[1];
              r12 = r12[15];
              r12 = Reflect.apply(r14, r13, [r12]);
              r12 = r12.tunnelPathState;
              r11 = r11[3];
              r11 = r11.tailcat;
              r11 = r11.address;
              r10 = Reflect.apply(r12, r13, [r11]);
            case 2332:
              handler = 2642;
              r7[4] = r10;
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[14] = r4;
              r2 = r5;
              r1[15] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 2368:
              handler = 2642;
              r2 = r6;
              r1[15] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 2387:
              handler = 2642;
              r2 = r6;
              r1[15] = r6;
              throw r0;
            case 2396:
              handler = 2642;
              r5 = 1;
              if (r3 === r5) { block = 2633; continue; }
              if (r3 === r4) { block = 2614; continue; }
              r10 = env.p;
              r1[12] = r10;
              r8 = H.scope(r10);
              r1[11] = r8;
              r7 = void 0;
              r8[1] = r7;
              r8[2] = r7;
              r9 = r1[0];
              r8[0] = r9;
              r9 = r1[1];
              if (!(r9 === r7)) { block = 2461; continue; }
              r9 = r10[3];
            case 2461:
              handler = 2642;
              r8[1] = r9;
              r9 = r1[2];
              if (!(r9 === r7)) { block = 2475; continue; }
              r9 = {};
            case 2475:
              handler = 2642;
              r8[2] = r9;
              r8[3] = r7;
              r8[4] = r7;
              r8[5] = r7;
              r8[6] = r7;
              r8[7] = r7;
              r8[8] = r7;
              r8[9] = r7;
              r8[10] = r7;
              r8[11] = r7;
              r8[12] = r7;
              r8[13] = r7;
              r8[14] = r7;
              r8[15] = r7;
              r8[16] = r7;
              r8[17] = r7;
              r8[18] = r7;
              r8[19] = r7;
              r8[20] = r7;
              r8[21] = r7;
              r8[22] = r7;
              r8[23] = r7;
              r8[24] = r7;
              r8[25] = r7;
              r8[26] = r7;
              r8[27] = r7;
              r8[28] = r7;
              r8[29] = r7;
              r8[30] = r7;
              r1[14] = r5;
              r2 = r5;
              r1[15] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 2614:
              handler = 2642;
              r2 = r6;
              r1[15] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 2633:
              handler = 2642;
              r2 = r6;
              r1[15] = r6;
              throw r0;
            case 2642:
              handler = -1;
              r5 = caught;
              r1[13] = r5;
              r2 = r6;
              r1[15] = r6;
              throw r5;
            case 2657:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 2692; continue; }
              if (r3 === r4) { block = 2680; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 2680:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 2692:
              handler = -1;
              throw r0;
            case 2694:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[15] = r0;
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

  // F36627 · allRoutes
  function make36627(env) {
    return H.capture(function allRoutes() {
      const value = env[16];
      const get_values = value.values;
      const value2 = Reflect.apply(get_values, value, []);
      const value3 = [];
      const value4 = H.append(value3, value2, 0);
      const value5 = env[17];
      H.append(value3, value5, value4);
      return value3;
    }, env);
  }

  // F36628 · updateHint
  function make36628(env) {
    return H.capture(function updateHint() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r4 = env;
      r5 = r4[20];
      if (!(r5)) {
        r7 = r4[19];
        if (!(r7)) {
          r5 = [];
        } else {
          r6 = [];
          r6[0] = r7;
          r5 = r6;
        }
        r7 = [];
        r12 = r7;
        r11 = r5;
        r10 = 0;
        r1 = H.append(r12, r11, r10);
        r5 = env.p;
        r6 = r5[0];
        r5 = r5[1];
        r5 = r5[14];
        r2 = void 0;
        r5 = Reflect.apply(r6, r2, [r5]);
        r6 = r5.networkDiagnosticHintKeys;
        r5 = {networkType: null, routes: null, deviceReachable: null};
        r8 = r4[5];
        r5.networkType = r8;
        r8 = r4[22];
        if (!(typeof r8 === "function")) {
          r12 = "Trying to call a non-function";
          r8 = H.invalid(r12);
        }
        r9 = r4[16];
        r8 = r9.values;
        r11 = Reflect.apply(r8, r9, []);
        r8 = [];
        r12 = r8;
        r10 = 0;
        r10 = H.append(r12, r11, r10);
        r11 = r4[17];
        r12 = r8;
        r0 = H.append(r12, r11, r10);
        r5.routes = r8;
        r8 = r4[18];
        r5.deviceReachable = r8;
        r11 = Reflect.apply(r6, r2, [r5]);
        r12 = r7;
        r10 = r1;
        r1 = H.append(r12, r11, r10);
        r6 = r7.map;
        r5 = make38296(r4);
        r7 = Reflect.apply(r6, r7, [r5]);
        r6 = r7.join;
        r5 = "\n";
        r5 = Reflect.apply(r6, r7, [r5]);
        r4[21] = r5;
        r7 = r4[2];
        r6 = r7.onHint;
        r3 = null;
        if (!(r6 == r3)) {
          r5 = r4[21];
          r5 = Reflect.apply(r6, r7, [r5]);
        }
        return r2;
      }
      r6 = r4[1];
      r5 = "svc.net.unpairedNext";
      r2 = void 0;
      r5 = Reflect.apply(r6, r2, [r5]);
      r4[21] = r5;
      r6 = r4[2];
      r5 = r6.onHint;
      r3 = null;
      if (!(r5 == r3)) {
        r4 = r4[21];
        r4 = Reflect.apply(r5, r6, [r4]);
      }
      return r2;
    }, env);
  }

  // F36629 · edgeOnly
  function make36629(env) {
    return H.capture(function edgeOnly(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = env;
      r1 = arg1;
      r2 = r4[18];
      r0 = false;
      if (!(!(r2 === r0))) {
        r2 = r4[20];
        r5 = r1.state;
        r3 = "reachable";
        if (!(r2)) {
          r2 = r1;
          if (!(!(r5 === r3))) {
            r7 = r1.route;
            r6 = "relay";
            r2 = r1;
            if (!(!(r7 === r6))) {
              r6 = {};
              r10 = r6;
              r9 = r1;
              r7 = H.spread(r10, r9);
              r8 = r4[1];
              r7 = "svc.net.edgeOnly";
              r0 = void 0;
              r7 = Reflect.apply(r8, r0, [r7]);
              H.own(r6, "note", r7);
              r2 = r6;
            }
          }
          return r2;
        }
        r2 = r1;
        if (!(!(r5 === r3))) {
          r3 = {};
          r10 = r3;
          r9 = r1;
          r5 = H.spread(r10, r9);
          r5 = "unreachable";
          H.own(r3, "state", r5);
          r0 = void 0;
          H.own(r3, "latencyMs", r0);
          r5 = r4[1];
          r4 = "svc.net.unpairedNext";
          r4 = Reflect.apply(r5, r0, [r4]);
          H.own(r3, "note", r4);
          r2 = r3;
        }
        return r2;
      }
      return r1;
    }, env);
  }

  // F36630 · emit
  function make36630(env) {
    return H.capture(function emit(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r2 = env;
      r8 = arg1;
      r5 = r2[16];
      r4 = r5.set;
      r3 = r8.route;
      r3 = Reflect.apply(r4, r5, [r3, r8]);
      r3 = env.p;
      r4 = r3[0];
      r3 = r3[1];
      r3 = r3[14];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r6 = r3.updateNetworkDiagnosticSnapshot;
      r5 = r2[4];
      r4 = r2[8];
      r3 = {route: null};
      r3.route = r8;
      r3 = Reflect.apply(r6, r0, [r5, r4, r3]);
      r5 = r2[2];
      r4 = r5.onRoute;
      r1 = null;
      if (!(r4 == r1)) {
        r3 = r2[24];
        if (!(typeof r3 === "function")) {
          r15 = "Trying to call a non-function";
          r3 = H.invalid(r15);
        }
        r6 = r2[18];
        r1 = false;
        r3 = r8;
        if (!(!(r6 === r1))) {
          r6 = r2[20];
          r9 = r8.state;
          r7 = "reachable";
          if (!(r6)) {
            r6 = r8;
            if (!(!(r9 === r7))) {
              r11 = r8.route;
              r10 = "relay";
              r6 = r8;
              if (!(!(r11 === r10))) {
                r10 = {};
                r15 = r10;
                r14 = r8;
                r11 = H.spread(r15, r14);
                r12 = r2[1];
                r11 = "svc.net.edgeOnly";
                r11 = Reflect.apply(r12, r0, [r11]);
                H.own(r10, "note", r11);
                r6 = r10;
              }
            }
            r3 = r6;
          } else {
            r6 = r8;
            if (!(!(r9 === r7))) {
              r7 = {};
              r15 = r7;
              r14 = r8;
              r8 = H.spread(r15, r14);
              r8 = "unreachable";
              H.own(r7, "state", r8);
              H.own(r7, "latencyMs", r0);
              r9 = r2[1];
              r8 = "svc.net.unpairedNext";
              r8 = Reflect.apply(r9, r0, [r8]);
              H.own(r7, "note", r8);
              r6 = r7;
            }
            r3 = r6;
          }
        }
        r3 = Reflect.apply(r4, r5, [r3]);
      }
      r2 = r2[23];
      r1 = Reflect.apply(r2, r0, []);
      return r0;
    }, env);
  }

  // F36631 · emitCustom
  function make36631(env) {
    return H.capture(function emitCustom(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r2 = env;
      r8 = arg1;
      r4 = r2[17];
      r3 = r4.push;
      r3 = Reflect.apply(r3, r4, [r8]);
      r3 = env.p;
      r4 = r3[0];
      r3 = r3[1];
      r3 = r3[14];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r6 = r3.updateNetworkDiagnosticSnapshot;
      r5 = r2[4];
      r4 = r2[8];
      r3 = {route: null};
      r3.route = r8;
      r3 = Reflect.apply(r6, r0, [r5, r4, r3]);
      r5 = r2[2];
      r4 = r5.onRoute;
      r1 = null;
      if (!(r4 == r1)) {
        r3 = r2[24];
        if (!(typeof r3 === "function")) {
          r15 = "Trying to call a non-function";
          r3 = H.invalid(r15);
        }
        r6 = r2[18];
        r1 = false;
        r3 = r8;
        if (!(!(r6 === r1))) {
          r6 = r2[20];
          r9 = r8.state;
          r7 = "reachable";
          if (!(r6)) {
            r6 = r8;
            if (!(!(r9 === r7))) {
              r11 = r8.route;
              r10 = "relay";
              r6 = r8;
              if (!(!(r11 === r10))) {
                r10 = {};
                r15 = r10;
                r14 = r8;
                r11 = H.spread(r15, r14);
                r12 = r2[1];
                r11 = "svc.net.edgeOnly";
                r11 = Reflect.apply(r12, r0, [r11]);
                H.own(r10, "note", r11);
                r6 = r10;
              }
            }
            r3 = r6;
          } else {
            r6 = r8;
            if (!(!(r9 === r7))) {
              r7 = {};
              r15 = r7;
              r14 = r8;
              r8 = H.spread(r15, r14);
              r8 = "unreachable";
              H.own(r7, "state", r8);
              H.own(r7, "latencyMs", r0);
              r9 = r2[1];
              r8 = "svc.net.unpairedNext";
              r8 = Reflect.apply(r9, r0, [r8]);
              H.own(r7, "note", r8);
              r6 = r7;
            }
            r3 = r6;
          }
        }
        r3 = Reflect.apply(r4, r5, [r3]);
      }
      r2 = r2[23];
      r1 = Reflect.apply(r2, r0, []);
      return r0;
    }, env);
  }

  // F36632
  function make36632(env) {
    return H.capture(function fn36632() {
      return true;
    }, env);
  }

  // F36633
  function make36633(env) {
    return H.capture(function fn36633(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r5 = arg1;
      r0 = null;
      r1 = r5 == r0;
      r6 = void 0;
      if (!(r1)) {
        r6 = r5.code;
      }
      r4 = typeof r6 === "string";
      if (!(!(typeof r6 === "string"))) {
        r2 = env.p;
        r3 = r2[9];
        r2 = r3.has;
        r4 = Reflect.apply(r2, r3, [r6]);
      }
      r3 = env;
      r3[20] = r4;
      r2 = null;
      if (!(r4)) {
        r1 = r5 == r0;
        r6 = void 0;
        if (!(r1)) {
          r6 = r5.code;
        }
        r8 = "svc.net.timeoutNext";
        r9 = "timeout";
        r4 = r8;
        if (!(r6 === r9)) {
          r1 = r5 == r0;
          r7 = void 0;
          if (!(r1)) {
            r7 = r5.i18nKey;
          }
          r5 = "err.net.timeout";
          r4 = r8;
          if (!(r7 === r5)) {
            r7 = "svc.net.dnsNext";
            r5 = "ENOTFOUND";
            r4 = r7;
            if (!(r6 === r5)) {
              r5 = "EAI_AGAIN";
              r4 = r7;
              if (!(r6 === r5)) {
                r7 = "svc.net.routeNext";
                r5 = "ENETUNREACH";
                r4 = r7;
                if (!(r6 === r5)) {
                  r5 = "EHOSTUNREACH";
                  r4 = r7;
                  if (!(r6 === r5)) {
                    r5 = "http-407";
                    r4 = null;
                    if (!(!(r6 === r5))) {
                      r4 = "svc.net.proxyNext";
                    }
                  }
                }
              }
            }
          }
        }
        r2 = r4;
      }
      r3[19] = r2;
      r0 = false;
      return r0;
    }, env);
  }

  // F36634
  function make36634(env) {
    return H.capture(function fn36634(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = arg1;
              r2 = void 0;
              r6 = void 0;
              r1[18] = r0;
              r3 = env.p;
              r4 = r3[0];
              r3 = r3[1];
              r3 = r3[14];
              r3 = Reflect.apply(r4, r2, [r3]);
              r7 = r3.updateNetworkDiagnosticSnapshot;
              r5 = r1[4];
              r4 = r1[8];
              r3 = {deviceReachable: null};
              r3.deviceReachable = r0;
              r3 = Reflect.apply(r7, r2, [r5, r4, r3]);
              r7 = r1[2];
              r4 = r7.onDevice;
              r5 = null;
              if (r4 == r5) { block = 91; continue; }
              r3 = r1[20];
              r3 = Reflect.apply(r4, r7, [r0, r3]);
            case 91:
              handler = -1;
              if (r0) { block = 165; continue; }
              r3 = r1[22];
              r7 = Reflect.apply(r3, r2, []);
              r3 = r7;
              r4 = H.begin(r3);
            case 108:
              handler = -1;
              r7 = r3;
              step = H.next(r4); if (step) { r7 = step.value; } else { r4 = r7 = void 0; };
              r8 = r4;
              if (r8 === r2) { block = 165; continue; }
              handler = 158;
              r6 = r7;
              r9 = r1[2];
              r8 = r9.onRoute;
              if (r8 == r5) { block = 156; continue; }
              r10 = r1[24];
              r7 = r6;
              r7 = Reflect.apply(r10, r2, [r7]);
              r7 = Reflect.apply(r8, r9, [r7]);
            case 156:
              handler = 158;
              block = 108; continue;
            case 158:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 165:
              handler = -1;
              r1 = r1[23];
              r1 = Reflect.apply(r1, r2, []);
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

  // F36635
  function make36635(env) {
    return H.capture(function fn36635(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = "cloudflare";
      r1 = arg1;
      r1 = r1 !== r2;
      if (!(r1)) {
        r2 = env;
        r3 = globalThis;
        r3 = H.globalValue("Boolean");
        r2 = r2[15];
        r2 = r2.cloudflare;
        r0 = void 0;
        r1 = Reflect.apply(r3, r0, [r2]);
      }
      return r1;
    }, env);
  }

  // F36636
  function make36636(env) {
    return H.capture(function fn36636(arg1) {
      const get_p = env.p;
      const value = get_p[10];
      const value2 = env[0];
      const value3 = env[15];
      const value4 = value3[arg1];
      const value5 = env[5];
      const value6 = env[1];
      const value7 = env[12];
      const value8 = value(value2, arg1, value4, value5, value6, value7);
      const get_then = value8.then;
      const value9 = env[25];
      return Reflect.apply(get_then, value8, [value9]);
    }, env);
  }

  // F36637
  function make36637(env) {
    return H.capture(function fn36637(arg1) {
      const get_p = env.p;
      const value = get_p[10];
      const value2 = env[0];
      const get_base = arg1.base;
      const value3 = env[5];
      const value4 = env[1];
      const value5 = env[12];
      const value6 = {url: null, label: null};
      const get_url = arg1.url;
      value6.url = get_url;
      const get_label = arg1.label;
      value6.label = get_label;
      const value7 = value(value2, "custom", get_base, value3, value4, value5, value6);
      const get_then = value7.then;
      const value8 = env[26];
      return Reflect.apply(get_then, value7, [value8]);
    }, env);
  }

  // F36638
  function make36638(env) {
    return H.capture(function fn36638(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r5 = env;
      r6 = arg1;
      r2 = r5[16];
      r1 = r2.has;
      r1 = Reflect.apply(r1, r2, [r6]);
      if (!(r1)) {
        r1 = [];
      } else {
        r2 = r5[24];
        r4 = r5[16];
        r3 = r4.get;
        r6 = Reflect.apply(r3, r4, [r6]);
        if (!(typeof r2 === "function")) {
          r12 = "Trying to call a non-function";
          r2 = H.invalid(r12);
        }
        r2 = r5[18];
        r0 = false;
        r3 = r6;
        if (!(!(r2 === r0))) {
          r2 = r5[20];
          r7 = r6.state;
          r4 = "reachable";
          if (!(r2)) {
            r2 = r6;
            if (!(!(r7 === r4))) {
              r9 = r6.route;
              r8 = "relay";
              r2 = r6;
              if (!(!(r9 === r8))) {
                r8 = {};
                r12 = r8;
                r11 = r6;
                r9 = H.spread(r12, r11);
                r10 = r5[1];
                r9 = "svc.net.edgeOnly";
                r0 = void 0;
                r9 = Reflect.apply(r10, r0, [r9]);
                H.own(r8, "note", r9);
                r2 = r8;
              }
            }
            r3 = r2;
          } else {
            r2 = r6;
            if (!(!(r7 === r4))) {
              r4 = {};
              r12 = r4;
              r11 = r6;
              r6 = H.spread(r12, r11);
              r6 = "unreachable";
              H.own(r4, "state", r6);
              r0 = void 0;
              H.own(r4, "latencyMs", r0);
              r6 = r5[1];
              r5 = "svc.net.unpairedNext";
              r5 = Reflect.apply(r6, r0, [r5]);
              H.own(r4, "note", r5);
              r2 = r4;
            }
            r3 = r2;
          }
        }
        r2 = [];
        r2[0] = r3;
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F38296
  function make38296(env) {
    return H.capture(function fn38296(arg1) {
      const value = env[1];
      return value(arg1);
    }, env);
  }

  return make1542(void 0);
};
