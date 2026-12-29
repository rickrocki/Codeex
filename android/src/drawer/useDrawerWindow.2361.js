// Metro 2361 · useDrawerWindow
module.exports = function(H) {
  // F2362
  function make2362(env) {
    return H.capture(function module2361(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_drawerWindowFor = make16396(scope);
      scope[4] = fn_drawerWindowFor;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.drawerWindowFor = fn_drawerWindowFor;
      exports.fullDrawerWindow = make16394(void 0);
      exports.overscanRowsFor = make16395(scope);
      exports.reconcileDrawerWindow = make16398(void 0);
      exports.useDrawerWindow = make16399(scope);
      exports.windowNeedsMove = make16397(void 0);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      const get_6 = 0.6;
      scope[3] = get_6;
      return void 0;
    }, env);
  }

  // F16394 · fullDrawerWindow
  function make16394(env) {
    return H.capture(function fullDrawerWindow(arg1) {
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const value = Reflect.apply(get_max, global_Math, [0, arg1]);
      const value2 = {start: 0, end: null, padTop: 0, padBottom: 0, visibleStart: 0, visibleEnd: null};
      value2.end = value;
      value2.visibleEnd = value;
      return value2;
    }, env);
  }

  // F16395 · overscanRowsFor
  function make16395(env) {
    return H.capture(function overscanRowsFor(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r6 = arg1;
      r0 = 0;
      if (!(r6 > r0)) {
        return r0;
      }
      r7 = arg2;
      if (!(r7 > r0)) {
        r0 = 12;
        r7 = r6 * r0;
      }
      r8 = env;
      r2 = globalThis;
      r4 = H.globalValue("Math");
      r3 = r4.max;
      r5 = H.globalValue("Math");
      r2 = r5.ceil;
      r1 = r8[3];
      r0 = r7 * r1;
      r0 = r0 / r6;
      r2 = Reflect.apply(r2, r5, [r0]);
      r0 = 1;
      r2 = Reflect.apply(r3, r4, [r0, r2]);
      return r2;
    }, env);
  }

  // F16396 · drawerWindowFor
  function make16396(env) {
    return H.capture(function drawerWindowFor(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            r1 = 0;
            if (r5 <= r1) { block = 389; continue; }
            r4 = arg2;
            if (r4 <= r1) { block = 389; continue; }
            r10 = arg3;
            r3 = arg4;
            r9 = arg5;
            if (!(r9 > r1)) { block = 46; continue; }
            r6 = r3 + r9;
            if (r10 >= r6) { block = 369; continue; }
          case 46:
            r8 = globalThis;
            r7 = H.globalValue("Math");
            r6 = r7.max;
            r3 = r3 - r10;
            r3 = Reflect.apply(r6, r7, [r1, r3]);
            r7 = H.globalValue("Math");
            r6 = r7.floor;
            r3 = r3 / r4;
            r6 = Reflect.apply(r6, r7, [r3]);
            r10 = H.globalValue("Math");
            r7 = r10.ceil;
            r11 = H.globalValue("Math");
            r3 = r11.max;
            r3 = Reflect.apply(r3, r11, [r9, r4]);
            r3 = r3 / r4;
            r3 = Reflect.apply(r7, r10, [r3]);
            r2 = r6 < r1;
            r7 = 0;
            if (r2) { block = 146; continue; }
            r7 = r6;
            if (!(r7 > r5)) { block = 146; continue; }
            r7 = r5;
          case 146:
            r3 = r6 + r3;
            r6 = r7;
            if (r3 < r6) { block = 167; continue; }
            r6 = r3;
            if (!(r6 > r5)) { block = 167; continue; }
            r6 = r5;
          case 167:
            r2 = r4 > r1;
            r3 = 0;
            if (!r2) { block = 242; continue; }
            r13 = r9;
            if (r13 > r1) { block = 190; continue; }
            r0 = 12;
            r13 = r4 * r0;
          case 190:
            r14 = env;
            r11 = H.globalValue("Math");
            r10 = r11.max;
            r12 = H.globalValue("Math");
            r9 = r12.ceil;
            r2 = r14[3];
            r0 = r13 * r2;
            r0 = r0 / r4;
            r9 = Reflect.apply(r9, r12, [r0]);
            r0 = 1;
            r3 = Reflect.apply(r10, r11, [r0, r9]);
          case 242:
            r11 = r7 - r3;
            r10 = H.globalValue("Math");
            r9 = r10.max;
            r0 = 1;
            r0 = r5 - r0;
            r10 = Reflect.apply(r9, r10, [r1, r0]);
            r9 = 0;
            if (r11 < r9) { block = 286; continue; }
            r9 = r11;
            if (!(r9 > r10)) { block = 286; continue; }
            r9 = r10;
          case 286:
            r3 = r6 + r3;
            r10 = H.globalValue("Math");
            r8 = r10.max;
            r8 = Reflect.apply(r8, r10, [r9, r6]);
            if (r3 < r8) { block = 321; continue; }
            r8 = r3;
            if (!(r8 > r5)) { block = 321; continue; }
            r8 = r5;
          case 321:
            r3 = {start: null, end: null, padTop: null, padBottom: null, visibleStart: null, visibleEnd: null};
            r3.start = r9;
            r3.end = r8;
            r9 = r9 * r4;
            r3.padTop = r9;
            r8 = r5 - r8;
            r8 = r8 * r4;
            r3.padBottom = r8;
            r3.visibleStart = r7;
            r3.visibleEnd = r6;
            return r3;
          case 369:
            r3 = {start: 0, end: 0, padTop: 0, padBottom: null, visibleStart: 0, visibleEnd: 0};
            r4 = r5 * r4;
            r3.padBottom = r4;
            return r3;
          case 389:
            r3 = globalThis;
            r4 = H.globalValue("Math");
            r3 = r4.max;
            r4 = Reflect.apply(r3, r4, [r1, r1]);
            r3 = {start: 0, end: null, padTop: 0, padBottom: 0, visibleStart: 0, visibleEnd: null};
            r3.end = r4;
            r3.visibleEnd = r4;
            return r3;
        }
      }
    }, env);
  }

  // F16397 · windowNeedsMove
  function make16397(env) {
    return H.capture(function windowNeedsMove(arg1, arg2) {
      var r0, r1, r2, r3, r4;
      r2 = arg1;
      r1 = arg2;
      r4 = r2.visibleStart;
      r3 = r1.start;
      if (!(r4 < r3)) {
        r2 = r2.visibleEnd;
        r1 = r1.end;
        if (!(r2 > r1)) {
          r0 = false;
          return r0;
        }
        r0 = true;
        return r0;
      }
      r0 = true;
      return r0;
    }, env);
  }

  // F16398 · reconcileDrawerWindow
  function make16398(env) {
    return H.capture(function reconcileDrawerWindow(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7;
      r5 = arg1;
      r4 = arg2;
      r7 = r5.visibleStart;
      r6 = r4.start;
      r2 = r7 < r6;
      r0 = true;
      if (!(r2)) {
        r7 = r5.visibleEnd;
        r6 = r4.end;
        r2 = r7 > r6;
        r0 = false;
        if (r2) {
          r0 = true;
        }
      }
      if (r0) {
        r4 = r5;
      }
      return r4;
    }, env);
  }

  // F16399 · useDrawerWindow
  function make16399(env) {
    return H.capture(function useDrawerWindow(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r12 = env;
            r17 = H.scope(env);
            r5 = arg1;
            r14 = r12[0];
            r6 = r12[1];
            r7 = r6[1];
            r1 = void 0;
            r7 = Reflect.apply(r14, r1, [r7]);
            r7 = r7.c;
            r0 = 18;
            r7 = Reflect.apply(r7, r1, [r0]);
            r11 = r5.count;
            r17[0] = r11;
            r10 = r5.rowHeight;
            r17[1] = r10;
            r9 = r5.topOffset;
            r17[2] = r9;
            r5 = r5.enabled;
            if (!r5) { block = 84; continue; }
            r0 = 0;
            r5 = r11 > r0;
          case 84:
            if (!r5) { block = 93; continue; }
            r0 = 0;
            r5 = r10 > r0;
          case 93:
            r17[3] = r5;
            r8 = r7[0];
            if (!(r8 === r11)) { block = 135; continue; }
            r8 = r7[1];
            if (!(r8 === r5)) { block = 135; continue; }
            r8 = r7[2];
            if (!(r8 === r10)) { block = 135; continue; }
            r8 = r7[3];
            if (!(r8 === r9)) { block = 135; continue; }
            r15 = r7[4];
            block = 177; continue;
          case 135:
            r8 = make26926(r17);
            r0 = 0;
            r7[r0] = r11;
            r0 = 1;
            r7[r0] = r5;
            r0 = 2;
            r7[r0] = r10;
            r0 = 3;
            r7[r0] = r9;
            r0 = 4;
            r7[r0] = r8;
            r15 = r8;
          case 177:
            r13 = r12[2];
            r8 = r13.useState;
            r8 = Reflect.apply(r8, r1, [r15]);
            r18 = r8;
            r15 = H.begin(r18);
            r8 = r18;
            step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
            r8 = r15;
            r2 = r8 === r1;
            r8 = void 0;
            if (r2) { block = 219; continue; }
            r8 = r16;
          case 219:
            r16 = void 0;
            if (r2) { block = 249; continue; }
            step = H.next(r15); if (step) { r18 = step.value; } else { r15 = r18 = void 0; };
            r19 = r15;
            r3 = r19 === r1;
            r16 = void 0;
            r2 = r3;
            if (r3) { block = 249; continue; }
            r16 = r18;
            r2 = r3;
          case 249:
            r17[4] = r16;
            if (r2) { block = 259; continue; }
            H.close(r15, false);
          case 259:
            r15 = r13.useRef;
            r15 = Reflect.apply(r15, r1, [r8]);
            r17[5] = r15;
            r15 = r7[5];
            if (!(r15 === r11)) { block = 315; continue; }
            r15 = r7[6];
            if (!(r15 === r5)) { block = 315; continue; }
            r15 = r7[7];
            if (!(r15 === r10)) { block = 315; continue; }
            r15 = r7[8];
            if (!(r15 === r9)) { block = 315; continue; }
            r16 = r7[9];
            r15 = r7[10];
            block = 388; continue;
          case 315:
            r17 = make26927(r17);
            r18 = [];
            r18[0] = r11;
            r18[1] = r5;
            r18[2] = r10;
            r18[3] = r9;
            r0 = 5;
            r7[r0] = r11;
            r0 = 6;
            r7[r0] = r5;
            r0 = 7;
            r7[r0] = r10;
            r0 = 8;
            r7[r0] = r9;
            r0 = 9;
            r7[r0] = r17;
            r0 = 10;
            r7[r0] = r18;
            r15 = r18;
            r16 = r17;
          case 388:
            r13 = r13.useEffect;
            r13 = Reflect.apply(r13, r1, [r16, r15]);
            if (r5) { block = 474; continue; }
            r5 = r7[11];
            if (!(r5 === r11)) { block = 416; continue; }
            r5 = r7[12];
            block = 472; continue;
          case 416:
            r13 = globalThis;
            r15 = H.globalValue("Math");
            r13 = r15.max;
            r0 = 0;
            r15 = Reflect.apply(r13, r15, [r0, r11]);
            r13 = {start: 0, end: null, padTop: 0, padBottom: 0, visibleStart: 0, visibleEnd: null};
            r13.end = r15;
            r13.visibleEnd = r15;
            r0 = 11;
            r7[r0] = r11;
            r0 = 12;
            r7[r0] = r13;
            r5 = r13;
          case 472:
            return r5;
          case 474:
            r5 = r7[13];
            if (!(r5 === r11)) { block = 515; continue; }
            r5 = r7[14];
            if (!(r5 === r10)) { block = 515; continue; }
            r5 = r7[15];
            if (!(r5 === r9)) { block = 515; continue; }
            r5 = r7[16];
            if (!(r5 === r8)) { block = 515; continue; }
            r5 = r7[17];
            block = 661; continue;
          case 515:
            r13 = r12[4];
            r12 = r6[2];
            r12 = Reflect.apply(r14, r1, [r12]);
            r12 = r12.drawerScrollY;
            r21 = Reflect.apply(r12, r1, []);
            r6 = r6[2];
            r6 = Reflect.apply(r14, r1, [r6]);
            r6 = r6.drawerViewportHeight;
            r20 = Reflect.apply(r6, r1, []);
            r25 = void 0;
            r24 = r11;
            r23 = r10;
            r22 = r9;
            r12 = Reflect.apply(r13, r25, [r24, r23, r22, r21, r20]);
            r13 = r12.visibleStart;
            r6 = r8.start;
            r3 = r13 < r6;
            r1 = true;
            if (r3) { block = 614; continue; }
            r13 = r12.visibleEnd;
            r6 = r8.end;
            r3 = r13 > r6;
            r1 = false;
            if (!r3) { block = 614; continue; }
            r1 = true;
          case 614:
            r6 = r8;
            if (!r1) { block = 623; continue; }
            r6 = r12;
          case 623:
            r0 = 13;
            r7[r0] = r11;
            r0 = 14;
            r7[r0] = r10;
            r0 = 15;
            r7[r0] = r9;
            r0 = 16;
            r7[r0] = r8;
            r0 = 17;
            r7[r0] = r6;
            r5 = r6;
          case 661:
            return r5;
        }
      }
    }, env);
  }

  // F26926 · t0
  function make26926(env) {
    return H.capture(function t0() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r4 = env;
      r2 = r4[3];
      if (!(r2)) {
        r5 = r4[0];
        r2 = globalThis;
        r3 = H.globalValue("Math");
        r2 = r3.max;
        r0 = 0;
        r3 = Reflect.apply(r2, r3, [r0, r5]);
        r2 = {start: 0, end: null, padTop: 0, padBottom: 0, visibleStart: 0, visibleEnd: null};
        r2.end = r3;
        r2.visibleEnd = r3;
      } else {
        r3 = env.p;
        r8 = r3[4];
        r7 = r4[0];
        r13 = r4[1];
        r12 = r4[2];
        r9 = r3[0];
        r3 = r3[1];
        r4 = r3[2];
        r1 = void 0;
        r4 = Reflect.apply(r9, r1, [r4]);
        r4 = r4.drawerScrollY;
        r11 = Reflect.apply(r4, r1, []);
        r3 = r3[2];
        r3 = Reflect.apply(r9, r1, [r3]);
        r3 = r3.drawerViewportHeight;
        r10 = Reflect.apply(r3, r1, []);
        r15 = void 0;
        r14 = r7;
        r2 = Reflect.apply(r8, r15, [r14, r13, r12, r11, r10]);
      }
      return r2;
    }, env);
  }

  // F26927 · t1
  function make26927(env) {
    return H.capture(function t1() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r2 = env;
      r3 = r2[3];
      if (!(r3)) {
        r3 = H.scope(env);
        r6 = r2[0];
        r4 = globalThis;
        r5 = H.globalValue("Math");
        r4 = r5.max;
        r0 = 0;
        r4 = Reflect.apply(r4, r5, [r0, r6]);
        r5 = {start: 0, end: null, padTop: 0, padBottom: 0, visibleStart: 0, visibleEnd: null};
        r5.end = r4;
        r5.visibleEnd = r4;
        r3[0] = r5;
        r4 = r2[5];
        r4.current = r5;
        r4 = r2[4];
        r1 = void 0;
        r3 = make33960(r3);
        r3 = Reflect.apply(r4, r1, [r3]);
        return r1;
      }
      r3 = env.p;
      r10 = r3[4];
      r9 = r2[0];
      r14 = r2[1];
      r13 = r2[2];
      r4 = r3[0];
      r3 = r3[1];
      r5 = r3[2];
      r1 = void 0;
      r5 = Reflect.apply(r4, r1, [r5]);
      r5 = r5.drawerScrollY;
      r12 = Reflect.apply(r5, r1, []);
      r5 = r3[2];
      r5 = Reflect.apply(r4, r1, [r5]);
      r5 = r5.drawerViewportHeight;
      r11 = Reflect.apply(r5, r1, []);
      r16 = void 0;
      r15 = r9;
      r6 = Reflect.apply(r10, r16, [r15, r14, r13, r12, r11]);
      r5 = r2[5];
      r5.current = r6;
      r5 = r2[4];
      r5 = Reflect.apply(r5, r1, [r6]);
      r3 = r3[2];
      r3 = Reflect.apply(r4, r1, [r3]);
      r3 = r3.subscribeDrawerScroll;
      r2 = make33961(r2);
      r2 = Reflect.apply(r3, r1, [r2]);
      return r2;
    }, env);
  }

  // F33960
  function make33960(env) {
    return H.capture(function fn33960(arg1) {
      var r0, r1, r2, r3, r4;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r1 = arg1;
            r3 = r1.start;
            r0 = 0;
            if (!(r3 === r0)) { block = 35; continue; }
            r4 = r1.end;
            r3 = r2[0];
            r3 = r3.end;
            if (r4 === r3) { block = 39; continue; }
          case 35:
            r1 = r2[0];
          case 39:
            return r1;
        }
      }
    }, env);
  }

  // F33961
  function make33961(env) {
    return H.capture(function fn33961() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      r5 = env;
      r6 = env.p;
      r11 = r6[4];
      r10 = r5[0];
      r16 = r5[1];
      r15 = r5[2];
      r12 = r6[0];
      r6 = r6[1];
      r7 = r6[2];
      r1 = void 0;
      r7 = Reflect.apply(r12, r1, [r7]);
      r7 = r7.drawerScrollY;
      r14 = Reflect.apply(r7, r1, []);
      r6 = r6[2];
      r6 = Reflect.apply(r12, r1, [r6]);
      r6 = r6.drawerViewportHeight;
      r13 = Reflect.apply(r6, r1, []);
      r18 = void 0;
      r17 = r10;
      r6 = Reflect.apply(r11, r18, [r17, r16, r15, r14, r13]);
      r7 = r5[5];
      r8 = r7.current;
      r10 = r6.visibleStart;
      r9 = r8.start;
      r3 = r10 < r9;
      r0 = true;
      if (!(r3)) {
        r9 = r6.visibleEnd;
        r8 = r8.end;
        r3 = r9 > r8;
        r0 = false;
        if (r3) {
          r0 = true;
        }
      }
      if (!(r0)) {
        return r1;
      }
      r7.current = r6;
      r5 = r5[4];
      r5 = Reflect.apply(r5, r1, [r6]);
      return r1;
    }, env);
  }

  return make2362(void 0);
};
