// Metro 1829 · DropHintLineBody
module.exports = function(H) {
  // F1830
  function make1830(env) {
    return H.capture(function module1829(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DropHintLine = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      const value6 = dependencies[0];
      const imported4 = metroRequire(value6);
      const get_default2 = imported4.default;
      const value7 = dependencies[3];
      const imported5 = metroRequire(value7);
      const value8 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[3] = value8;
      const value9 = dependencies[4];
      const imported6 = metroRequire(value9);
      scope[4] = imported6;
      const value10 = {code: "(function DropHintLineTsx1(){let[y,grow]=this.__closure;return{transform:[{translateY:y.value},{scaleX:grow.value}]};})"};
      scope[5] = value10;
      const get_default3 = value4.default;
      const get_memo = get_default3.memo;
      const fn_DropHintLineBody = make12698(scope);
      const value11 = Reflect.apply(get_memo, get_default3, [fn_DropHintLineBody]);
      exports.DropHintLine = value11;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value12 = {line: null};
      const value13 = {position: "absolute", left: 8, right: 8, height: 2, borderRadius: 1, opacity: 0.15};
      value12.line = value13;
      const value14 = Reflect.apply(get_create, get_StyleSheet, [value12]);
      scope[6] = value14;
      return void 0;
    }, env);
  }

  // F12698 · DropHintLineBody
  function make12698(env) {
    return H.capture(function DropHintLineBody(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r13 = env;
            r15 = H.scope(env);
            r6 = arg1;
            r8 = r13[0];
            r7 = r13[1];
            r7 = r7[5];
            r4 = void 0;
            r7 = Reflect.apply(r8, r4, [r7]);
            r7 = r7.c;
            r0 = 14;
            r8 = Reflect.apply(r7, r4, [r0]);
            r18 = r6.gapY;
            r15[0] = r18;
            r11 = r6.color;
            r17 = r6.motionAllowed;
            r15[1] = r17;
            r7 = r13[3];
            r6 = r7.useSharedValue;
            r12 = Reflect.apply(r6, r4, [r18]);
            r15[2] = r12;
            r6 = r7.useSharedValue;
            r0 = 1;
            r1 = r0;
            if (!r17) { block = 100; continue; }
            r1 = 0;
          case 100:
            r6 = Reflect.apply(r6, r4, [r1]);
            r15[3] = r6;
            r9 = r8[0];
            if (!(r9 === r18)) { block = 143; continue; }
            r9 = r8[1];
            if (!(r9 === r17)) { block = 143; continue; }
            r9 = r8[2];
            if (!(r9 === r12)) { block = 143; continue; }
            r16 = r8[3];
            r14 = r8[4];
            block = 201; continue;
          case 143:
            r9 = make23916(r15);
            r10 = [];
            r10[0] = r18;
            r10[1] = r17;
            r10[2] = r12;
            r1 = 0;
            r8[r1] = r18;
            r8[r0] = r17;
            r0 = 2;
            r8[r0] = r12;
            r0 = 3;
            r8[r0] = r9;
            r0 = 4;
            r8[r0] = r10;
            r14 = r10;
            r16 = r9;
          case 201:
            r9 = r13[2];
            r10 = r9.useEffect;
            r10 = Reflect.apply(r10, r4, [r16, r14]);
            r10 = r8[5];
            if (!(r10 === r6)) { block = 242; continue; }
            r10 = r8[6];
            if (!(r10 === r17)) { block = 242; continue; }
            r14 = r8[7];
            r10 = r8[8];
            block = 293; continue;
          case 242:
            r15 = make23917(r15);
            r16 = [];
            r16[0] = r17;
            r16[1] = r6;
            r0 = 5;
            r8[r0] = r6;
            r0 = 6;
            r8[r0] = r17;
            r0 = 7;
            r8[r0] = r15;
            r0 = 8;
            r8[r0] = r16;
            r10 = r16;
            r14 = r15;
          case 293:
            r9 = r9.useEffect;
            r9 = Reflect.apply(r9, r4, [r14, r10]);
            r9 = r7.useAnimatedStyle;
            r14 = r13[5];
            r10 = [];
            r10[0] = r14;
            r10[1] = r12;
            r10[2] = r6;
            r6 = H.scope(null);
            r6[0] = r4;
            r6[1] = r4;
            r16 = r10;
            r12 = H.begin(r16);
            r10 = r16;
            step = H.next(r12); if (step) { r14 = step.value; } else { r12 = r14 = void 0; };
            r10 = r12;
            r3 = r10 === r4;
            r10 = void 0;
            if (r3) { block = 372; continue; }
            r10 = r14;
          case 372:
            r15 = void 0;
            if (r3) { block = 405; continue; }
            r14 = r16;
            step = H.next(r12); if (step) { r14 = step.value; } else { r12 = r14 = void 0; };
            r17 = r12;
            r5 = r17 === r4;
            r15 = void 0;
            r3 = r5;
            if (r5) { block = 405; continue; }
            r15 = r14;
            r3 = r5;
          case 405:
            r6[0] = r15;
            r14 = void 0;
            if (r3) { block = 439; continue; }
            step = H.next(r12); if (step) { r16 = step.value; } else { r12 = r16 = void 0; };
            r17 = r12;
            r5 = r17 === r4;
            r14 = void 0;
            r3 = r5;
            if (r5) { block = 439; continue; }
            r14 = r16;
            r3 = r5;
          case 439:
            r6[1] = r14;
            if (r3) { block = 449; continue; }
            H.close(r12, false);
          case 449:
            r6 = make32425(r6);
            r12 = [];
            r12[0] = r15;
            r12[1] = r14;
            r6.__closure = r12;
            r0 = 12515559699949.0;
            r6.__workletHash = r0;
            r6.__initData = r10;
            r10 = Reflect.apply(r9, r4, [r6]);
            r6 = r8[9];
            if (!(r6 === r11)) { block = 513; continue; }
            r9 = r8[10];
            block = 540; continue;
          case 513:
            r6 = {backgroundColor: null};
            r6.backgroundColor = r11;
            r0 = 9;
            r8[r0] = r11;
            r0 = 10;
            r8[r0] = r6;
            r9 = r6;
          case 540:
            r6 = r8[11];
            if (!(r6 === r10)) { block = 562; continue; }
            r6 = r8[12];
            if (!(r6 === r9)) { block = 562; continue; }
            r6 = r8[13];
            block = 651; continue;
          case 562:
            r11 = r13[4];
            r12 = r11.jsx;
            r7 = r7.default;
            r11 = r7.View;
            r7 = {pointerEvents: "none", style: null};
            r13 = r13[6];
            r14 = r13.line;
            r13 = [];
            r13[0] = r14;
            r13[1] = r9;
            r13[2] = r10;
            r7.style = r13;
            r7 = Reflect.apply(r12, r4, [r11, r7]);
            r0 = 11;
            r8[r0] = r10;
            r0 = 12;
            r8[r0] = r9;
            r0 = 13;
            r8[r0] = r7;
            r6 = r7;
          case 651:
            return r6;
        }
      }
    }, env);
  }

  // F23916 · t1
  function make23916(env) {
    return H.capture(function t1() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = env;
      r2 = r4[2];
      r1 = r4[1];
      if (!(r1)) {
        r1 = r4[0];
      } else {
        r3 = env.p;
        r5 = r3[3];
        r5 = r5.withSpring;
        r4 = r4[0];
        r6 = r3[0];
        r3 = r3[1];
        r3 = r3[6];
        r0 = void 0;
        r3 = Reflect.apply(r6, r0, [r3]);
        r3 = r3.SPRING;
        r3 = r3.dragSettle;
        r1 = Reflect.apply(r5, r0, [r4, r3]);
      }
      r2.value = r1;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F23917 · t3
  function make23917(env) {
    return H.capture(function t3() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r3 = r2[1];
      if (r3) {
        r3 = r2[3];
        r2 = env.p;
        r4 = r2[3];
        r4 = r4.withSpring;
        r5 = r2[0];
        r2 = r2[1];
        r2 = r2[6];
        r1 = void 0;
        r2 = Reflect.apply(r5, r1, [r2]);
        r2 = r2.SPRING;
        r2 = r2.dragLift;
        r0 = 1;
        r2 = Reflect.apply(r4, r1, [r0, r2]);
        r3.value = r2;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F32425 · DropHintLineTsx1
  function make32425(env) {
    return H.capture(function DropHintLineTsx1() {
      const value = {transform: null};
      const value2 = {translateY: null};
      const value3 = env[0];
      const get_value = value3.value;
      value2.translateY = get_value;
      const value4 = [];
      value4[0] = value2;
      const value5 = {scaleX: null};
      const value6 = env[1];
      const get_value2 = value6.value;
      value5.scaleX = get_value2;
      value4[1] = value5;
      value.transform = value4;
      return value;
    }, env);
  }

  return make1830(void 0);
};
