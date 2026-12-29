// Metro 2561 · useChatPendingReconcile
module.exports = function(H) {
  // F2562
  function make2562(env) {
    return H.capture(function module2561(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make17445(scope);
      scope[6] = make17446(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.requestPendingReconcile = make17444(scope);
      exports.useChatPendingReconcile = make17447(scope);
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
      const global_Map = H.globalValue("Map");
      const value6 = Reflect.construct(global_Map, []);
      const value7 = H.isObject(value6) ? value6 : void 0;
      scope[4] = value7;
      return void 0;
    }, env);
  }

  // F17444 · requestPendingReconcile
  function make17444(env) {
    return H.capture(function requestPendingReconcile(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      if (!(r3)) {
        r0 = void 0;
        return r0;
      }
      r1 = env;
      r2 = r1[4];
      r1 = r2.get;
      r1 = Reflect.apply(r1, r2, [r3]);
      if (r1) {
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F17445 · serverPending
  function make17445(env) {
    return H.capture(function serverPending(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[6];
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

  // F17446 · _serverPending
  function make17446(env) {
    return H.capture(function _serverPending() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27862(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[6] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F17447 · useChatPendingReconcile
  function make17447(env) {
    return H.capture(function useChatPendingReconcile(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r17 = env;
            r9 = H.scope(env);
            r3 = arg1;
            r5 = r17[0];
            r4 = r17[1];
            r4 = r4[3];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
            r4 = r4.c;
            r0 = 17;
            r5 = Reflect.apply(r4, r1, [r0]);
            r11 = r3.sessionId;
            r9[0] = r11;
            r16 = r3.api;
            r9[1] = r16;
            r7 = r3.scopeId;
            r9[2] = r7;
            r10 = r3.mountedRef;
            r9[3] = r10;
            r15 = r3.applyEvent;
            r9[4] = r15;
            r12 = r3.clearPending;
            r9[5] = r12;
            r13 = r3.cardAppliedAtRef;
            r9[6] = r13;
            r8 = r3.questionShown;
            r9[7] = r8;
            r14 = r3.approvalShown;
            r9[8] = r14;
            r3 = r17[3];
            r4 = r3.useRef;
            r2 = null;
            r4 = Reflect.apply(r4, r1, [r2]);
            r9[9] = r4;
            r4 = r5[0];
            if (!(r4 === r16)) { block = 227; continue; }
            r4 = r5[1];
            if (!(r4 === r15)) { block = 227; continue; }
            r4 = r5[2];
            if (!(r4 === r14)) { block = 227; continue; }
            r4 = r5[3];
            if (!(r4 === r13)) { block = 227; continue; }
            r4 = r5[4];
            if (!(r4 === r12)) { block = 227; continue; }
            r4 = r5[5];
            if (!(r4 === r10)) { block = 227; continue; }
            r4 = r5[6];
            if (!(r4 === r8)) { block = 227; continue; }
            r4 = r5[7];
            if (!(r4 === r7)) { block = 227; continue; }
            r4 = r5[8];
            if (!(r4 === r11)) { block = 227; continue; }
            r6 = r5[9];
            block = 334; continue;
          case 227:
            r4 = H.scope(r9);
            r17 = r17[2];
            r18 = r17.default;
            r17 = make34493(r4);
            r17 = Reflect.apply(r18, r1, [r17]);
            r4[0] = r17;
            r4 = make34494(r4);
            r0 = 0;
            r5[r0] = r16;
            r0 = 1;
            r5[r0] = r15;
            r0 = 2;
            r5[r0] = r14;
            r0 = 3;
            r5[r0] = r13;
            r0 = 4;
            r5[r0] = r12;
            r0 = 5;
            r5[r0] = r10;
            r0 = 6;
            r5[r0] = r8;
            r0 = 7;
            r5[r0] = r7;
            r0 = 8;
            r5[r0] = r11;
            r0 = 9;
            r5[r0] = r4;
            r6 = r4;
          case 334:
            r9[10] = r6;
            r7 = r5[10];
            r4 = globalThis;
            r10 = H.globalValue("Symbol");
            r8 = r10.for;
            r4 = "react.memo_cache_sentinel";
            r4 = Reflect.apply(r8, r10, [r4]);
            if (r7 === r4) { block = 374; continue; }
            r7 = r5[10];
            block = 389; continue;
          case 374:
            r4 = make27863(r9);
            r0 = 10;
            r5[r0] = r4;
            r7 = r4;
          case 389:
            r4 = r5[11];
            if (!(r4 === r6)) { block = 415; continue; }
            r4 = r5[12];
            if (!(r4 === r11)) { block = 415; continue; }
            r8 = r5[13];
            r4 = r5[14];
            block = 466; continue;
          case 415:
            r9 = make27864(r9);
            r10 = [];
            r10[0] = r6;
            r10[1] = r11;
            r0 = 11;
            r5[r0] = r6;
            r0 = 12;
            r5[r0] = r11;
            r0 = 13;
            r5[r0] = r9;
            r0 = 14;
            r5[r0] = r10;
            r4 = r10;
            r8 = r9;
          case 466:
            r3 = r3.useEffect;
            r3 = Reflect.apply(r3, r1, [r8, r4]);
            r3 = r5[15];
            if (!(r3 === r6)) { block = 491; continue; }
            r3 = r5[16];
            block = 522; continue;
          case 491:
            r4 = {reconcile: null, shouldReconcileOnStable: null};
            r4.reconcile = r6;
            r4.shouldReconcileOnStable = r7;
            r0 = 15;
            r5[r0] = r6;
            r0 = 16;
            r5[r0] = r4;
            r3 = r4;
          case 522:
            return r3;
        }
      }
    }, env);
  }

  // F27862
  function make27862(env) {
    return H.capture(function fn27862(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[3] = 0;
      scope[5] = 0;
      scope[4] = 0;
      return H.generator(make34492(scope));
    }, env);
  }

  // F27863 · t1
  function make27863(env) {
    return H.capture(function t1() {
      const value = env[9];
      const get_current = value.current;
      return get_current !== "none";
    }, env);
  }

  // F27864 · t2
  function make27864(env) {
    return H.capture(function t2() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r5 = r1[0];
      if (!(r5)) {
        r0 = void 0;
        return r0;
      }
      r2 = env.p;
      r4 = r2[4];
      r3 = r4.set;
      r2 = r1[10];
      r2 = Reflect.apply(r3, r4, [r5, r2]);
      r1 = make34495(r1);
      return r1;
    }, env);
  }

  // F34492 · ?anon_0_
  function make34492(env) {
    return H.capture(function fn34492(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 661; continue; }
              r0 = arg2;
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = void 0;
              r10 = "approval/requested";
              r9 = "question/requested";
              r8 = null;
              if (r6 === r7) { block = 627; continue; }
            case 60:
              handler = 599;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[3];
              if (r12 === r6) { block = 481; continue; }
              if (r5 === r6) { block = 448; continue; }
              if (r3 === r5) { block = 439; continue; }
              if (r3 === r4) { block = 416; continue; }
              r6 = r1[2];
              r6[1] = r0;
              r1[4] = r12;
              r13 = r6[1];
              r15 = r13.items;
              r14 = r15.find;
              r13 = make37629(r6);
              r13 = Reflect.apply(r14, r15, [r13]);
              r6[2] = r13;
              r6 = r6[2];
              if (r6) { block = 175; continue; }
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {kind: "unknown"};
              r6 = {value: null, done: true};
              r6.value = r13;
              return r6;
            case 175:
              handler = 599;
              r6 = r1[2];
              r13 = r6[2];
              r13 = r13.pendingCard;
              r6[3] = r13;
              r6 = r6[3];
              if (!r6) { block = 218; continue; }
              r6 = r1[2];
              r13 = r6[3];
              if (typeof r13 === "object") { block = 313; continue; }
            case 218:
              handler = 599;
              r13 = r1[2];
              r14 = r13[3];
              if (r14 === r8) { block = 284; continue; }
              r13 = r13[2];
              r13 = r13.pendingInteraction;
              if (r13) { block = 255; continue; }
              r14 = {kind: "none"};
              block = 265; continue;
            case 255:
              handler = 599;
              r14 = {kind: "unknown"};
            case 265:
              handler = 599;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r14;
              return r13;
            case 284:
              handler = 599;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r14 = {kind: "none"};
              r13 = {value: null, done: true};
              r13.value = r14;
              return r13;
            case 313:
              handler = 599;
              r13 = r6[3];
              r13 = r13.type;
              r6[4] = r13;
              r6 = r6[4];
              if (r6 === r9) { block = 375; continue; }
              r6 = r1[2];
              r6 = r6[4];
              if (r6 === r10) { block = 375; continue; }
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {kind: "unknown"};
              r6 = {value: null, done: true};
              r6.value = r13;
              return r6;
            case 375:
              handler = 599;
              r6 = r1[2];
              r13 = {kind: "card", frame: null};
              r6 = r6[3];
              r13.frame = r6;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r13;
              return r6;
            case 416:
              handler = 599;
              r1[4] = r12;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 439:
              handler = 599;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 448:
              handler = 599;
              r1[4] = r12;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {kind: "unknown"};
              r6 = {value: null, done: true};
              r6.value = r13;
              return r6;
            case 481:
              handler = 599;
              if (r3 === r5) { block = 590; continue; }
              if (r3 === r4) { block = 571; continue; }
              r6 = H.scope(null);
              r1[2] = r6;
              r14 = r1[0];
              r13 = r1[1];
              r6[0] = r13;
              r6[1] = r11;
              r6[2] = r11;
              r6[3] = r11;
              r6[4] = r11;
              r1[4] = r5;
              r6 = r14.monitor;
              r13 = Reflect.apply(r6, r14, [r11, r12, r13]);
              r1[3] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r13;
              return r6;
            case 571:
              handler = 599;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 590:
              handler = 599;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 599:
              handler = -1;
              r6 = caught;
              r13 = r1[4];
              if (r12 === r13) { block = 618; continue; }
              r1[3] = r5;
              block = 60; continue;
            case 618:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 627:
              handler = -1;
              if (r3 === r5) { block = 659; continue; }
              if (r3 === r4) { block = 647; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 647:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 659:
              handler = -1;
              throw r0;
            case 661:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F34493
  function make34493(env) {
    return H.capture(function fn34493() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make37630(scope));
    }, env);
  }

  // F34494 · t0
  function make34494(env) {
    return H.capture(function t0() {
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

  // F34495
  function make34495(env) {
    return H.capture(function fn34495() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = env.p;
      r3 = r2[4];
      r4 = r3.get;
      r2 = r1[0];
      r4 = Reflect.apply(r4, r3, [r2]);
      r1 = r1[10];
      if (!(!(r4 === r1))) {
        r1 = r3.delete;
        r1 = Reflect.apply(r1, r3, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F37629
  function make37629(env) {
    return H.capture(function fn37629(arg1) {
      var r0, r1, r2, r3;
      r3 = arg1;
      r1 = r3;
      if (r1) {
        r2 = env;
        r3 = r3.sessionId;
        r2 = r2[0];
        r1 = r3 === r2;
      }
      return r1;
    }, env);
  }

  // F37630 · ?anon_0_
  function make37630(env) {
    return H.capture(function fn37630() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1379; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 1342; continue; }
              handler = 1331;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r8 = 0;
              if (r8 === r7) { block = 1021; continue; }
              r5 = 1;
              if (r5 === r7) { block = 485; continue; }
              if (r3 === r5) { block = 476; continue; }
              if (r3 === r4) { block = 457; continue; }
              r9 = r1[2];
              r7 = r1[3];
              r9[7] = r0;
              r7 = r7.p;
              r7 = r7[3];
              r7 = r7.current;
              if (!r7) { block = 122; continue; }
              r7 = r1[2];
              r9 = r7[7];
              if (r9) { block = 141; continue; }
            case 122:
              handler = 1331;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r9 = {value: void 0, done: true};
              return r9;
            case 141:
              handler = 1331;
              r7 = r7[7];
              r7 = r7.frame;
              if (r7) { block = 284; continue; }
              r7 = r1[3];
              r7 = r7.p;
              r7 = r7[6];
              r7 = r7.current;
              if (!(r7 > r8)) { block = 232; continue; }
              r7 = r1[3];
              r8 = r7.p.p;
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[5];
              r9 = void 0;
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.lastLeftBackgroundAt;
              r8 = Reflect.apply(r8, r9, []);
              r7 = r7.p;
              r7 = r7[6];
              r7 = r7.current;
              if (r8 < r7) { block = 265; continue; }
            case 232:
              handler = 1331;
              r7 = r1[2];
              r8 = r7[3];
              r7 = void 0;
              r7 = Reflect.apply(r8, r7, []);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 265:
              handler = 1331;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 284:
              handler = 1331;
              r8 = r1[2];
              r7 = r1[3];
              r9 = r8[7];
              r9 = r9.frame;
              r8[8] = r9;
              r8 = r8[8];
              r8 = r8.sessionId;
              r7 = r7.p;
              r7 = r7[0];
              if (!(r8 === r7)) { block = 438; continue; }
              r7 = r1[2];
              r7 = r7[8];
              r8 = r7.type;
              r7 = "question/requested";
              if (r8 === r7) { block = 373; continue; }
              r7 = r1[2];
              r7 = r7[8];
              r8 = r7.type;
              r7 = "approval/requested";
              if (!(r8 === r7)) { block = 419; continue; }
            case 373:
              handler = 1331;
              r7 = r1[2];
              r8 = r1[3];
              r8 = r8.p;
              r9 = r8[4];
              r8 = r7[8];
              r7 = void 0;
              r7 = Reflect.apply(r9, r7, [r8]);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 419:
              handler = 1331;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 438:
              handler = 1331;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 457:
              handler = 1331;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 476:
              handler = 1331;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 485:
              handler = 1331;
              if (r3 === r5) { block = 1012; continue; }
              if (r3 === r4) { block = 993; continue; }
              r8 = r1[2];
              r7 = r1[3];
              r8[4] = r0;
              r7 = r7.p;
              r9 = r7[9];
              r8 = r8[4];
              r8 = r8.kind;
              r9.current = r8;
              r7 = r7[3];
              r7 = r7.current;
              if (r7) { block = 565; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 565:
              handler = 1331;
              r7 = r1[2];
              r7 = r7[4];
              r8 = r7.kind;
              r7 = "none";
              if (r8 === r7) { block = 960; continue; }
              r7 = r1[2];
              r7 = r7[4];
              r8 = r7.kind;
              r7 = "card";
              if (r8 === r7) { block = 688; continue; }
              r7 = r1[3];
              r8 = r7.p.p;
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[4];
              r10 = void 0;
              r8 = Reflect.apply(r9, r10, [r8]);
              r9 = r8.pendingCardFor;
              r7 = r7.p;
              r8 = r7[2];
              r7 = r7[0];
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 688:
              handler = 1331;
              r7 = r1[2];
              r5 = r1[3];
              r8 = r7[4];
              r8 = r8.frame;
              r7[5] = r8;
              r7 = r7[5];
              r7 = r7.sessionId;
              r5 = r5.p;
              r5 = r5[0];
              if (!(r7 === r5)) { block = 941; continue; }
              r5 = r1[2];
              r5 = r5[5];
              r5 = r5.rpcId;
              if (!(typeof r5 === "string")) { block = 941; continue; }
              r5 = r1[2];
              r5 = r5[5];
              r5 = r5.type;
              r9 = "question/requested";
              if (r5 === r9) { block = 803; continue; }
              r5 = r1[2];
              r7 = r5[1];
              r5 = r5[5];
              r5 = r5.rpcId;
              r7 = r7 === r5;
              block = 825; continue;
            case 803:
              handler = 1331;
              r5 = r1[2];
              r8 = r5[0];
              r5 = r5[5];
              r5 = r5.rpcId;
              r7 = r8 === r5;
            case 825:
              handler = 1331;
              r5 = r1[2];
              r5[6] = r7;
              r7 = r5[2];
              if (!r7) { block = 889; continue; }
              r7 = r5[6];
              if (r7) { block = 889; continue; }
              r7 = r1[3];
              r7 = r7.p;
              r8 = r7[5];
              r5 = r5[5];
              r5 = r5.type;
              r7 = "approval";
              if (!(r5 === r9)) { block = 882; continue; }
              r7 = "question";
            case 882:
              handler = 1331;
              r5 = void 0;
              r5 = Reflect.apply(r8, r5, [r7]);
            case 889:
              handler = 1331;
              r5 = r1[2];
              r7 = r1[3];
              r7 = r7.p;
              r8 = r7[4];
              r5 = r5[4];
              r7 = r5.frame;
              r5 = void 0;
              r5 = Reflect.apply(r8, r5, [r7]);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 941:
              handler = 1331;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 960:
              handler = 1331;
              r5 = r1[2];
              r7 = r5[3];
              r5 = void 0;
              r5 = Reflect.apply(r7, r5, []);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 993:
              handler = 1331;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1012:
              handler = 1331;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 1021:
              handler = 1331;
              r5 = 1;
              if (r3 === r5) { block = 1322; continue; }
              if (r3 === r4) { block = 1303; continue; }
              r8 = env.p;
              r1[3] = r8;
              r7 = r8.p;
              r11 = H.scope(r7);
              r1[2] = r11;
              r10 = void 0;
              r11[0] = r10;
              r11[1] = r10;
              r11[2] = r10;
              r11[3] = r10;
              r11[4] = r10;
              r11[5] = r10;
              r11[6] = r10;
              r11[7] = r10;
              r11[8] = r10;
              r9 = r7[0];
              if (r9) { block = 1124; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r9 = {value: void 0, done: true};
              return r9;
            case 1124:
              handler = 1331;
              r9 = r7[7];
              r9 = r9.current;
              r13 = r9[0];
              r9 = null;
              r14 = r13 == r9;
              r12 = void 0;
              if (r14) { block = 1154; continue; }
              r12 = r13.rpcId;
            case 1154:
              handler = 1331;
              r1[0] = r12;
              if (!(r12 == r9)) { block = 1166; continue; }
              r1[0] = r9;
            case 1166:
              handler = 1331;
              r12 = r1[0];
              r11[0] = r12;
              r13 = r7[8];
              r13 = r13.current;
              r14 = r13[0];
              r15 = r14 == r9;
              r13 = void 0;
              if (r15) { block = 1202; continue; }
              r13 = r14.rpcId;
            case 1202:
              handler = 1331;
              r1[1] = r13;
              if (!(r13 == r9)) { block = 1214; continue; }
              r1[1] = r9;
            case 1214:
              handler = 1331;
              r13 = r1[1];
              r11[1] = r13;
              r9 = globalThis;
              r9 = H.globalValue("Boolean");
              if (r12) { block = 1236; continue; }
              r12 = r13;
            case 1236:
              handler = 1331;
              r9 = Reflect.apply(r9, r10, [r12]);
              r11[2] = r9;
              r9 = make38653(r11);
              r11[3] = r9;
              r8 = r8.p.p;
              r9 = r8[5];
              r8 = r7[1];
              r7 = r7[0];
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 1303:
              handler = 1331;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1322:
              handler = 1331;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 1331:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 1342:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 1377; continue; }
              if (r3 === r4) { block = 1365; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1365:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1377:
              handler = -1;
              throw r0;
            case 1379:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r17 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r17);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38653 · dropCards
  function make38653(env) {
    return H.capture(function dropCards() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9;
      r1 = env;
      r1 = r1[2];
      if (r1) {
        r1 = env.p;
        r1 = r1[5];
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make2562(void 0);
};
