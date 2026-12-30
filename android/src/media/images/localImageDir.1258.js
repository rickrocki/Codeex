// Metro 1258 · localImageDir
module.exports = function(H) {
  // F1259
  function make1259(env) {
    return H.capture(function module1258(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r4 = H.scope(env);
      r3 = metroRequire;
      r4[0] = r3;
      r2 = exports;
      r1 = dependencies;
      r4[1] = r1;
      r5 = make9704(r4);
      r4[6] = r5;
      r6 = make9705(r4);
      r4[7] = r6;
      r6 = globalThis;
      r9 = H.globalValue("Object");
      r8 = r9.defineProperty;
      r7 = "__esModule";
      r6 = {value: true};
      r6 = Reflect.apply(r8, r9, [r2, r7, r6]);
      r2.localImageDir = r5;
      r0 = void 0;
      r2.localImageResource = r0;
      r5 = r1[0];
      r7 = Reflect.apply(r3, r0, [r5]);
      r6 = r7.default;
      r5 = r1[1];
      r5 = Reflect.apply(r3, r0, [r5]);
      r5 = Reflect.apply(r6, r7, [r5]);
      r4[2] = r5;
      r5 = r1[0];
      r7 = Reflect.apply(r3, r0, [r5]);
      r6 = r7.default;
      r5 = r1[2];
      r5 = Reflect.apply(r3, r0, [r5]);
      r5 = Reflect.apply(r6, r7, [r5]);
      r4[3] = r5;
      r5 = r1[3];
      r7 = Reflect.apply(r3, r0, [r5]);
      r6 = r7.default;
      r5 = r1[4];
      r5 = Reflect.apply(r3, r0, [r5]);
      r5 = Reflect.apply(r6, r7, [r5]);
      r4[4] = r5;
      r5 = {"image/png": "png", "image/jpeg": "jpg", "image/jpg": "jpg", "image/webp": "webp", "image/gif": "gif"};
      r4[5] = r5;
      r1 = r1[5];
      r1 = Reflect.apply(r3, r0, [r1]);
      r3 = r1.createImageResource;
      r1 = {key: null, valid: null, keepStartedOnRelease: true, size: null, measure: null, rememberSize: null, fetch: null};
      r5 = make9706(r0);
      r1.key = r5;
      r5 = make9707(r0);
      r1.valid = r5;
      r5 = make9708(r4);
      r1.size = r5;
      r5 = make9709(r4);
      r1.measure = r5;
      r5 = make9710(r4);
      r1.rememberSize = r5;
      r5 = H.pilot.codeexImageFetch;
      const previewFs = r4[3].default.fs;
      r4 = make9711(r4);
      r4 = Reflect.apply(r5, r0, [r4, previewFs]);
      r1.fetch = r4;
      r1 = require('../../pilotThumbnails').register(r3, r1, previewFs);
      r2.localImageResource = r1;
      return r0;
    }, env);
  }

  // F9704 · localImageDir
  function make9704(env) {
    return H.capture(function localImageDir() {
      const value = env[3];
      const get_default = value.default;
      const get_fs = get_default.fs;
      const get_dirs = get_fs.dirs;
      const get_CacheDir = get_dirs.CacheDir;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [get_CacheDir, "/dsh-local-images"]);
    }, env);
  }

  // F9705 · filePathOf
  function make9705(env) {
    return H.capture(function filePathOf(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r2 = env;
      r9 = arg1;
      r4 = arg2;
      r1 = r2[3];
      r1 = r1.default;
      r1 = r1.fs;
      r1 = r1.dirs;
      r6 = r1.CacheDir;
      r1 = globalThis;
      r3 = H.globalValue("HermesInternal");
      r5 = r3.concat;
      r3 = "/dsh-local-images";
      r7 = "";
      r6 = Reflect.apply(r5, r7, [r6, r3]);
      r8 = r9.replace;
      r5 = "_";
      r3 = new RegExp("[^A-Za-z0-9._-]", "g");
      r5 = Reflect.apply(r8, r9, [r3, r5]);
      r3 = r2[5];
      r2 = r4.toLowerCase;
      r2 = Reflect.apply(r2, r4, []);
      r4 = r3[r2];
      r0 = null;
      if (!(!(r4 == r0))) {
        r4 = "png";
      }
      r1 = H.globalValue("HermesInternal");
      r3 = r1.concat;
      r11 = ".";
      r13 = "/";
      r15 = r7;
      r14 = r6;
      r12 = r5;
      r10 = r4;
      r1 = Reflect.apply(r3, r15, [r14, r13, r12, r11, r10]);
      return r1;
    }, env);
  }

  // F9706 · key
  function make9706(env) {
    return H.capture(function key(arg1, arg2) {
      return arg2.id;
    }, env);
  }

  // F9707 · valid
  function make9707(env) {
    return H.capture(function valid(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = globalThis;
      r2 = H.globalValue("Boolean");
      r1 = arg2;
      r1 = r1.id;
      if (r1) {
        r1 = arg3;
      }
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F9708 · size
  function make9708(env) {
    return H.capture(function size(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r4 = arg2;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[6];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r2 = r1.knownResourceImageSize;
      r5 = r4.id;
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r3 = r1.concat;
      r1 = "local:";
      r1 = Reflect.apply(r3, r1, [r5]);
      r1 = Reflect.apply(r2, r0, [r1]);
      r0 = null;
      if (!(!(r1 == r0))) {
        r3 = r4.width;
        r2 = null;
        if (r3) {
          r3 = r4.height;
          r2 = null;
          if (r3) {
            r3 = {width: null, height: null};
            r5 = r4.width;
            r3.width = r5;
            r4 = r4.height;
            r3.height = r4;
            r2 = r3;
          }
        }
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F9709 · measure
  function make9709(env) {
    return H.capture(function measure(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = env;
      r5 = r3[0];
      r4 = r3[1];
      r4 = r4[7];
      r0 = void 0;
      r4 = Reflect.apply(r5, r0, [r4]);
      r6 = r4.measureImageSize;
      r3 = r3[4];
      r3 = r3.Platform;
      r1 = null;
      r2 = r3 == r1;
      r5 = void 0;
      if (!(r2)) {
        r5 = r3.OS;
      }
      if (!(!(r5 == r1))) {
        r5 = "";
      }
      r4 = arg1;
      r3 = arg3;
      r3 = Reflect.apply(r6, r0, [r4, r5, r3]);
      return r3;
    }, env);
  }

  // F9710 · rememberSize
  function make9710(env) {
    return H.capture(function rememberSize(arg1, arg2, arg3) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[6];
      const value4 = value(value3);
      const get_rememberResourceImageSize = value4.rememberResourceImageSize;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value5 = Reflect.apply(get_concat, "local:", [arg1]);
      return get_rememberResourceImageSize(value5, arg2, arg3);
    }, env);
  }

  // F9711 · fetch
  function make9711(env) {
    return H.capture(function fetch(arg1, arg2, arg3, arg4) {
      const scope = H.scope(env);
      scope[0] = arg2;
      scope[1] = arg3;
      scope[2] = arg4;
      const value = env[2];
      const get_default = value.default;
      const value2 = make22112(scope);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F22112
  function make22112(env) {
    return H.capture(function fn22112() {
      const scope = H.scope(env);
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make31483(scope));
    }, env);
  }

  // F31483 · ?anon_0_
  function make31483(env) {
    return H.capture(function fn31483() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, step;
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
              if (r0 === r4) { block = 1956; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r29 = r2;
              r7 = 3;
              r5 = 1;
              r28 = 6;
              r27 = 0;
              r26 = globalThis;
              r25 = "cancelled";
              r24 = 4;
              r23 = "image/png";
              r22 = void 0;
              r21 = ".";
              r20 = env.p;
              r19 = "file://";
              r18 = 413;
              r17 = null;
              r16 = "http-413";
              r15 = "too-large";
              r14 = 5;
              r13 = "=";
              r12 = "==";
              r11 = "empty local image";
              r10 = "base64";
              r9 = 8;
              r8 = 7;
              if (r29 === r7) { block = 1922; continue; }
            case 126:
              handler = 1861;
              r2 = r4;
              r1[7] = r4;
              r29 = r1[6];
              if (r27 === r29) { block = 1461; continue; }
              if (r5 === r29) { block = 1441; continue; }
              if (r4 === r29) { block = 1318; continue; }
              if (r7 === r29) { block = 1123; continue; }
              if (r24 === r29) { block = 608; continue; }
              if (r14 === r29) { block = 435; continue; }
              if (r28 === r29) { block = 337; continue; }
              if (r8 === r29) { block = 287; continue; }
              if (r3 === r5) { block = 278; continue; }
              if (r3 === r4) { block = 255; continue; }
              r29 = r1[2];
              r30 = {uri: null};
              r31 = r29[6];
              r29 = H.globalValue("HermesInternal");
              r29 = r29.concat;
              r29 = Reflect.apply(r29, r19, [r31]);
              r30.uri = r29;
              r1[5] = r27;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r29 = {value: null, done: true};
              r29.value = r30;
              return r29;
            case 255:
              handler = 1861;
              r1[5] = r27;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r29 = {value: null, done: true};
              r29.value = r0;
              return r29;
            case 278:
              handler = 1861;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 287:
              handler = 1861;
              if (r3 === r5) { block = 328; continue; }
              if (r3 === r4) { block = 305; continue; }
              r29 = r1[2];
              r29 = r29[8];
              throw r29;
            case 305:
              handler = 1861;
              r1[5] = r27;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r29 = {value: null, done: true};
              r29.value = r0;
              return r29;
            case 328:
              handler = 1861;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 337:
              handler = 1861;
              r29 = r1[2];
              r30 = r1[3];
              r31 = r1[4];
              r6 = r31;
              r1[5] = r4;
              r29[8] = r31;
              r30 = r30.p;
              r30 = r30[3];
              r30 = r30.default;
              r31 = r30.fs;
              r30 = r31.unlink;
              r29 = r29[6];
              r31 = Reflect.apply(r30, r31, [r29]);
              r30 = r31.catch;
              r29 = make36410(r22);
              r30 = Reflect.apply(r30, r31, [r29]);
              r1[6] = r8;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r29 = {value: null, done: false};
              r29.value = r30;
              return r29;
            case 435:
              handler = 1861;
              if (r3 === r5) { block = 599; continue; }
              if (r3 === r4) { block = 576; continue; }
              r30 = r1[2];
              r29 = r1[3];
              r31 = r29.p;
              r32 = r31[7];
              r29 = r29[0];
              r31 = r29.id;
              r29 = r30[2];
              r29 = r29.mediaType;
              r29 = Reflect.apply(r32, r22, [r31, r29]);
              r30[6] = r29;
              r29 = r1[2];
              r30 = r1[3];
              r1[5] = r7;
              r30 = r30.p;
              r30 = r30[3];
              r30 = r30.default;
              r32 = r30.fs;
              r31 = r32.writeFile;
              r30 = r29[6];
              r29 = r29[2];
              r29 = r29.data;
              r30 = Reflect.apply(r31, r32, [r30, r29, r10]);
              r1[6] = r9;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r29 = {value: null, done: false};
              r29.value = r30;
              return r29;
            case 576:
              handler = 1861;
              r1[5] = r27;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r29 = {value: null, done: true};
              r29.value = r0;
              return r29;
            case 599:
              handler = 1861;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 608:
              handler = 1861;
              if (r3 === r5) { block = 1114; continue; }
              if (r3 === r4) { block = 1091; continue; }
              r29 = r1[2];
              r29[2] = r0;
              r29 = r29[2];
              r29 = r29.data;
              if (r29) { block = 668; continue; }
              r29 = H.globalValue("Error");
              r30 = void 0;
              r39 = r30;
              r38 = r11;
              r29 = Reflect.construct(r29, [r38]);
              r29 = H.isObject(r29) ? r29 : r30;
              throw r29;
            case 668:
              handler = 1861;
              r29 = r1[2];
              r29 = r29[2];
              r30 = r29.data;
              r29 = r30.endsWith;
              r29 = Reflect.apply(r29, r30, [r12]);
              r30 = r4;
              if (r29) { block = 733; continue; }
              r29 = r1[2];
              r29 = r29[2];
              r31 = r29.data;
              r29 = r31.endsWith;
              r31 = Reflect.apply(r29, r31, [r13]);
              r29 = 0;
              if (!r31) { block = 730; continue; }
              r29 = r5;
            case 730:
              handler = 1861;
              r30 = r29;
            case 733:
              handler = 1861;
              r31 = r1[2];
              r29 = r1[3];
              r31[3] = r30;
              r33 = H.globalValue("Math");
              r32 = r33.max;
              r35 = H.globalValue("Math");
              r34 = r35.floor;
              r30 = r31[2];
              r30 = r30.data;
              r30 = r30.length;
              r30 = r30 * r7;
              r30 = r30 / r24;
              r34 = Reflect.apply(r34, r35, [r30]);
              r30 = r31[3];
              r30 = r34 - r30;
              r30 = Reflect.apply(r32, r33, [r27, r30]);
              r31[4] = r30;
              r30 = r29.p;
              r31 = r30[0];
              r30 = r30[1];
              r30 = r30[8];
              r30 = Reflect.apply(r31, r22, [r30]);
              r31 = r30.deviceKeyOfSession;
              r29 = r29[1];
              r32 = r29 == r17;
              r30 = void 0;
              if (r32) { block = 857; continue; }
              r30 = r29.session;
            case 857:
              handler = 1861;
              r29 = r1[2];
              r30 = Reflect.apply(r31, r22, [r30]);
              r29[5] = r30;
              r29 = r29[5];
              if (!r29) { block = 1008; continue; }
              r34 = r1[2];
              r32 = r1[3];
              r33 = r32.p;
              r30 = r33[0];
              r29 = r33[1];
              r29 = r29[9];
              r29 = Reflect.apply(r30, r22, [r29]);
              r31 = r29.recordTransferBytes;
              r30 = r34[5];
              r29 = {bytes: null, category: "image", detail: "imageAttachment", line: null};
              r34 = r34[4];
              r29.bytes = r34;
              r34 = r33[0];
              r33 = r33[1];
              r33 = r33[8];
              r33 = Reflect.apply(r34, r22, [r33]);
              r33 = r33.lineOfChannel;
              r34 = r32[1];
              r35 = r34 == r17;
              r32 = void 0;
              if (r35) { block = 993; continue; }
              r34 = r34.session;
              r35 = r34 == r17;
              r32 = void 0;
              if (r35) { block = 993; continue; }
              r32 = r34.connectionChannel;
            case 993:
              handler = 1861;
              r32 = Reflect.apply(r33, r22, [r32]);
              r29.line = r32;
              r29 = Reflect.apply(r31, r22, [r30, r29]);
            case 1008:
              handler = 1861;
              r29 = r1[3];
              r29 = r29.p;
              r30 = r29[3];
              r30 = r30.default;
              r31 = r30.fs;
              r30 = r31.mkdir;
              r29 = r29[6];
              r29 = Reflect.apply(r29, r22, []);
              r31 = Reflect.apply(r30, r31, [r29]);
              r30 = r31.catch;
              r29 = make36409(r22);
              r30 = Reflect.apply(r30, r31, [r29]);
              r1[6] = r14;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r29 = {value: null, done: false};
              r29.value = r30;
              return r29;
            case 1091:
              handler = 1861;
              r1[5] = r27;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r29 = {value: null, done: true};
              r29.value = r0;
              return r29;
            case 1114:
              handler = 1861;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 1123:
              handler = 1861;
              r30 = r1[2];
              r29 = r1[3];
              r31 = r1[4];
              r6 = r31;
              r1[5] = r27;
              r30[9] = r31;
              r31 = r30[9];
              r30[7] = r31;
              r30 = r30[9];
              r29 = r29.p;
              r31 = r29[0];
              r29 = r29[1];
              r29 = r29[10];
              r29 = Reflect.apply(r31, r22, [r29]);
              r29 = r29.ApiError;
              r29 = r30 instanceof r29;
              if (!r29) { block = 1226; continue; }
              r29 = r1[2];
              r29 = r29[9];
              r29 = r29.code;
              if (r29 === r15) { block = 1289; continue; }
              r29 = r1[2];
              r29 = r29[9];
              r29 = r29.code;
              if (r29 === r16) { block = 1289; continue; }
            case 1226:
              handler = 1861;
              r29 = r1[2];
              r30 = r29[7];
              r31 = r30 == r17;
              r29 = void 0;
              if (r31) { block = 1248; continue; }
              r29 = r30.status;
            case 1248:
              handler = 1861;
              if (r29 === r18) { block = 1289; continue; }
              r29 = r1[2];
              r30 = r29[7];
              r31 = r30 == r17;
              r29 = void 0;
              if (r31) { block = 1275; continue; }
              r29 = r30.statusCode;
            case 1275:
              handler = 1861;
              if (r29 === r18) { block = 1289; continue; }
              r29 = r1[2];
              r29 = r29[9];
              throw r29;
            case 1289:
              handler = 1861;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r30 = {tooLarge: true};
              r29 = {value: null, done: true};
              r29.value = r30;
              return r29;
            case 1318:
              handler = 1861;
              if (r3 === r5) { block = 1432; continue; }
              if (r3 === r4) { block = 1402; continue; }
              if (r0) { block = 1338; continue; }
              r1[5] = r27;
              block = 1549; continue;
            case 1338:
              handler = 1861;
              r29 = r1[2];
              r30 = {uri: null};
              r31 = r29[1];
              r29 = H.globalValue("HermesInternal");
              r29 = r29.concat;
              r29 = Reflect.apply(r29, r19, [r31]);
              r30.uri = r29;
              r1[5] = r27;
              r29 = r1[0];
              H.close(r29, false);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r29 = {value: null, done: true};
              r29.value = r30;
              return r29;
            case 1402:
              handler = 1861;
              r1[5] = r27;
              r29 = r1[0];
              H.close(r29, false);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r29 = {value: null, done: true};
              r29.value = r0;
              return r29;
            case 1432:
              handler = 1861;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 1441:
              handler = 1861;
              r29 = r1[4];
              r6 = r29;
              r1[5] = r27;
              r30 = r1[0];
              H.close(r30, true);
              throw r29;
            case 1461:
              handler = 1861;
              if (r3 === r5) { block = 1852; continue; }
              if (r3 === r4) { block = 1833; continue; }
              r1[3] = r20;
              r29 = H.scope(null);
              r1[2] = r29;
              r29[0] = r22;
              r29[1] = r22;
              r29[2] = r22;
              r29[3] = r22;
              r29[4] = r22;
              r29[5] = r22;
              r29[6] = r22;
              r29[7] = r22;
              r29 = ["png", "jpg", "webp", "gif"];
              r1[1] = r29;
              r30 = r29;
              r29 = H.begin(r30);
              r1[1] = r30;
              r1[0] = r29;
            case 1549:
              handler = 1861;
              r30 = r1[1];
              r29 = r1[0];
              step = H.next(r29); if (step) { r30 = step.value; } else { r29 = r30 = void 0; };
              r1[0] = r29;
              if (r29 === r22) { block = 1731; continue; }
              r29 = r1[2];
              r31 = r1[3];
              r1[5] = r5;
              r29[0] = r30;
              r30 = r31.p;
              r32 = r30[7];
              r31 = r31[0];
              r31 = r31.id;
              r34 = Reflect.apply(r32, r22, [r31, r23]);
              r33 = r34.replace;
              r32 = r29[0];
              r31 = H.globalValue("HermesInternal");
              r31 = r31.concat;
              r32 = Reflect.apply(r31, r21, [r32]);
              r31 = new RegExp("\\.png$", "");
              r31 = Reflect.apply(r33, r34, [r31, r32]);
              r29[1] = r31;
              r30 = r30[3];
              r30 = r30.default;
              r31 = r30.fs;
              r30 = r31.exists;
              r29 = r29[1];
              r31 = Reflect.apply(r30, r31, [r29]);
              r30 = r31.catch;
              r29 = make36408(r22);
              r30 = Reflect.apply(r30, r31, [r29]);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r29 = {value: null, done: false};
              r29.value = r30;
              return r29;
            case 1731:
              handler = 1861;
              r29 = r1[3];
              r29 = r29[2];
              r29 = r29.aborted;
              if (r29) { block = 1807; continue; }
              r29 = r1[3];
              r1[5] = r4;
              r31 = r29[1];
              r30 = r31.sessionLocalImage;
              r29 = r29[0];
              r29 = r29.id;
              r30 = Reflect.apply(r30, r31, [r29]);
              r1[6] = r24;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r29 = {value: null, done: false};
              r29.value = r30;
              return r29;
            case 1807:
              handler = 1861;
              r29 = H.globalValue("Error");
              r30 = void 0;
              r39 = r30;
              r38 = r25;
              r29 = Reflect.construct(r29, [r38]);
              r29 = H.isObject(r29) ? r29 : r30;
              throw r29;
            case 1833:
              handler = 1861;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r29 = {value: null, done: true};
              r29.value = r0;
              return r29;
            case 1852:
              handler = 1861;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 1861:
              handler = -1;
              r29 = caught;
              r6 = r29;
              r1[4] = r29;
              r29 = r1[5];
              if (r27 === r29) { block = 1913; continue; }
              if (r5 === r29) { block = 1904; continue; }
              if (r4 === r29) { block = 1895; continue; }
              r1[6] = r28;
              block = 126; continue;
            case 1895:
              handler = -1;
              r1[6] = r7;
              block = 126; continue;
            case 1904:
              handler = -1;
              r1[6] = r5;
              block = 126; continue;
            case 1913:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 1922:
              handler = -1;
              if (r3 === r5) { block = 1954; continue; }
              if (r3 === r4) { block = 1942; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1942:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1954:
              handler = -1;
              throw r0;
            case 1956:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r38 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r38);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36408
  function make36408(env) {
    return H.capture(function fn36408() {
      return false;
    }, env);
  }

  // F36409
  function make36409(env) {
    return H.capture(function fn36409() {
      return void 0;
    }, env);
  }

  // F36410
  function make36410(env) {
    return H.capture(function fn36410() {
      return void 0;
    }, env);
  }

  return make1259(void 0);
};
