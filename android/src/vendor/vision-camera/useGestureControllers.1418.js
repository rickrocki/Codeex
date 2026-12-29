// Metro 1418 · useGestureControllers
module.exports = function(H) {
  // F1419
  function make1419(env) {
    return H.capture(function module1418(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useGestureControllers = make10006(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F10006 · useGestureControllers
  function make10006(env) {
    return H.capture(function useGestureControllers(arg1) {
      const scope = H.scope(env);
      const get_controller = arg1.controller;
      scope[0] = get_controller;
      const get_enableNativeTapToFocusGesture = arg1.enableNativeTapToFocusGesture;
      scope[1] = get_enableNativeTapToFocusGesture;
      const get_enableNativeZoomGesture = arg1.enableNativeZoomGesture;
      scope[2] = get_enableNativeZoomGesture;
      scope[3] = void 0;
      const value = env[2];
      const get_useMemo = value.useMemo;
      const value2 = [];
      value2[0] = get_enableNativeTapToFocusGesture;
      value2[1] = get_enableNativeZoomGesture;
      const value3 = make22451(scope);
      const value4 = get_useMemo(value3, value2);
      scope[3] = value4;
      const get_useEffect = value.useEffect;
      const value5 = [];
      value5[0] = get_controller;
      value5[1] = value4;
      const value6 = make22452(scope);
      get_useEffect(value6, value5);
      return value4;
    }, env);
  }

  // F22451
  function make22451(env) {
    return H.capture(function fn22451() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r1 = [];
      r3 = r2[1];
      if (r3) {
        r4 = r1.push;
        r3 = env.p;
        r5 = r3[0];
        r3 = r3[1];
        r3 = r3[1];
        r0 = void 0;
        r3 = Reflect.apply(r5, r0, [r3]);
        r5 = r3.VisionCamera;
        r3 = r5.createTapToFocusGestureController;
        r3 = Reflect.apply(r3, r5, []);
        r3 = Reflect.apply(r4, r1, [r3]);
      }
      r2 = r2[2];
      if (r2) {
        r3 = r1.push;
        r2 = env.p;
        r4 = r2[0];
        r2 = r2[1];
        r2 = r2[1];
        r0 = void 0;
        r2 = Reflect.apply(r4, r0, [r2]);
        r4 = r2.VisionCamera;
        r2 = r4.createZoomGestureController;
        r2 = Reflect.apply(r2, r4, []);
        r2 = Reflect.apply(r3, r1, [r2]);
      }
      return r1;
    }, env);
  }

  // F22452
  function make22452(env) {
    return H.capture(function fn22452() {
      var r0, r1, r2, r3, r4, r5, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = env;
              r0 = r3[3];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 15:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 48; continue; }
              handler = 41;
              r4 = r3[0];
              r5.controller = r4;
              block = 15; continue;
            case 41:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 48:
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

  return make1419(void 0);
};
