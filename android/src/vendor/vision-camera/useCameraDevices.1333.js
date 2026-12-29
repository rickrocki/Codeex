// Metro 1333 · useCameraDevices
module.exports = function(H) {
  // F1334
  function make1334(env) {
    return H.capture(function module1333(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useCameraDevices = make9990(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F9990 · useCameraDevices
  function make9990(env) {
    return H.capture(function useCameraDevices() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = env;
      r4 = H.scope(null);
      r6 = r3[0];
      r5 = r3[1];
      r5 = r5[1];
      r1 = void 0;
      r5 = Reflect.apply(r6, r1, [r5]);
      r5 = r5.useCameraDeviceFactory;
      r5 = Reflect.apply(r5, r1, []);
      r4[0] = r5;
      r3 = r3[2];
      r7 = r3.useRef;
      r6 = [];
      r7 = Reflect.apply(r7, r1, [r6]);
      r4[1] = r7;
      r2 = null;
      if (!(r5 == r2)) {
        r6 = r7.current;
        r6 = r6.length;
        r0 = 0;
        if (!(!(r6 === r0))) {
          r6 = r5.cameraDevices;
          r7.current = r6;
        }
      }
      r7 = r3.useCallback;
      r6 = [];
      r6[0] = r5;
      r5 = make22431(r4);
      r5 = Reflect.apply(r7, r1, [r5, r6]);
      r7 = r3.useCallback;
      r6 = [];
      r4 = make22432(r4);
      r4 = Reflect.apply(r7, r1, [r4, r6]);
      r3 = r3.useSyncExternalStore;
      r3 = Reflect.apply(r3, r1, [r5, r4]);
      return r3;
    }, env);
  }

  // F22431
  function make22431(env) {
    return H.capture(function fn22431(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = H.scope(env);
      r2 = arg1;
      r1[0] = r2;
      r2 = env;
      r4 = r2[0];
      r0 = null;
      if (!(r4 == r0)) {
        r3 = r4.addOnCameraDevicesChangedListener;
        r2 = make31617(r1);
        r2 = Reflect.apply(r3, r4, [r2]);
        r1[1] = r2;
        r1 = make31618(r1);
        return r1;
      }
      r0 = void 0;
      r1 = make31616(r0);
      return r1;
    }, env);
  }

  // F22432
  function make22432(env) {
    return H.capture(function fn22432() {
      const value = env[1];
      return value.current;
    }, env);
  }

  // F31616
  function make31616(env) {
    return H.capture(function fn31616() {
      return void 0;
    }, env);
  }

  // F31617
  function make31617(env) {
    return H.capture(function fn31617(arg1) {
      const get_p = env.p;
      const value = get_p[1];
      value.current = arg1;
      const value2 = env[0];
      value2();
      return void 0;
    }, env);
  }

  // F31618
  function make31618(env) {
    return H.capture(function fn31618() {
      const value = env[1];
      const get_remove = value.remove;
      return Reflect.apply(get_remove, value, []);
    }, env);
  }

  return make1334(void 0);
};
