// Metro 2679 · useChatScrollAnchor
module.exports = function(H) {
  // F2680
  function make2680(env) {
    return H.capture(function module2679(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[14] = make17927(void 0);
      scope[15] = make17928(scope);
      scope[16] = make17929(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useChatScrollAnchor = make17930(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      scope[3] = 24;
      scope[4] = 1;
      scope[5] = 6;
      const get_15 = 0.15;
      scope[6] = get_15;
      const get_5 = 0.5;
      scope[7] = get_5;
      scope[8] = 2;
      scope[9] = 600;
      scope[10] = 24;
      scope[11] = 120;
      const value3 = {message: 88, image: 200, "turn-process": 60};
      scope[12] = value3;
      scope[13] = 6;
      return void 0;
    }, env);
  }

  // F17927 · rowKindOf
  function make17927(env) {
    return H.capture(function rowKindOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = arg1;
      r6 = r5.kind;
      r4 = "turn-process";
      if (!(r6 === r4)) {
        r7 = r5.kind;
        r6 = "phase";
        if (!(r7 === r6)) {
          r7 = r5.kind;
          r6 = "turn-tail";
          if (!(r7 === r6)) {
            r5 = r5.item;
            r7 = r5.images;
            r2 = null;
            r3 = r7 == r2;
            r1 = void 0;
            r6 = void 0;
            if (!(r3)) {
              r6 = r7.length;
            }
            if (!(!(r6 == r2))) {
              r6 = 0;
            }
            r0 = 0;
            if (!(r6 > r0)) {
              r7 = r5.unavailableImages;
              r3 = r7 == r2;
              r6 = void 0;
              if (!(r3)) {
                r6 = r7.length;
              }
              if (!(!(r6 == r2))) {
                r6 = 0;
              }
              if (!(r6 > r0)) {
                r7 = r5.blocks;
                if (!(!(r7 == r2))) {
                  r7 = [];
                }
                r6 = r7.some;
                r5 = make28356(r1);
                r5 = Reflect.apply(r6, r7, [r5]);
                if (!(r5)) {
                  r5 = "message";
                  return r5;
                }
                r5 = "image";
                return r5;
              }
            }
            r5 = "image";
            return r5;
          }
          r5 = "message";
          return r5;
        }
        r5 = "message";
        return r5;
      }
      return r4;
    }, env);
  }

  // F17928 · keepPositionSkip
  function make17928(env) {
    return H.capture(function keepPositionSkip(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = globalThis;
      r4 = H.globalValue("Math");
      r3 = r4.abs;
      r2 = arg1;
      r2 = Reflect.apply(r3, r4, [r2]);
      r3 = env;
      r1 = r3[7];
      if (!(r2 < r1)) {
        r2 = arg2;
        r3 = r2.force;
        if (r3) {
          r3 = r2.held;
          if (!(r3)) {
            r3 = r2.anchoring;
            if (!(r3)) {
              r1 = null;
              return r1;
            }
          }
        }
        r3 = r2.atBottom;
        if (!(r3)) {
          r3 = r2.held;
          if (!(r3)) {
            r3 = r2.anchoring;
            if (!(r3)) {
              r3 = r2.viewport;
              r0 = 0;
              if (!(r3 <= r0)) {
                r2 = r2.resolved;
                if (!(r2)) {
                  r2 = "no-anchor";
                  return r2;
                }
                r1 = null;
                return r1;
              }
              r2 = "no-viewport";
              return r2;
            }
            r2 = "anchor";
            return r2;
          }
          r2 = "held";
          return r2;
        }
        r2 = "bottom";
        return r2;
      }
      r2 = "subpixel";
      return r2;
    }, env);
  }

  // F17929 · coastDebtDisposition
  function make17929(env) {
    return H.capture(function coastDebtDisposition(arg1, arg2) {
      var r0, r1, r2;
      r1 = arg2;
      r2 = r1.coastingHeld;
      if (!(r2)) {
        r2 = "held";
        return r2;
      }
      r2 = r1.anchoring;
      if (!(r2)) {
        r2 = r1.viewport;
        r0 = 0;
        if (!(r2 <= r0)) {
          r1 = r1.resolved;
          if (!(r1)) {
            r1 = "no-anchor";
            return r1;
          }
          r1 = "coasting";
          return r1;
        }
        r1 = "no-viewport";
        return r1;
      }
      r1 = "anchor";
      return r1;
    }, env);
  }

  // F17930 · useChatScrollAnchor
  function make17930(env) {
    return H.capture(function useChatScrollAnchor(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, step;
      r7 = H.scope(env);
      r9 = arg1;
      r28 = r9.listRef;
      r7[0] = r28;
      r15 = r9.sendAnchorRequest;
      r7[1] = r15;
      r30 = r9.rows;
      r2 = void 0;
      if (!(!(r30 === r2))) {
        r30 = [];
      }
      r7[2] = r30;
      r32 = r9.positionHeld;
      r7[3] = r32;
      r26 = r9.sessionId;
      r7[4] = r26;
      r33 = r9.nativeReading;
      r7[5] = r33;
      r18 = r9.followReplies;
      if (!(!(r18 === r2))) {
        r18 = true;
      }
      r8 = env;
      r7[6] = r18;
      r14 = r8[2];
      r12 = r14.useEffect;
      r11 = [];
      r11[0] = r18;
      r10 = make28357(r7);
      r10 = Reflect.apply(r12, r2, [r10, r11]);
      r10 = r14.useRef;
      r0 = 0;
      r10 = Reflect.apply(r10, r2, [r0]);
      r7[7] = r10;
      r10 = r14.useRef;
      r10 = Reflect.apply(r10, r2, [r0]);
      r7[8] = r10;
      r10 = r14.useRef;
      r10 = Reflect.apply(r10, r2, [r0]);
      r7[9] = r10;
      r10 = r14.useRef;
      r10 = Reflect.apply(r10, r2, [r0]);
      r7[10] = r10;
      r10 = r14.useRef;
      r10 = Reflect.apply(r10, r2, [r0]);
      r7[11] = r10;
      r11 = r14.useRef;
      r12 = r8[0];
      r8 = r8[1];
      r10 = r8[2];
      r10 = Reflect.apply(r12, r2, [r10]);
      r13 = r10.queueDockSpaceOf;
      r10 = r9.listAtBottom;
      r10 = Reflect.apply(r13, r2, [r10]);
      r10 = Reflect.apply(r11, r2, [r10]);
      r7[12] = r10;
      r10 = r14.useRef;
      r10 = Reflect.apply(r10, r2, [r0]);
      r7[13] = r10;
      r10 = r14.useRef;
      r6 = null;
      r10 = Reflect.apply(r10, r2, [r6]);
      r7[14] = r10;
      r10 = r14.useRef;
      r5 = false;
      r10 = Reflect.apply(r10, r2, [r5]);
      r7[15] = r10;
      r11 = r14.useRef;
      r10 = make28358(r2);
      r19 = Reflect.apply(r11, r2, [r10]);
      r7[16] = r19;
      r10 = r14.useRef;
      r10 = Reflect.apply(r10, r2, [r0]);
      r7[17] = r10;
      r13 = r14.useCallback;
      r11 = [];
      r10 = make28359(r7);
      r17 = Reflect.apply(r13, r2, [r10, r11]);
      r7[18] = r17;
      r13 = r14.useEffect;
      r11 = [];
      r10 = make28360(r7);
      r10 = Reflect.apply(r13, r2, [r10, r11]);
      r10 = r14.useRef;
      r1 = -1;
      r10 = Reflect.apply(r10, r2, [r1]);
      r7[19] = r10;
      r10 = r14.useRef;
      r10 = Reflect.apply(r10, r2, [r0]);
      r7[20] = r10;
      r10 = r14.useRef;
      r10 = Reflect.apply(r10, r2, [r0]);
      r7[21] = r10;
      r13 = r14.useCallback;
      r11 = [];
      r10 = make28361(r7);
      r10 = Reflect.apply(r13, r2, [r10, r11]);
      r16 = r14.useCallback;
      r13 = [];
      r13[0] = r17;
      r11 = make28362(r7);
      r11 = Reflect.apply(r16, r2, [r11, r13]);
      r13 = r14.useRef;
      r13 = Reflect.apply(r13, r2, [r6]);
      r7[22] = r13;
      r13 = r14.useRef;
      r13 = Reflect.apply(r13, r2, [r5]);
      r7[23] = r13;
      r13 = r14.useRef;
      r13 = Reflect.apply(r13, r2, [r0]);
      r7[24] = r13;
      r13 = r14.useState;
      r16 = Reflect.apply(r13, r2, [r5]);
      r20 = r16;
      r13 = H.begin(r20);
      r16 = r20;
      step = H.next(r13); if (step) { r16 = step.value; } else { r13 = r16 = void 0; };
      r21 = r13;
      r3 = r21 === r2;
      r25 = void 0;
      if (!(r3)) {
        r25 = r16;
      }
      r16 = void 0;
      if (!(r3)) {
        step = H.next(r13); if (step) { r20 = step.value; } else { r13 = r20 = void 0; };
        r21 = r13;
        r4 = r21 === r2;
        r16 = void 0;
        r3 = r4;
        if (!(r4)) {
          r16 = r20;
          r3 = r4;
        }
      }
      r7[25] = r16;
      if (!(r3)) {
        H.close(r13, false);
      }
      r13 = r14.useState;
      r3 = true;
      r16 = Reflect.apply(r13, r2, [r3]);
      r20 = r16;
      r13 = H.begin(r20);
      r16 = r20;
      step = H.next(r13); if (step) { r16 = step.value; } else { r13 = r16 = void 0; };
      r21 = r13;
      r3 = r21 === r2;
      r24 = void 0;
      if (!(r3)) {
        r24 = r16;
      }
      r16 = void 0;
      if (!(r3)) {
        step = H.next(r13); if (step) { r20 = step.value; } else { r13 = r20 = void 0; };
        r21 = r13;
        r4 = r21 === r2;
        r16 = void 0;
        r3 = r4;
        if (!(r4)) {
          r16 = r20;
          r3 = r4;
        }
      }
      r7[26] = r16;
      if (!(r3)) {
        H.close(r13, false);
      }
      r16 = r14.useRef;
      r13 = {atBottom: true, away: false};
      r13 = Reflect.apply(r16, r2, [r13]);
      r7[27] = r13;
      r8 = r8[4];
      r8 = Reflect.apply(r12, r2, [r8]);
      r8 = r8.useSharedValue;
      r1 = 1;
      r8 = Reflect.apply(r8, r2, [r1]);
      r23 = r9.listAtBottom;
      if (!(!(r23 == r6))) {
        r23 = r8;
      }
      r7[28] = r23;
      r8 = r14.useRef;
      r8 = Reflect.apply(r8, r2, [r5]);
      r7[29] = r8;
      r8 = r14.useRef;
      r8 = Reflect.apply(r8, r2, [r5]);
      r7[30] = r8;
      r8 = r14.useRef;
      r8 = Reflect.apply(r8, r2, [r5]);
      r7[31] = r8;
      r8 = r14.useRef;
      r8 = Reflect.apply(r8, r2, [r0]);
      r7[32] = r8;
      r8 = r14.useRef;
      r8 = Reflect.apply(r8, r2, [r0]);
      r7[33] = r8;
      r8 = r14.useRef;
      r8 = Reflect.apply(r8, r2, [r0]);
      r7[34] = r8;
      r8 = r14.useRef;
      r8 = Reflect.apply(r8, r2, [r6]);
      r7[35] = r8;
      r8 = r14.useRef;
      r8 = Reflect.apply(r8, r2, [r6]);
      r7[36] = r8;
      r8 = r14.useRef;
      r8 = Reflect.apply(r8, r2, [r0]);
      r7[37] = r8;
      r8 = r14.useRef;
      r8 = Reflect.apply(r8, r2, [r5]);
      r7[38] = r8;
      r8 = r14.useRef;
      r8 = Reflect.apply(r8, r2, [r6]);
      r7[39] = r8;
      r8 = r14.useRef;
      r8 = Reflect.apply(r8, r2, [r6]);
      r7[40] = r8;
      r12 = r14.useEffect;
      r9 = [];
      r8 = make28363(r7);
      r8 = Reflect.apply(r12, r2, [r8, r9]);
      r12 = r14.useCallback;
      r9 = [];
      r8 = make28364(r7);
      r27 = Reflect.apply(r12, r2, [r8, r9]);
      r7[41] = r27;
      r12 = r14.useCallback;
      r9 = [];
      r8 = make28365(r7);
      r29 = Reflect.apply(r12, r2, [r8, r9]);
      r7[42] = r29;
      r12 = r14.useCallback;
      r9 = [];
      r9[0] = r29;
      r9[1] = r28;
      r8 = make28366(r7);
      r13 = Reflect.apply(r12, r2, [r8, r9]);
      r7[43] = r13;
      r8 = r14.useRef;
      r8 = Reflect.apply(r8, r2, [r30]);
      r7[44] = r8;
      r8.current = r30;
      r12 = r14.useRef;
      r9 = globalThis;
      r8 = H.globalValue("Map");
      r16 = void 0;
      r37 = r16;
      r8 = Reflect.construct(r8, []);
      r8 = H.isObject(r8) ? r8 : r16;
      r8 = Reflect.apply(r12, r2, [r8]);
      r7[45] = r8;
      r16 = r14.useEffect;
      r12 = [];
      r12[0] = r26;
      r8 = make28367(r7);
      r8 = Reflect.apply(r16, r2, [r8, r12]);
      r8 = r14.useState;
      r8 = Reflect.apply(r8, r2, [r0]);
      r20 = r8;
      r12 = H.begin(r20);
      r8 = r20;
      step = H.next(r12); if (step) { r16 = step.value; } else { r12 = r16 = void 0; };
      r8 = r12;
      r3 = r8 === r2;
      r8 = void 0;
      if (!(r3)) {
        r8 = r16;
      }
      r16 = void 0;
      if (!(r3)) {
        step = H.next(r12); if (step) { r20 = step.value; } else { r12 = r20 = void 0; };
        r21 = r12;
        r4 = r21 === r2;
        r16 = void 0;
        r3 = r4;
        if (!(r4)) {
          r16 = r20;
          r3 = r4;
        }
      }
      r7[46] = r16;
      if (!(r3)) {
        H.close(r12, false);
      }
      r12 = r14.useRef;
      r12 = Reflect.apply(r12, r2, [r5]);
      r7[47] = r12;
      r12 = r14.useRef;
      r12 = Reflect.apply(r12, r2, [r0]);
      r7[48] = r12;
      r20 = r14.useEffect;
      r16 = [];
      r16[0] = r26;
      r12 = make28368(r7);
      r12 = Reflect.apply(r20, r2, [r12, r16]);
      r16 = r14.useRef;
      r12 = H.globalValue("Map");
      r20 = void 0;
      r37 = r20;
      r12 = Reflect.construct(r12, []);
      r12 = H.isObject(r12) ? r12 : r20;
      r12 = Reflect.apply(r16, r2, [r12]);
      r7[49] = r12;
      r12 = r14.useRef;
      r9 = H.globalValue("Map");
      r16 = void 0;
      r37 = r16;
      r9 = Reflect.construct(r9, []);
      r9 = H.isObject(r9) ? r9 : r16;
      r9 = Reflect.apply(r12, r2, [r9]);
      r7[50] = r9;
      r9 = r14.useRef;
      r9 = Reflect.apply(r9, r2, [r6]);
      r7[51] = r9;
      r9 = r14.useRef;
      r9 = Reflect.apply(r9, r2, [r6]);
      r7[52] = r9;
      r16 = r14.useCallback;
      r12 = [];
      r12[0] = r17;
      r9 = make28369(r7);
      r12 = Reflect.apply(r16, r2, [r9, r12]);
      r20 = r14.useCallback;
      r16 = [];
      r16[0] = r30;
      r9 = make28370(r7);
      r31 = Reflect.apply(r20, r2, [r9, r16]);
      r7[53] = r31;
      r20 = r14.useCallback;
      r16 = [];
      r16[0] = r31;
      r16[1] = r30;
      r9 = make28371(r7);
      r34 = Reflect.apply(r20, r2, [r9, r16]);
      r7[54] = r34;
      r20 = r14.useCallback;
      r16 = [];
      r16[0] = r34;
      r16[1] = r31;
      r16[2] = r30;
      r9 = make28372(r7);
      r9 = Reflect.apply(r20, r2, [r9, r16]);
      r21 = r14.useCallback;
      r20 = [];
      r16 = make28373(r7);
      r20 = Reflect.apply(r21, r2, [r16, r20]);
      r22 = r14.useCallback;
      r21 = [];
      r21[0] = r34;
      r21[1] = r31;
      r21[2] = r30;
      r16 = make28374(r7);
      r16 = Reflect.apply(r22, r2, [r16, r21]);
      r7[55] = r16;
      r22 = r14.useCallback;
      r21 = [];
      r21[0] = r34;
      r21[1] = r28;
      r21[2] = r33;
      r21[3] = r16;
      r21[4] = r32;
      r21[5] = r31;
      r21[6] = r30;
      r21[7] = r26;
      r21[8] = r18;
      r18 = make28375(r7);
      r18 = Reflect.apply(r22, r2, [r18, r21]);
      r19.current = r18;
      r19 = r14.useCallback;
      r18 = [];
      r18[0] = r17;
      r17 = make28376(r7);
      r19 = Reflect.apply(r19, r2, [r17, r18]);
      r21 = r14.useCallback;
      r18 = [];
      r18[0] = r28;
      r18[1] = r16;
      r17 = make28377(r7);
      r18 = Reflect.apply(r21, r2, [r17, r18]);
      r22 = r14.useCallback;
      r21 = [];
      r17 = make28378(r7);
      r21 = Reflect.apply(r22, r2, [r17, r21]);
      r26 = r14.useCallback;
      r22 = [];
      r22[0] = r29;
      r22[1] = r28;
      r22[2] = r23;
      r22[3] = r16;
      r22[4] = r15;
      r17 = make28379(r7);
      r22 = Reflect.apply(r26, r2, [r17, r22]);
      r7[56] = r22;
      r26 = r14.useCallback;
      r17 = [];
      r17[0] = r23;
      r17[1] = r16;
      r16 = make28380(r7);
      r17 = Reflect.apply(r26, r2, [r16, r17]);
      r26 = r14.useCallback;
      r16 = [];
      r16[0] = r29;
      r16[1] = r15;
      r15 = make28381(r7);
      r16 = Reflect.apply(r26, r2, [r15, r16]);
      r29 = r14.useCallback;
      r26 = [];
      r15 = make28382(r7);
      r15 = Reflect.apply(r29, r2, [r15, r26]);
      r29 = r14.useEffect;
      r26 = make28383(r7);
      r26 = Reflect.apply(r29, r2, [r26]);
      r26 = r14.useCallback;
      r14 = [];
      r14[0] = r28;
      r14[1] = r13;
      r14[2] = r27;
      r7 = make28384(r7);
      r14 = Reflect.apply(r26, r2, [r7, r14]);
      r7 = {showBackToBottom: null, atBottom: null, listAtBottom: null, scrollToBottom: null, didScrollUp: null, handleListLayout: null, handleContentSizeChange: null, settleCoastDebt: null, handleScroll: null, handleScrollBeginDrag: null, handleScrollEndDrag: null, handleScrollToIndexFailed: null, positionAtRow: null, handleRowLayout: null, noteListPrefix: null, noteFooterHeight: null, getItemLayout: null, layoutTick: null};
      r7.showBackToBottom = r25;
      r7.atBottom = r24;
      r7.listAtBottom = r23;
      r7.scrollToBottom = r22;
      r7.didScrollUp = r21;
      r7.handleListLayout = r20;
      r7.handleContentSizeChange = r19;
      r7.settleCoastDebt = r18;
      r7.handleScroll = r17;
      r7.handleScrollBeginDrag = r16;
      r7.handleScrollEndDrag = r15;
      r7.handleScrollToIndexFailed = r14;
      r7.positionAtRow = r13;
      r7.handleRowLayout = r12;
      r7.noteListPrefix = r11;
      r7.noteFooterHeight = r10;
      r7.getItemLayout = r9;
      r7.layoutTick = r8;
      return r7;
    }, env);
  }

  // F28356
  function make28356(env) {
    return H.capture(function fn28356(arg1) {
      var r0, r1, r2, r3, r4, r5, r6;
      r4 = arg1;
      r6 = r4.type;
      r5 = "tool-call";
      r1 = r6 === r5;
      if (r1) {
        r5 = r4.images;
        r2 = null;
        r3 = r5 == r2;
        r4 = void 0;
        if (!(r3)) {
          r4 = r5.length;
        }
        if (!(!(r4 == r2))) {
          r4 = 0;
        }
        r0 = 0;
        r1 = r4 > r0;
      }
      return r1;
    }, env);
  }

  // F28357
  function make28357(env) {
    return H.capture(function fn28357() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_setReadingFollow = value4.setReadingFollow;
      const value5 = env[6];
      get_setReadingFollow(value5);
      return void 0;
    }, env);
  }

  // F28358
  function make28358(env) {
    return H.capture(function fn28358() {
      return void 0;
    }, env);
  }

  // F28359
  function make28359(env) {
    return H.capture(function fn28359() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[14];
      r3 = r2.current;
      r0 = null;
      if (!(!(r3 === r0))) {
        r3 = globalThis;
        r3 = H.globalValue("requestAnimationFrame");
        r0 = void 0;
        r1 = make34781(r1);
        r1 = Reflect.apply(r3, r0, [r1]);
        r2.current = r1;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F28360
  function make28360(env) {
    return H.capture(function fn28360() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r2 = env.p;
      r4 = r2[0];
      r2 = r2[1];
      r5 = r2[3];
      r0 = void 0;
      r5 = Reflect.apply(r4, r0, [r5]);
      r5 = r5.splitMotionMoving;
      r5 = Reflect.apply(r5, r0, []);
      if (!(r5)) {
        r5 = r3[15];
        r6 = r5.current;
        if (r6) {
          r1 = false;
          r5.current = r1;
          r6 = r3[46];
          r5 = make37750(r0);
          r5 = Reflect.apply(r6, r0, [r5]);
        }
      }
      r3 = make34782(r3);
      r2 = r2[3];
      r2 = Reflect.apply(r4, r0, [r2]);
      r2 = r2.subscribeSplitMotion;
      r2 = Reflect.apply(r2, r0, [r3]);
      return r2;
    }, env);
  }

  // F28361
  function make28361(env) {
    return H.capture(function fn28361(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = arg1;
      r2 = globalThis;
      r4 = H.globalValue("Number");
      r3 = r4.isFinite;
      r3 = Reflect.apply(r3, r4, [r5]);
      if (r3) {
        r0 = 0;
        if (!(r5 < r0)) {
          r3 = env;
          r6 = r3[19];
          r4 = r6.current;
          r6.current = r5;
          if (!(r4 < r0)) {
            r6 = r5 - r4;
            r5 = H.globalValue("Math");
            r4 = r5.abs;
            r4 = Reflect.apply(r4, r5, [r6]);
            r0 = 2;
            if (!(r4 < r0)) {
              r5 = r3[20];
              r4 = r5.current;
              r4 = r4 + r6;
              r5.current = r4;
              r3 = r3[21];
              r4 = H.globalValue("Date");
              r2 = r4.now;
              r2 = Reflect.apply(r2, r4, []);
              r4 = env.p;
              r1 = r4[9];
              r2 = r2 + r1;
              r3.current = r2;
              r1 = void 0;
              return r1;
            }
            r1 = void 0;
            return r1;
          }
          r1 = void 0;
          return r1;
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F28362
  function make28362(env) {
    return H.capture(function fn28362(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r3 = globalThis;
      r5 = H.globalValue("Math");
      r4 = r5.max;
      r0 = 0;
      r3 = arg1;
      r4 = Reflect.apply(r4, r5, [r0, r3]);
      r3 = r2[11];
      r5 = r3.current;
      if (!(r4 === r5)) {
        r3.current = r4;
        r2 = r2[18];
        r1 = void 0;
        r2 = Reflect.apply(r2, r1, []);
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F28363
  function make28363(env) {
    return H.capture(function fn28363() {
      return make34783(env);
    }, env);
  }

  // F28364
  function make28364(env) {
    return H.capture(function fn28364(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = H.scope(env);
      r2 = arg1;
      r1[0] = r2;
      r2 = env;
      r2 = r2[40];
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
      r1 = make34784(r1);
      r1 = Reflect.apply(r3, r0, [r1]);
      r2.current = r1;
      return r0;
    }, env);
  }

  // F28365
  function make28365(env) {
    return H.capture(function fn28365() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[36];
      r1 = null;
      r3.current = r1;
      r3 = r2[39];
      r3.current = r1;
      r2 = r2[40];
      r3 = r2.current;
      if (!(r3 === r1)) {
        r3 = globalThis;
        r4 = H.globalValue("cancelAnimationFrame");
        r3 = r2.current;
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
      }
      r2.current = r1;
      r1 = void 0;
      return r1;
    }, env);
  }

  // F28366
  function make28366(env) {
    return H.capture(function fn28366(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = arguments[1];
              r0 = void 0;
              if (!(r6 === r0)) { block = 11; continue; }
              r6 = false;
            case 11:
              handler = -1;
              r1 = env;
              r2 = r1[23];
              r3 = false;
              r2.current = r3;
              r4 = r1[24];
              r2 = 0;
              r4.current = r2;
              r2 = r1[38];
              r2.current = r3;
              handler = 140;
              r4 = r1[34];
              r3 = globalThis;
              r5 = H.globalValue("Date");
              r3 = r5.now;
              r3 = Reflect.apply(r3, r5, []);
              r4.current = r3;
              r3 = r1[0];
              r5 = r3.current;
              r3 = null;
              if (r5 == r3) { block = 122; continue; }
              r7 = arg1;
              r4 = r5.scrollToIndex;
              r3 = {index: null, animated: null, viewPosition: 0.88, viewOffset: 0};
              r3.index = r7;
              r3.animated = r6;
              r3 = Reflect.apply(r4, r5, [r3]);
            case 122:
              handler = 140;
              r2 = r2.current;
              if (r2) { block = 138; continue; }
              r2 = r1[42];
              r2 = Reflect.apply(r2, r0, []);
            case 138:
              handler = 140;
              block = 150; continue;
            case 140:
              handler = -1;
              r2 = caught;
              r1 = r1[42];
              r1 = Reflect.apply(r1, r0, []);
            case 150:
              handler = -1;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F28367
  function make28367(env) {
    return H.capture(function fn28367() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = void 0;
              r7 = void 0;
              r6 = void 0;
              r2 = globalThis;
              r2 = H.globalValue("Map");
              r3 = void 0;
              r13 = r3;
              r2 = Reflect.construct(r2, []);
              r3 = H.isObject(r2) ? r2 : r3;
              r2 = r1[44];
              r2 = r2.current;
              r4 = null;
              if (!(r2 == r4)) { block = 51; continue; }
              r2 = [];
            case 51:
              handler = -1;
              r5 = r2;
              r4 = H.begin(r5);
              r2 = env.p;
            case 60:
              handler = -1;
              r8 = r5;
              step = H.next(r4); if (step) { r8 = step.value; } else { r4 = r8 = void 0; };
              r9 = r4;
              if (r9 === r0) { block = 153; continue; }
              handler = 146;
              r7 = r8;
              r10 = r2[0];
              r9 = r2[1];
              r9 = r9[5];
              r9 = Reflect.apply(r10, r0, [r9]);
              r10 = r9.recalledRowHeight;
              r9 = r1[4];
              r8 = r8.id;
              r8 = Reflect.apply(r10, r0, [r9, r8]);
              r6 = r8;
              if (r8 === r0) { block = 144; continue; }
              r10 = r3.set;
              r8 = r7;
              r9 = r8.id;
              r8 = r6;
              r8 = Reflect.apply(r10, r3, [r9, r8]);
            case 144:
              handler = 146;
              block = 60; continue;
            case 146:
              handler = -1;
              r2 = caught;
              H.close(r4, true);
              throw r2;
            case 153:
              handler = -1;
              r2 = r1[45];
              r2.current = r3;
              r3 = r1[48];
              r4 = r3.current;
              r2 = 1;
              r2 = r4 + r2;
              r3.current = r2;
              r2 = r1[47];
              r1 = true;
              r2.current = r1;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F28368
  function make28368(env) {
    return H.capture(function fn28368() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = void 0;
              r7 = void 0;
              r6 = void 0;
              r2 = globalThis;
              r2 = H.globalValue("Map");
              r3 = void 0;
              r13 = r3;
              r2 = Reflect.construct(r2, []);
              r3 = H.isObject(r2) ? r2 : r3;
              r2 = r1[44];
              r2 = r2.current;
              r4 = null;
              if (!(r2 == r4)) { block = 51; continue; }
              r2 = [];
            case 51:
              handler = -1;
              r5 = r2;
              r4 = H.begin(r5);
              r2 = env.p;
            case 60:
              handler = -1;
              r8 = r5;
              step = H.next(r4); if (step) { r8 = step.value; } else { r4 = r8 = void 0; };
              r9 = r4;
              if (r9 === r0) { block = 153; continue; }
              handler = 146;
              r7 = r8;
              r10 = r2[0];
              r9 = r2[1];
              r9 = r9[5];
              r9 = Reflect.apply(r10, r0, [r9]);
              r10 = r9.recalledRowHeight;
              r9 = r1[4];
              r8 = r8.id;
              r8 = Reflect.apply(r10, r0, [r9, r8]);
              r6 = r8;
              if (r8 === r0) { block = 144; continue; }
              r10 = r3.set;
              r8 = r7;
              r9 = r8.id;
              r8 = r6;
              r8 = Reflect.apply(r10, r3, [r9, r8]);
            case 144:
              handler = 146;
              block = 60; continue;
            case 146:
              handler = -1;
              r2 = caught;
              H.close(r4, true);
              throw r2;
            case 153:
              handler = -1;
              r2 = r1[45];
              r2.current = r3;
              r3 = r1[48];
              r4 = r3.current;
              r2 = 1;
              r2 = r4 + r2;
              r3.current = r2;
              r2 = r1[47];
              r1 = true;
              r2.current = r1;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F28369
  function make28369(env) {
    return H.capture(function fn28369(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r12 = arg2;
            r8 = globalThis;
            r5 = H.globalValue("Number");
            r4 = r5.isFinite;
            r4 = Reflect.apply(r4, r5, [r12]);
            if (!r4) { block = 440; continue; }
            r1 = 0;
            if (r12 < r1) { block = 440; continue; }
            r4 = env;
            r13 = arg1;
            r5 = r4[45];
            r7 = r5.current;
            r6 = r7.get;
            r10 = Reflect.apply(r6, r7, [r13]);
            r2 = void 0;
            if (r10 === r2) { block = 104; continue; }
            r9 = H.globalValue("Math");
            r7 = r9.abs;
            r6 = r10 - r12;
            r6 = Reflect.apply(r7, r9, [r6]);
            r0 = 0.5;
            if (r6 < r0) { block = 438; continue; }
          case 104:
            r6 = r5.current;
            r5 = r6.set;
            r5 = Reflect.apply(r5, r6, [r13, r12]);
            r5 = r4[47];
            r3 = true;
            r5.current = r3;
            r5 = env.p;
            r6 = r5[0];
            r5 = r5[1];
            r7 = r5[5];
            r7 = Reflect.apply(r6, r2, [r7]);
            r7 = r7.rememberRowHeight;
            r9 = r4[4];
            r7 = Reflect.apply(r7, r2, [r9, r13, r12]);
            r11 = r4[48];
            r7 = r11.current;
            r0 = 1;
            r7 = r7 + r0;
            r11.current = r7;
            r3 = r10 === r2;
            if (r3) { block = 228; continue; }
            r14 = H.globalValue("Math");
            r11 = r14.abs;
            r7 = r10 - r12;
            r7 = Reflect.apply(r11, r14, [r7]);
            r0 = 4;
            if (!(r7 > r0)) { block = 428; continue; }
          case 228:
            r5 = r5[6];
            r5 = Reflect.apply(r6, r2, [r5]);
            r7 = r5.traceScroll;
            r6 = {s: null, id: null, kind: null, len: null, h: null, prev: null};
            r5 = H.globalValue("String");
            r9 = Reflect.apply(r5, r2, [r9]);
            r5 = r9.slice;
            r0 = -6;
            r5 = Reflect.apply(r5, r9, [r0]);
            r6.s = r5;
            r5 = H.globalValue("String");
            r9 = Reflect.apply(r5, r2, [r13]);
            r5 = r9.slice;
            r0 = 22;
            r5 = Reflect.apply(r5, r9, [r1, r0]);
            r6.id = r5;
            r5 = r4[49];
            r9 = r5.current;
            r5 = r9.get;
            r9 = Reflect.apply(r5, r9, [r13]);
            r5 = null;
            if (!(r9 == r5)) { block = 340; continue; }
            r9 = null;
          case 340:
            r6.kind = r9;
            r9 = r4[50];
            r11 = r9.current;
            r9 = r11.get;
            r9 = Reflect.apply(r9, r11, [r13]);
            if (!(r9 == r5)) { block = 369; continue; }
            r9 = null;
          case 369:
            r6.len = r9;
            r11 = H.globalValue("Math");
            r9 = r11.round;
            r9 = Reflect.apply(r9, r11, [r12]);
            r6.h = r9;
            r5 = null;
            if (r3) { block = 414; continue; }
            r9 = H.globalValue("Math");
            r8 = r9.round;
            r5 = Reflect.apply(r8, r9, [r10]);
          case 414:
            r6.prev = r5;
            r5 = "row";
            r5 = Reflect.apply(r7, r2, [r5, r6]);
          case 428:
            r4 = r4[18];
            r4 = Reflect.apply(r4, r2, []);
            return r2;
          case 438:
            return r2;
          case 440:
            r2 = void 0;
            return r2;
        }
      }
    }, env);
  }

  // F28370
  function make28370(env) {
    return H.capture(function fn28370(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r12 = void 0;
              r5 = void 0;
              r4 = void 0;
              r14 = void 0;
              r13 = void 0;
              r0 = env.p;
              r2 = r0[14];
              r1 = arg1;
              r1 = Reflect.apply(r2, r12, [r1]);
              r11 = "message";
              if (!(r1 === r11)) { block = 358; continue; }
              r3 = env;
              r2 = r3[51];
              r7 = r2.current;
              r6 = null;
              if (!(r7 === r6)) { block = 351; continue; }
              r6 = r3[49];
              r10 = r6.current;
              r6 = r10.size;
              r9 = 0;
              if (!(r6 === r9)) { block = 144; continue; }
              r8 = r3[2];
              r6 = r8.length;
              if (!(r6 > r9)) { block = 144; continue; }
              r6 = r8;
              r7 = H.begin(r6);
            case 96:
              handler = -1;
              r8 = r6;
              step = H.next(r7); if (step) { r17 = step.value; } else { r7 = r17 = void 0; };
              r8 = r7;
              if (r8 === r12) { block = 144; continue; }
              handler = 137;
              r16 = r10.set;
              r15 = r17.id;
              r8 = r0[14];
              r8 = Reflect.apply(r8, r12, [r17]);
              r8 = Reflect.apply(r16, r10, [r15, r8]);
              block = 96; continue;
            case 137:
              handler = -1;
              r6 = caught;
              H.close(r7, true);
              throw r6;
            case 144:
              handler = -1;
              r5 = 0;
              r4 = 0;
              r6 = r3[45];
              r6 = r6.current;
              r8 = r6;
              r7 = H.begin(r8);
              r6 = 1;
            case 166:
              handler = -1;
              r15 = r8;
              step = H.next(r7); if (step) { r16 = step.value; } else { r7 = r16 = void 0; };
              r15 = r7;
              if (r15 === r12) { block = 308; continue; }
              handler = 301;
              r18 = r16;
              r15 = H.begin(r18);
              r16 = r18;
              step = H.next(r15); if (step) { r19 = step.value; } else { r15 = r19 = void 0; };
              r16 = r15;
              r16 = r16 === r12;
              r17 = void 0;
              if (r16) { block = 211; continue; }
              r17 = r19;
            case 211:
              handler = 301;
              r14 = r17;
              r17 = void 0;
              if (r16) { block = 244; continue; }
              step = H.next(r15); if (step) { r19 = step.value; } else { r15 = r19 = void 0; };
              r18 = r15;
              r18 = r18 === r12;
              r17 = void 0;
              r16 = r18;
              if (r18) { block = 244; continue; }
              r17 = r19;
              r16 = r18;
            case 244:
              handler = 301;
              r13 = r17;
              if (r16) { block = 253; continue; }
              H.close(r15, false);
            case 253:
              handler = 301;
              r16 = r10.get;
              r15 = r14;
              r15 = Reflect.apply(r16, r10, [r15]);
              if (!(r15 === r11)) { block = 296; continue; }
              r15 = r13;
              if (r15 === r9) { block = 296; continue; }
              r16 = r5;
              r15 = r13;
              r5 = r16 + r15;
              r15 = r4;
              r4 = r15 + r6;
              block = 166; continue;
            case 296:
              handler = 301;
              block = 166; continue;
            case 301:
              handler = -1;
              r6 = caught;
              H.close(r7, true);
              throw r6;
            case 308:
              handler = -1;
              r7 = r4;
              r6 = r0[13];
              if (r7 >= r6) { block = 330; continue; }
              r6 = r0[12];
              r6 = r6.message;
              return r6;
            case 330:
              handler = -1;
              r3 = r3[51];
              r4 = r5 / r4;
              r3.current = r4;
              r3 = r3.current;
              return r3;
            case 351:
              handler = -1;
              r2 = r2.current;
              return r2;
            case 358:
              handler = -1;
              r0 = r0[12];
              r0 = r0[r1];
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F28371
  function make28371(env) {
    return H.capture(function fn28371() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r7 = r9[48];
            r13 = r7.current;
            r7 = r9[52];
            r7 = r7.current;
            if (!r7) { block = 51; continue; }
            r8 = r7.gen;
            if (!(r8 === r13)) { block = 51; continue; }
            r10 = r7.rows;
            r8 = r9[2];
            if (r10 === r8) { block = 614; continue; }
          case 51:
            r8 = r9[49];
            r18 = r8.current;
            r8 = r18.clear;
            r8 = Reflect.apply(r8, r18, []);
            r8 = r9[50];
            r17 = r8.current;
            r8 = r17.clear;
            r8 = Reflect.apply(r8, r17, []);
            r12 = r9[2];
            r8 = r12.length;
            r1 = 0;
            r4 = r1 < r8;
            r3 = 1;
            r16 = "message";
            r15 = "image";
            r5 = void 0;
            r6 = null;
            r14 = "turn-tail";
            r11 = "phase";
            r10 = "turn-process";
            r0 = 0;
            if (!r4) { block = 412; continue; }
          case 143:
            r21 = r18.set;
            r19 = r9[2];
            r8 = r19[r0];
            r20 = r8.id;
            r22 = r19[r0];
            r23 = r22.kind;
            r2 = r0;
            r8 = r10;
            if (r23 === r8) { block = 325; continue; }
            r23 = r22.kind;
            r8 = r16;
            if (r23 === r11) { block = 325; continue; }
            r23 = r22.kind;
            r8 = r16;
            if (r23 === r14) { block = 325; continue; }
            r22 = r22.item;
            r24 = r22.images;
            r4 = r24 == r6;
            r23 = void 0;
            if (r4) { block = 235; continue; }
            r23 = r24.length;
          case 235:
            if (!(r23 == r6)) { block = 241; continue; }
            r23 = 0;
          case 241:
            r4 = r23 > r1;
            r8 = r15;
            if (r4) { block = 325; continue; }
            r24 = r22.unavailableImages;
            r4 = r24 == r6;
            r23 = void 0;
            if (r4) { block = 271; continue; }
            r23 = r24.length;
          case 271:
            if (!(r23 == r6)) { block = 277; continue; }
            r23 = 0;
          case 277:
            r4 = r23 > r1;
            r8 = r15;
            if (r4) { block = 325; continue; }
            r24 = r22.blocks;
            if (!(r24 == r6)) { block = 301; continue; }
            r24 = [];
          case 301:
            r23 = r24.some;
            r22 = make28356(r5);
            r22 = Reflect.apply(r23, r24, [r22]);
            r8 = r16;
            if (!r22) { block = 325; continue; }
            r8 = r15;
          case 325:
            r8 = Reflect.apply(r21, r18, [r20, r8]);
            r8 = r19[r2];
            r20 = r8.kind;
            if (!(r20 === r16)) { block = 393; continue; }
            r20 = r8.item;
            r20 = r20.text;
            if (!(typeof r20 === "string")) { block = 393; continue; }
            r21 = r17.set;
            r20 = r8.id;
            r8 = r8.item;
            r8 = r8.text;
            r8 = r8.length;
            r8 = Reflect.apply(r21, r17, [r20, r8]);
          case 393:
            r0 = r2 + r3;
            r8 = r19.length;
            r12 = r19;
            if (r0 < r8) { block = 143; continue; }
          case 412:
            r8 = globalThis;
            r14 = H.globalValue("Array");
            r26 = r12.length;
            r11 = void 0;
            r27 = r11;
            r10 = Reflect.construct(r14, [r26]);
            r11 = H.isObject(r10) ? r10 : r11;
            r8 = H.globalValue("Map");
            r10 = void 0;
            r27 = r10;
            r8 = Reflect.construct(r8, []);
            r10 = H.isObject(r8) ? r8 : r10;
            r8 = r12.length;
            r4 = r1 < r8;
            r0 = 0;
            r14 = 0;
            if (!r4) { block = 576; continue; }
          case 477:
            r11[r0] = r14;
            r16 = r10.set;
            r15 = r9[2];
            r8 = r15[r0];
            r8 = r8.id;
            r8 = Reflect.apply(r16, r10, [r8, r0]);
            r8 = r9[45];
            r17 = r8.current;
            r16 = r17.get;
            r8 = r15[r0];
            r8 = r8.id;
            r8 = Reflect.apply(r16, r17, [r8]);
            r1 = r0;
            r16 = r14;
            if (!(r8 == r6)) { block = 556; continue; }
            r18 = r9[53];
            r17 = r15[r1];
            r8 = Reflect.apply(r18, r5, [r17]);
          case 556:
            r14 = r16 + r8;
            r0 = r1 + r3;
            r8 = r15.length;
            r12 = r15;
            if (r0 < r8) { block = 477; continue; }
          case 576:
            r8 = {gen: null, rows: null, offsets: null, indexById: null};
            r8.gen = r13;
            r8.rows = r12;
            r8.offsets = r11;
            r8.indexById = r10;
            r9 = r9[52];
            r9.current = r8;
            return r8;
          case 614:
            return r7;
        }
      }
    }, env);
  }

  // F28372
  function make28372(env) {
    return H.capture(function fn28372(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = env;
            r9 = arg1;
            r5 = null;
            if (!(r9 == r5)) { block = 16; continue; }
            r9 = r10[2];
          case 16:
            r6 = arg2;
            r8 = r9.length;
            r7 = globalThis;
            r12 = H.globalValue("Number");
            r11 = r12.isFinite;
            r11 = Reflect.apply(r11, r12, [r6]);
            if (!r11) { block = 343; continue; }
            r1 = 0;
            if (r6 < r1) { block = 343; continue; }
            if (r6 >= r8) { block = 343; continue; }
            r8 = r10[2];
            if (r9 === r8) { block = 241; continue; }
            r4 = r1 < r6;
            r2 = 1;
            r3 = void 0;
            r0 = 0;
            r11 = 0;
            r12 = 0;
            if (!r4) { block = 159; continue; }
          case 93:
            r13 = r10[45];
            r15 = r13.current;
            r14 = r15.get;
            r13 = r9[r0];
            r13 = r13.id;
            r13 = Reflect.apply(r14, r15, [r13]);
            r1 = r0;
            r14 = r11;
            if (!(r13 == r5)) { block = 144; continue; }
            r16 = r10[53];
            r15 = r9[r1];
            r13 = Reflect.apply(r16, r3, [r15]);
          case 144:
            r11 = r14 + r13;
            r0 = r1 + r2;
            r12 = r11;
            if (r0 < r6) { block = 93; continue; }
          case 159:
            r11 = r10[45];
            r14 = r11.current;
            r13 = r14.get;
            r11 = r9[r6];
            r11 = r11.id;
            r11 = Reflect.apply(r13, r14, [r11]);
            if (!(r11 == r5)) { block = 204; continue; }
            r13 = r10[53];
            r9 = r9[r6];
            r11 = Reflect.apply(r13, r3, [r9]);
          case 204:
            r9 = {length: null, offset: null, index: null};
            r9.length = r11;
            r11 = r10[11];
            r11 = r11.current;
            r11 = r11 + r12;
            r9.offset = r11;
            r9.index = r6;
            return r9;
          case 241:
            r9 = r10[54];
            r3 = void 0;
            r9 = Reflect.apply(r9, r3, []);
            r9 = r9.offsets;
            r11 = r10[45];
            r13 = r11.current;
            r12 = r13.get;
            r11 = r8[r6];
            r11 = r11.id;
            r11 = Reflect.apply(r12, r13, [r11]);
            if (!(r11 == r5)) { block = 302; continue; }
            r12 = r10[53];
            r8 = r8[r6];
            r11 = Reflect.apply(r12, r3, [r8]);
          case 302:
            r8 = {length: null, offset: null, index: null};
            r8.length = r11;
            r10 = r10[11];
            r10 = r10.current;
            r9 = r9[r6];
            r9 = r10 + r9;
            r8.offset = r9;
            r8.index = r6;
            return r8;
          case 343:
            r8 = H.globalValue("Number");
            r7 = r8.isFinite;
            r8 = Reflect.apply(r7, r8, [r6]);
            r7 = 0;
            if (!r8) { block = 367; continue; }
            r7 = r6;
          case 367:
            r6 = {length: 0, offset: 0, index: null};
            r6.index = r7;
            return r6;
        }
      }
    }, env);
  }

  // F28373
  function make28373(env) {
    return H.capture(function fn28373(arg1) {
      const value = env[7];
      const get_nativeEvent = arg1.nativeEvent;
      const get_layout = get_nativeEvent.layout;
      const get_height = get_layout.height;
      value.current = get_height;
      return void 0;
    }, env);
  }

  // F28374
  function make28374(env) {
    return H.capture(function fn28374(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      r7 = env;
      r8 = r7[54];
      r4 = void 0;
      r13 = Reflect.apply(r8, r4, []);
      r8 = r13.offsets;
      r8 = r8.length;
      r2 = 0;
      if (!(r8 === r2)) {
        r16 = arg1;
        r18 = globalThis;
        r10 = H.globalValue("Math");
        r9 = r10.max;
        r17 = r7[7];
        r8 = r17.current;
        r8 = Reflect.apply(r9, r10, [r2, r8]);
        r1 = 2;
        r0 = r8 / r1;
        r10 = r16 + r0;
        r11 = r7[11];
        r8 = r11.current;
        if (!(r10 < r8)) {
          r8 = r13.offsets;
          r9 = r13.offsets;
          r9 = r9.length;
          r0 = 1;
          r3 = r9 - r0;
          r12 = r8[r3];
          r8 = r7[45];
          r19 = r8.current;
          r14 = r19.get;
          r15 = r7[2];
          r9 = r15.length;
          r3 = r9 - r0;
          r9 = r15[r3];
          r9 = r9.id;
          r9 = Reflect.apply(r14, r19, [r9]);
          r5 = null;
          if (!(!(r9 == r5))) {
            r19 = r7[53];
            r14 = r15.length;
            r0 = r14 - r0;
            r14 = r15[r0];
            r9 = Reflect.apply(r19, r4, [r14]);
          }
          r14 = r12 + r9;
          r9 = env.p;
          r12 = r9[0];
          r9 = r9[1];
          r9 = r9[7];
          r9 = Reflect.apply(r12, r4, [r9]);
          r12 = r9.locateRow;
          r9 = r13.offsets;
          r19 = H.globalValue("Math");
          r18 = r19.max;
          r17 = r17.current;
          r17 = Reflect.apply(r18, r19, [r2, r17]);
          r1 = r17 / r1;
          r17 = r16 + r1;
          r16 = r11.current;
          r1 = r17 - r16;
          r12 = Reflect.apply(r12, r4, [r9, r14, r1]);
          r9 = r12.index;
          r6 = r9 >= r2;
          r14 = void 0;
          if (r6) {
            r9 = r12.index;
            r14 = r15[r9];
          }
          if (!(r14)) {
            r9 = r7[22];
            r9.current = r5;
            return r4;
          }
          r15 = r8.current;
          r9 = r15.get;
          r8 = r14.id;
          r15 = Reflect.apply(r9, r15, [r8]);
          if (!(!(r15 == r5))) {
            r8 = r7[53];
            r15 = Reflect.apply(r8, r4, [r14]);
          }
          r9 = r7[22];
          r8 = {id: null, fromTop: null, abs: null, footer: false};
          r14 = r14.id;
          r8.id = r14;
          r14 = r12.within;
          r14 = r15 - r14;
          r8.fromTop = r14;
          r14 = r11.current;
          r15 = r13.offsets;
          r13 = r12.index;
          r13 = r15[r13];
          r13 = r14 + r13;
          r12 = r12.within;
          r12 = r13 + r12;
          r8.abs = r12;
          r9.current = r8;
          return r4;
        }
        r9 = r7[22];
        r8 = {id: null, fromTop: null, abs: null, footer: true};
        r12 = r7[2];
        r12 = r12[0];
        r12 = r12.id;
        r8.id = r12;
        r11 = r11.current;
        r2 = r11 - r10;
        r8.fromTop = r2;
        r8.abs = r10;
        r9.current = r8;
        return r4;
      }
      r7 = r7[22];
      r5 = null;
      r7.current = r5;
      return r4;
    }, env);
  }

  // F28375
  function make28375(env) {
    return H.capture(function fn28375() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[8];
              r6 = r0.current;
              r0 = r1[7];
              r14 = r0.current;
              r2 = r1[54];
              r0 = void 0;
              r7 = Reflect.apply(r2, r0, []);
              r2 = r1[22];
              r5 = r2.current;
              r3 = r1[9];
              r2 = r3.current;
              r4 = r1[17];
              r4.current = r6;
              r4 = r7.offsets;
              r8 = r4.length;
              r4 = 0;
              if (r8 === r4) { block = 1501; continue; }
              r9 = r1[5];
              r18 = null;
              r10 = r9 == r18;
              r8 = void 0;
              if (r10) { block = 98; continue; }
              r8 = Reflect.apply(r9, r0, []);
            case 98:
              handler = -1;
              if (r8) { block = 1468; continue; }
              r11 = void 0;
              if (!r5) { block = 130; continue; }
              r10 = r7.indexById;
              r9 = r10.get;
              r8 = r5.id;
              r11 = Reflect.apply(r9, r10, [r8]);
            case 130:
              handler = -1;
              r13 = r11 !== r0;
              r12 = void 0;
              if (!r13) { block = 147; continue; }
              r8 = r1[2];
              r12 = r8[r11];
            case 147:
              handler = -1;
              r10 = 0;
              if (!r12) { block = 192; continue; }
              r8 = r1[45];
              r15 = r8.current;
              r9 = r15.get;
              r8 = r12.id;
              r8 = Reflect.apply(r9, r15, [r8]);
              if (!(r8 == r18)) { block = 189; continue; }
              r9 = r1[53];
              r8 = Reflect.apply(r9, r0, [r12]);
            case 189:
              handler = -1;
              r10 = r8;
            case 192:
              handler = -1;
              r9 = 0;
              if (!r13) { block = 262; continue; }
              r9 = 0;
              if (!r5) { block = 262; continue; }
              r8 = r1[11];
              r8 = r8.current;
              r7 = r7.offsets;
              r7 = r7[r11];
              r8 = r8 + r7;
              r11 = r5.footer;
              r7 = 0;
              if (r11) { block = 239; continue; }
              r7 = r10;
            case 239:
              handler = -1;
              r8 = r8 + r7;
              r7 = r5.fromTop;
              r8 = r8 - r7;
              r7 = r5.abs;
              r9 = r8 - r7;
            case 262:
              handler = -1;
              r7 = env.p;
              r20 = r7[0];
              r19 = r7[1];
              r8 = r19[2];
              r8 = Reflect.apply(r20, r0, [r8]);
              r10 = r8.queueDockSpaceOf;
              r8 = r1[28];
              r12 = Reflect.apply(r10, r0, [r8]);
              r8 = r1[12];
              r10 = r8.current;
              r17 = r12 - r10;
              r11 = globalThis;
              r15 = H.globalValue("Math");
              r10 = r15.abs;
              r15 = Reflect.apply(r10, r15, [r17]);
              r10 = r7[7];
              if (!(r15 >= r10)) { block = 355; continue; }
              r16 = r1[13];
              r15 = r16.current;
              r15 = r15 + r17;
              r16.current = r15;
            case 355:
              handler = -1;
              r8.current = r12;
              r15 = H.globalValue("Math");
              r12 = r15.abs;
              r24 = r1[13];
              r8 = r24.current;
              r8 = Reflect.apply(r12, r15, [r8]);
              r23 = r8 >= r10;
              if (!r23) { block = 436; continue; }
              r12 = H.globalValue("Math");
              r8 = r12.sign;
              r12 = Reflect.apply(r8, r12, [r9]);
              r16 = H.globalValue("Math");
              r15 = r16.sign;
              r8 = r24.current;
              r8 = Reflect.apply(r15, r16, [r8]);
              r23 = r12 === r8;
            case 436:
              handler = -1;
              r8 = r1[20];
              r26 = r8.current;
              r15 = H.globalValue("Math");
              r12 = r15.abs;
              r12 = Reflect.apply(r12, r15, [r26]);
              r21 = 2;
              r25 = r12 >= r21;
              r12 = r25;
              if (!r25) { block = 494; continue; }
              r16 = H.globalValue("Math");
              r15 = r16.abs;
              r15 = Reflect.apply(r15, r16, [r9]);
              r12 = r15 >= r10;
            case 494:
              handler = -1;
              if (!r12) { block = 535; continue; }
              r16 = H.globalValue("Math");
              r15 = r16.sign;
              r16 = Reflect.apply(r15, r16, [r9]);
              r17 = H.globalValue("Math");
              r15 = r17.sign;
              r15 = Reflect.apply(r15, r17, [r26]);
              r12 = r16 === r15;
            case 535:
              handler = -1;
              if (!r25) { block = 575; continue; }
              if (r12) { block = 569; continue; }
              r15 = H.globalValue("Date");
              r12 = r15.now;
              r15 = Reflect.apply(r12, r15, []);
              r12 = r1[21];
              r12 = r12.current;
              if (!(r15 > r12)) { block = 575; continue; }
            case 569:
              handler = -1;
              r8.current = r4;
            case 575:
              handler = -1;
              r8 = r19[8];
              r8 = Reflect.apply(r20, r0, [r8]);
              r8 = r8.isProcessFolding;
              r22 = r1[4];
              r8 = Reflect.apply(r8, r0, [r22]);
              r16 = !r8;
              if (r8) { block = 628; continue; }
              r12 = r1[3];
              r17 = r12 == r18;
              r15 = void 0;
              if (r17) { block = 622; continue; }
              r15 = Reflect.apply(r12, r0, []);
            case 622:
              handler = -1;
              r12 = true;
              r16 = r15 === r12;
            case 628:
              handler = -1;
              r12 = r1[36];
              r12 = r12.current;
              r15 = r12 !== r18;
              if (r15) { block = 657; continue; }
              r12 = r1[39];
              r12 = r12.current;
              r15 = r12 !== r18;
            case 657:
              handler = -1;
              r17 = r7[15];
              r27 = r1[6];
              if (!r27) { block = 676; continue; }
              r12 = r7[8];
              r27 = r2 <= r12;
            case 676:
              handler = -1;
              r12 = {atBottom: null, held: null, anchoring: null, force: null, viewport: null, resolved: null};
              r12.atBottom = r27;
              r27 = r8;
              if (r8) { block = 699; continue; }
              r27 = r16;
            case 699:
              handler = -1;
              r12.held = r27;
              r12.anchoring = r15;
              if (r23) { block = 713; continue; }
              r23 = r25;
            case 713:
              handler = -1;
              r12.force = r23;
              r12.viewport = r14;
              r12.resolved = r13;
              r17 = Reflect.apply(r17, r0, [r9, r12]);
              r23 = H.globalValue("Math");
              r12 = r23.abs;
              r12 = Reflect.apply(r12, r23, [r9]);
              if (r12 >= r21) { block = 778; continue; }
              r23 = H.globalValue("Math");
              r12 = r23.abs;
              r12 = Reflect.apply(r12, r23, [r26]);
              if (r12 >= r21) { block = 778; continue; }
              if (!(r17 === r18)) { block = 941; continue; }
            case 778:
              handler = -1;
              r12 = r19[6];
              r12 = Reflect.apply(r20, r0, [r12]);
              r21 = r12.traceScroll;
              r12 = {s: null, skip: null, moved: null, footer: null, offset: null, atBottom: null, held: null, resolved: null};
              r23 = H.globalValue("String");
              r27 = Reflect.apply(r23, r0, [r22]);
              r25 = r27.slice;
              r23 = -6;
              r23 = Reflect.apply(r25, r27, [r23]);
              r12.s = r23;
              r23 = r17;
              if (!(r23 == r18)) { block = 841; continue; }
              r23 = "apply";
            case 841:
              handler = -1;
              r12.skip = r23;
              r25 = H.globalValue("Math");
              r23 = r25.round;
              r23 = Reflect.apply(r23, r25, [r9]);
              r12.moved = r23;
              r25 = H.globalValue("Math");
              r23 = r25.round;
              r23 = Reflect.apply(r23, r25, [r26]);
              r12.footer = r23;
              r25 = H.globalValue("Math");
              r23 = r25.round;
              r23 = Reflect.apply(r23, r25, [r2]);
              r12.offset = r23;
              r23 = r7[8];
              r23 = r2 <= r23;
              r12.atBottom = r23;
              if (r8) { block = 923; continue; }
              r8 = r16;
            case 923:
              handler = -1;
              r12.held = r8;
              r12.resolved = r13;
              r8 = "reconcile";
              r8 = Reflect.apply(r21, r0, [r8, r12]);
            case 941:
              handler = -1;
              r12 = H.globalValue("Math");
              r8 = r12.max;
              r6 = r6 - r14;
              r25 = Reflect.apply(r8, r12, [r4, r6]);
              r8 = r17 === r18;
              r6 = 0;
              if (!r8) { block = 1314; continue; }
              r23 = H.globalValue("Math");
              r21 = r23.min;
              r27 = H.globalValue("Math");
              r26 = r27.max;
              r12 = r2 + r9;
              r12 = Reflect.apply(r26, r27, [r4, r12]);
              r23 = Reflect.apply(r21, r23, [r25, r12]);
              r12 = r23 - r2;
              r3.current = r23;
              handler = 1087;
              r25 = r1[34];
              r26 = H.globalValue("Date");
              r21 = r26.now;
              r21 = Reflect.apply(r21, r26, []);
              r25.current = r21;
              r21 = r1[0];
              r26 = r21.current;
              if (r26 == r18) { block = 1085; continue; }
              r25 = r26.scrollToOffset;
              r21 = {offset: null, animated: false};
              r21.offset = r23;
              r21 = Reflect.apply(r25, r26, [r21]);
            case 1085:
              handler = 1087;
              block = 1089; continue;
            case 1087:
              handler = -1;
              r21 = caught;
            case 1089:
              handler = -1;
              r21 = r12 !== r4;
              if (!r21) { block = 1102; continue; }
              r24.current = r4;
            case 1102:
              handler = -1;
              if (r21) { block = 1134; continue; }
              r24 = H.globalValue("Math");
              r21 = r24.abs;
              r24 = Reflect.apply(r21, r24, [r9]);
              r21 = 8;
              r6 = r12;
              if (!(r24 >= r21)) { block = 1314; continue; }
            case 1134:
              handler = -1;
              r19 = r19[6];
              r19 = Reflect.apply(r20, r0, [r19]);
              r20 = r19.traceScroll;
              r19 = {s: null, moved: null, applied: null, offset: null, atBottom: null, anchor: null};
              r21 = H.globalValue("String");
              r24 = Reflect.apply(r21, r0, [r22]);
              r22 = r24.slice;
              r21 = -6;
              r21 = Reflect.apply(r22, r24, [r21]);
              r19.s = r21;
              r22 = H.globalValue("Math");
              r21 = r22.round;
              r21 = Reflect.apply(r21, r22, [r9]);
              r19.moved = r21;
              r22 = H.globalValue("Math");
              r21 = r22.round;
              r21 = Reflect.apply(r21, r22, [r12]);
              r19.applied = r21;
              r22 = H.globalValue("Math");
              r21 = r22.round;
              r21 = Reflect.apply(r21, r22, [r23]);
              r19.offset = r21;
              r21 = r7[8];
              r21 = r2 <= r21;
              r19.atBottom = r21;
              r18 = null;
              if (!r5) { block = 1297; continue; }
              r22 = H.globalValue("String");
              r21 = r5.id;
              r23 = Reflect.apply(r22, r0, [r21]);
              r22 = r23.slice;
              r21 = 18;
              r18 = Reflect.apply(r22, r23, [r4, r21]);
            case 1297:
              handler = -1;
              r19.anchor = r18;
              r18 = "apply";
              r18 = Reflect.apply(r20, r0, [r18, r19]);
              r6 = r12;
            case 1314:
              handler = -1;
              r12 = "held";
              if (!(r17 === r12)) { block = 1387; continue; }
              r12 = r7[16];
              r7 = {coastingHeld: null, anchoring: null, viewport: null, resolved: null};
              r7.coastingHeld = r16;
              r7.anchoring = r15;
              r7.viewport = r14;
              r7.resolved = r13;
              r12 = Reflect.apply(r12, r0, [r9, r7]);
              r7 = "coasting";
              if (!(r12 === r7)) { block = 1387; continue; }
              r12 = r1[24];
              r7 = r12.current;
              r7 = r7 + r9;
              r12.current = r7;
            case 1387:
              handler = -1;
              r7 = r1[23];
              if (!r8) { block = 1418; continue; }
              r12 = H.globalValue("Math");
              r11 = r12.abs;
              r9 = r9 - r6;
              r9 = Reflect.apply(r11, r12, [r9]);
              r8 = r9 >= r10;
            case 1418:
              handler = -1;
              r7.current = r8;
              r7 = r7.current;
              if (!r7) { block = 1435; continue; }
              if (r5) { block = 1451; continue; }
            case 1435:
              handler = -1;
              r7 = r1[55];
              r3 = r3.current;
              r3 = Reflect.apply(r7, r0, [r3]);
              block = 1466; continue;
            case 1451:
              handler = -1;
              r3 = r5.abs;
              r3 = r3 + r6;
              r5.abs = r3;
            case 1466:
              handler = -1;
              return r0;
            case 1468:
              handler = -1;
              r3 = r1[24];
              r3.current = r4;
              r4 = r1[23];
              r3 = false;
              r4.current = r3;
              r1 = r1[55];
              r1 = Reflect.apply(r1, r0, [r2]);
              return r0;
            case 1501:
              handler = -1;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F28376
  function make28376(env) {
    return H.capture(function fn28376(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = env;
      r9 = arg2;
      r3 = r2[8];
      r3.current = r9;
      r4 = r2[32];
      r6 = globalThis;
      r5 = H.globalValue("Date");
      r3 = r5.now;
      r3 = Reflect.apply(r3, r5, []);
      r4.current = r3;
      r3 = r2[9];
      r5 = r3.current;
      r4 = env.p;
      r1 = r4[8];
      if (!(!(r5 <= r1))) {
        r7 = r4[0];
        r5 = r4[1];
        r5 = r5[1];
        r1 = void 0;
        r5 = Reflect.apply(r7, r1, [r5]);
        r5 = r5.discardReadingDebt;
        r5 = Reflect.apply(r5, r1, []);
      }
      r5 = r4[0];
      r4 = r4[1];
      r4 = r4[6];
      r1 = void 0;
      r4 = Reflect.apply(r5, r1, [r4]);
      r5 = r4.traceScroll;
      r4 = {s: null, height: null, offset: null};
      r8 = H.globalValue("String");
      r7 = r2[4];
      r8 = Reflect.apply(r8, r1, [r7]);
      r7 = r8.slice;
      r0 = -6;
      r7 = Reflect.apply(r7, r8, [r0]);
      r4.s = r7;
      r8 = H.globalValue("Math");
      r7 = r8.round;
      r7 = Reflect.apply(r7, r8, [r9]);
      r4.height = r7;
      r7 = H.globalValue("Math");
      r6 = r7.round;
      r3 = r3.current;
      r3 = Reflect.apply(r6, r7, [r3]);
      r4.offset = r3;
      r3 = "size";
      r3 = Reflect.apply(r5, r1, [r3, r4]);
      r2 = r2[18];
      r2 = Reflect.apply(r2, r1, []);
      return r1;
    }, env);
  }

  // F28377
  function make28377(env) {
    return H.capture(function fn28377() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[24];
              r10 = r0.current;
              r5 = 0;
              r0.current = r5;
              r0 = r1[7];
              r8 = r0.current;
              if (r10 === r5) { block = 388; continue; }
              if (r8 <= r5) { block = 388; continue; }
              r3 = r1[9];
              r4 = r3.current;
              r0 = env.p;
              r2 = r0[8];
              if (r4 <= r2) { block = 384; continue; }
              r2 = globalThis;
              r7 = H.globalValue("Math");
              r6 = r7.max;
              r4 = r1[8];
              r4 = r4.current;
              r4 = r4 - r8;
              r9 = Reflect.apply(r6, r7, [r5, r4]);
              r6 = r3.current;
              r8 = H.globalValue("Math");
              r7 = r8.min;
              r12 = H.globalValue("Math");
              r11 = r12.max;
              r4 = r6 + r10;
              r4 = Reflect.apply(r11, r12, [r5, r4]);
              r4 = Reflect.apply(r7, r8, [r9, r4]);
              r9 = r4 - r6;
              if (r9 === r5) { block = 380; continue; }
              r6 = r0[0];
              r0 = r0[1];
              r5 = r0[6];
              r0 = void 0;
              r5 = Reflect.apply(r6, r0, [r5]);
              r7 = r5.traceScroll;
              r6 = {s: null, debt: null, applied: null, offset: null};
              r8 = H.globalValue("String");
              r5 = r1[4];
              r11 = Reflect.apply(r8, r0, [r5]);
              r8 = r11.slice;
              r5 = -6;
              r5 = Reflect.apply(r8, r11, [r5]);
              r6.s = r5;
              r8 = H.globalValue("Math");
              r5 = r8.round;
              r5 = Reflect.apply(r5, r8, [r10]);
              r6.debt = r5;
              r8 = H.globalValue("Math");
              r5 = r8.round;
              r5 = Reflect.apply(r5, r8, [r9]);
              r6.applied = r5;
              r8 = H.globalValue("Math");
              r5 = r8.round;
              r5 = Reflect.apply(r5, r8, [r4]);
              r6.offset = r5;
              r5 = "coast";
              r5 = Reflect.apply(r7, r0, [r5, r6]);
              r3.current = r4;
              r3 = r1[55];
              r3 = Reflect.apply(r3, r0, [r4]);
              handler = 376;
              r3 = r1[34];
              r5 = H.globalValue("Date");
              r2 = r5.now;
              r2 = Reflect.apply(r2, r5, []);
              r3.current = r2;
              r1 = r1[0];
              r3 = r1.current;
              r1 = null;
              if (r3 == r1) { block = 374; continue; }
              r2 = r3.scrollToOffset;
              r1 = {offset: null, animated: false};
              r1.offset = r4;
              r1 = Reflect.apply(r2, r3, [r1]);
            case 374:
              handler = 376;
              block = 378; continue;
            case 376:
              handler = -1;
              r1 = caught;
            case 378:
              handler = -1;
              return r0;
            case 380:
              handler = -1;
              r0 = void 0;
              return r0;
            case 384:
              handler = -1;
              r0 = void 0;
              return r0;
            case 388:
              handler = -1;
              r0 = void 0;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F28378
  function make28378(env) {
    return H.capture(function fn28378() {
      const value = env[30];
      return value.current;
    }, env);
  }

  // F28379
  function make28379(env) {
    return H.capture(function fn28379() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = arguments[0];
              r0 = void 0;
              if (!(r5 === r0)) { block = 11; continue; }
              r5 = true;
            case 11:
              handler = -1;
              r6 = env;
              r1 = r6[42];
              r1 = Reflect.apply(r1, r0, []);
              r1 = r6[23];
              r2 = false;
              r1.current = r2;
              r3 = r6[1];
              if (!r3) { block = 49; continue; }
              r1 = null;
              r3.current = r1;
            case 49:
              handler = -1;
              r8 = r6[9];
              r4 = r8.current;
              r1 = env.p;
              r3 = r1[8];
              r4 = r4 <= r3;
              if (!r5) { block = 105; continue; }
              if (r4) { block = 105; continue; }
              r7 = r1[0];
              r3 = r1[1];
              r3 = r3[1];
              r3 = Reflect.apply(r7, r0, [r3]);
              r7 = r3.setReadingAnchoring;
              r3 = true;
              r3 = Reflect.apply(r7, r0, [r3]);
            case 105:
              handler = -1;
              r3 = r6[29];
              r3.current = r5;
              r3 = r6[27];
              r7 = r3.current;
              r7.away = r2;
              r7 = r6[25];
              r7 = Reflect.apply(r7, r0, [r2]);
              r9 = r6[24];
              r7 = 0;
              r9.current = r7;
              r8.current = r7;
              r3 = r3.current;
              r9 = true;
              r3.atBottom = r9;
              r3 = r6[26];
              r3 = Reflect.apply(r3, r0, [r9]);
              r9 = r6[28];
              r3 = 1;
              r9.value = r3;
              r3 = r6[55];
              r3 = Reflect.apply(r3, r0, [r7]);
              r3 = r1[0];
              r1 = r1[1];
              r7 = r1[6];
              r7 = Reflect.apply(r3, r0, [r7]);
              r10 = r7.traceScroll;
              r9 = {s: null, animated: null, from: null};
              r7 = globalThis;
              r12 = H.globalValue("String");
              r11 = r6[4];
              r13 = Reflect.apply(r12, r0, [r11]);
              r12 = r13.slice;
              r11 = -6;
              r11 = Reflect.apply(r12, r13, [r11]);
              r9.s = r11;
              r9.animated = r5;
              r12 = H.globalValue("Math");
              r11 = r12.round;
              r8 = r8.current;
              r8 = Reflect.apply(r11, r12, [r8]);
              r9.from = r8;
              r8 = "toBottom";
              r8 = Reflect.apply(r10, r0, [r8, r9]);
              handler = 379;
              r8 = r6[34];
              r9 = H.globalValue("Date");
              r7 = r9.now;
              r7 = Reflect.apply(r7, r9, []);
              r8.current = r7;
              r6 = r6[0];
              r8 = r6.current;
              r6 = null;
              if (r8 == r6) { block = 377; continue; }
              r7 = r8.scrollToOffset;
              r6 = {offset: 0, animated: null};
              r6.animated = r5;
              r6 = Reflect.apply(r7, r8, [r6]);
            case 377:
              handler = 379;
              block = 381; continue;
            case 379:
              handler = -1;
              r6 = caught;
            case 381:
              handler = -1;
              if (!r5) { block = 387; continue; }
              if (!r4) { block = 407; continue; }
            case 387:
              handler = -1;
              r1 = r1[1];
              r1 = Reflect.apply(r3, r0, [r1]);
              r1 = r1.setReadingAnchoring;
              r1 = Reflect.apply(r1, r0, [r2]);
            case 407:
              handler = -1;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F28380
  function make28380(env) {
    return H.capture(function fn28380(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r1 = arg1;
              r1 = r1.nativeEvent;
              r4 = r1.contentOffset;
              r8 = r1.contentSize;
              r10 = r1.layoutMeasurement;
              r9 = globalThis;
              r2 = H.globalValue("Date");
              r1 = r2.now;
              r5 = Reflect.apply(r1, r2, []);
              r6 = r0[9];
              r11 = r6.current;
              r3 = r0[31];
              r1 = r3.current;
              if (!r1) { block = 238; continue; }
              r12 = r0[35];
              r2 = r12.current;
              r1 = null;
              if (!(r2 === r1)) { block = 96; continue; }
              r1 = r6.current;
              r12.current = r1;
            case 96:
              handler = -1;
              r13 = H.globalValue("Math");
              r7 = r13.max;
              r2 = r8.height;
              r1 = r10.height;
              r1 = r2 - r1;
              r2 = 0;
              r7 = Reflect.apply(r7, r13, [r2, r1]);
              r16 = H.globalValue("Math");
              r15 = r16.max;
              r17 = H.globalValue("Math");
              r14 = r17.min;
              r1 = env.p;
              r13 = r1[3];
              r14 = Reflect.apply(r14, r17, [r13, r7]);
              r13 = 2;
              r14 = Reflect.apply(r15, r16, [r13, r14]);
              r13 = r4.y;
              r12 = r12.current;
              r12 = r12 + r14;
              if (r13 > r12) { block = 226; continue; }
              if (!(r7 > r2)) { block = 238; continue; }
              r2 = r4.y;
              r1 = r1[4];
              r1 = r7 - r1;
              if (!(r2 >= r1)) { block = 238; continue; }
              r2 = r0[30];
              r1 = true;
              r2.current = r1;
              block = 238; continue;
            case 226:
              handler = -1;
              r2 = r0[30];
              r1 = true;
              r2.current = r1;
            case 238:
              handler = -1;
              r1 = r0[32];
              r1 = r1.current;
              r2 = r5 - r1;
              r1 = r0[33];
              r1 = r1.current;
              r7 = r5 - r1;
              r1 = r0[34];
              r1 = r1.current;
              r5 = r5 - r1;
              r13 = r10.height;
              if (r13) { block = 287; continue; }
              r13 = 0;
            case 287:
              handler = -1;
              r1 = 1500;
              r7 = r7 <= r1;
              if (!r7) { block = 312; continue; }
              r12 = r0[30];
              r12 = r12.current;
              r7 = !r12;
            case 312:
              handler = -1;
              r12 = r3.current;
              if (r12) { block = 640; continue; }
              r12 = r0[29];
              r12 = r12.current;
              if (r12) { block = 640; continue; }
              if (r7) { block = 640; continue; }
              if (r5 <= r1) { block = 640; continue; }
              r1 = 600;
              if (!(r2 <= r1)) { block = 640; continue; }
              r12 = H.globalValue("Math");
              r7 = r12.max;
              r2 = env.p;
              r5 = r2[11];
              r1 = 0.75;
              r1 = r13 * r1;
              r1 = Reflect.apply(r7, r12, [r5, r1]);
              if (!(r11 > r1)) { block = 640; continue; }
              r5 = r4.y;
              r1 = r2[8];
              if (!(r5 <= r1)) { block = 640; continue; }
              r6.current = r11;
              r5 = r0[55];
              r1 = void 0;
              r5 = Reflect.apply(r5, r1, [r11]);
              r7 = r2[0];
              r5 = r2[1];
              r5 = r5[6];
              r5 = Reflect.apply(r7, r1, [r5]);
              r12 = r5.traceScroll;
              r7 = {s: null, from: null, to: null};
              r13 = H.globalValue("String");
              r5 = r0[4];
              r14 = Reflect.apply(r13, r1, [r5]);
              r13 = r14.slice;
              r5 = -6;
              r5 = Reflect.apply(r13, r14, [r5]);
              r7.s = r5;
              r14 = H.globalValue("Math");
              r13 = r14.round;
              r5 = r4.y;
              r5 = Reflect.apply(r13, r14, [r5]);
              r7.from = r5;
              r13 = H.globalValue("Math");
              r5 = r13.round;
              r5 = Reflect.apply(r5, r13, [r11]);
              r7.to = r5;
              r5 = "restoreSnap";
              r5 = Reflect.apply(r12, r1, [r5, r7]);
              r5 = r2[0];
              r2 = r2[1];
              r2 = r2[1];
              r2 = Reflect.apply(r5, r1, [r2]);
              r2 = r2.discardReadingDebt;
              r2 = Reflect.apply(r2, r1, []);
              handler = 636;
              r2 = r0[0];
              r7 = r2.current;
              r2 = null;
              if (r7 == r2) { block = 634; continue; }
              r5 = r7.scrollToOffset;
              r2 = {offset: null, animated: false};
              r2.offset = r11;
              r2 = Reflect.apply(r5, r7, [r2]);
            case 634:
              handler = 636;
              block = 638; continue;
            case 636:
              handler = -1;
              r2 = caught;
            case 638:
              handler = -1;
              return r1;
            case 640:
              handler = -1;
              r1 = r0[14];
              r5 = r1.current;
              r2 = null;
              if (!(r5 === r2)) { block = 667; continue; }
              r5 = r0[23];
              r5 = r5.current;
              if (!r5) { block = 748; continue; }
            case 667:
              handler = -1;
              r5 = r0[22];
              r7 = r5.current;
              if (!r7) { block = 748; continue; }
              r11 = r5.current;
              r12 = r11.fromTop;
              r13 = r4.y;
              r7 = r6.current;
              r7 = r13 - r7;
              r7 = r12 - r7;
              r11.fromTop = r7;
              r7 = r5.current;
              r11 = r7.abs;
              r12 = r4.y;
              r5 = r6.current;
              r5 = r12 - r5;
              r5 = r11 + r5;
              r7.abs = r5;
            case 748:
              handler = -1;
              r5 = r4.y;
              r6.current = r5;
              r11 = H.globalValue("Math");
              r7 = r11.abs;
              r12 = r4.y;
              r6 = r0[10];
              r5 = r6.current;
              r5 = r12 - r5;
              r7 = Reflect.apply(r7, r11, [r5]);
              r5 = 8;
              if (!(r7 > r5)) { block = 981; continue; }
              r5 = r4.y;
              r6.current = r5;
              r5 = env.p;
              r6 = r5[0];
              r5 = r5[1];
              r5 = r5[6];
              r7 = void 0;
              r5 = Reflect.apply(r6, r7, [r5]);
              r6 = r5.traceScroll;
              r5 = {s: null, offset: null, viewport: null, contentH: null, dragging: null};
              r12 = H.globalValue("String");
              r11 = r0[4];
              r13 = Reflect.apply(r12, r7, [r11]);
              r12 = r13.slice;
              r11 = -6;
              r11 = Reflect.apply(r12, r13, [r11]);
              r5.s = r11;
              r13 = H.globalValue("Math");
              r12 = r13.round;
              r11 = r4.y;
              r11 = Reflect.apply(r12, r13, [r11]);
              r5.offset = r11;
              r12 = H.globalValue("Math");
              r11 = r12.round;
              r10 = r10.height;
              r10 = Reflect.apply(r11, r12, [r10]);
              r5.viewport = r10;
              r10 = H.globalValue("Math");
              r9 = r10.round;
              r8 = r8.height;
              r8 = Reflect.apply(r9, r10, [r8]);
              r5.contentH = r8;
              r3 = r3.current;
              r5.dragging = r3;
              r3 = "scroll";
              r3 = Reflect.apply(r6, r7, [r3, r5]);
            case 981:
              handler = -1;
              r1 = r1.current;
              if (!(r1 === r2)) { block = 1018; continue; }
              r1 = r0[23];
              r1 = r1.current;
              if (r1) { block = 1018; continue; }
              r3 = r0[55];
              r2 = r4.y;
              r1 = void 0;
              r1 = Reflect.apply(r3, r1, [r2]);
            case 1018:
              handler = -1;
              r2 = r4.y;
              r3 = env.p;
              r1 = r3[10];
              r6 = r2 <= r1;
              r2 = r0[28];
              r1 = r2.value;
              r5 = 1;
              r1 = r1 === r5;
              if (r6 === r1) { block = 1068; continue; }
              r1 = 0;
              if (!r6) { block = 1062; continue; }
              r1 = r5;
            case 1062:
              handler = -1;
              r2.value = r1;
            case 1068:
              handler = -1;
              r1 = r0[27];
              r2 = r1.current;
              r2 = r2.atBottom;
              if (r2 === r6) { block = 1109; continue; }
              r2 = r1.current;
              r2.atBottom = r6;
              r5 = r0[26];
              r2 = void 0;
              r2 = Reflect.apply(r5, r2, [r6]);
            case 1109:
              handler = -1;
              r2 = r0[29];
              r5 = r2.current;
              if (!r5) { block = 1172; continue; }
              r6 = r4.y;
              r5 = r3[11];
              if (!(r6 <= r5)) { block = 1172; continue; }
              r7 = false;
              r2.current = r7;
              r8 = r3[0];
              r5 = r3[1];
              r5 = r5[1];
              r6 = void 0;
              r5 = Reflect.apply(r8, r6, [r5]);
              r5 = r5.setReadingAnchoring;
              r5 = Reflect.apply(r5, r6, [r7]);
            case 1172:
              handler = -1;
              r5 = r2.current;
              r2 = !r5;
              if (r5) { block = 1196; continue; }
              r4 = r4.y;
              r3 = r3[11];
              r2 = r4 > r3;
            case 1196:
              handler = -1;
              r3 = r1.current;
              r3 = r3.away;
              if (r3 === r2) { block = 1233; continue; }
              r1 = r1.current;
              r1.away = r2;
              r1 = r0[25];
              r0 = void 0;
              r0 = Reflect.apply(r1, r0, [r2]);
            case 1233:
              handler = -1;
              r0 = void 0;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F28381
  function make28381(env) {
    return H.capture(function fn28381() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = env;
      r5 = r4[42];
      r1 = void 0;
      r5 = Reflect.apply(r5, r1, []);
      r5 = r4[1];
      if (r5) {
        r2 = null;
        r5.current = r2;
      }
      r5 = env.p;
      r6 = r5[0];
      r5 = r5[1];
      r5 = r5[1];
      r5 = Reflect.apply(r6, r1, [r5]);
      r5 = r5.setReadingAnchoring;
      r2 = false;
      r5 = Reflect.apply(r5, r1, [r2]);
      r5 = r4[31];
      r3 = true;
      r5.current = r3;
      r6 = r4[33];
      r5 = globalThis;
      r7 = H.globalValue("Date");
      r5 = r7.now;
      r5 = Reflect.apply(r5, r7, []);
      r6.current = r5;
      r5 = r4[30];
      r5.current = r2;
      r5 = r4[35];
      r3 = null;
      r5.current = r3;
      r5 = r4[24];
      r0 = 0;
      r5.current = r0;
      r4 = r4[29];
      r4.current = r2;
      return r1;
    }, env);
  }

  // F28382
  function make28382(env) {
    return H.capture(function fn28382() {
      const value = env[31];
      value.current = false;
      const value2 = env[33];
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value3 = Reflect.apply(get_now, global_Date, []);
      value2.current = value3;
      return void 0;
    }, env);
  }

  // F28383
  function make28383(env) {
    return H.capture(function fn28383() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[1];
      if (r3) {
        r4 = r3.current;
        r0 = null;
        if (!(r4 === r0)) {
          r3.current = r0;
          r2 = r2[56];
          r1 = false;
          r0 = void 0;
          r2 = Reflect.apply(r2, r0, [r1]);
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F28384
  function make28384(env) {
    return H.capture(function fn28384(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r3 = H.scope(env);
              r4 = arg1;
              r3[0] = r4;
              r1 = r2[38];
              r0 = true;
              r1.current = r0;
              r0 = r2[0];
              r6 = r0.current;
              r7 = globalThis;
              r5 = H.globalValue("Math");
              r1 = r5.max;
              r0 = r2[8];
              r8 = r0.current;
              r0 = r2[7];
              r0 = r0.current;
              r0 = r8 - r0;
              r9 = 0;
              r10 = Reflect.apply(r1, r5, [r9, r0]);
              r0 = r2[36];
              r5 = r0.current;
              r1 = null;
              if (r5 === r1) { block = 267; continue; }
              r8 = r2[37];
              r12 = r8.current;
              r5 = env.p;
              r11 = r5[5];
              if (r12 >= r11) { block = 257; continue; }
              r12 = r8.current;
              r11 = 1;
              r12 = r12 + r11;
              r8.current = r12;
              r12 = r8.current;
              r14 = H.globalValue("Math");
              r13 = r14.max;
              r15 = r4.averageItemLength;
              r8 = r4.index;
              r8 = r15 * r8;
              r8 = Reflect.apply(r13, r14, [r9, r8]);
              r5 = r5[6];
              r5 = r5 * r12;
              r5 = r11 + r5;
              r13 = r8 * r5;
              handler = 237;
              if (r6 == r1) { block = 235; continue; }
              r8 = r6.scrollToOffset;
              r5 = {offset: null, animated: false};
              r12 = H.globalValue("Math");
              r11 = r12.min;
              r11 = Reflect.apply(r11, r12, [r13, r10]);
              r5.offset = r11;
              r5 = Reflect.apply(r8, r6, [r5]);
            case 235:
              handler = 237;
              block = 239; continue;
            case 237:
              handler = -1;
              r5 = caught;
            case 239:
              handler = -1;
              r11 = r2[41];
              r5 = void 0;
              r8 = make34786(r3);
              r8 = Reflect.apply(r11, r5, [r8]);
              return r5;
            case 257:
              handler = -1;
              r0.current = r1;
              r0 = void 0;
              return r0;
            case 267:
              handler = -1;
              r0 = r2[39];
              r5 = r0.current;
              r11 = 1;
              r8 = r11;
              if (!r5) { block = 312; continue; }
              r13 = r5.index;
              r12 = r4.index;
              r8 = r11;
              if (!(r13 === r12)) { block = 312; continue; }
              r5 = r5.attempts;
              r8 = r5 + r11;
            case 312:
              handler = -1;
              r5 = 2;
              if (r8 > r5) { block = 447; continue; }
              r5 = {index: null, attempts: null};
              r11 = r4.index;
              r5.index = r11;
              r5.attempts = r8;
              r0.current = r5;
              r8 = H.globalValue("Math");
              r5 = r8.max;
              r11 = r4.averageItemLength;
              r4 = r4.index;
              r4 = r11 * r4;
              r9 = Reflect.apply(r5, r8, [r9, r4]);
              handler = 427;
              if (r6 == r1) { block = 425; continue; }
              r5 = r6.scrollToOffset;
              r4 = {offset: null, animated: false};
              r8 = H.globalValue("Math");
              r7 = r8.min;
              r7 = Reflect.apply(r7, r8, [r9, r10]);
              r4.offset = r7;
              r4 = Reflect.apply(r5, r6, [r4]);
            case 425:
              handler = 427;
              block = 429; continue;
            case 427:
              handler = -1;
              r4 = caught;
            case 429:
              handler = -1;
              r4 = r2[41];
              r2 = void 0;
              r3 = make34785(r3);
              r3 = Reflect.apply(r4, r2, [r3]);
              return r2;
            case 447:
              handler = -1;
              r0.current = r1;
              r0 = void 0;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34781
  function make34781(env) {
    return H.capture(function fn34781() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r3 = r2[14];
            r0 = null;
            r3.current = r0;
            r4 = r2[16];
            r3 = r4.current;
            r3 = Reflect.apply(r3, r4, []);
            r3 = r2[47];
            r4 = r3.current;
            if (!r4) { block = 97; continue; }
            r0 = false;
            r3.current = r0;
            r3 = env.p;
            r4 = r3[0];
            r3 = r3[1];
            r3 = r3[3];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r3 = r3.splitMotionMoving;
            r3 = Reflect.apply(r3, r0, []);
            if (r3) { block = 101; continue; }
            r4 = r2[46];
            r3 = make37749(r0);
            r3 = Reflect.apply(r4, r0, [r3]);
          case 97:
            r1 = void 0;
            return r1;
          case 101:
            r2 = r2[15];
            r1 = true;
            r2.current = r1;
            return r0;
        }
      }
    }, env);
  }

  // F34782 · flush
  function make34782(env) {
    return H.capture(function flush() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env.p;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[3];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r2 = r2.splitMotionMoving;
      r2 = Reflect.apply(r2, r0, []);
      if (!(r2)) {
        r2 = env;
        r3 = r2[15];
        r4 = r3.current;
        if (r4) {
          r1 = false;
          r3.current = r1;
          r3 = r2[46];
          r2 = make37750(r0);
          r2 = Reflect.apply(r3, r0, [r2]);
          return r0;
        }
      }
      return r0;
    }, env);
  }

  // F34783
  function make34783(env) {
    return H.capture(function fn34783() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[40];
      r4 = r3.current;
      r0 = null;
      if (!(r4 === r0)) {
        r4 = globalThis;
        r4 = H.globalValue("cancelAnimationFrame");
        r3 = r3.current;
        r1 = void 0;
        r3 = Reflect.apply(r4, r1, [r3]);
      }
      r2 = r2[14];
      r3 = r2.current;
      if (!(r3 === r0)) {
        r3 = globalThis;
        r3 = H.globalValue("cancelAnimationFrame");
        r2 = r2.current;
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
      }
      r2 = env.p;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[1];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r2 = r2.setReadingAnchoring;
      r1 = false;
      r2 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F34784
  function make34784(env) {
    return H.capture(function fn34784() {
      const get_p = env.p;
      const value = get_p[40];
      value.current = null;
      const value2 = env[0];
      value2();
      return void 0;
    }, env);
  }

  // F34785
  function make34785(env) {
    return H.capture(function fn34785() {
      const get_p = env.p;
      const value = get_p[43];
      const value2 = env[0];
      const get_index = value2.index;
      return value(get_index, false);
    }, env);
  }

  // F34786
  function make34786(env) {
    return H.capture(function fn34786() {
      const get_p = env.p;
      const value = get_p[43];
      const value2 = env[0];
      const get_index = value2.index;
      return value(get_index, false);
    }, env);
  }

  // F37749
  function make37749(env) {
    return H.capture(function fn37749(arg1) {
      return arg1 + 1;
    }, env);
  }

  // F37750
  function make37750(env) {
    return H.capture(function fn37750(arg1) {
      return arg1 + 1;
    }, env);
  }

  return make2680(void 0);
};
