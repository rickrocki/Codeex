// Metro 2670 · claimKeyboard
module.exports = function(H) {
  // F2671
  function make2671(env) {
    return H.capture(function module2670(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[3] = make17872(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.claimKeyboard = make17873(scope);
      exports.isKeyboardClaimed = make17874(scope);
      exports.releaseKeyboardClaims = make17875(scope);
      exports.subscribeKeyboardClaim = make17876(scope);
      scope[0] = 0;
      const global_Set = H.globalValue("Set");
      const value2 = Reflect.construct(global_Set, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[1] = value3;
      const global_Set2 = H.globalValue("Set");
      const value4 = Reflect.construct(global_Set2, []);
      const value5 = H.isObject(value4) ? value4 : void 0;
      scope[2] = value5;
      return void 0;
    }, env);
  }

  // F17872 · notify
  function make17872(env) {
    return H.capture(function notify() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r0 = r0[2];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 15:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 42; continue; }
              handler = 35;
              r3 = Reflect.apply(r3, r0, []);
              block = 15; continue;
            case 35:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 42:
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

  // F17873 · claimKeyboard
  function make17873(env) {
    return H.capture(function claimKeyboard() {
      const scope = H.scope(env);
      const value = env[0];
      const value2 = H.inc(value);
      env[0] = value2;
      scope[0] = value2;
      const value3 = env[1];
      const get_add = value3.add;
      Reflect.apply(get_add, value3, [value2]);
      const value4 = env[3];
      value4();
      return make28320(scope);
    }, env);
  }

  // F17874 · isKeyboardClaimed
  function make17874(env) {
    return H.capture(function isKeyboardClaimed() {
      const value = env[1];
      const get_size = value.size;
      return get_size > 0;
    }, env);
  }

  // F17875 · releaseKeyboardClaims
  function make17875(env) {
    return H.capture(function releaseKeyboardClaims() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r5 = r3[1];
      r4 = r5.size;
      r0 = 0;
      if (!(r4 === r0)) {
        r4 = r5.clear;
        r4 = Reflect.apply(r4, r5, []);
        r3 = r3[3];
        r1 = void 0;
        r2 = Reflect.apply(r3, r1, []);
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F17876 · subscribeKeyboardClaim
  function make17876(env) {
    return H.capture(function subscribeKeyboardClaim(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[2];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make28321(scope);
    }, env);
  }

  // F28320
  function make28320(env) {
    return H.capture(function fn28320() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env.p;
      r4 = r2[1];
      r3 = r4.delete;
      r5 = env;
      r0 = r5[0];
      r3 = Reflect.apply(r3, r4, [r0]);
      if (r3) {
        r2 = r2[3];
        r1 = void 0;
        r1 = Reflect.apply(r2, r1, []);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F28321
  function make28321(env) {
    return H.capture(function fn28321() {
      const get_p = env.p;
      const value = get_p[2];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  return make2671(void 0);
};
