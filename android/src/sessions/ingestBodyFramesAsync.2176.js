// Metro 2176 · ingestBodyFramesAsync
module.exports = function(H) {
  // F2177
  function make2177(env) {
    return H.capture(function module2176(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[3] = make15320(scope);
      const fn_ingestBodyFramesAsync = make15322(scope);
      scope[4] = fn_ingestBodyFramesAsync;
      scope[5] = make15323(scope);
      scope[6] = make15324(scope);
      scope[7] = make15325(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ingestBodyFrames = make15321(scope);
      exports.ingestBodyFramesAsync = fn_ingestBodyFramesAsync;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      return void 0;
    }, env);
  }

  // F15320 · parseEvent
  function make15320(env) {
    return H.capture(function parseEvent(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = arg1;
              r5 = void 0;
              r0 = void 0;
              if (!(typeof r6 === "string")) { block = 236; continue; }
              r1 = r6.length;
              r3 = 0;
              if (r1 === r3) { block = 236; continue; }
              handler = 230;
              r1 = globalThis;
              r4 = H.globalValue("JSON");
              r2 = r4.parse;
              r0 = Reflect.apply(r2, r4, [r6]);
              handler = -1;
              r2 = env;
              r4 = r2[0];
              r2 = r2[1];
              r2 = r2[2];
              r2 = Reflect.apply(r4, r5, [r2]);
              r4 = r2.isRecord;
              r2 = r0;
              r2 = Reflect.apply(r4, r5, [r2]);
              if (r2) { block = 88; continue; }
              r2 = null;
              return r2;
            case 88:
              handler = -1;
              r2 = r0;
              r2 = r2.type;
              if (!(typeof r2 === "string")) { block = 226; continue; }
              r2 = r0;
              r2 = r2.type;
              if (!r2) { block = 226; continue; }
              r2 = r0;
              r2 = r2.seq;
              if (!(typeof r2 === "number")) { block = 222; continue; }
              r5 = H.globalValue("Number");
              r4 = r5.isSafeInteger;
              r2 = r0;
              r2 = r2.seq;
              r2 = Reflect.apply(r4, r5, [r2]);
              if (!r2) { block = 222; continue; }
              r2 = r0;
              r2 = r2.seq;
              if (r2 < r3) { block = 222; continue; }
              r2 = r0;
              r2 = r2.time;
              if (!(typeof r2 === "number")) { block = 218; continue; }
              r3 = H.globalValue("Number");
              r2 = r3.isFinite;
              r1 = r0;
              r1 = r1.time;
              r1 = Reflect.apply(r2, r3, [r1]);
              if (!r1) { block = 218; continue; }
              return r0;
            case 218:
              handler = -1;
              r0 = null;
              return r0;
            case 222:
              handler = -1;
              r0 = null;
              return r0;
            case 226:
              handler = -1;
              r0 = null;
              return r0;
            case 230:
              handler = -1;
              r0 = caught;
              r0 = null;
              return r0;
            case 236:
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

  // F15321 · ingestBodyFrames
  function make15321(env) {
    return H.capture(function ingestBodyFrames(arg1, arg2, arg3) {
      const value = env[4];
      const value2 = value(arg1, arg2, arg3);
      const get_catch = value2.catch;
      const value3 = make25905(void 0);
      Reflect.apply(get_catch, value2, [value3]);
      return void 0;
    }, env);
  }

  // F15322 · ingestBodyFramesAsync
  function make15322(env) {
    return H.capture(function ingestBodyFramesAsync(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[5];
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

  // F15323 · _ingestBodyFramesAsync
  function make15323(env) {
    return H.capture(function _ingestBodyFramesAsync() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25906(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[5] = r2;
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

  // F15324 · ingestSession
  function make15324(env) {
    return H.capture(function ingestSession(arg1, arg2, arg3, arg4) {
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

  // F15325 · _ingestSession
  function make15325(env) {
    return H.capture(function _ingestSession() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25907(r4);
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

  // F25905
  function make25905(env) {
    return H.capture(function fn25905() {
      return void 0;
    }, env);
  }

  // F25906
  function make25906(env) {
    return H.capture(function fn25906(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[16] = 0;
      scope[17] = 0;
      scope[14] = 0;
      return H.generator(make33445(scope));
    }, env);
  }

  // F25907
  function make25907(env) {
    return H.capture(function fn25907(arg1, arg2, arg3, arg4) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[10] = 0;
      scope[11] = 0;
      scope[9] = 0;
      return H.generator(make33446(scope));
    }, env);
  }

  // F33445 · ?anon_0_
  function make33445(env) {
    return H.capture(function fn33445(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[17];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1374; continue; }
              r0 = arg2;
              r3 = arg1;
              r21 = r2;
              r7 = 3;
              r5 = 1;
              r20 = 5;
              r19 = 0;
              r18 = globalThis;
              r17 = 4;
              r16 = "iterator.next() did not return an object";
              r15 = void 0;
              r14 = Symbol;
              r13 = "iterator is not an object";
              r12 = env.p;
              r11 = "iterator.return() did not return an object";
              r10 = "return";
              r9 = "iterator.throw() did not return an object";
              r8 = "throw";
              if (r21 === r7) { block = 1340; continue; }
            case 92:
              handler = 1279;
              r2 = r4;
              r1[17] = r4;
              r21 = r1[16];
              if (r19 === r21) { block = 546; continue; }
              if (r5 === r21) { block = 526; continue; }
              if (r4 === r21) { block = 506; continue; }
              if (r7 === r21) { block = 422; continue; }
              if (r17 === r21) { block = 250; continue; }
              r30 = r1[12];
              r23 = r1[15];
              r6 = r23;
              r1[14] = r4;
              r29 = r8;
              r22 = H.method(r30, r29);
              if (r22 === r15) { block = 210; continue; }
              r21 = r1[12];
              r21 = Reflect.apply(r22, r21, [r23]);
              r30 = r21;
              r29 = r9;
              r22 = H.verify(r30, r29);
              r22 = r21.done;
              if (r22) { block = 201; continue; }
              r1[16] = r17;
              r2 = r5;
              r1[17] = r5;
              handler = -1;
              return r21;
            case 201:
              handler = 1279;
              r1[10] = r21;
              block = 1154; continue;
            case 210:
              handler = 1279;
              r30 = r1[12];
              r29 = r10;
              r22 = H.method(r30, r29);
              if (r22 === r15) { block = 240; continue; }
              r21 = r1[12];
              r30 = Reflect.apply(r22, r21, []);
              r29 = r11;
              r21 = H.verify(r30, r29);
            case 240:
              handler = 1279;
              r30 = "yield* delegate must have a .throw() method";
              r21 = H.invalid(r30);
            case 250:
              handler = 1279;
              r1[14] = r7;
              if (r3 === r5) { block = 413; continue; }
              r1[9] = r0;
              if (r3 === r4) { block = 281; continue; }
              r1[14] = r4;
              r23 = r0;
              block = 1106; continue;
            case 281:
              handler = 1279;
              r1[9] = r0;
              r1[14] = r4;
              r30 = r1[12];
              r29 = r10;
              r24 = H.method(r30, r29);
              if (r24 === r15) { block = 383; continue; }
              r22 = r1[12];
              r21 = r1[9];
              r21 = Reflect.apply(r24, r22, [r21]);
              r30 = r21;
              r29 = r11;
              r22 = H.verify(r30, r29);
              r22 = r21.done;
              if (r22) { block = 348; continue; }
              r1[16] = r17;
              r2 = r5;
              r1[17] = r5;
              handler = -1;
              return r21;
            case 348:
              handler = 1279;
              r22 = r21.value;
              r1[14] = r19;
              r21 = r1[5];
              H.close(r21, false);
              r2 = r7;
              r1[17] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r22;
              return r21;
            case 383:
              handler = 1279;
              r1[14] = r19;
              r21 = r1[5];
              H.close(r21, false);
              r2 = r7;
              r1[17] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 413:
              handler = 1279;
              r2 = r7;
              r1[17] = r7;
              throw r0;
            case 422:
              handler = 1279;
              if (r3 === r5) { block = 497; continue; }
              if (r3 === r4) { block = 478; continue; }
              r21 = r1[13];
              r21[6] = r0;
              r24 = r21[6];
              r22 = r24.reduce;
              r21 = make37249(r15);
              r22 = Reflect.apply(r22, r24, [r21, r19]);
              r2 = r7;
              r1[17] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r22;
              return r21;
            case 478:
              handler = 1279;
              r2 = r7;
              r1[17] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 497:
              handler = 1279;
              r2 = r7;
              r1[17] = r7;
              throw r0;
            case 506:
              handler = 1279;
              r21 = r1[15];
              r6 = r21;
              r1[14] = r19;
              r22 = r1[5];
              H.close(r22, true);
              throw r21;
            case 526:
              handler = 1279;
              r21 = r1[15];
              r6 = r21;
              r1[14] = r19;
              r22 = r1[3];
              H.close(r22, true);
              throw r21;
            case 546:
              handler = 1279;
              if (r3 === r5) { block = 1270; continue; }
              if (r3 === r4) { block = 1251; continue; }
              r24 = H.scope(r12);
              r1[13] = r24;
              r21 = r1[0];
              r24[0] = r21;
              r22 = r1[1];
              r21 = r1[2];
              r24[1] = r21;
              r24[2] = r15;
              r24[3] = r15;
              r24[4] = r15;
              r24[5] = r15;
              r24[6] = r15;
              r25 = H.globalValue("Array");
              r21 = r25.isArray;
              r21 = Reflect.apply(r21, r25, [r22]);
              if (!r21) { block = 1232; continue; }
              r21 = r22.length;
              if (r21 === r19) { block = 1232; continue; }
              r21 = H.globalValue("Map");
              r25 = void 0;
              r31 = r25;
              r21 = Reflect.construct(r21, []);
              r21 = H.isObject(r21) ? r21 : r25;
              r1[4] = r22;
              r25 = r22;
              r22 = H.begin(r25);
              r1[4] = r25;
              r1[3] = r22;
            case 684:
              handler = 1279;
              r25 = r1[4];
              r22 = r1[3];
              step = H.next(r22); if (step) { r26 = step.value; } else { r22 = r26 = void 0; };
              r1[3] = r22;
              if (r22 === r15) { block = 866; continue; }
              r1[14] = r5;
              if (!r26) { block = 857; continue; }
              r22 = r26.sessionId;
              if (!(typeof r22 === "string")) { block = 857; continue; }
              r22 = r26.sessionId;
              if (!r22) { block = 857; continue; }
              r22 = r26.seq;
              if (!(typeof r22 === "number")) { block = 848; continue; }
              r27 = H.globalValue("Number");
              r25 = r27.isSafeInteger;
              r22 = r26.seq;
              r22 = Reflect.apply(r25, r27, [r22]);
              if (!r22) { block = 848; continue; }
              r22 = r26.seq;
              if (r22 < r19) { block = 848; continue; }
              r25 = r21.get;
              r22 = r26.sessionId;
              r25 = Reflect.apply(r25, r21, [r22]);
              if (r25) { block = 829; continue; }
              r28 = r21.set;
              r27 = r26.sessionId;
              r22 = [];
              r22[0] = r26;
              r22 = Reflect.apply(r28, r21, [r27, r22]);
              block = 839; continue;
            case 829:
              handler = 1279;
              r22 = r25.push;
              r22 = Reflect.apply(r22, r25, [r26]);
            case 839:
              handler = 1279;
              r1[14] = r19;
              block = 684; continue;
            case 848:
              handler = 1279;
              r1[14] = r19;
              block = 684; continue;
            case 857:
              handler = 1279;
              r1[14] = r19;
              block = 684; continue;
            case 866:
              handler = 1279;
              r22 = [];
              r24[2] = r22;
              r22 = make37248(r24);
              r24[3] = r22;
              r1[6] = r21;
              r22 = r21;
              r21 = H.begin(r22);
              r1[6] = r22;
              r1[5] = r21;
            case 901:
              handler = 1279;
              r22 = r1[6];
              r21 = r1[5];
              step = H.next(r21); if (step) { r22 = step.value; } else { r21 = r22 = void 0; };
              r1[5] = r21;
              if (r21 === r15) { block = 1180; continue; }
              r1[14] = r4;
              r1[7] = r22;
              r21 = r22;
              r24 = H.begin(r21);
              r1[7] = r21;
              r1[8] = r15;
              r22 = r24;
              step = H.next(r22); if (step) { r21 = step.value; } else { r22 = r21 = void 0; };
              r26 = r22;
              r22 = r26 === r15;
              if (r22) { block = 967; continue; }
              r1[8] = r21;
            case 967:
              handler = 1279;
              r24 = r1[13];
              r21 = r1[8];
              r24[4] = r21;
              r1[8] = r15;
              r21 = r26;
              if (r22) { block = 1023; continue; }
              r25 = r1[7];
              r24 = r26;
              step = H.next(r24); if (step) { r26 = step.value; } else { r24 = r26 = void 0; };
              r25 = r24 === r15;
              r22 = r25;
              r21 = r24;
              if (r25) { block = 1023; continue; }
              r1[8] = r26;
              r22 = r25;
              r21 = r24;
            case 1023:
              handler = 1279;
              r25 = r1[13];
              r24 = r1[8];
              r25[5] = r24;
              if (r22) { block = 1041; continue; }
              H.close(r21, false);
            case 1041:
              handler = 1279;
              r21 = r1[13];
              r24 = r21[3];
              r22 = r21[4];
              r21 = r21[5];
              r22 = Reflect.apply(r24, r15, [r22, r21]);
              r21 = r14.iterator;
              r21 = r22[r21];
              r21 = Reflect.apply(r21, r22, []);
              r1[12] = r21;
              r30 = r21;
              r29 = r13;
              r22 = H.verify(r30, r29);
              r21 = r21.next;
              r1[11] = r21;
              r1[9] = r15;
              r23 = void 0;
            case 1106:
              handler = 1279;
              r22 = r1[11];
              r21 = r1[12];
              r21 = Reflect.apply(r22, r21, [r23]);
              r30 = r21;
              r29 = r16;
              r22 = H.verify(r30, r29);
              r1[10] = r21;
              r22 = r21.done;
              if (r22) { block = 1154; continue; }
              r1[16] = r17;
              r2 = r5;
              r1[17] = r5;
              handler = -1;
              return r21;
            case 1154:
              handler = 1279;
              r21 = r1[10];
              r21 = r21.value;
              r1[14] = r19;
              if (r21) { block = 1175; continue; }
              block = 901; continue;
            case 1175:
              handler = 1279;
              block = 901; continue;
            case 1180:
              handler = 1279;
              r21 = r1[13];
              r23 = H.globalValue("Promise");
              r22 = r23.all;
              r21 = r21[2];
              r22 = Reflect.apply(r22, r23, [r21]);
              r1[16] = r7;
              r2 = r5;
              r1[17] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 1232:
              handler = 1279;
              r2 = r7;
              r1[17] = r7;
              handler = -1;
              r21 = {value: 0, done: true};
              return r21;
            case 1251:
              handler = 1279;
              r2 = r7;
              r1[17] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 1270:
              handler = 1279;
              r2 = r7;
              r1[17] = r7;
              throw r0;
            case 1279:
              handler = -1;
              r21 = caught;
              r6 = r21;
              r1[15] = r21;
              r21 = r1[14];
              if (r19 === r21) { block = 1331; continue; }
              if (r5 === r21) { block = 1322; continue; }
              if (r4 === r21) { block = 1313; continue; }
              r1[16] = r20;
              block = 92; continue;
            case 1313:
              handler = -1;
              r1[16] = r4;
              block = 92; continue;
            case 1322:
              handler = -1;
              r1[16] = r5;
              block = 92; continue;
            case 1331:
              handler = -1;
              r2 = r7;
              r1[17] = r7;
              throw r6;
            case 1340:
              handler = -1;
              if (r3 === r5) { block = 1372; continue; }
              if (r3 === r4) { block = 1360; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1360:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1372:
              handler = -1;
              throw r0;
            case 1374:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[17] = r0;
              r30 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r30);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33446 · ?anon_0_
  function make33446(env) {
    return H.capture(function fn33446(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, step;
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
              if (r0 === r4) { block = 1825; continue; }
              r0 = arg2;
              r3 = arg1;
              r18 = r2;
              r7 = 3;
              r17 = 0;
              r16 = void 0;
              r5 = 1;
              r15 = env.p;
              r14 = "cache.load:bridge";
              r13 = 4;
              r11 = null;
              r10 = globalThis;
              r9 = "user";
              r8 = "user/message";
              if (r18 === r7) { block = 1791; continue; }
            case 72:
              handler = 1756;
              r2 = r4;
              r1[11] = r4;
              r18 = r1[10];
              if (r17 === r18) { block = 1450; continue; }
              if (r5 === r18) { block = 1341; continue; }
              if (r4 === r18) { block = 193; continue; }
              if (r7 === r18) { block = 173; continue; }
              if (r3 === r5) { block = 164; continue; }
              if (r3 === r4) { block = 145; continue; }
              r18 = r1[6];
              r18 = r18[9];
              r19 = r18.length;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r19;
              return r18;
            case 145:
              handler = 1756;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 164:
              handler = 1756;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 173:
              handler = 1756;
              r18 = r1[8];
              r6 = r18;
              r1[9] = r17;
              r19 = r1[4];
              H.close(r19, true);
              throw r18;
            case 193:
              handler = 1756;
              if (r3 === r5) { block = 1332; continue; }
              if (r3 === r4) { block = 1313; continue; }
              r18 = r1[6];
              r19 = r1[7];
              r18[6] = r0;
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[3];
              r19 = Reflect.apply(r20, r16, [r19]);
              r20 = r19.isConversationSessionArchived;
              r19 = r18[0];
              r18 = r18[1];
              r18 = Reflect.apply(r20, r16, [r19, r18]);
              if (r18) { block = 1294; continue; }
              r18 = r1[6];
              r19 = r1[7];
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[3];
              r19 = Reflect.apply(r20, r16, [r19]);
              r21 = r19.isConversationCacheGenerationCurrent;
              r20 = r18[0];
              r19 = r18[1];
              r18 = r18[4];
              r18 = Reflect.apply(r21, r16, [r20, r19, r18]);
              if (!r18) { block = 1294; continue; }
              r18 = r1[6];
              r19 = r18[5];
              if (r19 === r11) { block = 368; continue; }
              r18 = r18[5];
              if (!(r18 > r17)) { block = 368; continue; }
              r18 = r1[6];
              r18 = r18[6];
              if (r18) { block = 368; continue; }
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r18 = {value: 0, done: true};
              return r18;
            case 368:
              handler = 1756;
              r18 = r1[6];
              r19 = r18[6];
              if (r19) { block = 385; continue; }
              r19 = [];
              block = 394; continue;
            case 385:
              handler = 1756;
              r18 = r18[6];
              r19 = r18.items;
            case 394:
              handler = 1756;
              r18 = r1[6];
              r18[7] = r19;
              r19 = r18[5];
              if (!(r19 === r11)) { block = 448; continue; }
              r19 = r1[7];
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[6];
              r19 = Reflect.apply(r20, r16, [r19]);
              r20 = r19.messageWatermark;
              r19 = r18[7];
              r19 = Reflect.apply(r20, r16, [r19]);
              block = 452; continue;
            case 448:
              handler = 1756;
              r19 = r18[5];
            case 452:
              handler = 1756;
              r18 = r1[6];
              r18[8] = r19;
              r19 = [];
              r18[9] = r19;
              r26 = r18[2];
              r21 = [];
              r27 = r21;
              r25 = 0;
              r19 = H.append(r27, r26, r25);
              r20 = r21.sort;
              r19 = make37251(r16);
              r19 = Reflect.apply(r20, r21, [r19]);
              r18[10] = r19;
              r18 = r18[10];
              r1[5] = r18;
              r19 = r18;
              r18 = H.begin(r19);
              r1[5] = r19;
              r1[4] = r18;
            case 526:
              handler = 1756;
              r19 = r1[5];
              r18 = r1[4];
              step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
              r1[4] = r18;
              if (r18 === r16) { block = 916; continue; }
              r18 = r1[6];
              r1[9] = r5;
              r18[11] = r19;
              r19 = r18[11];
              r19 = r19.seq;
              r18 = r18[8];
              if (r19 <= r18) { block = 907; continue; }
              r18 = r1[6];
              r19 = r1[7];
              r20 = r19[3];
              r19 = r18[11];
              r19 = r19.deltaJson;
              r19 = Reflect.apply(r20, r16, [r19]);
              r18[12] = r19;
              r18 = r18[12];
              if (!r18) { block = 898; continue; }
              r18 = r1[6];
              r19 = r18[12];
              r19 = r19.seq;
              r18 = r18[8];
              if (r19 <= r18) { block = 898; continue; }
              r18 = r1[6];
              r18 = r18[12];
              r18 = r18.type;
              if (!(r18 === r8)) { block = 710; continue; }
              r18 = r1[6];
              r19 = r1[7];
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[6];
              r19 = Reflect.apply(r20, r16, [r19]);
              r19 = r19.userMessageOrigin;
              r18 = r18[12];
              r18 = Reflect.apply(r19, r16, [r18]);
              if (!(r18 === r9)) { block = 889; continue; }
            case 710:
              handler = 1756;
              r18 = r1[6];
              r19 = r1[7];
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[6];
              r19 = Reflect.apply(r20, r16, [r19]);
              r20 = r19.messageFromEvent;
              r19 = r18[12];
              r19 = Reflect.apply(r20, r16, [r19]);
              r18[13] = r19;
              r18 = r18[13];
              if (!r18) { block = 880; continue; }
              r18 = r1[6];
              r20 = H.globalValue("Number");
              r19 = r20.isSafeInteger;
              r18 = r18[13];
              r18 = r18.seq;
              r18 = Reflect.apply(r19, r20, [r18]);
              if (!r18) { block = 880; continue; }
              r18 = r1[6];
              r19 = r18[13];
              r19 = r19.seq;
              r18 = r18[8];
              if (r19 <= r18) { block = 880; continue; }
              r19 = r1[6];
              r21 = r19[9];
              r20 = r21.push;
              r18 = r19[13];
              r18 = Reflect.apply(r20, r21, [r18]);
              r22 = H.globalValue("Math");
              r21 = r22.max;
              r20 = r19[8];
              r18 = r19[13];
              r18 = r18.seq;
              r18 = Reflect.apply(r21, r22, [r20, r18]);
              r19[8] = r18;
              r1[9] = r17;
              block = 526; continue;
            case 880:
              handler = 1756;
              r1[9] = r17;
              block = 526; continue;
            case 889:
              handler = 1756;
              r1[9] = r17;
              block = 526; continue;
            case 898:
              handler = 1756;
              r1[9] = r17;
              block = 526; continue;
            case 907:
              handler = 1756;
              r1[9] = r17;
              block = 526; continue;
            case 916:
              handler = 1756;
              r18 = r1[6];
              r18 = r18[9];
              r18 = r18.length;
              if (r18 === r17) { block = 1275; continue; }
              r18 = r1[6];
              r20 = r1[7];
              r21 = r20[0];
              r19 = r20[1];
              r19 = r19[7];
              r19 = Reflect.apply(r21, r16, [r19]);
              r22 = r19.mergeIncrementalMessages;
              r21 = r18[7];
              r19 = r18[9];
              r19 = Reflect.apply(r22, r16, [r21, r19]);
              r18[14] = r19;
              r21 = r20[0];
              r19 = r20[1];
              r19 = r19[6];
              r19 = Reflect.apply(r21, r16, [r19]);
              r21 = r19.messageWatermark;
              r19 = r18[14];
              r19 = Reflect.apply(r21, r16, [r19]);
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[6];
              r20 = Reflect.apply(r21, r16, [r20]);
              r20 = r20.messageWatermark;
              r18 = r18[7];
              r18 = Reflect.apply(r20, r16, [r18]);
              if (r19 <= r18) { block = 1256; continue; }
              r18 = r1[6];
              r21 = r18[3];
              r19 = r21 == r11;
              r18 = void 0;
              if (r19) { block = 1101; continue; }
              r20 = r21.isOpen;
              r19 = r20 == r11;
              r18 = void 0;
              if (r19) { block = 1101; continue; }
              r19 = r1[6];
              r19 = r19[1];
              r18 = Reflect.apply(r20, r21, [r19]);
            case 1101:
              handler = 1756;
              if (r18) { block = 1237; continue; }
              r18 = r1[6];
              r19 = r1[7];
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[3];
              r19 = Reflect.apply(r20, r16, [r19]);
              r22 = r19.saveConversationCache;
              r21 = r18[0];
              r20 = r18[1];
              r19 = {items: null, hasMore: null};
              r23 = r18[14];
              r19.items = r23;
              r18 = r18[6];
              r23 = true;
              if (!r18) { block = 1183; continue; }
              r18 = r1[6];
              r18 = r18[6];
              r23 = r18.hasMore;
            case 1183:
              handler = 1756;
              r18 = r1[6];
              r19.hasMore = r23;
              r24 = r18[4];
              r28 = void 0;
              r27 = r21;
              r26 = r20;
              r25 = r19;
              r19 = Reflect.apply(r22, r28, [r27, r26, r25, r24]);
              r1[10] = r13;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 1237:
              handler = 1756;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r18 = {value: 0, done: true};
              return r18;
            case 1256:
              handler = 1756;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r18 = {value: 0, done: true};
              return r18;
            case 1275:
              handler = 1756;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r18 = {value: 0, done: true};
              return r18;
            case 1294:
              handler = 1756;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r18 = {value: 0, done: true};
              return r18;
            case 1313:
              handler = 1756;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 1332:
              handler = 1756;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 1341:
              handler = 1756;
              if (r3 === r5) { block = 1441; continue; }
              if (r3 === r4) { block = 1422; continue; }
              r18 = r1[6];
              r19 = r1[7];
              r18[5] = r0;
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[5];
              r19 = Reflect.apply(r20, r16, [r19]);
              r19 = r19.measureAsync;
              r18 = make37250(r18);
              r19 = Reflect.apply(r19, r16, [r14, r18]);
              r1[10] = r4;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 1422:
              handler = 1756;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 1441:
              handler = 1756;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 1450:
              handler = 1756;
              if (r3 === r5) { block = 1747; continue; }
              if (r3 === r4) { block = 1728; continue; }
              r1[7] = r15;
              r18 = H.scope(r15);
              r1[6] = r18;
              r20 = r1[0];
              r18[0] = r20;
              r19 = r1[1];
              r18[1] = r19;
              r21 = r1[2];
              r18[2] = r21;
              r21 = r1[3];
              r18[3] = r21;
              r18[4] = r16;
              r18[5] = r16;
              r18[6] = r16;
              r18[7] = r16;
              r18[8] = r16;
              r18[9] = r16;
              r18[10] = r16;
              r18[11] = r16;
              r18[12] = r16;
              r18[13] = r16;
              r18[14] = r16;
              r22 = r15[0];
              r21 = r15[1];
              r21 = r21[3];
              r21 = Reflect.apply(r22, r16, [r21]);
              r21 = r21.conversationCacheGeneration;
              r21 = Reflect.apply(r21, r16, [r20, r19]);
              r18[4] = r21;
              r22 = r15[0];
              r18 = r15[1];
              r18 = r18[3];
              r18 = Reflect.apply(r22, r16, [r18]);
              r18 = r18.isConversationSessionArchived;
              r18 = Reflect.apply(r18, r16, [r20, r19]);
              if (r18) { block = 1709; continue; }
              r22 = r15[0];
              r18 = r15[1];
              r18 = r18[3];
              r18 = Reflect.apply(r22, r16, [r18]);
              r18 = r18.isConversationCacheGenerationCurrent;
              r18 = Reflect.apply(r18, r16, [r20, r19, r21]);
              if (!r18) { block = 1709; continue; }
              r21 = r15[0];
              r18 = r15[1];
              r18 = r18[3];
              r18 = Reflect.apply(r21, r16, [r18]);
              r18 = r18.conversationCacheWatermark;
              r19 = Reflect.apply(r18, r16, [r20, r19]);
              r1[10] = r5;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 1709:
              handler = 1756;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r18 = {value: 0, done: true};
              return r18;
            case 1728:
              handler = 1756;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 1747:
              handler = 1756;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 1756:
              handler = -1;
              r18 = caught;
              r6 = r18;
              r1[8] = r18;
              r18 = r1[9];
              if (r17 === r18) { block = 1782; continue; }
              r1[10] = r7;
              block = 72; continue;
            case 1782:
              handler = -1;
              r2 = r7;
              r1[11] = r7;
              throw r6;
            case 1791:
              handler = -1;
              if (r3 === r5) { block = 1823; continue; }
              if (r3 === r4) { block = 1811; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1811:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1823:
              handler = -1;
              throw r0;
            case 1825:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[11] = r0;
              r27 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r27);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37248 · _loop
  function make37248(env) {
    return H.capture(function _loop(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = 0;
      return H.generator(make38515(scope));
    }, env);
  }

  // F37249
  function make37249(env) {
    return H.capture(function fn37249(arg1, arg2) {
      return arg1 + arg2;
    }, env);
  }

  // F37250
  function make37250(env) {
    return H.capture(function fn37250() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_loadConversationCache = value4.loadConversationCache;
      const value5 = env[0];
      const value6 = env[1];
      return get_loadConversationCache(value5, value6);
    }, env);
  }

  // F37251
  function make37251(env) {
    return H.capture(function fn37251(arg1, arg2) {
      const get_seq = arg1.seq;
      const get_seq2 = arg2.seq;
      return get_seq - get_seq2;
    }, env);
  }

  // F38515 · _loop
  function make38515(env) {
    return H.capture(function _loop(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[2];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 318; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 281; continue; }
              handler = 270;
              r2 = r4;
              r1[2] = r4;
              r5 = 1;
              if (r3 === r5) { block = 261; continue; }
              if (r3 === r4) { block = 242; continue; }
              r7 = env.p;
              r5 = H.scope(r7);
              r13 = r1[0];
              r5[0] = r13;
              r8 = r1[1];
              r5[1] = r8;
              r8 = r7.p;
              r14 = r8[0];
              r9 = r8[1];
              r8 = r9[3];
              r12 = void 0;
              r8 = Reflect.apply(r14, r12, [r8]);
              r8 = r8.isConversationSessionArchived;
              r11 = r7[0];
              r8 = Reflect.apply(r8, r12, [r11, r13]);
              if (r8) { block = 223; continue; }
              r8 = r9[4];
              r8 = Reflect.apply(r14, r12, [r8]);
              r8 = r8.beginBodyCacheWrite;
              r10 = Reflect.apply(r8, r12, [r11, r13]);
              r8 = r7[2];
              r7 = r8.push;
              r9 = r9[3];
              r9 = Reflect.apply(r14, r12, [r9]);
              r9 = r9.runConversationCacheTransaction;
              r5 = make39032(r5);
              r9 = Reflect.apply(r9, r12, [r11, r13, r5]);
              r5 = r9.finally;
              r5 = Reflect.apply(r5, r9, [r10]);
              r5 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 223:
              handler = 270;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: 1, done: true};
              return r5;
            case 242:
              handler = 270;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 261:
              handler = 270;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 270:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 281:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 316; continue; }
              if (r3 === r4) { block = 304; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 304:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 316:
              handler = -1;
              throw r0;
            case 318:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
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

  // F39032
  function make39032(env) {
    return H.capture(function fn39032() {
      const value = env.p.p;
      const value2 = value[6];
      const get_p = env.p;
      const value3 = get_p[0];
      const value4 = env[0];
      const value5 = env[1];
      const value6 = get_p[1];
      return value2(value3, value4, value5, value6);
    }, env);
  }

  return make2177(void 0);
};
