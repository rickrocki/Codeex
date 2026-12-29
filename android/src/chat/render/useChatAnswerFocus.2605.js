// Metro 2605 · useChatAnswerFocus
module.exports = function(H) {
  // F2606
  function make2606(env) {
    return H.capture(function module2605(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.answerFocusKeyOf = make17603(void 0);
      exports.useChatAnswerFocus = make17604(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      scope[3] = 300;
      scope[4] = 64;
      const global_Set = H.globalValue("Set");
      const value3 = Reflect.construct(global_Set, []);
      const value4 = H.isObject(value3) ? value3 : void 0;
      scope[5] = value4;
      return void 0;
    }, env);
  }

  // F17603 · answerFocusKeyOf
  function make17603(env) {
    return H.capture(function answerFocusKeyOf(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arg1;
            if (!r6) { block = 12; continue; }
            r5 = arg2;
            if (r5) { block = 16; continue; }
          case 12:
            r1 = null;
            return r1;
          case 16:
            r2 = arg3;
            r2 = r2.length;
            r0 = 0;
            if (r2 === r0) { block = 60; continue; }
            r2 = globalThis;
            r2 = H.globalValue("HermesInternal");
            r4 = r2.concat;
            r3 = ":";
            r2 = "";
            r2 = Reflect.apply(r4, r2, [r6, r3, r5]);
            return r2;
          case 60:
            r1 = null;
            return r1;
        }
      }
    }, env);
  }

  // F17604 · useChatAnswerFocus
  function make17604(env) {
    return H.capture(function useChatAnswerFocus(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r3 = H.scope(env);
      r4 = arg1;
      r13 = r4.messages;
      r12 = r4.running;
      r3[0] = r12;
      r8 = r4.deviceId;
      r3[1] = r8;
      r7 = r4.sessionId;
      r3[2] = r7;
      r6 = r4.atBottom;
      r3[3] = r6;
      r11 = r4.subagent;
      r3[4] = r11;
      r1 = void 0;
      r3[5] = r1;
      r3[6] = r1;
      r3[7] = r1;
      r3[8] = r1;
      r2 = null;
      r4 = null;
      if (r8) {
        r4 = null;
        if (r7) {
          r5 = r13.length;
          r0 = 0;
          r4 = null;
          if (!(r5 === r0)) {
            r5 = globalThis;
            r5 = H.globalValue("HermesInternal");
            r10 = r5.concat;
            r9 = ":";
            r5 = "";
            r4 = Reflect.apply(r10, r5, [r8, r9, r7]);
          }
        }
      }
      r5 = env;
      r3[5] = r4;
      r5 = r5[2];
      r10 = r5.useRef;
      r9 = {messages: null, atBottom: null, subagent: null};
      r9.messages = r13;
      r9.atBottom = r6;
      r9.subagent = r11;
      r10 = Reflect.apply(r10, r1, [r9]);
      r3[6] = r10;
      r9 = {messages: null, atBottom: null, subagent: null};
      r9.messages = r13;
      r9.atBottom = r6;
      r9.subagent = r11;
      r10.current = r9;
      r9 = r5.useRef;
      r9 = Reflect.apply(r9, r1, [r2]);
      r3[7] = r9;
      r9 = r5.useRef;
      r9 = Reflect.apply(r9, r1, [r12]);
      r3[8] = r9;
      r10 = r5.useEffect;
      r9 = [];
      r9[0] = r12;
      r9[1] = r11;
      r9[2] = r6;
      r9[3] = r8;
      r9[4] = r7;
      r6 = make28023(r3);
      r6 = Reflect.apply(r10, r1, [r6, r9]);
      r6 = r5.useEffect;
      r5 = [];
      r5[0] = r8;
      r5[1] = r7;
      r3 = make28024(r3);
      r3 = Reflect.apply(r6, r1, [r3, r5]);
      r3 = {focusKey: null};
      r3.focusKey = r4;
      return r3;
    }, env);
  }

  // F28023
  function make28023(env) {
    return H.capture(function fn28023() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r5 = r2[8];
      r3 = r5.current;
      r4 = r2[0];
      r5.current = r4;
      if (!(r4)) {
        if (!(r3)) {
          r0 = void 0;
          return r0;
        }
        r3 = r2[4];
        if (!(r3)) {
          r3 = r2[3];
          if (r3) {
            r6 = env.p;
            r4 = r6[0];
            r3 = r6[1];
            r3 = r3[2];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r3 = r3.isScreenReaderOn;
            r3 = Reflect.apply(r3, r0, []);
            if (r3) {
              r3 = H.scope(env);
              r4 = r2[5];
              r3[0] = r4;
              r4 = r2[7];
              r5 = r4.current;
              r1 = null;
              if (!(r5 === r1)) {
                r5 = globalThis;
                r7 = H.globalValue("clearTimeout");
                r5 = r4.current;
                r5 = Reflect.apply(r7, r0, [r5]);
              }
              r5 = globalThis;
              r5 = H.globalValue("setTimeout");
              r1 = r6[3];
              r3 = make34610(r3);
              r3 = Reflect.apply(r5, r0, [r3, r1]);
              r4.current = r3;
              return r0;
            }
          }
        }
        r0 = void 0;
        return r0;
      }
      r2 = r2[7];
      r3 = r2.current;
      r0 = null;
      if (!(r3 === r0)) {
        r3 = globalThis;
        r4 = H.globalValue("clearTimeout");
        r3 = r2.current;
        r1 = void 0;
        r3 = Reflect.apply(r4, r1, [r3]);
        r2.current = r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F28024
  function make28024(env) {
    return H.capture(function fn28024() {
      return make34611(env);
    }, env);
  }

  // F34610
  function make34610(env) {
    return H.capture(function fn34610() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r12 = env.p;
            r9 = r12[7];
            r8 = null;
            r9.current = r8;
            r9 = r12[6];
            r11 = r9.current;
            r9 = r11.subagent;
            if (r9) { block = 416; continue; }
            r9 = r11.atBottom;
            if (!r9) { block = 416; continue; }
            r9 = env;
            r10 = r9[0];
            if (r10 === r8) { block = 412; continue; }
            r9 = env.p.p;
            r15 = r11.messages;
            r13 = r15.length;
            r2 = 1;
            r0 = r13 - r2;
            r3 = 0;
            r6 = void 0;
            r14 = "assistant";
            r13 = "user";
            r4 = false;
            if (!(r3 <= r0)) { block = 170; continue; }
          case 100:
            r17 = r15[r0];
            r16 = r17.role;
            r1 = r0;
            r4 = false;
            if (r16 === r13) { block = 170; continue; }
            r16 = r17.role;
            if (!(r16 === r14)) { block = 160; continue; }
            r18 = r9[0];
            r16 = r9[1];
            r16 = r16[1];
            r16 = Reflect.apply(r18, r6, [r16]);
            r16 = r16.hasAnswerText;
            r16 = Reflect.apply(r16, r6, [r17]);
            r4 = true;
            if (r16) { block = 170; continue; }
          case 160:
            r0 = r1 - r2;
            r4 = false;
            if (r3 <= r0) { block = 100; continue; }
          case 170:
            if (!r4) { block = 412; continue; }
            r17 = r12[1];
            r16 = r12[2];
            r11 = r11.messages;
            r12 = null;
            if (!r17) { block = 282; continue; }
            r12 = null;
            if (!r16) { block = 282; continue; }
            r13 = r11.length;
            r2 = r13 - r2;
            r11 = r11[r2];
            r12 = null;
            if (!r11) { block = 282; continue; }
            r13 = r11.turn;
            if (typeof r13 === "number") { block = 237; continue; }
            r15 = r11.id;
            block = 242; continue;
          case 237:
            r15 = r11.turn;
          case 242:
            r11 = globalThis;
            r11 = H.globalValue("HermesInternal");
            r14 = r11.concat;
            r13 = ":";
            r24 = "";
            r23 = r17;
            r22 = r13;
            r21 = r16;
            r20 = r13;
            r19 = r15;
            r12 = Reflect.apply(r14, r24, [r23, r22, r21, r20, r19]);
          case 282:
            if (r12 === r8) { block = 410; continue; }
            r13 = r9[5];
            r11 = r13.has;
            r11 = Reflect.apply(r11, r13, [r12]);
            r5 = false;
            if (r11) { block = 377; continue; }
            r11 = r13.add;
            r11 = Reflect.apply(r11, r13, [r12]);
            r11 = r13.size;
            r8 = r9[4];
            r8 = r11 > r8;
            r5 = true;
            if (!r8) { block = 377; continue; }
            r11 = r13.values;
            r12 = Reflect.apply(r11, r13, []);
            r11 = r12.next;
            r11 = Reflect.apply(r11, r12, []);
            r12 = r11.value;
            r5 = true;
            if (r12 === r6) { block = 377; continue; }
            r11 = r13.delete;
            r11 = Reflect.apply(r11, r13, [r12]);
            r5 = true;
          case 377:
            if (!r5) { block = 410; continue; }
            r11 = r9[0];
            r9 = r9[1];
            r9 = r9[1];
            r9 = Reflect.apply(r11, r6, [r9]);
            r9 = r9.focusRegisteredAnswer;
            r9 = Reflect.apply(r9, r6, [r10]);
            return r6;
          case 410:
            return r6;
          case 412:
            r6 = void 0;
            return r6;
          case 416:
            r6 = void 0;
            return r6;
        }
      }
    }, env);
  }

  // F34611
  function make34611(env) {
    return H.capture(function fn34611() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r2 = r2[7];
      r3 = r2.current;
      r1 = null;
      if (!(r3 === r1)) {
        r3 = globalThis;
        r4 = H.globalValue("clearTimeout");
        r3 = r2.current;
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r2.current = r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  return make2606(void 0);
};
