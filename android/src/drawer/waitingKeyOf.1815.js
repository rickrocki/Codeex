// Metro 1815 · waitingKeyOf
module.exports = function(H) {
  // F1816
  function make1816(env) {
    return H.capture(function module1815(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const fn_waitingKeyOf = make12651(void 0);
      scope[0] = fn_waitingKeyOf;
      const fn_pendingWaitingEntries = make12656(scope);
      scope[1] = fn_pendingWaitingEntries;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.nextWaitingSince = make12652(void 0);
      exports.pendingWaitingEntries = fn_pendingWaitingEntries;
      exports.pendingWaitingKeys = make12657(scope);
      exports.waitStartOf = make12654(void 0);
      exports.waitedMsFor = make12655(void 0);
      exports.waitedMsOf = make12653(void 0);
      exports.waitingKeyOf = fn_waitingKeyOf;
      return void 0;
    }, env);
  }

  // F12651 · waitingKeyOf
  function make12651(env) {
    return H.capture(function waitingKeyOf(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg1;
      if (!(r4)) {
        r4 = "default";
      }
      r3 = arg2;
      r0 = globalThis;
      r0 = H.globalValue("HermesInternal");
      r2 = r0.concat;
      r1 = ":";
      r0 = "";
      r0 = Reflect.apply(r2, r0, [r4, r1, r3]);
      return r0;
    }, env);
  }

  // F12652 · nextWaitingSince
  function make12652(env) {
    return H.capture(function nextWaitingSince(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = arg1;
              r10 = arg3;
              r9 = arg4;
              r7 = void 0;
              r13 = void 0;
              r12 = void 0;
              r11 = void 0;
              r2 = false;
              r1 = {};
              r8 = arg2;
              r4 = H.begin(r8);
              r5 = globalThis;
              r3 = null;
            case 31:
              handler = -1;
              r14 = r8;
              step = H.next(r4); if (step) { r14 = step.value; } else { r4 = r14 = void 0; };
              r15 = r4;
              if (r15 === r7) { block = 242; continue; }
              handler = 235;
              r13 = r14;
              if (!r14) { block = 230; continue; }
              r14 = H.globalValue("Object");
              r14 = r14.prototype;
              r16 = r14.hasOwnProperty;
              r14 = r16.call;
              r15 = r13;
              if (r14 === Function.prototype.call) { block = 94; continue; }
              r14 = Reflect.apply(r14, r16, [r1, r15]);
              block = 99; continue;
            case 94:
              handler = 235;
              r14 = Reflect.apply(r16, r1, [r15]);
            case 99:
              handler = 235;
              if (r14) { block = 230; continue; }
              r14 = r13;
              r14 = r0[r14];
              r12 = r14;
              if (!(typeof r14 === "number")) { block = 145; continue; }
              r16 = H.globalValue("Number");
              r15 = r16.isFinite;
              r14 = r12;
              r14 = Reflect.apply(r15, r16, [r14]);
              if (r14) { block = 215; continue; }
            case 145:
              handler = 235;
              r14 = r9 == r3;
              r16 = void 0;
              if (r14) { block = 162; continue; }
              r14 = r13;
              r16 = Reflect.apply(r9, r7, [r14]);
            case 162:
              handler = 235;
              r11 = r16;
              r15 = r13;
              r14 = r10;
              if (!(typeof r16 === "number")) { block = 207; continue; }
              r18 = H.globalValue("Number");
              r17 = r18.isFinite;
              r16 = r11;
              r16 = Reflect.apply(r17, r18, [r16]);
              r14 = r10;
              if (!r16) { block = 207; continue; }
              r14 = r11;
            case 207:
              handler = 235;
              r1[r15] = r14;
              r2 = true;
              block = 225; continue;
            case 215:
              handler = 235;
              r15 = r13;
              r14 = r12;
              r1[r15] = r14;
            case 225:
              handler = 235;
              block = 31; continue;
            case 230:
              handler = 235;
              block = 31; continue;
            case 235:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 242:
              handler = -1;
              r3 = r2;
              if (r3) { block = 345; continue; }
              r4 = H.globalValue("Object");
              r3 = r4.keys;
              r8 = Reflect.apply(r3, r4, [r0]);
              r3 = r8;
              r4 = H.begin(r3);
            case 270:
              handler = -1;
              r8 = r3;
              step = H.next(r4); if (step) { r10 = step.value; } else { r4 = r10 = void 0; };
              r8 = r4;
              if (r8 === r7) { block = 345; continue; }
              handler = 338;
              r8 = H.globalValue("Object");
              r8 = r8.prototype;
              r9 = r8.hasOwnProperty;
              r8 = r9.call;
              if (r8 === Function.prototype.call) { block = 318; continue; }
              r8 = Reflect.apply(r8, r9, [r1, r10]);
              block = 323; continue;
            case 318:
              handler = 338;
              r8 = Reflect.apply(r9, r1, [r10]);
            case 323:
              handler = 338;
              if (r8) { block = 336; continue; }
              r2 = true;
              handler = -1;
              r8 = r4;
              H.close(r8, false);
              block = 345; continue;
            case 336:
              handler = 338;
              block = 270; continue;
            case 338:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 345:
              handler = -1;
              if (!r2) { block = 351; continue; }
              r0 = r1;
            case 351:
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

  // F12653 · waitedMsOf
  function make12653(env) {
    return H.capture(function waitedMsOf(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      if (!(!(typeof r3 === "number"))) {
        r2 = globalThis;
        r4 = H.globalValue("Number");
        r2 = r4.isFinite;
        r2 = Reflect.apply(r2, r4, [r3]);
        if (r2) {
          r2 = arg2;
          r3 = r2 - r3;
          r0 = 0;
          r2 = void 0;
          if (!(!(r3 >= r0))) {
            r2 = r3;
          }
          return r2;
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F12654 · waitStartOf
  function make12654(env) {
    return H.capture(function waitStartOf(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            r2 = arg3;
            r0 = null;
            r0 = r4 == r0;
            r1 = void 0;
            if (r0) { block = 64; continue; }
            r8 = arg2;
            r7 = r2.sessionId;
            if (r8) { block = 32; continue; }
            r8 = "default";
          case 32:
            r3 = globalThis;
            r3 = H.globalValue("HermesInternal");
            r6 = r3.concat;
            r5 = ":";
            r3 = "";
            r3 = Reflect.apply(r6, r3, [r8, r5, r7]);
            r1 = r4[r3];
          case 64:
            if (!(typeof r1 === "number")) { block = 93; continue; }
            r3 = globalThis;
            r4 = H.globalValue("Number");
            r3 = r4.isFinite;
            r3 = Reflect.apply(r3, r4, [r1]);
            if (r3) { block = 99; continue; }
          case 93:
            r1 = r2.updatedAt;
          case 99:
            return r1;
        }
      }
    }, env);
  }

  // F12655 · waitedMsFor
  function make12655(env) {
    return H.capture(function waitedMsFor(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r7 = arg1;
      r4 = arg3;
      r1 = null;
      r2 = r7 == r1;
      r6 = void 0;
      if (!(r2)) {
        r11 = arg2;
        r10 = r4.sessionId;
        if (!(r11)) {
          r11 = "default";
        }
        r3 = globalThis;
        r3 = H.globalValue("HermesInternal");
        r9 = r3.concat;
        r8 = ":";
        r3 = "";
        r3 = Reflect.apply(r9, r3, [r11, r8, r10]);
        r6 = r7[r3];
      }
      r7 = arg4;
      r3 = void 0;
      if (!(!(typeof r6 === "number"))) {
        r8 = globalThis;
        r9 = H.globalValue("Number");
        r8 = r9.isFinite;
        r8 = Reflect.apply(r8, r9, [r6]);
        r3 = void 0;
        if (r8) {
          r8 = r7 - r6;
          r0 = 0;
          r6 = void 0;
          if (!(!(r8 >= r0))) {
            r6 = r8;
          }
          r3 = r6;
        }
      }
      if (!(!(r3 == r1))) {
        r6 = r4.updatedAt;
        r4 = void 0;
        if (!(!(typeof r6 === "number"))) {
          r8 = globalThis;
          r9 = H.globalValue("Number");
          r8 = r9.isFinite;
          r8 = Reflect.apply(r8, r9, [r6]);
          r4 = void 0;
          if (r8) {
            r6 = r7 - r6;
            r0 = 0;
            r5 = void 0;
            if (!(!(r6 >= r0))) {
              r5 = r6;
            }
            r4 = r5;
          }
        }
        r3 = r4;
      }
      return r3;
    }, env);
  }

  // F12656 · pendingWaitingEntries
  function make12656(env) {
    return H.capture(function pendingWaitingEntries(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r8 = env;
              r4 = arg2;
              r3 = void 0;
              r7 = void 0;
              r6 = void 0;
              r5 = void 0;
              r0 = [];
              r1 = arg1;
              r2 = H.begin(r1);
            case 24:
              handler = -1;
              r9 = r1;
              step = H.next(r2); if (step) { r9 = step.value; } else { r2 = r9 = void 0; };
              r10 = r2;
              if (r10 === r3) { block = 226; continue; }
              handler = 219;
              r7 = r9;
              r9 = r9.deviceId;
              if (!r9) { block = 73; continue; }
              if (!r4) { block = 73; continue; }
              r9 = r7;
              r9 = r9.deviceId;
              r9 = Reflect.apply(r4, r3, [r9]);
              if (r9) { block = 73; continue; }
              block = 24; continue;
            case 73:
              handler = 219;
              r9 = r7;
              r11 = r9.sessions;
              r9 = r11;
              r10 = H.begin(r9);
            case 88:
              handler = 219;
              r11 = r9;
              step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
              r12 = r10;
              if (r12 === r3) { block = 214; continue; }
              handler = 207;
              r6 = r11;
              r11 = r11.pendingInteraction;
              if (r11) { block = 116; continue; }
              block = 88; continue;
            case 116:
              handler = 207;
              r11 = r6;
              r11 = r11.deviceId;
              if (r11) { block = 135; continue; }
              r12 = r7;
              r11 = r12.deviceId;
            case 135:
              handler = 207;
              r5 = r11;
              if (!r4) { block = 154; continue; }
              r11 = r5;
              r11 = Reflect.apply(r4, r3, [r11]);
              if (r11) { block = 154; continue; }
              block = 88; continue;
            case 154:
              handler = 207;
              r12 = r0.push;
              r11 = {key: null, updatedAt: null};
              r16 = r8[0];
              r15 = r5;
              r13 = r6;
              r14 = r13.sessionId;
              r14 = Reflect.apply(r16, r3, [r15, r14]);
              r11.key = r14;
              r13 = r13.updatedAt;
              r11.updatedAt = r13;
              r11 = Reflect.apply(r12, r0, [r11]);
              block = 88; continue;
            case 207:
              handler = 219;
              r9 = caught;
              H.close(r10, true);
              throw r9;
            case 214:
              handler = 219;
              block = 24; continue;
            case 219:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 226:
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

  // F12657 · pendingWaitingKeys
  function make12657(env) {
    return H.capture(function pendingWaitingKeys(arg1, arg2) {
      const value = env[1];
      const value2 = value(arg1, arg2);
      const get_map = value2.map;
      const value3 = make23847(void 0);
      return Reflect.apply(get_map, value2, [value3]);
    }, env);
  }

  // F23847
  function make23847(env) {
    return H.capture(function fn23847(arg1) {
      return arg1.key;
    }, env);
  }

  return make1816(void 0);
};
