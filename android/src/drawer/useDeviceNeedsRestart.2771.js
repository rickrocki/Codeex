// Metro 2771 · useDeviceNeedsRestart
module.exports = function(H) {
  // F2772
  function make2772(env) {
    return H.capture(function module2771(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useDeviceNeedsRestart = make18271(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F18271 · useDeviceNeedsRestart
  function make18271(env) {
    return H.capture(function useDeviceNeedsRestart(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r6 = arg1;
            r8 = r3[0];
            r2 = r3[1];
            r4 = r2[1];
            r1 = void 0;
            r4 = Reflect.apply(r8, r1, [r4]);
            r4 = r4.c;
            r0 = 3;
            r4 = Reflect.apply(r4, r1, [r0]);
            r3 = r3[2];
            r7 = r3.useSyncExternalStore;
            r3 = r2[2];
            r3 = Reflect.apply(r8, r1, [r3]);
            r5 = r3.subscribeDeviceRestart;
            r3 = r2[2];
            r3 = Reflect.apply(r8, r1, [r3]);
            r3 = r3.getDeviceRestartFlags;
            r2 = r2[2];
            r2 = Reflect.apply(r8, r1, [r2]);
            r2 = r2.getDeviceRestartFlags;
            r5 = Reflect.apply(r7, r1, [r5, r3, r2]);
            r2 = r4[0];
            if (!(r2 === r6)) { block = 122; continue; }
            r2 = r4[1];
            if (!(r2 === r5)) { block = 122; continue; }
            r2 = r4[2];
            block = 155; continue;
          case 122:
            r3 = r5.has;
            r3 = Reflect.apply(r3, r5, [r6]);
            r0 = 0;
            r4[r0] = r6;
            r0 = 1;
            r4[r0] = r5;
            r0 = 2;
            r4[r0] = r3;
            r2 = r3;
          case 155:
            return r2;
        }
      }
    }, env);
  }

  return make2772(void 0);
};
