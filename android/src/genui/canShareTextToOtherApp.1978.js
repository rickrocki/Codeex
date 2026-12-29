// Metro 1978 · canShareTextToOtherApp
module.exports = function(H) {
  // F1979
  function make1979(env) {
    return H.capture(function module1978(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[6] = make13861(scope);
      scope[7] = make13865(scope);
      const fn_canShareTextToOtherApp = make13866(scope);
      scope[8] = fn_canShareTextToOtherApp;
      scope[9] = make13868(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.canCaptureView = make13862(scope);
      exports.canShareAnswerCard = make13863(scope);
      exports.canShareTextToOtherApp = fn_canShareTextToOtherApp;
      exports.shareAnswerCard = make13864(scope);
      exports.shareTextToOtherApp = make13867(scope);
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
      const value6 = dependencies[0];
      const imported4 = metroRequire(value6);
      const get_default2 = imported4.default;
      const value7 = dependencies[3];
      const imported5 = metroRequire(value7);
      const value8 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[4] = value8;
      scope[5] = "dsh-share-out";
      return void 0;
    }, env);
  }

  // F13861 · shareDir
  function make13861(env) {
    return H.capture(function shareDir() {
      const value = env[4];
      const get_default = value.default;
      const get_fs = get_default.fs;
      const get_dirs = get_fs.dirs;
      const get_CacheDir = get_dirs.CacheDir;
      const value2 = env[5];
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [get_CacheDir, "/", value2]);
    }, env);
  }

  // F13862 · canCaptureView
  function make13862(env) {
    return H.capture(function canCaptureView() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r1 = r1[3];
      r4 = r1.TurboModuleRegistry;
      r3 = r4.get;
      r2 = "RNViewShot";
      r2 = Reflect.apply(r3, r4, [r2]);
      r0 = null;
      if (!(!(r2 == r0))) {
        r1 = r1.NativeModules;
        r2 = r1.RNViewShot;
      }
      r0 = r2 == r0;
      r1 = void 0;
      if (!(r0)) {
        r1 = r2.captureRef;
      }
      r0 = typeof r1 === "function";
      return r0;
    }, env);
  }

  // F13863 · canShareAnswerCard
  function make13863(env) {
    return H.capture(function canShareAnswerCard() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r4 = r3[3];
      r6 = r4.TurboModuleRegistry;
      r5 = r6.get;
      r2 = "RNViewShot";
      r2 = Reflect.apply(r5, r6, [r2]);
      r0 = null;
      if (!(!(r2 == r0))) {
        r4 = r4.NativeModules;
        r2 = r4.RNViewShot;
      }
      r1 = r2 == r0;
      r0 = void 0;
      r4 = void 0;
      if (!(r1)) {
        r4 = r2.captureRef;
      }
      r2 = typeof r4 === "function";
      if (!(!(typeof r4 === "function"))) {
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[4];
        r3 = Reflect.apply(r4, r0, [r3]);
        r3 = r3.canShareFileToOtherApp;
        r2 = Reflect.apply(r3, r0, []);
      }
      return r2;
    }, env);
  }

  // F13864 · shareAnswerCard
  function make13864(env) {
    return H.capture(function shareAnswerCard(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[7];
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

  // F13865 · _shareAnswerCard
  function make13865(env) {
    return H.capture(function _shareAnswerCard() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24662(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[7] = r2;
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

  // F13866 · canShareTextToOtherApp
  function make13866(env) {
    return H.capture(function canShareTextToOtherApp() {
      var r0, r1, r2;
      r1 = env;
      r1 = r1[3];
      r2 = r1.Share;
      r0 = null;
      r0 = r2 == r0;
      r1 = void 0;
      if (!(r0)) {
        r1 = r2.share;
      }
      r0 = typeof r1 === "function";
      return r0;
    }, env);
  }

  // F13867 · shareTextToOtherApp
  function make13867(env) {
    return H.capture(function shareTextToOtherApp(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[9];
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

  // F13868 · _shareTextToOtherApp
  function make13868(env) {
    return H.capture(function _shareTextToOtherApp() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24663(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[9] = r2;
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

  // F24662
  function make24662(env) {
    return H.capture(function fn24662(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make32854(scope));
    }, env);
  }

  // F24663
  function make24663(env) {
    return H.capture(function fn24663(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make32855(scope));
    }, env);
  }

  // F32854 · ?anon_0_
  function make32854(env) {
    return H.capture(function fn32854(arg1, arg2) {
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
              if (r0 === r4) { block = 1095; continue; }
              r0 = arg2;
              r3 = arg1;
              r18 = r2;
              r7 = 3;
              r17 = 4;
              r16 = 0;
              r15 = void 0;
              r5 = 1;
              r14 = "chat.share.failed";
              r13 = env.p;
              r12 = globalThis;
              r11 = "/";
              r10 = "";
              r9 = 6;
              r8 = 5;
              if (r18 === r7) { block = 1061; continue; }
            case 72:
              handler = 1026;
              r2 = r4;
              r1[7] = r4;
              r18 = r1[6];
              if (r16 === r18) { block = 827; continue; }
              if (r5 === r18) { block = 711; continue; }
              if (r4 === r18) { block = 463; continue; }
              if (r7 === r18) { block = 427; continue; }
              if (r17 === r18) { block = 374; continue; }
              if (r8 === r18) { block = 319; continue; }
              if (r3 === r5) { block = 310; continue; }
              if (r3 === r4) { block = 247; continue; }
              r1[5] = r16;
              r18 = r1[2];
              r19 = r1[3];
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[6];
              r19 = Reflect.apply(r20, r15, [r19]);
              r19 = r19.releaseCapture;
              r18 = r18[1];
              r18 = Reflect.apply(r19, r15, [r18]);
              r18 = r1[2];
              r19 = r1[3];
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[4];
              r19 = Reflect.apply(r20, r15, [r19]);
              r19 = r19.shareFileToOtherApp;
              r18 = r18[3];
              r19 = Reflect.apply(r19, r15, [r18]);
              r1[6] = r8;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 247:
              handler = 1026;
              r1[5] = r16;
              r18 = r1[2];
              r19 = r1[3];
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[6];
              r19 = Reflect.apply(r20, r15, [r19]);
              r19 = r19.releaseCapture;
              r18 = r18[1];
              r18 = Reflect.apply(r19, r15, [r18]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 310:
              handler = 1026;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 319:
              handler = 1026;
              if (r3 === r5) { block = 365; continue; }
              if (r3 === r4) { block = 346; continue; }
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r18 = {value: void 0, done: true};
              return r18;
            case 346:
              handler = 1026;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 365:
              handler = 1026;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 374:
              handler = 1026;
              r19 = r1[2];
              r20 = r1[3];
              r18 = r1[4];
              r6 = r18;
              r1[5] = r16;
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[6];
              r20 = Reflect.apply(r21, r15, [r20]);
              r20 = r20.releaseCapture;
              r19 = r19[1];
              r19 = Reflect.apply(r20, r15, [r19]);
              throw r18;
            case 427:
              handler = 1026;
              if (r3 === r5) { block = 454; continue; }
              if (!(r3 === r4)) { block = 544; continue; }
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 454:
              handler = 1026;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 463:
              handler = 1026;
              if (r3 === r5) { block = 702; continue; }
              if (r3 === r4) { block = 683; continue; }
              if (r0) { block = 544; continue; }
              r18 = r1[2];
              r19 = r1[3];
              r19 = r19[4];
              r19 = r19.default;
              r20 = r19.fs;
              r19 = r20.mkdir;
              r18 = r18[2];
              r19 = Reflect.apply(r19, r20, [r18]);
              r1[6] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 544:
              handler = 1026;
              r19 = r1[2];
              r18 = r1[3];
              r21 = r19[2];
              r20 = r18[0];
              r18 = r18[1];
              r18 = r18[7];
              r18 = Reflect.apply(r20, r15, [r18]);
              r20 = r18.shareCardFileName;
              r18 = r19[0];
              r20 = Reflect.apply(r20, r15, [r18]);
              r18 = H.globalValue("HermesInternal");
              r18 = r18.concat;
              r18 = Reflect.apply(r18, r10, [r21, r11, r20]);
              r19[3] = r18;
              r18 = r1[2];
              r19 = r1[3];
              r1[5] = r5;
              r19 = r19[4];
              r19 = r19.default;
              r21 = r19.fs;
              r20 = r21.cp;
              r19 = r18[1];
              r18 = r18[3];
              r19 = Reflect.apply(r20, r21, [r19, r18]);
              r1[6] = r9;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 683:
              handler = 1026;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 702:
              handler = 1026;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 711:
              handler = 1026;
              if (r3 === r5) { block = 818; continue; }
              if (r3 === r4) { block = 799; continue; }
              r18 = r1[2];
              r19 = r1[3];
              r18[1] = r0;
              r20 = r19[6];
              r20 = Reflect.apply(r20, r15, []);
              r18[2] = r20;
              r19 = r19[4];
              r19 = r19.default;
              r20 = r19.fs;
              r19 = r20.isDir;
              r18 = r18[2];
              r19 = Reflect.apply(r19, r20, [r18]);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 799:
              handler = 1026;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 818:
              handler = 1026;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 827:
              handler = 1026;
              if (r3 === r5) { block = 1017; continue; }
              if (r3 === r4) { block = 998; continue; }
              r1[3] = r13;
              r18 = H.scope(null);
              r1[2] = r18;
              r19 = r1[0];
              r20 = r1[1];
              r18[0] = r20;
              r18[1] = r15;
              r18[2] = r15;
              r18[3] = r15;
              r18 = r13[3];
              r18 = r18.findNodeHandle;
              r20 = Reflect.apply(r18, r15, [r19]);
              r19 = r13[0];
              r18 = r13[1];
              if (r20) { block = 940; continue; }
              r21 = r18[5];
              r21 = Reflect.apply(r19, r15, [r21]);
              r21 = r21.LocalizedError;
              r22 = void 0;
              r26 = r22;
              r25 = r14;
              r21 = Reflect.construct(r21, [r25]);
              r21 = H.isObject(r21) ? r21 : r22;
              throw r21;
            case 940:
              handler = 1026;
              r18 = r18[6];
              r18 = Reflect.apply(r19, r15, [r18]);
              r19 = r18.captureRef;
              r18 = {format: "png", quality: 1, result: "tmpfile", useRenderInContext: false};
              r19 = Reflect.apply(r19, r15, [r20, r18]);
              r1[6] = r5;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 998:
              handler = 1026;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 1017:
              handler = 1026;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 1026:
              handler = -1;
              r18 = caught;
              r6 = r18;
              r1[4] = r18;
              r18 = r1[5];
              if (r16 === r18) { block = 1052; continue; }
              r1[6] = r17;
              block = 72; continue;
            case 1052:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 1061:
              handler = -1;
              if (r3 === r5) { block = 1093; continue; }
              if (r3 === r4) { block = 1081; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1081:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1093:
              handler = -1;
              throw r0;
            case 1095:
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

  // F32855 · ?anon_0_
  function make32855(env) {
    return H.capture(function fn32855(arg1) {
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
              if (r0 === r4) { block = 598; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r16 = r2;
              r7 = 3;
              r5 = 1;
              r15 = 0;
              r14 = void 0;
              r13 = "chat.share.textPanelTitle";
              r12 = "nativeErr.shareOut.unsupported";
              r11 = env.p;
              r10 = "nativeErr.shareOut.openFailed";
              r9 = "E_UNABLE_TO_OPEN_DIALOG";
              r8 = "code";
              if (r16 === r7) { block = 564; continue; }
            case 71:
              handler = 529;
              r2 = r4;
              r1[6] = r4;
              r16 = r1[5];
              if (r15 === r16) { block = 293; continue; }
              if (r5 === r16) { block = 156; continue; }
              if (r3 === r5) { block = 147; continue; }
              if (r3 === r4) { block = 124; continue; }
              r1[4] = r15;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r16 = {value: void 0, done: true};
              return r16;
            case 124:
              handler = 529;
              r1[4] = r15;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 147:
              handler = 529;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 156:
              handler = 529;
              r16 = r1[1];
              r17 = r1[3];
              r6 = r17;
              r1[4] = r15;
              r16[1] = r17;
              r18 = r16[1];
              r17 = void 0;
              if (!r18) { block = 224; continue; }
              r18 = r16[1];
              r17 = void 0;
              if (!(typeof r18 === "object")) { block = 224; continue; }
              r16 = r16[1];
              r16 = r8 in r16;
              r17 = void 0;
              if (!r16) { block = 224; continue; }
              r16 = r1[1];
              r16 = r16[1];
              r17 = r16.code;
            case 224:
              handler = 529;
              r16 = r1[1];
              r16[0] = r17;
              r17 = r16[0];
              if (r17 === r9) { block = 246; continue; }
              r16 = r16[1];
              throw r16;
            case 246:
              handler = 529;
              r16 = r1[2];
              r17 = r16[0];
              r16 = r16[1];
              r16 = r16[5];
              r16 = Reflect.apply(r17, r14, [r16]);
              r16 = r16.LocalizedError;
              r17 = void 0;
              r23 = r17;
              r22 = r10;
              r16 = Reflect.construct(r16, [r22]);
              r16 = H.isObject(r16) ? r16 : r17;
              throw r16;
            case 293:
              handler = 529;
              if (r3 === r5) { block = 520; continue; }
              if (r3 === r4) { block = 501; continue; }
              r1[2] = r11;
              r17 = H.scope(null);
              r1[1] = r17;
              r16 = r1[0];
              r17[0] = r14;
              if (r16) { block = 351; continue; }
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 351:
              handler = 529;
              r17 = r11[8];
              r19 = Reflect.apply(r17, r14, []);
              r18 = r11[0];
              r17 = r11[1];
              if (r19) { block = 405; continue; }
              r19 = r17[5];
              r19 = Reflect.apply(r18, r14, [r19]);
              r19 = r19.LocalizedError;
              r20 = void 0;
              r23 = r20;
              r22 = r12;
              r19 = Reflect.construct(r19, [r22]);
              r19 = H.isObject(r19) ? r19 : r20;
              throw r19;
            case 405:
              handler = 529;
              r17 = r17[8];
              r17 = Reflect.apply(r18, r14, [r17]);
              r17 = r17.t;
              r20 = Reflect.apply(r17, r14, [r13]);
              r1[4] = r5;
              r17 = r11[3];
              r19 = r17.Share;
              r18 = r19.share;
              r17 = {message: null};
              r17.message = r16;
              r16 = {dialogTitle: null, subject: null};
              r16.dialogTitle = r20;
              r16.subject = r20;
              r17 = Reflect.apply(r18, r19, [r17, r16]);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 501:
              handler = 529;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 520:
              handler = 529;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 529:
              handler = -1;
              r16 = caught;
              r6 = r16;
              r1[3] = r16;
              r16 = r1[4];
              if (r15 === r16) { block = 555; continue; }
              r1[5] = r5;
              block = 71; continue;
            case 555:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 564:
              handler = -1;
              if (r3 === r5) { block = 596; continue; }
              if (r3 === r4) { block = 584; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 584:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 596:
              handler = -1;
              throw r0;
            case 598:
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

  return make1979(void 0);
};
