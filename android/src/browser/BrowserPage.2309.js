// Metro 2309 · BrowserPage
module.exports = function(H) {
  // F2310
  function make2310(env) {
    return H.capture(function module2309(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.EMPTY_NAV = void 0;
      exports.default = make16197(scope);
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
      const get_default2 = imported4.default;
      const value7 = dependencies[4];
      const imported5 = metroRequire(value7);
      const value8 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[4] = value8;
      const value9 = dependencies[3];
      const imported6 = metroRequire(value9);
      const get_default3 = imported6.default;
      const value10 = dependencies[5];
      const imported7 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[5] = value11;
      const value12 = dependencies[6];
      const imported8 = metroRequire(value12);
      scope[6] = imported8;
      scope[7] = 320;
      scope[8] = 480;
      scope[9] = 800;
      scope[10] = 3000;
      scope[11] = 2000;
      scope[12] = 200;
      const value13 = {url: "", canGoBack: false, canGoForward: false, loading: false, progress: 0, find: null, readerOn: false};
      exports.EMPTY_NAV = value13;
      scope[13] = value13;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value14 = {card: null, title: null, row: null, rowLabel: null, chips: null, chip: null, chipText: null, done: null, doneText: null};
      const value15 = {position: "absolute", left: 0, right: 0, bottom: 0, borderTopLeftRadius: 20, borderTopRightRadius: 20, shadowOpacity: 0.14, shadowRadius: 12, shadowOffset: null, elevation: 6, paddingHorizontal: 16, paddingTop: 12, paddingBottom: 12, gap: 8};
      const value16 = {width: 0, height: -4};
      value15.shadowOffset = value16;
      value14.card = value15;
      const value17 = {fontSize: 14, fontWeight: "700"};
      value14.title = value17;
      const value18 = {flexDirection: "row", alignItems: "center", gap: 10, minHeight: 36};
      value14.row = value18;
      const value19 = {minWidth: 44, fontSize: 12};
      value14.rowLabel = value19;
      const value20 = {flex: 1, flexDirection: "row", gap: 8};
      value14.chips = value20;
      const value21 = {flex: 1, minHeight: 34, paddingHorizontal: 4, borderRadius: 10, alignItems: "center", justifyContent: "center"};
      value14.chip = value21;
      const value22 = {fontSize: 12};
      value14.chipText = value22;
      const value23 = {minHeight: 36, borderRadius: 10, alignItems: "center", justifyContent: "center", marginTop: 2};
      value14.done = value23;
      const value24 = {fontSize: 13, fontWeight: "600"};
      value14.doneText = value24;
      const value25 = Reflect.apply(get_create, get_StyleSheet, [value14]);
      scope[14] = value25;
      return void 0;
    }, env);
  }

  // F16197 · BrowserPage
  function make16197(env) {
    return H.capture(function BrowserPage(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, step;
      r15 = env;
      r30 = H.scope(env);
      r7 = arg1;
      r44 = r7.tab;
      r30[0] = r44;
      r13 = r7.active;
      r30[1] = r13;
      r9 = r7.command;
      r30[2] = r9;
      r6 = r7.onNavState;
      r30[3] = r6;
      r18 = r7.onContextMenu;
      r17 = r7.onTextSelection;
      r16 = r7.onTabSwipe;
      r29 = r7.onScrollY;
      r30[4] = r29;
      r1 = void 0;
      r30[5] = r1;
      r30[6] = r1;
      r30[7] = r1;
      r30[8] = r1;
      r30[9] = r1;
      r30[10] = r1;
      r30[11] = r1;
      r30[12] = r1;
      r30[13] = r1;
      r30[14] = r1;
      r30[15] = r1;
      r30[16] = r1;
      r30[17] = r1;
      r30[18] = r1;
      r30[19] = r1;
      r30[20] = r1;
      r30[21] = r1;
      r30[22] = r1;
      r30[23] = r1;
      r30[24] = r1;
      r30[25] = r1;
      r30[26] = r1;
      r30[27] = r1;
      r30[28] = r1;
      r30[29] = r1;
      r30[30] = r1;
      r30[31] = r1;
      r30[32] = r1;
      r30[33] = r1;
      r30[34] = r1;
      r30[35] = r1;
      r30[36] = r1;
      r30[37] = r1;
      r30[38] = r1;
      r30[39] = r1;
      r30[40] = r1;
      r30[41] = r1;
      r30[42] = r1;
      r30[43] = r1;
      r30[44] = r1;
      r30[45] = r1;
      r30[46] = r1;
      r30[47] = r1;
      r34 = r15[0];
      r31 = r15[1];
      r7 = r31[7];
      r7 = Reflect.apply(r34, r1, [r7]);
      r7 = r7.useTheme;
      r7 = Reflect.apply(r7, r1, []);
      r25 = r7.colors;
      r30[5] = r25;
      r7 = r31[8];
      r7 = Reflect.apply(r34, r1, [r7]);
      r7 = r7.useT;
      r22 = Reflect.apply(r7, r1, []);
      r30[6] = r22;
      r7 = r15[2];
      r8 = r7.useRef;
      r3 = null;
      r45 = Reflect.apply(r8, r1, [r3]);
      r30[7] = r45;
      r10 = r7.useRef;
      r8 = {};
      r48 = r15[13];
      r49 = r8;
      r11 = H.spread(r49, r48);
      r11 = r44.url;
      H.own(r8, "url", r11);
      r8 = Reflect.apply(r10, r1, [r8]);
      r30[8] = r8;
      r8 = r7.useRef;
      r8 = Reflect.apply(r8, r1, [r44]);
      r30[9] = r8;
      r8.current = r44;
      r10 = r7.useRef;
      r0 = 0;
      r8 = 0;
      if (!(r9 === r3)) {
        r8 = r9.seq;
      }
      r8 = Reflect.apply(r10, r1, [r8]);
      r30[10] = r8;
      r10 = r7.useRef;
      r8 = r44.scrollY;
      r4 = r8 > r0;
      r8 = 0;
      if (r4) {
        r8 = r44.scrollY;
      }
      r8 = Reflect.apply(r10, r1, [r8]);
      r30[11] = r8;
      r10 = r7.useRef;
      r8 = r44.id;
      r8 = Reflect.apply(r10, r1, [r8]);
      r30[12] = r8;
      r8 = r7.useState;
      r11 = Reflect.apply(r8, r1, [r3]);
      r10 = r11;
      r8 = H.begin(r10);
      r11 = r10;
      step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
      r11 = r8;
      r4 = r11 === r1;
      r11 = void 0;
      if (!(r4)) {
        r11 = r12;
      }
      r30[13] = r11;
      r36 = void 0;
      if (!(r4)) {
        step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
        r12 = r8;
        r2 = r12 === r1;
        r36 = void 0;
        r4 = r2;
        if (!(r2)) {
          r36 = r10;
          r4 = r2;
        }
      }
      r30[14] = r36;
      if (!(r4)) {
        H.close(r8, false);
      }
      r8 = r7.useState;
      r4 = false;
      r10 = Reflect.apply(r8, r1, [r4]);
      r14 = r10;
      r8 = H.begin(r14);
      r10 = r14;
      step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
      r12 = r8;
      r2 = r12 === r1;
      r12 = void 0;
      if (!(r2)) {
        r12 = r10;
      }
      r10 = void 0;
      if (!(r2)) {
        step = H.next(r8); if (step) { r14 = step.value; } else { r8 = r14 = void 0; };
        r19 = r8;
        r5 = r19 === r1;
        r10 = void 0;
        r2 = r5;
        if (!(r5)) {
          r10 = r14;
          r2 = r5;
        }
      }
      r30[15] = r10;
      if (!(r2)) {
        H.close(r8, false);
      }
      r8 = r7.useRef;
      r8 = Reflect.apply(r8, r1, [r4]);
      r30[16] = r8;
      r10 = r7.useState;
      r8 = r44.readerStyle;
      r10 = Reflect.apply(r10, r1, [r8]);
      r14 = r10;
      r8 = H.begin(r14);
      r10 = r14;
      step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
      r19 = r8;
      r2 = r19 === r1;
      r35 = void 0;
      if (!(r2)) {
        r35 = r10;
      }
      r30[17] = r35;
      r10 = void 0;
      if (!(r2)) {
        step = H.next(r8); if (step) { r14 = step.value; } else { r8 = r14 = void 0; };
        r19 = r8;
        r5 = r19 === r1;
        r10 = void 0;
        r2 = r5;
        if (!(r5)) {
          r10 = r14;
          r2 = r5;
        }
      }
      r30[18] = r10;
      if (!(r2)) {
        H.close(r8, false);
      }
      r10 = r7.useRef;
      r8 = r44.readerStyle;
      r8 = Reflect.apply(r10, r1, [r8]);
      r30[19] = r8;
      r8 = r7.useState;
      r10 = Reflect.apply(r8, r1, [r4]);
      r19 = r10;
      r8 = H.begin(r19);
      r10 = r19;
      step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
      r14 = r8;
      r2 = r14 === r1;
      r14 = void 0;
      if (!(r2)) {
        r14 = r10;
      }
      r30[20] = r14;
      r10 = void 0;
      if (!(r2)) {
        step = H.next(r8); if (step) { r19 = step.value; } else { r8 = r19 = void 0; };
        r20 = r8;
        r5 = r20 === r1;
        r10 = void 0;
        r2 = r5;
        if (!(r5)) {
          r10 = r19;
          r2 = r5;
        }
      }
      r30[21] = r10;
      if (!(r2)) {
        H.close(r8, false);
      }
      r8 = r7.useState;
      r8 = Reflect.apply(r8, r1, [r4]);
      r20 = r8;
      r10 = H.begin(r20);
      r8 = r20;
      step = H.next(r10); if (step) { r19 = step.value; } else { r10 = r19 = void 0; };
      r8 = r10;
      r2 = r8 === r1;
      r8 = void 0;
      if (!(r2)) {
        r8 = r19;
      }
      r30[22] = r8;
      r19 = void 0;
      if (!(r2)) {
        step = H.next(r10); if (step) { r20 = step.value; } else { r10 = r20 = void 0; };
        r21 = r10;
        r5 = r21 === r1;
        r19 = void 0;
        r2 = r5;
        if (!(r5)) {
          r19 = r20;
          r2 = r5;
        }
      }
      r30[23] = r19;
      if (!(r2)) {
        H.close(r10, false);
      }
      r10 = r7.useRef;
      r10 = Reflect.apply(r10, r1, [r3]);
      r30[24] = r10;
      r19 = r7.useRef;
      r19 = Reflect.apply(r19, r1, [r4]);
      r30[25] = r19;
      r20 = r7.useRef;
      r19 = {width: 0, height: 0};
      r19 = Reflect.apply(r20, r1, [r19]);
      r30[26] = r19;
      r20 = r7.useRef;
      r26 = r15[3];
      r19 = r26.Animated;
      r19 = r19.Value;
      r21 = void 0;
      r50 = r21;
      r49 = 0;
      r19 = Reflect.construct(r19, [r49]);
      r19 = H.isObject(r19) ? r19 : r21;
      r19 = Reflect.apply(r20, r1, [r19]);
      r23 = r19.current;
      r30[27] = r23;
      r20 = r7.useRef;
      r19 = {};
      r19 = Reflect.apply(r20, r1, [r19]);
      r30[28] = r19;
      r21 = r7.useCallback;
      r20 = [];
      r19 = make26634(r30);
      r19 = Reflect.apply(r21, r1, [r19, r20]);
      r30[29] = r19;
      r20 = r7.useRef;
      r20 = Reflect.apply(r20, r1, [r3]);
      r30[30] = r20;
      r20 = r7.useRef;
      r20 = Reflect.apply(r20, r1, [r3]);
      r30[31] = r20;
      r24 = r7.useCallback;
      r21 = [];
      r21[0] = r19;
      r20 = make26635(r30);
      r27 = Reflect.apply(r24, r1, [r20, r21]);
      r30[32] = r27;
      r24 = r7.useCallback;
      r21 = [];
      r20 = make26636(r30);
      r20 = Reflect.apply(r24, r1, [r20, r21]);
      r30[33] = r20;
      r21 = r7.useRef;
      r21 = Reflect.apply(r21, r1, [r4]);
      r30[34] = r21;
      r21 = r7.useRef;
      r21 = Reflect.apply(r21, r1, [r0]);
      r30[35] = r21;
      r21 = r7.useRef;
      r21 = Reflect.apply(r21, r1, [r13]);
      r30[36] = r21;
      r21.current = r13;
      r21 = r7.useRef;
      r21 = Reflect.apply(r21, r1, [r4]);
      r30[37] = r21;
      r24 = r7.useRef;
      r21 = globalThis;
      r21 = H.globalValue("Map");
      r28 = void 0;
      r50 = r28;
      r21 = Reflect.construct(r21, []);
      r21 = H.isObject(r21) ? r21 : r28;
      r21 = Reflect.apply(r24, r1, [r21]);
      r30[38] = r21;
      r21 = r7.useRef;
      r21 = Reflect.apply(r21, r1, [r22]);
      r30[39] = r21;
      r21.current = r22;
      r24 = r7.useCallback;
      r21 = [];
      r21[0] = r6;
      r6 = make26637(r30);
      r6 = Reflect.apply(r24, r1, [r6, r21]);
      r30[40] = r6;
      r28 = r7.useEffect;
      r21 = r44.id;
      r24 = [];
      r24[0] = r21;
      r24[1] = r20;
      r21 = make26638(r30);
      r21 = Reflect.apply(r28, r1, [r21, r24]);
      r28 = r7.useEffect;
      r21 = r44.id;
      r24 = [];
      r24[0] = r21;
      r21 = make26639(r30);
      r21 = Reflect.apply(r28, r1, [r21, r24]);
      r28 = r7.useEffect;
      r24 = [];
      r21 = make26640(r30);
      r21 = Reflect.apply(r28, r1, [r21, r24]);
      r28 = r7.useEffect;
      r24 = [];
      r21 = make26641(r30);
      r21 = Reflect.apply(r28, r1, [r21, r24]);
      r28 = r7.useEffect;
      r24 = [];
      r24[0] = r20;
      r21 = make26642(r30);
      r21 = Reflect.apply(r28, r1, [r21, r24]);
      r28 = r7.useCallback;
      r24 = [];
      r24[0] = r29;
      r21 = make26643(r30);
      r32 = Reflect.apply(r28, r1, [r21, r24]);
      r28 = r7.useCallback;
      r24 = [];
      r21 = make26644(r30);
      r43 = Reflect.apply(r28, r1, [r21, r24]);
      r28 = r7.useCallback;
      r24 = [];
      r24[0] = r6;
      r21 = make26645(r30);
      r42 = Reflect.apply(r28, r1, [r21, r24]);
      r28 = r7.useCallback;
      r24 = [];
      r24[0] = r6;
      r24[1] = r20;
      r21 = make26646(r30);
      r41 = Reflect.apply(r28, r1, [r21, r24]);
      r28 = r7.useCallback;
      r24 = [];
      r24[0] = r6;
      r21 = make26647(r30);
      r40 = Reflect.apply(r28, r1, [r21, r24]);
      r24 = r7.useCallback;
      r21 = [];
      r21[0] = r6;
      r21[1] = r27;
      r21[2] = r20;
      r21[3] = r22;
      r20 = make26648(r30);
      r21 = Reflect.apply(r24, r1, [r20, r21]);
      r27 = r7.useCallback;
      r24 = [];
      r24[0] = r6;
      r20 = make26649(r30);
      r24 = Reflect.apply(r27, r1, [r20, r24]);
      r28 = r7.useEffect;
      r27 = [];
      r27[0] = r14;
      r27[1] = r11;
      r27[2] = r13;
      r27[3] = r22;
      r27[4] = r19;
      r20 = make26650(r30);
      r20 = Reflect.apply(r28, r1, [r20, r27]);
      r27 = r7.useEffect;
      r20 = [];
      r20[0] = r13;
      r20[1] = r19;
      r19 = make26651(r30);
      r19 = Reflect.apply(r27, r1, [r19, r20]);
      r27 = r7.useCallback;
      r20 = [];
      r19 = make26652(r30);
      r27 = Reflect.apply(r27, r1, [r19, r20]);
      r28 = r7.useCallback;
      r20 = [];
      r19 = make26653(r30);
      r39 = Reflect.apply(r28, r1, [r19, r20]);
      r28 = r7.useCallback;
      r20 = [];
      r19 = make26654(r30);
      r38 = Reflect.apply(r28, r1, [r19, r20]);
      r28 = r7.useCallback;
      r20 = [];
      r19 = make26655(r30);
      r19 = Reflect.apply(r28, r1, [r19, r20]);
      r30[41] = r19;
      r20 = r7.useRef;
      r20 = Reflect.apply(r20, r1, [r0]);
      r30[42] = r20;
      r20 = r7.useRef;
      r20 = Reflect.apply(r20, r1, [r3]);
      r30[43] = r20;
      r20 = r7.useRef;
      r20 = Reflect.apply(r20, r1, [r14]);
      r30[44] = r20;
      r20.current = r14;
      r28 = r7.useEffect;
      r20 = [];
      r20[0] = r13;
      r20[1] = r19;
      r20[2] = r14;
      r19 = r44.url;
      r20[3] = r19;
      r19 = make26656(r30);
      r19 = Reflect.apply(r28, r1, [r19, r20]);
      r28 = r7.useEffect;
      r19 = r44.thumb;
      r20 = [];
      r20[0] = r19;
      r19 = make26657(r30);
      r19 = Reflect.apply(r28, r1, [r19, r20]);
      r20 = r7.useEffect;
      r19 = [];
      r19[0] = r14;
      r14 = r44.thumb;
      r19[1] = r14;
      r19[2] = r8;
      r19[3] = r23;
      r14 = make26658(r30);
      r14 = Reflect.apply(r20, r1, [r14, r19]);
      r14 = r7.useRef;
      r14 = Reflect.apply(r14, r1, [r13]);
      r30[45] = r14;
      r20 = r7.useEffect;
      r19 = [];
      r19[0] = r13;
      r19[1] = r9;
      r14 = make26659(r30);
      r14 = Reflect.apply(r20, r1, [r14, r19]);
      r19 = r7.useEffect;
      r14 = [];
      r14[0] = r9;
      r14[1] = r6;
      r9 = make26660(r30);
      r9 = Reflect.apply(r19, r1, [r9, r14]);
      r9 = r44.thumb;
      r28 = null;
      if (!(r9 === r3)) {
        r28 = null;
        if (!(r8)) {
          r28 = r44.thumb;
        }
      }
      r14 = r7.useCallback;
      r9 = [];
      r8 = make26661(r30);
      r9 = Reflect.apply(r14, r1, [r8, r9]);
      r19 = r7.useCallback;
      r14 = [];
      r8 = make26662(r30);
      r8 = Reflect.apply(r19, r1, [r8, r14]);
      r30[46] = r8;
      r8 = r7.useCallback;
      r7 = [];
      r7[0] = r6;
      r6 = make26663(r30);
      r20 = Reflect.apply(r8, r1, [r6, r7]);
      r33 = make26664(r30);
      r30[47] = r33;
      r6 = {key: "light", label: null};
      r7 = "browser.reader.theme.light";
      r7 = Reflect.apply(r22, r1, [r7]);
      r6.label = r7;
      r37 = [];
      r37[0] = r6;
      r6 = {key: "sepia", label: null};
      r7 = "browser.reader.theme.sepia";
      r7 = Reflect.apply(r22, r1, [r7]);
      r6.label = r7;
      r37[1] = r6;
      r6 = {key: "dark", label: null};
      r7 = "browser.reader.theme.dark";
      r7 = Reflect.apply(r22, r1, [r7]);
      r6.label = r7;
      r37[2] = r6;
      r19 = r15[6];
      r8 = r19.jsxs;
      r7 = r26.View;
      r6 = {ref: null, onLayout: null, style: null, children: null};
      r6.ref = r10;
      r6.onLayout = r9;
      r9 = r31[17];
      r9 = Reflect.apply(r34, r1, [r9]);
      r9 = r9.styles;
      r10 = r9.pageBody;
      r9 = [];
      r9[0] = r10;
      r10 = null;
      if (!(r13)) {
        r14 = r31[17];
        r14 = Reflect.apply(r34, r1, [r14]);
        r14 = r14.styles;
        r10 = r14.pageBodyHidden;
      }
      r9[1] = r10;
      r6.style = r9;
      r14 = r19.jsx;
      r9 = r31[18];
      r9 = Reflect.apply(r34, r1, [r9]);
      r10 = r9.BrowserWebView;
      r9 = {ref: null, tab: null, active: null, incognito: null, desktopUa: null, onTitle: null, onUrl: null, onLoading: null, onProgress: null, onError: null, onScroll: null, onScrollY: null, onNavigationState: null, onFindResult: null, onContextMenu: null, onTextSelection: null, onTabSwipe: null};
      r9.ref = r45;
      r9.tab = r44;
      r9.active = r13;
      r45 = r44.incognito;
      r9.incognito = r45;
      r44 = r44.desktopUa;
      r9.desktopUa = r44;
      r9.onTitle = r43;
      r9.onUrl = r42;
      r9.onLoading = r41;
      r9.onProgress = r40;
      r9.onError = r36;
      r9.onScroll = r32;
      r9.onScrollY = r29;
      r9.onNavigationState = r24;
      r9.onFindResult = r21;
      r9.onContextMenu = r18;
      r9.onTextSelection = r17;
      r9.onTabSwipe = r16;
      r10 = Reflect.apply(r14, r1, [r10, r9]);
      r9 = [];
      r9[0] = r10;
      r10 = null;
      if (!(r28 === r3)) {
        r17 = r19.jsx;
        r14 = r26.Animated;
        r16 = r14.View;
        r14 = {pointerEvents: "none", style: null, children: null};
        r18 = r31[17];
        r18 = Reflect.apply(r34, r1, [r18]);
        r18 = r18.styles;
        r21 = r18.pageThumb;
        r18 = [];
        r18[0] = r21;
        r21 = {opacity: null};
        r21.opacity = r23;
        r18[1] = r21;
        r14.style = r18;
        r23 = r19.jsx;
        r21 = r26.Image;
        r18 = {style: null, source: null, resizeMode: "cover", onError: null};
        r24 = r31[17];
        r24 = Reflect.apply(r34, r1, [r24]);
        r24 = r24.styles;
        r24 = r24.pageThumbImage;
        r18.style = r24;
        r24 = {uri: null};
        r24.uri = r28;
        r18.source = r24;
        r24 = make26665(r30);
        r18.onError = r24;
        r18 = Reflect.apply(r23, r1, [r21, r18]);
        r14.children = r18;
        r10 = Reflect.apply(r17, r1, [r16, r14]);
      }
      r9[1] = r10;
      r10 = null;
      if (!(r11 === r3)) {
        r17 = r19.jsxs;
        r16 = r26.View;
        r14 = {style: null, children: null};
        r18 = r31[17];
        r18 = Reflect.apply(r34, r1, [r18]);
        r18 = r18.styles;
        r21 = r18.pageErrorCenter;
        r18 = [];
        r18[0] = r21;
        r21 = {backgroundColor: null};
        r23 = r25.background;
        r21.backgroundColor = r23;
        r18[1] = r21;
        r14.style = r18;
        r23 = r19.jsx;
        r18 = r31[19];
        r18 = Reflect.apply(r34, r1, [r18]);
        r21 = r18.IconWarningOutline16;
        r18 = {size: 36, color: null};
        r24 = r25.error;
        r18.color = r24;
        r21 = Reflect.apply(r23, r1, [r21, r18]);
        r18 = [];
        r18[0] = r21;
        r24 = r19.jsx;
        r36 = r15[4];
        r23 = r36.default;
        r21 = {numberOfLines: 4, style: null, children: null};
        r28 = {fontSize: 14, lineHeight: 20, textAlign: "center", color: null};
        r29 = r25.error;
        r28.color = r29;
        r21.style = r28;
        r21.children = r11;
        r21 = Reflect.apply(r24, r1, [r23, r21]);
        r18[1] = r21;
        r24 = r19.jsx;
        r28 = r15[5];
        r23 = r28.default;
        r21 = {style: null, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
        r29 = r31[17];
        r29 = Reflect.apply(r34, r1, [r29]);
        r29 = r29.styles;
        r32 = r29.pageErrorPrimary;
        r29 = [];
        r29[0] = r32;
        r32 = {backgroundColor: null};
        r40 = r25.primary;
        r32.backgroundColor = r40;
        r29[1] = r32;
        r21.style = r29;
        r40 = "previewBrowser.retry";
        r29 = Reflect.apply(r22, r1, [r40]);
        r21.accessibilityLabel = r29;
        r21.onPress = r27;
        r32 = r19.jsx;
        r29 = r36.default;
        r27 = {style: null, children: null};
        r41 = r31[17];
        r41 = Reflect.apply(r34, r1, [r41]);
        r41 = r41.styles;
        r42 = r41.pageErrorPrimaryText;
        r41 = [];
        r41[0] = r42;
        r42 = {color: null};
        r43 = r25.white;
        r42.color = r43;
        r41[1] = r42;
        r27.style = r41;
        r40 = Reflect.apply(r22, r1, [r40]);
        r27.children = r40;
        r27 = Reflect.apply(r32, r1, [r29, r27]);
        r21.children = r27;
        r21 = Reflect.apply(r24, r1, [r23, r21]);
        r18[2] = r21;
        r24 = r19.jsxs;
        r23 = r26.View;
        r21 = {style: null, children: null};
        r27 = r31[17];
        r27 = Reflect.apply(r34, r1, [r27]);
        r27 = r27.styles;
        r27 = r27.pageErrorLinks;
        r21.style = r27;
        r32 = r19.jsx;
        r29 = r28.default;
        r27 = {accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
        r42 = "browser.openInSystem";
        r40 = Reflect.apply(r22, r1, [r42]);
        r27.accessibilityLabel = r40;
        r27.onPress = r39;
        r41 = r19.jsx;
        r40 = r36.default;
        r39 = {style: null, children: null};
        r43 = r31[17];
        r43 = Reflect.apply(r34, r1, [r43]);
        r43 = r43.styles;
        r44 = r43.pageErrorLink;
        r43 = [];
        r43[0] = r44;
        r44 = {color: null};
        r45 = r25.textMuted;
        r44.color = r45;
        r43[1] = r44;
        r39.style = r43;
        r42 = Reflect.apply(r22, r1, [r42]);
        r39.children = r42;
        r39 = Reflect.apply(r41, r1, [r40, r39]);
        r27.children = r39;
        r29 = Reflect.apply(r32, r1, [r29, r27]);
        r27 = [];
        r27[0] = r29;
        r32 = r19.jsx;
        r29 = r28.default;
        r28 = {accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
        r40 = "browser.page.copyAddress";
        r39 = Reflect.apply(r22, r1, [r40]);
        r28.accessibilityLabel = r39;
        r28.onPress = r38;
        r39 = r19.jsx;
        r38 = r36.default;
        r36 = {style: null, children: null};
        r41 = r31[17];
        r41 = Reflect.apply(r34, r1, [r41]);
        r41 = r41.styles;
        r42 = r41.pageErrorLink;
        r41 = [];
        r41[0] = r42;
        r42 = {color: null};
        r43 = r25.textMuted;
        r42.color = r43;
        r41[1] = r42;
        r36.style = r41;
        r40 = Reflect.apply(r22, r1, [r40]);
        r36.children = r40;
        r36 = Reflect.apply(r39, r1, [r38, r36]);
        r28.children = r36;
        r28 = Reflect.apply(r32, r1, [r29, r28]);
        r27[1] = r28;
        r21.children = r27;
        r21 = Reflect.apply(r24, r1, [r23, r21]);
        r18[3] = r21;
        r14.children = r18;
        r10 = Reflect.apply(r17, r1, [r16, r14]);
      }
      r9[2] = r10;
      r10 = null;
      if (r13) {
        r10 = null;
        if (r12) {
          r10 = null;
          if (!(!(r11 === r10))) {
            r13 = r19.jsxs;
            r12 = r26.View;
            r11 = {style: null, children: null};
            r23 = r15[14];
            r16 = r23.card;
            r14 = [];
            r14[0] = r16;
            r16 = {backgroundColor: null, shadowColor: null};
            r17 = r25.cardBg;
            r16.backgroundColor = r17;
            r17 = r31[20];
            r17 = Reflect.apply(r34, r1, [r17]);
            r17 = r17.ink;
            r17 = r17.shadow;
            r16.shadowColor = r17;
            r14[1] = r16;
            r11.style = r14;
            r17 = r19.jsx;
            r18 = r15[4];
            r16 = r18.default;
            r14 = {style: null, children: null};
            r24 = r23.title;
            r21 = [];
            r21[0] = r24;
            r24 = {color: null};
            r27 = r25.text;
            r24.color = r27;
            r21[1] = r24;
            r14.style = r21;
            r21 = "browser.reader.title";
            r21 = Reflect.apply(r22, r1, [r21]);
            r14.children = r21;
            r16 = Reflect.apply(r17, r1, [r16, r14]);
            r14 = [];
            r14[0] = r16;
            r21 = r19.jsxs;
            r17 = r26.View;
            r16 = {style: null, children: null};
            r24 = r23.row;
            r16.style = r24;
            r28 = r19.jsx;
            r27 = r18.default;
            r24 = {style: null, children: null};
            r32 = r23.rowLabel;
            r29 = [];
            r29[0] = r32;
            r32 = {color: null};
            r36 = r25.textSecondary;
            r32.color = r36;
            r29[1] = r32;
            r24.style = r29;
            r29 = "browser.reader.fontSize";
            r29 = Reflect.apply(r22, r1, [r29]);
            r24.children = r29;
            r27 = Reflect.apply(r28, r1, [r27, r24]);
            r24 = [];
            r24[0] = r27;
            r29 = r19.jsxs;
            r28 = r26.View;
            r27 = {style: null, children: null};
            r32 = r23.chips;
            r27.style = r32;
            r32 = "browser.reader.fontSize.small";
            r48 = Reflect.apply(r22, r1, [r32]);
            r40 = r35.fontSize;
            r32 = r31[21];
            r32 = Reflect.apply(r34, r1, [r32]);
            r32 = r32.READER_FONT_SIZES;
            r39 = r32.small;
            r49 = "font-small";
            r46 = make26666(r30);
            r47 = r40 === r39;
            r50 = void 0;
            r36 = Reflect.apply(r33, r50, [r49, r48, r47, r46]);
            r32 = [];
            r32[0] = r36;
            r36 = "browser.reader.fontSize.medium";
            r48 = Reflect.apply(r22, r1, [r36]);
            r41 = r35.fontSize;
            r36 = r31[21];
            r36 = Reflect.apply(r34, r1, [r36]);
            r36 = r36.READER_FONT_SIZES;
            r40 = r36.medium;
            r49 = "font-medium";
            r46 = make26667(r30);
            r47 = r41 === r40;
            r50 = void 0;
            r36 = Reflect.apply(r33, r50, [r49, r48, r47, r46]);
            r32[1] = r36;
            r36 = "browser.reader.fontSize.large";
            r48 = Reflect.apply(r22, r1, [r36]);
            r41 = r35.fontSize;
            r36 = r31[21];
            r36 = Reflect.apply(r34, r1, [r36]);
            r36 = r36.READER_FONT_SIZES;
            r40 = r36.large;
            r49 = "font-large";
            r46 = make26668(r30);
            r47 = r41 === r40;
            r50 = void 0;
            r36 = Reflect.apply(r33, r50, [r49, r48, r47, r46]);
            r32[2] = r36;
            r27.children = r32;
            r27 = Reflect.apply(r29, r1, [r28, r27]);
            r24[1] = r27;
            r16.children = r24;
            r16 = Reflect.apply(r21, r1, [r17, r16]);
            r14[1] = r16;
            r21 = r19.jsxs;
            r17 = r26.View;
            r16 = {style: null, children: null};
            r24 = r23.row;
            r16.style = r24;
            r28 = r19.jsx;
            r27 = r18.default;
            r24 = {style: null, children: null};
            r32 = r23.rowLabel;
            r29 = [];
            r29[0] = r32;
            r32 = {color: null};
            r36 = r25.textSecondary;
            r32.color = r36;
            r29[1] = r32;
            r24.style = r29;
            r29 = "browser.reader.theme";
            r29 = Reflect.apply(r22, r1, [r29]);
            r24.children = r29;
            r27 = Reflect.apply(r28, r1, [r27, r24]);
            r24 = [];
            r24[0] = r27;
            r29 = r19.jsx;
            r28 = r26.View;
            r27 = {style: null, children: null};
            r32 = r23.chips;
            r27.style = r32;
            r36 = r37.map;
            r32 = make26669(r30);
            r32 = Reflect.apply(r36, r37, [r32]);
            r27.children = r32;
            r27 = Reflect.apply(r29, r1, [r28, r27]);
            r24[1] = r27;
            r16.children = r24;
            r16 = Reflect.apply(r21, r1, [r17, r16]);
            r14[2] = r16;
            r21 = r19.jsxs;
            r17 = r26.View;
            r16 = {style: null, children: null};
            r24 = r23.row;
            r16.style = r24;
            r28 = r19.jsx;
            r27 = r18.default;
            r24 = {style: null, children: null};
            r32 = r23.rowLabel;
            r29 = [];
            r29[0] = r32;
            r32 = {color: null};
            r36 = r25.textSecondary;
            r32.color = r36;
            r29[1] = r32;
            r24.style = r29;
            r29 = "browser.reader.width";
            r29 = Reflect.apply(r22, r1, [r29]);
            r24.children = r29;
            r27 = Reflect.apply(r28, r1, [r27, r24]);
            r24 = [];
            r24[0] = r27;
            r28 = r19.jsxs;
            r27 = r26.View;
            r26 = {style: null, children: null};
            r29 = r23.chips;
            r26.style = r29;
            r29 = "browser.reader.width.narrow";
            r48 = Reflect.apply(r22, r1, [r29]);
            r38 = r35.width;
            r29 = r31[21];
            r29 = Reflect.apply(r34, r1, [r29]);
            r29 = r29.READER_WIDTHS;
            r37 = r29.narrow;
            r49 = "width-narrow";
            r46 = make26670(r30);
            r47 = r38 === r37;
            r50 = void 0;
            r32 = Reflect.apply(r33, r50, [r49, r48, r47, r46]);
            r29 = [];
            r29[0] = r32;
            r32 = "browser.reader.width.normal";
            r48 = Reflect.apply(r22, r1, [r32]);
            r39 = r35.width;
            r32 = r31[21];
            r32 = Reflect.apply(r34, r1, [r32]);
            r32 = r32.READER_WIDTHS;
            r38 = r32.normal;
            r49 = "width-normal";
            r46 = make26671(r30);
            r47 = r39 === r38;
            r50 = void 0;
            r32 = Reflect.apply(r33, r50, [r49, r48, r47, r46]);
            r29[1] = r32;
            r32 = "browser.reader.width.wide";
            r48 = Reflect.apply(r22, r1, [r32]);
            r35 = r35.width;
            r31 = r31[21];
            r31 = Reflect.apply(r34, r1, [r31]);
            r31 = r31.READER_WIDTHS;
            r34 = r31.wide;
            r49 = "width-wide";
            r46 = make26672(r30);
            r47 = r35 === r34;
            r50 = void 0;
            r30 = Reflect.apply(r33, r50, [r49, r48, r47, r46]);
            r29[2] = r30;
            r26.children = r29;
            r26 = Reflect.apply(r28, r1, [r27, r26]);
            r24[1] = r26;
            r16.children = r24;
            r16 = Reflect.apply(r21, r1, [r17, r16]);
            r14[3] = r16;
            r17 = r19.jsx;
            r15 = r15[5];
            r16 = r15.default;
            r15 = {accessibilityRole: "button", accessibilityLabel: null, style: null, onPress: null, children: null};
            r21 = "browser.action.done";
            r24 = Reflect.apply(r22, r1, [r21]);
            r15.accessibilityLabel = r24;
            r26 = r23.done;
            r24 = [];
            r24[0] = r26;
            r26 = {backgroundColor: null};
            r27 = r25.inputBg;
            r26.backgroundColor = r27;
            r24[1] = r26;
            r15.style = r24;
            r15.onPress = r20;
            r20 = r19.jsx;
            r19 = r18.default;
            r18 = {style: null, children: null};
            r24 = r23.doneText;
            r23 = [];
            r23[0] = r24;
            r24 = {color: null};
            r25 = r25.text;
            r24.color = r25;
            r23[1] = r24;
            r18.style = r23;
            r21 = Reflect.apply(r22, r1, [r21]);
            r18.children = r21;
            r18 = Reflect.apply(r20, r1, [r19, r18]);
            r15.children = r18;
            r15 = Reflect.apply(r17, r1, [r16, r15]);
            r14[4] = r15;
            r11.children = r14;
            r10 = Reflect.apply(r13, r1, [r12, r11]);
          }
        }
      }
      r9[3] = r10;
      r6.children = r9;
      r6 = Reflect.apply(r8, r1, [r7, r6]);
      return r6;
    }, env);
  }

  // F26634
  function make26634(env) {
    return H.capture(function fn26634(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r9 = env.p;
      r5 = r9[0];
      r3 = r9[1];
      r4 = r3[9];
      r1 = void 0;
      r4 = Reflect.apply(r5, r1, [r4]);
      r4 = r4.isScreenReaderOn;
      r4 = Reflect.apply(r4, r1, []);
      if (!(r4)) {
        return r1;
      }
      r4 = env;
      r12 = arg1;
      r11 = arg2;
      r6 = globalThis;
      r7 = H.globalValue("HermesInternal");
      r10 = r7.concat;
      r8 = ":";
      r7 = "";
      r8 = Reflect.apply(r10, r7, [r12, r8, r11]);
      r7 = H.globalValue("Date");
      r6 = r7.now;
      r7 = Reflect.apply(r6, r7, []);
      r6 = r4[28];
      r4 = r6.current;
      r4 = r4[r8];
      r2 = null;
      if (!(!(r4 == r2))) {
        r4 = 0;
      }
      r4 = r7 - r4;
      r2 = r9[11];
      if (!(r4 < r2)) {
        r4 = arg3;
        r6 = r6.current;
        r6[r8] = r7;
        r3 = r3[10];
        r3 = Reflect.apply(r5, r1, [r3]);
        r3 = r3.announceForScreenReader;
        r3 = Reflect.apply(r3, r1, [r4]);
        return r1;
      }
      return r1;
    }, env);
  }

  // F26635
  function make26635(env) {
    return H.capture(function fn26635(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r4 = r2[31];
      r3 = {key: null, text: null};
      r5 = arg1;
      r3.key = r5;
      r5 = arg2;
      r3.text = r5;
      r4.current = r3;
      r3 = r2[30];
      r4 = r3.current;
      r0 = null;
      if (!(r4 === r0)) {
        r4 = globalThis;
        r5 = H.globalValue("clearTimeout");
        r4 = r3.current;
        r0 = void 0;
        r4 = Reflect.apply(r5, r0, [r4]);
      }
      r4 = globalThis;
      r4 = H.globalValue("setTimeout");
      r5 = env.p;
      r1 = r5[12];
      r0 = void 0;
      r2 = make33824(r2);
      r2 = Reflect.apply(r4, r0, [r2, r1]);
      r3.current = r2;
      return r0;
    }, env);
  }

  // F26636
  function make26636(env) {
    return H.capture(function fn26636() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = r2[30];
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
      r2 = r2[31];
      r2.current = r1;
      r1 = void 0;
      return r1;
    }, env);
  }

  // F26637
  function make26637(env) {
    return H.capture(function fn26637(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r1 = arg1;
      r4 = {};
      r3 = r2[8];
      r8 = r3.current;
      r9 = r4;
      r5 = H.spread(r9, r8);
      r9 = r4;
      r8 = r1;
      r5 = H.spread(r9, r8);
      r3.current = r4;
      r3 = r2[3];
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, [r4]);
      r3 = r2[9];
      r3 = r3.current;
      r4 = r1.url;
      if (!(r4 === r0)) {
        r5 = r1.url;
        r4 = r3.url;
        if (!(r5 === r4)) {
          r4 = env.p;
          r5 = r4[0];
          r4 = r4[1];
          r4 = r4[11];
          r4 = Reflect.apply(r5, r0, [r4]);
          r6 = r4.updateBrowserTab;
          r5 = r3.id;
          r4 = {url: null};
          r7 = r1.url;
          r4.url = r7;
          r4 = Reflect.apply(r6, r0, [r5, r4]);
        }
      }
      r4 = r1.loading;
      if (!(r4 === r0)) {
        r5 = r1.loading;
        r4 = r3.loading;
        if (!(r5 === r4)) {
          r4 = env.p;
          r5 = r4[0];
          r4 = r4[1];
          r4 = r4[11];
          r4 = Reflect.apply(r5, r0, [r4]);
          r5 = r4.updateBrowserTab;
          r4 = r3.id;
          r3 = {loading: null};
          r6 = r1.loading;
          r3.loading = r6;
          r3 = Reflect.apply(r5, r0, [r4, r3]);
        }
      }
      r3 = r1.loading;
      if (!(r3 === r0)) {
        r2 = r2[21];
        r1 = r1.loading;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      return r0;
    }, env);
  }

  // F26638
  function make26638(env) {
    return H.capture(function fn26638() {
      const value = env[8];
      const value2 = {};
      const get_p = env.p;
      const value3 = get_p[13];
      H.spread(value2, value3);
      const value4 = env[0];
      const get_url = value4.url;
      H.own(value2, "url", get_url);
      value.current = value2;
      const value5 = env[14];
      value5(null);
      const value6 = env[16];
      value6.current = false;
      const value7 = env[15];
      value7(false);
      const value8 = env[19];
      const get_readerStyle = value4.readerStyle;
      value8.current = get_readerStyle;
      const value9 = env[18];
      const get_readerStyle2 = value4.readerStyle;
      value9(get_readerStyle2);
      const value10 = env[21];
      value10(false);
      const value11 = env[23];
      value11(false);
      const value12 = env[34];
      value12.current = false;
      const value13 = env[37];
      value13.current = false;
      const value14 = env[33];
      value14();
      return void 0;
    }, env);
  }

  // F26639
  function make26639(env) {
    return H.capture(function fn26639() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = env;
      r5 = r3[12];
      r6 = r5.current;
      r4 = r3[0];
      r2 = r4.id;
      if (!(r6 === r2)) {
        r2 = r4.id;
        r5.current = r2;
        r2 = env.p;
        r5 = r2[0];
        r2 = r2[1];
        r2 = r2[11];
        r0 = void 0;
        r2 = Reflect.apply(r5, r0, [r2]);
        r5 = r2.updateBrowserTab;
        r2 = {scrollY: null};
        r3 = r3[11];
        r7 = r3.current;
        r2.scrollY = r7;
        r2 = Reflect.apply(r5, r0, [r6, r2]);
        r5 = r4.scrollY;
        r2 = 0;
        r1 = r5 > r2;
        if (r1) {
          r2 = r4.scrollY;
        }
        r3.current = r2;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F26640
  function make26640(env) {
    return H.capture(function fn26640() {
      return make33825(env);
    }, env);
  }

  // F26641
  function make26641(env) {
    return H.capture(function fn26641() {
      return make33826(env);
    }, env);
  }

  // F26642
  function make26642(env) {
    return H.capture(function fn26642() {
      return make33827(env);
    }, env);
  }

  // F26643
  function make26643(env) {
    return H.capture(function fn26643(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = arg1;
      r3 = r1[11];
      r3.current = r2;
      r1 = r1[4];
      r0 = null;
      if (!(r1 == r0)) {
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F26644
  function make26644(env) {
    return H.capture(function fn26644(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = arg1;
      r2 = env;
      r2 = r2[9];
      r2 = r2.current;
      r3 = r5.length;
      r0 = 0;
      if (!(!(r3 > r0))) {
        r3 = r2.title;
        if (!(r5 === r3)) {
          r3 = env.p;
          r4 = r3[0];
          r3 = r3[1];
          r3 = r3[11];
          r1 = void 0;
          r3 = Reflect.apply(r4, r1, [r3]);
          r4 = r3.updateBrowserTab;
          r3 = r2.id;
          r2 = {title: null};
          r2.title = r5;
          r2 = Reflect.apply(r4, r1, [r3, r2]);
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F26645
  function make26645(env) {
    return H.capture(function fn26645(arg1) {
      const value = env[40];
      const value2 = {url: null};
      value2.url = arg1;
      return value(value2);
    }, env);
  }

  // F26646
  function make26646(env) {
    return H.capture(function fn26646(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = arg1;
      if (!(r5)) {
        r4 = {loading: null};
        r4.loading = r5;
      } else {
        r3 = {loading: null, find: null};
        r3.loading = r5;
        r4 = r3;
      }
      r3 = env;
      if (r5) {
        r6 = r3[16];
        r7 = r6.current;
        if (r7) {
          r1 = false;
          r6.current = r1;
          r6 = r3[15];
          r2 = void 0;
          r6 = Reflect.apply(r6, r2, [r1]);
          r4.readerOn = r1;
        }
      }
      if (r5) {
        r5 = r3[34];
        r1 = true;
        r5.current = r1;
        r6 = r3[35];
        r5 = r6.current;
        r0 = 1;
        r5 = r5 + r0;
        r6.current = r5;
        r5 = r3[37];
        r1 = false;
        r5.current = r1;
        r5 = r3[33];
        r1 = void 0;
        r5 = Reflect.apply(r5, r1, []);
      }
      r3 = r3[40];
      r1 = void 0;
      r3 = Reflect.apply(r3, r1, [r4]);
      return r1;
    }, env);
  }

  // F26647
  function make26647(env) {
    return H.capture(function fn26647(arg1) {
      const value = env[40];
      const value2 = {progress: null};
      value2.progress = arg1;
      return value(value2);
    }, env);
  }

  // F26648
  function make26648(env) {
    return H.capture(function fn26648(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r4 = arg1;
            r6 = r3[40];
            r5 = {find: null};
            r5.find = r4;
            r1 = void 0;
            r5 = Reflect.apply(r6, r1, [r5]);
            r2 = null;
            if (r4 === r2) { block = 176; continue; }
            r5 = r4.matches;
            r0 = 0;
            if (r5 <= r0) { block = 147; continue; }
            r5 = r4.index;
            if (r5 <= r0) { block = 147; continue; }
            r6 = r3[32];
            r10 = r4.matches;
            r9 = r4.index;
            r5 = globalThis;
            r5 = H.globalValue("HermesInternal");
            r8 = r5.concat;
            r7 = "/";
            r5 = "";
            r5 = Reflect.apply(r8, r5, [r10, r7, r9]);
            r8 = r3[6];
            r7 = {count: null, index: null};
            r9 = r4.matches;
            r7.count = r9;
            r4 = r4.index;
            r7.index = r4;
            r4 = "browser.announce.findMatches";
            r4 = Reflect.apply(r8, r1, [r4, r7]);
            r4 = Reflect.apply(r6, r1, [r5, r4]);
            block = 174; continue;
          case 147:
            r6 = r3[32];
            r5 = r3[6];
            r4 = "browser.announce.findNoMatch";
            r5 = Reflect.apply(r5, r1, [r4]);
            r4 = "none";
            r4 = Reflect.apply(r6, r1, [r4, r5]);
          case 174:
            return r1;
          case 176:
            r3 = r3[33];
            r3 = Reflect.apply(r3, r1, []);
            return r1;
        }
      }
    }, env);
  }

  // F26649
  function make26649(env) {
    return H.capture(function fn26649(arg1) {
      const value = env[40];
      const value2 = {canGoBack: null, canGoForward: null};
      const get_canGoBack = arg1.canGoBack;
      value2.canGoBack = get_canGoBack;
      const get_canGoForward = arg1.canGoForward;
      value2.canGoForward = get_canGoForward;
      return value(value2);
    }, env);
  }

  // F26650
  function make26650(env) {
    return H.capture(function fn26650() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = env;
      r2 = r3[20];
      if (!(r2)) {
        r2 = r3[34];
        r4 = r2.current;
        if (r4) {
          r1 = false;
          r2.current = r1;
          r2 = r3[37];
          r4 = r2.current;
          if (!(r4)) {
            r4 = r3[13];
            r0 = null;
            if (!(!(r4 === r0))) {
              r4 = r3[1];
              if (!(r4)) {
                r0 = void 0;
                return r0;
              }
              r6 = r3[29];
              r4 = r3[8];
              r4 = r4.current;
              r5 = r4.url;
              if (!(r5)) {
                r4 = r3[9];
                r4 = r4.current;
                r5 = r4.url;
              }
              r4 = r3[6];
              r3 = "browser.announce.pageLoaded";
              r0 = void 0;
              r4 = Reflect.apply(r4, r0, [r3]);
              r3 = "load";
              r3 = Reflect.apply(r6, r0, [r3, r5, r4]);
              return r0;
            }
            r0 = void 0;
            return r0;
          }
          r2.current = r1;
          r1 = void 0;
          return r1;
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F26651
  function make26651(env) {
    return H.capture(function fn26651() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r1 = r0[1];
              if (r1) { block = 14; continue; }
              r1 = void 0;
              return r1;
            case 14:
              handler = -1;
              r1 = r0[38];
              r2 = r1.current;
              r1 = r2.clear;
              r1 = Reflect.apply(r1, r2, []);
              r1 = env.p;
              r4 = r1[0];
              r2 = r1[1];
              r3 = r2[13];
              r2 = void 0;
              r3 = Reflect.apply(r4, r2, [r3]);
              r3 = r3.listDownloads;
              r5 = Reflect.apply(r3, r2, []);
              r3 = r5;
              r4 = H.begin(r3);
            case 71:
              handler = -1;
              r5 = r3;
              step = H.next(r4); if (step) { r5 = step.value; } else { r4 = r5 = void 0; };
              r6 = r4;
              if (r6 === r2) { block = 124; continue; }
              handler = 117;
              r6 = r0[38];
              r8 = r6.current;
              r7 = r8.set;
              r6 = r5.id;
              r5 = r5.status;
              r5 = Reflect.apply(r7, r8, [r6, r5]);
              block = 71; continue;
            case 117:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 124:
              handler = -1;
              r3 = r1[0];
              r1 = r1[1];
              r1 = r1[13];
              r1 = Reflect.apply(r3, r2, [r1]);
              r1 = r1.subscribeDownloads;
              r0 = make33828(r0);
              r0 = Reflect.apply(r1, r2, [r0]);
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

  // F26652
  function make26652(env) {
    return H.capture(function fn26652() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r3 = r2[14];
      r0 = null;
      r1 = void 0;
      r3 = Reflect.apply(r3, r1, [r0]);
      r2 = r2[7];
      r3 = r2.current;
      if (!(r3 == r0)) {
        r2 = r3.reload;
        r2 = Reflect.apply(r2, r3, []);
      }
      return r1;
    }, env);
  }

  // F26653
  function make26653(env) {
    return H.capture(function fn26653() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = env;
      r1 = env.p;
      r3 = r1[0];
      r1 = r1[1];
      r2 = r1[14];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r2 = r2.openInSystemBrowser;
      r1 = r1[15];
      r1 = Reflect.apply(r3, r0, [r1]);
      r3 = r1.originalPreviewUrl;
      r1 = r4[8];
      r1 = r1.current;
      r1 = r1.url;
      if (!(r1)) {
        r4 = r4[9];
        r4 = r4.current;
        r1 = r4.url;
      }
      r1 = Reflect.apply(r3, r0, [r1]);
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F26654
  function make26654(env) {
    return H.capture(function fn26654() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = env;
      r1 = env.p;
      r3 = r1[0];
      r1 = r1[1];
      r2 = r1[14];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r2 = r2.copyText;
      r1 = r1[15];
      r1 = Reflect.apply(r3, r0, [r1]);
      r3 = r1.originalPreviewUrl;
      r1 = r4[8];
      r1 = r1.current;
      r1 = r1.url;
      if (!(r1)) {
        r4 = r4[9];
        r4 = r4.current;
        r1 = r4.url;
      }
      r1 = Reflect.apply(r3, r0, [r1]);
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F26655
  function make26655(env) {
    return H.capture(function fn26655() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      r4 = env;
      r5 = r4[24];
      r8 = r5.current;
      r5 = r4[26];
      r5 = r5.current;
      r14 = r5.width;
      r15 = r5.height;
      r3 = null;
      if (!(r8 === r3)) {
        r0 = 0;
        if (!(r14 <= r0)) {
          if (!(r15 <= r0)) {
            r10 = r4[25];
            r5 = r10.current;
            if (!(r5)) {
              r16 = env.p;
              r7 = r16[0];
              r6 = r16[1];
              r5 = r6[16];
              r1 = void 0;
              r5 = Reflect.apply(r7, r1, [r5]);
              r5 = r5.canCaptureView;
              r5 = Reflect.apply(r5, r1, []);
              if (r5) {
                r5 = r16[3];
                r5 = r5.findNodeHandle;
                r8 = Reflect.apply(r5, r1, [r8]);
                if (!(r8 == r3)) {
                  r5 = H.scope(env);
                  r9 = r4[9];
                  r9 = r9.current;
                  r9 = r9.id;
                  r5[0] = r9;
                  r9 = globalThis;
                  r12 = H.globalValue("Math");
                  r11 = r12.min;
                  r2 = r16[8];
                  r13 = H.globalValue("Math");
                  r9 = r13.round;
                  r3 = r16[7];
                  r0 = r3 * r15;
                  r0 = r0 / r14;
                  r9 = Reflect.apply(r9, r13, [r0]);
                  r9 = Reflect.apply(r11, r12, [r2, r9]);
                  r2 = true;
                  r10.current = r2;
                  r6 = r6[12];
                  r6 = Reflect.apply(r7, r1, [r6]);
                  r7 = r6.captureRef;
                  r6 = {format: "jpg", quality: 0.6, width: null, height: null, result: "tmpfile"};
                  r6.width = r3;
                  r6.height = r9;
                  r7 = Reflect.apply(r7, r1, [r8, r6]);
                  r6 = r7.then;
                  r5 = make33829(r5);
                  r7 = Reflect.apply(r6, r7, [r5]);
                  r6 = r7.catch;
                  r5 = make33830(r1);
                  r6 = Reflect.apply(r6, r7, [r5]);
                  r5 = r6.finally;
                  r4 = make33831(r4);
                  r4 = Reflect.apply(r5, r6, [r4]);
                  return r1;
                }
                return r1;
              }
            }
          }
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F26656
  function make26656(env) {
    return H.capture(function fn26656() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r2 = r3[1];
      if (r2) {
        r2 = r3[20];
        if (!(r2)) {
          r2 = H.scope(env);
          r4 = globalThis;
          r4 = H.globalValue("setTimeout");
          r5 = env.p;
          r1 = r5[9];
          r0 = void 0;
          r3 = make33832(r3);
          r3 = Reflect.apply(r4, r0, [r3, r1]);
          r2[0] = r3;
          r2 = make33833(r2);
          return r2;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F26657
  function make26657(env) {
    return H.capture(function fn26657() {
      const value = env[23];
      value(false);
      return void 0;
    }, env);
  }

  // F26658
  function make26658(env) {
    return H.capture(function fn26658() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r3 = r2[0];
      r3 = r3.thumb;
      r1 = null;
      if (!(r3 === r1)) {
        r3 = r2[22];
        if (!(r3)) {
          r3 = r2[20];
          if (!(r3)) {
            r3 = H.scope(null);
            r4 = env.p;
            r4 = r4[3];
            r7 = r4.Animated;
            r6 = r7.timing;
            r5 = r2[27];
            r4 = {toValue: 0, duration: 180, useNativeDriver: true};
            r5 = Reflect.apply(r6, r7, [r5, r4]);
            r3[0] = r5;
            r4 = r5.start;
            r4 = Reflect.apply(r4, r5, []);
            r3 = make33834(r3);
            return r3;
          }
          r4 = r2[27];
          r3 = r4.setValue;
          r0 = 1;
          r3 = Reflect.apply(r3, r4, [r0]);
          r1 = void 0;
          return r1;
        }
      }
      r3 = r2[27];
      r2 = r3.setValue;
      r0 = 0;
      r2 = Reflect.apply(r2, r3, [r0]);
      r1 = void 0;
      return r1;
    }, env);
  }

  // F26659
  function make26659(env) {
    return H.capture(function fn26659() {
      var r0, r1, r2, r3, r4;
      r1 = env;
      r2 = r1[45];
      r3 = r2.current;
      if (!(r3)) {
        r3 = r1[1];
        if (r3) {
          r3 = r1[2];
          r0 = null;
          if (!(r3 === r0)) {
            r4 = r1[10];
            r3 = r3.seq;
            r4.current = r3;
          }
        }
      }
      r1 = r1[1];
      r2.current = r1;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F26660
  function make26660(env) {
    return H.capture(function fn26660() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r6 = r4[2];
            r3 = null;
            if (r6 === r3) { block = 514; continue; }
            r7 = r6.seq;
            r8 = r4[10];
            r5 = r8.current;
            if (r7 === r5) { block = 514; continue; }
            r5 = r4[7];
            r5 = r5.current;
            if (r5 === r3) { block = 510; continue; }
            r7 = r6.seq;
            r8.current = r7;
            r8 = r6.kind;
            r7 = "back";
            if (r8 === r7) { block = 496; continue; }
            r8 = r6.kind;
            r7 = "forward";
            if (r8 === r7) { block = 484; continue; }
            r8 = r6.kind;
            r7 = "reload";
            if (r8 === r7) { block = 461; continue; }
            r8 = r6.kind;
            r7 = "reader";
            if (r8 === r7) { block = 391; continue; }
            r8 = r6.kind;
            r7 = "viewport";
            if (!(r8 === r7)) { block = 160; continue; }
            r7 = r6.preset;
            r1 = void 0;
            if (!(r7 === r1)) { block = 372; continue; }
          case 160:
            r8 = r6.kind;
            r7 = "find";
            if (r8 === r7) { block = 321; continue; }
            r8 = r6.kind;
            r7 = "zoomIn";
            if (r8 === r7) { block = 306; continue; }
            r8 = r6.kind;
            r7 = "zoomOut";
            if (r8 === r7) { block = 291; continue; }
            r8 = r6.kind;
            r7 = "zoomFit";
            if (r8 === r7) { block = 272; continue; }
            r8 = r6.kind;
            r7 = "scrollTop";
            if (r8 === r7) { block = 257; continue; }
            r7 = r4[37];
            r1 = true;
            r7.current = r1;
            r7 = r5.stopLoading;
            r7 = Reflect.apply(r7, r5, []);
            block = 506; continue;
          case 257:
            r7 = r5.scrollToSmoothTop;
            r7 = Reflect.apply(r7, r5, []);
            block = 506; continue;
          case 272:
            r7 = r5.setPageZoom;
            r0 = 1;
            r7 = Reflect.apply(r7, r5, [r0]);
            block = 506; continue;
          case 291:
            r7 = r5.zoomOut;
            r7 = Reflect.apply(r7, r5, []);
            block = 506; continue;
          case 306:
            r7 = r5.zoomIn;
            r7 = Reflect.apply(r7, r5, []);
            block = 506; continue;
          case 321:
            r10 = r5.find;
            r9 = r6.query;
            if (!(r9 == r3)) { block = 340; continue; }
            r9 = "";
          case 340:
            r8 = r6.direction;
            if (!(r8 == r3)) { block = 354; continue; }
            r8 = "next";
          case 354:
            r7 = r6.options;
            r7 = Reflect.apply(r10, r5, [r9, r8, r7]);
            block = 506; continue;
          case 372:
            r7 = r5.setViewport;
            r6 = r6.preset;
            r6 = Reflect.apply(r7, r5, [r6]);
            block = 506; continue;
          case 391:
            r6 = r4[16];
            r7 = r6.current;
            r2 = !r7;
            r6.current = r2;
            r6 = r4[15];
            r1 = void 0;
            r6 = Reflect.apply(r6, r1, [r2]);
            r7 = r4[40];
            r6 = {readerOn: null};
            r6.readerOn = r2;
            r6 = Reflect.apply(r7, r1, [r6]);
            r7 = r5.toggleReader;
            r6 = r4[19];
            r6 = r6.current;
            r6 = Reflect.apply(r7, r5, [r6]);
            block = 506; continue;
          case 461:
            r4 = r4[14];
            r1 = void 0;
            r4 = Reflect.apply(r4, r1, [r3]);
            r4 = r5.reload;
            r4 = Reflect.apply(r4, r5, []);
            block = 506; continue;
          case 484:
            r4 = r5.goForward;
            r4 = Reflect.apply(r4, r5, []);
            block = 506; continue;
          case 496:
            r4 = r5.goBack;
            r4 = Reflect.apply(r4, r5, []);
          case 506:
            r1 = void 0;
            return r1;
          case 510:
            r1 = void 0;
            return r1;
          case 514:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F26661
  function make26661(env) {
    return H.capture(function fn26661(arg1) {
      const value = env[26];
      const get_nativeEvent = arg1.nativeEvent;
      const get_layout = get_nativeEvent.layout;
      value.current = get_layout;
      return void 0;
    }, env);
  }

  // F26662
  function make26662(env) {
    return H.capture(function fn26662(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r4 = arg1;
      r3 = r2[19];
      r3.current = r4;
      r3 = r2[18];
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, [r4]);
      r3 = env.p;
      r5 = r3[0];
      r3 = r3[1];
      r3 = r3[11];
      r3 = Reflect.apply(r5, r0, [r3]);
      r6 = r3.updateBrowserTab;
      r3 = r2[9];
      r3 = r3.current;
      r5 = r3.id;
      r3 = {readerStyle: null};
      r3.readerStyle = r4;
      r3 = Reflect.apply(r6, r0, [r5, r3]);
      r2 = r2[7];
      r3 = r2.current;
      r1 = null;
      if (!(r3 == r1)) {
        r2 = r3.setReaderStyle;
        r2 = Reflect.apply(r2, r3, [r4]);
      }
      return r0;
    }, env);
  }

  // F26663
  function make26663(env) {
    return H.capture(function fn26663() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[16];
      r0 = false;
      r3.current = r0;
      r3 = r2[15];
      r1 = void 0;
      r3 = Reflect.apply(r3, r1, [r0]);
      r4 = r2[40];
      r3 = {readerOn: false};
      r3 = Reflect.apply(r4, r1, [r3]);
      r3 = r2[7];
      r4 = r3.current;
      r0 = null;
      if (!(r4 == r0)) {
        r3 = r4.toggleReader;
        r2 = r2[19];
        r2 = r2.current;
        r2 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F26664 · readerChip
  function make26664(env) {
    return H.capture(function readerChip(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r8 = arg2;
      r5 = arg3;
      r6 = env.p;
      r7 = r6[6];
      r4 = r7.jsx;
      r1 = r6[5];
      r3 = r1.default;
      r2 = {accessibilityRole: "button", accessibilityState: null, accessibilityLabel: null, style: null, onPress: null, children: null};
      r1 = {selected: null};
      r1.selected = r5;
      r2.accessibilityState = r1;
      r2.accessibilityLabel = r8;
      r9 = r6[14];
      r1 = r9.chip;
      r11 = [];
      r11[0] = r1;
      r1 = env;
      r12 = r1[5];
      if (!(r5)) {
        r13 = r12.inputBg;
        r1 = r12;
      } else {
        r13 = r12.primary;
        r1 = r12;
      }
      r10 = arg4;
      r12 = {backgroundColor: null};
      r12.backgroundColor = r13;
      r11[1] = r12;
      r2.style = r11;
      r2.onPress = r10;
      r7 = r7.jsx;
      r6 = r6[4];
      r6 = r6.default;
      r10 = r9.chipText;
      r9 = [];
      r9[0] = r10;
      if (!(r5)) {
        r11 = r1.textSecondary;
      } else {
        r11 = r1.white;
      }
      r1 = arg1;
      r5 = {numberOfLines: 1, style: null, children: null};
      r10 = {color: null};
      r10.color = r11;
      r9[1] = r10;
      r5.style = r9;
      r5.children = r8;
      r0 = void 0;
      r5 = Reflect.apply(r7, r0, [r6, r5]);
      r2.children = r5;
      r1 = Reflect.apply(r4, r0, [r3, r2, r1]);
      return r1;
    }, env);
  }

  // F26665 · onError
  function make26665(env) {
    return H.capture(function onError() {
      const value = env[23];
      return value(true);
    }, env);
  }

  // F26666
  function make26666(env) {
    return H.capture(function fn26666() {
      const value = env[46];
      const value2 = {};
      const value3 = env[17];
      H.spread(value2, value3);
      const get_p = env.p;
      const value4 = get_p[0];
      const value5 = get_p[1];
      const value6 = value5[21];
      const value7 = value4(value6);
      const get_READER_FONT_SIZES = value7.READER_FONT_SIZES;
      const get_small = get_READER_FONT_SIZES.small;
      H.own(value2, "fontSize", get_small);
      return value(value2);
    }, env);
  }

  // F26667
  function make26667(env) {
    return H.capture(function fn26667() {
      const value = env[46];
      const value2 = {};
      const value3 = env[17];
      H.spread(value2, value3);
      const get_p = env.p;
      const value4 = get_p[0];
      const value5 = get_p[1];
      const value6 = value5[21];
      const value7 = value4(value6);
      const get_READER_FONT_SIZES = value7.READER_FONT_SIZES;
      const get_medium = get_READER_FONT_SIZES.medium;
      H.own(value2, "fontSize", get_medium);
      return value(value2);
    }, env);
  }

  // F26668
  function make26668(env) {
    return H.capture(function fn26668() {
      const value = env[46];
      const value2 = {};
      const value3 = env[17];
      H.spread(value2, value3);
      const get_p = env.p;
      const value4 = get_p[0];
      const value5 = get_p[1];
      const value6 = value5[21];
      const value7 = value4(value6);
      const get_READER_FONT_SIZES = value7.READER_FONT_SIZES;
      const get_large = get_READER_FONT_SIZES.large;
      H.own(value2, "fontSize", get_large);
      return value(value2);
    }, env);
  }

  // F26669
  function make26669(env) {
    return H.capture(function fn26669(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[47];
      const get_key = arg1.key;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value2 = Reflect.apply(get_concat, "theme-", [get_key]);
      const get_label = arg1.label;
      const value3 = env[17];
      const get_theme = value3.theme;
      const get_key2 = arg1.key;
      const value4 = make33835(scope);
      const value5 = get_theme === get_key2;
      return value(value2, get_label, value5, value4);
    }, env);
  }

  // F26670
  function make26670(env) {
    return H.capture(function fn26670() {
      const value = env[46];
      const value2 = {};
      const value3 = env[17];
      H.spread(value2, value3);
      const get_p = env.p;
      const value4 = get_p[0];
      const value5 = get_p[1];
      const value6 = value5[21];
      const value7 = value4(value6);
      const get_READER_WIDTHS = value7.READER_WIDTHS;
      const get_narrow = get_READER_WIDTHS.narrow;
      H.own(value2, "width", get_narrow);
      return value(value2);
    }, env);
  }

  // F26671
  function make26671(env) {
    return H.capture(function fn26671() {
      const value = env[46];
      const value2 = {};
      const value3 = env[17];
      H.spread(value2, value3);
      const get_p = env.p;
      const value4 = get_p[0];
      const value5 = get_p[1];
      const value6 = value5[21];
      const value7 = value4(value6);
      const get_READER_WIDTHS = value7.READER_WIDTHS;
      const get_normal = get_READER_WIDTHS.normal;
      H.own(value2, "width", get_normal);
      return value(value2);
    }, env);
  }

  // F26672
  function make26672(env) {
    return H.capture(function fn26672() {
      const value = env[46];
      const value2 = {};
      const value3 = env[17];
      H.spread(value2, value3);
      const get_p = env.p;
      const value4 = get_p[0];
      const value5 = get_p[1];
      const value6 = value5[21];
      const value7 = value4(value6);
      const get_READER_WIDTHS = value7.READER_WIDTHS;
      const get_wide = get_READER_WIDTHS.wide;
      H.own(value2, "width", get_wide);
      return value(value2);
    }, env);
  }

  // F33824
  function make33824(env) {
    return H.capture(function fn33824() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r1 = r2[30];
      r0 = null;
      r1.current = r0;
      r3 = r2[31];
      r1 = r3.current;
      r3.current = r0;
      if (!(r1 === r0)) {
        r4 = r2[29];
        r3 = r1.key;
        r2 = r1.text;
        r1 = "find";
        r0 = void 0;
        r1 = Reflect.apply(r4, r0, [r1, r3, r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F33825
  function make33825(env) {
    return H.capture(function fn33825() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[11];
      const value4 = value(value3);
      const get_updateBrowserTab = value4.updateBrowserTab;
      const value5 = env[9];
      const get_current = value5.current;
      const get_id = get_current.id;
      const value6 = {scrollY: null};
      const value7 = env[11];
      const get_current2 = value7.current;
      value6.scrollY = get_current2;
      get_updateBrowserTab(get_id, value6);
      return void 0;
    }, env);
  }

  // F33826
  function make33826(env) {
    return H.capture(function fn33826() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = H.scope(null);
      r1 = env;
      r1 = r1[9];
      r1 = r1.current;
      r4[0] = r1;
      r2 = r1.thumb;
      r0 = null;
      if (!(r2 === r0)) {
        r2 = env.p;
        r3 = r2[0];
        r2 = r2[1];
        r5 = r2[11];
        r0 = void 0;
        r5 = Reflect.apply(r3, r0, [r5]);
        r5 = r5.getBrowserSnapshot;
        r5 = Reflect.apply(r5, r0, []);
        r6 = r5.tabs;
        r5 = r6.some;
        r4 = make37351(r4);
        r4 = Reflect.apply(r5, r6, [r4]);
        if (!(r4)) {
          r2 = r2[12];
          r2 = Reflect.apply(r3, r0, [r2]);
          r2 = r2.releaseCapture;
          r1 = r1.thumb;
          r1 = Reflect.apply(r2, r0, [r1]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F33827
  function make33827(env) {
    return H.capture(function fn33827() {
      const value = env[33];
      return value();
    }, env);
  }

  // F33828
  function make33828(env) {
    return H.capture(function fn33828() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r8 = env;
              r0 = void 0;
              r7 = void 0;
              r1 = env.p;
              r2 = r1[0];
              r1 = r1[1];
              r1 = r1[13];
              r1 = Reflect.apply(r2, r0, [r1]);
              r1 = r1.listDownloads;
              r1 = Reflect.apply(r1, r0, []);
              r6 = r1;
              r2 = H.begin(r6);
              r5 = "browser.announce.downloadDone";
              r4 = "download";
              r3 = "done";
              r1 = "started";
            case 59:
              handler = -1;
              r9 = r6;
              step = H.next(r2); if (step) { r10 = step.value; } else { r2 = r10 = void 0; };
              r9 = r2;
              if (r9 === r0) { block = 184; continue; }
              handler = 177;
              r7 = r10;
              r11 = r8[38];
              r13 = r11.current;
              r12 = r13.get;
              r9 = r10.id;
              r9 = Reflect.apply(r12, r13, [r9]);
              r13 = r11.current;
              r12 = r13.set;
              r11 = r10.id;
              r10 = r10.status;
              r10 = Reflect.apply(r12, r13, [r11, r10]);
              if (!(r9 === r1)) { block = 175; continue; }
              r9 = r7;
              r9 = r9.status;
              if (!(r9 === r3)) { block = 175; continue; }
              r11 = r8[29];
              r9 = r7;
              r10 = r9.url;
              r12 = r8[39];
              r9 = r12.current;
              r9 = Reflect.apply(r9, r12, [r5]);
              r9 = Reflect.apply(r11, r0, [r4, r10, r9]);
            case 175:
              handler = 177;
              block = 59; continue;
            case 177:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 184:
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

  // F33829
  function make33829(env) {
    return H.capture(function fn33829(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r6 = env.p.p;
      r3 = H.scope(r6);
      r5 = arg1;
      r4 = env.p;
      r4 = r4[9];
      r4 = r4.current;
      r4 = r4.thumb;
      r3[0] = r4;
      r7 = r6[0];
      r6 = r6[1];
      r6 = r6[11];
      r1 = void 0;
      r6 = Reflect.apply(r7, r1, [r6]);
      r8 = r6.updateBrowserTab;
      r6 = env;
      r7 = r6[0];
      r6 = {thumb: null};
      r6.thumb = r5;
      r6 = Reflect.apply(r8, r1, [r7, r6]);
      r2 = null;
      if (!(r4 === r2)) {
        if (!(r4 === r5)) {
          r4 = globalThis;
          r4 = H.globalValue("setTimeout");
          r0 = 1000;
          r3 = make37352(r3);
          r3 = Reflect.apply(r4, r1, [r3, r0]);
        }
      }
      return r1;
    }, env);
  }

  // F33830
  function make33830(env) {
    return H.capture(function fn33830() {
      return void 0;
    }, env);
  }

  // F33831
  function make33831(env) {
    return H.capture(function fn33831() {
      const value = env[25];
      value.current = false;
      return void 0;
    }, env);
  }

  // F33832
  function make33832(env) {
    return H.capture(function fn33832() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r2 = r1[36];
      r2 = r2.current;
      if (r2) {
        r2 = r1[44];
        r2 = r2.current;
        if (!(r2)) {
          r5 = r1[43];
          r3 = r5.current;
          r4 = r1[35];
          r2 = r4.current;
          if (!(r3 === r2)) {
            r2 = globalThis;
            r6 = H.globalValue("Date");
            r3 = r6.now;
            r7 = Reflect.apply(r3, r6, []);
            r3 = r1[42];
            r6 = r3.current;
            r6 = r7 - r6;
            r7 = env.p;
            r0 = r7[10];
            if (!(r6 < r0)) {
              r4 = r4.current;
              r5.current = r4;
              r4 = H.globalValue("Date");
              r2 = r4.now;
              r2 = Reflect.apply(r2, r4, []);
              r3.current = r2;
              r1 = r1[41];
              r0 = void 0;
              r1 = Reflect.apply(r1, r0, []);
              return r0;
            }
            r0 = void 0;
            return r0;
          }
          r0 = void 0;
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F33833
  function make33833(env) {
    return H.capture(function fn33833() {
      const global_clearTimeout = H.globalValue("clearTimeout");
      const value = env[0];
      return global_clearTimeout(value);
    }, env);
  }

  // F33834
  function make33834(env) {
    return H.capture(function fn33834() {
      const value = env[0];
      const get_stop = value.stop;
      return Reflect.apply(get_stop, value, []);
    }, env);
  }

  // F33835
  function make33835(env) {
    return H.capture(function fn33835() {
      const get_p = env.p;
      const value = get_p[46];
      const value2 = {};
      const value3 = get_p[17];
      H.spread(value2, value3);
      const value4 = env[0];
      const get_key = value4.key;
      H.own(value2, "theme", get_key);
      return value(value2);
    }, env);
  }

  // F37351
  function make37351(env) {
    return H.capture(function fn37351(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      const get_id2 = value.id;
      return get_id === get_id2;
    }, env);
  }

  // F37352
  function make37352(env) {
    return H.capture(function fn37352() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[12];
      const value4 = value(value3);
      const get_releaseCapture = value4.releaseCapture;
      const value5 = env[0];
      return get_releaseCapture(value5);
    }, env);
  }

  return make2310(void 0);
};
