// Metro 1753 · channelLedger
module.exports = function(H) {
  // F1754
  function make1754(env) {
    return H.capture(function module1753(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.RESUME_GRACE_MS = void 0;
      exports.accountOf = make12087(scope);
      exports.createChannelLedger = make12088(scope);
      scope[2] = 64;
      scope[3] = 3;
      scope[4] = 300000;
      exports.RESUME_GRACE_MS = 8000;
      scope[5] = 8000;
      return void 0;
    }, env);
  }

  // F12087 · accountOf
  function make12087(env) {
    return H.capture(function accountOf(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_accountKey = value4.accountKey;
      return get_accountKey(arg1, arg2);
    }, env);
  }

  // F12088 · createChannelLedger
  function make12088(env) {
    return H.capture(function createChannelLedger(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = H.scope(env);
      r2 = arg1;
      r3[0] = r2;
      r4 = globalThis;
      r4 = H.globalValue("Map");
      r5 = void 0;
      r6 = r5;
      r4 = Reflect.construct(r4, []);
      r4 = H.isObject(r4) ? r4 : r5;
      r3[1] = r4;
      r4 = r2.now;
      if (!(r4)) {
        r1 = void 0;
        r4 = make23550(r1);
      }
      r2 = env;
      r3[2] = r4;
      r0 = 0;
      r3[4] = r0;
      r4 = make23551(r3);
      r3[5] = r4;
      r1 = void 0;
      r4 = make23552(r1);
      r3[6] = r4;
      r4 = make23553(r3);
      r3[7] = r4;
      r4 = make23554(r3);
      r3[8] = r4;
      r4 = make23555(r3);
      r3[9] = r4;
      r4 = make23556(r2);
      r3[10] = r4;
      r2 = make23557(r3);
      r3[11] = r2;
      r2 = {thresholdOf: null, noteFailure: null, noteProven: null, isSuspended: null, suspendedAmong: null, suspend: null, forgetProven: null, isSuspect: null, provenAtOf: null, failuresOf: null, inResumeGrace: null, clear: null};
      r2.thresholdOf = r4;
      r4 = make23558(r3);
      r2.noteFailure = r4;
      r4 = make23559(r3);
      r2.noteProven = r4;
      r4 = make23560(r3);
      r2.isSuspended = r4;
      r4 = make23561(r3);
      r2.suspendedAmong = r4;
      r4 = make23562(r3);
      r2.suspend = r4;
      r4 = make23563(r3);
      r2.forgetProven = r4;
      r4 = make23564(r3);
      r2.isSuspect = r4;
      r4 = make23565(r3);
      r2.provenAtOf = r4;
      r4 = make23566(r3);
      r2.failuresOf = r4;
      r4 = make23567(r3);
      r2.inResumeGrace = r4;
      r3 = make23568(r3);
      r2.clear = r3;
      return r2;
    }, env);
  }

  // F23550
  function make23550(env) {
    return H.capture(function fn23550() {
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      return Reflect.apply(get_now, global_Date, []);
    }, env);
  }

  // F23551 · now
  function make23551(env) {
    return H.capture(function now() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[2];
              r5 = void 0;
              r0 = Reflect.apply(r0, r5, []);
              r2 = r1[3];
              if (r2 === r5) { block = 75; continue; }
              if (!(r0 < r2)) { block = 75; continue; }
              r3 = r1[1];
              r2 = r3.values;
              r2 = Reflect.apply(r2, r3, []);
              r4 = r2;
              r3 = H.begin(r4);
              r2 = 0;
            case 46:
              handler = -1;
              r6 = r4;
              step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
              r7 = r3;
              if (r7 === r5) { block = 75; continue; }
              handler = 68;
              r6.suspendUntil = r2;
              block = 46; continue;
            case 68:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 75:
              handler = -1;
              r1[3] = r0;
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

  // F23552 · blank
  function make23552(env) {
    return H.capture(function blank() {
    }, env);
  }

  // F23553 · addressOf
  function make23553(env) {
    return H.capture(function addressOf(arg1, arg2) {
    }, env);
  }

  // F23554 · read
  function make23554(env) {
    return H.capture(function read(arg1, arg2) {
    }, env);
  }

  // F23555 · write
  function make23555(env) {
    return H.capture(function write(arg1, arg2) {
    }, env);
  }

  // F23556 · thresholdOf
  function make23556(env) {
    return H.capture(function thresholdOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg1;
      r5 = "wan";
      r6 = "relay";
      if (!(r4 === r6)) {
        r5 = r4;
      }
      r4 = env;
      r6 = r4[0];
      r4 = r4[1];
      r4 = r4[0];
      r1 = void 0;
      r4 = Reflect.apply(r6, r1, [r4]);
      r4 = r4.channelSpec;
      r5 = Reflect.apply(r4, r1, [r5]);
      r2 = null;
      r3 = r5 == r2;
      r4 = void 0;
      if (!(r3)) {
        r4 = r5.backoffThreshold;
      }
      if (!(!(r4 == r2))) {
        r4 = 2;
      }
      return r4;
    }, env);
  }

  // F23557 · inResumeGrace
  function make23557(env) {
    return H.capture(function inResumeGrace(arg1) {
    }, env);
  }

  // F23558 · noteFailure
  function make23558(env) {
    return H.capture(function noteFailure(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      r10 = env;
      r4 = r10[11];
      if (!(typeof r4 === "function")) {
        r20 = "Trying to call a non-function";
        r4 = H.invalid(r20);
      }
      r11 = arg1;
      r4 = "unknown";
      r1 = r11 !== r4;
      if (r1) {
        r4 = r10[4];
        r0 = 0;
        r1 = r4 > r0;
      }
      if (r1) {
        r4 = r10[5];
        r3 = void 0;
        r5 = Reflect.apply(r4, r3, []);
        r4 = r10[4];
        r1 = r5 < r4;
      }
      if (!(r1)) {
        r9 = arg2;
        r4 = r10[5];
        r2 = void 0;
        r8 = Reflect.apply(r4, r2, []);
        r12 = env.p;
        r15 = r12[0];
        r13 = r12[1];
        r4 = r13[0];
        r4 = Reflect.apply(r15, r2, [r4]);
        r4 = r4.accountKey;
        r7 = Reflect.apply(r4, r2, [r11, r9]);
        if (!(r7)) {
          r1 = false;
          return r1;
        }
        r4 = r10[8];
        if (!(typeof r4 === "function")) {
          r20 = "Trying to call a non-function";
          r4 = H.invalid(r20);
        }
        r6 = r10[1];
        r5 = r6.get;
        r4 = r13[0];
        r4 = Reflect.apply(r15, r2, [r4]);
        r4 = r4.accountKey;
        r4 = Reflect.apply(r4, r2, [r11, r9]);
        r5 = Reflect.apply(r5, r6, [r4]);
        r1 = null;
        if (!(!(r5 == r1))) {
          r4 = r10[6];
          if (!(typeof r4 === "function")) {
            r20 = "Trying to call a non-function";
            r4 = H.invalid(r20);
          }
          r5 = {failures: 0, suspendUntil: 0, provenAt: 0};
        }
        r9 = globalThis;
        r16 = H.globalValue("Math");
        r14 = r16.min;
        r4 = r5.failures;
        r0 = 1;
        r4 = r4 + r0;
        r3 = r12[2];
        r4 = Reflect.apply(r14, r16, [r4, r3]);
        r5.failures = r4;
        r4 = r10[9];
        if (!(typeof r4 === "function")) {
          r20 = "Trying to call a non-function";
          r14 = H.invalid(r20);
        }
        r14 = r6.set;
        r14 = Reflect.apply(r14, r6, [r7, r5]);
        r14 = r10[10];
        if (!(typeof r14 === "function")) {
          r20 = "Trying to call a non-function";
          r14 = H.invalid(r20);
        }
        r14 = "wan";
        r16 = "relay";
        if (!(r11 === r16)) {
          r14 = r11;
        }
        r13 = r13[0];
        r13 = Reflect.apply(r15, r2, [r13]);
        r13 = r13.channelSpec;
        r13 = Reflect.apply(r13, r2, [r14]);
        r3 = r13 == r1;
        r18 = void 0;
        if (!(r3)) {
          r18 = r13.backoffThreshold;
        }
        if (!(!(r18 == r1))) {
          r18 = 2;
        }
        r13 = r5.failures;
        if (!(!(r13 >= r18))) {
          r15 = H.globalValue("Math");
          r14 = r15.max;
          r13 = r5.suspendUntil;
          r17 = r10[0];
          r16 = r17.backoffMs;
          r10 = r5.failures;
          r10 = r10 - r18;
          r10 = Reflect.apply(r16, r17, [r10]);
          r10 = r8 + r10;
          r10 = Reflect.apply(r14, r15, [r13, r10]);
          r5.suspendUntil = r10;
          r10 = "cloudflare";
          if (!(!(r11 === r10))) {
            r10 = r5.failures;
            r1 = r12[3];
            if (!(!(r10 >= r1))) {
              r11 = H.globalValue("Math");
              r10 = r11.max;
              r9 = r5.suspendUntil;
              r1 = r12[4];
              r8 = r8 + r1;
              r8 = Reflect.apply(r10, r11, [r9, r8]);
              r5.suspendUntil = r8;
              if (!(typeof r4 === "function")) {
                r20 = "Trying to call a non-function";
                r4 = H.invalid(r20);
              }
              r4 = r6.set;
              r4 = Reflect.apply(r4, r6, [r7, r5]);
            }
          }
        }
        r1 = true;
        return r1;
      }
      r1 = false;
      return r1;
    }, env);
  }

  // F23559 · noteProven
  function make23559(env) {
    return H.capture(function noteProven(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r2 = r1[7];
      if (!(typeof r2 === "function")) {
        r7 = "Trying to call a non-function";
        r2 = H.invalid(r7);
      }
      r4 = arg1;
      r3 = arg2;
      if (!(r3)) {
        r5 = r1[0];
        r2 = r5.addressOf;
        r3 = Reflect.apply(r2, r5, [r4]);
      }
      r2 = env.p;
      r5 = r2[0];
      r2 = r2[1];
      r2 = r2[0];
      r0 = void 0;
      r2 = Reflect.apply(r5, r0, [r2]);
      r2 = r2.accountKey;
      r4 = Reflect.apply(r2, r0, [r4, r3]);
      if (!(r4)) {
        return r0;
      }
      r2 = r1[9];
      r3 = {failures: 0, suspendUntil: 0, provenAt: null};
      r5 = r1[5];
      r5 = Reflect.apply(r5, r0, []);
      r3.provenAt = r5;
      if (!(typeof r2 === "function")) {
        r7 = "Trying to call a non-function";
        r2 = H.invalid(r7);
      }
      r2 = r1[1];
      r1 = r2.set;
      r1 = Reflect.apply(r1, r2, [r4, r3]);
      return r0;
    }, env);
  }

  // F23560 · isSuspended
  function make23560(env) {
    return H.capture(function isSuspended(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = env;
      r1 = r3[5];
      r0 = void 0;
      r2 = Reflect.apply(r1, r0, []);
      r1 = r3[8];
      if (!(typeof r1 === "function")) {
        r10 = "Trying to call a non-function";
        r1 = H.invalid(r10);
      }
      r7 = arg1;
      r6 = arg2;
      r5 = r3[1];
      r4 = r5.get;
      r1 = env.p;
      r8 = r1[0];
      r1 = r1[1];
      r1 = r1[0];
      r1 = Reflect.apply(r8, r0, [r1]);
      r1 = r1.accountKey;
      r1 = Reflect.apply(r1, r0, [r7, r6]);
      r1 = Reflect.apply(r4, r5, [r1]);
      r0 = null;
      if (!(!(r1 == r0))) {
        r3 = r3[6];
        if (!(typeof r3 === "function")) {
          r10 = "Trying to call a non-function";
          r3 = H.invalid(r10);
        }
        r1 = {failures: 0, suspendUntil: 0, provenAt: 0};
      }
      r1 = r1.suspendUntil;
      r0 = r2 < r1;
      return r0;
    }, env);
  }

  // F23561 · suspendedAmong
  function make23561(env) {
    return H.capture(function suspendedAmong(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = H.scope(env);
      r3 = arg1;
      r2 = env;
      r2 = r2[5];
      r0 = void 0;
      r2 = Reflect.apply(r2, r0, []);
      r1[0] = r2;
      if (!(r3)) {
        r3 = [];
      }
      r2 = r3.filter;
      r1 = make32199(r1);
      r3 = Reflect.apply(r2, r3, [r1]);
      r2 = r3.map;
      r1 = make32200(r0);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F23562 · suspend
  function make23562(env) {
    return H.capture(function suspend(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r3 = env;
      r4 = r3[11];
      if (!(typeof r4 === "function")) {
        r15 = "Trying to call a non-function";
        r4 = H.invalid(r15);
      }
      r9 = arg1;
      r4 = "unknown";
      r1 = r9 !== r4;
      if (r1) {
        r4 = r3[4];
        r0 = 0;
        r1 = r4 > r0;
      }
      if (r1) {
        r4 = r3[5];
        r2 = void 0;
        r5 = Reflect.apply(r4, r2, []);
        r4 = r3[4];
        r1 = r5 < r4;
      }
      r2 = void 0;
      if (!(r1)) {
        r4 = r3[5];
        r11 = Reflect.apply(r4, r2, []);
        r4 = r3[7];
        if (!(typeof r4 === "function")) {
          r15 = "Trying to call a non-function";
          r4 = H.invalid(r15);
        }
        r5 = arg3;
        if (!(r5)) {
          r6 = r3[0];
          r4 = r6.addressOf;
          r5 = Reflect.apply(r4, r6, [r9]);
        }
        r4 = env.p;
        r10 = r4[0];
        r4 = r4[1];
        r6 = r4[0];
        r6 = Reflect.apply(r10, r2, [r6]);
        r6 = r6.accountKey;
        r6 = Reflect.apply(r6, r2, [r9, r5]);
        r8 = r5;
        if (!(r6)) {
          return r2;
        }
        r5 = r3[8];
        if (!(typeof r5 === "function")) {
          r15 = "Trying to call a non-function";
          r5 = H.invalid(r15);
        }
        r5 = r3[1];
        r7 = r5.get;
        r4 = r4[0];
        r4 = Reflect.apply(r10, r2, [r4]);
        r4 = r4.accountKey;
        r4 = Reflect.apply(r4, r2, [r9, r8]);
        r4 = Reflect.apply(r7, r5, [r4]);
        r1 = null;
        if (!(!(r4 == r1))) {
          r7 = r3[6];
          if (!(typeof r7 === "function")) {
            r15 = "Trying to call a non-function";
            r7 = H.invalid(r15);
          }
          r4 = {failures: 0, suspendUntil: 0, provenAt: 0};
        }
        r13 = arg2;
        r7 = globalThis;
        r10 = H.globalValue("Math");
        r9 = r10.max;
        r8 = r4.suspendUntil;
        r12 = H.globalValue("Math");
        r7 = r12.max;
        r0 = 0;
        r7 = Reflect.apply(r7, r12, [r0, r13]);
        r7 = r11 + r7;
        r7 = Reflect.apply(r9, r10, [r8, r7]);
        r4.suspendUntil = r7;
        r3 = r3[9];
        if (!(typeof r3 === "function")) {
          r15 = "Trying to call a non-function";
          r3 = H.invalid(r15);
        }
        r3 = r5.set;
        r3 = Reflect.apply(r3, r5, [r6, r4]);
        return r2;
      }
      return r2;
    }, env);
  }

  // F23563 · forgetProven
  function make23563(env) {
    return H.capture(function forgetProven(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = env;
      r4 = r3[11];
      if (!(typeof r4 === "function")) {
        r12 = "Trying to call a non-function";
        r4 = H.invalid(r12);
      }
      r9 = arg1;
      r4 = "unknown";
      r1 = r9 !== r4;
      if (r1) {
        r4 = r3[4];
        r0 = 0;
        r1 = r4 > r0;
      }
      if (r1) {
        r4 = r3[5];
        r2 = void 0;
        r5 = Reflect.apply(r4, r2, []);
        r4 = r3[4];
        r1 = r5 < r4;
      }
      r2 = void 0;
      if (!(r1)) {
        r8 = arg2;
        r4 = env.p;
        r10 = r4[0];
        r4 = r4[1];
        r5 = r4[0];
        r5 = Reflect.apply(r10, r2, [r5]);
        r5 = r5.accountKey;
        r6 = Reflect.apply(r5, r2, [r9, r8]);
        if (!(r6)) {
          return r2;
        }
        r5 = r3[8];
        if (!(typeof r5 === "function")) {
          r12 = "Trying to call a non-function";
          r5 = H.invalid(r12);
        }
        r5 = r3[1];
        r7 = r5.get;
        r4 = r4[0];
        r4 = Reflect.apply(r10, r2, [r4]);
        r4 = r4.accountKey;
        r4 = Reflect.apply(r4, r2, [r9, r8]);
        r4 = Reflect.apply(r7, r5, [r4]);
        r1 = null;
        if (!(!(r4 == r1))) {
          r7 = r3[6];
          if (!(typeof r7 === "function")) {
            r12 = "Trying to call a non-function";
            r7 = H.invalid(r12);
          }
          r4 = {failures: 0, suspendUntil: 0, provenAt: 0};
        }
        r0 = 0;
        r4.provenAt = r0;
        r3 = r3[9];
        if (!(typeof r3 === "function")) {
          r12 = "Trying to call a non-function";
          r3 = H.invalid(r12);
        }
        r3 = r5.set;
        r3 = Reflect.apply(r3, r5, [r6, r4]);
        return r2;
      }
      return r2;
    }, env);
  }

  // F23564 · isSuspect
  function make23564(env) {
    return H.capture(function isSuspect(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = env;
      r3 = r4[11];
      if (!(typeof r3 === "function")) {
        r11 = "Trying to call a non-function";
        r3 = H.invalid(r11);
      }
      r5 = arg1;
      r3 = "unknown";
      r1 = r5 !== r3;
      if (r1) {
        r3 = r4[4];
        r0 = 0;
        r1 = r3 > r0;
      }
      if (r1) {
        r3 = r4[5];
        r2 = void 0;
        r6 = Reflect.apply(r3, r2, []);
        r3 = r4[4];
        r1 = r6 < r3;
      }
      if (!(r1)) {
        r3 = r4[8];
        r6 = r4[7];
        if (!(typeof r6 === "function")) {
          r11 = "Trying to call a non-function";
          r6 = H.invalid(r11);
        }
        r8 = arg2;
        if (!(r8)) {
          r7 = r4[0];
          r6 = r7.addressOf;
          r8 = Reflect.apply(r6, r7, [r5]);
        }
        if (!(typeof r3 === "function")) {
          r11 = "Trying to call a non-function";
          r3 = H.invalid(r11);
        }
        r7 = r4[1];
        r6 = r7.get;
        r3 = env.p;
        r9 = r3[0];
        r3 = r3[1];
        r3 = r3[0];
        r1 = void 0;
        r3 = Reflect.apply(r9, r1, [r3]);
        r3 = r3.accountKey;
        r3 = Reflect.apply(r3, r1, [r5, r8]);
        r3 = Reflect.apply(r6, r7, [r3]);
        r1 = null;
        if (!(!(r3 == r1))) {
          r4 = r4[6];
          if (!(typeof r4 === "function")) {
            r11 = "Trying to call a non-function";
            r4 = H.invalid(r11);
          }
          r3 = {failures: 0, suspendUntil: 0, provenAt: 0};
        }
        r4 = "relay";
        if (!(r5 === r4)) {
          r4 = "p2p";
          if (!(r5 === r4)) {
            r4 = "lan";
            if (!(r5 === r4)) {
              r4 = "ipv6";
              if (!(r5 === r4)) {
                r4 = "tunnel";
                if (!(r5 === r4)) {
                  r4 = "tcp";
                  if (!(r5 === r4)) {
                    r1 = false;
                    return r1;
                  }
                }
              }
            }
            r4 = r3.provenAt;
            r0 = 0;
            r1 = r4 === r0;
            if (!(r1)) {
              r4 = r3.failures;
              r1 = r4 > r0;
            }
            return r1;
          }
        }
        r3 = r3.failures;
        r0 = 0;
        r1 = r3 > r0;
        return r1;
      }
      r1 = false;
      return r1;
    }, env);
  }

  // F23565 · provenAtOf
  function make23565(env) {
    return H.capture(function provenAtOf(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r1 = r2[8];
      r3 = r2[7];
      if (!(typeof r3 === "function")) {
        r9 = "Trying to call a non-function";
        r3 = H.invalid(r9);
      }
      r6 = arg1;
      r5 = arg2;
      if (!(r5)) {
        r4 = r2[0];
        r3 = r4.addressOf;
        r5 = Reflect.apply(r3, r4, [r6]);
      }
      if (!(typeof r1 === "function")) {
        r9 = "Trying to call a non-function";
        r1 = H.invalid(r9);
      }
      r4 = r2[1];
      r3 = r4.get;
      r1 = env.p;
      r7 = r1[0];
      r1 = r1[1];
      r1 = r1[0];
      r0 = void 0;
      r1 = Reflect.apply(r7, r0, [r1]);
      r1 = r1.accountKey;
      r1 = Reflect.apply(r1, r0, [r6, r5]);
      r1 = Reflect.apply(r3, r4, [r1]);
      r0 = null;
      if (!(!(r1 == r0))) {
        r2 = r2[6];
        if (!(typeof r2 === "function")) {
          r9 = "Trying to call a non-function";
          r2 = H.invalid(r9);
        }
        r1 = {failures: 0, suspendUntil: 0, provenAt: 0};
      }
      r1 = r1.provenAt;
      return r1;
    }, env);
  }

  // F23566 · failuresOf
  function make23566(env) {
    return H.capture(function failuresOf(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r1 = r2[8];
      r3 = r2[7];
      if (!(typeof r3 === "function")) {
        r9 = "Trying to call a non-function";
        r3 = H.invalid(r9);
      }
      r6 = arg1;
      r5 = arg2;
      if (!(r5)) {
        r4 = r2[0];
        r3 = r4.addressOf;
        r5 = Reflect.apply(r3, r4, [r6]);
      }
      if (!(typeof r1 === "function")) {
        r9 = "Trying to call a non-function";
        r1 = H.invalid(r9);
      }
      r4 = r2[1];
      r3 = r4.get;
      r1 = env.p;
      r7 = r1[0];
      r1 = r1[1];
      r1 = r1[0];
      r0 = void 0;
      r1 = Reflect.apply(r7, r0, [r1]);
      r1 = r1.accountKey;
      r1 = Reflect.apply(r1, r0, [r6, r5]);
      r1 = Reflect.apply(r3, r4, [r1]);
      r0 = null;
      if (!(!(r1 == r0))) {
        r2 = r2[6];
        if (!(typeof r2 === "function")) {
          r9 = "Trying to call a non-function";
          r2 = H.invalid(r9);
        }
        r1 = {failures: 0, suspendUntil: 0, provenAt: 0};
      }
      r1 = r1.failures;
      return r1;
    }, env);
  }

  // F23567 · inResumeGrace
  function make23567(env) {
    return H.capture(function inResumeGrace() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = env;
      r4 = r3[4];
      r0 = 0;
      r1 = r4 > r0;
      if (r1) {
        r4 = r3[5];
        r2 = void 0;
        r4 = Reflect.apply(r4, r2, []);
        r3 = r3[4];
        r1 = r4 < r3;
      }
      return r1;
    }, env);
  }

  // F23568 · clear
  function make23568(env) {
    return H.capture(function clear() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arguments[0];
      r1 = void 0;
      if (!(!(r4 === r1))) {
        r4 = false;
      }
      r3 = env;
      r5 = r3[1];
      r2 = r5.clear;
      r2 = Reflect.apply(r2, r5, []);
      r3[3] = r1;
      r2 = 0;
      if (r4) {
        r4 = r3[5];
        r4 = Reflect.apply(r4, r1, []);
        r5 = env.p;
        r0 = r5[5];
        r2 = r4 + r0;
      }
      r3[4] = r2;
      return r1;
    }, env);
  }

  // F32199
  function make32199(env) {
    return H.capture(function fn32199(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = arg1;
      r1 = env;
      r2 = r1[0];
      r3 = env.p;
      r1 = r3[8];
      r7 = r4.channel;
      r6 = r4.url;
      if (!(typeof r1 === "function")) {
        r10 = "Trying to call a non-function";
        r1 = H.invalid(r10);
      }
      r5 = r3[1];
      r4 = r5.get;
      r1 = r3.p;
      r8 = r1[0];
      r1 = r1[1];
      r1 = r1[0];
      r0 = void 0;
      r1 = Reflect.apply(r8, r0, [r1]);
      r1 = r1.accountKey;
      r1 = Reflect.apply(r1, r0, [r7, r6]);
      r1 = Reflect.apply(r4, r5, [r1]);
      r0 = null;
      if (!(!(r1 == r0))) {
        r3 = r3[6];
        if (!(typeof r3 === "function")) {
          r10 = "Trying to call a non-function";
          r3 = H.invalid(r10);
        }
        r1 = {failures: 0, suspendUntil: 0, provenAt: 0};
      }
      r1 = r1.suspendUntil;
      r0 = r2 < r1;
      return r0;
    }, env);
  }

  // F32200
  function make32200(env) {
    return H.capture(function fn32200(arg1) {
      return arg1.url;
    }, env);
  }

  return make1754(void 0);
};
