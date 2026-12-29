// Metro 2520 · useChatHistoryRunState
module.exports = function(H) {
  // F2521
  function make2521(env) {
    return H.capture(function module2520(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useChatHistoryRunState = make17231(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F17231 · useChatHistoryRunState
  function make17231(env) {
    return H.capture(function useChatHistoryRunState(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      r4 = H.scope(env);
      r15 = arg1;
      r4[0] = r15;
      r14 = arg3;
      r4[1] = r14;
      r13 = arg4;
      r4[2] = r13;
      r5 = env;
      r12 = r5[2];
      r6 = r12.useState;
      r1 = void 0;
      r5 = {running: false, turn: null, seq: -1};
      r6 = Reflect.apply(r6, r1, [r5]);
      r7 = r6;
      r5 = H.begin(r7);
      r6 = r7;
      step = H.next(r5); if (step) { r6 = step.value; } else { r5 = r6 = void 0; };
      r8 = r5;
      r2 = r8 === r1;
      r11 = void 0;
      if (!(r2)) {
        r11 = r6;
      }
      r4[3] = r11;
      r6 = void 0;
      if (!(r2)) {
        step = H.next(r5); if (step) { r7 = step.value; } else { r5 = r7 = void 0; };
        r8 = r5;
        r3 = r8 === r1;
        r6 = void 0;
        r2 = r3;
        if (!(r3)) {
          r6 = r7;
          r2 = r3;
        }
      }
      r4[4] = r6;
      if (!(r2)) {
        H.close(r5, false);
      }
      r5 = r12.useRef;
      r5 = Reflect.apply(r5, r1, [r14]);
      r4[5] = r5;
      r5.current = r14;
      r7 = r12.useMemo;
      r6 = [];
      r6[0] = r15;
      r6[1] = r11;
      r5 = make27687(r4);
      r10 = Reflect.apply(r7, r1, [r5, r6]);
      r4[6] = r10;
      r5 = r12.useRef;
      r5 = Reflect.apply(r5, r1, [r10]);
      r4[7] = r5;
      r5.current = r10;
      r6 = r12.useRef;
      r5 = r10.seq;
      r8 = Reflect.apply(r6, r1, [r5]);
      r5 = r10.seq;
      r8.current = r5;
      r7 = r12.useEffect;
      r6 = [];
      r6[0] = r10;
      r6[1] = r11;
      r5 = make27688(r4);
      r5 = Reflect.apply(r7, r1, [r5, r6]);
      r5 = r12.useRef;
      r0 = 0;
      r9 = Reflect.apply(r5, r1, [r0]);
      r4[8] = r9;
      r5 = r12.useRef;
      r0 = -1;
      r6 = Reflect.apply(r5, r1, [r0]);
      r7 = r10.seq;
      r5 = r6.current;
      if (!(!(r7 > r5))) {
        r5 = r10.seq;
        r6.current = r5;
        r5 = globalThis;
        r6 = H.globalValue("Date");
        r5 = r6.now;
        r5 = Reflect.apply(r5, r6, []);
        r9.current = r5;
      }
      r6 = arg2;
      r7 = r12.useRef;
      r5 = r10.running;
      r7 = Reflect.apply(r7, r1, [r5]);
      r4[9] = r7;
      r5 = r10.running;
      r7.current = r5;
      r5 = r12.useRef;
      r5 = Reflect.apply(r5, r1, [r6]);
      r4[10] = r5;
      r5.current = r6;
      r5 = r12.useRef;
      r2 = false;
      r5 = Reflect.apply(r5, r1, [r2]);
      r4[11] = r5;
      r5 = r12.useRef;
      r5 = Reflect.apply(r5, r1, [r2]);
      r4[12] = r5;
      r16 = r12.useEffect;
      r5 = r10.running;
      r6 = [];
      r6[0] = r5;
      r5 = make27689(r4);
      r5 = Reflect.apply(r16, r1, [r5, r6]);
      r16 = r12.useCallback;
      r6 = [];
      r5 = make27690(r4);
      r6 = Reflect.apply(r16, r1, [r5, r6]);
      r4[13] = r6;
      r17 = r12.useCallback;
      r16 = [];
      r5 = make27691(r4);
      r5 = Reflect.apply(r17, r1, [r5, r16]);
      r17 = r12.useEffect;
      r16 = [];
      r16[0] = r13;
      r16[1] = r6;
      r13 = make27692(r4);
      r13 = Reflect.apply(r17, r1, [r13, r16]);
      r16 = r12.useEffect;
      r13 = [];
      r13[0] = r15;
      r11 = r11.turn;
      r13[1] = r11;
      r13[2] = r6;
      r11 = make27693(r4);
      r11 = Reflect.apply(r16, r1, [r11, r13]);
      r16 = r12.useMemo;
      r13 = [];
      r13[0] = r15;
      r13[1] = r10;
      r11 = make27694(r4);
      r11 = Reflect.apply(r16, r1, [r11, r13]);
      r4[14] = r11;
      r13 = r12.useEffect;
      r12 = [];
      r12[0] = r10;
      r12[1] = r15;
      r12[2] = r11;
      r12[3] = r14;
      r4 = make27695(r4);
      r4 = Reflect.apply(r13, r1, [r4, r12]);
      r4 = {runMessages: null, running: null, runningTurn: null, observedTurn: null, observedAtRef: null, observedSeqRef: null, runningRef: null, updateRunning: null, setRunningTurn: null};
      r4.runMessages = r11;
      r11 = r10.running;
      r4.running = r11;
      r12 = r10.running;
      r11 = null;
      if (r12) {
        r11 = r10.turn;
      }
      r4.runningTurn = r11;
      r10 = r10.turn;
      r4.observedTurn = r10;
      r4.observedAtRef = r9;
      r4.observedSeqRef = r8;
      r4.runningRef = r7;
      r4.updateRunning = r6;
      r4.setRunningTurn = r5;
      return r4;
    }, env);
  }

  // F27687
  function make27687(env) {
    return H.capture(function fn27687() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_resolveChatRunState = value4.resolveChatRunState;
      const value5 = env[0];
      const value6 = env[3];
      return get_resolveChatRunState(value5, value6);
    }, env);
  }

  // F27688
  function make27688(env) {
    return H.capture(function fn27688() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[6];
      r3 = r1[3];
      if (!(r2 === r3)) {
        r3 = r1[7];
        r3 = r3.current;
        if (!(!(r3 === r2))) {
          r1 = r1[4];
          r0 = void 0;
          r1 = Reflect.apply(r1, r0, [r2]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F27689
  function make27689(env) {
    return H.capture(function fn27689() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r4 = r2[11];
      r5 = r4.current;
      r1 = r2[6];
      r3 = r1.running;
      if (!(r5 === r3)) {
        r3 = r1.running;
        if (r3) {
          r3 = r2[12];
          r3 = r3.current;
          if (!(r3)) {
            r0 = void 0;
            return r0;
          }
        }
        r3 = r1.running;
        r4.current = r3;
        r3 = r2[10];
        r2 = r3.current;
        r0 = null;
        if (!(r2 == r0)) {
          r1 = r1.running;
          r1 = Reflect.apply(r2, r3, [r1]);
        }
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F27690
  function make27690(env) {
    return H.capture(function fn27690(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = arguments[3];
            r1 = void 0;
            if (!(r11 === r1)) { block = 11; continue; }
            r11 = false;
          case 11:
            r3 = env;
            r4 = env.p;
            r7 = H.scope(r4);
            r10 = arg1;
            r13 = arg2;
            r7[0] = r1;
            r7[1] = r1;
            r6 = r3[7];
            r5 = r6.current;
            r7[0] = r5;
            if (!(r13 === r1)) { block = 91; continue; }
            if (r10) { block = 65; continue; }
            r8 = r5.turn;
            block = 88; continue;
          case 65:
            r14 = r5.state;
            r12 = "running";
            r9 = null;
            if (!(r14 === r12)) { block = 85; continue; }
            r9 = r5.turn;
          case 85:
            r8 = r9;
          case 88:
            r13 = r8;
          case 91:
            r12 = arg3;
            r9 = r10;
            if (!r9) { block = 104; continue; }
            r9 = r12 !== r1;
          case 104:
            if (!r9) { block = 131; continue; }
            r8 = r5.turn;
            r0 = r8 !== r13;
            if (r0) { block = 128; continue; }
            r8 = r5.state;
            r0 = r8 === r1;
          case 128:
            r9 = r0;
          case 131:
            r8 = r5.turn;
            r14 = r5;
            if (r8 === r13) { block = 145; continue; }
            r14 = {};
          case 145:
            r8 = r4[0];
            r4 = r4[1];
            r4 = r4[1];
            r4 = Reflect.apply(r8, r1, [r4]);
            r8 = r4.acceptRunObservation;
            r4 = {};
            r16 = r4;
            r15 = r14;
            r14 = H.spread(r16, r15);
            H.own(r4, "running", r10);
            H.own(r4, "turn", r13);
            r0 = null;
            r13 = r12;
            if (!(r13 == r0)) { block = 206; continue; }
            r13 = r5.seq;
          case 206:
            r14 = arguments[4];
            H.own(r4, "seq", r13);
            H.own(r4, "local", r11);
            if (r10) { block = 252; continue; }
            if (r14) { block = 252; continue; }
            r11 = r5.state;
            r10 = "running";
            if (!(r11 === r10)) { block = 252; continue; }
            r10 = {state: void 0};
            block = 254; continue;
          case 252:
            r10 = {};
          case 254:
            r11 = arguments[5];
            r16 = r4;
            r15 = r10;
            r10 = H.spread(r16, r15);
            if (r14) { block = 274; continue; }
            r10 = {};
            block = 291; continue;
          case 274:
            r13 = {state: null, endedAt: null};
            r13.state = r14;
            r13.endedAt = r11;
            r10 = r13;
          case 291:
            r16 = r4;
            r15 = r10;
            r10 = H.spread(r16, r15);
            if (r9) { block = 308; continue; }
            r9 = {};
            block = 329; continue;
          case 308:
            r10 = {state: "running", startSeq: null, startedAt: null, endedAt: void 0};
            r10.startSeq = r12;
            r10.startedAt = r11;
            r9 = r10;
          case 329:
            r16 = r4;
            r15 = r9;
            r9 = H.spread(r16, r15);
            r4 = Reflect.apply(r8, r1, [r5, r4]);
            r7[1] = r4;
            if (r4 === r5) { block = 556; continue; }
            r8 = r4.turn;
            if (r8 === r0) { block = 377; continue; }
            r8 = r3[12];
            r2 = true;
            r8.current = r2;
          case 377:
            r8 = r5.state;
            if (!r8) { block = 422; continue; }
            r9 = r5.turn;
            r8 = r4.turn;
            if (r9 === r8) { block = 422; continue; }
            r10 = r3[5];
            r9 = r10.current;
            if (r9 == r0) { block = 422; continue; }
            r8 = make34441(r7);
            r8 = Reflect.apply(r9, r10, [r8]);
          case 422:
            r8 = r4.state;
            if (!r8) { block = 453; continue; }
            r9 = r3[5];
            r8 = r9.current;
            if (r8 == r0) { block = 453; continue; }
            r7 = make34442(r7);
            r7 = Reflect.apply(r8, r9, [r7]);
          case 453:
            r6.current = r4;
            r7 = r5.running;
            r6 = r4.running;
            if (!(r7 === r6)) { block = 501; continue; }
            r7 = r5.seq;
            r6 = r4.seq;
            if (!(r7 === r6)) { block = 501; continue; }
            r6 = r5.turn;
            r5 = r4.turn;
            if (r6 === r5) { block = 528; continue; }
          case 501:
            r6 = r3[8];
            r5 = globalThis;
            r7 = H.globalValue("Date");
            r5 = r7.now;
            r5 = Reflect.apply(r5, r7, []);
            r6.current = r5;
          case 528:
            r6 = r3[9];
            r5 = r4.running;
            r6.current = r5;
            r3 = r3[4];
            r3 = Reflect.apply(r3, r1, [r4]);
            r1 = true;
            return r1;
          case 556:
            r1 = false;
            return r1;
        }
      }
    }, env);
  }

  // F27691
  function make27691(env) {
    return H.capture(function fn27691(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg1;
      r0 = null;
      if (!(r4 === r0)) {
        r1 = env;
        r2 = {};
        r3 = r1[7];
        r6 = r3.current;
        r7 = r2;
        r5 = H.spread(r7, r6);
        H.own(r2, "turn", r4);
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

  // F27692
  function make27692(env) {
    return H.capture(function fn27692() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r7 = env;
      r6 = r7[2];
      if (!(r6)) {
        r1 = void 0;
        return r1;
      }
      r4 = H.scope(env);
      r0 = -1;
      r4[0] = r0;
      r5 = r6.read;
      r5 = Reflect.apply(r5, r6, []);
      r3 = null;
      r1 = r5 == r3;
      r8 = void 0;
      if (!(r1)) {
        r8 = r5.running;
      }
      if (r8) {
        r9 = r5.at;
        r8 = r4[0];
        if (!(r9 === r8)) {
          r8 = r7[9];
          r8 = r8.current;
          if (!(r8)) {
            r9 = r5.at;
            r8 = r7[8];
            r8 = r8.current;
            if (!(r9 < r8)) {
              r8 = r5.at;
              r4[0] = r8;
              r8 = r7[13];
              r7 = r7[7];
              r7 = r7.current;
              r13 = r7.seq;
              r10 = r5.at;
              r16 = void 0;
              r15 = true;
              r14 = null;
              r12 = true;
              r11 = void 0;
              r5 = Reflect.apply(r8, r16, [r15, r14, r13, r12, r11, r10]);
            }
          }
        }
      }
      r5 = make34443(r4);
      r4 = r6.subscribe;
      r4 = Reflect.apply(r4, r6, [r5]);
      return r4;
    }, env);
  }

  // F27693
  function make27693(env) {
    return H.capture(function fn27693() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = env;
      r3 = r4[9];
      r3 = r3.current;
      if (r3) {
        r3 = r4[3];
        r3 = r3.turn;
        r2 = null;
        if (!(!(r3 === r2))) {
          r3 = env.p;
          r5 = r3[0];
          r3 = r3[1];
          r3 = r3[2];
          r0 = void 0;
          r3 = Reflect.apply(r5, r0, [r3]);
          r5 = r3.latestTurnLifecycle;
          r3 = r4[0];
          r3 = Reflect.apply(r5, r0, [r3]);
          if (r3) {
            r6 = r3.state;
            r5 = "running";
            if (!(r6 === r5)) {
              r5 = r4[7];
              r5 = r5.current;
              r6 = r5.seq;
              r5 = r3.seq;
              if (!(r6 >= r5)) {
                r4 = r4[13];
                r8 = r3.seq;
                r11 = void 0;
                r10 = true;
                r9 = null;
                r7 = true;
                r3 = Reflect.apply(r4, r11, [r10, r9, r8, r7]);
                return r0;
              }
              return r0;
            }
          }
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F27694
  function make27694(env) {
    return H.capture(function fn27694() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_withRunObservation = value4.withRunObservation;
      const value5 = env[0];
      const value6 = env[6];
      return get_withRunObservation(value5, value6);
    }, env);
  }

  // F27695
  function make27695(env) {
    return H.capture(function fn27695() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r3 = r1[14];
      r2 = r1[0];
      if (!(r3 === r2)) {
        r2 = r1[1];
        if (r2) {
          r3 = r1[7];
          r4 = r3.current;
          r3 = r1[6];
          if (!(!(r4 === r3))) {
            r0 = void 0;
            r1 = make34444(r1);
            r1 = Reflect.apply(r2, r0, [r1]);
          }
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F34441
  function make34441(env) {
    return H.capture(function fn34441(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_withRunObservation = value4.withRunObservation;
      const value5 = env[0];
      return get_withRunObservation(arg1, value5);
    }, env);
  }

  // F34442
  function make34442(env) {
    return H.capture(function fn34442(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_withRunObservation = value4.withRunObservation;
      const value5 = env[1];
      return get_withRunObservation(arg1, value5);
    }, env);
  }

  // F34443 · apply
  function make34443(env) {
    return H.capture(function apply() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r4 = env.p;
      r5 = r4[2];
      r3 = r5.read;
      r3 = Reflect.apply(r3, r5, []);
      r2 = null;
      r0 = r3 == r2;
      r1 = void 0;
      r5 = void 0;
      if (!(r0)) {
        r5 = r3.running;
      }
      if (r5) {
        r6 = env;
        r7 = r3.at;
        r5 = r6[0];
        if (!(r7 === r5)) {
          r5 = r4[9];
          r5 = r5.current;
          if (!(r5)) {
            r7 = r3.at;
            r5 = r4[8];
            r5 = r5.current;
            if (!(r7 < r5)) {
              r5 = r3.at;
              r6[0] = r5;
              r5 = r4[13];
              r4 = r4[7];
              r4 = r4.current;
              r11 = r4.seq;
              r8 = r3.at;
              r14 = void 0;
              r13 = true;
              r12 = null;
              r10 = true;
              r9 = void 0;
              r3 = Reflect.apply(r5, r14, [r13, r12, r11, r10, r9, r8]);
              return r1;
            }
            return r1;
          }
        }
      }
      return r1;
    }, env);
  }

  // F34444
  function make34444(env) {
    return H.capture(function fn34444(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_withRunObservation = value4.withRunObservation;
      const value5 = env[6];
      return get_withRunObservation(arg1, value5);
    }, env);
  }

  return make2521(void 0);
};
