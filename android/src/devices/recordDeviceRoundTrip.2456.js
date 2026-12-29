// Metro 2456 · recordDeviceRoundTrip
module.exports = function(H) {
  // F2457
  function make2457(env) {
    return H.capture(function module2456(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_recordDeviceRoundTrip = make16968(scope);
      scope[6] = fn_recordDeviceRoundTrip;
      scope[7] = make16970(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.forgetChannelLatency = make16971(scope);
      exports.measureDeviceRoundTrip = make16969(scope);
      exports.recordDeviceRoundTrip = fn_recordDeviceRoundTrip;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      scope[3] = 1000;
      const global_Map = H.globalValue("Map");
      const value5 = Reflect.construct(global_Map, []);
      const value6 = H.isObject(value5) ? value5 : void 0;
      scope[4] = value6;
      const global_Map2 = H.globalValue("Map");
      const value7 = Reflect.construct(global_Map2, []);
      const value8 = H.isObject(value7) ? value7 : void 0;
      scope[5] = value8;
      return void 0;
    }, env);
  }

  // F16968 · recordDeviceRoundTrip
  function make16968(env) {
    return H.capture(function recordDeviceRoundTrip(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg3;
            if (!(typeof r5 === "number")) { block = 338; continue; }
            r2 = globalThis;
            r3 = H.globalValue("Number");
            r2 = r3.isFinite;
            r2 = Reflect.apply(r2, r3, [r5]);
            if (!r2) { block = 338; continue; }
            r0 = 0;
            if (r5 < r0) { block = 338; continue; }
            r3 = env;
            r2 = arg1;
            r9 = arg2;
            if (r9) { block = 91; continue; }
            r6 = r3[0];
            r4 = r3[1];
            r4 = r4[2];
            r1 = void 0;
            r4 = Reflect.apply(r6, r1, [r4]);
            r6 = r4.sessionDeviceId;
            r4 = r2.session;
            r9 = Reflect.apply(r6, r1, [r4]);
          case 91:
            r4 = r2.connectionChannel;
            r4 = Reflect.apply(r4, r2, []);
            r6 = r2.session;
            r6.connectionLatencyMs = r5;
            r1 = void 0;
            r6 = "lan";
            r12 = void 0;
            if (!(r4 === r6)) { block = 173; continue; }
            r10 = r3[0];
            r6 = r3[1];
            r7 = r6[3];
            r7 = Reflect.apply(r10, r1, [r7]);
            r8 = r7.sessionDirectKind;
            r7 = r2.session;
            r6 = r6[4];
            r6 = Reflect.apply(r10, r1, [r6]);
            r6 = r6.forwardOriginOf;
            r12 = Reflect.apply(r8, r1, [r7, r6]);
          case 173:
            r7 = r3[0];
            r6 = r3[1];
            r3 = r6[5];
            r3 = Reflect.apply(r7, r1, [r3]);
            r8 = r3.recordLatencySample;
            r3 = {channel: null};
            r3.channel = r4;
            if (r12) { block = 213; continue; }
            r10 = {};
            block = 226; continue;
          case 213:
            r11 = {kind: null};
            r11.kind = r12;
            r10 = r11;
          case 226:
            r16 = r3;
            r15 = r10;
            r10 = H.spread(r16, r15);
            r3 = Reflect.apply(r8, r1, [r9, r5, r3]);
            r3 = "relay";
            if (r4 === r3) { block = 259; continue; }
            r3 = "cloudflare";
            if (!(r4 === r3)) { block = 336; continue; }
          case 259:
            r3 = r2.session;
            r3 = r3.baseUrl;
            if (!r3) { block = 336; continue; }
            r3 = r6[6];
            r3 = Reflect.apply(r7, r1, [r3]);
            r4 = r3.noteRouteLatency;
            r3 = r2.session;
            r3 = r3.baseUrl;
            r6 = r6[2];
            r6 = Reflect.apply(r7, r1, [r6]);
            r6 = r6.sessionDeviceId;
            r2 = r2.session;
            r13 = Reflect.apply(r6, r1, [r2]);
            r17 = void 0;
            r16 = r3;
            r15 = r5;
            r14 = void 0;
            r2 = Reflect.apply(r4, r17, [r16, r15, r14, r13]);
          case 336:
            return r1;
          case 338:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F16969 · measureDeviceRoundTrip
  function make16969(env) {
    return H.capture(function measureDeviceRoundTrip(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[7];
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

  // F16970 · _measureDeviceRoundTrip
  function make16970(env) {
    return H.capture(function _measureDeviceRoundTrip() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27386(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[7] = r2;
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

  // F16971 · forgetChannelLatency
  function make16971(env) {
    return H.capture(function forgetChannelLatency(arg1) {
      const value = env[4];
      const get_delete = value.delete;
      Reflect.apply(get_delete, value, [arg1]);
      const value2 = env[5];
      const get_delete2 = value2.delete;
      Reflect.apply(get_delete2, value2, [arg1]);
      const value3 = env[0];
      const value4 = env[1];
      const value5 = value4[7];
      const value6 = value3(value5);
      const get_resetRouteFacts = value6.resetRouteFacts;
      get_resetRouteFacts(arg1);
      const value7 = value4[5];
      const value8 = value3(value7);
      const get_clearLatencyHistory = value8.clearLatencyHistory;
      get_clearLatencyHistory(arg1);
      return void 0;
    }, env);
  }

  // F27386
  function make27386(env) {
    return H.capture(function fn27386(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = arguments[2];
      scope[2] = value;
      scope[8] = 0;
      scope[9] = 0;
      scope[7] = 0;
      const value2 = H.generator(make34263(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F34263 · ?anon_0_
  function make34263(env) {
    return H.capture(function fn34263(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[9];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 936; continue; }
              r0 = arg2;
              r3 = arg1;
              r13 = r2;
              r7 = 3;
              r12 = 0;
              r11 = void 0;
              r5 = 1;
              r10 = env.p;
              r9 = globalThis;
              r8 = null;
              if (r13 === r7) { block = 902; continue; }
            case 53:
              handler = 867;
              r2 = r4;
              r1[9] = r4;
              r13 = r1[8];
              if (r12 === r13) { block = 747; continue; }
              if (r5 === r13) { block = 344; continue; }
              if (r4 === r13) { block = 271; continue; }
              if (r3 === r5) { block = 262; continue; }
              if (r3 === r4) { block = 179; continue; }
              r1[7] = r12;
              r13 = r1[4];
              r14 = r1[5];
              r16 = r14[5];
              r15 = r16.get;
              r14 = r13[3];
              r14 = Reflect.apply(r15, r16, [r14]);
              r13 = r13[5];
              if (!(r14 === r13)) { block = 160; continue; }
              r13 = r1[4];
              r14 = r1[5];
              r15 = r14[5];
              r14 = r15.delete;
              r13 = r13[3];
              r13 = Reflect.apply(r14, r15, [r13]);
            case 160:
              handler = 867;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 179:
              handler = 867;
              r1[7] = r12;
              r13 = r1[4];
              r14 = r1[5];
              r16 = r14[5];
              r15 = r16.get;
              r14 = r13[3];
              r14 = Reflect.apply(r15, r16, [r14]);
              r13 = r13[5];
              if (!(r14 === r13)) { block = 243; continue; }
              r13 = r1[4];
              r14 = r1[5];
              r15 = r14[5];
              r14 = r15.delete;
              r13 = r13[3];
              r13 = Reflect.apply(r14, r15, [r13]);
            case 243:
              handler = 867;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 262:
              handler = 867;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 271:
              handler = 867;
              r14 = r1[4];
              r15 = r1[5];
              r13 = r1[6];
              r6 = r13;
              r1[7] = r12;
              r17 = r15[5];
              r16 = r17.get;
              r15 = r14[3];
              r15 = Reflect.apply(r16, r17, [r15]);
              r14 = r14[5];
              if (!(r15 === r14)) { block = 342; continue; }
              r14 = r1[4];
              r15 = r1[5];
              r16 = r15[5];
              r15 = r16.delete;
              r14 = r14[3];
              r14 = Reflect.apply(r15, r16, [r14]);
            case 342:
              handler = 867;
              throw r13;
            case 344:
              handler = 867;
              if (r3 === r5) { block = 738; continue; }
              if (r3 === r4) { block = 719; continue; }
              r13 = r1[4];
              r14 = r13[1];
              if (r14) { block = 410; continue; }
              r15 = r1[5];
              r16 = r15[0];
              r15 = r15[1];
              r15 = r15[2];
              r15 = Reflect.apply(r16, r11, [r15]);
              r15 = r15.sessionDeviceId;
              r13 = r13[0];
              r13 = r13.session;
              r14 = Reflect.apply(r15, r11, [r13]);
            case 410:
              handler = 867;
              r13 = r1[4];
              r13[3] = r14;
              r13 = r13[0];
              r13 = r13.session;
              r13 = r13.credentialRevokedAt;
              if (r13) { block = 704; continue; }
              r13 = r1[4];
              r14 = r1[5];
              r16 = r14[5];
              r15 = r16.get;
              r14 = r13[3];
              r14 = Reflect.apply(r15, r16, [r14]);
              r13[4] = r14;
              r14 = r13[4];
              r13 = r1[4];
              if (r14) { block = 681; continue; }
              r14 = r13[2];
              r14 = r14.force;
              if (r14) { block = 584; continue; }
              r14 = r1[4];
              r15 = r1[5];
              r17 = H.globalValue("performance");
              r16 = r17.now;
              r16 = Reflect.apply(r16, r17, []);
              r17 = r15[4];
              r15 = r17.get;
              r14 = r14[3];
              r14 = Reflect.apply(r15, r17, [r14]);
              r1[3] = r14;
              if (!(r14 == r8)) { block = 549; continue; }
              r1[3] = r12;
            case 549:
              handler = 867;
              r14 = r1[5];
              r15 = r1[3];
              r15 = r16 - r15;
              r14 = r14[3];
              if (!(r15 < r14)) { block = 584; continue; }
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              return r14;
            case 584:
              handler = 867;
              r14 = r1[4];
              r15 = r1[5];
              r16 = r15[2];
              r17 = r16.default;
              r16 = make37542(r14);
              r16 = Reflect.apply(r17, r11, [r16]);
              r16 = Reflect.apply(r16, r11, []);
              r14[5] = r16;
              r17 = r15[5];
              r16 = r17.set;
              r15 = r14[3];
              r14 = r14[5];
              r14 = Reflect.apply(r16, r17, [r15, r14]);
              r14 = r1[4];
              r1[7] = r5;
              r15 = r14[5];
              r1[8] = r7;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 681:
              handler = 867;
              r14 = r13[4];
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r14;
              return r13;
            case 704:
              handler = 867;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              return r13;
            case 719:
              handler = 867;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 738:
              handler = 867;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 747:
              handler = 867;
              if (r3 === r5) { block = 858; continue; }
              if (r3 === r4) { block = 839; continue; }
              r1[5] = r10;
              r13 = H.scope(r10);
              r1[4] = r13;
              r13[2] = r11;
              r14 = r1[0];
              r13[0] = r14;
              r14 = r1[1];
              r13[1] = r14;
              r14 = r1[2];
              if (!(r14 === r11)) { block = 800; continue; }
              r14 = {};
            case 800:
              handler = 867;
              r13[2] = r14;
              r13[3] = r11;
              r13[4] = r11;
              r13[5] = r11;
              r1[8] = r5;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r13 = {value: void 0, done: false};
              return r13;
            case 839:
              handler = 867;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 858:
              handler = 867;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 867:
              handler = -1;
              r13 = caught;
              r6 = r13;
              r1[6] = r13;
              r13 = r1[7];
              if (r12 === r13) { block = 893; continue; }
              r1[8] = r4;
              block = 53; continue;
            case 893:
              handler = -1;
              r2 = r7;
              r1[9] = r7;
              throw r6;
            case 902:
              handler = -1;
              if (r3 === r5) { block = 934; continue; }
              if (r3 === r4) { block = 922; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 922:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 934:
              handler = -1;
              throw r0;
            case 936:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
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

  // F37542
  function make37542(env) {
    return H.capture(function fn37542() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      scope[2] = 0;
      return H.generator(make38596(scope));
    }, env);
  }

  // F38596 · ?anon_0_
  function make38596(env) {
    return H.capture(function fn38596() {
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
              if (r0 === r4) { block = 477; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = env.p;
              r10 = void 0;
              r9 = globalThis;
              r8 = true;
              if (r6 === r7) { block = 443; continue; }
            case 53:
              handler = 415;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[3];
              if (r12 === r6) { block = 266; continue; }
              if (r5 === r6) { block = 247; continue; }
              if (r3 === r5) { block = 238; continue; }
              if (r3 === r4) { block = 215; continue; }
              r1[2] = r12;
              r6 = r1[0];
              r13 = r1[1];
              r15 = H.globalValue("performance");
              r14 = r15.now;
              r15 = Reflect.apply(r14, r15, []);
              r14 = r6[0];
              r14 = r15 - r14;
              r6[1] = r14;
              r14 = r13.p;
              r18 = r14[4];
              r17 = r18.set;
              r16 = r13[3];
              r19 = H.globalValue("performance");
              r15 = r19.now;
              r15 = Reflect.apply(r15, r19, []);
              r15 = Reflect.apply(r17, r18, [r16, r15]);
              r16 = r14[6];
              r15 = r13[0];
              r14 = r13[3];
              r13 = r6[1];
              r13 = Reflect.apply(r16, r10, [r15, r14, r13]);
              r13 = r6[1];
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r13;
              return r6;
            case 215:
              handler = 415;
              r1[2] = r12;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 238:
              handler = 415;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 247:
              handler = 415;
              r1[2] = r12;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 266:
              handler = 415;
              if (r3 === r5) { block = 406; continue; }
              if (r3 === r4) { block = 387; continue; }
              r1[1] = r11;
              r13 = H.scope(null);
              r1[0] = r13;
              r13[0] = r10;
              r13[1] = r10;
              r14 = H.globalValue("performance");
              r6 = r14.now;
              r6 = Reflect.apply(r6, r14, []);
              r13[0] = r6;
              r1[2] = r5;
              r14 = r11[0];
              r13 = r14.status;
              r6 = {suppressCloudflareFallback: null};
              r15 = r11[2];
              r15 = r15.suppressCloudflareFallback;
              r15 = r15 === r8;
              r6.suppressCloudflareFallback = r15;
              r13 = Reflect.apply(r13, r14, [r6]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r13;
              return r6;
            case 387:
              handler = 415;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 406:
              handler = 415;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 415:
              handler = -1;
              r6 = caught;
              r13 = r1[2];
              if (r12 === r13) { block = 434; continue; }
              r1[3] = r5;
              block = 53; continue;
            case 434:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 443:
              handler = -1;
              if (r3 === r5) { block = 475; continue; }
              if (r3 === r4) { block = 463; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 463:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 475:
              handler = -1;
              throw r0;
            case 477:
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

  return make2457(void 0);
};
