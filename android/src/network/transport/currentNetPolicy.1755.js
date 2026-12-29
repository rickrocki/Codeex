// Metro 1755 · currentNetPolicy
module.exports = function(H) {
  // F1756
  function make1756(env) {
    return H.capture(function module1755(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[7] = make12109(scope);
      scope[8] = make12110(void 0);
      scope[9] = make12111(scope);
      scope[10] = make12113(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.currentNetPolicy = make12115(scope);
      exports.ensureNetPolicy = make12112(scope);
      exports.stopNetPolicy = make12114(scope);
      exports.subscribeNetPolicy = make12108(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      scope[3] = false;
      const value5 = [];
      scope[4] = value5;
      scope[5] = null;
      const global_Set = H.globalValue("Set");
      const value6 = Reflect.construct(global_Set, []);
      const value7 = H.isObject(value6) ? value6 : void 0;
      scope[6] = value7;
      return void 0;
    }, env);
  }

  // F12108 · subscribeNetPolicy
  function make12108(env) {
    return H.capture(function subscribeNetPolicy(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[6];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make23582(scope);
    }, env);
  }

  // F12109 · currentPolicy
  function make12109(env) {
    return H.capture(function currentPolicy() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r4 = r1[0];
      r3 = r1[1];
      r1 = r3[2];
      r0 = void 0;
      r1 = Reflect.apply(r4, r0, [r1]);
      r1 = r1.isAppActive;
      r6 = Reflect.apply(r1, r0, []);
      r1 = r3[3];
      r1 = Reflect.apply(r4, r0, [r1]);
      r1 = r1.currentNetworkStress;
      r5 = Reflect.apply(r1, r0, []);
      r1 = r3[4];
      r1 = Reflect.apply(r4, r0, [r1]);
      r1 = r1.isCellularNetwork;
      r2 = Reflect.apply(r1, r0, []);
      if (!(r2)) {
        r1 = r3[4];
        r1 = Reflect.apply(r4, r0, [r1]);
        r1 = r1.isExpensiveNetwork;
        r2 = Reflect.apply(r1, r0, []);
      }
      r1 = {foreground: null, stress: null, running: null, saveData: null};
      r1.foreground = r6;
      r1.stress = r5;
      r3 = r3[5];
      r3 = Reflect.apply(r4, r0, [r3]);
      r3 = r3.currentRunning;
      r3 = Reflect.apply(r3, r0, []);
      r1.running = r3;
      r1.saveData = r2;
      return r1;
    }, env);
  }

  // F12110 · samePolicy
  function make12110(env) {
    return H.capture(function samePolicy(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5;
      r3 = arg1;
      r2 = arg2;
      r5 = r3.foreground;
      r4 = r2.foreground;
      r0 = r5 === r4;
      if (r0) {
        r5 = r3.stress;
        r4 = r2.stress;
        r0 = r5 === r4;
      }
      if (r0) {
        r5 = r3.running;
        r4 = r2.running;
        r0 = r5 === r4;
      }
      if (r0) {
        r3 = r3.saveData;
        r2 = r2.saveData;
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F12111 · push
  function make12111(env) {
    return H.capture(function push() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = void 0;
              r4 = void 0;
              r2 = r1[7];
              r3 = Reflect.apply(r2, r0, []);
              r5 = r1[5];
              r2 = null;
              if (r5 === r2) { block = 38; continue; }
              r2 = r1[8];
              r2 = Reflect.apply(r2, r0, [r5, r3]);
              if (r2) { block = 154; continue; }
            case 38:
              handler = -1;
              r1[5] = r3;
              r5 = r1[0];
              r2 = r1[1];
              r6 = r2[6];
              r6 = Reflect.apply(r5, r0, [r6]);
              r6 = r6.canNativeNet;
              r6 = Reflect.apply(r6, r0, []);
              if (!r6) { block = 92; continue; }
              r2 = r2[6];
              r2 = Reflect.apply(r5, r0, [r2]);
              r2 = r2.setNetPolicy;
              r2 = Reflect.apply(r2, r0, [r3]);
            case 92:
              handler = -1;
              r5 = r1[6];
              r1 = r5;
              r2 = H.begin(r1);
            case 102:
              handler = -1;
              r5 = r1;
              step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
              r6 = r2;
              if (r6 === r0) { block = 152; continue; }
              handler = 145;
              r4 = r5;
              handler = 141;
              r6 = r4;
              r5 = {};
              r9 = r5;
              r8 = r3;
              r7 = H.spread(r9, r8);
              r5 = Reflect.apply(r6, r0, [r5]);
              block = 143; continue;
            case 141:
              handler = 145;
              r5 = caught;
            case 143:
              handler = 145;
              block = 102; continue;
            case 145:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 152:
              handler = -1;
              return r0;
            case 154:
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

  // F12112 · ensureNetPolicy
  function make12112(env) {
    return H.capture(function ensureNetPolicy() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[10];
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

  // F12113 · _ensureNetPolicy
  function make12113(env) {
    return H.capture(function _ensureNetPolicy() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23583(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[10] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F12114 · stopNetPolicy
  function make12114(env) {
    return H.capture(function stopNetPolicy() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r0 = void 0;
              r4 = void 0;
              r5 = r2[4];
              r1 = r5;
              r3 = H.begin(r1);
            case 17:
              handler = -1;
              r5 = r1;
              step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
              r6 = r3;
              if (r6 === r0) { block = 54; continue; }
              handler = 47;
              r4 = r5;
              handler = 43;
              r5 = r4;
              r5 = Reflect.apply(r5, r0, []);
              block = 45; continue;
            case 43:
              handler = 47;
              r5 = caught;
            case 45:
              handler = 47;
              block = 17; continue;
            case 47:
              handler = -1;
              r1 = caught;
              H.close(r3, true);
              throw r1;
            case 54:
              handler = -1;
              r1 = [];
              r2[4] = r1;
              r1 = false;
              r2[3] = r1;
              r1 = null;
              r2[5] = r1;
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

  // F12115 · currentNetPolicy
  function make12115(env) {
    return H.capture(function currentNetPolicy() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r4 = r1[0];
      r3 = r1[1];
      r1 = r3[2];
      r0 = void 0;
      r1 = Reflect.apply(r4, r0, [r1]);
      r1 = r1.isAppActive;
      r6 = Reflect.apply(r1, r0, []);
      r1 = r3[3];
      r1 = Reflect.apply(r4, r0, [r1]);
      r1 = r1.currentNetworkStress;
      r5 = Reflect.apply(r1, r0, []);
      r1 = r3[4];
      r1 = Reflect.apply(r4, r0, [r1]);
      r1 = r1.isCellularNetwork;
      r2 = Reflect.apply(r1, r0, []);
      if (!(r2)) {
        r1 = r3[4];
        r1 = Reflect.apply(r4, r0, [r1]);
        r1 = r1.isExpensiveNetwork;
        r2 = Reflect.apply(r1, r0, []);
      }
      r1 = {foreground: null, stress: null, running: null, saveData: null};
      r1.foreground = r6;
      r1.stress = r5;
      r3 = r3[5];
      r3 = Reflect.apply(r4, r0, [r3]);
      r3 = r3.currentRunning;
      r3 = Reflect.apply(r3, r0, []);
      r1.running = r3;
      r1.saveData = r2;
      return r1;
    }, env);
  }

  // F23582
  function make23582(env) {
    return H.capture(function fn23582() {
      const get_p = env.p;
      const value = get_p[6];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F23583
  function make23583(env) {
    return H.capture(function fn23583() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[2] = 0;
      return H.generator(make32201(scope));
    }, env);
  }

  // F32201 · ?anon_0_
  function make32201(env) {
    return H.capture(function fn32201() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[2];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 434; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 397; continue; }
              handler = 386;
              r2 = r4;
              r1[2] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 128; continue; }
              r5 = 1;
              if (r3 === r5) { block = 119; continue; }
              if (r3 === r4) { block = 100; continue; }
              r5 = r1[0];
              r7 = r5[9];
              r5 = void 0;
              r5 = Reflect.apply(r7, r5, []);
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 100:
              handler = 386;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 119:
              handler = 386;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 128:
              handler = 386;
              r5 = 1;
              if (r3 === r5) { block = 377; continue; }
              if (r3 === r4) { block = 358; continue; }
              r7 = env.p;
              r1[0] = r7;
              r8 = r7[3];
              if (r8) { block = 302; continue; }
              r8 = true;
              r7[3] = r8;
              r10 = r7[0];
              r9 = r7[1];
              r8 = r9[3];
              r11 = void 0;
              r8 = Reflect.apply(r10, r11, [r8]);
              r12 = r8.subscribeNetworkStress;
              r8 = make36789(r7);
              r12 = Reflect.apply(r12, r11, [r8]);
              r8 = [];
              r8[0] = r12;
              r12 = r9[2];
              r12 = Reflect.apply(r10, r11, [r12]);
              r13 = r12.onAppLeave;
              r12 = make36790(r7);
              r12 = Reflect.apply(r13, r11, [r12]);
              r8[1] = r12;
              r12 = r9[2];
              r12 = Reflect.apply(r10, r11, [r12]);
              r13 = r12.onAppResume;
              r12 = make36791(r7);
              r12 = Reflect.apply(r13, r11, [r12]);
              r8[2] = r12;
              r9 = r9[5];
              r9 = Reflect.apply(r10, r11, [r9]);
              r10 = r9.subscribeLoadBudget;
              r9 = make36792(r7);
              r9 = Reflect.apply(r10, r11, [r9]);
              r8[3] = r9;
              r7[4] = r8;
            case 302:
              handler = 386;
              r9 = r7[0];
              r7 = r7[1];
              r7 = r7[6];
              r8 = void 0;
              r7 = Reflect.apply(r9, r8, [r7]);
              r7 = r7.initNativeNet;
              r7 = Reflect.apply(r7, r8, []);
              r1[1] = r5;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 358:
              handler = 386;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 377:
              handler = 386;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 386:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 397:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 432; continue; }
              if (r3 === r4) { block = 420; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 420:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 432:
              handler = -1;
              throw r0;
            case 434:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
              r14 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r14);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36789
  function make36789(env) {
    return H.capture(function fn36789() {
      const value = env[9];
      value();
      return void 0;
    }, env);
  }

  // F36790
  function make36790(env) {
    return H.capture(function fn36790() {
      const value = env[9];
      value();
      return void 0;
    }, env);
  }

  // F36791
  function make36791(env) {
    return H.capture(function fn36791() {
      const value = env[9];
      value();
      return void 0;
    }, env);
  }

  // F36792
  function make36792(env) {
    return H.capture(function fn36792() {
      const value = env[9];
      value();
      return void 0;
    }, env);
  }

  return make1756(void 0);
};
