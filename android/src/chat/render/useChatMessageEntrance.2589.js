// Metro 2589 · useChatMessageEntrance
module.exports = function(H) {
  // F2590
  function make2590(env) {
    return H.capture(function module2589(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[4] = make17554(void 0);
      scope[5] = make17555(void 0);
      scope[6] = make17556(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useChatMessageEntrance = make17553(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      scope[3] = 500;
      return void 0;
    }, env);
  }

  // F17553 · useChatMessageEntrance
  function make17553(env) {
    return H.capture(function useChatMessageEntrance(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r11 = H.scope(env);
            r4 = arg1;
            r6 = r7[0];
            r5 = r7[1];
            r5 = r5[1];
            r1 = void 0;
            r5 = Reflect.apply(r6, r1, [r5]);
            r5 = r5.c;
            r0 = 13;
            r6 = Reflect.apply(r5, r1, [r0]);
            r15 = r4.sessionId;
            r17 = r4.loading;
            r11[0] = r17;
            r16 = r4.messages;
            r11[1] = r16;
            r8 = r6[0];
            r5 = globalThis;
            r9 = H.globalValue("Symbol");
            r4 = r9.for;
            r13 = "react.memo_cache_sentinel";
            r4 = Reflect.apply(r4, r9, [r13]);
            if (r8 === r4) { block = 101; continue; }
            r9 = r6[0];
            block = 131; continue;
          case 101:
            r4 = H.globalValue("Set");
            r8 = void 0;
            r20 = r8;
            r4 = Reflect.construct(r4, []);
            r4 = H.isObject(r4) ? r4 : r8;
            r0 = 0;
            r6[r0] = r4;
            r9 = r4;
          case 131:
            r4 = r7[2];
            r8 = r4.useRef;
            r8 = Reflect.apply(r8, r1, [r9]);
            r11[2] = r8;
            r9 = r4.useState;
            r7 = r7[6];
            r7 = Reflect.apply(r9, r1, [r7]);
            r12 = r7;
            r9 = H.begin(r12);
            r7 = r12;
            step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
            r7 = r9;
            r2 = r7 === r1;
            r7 = void 0;
            if (r2) { block = 191; continue; }
            r7 = r10;
          case 191:
            r10 = void 0;
            if (r2) { block = 221; continue; }
            step = H.next(r9); if (step) { r12 = step.value; } else { r9 = r12 = void 0; };
            r14 = r9;
            r3 = r14 === r1;
            r10 = void 0;
            r2 = r3;
            if (r3) { block = 221; continue; }
            r10 = r12;
            r2 = r3;
          case 221:
            r11[3] = r10;
            if (r2) { block = 231; continue; }
            H.close(r9, false);
          case 231:
            r10 = r6[1];
            r12 = H.globalValue("Symbol");
            r9 = r12.for;
            r9 = Reflect.apply(r9, r12, [r13]);
            if (r10 === r9) { block = 261; continue; }
            r10 = r6[1];
            block = 292; continue;
          case 261:
            r9 = H.globalValue("Map");
            r12 = void 0;
            r20 = r12;
            r9 = Reflect.construct(r9, []);
            r9 = H.isObject(r9) ? r9 : r12;
            r0 = 1;
            r6[r0] = r9;
            r10 = r9;
          case 292:
            r9 = r4.useRef;
            r9 = Reflect.apply(r9, r1, [r10]);
            r11[4] = r9;
            r9 = r4.useRef;
            r2 = false;
            r9 = Reflect.apply(r9, r1, [r2]);
            r11[5] = r9;
            r12 = r6[2];
            r14 = H.globalValue("Symbol");
            r10 = r14.for;
            r10 = Reflect.apply(r10, r14, [r13]);
            if (r12 === r10) { block = 352; continue; }
            r14 = r6[2];
            block = 367; continue;
          case 352:
            r10 = make27966(r11);
            r0 = 2;
            r6[r0] = r10;
            r14 = r10;
          case 367:
            r10 = r6[3];
            if (!(r10 === r15)) { block = 381; continue; }
            r12 = r6[4];
            block = 406; continue;
          case 381:
            r10 = [];
            r10[0] = r15;
            r0 = 3;
            r6[r0] = r15;
            r0 = 4;
            r6[r0] = r10;
            r12 = r10;
          case 406:
            r10 = r4.useEffect;
            r10 = Reflect.apply(r10, r1, [r14, r12]);
            r10 = r6[5];
            if (!(r10 === r17)) { block = 443; continue; }
            r10 = r6[6];
            if (!(r10 === r16)) { block = 443; continue; }
            r14 = r6[7];
            r12 = r6[8];
            block = 494; continue;
          case 443:
            r10 = make27967(r11);
            r15 = [];
            r15[0] = r17;
            r15[1] = r16;
            r0 = 5;
            r6[r0] = r17;
            r0 = 6;
            r6[r0] = r16;
            r0 = 7;
            r6[r0] = r10;
            r0 = 8;
            r6[r0] = r15;
            r12 = r15;
            r14 = r10;
          case 494:
            r10 = r4.useEffect;
            r10 = Reflect.apply(r10, r1, [r14, r12]);
            r10 = r6[9];
            r12 = H.globalValue("Symbol");
            r5 = r12.for;
            r5 = Reflect.apply(r5, r12, [r13]);
            if (r10 === r5) { block = 539; continue; }
            r10 = r6[9];
            r5 = r6[10];
            block = 568; continue;
          case 539:
            r11 = make27968(r11);
            r12 = [];
            r0 = 9;
            r6[r0] = r11;
            r0 = 10;
            r6[r0] = r12;
            r5 = r12;
            r10 = r11;
          case 568:
            r4 = r4.useEffect;
            r4 = Reflect.apply(r4, r1, [r10, r5]);
            r4 = r6[11];
            if (!(r4 === r7)) { block = 593; continue; }
            r4 = r6[12];
            block = 632; continue;
          case 593:
            r5 = {animatedMessageKeys: null, messageAnimationReadyRef: null, knownMessageKeysRef: null};
            r5.animatedMessageKeys = r7;
            r5.messageAnimationReadyRef = r9;
            r5.knownMessageKeysRef = r8;
            r0 = 11;
            r6[r0] = r7;
            r0 = 12;
            r6[r0] = r5;
            r4 = r5;
          case 632:
            return r4;
        }
      }
    }, env);
  }

  // F17554 · _temp3
  function make17554(env) {
    return H.capture(function _temp3(arg1) {
      var r0, r1, r2;
      r2 = arg1;
      r1 = r2.listKey;
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = r2.id;
      }
      return r1;
    }, env);
  }

  // F17555 · _temp2
  function make17555(env) {
    return H.capture(function _temp2(arg1) {
      var r0, r1, r2;
      r2 = arg1;
      r1 = r2.listKey;
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = r2.id;
      }
      return r1;
    }, env);
  }

  // F17556 · _temp
  function make17556(env) {
    return H.capture(function _temp() {
      const global_Set = H.globalValue("Set");
      const value = Reflect.construct(global_Set, []);
      return H.isObject(value) ? value : void 0;
    }, env);
  }

  // F27966 · t3
  function make27966(env) {
    return H.capture(function t3() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r1 = r2[5];
              r0 = false;
              r1.current = r0;
              r0 = r2[2];
              r1 = r0.current;
              r0 = r1.clear;
              r0 = Reflect.apply(r0, r1, []);
              r0 = r2[4];
              r1 = r0.current;
              r0 = r1.values;
              r0 = Reflect.apply(r0, r1, []);
              r3 = r0;
              r4 = H.begin(r3);
              r1 = globalThis;
              r0 = void 0;
            case 62:
              handler = -1;
              r5 = r3;
              step = H.next(r4); if (step) { r6 = step.value; } else { r4 = r6 = void 0; };
              r5 = r4;
              if (r5 === r0) { block = 96; continue; }
              handler = 89;
              r5 = H.globalValue("clearTimeout");
              r5 = Reflect.apply(r5, r0, [r6]);
              block = 62; continue;
            case 89:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 96:
              handler = -1;
              r3 = r2[4];
              r4 = r3.current;
              r3 = r4.clear;
              r3 = Reflect.apply(r3, r4, []);
              r2 = r2[3];
              r1 = H.globalValue("Set");
              r3 = void 0;
              r8 = r3;
              r1 = Reflect.construct(r1, []);
              r1 = H.isObject(r1) ? r1 : r3;
              r1 = Reflect.apply(r2, r0, [r1]);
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

  // F27967 · t5
  function make27967(env) {
    return H.capture(function t5() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = void 0;
              r11 = void 0;
              r10 = void 0;
              r8 = void 0;
              r2 = r1[0];
              if (r2) { block = 430; continue; }
              r4 = r1[2];
              r7 = r4.current;
              r3 = r1[5];
              r2 = r3.current;
              if (r2) { block = 102; continue; }
              r2 = globalThis;
              r6 = H.globalValue("Set");
              r9 = r1[1];
              r5 = r9.map;
              r2 = env.p;
              r2 = r2[5];
              r14 = Reflect.apply(r5, r9, [r2]);
              r5 = void 0;
              r15 = r5;
              r2 = Reflect.construct(r6, [r14]);
              r2 = H.isObject(r2) ? r2 : r5;
              r4.current = r2;
              r2 = true;
              r3.current = r2;
              return r0;
            case 102:
              handler = -1;
              r2 = H.scope(env);
              r4 = [];
              r2[0] = r4;
              r3 = r1[1];
              r9 = r3;
              r5 = H.begin(r9);
              r6 = "user";
              r3 = null;
            case 129:
              handler = -1;
              r12 = r9;
              step = H.next(r5); if (step) { r12 = step.value; } else { r5 = r12 = void 0; };
              r13 = r5;
              if (r13 === r0) { block = 246; continue; }
              handler = 239;
              r11 = r12;
              r13 = r12.listKey;
              if (!(r13 == r3)) { block = 164; continue; }
              r12 = r11;
              r13 = r12.id;
            case 164:
              handler = 239;
              r10 = r13;
              r12 = r7.has;
              r12 = Reflect.apply(r12, r7, [r13]);
              if (r12) { block = 237; continue; }
              r13 = r7.add;
              r12 = r10;
              r12 = Reflect.apply(r13, r7, [r12]);
              r12 = r11;
              r12 = r12.role;
              if (!(r12 === r6)) { block = 235; continue; }
              r12 = r11;
              r12 = r12.listKey;
              if (!(r12 === r0)) { block = 233; continue; }
              r13 = r4.push;
              r12 = r10;
              r12 = Reflect.apply(r13, r4, [r12]);
              block = 129; continue;
            case 233:
              handler = 239;
              block = 129; continue;
            case 235:
              handler = 239;
              block = 129; continue;
            case 237:
              handler = 239;
              block = 129; continue;
            case 239:
              handler = -1;
              r3 = caught;
              H.close(r5, true);
              throw r3;
            case 246:
              handler = -1;
              r5 = r7.size;
              r9 = r1[1];
              r3 = r9.length;
              if (!(r5 > r3)) { block = 362; continue; }
              r3 = globalThis;
              r6 = H.globalValue("Set");
              r5 = r9.map;
              r3 = env.p;
              r3 = r3[4];
              r14 = Reflect.apply(r5, r9, [r3]);
              r5 = void 0;
              r15 = r5;
              r3 = Reflect.construct(r6, [r14]);
              r6 = H.isObject(r3) ? r3 : r5;
              r3 = r7;
              r5 = H.begin(r3);
            case 310:
              handler = -1;
              r9 = r3;
              step = H.next(r5); if (step) { r10 = step.value; } else { r5 = r10 = void 0; };
              r9 = r5;
              if (r9 === r0) { block = 362; continue; }
              handler = 355;
              r8 = r10;
              r9 = r6.has;
              r9 = Reflect.apply(r9, r6, [r10]);
              if (r9) { block = 353; continue; }
              r10 = r7.delete;
              r9 = r8;
              r9 = Reflect.apply(r10, r7, [r9]);
            case 353:
              handler = 355;
              block = 310; continue;
            case 355:
              handler = -1;
              r3 = caught;
              H.close(r5, true);
              throw r3;
            case 362:
              handler = -1;
              r5 = r4.length;
              r3 = 0;
              if (r5 === r3) { block = 428; continue; }
              r3 = r1[3];
              r2 = make34579(r2);
              r2 = Reflect.apply(r3, r0, [r2]);
              r3 = make34580(r1);
              r1 = r4;
              r2 = H.begin(r1);
            case 398:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r4 = step.value; } else { r2 = r4 = void 0; };
              r5 = r2;
              if (r5 === r0) { block = 426; continue; }
              handler = 419;
              r4 = Reflect.apply(r3, r0, [r4]);
              block = 398; continue;
            case 419:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 426:
              handler = -1;
              return r0;
            case 428:
              handler = -1;
              return r0;
            case 430:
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

  // F27968 · t7
  function make27968(env) {
    return H.capture(function t7() {
      return make34581(env);
    }, env);
  }

  // F34579
  function make34579(env) {
    return H.capture(function fn34579(arg1) {
      const global_Set = H.globalValue("Set");
      const value = [];
      const value2 = H.append(value, arg1, 0);
      const value3 = env[0];
      H.append(value, value3, value2);
      const value4 = Reflect.construct(global_Set, [value]);
      return H.isObject(value4) ? value4 : void 0;
    }, env);
  }

  // F34580 · _loop
  function make34580(env) {
    return H.capture(function _loop(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const global_setTimeout = H.globalValue("setTimeout");
      const get_p = env.p;
      const value = get_p[3];
      const value2 = make37693(scope);
      const value3 = global_setTimeout(value2, value);
      const value4 = env[4];
      const get_current = value4.current;
      const get_set = get_current.set;
      Reflect.apply(get_set, get_current, [arg1, value3]);
      return void 0;
    }, env);
  }

  // F34581
  function make34581(env) {
    return H.capture(function fn34581() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[4];
              r2 = r0.current;
              r0 = r2.values;
              r0 = Reflect.apply(r0, r2, []);
              r4 = r0;
              r3 = H.begin(r4);
              r2 = globalThis;
              r0 = void 0;
            case 31:
              handler = -1;
              r5 = r4;
              step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
              r5 = r3;
              if (r5 === r0) { block = 65; continue; }
              handler = 58;
              r5 = H.globalValue("clearTimeout");
              r5 = Reflect.apply(r5, r0, [r6]);
              block = 31; continue;
            case 58:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 65:
              handler = -1;
              r1 = r1[4];
              r2 = r1.current;
              r1 = r2.clear;
              r1 = Reflect.apply(r1, r2, []);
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

  // F37693
  function make37693(env) {
    return H.capture(function fn37693() {
      const get_p = env.p;
      const value = get_p[4];
      const get_current = value.current;
      const get_delete = get_current.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, get_current, [value2]);
      const value3 = get_p[3];
      const value4 = make38668(env);
      value3(value4);
      return void 0;
    }, env);
  }

  // F38668
  function make38668(env) {
    return H.capture(function fn38668(arg1) {
      const global_Set = H.globalValue("Set");
      const value = Reflect.construct(global_Set, [arg1]);
      const value2 = H.isObject(value) ? value : void 0;
      const get_delete = value2.delete;
      const value3 = env[0];
      Reflect.apply(get_delete, value2, [value3]);
      return value2;
    }, env);
  }

  return make2590(void 0);
};
