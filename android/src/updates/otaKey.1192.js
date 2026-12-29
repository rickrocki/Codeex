// Metro 1192 · otaKey
module.exports = function(H) {
  // F1193
  function make1193(env) {
    return H.capture(function module1192(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make9007(scope);
      const fn_otaKey = make9008(void 0);
      scope[9] = fn_otaKey;
      scope[10] = make9009(scope);
      scope[11] = make9011(scope);
      scope[12] = make9012(scope);
      const fn_isOtaStaged = make9013(scope);
      scope[13] = fn_isOtaStaged;
      scope[14] = make9014(scope);
      scope[15] = make9016(scope);
      scope[16] = make9018(scope);
      scope[17] = make9019(scope);
      scope[18] = make9020(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.OTA_PROGRESS_INTERVAL_MS = void 0;
      exports.ensureDownloaded = make9017(scope);
      exports.getOtaDownloadState = make9010(scope);
      exports.isOtaStaged = fn_isOtaStaged;
      exports.otaKey = fn_otaKey;
      exports.stagedUpdateInfo = make9015(scope);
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
      exports.OTA_PROGRESS_INTERVAL_MS = 120;
      scope[4] = 120;
      scope[6] = null;
      scope[7] = "idle";
      scope[8] = "";
      return void 0;
    }, env);
  }

  // F9007 · sinkFor
  function make9007(env) {
    return H.capture(function sinkFor(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_createProgressThrottle = value4.createProgressThrottle;
      const value5 = {intervalMs: null};
      const value6 = env[4];
      value5.intervalMs = value6;
      const value7 = make21730(scope);
      const value8 = get_createProgressThrottle(value7, value5);
      scope[1] = value8;
      const value9 = {push: null, flush: null, cancel: null};
      value9.push = make21731(scope);
      value9.flush = make21732(scope);
      value9.cancel = make21733(scope);
      return value9;
    }, env);
  }

  // F9008 · otaKey
  function make9008(env) {
    return H.capture(function otaKey(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = arg1;
      r4 = r0.buildNumber;
      r1 = r0.checksumSha256;
      if (!(r1)) {
        r1 = "";
      }
      r0 = r1.toLowerCase;
      r3 = Reflect.apply(r0, r1, []);
      r0 = globalThis;
      r0 = H.globalValue("HermesInternal");
      r2 = r0.concat;
      r1 = ":";
      r0 = "";
      r0 = Reflect.apply(r2, r0, [r4, r1, r3]);
      return r0;
    }, env);
  }

  // F9009 · setState
  function make9009(env) {
    return H.capture(function setState(arg1, arg2) {
      env[7] = arg1;
      env[8] = arg2;
      return void 0;
    }, env);
  }

  // F9010 · getOtaDownloadState
  function make9010(env) {
    return H.capture(function getOtaDownloadState(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r1 = env;
      r0 = arg1;
      r3 = r1[8];
      r6 = r0.buildNumber;
      r2 = r0.checksumSha256;
      if (!(r2)) {
        r2 = "";
      }
      r0 = r2.toLowerCase;
      r5 = Reflect.apply(r0, r2, []);
      r0 = globalThis;
      r0 = H.globalValue("HermesInternal");
      r4 = r0.concat;
      r2 = ":";
      r0 = "";
      r2 = Reflect.apply(r4, r0, [r6, r2, r5]);
      r0 = "idle";
      if (!(!(r3 === r2))) {
        r0 = r1[7];
      }
      return r0;
    }, env);
  }

  // F9011 · readStagedMarker
  function make9011(env) {
    return H.capture(function readStagedMarker() {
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

  // F9012 · _readStagedMarker
  function make9012(env) {
    return H.capture(function _readStagedMarker() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21734(r4);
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

  // F9013 · isOtaStaged
  function make9013(env) {
    return H.capture(function isOtaStaged(arg1) {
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

  // F9014 · _isOtaStaged
  function make9014(env) {
    return H.capture(function _isOtaStaged() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21735(r4);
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

  // F9015 · stagedUpdateInfo
  function make9015(env) {
    return H.capture(function stagedUpdateInfo() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[15];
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

  // F9016 · _stagedUpdateInfo
  function make9016(env) {
    return H.capture(function _stagedUpdateInfo() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21736(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[15] = r2;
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

  // F9017 · ensureDownloaded
  function make9017(env) {
    return H.capture(function ensureDownloaded(arg1, arg2) {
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

  // F9018 · _ensureDownloaded
  function make9018(env) {
    return H.capture(function _ensureDownloaded() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21737(r4);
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

  // F9019 · followInflight
  function make9019(env) {
    return H.capture(function followInflight(arg1, arg2, arg3) {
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

  // F9020 · _followInflight
  function make9020(env) {
    return H.capture(function _followInflight() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21738(r4);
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

  // F21730
  function make21730(env) {
    return H.capture(function fn21730(arg1, arg2, arg3) {
      const value = env[0];
      return value(arg1, arg2, arg3);
    }, env);
  }

  // F21731 · push
  function make21731(env) {
    return H.capture(function push(arg1, arg2, arg3) {
      const value = env[1];
      const get_push = value.push;
      return Reflect.apply(get_push, value, [arg1, arg2, arg3]);
    }, env);
  }

  // F21732 · flush
  function make21732(env) {
    return H.capture(function flush() {
      const value = env[1];
      const get_flush = value.flush;
      return Reflect.apply(get_flush, value, []);
    }, env);
  }

  // F21733 · cancel
  function make21733(env) {
    return H.capture(function cancel() {
      const value = env[1];
      const get_cancel = value.cancel;
      return Reflect.apply(get_cancel, value, []);
    }, env);
  }

  // F21734
  function make21734(env) {
    return H.capture(function fn21734() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      scope[2] = 0;
      return H.generator(make31275(scope));
    }, env);
  }

  // F21735
  function make21735(env) {
    return H.capture(function fn21735(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make31276(scope));
    }, env);
  }

  // F21736
  function make21736(env) {
    return H.capture(function fn21736() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[2] = 0;
      return H.generator(make31277(scope));
    }, env);
  }

  // F21737
  function make21737(env) {
    return H.capture(function fn21737(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = arguments[2];
      scope[2] = value;
      scope[5] = 0;
      scope[6] = 0;
      const value2 = H.generator(make31278(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F21738
  function make21738(env) {
    return H.capture(function fn21738(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[4] = 0;
      scope[7] = 0;
      scope[6] = 0;
      return H.generator(make31279(scope));
    }, env);
  }

  // F31275 · ?anon_0_
  function make31275(env) {
    return H.capture(function fn31275() {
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
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 885; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r16 = 0;
              r15 = env.p;
              r14 = void 0;
              r13 = globalThis;
              r12 = "/current/current.json";
              r11 = "";
              r10 = "utf8";
              r9 = true;
              if (r6 === r7) { block = 851; continue; }
            case 69:
              handler = 823;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[3];
              if (r16 === r6) { block = 654; continue; }
              if (r5 === r6) { block = 635; continue; }
              if (r3 === r5) { block = 626; continue; }
              if (r3 === r4) { block = 603; continue; }
              r6 = r1[0];
              r6[0] = r0;
              r19 = H.globalValue("JSON");
              r18 = r19.parse;
              r17 = r6[0];
              r17 = Reflect.apply(r18, r19, [r17]);
              r6[1] = r17;
              r6 = r6[1];
              if (!r6) { block = 584; continue; }
              r6 = r1[0];
              r17 = r6[1];
              if (!(typeof r17 === "object")) { block = 584; continue; }
              r6 = r6[1];
              r6 = r6.buildNumber;
              r17 = r11;
              if (!(typeof r6 === "string")) { block = 201; continue; }
              r6 = r1[0];
              r6 = r6[1];
              r17 = r6.buildNumber;
            case 201:
              handler = 823;
              r6 = r1[0];
              r6[2] = r17;
              r6 = r6[1];
              r6 = r6.sha256;
              r17 = r11;
              if (!(typeof r6 === "string")) { block = 253; continue; }
              r6 = r1[0];
              r6 = r6[1];
              r18 = r6.sha256;
              r6 = r18.toLowerCase;
              r17 = Reflect.apply(r6, r18, []);
            case 253:
              handler = 823;
              r6 = r1[0];
              r6[3] = r17;
              r17 = r6[2];
              if (r17 === r11) { block = 565; continue; }
              r18 = new RegExp("^[a-f0-9]{64}$", "");
              r17 = r18.test;
              r6 = r6[3];
              r6 = Reflect.apply(r17, r18, [r6]);
              if (!r6) { block = 565; continue; }
              r6 = r1[0];
              r6 = r6[1];
              r6 = r6.version;
              r18 = r11;
              if (!(typeof r6 === "string")) { block = 343; continue; }
              r6 = r1[0];
              r6 = r6[1];
              r18 = r6.version;
            case 343:
              handler = 823;
              r17 = {version: null, buildNumber: null, sha256: null, otaId: null, releaseNotes: null, activated: null};
              r6 = r1[0];
              r17.version = r18;
              r18 = r6[2];
              r17.buildNumber = r18;
              r18 = r6[3];
              r17.sha256 = r18;
              r6 = r6[1];
              r6 = r6.otaId;
              r19 = null;
              if (!(typeof r6 === "number")) { block = 470; continue; }
              r6 = r1[0];
              r20 = H.globalValue("Number");
              r18 = r20.isSafeInteger;
              r6 = r6[1];
              r6 = r6.otaId;
              r6 = Reflect.apply(r18, r20, [r6]);
              r19 = null;
              if (!r6) { block = 470; continue; }
              r6 = r1[0];
              r6 = r6[1];
              r6 = r6.otaId;
              r6 = r6 > r16;
              r19 = null;
              if (!r6) { block = 470; continue; }
              r6 = r1[0];
              r6 = r6[1];
              r19 = r6.otaId;
            case 470:
              handler = 823;
              r6 = r1[0];
              r18 = r1[1];
              r17.otaId = r19;
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[5];
              r18 = Reflect.apply(r19, r14, [r18]);
              r19 = r18.toReleaseNotes;
              r18 = r6[1];
              r18 = r18.releaseNotes;
              r18 = Reflect.apply(r19, r14, [r18]);
              r17.releaseNotes = r18;
              r6 = r6[1];
              r6 = r6.activated;
              r6 = r6 === r9;
              r17.activated = r6;
              r1[2] = r16;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r17;
              return r6;
            case 565:
              handler = 823;
              r1[2] = r16;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 584:
              handler = 823;
              r1[2] = r16;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 603:
              handler = 823;
              r1[2] = r16;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 626:
              handler = 823;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 635:
              handler = 823;
              r1[2] = r16;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 654:
              handler = 823;
              if (r3 === r5) { block = 814; continue; }
              if (r3 === r4) { block = 795; continue; }
              r1[1] = r15;
              r6 = H.scope(null);
              r1[0] = r6;
              r6[0] = r14;
              r6[1] = r14;
              r6[2] = r14;
              r6[3] = r14;
              r1[2] = r5;
              r6 = r15[3];
              r6 = r6.default;
              r18 = r6.fs;
              r17 = r18.readFile;
              r19 = r15[0];
              r6 = r15[1];
              r6 = r6[4];
              r6 = Reflect.apply(r19, r14, [r6]);
              r19 = r6.OTA_ROOT;
              r6 = H.globalValue("HermesInternal");
              r6 = r6.concat;
              r6 = Reflect.apply(r6, r11, [r19, r12]);
              r17 = Reflect.apply(r17, r18, [r6, r10]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r17;
              return r6;
            case 795:
              handler = 823;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 814:
              handler = 823;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 823:
              handler = -1;
              r6 = caught;
              r17 = r1[2];
              if (r16 === r17) { block = 842; continue; }
              r1[3] = r5;
              block = 69; continue;
            case 842:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 851:
              handler = -1;
              if (r3 === r5) { block = 883; continue; }
              if (r3 === r4) { block = 871; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 871:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 883:
              handler = -1;
              throw r0;
            case 885:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F31276 · ?anon_0_
  function make31276(env) {
    return H.capture(function fn31276(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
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
              if (r0 === r4) { block = 394; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 357; continue; }
              handler = 346;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 245; continue; }
              r5 = 1;
              if (r3 === r5) { block = 236; continue; }
              if (r3 === r4) { block = 217; continue; }
              r5 = r1[1];
              r5[1] = r0;
              r7 = r5[1];
              if (!r7) { block = 198; continue; }
              r5 = r5[1];
              r5 = r5.activated;
              if (r5) { block = 198; continue; }
              r5 = r1[1];
              r7 = r5[1];
              r7 = r7.buildNumber;
              r5 = r5[0];
              r5 = r5.buildNumber;
              r7 = r7 === r5;
              if (!r7) { block = 179; continue; }
              r5 = r1[1];
              r8 = r5[1];
              r8 = r8.sha256;
              r5 = r5[0];
              r9 = r5.checksumSha256;
              if (r9) { block = 166; continue; }
              r9 = "";
            case 166:
              handler = 346;
              r5 = r9.toLowerCase;
              r5 = Reflect.apply(r5, r9, []);
              r7 = r8 === r5;
            case 179:
              handler = 346;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 198:
              handler = 346;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: false, done: true};
              return r5;
            case 217:
              handler = 346;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 236:
              handler = 346;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 245:
              handler = 346;
              r5 = 1;
              if (r3 === r5) { block = 337; continue; }
              if (r3 === r4) { block = 318; continue; }
              r7 = H.scope(null);
              r1[1] = r7;
              r8 = r1[0];
              r7[0] = r8;
              r8 = void 0;
              r7[1] = r8;
              r7 = env.p;
              r7 = r7[11];
              r7 = Reflect.apply(r7, r8, []);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 318:
              handler = 346;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 337:
              handler = 346;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 346:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 357:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 392; continue; }
              if (r3 === r4) { block = 380; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 380:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 392:
              handler = -1;
              throw r0;
            case 394:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F31277 · ?anon_0_
  function make31277(env) {
    return H.capture(function fn31277() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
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
              if (r0 === r4) { block = 390; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 353; continue; }
              handler = 342;
              r2 = r4;
              r1[2] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 249; continue; }
              r5 = 1;
              if (r3 === r5) { block = 240; continue; }
              if (r3 === r4) { block = 221; continue; }
              r5 = r1[0];
              r5[0] = r0;
              r7 = r5[0];
              if (!r7) { block = 206; continue; }
              r5 = r5[0];
              r5 = r5.activated;
              if (r5) { block = 206; continue; }
              r5 = r1[0];
              r7 = {kind: "ota", versionName: null, buildNumber: null, fileSize: 0, releaseNotes: null, checksumSha256: null, downloadUrl: null, chunkManifestUrl: null, forceUpdate: false, updatePolicy: "suggested", otaId: null, minNativeBuildNumber: null, assetsManifestUrl: null, assetBaseUrl: null, assetsSha256: null, assetQuerySuffix: ""};
              r8 = r5[0];
              r8 = r8.version;
              r7.versionName = r8;
              r8 = r5[0];
              r8 = r8.buildNumber;
              r7.buildNumber = r8;
              r8 = r5[0];
              r8 = r8.releaseNotes;
              r7.releaseNotes = r8;
              r8 = r5[0];
              r8 = r8.sha256;
              r7.checksumSha256 = r8;
              r5 = r5[0];
              r5 = r5.otaId;
              r7.otaId = r5;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 206:
              handler = 342;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              return r5;
            case 221:
              handler = 342;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 240:
              handler = 342;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 249:
              handler = 342;
              r5 = 1;
              if (r3 === r5) { block = 333; continue; }
              if (r3 === r4) { block = 314; continue; }
              r7 = H.scope(null);
              r1[0] = r7;
              r8 = void 0;
              r7[0] = r8;
              r7 = env.p;
              r7 = r7[11];
              r7 = Reflect.apply(r7, r8, []);
              r1[1] = r5;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 314:
              handler = 342;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 333:
              handler = 342;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 342:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 353:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 388; continue; }
              if (r3 === r4) { block = 376; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 376:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 388:
              handler = -1;
              throw r0;
            case 390:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
              r9 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r9);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31278 · ?anon_0_
  function make31278(env) {
    return H.capture(function fn31278(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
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
              if (r0 === r4) { block = 861; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 824; continue; }
              handler = 813;
              r2 = r4;
              r1[6] = r4;
              r7 = r1[5];
              r5 = 0;
              if (r5 === r7) { block = 689; continue; }
              r5 = 1;
              if (r5 === r7) { block = 603; continue; }
              if (r4 === r7) { block = 187; continue; }
              if (r6 === r7) { block = 132; continue; }
              if (r3 === r5) { block = 123; continue; }
              if (r3 === r4) { block = 104; continue; }
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 104:
              handler = 813;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 123:
              handler = 813;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 132:
              handler = 813;
              if (r3 === r5) { block = 178; continue; }
              if (r3 === r4) { block = 159; continue; }
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 159:
              handler = 813;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 178:
              handler = 813;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 187:
              handler = 813;
              if (r3 === r5) { block = 594; continue; }
              if (r3 === r4) { block = 575; continue; }
              r7 = r1[3];
              r8 = r1[4];
              if (r0) { block = 527; continue; }
              r10 = r8[9];
              r9 = r7[0];
              r13 = void 0;
              r9 = Reflect.apply(r10, r13, [r9]);
              r7[3] = r9;
              r9 = r8[6];
              if (!r9) { block = 269; continue; }
              r9 = r1[3];
              r10 = r1[4];
              r10 = r10[6];
              r10 = r10.key;
              r9 = r9[3];
              if (r10 === r9) { block = 464; continue; }
            case 269:
              handler = 813;
              r9 = r1[3];
              r10 = r1[4];
              r11 = {key: null, progress: null, promise: null};
              r12 = r9[3];
              r11.key = r12;
              r12 = globalThis;
              r14 = H.globalValue("Map");
              r15 = void 0;
              r19 = r15;
              r14 = Reflect.construct(r14, []);
              r14 = H.isObject(r14) ? r14 : r15;
              r11.progress = r14;
              r14 = H.globalValue("Promise");
              r12 = r14.resolve;
              r12 = Reflect.apply(r12, r14, []);
              r11.promise = r12;
              r9[4] = r11;
              r14 = r10[10];
              r12 = r9[3];
              r11 = "downloading";
              r11 = Reflect.apply(r14, r13, [r11, r12]);
              r12 = r9[4];
              r11 = r10[2];
              r14 = r11.default;
              r11 = make36293(r9);
              r11 = Reflect.apply(r14, r13, [r11]);
              r11 = Reflect.apply(r11, r13, []);
              r12.promise = r11;
              r11 = r9[4];
              r10[6] = r11;
              r12 = r10[17];
              r11 = r9[4];
              r10 = r9[1];
              r9 = r9[2];
              r9 = r9.signal;
              r10 = Reflect.apply(r12, r13, [r11, r10, r9]);
              r9 = 4;
              r1[5] = r9;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r9 = {value: null, done: false};
              r9.value = r10;
              return r9;
            case 464:
              handler = 813;
              r9 = r1[3];
              r10 = r1[4];
              r12 = r10[17];
              r11 = r10[6];
              r10 = r9[1];
              r9 = r9[2];
              r9 = r9.signal;
              r10 = Reflect.apply(r12, r13, [r11, r10, r9]);
              r1[5] = r6;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r9 = {value: null, done: false};
              r9.value = r10;
              return r9;
            case 527:
              handler = 813;
              r10 = r8[10];
              r8 = r8[9];
              r7 = r7[0];
              r9 = void 0;
              r8 = Reflect.apply(r8, r9, [r7]);
              r7 = "ready";
              r7 = Reflect.apply(r10, r9, [r7, r8]);
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 575:
              handler = 813;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 594:
              handler = 813;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 603:
              handler = 813;
              if (r3 === r5) { block = 680; continue; }
              if (r3 === r4) { block = 661; continue; }
              r7 = r1[3];
              r8 = r1[4];
              r9 = r8[13];
              r8 = r7[0];
              r7 = void 0;
              r7 = Reflect.apply(r9, r7, [r8]);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 661:
              handler = 813;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 680:
              handler = 813;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 689:
              handler = 813;
              r5 = 1;
              if (r3 === r5) { block = 804; continue; }
              if (r3 === r4) { block = 785; continue; }
              r7 = env.p;
              r1[4] = r7;
              r8 = H.scope(r7);
              r1[3] = r8;
              r7 = void 0;
              r8[2] = r7;
              r9 = r1[0];
              r8[0] = r9;
              r9 = r1[1];
              r8[1] = r9;
              r9 = r1[2];
              if (!(r9 === r7)) { block = 750; continue; }
              r9 = {};
            case 750:
              handler = 813;
              r8[2] = r9;
              r8[3] = r7;
              r8[4] = r7;
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 785:
              handler = 813;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 804:
              handler = 813;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 813:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[6] = r6;
              throw r5;
            case 824:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 859; continue; }
              if (r3 === r4) { block = 847; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 847:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 859:
              handler = -1;
              throw r0;
            case 861:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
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

  // F31279 · ?anon_0_
  function make31279(env) {
    return H.capture(function fn31279(arg1, arg2, arg3) {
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
              if (r0 === r4) { block = 689; continue; }
              r0 = arg2;
              r3 = arg1;
              r13 = r2;
              r7 = 3;
              r12 = 0;
              r5 = 1;
              r11 = "abort";
              r10 = env.p;
              r9 = void 0;
              r8 = false;
              if (r13 === r7) { block = 655; continue; }
            case 55:
              handler = 620;
              r2 = r4;
              r1[7] = r4;
              r13 = r1[4];
              if (r12 === r13) { block = 350; continue; }
              if (r5 === r13) { block = 295; continue; }
              if (r4 === r13) { block = 239; continue; }
              if (r3 === r5) { block = 230; continue; }
              if (r3 === r4) { block = 164; continue; }
              r1[6] = r12;
              r13 = r1[3];
              r14 = r13[2];
              if (!r14) { block = 133; continue; }
              r15 = r13[2];
              r14 = r15.removeEventListener;
              r13 = r13[6];
              r13 = Reflect.apply(r14, r15, [r11, r13]);
            case 133:
              handler = 620;
              r13 = r1[3];
              r13 = r13[5];
              r13 = Reflect.apply(r13, r9, []);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r13 = {value: void 0, done: true};
              return r13;
            case 164:
              handler = 620;
              r1[6] = r12;
              r13 = r1[3];
              r14 = r13[2];
              if (!r14) { block = 199; continue; }
              r15 = r13[2];
              r14 = r15.removeEventListener;
              r13 = r13[6];
              r13 = Reflect.apply(r14, r15, [r11, r13]);
            case 199:
              handler = 620;
              r13 = r1[3];
              r13 = r13[5];
              r13 = Reflect.apply(r13, r9, []);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 230:
              handler = 620;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 239:
              handler = 620;
              r14 = r1[3];
              r13 = r1[5];
              r6 = r13;
              r1[6] = r12;
              r15 = r14[2];
              if (!r15) { block = 281; continue; }
              r16 = r14[2];
              r15 = r16.removeEventListener;
              r14 = r14[6];
              r14 = Reflect.apply(r15, r16, [r11, r14]);
            case 281:
              handler = 620;
              r14 = r1[3];
              r14 = r14[5];
              r14 = Reflect.apply(r14, r9, []);
              throw r13;
            case 295:
              handler = 620;
              if (r3 === r5) { block = 341; continue; }
              if (r3 === r4) { block = 322; continue; }
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r13 = {value: void 0, done: true};
              return r13;
            case 322:
              handler = 620;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 341:
              handler = 620;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 350:
              handler = 620;
              if (r3 === r5) { block = 611; continue; }
              if (r3 === r4) { block = 592; continue; }
              r15 = H.scope(null);
              r1[3] = r15;
              r13 = r1[0];
              r15[0] = r13;
              r19 = r1[1];
              r15[1] = r19;
              r17 = r1[2];
              r15[2] = r17;
              r15[3] = r9;
              r15[4] = r9;
              r15[5] = r9;
              r15[6] = r9;
              if (r19) { block = 450; continue; }
              r16 = r13.promise;
              r1[4] = r5;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r16;
              return r14;
            case 450:
              handler = 620;
              r14 = r10[5];
              r14 = Reflect.apply(r14, r9, [r19]);
              r15[3] = r14;
              r18 = r13.progress;
              r16 = r18.set;
              r16 = Reflect.apply(r16, r18, [r19, r14]);
              r15[4] = r8;
              r16 = make36294(r15);
              r15[5] = r16;
              r16 = make36295(r15);
              r15[6] = r16;
              if (!r17) { block = 526; continue; }
              r15 = r17.aborted;
              if (r15) { block = 563; continue; }
              r15 = r17.addEventListener;
              r15 = Reflect.apply(r15, r17, [r11, r16]);
            case 526:
              handler = 620;
              r1[6] = r5;
              r15 = r13.promise;
              r1[4] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r15;
              return r13;
            case 563:
              handler = 620;
              r13 = r14.cancel;
              r13 = Reflect.apply(r13, r14, []);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r13 = {value: void 0, done: true};
              return r13;
            case 592:
              handler = 620;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 611:
              handler = 620;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 620:
              handler = -1;
              r13 = caught;
              r6 = r13;
              r1[5] = r13;
              r13 = r1[6];
              if (r12 === r13) { block = 646; continue; }
              r1[4] = r4;
              block = 55; continue;
            case 646:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 655:
              handler = -1;
              if (r3 === r5) { block = 687; continue; }
              if (r3 === r4) { block = 675; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 675:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 687:
              handler = -1;
              throw r0;
            case 689:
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

  // F36293
  function make36293(env) {
    return H.capture(function fn36293() {
      const scope = H.scope(env);
      scope[10] = 0;
      scope[11] = 0;
      scope[9] = 0;
      return H.generator(make38186(scope));
    }, env);
  }

  // F36294 · detach
  function make36294(env) {
    return H.capture(function detach() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r0 = r3[4];
      if (!(r0)) {
        r0 = true;
        r3[4] = r0;
        r2 = r3[0];
        r5 = r2.progress;
        r4 = r5.delete;
        r2 = r3[1];
        r2 = Reflect.apply(r4, r5, [r2]);
        r4 = r3[2];
        r0 = null;
        r1 = r4 == r0;
        r0 = void 0;
        r2 = void 0;
        if (!(r1)) {
          r2 = r4.aborted;
        }
        r3 = r3[3];
        if (!(r2)) {
          r2 = r3.flush;
          r2 = Reflect.apply(r2, r3, []);
          r2 = r3.cancel;
          r2 = Reflect.apply(r2, r3, []);
          return r0;
        }
        r2 = r3.cancel;
        r2 = Reflect.apply(r2, r3, []);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F36295 · onAbort
  function make36295(env) {
    return H.capture(function onAbort() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r1 = r2[5];
      if (!(typeof r1 === "function")) {
        r5 = "Trying to call a non-function";
        r1 = H.invalid(r5);
      }
      r0 = r2[4];
      if (!(r0)) {
        r0 = true;
        r2[4] = r0;
        r1 = r2[0];
        r4 = r1.progress;
        r3 = r4.delete;
        r1 = r2[1];
        r1 = Reflect.apply(r3, r4, [r1]);
        r3 = r2[2];
        r0 = null;
        r0 = r3 == r0;
        r1 = void 0;
        if (!(r0)) {
          r1 = r3.aborted;
        }
        r2 = r2[3];
        if (!(r1)) {
          r1 = r2.flush;
          r1 = Reflect.apply(r1, r2, []);
          r1 = r2.cancel;
          r1 = Reflect.apply(r1, r2, []);
        } else {
          r1 = r2.cancel;
          r1 = Reflect.apply(r1, r2, []);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F38186 · ?anon_0_
  function make38186(env) {
    return H.capture(function fn38186() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[11];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 937; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r18 = r2;
              r7 = 3;
              r5 = 1;
              r17 = 4;
              r16 = 5;
              r15 = 6;
              r14 = 0;
              r13 = env.p;
              r12 = void 0;
              r11 = r13.p;
              r10 = null;
              r9 = "failed";
              r8 = "ready";
              if (r18 === r7) { block = 903; continue; }
            case 72:
              handler = 816;
              r2 = r4;
              r1[11] = r4;
              r18 = r1[10];
              if (r14 === r18) { block = 678; continue; }
              if (r5 === r18) { block = 548; continue; }
              if (r4 === r18) { block = 501; continue; }
              if (r7 === r18) { block = 176; continue; }
              if (r17 === r18) { block = 156; continue; }
              if (r16 === r18) { block = 136; continue; }
              r18 = r1[8];
              r6 = r18;
              r1[9] = r14;
              r19 = r1[0];
              H.close(r19, true);
              throw r18;
            case 136:
              handler = 816;
              r18 = r1[8];
              r6 = r18;
              r1[9] = r14;
              r19 = r1[4];
              H.close(r19, true);
              throw r18;
            case 156:
              handler = 816;
              r18 = r1[8];
              r6 = r18;
              r1[9] = r14;
              r19 = r1[2];
              H.close(r19, true);
              throw r18;
            case 176:
              handler = 816;
              if (r3 === r5) { block = 492; continue; }
              if (r3 === r4) { block = 352; continue; }
              r18 = r1[7];
              r19 = r18.p;
              r19 = r19[10];
              r18 = r18[3];
              r18 = Reflect.apply(r19, r12, [r8, r18]);
              r1[9] = r14;
              r18 = r1[7];
              r18 = r18[4];
              r19 = r18.progress;
              r18 = r19.values;
              r18 = Reflect.apply(r18, r19, []);
              r1[5] = r18;
              r19 = r18;
              r18 = H.begin(r19);
              r1[5] = r19;
              r1[4] = r18;
            case 257:
              handler = 816;
              r19 = r1[5];
              r18 = r1[4];
              step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
              r1[4] = r18;
              if (r18 === r12) { block = 309; continue; }
              r18 = r1[6];
              r1[9] = r17;
              r18[0] = r19;
              r19 = r18[0];
              r18 = r19.flush;
              r18 = Reflect.apply(r18, r19, []);
              r1[9] = r14;
              block = 257; continue;
            case 309:
              handler = 816;
              r19 = r1[7];
              r18 = r19.p;
              r20 = r18[6];
              r19 = r19[4];
              if (!(r20 === r19)) { block = 333; continue; }
              r18[6] = r10;
            case 333:
              handler = 816;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r18 = {value: void 0, done: true};
              return r18;
            case 352:
              handler = 816;
              r1[9] = r14;
              r18 = r1[7];
              r18 = r18[4];
              r19 = r18.progress;
              r18 = r19.values;
              r18 = Reflect.apply(r18, r19, []);
              r1[3] = r18;
              r19 = r18;
              r18 = H.begin(r19);
              r1[3] = r19;
              r1[2] = r18;
            case 397:
              handler = 816;
              r19 = r1[3];
              r18 = r1[2];
              step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
              r1[2] = r18;
              if (r18 === r12) { block = 449; continue; }
              r18 = r1[6];
              r1[9] = r7;
              r18[0] = r19;
              r19 = r18[0];
              r18 = r19.flush;
              r18 = Reflect.apply(r18, r19, []);
              r1[9] = r14;
              block = 397; continue;
            case 449:
              handler = 816;
              r19 = r1[7];
              r18 = r19.p;
              r20 = r18[6];
              r19 = r19[4];
              if (!(r20 === r19)) { block = 473; continue; }
              r18[6] = r10;
            case 473:
              handler = 816;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 492:
              handler = 816;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 501:
              handler = 816;
              r18 = r1[6];
              r19 = r1[7];
              r20 = r1[8];
              r6 = r20;
              r1[9] = r5;
              r18[1] = r20;
              r20 = r19.p;
              r20 = r20[10];
              r19 = r19[3];
              r19 = Reflect.apply(r20, r12, [r9, r19]);
              r18 = r18[1];
              throw r18;
            case 548:
              handler = 816;
              r19 = r1[7];
              r18 = r1[8];
              r6 = r18;
              r1[9] = r14;
              r19 = r19[4];
              r20 = r19.progress;
              r19 = r20.values;
              r19 = Reflect.apply(r19, r20, []);
              r1[1] = r19;
              r20 = r19;
              r19 = H.begin(r20);
              r1[1] = r20;
              r1[0] = r19;
            case 600:
              handler = 816;
              r20 = r1[1];
              r19 = r1[0];
              step = H.next(r19); if (step) { r20 = step.value; } else { r19 = r20 = void 0; };
              r1[0] = r19;
              if (r19 === r12) { block = 652; continue; }
              r19 = r1[6];
              r1[9] = r16;
              r19[0] = r20;
              r20 = r19[0];
              r19 = r20.flush;
              r19 = Reflect.apply(r19, r20, []);
              r1[9] = r14;
              block = 600; continue;
            case 652:
              handler = 816;
              r20 = r1[7];
              r19 = r20.p;
              r21 = r19[6];
              r20 = r20[4];
              if (!(r21 === r20)) { block = 676; continue; }
              r19[6] = r10;
            case 676:
              handler = 816;
              throw r18;
            case 678:
              handler = 816;
              if (r3 === r5) { block = 807; continue; }
              if (r3 === r4) { block = 788; continue; }
              r1[7] = r13;
              r18 = H.scope(r13);
              r1[6] = r18;
              r18[0] = r12;
              r1[9] = r4;
              r19 = r11[0];
              r18 = r11[1];
              r18 = r18[6];
              r18 = Reflect.apply(r19, r12, [r18]);
              r21 = r18.downloadUpdate;
              r20 = r13[0];
              r18 = r13[2];
              r19 = r18.priority;
              r18 = make38842(r13);
              r19 = Reflect.apply(r21, r12, [r20, r18, r19]);
              r1[10] = r7;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 788:
              handler = 816;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 807:
              handler = 816;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 816:
              handler = -1;
              r18 = caught;
              r6 = r18;
              r1[8] = r18;
              r18 = r1[9];
              if (r14 === r18) { block = 894; continue; }
              if (r5 === r18) { block = 885; continue; }
              if (r4 === r18) { block = 876; continue; }
              if (r7 === r18) { block = 867; continue; }
              if (r17 === r18) { block = 858; continue; }
              r1[10] = r15;
              block = 72; continue;
            case 858:
              handler = -1;
              r1[10] = r16;
              block = 72; continue;
            case 867:
              handler = -1;
              r1[10] = r17;
              block = 72; continue;
            case 876:
              handler = -1;
              r1[10] = r4;
              block = 72; continue;
            case 885:
              handler = -1;
              r1[10] = r5;
              block = 72; continue;
            case 894:
              handler = -1;
              r2 = r7;
              r1[11] = r7;
              throw r6;
            case 903:
              handler = -1;
              if (r3 === r5) { block = 935; continue; }
              if (r3 === r4) { block = 923; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 923:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 935:
              handler = -1;
              throw r0;
            case 937:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[11] = r0;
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

  // F38842
  function make38842(env) {
    return H.capture(function fn38842(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = arg1;
              r4 = arg2;
              r3 = arg3;
              r0 = env;
              r0 = r0[4];
              r1 = r0.progress;
              r0 = r1.values;
              r9 = Reflect.apply(r0, r1, []);
              r0 = [];
              r8 = 0;
              r10 = r0;
              r1 = H.append(r10, r9, r8);
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 52:
              handler = -1;
              r6 = r1;
              step = H.next(r2); if (step) { r7 = step.value; } else { r2 = r7 = void 0; };
              r6 = r2;
              if (r6 === r0) { block = 87; continue; }
              handler = 80;
              r6 = r7.push;
              r6 = Reflect.apply(r6, r7, [r5, r4, r3]);
              block = 52; continue;
            case 80:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 87:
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

  return make1193(void 0);
};
