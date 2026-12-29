// Metro 1324 · useCameraSessionIsRunning
module.exports = function(H) {
  // F1325
  function make1325(env) {
    return H.capture(function module1324(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useCameraSessionIsRunning = make9981(scope);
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
      return void 0;
    }, env);
  }

  // F9981 · useCameraSessionIsRunning
  function make9981(env) {
    return H.capture(function useCameraSessionIsRunning(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_useStableCallback = value4.useStableCallback;
      const value5 = get_useStableCallback(arg3);
      scope[2] = value5;
      const value6 = env[3];
      const get_useEffect = value6.useEffect;
      const value7 = [];
      value7[0] = arg2;
      value7[1] = arg1;
      value7[2] = value5;
      const value8 = make22417(scope);
      get_useEffect(value8, value7);
      return void 0;
    }, env);
  }

  // F22417
  function make22417(env) {
    return H.capture(function fn22417() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r1 = r1[0];
      r0 = null;
      if (!(r1 == r0)) {
        r1 = H.scope(env);
        r2 = env.p;
        r2 = r2[2];
        r3 = r2.default;
        r0 = void 0;
        r2 = make36437(r1);
        r2 = Reflect.apply(r3, r0, [r2]);
        r1[0] = r2;
        r1 = make36438(r1);
        r1 = Reflect.apply(r1, r0, []);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F36437
  function make36437(env) {
    return H.capture(function fn36437() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[4] = 0;
      scope[3] = 0;
      return H.generator(make38225(scope));
    }, env);
  }

  // F36438 · load
  function make36438(env) {
    return H.capture(function load() {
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

  // F38225 · ?anon_0_
  function make38225(env) {
    return H.capture(function fn38225() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 409; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r12 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = env.p;
              r9 = r10.p;
              r8 = void 0;
              if (r12 === r7) { block = 375; continue; }
            case 53:
              handler = 340;
              r2 = r4;
              r1[4] = r4;
              r12 = r1[1];
              if (r11 === r12) { block = 212; continue; }
              if (r5 === r12) { block = 165; continue; }
              if (r4 === r12) { block = 119; continue; }
              if (r3 === r5) { block = 110; continue; }
              if (!(r3 === r4)) { block = 127; continue; }
              r1[3] = r11;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 110:
              handler = 340;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 119:
              handler = 340;
              if (r3 === r5) { block = 156; continue; }
              if (r3 === r4) { block = 133; continue; }
            case 127:
              handler = 340;
              r1[3] = r11;
              block = 193; continue;
            case 133:
              handler = 340;
              r1[3] = r11;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 156:
              handler = 340;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 165:
              handler = 340;
              r12 = r1[0];
              r13 = r1[2];
              r6 = r13;
              r1[3] = r11;
              r12 = r12.p;
              r12 = r12[2];
              r12 = Reflect.apply(r12, r8, [r13]);
            case 193:
              handler = 340;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r12 = {value: void 0, done: true};
              return r12;
            case 212:
              handler = 340;
              if (r3 === r5) { block = 331; continue; }
              if (r3 === r4) { block = 312; continue; }
              r1[0] = r10;
              r1[3] = r5;
              r12 = r9[1];
              r13 = r9[0];
              if (r12) { block = 276; continue; }
              r12 = r13.stop;
              r14 = Reflect.apply(r12, r13, []);
              r1[1] = r7;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r12 = {value: null, done: false};
              r12.value = r14;
              return r12;
            case 276:
              handler = 340;
              r12 = r13.start;
              r13 = Reflect.apply(r12, r13, []);
              r1[1] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r12 = {value: null, done: false};
              r12.value = r13;
              return r12;
            case 312:
              handler = 340;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 331:
              handler = 340;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 340:
              handler = -1;
              r12 = caught;
              r6 = r12;
              r1[2] = r12;
              r12 = r1[3];
              if (r11 === r12) { block = 366; continue; }
              r1[1] = r5;
              block = 53; continue;
            case 366:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 375:
              handler = -1;
              if (r3 === r5) { block = 407; continue; }
              if (r3 === r4) { block = 395; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 395:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 407:
              handler = -1;
              throw r0;
            case 409:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r15 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r15);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make1325(void 0);
};
