// Metro 98 · unstable_setLogListeners
module.exports = function(H) {
  // F99
  function make99(env) {
    return H.capture(function module98(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      const fn_deepDiffer = make3968(scope);
      scope[1] = fn_deepDiffer;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      fn_deepDiffer.unstable_setLogListeners = make3967(scope);
      exports.default = fn_deepDiffer;
      return void 0;
    }, env);
  }

  // F3967 · unstable_setLogListeners
  function make3967(env) {
    return H.capture(function unstable_setLogListeners(arg1) {
      "use strict";
      env[0] = arg1;
      return void 0;
    }, env);
  }

  // F3968 · deepDiffer
  function make3968(env) {
    return H.capture(function deepDiffer(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = arguments[2];
            r6 = void 0;
            if (!(r8 === r6)) { block = 15; continue; }
            r8 = -1;
          case 15:
            r13 = r8;
            if (!(typeof r8 === "number")) { block = 29; continue; }
            r13 = arguments[3];
          case 29:
            r12 = -1;
            if (!(typeof r8 === "number")) { block = 46; continue; }
            r12 = r8;
          case 46:
            r0 = 0;
            if (r12 === r0) { block = 468; continue; }
            r10 = arg1;
            r9 = arg2;
            if (r10 === r9) { block = 464; continue; }
            r11 = env;
            if (!(typeof r10 === "function")) { block = 87; continue; }
            if (typeof r9 === "function") { block = 374; continue; }
          case 87:
            if (!(typeof r10 === "object")) { block = 368; continue; }
            r5 = null;
            if (r10 === r5) { block = 368; continue; }
            if (!(typeof r9 === "object")) { block = 364; continue; }
            if (r9 === r5) { block = 364; continue; }
            r14 = r10.constructor;
            r8 = r9.constructor;
            if (!(r14 === r8)) { block = 360; continue; }
            r8 = globalThis;
            r15 = H.globalValue("Array");
            r14 = r15.isArray;
            r14 = Reflect.apply(r14, r15, [r10]);
            if (r14) { block = 260; continue; }
            r15 = r10;
            r2 = 1;
            r16 = H.keys(r15); r4 = 0; r1 = r16 && r16.length;
            if (r16 === void 0) { block = 217; continue; }
          case 173:
            r14 = r16[r4++];
            if (r14 === void 0) { block = 217; continue; }
            r17 = r14;
            r19 = r11[1];
            r23 = r10[r17];
            r22 = r9[r17];
            r21 = r12 - r2;
            r24 = void 0;
            r20 = r13;
            r5 = Reflect.apply(r19, r24, [r23, r22, r21, r20]);
            if (!r5) { block = 173; continue; }
            r5 = true;
            return r5;
          case 217:
            r16 = r9;
            r17 = H.keys(r16); r1 = 0; r2 = r17 && r17.length;
            if (r17 === void 0) { block = 348; continue; }
          case 228:
            r15 = r17[r1++];
            if (r15 === void 0) { block = 348; continue; }
            r14 = r15;
            r18 = r10[r14];
            if (!(r18 === r6)) { block = 228; continue; }
            r14 = r9[r14];
            if (r14 === r6) { block = 228; continue; }
            r5 = true;
            return r5;
          case 260:
            r14 = H.globalValue("Array");
            r8 = r14.isArray;
            r8 = Reflect.apply(r8, r14, [r9]);
            if (r8) { block = 283; continue; }
            r5 = true;
            return r5;
          case 283:
            r8 = r10.length;
            r14 = r9.length;
            if (!(r14 === r8)) { block = 356; continue; }
            r5 = r0 < r8;
            r2 = 1;
            r0 = 0;
            if (!r5) { block = 348; continue; }
          case 309:
            r16 = r11[1];
            r23 = r10[r0];
            r22 = r9[r0];
            r21 = r12 - r2;
            r24 = void 0;
            r20 = r13;
            r5 = Reflect.apply(r16, r24, [r23, r22, r21, r20]);
            r1 = r0;
            if (r5) { block = 352; continue; }
            r0 = r1 + r2;
            if (r0 < r8) { block = 309; continue; }
          case 348:
            r5 = false;
            return r5;
          case 352:
            r5 = true;
            return r5;
          case 356:
            r5 = true;
            return r5;
          case 360:
            r5 = true;
            return r5;
          case 364:
            r5 = true;
            return r5;
          case 368:
            r5 = r10 !== r9;
            return r5;
          case 374:
            r5 = null;
            r7 = r13 == r5;
            r8 = void 0;
            if (r7) { block = 391; continue; }
            r8 = r13.unsafelyIgnoreFunctions;
          case 391:
            if (!(r8 == r5)) { block = 459; continue; }
            r12 = r11[0];
            r8 = true;
            if (!r12) { block = 459; continue; }
            r12 = r12.onDifferentFunctionsIgnored;
            r8 = true;
            if (!r12) { block = 459; continue; }
            if (!r13) { block = 431; continue; }
            r12 = "unsafelyIgnoreFunctions";
            r7 = r12 in r13;
            r8 = true;
            if (r7) { block = 459; continue; }
          case 431:
            r12 = r11[0];
            r11 = r12.onDifferentFunctionsIgnored;
            r10 = r10.name;
            r9 = r9.name;
            r9 = Reflect.apply(r11, r12, [r10, r9]);
            r8 = true;
          case 459:
            r5 = !r8;
            return r5;
          case 464:
            r5 = false;
            return r5;
          case 468:
            r5 = true;
            return r5;
        }
      }
    }, env);
  }

  return make99(void 0);
};
