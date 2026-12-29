// Metro 1320 · useCameraController
module.exports = function(H) {
  // F1321
  function make1321(env) {
    return H.capture(function module1320(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useCameraController = make9976(scope);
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

  // F9976 · useCameraController
  function make9976(env) {
    return H.capture(function useCameraController(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, step;
      r4 = H.scope(env);
      r16 = arg1;
      r4[0] = r16;
      r18 = arg2;
      r4[1] = r18;
      r3 = arg4;
      r17 = r3.mirrorMode;
      r0 = void 0;
      if (!(!(r17 === r0))) {
        r17 = "auto";
      }
      r4[2] = r17;
      r8 = r3.constraints;
      if (!(!(r8 === r0))) {
        r8 = [];
      }
      r6 = env;
      r9 = r3.onSessionConfigSelected;
      r15 = r3.allowBackgroundAudioPlayback;
      r4[3] = r15;
      r14 = r3.allowHapticsAndSystemSoundsPlayback;
      r4[4] = r14;
      r11 = r3.getInitialExposureBias;
      r20 = r3.onError;
      r12 = r3.onConfigured;
      r10 = r3.getInitialZoom;
      r4[5] = r0;
      r4[6] = r0;
      r4[7] = r0;
      r4[8] = r0;
      r4[9] = r0;
      r4[10] = r0;
      r4[11] = r0;
      r4[12] = r0;
      r4[13] = r0;
      r5 = r6[3];
      r3 = r5.useState;
      r3 = Reflect.apply(r3, r0, []);
      r19 = r3;
      r7 = H.begin(r19);
      r3 = r19;
      step = H.next(r7); if (step) { r13 = step.value; } else { r7 = r13 = void 0; };
      r3 = r7;
      r1 = r3 === r0;
      r3 = void 0;
      if (!(r1)) {
        r3 = r13;
      }
      r13 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r19 = step.value; } else { r7 = r19 = void 0; };
        r21 = r7;
        r2 = r21 === r0;
        r13 = void 0;
        r1 = r2;
        if (!(r2)) {
          r13 = r19;
          r1 = r2;
        }
      }
      r4[5] = r13;
      if (!(r1)) {
        H.close(r7, false);
      }
      r13 = arg3;
      r19 = r6[0];
      r6 = r6[1];
      r7 = r6[3];
      r7 = Reflect.apply(r19, r0, [r7]);
      r7 = r7.useMemoizedArray;
      r13 = Reflect.apply(r7, r0, [r13]);
      r4[6] = r13;
      r7 = r6[4];
      r7 = Reflect.apply(r19, r0, [r7]);
      r7 = r7.useStableCallback;
      r1 = null;
      if (!(!(r11 == r1))) {
        r11 = make22405(r0);
      }
      r11 = Reflect.apply(r7, r0, [r11]);
      r4[7] = r11;
      r7 = r6[4];
      r7 = Reflect.apply(r19, r0, [r7]);
      r7 = r7.useStableCallback;
      if (!(!(r10 == r1))) {
        r10 = make22406(r0);
      }
      r10 = Reflect.apply(r7, r0, [r10]);
      r4[8] = r10;
      r7 = r6[4];
      r7 = Reflect.apply(r19, r0, [r7]);
      r7 = r7.useStableCallback;
      if (!(!(r12 == r1))) {
        r12 = make22407(r0);
      }
      r12 = Reflect.apply(r7, r0, [r12]);
      r4[9] = r12;
      r7 = r6[4];
      r7 = Reflect.apply(r19, r0, [r7]);
      r7 = r7.useStableCallback;
      if (!(!(r9 == r1))) {
        r9 = make22408(r0);
      }
      r9 = Reflect.apply(r7, r0, [r9]);
      r4[10] = r9;
      r7 = r6[4];
      r7 = Reflect.apply(r19, r0, [r7]);
      r7 = r7.useStableCallback;
      r7 = Reflect.apply(r7, r0, [r20]);
      r4[11] = r7;
      r6 = r6[5];
      r6 = Reflect.apply(r19, r0, [r6]);
      r6 = r6.useMemoizedConstraints;
      r6 = Reflect.apply(r6, r0, [r8]);
      r4[12] = r6;
      r19 = r5.useMemo;
      r8 = [];
      r8[0] = r6;
      r8[1] = r13;
      r6 = make22409(r4);
      r8 = Reflect.apply(r19, r0, [r6, r8]);
      r4[13] = r8;
      r6 = r5.useEffect;
      r5 = [];
      r5[0] = r18;
      r5[1] = r17;
      r5[2] = r16;
      r5[3] = r15;
      r5[4] = r14;
      r5[5] = r13;
      r5[6] = r12;
      r5[7] = r11;
      r5[8] = r10;
      r5[9] = r9;
      r5[10] = r8;
      r5[11] = r7;
      r4 = make22410(r4);
      r4 = Reflect.apply(r6, r0, [r4, r5]);
      return r3;
    }, env);
  }

  // F22405
  function make22405(env) {
    return H.capture(function fn22405() {
      return void 0;
    }, env);
  }

  // F22406
  function make22406(env) {
    return H.capture(function fn22406() {
      return void 0;
    }, env);
  }

  // F22407
  function make22407(env) {
    return H.capture(function fn22407() {
      return void 0;
    }, env);
  }

  // F22408
  function make22408(env) {
    return H.capture(function fn22408() {
      return void 0;
    }, env);
  }

  // F22409
  function make22409(env) {
    return H.capture(function fn22409() {
      const value = env[12];
      const value2 = [];
      const value3 = H.append(value2, value, 0);
      const value4 = env[6];
      const get_map = value4.map;
      const value5 = make31605(void 0);
      const value6 = Reflect.apply(get_map, value4, [value5]);
      H.append(value2, value6, value3);
      return value2;
    }, env);
  }

  // F22410
  function make22410(env) {
    return H.capture(function fn22410() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r2 = r1[0];
      r0 = null;
      if (!(r2 == r0)) {
        r2 = H.scope(env);
        r0 = false;
        r2[0] = r0;
        r3 = H.scope(r2);
        r0 = void 0;
        r3[0] = r0;
        r4 = env.p;
        r4 = r4[2];
        r5 = r4.default;
        r4 = make36433(r3);
        r4 = Reflect.apply(r5, r0, [r4]);
        r3[0] = r4;
        r3 = make36434(r3);
        r3 = Reflect.apply(r3, r0, []);
        r2 = make31606(r2);
        return r2;
      }
      r1 = r1[5];
      r0 = void 0;
      r1 = Reflect.apply(r1, r0, [r0]);
      return r0;
    }, env);
  }

  // F31605
  function make31605(env) {
    return H.capture(function fn31605(arg1) {
      const value = {resolutionBias: null};
      value.resolutionBias = arg1;
      return value;
    }, env);
  }

  // F31606
  function make31606(env) {
    return H.capture(function fn31606() {
      env[0] = true;
      return void 0;
    }, env);
  }

  // F36433
  function make36433(env) {
    return H.capture(function fn36433() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make38223(scope));
    }, env);
  }

  // F36434 · load
  function make36434(env) {
    return H.capture(function load() {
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

  // F38223 · ?anon_0_
  function make38223(env) {
    return H.capture(function fn38223() {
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
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 638; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r13 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = void 0;
              r10 = null;
              r9 = env.p;
              r8 = r9.p.p;
              if (r13 === r7) { block = 604; continue; }
            case 55:
              handler = 569;
              r2 = r4;
              r1[5] = r4;
              r13 = r1[4];
              if (r12 === r13) { block = 271; continue; }
              if (r5 === r13) { block = 238; continue; }
              if (r3 === r5) { block = 229; continue; }
              if (r3 === r4) { block = 206; continue; }
              r13 = r1[0];
              r14 = r1[1];
              r13[0] = r0;
              r15 = r14.p;
              r15 = r15[0];
              if (r15) { block = 164; continue; }
              r14 = r14.p.p;
              r14 = r14[9];
              if (r14 == r10) { block = 130; continue; }
              r14 = Reflect.apply(r14, r11, []);
            case 130:
              handler = 569;
              r14 = r1[0];
              r15 = r1[1];
              r15 = r15.p.p;
              r15 = r15[5];
              r14 = r14[0];
              r14 = r14[0];
              r14 = Reflect.apply(r15, r11, [r14]);
              block = 518; continue;
            case 164:
              handler = 569;
              r15 = r13[0];
              r14 = r15.forEach;
              r13 = make38854(r11);
              r13 = Reflect.apply(r14, r15, [r13]);
              r1[3] = r12;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {value: void 0, done: true};
              return r13;
            case 206:
              handler = 569;
              r1[3] = r12;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 229:
              handler = 569;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 238:
              handler = 569;
              r13 = r1[1];
              r14 = r1[2];
              r6 = r14;
              r1[3] = r12;
              r13 = r13.p.p;
              r13 = r13[11];
              r13 = Reflect.apply(r13, r11, [r14]);
              block = 522; continue;
            case 271:
              handler = 569;
              if (r3 === r5) { block = 560; continue; }
              if (r3 === r4) { block = 541; continue; }
              r1[1] = r9;
              r13 = H.scope(r8);
              r1[0] = r13;
              r13[0] = r11;
              r1[3] = r5;
              r14 = r8[1];
              if (r14 == r10) { block = 487; continue; }
              r16 = r8[0];
              r15 = r16.configure;
              r13 = {input: null, outputs: null, constraints: null, initialExposureBias: null, initialZoom: null, onSessionConfigSelected: null};
              r13.input = r14;
              r18 = r8[6];
              r17 = r18.map;
              r14 = make38853(r8);
              r14 = Reflect.apply(r17, r18, [r14]);
              r13.outputs = r14;
              r14 = r8[13];
              r13.constraints = r14;
              r17 = r8[7];
              r18 = r17 == r10;
              r14 = void 0;
              if (r18) { block = 391; continue; }
              r14 = Reflect.apply(r17, r11, []);
            case 391:
              handler = 569;
              r13.initialExposureBias = r14;
              r17 = r8[8];
              r18 = r17 == r10;
              r14 = void 0;
              if (r18) { block = 412; continue; }
              r14 = Reflect.apply(r17, r11, []);
            case 412:
              handler = 569;
              r13.initialZoom = r14;
              r14 = r8[10];
              r13.onSessionConfigSelected = r14;
              r14 = [];
              r14[0] = r13;
              r13 = {allowBackgroundAudioPlayback: null, allowHapticsAndSystemSoundsPlayback: null};
              r17 = r8[3];
              r13.allowBackgroundAudioPlayback = r17;
              r17 = r8[4];
              r13.allowHapticsAndSystemSoundsPlayback = r17;
              r14 = Reflect.apply(r15, r16, [r14, r13]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 487:
              handler = 569;
              r16 = r8[0];
              r15 = r16.configure;
              r14 = {};
              r13 = [];
              r13 = Reflect.apply(r15, r16, [r13, r14]);
              r13 = r8[5];
              r13 = Reflect.apply(r13, r11, [r11]);
            case 518:
              handler = 569;
              r1[3] = r12;
            case 522:
              handler = 569;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {value: void 0, done: true};
              return r13;
            case 541:
              handler = 569;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 560:
              handler = 569;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 569:
              handler = -1;
              r13 = caught;
              r6 = r13;
              r1[2] = r13;
              r13 = r1[3];
              if (r12 === r13) { block = 595; continue; }
              r1[4] = r5;
              block = 55; continue;
            case 595:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 604:
              handler = -1;
              if (r3 === r5) { block = 636; continue; }
              if (r3 === r4) { block = 624; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 624:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 636:
              handler = -1;
              throw r0;
            case 638:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F38853
  function make38853(env) {
    return H.capture(function fn38853(arg1) {
      const value = {output: null, mirrorMode: null};
      value.output = arg1;
      const value2 = env[2];
      value.mirrorMode = value2;
      return value;
    }, env);
  }

  // F38854
  function make38854(env) {
    return H.capture(function fn38854(arg1) {
      const get_dispose = arg1.dispose;
      Reflect.apply(get_dispose, arg1, []);
      return void 0;
    }, env);
  }

  return make1321(void 0);
};
