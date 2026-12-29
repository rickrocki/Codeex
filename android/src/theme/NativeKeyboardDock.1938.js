// Metro 1938 · NativeKeyboardDock
module.exports = function(H) {
  // F1939
  function make1939(env) {
    return H.capture(function module1938(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make13654(scope);
      exports.useKeyboardDockMeasureOffset = make13653(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[3] = imported3;
      const value6 = dependencies[0];
      const imported4 = metroRequire(value6);
      const get_default2 = imported4.default;
      const value7 = dependencies[3];
      const imported5 = metroRequire(value7);
      const value8 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[4] = value8;
      const value9 = dependencies[4];
      const imported6 = metroRequire(value9);
      scope[5] = imported6;
      imported3.Platform;
      scope[6] = 8;
      scope[7] = 600;
      scope[8] = 3;
      scope[9] = 300;
      const fn_NO_MEASURE_OFFSET = make13655(void 0);
      scope[10] = fn_NO_MEASURE_OFFSET;
      const get_createContext = value4.createContext;
      const value10 = get_createContext(fn_NO_MEASURE_OFFSET);
      scope[11] = value10;
      scope[12] = make13656(void 0);
      const value11 = {code: "(function NativeKeyboardDockTsx1(){let[coveredShared]=this.__closure;return coveredShared?coveredShared.value:null;})"};
      scope[13] = value11;
      const value12 = {code: "(function NativeKeyboardDockTsx2(next_0,previous){let[runOnJS,pushCovered]=this.__closure;if(next_0===null||next_0===previous)return;runOnJS(pushCovered)(next_0);})"};
      scope[14] = value12;
      return void 0;
    }, env);
  }

  // F13653 · useKeyboardDockMeasureOffset
  function make13653(env) {
    return H.capture(function useKeyboardDockMeasureOffset() {
      const value = env[2];
      const get_useContext = value.useContext;
      const value2 = env[11];
      return get_useContext(value2);
    }, env);
  }

  // F13654 · NativeKeyboardDock
  function make13654(env) {
    return H.capture(function NativeKeyboardDock(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = H.scope(env);
            r8 = arg1;
            r15 = r8.mode;
            r10[0] = r15;
            r31 = r8.closedInset;
            r10[1] = r31;
            r29 = r8.covered;
            r2 = void 0;
            if (!(r29 === r2)) { block = 39; continue; }
            r29 = 0;
          case 39:
            r10[2] = r29;
            r28 = r8.coveredShared;
            r10[3] = r28;
            r26 = r8.follow;
            if (!(r26 === r2)) { block = 65; continue; }
            r26 = true;
          case 65:
            r10[4] = r26;
            r13 = r8.paused;
            if (!(r13 === r2)) { block = 81; continue; }
            r13 = false;
          case 81:
            r11 = env;
            r10[5] = r13;
            r30 = r8.gap;
            if (!(r30 === r2)) { block = 101; continue; }
            r30 = r11[6];
          case 101:
            r10[6] = r30;
            r19 = r8.style;
            r23 = r8.animatedFallback;
            r16 = r8.pointerEvents;
            r21 = r8.onLayout;
            r10[7] = r21;
            r14 = r8.children;
            r10[8] = r2;
            r10[9] = r2;
            r10[10] = r2;
            r10[11] = r2;
            r10[12] = r2;
            r10[13] = r2;
            r10[14] = r2;
            r10[15] = r2;
            r10[16] = r2;
            r10[17] = r2;
            r10[18] = r2;
            r10[19] = r2;
            r10[20] = r2;
            r10[21] = r2;
            r10[22] = r2;
            r10[23] = r2;
            r12 = r11[2];
            r8 = r12.useRef;
            r5 = null;
            r17 = Reflect.apply(r8, r2, [r5]);
            r10[8] = r17;
            r8 = "anchor";
            r7 = r15 === r8;
            r6 = r7;
            if (!r6) { block = 235; continue; }
            r6 = true;
          case 235:
            r18 = r11[0];
            r8 = r11[1];
            r9 = r8[5];
            r9 = Reflect.apply(r18, r2, [r9]);
            r9 = r9.hasNativeKeyboardDock;
            if (!r9) { block = 263; continue; }
            r9 = true;
          case 263:
            r10[9] = r9;
            r25 = r12.useSyncExternalStore;
            if (r6) { block = 282; continue; }
            r24 = r11[12];
            block = 297; continue;
          case 282:
            r20 = r8[6];
            r20 = Reflect.apply(r18, r2, [r20]);
            r24 = r20.subscribeAnchorLayoutLift;
          case 297:
            r20 = r8[6];
            r20 = Reflect.apply(r18, r2, [r20]);
            r22 = r20.anchorLayoutLiftSnapshot;
            r20 = r8[6];
            r20 = Reflect.apply(r18, r2, [r20]);
            r20 = r20.anchorLayoutLiftSnapshot;
            r20 = Reflect.apply(r25, r2, [r24, r22, r20]);
            r8 = r8[7];
            r8 = Reflect.apply(r18, r2, [r8]);
            r22 = r8.useActionTraceComposer;
            r18 = "";
            if (!r7) { block = 362; continue; }
            r18 = "keyboard-anchor";
          case 362:
            r8 = globalThis;
            r8 = H.globalValue("HermesInternal");
            r24 = r8.concat;
            r8 = "lift=";
            r8 = Reflect.apply(r24, r8, [r20]);
            r27 = Reflect.apply(r22, r2, [r18, r8]);
            r10[10] = r27;
            r18 = r12.useRef;
            r0 = 0;
            r8 = 0;
            if (!r7) { block = 423; continue; }
            if (!r6) { block = 420; continue; }
            r3 = r20 > r0;
            r8 = 0;
            if (r3) { block = 423; continue; }
          case 420:
            r8 = -r31;
          case 423:
            r8 = Reflect.apply(r18, r2, [r8]);
            r8 = r8.current;
            r10[11] = r8;
            r22 = r12.useRef;
            r18 = null;
            if (!r7) { block = 478; continue; }
            r24 = {transform: null};
            r32 = {translateY: null};
            r32.translateY = r8;
            r25 = [];
            r25[0] = r32;
            r24.transform = r25;
            r18 = r24;
          case 478:
            r18 = Reflect.apply(r22, r2, [r18]);
            r18 = r18.current;
            r25 = r12.useCallback;
            r24 = [];
            r24[0] = r28;
            r24[1] = r29;
            r24[2] = r15;
            r22 = make24541(r10);
            r24 = Reflect.apply(r25, r2, [r22, r24]);
            r10[12] = r24;
            r22 = r12.useRef;
            r22 = Reflect.apply(r22, r2, [r5]);
            r10[13] = r22;
            r25 = r12.useMemo;
            r22 = [];
            r22[0] = r15;
            r22[1] = r31;
            r22[2] = r30;
            r22[3] = r29;
            r22[4] = r26;
            r22[5] = r13;
            r13 = make24542(r10);
            r25 = Reflect.apply(r25, r2, [r13, r22]);
            r10[14] = r25;
            r13 = r12.useRef;
            r13 = Reflect.apply(r13, r2, [r25]);
            r10[15] = r13;
            r13.current = r25;
            r13 = r12.useRef;
            r13 = Reflect.apply(r13, r2, [r5]);
            r10[16] = r13;
            r13 = r12.useRef;
            r13 = Reflect.apply(r13, r2, [r5]);
            r10[17] = r13;
            r13 = r12.useRef;
            r13 = Reflect.apply(r13, r2, [r0]);
            r10[18] = r13;
            r26 = r12.useCallback;
            r22 = [];
            r13 = make24543(r10);
            r22 = Reflect.apply(r26, r2, [r13, r22]);
            r10[19] = r22;
            r29 = r12.useCallback;
            r26 = [];
            r26[0] = r22;
            r26[1] = r24;
            r13 = make24544(r10);
            r13 = Reflect.apply(r29, r2, [r13, r26]);
            r10[20] = r13;
            r29 = r12.useCallback;
            r26 = [];
            r26[0] = r13;
            r26[1] = r24;
            r13 = make24545(r10);
            r13 = Reflect.apply(r29, r2, [r13, r26]);
            r10[21] = r13;
            r30 = r12.useEffect;
            r29 = [];
            r29[0] = r13;
            r29[1] = r9;
            r26 = make24546(r10);
            r26 = Reflect.apply(r30, r2, [r26, r29]);
            r26 = r12.useRef;
            r26 = Reflect.apply(r26, r2, [r0]);
            r10[22] = r26;
            r26 = r12.useRef;
            r26 = Reflect.apply(r26, r2, [r20]);
            r10[23] = r26;
            r26.current = r20;
            r29 = r12.useEffect;
            r26 = [];
            r26[0] = r15;
            r15 = make24547(r10);
            r15 = Reflect.apply(r29, r2, [r15, r26]);
            r26 = r12.useCallback;
            r15 = [];
            r15[0] = r8;
            r15[1] = r24;
            r8 = make24548(r10);
            r15 = Reflect.apply(r26, r2, [r8, r15]);
            r29 = r12.useCallback;
            r26 = [];
            r8 = make24549(r10);
            r26 = Reflect.apply(r29, r2, [r8, r26]);
            r8 = r11[4];
            r29 = r8.useAnimatedReaction;
            r31 = r11[13];
            r30 = [];
            r30[0] = r31;
            r30[1] = r28;
            r28 = H.scope(null);
            r28[0] = r2;
            r33 = r30;
            r31 = H.begin(r33);
            r30 = r33;
            step = H.next(r31); if (step) { r32 = step.value; } else { r31 = r32 = void 0; };
            r30 = r31;
            r3 = r30 === r2;
            r30 = void 0;
            if (r3) { block = 934; continue; }
            r30 = r32;
          case 934:
            r32 = void 0;
            if (r3) { block = 964; continue; }
            step = H.next(r31); if (step) { r33 = step.value; } else { r31 = r33 = void 0; };
            r34 = r31;
            r4 = r34 === r2;
            r32 = void 0;
            r3 = r4;
            if (r4) { block = 964; continue; }
            r32 = r33;
            r3 = r4;
          case 964:
            r28[0] = r32;
            if (r3) { block = 974; continue; }
            H.close(r31, false);
          case 974:
            r28 = make32805(r28);
            r31 = [];
            r31[0] = r32;
            r28.__closure = r31;
            r1 = 10054192268617.0;
            r28.__workletHash = r1;
            r28.__initData = r30;
            r31 = r11[14];
            r30 = [];
            r30[0] = r31;
            r31 = r8.runOnJS;
            r30[1] = r31;
            r30[2] = r26;
            r26 = H.scope(null);
            r26[0] = r2;
            r26[1] = r2;
            r34 = r30;
            r31 = H.begin(r34);
            r30 = r34;
            step = H.next(r31); if (step) { r32 = step.value; } else { r31 = r32 = void 0; };
            r30 = r31;
            r3 = r30 === r2;
            r30 = void 0;
            if (r3) { block = 1083; continue; }
            r30 = r32;
          case 1083:
            r33 = void 0;
            if (r3) { block = 1116; continue; }
            r32 = r34;
            step = H.next(r31); if (step) { r32 = step.value; } else { r31 = r32 = void 0; };
            r35 = r31;
            r4 = r35 === r2;
            r33 = void 0;
            r3 = r4;
            if (r4) { block = 1116; continue; }
            r33 = r32;
            r3 = r4;
          case 1116:
            r26[0] = r33;
            r32 = void 0;
            if (r3) { block = 1150; continue; }
            step = H.next(r31); if (step) { r34 = step.value; } else { r31 = r34 = void 0; };
            r35 = r31;
            r4 = r35 === r2;
            r32 = void 0;
            r3 = r4;
            if (r4) { block = 1150; continue; }
            r32 = r34;
            r3 = r4;
          case 1150:
            r26[1] = r32;
            if (r3) { block = 1160; continue; }
            H.close(r31, false);
          case 1160:
            r26 = make32806(r26);
            r31 = [];
            r31[0] = r33;
            r31[1] = r32;
            r26.__closure = r31;
            r1 = 5138962973114.0;
            r26.__workletHash = r1;
            r26.__initData = r30;
            r26 = Reflect.apply(r29, r2, [r28, r26]);
            r28 = r12.useEffect;
            r26 = [];
            r26[0] = r22;
            r22 = make24550(r10);
            r22 = Reflect.apply(r28, r2, [r22, r26]);
            r26 = r12.useCallback;
            r22 = [];
            r22[0] = r21;
            r22[1] = r27;
            r22[2] = r13;
            r22[3] = r9;
            r13 = make24551(r10);
            r13 = Reflect.apply(r26, r2, [r13, r22]);
            r22 = r12.useEffect;
            r12 = [];
            r12[0] = r25;
            r12[1] = r24;
            r12[2] = r9;
            r10 = make24552(r10);
            r10 = Reflect.apply(r22, r2, [r10, r12]);
            r12 = r11[5];
            r10 = r12.jsx;
            if (r9) { block = 1371; continue; }
            r8 = r8.default;
            r9 = r8.View;
            r8 = {style: null, pointerEvents: null, onLayout: null, children: null};
            r22 = [];
            r22[0] = r19;
            r22[1] = r23;
            r8.style = r22;
            r8.pointerEvents = r16;
            r8.onLayout = r21;
            r8.children = r14;
            r8 = Reflect.apply(r10, r2, [r9, r8]);
            return r8;
          case 1371:
            r8 = r11[3];
            r9 = r8.View;
            r8 = {ref: null, style: null, pointerEvents: null, onLayout: null, collapsable: false, children: null};
            r8.ref = r17;
            r17 = [];
            r17[0] = r19;
            r17[1] = r18;
            r18 = null;
            if (!r6) { block = 1433; continue; }
            r6 = r20 > r0;
            r18 = null;
            if (!r6) { block = 1433; continue; }
            r19 = {bottom: null};
            r19.bottom = r20;
            r18 = r19;
          case 1433:
            r17[2] = r18;
            r8.style = r17;
            r8.pointerEvents = r16;
            r8.onLayout = r13;
            r13 = r12.jsx;
            r12 = r11[11];
            r12 = r12.Provider;
            if (r7) { block = 1471; continue; }
            r15 = r11[10];
          case 1471:
            r11 = {value: null, children: null};
            r11.value = r15;
            r11.children = r14;
            r11 = Reflect.apply(r13, r2, [r12, r11]);
            r8.children = r11;
            r8 = Reflect.apply(r10, r2, [r9, r8]);
            return r8;
        }
      }
    }, env);
  }

  // F13655 · NO_MEASURE_OFFSET
  function make13655(env) {
    return H.capture(function NO_MEASURE_OFFSET() {
      return 0;
    }, env);
  }

  // F13656 · NO_SUBSCRIPTION
  function make13656(env) {
    return H.capture(function NO_SUBSCRIPTION() {
      return make24553(void 0);
    }, env);
  }

  // F24541
  function make24541(env) {
    return H.capture(function fn24541() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = env.p;
              r3 = r0[0];
              r2 = r0[1];
              r0 = r2[8];
              r6 = void 0;
              r0 = Reflect.apply(r3, r6, [r0]);
              r4 = r0.beginActionWork;
              r0 = "center";
              r5 = Reflect.apply(r4, r6, [r0]);
              handler = 96;
              r4 = r1[3];
              if (r4) { block = 53; continue; }
              r0 = r1[2];
              block = 58; continue;
            case 53:
              handler = 96;
              r0 = r4.value;
            case 58:
              handler = -1;
              r4 = r2[8];
              r4 = Reflect.apply(r3, r6, [r4]);
              r9 = r4.endActionPhase;
              r10 = r1[0];
              r11 = 0;
              r13 = "composer:read-covered";
              r14 = void 0;
              r12 = r5;
              r4 = Reflect.apply(r9, r14, [r13, r12, r11, r10]);
              return r0;
            case 96:
              handler = -1;
              r0 = caught;
              r2 = r2[8];
              r2 = Reflect.apply(r3, r6, [r2]);
              r4 = r2.endActionPhase;
              r10 = r1[0];
              r11 = 0;
              r13 = "composer:read-covered";
              r14 = void 0;
              r12 = r5;
              r1 = Reflect.apply(r4, r14, [r13, r12, r11, r10]);
              throw r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F24542
  function make24542(env) {
    return H.capture(function fn24542() {
      const value = {mode: null, closedInset: null, gap: null, covered: null, follow: null, paused: null};
      const value2 = env[0];
      value.mode = value2;
      const value3 = env[1];
      value.closedInset = value3;
      const value4 = env[6];
      value.gap = value4;
      const value5 = env[2];
      value.covered = value5;
      const value6 = env[4];
      value.follow = value6;
      const value7 = env[5];
      value.paused = value7;
      return value;
    }, env);
  }

  // F24543
  function make24543(env) {
    return H.capture(function fn24543() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = r2[17];
      r4 = r3.current;
      r1 = null;
      if (!(r4 === r1)) {
        r4 = globalThis;
        r5 = H.globalValue("clearTimeout");
        r4 = r3.current;
        r0 = void 0;
        r4 = Reflect.apply(r5, r0, [r4]);
        r3.current = r1;
      }
      r2 = r2[16];
      r3 = r2.current;
      if (!(r3 == r1)) {
        r3 = Reflect.apply(r3, r2, []);
      }
      r2.current = r1;
      r1 = void 0;
      return r1;
    }, env);
  }

  // F24544
  function make24544(env) {
    return H.capture(function fn24544(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r4 = env;
      r10 = H.scope(env);
      r9 = arg1;
      r10[0] = r9;
      r3 = r4[19];
      r1 = void 0;
      r5 = Reflect.apply(r3, r1, []);
      r11 = r4[18];
      r0 = 0;
      r11.current = r0;
      r2 = false;
      r10[1] = r2;
      r12 = r4[16];
      r7 = env.p;
      r8 = r7[0];
      r5 = r7[1];
      r6 = r5[5];
      r6 = Reflect.apply(r8, r1, [r6]);
      r14 = r6.subscribeKeyboardDockSettled;
      r13 = {replay: false};
      r6 = make32800(r10);
      r6 = Reflect.apply(r14, r1, [r6, r13]);
      r12.current = r6;
      r6 = make32801(r10);
      r10[2] = r6;
      r2 = r10[1];
      if (!(r2)) {
        r10 = r4[13];
        r10 = r10.current;
        if (!(!(r10 === r9))) {
          r10 = r11.current;
          r2 = r7[8];
          if (!(r10 >= r2)) {
            r10 = r11.current;
            r0 = 1;
            r10 = r10 + r0;
            r11.current = r10;
            r5 = r5[5];
            r5 = Reflect.apply(r8, r1, [r5]);
            r8 = r5.attachKeyboardDock;
            r5 = {};
            r10 = r4[15];
            r15 = r10.current;
            r16 = r5;
            r10 = H.spread(r16, r15);
            r10 = r4[12];
            r10 = Reflect.apply(r10, r1, []);
            H.own(r5, "covered", r10);
            r5 = Reflect.apply(r8, r1, [r9, r5]);
            r5 = r4[17];
            r4 = globalThis;
            r4 = H.globalValue("setTimeout");
            r2 = r7[7];
            r4 = Reflect.apply(r4, r1, [r6, r2]);
            r5.current = r4;
          } else {
            r3 = Reflect.apply(r3, r1, []);
          }
        }
      }
      return r1;
    }, env);
  }

  // F24545
  function make24545(env) {
    return H.capture(function fn24545() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r4 = r2[8];
      r5 = r4.current;
      r1 = null;
      r3 = null;
      if (r5) {
        r5 = env.p;
        r5 = r5[3];
        r5 = r5.findNodeHandle;
        r4 = r4.current;
        r0 = void 0;
        r3 = Reflect.apply(r5, r0, [r4]);
      }
      if (!(r3)) {
        r0 = void 0;
        return r0;
      }
      r4 = r2[13];
      r5 = r4.current;
      if (!(!(r3 === r5))) {
        r5 = env.p;
        r6 = r5[0];
        r5 = r5[1];
        r5 = r5[5];
        r0 = void 0;
        r5 = Reflect.apply(r6, r0, [r5]);
        r6 = r5.updateKeyboardDock;
        r5 = {};
        r7 = r2[15];
        r8 = r7.current;
        r9 = r5;
        r7 = H.spread(r9, r8);
        r7 = r2[12];
        r7 = Reflect.apply(r7, r0, []);
        H.own(r5, "covered", r7);
        r5 = Reflect.apply(r6, r0, [r3, r5]);
        return r0;
      }
      r5 = r4.current;
      if (!(r5 == r1)) {
        r5 = env.p;
        r6 = r5[0];
        r5 = r5[1];
        r5 = r5[5];
        r1 = void 0;
        r5 = Reflect.apply(r6, r1, [r5]);
        r6 = r5.detachKeyboardDock;
        r5 = r4.current;
        r5 = Reflect.apply(r6, r1, [r5]);
      }
      r4.current = r3;
      r2 = r2[20];
      r1 = void 0;
      r2 = Reflect.apply(r2, r1, [r3]);
      return r1;
    }, env);
  }

  // F24546
  function make24546(env) {
    return H.capture(function fn24546() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r2 = r2[9];
      if (!(r2)) {
        r1 = void 0;
        return r1;
      }
      r2 = H.scope(env);
      r1 = false;
      r2[0] = r1;
      r1 = null;
      r2[1] = r1;
      r4 = make32802(r2);
      r2[2] = r4;
      r3 = globalThis;
      r3 = H.globalValue("setTimeout");
      r0 = 0;
      r1 = void 0;
      r3 = Reflect.apply(r3, r1, [r4, r0]);
      r2[1] = r3;
      r2 = make32803(r2);
      return r2;
    }, env);
  }

  // F24547
  function make24547(env) {
    return H.capture(function fn24547() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env.p;
      r3 = r1[0];
      r2 = r1[1];
      r1 = r2[5];
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r1]);
      r1 = r1.hasNativeKeyboardDock;
      if (r1) {
        r1 = env;
        r5 = r1[0];
        r4 = "anchor";
        if (!(!(r5 === r4))) {
          r2 = r2[5];
          r2 = Reflect.apply(r3, r0, [r2]);
          r2 = r2.subscribeKeyboardDockSettled;
          r1 = make32804(r1);
          r1 = Reflect.apply(r2, r0, [r1]);
          return r1;
        }
      }
      return r0;
    }, env);
  }

  // F24548
  function make24548(env) {
    return H.capture(function fn24548() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r11 = env.p;
      r4 = r11[0];
      r3 = r11[1];
      r3 = r3[5];
      r1 = void 0;
      r3 = Reflect.apply(r4, r1, [r3]);
      r3 = r3.hasNativeKeyboardDock;
      if (r3) {
        r3 = env;
        r4 = r3[15];
        r5 = r4.current;
        r6 = r5.mode;
        r5 = "anchor";
        if (!(!(r6 === r5))) {
          r5 = r4.current;
          r4 = r5.paused;
          if (!(r4)) {
            r4 = r3[23];
            r6 = r4.current;
            r4 = globalThis;
            r9 = H.globalValue("Math");
            r8 = r9.max;
            r7 = r5.closedInset;
            r4 = r3[22];
            r10 = r4.current;
            r4 = r5.gap;
            r2 = null;
            if (!(!(r4 == r2))) {
              r4 = r11[6];
            }
            r10 = r10 + r4;
            r4 = r3[12];
            r4 = Reflect.apply(r4, r1, []);
            r4 = r10 - r4;
            r4 = Reflect.apply(r8, r9, [r7, r4]);
            r4 = r6 - r4;
          } else {
            r5 = r5.closedInset;
            r4 = -r5;
          }
          r3 = r3[11];
          r3 = r4 - r3;
          return r3;
        }
      }
      r0 = 0;
      return r0;
    }, env);
  }

  // F24549
  function make24549(env) {
    return H.capture(function fn24549(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = env;
      r1 = r5[13];
      r3 = r1.current;
      r0 = null;
      if (!(r3 == r0)) {
        r4 = arg1;
        r1 = env.p;
        r2 = r1[0];
        r1 = r1[1];
        r1 = r1[5];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
        r2 = r1.updateKeyboardDock;
        r1 = {};
        r5 = r5[15];
        r6 = r5.current;
        r7 = r1;
        r5 = H.spread(r7, r6);
        H.own(r1, "covered", r4);
        r1 = Reflect.apply(r2, r0, [r3, r1]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F24550
  function make24550(env) {
    return H.capture(function fn24550() {
      return make32807(env);
    }, env);
  }

  // F24551
  function make24551(env) {
    return H.capture(function fn24551(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r3 = arg1;
      r6 = r2[10];
      r4 = r3.nativeEvent;
      r4 = r4.layout;
      r5 = r4.width;
      r4 = r3.nativeEvent;
      r4 = r4.layout;
      r4 = r4.height;
      r0 = void 0;
      r4 = Reflect.apply(r6, r0, [r5, r4]);
      r4 = r2[9];
      if (r4) {
        r4 = r2[21];
        r4 = Reflect.apply(r4, r0, []);
      }
      r2 = r2[7];
      r1 = null;
      if (!(r2 == r1)) {
        r2 = Reflect.apply(r2, r0, [r3]);
      }
      return r0;
    }, env);
  }

  // F24552
  function make24552(env) {
    return H.capture(function fn24552() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = env;
      r1 = r4[9];
      if (!(r1)) {
        r0 = void 0;
        return r0;
      }
      r1 = r4[13];
      r3 = r1.current;
      r0 = null;
      if (!(r3 == r0)) {
        r1 = env.p;
        r2 = r1[0];
        r1 = r1[1];
        r1 = r1[5];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
        r2 = r1.updateKeyboardDock;
        r1 = {};
        r6 = r4[14];
        r7 = r1;
        r5 = H.spread(r7, r6);
        r4 = r4[12];
        r4 = Reflect.apply(r4, r0, []);
        H.own(r1, "covered", r4);
        r1 = Reflect.apply(r2, r0, [r3, r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F24553
  function make24553(env) {
    return H.capture(function fn24553() {
      return void 0;
    }, env);
  }

  // F32800
  function make32800(env) {
    return H.capture(function fn32800() {
      env[1] = true;
      const get_p = env.p;
      const value = get_p[19];
      value();
      return void 0;
    }, env);
  }

  // F32801 · attempt
  function make32801(env) {
    return H.capture(function attempt() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = env;
      r1 = r4[1];
      if (!(r1)) {
        r3 = env.p;
        r5 = r3[13];
        r5 = r5.current;
        r8 = r4[0];
        if (!(!(r5 === r8))) {
          r6 = r3[18];
          r5 = r6.current;
          r7 = env.p.p;
          r1 = r7[8];
          if (!(r5 >= r1)) {
            r5 = r6.current;
            r0 = 1;
            r5 = r5 + r0;
            r6.current = r5;
            r6 = r7[0];
            r5 = r7[1];
            r5 = r5[5];
            r1 = void 0;
            r5 = Reflect.apply(r6, r1, [r5]);
            r6 = r5.attachKeyboardDock;
            r5 = {};
            r9 = r3[15];
            r10 = r9.current;
            r11 = r5;
            r9 = H.spread(r11, r10);
            r9 = r3[12];
            r9 = Reflect.apply(r9, r1, []);
            H.own(r5, "covered", r9);
            r5 = Reflect.apply(r6, r1, [r8, r5]);
            r5 = r3[17];
            r6 = globalThis;
            r6 = H.globalValue("setTimeout");
            r4 = r4[2];
            r2 = r7[7];
            r4 = Reflect.apply(r6, r1, [r4, r2]);
            r5.current = r4;
            return r1;
          }
          r3 = r3[19];
          r1 = void 0;
          r3 = Reflect.apply(r3, r1, []);
          return r1;
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F32802 · findAndAttach
  function make32802(env) {
    return H.capture(function findAndAttach() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r0 = r3[0];
      r1 = void 0;
      if (!(r0)) {
        r2 = env.p;
        r2 = r2[21];
        r2 = Reflect.apply(r2, r1, []);
        r2 = globalThis;
        r4 = H.globalValue("setTimeout");
        r2 = r3[2];
        r5 = env.p.p;
        r0 = r5[9];
        r2 = Reflect.apply(r4, r1, [r2, r0]);
        r3[1] = r2;
        return r1;
      }
      return r1;
    }, env);
  }

  // F32803
  function make32803(env) {
    return H.capture(function fn32803() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r0 = true;
      r1[0] = r0;
      r2 = r1[1];
      r0 = null;
      if (!(r2 === r0)) {
        r2 = globalThis;
        r2 = H.globalValue("clearTimeout");
        r1 = r1[1];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F32804
  function make32804(env) {
    return H.capture(function fn32804(arg1) {
      const value = env[22];
      const get_height = arg1.height;
      value.current = get_height;
      return void 0;
    }, env);
  }

  // F32805 · NativeKeyboardDockTsx1
  function make32805(env) {
    return H.capture(function NativeKeyboardDockTsx1() {
      var r0, r1;
      r0 = env;
      r1 = r0[0];
      r0 = null;
      if (r1) {
        r0 = r1.value;
      }
      return r0;
    }, env);
  }

  // F32806 · NativeKeyboardDockTsx2
  function make32806(env) {
    return H.capture(function NativeKeyboardDockTsx2(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = arg1;
      r0 = null;
      if (!(r2 === r0)) {
        r1 = arg2;
        if (!(r2 === r1)) {
          r1 = env;
          r3 = r1[0];
          r1 = r1[1];
          r0 = void 0;
          r1 = Reflect.apply(r3, r0, [r1]);
          r1 = Reflect.apply(r1, r0, [r2]);
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F32807
  function make32807(env) {
    return H.capture(function fn32807() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[19];
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, []);
      r2 = r2[13];
      r3 = r2.current;
      r1 = null;
      if (!(r3 == r1)) {
        r3 = env.p;
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[5];
        r3 = Reflect.apply(r4, r0, [r3]);
        r4 = r3.detachKeyboardDock;
        r3 = r2.current;
        r3 = Reflect.apply(r4, r0, [r3]);
      }
      r2.current = r1;
      return r0;
    }, env);
  }

  return make1939(void 0);
};
