// Metro 2496 · usePreviousCrash
module.exports = function(H) {
  // F2497
  function make2497(env) {
    return H.capture(function module2496(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.usePreviousCrash = make17132(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      scope[3] = false;
      return void 0;
    }, env);
  }

  // F17132 · usePreviousCrash
  function make17132(env) {
    return H.capture(function usePreviousCrash(arg1) {
      const scope = H.scope(env);
      const get_enabled = arg1.enabled;
      scope[0] = get_enabled;
      const get_onOpen = arg1.onOpen;
      scope[1] = void 0;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_useT = value4.useT;
      const value5 = get_useT();
      const value6 = env[2];
      const get_useRef = value6.useRef;
      const value7 = {t: null, onOpen: null};
      value7.t = value5;
      value7.onOpen = get_onOpen;
      const value8 = get_useRef(value7);
      scope[1] = value8;
      const value9 = {t: null, onOpen: null};
      value9.t = value5;
      value9.onOpen = get_onOpen;
      value8.current = value9;
      const get_useEffect = value6.useEffect;
      const value10 = [];
      value10[0] = get_enabled;
      const value11 = make27462(scope);
      get_useEffect(value11, value10);
      return void 0;
    }, env);
  }

  // F27462
  function make27462(env) {
    return H.capture(function fn27462() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r1 = r1[0];
      if (r1) {
        r2 = env.p;
        r0 = r2[3];
        if (!(r0)) {
          r1 = H.scope(env);
          r0 = false;
          r1[0] = r0;
          r3 = r2[0];
          r2 = r2[1];
          r2 = r2[2];
          r0 = void 0;
          r2 = Reflect.apply(r3, r0, [r2]);
          r2 = r2.readPreviousCrashRecord;
          r5 = Reflect.apply(r2, r0, []);
          r4 = r5.then;
          r3 = make34316(r0);
          r2 = make34315(r1);
          r2 = Reflect.apply(r4, r5, [r2, r3]);
          r1 = make34317(r1);
          return r1;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F34315
  function make34315(env) {
    return H.capture(function fn34315(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = env.p.p;
      r6 = H.scope(r2);
      r1 = arg1;
      r6[0] = r1;
      r3 = env;
      r0 = r3[0];
      if (!(r0)) {
        r0 = r2[3];
        if (!(r0)) {
          r0 = null;
          if (!(r1 === r0)) {
            r3 = r1.acknowledged;
            if (!(r3)) {
              r0 = true;
              r2[3] = r0;
              r3 = env.p;
              r3 = r3[1];
              r3 = r3.current;
              r9 = r3.t;
              r3 = r3.onOpen;
              r6[1] = r3;
              r3 = r2[0];
              r2 = r2[1];
              r4 = r2[3];
              r0 = void 0;
              r4 = Reflect.apply(r3, r0, [r4]);
              r5 = r4.showToast;
              r4 = {text: null, tone: "warn", holdMs: 8000, actions: null};
              r7 = "misc.crash.previous";
              r7 = Reflect.apply(r9, r0, [r7]);
              r4.text = r7;
              r7 = {label: null, onPress: null};
              r8 = "misc.crash.previousAction";
              r8 = Reflect.apply(r9, r0, [r8]);
              r7.label = r8;
              r6 = make37561(r6);
              r7.onPress = r6;
              r6 = [];
              r6[0] = r7;
              r4.actions = r6;
              r4 = Reflect.apply(r5, r0, [r4]);
              r2 = r2[2];
              r2 = Reflect.apply(r3, r0, [r2]);
              r2 = r2.acknowledgeCrashRecord;
              r1 = r1.at;
              r1 = Reflect.apply(r2, r0, [r1]);
              return r0;
            }
          }
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F34316
  function make34316(env) {
    return H.capture(function fn34316() {
      return void 0;
    }, env);
  }

  // F34317
  function make34317(env) {
    return H.capture(function fn34317() {
      env[0] = true;
      return void 0;
    }, env);
  }

  // F37561 · onPress
  function make37561(env) {
    return H.capture(function onPress() {
      const value = env[1];
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[2];
      const value5 = value2(value4);
      const get_crashReportText = value5.crashReportText;
      const value6 = env[0];
      const value7 = get_crashReportText(value6);
      return value(value7);
    }, env);
  }

  return make2497(void 0);
};
