// Metro 1463 · randomUuid
module.exports = function(H) {
  // F1464
  function make1464(env) {
    return H.capture(function module1463(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.randomUuid = make10403(void 0);
      return void 0;
    }, env);
  }

  // F10403 · randomUuid
  function make10403(env) {
    return H.capture(function randomUuid() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r18 = "";
            r3 = 1;
            r7 = 36;
            r17 = "-";
            r16 = "4";
            r15 = globalThis;
            r4 = 4;
            r5 = 8;
            r14 = "0123456789abcdef";
            r6 = 16;
            r8 = 19;
            r9 = 14;
            r10 = 23;
            r11 = 18;
            r12 = 13;
            r0 = 0;
          case 54:
            r2 = r0;
            r19 = r18;
            if (r2 === r5) { block = 189; continue; }
            if (r2 === r12) { block = 189; continue; }
            if (r2 === r11) { block = 189; continue; }
            if (r2 === r10) { block = 189; continue; }
            if (r2 === r9) { block = 183; continue; }
            if (r2 === r8) { block = 133; continue; }
            r20 = H.globalValue("Math");
            r13 = r20.floor;
            r22 = H.globalValue("Math");
            r21 = r22.random;
            r21 = Reflect.apply(r21, r22, []);
            r1 = r21 * r6;
            r13 = Reflect.apply(r13, r20, [r1]);
            r13 = r14[r13];
            r13 = r19 + r13;
            block = 193; continue;
          case 133:
            r21 = H.globalValue("Math");
            r20 = r21.floor;
            r23 = H.globalValue("Math");
            r22 = r23.random;
            r22 = Reflect.apply(r22, r23, []);
            r1 = r22 * r4;
            r20 = Reflect.apply(r20, r21, [r1]);
            r20 = r5 + r20;
            r20 = r14[r20];
            r13 = r19 + r20;
            block = 193; continue;
          case 183:
            r13 = r19 + r16;
            block = 193; continue;
          case 189:
            r13 = r19 + r17;
          case 193:
            r0 = r2 + r3;
            r18 = r13;
            if (r0 < r7) { block = 54; continue; }
            return r13;
        }
      }
    }, env);
  }

  return make1464(void 0);
};
