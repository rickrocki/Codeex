// Metro 1444 · isScreenReaderOn
module.exports = function(H) {
  // F1445
  function make1445(env) {
    return H.capture(function module1444(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[3] = make10054(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.isScreenReaderOn = make10055(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[0] = imported;
      scope[1] = null;
      scope[2] = false;
      return void 0;
    }, env);
  }

  // F10054 · ensureStarted
  function make10054(env) {
    return H.capture(function ensureStarted() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r1 = r0[2];
              if (r1) { block = 144; continue; }
              r1 = true;
              r0[2] = r1;
              handler = 138;
              r1 = r0[0];
              r2 = r1.AccessibilityInfo;
              r2 = r2.isScreenReaderEnabled;
              if (!(typeof r2 === "function")) { block = 89; continue; }
              r3 = r1.AccessibilityInfo;
              r2 = r3.isScreenReaderEnabled;
              r4 = Reflect.apply(r2, r3, []);
              r3 = r4.then;
              r2 = make22490(r0);
              r4 = Reflect.apply(r3, r4, [r2]);
              r3 = r4.catch;
              r2 = make22491(r0);
              r2 = Reflect.apply(r3, r4, [r2]);
            case 89:
              handler = 138;
              r2 = r1.AccessibilityInfo;
              r2 = r2.addEventListener;
              if (!(typeof r2 === "function")) { block = 136; continue; }
              r3 = r1.AccessibilityInfo;
              r2 = r3.addEventListener;
              r1 = "screenReaderChanged";
              r0 = make22492(r0);
              r0 = Reflect.apply(r2, r3, [r1, r0]);
            case 136:
              handler = 138;
              block = 140; continue;
            case 138:
              handler = -1;
              r0 = caught;
            case 140:
              handler = -1;
              r0 = void 0;
              return r0;
            case 144:
              handler = -1;
              r0 = void 0;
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

  // F10055 · isScreenReaderOn
  function make10055(env) {
    return H.capture(function isScreenReaderOn() {
      const value = env[3];
      value();
      const value2 = env[1];
      return value2 === true;
    }, env);
  }

  // F22490
  function make22490(env) {
    return H.capture(function fn22490(arg1) {
      const value = arg1 === true;
      env[1] = value;
      return void 0;
    }, env);
  }

  // F22491
  function make22491(env) {
    return H.capture(function fn22491() {
      env[1] = false;
      return void 0;
    }, env);
  }

  // F22492
  function make22492(env) {
    return H.capture(function fn22492(arg1) {
      const value = arg1 === true;
      env[1] = value;
      return void 0;
    }, env);
  }

  return make1445(void 0);
};
