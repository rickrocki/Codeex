// Metro 2551 · useOutboxRows
module.exports = function(H) {
  // F2552
  function make2552(env) {
    return H.capture(function module2551(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[4] = make17386(scope);
      scope[5] = make17388(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useOutboxRows = make17387(scope);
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

  // F17386 · pendingStateOf
  function make17386(env) {
    return H.capture(function pendingStateOf(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arg1;
      r2 = r3.state;
      r1 = "blocked";
      if (!(r2 === r1)) {
        r1 = env;
        r2 = arg2;
        r4 = r1[0];
        r1 = r1[1];
        r1 = r1[3];
        r0 = void 0;
        r1 = Reflect.apply(r4, r0, [r1]);
        r1 = r1.outboxInflightActive;
        r2 = Reflect.apply(r1, r0, [r3, r2]);
        r1 = "waiting";
        if (r2) {
          r1 = "sending";
        }
        return r1;
      }
      r1 = "failed";
      return r1;
    }, env);
  }

  // F17387 · useOutboxRows
  function make17387(env) {
    return H.capture(function useOutboxRows(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r5 = H.scope(env);
            r3 = arg1;
            r6 = r2[0];
            r4 = r2[1];
            r4 = r4[4];
            r1 = void 0;
            r4 = Reflect.apply(r6, r1, [r4]);
            r4 = r4.c;
            r0 = 17;
            r7 = Reflect.apply(r4, r1, [r0]);
            r17 = r3.api;
            r5[0] = r17;
            r15 = r3.sessionId;
            r5[1] = r15;
            r9 = r3.setMessages;
            r5[2] = r9;
            r8 = r3.stateRevisionRef;
            r5[3] = r8;
            r16 = r3.pendingOrderRef;
            r5[4] = r16;
            r3 = r3.hooks;
            r11 = r3.markWaiting;
            r5[5] = r11;
            r12 = r3.markSending;
            r5[6] = r12;
            r14 = r3.markDelivered;
            r5[7] = r14;
            r13 = r3.markFailed;
            r5[8] = r13;
            r3 = r7[0];
            if (!(r3 === r17)) { block = 185; continue; }
            r3 = r7[1];
            if (!(r3 === r16)) { block = 185; continue; }
            r3 = r7[2];
            if (!(r3 === r15)) { block = 185; continue; }
            r3 = r7[3];
            if (!(r3 === r9)) { block = 185; continue; }
            r3 = r7[4];
            if (!(r3 === r8)) { block = 185; continue; }
            r6 = r7[5];
            r4 = r7[6];
            block = 268; continue;
          case 185:
            r3 = make27841(r5);
            r10 = [];
            r10[0] = r17;
            r10[1] = r15;
            r10[2] = r9;
            r10[3] = r8;
            r10[4] = r16;
            r0 = 0;
            r7[r0] = r17;
            r0 = 1;
            r7[r0] = r16;
            r0 = 2;
            r7[r0] = r15;
            r0 = 3;
            r7[r0] = r9;
            r0 = 4;
            r7[r0] = r8;
            r0 = 5;
            r7[r0] = r3;
            r0 = 6;
            r7[r0] = r10;
            r4 = r10;
            r6 = r3;
          case 268:
            r2 = r2[3];
            r3 = r2.useEffect;
            r3 = Reflect.apply(r3, r1, [r6, r4]);
            r3 = r7[7];
            if (!(r3 === r14)) { block = 325; continue; }
            r3 = r7[8];
            if (!(r3 === r13)) { block = 325; continue; }
            r3 = r7[9];
            if (!(r3 === r12)) { block = 325; continue; }
            r3 = r7[10];
            if (!(r3 === r11)) { block = 325; continue; }
            r6 = r7[11];
            r4 = r7[12];
            block = 398; continue;
          case 325:
            r3 = make27842(r5);
            r10 = [];
            r10[0] = r14;
            r10[1] = r13;
            r10[2] = r12;
            r10[3] = r11;
            r0 = 7;
            r7[r0] = r14;
            r0 = 8;
            r7[r0] = r13;
            r0 = 9;
            r7[r0] = r12;
            r0 = 10;
            r7[r0] = r11;
            r0 = 11;
            r7[r0] = r3;
            r0 = 12;
            r7[r0] = r10;
            r4 = r10;
            r6 = r3;
          case 398:
            r3 = r2.useEffect;
            r3 = Reflect.apply(r3, r1, [r6, r4]);
            r3 = r7[13];
            if (!(r3 === r9)) { block = 435; continue; }
            r3 = r7[14];
            if (!(r3 === r8)) { block = 435; continue; }
            r4 = r7[15];
            r3 = r7[16];
            block = 486; continue;
          case 435:
            r5 = make27843(r5);
            r6 = [];
            r6[0] = r9;
            r6[1] = r8;
            r0 = 13;
            r7[r0] = r9;
            r0 = 14;
            r7[r0] = r8;
            r0 = 15;
            r7[r0] = r5;
            r0 = 16;
            r7[r0] = r6;
            r3 = r6;
            r4 = r5;
          case 486:
            r2 = r2.useEffect;
            r2 = Reflect.apply(r2, r1, [r4, r3]);
            return r1;
        }
      }
    }, env);
  }

  // F17388 · _temp
  function make17388(env) {
    return H.capture(function _temp(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r0 = {mediaType: null};
            r1 = r3.mediaType;
            r0.mediaType = r1;
            r1 = r3.uri;
            if (r1) { block = 30; continue; }
            r1 = {};
            block = 48; continue;
          case 30:
            r2 = {uri: null};
            r4 = r3.uri;
            r2.uri = r4;
            r1 = r2;
          case 48:
            r6 = r0;
            r5 = r1;
            r1 = H.spread(r6, r5);
            r1 = r3.name;
            if (r1) { block = 70; continue; }
            r1 = {};
            block = 88; continue;
          case 70:
            r2 = {name: null};
            r4 = r3.name;
            r2.name = r4;
            r1 = r2;
          case 88:
            r6 = r0;
            r5 = r1;
            r1 = H.spread(r6, r5);
            r1 = r3.width;
            if (!r1) { block = 114; continue; }
            r1 = r3.height;
            if (r1) { block = 118; continue; }
          case 114:
            r1 = {};
            block = 145; continue;
          case 118:
            r2 = {width: null, height: null};
            r4 = r3.width;
            r2.width = r4;
            r3 = r3.height;
            r2.height = r3;
            r1 = r2;
          case 145:
            r6 = r0;
            r5 = r1;
            r1 = H.spread(r6, r5);
            return r0;
        }
      }
    }, env);
  }

  // F27841 · t0
  function make27841(env) {
    return H.capture(function t0() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r1 = r1[1];
      if (!(r1)) {
        r0 = void 0;
        return r0;
      }
      r1 = H.scope(env);
      r0 = true;
      r1[0] = r0;
      r2 = globalThis;
      r2 = H.globalValue("Set");
      r3 = void 0;
      r6 = r3;
      r2 = Reflect.construct(r2, []);
      r2 = H.isObject(r2) ? r2 : r3;
      r1[1] = r2;
      r2 = make34484(r1);
      r1[2] = r2;
      r2 = env.p;
      r4 = r2[0];
      r3 = r2[1];
      r3 = r3[5];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r4 = r3.subscribeOutbox;
      r3 = make34485(r1);
      r3 = Reflect.apply(r4, r0, [r3]);
      r1[3] = r3;
      r2 = r2[2];
      r3 = r2.default;
      r2 = make34486(r1);
      r2 = Reflect.apply(r3, r0, [r2]);
      r2 = Reflect.apply(r2, r0, []);
      r1 = make34487(r1);
      return r1;
    }, env);
  }

  // F27842 · t2
  function make27842(env) {
    return H.capture(function t2() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const get_subscribeOutboxSignal = value4.subscribeOutboxSignal;
      const value5 = make34488(env);
      return get_subscribeOutboxSignal(value5);
    }, env);
  }

  // F27843 · t4
  function make27843(env) {
    return H.capture(function t4() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const get_subscribeOutboxSignal = value4.subscribeOutboxSignal;
      const value5 = make34489(env);
      return get_subscribeOutboxSignal(value5);
    }, env);
  }

  // F34484 · syncRows
  function make34484(env) {
    return H.capture(function syncRows(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r1 = r0[0];
              if (!r1) { block = 153; continue; }
              r0 = r0[1];
              r1 = r0.size;
              r0 = 0;
              if (r1 === r0) { block = 153; continue; }
              r2 = H.scope(env);
              r0 = arg1;
              r1 = globalThis;
              r1 = H.globalValue("Map");
              r3 = void 0;
              r10 = r3;
              r1 = Reflect.construct(r1, []);
              r4 = H.isObject(r1) ? r1 : r3;
              r2[0] = r4;
              r1 = r0;
              r3 = H.begin(r1);
              r0 = void 0;
            case 72:
              handler = -1;
              r5 = r1;
              step = H.next(r3); if (step) { r7 = step.value; } else { r3 = r7 = void 0; };
              r5 = r3;
              if (r5 === r0) { block = 112; continue; }
              handler = 105;
              r6 = r4.set;
              r5 = r7.clientMessageId;
              r5 = Reflect.apply(r6, r4, [r5, r7]);
              block = 72; continue;
            case 105:
              handler = -1;
              r1 = caught;
              H.close(r3, true);
              throw r1;
            case 112:
              handler = -1;
              r1 = env.p;
              r3 = r1[2];
              r2 = make37624(r2);
              r2 = Reflect.apply(r3, r0, [r2]);
              r2 = r1[3];
              r3 = r2.current;
              r1 = 1;
              r1 = r3 + r1;
              r2.current = r1;
              return r0;
            case 153:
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

  // F34485
  function make34485(env) {
    return H.capture(function fn34485(arg1) {
      const value = env[2];
      value(arg1);
      return void 0;
    }, env);
  }

  // F34486
  function make34486(env) {
    return H.capture(function fn34486() {
      const scope = H.scope(env);
      scope[8] = 0;
      scope[9] = 0;
      scope[7] = 0;
      return H.generator(make37625(scope));
    }, env);
  }

  // F34487
  function make34487(env) {
    return H.capture(function fn34487() {
      env[0] = false;
      const value = env[3];
      value();
      const value2 = env[1];
      const get_clear = value2.clear;
      Reflect.apply(get_clear, value2, []);
      return void 0;
    }, env);
  }

  // F34488
  function make34488(env) {
    return H.capture(function fn34488(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r1 = arg1;
            r4 = r1.type;
            r3 = "sending";
            if (r4 === r3) { block = 121; continue; }
            r4 = r1.type;
            r3 = "waiting";
            if (r4 === r3) { block = 102; continue; }
            r4 = r1.type;
            r3 = "accepted";
            if (r4 === r3) { block = 83; continue; }
            r4 = r1.type;
            r3 = "blocked";
            if (!(r4 === r3)) { block = 138; continue; }
            r5 = r2[8];
            r4 = r1.clientMessageId;
            r3 = r1.error;
            r0 = void 0;
            r3 = Reflect.apply(r5, r0, [r4, r3]);
            block = 138; continue;
          case 83:
            r4 = r2[7];
            r3 = r1.clientMessageId;
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            block = 138; continue;
          case 102:
            r4 = r2[5];
            r3 = r1.clientMessageId;
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            block = 138; continue;
          case 121:
            r2 = r2[6];
            r1 = r1.clientMessageId;
            r0 = void 0;
            r1 = Reflect.apply(r2, r0, [r1]);
          case 138:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F34489
  function make34489(env) {
    return H.capture(function fn34489(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg1;
      r3 = r4.type;
      r2 = "dropped";
      if (!(!(r3 === r2))) {
        r2 = env;
        r3 = H.scope(null);
        r6 = r4.clientMessageId;
        r4 = globalThis;
        r4 = H.globalValue("HermesInternal");
        r5 = r4.concat;
        r4 = "pending-";
        r4 = Reflect.apply(r5, r4, [r6]);
        r3[0] = r4;
        r4 = r2[2];
        r1 = void 0;
        r3 = make37626(r3);
        r3 = Reflect.apply(r4, r1, [r3]);
        r3 = r2[3];
        r2 = r3.current;
        r0 = 1;
        r2 = r2 + r0;
        r3.current = r2;
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F37624
  function make37624(env) {
    return H.capture(function fn37624(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r19 = env;
              r0 = arg1;
              r13 = void 0;
              r18 = void 0;
              r17 = void 0;
              r16 = void 0;
              r15 = void 0;
              r14 = void 0;
              r2 = false;
              r1 = [];
              r12 = r0;
              r4 = H.begin(r12);
              r10 = "taken";
              r9 = "delivered";
              r8 = env.p.p.p;
              r7 = globalThis;
              r6 = "blocked";
              r5 = "waiting";
              r3 = env.p;
            case 56:
              handler = -1;
              r20 = r12;
              step = H.next(r4); if (step) { r20 = step.value; } else { r4 = r20 = void 0; };
              r21 = r4;
              if (r21 === r13) { block = 396; continue; }
              handler = 389;
              r18 = r20;
              r21 = r20.pending;
              r20 = void 0;
              if (!r21) { block = 95; continue; }
              r21 = r18;
              r20 = r21.clientMessageId;
            case 95:
              handler = 389;
              r17 = r20;
              if (!r20) { block = 121; continue; }
              r22 = r3[1];
              r21 = r22.has;
              r20 = r17;
              r20 = Reflect.apply(r21, r22, [r20]);
              if (r20) { block = 136; continue; }
            case 121:
              handler = 389;
              r21 = r1.push;
              r20 = r18;
              r20 = Reflect.apply(r21, r1, [r20]);
              block = 56; continue;
            case 136:
              handler = 389;
              r22 = r19[0];
              r21 = r22.get;
              r20 = r17;
              r20 = Reflect.apply(r21, r22, [r20]);
              r16 = r20;
              if (r20) { block = 197; continue; }
              r20 = r18;
              r20 = r20.pendingState;
              if (r20 === r5) { block = 190; continue; }
              r21 = r1.push;
              r20 = r18;
              r20 = Reflect.apply(r21, r1, [r20]);
              block = 56; continue;
            case 190:
              handler = 389;
              r2 = true;
              block = 56; continue;
            case 197:
              handler = 389;
              r22 = r8[4];
              r20 = r16;
              r23 = H.globalValue("Date");
              r21 = r23.now;
              r21 = Reflect.apply(r21, r23, []);
              r15 = Reflect.apply(r22, r13, [r20, r21]);
              r21 = r20.state;
              r20 = void 0;
              if (!(r21 === r6)) { block = 245; continue; }
              r21 = r16;
              r20 = r21.lastError;
            case 245:
              handler = 389;
              r14 = r20;
              r20 = r18;
              r21 = r20.pendingState;
              r20 = r15;
              if (!(r21 === r20)) { block = 280; continue; }
              r20 = r18;
              r21 = r20.pendingError;
              r20 = r14;
              if (r21 === r20) { block = 371; continue; }
            case 280:
              handler = 389;
              r20 = r18;
              r20 = r20.pendingState;
              if (r20 === r9) { block = 353; continue; }
              r20 = r18;
              r20 = r20.pendingState;
              if (r20 === r10) { block = 353; continue; }
              r2 = true;
              r21 = r1.push;
              r20 = {};
              r24 = r18;
              r25 = r20;
              r22 = H.spread(r25, r24);
              r22 = r15;
              H.own(r20, "pendingState", r22);
              r22 = r14;
              H.own(r20, "pendingError", r22);
              r20 = Reflect.apply(r21, r1, [r20]);
              block = 56; continue;
            case 353:
              handler = 389;
              r21 = r1.push;
              r20 = r18;
              r20 = Reflect.apply(r21, r1, [r20]);
              block = 56; continue;
            case 371:
              handler = 389;
              r21 = r1.push;
              r20 = r18;
              r20 = Reflect.apply(r21, r1, [r20]);
              block = 56; continue;
            case 389:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 396:
              handler = -1;
              if (!r2) { block = 402; continue; }
              r0 = r1;
            case 402:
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

  // F37625 · ?anon_0_
  function make37625(env) {
    return H.capture(function fn37625() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[9];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1179; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r14 = r2;
              r7 = 3;
              r13 = 4;
              r5 = 1;
              r12 = 0;
              r11 = env.p;
              r10 = r11.p;
              r9 = void 0;
              r8 = r11.p.p;
              if (r14 === r7) { block = 1145; continue; }
            case 60:
              handler = 1097;
              r2 = r4;
              r1[9] = r4;
              r14 = r1[8];
              if (r12 === r14) { block = 964; continue; }
              if (r5 === r14) { block = 278; continue; }
              if (r4 === r14) { block = 258; continue; }
              if (r7 === r14) { block = 116; continue; }
              r14 = r1[6];
              r6 = r14;
              r1[7] = r12;
              r15 = r1[2];
              H.close(r15, true);
              throw r14;
            case 116:
              handler = 1097;
              if (r3 === r5) { block = 249; continue; }
              if (r3 === r4) { block = 219; continue; }
              r14 = r1[5];
              r14 = r14[0];
              if (r14) { block = 168; continue; }
              r1[7] = r12;
              r14 = r1[0];
              H.close(r14, false);
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 168:
              handler = 1097;
              r17 = r1[4];
              r16 = r17[3];
              r15 = r16.push;
              r14 = {};
              r21 = r17[4];
              r22 = r14;
              r18 = H.spread(r22, r21);
              r21 = r17[5];
              r22 = r14;
              r17 = H.spread(r22, r21);
              r14 = Reflect.apply(r15, r16, [r14]);
              r1[7] = r12;
              block = 485; continue;
            case 219:
              handler = 1097;
              r1[7] = r12;
              r14 = r1[0];
              H.close(r14, false);
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 249:
              handler = 1097;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 258:
              handler = 1097;
              r14 = r1[6];
              r6 = r14;
              r1[7] = r12;
              r15 = r1[0];
              H.close(r15, true);
              throw r14;
            case 278:
              handler = 1097;
              if (r3 === r5) { block = 955; continue; }
              if (r3 === r4) { block = 936; continue; }
              r16 = r1[5];
              r14 = r16[0];
              if (r14) { block = 322; continue; }
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 322:
              handler = 1097;
              r14 = r1[4];
              r15 = r16.p.p;
              r18 = r15[0];
              r17 = r15[1];
              r17 = r17[6];
              r17 = Reflect.apply(r18, r9, [r17]);
              r18 = r17.sessionDeviceId;
              r16 = r16.p;
              r16 = r16[0];
              r17 = r16.session;
              r17 = Reflect.apply(r18, r9, [r17]);
              r14[0] = r17;
              r16 = r16.session;
              r16 = r16.deviceId;
              r14[1] = r16;
              r16 = r15[0];
              r15 = r15[1];
              r15 = r15[5];
              r15 = Reflect.apply(r16, r9, [r15]);
              r15 = r15.listOutbox;
              r17 = Reflect.apply(r15, r9, []);
              r16 = r17.filter;
              r15 = make38649(r14);
              r15 = Reflect.apply(r16, r17, [r15]);
              r14[2] = r15;
              r14 = r14[2];
              r14 = r14.length;
              if (r14 === r12) { block = 917; continue; }
              r14 = r1[4];
              r15 = [];
              r14[3] = r15;
              r14 = r14[2];
              r1[1] = r14;
              r15 = r14;
              r14 = H.begin(r15);
              r1[1] = r15;
              r1[0] = r14;
            case 485:
              handler = 1097;
              r15 = r1[1];
              r14 = r1[0];
              step = H.next(r14); if (step) { r16 = step.value; } else { r14 = r16 = void 0; };
              r1[0] = r14;
              if (r14 === r9) { block = 721; continue; }
              r14 = r1[4];
              r15 = r1[5];
              r1[7] = r5;
              r14[4] = r16;
              r15 = r15.p.p;
              r16 = r15[0];
              r15 = r15[1];
              r15 = r15[3];
              r15 = Reflect.apply(r16, r9, [r15]);
              r18 = r15.rehostPatch;
              r17 = r14[4];
              r16 = {key: null, phoneId: null};
              r15 = r14[0];
              r16.key = r15;
              r15 = r14[1];
              r16.phoneId = r15;
              r15 = globalThis;
              r19 = H.globalValue("Date");
              r15 = r19.now;
              r15 = Reflect.apply(r15, r19, []);
              r15 = Reflect.apply(r18, r9, [r17, r16, r15]);
              r14[5] = r15;
              r15 = r14[5];
              r14 = r1[4];
              if (r15) { block = 643; continue; }
              r17 = r14[3];
              r16 = r17.push;
              r15 = r14[4];
              r15 = Reflect.apply(r16, r17, [r15]);
              r1[7] = r12;
              block = 485; continue;
            case 643:
              handler = 1097;
              r15 = r1[5];
              r15 = r15.p.p;
              r16 = r15[0];
              r15 = r15[1];
              r15 = r15[5];
              r15 = Reflect.apply(r16, r9, [r15]);
              r16 = r15.patchOutboxEntry;
              r15 = r14[4];
              r15 = r15.clientMessageId;
              r14 = r14[5];
              r15 = Reflect.apply(r16, r9, [r15, r14]);
              r1[8] = r7;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 721:
              handler = 1097;
              r14 = r1[4];
              r14 = r14[3];
              r1[3] = r14;
              r15 = r14;
              r14 = H.begin(r15);
              r1[3] = r15;
              r1[2] = r14;
            case 747:
              handler = 1097;
              r15 = r1[3];
              r14 = r1[2];
              step = H.next(r14); if (step) { r16 = step.value; } else { r14 = r16 = void 0; };
              r1[2] = r14;
              if (r14 === r9) { block = 813; continue; }
              r14 = r1[4];
              r15 = r1[5];
              r1[7] = r4;
              r14[6] = r16;
              r16 = r15[1];
              r15 = r16.add;
              r14 = r14[6];
              r14 = r14.clientMessageId;
              r14 = Reflect.apply(r15, r16, [r14]);
              r1[7] = r12;
              block = 747; continue;
            case 813:
              handler = 1097;
              r16 = r1[4];
              r15 = r1[5];
              r14 = r15.p;
              r17 = r14[2];
              r16 = make38650(r16);
              r16 = Reflect.apply(r17, r9, [r16]);
              r16 = r15[2];
              r15 = r15.p.p;
              r17 = r15[0];
              r15 = r15[1];
              r15 = r15[5];
              r15 = Reflect.apply(r17, r9, [r15]);
              r15 = r15.listOutbox;
              r15 = Reflect.apply(r15, r9, []);
              r15 = Reflect.apply(r16, r9, [r15]);
              r15 = r14[3];
              r14 = r15.current;
              r14 = r14 + r5;
              r15.current = r14;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 917:
              handler = 1097;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 936:
              handler = 1097;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 955:
              handler = 1097;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 964:
              handler = 1097;
              if (r3 === r5) { block = 1088; continue; }
              if (r3 === r4) { block = 1069; continue; }
              r1[5] = r11;
              r14 = H.scope(r10);
              r1[4] = r14;
              r14[0] = r9;
              r14[1] = r9;
              r14[2] = r9;
              r14[3] = r9;
              r14[4] = r9;
              r14[5] = r9;
              r14[6] = r9;
              r15 = r8[0];
              r14 = r8[1];
              r14 = r14[5];
              r14 = Reflect.apply(r15, r9, [r14]);
              r14 = r14.loadOutbox;
              r15 = Reflect.apply(r14, r9, []);
              r1[8] = r5;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 1069:
              handler = 1097;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 1088:
              handler = 1097;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 1097:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[6] = r14;
              r14 = r1[7];
              if (r12 === r14) { block = 1136; continue; }
              if (r5 === r14) { block = 1127; continue; }
              r1[8] = r13;
              block = 60; continue;
            case 1127:
              handler = -1;
              r1[8] = r4;
              block = 60; continue;
            case 1136:
              handler = -1;
              r2 = r7;
              r1[9] = r7;
              throw r6;
            case 1145:
              handler = -1;
              if (r3 === r5) { block = 1177; continue; }
              if (r3 === r4) { block = 1165; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1165:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1177:
              handler = -1;
              throw r0;
            case 1179:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
              r22 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r22);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37626
  function make37626(env) {
    return H.capture(function fn37626(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = arg1;
      r2 = r3.some;
      r0 = make38651(r1);
      r2 = Reflect.apply(r2, r3, [r0]);
      r0 = r3;
      if (r2) {
        r2 = r3.filter;
        r1 = make38652(r1);
        r0 = Reflect.apply(r2, r3, [r1]);
      }
      return r0;
    }, env);
  }

  // F38649
  function make38649(env) {
    return H.capture(function fn38649(arg1) {
      var r0, r1, r2, r3, r4, r5, r6;
      r4 = arg1;
      r5 = r4.sessionId;
      r3 = env.p;
      r3 = r3[1];
      r1 = r5 === r3;
      if (r1) {
        r3 = env;
        r5 = r4.deviceId;
        r0 = !r5;
        if (r5) {
          r6 = r4.deviceId;
          r5 = r3[0];
          r0 = r6 === r5;
        }
        if (!(r0)) {
          r4 = r4.deviceId;
          r3 = r3[1];
          r0 = r4 === r3;
        }
        r1 = r0;
      }
      return r1;
    }, env);
  }

  // F38650
  function make38650(env) {
    return H.capture(function fn38650(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env.p;
              r0 = H.scope(r0);
              r1 = arg1;
              r0[0] = r1;
              r4 = make39102(r0);
              r1 = env;
              r1 = r1[3];
              r3 = r1;
              r2 = H.begin(r3);
              r1 = void 0;
            case 37:
              handler = -1;
              r5 = r3;
              step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
              r6 = r2;
              if (r6 === r1) { block = 73; continue; }
              handler = 66;
              r0[1] = r5;
              r5 = Reflect.apply(r4, r1, []);
              if (r5) { block = 64; continue; }
              block = 37; continue;
            case 64:
              handler = 66;
              block = 37; continue;
            case 66:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 73:
              handler = -1;
              r0 = r0[0];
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

  // F38651
  function make38651(env) {
    return H.capture(function fn38651(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id === value;
    }, env);
  }

  // F38652
  function make38652(env) {
    return H.capture(function fn38652(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id !== value;
    }, env);
  }

  // F39102 · _loop
  function make39102(env) {
    return H.capture(function _loop() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r4 = H.scope(null);
            r8 = r5[1];
            r9 = r8.clientMessageId;
            r10 = globalThis;
            r6 = H.globalValue("HermesInternal");
            r7 = r6.concat;
            r6 = "pending-";
            r12 = Reflect.apply(r7, r6, [r9]);
            r4[0] = r12;
            r7 = r5[0];
            r6 = r7.some;
            r4 = make39258(r4);
            r4 = Reflect.apply(r6, r7, [r4]);
            r1 = 1;
            if (r4) { block = 406; continue; }
            r4 = env.p;
            r9 = r4[4];
            r4 = r9.current;
            r4 = r4 + r1;
            r9.current = r4;
            r11 = env.p.p;
            r15 = r11[0];
            r13 = r11[1];
            r4 = r13[7];
            r2 = void 0;
            r4 = Reflect.apply(r15, r2, [r4]);
            r7 = r4.upsertMessages;
            r6 = r5[0];
            r4 = {id: null, role: "user", pending: true, pendingState: null};
            r4.id = r12;
            r12 = H.globalValue("Date");
            r10 = r12.now;
            r14 = Reflect.apply(r10, r12, []);
            r16 = r8.state;
            r10 = "failed";
            r12 = "blocked";
            if (r16 === r12) { block = 210; continue; }
            r13 = r13[3];
            r13 = Reflect.apply(r15, r2, [r13]);
            r13 = r13.outboxInflightActive;
            r14 = Reflect.apply(r13, r2, [r8, r14]);
            r13 = "waiting";
            if (!r14) { block = 207; continue; }
            r13 = "sending";
          case 207:
            r10 = r13;
          case 210:
            r4.pendingState = r10;
            r10 = r8.state;
            if (!(r10 === r12)) { block = 232; continue; }
            r10 = r8.lastError;
            if (r10) { block = 236; continue; }
          case 232:
            r10 = {};
            block = 255; continue;
          case 236:
            r12 = {pendingError: null};
            r13 = r8.lastError;
            r12.pendingError = r13;
            r10 = r12;
          case 255:
            r18 = r4;
            r17 = r10;
            r10 = H.spread(r18, r17);
            r9 = r9.current;
            H.own(r4, "pendingOrder", r9);
            r9 = r8.clientMessageId;
            H.own(r4, "clientMessageId", r9);
            r9 = r8.text;
            H.own(r4, "text", r9);
            r9 = r8.attachments;
            r9 = r9.length;
            r0 = 0;
            if (r9 > r0) { block = 320; continue; }
            r9 = {};
            block = 353; continue;
          case 320:
            r10 = {images: null};
            r13 = r8.attachments;
            r12 = r13.map;
            r11 = r11[5];
            r11 = Reflect.apply(r12, r13, [r11]);
            r10.images = r11;
            r9 = r10;
          case 353:
            r18 = r4;
            r17 = r9;
            r9 = H.spread(r18, r17);
            r9 = r8.seq;
            r3 = null;
            if (!(r9 == r3)) { block = 376; continue; }
            r9 = 0;
          case 376:
            H.own(r4, "seq", r9);
            r8 = r8.createdAt;
            H.own(r4, "time", r8);
            r4 = Reflect.apply(r7, r2, [r6, r4]);
            r5[0] = r4;
            return r2;
          case 406:
            return r1;
        }
      }
    }, env);
  }

  // F39258
  function make39258(env) {
    return H.capture(function fn39258(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id === value;
    }, env);
  }

  return make2552(void 0);
};
