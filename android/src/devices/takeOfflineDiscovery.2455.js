// Metro 2455 · takeOfflineDiscovery
module.exports = function(H) {
  // F2456
  function make2456(env) {
    return H.capture(function module2455(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.takeOfflineDiscovery = make16967(void 0);
      return void 0;
    }, env);
  }

  // F16967 · takeOfflineDiscovery
  function make16967(env) {
    return H.capture(function takeOfflineDiscovery(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            r3 = arg2;
            r2 = arg3;
            r1 = r4.get;
            r1 = Reflect.apply(r1, r4, [r3]);
            r0 = void 0;
            if (r1 === r0) { block = 40; continue; }
            if (!(r2 >= r1)) { block = 40; continue; }
            r5 = arg4;
            r1 = r2 - r1;
            if (r1 < r5) { block = 55; continue; }
          case 40:
            r1 = r4.set;
            r1 = Reflect.apply(r1, r4, [r3, r2]);
            r0 = true;
            return r0;
          case 55:
            r0 = false;
            return r0;
        }
      }
    }, env);
  }

  return make2456(void 0);
};
