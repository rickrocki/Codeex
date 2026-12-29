// Metro 307 · bezier
module.exports = function(H) {
  // F308
  function make308(env) {
    return H.capture(function module307(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make4958(void 0);
      return void 0;
    }, env);
  }

  // F4958 · bezier
  function make4958(env) {
    return H.capture(function bezier(arg1, arg2, arg3, arg4) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = arg1;
            r2 = 0;
            if (!(r9 >= r2)) { block = 27; continue; }
            r4 = 1;
            if (!(r9 <= r4)) { block = 27; continue; }
            r10 = arg3;
            if (!(r10 >= r2)) { block = 27; continue; }
            if (r10 <= r4) { block = 58; continue; }
          case 27:
            r6 = globalThis;
            r8 = H.globalValue("Error");
            r7 = void 0;
            r11 = "bezier x values must be in [0, 1] range";
            r12 = r7;
            r6 = Reflect.construct(r8, [r11]);
            r6 = H.isObject(r6) ? r6 : r7;
            throw r6;
          case 58:
            r7 = arg2;
            r8 = arg4;
            if (!(r9 === r7)) { block = 72; continue; }
            if (r10 === r8) { block = 172; continue; }
          case 72:
            r6 = H.scope(env);
            r2 = 3;
            r3 = r2 * r9;
            r0 = r2 * r10;
            r1 = 2;
            r0 = r3 - r0;
            r0 = r0 + r4;
            r0 = r0 / r1;
            r6[0] = r0;
            r0 = r1 * r9;
            r0 = r10 - r0;
            r6[1] = r0;
            r6[2] = r9;
            r3 = r2 * r7;
            r0 = r2 * r8;
            r0 = r3 - r0;
            r0 = r0 + r4;
            r6[3] = r0;
            r1 = r1 * r7;
            r1 = r8 - r1;
            r1 = r2 * r1;
            r6[4] = r1;
            r2 = r2 * r7;
            r6[5] = r2;
            r6 = make19666(r6);
            return r6;
          case 172:
            r5 = void 0;
            r6 = make19665(r5);
            return r6;
        }
      }
    }, env);
  }

  // F19665 · LinearEasing
  function make19665(env) {
    return H.capture(function LinearEasing(arg1) {
      "use strict";
      return arg1;
    }, env);
  }

  // F19666 · BezierEasing
  function make19666(env) {
    return H.capture(function BezierEasing(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r15 = arg1;
            r9 = 0;
            if (r15 <= r9) { block = 453; continue; }
            r7 = 1;
            if (r15 >= r7) { block = 451; continue; }
            r13 = env;
            r10 = r13[0];
            r11 = r13[1];
            r14 = r13[2];
            r12 = globalThis;
            r18 = H.globalValue("Math");
            r17 = r18.max;
            r19 = H.globalValue("Math");
            r16 = r19.sqrt;
            r16 = Reflect.apply(r16, r19, [r15]);
            r16 = Reflect.apply(r17, r18, [r14, r16]);
            r0 = r7 / r16;
            r6 = r15 * r0;
            r3 = r6 * r0;
            r5 = r14 * r0;
            r2 = r11 * r3;
            r4 = r5 * r5;
            r1 = r4 + r2;
            r0 = r10 * r6;
            r3 = r0 * r3;
            r0 = 1.5;
            r0 = r0 * r2;
            r4 = r4 + r0;
            r0 = -r5;
            r0 = r0 * r4;
            r3 = r0 - r3;
            r0 = r1 * r1;
            r4 = r0 * r1;
            r0 = r3 * r3;
            r4 = r0 - r4;
            if (r1 === r9) { block = 308; continue; }
            r0 = 1e-12;
            r0 = r0 * r3;
            r0 = r0 * r3;
            if (r0 < r4) { block = 308; continue; }
            r15 = H.globalValue("Math");
            r14 = r15.sqrt;
            r22 = Reflect.apply(r14, r15, [r1]);
            r0 = 2;
            r0 = r0 * r22;
            r15 = H.globalValue("Math");
            r14 = r15.cos;
            r18 = H.globalValue("Math");
            r17 = r18.acos;
            r20 = H.globalValue("Math");
            r19 = r20.max;
            r21 = H.globalValue("Math");
            r16 = r21.min;
            r8 = r1 * r22;
            r2 = -r3;
            r2 = r2 / r8;
            r16 = Reflect.apply(r16, r21, [r7, r2]);
            r2 = -1;
            r16 = Reflect.apply(r19, r20, [r2, r16]);
            r16 = Reflect.apply(r17, r18, [r16]);
            r2 = 3;
            r2 = r16 / r2;
            r14 = Reflect.apply(r14, r15, [r2]);
            r0 = r0 * r14;
            block = 392; continue;
          case 308:
            r16 = H.globalValue("Math");
            r15 = r16.cbrt;
            if (r3 < r9) { block = 347; continue; }
            r17 = H.globalValue("Math");
            r14 = r17.sqrt;
            r14 = Reflect.apply(r14, r17, [r4]);
            r14 = r3 + r14;
            block = 368; continue;
          case 347:
            r18 = H.globalValue("Math");
            r17 = r18.sqrt;
            r17 = Reflect.apply(r17, r18, [r4]);
            r14 = r3 - r17;
          case 368:
            r14 = Reflect.apply(r15, r16, [r14]);
            r14 = -r14;
            r1 = r1 / r14;
            r1 = r14 + r1;
            if (r1) { block = 389; continue; }
            r1 = 0;
          case 389:
            r0 = r1;
          case 392:
            r14 = H.globalValue("Math");
            r12 = r14.min;
            r0 = r0 + r5;
            r0 = r6 / r0;
            r12 = Reflect.apply(r12, r14, [r7, r0]);
            r10 = r13[3];
            r0 = r10 * r12;
            r10 = r13[4];
            r0 = r0 + r10;
            r0 = r0 * r12;
            r10 = r13[5];
            r0 = r0 + r10;
            r0 = r0 * r12;
            return r0;
          case 451:
            return r7;
          case 453:
            return r9;
        }
      }
    }, env);
  }

  return make308(void 0);
};
