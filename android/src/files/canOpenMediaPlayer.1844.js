// Metro 1844 · canOpenMediaPlayer
module.exports = function(H) {
  // F1845
  function make1845(env) {
    return H.capture(function module1844(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make12835(scope);
      scope[6] = make12836(scope);
      scope[7] = make12837(scope);
      scope[8] = make12838(scope);
      scope[9] = make12842(scope);
      scope[10] = make12843(scope);
      scope[11] = make12844(scope);
      scope[12] = make12846(scope);
      scope[13] = make12848(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.canOpenMediaPlayer = make12839(scope);
      exports.canStreamMediaPlayer = make12840(scope);
      exports.failMediaSource = make12847(scope);
      exports.openMediaPlayer = make12841(scope);
      exports.subscribeMediaStreamEvents = make12849(scope);
      exports.supplyMediaRange = make12845(scope);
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
      const value6 = {media_busy: "nativeErr.media.busy", media_no_activity: "nativeErr.media.noActivity", media_bad_path: "nativeErr.media.badPath", media_unsupported: "nativeErr.media.unsupportedFormat", media_open_failed: "nativeErr.media.openFailed"};
      scope[4] = value6;
      return void 0;
    }, env);
  }

  // F12835 · throwLocalizedNativeError
  function make12835(env) {
    return H.capture(function throwLocalizedNativeError(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = env;
      r4 = arg1;
      r2 = r5[0];
      r1 = r5[1];
      r3 = r1[3];
      r0 = void 0;
      r3 = Reflect.apply(r2, r0, [r3]);
      r3 = r3.nativeErrorCode;
      r6 = Reflect.apply(r3, r0, [r4]);
      r3 = void 0;
      if (!(!(typeof r6 === "string"))) {
        r5 = r5[4];
        r3 = r5[r6];
      }
      if (!(r3)) {
        throw r4;
      }
      r1 = r1[3];
      r1 = Reflect.apply(r2, r0, [r1]);
      r1 = r1.LocalizedError;
      r2 = void 0;
      r8 = r2;
      r7 = r3;
      r1 = Reflect.construct(r1, [r7]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F12836 · playerStrings
  function make12836(env) {
    return H.capture(function playerStrings() {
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

  // F12837 · _playerStrings
  function make12837(env) {
    return H.capture(function _playerStrings() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24031(r4);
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

  // F12838 · mediaNative
  function make12838(env) {
    return H.capture(function mediaNative() {
      const value = env[3];
      const get_NativeModules = value.NativeModules;
      return get_NativeModules.DSHMediaPlayer;
    }, env);
  }

  // F12839 · canOpenMediaPlayer
  function make12839(env) {
    return H.capture(function canOpenMediaPlayer() {
      var r0, r1, r2;
      r1 = env;
      r1 = r1[3];
      r1 = r1.NativeModules;
      r2 = r1.DSHMediaPlayer;
      r0 = null;
      r0 = r2 == r0;
      r1 = void 0;
      if (!(r0)) {
        r1 = r2.open;
      }
      r0 = typeof r1 === "function";
      return r0;
    }, env);
  }

  // F12840 · canStreamMediaPlayer
  function make12840(env) {
    return H.capture(function canStreamMediaPlayer() {
      var r0, r1, r2, r3;
      r1 = env;
      r1 = r1[3];
      r1 = r1.NativeModules;
      r1 = r1.DSHMediaPlayer;
      r0 = null;
      r0 = r1 == r0;
      r2 = void 0;
      if (!(r0)) {
        r2 = r1.open;
      }
      if (!(!(typeof r2 === "function"))) {
        r2 = r1.supplyRange;
        if (!(!(typeof r2 === "function"))) {
          r2 = r1.failSource;
          if (!(!(typeof r2 === "function"))) {
            r1 = r1.addListener;
            r0 = typeof r1 === "function";
            return r0;
          }
          r0 = false;
          return r0;
        }
        r0 = false;
        return r0;
      }
      r0 = false;
      return r0;
    }, env);
  }

  // F12841 · openMediaPlayer
  function make12841(env) {
    return H.capture(function openMediaPlayer(arg1) {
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

  // F12842 · _openMediaPlayer
  function make12842(env) {
    return H.capture(function _openMediaPlayer() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24032(r4);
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

  // F12843 · applyBackgroundAudio
  function make12843(env) {
    return H.capture(function applyBackgroundAudio(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[11];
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

  // F12844 · _applyBackgroundAudio
  function make12844(env) {
    return H.capture(function _applyBackgroundAudio() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24033(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[11] = r2;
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

  // F12845 · supplyMediaRange
  function make12845(env) {
    return H.capture(function supplyMediaRange(arg1, arg2, arg3) {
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

  // F12846 · _supplyMediaRange
  function make12846(env) {
    return H.capture(function _supplyMediaRange() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24034(r4);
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

  // F12847 · failMediaSource
  function make12847(env) {
    return H.capture(function failMediaSource(arg1, arg2) {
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

  // F12848 · _failMediaSource
  function make12848(env) {
    return H.capture(function _failMediaSource() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24035(r4);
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

  // F12849 · subscribeMediaStreamEvents
  function make12849(env) {
    return H.capture(function subscribeMediaStreamEvents(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = H.scope(null);
      r2 = arg1;
      r1[0] = r2;
      r2 = env;
      r2 = r2[3];
      r3 = r2.NativeModules;
      r4 = r3.DSHMediaPlayer;
      if (!(r4)) {
        r0 = void 0;
        r3 = make24036(r0);
        return r3;
      }
      r2 = r2.NativeEventEmitter;
      r3 = void 0;
      r9 = r3;
      r8 = r4;
      r2 = Reflect.construct(r2, [r8]);
      r6 = H.isObject(r2) ? r2 : r3;
      r4 = r6.addListener;
      r3 = "dsh.media.need";
      r2 = make24037(r1);
      r3 = Reflect.apply(r4, r6, [r3, r2]);
      r2 = [];
      r2[0] = r3;
      r5 = r6.addListener;
      r4 = "dsh.media.closed";
      r3 = make24038(r1);
      r3 = Reflect.apply(r5, r6, [r4, r3]);
      r2[1] = r3;
      r1[1] = r2;
      r1 = make24039(r1);
      return r1;
    }, env);
  }

  // F24031
  function make24031(env) {
    return H.capture(function fn24031() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[2] = 0;
      return H.generator(make32477(scope));
    }, env);
  }

  // F24032
  function make24032(env) {
    return H.capture(function fn24032(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[8] = 0;
      scope[9] = 0;
      scope[6] = 0;
      return H.generator(make32478(scope));
    }, env);
  }

  // F24033
  function make24033(env) {
    return H.capture(function fn24033(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      scope[4] = 0;
      return H.generator(make32479(scope));
    }, env);
  }

  // F24034
  function make24034(env) {
    return H.capture(function fn24034(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[4] = 0;
      scope[3] = 0;
      scope[6] = 0;
      return H.generator(make32480(scope));
    }, env);
  }

  // F24035
  function make24035(env) {
    return H.capture(function fn24035(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[3] = 0;
      scope[2] = 0;
      scope[5] = 0;
      return H.generator(make32481(scope));
    }, env);
  }

  // F24036
  function make24036(env) {
    return H.capture(function fn24036() {
      return void 0;
    }, env);
  }

  // F24037
  function make24037(env) {
    return H.capture(function fn24037(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r9 = arg1;
      r1 = null;
      r2 = r9 == r1;
      r0 = void 0;
      r3 = void 0;
      if (!(r2)) {
        r3 = r9.path;
      }
      r4 = "";
      r8 = r4;
      if (!(!(typeof r3 === "string"))) {
        r8 = r9.path;
      }
      r3 = globalThis;
      r6 = H.globalValue("Number");
      r2 = r9 == r1;
      r5 = void 0;
      if (!(r2)) {
        r5 = r9.start;
      }
      r7 = Reflect.apply(r6, r0, [r5]);
      r6 = H.globalValue("Number");
      r1 = r9 == r1;
      r5 = void 0;
      if (!(r1)) {
        r5 = r9.end;
      }
      r6 = Reflect.apply(r6, r0, [r5]);
      if (!(r8 === r4)) {
        r5 = H.globalValue("Number");
        r4 = r5.isFinite;
        r4 = Reflect.apply(r4, r5, [r7]);
        if (r4) {
          r4 = H.globalValue("Number");
          r3 = r4.isFinite;
          r3 = Reflect.apply(r3, r4, [r6]);
          if (r3) {
            if (!(r6 <= r7)) {
              r3 = env;
              r5 = r3[0];
              r4 = r5.onNeed;
              r3 = {path: null, start: null, end: null};
              r3.path = r8;
              r3.start = r7;
              r3.end = r6;
              r3 = Reflect.apply(r4, r5, [r3]);
              return r0;
            }
          }
        }
      }
      return r0;
    }, env);
  }

  // F24038
  function make24038(env) {
    return H.capture(function fn24038(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arg1;
      r0 = null;
      r2 = r3 == r0;
      r1 = void 0;
      r4 = void 0;
      if (!(r2)) {
        r4 = r3.path;
      }
      r5 = "";
      if (!(!(typeof r4 === "string"))) {
        r5 = r3.path;
      }
      r3 = env;
      r4 = r3[0];
      r3 = r4.onClosed;
      if (!(r3 == r0)) {
        r3 = Reflect.apply(r3, r4, [r5]);
      }
      return r1;
    }, env);
  }

  // F24039
  function make24039(env) {
    return H.capture(function fn24039() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = void 0;
              r3 = void 0;
              r1 = env;
              r4 = r1[1];
              r1 = r4;
              r2 = H.begin(r1);
            case 17:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r4 = step.value; } else { r2 = r4 = void 0; };
              r5 = r2;
              if (r5 === r0) { block = 60; continue; }
              handler = 53;
              r3 = r4;
              handler = 49;
              r5 = r3;
              r4 = r5.remove;
              r4 = Reflect.apply(r4, r5, []);
              block = 51; continue;
            case 49:
              handler = 53;
              r4 = caught;
            case 51:
              handler = 53;
              block = 17; continue;
            case 53:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 60:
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

  // F32477 · ?anon_0_
  function make32477(env) {
    return H.capture(function fn32477() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[2];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 399; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 362; continue; }
              handler = 351;
              r2 = r4;
              r1[2] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 233; continue; }
              r5 = 1;
              if (r3 === r5) { block = 224; continue; }
              if (r3 === r4) { block = 205; continue; }
              r5 = r1[0];
              r7 = r0.t;
              r5[0] = r7;
              r7 = {close: null, failed: null, retry: null, loading: null, unsupported: null};
              r10 = r5[0];
              r8 = "fileViewer.close";
              r9 = void 0;
              r8 = Reflect.apply(r10, r9, [r8]);
              r7.close = r8;
              r10 = r5[0];
              r8 = "fileViewer.mediaFailed";
              r8 = Reflect.apply(r10, r9, [r8]);
              r7.failed = r8;
              r10 = r5[0];
              r8 = "fileViewer.retry";
              r8 = Reflect.apply(r10, r9, [r8]);
              r7.retry = r8;
              r10 = r5[0];
              r8 = "fileViewer.preparing";
              r8 = Reflect.apply(r10, r9, [r8]);
              r7.loading = r8;
              r8 = r5[0];
              r5 = "fileViewer.unsupportedFormat";
              r5 = Reflect.apply(r8, r9, [r5]);
              r7.unsupported = r5;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 205:
              handler = 351;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 224:
              handler = 351;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 233:
              handler = 351;
              r5 = 1;
              if (r3 === r5) { block = 342; continue; }
              if (r3 === r4) { block = 323; continue; }
              r7 = env.p;
              r8 = H.scope(null);
              r1[0] = r8;
              r10 = void 0;
              r8[0] = r10;
              r9 = r7[0];
              r7 = r7[1];
              r8 = r7[5];
              r9 = Reflect.apply(r9, r10, [r8]);
              r8 = r7[4];
              r7 = r7.paths;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[1] = r5;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 323:
              handler = 351;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 342:
              handler = 351;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 351:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 362:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 397; continue; }
              if (r3 === r4) { block = 385; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 385:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 397:
              handler = -1;
              throw r0;
            case 399:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
              r12 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r12);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32478 · ?anon_0_
  function make32478(env) {
    return H.capture(function fn32478(arg1) {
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
              r0 = r1[9];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1034; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r14 = r2;
              r7 = 3;
              r13 = 0;
              r12 = void 0;
              r11 = "nativeErr.media.unsupported";
              r5 = 1;
              r10 = env.p;
              r9 = null;
              r8 = 4;
              if (r14 === r7) { block = 1000; continue; }
            case 58:
              handler = 965;
              r2 = r4;
              r1[9] = r4;
              r14 = r1[8];
              if (r13 === r14) { block = 733; continue; }
              if (r5 === r14) { block = 482; continue; }
              if (r4 === r14) { block = 458; continue; }
              if (r7 === r14) { block = 157; continue; }
              if (r3 === r5) { block = 148; continue; }
              if (r3 === r4) { block = 125; continue; }
              r1[6] = r13;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 125:
              handler = 965;
              r1[6] = r13;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 148:
              handler = 965;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 157:
              handler = 965;
              if (r3 === r5) { block = 449; continue; }
              if (r3 === r4) { block = 426; continue; }
              r16 = r1[1];
              r14 = r1[4];
              r15 = r1[5];
              H.own(r16, "strings", r0);
              r17 = r15[0];
              r15 = r15[1];
              r15 = r15[7];
              r15 = Reflect.apply(r17, r12, [r15]);
              r15 = r15.colors;
              r15 = r15.primary;
              H.own(r16, "accent", r15);
              r14 = r14[0];
              r14 = r14.stream;
              if (r14 === r12) { block = 264; continue; }
              r14 = r1[4];
              r16 = {stream: null};
              r14 = r14[0];
              r14 = r14.stream;
              r16.stream = r14;
              block = 266; continue;
            case 264:
              handler = 965;
              r16 = {};
            case 266:
              handler = 965;
              r20 = r1[1];
              r14 = r1[4];
              r19 = r16;
              r15 = H.spread(r20, r19);
              r14 = r14[3];
              if (r14 === r12) { block = 309; continue; }
              r14 = r1[4];
              r16 = {captions: null};
              r14 = r14[3];
              r16.captions = r14;
              block = 311; continue;
            case 309:
              handler = 965;
              r16 = {};
            case 311:
              handler = 965;
              r20 = r1[1];
              r14 = r1[4];
              r19 = r16;
              r15 = H.spread(r20, r19);
              r14 = r14[4];
              if (r14 === r12) { block = 354; continue; }
              r14 = r1[4];
              r18 = {startMs: null};
              r14 = r14[4];
              r18.startMs = r14;
              block = 356; continue;
            case 354:
              handler = 965;
              r18 = {};
            case 356:
              handler = 965;
              r16 = r1[1];
              r15 = r1[2];
              r14 = r1[3];
              r17 = r1[4];
              r20 = r16;
              r19 = r18;
              r18 = H.spread(r20, r19);
              r17 = r17[2];
              H.own(r16, "backgroundAudio", r17);
              r15 = Reflect.apply(r15, r14, [r16]);
              r1[8] = r8;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 426:
              handler = 965;
              r1[6] = r13;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 449:
              handler = 965;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 458:
              handler = 965;
              r14 = r1[5];
              r15 = r1[7];
              r6 = r15;
              r1[6] = r13;
              r14 = r14[5];
              r14 = Reflect.apply(r14, r12, [r15]);
            case 482:
              handler = 965;
              if (r3 === r5) { block = 724; continue; }
              if (r3 === r4) { block = 705; continue; }
              r15 = r1[4];
              r14 = r1[5];
              r17 = r14[0];
              r16 = r14[1];
              r16 = r16[6];
              r16 = Reflect.apply(r17, r12, [r16]);
              r17 = r16.captionTrackPayload;
              r16 = r15[0];
              r16 = r16.captions;
              r16 = Reflect.apply(r17, r12, [r16]);
              r15[3] = r16;
              r16 = r14[0];
              r14 = r14[1];
              r14 = r14[6];
              r14 = Reflect.apply(r16, r12, [r14]);
              r16 = r14.resolveStartMs;
              r14 = r15[0];
              r14 = r14.startMs;
              r14 = Reflect.apply(r16, r12, [r14]);
              r15[4] = r14;
              r15 = r1[4];
              r14 = r1[5];
              r1[6] = r5;
              r16 = r15[1];
              r1[3] = r16;
              r16 = r16.open;
              r1[2] = r16;
              r16 = {};
              r1[1] = r16;
              r17 = r15[0];
              r17 = r17.uri;
              H.own(r16, "uri", r17);
              r17 = r15[0];
              r17 = r17.video;
              H.own(r16, "video", r17);
              r15 = r15[0];
              r15 = r15.title;
              H.own(r16, "title", r15);
              r14 = r14[6];
              r15 = Reflect.apply(r14, r12, []);
              r1[8] = r7;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 705:
              handler = 965;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 724:
              handler = 965;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 733:
              handler = 965;
              if (r3 === r5) { block = 956; continue; }
              if (r3 === r4) { block = 937; continue; }
              r1[5] = r10;
              r14 = H.scope(null);
              r1[4] = r14;
              r15 = r1[0];
              r14[0] = r15;
              r14[1] = r12;
              r14[2] = r12;
              r14[3] = r12;
              r14[4] = r12;
              r16 = r10[8];
              r17 = Reflect.apply(r16, r12, []);
              r14[1] = r17;
              r18 = r17 == r9;
              r16 = void 0;
              if (r18) { block = 812; continue; }
              r16 = r17.open;
            case 812:
              handler = 965;
              if (!(typeof r16 === "function")) { block = 894; continue; }
              r17 = r10[0];
              r16 = r10[1];
              r16 = r16[6];
              r16 = Reflect.apply(r17, r12, [r16]);
              r16 = r16.backgroundAudioFor;
              r15 = r15.video;
              r15 = Reflect.apply(r16, r12, [r15]);
              r14[2] = r15;
              r14 = r10[10];
              r15 = Reflect.apply(r14, r12, [r15]);
              r1[8] = r5;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 894:
              handler = 965;
              r15 = r10[0];
              r14 = r10[1];
              r14 = r14[3];
              r14 = Reflect.apply(r15, r12, [r14]);
              r14 = r14.LocalizedError;
              r15 = void 0;
              r21 = r15;
              r20 = r11;
              r14 = Reflect.construct(r14, [r20]);
              r14 = H.isObject(r14) ? r14 : r15;
              throw r14;
            case 937:
              handler = 965;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 956:
              handler = 965;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 965:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[7] = r14;
              r14 = r1[6];
              if (r13 === r14) { block = 991; continue; }
              r1[8] = r4;
              block = 58; continue;
            case 991:
              handler = -1;
              r2 = r7;
              r1[9] = r7;
              throw r6;
            case 1000:
              handler = -1;
              if (r3 === r5) { block = 1032; continue; }
              if (r3 === r4) { block = 1020; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1020:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1032:
              handler = -1;
              throw r0;
            case 1034:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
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

  // F32479 · ?anon_0_
  function make32479(env) {
    return H.capture(function fn32479(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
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
              if (r0 === r4) { block = 370; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r12 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = env.p;
              r9 = void 0;
              r8 = null;
              if (r12 === r7) { block = 336; continue; }
            case 51:
              handler = 301;
              r2 = r4;
              r1[1] = r4;
              r12 = r1[2];
              if (r11 === r12) { block = 156; continue; }
              if (r5 === r12) { block = 129; continue; }
              if (r3 === r5) { block = 120; continue; }
              if (r3 === r4) { block = 97; continue; }
              r1[4] = r11;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r12 = {value: true, done: true};
              return r12;
            case 97:
              handler = 301;
              r1[4] = r11;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 120:
              handler = 301;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 129:
              handler = 301;
              r6 = r1[3];
              r1[4] = r11;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r12 = {value: false, done: true};
              return r12;
            case 156:
              handler = 301;
              if (r3 === r5) { block = 292; continue; }
              if (r3 === r4) { block = 273; continue; }
              r15 = r1[0];
              r12 = r10[8];
              r14 = Reflect.apply(r12, r9, []);
              r13 = r14 == r8;
              r12 = void 0;
              if (r13) { block = 194; continue; }
              r12 = r14.setBackgroundAudio;
            case 194:
              handler = 301;
              if (!(typeof r12 === "function")) { block = 254; continue; }
              r1[4] = r5;
              r13 = r14.setBackgroundAudio;
              r12 = {enabled: null};
              r12.enabled = r15;
              r13 = Reflect.apply(r13, r14, [r12]);
              r1[2] = r4;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r12 = {value: null, done: false};
              r12.value = r13;
              return r12;
            case 254:
              handler = 301;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r12 = {value: false, done: true};
              return r12;
            case 273:
              handler = 301;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 292:
              handler = 301;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 301:
              handler = -1;
              r12 = caught;
              r6 = r12;
              r1[3] = r12;
              r12 = r1[4];
              if (r11 === r12) { block = 327; continue; }
              r1[2] = r5;
              block = 51; continue;
            case 327:
              handler = -1;
              r2 = r7;
              r1[1] = r7;
              throw r6;
            case 336:
              handler = -1;
              if (r3 === r5) { block = 368; continue; }
              if (r3 === r4) { block = 356; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 356:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 368:
              handler = -1;
              throw r0;
            case 370:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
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

  // F32480 · ?anon_0_
  function make32480(env) {
    return H.capture(function fn32480(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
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
              if (r0 === r4) { block = 393; continue; }
              r0 = arg2;
              r3 = arg1;
              r12 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = env.p;
              r9 = void 0;
              r8 = null;
              if (r12 === r7) { block = 359; continue; }
            case 51:
              handler = 324;
              r2 = r4;
              r1[3] = r4;
              r12 = r1[4];
              if (r11 === r12) { block = 156; continue; }
              if (r5 === r12) { block = 129; continue; }
              if (r3 === r5) { block = 120; continue; }
              if (r3 === r4) { block = 97; continue; }
              r1[6] = r11;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r12 = {value: true, done: true};
              return r12;
            case 97:
              handler = 324;
              r1[6] = r11;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 120:
              handler = 324;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 129:
              handler = 324;
              r6 = r1[5];
              r1[6] = r11;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r12 = {value: false, done: true};
              return r12;
            case 156:
              handler = 324;
              if (r3 === r5) { block = 315; continue; }
              if (r3 === r4) { block = 296; continue; }
              r17 = r1[0];
              r16 = r1[1];
              r15 = r1[2];
              r12 = r10[8];
              r14 = Reflect.apply(r12, r9, []);
              r13 = r14 == r8;
              r12 = void 0;
              if (r13) { block = 205; continue; }
              r12 = r14.supplyRange;
            case 205:
              handler = 324;
              if (!(typeof r12 === "function")) { block = 277; continue; }
              r1[6] = r5;
              r13 = r14.supplyRange;
              r12 = {path: null, start: null, end: null};
              r12.path = r17;
              r12.start = r16;
              r12.end = r15;
              r13 = Reflect.apply(r13, r14, [r12]);
              r1[4] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r12 = {value: null, done: false};
              r12.value = r13;
              return r12;
            case 277:
              handler = 324;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r12 = {value: false, done: true};
              return r12;
            case 296:
              handler = 324;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 315:
              handler = 324;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 324:
              handler = -1;
              r12 = caught;
              r6 = r12;
              r1[5] = r12;
              r12 = r1[6];
              if (r11 === r12) { block = 350; continue; }
              r1[4] = r5;
              block = 51; continue;
            case 350:
              handler = -1;
              r2 = r7;
              r1[3] = r7;
              throw r6;
            case 359:
              handler = -1;
              if (r3 === r5) { block = 391; continue; }
              if (r3 === r4) { block = 379; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 379:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 391:
              handler = -1;
              throw r0;
            case 393:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r18 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r18);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32481 · ?anon_0_
  function make32481(env) {
    return H.capture(function fn32481(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[2];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 378; continue; }
              r0 = arg2;
              r3 = arg1;
              r12 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = env.p;
              r9 = void 0;
              r8 = null;
              if (r12 === r7) { block = 344; continue; }
            case 51:
              handler = 309;
              r2 = r4;
              r1[2] = r4;
              r12 = r1[3];
              if (r11 === r12) { block = 156; continue; }
              if (r5 === r12) { block = 129; continue; }
              if (r3 === r5) { block = 120; continue; }
              if (r3 === r4) { block = 97; continue; }
              r1[5] = r11;
              r2 = r7;
              r1[2] = r7;
              handler = -1;
              r12 = {value: true, done: true};
              return r12;
            case 97:
              handler = 309;
              r1[5] = r11;
              r2 = r7;
              r1[2] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 120:
              handler = 309;
              r2 = r7;
              r1[2] = r7;
              throw r0;
            case 129:
              handler = 309;
              r6 = r1[4];
              r1[5] = r11;
              r2 = r7;
              r1[2] = r7;
              handler = -1;
              r12 = {value: false, done: true};
              return r12;
            case 156:
              handler = 309;
              if (r3 === r5) { block = 300; continue; }
              if (r3 === r4) { block = 281; continue; }
              r16 = r1[0];
              r15 = r1[1];
              r12 = r10[8];
              r14 = Reflect.apply(r12, r9, []);
              r13 = r14 == r8;
              r12 = void 0;
              if (r13) { block = 198; continue; }
              r12 = r14.failSource;
            case 198:
              handler = 309;
              if (!(typeof r12 === "function")) { block = 262; continue; }
              r1[5] = r5;
              r13 = r14.failSource;
              r12 = {path: null, code: null};
              r12.path = r16;
              r12.code = r15;
              r13 = Reflect.apply(r13, r14, [r12]);
              r1[3] = r4;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r12 = {value: null, done: false};
              r12.value = r13;
              return r12;
            case 262:
              handler = 309;
              r2 = r7;
              r1[2] = r7;
              handler = -1;
              r12 = {value: false, done: true};
              return r12;
            case 281:
              handler = 309;
              r2 = r7;
              r1[2] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 300:
              handler = 309;
              r2 = r7;
              r1[2] = r7;
              throw r0;
            case 309:
              handler = -1;
              r12 = caught;
              r6 = r12;
              r1[4] = r12;
              r12 = r1[5];
              if (r11 === r12) { block = 335; continue; }
              r1[3] = r5;
              block = 51; continue;
            case 335:
              handler = -1;
              r2 = r7;
              r1[2] = r7;
              throw r6;
            case 344:
              handler = -1;
              if (r3 === r5) { block = 376; continue; }
              if (r3 === r4) { block = 364; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 364:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 376:
              handler = -1;
              throw r0;
            case 378:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
              r17 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r17);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make1845(void 0);
};
