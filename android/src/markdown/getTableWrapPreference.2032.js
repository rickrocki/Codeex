// Metro 2032 · getTableWrapPreference
module.exports = function(H) {
  // F2033
  function make2033(env) {
    return H.capture(function module2032(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.TABLE_WRAP_PREFERENCE_KEY = void 0;
      exports.getTableWrapPreference = make14371(scope);
      exports.hydrateTableWrapPreference = make14373(scope);
      exports.setTableWrapPreference = make14374(scope);
      exports.subscribeTableWrapPreference = make14372(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      exports.TABLE_WRAP_PREFERENCE_KEY = "dsh.ui.markdown-table-wrap.v1";
      scope[1] = "dsh.ui.markdown-table-wrap.v1";
      scope[2] = false;
      scope[3] = false;
      scope[4] = null;
      const global_Set = H.globalValue("Set");
      const value5 = Reflect.construct(global_Set, []);
      const value6 = H.isObject(value5) ? value5 : void 0;
      scope[5] = value6;
      return void 0;
    }, env);
  }

  // F14371 · getTableWrapPreference
  function make14371(env) {
    return H.capture(function getTableWrapPreference() {
      return env[2];
    }, env);
  }

  // F14372 · subscribeTableWrapPreference
  function make14372(env) {
    return H.capture(function subscribeTableWrapPreference(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[5];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make25128(scope);
    }, env);
  }

  // F14373 · hydrateTableWrapPreference
  function make14373(env) {
    return H.capture(function hydrateTableWrapPreference() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r0 = r3[3];
      if (!(r0)) {
        r1 = r3[4];
        if (!(r1)) {
          r2 = r3[0];
          r5 = r2.default;
          r4 = r5.getItem;
          r2 = r3[1];
          r5 = Reflect.apply(r4, r5, [r2]);
          r4 = r5.then;
          r2 = make25129(r3);
          r5 = Reflect.apply(r4, r5, [r2]);
          r4 = r5.catch;
          r2 = make25130(r3);
          r5 = Reflect.apply(r4, r5, [r2]);
          r4 = r5.finally;
          r2 = make25131(r3);
          r2 = Reflect.apply(r4, r5, [r2]);
          r3[4] = r2;
          return r2;
        }
        return r1;
      }
      r1 = globalThis;
      r2 = H.globalValue("Promise");
      r1 = r2.resolve;
      r1 = Reflect.apply(r1, r2, []);
      return r1;
    }, env);
  }

  // F14374 · setTableWrapPreference
  function make14374(env) {
    return H.capture(function setTableWrapPreference(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r5 = arg1;
      r0 = true;
      r1[3] = r0;
      r2 = r1[2];
      if (!(r2 === r5)) {
        r1[2] = r5;
        r4 = r1[5];
        r3 = r4.forEach;
        r0 = void 0;
        r2 = make25127(r0);
        r2 = Reflect.apply(r3, r4, [r2]);
        r2 = r1[0];
        r4 = r2.default;
        r3 = r4.setItem;
        r2 = r1[1];
        r1 = "false";
        if (r5) {
          r1 = "true";
        }
        r3 = Reflect.apply(r3, r4, [r2, r1]);
        r2 = r3.catch;
        r1 = make25132(r0);
        r1 = Reflect.apply(r2, r3, [r1]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F25127
  function make25127(env) {
    return H.capture(function fn25127(arg1) {
      return arg1();
    }, env);
  }

  // F25128
  function make25128(env) {
    return H.capture(function fn25128() {
      const get_p = env.p;
      const value = get_p[5];
      const get_delete = value.delete;
      const value2 = env[0];
      return Reflect.apply(get_delete, value, [value2]);
    }, env);
  }

  // F25129
  function make25129(env) {
    return H.capture(function fn25129(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r0 = null;
      if (!(r3 === r0)) {
        r1 = env;
        r0 = r1[3];
        if (!(r0)) {
          r0 = true;
          r1[3] = r0;
          r2 = "true";
          r0 = r3 === r2;
          r2 = r1[2];
          if (!(r0 === r2)) {
            r1[2] = r0;
            r3 = r1[5];
            r2 = r3.forEach;
            r0 = void 0;
            r1 = make25127(r0);
            r1 = Reflect.apply(r2, r3, [r1]);
            return r0;
          }
          r0 = void 0;
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F25130
  function make25130(env) {
    return H.capture(function fn25130() {
      env[3] = true;
      return void 0;
    }, env);
  }

  // F25131
  function make25131(env) {
    return H.capture(function fn25131() {
      env[4] = null;
      return void 0;
    }, env);
  }

  // F25132
  function make25132(env) {
    return H.capture(function fn25132() {
      return void 0;
    }, env);
  }

  return make2033(void 0);
};
