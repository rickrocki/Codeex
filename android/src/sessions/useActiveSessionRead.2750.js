// Metro 2750 · useActiveSessionRead
module.exports = function(H) {
  // F2751
  function make2751(env) {
    return H.capture(function module2750(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useActiveSessionRead = make18197(scope);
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

  // F18197 · useActiveSessionRead
  function make18197(env) {
    return H.capture(function useActiveSessionRead(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      r3 = H.scope(env);
      r4 = arg1;
      r9 = r4.api;
      r3[0] = r9;
      r11 = r4.deviceKey;
      r7 = r4.sessionId;
      r3[1] = r7;
      r5 = r4.summary;
      r1 = void 0;
      r3[2] = r1;
      r3[3] = r1;
      r3[4] = r1;
      r4 = void 0;
      if (r5) {
        r6 = r5.running;
        r4 = void 0;
        if (!(r6)) {
          r4 = r5.lastTurn;
        }
      }
      if (!(r4)) {
        r6 = null;
        if (r5) {
          r8 = r5.running;
          r6 = null;
          if (!(r8)) {
            r8 = r5.lastTurnError;
            r6 = null;
            if (r8) {
              r8 = r5.lastTurnError;
              r13 = r8.turn;
              r5 = r5.lastTurnError;
              r12 = r5.at;
              if (!(r12)) {
                r12 = 0;
              }
              r5 = globalThis;
              r5 = H.globalValue("HermesInternal");
              r10 = r5.concat;
              r8 = ":";
              r5 = "failed:";
              r6 = Reflect.apply(r10, r5, [r13, r8, r12]);
            }
          }
        }
      } else {
        r18 = r4.status;
        r16 = r4.turn;
        r14 = r4.endedAt;
        r4 = globalThis;
        r4 = H.globalValue("HermesInternal");
        r8 = r4.concat;
        r5 = ":";
        r19 = "";
        r17 = r5;
        r15 = r5;
        r6 = Reflect.apply(r8, r19, [r18, r17, r16, r15, r14]);
      }
      r3[2] = r6;
      r10 = "";
      r8 = r10;
      if (r7) {
        if (!(r11)) {
          r11 = "default";
        }
        r4 = globalThis;
        r4 = H.globalValue("HermesInternal");
        r5 = r4.concat;
        r4 = ":";
        r8 = Reflect.apply(r5, r10, [r11, r4, r7]);
      }
      r4 = env;
      r3[3] = r8;
      r4 = r4[3];
      r10 = r4.useRef;
      r5 = {key: "", signature: null};
      r5 = Reflect.apply(r10, r1, [r5]);
      r3[4] = r5;
      r5 = r4.useEffect;
      r4 = [];
      r4[0] = r9;
      r4[1] = r8;
      r4[2] = r7;
      r4[3] = r6;
      r3 = make28827(r3);
      r3 = Reflect.apply(r5, r1, [r3, r4]);
      return r1;
    }, env);
  }

  // F28827
  function make28827(env) {
    return H.capture(function fn28827() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r7 = r3[4];
            r5 = r7.current;
            r6 = r5.signature;
            r4 = r3[2];
            r1 = r6 !== r4;
            if (r1) { block = 54; continue; }
            r0 = null;
            r0 = r4 !== r0;
            if (!r0) { block = 51; continue; }
            r8 = r5.api;
            r6 = r3[0];
            r0 = r8 !== r6;
          case 51:
            r1 = r0;
          case 54:
            r6 = r3[3];
            r8 = "";
            r0 = r6 !== r8;
            if (!r0) { block = 78; continue; }
            r5 = r5.key;
            r0 = r5 !== r6;
          case 78:
            r5 = {key: null, signature: null, api: null};
            r5.key = r6;
            r5.signature = r4;
            r6 = r3[0];
            r5.api = r6;
            r7.current = r5;
            if (r0) { block = 116; continue; }
            if (!r1) { block = 129; continue; }
          case 116:
            if (!r4) { block = 129; continue; }
            if (!r6) { block = 129; continue; }
            r4 = r3[1];
            if (r4) { block = 133; continue; }
          case 129:
            r1 = void 0;
            return r1;
          case 133:
            r3 = H.scope(null);
            r3[0] = r4;
            r5 = env.p;
            r7 = r5[0];
            r4 = r5[1];
            r4 = r4[3];
            r1 = void 0;
            r4 = Reflect.apply(r7, r1, [r4]);
            r4 = r4.getSessionStore;
            r4 = Reflect.apply(r4, r1, [r6]);
            r3[1] = r4;
            r0 = false;
            r3[2] = r0;
            r3[3] = r0;
            r2 = null;
            r3[4] = r2;
            r3[5] = r0;
            r4 = H.scope(r3);
            r4[0] = r1;
            r5 = r5[2];
            r6 = r5.default;
            r5 = make37831(r4);
            r5 = Reflect.apply(r6, r1, [r5]);
            r4[0] = r5;
            r4 = make37832(r4);
            r3[6] = r4;
            r4 = Reflect.apply(r4, r1, []);
            r3 = make35023(r3);
            return r3;
        }
      }
    }, env);
  }

  // F35023
  function make35023(env) {
    return H.capture(function fn35023() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r0 = true;
      r1[2] = r0;
      r2 = r1[4];
      r0 = null;
      if (!(r2 === r0)) {
        r2 = globalThis;
        r2 = H.globalValue("clearTimeout");
        r1 = r1[4];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F37831
  function make37831(env) {
    return H.capture(function fn37831() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make38755(scope));
    }, env);
  }

  // F37832 · markActiveSessionRead
  function make37832(env) {
    return H.capture(function markActiveSessionRead() {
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

  // F38755 · ?anon_0_
  function make38755(env) {
    return H.capture(function fn38755() {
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
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 500; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r16 = r2;
              r7 = 3;
              r5 = 1;
              r15 = 0;
              r14 = true;
              r13 = env.p;
              r12 = r13.p;
              r11 = false;
              r10 = globalThis;
              r9 = 2000;
              r8 = void 0;
              if (r16 === r7) { block = 466; continue; }
            case 65:
              handler = 418;
              r2 = r4;
              r1[5] = r4;
              r16 = r1[4];
              if (r15 === r16) { block = 287; continue; }
              if (r5 === r16) { block = 262; continue; }
              if (r4 === r16) { block = 164; continue; }
              if (r3 === r5) { block = 155; continue; }
              if (r3 === r4) { block = 120; continue; }
              r16 = r1[1];
              r16 = r16.p;
              r16[5] = r11;
              r1[3] = r5;
              block = 227; continue;
            case 120:
              handler = 418;
              r1[3] = r15;
              r16 = r1[1];
              r16 = r16.p;
              r16[3] = r11;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 155:
              handler = 418;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 164:
              handler = 418;
              r16 = r1[0];
              r17 = r1[1];
              r6 = r1[2];
              r1[3] = r5;
              r17 = r17.p;
              r18 = r17[5];
              if (r18) { block = 195; continue; }
              r17[5] = r14;
            case 195:
              handler = 418;
              r18 = r17[2];
              if (r18) { block = 227; continue; }
              r18 = H.globalValue("setTimeout");
              r16 = r16.p;
              r16 = make39134(r16);
              r16 = Reflect.apply(r18, r8, [r16, r9]);
              r17[4] = r16;
            case 227:
              handler = 418;
              r1[3] = r15;
              r16 = r1[1];
              r16 = r16.p;
              r16[3] = r11;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: void 0, done: true};
              return r16;
            case 262:
              handler = 418;
              r17 = r1[1];
              r16 = r1[2];
              r6 = r16;
              r1[3] = r15;
              r17 = r17.p;
              r17[3] = r11;
              throw r16;
            case 287:
              handler = 418;
              if (r3 === r5) { block = 409; continue; }
              if (r3 === r4) { block = 390; continue; }
              r1[1] = r13;
              r1[0] = r13;
              r16 = r12[2];
              if (r16) { block = 371; continue; }
              r16 = r12[3];
              if (r16) { block = 371; continue; }
              r12[3] = r14;
              r1[3] = r4;
              r18 = r12[1];
              r17 = r18.markSessionRead;
              r16 = r12[0];
              r17 = Reflect.apply(r17, r18, [r16]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 371:
              handler = 418;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: void 0, done: true};
              return r16;
            case 390:
              handler = 418;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 409:
              handler = 418;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 418:
              handler = -1;
              r16 = caught;
              r6 = r16;
              r1[2] = r16;
              r16 = r1[3];
              if (r15 === r16) { block = 457; continue; }
              if (r5 === r16) { block = 448; continue; }
              r1[4] = r4;
              block = 65; continue;
            case 448:
              handler = -1;
              r1[4] = r5;
              block = 65; continue;
            case 457:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 466:
              handler = -1;
              if (r3 === r5) { block = 498; continue; }
              if (r3 === r4) { block = 486; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 486:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 498:
              handler = -1;
              throw r0;
            case 500:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F39134
  function make39134(env) {
    return H.capture(function fn39134() {
      const value = env[6];
      value();
      return void 0;
    }, env);
  }

  return make2751(void 0);
};
