// Metro 1825 · MeasuredDragList
module.exports = function(H) {
  // F1826
  function make1826(env) {
    return H.capture(function module1825(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.MeasuredDragList = make12688(scope);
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
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      scope[4] = imported4;
      scope[5] = make12689(scope);
      const value7 = [];
      scope[6] = value7;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value8 = {row: null, container: null};
      const value9 = {width: "100%"};
      value8.row = value9;
      const value10 = {position: "relative"};
      value8.container = value10;
      const value11 = Reflect.apply(get_create, get_StyleSheet, [value8]);
      scope[7] = value11;
      return void 0;
    }, env);
  }

  // F12688 · MeasuredDragList
  function make12688(env) {
    return H.capture(function MeasuredDragList(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, step;
      r11 = H.scope(env);
      r7 = arg1;
      r9 = r7.items;
      r34 = r7.keyOf;
      r11[0] = r34;
      r8 = r7.renderRow;
      r11[1] = r8;
      r15 = r7.onCommitOrder;
      r32 = r7.enabled;
      r2 = void 0;
      if (!(!(r32 === r2))) {
        r32 = true;
      }
      r12 = env;
      r8 = r7.onDragActiveChange;
      r11[2] = r8;
      r11[3] = r2;
      r11[4] = r2;
      r11[5] = r2;
      r11[6] = r2;
      r11[7] = r2;
      r11[8] = r2;
      r11[9] = r2;
      r11[10] = r2;
      r11[11] = r2;
      r11[12] = r2;
      r11[13] = r2;
      r11[14] = r2;
      r11[15] = r2;
      r11[16] = r2;
      r11[17] = r2;
      r11[18] = r2;
      r11[19] = r2;
      r11[20] = r2;
      r11[21] = r2;
      r11[22] = r2;
      r11[23] = r2;
      r11[24] = r2;
      r11[25] = r2;
      r11[26] = r2;
      r11[27] = r2;
      r11[28] = r2;
      r11[29] = r2;
      r11[30] = r2;
      r11[31] = r2;
      r11[32] = r2;
      r11[33] = r2;
      r11[34] = r2;
      r11[35] = r2;
      r11[36] = r2;
      r11[37] = r2;
      r11[38] = r2;
      r11[39] = r2;
      r11[40] = r2;
      r11[41] = r2;
      r11[42] = r2;
      r11[43] = r2;
      r11[44] = r2;
      r11[45] = r2;
      r11[46] = r2;
      r11[47] = r2;
      r11[48] = r2;
      r11[49] = r2;
      r14 = r12[0];
      r10 = r12[1];
      r7 = r10[5];
      r7 = Reflect.apply(r14, r2, [r7]);
      r7 = r7.useOrderPreview;
      r7 = Reflect.apply(r7, r2, [r9, r34]);
      r13 = r7.items;
      r18 = r7.previewMove;
      r11[3] = r18;
      r33 = r7.dropPreview;
      r11[4] = r33;
      r7 = r12[2];
      r9 = r7.useState;
      r5 = null;
      r16 = Reflect.apply(r9, r2, [r5]);
      r17 = r16;
      r9 = H.begin(r17);
      r16 = r17;
      step = H.next(r9); if (step) { r16 = step.value; } else { r9 = r16 = void 0; };
      r19 = r9;
      r3 = r19 === r2;
      r19 = void 0;
      if (!(r3)) {
        r19 = r16;
      }
      r11[5] = r19;
      r16 = void 0;
      if (!(r3)) {
        step = H.next(r9); if (step) { r17 = step.value; } else { r9 = r17 = void 0; };
        r20 = r9;
        r4 = r20 === r2;
        r16 = void 0;
        r3 = r4;
        if (!(r4)) {
          r16 = r17;
          r3 = r4;
        }
      }
      r11[6] = r16;
      if (!(r3)) {
        H.close(r9, false);
      }
      r9 = r7.useState;
      r17 = r12[6];
      r16 = Reflect.apply(r9, r2, [r17]);
      r20 = r16;
      r9 = H.begin(r20);
      r16 = r20;
      step = H.next(r9); if (step) { r21 = step.value; } else { r9 = r21 = void 0; };
      r16 = r9;
      r3 = r16 === r2;
      r16 = void 0;
      if (!(r3)) {
        r16 = r21;
      }
      r11[7] = r16;
      r16 = void 0;
      if (!(r3)) {
        step = H.next(r9); if (step) { r20 = step.value; } else { r9 = r20 = void 0; };
        r21 = r9;
        r4 = r21 === r2;
        r16 = void 0;
        r3 = r4;
        if (!(r4)) {
          r16 = r20;
          r3 = r4;
        }
      }
      r11[8] = r16;
      if (!(r3)) {
        H.close(r9, false);
      }
      r9 = r10[6];
      r9 = Reflect.apply(r14, r2, [r9]);
      r9 = r9.useReduceMotionPreference;
      r9 = Reflect.apply(r9, r2, []);
      r3 = false;
      r3 = r9 === r3;
      r11[9] = r3;
      r9 = r10[7];
      r9 = Reflect.apply(r14, r2, [r9]);
      r9 = r9.useTheme;
      r9 = Reflect.apply(r9, r2, []);
      r9 = r9.colors;
      r16 = r9.text;
      r9 = r7.useRef;
      r9 = Reflect.apply(r9, r2, [r3]);
      r11[10] = r9;
      r9.current = r3;
      r9 = r7.useState;
      r17 = Reflect.apply(r9, r2, [r17]);
      r20 = r17;
      r9 = H.begin(r20);
      r17 = r20;
      step = H.next(r9); if (step) { r21 = step.value; } else { r9 = r21 = void 0; };
      r17 = r9;
      r4 = r17 === r2;
      r17 = void 0;
      if (!(r4)) {
        r17 = r21;
      }
      r11[11] = r17;
      r17 = void 0;
      if (!(r4)) {
        step = H.next(r9); if (step) { r20 = step.value; } else { r9 = r20 = void 0; };
        r21 = r9;
        r6 = r21 === r2;
        r17 = void 0;
        r4 = r6;
        if (!(r6)) {
          r17 = r20;
          r4 = r6;
        }
      }
      r11[12] = r17;
      if (!(r4)) {
        H.close(r9, false);
      }
      r17 = r7.useRef;
      r9 = [];
      r9 = Reflect.apply(r17, r2, [r9]);
      r11[13] = r9;
      r17 = r7.useRef;
      r9 = [];
      r9 = Reflect.apply(r17, r2, [r9]);
      r11[14] = r9;
      r17 = r7.useRef;
      r9 = [];
      r9 = Reflect.apply(r17, r2, [r9]);
      r11[15] = r9;
      r9 = r7.useRef;
      r9 = Reflect.apply(r9, r2, [r5]);
      r11[16] = r9;
      r9 = r7.useRef;
      r1 = 0;
      r9 = Reflect.apply(r9, r2, [r1]);
      r11[17] = r9;
      r9 = r7.useRef;
      r0 = -1;
      r9 = Reflect.apply(r9, r2, [r0]);
      r11[18] = r9;
      r9 = r7.useRef;
      r9 = Reflect.apply(r9, r2, [r0]);
      r11[19] = r9;
      r17 = r7.useRef;
      r9 = [];
      r25 = Reflect.apply(r17, r2, [r9]);
      r11[20] = r25;
      r17 = r7.useRef;
      r9 = [];
      r23 = Reflect.apply(r17, r2, [r9]);
      r11[21] = r23;
      r9 = r7.useRef;
      r9 = Reflect.apply(r9, r2, [r5]);
      r11[22] = r9;
      r9 = r7.useRef;
      r9 = Reflect.apply(r9, r2, [r1]);
      r11[23] = r9;
      r9 = r7.useRef;
      r9 = Reflect.apply(r9, r2, [r2]);
      r11[24] = r9;
      r9 = r7.useRef;
      r17 = Reflect.apply(r9, r2, [r13]);
      r11[25] = r17;
      r9 = r7.useRef;
      r9 = Reflect.apply(r9, r2, [r15]);
      r11[26] = r9;
      r17.current = r13;
      r9.current = r15;
      r15 = r7.useRef;
      r9 = [];
      r9 = Reflect.apply(r15, r2, [r9]);
      r11[27] = r9;
      r15 = r7.useRef;
      r9 = [];
      r9 = Reflect.apply(r15, r2, [r9]);
      r11[28] = r9;
      r15 = r7.useRef;
      r9 = [];
      r17 = Reflect.apply(r15, r2, [r9]);
      r11[29] = r17;
      r15 = r7.useRef;
      r9 = [];
      r22 = Reflect.apply(r15, r2, [r9]);
      r11[30] = r22;
      r20 = r7.useCallback;
      r15 = [];
      r9 = make23873(r11);
      r27 = Reflect.apply(r20, r2, [r9, r15]);
      r11[31] = r27;
      r20 = r7.useMemo;
      r15 = [];
      r15[0] = r27;
      r9 = make23874(r11);
      r31 = Reflect.apply(r20, r2, [r9, r15]);
      r15 = r7.useCallback;
      r9 = [];
      r9[0] = r8;
      r8 = make23875(r11);
      r30 = Reflect.apply(r15, r2, [r8, r9]);
      r15 = r7.useCallback;
      r9 = [];
      r8 = make23876(r11);
      r29 = Reflect.apply(r15, r2, [r8, r9]);
      r8 = r7.useRef;
      r8 = Reflect.apply(r8, r2, [r0]);
      r11[32] = r8;
      r8 = r7.useRef;
      r8 = Reflect.apply(r8, r2, [r5]);
      r11[33] = r8;
      r8 = r7.useRef;
      r8 = Reflect.apply(r8, r2, [r5]);
      r11[34] = r8;
      r15 = r7.useCallback;
      r9 = [];
      r8 = make23877(r11);
      r8 = Reflect.apply(r15, r2, [r8, r9]);
      r11[35] = r8;
      r20 = r7.useCallback;
      r15 = [];
      r9 = make23878(r11);
      r24 = Reflect.apply(r20, r2, [r9, r15]);
      r11[36] = r24;
      r20 = r7.useCallback;
      r15 = [];
      r9 = make23879(r11);
      r9 = Reflect.apply(r20, r2, [r9, r15]);
      r11[37] = r9;
      r20 = r7.useCallback;
      r15 = [];
      r15[0] = r9;
      r9 = make23880(r11);
      r15 = Reflect.apply(r20, r2, [r9, r15]);
      r11[38] = r15;
      r21 = r7.useCallback;
      r20 = [];
      r9 = make23881(r11);
      r9 = Reflect.apply(r21, r2, [r9, r20]);
      r11[39] = r9;
      r21 = r7.useCallback;
      r20 = [];
      r20[0] = r9;
      r9 = make23882(r11);
      r9 = Reflect.apply(r21, r2, [r9, r20]);
      r11[40] = r9;
      r21 = r7.useCallback;
      r20 = [];
      r20[0] = r15;
      r20[1] = r9;
      r9 = make23883(r11);
      r9 = Reflect.apply(r21, r2, [r9, r20]);
      r11[41] = r9;
      r21 = r7.useCallback;
      r20 = [];
      r20[0] = r24;
      r20[1] = r9;
      r9 = make23884(r11);
      r28 = Reflect.apply(r21, r2, [r9, r20]);
      r21 = r7.useCallback;
      r20 = [];
      r9 = make23885(r11);
      r9 = Reflect.apply(r21, r2, [r9, r20]);
      r11[42] = r9;
      r21 = r7.useCallback;
      r20 = [];
      r20[0] = r9;
      r20[1] = r15;
      r15 = make23886(r11);
      r20 = Reflect.apply(r21, r2, [r15, r20]);
      r11[43] = r20;
      r24 = r7.useCallback;
      r21 = [];
      r15 = make23887(r11);
      r15 = Reflect.apply(r24, r2, [r15, r21]);
      r11[44] = r15;
      r24 = r7.useCallback;
      r21 = [];
      r21[0] = r15;
      r15 = make23888(r11);
      r15 = Reflect.apply(r24, r2, [r15, r21]);
      r11[45] = r15;
      r26 = r7.useCallback;
      r24 = [];
      r24[0] = r8;
      r24[1] = r20;
      r21 = make23889(r11);
      r26 = Reflect.apply(r26, r2, [r21, r24]);
      r24 = r7.useCallback;
      r21 = [];
      r21[0] = r8;
      r21[1] = r33;
      r21[2] = r18;
      r21[3] = r20;
      r18 = make23890(r11);
      r24 = Reflect.apply(r24, r2, [r18, r21]);
      r18 = r10[11];
      r18 = Reflect.apply(r14, r2, [r18]);
      r21 = r18.useDragSort;
      r18 = {count: null, keys: null, enabled: null, mode: null, onDragActiveChange: null, onDragIndexChange: null, onDragMove: null, onDragEnd: null, onCommit: null};
      r33 = r13.length;
      r18.count = r33;
      r33 = r13.map;
      r33 = Reflect.apply(r33, r13, [r34]);
      r18.keys = r33;
      r18.enabled = r32;
      r18.mode = r31;
      r18.onDragActiveChange = r30;
      r18.onDragIndexChange = r29;
      r18.onDragMove = r28;
      r18.onDragEnd = r26;
      r18.onCommit = r24;
      r18 = Reflect.apply(r21, r2, [r18]);
      r21 = r18.gestureAt;
      r11[46] = r21;
      r21 = r18.gesturesKey;
      r18 = r0;
      if (r19) {
        r26 = r19.from;
        r24 = r19.y;
        r18 = Reflect.apply(r27, r2, [r26, r24]);
      }
      if (r19) {
        r24 = r10[9];
        r24 = Reflect.apply(r14, r2, [r24]);
        r27 = r24.shiftTargets;
        r38 = r19.from;
        r36 = r22.current;
        r35 = r13.length;
        r39 = void 0;
        r37 = r18;
        r22 = Reflect.apply(r27, r39, [r38, r37, r36, r35]);
        r24 = r25.current;
        r26 = r24.length;
        r24 = r22.length;
        if (!(r26 === r24)) {
          r26 = r22.map;
          r24 = make23891(r2);
          r24 = Reflect.apply(r26, r22, [r24]);
          r25.current = r24;
        }
        r23.current = r22;
      }
      r22 = make23892(r11);
      r11[47] = r22;
      r23 = r7.useEffect;
      r22 = [];
      r22[0] = r19;
      r22[1] = r15;
      r15 = make23893(r11);
      r15 = Reflect.apply(r23, r2, [r15, r22]);
      r22 = r7.useEffect;
      r15 = [];
      r15[0] = r9;
      r9 = make23894(r11);
      r9 = Reflect.apply(r22, r2, [r9, r15]);
      r22 = r7.useEffect;
      r15 = [];
      r15[0] = r8;
      r9 = make23895(r11);
      r9 = Reflect.apply(r22, r2, [r9, r15]);
      r15 = r7.useEffect;
      r9 = [];
      r9[0] = r21;
      r9[1] = r20;
      r9[2] = r8;
      r8 = make23896(r11);
      r8 = Reflect.apply(r15, r2, [r8, r9]);
      r15 = r7.useCallback;
      r9 = [];
      r8 = make23897(r11);
      r8 = Reflect.apply(r15, r2, [r8, r9]);
      r11[48] = r8;
      r9 = r7.useCallback;
      r8 = [];
      r7 = make23898(r11);
      r7 = Reflect.apply(r9, r2, [r7, r8]);
      r11[49] = r7;
      r15 = r12[4];
      r9 = r15.jsxs;
      r7 = r12[3];
      r8 = r7.View;
      r7 = {style: null, children: null};
      r12 = r12[7];
      r12 = r12.container;
      r7.style = r12;
      r12 = null;
      if (r19) {
        r4 = r18 >= r1;
        r12 = null;
        if (r4) {
          r19 = r19.from;
          r12 = null;
          if (!(r18 === r19)) {
            r19 = globalThis;
            r21 = H.globalValue("Number");
            r20 = r21.isFinite;
            r19 = r17.current;
            r19 = r19[r18];
            r19 = Reflect.apply(r20, r21, [r19]);
            r12 = null;
            if (r19) {
              r15 = r15.jsx;
              r10 = r10[12];
              r10 = Reflect.apply(r14, r2, [r10]);
              r14 = r10.DropHintLine;
              r10 = {gapY: null, color: null, motionAllowed: null};
              r17 = r17.current;
              r17 = r17[r18];
              r10.gapY = r17;
              r10.color = r16;
              r10.motionAllowed = r3;
              r12 = Reflect.apply(r15, r2, [r14, r10]);
            }
          }
        }
      }
      r10 = [];
      r10[0] = r12;
      r12 = r13.map;
      r11 = make23899(r11);
      r11 = Reflect.apply(r12, r13, [r11]);
      r10[1] = r11;
      r7.children = r10;
      r7 = Reflect.apply(r9, r2, [r8, r7]);
      return r7;
    }, env);
  }

  // F12689 · hapticTick
  function make12689(env) {
    return H.capture(function hapticTick() {
    }, env);
  }

  // F23873
  function make23873(env) {
    return H.capture(function fn23873(arg1, arg2) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[8];
      const value4 = value(value3);
      const get_deviceDropTarget = value4.deviceDropTarget;
      const value5 = env[29];
      const get_current = value5.current;
      return get_deviceDropTarget(get_current, arg1, arg2);
    }, env);
  }

  // F23874
  function make23874(env) {
    return H.capture(function fn23874() {
      const value = {kind: "measured", readTarget: null};
      const value2 = env[31];
      value.readTarget = value2;
      return value;
    }, env);
  }

  // F23875
  function make23875(env) {
    return H.capture(function fn23875(arg1) {
      const value = env[2];
      const value2 = env[24];
      const get_current = value2.current;
      value(arg1, get_current);
      return void 0;
    }, env);
  }

  // F23876
  function make23876(env) {
    return H.capture(function fn23876(arg1) {
      const value = env[24];
      value.current = arg1;
      return void 0;
    }, env);
  }

  // F23877
  function make23877(env) {
    return H.capture(function fn23877() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = r2[33];
      r4 = r3.current;
      r1 = null;
      if (!(r4 === r1)) {
        r4 = globalThis;
        r5 = H.globalValue("cancelAnimationFrame");
        r4 = r3.current;
        r0 = void 0;
        r4 = Reflect.apply(r5, r0, [r4]);
        r3.current = r1;
      }
      r2 = r2[34];
      r2.current = r1;
      r1 = void 0;
      return r1;
    }, env);
  }

  // F23878
  function make23878(env) {
    return H.capture(function fn23878() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[33];
      r0 = null;
      r2.current = r0;
      r3 = r1[34];
      r2 = r3.current;
      r3.current = r0;
      if (r2) {
        r1 = r1[6];
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F23879
  function make23879(env) {
    return H.capture(function fn23879() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r4 = r3[16];
      r5 = r4.current;
      r2 = null;
      if (!(r5 === r2)) {
        r5 = globalThis;
        r6 = H.globalValue("cancelAnimationFrame");
        r5 = r4.current;
        r1 = void 0;
        r5 = Reflect.apply(r6, r1, [r5]);
      }
      r4.current = r2;
      r3 = r3[17];
      r0 = 0;
      r3.current = r0;
      r2 = void 0;
      return r2;
    }, env);
  }

  // F23880
  function make23880(env) {
    return H.capture(function fn23880() {
      const value = env[37];
      value();
      const value2 = env[13];
      const value3 = [];
      value2.current = value3;
      const value4 = env[14];
      const value5 = [];
      value4.current = value5;
      const value6 = env[15];
      const value7 = [];
      value6.current = value7;
      const value8 = env[18];
      const value9 = -1;
      value8.current = value9;
      const value10 = env[19];
      value10.current = value9;
      const value11 = env[12];
      const get_p = env.p;
      const value12 = get_p[6];
      value11(value12);
      return void 0;
    }, env);
  }

  // F23881
  function make23881(env) {
    return H.capture(function fn23881() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = env;
      r4 = env.p;
      r7 = H.scope(r4);
      r4 = r3[16];
      r1 = null;
      r4.current = r1;
      r5 = globalThis;
      r8 = H.globalValue("Date");
      r6 = r8.now;
      r8 = Reflect.apply(r6, r8, []);
      r7[0] = r8;
      r6 = r3[17];
      r10 = r6.current;
      r9 = 16;
      if (r10) {
        r10 = r6.current;
        r9 = r8 - r10;
      }
      r7[1] = r9;
      r6.current = r8;
      r8 = r3[14];
      r8 = r8.current;
      r7[2] = r8;
      r8 = r3[15];
      r8 = r8.current;
      r7[3] = r8;
      r1 = false;
      r7[4] = r1;
      r8 = r3[13];
      r11 = r8.current;
      r10 = r11.map;
      r9 = make32411(r7);
      r11 = Reflect.apply(r10, r11, [r9]);
      r8.current = r11;
      r9 = r3[12];
      r10 = r11.map;
      r1 = void 0;
      r8 = make32412(r1);
      r8 = Reflect.apply(r10, r11, [r8]);
      r8 = Reflect.apply(r9, r1, [r8]);
      r2 = r7[4];
      if (!(r2)) {
        r0 = 0;
        r6.current = r0;
      } else {
        r5 = H.globalValue("requestAnimationFrame");
        r3 = r3[39];
        r3 = Reflect.apply(r5, r1, [r3]);
        r4.current = r3;
      }
      return r1;
    }, env);
  }

  // F23882
  function make23882(env) {
    return H.capture(function fn23882() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[16];
      r4 = r3.current;
      r1 = null;
      if (!(!(r4 === r1))) {
        r4 = r2[17];
        r0 = 0;
        r4.current = r0;
        r4 = globalThis;
        r4 = H.globalValue("requestAnimationFrame");
        r2 = r2[39];
        r1 = void 0;
        r2 = Reflect.apply(r4, r1, [r2]);
        r3.current = r2;
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F23883
  function make23883(env) {
    return H.capture(function fn23883(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r3 = r2[10];
            r3 = r3.current;
            if (!r3) { block = 261; continue; }
            r8 = arg2;
            r0 = 0;
            if (r8 < r0) { block = 261; continue; }
            r7 = arg1;
            if (r8 === r7) { block = 261; continue; }
            r6 = r2[18];
            r3 = r6.current;
            if (!(r7 === r3)) { block = 69; continue; }
            r3 = r2[19];
            r3 = r3.current;
            if (r8 === r3) { block = 257; continue; }
          case 69:
            r4 = env.p;
            r3 = H.scope(r4);
            r5 = arg3;
            r6.current = r7;
            r6 = r2[19];
            r6.current = r8;
            r9 = r4[0];
            r4 = r4[1];
            r6 = r4[9];
            r1 = void 0;
            r6 = Reflect.apply(r9, r1, [r6]);
            r6 = r6.rippleTargets;
            r6 = Reflect.apply(r6, r1, [r7, r8, r5]);
            r4 = r4[9];
            r4 = Reflect.apply(r9, r1, [r4]);
            r4 = r4.rippleDistance;
            r8 = Reflect.apply(r4, r1, [r7, r8, r5]);
            r4 = globalThis;
            r7 = H.globalValue("Date");
            r4 = r7.now;
            r4 = Reflect.apply(r4, r7, []);
            r3[0] = r4;
            r4 = r2[14];
            r4.current = r6;
            r4 = r2[15];
            r7 = r8.map;
            r3 = make32413(r3);
            r3 = Reflect.apply(r7, r8, [r3]);
            r4.current = r3;
            r4 = r2[13];
            r3 = r4.current;
            r3 = r3.length;
            if (r3 === r5) { block = 247; continue; }
            r5 = r6.map;
            r3 = make32414(r1);
            r3 = Reflect.apply(r5, r6, [r3]);
            r4.current = r3;
          case 247:
            r3 = r2[40];
            r3 = Reflect.apply(r3, r1, []);
            return r1;
          case 257:
            r1 = void 0;
            return r1;
          case 261:
            r3 = r2[18];
            r3 = r3.current;
            r0 = -1;
            if (!(r3 === r0)) { block = 293; continue; }
            r3 = r2[19];
            r3 = r3.current;
            if (r3 === r0) { block = 303; continue; }
          case 293:
            r2 = r2[38];
            r1 = void 0;
            r2 = Reflect.apply(r2, r1, []);
          case 303:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F23884
  function make23884(env) {
    return H.capture(function fn23884(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r3 = env;
      r7 = arg1;
      r6 = arg2;
      r11 = env.p;
      r10 = r11[0];
      r9 = r11[1];
      r4 = r9[8];
      r1 = void 0;
      r4 = Reflect.apply(r10, r1, [r4]);
      r8 = r4.deviceDropTarget;
      r4 = r3[29];
      r5 = r4.current;
      r8 = Reflect.apply(r8, r1, [r5, r7, r6]);
      r0 = 0;
      if (!(!(r8 >= r0))) {
        r5 = r3[32];
        r12 = r5.current;
        if (!(r8 === r12)) {
          r12 = r5.current;
          if (!(!(r12 >= r0))) {
            r11 = r11[5];
            if (!(typeof r11 === "function")) {
              r15 = "Trying to call a non-function";
              r11 = H.invalid(r15);
            }
            r9 = r9[4];
            r9 = Reflect.apply(r10, r1, [r9]);
            r10 = r9.playHaptic;
            r9 = "tick";
            r9 = Reflect.apply(r10, r1, [r9]);
          }
          r5.current = r8;
        }
      }
      r5 = r3[41];
      r4 = r4.current;
      r4 = r4.length;
      r4 = Reflect.apply(r5, r1, [r7, r8, r4]);
      r5 = r3[34];
      r4 = {from: null, y: null};
      r4.from = r7;
      r4.y = r6;
      r5.current = r4;
      r4 = r3[33];
      r5 = r4.current;
      r2 = null;
      if (!(!(r5 === r2))) {
        r5 = globalThis;
        r5 = H.globalValue("requestAnimationFrame");
        r3 = r3[36];
        r3 = Reflect.apply(r5, r1, [r3]);
        r4.current = r3;
      }
      return r1;
    }, env);
  }

  // F23885
  function make23885(env) {
    return H.capture(function fn23885() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r4 = r3[22];
      r5 = r4.current;
      r2 = null;
      if (!(r5 === r2)) {
        r5 = globalThis;
        r6 = H.globalValue("cancelAnimationFrame");
        r5 = r4.current;
        r1 = void 0;
        r5 = Reflect.apply(r6, r1, [r5]);
      }
      r4.current = r2;
      r3 = r3[23];
      r0 = 0;
      r3.current = r0;
      r2 = void 0;
      return r2;
    }, env);
  }

  // F23886
  function make23886(env) {
    return H.capture(function fn23886() {
      const value = env[42];
      value();
      const value2 = env[20];
      const value3 = [];
      value2.current = value3;
      const value4 = env[21];
      const value5 = [];
      value4.current = value5;
      const value6 = env[8];
      const get_p = env.p;
      const value7 = get_p[6];
      value6(value7);
      const value8 = env[38];
      value8();
      return void 0;
    }, env);
  }

  // F23887
  function make23887(env) {
    return H.capture(function fn23887() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = env;
      r4 = r3[22];
      r1 = null;
      r4.current = r1;
      r5 = globalThis;
      r7 = H.globalValue("Date");
      r6 = r7.now;
      r8 = Reflect.apply(r6, r7, []);
      r6 = r3[23];
      r7 = r6.current;
      r9 = 16;
      if (r7) {
        r7 = r6.current;
        r9 = r8 - r7;
      }
      r7 = env.p;
      r7 = H.scope(r7);
      r7[0] = r9;
      r6.current = r8;
      r8 = r3[21];
      r8 = r8.current;
      r7[1] = r8;
      r1 = false;
      r7[2] = r1;
      r8 = r3[20];
      r11 = r8.current;
      r10 = r11.map;
      r9 = make32415(r7);
      r11 = Reflect.apply(r10, r11, [r9]);
      r8.current = r11;
      r9 = r3[8];
      r10 = r11.map;
      r1 = void 0;
      r8 = make32416(r1);
      r8 = Reflect.apply(r10, r11, [r8]);
      r8 = Reflect.apply(r9, r1, [r8]);
      r2 = r7[2];
      if (!(r2)) {
        r0 = 0;
        r6.current = r0;
      } else {
        r5 = H.globalValue("requestAnimationFrame");
        r3 = r3[44];
        r3 = Reflect.apply(r5, r1, [r3]);
        r4.current = r3;
      }
      return r1;
    }, env);
  }

  // F23888
  function make23888(env) {
    return H.capture(function fn23888() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[22];
      r4 = r3.current;
      r1 = null;
      if (!(!(r4 === r1))) {
        r4 = r2[23];
        r0 = 0;
        r4.current = r0;
        r4 = globalThis;
        r4 = H.globalValue("requestAnimationFrame");
        r2 = r2[44];
        r1 = void 0;
        r2 = Reflect.apply(r4, r1, [r2]);
        r3.current = r2;
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F23889
  function make23889(env) {
    return H.capture(function fn23889() {
      const value = env[32];
      const value2 = -1;
      value.current = value2;
      const value3 = env[35];
      value3();
      const value4 = env[43];
      value4();
      const value5 = env[6];
      value5(null);
      return void 0;
    }, env);
  }

  // F23890
  function make23890(env) {
    return H.capture(function fn23890(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r3 = env;
      r12 = arg1;
      r11 = arg2;
      r4 = r3[25];
      r10 = r4.current;
      r9 = r10[r12];
      r4 = r3[35];
      r1 = void 0;
      r4 = Reflect.apply(r4, r1, []);
      r4 = r3[43];
      r4 = Reflect.apply(r4, r1, []);
      r4 = r3[6];
      r2 = null;
      r4 = Reflect.apply(r4, r1, [r2]);
      r4 = r3[3];
      r4 = Reflect.apply(r4, r1, [r12, r11]);
      if (!(r9 === r1)) {
        r4 = globalThis;
        r6 = H.globalValue("Promise");
        r5 = r6.resolve;
        r8 = r3[26];
        r7 = r8.current;
        r4 = {ordered: null, from: null, to: null, anchorIndex: null};
        r4.ordered = r10;
        r4.from = r12;
        r4.to = r11;
        r10 = r11;
        if (!(!(r10 > r12))) {
          r0 = 1;
          r10 = r11 + r0;
        }
        r4.anchorIndex = r10;
        r4 = Reflect.apply(r7, r8, [r9, r4]);
        r5 = Reflect.apply(r5, r6, [r4]);
        r4 = r5.catch;
        r3 = r3[4];
        r3 = Reflect.apply(r4, r5, [r3]);
      }
      return r1;
    }, env);
  }

  // F23891
  function make23891(env) {
    return H.capture(function fn23891() {
      return {x: 0, v: 0};
    }, env);
  }

  // F23892 · shiftOf
  function make23892(env) {
    return H.capture(function shiftOf(arg1) {
    }, env);
  }

  // F23893
  function make23893(env) {
    return H.capture(function fn23893() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = r1[5];
      if (!(r2)) {
        r0 = void 0;
        return r0;
      }
      r2 = H.scope(null);
      r3 = r1[21];
      r3 = r3.current;
      r2[0] = r3;
      r3 = r1[20];
      r4 = r3.current;
      r3 = r4.some;
      r2 = make32417(r2);
      r2 = Reflect.apply(r3, r4, [r2]);
      if (r2) {
        r1 = r1[45];
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F23894
  function make23894(env) {
    return H.capture(function fn23894() {
      return env[42];
    }, env);
  }

  // F23895
  function make23895(env) {
    return H.capture(function fn23895() {
      return env[35];
    }, env);
  }

  // F23896
  function make23896(env) {
    return H.capture(function fn23896() {
      const value = env[35];
      value();
      const value2 = env[6];
      value2(null);
      const value3 = env[43];
      value3();
      return void 0;
    }, env);
  }

  // F23897
  function make23897(env) {
    return H.capture(function fn23897(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r2 = env;
      r4 = arg1;
      r3 = arg2;
      r3 = r3.nativeEvent;
      r3 = r3.layout;
      r6 = r3.y;
      r3 = r2[27];
      r3 = r3.current;
      r3[r4] = r6;
      r3 = env.p;
      r8 = r3[0];
      r7 = r3[1];
      r3 = r7[8];
      r1 = void 0;
      r3 = Reflect.apply(r8, r1, [r3]);
      r11 = r3.normalizeGeometry;
      r5 = r2[30];
      r10 = r5.current;
      r3 = r2[25];
      r9 = r3.current;
      r9 = r9.length;
      r9 = Reflect.apply(r11, r1, [r10, r9]);
      r5 = r5.current;
      r5[r4] = r6;
      r5 = r2[28];
      r5 = r5.current;
      r5 = r5[r4];
      if (r5) {
        r7 = r7[8];
        r7 = Reflect.apply(r8, r1, [r7]);
        r8 = r7.normalizeGeometry;
        r2 = r2[29];
        r7 = r2.current;
        r3 = r3.current;
        r3 = r3.length;
        r3 = Reflect.apply(r8, r1, [r7, r3]);
        r3 = r2.current;
        r2 = r5.extraTopY;
        r6 = r6 + r2;
        r2 = r5.y;
        r2 = r6 + r2;
        r5 = r5.height;
        r0 = 2;
        r0 = r5 / r0;
        r2 = r2 + r0;
        r3[r4] = r2;
      }
      return r1;
    }, env);
  }

  // F23898
  function make23898(env) {
    return H.capture(function fn23898(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r8 = arguments[2];
      r1 = void 0;
      if (!(!(r8 === r1))) {
        r8 = 0;
      }
      r3 = env;
      r5 = arg1;
      r4 = arg2;
      r4 = r4.nativeEvent;
      r4 = r4.layout;
      r6 = r4.height;
      r7 = r4.y;
      r4 = r3[28];
      r9 = r4.current;
      r4 = {y: null, height: null, extraTopY: null};
      r4.y = r7;
      r4.height = r6;
      r4.extraTopY = r8;
      r9[r5] = r4;
      r4 = env.p;
      r9 = r4[0];
      r4 = r4[1];
      r4 = r4[8];
      r4 = Reflect.apply(r9, r1, [r4]);
      r11 = r4.normalizeGeometry;
      r4 = r3[29];
      r10 = r4.current;
      r9 = r3[25];
      r9 = r9.current;
      r9 = r9.length;
      r9 = Reflect.apply(r11, r1, [r10, r9]);
      r4 = r4.current;
      r3 = r3[27];
      r3 = r3.current;
      r3 = r3[r5];
      r2 = null;
      if (!(!(r3 == r2))) {
        r3 = 0;
      }
      r3 = r3 + r8;
      r3 = r3 + r7;
      r0 = 2;
      r0 = r6 / r0;
      r3 = r3 + r0;
      r4[r5] = r3;
      return r1;
    }, env);
  }

  // F23899
  function make23899(env) {
    return H.capture(function fn23899(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      r7 = env;
      r15 = H.scope(env);
      r19 = arg2;
      r15[0] = r19;
      r8 = r7[47];
      if (!(typeof r8 === "function")) {
        r23 = "Trying to call a non-function";
        r9 = H.invalid(r23);
      }
      r11 = r7[5];
      r0 = 0;
      r9 = 0;
      if (r11) {
        r10 = r11.from;
        if (!(r19 === r10)) {
          r10 = r7[7];
          r12 = r10[r19];
          r4 = null;
          if (!(!(r12 == r4))) {
            r12 = 0;
          }
          r10 = r7[11];
          r10 = r10[r19];
          if (!(!(r10 == r4))) {
            r10 = 0;
          }
          r9 = r12 + r10;
        } else {
          r9 = r11.y;
        }
      }
      r16 = {transform: null, zIndex: null, elevation: null};
      r10 = {translateY: null};
      r10.translateY = r9;
      r9 = [];
      r9[0] = r10;
      r16.transform = r9;
      r5 = null;
      r6 = r11 == r5;
      r4 = void 0;
      r9 = void 0;
      if (!(r6)) {
        r9 = r11.from;
      }
      r1 = 10;
      if (!(r9 === r19)) {
        if (!(typeof r8 === "function")) {
          r23 = "Trying to call a non-function";
          r8 = H.invalid(r23);
        }
        r8 = 0;
        if (r11) {
          r9 = r11.from;
          if (!(r19 === r9)) {
            r9 = r7[7];
            r10 = r9[r19];
            if (!(!(r10 == r5))) {
              r10 = 0;
            }
            r9 = r7[11];
            r9 = r9[r19];
            if (!(!(r9 == r5))) {
              r9 = 0;
            }
            r8 = r10 + r9;
          } else {
            r8 = r11.y;
          }
        }
        r2 = 0;
        if (!(r8 === r0)) {
          r2 = 1;
        }
        r1 = r2;
      }
      r16.zIndex = r1;
      r6 = r11 == r5;
      r8 = void 0;
      if (!(r6)) {
        r8 = r11.from;
      }
      r0 = 0;
      if (!(!(r8 === r19))) {
        r0 = 4;
      }
      r16.elevation = r0;
      r12 = env.p;
      r13 = r12[4];
      r10 = r13.jsx;
      r8 = r12[3];
      r9 = r8.View;
      r8 = {style: null, onLayout: null, children: null};
      r14 = r12[7];
      r17 = r14.row;
      r14 = [];
      r14[0] = r17;
      r14[1] = r16;
      r8.style = r14;
      r14 = make32418(r15);
      r8.onLayout = r14;
      r14 = r13.jsx;
      r13 = r12[0];
      r12 = r12[1];
      r12 = r12[13];
      r12 = Reflect.apply(r13, r4, [r12]);
      r13 = r12.DragLift;
      r6 = r11 == r5;
      r16 = void 0;
      if (!(r6)) {
        r16 = r11.from;
      }
      r12 = {active: null, motionAllowed: null, children: null};
      r6 = r16 === r19;
      r12.active = r6;
      r6 = r7[9];
      r12.motionAllowed = r6;
      r17 = r7[1];
      r16 = r7[46];
      r16 = Reflect.apply(r16, r4, [r19]);
      r5 = r11 == r5;
      r18 = void 0;
      if (!(r5)) {
        r18 = r11.from;
      }
      r11 = arg1;
      r21 = make32419(r15);
      r20 = r18 === r19;
      r24 = void 0;
      r23 = r11;
      r22 = r16;
      r15 = Reflect.apply(r17, r24, [r23, r22, r21, r20]);
      r12.children = r15;
      r12 = Reflect.apply(r14, r4, [r13, r12]);
      r8.children = r12;
      r7 = r7[0];
      r7 = Reflect.apply(r7, r4, [r11]);
      r7 = Reflect.apply(r10, r4, [r9, r8, r7]);
      return r7;
    }, env);
  }

  // F32411
  function make32411(env) {
    return H.capture(function fn32411(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r4 = env;
      r7 = arg2;
      r6 = r4[0];
      r5 = r4[3];
      r5 = r5[r7];
      r2 = null;
      if (!(!(r5 == r2))) {
        r5 = 0;
      }
      r3 = r6 >= r5;
      r5 = env.p;
      r10 = r5[0];
      r5 = r5[1];
      r6 = r5[9];
      r1 = void 0;
      r6 = Reflect.apply(r10, r1, [r6]);
      r9 = r6.stepShift;
      r8 = 0;
      if (r3) {
        r6 = r4[2];
        r6 = r6[r7];
        if (!(!(r6 == r2))) {
          r6 = 0;
        }
        r8 = r6;
      }
      r7 = arg1;
      r13 = r4[1];
      r5 = r5[10];
      r5 = Reflect.apply(r10, r1, [r5]);
      r5 = r5.SPRING;
      r12 = r5.dragRipple;
      r2 = true;
      r16 = void 0;
      r15 = r7;
      r14 = r8;
      r11 = true;
      r5 = Reflect.apply(r9, r16, [r15, r14, r13, r12, r11]);
      r6 = r5.settled;
      if (!(r6)) {
        r4[4] = r2;
      }
      r4 = {x: null, v: null};
      r6 = r5.x;
      r4.x = r6;
      r5 = r5.v;
      r4.v = r5;
      return r4;
    }, env);
  }

  // F32412
  function make32412(env) {
    return H.capture(function fn32412(arg1) {
      return arg1.x;
    }, env);
  }

  // F32413
  function make32413(env) {
    return H.capture(function fn32413(arg1) {
      const value = env[0];
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[9];
      const value5 = value2(value4);
      const get_rippleDelayMs = value5.rippleDelayMs;
      const value6 = get_rippleDelayMs(arg1);
      return value + value6;
    }, env);
  }

  // F32414
  function make32414(env) {
    return H.capture(function fn32414() {
      return {x: 0, v: 0};
    }, env);
  }

  // F32415
  function make32415(env) {
    return H.capture(function fn32415(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r3 = env;
      r4 = env.p;
      r9 = r4[0];
      r4 = r4[1];
      r5 = r4[9];
      r1 = void 0;
      r5 = Reflect.apply(r9, r1, [r5]);
      r8 = r5.stepShift;
      r6 = r3[1];
      r5 = arg2;
      r7 = r6[r5];
      r2 = null;
      if (!(!(r7 == r2))) {
        r7 = 0;
      }
      r6 = arg1;
      r11 = r3[0];
      r4 = r4[10];
      r4 = Reflect.apply(r9, r1, [r4]);
      r4 = r4.SPRING;
      r10 = r4.panel;
      r14 = void 0;
      r13 = r6;
      r12 = r7;
      r4 = Reflect.apply(r8, r14, [r13, r12, r11, r10]);
      r5 = r4.settled;
      if (!(r5)) {
        r1 = true;
        r3[2] = r1;
      }
      r3 = {x: null, v: null};
      r5 = r4.x;
      r3.x = r5;
      r4 = r4.v;
      r3.v = r4;
      return r3;
    }, env);
  }

  // F32416
  function make32416(env) {
    return H.capture(function fn32416(arg1) {
      return arg1.x;
    }, env);
  }

  // F32417
  function make32417(env) {
    return H.capture(function fn32417(arg1, arg2) {
      var r0, r1, r2, r3, r4;
      r2 = arg1;
      r3 = r2.x;
      r2 = env;
      r4 = r2[0];
      r2 = arg2;
      r2 = r4[r2];
      r1 = null;
      if (!(!(r2 == r1))) {
        r2 = 0;
      }
      r1 = r3 !== r2;
      return r1;
    }, env);
  }

  // F32418 · onLayout
  function make32418(env) {
    return H.capture(function onLayout(arg1) {
      const get_p = env.p;
      const value = get_p[48];
      const value2 = env[0];
      return value(value2, arg1);
    }, env);
  }

  // F32419
  function make32419(env) {
    return H.capture(function fn32419(arg1, arg2) {
      const get_p = env.p;
      const value = get_p[49];
      const value2 = env[0];
      return value(value2, arg1, arg2);
    }, env);
  }

  return make1826(void 0);
};
