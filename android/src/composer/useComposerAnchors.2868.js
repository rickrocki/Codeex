// Metro 2868 · useComposerAnchors
module.exports = function(H) {
  // F2869
  function make2869(env) {
    return H.capture(function module2868(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useComposerAnchors = make18592(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F18592 · useComposerAnchors
  function make18592(env) {
    return H.capture(function useComposerAnchors(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = env;
            r5 = H.scope(null);
            r16 = arg1;
            r5[0] = r16;
            r6 = arg2;
            r5[1] = r6;
            r14 = r8[0];
            r12 = r8[1];
            r7 = r12[1];
            r1 = void 0;
            r7 = Reflect.apply(r14, r1, [r7]);
            r7 = r7.c;
            r0 = 22;
            r7 = Reflect.apply(r7, r1, [r0]);
            r8 = r8[2];
            r9 = r8.useState;
            r3 = null;
            r9 = Reflect.apply(r9, r1, [r3]);
            r13 = r9;
            r10 = H.begin(r13);
            r9 = r13;
            step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
            r9 = r10;
            r2 = r9 === r1;
            r9 = void 0;
            if (r2) { block = 99; continue; }
            r9 = r11;
          case 99:
            r11 = void 0;
            if (r2) { block = 129; continue; }
            step = H.next(r10); if (step) { r13 = step.value; } else { r10 = r13 = void 0; };
            r15 = r10;
            r4 = r15 === r1;
            r11 = void 0;
            r2 = r4;
            if (r4) { block = 129; continue; }
            r11 = r13;
            r2 = r4;
          case 129:
            if (r2) { block = 135; continue; }
            H.close(r10, false);
          case 135:
            r10 = r12[2];
            r10 = Reflect.apply(r14, r1, [r10]);
            r10 = r10.useComposerMenuAnchor;
            r10 = Reflect.apply(r10, r1, [r11]);
            r5[2] = r10;
            r11 = r8.useState;
            r11 = Reflect.apply(r11, r1, [r3]);
            r17 = r11;
            r15 = H.begin(r17);
            r11 = r17;
            step = H.next(r15); if (step) { r13 = step.value; } else { r15 = r13 = void 0; };
            r11 = r15;
            r3 = r11 === r1;
            r11 = void 0;
            if (r3) { block = 197; continue; }
            r11 = r13;
          case 197:
            r13 = void 0;
            if (r3) { block = 227; continue; }
            step = H.next(r15); if (step) { r17 = step.value; } else { r15 = r17 = void 0; };
            r18 = r15;
            r2 = r18 === r1;
            r13 = void 0;
            r3 = r2;
            if (r2) { block = 227; continue; }
            r13 = r17;
            r3 = r2;
          case 227:
            if (r3) { block = 233; continue; }
            H.close(r15, false);
          case 233:
            r12 = r12[2];
            r12 = Reflect.apply(r14, r1, [r12]);
            r12 = r12.useComposerMenuAnchor;
            r12 = Reflect.apply(r12, r1, [r13]);
            r5[3] = r12;
            r13 = r7[0];
            if (!(r13 === r12)) { block = 295; continue; }
            r13 = r7[1];
            if (!(r13 === r10)) { block = 295; continue; }
            r13 = r7[2];
            if (!(r13 === r6)) { block = 295; continue; }
            r13 = r7[3];
            if (!(r13 === r16)) { block = 295; continue; }
            r14 = r7[4];
            block = 337; continue;
          case 295:
            r13 = make29388(r5);
            r0 = 0;
            r7[r0] = r12;
            r0 = 1;
            r7[r0] = r10;
            r0 = 2;
            r7[r0] = r6;
            r0 = 3;
            r7[r0] = r16;
            r0 = 4;
            r7[r0] = r13;
            r14 = r13;
          case 337:
            r15 = r7[5];
            r13 = r12.onPress;
            if (!(r15 === r13)) { block = 385; continue; }
            r15 = r7[6];
            r13 = r10.onPress;
            if (!(r15 === r13)) { block = 385; continue; }
            r13 = r7[7];
            if (!(r13 === r6)) { block = 385; continue; }
            r13 = r7[8];
            if (!(r13 === r16)) { block = 385; continue; }
            r13 = r7[9];
            block = 463; continue;
          case 385:
            r15 = [];
            r15[0] = r16;
            r15[1] = r6;
            r17 = r10.onPress;
            r15[2] = r17;
            r17 = r12.onPress;
            r15[3] = r17;
            r17 = r12.onPress;
            r0 = 5;
            r7[r0] = r17;
            r17 = r10.onPress;
            r0 = 6;
            r7[r0] = r17;
            r0 = 7;
            r7[r0] = r6;
            r0 = 8;
            r7[r0] = r16;
            r0 = 9;
            r7[r0] = r15;
            r13 = r15;
          case 463:
            r8 = r8.useEffect;
            r8 = Reflect.apply(r8, r1, [r14, r13]);
            r8 = r7[10];
            if (!(r8 === r12)) { block = 504; continue; }
            r8 = r7[11];
            if (!(r8 === r10)) { block = 504; continue; }
            r8 = r7[12];
            if (!(r8 === r6)) { block = 504; continue; }
            r8 = r7[13];
            block = 540; continue;
          case 504:
            r5 = make29389(r5);
            r0 = 10;
            r7[r0] = r12;
            r0 = 11;
            r7[r0] = r10;
            r0 = 12;
            r7[r0] = r6;
            r0 = 13;
            r7[r0] = r5;
            r8 = r5;
          case 540:
            r6 = r7[14];
            r5 = r12.onLayout;
            if (!(r6 === r5)) { block = 625; continue; }
            r6 = r7[15];
            r5 = r12.ref;
            if (!(r6 === r5)) { block = 625; continue; }
            r5 = r7[16];
            if (!(r5 === r11)) { block = 625; continue; }
            r6 = r7[17];
            r5 = r10.onLayout;
            if (!(r6 === r5)) { block = 625; continue; }
            r6 = r7[18];
            r5 = r10.ref;
            if (!(r6 === r5)) { block = 625; continue; }
            r5 = r7[19];
            if (!(r5 === r9)) { block = 625; continue; }
            r5 = r7[20];
            if (!(r5 === r8)) { block = 625; continue; }
            r5 = r7[21];
            block = 762; continue;
          case 625:
            r6 = {cardAnchor: null, addAnchor: null, cardRef: null, onCardLayout: null, addRef: null, onAddLayout: null, remeasure: null};
            r6.cardAnchor = r9;
            r6.addAnchor = r11;
            r13 = r10.ref;
            r6.cardRef = r13;
            r13 = r10.onLayout;
            r6.onCardLayout = r13;
            r13 = r12.ref;
            r6.addRef = r13;
            r13 = r12.onLayout;
            r6.onAddLayout = r13;
            r6.remeasure = r8;
            r13 = r12.onLayout;
            r0 = 14;
            r7[r0] = r13;
            r12 = r12.ref;
            r0 = 15;
            r7[r0] = r12;
            r0 = 16;
            r7[r0] = r11;
            r11 = r10.onLayout;
            r0 = 17;
            r7[r0] = r11;
            r10 = r10.ref;
            r0 = 18;
            r7[r0] = r10;
            r0 = 19;
            r7[r0] = r9;
            r0 = 20;
            r7[r0] = r8;
            r0 = 21;
            r7[r0] = r6;
            r5 = r6;
          case 762:
            return r5;
        }
      }
    }, env);
  }

  // F29388 · t0
  function make29388(env) {
    return H.capture(function t0() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = r1[0];
      if (!(r2)) {
        r0 = void 0;
        return r0;
      }
      r3 = r1[2];
      r2 = r3.onPress;
      r2 = Reflect.apply(r2, r3, []);
      r2 = r1[1];
      if (r2) {
        r2 = r1[3];
        r1 = r2.onPress;
        r1 = Reflect.apply(r1, r2, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29389 · t2
  function make29389(env) {
    return H.capture(function t2() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r3 = r1[2];
      r2 = r3.onPress;
      r2 = Reflect.apply(r2, r3, []);
      r2 = r1[1];
      if (r2) {
        r2 = r1[3];
        r1 = r2.onPress;
        r1 = Reflect.apply(r1, r2, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make2869(void 0);
};
