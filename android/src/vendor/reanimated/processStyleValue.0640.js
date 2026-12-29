// Metro 640 · processStyleValue
module.exports = function(H) {
  // F641
  function make641(env) {
    return H.capture(function module640(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      r5 = exports;
      r4 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = "__esModule";
      r4 = {value: true};
      r4 = Reflect.apply(r7, r8, [r5, r6, r4]);
      r2 = void 0;
      r5.WARN_MESSAGES = r2;
      r5.processStylePropInPlace = r2;
      r5.processStyleValue = r2;
      r5.warnIgnoredStyleValue = r2;
      r7 = [];
      r4 = {code: "(function processStyleValue_Pnpm_processStyleValueTs1(processor,value,context){const normalizedValue=typeof value==='string'?value.trim():value;return processor(normalizedValue,context);})"};
      r7[0] = r4;
      r4 = r7;
      r6 = H.begin(r4);
      step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
      r4 = r6;
      r1 = r4 === r2;
      r4 = void 0;
      if (!(r1)) {
        r4 = r7;
      }
      if (!(r1)) {
        H.close(r6, false);
      }
      r7 = make20316(r2);
      r0 = 3337966288120.0;
      r7.__workletHash = r0;
      r7.__initData = r4;
      r5.processStyleValue = r7;
      r8 = [];
      r4 = {code: "(function ignoredValue_Pnpm_processStyleValueTs2(reason){return reason+\"\\nThe value is ignored.\";})"};
      r8[0] = r4;
      r6 = r8;
      r4 = H.begin(r6);
      step = H.next(r4); if (step) { r6 = step.value; } else { r4 = r6 = void 0; };
      r8 = r4;
      r1 = r8 === r2;
      r10 = void 0;
      if (!(r1)) {
        r10 = r6;
      }
      if (!(r1)) {
        H.close(r4, false);
      }
      r9 = metroRequire;
      r8 = dependencies;
      r4 = {ignoredValue: null};
      r6 = make20317(r2);
      r0 = 15721835637799.0;
      r6.__workletHash = r0;
      r6.__initData = r10;
      r4.ignoredValue = r6;
      r5.WARN_MESSAGES = r4;
      r6 = [];
      r10 = {code: "(function warnIgnoredStyleValue_Pnpm_processStyleValueTs3(error){let[__DEV__,ERROR_PREFIX,logger,WARN_MESSAGES]=this.__closure;if(__DEV__){const message=error instanceof Error?error.message:String(error);const reason=message.replace(ERROR_PREFIX,'');logger.warn(WARN_MESSAGES.ignoredValue(reason),{strict:true});}})"};
      r6[0] = r10;
      r1 = false;
      r6[1] = r1;
      r10 = "[Reanimated] ";
      r6[2] = r10;
      r8 = r8[0];
      r8 = Reflect.apply(r9, r2, [r8]);
      r8 = r8.logger;
      r6[3] = r8;
      r6[4] = r4;
      r4 = H.scope(env);
      r4[0] = r2;
      r4[1] = r2;
      r4[2] = r2;
      r4[3] = r2;
      r13 = r6;
      r8 = H.begin(r13);
      r6 = r13;
      step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
      r6 = r8;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r9;
      }
      r12 = void 0;
      if (!(r1)) {
        r9 = r13;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r10 = r8;
        r3 = r10 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r9;
          r1 = r3;
        }
      }
      r4[0] = r12;
      r11 = void 0;
      if (!(r1)) {
        r9 = r13;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r10 = r8;
        r3 = r10 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r9;
          r1 = r3;
        }
      }
      r4[1] = r11;
      r10 = void 0;
      if (!(r1)) {
        r9 = r13;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r14 = r8;
        r3 = r14 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r9;
          r1 = r3;
        }
      }
      r4[2] = r10;
      r9 = void 0;
      if (!(r1)) {
        step = H.next(r8); if (step) { r13 = step.value; } else { r8 = r13 = void 0; };
        r14 = r8;
        r3 = r14 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r13;
          r1 = r3;
        }
      }
      r4[3] = r9;
      if (!(r1)) {
        H.close(r8, false);
      }
      r4 = make20318(r4);
      r8 = [];
      r8[0] = r12;
      r8[1] = r11;
      r8[2] = r10;
      r8[3] = r9;
      r4.__closure = r8;
      r0 = 14348775206721.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.warnIgnoredStyleValue = r4;
      r6 = [];
      r8 = {code: "(function processStylePropInPlace_Pnpm_processStyleValueTs4(props,key,processor){let[processStyleValue,warnIgnoredStyleValue]=this.__closure;if(props[key]===null){return;}try{props[key]=processStyleValue(processor,props[key]);}catch(error){warnIgnoredStyleValue(error);delete props[key];}})"};
      r6[0] = r8;
      r6[1] = r7;
      r6[2] = r4;
      r4 = H.scope(env);
      r4[0] = r2;
      r4[1] = r2;
      r10 = r6;
      r7 = H.begin(r10);
      r6 = r10;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r6 = r7;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r8;
      }
      r9 = void 0;
      if (!(r1)) {
        r8 = r10;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r11 = r7;
        r3 = r11 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r8;
          r1 = r3;
        }
      }
      r4[0] = r9;
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
        r11 = r7;
        r3 = r11 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r10;
          r1 = r3;
        }
      }
      r4[1] = r8;
      if (!(r1)) {
        H.close(r7, false);
      }
      r4 = make20319(r4);
      r7 = [];
      r7[0] = r9;
      r7[1] = r8;
      r4.__closure = r7;
      r0 = 5925900411783.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.processStylePropInPlace = r4;
      return r2;
    }, env);
  }

  // F20316 · processStyleValue
  function make20316(env) {
    return H.capture(function processStyleValue(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg2;
      r3 = r2;
      if (!(!(typeof r3 === "string"))) {
        r1 = r2.trim;
        r3 = Reflect.apply(r1, r2, []);
      }
      r2 = arg1;
      r1 = arg3;
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r3, r1]);
      return r1;
    }, env);
  }

  // F20317 · ignoredValue
  function make20317(env) {
    return H.capture(function ignoredValue(arg1) {
      "use strict";
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [arg1, "\nThe value is ignored."]);
    }, env);
  }

  // F20318 · warnIgnoredStyleValue
  function make20318(env) {
    return H.capture(function warnIgnoredStyleValue(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r2 = r1[0];
      if (r2) {
        r2 = arg1;
        r3 = globalThis;
        r4 = H.globalValue("Error");
        r0 = r2 instanceof r4;
        if (!(r0)) {
          r3 = H.globalValue("String");
          r0 = void 0;
          r5 = Reflect.apply(r3, r0, [r2]);
        } else {
          r5 = r2.message;
        }
        r4 = r5.replace;
        r3 = r1[1];
        r2 = "";
        r5 = Reflect.apply(r4, r5, [r3, r2]);
        r4 = r1[2];
        r3 = r4.warn;
        r2 = r1[3];
        r1 = r2.ignoredValue;
        r2 = Reflect.apply(r1, r2, [r5]);
        r1 = {strict: true};
        r1 = Reflect.apply(r3, r4, [r2, r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F20319 · processStylePropInPlace
  function make20319(env) {
    return H.capture(function processStylePropInPlace(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = arg1;
              r0 = arg2;
              r3 = r1[r0];
              r2 = null;
              if (r3 === r2) { block = 66; continue; }
              r2 = env;
              handler = 44;
              r6 = arg3;
              r5 = r2[0];
              r4 = r1[r0];
              r3 = void 0;
              r3 = Reflect.apply(r5, r3, [r6, r4]);
              r1[r0] = r3;
              block = 62; continue;
            case 44:
              handler = -1;
              r4 = caught;
              r3 = r2[1];
              r2 = void 0;
              r2 = Reflect.apply(r3, r2, [r4]);
              r0 = delete r1[r0];
            case 62:
              handler = -1;
              r0 = void 0;
              return r0;
            case 66:
              handler = -1;
              r0 = void 0;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make641(void 0);
};
