// Metro 2582 · useChatMux
module.exports = function(H) {
  // F2583
  function make2583(env) {
    return H.capture(function module2582(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useChatMux = make17529(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F17529 · useChatMux
  function make17529(env) {
    return H.capture(function useChatMux(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = env;
      r5 = H.scope(env);
      r8 = arg1;
      r5[0] = r8;
      r4 = r2[0];
      r3 = r2[1];
      r3 = r3[1];
      r1 = void 0;
      r3 = Reflect.apply(r4, r1, [r3]);
      r3 = r3.c;
      r0 = 3;
      r7 = Reflect.apply(r3, r1, [r0]);
      r3 = r7[0];
      if (!(!(r3 === r8))) {
        r4 = r7[1];
        r3 = r7[2];
      } else {
        r5 = make27913(r5);
        r6 = [];
        r6[0] = r8;
        r0 = 0;
        r7[r0] = r8;
        r0 = 1;
        r7[r0] = r5;
        r0 = 2;
        r7[r0] = r6;
        r3 = r6;
        r4 = r5;
      }
      r2 = r2[2];
      r2 = r2.useEffect;
      r2 = Reflect.apply(r2, r1, [r4, r3]);
      return r1;
    }, env);
  }

  // F27913 · t0
  function make27913(env) {
    return H.capture(function t0() {
      const scope = H.scope(env);
      const value = env[0];
      const get_muxRetain = value.muxRetain;
      const value2 = Reflect.apply(get_muxRetain, value, []);
      scope[0] = value2;
      const get_muxWarm = value.muxWarm;
      Reflect.apply(get_muxWarm, value, []);
      const get_p = env.p;
      const value3 = get_p[0];
      const value4 = get_p[1];
      const value5 = value4[2];
      const value6 = value3(value5);
      const get_subscribeNetworkChange = value6.subscribeNetworkChange;
      const value7 = make34542(env);
      const value8 = get_subscribeNetworkChange(value7);
      scope[1] = value8;
      const value9 = value4[3];
      const value10 = value3(value9);
      const get_onAppResume = value10.onAppResume;
      const value11 = make34543(env);
      const value12 = get_onAppResume(value11);
      scope[2] = value12;
      const get_watchRoutes = value.watchRoutes;
      const value13 = make34544(env);
      const value14 = Reflect.apply(get_watchRoutes, value, [value13]);
      scope[3] = value14;
      return make34545(scope);
    }, env);
  }

  // F34542
  function make34542(env) {
    return H.capture(function fn34542(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = "lost";
      r2 = arg1;
      if (!(r2 === r3)) {
        r3 = r1[0];
        r2 = r3.muxWarm;
        r0 = true;
        r2 = Reflect.apply(r2, r3, [r0]);
      } else {
        r2 = r1[0];
        r1 = r2.muxPause;
        r1 = Reflect.apply(r1, r2, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F34543
  function make34543(env) {
    return H.capture(function fn34543() {
      const value = env[0];
      const get_muxWarm = value.muxWarm;
      return Reflect.apply(get_muxWarm, value, [true]);
    }, env);
  }

  // F34544
  function make34544(env) {
    return H.capture(function fn34544(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = arg1;
      if (r1) {
        r1 = env;
        r2 = r1[0];
        r1 = r2.muxWarm;
        r0 = true;
        r1 = Reflect.apply(r1, r2, [r0]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F34545
  function make34545(env) {
    return H.capture(function fn34545() {
      const value = env[0];
      value();
      const value2 = env[1];
      value2();
      const value3 = env[2];
      value3();
      const value4 = env[3];
      value4();
      return void 0;
    }, env);
  }

  return make2583(void 0);
};
