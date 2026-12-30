// Metro 1238 · attachmentKey
module.exports = function(H) {
  // F1239
  function make1239(env) {
    return H.capture(function module1238(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r4 = H.scope(env);
      r6 = metroRequire;
      r4[0] = r6;
      r2 = exports;
      r5 = dependencies;
      r4[1] = r5;
      r7 = make9545(r4);
      r1 = make9546(r4);
      r4[6] = r1;
      r3 = make9547(r4);
      r4[7] = r3;
      r8 = globalThis;
      r11 = H.globalValue("Object");
      r10 = r11.defineProperty;
      r9 = "__esModule";
      r8 = {value: true};
      r8 = Reflect.apply(r10, r11, [r2, r9, r8]);
      r2.attachmentKey = r7;
      r2.attachmentPath = r3;
      r0 = void 0;
      r2.attachmentResource = r0;
      r3 = make9544(r0);
      r2.safeSegment = r3;
      r2.sessionDir = r1;
      r1 = r5[0];
      r8 = Reflect.apply(r6, r0, [r1]);
      r3 = r8.default;
      r1 = r5[1];
      r1 = Reflect.apply(r6, r0, [r1]);
      r1 = Reflect.apply(r3, r8, [r1]);
      r4[2] = r1;
      r1 = r5[0];
      r8 = Reflect.apply(r6, r0, [r1]);
      r3 = r8.default;
      r1 = r5[2];
      r1 = Reflect.apply(r6, r0, [r1]);
      r1 = Reflect.apply(r3, r8, [r1]);
      r4[3] = r1;
      r1 = r5[3];
      r8 = Reflect.apply(r6, r0, [r1]);
      r3 = r8.default;
      r1 = r5[4];
      r1 = Reflect.apply(r6, r0, [r1]);
      r1 = Reflect.apply(r3, r8, [r1]);
      r4[4] = r1;
      r1 = {"image/png": "png", "image/jpeg": "jpg", "image/webp": "webp", "image/gif": "gif"};
      r4[5] = r1;
      r1 = r5[6];
      r1 = Reflect.apply(r6, r0, [r1]);
      r3 = r1.createImageResource;
      r1 = {key: null, fallbackSize: null, valid: null, size: null, measure: null, rememberSize: null, fetch: null};
      r1.key = r7;
      r7 = {width: 240, height: 240};
      r1.fallbackSize = r7;
      r7 = make9548(r0);
      r1.valid = r7;
      r7 = make9549(r4);
      r1.size = r7;
      r7 = make9550(r4);
      r1.measure = r7;
      r5 = r5[7];
      r5 = Reflect.apply(r6, r0, [r5]);
      r5 = r5.rememberResourceImageSize;
      r1.rememberSize = r5;
      r8 = r4[3];
      r8 = r8.default;
      r8 = r8.fs;
      r9 = r4[7];
      r10 = H.pilot.codeexImageFetch;
      r4 = make9551(r4);
      r4 = Reflect.apply(r10, r0, [r4, r8, r9]);
      r1.fetch = r4;
      r1 = require('../../pilotThumbnails').register(r3, r1, r8);
      r2.attachmentResource = r1;
      return r0;
    }, env);
  }

  // F9544 · safeSegment
  function make9544(env) {
    return H.capture(function safeSegment(arg1) {
      const get_replace = arg1.replace;
      const value = new RegExp("[^A-Za-z0-9._-]", "g");
      return Reflect.apply(get_replace, arg1, [value, "_"]);
    }, env);
  }

  // F9545 · attachmentKey
  function make9545(env) {
    return H.capture(function attachmentKey(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const get_identitySegment = value4.identitySegment;
      const get_session = arg1.session;
      const value5 = get_identitySegment(get_session);
      const get_sessionId = arg1.sessionId;
      const get_attachmentId = arg2.attachmentId;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [value5, "/", get_sessionId, "/", get_attachmentId]);
    }, env);
  }

  // F9546 · sessionDir
  function make9546(env) {
    return H.capture(function sessionDir(arg1, arg2) {
      const value = env[3];
      const get_default = value.default;
      const get_fs = get_default.fs;
      const get_dirs = get_fs.dirs;
      const get_CacheDir = get_dirs.CacheDir;
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[5];
      const value5 = value2(value4);
      const get_identitySegment = value5.identitySegment;
      const value6 = get_identitySegment(arg1);
      const get_replace = arg2.replace;
      const value7 = new RegExp("[^A-Za-z0-9._-]", "g");
      const value8 = Reflect.apply(get_replace, arg2, [value7, "_"]);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [get_CacheDir, "/dsh-attachments/", value6, "/", value8]);
    }, env);
  }

  // F9547 · attachmentPath
  function make9547(env) {
    return H.capture(function attachmentPath(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r1 = env;
      r3 = arg4;
      r0 = void 0;
      r9 = void 0;
      if (r3) {
        r2 = r1[5];
        r9 = r2[r3];
      }
      r2 = arg1;
      r3 = arg2;
      r8 = arg3;
      r4 = r1[3];
      r4 = r4.default;
      r4 = r4.fs;
      r4 = r4.dirs;
      r11 = r4.CacheDir;
      r4 = r1[0];
      r1 = r1[1];
      r1 = r1[5];
      r1 = Reflect.apply(r4, r0, [r1]);
      r1 = r1.identitySegment;
      r14 = Reflect.apply(r1, r0, [r2]);
      r2 = r3.replace;
      r7 = "_";
      r1 = new RegExp("[^A-Za-z0-9._-]", "g");
      r12 = Reflect.apply(r2, r3, [r1, r7]);
      r1 = globalThis;
      r2 = H.globalValue("HermesInternal");
      r3 = r2.concat;
      r6 = "/";
      r15 = "/dsh-attachments/";
      r5 = "";
      r17 = r5;
      r16 = r11;
      r13 = r6;
      r4 = Reflect.apply(r3, r17, [r16, r15, r14, r13, r12]);
      r3 = r8.replace;
      r2 = new RegExp("[^A-Za-z0-9._-]", "g");
      r3 = Reflect.apply(r3, r8, [r2, r7]);
      r2 = r5;
      if (r9) {
        r7 = H.globalValue("HermesInternal");
        r8 = r7.concat;
        r7 = ".";
        r2 = Reflect.apply(r8, r7, [r9]);
      }
      r1 = H.globalValue("HermesInternal");
      r1 = r1.concat;
      r17 = r5;
      r16 = r4;
      r15 = r6;
      r14 = r3;
      r13 = r2;
      r1 = Reflect.apply(r1, r17, [r16, r15, r14, r13]);
      return r1;
    }, env);
  }

  // F9548 · valid
  function make9548(env) {
    return H.capture(function valid(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = globalThis;
      r2 = H.globalValue("Boolean");
      r1 = arg1;
      r1 = r1.sessionId;
      if (r1) {
        r3 = arg2;
        r1 = r3.attachmentId;
      }
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F9549 · size
  function make9549(env) {
    return H.capture(function size(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = arg1;
            r5 = arg2;
            r4 = r3[0];
            r3 = r3[1];
            r6 = r3[7];
            r0 = void 0;
            r6 = Reflect.apply(r4, r0, [r6]);
            r6 = r6.knownResourceImageSize;
            r7 = r3[5];
            r7 = Reflect.apply(r4, r0, [r7]);
            r8 = r7.identitySegment;
            r7 = r2.session;
            r16 = Reflect.apply(r8, r0, [r7]);
            r14 = r2.sessionId;
            r12 = r5.attachmentId;
            r2 = globalThis;
            r2 = H.globalValue("HermesInternal");
            r8 = r2.concat;
            r7 = "/";
            r17 = "";
            r15 = r7;
            r13 = r7;
            r2 = Reflect.apply(r8, r17, [r16, r15, r14, r13, r12]);
            r2 = Reflect.apply(r6, r0, [r2]);
            r1 = null;
            if (!(r2 == r1)) { block = 186; continue; }
            r6 = r5.width;
            if (!r6) { block = 128; continue; }
            r6 = r5.height;
            if (r6) { block = 156; continue; }
          case 128:
            r3 = r3[7];
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.knownImageSize;
            r3 = r5.attachmentId;
            r3 = Reflect.apply(r4, r0, [r3]);
            block = 183; continue;
          case 156:
            r4 = {width: null, height: null};
            r6 = r5.width;
            r4.width = r6;
            r5 = r5.height;
            r4.height = r5;
            r3 = r4;
          case 183:
            r2 = r3;
          case 186:
            return r2;
        }
      }
    }, env);
  }

  // F9550 · measure
  function make9550(env) {
    return H.capture(function measure(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = env;
      r5 = r3[0];
      r4 = r3[1];
      r4 = r4[8];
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

  // F9551 · fetch
  function make9551(env) {
    return H.capture(function fetch(arg1, arg2, arg3, arg4) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      const value = env[2];
      const get_default = value.default;
      const value2 = make22036(scope);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F22036
  function make22036(env) {
    return H.capture(function fn22036() {
      const scope = H.scope(env);
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make31447(scope));
    }, env);
  }

  // F31447 · ?anon_0_
  function make31447(env) {
    return H.capture(function fn31447() {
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
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1524; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r22 = r2;
              r7 = 3;
              r21 = 4;
              r20 = 0;
              r19 = globalThis;
              r18 = "cancelled";
              r17 = void 0;
              r5 = 1;
              r16 = "empty attachment";
              r15 = null;
              r14 = "image/png";
              r13 = "sync";
              r12 = env.p;
              r11 = "file://";
              r10 = "base64";
              r9 = 6;
              r8 = 5;
              if (r22 === r7) { block = 1490; continue; }
            case 90:
              handler = 1455;
              r2 = r4;
              r1[7] = r4;
              r22 = r1[6];
              if (r20 === r22) { block = 748; continue; }
              if (r5 === r22) { block = 622; continue; }
              if (r4 === r22) { block = 580; continue; }
              if (r7 === r22) { block = 381; continue; }
              if (r21 === r22) { block = 283; continue; }
              if (r8 === r22) { block = 237; continue; }
              if (r3 === r5) { block = 228; continue; }
              if (r3 === r4) { block = 205; continue; }
              r22 = r1[2];
              r23 = {uri: null};
              r24 = r22[8];
              r22 = H.globalValue("HermesInternal");
              r22 = r22.concat;
              r22 = Reflect.apply(r22, r11, [r24]);
              r23.uri = r22;
              r1[5] = r20;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r23;
              return r22;
            case 205:
              handler = 1455;
              r1[5] = r20;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 228:
              handler = 1455;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 237:
              handler = 1455;
              if (r3 === r5) { block = 274; continue; }
              if (r3 === r4) { block = 255; continue; }
              r22 = r1[2];
              r22 = r22[9];
              throw r22;
            case 255:
              handler = 1455;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 274:
              handler = 1455;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 283:
              handler = 1455;
              r22 = r1[2];
              r23 = r1[3];
              r24 = r1[4];
              r6 = r24;
              r1[5] = r20;
              r22[9] = r24;
              r23 = r23.p;
              r23 = r23[3];
              r23 = r23.default;
              r24 = r23.fs;
              r23 = r24.unlink;
              r22 = r22[8];
              r24 = Reflect.apply(r23, r24, [r22]);
              r23 = r24.catch;
              r22 = make36389(r17);
              r23 = Reflect.apply(r23, r24, [r22]);
              r1[6] = r8;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r23;
              return r22;
            case 381:
              handler = 1455;
              if (r3 === r5) { block = 571; continue; }
              if (r3 === r4) { block = 552; continue; }
              r22 = r1[2];
              r23 = r1[3];
              r23 = r23.p;
              r27 = r23[7];
              r26 = r22[0];
              r25 = r22[1];
              r24 = r22[2];
              r22 = r22[6];
              r22 = r22.mediaType;
              if (r22) { block = 443; continue; }
              r23 = r1[2];
              r22 = r23[3];
            case 443:
              handler = 1455;
              r23 = r1[2];
              r32 = void 0;
              r31 = r26;
              r30 = r25;
              r29 = r24;
              r28 = r22;
              r22 = Reflect.apply(r27, r32, [r31, r30, r29, r28]);
              r23[8] = r22;
              r22 = r1[2];
              r23 = r1[3];
              r1[5] = r5;
              r23 = r23.p;
              r23 = r23[3];
              r23 = r23.default;
              r25 = r23.fs;
              r24 = r25.writeFile;
              r23 = r22[8];
              r22 = r22[6];
              r22 = r22.data;
              r23 = Reflect.apply(r24, r25, [r23, r22, r10]);
              r1[6] = r9;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r23;
              return r22;
            case 552:
              handler = 1455;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 571:
              handler = 1455;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 580:
              handler = 1455;
              if (r3 === r5) { block = 613; continue; }
              r23 = r0;
              if (!(r3 === r4)) { block = 1215; continue; }
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 613:
              handler = 1455;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 622:
              handler = 1455;
              if (r3 === r5) { block = 739; continue; }
              if (r3 === r4) { block = 720; continue; }
              r22 = r1[2];
              r22[5] = r0;
              r24 = r22[5];
              r25 = r24 == r15;
              r22 = void 0;
              if (r25) { block = 656; continue; }
              r22 = r24.path;
            case 656:
              handler = 1455;
              if (!r22) { block = 1045; continue; }
              r22 = r1[2];
              r24 = {uri: null};
              r22 = r22[5];
              r25 = r22.path;
              r22 = H.globalValue("HermesInternal");
              r22 = r22.concat;
              r22 = Reflect.apply(r22, r11, [r25]);
              r24.uri = r22;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r24;
              return r22;
            case 720:
              handler = 1455;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 739:
              handler = 1455;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 748:
              handler = 1455;
              if (r3 === r5) { block = 1446; continue; }
              if (r3 === r4) { block = 1427; continue; }
              r1[3] = r12;
              r22 = H.scope(r12);
              r1[2] = r22;
              r22[0] = r17;
              r22[1] = r17;
              r22[2] = r17;
              r22[3] = r17;
              r22[4] = r17;
              r22[5] = r17;
              r22[6] = r17;
              r22[7] = r17;
              r22[8] = r17;
              r24 = r12[0];
              r25 = r24.session;
              r22[0] = r25;
              r24 = r24.sessionId;
              r22[1] = r24;
              r24 = r12[1];
              r25 = r24.attachmentId;
              r22[2] = r25;
              r24 = r24.mediaType;
              r22[3] = r24;
              r24 = r12[3];
              r24 = r24.aborted;
              if (r24) { block = 1401; continue; }
              r24 = r12[1];
              r24 = r24.fetchFile;
              r1[0] = r24;
              if (!(r24 == r15)) { block = 947; continue; }
              r26 = r12[2];
              r24 = void 0;
              if (!r26) { block = 943; continue; }
              r25 = r12.p;
              r27 = r25[0];
              r25 = r25[1];
              r25 = r25[9];
              r25 = Reflect.apply(r27, r17, [r25]);
              r25 = r25.canFetchAttachmentFile;
              r25 = Reflect.apply(r25, r17, [r26]);
              r24 = void 0;
              if (!r25) { block = 943; continue; }
              r24 = make36385(r22);
            case 943:
              handler = 1455;
              r1[0] = r24;
            case 947:
              handler = 1455;
              r24 = r1[0];
              r22[4] = r24;
              r25 = r12[1];
              r25 = r25.seedData;
              if (r25) { block = 1045; continue; }
              if (!r24) { block = 1045; continue; }
              r24 = r12.p;
              r25 = r24[0];
              r24 = r24[1];
              r24 = r24[10];
              r24 = Reflect.apply(r25, r17, [r24]);
              r25 = r24.withTransferPermit;
              r28 = r12[3];
              r29 = make36386(r22);
              r32 = void 0;
              r31 = r13;
              r30 = void 0;
              r24 = Reflect.apply(r25, r32, [r31, r30, r29, r28]);
              r1[6] = r5;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r24;
              return r22;
            case 1045:
              handler = 1455;
              r22 = r1[3];
              r22 = r22[3];
              r22 = r22.aborted;
              if (r22) { block = 1375; continue; }
              r22 = r1[3];
              r22 = r22[1];
              r24 = r22.seedData;
              r22 = r1[2];
              if (r24) { block = 1164; continue; }
              r24 = r1[3];
              r25 = r24.p;
              r26 = r25[0];
              r25 = r25[1];
              r25 = r25[10];
              r25 = Reflect.apply(r26, r17, [r25]);
              r26 = r25.withTransferPermit;
              r28 = r24[3];
              r29 = make36387(r22);
              r32 = void 0;
              r31 = r13;
              r30 = void 0;
              r25 = Reflect.apply(r26, r32, [r31, r30, r29, r28]);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r24 = {value: null, done: false};
              r24.value = r25;
              return r24;
            case 1164:
              handler = 1455;
              r22 = r22[3];
              r1[1] = r22;
              if (!(r22 == r15)) { block = 1180; continue; }
              r1[1] = r14;
            case 1180:
              handler = 1455;
              r22 = {mediaType: null, data: null};
              r24 = r1[3];
              r25 = r1[1];
              r22.mediaType = r25;
              r24 = r24[1];
              r24 = r24.seedData;
              r22.data = r24;
              r23 = r22;
            case 1215:
              handler = 1455;
              r22 = r1[2];
              r22[6] = r23;
              r23 = r22[6];
              r24 = r23 == r15;
              r22 = void 0;
              if (r24) { block = 1241; continue; }
              r22 = r23.data;
            case 1241:
              handler = 1455;
              if (r22) { block = 1270; continue; }
              r22 = H.globalValue("Error");
              r23 = void 0;
              r32 = r23;
              r31 = r16;
              r22 = Reflect.construct(r22, [r31]);
              r22 = H.isObject(r22) ? r22 : r23;
              throw r22;
            case 1270:
              handler = 1455;
              r22 = r1[2];
              r23 = r1[3];
              r23 = r23.p;
              r26 = r23[6];
              r25 = r22[0];
              r24 = r22[1];
              r24 = Reflect.apply(r26, r17, [r25, r24]);
              r22[7] = r24;
              r23 = r23[3];
              r23 = r23.default;
              r24 = r23.fs;
              r23 = r24.mkdir;
              r22 = r22[7];
              r24 = Reflect.apply(r23, r24, [r22]);
              r23 = r24.catch;
              r22 = make36388(r17);
              r23 = Reflect.apply(r23, r24, [r22]);
              r1[6] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r23;
              return r22;
            case 1375:
              handler = 1455;
              r22 = H.globalValue("Error");
              r23 = void 0;
              r32 = r23;
              r31 = r18;
              r22 = Reflect.construct(r22, [r31]);
              r22 = H.isObject(r22) ? r22 : r23;
              throw r22;
            case 1401:
              handler = 1455;
              r22 = H.globalValue("Error");
              r23 = void 0;
              r32 = r23;
              r31 = r18;
              r22 = Reflect.construct(r22, [r31]);
              r22 = H.isObject(r22) ? r22 : r23;
              throw r22;
            case 1427:
              handler = 1455;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 1446:
              handler = 1455;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 1455:
              handler = -1;
              r22 = caught;
              r6 = r22;
              r1[4] = r22;
              r22 = r1[5];
              if (r20 === r22) { block = 1481; continue; }
              r1[6] = r21;
              block = 90; continue;
            case 1481:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 1490:
              handler = -1;
              if (r3 === r5) { block = 1522; continue; }
              if (r3 === r4) { block = 1510; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1510:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1522:
              handler = -1;
              throw r0;
            case 1524:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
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

  // F36385
  function make36385(env) {
    return H.capture(function fn36385(arg1) {
      const value = env.p.p;
      const value2 = value[0];
      const value3 = value[1];
      const value4 = value3[9];
      const value5 = value2(value4);
      const get_fetchAttachmentToFile = value5.fetchAttachmentToFile;
      const get_p = env.p;
      const value6 = get_p[2];
      const value7 = env[1];
      const value8 = env[2];
      const value9 = env[0];
      const value10 = value[3];
      const get_default = value10.default;
      const get_fs = get_default.fs;
      const get_dirs = get_fs.dirs;
      const get_CacheDir = get_dirs.CacheDir;
      const value11 = value3[5];
      const value12 = value2(value11);
      const get_identitySegment = value12.identitySegment;
      const value13 = get_identitySegment(value9);
      const get_replace = value7.replace;
      const value14 = new RegExp("[^A-Za-z0-9._-]", "g");
      const value15 = Reflect.apply(get_replace, value7, [value14, "_"]);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value16 = Reflect.apply(get_concat, "", [get_CacheDir, "/dsh-attachments/", value13, "/", value15]);
      const value17 = make38213(env);
      return get_fetchAttachmentToFile(value6, value7, value8, value16, value17, arg1);
    }, env);
  }

  // F36386
  function make36386(env) {
    return H.capture(function fn36386() {
      const value = env[4];
      const get_p = env.p;
      const value2 = get_p[3];
      return value(value2);
    }, env);
  }

  // F36387
  function make36387(env) {
    return H.capture(function fn36387() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env.p;
      r2 = r1[1];
      r0 = r2.fetchBytes;
      if (!(r0)) {
        r0 = env;
        r4 = r1[2];
        r3 = r4.sessionAttachment;
        r1 = r0[1];
        r0 = r0[2];
        r0 = Reflect.apply(r3, r4, [r1, r0]);
      } else {
        r1 = r2.fetchBytes;
        r0 = Reflect.apply(r1, r2, []);
      }
      return r0;
    }, env);
  }

  // F36388
  function make36388(env) {
    return H.capture(function fn36388() {
      return void 0;
    }, env);
  }

  // F36389
  function make36389(env) {
    return H.capture(function fn36389() {
      return void 0;
    }, env);
  }

  // F38213
  function make38213(env) {
    return H.capture(function fn38213(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r4 = env;
      r5 = arg1;
      r1 = env.p.p;
      r2 = r4[0];
      r3 = r4[1];
      r8 = r4[2];
      r0 = void 0;
      r9 = void 0;
      if (r5) {
        r4 = r1[5];
        r9 = r4[r5];
      }
      r4 = r1[3];
      r4 = r4.default;
      r4 = r4.fs;
      r4 = r4.dirs;
      r11 = r4.CacheDir;
      r4 = r1[0];
      r1 = r1[1];
      r1 = r1[5];
      r1 = Reflect.apply(r4, r0, [r1]);
      r1 = r1.identitySegment;
      r14 = Reflect.apply(r1, r0, [r2]);
      r2 = r3.replace;
      r7 = "_";
      r1 = new RegExp("[^A-Za-z0-9._-]", "g");
      r12 = Reflect.apply(r2, r3, [r1, r7]);
      r1 = globalThis;
      r2 = H.globalValue("HermesInternal");
      r3 = r2.concat;
      r6 = "/";
      r15 = "/dsh-attachments/";
      r5 = "";
      r17 = r5;
      r16 = r11;
      r13 = r6;
      r4 = Reflect.apply(r3, r17, [r16, r15, r14, r13, r12]);
      r3 = r8.replace;
      r2 = new RegExp("[^A-Za-z0-9._-]", "g");
      r3 = Reflect.apply(r3, r8, [r2, r7]);
      r2 = r5;
      if (r9) {
        r7 = H.globalValue("HermesInternal");
        r8 = r7.concat;
        r7 = ".";
        r2 = Reflect.apply(r8, r7, [r9]);
      }
      r1 = H.globalValue("HermesInternal");
      r1 = r1.concat;
      r17 = r5;
      r16 = r4;
      r15 = r6;
      r14 = r3;
      r13 = r2;
      r1 = Reflect.apply(r1, r17, [r16, r15, r14, r13]);
      return r1;
    }, env);
  }

  return make1239(void 0);
};
