// Metro 2391 · buildDiagnosticBundle
module.exports = function(H) {
  // F2392
  function make2392(env) {
    return H.capture(function module2391(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[6] = make16538(scope);
      scope[7] = make16539(void 0);
      scope[8] = make16540(scope);
      scope[9] = make16541(scope);
      scope[10] = make16542(scope);
      scope[11] = make16543(scope);
      scope[12] = make16544(scope);
      scope[13] = make16545(scope);
      scope[14] = make16546(scope);
      const fn_buildDiagnosticBundle = make16547(scope);
      scope[16] = fn_buildDiagnosticBundle;
      scope[17] = make16548(scope);
      scope[18] = make16550(scope);
      const fn_diagnosticBundleDraft = make16551(scope);
      scope[19] = fn_diagnosticBundleDraft;
      scope[20] = make16552(scope);
      scope[21] = make16554(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.buildDiagnosticBundle = fn_buildDiagnosticBundle;
      exports.diagnosticBundleDraft = fn_diagnosticBundleDraft;
      exports.diagnosticBundleDraftOrNull = make16553(scope);
      exports.shareDiagnosticBundle = make16549(scope);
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
      scope[4] = "dsh-diagnostics";
      scope[5] = 400;
      scope[15] = null;
      return void 0;
    }, env);
  }

  // F16538 · bundleDir
  function make16538(env) {
    return H.capture(function bundleDir() {
      const value = env[3];
      const get_default = value.default;
      const get_fs = get_default.fs;
      const get_dirs = get_fs.dirs;
      const get_CacheDir = get_dirs.CacheDir;
      const value2 = env[4];
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [get_CacheDir, "/", value2]);
    }, env);
  }

  // F16539 · deviceIdOfStored
  function make16539(env) {
    return H.capture(function deviceIdOfStored(arg1) {
      var r0, r1, r2, r3;
      r2 = arg1;
      r0 = null;
      r0 = r2 == r0;
      r3 = void 0;
      if (!(r0)) {
        r3 = r2.deviceId;
      }
      r1 = "";
      if (!(!(typeof r3 === "string"))) {
        r1 = r2.deviceId;
      }
      return r1;
    }, env);
  }

  // F16540 · readWithin
  function make16540(env) {
    return H.capture(function readWithin(arg1, arg2) {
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

  // F16541 · _readWithin
  function make16541(env) {
    return H.capture(function _readWithin() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27112(r4);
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

  // F16542 · latencyOf
  function make16542(env) {
    return H.capture(function latencyOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r8 = env;
              r4 = void 0;
              r7 = void 0;
              r6 = void 0;
              r5 = void 0;
              r0 = [];
              r3 = arg1;
              r2 = H.begin(r3);
              r1 = 0;
            case 23:
              handler = -1;
              r9 = r3;
              step = H.next(r2); if (step) { r9 = step.value; } else { r2 = r9 = void 0; };
              r10 = r2;
              if (r10 === r4) { block = 409; continue; }
              handler = 402;
              r7 = r9;
              handler = 372;
              r12 = r8[0];
              r11 = r8[1];
              r9 = r11[3];
              r9 = Reflect.apply(r12, r4, [r9]);
              r9 = r9.latencySamples;
              r14 = r7;
              r10 = Reflect.apply(r9, r4, [r14]);
              r6 = r10;
              r9 = r11[4];
              r9 = Reflect.apply(r12, r4, [r9]);
              r9 = r9.latencyStats;
              r13 = Reflect.apply(r9, r4, [r10]);
              r5 = r13;
              r10 = r0.push;
              r9 = {deviceId: null};
              r9.deviceId = r14;
              r13 = r13.fastest;
              if (!(r13 === r4)) { block = 129; continue; }
              r13 = {};
              block = 151; continue;
            case 129:
              handler = 372;
              r14 = {fastest: null};
              r15 = r5;
              r15 = r15.fastest;
              r14.fastest = r15;
              r13 = r14;
            case 151:
              handler = 372;
              r18 = r9;
              r17 = r13;
              r13 = H.spread(r18, r17);
              r13 = r5;
              r13 = r13.average;
              if (!(r13 === r4)) { block = 178; continue; }
              r13 = {};
              block = 200; continue;
            case 178:
              handler = 372;
              r14 = {average: null};
              r15 = r5;
              r15 = r15.average;
              r14.average = r15;
              r13 = r14;
            case 200:
              handler = 372;
              r18 = r9;
              r17 = r13;
              r13 = H.spread(r18, r17);
              r13 = r5;
              r13 = r13.slowest;
              if (!(r13 === r4)) { block = 227; continue; }
              r13 = {};
              block = 249; continue;
            case 227:
              handler = 372;
              r14 = {slowest: null};
              r15 = r5;
              r15 = r15.slowest;
              r14.slowest = r15;
              r13 = r14;
            case 249:
              handler = 372;
              r18 = r9;
              r17 = r13;
              r13 = H.spread(r18, r17);
              r13 = r6;
              r13 = r13.length;
              if (r13 > r1) { block = 275; continue; }
              r13 = {};
              block = 311; continue;
            case 275:
              handler = 372;
              r14 = {outages: null};
              r15 = r11[4];
              r15 = Reflect.apply(r12, r4, [r15]);
              r16 = r15.latencyFailureRuns;
              r15 = r6;
              r15 = Reflect.apply(r16, r4, [r15]);
              r14.outages = r15;
              r13 = r14;
            case 311:
              handler = 372;
              r18 = r9;
              r17 = r13;
              r13 = H.spread(r18, r17);
              r11 = r11[4];
              r11 = Reflect.apply(r12, r4, [r11]);
              r12 = r11.channelChanges;
              r11 = r6;
              r13 = Reflect.apply(r12, r4, [r11]);
              r12 = r13.map;
              r11 = make27113(r4);
              r11 = Reflect.apply(r12, r13, [r11]);
              H.own(r9, "channels", r11);
              r9 = Reflect.apply(r10, r0, [r9]);
              block = 397; continue;
            case 372:
              handler = 402;
              r9 = caught;
              r10 = r0.push;
              r9 = {deviceId: null};
              r11 = r7;
              r9.deviceId = r11;
              r9 = Reflect.apply(r10, r0, [r9]);
            case 397:
              handler = 402;
              block = 23; continue;
            case 402:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 409:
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

  // F16543 · queueSnapshot
  function make16543(env) {
    return H.capture(function queueSnapshot(arg1) {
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

  // F16544 · _queueSnapshot
  function make16544(env) {
    return H.capture(function _queueSnapshot() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27114(r4);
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

  // F16545 · collectInput
  function make16545(env) {
    return H.capture(function collectInput(arg1) {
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

  // F16546 · _collectInput
  function make16546(env) {
    return H.capture(function _collectInput() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27115(r4);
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

  // F16547 · buildDiagnosticBundle
  function make16547(env) {
    return H.capture(function buildDiagnosticBundle() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[17];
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

  // F16548 · _buildDiagnosticBundle
  function make16548(env) {
    return H.capture(function _buildDiagnosticBundle() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27116(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[17] = r2;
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

  // F16549 · shareDiagnosticBundle
  function make16549(env) {
    return H.capture(function shareDiagnosticBundle() {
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

  // F16550 · _shareDiagnosticBundle
  function make16550(env) {
    return H.capture(function _shareDiagnosticBundle() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27117(r4);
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

  // F16551 · diagnosticBundleDraft
  function make16551(env) {
    return H.capture(function diagnosticBundleDraft() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[20];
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

  // F16552 · _diagnosticBundleDraft
  function make16552(env) {
    return H.capture(function _diagnosticBundleDraft() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27118(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[20] = r2;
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

  // F16553 · diagnosticBundleDraftOrNull
  function make16553(env) {
    return H.capture(function diagnosticBundleDraftOrNull() {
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

  // F16554 · _diagnosticBundleDraftOrNull
  function make16554(env) {
    return H.capture(function _diagnosticBundleDraftOrNull() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27119(r4);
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

  // F27112
  function make27112(env) {
    return H.capture(function fn27112(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[3] = 0;
      scope[6] = 0;
      scope[5] = 0;
      return H.generator(make34075(scope));
    }, env);
  }

  // F27113
  function make27113(env) {
    return H.capture(function fn27113(arg1) {
      const value = {at: null, channel: null};
      const get_at = arg1.at;
      value.at = get_at;
      const get_channel = arg1.channel;
      value.channel = get_channel;
      return value;
    }, env);
  }

  // F27114
  function make27114(env) {
    return H.capture(function fn27114(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      return H.generator(make34076(scope));
    }, env);
  }

  // F27115
  function make27115(env) {
    return H.capture(function fn27115(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      return H.generator(make34077(scope));
    }, env);
  }

  // F27116
  function make27116(env) {
    return H.capture(function fn27116() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make34078(scope));
    }, env);
  }

  // F27117
  function make27117(env) {
    return H.capture(function fn27117() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make34079(scope));
    }, env);
  }

  // F27118
  function make27118(env) {
    return H.capture(function fn27118() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[2] = 0;
      return H.generator(make34080(scope));
    }, env);
  }

  // F27119
  function make27119(env) {
    return H.capture(function fn27119() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      scope[2] = 0;
      return H.generator(make34081(scope));
    }, env);
  }

  // F34075 · ?anon_0_
  function make34075(env) {
    return H.capture(function fn34075(arg1, arg2) {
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
              if (r0 === r4) { block = 471; continue; }
              r0 = arg2;
              r3 = arg1;
              r12 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = void 0;
              r9 = null;
              r8 = globalThis;
              if (r12 === r7) { block = 437; continue; }
            case 50:
              handler = 402;
              r2 = r4;
              r1[6] = r4;
              r12 = r1[3];
              if (r11 === r12) { block = 229; continue; }
              if (r5 === r12) { block = 189; continue; }
              if (r3 === r5) { block = 180; continue; }
              if (r3 === r4) { block = 130; continue; }
              r1[5] = r11;
              r12 = r1[2];
              r13 = r12[1];
              if (r13 === r9) { block = 111; continue; }
              r13 = H.globalValue("clearTimeout");
              r12 = r12[1];
              r12 = Reflect.apply(r13, r10, [r12]);
            case 111:
              handler = 402;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 130:
              handler = 402;
              r1[5] = r11;
              r12 = r1[2];
              r13 = r12[1];
              if (r13 === r9) { block = 161; continue; }
              r13 = H.globalValue("clearTimeout");
              r12 = r12[1];
              r12 = Reflect.apply(r13, r10, [r12]);
            case 161:
              handler = 402;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 180:
              handler = 402;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 189:
              handler = 402;
              r13 = r1[2];
              r12 = r1[4];
              r6 = r12;
              r1[5] = r11;
              r14 = r13[1];
              if (r14 === r9) { block = 227; continue; }
              r14 = H.globalValue("clearTimeout");
              r13 = r13[1];
              r13 = Reflect.apply(r14, r10, [r13]);
            case 227:
              handler = 402;
              throw r12;
            case 229:
              handler = 402;
              if (r3 === r5) { block = 393; continue; }
              if (r3 === r4) { block = 374; continue; }
              r12 = H.scope(null);
              r1[2] = r12;
              r17 = r1[0];
              r13 = r1[1];
              r12[0] = r13;
              r12[1] = r10;
              r14 = r17.catch;
              r13 = make37408(r10);
              r13 = Reflect.apply(r14, r17, [r13]);
              r12[1] = r9;
              r13 = H.globalValue("Promise");
              r16 = void 0;
              r18 = make37409(r12);
              r19 = r16;
              r15 = Reflect.construct(r13, [r18]);
              r1[5] = r5;
              r14 = H.globalValue("Promise");
              r13 = r14.race;
              r12 = [];
              r12[0] = r17;
              r15 = H.isObject(r15) ? r15 : r16;
              r12[1] = r15;
              r13 = Reflect.apply(r13, r14, [r12]);
              r1[3] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r12 = {value: null, done: false};
              r12.value = r13;
              return r12;
            case 374:
              handler = 402;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 393:
              handler = 402;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 402:
              handler = -1;
              r12 = caught;
              r6 = r12;
              r1[4] = r12;
              r12 = r1[5];
              if (r11 === r12) { block = 428; continue; }
              r1[3] = r5;
              block = 50; continue;
            case 428:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 437:
              handler = -1;
              if (r3 === r5) { block = 469; continue; }
              if (r3 === r4) { block = 457; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 457:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 469:
              handler = -1;
              throw r0;
            case 471:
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

  // F34076 · ?anon_0_
  function make34076(env) {
    return H.capture(function fn34076(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[8];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 964; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r15 = r2;
              r7 = 3;
              r5 = 1;
              r14 = 0;
              r13 = env.p;
              r12 = void 0;
              r11 = globalThis;
              r10 = null;
              r9 = "";
              r8 = "inflight";
              if (r15 === r7) { block = 930; continue; }
            case 61:
              handler = 882;
              r2 = r4;
              r1[8] = r4;
              r15 = r1[7];
              if (r14 === r15) { block = 735; continue; }
              if (r5 === r15) { block = 716; continue; }
              if (r4 === r15) { block = 110; continue; }
              r15 = r1[5];
              r6 = r15;
              r1[6] = r5;
              r16 = r1[1];
              H.close(r16, true);
              throw r15;
            case 110:
              handler = 882;
              if (r3 === r5) { block = 707; continue; }
              if (r3 === r4) { block = 684; continue; }
              r15 = r1[3];
              r15[1] = r0;
              r16 = [];
              r15[2] = r16;
              r15[3] = r10;
              r15[4] = r14;
              r15 = r15[1];
              r1[2] = r15;
              r16 = r15;
              r15 = H.begin(r16);
              r1[2] = r16;
              r1[1] = r15;
            case 170:
              handler = 882;
              r16 = r1[2];
              r15 = r1[1];
              step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
              r1[1] = r15;
              if (r15 === r12) { block = 523; continue; }
              r15 = r1[3];
              r1[6] = r4;
              r15[5] = r16;
              r16 = r15[5];
              r16 = r16.inflightSince;
              r16 = typeof r16 === "number";
              r15[6] = r16;
              r15 = r15[6];
              if (!r15) { block = 247; continue; }
              r16 = r1[3];
              r15 = r16[4];
              r15 = r15 + r5;
              r16[4] = r15;
            case 247:
              handler = 882;
              r15 = r1[3];
              r15 = r15[5];
              r15 = r15.createdAt;
              r16 = 0;
              if (!(typeof r15 === "number")) { block = 320; continue; }
              r15 = r1[3];
              r18 = H.globalValue("Number");
              r17 = r18.isFinite;
              r15 = r15[5];
              r15 = r15.createdAt;
              r15 = Reflect.apply(r17, r18, [r15]);
              r16 = 0;
              if (!r15) { block = 320; continue; }
              r15 = r1[3];
              r15 = r15[5];
              r16 = r15.createdAt;
            case 320:
              handler = 882;
              r15 = r1[3];
              r15[7] = r16;
              r15 = r15[7];
              if (!(r15 > r14)) { block = 372; continue; }
              r15 = r1[3];
              r16 = r15[3];
              if (r16 === r10) { block = 360; continue; }
              r16 = r15[7];
              r15 = r15[3];
              if (!(r16 < r15)) { block = 372; continue; }
            case 360:
              handler = 882;
              r16 = r1[3];
              r15 = r16[7];
              r16[3] = r15;
            case 372:
              handler = 882;
              r18 = r1[3];
              r19 = r1[4];
              r17 = r18[2];
              r16 = r17.push;
              r15 = {deviceId: null, sessionId: null, state: null, createdAt: null};
              r20 = r19[7];
              r19 = r18[5];
              r19 = Reflect.apply(r20, r12, [r19]);
              r15.deviceId = r19;
              r18 = r18[5];
              r18 = r18.sessionId;
              r19 = r9;
              if (!(typeof r18 === "string")) { block = 449; continue; }
              r18 = r1[3];
              r18 = r18[5];
              r19 = r18.sessionId;
            case 449:
              handler = 882;
              r18 = r1[3];
              r15.sessionId = r19;
              r20 = r18[6];
              r19 = r8;
              if (r20) { block = 493; continue; }
              r20 = H.globalValue("String");
              r18 = r18[5];
              r18 = r18.state;
              if (r18) { block = 488; continue; }
              r18 = r9;
            case 488:
              handler = 882;
              r19 = Reflect.apply(r20, r12, [r18]);
            case 493:
              handler = 882;
              r18 = r1[3];
              r15.state = r19;
              r18 = r18[7];
              r15.createdAt = r18;
              r15 = Reflect.apply(r16, r17, [r15]);
              r1[6] = r5;
              block = 170; continue;
            case 523:
              handler = 882;
              r15 = r1[3];
              r16 = {pending: null, inflight: null};
              r19 = H.globalValue("Math");
              r18 = r19.max;
              r17 = r15[2];
              r20 = r17.length;
              r17 = r15[4];
              r17 = r20 - r17;
              r17 = Reflect.apply(r18, r19, [r14, r17]);
              r16.pending = r17;
              r17 = r15[4];
              r16.inflight = r17;
              r15 = r15[3];
              if (!(r15 === r10)) { block = 591; continue; }
              r17 = {};
              block = 637; continue;
            case 591:
              handler = 882;
              r18 = r1[3];
              r15 = {oldestAgeMs: null};
              r20 = H.globalValue("Math");
              r19 = r20.max;
              r21 = r18[0];
              r18 = r18[3];
              r18 = r21 - r18;
              r18 = Reflect.apply(r19, r20, [r14, r18]);
              r15.oldestAgeMs = r18;
              r17 = r15;
            case 637:
              handler = 882;
              r15 = r1[3];
              r23 = r16;
              r22 = r17;
              r17 = H.spread(r23, r22);
              r15 = r15[2];
              H.own(r16, "entries", r15);
              r1[6] = r14;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r16;
              return r15;
            case 684:
              handler = 882;
              r1[6] = r14;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 707:
              handler = 882;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 716:
              handler = 882;
              r1[6] = r14;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              return r15;
            case 735:
              handler = 882;
              if (r3 === r5) { block = 873; continue; }
              if (r3 === r4) { block = 854; continue; }
              r1[4] = r13;
              r15 = H.scope(null);
              r1[3] = r15;
              r16 = r1[0];
              r15[0] = r16;
              r15[1] = r12;
              r15[2] = r12;
              r15[3] = r12;
              r15[4] = r12;
              r15[5] = r12;
              r15[6] = r12;
              r15[7] = r12;
              r1[6] = r5;
              r16 = r13[0];
              r15 = r13[1];
              r15 = r15[5];
              r15 = Reflect.apply(r16, r12, [r15]);
              r15 = r15.loadOutbox;
              r16 = Reflect.apply(r15, r12, []);
              r1[7] = r4;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 854:
              handler = 882;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 873:
              handler = 882;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 882:
              handler = -1;
              r15 = caught;
              r6 = r15;
              r1[5] = r15;
              r15 = r1[6];
              if (r14 === r15) { block = 921; continue; }
              if (r5 === r15) { block = 912; continue; }
              r1[7] = r7;
              block = 61; continue;
            case 912:
              handler = -1;
              r1[7] = r5;
              block = 61; continue;
            case 921:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 930:
              handler = -1;
              if (r3 === r5) { block = 962; continue; }
              if (r3 === r4) { block = 950; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 950:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 962:
              handler = -1;
              throw r0;
            case 964:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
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

  // F34077 · ?anon_0_
  function make34077(env) {
    return H.capture(function fn34077(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[8];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 2427; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r20 = 6;
              r19 = 8;
              r18 = 4;
              r17 = 0;
              r16 = void 0;
              r15 = env.p;
              r14 = "";
              r13 = null;
              r12 = 7;
              r11 = 9;
              r10 = globalThis;
              r9 = 5;
              r8 = 10;
              if (r6 === r7) { block = 2393; continue; }
            case 78:
              handler = 2313;
              r2 = r4;
              r1[8] = r4;
              r6 = r1[7];
              switch (r6) {
                case 0: block = 972; break;
                case 1: block = 963; break;
                case 2: block = 897; break;
                case 3: block = 802; break;
                case 4: block = 567; break;
                case 5: block = 380; break;
                case 6: block = 227; break;
                case 7: block = 170; break;
                case 8: block = 161; break;
                case 9: block = 107; break;
                default: block = 1487;
              }
              continue;
            case 107:
              handler = 2313;
              if (r3 === r5) { block = 152; continue; }
              if (r3 === r4) { block = 129; continue; }
              r6 = r1[4];
              r6[9] = r0;
              r1[6] = r17;
              block = 231; continue;
            case 129:
              handler = 2313;
              r1[6] = r17;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 152:
              handler = 2313;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 161:
              handler = 2313;
              r1[6] = r17;
              block = 1887; continue;
            case 170:
              handler = 2313;
              if (r3 === r5) { block = 218; continue; }
              if (r3 === r4) { block = 195; continue; }
              r6 = r1[4];
              r6[8] = r0;
              r1[6] = r17;
              block = 806; continue;
            case 195:
              handler = 2313;
              r1[6] = r17;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 218:
              handler = 2313;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 227:
              handler = 2313;
              r1[6] = r17;
            case 231:
              handler = 2313;
              r23 = r1[4];
              r24 = r1[5];
              r1[6] = r9;
              r22 = H.globalValue("Promise");
              r21 = r22.all;
              r25 = r24[0];
              r6 = r24[1];
              r6 = r6[14];
              r6 = Reflect.apply(r25, r16, [r6]);
              r6 = r6.getNotificationPermissionState;
              r25 = Reflect.apply(r6, r16, []);
              r6 = [];
              r6[0] = r25;
              r26 = r24[0];
              r25 = r24[1];
              r25 = r25[15];
              r25 = Reflect.apply(r26, r16, [r25]);
              r25 = r25.getPermissionSnapshot;
              r25 = Reflect.apply(r25, r16, []);
              r6[1] = r25;
              r24 = r24[2];
              r24 = r24.default;
              r23 = make37413(r23);
              r23 = Reflect.apply(r24, r16, [r23]);
              r23 = Reflect.apply(r23, r16, []);
              r6[2] = r23;
              r21 = Reflect.apply(r21, r22, [r6]);
              r1[7] = r8;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r21;
              return r6;
            case 380:
              handler = 2313;
              if (r3 === r5) { block = 558; continue; }
              if (r3 === r4) { block = 535; continue; }
              r6 = r1[4];
              r6[13] = r0;
              r22 = r6[11];
              r21 = r22.find;
              r6 = make37412(r6);
              r6 = Reflect.apply(r21, r22, [r6]);
              r1[1] = r6;
              if (!(r6 == r13)) { block = 445; continue; }
              r6 = r1[4];
              r6 = r6[11];
              r6 = r6[0];
              r1[1] = r6;
            case 445:
              handler = 2313;
              r6 = r1[4];
              r21 = r1[1];
              r6[14] = r21;
              r21 = r6[14];
              r22 = r21 == r13;
              r6 = void 0;
              if (r22) { block = 475; continue; }
              r6 = r21.session;
            case 475:
              handler = 2313;
              r21 = null;
              if (!r6) { block = 525; continue; }
              r6 = r1[4];
              r22 = r1[5];
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[10];
              r22 = Reflect.apply(r23, r16, [r22]);
              r22 = r22.channelOfAddress;
              r6 = r6[14];
              r6 = r6.session;
              r21 = Reflect.apply(r22, r16, [r6]);
            case 525:
              handler = 2313;
              r6 = r1[4];
              r6[5] = r21;
              block = 596; continue;
            case 535:
              handler = 2313;
              r1[6] = r17;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 558:
              handler = 2313;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 567:
              handler = 2313;
              if (r3 === r5) { block = 793; continue; }
              if (r3 === r4) { block = 770; continue; }
              r22 = r1[4];
              r22[11] = r0;
              r6 = r22[11];
              if (r6) { block = 605; continue; }
            case 596:
              handler = 2313;
              r1[6] = r17;
              block = 901; continue;
            case 605:
              handler = 2313;
              r6 = r1[5];
              r24 = r22[11];
              r23 = r24.map;
              r21 = make37410(r16);
              r24 = Reflect.apply(r23, r24, [r21]);
              r23 = r24.filter;
              r21 = H.globalValue("Boolean");
              r21 = Reflect.apply(r23, r24, [r21]);
              r22[12] = r21;
              r23 = r6[10];
              r21 = r22[12];
              r21 = Reflect.apply(r23, r16, [r21]);
              r22[6] = r21;
              r23 = r6[0];
              r21 = r6[1];
              r21 = r21[11];
              r21 = Reflect.apply(r23, r16, [r21]);
              r23 = r21.networkDiagnosticSnapshots;
              r21 = r22[12];
              r21 = Reflect.apply(r23, r16, [r21]);
              r22[7] = r21;
              r21 = r6[0];
              r6 = r6[1];
              r6 = r6[10];
              r6 = Reflect.apply(r21, r16, [r6]);
              r6 = r6.getActiveDeviceId;
              r22 = Reflect.apply(r6, r16, []);
              r21 = r22.catch;
              r6 = make37411(r16);
              r21 = Reflect.apply(r21, r22, [r6]);
              r1[7] = r9;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r21;
              return r6;
            case 770:
              handler = 2313;
              r1[6] = r17;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 793:
              handler = 2313;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 802:
              handler = 2313;
              r1[6] = r17;
            case 806:
              handler = 2313;
              r21 = r1[4];
              r6 = r1[5];
              r22 = r6[0];
              r6 = r6[1];
              r6 = r6[13];
              r6 = Reflect.apply(r22, r16, [r6]);
              r6 = r6.lastExitReason;
              r6 = Reflect.apply(r6, r16, []);
              r21[15] = r6;
              r6 = r1[4];
              r21 = r1[5];
              r1[6] = r18;
              r21 = r21[11];
              r6 = r6[0];
              r21 = Reflect.apply(r21, r16, [r6]);
              r1[7] = r11;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r21;
              return r6;
            case 897:
              handler = 2313;
              r1[6] = r17;
            case 901:
              handler = 2313;
              r6 = r1[5];
              r1[6] = r7;
              r21 = r6[0];
              r6 = r6[1];
              r6 = r6[12];
              r6 = Reflect.apply(r21, r16, [r6]);
              r6 = r6.readCrashRecord;
              r21 = Reflect.apply(r6, r16, []);
              r1[7] = r12;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r21;
              return r6;
            case 963:
              handler = 2313;
              r1[6] = r17;
              block = 1383; continue;
            case 972:
              handler = 2313;
              if (r3 === r5) { block = 1478; continue; }
              if (r3 === r4) { block = 1459; continue; }
              r1[5] = r15;
              r21 = H.scope(r15);
              r1[4] = r21;
              r6 = r1[0];
              r21[0] = r6;
              r21[1] = r16;
              r21[2] = r16;
              r21[3] = r16;
              r21[4] = r16;
              r21[5] = r16;
              r21[6] = r16;
              r21[7] = r16;
              r21[8] = r16;
              r21[9] = r16;
              r21[10] = r16;
              r21[11] = r16;
              r21[12] = r16;
              r21[13] = r16;
              r21[14] = r16;
              r21[15] = r16;
              r21[16] = r16;
              r21[17] = r16;
              r21[18] = r16;
              r21[19] = r16;
              r6 = {version: null, buildNumber: null, runtimeVersion: null, packageId: null};
              r23 = r15[0];
              r22 = r15[1];
              r22 = r22[6];
              r22 = Reflect.apply(r23, r16, [r22]);
              r22 = r22.APP_VERSION;
              r6.version = r22;
              r23 = r15[0];
              r22 = r15[1];
              r22 = r22[6];
              r22 = Reflect.apply(r23, r16, [r22]);
              r22 = r22.APP_BUILD_NUMBER;
              r6.buildNumber = r22;
              r23 = r15[0];
              r22 = r15[1];
              r22 = r22[6];
              r22 = Reflect.apply(r23, r16, [r22]);
              r22 = r22.RUNTIME_VERSION;
              r6.runtimeVersion = r22;
              r23 = r15[0];
              r22 = r15[1];
              r22 = r22[6];
              r22 = Reflect.apply(r23, r16, [r22]);
              r22 = r22.PACKAGE_ID;
              r6.packageId = r22;
              r21[1] = r6;
              r21[3] = r14;
              r21[4] = r13;
              r21[5] = r13;
              r6 = [];
              r21[6] = r6;
              r6 = [];
              r21[7] = r6;
              r21[8] = r13;
              r21[9] = r13;
              r1[6] = r5;
              r22 = r15[0];
              r6 = r15[1];
              r6 = r6[7];
              r6 = Reflect.apply(r22, r16, [r6]);
              r6 = r6.deviceIdentity;
              r22 = Reflect.apply(r6, r16, []);
              r6 = {model: null, platform: null, osVersion: null};
              r23 = r22.model;
              r6.model = r23;
              r23 = r22.platform;
              r6.platform = r23;
              r22 = r22.osVersion;
              r6.osVersion = r22;
              r21[2] = r6;
              r22 = r15[0];
              r6 = r15[1];
              r6 = r6[8];
              r6 = Reflect.apply(r22, r16, [r6]);
              r6 = r6.getLanguage;
              r6 = Reflect.apply(r6, r16, []);
              r21[3] = r6;
              r22 = r15[0];
              r6 = r15[1];
              r6 = r6[9];
              r6 = Reflect.apply(r22, r16, [r6]);
              r6 = r6.buildPackageName;
              r6 = Reflect.apply(r6, r16, []);
              r21[4] = r6;
              r1[6] = r17;
            case 1383:
              handler = 2313;
              r6 = r1[5];
              r1[6] = r4;
              r22 = r6[8];
              r23 = r6[0];
              r21 = r6[1];
              r21 = r21[10];
              r21 = Reflect.apply(r23, r16, [r21]);
              r21 = r21.loadDevices;
              r21 = Reflect.apply(r21, r16, []);
              r6 = r6[5];
              r21 = Reflect.apply(r22, r16, [r21, r6]);
              r1[7] = r18;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r21;
              return r6;
            case 1459:
              handler = 2313;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 1478:
              handler = 2313;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 1487:
              handler = 2313;
              if (r3 === r5) { block = 2304; continue; }
              if (r3 === r4) { block = 2281; continue; }
              r1[2] = r0;
              r6 = r0;
              r22 = H.begin(r6);
              r1[2] = r6;
              r1[3] = r16;
              r21 = r22;
              step = H.next(r21); if (step) { r6 = step.value; } else { r21 = r6 = void 0; };
              r23 = r21;
              r21 = r23 === r16;
              if (r21) { block = 1540; continue; }
              r1[3] = r6;
            case 1540:
              handler = 2313;
              r22 = r1[4];
              r6 = r1[3];
              r22[16] = r6;
              r1[3] = r16;
              r24 = r23;
              if (r21) { block = 1596; continue; }
              r22 = r1[2];
              r6 = r23;
              step = H.next(r6); if (step) { r23 = step.value; } else { r6 = r23 = void 0; };
              r22 = r6 === r16;
              r21 = r22;
              r24 = r6;
              if (r22) { block = 1596; continue; }
              r1[3] = r23;
              r21 = r22;
              r24 = r6;
            case 1596:
              handler = 2313;
              r22 = r1[4];
              r6 = r1[3];
              r22[17] = r6;
              r1[3] = r16;
              r6 = r24;
              if (r21) { block = 1652; continue; }
              r23 = r1[2];
              r22 = r24;
              step = H.next(r22); if (step) { r24 = step.value; } else { r22 = r24 = void 0; };
              r23 = r22 === r16;
              r21 = r23;
              r6 = r22;
              if (r23) { block = 1652; continue; }
              r1[3] = r24;
              r21 = r23;
              r6 = r22;
            case 1652:
              handler = 2313;
              r23 = r1[4];
              r22 = r1[3];
              r23[18] = r22;
              if (r21) { block = 1670; continue; }
              H.close(r6, false);
            case 1670:
              handler = 2313;
              r21 = r1[4];
              r22 = r1[5];
              r23 = r22[0];
              r6 = r22[1];
              r6 = r6[17];
              r6 = Reflect.apply(r23, r16, [r6]);
              r6 = r6.getTaskNotificationPreferences;
              r6 = Reflect.apply(r6, r16, []);
              r21[19] = r6;
              r6 = {permission: null, channels: null, alertingChannels: null, liveActivity: null, targets: null, events: null};
              r23 = r21[16];
              r6.permission = r23;
              r23 = r21[17];
              r23 = r23.channels;
              r23 = r23.length;
              r6.channels = r23;
              r23 = r21[17];
              r25 = r23.channels;
              r24 = r25.filter;
              r23 = make37414(r16);
              r23 = Reflect.apply(r24, r25, [r23]);
              r23 = r23.length;
              r6.alertingChannels = r23;
              r23 = r21[18];
              r6.liveActivity = r23;
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[14];
              r22 = Reflect.apply(r23, r16, [r22]);
              r22 = r22.getNativeTaskMonitorConfigs;
              r22 = Reflect.apply(r22, r16, []);
              r22 = r22.length;
              r6.targets = r22;
              r22 = {completed: null, failed: null, pending: null};
              r23 = r21[19];
              r23 = r23.completed;
              r22.completed = r23;
              r23 = r21[19];
              r23 = r23.failed;
              r22.failed = r23;
              r23 = r21[19];
              r23 = r23.pending;
              r22.pending = r23;
              r6.events = r22;
              r21[10] = r6;
              r1[6] = r17;
            case 1887:
              handler = 2313;
              r6 = r1[4];
              r21 = {at: null, app: null};
              r22 = r6[0];
              r21.at = r22;
              r22 = r6[1];
              r21.app = r22;
              r22 = r6[2];
              if (r22) { block = 1924; continue; }
              r23 = {};
              block = 1941; continue;
            case 1924:
              handler = 2313;
              r22 = {device: null};
              r24 = r6[2];
              r22.device = r24;
              r23 = r22;
            case 1941:
              handler = 2313;
              r22 = r1[5];
              r28 = r21;
              r27 = r23;
              r23 = H.spread(r28, r27);
              r23 = r6[3];
              H.own(r21, "lang", r23);
              r23 = r6[4];
              H.own(r21, "flavor", r23);
              r24 = r22[0];
              r23 = r22[1];
              r23 = r23[18];
              r23 = Reflect.apply(r24, r16, [r23]);
              r23 = r23.readDiagnosticRing;
              r23 = Reflect.apply(r23, r16, []);
              H.own(r21, "errors", r23);
              r23 = r6[8];
              H.own(r21, "lastCrash", r23);
              r23 = r6[15];
              H.own(r21, "lastExit", r23);
              r23 = r6[5];
              H.own(r21, "channel", r23);
              r23 = {at: null, type: null, expensive: null};
              r24 = r6[0];
              r23.at = r24;
              r25 = r22[0];
              r24 = r22[1];
              r24 = r24[19];
              r24 = Reflect.apply(r25, r16, [r24]);
              r24 = r24.currentNetworkType;
              r24 = Reflect.apply(r24, r16, []);
              r23.type = r24;
              r25 = r22[0];
              r24 = r22[1];
              r24 = r24[19];
              r24 = Reflect.apply(r25, r16, [r24]);
              r24 = r24.isExpensiveNetwork;
              r24 = Reflect.apply(r24, r16, []);
              r23.expensive = r24;
              H.own(r21, "network", r23);
              r23 = r6[7];
              H.own(r21, "routeChecks", r23);
              r23 = r6[6];
              H.own(r21, "latency", r23);
              r23 = r6[9];
              H.own(r21, "queue", r23);
              r24 = r22[0];
              r23 = r22[1];
              r23 = r23[20];
              r23 = Reflect.apply(r24, r16, [r23]);
              r23 = r23.transferFailures;
              r24 = Reflect.apply(r23, r16, []);
              r23 = r24.map;
              r25 = r22[0];
              r22 = r22[1];
              r22 = r22[20];
              r22 = Reflect.apply(r25, r16, [r22]);
              r22 = r22.safeTransferFacts;
              r22 = Reflect.apply(r23, r24, [r22]);
              H.own(r21, "transfers", r22);
              r6 = r6[10];
              if (r6) { block = 2231; continue; }
              r6 = {};
              block = 2252; continue;
            case 2231:
              handler = 2313;
              r23 = r1[4];
              r22 = {notifications: null};
              r23 = r23[10];
              r22.notifications = r23;
              r6 = r22;
            case 2252:
              handler = 2313;
              r28 = r21;
              r27 = r6;
              r6 = H.spread(r28, r27);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r21;
              return r6;
            case 2281:
              handler = 2313;
              r1[6] = r17;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 2304:
              handler = 2313;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 2313:
              handler = -1;
              r6 = caught;
              r21 = r1[6];
              if (r17 === r21) { block = 2384; continue; }
              if (r5 === r21) { block = 2375; continue; }
              if (r4 === r21) { block = 2366; continue; }
              if (r7 === r21) { block = 2357; continue; }
              if (r18 === r21) { block = 2348; continue; }
              r1[7] = r19;
              block = 78; continue;
            case 2348:
              handler = -1;
              r1[7] = r20;
              block = 78; continue;
            case 2357:
              handler = -1;
              r1[7] = r7;
              block = 78; continue;
            case 2366:
              handler = -1;
              r1[7] = r4;
              block = 78; continue;
            case 2375:
              handler = -1;
              r1[7] = r5;
              block = 78; continue;
            case 2384:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 2393:
              handler = -1;
              if (r3 === r5) { block = 2425; continue; }
              if (r3 === r4) { block = 2413; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 2413:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 2425:
              handler = -1;
              throw r0;
            case 2427:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
              r28 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r28);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34078 · ?anon_0_
  function make34078(env) {
    return H.capture(function fn34078() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[0];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 240; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 203; continue; }
              handler = 192;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 183; continue; }
              if (r3 === r4) { block = 164; continue; }
              r9 = env.p;
              r7 = r9[15];
              if (r7) { block = 145; continue; }
              r5 = H.scope(r9);
              r8 = r9[2];
              r11 = r8.default;
              r10 = void 0;
              r8 = make37415(r5);
              r8 = Reflect.apply(r11, r10, [r8]);
              r8 = Reflect.apply(r8, r10, []);
              r5[0] = r8;
              r9[15] = r8;
              r9 = make37416(r5);
              r5 = r8.then;
              r5 = Reflect.apply(r5, r8, [r9, r9]);
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r8;
              return r5;
            case 145:
              handler = 192;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 164:
              handler = 192;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 183:
              handler = 192;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 192:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 203:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 238; continue; }
              if (r3 === r4) { block = 226; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 226:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 238:
              handler = -1;
              throw r0;
            case 240:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r13 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r13);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34079 · ?anon_0_
  function make34079(env) {
    return H.capture(function fn34079() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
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
              if (r0 === r4) { block = 380; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 343; continue; }
              handler = 332;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 235; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 332;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 332;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 121:
              handler = 332;
              if (r3 === r5) { block = 226; continue; }
              if (r3 === r4) { block = 207; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[23];
              r9 = void 0;
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.shareFileToOtherApp;
              r7 = r7[0];
              r7 = r7.path;
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 207:
              handler = 332;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 226:
              handler = 332;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 235:
              handler = 332;
              r5 = 1;
              if (r3 === r5) { block = 323; continue; }
              if (r3 === r4) { block = 304; continue; }
              r7 = env.p;
              r1[1] = r7;
              r9 = H.scope(null);
              r1[0] = r9;
              r8 = void 0;
              r9[0] = r8;
              r7 = r7[16];
              r7 = Reflect.apply(r7, r8, []);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 304:
              handler = 332;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 323:
              handler = 332;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 332:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 343:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 378; continue; }
              if (r3 === r4) { block = 366; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 366:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 378:
              handler = -1;
              throw r0;
            case 380:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r11 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r11);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34080 · ?anon_0_
  function make34080(env) {
    return H.capture(function fn34080() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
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
              if (r0 === r4) { block = 342; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 305; continue; }
              handler = 294;
              r2 = r4;
              r1[2] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 201; continue; }
              r5 = 1;
              if (r3 === r5) { block = 192; continue; }
              if (r3 === r4) { block = 173; continue; }
              r5 = r1[0];
              r5[0] = r0;
              r7 = {uri: null, name: null, type: "text/plain", size: null};
              r8 = r5[0];
              r10 = r8.path;
              r8 = globalThis;
              r8 = H.globalValue("HermesInternal");
              r9 = r8.concat;
              r8 = "file://";
              r8 = Reflect.apply(r9, r8, [r10]);
              r7.uri = r8;
              r8 = r5[0];
              r8 = r8.name;
              r7.name = r8;
              r5 = r5[0];
              r5 = r5.bytes;
              r7.size = r5;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 173:
              handler = 294;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 192:
              handler = 294;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 201:
              handler = 294;
              r5 = 1;
              if (r3 === r5) { block = 285; continue; }
              if (r3 === r4) { block = 266; continue; }
              r7 = H.scope(null);
              r1[0] = r7;
              r8 = void 0;
              r7[0] = r8;
              r7 = env.p;
              r7 = r7[16];
              r7 = Reflect.apply(r7, r8, []);
              r1[1] = r5;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 266:
              handler = 294;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 285:
              handler = 294;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 294:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 305:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 340; continue; }
              if (r3 === r4) { block = 328; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 328:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 340:
              handler = -1;
              throw r0;
            case 342:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
              r11 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r11);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34081 · ?anon_0_
  function make34081(env) {
    return H.capture(function fn34081() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[0];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 287; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = env.p;
              r8 = void 0;
              if (r6 === r7) { block = 253; continue; }
            case 49:
              handler = 225;
              r2 = r4;
              r1[0] = r4;
              r6 = r1[1];
              if (r10 === r6) { block = 150; continue; }
              if (r5 === r6) { block = 131; continue; }
              if (r3 === r5) { block = 122; continue; }
              if (r3 === r4) { block = 99; continue; }
              r1[2] = r10;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 99:
              handler = 225;
              r1[2] = r10;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 122:
              handler = 225;
              r2 = r7;
              r1[0] = r7;
              throw r0;
            case 131:
              handler = 225;
              r1[2] = r10;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 150:
              handler = 225;
              if (r3 === r5) { block = 216; continue; }
              if (r3 === r4) { block = 197; continue; }
              r1[2] = r5;
              r6 = r9[19];
              r11 = Reflect.apply(r6, r8, []);
              r1[1] = r4;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 197:
              handler = 225;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 216:
              handler = 225;
              r2 = r7;
              r1[0] = r7;
              throw r0;
            case 225:
              handler = -1;
              r6 = caught;
              r11 = r1[2];
              if (r10 === r11) { block = 244; continue; }
              r1[1] = r5;
              block = 49; continue;
            case 244:
              handler = -1;
              r2 = r7;
              r1[0] = r7;
              throw r6;
            case 253:
              handler = -1;
              if (r3 === r5) { block = 285; continue; }
              if (r3 === r4) { block = 273; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 273:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 285:
              handler = -1;
              throw r0;
            case 287:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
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

  // F37408
  function make37408(env) {
    return H.capture(function fn37408() {
      return void 0;
    }, env);
  }

  // F37409
  function make37409(env) {
    return H.capture(function fn37409(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const global_setTimeout = H.globalValue("setTimeout");
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const value = env[0];
      const value2 = Reflect.apply(get_max, global_Math, [1, value]);
      const value3 = make38562(scope);
      const value4 = global_setTimeout(value3, value2);
      env[1] = value4;
      return void 0;
    }, env);
  }

  // F37410
  function make37410(env) {
    return H.capture(function fn37410(arg1) {
      var r0, r1, r2, r3;
      r2 = arg1;
      r0 = null;
      r0 = r2 == r0;
      r3 = void 0;
      if (!(r0)) {
        r3 = r2.deviceId;
      }
      r1 = "";
      if (!(!(typeof r3 === "string"))) {
        r1 = r2.deviceId;
      }
      return r1;
    }, env);
  }

  // F37411
  function make37411(env) {
    return H.capture(function fn37411() {
      return null;
    }, env);
  }

  // F37412
  function make37412(env) {
    return H.capture(function fn37412(arg1) {
      var r0, r1, r2, r3;
      r1 = arg1;
      r0 = null;
      r0 = r1 == r0;
      r3 = void 0;
      if (!(r0)) {
        r3 = r1.deviceId;
      }
      r2 = "";
      if (!(!(typeof r3 === "string"))) {
        r2 = r1.deviceId;
      }
      r1 = env;
      r1 = r1[13];
      r0 = r2 === r1;
      return r0;
    }, env);
  }

  // F37413
  function make37413(env) {
    return H.capture(function fn37413() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      scope[2] = 0;
      return H.generator(make38563(scope));
    }, env);
  }

  // F37414
  function make37414(env) {
    return H.capture(function fn37414(arg1) {
      const get_importance = arg1.importance;
      return get_importance > 0;
    }, env);
  }

  // F37415
  function make37415(env) {
    return H.capture(function fn37415() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make38564(scope));
    }, env);
  }

  // F37416 · clear
  function make37416(env) {
    return H.capture(function clear() {
      var r0, r1, r2, r3;
      r1 = env.p;
      r3 = r1[15];
      r2 = env;
      r2 = r2[0];
      if (!(!(r3 === r2))) {
        r0 = null;
        r1[15] = r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F38562
  function make38562(env) {
    return H.capture(function fn38562() {
      const value = env[0];
      return value(null);
    }, env);
  }

  // F38563 · ?anon_0_
  function make38563(env) {
    return H.capture(function fn38563() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[0];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 375; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = void 0;
              r8 = env.p;
              r10 = r8.p;
              r9 = "on";
              r8 = "off";
              if (r6 === r7) { block = 341; continue; }
            case 61:
              handler = 313;
              r2 = r4;
              r1[0] = r4;
              r6 = r1[1];
              if (r12 === r6) { block = 175; continue; }
              if (r5 === r6) { block = 152; continue; }
              if (r3 === r5) { block = 143; continue; }
              if (r3 === r4) { block = 120; continue; }
              r13 = r8;
              if (!r0) { block = 97; continue; }
              r13 = r9;
            case 97:
              handler = 313;
              r1[2] = r12;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r13;
              return r6;
            case 120:
              handler = 313;
              r1[2] = r12;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 143:
              handler = 313;
              r2 = r7;
              r1[0] = r7;
              throw r0;
            case 152:
              handler = 313;
              r1[2] = r12;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: "unknown", done: true};
              return r6;
            case 175:
              handler = 313;
              if (r3 === r5) { block = 304; continue; }
              if (r3 === r4) { block = 285; continue; }
              r13 = r10[0];
              r6 = r10[1];
              r14 = r6[16];
              r14 = Reflect.apply(r13, r11, [r14]);
              r14 = r14.canUseLiveActivity;
              r14 = Reflect.apply(r14, r11, []);
              if (r14) { block = 235; continue; }
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r14 = {value: "unsupported", done: true};
              return r14;
            case 235:
              handler = 313;
              r1[2] = r5;
              r6 = r6[16];
              r6 = Reflect.apply(r13, r11, [r6]);
              r6 = r6.getLiveActivityEnabled;
              r13 = Reflect.apply(r6, r11, []);
              r1[1] = r4;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r13;
              return r6;
            case 285:
              handler = 313;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 304:
              handler = 313;
              r2 = r7;
              r1[0] = r7;
              throw r0;
            case 313:
              handler = -1;
              r6 = caught;
              r13 = r1[2];
              if (r12 === r13) { block = 332; continue; }
              r1[1] = r5;
              block = 61; continue;
            case 332:
              handler = -1;
              r2 = r7;
              r1[0] = r7;
              throw r6;
            case 341:
              handler = -1;
              if (r3 === r5) { block = 373; continue; }
              if (r3 === r4) { block = 361; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 361:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 373:
              handler = -1;
              throw r0;
            case 375:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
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

  // F38564 · ?anon_0_
  function make38564(env) {
    return H.capture(function fn38564() {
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
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1007; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r19 = 0;
              r18 = env.p;
              r17 = void 0;
              r16 = globalThis;
              r15 = r18.p;
              r14 = "/";
              r13 = "";
              r12 = 4;
              r11 = "utf8";
              r10 = 6;
              r9 = "misc.diag.failed";
              r8 = 5;
              if (r6 === r7) { block = 973; continue; }
            case 82:
              handler = 932;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[4];
              if (r19 === r6) { block = 750; continue; }
              if (r5 === r6) { block = 569; continue; }
              if (r4 === r6) { block = 487; continue; }
              if (r7 === r6) { block = 432; continue; }
              if (r12 === r6) { block = 315; continue; }
              if (r8 === r6) { block = 275; continue; }
              if (r3 === r5) { block = 266; continue; }
              if (r3 === r4) { block = 243; continue; }
              r1[3] = r19;
              r6 = r1[1];
              r21 = r1[2];
              r20 = {name: null, path: null, bytes: null};
              r22 = r6[0];
              r20.name = r22;
              r22 = r6[3];
              r20.path = r22;
              r21 = r21.p;
              r22 = r21[0];
              r21 = r21[1];
              r21 = r21[21];
              r21 = Reflect.apply(r22, r17, [r21]);
              r21 = r21.diagnosticTextBytes;
              r6 = r6[1];
              r6 = Reflect.apply(r21, r17, [r6]);
              r20.bytes = r6;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r20;
              return r6;
            case 243:
              handler = 932;
              r1[3] = r19;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 266:
              handler = 932;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 275:
              handler = 932;
              if (r3 === r5) { block = 306; continue; }
              if (!(r3 === r4)) { block = 394; continue; }
              r1[3] = r19;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 306:
              handler = 932;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 315:
              handler = 932;
              if (r3 === r5) { block = 423; continue; }
              if (r3 === r4) { block = 400; continue; }
              if (r0) { block = 394; continue; }
              r6 = r1[1];
              r20 = r1[2];
              r20 = r20.p;
              r20 = r20[3];
              r20 = r20.default;
              r21 = r20.fs;
              r20 = r21.mkdir;
              r6 = r6[2];
              r20 = Reflect.apply(r20, r21, [r6]);
              r1[4] = r8;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r20;
              return r6;
            case 394:
              handler = 932;
              r1[3] = r19;
              block = 491; continue;
            case 400:
              handler = 932;
              r1[3] = r19;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 423:
              handler = 932;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 432:
              handler = 932;
              r6 = r1[2];
              r1[3] = r19;
              r6 = r6.p;
              r20 = r6[0];
              r6 = r6[1];
              r6 = r6[22];
              r6 = Reflect.apply(r20, r17, [r6]);
              r6 = r6.LocalizedError;
              r20 = void 0;
              r26 = r20;
              r25 = r9;
              r6 = Reflect.construct(r6, [r25]);
              r6 = H.isObject(r6) ? r6 : r20;
              throw r6;
            case 487:
              handler = 932;
              r1[3] = r19;
            case 491:
              handler = 932;
              r6 = r1[1];
              r20 = r1[2];
              r1[3] = r4;
              r20 = r20.p;
              r20 = r20[3];
              r20 = r20.default;
              r22 = r20.fs;
              r21 = r22.writeFile;
              r20 = r6[3];
              r6 = r6[1];
              r20 = Reflect.apply(r21, r22, [r20, r6, r11]);
              r1[4] = r10;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r20;
              return r6;
            case 569:
              handler = 932;
              if (r3 === r5) { block = 741; continue; }
              if (r3 === r4) { block = 722; continue; }
              r21 = r1[0];
              r20 = r1[1];
              r6 = r1[2];
              r21 = Reflect.apply(r21, r17, [r0]);
              r20[1] = r21;
              r6 = r6.p;
              r6 = r6[6];
              r6 = Reflect.apply(r6, r17, []);
              r20[2] = r6;
              r22 = r20[2];
              r21 = r20[0];
              r6 = H.globalValue("HermesInternal");
              r6 = r6.concat;
              r6 = Reflect.apply(r6, r13, [r22, r14, r21]);
              r20[3] = r6;
              r6 = r1[1];
              r20 = r1[2];
              r1[3] = r5;
              r20 = r20.p;
              r20 = r20[3];
              r20 = r20.default;
              r21 = r20.fs;
              r20 = r21.exists;
              r6 = r6[2];
              r20 = Reflect.apply(r20, r21, [r6]);
              r1[4] = r12;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r20;
              return r6;
            case 722:
              handler = 932;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 741:
              handler = 932;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 750:
              handler = 932;
              if (r3 === r5) { block = 923; continue; }
              if (r3 === r4) { block = 904; continue; }
              r1[2] = r18;
              r21 = H.scope(null);
              r1[1] = r21;
              r21[0] = r17;
              r21[1] = r17;
              r21[2] = r17;
              r21[3] = r17;
              r20 = H.globalValue("Date");
              r6 = r20.now;
              r20 = Reflect.apply(r6, r20, []);
              r22 = r15[0];
              r6 = r15[1];
              r6 = r6[21];
              r6 = Reflect.apply(r22, r17, [r6]);
              r6 = r6.diagnosticBundleName;
              r6 = Reflect.apply(r6, r17, [r20]);
              r21[0] = r6;
              r21 = r15[0];
              r6 = r15[1];
              r6 = r6[21];
              r6 = Reflect.apply(r21, r17, [r6]);
              r6 = r6.buildBundleText;
              r1[0] = r6;
              r6 = r15[13];
              r20 = Reflect.apply(r6, r17, [r20]);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r20;
              return r6;
            case 904:
              handler = 932;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 923:
              handler = 932;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 932:
              handler = -1;
              r6 = caught;
              r20 = r1[3];
              if (r19 === r20) { block = 964; continue; }
              if (r5 === r20) { block = 955; continue; }
              r1[4] = r7;
              block = 82; continue;
            case 955:
              handler = -1;
              r1[4] = r4;
              block = 82; continue;
            case 964:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 973:
              handler = -1;
              if (r3 === r5) { block = 1005; continue; }
              if (r3 === r4) { block = 993; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 993:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1005:
              handler = -1;
              throw r0;
            case 1007:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  return make2392(void 0);
};
