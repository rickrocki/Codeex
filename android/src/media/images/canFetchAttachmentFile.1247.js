// Metro 1247 · canFetchAttachmentFile
module.exports = function(H) {
  // F1248
  function make1248(env) {
    return H.capture(function module1247(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_canFetchAttachmentFile = make9580(scope);
      scope[8] = fn_canFetchAttachmentFile;
      const fn_fetchAttachmentToFile = make9581(scope);
      scope[9] = fn_fetchAttachmentToFile;
      scope[10] = make9582(scope);
      scope[11] = make9583(scope);
      scope[12] = make9584(scope);
      scope[13] = make9585(scope);
      scope[14] = make9586(scope);
      scope[15] = make9587(scope);
      scope[16] = make9588(scope);
      scope[17] = make9589(scope);
      scope[18] = make9590(scope);
      scope[19] = make9591(void 0);
      scope[20] = make9592(scope);
      scope[21] = make9593(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.canFetchAttachmentFile = fn_canFetchAttachmentFile;
      exports.fetchAttachmentToFile = fn_fetchAttachmentToFile;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value7;
      scope[4] = "application/x-dsh-e2ee-chunks";
      scope[5] = 12000;
      scope[6] = 3600000;
      scope[7] = 2;
      return void 0;
    }, env);
  }

  // F9580 · canFetchAttachmentFile
  function make9580(env) {
    return H.capture(function canFetchAttachmentFile(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = arg1;
      if (!(r3)) {
        r1 = false;
        return r1;
      }
      r4 = env;
      r5 = r4[0];
      r4 = r4[1];
      r4 = r4[3];
      r1 = void 0;
      r4 = Reflect.apply(r5, r1, [r4]);
      r4 = r4.canNativeDownload;
      r4 = Reflect.apply(r4, r1, []);
      if (!(r4)) {
        r2 = false;
        return r2;
      }
      r5 = r3.session;
      r3 = globalThis;
      r4 = H.globalValue("Boolean");
      r3 = r5;
      if (r3) {
        r6 = r5.proto;
        r0 = 2;
        r3 = r6 === r0;
      }
      if (r3) {
        r3 = r5.deviceKey;
      }
      if (r3) {
        r3 = r5.keyId;
      }
      r3 = Reflect.apply(r4, r1, [r3]);
      return r3;
    }, env);
  }

  // F9581 · fetchAttachmentToFile
  function make9581(env) {
    return H.capture(function fetchAttachmentToFile(arg1, arg2, arg3, arg4, arg5, arg6) {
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

  // F9582 · _fetchAttachmentToFile
  function make9582(env) {
    return H.capture(function _fetchAttachmentToFile() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22065(r4);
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

  // F9583 · fetchAttachmentAt
  function make9583(env) {
    return H.capture(function fetchAttachmentAt(arg1, arg2, arg3, arg4, arg5, arg6, arg7) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[12];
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

  // F9584 · _fetchAttachmentAt
  function make9584(env) {
    return H.capture(function _fetchAttachmentAt() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22066(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[12] = r2;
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

  // F9585 · decryptToFile
  function make9585(env) {
    return H.capture(function decryptToFile(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[14];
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

  // F9586 · _decryptToFile
  function make9586(env) {
    return H.capture(function _decryptToFile() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22067(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[14] = r2;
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

  // F9587 · readJsonDetailFrom
  function make9587(env) {
    return H.capture(function readJsonDetailFrom(arg1, arg2, arg3) {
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

  // F9588 · _readJsonDetailFrom
  function make9588(env) {
    return H.capture(function _readJsonDetailFrom() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22068(r4);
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

  // F9589 · readRawBytes
  function make9589(env) {
    return H.capture(function readRawBytes(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[18];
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

  // F9590 · _readRawBytes
  function make9590(env) {
    return H.capture(function _readRawBytes() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22069(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[18] = r2;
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

  // F9591 · headerValue
  function make9591(env) {
    return H.capture(function headerValue(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = arg1;
              r0 = void 0;
              r5 = void 0;
              r1 = void 0;
              if (r6) { block = 14; continue; }
              return r0;
            case 14:
              handler = -1;
              r3 = arg2;
              r2 = r3.toLowerCase;
              r4 = Reflect.apply(r2, r3, []);
              r2 = globalThis;
              r3 = H.globalValue("Object");
              r2 = r3.entries;
              r6 = Reflect.apply(r2, r3, [r6]);
              r3 = r6;
              r2 = H.begin(r3);
            case 50:
              handler = -1;
              r6 = r3;
              step = H.next(r2); if (step) { r7 = step.value; } else { r2 = r7 = void 0; };
              r6 = r2;
              if (r6 === r0) { block = 178; continue; }
              handler = 171;
              r9 = r7;
              r6 = H.begin(r9);
              r7 = r9;
              step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
              r7 = r6;
              r7 = r7 === r0;
              r8 = void 0;
              if (r7) { block = 92; continue; }
              r8 = r10;
            case 92:
              handler = 171;
              r5 = r8;
              r8 = void 0;
              if (r7) { block = 125; continue; }
              step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
              r9 = r6;
              r9 = r9 === r0;
              r8 = void 0;
              r7 = r9;
              if (r9) { block = 125; continue; }
              r8 = r10;
              r7 = r9;
            case 125:
              handler = 171;
              r1 = r8;
              if (r7) { block = 134; continue; }
              H.close(r6, false);
            case 134:
              handler = 171;
              r7 = r5;
              r6 = r7.toLowerCase;
              r6 = Reflect.apply(r6, r7, []);
              if (!(r6 === r4)) { block = 161; continue; }
              r6 = r1;
              if (typeof r6 === "string") { block = 163; continue; }
            case 161:
              handler = 171;
              block = 50; continue;
            case 163:
              handler = -1;
              r3 = r2;
              H.close(r3, false);
              return r1;
            case 171:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 178:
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

  // F9592 · drop
  function make9592(env) {
    return H.capture(function drop(arg1) {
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

  // F9593 · _drop
  function make9593(env) {
    return H.capture(function _drop() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22070(r4);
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

  // F22065
  function make22065(env) {
    return H.capture(function fn22065(arg1, arg2, arg3, arg4, arg5, arg6) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[4] = arg5;
      scope[5] = arg6;
      const value = arguments[6];
      scope[6] = value;
      scope[14] = 0;
      scope[15] = 0;
      scope[13] = 0;
      const value2 = H.generator(make31453(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F22066
  function make22066(env) {
    return H.capture(function fn22066(arg1, arg2, arg3, arg4, arg5, arg6, arg7) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[4] = arg5;
      scope[5] = arg6;
      scope[6] = arg7;
      const value = arguments[7];
      scope[7] = value;
      scope[17] = 0;
      scope[18] = 0;
      scope[15] = 0;
      const value2 = H.generator(make31454(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F22067
  function make22067(env) {
    return H.capture(function fn22067(arg1, arg2, arg3, arg4) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[8] = 0;
      scope[9] = 0;
      scope[7] = 0;
      return H.generator(make31455(scope));
    }, env);
  }

  // F22068
  function make22068(env) {
    return H.capture(function fn22068(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make31456(scope));
    }, env);
  }

  // F22069
  function make22069(env) {
    return H.capture(function fn22069(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[4] = 0;
      scope[3] = 0;
      return H.generator(make31457(scope));
    }, env);
  }

  // F22070
  function make22070(env) {
    return H.capture(function fn22070(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      return H.generator(make31458(scope));
    }, env);
  }

  // F31453 · ?anon_0_
  function make31453(env) {
    return H.capture(function fn31453(arg1, arg2, arg3, arg4, arg5, arg6) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[15];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1122; continue; }
              r0 = arg2;
              r3 = arg1;
              r20 = r2;
              r7 = 3;
              r5 = 1;
              r19 = 0;
              r18 = void 0;
              r16 = env.p;
              r15 = "no download route";
              r14 = "network";
              r13 = null;
              r12 = 4;
              r11 = true;
              r10 = globalThis;
              r9 = "";
              r8 = "http-";
              if (r20 === r7) { block = 1088; continue; }
            case 78:
              handler = 1040;
              r2 = r4;
              r1[15] = r4;
              r20 = r1[14];
              if (r19 === r20) { block = 874; continue; }
              if (r5 === r20) { block = 427; continue; }
              if (r4 === r20) { block = 407; continue; }
              if (r7 === r20) { block = 191; continue; }
              if (r3 === r5) { block = 182; continue; }
              if (r3 === r4) { block = 152; continue; }
              r1[13] = r19;
              r20 = r1[7];
              H.close(r20, false);
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 152:
              handler = 1040;
              r1[13] = r19;
              r20 = r1[7];
              H.close(r20, false);
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 182:
              handler = 1040;
              r2 = r7;
              r1[15] = r7;
              throw r0;
            case 191:
              handler = 1040;
              r21 = r1[10];
              r20 = r1[11];
              r22 = r1[12];
              r6 = r22;
              r1[13] = r5;
              r21[12] = r22;
              r21 = r21[12];
              r22 = r20[0];
              r20 = r20[1];
              r20 = r20[6];
              r20 = Reflect.apply(r22, r18, [r20]);
              r20 = r20.ApiError;
              r20 = r21 instanceof r20;
              r22 = 0;
              if (!r20) { block = 285; continue; }
              r20 = r1[10];
              r21 = H.globalValue("Number");
              r20 = r20[12];
              r23 = r20.code;
              r20 = r23.replace;
              r20 = Reflect.apply(r20, r23, [r8, r9]);
              r22 = Reflect.apply(r21, r18, [r20]);
            case 285:
              handler = 1040;
              r20 = r1[10];
              r21 = r1[11];
              r20[11] = r22;
              r22 = r21[0];
              r21 = r21[1];
              r21 = r21[7];
              r21 = Reflect.apply(r22, r18, [r21]);
              r21 = r21.retryableDownloadError;
              r20 = r20[12];
              r20 = Reflect.apply(r21, r18, [r20]);
              if (r20) { block = 386; continue; }
              r20 = r1[10];
              r21 = r1[11];
              r22 = r21[0];
              r21 = r21[1];
              r21 = r21[8];
              r21 = Reflect.apply(r22, r18, [r21]);
              r21 = r21.shouldTryNextRoute;
              r20 = r20[11];
              r20 = Reflect.apply(r21, r18, [r20, r11]);
              if (r20) { block = 386; continue; }
              r20 = r1[10];
              r20 = r20[12];
              throw r20;
            case 386:
              handler = 1040;
              r21 = r1[10];
              r20 = r21[12];
              r21[9] = r20;
              r1[13] = r19;
              block = 642; continue;
            case 407:
              handler = 1040;
              r20 = r1[12];
              r6 = r20;
              r1[13] = r19;
              r21 = r1[7];
              H.close(r21, true);
              throw r20;
            case 427:
              handler = 1040;
              if (r3 === r5) { block = 865; continue; }
              if (r3 === r4) { block = 846; continue; }
              r20 = r1[10];
              r21 = r1[11];
              r21 = r21[8];
              r20 = r20[0];
              r20 = Reflect.apply(r21, r18, [r20]);
              if (r20) { block = 480; continue; }
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              return r20;
            case 480:
              handler = 1040;
              r20 = r1[10];
              r24 = r20[0];
              r23 = r24.sessionAttachmentTarget;
              r22 = r20[1];
              r21 = r20[2];
              r21 = Reflect.apply(r23, r24, [r22, r21]);
              r20[7] = r21;
              r20 = r20[0];
              r20 = r20.connectionBases;
              if (typeof r20 === "function") { block = 553; continue; }
              r20 = r1[10];
              r20 = r20[7];
              r20 = r20.url;
              r21 = [];
              r21[0] = r20;
              block = 612; continue;
            case 553:
              handler = 1040;
              r20 = r1[10];
              r22 = r1[11];
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[4];
              r22 = Reflect.apply(r23, r18, [r22]);
              r23 = r22.downloadBases;
              r22 = r20[0];
              r23 = Reflect.apply(r23, r18, [r22]);
              r22 = r23.map;
              r20 = r20.p;
              r20 = make36394(r20);
              r21 = Reflect.apply(r22, r23, [r20]);
            case 612:
              handler = 1040;
              r20 = r1[10];
              r20[8] = r21;
              r20 = r20[8];
              r1[8] = r20;
              r21 = r20;
              r20 = H.begin(r21);
              r1[8] = r21;
              r1[7] = r20;
            case 642:
              handler = 1040;
              r21 = r1[8];
              r20 = r1[7];
              step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
              r1[7] = r20;
              if (r20 === r18) { block = 772; continue; }
              r20 = r1[10];
              r20[10] = r21;
              r21 = r1[11];
              r1[13] = r4;
              r28 = r21[11];
              r27 = r20[0];
              r26 = {};
              r35 = r20[7];
              r36 = r26;
              r21 = H.spread(r36, r35);
              r21 = r20[10];
              H.own(r26, "url", r21);
              r34 = r20[1];
              r33 = r20[2];
              r32 = r20[3];
              r31 = r20[4];
              r30 = r20[5];
              r29 = r20[6];
              r37 = void 0;
              r36 = r27;
              r35 = r26;
              r21 = Reflect.apply(r28, r37, [r36, r35, r34, r33, r32, r31, r30, r29]);
              r1[14] = r12;
              r2 = r5;
              r1[15] = r5;
              handler = -1;
              r20 = {value: null, done: false};
              r20.value = r21;
              return r20;
            case 772:
              handler = 1040;
              r20 = r1[10];
              r20 = r20[9];
              r1[9] = r20;
              if (!(r20 == r13)) { block = 840; continue; }
              r20 = r1[11];
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[3];
              r20 = Reflect.apply(r21, r18, [r20]);
              r20 = r20.NativeDownloadError;
              r21 = void 0;
              r37 = r21;
              r36 = r14;
              r35 = r15;
              r20 = Reflect.construct(r20, [r36, r35]);
              r20 = H.isObject(r20) ? r20 : r21;
              r1[9] = r20;
            case 840:
              handler = 1040;
              r20 = r1[9];
              throw r20;
            case 846:
              handler = 1040;
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 865:
              handler = 1040;
              r2 = r7;
              r1[15] = r7;
              throw r0;
            case 874:
              handler = 1040;
              if (r3 === r5) { block = 1031; continue; }
              if (r3 === r4) { block = 1012; continue; }
              r1[11] = r16;
              r20 = H.scope(r16);
              r1[10] = r20;
              r20[6] = r18;
              r21 = r1[0];
              r20[0] = r21;
              r21 = r1[1];
              r20[1] = r21;
              r21 = r1[2];
              r20[2] = r21;
              r21 = r1[3];
              r20[3] = r21;
              r21 = r1[4];
              r20[4] = r21;
              r21 = r1[5];
              r20[5] = r21;
              r21 = r1[6];
              if (!(r21 === r18)) { block = 965; continue; }
              r21 = false;
            case 965:
              handler = 1040;
              r20[6] = r21;
              r20[7] = r18;
              r20[8] = r18;
              r20[9] = r18;
              r20[10] = r18;
              r20[11] = r18;
              r1[14] = r5;
              r2 = r5;
              r1[15] = r5;
              handler = -1;
              r20 = {value: void 0, done: false};
              return r20;
            case 1012:
              handler = 1040;
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 1031:
              handler = 1040;
              r2 = r7;
              r1[15] = r7;
              throw r0;
            case 1040:
              handler = -1;
              r20 = caught;
              r6 = r20;
              r1[12] = r20;
              r20 = r1[13];
              if (r19 === r20) { block = 1079; continue; }
              if (r5 === r20) { block = 1070; continue; }
              r1[14] = r7;
              block = 78; continue;
            case 1070:
              handler = -1;
              r1[14] = r4;
              block = 78; continue;
            case 1079:
              handler = -1;
              r2 = r7;
              r1[15] = r7;
              throw r6;
            case 1088:
              handler = -1;
              if (r3 === r5) { block = 1120; continue; }
              if (r3 === r4) { block = 1108; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1108:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1120:
              handler = -1;
              throw r0;
            case 1122:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[15] = r0;
              r36 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r36);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31454 · ?anon_0_
  function make31454(env) {
    return H.capture(function fn31454(arg1, arg2, arg3, arg4, arg5, arg6, arg7) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, r67, r68, r69;
      var r70, r71, r72, r73, r74, r75, r76, r77;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[18];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 4270; continue; }
              r0 = arg2;
              r3 = arg1;
              r56 = r2;
              r7 = 3;
              r55 = 4;
              r54 = 12;
              r53 = 14;
              r52 = 21;
              r51 = 22;
              r50 = 23;
              r49 = 5;
              r5 = 1;
              r48 = 0;
              r47 = void 0;
              r45 = env.p;
              r44 = "_";
              r43 = globalThis;
              r42 = ".raw";
              r41 = "/";
              r40 = "";
              r39 = 6;
              r38 = 10;
              r37 = "content-type";
              r36 = 300;
              r35 = 200;
              r34 = null;
              r33 = "attachment fetch aborted";
              r32 = "timeout";
              r31 = "network";
              r30 = 8;
              r29 = 7;
              r28 = 400;
              r26 = 9;
              r25 = "HTTP ";
              r24 = " ";
              r23 = "http-";
              r22 = 16;
              r21 = "image/png";
              r20 = "x-dsh-content-type";
              r19 = "base64";
              r18 = 11;
              r17 = 20;
              r16 = 13;
              r15 = 15;
              r14 = 19;
              r13 = 17;
              r12 = "empty attachment";
              r11 = 18;
              r10 = 25;
              r9 = 24;
              r8 = 26;
              if (r56 === r7) { block = 4236; continue; }
            case 209:
              handler = 4136;
              r2 = r4;
              r1[18] = r4;
              r56 = r1[17];
              switch (r56) {
                case 0: block = 3822; break;
                case 1: block = 3676; break;
                case 2: block = 3491; break;
                case 3: block = 2912; break;
                case 4: block = 2681; break;
                case 5: block = 2624; break;
                case 6: block = 2385; break;
                case 7: block = 2286; break;
                case 8: block = 2198; break;
                case 9: block = 2020; break;
                case 10: block = 1728; break;
                case 11: block = 1631; break;
                case 12: block = 1568; break;
                case 13: block = 1526; break;
                case 14: block = 1463; break;
                case 15: block = 1380; break;
                case 16: block = 1177; break;
                case 17: block = 1118; break;
                case 18: block = 1059; break;
                case 19: block = 1000; break;
                case 20: block = 507; break;
                case 21: block = 489; break;
                case 22: block = 472; break;
                case 23: block = 409; break;
                case 24: block = 363; break;
                case 25: block = 238; break;
                default: block = 4047;
              }
              continue;
            case 238:
              handler = 4136;
              if (r3 === r5) { block = 354; continue; }
              if (r3 === r4) { block = 331; continue; }
              r56 = r1[13];
              r56[25] = r0;
              r57 = r56[25];
              if (!(r57 === r34)) { block = 4055; continue; }
              r57 = r1[12];
              r57 = r57[3];
              r57 = r57.default;
              r59 = r57.fs;
              r58 = r59.writeFile;
              r57 = r56[24];
              r56 = r56[22];
              r57 = Reflect.apply(r58, r59, [r57, r56, r19]);
              r1[17] = r8;
              r2 = r5;
              r1[18] = r5;
              handler = -1;
              r56 = {value: null, done: false};
              r56.value = r57;
              return r56;
            case 331:
              handler = 4136;
              r1[15] = r48;
              r2 = r7;
              r1[18] = r7;
              handler = -1;
              r56 = {value: null, done: true};
              r56.value = r0;
              return r56;
            case 354:
              handler = 4136;
              r2 = r7;
              r1[18] = r7;
              throw r0;
            case 363:
              handler = 4136;
              if (r3 === r5) { block = 400; continue; }
              if (r3 === r4) { block = 381; continue; }
              r56 = r1[13];
              r56 = r56[28];
              throw r56;
            case 381:
              handler = 4136;
              r2 = r7;
              r1[18] = r7;
              handler = -1;
              r56 = {value: null, done: true};
              r56.value = r0;
              return r56;
            case 400:
              handler = 4136;
              r2 = r7;
              r1[18] = r7;
              throw r0;
            case 409:
              handler = 4136;
              r56 = r1[13];
              r57 = r1[12];
              r58 = r1[16];
              r6 = r58;
              r1[15] = r48;
              r56[28] = r58;
              r57 = r57[20];
              r56 = r56[24];
              r57 = Reflect.apply(r57, r47, [r56]);
              r1[17] = r9;
              r2 = r5;
              r1[18] = r5;
              handler = -1;
              r56 = {value: null, done: false};
              r56.value = r57;
              return r56;
            case 472:
              handler = 4136;
              r56 = r1[13];
              r1[15] = r48;
              r56[21] = r34;
              block = 660; continue;
            case 489:
              handler = 4136;
              r57 = r1[13];
              r1[15] = r48;
              r56 = r57[19];
              r57[20] = r56;
              block = 588; continue;
            case 507:
              handler = 4136;
              if (r3 === r5) { block = 991; continue; }
              if (r3 === r4) { block = 972; continue; }
              r57 = r1[13];
              r56 = r1[12];
              r1[15] = r55;
              r58 = r56[0];
              r56 = r56[1];
              r56 = r56[10];
              r56 = Reflect.apply(r58, r47, [r56]);
              r60 = r56.openDownloadEnvelope;
              r59 = r57[8];
              r56 = r57[10];
              r58 = r56.request;
              r56 = r57[19];
              r56 = Reflect.apply(r60, r47, [r59, r58, r56]);
              r57[20] = r56;
              r1[15] = r48;
            case 588:
              handler = 4136;
              r57 = r1[13];
              r57[21] = r34;
              r56 = r1[12];
              r1[15] = r49;
              r59 = H.globalValue("JSON");
              r58 = r59.parse;
              r60 = r56[0];
              r56 = r56[1];
              r56 = r56[11];
              r56 = Reflect.apply(r60, r47, [r56]);
              r60 = r56.utf8Text;
              r56 = r57[20];
              r56 = Reflect.apply(r60, r47, [r56]);
              r56 = Reflect.apply(r58, r59, [r56]);
              r57[21] = r56;
              r1[15] = r48;
            case 660:
              handler = 4136;
              r56 = r1[13];
              r58 = r56[21];
              r57 = r40;
              if (!r58) { block = 707; continue; }
              r56 = r56[21];
              r56 = r56.data;
              r57 = r40;
              if (!(typeof r56 === "string")) { block = 707; continue; }
              r56 = r1[13];
              r56 = r56[21];
              r57 = r56.data;
            case 707:
              handler = 4136;
              r56 = r1[13];
              r56[22] = r57;
              r59 = H.globalValue("Array");
              r58 = r59.from;
              r60 = r56[20];
              r57 = r60.subarray;
              r57 = Reflect.apply(r57, r60, [r48, r22]);
              r59 = Reflect.apply(r58, r59, [r57]);
              r58 = r59.map;
              r57 = make36398(r47);
              r58 = Reflect.apply(r58, r59, [r57]);
              r57 = r58.join;
              r57 = Reflect.apply(r57, r58, [r40]);
              r56 = r56[22];
              if (r56) { block = 805; continue; }
              r56 = H.globalValue("Error");
              r57 = void 0;
              r70 = r57;
              r69 = r12;
              r56 = Reflect.construct(r56, [r69]);
              r56 = H.isObject(r56) ? r56 : r57;
              throw r56;
            case 805:
              handler = 4136;
              r57 = r1[13];
              r58 = r57[21];
              r56 = r21;
              if (!r58) { block = 871; continue; }
              r57 = r57[21];
              r57 = r57.mediaType;
              r56 = r21;
              if (!(typeof r57 === "string")) { block = 871; continue; }
              r57 = r1[13];
              r57 = r57[21];
              r57 = r57.mediaType;
              r56 = r21;
              if (!r57) { block = 871; continue; }
              r57 = r1[13];
              r57 = r57[21];
              r56 = r57.mediaType;
            case 871:
              handler = 4136;
              r57 = r1[13];
              r57[23] = r56;
              r58 = r57[5];
              r56 = r57[23];
              r56 = Reflect.apply(r58, r47, [r56]);
              r57[24] = r56;
              r56 = r1[13];
              r57 = r1[12];
              r1[15] = r39;
              r58 = r57[0];
              r57 = r57[1];
              r57 = r57[3];
              r57 = Reflect.apply(r58, r47, [r57]);
              r58 = r57.writeBase64ToFile;
              r57 = r56[22];
              r56 = r56[24];
              r57 = Reflect.apply(r58, r47, [r57, r56]);
              r1[17] = r10;
              r2 = r5;
              r1[18] = r5;
              handler = -1;
              r56 = {value: null, done: false};
              r56.value = r57;
              return r56;
            case 972:
              handler = 4136;
              r2 = r7;
              r1[18] = r7;
              handler = -1;
              r56 = {value: null, done: true};
              r56.value = r0;
              return r56;
            case 991:
              handler = 4136;
              r2 = r7;
              r1[18] = r7;
              throw r0;
            case 1000:
              handler = 4136;
              if (r3 === r5) { block = 1050; continue; }
              if (r3 === r4) { block = 1031; continue; }
              r2 = r7;
              r1[18] = r7;
              handler = -1;
              r57 = r1[8];
              r56 = {value: null, done: true};
              r56.value = r57;
              return r56;
            case 1031:
              handler = 4136;
              r2 = r7;
              r1[18] = r7;
              handler = -1;
              r56 = {value: null, done: true};
              r56.value = r0;
              return r56;
            case 1050:
              handler = 4136;
              r2 = r7;
              r1[18] = r7;
              throw r0;
            case 1059:
              handler = 4136;
              if (r3 === r5) { block = 1109; continue; }
              if (r3 === r4) { block = 1090; continue; }
              r2 = r7;
              r1[18] = r7;
              handler = -1;
              r57 = r1[10];
              r56 = {value: null, done: true};
              r56.value = r57;
              return r56;
            case 1090:
              handler = 4136;
              r2 = r7;
              r1[18] = r7;
              handler = -1;
              r56 = {value: null, done: true};
              r56.value = r0;
              return r56;
            case 1109:
              handler = 4136;
              r2 = r7;
              r1[18] = r7;
              throw r0;
            case 1118:
              handler = 4136;
              if (r3 === r5) { block = 1168; continue; }
              if (r3 === r4) { block = 1149; continue; }
              r2 = r7;
              r1[18] = r7;
              handler = -1;
              r57 = r1[9];
              r56 = {value: null, done: true};
              r56.value = r57;
              return r56;
            case 1149:
              handler = 4136;
              r2 = r7;
              r1[18] = r7;
              handler = -1;
              r56 = {value: null, done: true};
              r56.value = r0;
              return r56;
            case 1168:
              handler = 4136;
              r2 = r7;
              r1[18] = r7;
              throw r0;
            case 1177:
              handler = 4136;
              if (r3 === r5) { block = 1371; continue; }
              r1[9] = r0;
              if (r3 === r4) { block = 1319; continue; }
              r56 = r1[13];
              r56[18] = r0;
              r56 = r56[18];
              if (r56 <= r48) { block = 1293; continue; }
              r56 = r1[13];
              r57 = {};
              r1[10] = r57;
              r58 = r56[16];
              H.own(r57, "mediaType", r58);
              r56 = r56[17];
              H.own(r57, "path", r56);
              r1[15] = r48;
              r56 = r1[13];
              r57 = r1[12];
              r57 = r57[20];
              r56 = r56[9];
              r57 = Reflect.apply(r57, r47, [r56]);
              r1[17] = r11;
              r2 = r5;
              r1[18] = r5;
              handler = -1;
              r56 = {value: null, done: false};
              r56.value = r57;
              return r56;
            case 1293:
              handler = 4136;
              r56 = H.globalValue("Error");
              r57 = void 0;
              r70 = r57;
              r69 = r12;
              r56 = Reflect.construct(r56, [r69]);
              r56 = H.isObject(r56) ? r56 : r57;
              throw r56;
            case 1319:
              handler = 4136;
              r1[15] = r48;
              r56 = r1[13];
              r57 = r1[12];
              r57 = r57[20];
              r56 = r56[9];
              r57 = Reflect.apply(r57, r47, [r56]);
              r1[17] = r13;
              r2 = r5;
              r1[18] = r5;
              handler = -1;
              r56 = {value: null, done: false};
              r56.value = r57;
              return r56;
            case 1371:
              handler = 4136;
              r2 = r7;
              r1[18] = r7;
              throw r0;
            case 1380:
              handler = 4136;
              if (r3 === r5) { block = 1454; continue; }
              r1[8] = r0;
              if (r3 === r4) { block = 1402; continue; }
              r56 = r1[13];
              r56 = r56[27];
              throw r56;
            case 1402:
              handler = 4136;
              r1[15] = r48;
              r56 = r1[13];
              r57 = r1[12];
              r57 = r57[20];
              r56 = r56[9];
              r57 = Reflect.apply(r57, r47, [r56]);
              r1[17] = r14;
              r2 = r5;
              r1[18] = r5;
              handler = -1;
              r56 = {value: null, done: false};
              r56.value = r57;
              return r56;
            case 1454:
              handler = 4136;
              r2 = r7;
              r1[18] = r7;
              throw r0;
            case 1463:
              handler = 4136;
              r56 = r1[13];
              r57 = r1[12];
              r58 = r1[16];
              r6 = r58;
              r1[15] = r4;
              r56[27] = r58;
              r57 = r57[20];
              r56 = r56[17];
              r57 = Reflect.apply(r57, r47, [r56]);
              r1[17] = r15;
              r2 = r5;
              r1[18] = r5;
              handler = -1;
              r56 = {value: null, done: false};
              r56.value = r57;
              return r56;
            case 1526:
              handler = 4136;
              if (r3 === r5) { block = 1559; continue; }
              if (r3 === r4) { block = 1540; continue; }
              r56 = r1[11];
              throw r56;
            case 1540:
              handler = 4136;
              r2 = r7;
              r1[18] = r7;
              handler = -1;
              r56 = {value: null, done: true};
              r56.value = r0;
              return r56;
            case 1559:
              handler = 4136;
              r2 = r7;
              r1[18] = r7;
              throw r0;
            case 1568:
              handler = 4136;
              r56 = r1[13];
              r57 = r1[12];
              r58 = r1[16];
              r6 = r58;
              r1[11] = r58;
              r1[15] = r48;
              r57 = r57[20];
              r56 = r56[9];
              r57 = Reflect.apply(r57, r47, [r56]);
              r1[17] = r16;
              r2 = r5;
              r1[18] = r5;
              handler = -1;
              r56 = {value: null, done: false};
              r56.value = r57;
              return r56;
            case 1631:
              handler = 4136;
              if (r3 === r5) { block = 1719; continue; }
              if (r3 === r4) { block = 1700; continue; }
              r58 = r1[14];
              r56 = r1[13];
              r57 = r1[12];
              r58 = Reflect.apply(r58, r47, [r0]);
              r56[19] = r58;
              r57 = r57[20];
              r56 = r56[9];
              r57 = Reflect.apply(r57, r47, [r56]);
              r1[17] = r17;
              r2 = r5;
              r1[18] = r5;
              handler = -1;
              r56 = {value: null, done: false};
              r56.value = r57;
              return r56;
            case 1700:
              handler = 4136;
              r2 = r7;
              r1[18] = r7;
              handler = -1;
              r56 = {value: null, done: true};
              r56.value = r0;
              return r56;
            case 1719:
              handler = 4136;
              r2 = r7;
              r1[18] = r7;
              throw r0;
            case 1728:
              handler = 4136;
              if (r3 === r5) { block = 2011; continue; }
              if (r3 === r4) { block = 1992; continue; }
              r57 = r1[13];
              r56 = r1[12];
              r58 = r57[15];
              r57 = r58.toLowerCase;
              r58 = Reflect.apply(r57, r58, []);
              r57 = r58.startsWith;
              r56 = r56[4];
              r58 = Reflect.apply(r57, r58, [r56]);
              r56 = r1[13];
              r57 = r1[12];
              if (r58) { block = 1872; continue; }
              r59 = r57[0];
              r58 = r57[1];
              r58 = r58[11];
              r58 = Reflect.apply(r59, r47, [r58]);
              r58 = r58.base64ToBytes;
              r1[14] = r58;
              r58 = r57[3];
              r58 = r58.default;
              r60 = r58.fs;
              r59 = r60.readFile;
              r58 = r56[9];
              r59 = Reflect.apply(r59, r60, [r58, r19]);
              r1[17] = r18;
              r2 = r5;
              r1[18] = r5;
              handler = -1;
              r58 = {value: null, done: false};
              r58.value = r59;
              return r58;
            case 1872:
              handler = 4136;
              r57 = r57[19];
              r56 = r56[11];
              r56 = r56.headers;
              r56 = Reflect.apply(r57, r47, [r56, r20]);
              if (r56) { block = 1897; continue; }
              r56 = r21;
            case 1897:
              handler = 4136;
              r57 = r1[13];
              r57[16] = r56;
              r58 = r57[5];
              r56 = r57[16];
              r56 = Reflect.apply(r58, r47, [r56]);
              r57[17] = r56;
              r56 = r1[13];
              r57 = r1[12];
              r1[15] = r7;
              r60 = r57[13];
              r69 = r56[8];
              r57 = r56[10];
              r68 = r57.request;
              r67 = r56[9];
              r66 = r56[17];
              r70 = void 0;
              r57 = Reflect.apply(r60, r70, [r69, r68, r67, r66]);
              r1[17] = r22;
              r2 = r5;
              r1[18] = r5;
              handler = -1;
              r56 = {value: null, done: false};
              r56.value = r57;
              return r56;
            case 1992:
              handler = 4136;
              r2 = r7;
              r1[18] = r7;
              handler = -1;
              r56 = {value: null, done: true};
              r56.value = r0;
              return r56;
            case 2011:
              handler = 4136;
              r2 = r7;
              r1[18] = r7;
              throw r0;
            case 2020:
              handler = 4136;
              if (r3 === r5) { block = 2189; continue; }
              if (r3 === r4) { block = 2170; continue; }
              r56 = r1[13];
              r57 = r1[12];
              r58 = r57[0];
              r57 = r57[1];
              r57 = r57[6];
              r57 = Reflect.apply(r58, r47, [r57]);
              r59 = r57.ApiError;
              r57 = r56[11];
              r58 = r57.status;
              r57 = H.globalValue("HermesInternal");
              r57 = r57.concat;
              r58 = Reflect.apply(r57, r23, [r58]);
              r57 = r56[11];
              r60 = r57.status;
              r56 = r56[14];
              r57 = r40;
              if (!r56) { block = 2133; continue; }
              r56 = r1[13];
              r61 = r56[14];
              r56 = H.globalValue("HermesInternal");
              r56 = r56.concat;
              r57 = Reflect.apply(r56, r24, [r61]);
            case 2133:
              handler = 4136;
              r56 = H.globalValue("HermesInternal");
              r56 = r56.concat;
              r68 = Reflect.apply(r56, r25, [r60, r57]);
              r57 = void 0;
              r70 = r57;
              r69 = r58;
              r56 = Reflect.construct(r59, [r69, r68]);
              r56 = H.isObject(r56) ? r56 : r57;
              throw r56;
            case 2170:
              handler = 4136;
              r2 = r7;
              r1[18] = r7;
              handler = -1;
              r56 = {value: null, done: true};
              r56.value = r0;
              return r56;
            case 2189:
              handler = 4136;
              r2 = r7;
              r1[18] = r7;
              throw r0;
            case 2198:
              handler = 4136;
              if (r3 === r5) { block = 2277; continue; }
              if (r3 === r4) { block = 2258; continue; }
              r56 = r1[13];
              r57 = r1[12];
              r56[14] = r0;
              r57 = r57[20];
              r56 = r56[9];
              r57 = Reflect.apply(r57, r47, [r56]);
              r1[17] = r26;
              r2 = r5;
              r1[18] = r5;
              handler = -1;
              r56 = {value: null, done: false};
              r56.value = r57;
              return r56;
            case 2258:
              handler = 4136;
              r2 = r7;
              r1[18] = r7;
              handler = -1;
              r56 = {value: null, done: true};
              r56.value = r0;
              return r56;
            case 2277:
              handler = 4136;
              r2 = r7;
              r1[18] = r7;
              throw r0;
            case 2286:
              handler = 4136;
              if (r3 === r5) { block = 2376; continue; }
              if (r3 === r4) { block = 2357; continue; }
              r56 = r1[13];
              r57 = r1[12];
              r62 = r57[9];
              r69 = r56[0];
              r68 = r56[2];
              r67 = r56[3];
              r66 = r56[4];
              r65 = r56[5];
              r64 = r56[6];
              r70 = void 0;
              r63 = true;
              r57 = Reflect.apply(r62, r70, [r69, r68, r67, r66, r65, r64, r63]);
              r2 = r7;
              r1[18] = r7;
              handler = -1;
              r56 = {value: null, done: true};
              r56.value = r57;
              return r56;
            case 2357:
              handler = 4136;
              r2 = r7;
              r1[18] = r7;
              handler = -1;
              r56 = {value: null, done: true};
              r56.value = r0;
              return r56;
            case 2376:
              handler = 4136;
              r2 = r7;
              r1[18] = r7;
              throw r0;
            case 2385:
              handler = 4136;
              if (r3 === r5) { block = 2615; continue; }
              if (r3 === r4) { block = 2596; continue; }
              r56 = r1[13];
              r56[13] = r0;
              r56 = r56[11];
              r56 = r56.status;
              if (!(r56 === r28)) { block = 2533; continue; }
              r56 = r1[13];
              r57 = r56[7];
              if (r57) { block = 2533; continue; }
              r57 = r1[12];
              r58 = r57[0];
              r57 = r57[1];
              r57 = r57[10];
              r57 = Reflect.apply(r58, r47, [r57]);
              r59 = r57.adoptClockSkew;
              r58 = r56[8];
              r57 = r56[10];
              r57 = r57.request;
              r56 = r56[13];
              r56 = Reflect.apply(r59, r47, [r58, r57, r56]);
              if (!r56) { block = 2533; continue; }
              r56 = r1[13];
              r57 = r1[12];
              r57 = r57[20];
              r56 = r56[9];
              r57 = Reflect.apply(r57, r47, [r56]);
              r1[17] = r29;
              r2 = r5;
              r1[18] = r5;
              handler = -1;
              r56 = {value: null, done: false};
              r56.value = r57;
              return r56;
            case 2533:
              handler = 4136;
              r56 = r1[13];
              r57 = r1[12];
              r59 = r57[15];
              r58 = r56[13];
              r57 = r56[8];
              r56 = r56[10];
              r56 = r56.request;
              r57 = Reflect.apply(r59, r47, [r58, r57, r56]);
              r1[17] = r30;
              r2 = r5;
              r1[18] = r5;
              handler = -1;
              r56 = {value: null, done: false};
              r56.value = r57;
              return r56;
            case 2596:
              handler = 4136;
              r2 = r7;
              r1[18] = r7;
              handler = -1;
              r56 = {value: null, done: true};
              r56.value = r0;
              return r56;
            case 2615:
              handler = 4136;
              r2 = r7;
              r1[18] = r7;
              throw r0;
            case 2624:
              handler = 4136;
              if (r3 === r5) { block = 2672; continue; }
              if (r3 === r4) { block = 2649; continue; }
              r58 = r1[13];
              r58[11] = r0;
              r1[15] = r48;
              block = 2970; continue;
            case 2649:
              handler = 4136;
              r1[15] = r48;
              r2 = r7;
              r1[18] = r7;
              handler = -1;
              r56 = {value: null, done: true};
              r56.value = r0;
              return r56;
            case 2672:
              handler = 4136;
              r2 = r7;
              r1[18] = r7;
              throw r0;
            case 2681:
              handler = 4136;
              r57 = r1[13];
              r56 = r1[12];
              r59 = r1[16];
              r6 = r59;
              r1[15] = r48;
              r57[26] = r59;
              r57 = r57[26];
              r59 = r56[0];
              r56 = r56[1];
              r56 = r56[3];
              r56 = Reflect.apply(r59, r47, [r56]);
              r56 = r56.NativeDownloadCancelled;
              r56 = r57 instanceof r56;
              if (r56) { block = 2886; continue; }
              r57 = r1[13];
              r56 = r1[12];
              r57 = r57[26];
              r59 = r56[0];
              r56 = r56[1];
              r56 = r56[3];
              r56 = Reflect.apply(r59, r47, [r56]);
              r56 = r56.NativeDownloadError;
              r56 = r57 instanceof r56;
              if (!r56) { block = 2876; continue; }
              r56 = r1[13];
              r56 = r56[26];
              r56 = r56.code;
              if (r56 === r31) { block = 2817; continue; }
              r56 = r1[13];
              r56 = r56[26];
              r56 = r56.code;
              if (!(r56 === r32)) { block = 2876; continue; }
            case 2817:
              handler = 4136;
              r56 = r1[13];
              r57 = r1[12];
              r59 = r56[12];
              r60 = r57[7];
              r59 = r59 + r5;
              if (r59 >= r60) { block = 2876; continue; }
              r59 = r56[12];
              r59 = r59 + r5;
              r56[12] = r59;
              r60 = r56[12];
              r59 = r57[7];
              r58 = r56;
              r56 = r58;
              if (r60 < r59) { block = 3205; continue; }
              block = 2970; continue;
            case 2876:
              handler = 4136;
              r59 = r1[13];
              r59 = r59[26];
              throw r59;
            case 2886:
              handler = 4136;
              r59 = H.globalValue("Error");
              r60 = void 0;
              r70 = r60;
              r69 = r33;
              r59 = Reflect.construct(r59, [r69]);
              r59 = H.isObject(r59) ? r59 : r60;
              throw r59;
            case 2912:
              handler = 4136;
              if (r3 === r5) { block = 3482; continue; }
              if (r3 === r4) { block = 3463; continue; }
              r61 = r1[13];
              r62 = r1[12];
              r61[10] = r34;
              r61[11] = r34;
              r61[12] = r48;
              r60 = r61[12];
              r59 = r62[7];
              r58 = r61;
              r57 = r62;
              r56 = r58;
              if (r60 < r59) { block = 3205; continue; }
            case 2970:
              handler = 4136;
              r59 = r58[11];
              if (!r59) { block = 2984; continue; }
              r59 = r58[10];
              if (r59) { block = 2999; continue; }
            case 2984:
              handler = 4136;
              r2 = r7;
              r1[18] = r7;
              handler = -1;
              r59 = {value: null, done: true};
              return r59;
            case 2999:
              handler = 4136;
              r58 = r58[11];
              r58 = r58.status;
              if (r58 < r35) { block = 3157; continue; }
              r58 = r1[13];
              r58 = r58[11];
              r58 = r58.status;
              if (r58 >= r36) { block = 3157; continue; }
              r58 = r1[13];
              r59 = r1[12];
              r59 = r59[19];
              r58 = r58[11];
              r58 = r58.headers;
              r60 = Reflect.apply(r59, r47, [r58, r37]);
              if (r60) { block = 3068; continue; }
              r60 = r40;
            case 3068:
              handler = 4136;
              r58 = r1[13];
              r59 = r1[12];
              r58[15] = r60;
              r59 = r59[3];
              r59 = r59.default;
              r60 = r59.fs;
              r59 = r60.stat;
              r58 = r58[9];
              r61 = Reflect.apply(r59, r60, [r58]);
              r60 = r61.then;
              r59 = make36397(r47);
              r58 = make36396(r47);
              r59 = Reflect.apply(r60, r61, [r58, r59]);
              r1[17] = r38;
              r2 = r5;
              r1[18] = r5;
              handler = -1;
              r58 = {value: null, done: false};
              r58.value = r59;
              return r58;
            case 3157:
              handler = 4136;
              r58 = r1[13];
              r59 = r1[12];
              r59 = r59[17];
              r58 = r58[9];
              r59 = Reflect.apply(r59, r47, [r58]);
              r1[17] = r39;
              r2 = r5;
              r1[18] = r5;
              handler = -1;
              r58 = {value: null, done: false};
              r58.value = r59;
              return r58;
            case 3205:
              handler = 4136;
              r58 = r57[0];
              r57 = r57[1];
              r57 = r57[10];
              r57 = Reflect.apply(r58, r47, [r57]);
              r60 = r57.sealDownloadRequest;
              r59 = r56[8];
              r57 = r56[1];
              r58 = r57.url;
              r57 = r56[1];
              r57 = r57.body;
              r57 = Reflect.apply(r60, r47, [r59, r58, r57]);
              r56[10] = r57;
              r56 = r56[10];
              if (r56) { block = 3283; continue; }
              r2 = r7;
              r1[18] = r7;
              handler = -1;
              r56 = {value: null, done: true};
              return r56;
            case 3283:
              handler = 4136;
              r59 = r1[13];
              r56 = r1[12];
              r1[15] = r5;
              r58 = r56[0];
              r57 = r56[1];
              r57 = r57[3];
              r57 = Reflect.apply(r58, r47, [r57]);
              r58 = r57.downloadNatively;
              r57 = {url: null, headers: null, body: null, destPath: null, idleTimeoutMs: null, totalTimeoutMs: null, maxAttempts: 1};
              r60 = r59[1];
              r60 = r60.url;
              r57.url = r60;
              r60 = {};
              r61 = r59[1];
              r68 = r61.headers;
              r69 = r60;
              r61 = H.spread(r69, r68);
              r61 = r59[10];
              r68 = r61.headers;
              r69 = r60;
              r61 = H.spread(r69, r68);
              r57.headers = r60;
              r60 = r59[10];
              r60 = r60.body;
              r57.body = r60;
              r60 = r59[9];
              r57.destPath = r60;
              r60 = r56[5];
              r57.idleTimeoutMs = r60;
              r56 = r56[6];
              r57.totalTimeoutMs = r56;
              r56 = {signal: null};
              r59 = r59[6];
              r56.signal = r59;
              r57 = Reflect.apply(r58, r47, [r57, r56]);
              r1[17] = r49;
              r2 = r5;
              r1[18] = r5;
              handler = -1;
              r56 = {value: null, done: false};
              r56.value = r57;
              return r56;
            case 3463:
              handler = 4136;
              r2 = r7;
              r1[18] = r7;
              handler = -1;
              r56 = {value: null, done: true};
              r56.value = r0;
              return r56;
            case 3482:
              handler = 4136;
              r2 = r7;
              r1[18] = r7;
              throw r0;
            case 3491:
              handler = 4136;
              if (r3 === r5) { block = 3667; continue; }
              if (r3 === r4) { block = 3648; continue; }
              r56 = r1[13];
              r57 = r1[12];
              r60 = r56[4];
              r61 = r56[3];
              r59 = r61.replace;
              r58 = new RegExp("[^A-Za-z0-9._-]", "g");
              r67 = Reflect.apply(r59, r61, [r58, r44]);
              r58 = H.globalValue("HermesInternal");
              r58 = r58.concat;
              r70 = r40;
              r69 = r60;
              r68 = r41;
              r66 = r42;
              r58 = Reflect.apply(r58, r70, [r69, r68, r67, r66]);
              r56[9] = r58;
              r57 = r57[3];
              r57 = r57.default;
              r58 = r57.fs;
              r57 = r58.mkdir;
              r56 = r56[4];
              r58 = Reflect.apply(r57, r58, [r56]);
              r57 = r58.catch;
              r56 = make36395(r47);
              r57 = Reflect.apply(r57, r58, [r56]);
              r1[17] = r7;
              r2 = r5;
              r1[18] = r5;
              handler = -1;
              r56 = {value: null, done: false};
              r56.value = r57;
              return r56;
            case 3648:
              handler = 4136;
              r2 = r7;
              r1[18] = r7;
              handler = -1;
              r56 = {value: null, done: true};
              r56.value = r0;
              return r56;
            case 3667:
              handler = 4136;
              r2 = r7;
              r1[18] = r7;
              throw r0;
            case 3676:
              handler = 4136;
              if (r3 === r5) { block = 3813; continue; }
              if (r3 === r4) { block = 3794; continue; }
              r56 = r1[13];
              r56 = r56[1];
              r56 = r56.e2ee;
              if (r56) { block = 3719; continue; }
              r2 = r7;
              r1[18] = r7;
              handler = -1;
              r56 = {value: null, done: true};
              return r56;
            case 3719:
              handler = 4136;
              r58 = r1[13];
              r56 = r1[12];
              r57 = r58[0];
              r57 = r57.session;
              r58[8] = r57;
              r57 = r56[0];
              r56 = r56[1];
              r56 = r56[9];
              r56 = Reflect.apply(r57, r47, [r56]);
              r56 = r56.ensureRandom;
              r57 = Reflect.apply(r56, r47, []);
              r1[17] = r4;
              r2 = r5;
              r1[18] = r5;
              handler = -1;
              r56 = {value: null, done: false};
              r56.value = r57;
              return r56;
            case 3794:
              handler = 4136;
              r2 = r7;
              r1[18] = r7;
              handler = -1;
              r56 = {value: null, done: true};
              r56.value = r0;
              return r56;
            case 3813:
              handler = 4136;
              r2 = r7;
              r1[18] = r7;
              throw r0;
            case 3822:
              handler = 4136;
              if (r3 === r5) { block = 4038; continue; }
              if (r3 === r4) { block = 4019; continue; }
              r1[12] = r45;
              r56 = H.scope(null);
              r1[13] = r56;
              r56[7] = r47;
              r57 = r1[0];
              r56[0] = r57;
              r57 = r1[1];
              r56[1] = r57;
              r57 = r1[2];
              r56[2] = r57;
              r57 = r1[3];
              r56[3] = r57;
              r57 = r1[4];
              r56[4] = r57;
              r57 = r1[5];
              r56[5] = r57;
              r57 = r1[6];
              r56[6] = r57;
              r57 = r1[7];
              if (!(r57 === r47)) { block = 3920; continue; }
              r57 = false;
            case 3920:
              handler = 4136;
              r56[7] = r57;
              r56[8] = r47;
              r56[9] = r47;
              r56[10] = r47;
              r56[11] = r47;
              r56[12] = r47;
              r56[13] = r47;
              r56[14] = r47;
              r56[15] = r47;
              r56[16] = r47;
              r56[17] = r47;
              r56[18] = r47;
              r56[19] = r47;
              r56[20] = r47;
              r56[21] = r47;
              r56[22] = r47;
              r56[23] = r47;
              r56[24] = r47;
              r56[25] = r47;
              r1[17] = r5;
              r2 = r5;
              r1[18] = r5;
              handler = -1;
              r56 = {value: void 0, done: false};
              return r56;
            case 4019:
              handler = 4136;
              r2 = r7;
              r1[18] = r7;
              handler = -1;
              r56 = {value: null, done: true};
              r56.value = r0;
              return r56;
            case 4038:
              handler = 4136;
              r2 = r7;
              r1[18] = r7;
              throw r0;
            case 4047:
              handler = 4136;
              if (r3 === r5) { block = 4127; continue; }
              if (r3 === r4) { block = 4104; continue; }
            case 4055:
              handler = 4136;
              r56 = r1[13];
              r57 = {mediaType: null, path: null};
              r58 = r56[23];
              r57.mediaType = r58;
              r56 = r56[24];
              r57.path = r56;
              r1[15] = r48;
              r2 = r7;
              r1[18] = r7;
              handler = -1;
              r56 = {value: null, done: true};
              r56.value = r57;
              return r56;
            case 4104:
              handler = 4136;
              r1[15] = r48;
              r2 = r7;
              r1[18] = r7;
              handler = -1;
              r56 = {value: null, done: true};
              r56.value = r0;
              return r56;
            case 4127:
              handler = 4136;
              r2 = r7;
              r1[18] = r7;
              throw r0;
            case 4136:
              handler = -1;
              r56 = caught;
              r6 = r56;
              r1[16] = r56;
              r56 = r1[15];
              if (r48 === r56) { block = 4227; continue; }
              if (r5 === r56) { block = 4218; continue; }
              if (r4 === r56) { block = 4209; continue; }
              if (r7 === r56) { block = 4200; continue; }
              if (r55 === r56) { block = 4191; continue; }
              if (r49 === r56) { block = 4182; continue; }
              r1[17] = r50;
              block = 209; continue;
            case 4182:
              handler = -1;
              r1[17] = r51;
              block = 209; continue;
            case 4191:
              handler = -1;
              r1[17] = r52;
              block = 209; continue;
            case 4200:
              handler = -1;
              r1[17] = r53;
              block = 209; continue;
            case 4209:
              handler = -1;
              r1[17] = r54;
              block = 209; continue;
            case 4218:
              handler = -1;
              r1[17] = r55;
              block = 209; continue;
            case 4227:
              handler = -1;
              r2 = r7;
              r1[18] = r7;
              throw r6;
            case 4236:
              handler = -1;
              if (r3 === r5) { block = 4268; continue; }
              if (r3 === r4) { block = 4256; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 4256:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 4268:
              handler = -1;
              throw r0;
            case 4270:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[18] = r0;
              r69 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r69);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31455 · ?anon_0_
  function make31455(env) {
    return H.capture(function fn31455(arg1, arg2, arg3, arg4) {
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
              r0 = r1[9];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 784; continue; }
              r0 = arg2;
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = env.p;
              r11 = void 0;
              r10 = "base64";
              r9 = 4;
              r8 = null;
              if (r6 === r7) { block = 750; continue; }
            case 58:
              handler = 722;
              r2 = r4;
              r1[9] = r4;
              r6 = r1[8];
              if (r13 === r6) { block = 550; continue; }
              if (r5 === r6) { block = 454; continue; }
              if (r4 === r6) { block = 255; continue; }
              if (r7 === r6) { block = 163; continue; }
              if (r3 === r5) { block = 154; continue; }
              if (r3 === r4) { block = 135; continue; }
              r6 = r1[5];
              r6 = r6[6];
              r14 = r6.byteLength;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r14;
              return r6;
            case 135:
              handler = 722;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 154:
              handler = 722;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 163:
              handler = 722;
              if (r3 === r5) { block = 246; continue; }
              if (r3 === r4) { block = 223; continue; }
              r6 = r1[5];
              r6[4] = r0;
              r14 = r6[4];
              if (!(r14 === r8)) { block = 196; continue; }
              r1[7] = r13;
              block = 458; continue;
            case 196:
              handler = 722;
              r14 = r6[4];
              r1[7] = r13;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r14;
              return r6;
            case 223:
              handler = 722;
              r1[7] = r13;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 246:
              handler = 722;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 255:
              handler = 722;
              if (r3 === r5) { block = 445; continue; }
              if (r3 === r4) { block = 426; continue; }
              r14 = r1[4];
              r6 = r1[5];
              r17 = r1[6];
              r14 = Reflect.apply(r14, r11, [r0]);
              r6[5] = r14;
              r15 = r17[0];
              r14 = r17[1];
              r14 = r14[10];
              r14 = Reflect.apply(r15, r11, [r14]);
              r18 = r14.openFileChunk;
              r16 = r6[0];
              r15 = r6[1];
              r14 = r6[5];
              r14 = Reflect.apply(r18, r11, [r16, r15, r14]);
              r6[6] = r14;
              r14 = r17[3];
              r14 = r14.default;
              r16 = r14.fs;
              r15 = r16.writeFile;
              r14 = r6[3];
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[12];
              r17 = Reflect.apply(r18, r11, [r17]);
              r17 = r17.bytesToBase64;
              r6 = r6[6];
              r6 = Reflect.apply(r17, r11, [r6]);
              r14 = Reflect.apply(r15, r16, [r14, r6, r10]);
              r1[8] = r9;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r14;
              return r6;
            case 426:
              handler = 722;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 445:
              handler = 722;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 454:
              handler = 722;
              r1[7] = r13;
            case 458:
              handler = 722;
              r6 = r1[5];
              r14 = r1[6];
              r16 = r14[0];
              r15 = r14[1];
              r15 = r15[11];
              r15 = Reflect.apply(r16, r11, [r15]);
              r15 = r15.base64ToBytes;
              r1[4] = r15;
              r14 = r14[3];
              r14 = r14.default;
              r15 = r14.fs;
              r14 = r15.readFile;
              r6 = r6[2];
              r14 = Reflect.apply(r14, r15, [r6, r10]);
              r1[8] = r4;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r14;
              return r6;
            case 550:
              handler = 722;
              if (r3 === r5) { block = 713; continue; }
              if (r3 === r4) { block = 694; continue; }
              r1[6] = r12;
              r6 = H.scope(null);
              r1[5] = r6;
              r17 = r1[0];
              r6[0] = r17;
              r16 = r1[1];
              r6[1] = r16;
              r15 = r1[2];
              r6[2] = r15;
              r14 = r1[3];
              r6[3] = r14;
              r6[4] = r11;
              r6[5] = r11;
              r6[6] = r11;
              r1[7] = r5;
              r18 = r12[0];
              r6 = r12[1];
              r6 = r6[10];
              r6 = Reflect.apply(r18, r11, [r6]);
              r6 = r6.openFileNative;
              r23 = void 0;
              r22 = r17;
              r21 = r16;
              r20 = r15;
              r19 = r14;
              r14 = Reflect.apply(r6, r23, [r22, r21, r20, r19]);
              r1[8] = r7;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r14;
              return r6;
            case 694:
              handler = 722;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 713:
              handler = 722;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 722:
              handler = -1;
              r6 = caught;
              r14 = r1[7];
              if (r13 === r14) { block = 741; continue; }
              r1[8] = r5;
              block = 58; continue;
            case 741:
              handler = -1;
              r2 = r7;
              r1[9] = r7;
              throw r6;
            case 750:
              handler = -1;
              if (r3 === r5) { block = 782; continue; }
              if (r3 === r4) { block = 770; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 770:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 782:
              handler = -1;
              throw r0;
            case 784:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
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

  // F31456 · ?anon_0_
  function make31456(env) {
    return H.capture(function fn31456(arg1, arg2, arg3) {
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
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 518; continue; }
              r0 = arg2;
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = void 0;
              r11 = 200;
              r10 = null;
              r9 = globalThis;
              r8 = env.p;
              if (r6 === r7) { block = 484; continue; }
            case 56:
              handler = 443;
              r2 = r4;
              r1[7] = r4;
              r6 = r1[6];
              if (r13 === r6) { block = 119; continue; }
              if (r5 === r6) { block = 96; continue; }
              r14 = r1[3];
              r1[5] = r5;
              r6 = r14[0];
              r14[1] = r6;
              block = 240; continue;
            case 96:
              handler = 443;
              r1[5] = r13;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: "", done: true};
              return r6;
            case 119:
              handler = 443;
              if (r3 === r5) { block = 434; continue; }
              if (r3 === r4) { block = 415; continue; }
              r1[4] = r8;
              r14 = H.scope(null);
              r1[3] = r14;
              r17 = r1[0];
              r14[0] = r17;
              r16 = r1[1];
              r15 = r1[2];
              r14[1] = r12;
              r14[2] = r12;
              r14[3] = r12;
              if (!r17) { block = 396; continue; }
              r6 = r17.byteLength;
              if (r6 === r13) { block = 396; continue; }
              r14[1] = r17;
              r1[5] = r4;
              r18 = r8[0];
              r6 = r8[1];
              r6 = r6[10];
              r6 = Reflect.apply(r18, r12, [r6]);
              r6 = r6.openDownloadEnvelope;
              r6 = Reflect.apply(r6, r12, [r16, r15, r17]);
              r14[1] = r6;
              r1[5] = r5;
            case 240:
              handler = 443;
              r6 = r1[3];
              r14 = r1[4];
              r15 = r14[0];
              r14 = r14[1];
              r14 = r14[11];
              r14 = Reflect.apply(r15, r12, [r14]);
              r15 = r14.utf8Text;
              r14 = r6[1];
              r14 = Reflect.apply(r15, r12, [r14]);
              r6[2] = r14;
              r16 = H.globalValue("JSON");
              r15 = r16.parse;
              r14 = r6[2];
              r14 = Reflect.apply(r15, r16, [r14]);
              r6[3] = r14;
              r14 = H.globalValue("String");
              r15 = r6[3];
              r16 = r15 == r10;
              r6 = void 0;
              if (r16) { block = 346; continue; }
              r15 = r15.error;
              r16 = r15 == r10;
              r6 = void 0;
              if (r16) { block = 346; continue; }
              r6 = r15.message;
            case 346:
              handler = 443;
              if (r6) { block = 357; continue; }
              r15 = r1[3];
              r6 = r15[2];
            case 357:
              handler = 443;
              r14 = Reflect.apply(r14, r12, [r6]);
              r6 = r14.slice;
              r14 = Reflect.apply(r6, r14, [r13, r11]);
              r1[5] = r13;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r14;
              return r6;
            case 396:
              handler = 443;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: "", done: true};
              return r6;
            case 415:
              handler = 443;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 434:
              handler = 443;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 443:
              handler = -1;
              r6 = caught;
              r14 = r1[5];
              if (r13 === r14) { block = 475; continue; }
              if (r5 === r14) { block = 466; continue; }
              r1[6] = r4;
              block = 56; continue;
            case 466:
              handler = -1;
              r1[6] = r5;
              block = 56; continue;
            case 475:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 484:
              handler = -1;
              if (r3 === r5) { block = 516; continue; }
              if (r3 === r4) { block = 504; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 504:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 516:
              handler = -1;
              throw r0;
            case 518:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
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

  // F31457 · ?anon_0_
  function make31457(env) {
    return H.capture(function fn31457(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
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
              if (r0 === r4) { block = 349; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = env.p;
              r9 = void 0;
              r8 = "base64";
              if (r6 === r7) { block = 315; continue; }
            case 53:
              handler = 287;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[2];
              if (r11 === r6) { block = 163; continue; }
              if (r5 === r6) { block = 144; continue; }
              if (r3 === r5) { block = 135; continue; }
              if (r3 === r4) { block = 112; continue; }
              r6 = r1[1];
              r12 = Reflect.apply(r6, r9, [r0]);
              r1[3] = r11;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r12;
              return r6;
            case 112:
              handler = 287;
              r1[3] = r11;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 135:
              handler = 287;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 144:
              handler = 287;
              r1[3] = r11;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 163:
              handler = 287;
              if (r3 === r5) { block = 278; continue; }
              if (r3 === r4) { block = 259; continue; }
              r13 = r1[0];
              r1[3] = r5;
              r12 = r10[0];
              r6 = r10[1];
              r6 = r6[11];
              r6 = Reflect.apply(r12, r9, [r6]);
              r6 = r6.base64ToBytes;
              r1[1] = r6;
              r6 = r10[3];
              r6 = r6.default;
              r12 = r6.fs;
              r6 = r12.readFile;
              r12 = Reflect.apply(r6, r12, [r13, r8]);
              r1[2] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 259:
              handler = 287;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 278:
              handler = 287;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 287:
              handler = -1;
              r6 = caught;
              r12 = r1[3];
              if (r11 === r12) { block = 306; continue; }
              r1[2] = r5;
              block = 53; continue;
            case 306:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 315:
              handler = -1;
              if (r3 === r5) { block = 347; continue; }
              if (r3 === r4) { block = 335; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 335:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 347:
              handler = -1;
              throw r0;
            case 349:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F31458 · ?anon_0_
  function make31458(env) {
    return H.capture(function fn31458(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[1];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 277; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 240; continue; }
              handler = 229;
              r2 = r4;
              r1[1] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 229;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 229;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 114:
              handler = 229;
              r5 = 1;
              if (r3 === r5) { block = 220; continue; }
              if (r3 === r4) { block = 201; continue; }
              r9 = r1[0];
              r7 = env.p;
              r7 = r7[3];
              r7 = r7.default;
              r8 = r7.fs;
              r7 = r8.unlink;
              r9 = Reflect.apply(r7, r8, [r9]);
              r8 = r9.catch;
              r7 = void 0;
              r7 = make36399(r7);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r5;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 201:
              handler = 229;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 220:
              handler = 229;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 229:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 240:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 275; continue; }
              if (r3 === r4) { block = 263; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 263:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 275:
              handler = -1;
              throw r0;
            case 277:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
              r10 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r10);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36394
  function make36394(env) {
    return H.capture(function fn36394(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const get_API_BASE = value4.API_BASE;
      const value5 = value2[5];
      const value6 = value(value5);
      const get_PATH = value6.PATH;
      const get_sessionAttachment = get_PATH.sessionAttachment;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [arg1, get_API_BASE, get_sessionAttachment]);
    }, env);
  }

  // F36395
  function make36395(env) {
    return H.capture(function fn36395() {
      return void 0;
    }, env);
  }

  // F36396
  function make36396(env) {
    return H.capture(function fn36396(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r5 = arg1;
      r3 = globalThis;
      r4 = H.globalValue("Number");
      r1 = null;
      r2 = r5 == r1;
      r1 = void 0;
      r3 = void 0;
      if (!(r2)) {
        r3 = r5.size;
      }
      if (!(r3)) {
        r3 = 0;
      }
      r3 = Reflect.apply(r4, r1, [r3]);
      return r3;
    }, env);
  }

  // F36397
  function make36397(env) {
    return H.capture(function fn36397() {
      return 0;
    }, env);
  }

  // F36398
  function make36398(env) {
    return H.capture(function fn36398(arg1) {
      const get_toString = arg1.toString;
      const value = Reflect.apply(get_toString, arg1, [16]);
      const get_padStart = value.padStart;
      return Reflect.apply(get_padStart, value, [2, "0"]);
    }, env);
  }

  // F36399
  function make36399(env) {
    return H.capture(function fn36399() {
      return void 0;
    }, env);
  }

  return make1248(void 0);
};
