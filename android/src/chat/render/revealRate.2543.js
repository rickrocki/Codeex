// Metro 2543 · revealRate
module.exports = function(H) {
  // F2544
  function make2544(env) {
    return H.capture(function module2543(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const fn_revealRate = make17356(void 0);
      scope[6] = fn_revealRate;
      const fn_createStreamReveal = make17357(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.REVEAL_BURST_CHARS = void 0;
      exports.REVEAL_FINISH_MS = void 0;
      exports.REVEAL_PAUSE_MS = void 0;
      exports.REVEAL_TAIL_CHARS = void 0;
      exports.REVEAL_TICK_MS = void 0;
      exports.createStreamReveal = fn_createStreamReveal;
      exports.revealRate = fn_revealRate;
      exports.streamReveal = void 0;
      exports.REVEAL_TICK_MS = 80;
      scope[0] = 80;
      exports.REVEAL_BURST_CHARS = 512;
      scope[1] = 512;
      exports.REVEAL_TAIL_CHARS = 160;
      scope[2] = 160;
      exports.REVEAL_FINISH_MS = 700;
      scope[3] = 700;
      exports.REVEAL_PAUSE_MS = 360;
      scope[4] = 360;
      const value2 = {text: "", pending: false};
      scope[5] = value2;
      const value3 = fn_createStreamReveal();
      exports.streamReveal = value3;
      return void 0;
    }, env);
  }

  // F17356 · revealRate
  function make17356(env) {
    return H.capture(function revealRate(arg1) {
      const global_Math = H.globalValue("Math");
      const get_min = global_Math.min;
      const global_Math2 = H.globalValue("Math");
      const get_max = global_Math2.max;
      const value = arg1 - 64;
      const value2 = Reflect.apply(get_max, global_Math2, [0, value]);
      const get_4 = 1.4;
      const value3 = value2 * get_4;
      const value4 = 70 + value3;
      return Reflect.apply(get_min, global_Math, [600, value4]);
    }, env);
  }

  // F17357 · createStreamReveal
  function make17357(env) {
    return H.capture(function createStreamReveal() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arguments[0];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r3 = {now: null, schedule: null, cancel: null};
        r4 = globalThis;
        r4 = H.globalValue("Date");
        r4 = r4.now;
        r3.now = r4;
        r4 = make27798(r0);
        r3.schedule = r4;
        r4 = make27799(r0);
        r3.cancel = r4;
        r2 = r3;
      }
      r3 = H.scope(env);
      r3[0] = r2;
      r3[1] = r0;
      r3[2] = r0;
      r3[3] = r0;
      r3[4] = r0;
      r3[5] = r0;
      r2 = make27800(r0);
      r3[6] = r2;
      r2 = make27801(r3);
      r3[7] = r2;
      r2 = make27802(r3);
      r3[8] = r2;
      r2 = make27803(r3);
      r3[9] = r2;
      r4 = make27804(r3);
      r3[10] = r4;
      r2 = globalThis;
      r2 = H.globalValue("Map");
      r5 = void 0;
      r6 = r5;
      r2 = Reflect.construct(r2, []);
      r2 = H.isObject(r2) ? r2 : r5;
      r3[1] = r2;
      r0 = null;
      r3[2] = r0;
      r1 = false;
      r3[3] = r1;
      r3[4] = r0;
      r2 = make27805(r3);
      r3[5] = r2;
      r2 = {pause: null, resume: null, begin: null, update: null, finish: null, retire: null, settle: null, snapshot: null, subscribe: null, motion: null, release: null};
      r5 = make27806(r3);
      r2.pause = r5;
      r2.resume = r4;
      r4 = make27807(r3);
      r2.begin = r4;
      r4 = make27808(r3);
      r2.update = r4;
      r4 = make27809(r3);
      r2.finish = r4;
      r4 = make27810(r3);
      r2.retire = r4;
      r4 = make27811(r3);
      r2.settle = r4;
      r4 = make27812(r3);
      r2.snapshot = r4;
      r4 = make27813(r3);
      r2.subscribe = r4;
      r4 = make27814(r3);
      r2.motion = r4;
      r3 = make27815(r3);
      r2.release = r3;
      return r2;
    }, env);
  }

  // F27798 · schedule
  function make27798(env) {
    return H.capture(function schedule(arg1, arg2) {
      const global_setTimeout = H.globalValue("setTimeout");
      return global_setTimeout(arg1, arg2);
    }, env);
  }

  // F27799 · cancel
  function make27799(env) {
    return H.capture(function cancel(arg1) {
      const global_clearTimeout = H.globalValue("clearTimeout");
      return global_clearTimeout(arg1);
    }, env);
  }

  // F27800 · refresh
  function make27800(env) {
    return H.capture(function refresh(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r2 = globalThis;
            r6 = H.globalValue("Math");
            r5 = r6.min;
            r4 = r3.chars;
            r4 = r4.length;
            r8 = H.globalValue("Math");
            r7 = r8.floor;
            r2 = r3.shown;
            r2 = Reflect.apply(r7, r8, [r2]);
            r2 = Reflect.apply(r5, r6, [r4, r2]);
            r4 = r3.chars;
            r4 = r4.length;
            if (r2 === r4) { block = 167; continue; }
            r4 = r3.visible;
            if (r2 >= r4) { block = 114; continue; }
            r5 = r3.chars;
            r4 = r5.slice;
            r0 = 0;
            r6 = Reflect.apply(r4, r5, [r0, r2]);
            r5 = r6.join;
            r4 = "";
            r4 = Reflect.apply(r5, r6, [r4]);
            block = 165; continue;
          case 114:
            r5 = r3.snapshot;
            r6 = r5.text;
            r8 = r3.chars;
            r7 = r8.slice;
            r5 = r3.visible;
            r8 = Reflect.apply(r7, r8, [r5, r2]);
            r7 = r8.join;
            r5 = "";
            r5 = Reflect.apply(r7, r8, [r5]);
            r4 = r6 + r5;
          case 165:
            block = 172; continue;
          case 167:
            r4 = r3.text;
          case 172:
            r5 = r3.chars;
            r5 = r5.length;
            r1 = r2 < r5;
            r3.visible = r2;
            r2 = r3.snapshot;
            r2 = r2.text;
            if (!(r2 === r4)) { block = 223; continue; }
            r2 = r3.snapshot;
            r2 = r2.pending;
            if (r2 === r1) { block = 243; continue; }
          case 223:
            r2 = {text: null, pending: null};
            r2.text = r4;
            r2.pending = r1;
            r3.snapshot = r2;
          case 243:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F27801 · target
  function make27801(env) {
    return H.capture(function target(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = arg1;
              r4 = arg2;
              if (!r5) { block = 27; continue; }
              r1 = r4.startsWith;
              r0 = r5.text;
              r0 = Reflect.apply(r1, r4, [r0]);
              if (r0) { block = 47; continue; }
            case 27:
              handler = -1;
              r0 = globalThis;
              r1 = H.globalValue("Array");
              r0 = r1.from;
              r3 = Reflect.apply(r0, r1, [r4]);
              block = 139; continue;
            case 47:
              handler = -1;
              r6 = r5.chars;
              r1 = r4.length;
              r0 = r5.text;
              r0 = r0.length;
              r3 = r6;
              if (!(r1 > r0)) { block = 139; continue; }
              r1 = r4.slice;
              r0 = r5.text;
              r0 = r0.length;
              r0 = Reflect.apply(r1, r4, [r0]);
              r2 = r0;
              r1 = H.begin(r2);
              r0 = void 0;
            case 103:
              handler = -1;
              r7 = r2;
              step = H.next(r1); if (step) { r8 = step.value; } else { r1 = r8 = void 0; };
              r7 = r1;
              r3 = r6;
              if (r7 === r0) { block = 139; continue; }
              handler = 132;
              r7 = r6.push;
              r7 = Reflect.apply(r7, r6, [r8]);
              block = 103; continue;
            case 132:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 139:
              handler = -1;
              r1 = env;
              r2 = null;
              r0 = r5;
              if (!(r0 == r2)) { block = 230; continue; }
              r2 = {text: "", chars: null, shown: null, visible: 0, at: null, deadline: null, snapshot: null};
              r6 = [];
              r2.chars = r6;
              r7 = r3.length;
              r6 = 3;
              r7 = r7 <= r6;
              r6 = 1;
              if (!r7) { block = 192; continue; }
              r6 = r3.length;
            case 192:
              handler = -1;
              r2.shown = r6;
              r7 = r1[0];
              r6 = r7.now;
              r6 = Reflect.apply(r6, r7, []);
              r2.at = r6;
              r6 = {text: "", pending: true};
              r2.snapshot = r6;
              r0 = r2;
            case 230:
              handler = -1;
              r6 = r4.startsWith;
              r2 = r0.text;
              r2 = Reflect.apply(r6, r4, [r2]);
              if (!r5) { block = 281; continue; }
              r5 = r5.snapshot;
              r5 = r5.pending;
              if (r5) { block = 281; continue; }
              r6 = r1[0];
              r5 = r6.now;
              r5 = Reflect.apply(r5, r6, []);
              r0.at = r5;
            case 281:
              handler = -1;
              if (r2) { block = 308; continue; }
              r5 = 0;
              r0.visible = r5;
              r5 = {text: "", pending: true};
              r0.snapshot = r5;
            case 308:
              handler = -1;
              r5 = globalThis;
              r8 = H.globalValue("Math");
              r7 = r8.min;
              if (r2) { block = 340; continue; }
              r5 = r3.length;
              r2 = 1;
              r5 = Reflect.apply(r7, r8, [r2, r5]);
              block = 357; continue;
            case 340:
              handler = -1;
              r6 = r0.shown;
              r2 = r3.length;
              r5 = Reflect.apply(r7, r8, [r6, r2]);
            case 357:
              handler = -1;
              r2 = arg3;
              r0.shown = r5;
              r0.text = r4;
              r0.chars = r3;
              r4 = r3.length;
              if (r2) { block = 394; continue; }
              r0.shown = r4;
              block = 434; continue;
            case 394:
              handler = -1;
              r2 = r0.shown;
              r5 = r4 - r2;
              r2 = env.p;
              r4 = r2[1];
              if (!(r5 >= r4)) { block = 434; continue; }
              r3 = r3.length;
              r2 = r2[2];
              r2 = r3 - r2;
              r0.shown = r2;
            case 434:
              handler = -1;
              r2 = r1[6];
              r1 = void 0;
              r1 = Reflect.apply(r2, r1, [r0]);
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

  // F27802 · tick
  function make27802(env) {
    return H.capture(function tick() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = void 0;
              r22 = void 0;
              r21 = void 0;
              r20 = void 0;
              r19 = void 0;
              r18 = void 0;
              r17 = void 0;
              r16 = void 0;
              r15 = void 0;
              r14 = void 0;
              r13 = void 0;
              r12 = null;
              r1[2] = r12;
              r2 = r1[3];
              if (r2) { block = 683; continue; }
              r3 = r1[0];
              r2 = r3.now;
              r11 = Reflect.apply(r2, r3, []);
              r3 = r1[1];
              r2 = r3.values;
              r2 = Reflect.apply(r2, r3, []);
              r10 = r2;
              r3 = H.begin(r10);
              r7 = 1;
              r6 = globalThis;
              r5 = 0;
              r4 = env.p;
              r2 = 1000;
            case 89:
              handler = -1;
              r23 = r10;
              step = H.next(r3); if (step) { r23 = step.value; } else { r3 = r23 = void 0; };
              r24 = r3;
              if (r24 === r0) { block = 673; continue; }
              handler = 666;
              r22 = r23;
              r23 = r23.motion;
              if (!r23) { block = 661; continue; }
              r23 = r22;
              r23 = r23.listeners;
              r23 = r23.size;
              if (r23 === r5) { block = 661; continue; }
              r21 = false;
              r23 = r22;
              r24 = r23.draft;
              r25 = [];
              r25[0] = r24;
              r24 = r23.messages;
              r23 = r24.values;
              r32 = Reflect.apply(r23, r24, []);
              r33 = r25;
              r31 = r7;
              r23 = H.append(r33, r32, r31);
              r23 = r25;
              r24 = H.begin(r23);
            case 191:
              handler = 666;
              r25 = r23;
              step = H.next(r24); if (step) { r25 = step.value; } else { r24 = r25 = void 0; };
              r26 = r24;
              if (r26 === r0) { block = 491; continue; }
              handler = 484;
              r20 = r25;
              if (!r25) { block = 231; continue; }
              r25 = r20;
              r25 = r25.snapshot;
              r25 = r25.pending;
              if (r25) { block = 233; continue; }
            case 231:
              handler = 484;
              block = 191; continue;
            case 233:
              handler = 484;
              r25 = r20;
              r19 = r25.snapshot;
              r26 = r25.chars;
              r27 = r26.length;
              r26 = r25.shown;
              r28 = r27 - r26;
              r18 = r28;
              r29 = H.globalValue("Math");
              r27 = r29.max;
              r26 = r25.at;
              r26 = r11 - r26;
              r27 = Reflect.apply(r27, r29, [r5, r26]);
              r17 = r27;
              r26 = r4[6];
              r26 = Reflect.apply(r26, r0, [r28]);
              r26 = r26 * r27;
              r16 = r26 / r2;
              r25 = r25.deadline;
              if (r25 === r12) { block = 392; continue; }
              r25 = r20;
              r26 = r25.deadline;
              r25 = r25.at;
              r29 = r26 - r25;
              r15 = r29;
              r28 = H.globalValue("Math");
              r27 = r28.max;
              r26 = r16;
              r25 = r17;
              if (r29 <= r25) { block = 383; continue; }
              r29 = r18;
              r25 = r17;
              r29 = r29 * r25;
              r25 = r15;
              r25 = r29 / r25;
              block = 386; continue;
            case 383:
              handler = 484;
              r25 = r18;
            case 386:
              handler = 484;
              r16 = Reflect.apply(r27, r28, [r26, r25]);
            case 392:
              handler = 484;
              r26 = r20;
              r29 = H.globalValue("Math");
              r28 = r29.min;
              r25 = r26.chars;
              r27 = r25.length;
              r30 = r26.shown;
              r25 = r16;
              r25 = r30 + r25;
              r25 = Reflect.apply(r28, r29, [r27, r25]);
              r26.shown = r25;
              r26.at = r11;
              r25 = r1[6];
              r25 = Reflect.apply(r25, r0, [r26]);
              r25 = r21;
              if (r25) { block = 479; continue; }
              r26 = r19;
              r25 = r20;
              r25 = r25.snapshot;
              r21 = r26 !== r25;
            case 479:
              handler = 484;
              block = 191; continue;
            case 484:
              handler = 666;
              r23 = caught;
              H.close(r24, true);
              throw r23;
            case 491:
              handler = 666;
              r23 = r22;
              r25 = r23.messages;
              r23 = r25;
              r24 = H.begin(r23);
            case 505:
              handler = 666;
              r25 = r23;
              step = H.next(r24); if (step) { r26 = step.value; } else { r24 = r26 = void 0; };
              r25 = r24;
              if (r25 === r0) { block = 638; continue; }
              handler = 631;
              r28 = r26;
              r25 = H.begin(r28);
              r26 = r28;
              step = H.next(r25); if (step) { r29 = step.value; } else { r25 = r29 = void 0; };
              r26 = r25;
              r26 = r26 === r0;
              r27 = void 0;
              if (r26) { block = 547; continue; }
              r27 = r29;
            case 547:
              handler = 631;
              r14 = r27;
              r27 = void 0;
              if (r26) { block = 580; continue; }
              step = H.next(r25); if (step) { r29 = step.value; } else { r25 = r29 = void 0; };
              r28 = r25;
              r28 = r28 === r0;
              r27 = void 0;
              r26 = r28;
              if (r28) { block = 580; continue; }
              r27 = r29;
              r26 = r28;
            case 580:
              handler = 631;
              r13 = r27;
              if (r26) { block = 589; continue; }
              H.close(r25, false);
            case 589:
              handler = 631;
              r25 = r13;
              r25 = r25.snapshot;
              r25 = r25.pending;
              if (r25) { block = 629; continue; }
              r25 = r22;
              r27 = r25.messages;
              r26 = r27.delete;
              r25 = r14;
              r25 = Reflect.apply(r26, r27, [r25]);
              r21 = true;
            case 629:
              handler = 631;
              block = 505; continue;
            case 631:
              handler = 666;
              r23 = caught;
              H.close(r24, true);
              throw r23;
            case 638:
              handler = 666;
              r23 = r21;
              if (!r23) { block = 656; continue; }
              r24 = r1[5];
              r23 = r22;
              r23 = Reflect.apply(r24, r0, [r23]);
            case 656:
              handler = 666;
              block = 89; continue;
            case 661:
              handler = 666;
              block = 89; continue;
            case 666:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 673:
              handler = -1;
              r1 = r1[9];
              r1 = Reflect.apply(r1, r0, []);
              return r0;
            case 683:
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

  // F27803 · wake
  function make27803(env) {
    return H.capture(function wake() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = env;
      r2 = r3[3];
      if (!(r2)) {
        r5 = r3[1];
        r4 = r5.values;
        r10 = Reflect.apply(r4, r5, []);
        r6 = [];
        r9 = 0;
        r11 = r6;
        r0 = H.append(r11, r10, r9);
        r5 = r6.some;
        r2 = void 0;
        r4 = make34467(r2);
        r4 = Reflect.apply(r5, r6, [r4]);
        if (r4) {
          r5 = r3[2];
          r1 = null;
          if (!(!(r5 === r1))) {
            r7 = r3[0];
            r6 = r7.schedule;
            r5 = r3[8];
            r8 = env.p;
            r1 = r8[0];
            r5 = Reflect.apply(r6, r7, [r5, r1]);
            r3[2] = r5;
          }
        }
        if (!(r4)) {
          r4 = r3[2];
          r1 = null;
          if (!(r4 === r1)) {
            r6 = r3[0];
            r5 = r6.cancel;
            r4 = r3[2];
            r4 = Reflect.apply(r5, r6, [r4]);
            r3[2] = r1;
          }
        }
        return r2;
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  // F27804 · resumeReveal
  function make27804(env) {
    return H.capture(function resumeReveal() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = void 0;
              r5 = void 0;
              r3 = r1[4];
              r2 = null;
              if (r3 === r2) { block = 40; continue; }
              r6 = r1[0];
              r4 = r6.cancel;
              r3 = r1[4];
              r3 = Reflect.apply(r4, r6, [r3]);
              r1[4] = r2;
            case 40:
              handler = -1;
              r2 = r1[3];
              if (r2) { block = 49; continue; }
              return r0;
            case 49:
              handler = -1;
              r2 = false;
              r1[3] = r2;
              r3 = r1[1];
              r2 = r3.values;
              r2 = Reflect.apply(r2, r3, []);
              r4 = r2;
              r3 = H.begin(r4);
              r2 = 0;
            case 76:
              handler = -1;
              r6 = r4;
              step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
              r7 = r3;
              if (r7 === r0) { block = 129; continue; }
              handler = 122;
              r5 = r6;
              r6 = r6.listeners;
              r6 = r6.size;
              if (!(r6 > r2)) { block = 120; continue; }
              r7 = r1[5];
              r6 = r5;
              r6 = Reflect.apply(r7, r0, [r6]);
            case 120:
              handler = 122;
              block = 76; continue;
            case 122:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 129:
              handler = -1;
              r1 = r1[9];
              r1 = Reflect.apply(r1, r0, []);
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

  // F27805 · notify
  function make27805(env) {
    return H.capture(function notify(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r0 = r0[3];
              if (r0) { block = 69; continue; }
              r0 = arg1;
              r6 = r0.listeners;
              r0 = [];
              r5 = 0;
              r7 = r0;
              r1 = H.append(r7, r6, r5);
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 40:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 67; continue; }
              handler = 60;
              r3 = Reflect.apply(r3, r0, []);
              block = 40; continue;
            case 60:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 67:
              handler = -1;
              return r0;
            case 69:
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

  // F27806 · pause
  function make27806(env) {
    return H.capture(function pause() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r2 = r3[2];
      r0 = null;
      if (!(r2 === r0)) {
        r5 = r3[0];
        r4 = r5.cancel;
        r2 = r3[2];
        r2 = Reflect.apply(r4, r5, [r2]);
        r3[2] = r0;
      }
      r1 = true;
      r3[3] = r1;
      r2 = r3[4];
      if (!(r2 === r0)) {
        r5 = r3[0];
        r4 = r5.cancel;
        r2 = r3[4];
        r2 = Reflect.apply(r4, r5, [r2]);
      }
      r5 = r3[0];
      r4 = r5.schedule;
      r2 = r3[10];
      r6 = env.p;
      r0 = r6[4];
      r2 = Reflect.apply(r4, r5, [r2, r0]);
      r3[4] = r2;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F27807 · begin
  function make27807(env) {
    return H.capture(function begin(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r4 = env;
      r9 = arg1;
      r6 = r4[1];
      r5 = r6.get;
      r7 = Reflect.apply(r5, r6, [r9]);
      if (!(r7)) {
        r5 = {armed: false, motion: true, draft: null, retired: null, messages: null, settled: null, listeners: null};
        r8 = globalThis;
        r10 = H.globalValue("Map");
        r11 = void 0;
        r15 = r11;
        r10 = Reflect.construct(r10, []);
        r10 = H.isObject(r10) ? r10 : r11;
        r5.messages = r10;
        r10 = H.globalValue("Set");
        r11 = void 0;
        r15 = r11;
        r10 = Reflect.construct(r10, []);
        r10 = H.isObject(r10) ? r10 : r11;
        r5.settled = r10;
        r8 = H.globalValue("Set");
        r10 = void 0;
        r15 = r10;
        r8 = Reflect.construct(r8, []);
        r8 = H.isObject(r8) ? r8 : r10;
        r5.listeners = r8;
        r8 = r6.set;
        r8 = Reflect.apply(r8, r6, [r9, r5]);
        r7 = r5;
      }
      r2 = true;
      r7.armed = r2;
      r3 = null;
      r7.draft = r3;
      r7.retired = r3;
      r8 = r7.settled;
      r5 = r8.clear;
      r5 = Reflect.apply(r5, r8, []);
      r5 = r4[5];
      r2 = void 0;
      r1 = Reflect.apply(r5, r2, [r7]);
      r1 = r4[3];
      if (!(r1)) {
        r5 = r6.values;
        r13 = Reflect.apply(r5, r6, []);
        r7 = [];
        r12 = 0;
        r14 = r7;
        r0 = H.append(r14, r13, r12);
        r6 = r7.some;
        r5 = make34467(r2);
        r5 = Reflect.apply(r6, r7, [r5]);
        if (r5) {
          r6 = r4[2];
          if (!(!(r6 === r3))) {
            r8 = r4[0];
            r7 = r8.schedule;
            r6 = r4[8];
            r9 = env.p;
            r1 = r9[0];
            r6 = Reflect.apply(r7, r8, [r6, r1]);
            r4[2] = r6;
          }
        }
        if (!(r5)) {
          r5 = r4[2];
          if (!(r5 === r3)) {
            r7 = r4[0];
            r6 = r7.cancel;
            r5 = r4[2];
            r5 = Reflect.apply(r6, r7, [r5]);
            r4[2] = r3;
          }
        }
      }
      return r2;
    }, env);
  }

  // F27808 · update
  function make27808(env) {
    return H.capture(function update(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r8 = arg1;
            r5 = r3[1];
            r4 = r5.get;
            r6 = Reflect.apply(r4, r5, [r8]);
            if (r6) { block = 124; continue; }
            r4 = {armed: false, motion: true, draft: null, retired: null, messages: null, settled: null, listeners: null};
            r7 = globalThis;
            r9 = H.globalValue("Map");
            r10 = void 0;
            r14 = r10;
            r9 = Reflect.construct(r9, []);
            r9 = H.isObject(r9) ? r9 : r10;
            r4.messages = r9;
            r9 = H.globalValue("Set");
            r10 = void 0;
            r14 = r10;
            r9 = Reflect.construct(r9, []);
            r9 = H.isObject(r9) ? r9 : r10;
            r4.settled = r9;
            r7 = H.globalValue("Set");
            r9 = void 0;
            r14 = r9;
            r7 = Reflect.construct(r7, []);
            r7 = H.isObject(r7) ? r7 : r9;
            r4.listeners = r7;
            r7 = r5.set;
            r7 = Reflect.apply(r7, r5, [r8, r4]);
            r6 = r4;
          case 124:
            r4 = r6.armed;
            if (!r4) { block = 139; continue; }
            r9 = arg2;
            if (r9) { block = 143; continue; }
          case 139:
            r2 = void 0;
            return r2;
          case 143:
            r8 = r3[7];
            r7 = r6.draft;
            r4 = r6.motion;
            r2 = void 0;
            r4 = Reflect.apply(r8, r2, [r7, r9, r4]);
            r6.draft = r4;
            r4 = r3[5];
            r1 = Reflect.apply(r4, r2, [r6]);
            r1 = r3[3];
            if (r1) { block = 307; continue; }
            r4 = r5.values;
            r12 = Reflect.apply(r4, r5, []);
            r6 = [];
            r11 = 0;
            r13 = r6;
            r0 = H.append(r13, r12, r11);
            r5 = r6.some;
            r4 = make34467(r2);
            r4 = Reflect.apply(r5, r6, [r4]);
            if (!r4) { block = 271; continue; }
            r5 = r3[2];
            r1 = null;
            if (!(r5 === r1)) { block = 271; continue; }
            r7 = r3[0];
            r6 = r7.schedule;
            r5 = r3[8];
            r8 = env.p;
            r1 = r8[0];
            r5 = Reflect.apply(r6, r7, [r5, r1]);
            r3[2] = r5;
          case 271:
            if (r4) { block = 307; continue; }
            r4 = r3[2];
            r1 = null;
            if (r4 === r1) { block = 307; continue; }
            r6 = r3[0];
            r5 = r6.cancel;
            r4 = r3[2];
            r4 = Reflect.apply(r5, r6, [r4]);
            r3[2] = r1;
          case 307:
            return r2;
        }
      }
    }, env);
  }

  // F27809 · finish
  function make27809(env) {
    return H.capture(function finish(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r4 = env;
      r6 = r4[1];
      r7 = r6.get;
      r5 = arg1;
      r8 = Reflect.apply(r7, r6, [r5]);
      r3 = null;
      r1 = r8 == r3;
      r2 = void 0;
      r5 = void 0;
      if (!(r1)) {
        r5 = r8.draft;
      }
      if (!(r5)) {
        return r2;
      }
      r10 = r8.draft;
      r7 = r4[0];
      r5 = r7.now;
      r5 = Reflect.apply(r5, r7, []);
      r9 = env.p;
      r1 = r9[3];
      r5 = r5 + r1;
      r10.deadline = r5;
      r5 = r4[5];
      r1 = Reflect.apply(r5, r2, [r8]);
      r1 = r4[3];
      if (!(r1)) {
        r5 = r6.values;
        r12 = Reflect.apply(r5, r6, []);
        r8 = [];
        r11 = 0;
        r13 = r8;
        r0 = H.append(r13, r12, r11);
        r6 = r8.some;
        r5 = make34467(r2);
        r5 = Reflect.apply(r6, r8, [r5]);
        if (r5) {
          r6 = r4[2];
          if (!(!(r6 === r3))) {
            r8 = r7.schedule;
            r6 = r4[8];
            r1 = r9[0];
            r6 = Reflect.apply(r8, r7, [r6, r1]);
            r4[2] = r6;
          }
        }
        if (!(r5)) {
          r5 = r4[2];
          if (!(r5 === r3)) {
            r6 = r7.cancel;
            r5 = r4[2];
            r5 = Reflect.apply(r6, r7, [r5]);
            r4[2] = r3;
          }
        }
      }
      return r2;
    }, env);
  }

  // F27810 · retire
  function make27810(env) {
    return H.capture(function retire(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r4 = env;
      r9 = arg1;
      r6 = r4[1];
      r5 = r6.get;
      r7 = Reflect.apply(r5, r6, [r9]);
      if (!(r7)) {
        r5 = {armed: false, motion: true, draft: null, retired: null, messages: null, settled: null, listeners: null};
        r8 = globalThis;
        r10 = H.globalValue("Map");
        r11 = void 0;
        r15 = r11;
        r10 = Reflect.construct(r10, []);
        r10 = H.isObject(r10) ? r10 : r11;
        r5.messages = r10;
        r10 = H.globalValue("Set");
        r11 = void 0;
        r15 = r11;
        r10 = Reflect.construct(r10, []);
        r10 = H.isObject(r10) ? r10 : r11;
        r5.settled = r10;
        r8 = H.globalValue("Set");
        r10 = void 0;
        r15 = r10;
        r8 = Reflect.construct(r8, []);
        r8 = H.isObject(r8) ? r8 : r10;
        r5.listeners = r8;
        r8 = r6.set;
        r8 = Reflect.apply(r8, r6, [r9, r5]);
        r7 = r5;
      }
      r5 = r7.draft;
      if (r5) {
        r5 = r7.draft;
        r7.retired = r5;
      }
      r3 = null;
      r7.draft = r3;
      r5 = r4[5];
      r2 = void 0;
      r1 = Reflect.apply(r5, r2, [r7]);
      r1 = r4[3];
      if (!(r1)) {
        r5 = r6.values;
        r13 = Reflect.apply(r5, r6, []);
        r7 = [];
        r12 = 0;
        r14 = r7;
        r0 = H.append(r14, r13, r12);
        r6 = r7.some;
        r5 = make34467(r2);
        r5 = Reflect.apply(r6, r7, [r5]);
        if (r5) {
          r6 = r4[2];
          if (!(!(r6 === r3))) {
            r8 = r4[0];
            r7 = r8.schedule;
            r6 = r4[8];
            r9 = env.p;
            r1 = r9[0];
            r6 = Reflect.apply(r7, r8, [r6, r1]);
            r4[2] = r6;
          }
        }
        if (!(r5)) {
          r5 = r4[2];
          if (!(r5 === r3)) {
            r7 = r4[0];
            r6 = r7.cancel;
            r5 = r4[2];
            r5 = Reflect.apply(r6, r7, [r5]);
            r4[2] = r3;
          }
        }
      }
      return r2;
    }, env);
  }

  // F27811 · settle
  function make27811(env) {
    return H.capture(function settle(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r16 = env;
            r21 = arg1;
            r20 = r16[1];
            r17 = r20.get;
            r18 = Reflect.apply(r17, r20, [r21]);
            if (r18) { block = 124; continue; }
            r17 = {armed: false, motion: true, draft: null, retired: null, messages: null, settled: null, listeners: null};
            r19 = globalThis;
            r22 = H.globalValue("Map");
            r23 = void 0;
            r31 = r23;
            r22 = Reflect.construct(r22, []);
            r22 = H.isObject(r22) ? r22 : r23;
            r17.messages = r22;
            r22 = H.globalValue("Set");
            r23 = void 0;
            r31 = r23;
            r22 = Reflect.construct(r22, []);
            r22 = H.isObject(r22) ? r22 : r23;
            r17.settled = r22;
            r19 = H.globalValue("Set");
            r22 = void 0;
            r31 = r22;
            r19 = Reflect.construct(r19, []);
            r19 = H.isObject(r19) ? r19 : r22;
            r17.listeners = r19;
            r19 = r20.set;
            r19 = Reflect.apply(r19, r20, [r21, r17]);
            r18 = r17;
          case 124:
            r17 = r18.armed;
            if (!r17) { block = 841; continue; }
            r21 = arg3;
            if (!r21) { block = 841; continue; }
            r23 = arg2;
            r19 = r18.settled;
            r17 = r19.has;
            r17 = Reflect.apply(r17, r19, [r23]);
            if (r17) { block = 841; continue; }
            r19 = r18.settled;
            r17 = r19.add;
            r17 = Reflect.apply(r17, r19, [r23]);
            r20 = r18.draft;
            r15 = null;
            if (!(r20 == r15)) { block = 204; continue; }
            r20 = r18.retired;
          case 204:
            r19 = r18.motion;
            if (!r20) { block = 615; continue; }
            r22 = r21.startsWith;
            r17 = r20.text;
            r17 = Reflect.apply(r22, r21, [r17]);
            if (r17) { block = 615; continue; }
            r25 = globalThis;
            r22 = H.globalValue("Array");
            r17 = r22.from;
            r24 = Reflect.apply(r17, r22, [r21]);
            r17 = r20.chars;
            r17 = r17.length;
            r12 = 0;
            r13 = r12 < r17;
            r3 = 1;
            r4 = 0;
            r6 = 0;
            r5 = 0;
            if (!r13) { block = 549; continue; }
          case 287:
            r26 = new RegExp("\\s", "");
            r22 = r26.test;
            r17 = r20.chars;
            r17 = r17[r5];
            r17 = Reflect.apply(r22, r26, [r17]);
            r11 = r4;
            r7 = r6;
            r8 = r5;
            if (r17) { block = 509; continue; }
            r17 = r24.length;
            r2 = r7;
            if (!(r7 < r17)) { block = 438; continue; }
            r26 = new RegExp("\\s", "");
            r22 = r26.test;
            r17 = r24[r7];
            r17 = Reflect.apply(r22, r26, [r17]);
            r0 = r7;
            r2 = r0;
            if (!r17) { block = 438; continue; }
          case 385:
            r1 = r0 + r3;
            r17 = r24.length;
            r2 = r1;
            if (!(r1 < r17)) { block = 438; continue; }
            r26 = new RegExp("\\s", "");
            r22 = r26.test;
            r17 = r24[r1];
            r17 = Reflect.apply(r22, r26, [r17]);
            r0 = r1;
            r2 = r0;
            if (r17) { block = 385; continue; }
          case 438:
            r17 = r20.chars;
            r22 = r17[r8];
            r17 = r24[r2];
            if (!(r22 === r17)) { block = 494; continue; }
            r10 = r8 + r3;
            r9 = r2 + r3;
            r17 = r20.shown;
            r0 = r11;
            r1 = r9;
            r2 = r10;
            if (!(r2 <= r17)) { block = 519; continue; }
            r0 = r9;
            r1 = r0;
            r2 = r10;
            block = 519; continue;
          case 494:
            r17 = r16[7];
            r13 = void 0;
            r22 = Reflect.apply(r17, r13, [r15, r21, r19]);
            block = 628; continue;
          case 509:
            r2 = r8 + r3;
            r0 = r11;
            r1 = r7;
          case 519:
            r17 = r20.chars;
            r17 = r17.length;
            r4 = r0;
            r6 = r1;
            r5 = r2;
            r12 = r4;
            if (r5 < r17) { block = 287; continue; }
          case 549:
            r17 = r16[7];
            r13 = void 0;
            r17 = Reflect.apply(r17, r13, [r15, r21, r19]);
            if (r19) { block = 572; continue; }
            r24 = r24.length;
            block = 595; continue;
          case 572:
            r27 = H.globalValue("Math");
            r26 = r27.max;
            r25 = r17.shown;
            r24 = Reflect.apply(r26, r27, [r25, r12]);
          case 595:
            r17.shown = r24;
            r24 = r16[6];
            r13 = Reflect.apply(r24, r13, [r17]);
            r22 = r17;
            block = 628; continue;
          case 615:
            r17 = r16[7];
            r13 = void 0;
            r22 = Reflect.apply(r17, r13, [r20, r21, r19]);
          case 628:
            r19 = r16[0];
            r17 = r19.now;
            r17 = Reflect.apply(r17, r19, []);
            r21 = env.p;
            r13 = r21[3];
            r17 = r17 + r13;
            r22.deadline = r17;
            r17 = r19.now;
            r17 = Reflect.apply(r17, r19, []);
            r22.at = r17;
            r18.draft = r15;
            r18.retired = r15;
            r17 = r22.snapshot;
            r17 = r17.pending;
            if (!r17) { block = 715; continue; }
            r20 = r18.messages;
            r17 = r20.set;
            r17 = Reflect.apply(r17, r20, [r23, r22]);
          case 715:
            r17 = r16[5];
            r13 = void 0;
            r14 = Reflect.apply(r17, r13, [r18]);
            r14 = r16[3];
            if (r14) { block = 839; continue; }
            r18 = r16[1];
            r17 = r18.values;
            r29 = Reflect.apply(r17, r18, []);
            r20 = [];
            r28 = 0;
            r30 = r20;
            r12 = H.append(r30, r29, r28);
            r18 = r20.some;
            r17 = make34467(r13);
            r17 = Reflect.apply(r18, r20, [r17]);
            if (!r17) { block = 809; continue; }
            r18 = r16[2];
            if (!(r18 === r15)) { block = 809; continue; }
            r20 = r19.schedule;
            r18 = r16[8];
            r14 = r21[0];
            r18 = Reflect.apply(r20, r19, [r18, r14]);
            r16[2] = r18;
          case 809:
            if (r17) { block = 839; continue; }
            r17 = r16[2];
            if (r17 === r15) { block = 839; continue; }
            r18 = r19.cancel;
            r17 = r16[2];
            r17 = Reflect.apply(r18, r19, [r17]);
            r16[2] = r15;
          case 839:
            return r13;
          case 841:
            r13 = void 0;
            return r13;
        }
      }
    }, env);
  }

  // F27812 · snapshot
  function make27812(env) {
    return H.capture(function snapshot(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r9 = arg2;
      r3 = env;
      r5 = r3[1];
      r4 = r5.get;
      r3 = arg1;
      r4 = Reflect.apply(r4, r5, [r3]);
      r1 = void 0;
      if (!(r9 === r1)) {
        r5 = null;
        r0 = r4 == r5;
        r3 = void 0;
        if (!(r0)) {
          r7 = r4.messages;
          r6 = r7.get;
          r6 = Reflect.apply(r6, r7, [r9]);
          r0 = r6 == r5;
          r3 = void 0;
          if (!(r0)) {
            r3 = r6.snapshot;
          }
        }
        if (!(!(r3 == r5))) {
          r0 = r4 == r5;
          r6 = void 0;
          if (!(r0)) {
            r8 = r4.settled;
            r7 = r8.has;
            r6 = Reflect.apply(r7, r8, [r9]);
          }
          r5 = null;
          if (r6) {
            r6 = env.p;
            r5 = r6[5];
          }
          r3 = r5;
        }
        return r3;
      }
      r0 = null;
      r2 = r4 == r0;
      r3 = void 0;
      if (!(r2)) {
        r4 = r4.draft;
        r2 = r4 == r0;
        r3 = void 0;
        if (!(r2)) {
          r3 = r4.snapshot;
        }
      }
      if (!(!(r3 == r0))) {
        r3 = null;
      }
      return r3;
    }, env);
  }

  // F27813 · subscribe
  function make27813(env) {
    return H.capture(function subscribe(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r3 = env;
      r2 = H.scope(env);
      r9 = arg1;
      r2[0] = r9;
      r7 = arg2;
      r2[1] = r7;
      r5 = r3[1];
      r4 = r5.get;
      r4 = Reflect.apply(r4, r5, [r9]);
      if (!(r4)) {
        r6 = {armed: false, motion: true, draft: null, retired: null, messages: null, settled: null, listeners: null};
        r8 = globalThis;
        r10 = H.globalValue("Map");
        r11 = void 0;
        r15 = r11;
        r10 = Reflect.construct(r10, []);
        r10 = H.isObject(r10) ? r10 : r11;
        r6.messages = r10;
        r10 = H.globalValue("Set");
        r11 = void 0;
        r15 = r11;
        r10 = Reflect.construct(r10, []);
        r10 = H.isObject(r10) ? r10 : r11;
        r6.settled = r10;
        r8 = H.globalValue("Set");
        r10 = void 0;
        r15 = r10;
        r8 = Reflect.construct(r8, []);
        r8 = H.isObject(r8) ? r8 : r10;
        r6.listeners = r8;
        r8 = r5.set;
        r8 = Reflect.apply(r8, r5, [r9, r6]);
        r4 = r6;
      }
      r2[2] = r4;
      r6 = r4.listeners;
      r4 = r6.add;
      r4 = Reflect.apply(r4, r6, [r7]);
      r1 = r3[3];
      if (!(r1)) {
        r4 = r5.values;
        r13 = Reflect.apply(r4, r5, []);
        r6 = [];
        r12 = 0;
        r14 = r6;
        r0 = H.append(r14, r13, r12);
        r5 = r6.some;
        r1 = void 0;
        r4 = make34467(r1);
        r4 = Reflect.apply(r5, r6, [r4]);
        if (r4) {
          r5 = r3[2];
          r1 = null;
          if (!(!(r5 === r1))) {
            r7 = r3[0];
            r6 = r7.schedule;
            r5 = r3[8];
            r8 = env.p;
            r1 = r8[0];
            r5 = Reflect.apply(r6, r7, [r5, r1]);
            r3[2] = r5;
          }
        }
        if (!(r4)) {
          r4 = r3[2];
          r1 = null;
          if (!(r4 === r1)) {
            r6 = r3[0];
            r5 = r6.cancel;
            r4 = r3[2];
            r4 = Reflect.apply(r5, r6, [r4]);
            r3[2] = r1;
          }
        }
      }
      r2 = make34468(r2);
      return r2;
    }, env);
  }

  // F27814 · motion
  function make27814(env) {
    return H.capture(function motion(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r2 = env;
      r7 = arg1;
      r4 = r2[1];
      r3 = r4.get;
      r5 = Reflect.apply(r3, r4, [r7]);
      if (!(r5)) {
        r3 = {armed: false, motion: true, draft: null, retired: null, messages: null, settled: null, listeners: null};
        r6 = globalThis;
        r8 = H.globalValue("Map");
        r9 = void 0;
        r13 = r9;
        r8 = Reflect.construct(r8, []);
        r8 = H.isObject(r8) ? r8 : r9;
        r3.messages = r8;
        r8 = H.globalValue("Set");
        r9 = void 0;
        r13 = r9;
        r8 = Reflect.construct(r8, []);
        r8 = H.isObject(r8) ? r8 : r9;
        r3.settled = r8;
        r6 = H.globalValue("Set");
        r8 = void 0;
        r13 = r8;
        r6 = Reflect.construct(r6, []);
        r6 = H.isObject(r6) ? r6 : r8;
        r3.listeners = r6;
        r6 = r4.set;
        r6 = Reflect.apply(r6, r4, [r7, r3]);
        r5 = r3;
      }
      r3 = arg2;
      r5.motion = r3;
      if (!(r3)) {
        r3 = r5.draft;
        if (r3) {
          r6 = r5.draft;
          r3 = r5.draft;
          r3 = r3.chars;
          r3 = r3.length;
          r6.shown = r3;
          r6 = r2[6];
          r3 = r5.draft;
          r1 = void 0;
          r1 = Reflect.apply(r6, r1, [r3]);
        }
        r6 = r5.messages;
        r3 = r6.clear;
        r3 = Reflect.apply(r3, r6, []);
        r3 = r2[5];
        r1 = void 0;
        r1 = Reflect.apply(r3, r1, [r5]);
      }
      r1 = r2[3];
      if (!(r1)) {
        r3 = r4.values;
        r11 = Reflect.apply(r3, r4, []);
        r5 = [];
        r10 = 0;
        r12 = r5;
        r0 = H.append(r12, r11, r10);
        r4 = r5.some;
        r1 = void 0;
        r3 = make34467(r1);
        r3 = Reflect.apply(r4, r5, [r3]);
        if (r3) {
          r4 = r2[2];
          r1 = null;
          if (!(!(r4 === r1))) {
            r6 = r2[0];
            r5 = r6.schedule;
            r4 = r2[8];
            r7 = env.p;
            r1 = r7[0];
            r4 = Reflect.apply(r5, r6, [r4, r1]);
            r2[2] = r4;
          }
        }
        if (!(r3)) {
          r3 = r2[2];
          r1 = null;
          if (!(r3 === r1)) {
            r5 = r2[0];
            r4 = r5.cancel;
            r3 = r2[2];
            r3 = Reflect.apply(r4, r5, [r3]);
            r2[2] = r1;
          }
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F27815 · release
  function make27815(env) {
    return H.capture(function release(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r4 = env;
      r7 = arg1;
      r6 = r4[1];
      r5 = r6.get;
      r5 = Reflect.apply(r5, r6, [r7]);
      if (!(r5)) {
        r1 = void 0;
        return r1;
      }
      r1 = false;
      r5.armed = r1;
      r3 = null;
      r5.draft = r3;
      r5.retired = r3;
      r9 = r5.messages;
      r8 = r9.clear;
      r8 = Reflect.apply(r8, r9, []);
      r9 = r5.settled;
      r8 = r9.clear;
      r8 = Reflect.apply(r8, r9, []);
      r8 = r4[5];
      r1 = void 0;
      r2 = Reflect.apply(r8, r1, [r5]);
      r5 = r5.listeners;
      r5 = r5.size;
      r0 = 0;
      if (!(!(r5 === r0))) {
        r5 = r6.delete;
        r5 = Reflect.apply(r5, r6, [r7]);
      }
      r2 = r4[3];
      if (!(r2)) {
        r5 = r6.values;
        r11 = Reflect.apply(r5, r6, []);
        r7 = [];
        r12 = r7;
        r10 = 0;
        r0 = H.append(r12, r11, r10);
        r6 = r7.some;
        r5 = make34467(r1);
        r5 = Reflect.apply(r6, r7, [r5]);
        if (r5) {
          r6 = r4[2];
          if (!(!(r6 === r3))) {
            r8 = r4[0];
            r7 = r8.schedule;
            r6 = r4[8];
            r9 = env.p;
            r2 = r9[0];
            r6 = Reflect.apply(r7, r8, [r6, r2]);
            r4[2] = r6;
          }
        }
        if (!(r5)) {
          r5 = r4[2];
          if (!(r5 === r3)) {
            r7 = r4[0];
            r6 = r7.cancel;
            r5 = r4[2];
            r5 = Reflect.apply(r6, r7, [r5]);
            r4[2] = r3;
          }
        }
      }
      return r1;
    }, env);
  }

  // F34467
  function make34467(env) {
    return H.capture(function fn34467(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r5 = arg1;
      r3 = r5.motion;
      if (r3) {
        r4 = r5.listeners;
        r4 = r4.size;
        r0 = 0;
        r3 = r4 > r0;
      }
      if (r3) {
        r6 = r5.draft;
        r1 = null;
        r2 = r6 == r1;
        r1 = void 0;
        r4 = void 0;
        if (!(r2)) {
          r6 = r6.snapshot;
          r4 = r6.pending;
        }
        if (!(r4)) {
          r6 = r5.messages;
          r5 = r6.values;
          r9 = Reflect.apply(r5, r6, []);
          r7 = [];
          r8 = 0;
          r10 = r7;
          r0 = H.append(r10, r9, r8);
          r6 = r7.some;
          r5 = make37612(r1);
          r4 = Reflect.apply(r6, r7, [r5]);
        }
        r3 = r4;
      }
      return r3;
    }, env);
  }

  // F34468
  function make34468(env) {
    return H.capture(function fn34468() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = env;
      r3 = r2[2];
      r6 = r3.listeners;
      r5 = r6.delete;
      r4 = r2[1];
      r4 = Reflect.apply(r5, r6, [r4]);
      r4 = r3.armed;
      if (!(r4)) {
        r3 = r3.listeners;
        r3 = r3.size;
        r0 = 0;
        if (!(!(r3 === r0))) {
          r3 = env.p;
          r4 = r3[1];
          r3 = r4.delete;
          r2 = r2[0];
          r2 = Reflect.apply(r3, r4, [r2]);
        }
      }
      r2 = env.p;
      r1 = r2[3];
      if (!(r1)) {
        r4 = r2[1];
        r3 = r4.values;
        r9 = Reflect.apply(r3, r4, []);
        r5 = [];
        r8 = 0;
        r10 = r5;
        r0 = H.append(r10, r9, r8);
        r4 = r5.some;
        r1 = void 0;
        r3 = make34467(r1);
        r3 = Reflect.apply(r4, r5, [r3]);
        if (r3) {
          r4 = r2[2];
          r1 = null;
          if (!(!(r4 === r1))) {
            r6 = r2[0];
            r5 = r6.schedule;
            r4 = r2[8];
            r7 = r2.p;
            r1 = r7[0];
            r4 = Reflect.apply(r5, r6, [r4, r1]);
            r2[2] = r4;
          }
        }
        if (!(r3)) {
          r3 = r2[2];
          r1 = null;
          if (!(r3 === r1)) {
            r5 = r2[0];
            r4 = r5.cancel;
            r3 = r2[2];
            r3 = Reflect.apply(r4, r5, [r3]);
            r2[2] = r1;
          }
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F37612
  function make37612(env) {
    return H.capture(function fn37612(arg1) {
      const get_snapshot = arg1.snapshot;
      return get_snapshot.pending;
    }, env);
  }

  return make2544(void 0);
};
