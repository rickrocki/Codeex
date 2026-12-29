// Metro 1877 · prefetchVadModel
module.exports = function(H) {
  // F1878
  function make1878(env) {
    return H.capture(function module1877(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[4] = make13140(scope);
      const fn_prefetchVadModel = make13142(scope);
      scope[5] = fn_prefetchVadModel;
      scope[6] = make13144(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.canUseVad = make13141(scope);
      exports.openVad = make13143(scope);
      exports.prefetchVadModel = fn_prefetchVadModel;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[3] = imported3;
      return void 0;
    }, env);
  }

  // F13140 · vadModule
  function make13140(env) {
    return H.capture(function vadModule() {
      var r0, r1, r2;
      r1 = env;
      r1 = r1[3];
      r1 = r1.NativeModules;
      r1 = r1.DSHVoiceOnDevice;
      if (r1) {
        r2 = r1.startVad;
        if (!(!(typeof r2 === "function"))) {
          r2 = r1.feedVad;
          if (!(!(typeof r2 === "function"))) {
            r2 = r1.stopVad;
            if (!(!(typeof r2 === "function"))) {
              return r1;
            }
          }
        }
      }
      r0 = null;
      return r0;
    }, env);
  }

  // F13141 · canUseVad
  function make13141(env) {
    return H.capture(function canUseVad() {
      var r0, r1, r2, r3;
      r1 = env;
      r1 = r1[3];
      r1 = r1.NativeModules;
      r2 = r1.DSHVoiceOnDevice;
      r0 = null;
      r1 = null;
      if (r2) {
        r3 = r2.startVad;
        r1 = null;
        if (!(!(typeof r3 === "function"))) {
          r3 = r2.feedVad;
          r1 = null;
          if (!(!(typeof r3 === "function"))) {
            r3 = r2.stopVad;
            r1 = null;
            if (!(!(typeof r3 === "function"))) {
              r1 = r2;
            }
          }
        }
      }
      r0 = r1 !== r0;
      return r0;
    }, env);
  }

  // F13142 · prefetchVadModel
  function make13142(env) {
    return H.capture(function prefetchVadModel() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = r1[3];
      r2 = r2.NativeModules;
      r3 = r2.DSHVoiceOnDevice;
      r0 = null;
      r2 = null;
      if (r3) {
        r4 = r3.startVad;
        r2 = null;
        if (!(!(typeof r4 === "function"))) {
          r4 = r3.feedVad;
          r2 = null;
          if (!(!(typeof r4 === "function"))) {
            r4 = r3.stopVad;
            r2 = null;
            if (!(!(typeof r4 === "function"))) {
              r2 = r3;
            }
          }
        }
      }
      if (!(!(r2 === r0))) {
        r0 = void 0;
        return r0;
      }
      r2 = r1[2];
      r2 = r2.default;
      r0 = void 0;
      r1 = make24206(r1);
      r1 = Reflect.apply(r2, r0, [r1]);
      r3 = Reflect.apply(r1, r0, []);
      r2 = r3.catch;
      r1 = make24207(r0);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r0;
    }, env);
  }

  // F13143 · openVad
  function make13143(env) {
    return H.capture(function openVad() {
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

  // F13144 · _openVad
  function make13144(env) {
    return H.capture(function _openVad() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24208(r4);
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

  // F24206
  function make24206(env) {
    return H.capture(function fn24206() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32611(scope));
    }, env);
  }

  // F24207
  function make24207(env) {
    return H.capture(function fn24207() {
      return void 0;
    }, env);
  }

  // F24208
  function make24208(env) {
    return H.capture(function fn24208() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      scope[2] = 0;
      return H.generator(make32612(scope));
    }, env);
  }

  // F32611 · ?anon_0_
  function make32611(env) {
    return H.capture(function fn32611() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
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
              if (r0 === r4) { block = 421; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 384; continue; }
              handler = 373;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 262; continue; }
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
              handler = 373;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 373;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 121:
              handler = 373;
              if (r3 === r5) { block = 253; continue; }
              if (r3 === r4) { block = 234; continue; }
              if (r0) { block = 215; continue; }
              r7 = r1[1];
              r9 = r7[0];
              r7 = r7[1];
              r8 = r7[3];
              r7 = void 0;
              r8 = Reflect.apply(r9, r7, [r8]);
              r9 = r8.ensureModelForType;
              r8 = "vad";
              r9 = Reflect.apply(r9, r7, [r8]);
              r8 = r9.catch;
              r7 = make36949(r7);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 215:
              handler = 373;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 234:
              handler = 373;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 253:
              handler = 373;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 262:
              handler = 373;
              r5 = 1;
              if (r3 === r5) { block = 364; continue; }
              if (r3 === r4) { block = 345; continue; }
              r7 = env.p;
              r1[1] = r7;
              r1[0] = r7;
              r8 = r7[0];
              r7 = r7[1];
              r7 = r7[3];
              r9 = void 0;
              r7 = Reflect.apply(r8, r9, [r7]);
              r8 = r7.resolveModelDir;
              r7 = "vad";
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 345:
              handler = 373;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 364:
              handler = 373;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 373:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 384:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 419; continue; }
              if (r3 === r4) { block = 407; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 407:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 419:
              handler = -1;
              throw r0;
            case 421:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r10 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r10);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32612 · ?anon_0_
  function make32612(env) {
    return H.capture(function fn32612() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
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
              if (r0 === r4) { block = 723; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r16 = 0;
              r15 = null;
              r14 = void 0;
              r13 = "vad";
              r12 = env.p;
              r11 = 4;
              r10 = "{}";
              r9 = 5;
              r8 = false;
              if (r6 === r7) { block = 689; continue; }
            case 69:
              handler = 648;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[3];
              if (r16 === r6) { block = 489; continue; }
              if (r5 === r6) { block = 366; continue; }
              if (r4 === r6) { block = 312; continue; }
              if (r7 === r6) { block = 293; continue; }
              if (r11 === r6) { block = 207; continue; }
              if (r3 === r5) { block = 198; continue; }
              if (r3 === r4) { block = 175; continue; }
              r1[2] = r16;
              r6 = r1[0];
              r6[2] = r8;
              r17 = {feed: null, stop: null};
              r18 = make36951(r6);
              r17.feed = r18;
              r6 = make36952(r6);
              r17.stop = r6;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r17;
              return r6;
            case 175:
              handler = 648;
              r1[2] = r16;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 198:
              handler = 648;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 207:
              handler = 648;
              if (r3 === r5) { block = 284; continue; }
              if (r3 === r4) { block = 261; continue; }
              r6 = r1[0];
              r17 = r6[0];
              r6 = r17.startVad;
              r17 = Reflect.apply(r6, r17, [r10]);
              r1[3] = r9;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r17;
              return r6;
            case 261:
              handler = 648;
              r1[2] = r16;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 284:
              handler = 648;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 293:
              handler = 648;
              r1[2] = r16;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 312:
              handler = 648;
              if (r3 === r5) { block = 357; continue; }
              if (r3 === r4) { block = 334; continue; }
              r6 = r1[0];
              r6[1] = r0;
              r1[2] = r16;
              block = 381; continue;
            case 334:
              handler = 648;
              r1[2] = r16;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 357:
              handler = 648;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 366:
              handler = 648;
              r17 = r1[0];
              r1[2] = r16;
              r17[1] = r15;
              r6 = r17;
            case 381:
              handler = 648;
              r17 = r6[1];
              r6 = r1[1];
              if (r17) { block = 415; continue; }
              r17 = r6[5];
              r17 = Reflect.apply(r17, r14, []);
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              return r17;
            case 415:
              handler = 648;
              r1[2] = r4;
              r17 = r6[0];
              r6 = r6[1];
              r6 = r6[3];
              r6 = Reflect.apply(r17, r14, [r6]);
              r6 = r6.loadOnDeviceModel;
              r18 = Reflect.apply(r6, r14, [r13]);
              r17 = r18.catch;
              r6 = make36950(r14);
              r17 = Reflect.apply(r17, r18, [r6]);
              r1[3] = r11;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r17;
              return r6;
            case 489:
              handler = 648;
              if (r3 === r5) { block = 639; continue; }
              if (r3 === r4) { block = 620; continue; }
              r1[1] = r12;
              r6 = H.scope(r12);
              r1[0] = r6;
              r6[0] = r14;
              r6[1] = r14;
              r6[2] = r14;
              r17 = r12[4];
              r17 = Reflect.apply(r17, r14, []);
              r6[0] = r17;
              if (r17) { block = 557; continue; }
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              return r17;
            case 557:
              handler = 648;
              r6[1] = r15;
              r1[2] = r5;
              r17 = r12[0];
              r6 = r12[1];
              r6 = r6[3];
              r6 = Reflect.apply(r17, r14, [r6]);
              r6 = r6.resolveModelDir;
              r17 = Reflect.apply(r6, r14, [r13]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r17;
              return r6;
            case 620:
              handler = 648;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 639:
              handler = 648;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 648:
              handler = -1;
              r6 = caught;
              r17 = r1[2];
              if (r16 === r17) { block = 680; continue; }
              if (r5 === r17) { block = 671; continue; }
              r1[3] = r7;
              block = 69; continue;
            case 671:
              handler = -1;
              r1[3] = r5;
              block = 69; continue;
            case 680:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 689:
              handler = -1;
              if (r3 === r5) { block = 721; continue; }
              if (r3 === r4) { block = 709; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 709:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 721:
              handler = -1;
              throw r0;
            case 723:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F36949
  function make36949(env) {
    return H.capture(function fn36949() {
      return null;
    }, env);
  }

  // F36950
  function make36950(env) {
    return H.capture(function fn36950() {
      return null;
    }, env);
  }

  // F36951 · feed
  function make36951(env) {
    return H.capture(function feed(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make38411(scope);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F36952 · stop
  function make36952(env) {
    return H.capture(function stop() {
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make38412(env);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F38411
  function make38411(env) {
    return H.capture(function fn38411() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[3] = 0;
      scope[2] = 0;
      return H.generator(make38958(scope));
    }, env);
  }

  // F38412
  function make38412(env) {
    return H.capture(function fn38412() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      return H.generator(make38959(scope));
    }, env);
  }

  // F38958 · ?anon_0_
  function make38958(env) {
    return H.capture(function fn38958() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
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
              if (r0 === r4) { block = 570; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = void 0;
              r11 = env.p;
              r10 = r11.p;
              r9 = true;
              r8 = null;
              if (r6 === r7) { block = 536; continue; }
            case 57:
              handler = 508;
              r2 = r4;
              r1[3] = r4;
              r6 = r1[1];
              if (r13 === r6) { block = 334; continue; }
              if (r5 === r6) { block = 301; continue; }
              if (r3 === r5) { block = 292; continue; }
              if (r3 === r4) { block = 269; continue; }
              r6 = r1[0];
              r6[0] = r0;
              r6 = r6[0];
              r14 = r6 == r8;
              r15 = void 0;
              if (r14) { block = 123; continue; }
              r15 = r6.speech;
            case 123:
              handler = 508;
              r14 = {speech: null, segmentEnded: null, ms: null};
              r6 = r1[0];
              r15 = r15 === r9;
              r14.speech = r15;
              r6 = r6[0];
              r16 = r6 == r8;
              r15 = void 0;
              if (r16) { block = 164; continue; }
              r15 = r6.segmentEnded;
            case 164:
              handler = 508;
              r6 = r1[0];
              r15 = r15 === r9;
              r14.segmentEnded = r15;
              r6 = r6[0];
              r16 = r6 == r8;
              r15 = void 0;
              if (r16) { block = 195; continue; }
              r15 = r6.ms;
            case 195:
              handler = 508;
              r6 = 0;
              if (!(typeof r15 === "number")) { block = 242; continue; }
              r15 = r1[0];
              r15 = r15[0];
              r15 = r15.ms;
              r15 = r15 > r13;
              r6 = 0;
              if (!r15) { block = 242; continue; }
              r15 = r1[0];
              r15 = r15[0];
              r6 = r15.ms;
            case 242:
              handler = 508;
              r14.ms = r6;
              r1[2] = r13;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r14;
              return r6;
            case 269:
              handler = 508;
              r1[2] = r13;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 292:
              handler = 508;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 301:
              handler = 508;
              r1[2] = r13;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r14 = {speech: false, segmentEnded: false, ms: 0};
              r6 = {value: null, done: true};
              r6.value = r14;
              return r6;
            case 334:
              handler = 508;
              if (r3 === r5) { block = 499; continue; }
              if (r3 === r4) { block = 480; continue; }
              r6 = H.scope(null);
              r1[0] = r6;
              r6[0] = r12;
              r6 = r10[2];
              if (r6) { block = 451; continue; }
              r1[2] = r5;
              r15 = r10[0];
              r14 = r15.feedVad;
              r6 = r11.p.p;
              r16 = r6[0];
              r6 = r6[1];
              r6 = r6[4];
              r6 = Reflect.apply(r16, r12, [r6]);
              r16 = r6.bytesToBase64;
              r6 = r11[0];
              r6 = Reflect.apply(r16, r12, [r6]);
              r14 = Reflect.apply(r14, r15, [r6]);
              r1[1] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r14;
              return r6;
            case 451:
              handler = 508;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r14 = {speech: false, segmentEnded: false, ms: 0};
              r6 = {value: null, done: true};
              r6.value = r14;
              return r6;
            case 480:
              handler = 508;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 499:
              handler = 508;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 508:
              handler = -1;
              r6 = caught;
              r14 = r1[2];
              if (r13 === r14) { block = 527; continue; }
              r1[1] = r5;
              block = 57; continue;
            case 527:
              handler = -1;
              r2 = r7;
              r1[3] = r7;
              throw r6;
            case 536:
              handler = -1;
              if (r3 === r5) { block = 568; continue; }
              if (r3 === r4) { block = 556; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 556:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 568:
              handler = -1;
              throw r0;
            case 570:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r17 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r17);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38959 · ?anon_0_
  function make38959(env) {
    return H.capture(function fn38959() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[0];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 294; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 257; continue; }
              handler = 246;
              r2 = r4;
              r1[0] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 246;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 246;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 114:
              handler = 246;
              r5 = 1;
              if (r3 === r5) { block = 237; continue; }
              if (r3 === r4) { block = 218; continue; }
              r7 = env.p;
              r8 = r7[2];
              if (r8) { block = 199; continue; }
              r8 = true;
              r7[2] = r8;
              r8 = r7[0];
              r7 = r8.stopVad;
              r9 = Reflect.apply(r7, r8, []);
              r8 = r9.catch;
              r7 = void 0;
              r7 = make39208(r7);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[1] = r5;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 199:
              handler = 246;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 218:
              handler = 246;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 237:
              handler = 246;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 246:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 257:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 292; continue; }
              if (r3 === r4) { block = 280; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 280:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 292:
              handler = -1;
              throw r0;
            case 294:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r10 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r10);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F39208
  function make39208(env) {
    return H.capture(function fn39208() {
      return void 0;
    }, env);
  }

  return make1878(void 0);
};
