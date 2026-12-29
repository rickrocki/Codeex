// Metro 2573 · useChatMedia
module.exports = function(H) {
  // F2574
  function make2574(env) {
    return H.capture(function module2573(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useChatMedia = make17487(scope);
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
      return void 0;
    }, env);
  }

  // F17487 · useChatMedia
  function make17487(env) {
    return H.capture(function useChatMedia(arg1) {
      const scope = H.scope(env);
      const get_isSending = arg1.isSending;
      scope[0] = get_isSending;
      const get_getAttachments = arg1.getAttachments;
      scope[1] = get_getAttachments;
      const get_limitsRef = arg1.limitsRef;
      const get_setError = arg1.setError;
      scope[2] = get_setError;
      const get_setAttachments = arg1.setAttachments;
      scope[3] = get_setAttachments;
      scope[4] = void 0;
      scope[5] = void 0;
      scope[6] = void 0;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_useDialog = value4.useDialog;
      const value5 = get_useDialog();
      const get_notice = value5.notice;
      scope[4] = get_notice;
      scope[5] = get_limitsRef;
      const value6 = env[3];
      const get_useCallback = value6.useCallback;
      const scope2 = H.scope(scope);
      scope2[0] = void 0;
      const value7 = env[2];
      const get_default = value7.default;
      const value8 = make34522(scope2);
      const value9 = get_default(value8);
      scope2[0] = value9;
      const value10 = [];
      value10[0] = get_getAttachments;
      value10[1] = get_setAttachments;
      const value11 = make34523(scope2);
      const value12 = get_useCallback(value11, value10);
      scope[6] = value12;
      const get_useCallback2 = value6.useCallback;
      const scope3 = H.scope(scope);
      scope3[0] = void 0;
      const get_default2 = value7.default;
      const value13 = make34524(scope3);
      const value14 = get_default2(value13);
      scope3[0] = value14;
      const value15 = [];
      value15[0] = get_isSending;
      value15[1] = get_getAttachments;
      value15[2] = get_notice;
      value15[3] = get_limitsRef;
      value15[4] = get_setError;
      value15[5] = value12;
      const value16 = make34525(scope3);
      const value17 = get_useCallback2(value16, value15);
      const get_useCallback3 = value6.useCallback;
      const value18 = [];
      value18[0] = get_setAttachments;
      const value19 = make27896(scope);
      const value20 = get_useCallback3(value19, value18);
      const get_useCallback4 = value6.useCallback;
      const get_default3 = value7.default;
      const value21 = make27897(scope);
      const value22 = get_default3(value21);
      const value23 = [];
      value23[0] = get_isSending;
      value23[1] = get_notice;
      value23[2] = get_limitsRef;
      value23[3] = get_setError;
      value23[4] = value12;
      const value24 = get_useCallback4(value22, value23);
      const get_useCallback5 = value6.useCallback;
      const value25 = [];
      value25[0] = get_setAttachments;
      const value26 = make27898(scope);
      const value27 = get_useCallback5(value26, value25);
      const get_useCallback6 = value6.useCallback;
      const scope4 = H.scope(scope);
      scope4[0] = void 0;
      const get_default4 = value7.default;
      const value28 = make34529(scope4);
      const value29 = get_default4(value28);
      scope4[0] = value29;
      const value30 = [];
      value30[0] = get_limitsRef;
      value30[1] = get_isSending;
      value30[2] = get_notice;
      value30[3] = value12;
      value30[4] = get_setError;
      const value31 = make34530(scope4);
      const value32 = get_useCallback6(value31, value30);
      const value33 = {pickImage: null, captureImage: null, attachRecentPhoto: null, removeAttachment: null, retryAttachment: null};
      value33.pickImage = value17;
      value33.captureImage = value24;
      value33.attachRecentPhoto = value32;
      value33.removeAttachment = value20;
      value33.retryAttachment = value27;
      return value33;
    }, env);
  }

  // F27896
  function make27896(env) {
    return H.capture(function fn27896(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const value = env[3];
      const value2 = make34526(scope);
      value(value2);
      return void 0;
    }, env);
  }

  // F27897
  function make27897(env) {
    return H.capture(function fn27897() {
      const scope = H.scope(env);
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make34527(scope));
    }, env);
  }

  // F27898
  function make27898(env) {
    return H.capture(function fn27898(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const value = env[3];
      const value2 = make34528(scope);
      value(value2);
      return void 0;
    }, env);
  }

  // F34522
  function make34522(env) {
    return H.capture(function fn34522(arg1, arg2, arg3, arg4) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[6] = 0;
      scope[7] = 0;
      return H.generator(make37657(scope));
    }, env);
  }

  // F34523
  function make34523(env) {
    return H.capture(function fn34523(arg1, arg2, arg3, arg4) {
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

  // F34524
  function make34524(env) {
    return H.capture(function fn34524(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[8] = 0;
      scope[9] = 0;
      scope[7] = 0;
      return H.generator(make37658(scope));
    }, env);
  }

  // F34525
  function make34525(env) {
    return H.capture(function fn34525(arg1) {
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

  // F34526
  function make34526(env) {
    return H.capture(function fn34526(arg1) {
      const get_filter = arg1.filter;
      const value = make37659(env);
      return Reflect.apply(get_filter, arg1, [value]);
    }, env);
  }

  // F34527 · ?anon_0_
  function make34527(env) {
    return H.capture(function fn34527() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44;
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
              if (r0 === r4) { block = 2283; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r27 = r2;
              r7 = 3;
              r5 = 1;
              r26 = 5;
              r25 = 0;
              r24 = null;
              r23 = void 0;
              r22 = env.p;
              r21 = r22.p;
              r20 = "picker-error-js";
              r19 = 4;
              r18 = "camera";
              r17 = "chat.image.captureFailed";
              r16 = "";
              r15 = 6;
              r14 = globalThis;
              r13 = "picker-result-js";
              r12 = "error";
              r11 = "returned";
              r10 = "cancel";
              r9 = "picker-wait";
              r8 = "chat.image.typeUnsupportedTitle";
              if (r27 === r7) { block = 2249; continue; }
            case 114:
              handler = 2188;
              r2 = r4;
              r1[7] = r4;
              r27 = r1[6];
              if (r25 === r27) { block = 2002; continue; }
              if (r5 === r27) { block = 1942; continue; }
              if (r4 === r27) { block = 1748; continue; }
              if (r7 === r27) { block = 1479; continue; }
              if (r19 === r27) { block = 492; continue; }
              if (r26 === r27) { block = 382; continue; }
              if (r3 === r5) { block = 373; continue; }
              if (r3 === r4) { block = 350; continue; }
              r27 = r1[2];
              r27[5] = r0;
              r1[5] = r25;
              r27 = r27[5];
              r27 = r27.error;
              if (!r27) { block = 299; continue; }
              r27 = r1[2];
              r30 = r1[3];
              r28 = r30[2];
              r28 = Reflect.apply(r28, r23, [r16]);
              r29 = r30[4];
              r28 = {title: null, message: null};
              r30 = r30.p;
              r31 = r30[0];
              r30 = r30[1];
              r30 = r30[7];
              r30 = Reflect.apply(r31, r23, [r30]);
              r30 = r30.t;
              r30 = Reflect.apply(r30, r23, [r8]);
              r28.title = r30;
              r30 = r27[5];
              r30 = r30.error;
              r28.message = r30;
              r28 = Reflect.apply(r29, r23, [r28]);
              r27 = r27[5];
              r27 = r27.accepted;
              if (r27 === r25) { block = 331; continue; }
            case 299:
              handler = 2188;
              r27 = r1[3];
              r27 = r27[2];
              r27 = Reflect.apply(r27, r23, [r16]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r27 = {value: void 0, done: true};
              return r27;
            case 331:
              handler = 2188;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r27 = {value: void 0, done: true};
              return r27;
            case 350:
              handler = 2188;
              r1[5] = r25;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r27 = {value: null, done: true};
              r27.value = r0;
              return r27;
            case 373:
              handler = 2188;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 382:
              handler = 2188;
              r29 = r1[2];
              r27 = r1[3];
              r28 = r1[4];
              r6 = r28;
              r1[5] = r25;
              r29[7] = r28;
              r28 = r27[2];
              r27 = r27.p;
              r31 = r27[0];
              r30 = r27[1];
              r30 = r30[12];
              r30 = Reflect.apply(r31, r23, [r30]);
              r30 = r30.errMsg;
              r29 = r29[7];
              r31 = r27[0];
              r27 = r27[1];
              r27 = r27[7];
              r27 = Reflect.apply(r31, r23, [r27]);
              r27 = r27.t;
              r27 = Reflect.apply(r30, r23, [r29, r27]);
              r27 = Reflect.apply(r28, r23, [r27]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r27 = {value: void 0, done: true};
              return r27;
            case 492:
              handler = 2188;
              if (r3 === r5) { block = 1470; continue; }
              if (r3 === r4) { block = 1400; continue; }
              r27 = r1[2];
              r27[3] = r0;
              r28 = r27[3];
              if (r28) { block = 587; continue; }
              r1[5] = r25;
              r28 = r27[2];
              if (!r28) { block = 568; continue; }
              r28 = r1[3];
              r28 = r28.p;
              r29 = r28[0];
              r28 = r28[1];
              r28 = r28[9];
              r28 = Reflect.apply(r29, r23, [r28]);
              r28 = r28.traceNativeMediaPicker;
              r28 = Reflect.apply(r28, r23, [r25]);
            case 568:
              handler = 2188;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r28 = {value: void 0, done: true};
              return r28;
            case 587:
              handler = 2188;
              r28 = r1[3];
              r28 = r28.p;
              r29 = r28[0];
              r28 = r28[1];
              r28 = r28[5];
              r28 = Reflect.apply(r29, r23, [r28]);
              r31 = r28.mediaTracePhase;
              r30 = r27[2];
              r28 = r27[2];
              r29 = r28 == r24;
              r27 = void 0;
              if (r29) { block = 641; continue; }
              r27 = r28.work;
            case 641:
              handler = 2188;
              r1[0] = r27;
              if (!(r27 == r24)) { block = 653; continue; }
              r1[0] = r24;
            case 653:
              handler = 2188;
              r27 = r1[2];
              r28 = r1[3];
              r29 = r1[0];
              r29 = Reflect.apply(r31, r23, [r30, r9, r29]);
              r28 = r28.p;
              r29 = r28[0];
              r28 = r28[1];
              r28 = r28[5];
              r28 = Reflect.apply(r29, r23, [r28]);
              r31 = r28.mediaTraceMark;
              r30 = r27[2];
              r27 = r27[3];
              r28 = r27.assets;
              r29 = r28 == r24;
              r27 = void 0;
              if (r29) { block = 727; continue; }
              r27 = r28.length;
            case 727:
              handler = 2188;
              r1[1] = r27;
              if (!(r27 == r24)) { block = 739; continue; }
              r1[1] = r25;
            case 739:
              handler = 2188;
              r27 = r1[2];
              r29 = r1[1];
              r27 = r27[3];
              r27 = r27.didCancel;
              r28 = r10;
              if (r27) { block = 806; continue; }
              r27 = r1[2];
              r27 = r27[3];
              r27 = r27.errorCode;
              if (r27) { block = 800; continue; }
              r27 = r1[2];
              r27 = r27[3];
              r32 = r27.errorMessage;
              r27 = r11;
              if (!r32) { block = 803; continue; }
            case 800:
              handler = 2188;
              r27 = r12;
            case 803:
              handler = 2188;
              r28 = r27;
            case 806:
              handler = 2188;
              r27 = r1[2];
              r37 = void 0;
              r36 = r30;
              r35 = r13;
              r34 = r29;
              r33 = r28;
              r28 = Reflect.apply(r31, r37, [r36, r35, r34, r33]);
              r27 = r27[3];
              r27 = r27.didCancel;
              if (r27) { block = 1330; continue; }
              r27 = r1[2];
              r27 = r27[3];
              r27 = r27.errorCode;
              if (r27) { block = 1216; continue; }
              r27 = r1[2];
              r27 = r27[3];
              r27 = r27.errorMessage;
              if (r27) { block = 1216; continue; }
              r27 = r1[2];
              r27 = r27[3];
              r27 = r27.assets;
              r29 = r27 == r24;
              r28 = void 0;
              if (r29) { block = 911; continue; }
              r28 = r27[0];
            case 911:
              handler = 2188;
              r27 = r1[2];
              r27[1] = r28;
              r1[5] = r25;
              r27 = r27[2];
              if (!r27) { block = 966; continue; }
              r27 = r1[3];
              r27 = r27.p;
              r28 = r27[0];
              r27 = r27[1];
              r27 = r27[9];
              r27 = Reflect.apply(r28, r23, [r27]);
              r27 = r27.traceNativeMediaPicker;
              r27 = Reflect.apply(r27, r23, [r25]);
            case 966:
              handler = 2188;
              r27 = r1[2];
              r28 = r27[1];
              if (r28) { block = 996; continue; }
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r28 = {value: void 0, done: true};
              return r28;
            case 996:
              handler = 2188;
              r28 = r1[3];
              r28 = r28.p;
              r29 = r28[0];
              r28 = r28[1];
              r28 = r28[13];
              r28 = Reflect.apply(r29, r23, [r28]);
              r30 = r28.splitPickedMedia;
              r28 = r27[1];
              r29 = [];
              r29[0] = r28;
              r31 = H.globalValue("Date");
              r28 = r31.now;
              r28 = Reflect.apply(r28, r31, []);
              r28 = Reflect.apply(r30, r23, [r29, r28]);
              r28 = r28.images;
              r27[4] = r28;
              r27 = r27[4];
              r27 = r27.length;
              if (r27 === r25) { block = 1184; continue; }
              r27 = r1[2];
              r28 = r1[3];
              r1[5] = r7;
              r31 = r28[6];
              r30 = r27[4];
              r35 = r27[0];
              r28 = r28.p;
              r32 = r28[0];
              r28 = r28[1];
              r28 = r28[14];
              r28 = Reflect.apply(r32, r23, [r28]);
              r28 = r28.getRawPhotoSend;
              r28 = Reflect.apply(r28, r23, []);
              r34 = r28.camera;
              r33 = r27[2];
              r37 = void 0;
              r36 = r30;
              r28 = Reflect.apply(r31, r37, [r36, r35, r34, r33]);
              r1[6] = r15;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r27 = {value: null, done: false};
              r27.value = r28;
              return r27;
            case 1184:
              handler = 2188;
              r27 = r1[3];
              r27 = r27[2];
              r27 = Reflect.apply(r27, r23, [r16]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r27 = {value: void 0, done: true};
              return r27;
            case 1216:
              handler = 2188;
              r27 = r1[3];
              r28 = r27[2];
              r27 = r27.p;
              r29 = r27[0];
              r27 = r27[1];
              r27 = r27[7];
              r27 = Reflect.apply(r29, r23, [r27]);
              r27 = r27.t;
              r27 = Reflect.apply(r27, r23, [r17]);
              r27 = Reflect.apply(r28, r23, [r27]);
              r1[5] = r25;
              r27 = r1[2];
              r27 = r27[2];
              if (!r27) { block = 1311; continue; }
              r27 = r1[3];
              r27 = r27.p;
              r28 = r27[0];
              r27 = r27[1];
              r27 = r27[9];
              r27 = Reflect.apply(r28, r23, [r27]);
              r27 = r27.traceNativeMediaPicker;
              r27 = Reflect.apply(r27, r23, [r25]);
            case 1311:
              handler = 2188;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r27 = {value: void 0, done: true};
              return r27;
            case 1330:
              handler = 2188;
              r1[5] = r25;
              r27 = r1[2];
              r27 = r27[2];
              if (!r27) { block = 1381; continue; }
              r27 = r1[3];
              r27 = r27.p;
              r28 = r27[0];
              r27 = r27[1];
              r27 = r27[9];
              r27 = Reflect.apply(r28, r23, [r27]);
              r27 = r27.traceNativeMediaPicker;
              r27 = Reflect.apply(r27, r23, [r25]);
            case 1381:
              handler = 2188;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r27 = {value: void 0, done: true};
              return r27;
            case 1400:
              handler = 2188;
              r1[5] = r25;
              r27 = r1[2];
              r27 = r27[2];
              if (!r27) { block = 1451; continue; }
              r27 = r1[3];
              r27 = r27.p;
              r28 = r27[0];
              r27 = r27[1];
              r27 = r27[9];
              r27 = Reflect.apply(r28, r23, [r27]);
              r27 = r27.traceNativeMediaPicker;
              r27 = Reflect.apply(r27, r23, [r25]);
            case 1451:
              handler = 2188;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r27 = {value: null, done: true};
              r27.value = r0;
              return r27;
            case 1470:
              handler = 2188;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 1479:
              handler = 2188;
              if (r3 === r5) { block = 1739; continue; }
              if (r3 === r4) { block = 1669; continue; }
              r27 = r1[2];
              r28 = r1[3];
              r28 = r28.p;
              r29 = r28[0];
              r28 = r28[1];
              r28 = r28[5];
              r28 = Reflect.apply(r29, r23, [r28]);
              r28 = r28.beginMediaTrace;
              r28 = Reflect.apply(r28, r23, [r18]);
              r27[2] = r28;
              r27 = r27[2];
              if (!r27) { block = 1593; continue; }
              r27 = r1[2];
              r28 = r1[3];
              r28 = r28.p;
              r29 = r28[0];
              r28 = r28[1];
              r28 = r28[9];
              r28 = Reflect.apply(r29, r23, [r28]);
              r28 = r28.traceNativeMediaPicker;
              r27 = r27[2];
              r27 = r27.id;
              r27 = Reflect.apply(r28, r23, [r27]);
            case 1593:
              handler = 2188;
              r27 = r1[2];
              r28 = r1[3];
              r28 = r28.p;
              r29 = r28[0];
              r28 = r28[1];
              r28 = r28[10];
              r28 = Reflect.apply(r29, r23, [r28]);
              r28 = r28.withImagePickerLock;
              r27 = r27.p;
              r27 = make37660(r27);
              r28 = Reflect.apply(r28, r23, [r27]);
              r1[6] = r19;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r27 = {value: null, done: false};
              r27.value = r28;
              return r27;
            case 1669:
              handler = 2188;
              r1[5] = r25;
              r27 = r1[2];
              r27 = r27[2];
              if (!r27) { block = 1720; continue; }
              r27 = r1[3];
              r27 = r27.p;
              r28 = r27[0];
              r27 = r27[1];
              r27 = r27[9];
              r27 = Reflect.apply(r28, r23, [r27]);
              r27 = r27.traceNativeMediaPicker;
              r27 = Reflect.apply(r27, r23, [r25]);
            case 1720:
              handler = 2188;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r27 = {value: null, done: true};
              r27.value = r0;
              return r27;
            case 1739:
              handler = 2188;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 1748:
              handler = 2188;
              r29 = r1[2];
              r28 = r1[3];
              r27 = r1[4];
              r6 = r27;
              r1[5] = r5;
              r29[6] = r27;
              r27 = r28.p;
              r31 = r27[0];
              r30 = r27[1];
              r30 = r30[5];
              r30 = Reflect.apply(r31, r23, [r30]);
              r31 = r30.mediaTraceMark;
              r30 = r29[2];
              r30 = Reflect.apply(r31, r23, [r30, r20]);
              r28 = r28[2];
              r31 = r27[0];
              r30 = r27[1];
              r30 = r30[12];
              r30 = Reflect.apply(r31, r23, [r30]);
              r30 = r30.errMsg;
              r29 = r29[6];
              r31 = r27[0];
              r27 = r27[1];
              r27 = r27[7];
              r27 = Reflect.apply(r31, r23, [r27]);
              r27 = r27.t;
              r27 = Reflect.apply(r30, r23, [r29, r27]);
              r27 = Reflect.apply(r28, r23, [r27]);
              r1[5] = r25;
              r27 = r1[2];
              r27 = r27[2];
              if (!r27) { block = 1923; continue; }
              r27 = r1[3];
              r27 = r27.p;
              r28 = r27[0];
              r27 = r27[1];
              r27 = r27[9];
              r27 = Reflect.apply(r28, r23, [r27]);
              r27 = r27.traceNativeMediaPicker;
              r27 = Reflect.apply(r27, r23, [r25]);
            case 1923:
              handler = 2188;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r27 = {value: void 0, done: true};
              return r27;
            case 1942:
              handler = 2188;
              r28 = r1[2];
              r27 = r1[4];
              r6 = r27;
              r1[5] = r25;
              r28 = r28[2];
              if (!r28) { block = 2000; continue; }
              r28 = r1[3];
              r28 = r28.p;
              r29 = r28[0];
              r28 = r28[1];
              r28 = r28[9];
              r28 = Reflect.apply(r29, r23, [r28]);
              r28 = r28.traceNativeMediaPicker;
              r28 = Reflect.apply(r28, r23, [r25]);
            case 2000:
              handler = 2188;
              throw r27;
            case 2002:
              handler = 2188;
              if (r3 === r5) { block = 2179; continue; }
              if (r3 === r4) { block = 2160; continue; }
              r1[3] = r22;
              r27 = H.scope(r21);
              r1[2] = r27;
              r27[0] = r23;
              r27[1] = r23;
              r27[2] = r23;
              r27[3] = r23;
              r27[4] = r23;
              r27[5] = r23;
              r28 = r22[0];
              r28 = Reflect.apply(r28, r23, []);
              if (r28) { block = 2141; continue; }
              r28 = r22[5];
              r28 = r28.current;
              r27[0] = r28;
              r27[2] = r24;
              r1[5] = r4;
              r28 = r21[0];
              r27 = r21[1];
              r27 = r27[15];
              r27 = Reflect.apply(r28, r23, [r27]);
              r27 = r27.ensureCameraPermission;
              r28 = Reflect.apply(r27, r23, []);
              r1[6] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r27 = {value: null, done: false};
              r27.value = r28;
              return r27;
            case 2141:
              handler = 2188;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r27 = {value: void 0, done: true};
              return r27;
            case 2160:
              handler = 2188;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r27 = {value: null, done: true};
              r27.value = r0;
              return r27;
            case 2179:
              handler = 2188;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 2188:
              handler = -1;
              r27 = caught;
              r6 = r27;
              r1[4] = r27;
              r27 = r1[5];
              if (r25 === r27) { block = 2240; continue; }
              if (r5 === r27) { block = 2231; continue; }
              if (r4 === r27) { block = 2222; continue; }
              r1[6] = r26;
              block = 114; continue;
            case 2222:
              handler = -1;
              r1[6] = r4;
              block = 114; continue;
            case 2231:
              handler = -1;
              r1[6] = r5;
              block = 114; continue;
            case 2240:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 2249:
              handler = -1;
              if (r3 === r5) { block = 2281; continue; }
              if (r3 === r4) { block = 2269; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 2269:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 2281:
              handler = -1;
              throw r0;
            case 2283:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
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

  // F34528
  function make34528(env) {
    return H.capture(function fn34528(arg1) {
      const get_map = arg1.map;
      const value = make37661(env);
      return Reflect.apply(get_map, arg1, [value]);
    }, env);
  }

  // F34529
  function make34529(env) {
    return H.capture(function fn34529(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make37662(scope));
    }, env);
  }

  // F34530
  function make34530(env) {
    return H.capture(function fn34530(arg1) {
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

  // F37657 · ?anon_0_
  function make37657(env) {
    return H.capture(function fn37657(arg1, arg2, arg3, arg4) {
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
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 850; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 813; continue; }
              handler = 802;
              r2 = r4;
              r1[7] = r4;
              r5 = r1[6];
              r20 = 0;
              if (r20 === r5) { block = 413; continue; }
              r5 = 1;
              if (r3 === r5) { block = 404; continue; }
              if (r3 === r4) { block = 385; continue; }
              r5 = r1[4];
              r7 = r1[5];
              r5[3] = r0;
              r7 = r7.p.p;
              r10 = r7[0];
              r8 = r7[1];
              r9 = r8[5];
              r8 = void 0;
              r9 = Reflect.apply(r10, r8, [r9]);
              r11 = r9.mediaTracePhase;
              r10 = r5[0];
              r9 = r5[1];
              r12 = "draft-ready";
              r9 = Reflect.apply(r11, r8, [r10, r12, r9]);
              r9 = r7[0];
              r7 = r7[1];
              r7 = r7[5];
              r7 = Reflect.apply(r9, r8, [r7]);
              r11 = r7.mediaTraceMark;
              r10 = r5[0];
              r7 = r5[3];
              r22 = r7.accepted;
              r7 = r5[3];
              r7 = r7.prepared;
              r14 = r7.failed;
              r7 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "failed=";
              r21 = Reflect.apply(r13, r7, [r14]);
              r25 = void 0;
              r24 = r10;
              r23 = r12;
              r7 = Reflect.apply(r11, r25, [r24, r23, r22, r21]);
              r5 = r5[3];
              r5 = r5.prepared;
              r5 = r5.compressedFallback;
              if (!(r5 > r20)) { block = 358; continue; }
              r9 = r1[4];
              r5 = r1[5];
              r10 = r5.p.p;
              r7 = r10[0];
              r5 = r10[1];
              r5 = r5[8];
              r5 = Reflect.apply(r7, r8, [r5]);
              r7 = r5.showToast;
              r5 = {text: null, tone: "warn"};
              r11 = r10[0];
              r10 = r10[1];
              r10 = r10[7];
              r10 = Reflect.apply(r11, r8, [r10]);
              r11 = r10.t;
              r10 = {count: null};
              r9 = r9[3];
              r9 = r9.prepared;
              r9 = r9.compressedFallback;
              r10.count = r9;
              r9 = "chat.photo.rawFallback";
              r9 = Reflect.apply(r11, r8, [r9, r10]);
              r5.text = r9;
              r5 = Reflect.apply(r7, r8, [r5]);
            case 358:
              handler = 802;
              r5 = r1[4];
              r7 = r5[3];
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 385:
              handler = 802;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 404:
              handler = 802;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 413:
              handler = 802;
              r5 = 1;
              if (r3 === r5) { block = 793; continue; }
              if (r3 === r4) { block = 774; continue; }
              r7 = env.p;
              r1[5] = r7;
              r11 = r7.p;
              r10 = H.scope(r11);
              r1[4] = r10;
              r16 = r1[0];
              r15 = r1[1];
              r12 = r1[2];
              r19 = r1[3];
              r10[0] = r19;
              r9 = void 0;
              r10[1] = r9;
              r10[2] = r9;
              r10[3] = r9;
              r13 = r7.p.p;
              r8 = r13[0];
              r7 = r13[1];
              r7 = r7[4];
              r7 = Reflect.apply(r8, r9, [r7]);
              r8 = r7.beginActionWork;
              r7 = "center";
              r7 = Reflect.apply(r8, r9, [r7]);
              r10[1] = r7;
              r10[2] = r20;
              r8 = r13[0];
              r7 = r13[1];
              r7 = r7[5];
              r7 = Reflect.apply(r8, r9, [r7]);
              r18 = r7.mediaTraceMark;
              r17 = r16.length;
              r20 = 0;
              if (!r12) { block = 566; continue; }
              r20 = r5;
            case 566:
              handler = 802;
              r14 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r8 = r7.concat;
              r7 = "raw=";
              r21 = Reflect.apply(r8, r7, [r20]);
              r23 = "draft-start";
              r25 = void 0;
              r24 = r19;
              r22 = r17;
              r7 = Reflect.apply(r18, r25, [r24, r23, r22, r21]);
              r8 = r13[0];
              r7 = r13[1];
              r7 = r7[6];
              r7 = Reflect.apply(r8, r9, [r7]);
              r8 = r7.pickPhotosIntoDraft;
              r7 = {assets: null, currentCount: null, limits: null, now: null, text: null, raw: null, onPlaceholder: null, onReplace: null, onAbort: null};
              r7.assets = r16;
              r16 = r11[1];
              r16 = Reflect.apply(r16, r9, []);
              r16 = r16.length;
              r7.currentCount = r16;
              r7.limits = r15;
              r15 = H.globalValue("Date");
              r14 = r15.now;
              r14 = Reflect.apply(r14, r15, []);
              r7.now = r14;
              r14 = r13[0];
              r13 = r13[1];
              r13 = r13[7];
              r13 = Reflect.apply(r14, r9, [r13]);
              r13 = r13.t;
              r7.text = r13;
              r7.raw = r12;
              r12 = make38660(r10);
              r7.onPlaceholder = r12;
              r11 = make38661(r11);
              r7.onReplace = r11;
              r10 = make38662(r10);
              r7.onAbort = r10;
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[6] = r5;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 774:
              handler = 802;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 793:
              handler = 802;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 802:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[7] = r6;
              throw r5;
            case 813:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 848; continue; }
              if (r3 === r4) { block = 836; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 836:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 848:
              handler = -1;
              throw r0;
            case 850:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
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

  // F37658 · ?anon_0_
  function make37658(env) {
    return H.capture(function fn37658(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46;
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
              if (r0 === r4) { block = 2341; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r29 = r2;
              r7 = 3;
              r5 = 1;
              r28 = 4;
              r27 = 0;
              r26 = void 0;
              r25 = globalThis;
              r24 = "library";
              r23 = env.p;
              r22 = r23.p.p;
              r21 = r23.p;
              r20 = "picker-error-js";
              r19 = "chat.image.pickFailed";
              r18 = "";
              r17 = 5;
              r16 = null;
              r15 = "picker-result-js";
              r14 = "error";
              r13 = "returned";
              r12 = "cancel";
              r11 = "picker-wait";
              r10 = "chat.image.tooManyTitle";
              r9 = "chat.image.typeUnsupportedTitle";
              r8 = "count";
              if (r29 === r7) { block = 2307; continue; }
            case 123:
              handler = 2246;
              r2 = r4;
              r1[9] = r4;
              r29 = r1[8];
              if (r27 === r29) { block = 1919; continue; }
              if (r5 === r29) { block = 1859; continue; }
              if (r4 === r29) { block = 1661; continue; }
              if (r7 === r29) { block = 601; continue; }
              if (r28 === r29) { block = 487; continue; }
              if (r3 === r5) { block = 478; continue; }
              if (r3 === r4) { block = 455; continue; }
              r29 = r1[4];
              r29[8] = r0;
              r1[7] = r27;
              r29 = r29[8];
              r29 = r29.error;
              if (!r29) { block = 400; continue; }
              r29 = r1[4];
              r30 = r1[5];
              r30 = r30.p;
              r31 = r30[2];
              r31 = Reflect.apply(r31, r26, [r18]);
              r31 = r30[4];
              r29 = r29[8];
              r29 = r29.reason;
              if (r29 === r8) { block = 312; continue; }
              r29 = r1[4];
              r32 = r1[5];
              r30 = {title: null, message: null};
              r32 = r32.p.p;
              r33 = r32[0];
              r32 = r32[1];
              r32 = r32[7];
              r32 = Reflect.apply(r33, r26, [r32]);
              r32 = r32.t;
              r32 = Reflect.apply(r32, r26, [r9]);
              r30.title = r32;
              r29 = r29[8];
              r29 = r29.error;
              r30.message = r29;
              block = 377; continue;
            case 312:
              handler = 2246;
              r32 = r1[4];
              r33 = r1[5];
              r29 = {title: null, message: null};
              r33 = r33.p.p;
              r34 = r33[0];
              r33 = r33[1];
              r33 = r33[7];
              r33 = Reflect.apply(r34, r26, [r33]);
              r33 = r33.t;
              r33 = Reflect.apply(r33, r26, [r10]);
              r29.title = r33;
              r32 = r32[8];
              r32 = r32.error;
              r29.message = r32;
              r30 = r29;
            case 377:
              handler = 2246;
              r29 = r1[4];
              r30 = Reflect.apply(r31, r26, [r30]);
              r29 = r29[8];
              r29 = r29.accepted;
              if (r29 === r27) { block = 436; continue; }
            case 400:
              handler = 2246;
              r29 = r1[5];
              r29 = r29.p;
              r29 = r29[2];
              r29 = Reflect.apply(r29, r26, [r18]);
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r29 = {value: void 0, done: true};
              return r29;
            case 436:
              handler = 2246;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r29 = {value: void 0, done: true};
              return r29;
            case 455:
              handler = 2246;
              r1[7] = r27;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r29 = {value: null, done: true};
              r29.value = r0;
              return r29;
            case 478:
              handler = 2246;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 487:
              handler = 2246;
              r31 = r1[4];
              r29 = r1[5];
              r30 = r1[6];
              r6 = r30;
              r1[7] = r27;
              r31[10] = r30;
              r30 = r29.p;
              r30 = r30[2];
              r29 = r29.p.p;
              r33 = r29[0];
              r32 = r29[1];
              r32 = r32[12];
              r32 = Reflect.apply(r33, r26, [r32]);
              r32 = r32.errMsg;
              r31 = r31[10];
              r33 = r29[0];
              r29 = r29[1];
              r29 = r29[7];
              r29 = Reflect.apply(r33, r26, [r29]);
              r29 = r29.t;
              r29 = Reflect.apply(r32, r26, [r31, r29]);
              r29 = Reflect.apply(r30, r26, [r29]);
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r29 = {value: void 0, done: true};
              return r29;
            case 601:
              handler = 2246;
              if (r3 === r5) { block = 1652; continue; }
              if (r3 === r4) { block = 1582; continue; }
              r29 = r1[4];
              r29[5] = r0;
              r30 = r29[5];
              if (r30) { block = 696; continue; }
              r1[7] = r27;
              r30 = r29[4];
              if (!r30) { block = 677; continue; }
              r30 = r1[5];
              r30 = r30.p.p;
              r31 = r30[0];
              r30 = r30[1];
              r30 = r30[9];
              r30 = Reflect.apply(r31, r26, [r30]);
              r30 = r30.traceNativeMediaPicker;
              r30 = Reflect.apply(r30, r26, [r27]);
            case 677:
              handler = 2246;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r30 = {value: void 0, done: true};
              return r30;
            case 696:
              handler = 2246;
              r30 = r1[5];
              r30 = r30.p.p;
              r31 = r30[0];
              r30 = r30[1];
              r30 = r30[5];
              r30 = Reflect.apply(r31, r26, [r30]);
              r33 = r30.mediaTracePhase;
              r32 = r29[4];
              r30 = r29[4];
              r31 = r30 == r16;
              r29 = void 0;
              if (r31) { block = 750; continue; }
              r29 = r30.work;
            case 750:
              handler = 2246;
              r1[1] = r29;
              if (!(r29 == r16)) { block = 762; continue; }
              r1[1] = r16;
            case 762:
              handler = 2246;
              r29 = r1[4];
              r30 = r1[5];
              r31 = r1[1];
              r31 = Reflect.apply(r33, r26, [r32, r11, r31]);
              r30 = r30.p.p;
              r31 = r30[0];
              r30 = r30[1];
              r30 = r30[5];
              r30 = Reflect.apply(r31, r26, [r30]);
              r33 = r30.mediaTraceMark;
              r32 = r29[4];
              r29 = r29[5];
              r30 = r29.assets;
              r31 = r30 == r16;
              r29 = void 0;
              if (r31) { block = 836; continue; }
              r29 = r30.length;
            case 836:
              handler = 2246;
              r1[2] = r29;
              if (!(r29 == r16)) { block = 848; continue; }
              r1[2] = r27;
            case 848:
              handler = 2246;
              r29 = r1[4];
              r31 = r1[2];
              r29 = r29[5];
              r29 = r29.didCancel;
              r30 = r12;
              if (r29) { block = 915; continue; }
              r29 = r1[4];
              r29 = r29[5];
              r29 = r29.errorCode;
              if (r29) { block = 909; continue; }
              r29 = r1[4];
              r29 = r29[5];
              r34 = r29.errorMessage;
              r29 = r13;
              if (!r34) { block = 912; continue; }
            case 909:
              handler = 2246;
              r29 = r14;
            case 912:
              handler = 2246;
              r30 = r29;
            case 915:
              handler = 2246;
              r29 = r1[4];
              r39 = void 0;
              r38 = r32;
              r37 = r15;
              r36 = r31;
              r35 = r30;
              r30 = Reflect.apply(r33, r39, [r38, r37, r36, r35]);
              r29 = r29[5];
              r29 = r29.didCancel;
              if (r29) { block = 1512; continue; }
              r29 = r1[4];
              r29 = r29[5];
              r29 = r29.errorCode;
              if (r29) { block = 1380; continue; }
              r29 = r1[4];
              r29 = r29[5];
              r29 = r29.errorMessage;
              if (r29) { block = 1380; continue; }
              r29 = r1[4];
              r29 = r29[5];
              r29 = r29.assets;
              r1[3] = r29;
              if (!(r29 == r16)) { block = 1023; continue; }
              r29 = [];
              r1[3] = r29;
            case 1023:
              handler = 2246;
              r29 = r1[4];
              r30 = r1[3];
              r29[3] = r30;
              r1[7] = r27;
              r29 = r29[4];
              if (!r29) { block = 1082; continue; }
              r29 = r1[5];
              r29 = r29.p.p;
              r30 = r29[0];
              r29 = r29[1];
              r29 = r29[9];
              r29 = Reflect.apply(r30, r26, [r29]);
              r29 = r29.traceNativeMediaPicker;
              r29 = Reflect.apply(r29, r26, [r27]);
            case 1082:
              handler = 2246;
              r29 = r1[4];
              r29 = r29[3];
              r29 = r29.length;
              if (r29 === r27) { block = 1361; continue; }
              r29 = r1[4];
              r30 = r1[5];
              r30 = r30.p.p;
              r31 = r30[0];
              r30 = r30[1];
              r30 = r30[13];
              r30 = Reflect.apply(r31, r26, [r30]);
              r32 = r30.splitPickedMedia;
              r31 = r29[3];
              r33 = H.globalValue("Date");
              r30 = r33.now;
              r30 = Reflect.apply(r30, r33, []);
              r30 = Reflect.apply(r32, r26, [r31, r30]);
              r31 = r30.images;
              r29[6] = r31;
              r30 = r30.videos;
              r29[7] = r30;
              r30 = r29[0];
              if (r30 == r16) { block = 1203; continue; }
              r29 = r1[4];
              r29 = r29[7];
              r29 = Reflect.apply(r30, r26, [r29]);
            case 1203:
              handler = 2246;
              r29 = r1[4];
              r29 = r29[6];
              r29 = r29.length;
              if (r29 === r27) { block = 1325; continue; }
              r29 = r1[4];
              r30 = r1[5];
              r1[7] = r7;
              r31 = r30.p;
              r33 = r31[6];
              r32 = r29[6];
              r37 = r29[1];
              r30 = r30.p.p;
              r34 = r30[0];
              r30 = r30[1];
              r30 = r30[14];
              r30 = Reflect.apply(r34, r26, [r30]);
              r30 = r30.getRawPhotoSend;
              r30 = Reflect.apply(r30, r26, []);
              r36 = r30.library;
              r35 = r29[4];
              r39 = void 0;
              r38 = r32;
              r30 = Reflect.apply(r33, r39, [r38, r37, r36, r35]);
              r1[8] = r17;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r29 = {value: null, done: false};
              r29.value = r30;
              return r29;
            case 1325:
              handler = 2246;
              r29 = r1[5];
              r29 = r29.p;
              r29 = r29[2];
              r29 = Reflect.apply(r29, r26, [r18]);
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r29 = {value: void 0, done: true};
              return r29;
            case 1361:
              handler = 2246;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r29 = {value: void 0, done: true};
              return r29;
            case 1380:
              handler = 2246;
              r29 = r1[4];
              r29 = r29[5];
              r29 = r29.errorMessage;
              r29 = r1[5];
              r30 = r29.p;
              r30 = r30[2];
              r29 = r29.p.p;
              r31 = r29[0];
              r29 = r29[1];
              r29 = r29[7];
              r29 = Reflect.apply(r31, r26, [r29]);
              r29 = r29.t;
              r29 = Reflect.apply(r29, r26, [r19]);
              r29 = Reflect.apply(r30, r26, [r29]);
              r1[7] = r27;
              r29 = r1[4];
              r29 = r29[4];
              if (!r29) { block = 1493; continue; }
              r29 = r1[5];
              r29 = r29.p.p;
              r30 = r29[0];
              r29 = r29[1];
              r29 = r29[9];
              r29 = Reflect.apply(r30, r26, [r29]);
              r29 = r29.traceNativeMediaPicker;
              r29 = Reflect.apply(r29, r26, [r27]);
            case 1493:
              handler = 2246;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r29 = {value: void 0, done: true};
              return r29;
            case 1512:
              handler = 2246;
              r1[7] = r27;
              r29 = r1[4];
              r29 = r29[4];
              if (!r29) { block = 1563; continue; }
              r29 = r1[5];
              r29 = r29.p.p;
              r30 = r29[0];
              r29 = r29[1];
              r29 = r29[9];
              r29 = Reflect.apply(r30, r26, [r29]);
              r29 = r29.traceNativeMediaPicker;
              r29 = Reflect.apply(r29, r26, [r27]);
            case 1563:
              handler = 2246;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r29 = {value: void 0, done: true};
              return r29;
            case 1582:
              handler = 2246;
              r1[7] = r27;
              r29 = r1[4];
              r29 = r29[4];
              if (!r29) { block = 1633; continue; }
              r29 = r1[5];
              r29 = r29.p.p;
              r30 = r29[0];
              r29 = r29[1];
              r29 = r29[9];
              r29 = Reflect.apply(r30, r26, [r29]);
              r29 = r29.traceNativeMediaPicker;
              r29 = Reflect.apply(r29, r26, [r27]);
            case 1633:
              handler = 2246;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r29 = {value: null, done: true};
              r29.value = r0;
              return r29;
            case 1652:
              handler = 2246;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 1661:
              handler = 2246;
              r31 = r1[4];
              r30 = r1[5];
              r29 = r1[6];
              r6 = r29;
              r1[7] = r5;
              r31[9] = r29;
              r29 = r30.p.p;
              r33 = r29[0];
              r32 = r29[1];
              r32 = r32[5];
              r32 = Reflect.apply(r33, r26, [r32]);
              r33 = r32.mediaTraceMark;
              r32 = r31[4];
              r32 = Reflect.apply(r33, r26, [r32, r20]);
              r30 = r30.p;
              r30 = r30[2];
              r33 = r29[0];
              r32 = r29[1];
              r32 = r32[12];
              r32 = Reflect.apply(r33, r26, [r32]);
              r32 = r32.errMsg;
              r31 = r31[9];
              r33 = r29[0];
              r29 = r29[1];
              r29 = r29[7];
              r29 = Reflect.apply(r33, r26, [r29]);
              r29 = r29.t;
              r29 = Reflect.apply(r32, r26, [r31, r29]);
              r29 = Reflect.apply(r30, r26, [r29]);
              r1[7] = r27;
              r29 = r1[4];
              r29 = r29[4];
              if (!r29) { block = 1840; continue; }
              r29 = r1[5];
              r29 = r29.p.p;
              r30 = r29[0];
              r29 = r29[1];
              r29 = r29[9];
              r29 = Reflect.apply(r30, r26, [r29]);
              r29 = r29.traceNativeMediaPicker;
              r29 = Reflect.apply(r29, r26, [r27]);
            case 1840:
              handler = 2246;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r29 = {value: void 0, done: true};
              return r29;
            case 1859:
              handler = 2246;
              r30 = r1[4];
              r29 = r1[6];
              r6 = r29;
              r1[7] = r27;
              r30 = r30[4];
              if (!r30) { block = 1917; continue; }
              r30 = r1[5];
              r30 = r30.p.p;
              r31 = r30[0];
              r30 = r30[1];
              r30 = r30[9];
              r30 = Reflect.apply(r31, r26, [r30]);
              r30 = r30.traceNativeMediaPicker;
              r30 = Reflect.apply(r30, r26, [r27]);
            case 1917:
              handler = 2246;
              throw r29;
            case 1919:
              handler = 2246;
              if (r3 === r5) { block = 2237; continue; }
              if (r3 === r4) { block = 2218; continue; }
              r1[5] = r23;
              r29 = H.scope(r22);
              r1[4] = r29;
              r30 = r1[0];
              r29[0] = r30;
              r29[1] = r26;
              r29[2] = r26;
              r29[3] = r26;
              r29[4] = r26;
              r29[5] = r26;
              r29[6] = r26;
              r29[7] = r26;
              r29[8] = r26;
              r30 = r21[0];
              r30 = Reflect.apply(r30, r26, []);
              if (r30) { block = 2199; continue; }
              r30 = r21[5];
              r30 = r30.current;
              r29[1] = r30;
              r32 = H.globalValue("Math");
              r31 = r32.max;
              r33 = r30.maxImagesPerMessage;
              r30 = r21[1];
              r30 = Reflect.apply(r30, r26, []);
              r30 = r30.length;
              r30 = r33 - r30;
              r30 = Reflect.apply(r31, r32, [r5, r30]);
              r29[2] = r30;
              r30 = [];
              r29[3] = r30;
              r31 = r22[0];
              r30 = r22[1];
              r30 = r30[5];
              r30 = Reflect.apply(r31, r26, [r30]);
              r30 = r30.beginMediaTrace;
              r30 = Reflect.apply(r30, r26, [r24]);
              r29[4] = r30;
              if (!r30) { block = 2135; continue; }
              r32 = r22[0];
              r31 = r22[1];
              r31 = r31[9];
              r31 = Reflect.apply(r32, r26, [r31]);
              r31 = r31.traceNativeMediaPicker;
              r30 = r30.id;
              r30 = Reflect.apply(r31, r26, [r30]);
            case 2135:
              handler = 2246;
              r1[7] = r4;
              r31 = r22[0];
              r30 = r22[1];
              r30 = r30[10];
              r30 = Reflect.apply(r31, r26, [r30]);
              r30 = r30.withImagePickerLock;
              r29 = make38663(r29);
              r30 = Reflect.apply(r30, r26, [r29]);
              r1[8] = r7;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r29 = {value: null, done: false};
              r29.value = r30;
              return r29;
            case 2199:
              handler = 2246;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r29 = {value: void 0, done: true};
              return r29;
            case 2218:
              handler = 2246;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r29 = {value: null, done: true};
              r29.value = r0;
              return r29;
            case 2237:
              handler = 2246;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 2246:
              handler = -1;
              r29 = caught;
              r6 = r29;
              r1[6] = r29;
              r29 = r1[7];
              if (r27 === r29) { block = 2298; continue; }
              if (r5 === r29) { block = 2289; continue; }
              if (r4 === r29) { block = 2280; continue; }
              r1[8] = r28;
              block = 123; continue;
            case 2280:
              handler = -1;
              r1[8] = r4;
              block = 123; continue;
            case 2289:
              handler = -1;
              r1[8] = r5;
              block = 123; continue;
            case 2298:
              handler = -1;
              r2 = r7;
              r1[9] = r7;
              throw r6;
            case 2307:
              handler = -1;
              if (r3 === r5) { block = 2339; continue; }
              if (r3 === r4) { block = 2327; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 2327:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 2339:
              handler = -1;
              throw r0;
            case 2341:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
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

  // F37659
  function make37659(env) {
    return H.capture(function fn37659(arg1, arg2) {
      const value = env[0];
      return arg2 !== value;
    }, env);
  }

  // F37660
  function make37660(env) {
    return H.capture(function fn37660() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[11];
      const value4 = value(value3);
      const get_launchCamera = value4.launchCamera;
      const value5 = {mediaType: "photo", cameraType: "back", includeBase64: false};
      const value6 = value2[6];
      const value7 = value(value6);
      const get_photoPickerCompression = value7.photoPickerCompression;
      const value8 = get_photoPickerCompression();
      H.spread(value5, value8);
      return get_launchCamera(value5);
    }, env);
  }

  // F37661
  function make37661(env) {
    return H.capture(function fn37661(arg1, arg2) {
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
        r0 = void 0;
        H.own(r2, "failed", r0);
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F37662 · ?anon_0_
  function make37662(env) {
    return H.capture(function fn37662(arg1) {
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
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 919; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r18 = r2;
              r7 = 3;
              r5 = 1;
              r17 = 0;
              r16 = void 0;
              r15 = "library";
              r14 = globalThis;
              r13 = env.p;
              r12 = r13.p;
              r11 = "chat.image.tooManyTitle";
              r10 = "chat.image.typeUnsupportedTitle";
              r9 = "";
              r8 = "count";
              if (r18 === r7) { block = 885; continue; }
            case 75:
              handler = 850;
              r2 = r4;
              r1[6] = r4;
              r18 = r1[5];
              if (r17 === r18) { block = 494; continue; }
              if (r5 === r18) { block = 380; continue; }
              if (r3 === r5) { block = 371; continue; }
              if (r3 === r4) { block = 348; continue; }
              r18 = r1[1];
              r18[0] = r0;
              r18 = r18[0];
              r18 = r18.error;
              if (r18) { block = 153; continue; }
              r1[4] = r17;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r18 = {value: true, done: true};
              return r18;
            case 153:
              handler = 850;
              r18 = r1[1];
              r19 = r1[2];
              r19 = r19.p;
              r20 = r19[2];
              r20 = Reflect.apply(r20, r16, [r9]);
              r19 = r19[4];
              r18 = r18[0];
              r18 = r18.reason;
              if (r18 === r8) { block = 255; continue; }
              r20 = r1[1];
              r21 = r1[2];
              r18 = {title: null, message: null};
              r21 = r21.p.p;
              r22 = r21[0];
              r21 = r21[1];
              r21 = r21[7];
              r21 = Reflect.apply(r22, r16, [r21]);
              r21 = r21.t;
              r21 = Reflect.apply(r21, r16, [r10]);
              r18.title = r21;
              r20 = r20[0];
              r20 = r20.error;
              r18.message = r20;
              block = 320; continue;
            case 255:
              handler = 850;
              r21 = r1[1];
              r22 = r1[2];
              r20 = {title: null, message: null};
              r22 = r22.p.p;
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[7];
              r22 = Reflect.apply(r23, r16, [r22]);
              r22 = r22.t;
              r22 = Reflect.apply(r22, r16, [r11]);
              r20.title = r22;
              r21 = r21[0];
              r21 = r21.error;
              r20.message = r21;
              r18 = r20;
            case 320:
              handler = 850;
              r18 = Reflect.apply(r19, r16, [r18]);
              r1[4] = r17;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r18 = {value: false, done: true};
              return r18;
            case 348:
              handler = 850;
              r1[4] = r17;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 371:
              handler = 850;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 380:
              handler = 850;
              r20 = r1[1];
              r18 = r1[2];
              r19 = r1[3];
              r6 = r19;
              r1[4] = r17;
              r20[1] = r19;
              r19 = r18.p;
              r19 = r19[2];
              r18 = r18.p.p;
              r22 = r18[0];
              r21 = r18[1];
              r21 = r21[12];
              r21 = Reflect.apply(r22, r16, [r21]);
              r21 = r21.errMsg;
              r20 = r20[1];
              r22 = r18[0];
              r18 = r18[1];
              r18 = r18[7];
              r18 = Reflect.apply(r22, r16, [r18]);
              r18 = r18.t;
              r18 = Reflect.apply(r21, r16, [r20, r18]);
              r18 = Reflect.apply(r19, r16, [r18]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r18 = {value: false, done: true};
              return r18;
            case 494:
              handler = 850;
              if (r3 === r5) { block = 841; continue; }
              if (r3 === r4) { block = 822; continue; }
              r1[2] = r13;
              r19 = H.scope(null);
              r1[1] = r19;
              r18 = r1[0];
              r19[0] = r16;
              r19 = r12[0];
              r19 = Reflect.apply(r19, r16, []);
              if (r19) { block = 803; continue; }
              r19 = {uri: null, type: null, fileName: null, width: null, height: null};
              r20 = r18.uri;
              r19.uri = r20;
              r20 = r18.mediaType;
              r19.type = r20;
              r20 = r18.name;
              r19.fileName = r20;
              r20 = r18.width;
              r19.width = r20;
              r18 = r18.height;
              r19.height = r18;
              r18 = r13.p.p;
              r21 = r18[0];
              r20 = r18[1];
              r20 = r20[13];
              r20 = Reflect.apply(r21, r16, [r20]);
              r21 = r20.splitPickedMedia;
              r20 = [];
              r20[0] = r19;
              r22 = H.globalValue("Date");
              r19 = r22.now;
              r19 = Reflect.apply(r19, r22, []);
              r19 = Reflect.apply(r21, r16, [r20, r19]);
              r22 = r19.images;
              r19 = r22.length;
              if (r19 === r17) { block = 784; continue; }
              r20 = r18[0];
              r19 = r18[1];
              r19 = r19[5];
              r19 = Reflect.apply(r20, r16, [r19]);
              r19 = r19.beginMediaTrace;
              r24 = Reflect.apply(r19, r16, [r15]);
              r1[4] = r5;
              r20 = r12[6];
              r19 = r12[5];
              r26 = r19.current;
              r23 = r18[0];
              r18 = r18[1];
              r18 = r18[14];
              r18 = Reflect.apply(r23, r16, [r18]);
              r18 = r18.getRawPhotoSend;
              r18 = Reflect.apply(r18, r16, []);
              r25 = r18.library;
              r28 = void 0;
              r27 = r22;
              r19 = Reflect.apply(r20, r28, [r27, r26, r25, r24]);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 784:
              handler = 850;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r18 = {value: false, done: true};
              return r18;
            case 803:
              handler = 850;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r18 = {value: false, done: true};
              return r18;
            case 822:
              handler = 850;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 841:
              handler = 850;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 850:
              handler = -1;
              r18 = caught;
              r6 = r18;
              r1[3] = r18;
              r18 = r1[4];
              if (r17 === r18) { block = 876; continue; }
              r1[5] = r5;
              block = 75; continue;
            case 876:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 885:
              handler = -1;
              if (r3 === r5) { block = 917; continue; }
              if (r3 === r4) { block = 905; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 905:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 917:
              handler = -1;
              throw r0;
            case 919:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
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

  // F38660 · onPlaceholder
  function make38660(env) {
    return H.capture(function onPlaceholder(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const value = env.p.p;
      const value2 = value[0];
      const value3 = value[1];
      const value4 = value3[5];
      const value5 = value2(value4);
      const get_bindMediaTrace = value5.bindMediaTrace;
      const value6 = env[0];
      const value7 = env[2];
      const value8 = H.inc(value7);
      env[2] = value8;
      get_bindMediaTrace(arg1, value6, value8);
      const value9 = value3[5];
      const value10 = value2(value9);
      const get_mediaTraceMark = value10.mediaTraceMark;
      const value11 = env[2];
      get_mediaTraceMark(value6, "draft-insert", value11);
      const get_p = env.p;
      const value12 = get_p[3];
      const value13 = make39108(scope);
      value12(value13);
      return void 0;
    }, env);
  }

  // F38661 · onReplace
  function make38661(env) {
    return H.capture(function onReplace(arg1, arg2) {
      const get_p = env.p;
      const scope = H.scope(get_p);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = env[3];
      const value2 = make39109(scope);
      return value(value2);
    }, env);
  }

  // F38662 · onAbort
  function make38662(env) {
    return H.capture(function onAbort(arg1) {
      const value = env.p.p;
      const scope = H.scope(value);
      scope[0] = arg1;
      const value2 = value[0];
      const value3 = value[1];
      const value4 = value3[5];
      const value5 = value2(value4);
      const get_mediaTraceMark = value5.mediaTraceMark;
      const value6 = env[0];
      const get_length = arg1.length;
      get_mediaTraceMark(value6, "draft-abort", get_length);
      const get_p = env.p;
      const value7 = get_p[3];
      const value8 = make39110(scope);
      value7(value8);
      return void 0;
    }, env);
  }

  // F38663
  function make38663(env) {
    return H.capture(function fn38663() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[11];
      const value4 = value(value3);
      const get_launchImageLibrary = value4.launchImageLibrary;
      const value5 = {mediaType: "mixed", includeBase64: false};
      const value6 = value2[6];
      const value7 = value(value6);
      const get_photoPickerCompression = value7.photoPickerCompression;
      const value8 = get_photoPickerCompression();
      H.spread(value5, value8);
      const value9 = env[2];
      H.own(value5, "selectionLimit", value9);
      return get_launchImageLibrary(value5);
    }, env);
  }

  // F39108
  function make39108(env) {
    return H.capture(function fn39108(arg1) {
      const value = [];
      const value2 = H.append(value, arg1, 0);
      const value3 = env[0];
      H.own(value, value2, value3, true);
      return value;
    }, env);
  }

  // F39109
  function make39109(env) {
    return H.capture(function fn39109(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[6];
      const value4 = value(value3);
      const get_replaceAttachment = value4.replaceAttachment;
      const value5 = env[0];
      const value6 = env[1];
      return get_replaceAttachment(arg1, value5, value6);
    }, env);
  }

  // F39110
  function make39110(env) {
    return H.capture(function fn39110(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[6];
      const value4 = value(value3);
      const get_dropPlaceholders = value4.dropPlaceholders;
      const value5 = env[0];
      return get_dropPlaceholders(arg1, value5);
    }, env);
  }

  return make2574(void 0);
};
