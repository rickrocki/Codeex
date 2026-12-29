// Metro 43 · flattenStyle
module.exports = function(H) {
  // F44
  function make44(env) {
    return H.capture(function module43(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = make3266(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      exports.default = make3267(scope);
      return void 0;
    }, env);
  }

  // F3266 · flattenStyleArrayInto
  function make3266(env) {
    return H.capture(function flattenStyleArrayInto(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r12 = env;
            r11 = arg1;
            r10 = arg2;
            r9 = r10.length;
            r2 = 0;
            r6 = r2 < r9;
            r3 = 1;
            r8 = globalThis;
            r7 = null;
            r0 = 0;
            if (!r6) { block = 121; continue; }
          case 32:
            r14 = r10[r0];
            r1 = r0;
            if (r14 === r7) { block = 113; continue; }
            if (!(typeof r14 === "object")) { block = 113; continue; }
            r15 = H.globalValue("Array");
            r13 = r15.isArray;
            r13 = Reflect.apply(r13, r15, [r14]);
            if (r13) { block = 103; continue; }
            r15 = r14;
            r16 = H.keys(r15); r4 = 0; r5 = r16 && r16.length;
            if (r16 === void 0) { block = 113; continue; }
          case 81:
            r13 = r16[r4++];
            if (r13 === void 0) { block = 113; continue; }
            r18 = r13;
            r17 = r14[r18];
            r11[r18] = r17;
            block = 81; continue;
          case 103:
            r13 = r12[0];
            r6 = Reflect.apply(r13, r2, [r11, r14]);
          case 113:
            r0 = r1 + r3;
            if (r0 < r9) { block = 32; continue; }
          case 121:
            r7 = void 0;
            return r7;
        }
      }
    }, env);
  }

  // F3267 · flattenStyle
  function make3267(env) {
    return H.capture(function flattenStyle(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r14 = env;
            r13 = arg1;
            r9 = null;
            if (r13 === r9) { block = 263; continue; }
            if (!(typeof r13 === "object")) { block = 263; continue; }
            r12 = globalThis;
            r11 = H.globalValue("Array");
            r10 = r11.isArray;
            r10 = Reflect.apply(r10, r11, [r13]);
            if (r10) { block = 46; continue; }
            return r13;
          case 46:
            r10 = {};
            r11 = r13.length;
            r2 = 0;
            r8 = r2 < r11;
            r3 = 1;
            r6 = 0;
            if (!r8) { block = 261; continue; }
          case 70:
            r16 = r13[r6];
            r7 = r6;
            if (r16 === r9) { block = 250; continue; }
            if (!(typeof r16 === "object")) { block = 250; continue; }
            r17 = H.globalValue("Array");
            r15 = r17.isArray;
            r15 = Reflect.apply(r15, r17, [r16]);
            if (r15) { block = 147; continue; }
            r17 = r16;
            r18 = H.keys(r17); r1 = 0; r0 = r18 && r18.length;
            if (r18 === void 0) { block = 250; continue; }
          case 125:
            r15 = r18[r1++];
            if (r15 === void 0) { block = 250; continue; }
            r20 = r15;
            r19 = r16[r20];
            r10[r20] = r19;
            block = 125; continue;
          case 147:
            r15 = r16.length;
            r8 = r2 < r15;
            r0 = 0;
            if (!r8) { block = 250; continue; }
          case 161:
            r18 = r16[r0];
            r1 = r0;
            if (r18 === r9) { block = 242; continue; }
            if (!(typeof r18 === "object")) { block = 242; continue; }
            r19 = H.globalValue("Array");
            r17 = r19.isArray;
            r17 = Reflect.apply(r17, r19, [r18]);
            if (r17) { block = 232; continue; }
            r19 = r18;
            r20 = H.keys(r19); r4 = 0; r5 = r20 && r20.length;
            if (r20 === void 0) { block = 242; continue; }
          case 210:
            r17 = r20[r4++];
            if (r17 === void 0) { block = 242; continue; }
            r22 = r17;
            r21 = r18[r22];
            r10[r22] = r21;
            block = 210; continue;
          case 232:
            r17 = r14[0];
            r8 = Reflect.apply(r17, r2, [r10, r18]);
          case 242:
            r0 = r1 + r3;
            if (r0 < r15) { block = 161; continue; }
          case 250:
            r6 = r7 + r3;
            if (r6 < r11) { block = 70; continue; }
          case 261:
            return r10;
          case 263:
            r9 = void 0;
            return r9;
        }
      }
    }, env);
  }

  return make44(void 0);
};
