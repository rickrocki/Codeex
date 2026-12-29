// Metro 1794 · statsDomain
module.exports = function(H) {
  // F1795
  function make1795(env) {
    return H.capture(function module1794(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.statsDomain = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const global_WeakMap = H.globalValue("WeakMap");
      const value5 = Reflect.construct(global_WeakMap, []);
      const value6 = H.isObject(value5) ? value5 : void 0;
      scope[3] = value6;
      const value7 = {stats: null, statsOverview: null, sessionLogExport: null, goalAction: null, queueUpdate: null, cancelJob: null};
      value7.stats = make12449(scope);
      value7.statsOverview = make12450(scope);
      value7.sessionLogExport = make12451(scope);
      value7.goalAction = make12452(scope);
      value7.queueUpdate = make12453(scope);
      value7.cancelJob = make12454(scope);
      exports.statsDomain = value7;
      return void 0;
    }, env);
  }

  // F12449 · stats
  function make12449(env) {
    return H.capture(function stats(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = H.thisArg(this);
      scope[2] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23727(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12450 · statsOverview
  function make12450(env) {
    return H.capture(function statsOverview(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = H.thisArg(this);
      scope[2] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23728(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12451 · sessionLogExport
  function make12451(env) {
    return H.capture(function sessionLogExport(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r2 = arguments[1];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r2 = true;
      }
      r5 = arg1;
      r3 = globalThis;
      r4 = H.globalValue("encodeURIComponent");
      r8 = Reflect.apply(r4, r0, [r5]);
      r10 = "";
      r7 = r10;
      if (r2) {
        r7 = "&includeDescendants=true";
      }
      r4 = H.thisArg(this);
      r6 = env;
      r2 = H.globalValue("HermesInternal");
      r5 = r2.concat;
      r2 = "sessionId=";
      r11 = Reflect.apply(r5, r2, [r8, r7]);
      r2 = {url: null, headers: null, e2ee: null};
      r5 = r4.base;
      r7 = r6[0];
      r6 = r6[1];
      r8 = r6[2];
      r8 = Reflect.apply(r7, r0, [r8]);
      r8 = r8.API_BASE;
      r6 = r6[2];
      r6 = Reflect.apply(r7, r0, [r6]);
      r6 = r6.PATH;
      r13 = r6.sessionLog;
      r3 = H.globalValue("HermesInternal");
      r6 = r3.concat;
      r12 = "?";
      r15 = r10;
      r14 = r8;
      r3 = Reflect.apply(r6, r15, [r14, r13, r12, r11]);
      r3 = Reflect.apply(r5, r4, [r3]);
      r2.url = r3;
      r3 = r4.headers;
      r3 = Reflect.apply(r3, r4, []);
      r2.headers = r3;
      r3 = r4.envelopeContext;
      r3 = Reflect.apply(r3, r4, []);
      r2.e2ee = r3;
      return r2;
    }, env);
  }

  // F12452 · goalAction
  function make12452(env) {
    return H.capture(function goalAction(arg1, arg2, arg3, arg4) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      const value = H.thisArg(this);
      scope[4] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23729(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12453 · queueUpdate
  function make12453(env) {
    return H.capture(function queueUpdate(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      const value = H.thisArg(this);
      scope[3] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23730(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12454 · cancelJob
  function make12454(env) {
    return H.capture(function cancelJob(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = H.thisArg(this);
      scope[2] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23731(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F23727
  function make23727(env) {
    return H.capture(function fn23727() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make32305(scope));
    }, env);
  }

  // F23728
  function make23728(env) {
    return H.capture(function fn23728() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32306(scope));
    }, env);
  }

  // F23729
  function make23729(env) {
    return H.capture(function fn23729() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32307(scope));
    }, env);
  }

  // F23730
  function make23730(env) {
    return H.capture(function fn23730() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32308(scope));
    }, env);
  }

  // F23731
  function make23731(env) {
    return H.capture(function fn23731() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32309(scope));
    }, env);
  }

  // F32305 · ?anon_0_
  function make32305(env) {
    return H.capture(function fn32305() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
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
              if (r0 === r4) { block = 815; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r14 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = void 0;
              r11 = null;
              r10 = globalThis;
              r9 = env.p;
              r8 = r9.p;
              if (r14 === r7) { block = 781; continue; }
            case 57:
              handler = 746;
              r2 = r4;
              r1[5] = r4;
              r14 = r1[4];
              if (r13 === r14) { block = 473; continue; }
              if (r5 === r14) { block = 357; continue; }
              if (r3 === r5) { block = 348; continue; }
              if (r3 === r4) { block = 222; continue; }
              r1[3] = r13;
              r14 = r1[0];
              r15 = r1[1];
              r17 = r14[0];
              r16 = r17.get;
              r15 = r15[0];
              r15 = Reflect.apply(r16, r17, [r15]);
              r14 = r14[1];
              if (!(r15 === r14)) { block = 160; continue; }
              r15 = r1[0];
              r14 = r1[1];
              r16 = r15[0];
              r15 = r16.delete;
              r14 = r14[0];
              r14 = Reflect.apply(r15, r16, [r14]);
            case 160:
              handler = 746;
              r14 = r1[0];
              r14 = r14[0];
              r14 = r14.size;
              if (!(r14 === r13)) { block = 203; continue; }
              r14 = r1[1];
              r15 = r14.p;
              r16 = r15[3];
              r15 = r16.delete;
              r14 = r14[2];
              r14 = Reflect.apply(r15, r16, [r14]);
            case 203:
              handler = 746;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 222:
              handler = 746;
              r1[3] = r13;
              r14 = r1[0];
              r15 = r1[1];
              r17 = r14[0];
              r16 = r17.get;
              r15 = r15[0];
              r15 = Reflect.apply(r16, r17, [r15]);
              r14 = r14[1];
              if (!(r15 === r14)) { block = 286; continue; }
              r15 = r1[0];
              r14 = r1[1];
              r16 = r15[0];
              r15 = r16.delete;
              r14 = r14[0];
              r14 = Reflect.apply(r15, r16, [r14]);
            case 286:
              handler = 746;
              r14 = r1[0];
              r14 = r14[0];
              r14 = r14.size;
              if (!(r14 === r13)) { block = 329; continue; }
              r14 = r1[1];
              r15 = r14.p;
              r16 = r15[3];
              r15 = r16.delete;
              r14 = r14[2];
              r14 = Reflect.apply(r15, r16, [r14]);
            case 329:
              handler = 746;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 348:
              handler = 746;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 357:
              handler = 746;
              r15 = r1[0];
              r16 = r1[1];
              r14 = r1[2];
              r6 = r14;
              r1[3] = r13;
              r18 = r15[0];
              r17 = r18.get;
              r16 = r16[0];
              r16 = Reflect.apply(r17, r18, [r16]);
              r15 = r15[1];
              if (!(r16 === r15)) { block = 428; continue; }
              r16 = r1[0];
              r15 = r1[1];
              r17 = r16[0];
              r16 = r17.delete;
              r15 = r15[0];
              r15 = Reflect.apply(r16, r17, [r15]);
            case 428:
              handler = 746;
              r15 = r1[0];
              r15 = r15[0];
              r15 = r15.size;
              if (!(r15 === r13)) { block = 471; continue; }
              r15 = r1[1];
              r16 = r15.p;
              r17 = r16[3];
              r16 = r17.delete;
              r15 = r15[2];
              r15 = Reflect.apply(r16, r17, [r15]);
            case 471:
              handler = 746;
              throw r14;
            case 473:
              handler = 746;
              if (r3 === r5) { block = 737; continue; }
              if (r3 === r4) { block = 718; continue; }
              r1[1] = r9;
              r14 = H.scope(r9);
              r1[0] = r14;
              r14[0] = r12;
              r14[1] = r12;
              r17 = r8[3];
              r16 = r17.get;
              r15 = r9[2];
              r15 = Reflect.apply(r16, r17, [r15]);
              r14[0] = r15;
              r18 = r15;
              if (r18) { block = 585; continue; }
              r15 = H.globalValue("Map");
              r16 = void 0;
              r22 = r16;
              r15 = Reflect.construct(r15, []);
              r15 = H.isObject(r15) ? r15 : r16;
              r14[0] = r15;
              r19 = r8[3];
              r17 = r19.set;
              r16 = r9[2];
              r16 = Reflect.apply(r17, r19, [r16, r15]);
              r18 = r15;
            case 585:
              handler = 746;
              r15 = r9[1];
              r17 = r15 == r11;
              r16 = void 0;
              if (r17) { block = 604; continue; }
              r16 = r15.fresh;
            case 604:
              handler = 746;
              r15 = void 0;
              if (r16) { block = 623; continue; }
              r17 = r18.get;
              r16 = r9[0];
              r15 = Reflect.apply(r17, r18, [r16]);
            case 623:
              handler = 746;
              if (r15) { block = 699; continue; }
              r16 = r8[2];
              r17 = r16.default;
              r16 = make36814(r14);
              r16 = Reflect.apply(r17, r12, [r16]);
              r16 = Reflect.apply(r16, r12, []);
              r14[1] = r16;
              r17 = r18.set;
              r14 = r9[0];
              r14 = Reflect.apply(r17, r18, [r14, r16]);
              r1[3] = r5;
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r16;
              return r14;
            case 699:
              handler = 746;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r15;
              return r14;
            case 718:
              handler = 746;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 737:
              handler = 746;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 746:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[2] = r14;
              r14 = r1[3];
              if (r13 === r14) { block = 772; continue; }
              r1[4] = r5;
              block = 57; continue;
            case 772:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 781:
              handler = -1;
              if (r3 === r5) { block = 813; continue; }
              if (r3 === r4) { block = 801; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 801:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 813:
              handler = -1;
              throw r0;
            case 815:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r21 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r21);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32306 · ?anon_0_
  function make32306(env) {
    return H.capture(function fn32306() {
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
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 831; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 794; continue; }
              handler = 783;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 466; continue; }
              r5 = 1;
              if (r5 === r7) { block = 373; continue; }
              if (r3 === r5) { block = 364; continue; }
              if (r3 === r4) { block = 345; continue; }
              r7 = r1[0];
              r7[1] = r0;
              r10 = r7[1];
              r9 = void 0;
              r8 = void 0;
              if (!r10) { block = 126; continue; }
              r10 = r7[1];
              r8 = void 0;
              if (!(typeof r10 === "object")) { block = 126; continue; }
              r7 = r7[1];
              r8 = r7.overview;
            case 126:
              handler = 783;
              r7 = r1[0];
              r7[2] = r8;
              r8 = r7[2];
              if (!r8) { block = 281; continue; }
              r8 = r7[2];
              if (!(typeof r8 === "object")) { block = 281; continue; }
              r10 = r7[1];
              r8 = void 0;
              if (!r10) { block = 232; continue; }
              r10 = r7[1];
              r8 = void 0;
              if (!(typeof r10 === "object")) { block = 232; continue; }
              r7 = r7[1];
              r7 = r7.ranges;
              r8 = void 0;
              if (!r7) { block = 232; continue; }
              r7 = r1[0];
              r7 = r7[1];
              r7 = r7.ranges;
              r8 = void 0;
              if (!(typeof r7 === "object")) { block = 232; continue; }
              r7 = r1[0];
              r7 = r7[1];
              r8 = r7.ranges;
            case 232:
              handler = 783;
              r7 = r1[0];
              r7[3] = r8;
              r8 = {overview: null, ranges: null};
              r10 = r7[2];
              r8.overview = r10;
              r7 = r7[3];
              r8.ranges = r7;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 281:
              handler = 783;
              r7 = r1[1];
              r7 = r7.p;
              r8 = r7[0];
              r7 = r7[1];
              r7 = r7[3];
              r7 = Reflect.apply(r8, r9, [r7]);
              r10 = r7.ApiError;
              r8 = void 0;
              r22 = "bad-response";
              r21 = {key: "err.stats.noOverview"};
              r23 = r8;
              r7 = Reflect.construct(r10, [r22, r21]);
              r7 = H.isObject(r7) ? r7 : r8;
              throw r7;
            case 345:
              handler = 783;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 364:
              handler = 783;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 373:
              handler = 783;
              if (r3 === r5) { block = 457; continue; }
              if (r3 === r4) { block = 438; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[2];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 438:
              handler = 783;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 457:
              handler = 783;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 466:
              handler = 783;
              r5 = 1;
              if (r3 === r5) { block = 774; continue; }
              if (r3 === r4) { block = 755; continue; }
              r11 = env.p;
              r1[1] = r11;
              r7 = H.scope(null);
              r1[0] = r7;
              r18 = void 0;
              r7[0] = r18;
              r7[1] = r18;
              r7[2] = r18;
              r7[3] = r18;
              r7 = globalThis;
              r9 = H.globalValue("encodeURIComponent");
              r8 = r11[0];
              r12 = Reflect.apply(r9, r18, [r8]);
              r9 = r11[1];
              r8 = null;
              r10 = r9 == r8;
              r8 = void 0;
              if (r10) { block = 556; continue; }
              r8 = r9.fresh;
            case 556:
              handler = 783;
              r17 = "";
              r10 = r17;
              if (!r8) { block = 572; continue; }
              r10 = "&fresh=1";
            case 572:
              handler = 783;
              r8 = H.globalValue("HermesInternal");
              r9 = r8.concat;
              r8 = "range=";
              r19 = Reflect.apply(r9, r8, [r12, r10]);
              r10 = r11[2];
              r9 = r10.request;
              r12 = r11[2];
              r8 = r12.base;
              r13 = r11.p;
              r15 = r13[0];
              r14 = r13[1];
              r14 = r14[2];
              r14 = Reflect.apply(r15, r18, [r14]);
              r15 = r14.API_BASE;
              r14 = r13[0];
              r13 = r13[1];
              r13 = r13[2];
              r13 = Reflect.apply(r14, r18, [r13]);
              r13 = r13.PATH;
              r21 = r13.statsOverview;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r20 = "?";
              r23 = r17;
              r22 = r15;
              r7 = Reflect.apply(r13, r23, [r22, r21, r20, r19]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {headers: null};
              r12 = r11[2];
              r11 = r12.headers;
              r11 = Reflect.apply(r11, r12, []);
              r7.headers = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 755:
              handler = 783;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 774:
              handler = 783;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 783:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 794:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 829; continue; }
              if (r3 === r4) { block = 817; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 817:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 829:
              handler = -1;
              throw r0;
            case 831:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F32307 · ?anon_0_
  function make32307(env) {
    return H.capture(function fn32307() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 574; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 537; continue; }
              handler = 526;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 214; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 526;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 526;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 121:
              handler = 526;
              if (r3 === r5) { block = 205; continue; }
              if (r3 === r4) { block = 186; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[4];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 186:
              handler = 526;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 205:
              handler = 526;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 214:
              handler = 526;
              r5 = 1;
              if (r3 === r5) { block = 517; continue; }
              if (r3 === r4) { block = 498; continue; }
              r15 = env.p;
              r1[1] = r15;
              r7 = H.scope(null);
              r1[0] = r7;
              r14 = void 0;
              r7[0] = r14;
              r10 = r15[4];
              r9 = r10.request;
              r12 = r15[4];
              r8 = r12.base;
              r7 = r15.p;
              r11 = r7[0];
              r7 = r7[1];
              r13 = r7[2];
              r13 = Reflect.apply(r11, r14, [r13]);
              r17 = r13.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r11, r14, [r7]);
              r7 = r7.PATH;
              r16 = r7.goal;
              r11 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r17, r16]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r16 = r15[4];
              r13 = r16.headers;
              r12 = true;
              r12 = Reflect.apply(r13, r16, [r12]);
              r7.headers = r12;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = {sessionId: null, action: null, ref: null};
              r16 = r15[0];
              r11.sessionId = r16;
              r16 = r15[2];
              r11.action = r16;
              r16 = r15[1];
              r11.ref = r16;
              r16 = r15[3];
              if (!(r16 === r14)) { block = 433; continue; }
              r14 = {};
              block = 446; continue;
            case 433:
              handler = 526;
              r15 = {objective: null};
              r15.objective = r16;
              r14 = r15;
            case 446:
              handler = 526;
              r19 = r11;
              r18 = r14;
              r14 = H.spread(r19, r18);
              r11 = Reflect.apply(r12, r13, [r11]);
              r7.body = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 498:
              handler = 526;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 517:
              handler = 526;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 526:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 537:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 572; continue; }
              if (r3 === r4) { block = 560; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 560:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 572:
              handler = -1;
              throw r0;
            case 574:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F32308 · ?anon_0_
  function make32308(env) {
    return H.capture(function fn32308() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 539; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 502; continue; }
              handler = 491;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 214; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 491;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 491;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 121:
              handler = 491;
              if (r3 === r5) { block = 205; continue; }
              if (r3 === r4) { block = 186; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[3];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 186:
              handler = 491;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 205:
              handler = 491;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 214:
              handler = 491;
              r5 = 1;
              if (r3 === r5) { block = 482; continue; }
              if (r3 === r4) { block = 463; continue; }
              r14 = env.p;
              r1[1] = r14;
              r7 = H.scope(null);
              r1[0] = r7;
              r13 = void 0;
              r7[0] = r13;
              r10 = r14[3];
              r9 = r10.request;
              r12 = r14[3];
              r8 = r12.base;
              r7 = r14.p;
              r11 = r7[0];
              r7 = r7[1];
              r15 = r7[2];
              r15 = Reflect.apply(r11, r13, [r15]);
              r16 = r15.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r11, r13, [r7]);
              r7 = r7.PATH;
              r15 = r7.queueUpdate;
              r11 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r16, r15]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r15 = r14[3];
              r13 = r15.headers;
              r12 = true;
              r12 = Reflect.apply(r13, r15, [r12]);
              r7.headers = r12;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = {sessionId: null, itemId: null, action: null};
              r15 = r14[0];
              r11.sessionId = r15;
              r15 = r14[1];
              r11.itemId = r15;
              r14 = r14[2];
              r11.action = r14;
              r11 = Reflect.apply(r12, r13, [r11]);
              r7.body = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 463:
              handler = 491;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 482:
              handler = 491;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 491:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 502:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 537; continue; }
              if (r3 === r4) { block = 525; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 525:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 537:
              handler = -1;
              throw r0;
            case 539:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r18 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r18);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32309 · ?anon_0_
  function make32309(env) {
    return H.capture(function fn32309() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 572; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 535; continue; }
              handler = 524;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 259; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 524;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 524;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 121:
              handler = 524;
              if (r3 === r5) { block = 250; continue; }
              if (r3 === r4) { block = 231; continue; }
              r7 = r1[0];
              r7[0] = r0;
              r7 = r7[0];
              r8 = r7.status;
              r7 = 404;
              if (r8 === r7) { block = 212; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r9 = r8[2];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 212:
              handler = 524;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 231:
              handler = 524;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 250:
              handler = 524;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 259:
              handler = 524;
              r5 = 1;
              if (r3 === r5) { block = 515; continue; }
              if (r3 === r4) { block = 496; continue; }
              r14 = env.p;
              r1[1] = r14;
              r7 = H.scope(null);
              r1[0] = r7;
              r13 = void 0;
              r7[0] = r13;
              r10 = r14[2];
              r9 = r10.request;
              r12 = r14[2];
              r8 = r12.base;
              r7 = r14.p;
              r11 = r7[0];
              r7 = r7[1];
              r15 = r7[2];
              r15 = Reflect.apply(r11, r13, [r15]);
              r16 = r15.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r11, r13, [r7]);
              r7 = r7.PATH;
              r15 = r7.jobsCancel;
              r11 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r16, r15]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r15 = r14[2];
              r13 = r15.headers;
              r12 = true;
              r12 = Reflect.apply(r13, r15, [r12]);
              r7.headers = r12;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = {sessionId: null, jobId: null};
              r15 = r14[0];
              r11.sessionId = r15;
              r14 = r14[1];
              r11.jobId = r14;
              r11 = Reflect.apply(r12, r13, [r11]);
              r7.body = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 496:
              handler = 524;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 515:
              handler = 524;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 524:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 535:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 570; continue; }
              if (r3 === r4) { block = 558; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 558:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 570:
              handler = -1;
              throw r0;
            case 572:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r18 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r18);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36814
  function make36814(env) {
    return H.capture(function fn36814() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make38351(scope));
    }, env);
  }

  // F38351 · ?anon_0_
  function make38351(env) {
    return H.capture(function fn38351() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 633; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 596; continue; }
              handler = 585;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 339; continue; }
              r5 = 1;
              if (r5 === r7) { block = 242; continue; }
              if (r3 === r5) { block = 233; continue; }
              if (r3 === r4) { block = 214; continue; }
              r7 = r1[0];
              r7[1] = r0;
              r8 = r7[1];
              if (!r8) { block = 145; continue; }
              r8 = r7[1];
              if (!(typeof r8 === "object")) { block = 145; continue; }
              r7 = r7[1];
              r7 = r7.projections;
              if (!r7) { block = 145; continue; }
              r7 = r1[0];
              r7 = r7[1];
              r7 = r7.projections;
              if (typeof r7 === "object") { block = 172; continue; }
            case 145:
              handler = 585;
              r7 = r1[0];
              r8 = r7[1];
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 172:
              handler = 585;
              r7 = r1[0];
              r8 = {};
              r7 = r7[1];
              r20 = r7.projections;
              r21 = r8;
              r7 = H.spread(r21, r20);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 214:
              handler = 585;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 233:
              handler = 585;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 242:
              handler = 585;
              if (r3 === r5) { block = 330; continue; }
              if (r3 === r4) { block = 311; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r8 = r8.p;
              r9 = r8[2];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 311:
              handler = 585;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 330:
              handler = 585;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 339:
              handler = 585;
              r5 = 1;
              if (r3 === r5) { block = 576; continue; }
              if (r3 === r4) { block = 557; continue; }
              r7 = env.p;
              r1[1] = r7;
              r8 = H.scope(null);
              r1[0] = r8;
              r15 = void 0;
              r8[0] = r15;
              r8[1] = r15;
              r11 = r7.p;
              r10 = r11[2];
              r9 = r10.request;
              r12 = r11[2];
              r8 = r12.base;
              r7 = r7.p.p;
              r13 = r7[0];
              r7 = r7[1];
              r14 = r7[2];
              r14 = Reflect.apply(r13, r15, [r14]);
              r17 = r14.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r13, r15, [r7]);
              r7 = r7.PATH;
              r20 = r7.stats;
              r7 = globalThis;
              r14 = H.globalValue("encodeURIComponent");
              r13 = r11[0];
              r18 = Reflect.apply(r14, r15, [r13]);
              r7 = H.globalValue("HermesInternal");
              r14 = r7.concat;
              r19 = "?sessionId=";
              r22 = "";
              r21 = r17;
              r7 = Reflect.apply(r14, r22, [r21, r20, r19, r18]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {headers: null};
              r12 = r11[2];
              r11 = r12.headers;
              r11 = Reflect.apply(r11, r12, []);
              r7.headers = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 557:
              handler = 585;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 576:
              handler = 585;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 585:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 596:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 631; continue; }
              if (r3 === r4) { block = 619; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 619:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 631:
              handler = -1;
              throw r0;
            case 633:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r21 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r21);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make1795(void 0);
};
