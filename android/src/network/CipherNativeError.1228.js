// Metro 1228 · CipherNativeError
module.exports = function(H) {
  // F1229
  function make1229(env) {
    return H.capture(function module1228(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[4] = make9388(scope);
      scope[5] = make9389(void 0);
      scope[16] = make9391(scope);
      scope[17] = make9392(void 0);
      scope[18] = make9393(scope);
      scope[19] = make9394(scope);
      scope[20] = make9395(scope);
      scope[21] = make9396(scope);
      const fn_withDeadline = make9397(scope);
      scope[24] = fn_withDeadline;
      scope[25] = make9398(scope);
      scope[26] = make9400(scope);
      scope[27] = make9402(scope);
      scope[28] = make9404(scope);
      scope[29] = make9406(scope);
      scope[30] = make9408(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.CIPHER_NATIVE_MIN_BYTES = void 0;
      exports.CipherNativeError = void 0;
      exports.NATIVE_CALL_TIMEOUT_MS = void 0;
      exports.cipherNative = make9390(scope);
      exports.nativeEncodeText = make9407(scope);
      exports.nativeOpenDown = make9401(scope);
      exports.nativeOpenFile = make9403(scope);
      exports.nativeOpenFilePartial = make9405(scope);
      exports.nativeSealUp = make9399(scope);
      exports.withDeadline = fn_withDeadline;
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
      exports.CIPHER_NATIVE_MIN_BYTES = 32768;
      scope[6] = "000102030405060708090a0b0c0d0e0f101112131415161718191a1b1c1d1e1f";
      scope[7] = "a0a1a2a3a4a5a6a7a8a9aaab";
      scope[8] = "v2|up|POST|/api/mobile/v1/cipher-self-check";
      scope[9] = "v2|down|GET|/api/mobile/v1/cipher-self-check|1|self-check";
      scope[10] = "DSH self-check: 中文与编码 😀 in the plaintext.";
      scope[11] = null;
      scope[12] = false;
      scope[13] = "";
      const global_Error = H.globalValue("Error");
      const value6 = H.derived(make9409(scope), global_Error);
      scope[31] = value6;
      scope[14] = value6;
      exports.CipherNativeError = value6;
      scope[15] = false;
      exports.NATIVE_CALL_TIMEOUT_MS = 12000;
      scope[22] = 12000;
      scope[23] = 90000;
      return void 0;
    }, env);
  }

  // F9388 · cipherModule
  function make9388(env) {
    return H.capture(function cipherModule() {
      var r0, r1;
      r1 = env;
      r1 = r1[3];
      r1 = r1.NativeModules;
      r1 = r1.DSHCipher;
      if (!(r1)) {
        r1 = null;
      }
      return r1;
    }, env);
  }

  // F9389 · missingMethods
  function make9389(env) {
    return H.capture(function missingMethods(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = ["sealUp", "openDown", "openFile", "encodeText"];
      const get_filter = value.filter;
      const value2 = make21975(scope);
      return Reflect.apply(get_filter, value, [value2]);
    }, env);
  }

  // F9390 · cipherNative
  function make9390(env) {
    return H.capture(function cipherNative() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r2 = r2[3];
      r2 = r2.NativeModules;
      r3 = r2.DSHCipher;
      if (!(r3)) {
        r3 = null;
      }
      if (!(r3)) {
        r1 = null;
        return r1;
      }
      r2 = H.scope(null);
      r2[0] = r3;
      r5 = ["sealUp", "openDown", "openFile", "encodeText"];
      r4 = r5.filter;
      r2 = make21975(r2);
      r2 = Reflect.apply(r4, r5, [r2]);
      r4 = r2.length;
      r0 = 0;
      r2 = null;
      if (!(!(r4 === r0))) {
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F9391 · warnOnce
  function make9391(env) {
    return H.capture(function warnOnce(arg1) {
      var r0, r1, r2;
      r2 = env;
      r0 = r2[15];
      r1 = void 0;
      if (!(r0)) {
        r0 = true;
        r2[15] = r0;
        return r1;
      }
      return r1;
    }, env);
  }

  // F9392 · toHex
  function make9392(env) {
    return H.capture(function toHex(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = "";
              r6 = arg1;
              r2 = H.begin(r6);
              r5 = 16;
              r4 = "0";
              r3 = 2;
              r1 = void 0;
            case 24:
              handler = -1;
              r7 = r6;
              step = H.next(r2); if (step) { r9 = step.value; } else { r2 = r9 = void 0; };
              r7 = r2;
              if (r7 === r1) { block = 76; continue; }
              handler = 69;
              r8 = r0;
              r7 = r9.toString;
              r9 = Reflect.apply(r7, r9, [r5]);
              r7 = r9.padStart;
              r7 = Reflect.apply(r7, r9, [r3, r4]);
              r0 = r8 + r7;
              block = 24; continue;
            case 69:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 76:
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

  // F9393 · runSelfCheck
  function make9393(env) {
    return H.capture(function runSelfCheck(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[19];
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

  // F9394 · _runSelfCheck
  function make9394(env) {
    return H.capture(function _runSelfCheck() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21976(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[19] = r2;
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

  // F9395 · readyNative
  function make9395(env) {
    return H.capture(function readyNative() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[21];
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

  // F9396 · _readyNative
  function make9396(env) {
    return H.capture(function _readyNative() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21977(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[21] = r2;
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

  // F9397 · withDeadline
  function make9397(env) {
    return H.capture(function withDeadline(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[25];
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

  // F9398 · _withDeadline
  function make9398(env) {
    return H.capture(function _withDeadline() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21978(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[25] = r2;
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

  // F9399 · nativeSealUp
  function make9399(env) {
    return H.capture(function nativeSealUp(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[26];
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

  // F9400 · _nativeSealUp
  function make9400(env) {
    return H.capture(function _nativeSealUp() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21979(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[26] = r2;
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

  // F9401 · nativeOpenDown
  function make9401(env) {
    return H.capture(function nativeOpenDown(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[27];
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

  // F9402 · _nativeOpenDown
  function make9402(env) {
    return H.capture(function _nativeOpenDown() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21980(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[27] = r2;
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

  // F9403 · nativeOpenFile
  function make9403(env) {
    return H.capture(function nativeOpenFile(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[28];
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

  // F9404 · _nativeOpenFile
  function make9404(env) {
    return H.capture(function _nativeOpenFile() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21981(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[28] = r2;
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

  // F9405 · nativeOpenFilePartial
  function make9405(env) {
    return H.capture(function nativeOpenFilePartial(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[29];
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

  // F9406 · _nativeOpenFilePartial
  function make9406(env) {
    return H.capture(function _nativeOpenFilePartial() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21982(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[29] = r2;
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

  // F9407 · nativeEncodeText
  function make9407(env) {
    return H.capture(function nativeEncodeText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[30];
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

  // F9408 · _nativeEncodeText
  function make9408(env) {
    return H.capture(function _nativeEncodeText() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21983(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[30] = r2;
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

  // F9409 · CipherNativeError
  function make9409(env) {
    return H.capture(function CipherNativeError(arg1, arg2) {
      "use strict";
      const get_target = new.target;
      const value = env[31];
      const value2 = H.proto(value);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value3 = Reflect.apply(get_concat, "native cipher unavailable (", [arg1, "): ", arg2]);
      const value4 = Reflect.construct(value2, [value3], get_target);
      const value5 = H.isObject(value4) ? value4 : void 0;
      const get_EMPTY = H.EMPTY;
      if (get_EMPTY !== H.EMPTY) H.invalid('Repeated super call');
      value5.name = "CipherNativeError";
      value5.reason = arg1;
      return value5;
    }, env);
  }

  // F21975
  function make21975(env) {
    return H.capture(function fn21975(arg1) {
      const value = env[0];
      const value2 = value[arg1];
      return !(typeof value2 === "function");
    }, env);
  }

  // F21976
  function make21976(env) {
    return H.capture(function fn21976(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make31412(scope));
    }, env);
  }

  // F21977
  function make21977(env) {
    return H.capture(function fn21977() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make31413(scope));
    }, env);
  }

  // F21978
  function make21978(env) {
    return H.capture(function fn21978(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = arguments[2];
      scope[2] = value;
      scope[4] = 0;
      scope[7] = 0;
      scope[6] = 0;
      const value2 = H.generator(make31414(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F21979
  function make21979(env) {
    return H.capture(function fn21979(arg1, arg2, arg3, arg4) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[6] = 0;
      scope[7] = 0;
      return H.generator(make31415(scope));
    }, env);
  }

  // F21980
  function make21980(env) {
    return H.capture(function fn21980(arg1, arg2, arg3, arg4, arg5) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[4] = arg5;
      scope[7] = 0;
      scope[8] = 0;
      return H.generator(make31416(scope));
    }, env);
  }

  // F21981
  function make21981(env) {
    return H.capture(function fn21981(arg1, arg2, arg3, arg4, arg5) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[4] = arg5;
      scope[7] = 0;
      scope[8] = 0;
      return H.generator(make31417(scope));
    }, env);
  }

  // F21982
  function make21982(env) {
    return H.capture(function fn21982(arg1, arg2, arg3, arg4, arg5) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[4] = arg5;
      scope[7] = 0;
      scope[8] = 0;
      return H.generator(make31418(scope));
    }, env);
  }

  // F21983
  function make21983(env) {
    return H.capture(function fn21983(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make31419(scope));
    }, env);
  }

  // F31412 · ?anon_0_
  function make31412(env) {
    return H.capture(function fn31412(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 2125; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r19 = r2;
              r7 = 3;
              r5 = 1;
              r18 = 0;
              r17 = "native module is missing methods";
              r16 = void 0;
              r15 = globalThis;
              r14 = env.p;
              r12 = 16;
              r11 = 4;
              r9 = 5;
              r8 = 6;
              if (r19 === r7) { block = 2091; continue; }
            case 69:
              handler = 2056;
              r2 = r4;
              r1[6] = r4;
              r19 = r1[5];
              if (r18 === r19) { block = 1346; continue; }
              if (r5 === r19) { block = 1303; continue; }
              if (r4 === r19) { block = 909; continue; }
              if (r7 === r19) { block = 688; continue; }
              if (r11 === r19) { block = 433; continue; }
              if (r9 === r19) { block = 272; continue; }
              if (r3 === r5) { block = 263; continue; }
              if (r3 === r4) { block = 240; continue; }
              r19 = r1[1];
              r19[18] = r0;
              r20 = r19[18];
              if (!r20) { block = 217; continue; }
              r21 = r1[2];
              r20 = r19[18];
              r20 = r20.base64;
              r22 = r21[0];
              r21 = r21[1];
              r21 = r21[3];
              r21 = Reflect.apply(r22, r16, [r21]);
              r21 = r21.bytesToBase64;
              r19 = r19[6];
              r19 = Reflect.apply(r21, r16, [r19]);
              if (!(r20 === r19)) { block = 217; continue; }
              r1[4] = r18;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r19 = {value: true, done: true};
              return r19;
            case 217:
              handler = 2056;
              r1[4] = r18;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r19 = {value: false, done: true};
              return r19;
            case 240:
              handler = 2056;
              r1[4] = r18;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 263:
              handler = 2056;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 272:
              handler = 2056;
              if (r3 === r5) { block = 424; continue; }
              if (r3 === r4) { block = 401; continue; }
              r20 = r1[1];
              r20[17] = r0;
              r19 = r20[17];
              if (!r19) { block = 378; continue; }
              r19 = r1[2];
              r20 = r20[17];
              r20 = r20.plain;
              r19 = r19[10];
              if (!(r20 === r19)) { block = 378; continue; }
              r19 = r1[1];
              r21 = r1[2];
              r20 = r19[1];
              r19 = {text: null};
              r21 = r21[10];
              r19.text = r21;
              r20 = Reflect.apply(r20, r16, [r19]);
              r1[5] = r8;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r19 = {value: null, done: false};
              r19.value = r20;
              return r19;
            case 378:
              handler = 2056;
              r1[4] = r18;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r19 = {value: false, done: true};
              return r19;
            case 401:
              handler = 2056;
              r1[4] = r18;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 424:
              handler = 2056;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 433:
              handler = 2056;
              if (r3 === r5) { block = 679; continue; }
              if (r3 === r4) { block = 656; continue; }
              r20 = r1[1];
              r20[15] = r0;
              r19 = r20[15];
              if (!r19) { block = 633; continue; }
              r19 = r1[2];
              r20 = r20[15];
              r20 = r20.plain;
              r19 = r19[10];
              if (!(r20 === r19)) { block = 633; continue; }
              r20 = r1[1];
              r19 = r1[2];
              r22 = r19[0];
              r21 = r19[1];
              r21 = r21[3];
              r21 = Reflect.apply(r22, r16, [r21]);
              r25 = r21.seal;
              r21 = r20[2];
              r24 = r21.down;
              r34 = r20[5];
              r22 = r19[0];
              r21 = r19[1];
              r21 = r21[5];
              r21 = Reflect.apply(r22, r16, [r21]);
              r22 = r21.gzipSync;
              r21 = r20[6];
              r33 = Reflect.apply(r22, r16, [r21]);
              r32 = r19[9];
              r36 = void 0;
              r35 = r24;
              r21 = Reflect.apply(r25, r36, [r35, r34, r33, r32]);
              r20[16] = r21;
              r22 = r20[9];
              r35 = r20[16];
              r34 = r20[4];
              r33 = r19[9];
              r32 = true;
              r20 = Reflect.apply(r22, r36, [r35, r34, r33, r32]);
              r1[5] = r9;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r19 = {value: null, done: false};
              r19.value = r20;
              return r19;
            case 633:
              handler = 2056;
              r1[4] = r18;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r19 = {value: false, done: true};
              return r19;
            case 656:
              handler = 2056;
              r1[4] = r18;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 679:
              handler = 2056;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 688:
              handler = 2056;
              if (r3 === r5) { block = 900; continue; }
              if (r3 === r4) { block = 877; continue; }
              r20 = r1[1];
              r20[13] = r0;
              r19 = r20[13];
              if (!r19) { block = 854; continue; }
              r19 = r1[2];
              r20 = r20[13];
              r20 = r20.plain;
              r19 = r19[10];
              if (!(r20 === r19)) { block = 854; continue; }
              r20 = r1[1];
              r19 = r1[2];
              r22 = r19[0];
              r21 = r19[1];
              r21 = r21[3];
              r21 = Reflect.apply(r22, r16, [r21]);
              r25 = r21.seal;
              r21 = r20[2];
              r35 = r21.down;
              r34 = r20[5];
              r33 = r20[6];
              r32 = r19[9];
              r36 = void 0;
              r21 = Reflect.apply(r25, r36, [r35, r34, r33, r32]);
              r20[14] = r21;
              r22 = r20[9];
              r35 = r20[14];
              r34 = r20[4];
              r33 = r19[9];
              r32 = false;
              r20 = Reflect.apply(r22, r36, [r35, r34, r33, r32]);
              r1[5] = r11;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r19 = {value: null, done: false};
              r19.value = r20;
              return r19;
            case 854:
              handler = 2056;
              r1[4] = r18;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r19 = {value: false, done: true};
              return r19;
            case 877:
              handler = 2056;
              r1[4] = r18;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 900:
              handler = 2056;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 909:
              handler = 2056;
              if (r3 === r5) { block = 1294; continue; }
              if (r3 === r4) { block = 1271; continue; }
              r19 = r1[1];
              r19[10] = r0;
              r20 = r19[10];
              if (!r20) { block = 1248; continue; }
              r20 = r19[10];
              r20 = r20.body;
              r19 = r19[7];
              if (!(r20 === r19)) { block = 1248; continue; }
              r19 = r1[1];
              r20 = r19[10];
              r20 = r20.digestHex;
              r19 = r19[8];
              if (!(r20 === r19)) { block = 1248; continue; }
              r19 = r1[1];
              r22 = H.globalValue("JSON");
              r21 = r22.parse;
              r20 = r19[10];
              r20 = r20.body;
              r20 = Reflect.apply(r21, r22, [r20]);
              r19[11] = r20;
              r20 = H.globalValue("Number");
              r19 = r19[11];
              r19 = r19.v;
              r19 = Reflect.apply(r20, r16, [r19]);
              if (!(r19 === r4)) { block = 1225; continue; }
              r19 = r1[1];
              r19 = r19[11];
              r19 = r19.c;
              if (!(typeof r19 === "string")) { block = 1225; continue; }
              r19 = r1[1];
              r20 = r1[2];
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[3];
              r20 = Reflect.apply(r21, r16, [r20]);
              r21 = r20.base64ToBytes;
              r20 = r19[11];
              r20 = r20.c;
              r20 = Reflect.apply(r21, r16, [r20]);
              r19[12] = r20;
              r20 = r19[12];
              r20 = r20.length;
              r19 = r19[5];
              r19 = r19.length;
              r19 = r19 + r12;
              if (r20 < r19) { block = 1202; continue; }
              r20 = r1[1];
              r19 = r1[2];
              r22 = r20[9];
              r35 = r20[12];
              r34 = r20[3];
              r33 = r19[8];
              r36 = void 0;
              r32 = false;
              r20 = Reflect.apply(r22, r36, [r35, r34, r33, r32]);
              r1[5] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r19 = {value: null, done: false};
              r19.value = r20;
              return r19;
            case 1202:
              handler = 2056;
              r1[4] = r18;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r19 = {value: false, done: true};
              return r19;
            case 1225:
              handler = 2056;
              r1[4] = r18;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r19 = {value: false, done: true};
              return r19;
            case 1248:
              handler = 2056;
              r1[4] = r18;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r19 = {value: false, done: true};
              return r19;
            case 1271:
              handler = 2056;
              r1[4] = r18;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 1294:
              handler = 2056;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 1303:
              handler = 2056;
              r19 = r1[2];
              r20 = r1[3];
              r6 = r20;
              r1[4] = r18;
              r19 = r19[16];
              r19 = Reflect.apply(r19, r16, [r20]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r19 = {value: false, done: true};
              return r19;
            case 1346:
              handler = 2056;
              if (r3 === r5) { block = 2047; continue; }
              if (r3 === r4) { block = 2028; continue; }
              r1[2] = r14;
              r23 = H.scope(r14);
              r1[1] = r23;
              r19 = r1[0];
              r23[0] = r16;
              r23[1] = r16;
              r23[2] = r16;
              r23[3] = r16;
              r23[4] = r16;
              r23[5] = r16;
              r23[6] = r16;
              r23[7] = r16;
              r23[8] = r16;
              r23[9] = r16;
              r23[10] = r16;
              r23[11] = r16;
              r23[12] = r16;
              r23[13] = r16;
              r23[14] = r16;
              r23[15] = r16;
              r23[16] = r16;
              r23[17] = r16;
              r23[18] = r16;
              r20 = r19.sealUp;
              r21 = r19.openDown;
              r23[0] = r21;
              r19 = r19.encodeText;
              r23[1] = r19;
              if (!(typeof r20 === "function")) { block = 2000; continue; }
              if (!(typeof r21 === "function")) { block = 2000; continue; }
              if (!(typeof r19 === "function")) { block = 2000; continue; }
              r1[4] = r5;
              r21 = r14[0];
              r19 = r14[1];
              r19 = r19[3];
              r19 = Reflect.apply(r21, r16, [r19]);
              r21 = r19.deriveSessionKeys;
              r22 = r14[0];
              r19 = r14[1];
              r19 = r19[3];
              r19 = Reflect.apply(r22, r16, [r19]);
              r22 = r19.hexToBytes;
              r19 = r14[6];
              r19 = Reflect.apply(r22, r16, [r19]);
              r26 = Reflect.apply(r21, r16, [r19]);
              r23[2] = r26;
              r21 = r14[0];
              r19 = r14[1];
              r19 = r19[3];
              r19 = Reflect.apply(r21, r16, [r19]);
              r21 = r19.bytesToBase64Url;
              r19 = r26.up;
              r22 = Reflect.apply(r21, r16, [r19]);
              r23[3] = r22;
              r21 = r14[0];
              r19 = r14[1];
              r19 = r19[3];
              r19 = Reflect.apply(r21, r16, [r19]);
              r21 = r19.bytesToBase64Url;
              r19 = r26.down;
              r19 = Reflect.apply(r21, r16, [r19]);
              r23[4] = r19;
              r21 = r14[0];
              r19 = r14[1];
              r19 = r19[3];
              r19 = Reflect.apply(r21, r16, [r19]);
              r21 = r19.hexToBytes;
              r19 = r14[7];
              r31 = Reflect.apply(r21, r16, [r19]);
              r23[5] = r31;
              r21 = r14[0];
              r19 = r14[1];
              r19 = r19[3];
              r19 = Reflect.apply(r21, r16, [r19]);
              r19 = r19.bytesToBase64Url;
              r21 = Reflect.apply(r19, r16, [r31]);
              r24 = r14[0];
              r19 = r14[1];
              r19 = r19[3];
              r19 = Reflect.apply(r24, r16, [r19]);
              r24 = r19.utf8Bytes;
              r19 = r14[10];
              r30 = Reflect.apply(r24, r16, [r19]);
              r23[6] = r30;
              r25 = H.globalValue("JSON");
              r24 = r25.stringify;
              r19 = {v: 2, c: null};
              r28 = r14[0];
              r27 = r14[1];
              r27 = r27[3];
              r27 = Reflect.apply(r28, r16, [r27]);
              r27 = r27.bytesToBase64;
              r29 = r14[0];
              r28 = r14[1];
              r28 = r28[3];
              r28 = Reflect.apply(r29, r16, [r28]);
              r29 = r28.seal;
              r35 = r26.up;
              r32 = r14[8];
              r36 = void 0;
              r34 = r31;
              r33 = r30;
              r26 = Reflect.apply(r29, r36, [r35, r34, r33, r32]);
              r26 = Reflect.apply(r27, r16, [r26]);
              r19.c = r26;
              r26 = Reflect.apply(r24, r25, [r19]);
              r23[7] = r26;
              r24 = r14[17];
              r25 = r14[0];
              r19 = r14[1];
              r19 = r19[4];
              r19 = Reflect.apply(r25, r16, [r19]);
              r25 = r19.sha256;
              r27 = r14[0];
              r19 = r14[1];
              r19 = r19[3];
              r19 = Reflect.apply(r27, r16, [r19]);
              r19 = r19.utf8Bytes;
              r19 = Reflect.apply(r19, r16, [r26]);
              r19 = Reflect.apply(r25, r16, [r19]);
              r19 = Reflect.apply(r24, r16, [r19]);
              r23[8] = r19;
              r19 = make36360(r23);
              r23[9] = r19;
              r19 = {keyUp: null, nonce: null, aad: null, plain: null};
              r19.keyUp = r22;
              r19.nonce = r21;
              r21 = r14[8];
              r19.aad = r21;
              r21 = r14[10];
              r19.plain = r21;
              r20 = Reflect.apply(r20, r16, [r19]);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r19 = {value: null, done: false};
              r19.value = r20;
              return r19;
            case 2000:
              handler = 2056;
              r19 = r14[16];
              r19 = Reflect.apply(r19, r16, [r17]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r19 = {value: false, done: true};
              return r19;
            case 2028:
              handler = 2056;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 2047:
              handler = 2056;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 2056:
              handler = -1;
              r19 = caught;
              r6 = r19;
              r1[3] = r19;
              r19 = r1[4];
              if (r18 === r19) { block = 2082; continue; }
              r1[5] = r5;
              block = 69; continue;
            case 2082:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 2091:
              handler = -1;
              if (r3 === r5) { block = 2123; continue; }
              if (r3 === r4) { block = 2111; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 2111:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 2123:
              handler = -1;
              throw r0;
            case 2125:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r35 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r35);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31413 · ?anon_0_
  function make31413(env) {
    return H.capture(function fn31413() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 591; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 554; continue; }
              handler = 543;
              r2 = r4;
              r1[3] = r4;
              r5 = r1[2];
              r13 = 0;
              if (r13 === r5) { block = 182; continue; }
              r5 = 1;
              if (r3 === r5) { block = 173; continue; }
              if (r3 === r4) { block = 154; continue; }
              r5 = r1[0];
              r5[2] = r0;
              r7 = r5[2];
              if (r7) { block = 131; continue; }
              r7 = r1[1];
              r8 = true;
              r7[12] = r8;
              r8 = "native bytes disagree with the reference implementation (self-check failed)";
              r7[13] = r8;
              r10 = r7[14];
              r15 = r7[13];
              r7 = void 0;
              r16 = "self-check";
              r17 = void 0;
              r7 = Reflect.construct(r10, [r16, r15]);
              throw r7;
            case 131:
              handler = 543;
              r7 = r5[0];
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 154:
              handler = 543;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 173:
              handler = 543;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 182:
              handler = 543;
              r7 = 1;
              if (r3 === r7) { block = 534; continue; }
              if (r3 === r4) { block = 515; continue; }
              r5 = env.p;
              r1[1] = r5;
              r8 = H.scope(r5);
              r1[0] = r8;
              r9 = void 0;
              r8[0] = r9;
              r8[1] = r9;
              r8[2] = r9;
              r10 = r5[12];
              if (r10) { block = 479; continue; }
              r10 = r5[4];
              r12 = Reflect.apply(r10, r9, []);
              r8[0] = r12;
              if (r12) { block = 296; continue; }
              r10 = true;
              r5[12] = r10;
              r10 = "module DSHCipher is not in this build";
              r5[13] = r10;
              r14 = r5[14];
              r15 = r5[13];
              r10 = void 0;
              r16 = "missing";
              r17 = void 0;
              r10 = Reflect.construct(r14, [r16, r15]);
              throw r10;
            case 296:
              handler = 543;
              r10 = r5[5];
              r10 = Reflect.apply(r10, r9, [r12]);
              r11 = r10.length;
              if (r11 > r13) { block = 400; continue; }
              r11 = r5[11];
              if (r11) { block = 369; continue; }
              r13 = r5[24];
              r11 = r5[18];
              r12 = Reflect.apply(r11, r9, [r12]);
              r11 = "self-check";
              r12 = Reflect.apply(r13, r9, [r12, r11]);
              r8[1] = r12;
              r5[11] = r12;
              r11 = r12.catch;
              r8 = make36361(r8);
              r8 = Reflect.apply(r11, r12, [r8]);
            case 369:
              handler = 543;
              r8 = r5[11];
              r1[2] = r7;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 400:
              handler = 543;
              r7 = true;
              r5[12] = r7;
              r8 = r10.join;
              r7 = " / ";
              r11 = Reflect.apply(r8, r10, [r7]);
              r7 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r10 = r7.concat;
              r8 = " not exported by the native module";
              r7 = "";
              r7 = Reflect.apply(r10, r7, [r11, r8]);
              r5[13] = r7;
              r10 = r5[14];
              r15 = r5[13];
              r7 = void 0;
              r16 = "missing";
              r17 = void 0;
              r7 = Reflect.construct(r10, [r16, r15]);
              throw r7;
            case 479:
              handler = 543;
              r8 = r5[14];
              r7 = r5[13];
              if (r7) { block = 496; continue; }
              r7 = "native cipher is stopped for this process";
            case 496:
              handler = 543;
              r5 = void 0;
              r16 = "missing";
              r17 = void 0;
              r15 = r7;
              r5 = Reflect.construct(r8, [r16, r15]);
              throw r5;
            case 515:
              handler = 543;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 534:
              handler = 543;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 543:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 554:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 589; continue; }
              if (r3 === r4) { block = 577; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 577:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 589:
              handler = -1;
              throw r0;
            case 591:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r16 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r16);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31414 · ?anon_0_
  function make31414(env) {
    return H.capture(function fn31414(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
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
              if (r0 === r4) { block = 516; continue; }
              r0 = arg2;
              r3 = arg1;
              r13 = r2;
              r7 = 3;
              r12 = 0;
              r11 = void 0;
              r5 = 1;
              r10 = env.p;
              r9 = null;
              r8 = globalThis;
              if (r13 === r7) { block = 482; continue; }
            case 53:
              handler = 447;
              r2 = r4;
              r1[7] = r4;
              r13 = r1[4];
              if (r12 === r13) { block = 337; continue; }
              if (r5 === r13) { block = 236; continue; }
              if (r4 === r13) { block = 197; continue; }
              if (r3 === r5) { block = 188; continue; }
              if (r3 === r4) { block = 139; continue; }
              r1[6] = r12;
              r13 = r1[3];
              r14 = r13[3];
              if (!r14) { block = 120; continue; }
              r14 = H.globalValue("clearTimeout");
              r13 = r13[3];
              r13 = Reflect.apply(r14, r11, [r13]);
            case 120:
              handler = 447;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 139:
              handler = 447;
              r1[6] = r12;
              r13 = r1[3];
              r14 = r13[3];
              if (!r14) { block = 169; continue; }
              r14 = H.globalValue("clearTimeout");
              r13 = r13[3];
              r13 = Reflect.apply(r14, r11, [r13]);
            case 169:
              handler = 447;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 188:
              handler = 447;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 197:
              handler = 447;
              r14 = r1[3];
              r13 = r1[5];
              r6 = r13;
              r1[6] = r12;
              r15 = r14[3];
              if (!r15) { block = 234; continue; }
              r15 = H.globalValue("clearTimeout");
              r14 = r14[3];
              r14 = Reflect.apply(r15, r11, [r14]);
            case 234:
              handler = 447;
              throw r13;
            case 236:
              handler = 447;
              if (r3 === r5) { block = 328; continue; }
              if (r3 === r4) { block = 309; continue; }
              r13 = r1[3];
              r13[3] = r9;
              r1[6] = r5;
              r15 = H.globalValue("Promise");
              r14 = void 0;
              r16 = make36362(r13);
              r17 = r14;
              r13 = Reflect.construct(r15, [r16]);
              r1[4] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r14 = H.isObject(r13) ? r13 : r14;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 309:
              handler = 447;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 328:
              handler = 447;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 337:
              handler = 447;
              if (r3 === r5) { block = 438; continue; }
              if (r3 === r4) { block = 419; continue; }
              r13 = H.scope(r10);
              r1[3] = r13;
              r13[2] = r11;
              r14 = r1[0];
              r13[0] = r14;
              r14 = r1[1];
              r13[1] = r14;
              r14 = r1[2];
              if (!(r14 === r11)) { block = 388; continue; }
              r14 = r10[22];
            case 388:
              handler = 447;
              r13[2] = r14;
              r13[3] = r11;
              r1[4] = r5;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r13 = {value: void 0, done: false};
              return r13;
            case 419:
              handler = 447;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 438:
              handler = 447;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 447:
              handler = -1;
              r13 = caught;
              r6 = r13;
              r1[5] = r13;
              r13 = r1[6];
              if (r12 === r13) { block = 473; continue; }
              r1[4] = r4;
              block = 53; continue;
            case 473:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 482:
              handler = -1;
              if (r3 === r5) { block = 514; continue; }
              if (r3 === r4) { block = 502; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 502:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 514:
              handler = -1;
              throw r0;
            case 516:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r16 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r16);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31415 · ?anon_0_
  function make31415(env) {
    return H.capture(function fn31415(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 583; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 546; continue; }
              handler = 535;
              r2 = r4;
              r1[7] = r4;
              r7 = r1[6];
              r5 = 0;
              if (r5 === r7) { block = 402; continue; }
              r5 = 1;
              if (r5 === r7) { block = 251; continue; }
              if (r3 === r5) { block = 242; continue; }
              if (r3 === r4) { block = 223; continue; }
              r7 = r1[4];
              r7[5] = r0;
              r8 = r7[5];
              if (!r8) { block = 193; continue; }
              r7 = r7[5];
              r7 = r7.body;
              if (!(typeof r7 === "string")) { block = 193; continue; }
              r7 = r1[4];
              r7 = r7[5];
              r7 = r7.digestHex;
              if (!(typeof r7 === "string")) { block = 193; continue; }
              r7 = r1[4];
              r8 = {body: null, digestHex: null};
              r9 = r7[5];
              r9 = r9.body;
              r8.body = r9;
              r7 = r7[5];
              r7 = r7.digestHex;
              r8.digestHex = r7;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 193:
              handler = 535;
              r7 = r1[5];
              r10 = r7[14];
              r7 = void 0;
              r13 = "sealUp did not return body / digestHex";
              r14 = "shape";
              r15 = void 0;
              r7 = Reflect.construct(r10, [r14, r13]);
              throw r7;
            case 223:
              handler = 535;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 242:
              handler = 535;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 251:
              handler = 535;
              if (r3 === r5) { block = 393; continue; }
              if (r3 === r4) { block = 374; continue; }
              r11 = r1[4];
              r7 = r1[5];
              r11[4] = r0;
              r10 = r7[24];
              r9 = r11[4];
              r8 = r9.sealUp;
              r7 = {keyUp: null, nonce: null, aad: null, plain: null};
              r12 = r11[0];
              r7.keyUp = r12;
              r12 = r11[1];
              r7.nonce = r12;
              r12 = r11[2];
              r7.aad = r12;
              r11 = r11[3];
              r7.plain = r11;
              r9 = Reflect.apply(r8, r9, [r7]);
              r8 = "sealUp";
              r7 = void 0;
              r7 = Reflect.apply(r10, r7, [r9, r8]);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 374:
              handler = 535;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 393:
              handler = 535;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 402:
              handler = 535;
              r5 = 1;
              if (r3 === r5) { block = 526; continue; }
              if (r3 === r4) { block = 507; continue; }
              r7 = env.p;
              r1[5] = r7;
              r9 = H.scope(null);
              r1[4] = r9;
              r8 = r1[0];
              r9[0] = r8;
              r8 = r1[1];
              r9[1] = r8;
              r8 = r1[2];
              r9[2] = r8;
              r8 = r1[3];
              r9[3] = r8;
              r8 = void 0;
              r9[4] = r8;
              r9[5] = r8;
              r7 = r7[20];
              r7 = Reflect.apply(r7, r8, []);
              r1[6] = r5;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 507:
              handler = 535;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 526:
              handler = 535;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 535:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[7] = r6;
              throw r5;
            case 546:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 581; continue; }
              if (r3 === r4) { block = 569; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 569:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 581:
              handler = -1;
              throw r0;
            case 583:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r14 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r14);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31416 · ?anon_0_
  function make31416(env) {
    return H.capture(function fn31416(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 552; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 515; continue; }
              handler = 504;
              r2 = r4;
              r1[8] = r4;
              r7 = r1[7];
              r5 = 0;
              if (r5 === r7) { block = 360; continue; }
              r5 = 1;
              if (r5 === r7) { block = 201; continue; }
              if (r3 === r5) { block = 192; continue; }
              if (r3 === r4) { block = 173; continue; }
              r7 = r1[5];
              r7[6] = r0;
              r8 = r7[6];
              if (!r8) { block = 143; continue; }
              r7 = r7[6];
              r7 = r7.plain;
              if (!(typeof r7 === "string")) { block = 143; continue; }
              r7 = r1[5];
              r7 = r7[6];
              r8 = r7.plain;
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 143:
              handler = 504;
              r7 = r1[6];
              r10 = r7[14];
              r7 = void 0;
              r13 = "openDown did not return plain";
              r14 = "shape";
              r15 = void 0;
              r7 = Reflect.construct(r10, [r14, r13]);
              throw r7;
            case 173:
              handler = 504;
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 192:
              handler = 504;
              r2 = r6;
              r1[8] = r6;
              throw r0;
            case 201:
              handler = 504;
              if (r3 === r5) { block = 351; continue; }
              if (r3 === r4) { block = 332; continue; }
              r11 = r1[5];
              r7 = r1[6];
              r11[5] = r0;
              r10 = r7[24];
              r9 = r11[5];
              r8 = r9.openDown;
              r7 = {keyDown: null, nonce: null, cipher: null, aad: null, gzip: null};
              r12 = r11[0];
              r7.keyDown = r12;
              r12 = r11[1];
              r7.nonce = r12;
              r12 = r11[2];
              r7.cipher = r12;
              r12 = r11[3];
              r7.aad = r12;
              r11 = r11[4];
              r7.gzip = r11;
              r9 = Reflect.apply(r8, r9, [r7]);
              r8 = "openDown";
              r7 = void 0;
              r7 = Reflect.apply(r10, r7, [r9, r8]);
              r1[7] = r4;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 332:
              handler = 504;
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 351:
              handler = 504;
              r2 = r6;
              r1[8] = r6;
              throw r0;
            case 360:
              handler = 504;
              r5 = 1;
              if (r3 === r5) { block = 495; continue; }
              if (r3 === r4) { block = 476; continue; }
              r7 = env.p;
              r1[6] = r7;
              r9 = H.scope(null);
              r1[5] = r9;
              r8 = r1[0];
              r9[0] = r8;
              r8 = r1[1];
              r9[1] = r8;
              r8 = r1[2];
              r9[2] = r8;
              r8 = r1[3];
              r9[3] = r8;
              r8 = r1[4];
              r9[4] = r8;
              r8 = void 0;
              r9[5] = r8;
              r9[6] = r8;
              r7 = r7[20];
              r7 = Reflect.apply(r7, r8, []);
              r1[7] = r5;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 476:
              handler = 504;
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 495:
              handler = 504;
              r2 = r6;
              r1[8] = r6;
              throw r0;
            case 504:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[8] = r6;
              throw r5;
            case 515:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 550; continue; }
              if (r3 === r4) { block = 538; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 538:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 550:
              handler = -1;
              throw r0;
            case 552:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
              r14 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r14);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31417 · ?anon_0_
  function make31417(env) {
    return H.capture(function fn31417(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 653; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 616; continue; }
              handler = 605;
              r2 = r4;
              r1[8] = r4;
              r7 = r1[7];
              r5 = 0;
              if (r5 === r7) { block = 457; continue; }
              r5 = 1;
              if (r5 === r7) { block = 239; continue; }
              if (r3 === r5) { block = 230; continue; }
              if (r3 === r4) { block = 211; continue; }
              r7 = r1[5];
              r7[7] = r0;
              r8 = r7[7];
              if (!r8) { block = 181; continue; }
              r7 = r7[7];
              r7 = r7.bytes;
              if (!(typeof r7 === "number")) { block = 181; continue; }
              r7 = r1[5];
              r8 = globalThis;
              r9 = H.globalValue("Number");
              r8 = r9.isFinite;
              r7 = r7[7];
              r7 = r7.bytes;
              r7 = Reflect.apply(r8, r9, [r7]);
              if (!r7) { block = 181; continue; }
              r7 = r1[5];
              r7 = r7[7];
              r8 = r7.bytes;
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 181:
              handler = 605;
              r7 = r1[6];
              r10 = r7[14];
              r7 = void 0;
              r13 = "openFile did not return the written byte count";
              r14 = "shape";
              r15 = void 0;
              r7 = Reflect.construct(r10, [r14, r13]);
              throw r7;
            case 211:
              handler = 605;
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 230:
              handler = 605;
              r2 = r6;
              r1[8] = r6;
              throw r0;
            case 239:
              handler = 605;
              if (r3 === r5) { block = 448; continue; }
              if (r3 === r4) { block = 429; continue; }
              r7 = r1[5];
              r7[5] = r0;
              r8 = {keyDown: null, aadPrefix: null, sourcePath: null, destPath: null};
              r9 = r7[0];
              r8.keyDown = r9;
              r9 = r7[1];
              r8.aadPrefix = r9;
              r9 = r7[2];
              r8.sourcePath = r9;
              r9 = r7[3];
              r8.destPath = r9;
              r7[6] = r8;
              r8 = r7[4];
              if (!r8) { block = 354; continue; }
              r9 = r7[6];
              r8 = r7[4];
              r8 = r8.seqStart;
              r9.seqStart = r8;
              r8 = r7[6];
              r7 = r7[4];
              r7 = r7.destOffset;
              r8.destOffset = r7;
            case 354:
              handler = 605;
              r8 = r1[5];
              r7 = r1[6];
              r11 = r7[24];
              r10 = r8[5];
              r9 = r10.openFile;
              r8 = r8[6];
              r10 = Reflect.apply(r9, r10, [r8]);
              r9 = r7[23];
              r8 = "openFile";
              r7 = void 0;
              r7 = Reflect.apply(r11, r7, [r10, r8, r9]);
              r1[7] = r4;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 429:
              handler = 605;
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 448:
              handler = 605;
              r2 = r6;
              r1[8] = r6;
              throw r0;
            case 457:
              handler = 605;
              r5 = 1;
              if (r3 === r5) { block = 596; continue; }
              if (r3 === r4) { block = 577; continue; }
              r7 = env.p;
              r1[6] = r7;
              r9 = H.scope(null);
              r1[5] = r9;
              r8 = r1[0];
              r9[0] = r8;
              r8 = r1[1];
              r9[1] = r8;
              r8 = r1[2];
              r9[2] = r8;
              r8 = r1[3];
              r9[3] = r8;
              r8 = r1[4];
              r9[4] = r8;
              r8 = void 0;
              r9[5] = r8;
              r9[6] = r8;
              r9[7] = r8;
              r7 = r7[20];
              r7 = Reflect.apply(r7, r8, []);
              r1[7] = r5;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 577:
              handler = 605;
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 596:
              handler = 605;
              r2 = r6;
              r1[8] = r6;
              throw r0;
            case 605:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[8] = r6;
              throw r5;
            case 616:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 651; continue; }
              if (r3 === r4) { block = 639; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 639:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 651:
              handler = -1;
              throw r0;
            case 653:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
              r14 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r14);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31418 · ?anon_0_
  function make31418(env) {
    return H.capture(function fn31418(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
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
              if (r0 === r4) { block = 760; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 723; continue; }
              handler = 712;
              r2 = r4;
              r1[8] = r4;
              r7 = r1[7];
              r8 = 0;
              if (r8 === r7) { block = 568; continue; }
              r5 = 1;
              if (r5 === r7) { block = 388; continue; }
              if (r3 === r5) { block = 379; continue; }
              if (r3 === r4) { block = 360; continue; }
              r7 = r1[5];
              r7[6] = r0;
              r9 = r7[6];
              if (!r9) { block = 330; continue; }
              r9 = globalThis;
              r11 = H.globalValue("Number");
              r10 = r11.isSafeInteger;
              r7 = r7[6];
              r7 = r7.bytes;
              r7 = Reflect.apply(r10, r11, [r7]);
              if (!r7) { block = 330; continue; }
              r7 = r1[5];
              r7 = r7[6];
              r7 = r7.bytes;
              if (r7 < r8) { block = 330; continue; }
              r7 = r1[5];
              r11 = H.globalValue("Number");
              r10 = r11.isSafeInteger;
              r7 = r7[6];
              r7 = r7.blocks;
              r7 = Reflect.apply(r10, r11, [r7]);
              if (!r7) { block = 330; continue; }
              r7 = r1[5];
              r10 = H.globalValue("Number");
              r7 = r7[6];
              r7 = r7.blocks;
              r11 = void 0;
              r7 = Reflect.apply(r10, r11, [r7]);
              if (r7 < r8) { block = 330; continue; }
              r7 = r1[5];
              r7 = r7[6];
              r7 = r7.truncated;
              if (!(typeof r7 === "boolean")) { block = 330; continue; }
              r7 = r1[5];
              r8 = {bytes: null, blocks: null, truncated: null};
              r10 = r7[6];
              r10 = r10.bytes;
              r8.bytes = r10;
              r10 = H.globalValue("Number");
              r9 = r7[6];
              r9 = r9.blocks;
              r9 = Reflect.apply(r10, r11, [r9]);
              r8.blocks = r9;
              r7 = r7[6];
              r7 = r7.truncated;
              r8.truncated = r7;
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 330:
              handler = 712;
              r7 = r1[6];
              r10 = r7[14];
              r7 = void 0;
              r15 = "openFile did not return authenticated block progress";
              r16 = "shape";
              r17 = void 0;
              r7 = Reflect.construct(r10, [r16, r15]);
              throw r7;
            case 360:
              handler = 712;
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 379:
              handler = 712;
              r2 = r6;
              r1[8] = r6;
              throw r0;
            case 388:
              handler = 712;
              if (r3 === r5) { block = 559; continue; }
              if (r3 === r4) { block = 540; continue; }
              r12 = r1[5];
              r7 = r1[6];
              r12[5] = r0;
              r11 = r7[24];
              r10 = r12[5];
              r9 = r10.openFile;
              r8 = {keyDown: null, aadPrefix: null, sourcePath: null, destPath: null};
              r13 = r12[0];
              r8.keyDown = r13;
              r13 = r12[1];
              r8.aadPrefix = r13;
              r13 = r12[2];
              r8.sourcePath = r13;
              r13 = r12[3];
              r8.destPath = r13;
              r15 = r12[4];
              r16 = r8;
              r12 = H.spread(r16, r15);
              r12 = true;
              H.own(r8, "allowTruncated", r12);
              r10 = Reflect.apply(r9, r10, [r8]);
              r9 = r7[23];
              r8 = "openFile";
              r7 = void 0;
              r7 = Reflect.apply(r11, r7, [r10, r8, r9]);
              r1[7] = r4;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 540:
              handler = 712;
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 559:
              handler = 712;
              r2 = r6;
              r1[8] = r6;
              throw r0;
            case 568:
              handler = 712;
              r5 = 1;
              if (r3 === r5) { block = 703; continue; }
              if (r3 === r4) { block = 684; continue; }
              r7 = env.p;
              r1[6] = r7;
              r9 = H.scope(null);
              r1[5] = r9;
              r8 = r1[0];
              r9[0] = r8;
              r8 = r1[1];
              r9[1] = r8;
              r8 = r1[2];
              r9[2] = r8;
              r8 = r1[3];
              r9[3] = r8;
              r8 = r1[4];
              r9[4] = r8;
              r8 = void 0;
              r9[5] = r8;
              r9[6] = r8;
              r7 = r7[20];
              r7 = Reflect.apply(r7, r8, []);
              r1[7] = r5;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 684:
              handler = 712;
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 703:
              handler = 712;
              r2 = r6;
              r1[8] = r6;
              throw r0;
            case 712:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[8] = r6;
              throw r5;
            case 723:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 758; continue; }
              if (r3 === r4) { block = 746; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 746:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 758:
              handler = -1;
              throw r0;
            case 760:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
              r16 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r16);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31419 · ?anon_0_
  function make31419(env) {
    return H.capture(function fn31419(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 478; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 441; continue; }
              handler = 430;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 321; continue; }
              r5 = 1;
              if (r5 === r7) { block = 201; continue; }
              if (r3 === r5) { block = 192; continue; }
              if (r3 === r4) { block = 173; continue; }
              r7 = r1[1];
              r7[2] = r0;
              r8 = r7[2];
              if (!r8) { block = 143; continue; }
              r7 = r7[2];
              r7 = r7.base64;
              if (!(typeof r7 === "string")) { block = 143; continue; }
              r7 = r1[1];
              r7 = r7[2];
              r8 = r7.base64;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 143:
              handler = 430;
              r7 = r1[2];
              r10 = r7[14];
              r7 = void 0;
              r12 = "encodeText did not return base64";
              r13 = "shape";
              r14 = void 0;
              r7 = Reflect.construct(r10, [r13, r12]);
              throw r7;
            case 173:
              handler = 430;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 192:
              handler = 430;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 201:
              handler = 430;
              if (r3 === r5) { block = 312; continue; }
              if (r3 === r4) { block = 293; continue; }
              r11 = r1[1];
              r7 = r1[2];
              r11[1] = r0;
              r10 = r7[24];
              r9 = r11[1];
              r8 = r9.encodeText;
              r7 = {text: null};
              r11 = r11[0];
              r7.text = r11;
              r9 = Reflect.apply(r8, r9, [r7]);
              r8 = "encodeText";
              r7 = void 0;
              r7 = Reflect.apply(r10, r7, [r9, r8]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 293:
              handler = 430;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 312:
              handler = 430;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 321:
              handler = 430;
              r5 = 1;
              if (r3 === r5) { block = 421; continue; }
              if (r3 === r4) { block = 402; continue; }
              r7 = env.p;
              r1[2] = r7;
              r9 = H.scope(null);
              r1[1] = r9;
              r8 = r1[0];
              r9[0] = r8;
              r8 = void 0;
              r9[1] = r8;
              r9[2] = r8;
              r7 = r7[20];
              r7 = Reflect.apply(r7, r8, []);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 402:
              handler = 430;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 421:
              handler = 430;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 430:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 441:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 476; continue; }
              if (r3 === r4) { block = 464; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 464:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 476:
              handler = -1;
              throw r0;
            case 478:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r13 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r13);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36360 · openSealed
  function make36360(env) {
    return H.capture(function openSealed(arg1, arg2, arg3, arg4) {
      const value = env[0];
      const value2 = {keyDown: null, nonce: null, cipher: null, aad: null, gzip: null};
      value2.keyDown = arg2;
      const get_p = env.p;
      const value3 = get_p[0];
      const value4 = get_p[1];
      const value5 = value4[3];
      const value6 = value3(value5);
      const get_bytesToBase64Url = value6.bytesToBase64Url;
      const get_slice = arg1.slice;
      const value7 = env[5];
      const get_length = value7.length;
      const value8 = Reflect.apply(get_slice, arg1, [0, get_length]);
      const value9 = get_bytesToBase64Url(value8);
      value2.nonce = value9;
      const value10 = value4[3];
      const value11 = value3(value10);
      const get_bytesToBase64 = value11.bytesToBase64;
      const get_slice2 = arg1.slice;
      const get_length2 = value7.length;
      const value12 = Reflect.apply(get_slice2, arg1, [get_length2]);
      const value13 = get_bytesToBase64(value12);
      value2.cipher = value13;
      value2.aad = arg3;
      value2.gzip = arg4;
      return value(value2);
    }, env);
  }

  // F36361
  function make36361(env) {
    return H.capture(function fn36361() {
      var r0, r1, r2, r3;
      r1 = env.p;
      r3 = r1[11];
      r2 = env;
      r2 = r2[1];
      if (!(!(r3 === r2))) {
        r0 = null;
        r1[11] = r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F36362
  function make36362(env) {
    return H.capture(function fn36362(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg2;
      const global_setTimeout = H.globalValue("setTimeout");
      const value = env[2];
      const value2 = make38203(scope);
      const value3 = global_setTimeout(value2, value);
      env[3] = value3;
      const value4 = env[0];
      const get_then = value4.then;
      const value5 = make38204(scope);
      Reflect.apply(get_then, value4, [arg1, value5]);
      return void 0;
    }, env);
  }

  // F38203
  function make38203(env) {
    return H.capture(function fn38203() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r1 = env.p;
      r12 = r1[1];
      r10 = r1[2];
      r1 = globalThis;
      r2 = H.globalValue("HermesInternal");
      r5 = r2.concat;
      r9 = "ms";
      r11 = " timed out after ";
      r13 = "native ";
      r8 = Reflect.apply(r5, r13, [r12, r11, r10, r9]);
      r3 = env.p.p;
      r0 = r3[15];
      if (!(r0)) {
        r0 = true;
        r3[15] = r0;
      }
      r2 = env;
      r2 = r2[0];
      r6 = r3[14];
      r4 = void 0;
      if (!(typeof r6 === "function")) {
        r12 = "Trying to call a non-function";
        r4 = H.invalid(r12);
      }
      r3 = r3[31];
      r5 = H.proto(r3);
      r1 = H.globalValue("HermesInternal");
      r7 = r1.concat;
      r4 = "): ";
      r3 = "timeout";
      r1 = "native cipher unavailable (";
      r12 = Reflect.apply(r7, r1, [r3, r4, r8]);
      r4 = void 0;
      r13 = r4;
      r1 = Reflect.construct(r5, [r12], r6);
      r1 = H.isObject(r1) ? r1 : r4;
      r4 = H.EMPTY;
      if (r4 !== H.EMPTY) H.invalid('Repeated super call');
      r4 = "CipherNativeError";
      r1.name = r4;
      r1.reason = r3;
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F38204
  function make38204(env) {
    return H.capture(function fn38204(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = arg1;
      r1 = env.p;
      r8 = r1[1];
      r1 = globalThis;
      r3 = H.globalValue("Error");
      r0 = r2 instanceof r3;
      if (!(r0)) {
        r3 = H.globalValue("String");
        r0 = void 0;
        r5 = Reflect.apply(r3, r0, [r2]);
      } else {
        r5 = r2.message;
      }
      r3 = env.p.p;
      r2 = H.globalValue("HermesInternal");
      r4 = r2.concat;
      r2 = " rejected: ";
      r7 = "native ";
      r2 = Reflect.apply(r4, r7, [r8, r2, r5]);
      r0 = r3[15];
      if (!(r0)) {
        r0 = true;
        r3[15] = r0;
      }
      r2 = env;
      r2 = r2[0];
      r6 = r3[14];
      r4 = H.globalValue("HermesInternal");
      r5 = r4.concat;
      r4 = " rejected";
      r8 = Reflect.apply(r5, r7, [r8, r4]);
      r4 = void 0;
      if (!(typeof r6 === "function")) {
        r11 = "Trying to call a non-function";
        r4 = H.invalid(r11);
      }
      r3 = r3[31];
      r5 = H.proto(r3);
      r1 = H.globalValue("HermesInternal");
      r7 = r1.concat;
      r4 = "): ";
      r3 = "rejected";
      r1 = "native cipher unavailable (";
      r11 = Reflect.apply(r7, r1, [r3, r4, r8]);
      r4 = void 0;
      r12 = r4;
      r1 = Reflect.construct(r5, [r11], r6);
      r1 = H.isObject(r1) ? r1 : r4;
      r4 = H.EMPTY;
      if (r4 !== H.EMPTY) H.invalid('Repeated super call');
      r4 = "CipherNativeError";
      r1.name = r4;
      r1.reason = r3;
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  return make1229(void 0);
};
