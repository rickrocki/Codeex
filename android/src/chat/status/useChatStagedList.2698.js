// Metro 2698 · useChatStagedList
module.exports = function(H) {
  // F2699
  function make2699(env) {
    return H.capture(function module2698(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useChatStagedList = make17967(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F17967 · useChatStagedList
  function make17967(env) {
    return H.capture(function useChatStagedList() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      r5 = arguments[0];
      r1 = void 0;
      if (!(!(r5 === r1))) {
        r5 = true;
      }
      r3 = env;
      r4 = H.scope(env);
      r4[0] = r5;
      r4[1] = r1;
      r4[2] = r1;
      r5 = r3[2];
      r6 = r5.useState;
      r3 = make28480(r4);
      r3 = Reflect.apply(r6, r1, [r3]);
      r8 = r3;
      r6 = H.begin(r8);
      r3 = r8;
      step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
      r3 = r6;
      r0 = r3 === r1;
      r3 = void 0;
      if (!(r0)) {
        r3 = r7;
      }
      r4[1] = r3;
      r7 = void 0;
      if (!(r0)) {
        step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
        r9 = r6;
        r2 = r9 === r1;
        r7 = void 0;
        r0 = r2;
        if (!(r2)) {
          r7 = r8;
          r0 = r2;
        }
      }
      r4[2] = r7;
      if (!(r0)) {
        H.close(r6, false);
      }
      r6 = r5.useEffect;
      r5 = [];
      r4 = make28481(r4);
      r4 = Reflect.apply(r6, r1, [r4, r5]);
      return r3;
    }, env);
  }

  // F28480
  function make28480(env) {
    return H.capture(function fn28480() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[0];
      r1 = !r2;
      if (r2) {
        r2 = env.p;
        r3 = r2[0];
        r2 = r2[1];
        r2 = r2[1];
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
        r2 = r2.entryWindowHasSnapshot;
        r1 = Reflect.apply(r2, r0, []);
      }
      return r1;
    }, env);
  }

  // F28481
  function make28481(env) {
    return H.capture(function fn28481() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r4 = r3[1];
      if (!(r4)) {
        r4 = r3[0];
        if (!(r4)) {
          r3 = r3[2];
          r2 = true;
          r1 = void 0;
          r3 = Reflect.apply(r3, r1, [r2]);
          return r1;
        }
        r3 = H.scope(env);
        r0 = 0;
        r3[0] = r0;
        r4 = globalThis;
        r5 = H.globalValue("setTimeout");
        r1 = void 0;
        r4 = make34817(r3);
        r4 = Reflect.apply(r5, r1, [r4, r0]);
        r3[1] = r4;
        r3 = make34818(r3);
        return r3;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F34817
  function make34817(env) {
    return H.capture(function fn34817() {
      const global_requestAnimationFrame = H.globalValue("requestAnimationFrame");
      const get_p = env.p;
      const value = make37752(get_p);
      const value2 = global_requestAnimationFrame(value);
      env[0] = value2;
      return void 0;
    }, env);
  }

  // F34818
  function make34818(env) {
    return H.capture(function fn34818() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = globalThis;
      r4 = H.globalValue("clearTimeout");
      r3 = r1[1];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r3 = r1[0];
      if (r3) {
        r2 = H.globalValue("cancelAnimationFrame");
        r1 = r1[0];
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      return r0;
    }, env);
  }

  // F37752
  function make37752(env) {
    return H.capture(function fn37752() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_runBackgroundUpdate = value4.runBackgroundUpdate;
      const value5 = make38689(env);
      get_runBackgroundUpdate(value5);
      return void 0;
    }, env);
  }

  // F38689
  function make38689(env) {
    return H.capture(function fn38689() {
      const value = env[2];
      return value(true);
    }, env);
  }

  return make2699(void 0);
};
