// Metro 2555 · draftImageRef
module.exports = function(H) {
  // F2556
  function make2556(env) {
    return H.capture(function module2555(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[4] = make17396(scope);
      scope[5] = make17398(scope);
      scope[6] = make17399(scope);
      scope[7] = make17400(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.draftImageRef = make17402(scope);
      exports.markFailedAttachments = make17401(void 0);
      exports.stageAttachments = make17397(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      scope[3] = make17403(scope);
      return void 0;
    }, env);
  }

  // F17396 · launchProgress
  function make17396(env) {
    return H.capture(function launchProgress(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = arg1;
      if (r4) {
        r1 = env;
        r3 = arg2;
        r2 = arg3;
        r5 = r1[0];
        r1 = r1[1];
        r1 = r1[5];
        r0 = void 0;
        r1 = Reflect.apply(r5, r0, [r1]);
        r1 = r1.publishUploadProgress;
        r1 = Reflect.apply(r1, r0, [r4, r3, r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F17397 · stageAttachments
  function make17397(env) {
    return H.capture(function stageAttachments(arg1, arg2, arg3, arg4, arg5, arg6) {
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

  // F17398 · _stageAttachments
  function make17398(env) {
    return H.capture(function _stageAttachments() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27848(r4);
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

  // F17399 · reportStagingFailure
  function make17399(env) {
    return H.capture(function reportStagingFailure(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = env;
      r3 = arg2;
      r5 = r4[0];
      r4 = r4[1];
      r4 = r4[8];
      r0 = void 0;
      r4 = Reflect.apply(r5, r0, [r4]);
      r5 = r4.reportTransferFailure;
      r1 = null;
      r2 = r3 == r1;
      r6 = void 0;
      if (!(r2)) {
        r6 = r3.name;
      }
      if (!(r6)) {
        r6 = "image";
      }
      r4 = {operation: "upload", name: null, stage: "prepare", sourcePath: null};
      r4.name = r6;
      r1 = r3 == r1;
      r6 = void 0;
      if (!(r1)) {
        r6 = r3.uri;
      }
      r3 = arg1;
      r4.sourcePath = r6;
      r3 = Reflect.apply(r5, r0, [r3, r4]);
      return r0;
    }, env);
  }

  // F17400 · markAttachmentIndex
  function make17400(env) {
    return H.capture(function markAttachmentIndex(arg1, arg2) {
      var r0, r1, r2;
      r2 = arg1;
      if (r2) {
        if (!(!(typeof r2 === "object"))) {
          r1 = arg2;
          r2.attachmentIndex = r1;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F17401 · markFailedAttachments
  function make17401(env) {
    return H.capture(function markFailedAttachments(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg2;
      r1 = null;
      r1 = r2 == r1;
      r5 = void 0;
      if (!(r1)) {
        r5 = r2.attachmentIndex;
      }
      r3 = H.scope(env);
      r2 = arg1;
      r3[0] = r5;
      if (!(!(typeof r5 === "number"))) {
        r0 = 0;
        if (!(r5 < r0)) {
          r4 = r2.length;
          if (!(r5 >= r4)) {
            r4 = r2.map;
            r3 = make27849(r3);
            r3 = Reflect.apply(r4, r2, [r3]);
            return r3;
          }
        }
      }
      return r2;
    }, env);
  }

  // F17402 · draftImageRef
  function make17402(env) {
    return H.capture(function draftImageRef(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r4 = arg1;
            r3 = r4.mediaType;
            r7 = r4.data;
            r2 = r4.name;
            r6 = r4.uri;
            r5 = r4.width;
            r4 = r4.height;
            r8 = r1[0];
            r1 = r1[1];
            r1 = r1[9];
            r0 = void 0;
            r1 = Reflect.apply(r8, r0, [r1]);
            r1 = r1.displayImageUri;
            r6 = Reflect.apply(r1, r0, [r6]);
            r1 = {mediaType: null, name: null};
            r1.mediaType = r3;
            r1.name = r2;
            if (r7) { block = 87; continue; }
            r2 = {};
            block = 100; continue;
          case 87:
            r3 = {data: null};
            r3.data = r7;
            r2 = r3;
          case 100:
            r10 = r1;
            r9 = r2;
            r2 = H.spread(r10, r9);
            if (r6) { block = 117; continue; }
            r2 = {};
            block = 130; continue;
          case 117:
            r3 = {uri: null};
            r3.uri = r6;
            r2 = r3;
          case 130:
            r10 = r1;
            r9 = r2;
            r2 = H.spread(r10, r9);
            if (!r5) { block = 146; continue; }
            if (r4) { block = 150; continue; }
          case 146:
            r2 = {};
            block = 167; continue;
          case 150:
            r3 = {width: null, height: null};
            r3.width = r5;
            r3.height = r4;
            r2 = r3;
          case 167:
            r10 = r1;
            r9 = r2;
            r2 = H.spread(r10, r9);
            return r1;
        }
      }
    }, env);
  }

  // F17403 · sourceStagingText
  function make17403(env) {
    return H.capture(function sourceStagingText(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_translate = value4.translate;
      const value5 = value2[3];
      const value6 = value(value5);
      const get_MESSAGES = value6.MESSAGES;
      const value7 = value2[4];
      const value8 = value(value7);
      const get_SOURCE_LANGUAGE = value8.SOURCE_LANGUAGE;
      return get_translate(get_MESSAGES, get_SOURCE_LANGUAGE, arg1, arg2);
    }, env);
  }

  // F27848
  function make27848(env) {
    return H.capture(function fn27848(arg1, arg2, arg3, arg4, arg5, arg6) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[4] = arg5;
      scope[5] = arg6;
      scope[16] = 0;
      scope[17] = 0;
      scope[14] = 0;
      return H.generator(make34490(scope));
    }, env);
  }

  // F27849
  function make27849(env) {
    return H.capture(function fn27849(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arg1;
      r1 = env;
      r4 = r1[0];
      r2 = arg2;
      r1 = r3;
      if (!(!(r2 === r4))) {
        r2 = {};
        r6 = r2;
        r5 = r3;
        r3 = H.spread(r6, r5);
        r0 = true;
        H.own(r2, "failed", r0);
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F34490 · ?anon_0_
  function make34490(env) {
    return H.capture(function fn34490(arg1, arg2, arg3, arg4, arg5, arg6) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[17];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1633; continue; }
              r0 = arg2;
              r3 = arg1;
              r17 = r2;
              r7 = 3;
              r5 = 1;
              r16 = 0;
              r15 = void 0;
              r14 = 4;
              r13 = globalThis;
              r12 = 0.75;
              r11 = "svc.image.noData";
              r10 = null;
              r9 = "";
              r8 = env.p;
              if (r17 === r7) { block = 1599; continue; }
            case 74:
              handler = 1551;
              r2 = r4;
              r1[17] = r4;
              r17 = r1[16];
              if (r16 === r17) { block = 611; continue; }
              if (r5 === r17) { block = 483; continue; }
              if (r4 === r17) { block = 463; continue; }
              if (r7 === r17) { block = 170; continue; }
              if (r3 === r5) { block = 161; continue; }
              if (r3 === r4) { block = 127; continue; }
              r1[13] = r0;
              block = 1142; continue;
            case 127:
              handler = 1551;
              r1[14] = r5;
              r17 = r1[6];
              H.close(r17, false);
              r1[14] = r16;
              r2 = r7;
              r1[17] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 161:
              handler = 1551;
              r2 = r7;
              r1[17] = r7;
              throw r0;
            case 170:
              handler = 1551;
              if (r3 === r5) { block = 454; continue; }
              if (r3 === r4) { block = 420; continue; }
              r17 = r1[11];
              r17[13] = r0;
              r17 = r17[13];
              if (!(r17 > r16)) { block = 1103; continue; }
              r17 = r1[11];
              r18 = r1[12];
              r20 = r17[8];
              r19 = r17[13];
              r19 = r20 + r19;
              r17[8] = r19;
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[7];
              r18 = Reflect.apply(r19, r15, [r18]);
              r22 = r18.imageSubmitError;
              r27 = r17[13];
              r26 = r17[8];
              r25 = r17[1];
              r24 = r17[3];
              r28 = void 0;
              r18 = Reflect.apply(r22, r28, [r27, r26, r25, r24]);
              r17[14] = r18;
              r18 = r17[14];
              r17 = r1[11];
              if (r18) { block = 393; continue; }
              r18 = r1[12];
              r21 = r17[6];
              r20 = r21.push;
              r19 = {mediaType: null, name: null, path: null, bytes: null};
              r22 = r17[11];
              r22 = r22.mediaType;
              r19.mediaType = r22;
              r22 = r17[11];
              r22 = r22.name;
              r19.name = r22;
              r22 = r17[12];
              r19.path = r22;
              r22 = r17[13];
              r19.bytes = r22;
              r19 = Reflect.apply(r20, r21, [r19]);
              r21 = r18[4];
              r20 = r17[5];
              r18 = r17[10];
              r19 = r18 + r5;
              r18 = r17[7];
              r18 = Reflect.apply(r21, r15, [r20, r19, r18]);
              r1[14] = r5;
              block = 798; continue;
            case 393:
              handler = 1551;
              r19 = H.globalValue("Error");
              r27 = r17[14];
              r18 = void 0;
              r28 = r18;
              r17 = Reflect.construct(r19, [r27]);
              r17 = H.isObject(r17) ? r17 : r18;
              throw r17;
            case 420:
              handler = 1551;
              r1[14] = r5;
              r17 = r1[6];
              H.close(r17, false);
              r1[14] = r16;
              r2 = r7;
              r1[17] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 454:
              handler = 1551;
              r2 = r7;
              r1[17] = r7;
              throw r0;
            case 463:
              handler = 1551;
              r17 = r1[15];
              r6 = r17;
              r1[14] = r5;
              r18 = r1[6];
              H.close(r18, true);
              throw r17;
            case 483:
              handler = 1551;
              r17 = r1[11];
              r18 = r1[12];
              r19 = r1[15];
              r6 = r19;
              r1[14] = r16;
              r17[18] = r19;
              r20 = r18[6];
              r19 = r17[18];
              r21 = r17[0];
              r18 = r17[9];
              r18 = r21[r18];
              r18 = Reflect.apply(r20, r15, [r19, r18]);
              r17 = r17[5];
              if (!r17) { block = 579; continue; }
              r17 = r1[11];
              r18 = r1[12];
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[5];
              r18 = Reflect.apply(r19, r15, [r18]);
              r18 = r18.clearUploadProgress;
              r17 = r17[5];
              r17 = Reflect.apply(r18, r15, [r17]);
            case 579:
              handler = 1551;
              r17 = r1[11];
              r18 = r1[12];
              r20 = r18[7];
              r19 = r17[18];
              r18 = r17[9];
              r18 = Reflect.apply(r20, r15, [r19, r18]);
              r17 = r17[18];
              throw r17;
            case 611:
              handler = 1551;
              if (r3 === r5) { block = 1542; continue; }
              if (r3 === r4) { block = 1523; continue; }
              r1[12] = r8;
              r17 = H.scope(null);
              r1[11] = r17;
              r18 = r1[0];
              r17[0] = r18;
              r19 = r1[1];
              r17[1] = r19;
              r19 = r1[2];
              r17[2] = r19;
              r19 = r1[3];
              r17[3] = r19;
              r19 = r1[4];
              r17[4] = r19;
              r21 = r1[5];
              r17[5] = r21;
              r17[7] = r15;
              r17[8] = r15;
              r17[9] = r15;
              r17[10] = r15;
              r17[11] = r15;
              r17[12] = r15;
              r17[13] = r15;
              r17[14] = r15;
              r17[15] = r15;
              r17[16] = r15;
              r17[17] = r15;
              r19 = [];
              r17[6] = r19;
              r20 = r18.length;
              r17[7] = r20;
              r19 = r8[4];
              r19 = Reflect.apply(r19, r15, [r21, r16, r20]);
              r17[8] = r16;
              r17[9] = r16;
              r1[14] = r5;
              r17 = r18.entries;
              r17 = Reflect.apply(r17, r18, []);
              r1[7] = r17;
              r18 = r17;
              r17 = H.begin(r18);
              r1[7] = r18;
              r1[6] = r17;
            case 798:
              handler = 1551;
              r18 = r1[7];
              r17 = r1[6];
              step = H.next(r17); if (step) { r18 = step.value; } else { r17 = r18 = void 0; };
              r1[6] = r17;
              if (r17 === r15) { block = 1492; continue; }
              r1[14] = r4;
              r1[8] = r18;
              r17 = r18;
              r19 = H.begin(r17);
              r1[8] = r17;
              r1[9] = r15;
              r18 = r19;
              step = H.next(r18); if (step) { r17 = step.value; } else { r18 = r17 = void 0; };
              r21 = r18;
              r18 = r21 === r15;
              if (r18) { block = 864; continue; }
              r1[9] = r17;
            case 864:
              handler = 1551;
              r19 = r1[11];
              r17 = r1[9];
              r19[10] = r17;
              r1[9] = r15;
              r17 = r21;
              if (r18) { block = 920; continue; }
              r20 = r1[8];
              r19 = r21;
              step = H.next(r19); if (step) { r21 = step.value; } else { r19 = r21 = void 0; };
              r20 = r19 === r15;
              r18 = r20;
              r17 = r19;
              if (r20) { block = 920; continue; }
              r1[9] = r21;
              r18 = r20;
              r17 = r19;
            case 920:
              handler = 1551;
              r20 = r1[11];
              r19 = r1[9];
              r20[11] = r19;
              if (r18) { block = 938; continue; }
              H.close(r17, false);
            case 938:
              handler = 1551;
              r17 = r1[11];
              r18 = r17[10];
              r17[9] = r18;
              r17 = r17[11];
              r17 = r17.uri;
              r18 = r9;
              if (!r17) { block = 1010; continue; }
              r17 = r1[11];
              r19 = r1[12];
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[6];
              r19 = Reflect.apply(r20, r15, [r19]);
              r19 = r19.localPathOf;
              r17 = r17[11];
              r17 = r17.uri;
              r18 = Reflect.apply(r19, r15, [r17]);
            case 1010:
              handler = 1551;
              r17 = r1[11];
              r17[12] = r18;
              r17 = r17[11];
              r17 = r17.data;
              if (r17) { block = 1103; continue; }
              r17 = r1[11];
              r18 = r17[12];
              if (!r18) { block = 1103; continue; }
              r18 = r17[4];
              if (!r18) { block = 1103; continue; }
              r18 = r17[4];
              r17 = r17[12];
              r19 = Reflect.apply(r18, r15, [r17]);
              r18 = r19.catch;
              r17 = make37627(r15);
              r18 = Reflect.apply(r18, r19, [r17]);
              r1[16] = r7;
              r2 = r5;
              r1[17] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 1103:
              handler = 1551;
              r17 = r1[11];
              r17 = r17[11];
              r17 = r17.data;
              r1[10] = r17;
              if (!(r17 == r10)) { block = 1150; continue; }
              r17 = r1[11];
              r18 = r17[12];
              if (r18) { block = 1452; continue; }
              r1[13] = r9;
            case 1142:
              handler = 1551;
              r18 = r1[13];
              r1[10] = r18;
            case 1150:
              handler = 1551;
              r18 = r1[11];
              r19 = r1[10];
              r18[15] = r19;
              r19 = r18[15];
              if (r19) { block = 1230; continue; }
              r21 = H.globalValue("Error");
              r19 = r18[3];
              if (r19) { block = 1197; continue; }
              r19 = r1[12];
              r19 = r19[3];
              r19 = Reflect.apply(r19, r15, [r11]);
              block = 1210; continue;
            case 1197:
              handler = 1551;
              r20 = r1[11];
              r20 = r20[3];
              r19 = Reflect.apply(r20, r15, [r11]);
            case 1210:
              handler = 1551;
              r20 = void 0;
              r28 = r20;
              r27 = r19;
              r19 = Reflect.construct(r21, [r27]);
              r19 = H.isObject(r19) ? r19 : r20;
              throw r19;
            case 1230:
              handler = 1551;
              r19 = r1[12];
              r20 = r18[15];
              r20 = r20.length;
              r20 = r20 * r12;
              r18[16] = r20;
              r21 = r18[8];
              r20 = r18[16];
              r20 = r21 + r20;
              r18[8] = r20;
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[7];
              r19 = Reflect.apply(r20, r15, [r19]);
              r23 = r19.imageSubmitError;
              r27 = r18[16];
              r26 = r18[8];
              r25 = r18[1];
              r24 = r18[3];
              r28 = void 0;
              r19 = Reflect.apply(r23, r28, [r27, r26, r25, r24]);
              r18[17] = r19;
              r19 = r18[17];
              r18 = r1[11];
              if (r19) { block = 1425; continue; }
              r19 = r1[12];
              r22 = r18[6];
              r21 = r22.push;
              r20 = {mediaType: null, data: null, name: null};
              r23 = r18[11];
              r23 = r23.mediaType;
              r20.mediaType = r23;
              r23 = r18[15];
              r20.data = r23;
              r23 = r18[11];
              r23 = r23.name;
              r20.name = r23;
              r20 = Reflect.apply(r21, r22, [r20]);
              r22 = r19[4];
              r21 = r18[5];
              r19 = r18[10];
              r20 = r19 + r5;
              r19 = r18[7];
              r19 = Reflect.apply(r22, r15, [r21, r20, r19]);
              r1[14] = r5;
              block = 798; continue;
            case 1425:
              handler = 1551;
              r20 = H.globalValue("Error");
              r27 = r18[17];
              r19 = void 0;
              r28 = r19;
              r18 = Reflect.construct(r20, [r27]);
              r18 = H.isObject(r18) ? r18 : r19;
              throw r18;
            case 1452:
              handler = 1551;
              r18 = r17[2];
              r17 = r17[12];
              r18 = Reflect.apply(r18, r15, [r17]);
              r1[16] = r14;
              r2 = r5;
              r1[17] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 1492:
              handler = 1551;
              r1[14] = r16;
              r17 = r1[11];
              r18 = r17[6];
              r2 = r7;
              r1[17] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r18;
              return r17;
            case 1523:
              handler = 1551;
              r2 = r7;
              r1[17] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 1542:
              handler = 1551;
              r2 = r7;
              r1[17] = r7;
              throw r0;
            case 1551:
              handler = -1;
              r17 = caught;
              r6 = r17;
              r1[15] = r17;
              r17 = r1[14];
              if (r16 === r17) { block = 1590; continue; }
              if (r5 === r17) { block = 1581; continue; }
              r1[16] = r4;
              block = 74; continue;
            case 1581:
              handler = -1;
              r1[16] = r5;
              block = 74; continue;
            case 1590:
              handler = -1;
              r2 = r7;
              r1[17] = r7;
              throw r6;
            case 1599:
              handler = -1;
              if (r3 === r5) { block = 1631; continue; }
              if (r3 === r4) { block = 1619; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1619:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1631:
              handler = -1;
              throw r0;
            case 1633:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[17] = r0;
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

  // F37627
  function make37627(env) {
    return H.capture(function fn37627() {
      return 0;
    }, env);
  }

  return make2556(void 0);
};
