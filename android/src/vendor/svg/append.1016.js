// Metro 1016 · append
module.exports = function(H) {
  // F1017
  function make1017(env) {
    return H.capture(function module1016(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const fn_append = make7898(scope);
      scope[9] = fn_append;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.append = fn_append;
      exports.appendTransform = make7899(scope);
      exports.identity = void 0;
      exports.reset = make7896(scope);
      exports.toArray = make7897(scope);
      const global_Math = H.globalValue("Math");
      const get_PI = global_Math.PI;
      const value2 = get_PI / 180;
      scope[0] = value2;
      const value3 = [1, 0, 0, 1, 0, 0];
      exports.identity = value3;
      scope[1] = value3;
      scope[2] = 1;
      scope[3] = 0;
      scope[4] = 0;
      scope[5] = 1;
      scope[6] = 0;
      scope[7] = 0;
      scope[8] = true;
      return void 0;
    }, env);
  }

  // F7896 · reset
  function make7896(env) {
    return H.capture(function reset() {
      var r0, r1, r2;
      r2 = env;
      r1 = r2[8];
      if (!(r1)) {
        r0 = 1;
        r2[5] = r0;
        r2[2] = r0;
        r0 = 0;
        r2[7] = r0;
        r2[6] = r0;
        r2[4] = r0;
        r2[3] = r0;
        r1 = true;
        r2[8] = r1;
        r1 = void 0;
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F7897 · toArray
  function make7897(env) {
    return H.capture(function toArray() {
      var r0, r1, r2, r3;
      r1 = env;
      r0 = r1[8];
      if (!(r0)) {
        r3 = r1[2];
        r2 = [];
        r2[0] = r3;
        r3 = r1[3];
        r2[1] = r3;
        r3 = r1[4];
        r2[2] = r3;
        r3 = r1[5];
        r2[3] = r3;
        r3 = r1[6];
        r2[4] = r3;
        r3 = r1[7];
        r2[5] = r3;
        return r2;
      }
      r1 = r1[1];
      return r1;
    }, env);
  }

  // F7898 · append
  function make7898(env) {
    return H.capture(function append(arg1, arg2, arg3, arg4, arg5, arg6) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r11 = arg1;
      r10 = arg2;
      r0 = 1;
      r2 = r11 !== r0;
      if (!(r2)) {
        r1 = 0;
        r2 = r10 !== r1;
      }
      r9 = arg3;
      if (!(r2)) {
        r1 = 0;
        r2 = r9 !== r1;
      }
      r8 = arg4;
      if (!(r2)) {
        r2 = r8 !== r0;
      }
      r7 = arg5;
      r6 = arg6;
      r0 = 0;
      r3 = r7 !== r0;
      if (!(r3)) {
        r3 = r6 !== r0;
      }
      if (!(r2)) {
        if (!(r3)) {
          r4 = void 0;
          return r4;
        }
      }
      r5 = env;
      r4 = r5[8];
      if (!(r4)) {
        r15 = r5[2];
        r13 = r5[3];
        r14 = r5[4];
        r12 = r5[5];
        if (r2) {
          r17 = r15 * r11;
          r16 = r14 * r10;
          r16 = r17 + r16;
          r5[2] = r16;
          r17 = r13 * r11;
          r16 = r12 * r10;
          r16 = r17 + r16;
          r5[3] = r16;
          r17 = r15 * r9;
          r16 = r14 * r8;
          r16 = r17 + r16;
          r5[4] = r16;
          r17 = r13 * r9;
          r16 = r12 * r8;
          r16 = r17 + r16;
          r5[5] = r16;
        }
        if (r3) {
          r15 = r15 * r7;
          r14 = r14 * r6;
          r15 = r15 + r14;
          r14 = r5[6];
          r14 = r15 + r14;
          r5[6] = r14;
          r13 = r13 * r7;
          r12 = r12 * r6;
          r13 = r13 + r12;
          r12 = r5[7];
          r12 = r13 + r12;
          r5[7] = r12;
        }
        r3 = void 0;
        return r3;
      }
      r3 = false;
      r5[8] = r3;
      r5[2] = r11;
      r5[3] = r10;
      r5[4] = r9;
      r5[5] = r8;
      r5[6] = r7;
      r5[7] = r6;
      r3 = void 0;
      return r3;
    }, env);
  }

  // F7899 · appendTransform
  function make7899(env) {
    return H.capture(function appendTransform(arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = arg1;
            r10 = arg2;
            r12 = arg3;
            r4 = arg4;
            r7 = arg5;
            r9 = arg6;
            r15 = arg7;
            r5 = arg8;
            r6 = arg9;
            r8 = 0;
            if (!(r11 === r8)) { block = 71; continue; }
            if (!(r10 === r8)) { block = 71; continue; }
            r0 = 1;
            if (!(r12 === r0)) { block = 71; continue; }
            if (!(r4 === r0)) { block = 71; continue; }
            if (!(r7 === r8)) { block = 71; continue; }
            if (!(r9 === r8)) { block = 71; continue; }
            if (!(r15 === r8)) { block = 71; continue; }
            if (!(r5 === r8)) { block = 71; continue; }
            if (r6 === r8) { block = 367; continue; }
          case 71:
            r2 = env;
            r0 = 360;
            r0 = r7 % r0;
            r3 = 1;
            r8 = 0;
            if (!r0) { block = 136; continue; }
            r1 = r2[0];
            r0 = r7 * r1;
            r13 = globalThis;
            r14 = H.globalValue("Math");
            r7 = r14.cos;
            r3 = Reflect.apply(r7, r14, [r0]);
            r14 = H.globalValue("Math");
            r13 = r14.sin;
            r8 = Reflect.apply(r13, r14, [r0]);
          case 136:
            r7 = r3 * r12;
            r14 = r8 * r12;
            r8 = -r8;
            r13 = r8 * r4;
            r12 = r3 * r4;
            if (r9) { block = 191; continue; }
            if (r15) { block = 191; continue; }
            r3 = r2[9];
            r22 = void 0;
            r21 = r7;
            r20 = r14;
            r19 = r13;
            r18 = r12;
            r17 = r11;
            r16 = r10;
            r1 = Reflect.apply(r3, r22, [r21, r20, r19, r18, r17, r16]);
            block = 287; continue;
          case 191:
            r4 = globalThis;
            r8 = H.globalValue("Math");
            r3 = r8.tan;
            r1 = r2[0];
            r0 = r15 * r1;
            r3 = Reflect.apply(r3, r8, [r0]);
            r8 = H.globalValue("Math");
            r4 = r8.tan;
            r0 = r9 * r1;
            r4 = Reflect.apply(r4, r8, [r0]);
            r9 = r2[9];
            r8 = r4 * r14;
            r21 = r7 + r8;
            r7 = r3 * r7;
            r20 = r7 + r14;
            r4 = r4 * r12;
            r19 = r13 + r4;
            r3 = r3 * r13;
            r18 = r3 + r12;
            r22 = void 0;
            r17 = r11;
            r16 = r10;
            r1 = Reflect.apply(r9, r22, [r21, r20, r19, r18, r17, r16]);
          case 287:
            if (r5) { block = 293; continue; }
            if (!r6) { block = 363; continue; }
          case 293:
            r4 = r2[6];
            r3 = r2[2];
            r7 = r5 * r3;
            r3 = r2[4];
            r3 = r6 * r3;
            r3 = r7 + r3;
            r3 = r4 - r3;
            r2[6] = r3;
            r4 = r2[7];
            r3 = r2[3];
            r5 = r5 * r3;
            r3 = r2[5];
            r3 = r6 * r3;
            r3 = r5 + r3;
            r3 = r4 - r3;
            r2[7] = r3;
            r1 = false;
            r2[8] = r1;
          case 363:
            r1 = void 0;
            return r1;
          case 367:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  return make1017(void 0);
};
