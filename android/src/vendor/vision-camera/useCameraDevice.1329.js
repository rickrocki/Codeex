// Metro 1329 · useCameraDevice
module.exports = function(H) {
  // F1330
  function make1330(env) {
    return H.capture(function module1329(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useCameraDevice = make9986(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F9986 · useCameraDevice
  function make9986(env) {
    return H.capture(function useCameraDevice(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r3 = env;
      r4 = H.scope(env);
      r8 = arg1;
      r4[0] = r8;
      r12 = arg2;
      r4[1] = r12;
      r10 = r3[0];
      r6 = r3[1];
      r5 = r6[1];
      r0 = void 0;
      r5 = Reflect.apply(r10, r0, [r5]);
      r5 = r5.useCameraDeviceFactory;
      r9 = Reflect.apply(r5, r0, []);
      r4[2] = r9;
      r3 = r3[2];
      r11 = r3.useMemo;
      r5 = globalThis;
      r7 = H.globalValue("JSON");
      r5 = r7.stringify;
      r5 = Reflect.apply(r5, r7, [r12]);
      r7 = [];
      r7[0] = r5;
      r5 = make22422(r4);
      r5 = Reflect.apply(r11, r0, [r5, r7]);
      r4[3] = r5;
      r7 = r3.useRef;
      r7 = Reflect.apply(r7, r0, [r0]);
      r4[4] = r7;
      r1 = null;
      if (!(r9 == r1)) {
        r6 = r6[2];
        r6 = Reflect.apply(r10, r0, [r6]);
        r6 = r6.getCameraDevice;
        r6 = Reflect.apply(r6, r0, [r9, r8, r5]);
        r2 = r6 == r1;
        r11 = void 0;
        if (!(r2)) {
          r11 = r6.id;
        }
        r12 = r7.current;
        r1 = r12 == r1;
        r10 = void 0;
        if (!(r1)) {
          r10 = r12.id;
        }
        if (!(r11 === r10)) {
          r7.current = r6;
        }
      }
      r7 = r3.useCallback;
      r6 = [];
      r6[0] = r9;
      r6[1] = r8;
      r6[2] = r5;
      r5 = make22423(r4);
      r5 = Reflect.apply(r7, r0, [r5, r6]);
      r7 = r3.useCallback;
      r6 = [];
      r4 = make22424(r4);
      r4 = Reflect.apply(r7, r0, [r4, r6]);
      r3 = r3.useSyncExternalStore;
      r3 = Reflect.apply(r3, r0, [r5, r4]);
      return r3;
    }, env);
  }

  // F22422
  function make22422(env) {
    return H.capture(function fn22422() {
      return env[1];
    }, env);
  }

  // F22423
  function make22423(env) {
    return H.capture(function fn22423(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = H.scope(env);
      r2 = arg1;
      r1[0] = r2;
      r2 = env;
      r4 = r2[2];
      r0 = null;
      if (!(r4 == r0)) {
        r3 = r4.addOnCameraDevicesChangedListener;
        r2 = make31612(r1);
        r2 = Reflect.apply(r3, r4, [r2]);
        r1[1] = r2;
        r1 = make31613(r1);
        return r1;
      }
      r0 = void 0;
      r1 = make31611(r0);
      return r1;
    }, env);
  }

  // F22424
  function make22424(env) {
    return H.capture(function fn22424() {
      const value = env[4];
      return value.current;
    }, env);
  }

  // F31611
  function make31611(env) {
    return H.capture(function fn31611() {
      return void 0;
    }, env);
  }

  // F31612
  function make31612(env) {
    return H.capture(function fn31612() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = env.p.p;
      r4 = r3[0];
      r3 = r3[1];
      r3 = r3[2];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r7 = r3.getCameraDevice;
      r3 = env.p;
      r6 = r3[2];
      r5 = r3[0];
      r4 = r3[3];
      r5 = Reflect.apply(r7, r0, [r6, r5, r4]);
      r1 = null;
      r2 = r5 == r1;
      r6 = void 0;
      if (!(r2)) {
        r6 = r5.id;
      }
      r4 = r3[4];
      r7 = r4.current;
      r1 = r7 == r1;
      r3 = void 0;
      if (!(r1)) {
        r3 = r7.id;
      }
      if (!(r6 === r3)) {
        r3 = env;
        r4.current = r5;
        r3 = r3[0];
        r3 = Reflect.apply(r3, r0, []);
      }
      return r0;
    }, env);
  }

  // F31613
  function make31613(env) {
    return H.capture(function fn31613() {
      const value = env[1];
      const get_remove = value.remove;
      return Reflect.apply(get_remove, value, []);
    }, env);
  }

  return make1330(void 0);
};
