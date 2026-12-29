// Metro 2961 · useChatHandover
module.exports = function(H) {
  // F2962
  function make2962(env) {
    return H.capture(function module2961(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useChatHandover = make19012(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F19012 · useChatHandover
  function make19012(env) {
    return H.capture(function useChatHandover(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r14 = env;
            r4 = H.scope(env);
            r7 = arg2;
            r4[0] = r7;
            r5 = r14[2];
            r6 = r5.useState;
            r2 = null;
            r0 = void 0;
            r8 = Reflect.apply(r6, r0, [r2]);
            r9 = r8;
            r6 = H.begin(r9);
            r8 = r9;
            step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
            r10 = r6;
            r1 = r10 === r0;
            r11 = void 0;
            if (r1) { block = 59; continue; }
            r11 = r8;
          case 59:
            r4[1] = r11;
            r8 = void 0;
            if (r1) { block = 93; continue; }
            step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
            r10 = r6;
            r3 = r10 === r0;
            r8 = void 0;
            r1 = r3;
            if (r3) { block = 93; continue; }
            r8 = r9;
            r1 = r3;
          case 93:
            r4[2] = r8;
            if (r1) { block = 103; continue; }
            H.close(r6, false);
          case 103:
            r6 = r5.useState;
            r10 = Reflect.apply(r6, r0, [r2]);
            r9 = r10;
            r6 = H.begin(r9);
            r10 = r9;
            step = H.next(r6); if (step) { r12 = step.value; } else { r6 = r12 = void 0; };
            r10 = r6;
            r1 = r10 === r0;
            r10 = void 0;
            if (r1) { block = 141; continue; }
            r10 = r12;
          case 141:
            r4[3] = r10;
            r12 = void 0;
            if (r1) { block = 175; continue; }
            step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
            r13 = r6;
            r3 = r13 === r0;
            r12 = void 0;
            r1 = r3;
            if (r3) { block = 175; continue; }
            r12 = r9;
            r1 = r3;
          case 175:
            r4[4] = r12;
            if (r1) { block = 185; continue; }
            H.close(r6, false);
          case 185:
            r16 = arg1;
            r6 = r5.useRef;
            r13 = Reflect.apply(r6, r0, [r2]);
            r4[5] = r13;
            r13.current = r10;
            r6 = r5.useRef;
            r17 = Reflect.apply(r6, r0, [r2]);
            r6 = r5.useRef;
            r6 = Reflect.apply(r6, r0, [r2]);
            r4[6] = r6;
            r9 = r5.useRef;
            r9 = Reflect.apply(r9, r0, [r2]);
            r4[7] = r9;
            r9.current = r11;
            r15 = r17.current;
            r1 = r16 === r2;
            r9 = "";
            if (r1) { block = 273; continue; }
            r9 = Reflect.apply(r7, r0, [r16]);
          case 273:
            r4[8] = r9;
            if (r15 === r16) { block = 507; continue; }
            r17.current = r16;
            if (r16 === r2) { block = 310; continue; }
            if (r15 === r2) { block = 310; continue; }
            r16 = Reflect.apply(r7, r0, [r15]);
            if (!(r16 === r9)) { block = 449; continue; }
          case 310:
            if (!r1) { block = 507; continue; }
            if (r15 === r2) { block = 353; continue; }
            r17 = r14[0];
            r16 = r14[1];
            r16 = r16[1];
            r16 = Reflect.apply(r17, r0, [r16]);
            r17 = r16.abortSessionHistory;
            r16 = Reflect.apply(r7, r0, [r15]);
            r16 = Reflect.apply(r17, r0, [r16]);
          case 353:
            if (r11 === r2) { block = 390; continue; }
            r17 = r14[0];
            r16 = r14[1];
            r16 = r16[1];
            r16 = Reflect.apply(r17, r0, [r16]);
            r17 = r16.abortSessionHistory;
            r16 = Reflect.apply(r7, r0, [r11]);
            r16 = Reflect.apply(r17, r0, [r16]);
          case 390:
            r16 = r13.current;
            if (r16 === r2) { block = 437; continue; }
            r16 = r14[0];
            r14 = r14[1];
            r14 = r14[1];
            r14 = Reflect.apply(r16, r0, [r14]);
            r14 = r14.abortSessionHistory;
            r13 = r13.current;
            r13 = Reflect.apply(r7, r0, [r13]);
            r13 = Reflect.apply(r14, r0, [r13]);
          case 437:
            r13 = Reflect.apply(r8, r0, [r2]);
            r12 = Reflect.apply(r12, r0, [r2]);
            block = 507; continue;
          case 449:
            r13 = r6.current;
            r2 = r13 !== r2;
            if (!r2) { block = 478; continue; }
            r14 = Reflect.apply(r7, r0, [r13]);
            r12 = Reflect.apply(r7, r0, [r15]);
            r6 = r15;
            if (r14 === r12) { block = 502; continue; }
          case 478:
            r12 = r15;
            if (!r2) { block = 499; continue; }
            r14 = Reflect.apply(r7, r0, [r13]);
            r12 = r15;
            if (r14 === r9) { block = 499; continue; }
            r12 = r13;
          case 499:
            r6 = r12;
          case 502:
            r6 = Reflect.apply(r8, r0, [r6]);
          case 507:
            r12 = r5.useCallback;
            r8 = [];
            r8[0] = r7;
            r6 = make29912(r4);
            r8 = Reflect.apply(r12, r0, [r6, r8]);
            r4[9] = r8;
            r6 = r5.useMemo;
            r5 = [];
            r5[0] = r11;
            r5[1] = r10;
            r5[2] = r9;
            r5[3] = r8;
            r5[4] = r7;
            r4 = make29913(r4);
            r4 = Reflect.apply(r6, r0, [r4, r5]);
            return r4;
        }
      }
    }, env);
  }

  // F29912
  function make29912(env) {
    return H.capture(function fn29912(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r5 = arg1;
            r3 = r2[6];
            r3.current = r5;
            r3 = r2[7];
            r3 = r3.current;
            r4 = r2[2];
            r1 = null;
            r0 = void 0;
            r4 = Reflect.apply(r4, r0, [r1]);
            if (r3 === r1) { block = 69; continue; }
            r4 = r2[0];
            r6 = Reflect.apply(r4, r0, [r3]);
            r4 = Reflect.apply(r4, r0, [r5]);
            if (r6 === r4) { block = 69; continue; }
            r4 = r2[4];
            r4 = Reflect.apply(r4, r0, [r3]);
          case 69:
            r4 = r2[5];
            r4 = r4.current;
            if (r4 === r1) { block = 154; continue; }
            r2 = r2[0];
            r6 = Reflect.apply(r2, r0, [r4]);
            r5 = Reflect.apply(r2, r0, [r5]);
            if (r6 === r5) { block = 154; continue; }
            if (r3 === r1) { block = 118; continue; }
            r5 = Reflect.apply(r2, r0, [r4]);
            r3 = Reflect.apply(r2, r0, [r3]);
            if (r5 === r3) { block = 154; continue; }
          case 118:
            r3 = env.p;
            r5 = r3[0];
            r3 = r3[1];
            r3 = r3[1];
            r3 = Reflect.apply(r5, r0, [r3]);
            r3 = r3.abortSessionHistory;
            r2 = Reflect.apply(r2, r0, [r4]);
            r2 = Reflect.apply(r3, r0, [r2]);
          case 154:
            return r0;
        }
      }
    }, env);
  }

  // F29913
  function make29913(env) {
    return H.capture(function fn29913() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r2 = r3[1];
      r0 = null;
      r4 = null;
      if (!(r2 === r0)) {
        r5 = r3[0];
        r1 = void 0;
        r6 = Reflect.apply(r5, r1, [r2]);
        r5 = r3[8];
        r4 = null;
        if (!(r6 === r5)) {
          r4 = r2;
        }
      }
      r2 = {slot: null, retained: null, claimReveal: null};
      r2.slot = r4;
      r5 = r3[3];
      r4 = null;
      if (!(r5 === r0)) {
        r6 = r3[0];
        r1 = void 0;
        r7 = Reflect.apply(r6, r1, [r5]);
        r6 = r3[8];
        r4 = null;
        if (!(r7 === r6)) {
          r4 = r5;
        }
      }
      r2.retained = r4;
      r3 = r3[9];
      r2.claimReveal = r3;
      return r2;
    }, env);
  }

  return make2962(void 0);
};
