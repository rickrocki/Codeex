// Metro 2880 · useHeroLift
module.exports = function(H) {
  // F2881
  function make2881(env) {
    return H.capture(function module2880(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useHeroLift = make18627(scope);
      const value2 = dependencies[0];
      metroRequire(value2);
      scope[2] = false;
      const value3 = {code: "(function useHeroLiftTs1(){let[IS_HARMONY,composerLift,closedInset,keyboard,centerInPage,pageHeight,composerHeight,headerHeight]=this.__closure;const lift=IS_HARMONY?composerLift.value:Math.max(composerLift.value,closedInset+keyboard.height.value);return{transform:[{translateY:centerInPage?-(lift-closedInset)/2:-Math.min(pageHeight.value,composerHeight.value+lift-headerHeight.value)/2}]};})"};
      scope[3] = value3;
      return void 0;
    }, env);
  }

  // F18627 · useHeroLift
  function make18627(env) {
    return H.capture(function useHeroLift(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      r5 = arg1;
      r8 = r5.pageHeight;
      r7 = r5.composerHeight;
      r12 = r5.composerLift;
      r4 = r5.headerHeight;
      r6 = r5.centerInPage;
      r5 = r5.closedInset;
      r2 = void 0;
      r9 = false;
      if (!(r6 === r2)) {
        r9 = r6;
      }
      r11 = 0;
      if (!(r5 === r2)) {
        r11 = r5;
      }
      r13 = env;
      r6 = r13[0];
      r5 = r13[1];
      r10 = r5[1];
      r10 = Reflect.apply(r6, r2, [r10]);
      r10 = r10.useAnimatedKeyboard;
      r10 = Reflect.apply(r10, r2, []);
      r5 = r5[1];
      r5 = Reflect.apply(r6, r2, [r5]);
      r5 = r5.useAnimatedStyle;
      r14 = r13[3];
      r6 = [];
      r6[0] = r14;
      r1 = r13[2];
      r6[1] = r1;
      r6[2] = r12;
      r6[3] = r11;
      r6[4] = r10;
      r6[5] = r9;
      r6[6] = r8;
      r6[7] = r7;
      r6[8] = r4;
      r4 = H.scope(null);
      r4[0] = r2;
      r4[1] = r2;
      r4[2] = r2;
      r4[3] = r2;
      r4[4] = r2;
      r4[5] = r2;
      r4[6] = r2;
      r4[7] = r2;
      r16 = r6;
      r7 = H.begin(r16);
      r6 = r16;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r6 = r7;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r8;
      }
      r15 = void 0;
      if (!(r1)) {
        r8 = r16;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r9 = r7;
        r3 = r9 === r2;
        r15 = void 0;
        r1 = r3;
        if (!(r3)) {
          r15 = r8;
          r1 = r3;
        }
      }
      r4[0] = r15;
      r14 = void 0;
      if (!(r1)) {
        r8 = r16;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r9 = r7;
        r3 = r9 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r8;
          r1 = r3;
        }
      }
      r4[1] = r14;
      r13 = void 0;
      if (!(r1)) {
        r8 = r16;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r9 = r7;
        r3 = r9 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r8;
          r1 = r3;
        }
      }
      r4[2] = r13;
      r12 = void 0;
      if (!(r1)) {
        r8 = r16;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r9 = r7;
        r3 = r9 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r8;
          r1 = r3;
        }
      }
      r4[3] = r12;
      r11 = void 0;
      if (!(r1)) {
        r8 = r16;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r9 = r7;
        r3 = r9 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r8;
          r1 = r3;
        }
      }
      r4[4] = r11;
      r10 = void 0;
      if (!(r1)) {
        r8 = r16;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r9 = r7;
        r3 = r9 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r8;
          r1 = r3;
        }
      }
      r4[5] = r10;
      r9 = void 0;
      if (!(r1)) {
        r8 = r16;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r17 = r7;
        r3 = r17 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r8;
          r1 = r3;
        }
      }
      r4[6] = r9;
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r16 = step.value; } else { r7 = r16 = void 0; };
        r17 = r7;
        r3 = r17 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r16;
          r1 = r3;
        }
      }
      r4[7] = r8;
      if (!(r1)) {
        H.close(r7, false);
      }
      r4 = make35290(r4);
      r7 = [];
      r7[0] = r15;
      r7[1] = r14;
      r7[2] = r13;
      r7[3] = r12;
      r7[4] = r11;
      r7[5] = r10;
      r7[6] = r9;
      r7[7] = r8;
      r4.__closure = r7;
      r0 = 1924342062973.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r4 = Reflect.apply(r5, r2, [r4]);
      return r4;
    }, env);
  }

  // F35290 · useHeroLiftTs1
  function make35290(env) {
    return H.capture(function useHeroLiftTs1() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = env;
      r3 = r2[0];
      if (!(r3)) {
        r3 = globalThis;
        r6 = H.globalValue("Math");
        r5 = r6.max;
        r3 = r2[1];
        r4 = r3.value;
        r7 = r2[2];
        r3 = r2[3];
        r3 = r3.height;
        r3 = r3.value;
        r3 = r7 + r3;
        r3 = Reflect.apply(r5, r6, [r4, r3]);
      } else {
        r4 = r2[1];
        r3 = r4.value;
      }
      r4 = r2[4];
      if (!(r4)) {
        r4 = globalThis;
        r7 = H.globalValue("Math");
        r6 = r7.min;
        r4 = r2[5];
        r5 = r4.value;
        r4 = r2[6];
        r4 = r4.value;
        r8 = r4 + r3;
        r4 = r2[7];
        r4 = r4.value;
        r4 = r8 - r4;
        r4 = Reflect.apply(r6, r7, [r5, r4]);
        r4 = -r4;
        r0 = 2;
        r0 = r4 / r0;
      } else {
        r2 = r2[2];
        r2 = r3 - r2;
        r1 = 2;
        r2 = -r2;
        r0 = r2 / r1;
      }
      r2 = {transform: null};
      r4 = {translateY: null};
      r4.translateY = r0;
      r3 = [];
      r3[0] = r4;
      r2.transform = r3;
      return r2;
    }, env);
  }

  return make2881(void 0);
};
