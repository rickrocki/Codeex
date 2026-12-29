// Metro 2769 · requestSessionOpen
module.exports = function(H) {
  // F2770
  function make2770(env) {
    return H.capture(function module2769(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.BURST_OPEN_WINDOW_MS = void 0;
      exports.requestSessionOpen = make18267(scope);
      exports.BURST_OPEN_WINDOW_MS = 100;
      scope[0] = 100;
      scope[1] = "";
      scope[2] = 0;
      return void 0;
    }, env);
  }

  // F18267 · requestSessionOpen
  function make18267(env) {
    return H.capture(function requestSessionOpen(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r4 = arg1;
            r1 = globalThis;
            r2 = H.globalValue("Date");
            r1 = r2.now;
            r2 = Reflect.apply(r1, r2, []);
            r1 = r3[1];
            if (!(r4 === r1)) { block = 47; continue; }
            r1 = r3[2];
            r1 = r2 - r1;
            r0 = r3[0];
            if (r1 < r0) { block = 68; continue; }
          case 47:
            r1 = arg2;
            r3[1] = r4;
            r3[2] = r2;
            r0 = void 0;
            r1 = Reflect.apply(r1, r0, []);
            r0 = true;
            return r0;
          case 68:
            r0 = false;
            return r0;
        }
      }
    }, env);
  }

  return make2770(void 0);
};
