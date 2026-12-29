// Metro 2684 · useChatTurnAnnounce
module.exports = function(H) {
  // F2685
  function make2685(env) {
    return H.capture(function module2684(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useChatTurnAnnounce = make17940(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const get_createAnnounceLedger = imported2.createAnnounceLedger;
      const value4 = dependencies[1];
      const imported3 = metroRequire(value4);
      const get_ANNOUNCE_LEDGER_LIMIT = imported3.ANNOUNCE_LEDGER_LIMIT;
      const value5 = get_createAnnounceLedger(get_ANNOUNCE_LEDGER_LIMIT);
      scope[3] = value5;
      scope[4] = 150;
      return void 0;
    }, env);
  }

  // F17940 · useChatTurnAnnounce
  function make17940(env) {
    return H.capture(function useChatTurnAnnounce(arg1) {
      const scope = H.scope(env);
      const get_messages = arg1.messages;
      const get_running = arg1.running;
      scope[0] = get_running;
      const get_interrupted = arg1.interrupted;
      const get_deviceId = arg1.deviceId;
      const get_sessionId = arg1.sessionId;
      const get_subagent = arg1.subagent;
      scope[1] = void 0;
      scope[2] = void 0;
      scope[3] = void 0;
      scope[4] = void 0;
      scope[5] = void 0;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_useT = value4.useT;
      const value5 = get_useT();
      const value6 = value2[3];
      const value7 = value(value6);
      const get_useChatPageLive = value7.useChatPageLive;
      const value8 = get_useChatPageLive();
      const value9 = env[2];
      const get_useRef = value9.useRef;
      const value10 = get_useRef(null);
      scope[1] = value10;
      const get_useRef2 = value9.useRef;
      const value11 = {messages: null, t: null, deviceId: null, sessionId: null, subagent: null, live: null, running: null, interrupted: null};
      value11.messages = get_messages;
      value11.t = value5;
      value11.deviceId = get_deviceId;
      value11.sessionId = get_sessionId;
      value11.subagent = get_subagent;
      value11.live = value8;
      value11.running = get_running;
      value11.interrupted = get_interrupted;
      const value12 = get_useRef2(value11);
      scope[2] = value12;
      const value13 = {messages: null, t: null, deviceId: null, sessionId: null, subagent: null, live: null, running: null, interrupted: null};
      value13.messages = get_messages;
      value13.t = value5;
      value13.deviceId = get_deviceId;
      value13.sessionId = get_sessionId;
      value13.subagent = get_subagent;
      value13.live = value8;
      value13.running = get_running;
      value13.interrupted = get_interrupted;
      value12.current = value13;
      const get_useRef3 = value9.useRef;
      const value14 = get_useRef3(null);
      scope[3] = value14;
      const get_useRef4 = value9.useRef;
      const value15 = get_useRef4(null);
      scope[4] = value15;
      scope[5] = make28420(scope);
      const get_useEffect = value9.useEffect;
      const value16 = [];
      value16[0] = get_running;
      const value17 = make28421(scope);
      get_useEffect(value17, value16);
      const get_useEffect2 = value9.useEffect;
      const value18 = [];
      const value19 = make28422(scope);
      get_useEffect2(value19, value18);
      return void 0;
    }, env);
  }

  // F28420 · clearRecheck
  function make28420(env) {
    return H.capture(function clearRecheck() {
    }, env);
  }

  // F28421
  function make28421(env) {
    return H.capture(function fn28421() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r9 = r6[1];
            r7 = r9.current;
            r8 = r6[0];
            r9.current = r8;
            if (r8) { block = 556; continue; }
            r4 = true;
            if (!(r7 === r4)) { block = 552; continue; }
            r7 = r6[2];
            r11 = r7.current;
            r8 = r11.messages;
            r10 = r11.t;
            r13 = r11.deviceId;
            r12 = r11.sessionId;
            r7 = r11.subagent;
            r9 = r11.live;
            r15 = r11.interrupted;
            if (!r9) { block = 548; continue; }
            if (r7) { block = 548; continue; }
            r7 = env.p;
            r14 = r7[0];
            r11 = r7[1];
            r9 = r11[4];
            r4 = void 0;
            r9 = Reflect.apply(r14, r4, [r9]);
            r9 = r9.isScreenReaderOn;
            r9 = Reflect.apply(r9, r4, []);
            if (!r9) { block = 548; continue; }
            if (!r13) { block = 140; continue; }
            if (r12) { block = 142; continue; }
          case 140:
            return r4;
          case 142:
            r9 = r11[1];
            r9 = Reflect.apply(r14, r4, [r9]);
            r9 = r9.deriveTurnAnnounce;
            r9 = Reflect.apply(r9, r4, [r8, r15]);
            r15 = r6[5];
            if (r9) { block = 291; continue; }
            if (typeof r15 === "function") { block = 188; continue; }
            r21 = "Trying to call a non-function";
            r16 = H.invalid(r21);
          case 188:
            r17 = r6[3];
            r16 = r17.current;
            r5 = null;
            if (r16 === r5) { block = 227; continue; }
            r16 = globalThis;
            r18 = H.globalValue("clearTimeout");
            r16 = r17.current;
            r16 = Reflect.apply(r18, r4, [r16]);
            r17.current = r5;
          case 227:
            r18 = r6[4];
            r18.current = r5;
            r16 = {deviceId: null, sessionId: null};
            r16.deviceId = r13;
            r16.sessionId = r12;
            r18.current = r16;
            r16 = globalThis;
            r18 = H.globalValue("setTimeout");
            r5 = r7[4];
            r16 = make34802(r6);
            r16 = Reflect.apply(r18, r4, [r16, r5]);
            r17.current = r16;
            block = 544; continue;
          case 291:
            if (typeof r15 === "function") { block = 309; continue; }
            r21 = "Trying to call a non-function";
            r15 = H.invalid(r21);
          case 309:
            r15 = r6[3];
            r16 = r15.current;
            r5 = null;
            if (r16 === r5) { block = 348; continue; }
            r16 = globalThis;
            r17 = H.globalValue("clearTimeout");
            r16 = r15.current;
            r16 = Reflect.apply(r17, r4, [r16]);
            r15.current = r5;
          case 348:
            r15 = r6[4];
            r15.current = r5;
            r11 = r11[1];
            r11 = Reflect.apply(r14, r4, [r11]);
            r11 = r11.turnAnnounceKey;
            r14 = r8.length;
            r2 = 1;
            r0 = r14 - r2;
            r3 = 0;
            if (!(r3 <= r0)) { block = 419; continue; }
          case 391:
            r14 = r8[r0];
            r15 = r14.turn;
            r1 = r0;
            if (typeof r15 === "number") { block = 448; continue; }
            r0 = r1 - r2;
            if (r3 <= r0) { block = 391; continue; }
          case 419:
            r14 = r8.length;
            r2 = r14 - r2;
            r14 = r8[r2];
            r8 = "0";
            if (!r14) { block = 446; continue; }
            r8 = r14.id;
          case 446:
            block = 461; continue;
          case 448:
            r14 = globalThis;
            r14 = H.globalValue("String");
            r8 = Reflect.apply(r14, r4, [r15]);
          case 461:
            r12 = Reflect.apply(r11, r4, [r13, r12, r8]);
            r11 = r7[3];
            r8 = r11.has;
            r8 = Reflect.apply(r8, r11, [r12]);
            if (r8) { block = 546; continue; }
            r8 = r11.add;
            r8 = Reflect.apply(r8, r11, [r12]);
            r11 = r7[0];
            r7 = r7[1];
            r8 = r7[5];
            r8 = Reflect.apply(r11, r4, [r8]);
            r8 = r8.announceForScreenReader;
            r7 = r7[1];
            r7 = Reflect.apply(r11, r4, [r7]);
            r7 = r7.turnAnnounceText;
            r7 = Reflect.apply(r7, r4, [r9, r10]);
            r7 = Reflect.apply(r8, r4, [r7]);
          case 544:
            return r4;
          case 546:
            return r4;
          case 548:
            r4 = void 0;
            return r4;
          case 552:
            r4 = void 0;
            return r4;
          case 556:
            r7 = r6[5];
            if (typeof r7 === "function") { block = 578; continue; }
            r21 = "Trying to call a non-function";
            r7 = H.invalid(r21);
          case 578:
            r7 = r6[3];
            r8 = r7.current;
            r4 = null;
            if (r8 === r4) { block = 619; continue; }
            r8 = globalThis;
            r9 = H.globalValue("clearTimeout");
            r8 = r7.current;
            r5 = void 0;
            r8 = Reflect.apply(r9, r5, [r8]);
            r7.current = r4;
          case 619:
            r6 = r6[4];
            r6.current = r4;
            r4 = void 0;
            return r4;
        }
      }
    }, env);
  }

  // F28422
  function make28422(env) {
    return H.capture(function fn28422() {
      return make34803(env);
    }, env);
  }

  // F34802
  function make34802(env) {
    return H.capture(function fn34802() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r6 = r5[3];
            r4 = null;
            r6.current = r4;
            r6 = r5[4];
            r7 = r6.current;
            r6.current = r4;
            if (r7) { block = 37; continue; }
            r4 = void 0;
            return r4;
          case 37:
            r5 = r5[2];
            r5 = r5.current;
            r6 = r5.running;
            if (r6) { block = 424; continue; }
            r6 = r5.live;
            if (!r6) { block = 420; continue; }
            r6 = r5.subagent;
            if (r6) { block = 420; continue; }
            r6 = env.p;
            r10 = r6[0];
            r9 = r6[1];
            r8 = r9[4];
            r4 = void 0;
            r8 = Reflect.apply(r10, r4, [r8]);
            r8 = r8.isScreenReaderOn;
            r8 = Reflect.apply(r8, r4, []);
            if (!r8) { block = 420; continue; }
            r8 = r5.deviceId;
            if (!r8) { block = 135; continue; }
            r8 = r5.sessionId;
            if (r8) { block = 137; continue; }
          case 135:
            return r4;
          case 137:
            r11 = r5.deviceId;
            r8 = r7.deviceId;
            if (!(r11 === r8)) { block = 418; continue; }
            r11 = r5.sessionId;
            r8 = r7.sessionId;
            if (!(r11 === r8)) { block = 418; continue; }
            r8 = r9[1];
            r8 = Reflect.apply(r10, r4, [r8]);
            r12 = r8.deriveTurnAnnounce;
            r11 = r5.messages;
            r8 = r5.interrupted;
            r8 = Reflect.apply(r12, r4, [r11, r8]);
            if (r8) { block = 208; continue; }
            return r4;
          case 208:
            r9 = r9[1];
            r9 = Reflect.apply(r10, r4, [r9]);
            r11 = r9.turnAnnounceKey;
            r10 = r7.deviceId;
            r9 = r7.sessionId;
            r7 = r5.messages;
            r12 = r7.length;
            r2 = 1;
            r0 = r12 - r2;
            r3 = 0;
            if (!(r3 <= r0)) { block = 284; continue; }
          case 256:
            r12 = r7[r0];
            r13 = r12.turn;
            r1 = r0;
            if (typeof r13 === "number") { block = 313; continue; }
            r0 = r1 - r2;
            if (r3 <= r0) { block = 256; continue; }
          case 284:
            r12 = r7.length;
            r2 = r12 - r2;
            r12 = r7[r2];
            r7 = "0";
            if (!r12) { block = 311; continue; }
            r7 = r12.id;
          case 311:
            block = 326; continue;
          case 313:
            r12 = globalThis;
            r12 = H.globalValue("String");
            r7 = Reflect.apply(r12, r4, [r13]);
          case 326:
            r10 = Reflect.apply(r11, r4, [r10, r9, r7]);
            r9 = r6[3];
            r7 = r9.has;
            r7 = Reflect.apply(r7, r9, [r10]);
            if (r7) { block = 416; continue; }
            r7 = r9.add;
            r7 = Reflect.apply(r7, r9, [r10]);
            r9 = r6[0];
            r7 = r6[1];
            r6 = r7[5];
            r6 = Reflect.apply(r9, r4, [r6]);
            r6 = r6.announceForScreenReader;
            r7 = r7[1];
            r7 = Reflect.apply(r9, r4, [r7]);
            r7 = r7.turnAnnounceText;
            r5 = r5.t;
            r5 = Reflect.apply(r7, r4, [r8, r5]);
            r5 = Reflect.apply(r6, r4, [r5]);
            return r4;
          case 416:
            return r4;
          case 418:
            return r4;
          case 420:
            r4 = void 0;
            return r4;
          case 424:
            r4 = void 0;
            return r4;
        }
      }
    }, env);
  }

  // F34803
  function make34803(env) {
    return H.capture(function fn34803() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = r2[3];
      r4 = r3.current;
      r1 = null;
      if (!(r4 === r1)) {
        r4 = globalThis;
        r5 = H.globalValue("clearTimeout");
        r4 = r3.current;
        r0 = void 0;
        r4 = Reflect.apply(r5, r0, [r4]);
        r3.current = r1;
      }
      r2 = r2[4];
      r2.current = r1;
      r1 = void 0;
      return r1;
    }, env);
  }

  return make2685(void 0);
};
