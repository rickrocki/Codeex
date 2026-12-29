// Metro 2863 · useComposerBusySend
module.exports = function(H) {
  // F2864
  function make2864(env) {
    return H.capture(function module2863(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.QUEUED_SEND_TTL_MS = void 0;
      exports.clearQueuedSend = make18574(scope);
      exports.rememberQueuedSend = make18572(scope);
      exports.resetQueuedSends = make18575(scope);
      exports.takeQueuedSend = make18573(scope);
      exports.useComposerBusySend = make18578(scope);
      exports.useComposerEnter = make18577(scope);
      exports.useCompositionGuard = make18579(scope);
      exports.useQueuedSend = make18576(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      exports.QUEUED_SEND_TTL_MS = 600000;
      scope[3] = 600000;
      const global_Map = H.globalValue("Map");
      const value3 = Reflect.construct(global_Map, []);
      const value4 = H.isObject(value3) ? value3 : void 0;
      scope[4] = value4;
      return void 0;
    }, env);
  }

  // F18572 · rememberQueuedSend
  function make18572(env) {
    return H.capture(function rememberQueuedSend(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r6 = arguments[1];
      r0 = void 0;
      if (!(!(r6 === r0))) {
        r2 = globalThis;
        r3 = H.globalValue("Date");
        r2 = r3.now;
        r6 = Reflect.apply(r2, r3, []);
      }
      r2 = arg1;
      if (!(r2)) {
        r2 = "::composer";
      }
      r8 = env;
      r5 = r8[4];
      r3 = r5.get;
      r7 = Reflect.apply(r3, r5, [r2]);
      r4 = r2;
      r2 = null;
      if (r7) {
        r3 = r7.at;
        r3 = r6 - r3;
        r1 = r8[3];
        r2 = r7;
        if (!(!(r3 >= r1))) {
          r3 = r5.delete;
          r3 = Reflect.apply(r3, r5, [r4]);
          r2 = null;
        }
      }
      if (!(r2)) {
        r3 = r5.set;
        r2 = {at: null};
        r2.at = r6;
        r2 = Reflect.apply(r3, r5, [r4, r2]);
        r0 = true;
        return r0;
      }
      r0 = false;
      return r0;
    }, env);
  }

  // F18573 · takeQueuedSend
  function make18573(env) {
    return H.capture(function takeQueuedSend(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r8 = arguments[1];
      r0 = void 0;
      if (!(!(r8 === r0))) {
        r2 = globalThis;
        r3 = H.globalValue("Date");
        r2 = r3.now;
        r8 = Reflect.apply(r2, r3, []);
      }
      r2 = arg1;
      if (!(r2)) {
        r2 = "::composer";
      }
      r7 = env;
      r4 = r7[4];
      r3 = r4.get;
      r6 = Reflect.apply(r3, r4, [r2]);
      r3 = r2;
      r2 = null;
      if (r6) {
        r5 = r6.at;
        r5 = r8 - r5;
        r1 = r7[3];
        r2 = r6;
        if (!(!(r5 >= r1))) {
          r5 = r4.delete;
          r5 = Reflect.apply(r5, r4, [r3]);
          r2 = null;
        }
      }
      if (!(r2)) {
        r0 = false;
        return r0;
      }
      r2 = r4.delete;
      r2 = Reflect.apply(r2, r4, [r3]);
      r0 = true;
      return r0;
    }, env);
  }

  // F18574 · clearQueuedSend
  function make18574(env) {
    return H.capture(function clearQueuedSend(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      r1 = env;
      r2 = r1[4];
      r1 = r2.delete;
      if (!(r3)) {
        r3 = "::composer";
      }
      r1 = Reflect.apply(r1, r2, [r3]);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F18575 · resetQueuedSends
  function make18575(env) {
    return H.capture(function resetQueuedSends() {
      const value = env[4];
      const get_clear = value.clear;
      Reflect.apply(get_clear, value, []);
      return void 0;
    }, env);
  }

  // F18576 · useQueuedSend
  function make18576(env) {
    return H.capture(function useQueuedSend(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r7 = H.scope(env);
            r8 = arg1;
            r5 = r2[0];
            r3 = r2[1];
            r4 = r3[1];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
            r4 = r4.c;
            r0 = 17;
            r4 = Reflect.apply(r4, r1, [r0]);
            r6 = r8.draftKey;
            r12 = r8.sending;
            r7[0] = r12;
            r13 = r8.running;
            r7[1] = r13;
            r9 = r8.hasDraft;
            r7[2] = r9;
            r14 = r8.onSend;
            r7[3] = r14;
            r10 = "";
            if (r6 === r1) { block = 97; continue; }
            r10 = r6;
          case 97:
            r7[4] = r10;
            r3 = r3[2];
            r3 = Reflect.apply(r5, r1, [r3]);
            r3 = r3.useT;
            r6 = Reflect.apply(r3, r1, []);
            r7[5] = r6;
            r3 = r4[0];
            if (!(r3 === r10)) { block = 153; continue; }
            r3 = r4[1];
            if (!(r3 === r9)) { block = 153; continue; }
            r3 = r4[2];
            if (!(r3 === r6)) { block = 153; continue; }
            r5 = r4[3];
            block = 188; continue;
          case 153:
            r3 = make29364(r7);
            r0 = 0;
            r4[r0] = r10;
            r0 = 1;
            r4[r0] = r9;
            r0 = 2;
            r4[r0] = r6;
            r0 = 3;
            r4[r0] = r3;
            r5 = r3;
          case 188:
            r3 = r4[4];
            if (!(r3 === r10)) { block = 238; continue; }
            r3 = r4[5];
            if (!(r3 === r9)) { block = 238; continue; }
            r3 = r4[6];
            if (!(r3 === r14)) { block = 238; continue; }
            r3 = r4[7];
            if (!(r3 === r13)) { block = 238; continue; }
            r3 = r4[8];
            if (!(r3 === r12)) { block = 238; continue; }
            r8 = r4[9];
            r6 = r4[10];
            block = 322; continue;
          case 238:
            r3 = make29365(r7);
            r11 = [];
            r11[0] = r10;
            r11[1] = r9;
            r11[2] = r14;
            r11[3] = r13;
            r11[4] = r12;
            r0 = 4;
            r4[r0] = r10;
            r0 = 5;
            r4[r0] = r9;
            r0 = 6;
            r4[r0] = r14;
            r0 = 7;
            r4[r0] = r13;
            r0 = 8;
            r4[r0] = r12;
            r0 = 9;
            r4[r0] = r3;
            r0 = 10;
            r4[r0] = r11;
            r6 = r11;
            r8 = r3;
          case 322:
            r2 = r2[2];
            r3 = r2.useEffect;
            r3 = Reflect.apply(r3, r1, [r8, r6]);
            r3 = r4[11];
            if (!(r3 === r10)) { block = 363; continue; }
            r3 = r4[12];
            if (!(r3 === r9)) { block = 363; continue; }
            r6 = r4[13];
            r3 = r4[14];
            block = 414; continue;
          case 363:
            r7 = make29366(r7);
            r8 = [];
            r8[0] = r10;
            r8[1] = r9;
            r0 = 11;
            r4[r0] = r10;
            r0 = 12;
            r4[r0] = r9;
            r0 = 13;
            r4[r0] = r7;
            r0 = 14;
            r4[r0] = r8;
            r3 = r8;
            r6 = r7;
          case 414:
            r2 = r2.useEffect;
            r2 = Reflect.apply(r2, r1, [r6, r3]);
            r2 = r4[15];
            if (!(r2 === r5)) { block = 439; continue; }
            r2 = r4[16];
            block = 466; continue;
          case 439:
            r3 = {queueSend: null};
            r3.queueSend = r5;
            r0 = 15;
            r4[r0] = r5;
            r0 = 16;
            r4[r0] = r3;
            r2 = r3;
          case 466:
            return r2;
        }
      }
    }, env);
  }

  // F18577 · useComposerEnter
  function make18577(env) {
    return H.capture(function useComposerEnter(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const fn_route = make29367(scope);
      const value = {submitFromKeyboard: null, submitHardwareEnter: null};
      value.submitFromKeyboard = fn_route;
      value.submitHardwareEnter = fn_route;
      return value;
    }, env);
  }

  // F18578 · useComposerBusySend
  function make18578(env) {
    return H.capture(function useComposerBusySend(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, step;
      r8 = H.scope(env);
      r7 = arg1;
      r12 = r7.open;
      r10 = r7.onOpenChange;
      r8[0] = r10;
      r16 = r7.running;
      r8[1] = r16;
      r13 = r7.hasDraft;
      r8[2] = r13;
      r9 = r7.sending;
      r8[3] = r9;
      r9 = r7.input;
      r8[4] = r9;
      r9 = r7.onChangeInput;
      r8[5] = r9;
      r9 = r7.onSend;
      r8[6] = r9;
      r9 = r7.onStop;
      r8[7] = r9;
      r14 = r7.modes;
      r3 = void 0;
      r8[8] = r3;
      r8[9] = r3;
      r8[10] = r3;
      r8[11] = r3;
      r8[12] = r3;
      r8[13] = r3;
      r8[14] = r3;
      r8[15] = r3;
      r8[16] = r3;
      r8[17] = r3;
      r8[18] = r3;
      r8[19] = r3;
      r7 = env;
      r7 = r7[2];
      r9 = r7.useState;
      r6 = false;
      r9 = Reflect.apply(r9, r3, [r6]);
      r17 = r9;
      r11 = H.begin(r17);
      r9 = r17;
      step = H.next(r11); if (step) { r15 = step.value; } else { r11 = r15 = void 0; };
      r9 = r11;
      r2 = r9 === r3;
      r9 = void 0;
      if (!(r2)) {
        r9 = r15;
      }
      r15 = void 0;
      if (!(r2)) {
        step = H.next(r11); if (step) { r17 = step.value; } else { r11 = r17 = void 0; };
        r18 = r11;
        r4 = r18 === r3;
        r15 = void 0;
        r2 = r4;
        if (!(r4)) {
          r15 = r17;
          r2 = r4;
        }
      }
      r8[8] = r15;
      if (!(r2)) {
        H.close(r11, false);
      }
      r4 = null;
      if (!(!(r12 == r4))) {
        r12 = r9;
      }
      r8[9] = r12;
      r9 = r7.useState;
      r11 = Reflect.apply(r9, r3, [r6]);
      r15 = r11;
      r9 = H.begin(r15);
      r11 = r15;
      step = H.next(r9); if (step) { r17 = step.value; } else { r9 = r17 = void 0; };
      r11 = r9;
      r2 = r11 === r3;
      r11 = void 0;
      if (!(r2)) {
        r11 = r17;
      }
      r8[10] = r11;
      r11 = void 0;
      if (!(r2)) {
        step = H.next(r9); if (step) { r15 = step.value; } else { r9 = r15 = void 0; };
        r17 = r9;
        r5 = r17 === r3;
        r11 = void 0;
        r2 = r5;
        if (!(r5)) {
          r11 = r15;
          r2 = r5;
        }
      }
      r8[11] = r11;
      if (!(r2)) {
        H.close(r9, false);
      }
      r9 = r7.useState;
      r1 = 0;
      r11 = Reflect.apply(r9, r3, [r1]);
      r17 = r11;
      r9 = H.begin(r17);
      r11 = r17;
      step = H.next(r9); if (step) { r15 = step.value; } else { r9 = r15 = void 0; };
      r11 = r9;
      r2 = r11 === r3;
      r11 = void 0;
      if (!(r2)) {
        r11 = r15;
      }
      r8[12] = r11;
      r15 = void 0;
      if (!(r2)) {
        step = H.next(r9); if (step) { r17 = step.value; } else { r9 = r17 = void 0; };
        r18 = r9;
        r5 = r18 === r3;
        r15 = void 0;
        r2 = r5;
        if (!(r5)) {
          r15 = r17;
          r2 = r5;
        }
      }
      r8[13] = r15;
      if (!(r2)) {
        H.close(r9, false);
      }
      r2 = r14 == r4;
      r9 = void 0;
      if (!(r2)) {
        r9 = r14.queue;
      }
      r2 = r9 !== r6;
      r8[14] = r2;
      r4 = r14 == r4;
      r9 = void 0;
      if (!(r4)) {
        r9 = r14.steer;
      }
      r6 = r9 !== r6;
      r8[15] = r6;
      r9 = make29369(r8);
      r8[16] = r9;
      r0 = 1;
      if (r2) {
        r0 = 0;
      }
      r9 = make29368(r8);
      r8[17] = r0;
      r17 = r7.useEffect;
      r15 = [];
      r15[0] = r11;
      r15[1] = r0;
      r15[2] = r2;
      r15[3] = r6;
      r14 = make29370(r8);
      r14 = Reflect.apply(r17, r3, [r14, r15]);
      r14 = r7.useRef;
      r14 = Reflect.apply(r14, r3, [r11]);
      r8[18] = r14;
      r14.current = r11;
      r15 = r7.useCallback;
      r14 = [];
      r14[0] = r10;
      r10 = make29371(r8);
      r10 = Reflect.apply(r15, r3, [r10, r14]);
      r8[19] = r10;
      r15 = r7.useEffect;
      r14 = [];
      r14[0] = r16;
      r14[1] = r13;
      r14[2] = r10;
      r13 = make29372(r8);
      r13 = Reflect.apply(r15, r3, [r13, r14]);
      r15 = r7.useEffect;
      r14 = [];
      r14[0] = r12;
      r14[1] = r2;
      r14[2] = r6;
      r14[3] = r0;
      r13 = make29373(r8);
      r13 = Reflect.apply(r15, r3, [r13, r14]);
      r14 = r7.useEffect;
      r13 = [];
      r13[0] = r12;
      r7 = make29374(r8);
      r7 = Reflect.apply(r14, r3, [r7, r13]);
      r7 = {open: null, choice: null, setOpen: null, openFromKeyboard: null, choose: null, chooseHighlighted: null, chooseStop: null};
      r7.open = r12;
      r7.choice = r11;
      r7.setOpen = r10;
      r10 = make29375(r8);
      r7.openFromKeyboard = r10;
      r7.choose = r9;
      r9 = make29376(r8);
      r7.chooseHighlighted = r9;
      r8 = make29377(r8);
      r7.chooseStop = r8;
      return r7;
    }, env);
  }

  // F18579 · useCompositionGuard
  function make18579(env) {
    return H.capture(function useCompositionGuard(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r3 = H.scope(env);
            r6 = arg1;
            r3[0] = r6;
            r5 = r2[0];
            r2 = r2[1];
            r4 = r2[1];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
            r4 = r4.c;
            r0 = 3;
            r4 = Reflect.apply(r4, r1, [r0]);
            r2 = r2[2];
            r2 = Reflect.apply(r5, r1, [r2]);
            r2 = r2.useT;
            r5 = Reflect.apply(r2, r1, []);
            r3[1] = r5;
            r2 = r4[0];
            if (!(r2 === r6)) { block = 89; continue; }
            r2 = r4[1];
            if (!(r2 === r5)) { block = 89; continue; }
            r2 = r4[2];
            block = 117; continue;
          case 89:
            r3 = make29378(r3);
            r0 = 0;
            r4[r0] = r6;
            r0 = 1;
            r4[r0] = r5;
            r0 = 2;
            r4[r0] = r3;
            r2 = r3;
          case 117:
            return r2;
        }
      }
    }, env);
  }

  // F29364 · t2
  function make29364(env) {
    return H.capture(function t2() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r2 = r4[2];
            if (!r2) { block = 128; continue; }
            r3 = r4[4];
            r2 = globalThis;
            r5 = H.globalValue("Date");
            r2 = r5.now;
            r8 = Reflect.apply(r2, r5, []);
            if (r3) { block = 40; continue; }
            r3 = "::composer";
          case 40:
            r2 = env.p;
            r7 = r2[4];
            r5 = r7.get;
            r9 = Reflect.apply(r5, r7, [r3]);
            r6 = r3;
            r3 = null;
            if (!r9) { block = 97; continue; }
            r5 = r9.at;
            r5 = r8 - r5;
            r1 = r2[3];
            r3 = r9;
            if (!(r5 >= r1)) { block = 97; continue; }
            r5 = r7.delete;
            r5 = Reflect.apply(r5, r7, [r6]);
            r3 = null;
          case 97:
            r0 = false;
            if (r3) { block = 125; continue; }
            r5 = r7.set;
            r3 = {at: null};
            r3.at = r8;
            r3 = Reflect.apply(r5, r7, [r6, r3]);
            r0 = true;
          case 125:
            if (r0) { block = 132; continue; }
          case 128:
            r0 = void 0;
            return r0;
          case 132:
            r3 = r2[0];
            r2 = r2[1];
            r2 = r2[3];
            r0 = void 0;
            r2 = Reflect.apply(r3, r0, [r2]);
            r3 = r2.showToast;
            r2 = {text: null};
            r5 = r4[5];
            r4 = "chat.composer.queuedSend";
            r4 = Reflect.apply(r5, r0, [r4]);
            r2.text = r4;
            r2 = Reflect.apply(r3, r0, [r2]);
            return r0;
        }
      }
    }, env);
  }

  // F29365 · t3
  function make29365(env) {
    return H.capture(function t3() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = env;
      r3 = r2[0];
      if (!(r3)) {
        r3 = r2[4];
        r4 = globalThis;
        r5 = H.globalValue("Date");
        r4 = r5.now;
        r9 = Reflect.apply(r4, r5, []);
        if (!(r3)) {
          r3 = "::composer";
        }
        r8 = env.p;
        r5 = r8[4];
        r4 = r5.get;
        r7 = Reflect.apply(r4, r5, [r3]);
        r4 = r3;
        r3 = null;
        if (r7) {
          r6 = r7.at;
          r6 = r9 - r6;
          r1 = r8[3];
          r3 = r7;
          if (!(!(r6 >= r1))) {
            r6 = r5.delete;
            r6 = Reflect.apply(r6, r5, [r4]);
            r3 = null;
          }
        }
        r0 = false;
        if (r3) {
          r3 = r5.delete;
          r3 = Reflect.apply(r3, r5, [r4]);
          r0 = true;
        }
        if (r0) {
          r3 = r2[2];
          if (r3) {
            r3 = r2[3];
            r4 = r2[1];
            r0 = void 0;
            r2 = void 0;
            if (r4) {
              r2 = "queue";
            }
            r2 = Reflect.apply(r3, r0, [r2]);
          }
          r0 = void 0;
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29366 · t5
  function make29366(env) {
    return H.capture(function t5() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = r1[2];
      if (!(r2)) {
        r3 = r1[4];
        r1 = env.p;
        r2 = r1[4];
        r1 = r2.delete;
        if (!(r3)) {
          r3 = "::composer";
        }
        r1 = Reflect.apply(r1, r2, [r3]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29367 · route
  function make29367(env) {
    return H.capture(function route() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r4 = r2[0];
            r13 = r4.menuVisible;
            r12 = r4.mentionVisible;
            r11 = r4.mentionCount;
            r2 = r4.confirmMention;
            r10 = r4.running;
            r6 = r4.hasDraft;
            r8 = r4.canSend;
            r5 = r4.directSendWhileRunning;
            r9 = r4.sending;
            r3 = r4.busySend;
            r7 = r4.queueSend;
            r4 = r4.onSend;
            r14 = r3.open;
            if (r14) { block = 158; continue; }
            if (r13) { block = 168; continue; }
            if (!r12) { block = 99; continue; }
            r0 = 0;
            if (r11 > r0) { block = 150; continue; }
          case 99:
            if (r10) { block = 124; continue; }
            if (r9) { block = 116; continue; }
            if (!r8) { block = 168; continue; }
            r1 = void 0;
            r8 = Reflect.apply(r4, r1, []);
            block = 168; continue;
          case 116:
            r1 = void 0;
            r7 = Reflect.apply(r7, r1, []);
            block = 168; continue;
          case 124:
            if (!r6) { block = 168; continue; }
            if (r5) { block = 142; continue; }
            r5 = r3.openFromKeyboard;
            r5 = Reflect.apply(r5, r3, []);
            block = 168; continue;
          case 142:
            r1 = void 0;
            r4 = Reflect.apply(r4, r1, []);
            block = 168; continue;
          case 150:
            r1 = void 0;
            r2 = Reflect.apply(r2, r1, []);
            block = 168; continue;
          case 158:
            r2 = r3.chooseHighlighted;
            r2 = Reflect.apply(r2, r3, []);
          case 168:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F29368 · choose
  function make29368(env) {
    return H.capture(function choose(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[3];
      if (!(r3)) {
        r3 = r2[16];
        if (!(typeof r3 === "function")) {
          r5 = "Trying to call a non-function";
          r3 = H.invalid(r5);
        }
        r3 = arg1;
        r4 = "queue";
        if (!(r3 === r4)) {
          r0 = r2[15];
        } else {
          r0 = r2[14];
        }
        if (r0) {
          r4 = r2[19];
          r1 = false;
          r0 = void 0;
          r4 = Reflect.apply(r4, r0, [r1]);
          r4 = r2[11];
          r4 = Reflect.apply(r4, r0, [r1]);
          r2 = r2[6];
          r2 = Reflect.apply(r2, r0, [r3]);
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29369 · modeEnabled
  function make29369(env) {
    return H.capture(function modeEnabled(arg1) {
    }, env);
  }

  // F29370
  function make29370(env) {
    return H.capture(function fn29370() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r3 = r4[12];
            r0 = 0;
            if (!(r3 === r0)) { block = 20; continue; }
            r1 = r4[14];
            if (!r1) { block = 34; continue; }
          case 20:
            r0 = 1;
            if (!(r3 === r0)) { block = 49; continue; }
            r1 = r4[15];
            if (r1) { block = 49; continue; }
          case 34:
            r3 = r4[13];
            r2 = r4[17];
            r1 = void 0;
            r3 = Reflect.apply(r3, r1, [r2]);
          case 49:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F29371
  function make29371(env) {
    return H.capture(function fn29371(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = arg1;
      r4 = r2[8];
      r0 = void 0;
      r4 = Reflect.apply(r4, r0, [r3]);
      r2 = r2[0];
      r1 = null;
      if (!(r2 == r1)) {
        r2 = Reflect.apply(r2, r0, [r3]);
      }
      return r0;
    }, env);
  }

  // F29372
  function make29372(env) {
    return H.capture(function fn29372() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r3 = r2[1];
            if (!r3) { block = 17; continue; }
            r3 = r2[2];
            if (r3) { block = 30; continue; }
          case 17:
            r2 = r2[19];
            r1 = false;
            r0 = void 0;
            r2 = Reflect.apply(r2, r0, [r1]);
          case 30:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F29373
  function make29373(env) {
    return H.capture(function fn29373() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = r3[9];
            if (!r2) { block = 45; continue; }
            r2 = env.p;
            r5 = r2[0];
            r4 = r2[1];
            r2 = r4[4];
            r0 = void 0;
            r2 = Reflect.apply(r5, r0, [r2]);
            r2 = r2.canCaptureHardwareKeys;
            r2 = Reflect.apply(r2, r0, []);
            if (r2) { block = 49; continue; }
          case 45:
            r1 = void 0;
            return r1;
          case 49:
            r2 = H.scope(env);
            r6 = r4[4];
            r6 = Reflect.apply(r5, r0, [r6]);
            r6 = r6.setHardwareKeyCapture;
            r1 = true;
            r6 = Reflect.apply(r6, r0, [r1]);
            r4 = r4[4];
            r4 = Reflect.apply(r5, r0, [r4]);
            r4 = r4.subscribeHardwareKeys;
            r3 = make35250(r3);
            r3 = Reflect.apply(r4, r0, [r3]);
            r2[0] = r3;
            r2 = make35251(r2);
            return r2;
        }
      }
    }, env);
  }

  // F29374
  function make29374(env) {
    return H.capture(function fn29374() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r3 = r2[9];
      if (!(r3)) {
        r3 = r2[10];
        if (r3) {
          r3 = r2[11];
          r1 = false;
          r0 = void 0;
          r3 = Reflect.apply(r3, r0, [r1]);
          r6 = r2[4];
          r4 = r6.endsWith;
          r3 = "\n";
          r3 = Reflect.apply(r4, r6, [r3]);
          if (!(r3)) {
            return r0;
          }
          r3 = r2[5];
          r5 = r6.replace;
          r4 = "";
          r2 = new RegExp("\\n+$", "");
          r2 = Reflect.apply(r5, r6, [r2, r4]);
          r2 = Reflect.apply(r3, r0, [r2]);
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29375 · openFromKeyboard
  function make29375(env) {
    return H.capture(function openFromKeyboard() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r0 = r2[14];
      if (!(r0)) {
        r0 = r2[15];
        if (!(r0)) {
          r0 = void 0;
          return r0;
        }
      }
      r3 = r2[13];
      r1 = r2[17];
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, [r1]);
      r3 = r2[11];
      r1 = true;
      r3 = Reflect.apply(r3, r0, [r1]);
      r2 = r2[19];
      r2 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F29376 · chooseHighlighted
  function make29376(env) {
    return H.capture(function chooseHighlighted() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r4 = r3[18];
      r5 = r4.current;
      r4 = "steer";
      r0 = 0;
      if (!(!(r5 === r0))) {
        r4 = "queue";
      }
      r5 = r3[3];
      if (!(r5)) {
        r5 = r3[16];
        if (!(typeof r5 === "function")) {
          r6 = "Trying to call a non-function";
          r5 = H.invalid(r6);
        }
        r5 = "queue";
        if (!(r4 === r5)) {
          r1 = r3[15];
        } else {
          r1 = r3[14];
        }
        if (r1) {
          r5 = r3[19];
          r2 = false;
          r1 = void 0;
          r5 = Reflect.apply(r5, r1, [r2]);
          r5 = r3[11];
          r5 = Reflect.apply(r5, r1, [r2]);
          r3 = r3[6];
          r3 = Reflect.apply(r3, r1, [r4]);
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F29377 · chooseStop
  function make29377(env) {
    return H.capture(function chooseStop() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r3 = r2[19];
      r1 = false;
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, [r1]);
      r3 = r2[11];
      r3 = Reflect.apply(r3, r0, [r1]);
      r2 = r2[7];
      r1 = null;
      if (!(r2 == r1)) {
        r2 = Reflect.apply(r2, r0, []);
      }
      r2 = env.p;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[5];
      r2 = Reflect.apply(r3, r0, [r2]);
      r3 = r2.playHaptic;
      r2 = "stop";
      r2 = Reflect.apply(r3, r0, [r2]);
      return r0;
    }, env);
  }

  // F29378 · t0
  function make29378(env) {
    return H.capture(function t0(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[6];
      const value4 = value(value3);
      const get_isComposing = value4.isComposing;
      const value5 = get_isComposing();
      const get_then = value5.then;
      const value6 = make35252(scope);
      Reflect.apply(get_then, value5, [value6]);
      return void 0;
    }, env);
  }

  // F35250
  function make35250(env) {
    return H.capture(function fn35250(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r5 = arg1;
      r4 = "enter";
      if (!(r5 === r4)) {
        r4 = "1";
        r1 = r5 === r4;
        if (!(r1)) {
          r4 = "2";
          if (!(r5 === r4)) {
            r5 = r3[13];
            r2 = void 0;
            r4 = make37886(r3);
            r4 = Reflect.apply(r5, r2, [r4]);
            return r2;
          }
        }
        r5 = "steer";
        if (r1) {
          r5 = "queue";
        }
        r4 = r3[3];
        if (!(r4)) {
          r4 = r3[16];
          if (!(typeof r4 === "function")) {
            r6 = "Trying to call a non-function";
            r4 = H.invalid(r6);
          }
          r4 = "queue";
          if (!(r5 === r4)) {
            r1 = r3[15];
          } else {
            r1 = r3[14];
          }
          if (r1) {
            r4 = r3[19];
            r2 = false;
            r1 = void 0;
            r4 = Reflect.apply(r4, r1, [r2]);
            r4 = r3[11];
            r4 = Reflect.apply(r4, r1, [r2]);
            r4 = r3[6];
            r4 = Reflect.apply(r4, r1, [r5]);
          }
        }
        r1 = void 0;
        return r1;
      }
      r4 = r3[18];
      r5 = r4.current;
      r4 = "steer";
      r0 = 0;
      if (!(!(r5 === r0))) {
        r4 = "queue";
      }
      r5 = r3[3];
      if (!(r5)) {
        r5 = r3[16];
        if (!(typeof r5 === "function")) {
          r6 = "Trying to call a non-function";
          r5 = H.invalid(r6);
        }
        r5 = "queue";
        if (!(r4 === r5)) {
          r1 = r3[15];
        } else {
          r1 = r3[14];
        }
        if (r1) {
          r5 = r3[19];
          r2 = false;
          r1 = void 0;
          r5 = Reflect.apply(r5, r1, [r2]);
          r5 = r3[11];
          r5 = Reflect.apply(r5, r1, [r2]);
          r3 = r3[6];
          r3 = Reflect.apply(r3, r1, [r4]);
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F35251
  function make35251(env) {
    return H.capture(function fn35251() {
      const value = env[0];
      value();
      const value2 = env.p.p;
      const value3 = value2[0];
      const value4 = value2[1];
      const value5 = value4[4];
      const value6 = value3(value5);
      const get_setHardwareKeyCapture = value6.setHardwareKeyCapture;
      get_setHardwareKeyCapture(false);
      return void 0;
    }, env);
  }

  // F35252
  function make35252(env) {
    return H.capture(function fn35252(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = arg1;
      if (!(r1)) {
        r1 = env;
        r2 = env.p;
        r2 = r2[0];
        r1 = r1[0];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
        return r0;
      }
      r1 = env.p.p;
      r2 = r1[0];
      r1 = r1[1];
      r3 = r1[5];
      r0 = void 0;
      r3 = Reflect.apply(r2, r0, [r3]);
      r4 = r3.playHaptic;
      r3 = "reject";
      r3 = Reflect.apply(r4, r0, [r3]);
      r1 = r1[7];
      r1 = Reflect.apply(r2, r0, [r1]);
      r2 = r1.showComposerHint;
      r1 = env.p;
      r3 = r1[1];
      r1 = "chat.composer.composingHint";
      r1 = Reflect.apply(r3, r0, [r1]);
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F37886
  function make37886(env) {
    return H.capture(function fn37886(arg1) {
      var r0, r1, r2;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r1 = r2[14];
            if (!r1) { block = 17; continue; }
            r1 = r2[15];
            if (r1) { block = 23; continue; }
          case 17:
            r1 = r2[17];
            block = 40; continue;
          case 23:
            r2 = arg1;
            r0 = 1;
            r2 = r2 + r0;
            r0 = 2;
            r1 = r2 % r0;
          case 40:
            return r1;
        }
      }
    }, env);
  }

  return make2864(void 0);
};
