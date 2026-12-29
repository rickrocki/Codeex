// Metro 2435 · uploadTransportOf
module.exports = function(H) {
  // F2436
  function make2436(env) {
    return H.capture(function module2435(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_uploadTransportOf = make16808(void 0);
      scope[4] = fn_uploadTransportOf;
      scope[5] = make16810(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.IMAGE_UPLOAD_BUDGET_MS = void 0;
      exports.buildImageParts = make16809(scope);
      exports.uploadTransportOf = fn_uploadTransportOf;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      exports.IMAGE_UPLOAD_BUDGET_MS = 180000;
      scope[3] = 180000;
      return void 0;
    }, env);
  }

  // F16808 · uploadTransportOf
  function make16808(env) {
    return H.capture(function uploadTransportOf(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = {uploadBegin: null, uploadChunk: null, uploadFinish: null, nativeUpload: null};
      value.uploadBegin = make27283(scope);
      value.uploadChunk = make27284(scope);
      value.uploadFinish = make27285(scope);
      value.nativeUpload = make27286(scope);
      return value;
    }, env);
  }

  // F16809 · buildImageParts
  function make16809(env) {
    return H.capture(function buildImageParts(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[5];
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

  // F16810 · _buildImageParts
  function make16810(env) {
    return H.capture(function _buildImageParts() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27287(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[5] = r2;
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

  // F27283 · uploadBegin
  function make27283(env) {
    return H.capture(function uploadBegin(arg1, arg2) {
      const value = env[0];
      const get_uploadBegin = value.uploadBegin;
      return Reflect.apply(get_uploadBegin, value, [arg1, arg2]);
    }, env);
  }

  // F27284 · uploadChunk
  function make27284(env) {
    return H.capture(function uploadChunk(arg1, arg2, arg3) {
      const value = env[0];
      const get_uploadChunk = value.uploadChunk;
      return Reflect.apply(get_uploadChunk, value, [arg1, arg2, arg3]);
    }, env);
  }

  // F27285 · uploadFinish
  function make27285(env) {
    return H.capture(function uploadFinish(arg1) {
      const value = env[0];
      const get_uploadFinish = value.uploadFinish;
      return Reflect.apply(get_uploadFinish, value, [arg1]);
    }, env);
  }

  // F27286 · nativeUpload
  function make27286(env) {
    return H.capture(function nativeUpload(arg1, arg2) {
      const value = env[0];
      const get_nativeUpload = value.nativeUpload;
      return Reflect.apply(get_nativeUpload, value, [arg1, arg2]);
    }, env);
  }

  // F27287
  function make27287(env) {
    return H.capture(function fn27287(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[15] = 0;
      scope[16] = 0;
      scope[13] = 0;
      return H.generator(make34195(scope));
    }, env);
  }

  // F34195 · ?anon_0_
  function make34195(env) {
    return H.capture(function fn34195(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[16];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1543; continue; }
              r0 = arg2;
              r3 = arg1;
              r24 = r2;
              r7 = 3;
              r5 = 1;
              r23 = 5;
              r22 = 0;
              r21 = void 0;
              r20 = 4;
              r19 = "iterator.next() did not return an object";
              r18 = Symbol;
              r17 = "iterator is not an object";
              r16 = env.p;
              r15 = "/upload/chunk";
              r14 = "POST";
              r13 = true;
              r12 = null;
              r11 = "iterator.return() did not return an object";
              r10 = "return";
              r9 = "iterator.throw() did not return an object";
              r8 = "throw";
              if (r24 === r7) { block = 1509; continue; }
            case 106:
              handler = 1435;
              r2 = r4;
              r1[16] = r4;
              r24 = r1[15];
              if (r22 === r24) { block = 779; continue; }
              if (r5 === r24) { block = 719; continue; }
              if (r4 === r24) { block = 561; continue; }
              if (r7 === r24) { block = 541; continue; }
              if (r20 === r24) { block = 264; continue; }
              r33 = r1[10];
              r26 = r1[14];
              r6 = r26;
              r1[13] = r7;
              r32 = r8;
              r25 = H.method(r33, r32);
              if (r25 === r21) { block = 224; continue; }
              r24 = r1[10];
              r24 = Reflect.apply(r25, r24, [r26]);
              r33 = r24;
              r32 = r9;
              r25 = H.verify(r33, r32);
              r25 = r24.done;
              if (r25) { block = 215; continue; }
              r1[15] = r20;
              r2 = r5;
              r1[16] = r5;
              handler = -1;
              return r24;
            case 215:
              handler = 1435;
              r1[8] = r24;
              block = 1277; continue;
            case 224:
              handler = 1435;
              r33 = r1[10];
              r32 = r10;
              r25 = H.method(r33, r32);
              if (r25 === r21) { block = 254; continue; }
              r24 = r1[10];
              r33 = Reflect.apply(r25, r24, []);
              r32 = r11;
              r24 = H.verify(r33, r32);
            case 254:
              handler = 1435;
              r33 = "yield* delegate must have a .throw() method";
              r24 = H.invalid(r33);
            case 264:
              handler = 1435;
              r1[13] = r20;
              if (r3 === r5) { block = 532; continue; }
              r1[7] = r0;
              if (r3 === r4) { block = 295; continue; }
              r1[13] = r7;
              r27 = r0;
              block = 1229; continue;
            case 295:
              handler = 1435;
              r1[7] = r0;
              r1[13] = r7;
              r33 = r1[10];
              r32 = r10;
              r26 = H.method(r33, r32);
              if (r26 === r21) { block = 451; continue; }
              r25 = r1[10];
              r24 = r1[7];
              r24 = Reflect.apply(r26, r25, [r24]);
              r33 = r24;
              r32 = r11;
              r25 = H.verify(r33, r32);
              r25 = r24.done;
              if (r25) { block = 365; continue; }
              r1[15] = r20;
              r2 = r5;
              r1[16] = r5;
              handler = -1;
              return r24;
            case 365:
              handler = 1435;
              r25 = r24.value;
              r1[13] = r4;
              r24 = r1[3];
              H.close(r24, false);
              r1[13] = r22;
              r24 = r1[11];
              r26 = r24[8];
              if (!r26) { block = 432; continue; }
              r26 = r1[12];
              r28 = r26[0];
              r26 = r26[1];
              r26 = r26[3];
              r26 = Reflect.apply(r28, r21, [r26]);
              r26 = r26.clearUploadProgress;
              r24 = r24[8];
              r24 = Reflect.apply(r26, r21, [r24]);
            case 432:
              handler = 1435;
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r24 = {value: null, done: true};
              r24.value = r25;
              return r24;
            case 451:
              handler = 1435;
              r1[13] = r4;
              r24 = r1[3];
              H.close(r24, false);
              r1[13] = r22;
              r24 = r1[11];
              r25 = r24[8];
              if (!r25) { block = 513; continue; }
              r25 = r1[12];
              r26 = r25[0];
              r25 = r25[1];
              r25 = r25[3];
              r25 = Reflect.apply(r26, r21, [r25]);
              r25 = r25.clearUploadProgress;
              r24 = r24[8];
              r24 = Reflect.apply(r25, r21, [r24]);
            case 513:
              handler = 1435;
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r24 = {value: null, done: true};
              r24.value = r0;
              return r24;
            case 532:
              handler = 1435;
              r2 = r7;
              r1[16] = r7;
              throw r0;
            case 541:
              handler = 1435;
              r24 = r1[14];
              r6 = r24;
              r1[13] = r4;
              r25 = r1[3];
              H.close(r25, true);
              throw r24;
            case 561:
              handler = 1435;
              r25 = r1[11];
              r24 = r1[12];
              r26 = r1[14];
              r6 = r26;
              r1[13] = r5;
              r25[15] = r26;
              r25 = r25[15];
              r26 = r24[0];
              r24 = r24[1];
              r24 = r24[7];
              r24 = Reflect.apply(r26, r21, [r24]);
              r24 = r24.UploadCancelledError;
              r24 = r25 instanceof r24;
              if (!r24) { block = 664; continue; }
              r24 = r1[11];
              r26 = r24[2];
              r25 = r26.shouldStop;
              r28 = r25 == r12;
              r24 = void 0;
              if (r28) { block = 645; continue; }
              r24 = Reflect.apply(r25, r26, []);
            case 645:
              handler = 1435;
              if (r24 === r13) { block = 709; continue; }
              r24 = r1[11];
              r24 = r24[10];
              r24 = Reflect.apply(r24, r21, []);
              if (r24) { block = 674; continue; }
            case 664:
              handler = 1435;
              r24 = r1[11];
              r24 = r24[15];
              throw r24;
            case 674:
              handler = 1435;
              r24 = r1[12];
              r25 = r24[0];
              r24 = r24[1];
              r24 = r24[2];
              r24 = Reflect.apply(r25, r21, [r24]);
              r24 = r24.timeoutError;
              r24 = Reflect.apply(r24, r21, [r14, r15]);
              throw r24;
            case 709:
              handler = 1435;
              r24 = r1[11];
              r24 = r24[15];
              throw r24;
            case 719:
              handler = 1435;
              r25 = r1[11];
              r24 = r1[14];
              r6 = r24;
              r1[13] = r22;
              r26 = r25[8];
              if (!r26) { block = 777; continue; }
              r26 = r1[12];
              r28 = r26[0];
              r26 = r26[1];
              r26 = r26[3];
              r26 = Reflect.apply(r28, r21, [r26]);
              r26 = r26.clearUploadProgress;
              r25 = r25[8];
              r25 = Reflect.apply(r26, r21, [r25]);
            case 777:
              handler = 1435;
              throw r24;
            case 779:
              handler = 1435;
              if (r3 === r5) { block = 1426; continue; }
              if (r3 === r4) { block = 1407; continue; }
              r1[12] = r16;
              r25 = H.scope(r16);
              r1[11] = r25;
              r29 = r1[0];
              r25[0] = r29;
              r26 = r1[1];
              r25[1] = r26;
              r24 = r1[2];
              r25[2] = r24;
              r25[3] = r21;
              r25[4] = r21;
              r25[5] = r21;
              r25[6] = r21;
              r25[7] = r21;
              r25[8] = r21;
              r25[9] = r21;
              r25[10] = r21;
              r25[11] = r21;
              r25[12] = r21;
              r25[13] = r21;
              r25[14] = r21;
              r30 = r26.map;
              r28 = make37489(r21);
              r31 = Reflect.apply(r30, r26, [r28]);
              r25[3] = r31;
              r30 = r31.reduce;
              r28 = make37490(r21);
              r28 = Reflect.apply(r30, r31, [r28, r22]);
              r25[4] = r28;
              r25[5] = r22;
              r28 = r24.inline;
              if (r28) { block = 1373; continue; }
              r28 = r16[4];
              r28 = Reflect.apply(r28, r21, [r29]);
              r25[6] = r28;
              r28 = [];
              r25[7] = r28;
              r24 = r24.progressKey;
              r25[8] = r24;
              r25[9] = r22;
              r24 = make37492(r25);
              r25[10] = r24;
              r24 = make37493(r25);
              r25[11] = r24;
              r1[13] = r4;
              r24 = make37494(r25);
              r25[12] = r24;
              r24 = r26.entries;
              r24 = Reflect.apply(r24, r26, []);
              r1[4] = r24;
              r25 = r24;
              r24 = H.begin(r25);
              r1[4] = r25;
              r1[3] = r24;
            case 1029:
              handler = 1435;
              r25 = r1[4];
              r24 = r1[3];
              step = H.next(r24); if (step) { r25 = step.value; } else { r24 = r25 = void 0; };
              r1[3] = r24;
              if (r24 === r21) { block = 1295; continue; }
              r1[13] = r7;
              r1[5] = r25;
              r24 = r25;
              r28 = H.begin(r24);
              r1[5] = r24;
              r1[6] = r21;
              r25 = r28;
              step = H.next(r25); if (step) { r24 = step.value; } else { r25 = r24 = void 0; };
              r30 = r25;
              r25 = r30 === r21;
              if (r25) { block = 1095; continue; }
              r1[6] = r24;
            case 1095:
              handler = 1435;
              r28 = r1[11];
              r24 = r1[6];
              r28[13] = r24;
              r1[6] = r21;
              r24 = r30;
              if (r25) { block = 1151; continue; }
              r29 = r1[5];
              r28 = r30;
              step = H.next(r28); if (step) { r30 = step.value; } else { r28 = r30 = void 0; };
              r29 = r28 === r21;
              r25 = r29;
              r24 = r28;
              if (r29) { block = 1151; continue; }
              r1[6] = r30;
              r25 = r29;
              r24 = r28;
            case 1151:
              handler = 1435;
              r29 = r1[11];
              r28 = r1[6];
              r29[14] = r28;
              if (r25) { block = 1169; continue; }
              H.close(r24, false);
            case 1169:
              handler = 1435;
              r24 = r1[11];
              r25 = r24[12];
              r24 = r24[13];
              r25 = Reflect.apply(r25, r21, [r24]);
              r24 = r18.iterator;
              r24 = r25[r24];
              r24 = Reflect.apply(r24, r25, []);
              r1[10] = r24;
              r33 = r24;
              r32 = r17;
              r25 = H.verify(r33, r32);
              r24 = r24.next;
              r1[9] = r24;
              r1[7] = r21;
              r27 = void 0;
            case 1229:
              handler = 1435;
              r25 = r1[9];
              r24 = r1[10];
              r24 = Reflect.apply(r25, r24, [r27]);
              r33 = r24;
              r32 = r19;
              r25 = H.verify(r33, r32);
              r1[8] = r24;
              r25 = r24.done;
              if (r25) { block = 1277; continue; }
              r1[15] = r20;
              r2 = r5;
              r1[16] = r5;
              handler = -1;
              return r24;
            case 1277:
              handler = 1435;
              r24 = r1[8];
              r24 = r24.value;
              r1[13] = r4;
              block = 1029; continue;
            case 1295:
              handler = 1435;
              r1[13] = r22;
              r24 = r1[11];
              r25 = r24[8];
              if (!r25) { block = 1346; continue; }
              r25 = r1[12];
              r27 = r25[0];
              r25 = r25[1];
              r25 = r25[3];
              r25 = Reflect.apply(r27, r21, [r25]);
              r25 = r25.clearUploadProgress;
              r24 = r24[8];
              r24 = Reflect.apply(r25, r21, [r24]);
            case 1346:
              handler = 1435;
              r24 = r1[11];
              r25 = r24[7];
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r24 = {value: null, done: true};
              r24.value = r25;
              return r24;
            case 1373:
              handler = 1435;
              r25 = r26.map;
              r24 = make37491(r21);
              r25 = Reflect.apply(r25, r26, [r24]);
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r24 = {value: null, done: true};
              r24.value = r25;
              return r24;
            case 1407:
              handler = 1435;
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r24 = {value: null, done: true};
              r24.value = r0;
              return r24;
            case 1426:
              handler = 1435;
              r2 = r7;
              r1[16] = r7;
              throw r0;
            case 1435:
              handler = -1;
              r24 = caught;
              r6 = r24;
              r1[14] = r24;
              r24 = r1[13];
              if (r22 === r24) { block = 1500; continue; }
              if (r5 === r24) { block = 1491; continue; }
              if (r4 === r24) { block = 1482; continue; }
              if (r7 === r24) { block = 1473; continue; }
              r1[15] = r23;
              block = 106; continue;
            case 1473:
              handler = -1;
              r1[15] = r7;
              block = 106; continue;
            case 1482:
              handler = -1;
              r1[15] = r4;
              block = 106; continue;
            case 1491:
              handler = -1;
              r1[15] = r5;
              block = 106; continue;
            case 1500:
              handler = -1;
              r2 = r7;
              r1[16] = r7;
              throw r6;
            case 1509:
              handler = -1;
              if (r3 === r5) { block = 1541; continue; }
              if (r3 === r4) { block = 1529; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1529:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1541:
              handler = -1;
              throw r0;
            case 1543:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[16] = r0;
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

  // F37489
  function make37489(env) {
    return H.capture(function fn37489(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            r3 = r4.path;
            if (!r3) { block = 22; continue; }
            r3 = r4.bytes;
            if (r3) { block = 148; continue; }
          case 22:
            r5 = r4.data;
            if (r5) { block = 34; continue; }
            r5 = "";
          case 34:
            r6 = r5.endsWith;
            r3 = "==";
            r3 = Reflect.apply(r6, r5, [r3]);
            r1 = 2;
            r8 = r5;
            if (r3) { block = 86; continue; }
            r5 = r8.endsWith;
            r3 = "=";
            r3 = Reflect.apply(r5, r8, [r3]);
            r0 = 0;
            if (!r3) { block = 83; continue; }
            r0 = 1;
          case 83:
            r1 = r0;
          case 86:
            r6 = globalThis;
            r5 = H.globalValue("Math");
            r3 = r5.max;
            r7 = H.globalValue("Math");
            r6 = r7.floor;
            r8 = r8.length;
            r0 = 3;
            r2 = r8 * r0;
            r0 = 4;
            r0 = r2 / r0;
            r6 = Reflect.apply(r6, r7, [r0]);
            r0 = r6 - r1;
            r1 = 0;
            r3 = Reflect.apply(r3, r5, [r1, r0]);
            block = 153; continue;
          case 148:
            r3 = r4.bytes;
          case 153:
            return r3;
        }
      }
    }, env);
  }

  // F37490
  function make37490(env) {
    return H.capture(function fn37490(arg1, arg2) {
      return arg1 + arg2;
    }, env);
  }

  // F37491
  function make37491(env) {
    return H.capture(function fn37491(arg1) {
      const value = {type: "image", mediaType: null, data: null, name: null};
      const get_mediaType = arg1.mediaType;
      value.mediaType = get_mediaType;
      const get_data = arg1.data;
      value.data = get_data;
      const get_name = arg1.name;
      value.name = get_name;
      return value;
    }, env);
  }

  // F37492 · overBudget
  function make37492(env) {
    return H.capture(function overBudget() {
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value = Reflect.apply(get_now, global_Date, []);
      const value2 = env[9];
      return value >= value2;
    }, env);
  }

  // F37493 · shouldStop
  function make37493(env) {
    return H.capture(function shouldStop() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r5 = r2[2];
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
        r3 = r2[10];
        if (!(typeof r3 === "function")) {
          r6 = "Trying to call a non-function";
          r3 = H.invalid(r6);
        }
        r3 = globalThis;
        r4 = H.globalValue("Date");
        r3 = r4.now;
        r3 = Reflect.apply(r3, r4, []);
        r2 = r2[9];
        r0 = r3 >= r2;
      }
      return r0;
    }, env);
  }

  // F37494 · _loop
  function make37494(env) {
    return H.capture(function _loop(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[5] = 0;
      scope[6] = 0;
      return H.generator(make38587(scope));
    }, env);
  }

  // F38587 · _loop
  function make38587(env) {
    return H.capture(function _loop(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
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
              if (r0 === r4) { block = 1162; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 1125; continue; }
              handler = 1114;
              r2 = r4;
              r1[6] = r4;
              r8 = r1[5];
              r5 = 0;
              if (r5 === r8) { block = 381; continue; }
              r7 = 1;
              if (r7 === r8) { block = 102; continue; }
              if (r3 === r7) { block = 93; continue; }
              if (!(r3 === r4)) { block = 116; continue; }
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r8 = {value: null, done: true};
              r8.value = r0;
              return r8;
            case 93:
              handler = 1114;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 102:
              handler = 1114;
              if (r3 === r7) { block = 372; continue; }
              if (r3 === r4) { block = 353; continue; }
            case 116:
              handler = 1114;
              r8 = r1[3];
              r10 = r1[4];
              r8[1] = r0;
              r12 = r10[7];
              r11 = r12.push;
              r9 = {type: "image", mediaType: null, uploadId: null, name: null};
              r13 = r8[1];
              r13 = r13.mediaType;
              r9.mediaType = r13;
              r13 = r8[1];
              r13 = r13.uploadId;
              r9.uploadId = r13;
              r13 = r8[1];
              r13 = r13.name;
              r9.name = r13;
              r9 = Reflect.apply(r11, r12, [r9]);
              r9 = r10[5];
              r10 = r10[3];
              r8 = r8[0];
              r10 = r10[r8];
              r1[2] = r10;
              r8 = null;
              if (!(r10 == r8)) { block = 222; continue; }
              r1[2] = r5;
            case 222:
              handler = 1114;
              r5 = r1[4];
              r8 = r1[2];
              r8 = r9 + r8;
              r5[5] = r8;
              r5 = r5[8];
              if (!r5) { block = 334; continue; }
              r5 = r1[3];
              r12 = r1[4];
              r8 = r12.p;
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[3];
              r11 = void 0;
              r8 = Reflect.apply(r9, r11, [r8]);
              r10 = r8.publishUploadProgress;
              r22 = r12[8];
              r5 = r5[0];
              r21 = r5 + r7;
              r5 = r12[1];
              r20 = r5.length;
              r5 = {sent: null, total: null};
              r13 = r12[5];
              r5.sent = r13;
              r12 = r12[4];
              r5.total = r12;
              r23 = void 0;
              r19 = r5;
              r5 = Reflect.apply(r10, r23, [r22, r21, r20, r19]);
            case 334:
              handler = 1114;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 353:
              handler = 1114;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 372:
              handler = 1114;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 381:
              handler = 1114;
              r7 = 1;
              if (r3 === r7) { block = 1105; continue; }
              if (r3 === r4) { block = 1086; continue; }
              r5 = env.p;
              r1[4] = r5;
              r8 = H.scope(r5);
              r1[3] = r8;
              r9 = r1[0];
              r8[0] = r9;
              r9 = void 0;
              r8[1] = r9;
              r10 = globalThis;
              r11 = H.globalValue("Date");
              r10 = r11.now;
              r12 = Reflect.apply(r10, r11, []);
              r10 = r5[2];
              r11 = r10.budgetMs;
              r1[1] = r11;
              r10 = null;
              if (!(r11 == r10)) { block = 479; continue; }
              r11 = r5.p;
              r11 = r11[3];
              r1[1] = r11;
            case 479:
              handler = 1114;
              r11 = r1[1];
              r11 = r12 + r11;
              r5[9] = r11;
              r11 = r5[10];
              r11 = Reflect.apply(r11, r9, []);
              if (r11) { block = 1039; continue; }
              r11 = r5[8];
              r17 = void 0;
              if (!r11) { block = 519; continue; }
              r17 = make39070(r8);
            case 519:
              handler = 1114;
              r8 = r5[8];
              r16 = void 0;
              if (!r8) { block = 533; continue; }
              r16 = make39071(r5);
            case 533:
              handler = 1114;
              r8 = r5[8];
              if (r8) { block = 544; continue; }
              r14 = {};
              block = 561; continue;
            case 544:
              handler = 1114;
              r8 = {wakeKey: null};
              r11 = r5[8];
              r8.wakeKey = r11;
              r14 = r8;
            case 561:
              handler = 1114;
              r8 = r5.p;
              r12 = r8[0];
              r11 = r8[1];
              r11 = r11[4];
              r11 = Reflect.apply(r12, r9, [r11]);
              r11 = r11.lineOfChannel;
              r12 = r5[0];
              r12 = r12.session;
              r13 = r12 == r10;
              r10 = void 0;
              if (r13) { block = 612; continue; }
              r10 = r12.connectionChannel;
            case 612:
              handler = 1114;
              r15 = Reflect.apply(r11, r9, [r10]);
              r10 = r5[14];
              r10 = r10.path;
              if (!r10) { block = 674; continue; }
              r10 = r5[14];
              r10 = r10.bytes;
              if (!r10) { block = 674; continue; }
              r11 = r8[0];
              r10 = r8[1];
              r10 = r10[5];
              r10 = Reflect.apply(r11, r9, [r10]);
              r10 = r10.canReadSlice;
              r10 = Reflect.apply(r10, r9, []);
              if (r10) { block = 838; continue; }
            case 674:
              handler = 1114;
              r11 = r8[0];
              r10 = r8[1];
              r10 = r10[6];
              r10 = Reflect.apply(r11, r9, [r10]);
              r13 = r10.uploadBase64ToHost;
              r12 = r5[6];
              r10 = r5[14];
              r10 = r10.name;
              if (r10) { block = 717; continue; }
              r10 = "image";
            case 717:
              handler = 1114;
              r11 = {name: null, mediaType: null, base64: null};
              r11.name = r10;
              r10 = r5[14];
              r10 = r10.mediaType;
              r11.mediaType = r10;
              r10 = r5[14];
              r10 = r10.data;
              if (r10) { block = 760; continue; }
              r10 = "";
            case 760:
              handler = 1114;
              r11.base64 = r10;
              r10 = {onProgress: null, onWaiting: null, shouldStop: null, line: null};
              r10.onProgress = r17;
              r10.onWaiting = r16;
              r18 = r5[11];
              r10.shouldStop = r18;
              r10.line = r15;
              r22 = r10;
              r21 = r14;
              r18 = H.spread(r22, r21);
              r11 = Reflect.apply(r13, r9, [r12, r11, r10]);
              r1[5] = r4;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r10 = {value: null, done: false};
              r10.value = r11;
              return r10;
            case 838:
              handler = 1114;
              r11 = r8[0];
              r10 = r8[1];
              r10 = r10[6];
              r10 = Reflect.apply(r11, r9, [r10]);
              r13 = r10.uploadFileSliceToHost;
              r12 = r5[6];
              r10 = r5[14];
              r10 = r10.name;
              if (r10) { block = 881; continue; }
              r10 = "image";
            case 881:
              handler = 1114;
              r11 = {name: null, mediaType: null, path: null, bytes: null};
              r11.name = r10;
              r10 = r5[14];
              r10 = r10.mediaType;
              r11.mediaType = r10;
              r10 = r5[14];
              r10 = r10.path;
              r11.path = r10;
              r10 = r5[14];
              r10 = r10.bytes;
              r11.bytes = r10;
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[5];
              r8 = Reflect.apply(r10, r9, [r8]);
              r20 = r8.readFileSlice;
              r8 = {onProgress: null, onWaiting: null, shouldStop: null, line: null};
              r8.onProgress = r17;
              r8.onWaiting = r16;
              r16 = r5[11];
              r8.shouldStop = r16;
              r8.line = r15;
              r22 = r8;
              r21 = r14;
              r14 = H.spread(r22, r21);
              r23 = void 0;
              r22 = r12;
              r21 = r11;
              r19 = r8;
              r8 = Reflect.apply(r13, r23, [r22, r21, r20, r19]);
              r1[5] = r7;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 1039:
              handler = 1114;
              r5 = r5.p;
              r7 = r5[0];
              r5 = r5[1];
              r5 = r5[2];
              r5 = Reflect.apply(r7, r9, [r5]);
              r8 = r5.timeoutError;
              r7 = "/upload/chunk";
              r5 = "POST";
              r5 = Reflect.apply(r8, r9, [r5, r7]);
              throw r5;
            case 1086:
              handler = 1114;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1105:
              handler = 1114;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 1114:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[6] = r6;
              throw r5;
            case 1125:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 1160; continue; }
              if (r3 === r4) { block = 1148; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1148:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1160:
              handler = -1;
              throw r0;
            case 1162:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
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

  // F39070
  function make39070(env) {
    return H.capture(function fn39070(arg1) {
      const value = env.p.p;
      const value2 = value[0];
      const value3 = value[1];
      const value4 = value3[3];
      const value5 = value2(value4);
      const get_publishUploadProgress = value5.publishUploadProgress;
      const get_p = env.p;
      const value6 = get_p[8];
      const value7 = env[0];
      const value8 = get_p[1];
      const get_length = value8.length;
      const value9 = {sent: null, total: null};
      const value10 = get_p[5];
      const value11 = value10 + arg1;
      value9.sent = value11;
      const value12 = get_p[4];
      value9.total = value12;
      return get_publishUploadProgress(value6, value7, get_length, value9);
    }, env);
  }

  // F39071
  function make39071(env) {
    return H.capture(function fn39071(arg1, arg2) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_setUploadWaiting = value4.setUploadWaiting;
      const value5 = env[8];
      const value6 = arg2 === true;
      return get_setUploadWaiting(value5, arg1, value6);
    }, env);
  }

  return make2436(void 0);
};
