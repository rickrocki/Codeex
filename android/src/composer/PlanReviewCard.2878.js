// Metro 2878 · PlanReviewCard
module.exports = function(H) {
  // F2879
  function make2879(env) {
    return H.capture(function module2878(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_planReviewSummary = make18621(scope);
      scope[13] = fn_planReviewSummary;
      scope[14] = make18623(scope);
      scope[15] = make18624(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make18622(scope);
      exports.planReviewSummary = fn_planReviewSummary;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value7;
      const value8 = dependencies[4];
      const imported5 = metroRequire(value8);
      scope[4] = imported5;
      const value9 = dependencies[0];
      const imported6 = metroRequire(value9);
      const get_default3 = imported6.default;
      const value10 = dependencies[5];
      const imported7 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[5] = value11;
      const value12 = dependencies[0];
      const imported8 = metroRequire(value12);
      const get_default4 = imported8.default;
      const value13 = dependencies[6];
      const imported9 = metroRequire(value13);
      const value14 = Reflect.apply(get_default4, imported8, [imported9]);
      scope[6] = value14;
      const value15 = dependencies[7];
      const imported10 = metroRequire(value15);
      scope[7] = imported10;
      const value16 = new RegExp("^\\s{0,3}#{1,6}\\s+", "");
      scope[8] = value16;
      const value17 = new RegExp("^\\s*(?:```|~~~)", "");
      scope[9] = value17;
      const value18 = new RegExp("^\\s*(?:-{3,}|\\*{3,}|_{3,})\\s*$", "");
      scope[10] = value18;
      const value19 = new RegExp("^\\s*(?:>\\s*)+", "");
      scope[11] = value19;
      const value20 = new RegExp("^\\s*(?:[-*+]|\\d{1,2}[.)])\\s+", "");
      scope[12] = value20;
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value21 = {card: null, strip: null, stripText: null, fullLink: null, fullLinkText: null, chevronOpen: null, summary: null, title: null, description: null, fullBody: null, fullBodyContent: null, error: null, footer: null, button: null, buttonOutline: null, buttonText: null, buttonBusy: null, pressed: null};
      const value22 = {marginHorizontal: 12, marginVertical: 6, borderRadius: 20, borderCurve: "continuous", borderWidth: null, overflow: "hidden"};
      const get_StyleSheet2 = imported5.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value22.borderWidth = get_hairlineWidth;
      value21.card = value22;
      const value23 = {flexDirection: "row", alignItems: "center", gap: 6, paddingVertical: 12, paddingHorizontal: 16};
      value21.strip = value23;
      const value24 = {flex: 1, minWidth: 0, fontSize: 14, lineHeight: 20, fontWeight: "500"};
      value21.stripText = value24;
      const value25 = {flexDirection: "row", alignItems: "center", gap: 2, flexShrink: 0};
      value21.fullLink = value25;
      const value26 = {fontSize: 14, lineHeight: 20};
      value21.fullLinkText = value26;
      const value27 = {transform: null};
      const value28 = [];
      const value29 = {rotate: "90deg"};
      value28[0] = value29;
      value27.transform = value28;
      value21.chevronOpen = value27;
      const value30 = {paddingTop: 12, paddingHorizontal: 16};
      value21.summary = value30;
      const value31 = {fontSize: 15, lineHeight: 24, fontWeight: "500"};
      value21.title = value31;
      const value32 = {marginTop: 8, fontSize: 13, lineHeight: 20};
      value21.description = value32;
      const value33 = {maxHeight: 320};
      value21.fullBody = value33;
      const value34 = {paddingTop: 12, paddingHorizontal: 16, paddingBottom: 4};
      value21.fullBodyContent = value34;
      const value35 = {fontSize: 12, lineHeight: 18, paddingHorizontal: 16, paddingTop: 10};
      value21.error = value35;
      const value36 = {flexDirection: "row", justifyContent: "flex-end", alignItems: "center", gap: 8, paddingTop: 8, paddingHorizontal: 16, paddingBottom: 12};
      value21.footer = value36;
      const value37 = {flexShrink: 1, minWidth: 0, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 6, height: 36, borderRadius: 12, borderCurve: "continuous", paddingHorizontal: 14};
      value21.button = value37;
      const value38 = {borderWidth: 1};
      value21.buttonOutline = value38;
      const value39 = {fontSize: 14, lineHeight: 22, flexShrink: 1, minWidth: 0};
      value21.buttonText = value39;
      const value40 = {opacity: 0.4};
      value21.buttonBusy = value40;
      const value41 = {opacity: 0.6};
      value21.pressed = value41;
      const value42 = Reflect.apply(get_create, get_StyleSheet, [value21]);
      scope[16] = value42;
      return void 0;
    }, env);
  }

  // F18621 · planReviewSummary
  function make18621(env) {
    return H.capture(function planReviewSummary(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r17 = env;
            r13 = arg1;
            r12 = r13.split;
            r11 = new RegExp("\\r?\\n", "");
            r16 = Reflect.apply(r12, r13, [r11]);
            r11 = r16.length;
            r5 = 0;
            r6 = r5 < r11;
            r3 = -1;
            r4 = 1;
            r15 = "";
            r10 = null;
            r1 = 0;
            r7 = false;
            r0 = r3;
            if (!r6) { block = 178; continue; }
          case 66:
            r12 = r16[r1];
            r2 = r1;
            r6 = r7;
            if (!(r12 == r10)) { block = 83; continue; }
            r12 = r15;
          case 83:
            r13 = r17[9];
            r11 = r13.test;
            r11 = Reflect.apply(r11, r13, [r12]);
            r13 = r12;
            if (r11) { block = 150; continue; }
            r8 = r6;
            if (r6) { block = 153; continue; }
            r11 = r13.trim;
            r11 = Reflect.apply(r11, r13, []);
            r8 = r6;
            if (r11 === r15) { block = 153; continue; }
            r12 = r17[10];
            r11 = r12.test;
            r11 = Reflect.apply(r11, r12, [r13]);
            r8 = r6;
            r0 = r2;
            if (r11) { block = 153; continue; }
            block = 178; continue;
          case 150:
            r8 = !r6;
          case 153:
            r2 = r2 + r4;
            r11 = r16.length;
            r6 = r2 < r11;
            r7 = r8;
            r1 = r2;
            r0 = r3;
            if (r6) { block = 66; continue; }
          case 178:
            if (r0 === r3) { block = 736; continue; }
            r13 = r16[r0];
            if (!(r13 == r10)) { block = 196; continue; }
            r13 = r15;
          case 196:
            r12 = r13.replace;
            r11 = r17[8];
            r13 = Reflect.apply(r12, r13, [r11, r15]);
            r12 = r13.replace;
            r11 = new RegExp("\\s+#+\\s*$", "");
            r12 = Reflect.apply(r12, r13, [r11, r15]);
            r11 = r12.trim;
            r14 = Reflect.apply(r11, r12, []);
            r13 = r14.replace;
            r12 = "$1";
            r11 = new RegExp("`([^`]*)`", "g");
            r14 = Reflect.apply(r13, r14, [r11, r12]);
            r13 = r14.replace;
            r11 = new RegExp("\\*\\*([^*]+)\\*\\*", "g");
            r14 = Reflect.apply(r13, r14, [r11, r12]);
            r13 = r14.replace;
            r11 = new RegExp("__([^_]+)__", "g");
            r14 = Reflect.apply(r13, r14, [r11, r12]);
            r13 = r14.replace;
            r11 = new RegExp("\\*([^*]+)\\*", "g");
            r13 = Reflect.apply(r13, r14, [r11, r12]);
            r11 = r13.trim;
            r13 = Reflect.apply(r11, r13, []);
            r14 = [];
            r0 = r0 + r4;
            r11 = r16.length;
            r6 = r0 < r11;
            r9 = false;
            if (!r6) { block = 680; continue; }
          case 385:
            r18 = r16[r0];
            r3 = r0;
            r7 = r9;
            if (!(r18 == r10)) { block = 402; continue; }
            r18 = r15;
          case 402:
            r19 = r17[9];
            r11 = r19.test;
            r11 = Reflect.apply(r11, r19, [r18]);
            r20 = r18;
            if (r11) { block = 649; continue; }
            if (r7) { block = 635; continue; }
            r11 = r20.trim;
            r11 = Reflect.apply(r11, r20, []);
            if (r11 === r15) { block = 621; continue; }
            r18 = r17[8];
            r11 = r18.test;
            r11 = Reflect.apply(r11, r18, [r20]);
            if (r11) { block = 621; continue; }
            r18 = r14.push;
            r19 = r20.replace;
            r11 = r17[11];
            r20 = Reflect.apply(r19, r20, [r11, r15]);
            r19 = r20.replace;
            r11 = r17[12];
            r20 = Reflect.apply(r19, r20, [r11, r15]);
            r19 = r20.replace;
            r11 = new RegExp("`([^`]*)`", "g");
            r20 = Reflect.apply(r19, r20, [r11, r12]);
            r19 = r20.replace;
            r11 = new RegExp("\\*\\*([^*]+)\\*\\*", "g");
            r20 = Reflect.apply(r19, r20, [r11, r12]);
            r19 = r20.replace;
            r11 = new RegExp("__([^_]+)__", "g");
            r20 = Reflect.apply(r19, r20, [r11, r12]);
            r19 = r20.replace;
            r11 = new RegExp("\\*([^*]+)\\*", "g");
            r19 = Reflect.apply(r19, r20, [r11, r12]);
            r11 = r19.trim;
            r11 = Reflect.apply(r11, r19, []);
            r11 = Reflect.apply(r18, r14, [r11]);
            r6 = r7;
            block = 661; continue;
          case 621:
            r11 = r14.length;
            r6 = r7;
            if (r11 > r5) { block = 680; continue; }
            block = 661; continue;
          case 635:
            r11 = r14.length;
            r6 = r7;
            if (r11 > r5) { block = 680; continue; }
            block = 661; continue;
          case 649:
            r6 = !r7;
            r11 = r14.length;
            if (r11 > r5) { block = 680; continue; }
          case 661:
            r0 = r3 + r4;
            r11 = r16.length;
            r9 = r6;
            if (r0 < r11) { block = 385; continue; }
          case 680:
            r12 = r14.filter;
            r10 = void 0;
            r11 = make29430(r10);
            r14 = Reflect.apply(r12, r14, [r11]);
            r12 = r14.join;
            r11 = " ";
            r12 = Reflect.apply(r12, r14, [r11]);
            r11 = r12.trim;
            r12 = Reflect.apply(r11, r12, []);
            r11 = {title: null, description: null};
            r11.title = r13;
            r11.description = r12;
            return r11;
          case 736:
            r11 = {title: "", description: ""};
            return r11;
        }
      }
    }, env);
  }

  // F18622 · PlanReviewCard
  function make18622(env) {
    return H.capture(function PlanReviewCard(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = env;
            r7 = H.scope(env);
            r10 = arg1;
            r33 = r8[0];
            r32 = r8[1];
            r9 = r32[8];
            r2 = void 0;
            r9 = Reflect.apply(r33, r2, [r9]);
            r9 = r9.c;
            r0 = 106;
            r9 = Reflect.apply(r9, r2, [r0]);
            r13 = r10.title;
            r12 = r10.markdown;
            r25 = r10.onApprove;
            r7[0] = r25;
            r19 = r10.onRequestChanges;
            r7[1] = r19;
            r11 = r10.canRevise;
            r10 = r10.busy;
            r20 = true;
            if (r11 === r2) { block = 92; continue; }
            r20 = r11;
          case 92:
            r5 = false;
            r22 = false;
            if (r10 === r2) { block = 103; continue; }
            r22 = r10;
          case 103:
            r10 = r32[9];
            r10 = Reflect.apply(r33, r2, [r10]);
            r10 = r10.useTheme;
            r10 = Reflect.apply(r10, r2, []);
            r24 = r10.colors;
            r7[2] = r24;
            r10 = r32[10];
            r10 = Reflect.apply(r33, r2, [r10]);
            r10 = r10.useT;
            r16 = Reflect.apply(r10, r2, []);
            r7[3] = r16;
            r10 = r8[3];
            r11 = r10.useState;
            r14 = Reflect.apply(r11, r2, [r5]);
            r15 = r14;
            r11 = H.begin(r15);
            r14 = r15;
            step = H.next(r11); if (step) { r14 = step.value; } else { r11 = r14 = void 0; };
            r17 = r11;
            r3 = r17 === r2;
            r21 = void 0;
            if (r3) { block = 194; continue; }
            r21 = r14;
          case 194:
            r14 = void 0;
            if (r3) { block = 224; continue; }
            step = H.next(r11); if (step) { r15 = step.value; } else { r11 = r15 = void 0; };
            r17 = r11;
            r4 = r17 === r2;
            r14 = void 0;
            r3 = r4;
            if (r4) { block = 224; continue; }
            r14 = r15;
            r3 = r4;
          case 224:
            r7[4] = r14;
            if (r3) { block = 234; continue; }
            H.close(r11, false);
          case 234:
            r11 = r10.useState;
            r27 = "";
            r14 = Reflect.apply(r11, r2, [r27]);
            r15 = r14;
            r11 = H.begin(r15);
            r14 = r15;
            step = H.next(r11); if (step) { r14 = step.value; } else { r11 = r14 = void 0; };
            r17 = r11;
            r3 = r17 === r2;
            r17 = void 0;
            if (r3) { block = 276; continue; }
            r17 = r14;
          case 276:
            r14 = void 0;
            if (r3) { block = 306; continue; }
            step = H.next(r11); if (step) { r15 = step.value; } else { r11 = r15 = void 0; };
            r18 = r11;
            r4 = r18 === r2;
            r14 = void 0;
            r3 = r4;
            if (r4) { block = 306; continue; }
            r14 = r15;
            r3 = r4;
          case 306:
            r7[5] = r14;
            if (r3) { block = 316; continue; }
            H.close(r11, false);
          case 316:
            r11 = r10.useState;
            r3 = null;
            r14 = Reflect.apply(r11, r2, [r3]);
            r15 = r14;
            r11 = H.begin(r15);
            r14 = r15;
            step = H.next(r11); if (step) { r14 = step.value; } else { r11 = r14 = void 0; };
            r18 = r11;
            r4 = r18 === r2;
            r23 = void 0;
            if (r4) { block = 356; continue; }
            r23 = r14;
          case 356:
            r14 = void 0;
            if (r4) { block = 386; continue; }
            step = H.next(r11); if (step) { r15 = step.value; } else { r11 = r15 = void 0; };
            r18 = r11;
            r6 = r18 === r2;
            r14 = void 0;
            r4 = r6;
            if (r6) { block = 386; continue; }
            r14 = r15;
            r4 = r6;
          case 386:
            r7[6] = r14;
            if (r4) { block = 396; continue; }
            H.close(r11, false);
          case 396:
            if (r22) { block = 403; continue; }
            r22 = r23 !== r3;
          case 403:
            r7[7] = r22;
            r11 = r9[0];
            if (!(r11 === r12)) { block = 421; continue; }
            r11 = r9[1];
            block = 446; continue;
          case 421:
            r14 = r8[13];
            r14 = Reflect.apply(r14, r2, [r12]);
            r0 = 0;
            r9[r0] = r12;
            r0 = 1;
            r9[r0] = r14;
            r11 = r14;
          case 446:
            r14 = r11.description;
            r18 = r9[2];
            r11 = globalThis;
            r26 = H.globalValue("Symbol");
            r15 = r26.for;
            r30 = "react.memo_cache_sentinel";
            r15 = Reflect.apply(r15, r26, [r30]);
            if (r18 === r15) { block = 487; continue; }
            r26 = r9[2];
            block = 502; continue;
          case 487:
            r15 = make29431(r7);
            r0 = 2;
            r9[r0] = r15;
            r26 = r15;
          case 502:
            r15 = r9[3];
            if (!(r15 === r12)) { block = 516; continue; }
            r18 = r9[4];
            block = 541; continue;
          case 516:
            r15 = [];
            r15[0] = r12;
            r0 = 3;
            r9[r0] = r12;
            r0 = 4;
            r9[r0] = r15;
            r18 = r15;
          case 541:
            r15 = r10.useEffect;
            r15 = Reflect.apply(r15, r2, [r26, r18]);
            r10 = r10.useRef;
            r10 = Reflect.apply(r10, r2, [r5]);
            r7[8] = r10;
            r10 = r9[5];
            if (!(r10 === r22)) { block = 588; continue; }
            r10 = r9[6];
            if (!(r10 === r16)) { block = 588; continue; }
            r18 = r9[7];
            block = 617; continue;
          case 588:
            r10 = make29432(r7);
            r0 = 5;
            r9[r0] = r22;
            r0 = 6;
            r9[r0] = r16;
            r0 = 7;
            r9[r0] = r10;
            r18 = r10;
          case 617:
            r7[9] = r18;
            r15 = r9[8];
            r10 = r24.border;
            if (!(r15 === r10)) { block = 654; continue; }
            r15 = r9[9];
            r10 = r24.inputBg;
            if (!(r15 === r10)) { block = 654; continue; }
            r10 = r9[10];
            block = 735; continue;
          case 654:
            r15 = r8[16];
            r26 = r15.card;
            r15 = [];
            r15[0] = r26;
            r26 = {backgroundColor: null, borderColor: null};
            r28 = r24.inputBg;
            r26.backgroundColor = r28;
            r28 = r24.border;
            r26.borderColor = r28;
            r15[1] = r26;
            r26 = r24.border;
            r0 = 8;
            r9[r0] = r26;
            r26 = r24.inputBg;
            r0 = 9;
            r9[r0] = r26;
            r0 = 10;
            r9[r0] = r15;
            r10 = r15;
          case 735:
            r26 = r9[11];
            r15 = r24.warn;
            if (!(r26 === r15)) { block = 755; continue; }
            r26 = r9[12];
            block = 828; continue;
          case 755:
            r15 = r8[7];
            r29 = r15.jsx;
            r15 = r32[12];
            r15 = Reflect.apply(r33, r2, [r15]);
            r28 = r15.IconStatusDot8;
            r15 = {size: 8, color: null};
            r31 = r24.warn;
            r15.color = r31;
            r15 = Reflect.apply(r29, r2, [r28, r15]);
            r28 = r24.warn;
            r0 = 11;
            r9[r0] = r28;
            r0 = 12;
            r9[r0] = r15;
            r26 = r15;
          case 828:
            r28 = r9[13];
            r15 = r24.warn;
            if (!(r28 === r15)) { block = 848; continue; }
            r28 = r9[14];
            block = 909; continue;
          case 848:
            r15 = r8[16];
            r29 = r15.stripText;
            r15 = [];
            r15[0] = r29;
            r29 = {color: null};
            r31 = r24.warn;
            r29.color = r31;
            r15[1] = r29;
            r29 = r24.warn;
            r0 = 13;
            r9[r0] = r29;
            r0 = 14;
            r9[r0] = r15;
            r28 = r15;
          case 909:
            r15 = r9[15];
            if (!(r15 === r16)) { block = 923; continue; }
            r31 = r9[16];
            block = 949; continue;
          case 923:
            r15 = "chat.planReview.pending";
            r15 = Reflect.apply(r16, r2, [r15]);
            r0 = 15;
            r9[r0] = r16;
            r0 = 16;
            r9[r0] = r15;
            r31 = r15;
          case 949:
            r15 = r9[17];
            if (!(r15 === r31)) { block = 971; continue; }
            r15 = r9[18];
            if (!(r15 === r28)) { block = 971; continue; }
            r29 = r9[19];
            block = 1037; continue;
          case 971:
            r15 = r8[7];
            r35 = r15.jsx;
            r15 = r8[6];
            r34 = r15.default;
            r15 = {style: null, numberOfLines: 1, children: null};
            r15.style = r28;
            r15.children = r31;
            r15 = Reflect.apply(r35, r2, [r34, r15]);
            r0 = 17;
            r9[r0] = r31;
            r0 = 18;
            r9[r0] = r28;
            r0 = 19;
            r9[r0] = r15;
            r29 = r15;
          case 1037:
            r15 = r9[20];
            if (!(r15 === r21)) { block = 1051; continue; }
            r34 = r9[21];
            block = 1078; continue;
          case 1051:
            r15 = {expanded: null};
            r15.expanded = r21;
            r0 = 20;
            r9[r0] = r21;
            r0 = 21;
            r9[r0] = r15;
            r34 = r15;
          case 1078:
            r15 = r9[22];
            if (!(r15 === r21)) { block = 1100; continue; }
            r15 = r9[23];
            if (!(r15 === r16)) { block = 1100; continue; }
            r31 = r9[24];
            block = 1147; continue;
          case 1100:
            if (r21) { block = 1114; continue; }
            r15 = "chat.tail.planExpand";
            r15 = Reflect.apply(r16, r2, [r15]);
            block = 1123; continue;
          case 1114:
            r28 = "chat.tail.planCollapse";
            r15 = Reflect.apply(r16, r2, [r28]);
          case 1123:
            r0 = 22;
            r9[r0] = r21;
            r0 = 23;
            r9[r0] = r16;
            r0 = 24;
            r9[r0] = r15;
            r31 = r15;
          case 1147:
            r15 = r9[25];
            r28 = H.globalValue("Symbol");
            r11 = r28.for;
            r11 = Reflect.apply(r11, r28, [r30]);
            if (r15 === r11) { block = 1177; continue; }
            r37 = r9[25];
            block = 1192; continue;
          case 1177:
            r11 = make29433(r7);
            r0 = 25;
            r9[r0] = r11;
            r37 = r11;
          case 1192:
            r15 = r9[26];
            r11 = r24.textSecondary;
            if (!(r15 === r11)) { block = 1211; continue; }
            r28 = r9[27];
            block = 1270; continue;
          case 1211:
            r11 = r8[16];
            r15 = r11.fullLinkText;
            r11 = [];
            r11[0] = r15;
            r15 = {color: null};
            r30 = r24.textSecondary;
            r15.color = r30;
            r11[1] = r15;
            r15 = r24.textSecondary;
            r0 = 26;
            r9[r0] = r15;
            r0 = 27;
            r9[r0] = r11;
            r28 = r11;
          case 1270:
            r11 = r9[28];
            if (!(r11 === r21)) { block = 1292; continue; }
            r11 = r9[29];
            if (!(r11 === r16)) { block = 1292; continue; }
            r15 = r9[30];
            block = 1339; continue;
          case 1292:
            if (r21) { block = 1306; continue; }
            r11 = "chat.tail.planExpand";
            r11 = Reflect.apply(r16, r2, [r11]);
            block = 1315; continue;
          case 1306:
            r30 = "chat.tail.planCollapse";
            r11 = Reflect.apply(r16, r2, [r30]);
          case 1315:
            r0 = 28;
            r9[r0] = r21;
            r0 = 29;
            r9[r0] = r16;
            r0 = 30;
            r9[r0] = r11;
            r15 = r11;
          case 1339:
            r11 = r9[31];
            if (!(r11 === r28)) { block = 1361; continue; }
            r11 = r9[32];
            if (!(r11 === r15)) { block = 1361; continue; }
            r30 = r9[33];
            block = 1423; continue;
          case 1361:
            r11 = r8[7];
            r36 = r11.jsx;
            r11 = r8[6];
            r35 = r11.default;
            r11 = {style: null, children: null};
            r11.style = r28;
            r11.children = r15;
            r11 = Reflect.apply(r36, r2, [r35, r11]);
            r0 = 31;
            r9[r0] = r28;
            r0 = 32;
            r9[r0] = r15;
            r0 = 33;
            r9[r0] = r11;
            r30 = r11;
          case 1423:
            r1 = 0;
            if (!r21) { block = 1431; continue; }
            r1 = 90;
          case 1431:
            r15 = r9[34];
            r11 = r24.textSecondary;
            if (!(r15 === r11)) { block = 1450; continue; }
            r28 = r9[35];
            block = 1521; continue;
          case 1450:
            r11 = r8[7];
            r35 = r11.jsx;
            r11 = r32[12];
            r11 = Reflect.apply(r33, r2, [r11]);
            r15 = r11.IconChevronRightOutline14;
            r11 = {size: 14, color: null};
            r36 = r24.textSecondary;
            r11.color = r36;
            r11 = Reflect.apply(r35, r2, [r15, r11]);
            r15 = r24.textSecondary;
            r0 = 34;
            r9[r0] = r15;
            r0 = 35;
            r9[r0] = r11;
            r28 = r11;
          case 1521:
            r11 = r9[36];
            if (!(r11 === r1)) { block = 1543; continue; }
            r11 = r9[37];
            if (!(r11 === r28)) { block = 1543; continue; }
            r15 = r9[38];
            block = 1611; continue;
          case 1543:
            r11 = r8[7];
            r36 = r11.jsx;
            r11 = r32[13];
            r11 = Reflect.apply(r33, r2, [r11]);
            r35 = r11.SpringRotate;
            r11 = {degrees: null, children: null};
            r11.degrees = r1;
            r11.children = r28;
            r11 = Reflect.apply(r36, r2, [r35, r11]);
            r0 = 36;
            r9[r0] = r1;
            r0 = 37;
            r9[r0] = r28;
            r0 = 38;
            r9[r0] = r11;
            r15 = r11;
          case 1611:
            r11 = r9[39];
            if (!(r11 === r34)) { block = 1649; continue; }
            r11 = r9[40];
            if (!(r11 === r31)) { block = 1649; continue; }
            r11 = r9[41];
            if (!(r11 === r30)) { block = 1649; continue; }
            r11 = r9[42];
            if (!(r11 === r15)) { block = 1649; continue; }
            r28 = r9[43];
            block = 1757; continue;
          case 1649:
            r11 = r8[7];
            r36 = r11.jsxs;
            r11 = r8[2];
            r35 = r11.default;
            r11 = {accessibilityRole: "button", accessibilityState: null, accessibilityLabel: null, hitSlop: 8, onPress: null, style: null, children: null};
            r11.accessibilityState = r34;
            r11.accessibilityLabel = r31;
            r11.onPress = r37;
            r37 = r8[14];
            r11.style = r37;
            r37 = [];
            r37[0] = r30;
            r37[1] = r15;
            r11.children = r37;
            r11 = Reflect.apply(r36, r2, [r35, r11]);
            r0 = 39;
            r9[r0] = r34;
            r0 = 40;
            r9[r0] = r31;
            r0 = 41;
            r9[r0] = r30;
            r0 = 42;
            r9[r0] = r15;
            r0 = 43;
            r9[r0] = r11;
            r28 = r11;
          case 1757:
            r11 = r9[44];
            if (!(r11 === r29)) { block = 1787; continue; }
            r11 = r9[45];
            if (!(r11 === r28)) { block = 1787; continue; }
            r11 = r9[46];
            if (!(r11 === r26)) { block = 1787; continue; }
            r15 = r9[47];
            block = 1882; continue;
          case 1787:
            r11 = r8[7];
            r31 = r11.jsxs;
            r11 = r8[4];
            r30 = r11.View;
            r11 = {style: null, children: null};
            r34 = r8[16];
            r34 = r34.strip;
            r11.style = r34;
            r34 = [];
            r34[0] = r26;
            r34[1] = r29;
            r34[2] = r28;
            r11.children = r34;
            r11 = Reflect.apply(r31, r2, [r30, r11]);
            r0 = 44;
            r9[r0] = r29;
            r0 = 45;
            r9[r0] = r28;
            r0 = 46;
            r9[r0] = r26;
            r0 = 47;
            r9[r0] = r11;
            r15 = r11;
          case 1882:
            r26 = r9[48];
            r11 = r24.text;
            if (!(r26 === r11)) { block = 1901; continue; }
            r28 = r9[49];
            block = 1959; continue;
          case 1901:
            r11 = r8[16];
            r26 = r11.title;
            r11 = [];
            r11[0] = r26;
            r26 = {color: null};
            r29 = r24.text;
            r26.color = r29;
            r11[1] = r26;
            r26 = r24.text;
            r0 = 48;
            r9[r0] = r26;
            r0 = 49;
            r9[r0] = r11;
            r28 = r11;
          case 1959:
            r11 = r9[50];
            if (!(r11 === r28)) { block = 1981; continue; }
            r11 = r9[51];
            if (!(r11 === r13)) { block = 1981; continue; }
            r26 = r9[52];
            block = 2047; continue;
          case 1981:
            r11 = r8[7];
            r30 = r11.jsx;
            r11 = r8[6];
            r29 = r11.default;
            r11 = {style: null, numberOfLines: 2, children: null};
            r11.style = r28;
            r11.children = r13;
            r11 = Reflect.apply(r30, r2, [r29, r11]);
            r0 = 50;
            r9[r0] = r28;
            r0 = 51;
            r9[r0] = r13;
            r0 = 52;
            r9[r0] = r11;
            r26 = r11;
          case 2047:
            r13 = r9[53];
            r11 = r24.textSecondary;
            if (!(r13 === r11)) { block = 2074; continue; }
            r11 = r9[54];
            if (!(r11 === r14)) { block = 2074; continue; }
            r13 = r9[55];
            block = 2187; continue;
          case 2074:
            r11 = null;
            if (r14 === r27) { block = 2158; continue; }
            r27 = r8[7];
            r29 = r27.jsx;
            r27 = r8[6];
            r28 = r27.default;
            r27 = {style: null, numberOfLines: 2, children: null};
            r30 = r8[16];
            r31 = r30.description;
            r30 = [];
            r30[0] = r31;
            r31 = {color: null};
            r34 = r24.textSecondary;
            r31.color = r34;
            r30[1] = r31;
            r27.style = r30;
            r27.children = r14;
            r11 = Reflect.apply(r29, r2, [r28, r27]);
          case 2158:
            r27 = r24.textSecondary;
            r0 = 53;
            r9[r0] = r27;
            r0 = 54;
            r9[r0] = r14;
            r0 = 55;
            r9[r0] = r11;
            r13 = r11;
          case 2187:
            r11 = r9[56];
            if (!(r11 === r26)) { block = 2209; continue; }
            r11 = r9[57];
            if (!(r11 === r13)) { block = 2209; continue; }
            r14 = r9[58];
            block = 2292; continue;
          case 2209:
            r11 = r8[7];
            r28 = r11.jsxs;
            r11 = r8[4];
            r27 = r11.View;
            r11 = {style: null, children: null};
            r29 = r8[16];
            r29 = r29.summary;
            r11.style = r29;
            r29 = [];
            r29[0] = r26;
            r29[1] = r13;
            r11.children = r29;
            r11 = Reflect.apply(r28, r2, [r27, r11]);
            r0 = 56;
            r9[r0] = r26;
            r0 = 57;
            r9[r0] = r13;
            r0 = 58;
            r9[r0] = r11;
            r14 = r11;
          case 2292:
            r11 = r9[59];
            if (!(r11 === r21)) { block = 2314; continue; }
            r11 = r9[60];
            if (!(r11 === r12)) { block = 2314; continue; }
            r13 = r9[61];
            block = 2436; continue;
          case 2314:
            r11 = null;
            if (!r21) { block = 2412; continue; }
            r29 = r8[7];
            r28 = r29.jsx;
            r26 = r8[4];
            r27 = r26.ScrollView;
            r26 = {style: null, contentContainerStyle: null, nestedScrollEnabled: true, showsVerticalScrollIndicator: false, children: null};
            r30 = r8[16];
            r31 = r30.fullBody;
            r26.style = r31;
            r30 = r30.fullBodyContent;
            r26.contentContainerStyle = r30;
            r31 = r29.jsx;
            r29 = r8[5];
            r30 = r29.default;
            r29 = {children: null};
            r29.children = r12;
            r29 = Reflect.apply(r31, r2, [r30, r29]);
            r26.children = r29;
            r11 = Reflect.apply(r28, r2, [r27, r26]);
          case 2412:
            r0 = 59;
            r9[r0] = r21;
            r0 = 60;
            r9[r0] = r12;
            r0 = 61;
            r9[r0] = r11;
            r13 = r11;
          case 2436:
            r12 = r9[62];
            r11 = r24.error;
            if (!(r12 === r11)) { block = 2463; continue; }
            r11 = r9[63];
            if (!(r11 === r17)) { block = 2463; continue; }
            r12 = r9[64];
            block = 2571; continue;
          case 2463:
            r11 = null;
            if (!r17) { block = 2542; continue; }
            r21 = r8[7];
            r27 = r21.jsx;
            r21 = r8[6];
            r26 = r21.default;
            r21 = {style: null, children: null};
            r28 = r8[16];
            r29 = r28.error;
            r28 = [];
            r28[0] = r29;
            r29 = {color: null};
            r30 = r24.error;
            r29.color = r30;
            r28[1] = r29;
            r21.style = r28;
            r21.children = r17;
            r11 = Reflect.apply(r27, r2, [r26, r21]);
          case 2542:
            r21 = r24.error;
            r0 = 62;
            r9[r0] = r21;
            r0 = 63;
            r9[r0] = r17;
            r0 = 64;
            r9[r0] = r11;
            r12 = r11;
          case 2571:
            r11 = r9[65];
            if (!(r11 === r20)) { block = 2654; continue; }
            r17 = r9[66];
            r11 = r24.border;
            if (!(r17 === r11)) { block = 2654; continue; }
            r17 = r9[67];
            r11 = r24.text;
            if (!(r17 === r11)) { block = 2654; continue; }
            r11 = r9[68];
            if (!(r11 === r22)) { block = 2654; continue; }
            r11 = r9[69];
            if (!(r11 === r19)) { block = 2654; continue; }
            r11 = r9[70];
            if (!(r11 === r18)) { block = 2654; continue; }
            r11 = r9[71];
            if (!(r11 === r23)) { block = 2654; continue; }
            r11 = r9[72];
            if (!(r11 === r16)) { block = 2654; continue; }
            r17 = r9[73];
            block = 3054; continue;
          case 2654:
            r11 = null;
            if (!r20) { block = 2978; continue; }
            r29 = r8[7];
            r27 = r29.jsx;
            r21 = r8[2];
            r26 = r21.default;
            r21 = {accessibilityRole: "button", accessibilityLabel: null, disabled: null, accessibilityState: null, onPress: null, style: null, children: null};
            r28 = "chat.planReview.reviseA11y";
            r28 = Reflect.apply(r16, r2, [r28]);
            r21.accessibilityLabel = r28;
            r21.disabled = r22;
            r28 = {disabled: null, busy: null};
            r28.disabled = r22;
            r30 = "revise";
            r3 = r23 === r30;
            r28.busy = r3;
            r21.accessibilityState = r28;
            r28 = make29434(r7);
            r21.onPress = r28;
            r28 = make29435(r7);
            r21.style = r28;
            if (r3) { block = 2928; continue; }
            r31 = r29.jsxs;
            r30 = r29.Fragment;
            r28 = {children: null};
            r34 = r29.jsx;
            r32 = r32[12];
            r32 = Reflect.apply(r33, r2, [r32]);
            r33 = r32.IconEditOutline16;
            r32 = {size: 14, color: null};
            r35 = r24.text;
            r32.color = r35;
            r33 = Reflect.apply(r34, r2, [r33, r32]);
            r32 = [];
            r32[0] = r33;
            r35 = r29.jsx;
            r33 = r8[6];
            r34 = r33.default;
            r33 = {style: null, numberOfLines: 1, adjustsFontSizeToFit: true, minimumFontScale: 0.85, children: null};
            r36 = r8[16];
            r37 = r36.buttonText;
            r36 = [];
            r36[0] = r37;
            r37 = {color: null};
            r38 = r24.text;
            r37.color = r38;
            r36[1] = r37;
            r33.style = r36;
            r36 = "chat.planReview.revise";
            r36 = Reflect.apply(r16, r2, [r36]);
            r33.children = r36;
            r33 = Reflect.apply(r35, r2, [r34, r33]);
            r32[1] = r33;
            r28.children = r32;
            r28 = Reflect.apply(r31, r2, [r30, r28]);
            block = 2968; continue;
          case 2928:
            r31 = r29.jsx;
            r29 = r8[4];
            r30 = r29.ActivityIndicator;
            r29 = {size: "small", color: null};
            r32 = r24.text;
            r29.color = r32;
            r28 = Reflect.apply(r31, r2, [r30, r29]);
          case 2968:
            r21.children = r28;
            r11 = Reflect.apply(r27, r2, [r26, r21]);
          case 2978:
            r0 = 65;
            r9[r0] = r20;
            r20 = r24.border;
            r0 = 66;
            r9[r0] = r20;
            r20 = r24.text;
            r0 = 67;
            r9[r0] = r20;
            r0 = 68;
            r9[r0] = r22;
            r0 = 69;
            r9[r0] = r19;
            r0 = 70;
            r9[r0] = r18;
            r0 = 71;
            r9[r0] = r23;
            r0 = 72;
            r9[r0] = r16;
            r0 = 73;
            r9[r0] = r11;
            r17 = r11;
          case 3054:
            r11 = r9[74];
            if (!(r11 === r16)) { block = 3068; continue; }
            r21 = r9[75];
            block = 3094; continue;
          case 3068:
            r11 = "chat.planReview.approveA11y";
            r11 = Reflect.apply(r16, r2, [r11]);
            r0 = 74;
            r9[r0] = r16;
            r0 = 75;
            r9[r0] = r11;
            r21 = r11;
          case 3094:
            r11 = "approve";
            r3 = r23 === r11;
            r11 = r9[76];
            if (!(r11 === r22)) { block = 3124; continue; }
            r11 = r9[77];
            if (!(r11 === r3)) { block = 3124; continue; }
            r20 = r9[78];
            block = 3162; continue;
          case 3124:
            r11 = {disabled: null, busy: null};
            r11.disabled = r22;
            r11.busy = r3;
            r0 = 76;
            r9[r0] = r22;
            r0 = 77;
            r9[r0] = r3;
            r0 = 78;
            r9[r0] = r11;
            r20 = r11;
          case 3162:
            r11 = r9[79];
            if (!(r11 === r25)) { block = 3184; continue; }
            r11 = r9[80];
            if (!(r11 === r18)) { block = 3184; continue; }
            r19 = r9[81];
            block = 3213; continue;
          case 3184:
            r11 = make29436(r7);
            r0 = 79;
            r9[r0] = r25;
            r0 = 80;
            r9[r0] = r18;
            r0 = 81;
            r9[r0] = r11;
            r19 = r11;
          case 3213:
            r18 = r9[82];
            r11 = r24.primary;
            if (!(r18 === r11)) { block = 3240; continue; }
            r11 = r9[83];
            if (!(r11 === r22)) { block = 3240; continue; }
            r18 = r9[84];
            block = 3274; continue;
          case 3240:
            r7 = make29437(r7);
            r11 = r24.primary;
            r0 = 82;
            r9[r0] = r11;
            r0 = 83;
            r9[r0] = r22;
            r0 = 84;
            r9[r0] = r7;
            r18 = r7;
          case 3274:
            r11 = r9[85];
            r7 = r24.white;
            if (!(r11 === r7)) { block = 3313; continue; }
            r7 = r9[86];
            if (!(r7 === r23)) { block = 3313; continue; }
            r7 = r9[87];
            if (!(r7 === r16)) { block = 3313; continue; }
            r11 = r9[88];
            block = 3480; continue;
          case 3313:
            r7 = r8[7];
            r27 = r7.jsx;
            if (r3) { block = 3407; continue; }
            r7 = r8[6];
            r25 = r7.default;
            r7 = {style: null, numberOfLines: 1, adjustsFontSizeToFit: true, minimumFontScale: 0.85, children: null};
            r26 = r8[16];
            r28 = r26.buttonText;
            r26 = [];
            r26[0] = r28;
            r28 = {color: null};
            r29 = r24.white;
            r28.color = r29;
            r26[1] = r28;
            r7.style = r26;
            r26 = "chat.planReview.approve";
            r26 = Reflect.apply(r16, r2, [r26]);
            r7.children = r26;
            r7 = Reflect.apply(r27, r2, [r25, r7]);
            block = 3443; continue;
          case 3407:
            r25 = r8[4];
            r26 = r25.ActivityIndicator;
            r25 = {size: "small", color: null};
            r28 = r24.white;
            r25.color = r28;
            r7 = Reflect.apply(r27, r2, [r26, r25]);
          case 3443:
            r24 = r24.white;
            r0 = 85;
            r9[r0] = r24;
            r0 = 86;
            r9[r0] = r23;
            r0 = 87;
            r9[r0] = r16;
            r0 = 88;
            r9[r0] = r7;
            r11 = r7;
          case 3480:
            r7 = r9[89];
            if (!(r7 === r22)) { block = 3534; continue; }
            r7 = r9[90];
            if (!(r7 === r21)) { block = 3534; continue; }
            r7 = r9[91];
            if (!(r7 === r20)) { block = 3534; continue; }
            r7 = r9[92];
            if (!(r7 === r19)) { block = 3534; continue; }
            r7 = r9[93];
            if (!(r7 === r18)) { block = 3534; continue; }
            r7 = r9[94];
            if (!(r7 === r11)) { block = 3534; continue; }
            r16 = r9[95];
            block = 3644; continue;
          case 3534:
            r7 = r8[7];
            r24 = r7.jsx;
            r7 = r8[2];
            r23 = r7.default;
            r7 = {accessibilityRole: "button", accessibilityLabel: null, disabled: null, accessibilityState: null, onPress: null, style: null, children: null};
            r7.accessibilityLabel = r21;
            r7.disabled = r22;
            r7.accessibilityState = r20;
            r7.onPress = r19;
            r7.style = r18;
            r7.children = r11;
            r7 = Reflect.apply(r24, r2, [r23, r7]);
            r0 = 89;
            r9[r0] = r22;
            r0 = 90;
            r9[r0] = r21;
            r0 = 91;
            r9[r0] = r20;
            r0 = 92;
            r9[r0] = r19;
            r0 = 93;
            r9[r0] = r18;
            r0 = 94;
            r9[r0] = r11;
            r0 = 95;
            r9[r0] = r7;
            r16 = r7;
          case 3644:
            r7 = r9[96];
            if (!(r7 === r17)) { block = 3666; continue; }
            r7 = r9[97];
            if (!(r7 === r16)) { block = 3666; continue; }
            r11 = r9[98];
            block = 3750; continue;
          case 3666:
            r7 = r8[7];
            r19 = r7.jsxs;
            r7 = r8[4];
            r18 = r7.View;
            r7 = {style: null, children: null};
            r20 = r8[16];
            r20 = r20.footer;
            r7.style = r20;
            r20 = [];
            r20[0] = r17;
            r20[1] = r16;
            r7.children = r20;
            r7 = Reflect.apply(r19, r2, [r18, r7]);
            r0 = 96;
            r9[r0] = r17;
            r0 = 97;
            r9[r0] = r16;
            r0 = 98;
            r9[r0] = r7;
            r11 = r7;
          case 3750:
            r7 = r9[99];
            if (!(r7 === r15)) { block = 3804; continue; }
            r7 = r9[100];
            if (!(r7 === r14)) { block = 3804; continue; }
            r7 = r9[101];
            if (!(r7 === r13)) { block = 3804; continue; }
            r7 = r9[102];
            if (!(r7 === r12)) { block = 3804; continue; }
            r7 = r9[103];
            if (!(r7 === r11)) { block = 3804; continue; }
            r7 = r9[104];
            if (!(r7 === r10)) { block = 3804; continue; }
            r7 = r9[105];
            block = 3918; continue;
          case 3804:
            r16 = r8[7];
            r17 = r16.jsxs;
            r8 = r8[4];
            r16 = r8.View;
            r8 = {style: null, children: null};
            r8.style = r10;
            r18 = [];
            r18[0] = r15;
            r18[1] = r14;
            r18[2] = r13;
            r18[3] = r12;
            r18[4] = r11;
            r8.children = r18;
            r8 = Reflect.apply(r17, r2, [r16, r8]);
            r0 = 99;
            r9[r0] = r15;
            r0 = 100;
            r9[r0] = r14;
            r0 = 101;
            r9[r0] = r13;
            r0 = 102;
            r9[r0] = r12;
            r0 = 103;
            r9[r0] = r11;
            r0 = 104;
            r9[r0] = r10;
            r0 = 105;
            r9[r0] = r8;
            r7 = r8;
          case 3918:
            return r7;
        }
      }
    }, env);
  }

  // F18623 · _temp2
  function make18623(env) {
    return H.capture(function _temp2(arg1) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env;
      r2 = r0[16];
      r3 = r2.fullLink;
      r0 = [];
      r0[0] = r3;
      if (r1) {
        r1 = r2.pressed;
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F18624 · _temp
  function make18624(env) {
    return H.capture(function _temp(arg1) {
      return !arg1;
    }, env);
  }

  // F29430
  function make29430(env) {
    return H.capture(function fn29430(arg1) {
      return arg1 !== "";
    }, env);
  }

  // F29431 · t4
  function make29431(env) {
    return H.capture(function t4() {
      const value = env[4];
      value(false);
      const value2 = env[5];
      value2("");
      return void 0;
    }, env);
  }

  // F29432 · t6
  function make29432(env) {
    return H.capture(function t6(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = r1[7];
      if (!(r2)) {
        r2 = r1[8];
        r3 = r2.current;
        if (!(r3)) {
          r3 = arg1;
          r4 = arg2;
          r0 = true;
          r2.current = r0;
          r2 = r1[6];
          r0 = void 0;
          r2 = Reflect.apply(r2, r0, [r3]);
          r3 = r1[5];
          r2 = "";
          r2 = Reflect.apply(r3, r0, [r2]);
          r2 = globalThis;
          r3 = H.globalValue("Promise");
          r2 = r3.resolve;
          r3 = Reflect.apply(r2, r3, []);
          r2 = r3.then;
          r4 = Reflect.apply(r2, r3, [r4]);
          r3 = r4.catch;
          r2 = make35288(r1);
          r3 = Reflect.apply(r3, r4, [r2]);
          r2 = r3.finally;
          r1 = make35289(r1);
          r1 = Reflect.apply(r2, r3, [r1]);
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29433 · t14
  function make29433(env) {
    return H.capture(function t14() {
      const value = env[4];
      const get_p = env.p;
      const value2 = get_p[15];
      return value(value2);
    }, env);
  }

  // F29434 · onPress
  function make29434(env) {
    return H.capture(function onPress() {
      const value = env[9];
      const value2 = env[1];
      return value("revise", value2);
    }, env);
  }

  // F29435 · style
  function make29435(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4, r5, r6;
      r4 = env;
      r1 = arg1;
      r2 = r1.pressed;
      r1 = env.p;
      r3 = r1[16];
      r5 = r3.button;
      r1 = [];
      r1[0] = r5;
      r5 = r3.buttonOutline;
      r1[1] = r5;
      r5 = {borderColor: null};
      r6 = r4[2];
      r6 = r6.border;
      r5.borderColor = r6;
      r1[2] = r5;
      r4 = r4[7];
      r5 = r4;
      if (r5) {
        r5 = r3.buttonBusy;
      }
      r1[3] = r5;
      if (r2) {
        r2 = !r4;
      }
      if (r2) {
        r2 = r3.pressed;
      }
      r1[4] = r2;
      return r1;
    }, env);
  }

  // F29436 · t33
  function make29436(env) {
    return H.capture(function t33() {
      const value = env[9];
      const value2 = env[0];
      return value("approve", value2);
    }, env);
  }

  // F29437 · t34
  function make29437(env) {
    return H.capture(function t34(arg1) {
      var r0, r1, r2, r3, r4, r5, r6;
      r4 = env;
      r1 = arg1;
      r2 = r1.pressed;
      r1 = env.p;
      r3 = r1[16];
      r5 = r3.button;
      r1 = [];
      r1[0] = r5;
      r5 = {backgroundColor: null};
      r6 = r4[2];
      r6 = r6.primary;
      r5.backgroundColor = r6;
      r1[1] = r5;
      r4 = r4[7];
      r5 = r4;
      if (r5) {
        r5 = r3.buttonBusy;
      }
      r1[2] = r5;
      if (r2) {
        r2 = !r4;
      }
      if (r2) {
        r2 = r3.pressed;
      }
      r1[3] = r2;
      return r1;
    }, env);
  }

  // F35288
  function make35288(env) {
    return H.capture(function fn35288(arg1) {
      const value = env[5];
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[11];
      const value5 = value2(value4);
      const get_errMsg = value5.errMsg;
      const value6 = env[3];
      const value7 = get_errMsg(arg1, value6);
      return value(value7);
    }, env);
  }

  // F35289
  function make35289(env) {
    return H.capture(function fn35289() {
      const value = env[6];
      value(null);
      const value2 = env[8];
      value2.current = false;
      return void 0;
    }, env);
  }

  return make2879(void 0);
};
