// Metro 234 · onmessage
module.exports = function(H) {
  // F235
  function make235(env) {
    return H.capture(function module234(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = H.scope(env);
            r1 = void 0;
            r4 = make4587(r1);
            r5[0] = r4;
            r4 = make4588(r1);
            r5[1] = r4;
            r4 = make4589(r5);
            r5[18] = r4;
            r4 = make4590(r5);
            r5[19] = r4;
            r6 = make4594(r5);
            r5[23] = r6;
            r8 = make4596(r5);
            r5[24] = r8;
            r4 = make4597(r5);
            r5[27] = r4;
            r4 = globalThis;
            r7 = r4.performance;
            if (!(typeof r7 === "object")) { block = 103; continue; }
            r7 = H.globalValue("performance");
            r7 = r7.now;
            if (typeof r7 === "function") { block = 137; continue; }
          case 103:
            r9 = H.globalValue("Date");
            r5[4] = r9;
            r7 = r9.now;
            r7 = Reflect.apply(r7, r9, []);
            r5[5] = r7;
            r9 = make4600(r5);
            r5[2] = r9;
            block = 159; continue;
          case 137:
            r7 = H.globalValue("performance");
            r5[3] = r7;
            r7 = make4599(r5);
            r5[2] = r7;
            r9 = r7;
          case 159:
            r7 = [];
            r5[6] = r7;
            r7 = [];
            r5[7] = r7;
            r15 = 1;
            r5[8] = r15;
            r2 = null;
            r5[9] = r2;
            r13 = 3;
            r5[10] = r13;
            r3 = false;
            r5[11] = r3;
            r5[12] = r3;
            r5[13] = r3;
            r5[14] = r3;
            r10 = r4.setTimeout;
            r7 = null;
            if (!(typeof r10 === "function")) { block = 234; continue; }
            r7 = H.globalValue("setTimeout");
          case 234:
            r5[15] = r7;
            r10 = r4.clearTimeout;
            r7 = null;
            if (!(typeof r10 === "function")) { block = 259; continue; }
            r7 = H.globalValue("clearTimeout");
          case 259:
            r5[16] = r7;
            r10 = r4.setImmediate;
            r7 = null;
            if (typeof r10 === "undefined") { block = 285; continue; }
            r7 = H.globalValue("setImmediate");
          case 285:
            r5[17] = r7;
            r5[20] = r3;
            r0 = -1;
            r5[21] = r0;
            r5[22] = r0;
            if (typeof r7 === "function") { block = 394; continue; }
            r7 = r4.MessageChannel;
            if (!(typeof r7 === "undefined")) { block = 340; continue; }
            r7 = make4603(r5);
            r5[25] = r7;
            block = 403; continue;
          case 340:
            r7 = H.globalValue("MessageChannel");
            r10 = void 0;
            r17 = r10;
            r7 = Reflect.construct(r7, []);
            r7 = H.isObject(r7) ? r7 : r10;
            r10 = r7.port2;
            r5[26] = r10;
            r7 = r7.port1;
            r7.onmessage = r8;
            r7 = make4602(r5);
            r5[25] = r7;
            block = 403; continue;
          case 394:
            r7 = make4601(r5);
            r5[25] = r7;
          case 403:
            r7 = r4.nativeRuntimeScheduler;
            r12 = 2;
            if (typeof r7 === "undefined") { block = 432; continue; }
            r7 = H.globalValue("nativeRuntimeScheduler");
            r12 = r7.unstable_UserBlockingPriority;
          case 432:
            r7 = r4.nativeRuntimeScheduler;
            if (typeof r7 === "undefined") { block = 458; continue; }
            r7 = H.globalValue("nativeRuntimeScheduler");
            r13 = r7.unstable_NormalPriority;
          case 458:
            r7 = r4.nativeRuntimeScheduler;
            r14 = 4;
            if (typeof r7 === "undefined") { block = 487; continue; }
            r7 = H.globalValue("nativeRuntimeScheduler");
            r14 = r7.unstable_LowPriority;
          case 487:
            r7 = r4.nativeRuntimeScheduler;
            if (typeof r7 === "undefined") { block = 513; continue; }
            r7 = H.globalValue("nativeRuntimeScheduler");
            r15 = r7.unstable_ImmediatePriority;
          case 513:
            r7 = make4591(r5);
            r8 = r4.nativeRuntimeScheduler;
            if (typeof r8 === "undefined") { block = 544; continue; }
            r8 = H.globalValue("nativeRuntimeScheduler");
            r7 = r8.unstable_scheduleCallback;
          case 544:
            r11 = make4592(r1);
            r8 = r4.nativeRuntimeScheduler;
            if (typeof r8 === "undefined") { block = 575; continue; }
            r8 = H.globalValue("nativeRuntimeScheduler");
            r11 = r8.unstable_cancelCallback;
          case 575:
            r10 = make4593(r5);
            r8 = r4.nativeRuntimeScheduler;
            if (typeof r8 === "undefined") { block = 606; continue; }
            r8 = H.globalValue("nativeRuntimeScheduler");
            r10 = r8.unstable_getCurrentPriorityLevel;
          case 606:
            r8 = r4.nativeRuntimeScheduler;
            if (typeof r8 === "undefined") { block = 632; continue; }
            r8 = H.globalValue("nativeRuntimeScheduler");
            r6 = r8.unstable_shouldYield;
          case 632:
            r8 = make4595(r5);
            r5 = r4.nativeRuntimeScheduler;
            if (typeof r5 === "undefined") { block = 663; continue; }
            r5 = H.globalValue("nativeRuntimeScheduler");
            r8 = r5.unstable_requestPaint;
          case 663:
            r5 = r4.nativeRuntimeScheduler;
            if (typeof r5 === "undefined") { block = 689; continue; }
            r5 = H.globalValue("nativeRuntimeScheduler");
            r9 = r5.unstable_now;
          case 689:
            r5 = r4.nativeRuntimeScheduler;
            r16 = 5;
            if (typeof r5 === "undefined") { block = 718; continue; }
            r4 = H.globalValue("nativeRuntimeScheduler");
            r16 = r4.unstable_IdlePriority;
          case 718:
            r5 = exports;
            r4 = make4598(r1);
            r5.unstable_IdlePriority = r16;
            r5.unstable_ImmediatePriority = r15;
            r5.unstable_LowPriority = r14;
            r5.unstable_NormalPriority = r13;
            r5.unstable_Profiling = r2;
            r5.unstable_UserBlockingPriority = r12;
            r5.unstable_cancelCallback = r11;
            r5.unstable_forceFrameRate = r4;
            r5.unstable_getCurrentPriorityLevel = r10;
            r5.unstable_next = r4;
            r5.unstable_now = r9;
            r5.unstable_requestPaint = r8;
            r5.unstable_runWithPriority = r4;
            r5.unstable_scheduleCallback = r7;
            r5.unstable_shouldYield = r6;
            r5.unstable_wrapCallback = r4;
            return r1;
        }
      }
    }, env);
  }

  // F4587 · peek
  function make4587(env) {
    return H.capture(function peek(arg1) {
      "use strict";
      var r0, r1, r2, r3;
      r2 = arg1;
      r3 = r2.length;
      r0 = 0;
      r1 = null;
      if (!(r0 === r3)) {
        r1 = r2[0];
      }
      return r1;
    }, env);
  }

  // F4588 · pop
  function make4588(env) {
    return H.capture(function pop(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r13 = arg1;
            r10 = r13.length;
            r7 = 0;
            if (r7 === r10) { block = 267; continue; }
            r10 = r13[0];
            r11 = r13.pop;
            r12 = Reflect.apply(r11, r13, []);
            if (r12 === r10) { block = 265; continue; }
            r13[r7] = r12;
            r11 = r13.length;
            r4 = 1;
            r8 = r11 >>> r4;
            r5 = 2;
            r1 = 0;
            if (!(r1 < r8)) { block = 265; continue; }
          case 66:
            r0 = r1 + r4;
            r0 = r5 * r0;
            r2 = r0 - r4;
            r15 = r13[r2];
            r3 = r2 + r4;
            r14 = r13[r3];
            r17 = r15.sortIndex;
            r16 = r12.sortIndex;
            r16 = r17 - r16;
            r6 = r1;
            if (!(r7 === r16)) { block = 127; continue; }
            r18 = r15.id;
            r17 = r12.id;
            r16 = r18 - r17;
          case 127:
            if (r7 > r16) { block = 189; continue; }
            if (!(r3 < r11)) { block = 265; continue; }
            r17 = r14.sortIndex;
            r16 = r12.sortIndex;
            r16 = r17 - r16;
            if (!(r7 === r16)) { block = 172; continue; }
            r18 = r14.id;
            r17 = r12.id;
            r16 = r18 - r17;
          case 172:
            if (!(r7 > r16)) { block = 265; continue; }
            r13[r6] = r14;
            r13[r3] = r12;
            r0 = r3;
            block = 255; continue;
          case 189:
            if (!(r3 < r11)) { block = 231; continue; }
            r17 = r14.sortIndex;
            r16 = r15.sortIndex;
            r16 = r17 - r16;
            if (!(r7 === r16)) { block = 227; continue; }
            r18 = r14.id;
            r17 = r15.id;
            r16 = r18 - r17;
          case 227:
            if (r7 > r16) { block = 244; continue; }
          case 231:
            r13[r6] = r15;
            r13[r2] = r12;
            r0 = r2;
            block = 255; continue;
          case 244:
            r13[r6] = r14;
            r13[r3] = r12;
            r0 = r3;
          case 255:
            r1 = r0;
            if (r1 < r8) { block = 66; continue; }
          case 265:
            return r10;
          case 267:
            r9 = null;
            return r9;
        }
      }
    }, env);
  }

  // F4589 · advanceTimers
  function make4589(env) {
    return H.capture(function advanceTimers(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r5 = arg1;
            r7 = r6[7];
            r8 = r7.length;
            r3 = null;
            r2 = 0;
            r4 = null;
            if (r2 === r8) { block = 29; continue; }
            r4 = r7[0];
          case 29:
            r1 = 1;
            if (r3 === r4) { block = 235; continue; }
          case 39:
            r7 = r4.callback;
            r11 = r4;
            if (r3 === r7) { block = 194; continue; }
            r7 = r11.startTime;
            if (!(r7 <= r5)) { block = 235; continue; }
            r7 = r6[1];
            r10 = r6[7];
            r7 = Reflect.apply(r7, r2, [r10]);
            r7 = r11.expirationTime;
            r11.sortIndex = r7;
            r9 = r6[6];
            r7 = r9.length;
            r8 = r9.push;
            r8 = Reflect.apply(r8, r9, [r11]);
            r8 = r10;
            if (!(r2 < r7)) { block = 210; continue; }
          case 118:
            r0 = r7 - r1;
            r0 = r0 >>> r1;
            r13 = r9[r0];
            r14 = r13.sortIndex;
            r12 = r11.sortIndex;
            r14 = r14 - r12;
            r12 = r7;
            if (!(r2 === r14)) { block = 167; continue; }
            r16 = r13.id;
            r15 = r11.id;
            r14 = r16 - r15;
          case 167:
            r8 = r10;
            if (!(r2 < r14)) { block = 210; continue; }
            r9[r0] = r11;
            r9[r12] = r13;
            r8 = r10;
            r7 = r0;
            if (r2 < r7) { block = 118; continue; }
            block = 210; continue;
          case 194:
            r9 = r6[1];
            r7 = r6[7];
            r9 = Reflect.apply(r9, r2, [r7]);
            r8 = r7;
          case 210:
            r9 = r8.length;
            r7 = null;
            if (r2 === r9) { block = 225; continue; }
            r7 = r8[0];
          case 225:
            r4 = r7;
            if (!(r3 === r4)) { block = 39; continue; }
          case 235:
            r3 = void 0;
            return r3;
        }
      }
    }, env);
  }

  // F4590 · handleTimeout
  function make4590(env) {
    return H.capture(function handleTimeout(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r6 = arg1;
            r1 = false;
            r3[13] = r1;
            r4 = r3[18];
            r0 = 0;
            r1 = Reflect.apply(r4, r0, [r6]);
            r1 = r3[12];
            if (r1) { block = 149; continue; }
            r5 = r3[6];
            r7 = r5.length;
            r1 = null;
            r4 = null;
            if (r0 === r7) { block = 51; continue; }
            r4 = r5[0];
          case 51:
            if (!(r1 === r4)) { block = 122; continue; }
            r5 = r3[7];
            r7 = r5.length;
            r4 = null;
            if (r0 === r7) { block = 74; continue; }
            r4 = r5[0];
          case 74:
            if (r1 === r4) { block = 149; continue; }
            r5 = r3[19];
            r4 = r4.startTime;
            r6 = r4 - r6;
            r4 = H.scope(env);
            r4[0] = r5;
            r5 = r3[15];
            r1 = void 0;
            r4 = make19545(r4);
            r4 = Reflect.apply(r5, r1, [r4, r6]);
            r3[21] = r4;
            block = 149; continue;
          case 122:
            r1 = true;
            r3[12] = r1;
            r2 = r3[20];
            if (r2) { block = 149; continue; }
            r3[20] = r1;
            r3 = r3[25];
            r1 = void 0;
            r3 = Reflect.apply(r3, r1, []);
          case 149:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F4591 · unstable_scheduleCallback$1
  function make4591(env) {
    return H.capture(function unstable_scheduleCallback$1(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r7 = arg3;
            r8 = r9[2];
            r5 = void 0;
            r11 = Reflect.apply(r8, r5, []);
            r8 = r11;
            if (!(typeof r7 === "object")) { block = 69; continue; }
            r4 = null;
            r8 = r11;
            if (r4 === r7) { block = 69; continue; }
            r10 = r7.delay;
            r7 = r11;
            if (!(typeof r10 === "number")) { block = 66; continue; }
            r3 = 0;
            r7 = r11;
            if (!(r3 < r10)) { block = 66; continue; }
            r7 = r11 + r10;
          case 66:
            r8 = r7;
          case 69:
            r12 = arg1;
            r3 = -1;
            r1 = 1;
            r2 = r3;
            if (r1 === r12) { block = 136; continue; }
            r0 = 2;
            if (r0 === r12) { block = 133; continue; }
            r0 = 5;
            if (r0 === r12) { block = 125; continue; }
            r0 = 4;
            if (r0 === r12) { block = 117; continue; }
            r2 = 5000;
            block = 136; continue;
          case 117:
            r2 = 10000;
            block = 136; continue;
          case 125:
            r2 = 1073741823;
            block = 136; continue;
          case 133:
            r2 = 250;
          case 136:
            r13 = arg2;
            r10 = r8 + r2;
            r7 = {id: null, callback: null, priorityLevel: null, startTime: null, expirationTime: null, sortIndex: -1};
            r14 = r9[8];
            r14 = H.numeric(r14);
            r15 = H.inc(r14);
            r9[8] = r15;
            r7.id = r14;
            r7.callback = r13;
            r7.priorityLevel = r12;
            r7.startTime = r8;
            r7.expirationTime = r10;
            if (r8 > r11) { block = 343; continue; }
            r7.sortIndex = r10;
            r12 = r9[6];
            r10 = r12.length;
            r13 = r12.push;
            r13 = Reflect.apply(r13, r12, [r7]);
            r2 = 0;
            if (!(r2 < r10)) { block = 293; continue; }
          case 225:
            r0 = r10 - r1;
            r0 = r0 >>> r1;
            r14 = r12[r0];
            r15 = r14.sortIndex;
            r13 = r7.sortIndex;
            r15 = r15 - r13;
            r13 = r10;
            if (!(r2 === r15)) { block = 274; continue; }
            r17 = r14.id;
            r16 = r7.id;
            r15 = r17 - r16;
          case 274:
            if (!(r2 < r15)) { block = 293; continue; }
            r12[r0] = r7;
            r12[r13] = r14;
            r10 = r0;
            if (r2 < r10) { block = 225; continue; }
          case 293:
            r4 = r9[12];
            if (r4) { block = 304; continue; }
            r4 = r9[11];
          case 304:
            if (r4) { block = 558; continue; }
            r4 = true;
            r9[12] = r4;
            r6 = r9[20];
            if (r6) { block = 558; continue; }
            r9[20] = r4;
            r10 = r9[25];
            r10 = Reflect.apply(r10, r5, []);
            block = 558; continue;
          case 343:
            r7.sortIndex = r8;
            r12 = r9[7];
            r10 = r12.length;
            r13 = r12.push;
            r13 = Reflect.apply(r13, r12, [r7]);
            r2 = 0;
            if (!(r2 < r10)) { block = 442; continue; }
          case 374:
            r0 = r10 - r1;
            r0 = r0 >>> r1;
            r14 = r12[r0];
            r15 = r14.sortIndex;
            r13 = r7.sortIndex;
            r15 = r15 - r13;
            r13 = r10;
            if (!(r2 === r15)) { block = 423; continue; }
            r17 = r14.id;
            r16 = r7.id;
            r15 = r17 - r16;
          case 423:
            if (!(r2 < r15)) { block = 442; continue; }
            r12[r0] = r7;
            r12[r13] = r14;
            r10 = r0;
            if (r2 < r10) { block = 374; continue; }
          case 442:
            r14 = r9[6];
            r15 = r14.length;
            r10 = null;
            r13 = null;
            if (r2 === r15) { block = 463; continue; }
            r13 = r14[0];
          case 463:
            r4 = r10 === r13;
            if (!r4) { block = 489; continue; }
            r13 = r12.length;
            r10 = null;
            if (r2 === r13) { block = 485; continue; }
            r10 = r12[0];
          case 485:
            r4 = r7 === r10;
          case 489:
            if (!r4) { block = 558; continue; }
            r4 = r9[13];
            if (r4) { block = 507; continue; }
            r4 = true;
            r9[13] = r4;
            block = 524; continue;
          case 507:
            r12 = r9[16];
            r10 = r9[21];
            r10 = Reflect.apply(r12, r5, [r10]);
            r9[21] = r3;
          case 524:
            r10 = r9[19];
            r11 = r8 - r11;
            r8 = H.scope(env);
            r8[0] = r10;
            r10 = r9[15];
            r8 = make19545(r8);
            r8 = Reflect.apply(r10, r5, [r8, r11]);
            r9[21] = r8;
          case 558:
            return r7;
        }
      }
    }, env);
  }

  // F4592 · unstable_cancelCallback$1
  function make4592(env) {
    return H.capture(function unstable_cancelCallback$1(arg1) {
      "use strict";
      arg1.callback = null;
      return void 0;
    }, env);
  }

  // F4593 · unstable_getCurrentPriorityLevel$1
  function make4593(env) {
    return H.capture(function unstable_getCurrentPriorityLevel$1() {
      "use strict";
      return env[10];
    }, env);
  }

  // F4594 · shouldYieldToHost
  function make4594(env) {
    return H.capture(function shouldYieldToHost() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = env;
      r3 = r4[14];
      r2 = true;
      if (!(r3)) {
        r5 = r4[2];
        r3 = void 0;
        r5 = Reflect.apply(r5, r3, []);
        r4 = r4[22];
        r4 = r5 - r4;
        r0 = 5;
        r1 = true;
        if (!(!(r0 > r4))) {
          r1 = false;
        }
        r2 = r1;
      }
      return r2;
    }, env);
  }

  // F4595 · requestPaint
  function make4595(env) {
    return H.capture(function requestPaint() {
      "use strict";
      env[14] = true;
      return void 0;
    }, env);
  }

  // F4596 · performWorkUntilDeadline
  function make4596(env) {
    return H.capture(function performWorkUntilDeadline() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r2 = void 0;
              r8 = void 0;
              r4 = void 0;
              r5 = void 0;
              r14 = void 0;
              r9 = void 0;
              r12 = void 0;
              r3 = false;
              r1[14] = r3;
              r0 = r1[20];
              if (!r0) { block = 527; continue; }
              r0 = r1[2];
              r0 = Reflect.apply(r0, r2, []);
              r8 = r0;
              r1[22] = r0;
              r6 = true;
              r4 = true;
              handler = 549;
              r1[12] = r3;
              r0 = r1[13];
              if (!r0) { block = 90; continue; }
              r1[13] = r3;
              r7 = r1[16];
              r0 = r1[21];
              r0 = Reflect.apply(r7, r2, [r0]);
              r0 = -1;
              r1[21] = r0;
            case 90:
              handler = 549;
              r1[11] = r6;
              r5 = r1[10];
              handler = 529;
              r10 = r1[18];
              r0 = r8;
              r11 = 0;
              r0 = Reflect.apply(r10, r11, [r0]);
              r15 = r1[0];
              r0 = r1[6];
              r13 = Reflect.apply(r15, r2, [r0]);
              r7 = r13;
              r1[9] = r13;
              r0 = null;
              r10 = r15;
              if (r0 === r13) { block = 433; continue; }
              r13 = r7;
              r16 = r13.expirationTime;
              r13 = r8;
              if (!(r16 > r13)) { block = 177; continue; }
              r13 = r1[23];
              r13 = Reflect.apply(r13, r2, []);
              r10 = r15;
              if (r13) { block = 433; continue; }
            case 177:
              handler = 529;
              r13 = r1[9];
              r7 = r13;
              r13 = r13.callback;
              r14 = r13;
              if (typeof r13 === "function") { block = 218; continue; }
              r15 = r1[1];
              r13 = r1[6];
              r15 = Reflect.apply(r15, r11, [r13]);
              block = 343; continue;
            case 218:
              handler = 529;
              r15 = r1[9];
              r7 = r15;
              r15.callback = r0;
              r15 = r1[9];
              r7 = r15;
              r15 = r15.priorityLevel;
              r1[10] = r15;
              r16 = r14;
              r15 = r1[9];
              r7 = r15;
              r17 = r15.expirationTime;
              r15 = r8;
              r15 = r17 <= r15;
              r15 = Reflect.apply(r16, r2, [r15]);
              r9 = r15;
              r16 = r1[2];
              r8 = Reflect.apply(r16, r2, []);
              if (typeof r15 === "function") { block = 404; continue; }
              r17 = r1[9];
              r7 = r17;
              r16 = r1[0];
              r15 = r1[6];
              r16 = Reflect.apply(r16, r2, [r15]);
              if (!(r17 === r16)) { block = 328; continue; }
              r16 = r1[1];
              r16 = Reflect.apply(r16, r11, [r15]);
            case 328:
              handler = 529;
              r17 = r1[18];
              r16 = r8;
              r16 = Reflect.apply(r17, r11, [r16]);
              r13 = r15;
            case 343:
              handler = 529;
              r15 = r1[0];
              r13 = Reflect.apply(r15, r2, [r13]);
              r7 = r13;
              r1[9] = r13;
              r10 = r15;
              if (r0 === r13) { block = 433; continue; }
              r13 = r7;
              r16 = r13.expirationTime;
              r13 = r8;
              if (!(r16 > r13)) { block = 177; continue; }
              r13 = r1[23];
              r13 = Reflect.apply(r13, r2, []);
              r10 = r15;
              if (r13) { block = 433; continue; }
              block = 177; continue;
            case 404:
              handler = 529;
              r13 = r1[9];
              r7 = r13;
              r13.callback = r9;
              r13 = r1[18];
              r9 = r8;
              r9 = Reflect.apply(r13, r11, [r9]);
              r4 = true;
              block = 490; continue;
            case 433:
              handler = 529;
              r9 = r1[9];
              r7 = r9;
              if (!(r0 === r9)) { block = 488; continue; }
              r9 = r1[7];
              r9 = Reflect.apply(r10, r2, [r9]);
              r12 = r9;
              if (r0 === r9) { block = 484; continue; }
              r10 = r1[27];
              r9 = r1[19];
              r12 = r12.startTime;
              r8 = r12 - r8;
              r8 = Reflect.apply(r10, r11, [r9, r8]);
            case 484:
              handler = 529;
              r4 = false;
              block = 490; continue;
            case 488:
              handler = 529;
              r4 = true;
            case 490:
              handler = 549;
              r7 = null;
              r1[9] = r0;
              r0 = r5;
              r1[10] = r0;
              r1[11] = r3;
              handler = -1;
              r0 = r4;
              if (r0) { block = 519; continue; }
              r1[20] = r3;
              block = 527; continue;
            case 519:
              handler = -1;
              r0 = r1[25];
              r0 = Reflect.apply(r0, r2, []);
            case 527:
              handler = -1;
              return r2;
            case 529:
              handler = 549;
              r0 = caught;
              r6 = null;
              r7 = null;
              r1[9] = r6;
              r1[10] = r5;
              r1[11] = r3;
              throw r0;
            case 549:
              handler = -1;
              r0 = caught;
              if (r4) { block = 560; continue; }
              r1[20] = r3;
              block = 568; continue;
            case 560:
              handler = -1;
              r1 = r1[25];
              r1 = Reflect.apply(r1, r2, []);
            case 568:
              handler = -1;
              throw r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F4597 · requestHostTimeout
  function make4597(env) {
    return H.capture(function requestHostTimeout(arg1, arg2) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[15];
      const value2 = make19545(scope);
      const value3 = value(value2, arg2);
      env[21] = value3;
      return void 0;
    }, env);
  }

  // F4598 · throwNotImplemented
  function make4598(env) {
    return H.capture(function throwNotImplemented() {
      "use strict";
      const global_Error = H.globalValue("Error");
      const value = global_Error("Not implemented.");
      throw value;
    }, env);
  }

  // F4599 · getCurrentTime
  function make4599(env) {
    return H.capture(function getCurrentTime() {
      "use strict";
      const value = env[3];
      const get_now = value.now;
      return Reflect.apply(get_now, value, []);
    }, env);
  }

  // F4600 · getCurrentTime
  function make4600(env) {
    return H.capture(function getCurrentTime() {
      "use strict";
      const value = env[4];
      const get_now = value.now;
      const value2 = Reflect.apply(get_now, value, []);
      const value3 = env[5];
      return value2 - value3;
    }, env);
  }

  // F4601 · schedulePerformWorkUntilDeadline
  function make4601(env) {
    return H.capture(function schedulePerformWorkUntilDeadline() {
      "use strict";
      const value = env[17];
      const value2 = env[24];
      value(value2);
      return void 0;
    }, env);
  }

  // F4602 · schedulePerformWorkUntilDeadline
  function make4602(env) {
    return H.capture(function schedulePerformWorkUntilDeadline() {
      "use strict";
      const value = env[26];
      const get_postMessage = value.postMessage;
      Reflect.apply(get_postMessage, value, [null]);
      return void 0;
    }, env);
  }

  // F4603 · schedulePerformWorkUntilDeadline
  function make4603(env) {
    return H.capture(function schedulePerformWorkUntilDeadline() {
      "use strict";
      const value = env[15];
      const value2 = env[24];
      value(value2, 0);
      return void 0;
    }, env);
  }

  // F19545
  function make19545(env) {
    return H.capture(function fn19545() {
      "use strict";
      const value = env[0];
      const get_p = env.p;
      const value2 = get_p[2];
      const value3 = value2();
      value(value3);
      return void 0;
    }, env);
  }

  return make235(void 0);
};
