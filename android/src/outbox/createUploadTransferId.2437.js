// Metro 2437 · createUploadTransferId
module.exports = function(H) {
  // F2438
  function make2438(env) {
    return H.capture(function module2437(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[14] = make16823(void 0);
      scope[15] = make16824(scope);
      scope[16] = make16825(scope);
      scope[17] = make16826(void 0);
      scope[18] = make16827(scope);
      scope[19] = make16828(scope);
      scope[20] = make16829(scope);
      scope[22] = make16830(scope);
      scope[24] = make16831(void 0);
      scope[25] = make16832(scope);
      scope[26] = make16833(scope);
      scope[27] = make16834(scope);
      scope[28] = make16835(scope);
      scope[29] = make16836(scope);
      scope[30] = make16837(scope);
      scope[31] = make16838(scope);
      scope[32] = make16839(scope);
      scope[33] = make16840(scope);
      scope[34] = make16841(scope);
      scope[35] = make16842(scope);
      scope[36] = make16843(scope);
      scope[37] = make16845(scope);
      scope[38] = make16846(scope);
      scope[39] = make16847(scope);
      scope[40] = make16849(scope);
      scope[41] = make16851(scope);
      scope[42] = make16853(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.createUploadTransferId = make16822(void 0);
      exports.discardUploadResume = make16852(scope);
      exports.forceJsUploadEngineForTest = make16821(scope);
      const global_Object2 = H.globalValue("Object");
      const get_defineProperty2 = global_Object2.defineProperty;
      const value2 = {enumerable: true, get: null};
      value2.get = make16855(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "localPathOf", value2]);
      exports.uploadBase64ToHost = make16844(scope);
      exports.uploadFailureText = make16854(scope);
      exports.uploadFileSliceToHost = make16848(scope);
      exports.uploadFileToHost = make16850(scope);
      const value3 = dependencies[1];
      const imported = metroRequire(value3);
      const get_default = imported.default;
      const value4 = dependencies[2];
      const imported2 = metroRequire(value4);
      const value5 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value5;
      const value6 = dependencies[1];
      const imported3 = metroRequire(value6);
      const get_default2 = imported3.default;
      const value7 = dependencies[3];
      const imported4 = metroRequire(value7);
      const value8 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value8;
      scope[4] = 262144;
      scope[5] = 2097152;
      scope[6] = 600;
      scope[7] = 2400;
      scope[8] = 3;
      scope[9] = 500;
      scope[10] = false;
      scope[11] = make16856(void 0);
      scope[12] = 4;
      scope[13] = 4194303;
      scope[21] = "upload-out-of-sync";
      scope[23] = 120;
      return void 0;
    }, env);
  }

  // F16821 · forceJsUploadEngineForTest
  function make16821(env) {
    return H.capture(function forceJsUploadEngineForTest(arg1) {
      const value = env[10];
      env[10] = arg1;
      return value;
    }, env);
  }

  // F16822 · createUploadTransferId
  function make16822(env) {
    return H.capture(function createUploadTransferId() {
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value = Reflect.apply(get_now, global_Date, []);
      const get_toString = value.toString;
      const value2 = Reflect.apply(get_toString, value, [36]);
      const global_Math = H.globalValue("Math");
      const get_random = global_Math.random;
      const value3 = Reflect.apply(get_random, global_Math, []);
      const get_toString2 = value3.toString;
      const value4 = Reflect.apply(get_toString2, value3, [36]);
      const get_slice = value4.slice;
      const value5 = Reflect.apply(get_slice, value4, [2, 12]);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "transfer-", [value2, "-", value5]);
    }, env);
  }

  // F16823 · alignTo3
  function make16823(env) {
    return H.capture(function alignTo3(arg1) {
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const value = arg1 % 3;
      const value2 = arg1 - value;
      return Reflect.apply(get_max, global_Math, [3, value2]);
    }, env);
  }

  // F16824 · readBlockBase64
  function make16824(env) {
    return H.capture(function readBlockBase64(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[16];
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

  // F16825 · _readBlockBase
  function make16825(env) {
    return H.capture(function _readBlockBase() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27291(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[16] = r2;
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

  // F16826 · sliceBase64
  function make16826(env) {
    return H.capture(function sliceBase64(arg1, arg2, arg3) {
      const value = arg2 / 3;
      const value2 = value * 4;
      const global_Math = H.globalValue("Math");
      const get_ceil = global_Math.ceil;
      const value3 = arg3 / 3;
      const value4 = Reflect.apply(get_ceil, global_Math, [value3]);
      const value5 = value4 * 4;
      const get_slice = arg1.slice;
      const value6 = value2 + value5;
      return Reflect.apply(get_slice, arg1, [value2, value6]);
    }, env);
  }

  // F16827 · nextChunkSize
  function make16827(env) {
    return H.capture(function nextChunkSize(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            r6 = arg2;
            r5 = globalThis;
            r8 = H.globalValue("Number");
            r7 = r8.isFinite;
            r7 = Reflect.apply(r7, r8, [r6]);
            if (!r7) { block = 182; continue; }
            r0 = 0;
            if (r6 <= r0) { block = 182; continue; }
            r7 = env;
            r3 = r7[7];
            if (r6 > r3) { block = 125; continue; }
            r2 = r7[6];
            if (!(r6 < r2)) { block = 69; continue; }
            r0 = 2;
            r1 = r6 * r0;
            if (r1 <= r3) { block = 71; continue; }
          case 69:
            return r4;
          case 71:
            r8 = arg4;
            r7 = H.globalValue("Math");
            r6 = r7.min;
            r0 = r4 * r0;
            r8 = Reflect.apply(r6, r7, [r8, r0]);
            r7 = H.globalValue("Math");
            r6 = r7.max;
            r1 = 3;
            r0 = r8 % r1;
            r0 = r8 - r0;
            r6 = Reflect.apply(r6, r7, [r1, r0]);
            return r6;
          case 125:
            r8 = arg3;
            r7 = H.globalValue("Math");
            r6 = r7.max;
            r0 = 2;
            r0 = r4 / r0;
            r7 = Reflect.apply(r6, r7, [r8, r0]);
            r6 = H.globalValue("Math");
            r5 = r6.max;
            r1 = 3;
            r0 = r7 % r1;
            r0 = r7 - r0;
            r5 = Reflect.apply(r5, r6, [r1, r0]);
            return r5;
          case 182:
            return r4;
        }
      }
    }, env);
  }

  // F16828 · sendChunk
  function make16828(env) {
    return H.capture(function sendChunk(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[20];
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

  // F16829 · _sendChunk
  function make16829(env) {
    return H.capture(function _sendChunk() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27292(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[20] = r2;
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

  // F16830 · restartableUpload
  function make16830(env) {
    return H.capture(function restartableUpload(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r4 = arg1;
      r6 = r3[0];
      r5 = r3[1];
      r5 = r5[6];
      r0 = void 0;
      r5 = Reflect.apply(r6, r0, [r5]);
      r5 = r5.ApiError;
      r0 = r4 instanceof r5;
      if (r0) {
        r6 = r4.code;
        r5 = "unknown-upload";
        r1 = r6 === r5;
        if (!(r1)) {
          r4 = r4.code;
          r3 = r3[21];
          r1 = r4 === r3;
        }
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F16831 · ensureImageExtension
  function make16831(env) {
    return H.capture(function ensureImageExtension(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = arg1;
      r3 = new RegExp("\\.[a-z0-9]+$", "i");
      r2 = r3.test;
      r1 = r0;
      if (!(r0)) {
        r1 = "";
      }
      r1 = Reflect.apply(r2, r3, [r1]);
      if (!(r1)) {
        r5 = arg2;
        r4 = ".png";
        r1 = "image/png";
        if (!(r5 === r1)) {
          r1 = ".webp";
          r2 = "image/webp";
          if (!(r5 === r2)) {
            r2 = ".jpg";
            r3 = "image/gif";
            if (!(!(r5 === r3))) {
              r2 = ".gif";
            }
            r1 = r2;
          }
          r4 = r1;
        }
        r3 = r0;
        if (!(r3)) {
          r3 = "image";
        }
        r1 = globalThis;
        r1 = H.globalValue("HermesInternal");
        r2 = r1.concat;
        r1 = "";
        r1 = Reflect.apply(r2, r1, [r3, r4]);
        return r1;
      }
      return r0;
    }, env);
  }

  // F16832 · fileReader
  function make16832(env) {
    return H.capture(function fileReader(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      const value = -1;
      scope[3] = value;
      scope[4] = value;
      scope[5] = "";
      const scope2 = H.scope(scope);
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make34198(scope2);
      const value4 = get_default(value3);
      scope2[0] = value4;
      return make34199(scope2);
    }, env);
  }

  // F16833 · retryDeps
  function make16833(env) {
    return H.capture(function retryDeps(arg1) {
      var r0, r1, r2, r3;
      r1 = H.scope(env);
      r2 = arg1;
      r1[0] = r2;
      r0 = {shouldStop: null, onWaiting: null, sleep: null, subscribeWake: null};
      r3 = r2.shouldStop;
      r0.shouldStop = r3;
      r2 = r2.onWaiting;
      r3 = void 0;
      if (r2) {
        r3 = make27293(r1);
      }
      r2 = env;
      r0.onWaiting = r3;
      r2 = r2[11];
      r0.sleep = r2;
      r1 = make27294(r1);
      r0.subscribeWake = r1;
      return r0;
    }, env);
  }

  // F16834 · uploadResumable
  function make16834(env) {
    return H.capture(function uploadResumable(arg1, arg2, arg3) {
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

  // F16835 · _uploadResumable
  function make16835(env) {
    return H.capture(function _uploadResumable() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27295(r4);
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

  // F16836 · finalizeUpload
  function make16836(env) {
    return H.capture(function finalizeUpload(arg1, arg2, arg3) {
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

  // F16837 · _finalizeUpload
  function make16837(env) {
    return H.capture(function _finalizeUpload() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27296(r4);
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

  // F16838 · uploadThroughNative
  function make16838(env) {
    return H.capture(function uploadThroughNative(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[32];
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

  // F16839 · _uploadThroughNative
  function make16839(env) {
    return H.capture(function _uploadThroughNative() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27297(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[32] = r2;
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

  // F16840 · uploadAcrossResume
  function make16840(env) {
    return H.capture(function uploadAcrossResume(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[34];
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

  // F16841 · _uploadAcrossResume
  function make16841(env) {
    return H.capture(function _uploadAcrossResume() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27298(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[34] = r2;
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

  // F16842 · sendResumable
  function make16842(env) {
    return H.capture(function sendResumable(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[36];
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

  // F16843 · _sendResumable
  function make16843(env) {
    return H.capture(function _sendResumable() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27299(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[36] = r2;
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

  // F16844 · uploadBase64ToHost
  function make16844(env) {
    return H.capture(function uploadBase64ToHost(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[37];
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

  // F16845 · _uploadBase64ToHost
  function make16845(env) {
    return H.capture(function _uploadBase64ToHost() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27300(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[37] = r2;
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

  // F16846 · stageImageBase64
  function make16846(env) {
    return H.capture(function stageImageBase64(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[39];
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

  // F16847 · _stageImageBase
  function make16847(env) {
    return H.capture(function _stageImageBase() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27301(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[39] = r2;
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

  // F16848 · uploadFileSliceToHost
  function make16848(env) {
    return H.capture(function uploadFileSliceToHost(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[40];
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

  // F16849 · _uploadFileSliceToHost
  function make16849(env) {
    return H.capture(function _uploadFileSliceToHost() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27302(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[40] = r2;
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

  // F16850 · uploadFileToHost
  function make16850(env) {
    return H.capture(function uploadFileToHost(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[41];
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

  // F16851 · _uploadFileToHost
  function make16851(env) {
    return H.capture(function _uploadFileToHost() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27303(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[41] = r2;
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

  // F16852 · discardUploadResume
  function make16852(env) {
    return H.capture(function discardUploadResume(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[42];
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

  // F16853 · _discardUploadResume
  function make16853(env) {
    return H.capture(function _discardUploadResume() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27304(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[42] = r2;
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

  // F16854 · uploadFailureText
  function make16854(env) {
    return H.capture(function uploadFailureText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r4 = arguments[1];
            r0 = void 0;
            if (!(r4 === r0)) { block = 35; continue; }
            r5 = r2[0];
            r3 = r2[1];
            r3 = r3[5];
            r3 = Reflect.apply(r5, r0, [r3]);
            r4 = r3.sourceErrorText;
          case 35:
            r3 = arg1;
            r5 = r2[0];
            r2 = r2[1];
            r6 = r2[5];
            r6 = Reflect.apply(r5, r0, [r6]);
            r6 = r6.LocalizedError;
            r1 = r3 instanceof r6;
            if (r1) { block = 109; continue; }
            r6 = globalThis;
            r6 = H.globalValue("Error");
            r1 = r3 instanceof r6;
            if (!r1) { block = 91; continue; }
            r6 = r3.message;
            if (r6) { block = 102; continue; }
          case 91:
            r6 = "err.upload.failed";
            r6 = Reflect.apply(r4, r0, [r6]);
            return r6;
          case 102:
            r6 = r3.message;
            return r6;
          case 109:
            r2 = r2[5];
            r2 = Reflect.apply(r5, r0, [r2]);
            r2 = r2.errMsg;
            r2 = Reflect.apply(r2, r0, [r3, r4]);
            return r2;
        }
      }
    }, env);
  }

  // F16855 · get
  function make16855(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.localPathOf;
    }, env);
  }

  // F16856 · sleep
  function make16856(env) {
    return H.capture(function sleep(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const global_Promise = H.globalValue("Promise");
      const value = make27305(scope);
      const value2 = Reflect.construct(global_Promise, [value]);
      return H.isObject(value2) ? value2 : void 0;
    }, env);
  }

  // F27291
  function make27291(env) {
    return H.capture(function fn27291(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[11] = 0;
      scope[12] = 0;
      scope[9] = 0;
      return H.generator(make34196(scope));
    }, env);
  }

  // F27292
  function make27292(env) {
    return H.capture(function fn27292(arg1, arg2, arg3, arg4) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[8] = 0;
      scope[9] = 0;
      scope[7] = 0;
      return H.generator(make34197(scope));
    }, env);
  }

  // F27293
  function make27293(env) {
    return H.capture(function fn27293(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r6 = r2[0];
      r5 = r6.onWaiting;
      r0 = null;
      r1 = r5 == r0;
      r0 = void 0;
      r2 = void 0;
      if (!(r1)) {
        r4 = arg1;
        r3 = globalThis;
        r7 = H.globalValue("Boolean");
        r3 = r6.wakeKey;
        r3 = Reflect.apply(r7, r0, [r3]);
        r2 = Reflect.apply(r5, r6, [r4, r3]);
      }
      return r2;
    }, env);
  }

  // F27294 · subscribeWake
  function make27294(env) {
    return H.capture(function subscribeWake(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env.p;
      r1 = H.scope(r2);
      r5 = arg1;
      r1[0] = r5;
      r6 = r2[0];
      r4 = r2[1];
      r2 = r4[7];
      r0 = void 0;
      r2 = Reflect.apply(r6, r0, [r2]);
      r3 = r2.subscribeNetworkChange;
      r2 = make34200(r1);
      r2 = Reflect.apply(r3, r0, [r2]);
      r1[1] = r2;
      r2 = env;
      r3 = r2[0];
      r2 = r3.wakeKey;
      if (!(r2)) {
        r2 = make34201(r0);
      } else {
        r4 = r4[8];
        r4 = Reflect.apply(r6, r0, [r4]);
        r4 = r4.registerUploadNudge;
        r3 = r3.wakeKey;
        r2 = Reflect.apply(r4, r0, [r3, r5]);
      }
      r1[2] = r2;
      r1 = make34202(r1);
      return r1;
    }, env);
  }

  // F27295
  function make27295(env) {
    return H.capture(function fn27295(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      return H.generator(make34203(scope));
    }, env);
  }

  // F27296
  function make27296(env) {
    return H.capture(function fn27296(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make34204(scope));
    }, env);
  }

  // F27297
  function make27297(env) {
    return H.capture(function fn27297(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      return H.generator(make34205(scope));
    }, env);
  }

  // F27298
  function make27298(env) {
    return H.capture(function fn27298(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[8] = 0;
      scope[9] = 0;
      scope[6] = 0;
      return H.generator(make34206(scope));
    }, env);
  }

  // F27299
  function make27299(env) {
    return H.capture(function fn27299(arg1, arg2, arg3, arg4, arg5) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[4] = arg5;
      scope[11] = 0;
      scope[12] = 0;
      scope[10] = 0;
      return H.generator(make34207(scope));
    }, env);
  }

  // F27300
  function make27300(env) {
    return H.capture(function fn27300(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = arguments[2];
      scope[2] = value;
      scope[8] = 0;
      scope[9] = 0;
      scope[7] = 0;
      const value2 = H.generator(make34208(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F27301
  function make27301(env) {
    return H.capture(function fn27301(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      return H.generator(make34209(scope));
    }, env);
  }

  // F27302
  function make27302(env) {
    return H.capture(function fn27302(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      const value = arguments[3];
      scope[3] = value;
      scope[9] = 0;
      scope[10] = 0;
      scope[8] = 0;
      const value2 = H.generator(make34210(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F27303
  function make27303(env) {
    return H.capture(function fn27303(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = arguments[2];
      scope[2] = value;
      scope[8] = 0;
      scope[9] = 0;
      scope[7] = 0;
      const value2 = H.generator(make34211(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F27304
  function make27304(env) {
    return H.capture(function fn27304(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make34212(scope));
    }, env);
  }

  // F27305
  function make27305(env) {
    return H.capture(function fn27305(arg1) {
      const global_setTimeout = H.globalValue("setTimeout");
      const value = env[0];
      global_setTimeout(arg1, value);
      return void 0;
    }, env);
  }

  // F34196 · ?anon_0_
  function make34196(env) {
    return H.capture(function fn34196(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[12];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1126; continue; }
              r0 = arg2;
              r3 = arg1;
              r20 = r2;
              r7 = 3;
              r5 = 1;
              r19 = 0;
              r18 = env.p;
              r17 = void 0;
              r16 = globalThis;
              r15 = "-";
              r14 = "/dsh-upload-";
              r13 = "";
              r12 = 5;
              r11 = "base64";
              r10 = 4;
              r9 = 6;
              r8 = 7;
              if (r20 === r7) { block = 1092; continue; }
            case 81:
              handler = 1057;
              r2 = r4;
              r1[12] = r4;
              r20 = r1[11];
              if (r19 === r20) { block = 840; continue; }
              if (r5 === r20) { block = 746; continue; }
              if (r4 === r20) { block = 704; continue; }
              if (r7 === r20) { block = 532; continue; }
              if (r10 === r20) { block = 315; continue; }
              if (r12 === r20) { block = 256; continue; }
              if (r9 === r20) { block = 197; continue; }
              if (r3 === r5) { block = 188; continue; }
              if (r3 === r4) { block = 169; continue; }
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r21 = r1[5];
              r20 = {value: null, done: true};
              r20.value = r21;
              return r20;
            case 169:
              handler = 1057;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 188:
              handler = 1057;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 197:
              handler = 1057;
              if (r3 === r5) { block = 247; continue; }
              if (r3 === r4) { block = 228; continue; }
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r21 = r1[3];
              r20 = {value: null, done: true};
              r20.value = r21;
              return r20;
            case 228:
              handler = 1057;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 247:
              handler = 1057;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 256:
              handler = 1057;
              if (r3 === r5) { block = 306; continue; }
              if (r3 === r4) { block = 287; continue; }
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r21 = r1[4];
              r20 = {value: null, done: true};
              r20.value = r21;
              return r20;
            case 287:
              handler = 1057;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 306:
              handler = 1057;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 315:
              handler = 1057;
              if (r3 === r5) { block = 523; continue; }
              r1[3] = r0;
              if (r3 === r4) { block = 440; continue; }
              r20 = r1[8];
              r20[1] = r0;
              r22 = r20[1];
              r21 = r13;
              if (!(typeof r22 === "string")) { block = 357; continue; }
              r21 = r20[1];
            case 357:
              handler = 1057;
              r1[5] = r21;
              r1[9] = r19;
              r21 = r1[7];
              r21 = r21[3];
              r21 = r21.default;
              r22 = r21.fs;
              r21 = r22.unlink;
              r20 = r20[0];
              r22 = Reflect.apply(r21, r22, [r20]);
              r21 = r22.catch;
              r20 = make37495(r17);
              r21 = Reflect.apply(r21, r22, [r20]);
              r1[11] = r8;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r20 = {value: null, done: false};
              r20.value = r21;
              return r20;
            case 440:
              handler = 1057;
              r1[9] = r19;
              r20 = r1[8];
              r21 = r1[7];
              r21 = r21[3];
              r21 = r21.default;
              r22 = r21.fs;
              r21 = r22.unlink;
              r20 = r20[0];
              r22 = Reflect.apply(r21, r22, [r20]);
              r21 = r22.catch;
              r20 = make37495(r17);
              r21 = Reflect.apply(r21, r22, [r20]);
              r1[11] = r9;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r20 = {value: null, done: false};
              r20.value = r21;
              return r20;
            case 523:
              handler = 1057;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 532:
              handler = 1057;
              if (r3 === r5) { block = 695; continue; }
              r1[4] = r0;
              if (r3 === r4) { block = 612; continue; }
              r20 = r1[8];
              r21 = r1[7];
              r21 = r21[3];
              r21 = r21.default;
              r22 = r21.fs;
              r21 = r22.readFile;
              r20 = r20[0];
              r21 = Reflect.apply(r21, r22, [r20, r11]);
              r1[11] = r10;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r20 = {value: null, done: false};
              r20.value = r21;
              return r20;
            case 612:
              handler = 1057;
              r1[9] = r19;
              r20 = r1[8];
              r21 = r1[7];
              r21 = r21[3];
              r21 = r21.default;
              r22 = r21.fs;
              r21 = r22.unlink;
              r20 = r20[0];
              r22 = Reflect.apply(r21, r22, [r20]);
              r21 = r22.catch;
              r20 = make37495(r17);
              r21 = Reflect.apply(r21, r22, [r20]);
              r1[11] = r12;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r20 = {value: null, done: false};
              r20.value = r21;
              return r20;
            case 695:
              handler = 1057;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 704:
              handler = 1057;
              if (r3 === r5) { block = 737; continue; }
              if (r3 === r4) { block = 718; continue; }
              r20 = r1[6];
              throw r20;
            case 718:
              handler = 1057;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 737:
              handler = 1057;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 746:
              handler = 1057;
              r20 = r1[8];
              r21 = r1[7];
              r22 = r1[10];
              r6 = r22;
              r1[6] = r22;
              r1[9] = r19;
              r21 = r21[3];
              r21 = r21.default;
              r22 = r21.fs;
              r21 = r22.unlink;
              r20 = r20[0];
              r22 = Reflect.apply(r21, r22, [r20]);
              r21 = r22.catch;
              r20 = make37495(r17);
              r21 = Reflect.apply(r21, r22, [r20]);
              r1[11] = r4;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r20 = {value: null, done: false};
              r20.value = r21;
              return r20;
            case 840:
              handler = 1057;
              if (r3 === r5) { block = 1048; continue; }
              if (r3 === r4) { block = 1029; continue; }
              r1[7] = r18;
              r20 = H.scope(null);
              r1[8] = r20;
              r25 = r1[0];
              r24 = r1[1];
              r23 = r1[2];
              r20[0] = r17;
              r20[1] = r17;
              r21 = r18[3];
              r21 = r21.default;
              r21 = r21.fs;
              r21 = r21.dirs;
              r31 = r21.CacheDir;
              r22 = H.globalValue("Date");
              r21 = r22.now;
              r29 = Reflect.apply(r21, r22, []);
              r21 = H.globalValue("HermesInternal");
              r21 = r21.concat;
              r32 = r13;
              r30 = r14;
              r28 = r15;
              r27 = r24;
              r22 = Reflect.apply(r21, r32, [r31, r30, r29, r28, r27]);
              r20[0] = r22;
              r1[9] = r5;
              r20 = r18[3];
              r20 = r20.default;
              r21 = r20.fs;
              r20 = r21.slice;
              r32 = r21;
              r31 = r25;
              r30 = r22;
              r29 = r24;
              r28 = r23;
              r21 = Reflect.apply(r20, r32, [r31, r30, r29, r28]);
              r1[11] = r7;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r20 = {value: null, done: false};
              r20.value = r21;
              return r20;
            case 1029:
              handler = 1057;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 1048:
              handler = 1057;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 1057:
              handler = -1;
              r20 = caught;
              r6 = r20;
              r1[10] = r20;
              r20 = r1[9];
              if (r19 === r20) { block = 1083; continue; }
              r1[11] = r5;
              block = 81; continue;
            case 1083:
              handler = -1;
              r2 = r7;
              r1[12] = r7;
              throw r6;
            case 1092:
              handler = -1;
              if (r3 === r5) { block = 1124; continue; }
              if (r3 === r4) { block = 1112; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1112:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1124:
              handler = -1;
              throw r0;
            case 1126:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[12] = r0;
              r31 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r31);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34197 · ?anon_0_
  function make34197(env) {
    return H.capture(function fn34197(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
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
              if (r0 === r4) { block = 686; continue; }
              r0 = arg2;
              r3 = arg1;
              r13 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = void 0;
              r10 = "err.upload.chunkFailed";
              r9 = globalThis;
              r8 = env.p;
              if (r13 === r7) { block = 652; continue; }
            case 55:
              handler = 617;
              r2 = r4;
              r1[9] = r4;
              r13 = r1[8];
              if (r12 === r13) { block = 369; continue; }
              if (r5 === r13) { block = 183; continue; }
              if (r4 === r13) { block = 120; continue; }
              if (r3 === r5) { block = 111; continue; }
              if (!(r3 === r4)) { block = 275; continue; }
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 111:
              handler = 617;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 120:
              handler = 617;
              if (r3 === r5) { block = 174; continue; }
              if (r3 === r4) { block = 151; continue; }
              r1[7] = r12;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 151:
              handler = 617;
              r1[7] = r12;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 174:
              handler = 617;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 183:
              handler = 617;
              r13 = r1[4];
              r14 = r1[5];
              r15 = r1[6];
              r6 = r15;
              r1[7] = r12;
              r13[6] = r15;
              r15 = r13[6];
              r13[4] = r15;
              r15 = r14[0];
              r14 = r14[1];
              r14 = r14[4];
              r14 = Reflect.apply(r15, r11, [r14]);
              r14 = r14.retryableUploadError;
              r13 = r13[6];
              r13 = Reflect.apply(r14, r11, [r13]);
              r15 = r1[4];
              if (r13) { block = 259; continue; }
              r13 = r15[6];
              throw r13;
            case 259:
              handler = 617;
              r17 = r1[5];
              r14 = r15[5];
              r13 = r17[8];
              if (r14 < r13) { block = 321; continue; }
            case 275:
              handler = 617;
              r13 = r1[4];
              r14 = r13[5];
              r14 = r14 + r5;
              r13[5] = r14;
              r14 = r1[5];
              r18 = r13[5];
              r16 = r14[8];
              r14 = r13;
              r13 = r14;
              if (r18 <= r16) { block = 529; continue; }
              block = 455; continue;
            case 321:
              handler = 617;
              r16 = r17[11];
              r17 = r17[9];
              r15 = r15[5];
              r15 = r17 * r15;
              r16 = Reflect.apply(r16, r11, [r15]);
              r1[8] = r7;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 369:
              handler = 617;
              if (r3 === r5) { block = 608; continue; }
              if (r3 === r4) { block = 589; continue; }
              r1[5] = r8;
              r17 = H.scope(null);
              r1[4] = r17;
              r15 = r1[0];
              r17[0] = r15;
              r15 = r1[1];
              r17[1] = r15;
              r15 = r1[2];
              r17[2] = r15;
              r15 = r1[3];
              r17[3] = r15;
              r17[4] = r11;
              r17[5] = r5;
              r16 = r17[5];
              r15 = r8[8];
              r14 = r17;
              r13 = r14;
              if (r16 <= r15) { block = 529; continue; }
            case 455:
              handler = 617;
              r15 = r14[4];
              r14 = H.globalValue("Error");
              r14 = r15 instanceof r14;
              if (r14) { block = 519; continue; }
              r14 = r1[5];
              r15 = r14[0];
              r14 = r14[1];
              r14 = r14[5];
              r14 = Reflect.apply(r15, r11, [r14]);
              r14 = r14.LocalizedError;
              r15 = void 0;
              r22 = r15;
              r21 = r10;
              r14 = Reflect.construct(r14, [r21]);
              r14 = H.isObject(r14) ? r14 : r15;
              block = 527; continue;
            case 519:
              handler = 617;
              r15 = r1[4];
              r14 = r15[4];
            case 527:
              handler = 617;
              throw r14;
            case 529:
              handler = 617;
              r1[7] = r5;
              r17 = r13[0];
              r16 = r17.uploadChunk;
              r15 = r13[1];
              r14 = r13[2];
              r13 = r13[3];
              r14 = Reflect.apply(r16, r17, [r15, r14, r13]);
              r1[8] = r4;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 589:
              handler = 617;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 608:
              handler = 617;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 617:
              handler = -1;
              r13 = caught;
              r6 = r13;
              r1[6] = r13;
              r13 = r1[7];
              if (r12 === r13) { block = 643; continue; }
              r1[8] = r5;
              block = 55; continue;
            case 643:
              handler = -1;
              r2 = r7;
              r1[9] = r7;
              throw r6;
            case 652:
              handler = -1;
              if (r3 === r5) { block = 684; continue; }
              if (r3 === r4) { block = 672; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 672:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 684:
              handler = -1;
              throw r0;
            case 686:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
              r21 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r21);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34198
  function make34198(env) {
    return H.capture(function fn34198(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make37496(scope));
    }, env);
  }

  // F34199
  function make34199(env) {
    return H.capture(function fn34199(arg1, arg2) {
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

  // F34200
  function make34200(env) {
    return H.capture(function fn34200(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = "restored";
      r1 = arg1;
      if (!(!(r1 === r2))) {
        r1 = env.p;
        r2 = r1[0];
        r1 = r1[1];
        r1 = r1[7];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
        r1 = r1.isRecentFlapRestore;
        r1 = Reflect.apply(r1, r0, []);
        if (!(r1)) {
          r1 = env;
          r1 = r1[0];
          r1 = Reflect.apply(r1, r0, []);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F34201
  function make34201(env) {
    return H.capture(function fn34201() {
      return void 0;
    }, env);
  }

  // F34202
  function make34202(env) {
    return H.capture(function fn34202() {
      const value = env[1];
      value();
      const value2 = env[2];
      value2();
      return void 0;
    }, env);
  }

  // F34203 · ?anon_0_
  function make34203(env) {
    return H.capture(function fn34203(arg1, arg2, arg3) {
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
              r0 = r1[8];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 911; continue; }
              r0 = arg2;
              r3 = arg1;
              r18 = r2;
              r7 = 3;
              r5 = 1;
              r17 = 0;
              r16 = void 0;
              r15 = "user";
              r14 = "err.upload.failed";
              r13 = env.p;
              r12 = globalThis;
              r11 = false;
              r10 = 5;
              r9 = true;
              r8 = 4;
              if (r18 === r7) { block = 877; continue; }
            case 69:
              handler = 842;
              r2 = r4;
              r1[8] = r4;
              r18 = r1[7];
              if (r17 === r18) { block = 507; continue; }
              if (r5 === r18) { block = 438; continue; }
              if (r4 === r18) { block = 344; continue; }
              if (r7 === r18) { block = 246; continue; }
              if (r8 === r18) { block = 175; continue; }
              if (r3 === r5) { block = 166; continue; }
              if (r3 === r4) { block = 147; continue; }
              r18 = r1[3];
              r19 = r18[4];
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r19;
              return r18;
            case 147:
              handler = 842;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 166:
              handler = 842;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 175:
              handler = 842;
              if (r3 === r5) { block = 237; continue; }
              if (r3 === r4) { block = 214; continue; }
              r18 = r1[3];
              r19 = r18[3];
              r1[6] = r17;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r19;
              return r18;
            case 214:
              handler = 842;
              r1[6] = r17;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 237:
              handler = 842;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 246:
              handler = 842;
              if (r3 === r5) { block = 335; continue; }
              if (r3 === r4) { block = 312; continue; }
              r18 = r1[3];
              r19 = r1[4];
              r18[3] = r0;
              r20 = r19[29];
              r19 = r18[3];
              r18 = r18[2];
              r19 = Reflect.apply(r20, r16, [r19, r18, r9]);
              r1[7] = r8;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 312:
              handler = 842;
              r1[6] = r17;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 335:
              handler = 842;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 344:
              handler = 842;
              if (r3 === r5) { block = 429; continue; }
              if (r3 === r4) { block = 410; continue; }
              r18 = r1[3];
              r19 = r1[4];
              r18[4] = r0;
              r20 = r19[29];
              r19 = r18[4];
              r18 = r18[2];
              r19 = Reflect.apply(r20, r16, [r19, r18, r11]);
              r1[7] = r10;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 410:
              handler = 842;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 429:
              handler = 842;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 438:
              handler = 842;
              r19 = r1[3];
              r18 = r1[4];
              r20 = r1[5];
              r6 = r20;
              r1[6] = r17;
              r19[5] = r20;
              r19 = r19[5];
              r20 = r18[0];
              r18 = r18[1];
              r18 = r18[4];
              r18 = Reflect.apply(r20, r16, [r18]);
              r18 = r18.UploadCancelledError;
              r19 = r19 instanceof r18;
              r18 = r1[3];
              r18 = r18[5];
              if (r19) { block = 505; continue; }
              throw r18;
            case 505:
              handler = 842;
              throw r18;
            case 507:
              handler = 842;
              if (r3 === r5) { block = 833; continue; }
              if (r3 === r4) { block = 814; continue; }
              r1[4] = r13;
              r18 = H.scope(r13);
              r1[3] = r18;
              r19 = r1[0];
              r18[0] = r19;
              r20 = r1[1];
              r18[1] = r20;
              r21 = r1[2];
              r18[2] = r21;
              r18[3] = r16;
              r18[4] = r16;
              r20 = H.globalValue("Boolean");
              r19 = r19.nativeUpload;
              r19 = Reflect.apply(r20, r16, [r19]);
              if (!r19) { block = 615; continue; }
              r22 = r13[0];
              r20 = r13[1];
              r20 = r20[9];
              r20 = Reflect.apply(r22, r16, [r20]);
              r20 = r20.canNativeUpload;
              r19 = Reflect.apply(r20, r16, []);
            case 615:
              handler = 842;
              if (r19) { block = 668; continue; }
              r20 = r13[10];
              if (r20) { block = 668; continue; }
              r22 = r13[0];
              r20 = r13[1];
              r20 = r20[4];
              r20 = Reflect.apply(r22, r16, [r20]);
              r20 = r20.UploadTerminalError;
              r22 = void 0;
              r26 = r22;
              r25 = r14;
              r20 = Reflect.construct(r20, [r25]);
              r20 = H.isObject(r20) ? r20 : r22;
              throw r20;
            case 668:
              handler = 842;
              if (!r19) { block = 744; continue; }
              r19 = r13[10];
              if (r19) { block = 744; continue; }
              r1[6] = r5;
              r20 = r13[0];
              r19 = r13[1];
              r19 = r19[10];
              r19 = Reflect.apply(r20, r16, [r19]);
              r20 = r19.withTransferPermit;
              r19 = make37497(r18);
              r20 = Reflect.apply(r20, r16, [r15, r16, r19]);
              r1[7] = r7;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r19 = {value: null, done: false};
              r19.value = r20;
              return r19;
            case 744:
              handler = 842;
              r20 = r13[0];
              r19 = r13[1];
              r19 = r19[4];
              r19 = Reflect.apply(r20, r16, [r19]);
              r20 = r19.runUploadWithRetry;
              r19 = r13[26];
              r19 = Reflect.apply(r19, r16, [r21]);
              r18 = make37498(r18);
              r19 = Reflect.apply(r20, r16, [r18, r19]);
              r1[7] = r4;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 814:
              handler = 842;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 833:
              handler = 842;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 842:
              handler = -1;
              r18 = caught;
              r6 = r18;
              r1[5] = r18;
              r18 = r1[6];
              if (r17 === r18) { block = 868; continue; }
              r1[7] = r5;
              block = 69; continue;
            case 868:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 877:
              handler = -1;
              if (r3 === r5) { block = 909; continue; }
              if (r3 === r4) { block = 897; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 897:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 909:
              handler = -1;
              throw r0;
            case 911:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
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

  // F34204 · ?anon_0_
  function make34204(env) {
    return H.capture(function fn34204(arg1, arg2, arg3) {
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
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 748; continue; }
              r0 = arg2;
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r15 = 0;
              r14 = void 0;
              r13 = 4;
              r12 = true;
              r11 = "";
              r10 = env.p;
              r9 = false;
              r8 = r0 !== r9;
              if (r6 === r7) { block = 714; continue; }
            case 64:
              handler = 686;
              r2 = r4;
              r1[7] = r4;
              r6 = r1[6];
              if (r15 === r6) { block = 278; continue; }
              if (r5 === r6) { block = 264; continue; }
              if (r4 === r6) { block = 207; continue; }
              if (r7 === r6) { block = 152; continue; }
              if (r3 === r5) { block = 143; continue; }
              if (r3 === r4) { block = 124; continue; }
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 124:
              handler = 686;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 143:
              handler = 686;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 152:
              handler = 686;
              if (r3 === r5) { block = 198; continue; }
              if (r3 === r4) { block = 179; continue; }
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 179:
              handler = 686;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 198:
              handler = 686;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 207:
              handler = 686;
              if (r3 === r5) { block = 255; continue; }
              if (r3 === r4) { block = 232; continue; }
              r6 = r1[3];
              r6[2] = r8;
              r1[5] = r15;
              block = 399; continue;
            case 232:
              handler = 686;
              r1[5] = r15;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 255:
              handler = 686;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 264:
              handler = 686;
              r6 = r1[3];
              r1[5] = r15;
              r6[2] = r9;
              block = 399; continue;
            case 278:
              handler = 686;
              if (r3 === r5) { block = 677; continue; }
              if (r3 === r4) { block = 658; continue; }
              r1[4] = r10;
              r6 = H.scope(null);
              r1[3] = r6;
              r18 = r1[0];
              r6[0] = r18;
              r17 = r1[1];
              r16 = r1[2];
              r6[1] = r16;
              r6[2] = r14;
              r16 = {name: null, path: null, bytes: null, resumeKey: null};
              r19 = r18.name;
              r16.name = r19;
              r19 = r18.path;
              if (r19) { block = 360; continue; }
              r19 = r11;
            case 360:
              handler = 686;
              r16.path = r19;
              r19 = r18.bytes;
              r16.bytes = r19;
              r18 = r18.resumeKey;
              r16.resumeKey = r18;
              r6[2] = r12;
              r6 = r17.onCompleted;
              if (r6) { block = 616; continue; }
            case 399:
              handler = 686;
              r6 = r1[3];
              r18 = r6[2];
              if (r18) { block = 429; continue; }
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r18 = {value: void 0, done: true};
              return r18;
            case 429:
              handler = 686;
              r6 = r6[1];
              if (!r6) { block = 470; continue; }
              r6 = r1[4];
              r18 = r6[0];
              r6 = r6[1];
              r6 = r6[9];
              r6 = Reflect.apply(r18, r14, [r6]);
              r6 = r6.canAcknowledgeNativeUploadResume;
              r6 = Reflect.apply(r6, r14, []);
              if (r6) { block = 543; continue; }
            case 470:
              handler = 686;
              r6 = r1[3];
              r18 = r1[4];
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[11];
              r18 = Reflect.apply(r19, r14, [r18]);
              r18 = r18.forgetUploadResume;
              r6 = r6[0];
              r6 = r6.resumeKey;
              r18 = Reflect.apply(r18, r14, [r6]);
              r1[6] = r13;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r18;
              return r6;
            case 543:
              handler = 686;
              r6 = r1[3];
              r18 = r1[4];
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[9];
              r18 = Reflect.apply(r19, r14, [r18]);
              r18 = r18.acknowledgeNativeUploadResume;
              r6 = r6[0];
              r6 = r6.resumeKey;
              r18 = Reflect.apply(r18, r14, [r6]);
              r1[6] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r18;
              return r6;
            case 616:
              handler = 686;
              r1[5] = r5;
              r6 = r17.onCompleted;
              r16 = Reflect.apply(r6, r17, [r16]);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r16;
              return r6;
            case 658:
              handler = 686;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 677:
              handler = 686;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 686:
              handler = -1;
              r6 = caught;
              r16 = r1[5];
              if (r15 === r16) { block = 705; continue; }
              r1[6] = r5;
              block = 64; continue;
            case 705:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 714:
              handler = -1;
              if (r3 === r5) { block = 746; continue; }
              if (r3 === r4) { block = 734; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 734:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 746:
              handler = -1;
              throw r0;
            case 748:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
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

  // F34205 · ?anon_0_
  function make34205(env) {
    return H.capture(function fn34205(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35;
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
              if (r0 === r4) { block = 1285; continue; }
              r0 = arg2;
              r3 = arg1;
              r19 = r2;
              r7 = 3;
              r5 = 1;
              r18 = 0;
              r17 = void 0;
              r16 = false;
              r15 = "err.upload.failed";
              r14 = env.p;
              r13 = true;
              r12 = null;
              r11 = globalThis;
              r10 = " / local ";
              r9 = "upload byte mismatch: host ";
              r8 = "err.raw";
              if (r19 === r7) { block = 1251; continue; }
            case 77:
              handler = 1203;
              r2 = r4;
              r1[8] = r4;
              r19 = r1[7];
              if (r18 === r19) { block = 605; continue; }
              if (r5 === r19) { block = 572; continue; }
              if (r4 === r19) { block = 464; continue; }
              if (r3 === r5) { block = 455; continue; }
              if (r3 === r4) { block = 412; continue; }
              r19 = r1[3];
              r19[6] = r0;
              r20 = r19[6];
              r20 = r20.bytes;
              r19 = r19[0];
              r19 = r19.total;
              if (!(r20 === r19)) { block = 312; continue; }
              r19 = r1[3];
              r21 = r1[4];
              r20 = {uploadId: null, name: null, bytes: null, path: null, resumeKey: null};
              r22 = r19[6];
              r22 = r22.uploadId;
              r20.uploadId = r22;
              r22 = r19[6];
              r22 = r22.name;
              r20.name = r22;
              r22 = r19[6];
              r22 = r22.bytes;
              r20.bytes = r22;
              r22 = r19[6];
              r22 = r22.path;
              r20.path = r22;
              r22 = r21[0];
              r21 = r21[1];
              r21 = r21[12];
              r21 = Reflect.apply(r22, r17, [r21]);
              r21 = r21.uploadResumeKey;
              r19 = r19[0];
              r19 = r19.identity;
              r19 = Reflect.apply(r21, r17, [r19]);
              r20.resumeKey = r19;
              r1[6] = r18;
              r19 = r1[3];
              r21 = r19[5];
              r21 = Reflect.apply(r21, r17, []);
              r19 = r19[4];
              r19 = Reflect.apply(r19, r17, []);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r20;
              return r19;
            case 312:
              handler = 1203;
              r20 = r1[3];
              r19 = r1[4];
              r21 = r19[0];
              r19 = r19[1];
              r19 = r19[4];
              r19 = Reflect.apply(r21, r17, [r19]);
              r21 = r19.UploadTerminalError;
              r19 = {message: null};
              r22 = r20[6];
              r23 = r22.bytes;
              r20 = r20[0];
              r22 = r20.total;
              r20 = H.globalValue("HermesInternal");
              r20 = r20.concat;
              r20 = Reflect.apply(r20, r9, [r23, r10, r22]);
              r19.message = r20;
              r20 = void 0;
              r28 = r20;
              r27 = r8;
              r26 = r19;
              r19 = Reflect.construct(r21, [r27, r26]);
              r19 = H.isObject(r19) ? r19 : r20;
              throw r19;
            case 412:
              handler = 1203;
              r1[6] = r18;
              r19 = r1[3];
              r20 = r19[5];
              r20 = Reflect.apply(r20, r17, []);
              r19 = r19[4];
              r19 = Reflect.apply(r19, r17, []);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 455:
              handler = 1203;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 464:
              handler = 1203;
              r20 = r1[3];
              r19 = r1[4];
              r21 = r1[5];
              r6 = r21;
              r1[6] = r5;
              r20[7] = r21;
              r20 = r20[7];
              r21 = r19[0];
              r19 = r19[1];
              r19 = r19[4];
              r19 = Reflect.apply(r21, r17, [r19]);
              r19 = r19.UploadCancelledError;
              r19 = r20 instanceof r19;
              if (!r19) { block = 562; continue; }
              r19 = r1[3];
              r20 = r19[3];
              if (!r20) { block = 562; continue; }
              r21 = r19[1];
              r20 = r21.shouldStop;
              r22 = r20 == r12;
              r19 = void 0;
              if (r22) { block = 555; continue; }
              r19 = Reflect.apply(r20, r21, []);
            case 555:
              handler = 1203;
              if (!(r19 === r13)) { block = 856; continue; }
            case 562:
              handler = 1203;
              r19 = r1[3];
              r19 = r19[7];
              throw r19;
            case 572:
              handler = 1203;
              r20 = r1[3];
              r19 = r1[5];
              r6 = r19;
              r1[6] = r18;
              r21 = r20[5];
              r21 = Reflect.apply(r21, r17, []);
              r20 = r20[4];
              r20 = Reflect.apply(r20, r17, []);
              throw r19;
            case 605:
              handler = 1203;
              if (r3 === r5) { block = 1194; continue; }
              if (r3 === r4) { block = 1175; continue; }
              r1[4] = r14;
              r20 = H.scope(null);
              r1[3] = r20;
              r24 = r1[0];
              r19 = r1[1];
              r20[0] = r19;
              r21 = r1[2];
              r20[1] = r21;
              r20[2] = r17;
              r20[3] = r17;
              r20[4] = r17;
              r20[5] = r17;
              r20[6] = r17;
              r22 = r24.nativeUpload;
              r19 = void 0;
              if (!r22) { block = 701; continue; }
              r23 = r24.nativeUpload;
              r22 = r23.bind;
              r19 = Reflect.apply(r22, r23, [r24]);
            case 701:
              handler = 1203;
              r20[2] = r19;
              if (r19) { block = 751; continue; }
              r22 = r14[0];
              r19 = r14[1];
              r19 = r19[4];
              r19 = Reflect.apply(r22, r17, [r19]);
              r19 = r19.UploadTerminalError;
              r22 = void 0;
              r28 = r22;
              r27 = r15;
              r19 = Reflect.construct(r19, [r27]);
              r19 = H.isObject(r19) ? r19 : r22;
              throw r19;
            case 751:
              handler = 1203;
              r20[3] = r16;
              r19 = r21.wakeKey;
              if (r19) { block = 771; continue; }
              r19 = make37500(r17);
              block = 811; continue;
            case 771:
              handler = 1203;
              r23 = r14[0];
              r22 = r14[1];
              r22 = r22[8];
              r22 = Reflect.apply(r23, r17, [r22]);
              r23 = r22.registerUploadNudge;
              r22 = r21.wakeKey;
              r21 = make37499(r20);
              r19 = Reflect.apply(r23, r17, [r22, r21]);
            case 811:
              handler = 1203;
              r20[4] = r19;
              r21 = r14[0];
              r19 = r14[1];
              r19 = r19[7];
              r19 = Reflect.apply(r21, r17, [r19]);
              r21 = r19.subscribeNetworkChange;
              r19 = make37501(r20);
              r19 = Reflect.apply(r21, r17, [r19]);
              r20[5] = r19;
              r1[6] = r5;
            case 856:
              handler = 1203;
              r19 = r1[3];
              r19[3] = r16;
              r22 = r1[4];
              r1[6] = r4;
              r21 = r19[2];
              r20 = {requestId: null, name: null, bytes: null, path: null, resumeKey: null, retainCompletion: true, dest: null};
              r24 = r22[0];
              r23 = r22[1];
              r23 = r23[9];
              r23 = Reflect.apply(r24, r17, [r23]);
              r23 = r23.newNativeUploadRequestId;
              r23 = Reflect.apply(r23, r17, []);
              r20.requestId = r23;
              r23 = r19[0];
              r23 = r23.name;
              r20.name = r23;
              r23 = r19[0];
              r23 = r23.total;
              r20.bytes = r23;
              r23 = r19[0];
              r23 = r23.identity;
              r23 = r23.path;
              r20.path = r23;
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[12];
              r22 = Reflect.apply(r23, r17, [r22]);
              r23 = r22.uploadResumeKey;
              r22 = r19[0];
              r22 = r22.identity;
              r22 = Reflect.apply(r23, r17, [r22]);
              r20.resumeKey = r22;
              r22 = r19[1];
              r22 = r22.dest;
              r20.dest = r22;
              r19 = r19[1];
              r19 = r19.onProgress;
              if (r19) { block = 1035; continue; }
              r23 = {};
              block = 1062; continue;
            case 1035:
              handler = 1203;
              r22 = r1[3];
              r19 = {onProgress: null};
              r22 = r22[1];
              r22 = r22.onProgress;
              r19.onProgress = r22;
              r23 = r19;
            case 1062:
              handler = 1203;
              r19 = {};
              r22 = r1[3];
              r27 = r19;
              r26 = r23;
              r23 = H.spread(r27, r26);
              r22 = r22[1];
              r22 = r22.onWaiting;
              if (r22) { block = 1095; continue; }
              r23 = {};
              block = 1117; continue;
            case 1095:
              handler = 1203;
              r24 = r1[3];
              r22 = {onWaiting: null};
              r24 = make37502(r24);
              r22.onWaiting = r24;
              r23 = r22;
            case 1117:
              handler = 1203;
              r22 = r1[3];
              r27 = r19;
              r26 = r23;
              r23 = H.spread(r27, r26);
              r22 = make37503(r22);
              H.own(r19, "shouldStop", r22);
              r20 = Reflect.apply(r21, r17, [r20, r19]);
              r1[7] = r7;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r19 = {value: null, done: false};
              r19.value = r20;
              return r19;
            case 1175:
              handler = 1203;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 1194:
              handler = 1203;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 1203:
              handler = -1;
              r19 = caught;
              r6 = r19;
              r1[5] = r19;
              r19 = r1[6];
              if (r18 === r19) { block = 1242; continue; }
              if (r5 === r19) { block = 1233; continue; }
              r1[7] = r4;
              block = 77; continue;
            case 1233:
              handler = -1;
              r1[7] = r5;
              block = 77; continue;
            case 1242:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 1251:
              handler = -1;
              if (r3 === r5) { block = 1283; continue; }
              if (r3 === r4) { block = 1271; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1271:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1283:
              handler = -1;
              throw r0;
            case 1285:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
              r27 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r27);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34206 · ?anon_0_
  function make34206(env) {
    return H.capture(function fn34206(arg1, arg2, arg3) {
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
              r0 = r1[9];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 941; continue; }
              r0 = arg2;
              r3 = arg1;
              r14 = r2;
              r7 = 3;
              r13 = 0;
              r12 = env.p;
              r11 = void 0;
              r5 = 1;
              r10 = globalThis;
              r9 = 4;
              if (r14 === r7) { block = 907; continue; }
            case 54:
              handler = 872;
              r2 = r4;
              r1[9] = r4;
              r14 = r1[8];
              if (r13 === r14) { block = 664; continue; }
              if (r5 === r14) { block = 356; continue; }
              if (r4 === r14) { block = 244; continue; }
              if (r7 === r14) { block = 181; continue; }
              if (r3 === r5) { block = 172; continue; }
              if (r3 === r4) { block = 153; continue; }
              r14 = r1[4];
              r15 = r1[5];
              r18 = r15[35];
              r24 = r14[0];
              r23 = r14[1];
              r22 = r14[2];
              r21 = r14[3];
              r25 = void 0;
              r20 = null;
              r15 = Reflect.apply(r18, r25, [r24, r23, r22, r21, r20]);
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r15;
              return r14;
            case 153:
              handler = 872;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 172:
              handler = 872;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 181:
              handler = 872;
              if (r3 === r5) { block = 235; continue; }
              if (r3 === r4) { block = 212; continue; }
              r1[6] = r13;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 212:
              handler = 872;
              r1[6] = r13;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 235:
              handler = 872;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 244:
              handler = 872;
              r14 = r1[4];
              r15 = r1[5];
              r16 = r1[7];
              r6 = r16;
              r1[6] = r13;
              r14[5] = r16;
              r15 = r15[22];
              r14 = r14[5];
              r15 = Reflect.apply(r15, r11, [r14]);
              r14 = r1[4];
              if (r15) { block = 293; continue; }
              r15 = r14[5];
              throw r15;
            case 293:
              handler = 872;
              r15 = r1[5];
              r16 = r15[0];
              r15 = r15[1];
              r15 = r15[11];
              r15 = Reflect.apply(r16, r11, [r15]);
              r15 = r15.forgetUploadResume;
              r14 = r14[3];
              r15 = Reflect.apply(r15, r11, [r14]);
              r1[8] = r9;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 356:
              handler = 872;
              if (r3 === r5) { block = 655; continue; }
              if (r3 === r4) { block = 636; continue; }
              r17 = r1[3];
              r14 = r1[4];
              r16 = {key: null, total: null};
              r15 = r14[3];
              r16.key = r15;
              r15 = r14[1];
              r15 = r15.total;
              r16.total = r15;
              r18 = H.globalValue("Date");
              r15 = r18.now;
              r15 = Reflect.apply(r15, r18, []);
              r15 = Reflect.apply(r17, r11, [r0, r16, r15]);
              r14[4] = r15;
              r14 = r14[4];
              if (!r14) { block = 455; continue; }
              r14 = r1[4];
              r14 = r14[4];
              r14 = r14.completed;
              if (r14) { block = 524; continue; }
            case 455:
              handler = 872;
              r14 = r1[4];
              r15 = r1[5];
              r1[6] = r5;
              r19 = r15[35];
              r24 = r14[0];
              r23 = r14[1];
              r22 = r14[2];
              r21 = r14[3];
              r20 = r14[4];
              r25 = void 0;
              r15 = Reflect.apply(r19, r25, [r24, r23, r22, r21, r20]);
              r1[8] = r7;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 524:
              handler = 872;
              r14 = r1[4];
              r15 = {uploadId: null, name: null, bytes: null, path: null, resumeKey: null};
              r16 = r14[4];
              r16 = r16.uploadId;
              r15.uploadId = r16;
              r16 = r14[4];
              r16 = r16.completed;
              r16 = r16.name;
              r15.name = r16;
              r16 = r14[4];
              r16 = r16.completed;
              r16 = r16.bytes;
              r15.bytes = r16;
              r16 = r14[4];
              r16 = r16.completed;
              r16 = r16.path;
              r15.path = r16;
              r14 = r14[3];
              r15.resumeKey = r14;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r15;
              return r14;
            case 636:
              handler = 872;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 655:
              handler = 872;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 664:
              handler = 872;
              if (r3 === r5) { block = 863; continue; }
              if (r3 === r4) { block = 844; continue; }
              r1[5] = r12;
              r14 = H.scope(null);
              r1[4] = r14;
              r15 = r1[0];
              r14[0] = r15;
              r15 = r1[1];
              r14[1] = r15;
              r16 = r1[2];
              r14[2] = r16;
              r14[3] = r11;
              r14[4] = r11;
              r17 = r12[0];
              r16 = r12[1];
              r16 = r16[12];
              r16 = Reflect.apply(r17, r11, [r16]);
              r16 = r16.uploadResumeKey;
              r15 = r15.identity;
              r15 = Reflect.apply(r16, r11, [r15]);
              r14[3] = r15;
              r16 = r12[0];
              r14 = r12[1];
              r14 = r14[12];
              r14 = Reflect.apply(r16, r11, [r14]);
              r14 = r14.usableUploadResume;
              r1[3] = r14;
              r16 = r12[0];
              r14 = r12[1];
              r14 = r14[11];
              r14 = Reflect.apply(r16, r11, [r14]);
              r14 = r14.loadUploadResume;
              r15 = Reflect.apply(r14, r11, [r15]);
              r1[8] = r5;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 844:
              handler = 872;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 863:
              handler = 872;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 872:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[7] = r14;
              r14 = r1[6];
              if (r13 === r14) { block = 898; continue; }
              r1[8] = r4;
              block = 54; continue;
            case 898:
              handler = -1;
              r2 = r7;
              r1[9] = r7;
              throw r6;
            case 907:
              handler = -1;
              if (r3 === r5) { block = 939; continue; }
              if (r3 === r4) { block = 927; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 927:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 939:
              handler = -1;
              throw r0;
            case 941:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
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

  // F34207 · ?anon_0_
  function make34207(env) {
    return H.capture(function fn34207(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[12];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 3700; continue; }
              r0 = arg2;
              r3 = arg1;
              r25 = r2;
              r7 = 3;
              r24 = 7;
              r5 = 1;
              r23 = 0;
              r22 = globalThis;
              r21 = void 0;
              r20 = true;
              r19 = null;
              r18 = env.p;
              r17 = 5;
              r16 = 4;
              r15 = 11;
              r14 = "";
              r13 = 6;
              r12 = 8;
              r11 = 9;
              r10 = "http-413";
              r9 = "too-large";
              r8 = 10;
              if (r25 === r7) { block = 3666; continue; }
            case 95:
              handler = 3618;
              r2 = r4;
              r1[12] = r4;
              r25 = r1[11];
              switch (r25) {
                case 0: block = 2844; break;
                case 1: block = 2570; break;
                case 2: block = 2053; break;
                case 3: block = 2006; break;
                case 4: block = 1762; break;
                case 5: block = 1558; break;
                case 6: block = 1449; break;
                case 7: block = 1112; break;
                case 8: block = 259; break;
                case 9: block = 178; break;
                case 10: block = 124; break;
                default: block = 3421;
              }
              continue;
            case 124:
              handler = 3618;
              if (r3 === r5) { block = 169; continue; }
              if (r3 === r4) { block = 146; continue; }
              r25 = r1[7];
              r25 = r25[16];
              r25 = Reflect.apply(r25, r21, []);
              block = 198; continue;
            case 146:
              handler = 3618;
              r1[10] = r23;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 169:
              handler = 3618;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 178:
              handler = 3618;
              if (r3 === r5) { block = 250; continue; }
              if (r3 === r4) { block = 227; continue; }
              r25 = r1[7];
              r25[18] = r23;
              r25[17] = r23;
            case 198:
              handler = 3618;
              r25 = r1[7];
              r26 = r25[6];
              r25 = r25[1];
              r25 = r25.total;
              if (r26 < r25) { block = 2285; continue; }
              block = 2213; continue;
            case 227:
              handler = 3618;
              r1[10] = r23;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 250:
              handler = 3618;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 259:
              handler = 3618;
              if (r3 === r5) { block = 1103; continue; }
              if (r3 === r4) { block = 1080; continue; }
              r25 = r1[7];
              r25[22] = r0;
              r1[10] = r5;
              r27 = H.globalValue("Number");
              r25 = r25[22];
              r28 = r25 == r19;
              r26 = void 0;
              if (r28) { block = 310; continue; }
              r26 = r25.received;
            case 310:
              handler = 3618;
              r25 = r1[7];
              r26 = Reflect.apply(r27, r21, [r26]);
              r25[23] = r26;
              r26 = r25[11];
              r25 = r1[7];
              if (r26) { block = 464; continue; }
              r28 = H.globalValue("Number");
              r27 = r28.isSafeInteger;
              r26 = r25[23];
              r26 = Reflect.apply(r27, r28, [r26]);
              if (!r26) { block = 381; continue; }
              r26 = r1[7];
              r27 = r26[23];
              r26 = r26[5];
              r26 = r26 + r5;
              if (!(r27 === r26)) { block = 406; continue; }
            case 381:
              handler = 3618;
              r27 = r1[7];
              r28 = r27[6];
              r26 = r27[19];
              r26 = r28 + r26;
              r27[6] = r26;
              block = 729; continue;
            case 406:
              handler = 3618;
              r26 = r1[8];
              r28 = r26[0];
              r27 = r26[1];
              r27 = r27[6];
              r27 = Reflect.apply(r28, r21, [r27]);
              r29 = r27.ApiError;
              r37 = r26[21];
              r27 = void 0;
              r36 = {key: "err.upload.chunkFailed"};
              r38 = r27;
              r26 = Reflect.construct(r29, [r37, r36]);
              r26 = H.isObject(r26) ? r26 : r27;
              throw r26;
            case 464:
              handler = 3618;
              r25 = r25[22];
              r27 = r25 == r19;
              r26 = void 0;
              if (r27) { block = 483; continue; }
              r26 = r25.receivedBytes;
            case 483:
              handler = 3618;
              r25 = r1[7];
              r25[24] = r26;
              r26 = r25[23];
              r25 = r25[5];
              r25 = r25 + r5;
              if (!(r26 === r25)) { block = 1022; continue; }
              r25 = r1[7];
              r27 = H.globalValue("Number");
              r26 = r27.isSafeInteger;
              r25 = r25[24];
              r25 = Reflect.apply(r26, r27, [r25]);
              if (!r25) { block = 1022; continue; }
              r25 = r1[7];
              r27 = H.globalValue("Number");
              r26 = r25[24];
              r26 = Reflect.apply(r27, r21, [r26]);
              r25 = r25[6];
              if (r26 <= r25) { block = 1022; continue; }
              r25 = r1[7];
              r27 = H.globalValue("Number");
              r26 = r25[24];
              r26 = Reflect.apply(r27, r21, [r26]);
              r27 = r25[6];
              r25 = r25[10];
              r25 = r27 + r25;
              if (r26 > r25) { block = 1022; continue; }
              r25 = r1[7];
              r27 = H.globalValue("Number");
              r26 = r25[24];
              r26 = Reflect.apply(r27, r21, [r26]);
              r25 = r25[1];
              r25 = r25.total;
              if (r26 > r25) { block = 1022; continue; }
              r25 = r1[7];
              r27 = H.globalValue("Number");
              r26 = r25[24];
              r26 = Reflect.apply(r27, r21, [r26]);
              r25 = r25[1];
              r25 = r25.total;
              if (r26 === r25) { block = 706; continue; }
              r25 = r1[7];
              r26 = H.globalValue("Number");
              r25 = r25[24];
              r25 = Reflect.apply(r26, r21, [r25]);
              r25 = r25 % r7;
              if (!(r25 === r23)) { block = 1022; continue; }
            case 706:
              handler = 3618;
              r26 = r1[7];
              r27 = H.globalValue("Number");
              r25 = r26[24];
              r25 = Reflect.apply(r27, r21, [r25]);
              r26[6] = r25;
            case 729:
              handler = 3618;
              r25 = r1[7];
              r26 = r25[5];
              r26 = r26 + r5;
              r25[5] = r26;
              r25[10] = r23;
              r27 = r25[17];
              r28 = H.globalValue("Date");
              r26 = r28.now;
              r28 = Reflect.apply(r26, r28, []);
              r26 = r25[20];
              r26 = r28 - r26;
              r26 = r27 + r26;
              r25[17] = r26;
              r26 = r25[18];
              r26 = r26 + r5;
              r25[18] = r26;
              r26 = r25[18];
              r25 = r25[1];
              r25 = r25.groupSize;
              if (!(r26 >= r25)) { block = 868; continue; }
              r25 = r1[7];
              r26 = r1[8];
              r30 = r26[18];
              r37 = r25[9];
              r31 = r25[17];
              r26 = r25[18];
              r35 = r25[7];
              r34 = r25[8];
              r36 = r31 / r26;
              r38 = void 0;
              r26 = Reflect.apply(r30, r38, [r37, r36, r35, r34]);
              r25[9] = r26;
              r25[17] = r23;
              r25[18] = r23;
            case 868:
              handler = 3618;
              r25 = r1[7];
              r26 = r1[8];
              r28 = r26[0];
              r27 = r26[1];
              r27 = r27[12];
              r27 = Reflect.apply(r28, r21, [r27]);
              r30 = r27.advanceUploadResume;
              r29 = r25[14];
              r28 = {received: null, sentBytes: null, chunkSize: null};
              r27 = r25[5];
              r28.received = r27;
              r27 = r25[6];
              r28.sentBytes = r27;
              r27 = r25[9];
              r28.chunkSize = r27;
              r31 = H.globalValue("Date");
              r27 = r31.now;
              r27 = Reflect.apply(r27, r31, []);
              r27 = Reflect.apply(r30, r21, [r29, r28, r27]);
              r25[14] = r27;
              r27 = r26[0];
              r26 = r26[1];
              r26 = r26[11];
              r26 = Reflect.apply(r27, r21, [r26]);
              r26 = r26.saveUploadResume;
              r25 = r25[14];
              r26 = Reflect.apply(r26, r21, [r25]);
              r1[11] = r8;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r25 = {value: null, done: false};
              r25.value = r26;
              return r25;
            case 1022:
              handler = 3618;
              r25 = r1[8];
              r27 = r25[0];
              r26 = r25[1];
              r26 = r26[6];
              r26 = Reflect.apply(r27, r21, [r26]);
              r28 = r26.ApiError;
              r37 = r25[21];
              r26 = void 0;
              r36 = {key: "err.upload.chunkFailed"};
              r38 = r26;
              r25 = Reflect.construct(r28, [r37, r36]);
              r25 = H.isObject(r25) ? r25 : r26;
              throw r25;
            case 1080:
              handler = 3618;
              r1[10] = r23;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 1103:
              handler = 3618;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 1112:
              handler = 3618;
              r25 = r1[7];
              r26 = r1[9];
              r6 = r26;
              r1[10] = r5;
              r25[27] = r26;
              r26 = r25[11];
              if (!r26) { block = 1272; continue; }
              r26 = r1[8];
              r27 = r26[0];
              r26 = r26[1];
              r26 = r26[4];
              r26 = Reflect.apply(r27, r21, [r26]);
              r26 = r26.retryableUploadError;
              r25 = r25[27];
              r25 = Reflect.apply(r26, r21, [r25]);
              if (r25) { block = 1256; continue; }
              r26 = r1[7];
              r25 = r1[8];
              r26 = r26[27];
              r27 = r25[0];
              r25 = r25[1];
              r25 = r25[6];
              r25 = Reflect.apply(r27, r21, [r25]);
              r25 = r25.ApiError;
              r25 = r26 instanceof r25;
              if (!r25) { block = 1272; continue; }
              r25 = r1[7];
              r25 = r25[27];
              r25 = r25.code;
              if (r25 === r9) { block = 1256; continue; }
              r25 = r1[7];
              r25 = r25[27];
              r25 = r25.code;
              if (!(r25 === r10)) { block = 1272; continue; }
            case 1256:
              handler = 3618;
              r25 = r1[7];
              r26 = r25[9];
              r25 = r25[7];
              if (r26 > r25) { block = 1282; continue; }
            case 1272:
              handler = 3618;
              r25 = r1[7];
              r25 = r25[27];
              throw r25;
            case 1282:
              handler = 3618;
              r25 = r1[7];
              r26 = r1[8];
              r28 = r26[14];
              r31 = H.globalValue("Math");
              r30 = r31.max;
              r29 = r25[7];
              r27 = r25[9];
              r27 = r27 / r4;
              r27 = Reflect.apply(r30, r31, [r29, r27]);
              r27 = Reflect.apply(r28, r21, [r27]);
              r25[9] = r27;
              r27 = {};
              r36 = r25[14];
              r37 = r27;
              r28 = H.spread(r37, r36);
              r28 = r25[9];
              H.own(r27, "chunkSize", r28);
              r28 = r25[10];
              H.own(r27, "pendingBytes", r28);
              r29 = H.globalValue("Date");
              r28 = r29.now;
              r28 = Reflect.apply(r28, r29, []);
              H.own(r27, "at", r28);
              r25[14] = r27;
              r27 = r26[0];
              r26 = r26[1];
              r26 = r26[11];
              r26 = Reflect.apply(r27, r21, [r26]);
              r26 = r26.saveUploadResume;
              r25 = r25[14];
              r26 = Reflect.apply(r26, r21, [r25]);
              r1[11] = r11;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r25 = {value: null, done: false};
              r25.value = r26;
              return r25;
            case 1449:
              handler = 3618;
              if (r3 === r5) { block = 1549; continue; }
              if (r3 === r4) { block = 1526; continue; }
              r25 = r1[7];
              r25[22] = r21;
              r26 = r1[8];
              r1[10] = r4;
              r29 = r26[19];
              r37 = r25[0];
              r36 = r25[4];
              r35 = r25[5];
              r34 = r25[21];
              r38 = void 0;
              r26 = Reflect.apply(r29, r38, [r37, r36, r35, r34]);
              r1[11] = r12;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r25 = {value: null, done: false};
              r25.value = r26;
              return r25;
            case 1526:
              handler = 3618;
              r1[10] = r23;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 1549:
              handler = 3618;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 1558:
              handler = 3618;
              if (r3 === r5) { block = 1753; continue; }
              if (r3 === r4) { block = 1730; continue; }
              r25 = r1[7];
              r26 = r1[8];
              r25[21] = r0;
              r30 = H.globalValue("Math");
              r29 = r30.max;
              r28 = r25[10];
              r27 = r25[19];
              r27 = Reflect.apply(r29, r30, [r28, r27]);
              r25[10] = r27;
              r27 = {};
              r36 = r25[14];
              r37 = r27;
              r28 = H.spread(r37, r36);
              r28 = r25[9];
              H.own(r27, "chunkSize", r28);
              r28 = r25[10];
              H.own(r27, "pendingBytes", r28);
              r29 = H.globalValue("Date");
              r28 = r29.now;
              r28 = Reflect.apply(r28, r29, []);
              H.own(r27, "at", r28);
              r25[14] = r27;
              r27 = r26[0];
              r26 = r26[1];
              r26 = r26[11];
              r26 = Reflect.apply(r27, r21, [r26]);
              r26 = r26.saveUploadResume;
              r25 = r25[14];
              r26 = Reflect.apply(r26, r21, [r25]);
              r1[11] = r13;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r25 = {value: null, done: false};
              r25.value = r26;
              return r25;
            case 1730:
              handler = 3618;
              r1[10] = r23;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 1753:
              handler = 3618;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 1762:
              handler = 3618;
              if (r3 === r5) { block = 1997; continue; }
              if (r3 === r4) { block = 1978; continue; }
              r25 = r1[7];
              r25[25] = r0;
              r26 = r25[1];
              r26 = r26.total;
              r25[6] = r26;
              r27 = {};
              r36 = r25[14];
              r37 = r27;
              r26 = H.spread(r37, r36);
              r26 = r25[1];
              r26 = r26.total;
              H.own(r27, "sentBytes", r26);
              r28 = H.globalValue("Date");
              r26 = r28.now;
              r26 = Reflect.apply(r26, r28, []);
              H.own(r27, "at", r26);
              r25 = r25[25];
              r29 = r25.path;
              if (r29) { block = 1861; continue; }
              r29 = r14;
            case 1861:
              handler = 3618;
              r28 = {path: null, name: null, bytes: null};
              r25 = r1[7];
              r26 = r1[8];
              r28.path = r29;
              r29 = r25[25];
              r29 = r29.name;
              r28.name = r29;
              r29 = r25[25];
              r29 = r29.bytes;
              r28.bytes = r29;
              H.own(r27, "completed", r28);
              r25[26] = r27;
              r27 = r26[0];
              r26 = r26[1];
              r26 = r26[11];
              r26 = Reflect.apply(r27, r21, [r26]);
              r26 = r26.saveUploadResume;
              r25 = r25[26];
              r26 = Reflect.apply(r26, r21, [r25]);
              r1[11] = r15;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r25 = {value: null, done: false};
              r25.value = r26;
              return r25;
            case 1978:
              handler = 3618;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 1997:
              handler = 3618;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 2006:
              handler = 3618;
              r25 = r1[7];
              r26 = r1[9];
              r6 = r26;
              r1[10] = r23;
              r25[28] = r26;
              r26 = r25[15];
              if (r26 == r19) { block = 2043; continue; }
              r25 = r26.cancel;
              r25 = Reflect.apply(r25, r26, []);
            case 2043:
              handler = 3618;
              r25 = r1[7];
              r25 = r25[28];
              throw r25;
            case 2053:
              handler = 3618;
              if (r3 === r5) { block = 2561; continue; }
              if (r3 === r4) { block = 2542; continue; }
              r25 = r1[7];
              r25 = r25[2];
              r25 = r25.onProgress;
              r26 = null;
              if (!r25) { block = 2142; continue; }
              r25 = r1[7];
              r29 = r1[8];
              r28 = r29[0];
              r27 = r29[1];
              r27 = r27[14];
              r27 = Reflect.apply(r28, r21, [r27]);
              r28 = r27.createProgressThrottle;
              r27 = {intervalMs: null};
              r29 = r29[23];
              r27.intervalMs = r29;
              r25 = make37505(r25);
              r26 = Reflect.apply(r28, r21, [r25, r27]);
            case 2142:
              handler = 3618;
              r25 = r1[7];
              r25[15] = r26;
              r26 = make37506(r25);
              r25[16] = r26;
              r25 = r25[6];
              if (!(r25 > r23)) { block = 2180; continue; }
              r25 = r1[7];
              r25 = r25[16];
              r25 = Reflect.apply(r25, r21, [r20]);
            case 2180:
              handler = 3618;
              r25 = r1[7];
              r25[17] = r23;
              r25[18] = r23;
              r1[10] = r5;
              r26 = r25[6];
              r25 = r25[1];
              r25 = r25.total;
              if (r26 < r25) { block = 2285; continue; }
            case 2213:
              handler = 3618;
              r1[10] = r23;
              r25 = r1[7];
              r26 = r1[8];
              r27 = r26[0];
              r26 = r26[1];
              r26 = r26[13];
              r26 = Reflect.apply(r27, r21, [r26]);
              r26 = r26.withWriteRetry;
              r25 = make37507(r25);
              r26 = Reflect.apply(r26, r21, [r25]);
              r1[11] = r16;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r25 = {value: null, done: false};
              r25.value = r26;
              return r25;
            case 2285:
              handler = 3618;
              r25 = r1[7];
              r27 = r25[2];
              r26 = r27.shouldStop;
              r28 = r26 == r19;
              r25 = void 0;
              if (r28) { block = 2312; continue; }
              r25 = Reflect.apply(r26, r27, []);
            case 2312:
              handler = 3618;
              if (r25 === r20) { block = 2498; continue; }
              r25 = r1[7];
              r25 = r25[10];
              if (r25 > r23) { block = 2375; continue; }
              r25 = r1[7];
              r28 = H.globalValue("Math");
              r27 = r28.min;
              r26 = r25[9];
              r29 = r25[1];
              r29 = r29.total;
              r25 = r25[6];
              r25 = r29 - r25;
              r26 = Reflect.apply(r27, r28, [r26, r25]);
              block = 2420; continue;
            case 2375:
              handler = 3618;
              r27 = r1[7];
              r25 = r27[11];
              if (r25) { block = 2392; continue; }
              r25 = r27[10];
              block = 2417; continue;
            case 2392:
              handler = 3618;
              r30 = H.globalValue("Math");
              r29 = r30.min;
              r28 = r27[9];
              r27 = r27[10];
              r25 = Reflect.apply(r29, r30, [r28, r27]);
            case 2417:
              handler = 3618;
              r26 = r25;
            case 2420:
              handler = 3618;
              r25 = r1[7];
              r25[19] = r26;
              r27 = H.globalValue("Date");
              r26 = r27.now;
              r26 = Reflect.apply(r26, r27, []);
              r25[20] = r26;
              r28 = r25[1];
              r27 = r28.read;
              r26 = r25[6];
              r25 = r25[19];
              r26 = Reflect.apply(r27, r28, [r26, r25]);
              r1[11] = r17;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r25 = {value: null, done: false};
              r25.value = r26;
              return r25;
            case 2498:
              handler = 3618;
              r25 = r1[8];
              r26 = r25[0];
              r25 = r25[1];
              r25 = r25[4];
              r25 = Reflect.apply(r26, r21, [r25]);
              r25 = r25.UploadCancelledError;
              r26 = void 0;
              r38 = r26;
              r25 = Reflect.construct(r25, []);
              r25 = H.isObject(r25) ? r25 : r26;
              throw r25;
            case 2542:
              handler = 3618;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 2561:
              handler = 3618;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 2570:
              handler = 3618;
              if (r3 === r5) { block = 2835; continue; }
              if (r3 === r4) { block = 2816; continue; }
              r25 = r1[7];
              r26 = r1[8];
              r25[12] = r0;
              r27 = r25[12];
              r27 = r27.uploadId;
              r25[4] = r27;
              r27 = r25[12];
              r27 = r27.receivedBytes;
              r27 = r27 === r23;
              r25[11] = r27;
              r28 = r26[14];
              r25 = r25[12];
              r25 = r25.chunkSize;
              if (r25 > r23) { block = 2656; continue; }
              r25 = r1[8];
              r27 = r25[4];
              block = 2670; continue;
            case 2656:
              handler = 3618;
              r25 = r1[7];
              r25 = r25[12];
              r27 = r25.chunkSize;
            case 2670:
              handler = 3618;
              r25 = r1[7];
              r26 = r1[8];
              r27 = Reflect.apply(r28, r21, [r27]);
              r25[7] = r27;
              r28 = H.globalValue("Number");
              r27 = r25[12];
              r27 = r27.maxChunkSize;
              r27 = Reflect.apply(r28, r21, [r27]);
              r25[13] = r27;
              r27 = r26[14];
              r30 = H.globalValue("Math");
              r29 = r30.max;
              r28 = r25[7];
              r25 = r25[13];
              if (r25 > r23) { block = 2751; continue; }
              r25 = r1[8];
              r25 = r25[5];
              block = 2784; continue;
            case 2751:
              handler = 3618;
              r31 = r1[7];
              r26 = r1[8];
              r33 = H.globalValue("Math");
              r32 = r33.min;
              r31 = r31[13];
              r26 = r26[5];
              r25 = Reflect.apply(r32, r33, [r31, r26]);
            case 2784:
              handler = 3618;
              r26 = r1[7];
              r25 = Reflect.apply(r29, r30, [r28, r25]);
              r25 = Reflect.apply(r27, r21, [r25]);
              r26[8] = r25;
              r25 = r26[7];
              r26[9] = r25;
              block = 3224; continue;
            case 2816:
              handler = 3618;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 2835:
              handler = 3618;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 2844:
              handler = 3618;
              if (r3 === r5) { block = 3412; continue; }
              if (r3 === r4) { block = 3393; continue; }
              r1[8] = r18;
              r26 = H.scope(null);
              r1[7] = r26;
              r25 = r1[0];
              r26[0] = r25;
              r25 = r1[1];
              r26[1] = r25;
              r25 = r1[2];
              r26[2] = r25;
              r25 = r1[3];
              r26[3] = r25;
              r25 = r1[4];
              r26[4] = r21;
              r26[7] = r21;
              r26[8] = r21;
              r26[9] = r21;
              r26[10] = r21;
              r26[11] = r21;
              r26[12] = r21;
              r26[13] = r21;
              r26[14] = r21;
              r26[15] = r21;
              r26[16] = r21;
              r26[17] = r21;
              r26[18] = r21;
              r26[19] = r21;
              r26[20] = r21;
              r26[21] = r21;
              r26[22] = r21;
              r26[23] = r21;
              r26[24] = r21;
              r26[25] = r21;
              r26[26] = r21;
              r26[5] = r23;
              r26[6] = r23;
              r28 = r18[14];
              r27 = r18[4];
              r27 = Reflect.apply(r28, r21, [r27]);
              r26[7] = r27;
              r28 = r18[14];
              r27 = r18[5];
              r27 = Reflect.apply(r28, r21, [r27]);
              r26[8] = r27;
              r28 = r25 == r19;
              r27 = void 0;
              if (r28) { block = 3049; continue; }
              r27 = r25.chunkSize;
            case 3049:
              handler = 3618;
              r1[5] = r27;
              if (!(r27 == r19)) { block = 3065; continue; }
              r27 = r26[7];
              r1[5] = r27;
            case 3065:
              handler = 3618;
              r27 = r1[5];
              r26[9] = r27;
              r28 = r25 == r19;
              r27 = void 0;
              if (r28) { block = 3088; continue; }
              r27 = r25.pendingBytes;
            case 3088:
              handler = 3618;
              r1[6] = r27;
              if (!(r27 == r19)) { block = 3100; continue; }
              r1[6] = r23;
            case 3100:
              handler = 3618;
              r27 = r1[6];
              r26[10] = r27;
              r28 = r25 == r19;
              r27 = void 0;
              if (r28) { block = 3123; continue; }
              r27 = r25.byteAck;
            case 3123:
              handler = 3618;
              r27 = r27 === r20;
              r26[11] = r27;
              if (r25) { block = 3194; continue; }
              r28 = r18[0];
              r27 = r18[1];
              r27 = r27[13];
              r27 = Reflect.apply(r28, r21, [r27]);
              r28 = r27.withWriteRetry;
              r27 = make37504(r26);
              r28 = Reflect.apply(r28, r21, [r27]);
              r1[11] = r5;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r27 = {value: null, done: false};
              r27.value = r28;
              return r27;
            case 3194:
              handler = 3618;
              r27 = r25.uploadId;
              r26[4] = r27;
              r27 = r25.received;
              r26[5] = r27;
              r25 = r25.sentBytes;
              r26[6] = r25;
            case 3224:
              handler = 3618;
              r25 = r1[7];
              r26 = r1[8];
              r27 = {key: null, uploadId: null, received: null, sentBytes: null, chunkSize: null, pendingBytes: null, byteAck: null, total: null, at: null};
              r28 = r25[3];
              r27.key = r28;
              r28 = r25[4];
              r27.uploadId = r28;
              r28 = r25[5];
              r27.received = r28;
              r28 = r25[6];
              r27.sentBytes = r28;
              r28 = r25[9];
              r27.chunkSize = r28;
              r28 = r25[10];
              r27.pendingBytes = r28;
              r28 = r25[11];
              r27.byteAck = r28;
              r28 = r25[1];
              r28 = r28.total;
              r27.total = r28;
              r29 = H.globalValue("Date");
              r28 = r29.now;
              r28 = Reflect.apply(r28, r29, []);
              r27.at = r28;
              r25[14] = r27;
              r27 = r26[0];
              r26 = r26[1];
              r26 = r26[11];
              r26 = Reflect.apply(r27, r21, [r26]);
              r26 = r26.saveUploadResume;
              r25 = r25[14];
              r26 = Reflect.apply(r26, r21, [r25]);
              r1[11] = r4;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r25 = {value: null, done: false};
              r25.value = r26;
              return r25;
            case 3393:
              handler = 3618;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 3412:
              handler = 3618;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 3421:
              handler = 3618;
              if (r3 === r5) { block = 3609; continue; }
              if (r3 === r4) { block = 3590; continue; }
              r25 = r1[7];
              r26 = r25[15];
              if (!r26) { block = 3502; continue; }
              r29 = r25[15];
              r28 = r29.push;
              r27 = r25[6];
              r26 = r25[1];
              r26 = r26.total;
              r26 = Reflect.apply(r28, r29, [r27, r26]);
              r27 = r25[15];
              r26 = r27.flush;
              r26 = Reflect.apply(r26, r27, []);
              r26 = r25[15];
              r25 = r26.cancel;
              r25 = Reflect.apply(r25, r26, []);
            case 3502:
              handler = 3618;
              r25 = r1[7];
              r26 = {uploadId: null, name: null, bytes: null, path: null, resumeKey: null};
              r27 = r25[4];
              r26.uploadId = r27;
              r27 = r25[25];
              r27 = r27.name;
              r26.name = r27;
              r27 = r25[25];
              r27 = r27.bytes;
              r26.bytes = r27;
              r27 = r25[25];
              r27 = r27.path;
              r26.path = r27;
              r25 = r25[3];
              r26.resumeKey = r25;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r26;
              return r25;
            case 3590:
              handler = 3618;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 3609:
              handler = 3618;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 3618:
              handler = -1;
              r25 = caught;
              r6 = r25;
              r1[9] = r25;
              r25 = r1[10];
              if (r23 === r25) { block = 3657; continue; }
              if (r5 === r25) { block = 3648; continue; }
              r1[11] = r24;
              block = 95; continue;
            case 3648:
              handler = -1;
              r1[11] = r7;
              block = 95; continue;
            case 3657:
              handler = -1;
              r2 = r7;
              r1[12] = r7;
              throw r6;
            case 3666:
              handler = -1;
              if (r3 === r5) { block = 3698; continue; }
              if (r3 === r4) { block = 3686; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 3686:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 3698:
              handler = -1;
              throw r0;
            case 3700:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[12] = r0;
              r37 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r37);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34208 · ?anon_0_
  function make34208(env) {
    return H.capture(function fn34208(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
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
              if (r0 === r4) { block = 1534; continue; }
              r0 = arg2;
              r3 = arg1;
              r23 = r2;
              r7 = 3;
              r22 = 0;
              r21 = void 0;
              r5 = 1;
              r20 = env.p;
              r19 = "err.upload.emptyImage";
              r18 = globalThis;
              r17 = 4;
              r16 = "=";
              r15 = "==";
              r14 = "";
              r13 = "prepare";
              r12 = "native";
              r11 = "upload";
              r10 = 5;
              r9 = "unknown";
              r8 = null;
              if (r23 === r7) { block = 1500; continue; }
            case 93:
              handler = 1465;
              r2 = r4;
              r1[9] = r4;
              r23 = r1[8];
              if (r22 === r23) { block = 1323; continue; }
              if (r5 === r23) { block = 942; continue; }
              if (r4 === r23) { block = 802; continue; }
              if (r7 === r23) { block = 569; continue; }
              if (r17 === r23) { block = 397; continue; }
              if (r3 === r5) { block = 388; continue; }
              if (r3 === r4) { block = 365; continue; }
              r23 = r1[4];
              r23 = r23[9];
              r25 = r23.bytes;
              if (r25) { block = 177; continue; }
              r23 = r1[4];
              r25 = r23[6];
            case 177:
              handler = 1465;
              r23 = r1[4];
              r24 = r1[5];
              r23[10] = r25;
              r25 = r24[0];
              r24 = r24[1];
              r24 = r24[16];
              r24 = Reflect.apply(r25, r21, [r24]);
              r25 = r24.noteTransfer;
              r24 = {bytes: null, category: "image", detail: "imageUpload", line: null};
              r26 = r23[10];
              r24.bytes = r26;
              r23 = r23[2];
              r23 = r23.line;
              r1[3] = r23;
              if (!(r23 == r8)) { block = 252; continue; }
              r1[3] = r9;
            case 252:
              handler = 1465;
              r23 = r1[4];
              r26 = r1[3];
              r24.line = r26;
              r24 = Reflect.apply(r25, r21, [r24]);
              r24 = {uploadId: null, name: null, mediaType: null, bytes: null};
              r25 = r23[9];
              r25 = r25.uploadId;
              r24.uploadId = r25;
              r23 = r23[9];
              r25 = r23.name;
              if (r25) { block = 313; continue; }
              r23 = r1[4];
              r25 = r23[7];
            case 313:
              handler = 1465;
              r23 = r1[4];
              r24.name = r25;
              r25 = r23[1];
              r25 = r25.mediaType;
              r24.mediaType = r25;
              r23 = r23[10];
              r24.bytes = r23;
              r1[7] = r22;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r24;
              return r23;
            case 365:
              handler = 1465;
              r1[7] = r22;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 388:
              handler = 1465;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 397:
              handler = 1465;
              if (r3 === r5) { block = 560; continue; }
              if (r3 === r4) { block = 537; continue; }
              r23 = r1[4];
              r24 = r1[5];
              r23[9] = r0;
              r26 = r24[0];
              r25 = r24[1];
              r25 = r25[15];
              r25 = Reflect.apply(r26, r21, [r25]);
              r26 = r25.resolveTransferFailure;
              r25 = r23[1];
              r25 = r25.name;
              r25 = Reflect.apply(r26, r21, [r11, r25]);
              r24 = r24[3];
              r24 = r24.default;
              r25 = r24.fs;
              r24 = r25.unlink;
              r23 = r23[8];
              r23 = r23.path;
              r25 = Reflect.apply(r24, r25, [r23]);
              r24 = r25.catch;
              r23 = make37508(r21);
              r24 = Reflect.apply(r24, r25, [r23]);
              r1[8] = r10;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 537:
              handler = 1465;
              r1[7] = r22;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 560:
              handler = 1465;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 569:
              handler = 1465;
              if (r3 === r5) { block = 793; continue; }
              if (r3 === r4) { block = 770; continue; }
              r23 = r1[4];
              r27 = r1[5];
              r23[8] = r0;
              r23[3] = r12;
              r26 = r27[27];
              r25 = r23[0];
              r24 = {name: null, total: null, identity: null, read: null, groupSize: null};
              r28 = r23[7];
              r24.name = r28;
              r28 = r23[6];
              r24.total = r28;
              r28 = {path: null, size: null, mtime: null, dest: null};
              r29 = r23[8];
              r29 = r29.path;
              r28.path = r29;
              r29 = r23[6];
              r28.size = r29;
              r29 = r23[8];
              r29 = r29.mtime;
              r28.mtime = r29;
              r29 = r23[2];
              r29 = r29.dest;
              r28.dest = r29;
              r24.identity = r28;
              r30 = r27[25];
              r28 = r23[8];
              r29 = r28.path;
              r28 = r23[6];
              r27 = r27[12];
              r28 = Reflect.apply(r30, r21, [r29, r28, r27]);
              r24.read = r28;
              r24.groupSize = r27;
              r23 = r23[2];
              r24 = Reflect.apply(r26, r21, [r25, r24, r23]);
              r1[8] = r17;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 770:
              handler = 1465;
              r1[7] = r22;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 793:
              handler = 1465;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 802:
              handler = 1465;
              r23 = r1[4];
              r24 = r1[5];
              r25 = r1[6];
              r6 = r25;
              r1[7] = r22;
              r23[11] = r25;
              r25 = r24[0];
              r24 = r24[1];
              r24 = r24[17];
              r24 = Reflect.apply(r25, r21, [r24]);
              r24 = r24.parksInOutbox;
              r23 = r23[11];
              r23 = Reflect.apply(r24, r21, [r23]);
              if (r23) { block = 932; continue; }
              r26 = r1[4];
              r23 = r1[5];
              r24 = r23[0];
              r23 = r23[1];
              r23 = r23[15];
              r23 = Reflect.apply(r24, r21, [r23]);
              r25 = r23.reportTransferFailure;
              r24 = r26[11];
              r23 = {operation: "upload", name: null, stage: null};
              r27 = r26[1];
              r27 = r27.name;
              r23.name = r27;
              r26 = r26[3];
              r23.stage = r26;
              r23 = Reflect.apply(r25, r21, [r24, r23]);
            case 932:
              handler = 1465;
              r23 = r1[4];
              r23 = r23[11];
              throw r23;
            case 942:
              handler = 1465;
              if (r3 === r5) { block = 1314; continue; }
              if (r3 === r4) { block = 1295; continue; }
              r23 = r1[4];
              r23[3] = r13;
              r1[7] = r5;
              r23 = r23[1];
              r24 = r23.base64;
              if (r24) { block = 984; continue; }
              r24 = r14;
            case 984:
              handler = 1465;
              r23 = r1[4];
              r23[4] = r24;
              r24 = r23[4];
              if (r24) { block = 1046; continue; }
              r24 = r1[5];
              r25 = r24[0];
              r24 = r24[1];
              r24 = r24[4];
              r24 = Reflect.apply(r25, r21, [r24]);
              r24 = r24.UploadTerminalError;
              r25 = void 0;
              r34 = r25;
              r33 = r19;
              r24 = Reflect.construct(r24, [r33]);
              r24 = H.isObject(r24) ? r24 : r25;
              throw r24;
            case 1046:
              handler = 1465;
              r24 = r23[4];
              r23 = r24.endsWith;
              r23 = Reflect.apply(r23, r24, [r15]);
              r24 = r4;
              if (r23) { block = 1097; continue; }
              r23 = r1[4];
              r25 = r23[4];
              r23 = r25.endsWith;
              r25 = Reflect.apply(r23, r25, [r16]);
              r23 = 0;
              if (!r25) { block = 1094; continue; }
              r23 = r5;
            case 1094:
              handler = 1465;
              r24 = r23;
            case 1097:
              handler = 1465;
              r23 = r1[4];
              r23[5] = r24;
              r26 = H.globalValue("Math");
              r25 = r26.floor;
              r24 = r23[4];
              r24 = r24.length;
              r24 = r24 * r7;
              r24 = r24 / r17;
              r25 = Reflect.apply(r25, r26, [r24]);
              r24 = r23[5];
              r24 = r25 - r24;
              r23[6] = r24;
              r23 = r23[6];
              if (r23 <= r22) { block = 1248; continue; }
              r23 = r1[4];
              r24 = r1[5];
              r27 = r24[24];
              r25 = r23[1];
              r26 = r25.name;
              r25 = r23[1];
              r25 = r25.mediaType;
              r25 = Reflect.apply(r27, r21, [r26, r25]);
              r23[7] = r25;
              r26 = r24[38];
              r25 = r23[4];
              r24 = r23[7];
              r23 = r23[6];
              r24 = Reflect.apply(r26, r21, [r25, r24, r23]);
              r1[8] = r7;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 1248:
              handler = 1465;
              r23 = r1[5];
              r24 = r23[0];
              r23 = r23[1];
              r23 = r23[4];
              r23 = Reflect.apply(r24, r21, [r23]);
              r23 = r23.UploadTerminalError;
              r24 = void 0;
              r34 = r24;
              r33 = r19;
              r23 = Reflect.construct(r23, [r33]);
              r23 = H.isObject(r23) ? r23 : r24;
              throw r23;
            case 1295:
              handler = 1465;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 1314:
              handler = 1465;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 1323:
              handler = 1465;
              if (r3 === r5) { block = 1456; continue; }
              if (r3 === r4) { block = 1437; continue; }
              r1[5] = r20;
              r23 = H.scope(null);
              r1[4] = r23;
              r23[2] = r21;
              r24 = r1[0];
              r23[0] = r24;
              r24 = r1[1];
              r23[1] = r24;
              r24 = r1[2];
              if (!(r24 === r21)) { block = 1378; continue; }
              r24 = {};
            case 1378:
              handler = 1465;
              r23[2] = r24;
              r23[3] = r21;
              r23[4] = r21;
              r23[5] = r21;
              r23[6] = r21;
              r23[7] = r21;
              r23[8] = r21;
              r23[9] = r21;
              r23[10] = r21;
              r1[8] = r5;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r23 = {value: void 0, done: false};
              return r23;
            case 1437:
              handler = 1465;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 1456:
              handler = 1465;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 1465:
              handler = -1;
              r23 = caught;
              r6 = r23;
              r1[6] = r23;
              r23 = r1[7];
              if (r22 === r23) { block = 1491; continue; }
              r1[8] = r4;
              block = 93; continue;
            case 1491:
              handler = -1;
              r2 = r7;
              r1[9] = r7;
              throw r6;
            case 1500:
              handler = -1;
              if (r3 === r5) { block = 1532; continue; }
              if (r3 === r4) { block = 1520; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1520:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1532:
              handler = -1;
              throw r0;
            case 1534:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
              r33 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r33);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34209 · ?anon_0_
  function make34209(env) {
    return H.capture(function fn34209(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38;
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
              if (r0 === r4) { block = 1019; continue; }
              r0 = arg2;
              r3 = arg1;
              r21 = r2;
              r7 = 3;
              r20 = 0;
              r19 = 80;
              r18 = globalThis;
              r17 = "-";
              r16 = "/dsh-upload-image-";
              r15 = "";
              r14 = void 0;
              r5 = 1;
              r13 = "image";
              r12 = env.p;
              r11 = "_";
              r10 = "base64";
              r9 = 4;
              r8 = "err.raw";
              if (r21 === r7) { block = 985; continue; }
            case 87:
              handler = 950;
              r2 = r4;
              r1[8] = r4;
              r21 = r1[7];
              if (r20 === r21) { block = 696; continue; }
              if (r5 === r21) { block = 470; continue; }
              if (r4 === r21) { block = 367; continue; }
              if (r7 === r21) { block = 249; continue; }
              if (r3 === r5) { block = 240; continue; }
              if (r3 === r4) { block = 217; continue; }
              r1[6] = r20;
              r21 = r1[3];
              r22 = r1[4];
              r22 = r22[3];
              r22 = r22.default;
              r23 = r22.fs;
              r22 = r23.stat;
              r21 = r21[2];
              r23 = Reflect.apply(r22, r23, [r21]);
              r22 = r23.catch;
              r21 = make37510(r14);
              r22 = Reflect.apply(r22, r23, [r21]);
              r1[7] = r7;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 217:
              handler = 950;
              r1[6] = r20;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 240:
              handler = 950;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 249:
              handler = 950;
              if (r3 === r5) { block = 358; continue; }
              if (r3 === r4) { block = 339; continue; }
              r21 = r1[3];
              r21[4] = r0;
              r22 = {path: null, mtime: null};
              r23 = r21[2];
              r22.path = r23;
              r23 = H.globalValue("Number");
              r21 = r21[4];
              if (!r21) { block = 306; continue; }
              r24 = r1[3];
              r24 = r24[4];
              r21 = r24.lastModified;
            case 306:
              handler = 950;
              r21 = Reflect.apply(r23, r14, [r21]);
              if (r21) { block = 316; continue; }
              r21 = 0;
            case 316:
              handler = 950;
              r22.mtime = r21;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r22;
              return r21;
            case 339:
              handler = 950;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 358:
              handler = 950;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 367:
              handler = 950;
              r22 = r1[3];
              r21 = r1[4];
              r23 = r1[5];
              r6 = r23;
              r1[6] = r20;
              r22[5] = r23;
              r25 = r21[0];
              r24 = r21[1];
              r21 = r24[4];
              r21 = Reflect.apply(r25, r14, [r21]);
              r23 = r21.UploadTerminalError;
              r21 = {message: null};
              r24 = r24[5];
              r24 = Reflect.apply(r25, r14, [r24]);
              r24 = r24.errMsg;
              r22 = r22[5];
              r22 = Reflect.apply(r24, r14, [r22]);
              r21.message = r22;
              r22 = void 0;
              r31 = r22;
              r30 = r8;
              r29 = r21;
              r21 = Reflect.construct(r23, [r30, r29]);
              r21 = H.isObject(r21) ? r21 : r22;
              throw r21;
            case 470:
              handler = 950;
              if (r3 === r5) { block = 687; continue; }
              if (r3 === r4) { block = 668; continue; }
              r21 = r1[3];
              r21[3] = r0;
              r22 = r21[3];
              if (!r22) { block = 527; continue; }
              r23 = H.globalValue("Number");
              r22 = r21[3];
              r22 = r22.size;
              r22 = Reflect.apply(r23, r14, [r22]);
              r21 = r21[1];
              if (r22 === r21) { block = 601; continue; }
            case 527:
              handler = 950;
              r21 = r1[3];
              r22 = r1[4];
              r1[6] = r5;
              r22 = r22[3];
              r22 = r22.default;
              r24 = r22.fs;
              r23 = r24.writeFile;
              r22 = r21[2];
              r21 = r21[0];
              r22 = Reflect.apply(r23, r24, [r22, r21, r10]);
              r1[7] = r9;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 601:
              handler = 950;
              r21 = r1[3];
              r22 = {path: null, mtime: null};
              r23 = r21[2];
              r22.path = r23;
              r23 = H.globalValue("Number");
              r21 = r21[3];
              r21 = r21.lastModified;
              r21 = Reflect.apply(r23, r14, [r21]);
              if (r21) { block = 645; continue; }
              r21 = 0;
            case 645:
              handler = 950;
              r22.mtime = r21;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r22;
              return r21;
            case 668:
              handler = 950;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 687:
              handler = 950;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 696:
              handler = 950;
              if (r3 === r5) { block = 941; continue; }
              if (r3 === r4) { block = 922; continue; }
              r1[4] = r12;
              r21 = H.scope(null);
              r1[3] = r21;
              r22 = r1[0];
              r21[0] = r22;
              r24 = r1[1];
              r25 = r1[2];
              r21[1] = r25;
              r21[2] = r14;
              r21[3] = r14;
              r21[4] = r14;
              r23 = r24.replace;
              r22 = new RegExp("[\\\\/:*?\\x22<>|]+", "g");
              r23 = Reflect.apply(r23, r24, [r22, r11]);
              if (r23) { block = 787; continue; }
              r23 = r13;
            case 787:
              handler = 950;
              r22 = r23.slice;
              r28 = Reflect.apply(r22, r23, [r20, r19]);
              r22 = r12[3];
              r22 = r22.default;
              r22 = r22.fs;
              r22 = r22.dirs;
              r30 = r22.CacheDir;
              r22 = H.globalValue("HermesInternal");
              r22 = r22.concat;
              r31 = r15;
              r29 = r16;
              r27 = r17;
              r26 = r25;
              r23 = Reflect.apply(r22, r31, [r30, r29, r28, r27, r26]);
              r21[2] = r23;
              r21 = r12[3];
              r21 = r21.default;
              r22 = r21.fs;
              r21 = r22.stat;
              r23 = Reflect.apply(r21, r22, [r23]);
              r22 = r23.catch;
              r21 = make37509(r14);
              r22 = Reflect.apply(r22, r23, [r21]);
              r1[7] = r5;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 922:
              handler = 950;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 941:
              handler = 950;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 950:
              handler = -1;
              r21 = caught;
              r6 = r21;
              r1[5] = r21;
              r21 = r1[6];
              if (r20 === r21) { block = 976; continue; }
              r1[7] = r4;
              block = 87; continue;
            case 976:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 985:
              handler = -1;
              if (r3 === r5) { block = 1017; continue; }
              if (r3 === r4) { block = 1005; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1005:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1017:
              handler = -1;
              throw r0;
            case 1019:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
              r30 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r30);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34210 · ?anon_0_
  function make34210(env) {
    return H.capture(function fn34210(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[10];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1352; continue; }
              r0 = arg2;
              r3 = arg1;
              r17 = r2;
              r7 = 3;
              r16 = 0;
              r15 = void 0;
              r5 = 1;
              r14 = env.p;
              r13 = "err.upload.emptyImage";
              r12 = globalThis;
              r11 = 4;
              r10 = "unknown";
              r9 = null;
              r8 = "upload";
              if (r17 === r7) { block = 1318; continue; }
            case 68:
              handler = 1283;
              r2 = r4;
              r1[10] = r4;
              r17 = r1[9];
              if (r16 === r17) { block = 1140; continue; }
              if (r5 === r17) { block = 834; continue; }
              if (r4 === r17) { block = 648; continue; }
              if (r7 === r17) { block = 416; continue; }
              if (r3 === r5) { block = 407; continue; }
              if (r3 === r4) { block = 384; continue; }
              r17 = r1[5];
              r18 = r1[6];
              r17[8] = r0;
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[15];
              r18 = Reflect.apply(r19, r15, [r18]);
              r20 = r18.resolveTransferFailure;
              r18 = r17[1];
              r19 = r18.name;
              r18 = r17[6];
              r18 = Reflect.apply(r20, r15, [r8, r19, r18]);
              r17 = r17[8];
              r19 = r17.bytes;
              if (r19) { block = 196; continue; }
              r17 = r1[5];
              r19 = r17[4];
            case 196:
              handler = 1283;
              r17 = r1[5];
              r18 = r1[6];
              r17[9] = r19;
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[16];
              r18 = Reflect.apply(r19, r15, [r18]);
              r19 = r18.noteTransfer;
              r18 = {bytes: null, category: "image", detail: "imageUpload", line: null};
              r20 = r17[9];
              r18.bytes = r20;
              r17 = r17[3];
              r17 = r17.line;
              r1[4] = r17;
              if (!(r17 == r9)) { block = 271; continue; }
              r1[4] = r10;
            case 271:
              handler = 1283;
              r17 = r1[5];
              r20 = r1[4];
              r18.line = r20;
              r18 = Reflect.apply(r19, r15, [r18]);
              r18 = {uploadId: null, name: null, mediaType: null, bytes: null};
              r19 = r17[8];
              r19 = r19.uploadId;
              r18.uploadId = r19;
              r17 = r17[8];
              r19 = r17.name;
              if (r19) { block = 332; continue; }
              r17 = r1[5];
              r19 = r17[5];
            case 332:
              handler = 1283;
              r17 = r1[5];
              r18.name = r19;
              r19 = r17[1];
              r19 = r19.mediaType;
              r18.mediaType = r19;
              r17 = r17[9];
              r18.bytes = r17;
              r1[8] = r16;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r18;
              return r17;
            case 384:
              handler = 1283;
              r1[8] = r16;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 407:
              handler = 1283;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 416:
              handler = 1283;
              if (r3 === r5) { block = 639; continue; }
              if (r3 === r4) { block = 616; continue; }
              r17 = r1[5];
              r18 = r1[6];
              r17[7] = r0;
              r20 = r18[27];
              r19 = r17[0];
              r18 = {name: null, total: null, identity: null, read: null, groupSize: 1};
              r21 = r17[5];
              r18.name = r21;
              r21 = r17[4];
              r18.total = r21;
              r21 = {path: null, size: null, mtime: null, dest: null};
              r22 = r17[6];
              r21.path = r22;
              r22 = r17[4];
              r21.size = r22;
              r22 = H.globalValue("Number");
              r17 = r17[7];
              if (!r17) { block = 529; continue; }
              r23 = r1[5];
              r23 = r23[7];
              r17 = r23.lastModified;
            case 529:
              handler = 1283;
              r22 = Reflect.apply(r22, r15, [r17]);
              if (r22) { block = 539; continue; }
              r22 = 0;
            case 539:
              handler = 1283;
              r17 = r1[5];
              r21.mtime = r22;
              r22 = r17[3];
              r22 = r22.dest;
              r21.dest = r22;
              r18.identity = r21;
              r21 = make37512(r17);
              r21 = Reflect.apply(r21, r15, []);
              r18.read = r21;
              r17 = r17[3];
              r18 = Reflect.apply(r20, r15, [r19, r18, r17]);
              r1[9] = r11;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 616:
              handler = 1283;
              r1[8] = r16;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 639:
              handler = 1283;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 648:
              handler = 1283;
              r17 = r1[5];
              r18 = r1[6];
              r19 = r1[7];
              r6 = r19;
              r1[8] = r16;
              r17[10] = r19;
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[17];
              r18 = Reflect.apply(r19, r15, [r18]);
              r18 = r18.parksInOutbox;
              r17 = r17[10];
              r17 = Reflect.apply(r18, r15, [r17]);
              if (r17) { block = 824; continue; }
              r20 = r1[5];
              r21 = r1[6];
              r18 = r21[0];
              r17 = r21[1];
              r17 = r17[15];
              r17 = Reflect.apply(r18, r15, [r17]);
              r19 = r17.reportTransferFailure;
              r18 = r20[10];
              r17 = {operation: "upload", name: null, stage: "native", sourcePath: null, bytes: null};
              r22 = r20[1];
              r22 = r22.name;
              r17.name = r22;
              r22 = r21[0];
              r21 = r21[1];
              r21 = r21[0];
              r21 = Reflect.apply(r22, r15, [r21]);
              r22 = r21.localPathOf;
              r21 = r20[1];
              r21 = r21.path;
              r21 = Reflect.apply(r22, r15, [r21]);
              r17.sourcePath = r21;
              r20 = r20[1];
              r20 = r20.bytes;
              r17.bytes = r20;
              r17 = Reflect.apply(r19, r15, [r18, r17]);
            case 824:
              handler = 1283;
              r17 = r1[5];
              r17 = r17[10];
              throw r17;
            case 834:
              handler = 1283;
              if (r3 === r5) { block = 1131; continue; }
              if (r3 === r4) { block = 1112; continue; }
              r17 = r1[5];
              r1[8] = r5;
              r20 = H.globalValue("Math");
              r19 = r20.max;
              r22 = H.globalValue("Math");
              r21 = r22.floor;
              r18 = r17[1];
              r18 = r18.bytes;
              r18 = Reflect.apply(r21, r22, [r18]);
              r18 = Reflect.apply(r19, r20, [r16, r18]);
              r17[4] = r18;
              r17 = r17[4];
              if (r17 <= r16) { block = 1065; continue; }
              r17 = r1[5];
              r18 = r1[6];
              r21 = r18[24];
              r19 = r17[1];
              r20 = r19.name;
              r19 = r17[1];
              r19 = r19.mediaType;
              r19 = Reflect.apply(r21, r15, [r20, r19]);
              r17[5] = r19;
              r20 = r18[0];
              r19 = r18[1];
              r19 = r19[0];
              r19 = Reflect.apply(r20, r15, [r19]);
              r20 = r19.localPathOf;
              r19 = r17[1];
              r19 = r19.path;
              r19 = Reflect.apply(r20, r15, [r19]);
              r17[6] = r19;
              r18 = r18[3];
              r18 = r18.default;
              r19 = r18.fs;
              r18 = r19.stat;
              r17 = r17[6];
              r19 = Reflect.apply(r18, r19, [r17]);
              r18 = r19.catch;
              r17 = make37511(r15);
              r18 = Reflect.apply(r18, r19, [r17]);
              r1[9] = r7;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 1065:
              handler = 1283;
              r17 = r1[6];
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[4];
              r17 = Reflect.apply(r18, r15, [r17]);
              r17 = r17.UploadTerminalError;
              r18 = void 0;
              r27 = r18;
              r26 = r13;
              r17 = Reflect.construct(r17, [r26]);
              r17 = H.isObject(r17) ? r17 : r18;
              throw r17;
            case 1112:
              handler = 1283;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 1131:
              handler = 1283;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 1140:
              handler = 1283;
              if (r3 === r5) { block = 1274; continue; }
              if (r3 === r4) { block = 1255; continue; }
              r1[6] = r14;
              r17 = H.scope(r14);
              r1[5] = r17;
              r17[3] = r15;
              r18 = r1[0];
              r17[0] = r18;
              r18 = r1[1];
              r17[1] = r18;
              r18 = r1[2];
              r17[2] = r18;
              r18 = r1[3];
              if (!(r18 === r15)) { block = 1204; continue; }
              r18 = {};
            case 1204:
              handler = 1283;
              r17[3] = r18;
              r17[4] = r15;
              r17[5] = r15;
              r17[6] = r15;
              r17[7] = r15;
              r17[8] = r15;
              r17[9] = r15;
              r1[9] = r5;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r17 = {value: void 0, done: false};
              return r17;
            case 1255:
              handler = 1283;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 1274:
              handler = 1283;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 1283:
              handler = -1;
              r17 = caught;
              r6 = r17;
              r1[7] = r17;
              r17 = r1[8];
              if (r16 === r17) { block = 1309; continue; }
              r1[9] = r4;
              block = 68; continue;
            case 1309:
              handler = -1;
              r2 = r7;
              r1[10] = r7;
              throw r6;
            case 1318:
              handler = -1;
              if (r3 === r5) { block = 1350; continue; }
              if (r3 === r4) { block = 1338; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1338:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1350:
              handler = -1;
              throw r0;
            case 1352:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[10] = r0;
              r26 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r26);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34211 · ?anon_0_
  function make34211(env) {
    return H.capture(function fn34211(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39;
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
              if (r0 === r4) { block = 1479; continue; }
              r0 = arg2;
              r3 = arg1;
              r21 = r2;
              r7 = 3;
              r5 = 1;
              r20 = 0;
              r19 = void 0;
              r18 = env.p;
              r17 = "prepare";
              r16 = null;
              r15 = 4;
              r14 = "err.raw";
              r13 = 5;
              r12 = "native";
              r11 = globalThis;
              r10 = "";
              r9 = "unknown";
              r8 = "upload";
              if (r21 === r7) { block = 1445; continue; }
            case 83:
              handler = 1397;
              r2 = r4;
              r1[9] = r4;
              r21 = r1[8];
              if (r20 === r21) { block = 1270; continue; }
              if (r5 === r21) { block = 1103; continue; }
              if (r4 === r21) { block = 891; continue; }
              if (r7 === r21) { block = 780; continue; }
              if (r15 === r21) { block = 411; continue; }
              if (r3 === r5) { block = 402; continue; }
              if (r3 === r4) { block = 379; continue; }
              r21 = r1[4];
              r22 = r1[5];
              r21[7] = r0;
              r24 = r22[0];
              r23 = r22[1];
              r23 = r23[15];
              r23 = Reflect.apply(r24, r19, [r23]);
              r25 = r23.resolveTransferFailure;
              r23 = r21[1];
              r24 = r23.name;
              r23 = r21[4];
              r23 = Reflect.apply(r25, r19, [r8, r24, r23]);
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[16];
              r22 = Reflect.apply(r23, r19, [r22]);
              r23 = r22.noteTransfer;
              r22 = {bytes: null, category: "file", detail: "fileUpload", line: null};
              r24 = r21[7];
              r24 = r24.bytes;
              r22.bytes = r24;
              r21 = r21[2];
              r21 = r21.line;
              r1[3] = r21;
              if (!(r21 == r16)) { block = 266; continue; }
              r1[3] = r9;
            case 266:
              handler = 1397;
              r21 = r1[4];
              r24 = r1[3];
              r22.line = r24;
              r22 = Reflect.apply(r23, r19, [r22]);
              r22 = {name: null, path: null, bytes: null, resumeKey: null};
              r23 = r21[7];
              r23 = r23.name;
              r22.name = r23;
              r21 = r21[7];
              r23 = r21.path;
              if (r23) { block = 321; continue; }
              r23 = r10;
            case 321:
              handler = 1397;
              r21 = r1[4];
              r22.path = r23;
              r23 = r21[7];
              r23 = r23.bytes;
              r22.bytes = r23;
              r21 = r21[7];
              r21 = r21.resumeKey;
              r22.resumeKey = r21;
              r1[7] = r20;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r22;
              return r21;
            case 379:
              handler = 1397;
              r1[7] = r20;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 402:
              handler = 1397;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 411:
              handler = 1397;
              if (r3 === r5) { block = 771; continue; }
              if (r3 === r4) { block = 748; continue; }
              r21 = r1[4];
              r21[5] = r0;
              r1[7] = r5;
              r22 = H.globalValue("Number");
              r21 = r21[5];
              if (!r21) { block = 463; continue; }
              r23 = r1[4];
              r23 = r23[5];
              r21 = r23.size;
            case 463:
              handler = 1397;
              r23 = Reflect.apply(r22, r19, [r21]);
              if (r23) { block = 473; continue; }
              r23 = 0;
            case 473:
              handler = 1397;
              r21 = r1[4];
              r22 = r1[5];
              r21[6] = r23;
              r21[3] = r12;
              r24 = r22[27];
              r23 = r21[0];
              r22 = {name: null, total: null, identity: null, read: null, groupSize: null};
              r25 = r21[1];
              r25 = r25.name;
              r22.name = r25;
              r25 = r21[6];
              r22.total = r25;
              r26 = {path: null, size: null, mtime: null, dest: null};
              r25 = r21[4];
              r26.path = r25;
              r25 = r21[6];
              r26.size = r25;
              r25 = H.globalValue("Number");
              r21 = r21[5];
              if (!r21) { block = 581; continue; }
              r27 = r1[4];
              r27 = r27[5];
              r21 = r27.lastModified;
            case 581:
              handler = 1397;
              r25 = Reflect.apply(r25, r19, [r21]);
              if (r25) { block = 591; continue; }
              r25 = 0;
            case 591:
              handler = 1397;
              r21 = r1[4];
              r26.mtime = r25;
              r25 = r21[2];
              r25 = r25.dest;
              r26.dest = r25;
              r21 = r21[2];
              r21 = r21.transferId;
              if (r21) { block = 630; continue; }
              r27 = {};
              block = 657; continue;
            case 630:
              handler = 1397;
              r25 = r1[4];
              r21 = {transferId: null};
              r25 = r25[2];
              r25 = r25.transferId;
              r21.transferId = r25;
              r27 = r21;
            case 657:
              handler = 1397;
              r21 = r1[4];
              r25 = r1[5];
              r31 = r26;
              r30 = r27;
              r27 = H.spread(r31, r30);
              r22.identity = r26;
              r28 = r25[25];
              r27 = r21[4];
              r26 = r21[6];
              r25 = r25[12];
              r26 = Reflect.apply(r28, r19, [r27, r26, r25]);
              r22.read = r26;
              r22.groupSize = r25;
              r21 = r21[2];
              r22 = Reflect.apply(r24, r19, [r23, r22, r21]);
              r1[8] = r13;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 748:
              handler = 1397;
              r1[7] = r20;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 771:
              handler = 1397;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 780:
              handler = 1397;
              r22 = r1[4];
              r24 = r1[5];
              r21 = r1[6];
              r6 = r21;
              r1[7] = r5;
              r22[8] = r21;
              r23 = r24[0];
              r21 = r24[1];
              r21 = r21[4];
              r21 = Reflect.apply(r23, r19, [r21]);
              r23 = r21.UploadTerminalError;
              r21 = {message: null};
              r25 = r24[0];
              r24 = r24[1];
              r24 = r24[5];
              r24 = Reflect.apply(r25, r19, [r24]);
              r24 = r24.errMsg;
              r22 = r22[8];
              r22 = Reflect.apply(r24, r19, [r22]);
              r21.message = r22;
              r22 = void 0;
              r32 = r22;
              r31 = r14;
              r30 = r21;
              r21 = Reflect.construct(r23, [r31, r30]);
              r21 = H.isObject(r21) ? r21 : r22;
              throw r21;
            case 891:
              handler = 1397;
              r21 = r1[4];
              r22 = r1[5];
              r23 = r1[6];
              r6 = r23;
              r1[7] = r20;
              r21[9] = r23;
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[17];
              r22 = Reflect.apply(r23, r19, [r22]);
              r22 = r22.parksInOutbox;
              r21 = r21[9];
              r21 = Reflect.apply(r22, r19, [r21]);
              if (r21) { block = 1093; continue; }
              r24 = r1[4];
              r21 = r1[5];
              r22 = r21[0];
              r21 = r21[1];
              r21 = r21[15];
              r21 = Reflect.apply(r22, r19, [r21]);
              r23 = r21.reportTransferFailure;
              r22 = r24[9];
              r21 = {operation: "upload", name: null, stage: null, sourcePath: null, destinationPath: null, sessionId: null};
              r25 = r24[1];
              r25 = r25.name;
              r21.name = r25;
              r25 = r24[3];
              r21.stage = r25;
              r25 = r24[4];
              r21.sourcePath = r25;
              r24 = r24[2];
              r24 = r24.dest;
              r26 = r24 == r16;
              r25 = void 0;
              if (r26) { block = 1051; continue; }
              r25 = r24.destPath;
            case 1051:
              handler = 1397;
              r24 = r1[4];
              r21.destinationPath = r25;
              r24 = r24[2];
              r25 = r24.dest;
              r26 = r25 == r16;
              r24 = void 0;
              if (r26) { block = 1083; continue; }
              r24 = r25.sessionId;
            case 1083:
              handler = 1397;
              r21.sessionId = r24;
              r21 = Reflect.apply(r23, r19, [r22, r21]);
            case 1093:
              handler = 1397;
              r21 = r1[4];
              r21 = r21[9];
              throw r21;
            case 1103:
              handler = 1397;
              if (r3 === r5) { block = 1261; continue; }
              if (r3 === r4) { block = 1242; continue; }
              r22 = r1[4];
              r21 = r1[5];
              r22[3] = r17;
              r23 = r21[0];
              r21 = r21[1];
              r21 = r21[0];
              r21 = Reflect.apply(r23, r19, [r21]);
              r23 = r21.localPathOf;
              r21 = r22[1];
              r21 = r21.uri;
              r21 = Reflect.apply(r23, r19, [r21]);
              r22[4] = r21;
              r21 = r1[4];
              r21[5] = r16;
              r22 = r1[5];
              r1[7] = r4;
              r22 = r22[3];
              r22 = r22.default;
              r23 = r22.fs;
              r22 = r23.stat;
              r21 = r21[4];
              r22 = Reflect.apply(r22, r23, [r21]);
              r1[8] = r15;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 1242:
              handler = 1397;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 1261:
              handler = 1397;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 1270:
              handler = 1397;
              if (r3 === r5) { block = 1388; continue; }
              if (r3 === r4) { block = 1369; continue; }
              r1[5] = r18;
              r21 = H.scope(null);
              r1[4] = r21;
              r21[2] = r19;
              r22 = r1[0];
              r21[0] = r22;
              r22 = r1[1];
              r21[1] = r22;
              r22 = r1[2];
              if (!(r22 === r19)) { block = 1322; continue; }
              r22 = {};
            case 1322:
              handler = 1397;
              r21[2] = r22;
              r21[3] = r19;
              r21[4] = r19;
              r21[5] = r19;
              r21[6] = r19;
              r21[7] = r19;
              r1[8] = r5;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r21 = {value: void 0, done: false};
              return r21;
            case 1369:
              handler = 1397;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 1388:
              handler = 1397;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 1397:
              handler = -1;
              r21 = caught;
              r6 = r21;
              r1[6] = r21;
              r21 = r1[7];
              if (r20 === r21) { block = 1436; continue; }
              if (r5 === r21) { block = 1427; continue; }
              r1[8] = r7;
              block = 83; continue;
            case 1427:
              handler = -1;
              r1[8] = r4;
              block = 83; continue;
            case 1436:
              handler = -1;
              r2 = r7;
              r1[9] = r7;
              throw r6;
            case 1445:
              handler = -1;
              if (r3 === r5) { block = 1477; continue; }
              if (r3 === r4) { block = 1465; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1465:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1477:
              handler = -1;
              throw r0;
            case 1479:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
              r31 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r31);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34212 · ?anon_0_
  function make34212(env) {
    return H.capture(function fn34212(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 456; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 419; continue; }
              handler = 408;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 157; continue; }
              r5 = 1;
              if (r5 === r7) { block = 118; continue; }
              if (r3 === r5) { block = 109; continue; }
              if (r3 === r4) { block = 90; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 90:
              handler = 408;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 109:
              handler = 408;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 118:
              handler = 408;
              if (r3 === r5) { block = 148; continue; }
              if (!(r3 === r4)) { block = 253; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 148:
              handler = 408;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 157:
              handler = 408;
              r5 = 1;
              if (r3 === r5) { block = 399; continue; }
              if (r3 === r4) { block = 380; continue; }
              r7 = env.p;
              r1[2] = r7;
              r8 = H.scope(null);
              r1[1] = r8;
              r9 = r1[0];
              r8[0] = r9;
              if (r9) { block = 221; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r8 = {value: void 0, done: true};
              return r8;
            case 221:
              handler = 408;
              r11 = r7[0];
              r8 = r7[1];
              r10 = r8[9];
              r8 = void 0;
              r10 = Reflect.apply(r11, r8, [r10]);
              r10 = r10.canAcknowledgeNativeUploadResume;
              r10 = Reflect.apply(r10, r8, []);
              if (r10) { block = 325; continue; }
            case 253:
              handler = 408;
              r10 = r1[1];
              r11 = r1[2];
              r13 = r11[0];
              r11 = r11[1];
              r11 = r11[11];
              r12 = void 0;
              r11 = Reflect.apply(r13, r12, [r11]);
              r11 = r11.forgetUploadResume;
              r10 = r10[0];
              r11 = Reflect.apply(r11, r12, [r10]);
              r1[3] = r4;
              r10 = 1;
              r2 = r10;
              r1[4] = r10;
              handler = -1;
              r10 = {value: null, done: false};
              r10.value = r11;
              return r10;
            case 325:
              handler = 408;
              r10 = r7[0];
              r7 = r7[1];
              r7 = r7[9];
              r7 = Reflect.apply(r10, r8, [r7]);
              r7 = r7.acknowledgeNativeUploadResume;
              r7 = Reflect.apply(r7, r8, [r9]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 380:
              handler = 408;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 399:
              handler = 408;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 408:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 419:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 454; continue; }
              if (r3 === r4) { block = 442; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 442:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 454:
              handler = -1;
              throw r0;
            case 456:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F37495
  function make37495(env) {
    return H.capture(function fn37495() {
      return void 0;
    }, env);
  }

  // F37496 · ?anon_0_
  function make37496(env) {
    return H.capture(function fn37496(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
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
              if (r0 === r4) { block = 592; continue; }
              r0 = arg2;
              r3 = arg1;
              r14 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = globalThis;
              r11 = void 0;
              r10 = env.p;
              r9 = r10.p;
              r8 = "err.raw";
              if (r14 === r7) { block = 558; continue; }
            case 59:
              handler = 523;
              r2 = r4;
              r1[7] = r4;
              r14 = r1[6];
              if (r13 === r14) { block = 249; continue; }
              if (r5 === r14) { block = 142; continue; }
              if (r3 === r5) { block = 133; continue; }
              if (r3 === r4) { block = 110; continue; }
              r14 = r1[3];
              r14 = r14.p;
              r14[5] = r0;
              r1[5] = r13;
              block = 313; continue;
            case 110:
              handler = 523;
              r1[5] = r13;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 133:
              handler = 523;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 142:
              handler = 523;
              r15 = r1[2];
              r14 = r1[3];
              r16 = r1[4];
              r6 = r16;
              r1[5] = r13;
              r15[2] = r16;
              r14 = r14.p.p;
              r18 = r14[0];
              r17 = r14[1];
              r14 = r17[4];
              r14 = Reflect.apply(r18, r11, [r14]);
              r16 = r14.UploadTerminalError;
              r14 = {message: null};
              r17 = r17[5];
              r17 = Reflect.apply(r18, r11, [r17]);
              r17 = r17.errMsg;
              r15 = r15[2];
              r15 = Reflect.apply(r17, r11, [r15]);
              r14.message = r15;
              r15 = void 0;
              r24 = r15;
              r23 = r8;
              r22 = r14;
              r14 = Reflect.construct(r16, [r23, r22]);
              r14 = H.isObject(r14) ? r14 : r15;
              throw r14;
            case 249:
              handler = 523;
              if (r3 === r5) { block = 514; continue; }
              if (r3 === r4) { block = 495; continue; }
              r1[3] = r10;
              r14 = H.scope(null);
              r1[2] = r14;
              r19 = r1[0];
              r14[0] = r19;
              r15 = r1[1];
              r14[1] = r15;
              r14 = r9[3];
              if (r19 < r14) { block = 379; continue; }
              r16 = r19 + r15;
              r14 = r9[4];
              if (r16 > r14) { block = 379; continue; }
            case 313:
              handler = 523;
              r14 = r1[2];
              r16 = r1[3];
              r17 = r16.p.p;
              r18 = r17[17];
              r16 = r16.p;
              r17 = r16[5];
              r20 = r14[0];
              r16 = r16[3];
              r16 = r20 - r16;
              r14 = r14[1];
              r16 = Reflect.apply(r18, r11, [r17, r16, r14]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r16;
              return r14;
            case 379:
              handler = 523;
              r18 = H.globalValue("Math");
              r17 = r18.min;
              r14 = r9[2];
              r16 = r15 * r14;
              r14 = r10.p.p;
              r15 = r14[13];
              r15 = Reflect.apply(r17, r18, [r16, r15]);
              r9[3] = r19;
              r18 = H.globalValue("Math");
              r17 = r18.min;
              r16 = r9[1];
              r15 = r19 + r15;
              r17 = Reflect.apply(r17, r18, [r16, r15]);
              r9[4] = r17;
              r1[5] = r5;
              r16 = r14[15];
              r15 = r9[0];
              r14 = r9[3];
              r15 = Reflect.apply(r16, r11, [r15, r14, r17]);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 495:
              handler = 523;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 514:
              handler = 523;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 523:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[4] = r14;
              r14 = r1[5];
              if (r13 === r14) { block = 549; continue; }
              r1[6] = r5;
              block = 59; continue;
            case 549:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 558:
              handler = -1;
              if (r3 === r5) { block = 590; continue; }
              if (r3 === r4) { block = 578; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 578:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 590:
              handler = -1;
              throw r0;
            case 592:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r23 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r23);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37497
  function make37497(env) {
    return H.capture(function fn37497() {
      const get_p = env.p;
      const value = get_p[31];
      const value2 = env[0];
      const value3 = env[1];
      const value4 = env[2];
      return value(value2, value3, value4);
    }, env);
  }

  // F37498
  function make37498(env) {
    return H.capture(function fn37498() {
      const get_p = env.p;
      const value = get_p[33];
      const value2 = env[0];
      const value3 = env[1];
      const value4 = env[2];
      return value(value2, value3, value4);
    }, env);
  }

  // F37499
  function make37499(env) {
    return H.capture(function fn37499() {
      env[3] = true;
      return void 0;
    }, env);
  }

  // F37500
  function make37500(env) {
    return H.capture(function fn37500() {
      return void 0;
    }, env);
  }

  // F37501
  function make37501(env) {
    return H.capture(function fn37501(arg1) {
      var r0, r1, r2;
      r2 = "restored";
      r1 = arg1;
      if (!(!(r1 === r2))) {
        r1 = env;
        r0 = true;
        r1[3] = r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F37502 · onWaiting
  function make37502(env) {
    return H.capture(function onWaiting(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r6 = r2[1];
      r5 = r6.onWaiting;
      r0 = null;
      r1 = r5 == r0;
      r0 = void 0;
      r2 = void 0;
      if (!(r1)) {
        r4 = arg1;
        r3 = globalThis;
        r7 = H.globalValue("Boolean");
        r3 = r6.wakeKey;
        r3 = Reflect.apply(r7, r0, [r3]);
        r2 = Reflect.apply(r5, r6, [r4, r3]);
      }
      return r2;
    }, env);
  }

  // F37503 · shouldStop
  function make37503(env) {
    return H.capture(function shouldStop() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r5 = r2[1];
      r4 = r5.shouldStop;
      r0 = null;
      r0 = r4 == r0;
      r3 = void 0;
      if (!(r0)) {
        r3 = Reflect.apply(r4, r5, []);
      }
      r0 = true;
      r0 = r3 === r0;
      if (!(r0)) {
        r0 = r2[3];
      }
      return r0;
    }, env);
  }

  // F37504
  function make37504(env) {
    return H.capture(function fn37504() {
      const value = env[0];
      const get_uploadBegin = value.uploadBegin;
      const value2 = env[1];
      const get_name = value2.name;
      const get_total = value2.total;
      const value3 = env[2];
      const get_dest = value3.dest;
      return Reflect.apply(get_uploadBegin, value, [get_name, get_total, get_dest]);
    }, env);
  }

  // F37505
  function make37505(env) {
    return H.capture(function fn37505(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r5 = r1[2];
      r4 = r5.onProgress;
      r0 = null;
      r0 = r4 == r0;
      r1 = void 0;
      if (!(r0)) {
        r3 = arg1;
        r2 = arg2;
        r1 = Reflect.apply(r4, r5, [r3, r2]);
      }
      return r1;
    }, env);
  }

  // F37506 · report
  function make37506(env) {
    return H.capture(function report() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = arguments[0];
      r0 = void 0;
      if (!(!(r3 === r0))) {
        r3 = false;
      }
      r2 = env;
      r7 = r2[15];
      if (!(r7)) {
        return r0;
      }
      r6 = r7.push;
      r5 = r2[6];
      r4 = r2[1];
      r4 = r4.total;
      r4 = Reflect.apply(r6, r7, [r5, r4]);
      if (r3) {
        r3 = r2[15];
        r2 = r3.flush;
        r2 = Reflect.apply(r2, r3, []);
      }
      return r0;
    }, env);
  }

  // F37507
  function make37507(env) {
    return H.capture(function fn37507() {
      const value = env[0];
      const get_uploadFinish = value.uploadFinish;
      const value2 = env[4];
      return Reflect.apply(get_uploadFinish, value, [value2]);
    }, env);
  }

  // F37508
  function make37508(env) {
    return H.capture(function fn37508() {
      return void 0;
    }, env);
  }

  // F37509
  function make37509(env) {
    return H.capture(function fn37509() {
      return null;
    }, env);
  }

  // F37510
  function make37510(env) {
    return H.capture(function fn37510() {
      return null;
    }, env);
  }

  // F37511
  function make37511(env) {
    return H.capture(function fn37511() {
      return null;
    }, env);
  }

  // F37512
  function make37512(env) {
    return H.capture(function fn37512() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make38588(scope);
      const value3 = get_default(value2);
      scope[0] = value3;
      return make38589(scope);
    }, env);
  }

  // F38588
  function make38588(env) {
    return H.capture(function fn38588(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make39072(scope));
    }, env);
  }

  // F38589 · read
  function make38589(env) {
    return H.capture(function read(arg1, arg2) {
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

  // F39072 · ?anon_0_
  function make39072(env) {
    return H.capture(function fn39072(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 354; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 317; continue; }
              handler = 306;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 190; continue; }
              r5 = 1;
              if (r3 === r5) { block = 181; continue; }
              if (r3 === r4) { block = 162; continue; }
              r5 = r1[2];
              r5[0] = r0;
              r7 = r5[0];
              if (r7) { block = 139; continue; }
              r7 = r1[3];
              r7 = r7.p.p;
              r9 = r7[0];
              r7 = r7[1];
              r8 = r7[4];
              r7 = void 0;
              r7 = Reflect.apply(r9, r7, [r8]);
              r9 = r7.UploadTerminalError;
              r8 = void 0;
              r14 = "err.upload.emptyImage";
              r15 = r8;
              r7 = Reflect.construct(r9, [r14]);
              r7 = H.isObject(r7) ? r7 : r8;
              throw r7;
            case 139:
              handler = 306;
              r7 = r5[0];
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 162:
              handler = 306;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 181:
              handler = 306;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 190:
              handler = 306;
              r5 = 1;
              if (r3 === r5) { block = 297; continue; }
              if (r3 === r4) { block = 278; continue; }
              r7 = env.p;
              r1[3] = r7;
              r8 = H.scope(null);
              r1[2] = r8;
              r11 = r1[0];
              r10 = r1[1];
              r9 = void 0;
              r8[0] = r9;
              r7 = r7.p;
              r8 = r7[2];
              r7 = r7[6];
              r7 = Reflect.apply(r8, r9, [r7, r11, r10]);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 278:
              handler = 306;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 297:
              handler = 306;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 306:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 317:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 352; continue; }
              if (r3 === r4) { block = 340; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 340:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 352:
              handler = -1;
              throw r0;
            case 354:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  return make2438(void 0);
};
