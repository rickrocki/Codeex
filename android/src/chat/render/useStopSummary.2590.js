// Metro 2590 · useStopSummary
module.exports = function(H) {
  // F2591
  function make2591(env) {
    return H.capture(function module2590(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useStopSummary = make17557(scope);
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

  // F17557 · useStopSummary
  function make17557(env) {
    return H.capture(function useStopSummary(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = H.scope(env);
            r5 = arg1;
            r16 = r5.api;
            r7[0] = r16;
            r15 = r5.sessionId;
            r7[1] = r15;
            r12 = r5.messages;
            r10 = r5.interrupted;
            r7[2] = r10;
            r13 = r5.running;
            r7[3] = r13;
            r14 = r5.historySettled;
            r7[4] = r14;
            r2 = void 0;
            r7[5] = r2;
            r7[6] = r2;
            r7[7] = r2;
            r7[8] = r2;
            r7[9] = r2;
            r7[10] = r2;
            r7[11] = r2;
            r7[12] = r2;
            r7[13] = r2;
            r7[14] = r2;
            r5 = env;
            r9 = r5[3];
            r5 = r9.useState;
            r4 = null;
            r5 = Reflect.apply(r5, r2, [r4]);
            r11 = r5;
            r6 = H.begin(r11);
            r5 = r11;
            step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
            r5 = r6;
            r1 = r5 === r2;
            r5 = void 0;
            if (r1) { block = 147; continue; }
            r5 = r8;
          case 147:
            r7[5] = r5;
            r8 = void 0;
            if (r1) { block = 181; continue; }
            step = H.next(r6); if (step) { r11 = step.value; } else { r6 = r11 = void 0; };
            r17 = r6;
            r3 = r17 === r2;
            r8 = void 0;
            r1 = r3;
            if (r3) { block = 181; continue; }
            r8 = r11;
            r1 = r3;
          case 181:
            r7[6] = r8;
            if (r1) { block = 191; continue; }
            H.close(r6, false);
          case 191:
            r6 = r9.useState;
            r6 = Reflect.apply(r6, r2, [r4]);
            r17 = r6;
            r8 = H.begin(r17);
            r6 = r17;
            step = H.next(r8); if (step) { r11 = step.value; } else { r8 = r11 = void 0; };
            r6 = r8;
            r1 = r6 === r2;
            r6 = void 0;
            if (r1) { block = 229; continue; }
            r6 = r11;
          case 229:
            r7[7] = r6;
            r11 = void 0;
            if (r1) { block = 263; continue; }
            step = H.next(r8); if (step) { r17 = step.value; } else { r8 = r17 = void 0; };
            r18 = r8;
            r3 = r18 === r2;
            r11 = void 0;
            r1 = r3;
            if (r3) { block = 263; continue; }
            r11 = r17;
            r1 = r3;
          case 263:
            r7[8] = r11;
            if (r1) { block = 273; continue; }
            H.close(r8, false);
          case 273:
            r8 = r9.useState;
            r11 = Reflect.apply(r8, r2, [r4]);
            r18 = r11;
            r8 = H.begin(r18);
            r11 = r18;
            step = H.next(r8); if (step) { r17 = step.value; } else { r8 = r17 = void 0; };
            r11 = r8;
            r1 = r11 === r2;
            r11 = void 0;
            if (r1) { block = 311; continue; }
            r11 = r17;
          case 311:
            r7[9] = r11;
            r17 = void 0;
            if (r1) { block = 345; continue; }
            step = H.next(r8); if (step) { r18 = step.value; } else { r8 = r18 = void 0; };
            r19 = r8;
            r3 = r19 === r2;
            r17 = void 0;
            r1 = r3;
            if (r3) { block = 345; continue; }
            r17 = r18;
            r1 = r3;
          case 345:
            r7[10] = r17;
            if (r1) { block = 355; continue; }
            H.close(r8, false);
          case 355:
            r8 = r9.useRef;
            r8 = Reflect.apply(r8, r2, [r4]);
            r7[11] = r8;
            r8 = r9.useRef;
            r1 = true;
            r8 = Reflect.apply(r8, r2, [r1]);
            r7[12] = r8;
            r18 = r9.useEffect;
            r17 = [];
            r8 = make27969(r7);
            r8 = Reflect.apply(r18, r2, [r8, r17]);
            r17 = r12.reduce;
            r0 = 0;
            r8 = make27970(r2);
            r8 = Reflect.apply(r17, r12, [r8, r0]);
            r7[13] = r8;
            r17 = r12.length;
            r0 = 1;
            r0 = r17 - r0;
            r17 = r12[r0];
            r12 = null;
            if (!r17) { block = 543; continue; }
            r19 = r17.kind;
            r18 = "turn-aborted";
            r12 = null;
            if (!(r19 === r18)) { block = 543; continue; }
            r19 = new RegExp("^turn-(\\d+)$", "");
            r18 = r19.exec;
            r17 = r17.id;
            r18 = Reflect.apply(r18, r19, [r17]);
            r12 = null;
            if (!r18) { block = 543; continue; }
            r17 = globalThis;
            r19 = H.globalValue("Number");
            r18 = r18[1];
            r18 = Reflect.apply(r19, r2, [r18]);
            r19 = H.globalValue("Number");
            r17 = r19.isSafeInteger;
            r19 = Reflect.apply(r17, r19, [r18]);
            r17 = null;
            if (!r19) { block = 540; continue; }
            r17 = r18;
          case 540:
            r12 = r17;
          case 543:
            r7[14] = r12;
            r18 = r9.useEffect;
            r17 = [];
            r17[0] = r10;
            r17[1] = r8;
            r10 = make27971(r7);
            r10 = Reflect.apply(r18, r2, [r10, r17]);
            r18 = r9.useEffect;
            r17 = [];
            r17[0] = r8;
            r17[1] = r11;
            r17[2] = r5;
            r17[3] = r6;
            r17[4] = r13;
            r10 = make27972(r7);
            r10 = Reflect.apply(r18, r2, [r10, r17]);
            r18 = r9.useEffect;
            r17 = [];
            r17[0] = r16;
            r17[1] = r15;
            r17[2] = r11;
            r17[3] = r8;
            r17[4] = r13;
            r10 = make27973(r7);
            r10 = Reflect.apply(r18, r2, [r10, r17]);
            r10 = r9.useEffect;
            r9 = [];
            r9[0] = r16;
            r9[1] = r15;
            r9[2] = r14;
            r9[3] = r13;
            r9[4] = r12;
            r9[5] = r11;
            r9[6] = r5;
            r9[7] = r6;
            r9[8] = r8;
            r7 = make27974(r7);
            r7 = Reflect.apply(r10, r2, [r7, r9]);
            if (r5 === r4) { block = 725; continue; }
            r7 = r5.userCount;
            if (r7 === r8) { block = 743; continue; }
          case 725:
            if (r6 === r4) { block = 739; continue; }
            r7 = r6.userCount;
            if (r7 === r8) { block = 741; continue; }
          case 739:
            return r4;
          case 741:
            return r6;
          case 743:
            return r5;
        }
      }
    }, env);
  }

  // F27969
  function make27969(env) {
    return H.capture(function fn27969() {
      const value = env[12];
      value.current = true;
      return make34582(env);
    }, env);
  }

  // F27970
  function make27970(env) {
    return H.capture(function fn27970(arg1, arg2) {
      var r0, r1, r2, r3, r4;
      r2 = arg1;
      r1 = arg2;
      r4 = r1.role;
      r3 = "user";
      r1 = r2;
      if (!(!(r4 === r3))) {
        r0 = 1;
        r1 = r2 + r0;
      }
      return r1;
    }, env);
  }

  // F27971
  function make27971(env) {
    return H.capture(function fn27971() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = r1[2];
      if (r2) {
        r2 = r1[10];
        r1 = r1[13];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F27972
  function make27972(env) {
    return H.capture(function fn27972() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r4 = r2[9];
            r1 = null;
            if (r4 === r1) { block = 39; continue; }
            r3 = r2[13];
            if (!(r4 === r3)) { block = 28; continue; }
            r3 = r2[3];
            if (!r3) { block = 39; continue; }
          case 28:
            r3 = r2[10];
            r0 = void 0;
            r3 = Reflect.apply(r3, r0, [r1]);
          case 39:
            r3 = r2[5];
            if (r3 === r1) { block = 72; continue; }
            r4 = r3.userCount;
            r3 = r2[13];
            if (r4 === r3) { block = 72; continue; }
            r3 = r2[6];
            r0 = void 0;
            r3 = Reflect.apply(r3, r0, [r1]);
          case 72:
            r3 = r2[7];
            if (r3 === r1) { block = 105; continue; }
            r4 = r3.userCount;
            r3 = r2[13];
            if (r4 === r3) { block = 105; continue; }
            r2 = r2[8];
            r0 = void 0;
            r2 = Reflect.apply(r2, r0, [r1]);
          case 105:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F27973
  function make27973(env) {
    return H.capture(function fn27973() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r1 = env;
      r6 = r1[1];
      if (r6) {
        r5 = r1[9];
        r0 = null;
        if (!(r5 === r0)) {
          r2 = r1[13];
          if (!(!(r5 === r2))) {
            r2 = r1[3];
            if (!(r2)) {
              r2 = globalThis;
              r2 = H.globalValue("HermesInternal");
              r4 = r2.concat;
              r3 = ":";
              r2 = "";
              r3 = Reflect.apply(r4, r2, [r6, r3, r5]);
              r2 = r1[11];
              r1 = r2.current;
              if (!(r1 === r3)) {
                r1 = H.scope(env);
                r2.current = r3;
                r0 = false;
                r1[0] = r0;
                r2 = env.p;
                r2 = r2[2];
                r3 = r2.default;
                r0 = void 0;
                r2 = make34583(r1);
                r2 = Reflect.apply(r3, r0, [r2]);
                r2 = Reflect.apply(r2, r0, []);
                r1 = make34584(r1);
                return r1;
              }
              r0 = void 0;
              return r0;
            }
          }
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F27974
  function make27974(env) {
    return H.capture(function fn27974() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r6 = r1[1];
            if (!r6) { block = 206; continue; }
            r2 = r1[4];
            if (!r2) { block = 206; continue; }
            r2 = r1[3];
            if (r2) { block = 206; continue; }
            r5 = r1[14];
            r0 = null;
            if (r5 === r0) { block = 206; continue; }
            r2 = r1[9];
            if (!(r2 === r0)) { block = 202; continue; }
            r2 = r1[5];
            if (r2 === r0) { block = 79; continue; }
            r3 = r2.userCount;
            r2 = r1[13];
            if (r3 === r2) { block = 198; continue; }
          case 79:
            r2 = r1[7];
            if (r2 === r0) { block = 101; continue; }
            r3 = r2.userCount;
            r2 = r1[13];
            if (r3 === r2) { block = 198; continue; }
          case 101:
            r2 = globalThis;
            r2 = H.globalValue("HermesInternal");
            r4 = r2.concat;
            r3 = ":turn:";
            r2 = "";
            r3 = Reflect.apply(r4, r2, [r6, r3, r5]);
            r2 = r1[11];
            r1 = r2.current;
            if (r1 === r3) { block = 194; continue; }
            r1 = H.scope(env);
            r2.current = r3;
            r0 = false;
            r1[0] = r0;
            r2 = env.p;
            r2 = r2[2];
            r3 = r2.default;
            r0 = void 0;
            r2 = make34585(r1);
            r2 = Reflect.apply(r3, r0, [r2]);
            r2 = Reflect.apply(r2, r0, []);
            r1 = make34586(r1);
            return r1;
          case 194:
            r0 = void 0;
            return r0;
          case 198:
            r0 = void 0;
            return r0;
          case 202:
            r0 = void 0;
            return r0;
          case 206:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F34582
  function make34582(env) {
    return H.capture(function fn34582() {
      const value = env[12];
      value.current = false;
      return void 0;
    }, env);
  }

  // F34583
  function make34583(env) {
    return H.capture(function fn34583() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      scope[2] = 0;
      return H.generator(make37694(scope));
    }, env);
  }

  // F34584
  function make34584(env) {
    return H.capture(function fn34584() {
      env[0] = true;
      return void 0;
    }, env);
  }

  // F34585
  function make34585(env) {
    return H.capture(function fn34585() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      scope[2] = 0;
      return H.generator(make37695(scope));
    }, env);
  }

  // F34586
  function make34586(env) {
    return H.capture(function fn34586() {
      env[0] = true;
      return void 0;
    }, env);
  }

  // F37694 · ?anon_0_
  function make37694(env) {
    return H.capture(function fn37694() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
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
              if (r0 === r4) { block = 580; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = env.p;
              r10 = void 0;
              r9 = r11.p;
              r8 = null;
              if (r6 === r7) { block = 546; continue; }
            case 55:
              handler = 518;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[3];
              if (r12 === r6) { block = 414; continue; }
              if (r5 === r6) { block = 338; continue; }
              if (r3 === r5) { block = 329; continue; }
              if (r3 === r4) { block = 306; continue; }
              r13 = r1[0];
              r6 = r1[1];
              r13[0] = r0;
              r13 = r6[0];
              if (r13) { block = 283; continue; }
              r6 = r6.p;
              r6 = r6[12];
              r6 = r6.current;
              if (!r6) { block = 283; continue; }
              r6 = r1[0];
              r13 = r1[1];
              r13 = r13.p.p;
              r14 = r13[0];
              r13 = r13[1];
              r13 = r13[3];
              r13 = Reflect.apply(r14, r10, [r13]);
              r13 = r13.stopSummaryHasContent;
              r6 = r6[0];
              r6 = Reflect.apply(r13, r10, [r6]);
              if (r6) { block = 217; continue; }
              r6 = r1[1];
              r6 = r6.p;
              r13 = r6[6];
              r13 = Reflect.apply(r13, r10, [r8]);
              r6 = r6[10];
              r6 = Reflect.apply(r6, r10, [r8]);
              r1[2] = r12;
              block = 395; continue;
            case 217:
              handler = 518;
              r14 = r1[0];
              r6 = r1[1];
              r15 = r6.p;
              r13 = r15[6];
              r6 = {userCount: null, view: null};
              r15 = r15[9];
              r6.userCount = r15;
              r14 = r14[0];
              r6.view = r14;
              r6 = Reflect.apply(r13, r10, [r6]);
              r1[2] = r12;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 283:
              handler = 518;
              r1[2] = r12;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 306:
              handler = 518;
              r1[2] = r12;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 329:
              handler = 518;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 338:
              handler = 518;
              r6 = r1[1];
              r1[2] = r12;
              r13 = r6[0];
              if (r13) { block = 395; continue; }
              r6 = r6.p;
              r6 = r6[12];
              r6 = r6.current;
              if (!r6) { block = 395; continue; }
              r6 = r1[1];
              r6 = r6.p;
              r13 = r6[6];
              r13 = Reflect.apply(r13, r10, [r8]);
              r6 = r6[10];
              r6 = Reflect.apply(r6, r10, [r8]);
            case 395:
              handler = 518;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 414:
              handler = 518;
              if (r3 === r5) { block = 509; continue; }
              if (r3 === r4) { block = 490; continue; }
              r1[1] = r11;
              r6 = H.scope(null);
              r1[0] = r6;
              r6[0] = r10;
              r1[2] = r5;
              r14 = r9[0];
              r13 = r14.sessionStopSummary;
              r6 = r9[1];
              r13 = Reflect.apply(r13, r14, [r6]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r13;
              return r6;
            case 490:
              handler = 518;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 509:
              handler = 518;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 518:
              handler = -1;
              r6 = caught;
              r13 = r1[2];
              if (r12 === r13) { block = 537; continue; }
              r1[3] = r5;
              block = 55; continue;
            case 537:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 546:
              handler = -1;
              if (r3 === r5) { block = 578; continue; }
              if (r3 === r4) { block = 566; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 566:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 578:
              handler = -1;
              throw r0;
            case 580:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r16 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r16);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37695 · ?anon_0_
  function make37695(env) {
    return H.capture(function fn37695() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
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
              if (r0 === r4) { block = 527; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = env.p;
              r10 = void 0;
              r9 = r11.p;
              r8 = null;
              if (r6 === r7) { block = 493; continue; }
            case 55:
              handler = 465;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[3];
              if (r12 === r6) { block = 356; continue; }
              if (r5 === r6) { block = 289; continue; }
              if (r3 === r5) { block = 280; continue; }
              if (r3 === r4) { block = 257; continue; }
              r13 = r1[0];
              r6 = r1[1];
              r13[0] = r0;
              r13 = r6[0];
              if (r13) { block = 234; continue; }
              r6 = r6.p;
              r6 = r6[12];
              r6 = r6.current;
              if (!r6) { block = 234; continue; }
              r6 = r1[0];
              r14 = r1[1];
              r13 = r14.p;
              r13 = r13[8];
              r14 = r14.p.p;
              r15 = r14[0];
              r14 = r14[1];
              r14 = r14[3];
              r14 = Reflect.apply(r15, r10, [r14]);
              r14 = r14.stopSummaryHasContent;
              r6 = r6[0];
              r14 = Reflect.apply(r14, r10, [r6]);
              r6 = null;
              if (!r14) { block = 223; continue; }
              r15 = r1[0];
              r16 = r1[1];
              r14 = {userCount: null, view: null};
              r16 = r16.p;
              r16 = r16[13];
              r14.userCount = r16;
              r15 = r15[0];
              r14.view = r15;
              r6 = r14;
            case 223:
              handler = 465;
              r6 = Reflect.apply(r13, r10, [r6]);
              r1[2] = r12;
              block = 337; continue;
            case 234:
              handler = 465;
              r1[2] = r12;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 257:
              handler = 465;
              r1[2] = r12;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 280:
              handler = 465;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 289:
              handler = 465;
              r6 = r1[1];
              r1[2] = r12;
              r13 = r6[0];
              if (r13) { block = 337; continue; }
              r6 = r6.p;
              r6 = r6[12];
              r6 = r6.current;
              if (!r6) { block = 337; continue; }
              r6 = r1[1];
              r6 = r6.p;
              r6 = r6[8];
              r6 = Reflect.apply(r6, r10, [r8]);
            case 337:
              handler = 465;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 356:
              handler = 465;
              if (r3 === r5) { block = 456; continue; }
              if (r3 === r4) { block = 437; continue; }
              r1[1] = r11;
              r6 = H.scope(null);
              r1[0] = r6;
              r6[0] = r10;
              r1[2] = r5;
              r15 = r9[0];
              r14 = r15.sessionStopSummary;
              r13 = r9[1];
              r6 = r9[14];
              r13 = Reflect.apply(r14, r15, [r13, r6]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r13;
              return r6;
            case 437:
              handler = 465;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 456:
              handler = 465;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 465:
              handler = -1;
              r6 = caught;
              r13 = r1[2];
              if (r12 === r13) { block = 484; continue; }
              r1[3] = r5;
              block = 55; continue;
            case 484:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 493:
              handler = -1;
              if (r3 === r5) { block = 525; continue; }
              if (r3 === r4) { block = 513; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 513:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 525:
              handler = -1;
              throw r0;
            case 527:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  return make2591(void 0);
};
