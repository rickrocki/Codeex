// Metro 1340 · useCameraPermission
module.exports = function(H) {
  // F1341
  function make1341(env) {
    return H.capture(function module1340(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useCameraPermission = void 0;
      exports.useMicrophonePermission = void 0;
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
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      scope[4] = imported4;
      const scope2 = H.scope(scope);
      scope2[0] = make9996(scope);
      scope2[1] = make9997(scope);
      exports.useCameraPermission = make22445(scope2);
      const scope3 = H.scope(scope);
      scope3[0] = make9998(scope);
      scope3[1] = make9999(scope);
      exports.useMicrophonePermission = make22445(scope3);
      return void 0;
    }, env);
  }

  // F9996
  function make9996(env) {
    return H.capture(function fn9996() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_VisionCamera = value4.VisionCamera;
      return get_VisionCamera.cameraPermissionStatus;
    }, env);
  }

  // F9997
  function make9997(env) {
    return H.capture(function fn9997() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_VisionCamera = value4.VisionCamera;
      const get_requestCameraPermission = get_VisionCamera.requestCameraPermission;
      return Reflect.apply(get_requestCameraPermission, get_VisionCamera, []);
    }, env);
  }

  // F9998
  function make9998(env) {
    return H.capture(function fn9998() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_VisionCamera = value4.VisionCamera;
      return get_VisionCamera.microphonePermissionStatus;
    }, env);
  }

  // F9999
  function make9999(env) {
    return H.capture(function fn9999() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_VisionCamera = value4.VisionCamera;
      const get_requestMicrophonePermission = get_VisionCamera.requestMicrophonePermission;
      return Reflect.apply(get_requestMicrophonePermission, get_VisionCamera, []);
    }, env);
  }

  // F22445
  function make22445(env) {
    return H.capture(function fn22445() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      r4 = env.p;
      r6 = r4[3];
      r5 = r6.useState;
      r3 = env;
      r3 = r3[0];
      r0 = void 0;
      r5 = Reflect.apply(r5, r0, [r3]);
      r3 = r5;
      r7 = H.begin(r3);
      r5 = r3;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r5 = r7;
      r1 = r5 === r0;
      r5 = void 0;
      if (!(r1)) {
        r5 = r8;
      }
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r3 = step.value; } else { r7 = r3 = void 0; };
        r9 = r7;
        r2 = r9 === r0;
        r8 = void 0;
        r1 = r2;
        if (!(r2)) {
          r8 = r3;
          r1 = r2;
        }
      }
      r3 = H.scope(env);
      r3[0] = r8;
      if (!(r1)) {
        H.close(r7, false);
      }
      r9 = r6.useEffect;
      r8 = [];
      r7 = make31621(r3);
      r7 = Reflect.apply(r9, r0, [r7, r8]);
      r6 = r6.useCallback;
      r4 = r4[2];
      r4 = r4.default;
      r3 = make31622(r3);
      r4 = Reflect.apply(r4, r0, [r3]);
      r3 = [];
      r4 = Reflect.apply(r6, r0, [r4, r3]);
      r3 = {status: null, requestPermission: null, hasPermission: null, canRequestPermission: null};
      r3.status = r5;
      r3.requestPermission = r4;
      r4 = "authorized";
      r0 = r5 === r4;
      r3.hasPermission = r0;
      r4 = "not-determined";
      r0 = r5 === r4;
      r3.canRequestPermission = r0;
      return r3;
    }, env);
  }

  // F31621
  function make31621(env) {
    return H.capture(function fn31621() {
      const scope = H.scope(env);
      const value = env.p.p;
      const value2 = value[4];
      const get_AppState = value2.AppState;
      const get_addEventListener = get_AppState.addEventListener;
      const value3 = make36441(env);
      const value4 = Reflect.apply(get_addEventListener, get_AppState, ["change", value3]);
      scope[0] = value4;
      return make36442(scope);
    }, env);
  }

  // F31622
  function make31622(env) {
    return H.capture(function fn31622() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make36443(scope));
    }, env);
  }

  // F36441
  function make36441(env) {
    return H.capture(function fn36441(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = "active";
      r1 = arg1;
      if (!(!(r1 === r2))) {
        r1 = env;
        r2 = r1[0];
        r1 = env.p;
        r1 = r1[0];
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, []);
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F36442
  function make36442(env) {
    return H.capture(function fn36442() {
      const value = env[0];
      const get_remove = value.remove;
      return Reflect.apply(get_remove, value, []);
    }, env);
  }

  // F36443 · ?anon_0_
  function make36443(env) {
    return H.capture(function fn36443() {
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
              if (r0 === r4) { block = 314; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 277; continue; }
              handler = 266;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 165; continue; }
              r5 = 1;
              if (r3 === r5) { block = 156; continue; }
              if (r3 === r4) { block = 137; continue; }
              r5 = r1[0];
              r7 = r1[1];
              r8 = r7.p;
              r8 = r8[0];
              r9 = void 0;
              r8 = Reflect.apply(r8, r9, []);
              r5[0] = r8;
              r8 = r7[0];
              r7 = r5[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r7 = r5[0];
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = "authorized";
              r7 = r7 === r5;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 137:
              handler = 266;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 156:
              handler = 266;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 165:
              handler = 266;
              r5 = 1;
              if (r3 === r5) { block = 257; continue; }
              if (r3 === r4) { block = 238; continue; }
              r7 = env.p;
              r1[1] = r7;
              r9 = H.scope(null);
              r1[0] = r9;
              r8 = void 0;
              r9[0] = r8;
              r7 = r7.p;
              r7 = r7[1];
              r7 = Reflect.apply(r7, r8, []);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 238:
              handler = 266;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 257:
              handler = 266;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 266:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 277:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 312; continue; }
              if (r3 === r4) { block = 300; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 300:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 312:
              handler = -1;
              throw r0;
            case 314:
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

  return make1341(void 0);
};
