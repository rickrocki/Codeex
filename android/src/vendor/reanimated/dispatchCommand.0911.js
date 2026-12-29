// Metro 911 · dispatchCommand
module.exports = function(H) {
  // F912
  function make912(env) {
    return H.capture(function module911(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r5.dispatchCommand = r2;
      r9 = [];
      r6 = {code: "(function dispatchCommandNative_Pnpm_dispatchCommandNativeTs1(animatedRef,commandName,args=[]){let[RuntimeKind,logger]=this.__closure;if(globalThis.__RUNTIME_KIND===RuntimeKind.ReactNative){return;}const shadowNodeWrapper=animatedRef.value;if(!shadowNodeWrapper){logger.warn(\"Tried to dispatch command \\\"\"+commandName+\"\\\" with an uninitialized ref. Make sure to pass the animated ref to the component before using it.\");return;}global._dispatchCommand(shadowNodeWrapper,commandName,args);})"};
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
      r6 = make21001(r6);
      r10 = [];
      r10[0] = r12;
      r10[1] = r11;
      r6.__closure = r10;
      r0 = 26995694413.0;
      r6.__workletHash = r0;
      r6.__initData = r9;
      r7 = r7[1];
      r7 = Reflect.apply(r8, r2, [r7]);
      r7 = r7.IS_JEST;
      if (!(r7)) {
        r5.dispatchCommand = r6;
      } else {
        r4 = make7422(r4);
        r5.dispatchCommand = r4;
      }
      return r2;
    }, env);
  }

  // F7422 · dispatchCommandJest
  function make7422(env) {
    return H.capture(function dispatchCommandJest() {
      "use strict";
      const value = env[1];
      const value2 = env[2];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_logger = value4.logger;
      const get_warn = get_logger.warn;
      Reflect.apply(get_warn, get_logger, ["dispatchCommand() is not supported with Jest."]);
      return void 0;
    }, env);
  }

  // F21001 · dispatchCommandNative
  function make21001(env) {
    return H.capture(function dispatchCommandNative(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r5 = arguments[2];
      r0 = void 0;
      if (!(!(r5 === r0))) {
        r5 = [];
      }
      r2 = env;
      r1 = globalThis;
      r3 = H.globalValue("globalThis");
      r4 = r3.__RUNTIME_KIND;
      r3 = r2[0];
      r3 = r3.ReactNative;
      if (!(r4 === r3)) {
        r3 = arg1;
        r4 = arg2;
        r3 = r3.value;
        if (!(r3)) {
          r6 = r2[1];
          r2 = r6.warn;
          r1 = H.globalValue("HermesInternal");
          r8 = r1.concat;
          r7 = "\" with an uninitialized ref. Make sure to pass the animated ref to the component before using it.";
          r1 = "Tried to dispatch command \"";
          r1 = Reflect.apply(r8, r1, [r4, r7]);
          r1 = Reflect.apply(r2, r6, [r1]);
          return r0;
        }
        r1 = env.p;
        r2 = r1[0];
        r1 = r2._dispatchCommand;
        r1 = Reflect.apply(r1, r2, [r3, r4, r5]);
        return r0;
      }
      return r0;
    }, env);
  }

  return make912(void 0);
};
