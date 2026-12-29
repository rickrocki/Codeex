// Metro 2430 · useDeviceRestartWatch
module.exports = function(H) {
  // F2431
  function make2431(env) {
    return H.capture(function module2430(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useDeviceRestartWatch = make16790(scope);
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
      scope[4] = 300000;
      return void 0;
    }, env);
  }

  // F16790 · useDeviceRestartWatch
  function make16790(env) {
    return H.capture(function useDeviceRestartWatch(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg2;
      const get_map = arg1.map;
      const value = make27270(void 0);
      const value2 = Reflect.apply(get_map, arg1, [value]);
      const get_join = value2.join;
      const value3 = Reflect.apply(get_join, value2, ["\u0001"]);
      scope[1] = value3;
      const value4 = env[3];
      const get_useEffect = value4.useEffect;
      const value5 = [];
      value5[0] = value3;
      value5[1] = arg2;
      const value6 = make27271(scope);
      get_useEffect(value6, value5);
      return void 0;
    }, env);
  }

  // F27270
  function make27270(env) {
    return H.capture(function fn27270(arg1) {
      return arg1.deviceId;
    }, env);
  }

  // F27271
  function make27271(env) {
    return H.capture(function fn27271() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = env;
      r6 = r3[1];
      if (!(r6)) {
        r3 = env.p;
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[3];
        r2 = void 0;
        r3 = Reflect.apply(r4, r2, [r3]);
        r4 = r3.reconcileDeviceRestartFlags;
        r3 = globalThis;
        r3 = H.globalValue("Map");
        r5 = void 0;
        r10 = r5;
        r3 = Reflect.construct(r3, []);
        r3 = H.isObject(r3) ? r3 : r5;
        r3 = Reflect.apply(r4, r2, [r3]);
        return r2;
      }
      r3 = H.scope(env);
      r5 = r6.split;
      r4 = "\u0001";
      r4 = Reflect.apply(r5, r6, [r4]);
      r3[0] = r4;
      r2 = false;
      r3[1] = r2;
      r3[2] = r2;
      r5 = H.scope(r3);
      r1 = void 0;
      r5[0] = r1;
      r4 = env.p;
      r6 = r4[2];
      r7 = r6.default;
      r6 = make37472(r5);
      r6 = Reflect.apply(r7, r1, [r6]);
      r5[0] = r6;
      r5 = make37473(r5);
      r3[3] = r5;
      r5 = globalThis;
      r7 = H.globalValue("setTimeout");
      r0 = 3000;
      r6 = make34176(r3);
      r6 = Reflect.apply(r7, r1, [r6, r0]);
      r3[4] = r6;
      r7 = r4[0];
      r6 = r4[1];
      r6 = r6[4];
      r6 = Reflect.apply(r7, r1, [r6]);
      r7 = r6.onAppResume;
      r6 = make34177(r3);
      r6 = Reflect.apply(r7, r1, [r6]);
      r3[5] = r6;
      r5 = H.globalValue("setInterval");
      r2 = r4[4];
      r4 = make34178(r3);
      r4 = Reflect.apply(r5, r1, [r4, r2]);
      r3[6] = r4;
      r3 = make34179(r3);
      return r3;
    }, env);
  }

  // F34176
  function make34176(env) {
    return H.capture(function fn34176() {
      const value = env[3];
      value();
      return void 0;
    }, env);
  }

  // F34177
  function make34177(env) {
    return H.capture(function fn34177() {
      const value = env[3];
      value();
      return void 0;
    }, env);
  }

  // F34178
  function make34178(env) {
    return H.capture(function fn34178() {
      const value = env[3];
      value();
      return void 0;
    }, env);
  }

  // F34179
  function make34179(env) {
    return H.capture(function fn34179() {
      env[1] = true;
      const global_clearTimeout = H.globalValue("clearTimeout");
      const value = env[4];
      global_clearTimeout(value);
      const value2 = env[5];
      value2();
      const global_clearInterval = H.globalValue("clearInterval");
      const value3 = env[6];
      global_clearInterval(value3);
      return void 0;
    }, env);
  }

  // F37472
  function make37472(env) {
    return H.capture(function fn37472() {
      const scope = H.scope(env);
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make38582(scope));
    }, env);
  }

  // F37473 · probe
  function make37473(env) {
    return H.capture(function probe() {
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

  // F38582 · ?anon_0_
  function make38582(env) {
    return H.capture(function fn38582() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1072; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r17 = r2;
              r7 = 3;
              r5 = 1;
              r16 = 0;
              r15 = true;
              r14 = void 0;
              r13 = env.p;
              r12 = r13.p;
              r11 = false;
              r10 = 4;
              r9 = globalThis;
              r8 = null;
              if (r17 === r7) { block = 1038; continue; }
            case 64:
              handler = 990;
              r2 = r4;
              r1[7] = r4;
              r17 = r1[6];
              if (r16 === r17) { block = 774; continue; }
              if (r5 === r17) { block = 439; continue; }
              if (r4 === r17) { block = 419; continue; }
              if (r7 === r17) { block = 342; continue; }
              if (r3 === r5) { block = 333; continue; }
              if (r3 === r4) { block = 303; continue; }
              r17 = r1[2];
              r17[4] = r0;
              r21 = r17[1];
              r20 = r21.set;
              r19 = r17[2];
              r17 = r17[4];
              r18 = false;
              if (!r17) { block = 189; continue; }
              r17 = r1[2];
              r17 = r17[4];
              r17 = r17.shellChanged;
              r17 = r17 === r15;
              if (r17) { block = 186; continue; }
              r22 = r1[2];
              r22 = r22[4];
              r22 = r22.firstInstallPendingRestart;
              r17 = r22 === r15;
            case 186:
              handler = 990;
              r18 = r17;
            case 189:
              handler = 990;
              r17 = r1[2];
              r18 = Reflect.apply(r20, r21, [r19, r18]);
              r18 = r17[2];
              r17 = r17[0];
              if (!(r18 === r17)) { block = 297; continue; }
              r17 = r1[2];
              r18 = r17[4];
              r19 = r18 == r8;
              r17 = void 0;
              if (r19) { block = 234; continue; }
              r17 = r18.runningVersion;
            case 234:
              handler = 990;
              if (!r17) { block = 297; continue; }
              r19 = r1[2];
              r17 = r1[3];
              r17 = r17.p.p.p;
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[6];
              r17 = Reflect.apply(r18, r14, [r17]);
              r18 = r17.noteTransferEnv;
              r17 = {pluginVersion: null};
              r19 = r19[4];
              r19 = r19.runningVersion;
              r17.pluginVersion = r19;
              r17 = Reflect.apply(r18, r14, [r17]);
            case 297:
              handler = 990;
              r1[5] = r5;
              block = 369; continue;
            case 303:
              handler = 990;
              r1[5] = r16;
              r17 = r1[0];
              H.close(r17, false);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 333:
              handler = 990;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 342:
              handler = 990;
              r17 = r1[2];
              r1[5] = r5;
              r19 = r17[1];
              r18 = r19.set;
              r17 = r17[2];
              r17 = Reflect.apply(r18, r19, [r17, r11]);
            case 369:
              handler = 990;
              r17 = r1[3];
              r17 = r17.p;
              r17 = r17[1];
              r1[5] = r16;
              if (r17) { block = 393; continue; }
              block = 516; continue;
            case 393:
              handler = 990;
              r17 = r1[0];
              H.close(r17, false);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 419:
              handler = 990;
              r17 = r1[4];
              r6 = r17;
              r1[5] = r16;
              r18 = r1[0];
              H.close(r18, true);
              throw r17;
            case 439:
              handler = 990;
              if (r3 === r5) { block = 765; continue; }
              if (r3 === r4) { block = 746; continue; }
              r19 = r1[2];
              r17 = r1[3];
              r19[0] = r0;
              r18 = H.globalValue("Map");
              r20 = void 0;
              r25 = r20;
              r18 = Reflect.construct(r18, []);
              r18 = H.isObject(r18) ? r18 : r20;
              r19[1] = r18;
              r17 = r17.p;
              r17 = r17[0];
              r1[1] = r17;
              r18 = r17;
              r17 = H.begin(r18);
              r1[1] = r18;
              r1[0] = r17;
            case 516:
              handler = 990;
              r18 = r1[1];
              r17 = r1[0];
              step = H.next(r17); if (step) { r19 = step.value; } else { r17 = r19 = void 0; };
              r1[0] = r17;
              if (r17 === r14) { block = 675; continue; }
              r18 = r1[2];
              r17 = r1[3];
              r1[5] = r5;
              r18[2] = r19;
              r17 = r17.p.p;
              r20 = r17[0];
              r17 = r20 == r8;
              r18 = void 0;
              if (r17) { block = 590; continue; }
              r17 = r1[2];
              r19 = r20.get;
              r17 = r17[2];
              r18 = Reflect.apply(r19, r20, [r17]);
            case 590:
              handler = 990;
              r17 = r1[2];
              r17[3] = r18;
              r18 = r17[3];
              if (r18) { block = 630; continue; }
              r20 = r17[1];
              r19 = r20.set;
              r18 = r17[2];
              r18 = Reflect.apply(r19, r20, [r18, r11]);
              r1[5] = r16;
              block = 516; continue;
            case 630:
              handler = 990;
              r1[5] = r4;
              r18 = r17[3];
              r17 = r18.pluginSelf;
              r18 = Reflect.apply(r17, r18, []);
              r1[6] = r10;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 675:
              handler = 990;
              r17 = r1[2];
              r18 = r1[3];
              r19 = r18.p;
              r19[2] = r11;
              r18 = r18.p.p.p;
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[3];
              r18 = Reflect.apply(r19, r14, [r18]);
              r18 = r18.reconcileDeviceRestartFlags;
              r17 = r17[1];
              r17 = Reflect.apply(r18, r14, [r17]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 746:
              handler = 990;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 765:
              handler = 990;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 774:
              handler = 990;
              if (r3 === r5) { block = 981; continue; }
              if (r3 === r4) { block = 962; continue; }
              r1[3] = r13;
              r17 = H.scope(null);
              r1[2] = r17;
              r17[0] = r14;
              r17[1] = r14;
              r17[2] = r14;
              r17[3] = r14;
              r17[4] = r14;
              r17 = r12[1];
              if (r17) { block = 943; continue; }
              r17 = r12[2];
              if (r17) { block = 943; continue; }
              r17 = r13.p.p.p;
              r19 = r17[0];
              r18 = r17[1];
              r18 = r18[4];
              r18 = Reflect.apply(r19, r14, [r18]);
              r18 = r18.isAppActive;
              r18 = Reflect.apply(r18, r14, []);
              if (!r18) { block = 943; continue; }
              r12[2] = r15;
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[5];
              r17 = Reflect.apply(r18, r14, [r17]);
              r17 = r17.getActiveDeviceId;
              r19 = Reflect.apply(r17, r14, []);
              r18 = r19.catch;
              r17 = make39064(r14);
              r18 = Reflect.apply(r18, r19, [r17]);
              r1[6] = r5;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 943:
              handler = 990;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 962:
              handler = 990;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 981:
              handler = 990;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 990:
              handler = -1;
              r17 = caught;
              r6 = r17;
              r1[4] = r17;
              r17 = r1[5];
              if (r16 === r17) { block = 1029; continue; }
              if (r5 === r17) { block = 1020; continue; }
              r1[6] = r7;
              block = 64; continue;
            case 1020:
              handler = -1;
              r1[6] = r4;
              block = 64; continue;
            case 1029:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 1038:
              handler = -1;
              if (r3 === r5) { block = 1070; continue; }
              if (r3 === r4) { block = 1058; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1058:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1070:
              handler = -1;
              throw r0;
            case 1072:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r24 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r24);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F39064
  function make39064(env) {
    return H.capture(function fn39064() {
      return null;
    }, env);
  }

  return make2431(void 0);
};
