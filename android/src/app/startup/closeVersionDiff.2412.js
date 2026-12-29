// Metro 2412 · closeVersionDiff
module.exports = function(H) {
  // F2413
  function make2413(env) {
    return H.capture(function module2412(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[3] = make16643(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.closeVersionDiff = make16648(scope);
      exports.getVersionDiff = make16645(scope);
      exports.getVersionDiffRevision = make16646(scope);
      exports.openVersionDiff = make16644(scope);
      exports.subscribeVersionDiff = make16647(scope);
      scope[0] = null;
      scope[1] = 0;
      const global_Set = H.globalValue("Set");
      const value2 = Reflect.construct(global_Set, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[2] = value3;
      return void 0;
    }, env);
  }

  // F16643 · publish
  function make16643(env) {
    return H.capture(function publish() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = env;
              r0 = r3[2];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 15:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 47; continue; }
              handler = 40;
              r4 = r3[0];
              r4 = Reflect.apply(r5, r0, [r4]);
              block = 15; continue;
            case 40:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 47:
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

  // F16644 · openVersionDiff
  function make16644(env) {
    return H.capture(function openVersionDiff(arg1) {
      env[0] = arg1;
      const value = env[1];
      const value2 = value + 1;
      env[1] = value2;
      const value3 = env[3];
      value3();
      return void 0;
    }, env);
  }

  // F16645 · getVersionDiff
  function make16645(env) {
    return H.capture(function getVersionDiff() {
      return env[0];
    }, env);
  }

  // F16646 · getVersionDiffRevision
  function make16646(env) {
    return H.capture(function getVersionDiffRevision() {
      return env[1];
    }, env);
  }

  // F16647 · subscribeVersionDiff
  function make16647(env) {
    return H.capture(function subscribeVersionDiff(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[2];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make27198(scope);
    }, env);
  }

  // F16648 · closeVersionDiff
  function make16648(env) {
    return H.capture(function closeVersionDiff() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = env;
      r4 = r3[0];
      r1 = null;
      if (!(r4 === r1)) {
        r3[0] = r1;
        r1 = r3[1];
        r0 = 1;
        r0 = r1 + r0;
        r3[1] = r0;
        r3 = r3[3];
        r1 = void 0;
        r2 = Reflect.apply(r3, r1, []);
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F27198
  function make27198(env) {
    return H.capture(function fn27198() {
      const get_p = env.p;
      const value = get_p[2];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  return make2413(void 0);
};
