// Metro 2459 · measureRouteDisplayLatency
module.exports = function(H) {
  // F2460
  function make2460(env) {
    return H.capture(function module2459(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.measureRouteDisplayLatency = make16976(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const global_Map = H.globalValue("Map");
      const value5 = Reflect.construct(global_Map, []);
      const value6 = H.isObject(value5) ? value5 : void 0;
      scope[3] = value6;
      return void 0;
    }, env);
  }

  // F16976 · measureRouteDisplayLatency
  function make16976(env) {
    return H.capture(function measureRouteDisplayLatency(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r3 = H.scope(env);
      r13 = arg1;
      r3[0] = r13;
      r6 = arg2;
      r3[1] = r6;
      r2 = r13.session;
      r2 = r2.credentialRevokedAt;
      if (!(r2)) {
        r2 = r13.connectionChannel;
        r8 = Reflect.apply(r2, r13, []);
        r2 = "cloudflare";
        if (!(r8 === r2)) {
          r4 = env;
          r10 = r4[0];
          r5 = r4[1];
          r2 = r5[2];
          r0 = void 0;
          r2 = Reflect.apply(r10, r0, [r2]);
          r7 = r2.latencyProbeTarget;
          r2 = {baseUrl: null, connectionChannel: null};
          r11 = r13.base;
          r9 = "";
          r9 = Reflect.apply(r11, r13, [r9]);
          r2.baseUrl = r9;
          r2.connectionChannel = r8;
          r9 = Reflect.apply(r7, r0, [r2]);
          r3[2] = r9;
          if (!(r9)) {
            r2 = globalThis;
            r7 = H.globalValue("Promise");
            r2 = r7.resolve;
            r1 = null;
            r2 = Reflect.apply(r2, r7, [r1]);
            return r2;
          }
          r8 = r9.channel;
          r7 = "lan";
          r2 = void 0;
          if (!(!(r8 === r7))) {
            r7 = r5[3];
            r7 = Reflect.apply(r10, r0, [r7]);
            r11 = r7.sessionDirectKind;
            r8 = r13.session;
            r7 = r5[4];
            r7 = Reflect.apply(r10, r0, [r7]);
            r7 = r7.forwardOriginOf;
            r2 = Reflect.apply(r11, r0, [r8, r7]);
          }
          r3[3] = r2;
          if (!(r6)) {
            r6 = r9.url;
          }
          r3[4] = r6;
          r7 = r4[3];
          r2 = r7.get;
          r2 = Reflect.apply(r2, r7, [r6]);
          if (!(r2)) {
            r8 = r13.session;
            r8 = r8.instanceId;
            r3[5] = r8;
            r5 = r5[2];
            r5 = Reflect.apply(r10, r0, [r5]);
            r10 = r5.probeOptionsFor;
            r5 = r9.channel;
            r10 = Reflect.apply(r10, r0, [r5]);
            r1 = null;
            if (!(!(r10 == r1))) {
              r5 = {timeoutMs: null};
              r12 = r13.probeBudgetMs;
              r11 = r9.url;
              r11 = Reflect.apply(r12, r13, [r11]);
              r5.timeoutMs = r11;
              r10 = r5;
            }
            r5 = {};
            r15 = r5;
            r14 = r10;
            r10 = H.spread(r15, r14);
            r9 = r9.channel;
            H.own(r5, "channel", r9);
            H.own(r5, "instanceId", r8);
            r3[6] = r5;
            r4 = r4[2];
            r5 = r4.default;
            r4 = make27388(r3);
            r4 = Reflect.apply(r5, r0, [r4]);
            r5 = Reflect.apply(r4, r0, []);
            r3[7] = r5;
            r4 = r7.set;
            r4 = Reflect.apply(r4, r7, [r6, r5]);
            r4 = r5.finally;
            r3 = make27389(r3);
            r3 = Reflect.apply(r4, r5, [r3]);
            return r3;
          }
          return r2;
        }
        r2 = globalThis;
        r3 = H.globalValue("Promise");
        r2 = r3.resolve;
        r0 = null;
        r2 = Reflect.apply(r2, r3, [r0]);
        return r2;
      }
      r2 = globalThis;
      r3 = H.globalValue("Promise");
      r2 = r3.resolve;
      r0 = null;
      r2 = Reflect.apply(r2, r3, [r0]);
      return r2;
    }, env);
  }

  // F27388
  function make27388(env) {
    return H.capture(function fn27388() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      scope[2] = 0;
      return H.generator(make34265(scope));
    }, env);
  }

  // F27389
  function make27389(env) {
    return H.capture(function fn27389() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = env.p;
      r3 = r2[3];
      r4 = r3.get;
      r2 = r1[4];
      r4 = Reflect.apply(r4, r3, [r2]);
      r1 = r1[7];
      if (!(!(r4 === r1))) {
        r1 = r3.delete;
        r1 = Reflect.apply(r1, r3, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F34265 · ?anon_0_
  function make34265(env) {
    return H.capture(function fn34265() {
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
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 679; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = env.p;
              r10 = void 0;
              r9 = null;
              r8 = r11.p;
              if (r6 === r7) { block = 645; continue; }
            case 55:
              handler = 617;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[3];
              if (r12 === r6) { block = 486; continue; }
              if (r5 === r6) { block = 168; continue; }
              if (r3 === r5) { block = 159; continue; }
              if (r3 === r4) { block = 136; continue; }
              r6 = r1[0];
              r6[1] = r0;
              r6 = r6[1];
              r6 = r6.foreign;
              r13 = null;
              if (r6) { block = 122; continue; }
              r6 = r1[0];
              r6 = r6[1];
              r13 = r6.minMs;
            case 122:
              handler = 617;
              r6 = r1[0];
              r6[0] = r13;
              r1[2] = r12;
              block = 180; continue;
            case 136:
              handler = 617;
              r1[2] = r12;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 159:
              handler = 617;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 168:
              handler = 617;
              r6 = r1[0];
              r1[2] = r12;
              r6[0] = r9;
            case 180:
              handler = 617;
              r6 = r1[1];
              r6 = r6[0];
              r6 = r6.session;
              r6 = r6.credentialRevokedAt;
              if (r6) { block = 471; continue; }
              r6 = r1[1];
              r13 = r6[0];
              r13 = r13.session;
              r13 = r13.instanceId;
              r6 = r6[5];
              if (!(r13 === r6)) { block = 456; continue; }
              r13 = r1[0];
              r6 = r1[1];
              r14 = r6.p;
              r15 = r14[0];
              r14 = r14[1];
              r14 = r14[6];
              r14 = Reflect.apply(r15, r10, [r14]);
              r17 = r14.recordRouteLatencySample;
              r16 = r6[1];
              r15 = r13[0];
              r13 = {channel: null};
              r14 = r6[2];
              r14 = r14.channel;
              r13.channel = r14;
              r6 = r6[3];
              if (r6) { block = 307; continue; }
              r18 = {};
              block = 328; continue;
            case 307:
              handler = 617;
              r14 = r1[1];
              r6 = {kind: null};
              r14 = r14[3];
              r6.kind = r14;
              r18 = r6;
            case 328:
              handler = 617;
              r6 = r1[0];
              r14 = r1[1];
              r22 = r13;
              r21 = r18;
              r18 = H.spread(r22, r21);
              r13 = Reflect.apply(r17, r10, [r16, r15, r13]);
              r13 = r14.p;
              r16 = r13[0];
              r15 = r13[1];
              r15 = r15[7];
              r15 = Reflect.apply(r16, r10, [r15]);
              r17 = r15.recordNetworkSample;
              r16 = r14[1];
              r21 = r6[0];
              r14 = r14[2];
              r20 = r14.channel;
              r18 = r13[0];
              r13 = r13[1];
              r13 = r13[8];
              r13 = Reflect.apply(r18, r10, [r13]);
              r13 = r13.currentNetworkType;
              r19 = Reflect.apply(r13, r10, []);
              r23 = void 0;
              r22 = r16;
              r13 = Reflect.apply(r17, r23, [r22, r21, r20, r19]);
              r13 = r6[0];
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r13;
              return r6;
            case 456:
              handler = 617;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 471:
              handler = 617;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 486:
              handler = 617;
              if (r3 === r5) { block = 608; continue; }
              if (r3 === r4) { block = 589; continue; }
              r1[1] = r11;
              r6 = H.scope(null);
              r1[0] = r6;
              r6[1] = r10;
              r6[0] = r9;
              r1[2] = r5;
              r13 = r8[0];
              r6 = r8[1];
              r6 = r6[5];
              r6 = Reflect.apply(r13, r10, [r6]);
              r14 = r6.probeRoundTripDetail;
              r6 = r11[2];
              r13 = r6.url;
              r6 = r11[6];
              r13 = Reflect.apply(r14, r10, [r13, r6]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r13;
              return r6;
            case 589:
              handler = 617;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 608:
              handler = 617;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 617:
              handler = -1;
              r6 = caught;
              r13 = r1[2];
              if (r12 === r13) { block = 636; continue; }
              r1[3] = r5;
              block = 55; continue;
            case 636:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 645:
              handler = -1;
              if (r3 === r5) { block = 677; continue; }
              if (r3 === r4) { block = 665; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 665:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 677:
              handler = -1;
              throw r0;
            case 679:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  return make2460(void 0);
};
