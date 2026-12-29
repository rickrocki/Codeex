// Metro 2497 · useStableHandlers
module.exports = function(H) {
  // F2498
  function make2498(env) {
    return H.capture(function module2497(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useStableHandlers = make17133(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      return void 0;
    }, env);
  }

  // F17133 · useStableHandlers
  function make17133(env) {
    return H.capture(function useStableHandlers(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r1 = H.scope(null);
      r6 = arg1;
      r1[0] = r6;
      r3 = arguments[1];
      r0 = void 0;
      if (!(!(r3 === r0))) {
        r3 = "";
      }
      r2 = env;
      r1[1] = r3;
      r1[2] = r0;
      r2 = r2[0];
      r7 = r2.default;
      r5 = r7.useMemo;
      r4 = [];
      r4[0] = r3;
      r3 = make27463(r1);
      r5 = Reflect.apply(r5, r7, [r3, r4]);
      r1[2] = r5;
      r5.current = r6;
      r3 = globalThis;
      r4 = H.globalValue("Object");
      r3 = r4.keys;
      r6 = Reflect.apply(r3, r4, [r6]);
      r4 = r6.filter;
      r3 = make27464(r1);
      r6 = Reflect.apply(r4, r6, [r3]);
      r4 = r6.join;
      r3 = ",";
      r6 = Reflect.apply(r4, r6, [r3]);
      r4 = r2.default;
      r3 = r4.useMemo;
      r2 = [];
      r2[0] = r6;
      r2[1] = r5;
      r1 = make27465(r1);
      r1 = Reflect.apply(r3, r4, [r1, r2]);
      return r1;
    }, env);
  }

  // F27463
  function make27463(env) {
    return H.capture(function fn27463() {
      const value = {key: null, current: null};
      const value2 = env[1];
      value.key = value2;
      const value3 = {};
      value.current = value3;
      return value;
    }, env);
  }

  // F27464
  function make27464(env) {
    return H.capture(function fn27464(arg1) {
      const value = env[0];
      const value2 = value[arg1];
      return value2 !== void 0;
    }, env);
  }

  // F27465
  function make27465(env) {
    return H.capture(function fn27465() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = H.scope(env);
              r0 = {};
              r1[0] = r0;
              r4 = make34318(r1);
              r1 = globalThis;
              r3 = H.globalValue("Object");
              r2 = r3.keys;
              r1 = env;
              r1 = r1[2];
              r1 = r1.current;
              r1 = Reflect.apply(r2, r3, [r1]);
              r3 = r1;
              r2 = H.begin(r3);
              r1 = void 0;
            case 52:
              handler = -1;
              r5 = r3;
              step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
              r6 = r2;
              if (r6 === r1) { block = 85; continue; }
              handler = 78;
              r5 = Reflect.apply(r4, r1, [r5]);
              if (r5) { block = 76; continue; }
              block = 52; continue;
            case 76:
              handler = 78;
              block = 52; continue;
            case 78:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 85:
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

  // F34318 · _loop
  function make34318(env) {
    return H.capture(function _loop(arg1) {
      var r0, r1, r2, r3, r4;
      r3 = env.p;
      r2 = H.scope(r3);
      r4 = arg1;
      r2[0] = r4;
      r3 = r3[2];
      r3 = r3.current;
      r3 = r3[r4];
      r1 = void 0;
      if (!(r3 === r1)) {
        r3 = env;
        r3 = r3[0];
        r2 = make37562(r2);
        r3[r4] = r2;
        return r1;
      }
      r0 = 1;
      return r0;
    }, env);
  }

  // F37562
  function make37562(env) {
    return H.capture(function fn37562() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r9 = 0;
      r6 = H.rest(arguments, r9);
      r2 = env.p;
      r2 = r2[2];
      r5 = r2.current;
      r2 = env;
      r2 = r2[0];
      r4 = r5[r2];
      r1 = null;
      r1 = r4 == r1;
      r2 = void 0;
      if (!(r1)) {
        r3 = [];
        r9 = r3;
        r8 = r6;
        r7 = 0;
        r0 = H.append(r9, r8, r7);
        r9 = r4;
        r8 = r3;
        r7 = r5;
        r2 = Reflect.apply(r9, r7, r8);
      }
      return r2;
    }, env);
  }

  return make2498(void 0);
};
