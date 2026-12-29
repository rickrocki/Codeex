// Metro 1750 · UploadTerminalError
module.exports = function(H) {
  // F1751
  function make1751(env) {
    return H.capture(function module1750(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const fn_uploadRetryDelay = make12029(scope);
      scope[4] = fn_uploadRetryDelay;
      const fn_retryableUploadError = make12030(scope);
      scope[7] = fn_retryableUploadError;
      scope[9] = make12031(scope);
      scope[10] = make12032(scope);
      scope[11] = make12034(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.UPLOAD_RETRY_BASE_MS = void 0;
      exports.UPLOAD_RETRY_MAX_MS = void 0;
      exports.UPLOAD_RETRY_POLL_MS = void 0;
      exports.UploadCancelledError = void 0;
      exports.UploadTerminalError = void 0;
      exports.retryableUploadError = fn_retryableUploadError;
      exports.runUploadWithRetry = make12033(scope);
      exports.uploadRetryDelay = fn_uploadRetryDelay;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      exports.UPLOAD_RETRY_BASE_MS = 1000;
      scope[1] = 1000;
      exports.UPLOAD_RETRY_MAX_MS = 30000;
      scope[2] = 30000;
      exports.UPLOAD_RETRY_POLL_MS = 250;
      scope[3] = 250;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      const get_LocalizedError = imported3.LocalizedError;
      const value6 = H.derived(make12035(scope), get_LocalizedError);
      scope[12] = value6;
      scope[5] = value6;
      exports.UploadTerminalError = value6;
      const value7 = dependencies[2];
      const imported4 = metroRequire(value7);
      const get_LocalizedError2 = imported4.LocalizedError;
      const value8 = H.derived(make12036(scope), get_LocalizedError2);
      scope[13] = value8;
      scope[6] = value8;
      exports.UploadCancelledError = value8;
      scope[8] = make12037(void 0);
      return void 0;
    }, env);
  }

  // F12029 · uploadRetryDelay
  function make12029(env) {
    return H.capture(function uploadRetryDelay(arg1) {
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const global_Math2 = H.globalValue("Math");
      const get_floor = global_Math2.floor;
      const value = Reflect.apply(get_floor, global_Math2, [arg1]);
      const value2 = Reflect.apply(get_max, global_Math, [0, value]);
      const global_Math3 = H.globalValue("Math");
      const get_min = global_Math3.min;
      const value3 = env[2];
      const value4 = env[1];
      const value5 = 2 ** value2;
      const value6 = value4 * value5;
      return Reflect.apply(get_min, global_Math3, [value3, value6]);
    }, env);
  }

  // F12030 · retryableUploadError
  function make12030(env) {
    return H.capture(function retryableUploadError(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = arg1;
      r4 = r2[5];
      r0 = r3 instanceof r4;
      if (!(r0)) {
        r2 = r2[6];
        r0 = r3 instanceof r2;
        if (!(r0)) {
          r4 = void 0;
          if (r3) {
            r4 = void 0;
            if (!(!(typeof r3 === "object"))) {
              r2 = "code";
              r0 = r2 in r3;
              r4 = void 0;
              if (r0) {
                r4 = r3.code;
              }
            }
          }
          if (!(typeof r4 === "string")) {
            r2 = globalThis;
            r2 = H.globalValue("Error");
            r0 = r3 instanceof r2;
            return r0;
          }
          r2 = "timeout";
          if (!(r4 === r2)) {
            r3 = new RegExp("^http-5\\d\\d$", "");
            r2 = r3.test;
            r2 = Reflect.apply(r2, r3, [r4]);
            return r2;
          }
          r0 = true;
          return r0;
        }
      }
      r0 = false;
      return r0;
    }, env);
  }

  // F12031 · waitForRetry
  function make12031(env) {
    return H.capture(function waitForRetry(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[10];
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

  // F12032 · _waitForRetry
  function make12032(env) {
    return H.capture(function _waitForRetry() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make23510(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[10] = r2;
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

  // F12033 · runUploadWithRetry
  function make12033(env) {
    return H.capture(function runUploadWithRetry(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[11];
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

  // F12034 · _runUploadWithRetry
  function make12034(env) {
    return H.capture(function _runUploadWithRetry() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make23511(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[11] = r2;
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

  // F12035 · UploadTerminalError
  function make12035(env) {
    return H.capture(function UploadTerminalError(arg1, arg2) {
      "use strict";
      const get_target = new.target;
      const value = env[12];
      const value2 = H.proto(value);
      const value3 = Reflect.construct(value2, [arg1, arg2], get_target);
      const value4 = H.isObject(value3) ? value3 : void 0;
      const get_EMPTY = H.EMPTY;
      if (get_EMPTY !== H.EMPTY) H.invalid('Repeated super call');
      value4.name = "UploadTerminalError";
      return value4;
    }, env);
  }

  // F12036 · UploadCancelledError
  function make12036(env) {
    return H.capture(function UploadCancelledError() {
      "use strict";
      const get_target = new.target;
      const value = env[13];
      const value2 = H.proto(value);
      const value3 = Reflect.construct(value2, ["err.upload.cancelled"], get_target);
      const value4 = H.isObject(value3) ? value3 : void 0;
      const get_EMPTY = H.EMPTY;
      if (get_EMPTY !== H.EMPTY) H.invalid('Repeated super call');
      value4.name = "UploadCancelledError";
      return value4;
    }, env);
  }

  // F12037 · stopRequested
  function make12037(env) {
    return H.capture(function stopRequested(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = 32;
              r2 = arg1;
              r0 = r2.shouldStop;
              r1 = null;
              r3 = r0 == r1;
              r1 = void 0;
              if (r3) { block = 24; continue; }
              r1 = Reflect.apply(r0, r2, []);
            case 24:
              handler = -1;
              r0 = true;
              r0 = r1 === r0;
              return r0;
            case 32:
              handler = -1;
              r0 = caught;
              r0 = false;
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

  // F23510
  function make23510(env) {
    return H.capture(function fn23510(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      return H.generator(make32181(scope));
    }, env);
  }

  // F23511
  function make23511(env) {
    return H.capture(function fn23511(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make32182(scope));
    }, env);
  }

  // F32181 · ?anon_0_
  function make32181(env) {
    return H.capture(function fn32181(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[8];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1043; continue; }
              r0 = arg2;
              r3 = arg1;
              r14 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = void 0;
              r11 = globalThis;
              r10 = null;
              r9 = env.p;
              r8 = "wake";
              if (r14 === r7) { block = 1009; continue; }
            case 57:
              handler = 974;
              r2 = r4;
              r1[8] = r4;
              r14 = r1[7];
              if (r13 === r14) { block = 371; continue; }
              if (r5 === r14) { block = 346; continue; }
              if (r4 === r14) { block = 227; continue; }
              if (r3 === r5) { block = 218; continue; }
              if (r3 === r4) { block = 183; continue; }
              r14 = r1[3];
              r14[8] = r0;
              r15 = r14[8];
              if (r15 === r8) { block = 152; continue; }
              r16 = r14[6];
              r15 = r14[7];
              r15 = r16 - r15;
              r14[6] = r15;
              r15 = r1[3];
              r15 = r15[6];
              if (r15 > r13) { block = 723; continue; }
              block = 688; continue;
            case 152:
              handler = 974;
              r1[6] = r13;
              r14 = r14[5];
              r14 = Reflect.apply(r14, r12, []);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r14 = {value: "wake", done: true};
              return r14;
            case 183:
              handler = 974;
              r1[6] = r13;
              r14 = r1[3];
              r14 = r14[5];
              r14 = Reflect.apply(r14, r12, []);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 218:
              handler = 974;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 227:
              handler = 974;
              if (r3 === r5) { block = 337; continue; }
              if (r3 === r4) { block = 318; continue; }
              r14 = r1[3];
              r15 = r1[4];
              r15 = r15[8];
              r14 = r14[0];
              r14 = Reflect.apply(r15, r12, [r14]);
              if (r14) { block = 299; continue; }
              r15 = r1[3];
              r16 = r15[2];
              r14 = r15[1];
              r14 = r16 - r14;
              r15[2] = r14;
              r14 = r1[3];
              r14 = r14[2];
              if (r14 > r13) { block = 547; continue; }
              block = 528; continue;
            case 299:
              handler = 974;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r14 = {value: "stop", done: true};
              return r14;
            case 318:
              handler = 974;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 337:
              handler = 974;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 346:
              handler = 974;
              r15 = r1[3];
              r14 = r1[5];
              r6 = r14;
              r1[6] = r13;
              r15 = r15[5];
              r15 = Reflect.apply(r15, r12, []);
              throw r14;
            case 371:
              handler = 974;
              if (r3 === r5) { block = 965; continue; }
              if (r3 === r4) { block = 946; continue; }
              r1[4] = r9;
              r14 = H.scope(null);
              r1[3] = r14;
              r15 = r1[0];
              r18 = r1[1];
              r14[0] = r18;
              r14[1] = r12;
              r14[2] = r12;
              r14[3] = r12;
              r14[4] = r12;
              r14[5] = r12;
              r14[6] = r12;
              r14[7] = r12;
              r14[8] = r12;
              r16 = r9[8];
              r16 = Reflect.apply(r16, r12, [r18]);
              if (r16) { block = 927; continue; }
              r19 = H.globalValue("Math");
              r17 = r19.max;
              r16 = r18.pollMs;
              r1[2] = r16;
              if (!(r16 == r10)) { block = 493; continue; }
              r16 = r9[3];
              r1[2] = r16;
            case 493:
              handler = 974;
              r16 = r1[2];
              r16 = Reflect.apply(r17, r19, [r5, r16]);
              r14[1] = r16;
              r16 = r18.subscribeWake;
              if (r16) { block = 618; continue; }
              r14[2] = r15;
              r16 = r14[2];
              if (r16 > r13) { block = 547; continue; }
            case 528:
              handler = 974;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r16 = {value: "deadline", done: true};
              return r16;
            case 547:
              handler = 974;
              r16 = r1[3];
              r19 = r16[0];
              r17 = r19.sleep;
              r22 = H.globalValue("Math");
              r21 = r22.min;
              r20 = r16[1];
              r16 = r16[2];
              r16 = Reflect.apply(r21, r22, [r20, r16]);
              r17 = Reflect.apply(r17, r19, [r16]);
              r1[7] = r4;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 618:
              handler = 974;
              r14[3] = r10;
              r19 = H.globalValue("Promise");
              r17 = void 0;
              r24 = make36769(r14);
              r25 = r17;
              r16 = Reflect.construct(r19, [r24]);
              r16 = H.isObject(r16) ? r16 : r17;
              r14[4] = r16;
              r17 = r18.subscribeWake;
              r16 = make36770(r14);
              r16 = Reflect.apply(r17, r18, [r16]);
              r14[5] = r16;
              r1[6] = r5;
              r14[6] = r15;
              r14 = r14[6];
              if (r14 > r13) { block = 723; continue; }
            case 688:
              handler = 974;
              r1[6] = r13;
              r14 = r1[3];
              r14 = r14[5];
              r14 = Reflect.apply(r14, r12, []);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r14 = {value: "deadline", done: true};
              return r14;
            case 723:
              handler = 974;
              r14 = r1[3];
              r15 = r1[4];
              r15 = r15[8];
              r14 = r14[0];
              r14 = Reflect.apply(r15, r12, [r14]);
              if (r14) { block = 892; continue; }
              r17 = r1[3];
              r18 = H.globalValue("Math");
              r16 = r18.min;
              r15 = r17[1];
              r14 = r17[6];
              r14 = Reflect.apply(r16, r18, [r15, r14]);
              r17[7] = r14;
              r16 = H.globalValue("Promise");
              r15 = r16.race;
              r19 = r17[0];
              r18 = r19.sleep;
              r14 = r17[7];
              r19 = Reflect.apply(r18, r19, [r14]);
              r18 = r19.then;
              r14 = make36771(r12);
              r18 = Reflect.apply(r18, r19, [r14]);
              r14 = [];
              r14[0] = r18;
              r19 = r17[4];
              r18 = r19.then;
              r17 = make36772(r12);
              r17 = Reflect.apply(r18, r19, [r17]);
              r14[1] = r17;
              r15 = Reflect.apply(r15, r16, [r14]);
              r1[7] = r7;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 892:
              handler = 974;
              r1[6] = r13;
              r14 = r1[3];
              r14 = r14[5];
              r14 = Reflect.apply(r14, r12, []);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r14 = {value: "stop", done: true};
              return r14;
            case 927:
              handler = 974;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r14 = {value: "stop", done: true};
              return r14;
            case 946:
              handler = 974;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 965:
              handler = 974;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 974:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[5] = r14;
              r14 = r1[6];
              if (r13 === r14) { block = 1000; continue; }
              r1[7] = r5;
              block = 57; continue;
            case 1000:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 1009:
              handler = -1;
              if (r3 === r5) { block = 1041; continue; }
              if (r3 === r4) { block = 1029; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1029:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1041:
              handler = -1;
              throw r0;
            case 1043:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
              r24 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r24);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32182 · ?anon_0_
  function make32182(env) {
    return H.capture(function fn32182(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33;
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
              if (r0 === r4) { block = 763; continue; }
              r0 = arg2;
              r3 = arg1;
              r16 = r2;
              r7 = 3;
              r5 = 1;
              r15 = 0;
              r14 = void 0;
              r13 = env.p;
              r12 = false;
              r11 = true;
              r10 = null;
              r9 = "wake";
              r8 = "stop";
              if (r16 === r7) { block = 729; continue; }
            case 63:
              handler = 694;
              r2 = r4;
              r1[7] = r4;
              r16 = r1[6];
              if (r15 === r16) { block = 495; continue; }
              if (r5 === r16) { block = 265; continue; }
              if (r4 === r16) { block = 202; continue; }
              if (r3 === r5) { block = 193; continue; }
              if (r3 === r4) { block = 174; continue; }
              r18 = r1[2];
              r18[5] = r0;
              r16 = r18[5];
              if (r16 === r8) { block = 146; continue; }
              r17 = r18[5];
              r16 = 0;
              if (r17 === r9) { block = 134; continue; }
              r17 = r18[2];
              r16 = r17 + r5;
            case 134:
              handler = 694;
              r18[2] = r16;
              r16 = r18;
              block = 563; continue;
            case 146:
              handler = 694;
              r17 = r1[3];
              r18 = r18[4];
              r18 = Reflect.apply(r18, r14, []);
              r17 = r17[6];
              r18 = void 0;
              r26 = void 0;
              r17 = Reflect.construct(r17, []);
              throw r17;
            case 174:
              handler = 694;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 193:
              handler = 694;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 202:
              handler = 694;
              if (r3 === r5) { block = 256; continue; }
              if (r3 === r4) { block = 233; continue; }
              r1[5] = r15;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 233:
              handler = 694;
              r1[5] = r15;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 256:
              handler = 694;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 265:
              handler = 694;
              r18 = r1[2];
              r17 = r1[3];
              r19 = r1[4];
              r6 = r19;
              r1[5] = r15;
              r18[6] = r19;
              r18 = r18[6];
              r17 = r17[6];
              r18 = r18 instanceof r17;
              r17 = r1[2];
              if (r18) { block = 481; continue; }
              r18 = r1[3];
              r19 = r18[8];
              r18 = r17[1];
              r20 = Reflect.apply(r19, r14, [r18]);
              r19 = r1[2];
              r18 = r1[3];
              if (r20) { block = 457; continue; }
              r21 = r18[7];
              r20 = r19[6];
              r21 = Reflect.apply(r21, r14, [r20]);
              r20 = r1[2];
              if (r21) { block = 372; continue; }
              r21 = r20[4];
              r21 = Reflect.apply(r21, r14, []);
              r21 = r20[6];
              throw r21;
            case 372:
              handler = 694;
              r20[3] = r11;
              r21 = r20[1];
              r20 = r21.onWaiting;
              if (r20 == r10) { block = 395; continue; }
              r20 = Reflect.apply(r20, r21, [r11]);
            case 395:
              handler = 694;
              r20 = r1[2];
              r21 = r1[3];
              r22 = r21[9];
              r23 = r21[4];
              r21 = r20[2];
              r21 = Reflect.apply(r23, r14, [r21]);
              r20 = r20[1];
              r21 = Reflect.apply(r22, r14, [r21, r20]);
              r1[6] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r20 = {value: null, done: false};
              r20.value = r21;
              return r20;
            case 457:
              handler = 694;
              r19 = r19[4];
              r19 = Reflect.apply(r19, r14, []);
              r18 = r18[6];
              r19 = void 0;
              r26 = void 0;
              r18 = Reflect.construct(r18, []);
              throw r18;
            case 481:
              handler = 694;
              r18 = r17[4];
              r18 = Reflect.apply(r18, r14, []);
              r17 = r17[6];
              throw r17;
            case 495:
              handler = 694;
              if (r3 === r5) { block = 685; continue; }
              if (r3 === r4) { block = 666; continue; }
              r1[3] = r13;
              r17 = H.scope(null);
              r1[2] = r17;
              r18 = r1[0];
              r17[0] = r18;
              r18 = r1[1];
              r17[1] = r18;
              r17[5] = r14;
              r17[2] = r15;
              r17[3] = r12;
              r18 = make36773(r17);
              r17[4] = r18;
              r16 = r17;
            case 563:
              handler = 694;
              r17 = r1[3];
              r17 = r17[8];
              r16 = r16[1];
              r16 = Reflect.apply(r17, r14, [r16]);
              r17 = r1[2];
              if (r16) { block = 638; continue; }
              r16 = r17[4];
              r16 = Reflect.apply(r16, r14, []);
              r16 = r1[2];
              r1[5] = r5;
              r16 = r16[0];
              r18 = Reflect.apply(r16, r14, []);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r18;
              return r16;
            case 638:
              handler = 694;
              r16 = r1[3];
              r17 = r17[4];
              r17 = Reflect.apply(r17, r14, []);
              r16 = r16[6];
              r17 = void 0;
              r26 = void 0;
              r16 = Reflect.construct(r16, []);
              throw r16;
            case 666:
              handler = 694;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 685:
              handler = 694;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 694:
              handler = -1;
              r16 = caught;
              r6 = r16;
              r1[4] = r16;
              r16 = r1[5];
              if (r15 === r16) { block = 720; continue; }
              r1[6] = r5;
              block = 63; continue;
            case 720:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 729:
              handler = -1;
              if (r3 === r5) { block = 761; continue; }
              if (r3 === r4) { block = 749; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 749:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 761:
              handler = -1;
              throw r0;
            case 763:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r25 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r25);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36769
  function make36769(env) {
    return H.capture(function fn36769(arg1) {
      env[3] = arg1;
      return void 0;
    }, env);
  }

  // F36770
  function make36770(env) {
    return H.capture(function fn36770() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9;
      r1 = env;
      r1 = r1[3];
      r0 = null;
      if (!(r1 == r0)) {
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F36771
  function make36771(env) {
    return H.capture(function fn36771() {
      return "tick";
    }, env);
  }

  // F36772
  function make36772(env) {
    return H.capture(function fn36772() {
      return "wake";
    }, env);
  }

  // F36773 · leaveWaiting
  function make36773(env) {
    return H.capture(function leaveWaiting() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r0 = r2[3];
      if (!(r0)) {
        r0 = void 0;
        return r0;
      }
      r0 = false;
      r2[3] = r0;
      r3 = r2[1];
      r2 = r3.onWaiting;
      r1 = null;
      if (!(r2 == r1)) {
        r2 = Reflect.apply(r2, r3, [r0]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make1751(void 0);
};
