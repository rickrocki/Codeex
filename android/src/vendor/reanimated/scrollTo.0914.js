// Metro 914 · scrollTo
module.exports = function(H) {
  // F915
  function make915(env) {
    return H.capture(function module914(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      r4 = H.scope(env);
      r8 = metroRequire;
      r4[0] = r8;
      r5 = exports;
      r7 = dependencies;
      r4[1] = r7;
      r6 = globalThis;
      r11 = H.globalValue("Object");
      r10 = r11.defineProperty;
      r9 = "__esModule";
      r6 = {value: true};
      r6 = Reflect.apply(r10, r11, [r5, r9, r6]);
      r2 = void 0;
      r5.scrollTo = r2;
      r9 = [];
      r6 = {code: "(function scrollToNative_Pnpm_scrollToNativeTs1(animatedRef,x,y,animated){let[dispatchCommand]=this.__closure;dispatchCommand(animatedRef,'scrollTo',[x,y,animated]);})"};
      r9[0] = r6;
      r6 = r7[0];
      r6 = Reflect.apply(r8, r2, [r6]);
      r6 = r6.dispatchCommand;
      r9[1] = r6;
      r6 = H.scope(env);
      r6[0] = r2;
      r12 = r9;
      r10 = H.begin(r12);
      r9 = r12;
      step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
      r9 = r10;
      r1 = r9 === r2;
      r9 = void 0;
      if (!(r1)) {
        r9 = r11;
      }
      r11 = void 0;
      if (!(r1)) {
        step = H.next(r10); if (step) { r12 = step.value; } else { r10 = r12 = void 0; };
        r13 = r10;
        r3 = r13 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r12;
          r1 = r3;
        }
      }
      r6[0] = r11;
      if (!(r1)) {
        H.close(r10, false);
      }
      r6 = make21004(r6);
      r10 = [];
      r10[0] = r11;
      r6.__closure = r10;
      r0 = 10260957486676.0;
      r6.__workletHash = r0;
      r6.__initData = r9;
      r7 = r7[1];
      r7 = Reflect.apply(r8, r2, [r7]);
      r7 = r7.IS_JEST;
      if (!(r7)) {
        r5.scrollTo = r6;
      } else {
        r4 = make7424(r4);
        r5.scrollTo = r4;
      }
      return r2;
    }, env);
  }

  // F7424 · scrollToJest
  function make7424(env) {
    return H.capture(function scrollToJest() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_logger = value4.logger;
      const get_warn = get_logger.warn;
      Reflect.apply(get_warn, get_logger, ["scrollTo() is not supported with Jest."]);
      return void 0;
    }, env);
  }

  // F21004 · scrollToNative
  function make21004(env) {
    return H.capture(function scrollToNative(arg1, arg2, arg3, arg4) {
      "use strict";
      const value = env[0];
      const value2 = [];
      value2[0] = arg2;
      value2[1] = arg3;
      value2[2] = arg4;
      value(arg1, "scrollTo", value2);
      return void 0;
    }, env);
  }

  return make915(void 0);
};
