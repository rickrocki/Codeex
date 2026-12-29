// Metro 2342 · cachedStatsOverview
module.exports = function(H) {
  // F2343
  function make2343(env) {
    return H.capture(function module2342(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[6] = make16312(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.cachedStatsOverview = make16310(scope);
      exports.loadStatsOverview = make16311(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      scope[3] = make16313(scope);
      const global_Map = H.globalValue("Map");
      const value5 = Reflect.construct(global_Map, []);
      const value6 = H.isObject(value5) ? value5 : void 0;
      scope[4] = value6;
      const value7 = ["today", "yesterday", "3d", "7d", "30d", "all"];
      scope[5] = value7;
      return void 0;
    }, env);
  }

  // F16310 · cachedStatsOverview
  function make16310(env) {
    return H.capture(function cachedStatsOverview(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[4];
      r2 = r3.get;
      r1 = arg1;
      r1 = Reflect.apply(r2, r3, [r1]);
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = null;
      }
      return r1;
    }, env);
  }

  // F16311 · loadStatsOverview
  function make16311(env) {
    return H.capture(function loadStatsOverview(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[6];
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

  // F16312 · _loadStatsOverview
  function make16312(env) {
    return H.capture(function _loadStatsOverview() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make26836(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[6] = r2;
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

  // F16313 · sourceText
  function make16313(env) {
    return H.capture(function sourceText(arg1, arg2) {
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

  // F26836
  function make26836(env) {
    return H.capture(function fn26836(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = arguments[2];
      scope[2] = value;
      scope[12] = 0;
      scope[13] = 0;
      scope[11] = 0;
      const value2 = H.generator(make33936(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F33936 · ?anon_0_
  function make33936(env) {
    return H.capture(function fn33936(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[13];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1365; continue; }
              r0 = arg2;
              r3 = arg1;
              r17 = r2;
              r7 = 3;
              r16 = 0;
              r15 = void 0;
              r5 = 1;
              r14 = env.p;
              r13 = "stats.error.noDevice";
              r12 = "no-device";
              r11 = "stats.error.offline";
              r10 = null;
              r9 = globalThis;
              r8 = "stats.error.unavailable";
              if (r17 === r7) { block = 1331; continue; }
            case 71:
              handler = 1296;
              r2 = r4;
              r1[13] = r4;
              r17 = r1[12];
              if (r16 === r17) { block = 1141; continue; }
              if (r5 === r17) { block = 779; continue; }
              if (r4 === r17) { block = 120; continue; }
              r17 = r1[10];
              r6 = r17;
              r1[11] = r16;
              r18 = r1[5];
              H.close(r18, true);
              throw r17;
            case 120:
              handler = 1296;
              if (r3 === r5) { block = 770; continue; }
              if (r3 === r4) { block = 751; continue; }
              r17 = r1[8];
              r19 = r17[7];
              r18 = r19.get;
              r17 = r17[1];
              r17 = Reflect.apply(r18, r19, [r17]);
              r1[4] = r17;
              if (!(r17 == r10)) { block = 172; continue; }
              r17 = [];
              r1[4] = r17;
            case 172:
              handler = 1296;
              r17 = r1[8];
              r18 = r1[4];
              r17[9] = r18;
              r17 = r17[9];
              r17 = r17.length;
              if (r17 === r16) { block = 657; continue; }
              r17 = r1[8];
              r18 = r1[9];
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[6];
              r18 = Reflect.apply(r19, r15, [r18]);
              r20 = r18.mergeOverviews;
              r21 = r17[9];
              r19 = r21.map;
              r18 = make37374(r15);
              r19 = Reflect.apply(r19, r21, [r18]);
              r22 = r17[9];
              r21 = r22.map;
              r18 = make37375(r15);
              r18 = Reflect.apply(r21, r22, [r18]);
              r18 = Reflect.apply(r20, r15, [r19, r18]);
              r17[10] = r18;
              r18 = r17[4];
              r19 = r18.length;
              r18 = r17[9];
              r18 = r18.length;
              r18 = r19 - r18;
              r17[11] = r18;
              r17 = r17[11];
              if (!(r17 === r16)) { block = 608; continue; }
              r18 = r1[8];
              r17 = r1[9];
              r21 = r17[4];
              r20 = r21.set;
              r19 = r18[1];
              r18 = r18[10];
              r18 = Reflect.apply(r20, r21, [r19, r18]);
              r17 = r17[5];
              r1[6] = r17;
              r18 = r17;
              r17 = H.begin(r18);
              r1[6] = r18;
              r1[5] = r17;
            case 369:
              handler = 1296;
              r18 = r1[6];
              r17 = r1[5];
              step = H.next(r17); if (step) { r18 = step.value; } else { r17 = r18 = void 0; };
              r1[5] = r17;
              if (r17 === r15) { block = 608; continue; }
              r17 = r1[8];
              r1[11] = r5;
              r17[12] = r18;
              r19 = r17[12];
              r18 = r17[1];
              if (r19 === r18) { block = 599; continue; }
              r19 = r17[7];
              r18 = r19.get;
              r17 = r17[12];
              r17 = Reflect.apply(r18, r19, [r17]);
              r1[7] = r17;
              if (!(r17 == r10)) { block = 453; continue; }
              r17 = [];
              r1[7] = r17;
            case 453:
              handler = 1296;
              r17 = r1[8];
              r18 = r1[7];
              r17[13] = r18;
              r18 = r17[13];
              r18 = r18.length;
              r17 = r17[4];
              r17 = r17.length;
              if (!(r18 === r17)) { block = 590; continue; }
              r17 = r1[8];
              r21 = r1[9];
              r20 = r21[4];
              r19 = r20.set;
              r18 = r17[12];
              r22 = r21[0];
              r21 = r21[1];
              r21 = r21[6];
              r21 = Reflect.apply(r22, r15, [r21]);
              r22 = r21.mergeOverviews;
              r24 = r17[13];
              r23 = r24.map;
              r21 = make37376(r15);
              r21 = Reflect.apply(r23, r24, [r21]);
              r24 = r17[13];
              r23 = r24.map;
              r17 = make37377(r15);
              r17 = Reflect.apply(r23, r24, [r17]);
              r17 = Reflect.apply(r22, r15, [r21, r17]);
              r17 = Reflect.apply(r19, r20, [r18, r17]);
              r1[11] = r16;
              block = 369; continue;
            case 590:
              handler = 1296;
              r1[11] = r16;
              block = 369; continue;
            case 599:
              handler = 1296;
              r1[11] = r16;
              block = 369; continue;
            case 608:
              handler = 1296;
              r17 = r1[8];
              r18 = {kind: "ready", overview: null, failedDevices: null};
              r19 = r17[10];
              r18.overview = r19;
              r17 = r17[11];
              r18.failedDevices = r17;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r18;
              return r17;
            case 657:
              handler = 1296;
              r17 = r1[8];
              r18 = r1[9];
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[7];
              r18 = Reflect.apply(r19, r15, [r18]);
              r19 = r18.errMsg;
              r18 = r17[5];
              r17 = r17[3];
              r17 = Reflect.apply(r19, r15, [r18, r17]);
              if (r17) { block = 718; continue; }
              r18 = r1[8];
              r18 = r18[3];
              r17 = Reflect.apply(r18, r15, [r8]);
            case 718:
              handler = 1296;
              r18 = {kind: "error", message: null};
              r18.message = r17;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r18;
              return r17;
            case 751:
              handler = 1296;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 770:
              handler = 1296;
              r2 = r7;
              r1[13] = r7;
              throw r0;
            case 779:
              handler = 1296;
              if (r3 === r5) { block = 1132; continue; }
              if (r3 === r4) { block = 1113; continue; }
              r17 = r1[8];
              r17 = r17[2];
              r17 = r17.text;
              r1[3] = r17;
              if (!(r17 == r10)) { block = 826; continue; }
              r17 = r1[9];
              r17 = r17[3];
              r1[3] = r17;
            case 826:
              handler = 1296;
              r17 = r1[8];
              r18 = r1[3];
              r17[3] = r18;
              r17 = r17[0];
              r17 = r17.length;
              if (r17 === r16) { block = 1053; continue; }
              r17 = r1[8];
              r20 = r17[0];
              r19 = r20.filter;
              r18 = make37371(r15);
              r18 = Reflect.apply(r19, r20, [r18]);
              r17[4] = r18;
              r17 = r17[4];
              r17 = r17.length;
              if (r17 === r16) { block = 1007; continue; }
              r17 = r1[8];
              r17[5] = r10;
              r17[6] = r16;
              r18 = H.globalValue("Map");
              r19 = void 0;
              r27 = r19;
              r18 = Reflect.construct(r18, []);
              r18 = H.isObject(r18) ? r18 : r19;
              r17[7] = r18;
              r18 = make37372(r17);
              r17[8] = r18;
              r19 = H.globalValue("Promise");
              r18 = r19.all;
              r21 = r17[4];
              r20 = r21.map;
              r17 = make37373(r17);
              r17 = Reflect.apply(r17, r15, []);
              r17 = Reflect.apply(r20, r21, [r17]);
              r18 = Reflect.apply(r18, r19, [r17]);
              r1[12] = r4;
              r2 = r5;
              r1[13] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 1007:
              handler = 1296;
              r17 = r1[8];
              r18 = {kind: "unavailable", reason: null, retryable: true};
              r17 = r17[3];
              r17 = Reflect.apply(r17, r15, [r11]);
              r18.reason = r17;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r18;
              return r17;
            case 1053:
              handler = 1296;
              r17 = r1[8];
              r18 = r1[9];
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[5];
              r18 = Reflect.apply(r19, r15, [r18]);
              r19 = r18.ApiError;
              r17 = r17[3];
              r25 = Reflect.apply(r17, r15, [r13]);
              r18 = void 0;
              r27 = r18;
              r26 = r12;
              r17 = Reflect.construct(r19, [r26, r25]);
              r17 = H.isObject(r17) ? r17 : r18;
              throw r17;
            case 1113:
              handler = 1296;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 1132:
              handler = 1296;
              r2 = r7;
              r1[13] = r7;
              throw r0;
            case 1141:
              handler = 1296;
              if (r3 === r5) { block = 1287; continue; }
              if (r3 === r4) { block = 1268; continue; }
              r1[9] = r14;
              r17 = H.scope(r14);
              r1[8] = r17;
              r17[2] = r15;
              r18 = r1[0];
              r17[0] = r18;
              r18 = r1[1];
              r17[1] = r18;
              r18 = r1[2];
              if (!(r18 === r15)) { block = 1197; continue; }
              r18 = {};
            case 1197:
              handler = 1296;
              r17[2] = r18;
              r17[3] = r15;
              r17[4] = r15;
              r17[5] = r15;
              r17[6] = r15;
              r17[7] = r15;
              r17[8] = r15;
              r17[9] = r15;
              r17[10] = r15;
              r17[11] = r15;
              r17[12] = r15;
              r17[13] = r15;
              r1[12] = r5;
              r2 = r5;
              r1[13] = r5;
              handler = -1;
              r17 = {value: void 0, done: false};
              return r17;
            case 1268:
              handler = 1296;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 1287:
              handler = 1296;
              r2 = r7;
              r1[13] = r7;
              throw r0;
            case 1296:
              handler = -1;
              r17 = caught;
              r6 = r17;
              r1[10] = r17;
              r17 = r1[11];
              if (r16 === r17) { block = 1322; continue; }
              r1[12] = r7;
              block = 71; continue;
            case 1322:
              handler = -1;
              r2 = r7;
              r1[13] = r7;
              throw r6;
            case 1331:
              handler = -1;
              if (r3 === r5) { block = 1363; continue; }
              if (r3 === r4) { block = 1351; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1351:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1363:
              handler = -1;
              throw r0;
            case 1365:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[13] = r0;
              r26 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r26);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37371
  function make37371(env) {
    return H.capture(function fn37371(arg1) {
      const get_online = arg1.online;
      return get_online !== false;
    }, env);
  }

  // F37372 · remember
  function make37372(env) {
    return H.capture(function remember(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r5 = arg2;
      if (r5) {
        if (!(!(typeof r5 === "object"))) {
          r7 = arg1;
          r1 = r5.range;
          if (!(!(r1 === r7))) {
            r1 = env;
            r4 = arg3;
            r3 = r1[7];
            r2 = r3.get;
            r3 = Reflect.apply(r2, r3, [r7]);
            if (!(r3)) {
              r6 = r1[7];
              r2 = r6.set;
              r8 = {overview: null, source: null};
              r8.overview = r5;
              r8.source = r4;
              r1 = [];
              r1[0] = r8;
              r1 = Reflect.apply(r2, r6, [r7, r1]);
            } else {
              r2 = r3.push;
              r1 = {overview: null, source: null};
              r1.overview = r5;
              r1.source = r4;
              r1 = Reflect.apply(r2, r3, [r1]);
            }
            r0 = void 0;
            return r0;
          }
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F37373
  function make37373(env) {
    return H.capture(function fn37373() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make38543(scope);
      const value3 = get_default(value2);
      scope[0] = value3;
      return make38544(scope);
    }, env);
  }

  // F37374
  function make37374(env) {
    return H.capture(function fn37374(arg1) {
      return arg1.overview;
    }, env);
  }

  // F37375
  function make37375(env) {
    return H.capture(function fn37375(arg1) {
      return arg1.source;
    }, env);
  }

  // F37376
  function make37376(env) {
    return H.capture(function fn37376(arg1) {
      return arg1.overview;
    }, env);
  }

  // F37377
  function make37377(env) {
    return H.capture(function fn37377(arg1) {
      return arg1.source;
    }, env);
  }

  // F38543
  function make38543(env) {
    return H.capture(function fn38543(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[8] = 0;
      scope[9] = 0;
      scope[7] = 0;
      return H.generator(make39045(scope));
    }, env);
  }

  // F38544
  function make38544(env) {
    return H.capture(function fn38544(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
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

  // F39045 · ?anon_0_
  function make39045(env) {
    return H.capture(function fn39045(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, step;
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
              if (r0 === r4) { block = 863; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r13 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = env.p;
              r10 = void 0;
              r9 = null;
              r8 = r11.p;
              if (r13 === r7) { block = 829; continue; }
            case 55:
              handler = 781;
              r2 = r4;
              r1[9] = r4;
              r13 = r1[8];
              if (r12 === r13) { block = 636; continue; }
              if (r5 === r13) { block = 155; continue; }
              if (r4 === r13) { block = 101; continue; }
              r13 = r1[6];
              r6 = r13;
              r1[7] = r12;
              r14 = r1[1];
              H.close(r14, true);
              throw r13;
            case 101:
              handler = 781;
              if (r3 === r5) { block = 146; continue; }
              if (r3 === r4) { block = 123; continue; }
              r13 = r1[4];
              r13[1] = r0;
              r1[7] = r12;
              block = 200; continue;
            case 123:
              handler = 781;
              r1[7] = r12;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 146:
              handler = 781;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 155:
              handler = 781;
              r14 = r1[4];
              r15 = r1[5];
              r16 = r1[6];
              r6 = r16;
              r1[7] = r12;
              r14[4] = r16;
              r15 = r15.p;
              r17 = r15[5];
              r13 = r14;
              if (!(r17 === r9)) { block = 200; continue; }
              r15[5] = r16;
              r13 = r14;
            case 200:
              handler = 781;
              r14 = r13[1];
              if (!r14) { block = 388; continue; }
              r14 = r1[5];
              r14 = r14.p;
              r17 = r14[8];
              r16 = r14[1];
              r14 = r13[1];
              r15 = r14.overview;
              r14 = r13[0];
              r14 = Reflect.apply(r17, r10, [r16, r15, r14]);
              r13 = r13[1];
              r13 = r13.ranges;
              if (!r13) { block = 388; continue; }
              r13 = r1[5];
              r13 = r13.p.p;
              r13 = r13[5];
              r1[2] = r13;
              r14 = r13;
              r13 = H.begin(r14);
              r1[2] = r14;
              r1[1] = r13;
            case 293:
              handler = 781;
              r14 = r1[2];
              r13 = r1[1];
              step = H.next(r13); if (step) { r15 = step.value; } else { r13 = r15 = void 0; };
              r1[1] = r13;
              if (r13 === r10) { block = 388; continue; }
              r13 = r1[4];
              r14 = r1[5];
              r1[7] = r4;
              r13[2] = r15;
              r16 = r13[2];
              r14 = r14.p;
              r15 = r14[1];
              if (r16 === r15) { block = 382; continue; }
              r16 = r14[8];
              r15 = r13[2];
              r14 = r13[1];
              r17 = r14.ranges;
              r14 = r13[2];
              r14 = r17[r14];
              r13 = r13[0];
              r13 = Reflect.apply(r16, r10, [r15, r14, r13]);
            case 382:
              handler = 781;
              r1[7] = r12;
              block = 293; continue;
            case 388:
              handler = 781;
              r13 = r1[5];
              r13 = r13.p;
              r14 = r13[6];
              r14 = r14 + r5;
              r13[6] = r14;
              r13 = r13[2];
              r13 = r13.onPartial;
              if (!r13) { block = 617; continue; }
              r13 = r1[5];
              r13 = r13.p;
              r14 = r13[6];
              r13 = r13[4];
              r13 = r13.length;
              if (!(r14 < r13)) { block = 617; continue; }
              r13 = r1[5];
              r13 = r13.p;
              r15 = r13[7];
              r14 = r15.get;
              r13 = r13[1];
              r13 = Reflect.apply(r14, r15, [r13]);
              r1[3] = r13;
              if (!(r13 == r9)) { block = 494; continue; }
              r13 = [];
              r1[3] = r13;
            case 494:
              handler = 781;
              r13 = r1[4];
              r14 = r1[3];
              r13[3] = r14;
              r13 = r13[3];
              r13 = r13.length;
              if (!(r13 > r12)) { block = 617; continue; }
              r13 = r1[4];
              r16 = r1[5];
              r14 = r16.p;
              r15 = r14[2];
              r14 = r15.onPartial;
              r16 = r16.p.p;
              r17 = r16[0];
              r16 = r16[1];
              r16 = r16[6];
              r16 = Reflect.apply(r17, r10, [r16]);
              r17 = r16.mergeOverviews;
              r19 = r13[3];
              r18 = r19.map;
              r16 = make39231(r10);
              r16 = Reflect.apply(r18, r19, [r16]);
              r19 = r13[3];
              r18 = r19.map;
              r13 = make39232(r10);
              r13 = Reflect.apply(r18, r19, [r13]);
              r13 = Reflect.apply(r17, r10, [r16, r13]);
              r13 = Reflect.apply(r14, r15, [r13]);
            case 617:
              handler = 781;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r13 = {value: void 0, done: true};
              return r13;
            case 636:
              handler = 781;
              if (r3 === r5) { block = 772; continue; }
              if (r3 === r4) { block = 753; continue; }
              r1[5] = r11;
              r14 = H.scope(null);
              r1[4] = r14;
              r13 = r1[0];
              r14[0] = r13;
              r14[2] = r10;
              r14[3] = r10;
              r14[1] = r9;
              r1[7] = r5;
              r16 = r13.api;
              r15 = r16.statsOverview;
              r14 = r8[1];
              r13 = {fresh: null};
              r17 = r8[2];
              r17 = r17.fresh;
              r13.fresh = r17;
              r14 = Reflect.apply(r15, r16, [r14, r13]);
              r1[8] = r4;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 753:
              handler = 781;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 772:
              handler = 781;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 781:
              handler = -1;
              r13 = caught;
              r6 = r13;
              r1[6] = r13;
              r13 = r1[7];
              if (r12 === r13) { block = 820; continue; }
              if (r5 === r13) { block = 811; continue; }
              r1[8] = r7;
              block = 55; continue;
            case 811:
              handler = -1;
              r1[8] = r5;
              block = 55; continue;
            case 820:
              handler = -1;
              r2 = r7;
              r1[9] = r7;
              throw r6;
            case 829:
              handler = -1;
              if (r3 === r5) { block = 861; continue; }
              if (r3 === r4) { block = 849; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 849:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 861:
              handler = -1;
              throw r0;
            case 863:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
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

  // F39231
  function make39231(env) {
    return H.capture(function fn39231(arg1) {
      return arg1.overview;
    }, env);
  }

  // F39232
  function make39232(env) {
    return H.capture(function fn39232(arg1) {
      return arg1.source;
    }, env);
  }

  return make2343(void 0);
};
