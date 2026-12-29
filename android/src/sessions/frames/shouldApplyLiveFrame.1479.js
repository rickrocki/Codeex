// Metro 1479 · shouldApplyLiveFrame
module.exports = function(H) {
  // F1480
  function make1480(env) {
    return H.capture(function module1479(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const fn_shouldApplyLiveFrame = make10543(void 0);
      scope[0] = fn_shouldApplyLiveFrame;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.decideLiveFrame = make10544(void 0);
      exports.drainBufferedFrames = make10548(scope);
      exports.frameDedupKeys = make10546(void 0);
      exports.isWholeValueFrame = make10545(scope);
      exports.markFrameSeen = make10547(void 0);
      exports.messageWatermark = make10542(void 0);
      exports.shouldApplyLiveFrame = fn_shouldApplyLiveFrame;
      const global_Set = H.globalValue("Set");
      const value2 = ["session/projection", "session/queue", "session/jobs", "session/turn-facts"];
      const value3 = Reflect.construct(global_Set, [value2]);
      const value4 = H.isObject(value3) ? value3 : void 0;
      scope[1] = value4;
      return void 0;
    }, env);
  }

  // F10542 · messageWatermark
  function make10542(env) {
    return H.capture(function messageWatermark(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = void 0;
              r5 = void 0;
              r0 = 0;
              r3 = arg1;
              r2 = H.begin(r3);
              r1 = globalThis;
            case 14:
              handler = -1;
              r6 = r3;
              step = H.next(r2); if (step) { r6 = step.value; } else { r2 = r6 = void 0; };
              r7 = r2;
              if (r7 === r4) { block = 89; continue; }
              handler = 82;
              r6 = r6.seq;
              r5 = r6;
              if (!(typeof r6 === "number")) { block = 80; continue; }
              r8 = H.globalValue("Number");
              r7 = r8.isSafeInteger;
              r6 = r5;
              r6 = Reflect.apply(r7, r8, [r6]);
              if (!r6) { block = 80; continue; }
              r7 = r5;
              r6 = r0;
              if (!(r7 > r6)) { block = 80; continue; }
              r0 = r5;
            case 80:
              handler = 82;
              block = 14; continue;
            case 82:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 89:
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

  // F10543 · shouldApplyLiveFrame
  function make10543(env) {
    return H.capture(function shouldApplyLiveFrame(arg1, arg2) {
      var r0, r1, r2;
      r2 = arg1;
      if (!(!(typeof r2 === "number"))) {
        r1 = arg2;
        r0 = r2 > r1;
        return r0;
      }
      r0 = true;
      return r0;
    }, env);
  }

  // F10544 · decideLiveFrame
  function make10544(env) {
    return H.capture(function decideLiveFrame(arg1) {
      var r0, r1, r2, r3, r4;
      r2 = arg1;
      r3 = r2.wholeValue;
      if (!(r3)) {
        r3 = r2.historyReady;
        if (!(r3)) {
          r4 = r2.buffered;
          r3 = r2.bufferLimit;
          if (!(r4 >= r3)) {
            r3 = {action: "buffer", markSeen: true};
            return r3;
          }
          r3 = {action: "drop", markSeen: false};
          return r3;
        }
        r3 = r2.seq;
        r2 = r2.receivedSeq;
        r0 = true;
        if (!(!(typeof r3 === "number"))) {
          r0 = r3 > r2;
        }
        if (!(r0)) {
          r2 = {action: "drop", markSeen: false};
          return r2;
        }
        r2 = {action: "apply", markSeen: true};
        return r2;
      }
      r2 = {action: "apply", markSeen: false};
      return r2;
    }, env);
  }

  // F10545 · isWholeValueFrame
  function make10545(env) {
    return H.capture(function isWholeValueFrame(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r0 = typeof r3 === "string";
      if (!(!(typeof r3 === "string"))) {
        r1 = env;
        r2 = r1[1];
        r1 = r2.has;
        r0 = Reflect.apply(r1, r2, [r3]);
      }
      return r0;
    }, env);
  }

  // F10546 · frameDedupKeys
  function make10546(env) {
    return H.capture(function frameDedupKeys(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r0 = [];
      r1 = arg2;
      if (!(r1)) {
        r3 = arg1;
        r1 = r3.eventId;
        if (!(!(typeof r1 === "string"))) {
          r1 = r3.eventId;
          if (r1) {
            r2 = r0.push;
            r5 = r3.eventId;
            r1 = globalThis;
            r1 = H.globalValue("HermesInternal");
            r4 = r1.concat;
            r1 = "id:";
            r1 = Reflect.apply(r4, r1, [r5]);
            r1 = Reflect.apply(r2, r0, [r1]);
          }
        }
        r1 = r3.seq;
        if (!(!(typeof r1 === "number"))) {
          r1 = globalThis;
          r5 = H.globalValue("Number");
          r4 = r5.isSafeInteger;
          r2 = r3.seq;
          r2 = Reflect.apply(r4, r5, [r2]);
          if (r2) {
            r2 = r0.push;
            r4 = r3.seq;
            r1 = H.globalValue("HermesInternal");
            r3 = r1.concat;
            r1 = "seq:";
            r1 = Reflect.apply(r3, r1, [r4]);
            r1 = Reflect.apply(r2, r0, [r1]);
          }
        }
        return r0;
      }
      return r0;
    }, env);
  }

  // F10547 · markFrameSeen
  function make10547(env) {
    return H.capture(function markFrameSeen(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = arg2;
              r3 = arg3;
              r1 = arg1;
              r2 = H.begin(r1);
              r0 = void 0;
            case 14:
              handler = -1;
              r5 = r1;
              step = H.next(r2); if (step) { r6 = step.value; } else { r2 = r6 = void 0; };
              r5 = r2;
              if (r5 === r0) { block = 57; continue; }
              handler = 50;
              r5 = r3.add;
              r5 = Reflect.apply(r5, r3, [r6]);
              r5 = r4.push;
              r5 = Reflect.apply(r5, r4, [r6]);
              block = 14; continue;
            case 50:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 57:
              handler = -1;
              r2 = arg4;
              r1 = r4.length;
              if (!(r1 > r2)) { block = 102; continue; }
            case 69:
              handler = -1;
              r1 = r4.shift;
              r5 = Reflect.apply(r1, r4, []);
              if (r5 === r0) { block = 93; continue; }
              r1 = r3.delete;
              r1 = Reflect.apply(r1, r3, [r5]);
            case 93:
              handler = -1;
              r1 = r4.length;
              if (r1 > r2) { block = 69; continue; }
            case 102:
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

  // F10548 · drainBufferedFrames
  function make10548(env) {
    return H.capture(function drainBufferedFrames(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r8 = env;
              r2 = arg1;
              r6 = arg3;
              r5 = void 0;
              r7 = void 0;
              r0 = arg2;
              r9 = [];
              r1 = 0;
              r14 = r9;
              r13 = r2;
              r12 = 0;
              r3 = H.append(r14, r13, r12);
              r4 = r9.sort;
              r3 = make22690(r5);
              r9 = Reflect.apply(r4, r9, [r3]);
              r3 = r9;
              r4 = H.begin(r3);
            case 55:
              handler = -1;
              r9 = r3;
              step = H.next(r4); if (step) { r9 = step.value; } else { r4 = r9 = void 0; };
              r10 = r4;
              if (r10 === r5) { block = 136; continue; }
              handler = 129;
              r7 = r9;
              r11 = r8[0];
              r10 = r9.seq;
              r9 = r0;
              r9 = Reflect.apply(r11, r5, [r10, r9]);
              if (r9) { block = 95; continue; }
              block = 55; continue;
            case 95:
              handler = 129;
              r9 = r7;
              r9 = r9.seq;
              if (!(typeof r9 === "number")) { block = 119; continue; }
              r9 = r7;
              r0 = r9.seq;
            case 119:
              handler = 129;
              r9 = r7;
              r9 = Reflect.apply(r6, r5, [r9]);
              block = 55; continue;
            case 129:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 136:
              handler = -1;
              r2.length = r1;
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

  // F22690 · bySeq
  function make22690(env) {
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

  return make1480(void 0);
};
