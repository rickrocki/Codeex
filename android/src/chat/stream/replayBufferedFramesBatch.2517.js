// Metro 2517 · replayBufferedFramesBatch
module.exports = function(H) {
  // F2518
  function make2518(env) {
    return H.capture(function module2517(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_replayBufferedFramesBatch = make17226(scope);
      scope[4] = fn_replayBufferedFramesBatch;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.FRAME_REPLAY_CHUNK = void 0;
      exports.FRAME_REPLAY_THRESHOLD = void 0;
      exports.replayBufferedFrames = make17227(scope);
      exports.replayBufferedFramesBatch = fn_replayBufferedFramesBatch;
      exports.FRAME_REPLAY_CHUNK = 24;
      scope[2] = 24;
      exports.FRAME_REPLAY_THRESHOLD = 48;
      scope[3] = 48;
      return void 0;
    }, env);
  }

  // F17226 · replayBufferedFramesBatch
  function make17226(env) {
    return H.capture(function replayBufferedFramesBatch(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r13 = env;
              r12 = arg3;
              r11 = arguments[3];
              r4 = void 0;
              if (!(r11 === r4)) { block = 19; continue; }
              r11 = r13[2];
            case 19:
              handler = -1;
              r2 = H.scope(null);
              r3 = arg1;
              r0 = arg2;
              r2[0] = r4;
              r9 = void 0;
              r1 = 0;
              r10 = 0;
              r5 = globalThis;
              r5 = H.globalValue("Set");
              r6 = void 0;
              r20 = r6;
              r5 = Reflect.construct(r5, []);
              r5 = H.isObject(r5) ? r5 : r6;
              r2[0] = r5;
              r8 = [];
              r19 = r8;
              r18 = r3;
              r17 = 0;
              r6 = H.append(r19, r18, r17);
              r7 = r8.sort;
              r6 = make27682(r4);
              r6 = Reflect.apply(r7, r8, [r6]);
              r8 = r6;
              r7 = H.begin(r8);
              r6 = 1;
            case 108:
              handler = -1;
              r14 = r8;
              step = H.next(r7); if (step) { r14 = step.value; } else { r7 = r14 = void 0; };
              r15 = r7;
              if (r15 === r4) { block = 246; continue; }
              handler = 239;
              r9 = r14;
              r14 = r10;
              if (r14 >= r11) { block = 231; continue; }
              r15 = r5.add;
              r14 = r9;
              r15 = Reflect.apply(r15, r5, [r14]);
              r16 = r13[0];
              r15 = r13[1];
              r15 = r15[0];
              r15 = Reflect.apply(r16, r4, [r15]);
              r16 = r15.shouldApplyLiveFrame;
              r15 = r14.seq;
              r14 = r0;
              r14 = Reflect.apply(r16, r4, [r15, r14]);
              if (r14) { block = 190; continue; }
              block = 108; continue;
            case 190:
              handler = 239;
              r14 = r9;
              r14 = r14.seq;
              if (!(typeof r14 === "number")) { block = 214; continue; }
              r14 = r9;
              r0 = r14.seq;
            case 214:
              handler = 239;
              r14 = r9;
              r14 = Reflect.apply(r12, r4, [r14]);
              r14 = r10;
              r10 = r14 + r6;
              block = 108; continue;
            case 231:
              handler = -1;
              r6 = r7;
              H.close(r6, false);
              block = 246; continue;
            case 239:
              handler = -1;
              r6 = caught;
              H.close(r7, true);
              throw r6;
            case 246:
              handler = -1;
              r5 = r5.size;
              if (!(r5 > r1)) { block = 315; continue; }
              r5 = r3.filter;
              r2 = make27683(r2);
              r5 = Reflect.apply(r5, r3, [r2]);
              r3.length = r1;
              r1 = r5;
              r2 = H.begin(r1);
            case 282:
              handler = -1;
              r5 = r1;
              step = H.next(r2); if (step) { r6 = step.value; } else { r2 = r6 = void 0; };
              r5 = r2;
              if (r5 === r4) { block = 315; continue; }
              handler = 308;
              r5 = r3.push;
              r5 = Reflect.apply(r5, r3, [r6]);
              block = 282; continue;
            case 308:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 315:
              handler = -1;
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

  // F17227 · replayBufferedFrames
  function make17227(env) {
    return H.capture(function replayBufferedFrames(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r6 = H.scope(env);
      r5 = arg1;
      r3 = r5.bufferedRef;
      r6[0] = r3;
      r4 = r5.receivedSeqRef;
      r6[1] = r4;
      r8 = r5.historyReadyRef;
      r6[2] = r8;
      r7 = r5.apply;
      r6[3] = r7;
      r5 = r5.isStale;
      r6[4] = r5;
      r1 = void 0;
      r5 = Reflect.apply(r5, r1, []);
      if (!(r5)) {
        r5 = env;
        r9 = r3.current;
        r9 = r9.length;
        r2 = r5[3];
        if (!(r9 <= r2)) {
          r2 = false;
          r8.current = r2;
          r8 = make27684(r6);
          r6[5] = r8;
          r6 = globalThis;
          r6 = H.globalValue("setTimeout");
          r0 = 0;
          r6 = Reflect.apply(r6, r1, [r8, r0]);
          return r1;
        }
        r6 = r5[0];
        r5 = r5[1];
        r5 = r5[0];
        r5 = Reflect.apply(r6, r1, [r5]);
        r6 = r5.drainBufferedFrames;
        r5 = r3.current;
        r3 = r4.current;
        r3 = Reflect.apply(r6, r1, [r5, r3, r7]);
        r4.current = r3;
        return r1;
      }
      return r1;
    }, env);
  }

  // F27682 · bySeq
  function make27682(env) {
    return H.capture(function bySeq(arg1, arg2) {
      var r0, r1, r2;
      r0 = arg1;
      r1 = r0.seq;
      if (!(typeof r1 === "number")) {
        r1 = globalThis;
        r1 = H.globalValue("Number");
        r1 = r1.MAX_SAFE_INTEGER;
      } else {
        r1 = r0.seq;
      }
      r2 = arg2;
      r0 = r2.seq;
      if (!(typeof r0 === "number")) {
        r0 = globalThis;
        r0 = H.globalValue("Number");
        r0 = r0.MAX_SAFE_INTEGER;
      } else {
        r0 = r2.seq;
      }
      r0 = r1 - r0;
      return r0;
    }, env);
  }

  // F27683
  function make27683(env) {
    return H.capture(function fn27683(arg1) {
      const value = env[0];
      const get_has = value.has;
      const value2 = Reflect.apply(get_has, value, [arg1]);
      return !value2;
    }, env);
  }

  // F27684 · tick
  function make27684(env) {
    return H.capture(function tick() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = env;
      r4 = r3[4];
      r1 = void 0;
      r4 = Reflect.apply(r4, r1, []);
      if (!(r4)) {
        r6 = r3[1];
        r4 = env.p;
        r9 = r4[4];
        r4 = r3[0];
        r8 = r4.current;
        r7 = r6.current;
        r5 = r3[3];
        r5 = Reflect.apply(r9, r1, [r8, r7, r5]);
        r6.current = r5;
        r4 = r4.current;
        r4 = r4.length;
        r0 = 0;
        if (!(r4 === r0)) {
          r4 = globalThis;
          r5 = H.globalValue("setTimeout");
          r4 = r3[5];
          r4 = Reflect.apply(r5, r1, [r4, r0]);
          return r1;
        }
        r4 = r3[2];
        r2 = true;
        r4.current = r2;
        return r1;
      }
      r3 = r3[2];
      r2 = true;
      r3.current = r2;
      return r1;
    }, env);
  }

  return make2518(void 0);
};
