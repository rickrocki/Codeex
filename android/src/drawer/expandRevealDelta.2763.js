// Metro 2763 · expandRevealDelta
module.exports = function(H) {
  // F2764
  function make2764(env) {
    return H.capture(function module2763(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.expandRevealDelta = make18250(scope);
      scope[0] = 8;
      scope[1] = 8;
      return void 0;
    }, env);
  }

  // F18250 · expandRevealDelta
  function make18250(env) {
    return H.capture(function expandRevealDelta(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arg1;
            r4 = r6.scrollY;
            r5 = r6.viewport;
            r11 = r6.rowTop;
            r3 = r6.rowHeight;
            r8 = r6.addedHeight;
            r9 = r6.maxScrollY;
            r1 = 0;
            if (!(r5 > r1)) { block = 49; continue; }
            if (r8 > r1) { block = 53; continue; }
          case 49:
            r2 = null;
            return r2;
          case 53:
            r12 = env;
            r3 = r11 + r3;
            r3 = r3 + r8;
            r2 = r12[1];
            r0 = r5 - r2;
            if (r3 <= r0) { block = 213; continue; }
            r5 = globalThis;
            r7 = H.globalValue("Math");
            r6 = r7.min;
            r10 = H.globalValue("Math");
            r3 = r10.max;
            r2 = r12[0];
            r0 = r11 - r2;
            r3 = Reflect.apply(r3, r10, [r1, r0]);
            r3 = Reflect.apply(r6, r7, [r8, r3]);
            if (r3 > r1) { block = 131; continue; }
            r2 = null;
            return r2;
          case 131:
            r7 = H.globalValue("Number");
            r6 = r7.isFinite;
            r6 = Reflect.apply(r6, r7, [r9]);
            r7 = Infinity;
            if (!r6) { block = 177; continue; }
            r8 = H.globalValue("Math");
            r6 = r8.max;
            r7 = Reflect.apply(r6, r8, [r1, r9]);
          case 177:
            r6 = H.globalValue("Math");
            r5 = r6.min;
            r3 = r4 + r3;
            r3 = Reflect.apply(r5, r6, [r3, r7]);
            r4 = r3 - r4;
            r3 = null;
            if (!(r4 > r1)) { block = 211; continue; }
            r3 = r4;
          case 211:
            return r3;
          case 213:
            r2 = null;
            return r2;
        }
      }
    }, env);
  }

  return make2764(void 0);
};
