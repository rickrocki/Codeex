// Metro 1323 · useCameraControllerConfiguration
module.exports = function(H) {
  // F1324
  function make1324(env) {
    return H.capture(function module1323(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useCameraControllerConfiguration = make9980(scope);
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

  // F9980 · useCameraControllerConfiguration
  function make9980(env) {
    return H.capture(function useCameraControllerConfiguration(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = env[3];
      const get_useMemo = value.useMemo;
      const get_enableDistortionCorrection = arg2.enableDistortionCorrection;
      const value2 = [];
      value2[0] = get_enableDistortionCorrection;
      const get_enableLowLightBoost = arg2.enableLowLightBoost;
      value2[1] = get_enableLowLightBoost;
      const get_enableSmoothAutoFocus = arg2.enableSmoothAutoFocus;
      value2[2] = get_enableSmoothAutoFocus;
      const value3 = make22415(scope);
      const value4 = get_useMemo(value3, value2);
      scope[2] = value4;
      const value5 = env[0];
      const value6 = env[1];
      const value7 = value6[3];
      const value8 = value5(value7);
      const get_useStableCallback = value8.useStableCallback;
      const value9 = get_useStableCallback(arg3);
      scope[3] = value9;
      const get_useEffect = value.useEffect;
      const value10 = [];
      value10[0] = value4;
      value10[1] = arg1;
      value10[2] = value9;
      const value11 = make22416(scope);
      get_useEffect(value11, value10);
      return void 0;
    }, env);
  }

  // F22415
  function make22415(env) {
    return H.capture(function fn22415() {
      const value = {enableDistortionCorrection: null, enableLowLightBoost: null, enableSmoothAutoFocus: null};
      const value2 = env[1];
      const get_enableDistortionCorrection = value2.enableDistortionCorrection;
      value.enableDistortionCorrection = get_enableDistortionCorrection;
      const get_enableLowLightBoost = value2.enableLowLightBoost;
      value.enableLowLightBoost = get_enableLowLightBoost;
      const get_enableSmoothAutoFocus = value2.enableSmoothAutoFocus;
      value.enableSmoothAutoFocus = get_enableSmoothAutoFocus;
      return value;
    }, env);
  }

  // F22416
  function make22416(env) {
    return H.capture(function fn22416() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[0];
      r0 = null;
      if (!(r2 == r0)) {
        r2 = globalThis;
        r3 = H.globalValue("Object");
        r2 = r3.values;
        r1 = r1[2];
        r3 = Reflect.apply(r2, r3, [r1]);
        r2 = r3.every;
        r0 = void 0;
        r1 = make31607(r0);
        r1 = Reflect.apply(r2, r3, [r1]);
        if (!(r1)) {
          r1 = H.scope(env);
          r2 = env.p;
          r2 = r2[2];
          r3 = r2.default;
          r2 = make36435(r1);
          r2 = Reflect.apply(r3, r0, [r2]);
          r1[0] = r2;
          r1 = make36436(r1);
          r1 = Reflect.apply(r1, r0, []);
          return r0;
        }
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F31607
  function make31607(env) {
    return H.capture(function fn31607(arg1) {
      return arg1 == null;
    }, env);
  }

  // F36435
  function make36435(env) {
    return H.capture(function fn36435() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[4] = 0;
      scope[3] = 0;
      return H.generator(make38224(scope));
    }, env);
  }

  // F36436 · load
  function make36436(env) {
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

  // F38224 · ?anon_0_
  function make38224(env) {
    return H.capture(function fn38224() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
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
              if (r0 === r4) { block = 324; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r12 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = env.p;
              r9 = r10.p;
              r8 = void 0;
              if (r12 === r7) { block = 290; continue; }
            case 53:
              handler = 255;
              r2 = r4;
              r1[4] = r4;
              r12 = r1[1];
              if (r11 === r12) { block = 165; continue; }
              if (r5 === r12) { block = 118; continue; }
              if (r3 === r5) { block = 109; continue; }
              if (r3 === r4) { block = 86; continue; }
              r1[3] = r11;
              block = 146; continue;
            case 86:
              handler = 255;
              r1[3] = r11;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 109:
              handler = 255;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 118:
              handler = 255;
              r12 = r1[0];
              r13 = r1[2];
              r6 = r13;
              r1[3] = r11;
              r12 = r12.p;
              r12 = r12[3];
              r12 = Reflect.apply(r12, r8, [r13]);
            case 146:
              handler = 255;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r12 = {value: void 0, done: true};
              return r12;
            case 165:
              handler = 255;
              if (r3 === r5) { block = 246; continue; }
              if (r3 === r4) { block = 227; continue; }
              r1[0] = r10;
              r1[3] = r5;
              r14 = r9[0];
              r13 = r14.configure;
              r12 = r9[2];
              r13 = Reflect.apply(r13, r14, [r12]);
              r1[1] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r12 = {value: null, done: false};
              r12.value = r13;
              return r12;
            case 227:
              handler = 255;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 246:
              handler = 255;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 255:
              handler = -1;
              r12 = caught;
              r6 = r12;
              r1[2] = r12;
              r12 = r1[3];
              if (r11 === r12) { block = 281; continue; }
              r1[1] = r5;
              block = 53; continue;
            case 281:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 290:
              handler = -1;
              if (r3 === r5) { block = 322; continue; }
              if (r3 === r4) { block = 310; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 310:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 322:
              handler = -1;
              throw r0;
            case 324:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  return make1324(void 0);
};
