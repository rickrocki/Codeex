// Metro 2360 · useDrawerSessionWindow
module.exports = function(H) {
  // F2361
  function make2361(env) {
    return H.capture(function module2360(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.holdRowsInWindow = make16392(scope);
      exports.useDrawerSessionWindow = make16393(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      scope[3] = 2;
      return void 0;
    }, env);
  }

  // F16392 · holdRowsInWindow
  function make16392(env) {
    return H.capture(function holdRowsInWindow(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r7 = arg2;
            r0 = 0;
            if (r7 <= r0) { block = 247; continue; }
            r6 = arg3;
            if (r6 <= r0) { block = 247; continue; }
            r13 = env;
            r15 = arg4;
            r14 = arg5;
            r4 = globalThis;
            r9 = H.globalValue("Math");
            r8 = r9.max;
            r11 = H.globalValue("Math");
            r10 = r11.min;
            r5 = r3.start;
            r16 = H.globalValue("Math");
            r12 = r16.min;
            r12 = Reflect.apply(r12, r16, [r15, r14]);
            r2 = r13[3];
            r1 = r12 - r2;
            r5 = Reflect.apply(r10, r11, [r5, r1]);
            r8 = Reflect.apply(r8, r9, [r0, r5]);
            r9 = H.globalValue("Math");
            r5 = r9.min;
            r12 = H.globalValue("Math");
            r11 = r12.max;
            r10 = r3.end;
            r13 = H.globalValue("Math");
            r4 = r13.max;
            r4 = Reflect.apply(r4, r13, [r15, r14]);
            r4 = r4 + r2;
            r0 = 1;
            r4 = r4 + r0;
            r4 = Reflect.apply(r11, r12, [r10, r4]);
            r5 = Reflect.apply(r5, r9, [r7, r4]);
            r4 = r3.start;
            if (!(r8 === r4)) { block = 185; continue; }
            r4 = r3.end;
            if (r5 === r4) { block = 245; continue; }
          case 185:
            r4 = {start: null, end: null, padTop: null, padBottom: null, visibleStart: null, visibleEnd: null};
            r4.start = r8;
            r4.end = r5;
            r8 = r8 * r6;
            r4.padTop = r8;
            r5 = r7 - r5;
            r5 = r5 * r6;
            r4.padBottom = r5;
            r5 = r3.visibleStart;
            r4.visibleStart = r5;
            r5 = r3.visibleEnd;
            r4.visibleEnd = r5;
            return r4;
          case 245:
            return r3;
          case 247:
            return r3;
        }
      }
    }, env);
  }

  // F16393 · useDrawerSessionWindow
  function make16393(env) {
    return H.capture(function useDrawerSessionWindow(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r24 = env;
            r17 = H.scope(env);
            r10 = arg1;
            r9 = r24[0];
            r6 = r24[1];
            r5 = r6[1];
            r2 = void 0;
            r5 = Reflect.apply(r9, r2, [r5]);
            r5 = r5.c;
            r0 = 19;
            r7 = Reflect.apply(r5, r2, [r0]);
            r8 = r10.count;
            r17[0] = r8;
            r13 = r10.rowHeight;
            r17[1] = r13;
            r12 = r10.topOffset;
            r17[2] = r12;
            r5 = r10.enabled;
            r14 = r10.heldRange;
            r19 = r5;
            if (!r19) { block = 93; continue; }
            r0 = 0;
            r19 = r8 > r0;
          case 93:
            if (!r19) { block = 102; continue; }
            r0 = 0;
            r19 = r13 > r0;
          case 102:
            r17[3] = r19;
            r10 = r7[0];
            if (!(r10 === r8)) { block = 144; continue; }
            r10 = r7[1];
            if (!(r10 === r19)) { block = 144; continue; }
            r10 = r7[2];
            if (!(r10 === r13)) { block = 144; continue; }
            r10 = r7[3];
            if (!(r10 === r12)) { block = 144; continue; }
            r15 = r7[4];
            block = 186; continue;
          case 144:
            r10 = make26924(r17);
            r0 = 0;
            r7[r0] = r8;
            r0 = 1;
            r7[r0] = r19;
            r0 = 2;
            r7[r0] = r13;
            r0 = 3;
            r7[r0] = r12;
            r0 = 4;
            r7[r0] = r10;
            r15 = r10;
          case 186:
            r10 = r24[2];
            r11 = r10.useState;
            r11 = Reflect.apply(r11, r2, [r15]);
            r18 = r11;
            r15 = H.begin(r18);
            r11 = r18;
            step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
            r11 = r15;
            r3 = r11 === r2;
            r11 = void 0;
            if (r3) { block = 228; continue; }
            r11 = r16;
          case 228:
            r16 = void 0;
            if (r3) { block = 258; continue; }
            step = H.next(r15); if (step) { r18 = step.value; } else { r15 = r18 = void 0; };
            r20 = r15;
            r4 = r20 === r2;
            r16 = void 0;
            r3 = r4;
            if (r4) { block = 258; continue; }
            r16 = r18;
            r3 = r4;
          case 258:
            r17[4] = r16;
            if (r3) { block = 268; continue; }
            H.close(r15, false);
          case 268:
            r15 = r10.useRef;
            r15 = Reflect.apply(r15, r2, [r11]);
            r17[5] = r15;
            r15 = r7[5];
            if (!(r15 === r8)) { block = 324; continue; }
            r15 = r7[6];
            if (!(r15 === r19)) { block = 324; continue; }
            r15 = r7[7];
            if (!(r15 === r13)) { block = 324; continue; }
            r15 = r7[8];
            if (!(r15 === r12)) { block = 324; continue; }
            r16 = r7[9];
            r15 = r7[10];
            block = 397; continue;
          case 324:
            r17 = make26925(r17);
            r18 = [];
            r18[0] = r8;
            r18[1] = r13;
            r18[2] = r12;
            r18[3] = r19;
            r0 = 5;
            r7[r0] = r8;
            r0 = 6;
            r7[r0] = r19;
            r0 = 7;
            r7[r0] = r13;
            r0 = 8;
            r7[r0] = r12;
            r0 = 9;
            r7[r0] = r17;
            r0 = 10;
            r7[r0] = r18;
            r15 = r18;
            r16 = r17;
          case 397:
            r10 = r10.useEffect;
            r10 = Reflect.apply(r10, r2, [r16, r15]);
            if (!r5) { block = 866; continue; }
            r0 = 0;
            if (r8 <= r0) { block = 866; continue; }
            r5 = r7[13];
            if (!(r5 === r8)) { block = 472; continue; }
            r5 = r7[14];
            if (!(r5 === r14)) { block = 472; continue; }
            r5 = r7[15];
            if (!(r5 === r13)) { block = 472; continue; }
            r5 = r7[16];
            if (!(r5 === r12)) { block = 472; continue; }
            r5 = r7[17];
            if (!(r5 === r11)) { block = 472; continue; }
            r5 = r7[18];
            block = 864; continue;
          case 472:
            r10 = r6[2];
            r10 = Reflect.apply(r9, r2, [r10]);
            r15 = r10.reconcileDrawerWindow;
            r10 = r6[2];
            r10 = Reflect.apply(r9, r2, [r10]);
            r17 = r10.drawerWindowFor;
            r10 = r6[3];
            r10 = Reflect.apply(r9, r2, [r10]);
            r10 = r10.drawerScrollY;
            r29 = Reflect.apply(r10, r2, []);
            r10 = r6[3];
            r10 = Reflect.apply(r9, r2, [r10]);
            r10 = r10.drawerViewportHeight;
            r28 = Reflect.apply(r10, r2, []);
            r33 = void 0;
            r32 = r8;
            r31 = r13;
            r30 = r12;
            r10 = Reflect.apply(r17, r33, [r32, r31, r30, r29, r28]);
            r17 = Reflect.apply(r15, r2, [r10, r11]);
            r10 = r17;
            if (!r14) { block = 819; continue; }
            r26 = r14.from;
            r25 = r14.to;
            r15 = r17;
            if (r8 <= r0) { block = 816; continue; }
            r15 = r17;
            if (r13 <= r0) { block = 816; continue; }
            r16 = globalThis;
            r20 = H.globalValue("Math");
            r19 = r20.max;
            r22 = H.globalValue("Math");
            r21 = r22.min;
            r18 = r17.start;
            r27 = H.globalValue("Math");
            r23 = r27.min;
            r23 = Reflect.apply(r23, r27, [r26, r25]);
            r3 = r24[3];
            r1 = r23 - r3;
            r18 = Reflect.apply(r21, r22, [r18, r1]);
            r19 = Reflect.apply(r19, r20, [r0, r18]);
            r20 = H.globalValue("Math");
            r18 = r20.min;
            r23 = H.globalValue("Math");
            r22 = r23.max;
            r21 = r17.end;
            r24 = H.globalValue("Math");
            r16 = r24.max;
            r16 = Reflect.apply(r16, r24, [r26, r25]);
            r16 = r16 + r3;
            r0 = 1;
            r16 = r16 + r0;
            r16 = Reflect.apply(r22, r23, [r21, r16]);
            r18 = Reflect.apply(r18, r20, [r8, r16]);
            r16 = r17.start;
            if (!(r19 === r16)) { block = 755; continue; }
            r16 = r17.end;
            r15 = r17;
            if (r18 === r16) { block = 816; continue; }
          case 755:
            r16 = {start: null, end: null, padTop: null, padBottom: null, visibleStart: null, visibleEnd: null};
            r16.start = r19;
            r16.end = r18;
            r19 = r19 * r13;
            r16.padTop = r19;
            r18 = r8 - r18;
            r18 = r18 * r13;
            r16.padBottom = r18;
            r18 = r17.visibleStart;
            r16.visibleStart = r18;
            r17 = r17.visibleEnd;
            r16.visibleEnd = r17;
            r15 = r16;
          case 816:
            r10 = r15;
          case 819:
            r0 = 13;
            r7[r0] = r8;
            r0 = 14;
            r7[r0] = r14;
            r0 = 15;
            r7[r0] = r13;
            r0 = 16;
            r7[r0] = r12;
            r0 = 17;
            r7[r0] = r11;
            r0 = 18;
            r7[r0] = r10;
            r5 = r10;
          case 864:
            return r5;
          case 866:
            r5 = r7[11];
            if (!(r5 === r8)) { block = 880; continue; }
            r5 = r7[12];
            block = 917; continue;
          case 880:
            r6 = r6[2];
            r6 = Reflect.apply(r9, r2, [r6]);
            r6 = r6.fullDrawerWindow;
            r6 = Reflect.apply(r6, r2, [r8]);
            r0 = 11;
            r7[r0] = r8;
            r0 = 12;
            r7[r0] = r6;
            r5 = r6;
          case 917:
            return r5;
        }
      }
    }, env);
  }

  // F26924 · t1
  function make26924(env) {
    return H.capture(function t1() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r3 = env;
      r1 = r3[3];
      r2 = env.p;
      r5 = r2[0];
      r4 = r2[1];
      r4 = r4[2];
      r0 = void 0;
      r4 = Reflect.apply(r5, r0, [r4]);
      if (!(r1)) {
        r5 = r4.fullDrawerWindow;
        r1 = r3[0];
        r1 = Reflect.apply(r5, r0, [r1]);
      } else {
        r7 = r4.drawerWindowFor;
        r6 = r3[0];
        r12 = r3[1];
        r11 = r3[2];
        r8 = r2[0];
        r3 = r2[1];
        r3 = r3[3];
        r3 = Reflect.apply(r8, r0, [r3]);
        r3 = r3.drawerScrollY;
        r10 = Reflect.apply(r3, r0, []);
        r8 = r2[0];
        r2 = r2[1];
        r2 = r2[3];
        r2 = Reflect.apply(r8, r0, [r2]);
        r2 = r2.drawerViewportHeight;
        r9 = Reflect.apply(r2, r0, []);
        r14 = void 0;
        r13 = r6;
        r1 = Reflect.apply(r7, r14, [r13, r12, r11, r10, r9]);
      }
      return r1;
    }, env);
  }

  // F26925 · t2
  function make26925(env) {
    return H.capture(function t2() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r1 = env;
      r4 = r1[3];
      r2 = env.p;
      r5 = r2[0];
      r3 = r2[1];
      r3 = r3[2];
      r0 = void 0;
      r3 = Reflect.apply(r5, r0, [r3]);
      if (!(r4)) {
        r4 = H.scope(env);
        r6 = r3.fullDrawerWindow;
        r5 = r1[0];
        r6 = Reflect.apply(r6, r0, [r5]);
        r4[0] = r6;
        r5 = r1[5];
        r5.current = r6;
        r5 = r1[4];
        r4 = make33958(r4);
        r4 = Reflect.apply(r5, r0, [r4]);
        return r0;
      }
      r8 = r3.drawerWindowFor;
      r7 = r1[0];
      r13 = r1[1];
      r12 = r1[2];
      r4 = r2[0];
      r3 = r2[1];
      r3 = r3[3];
      r3 = Reflect.apply(r4, r0, [r3]);
      r3 = r3.drawerScrollY;
      r11 = Reflect.apply(r3, r0, []);
      r9 = r2[0];
      r3 = r2[1];
      r3 = r3[3];
      r3 = Reflect.apply(r9, r0, [r3]);
      r3 = r3.drawerViewportHeight;
      r10 = Reflect.apply(r3, r0, []);
      r15 = void 0;
      r14 = r7;
      r4 = Reflect.apply(r8, r15, [r14, r13, r12, r11, r10]);
      r3 = r1[5];
      r3.current = r4;
      r3 = r1[4];
      r3 = Reflect.apply(r3, r0, [r4]);
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[3];
      r2 = Reflect.apply(r3, r0, [r2]);
      r2 = r2.subscribeDrawerScroll;
      r1 = make33959(r1);
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F33958
  function make33958(env) {
    return H.capture(function fn33958(arg1) {
      var r0, r1, r2, r3;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = arg1;
            r2 = r1.start;
            r0 = 0;
            if (!(r2 === r0)) { block = 30; continue; }
            r3 = r1.end;
            r2 = env.p;
            r2 = r2[0];
            if (r3 === r2) { block = 37; continue; }
          case 30:
            r2 = env;
            r1 = r2[0];
          case 37:
            return r1;
        }
      }
    }, env);
  }

  // F33959
  function make33959(env) {
    return H.capture(function fn33959() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r1 = env;
      r2 = env.p;
      r4 = r2[0];
      r3 = r2[1];
      r2 = r3[2];
      r0 = void 0;
      r2 = Reflect.apply(r4, r0, [r2]);
      r9 = r2.drawerWindowFor;
      r8 = r1[0];
      r13 = r1[1];
      r12 = r1[2];
      r2 = r3[3];
      r2 = Reflect.apply(r4, r0, [r2]);
      r2 = r2.drawerScrollY;
      r11 = Reflect.apply(r2, r0, []);
      r2 = r3[3];
      r2 = Reflect.apply(r4, r0, [r2]);
      r2 = r2.drawerViewportHeight;
      r10 = Reflect.apply(r2, r0, []);
      r15 = void 0;
      r14 = r8;
      r2 = Reflect.apply(r9, r15, [r14, r13, r12, r11, r10]);
      r3 = r3[2];
      r3 = Reflect.apply(r4, r0, [r3]);
      r5 = r3.windowNeedsMove;
      r3 = r1[5];
      r4 = r3.current;
      r4 = Reflect.apply(r5, r0, [r2, r4]);
      if (!(r4)) {
        return r0;
      }
      r3.current = r2;
      r1 = r1[4];
      r1 = Reflect.apply(r1, r0, [r2]);
      return r0;
    }, env);
  }

  return make2361(void 0);
};
