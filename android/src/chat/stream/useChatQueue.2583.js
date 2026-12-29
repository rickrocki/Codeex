// Metro 2583 · useChatQueue
module.exports = function(H) {
  // F2584
  function make2584(env) {
    return H.capture(function module2583(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_queuePatchReachedHost = make17531(void 0);
      scope[4] = fn_queuePatchReachedHost;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.applyQueuePatch = make17532(void 0);
      exports.queuePatchReachedHost = fn_queuePatchReachedHost;
      exports.queueTextOf = make17530(void 0);
      exports.useChatQueue = make17533(scope);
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

  // F17530 · queueTextOf
  function make17530(env) {
    return H.capture(function queueTextOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arg1;
      r0 = null;
      if (!(!(r3 == r0))) {
        r3 = [];
      }
      r2 = r3.filter;
      r0 = void 0;
      r1 = make27914(r0);
      r3 = Reflect.apply(r2, r3, [r1]);
      r2 = r3.map;
      r1 = make27915(r0);
      r2 = Reflect.apply(r2, r3, [r1]);
      r1 = r2.join;
      r4 = "\n";
      r3 = Reflect.apply(r1, r2, [r4]);
      r2 = r3.replace;
      r1 = new RegExp("\\r\\n", "g");
      r1 = Reflect.apply(r2, r3, [r1, r4]);
      return r1;
    }, env);
  }

  // F17531 · queuePatchReachedHost
  function make17531(env) {
    return H.capture(function queuePatchReachedHost(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = H.scope(env);
      r4 = arg1;
      r3[0] = r4;
      r6 = arg2;
      r5 = r6.find;
      r3 = make27916(r3);
      r3 = Reflect.apply(r5, r6, [r3]);
      if (!(r3)) {
        r0 = true;
        return r0;
      }
      r5 = r4.action;
      r6 = r5.kind;
      r5 = "remove";
      if (!(r6 === r5)) {
        r5 = r4.action;
        r6 = r5.kind;
        r5 = "steer";
        if (!(r6 === r5)) {
          r5 = r3.message;
          r1 = null;
          r2 = r5 == r1;
          r0 = void 0;
          r7 = void 0;
          if (!(r2)) {
            r7 = r5.content;
          }
          if (!(!(r7 == r1))) {
            r7 = [];
          }
          r6 = r7.filter;
          r5 = make27914(r0);
          r7 = Reflect.apply(r6, r7, [r5]);
          r6 = r7.map;
          r5 = make27915(r0);
          r6 = Reflect.apply(r6, r7, [r5]);
          r5 = r6.join;
          r8 = "\n";
          r7 = Reflect.apply(r5, r6, [r8]);
          r6 = r7.replace;
          r5 = new RegExp("\\r\\n", "g");
          r5 = Reflect.apply(r6, r7, [r5, r8]);
          r4 = r4.action;
          r7 = r4.content;
          if (!(!(r7 == r1))) {
            r7 = [];
          }
          r6 = r7.filter;
          r4 = make27914(r0);
          r7 = Reflect.apply(r6, r7, [r4]);
          r6 = r7.map;
          r4 = make27915(r0);
          r6 = Reflect.apply(r6, r7, [r4]);
          r4 = r6.join;
          r7 = Reflect.apply(r4, r6, [r8]);
          r6 = r7.replace;
          r4 = new RegExp("\\r\\n", "g");
          r4 = Reflect.apply(r6, r7, [r4, r8]);
          r0 = r5 === r4;
          return r0;
        }
        r4 = r3.placement;
        r3 = "steering";
        r0 = r4 === r3;
        return r0;
      }
      r0 = false;
      return r0;
    }, env);
  }

  // F17532 · applyQueuePatch
  function make17532(env) {
    return H.capture(function applyQueuePatch(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r0 = H.scope(env);
      r2 = arg1;
      r1 = arg2;
      r0[0] = r1;
      if (!(r1)) {
        return r2;
      }
      r1 = r1.action;
      r3 = r1.kind;
      r1 = "remove";
      if (!(r3 === r1)) {
        r3 = r2.map;
        r1 = make27918(r0);
        r1 = Reflect.apply(r3, r2, [r1]);
        return r1;
      }
      r1 = r2.filter;
      r0 = make27917(r0);
      r0 = Reflect.apply(r1, r2, [r0]);
      return r0;
    }, env);
  }

  // F17533 · useChatQueue
  function make17533(env) {
    return H.capture(function useChatQueue(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r13 = env;
            r4 = H.scope(env);
            r7 = arg1;
            r6 = r13[0];
            r5 = r13[1];
            r5 = r5[3];
            r2 = void 0;
            r5 = Reflect.apply(r6, r2, [r5]);
            r5 = r5.c;
            r0 = 15;
            r6 = Reflect.apply(r5, r2, [r0]);
            r12 = r7.api;
            r4[0] = r12;
            r5 = r7.sessionId;
            r4[1] = r5;
            r16 = r7.hostQueue;
            r4[2] = r16;
            r9 = r13[3];
            r7 = r9.useState;
            r1 = null;
            r8 = Reflect.apply(r7, r2, [r1]);
            r10 = r8;
            r7 = H.begin(r10);
            r8 = r10;
            step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
            r11 = r7;
            r1 = r11 === r2;
            r11 = void 0;
            if (r1) { block = 113; continue; }
            r11 = r8;
          case 113:
            r8 = void 0;
            if (r1) { block = 143; continue; }
            step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
            r14 = r7;
            r3 = r14 === r2;
            r8 = void 0;
            r1 = r3;
            if (r3) { block = 143; continue; }
            r8 = r10;
            r1 = r3;
          case 143:
            r4[3] = r8;
            if (r1) { block = 153; continue; }
            H.close(r7, false);
          case 153:
            r8 = r9.useState;
            r7 = "";
            r7 = Reflect.apply(r8, r2, [r7]);
            r14 = r7;
            r8 = H.begin(r14);
            r7 = r14;
            step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
            r7 = r8;
            r1 = r7 === r2;
            r7 = void 0;
            if (r1) { block = 195; continue; }
            r7 = r10;
          case 195:
            r10 = void 0;
            if (r1) { block = 225; continue; }
            step = H.next(r8); if (step) { r14 = step.value; } else { r8 = r14 = void 0; };
            r15 = r8;
            r3 = r15 === r2;
            r10 = void 0;
            r1 = r3;
            if (r3) { block = 225; continue; }
            r10 = r14;
            r1 = r3;
          case 225:
            r4[4] = r10;
            if (r1) { block = 235; continue; }
            H.close(r8, false);
          case 235:
            r8 = r9.useRef;
            r0 = 0;
            r8 = Reflect.apply(r8, r2, [r0]);
            r4[5] = r8;
            r8 = r6[0];
            if (!(r8 === r16)) { block = 273; continue; }
            r8 = r6[1];
            if (!(r8 === r11)) { block = 273; continue; }
            r8 = r6[2];
            block = 360; continue;
          case 273:
            r14 = H.scope(null);
            r14[0] = r11;
            r10 = r16;
            if (!r11) { block = 339; continue; }
            r15 = r11.action;
            r17 = r15.kind;
            r15 = "remove";
            if (r17 === r15) { block = 324; continue; }
            r17 = r16.map;
            r15 = make27918(r14);
            r10 = Reflect.apply(r17, r16, [r15]);
            block = 339; continue;
          case 324:
            r15 = r16.filter;
            r14 = make27917(r14);
            r10 = Reflect.apply(r15, r16, [r14]);
          case 339:
            r6[r0] = r16;
            r0 = 1;
            r6[r0] = r11;
            r0 = 2;
            r6[r0] = r10;
            r8 = r10;
          case 360:
            r10 = r6[3];
            if (!(r10 === r16)) { block = 378; continue; }
            r11 = r6[4];
            r10 = r6[5];
            block = 418; continue;
          case 378:
            r14 = make27919(r4);
            r15 = [];
            r15[0] = r16;
            r0 = 3;
            r6[r0] = r16;
            r0 = 4;
            r6[r0] = r14;
            r0 = 5;
            r6[r0] = r15;
            r10 = r15;
            r11 = r14;
          case 418:
            r9 = r9.useEffect;
            r9 = Reflect.apply(r9, r2, [r11, r10]);
            r11 = r6[6];
            r9 = globalThis;
            r14 = H.globalValue("Symbol");
            r10 = r14.for;
            r15 = "react.memo_cache_sentinel";
            r10 = Reflect.apply(r10, r14, [r15]);
            if (r11 === r10) { block = 465; continue; }
            r11 = r6[6];
            block = 480; continue;
          case 465:
            r10 = make27920(r4);
            r0 = 6;
            r6[r0] = r10;
            r11 = r10;
          case 480:
            r10 = r6[7];
            r14 = H.globalValue("Symbol");
            r9 = r14.for;
            r9 = Reflect.apply(r9, r14, [r15]);
            if (r10 === r9) { block = 510; continue; }
            r10 = r6[7];
            block = 525; continue;
          case 510:
            r9 = make27921(r4);
            r0 = 7;
            r6[r0] = r9;
            r10 = r9;
          case 525:
            r9 = r6[8];
            if (!(r9 === r12)) { block = 547; continue; }
            r9 = r6[9];
            if (!(r9 === r5)) { block = 547; continue; }
            r9 = r6[10];
            block = 606; continue;
          case 547:
            r4 = H.scope(r4);
            r13 = r13[2];
            r14 = r13.default;
            r13 = make34547(r4);
            r13 = Reflect.apply(r14, r2, [r13]);
            r4[0] = r13;
            r4 = make34548(r4);
            r0 = 8;
            r6[r0] = r12;
            r0 = 9;
            r6[r0] = r5;
            r0 = 10;
            r6[r0] = r4;
            r9 = r4;
          case 606:
            r4 = r6[11];
            if (!(r4 === r9)) { block = 636; continue; }
            r4 = r6[12];
            if (!(r4 === r8)) { block = 636; continue; }
            r4 = r6[13];
            if (!(r4 === r7)) { block = 636; continue; }
            r4 = r6[14];
            block = 697; continue;
          case 636:
            r5 = {queue: null, queueError: null, handleQueueError: null, clearQueueError: null, handleQueueAction: null};
            r5.queue = r8;
            r5.queueError = r7;
            r5.handleQueueError = r11;
            r5.clearQueueError = r10;
            r5.handleQueueAction = r9;
            r0 = 11;
            r6[r0] = r9;
            r0 = 12;
            r6[r0] = r8;
            r0 = 13;
            r6[r0] = r7;
            r0 = 14;
            r6[r0] = r5;
            r4 = r5;
          case 697:
            return r4;
        }
      }
    }, env);
  }

  // F27914
  function make27914(env) {
    return H.capture(function fn27914(arg1) {
      const get_type = arg1.type;
      return get_type === "text";
    }, env);
  }

  // F27915
  function make27915(env) {
    return H.capture(function fn27915(arg1) {
      return arg1.text;
    }, env);
  }

  // F27916
  function make27916(env) {
    return H.capture(function fn27916(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      const get_itemId = value.itemId;
      return get_id === get_itemId;
    }, env);
  }

  // F27917
  function make27917(env) {
    return H.capture(function fn27917(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      const get_itemId = value.itemId;
      return get_id !== get_itemId;
    }, env);
  }

  // F27918
  function make27918(env) {
    return H.capture(function fn27918(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = arg1;
      r3 = r1.id;
      r2 = env;
      r4 = r2[0];
      r2 = r4.itemId;
      if (!(!(r3 === r2))) {
        r2 = r4.action;
        r3 = r2.kind;
        r2 = "steer";
        if (!(r3 === r2)) {
          r2 = {};
          r7 = r2;
          r6 = r1;
          r3 = H.spread(r7, r6);
          r5 = r1.message;
          r0 = null;
          if (!(!(r5 == r0))) {
            r5 = {};
          }
          r3 = {};
          r7 = r3;
          r6 = r5;
          r5 = H.spread(r7, r6);
          r4 = r4.action;
          r4 = r4.content;
          H.own(r3, "content", r4);
          H.own(r2, "message", r3);
          return r2;
        }
        r2 = {};
        r7 = r2;
        r6 = r1;
        r3 = H.spread(r7, r6);
        r3 = "steering";
        H.own(r2, "placement", r3);
        return r2;
      }
      return r1;
    }, env);
  }

  // F27919 · t2
  function make27919(env) {
    return H.capture(function t2() {
      const value = env[3];
      const value2 = make34546(env);
      value(value2);
      return void 0;
    }, env);
  }

  // F27920 · t4
  function make27920(env) {
    return H.capture(function t4(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = arg1;
      r1 = env;
      r1 = r1[4];
      r0 = null;
      if (!(!(r2 == r0))) {
        r2 = "";
      }
      r0 = void 0;
      r1 = Reflect.apply(r1, r0, [r2]);
      return r0;
    }, env);
  }

  // F27921 · t5
  function make27921(env) {
    return H.capture(function t5() {
      const value = env[4];
      value("");
      return void 0;
    }, env);
  }

  // F34546
  function make34546(env) {
    return H.capture(function fn34546(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = arg1;
      r0 = null;
      if (!(r3)) {
        return r0;
      }
      r4 = r3.settled;
      r2 = null;
      if (!(r4)) {
        r4 = env;
        r5 = env.p;
        r5 = r5[4];
        r4 = r4[2];
        r1 = void 0;
        r1 = Reflect.apply(r5, r1, [r3, r4]);
        r2 = null;
        if (!(r1)) {
          r2 = r3;
        }
      }
      return r2;
    }, env);
  }

  // F34547
  function make34547(env) {
    return H.capture(function fn34547(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make37667(scope));
    }, env);
  }

  // F34548 · t6
  function make34548(env) {
    return H.capture(function t6(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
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

  // F37667 · ?anon_0_
  function make37667(env) {
    return H.capture(function fn37667(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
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
              if (r0 === r4) { block = 476; continue; }
              r0 = arg2;
              r3 = arg1;
              r13 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = env.p;
              r10 = void 0;
              r9 = r11.p;
              r8 = "";
              if (r13 === r7) { block = 442; continue; }
            case 57:
              handler = 407;
              r2 = r4;
              r1[7] = r4;
              r13 = r1[6];
              if (r12 === r13) { block = 215; continue; }
              if (r5 === r13) { block = 168; continue; }
              if (r3 === r5) { block = 159; continue; }
              if (r3 === r4) { block = 136; continue; }
              r1[5] = r12;
              r13 = r1[2];
              r14 = r1[3];
              r14 = r14.p;
              r14 = r14[3];
              r13 = make38667(r13);
              r13 = Reflect.apply(r14, r10, [r13]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r13 = {value: void 0, done: true};
              return r13;
            case 136:
              handler = 407;
              r1[5] = r12;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 159:
              handler = 407;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 168:
              handler = 407;
              r13 = r1[2];
              r14 = r1[3];
              r15 = r1[4];
              r6 = r15;
              r1[5] = r12;
              r13[1] = r15;
              r14 = r14.p;
              r15 = r14[3];
              r14 = make38666(r13);
              r14 = Reflect.apply(r15, r10, [r14]);
              r13 = r13[1];
              throw r13;
            case 215:
              handler = 407;
              if (r3 === r5) { block = 398; continue; }
              if (r3 === r4) { block = 379; continue; }
              r1[3] = r11;
              r13 = H.scope(null);
              r1[2] = r13;
              r17 = r1[0];
              r16 = r1[1];
              r13[0] = r10;
              r13[1] = r10;
              r14 = r9[4];
              r14 = Reflect.apply(r14, r10, [r8]);
              r15 = r9[5];
              r14 = r15.current;
              r14 = r14 + r5;
              r15.current = r14;
              r14 = {token: null, itemId: null, action: null};
              r15 = r15.current;
              r14.token = r15;
              r14.itemId = r17;
              r14.action = r16;
              r13[0] = r14;
              r13 = r9[3];
              r13 = Reflect.apply(r13, r10, [r14]);
              r1[5] = r5;
              r15 = r9[0];
              r14 = r15.queueUpdate;
              r13 = r9[1];
              r14 = Reflect.apply(r14, r15, [r13, r17, r16]);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 379:
              handler = 407;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 398:
              handler = 407;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 407:
              handler = -1;
              r13 = caught;
              r6 = r13;
              r1[4] = r13;
              r13 = r1[5];
              if (r12 === r13) { block = 433; continue; }
              r1[6] = r5;
              block = 57; continue;
            case 433:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 442:
              handler = -1;
              if (r3 === r5) { block = 474; continue; }
              if (r3 === r4) { block = 462; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 462:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 474:
              handler = -1;
              throw r0;
            case 476:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r20 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r20);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38666
  function make38666(env) {
    return H.capture(function fn38666(arg1) {
      var r0, r1, r2, r3, r4;
      r2 = arg1;
      r1 = null;
      r0 = r2 == r1;
      r4 = void 0;
      if (!(r0)) {
        r4 = r2.token;
      }
      r3 = env;
      r3 = r3[0];
      r3 = r3.token;
      r1 = null;
      if (!(r4 === r3)) {
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F38667
  function make38667(env) {
    return H.capture(function fn38667(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arg1;
      r0 = null;
      r0 = r3 == r0;
      r4 = void 0;
      if (!(r0)) {
        r4 = r3.token;
      }
      r1 = env;
      r1 = r1[0];
      r2 = r1.token;
      r1 = r3;
      if (!(!(r4 === r2))) {
        r2 = {};
        r6 = r2;
        r5 = r3;
        r3 = H.spread(r6, r5);
        r0 = true;
        H.own(r2, "settled", r0);
        r1 = r2;
      }
      return r1;
    }, env);
  }

  return make2584(void 0);
};
