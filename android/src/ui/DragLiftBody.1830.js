// Metro 1830 · DragLiftBody
module.exports = function(H) {
  // F1831
  function make1831(env) {
    return H.capture(function module1830(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DragLift = void 0;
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
      scope[5] = 14;
      const get_9 = 0.9;
      scope[6] = get_9;
      const value9 = {code: "(function DragLiftTsx1(){let[LIFT_ASIDE,lift,LIFT_SCALE_FROM]=this.__closure;return{transform:[{translateX:LIFT_ASIDE*lift.value},{scale:1-(1-LIFT_SCALE_FROM)*lift.value}]};})"};
      scope[7] = value9;
      const get_default3 = value4.default;
      const get_memo = get_default3.memo;
      const fn_DragLiftBody = make12699(scope);
      const value10 = Reflect.apply(get_memo, get_default3, [fn_DragLiftBody]);
      exports.DragLift = value10;
      return void 0;
    }, env);
  }

  // F12699 · DragLiftBody
  function make12699(env) {
    return H.capture(function DragLiftBody(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r8 = H.scope(env);
            r4 = arg1;
            r6 = r9[0];
            r5 = r9[1];
            r5 = r5[4];
            r2 = void 0;
            r5 = Reflect.apply(r6, r2, [r5]);
            r5 = r5.c;
            r0 = 8;
            r6 = Reflect.apply(r5, r2, [r0]);
            r14 = r4.active;
            r8[0] = r14;
            r13 = r4.motionAllowed;
            r8[1] = r13;
            r7 = r4.children;
            r5 = r9[3];
            r4 = r5.useSharedValue;
            r0 = 0;
            r4 = Reflect.apply(r4, r2, [r0]);
            r8[2] = r4;
            r10 = r6[0];
            if (!(r10 === r14)) { block = 120; continue; }
            r10 = r6[1];
            if (!(r10 === r4)) { block = 120; continue; }
            r10 = r6[2];
            if (!(r10 === r13)) { block = 120; continue; }
            r11 = r6[3];
            r10 = r6[4];
            block = 179; continue;
          case 120:
            r8 = make23918(r8);
            r12 = [];
            r12[0] = r14;
            r12[1] = r13;
            r12[2] = r4;
            r6[r0] = r14;
            r0 = 1;
            r6[r0] = r4;
            r0 = 2;
            r6[r0] = r13;
            r0 = 3;
            r6[r0] = r8;
            r0 = 4;
            r6[r0] = r12;
            r10 = r12;
            r11 = r8;
          case 179:
            r8 = r9[2];
            r8 = r8.useEffect;
            r8 = Reflect.apply(r8, r2, [r11, r10]);
            r8 = r5.useAnimatedStyle;
            r11 = r9[7];
            r10 = [];
            r10[0] = r11;
            r1 = r9[5];
            r10[1] = r1;
            r10[2] = r4;
            r1 = r9[6];
            r10[3] = r1;
            r4 = H.scope(null);
            r4[0] = r2;
            r4[1] = r2;
            r4[2] = r2;
            r15 = r10;
            r11 = H.begin(r15);
            r10 = r15;
            step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
            r10 = r11;
            r1 = r10 === r2;
            r10 = void 0;
            if (r1) { block = 278; continue; }
            r10 = r12;
          case 278:
            r14 = void 0;
            if (r1) { block = 311; continue; }
            r12 = r15;
            step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
            r13 = r11;
            r3 = r13 === r2;
            r14 = void 0;
            r1 = r3;
            if (r3) { block = 311; continue; }
            r14 = r12;
            r1 = r3;
          case 311:
            r4[0] = r14;
            r13 = void 0;
            if (r1) { block = 348; continue; }
            r12 = r15;
            step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
            r16 = r11;
            r3 = r16 === r2;
            r13 = void 0;
            r1 = r3;
            if (r3) { block = 348; continue; }
            r13 = r12;
            r1 = r3;
          case 348:
            r4[1] = r13;
            r12 = void 0;
            if (r1) { block = 382; continue; }
            step = H.next(r11); if (step) { r15 = step.value; } else { r11 = r15 = void 0; };
            r16 = r11;
            r3 = r16 === r2;
            r12 = void 0;
            r1 = r3;
            if (r3) { block = 382; continue; }
            r12 = r15;
            r1 = r3;
          case 382:
            r4[2] = r12;
            if (r1) { block = 392; continue; }
            H.close(r11, false);
          case 392:
            r4 = make32426(r4);
            r11 = [];
            r11[0] = r14;
            r11[1] = r13;
            r11[2] = r12;
            r4.__closure = r11;
            r0 = 10474025142709.0;
            r4.__workletHash = r0;
            r4.__initData = r10;
            r8 = Reflect.apply(r8, r2, [r4]);
            r4 = r6[5];
            if (!(r4 === r8)) { block = 468; continue; }
            r4 = r6[6];
            if (!(r4 === r7)) { block = 468; continue; }
            r4 = r6[7];
            block = 531; continue;
          case 468:
            r9 = r9[4];
            r10 = r9.jsx;
            r5 = r5.default;
            r9 = r5.View;
            r5 = {style: null, children: null};
            r5.style = r8;
            r5.children = r7;
            r5 = Reflect.apply(r10, r2, [r9, r5]);
            r0 = 5;
            r6[r0] = r8;
            r0 = 6;
            r6[r0] = r7;
            r0 = 7;
            r6[r0] = r5;
            r4 = r5;
          case 531:
            return r4;
        }
      }
    }, env);
  }

  // F23918 · t1
  function make23918(env) {
    return H.capture(function t1() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r6 = env;
      r4 = r6[2];
      r3 = env.p;
      r5 = r3[3];
      r5 = r5.withSpring;
      r7 = r6[0];
      r0 = 0;
      if (r7) {
        r6 = r6[1];
        r0 = 0;
        if (r6) {
          r0 = 1;
        }
      }
      r6 = r3[0];
      r3 = r3[1];
      r3 = r3[5];
      r2 = void 0;
      r3 = Reflect.apply(r6, r2, [r3]);
      r3 = r3.SPRING;
      r3 = r3.dragLift;
      r3 = Reflect.apply(r5, r2, [r0, r3]);
      r4.value = r3;
      return r2;
    }, env);
  }

  // F32426 · DragLiftTsx1
  function make32426(env) {
    return H.capture(function DragLiftTsx1() {
      const value = {transform: null};
      const value2 = {translateX: null};
      const value3 = env[0];
      const value4 = env[1];
      const get_value = value4.value;
      const value5 = value3 * get_value;
      value2.translateX = value5;
      const value6 = [];
      value6[0] = value2;
      const value7 = {scale: null};
      const value8 = env[2];
      const value9 = 1 - value8;
      const get_value2 = value4.value;
      const value10 = value9 * get_value2;
      const value11 = 1 - value10;
      value7.scale = value11;
      value6[1] = value7;
      value.transform = value6;
      return value;
    }, env);
  }

  return make1831(void 0);
};
