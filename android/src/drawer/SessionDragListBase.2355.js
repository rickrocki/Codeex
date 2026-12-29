// Metro 2355 · SessionDragListBase
module.exports = function(H) {
  // F2356
  function make2356(env) {
    return H.capture(function module2355(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.SessionDragList = void 0;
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
      scope[5] = 3000;
      const value7 = [];
      scope[6] = value7;
      scope[7] = make16380(scope);
      const value8 = {zIndex: 0};
      scope[8] = value8;
      const value9 = {zIndex: 1};
      scope[9] = value9;
      const value10 = {zIndex: 10};
      scope[10] = value10;
      scope[11] = make16381(void 0);
      const get_default2 = value4.default;
      const get_memo = get_default2.memo;
      const fn_SessionDragListBase = make16379(scope);
      const value11 = Reflect.apply(get_memo, get_default2, [fn_SessionDragListBase]);
      exports.SessionDragList = value11;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value12 = {container: null};
      const value13 = {position: "relative"};
      value12.container = value13;
      const value14 = Reflect.apply(get_create, get_StyleSheet, [value12]);
      scope[12] = value14;
      return void 0;
    }, env);
  }

  // F16379 · SessionDragListBase
  function make16379(env) {
    return H.capture(function SessionDragListBase(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, step;
      r11 = H.scope(env);
      r8 = arg1;
      r9 = r8.sessions;
      r7 = r8.deviceId;
      r11[0] = r7;
      r18 = r8.activeSessionId;
      r11[1] = r18;
      r7 = r8.palette;
      r11[2] = r7;
      r19 = r8.colors;
      r11[3] = r19;
      r21 = r8.onOpenSession;
      r11[4] = r21;
      r7 = r8.onOpenMenu;
      r11[5] = r7;
      r30 = void 0;
      r30 = void 0;
      r30 = void 0;
      r11[6] = r30;
      r7 = r8.onTogglePin;
      r11[7] = r7;
      r7 = void 0;
      r7 = void 0;
      r7 = void 0;
      r11[8] = r7;
      r20 = r8.onReorder;
      r27 = r8.reorderEnabled;
      r2 = void 0;
      if (!(!(r27 === r2))) {
        r27 = true;
      }
      r7 = r8.onDragActiveChange;
      r11[9] = r7;
      r10 = r8.dropEmptyStatusSlot;
      if (!(!(r10 === r2))) {
        r10 = false;
      }
      r11[10] = r10;
      r10 = r8.deviceOnline;
      r11[11] = r10;
      r10 = r8.listStale;
      r11[12] = r10;
      r10 = r8.lastSyncedAt;
      r11[13] = r10;
      r10 = r8.renderStatusSlot;
      r11[14] = r10;
      r10 = r8.renderTimeLabel;
      r11[15] = r10;
      r10 = r8.lineageCaptions;
      r11[16] = r10;
      r13 = r8.windowTopOffset;
      if (!(!(r13 === r2))) {
        r13 = 0;
      }
      r14 = env;
      r8 = r8.indent;
      r11[17] = r8;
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
      r11[50] = r2;
      r11[51] = r2;
      r11[52] = r2;
      r11[53] = r2;
      r11[54] = r2;
      r11[55] = r2;
      r11[56] = r2;
      r11[57] = r2;
      r11[58] = r2;
      r11[59] = r2;
      r11[60] = r2;
      r11[61] = r2;
      r11[62] = r2;
      r11[63] = r2;
      r11[64] = r2;
      r11[65] = r2;
      r11[66] = r2;
      r11[67] = r2;
      r11[68] = r2;
      r11[69] = r2;
      r11[70] = r2;
      r11[71] = r2;
      r11[72] = r2;
      r11[73] = r2;
      r11[74] = r2;
      r11[75] = r2;
      r11[76] = r2;
      r11[77] = r2;
      r11[78] = r2;
      r11[79] = r2;
      r11[80] = r2;
      r11[81] = r2;
      r17 = r14[0];
      r10 = r14[1];
      r8 = r10[5];
      r8 = Reflect.apply(r17, r2, [r8]);
      r8 = r8.useDrawerSelection;
      r8 = Reflect.apply(r8, r2, []);
      r28 = r8.active;
      r11[18] = r28;
      r12 = r8.kind;
      r8 = "workspaces";
      r6 = r12 === r8;
      r11[19] = r6;
      r8 = r10[6];
      r8 = Reflect.apply(r17, r2, [r8]);
      r8 = r8.useOrderPreview;
      r12 = r14[11];
      r8 = Reflect.apply(r8, r2, [r9, r12]);
      r9 = r8.items;
      r11[20] = r9;
      r15 = r8.previewMove;
      r11[21] = r15;
      r22 = r8.dropPreview;
      r11[22] = r22;
      r26 = r9.length;
      r11[23] = r26;
      r8 = r10[7];
      r8 = Reflect.apply(r17, r2, [r8]);
      r8 = r8.useReduceMotionPreference;
      r8 = Reflect.apply(r8, r2, []);
      r6 = false;
      r6 = r8 === r6;
      r11[24] = r6;
      r8 = r14[2];
      r16 = r8.useState;
      r4 = null;
      r23 = Reflect.apply(r16, r2, [r4]);
      r24 = r23;
      r16 = H.begin(r24);
      r23 = r24;
      step = H.next(r16); if (step) { r25 = step.value; } else { r16 = r25 = void 0; };
      r23 = r16;
      r3 = r23 === r2;
      r23 = void 0;
      if (!(r3)) {
        r23 = r25;
      }
      r11[25] = r23;
      r23 = void 0;
      if (!(r3)) {
        step = H.next(r16); if (step) { r24 = step.value; } else { r16 = r24 = void 0; };
        r25 = r16;
        r5 = r25 === r2;
        r23 = void 0;
        r3 = r5;
        if (!(r5)) {
          r23 = r24;
          r3 = r5;
        }
      }
      r11[26] = r23;
      if (!(r3)) {
        H.close(r16, false);
      }
      r24 = r8.useCallback;
      r23 = [];
      r16 = make26875(r11);
      r16 = Reflect.apply(r24, r2, [r16, r23]);
      r11[27] = r16;
      r16 = r8.useState;
      r16 = Reflect.apply(r16, r2, [r4]);
      r25 = r16;
      r23 = H.begin(r25);
      r16 = r25;
      step = H.next(r23); if (step) { r24 = step.value; } else { r23 = r24 = void 0; };
      r16 = r23;
      r3 = r16 === r2;
      r16 = void 0;
      if (!(r3)) {
        r16 = r24;
      }
      r11[28] = r16;
      r24 = void 0;
      if (!(r3)) {
        step = H.next(r23); if (step) { r25 = step.value; } else { r23 = r25 = void 0; };
        r29 = r23;
        r5 = r29 === r2;
        r24 = void 0;
        r3 = r5;
        if (!(r5)) {
          r24 = r25;
          r3 = r5;
        }
      }
      r11[29] = r24;
      if (!(r3)) {
        H.close(r23, false);
      }
      r23 = r8.useRef;
      r23 = Reflect.apply(r23, r2, [r4]);
      r11[30] = r23;
      r23 = r8.useRef;
      r3 = true;
      r23 = Reflect.apply(r23, r2, [r3]);
      r11[31] = r23;
      r25 = r8.useEffect;
      r24 = [];
      r23 = make26876(r11);
      r23 = Reflect.apply(r25, r2, [r23, r24]);
      r25 = r8.useEffect;
      r24 = [];
      r24[0] = r18;
      r24[1] = r16;
      r23 = make26877(r11);
      r23 = Reflect.apply(r25, r2, [r23, r24]);
      r24 = r8.useCallback;
      r23 = [];
      r23[0] = r21;
      r21 = make26878(r11);
      r21 = Reflect.apply(r24, r2, [r21, r23]);
      r11[32] = r21;
      if (!(!(r16 == r4))) {
        r16 = r18;
      }
      r11[33] = r16;
      r16 = r10[9];
      r16 = Reflect.apply(r17, r2, [r16]);
      r16 = r16.useRowPressPreview;
      r18 = Reflect.apply(r16, r2, []);
      r16 = r18.pressedKey;
      r11[34] = r16;
      r21 = r18.pressRow;
      r11[35] = r21;
      r21 = r18.releaseRow;
      r11[36] = r21;
      r32 = r18.clearPressed;
      r11[37] = r32;
      r18 = null;
      if (!(r16 === r4)) {
        r23 = r9.some;
        r21 = make26879(r11);
        r21 = Reflect.apply(r23, r9, [r21]);
        r18 = null;
        if (r21) {
          r18 = r16;
        }
      }
      r11[38] = r18;
      r23 = r8.default;
      r21 = r23.useEffect;
      r18 = [];
      r18[0] = r32;
      r18[1] = r16;
      r16 = make26880(r11);
      r16 = Reflect.apply(r21, r23, [r16, r18]);
      r16 = r8.useRef;
      r21 = Reflect.apply(r16, r2, [r9]);
      r11[39] = r21;
      r16 = r8.useRef;
      r18 = Reflect.apply(r16, r2, [r20]);
      r11[40] = r18;
      r16 = r8.useRef;
      r16 = Reflect.apply(r16, r2, [r30]);
      r11[41] = r16;
      r21.current = r9;
      r18.current = r20;
      r16.current = r30;
      r16 = r10[10];
      r16 = Reflect.apply(r17, r2, [r16]);
      r18 = r16.useMeasuredRowHeight;
      r16 = "session";
      r21 = Reflect.apply(r18, r2, [r16]);
      r11[42] = r21;
      r16 = r10[10];
      r16 = Reflect.apply(r17, r2, [r16]);
      r18 = r16.useMeasuredRowHeight;
      r16 = "group";
      r23 = Reflect.apply(r18, r2, [r16]);
      r20 = r8.useMemo;
      r18 = [];
      r18[0] = r21;
      r16 = make26881(r11);
      r25 = Reflect.apply(r20, r2, [r16, r18]);
      r18 = r8.useRef;
      r16 = [];
      r18 = Reflect.apply(r18, r2, [r16]);
      r11[43] = r18;
      r20 = r9.map;
      r16 = make26882(r2);
      r16 = Reflect.apply(r20, r9, [r16]);
      r18.current = r16;
      r20 = r8.useCallback;
      r18 = [];
      r16 = make26883(r11);
      r16 = Reflect.apply(r20, r2, [r16, r18]);
      r11[44] = r16;
      r18 = r8.useRef;
      r18 = Reflect.apply(r18, r2, [r4]);
      r11[45] = r18;
      r18 = r8.useRef;
      r18 = Reflect.apply(r18, r2, [r4]);
      r11[46] = r18;
      r20 = r8.useRef;
      r18 = make26884(r2);
      r24 = Reflect.apply(r20, r2, [r18]);
      r11[47] = r24;
      r18 = r10[12];
      r18 = Reflect.apply(r17, r2, [r18]);
      r20 = r18.useDrawerEdgeAutoScroll;
      r18 = {rowHeight: null, windowTopOffset: null, groupRowHeight: null, recompute: null};
      r18.rowHeight = r21;
      r18.windowTopOffset = r13;
      r18.groupRowHeight = r23;
      r23 = make26885(r11);
      r18.recompute = r23;
      r18 = Reflect.apply(r20, r2, [r18]);
      r37 = r18.recordPosition;
      r11[48] = r37;
      r33 = r18.begin;
      r11[49] = r33;
      r31 = r18.end;
      r11[50] = r31;
      r23 = r8.useCallback;
      r20 = [];
      r18 = make26886(r11);
      r35 = Reflect.apply(r23, r2, [r18, r20]);
      r11[51] = r35;
      r20 = r8.useCallback;
      r18 = [];
      r18[0] = r35;
      r18[1] = r16;
      r18[2] = r22;
      r18[3] = r15;
      r15 = make26887(r11);
      r20 = Reflect.apply(r20, r2, [r15, r18]);
      r22 = r8.useCallback;
      r18 = [];
      r15 = make26888(r11);
      r29 = Reflect.apply(r22, r2, [r15, r18]);
      r15 = r8.useState;
      r18 = Reflect.apply(r15, r2, [r4]);
      r23 = r18;
      r15 = H.begin(r23);
      r18 = r23;
      step = H.next(r15); if (step) { r22 = step.value; } else { r15 = r22 = void 0; };
      r18 = r15;
      r3 = r18 === r2;
      r18 = void 0;
      if (!(r3)) {
        r18 = r22;
      }
      r11[52] = r18;
      r22 = void 0;
      if (!(r3)) {
        step = H.next(r15); if (step) { r23 = step.value; } else { r15 = r23 = void 0; };
        r34 = r15;
        r5 = r34 === r2;
        r22 = void 0;
        r3 = r5;
        if (!(r5)) {
          r22 = r23;
          r3 = r5;
        }
      }
      r11[53] = r22;
      if (!(r3)) {
        H.close(r15, false);
      }
      r22 = r8.useState;
      r15 = r14[6];
      r22 = Reflect.apply(r22, r2, [r15]);
      r23 = r22;
      r15 = H.begin(r23);
      r22 = r23;
      step = H.next(r15); if (step) { r34 = step.value; } else { r15 = r34 = void 0; };
      r22 = r15;
      r3 = r22 === r2;
      r22 = void 0;
      if (!(r3)) {
        r22 = r34;
      }
      r11[54] = r22;
      r22 = void 0;
      if (!(r3)) {
        step = H.next(r15); if (step) { r23 = step.value; } else { r15 = r23 = void 0; };
        r34 = r15;
        r5 = r34 === r2;
        r22 = void 0;
        r3 = r5;
        if (!(r5)) {
          r22 = r23;
          r3 = r5;
        }
      }
      r11[55] = r22;
      if (!(r3)) {
        H.close(r15, false);
      }
      r22 = r8.useRef;
      r15 = [];
      r15 = Reflect.apply(r22, r2, [r15]);
      r11[56] = r15;
      r22 = r8.useRef;
      r15 = [];
      r15 = Reflect.apply(r22, r2, [r15]);
      r11[57] = r15;
      r22 = r8.useRef;
      r15 = [];
      r15 = Reflect.apply(r22, r2, [r15]);
      r11[58] = r15;
      r15 = r8.useRef;
      r15 = Reflect.apply(r15, r2, [r4]);
      r11[59] = r15;
      r15 = r8.useRef;
      r1 = 0;
      r15 = Reflect.apply(r15, r2, [r1]);
      r11[60] = r15;
      r15 = r8.useRef;
      r0 = -1;
      r15 = Reflect.apply(r15, r2, [r0]);
      r11[61] = r15;
      r15 = r8.useRef;
      r15 = Reflect.apply(r15, r2, [r0]);
      r11[62] = r15;
      r15 = r8.useRef;
      r15 = Reflect.apply(r15, r2, [r21]);
      r11[63] = r15;
      r15.current = r21;
      r15 = r8.useRef;
      r15 = Reflect.apply(r15, r2, [r6]);
      r11[64] = r15;
      r15.current = r6;
      r23 = r8.useCallback;
      r22 = [];
      r15 = make26889(r11);
      r15 = Reflect.apply(r23, r2, [r15, r22]);
      r11[65] = r15;
      r34 = r8.useCallback;
      r23 = [];
      r23[0] = r15;
      r22 = make26890(r11);
      r22 = Reflect.apply(r34, r2, [r22, r23]);
      r11[66] = r22;
      r36 = r8.useCallback;
      r34 = [];
      r23 = make26891(r11);
      r23 = Reflect.apply(r36, r2, [r23, r34]);
      r11[67] = r23;
      r36 = r8.useCallback;
      r34 = [];
      r34[0] = r23;
      r23 = make26892(r11);
      r23 = Reflect.apply(r36, r2, [r23, r34]);
      r11[68] = r23;
      r36 = r8.useCallback;
      r34 = [];
      r34[0] = r22;
      r34[1] = r23;
      r23 = make26893(r11);
      r23 = Reflect.apply(r36, r2, [r23, r34]);
      r11[69] = r23;
      r36 = r8.useCallback;
      r34 = [];
      r34[0] = r16;
      r34[1] = r26;
      r34[2] = r37;
      r34[3] = r23;
      r23 = make26894(r11);
      r23 = Reflect.apply(r36, r2, [r23, r34]);
      r11[70] = r23;
      r24.current = r23;
      r34 = r8.useCallback;
      r24 = [];
      r24[0] = r23;
      r23 = make26895(r11);
      r23 = Reflect.apply(r34, r2, [r23, r24]);
      r34 = r8.useCallback;
      r24 = [];
      r24[0] = r35;
      r24[1] = r31;
      r24[2] = r22;
      r22 = make26896(r11);
      r22 = Reflect.apply(r34, r2, [r22, r24]);
      r34 = r8.useEffect;
      r24 = [];
      r24[0] = r15;
      r15 = make26897(r11);
      r15 = Reflect.apply(r34, r2, [r15, r24]);
      r24 = r8.useCallback;
      r15 = [];
      r15[0] = r33;
      r15[1] = r32;
      r15[2] = r31;
      r15[3] = r7;
      r7 = make26898(r11);
      r24 = Reflect.apply(r24, r2, [r7, r15]);
      r7 = r10[14];
      r7 = Reflect.apply(r17, r2, [r7]);
      r15 = r7.useDragSort;
      r7 = {count: null, keys: null, enabled: null, onSwipeRight: null, mode: null, onDragActiveChange: null, onDragMove: null, onDragEnd: null, onHapticTick: null, onCommit: null};
      r7.count = r26;
      r31 = r9.map;
      r31 = Reflect.apply(r31, r9, [r12]);
      r7.keys = r31;
      if (r27) {
        r27 = !r28;
      }
      r7.enabled = r27;
      r27 = void 0;
      if (!(r28)) {
        r28 = void 0;
        if (r30) {
          r28 = r29;
        }
        r27 = r28;
      }
      r7.onSwipeRight = r27;
      r7.mode = r25;
      r7.onDragActiveChange = r24;
      r7.onDragMove = r23;
      r7.onDragEnd = r22;
      r22 = r14[7];
      r7.onHapticTick = r22;
      r7.onCommit = r20;
      r7 = Reflect.apply(r15, r2, [r7]);
      r15 = r7.swipeIndex;
      r11[71] = r15;
      r15 = r7.swipeX;
      r11[72] = r15;
      r7 = r7.gestureAt;
      r11[73] = r7;
      r23 = r0;
      if (r18) {
        r15 = r18.from;
        r7 = globalThis;
        r22 = H.globalValue("Math");
        r20 = r22.max;
        r25 = H.globalValue("Math");
        r24 = r25.min;
        r0 = 1;
        r0 = r26 - r0;
        r27 = H.globalValue("Math");
        r26 = r27.round;
        r7 = r18.from;
        r28 = r7 * r21;
        r7 = r18.y;
        r7 = r28 + r7;
        r7 = r7 / r21;
        r7 = Reflect.apply(r26, r27, [r7]);
        r7 = Reflect.apply(r24, r25, [r0, r7]);
        r7 = Reflect.apply(r20, r22, [r1, r7]);
        r23 = Reflect.apply(r16, r2, [r15, r7]);
      }
      r11[74] = r23;
      r7 = make26899(r11);
      r11[75] = r7;
      r3 = r6;
      if (r3) {
        r3 = r18 === r4;
      }
      r11[76] = r3;
      r7 = r10[15];
      r7 = Reflect.apply(r17, r2, [r7]);
      r7 = r7.useRowTransitions;
      r12 = Reflect.apply(r7, r2, [r9, r12, r3]);
      r7 = r12.rows;
      r11[77] = r7;
      r12 = r12.drop;
      r11[78] = r12;
      r16 = r8.default;
      r15 = r16.useContext;
      r12 = r10[16];
      r12 = Reflect.apply(r17, r2, [r12]);
      r12 = r12.DrawerRevealContext;
      r12 = Reflect.apply(r15, r16, [r12]);
      r15 = r8.useRef;
      r15 = Reflect.apply(r15, r2, [r2]);
      r11[79] = r15;
      r16 = r15.current;
      if (!(!(r16 === r2))) {
        r3 = r12 > r1;
        r12 = null;
        if (r3) {
          r16 = globalThis;
          r22 = H.globalValue("Set");
          r20 = r7.map;
          r16 = make26900(r2);
          r40 = Reflect.apply(r20, r7, [r16]);
          r20 = void 0;
          r41 = r20;
          r16 = Reflect.construct(r22, [r40]);
          r12 = H.isObject(r16) ? r16 : r20;
        }
        r15.current = r12;
      }
      r15 = r8.useMemo;
      r12 = [];
      r12[0] = r9;
      r9 = make26901(r11);
      r9 = Reflect.apply(r15, r2, [r9, r12]);
      r11[80] = r9;
      r9 = r10[17];
      r9 = Reflect.apply(r17, r2, [r9]);
      r12 = r9.useDrawerSessionWindow;
      r9 = {count: null, rowHeight: null, topOffset: null, enabled: true, heldRange: null};
      r15 = r7.length;
      r9.count = r15;
      r9.rowHeight = r21;
      r9.topOffset = r13;
      r13 = null;
      if (r18) {
        r15 = {from: null, to: null};
        r16 = r18.from;
        r15.from = r16;
        r15.to = r23;
        r13 = r15;
      }
      r9.heldRange = r13;
      r16 = Reflect.apply(r12, r2, [r9]);
      r11[81] = r16;
      r9 = r8.useMemo;
      r8 = [];
      r8[0] = r7;
      r7 = r16.start;
      r8[1] = r7;
      r7 = r16.end;
      r8[2] = r7;
      r7 = make26902(r11);
      r15 = Reflect.apply(r9, r2, [r7, r8]);
      r13 = r14[4];
      r9 = r13.jsxs;
      r12 = r14[3];
      r8 = r12.View;
      r7 = {style: null, children: null};
      r14 = r14[12];
      r14 = r14.container;
      r7.style = r14;
      r14 = null;
      if (r18) {
        r3 = r23 >= r1;
        r14 = null;
        if (r3) {
          r18 = r18.from;
          r14 = null;
          if (!(r23 === r18)) {
            r18 = r16.start;
            r3 = r23 >= r18;
            r14 = null;
            if (r3) {
              r18 = r16.end;
              r3 = r23 < r18;
              r14 = null;
              if (r3) {
                r18 = r13.jsx;
                r10 = r10[18];
                r10 = Reflect.apply(r17, r2, [r10]);
                r17 = r10.DropHintLine;
                r10 = {gapY: null, color: null, motionAllowed: null};
                r22 = r16.padTop;
                r20 = r16.start;
                r20 = r23 - r20;
                r20 = r20 * r21;
                r20 = r22 + r20;
                r0 = 2;
                r0 = r21 / r0;
                r20 = r20 + r0;
                r10.gapY = r20;
                r19 = r19.text;
                r10.color = r19;
                r10.motionAllowed = r6;
                r14 = Reflect.apply(r18, r2, [r17, r10]);
              }
            }
          }
        }
      }
      r10 = [];
      r10[0] = r14;
      r14 = r16.padTop;
      r6 = r14 > r1;
      r14 = null;
      if (r6) {
        r19 = r13.jsx;
        r18 = r12.View;
        r17 = {style: null};
        r20 = {height: null};
        r21 = r16.padTop;
        r20.height = r21;
        r17.style = r20;
        r14 = Reflect.apply(r19, r2, [r18, r17]);
      }
      r10[1] = r14;
      r14 = r15.map;
      r11 = make26903(r11);
      r11 = Reflect.apply(r14, r15, [r11]);
      r10[2] = r11;
      r11 = r16.padBottom;
      r6 = r11 > r1;
      r11 = null;
      if (r6) {
        r14 = r13.jsx;
        r13 = r12.View;
        r12 = {style: null};
        r15 = {height: null};
        r16 = r16.padBottom;
        r15.height = r16;
        r12.style = r15;
        r11 = Reflect.apply(r14, r2, [r13, r12]);
      }
      r10[3] = r11;
      r7.children = r10;
      r7 = Reflect.apply(r9, r2, [r8, r7]);
      return r7;
    }, env);
  }

  // F16380 · hapticTick
  function make16380(env) {
    return H.capture(function hapticTick() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_playHaptic = value4.playHaptic;
      return get_playHaptic("tick");
    }, env);
  }

  // F16381 · sessionKey
  function make16381(env) {
    return H.capture(function sessionKey(arg1) {
      return arg1.sessionId;
    }, env);
  }

  // F26875
  function make26875(env) {
    return H.capture(function fn26875(arg1) {
      const value = env[26];
      return value(arg1);
    }, env);
  }

  // F26876
  function make26876(env) {
    return H.capture(function fn26876() {
      return make33942(env);
    }, env);
  }

  // F26877
  function make26877(env) {
    return H.capture(function fn26877() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r4 = r2[28];
      r1 = null;
      if (!(r4 === r1)) {
        r3 = r2[1];
        if (!(!(r3 === r4))) {
          r3 = r2[30];
          r4 = r3.current;
          if (r4) {
            r4 = globalThis;
            r5 = H.globalValue("clearTimeout");
            r4 = r3.current;
            r0 = void 0;
            r4 = Reflect.apply(r5, r0, [r4]);
          }
          r3.current = r1;
          r2 = r2[29];
          r0 = void 0;
          r2 = Reflect.apply(r2, r0, [r1]);
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F26878
  function make26878(env) {
    return H.capture(function fn26878(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r6 = arg3;
      r4 = env.p;
      r5 = r4[0];
      r3 = r4[1];
      r3 = r3[8];
      r1 = void 0;
      r3 = Reflect.apply(r5, r1, [r3]);
      r10 = r3.traceMark;
      r2 = null;
      r12 = r6;
      if (!(!(r12 == r2))) {
        r12 = "";
      }
      r3 = env;
      r5 = arg1;
      r8 = globalThis;
      r7 = H.globalValue("HermesInternal");
      r11 = r7.concat;
      r9 = ":";
      r7 = "";
      r13 = Reflect.apply(r11, r7, [r12, r9, r5]);
      r16 = "input:open-chat";
      r17 = void 0;
      r15 = 0;
      r14 = 0;
      r7 = Reflect.apply(r10, r17, [r16, r15, r14, r13]);
      r7 = r3[29];
      r7 = Reflect.apply(r7, r1, [r5]);
      r7 = r3[30];
      r9 = r7.current;
      if (r9) {
        r10 = H.globalValue("clearTimeout");
        r9 = r7.current;
        r9 = Reflect.apply(r10, r1, [r9]);
      }
      r8 = H.globalValue("setTimeout");
      r2 = r4[5];
      r4 = make33943(r3);
      r4 = Reflect.apply(r8, r1, [r4, r2]);
      r7.current = r4;
      r4 = r3[31];
      r4 = r4.current;
      if (r4) {
        r4 = arg2;
        r3 = r3[4];
        r3 = Reflect.apply(r3, r1, [r5, r4, r6]);
      }
      return r1;
    }, env);
  }

  // F26879
  function make26879(env) {
    return H.capture(function fn26879(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env.p;
      r1 = r1[11];
      if (!(typeof r1 === "function")) {
        r3 = "Trying to call a non-function";
        r1 = H.invalid(r3);
      }
      r1 = env;
      r2 = arg1;
      r2 = r2.sessionId;
      r1 = r1[34];
      r0 = r2 === r1;
      return r0;
    }, env);
  }

  // F26880
  function make26880(env) {
    return H.capture(function fn26880() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r1 = r2[34];
      r0 = null;
      if (!(r1 === r0)) {
        r1 = H.scope(null);
        r3 = globalThis;
        r4 = H.globalValue("setTimeout");
        r3 = r2[37];
        r2 = env.p;
        r5 = r2[0];
        r2 = r2[1];
        r2 = r2[9];
        r0 = void 0;
        r2 = Reflect.apply(r5, r0, [r2]);
        r2 = r2.PRESS_STALE_MS;
        r2 = Reflect.apply(r4, r0, [r3, r2]);
        r1[0] = r2;
        r1 = make33944(r1);
        return r1;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F26881
  function make26881(env) {
    return H.capture(function fn26881() {
      const value = {kind: "uniform", rowHeight: null};
      const value2 = env[42];
      value.rowHeight = value2;
      return value;
    }, env);
  }

  // F26882
  function make26882(env) {
    return H.capture(function fn26882(arg1) {
      const get_pinned = arg1.pinned;
      return get_pinned === true;
    }, env);
  }

  // F26883
  function make26883(env) {
    return H.capture(function fn26883(arg1, arg2) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[11];
      const value4 = value(value3);
      const get_sectionBound = value4.sectionBound;
      const value5 = env[43];
      const get_current = value5.current;
      return get_sectionBound(arg1, arg2, get_current);
    }, env);
  }

  // F26884
  function make26884(env) {
    return H.capture(function fn26884() {
      return void 0;
    }, env);
  }

  // F26885 · recompute
  function make26885(env) {
    return H.capture(function recompute(arg1, arg2) {
      const value = env[47];
      const get_current = value.current;
      return Reflect.apply(get_current, value, [arg1, arg2]);
    }, env);
  }

  // F26886
  function make26886(env) {
    return H.capture(function fn26886() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = r2[46];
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
      r2 = r2[45];
      r2.current = r1;
      r1 = void 0;
      return r1;
    }, env);
  }

  // F26887
  function make26887(env) {
    return H.capture(function fn26887(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r4 = env;
      r7 = arg1;
      r5 = r4[39];
      r8 = r5.current;
      r5 = r8[r7];
      r2 = null;
      r3 = r5 == r2;
      r1 = void 0;
      r10 = void 0;
      if (!(r3)) {
        r10 = r5.sessionId;
      }
      if (!(r10)) {
        return r1;
      }
      r6 = arg2;
      r5 = r4[44];
      r6 = Reflect.apply(r5, r1, [r7, r6]);
      if (!(r6 === r7)) {
        r5 = r6;
        if (!(!(r5 > r7))) {
          r0 = 1;
          r5 = r6 + r0;
        }
        r5 = r8[r5];
        r3 = r5 == r2;
        r9 = void 0;
        if (!(r3)) {
          r9 = r5.sessionId;
        }
        r5 = r4[21];
        r5 = Reflect.apply(r5, r1, [r7, r6]);
        r5 = r4[51];
        r5 = Reflect.apply(r5, r1, []);
        r5 = r4[53];
        r5 = Reflect.apply(r5, r1, [r2]);
        r5 = globalThis;
        r7 = H.globalValue("Promise");
        r6 = r7.resolve;
        r8 = r4[40];
        r5 = r8.current;
        r5 = Reflect.apply(r5, r8, [r10, r9]);
        r7 = Reflect.apply(r6, r7, [r5]);
        r6 = r7.catch;
        r5 = r4[22];
        r5 = Reflect.apply(r6, r7, [r5]);
        return r1;
      }
      r5 = r4[51];
      r5 = Reflect.apply(r5, r1, []);
      r4 = r4[53];
      r4 = Reflect.apply(r4, r1, [r2]);
      return r1;
    }, env);
  }

  // F26888
  function make26888(env) {
    return H.capture(function fn26888(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[39];
      r3 = r2.current;
      r2 = arg1;
      r3 = r3[r2];
      if (r3) {
        r2 = r1[41];
        r1 = r2.current;
        r0 = null;
        if (!(r1 == r0)) {
          r1 = Reflect.apply(r1, r2, [r3]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F26889
  function make26889(env) {
    return H.capture(function fn26889() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r4 = r3[59];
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
      r3 = r3[60];
      r0 = 0;
      r3.current = r0;
      r2 = void 0;
      return r2;
    }, env);
  }

  // F26890
  function make26890(env) {
    return H.capture(function fn26890() {
      const value = env[65];
      value();
      const value2 = env[56];
      const value3 = [];
      value2.current = value3;
      const value4 = env[57];
      const value5 = [];
      value4.current = value5;
      const value6 = env[58];
      const value7 = [];
      value6.current = value7;
      const value8 = env[61];
      const value9 = -1;
      value8.current = value9;
      const value10 = env[62];
      value10.current = value9;
      const value11 = env[55];
      const get_p = env.p;
      const value12 = get_p[6];
      value11(value12);
      return void 0;
    }, env);
  }

  // F26891
  function make26891(env) {
    return H.capture(function fn26891() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = env;
      r4 = env.p;
      r7 = H.scope(r4);
      r4 = r3[59];
      r1 = null;
      r4.current = r1;
      r5 = globalThis;
      r8 = H.globalValue("Date");
      r6 = r8.now;
      r8 = Reflect.apply(r6, r8, []);
      r7[0] = r8;
      r6 = r3[60];
      r10 = r6.current;
      r9 = 16;
      if (r10) {
        r10 = r6.current;
        r9 = r8 - r10;
      }
      r7[1] = r9;
      r6.current = r8;
      r8 = r3[57];
      r8 = r8.current;
      r7[2] = r8;
      r8 = r3[58];
      r8 = r8.current;
      r7[3] = r8;
      r1 = false;
      r7[4] = r1;
      r8 = r3[56];
      r11 = r8.current;
      r10 = r11.map;
      r9 = make33945(r7);
      r11 = Reflect.apply(r10, r11, [r9]);
      r8.current = r11;
      r9 = r3[55];
      r10 = r11.map;
      r1 = void 0;
      r8 = make33946(r1);
      r8 = Reflect.apply(r10, r11, [r8]);
      r8 = Reflect.apply(r9, r1, [r8]);
      r2 = r7[4];
      if (!(r2)) {
        r0 = 0;
        r6.current = r0;
      } else {
        r5 = H.globalValue("requestAnimationFrame");
        r3 = r3[67];
        r3 = Reflect.apply(r5, r1, [r3]);
        r4.current = r3;
      }
      return r1;
    }, env);
  }

  // F26892
  function make26892(env) {
    return H.capture(function fn26892() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[59];
      r4 = r3.current;
      r1 = null;
      if (!(!(r4 === r1))) {
        r4 = r2[60];
        r0 = 0;
        r4.current = r0;
        r4 = globalThis;
        r4 = H.globalValue("requestAnimationFrame");
        r2 = r2[67];
        r1 = void 0;
        r2 = Reflect.apply(r4, r1, [r2]);
        r3.current = r2;
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F26893
  function make26893(env) {
    return H.capture(function fn26893(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r3 = r2[64];
            r3 = r3.current;
            if (!r3) { block = 261; continue; }
            r8 = arg2;
            r0 = 0;
            if (r8 < r0) { block = 261; continue; }
            r7 = arg1;
            if (r8 === r7) { block = 261; continue; }
            r6 = r2[61];
            r3 = r6.current;
            if (!(r7 === r3)) { block = 69; continue; }
            r3 = r2[62];
            r3 = r3.current;
            if (r8 === r3) { block = 257; continue; }
          case 69:
            r4 = env.p;
            r3 = H.scope(r4);
            r5 = arg3;
            r6.current = r7;
            r6 = r2[62];
            r6.current = r8;
            r9 = r4[0];
            r4 = r4[1];
            r6 = r4[11];
            r1 = void 0;
            r6 = Reflect.apply(r9, r1, [r6]);
            r6 = r6.rippleTargets;
            r6 = Reflect.apply(r6, r1, [r7, r8, r5]);
            r4 = r4[11];
            r4 = Reflect.apply(r9, r1, [r4]);
            r4 = r4.rippleDistance;
            r8 = Reflect.apply(r4, r1, [r7, r8, r5]);
            r4 = globalThis;
            r7 = H.globalValue("Date");
            r4 = r7.now;
            r4 = Reflect.apply(r4, r7, []);
            r3[0] = r4;
            r4 = r2[57];
            r4.current = r6;
            r4 = r2[58];
            r7 = r8.map;
            r3 = make33947(r3);
            r3 = Reflect.apply(r7, r8, [r3]);
            r4.current = r3;
            r4 = r2[56];
            r3 = r4.current;
            r3 = r3.length;
            if (r3 === r5) { block = 247; continue; }
            r5 = r6.map;
            r3 = make33948(r1);
            r3 = Reflect.apply(r5, r6, [r3]);
            r4.current = r3;
          case 247:
            r3 = r2[68];
            r3 = Reflect.apply(r3, r1, []);
            return r1;
          case 257:
            r1 = void 0;
            return r1;
          case 261:
            r3 = r2[61];
            r3 = r3.current;
            r0 = -1;
            if (!(r3 === r0)) { block = 293; continue; }
            r3 = r2[62];
            r3 = r3.current;
            if (r3 === r0) { block = 303; continue; }
          case 293:
            r2 = r2[66];
            r1 = void 0;
            r2 = Reflect.apply(r2, r1, []);
          case 303:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F26894
  function make26894(env) {
    return H.capture(function fn26894(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      r3 = env;
      r8 = arg1;
      r5 = r3[48];
      r1 = void 0;
      r4 = arg2;
      r7 = Reflect.apply(r5, r1, [r8, r4]);
      r5 = globalThis;
      r10 = H.globalValue("Math");
      r6 = r10.max;
      r12 = H.globalValue("Math");
      r11 = r12.min;
      r9 = r3[23];
      r0 = 1;
      r0 = r9 - r0;
      r14 = H.globalValue("Math");
      r13 = r14.round;
      r4 = r3[63];
      r15 = r4.current;
      r15 = r8 * r15;
      r15 = r15 + r7;
      r4 = r4.current;
      r4 = r15 / r4;
      r4 = Reflect.apply(r13, r14, [r4]);
      r4 = Reflect.apply(r11, r12, [r0, r4]);
      r0 = 0;
      r6 = Reflect.apply(r6, r10, [r0, r4]);
      r4 = r3[44];
      r6 = Reflect.apply(r4, r1, [r8, r6]);
      r4 = r3[69];
      r4 = Reflect.apply(r4, r1, [r8, r6, r9]);
      r6 = r3[45];
      r4 = {from: null, y: null};
      r4.from = r8;
      r4.y = r7;
      r6.current = r4;
      r4 = r3[46];
      r6 = r4.current;
      r2 = null;
      if (!(!(r6 === r2))) {
        r5 = H.globalValue("requestAnimationFrame");
        r3 = make33949(r3);
        r3 = Reflect.apply(r5, r1, [r3]);
        r4.current = r3;
        return r1;
      }
      return r1;
    }, env);
  }

  // F26895
  function make26895(env) {
    return H.capture(function fn26895(arg1, arg2) {
      const value = env[70];
      value(arg1, arg2);
      return void 0;
    }, env);
  }

  // F26896
  function make26896(env) {
    return H.capture(function fn26896() {
      const value = env[51];
      value();
      const value2 = env[50];
      value2();
      const value3 = env[66];
      value3();
      const value4 = env[53];
      value4(null);
      return void 0;
    }, env);
  }

  // F26897
  function make26897(env) {
    return H.capture(function fn26897() {
      const value = env[65];
      value();
      return void 0;
    }, env);
  }

  // F26898
  function make26898(env) {
    return H.capture(function fn26898(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = arg1;
      if (r2) {
        r3 = r1[37];
        r0 = void 0;
        r3 = Reflect.apply(r3, r0, []);
      }
      if (!(r2)) {
        r3 = r1[50];
        r0 = void 0;
        r3 = Reflect.apply(r3, r0, []);
      } else {
        r3 = r1[49];
        r0 = void 0;
        r3 = Reflect.apply(r3, r0, []);
      }
      r1 = r1[9];
      r0 = void 0;
      r1 = Reflect.apply(r1, r0, [r2]);
      return r0;
    }, env);
  }

  // F26899 · shiftOf
  function make26899(env) {
    return H.capture(function shiftOf(arg1) {
    }, env);
  }

  // F26900
  function make26900(env) {
    return H.capture(function fn26900(arg1) {
      return arg1.key;
    }, env);
  }

  // F26901
  function make26901(env) {
    return H.capture(function fn26901() {
      const global_Map = H.globalValue("Map");
      const value = env[20];
      const get_map = value.map;
      const value2 = make33950(void 0);
      const value3 = Reflect.apply(get_map, value, [value2]);
      const value4 = Reflect.construct(global_Map, [value3]);
      return H.isObject(value4) ? value4 : void 0;
    }, env);
  }

  // F26902
  function make26902(env) {
    return H.capture(function fn26902() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = r3[81];
            r1 = r2.start;
            r0 = 0;
            if (!(r1 === r0)) { block = 36; continue; }
            r5 = r2.end;
            r1 = r3[77];
            r4 = r1.length;
            if (r5 === r4) { block = 61; continue; }
          case 36:
            r5 = r3[77];
            r4 = r5.slice;
            r3 = r2.start;
            r2 = r2.end;
            r1 = Reflect.apply(r4, r5, [r3, r2]);
          case 61:
            return r1;
        }
      }
    }, env);
  }

  // F26903
  function make26903(env) {
    return H.capture(function fn26903(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r17 = env;
            r15 = H.scope(env);
            r7 = arg1;
            r15[0] = r7;
            r10 = r17[80];
            r9 = r10.get;
            r8 = r7.key;
            r24 = Reflect.apply(r9, r10, [r8]);
            r5 = null;
            if (!(r24 == r5)) { block = 44; continue; }
            r24 = -1;
          case 44:
            r0 = 0;
            r2 = r24 >= r0;
            r19 = 0;
            if (!r2) { block = 181; continue; }
            r8 = r17[75];
            if (typeof r8 === "function") { block = 80; continue; }
            r28 = "Trying to call a non-function";
            r8 = H.invalid(r28);
          case 80:
            r10 = r17[52];
            r8 = 0;
            if (!r10) { block = 178; continue; }
            r9 = r10.from;
            r11 = r10.y;
            r10 = r17[54];
            r10 = r10[r24];
            if (!(r10 == r5)) { block = 113; continue; }
            r10 = 0;
          case 113:
            r8 = r11;
            if (r24 === r9) { block = 178; continue; }
            r11 = r17[74];
            if (!(r11 > r9)) { block = 136; continue; }
            if (!(r24 > r9)) { block = 136; continue; }
            if (r24 <= r11) { block = 167; continue; }
          case 136:
            r8 = r10;
            if (!(r11 < r9)) { block = 178; continue; }
            r8 = r10;
            if (!(r24 >= r11)) { block = 178; continue; }
            r8 = r10;
            if (!(r24 < r9)) { block = 178; continue; }
            r9 = r17[42];
            r8 = r9 + r10;
            block = 178; continue;
          case 167:
            r9 = r17[42];
            r9 = -r9;
            r8 = r9 + r10;
          case 178:
            r19 = r8;
          case 181:
            r3 = r24 >= r0;
            if (!r3) { block = 210; continue; }
            r9 = r17[52];
            r2 = r9 == r5;
            r8 = void 0;
            if (r2) { block = 206; continue; }
            r8 = r9.from;
          case 206:
            r3 = r8 === r24;
          case 210:
            if (r3) { block = 235; continue; }
            if (!(r19 === r0)) { block = 226; continue; }
            r8 = env.p;
            r16 = r8[8];
            block = 233; continue;
          case 226:
            r8 = env.p;
            r16 = r8[9];
          case 233:
            block = 242; continue;
          case 235:
            r8 = env.p;
            r16 = r8[10];
          case 242:
            r8 = env.p;
            r11 = r8[4];
            r10 = r11.jsx;
            r21 = r8[0];
            r18 = r8[1];
            r8 = r18[19];
            r2 = void 0;
            r8 = Reflect.apply(r21, r2, [r8]);
            r9 = r8.StaggerReveal;
            r8 = {index: null, count: null, enabled: null, children: null};
            r8.index = r24;
            r12 = r17[77];
            r12 = r12.length;
            r8.count = r12;
            r12 = r17[79];
            r20 = r12.current;
            r1 = r20 == r5;
            r12 = void 0;
            if (r1) { block = 339; continue; }
            r14 = r20.has;
            r13 = r7.key;
            r12 = Reflect.apply(r14, r20, [r13]);
          case 339:
            r1 = true;
            r1 = r12 === r1;
            r8.enabled = r1;
            r14 = r11.jsx;
            r12 = r18[20];
            r12 = Reflect.apply(r21, r2, [r12]);
            r13 = r12.RowTransition;
            r12 = {phase: null, enabled: null, height: null, style: null, onExited: null, children: null};
            r20 = r7.phase;
            r12.phase = r20;
            r1 = r17[76];
            r12.enabled = r1;
            r20 = r17[42];
            r12.height = r20;
            r12.style = r16;
            r15 = make33951(r15);
            r12.onExited = r15;
            r16 = r11.jsx;
            r11 = r18[21];
            r11 = Reflect.apply(r21, r2, [r11]);
            r15 = r11.SessionRow;
            r11 = {session: null, index: null, deviceId: null, indent: null, selected: null, pressed: null, selectionSuppressed: null, onRowPressIn: null, onRowPressOut: null, palette: null, colors: null, shift: null, dragged: null, reduceMotion: null, swipeIndex: null, swipeX: null, archiveBySwipe: null, gesture: null, picked: null, selectMode: null, checked: null, blocked: null, onPick: null, onOpen: null, onOpenMenu: null, onArchiveSession: null, onTogglePin: null, onUnarchive: null, dropEmptyStatusSlot: null, deviceOnline: null, listStale: null, lastSyncedAt: null, renderStatusSlot: null, renderTimeLabel: null, lineageCaption: null};
            r20 = r7.item;
            r11.session = r20;
            r11.index = r24;
            r23 = r17[0];
            r11.deviceId = r23;
            r20 = r17[17];
            r11.indent = r20;
            r20 = r7.item;
            r22 = r20.sessionId;
            r20 = r17[33];
            r1 = r22 === r20;
            r11.selected = r1;
            r20 = r7.item;
            r20 = r20.sessionId;
            r22 = r17[38];
            r1 = r20 === r22;
            r11.pressed = r1;
            r25 = r17[28];
            r1 = r25 !== r5;
            if (!r1) { block = 545; continue; }
            r20 = r7.item;
            r20 = r20.sessionId;
            r1 = r20 !== r25;
          case 545:
            if (r1) { block = 572; continue; }
            r4 = r22 !== r5;
            if (!r4) { block = 569; continue; }
            r20 = r7.item;
            r20 = r20.sessionId;
            r4 = r20 !== r22;
          case 569:
            r1 = r4;
          case 572:
            r11.selectionSuppressed = r1;
            r20 = r17[35];
            r11.onRowPressIn = r20;
            r20 = r17[36];
            r11.onRowPressOut = r20;
            r20 = r17[2];
            r11.palette = r20;
            r20 = r17[3];
            r11.colors = r20;
            r11.shift = r19;
            r11.dragged = r3;
            r3 = r17[24];
            r3 = !r3;
            r11.reduceMotion = r3;
            r19 = r17[71];
            r11.swipeIndex = r19;
            r19 = r17[72];
            r11.swipeX = r19;
            r19 = globalThis;
            r19 = H.globalValue("Boolean");
            r20 = r17[6];
            r19 = Reflect.apply(r19, r2, [r20]);
            r11.archiveBySwipe = r19;
            r3 = r24 >= r0;
            r19 = void 0;
            if (!r3) { block = 682; continue; }
            r22 = r17[73];
            r19 = Reflect.apply(r22, r2, [r24]);
          case 682:
            r11.gesture = r19;
            r19 = r7.item;
            r22 = r19.sessionId;
            r19 = r17[25];
            r3 = r22 === r19;
            r11.picked = r3;
            r19 = r17[18];
            r11.selectMode = r19;
            r18 = r18[5];
            r18 = Reflect.apply(r21, r2, [r18]);
            r22 = r18.isDrawerSessionSelected;
            r18 = r7.item;
            r21 = r18.sessionId;
            r18 = r7.item;
            r18 = r18.deviceId;
            if (r18) { block = 757; continue; }
            r18 = r23;
          case 757:
            r18 = Reflect.apply(r22, r2, [r21, r18]);
            r11.checked = r18;
            r3 = r17[19];
            r11.blocked = r3;
            r18 = r17[27];
            r11.onPick = r18;
            r18 = r17[32];
            r11.onOpen = r18;
            r18 = void 0;
            if (r19) { block = 800; continue; }
            r18 = r17[5];
          case 800:
            r11.onOpenMenu = r18;
            r18 = void 0;
            if (r19) { block = 812; continue; }
            r18 = r20;
          case 812:
            r11.onArchiveSession = r18;
            r18 = void 0;
            if (r19) { block = 825; continue; }
            r18 = r17[7];
          case 825:
            r11.onTogglePin = r18;
            r18 = void 0;
            if (r19) { block = 838; continue; }
            r18 = r17[8];
          case 838:
            r11.onUnarchive = r18;
            r18 = r17[10];
            r11.dropEmptyStatusSlot = r18;
            r18 = r17[11];
            r11.deviceOnline = r18;
            r18 = r17[12];
            r11.listStale = r18;
            r18 = r17[13];
            r11.lastSyncedAt = r18;
            r18 = r17[14];
            r11.renderStatusSlot = r18;
            r18 = r17[15];
            r11.renderTimeLabel = r18;
            r19 = r17[16];
            r5 = r19 == r5;
            r17 = void 0;
            if (r5) { block = 917; continue; }
            r18 = r7.item;
            r18 = r18.sessionId;
            r17 = r19[r18];
          case 917:
            r11.lineageCaption = r17;
            r11 = Reflect.apply(r16, r2, [r15, r11]);
            r12.children = r11;
            r11 = r7.key;
            r11 = Reflect.apply(r14, r2, [r13, r12, r11]);
            r8.children = r11;
            r7 = r7.key;
            r7 = Reflect.apply(r10, r2, [r9, r8, r7]);
            return r7;
        }
      }
    }, env);
  }

  // F33942
  function make33942(env) {
    return H.capture(function fn33942() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[31];
      r0 = false;
      r2.current = r0;
      r1 = r1[30];
      r2 = r1.current;
      if (r2) {
        r2 = globalThis;
        r3 = H.globalValue("clearTimeout");
        r2 = r1.current;
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
      }
      r0 = null;
      r1.current = r0;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F33943
  function make33943(env) {
    return H.capture(function fn33943() {
      const value = env[30];
      value.current = null;
      const value2 = env[29];
      value2(null);
      return void 0;
    }, env);
  }

  // F33944
  function make33944(env) {
    return H.capture(function fn33944() {
      const global_clearTimeout = H.globalValue("clearTimeout");
      const value = env[0];
      return global_clearTimeout(value);
    }, env);
  }

  // F33945
  function make33945(env) {
    return H.capture(function fn33945(arg1, arg2) {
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
      r6 = r5[11];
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
      r5 = r5[13];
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

  // F33946
  function make33946(env) {
    return H.capture(function fn33946(arg1) {
      return arg1.x;
    }, env);
  }

  // F33947
  function make33947(env) {
    return H.capture(function fn33947(arg1) {
      const value = env[0];
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[11];
      const value5 = value2(value4);
      const get_rippleDelayMs = value5.rippleDelayMs;
      const value6 = get_rippleDelayMs(arg1);
      return value + value6;
    }, env);
  }

  // F33948
  function make33948(env) {
    return H.capture(function fn33948() {
      return {x: 0, v: 0};
    }, env);
  }

  // F33949
  function make33949(env) {
    return H.capture(function fn33949() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[46];
      r0 = null;
      r2.current = r0;
      r3 = r1[45];
      r2 = r3.current;
      r3.current = r0;
      if (r2) {
        r1 = r1[53];
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F33950
  function make33950(env) {
    return H.capture(function fn33950(arg1, arg2) {
      const get_sessionId = arg1.sessionId;
      const value = [];
      value[0] = get_sessionId;
      value[1] = arg2;
      return value;
    }, env);
  }

  // F33951 · onExited
  function make33951(env) {
    return H.capture(function onExited() {
      const get_p = env.p;
      const value = get_p[78];
      const value2 = env[0];
      const get_key = value2.key;
      return value(get_key);
    }, env);
  }

  return make2356(void 0);
};
