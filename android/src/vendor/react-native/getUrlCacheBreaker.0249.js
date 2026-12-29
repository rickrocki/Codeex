// Metro 249 · getUrlCacheBreaker
module.exports = function(H) {
  // F250
  function make250(env) {
    return H.capture(function module249(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.getUrlCacheBreaker = make4645(scope);
      exports.pickScale = make4643(scope);
      exports.setUrlCacheBreaker = make4644(scope);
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

  // F4643 · pickScale
  function make4643(env) {
    return H.capture(function pickScale(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = arg2;
            r4 = null;
            if (!(r7 == r4)) { block = 30; continue; }
            r5 = env;
            r5 = r5[0];
            r6 = r5.default;
            r5 = r6.get;
            r7 = Reflect.apply(r5, r6, []);
          case 30:
            r5 = arg1;
            r6 = r5.length;
            r0 = 0;
            r4 = r0 < r6;
            r2 = 1;
            if (!r4) { block = 74; continue; }
          case 50:
            r6 = r5[r0];
            r1 = r0;
            if (r6 >= r7) { block = 95; continue; }
            r0 = r1 + r2;
            r6 = r5.length;
            if (r0 < r6) { block = 50; continue; }
          case 74:
            r6 = r5.length;
            r0 = r6 - r2;
            r6 = r5[r0];
            if (r6) { block = 93; continue; }
            r6 = r2;
          case 93:
            return r6;
          case 95:
            r5 = r5[r1];
            return r5;
        }
      }
    }, env);
  }

  // F4644 · setUrlCacheBreaker
  function make4644(env) {
    return H.capture(function setUrlCacheBreaker(arg1) {
      env[1] = arg1;
      return void 0;
    }, env);
  }

  // F4645 · getUrlCacheBreaker
  function make4645(env) {
    return H.capture(function getUrlCacheBreaker() {
      var r0, r1, r2;
      r1 = env;
      r2 = r1[1];
      r0 = null;
      if (!(r2 == r0)) {
        r1 = r1[1];
        return r1;
      }
      r1 = "";
      return r1;
    }, env);
  }

  return make250(void 0);
};
