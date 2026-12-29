// Metro 2322 · deliverWebviewUpload
module.exports = function(H) {
  // F2323
  function make2323(env) {
    return H.capture(function module2322(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[6] = make16245(scope);
      scope[7] = make16246(scope);
      scope[9] = make16247(void 0);
      scope[10] = make16248(void 0);
      scope[11] = make16249(scope);
      scope[12] = make16250(scope);
      scope[13] = make16251(scope);
      scope[14] = make16253(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.WEBVIEW_UPLOAD_CHUNK_BYTES = void 0;
      exports.deliverWebviewUpload = make16252(scope);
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
      exports.WEBVIEW_UPLOAD_CHUNK_BYTES = 262144;
      scope[4] = 262144;
      const value6 = {picker_busy: "nativeErr.picker.busy", picker_no_presenter: "nativeErr.picker.noPresenter", picker_open_failed: "nativeErr.picker.openFailed", pick_web_too_large: "nativeErr.picker.webTooLarge", pick_web_read_failed: "nativeErr.picker.webReadFailed"};
      scope[5] = value6;
      scope[8] = false;
      return void 0;
    }, env);
  }

  // F16245 · uploadNative
  function make16245(env) {
    return H.capture(function uploadNative() {
      const value = env[3];
      const get_NativeModules = value.NativeModules;
      return get_NativeModules.DSHFilePicker;
    }, env);
  }

  // F16246 · canUploadThroughWebview
  function make16246(env) {
    return H.capture(function canUploadThroughWebview() {
      var r0, r1, r2, r3, r4, r5;
      r2 = env;
      r2 = r2[3];
      r2 = r2.NativeModules;
      r3 = r2.DSHFilePicker;
      r1 = null;
      r0 = r3 == r1;
      r4 = void 0;
      if (!(r0)) {
        r4 = r3.pickWebUpload;
      }
      r0 = typeof r4 === "function";
      if (!(!(typeof r4 === "function"))) {
        r1 = r3 == r1;
        r2 = void 0;
        if (!(r1)) {
          r2 = r3.readUploadChunk;
        }
        r0 = typeof r2 === "function";
      }
      return r0;
    }, env);
  }

  // F16247 · bytesOfBase64
  function make16247(env) {
    return H.capture(function bytesOfBase64(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r7 = arg1;
      r4 = r7.endsWith;
      r3 = "==";
      r3 = Reflect.apply(r4, r7, [r3]);
      r1 = 2;
      if (!(r3)) {
        r4 = r7.endsWith;
        r3 = "=";
        r3 = Reflect.apply(r4, r7, [r3]);
        r0 = 0;
        if (r3) {
          r0 = 1;
        }
        r1 = r0;
      }
      r5 = globalThis;
      r4 = H.globalValue("Math");
      r3 = r4.max;
      r6 = H.globalValue("Math");
      r5 = r6.floor;
      r7 = r7.length;
      r0 = 3;
      r2 = r7 * r0;
      r0 = 4;
      r0 = r2 / r0;
      r5 = Reflect.apply(r5, r6, [r0]);
      r0 = r5 - r1;
      r1 = 0;
      r3 = Reflect.apply(r3, r4, [r1, r0]);
      return r3;
    }, env);
  }

  // F16248 · safeInject
  function make16248(env) {
    return H.capture(function safeInject(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = 15;
              r2 = arg1;
              r1 = arg2;
              r0 = void 0;
              r0 = Reflect.apply(r2, r0, [r1]);
              block = 17; continue;
            case 15:
              handler = -1;
              r0 = caught;
            case 17:
              handler = -1;
              r0 = void 0;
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

  // F16249 · failureText
  function make16249(env) {
    return H.capture(function failureText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = arg1;
      r0 = void 0;
      r6 = void 0;
      if (r5) {
        r6 = void 0;
        if (!(!(typeof r5 === "object"))) {
          r2 = "code";
          r1 = r2 in r5;
          r6 = void 0;
          if (r1) {
            r6 = r5.code;
          }
        }
      }
      r2 = env;
      r3 = void 0;
      if (!(!(typeof r6 === "string"))) {
        r4 = r2[5];
        r3 = r4[r6];
      }
      if (!(r3)) {
        r7 = "";
        r4 = r7;
        if (r5) {
          r4 = r7;
          if (!(!(typeof r5 === "object"))) {
            r6 = "message";
            r1 = r6 in r5;
            r4 = r7;
            if (r1) {
              r6 = r5.message;
              r4 = r7;
              if (!(!(typeof r6 === "string"))) {
                r4 = r5.message;
              }
            }
          }
        }
        return r4;
      }
      r4 = r2[0];
      r2 = r2[1];
      r2 = r2[3];
      r2 = Reflect.apply(r4, r0, [r2]);
      r2 = r2.t;
      r2 = Reflect.apply(r2, r0, [r3]);
      return r2;
    }, env);
  }

  // F16250 · deliverFile
  function make16250(env) {
    return H.capture(function deliverFile(arg1, arg2, arg3, arg4, arg5, arg6) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[13];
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

  // F16251 · _deliverFile
  function make16251(env) {
    return H.capture(function _deliverFile() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make26724(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[13] = r2;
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

  // F16252 · deliverWebviewUpload
  function make16252(env) {
    return H.capture(function deliverWebviewUpload(arg1) {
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

  // F16253 · _deliverWebviewUpload
  function make16253(env) {
    return H.capture(function _deliverWebviewUpload() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make26725(r4);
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

  // F26724
  function make26724(env) {
    return H.capture(function fn26724(arg1, arg2, arg3, arg4, arg5, arg6) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[4] = arg5;
      scope[5] = arg6;
      scope[9] = 0;
      scope[10] = 0;
      scope[8] = 0;
      return H.generator(make33864(scope));
    }, env);
  }

  // F26725
  function make26725(env) {
    return H.capture(function fn26725(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make33865(scope));
    }, env);
  }

  // F33864 · ?anon_0_
  function make33864(env) {
    return H.capture(function fn33864(arg1, arg2, arg3, arg4, arg5, arg6) {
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
              r0 = r1[10];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 866; continue; }
              r0 = arg2;
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = globalThis;
              r11 = "application/octet-stream";
              r10 = "file";
              r9 = env.p;
              r8 = void 0;
              if (r6 === r7) { block = 832; continue; }
            case 61:
              handler = 804;
              r2 = r4;
              r1[10] = r4;
              r6 = r1[9];
              if (r13 === r6) { block = 463; continue; }
              if (r5 === r6) { block = 440; continue; }
              if (r3 === r5) { block = 431; continue; }
              if (r3 === r4) { block = 408; continue; }
              r6 = r1[6];
              r6[10] = r0;
              r14 = r6[10];
              if (!(typeof r14 === "string")) { block = 247; continue; }
              r6 = r6[10];
              r6 = r6.length;
              if (r6 === r13) { block = 247; continue; }
              r6 = r1[6];
              r14 = r1[7];
              r17 = r14[10];
              r16 = r6[5];
              r18 = r14[0];
              r15 = r14[1];
              r15 = r15[4];
              r15 = Reflect.apply(r18, r8, [r15]);
              r20 = r15.webviewUploadChunkScript;
              r19 = r6[2];
              r18 = r6[3];
              r15 = r6[10];
              r15 = Reflect.apply(r20, r8, [r19, r18, r15]);
              r15 = Reflect.apply(r17, r8, [r16, r15]);
              r15 = r14[9];
              r14 = r6[10];
              r14 = Reflect.apply(r15, r8, [r14]);
              r6[11] = r14;
              r6 = r6[11];
              if (r6 <= r13) { block = 247; continue; }
              r14 = r1[6];
              r15 = r14[9];
              r6 = r14[11];
              r6 = r15 + r6;
              r14[9] = r6;
              block = 707; continue;
            case 247:
              handler = 804;
              r17 = r1[6];
              r6 = r1[7];
              r15 = r6[10];
              r14 = r17[5];
              r16 = r6[0];
              r6 = r6[1];
              r6 = r6[4];
              r6 = Reflect.apply(r16, r8, [r6]);
              r16 = r6.webviewUploadEndScript;
              r6 = {token: null, index: null, name: null, type: null, size: null, lastModified: null, last: null};
              r18 = r17[2];
              r6.token = r18;
              r18 = r17[3];
              r6.index = r18;
              r18 = r17[6];
              r6.name = r18;
              r18 = r17[7];
              r6.type = r18;
              r18 = r17[8];
              if (r18) { block = 343; continue; }
              r17 = r1[6];
              r18 = r17[9];
            case 343:
              handler = 804;
              r17 = r1[6];
              r6.size = r18;
              r19 = H.globalValue("Date");
              r18 = r19.now;
              r18 = Reflect.apply(r18, r19, []);
              r6.lastModified = r18;
              r17 = r17[4];
              r6.last = r17;
              r6 = Reflect.apply(r16, r8, [r6]);
              r6 = Reflect.apply(r15, r8, [r14, r6]);
              r1[8] = r13;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r6 = {value: true, done: true};
              return r6;
            case 408:
              handler = 804;
              r1[8] = r13;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 431:
              handler = 804;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 440:
              handler = 804;
              r1[8] = r13;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r6 = {value: false, done: true};
              return r6;
            case 463:
              handler = 804;
              if (r3 === r5) { block = 795; continue; }
              if (r3 === r4) { block = 776; continue; }
              r1[7] = r9;
              r6 = H.scope(null);
              r1[6] = r6;
              r14 = r1[0];
              r6[0] = r14;
              r15 = r1[1];
              r6[1] = r15;
              r14 = r1[2];
              r6[2] = r14;
              r14 = r1[3];
              r6[3] = r14;
              r14 = r1[4];
              r6[4] = r14;
              r14 = r1[5];
              r6[5] = r14;
              r6[6] = r8;
              r6[7] = r8;
              r6[8] = r8;
              r6[9] = r8;
              r6[10] = r8;
              r6[11] = r8;
              r16 = r15.name;
              r14 = r10;
              if (!(typeof r16 === "string")) { block = 595; continue; }
              r16 = r15.name;
              r14 = r10;
              if (!r16) { block = 595; continue; }
              r14 = r15.name;
            case 595:
              handler = 804;
              r6[6] = r14;
              r16 = r15.type;
              r14 = r11;
              if (!(typeof r16 === "string")) { block = 631; continue; }
              r16 = r15.type;
              r14 = r11;
              if (!r16) { block = 631; continue; }
              r14 = r15.type;
            case 631:
              handler = 804;
              r6[7] = r14;
              r16 = r15.size;
              r14 = 0;
              if (!(typeof r16 === "number")) { block = 695; continue; }
              r18 = H.globalValue("Number");
              r17 = r18.isFinite;
              r16 = r15.size;
              r16 = Reflect.apply(r17, r18, [r16]);
              r14 = 0;
              if (!r16) { block = 695; continue; }
              r16 = r15.size;
              r16 = r16 >= r13;
              r14 = 0;
              if (!r16) { block = 695; continue; }
              r14 = r15.size;
            case 695:
              handler = 804;
              r6[8] = r14;
              r1[8] = r5;
              r6[9] = r13;
            case 707:
              handler = 804;
              r14 = r1[6];
              r6 = r1[7];
              r17 = r14[0];
              r16 = r17.readUploadChunk;
              r15 = r14[1];
              r15 = r15.path;
              r14 = r14[9];
              r6 = r6[4];
              r14 = Reflect.apply(r16, r17, [r15, r14, r6]);
              r1[9] = r4;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r14;
              return r6;
            case 776:
              handler = 804;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 795:
              handler = 804;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 804:
              handler = -1;
              r6 = caught;
              r14 = r1[8];
              if (r13 === r14) { block = 823; continue; }
              r1[9] = r5;
              block = 61; continue;
            case 823:
              handler = -1;
              r2 = r7;
              r1[10] = r7;
              throw r6;
            case 832:
              handler = -1;
              if (r3 === r5) { block = 864; continue; }
              if (r3 === r4) { block = 852; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 852:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 864:
              handler = -1;
              throw r0;
            case 866:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[10] = r0;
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

  // F33865 · ?anon_0_
  function make33865(env) {
    return H.capture(function fn33865(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37;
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
              if (r0 === r4) { block = 1262; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r16 = r2;
              r7 = 3;
              r5 = 1;
              r15 = 0;
              r14 = void 0;
              r13 = true;
              r12 = env.p;
              r11 = false;
              r10 = 4;
              r9 = globalThis;
              r8 = "nativeErr.picker.webReadFailed";
              if (r16 === r7) { block = 1228; continue; }
            case 62:
              handler = 1180;
              r2 = r4;
              r1[6] = r4;
              r16 = r1[5];
              if (r15 === r16) { block = 821; continue; }
              if (r5 === r16) { block = 800; continue; }
              if (r4 === r16) { block = 617; continue; }
              if (r7 === r16) { block = 365; continue; }
              if (r3 === r5) { block = 356; continue; }
              if (r3 === r4) { block = 325; continue; }
              r16 = r1[1];
              r16[6] = r0;
              r17 = r16[6];
              if (r17) { block = 288; continue; }
              r19 = r1[2];
              r20 = r19[10];
              r18 = r16[1];
              r21 = r19[0];
              r17 = r19[1];
              r17 = r17[4];
              r17 = Reflect.apply(r21, r14, [r17]);
              r21 = r17.webviewUploadAbortScript;
              r17 = r16[0];
              r17 = r17.token;
              r17 = Reflect.apply(r21, r14, [r17]);
              r17 = Reflect.apply(r20, r14, [r18, r17]);
              r18 = r19[0];
              r17 = r19[1];
              r17 = r17[5];
              r17 = Reflect.apply(r18, r14, [r17]);
              r18 = r17.showToast;
              r17 = {text: null, tone: "warn"};
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[3];
              r19 = Reflect.apply(r20, r14, [r19]);
              r19 = r19.t;
              r19 = Reflect.apply(r19, r14, [r8]);
              r17.text = r19;
              r17 = Reflect.apply(r18, r14, [r17]);
              r1[4] = r15;
              r17 = r1[2];
              r17[8] = r11;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 288:
              handler = 1180;
              r17 = r16[5];
              r17 = r17 + r5;
              r16[5] = r17;
              r17 = r16[5];
              r16 = r16[4];
              r16 = r16.length;
              if (r17 < r16) { block = 477; continue; }
              block = 468; continue;
            case 325:
              handler = 1180;
              r1[4] = r15;
              r16 = r1[2];
              r16[8] = r11;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 356:
              handler = 1180;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 365:
              handler = 1180;
              if (r3 === r5) { block = 608; continue; }
              if (r3 === r4) { block = 577; continue; }
              r16 = r1[1];
              r16[3] = r0;
              r18 = H.globalValue("Array");
              r17 = r18.isArray;
              r16 = r16[3];
              r16 = Reflect.apply(r17, r18, [r16]);
              if (r16) { block = 416; continue; }
              r19 = [];
              block = 424; continue;
            case 416:
              handler = 1180;
              r16 = r1[1];
              r19 = r16[3];
            case 424:
              handler = 1180;
              r16 = r1[1];
              r18 = r19.filter;
              r17 = make37353(r14);
              r17 = Reflect.apply(r18, r19, [r17]);
              r16[4] = r17;
              r16[5] = r15;
              r17 = r16[5];
              r16 = r16[4];
              r16 = r16.length;
              if (r17 < r16) { block = 477; continue; }
            case 468:
              handler = 1180;
              r1[4] = r5;
              block = 769; continue;
            case 477:
              handler = 1180;
              r17 = r1[1];
              r16 = r1[2];
              r22 = r16[12];
              r29 = r17[2];
              r18 = r17[4];
              r16 = r17[5];
              r28 = r18[r16];
              r16 = r17[0];
              r27 = r16.token;
              r26 = r17[5];
              r23 = r17[5];
              r16 = r17[4];
              r16 = r16.length;
              r16 = r16 - r5;
              r24 = r17[1];
              r25 = r23 === r16;
              r30 = void 0;
              r17 = Reflect.apply(r22, r30, [r29, r28, r27, r26, r25, r24]);
              r1[5] = r10;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 577:
              handler = 1180;
              r1[4] = r15;
              r16 = r1[2];
              r16[8] = r11;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 608:
              handler = 1180;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 617:
              handler = 1180;
              r16 = r1[1];
              r17 = r1[2];
              r18 = r1[3];
              r6 = r18;
              r1[4] = r5;
              r16[8] = r18;
              r20 = r17[10];
              r19 = r16[1];
              r21 = r17[0];
              r18 = r17[1];
              r18 = r18[4];
              r18 = Reflect.apply(r21, r14, [r18]);
              r21 = r18.webviewUploadAbortScript;
              r18 = r16[0];
              r18 = r18.token;
              r18 = Reflect.apply(r21, r14, [r18]);
              r18 = Reflect.apply(r20, r14, [r19, r18]);
              r18 = r17[11];
              r17 = r16[8];
              r17 = Reflect.apply(r18, r14, [r17]);
              r16[7] = r17;
              r16 = r16[7];
              if (!r16) { block = 769; continue; }
              r18 = r1[1];
              r16 = r1[2];
              r17 = r16[0];
              r16 = r16[1];
              r16 = r16[5];
              r16 = Reflect.apply(r17, r14, [r16]);
              r17 = r16.showToast;
              r16 = {text: null, tone: "warn"};
              r18 = r18[7];
              r16.text = r18;
              r16 = Reflect.apply(r17, r14, [r16]);
            case 769:
              handler = 1180;
              r1[4] = r15;
              r16 = r1[2];
              r16[8] = r11;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r16 = {value: void 0, done: true};
              return r16;
            case 800:
              handler = 1180;
              r17 = r1[2];
              r16 = r1[3];
              r6 = r16;
              r1[4] = r15;
              r17[8] = r11;
              throw r16;
            case 821:
              handler = 1180;
              if (r3 === r5) { block = 1171; continue; }
              if (r3 === r4) { block = 1152; continue; }
              r1[2] = r12;
              r17 = H.scope(null);
              r1[1] = r17;
              r18 = r1[0];
              r17[0] = r14;
              r17[1] = r14;
              r17[2] = r14;
              r17[3] = r14;
              r17[4] = r14;
              r17[5] = r14;
              r17[6] = r14;
              r17[7] = r14;
              r16 = r18.request;
              r17[0] = r16;
              r18 = r18.inject;
              r17[1] = r18;
              r19 = r12[8];
              if (r19) { block = 1089; continue; }
              r19 = r12[6];
              r20 = Reflect.apply(r19, r14, []);
              r17[2] = r20;
              if (!r20) { block = 940; continue; }
              r17 = r12[7];
              r17 = Reflect.apply(r17, r14, []);
              if (r17) { block = 1003; continue; }
            case 940:
              handler = 1180;
              r19 = r12[10];
              r21 = r12[0];
              r17 = r12[1];
              r17 = r17[4];
              r17 = Reflect.apply(r21, r14, [r17]);
              r21 = r17.webviewUploadAbortScript;
              r17 = r16.token;
              r17 = Reflect.apply(r21, r14, [r17]);
              r17 = Reflect.apply(r19, r14, [r18, r17]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 1003:
              handler = 1180;
              r12[8] = r13;
              r1[4] = r4;
              r19 = r20.pickWebUpload;
              r17 = {accept: null, multiple: null, capture: null};
              r21 = r16.accept;
              r17.accept = r21;
              r21 = r16.multiple;
              r17.multiple = r21;
              r21 = r16.capture;
              r17.capture = r21;
              r19 = Reflect.apply(r19, r20, [r17]);
              r1[5] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r19;
              return r17;
            case 1089:
              handler = 1180;
              r17 = r12[10];
              r20 = r12[0];
              r19 = r12[1];
              r19 = r19[4];
              r19 = Reflect.apply(r20, r14, [r19]);
              r19 = r19.webviewUploadAbortScript;
              r16 = r16.token;
              r16 = Reflect.apply(r19, r14, [r16]);
              r16 = Reflect.apply(r17, r14, [r18, r16]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r16 = {value: void 0, done: true};
              return r16;
            case 1152:
              handler = 1180;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 1171:
              handler = 1180;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 1180:
              handler = -1;
              r16 = caught;
              r6 = r16;
              r1[3] = r16;
              r16 = r1[4];
              if (r15 === r16) { block = 1219; continue; }
              if (r5 === r16) { block = 1210; continue; }
              r1[5] = r4;
              block = 62; continue;
            case 1210:
              handler = -1;
              r1[5] = r5;
              block = 62; continue;
            case 1219:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 1228:
              handler = -1;
              if (r3 === r5) { block = 1260; continue; }
              if (r3 === r4) { block = 1248; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1248:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1260:
              handler = -1;
              throw r0;
            case 1262:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r29 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r29);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37353
  function make37353(env) {
    return H.capture(function fn37353(arg1) {
      var r0, r1, r2, r3, r4;
      r3 = arg1;
      r1 = !r3;
      r1 = !r1;
      if (r1) {
        r4 = r3.path;
        r1 = typeof r4 === "string";
      }
      if (r1) {
        r3 = r3.path;
        r3 = r3.length;
        r0 = 0;
        r1 = r3 > r0;
      }
      return r1;
    }, env);
  }

  return make2323(void 0);
};
