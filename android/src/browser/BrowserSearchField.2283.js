// Metro 2283 · BrowserSearchField
module.exports = function(H) {
  // F2284
  function make2284(env) {
    return H.capture(function module2283(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make16055(scope);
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
      const get_default3 = imported6.default;
      const value10 = dependencies[5];
      const imported7 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[5] = value11;
      const value12 = dependencies[4];
      const imported8 = metroRequire(value12);
      const get_default4 = imported8.default;
      const value13 = dependencies[6];
      const imported9 = metroRequire(value13);
      const value14 = Reflect.apply(get_default4, imported8, [imported9]);
      scope[6] = value14;
      const value15 = dependencies[4];
      const imported10 = metroRequire(value15);
      const get_default5 = imported10.default;
      const value16 = dependencies[7];
      const imported11 = metroRequire(value16);
      const value17 = Reflect.apply(get_default5, imported10, [imported11]);
      scope[7] = value17;
      const value18 = dependencies[8];
      const imported12 = metroRequire(value18);
      scope[8] = imported12;
      scope[9] = 50;
      scope[10] = 31;
      scope[11] = 8;
      const get_08 = 0.08;
      scope[12] = get_08;
      scope[13] = 100;
      scope[14] = 120;
      const value19 = {};
      const get_StyleSheet = imported3.StyleSheet;
      const get_absoluteFill = get_StyleSheet.absoluteFill;
      H.spread(value19, get_absoluteFill);
      H.own(value19, "alignItems", "center");
      H.own(value19, "justifyContent", "center");
      scope[15] = value19;
      const value20 = {code: "(function BrowserSearchFieldTsx1(){let[CLOSED_HEIGHT,OPEN_HEIGHT,move,closedY,openY,closedShadowOpacity,OPEN_SHADOW_OPACITY,shadowRadius]=this.__closure;return{height:CLOSED_HEIGHT+(OPEN_HEIGHT-CLOSED_HEIGHT)*move.value,transform:[{translateY:closedY+(openY-closedY)*move.value}],shadowOpacity:closedShadowOpacity+(OPEN_SHADOW_OPACITY-closedShadowOpacity)*move.value,shadowRadius:shadowRadius};})"};
      scope[16] = value20;
      const value21 = {code: "(function BrowserSearchFieldTsx2(){let[fade]=this.__closure;return{opacity:1-fade.value};})"};
      scope[17] = value21;
      const value22 = {code: "(function BrowserSearchFieldTsx3(){let[fade]=this.__closure;return{opacity:fade.value};})"};
      scope[18] = value22;
      const value23 = {code: "(function BrowserSearchFieldTsx4(){let[fade]=this.__closure;return{opacity:fade.value};})"};
      scope[19] = value23;
      return void 0;
    }, env);
  }

  // F16055 · BrowserSearchField
  function make16055(env) {
    return H.capture(function BrowserSearchField(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, step;
      r34 = env;
      r22 = H.scope(env);
      r10 = arg1;
      r16 = r10.open;
      r22[0] = r16;
      r28 = r10.onOpen;
      r19 = r10.onSubmit;
      r22[1] = r19;
      r23 = r10.recents;
      r22[2] = r23;
      r24 = r10.topInset;
      r22[3] = r24;
      r14 = r10.bottomInset;
      r20 = r10.onClose;
      r5 = void 0;
      r22[4] = r5;
      r22[5] = r5;
      r22[6] = r5;
      r22[7] = r5;
      r22[8] = r5;
      r22[9] = r5;
      r22[10] = r5;
      r22[11] = r5;
      r22[12] = r5;
      r22[13] = r5;
      r22[14] = r5;
      r22[15] = r5;
      r22[16] = r5;
      r22[17] = r5;
      r22[18] = r5;
      r22[19] = r5;
      r22[20] = r5;
      r22[21] = r5;
      r41 = r34[0];
      r37 = r34[1];
      r10 = r37[9];
      r10 = Reflect.apply(r41, r5, [r10]);
      r10 = r10.useTheme;
      r10 = Reflect.apply(r10, r5, []);
      r42 = r10.colors;
      r22[4] = r42;
      r15 = r10.mode;
      r10 = r37[10];
      r10 = Reflect.apply(r41, r5, [r10]);
      r10 = r10.useT;
      r39 = Reflect.apply(r10, r5, []);
      r22[5] = r39;
      r10 = r37[11];
      r10 = Reflect.apply(r41, r5, [r10]);
      r10 = r10.useReduceMotionPreference;
      r10 = Reflect.apply(r10, r5, []);
      r7 = false;
      r6 = r10 !== r7;
      r22[6] = r6;
      r10 = r37[12];
      r10 = Reflect.apply(r41, r5, [r10]);
      r10 = r10.useWindowSize;
      r10 = Reflect.apply(r10, r5, []);
      r21 = r10.height;
      r17 = r34[2];
      r10 = r17.useRef;
      r9 = null;
      r36 = Reflect.apply(r10, r5, [r9]);
      r22[7] = r36;
      r11 = r17.useState;
      r10 = "";
      r12 = Reflect.apply(r11, r5, [r10]);
      r11 = r12;
      r10 = H.begin(r11);
      r12 = r11;
      step = H.next(r10); if (step) { r12 = step.value; } else { r10 = r12 = void 0; };
      r13 = r10;
      r7 = r13 === r5;
      r33 = void 0;
      if (!(r7)) {
        r33 = r12;
      }
      r22[8] = r33;
      r27 = void 0;
      if (!(r7)) {
        step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
        r12 = r10;
        r8 = r12 === r5;
        r27 = void 0;
        r7 = r8;
        if (!(r8)) {
          r27 = r11;
          r7 = r8;
        }
      }
      r22[9] = r27;
      if (!(r7)) {
        H.close(r10, false);
      }
      r10 = r17.useState;
      r11 = Reflect.apply(r10, r5, [r9]);
      r13 = r11;
      r10 = H.begin(r13);
      r11 = r13;
      step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
      r12 = r10;
      r7 = r12 === r5;
      r12 = void 0;
      if (!(r7)) {
        r12 = r11;
      }
      r11 = void 0;
      if (!(r7)) {
        step = H.next(r10); if (step) { r13 = step.value; } else { r10 = r13 = void 0; };
        r18 = r10;
        r8 = r18 === r5;
        r11 = void 0;
        r7 = r8;
        if (!(r8)) {
          r11 = r13;
          r7 = r8;
        }
      }
      r22[10] = r11;
      if (!(r7)) {
        H.close(r10, false);
      }
      r10 = r17.useState;
      r11 = Reflect.apply(r10, r5, [r9]);
      r18 = r11;
      r10 = H.begin(r18);
      r11 = r18;
      step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
      r13 = r10;
      r7 = r13 === r5;
      r13 = void 0;
      if (!(r7)) {
        r13 = r11;
      }
      r11 = void 0;
      if (!(r7)) {
        step = H.next(r10); if (step) { r18 = step.value; } else { r10 = r18 = void 0; };
        r25 = r10;
        r8 = r25 === r5;
        r11 = void 0;
        r7 = r8;
        if (!(r8)) {
          r11 = r18;
          r7 = r8;
        }
      }
      r22[11] = r11;
      if (!(r7)) {
        H.close(r10, false);
      }
      r10 = r37[13];
      r10 = Reflect.apply(r41, r5, [r10]);
      r10 = r10.browserBottomPad;
      r10 = Reflect.apply(r10, r5, [r14]);
      r3 = 44;
      r25 = r3 + r10;
      r10 = globalThis;
      r18 = H.globalValue("Math");
      r11 = r18.max;
      r21 = r21 - r24;
      r0 = r21 - r25;
      r3 = 0;
      r11 = Reflect.apply(r11, r18, [r3, r0]);
      if (!(!(r13 == r9))) {
        r13 = r11;
      }
      r0 = 0.54;
      r2 = r13 * r0;
      r0 = 25;
      r0 = r2 - r0;
      r11 = r17.useRef;
      r11 = Reflect.apply(r11, r5, [r0]);
      r22[12] = r11;
      r11.current = r0;
      r11 = r17.useState;
      r18 = Reflect.apply(r11, r5, [r9]);
      r25 = r18;
      r11 = H.begin(r25);
      r18 = r25;
      step = H.next(r11); if (step) { r18 = step.value; } else { r11 = r18 = void 0; };
      r21 = r11;
      r7 = r21 === r5;
      r21 = void 0;
      if (!(r7)) {
        r21 = r18;
      }
      r18 = void 0;
      if (!(r7)) {
        step = H.next(r11); if (step) { r25 = step.value; } else { r11 = r25 = void 0; };
        r26 = r11;
        r8 = r26 === r5;
        r18 = void 0;
        r7 = r8;
        if (!(r8)) {
          r18 = r25;
          r7 = r8;
        }
      }
      r22[13] = r18;
      if (!(r7)) {
        H.close(r11, false);
      }
      if (!(!(r21 == r9))) {
        r21 = r0;
      }
      r11 = r17.useRef;
      r11 = Reflect.apply(r11, r5, [r9]);
      r22[14] = r11;
      r7 = r34[11];
      r11 = "dark";
      r8 = r15 === r11;
      r2 = 0.12;
      if (r8) {
        r2 = 0.24;
      }
      r0 = 12;
      if (r8) {
        r0 = 16;
      }
      r15 = r34[4];
      r11 = r15.useSharedValue;
      r1 = 0;
      if (r16) {
        r1 = 1;
      }
      r18 = Reflect.apply(r11, r5, [r1]);
      r22[15] = r18;
      r11 = r15.useSharedValue;
      r1 = 0;
      if (r16) {
        r1 = 1;
      }
      r11 = Reflect.apply(r11, r5, [r1]);
      r22[16] = r11;
      r29 = r17.useEffect;
      r26 = [];
      r26[0] = r16;
      r26[1] = r6;
      r26[2] = r18;
      r26[3] = r11;
      r25 = make26501(r22);
      r25 = Reflect.apply(r29, r5, [r25, r26]);
      r26 = r17.useEffect;
      r25 = [];
      r25[0] = r24;
      r24 = make26502(r22);
      r24 = Reflect.apply(r26, r5, [r24, r25]);
      r29 = r17.useSyncExternalStore;
      r24 = r37[14];
      r24 = Reflect.apply(r41, r5, [r24]);
      r26 = r24.subscribeHistory;
      r24 = r37[14];
      r24 = Reflect.apply(r41, r5, [r24]);
      r25 = r24.listHistory;
      r24 = r37[14];
      r24 = Reflect.apply(r41, r5, [r24]);
      r24 = r24.listHistory;
      r24 = Reflect.apply(r29, r5, [r26, r25, r24]);
      r22[17] = r24;
      r30 = r17.useSyncExternalStore;
      r25 = r37[15];
      r25 = Reflect.apply(r41, r5, [r25]);
      r29 = r25.subscribeBookmarks;
      r25 = r37[15];
      r25 = Reflect.apply(r41, r5, [r25]);
      r26 = r25.listBookmarks;
      r25 = r37[15];
      r25 = Reflect.apply(r41, r5, [r25]);
      r25 = r25.listBookmarks;
      r29 = Reflect.apply(r30, r5, [r29, r26, r25]);
      r22[18] = r29;
      r25 = r33.trim;
      r40 = Reflect.apply(r25, r33, []);
      r22[19] = r40;
      r26 = r17.useMemo;
      r25 = [];
      r25[0] = r29;
      r25[1] = r24;
      r25[2] = r33;
      r24 = r40.length;
      r25[3] = r24;
      r24 = make26503(r22);
      r32 = Reflect.apply(r26, r5, [r24, r25]);
      r25 = r17.useMemo;
      r24 = [];
      r24[0] = r23;
      r23 = make26504(r22);
      r24 = Reflect.apply(r25, r5, [r23, r24]);
      r25 = r17.useCallback;
      r23 = [];
      r23[0] = r19;
      r19 = make26505(r22);
      r30 = Reflect.apply(r25, r5, [r19, r23]);
      r22[20] = r30;
      r25 = r17.useCallback;
      r23 = [];
      r19 = make26506(r22);
      r29 = Reflect.apply(r25, r5, [r19, r23]);
      r22[21] = r29;
      r23 = r17.useCallback;
      r19 = [];
      r17 = make26507(r22);
      r38 = Reflect.apply(r23, r5, [r17, r19]);
      r19 = r15.useAnimatedStyle;
      r23 = r34[16];
      r17 = [];
      r17[0] = r23;
      r6 = r34[9];
      r17[1] = r6;
      r6 = r34[10];
      r17[2] = r6;
      r17[3] = r18;
      r17[4] = r21;
      r17[5] = r7;
      r17[6] = r2;
      r6 = r34[12];
      r17[7] = r6;
      r17[8] = r0;
      r18 = H.scope(null);
      r18[0] = r5;
      r18[1] = r5;
      r18[2] = r5;
      r18[3] = r5;
      r18[4] = r5;
      r18[5] = r5;
      r18[6] = r5;
      r18[7] = r5;
      r47 = r17;
      r23 = H.begin(r47);
      r17 = r47;
      step = H.next(r23); if (step) { r25 = step.value; } else { r23 = r25 = void 0; };
      r17 = r23;
      r6 = r17 === r5;
      r17 = void 0;
      if (!(r6)) {
        r17 = r25;
      }
      r46 = void 0;
      if (!(r6)) {
        r25 = r47;
        step = H.next(r23); if (step) { r25 = step.value; } else { r23 = r25 = void 0; };
        r26 = r23;
        r8 = r26 === r5;
        r46 = void 0;
        r6 = r8;
        if (!(r8)) {
          r46 = r25;
          r6 = r8;
        }
      }
      r18[0] = r46;
      r45 = void 0;
      if (!(r6)) {
        r25 = r47;
        step = H.next(r23); if (step) { r25 = step.value; } else { r23 = r25 = void 0; };
        r26 = r23;
        r8 = r26 === r5;
        r45 = void 0;
        r6 = r8;
        if (!(r8)) {
          r45 = r25;
          r6 = r8;
        }
      }
      r18[1] = r45;
      r44 = void 0;
      if (!(r6)) {
        r25 = r47;
        step = H.next(r23); if (step) { r25 = step.value; } else { r23 = r25 = void 0; };
        r26 = r23;
        r8 = r26 === r5;
        r44 = void 0;
        r6 = r8;
        if (!(r8)) {
          r44 = r25;
          r6 = r8;
        }
      }
      r18[2] = r44;
      r43 = void 0;
      if (!(r6)) {
        r25 = r47;
        step = H.next(r23); if (step) { r25 = step.value; } else { r23 = r25 = void 0; };
        r26 = r23;
        r8 = r26 === r5;
        r43 = void 0;
        r6 = r8;
        if (!(r8)) {
          r43 = r25;
          r6 = r8;
        }
      }
      r18[3] = r43;
      r35 = void 0;
      if (!(r6)) {
        r25 = r47;
        step = H.next(r23); if (step) { r25 = step.value; } else { r23 = r25 = void 0; };
        r26 = r23;
        r8 = r26 === r5;
        r35 = void 0;
        r6 = r8;
        if (!(r8)) {
          r35 = r25;
          r6 = r8;
        }
      }
      r18[4] = r35;
      r31 = void 0;
      if (!(r6)) {
        r25 = r47;
        step = H.next(r23); if (step) { r25 = step.value; } else { r23 = r25 = void 0; };
        r26 = r23;
        r8 = r26 === r5;
        r31 = void 0;
        r6 = r8;
        if (!(r8)) {
          r31 = r25;
          r6 = r8;
        }
      }
      r18[5] = r31;
      r26 = void 0;
      if (!(r6)) {
        r25 = r47;
        step = H.next(r23); if (step) { r25 = step.value; } else { r23 = r25 = void 0; };
        r48 = r23;
        r8 = r48 === r5;
        r26 = void 0;
        r6 = r8;
        if (!(r8)) {
          r26 = r25;
          r6 = r8;
        }
      }
      r18[6] = r26;
      r25 = void 0;
      if (!(r6)) {
        step = H.next(r23); if (step) { r47 = step.value; } else { r23 = r47 = void 0; };
        r48 = r23;
        r8 = r48 === r5;
        r25 = void 0;
        r6 = r8;
        if (!(r8)) {
          r25 = r47;
          r6 = r8;
        }
      }
      r18[7] = r25;
      if (!(r6)) {
        H.close(r23, false);
      }
      r18 = make33772(r18);
      r23 = [];
      r23[0] = r46;
      r23[1] = r45;
      r23[2] = r44;
      r23[3] = r43;
      r23[4] = r35;
      r23[5] = r31;
      r23[6] = r26;
      r23[7] = r25;
      r18.__closure = r23;
      r1 = 17020729153781.0;
      r18.__workletHash = r1;
      r18.__initData = r17;
      r17 = [];
      r17[0] = r21;
      r17[1] = r7;
      r17[2] = r2;
      r17[3] = r0;
      r21 = Reflect.apply(r19, r5, [r18, r17]);
      r18 = r15.useAnimatedStyle;
      r17 = r34[17];
      r19 = [];
      r19[0] = r17;
      r19[1] = r11;
      r17 = H.scope(null);
      r17[0] = r5;
      r26 = r19;
      r23 = H.begin(r26);
      r19 = r26;
      step = H.next(r23); if (step) { r25 = step.value; } else { r23 = r25 = void 0; };
      r19 = r23;
      r7 = r19 === r5;
      r19 = void 0;
      if (!(r7)) {
        r19 = r25;
      }
      r25 = void 0;
      if (!(r7)) {
        step = H.next(r23); if (step) { r26 = step.value; } else { r23 = r26 = void 0; };
        r31 = r23;
        r6 = r31 === r5;
        r25 = void 0;
        r7 = r6;
        if (!(r6)) {
          r25 = r26;
          r7 = r6;
        }
      }
      r17[0] = r25;
      if (!(r7)) {
        H.close(r23, false);
      }
      r17 = make33773(r17);
      r23 = [];
      r23[0] = r25;
      r17.__closure = r23;
      r0 = 7187641139335.0;
      r17.__workletHash = r0;
      r17.__initData = r19;
      r46 = Reflect.apply(r18, r5, [r17]);
      r18 = r15.useAnimatedStyle;
      r17 = r34[18];
      r19 = [];
      r19[0] = r17;
      r19[1] = r11;
      r17 = H.scope(null);
      r17[0] = r5;
      r26 = r19;
      r23 = H.begin(r26);
      r19 = r26;
      step = H.next(r23); if (step) { r25 = step.value; } else { r23 = r25 = void 0; };
      r19 = r23;
      r7 = r19 === r5;
      r19 = void 0;
      if (!(r7)) {
        r19 = r25;
      }
      r25 = void 0;
      if (!(r7)) {
        step = H.next(r23); if (step) { r26 = step.value; } else { r23 = r26 = void 0; };
        r31 = r23;
        r6 = r31 === r5;
        r25 = void 0;
        r7 = r6;
        if (!(r6)) {
          r25 = r26;
          r7 = r6;
        }
      }
      r17[0] = r25;
      if (!(r7)) {
        H.close(r23, false);
      }
      r17 = make33774(r17);
      r23 = [];
      r23[0] = r25;
      r17.__closure = r23;
      r0 = 6364953821402.0;
      r17.__workletHash = r0;
      r17.__initData = r19;
      r47 = Reflect.apply(r18, r5, [r17]);
      r17 = r15.useAnimatedStyle;
      r19 = r34[19];
      r18 = [];
      r18[0] = r19;
      r18[1] = r11;
      r11 = H.scope(null);
      r11[0] = r5;
      r25 = r18;
      r19 = H.begin(r25);
      r18 = r25;
      step = H.next(r19); if (step) { r23 = step.value; } else { r19 = r23 = void 0; };
      r18 = r19;
      r7 = r18 === r5;
      r18 = void 0;
      if (!(r7)) {
        r18 = r23;
      }
      r23 = void 0;
      if (!(r7)) {
        step = H.next(r19); if (step) { r25 = step.value; } else { r19 = r25 = void 0; };
        r26 = r19;
        r6 = r26 === r5;
        r23 = void 0;
        r7 = r6;
        if (!(r6)) {
          r23 = r25;
          r7 = r6;
        }
      }
      r11[0] = r23;
      if (!(r7)) {
        H.close(r19, false);
      }
      r11 = make33775(r11);
      r19 = [];
      r19[0] = r23;
      r11.__closure = r19;
      r0 = 3453824000829.0;
      r11.__workletHash = r0;
      r11.__initData = r18;
      r19 = Reflect.apply(r17, r5, [r11]);
      r11 = H.globalValue("Math");
      r10 = r11.max;
      if (!(!(r12 == r9))) {
        r12 = r13 - r14;
      }
      r0 = 51;
      r1 = r12 - r0;
      r2 = 24;
      r0 = 8;
      r0 = r1 - r0;
      r23 = Reflect.apply(r10, r11, [r2, r0]);
      r10 = r40.length;
      r7 = r10 > r3;
      if (!(r7)) {
        r10 = r24.length;
        r7 = r10 > r3;
      }
      r35 = r34[8];
      r12 = r35.jsxs;
      r31 = r34[3];
      r11 = r31.View;
      r10 = {style: null, onLayout: null, children: null};
      r13 = r37[13];
      r13 = Reflect.apply(r41, r5, [r13]);
      r13 = r13.styles;
      r13 = r13.homeSearchLayer;
      r10.style = r13;
      r13 = make26508(r22);
      r10.onLayout = r13;
      r14 = null;
      if (r16) {
        r14 = null;
        if (r20) {
          r18 = r35.jsx;
          r13 = r34[7];
          r17 = r13.default;
          r13 = {style: null, accessibilityRole: "button", accessibilityLabel: null, onPress: null};
          r25 = r31.StyleSheet;
          r25 = r25.absoluteFill;
          r13.style = r25;
          r25 = "browser.action.cancel";
          r25 = Reflect.apply(r39, r5, [r25]);
          r13.accessibilityLabel = r25;
          r13.onPress = r20;
          r14 = Reflect.apply(r18, r5, [r17, r13]);
        }
      }
      r13 = [];
      r13[0] = r14;
      r18 = r35.jsxs;
      r14 = r15.default;
      r17 = r14.View;
      r14 = {style: null, children: null};
      r20 = r37[13];
      r20 = Reflect.apply(r41, r5, [r20]);
      r20 = r20.styles;
      r25 = r20.searchCapsule;
      r20 = [];
      r20[0] = r25;
      r20[1] = r21;
      r21 = {backgroundColor: null, shadowColor: null};
      r25 = r42.inputBg;
      r21.backgroundColor = r25;
      r25 = r37[18];
      r25 = Reflect.apply(r41, r5, [r25]);
      r25 = r25.ink;
      r25 = r25.shadow;
      r21.shadowColor = r25;
      r20[2] = r21;
      r14.style = r20;
      r25 = r35.jsxs;
      r21 = r31.View;
      r20 = {style: null, children: null};
      r26 = r37[13];
      r26 = Reflect.apply(r41, r5, [r26]);
      r26 = r26.styles;
      r26 = r26.searchIconSlot;
      r20.style = r26;
      r44 = r35.jsx;
      r26 = r15.default;
      r43 = r26.View;
      r26 = {style: null, pointerEvents: "none", children: null};
      r48 = r34[15];
      r45 = [];
      r45[0] = r48;
      r45[1] = r46;
      r26.style = r45;
      r49 = r35.jsx;
      r45 = r37[19];
      r45 = Reflect.apply(r41, r5, [r45]);
      r46 = r45.IconGlobeOutline18;
      r45 = {size: 18, color: null};
      r50 = r42.textMuted;
      r45.color = r50;
      r45 = Reflect.apply(r49, r5, [r46, r45]);
      r26.children = r45;
      r43 = Reflect.apply(r44, r5, [r43, r26]);
      r26 = [];
      r26[0] = r43;
      r45 = r35.jsx;
      r43 = r15.default;
      r44 = r43.View;
      r43 = {style: null, pointerEvents: "none", children: null};
      r46 = [];
      r46[0] = r48;
      r46[1] = r47;
      r43.style = r46;
      r48 = r35.jsx;
      r46 = r37[19];
      r46 = Reflect.apply(r41, r5, [r46]);
      r47 = r46.IconSearchOutline14;
      r46 = {size: 18, color: null};
      r49 = r42.textMuted;
      r46.color = r49;
      r46 = Reflect.apply(r48, r5, [r47, r46]);
      r43.children = r46;
      r43 = Reflect.apply(r45, r5, [r44, r43]);
      r26[1] = r43;
      r20.children = r26;
      r21 = Reflect.apply(r25, r5, [r21, r20]);
      r20 = [];
      r20[0] = r21;
      r26 = r35.jsx;
      r21 = r34[6];
      r25 = r21.default;
      r21 = {ref: null, style: null, value: null, editable: null, pointerEvents: null, onChangeText: null, onSubmitEditing: null, placeholder: null, placeholderTextColor: null, accessibilityLabel: null, autoCapitalize: "none", autoCorrect: false, spellCheck: false, keyboardType: "web-search", returnKeyType: "search", accessibilityRole: "search", selectTextOnFocus: true};
      r21.ref = r36;
      r36 = r37[13];
      r36 = Reflect.apply(r41, r5, [r36]);
      r36 = r36.styles;
      r43 = r36.homeInput;
      r36 = [];
      r36[0] = r43;
      r43 = {color: null};
      r44 = r42.text;
      r43.color = r44;
      r36[1] = r43;
      r21.style = r36;
      r21.value = r33;
      r21.editable = r16;
      r36 = "none";
      if (r16) {
        r36 = "auto";
      }
      r21.pointerEvents = r36;
      r21.onChangeText = r27;
      r27 = make26509(r22);
      r21.onSubmitEditing = r27;
      r36 = "browser.home.placeholder";
      r27 = Reflect.apply(r39, r5, [r36]);
      r21.placeholder = r27;
      r27 = r42.placeholder;
      r21.placeholderTextColor = r27;
      r27 = Reflect.apply(r39, r5, [r36]);
      r21.accessibilityLabel = r27;
      r21 = Reflect.apply(r26, r5, [r25, r21]);
      r20[1] = r21;
      r21 = r40.length;
      r6 = r21 > r3;
      r21 = null;
      if (r6) {
        r27 = r35.jsx;
        r25 = r34[7];
        r26 = r25.default;
        r25 = {style: null, accessibilityRole: "button", accessibilityLabel: null, onPressIn: null, children: null};
        r43 = r37[13];
        r43 = Reflect.apply(r41, r5, [r43]);
        r43 = r43.styles;
        r43 = r43.inputClearButton;
        r25.style = r43;
        r43 = "browser.home.clearInput";
        r43 = Reflect.apply(r39, r5, [r43]);
        r25.accessibilityLabel = r43;
        r25.onPressIn = r38;
        r44 = r35.jsx;
        r43 = r31.View;
        r38 = {style: null, children: null};
        r45 = r37[13];
        r45 = Reflect.apply(r41, r5, [r45]);
        r45 = r45.styles;
        r46 = r45.inputClearDot;
        r45 = [];
        r45[0] = r46;
        r46 = {backgroundColor: null};
        r47 = r42.textMuted;
        r46.backgroundColor = r47;
        r45[1] = r46;
        r38.style = r45;
        r47 = r35.jsx;
        r45 = r37[19];
        r45 = Reflect.apply(r41, r5, [r45]);
        r46 = r45.IconCloseOutline16;
        r45 = {size: 10, color: null};
        r48 = r42.inputBg;
        r45.color = r48;
        r45 = Reflect.apply(r47, r5, [r46, r45]);
        r38.children = r45;
        r38 = Reflect.apply(r44, r5, [r43, r38]);
        r25.children = r38;
        r21 = Reflect.apply(r27, r5, [r26, r25]);
      }
      r20[2] = r21;
      r21 = null;
      if (!(r16)) {
        r27 = r35.jsx;
        r25 = r34[7];
        r26 = r25.default;
        r25 = {style: null, accessibilityRole: "button", accessibilityLabel: null, onPress: null};
        r38 = r37[13];
        r38 = Reflect.apply(r41, r5, [r38]);
        r38 = r38.styles;
        r38 = r38.searchTapCatch;
        r25.style = r38;
        r36 = Reflect.apply(r39, r5, [r36]);
        r25.accessibilityLabel = r36;
        r25.onPress = r28;
        r21 = Reflect.apply(r27, r5, [r26, r25]);
      }
      r20[3] = r21;
      r14.children = r20;
      r14 = Reflect.apply(r18, r5, [r17, r14]);
      r13[1] = r14;
      r14 = null;
      if (r16) {
        r14 = null;
        if (r7) {
          r17 = r35.jsx;
          r15 = r15.default;
          r16 = r15.View;
          r15 = {style: null, pointerEvents: "auto", children: null};
          r18 = r37[13];
          r18 = Reflect.apply(r41, r5, [r18]);
          r18 = r18.styles;
          r20 = r18.searchList;
          r18 = [];
          r18[0] = r20;
          r18[1] = r19;
          r19 = {top: 51, backgroundColor: null, shadowColor: null};
          r20 = r42.cardBg;
          r19.backgroundColor = r20;
          r20 = r37[18];
          r20 = Reflect.apply(r41, r5, [r20]);
          r20 = r20.ink;
          r20 = r20.shadow;
          r19.shadowColor = r20;
          r18[2] = r19;
          r15.style = r18;
          r20 = r35.jsx;
          r19 = r31.ScrollView;
          r18 = {style: null, keyboardShouldPersistTaps: "handled", showsVerticalScrollIndicator: false, children: null};
          r21 = {maxHeight: null};
          r21.maxHeight = r23;
          r18.style = r21;
          r21 = r40.length;
          if (!(r21 === r3)) {
            r25 = r35.jsxs;
            r23 = r35.Fragment;
            r21 = {children: null};
            r28 = r35.jsx;
            r26 = r37[20];
            r26 = Reflect.apply(r41, r5, [r26]);
            r27 = r26.SuggestionList;
            r26 = {items: null, query: null, onOpen: null, onFill: null, fillLabel: null, colors: null};
            r26.items = r32;
            r26.query = r33;
            r26.onOpen = r30;
            r26.onFill = r29;
            r29 = "browser.suggestion.fillSearch";
            r29 = Reflect.apply(r39, r5, [r29]);
            r26.fillLabel = r29;
            r26.colors = r42;
            r27 = Reflect.apply(r28, r5, [r27, r26]);
            r26 = [];
            r26[0] = r27;
            r29 = r35.jsxs;
            r27 = r34[7];
            r28 = r27.default;
            r27 = {style: null, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
            r30 = r37[13];
            r30 = Reflect.apply(r41, r5, [r30]);
            r30 = r30.styles;
            r33 = r30.homeRow;
            r30 = [];
            r30[0] = r33;
            r33 = r37[20];
            r33 = Reflect.apply(r41, r5, [r33]);
            r33 = r33.suggestionRowTint;
            r32 = r32.length;
            r32 = Reflect.apply(r33, r5, [r32, r42]);
            r30[1] = r32;
            r27.style = r30;
            r30 = {query: null};
            r30.query = r40;
            r38 = "browser.home.search";
            r30 = Reflect.apply(r39, r5, [r38, r30]);
            r27.accessibilityLabel = r30;
            r30 = make26511(r22);
            r27.onPress = r30;
            r33 = r35.jsx;
            r30 = r37[19];
            r30 = Reflect.apply(r41, r5, [r30]);
            r32 = r30.IconSearchOutline14;
            r30 = {size: 16, color: null};
            r36 = r42.textSecondary;
            r30.color = r36;
            r32 = Reflect.apply(r33, r5, [r32, r30]);
            r30 = [];
            r30[0] = r32;
            r33 = r35.jsx;
            r32 = r31.View;
            r31 = {style: null, children: null};
            r36 = r37[13];
            r36 = Reflect.apply(r41, r5, [r36]);
            r36 = r36.styles;
            r36 = r36.homeRowText;
            r31.style = r36;
            r36 = r35.jsx;
            r34 = r34[5];
            r35 = r34.default;
            r34 = {numberOfLines: 1, style: null, children: null};
            r37 = r37[13];
            r37 = Reflect.apply(r41, r5, [r37]);
            r37 = r37.styles;
            r41 = r37.homeRowTitle;
            r37 = [];
            r37[0] = r41;
            r41 = {color: null};
            r42 = r42.text;
            r41.color = r42;
            r37[1] = r41;
            r34.style = r37;
            r37 = {query: null};
            r37.query = r40;
            r37 = Reflect.apply(r39, r5, [r38, r37]);
            r34.children = r37;
            r34 = Reflect.apply(r36, r5, [r35, r34]);
            r31.children = r34;
            r31 = Reflect.apply(r33, r5, [r32, r31]);
            r30[1] = r31;
            r27.children = r30;
            r27 = Reflect.apply(r29, r5, [r28, r27]);
            r26[1] = r27;
            r21.children = r26;
            r21 = Reflect.apply(r25, r5, [r23, r21]);
          } else {
            r23 = r24.map;
            r22 = make26510(r22);
            r21 = Reflect.apply(r23, r24, [r22]);
          }
          r18.children = r21;
          r18 = Reflect.apply(r20, r5, [r19, r18]);
          r15.children = r18;
          r14 = Reflect.apply(r17, r5, [r16, r15]);
        }
      }
      r13[2] = r14;
      r10.children = r13;
      r10 = Reflect.apply(r12, r5, [r11, r10]);
      return r10;
    }, env);
  }

  // F26501
  function make26501(env) {
    return H.capture(function fn26501() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r6 = env;
      r7 = r6[0];
      r0 = 0;
      if (r7) {
        r0 = 1;
      }
      r3 = r6[6];
      r5 = r6[15];
      if (!(r3)) {
        r10 = env.p;
        r8 = r10[4];
        r9 = r8.withTiming;
        r8 = {duration: null};
        r3 = r10[13];
        r8.duration = r3;
        r3 = void 0;
        r8 = Reflect.apply(r9, r3, [r0, r8]);
        r5.value = r8;
      } else {
        r5.value = r0;
      }
      r8 = r6[16];
      r10 = env.p;
      r5 = r10[4];
      r9 = r5.withTiming;
      r5 = {duration: null};
      r3 = r10[14];
      r5.duration = r3;
      r3 = void 0;
      r5 = Reflect.apply(r9, r3, [r0, r5]);
      r8.value = r5;
      r5 = r6[7];
      r8 = r5.current;
      r2 = null;
      if (!(r7)) {
        if (!(r8 == r2)) {
          r5 = r8.blur;
          r5 = Reflect.apply(r5, r8, []);
        }
        r9 = r6[9];
        r5 = "";
        r5 = Reflect.apply(r9, r3, [r5]);
        r5 = r6[10];
        r5 = Reflect.apply(r5, r3, [r2]);
      } else {
        if (!(r8 == r2)) {
          r5 = r8.focus;
          r5 = Reflect.apply(r5, r8, []);
        }
      }
      r5 = r6[14];
      r8 = r5.current;
      r2 = r8 !== r2;
      if (r2) {
        r8 = r5.current;
        r2 = r8 !== r7;
      }
      r5.current = r7;
      if (!(r2)) {
        return r3;
      }
      r5 = H.scope(env);
      r8 = r6[13];
      r7 = r6[12];
      r7 = r7.current;
      r7 = Reflect.apply(r8, r3, [r7]);
      r7 = globalThis;
      r7 = H.globalValue("setTimeout");
      r0 = 140;
      r6 = make33766(r6);
      r6 = Reflect.apply(r7, r3, [r6, r0]);
      r5[0] = r6;
      r5 = make33767(r5);
      return r5;
    }, env);
  }

  // F26502
  function make26502(env) {
    return H.capture(function fn26502() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[3];
      const get_Keyboard = value.Keyboard;
      const get_addListener = get_Keyboard.addListener;
      const value2 = make33768(env);
      const value3 = Reflect.apply(get_addListener, get_Keyboard, ["keyboardDidShow", value2]);
      scope[0] = value3;
      const get_Keyboard2 = value.Keyboard;
      const get_addListener2 = get_Keyboard2.addListener;
      const value4 = make33769(env);
      const value5 = Reflect.apply(get_addListener2, get_Keyboard2, ["keyboardWillChangeFrame", value4]);
      scope[1] = value5;
      const get_Keyboard3 = value.Keyboard;
      const get_addListener3 = get_Keyboard3.addListener;
      const value6 = make33770(env);
      const value7 = Reflect.apply(get_addListener3, get_Keyboard3, ["keyboardDidHide", value6]);
      scope[2] = value7;
      return make33771(scope);
    }, env);
  }

  // F26503
  function make26503(env) {
    return H.capture(function fn26503() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = env;
      r2 = r3[19];
      r2 = r2.length;
      r0 = 0;
      if (!(r2 > r0)) {
        r2 = [];
      } else {
        r4 = env.p;
        r5 = r4[0];
        r4 = r4[1];
        r4 = r4[16];
        r1 = void 0;
        r4 = Reflect.apply(r5, r1, [r4]);
        r6 = r4.suggestionsFor;
        r5 = r3[8];
        r4 = r3[17];
        r3 = r3[18];
        r2 = Reflect.apply(r6, r1, [r5, r4, r3]);
      }
      return r2;
    }, env);
  }

  // F26504
  function make26504(env) {
    return H.capture(function fn26504() {
      const value = env[2];
      const get_slice = value.slice;
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[17];
      const value5 = value2(value4);
      const get_MAX_HOME_RECENTS = value5.MAX_HOME_RECENTS;
      return Reflect.apply(get_slice, value, [0, get_MAX_HOME_RECENTS]);
    }, env);
  }

  // F26505
  function make26505(env) {
    return H.capture(function fn26505(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arg1;
      r2 = r3.trim;
      r3 = Reflect.apply(r2, r3, []);
      r2 = r3.length;
      r0 = 0;
      if (!(r2 === r0)) {
        r2 = env;
        r5 = r2[9];
        r4 = "";
        r1 = void 0;
        r4 = Reflect.apply(r5, r1, [r4]);
        r2 = r2[1];
        r2 = Reflect.apply(r2, r1, [r3]);
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F26506
  function make26506(env) {
    return H.capture(function fn26506(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = r2[9];
      r0 = void 0;
      r3 = arg1;
      r3 = Reflect.apply(r4, r0, [r3]);
      r2 = r2[7];
      r3 = r2.current;
      r1 = null;
      if (!(r3 == r1)) {
        r2 = r3.focus;
        r2 = Reflect.apply(r2, r3, []);
      }
      return r0;
    }, env);
  }

  // F26507
  function make26507(env) {
    return H.capture(function fn26507() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = r2[9];
      r3 = "";
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r2 = r2[7];
      r3 = r2.current;
      r1 = null;
      if (!(r3 == r1)) {
        r2 = r3.focus;
        r2 = Reflect.apply(r2, r3, []);
      }
      return r0;
    }, env);
  }

  // F26508 · onLayout
  function make26508(env) {
    return H.capture(function onLayout(arg1) {
      const value = env[11];
      const get_nativeEvent = arg1.nativeEvent;
      const get_layout = get_nativeEvent.layout;
      const get_height = get_layout.height;
      return value(get_height);
    }, env);
  }

  // F26509 · onSubmitEditing
  function make26509(env) {
    return H.capture(function onSubmitEditing() {
      const value = env[20];
      const value2 = env[8];
      return value(value2);
    }, env);
  }

  // F26510
  function make26510(env) {
    return H.capture(function fn26510(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const get_p = env.p;
      const value = get_p[8];
      const get_jsxs = value.jsxs;
      const value2 = get_p[3];
      const get_View = value2.View;
      const value3 = {style: null, children: null};
      const value4 = get_p[0];
      const value5 = get_p[1];
      const value6 = value5[13];
      const value7 = value4(value6);
      const get_styles = value7.styles;
      const get_suggestionRow = get_styles.suggestionRow;
      value3.style = get_suggestionRow;
      const get_jsxs2 = value.jsxs;
      const value8 = get_p[7];
      const get_default = value8.default;
      const value9 = {style: null, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
      const value10 = value5[13];
      const value11 = value4(value10);
      const get_styles2 = value11.styles;
      const get_homeRow = get_styles2.homeRow;
      const value12 = [];
      value12[0] = get_homeRow;
      const value13 = value5[20];
      const value14 = value4(value13);
      const get_suggestionRowTint = value14.suggestionRowTint;
      const value15 = env[4];
      const value16 = get_suggestionRowTint(arg2, value15);
      value12[1] = value16;
      value9.style = value12;
      const get_title = arg1.title;
      value9.accessibilityLabel = get_title;
      value9.onPress = make33776(scope);
      const get_jsx = value.jsx;
      const value17 = value5[19];
      const value18 = value4(value17);
      const get_IconClockOutline16 = value18.IconClockOutline16;
      const value19 = {size: 16, color: null};
      const get_textMuted = value15.textMuted;
      value19.color = get_textMuted;
      const value20 = get_jsx(get_IconClockOutline16, value19);
      const value21 = [];
      value21[0] = value20;
      const get_jsxs3 = value.jsxs;
      const get_View2 = value2.View;
      const value22 = {style: null, children: null};
      const value23 = value5[13];
      const value24 = value4(value23);
      const get_styles3 = value24.styles;
      const get_homeRowText = get_styles3.homeRowText;
      value22.style = get_homeRowText;
      const get_jsx2 = value.jsx;
      const value25 = value5[20];
      const value26 = value4(value25);
      const get_HighlightedText = value26.HighlightedText;
      const value27 = {text: null, query: "", color: null, hitColor: null, numberOfLines: 1, style: null};
      const get_title2 = arg1.title;
      value27.text = get_title2;
      const get_text = value15.text;
      value27.color = get_text;
      const get_primary = value15.primary;
      value27.hitColor = get_primary;
      const value28 = value5[13];
      const value29 = value4(value28);
      const get_styles4 = value29.styles;
      const get_homeRowTitle = get_styles4.homeRowTitle;
      value27.style = get_homeRowTitle;
      const value30 = get_jsx2(get_HighlightedText, value27);
      const value31 = [];
      value31[0] = value30;
      const get_jsx3 = value.jsx;
      const value32 = value5[20];
      const value33 = value4(value32);
      const get_HighlightedText2 = value33.HighlightedText;
      const value34 = {text: null, query: "", color: null, hitColor: null, numberOfLines: 1, style: null};
      const get_url = arg1.url;
      value34.text = get_url;
      const get_textMuted2 = value15.textMuted;
      value34.color = get_textMuted2;
      const get_primary2 = value15.primary;
      value34.hitColor = get_primary2;
      const value35 = value5[13];
      const value36 = value4(value35);
      const get_styles5 = value36.styles;
      const get_homeRowUrl = get_styles5.homeRowUrl;
      value34.style = get_homeRowUrl;
      const value37 = get_jsx3(get_HighlightedText2, value34);
      value31[1] = value37;
      value22.children = value31;
      const value38 = get_jsxs3(get_View2, value22);
      value21[1] = value38;
      value9.children = value21;
      const value39 = get_jsxs2(get_default, value9);
      const value40 = [];
      value40[0] = value39;
      const get_jsx4 = value.jsx;
      const get_default2 = value8.default;
      const value41 = {style: null, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
      const value42 = value5[13];
      const value43 = value4(value42);
      const get_styles6 = value43.styles;
      const get_suggestionFill = get_styles6.suggestionFill;
      value41.style = get_suggestionFill;
      const value44 = env[5];
      const value45 = value44("browser.suggestion.fillSearch");
      value41.accessibilityLabel = value45;
      value41.onPress = make33777(scope);
      const get_jsx5 = value.jsx;
      const value46 = value5[19];
      const value47 = value4(value46);
      const get_IconArrowUpLeft16 = value47.IconArrowUpLeft16;
      const value48 = {size: 16, color: null};
      const get_textMuted3 = value15.textMuted;
      value48.color = get_textMuted3;
      const value49 = get_jsx5(get_IconArrowUpLeft16, value48);
      value41.children = value49;
      const value50 = get_jsx4(get_default2, value41);
      value40[1] = value50;
      value3.children = value40;
      const get_url2 = arg1.url;
      return get_jsxs(get_View, value3, get_url2);
    }, env);
  }

  // F26511 · onPress
  function make26511(env) {
    return H.capture(function onPress() {
      const value = env[20];
      const value2 = env[8];
      return value(value2);
    }, env);
  }

  // F33766
  function make33766(env) {
    return H.capture(function fn33766() {
      const value = env[13];
      return value(null);
    }, env);
  }

  // F33767
  function make33767(env) {
    return H.capture(function fn33767() {
      const global_clearTimeout = H.globalValue("clearTimeout");
      const value = env[0];
      return global_clearTimeout(value);
    }, env);
  }

  // F33768
  function make33768(env) {
    return H.capture(function fn33768(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = env;
      r2 = arg1;
      r2 = r2.endCoordinates;
      r7 = r2.screenY;
      r2 = r2.height;
      r3 = r4[10];
      r0 = 0;
      r1 = r2 > r0;
      r2 = null;
      if (r1) {
        r5 = globalThis;
        r6 = H.globalValue("Math");
        r5 = r6.max;
        r4 = r4[3];
        r4 = r7 - r4;
        r2 = Reflect.apply(r5, r6, [r0, r4]);
      }
      r1 = void 0;
      r2 = Reflect.apply(r3, r1, [r2]);
      return r1;
    }, env);
  }

  // F33769
  function make33769(env) {
    return H.capture(function fn33769(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = env;
      r2 = arg1;
      r2 = r2.endCoordinates;
      r7 = r2.screenY;
      r2 = r2.height;
      r3 = r4[10];
      r0 = 0;
      r1 = r2 > r0;
      r2 = null;
      if (r1) {
        r5 = globalThis;
        r6 = H.globalValue("Math");
        r5 = r6.max;
        r4 = r4[3];
        r4 = r7 - r4;
        r2 = Reflect.apply(r5, r6, [r0, r4]);
      }
      r1 = void 0;
      r2 = Reflect.apply(r3, r1, [r2]);
      return r1;
    }, env);
  }

  // F33770
  function make33770(env) {
    return H.capture(function fn33770() {
      const value = env[10];
      return value(null);
    }, env);
  }

  // F33771
  function make33771(env) {
    return H.capture(function fn33771() {
      const value = env[0];
      const get_remove = value.remove;
      Reflect.apply(get_remove, value, []);
      const value2 = env[1];
      const get_remove2 = value2.remove;
      Reflect.apply(get_remove2, value2, []);
      const value3 = env[2];
      const get_remove3 = value3.remove;
      Reflect.apply(get_remove3, value3, []);
      return void 0;
    }, env);
  }

  // F33772 · BrowserSearchFieldTsx1
  function make33772(env) {
    return H.capture(function BrowserSearchFieldTsx1() {
      const value = {height: null, transform: null, shadowOpacity: null, shadowRadius: null};
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3 - value2;
      const value5 = env[2];
      const get_value = value5.value;
      const value6 = value4 * get_value;
      const value7 = value2 + value6;
      value.height = value7;
      const value8 = {translateY: null};
      const value9 = env[3];
      const value10 = env[4];
      const value11 = value10 - value9;
      const get_value2 = value5.value;
      const value12 = value11 * get_value2;
      const value13 = value9 + value12;
      value8.translateY = value13;
      const value14 = [];
      value14[0] = value8;
      value.transform = value14;
      const value15 = env[5];
      const value16 = env[6];
      const value17 = value16 - value15;
      const get_value3 = value5.value;
      const value18 = value17 * get_value3;
      const value19 = value15 + value18;
      value.shadowOpacity = value19;
      const value20 = env[7];
      value.shadowRadius = value20;
      return value;
    }, env);
  }

  // F33773 · BrowserSearchFieldTsx2
  function make33773(env) {
    return H.capture(function BrowserSearchFieldTsx2() {
      const value = {opacity: null};
      const value2 = env[0];
      const get_value = value2.value;
      const value3 = 1 - get_value;
      value.opacity = value3;
      return value;
    }, env);
  }

  // F33774 · BrowserSearchFieldTsx3
  function make33774(env) {
    return H.capture(function BrowserSearchFieldTsx3() {
      const value = {opacity: null};
      const value2 = env[0];
      const get_value = value2.value;
      value.opacity = get_value;
      return value;
    }, env);
  }

  // F33775 · BrowserSearchFieldTsx4
  function make33775(env) {
    return H.capture(function BrowserSearchFieldTsx4() {
      const value = {opacity: null};
      const value2 = env[0];
      const get_value = value2.value;
      value.opacity = get_value;
      return value;
    }, env);
  }

  // F33776 · onPress
  function make33776(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[20];
      const value2 = env[0];
      const get_url = value2.url;
      return value(get_url);
    }, env);
  }

  // F33777 · onPress
  function make33777(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[21];
      const value2 = env[0];
      const get_url = value2.url;
      return value(get_url);
    }, env);
  }

  return make2284(void 0);
};
