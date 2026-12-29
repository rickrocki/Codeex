// Metro 2580 · traceActionPhase
module.exports = function(H) {
  // F2581
  function make2581(env) {
    return H.capture(function module2580(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.traceActionPhase = make17526(scope);
      return void 0;
    }, env);
  }

  // F17526 · traceActionPhase
  function make17526(env) {
    return H.capture(function traceActionPhase(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = H.scope(env);
              r6 = arg1;
              r0[0] = r6;
              r5 = arguments[2];
              r4 = void 0;
              if (!(r5 === r4)) { block = 23; continue; }
              r5 = "";
            case 23:
              handler = -1;
              r1 = env;
              r7 = arg2;
              r0[1] = r5;
              r0[2] = r4;
              r2 = r1[0];
              r1 = r1[1];
              r3 = r1[0];
              r3 = Reflect.apply(r2, r4, [r3]);
              r3 = r3.beginActionWork;
              r3 = Reflect.apply(r3, r4, []);
              r0[2] = r3;
              if (r3) { block = 77; continue; }
              r8 = Reflect.apply(r7, r4, []);
              return r8;
            case 77:
              handler = 99;
              r8 = Reflect.apply(r7, r4, []);
              r7 = r8.finally;
              r0 = make27911(r0);
              r0 = Reflect.apply(r7, r8, [r0]);
              handler = -1;
              return r0;
            case 99:
              handler = -1;
              r0 = caught;
              r1 = r1[0];
              r1 = Reflect.apply(r2, r4, [r1]);
              r2 = r1.endActionPhase;
              r10 = 0;
              r13 = void 0;
              r12 = r6;
              r11 = r3;
              r9 = r5;
              r1 = Reflect.apply(r2, r13, [r12, r11, r10, r9]);
              throw r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F27911
  function make27911(env) {
    return H.capture(function fn27911() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_endActionPhase = value4.endActionPhase;
      const value5 = env[0];
      const value6 = env[2];
      const value7 = env[1];
      return get_endActionPhase(value5, value6, 0, value7);
    }, env);
  }

  return make2581(void 0);
};
