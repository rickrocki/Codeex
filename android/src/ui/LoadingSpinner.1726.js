// Metro 1726 · LoadingSpinner
module.exports = function(H) {
  // F1727
  function make1727(env) {
    return H.capture(function module1726(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make11926(scope);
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
      const value8 = dependencies[0];
      const imported5 = metroRequire(value8);
      const get_default3 = imported5.default;
      const value9 = dependencies[3];
      const imported6 = metroRequire(value9);
      const value10 = Reflect.apply(get_default3, imported5, [imported6]);
      scope[4] = value10;
      const value11 = dependencies[4];
      const imported7 = metroRequire(value11);
      scope[5] = imported7;
      scope[6] = 900;
      const get_72 = 0.72;
      scope[7] = get_72;
      const value12 = {code: "(function LoadingSpinnerTsx1(){let[rotation]=this.__closure;return{transform:[{rotate:rotation.value+\"deg\"}]};})"};
      scope[8] = value12;
      return void 0;
    }, env);
  }

  // F11926 · LoadingSpinner
  function make11926(env) {
    return H.capture(function LoadingSpinner(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r15 = env;
            r13 = arg1;
            r11 = r15[0];
            r10 = r15[1];
            r12 = r10[5];
            r7 = void 0;
            r12 = Reflect.apply(r11, r7, [r12]);
            r12 = r12.c;
            r2 = 25;
            r12 = Reflect.apply(r12, r7, [r2]);
            r14 = r13.size;
            r19 = r13.color;
            r13 = r13.strokeWidth;
            r2 = 20;
            r17 = r2;
            if (r14 === r7) { block = 66; continue; }
            r17 = r14;
          case 66:
            r0 = 2;
            r18 = r0;
            if (r13 === r7) { block = 79; continue; }
            r18 = r13;
          case 79:
            r13 = H.scope(env);
            r10 = r10[6];
            r10 = Reflect.apply(r11, r7, [r10]);
            r10 = r10.useReduceMotionPreference;
            r21 = Reflect.apply(r10, r7, []);
            r13[0] = r21;
            r11 = r15[4];
            r10 = r11.useSharedValue;
            r1 = 0;
            r10 = Reflect.apply(r10, r7, [r1]);
            r13[1] = r10;
            r14 = r12[0];
            if (!(r14 === r21)) { block = 151; continue; }
            r14 = r12[1];
            if (!(r14 === r10)) { block = 151; continue; }
            r16 = r12[2];
            r14 = r12[3];
            block = 196; continue;
          case 151:
            r13 = make23442(r13);
            r20 = [];
            r20[0] = r21;
            r20[1] = r10;
            r12[r1] = r21;
            r1 = 1;
            r12[r1] = r10;
            r12[r0] = r13;
            r1 = 3;
            r12[r1] = r20;
            r14 = r20;
            r16 = r13;
          case 196:
            r13 = r15[2];
            r13 = r13.useEffect;
            r13 = Reflect.apply(r13, r7, [r16, r14]);
            r13 = r11.useAnimatedStyle;
            r16 = r15[8];
            r14 = [];
            r14[0] = r16;
            r14[1] = r10;
            r10 = H.scope(null);
            r10[0] = r7;
            r21 = r14;
            r16 = H.begin(r21);
            r14 = r21;
            step = H.next(r16); if (step) { r20 = step.value; } else { r16 = r20 = void 0; };
            r14 = r16;
            r8 = r14 === r7;
            r14 = void 0;
            if (r8) { block = 271; continue; }
            r14 = r20;
          case 271:
            r20 = void 0;
            if (r8) { block = 301; continue; }
            step = H.next(r16); if (step) { r21 = step.value; } else { r16 = r21 = void 0; };
            r22 = r16;
            r9 = r22 === r7;
            r20 = void 0;
            r8 = r9;
            if (r9) { block = 301; continue; }
            r20 = r21;
            r8 = r9;
          case 301:
            r10[0] = r20;
            if (r8) { block = 311; continue; }
            H.close(r16, false);
          case 311:
            r10 = make32120(r10);
            r16 = [];
            r16[0] = r20;
            r10.__closure = r16;
            r1 = 2292548786072.0;
            r10.__workletHash = r1;
            r10.__initData = r14;
            r16 = Reflect.apply(r13, r7, [r10]);
            r10 = r17 - r18;
            r5 = r10 / r0;
            r10 = globalThis;
            r10 = H.globalValue("Math");
            r10 = r10.PI;
            r1 = r0 * r10;
            r10 = r12[4];
            if (!(r10 === r17)) { block = 397; continue; }
            r14 = r12[5];
            block = 428; continue;
          case 397:
            r10 = {width: null, height: null};
            r10.width = r17;
            r10.height = r17;
            r3 = 4;
            r12[r3] = r17;
            r3 = 5;
            r12[r3] = r10;
            r14 = r10;
          case 428:
            r10 = r12[6];
            if (!(r10 === r16)) { block = 450; continue; }
            r10 = r12[7];
            if (!(r10 === r14)) { block = 450; continue; }
            r13 = r12[8];
            block = 486; continue;
          case 450:
            r10 = [];
            r10[0] = r14;
            r10[1] = r16;
            r3 = 6;
            r12[r3] = r16;
            r3 = 7;
            r12[r3] = r14;
            r3 = 8;
            r12[r3] = r10;
            r13 = r10;
          case 486:
            r4 = r1 * r5;
            r3 = r17 / r0;
            r1 = r17 / r0;
            r8 = r15[7];
            r6 = r4 * r8;
            r10 = r12[9];
            if (!(r10 === r4)) { block = 528; continue; }
            r10 = r12[10];
            if (!(r10 === r6)) { block = 528; continue; }
            r14 = r12[11];
            block = 564; continue;
          case 528:
            r10 = [];
            r10[0] = r6;
            r10[1] = r4;
            r0 = 9;
            r12[r0] = r4;
            r0 = 10;
            r12[r0] = r6;
            r0 = 11;
            r12[r0] = r10;
            r14 = r10;
          case 564:
            r10 = r12[12];
            if (!(r10 === r19)) { block = 618; continue; }
            r10 = r12[13];
            if (!(r10 === r5)) { block = 618; continue; }
            r10 = r12[14];
            if (!(r10 === r18)) { block = 618; continue; }
            r10 = r12[15];
            if (!(r10 === r14)) { block = 618; continue; }
            r10 = r12[16];
            if (!(r10 === r3)) { block = 618; continue; }
            r10 = r12[17];
            if (!(r10 === r1)) { block = 618; continue; }
            r16 = r12[18];
            block = 729; continue;
          case 618:
            r10 = r15[5];
            r21 = r10.jsx;
            r10 = r15[3];
            r20 = r10.Circle;
            r10 = {cx: null, cy: null, r: null, fill: "none", stroke: null, strokeWidth: null, strokeLinecap: "round", strokeDasharray: null};
            r10.cx = r3;
            r10.cy = r1;
            r10.r = r5;
            r10.stroke = r19;
            r10.strokeWidth = r18;
            r10.strokeDasharray = r14;
            r10 = Reflect.apply(r21, r7, [r20, r10]);
            r0 = 12;
            r12[r0] = r19;
            r0 = 13;
            r12[r0] = r5;
            r0 = 14;
            r12[r0] = r18;
            r0 = 15;
            r12[r0] = r14;
            r0 = 16;
            r12[r0] = r3;
            r0 = 17;
            r12[r0] = r1;
            r0 = 18;
            r12[r0] = r10;
            r16 = r10;
          case 729:
            r10 = r12[19];
            if (!(r10 === r17)) { block = 751; continue; }
            r10 = r12[20];
            if (!(r10 === r16)) { block = 751; continue; }
            r14 = r12[21];
            block = 818; continue;
          case 751:
            r10 = r15[5];
            r19 = r10.jsx;
            r10 = r15[3];
            r18 = r10.default;
            r10 = {width: null, height: null, children: null};
            r10.width = r17;
            r10.height = r17;
            r10.children = r16;
            r10 = Reflect.apply(r19, r7, [r18, r10]);
            r0 = 19;
            r12[r0] = r17;
            r12[r2] = r16;
            r2 = 21;
            r12[r2] = r10;
            r14 = r10;
          case 818:
            r10 = r12[22];
            if (!(r10 === r14)) { block = 840; continue; }
            r10 = r12[23];
            if (!(r10 === r13)) { block = 840; continue; }
            r10 = r12[24];
            block = 903; continue;
          case 840:
            r15 = r15[5];
            r16 = r15.jsx;
            r11 = r11.default;
            r15 = r11.View;
            r11 = {style: null, children: null};
            r11.style = r13;
            r11.children = r14;
            r11 = Reflect.apply(r16, r7, [r15, r11]);
            r2 = 22;
            r12[r2] = r14;
            r2 = 23;
            r12[r2] = r13;
            r2 = 24;
            r12[r2] = r11;
            r10 = r11;
          case 903:
            return r10;
        }
      }
    }, env);
  }

  // F23442 · t3
  function make23442(env) {
    return H.capture(function t3() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = env;
      r4 = r2[1];
      r0 = 0;
      r4.value = r0;
      r3 = r2[0];
      r1 = false;
      if (!(!(r3 === r1))) {
        r8 = env.p;
        r7 = r8[4];
        r5 = r7.withRepeat;
        r6 = r7.withTiming;
        r3 = {duration: null, easing: null};
        r1 = r8[6];
        r3.duration = r1;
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
      r2 = make32119(r2);
      return r2;
    }, env);
  }

  // F32119
  function make32119(env) {
    return H.capture(function fn32119() {
      const get_p = env.p;
      const value = get_p[4];
      const get_cancelAnimation = value.cancelAnimation;
      const value2 = env[1];
      get_cancelAnimation(value2);
      return void 0;
    }, env);
  }

  // F32120 · LoadingSpinnerTsx1
  function make32120(env) {
    return H.capture(function LoadingSpinnerTsx1() {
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

  return make1727(void 0);
};
