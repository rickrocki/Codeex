// Metro 907 · configureReanimatedLogger
module.exports = function(H) {
  // F908
  function make908(env) {
    return H.capture(function module907(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.configureReanimatedLogger = make7414(scope);
      const value2 = {code: "(function pnpm_ConfigHelperNativeTs1(data){let[scheduleOnRN,onLog]=this.__closure;scheduleOnRN(onLog,data);})"};
      scope[2] = value2;
      return void 0;
    }, env);
  }

  // F7414 · configureReanimatedLogger
  function make7414(env) {
    return H.capture(function configureReanimatedLogger(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      r10 = env;
      r8 = arg1;
      r5 = arg2;
      r9 = r10[0];
      r4 = r10[1];
      r6 = r4[0];
      r2 = void 0;
      r6 = Reflect.apply(r9, r2, [r6]);
      r6 = r6.getLoggerConfig;
      r7 = Reflect.apply(r6, r2, []);
      r6 = r4[0];
      r6 = Reflect.apply(r9, r2, [r6]);
      r6 = r6.updateLoggerConfig;
      r6 = Reflect.apply(r6, r2, [r7, r8, r5]);
      r6 = void 0;
      if (r5) {
        r11 = r10[2];
        r10 = [];
        r10[0] = r11;
        r11 = r4[1];
        r11 = Reflect.apply(r9, r2, [r11]);
        r11 = r11.scheduleOnRN;
        r10[1] = r11;
        r10[2] = r5;
        r5 = H.scope(null);
        r5[0] = r2;
        r5[1] = r2;
        r14 = r10;
        r11 = H.begin(r14);
        r10 = r14;
        step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
        r10 = r11;
        r1 = r10 === r2;
        r10 = void 0;
        if (!(r1)) {
          r10 = r12;
        }
        r13 = void 0;
        if (!(r1)) {
          r12 = r14;
          step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
          r15 = r11;
          r3 = r15 === r2;
          r13 = void 0;
          r1 = r3;
          if (!(r3)) {
            r13 = r12;
            r1 = r3;
          }
        }
        r5[0] = r13;
        r12 = void 0;
        if (!(r1)) {
          step = H.next(r11); if (step) { r14 = step.value; } else { r11 = r14 = void 0; };
          r15 = r11;
          r3 = r15 === r2;
          r12 = void 0;
          r1 = r3;
          if (!(r3)) {
            r12 = r14;
            r1 = r3;
          }
        }
        r5[1] = r12;
        if (!(r1)) {
          H.close(r11, false);
        }
        r5 = make31055(r5);
        r11 = [];
        r11[0] = r13;
        r11[1] = r12;
        r5.__closure = r11;
        r0 = 13162738946874.0;
        r5.__workletHash = r0;
        r5.__initData = r10;
        r6 = r5;
      }
      r5 = r4[1];
      r5 = Reflect.apply(r9, r2, [r5]);
      r5 = r5.runOnUISync;
      r4 = r4[0];
      r4 = Reflect.apply(r9, r2, [r4]);
      r19 = r4.updateLoggerConfig;
      r20 = void 0;
      r18 = r7;
      r17 = r8;
      r16 = r6;
      r4 = Reflect.apply(r5, r20, [r19, r18, r17, r16]);
      return r2;
    }, env);
  }

  // F31055 · pnpm_ConfigHelperNativeTs1
  function make31055(env) {
    return H.capture(function pnpm_ConfigHelperNativeTs1(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      value(value2, arg1);
      return void 0;
    }, env);
  }

  return make908(void 0);
};
