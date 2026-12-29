// Metro 2121 · mergeStreamDeltaBatch
module.exports = function(H) {
  // F2122
  function make2122(env) {
    return H.capture(function module2121(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = make14946(void 0);
      const fn_mergeStreamDeltaBatch = make14947(scope);
      scope[1] = fn_mergeStreamDeltaBatch;
      const fn_isStreamDeltaAction = make14948(void 0);
      scope[2] = fn_isStreamDeltaAction;
      const fn_needsFlushBefore = make14949(void 0);
      scope[3] = fn_needsFlushBefore;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.LARGE_DRAFT_CHARS = void 0;
      exports.LARGE_DRAFT_DELAY_MS = void 0;
      exports.MEDIUM_DRAFT_CHARS = void 0;
      exports.MEDIUM_DRAFT_DELAY_MS = void 0;
      exports.STREAM_BASE_DELAY_MS = void 0;
      exports.createStreamDeltaCoalescer = make14951(scope);
      exports.flushDelayMs = make14950(scope);
      exports.isStreamDeltaAction = fn_isStreamDeltaAction;
      exports.mergeStreamDeltaBatch = fn_mergeStreamDeltaBatch;
      exports.needsFlushBefore = fn_needsFlushBefore;
      exports.MEDIUM_DRAFT_CHARS = 8000;
      scope[4] = 8000;
      exports.LARGE_DRAFT_CHARS = 32000;
      scope[5] = 32000;
      exports.MEDIUM_DRAFT_DELAY_MS = 33;
      scope[6] = 33;
      exports.LARGE_DRAFT_DELAY_MS = 100;
      scope[7] = 100;
      exports.STREAM_BASE_DELAY_MS = 48;
      scope[8] = 48;
      return void 0;
    }, env);
  }

  // F14946 · mergeToolChunks
  function make14946(env) {
    return H.capture(function mergeToolChunks(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r5 = arg2;
            r1 = r3.argumentsDelta;
            if (typeof r1 === "string") { block = 28; continue; }
            r2 = r5.argumentsDelta;
            block = 69; continue;
          case 28:
            r1 = r5.argumentsDelta;
            if (typeof r1 === "string") { block = 50; continue; }
            r1 = r3.argumentsDelta;
            block = 66; continue;
          case 50:
            r6 = r3.argumentsDelta;
            r4 = r5.argumentsDelta;
            r1 = r6 + r4;
          case 66:
            r2 = r1;
          case 69:
            r1 = {};
            r8 = r1;
            r7 = r3;
            r4 = H.spread(r8, r7);
            r3 = r3.id;
            r0 = null;
            if (!(r3 == r0)) { block = 101; continue; }
            r3 = r5.id;
            if (!(r3 == r0)) { block = 105; continue; }
          case 101:
            r3 = {};
            block = 123; continue;
          case 105:
            r4 = {id: null};
            r6 = r5.id;
            r4.id = r6;
            r3 = r4;
          case 123:
            r8 = r1;
            r7 = r3;
            r3 = H.spread(r8, r7);
            r3 = r5.name;
            if (typeof r3 === "string") { block = 150; continue; }
            r3 = {};
            block = 168; continue;
          case 150:
            r4 = {name: null};
            r5 = r5.name;
            r4.name = r5;
            r3 = r4;
          case 168:
            r8 = r1;
            r7 = r3;
            r3 = H.spread(r8, r7);
            H.own(r1, "argumentsDelta", r2);
            return r1;
        }
      }
    }, env);
  }

  // F14947 · mergeStreamDeltaBatch
  function make14947(env) {
    return H.capture(function mergeStreamDeltaBatch(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r15 = env;
              r10 = void 0;
              r14 = void 0;
              r13 = void 0;
              r12 = void 0;
              r11 = void 0;
              r0 = [];
              r9 = globalThis;
              r1 = H.globalValue("Map");
              r2 = void 0;
              r24 = r2;
              r1 = Reflect.construct(r1, []);
              r8 = H.isObject(r1) ? r1 : r2;
              r7 = arg1;
              r2 = H.begin(r7);
              r6 = "toolCallDelta";
              r5 = "reasoningDelta";
              r4 = "textDelta";
              r3 = ":";
              r1 = "";
            case 72:
              handler = -1;
              r16 = r7;
              step = H.next(r2); if (step) { r16 = step.value; } else { r2 = r16 = void 0; };
              r17 = r2;
              if (r17 === r10) { block = 442; continue; }
              handler = 435;
              r14 = r16;
              r18 = r16.t;
              r17 = r16.index;
              r16 = H.globalValue("HermesInternal");
              r16 = r16.concat;
              r17 = Reflect.apply(r16, r1, [r18, r3, r17]);
              r13 = r17;
              r16 = r8.get;
              r16 = Reflect.apply(r16, r8, [r17]);
              r12 = r16;
              if (r16 === r10) { block = 398; continue; }
              r16 = r12;
              r16 = r0[r16];
              r11 = r16;
              r16 = r16.t;
              if (!(r16 === r4)) { block = 177; continue; }
              r16 = r14;
              r16 = r16.t;
              if (r16 === r4) { block = 343; continue; }
            case 177:
              handler = 435;
              r16 = r11;
              r16 = r16.t;
              if (!(r16 === r5)) { block = 201; continue; }
              r16 = r14;
              r16 = r16.t;
              if (r16 === r5) { block = 291; continue; }
            case 201:
              handler = 435;
              r16 = r11;
              r16 = r16.t;
              if (!(r16 === r6)) { block = 393; continue; }
              r16 = r14;
              r16 = r16.t;
              if (!(r16 === r6)) { block = 393; continue; }
              r17 = r12;
              r16 = {t: "toolCallDelta", index: null, delta: null};
              r18 = r11;
              r19 = r18.index;
              r16.index = r19;
              r20 = r15[0];
              r19 = r18.delta;
              r18 = r14;
              r18 = r18.delta;
              r18 = Reflect.apply(r20, r10, [r19, r18]);
              r16.delta = r18;
              r0[r17] = r16;
              block = 393; continue;
            case 291:
              handler = 435;
              r17 = r12;
              r16 = {t: "reasoningDelta", index: null, text: null};
              r18 = r11;
              r19 = r18.index;
              r16.index = r19;
              r19 = r18.text;
              r18 = r14;
              r18 = r18.text;
              r18 = r19 + r18;
              r16.text = r18;
              r0[r17] = r16;
              block = 393; continue;
            case 343:
              handler = 435;
              r17 = r12;
              r16 = {t: "textDelta", index: null, text: null};
              r18 = r11;
              r19 = r18.index;
              r16.index = r19;
              r19 = r18.text;
              r18 = r14;
              r18 = r18.text;
              r18 = r19 + r18;
              r16.text = r18;
              r0[r17] = r16;
            case 393:
              handler = 435;
              block = 72; continue;
            case 398:
              handler = 435;
              r18 = r8.set;
              r17 = r13;
              r16 = r0.length;
              r16 = Reflect.apply(r18, r8, [r17, r16]);
              r17 = r0.push;
              r16 = r14;
              r16 = Reflect.apply(r17, r0, [r16]);
              block = 72; continue;
            case 435:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 442:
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

  // F14948 · isStreamDeltaAction
  function make14948(env) {
    return H.capture(function isStreamDeltaAction(arg1) {
      var r0, r1, r2, r3, r4;
      r2 = arg1;
      r4 = r2.t;
      r3 = "textDelta";
      r0 = r4 === r3;
      if (!(r0)) {
        r4 = r2.t;
        r3 = "reasoningDelta";
        r0 = r4 === r3;
      }
      if (!(r0)) {
        r3 = r2.t;
        r2 = "toolCallDelta";
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F14949 · needsFlushBefore
  function make14949(env) {
    return H.capture(function needsFlushBefore(arg1) {
      var r0, r1, r2, r3, r4;
      r2 = arg1;
      r4 = r2.t;
      r3 = "textDelta";
      r0 = r4 === r3;
      if (!(r0)) {
        r4 = r2.t;
        r3 = "reasoningDelta";
        r0 = r4 === r3;
      }
      if (!(r0)) {
        r4 = r2.t;
        r3 = "toolCallDelta";
        r0 = r4 === r3;
      }
      r1 = !r0;
      if (!(r0)) {
        r3 = r2.t;
        r2 = "markStreamActive";
        r1 = r3 !== r2;
      }
      return r1;
    }, env);
  }

  // F14950 · flushDelayMs
  function make14950(env) {
    return H.capture(function flushDelayMs(arg1) {
      var r0, r1, r2;
      r1 = env;
      r2 = arg1;
      r0 = r1[5];
      if (!(r2 >= r0)) {
        r0 = r1[4];
        if (!(r2 >= r0)) {
          r0 = r1[8];
          return r0;
        }
        r0 = r1[6];
        return r0;
      }
      r0 = r1[7];
      return r0;
    }, env);
  }

  // F14951 · createStreamDeltaCoalescer
  function make14951(env) {
    return H.capture(function createStreamDeltaCoalescer(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r3 = H.scope(env);
      r2 = arg1;
      r3[0] = r2;
      r4 = r2.schedule;
      r1 = null;
      if (!(!(r4 == r1))) {
        r0 = void 0;
        r4 = make25589(r0);
      }
      r3[1] = r4;
      r2 = r2.cancel;
      if (!(!(r2 == r1))) {
        r0 = void 0;
        r2 = make25590(r0);
      }
      r3[2] = r2;
      r2 = [];
      r3[3] = r2;
      r3[4] = r1;
      r2 = make25591(r3);
      r3[5] = r2;
      r4 = make25592(r3);
      r3[6] = r4;
      r2 = make25593(r3);
      r3[7] = r2;
      r2 = {dispatch: null, flushPending: null, cancelPending: null};
      r5 = make25594(r3);
      r2.dispatch = r5;
      r2.flushPending = r4;
      r3 = make25595(r3);
      r2.cancelPending = r3;
      return r2;
    }, env);
  }

  // F25589
  function make25589(env) {
    return H.capture(function fn25589(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r6 = arg1;
      r5 = arg2;
      r0 = 0;
      if (!(r5 > r0)) {
        r2 = {frame: null};
        r3 = globalThis;
        r3 = H.globalValue("requestAnimationFrame");
        r1 = void 0;
        r3 = Reflect.apply(r3, r1, [r6]);
        r2.frame = r3;
      } else {
        r3 = {timer: null};
        r4 = globalThis;
        r4 = H.globalValue("setTimeout");
        r1 = void 0;
        r4 = Reflect.apply(r4, r1, [r6, r5]);
        r3.timer = r4;
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F25590
  function make25590(env) {
    return H.capture(function fn25590(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = arg1;
            r2 = r1.frame;
            r0 = void 0;
            if (!(r2 === r0)) { block = 46; continue; }
            r2 = r1.timer;
            if (r2 === r0) { block = 65; continue; }
            r2 = globalThis;
            r3 = H.globalValue("clearTimeout");
            r2 = r1.timer;
            r2 = Reflect.apply(r3, r0, [r2]);
            block = 65; continue;
          case 46:
            r2 = globalThis;
            r2 = H.globalValue("cancelAnimationFrame");
            r1 = r1.frame;
            r1 = Reflect.apply(r2, r0, [r1]);
          case 65:
            return r0;
        }
      }
    }, env);
  }

  // F25591 · runFlush
  function make25591(env) {
    return H.capture(function runFlush() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = env;
              r0 = null;
              r3[4] = r0;
              r0 = r3[3];
              r1 = r0.length;
              r0 = 0;
              if (r1 === r0) { block = 95; continue; }
              r0 = env.p;
              r2 = r0[1];
              r1 = r3[3];
              r0 = void 0;
              r4 = Reflect.apply(r2, r0, [r1]);
              r1 = [];
              r3[3] = r1;
              r1 = r4;
              r2 = H.begin(r1);
            case 56:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r6 = step.value; } else { r2 = r6 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 93; continue; }
              handler = 86;
              r5 = r3[0];
              r4 = r5.apply;
              r4 = Reflect.apply(r4, r5, [r6]);
              block = 56; continue;
            case 86:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 93:
              handler = -1;
              return r0;
            case 95:
              handler = -1;
              r0 = void 0;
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

  // F25592 · flushPending
  function make25592(env) {
    return H.capture(function flushPending() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = r2[4];
      r1 = null;
      if (!(r4 === r1)) {
        r3 = r2[2];
        r0 = void 0;
        r3 = Reflect.apply(r3, r0, [r4]);
        r2[4] = r1;
      }
      r2 = r2[5];
      r1 = void 0;
      r0 = Reflect.apply(r2, r1, []);
      return r1;
    }, env);
  }

  // F25593 · push
  function make25593(env) {
    return H.capture(function push(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r5 = r3[3];
            r4 = r5.push;
            r2 = arg1;
            r2 = Reflect.apply(r4, r5, [r2]);
            r2 = r3[4];
            r1 = null;
            if (!(r2 === r1)) { block = 112; continue; }
            r4 = r3[1];
            r2 = r3[5];
            r7 = r3[0];
            r5 = r7.draftChars;
            r6 = 0;
            if (!r5) { block = 63; continue; }
            r5 = r7.draftChars;
            r6 = Reflect.apply(r5, r7, []);
          case 63:
            r5 = env.p;
            r1 = r5[5];
            if (r6 >= r1) { block = 94; continue; }
            r1 = r5[4];
            if (r6 >= r1) { block = 88; continue; }
            r0 = r5[8];
            block = 98; continue;
          case 88:
            r0 = r5[6];
            block = 98; continue;
          case 94:
            r0 = r5[7];
          case 98:
            r1 = void 0;
            r2 = Reflect.apply(r4, r1, [r2, r0]);
            r3[4] = r2;
            return r1;
          case 112:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F25594 · dispatch
  function make25594(env) {
    return H.capture(function dispatch(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = env;
              r0 = void 0;
              r4 = void 0;
              r3 = arg1;
              r2 = H.begin(r3);
              r1 = env.p;
            case 16:
              handler = -1;
              r6 = r3;
              step = H.next(r2); if (step) { r7 = step.value; } else { r2 = r7 = void 0; };
              r6 = r2;
              if (r6 === r0) { block = 108; continue; }
              handler = 101;
              r4 = r7;
              r6 = r1[2];
              r6 = Reflect.apply(r6, r0, [r7]);
              if (r6) { block = 87; continue; }
              r7 = r1[3];
              r6 = r4;
              r6 = Reflect.apply(r7, r0, [r6]);
              if (!r6) { block = 68; continue; }
              r6 = r5[6];
              r6 = Reflect.apply(r6, r0, []);
            case 68:
              handler = 101;
              r8 = r5[0];
              r7 = r8.apply;
              r6 = r4;
              r6 = Reflect.apply(r7, r8, [r6]);
              block = 16; continue;
            case 87:
              handler = 101;
              r7 = r5[7];
              r6 = r4;
              r6 = Reflect.apply(r7, r0, [r6]);
              block = 16; continue;
            case 101:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 108:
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

  // F25595 · cancelPending
  function make25595(env) {
    return H.capture(function cancelPending() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r4 = r3[4];
      r1 = null;
      if (!(r4 === r1)) {
        r2 = r3[2];
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, [r4]);
        r3[4] = r1;
      }
      r2 = [];
      r3[3] = r2;
      r1 = void 0;
      return r1;
    }, env);
  }

  return make2122(void 0);
};
