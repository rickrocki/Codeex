// Metro 1327 · useExposureUpdater
module.exports = function(H) {
  // F1328
  function make1328(env) {
    return H.capture(function module1327(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useExposureUpdater = make9984(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F9984 · useExposureUpdater
  function make9984(env) {
    return H.capture(function useExposureUpdater(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_useStableCallback = value4.useStableCallback;
      const value5 = get_useStableCallback(arg3);
      scope[2] = value5;
      const value6 = env[2];
      const get_useEffect = value6.useEffect;
      const value7 = [];
      value7[0] = arg1;
      value7[1] = arg2;
      value7[2] = value5;
      const value8 = make22420(scope);
      get_useEffect(value8, value7);
      return void 0;
    }, env);
  }

  // F22420
  function make22420(env) {
    return H.capture(function fn22420() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r1 = env;
      r4 = r1[0];
      r0 = null;
      if (!(r4 == r0)) {
        r3 = r1[1];
        if (!(r3 == r0)) {
          if (!(typeof r3 === "number")) {
            r2 = H.scope(null);
            r6 = r4.setExposureBias;
            r5 = r3.get;
            r5 = Reflect.apply(r5, r3, []);
            r7 = Reflect.apply(r6, r4, [r5]);
            r6 = r7.catch;
            r5 = r1[2];
            r5 = Reflect.apply(r6, r7, [r5]);
            r5 = env.p;
            r6 = r5[0];
            r5 = r5[1];
            r5 = r5[2];
            r0 = void 0;
            r5 = Reflect.apply(r6, r0, [r5]);
            r7 = r5.VisionCameraWorkletsProxy;
            r6 = r7.bindUIUpdatesToController;
            r5 = "setExposureBias";
            r5 = Reflect.apply(r6, r7, [r3, r4, r5]);
            r2[0] = r5;
            r2 = make31610(r2);
            return r2;
          }
          r2 = r4.setExposureBias;
          r3 = Reflect.apply(r2, r4, [r3]);
          r2 = r3.catch;
          r1 = r1[2];
          r1 = Reflect.apply(r2, r3, [r1]);
          r0 = void 0;
          return r0;
        }
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F31610
  function make31610(env) {
    return H.capture(function fn31610() {
      const value = env[0];
      const get_remove = value.remove;
      return Reflect.apply(get_remove, value, []);
    }, env);
  }

  return make1328(void 0);
};
