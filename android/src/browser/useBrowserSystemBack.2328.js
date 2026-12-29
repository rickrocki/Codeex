// Metro 2328 · useBrowserSystemBack
module.exports = function(H) {
  // F2329
  function make2329(env) {
    return H.capture(function module2328(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useBrowserSystemBack = make16264(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F16264 · useBrowserSystemBack
  function make16264(env) {
    return H.capture(function useBrowserSystemBack(arg1) {
      const scope = H.scope(env);
      const value = env[2];
      const get_useRef = value.useRef;
      const get_canGoBack = arg1.canGoBack;
      const value2 = get_useRef(get_canGoBack);
      scope[0] = value2;
      const get_canGoBack2 = arg1.canGoBack;
      value2.current = get_canGoBack2;
      const get_useRef2 = value.useRef;
      const get_onBack = arg1.onBack;
      const value3 = get_useRef2(get_onBack);
      scope[1] = value3;
      const get_onBack2 = arg1.onBack;
      value3.current = get_onBack2;
      const get_enabled = arg1.enabled;
      const value4 = get_enabled !== false;
      scope[2] = value4;
      const get_useEffect = value.useEffect;
      const value5 = [];
      value5[0] = value4;
      const value6 = make26781(scope);
      get_useEffect(value6, value5);
      const get_useEffect2 = value.useEffect;
      const value7 = [];
      value7[0] = value4;
      const get_canGoBack3 = arg1.canGoBack;
      value7[1] = get_canGoBack3;
      const value8 = make26782(env);
      get_useEffect2(value8, value7);
      return void 0;
    }, env);
  }

  // F26781
  function make26781(env) {
    return H.capture(function fn26781() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = env;
      r1 = r5[2];
      r0 = void 0;
      if (!(r1)) {
        return r0;
      }
      r2 = H.scope(env);
      r3 = env.p;
      r4 = r3[0];
      r3 = r3[1];
      r6 = r3[1];
      r6 = Reflect.apply(r4, r0, [r6]);
      r6 = r6.getSystemBackHandler;
      r6 = Reflect.apply(r6, r0, []);
      r2[0] = r6;
      r6 = {canGoBack: null, goBack: null, animate: null};
      r7 = make33893(r5);
      r6.canGoBack = r7;
      r5 = make33894(r5);
      r6.goBack = r5;
      r5 = make33895(r2);
      r6.animate = r5;
      r5 = r3[1];
      r5 = Reflect.apply(r4, r0, [r5]);
      r7 = r5.registerBackSurface;
      r5 = r3[2];
      r5 = Reflect.apply(r4, r0, [r5]);
      r5 = r5.EDGE_SWIPE_OVERLAY;
      r5 = Reflect.apply(r7, r0, [r5]);
      r2[1] = r5;
      r5 = r3[1];
      r5 = Reflect.apply(r4, r0, [r5]);
      r5 = r5.setSystemBackHandler;
      r5 = Reflect.apply(r5, r0, [r6]);
      r3 = r3[1];
      r3 = Reflect.apply(r4, r0, [r3]);
      r3 = r3.refreshSystemBack;
      r3 = Reflect.apply(r3, r0, []);
      r2 = make33896(r2);
      return r2;
    }, env);
  }

  // F26782
  function make26782(env) {
    return H.capture(function fn26782() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_refreshSystemBack = value4.refreshSystemBack;
      get_refreshSystemBack();
      return void 0;
    }, env);
  }

  // F33893 · canGoBack
  function make33893(env) {
    return H.capture(function canGoBack() {
      const value = env[0];
      return value.current;
    }, env);
  }

  // F33894 · goBack
  function make33894(env) {
    return H.capture(function goBack() {
      const value = env[1];
      const get_current = value.current;
      Reflect.apply(get_current, value, []);
      return void 0;
    }, env);
  }

  // F33895 · animate
  function make33895(env) {
    return H.capture(function animate() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r4 = r2[0];
      r0 = null;
      r1 = r4 == r0;
      r2 = void 0;
      if (!(r1)) {
        r3 = r4.animate;
        r2 = Reflect.apply(r3, r4, []);
      }
      if (!(!(r2 == r0))) {
        r2 = true;
      }
      return r2;
    }, env);
  }

  // F33896
  function make33896(env) {
    return H.capture(function fn33896() {
      const value = env[1];
      value();
      const value2 = env.p.p;
      const value3 = value2[0];
      const value4 = value2[1];
      const value5 = value4[1];
      const value6 = value3(value5);
      const get_setSystemBackHandler = value6.setSystemBackHandler;
      const value7 = env[0];
      get_setSystemBackHandler(value7);
      const value8 = value4[1];
      const value9 = value3(value8);
      const get_refreshSystemBack = value9.refreshSystemBack;
      get_refreshSystemBack();
      return void 0;
    }, env);
  }

  return make2329(void 0);
};
