// Metro 1527 · currentLoadBudget
module.exports = function(H) {
  // F1528
  function make1528(env) {
    return H.capture(function module1527(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make10995(scope);
      scope[6] = make10996(scope);
      scope[7] = make10997(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.currentLoadBudget = make10998(scope);
      exports.currentRunning = make10999(scope);
      exports.noteSessionRunning = make11001(scope);
      exports.subscribeLoadBudget = make11000(scope);
      const global_Set = H.globalValue("Set");
      const value2 = Reflect.construct(global_Set, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[2] = value3;
      const global_Map = H.globalValue("Map");
      const value4 = Reflect.construct(global_Map, []);
      const value5 = H.isObject(value4) ? value4 : void 0;
      scope[3] = value5;
      scope[4] = null;
      return void 0;
    }, env);
  }

  // F10995 · anyRunning
  function make10995(env) {
    return H.capture(function anyRunning() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = void 0;
              r3 = void 0;
              r0 = env;
              r1 = r0[3];
              r0 = r1.values;
              r4 = Reflect.apply(r0, r1, []);
              r0 = r4;
              r1 = H.begin(r0);
            case 26:
              handler = -1;
              r4 = r0;
              step = H.next(r1); if (step) { r4 = step.value; } else { r1 = r4 = void 0; };
              r5 = r1;
              if (r5 === r2) { block = 76; continue; }
              handler = 69;
              r3 = r4;
              handler = 65;
              r4 = r3;
              r4 = Reflect.apply(r4, r2, []);
              if (r4) { block = 55; continue; }
              block = 67; continue;
            case 55:
              handler = -1;
              r4 = r1;
              H.close(r4, false);
              r4 = true;
              return r4;
            case 65:
              handler = 69;
              r4 = caught;
            case 67:
              handler = 69;
              block = 26; continue;
            case 69:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 76:
              handler = -1;
              r0 = false;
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

  // F10996 · compute
  function make10996(env) {
    return H.capture(function compute() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = env;
      r3 = {network: null, device: null, foreground: null, running: null, metered: null};
      r4 = r5[0];
      r2 = r5[1];
      r6 = r2[0];
      r0 = void 0;
      r6 = Reflect.apply(r4, r0, [r6]);
      r6 = r6.currentNetworkStress;
      r6 = Reflect.apply(r6, r0, []);
      r3.network = r6;
      r6 = r2[1];
      r6 = Reflect.apply(r4, r0, [r6]);
      r6 = r6.deviceTier;
      r6 = Reflect.apply(r6, r0, []);
      r3.device = r6;
      r6 = r2[2];
      r6 = Reflect.apply(r4, r0, [r6]);
      r6 = r6.isAppActive;
      r6 = Reflect.apply(r6, r0, []);
      r3.foreground = r6;
      r5 = r5[5];
      r1 = Reflect.apply(r5, r0, []);
      r3.running = r1;
      r5 = r2[3];
      r5 = Reflect.apply(r4, r0, [r5]);
      r5 = r5.isCellularNetwork;
      r5 = Reflect.apply(r5, r0, []);
      if (!(r5)) {
        r6 = r2[3];
        r6 = Reflect.apply(r4, r0, [r6]);
        r6 = r6.isExpensiveNetwork;
        r5 = Reflect.apply(r6, r0, []);
      }
      r3.metered = r5;
      r2 = r2[4];
      r2 = Reflect.apply(r4, r0, [r2]);
      r2 = r2.loadBudget;
      r2 = Reflect.apply(r2, r0, [r3]);
      return r2;
    }, env);
  }

  // F10997 · publish
  function make10997(env) {
    return H.capture(function publish() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = void 0;
              r4 = void 0;
              r5 = r1[0];
              r2 = r1[1];
              r3 = r2[4];
              r3 = Reflect.apply(r5, r0, [r3]);
              r3 = r3.activeLoadBudget;
              r7 = Reflect.apply(r3, r0, []);
              r3 = r1[6];
              r3 = Reflect.apply(r3, r0, []);
              r6 = r2[4];
              r6 = Reflect.apply(r5, r0, [r6]);
              r6 = r6.sameLoadBudget;
              r6 = Reflect.apply(r6, r0, [r3, r7]);
              if (r6) { block = 149; continue; }
              r2 = r2[4];
              r2 = Reflect.apply(r5, r0, [r2]);
              r2 = r2.setActiveLoadBudget;
              r2 = Reflect.apply(r2, r0, [r3]);
              r9 = r1[2];
              r5 = [];
              r8 = 0;
              r10 = r5;
              r1 = H.append(r10, r9, r8);
              r1 = r5;
              r2 = H.begin(r1);
            case 109:
              handler = -1;
              r5 = r1;
              step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
              r6 = r2;
              if (r6 === r0) { block = 147; continue; }
              handler = 140;
              r4 = r5;
              handler = 136;
              r5 = r4;
              r5 = Reflect.apply(r5, r0, [r3]);
              block = 138; continue;
            case 136:
              handler = 140;
              r5 = caught;
            case 138:
              handler = 140;
              block = 109; continue;
            case 140:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 147:
              handler = -1;
              return r0;
            case 149:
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

  // F10998 · currentLoadBudget
  function make10998(env) {
    return H.capture(function currentLoadBudget() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_activeLoadBudget = value4.activeLoadBudget;
      return get_activeLoadBudget();
    }, env);
  }

  // F10999 · currentRunning
  function make10999(env) {
    return H.capture(function currentRunning() {
      const value = env[5];
      return value();
    }, env);
  }

  // F11000 · subscribeLoadBudget
  function make11000(env) {
    return H.capture(function subscribeLoadBudget(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r1 = H.scope(env);
      r5 = arg1;
      r1[0] = r5;
      r4 = r2[2];
      r3 = r4.add;
      r3 = Reflect.apply(r3, r4, [r5]);
      r3 = r2[4];
      r0 = null;
      if (!(!(r3 === r0))) {
        r4 = r2[0];
        r3 = r2[1];
        r5 = r3[0];
        r0 = void 0;
        r5 = Reflect.apply(r4, r0, [r5]);
        r6 = r5.subscribeNetworkStress;
        r5 = make22918(r2);
        r5 = Reflect.apply(r6, r0, [r5]);
        r1[1] = r5;
        r5 = r3[3];
        r5 = Reflect.apply(r4, r0, [r5]);
        r6 = r5.subscribeNetworkChange;
        r5 = make22919(r2);
        r5 = Reflect.apply(r6, r0, [r5]);
        r1[2] = r5;
        r5 = r3[2];
        r5 = Reflect.apply(r4, r0, [r5]);
        r6 = r5.onAppLeave;
        r5 = make22920(r2);
        r5 = Reflect.apply(r6, r0, [r5]);
        r1[3] = r5;
        r3 = r3[2];
        r3 = Reflect.apply(r4, r0, [r3]);
        r4 = r3.onAppResume;
        r3 = make22921(r2);
        r3 = Reflect.apply(r4, r0, [r3]);
        r1[4] = r3;
        r3 = make22922(r1);
        r2[4] = r3;
        r2 = r2[7];
        r0 = Reflect.apply(r2, r0, []);
      }
      r1 = make22923(r1);
      return r1;
    }, env);
  }

  // F11001 · noteSessionRunning
  function make11001(env) {
    return H.capture(function noteSessionRunning(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = env;
      r8 = arg1;
      r3 = arg2;
      r7 = r2[3];
      r4 = r7.get;
      r4 = Reflect.apply(r4, r7, [r8]);
      r5 = r7.has;
      r5 = Reflect.apply(r5, r7, [r8]);
      if (!(r5 === r3)) {
        if (!(r3)) {
          r5 = r7.delete;
          r5 = Reflect.apply(r5, r7, [r8]);
        } else {
          r6 = r7.set;
          r0 = void 0;
          r5 = make22924(r0);
          r5 = Reflect.apply(r6, r7, [r8, r5]);
        }
        r0 = void 0;
        if (!(!(r4 === r0))) {
          if (!(r3)) {
            return r0;
          }
        }
        r2 = r2[7];
        r1 = Reflect.apply(r2, r0, []);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F22918
  function make22918(env) {
    return H.capture(function fn22918() {
      const value = env[7];
      value();
      return void 0;
    }, env);
  }

  // F22919
  function make22919(env) {
    return H.capture(function fn22919() {
      const value = env[7];
      value();
      return void 0;
    }, env);
  }

  // F22920
  function make22920(env) {
    return H.capture(function fn22920() {
      const value = env[7];
      value();
      return void 0;
    }, env);
  }

  // F22921
  function make22921(env) {
    return H.capture(function fn22921() {
      const value = env[7];
      value();
      return void 0;
    }, env);
  }

  // F22922 · teardown
  function make22922(env) {
    return H.capture(function teardown() {
      const value = env[1];
      value();
      const value2 = env[2];
      value2();
      const value3 = env[3];
      value3();
      const value4 = env[4];
      value4();
      return void 0;
    }, env);
  }

  // F22923
  function make22923(env) {
    return H.capture(function fn22923() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env.p;
      r2 = r3[2];
      r5 = r2.delete;
      r4 = env;
      r4 = r4[0];
      r4 = Reflect.apply(r5, r2, [r4]);
      if (!(r4)) {
        r1 = void 0;
        return r1;
      }
      r2 = r2.size;
      r0 = 0;
      if (!(r2 > r0)) {
        r2 = r3[4];
        r1 = null;
        r3[4] = r1;
        if (!(r2 == r1)) {
          if (!(typeof r2 === "function")) {
            r6 = "Trying to call a non-function";
            r3 = H.invalid(r6);
          }
          r2 = H.enclosing(r2);
          r3 = r2[1];
          r1 = void 0;
          r3 = Reflect.apply(r3, r1, []);
          r3 = r2[2];
          r3 = Reflect.apply(r3, r1, []);
          r3 = r2[3];
          r3 = Reflect.apply(r3, r1, []);
          r2 = r2[4];
          r2 = Reflect.apply(r2, r1, []);
        }
        r1 = void 0;
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F22924
  function make22924(env) {
    return H.capture(function fn22924() {
      return true;
    }, env);
  }

  return make1528(void 0);
};
