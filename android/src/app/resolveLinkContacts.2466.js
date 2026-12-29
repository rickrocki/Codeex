// Metro 2466 · resolveLinkContacts
module.exports = function(H) {
  // F2467
  function make2467(env) {
    return H.capture(function module2466(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[4] = make17004(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.resolveLinkContacts = make17005(scope);
      exports.resolveSessionSummary = make17003(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      scope[3] = 30000;
      return void 0;
    }, env);
  }

  // F17003 · resolveSessionSummary
  function make17003(env) {
    return H.capture(function resolveSessionSummary(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[4];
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

  // F17004 · _resolveSessionSummary
  function make17004(env) {
    return H.capture(function _resolveSessionSummary() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27408(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[4] = r2;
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

  // F17005 · resolveLinkContacts
  function make17005(env) {
    return H.capture(function resolveLinkContacts(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = env;
              r2 = arg1;
              r0 = [];
              if (r2) { block = 15; continue; }
              return r0;
            case 15:
              handler = -1;
              r1 = r2.values;
              r1 = Reflect.apply(r1, r2, []);
              r3 = r1;
              r2 = H.begin(r3);
              r1 = void 0;
            case 32:
              handler = -1;
              r5 = r3;
              step = H.next(r2); if (step) { r6 = step.value; } else { r2 = r6 = void 0; };
              r5 = r2;
              if (r5 === r1) { block = 136; continue; }
              handler = 129;
              r7 = r4[0];
              r5 = r4[1];
              r5 = r5[2];
              r5 = Reflect.apply(r7, r1, [r5]);
              r5 = r5.getSessionStore;
              r8 = Reflect.apply(r5, r1, [r6]);
              r6 = r0.push;
              r5 = {online: null, lastSeenAt: null};
              r7 = r8.isSuspended;
              r7 = Reflect.apply(r7, r8, []);
              r7 = !r7;
              r5.online = r7;
              r7 = r8.getSnapshot;
              r7 = Reflect.apply(r7, r8, []);
              r7 = r7.syncedAt;
              r5.lastSeenAt = r7;
              r5 = Reflect.apply(r6, r0, [r5]);
              block = 32; continue;
            case 129:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 136:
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

  // F27408
  function make27408(env) {
    return H.capture(function fn27408(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = arguments[2];
      scope[2] = value;
      scope[6] = 0;
      scope[7] = 0;
      const value2 = H.generator(make34278(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F34278 · ?anon_0_
  function make34278(env) {
    return H.capture(function fn34278(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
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
              if (r0 === r4) { block = 849; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 812; continue; }
              handler = 801;
              r2 = r4;
              r1[7] = r4;
              r7 = r1[6];
              r10 = 0;
              if (r10 === r7) { block = 655; continue; }
              r5 = 1;
              if (r5 === r7) { block = 196; continue; }
              if (r3 === r5) { block = 187; continue; }
              if (r3 === r4) { block = 168; continue; }
              r7 = r1[4];
              r7[8] = r0;
              r7 = r7[8];
              r8 = r7.unchanged;
              r7 = r1[4];
              if (r8) { block = 113; continue; }
              r8 = r7[8];
              r8 = r8.items;
              block = 122; continue;
            case 113:
              handler = 801;
              r7 = r7[4];
              r8 = r7.items;
            case 122:
              handler = 801;
              r7 = r1[4];
              r7[9] = r8;
              r9 = r7[9];
              r8 = r9.find;
              r7 = make37548(r7);
              r8 = Reflect.apply(r8, r9, [r7]);
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 168:
              handler = 801;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 187:
              handler = 801;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 196:
              handler = 801;
              if (r3 === r5) { block = 646; continue; }
              if (r3 === r4) { block = 627; continue; }
              r8 = r1[4];
              r7 = r1[5];
              r11 = r7[0];
              r7 = r7[1];
              r9 = r7[2];
              r7 = void 0;
              r9 = Reflect.apply(r11, r7, [r9]);
              r11 = r9.getSessionStore;
              r9 = r8[0];
              r9 = Reflect.apply(r11, r7, [r9]);
              r8[3] = r9;
              r11 = r8[3];
              r9 = r11.getSnapshot;
              r9 = Reflect.apply(r9, r11, []);
              r8[4] = r9;
              r9 = r8[4];
              r12 = r9.items;
              r11 = r12.find;
              r9 = make37547(r8);
              r9 = Reflect.apply(r11, r12, [r9]);
              r8[5] = r9;
              r8 = r8[4];
              r8 = r8.syncedAt;
              r9 = r8 > r10;
              if (!r9) { block = 366; continue; }
              r11 = r1[4];
              r8 = r1[5];
              r12 = globalThis;
              r13 = H.globalValue("Date");
              r12 = r13.now;
              r12 = Reflect.apply(r12, r13, []);
              r11 = r11[4];
              r11 = r11.syncedAt;
              r11 = r12 - r11;
              r8 = r8[3];
              r9 = r11 <= r8;
            case 366:
              handler = 801;
              r8 = r1[4];
              r8[6] = r9;
              r9 = r8[5];
              if (!r9) { block = 498; continue; }
              r9 = r8[3];
              r8 = r9.signalIsLive;
              r8 = Reflect.apply(r8, r9, []);
              if (r8) { block = 409; continue; }
              r8 = r1[4];
              r8 = r8[6];
              if (!r8) { block = 498; continue; }
            case 409:
              handler = 801;
              r8 = r1[4];
              r12 = r8[3];
              r11 = r12.runningClaim;
              r9 = r8[1];
              r9 = Reflect.apply(r11, r12, [r9]);
              r8[7] = r9;
              r11 = r8[7];
              r8 = null;
              r12 = r11 == r8;
              r9 = void 0;
              if (r12) { block = 456; continue; }
              r9 = r11.at;
            case 456:
              handler = 801;
              r1[3] = r9;
              if (!(r9 == r8)) { block = 482; continue; }
              r9 = r1[4];
              r9 = r9[4];
              r9 = r9.syncedAt;
              r1[3] = r9;
            case 482:
              handler = 801;
              r9 = r1[4];
              r11 = r1[3];
              r9 = r9[2];
              if (r11 >= r9) { block = 562; continue; }
            case 498:
              handler = 801;
              r9 = r1[4];
              r12 = r9[0];
              r11 = r12.sessionsPage;
              r9 = r9[4];
              r9 = r9.sessionsRevision;
              if (r9) { block = 527; continue; }
              r9 = void 0;
            case 527:
              handler = 801;
              r7 = false;
              r7 = Reflect.apply(r11, r12, [r7, r9]);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 562:
              handler = 801;
              r5 = r1[4];
              r7 = r5[7];
              if (r7 === r8) { block = 604; continue; }
              r7 = {};
              r14 = r5[5];
              r15 = r7;
              r8 = H.spread(r15, r14);
              r8 = r5[7];
              r8 = r8.running;
              H.own(r7, "running", r8);
              block = 608; continue;
            case 604:
              handler = 801;
              r7 = r5[5];
            case 608:
              handler = 801;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 627:
              handler = 801;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 646:
              handler = 801;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 655:
              handler = 801;
              r5 = 1;
              if (r3 === r5) { block = 792; continue; }
              if (r3 === r4) { block = 773; continue; }
              r7 = env.p;
              r1[5] = r7;
              r8 = H.scope(null);
              r1[4] = r8;
              r7 = void 0;
              r8[2] = r7;
              r9 = r1[0];
              r8[0] = r9;
              r9 = r1[1];
              r8[1] = r9;
              r9 = r1[2];
              if (!(r9 === r7)) { block = 718; continue; }
              r9 = 0;
            case 718:
              handler = 801;
              r8[2] = r9;
              r8[3] = r7;
              r8[4] = r7;
              r8[5] = r7;
              r8[6] = r7;
              r8[7] = r7;
              r8[8] = r7;
              r8[9] = r7;
              r1[6] = r5;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 773:
              handler = 801;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 792:
              handler = 801;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 801:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[7] = r6;
              throw r5;
            case 812:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 847; continue; }
              if (r3 === r4) { block = 835; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 835:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 847:
              handler = -1;
              throw r0;
            case 849:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r15 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r15);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37547
  function make37547(env) {
    return H.capture(function fn37547(arg1) {
      const get_sessionId = arg1.sessionId;
      const value = env[1];
      return get_sessionId === value;
    }, env);
  }

  // F37548
  function make37548(env) {
    return H.capture(function fn37548(arg1) {
      const get_sessionId = arg1.sessionId;
      const value = env[1];
      return get_sessionId === value;
    }, env);
  }

  return make2467(void 0);
};
