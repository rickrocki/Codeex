// Metro 1856 · drawerStaggerDelayMs
module.exports = function(H) {
  // F1857
  function make1857(env) {
    return H.capture(function module1856(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.drawerStaggerDelayMs = make12963(scope);
      scope[0] = 4;
      scope[1] = 50;
      return void 0;
    }, env);
  }

  // F12963 · drawerStaggerDelayMs
  function make12963(env) {
    return H.capture(function drawerStaggerDelayMs(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r5 = env;
      r6 = globalThis;
      r8 = H.globalValue("Math");
      r7 = r8.max;
      r0 = 0;
      r4 = arg1;
      r4 = Reflect.apply(r7, r8, [r0, r4]);
      r3 = r5[0];
      if (!(r4 < r3)) {
        r9 = arg2;
        r8 = H.globalValue("Math");
        r7 = r8.max;
        r0 = r9 - r3;
        r1 = 1;
        r8 = Reflect.apply(r7, r8, [r1, r0]);
        r7 = H.globalValue("Math");
        r6 = r7.round;
        r0 = r4 - r3;
        r2 = 50;
        r0 = r0 + r1;
        r0 = r0 * r2;
        r0 = r0 / r8;
        r6 = Reflect.apply(r6, r7, [r0]);
        r0 = 150;
        r6 = r0 + r6;
        return r6;
      }
      r3 = r5[1];
      r0 = r4 * r3;
      return r0;
    }, env);
  }

  return make1857(void 0);
};
