// Metro 2532 · useChatStopAck
module.exports = function(H) {
  // F2533
  function make2533(env) {
    return H.capture(function module2532(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useChatStopAck = make17283(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[1] = imported3;
      scope[2] = 3000;
      scope[3] = 8000;
      return void 0;
    }, env);
  }

  // F17283 · useChatStopAck
  function make17283(env) {
    return H.capture(function useChatStopAck(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, step;
      r6 = env;
      r3 = H.scope(env);
      r4 = arg1;
      r16 = r4.api;
      r3[0] = r16;
      r13 = r4.sessionId;
      r3[1] = r13;
      r14 = r4.parentSessionId;
      r3[2] = r14;
      r15 = r4.mountedRef;
      r3[3] = r15;
      r12 = r4.onStillRunning;
      r10 = r4.onUnconfirmed;
      r5 = r4.onEffective;
      r0 = void 0;
      r3[4] = r0;
      r3[5] = r0;
      r3[6] = r0;
      r3[7] = r0;
      r3[8] = r0;
      r3[9] = r0;
      r3[10] = r0;
      r3[11] = r0;
      r3[12] = r0;
      r3[13] = r0;
      r3[14] = r0;
      r3[15] = r0;
      r3[16] = r0;
      r8 = r6[1];
      r4 = r8.useState;
      r9 = "idle";
      r7 = Reflect.apply(r4, r0, [r9]);
      r17 = r7;
      r4 = H.begin(r17);
      r7 = r17;
      step = H.next(r4); if (step) { r11 = step.value; } else { r4 = r11 = void 0; };
      r7 = r4;
      r1 = r7 === r0;
      r7 = void 0;
      if (!(r1)) {
        r7 = r11;
      }
      r11 = void 0;
      if (!(r1)) {
        step = H.next(r4); if (step) { r17 = step.value; } else { r4 = r17 = void 0; };
        r18 = r4;
        r2 = r18 === r0;
        r11 = void 0;
        r1 = r2;
        if (!(r2)) {
          r11 = r17;
          r1 = r2;
        }
      }
      r3[4] = r11;
      if (!(r1)) {
        H.close(r4, false);
      }
      r4 = r8.useRef;
      r4 = Reflect.apply(r4, r0, [r9]);
      r3[5] = r4;
      r4 = r8.useRef;
      r1 = null;
      r4 = Reflect.apply(r4, r0, [r1]);
      r3[6] = r4;
      r4 = r8.useRef;
      r4 = Reflect.apply(r4, r0, [r1]);
      r3[7] = r4;
      r4 = r8.useRef;
      r4 = Reflect.apply(r4, r0, [r1]);
      r3[8] = r4;
      r4 = r8.useRef;
      r11 = Reflect.apply(r4, r0, [r12]);
      r3[9] = r11;
      r4 = r8.useRef;
      r9 = Reflect.apply(r4, r0, [r10]);
      r3[10] = r9;
      r4 = r8.useRef;
      r4 = Reflect.apply(r4, r0, [r5]);
      r3[11] = r4;
      r11.current = r12;
      r9.current = r10;
      r4.current = r5;
      r9 = r8.useCallback;
      r5 = [];
      r4 = make27741(r3);
      r10 = Reflect.apply(r9, r0, [r4, r5]);
      r3[12] = r10;
      r9 = r8.useCallback;
      r5 = [];
      r4 = make27742(r3);
      r11 = Reflect.apply(r9, r0, [r4, r5]);
      r3[13] = r11;
      r9 = r8.useCallback;
      r5 = [];
      r5[0] = r11;
      r5[1] = r10;
      r4 = make27743(r3);
      r4 = Reflect.apply(r9, r0, [r4, r5]);
      r3[14] = r4;
      r12 = r8.useCallback;
      r9 = [];
      r9[0] = r11;
      r9[1] = r15;
      r9[2] = r4;
      r5 = make27744(r3);
      r5 = Reflect.apply(r12, r0, [r5, r9]);
      r3[15] = r5;
      r12 = r8.useCallback;
      r6 = r6[0];
      r9 = r6.default;
      r6 = make27745(r3);
      r9 = Reflect.apply(r9, r0, [r6]);
      r6 = [];
      r6[0] = r16;
      r6[1] = r5;
      r6[2] = r15;
      r6[3] = r14;
      r6[4] = r13;
      r6[5] = r4;
      r6 = Reflect.apply(r12, r0, [r9, r6]);
      r3[16] = r6;
      r12 = r8.useCallback;
      r9 = [];
      r9[0] = r11;
      r9[1] = r10;
      r9[2] = r6;
      r6 = make27746(r3);
      r6 = Reflect.apply(r12, r0, [r6, r9]);
      r12 = r8.useCallback;
      r9 = [];
      r9[0] = r5;
      r9[1] = r4;
      r5 = make27747(r3);
      r5 = Reflect.apply(r12, r0, [r5, r9]);
      r12 = r8.useCallback;
      r9 = [];
      r9[0] = r4;
      r4 = make27748(r3);
      r4 = Reflect.apply(r12, r0, [r4, r9]);
      r9 = r8.useEffect;
      r8 = [];
      r8[0] = r11;
      r8[1] = r10;
      r3 = make27749(r3);
      r3 = Reflect.apply(r9, r0, [r3, r8]);
      r3 = {stopAck: null, beginStopAck: null, confirmStopAck: null, resetStopAck: null};
      r3.stopAck = r7;
      r3.beginStopAck = r6;
      r3.confirmStopAck = r5;
      r3.resetStopAck = r4;
      return r3;
    }, env);
  }

  // F27741
  function make27741(env) {
    return H.capture(function fn27741() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r1 = r1[6];
      r2 = r1.current;
      if (r2) {
        r2 = globalThis;
        r3 = H.globalValue("clearTimeout");
        r2 = r1.current;
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
        r0 = null;
        r1.current = r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F27742
  function make27742(env) {
    return H.capture(function fn27742() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r1 = r1[7];
      r2 = r1.current;
      if (r2) {
        r2 = globalThis;
        r3 = H.globalValue("clearTimeout");
        r2 = r1.current;
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
        r0 = null;
        r1.current = r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F27743
  function make27743(env) {
    return H.capture(function fn27743(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = arg1;
      r2 = r1[5];
      r2.current = r3;
      r2 = r1[4];
      r0 = void 0;
      r2 = Reflect.apply(r2, r0, [r3]);
      r2 = "requested";
      if (!(r3 === r2)) {
        r2 = r1[12];
        r2 = Reflect.apply(r2, r0, []);
      }
      r2 = "effective";
      if (!(r3 === r2)) {
        r1 = r1[13];
        r1 = Reflect.apply(r1, r0, []);
      }
      return r0;
    }, env);
  }

  // F27744
  function make27744(env) {
    return H.capture(function fn27744() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r4 = r2[14];
      r3 = "effective";
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r4 = r2[11];
      r3 = r4.current;
      r1 = null;
      if (!(r3 == r1)) {
        r3 = Reflect.apply(r3, r4, []);
      }
      r3 = r2[13];
      r3 = Reflect.apply(r3, r0, []);
      r3 = r2[7];
      r4 = globalThis;
      r4 = H.globalValue("setTimeout");
      r5 = env.p;
      r1 = r5[2];
      r2 = make34455(r2);
      r2 = Reflect.apply(r4, r0, [r2, r1]);
      r3.current = r2;
      return r0;
    }, env);
  }

  // F27745
  function make27745(env) {
    return H.capture(function fn27745() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      scope[2] = 0;
      return H.generator(make34456(scope));
    }, env);
  }

  // F27746
  function make27746(env) {
    return H.capture(function fn27746(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r5 = arg1;
      r3 = r2[12];
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, []);
      r3 = r2[13];
      r3 = Reflect.apply(r3, r0, []);
      r4 = r2[8];
      r6 = typeof r5 === "number";
      if (!(!(typeof r5 === "number"))) {
        r3 = globalThis;
        r7 = H.globalValue("Number");
        r3 = r7.isFinite;
        r6 = Reflect.apply(r3, r7, [r5]);
      }
      r3 = null;
      if (r6) {
        r3 = r5;
      }
      r4.current = r3;
      r3 = r2[5];
      r4 = "requested";
      r3.current = r4;
      r3 = r2[4];
      r3 = Reflect.apply(r3, r0, [r4]);
      r3 = r2[6];
      r4 = globalThis;
      r4 = H.globalValue("setTimeout");
      r5 = env.p;
      r1 = r5[3];
      r2 = make34457(r2);
      r2 = Reflect.apply(r4, r0, [r2, r1]);
      r3.current = r2;
      return r0;
    }, env);
  }

  // F27747
  function make27747(env) {
    return H.capture(function fn27747(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r2 = r1[5];
            r3 = r2.current;
            r2 = "requested";
            if (r3 === r2) { block = 55; continue; }
            r2 = "alive";
            if (r3 === r2) { block = 36; continue; }
            r2 = "unknown";
            if (!(r3 === r2)) { block = 51; continue; }
          case 36:
            r3 = r1[14];
            r2 = "idle";
            r0 = void 0;
            r2 = Reflect.apply(r3, r0, [r2]);
          case 51:
            r0 = void 0;
            return r0;
          case 55:
            r3 = arg1;
            r2 = r1[8];
            r2 = r2.current;
            r4 = typeof r3 === "number";
            if (!(typeof r3 === "number")) { block = 98; continue; }
            r5 = globalThis;
            r6 = H.globalValue("Number");
            r5 = r6.isFinite;
            r4 = Reflect.apply(r5, r6, [r3]);
          case 98:
            if (!r4) { block = 139; continue; }
            r4 = typeof r2 === "number";
            if (!(typeof r2 === "number")) { block = 132; continue; }
            r5 = globalThis;
            r6 = H.globalValue("Number");
            r5 = r6.isFinite;
            r4 = Reflect.apply(r5, r6, [r2]);
          case 132:
            if (!r4) { block = 139; continue; }
            if (r3 < r2) { block = 151; continue; }
          case 139:
            r1 = r1[15];
            r0 = void 0;
            r1 = Reflect.apply(r1, r0, []);
            return r0;
          case 151:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F27748
  function make27748(env) {
    return H.capture(function fn27748() {
      const value = env[14];
      value("idle");
      return void 0;
    }, env);
  }

  // F27749
  function make27749(env) {
    return H.capture(function fn27749() {
      return make34458(env);
    }, env);
  }

  // F34455
  function make34455(env) {
    return H.capture(function fn34455() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = r1[7];
      r0 = null;
      r2.current = r0;
      r2 = r1[3];
      r2 = r2.current;
      if (!(r2)) {
        r0 = void 0;
        return r0;
      }
      r3 = r1[5];
      r4 = r3.current;
      r2 = "effective";
      if (!(!(r4 === r2))) {
        r2 = "idle";
        r3.current = r2;
        r1 = r1[4];
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, [r2]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F34456 · ?anon_0_
  function make34456(env) {
    return H.capture(function fn34456() {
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
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 809; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r16 = 0;
              r15 = env.p;
              r14 = void 0;
              r13 = true;
              r12 = "unknown";
              r11 = null;
              r10 = "requested";
              r9 = "alive";
              r8 = 4;
              if (r6 === r7) { block = 775; continue; }
            case 68:
              handler = 734;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[3];
              if (r16 === r6) { block = 629; continue; }
              if (r5 === r6) { block = 543; continue; }
              if (r4 === r6) { block = 186; continue; }
              if (r7 === r6) { block = 177; continue; }
              if (r3 === r5) { block = 168; continue; }
              if (r3 === r4) { block = 145; continue; }
              r17 = r1[0];
              r18 = r0.find;
              r6 = r17.p;
              r6 = make37609(r6);
              r6 = Reflect.apply(r18, r0, [r6]);
              r17[1] = r6;
              r1[2] = r5;
              block = 342; continue;
            case 145:
              handler = 734;
              r1[2] = r16;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 168:
              handler = 734;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 177:
              handler = 734;
              r1[2] = r5;
              block = 342; continue;
            case 186:
              handler = 734;
              if (r3 === r5) { block = 534; continue; }
              if (r3 === r4) { block = 511; continue; }
              r17 = r1[0];
              r6 = r1[1];
              r17[0] = r0;
              r6 = r6[3];
              r6 = r6.current;
              if (!r6) { block = 488; continue; }
              r6 = r1[1];
              r6 = r6[5];
              r6 = r6.current;
              if (!(r6 === r10)) { block = 488; continue; }
              r6 = r1[0];
              r19 = r6[0];
              r18 = r19.find;
              r17 = r6.p;
              r17 = make37608(r17);
              r17 = Reflect.apply(r18, r19, [r17]);
              r6[1] = r17;
              r6 = r6[1];
              if (r6) { block = 342; continue; }
              r6 = r1[1];
              r18 = r6[2];
              if (!r18) { block = 342; continue; }
              r1[2] = r4;
              r17 = r6[0];
              r6 = r17.sessionChildren;
              r17 = Reflect.apply(r6, r17, [r18]);
              r1[3] = r8;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r17;
              return r6;
            case 342:
              handler = 734;
              r6 = r1[0];
              r17 = r6[1];
              if (r17) { block = 406; continue; }
              r17 = r1[1];
              r18 = r17[14];
              r18 = Reflect.apply(r18, r14, [r12]);
              r18 = r17[10];
              r17 = r18.current;
              if (r17 == r11) { block = 383; continue; }
              r17 = Reflect.apply(r17, r18, []);
            case 383:
              handler = 734;
              r1[2] = r16;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 406:
              handler = 734;
              r6 = r6[1];
              r17 = r6.running;
              r6 = r1[1];
              if (r17) { block = 439; continue; }
              r17 = r6[15];
              r17 = Reflect.apply(r17, r14, []);
              r1[2] = r16;
              block = 610; continue;
            case 439:
              handler = 734;
              r17 = r6[14];
              r17 = Reflect.apply(r17, r14, [r9]);
              r17 = r6[9];
              r6 = r17.current;
              if (r6 == r11) { block = 465; continue; }
              r6 = Reflect.apply(r6, r17, []);
            case 465:
              handler = 734;
              r1[2] = r16;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 488:
              handler = 734;
              r1[2] = r16;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 511:
              handler = 734;
              r1[2] = r16;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 534:
              handler = 734;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 543:
              handler = 734;
              r6 = r1[1];
              r1[2] = r16;
              r6 = r6[3];
              r6 = r6.current;
              if (!r6) { block = 610; continue; }
              r6 = r1[1];
              r6 = r6[5];
              r6 = r6.current;
              if (!(r6 === r10)) { block = 610; continue; }
              r6 = r1[1];
              r17 = r6[14];
              r17 = Reflect.apply(r17, r14, [r12]);
              r17 = r6[10];
              r6 = r17.current;
              if (r6 == r11) { block = 610; continue; }
              r6 = Reflect.apply(r6, r17, []);
            case 610:
              handler = 734;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 629:
              handler = 734;
              if (r3 === r5) { block = 725; continue; }
              if (r3 === r4) { block = 706; continue; }
              r1[1] = r15;
              r6 = H.scope(r15);
              r1[0] = r6;
              r6[0] = r14;
              r6[1] = r14;
              r1[2] = r5;
              r17 = r15[0];
              r6 = r17.sessions;
              r17 = Reflect.apply(r6, r17, [r13]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r17;
              return r6;
            case 706:
              handler = 734;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 725:
              handler = 734;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 734:
              handler = -1;
              r6 = caught;
              r17 = r1[2];
              if (r16 === r17) { block = 766; continue; }
              if (r5 === r17) { block = 757; continue; }
              r1[3] = r7;
              block = 68; continue;
            case 757:
              handler = -1;
              r1[3] = r5;
              block = 68; continue;
            case 766:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 775:
              handler = -1;
              if (r3 === r5) { block = 807; continue; }
              if (r3 === r4) { block = 795; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 795:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 807:
              handler = -1;
              throw r0;
            case 809:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F34457
  function make34457(env) {
    return H.capture(function fn34457() {
      const value = env[6];
      value.current = null;
      const value2 = env[16];
      value2();
      return void 0;
    }, env);
  }

  // F34458
  function make34458(env) {
    return H.capture(function fn34458() {
      const value = env[12];
      value();
      const value2 = env[13];
      value2();
      return void 0;
    }, env);
  }

  // F37608
  function make37608(env) {
    return H.capture(function fn37608(arg1) {
      const get_sessionId = arg1.sessionId;
      const value = env[1];
      return get_sessionId === value;
    }, env);
  }

  // F37609
  function make37609(env) {
    return H.capture(function fn37609(arg1) {
      const get_sessionId = arg1.sessionId;
      const value = env[1];
      return get_sessionId === value;
    }, env);
  }

  return make2533(void 0);
};
