// Metro 1999 · useAdaptiveWidth
module.exports = function(H) {
  // F2000
  function make2000(env) {
    return H.capture(function module1999(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useAdaptiveWidth = make14064(scope);
      exports.windowFallbackWidth = make14065(void 0);
      const value2 = dependencies[0];
      metroRequire(value2);
      return void 0;
    }, env);
  }

  // F14064 · useAdaptiveWidth
  function make14064(env) {
    return H.capture(function useAdaptiveWidth(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = H.scope(null);
            r5 = r3[0];
            r3 = r3[1];
            r4 = r3[1];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
            r4 = r4.c;
            r0 = 5;
            r4 = Reflect.apply(r4, r1, [r0]);
            r3 = r3[2];
            r3 = Reflect.apply(r5, r1, [r3]);
            r5 = r3.useSettledMeasured;
            r3 = arg1;
            r6 = Reflect.apply(r5, r1, [r3]);
            r2[0] = r6;
            r3 = r4[0];
            if (!(r3 === r6)) { block = 82; continue; }
            r5 = r4[1];
            block = 103; continue;
          case 82:
            r2 = make24767(r2);
            r0 = 0;
            r4[r0] = r6;
            r0 = 1;
            r4[r0] = r2;
            r5 = r2;
          case 103:
            r3 = r4[2];
            r2 = r6.value;
            if (!(r3 === r2)) { block = 130; continue; }
            r2 = r4[3];
            if (!(r2 === r5)) { block = 130; continue; }
            r2 = r4[4];
            block = 176; continue;
          case 130:
            r7 = r6.value;
            r3 = [];
            r3[0] = r7;
            r3[1] = r5;
            r6 = r6.value;
            r0 = 2;
            r4[r0] = r6;
            r0 = 3;
            r4[r0] = r5;
            r0 = 4;
            r4[r0] = r3;
            r2 = r3;
          case 176:
            return r2;
        }
      }
    }, env);
  }

  // F14065 · windowFallbackWidth
  function make14065(env) {
    return H.capture(function windowFallbackWidth(arg1) {
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const global_Math2 = H.globalValue("Math");
      const get_round = global_Math2.round;
      const value = arg1 - 48;
      const value2 = Reflect.apply(get_round, global_Math2, [value]);
      return Reflect.apply(get_max, global_Math, [220, value2]);
    }, env);
  }

  // F24767 · t0
  function make24767(env) {
    return H.capture(function t0(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = globalThis;
      r4 = H.globalValue("Math");
      r3 = r4.round;
      r2 = arg1;
      r2 = r2.nativeEvent;
      r2 = r2.layout;
      r2 = r2.width;
      r4 = Reflect.apply(r3, r4, [r2]);
      r0 = 0;
      if (!(r4 <= r0)) {
        r2 = env;
        r3 = r2[0];
        r2 = r3.report;
        r2 = Reflect.apply(r2, r3, [r4]);
        r1 = void 0;
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  return make2000(void 0);
};
