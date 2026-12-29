// Metro 2240 · clampScrollOffset
module.exports = function(H) {
  // F2241
  function make2241(env) {
    return H.capture(function module2240(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.clampScrollOffset = make15775(void 0);
      return void 0;
    }, env);
  }

  // F15775 · clampScrollOffset
  function make15775(env) {
    return H.capture(function clampScrollOffset(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = arg1;
      r6 = globalThis;
      r4 = H.globalValue("Number");
      r3 = r4.isFinite;
      r3 = Reflect.apply(r3, r4, [r2]);
      r0 = 0;
      r5 = 0;
      if (r3) {
        r1 = r2 > r0;
        r5 = 0;
        if (r1) {
          r5 = r2;
        }
      }
      r2 = arg2;
      r4 = H.globalValue("Number");
      r3 = r4.isFinite;
      r3 = Reflect.apply(r3, r4, [r2]);
      r8 = 0;
      if (r3) {
        r1 = r2 > r0;
        r8 = 0;
        if (r1) {
          r8 = r2;
        }
      }
      r3 = arg3;
      r4 = H.globalValue("Number");
      r2 = r4.isFinite;
      r4 = Reflect.apply(r2, r4, [r3]);
      r2 = 0;
      if (r4) {
        r1 = r3 > r0;
        r2 = 0;
        if (r1) {
          r2 = r3;
        }
      }
      if (!(r8 <= r0)) {
        if (!(r2 <= r0)) {
          r4 = H.globalValue("Math");
          r3 = r4.min;
          r7 = H.globalValue("Math");
          r6 = r7.max;
          r2 = r8 - r2;
          r2 = Reflect.apply(r6, r7, [r0, r2]);
          r2 = Reflect.apply(r3, r4, [r5, r2]);
          return r2;
        }
      }
      return r0;
    }, env);
  }

  return make2241(void 0);
};
