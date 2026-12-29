// Metro 913 · measure
module.exports = function(H) {
  // F914
  function make914(env) {
    return H.capture(function module913(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      r4 = H.scope(env);
      r5 = global;
      r4[0] = r5;
      r8 = metroRequire;
      r4[1] = r8;
      r5 = exports;
      r7 = dependencies;
      r4[2] = r7;
      r6 = globalThis;
      r11 = H.globalValue("Object");
      r10 = r11.defineProperty;
      r9 = "__esModule";
      r6 = {value: true};
      r6 = Reflect.apply(r10, r11, [r5, r9, r6]);
      r2 = void 0;
      r5.measure = r2;
      r9 = [];
      r6 = {code: "(function measureNative_Pnpm_measureNativeTs1(animatedRef){let[RuntimeKind,logger]=this.__closure;if(globalThis.__RUNTIME_KIND===RuntimeKind.ReactNative){return null;}const viewTag=animatedRef.value;if(!viewTag){logger.warn(\"The view with tag \"+viewTag+\" is not a valid argument for measure(). This may be because the view is not currently rendered, which may not be a bug (e.g. an off-screen FlatList item).\");return null;}const measured=global._measure(viewTag);if(measured===null){logger.warn(\"The view has some undefined, not-yet-computed or meaningless value of `LayoutMetrics` type. This may be because the view is not currently rendered, which may not be a bug (e.g. an off-screen FlatList item).\");return null;}if(isNaN(measured.x)){logger.warn(\"The view gets view-flattened on Android. To disable view-flattening, set `collapsable={false}` on this component.\");return null;}return measured;})"};
      r9[0] = r6;
      r6 = r7[0];
      r6 = Reflect.apply(r8, r2, [r6]);
      r6 = r6.RuntimeKind;
      r9[1] = r6;
      r6 = r7[1];
      r6 = Reflect.apply(r8, r2, [r6]);
      r6 = r6.logger;
      r9[2] = r6;
      r6 = H.scope(r4);
      r6[0] = r2;
      r6[1] = r2;
      r13 = r9;
      r10 = H.begin(r13);
      r9 = r13;
      step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
      r9 = r10;
      r1 = r9 === r2;
      r9 = void 0;
      if (!(r1)) {
        r9 = r11;
      }
      r12 = void 0;
      if (!(r1)) {
        r11 = r13;
        step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
        r14 = r10;
        r3 = r14 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r11;
          r1 = r3;
        }
      }
      r6[0] = r12;
      r11 = void 0;
      if (!(r1)) {
        step = H.next(r10); if (step) { r13 = step.value; } else { r10 = r13 = void 0; };
        r14 = r10;
        r3 = r14 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r13;
          r1 = r3;
        }
      }
      r6[1] = r11;
      if (!(r1)) {
        H.close(r10, false);
      }
      r6 = make21003(r6);
      r10 = [];
      r10[0] = r12;
      r10[1] = r11;
      r6.__closure = r10;
      r0 = 4237073728719.0;
      r6.__workletHash = r0;
      r6.__initData = r9;
      r7 = r7[1];
      r7 = Reflect.apply(r8, r2, [r7]);
      r7 = r7.IS_JEST;
      if (!(r7)) {
        r5.measure = r6;
      } else {
        r4 = make7423(r4);
        r5.measure = r4;
      }
      return r2;
    }, env);
  }

  // F7423 · measureJest
  function make7423(env) {
    return H.capture(function measureJest() {
      "use strict";
      const value = env[1];
      const value2 = env[2];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_logger = value4.logger;
      const get_warn = get_logger.warn;
      Reflect.apply(get_warn, get_logger, ["measure() cannot be used with Jest."]);
      return null;
    }, env);
  }

  // F21003 · measureNative
  function make21003(env) {
    return H.capture(function measureNative(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = env;
      r4 = globalThis;
      r3 = H.globalValue("globalThis");
      r5 = r3.__RUNTIME_KIND;
      r3 = r2[0];
      r3 = r3.ReactNative;
      if (!(r5 === r3)) {
        r3 = arg1;
        r6 = r3.value;
        if (!(r6)) {
          r7 = r2[1];
          r5 = r7.warn;
          r3 = H.globalValue("HermesInternal");
          r9 = r3.concat;
          r8 = " is not a valid argument for measure(). This may be because the view is not currently rendered, which may not be a bug (e.g. an off-screen FlatList item).";
          r3 = "The view with tag ";
          r3 = Reflect.apply(r9, r3, [r6, r8]);
          r3 = Reflect.apply(r5, r7, [r3]);
          r0 = null;
          return r0;
        }
        r3 = env.p;
        r5 = r3[0];
        r3 = r5._measure;
        r3 = Reflect.apply(r3, r5, [r6]);
        r0 = null;
        if (!(r3 === r0)) {
          r5 = H.globalValue("isNaN");
          r4 = r3.x;
          r1 = void 0;
          r4 = Reflect.apply(r5, r1, [r4]);
          if (!(r4)) {
            return r3;
          }
          r5 = r2[1];
          r4 = r5.warn;
          r3 = "The view gets view-flattened on Android. To disable view-flattening, set `collapsable={false}` on this component.";
          r3 = Reflect.apply(r4, r5, [r3]);
          return r0;
        }
        r4 = r2[1];
        r3 = r4.warn;
        r2 = "The view has some undefined, not-yet-computed or meaningless value of `LayoutMetrics` type. This may be because the view is not currently rendered, which may not be a bug (e.g. an off-screen FlatList item).";
        r2 = Reflect.apply(r3, r4, [r2]);
        return r0;
      }
      r0 = null;
      return r0;
    }, env);
  }

  return make914(void 0);
};
