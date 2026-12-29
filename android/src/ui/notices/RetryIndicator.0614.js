// Metro 614 · RetryIndicator
module.exports = function(H) {
  // F615
  function make615(env) {
    return H.capture(function module614(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make5861(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value7;
      const value8 = dependencies[3];
      const imported5 = metroRequire(value8);
      scope[4] = imported5;
      const value9 = {code: "(function RetryIndicatorTsx1(){let[rotation]=this.__closure;return{transform:[{rotate:rotation.value+\"deg\"}]};})"};
      scope[5] = value9;
      return void 0;
    }, env);
  }

  // F5861 · RetryIndicator
  function make5861(env) {
    return H.capture(function RetryIndicator(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = env;
            r14 = H.scope(env);
            r7 = arg1;
            r9 = r10[0];
            r5 = r10[1];
            r4 = r5[4];
            r1 = void 0;
            r4 = Reflect.apply(r9, r1, [r4]);
            r4 = r4.c;
            r0 = 14;
            r6 = Reflect.apply(r4, r1, [r0]);
            r12 = r7.busy;
            r14[0] = r12;
            r4 = r7.size;
            r8 = r7.color;
            r7 = 16;
            if (r4 === r1) { block = 70; continue; }
            r7 = r4;
          case 70:
            r4 = r5[5];
            r4 = Reflect.apply(r9, r1, [r4]);
            r4 = r4.useReduceMotionPreference;
            r4 = Reflect.apply(r4, r1, []);
            r14[1] = r4;
            r11 = r10[3];
            r13 = r11.useSharedValue;
            r0 = 0;
            r13 = Reflect.apply(r13, r1, [r0]);
            r14[2] = r13;
            r15 = r6[0];
            if (!(r15 === r12)) { block = 147; continue; }
            r15 = r6[1];
            if (!(r15 === r4)) { block = 147; continue; }
            r15 = r6[2];
            if (!(r15 === r13)) { block = 147; continue; }
            r16 = r6[3];
            r15 = r6[4];
            block = 206; continue;
          case 147:
            r14 = make20272(r14);
            r17 = [];
            r17[0] = r12;
            r17[1] = r4;
            r17[2] = r13;
            r6[r0] = r12;
            r0 = 1;
            r6[r0] = r4;
            r0 = 2;
            r6[r0] = r13;
            r0 = 3;
            r6[r0] = r14;
            r0 = 4;
            r6[r0] = r17;
            r15 = r17;
            r16 = r14;
          case 206:
            r14 = r10[2];
            r14 = r14.useEffect;
            r14 = Reflect.apply(r14, r1, [r16, r15]);
            r14 = r11.useAnimatedStyle;
            r16 = r10[5];
            r15 = [];
            r15[0] = r16;
            r15[1] = r13;
            r13 = H.scope(null);
            r13[0] = r1;
            r18 = r15;
            r16 = H.begin(r18);
            r15 = r18;
            step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
            r15 = r16;
            r2 = r15 === r1;
            r15 = void 0;
            if (r2) { block = 281; continue; }
            r15 = r17;
          case 281:
            r17 = void 0;
            if (r2) { block = 311; continue; }
            step = H.next(r16); if (step) { r18 = step.value; } else { r16 = r18 = void 0; };
            r19 = r16;
            r3 = r19 === r1;
            r17 = void 0;
            r2 = r3;
            if (r3) { block = 311; continue; }
            r17 = r18;
            r2 = r3;
          case 311:
            r13[0] = r17;
            if (r2) { block = 321; continue; }
            H.close(r16, false);
          case 321:
            r13 = make30808(r13);
            r16 = [];
            r16[0] = r17;
            r13.__closure = r16;
            r0 = 16557435497546.0;
            r13.__workletHash = r0;
            r13.__initData = r15;
            r13 = Reflect.apply(r14, r1, [r13]);
            if (!r12) { block = 379; continue; }
            r2 = false;
            if (!(r4 === r2)) { block = 556; continue; }
          case 379:
            r4 = r6[8];
            if (!(r4 === r8)) { block = 401; continue; }
            r4 = r6[9];
            if (!(r4 === r7)) { block = 401; continue; }
            r12 = r6[10];
            block = 469; continue;
          case 401:
            r4 = r10[4];
            r15 = r4.jsx;
            r4 = r5[6];
            r4 = Reflect.apply(r9, r1, [r4]);
            r14 = r4.IconReloadOutline16;
            r4 = {size: null, color: null};
            r4.size = r7;
            r4.color = r8;
            r4 = Reflect.apply(r15, r1, [r14, r4]);
            r0 = 8;
            r6[r0] = r8;
            r0 = 9;
            r6[r0] = r7;
            r0 = 10;
            r6[r0] = r4;
            r12 = r4;
          case 469:
            r4 = r6[11];
            if (!(r4 === r13)) { block = 491; continue; }
            r4 = r6[12];
            if (!(r4 === r12)) { block = 491; continue; }
            r4 = r6[13];
            block = 554; continue;
          case 491:
            r14 = r10[4];
            r15 = r14.jsx;
            r11 = r11.default;
            r14 = r11.View;
            r11 = {style: null, children: null};
            r11.style = r13;
            r11.children = r12;
            r11 = Reflect.apply(r15, r1, [r14, r11]);
            r0 = 11;
            r6[r0] = r13;
            r0 = 12;
            r6[r0] = r12;
            r0 = 13;
            r6[r0] = r11;
            r4 = r11;
          case 554:
            return r4;
          case 556:
            r4 = r6[5];
            if (!(r4 === r8)) { block = 578; continue; }
            r4 = r6[6];
            if (!(r4 === r7)) { block = 578; continue; }
            r4 = r6[7];
            block = 646; continue;
          case 578:
            r10 = r10[4];
            r10 = r10.jsx;
            r5 = r5[6];
            r5 = Reflect.apply(r9, r1, [r5]);
            r9 = r5.IconClockOutline16;
            r5 = {size: null, color: null};
            r5.size = r7;
            r5.color = r8;
            r5 = Reflect.apply(r10, r1, [r9, r5]);
            r0 = 5;
            r6[r0] = r8;
            r0 = 6;
            r6[r0] = r7;
            r0 = 7;
            r6[r0] = r5;
            r4 = r5;
          case 646:
            return r4;
        }
      }
    }, env);
  }

  // F20272 · t2
  function make20272(env) {
    return H.capture(function t2() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r4 = r2[2];
      r0 = 0;
      r4.value = r0;
      r3 = r2[0];
      if (r3) {
        r3 = r2[1];
        r1 = false;
        if (!(!(r3 === r1))) {
          r3 = env.p;
          r7 = r3[3];
          r5 = r7.withRepeat;
          r6 = r7.withTiming;
          r3 = {duration: 900, easing: null};
          r7 = r7.Easing;
          r7 = r7.linear;
          r3.easing = r7;
          r0 = 360;
          r1 = void 0;
          r3 = Reflect.apply(r6, r1, [r0, r3]);
          r0 = -1;
          r3 = Reflect.apply(r5, r1, [r3, r0]);
          r4.value = r3;
        }
      }
      r2 = make30807(r2);
      return r2;
    }, env);
  }

  // F30807
  function make30807(env) {
    return H.capture(function fn30807() {
      const get_p = env.p;
      const value = get_p[3];
      const get_cancelAnimation = value.cancelAnimation;
      const value2 = env[2];
      get_cancelAnimation(value2);
      return void 0;
    }, env);
  }

  // F30808 · RetryIndicatorTsx1
  function make30808(env) {
    return H.capture(function RetryIndicatorTsx1() {
      const value = {transform: null};
      const value2 = {rotate: null};
      const value3 = env[0];
      const get_value = value3.value;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value4 = Reflect.apply(get_concat, "", [get_value, "deg"]);
      value2.rotate = value4;
      const value5 = [];
      value5[0] = value2;
      value.transform = value5;
      return value;
    }, env);
  }

  return make615(void 0);
};
