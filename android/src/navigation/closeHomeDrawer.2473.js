// Metro 2473 · closeHomeDrawer
module.exports = function(H) {
  // F2474
  function make2474(env) {
    return H.capture(function module2473(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.closeHomeDrawer = make17048(scope);
      exports.isHomeDrawerOpen = make17049(scope);
      exports.registerHomeDrawer = make17047(scope);
      scope[0] = null;
      return void 0;
    }, env);
  }

  // F17047 · registerHomeDrawer
  function make17047(env) {
    return H.capture(function registerHomeDrawer(arg1) {
      env[0] = arg1;
      return void 0;
    }, env);
  }

  // F17048 · closeHomeDrawer
  function make17048(env) {
    return H.capture(function closeHomeDrawer() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r3 = r1[0];
            if (!r3) { block = 23; continue; }
            r2 = r3.isOpen;
            r2 = Reflect.apply(r2, r3, []);
            if (r2) { block = 27; continue; }
          case 23:
            r0 = false;
            return r0;
          case 27:
            r2 = r1[0];
            r1 = r2.close;
            r1 = Reflect.apply(r1, r2, []);
            r0 = true;
            return r0;
        }
      }
    }, env);
  }

  // F17049 · isHomeDrawerOpen
  function make17049(env) {
    return H.capture(function isHomeDrawerOpen() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = globalThis;
      r3 = H.globalValue("Boolean");
      r2 = env;
      r5 = r2[0];
      r0 = null;
      r1 = r5 == r0;
      r0 = void 0;
      r2 = void 0;
      if (!(r1)) {
        r4 = r5.isOpen;
        r2 = Reflect.apply(r4, r5, []);
      }
      r2 = Reflect.apply(r3, r0, [r2]);
      return r2;
    }, env);
  }

  return make2474(void 0);
};
