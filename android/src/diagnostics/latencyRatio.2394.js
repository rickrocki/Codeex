// Metro 2394 · latencyRatio
module.exports = function(H) {
  // F2395
  function make2395(env) {
    return H.capture(function module2394(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.SPARK_CEILING_MS = void 0;
      exports.SPARK_FAST_MS = void 0;
      exports.latencyRatio = make16573(scope);
      exports.latencySparklinePath = make16574(scope);
      exports.SPARK_FAST_MS = 100;
      scope[0] = 100;
      exports.SPARK_CEILING_MS = 600;
      scope[1] = 600;
      const get_7 = 0.7;
      scope[2] = get_7;
      scope[3] = 2;
      return void 0;
    }, env);
  }

  // F16573 · latencyRatio
  function make16573(env) {
    return H.capture(function latencyRatio(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r6 = arg1;
      r7 = globalThis;
      r8 = H.globalValue("Number");
      r7 = r8.isFinite;
      r8 = Reflect.apply(r7, r8, [r6]);
      r0 = 0;
      r7 = 0;
      if (r8) {
        r3 = r6 > r0;
        r7 = 0;
        if (r3) {
          r7 = r6;
        }
      }
      r6 = env;
      r4 = r6[1];
      if (!(r7 >= r4)) {
        r3 = r6[0];
        if (!(r7 <= r3)) {
          r5 = r6[2];
          r1 = r7 - r3;
          r2 = 0.30000000000000004;
          r0 = r4 - r3;
          r0 = r1 / r0;
          r0 = r0 * r2;
          r0 = r5 + r0;
          return r0;
        }
        r0 = r7 / r3;
        r3 = r6[2];
        r0 = r0 * r3;
        return r0;
      }
      r0 = 1;
      return r0;
    }, env);
  }

  // F16574 · latencySparklinePath
  function make16574(env) {
    return H.capture(function latencySparklinePath(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = H.scope(env);
      r8 = arg1;
      r5 = arg2;
      r4[0] = r5;
      r7 = r8.map;
      r3 = void 0;
      r6 = make27138(r3);
      r7 = Reflect.apply(r7, r8, [r6]);
      r4[1] = r7;
      r8 = r7.some;
      r6 = make27139(r3);
      r6 = Reflect.apply(r8, r7, [r6]);
      if (!(r6)) {
        r6 = "";
        return r6;
      }
      r6 = r7.length;
      r1 = 1;
      r3 = r6 > r1;
      r0 = 0;
      if (r3) {
        r6 = r7.length;
        r2 = r6 - r1;
        r0 = r5 / r2;
      }
      r8 = arg3;
      r4[2] = r0;
      r5 = globalThis;
      r6 = H.globalValue("Math");
      r5 = r6.max;
      r0 = 4;
      r0 = r8 - r0;
      r5 = Reflect.apply(r5, r6, [r1, r0]);
      r4[3] = r5;
      r6 = [];
      r4[4] = r6;
      r3 = false;
      r4[5] = r3;
      r5 = r7.forEach;
      r4 = make27140(r4);
      r4 = Reflect.apply(r5, r7, [r4]);
      r5 = r6.join;
      r4 = " ";
      r4 = Reflect.apply(r5, r6, [r4]);
      return r4;
    }, env);
  }

  // F27138
  function make27138(env) {
    return H.capture(function fn27138(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg1;
      r3 = null;
      if (!(!(typeof r4 === "number"))) {
        r5 = globalThis;
        r6 = H.globalValue("Number");
        r5 = r6.isFinite;
        r5 = Reflect.apply(r5, r6, [r4]);
        r3 = null;
        if (r5) {
          r0 = 0;
          r2 = r4 >= r0;
          r3 = null;
          if (r2) {
            r3 = r4;
          }
        }
      }
      return r3;
    }, env);
  }

  // F27139
  function make27139(env) {
    return H.capture(function fn27139(arg1) {
      return arg1 !== null;
    }, env);
  }

  // F27140
  function make27140(env) {
    return H.capture(function fn27140(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      r10 = env;
      r14 = arg1;
      r7 = null;
      if (!(r14 === r7)) {
        r11 = r10[1];
        r11 = r11.length;
        r3 = 1;
        if (!(r11 > r3)) {
          r11 = r10[0];
          r0 = 2;
          r1 = r11 / r0;
        } else {
          r11 = arg2;
          r7 = r10[2];
          r1 = r11 * r7;
        }
        r12 = env.p;
        r7 = r12[3];
        r11 = globalThis;
        r15 = H.globalValue("Number");
        r13 = r15.isFinite;
        r15 = Reflect.apply(r13, r15, [r14]);
        r0 = 0;
        r13 = 0;
        if (r15) {
          r6 = r14 > r0;
          r13 = 0;
          if (r6) {
            r13 = r14;
          }
        }
        r8 = r12[1];
        r6 = r13 >= r8;
        r0 = r3;
        if (!(r6)) {
          r6 = r12[0];
          if (!(r13 <= r6)) {
            r9 = r12[2];
            r4 = r13 - r6;
            r5 = 0.30000000000000004;
            r2 = r8 - r6;
            r2 = r4 / r2;
            r2 = r2 * r5;
            r0 = r9 + r2;
          } else {
            r2 = r13 / r6;
            r6 = r12[2];
            r0 = r2 * r6;
          }
        }
        r12 = r10[3];
        r0 = r0 * r12;
        r13 = r10[4];
        r12 = r13.push;
        r6 = r10[5];
        r18 = "M";
        if (r6) {
          r18 = "L";
        }
        r0 = r7 + r0;
        r14 = r1.toFixed;
        r21 = Reflect.apply(r14, r1, [r3]);
        r14 = r0.toFixed;
        r19 = Reflect.apply(r14, r0, [r3]);
        r11 = H.globalValue("HermesInternal");
        r15 = r11.concat;
        r20 = " ";
        r23 = "";
        r22 = r18;
        r11 = Reflect.apply(r15, r23, [r22, r21, r20, r19]);
        r11 = Reflect.apply(r12, r13, [r11]);
        r7 = true;
        r10[5] = r7;
        r7 = void 0;
        return r7;
      }
      r7 = false;
      r10[5] = r7;
      r7 = void 0;
      return r7;
    }, env);
  }

  return make2395(void 0);
};
