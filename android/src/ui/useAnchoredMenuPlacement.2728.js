// Metro 2728 · useAnchoredMenuPlacement
module.exports = function(H) {
  // F2729
  function make2729(env) {
    return H.capture(function module2728(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useAnchoredMenuPlacement = make18129(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      scope[3] = imported2;
      return void 0;
    }, env);
  }

  // F18129 · useAnchoredMenuPlacement
  function make18129(env) {
    return H.capture(function useAnchoredMenuPlacement(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r5 = H.scope(env);
            r16 = arg1;
            r5[0] = r16;
            r12 = arg2;
            r5[1] = r12;
            r9 = r6[0];
            r8 = r6[1];
            r7 = r8[2];
            r2 = void 0;
            r7 = Reflect.apply(r9, r2, [r7]);
            r7 = r7.c;
            r0 = 23;
            r7 = Reflect.apply(r7, r2, [r0]);
            r8 = r8[3];
            r8 = Reflect.apply(r9, r2, [r8]);
            r8 = r8.useWindowSize;
            r8 = Reflect.apply(r8, r2, []);
            r15 = r8.width;
            r17 = r8.height;
            r9 = r6[2];
            r6 = r9.useRef;
            r4 = null;
            r11 = Reflect.apply(r6, r2, [r4]);
            r5[2] = r11;
            r6 = r9.useState;
            r8 = Reflect.apply(r6, r2, [r4]);
            r13 = r8;
            r6 = H.begin(r13);
            r8 = r13;
            step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
            r8 = r6;
            r1 = r8 === r2;
            r8 = void 0;
            if (r1) { block = 139; continue; }
            r8 = r10;
          case 139:
            r10 = void 0;
            if (r1) { block = 169; continue; }
            step = H.next(r6); if (step) { r13 = step.value; } else { r6 = r13 = void 0; };
            r14 = r6;
            r3 = r14 === r2;
            r10 = void 0;
            r1 = r3;
            if (r3) { block = 169; continue; }
            r10 = r13;
            r1 = r3;
          case 169:
            r5[3] = r10;
            if (r1) { block = 179; continue; }
            H.close(r6, false);
          case 179:
            r6 = r9.useState;
            r10 = Reflect.apply(r6, r2, [r4]);
            r14 = r10;
            r6 = H.begin(r14);
            r10 = r14;
            step = H.next(r6); if (step) { r13 = step.value; } else { r6 = r13 = void 0; };
            r10 = r6;
            r1 = r10 === r2;
            r10 = void 0;
            if (r1) { block = 217; continue; }
            r10 = r13;
          case 217:
            r13 = void 0;
            if (r1) { block = 247; continue; }
            step = H.next(r6); if (step) { r14 = step.value; } else { r6 = r14 = void 0; };
            r18 = r6;
            r3 = r18 === r2;
            r13 = void 0;
            r1 = r3;
            if (r3) { block = 247; continue; }
            r13 = r14;
            r1 = r3;
          case 247:
            r5[4] = r13;
            if (r1) { block = 257; continue; }
            H.close(r6, false);
          case 257:
            r6 = r9.useRef;
            r6 = Reflect.apply(r6, r2, [r4]);
            r5[5] = r6;
            r6 = r9.useRef;
            r1 = false;
            r6 = Reflect.apply(r6, r2, [r1]);
            r5[6] = r6;
            r6 = r9.useRef;
            r6 = Reflect.apply(r6, r2, [r4]);
            r5[7] = r6;
            r6 = r7[0];
            if (!(r6 === r16)) { block = 323; continue; }
            r6 = r7[1];
            if (!(r6 === r12)) { block = 323; continue; }
            r13 = r7[2];
            block = 351; continue;
          case 323:
            r6 = make28695(r5);
            r0 = 0;
            r7[r0] = r16;
            r0 = 1;
            r7[r0] = r12;
            r0 = 2;
            r7[r0] = r6;
            r13 = r6;
          case 351:
            r5[8] = r13;
            r6 = r7[3];
            if (!(r6 === r13)) { block = 369; continue; }
            r6 = r7[4];
            block = 391; continue;
          case 369:
            r12 = make28696(r5);
            r0 = 3;
            r7[r0] = r13;
            r0 = 4;
            r7[r0] = r12;
            r6 = r12;
          case 391:
            r5[9] = r6;
            r12 = r7[5];
            if (!(r12 === r16)) { block = 417; continue; }
            r12 = r7[6];
            if (!(r12 === r6)) { block = 417; continue; }
            r14 = r7[7];
            block = 446; continue;
          case 417:
            r12 = make28697(r5);
            r0 = 5;
            r7[r0] = r16;
            r0 = 6;
            r7[r0] = r6;
            r0 = 7;
            r7[r0] = r12;
            r14 = r12;
          case 446:
            r12 = r7[8];
            if (!(r12 === r16)) { block = 484; continue; }
            r12 = r7[9];
            if (!(r12 === r6)) { block = 484; continue; }
            r12 = r7[10];
            if (!(r12 === r17)) { block = 484; continue; }
            r12 = r7[11];
            if (!(r12 === r15)) { block = 484; continue; }
            r13 = r7[12];
            block = 542; continue;
          case 484:
            r12 = [];
            r12[0] = r16;
            r12[1] = r6;
            r12[2] = r15;
            r12[3] = r17;
            r0 = 8;
            r7[r0] = r16;
            r0 = 9;
            r7[r0] = r6;
            r0 = 10;
            r7[r0] = r17;
            r0 = 11;
            r7[r0] = r15;
            r0 = 12;
            r7[r0] = r12;
            r13 = r12;
          case 542:
            r12 = r9.useLayoutEffect;
            r12 = Reflect.apply(r12, r2, [r14, r13]);
            r12 = r7[13];
            if (!(r12 === r16)) { block = 580; continue; }
            r12 = r7[14];
            if (!(r12 === r6)) { block = 580; continue; }
            r13 = r7[15];
            r12 = r7[16];
            block = 631; continue;
          case 580:
            r14 = make28698(r5);
            r15 = [];
            r15[0] = r16;
            r15[1] = r6;
            r0 = 13;
            r7[r0] = r16;
            r0 = 14;
            r7[r0] = r6;
            r0 = 15;
            r7[r0] = r14;
            r0 = 16;
            r7[r0] = r15;
            r12 = r15;
            r13 = r14;
          case 631:
            r9 = r9.useEffect;
            r9 = Reflect.apply(r9, r2, [r13, r12]);
            r9 = r7[17];
            if (!(r9 === r6)) { block = 656; continue; }
            r9 = r7[18];
            block = 678; continue;
          case 656:
            r5 = make28699(r5);
            r0 = 17;
            r7[r0] = r6;
            r0 = 18;
            r7[r0] = r5;
            r9 = r5;
          case 678:
            r5 = r7[19];
            if (!(r5 === r10)) { block = 708; continue; }
            r5 = r7[20];
            if (!(r5 === r9)) { block = 708; continue; }
            r5 = r7[21];
            if (!(r5 === r8)) { block = 708; continue; }
            r5 = r7[22];
            block = 765; continue;
          case 708:
            r6 = {layerRef: null, onLayerLayout: null, rects: null, attach: null};
            r6.layerRef = r11;
            r6.onLayerLayout = r9;
            r6.rects = r8;
            r6.attach = r10;
            r0 = 19;
            r7[r0] = r10;
            r0 = 20;
            r7[r0] = r9;
            r0 = 21;
            r7[r0] = r8;
            r0 = 22;
            r7[r0] = r6;
            r5 = r6;
          case 765:
            return r5;
        }
      }
    }, env);
  }

  // F28695 · t0
  function make28695(env) {
    return H.capture(function t0() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[0];
      r0 = void 0;
      if (!(r3)) {
        return r0;
      }
      r2 = r3.measure;
      r1 = make34948(r1);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r0;
    }, env);
  }

  // F28696 · t1
  function make28696(env) {
    return H.capture(function t1() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = r1[7];
      r3 = r2.current;
      r0 = null;
      if (!(r3 === r0)) {
        r3 = globalThis;
        r4 = H.globalValue("cancelAnimationFrame");
        r3 = r2.current;
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
      }
      r3 = globalThis;
      r3 = H.globalValue("requestAnimationFrame");
      r0 = void 0;
      r1 = make34949(r1);
      r1 = Reflect.apply(r3, r0, [r1]);
      r2.current = r1;
      return r0;
    }, env);
  }

  // F28697 · t2
  function make28697(env) {
    return H.capture(function t2() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r3 = r2[6];
      r0 = true;
      r3.current = r0;
      r3 = r2[3];
      r1 = null;
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, [r1]);
      r3 = r2[4];
      r3 = Reflect.apply(r3, r0, [r1]);
      r3 = r2[0];
      if (r3) {
        r3 = r2[9];
        r3 = Reflect.apply(r3, r0, []);
      }
      r2 = make34950(r2);
      return r2;
    }, env);
  }

  // F28698 · t4
  function make28698(env) {
    return H.capture(function t4() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = env;
      r1 = r3[0];
      if (!(r1)) {
        r0 = void 0;
        return r0;
      }
      r1 = H.scope(null);
      r2 = env.p;
      r4 = r2[3];
      r7 = r4.Keyboard;
      r6 = r7.addListener;
      r3 = r3[9];
      r5 = "keyboardDidShow";
      r5 = Reflect.apply(r6, r7, [r5, r3]);
      r1[0] = r5;
      r7 = r4.Keyboard;
      r6 = r7.addListener;
      r5 = "keyboardDidHide";
      r5 = Reflect.apply(r6, r7, [r5, r3]);
      r1[1] = r5;
      r6 = r4.Keyboard;
      r5 = r6.addListener;
      r4 = "keyboardDidChangeFrame";
      r4 = Reflect.apply(r5, r6, [r4, r3]);
      r1[2] = r4;
      r4 = r2[0];
      r2 = r2[1];
      r5 = r2[4];
      r0 = void 0;
      r5 = Reflect.apply(r4, r0, [r5]);
      r5 = r5.subscribeKeyboardDockSettled;
      r5 = Reflect.apply(r5, r0, [r3]);
      r1[3] = r5;
      r2 = r2[5];
      r2 = Reflect.apply(r4, r0, [r2]);
      r2 = r2.subscribeAnchorLayoutLift;
      r2 = Reflect.apply(r2, r0, [r3]);
      r1[4] = r2;
      r1 = make34951(r1);
      return r1;
    }, env);
  }

  // F28699 · t6
  function make28699(env) {
    return H.capture(function t6(arg1) {
      const get_nativeEvent = arg1.nativeEvent;
      const get_layout = get_nativeEvent.layout;
      const get_width = get_layout.width;
      const get_height = get_layout.height;
      const value = env[5];
      const value2 = {width: null, height: null};
      value2.width = get_width;
      value2.height = get_height;
      value.current = value2;
      const value3 = env[9];
      value3();
      return void 0;
    }, env);
  }

  // F34948
  function make34948(env) {
    return H.capture(function fn34948(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = H.scope(env);
      r2 = arg1;
      r1[0] = r2;
      r2 = env;
      r2 = r2[2];
      r3 = r2.current;
      r0 = null;
      if (!(r3 == r0)) {
        r2 = r3.measureInWindow;
        r1 = make37795(r1);
        r1 = Reflect.apply(r2, r3, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F34949
  function make34949(env) {
    return H.capture(function fn34949() {
      const value = env[7];
      value.current = null;
      const value2 = env[8];
      value2();
      return void 0;
    }, env);
  }

  // F34950
  function make34950(env) {
    return H.capture(function fn34950() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = r1[6];
      r0 = false;
      r2.current = r0;
      r1 = r1[7];
      r2 = r1.current;
      r0 = null;
      if (!(r2 === r0)) {
        r2 = globalThis;
        r2 = H.globalValue("cancelAnimationFrame");
        r1 = r1.current;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F34951
  function make34951(env) {
    return H.capture(function fn34951() {
      const value = env[0];
      const get_remove = value.remove;
      Reflect.apply(get_remove, value, []);
      const value2 = env[1];
      const get_remove2 = value2.remove;
      Reflect.apply(get_remove2, value2, []);
      const value3 = env[2];
      const get_remove3 = value3.remove;
      Reflect.apply(get_remove3, value3, []);
      const value4 = env[3];
      value4();
      const value5 = env[4];
      value5();
      return void 0;
    }, env);
  }

  // F37795
  function make37795(env) {
    return H.capture(function fn37795(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r4 = env.p;
      r3 = H.scope(r4);
      r14 = arg1;
      r3[0] = r14;
      r13 = arg2;
      r3[1] = r13;
      r5 = r4[5];
      r5 = r5.current;
      r6 = r4[6];
      r6 = r6.current;
      if (r6) {
        if (r5) {
          r9 = arg3;
          r0 = 0;
          if (!(r9 <= r0)) {
            r7 = arg4;
            if (!(r7 <= r0)) {
              r8 = env;
              r6 = r5.width;
              r12 = r9 / r6;
              r3[2] = r12;
              r6 = r5.height;
              r10 = r7 / r6;
              r3[3] = r10;
              r6 = make38695(r3);
              r3[4] = r6;
              r7 = {x: 0, y: 0};
              r16 = r7;
              r15 = r5;
              r5 = H.spread(r16, r15);
              r6 = r4[3];
              r5 = {anchor: null, layer: null};
              r9 = r8[0];
              r8 = {x: null, y: null, width: null, height: null};
              r11 = r9.x;
              r11 = r11 - r14;
              r11 = r11 / r12;
              r8.x = r11;
              r11 = r9.y;
              r11 = r11 - r13;
              r11 = r11 / r10;
              r8.y = r11;
              r11 = r9.width;
              r11 = r11 / r12;
              r8.width = r11;
              r9 = r9.height;
              r9 = r9 / r10;
              r8.height = r9;
              r5.anchor = r8;
              r5.layer = r7;
              r1 = void 0;
              r5 = Reflect.apply(r6, r1, [r5]);
              r5 = r4[1];
              if (!(r5)) {
                r4 = r4[4];
                r2 = null;
                r4 = Reflect.apply(r4, r1, [r2]);
                return r1;
              }
              r4 = r5.measure;
              r3 = make38696(r3);
              r3 = Reflect.apply(r4, r5, [r3]);
              return r1;
            }
          }
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F38695 · toLayer
  function make38695(env) {
    return H.capture(function toLayer(arg1) {
    }, env);
  }

  // F38696
  function make38696(env) {
    return H.capture(function fn38696(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env.p;
      r2 = r1[6];
      r2 = r2.current;
      if (r2) {
        r4 = env;
        r2 = r1[4];
        r1 = r4[4];
        if (!(typeof r1 === "function")) {
          r8 = "Trying to call a non-function";
          r1 = H.invalid(r8);
        }
        r3 = arg1;
        r1 = {x: null, y: null, width: null, height: null};
        r6 = r3.x;
        r5 = r4[0];
        r5 = r6 - r5;
        r6 = r4[2];
        r5 = r5 / r6;
        r1.x = r5;
        r7 = r3.y;
        r5 = r4[1];
        r5 = r7 - r5;
        r4 = r4[3];
        r5 = r5 / r4;
        r1.y = r5;
        r5 = r3.width;
        r5 = r5 / r6;
        r1.width = r5;
        r3 = r3.height;
        r3 = r3 / r4;
        r1.height = r3;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make2729(void 0);
};
