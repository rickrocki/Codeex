// Metro 1317 · useOrientation
module.exports = function(H) {
  // F1318
  function make1318(env) {
    return H.capture(function module1317(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useOrientation = make9973(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F9973 · useOrientation
  function make9973(env) {
    return H.capture(function useOrientation(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = env;
      r4 = H.scope(null);
      r6 = r3[0];
      r5 = r3[1];
      r5 = r5[1];
      r0 = void 0;
      r5 = Reflect.apply(r6, r0, [r5]);
      r6 = r5.useOrientationManager;
      r5 = arg1;
      r5 = Reflect.apply(r6, r0, [r5]);
      r4[0] = r5;
      r3 = r3[2];
      r7 = r3.useRef;
      r1 = null;
      r2 = r5 == r1;
      r6 = void 0;
      if (!(r2)) {
        r6 = r5.currentOrientation;
      }
      r7 = Reflect.apply(r7, r0, [r6]);
      r4[1] = r7;
      r1 = r5 == r1;
      r6 = void 0;
      if (!(r1)) {
        r6 = r5.currentOrientation;
      }
      r7.current = r6;
      r7 = r3.useCallback;
      r6 = [];
      r6[0] = r5;
      r5 = make22402(r4);
      r5 = Reflect.apply(r7, r0, [r5, r6]);
      r7 = r3.useCallback;
      r6 = [];
      r4 = make22403(r4);
      r4 = Reflect.apply(r7, r0, [r4, r6]);
      r3 = r3.useSyncExternalStore;
      r3 = Reflect.apply(r3, r0, [r5, r4, r4]);
      return r3;
    }, env);
  }

  // F22402
  function make22402(env) {
    return H.capture(function fn22402(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = H.scope(env);
      r3 = arg1;
      r2[0] = r3;
      r4 = r1[0];
      r0 = null;
      if (!(r4 == r0)) {
        r3 = r4.startOrientationUpdates;
        r2 = make31603(r2);
        r2 = Reflect.apply(r3, r4, [r2]);
        r1 = make31604(r1);
        return r1;
      }
      r0 = void 0;
      r1 = make31602(r0);
      return r1;
    }, env);
  }

  // F22403
  function make22403(env) {
    return H.capture(function fn22403() {
      const value = env[1];
      return value.current;
    }, env);
  }

  // F31602
  function make31602(env) {
    return H.capture(function fn31602() {
      return void 0;
    }, env);
  }

  // F31603
  function make31603(env) {
    return H.capture(function fn31603(arg1) {
      const get_p = env.p;
      const value = get_p[1];
      value.current = arg1;
      const value2 = env[0];
      value2();
      return void 0;
    }, env);
  }

  // F31604
  function make31604(env) {
    return H.capture(function fn31604() {
      const value = env[0];
      const get_stopOrientationUpdates = value.stopOrientationUpdates;
      return Reflect.apply(get_stopOrientationUpdates, value, []);
    }, env);
  }

  return make1318(void 0);
};
