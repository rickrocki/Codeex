// Metro 347 · asyncGeneratorStep
module.exports = function(H) {
  // F348
  function make348(env) {
    return H.capture(function module347(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = make5257(void 0);
      moduleRecord.exports = make5258(scope);
      const get_exports = moduleRecord.exports;
      get_exports.__esModule = true;
      const get_exports2 = moduleRecord.exports;
      const get_exports3 = moduleRecord.exports;
      get_exports2.default = get_exports3;
      return void 0;
    }, env);
  }

  // F5257 · asyncGeneratorStep
  function make5257(env) {
    return H.capture(function asyncGeneratorStep(arg1, arg2, arg3, arg4, arg5, arg6, arg7) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = void 0;
              r1 = void 0;
              r0 = void 0;
              handler = 90;
              r5 = arg1;
              r3 = arg6;
              r4 = arg7;
              r3 = r5[r3];
              r3 = Reflect.apply(r3, r5, [r4]);
              r1 = r3;
              r0 = r3.value;
              handler = -1;
              r1 = r1.done;
              if (r1) { block = 80; continue; }
              r5 = arg4;
              r4 = arg5;
              r1 = globalThis;
              r6 = H.globalValue("Promise");
              r3 = r6.resolve;
              r1 = r0;
              r3 = Reflect.apply(r3, r6, [r1]);
              r1 = r3.then;
              r1 = Reflect.apply(r1, r3, [r5, r4]);
              block = 88; continue;
            case 80:
              handler = -1;
              r1 = arg2;
              r0 = Reflect.apply(r1, r2, [r0]);
            case 88:
              handler = -1;
              return r2;
            case 90:
              handler = -1;
              r1 = caught;
              r0 = arg3;
              r0 = Reflect.apply(r0, r2, [r1]);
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

  // F5258 · _asyncToGenerator
  function make5258(env) {
    return H.capture(function _asyncToGenerator(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      return make19773(scope);
    }, env);
  }

  // F19773
  function make19773(env) {
    return H.capture(function fn19773() {
      const scope = H.scope(env);
      const value = H.thisArg(this);
      scope[0] = value;
      scope[1] = arguments;
      const global_Promise = H.globalValue("Promise");
      const value2 = make30549(scope);
      const value3 = Reflect.construct(global_Promise, [value2]);
      return H.isObject(value3) ? value3 : void 0;
    }, env);
  }

  // F30549
  function make30549(env) {
    return H.capture(function fn30549(arg1, arg2) {
      const value = env.p.p;
      const scope = H.scope(value);
      scope[0] = arg1;
      scope[1] = arg2;
      const fn__next = make35928(scope);
      scope[3] = fn__next;
      const fn__throw = make35929(scope);
      scope[4] = fn__throw;
      const get_p = env.p;
      const value2 = get_p[0];
      const get_apply = value2.apply;
      const value3 = env[0];
      const value4 = env[1];
      const value5 = Reflect.apply(get_apply, value2, [value3, value4]);
      scope[2] = value5;
      const value6 = value[0];
      value6(value5, arg1, arg2, fn__next, fn__throw, "next", void 0);
      return void 0;
    }, env);
  }

  // F35928 · _next
  function make35928(env) {
    return H.capture(function _next(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = env[2];
      const value3 = env[0];
      const value4 = env[1];
      const value5 = env[3];
      const value6 = env[4];
      value(value2, value3, value4, value5, value6, "next", arg1);
      return void 0;
    }, env);
  }

  // F35929 · _throw
  function make35929(env) {
    return H.capture(function _throw(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = env[2];
      const value3 = env[0];
      const value4 = env[1];
      const value5 = env[3];
      const value6 = env[4];
      value(value2, value3, value4, value5, value6, "throw", arg1);
      return void 0;
    }, env);
  }

  return make348(void 0);
};
