// Metro 2177 · getSettledLogModule
module.exports = function(H) {
  // F2178
  function make2178(env) {
    return H.capture(function module2177(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[4] = make15326(void 0);
      const fn_getSettledLogModule = make15327(scope);
      scope[5] = fn_getSettledLogModule;
      const fn_settledLogScope = make15328(scope);
      scope[6] = fn_settledLogScope;
      const fn_parseSettledLog = make15329(scope);
      scope[7] = fn_parseSettledLog;
      const fn_shouldBackfillSettledGap = make15330(void 0);
      scope[8] = fn_shouldBackfillSettledGap;
      scope[9] = make15331(scope);
      scope[10] = make15332(scope);
      scope[11] = make15334(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.getSettledLogModule = fn_getSettledLogModule;
      exports.mergeSettledLogsOnResume = make15333(scope);
      exports.parseSettledLog = fn_parseSettledLog;
      exports.settledLogScope = fn_settledLogScope;
      exports.shouldBackfillSettledGap = fn_shouldBackfillSettledGap;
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

  // F15326 · emptyResult
  function make15326(env) {
    return H.capture(function emptyResult() {
      return {available: false, drainedSessions: 0, frames: 0, accepted: 0, backfilledSessions: 0, failedSessions: 0};
    }, env);
  }

  // F15327 · getSettledLogModule
  function make15327(env) {
    return H.capture(function getSettledLogModule() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r3 = r2[3];
      r2 = r3.TurboModuleRegistry;
      r0 = null;
      r1 = r2 == r0;
      r4 = void 0;
      if (!(r1)) {
        r4 = r2.get;
      }
      r2 = null;
      if (!(!(typeof r4 === "function"))) {
        r6 = r3.TurboModuleRegistry;
        r5 = r6.get;
        r4 = "DSHSettledLog";
        r2 = Reflect.apply(r5, r6, [r4]);
      }
      r3 = r3.NativeModules;
      r3 = r3.DSHSettledLog;
      if (!(!(r2 == r0))) {
        r2 = r3;
      }
      if (r2) {
        r3 = r2.drain;
        if (!(!(typeof r3 === "function"))) {
          r3 = r2.clear;
          if (!(!(typeof r3 === "function"))) {
            return r2;
          }
        }
      }
      return r0;
    }, env);
  }

  // F15328 · settledLogScope
  function make15328(env) {
    return H.capture(function settledLogScope(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_identitySegment = value4.identitySegment;
      return get_identitySegment(arg1);
    }, env);
  }

  // F15329 · parseSettledLog
  function make15329(env) {
    return H.capture(function parseSettledLog(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = arg1;
              r2 = void 0;
              r1 = void 0;
              r3 = void 0;
              r10 = void 0;
              if (!(typeof r5 === "string")) { block = 439; continue; }
              r0 = r5.length;
              r9 = 0;
              if (r0 === r9) { block = 439; continue; }
              handler = 433;
              r8 = globalThis;
              r4 = H.globalValue("JSON");
              r0 = r4.parse;
              r1 = Reflect.apply(r0, r4, [r5]);
              handler = -1;
              r7 = env;
              r4 = r7[0];
              r0 = r7[1];
              r0 = r0[3];
              r0 = Reflect.apply(r4, r2, [r0]);
              r4 = r0.isRecord;
              r0 = r1;
              r0 = Reflect.apply(r4, r2, [r0]);
              if (!r0) { block = 116; continue; }
              r5 = H.globalValue("Array");
              r4 = r5.isArray;
              r0 = r1;
              r0 = r0.frames;
              r0 = Reflect.apply(r4, r5, [r0]);
              if (r0) { block = 120; continue; }
            case 116:
              handler = -1;
              r0 = null;
              return r0;
            case 120:
              handler = -1;
              r4 = [];
              r3 = false;
              r0 = r1;
              r5 = r0.frames;
              r0 = r5;
              r6 = H.begin(r0);
              r5 = true;
            case 143:
              handler = -1;
              r11 = r0;
              step = H.next(r6); if (step) { r12 = step.value; } else { r6 = r12 = void 0; };
              r11 = r6;
              if (r11 === r2) { block = 344; continue; }
              handler = 337;
              r10 = r12;
              r13 = r7[0];
              r11 = r7[1];
              r11 = r11[3];
              r11 = Reflect.apply(r13, r2, [r11]);
              r11 = r11.isRecord;
              r11 = Reflect.apply(r11, r2, [r12]);
              if (!r11) { block = 330; continue; }
              r11 = r10;
              r11 = r11.deltaJson;
              if (!(typeof r11 === "string")) { block = 330; continue; }
              r11 = r10;
              r11 = r11.seq;
              if (!(typeof r11 === "number")) { block = 330; continue; }
              r13 = H.globalValue("Number");
              r12 = r13.isSafeInteger;
              r11 = r10;
              r11 = r11.seq;
              r11 = Reflect.apply(r12, r13, [r11]);
              if (!r11) { block = 330; continue; }
              r11 = r10;
              r11 = r11.seq;
              if (r11 < r9) { block = 330; continue; }
              r12 = r4.push;
              r11 = {deltaJson: null, seq: null, gap: null};
              r13 = r10;
              r14 = r13.deltaJson;
              r11.deltaJson = r14;
              r14 = r13.seq;
              r11.seq = r14;
              r13 = r13.gap;
              r13 = r13 === r5;
              r11.gap = r13;
              r11 = Reflect.apply(r12, r4, [r11]);
              block = 143; continue;
            case 330:
              handler = 337;
              r3 = true;
              block = 143; continue;
            case 337:
              handler = -1;
              r0 = caught;
              H.close(r6, true);
              throw r0;
            case 344:
              handler = -1;
              r7 = make25908(r2);
              r0 = {frames: null, contiguous: null, watermark: null, dropped: null};
              r0.frames = r4;
              r6 = r1.contiguous;
              r6 = Reflect.apply(r7, r2, [r6]);
              r0.contiguous = r6;
              r6 = r1.watermark;
              r6 = Reflect.apply(r7, r2, [r6]);
              r0.watermark = r6;
              r1 = r1.dropped;
              r1 = r1 === r5;
              if (r1) { block = 409; continue; }
              r1 = r3;
            case 409:
              handler = -1;
              if (r1) { block = 427; continue; }
              r3 = r4.some;
              r2 = make25909(r2);
              r1 = Reflect.apply(r3, r4, [r2]);
            case 427:
              handler = -1;
              r0.dropped = r1;
              return r0;
            case 433:
              handler = -1;
              r0 = caught;
              r0 = null;
              return r0;
            case 439:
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

  // F15330 · shouldBackfillSettledGap
  function make15330(env) {
    return H.capture(function shouldBackfillSettledGap(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg1;
      r1 = r2.dropped;
      if (!(r1)) {
        r4 = r2.frames;
        r3 = r4.some;
        r0 = void 0;
        r2 = make25910(r0);
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F15331 · backfillFromContiguous
  function make15331(env) {
    return H.capture(function backfillFromContiguous(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[10];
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

  // F15332 · _backfillFromContiguous
  function make15332(env) {
    return H.capture(function _backfillFromContiguous() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25911(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[10] = r2;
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

  // F15333 · mergeSettledLogsOnResume
  function make15333(env) {
    return H.capture(function mergeSettledLogsOnResume(arg1) {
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

  // F15334 · _mergeSettledLogsOnResume
  function make15334(env) {
    return H.capture(function _mergeSettledLogsOnResume() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25912(r4);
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

  // F25908 · seqOrZero
  function make25908(env) {
    return H.capture(function seqOrZero(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arg1;
      r0 = 0;
      r2 = 0;
      if (!(!(typeof r3 === "number"))) {
        r4 = globalThis;
        r5 = H.globalValue("Number");
        r4 = r5.isSafeInteger;
        r4 = Reflect.apply(r4, r5, [r3]);
        r2 = 0;
        if (r4) {
          r1 = r3 >= r0;
          r2 = 0;
          if (r1) {
            r2 = r3;
          }
        }
      }
      return r2;
    }, env);
  }

  // F25909
  function make25909(env) {
    return H.capture(function fn25909(arg1) {
      return arg1.gap;
    }, env);
  }

  // F25910
  function make25910(env) {
    return H.capture(function fn25910(arg1) {
      return arg1.gap;
    }, env);
  }

  // F25911
  function make25911(env) {
    return H.capture(function fn25911(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[5] = 0;
      scope[6] = 0;
      return H.generator(make33447(scope));
    }, env);
  }

  // F25912
  function make25912(env) {
    return H.capture(function fn25912(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[10] = 0;
      scope[11] = 0;
      scope[8] = 0;
      return H.generator(make33448(scope));
    }, env);
  }

  // F33447 · ?anon_0_
  function make33447(env) {
    return H.capture(function fn33447(arg1, arg2, arg3) {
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
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 737; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 700; continue; }
              handler = 689;
              r2 = r4;
              r1[6] = r4;
              r7 = r1[5];
              r8 = 0;
              if (r8 === r7) { block = 400; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 689;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 689;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 121:
              handler = 689;
              if (r3 === r5) { block = 391; continue; }
              if (r3 === r4) { block = 372; continue; }
              r7 = r1[3];
              r9 = r1[4];
              r7[3] = r0;
              r10 = r9[0];
              r9 = r9[1];
              r9 = r9[4];
              r12 = void 0;
              r9 = Reflect.apply(r10, r12, [r9]);
              r11 = r9.isConversationCacheGenerationCurrent;
              r9 = r7[0];
              r10 = r9.session;
              r9 = r7[1];
              r7 = r7[2];
              r7 = Reflect.apply(r11, r12, [r10, r9, r7]);
              if (r7) { block = 218; continue; }
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 218:
              handler = 689;
              r7 = r1[3];
              r9 = globalThis;
              r10 = H.globalValue("Array");
              r9 = r10.isArray;
              r7 = r7[3];
              r7 = r7.items;
              r7 = Reflect.apply(r9, r10, [r7]);
              if (r7) { block = 258; continue; }
              r9 = [];
              block = 271; continue;
            case 258:
              handler = 689;
              r7 = r1[3];
              r7 = r7[3];
              r9 = r7.items;
            case 271:
              handler = 689;
              r7 = r1[3];
              r13 = r1[4];
              r7[4] = r9;
              r10 = r13[0];
              r9 = r13[1];
              r9 = r9[4];
              r9 = Reflect.apply(r10, r12, [r9]);
              r11 = r9.runConversationCacheTransaction;
              r9 = r7[0];
              r10 = r9.session;
              r9 = r7[1];
              r13 = r13[2];
              r13 = r13.default;
              r7 = make37252(r7);
              r7 = Reflect.apply(r13, r12, [r7]);
              r7 = Reflect.apply(r11, r12, [r10, r9, r7]);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 372:
              handler = 689;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 391:
              handler = 689;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 400:
              handler = 689;
              r5 = 1;
              if (r3 === r5) { block = 680; continue; }
              if (r3 === r4) { block = 661; continue; }
              r9 = env.p;
              r1[4] = r9;
              r10 = H.scope(r9);
              r1[3] = r10;
              r14 = r1[0];
              r10[0] = r14;
              r13 = r1[1];
              r10[1] = r13;
              r7 = r1[2];
              r12 = void 0;
              r10[2] = r12;
              r10[3] = r12;
              r10[4] = r12;
              r15 = r9[0];
              r11 = r9[1];
              r11 = r11[4];
              r11 = Reflect.apply(r15, r12, [r11]);
              r15 = r11.conversationCacheGeneration;
              r11 = r14.session;
              r15 = Reflect.apply(r15, r12, [r11, r13]);
              r10[2] = r15;
              r11 = r9[0];
              r10 = r9[1];
              r10 = r10[4];
              r10 = Reflect.apply(r11, r12, [r10]);
              r11 = r10.isConversationCacheGenerationCurrent;
              r10 = r14.session;
              r10 = Reflect.apply(r11, r12, [r10, r13, r15]);
              if (r10) { block = 564; continue; }
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r10 = {value: void 0, done: true};
              return r10;
            case 564:
              handler = 689;
              r11 = r14.messages;
              r10 = r9[0];
              r9 = r9[1];
              r9 = r9[5];
              r9 = Reflect.apply(r10, r12, [r9]);
              r10 = r9.SESSION_ACTIVITY_MESSAGE_LIMIT;
              r8 = r7 > r8;
              r9 = void 0;
              if (!r8) { block = 604; continue; }
              r9 = r7;
            case 604:
              handler = 689;
              r16 = "sync";
              r25 = r14;
              r24 = r13;
              r23 = void 0;
              r22 = r10;
              r21 = r9;
              r20 = void 0;
              r19 = false;
              r18 = false;
              r17 = false;
              r7 = Reflect.apply(r11, r25, [r24, r23, r22, r21, r20, r19, r18, r17, r16]);
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 661:
              handler = 689;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 680:
              handler = 689;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 689:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[6] = r6;
              throw r5;
            case 700:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 735; continue; }
              if (r3 === r4) { block = 723; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 723:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 735:
              handler = -1;
              throw r0;
            case 737:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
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

  // F33448 · ?anon_0_
  function make33448(env) {
    return H.capture(function fn33448(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, step;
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
              if (r0 === r4) { block = 901; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r19 = r2;
              r7 = 3;
              r5 = 1;
              r18 = 0;
              r17 = "iterator.next() did not return an object";
              r16 = void 0;
              r15 = Symbol;
              r14 = "iterator is not an object";
              r13 = true;
              r12 = env.p;
              r11 = "iterator.return() did not return an object";
              r10 = "return";
              r9 = "iterator.throw() did not return an object";
              r8 = "throw";
              if (r19 === r7) { block = 867; continue; }
            case 86:
              handler = 819;
              r2 = r4;
              r1[11] = r4;
              r19 = r1[10];
              if (r18 === r19) { block = 422; continue; }
              if (r5 === r19) { block = 402; continue; }
              if (r4 === r19) { block = 230; continue; }
              r25 = r1[6];
              r21 = r1[9];
              r6 = r21;
              r1[8] = r5;
              r24 = r8;
              r20 = H.method(r25, r24);
              if (r20 === r16) { block = 190; continue; }
              r19 = r1[6];
              r19 = Reflect.apply(r20, r19, [r21]);
              r25 = r19;
              r24 = r9;
              r20 = H.verify(r25, r24);
              r20 = r19.done;
              if (r20) { block = 181; continue; }
              r1[10] = r4;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              return r19;
            case 181:
              handler = 819;
              r1[4] = r19;
              block = 721; continue;
            case 190:
              handler = 819;
              r25 = r1[6];
              r24 = r10;
              r20 = H.method(r25, r24);
              if (r20 === r16) { block = 220; continue; }
              r19 = r1[6];
              r25 = Reflect.apply(r20, r19, []);
              r24 = r11;
              r19 = H.verify(r25, r24);
            case 220:
              handler = 819;
              r25 = "yield* delegate must have a .throw() method";
              r19 = H.invalid(r25);
            case 230:
              handler = 819;
              r1[8] = r4;
              if (r3 === r5) { block = 393; continue; }
              r1[3] = r0;
              if (r3 === r4) { block = 261; continue; }
              r1[8] = r5;
              r21 = r0;
              block = 673; continue;
            case 261:
              handler = 819;
              r1[3] = r0;
              r1[8] = r5;
              r25 = r1[6];
              r24 = r10;
              r22 = H.method(r25, r24);
              if (r22 === r16) { block = 363; continue; }
              r20 = r1[6];
              r19 = r1[3];
              r19 = Reflect.apply(r22, r20, [r19]);
              r25 = r19;
              r24 = r11;
              r20 = H.verify(r25, r24);
              r20 = r19.done;
              if (r20) { block = 328; continue; }
              r1[10] = r4;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              return r19;
            case 328:
              handler = 819;
              r20 = r19.value;
              r1[8] = r18;
              r19 = r1[1];
              H.close(r19, false);
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r20;
              return r19;
            case 363:
              handler = 819;
              r1[8] = r18;
              r19 = r1[1];
              H.close(r19, false);
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 393:
              handler = 819;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 402:
              handler = 819;
              r19 = r1[9];
              r6 = r19;
              r1[8] = r18;
              r20 = r1[1];
              H.close(r20, true);
              throw r19;
            case 422:
              handler = 819;
              if (r3 === r5) { block = 810; continue; }
              if (r3 === r4) { block = 791; continue; }
              r22 = H.scope(r12);
              r1[7] = r22;
              r19 = r1[0];
              r22[0] = r19;
              r22[1] = r16;
              r22[2] = r16;
              r22[3] = r16;
              r22[4] = r16;
              r22[5] = r16;
              r22[6] = r16;
              r20 = r12[4];
              r20 = Reflect.apply(r20, r16, []);
              r22[1] = r20;
              r23 = r12[5];
              r23 = Reflect.apply(r23, r16, []);
              r22[2] = r23;
              if (r23) { block = 525; continue; }
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r20;
              return r23;
            case 525:
              handler = 819;
              r20.available = r13;
              r23 = r12[6];
              r20 = r19.session;
              r20 = Reflect.apply(r23, r16, [r20]);
              r22[3] = r20;
              r20 = make37253(r22);
              r22[4] = r20;
              r19 = r19.sessionIds;
              r1[2] = r19;
              r20 = r19;
              r19 = H.begin(r20);
              r1[2] = r20;
              r1[1] = r19;
            case 582:
              handler = 819;
              r20 = r1[2];
              r19 = r1[1];
              step = H.next(r19); if (step) { r20 = step.value; } else { r19 = r20 = void 0; };
              r1[1] = r19;
              if (r19 === r16) { block = 764; continue; }
              r19 = r1[7];
              r1[8] = r5;
              r19[6] = r20;
              r20 = r19[4];
              r19 = r19[6];
              r20 = Reflect.apply(r20, r16, [r19]);
              r19 = r15.iterator;
              r19 = r20[r19];
              r19 = Reflect.apply(r19, r20, []);
              r1[6] = r19;
              r25 = r19;
              r24 = r14;
              r20 = H.verify(r25, r24);
              r19 = r19.next;
              r1[5] = r19;
              r1[3] = r16;
              r21 = void 0;
            case 673:
              handler = 819;
              r20 = r1[5];
              r19 = r1[6];
              r19 = Reflect.apply(r20, r19, [r21]);
              r25 = r19;
              r24 = r17;
              r20 = H.verify(r25, r24);
              r1[4] = r19;
              r20 = r19.done;
              if (r20) { block = 721; continue; }
              r1[10] = r4;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              return r19;
            case 721:
              handler = 819;
              r19 = r1[7];
              r20 = r1[4];
              r20 = r20.value;
              r19[5] = r20;
              r19 = r19[5];
              if (r19 === r18) { block = 755; continue; }
              r1[8] = r18;
              block = 582; continue;
            case 755:
              handler = 819;
              r1[8] = r18;
              block = 582; continue;
            case 764:
              handler = 819;
              r19 = r1[7];
              r20 = r19[1];
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r20;
              return r19;
            case 791:
              handler = 819;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 810:
              handler = 819;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 819:
              handler = -1;
              r19 = caught;
              r6 = r19;
              r1[9] = r19;
              r19 = r1[8];
              if (r18 === r19) { block = 858; continue; }
              if (r5 === r19) { block = 849; continue; }
              r1[10] = r7;
              block = 86; continue;
            case 849:
              handler = -1;
              r1[10] = r5;
              block = 86; continue;
            case 858:
              handler = -1;
              r2 = r7;
              r1[11] = r7;
              throw r6;
            case 867:
              handler = -1;
              if (r3 === r5) { block = 899; continue; }
              if (r3 === r4) { block = 887; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 887:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 899:
              handler = -1;
              throw r0;
            case 901:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[11] = r0;
              r25 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r25);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37252
  function make37252(env) {
    return H.capture(function fn37252() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make38516(scope));
    }, env);
  }

  // F37253 · _loop
  function make37253(env) {
    return H.capture(function _loop(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make38517(scope));
    }, env);
  }

  // F38516 · ?anon_0_
  function make38516(env) {
    return H.capture(function fn38516() {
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
              if (r0 === r4) { block = 851; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 814; continue; }
              handler = 803;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 582; continue; }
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
              handler = 803;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 803;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 121:
              handler = 803;
              if (r3 === r5) { block = 573; continue; }
              if (r3 === r4) { block = 554; continue; }
              r8 = r1[0];
              r7 = r1[1];
              r8[0] = r0;
              r8 = r7.p;
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[4];
              r12 = void 0;
              r8 = Reflect.apply(r9, r12, [r8]);
              r10 = r8.isConversationCacheGenerationCurrent;
              r8 = r7[0];
              r9 = r8.session;
              r8 = r7[1];
              r7 = r7[2];
              r7 = Reflect.apply(r10, r12, [r9, r8, r7]);
              if (r7) { block = 222; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 222:
              handler = 803;
              r7 = r1[0];
              r8 = r7[0];
              if (r8) { block = 239; continue; }
              r9 = [];
              block = 248; continue;
            case 239:
              handler = 803;
              r7 = r7[0];
              r9 = r7.items;
            case 248:
              handler = 803;
              r7 = r1[0];
              r8 = r1[1];
              r7[1] = r9;
              r9 = globalThis;
              r11 = H.globalValue("Set");
              r13 = r7[1];
              r10 = r13.map;
              r9 = make39034(r12);
              r18 = Reflect.apply(r10, r13, [r9]);
              r10 = void 0;
              r19 = r10;
              r9 = Reflect.construct(r11, [r18]);
              r9 = H.isObject(r9) ? r9 : r10;
              r7[2] = r9;
              r9 = r8[4];
              r8 = r9.every;
              r7 = make39035(r7);
              r7 = Reflect.apply(r8, r9, [r7]);
              if (r7) { block = 535; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r9 = r8.p;
              r11 = r9[0];
              r10 = r9[1];
              r10 = r10[5];
              r10 = Reflect.apply(r11, r12, [r10]);
              r13 = r10.mergeIncrementalMessages;
              r11 = r7[1];
              r10 = r8[4];
              r10 = Reflect.apply(r13, r12, [r11, r10]);
              r7[3] = r10;
              r10 = r9[0];
              r9 = r9[1];
              r9 = r9[4];
              r9 = Reflect.apply(r10, r12, [r9]);
              r11 = r9.saveConversationCache;
              r9 = r8[0];
              r10 = r9.session;
              r9 = r8[1];
              r8 = {items: null, hasMore: null};
              r13 = r7[3];
              r8.items = r13;
              r7 = r7[0];
              r13 = false;
              if (!r7) { block = 458; continue; }
              r7 = r1[0];
              r7 = r7[0];
              r13 = r7.hasMore;
            case 458:
              handler = 803;
              if (r13) { block = 481; continue; }
              r7 = r1[1];
              r7 = r7[3];
              r14 = r7.hasMore;
              r7 = true;
              r13 = r14 === r7;
            case 481:
              handler = 803;
              r7 = r1[1];
              r8.hasMore = r13;
              r15 = r7[2];
              r19 = void 0;
              r18 = r10;
              r17 = r9;
              r16 = r8;
              r7 = Reflect.apply(r11, r19, [r18, r17, r16, r15]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 535:
              handler = 803;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 554:
              handler = 803;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 573:
              handler = 803;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 582:
              handler = 803;
              r5 = 1;
              if (r3 === r5) { block = 794; continue; }
              if (r3 === r4) { block = 775; continue; }
              r7 = env.p;
              r1[1] = r7;
              r8 = H.scope(r7);
              r1[0] = r8;
              r10 = void 0;
              r8[0] = r10;
              r8[1] = r10;
              r8[2] = r10;
              r8[3] = r10;
              r8 = r7.p;
              r11 = r8[0];
              r9 = r8[1];
              r9 = r9[4];
              r9 = Reflect.apply(r11, r10, [r9]);
              r13 = r9.isConversationCacheGenerationCurrent;
              r9 = r7[0];
              r12 = r9.session;
              r11 = r7[1];
              r9 = r7[2];
              r9 = Reflect.apply(r13, r10, [r12, r11, r9]);
              if (r9) { block = 708; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r9 = {value: void 0, done: true};
              return r9;
            case 708:
              handler = 803;
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[6];
              r8 = Reflect.apply(r9, r10, [r8]);
              r9 = r8.measureAsync;
              r8 = "cache.load:settled";
              r7 = make39033(r7);
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 775:
              handler = 803;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 794:
              handler = 803;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 803:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 814:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 849; continue; }
              if (r3 === r4) { block = 837; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 837:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 849:
              handler = -1;
              throw r0;
            case 851:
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

  // F38517 · _loop
  function make38517(env) {
    return H.capture(function _loop(arg1) {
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
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1154; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r15 = 6;
              r14 = 0;
              r13 = env.p;
              r12 = void 0;
              r11 = 4;
              r10 = 5;
              r9 = true;
              r8 = false;
              if (r6 === r7) { block = 1120; continue; }
            case 62:
              handler = 1066;
              r2 = r4;
              r1[7] = r4;
              r6 = r1[6];
              if (r14 === r6) { block = 862; continue; }
              if (r5 === r6) { block = 815; continue; }
              if (r4 === r6) { block = 291; continue; }
              if (r7 === r6) { block = 250; continue; }
              if (r11 === r6) { block = 187; continue; }
              if (r10 === r6) { block = 118; continue; }
              r1[5] = r14;
              block = 568; continue;
            case 118:
              handler = 1066;
              if (r3 === r5) { block = 178; continue; }
              if (r3 === r4) { block = 155; continue; }
              r6 = r1[4];
              r16 = r6[1];
              r6 = r16.backfilledSessions;
              r6 = r6 + r5;
              r16.backfilledSessions = r6;
              block = 517; continue;
            case 155:
              handler = 1066;
              r1[5] = r14;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 178:
              handler = 1066;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 187:
              handler = 1066;
              if (r3 === r5) { block = 241; continue; }
              if (r3 === r4) { block = 218; continue; }
              r6 = r1[1];
              r16 = r1[2];
              r6 = r6 + r0;
              r16.accepted = r6;
              block = 489; continue;
            case 218:
              handler = 1066;
              r1[5] = r14;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 241:
              handler = 1066;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 250:
              handler = 1066;
              r16 = r1[3];
              r6 = r1[4];
              r1[5] = r14;
              r16[3] = r8;
              r16 = r6[1];
              r6 = r16.failedSessions;
              r6 = r6 + r5;
              r16.failedSessions = r6;
              block = 521; continue;
            case 291:
              handler = 1066;
              if (r3 === r5) { block = 806; continue; }
              if (r3 === r4) { block = 783; continue; }
              r6 = r1[3];
              r6[1] = r0;
              r1[5] = r14;
              r16 = r1[4];
              r16 = r16.p;
              r17 = r16[7];
              r16 = r6[1];
              r16 = Reflect.apply(r17, r12, [r16]);
              r6[2] = r16;
              r6 = r6[2];
              if (r6) { block = 392; continue; }
              r6 = r1[4];
              r16 = r6[1];
              r6 = r16.failedSessions;
              r6 = r6 + r5;
              r16.failedSessions = r6;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: 0, done: true};
              return r6;
            case 392:
              handler = 1066;
              r6 = r1[3];
              r16 = r1[4];
              r18 = r16[1];
              r17 = r18.drainedSessions;
              r17 = r17 + r5;
              r18.drainedSessions = r17;
              r17 = r16[1];
              r18 = r17.frames;
              r16 = r6[2];
              r16 = r16.frames;
              r16 = r16.length;
              r16 = r18 + r16;
              r17.frames = r16;
              r6[3] = r9;
              r6 = r1[3];
              r1[5] = r4;
              r6 = r6[2];
              r6 = r6.frames;
              r6 = r6.length;
              if (r6 > r14) { block = 655; continue; }
            case 489:
              handler = 1066;
              r6 = r1[3];
              r16 = r1[4];
              r16 = r16.p;
              r16 = r16[8];
              r6 = r6[2];
              r6 = Reflect.apply(r16, r12, [r6]);
              if (r6) { block = 587; continue; }
            case 517:
              handler = 1066;
              r1[5] = r14;
            case 521:
              handler = 1066;
              r6 = r1[3];
              r16 = r6[3];
              if (!r16) { block = 568; continue; }
              r16 = r1[4];
              r1[5] = r7;
              r18 = r16[2];
              r17 = r18.clear;
              r16 = r16[3];
              r6 = r6[0];
              r6 = Reflect.apply(r17, r18, [r16, r6]);
              r1[5] = r14;
            case 568:
              handler = 1066;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 587:
              handler = 1066;
              r6 = r1[3];
              r16 = r1[4];
              r17 = r16.p;
              r18 = r17[9];
              r17 = r16[0];
              r16 = r6[0];
              r6 = r6[2];
              r6 = r6.contiguous;
              r16 = Reflect.apply(r18, r12, [r17, r16, r6]);
              r1[6] = r10;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r16;
              return r6;
            case 655:
              handler = 1066;
              r6 = r1[3];
              r16 = r1[4];
              r17 = r6[2];
              r19 = r17.frames;
              r18 = r19.map;
              r17 = make39036(r6);
              r17 = Reflect.apply(r18, r19, [r17]);
              r6[4] = r17;
              r17 = r16[1];
              r1[2] = r17;
              r17 = r17.accepted;
              r1[1] = r17;
              r17 = r16.p;
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[7];
              r17 = Reflect.apply(r18, r12, [r17]);
              r17 = r17.ingestBodyFramesAsync;
              r16 = r16[0];
              r16 = r16.session;
              r6 = r6[4];
              r16 = Reflect.apply(r17, r12, [r16, r6]);
              r1[6] = r11;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r16;
              return r6;
            case 783:
              handler = 1066;
              r1[5] = r14;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 806:
              handler = 1066;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 815:
              handler = 1066;
              r6 = r1[4];
              r1[5] = r14;
              r16 = r6[1];
              r6 = r16.failedSessions;
              r6 = r6 + r5;
              r16.failedSessions = r6;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: 0, done: true};
              return r6;
            case 862:
              handler = 1066;
              if (r3 === r5) { block = 1057; continue; }
              if (r3 === r4) { block = 1038; continue; }
              r1[4] = r13;
              r6 = H.scope(null);
              r1[3] = r6;
              r18 = r1[0];
              r6[0] = r18;
              r6[1] = r12;
              r6[2] = r12;
              r6[3] = r12;
              r6[4] = r12;
              if (!(typeof r18 === "string")) { block = 1019; continue; }
              r6 = r18.length;
              if (r6 === r14) { block = 1019; continue; }
              r16 = r13[0];
              r6 = r16.isArchived;
              r6 = Reflect.apply(r6, r16, [r18]);
              if (r6) { block = 1000; continue; }
              r1[5] = r5;
              r17 = r13[2];
              r16 = r17.drain;
              r6 = r13[3];
              r16 = Reflect.apply(r16, r17, [r6, r18]);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r16;
              return r6;
            case 1000:
              handler = 1066;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: 0, done: true};
              return r6;
            case 1019:
              handler = 1066;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: 0, done: true};
              return r6;
            case 1038:
              handler = 1066;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 1057:
              handler = 1066;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 1066:
              handler = -1;
              r6 = caught;
              r16 = r1[5];
              if (r14 === r16) { block = 1111; continue; }
              if (r5 === r16) { block = 1102; continue; }
              if (r4 === r16) { block = 1093; continue; }
              r1[6] = r15;
              block = 62; continue;
            case 1093:
              handler = -1;
              r1[6] = r7;
              block = 62; continue;
            case 1102:
              handler = -1;
              r1[6] = r5;
              block = 62; continue;
            case 1111:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 1120:
              handler = -1;
              if (r3 === r5) { block = 1152; continue; }
              if (r3 === r4) { block = 1140; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1140:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1152:
              handler = -1;
              throw r0;
            case 1154:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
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

  // F39033
  function make39033(env) {
    return H.capture(function fn39033() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_loadConversationCache = value4.loadConversationCache;
      const value5 = env[0];
      const get_session = value5.session;
      const value6 = env[1];
      return get_loadConversationCache(get_session, value6);
    }, env);
  }

  // F39034
  function make39034(env) {
    return H.capture(function fn39034(arg1) {
      return arg1.id;
    }, env);
  }

  // F39035
  function make39035(env) {
    return H.capture(function fn39035(arg1) {
      const value = env[2];
      const get_has = value.has;
      const get_id = arg1.id;
      return Reflect.apply(get_has, value, [get_id]);
    }, env);
  }

  // F39036
  function make39036(env) {
    return H.capture(function fn39036(arg1) {
      const value = {sessionId: null, seq: null, deltaJson: null};
      const value2 = env[0];
      value.sessionId = value2;
      const get_seq = arg1.seq;
      value.seq = get_seq;
      const get_deltaJson = arg1.deltaJson;
      value.deltaJson = get_deltaJson;
      return value;
    }, env);
  }

  return make2178(void 0);
};
