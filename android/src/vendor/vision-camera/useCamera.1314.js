// Metro 1314 · useCamera
module.exports = function(H) {
  // F1315
  function make1315(env) {
    return H.capture(function module1314(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[3] = make9969(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useCamera = make9970(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F9969 · defaultOnErrorHandler
  function make9969(env) {
    return H.capture(function defaultOnErrorHandler(arg1) {
      return void 0;
    }, env);
  }

  // F9970 · useCamera
  function make9970(env) {
    return H.capture(function useCamera(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45;
      r4 = arg1;
      r11 = r4.isActive;
      r22 = r4.device;
      r18 = r4.outputs;
      r0 = void 0;
      if (!(!(r18 === r0))) {
        r18 = [];
      }
      r27 = H.scope(null);
      r27[0] = r18;
      r26 = r4.constraints;
      r25 = r4.onSessionConfigSelected;
      r29 = r4.mirrorMode;
      r28 = r4.onConfigured;
      r24 = r4.allowBackgroundAudioPlayback;
      r23 = r4.allowHapticsAndSystemSoundsPlayback;
      r8 = r4.orientationSource;
      if (!(!(r8 === r0))) {
        r8 = "device";
      }
      r3 = env;
      r17 = r4.onStarted;
      r16 = r4.onStopped;
      r6 = r4.onError;
      if (!(!(r6 === r0))) {
        r6 = r3[3];
      }
      r15 = r4.onInterruptionStarted;
      r14 = r4.onInterruptionEnded;
      r12 = r4.onSubjectAreaChanged;
      r31 = r4.onUIRotationChanged;
      r20 = r4.enableDistortionCorrection;
      r19 = r4.enableLowLightBoost;
      r21 = r4.enableSmoothAutoFocus;
      r10 = r4.zoom;
      r27[1] = r10;
      r9 = r4.exposure;
      r27[2] = r9;
      r5 = r4.torchMode;
      r27[3] = r0;
      r27[4] = r0;
      r27[5] = r0;
      r7 = r3[0];
      r4 = r3[1];
      r13 = r4[1];
      r13 = Reflect.apply(r7, r0, [r13]);
      r30 = r13.useCameraSession;
      r13 = {enableMultiCamSupport: false, onError: null};
      r13.onError = r6;
      r13 = Reflect.apply(r30, r0, [r13]);
      r32 = "custom";
      r30 = void 0;
      if (!(r8 === r32)) {
        r30 = r8;
      }
      r8 = r4[2];
      r8 = Reflect.apply(r7, r0, [r8]);
      r8 = r8.useOrientation;
      r30 = Reflect.apply(r8, r0, [r30]);
      r27[3] = r30;
      r8 = r3[2];
      r33 = r8.useEffect;
      r32 = [];
      r32[0] = r30;
      r32[1] = r18;
      r3 = make22395(r27);
      r3 = Reflect.apply(r33, r0, [r3, r32]);
      r3 = r4[2];
      r3 = Reflect.apply(r7, r0, [r3]);
      r32 = r3.useOrientation;
      r1 = null;
      r2 = r31 != r1;
      r3 = void 0;
      if (r2) {
        r3 = "interface";
      }
      r3 = Reflect.apply(r32, r0, [r3]);
      r32 = r4[3];
      r32 = Reflect.apply(r7, r0, [r32]);
      r32 = r32.getUIRotation;
      if (!(!(r30 == r1))) {
        r30 = "up";
      }
      if (!(!(r3 == r1))) {
        r3 = "up";
      }
      r3 = Reflect.apply(r32, r0, [r30, r3]);
      r27[4] = r3;
      r30 = r4[4];
      r30 = Reflect.apply(r7, r0, [r30]);
      r30 = r30.useStableCallback;
      r31 = Reflect.apply(r30, r0, [r31]);
      r27[5] = r31;
      r30 = r8.useEffect;
      r8 = [];
      r8[0] = r31;
      r8[1] = r3;
      r3 = make22396(r27);
      r3 = Reflect.apply(r30, r0, [r3, r8]);
      r3 = r4[5];
      r3 = Reflect.apply(r7, r0, [r3]);
      r8 = r3.useCameraController;
      r3 = {mirrorMode: null, onConfigured: null, getInitialExposureBias: null, getInitialZoom: null, constraints: null, onSessionConfigSelected: null, allowBackgroundAudioPlayback: null, allowHapticsAndSystemSoundsPlayback: null, onError: null};
      r3.mirrorMode = r29;
      r3.onConfigured = r28;
      r28 = make22397(r27);
      r3.getInitialExposureBias = r28;
      r27 = make22398(r27);
      r3.getInitialZoom = r27;
      r3.constraints = r26;
      r3.onSessionConfigSelected = r25;
      r3.allowBackgroundAudioPlayback = r24;
      r3.allowHapticsAndSystemSoundsPlayback = r23;
      r3.onError = r6;
      r38 = void 0;
      r37 = r13;
      r36 = r22;
      r35 = r18;
      r34 = r3;
      r3 = Reflect.apply(r8, r38, [r37, r36, r35, r34]);
      r8 = r4[6];
      r8 = Reflect.apply(r7, r0, [r8]);
      r18 = r8.useCameraControllerConfiguration;
      r8 = {enableSmoothAutoFocus: null, enableDistortionCorrection: null, enableLowLightBoost: null};
      r8.enableSmoothAutoFocus = r21;
      r8.enableDistortionCorrection = r20;
      r8.enableLowLightBoost = r19;
      r8 = Reflect.apply(r18, r0, [r3, r8, r6]);
      r1 = r3 != r1;
      r8 = r4[7];
      r8 = Reflect.apply(r7, r0, [r8]);
      r8 = r8.useCameraSessionIsRunning;
      if (r11) {
        r11 = r1;
      }
      r8 = Reflect.apply(r8, r0, [r13, r11, r6]);
      r8 = r4[8];
      r8 = Reflect.apply(r7, r0, [r8]);
      r11 = r8.useListenerSubscription;
      r8 = "addOnStartedListener";
      r8 = Reflect.apply(r11, r0, [r13, r8, r17]);
      r8 = r4[8];
      r8 = Reflect.apply(r7, r0, [r8]);
      r11 = r8.useListenerSubscription;
      r8 = "addOnStoppedListener";
      r8 = Reflect.apply(r11, r0, [r13, r8, r16]);
      r8 = r4[8];
      r8 = Reflect.apply(r7, r0, [r8]);
      r11 = r8.useListenerSubscription;
      r8 = "addOnErrorListener";
      r8 = Reflect.apply(r11, r0, [r13, r8, r6]);
      r8 = r4[8];
      r8 = Reflect.apply(r7, r0, [r8]);
      r11 = r8.useListenerSubscription;
      r8 = "addOnInterruptionStartedListener";
      r8 = Reflect.apply(r11, r0, [r13, r8, r15]);
      r8 = r4[8];
      r8 = Reflect.apply(r7, r0, [r8]);
      r11 = r8.useListenerSubscription;
      r8 = "addOnInterruptionEndedListener";
      r8 = Reflect.apply(r11, r0, [r13, r8, r14]);
      r8 = r4[8];
      r8 = Reflect.apply(r7, r0, [r8]);
      r11 = r8.useListenerSubscription;
      r8 = "addSubjectAreaChangedListener";
      r8 = Reflect.apply(r11, r0, [r3, r8, r12]);
      r8 = r4[9];
      r8 = Reflect.apply(r7, r0, [r8]);
      r8 = r8.useZoomUpdater;
      r8 = Reflect.apply(r8, r0, [r3, r10, r6]);
      r8 = r4[10];
      r8 = Reflect.apply(r7, r0, [r8]);
      r8 = r8.useExposureUpdater;
      r8 = Reflect.apply(r8, r0, [r3, r9, r6]);
      r4 = r4[11];
      r4 = Reflect.apply(r7, r0, [r4]);
      r4 = r4.useTorchModeUpdater;
      r4 = Reflect.apply(r4, r0, [r3, r5, r6]);
      return r3;
    }, env);
  }

  // F22395
  function make22395(env) {
    return H.capture(function fn22395() {
      var r0, r1, r2, r3, r4, r5, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = env;
              r1 = r3[3];
              r0 = null;
              if (r1 == r0) { block = 62; continue; }
              r0 = r3[0];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 25:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 60; continue; }
              handler = 53;
              r4 = r3[3];
              r5.outputOrientation = r4;
              block = 25; continue;
            case 53:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 60:
              handler = -1;
              return r0;
            case 62:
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

  // F22396
  function make22396(env) {
    return H.capture(function fn22396() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = r1[5];
      r0 = null;
      if (!(r2 == r0)) {
        r1 = r1[4];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F22397 · getInitialExposureBias
  function make22397(env) {
    return H.capture(function getInitialExposureBias() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r3 = r1[2];
      r0 = null;
      r0 = r3 == r0;
      r1 = void 0;
      if (!(r0)) {
        r1 = r3;
        if (!(typeof r1 === "number")) {
          r2 = r3.get;
          r1 = Reflect.apply(r2, r3, []);
        }
      }
      return r1;
    }, env);
  }

  // F22398 · getInitialZoom
  function make22398(env) {
    return H.capture(function getInitialZoom() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r3 = r1[1];
      r0 = null;
      r0 = r3 == r0;
      r1 = void 0;
      if (!(r0)) {
        r1 = r3;
        if (!(typeof r1 === "number")) {
          r2 = r3.get;
          r1 = Reflect.apply(r2, r3, []);
        }
      }
      return r1;
    }, env);
  }

  return make1315(void 0);
};
