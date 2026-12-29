// Metro 1572 · deepEqual
module.exports = function(H) {
  // F1573
  function make1573(env) {
    return H.capture(function module1572(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      r5 = H.scope(env);
      r3 = exports;
      r4 = make11401(r5);
      r5[0] = r4;
      r5 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = "__esModule";
      r5 = {value: true};
      r5 = Reflect.apply(r7, r8, [r3, r6, r5]);
      r1 = void 0;
      r3.INT32_MAX = r1;
      r3.deepEqual = r4;
      r4 = make11398(r1);
      r3.hasProperty = r4;
      r4 = make11400(r1);
      r3.isRemoteDebuggingEnabled = r4;
      r4 = make11399(r1);
      r3.isTestEnv = r4;
      r3.tagMessage = r1;
      r4 = make11396(r1);
      r3.toArray = r4;
      r4 = make11397(r1);
      r3.withPrevAndCurrent = r4;
      r6 = [];
      r4 = {code: "(function tagMessage_Pnpm_utilsTs1(msg){return\"[react-native-gesture-handler] \"+msg;})"};
      r6[0] = r4;
      r5 = r6;
      r4 = H.begin(r5);
      step = H.next(r4); if (step) { r6 = step.value; } else { r4 = r6 = void 0; };
      r5 = r4;
      r2 = r5 === r1;
      r5 = void 0;
      if (!(r2)) {
        r5 = r6;
      }
      if (!(r2)) {
        H.close(r4, false);
      }
      r4 = make23124(r1);
      r0 = 15113571351126.0;
      r4.__workletHash = r0;
      r4.__initData = r5;
      r3.tagMessage = r4;
      r0 = 2147483647;
      r3.INT32_MAX = r0;
      return r1;
    }, env);
  }

  // F11396 · toArray
  function make11396(env) {
    return H.capture(function toArray(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r0 = arg1;
      r1 = globalThis;
      r2 = H.globalValue("Array");
      r1 = r2.isArray;
      r1 = Reflect.apply(r1, r2, [r0]);
      if (!(r1)) {
        r1 = [];
        r1[0] = r0;
        return r1;
      }
      return r0;
    }, env);
  }

  // F11397 · withPrevAndCurrent
  function make11397(env) {
    return H.capture(function withPrevAndCurrent(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg2;
      const value = [null];
      scope[1] = value;
      const value2 = [];
      H.append(value2, arg1, 0);
      const value3 = [];
      scope[2] = value3;
      const get_forEach = value2.forEach;
      const value4 = make23123(scope);
      Reflect.apply(get_forEach, value2, [value4]);
      return value3;
    }, env);
  }

  // F11398 · hasProperty
  function make11398(env) {
    return H.capture(function hasProperty(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      r2 = arg2;
      r0 = globalThis;
      r0 = H.globalValue("Object");
      r0 = r0.prototype;
      r1 = r0.hasOwnProperty;
      r0 = r1.call;
      if (!(r0 === Function.prototype.call)) {
        r0 = Reflect.apply(r0, r1, [r3, r2]);
      } else {
        r0 = Reflect.apply(r1, r3, [r2]);
      }
      return r0;
    }, env);
  }

  // F11399 · isTestEnv
  function make11399(env) {
    return H.capture(function isTestEnv() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = globalThis;
      r4 = H.globalValue("globalThis");
      r1 = H.globalValue("Object");
      r1 = r1.prototype;
      r3 = r1.hasOwnProperty;
      r2 = r3.call;
      if (!(r2 === Function.prototype.call)) {
        r1 = "process";
        r1 = Reflect.apply(r2, r3, [r4, r1]);
      } else {
        r2 = "process";
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      if (r1) {
        r1 = false;
      }
      return r1;
    }, env);
  }

  // F11400 · isRemoteDebuggingEnabled
  function make11400(env) {
    return H.capture(function isRemoteDebuggingEnabled() {
      var r0, r1, r2, r3;
      r2 = globalThis;
      r2 = H.globalValue("globalThis");
      r3 = r2.nativeCallSyncHook;
      r0 = !r3;
      if (r3) {
        r3 = r2.__REMOTEDEV__;
        r1 = !r3;
        r0 = !r1;
      }
      if (r0) {
        r2 = r2.RN$Bridgeless;
        r0 = !r2;
      }
      return r0;
    }, env);
  }

  // F11401 · deepEqual
  function make11401(env) {
    return H.capture(function deepEqual(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r7 = env;
              r5 = arg1;
              r4 = arg2;
              r3 = void 0;
              r6 = void 0;
              if (r5 === r4) { block = 191; continue; }
              if (!(typeof r5 === "object")) { block = 187; continue; }
              if (!(typeof r4 === "object")) { block = 187; continue; }
              r0 = null;
              if (r5 === r0) { block = 187; continue; }
              if (r4 === r0) { block = 187; continue; }
              r0 = globalThis;
              r2 = H.globalValue("Object");
              r1 = r2.keys;
              r8 = Reflect.apply(r1, r2, [r5]);
              r1 = H.globalValue("Object");
              r0 = r1.keys;
              r2 = Reflect.apply(r0, r1, [r4]);
              r1 = r8.length;
              r0 = r2.length;
              if (!(r1 === r0)) { block = 183; continue; }
              r0 = r8;
              r1 = H.begin(r0);
            case 106:
              handler = -1;
              r8 = r0;
              step = H.next(r1); if (step) { r9 = step.value; } else { r1 = r9 = void 0; };
              r8 = r1;
              if (r8 === r3) { block = 179; continue; }
              handler = 172;
              r6 = r9;
              r8 = r2.includes;
              r8 = Reflect.apply(r8, r2, [r9]);
              if (!r8) { block = 160; continue; }
              r10 = r7[0];
              r8 = r6;
              r9 = r5[r8];
              r8 = r4[r8];
              r8 = Reflect.apply(r10, r3, [r9, r8]);
              if (r8) { block = 170; continue; }
            case 160:
              handler = -1;
              r8 = r1;
              H.close(r8, false);
              r8 = false;
              return r8;
            case 170:
              handler = 172;
              block = 106; continue;
            case 172:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 179:
              handler = -1;
              r0 = true;
              return r0;
            case 183:
              handler = -1;
              r0 = false;
              return r0;
            case 187:
              handler = -1;
              r0 = false;
              return r0;
            case 191:
              handler = -1;
              r0 = true;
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

  // F23123
  function make23123(env) {
    return H.capture(function fn23123(arg1, arg2) {
      const value = env[1];
      const value2 = value[arg2];
      const value3 = env[0];
      const value4 = value3(value2, arg1);
      const get_push = value.push;
      Reflect.apply(get_push, value, [value4]);
      const value5 = env[2];
      const get_push2 = value5.push;
      Reflect.apply(get_push2, value5, [value4]);
      return void 0;
    }, env);
  }

  // F23124 · tagMessage
  function make23124(env) {
    return H.capture(function tagMessage(arg1) {
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "[react-native-gesture-handler] ", [arg1]);
    }, env);
  }

  return make1573(void 0);
};
