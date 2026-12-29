// Metro 1974 · DiffLine
module.exports = function(H) {
  // F1975
  function make1975(env) {
    return H.capture(function module1974(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_diffSplitRows = make13840(void 0);
      scope[9] = fn_diffSplitRows;
      scope[10] = make13842(scope);
      scope[11] = make13843(void 0);
      scope[12] = make13844(scope);
      const fn_DiffLine = make13845(scope);
      scope[13] = fn_DiffLine;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DIFF_CHUNK_LINES = void 0;
      exports.DIFF_MAX_LINES = void 0;
      exports.DIFF_PRELOAD_PX = void 0;
      exports.DiffLine = fn_DiffLine;
      exports.DiffScroller = make13839(scope);
      exports.DiffSplitScroller = make13841(scope);
      exports.diffLineNoWidth = make13837(void 0);
      exports.diffSplitRows = fn_diffSplitRows;
      exports.lineNoWidthOf = make13838(void 0);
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
      const value9 = dependencies[5];
      const imported6 = metroRequire(value9);
      scope[5] = imported6;
      exports.DIFF_MAX_LINES = 400;
      scope[6] = 400;
      exports.DIFF_CHUNK_LINES = 80;
      scope[7] = 80;
      exports.DIFF_PRELOAD_PX = 480;
      scope[8] = 480;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value10 = {vertical: null, verticalContent: null, horizontalContent: null, mono: null, hunkHeader: null, hunkText: null, diffLine: null, lineNo: null, mark: null, lineText: null, truncated: null, splitHead: null, splitHeadText: null, splitRow: null, splitCell: null, splitLineText: null};
      const value11 = {flex: 1};
      value10.vertical = value11;
      const value12 = {paddingBottom: 24};
      value10.verticalContent = value12;
      const value13 = {paddingRight: 16};
      value10.horizontalContent = value13;
      const value14 = {fontFamily: null};
      const value15 = dependencies[8];
      const imported7 = metroRequire(value15);
      const get_monoFamilyFor = imported7.monoFamilyFor;
      const value16 = get_monoFamilyFor("android", "monospace");
      value14.fontFamily = value16;
      value10.mono = value14;
      const value17 = {paddingHorizontal: 10, paddingVertical: 3};
      value10.hunkHeader = value17;
      const value18 = {fontSize: 11, lineHeight: 16};
      value10.hunkText = value18;
      const value19 = {flexDirection: "row", alignItems: "flex-start", paddingRight: 8};
      value10.diffLine = value19;
      const value20 = {fontSize: 10, lineHeight: 18, textAlign: "right", paddingRight: 4};
      value10.lineNo = value20;
      const value21 = {width: 14, fontSize: 12, lineHeight: 18, textAlign: "center"};
      value10.mark = value21;
      const value22 = {fontSize: 12, lineHeight: 18, paddingRight: 8};
      value10.lineText = value22;
      const value23 = {fontSize: 11, lineHeight: 16, paddingHorizontal: 12, paddingVertical: 10};
      value10.truncated = value23;
      const value24 = {flexDirection: "row", paddingHorizontal: 12, paddingVertical: 3};
      value10.splitHead = value24;
      const value25 = {flex: 1, fontSize: 11, lineHeight: 16};
      value10.splitHeadText = value25;
      const value26 = {flexDirection: "row", alignItems: "flex-start"};
      value10.splitRow = value26;
      const value27 = {flex: 1, flexDirection: "row", alignItems: "flex-start", minHeight: 18};
      value10.splitCell = value27;
      const value28 = {flex: 1};
      value10.splitLineText = value28;
      const value29 = Reflect.apply(get_create, get_StyleSheet, [value10]);
      scope[14] = value29;
      return void 0;
    }, env);
  }

  // F13837 · diffLineNoWidth
  function make13837(env) {
    return H.capture(function diffLineNoWidth(arg1) {
      const get_reduce = arg1.reduce;
      const value = make24645(void 0);
      const value2 = Reflect.apply(get_reduce, arg1, [value, 0]);
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const global_String = H.globalValue("String");
      const value3 = global_String(value2);
      const get_length = value3.length;
      const value4 = get_length * 7;
      const value5 = value4 + 10;
      return Reflect.apply(get_max, global_Math, [26, value5]);
    }, env);
  }

  // F13838 · lineNoWidthOf
  function make13838(env) {
    return H.capture(function lineNoWidthOf(arg1) {
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const global_String = H.globalValue("String");
      const value = global_String(arg1);
      const get_length = value.length;
      const value2 = get_length * 7;
      const value3 = value2 + 10;
      return Reflect.apply(get_max, global_Math, [26, value3]);
    }, env);
  }

  // F13839 · DiffScroller
  function make13839(env) {
    return H.capture(function DiffScroller(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, step;
      r13 = env;
      r16 = H.scope(env);
      r8 = arg1;
      r10 = r8.hunks;
      r16[0] = r10;
      r7 = r8.resetKey;
      r21 = r8.truncatedLabel;
      r9 = r8.onLinePress;
      r16[1] = r9;
      r8 = r8.onLineLongPress;
      r16[2] = r8;
      r3 = void 0;
      r16[3] = r3;
      r16[4] = r3;
      r16[5] = r3;
      r16[6] = r3;
      r9 = r13[0];
      r8 = r13[1];
      r8 = r8[6];
      r8 = Reflect.apply(r9, r3, [r8]);
      r8 = r8.useTheme;
      r8 = Reflect.apply(r8, r3, []);
      r24 = r8.colors;
      r16[3] = r24;
      r9 = r13[2];
      r8 = r9.useState;
      r4 = r13[7];
      r8 = Reflect.apply(r8, r3, [r4]);
      r14 = r8;
      r11 = H.begin(r14);
      r8 = r14;
      step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
      r8 = r11;
      r4 = r8 === r3;
      r8 = void 0;
      if (!(r4)) {
        r8 = r12;
      }
      r16[4] = r8;
      r12 = void 0;
      if (!(r4)) {
        step = H.next(r11); if (step) { r14 = step.value; } else { r11 = r14 = void 0; };
        r15 = r11;
        r5 = r15 === r3;
        r12 = void 0;
        r4 = r5;
        if (!(r5)) {
          r12 = r14;
          r4 = r5;
        }
      }
      r16[5] = r12;
      if (!(r4)) {
        H.close(r11, false);
      }
      r14 = r9.useMemo;
      r12 = [];
      r12[0] = r10;
      r12[1] = r8;
      r11 = make24646(r16);
      r19 = Reflect.apply(r14, r3, [r11, r12]);
      r11 = r9.useEffect;
      r9 = [];
      r9[0] = r7;
      r9[1] = r10;
      r7 = make24647(r16);
      r7 = Reflect.apply(r11, r3, [r7, r9]);
      r9 = r10.reduce;
      r0 = 0;
      r7 = make24648(r3);
      r20 = Reflect.apply(r9, r10, [r7, r0]);
      r9 = globalThis;
      r10 = H.globalValue("Math");
      r7 = r10.min;
      r4 = r13[6];
      r7 = Reflect.apply(r7, r10, [r4, r20]);
      r5 = r7 > r8;
      r6 = r20 > r4;
      r8 = r19.reduce;
      r7 = make24645(r3);
      r10 = Reflect.apply(r8, r19, [r7, r0]);
      r8 = H.globalValue("Math");
      r7 = r8.max;
      r9 = H.globalValue("String");
      r9 = Reflect.apply(r9, r3, [r10]);
      r9 = r9.length;
      r0 = 7;
      r1 = r9 * r0;
      r2 = 26;
      r0 = 10;
      r0 = r1 + r0;
      r7 = Reflect.apply(r7, r8, [r2, r0]);
      r16[6] = r7;
      r18 = r13[5];
      r9 = r18.jsx;
      r14 = r13[3];
      r8 = r14.ScrollView;
      r7 = {style: null, contentContainerStyle: null, showsVerticalScrollIndicator: false, onScroll: null, scrollEventThrottle: 16, children: null};
      r22 = r13[14];
      r10 = r22.vertical;
      r7.style = r10;
      r10 = r22.verticalContent;
      r7.contentContainerStyle = r10;
      r10 = void 0;
      if (r5) {
        r10 = make24649(r16);
      }
      r7.onScroll = r10;
      r12 = r18.jsx;
      r11 = r14.ScrollView;
      r10 = {horizontal: true, nestedScrollEnabled: true, showsHorizontalScrollIndicator: false, contentContainerStyle: null, children: null};
      r15 = r22.horizontalContent;
      r10.contentContainerStyle = r15;
      r15 = r18.jsxs;
      r14 = r14.View;
      r17 = r19.map;
      r16 = make24650(r16);
      r17 = Reflect.apply(r17, r19, [r16]);
      r16 = [];
      r16[0] = r17;
      r17 = null;
      if (r6) {
        r17 = null;
        if (r21) {
          r19 = r18.jsx;
          r13 = r13[4];
          r18 = r13.default;
          r13 = {style: null, children: null};
          r23 = r22.truncated;
          r22 = [];
          r22[0] = r23;
          r23 = {color: null};
          r24 = r24.textMuted;
          r23.color = r24;
          r22[1] = r23;
          r13.style = r22;
          r20 = Reflect.apply(r21, r3, [r4, r20]);
          r13.children = r20;
          r17 = Reflect.apply(r19, r3, [r18, r13]);
        }
      }
      r13 = {children: null};
      r16[1] = r17;
      r13.children = r16;
      r13 = Reflect.apply(r15, r3, [r14, r13]);
      r10.children = r13;
      r10 = Reflect.apply(r12, r3, [r11, r10]);
      r7.children = r10;
      r7 = Reflect.apply(r9, r3, [r8, r7]);
      return r7;
    }, env);
  }

  // F13840 · diffSplitRows
  function make13840(env) {
    return H.capture(function diffSplitRows(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r11 = void 0;
              r19 = void 0;
              r18 = void 0;
              r17 = void 0;
              r16 = void 0;
              r15 = void 0;
              r14 = void 0;
              r13 = void 0;
              r12 = void 0;
              r0 = [];
              r10 = arg1;
              r2 = H.begin(r10);
              r9 = 0;
              r8 = globalThis;
              r7 = ":";
              r6 = "";
              r5 = 1;
              r4 = null;
              r3 = "context";
              r1 = "del";
            case 53:
              handler = -1;
              r20 = r10;
              step = H.next(r2); if (step) { r20 = step.value; } else { r2 = r20 = void 0; };
              r21 = r2;
              if (r21 === r11) { block = 568; continue; }
              handler = 561;
              r19 = r20;
              r18 = 0;
              r20 = r20.lines;
              r20 = r20.length;
              if (!(r9 < r20)) { block = 556; continue; }
            case 93:
              handler = 561;
              r20 = r19;
              r21 = r20.lines;
              r20 = r18;
              r20 = r21[r20];
              r17 = r20;
              r20 = r20.kind;
              if (r20 === r3) { block = 463; continue; }
              r16 = [];
              r15 = [];
              r21 = r18;
              r20 = r19;
              r20 = r20.lines;
              r20 = r20.length;
              if (!(r21 < r20)) { block = 296; continue; }
              r20 = r19;
              r21 = r20.lines;
              r20 = r18;
              r20 = r21[r20];
              r20 = r20.kind;
              if (r20 === r3) { block = 296; continue; }
            case 181:
              handler = 561;
              r20 = r19;
              r21 = r20.lines;
              r20 = r18;
              r20 = r21[r20];
              r14 = r20;
              r20 = r20.kind;
              if (r20 === r1) { block = 227; continue; }
              r22 = r15;
              r21 = r22.push;
              r20 = r14;
              r20 = Reflect.apply(r21, r22, [r20]);
              block = 243; continue;
            case 227:
              handler = 561;
              r22 = r16;
              r21 = r22.push;
              r20 = r14;
              r20 = Reflect.apply(r21, r22, [r20]);
            case 243:
              handler = 561;
              r20 = r18;
              r21 = r20 + r5;
              r18 = r21;
              r20 = r19;
              r20 = r20.lines;
              r20 = r20.length;
              if (!(r21 < r20)) { block = 296; continue; }
              r20 = r19;
              r21 = r20.lines;
              r20 = r18;
              r20 = r21[r20];
              r20 = r20.kind;
              if (!(r20 === r3)) { block = 181; continue; }
            case 296:
              handler = 561;
              r23 = H.globalValue("Math");
              r22 = r23.max;
              r20 = r16;
              r21 = r20.length;
              r20 = r15;
              r20 = r20.length;
              r20 = Reflect.apply(r22, r23, [r21, r20]);
              r13 = r20;
              r12 = 0;
              if (!(r9 < r20)) { block = 532; continue; }
            case 341:
              handler = 561;
              r21 = r0.push;
              r20 = {key: null, left: null, right: null};
              r22 = r19;
              r30 = r22.header;
              r28 = r18;
              r23 = r12;
              r22 = H.globalValue("HermesInternal");
              r22 = r22.concat;
              r31 = r6;
              r29 = r7;
              r27 = r7;
              r26 = r23;
              r22 = Reflect.apply(r22, r31, [r30, r29, r28, r27, r26]);
              r20.key = r22;
              r22 = r16;
              r22 = r22[r23];
              if (!(r22 == r4)) { block = 415; continue; }
              r22 = null;
            case 415:
              handler = 561;
              r20.left = r22;
              r23 = r15;
              r22 = r12;
              r22 = r23[r22];
              if (!(r22 == r4)) { block = 435; continue; }
              r22 = null;
            case 435:
              handler = 561;
              r20.right = r22;
              r20 = Reflect.apply(r21, r0, [r20]);
              r20 = r12;
              r21 = r20 + r5;
              r12 = r21;
              r20 = r13;
              if (r21 < r20) { block = 341; continue; }
              block = 532; continue;
            case 463:
              handler = 561;
              r22 = r0.push;
              r21 = {key: null, left: null, right: null};
              r20 = r19;
              r24 = r20.header;
              r20 = r18;
              r23 = H.globalValue("HermesInternal");
              r23 = r23.concat;
              r23 = Reflect.apply(r23, r6, [r24, r7, r20]);
              r21.key = r23;
              r23 = r17;
              r21.left = r23;
              r21.right = r23;
              r21 = Reflect.apply(r22, r0, [r21]);
              r18 = r20 + r5;
            case 532:
              handler = 561;
              r21 = r18;
              r20 = r19;
              r20 = r20.lines;
              r20 = r20.length;
              if (r21 < r20) { block = 93; continue; }
            case 556:
              handler = 561;
              block = 53; continue;
            case 561:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 568:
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

  // F13841 · DiffSplitScroller
  function make13841(env) {
    return H.capture(function DiffSplitScroller(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r16 = env;
            r8 = arg1;
            r10 = r16[0];
            r7 = r16[1];
            r9 = r7[7];
            r3 = void 0;
            r9 = Reflect.apply(r10, r3, [r9]);
            r9 = r9.c;
            r0 = 41;
            r9 = Reflect.apply(r9, r3, [r0]);
            r11 = r8.hunks;
            r23 = r8.resetKey;
            r19 = r8.beforeLabel;
            r20 = r8.afterLabel;
            r8 = r8.truncatedLabel;
            r7 = r7[6];
            r7 = Reflect.apply(r10, r3, [r7]);
            r7 = r7.useTheme;
            r7 = Reflect.apply(r7, r3, []);
            r15 = r7.colors;
            r14 = r16[2];
            r7 = r14.useState;
            r4 = r16[7];
            r12 = Reflect.apply(r7, r3, [r4]);
            r7 = r12;
            r10 = H.begin(r7);
            r12 = r7;
            step = H.next(r10); if (step) { r13 = step.value; } else { r10 = r13 = void 0; };
            r12 = r10;
            r4 = r12 === r3;
            r12 = void 0;
            if (r4) { block = 137; continue; }
            r12 = r13;
          case 137:
            r13 = void 0;
            if (r4) { block = 167; continue; }
            step = H.next(r10); if (step) { r7 = step.value; } else { r10 = r7 = void 0; };
            r17 = r10;
            r5 = r17 === r3;
            r13 = void 0;
            r4 = r5;
            if (r5) { block = 167; continue; }
            r13 = r7;
            r4 = r5;
          case 167:
            r7 = H.scope(env);
            r7[0] = r13;
            if (r4) { block = 180; continue; }
            H.close(r10, false);
          case 180:
            r10 = r9[0];
            if (!(r10 === r11)) { block = 194; continue; }
            r13 = r9[1];
            block = 219; continue;
          case 194:
            r10 = r16[9];
            r10 = Reflect.apply(r10, r3, [r11]);
            r0 = 0;
            r9[r0] = r11;
            r0 = 1;
            r9[r0] = r10;
            r13 = r10;
          case 219:
            r10 = r9[2];
            if (!(r10 === r12)) { block = 241; continue; }
            r10 = r9[3];
            if (!(r10 === r13)) { block = 241; continue; }
            r11 = r9[4];
            block = 301; continue;
          case 241:
            r17 = r13.slice;
            r10 = globalThis;
            r18 = H.globalValue("Math");
            r10 = r18.min;
            r4 = r16[6];
            r10 = Reflect.apply(r10, r18, [r4, r12]);
            r0 = 0;
            r10 = Reflect.apply(r17, r13, [r0, r10]);
            r0 = 2;
            r9[r0] = r12;
            r0 = 3;
            r9[r0] = r13;
            r0 = 4;
            r9[r0] = r10;
            r11 = r10;
          case 301:
            r10 = r9[5];
            if (!(r10 === r11)) { block = 315; continue; }
            r17 = r9[6];
            block = 402; continue;
          case 315:
            r18 = r11.reduce;
            r10 = r16[11];
            r0 = 0;
            r22 = Reflect.apply(r18, r11, [r10, r0]);
            r21 = globalThis;
            r18 = H.globalValue("Math");
            r10 = r18.max;
            r21 = H.globalValue("String");
            r21 = Reflect.apply(r21, r3, [r22]);
            r21 = r21.length;
            r0 = 7;
            r1 = r21 * r0;
            r2 = 26;
            r0 = 10;
            r0 = r1 + r0;
            r10 = Reflect.apply(r10, r18, [r2, r0]);
            r0 = 5;
            r9[r0] = r11;
            r0 = 6;
            r9[r0] = r10;
            r17 = r10;
          case 402:
            r7[1] = r17;
            r21 = r9[7];
            r10 = globalThis;
            r24 = H.globalValue("Symbol");
            r22 = r24.for;
            r18 = "react.memo_cache_sentinel";
            r18 = Reflect.apply(r22, r24, [r18]);
            if (r21 === r18) { block = 442; continue; }
            r21 = r9[7];
            block = 457; continue;
          case 442:
            r18 = make24651(r7);
            r0 = 7;
            r9[r0] = r18;
            r21 = r18;
          case 457:
            r18 = r9[8];
            if (!(r18 === r23)) { block = 479; continue; }
            r18 = r9[9];
            if (!(r18 === r13)) { block = 479; continue; }
            r18 = r9[10];
            block = 515; continue;
          case 479:
            r22 = [];
            r22[0] = r23;
            r22[1] = r13;
            r0 = 8;
            r9[r0] = r23;
            r0 = 9;
            r9[r0] = r13;
            r0 = 10;
            r9[r0] = r22;
            r18 = r22;
          case 515:
            r14 = r14.useEffect;
            r14 = Reflect.apply(r14, r3, [r21, r18]);
            r14 = r13.length;
            r13 = H.globalValue("Math");
            r10 = r13.min;
            r5 = r16[6];
            r10 = Reflect.apply(r10, r13, [r5, r14]);
            r6 = r10 > r12;
            r4 = r14 > r5;
            r10 = r9[11];
            if (!(r10 === r6)) { block = 574; continue; }
            r10 = r9[12];
            block = 601; continue;
          case 574:
            r12 = void 0;
            if (!r6) { block = 584; continue; }
            r12 = make24652(r7);
          case 584:
            r0 = 11;
            r9[r0] = r6;
            r0 = 12;
            r9[r0] = r12;
            r10 = r12;
          case 601:
            r13 = r9[13];
            r12 = r15.textMuted;
            if (!(r13 === r12)) { block = 620; continue; }
            r13 = r9[14];
            block = 679; continue;
          case 620:
            r12 = r16[14];
            r18 = r12.splitHeadText;
            r12 = [];
            r12[0] = r18;
            r18 = {color: null};
            r21 = r15.textMuted;
            r18.color = r21;
            r12[1] = r18;
            r18 = r15.textMuted;
            r0 = 13;
            r9[r0] = r18;
            r0 = 14;
            r9[r0] = r12;
            r13 = r12;
          case 679:
            r12 = r9[15];
            if (!(r12 === r19)) { block = 701; continue; }
            r12 = r9[16];
            if (!(r12 === r13)) { block = 701; continue; }
            r18 = r9[17];
            block = 767; continue;
          case 701:
            r12 = r16[5];
            r22 = r12.jsx;
            r12 = r16[4];
            r21 = r12.default;
            r12 = {style: null, numberOfLines: 1, children: null};
            r12.style = r13;
            r12.children = r19;
            r12 = Reflect.apply(r22, r3, [r21, r12]);
            r0 = 15;
            r9[r0] = r19;
            r0 = 16;
            r9[r0] = r13;
            r0 = 17;
            r9[r0] = r12;
            r18 = r12;
          case 767:
            r13 = r9[18];
            r12 = r15.textMuted;
            if (!(r13 === r12)) { block = 786; continue; }
            r13 = r9[19];
            block = 845; continue;
          case 786:
            r12 = r16[14];
            r19 = r12.splitHeadText;
            r12 = [];
            r12[0] = r19;
            r19 = {color: null};
            r21 = r15.textMuted;
            r19.color = r21;
            r12[1] = r19;
            r19 = r15.textMuted;
            r0 = 18;
            r9[r0] = r19;
            r0 = 19;
            r9[r0] = r12;
            r13 = r12;
          case 845:
            r12 = r9[20];
            if (!(r12 === r20)) { block = 867; continue; }
            r12 = r9[21];
            if (!(r12 === r13)) { block = 867; continue; }
            r19 = r9[22];
            block = 933; continue;
          case 867:
            r12 = r16[5];
            r22 = r12.jsx;
            r12 = r16[4];
            r21 = r12.default;
            r12 = {style: null, numberOfLines: 1, children: null};
            r12.style = r13;
            r12.children = r20;
            r12 = Reflect.apply(r22, r3, [r21, r12]);
            r0 = 20;
            r9[r0] = r20;
            r0 = 21;
            r9[r0] = r13;
            r0 = 22;
            r9[r0] = r12;
            r19 = r12;
          case 933:
            r12 = r9[23];
            if (!(r12 === r19)) { block = 955; continue; }
            r12 = r9[24];
            if (!(r12 === r18)) { block = 955; continue; }
            r13 = r9[25];
            block = 1039; continue;
          case 955:
            r12 = r16[5];
            r21 = r12.jsxs;
            r12 = r16[3];
            r20 = r12.View;
            r12 = {style: null, children: null};
            r22 = r16[14];
            r22 = r22.splitHead;
            r12.style = r22;
            r22 = [];
            r22[0] = r18;
            r22[1] = r19;
            r12.children = r22;
            r12 = Reflect.apply(r21, r3, [r20, r12]);
            r0 = 23;
            r9[r0] = r19;
            r0 = 24;
            r9[r0] = r18;
            r0 = 25;
            r9[r0] = r12;
            r13 = r12;
          case 1039:
            r12 = r9[26];
            if (!(r12 === r17)) { block = 1061; continue; }
            r12 = r9[27];
            if (!(r12 === r11)) { block = 1061; continue; }
            r12 = r9[28];
            block = 1131; continue;
          case 1061:
            r18 = r9[29];
            if (!(r18 === r17)) { block = 1075; continue; }
            r18 = r9[30];
            block = 1097; continue;
          case 1075:
            r7 = make24653(r7);
            r0 = 29;
            r9[r0] = r17;
            r0 = 30;
            r9[r0] = r7;
            r18 = r7;
          case 1097:
            r7 = r11.map;
            r7 = Reflect.apply(r7, r11, [r18]);
            r0 = 26;
            r9[r0] = r17;
            r0 = 27;
            r9[r0] = r11;
            r0 = 28;
            r9[r0] = r7;
            r12 = r7;
          case 1131:
            r11 = r9[31];
            r7 = r15.textMuted;
            if (!(r11 === r7)) { block = 1177; continue; }
            r7 = r9[32];
            if (!(r7 === r14)) { block = 1177; continue; }
            r7 = r9[33];
            if (!(r7 === r4)) { block = 1177; continue; }
            r7 = r9[34];
            if (!(r7 === r8)) { block = 1177; continue; }
            r11 = r9[35];
            block = 1311; continue;
          case 1177:
            r7 = null;
            if (!r4) { block = 1268; continue; }
            r7 = null;
            if (!r8) { block = 1268; continue; }
            r17 = r16[5];
            r19 = r17.jsx;
            r17 = r16[4];
            r18 = r17.default;
            r17 = {style: null, children: null};
            r20 = r16[14];
            r21 = r20.truncated;
            r20 = [];
            r20[0] = r21;
            r21 = {color: null};
            r22 = r15.textMuted;
            r21.color = r22;
            r20[1] = r21;
            r17.style = r20;
            r20 = Reflect.apply(r8, r3, [r5, r14]);
            r17.children = r20;
            r7 = Reflect.apply(r19, r3, [r18, r17]);
          case 1268:
            r15 = r15.textMuted;
            r0 = 31;
            r9[r0] = r15;
            r0 = 32;
            r9[r0] = r14;
            r0 = 33;
            r9[r0] = r4;
            r0 = 34;
            r9[r0] = r8;
            r0 = 35;
            r9[r0] = r7;
            r11 = r7;
          case 1311:
            r7 = r9[36];
            if (!(r7 === r13)) { block = 1349; continue; }
            r7 = r9[37];
            if (!(r7 === r12)) { block = 1349; continue; }
            r7 = r9[38];
            if (!(r7 === r11)) { block = 1349; continue; }
            r7 = r9[39];
            if (!(r7 === r10)) { block = 1349; continue; }
            r7 = r9[40];
            block = 1470; continue;
          case 1349:
            r8 = r16[5];
            r15 = r8.jsxs;
            r8 = r16[3];
            r14 = r8.ScrollView;
            r8 = {style: null, contentContainerStyle: null, showsVerticalScrollIndicator: false, onScroll: null, scrollEventThrottle: 16, children: null};
            r16 = r16[14];
            r17 = r16.vertical;
            r8.style = r17;
            r16 = r16.verticalContent;
            r8.contentContainerStyle = r16;
            r8.onScroll = r10;
            r16 = [];
            r16[0] = r13;
            r16[1] = r12;
            r16[2] = r11;
            r8.children = r16;
            r8 = Reflect.apply(r15, r3, [r14, r8]);
            r0 = 36;
            r9[r0] = r13;
            r0 = 37;
            r9[r0] = r12;
            r0 = 38;
            r9[r0] = r11;
            r0 = 39;
            r9[r0] = r10;
            r0 = 40;
            r9[r0] = r8;
            r7 = r8;
          case 1470:
            return r7;
        }
      }
    }, env);
  }

  // F13842 · _temp2
  function make13842(env) {
    return H.capture(function _temp2(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r6 = env;
      r3 = arg1;
      r1 = r6[6];
      r2 = r3;
      if (!(r2 >= r1)) {
        r4 = globalThis;
        r5 = H.globalValue("Math");
        r4 = r5.min;
        r0 = r6[7];
        r3 = r3 + r0;
        r2 = Reflect.apply(r4, r5, [r1, r3]);
      }
      return r2;
    }, env);
  }

  // F13843 · _temp
  function make13843(env) {
    return H.capture(function _temp(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = arg2;
      r4 = globalThis;
      r7 = H.globalValue("Math");
      r6 = r7.max;
      r8 = r3.left;
      r1 = null;
      r2 = r8 == r1;
      r4 = void 0;
      if (!(r2)) {
        r4 = r8.oldLine;
      }
      if (!(!(r4 == r1))) {
        r4 = 0;
      }
      r3 = r3.right;
      r2 = r3 == r1;
      r5 = void 0;
      if (!(r2)) {
        r5 = r3.newLine;
      }
      if (!(!(r5 == r1))) {
        r5 = 0;
      }
      r3 = arg1;
      r3 = Reflect.apply(r6, r7, [r3, r4, r5]);
      return r3;
    }, env);
  }

  // F13844 · SplitCell
  function make13844(env) {
    return H.capture(function SplitCell(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = env;
            r9 = arg1;
            r6 = r8[0];
            r4 = r8[1];
            r3 = r4[7];
            r1 = void 0;
            r3 = Reflect.apply(r6, r1, [r3]);
            r3 = r3.c;
            r0 = 18;
            r5 = Reflect.apply(r3, r1, [r0]);
            r3 = r9.line;
            r7 = r9.side;
            r10 = r9.lineNoWidth;
            r4 = r4[6];
            r4 = Reflect.apply(r6, r1, [r4]);
            r4 = r4.useTheme;
            r4 = Reflect.apply(r4, r1, []);
            r12 = r4.colors;
            r2 = null;
            if (r3 === r2) { block = 763; continue; }
            r4 = r3.kind;
            r6 = "del";
            if (r4 === r6) { block = 126; continue; }
            r9 = r3.kind;
            r11 = "transparent";
            r4 = "add";
            if (!(r9 === r4)) { block = 124; continue; }
            r11 = r12.successBannerBg;
          case 124:
            block = 132; continue;
          case 126:
            r11 = r12.errorBg;
          case 132:
            r4 = r3.kind;
            if (r4 === r6) { block = 169; continue; }
            r6 = r3.kind;
            r4 = "add";
            if (r6 === r4) { block = 161; continue; }
            r6 = r12.textSecondary;
            block = 167; continue;
          case 161:
            r6 = r12.successBannerText;
          case 167:
            block = 174; continue;
          case 169:
            r6 = r12.error;
          case 174:
            r4 = "before";
            if (r7 === r4) { block = 190; continue; }
            r7 = r3.newLine;
            block = 196; continue;
          case 190:
            r7 = r3.oldLine;
          case 196:
            r4 = r5[1];
            if (!(r4 === r11)) { block = 210; continue; }
            r9 = r5[2];
            block = 259; continue;
          case 210:
            r4 = r8[14];
            r13 = r4.splitCell;
            r4 = [];
            r4[0] = r13;
            r13 = {backgroundColor: null};
            r13.backgroundColor = r11;
            r4[1] = r13;
            r0 = 1;
            r5[r0] = r11;
            r0 = 2;
            r5[r0] = r4;
            r9 = r4;
          case 259:
            r11 = r5[3];
            r4 = r12.textMuted;
            if (!(r11 === r4)) { block = 286; continue; }
            r4 = r5[4];
            if (!(r4 === r10)) { block = 286; continue; }
            r11 = r5[5];
            block = 366; continue;
          case 286:
            r13 = r8[14];
            r14 = r13.mono;
            r4 = [];
            r4[0] = r14;
            r13 = r13.lineNo;
            r4[1] = r13;
            r13 = {width: null, color: null};
            r13.width = r10;
            r14 = r12.textMuted;
            r13.color = r14;
            r4[2] = r13;
            r12 = r12.textMuted;
            r0 = 3;
            r5[r0] = r12;
            r0 = 4;
            r5[r0] = r10;
            r0 = 5;
            r5[r0] = r4;
            r11 = r4;
          case 366:
            r10 = "";
            if (r7 === r2) { block = 387; continue; }
            r4 = globalThis;
            r4 = H.globalValue("String");
            r10 = Reflect.apply(r4, r1, [r7]);
          case 387:
            r4 = r5[6];
            if (!(r4 === r11)) { block = 409; continue; }
            r4 = r5[7];
            if (!(r4 === r10)) { block = 409; continue; }
            r7 = r5[8];
            block = 471; continue;
          case 409:
            r4 = r8[5];
            r13 = r4.jsx;
            r4 = r8[4];
            r12 = r4.default;
            r4 = {style: null, children: null};
            r4.style = r11;
            r4.children = r10;
            r4 = Reflect.apply(r13, r1, [r12, r4]);
            r0 = 6;
            r5[r0] = r11;
            r0 = 7;
            r5[r0] = r10;
            r0 = 8;
            r5[r0] = r4;
            r7 = r4;
          case 471:
            r4 = r5[9];
            if (!(r4 === r6)) { block = 485; continue; }
            r10 = r5[10];
            block = 554; continue;
          case 485:
            r11 = r8[14];
            r12 = r11.mono;
            r4 = [];
            r4[0] = r12;
            r12 = r11.lineText;
            r4[1] = r12;
            r11 = r11.splitLineText;
            r4[2] = r11;
            r11 = {color: null};
            r11.color = r6;
            r4[3] = r11;
            r0 = 9;
            r5[r0] = r6;
            r0 = 10;
            r5[r0] = r4;
            r10 = r4;
          case 554:
            r4 = r3.text;
            if (r4) { block = 566; continue; }
            r4 = " ";
          case 566:
            r3 = r5[11];
            if (!(r3 === r10)) { block = 588; continue; }
            r3 = r5[12];
            if (!(r3 === r4)) { block = 588; continue; }
            r6 = r5[13];
            block = 650; continue;
          case 588:
            r3 = r8[5];
            r12 = r3.jsx;
            r3 = r8[4];
            r11 = r3.default;
            r3 = {style: null, children: null};
            r3.style = r10;
            r3.children = r4;
            r3 = Reflect.apply(r12, r1, [r11, r3]);
            r0 = 11;
            r5[r0] = r10;
            r0 = 12;
            r5[r0] = r4;
            r0 = 13;
            r5[r0] = r3;
            r6 = r3;
          case 650:
            r3 = r5[14];
            if (!(r3 === r9)) { block = 680; continue; }
            r3 = r5[15];
            if (!(r3 === r7)) { block = 680; continue; }
            r3 = r5[16];
            if (!(r3 === r6)) { block = 680; continue; }
            r3 = r5[17];
            block = 761; continue;
          case 680:
            r4 = r8[5];
            r11 = r4.jsxs;
            r4 = r8[3];
            r10 = r4.View;
            r4 = {style: null, children: null};
            r4.style = r9;
            r12 = [];
            r12[0] = r7;
            r12[1] = r6;
            r4.children = r12;
            r4 = Reflect.apply(r11, r1, [r10, r4]);
            r0 = 14;
            r5[r0] = r9;
            r0 = 15;
            r5[r0] = r7;
            r0 = 16;
            r5[r0] = r6;
            r0 = 17;
            r5[r0] = r4;
            r3 = r4;
          case 761:
            return r3;
          case 763:
            r4 = r5[0];
            r3 = globalThis;
            r7 = H.globalValue("Symbol");
            r6 = r7.for;
            r3 = "react.memo_cache_sentinel";
            r3 = Reflect.apply(r6, r7, [r3]);
            if (r4 === r3) { block = 799; continue; }
            r3 = r5[0];
            block = 852; continue;
          case 799:
            r4 = r8[5];
            r7 = r4.jsx;
            r4 = r8[3];
            r6 = r4.View;
            r4 = {style: null};
            r8 = r8[14];
            r8 = r8.splitCell;
            r4.style = r8;
            r4 = Reflect.apply(r7, r1, [r6, r4]);
            r0 = 0;
            r5[r0] = r4;
            r3 = r4;
          case 852:
            return r3;
        }
      }
    }, env);
  }

  // F13845 · DiffLine
  function make13845(env) {
    return H.capture(function DiffLine(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r8 = arg1;
            r9 = r5[0];
            r7 = r5[1];
            r4 = r7[7];
            r1 = void 0;
            r4 = Reflect.apply(r9, r1, [r4]);
            r4 = r4.c;
            r0 = 30;
            r6 = Reflect.apply(r4, r1, [r0]);
            r4 = r8.line;
            r8 = r8.lineNoWidth;
            r7 = r7[6];
            r7 = Reflect.apply(r9, r1, [r7]);
            r7 = r7.useTheme;
            r7 = Reflect.apply(r7, r1, []);
            r15 = r7.colors;
            r9 = r4.kind;
            r7 = "add";
            r3 = r9 === r7;
            r9 = r4.kind;
            r7 = "del";
            r2 = r9 === r7;
            if (r3) { block = 117; continue; }
            r9 = "transparent";
            if (!r2) { block = 115; continue; }
            r9 = r15.errorBg;
          case 115:
            block = 123; continue;
          case 117:
            r9 = r15.successBannerBg;
          case 123:
            if (r3) { block = 143; continue; }
            if (r2) { block = 136; continue; }
            r12 = r15.textSecondary;
            block = 141; continue;
          case 136:
            r12 = r15.error;
          case 141:
            block = 149; continue;
          case 143:
            r12 = r15.successBannerText;
          case 149:
            r14 = "+";
            if (r3) { block = 172; continue; }
            r7 = " ";
            if (!r2) { block = 169; continue; }
            r7 = "-";
          case 169:
            r14 = r7;
          case 172:
            r7 = r6[0];
            if (!(r7 === r9)) { block = 186; continue; }
            r11 = r6[1];
            block = 234; continue;
          case 186:
            r7 = r5[14];
            r10 = r7.diffLine;
            r7 = [];
            r7[0] = r10;
            r10 = {backgroundColor: null};
            r10.backgroundColor = r9;
            r7[1] = r10;
            r0 = 0;
            r6[r0] = r9;
            r0 = 1;
            r6[r0] = r7;
            r11 = r7;
          case 234:
            r9 = r6[2];
            r7 = r15.textMuted;
            if (!(r9 === r7)) { block = 261; continue; }
            r7 = r6[3];
            if (!(r7 === r8)) { block = 261; continue; }
            r16 = r6[4];
            block = 341; continue;
          case 261:
            r9 = r5[14];
            r10 = r9.mono;
            r7 = [];
            r7[0] = r10;
            r9 = r9.lineNo;
            r7[1] = r9;
            r9 = {width: null, color: null};
            r9.width = r8;
            r10 = r15.textMuted;
            r9.color = r10;
            r7[2] = r9;
            r9 = r15.textMuted;
            r0 = 2;
            r6[r0] = r9;
            r0 = 3;
            r6[r0] = r8;
            r0 = 4;
            r6[r0] = r7;
            r16 = r7;
          case 341:
            r7 = r4.oldLine;
            r10 = "";
            r2 = null;
            r13 = r10;
            if (r7 === r2) { block = 379; continue; }
            r7 = globalThis;
            r9 = H.globalValue("String");
            r7 = r4.oldLine;
            r13 = Reflect.apply(r9, r1, [r7]);
          case 379:
            r7 = r6[5];
            if (!(r7 === r16)) { block = 401; continue; }
            r7 = r6[6];
            if (!(r7 === r13)) { block = 401; continue; }
            r9 = r6[7];
            block = 463; continue;
          case 401:
            r7 = r5[5];
            r18 = r7.jsx;
            r7 = r5[4];
            r17 = r7.default;
            r7 = {style: null, children: null};
            r7.style = r16;
            r7.children = r13;
            r7 = Reflect.apply(r18, r1, [r17, r7]);
            r0 = 5;
            r6[r0] = r16;
            r0 = 6;
            r6[r0] = r13;
            r0 = 7;
            r6[r0] = r7;
            r9 = r7;
          case 463:
            r13 = r6[8];
            r7 = r15.textMuted;
            if (!(r13 === r7)) { block = 490; continue; }
            r7 = r6[9];
            if (!(r7 === r8)) { block = 490; continue; }
            r13 = r6[10];
            block = 570; continue;
          case 490:
            r16 = r5[14];
            r17 = r16.mono;
            r7 = [];
            r7[0] = r17;
            r16 = r16.lineNo;
            r7[1] = r16;
            r16 = {width: null, color: null};
            r16.width = r8;
            r17 = r15.textMuted;
            r16.color = r17;
            r7[2] = r16;
            r15 = r15.textMuted;
            r0 = 8;
            r6[r0] = r15;
            r0 = 9;
            r6[r0] = r8;
            r0 = 10;
            r6[r0] = r7;
            r13 = r7;
          case 570:
            r7 = r4.newLine;
            if (r7 === r2) { block = 599; continue; }
            r7 = globalThis;
            r8 = H.globalValue("String");
            r7 = r4.newLine;
            r10 = Reflect.apply(r8, r1, [r7]);
          case 599:
            r7 = r6[11];
            if (!(r7 === r13)) { block = 621; continue; }
            r7 = r6[12];
            if (!(r7 === r10)) { block = 621; continue; }
            r8 = r6[13];
            block = 683; continue;
          case 621:
            r7 = r5[5];
            r16 = r7.jsx;
            r7 = r5[4];
            r15 = r7.default;
            r7 = {style: null, children: null};
            r7.style = r13;
            r7.children = r10;
            r7 = Reflect.apply(r16, r1, [r15, r7]);
            r0 = 11;
            r6[r0] = r13;
            r0 = 12;
            r6[r0] = r10;
            r0 = 13;
            r6[r0] = r7;
            r8 = r7;
          case 683:
            r7 = r6[14];
            if (!(r7 === r12)) { block = 697; continue; }
            r13 = r6[15];
            block = 756; continue;
          case 697:
            r10 = r5[14];
            r15 = r10.mono;
            r7 = [];
            r7[0] = r15;
            r10 = r10.mark;
            r7[1] = r10;
            r10 = {color: null};
            r10.color = r12;
            r7[2] = r10;
            r0 = 14;
            r6[r0] = r12;
            r0 = 15;
            r6[r0] = r7;
            r13 = r7;
          case 756:
            r7 = r6[16];
            if (!(r7 === r14)) { block = 778; continue; }
            r7 = r6[17];
            if (!(r7 === r13)) { block = 778; continue; }
            r7 = r6[18];
            block = 840; continue;
          case 778:
            r10 = r5[5];
            r16 = r10.jsx;
            r10 = r5[4];
            r15 = r10.default;
            r10 = {style: null, children: null};
            r10.style = r13;
            r10.children = r14;
            r10 = Reflect.apply(r16, r1, [r15, r10]);
            r0 = 16;
            r6[r0] = r14;
            r0 = 17;
            r6[r0] = r13;
            r0 = 18;
            r6[r0] = r10;
            r7 = r10;
          case 840:
            r10 = r6[19];
            if (!(r10 === r12)) { block = 854; continue; }
            r13 = r6[20];
            block = 913; continue;
          case 854:
            r14 = r5[14];
            r15 = r14.mono;
            r10 = [];
            r10[0] = r15;
            r14 = r14.lineText;
            r10[1] = r14;
            r14 = {color: null};
            r14.color = r12;
            r10[2] = r14;
            r0 = 19;
            r6[r0] = r12;
            r0 = 20;
            r6[r0] = r10;
            r13 = r10;
          case 913:
            r12 = r4.text;
            if (r12) { block = 925; continue; }
            r12 = " ";
          case 925:
            r4 = r6[21];
            if (!(r4 === r13)) { block = 947; continue; }
            r4 = r6[22];
            if (!(r4 === r12)) { block = 947; continue; }
            r10 = r6[23];
            block = 1009; continue;
          case 947:
            r4 = r5[5];
            r15 = r4.jsx;
            r4 = r5[4];
            r14 = r4.default;
            r4 = {style: null, children: null};
            r4.style = r13;
            r4.children = r12;
            r4 = Reflect.apply(r15, r1, [r14, r4]);
            r0 = 21;
            r6[r0] = r13;
            r0 = 22;
            r6[r0] = r12;
            r0 = 23;
            r6[r0] = r4;
            r10 = r4;
          case 1009:
            r4 = r6[24];
            if (!(r4 === r11)) { block = 1055; continue; }
            r4 = r6[25];
            if (!(r4 === r10)) { block = 1055; continue; }
            r4 = r6[26];
            if (!(r4 === r9)) { block = 1055; continue; }
            r4 = r6[27];
            if (!(r4 === r8)) { block = 1055; continue; }
            r4 = r6[28];
            if (!(r4 === r7)) { block = 1055; continue; }
            r4 = r6[29];
            block = 1158; continue;
          case 1055:
            r12 = r5[5];
            r13 = r12.jsxs;
            r5 = r5[3];
            r12 = r5.View;
            r5 = {style: null, children: null};
            r5.style = r11;
            r14 = [];
            r14[0] = r9;
            r14[1] = r8;
            r14[2] = r7;
            r14[3] = r10;
            r5.children = r14;
            r5 = Reflect.apply(r13, r1, [r12, r5]);
            r0 = 24;
            r6[r0] = r11;
            r0 = 25;
            r6[r0] = r10;
            r0 = 26;
            r6[r0] = r9;
            r0 = 27;
            r6[r0] = r8;
            r0 = 28;
            r6[r0] = r7;
            r0 = 29;
            r6[r0] = r5;
            r4 = r5;
          case 1158:
            return r4;
        }
      }
    }, env);
  }

  // F24645
  function make24645(env) {
    return H.capture(function fn24645(arg1, arg2) {
      const get_lines = arg2.lines;
      const get_reduce = get_lines.reduce;
      const value = make32845(void 0);
      return Reflect.apply(get_reduce, get_lines, [value, arg1]);
    }, env);
  }

  // F24646
  function make24646(env) {
    return H.capture(function fn24646() {
      const scope = H.scope(null);
      const global_Math = H.globalValue("Math");
      const get_min = global_Math.min;
      const get_p = env.p;
      const value = get_p[6];
      const value2 = env[4];
      const value3 = Reflect.apply(get_min, global_Math, [value, value2]);
      scope[0] = value3;
      const value4 = env[0];
      const get_map = value4.map;
      const value5 = make32846(scope);
      const value6 = Reflect.apply(get_map, value4, [value5]);
      const get_filter = value6.filter;
      const value7 = make32847(void 0);
      return Reflect.apply(get_filter, value6, [value7]);
    }, env);
  }

  // F24647
  function make24647(env) {
    return H.capture(function fn24647() {
      const value = env[5];
      const get_p = env.p;
      const value2 = get_p[7];
      value(value2);
      return void 0;
    }, env);
  }

  // F24648
  function make24648(env) {
    return H.capture(function fn24648(arg1, arg2) {
      const get_lines = arg2.lines;
      const get_length = get_lines.length;
      return arg1 + get_length;
    }, env);
  }

  // F24649
  function make24649(env) {
    return H.capture(function fn24649(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = arg1;
      r2 = r1.nativeEvent;
      r1 = r2.layoutMeasurement;
      r3 = r2.contentOffset;
      r2 = r2.contentSize;
      r2 = r2.height;
      r3 = r3.y;
      r1 = r1.height;
      r1 = r3 + r1;
      r2 = r2 - r1;
      r1 = env.p;
      r0 = r1[8];
      if (!(r2 > r0)) {
        r2 = env;
        r2 = r2[5];
        r0 = void 0;
        r1 = make32848(r1);
        r1 = Reflect.apply(r2, r0, [r1]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F24650
  function make24650(env) {
    return H.capture(function fn24650(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const get_p = env.p;
      const value = get_p[5];
      const get_jsxs = value.jsxs;
      const value2 = get_p[3];
      const get_View = value2.View;
      const value3 = {children: null};
      const get_jsx = value.jsx;
      const get_View2 = value2.View;
      const value4 = {style: null, children: null};
      const value5 = get_p[14];
      const get_hunkHeader = value5.hunkHeader;
      const value6 = [];
      value6[0] = get_hunkHeader;
      const value7 = {backgroundColor: null};
      const value8 = env[3];
      const get_innerBlockBg = value8.innerBlockBg;
      value7.backgroundColor = get_innerBlockBg;
      value6[1] = value7;
      value4.style = value6;
      const get_jsx2 = value.jsx;
      const value9 = get_p[4];
      const get_default = value9.default;
      const value10 = {style: null, numberOfLines: 1, children: null};
      const get_mono = value5.mono;
      const value11 = [];
      value11[0] = get_mono;
      const get_hunkText = value5.hunkText;
      value11[1] = get_hunkText;
      const value12 = {color: null};
      const get_textMuted = value8.textMuted;
      value12.color = get_textMuted;
      value11[2] = value12;
      value10.style = value11;
      const get_header = arg1.header;
      value10.children = get_header;
      const value13 = get_jsx2(get_default, value10);
      value4.children = value13;
      const value14 = get_jsx(get_View2, value4);
      const value15 = [];
      value15[0] = value14;
      const get_lines = arg1.lines;
      const get_map = get_lines.map;
      const value16 = make32849(scope);
      const value17 = Reflect.apply(get_map, get_lines, [value16]);
      value15[1] = value17;
      value3.children = value15;
      const get_header2 = arg1.header;
      return get_jsxs(get_View, value3, get_header2);
    }, env);
  }

  // F24651 · t4
  function make24651(env) {
    return H.capture(function t4() {
      const value = env[0];
      const get_p = env.p;
      const value2 = get_p[7];
      value(value2);
      return void 0;
    }, env);
  }

  // F24652
  function make24652(env) {
    return H.capture(function fn24652(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = arg1;
      r2 = r1.nativeEvent;
      r1 = r2.layoutMeasurement;
      r3 = r2.contentOffset;
      r2 = r2.contentSize;
      r2 = r2.height;
      r3 = r3.y;
      r1 = r1.height;
      r1 = r3 + r1;
      r2 = r2 - r1;
      r1 = env.p;
      r0 = r1[8];
      if (!(r2 > r0)) {
        r2 = env;
        r2 = r2[0];
        r1 = r1[10];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F24653 · _t
  function make24653(env) {
    return H.capture(function _t(arg1) {
      const get_p = env.p;
      const value = get_p[5];
      const get_jsxs = value.jsxs;
      const value2 = get_p[3];
      const get_View = value2.View;
      const value3 = {style: null, children: null};
      const value4 = get_p[14];
      const get_splitRow = value4.splitRow;
      value3.style = get_splitRow;
      const get_jsx = value.jsx;
      const value5 = get_p[12];
      const value6 = {line: null, side: "before", lineNoWidth: null};
      const get_left = arg1.left;
      value6.line = get_left;
      const value7 = env[1];
      value6.lineNoWidth = value7;
      const value8 = get_jsx(value5, value6);
      const value9 = [];
      value9[0] = value8;
      const get_jsx2 = value.jsx;
      const value10 = {line: null, side: "after", lineNoWidth: null};
      const get_right = arg1.right;
      value10.line = get_right;
      value10.lineNoWidth = value7;
      const value11 = get_jsx2(value5, value10);
      value9[1] = value11;
      value3.children = value9;
      const get_key = arg1.key;
      return get_jsxs(get_View, value3, get_key);
    }, env);
  }

  // F32845
  function make32845(env) {
    return H.capture(function fn32845(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = arg2;
      r3 = globalThis;
      r6 = H.globalValue("Math");
      r5 = r6.max;
      r4 = r2.oldLine;
      r1 = null;
      if (!(!(r4 == r1))) {
        r4 = 0;
      }
      r3 = r2.newLine;
      if (!(!(r3 == r1))) {
        r3 = 0;
      }
      r2 = arg1;
      r2 = Reflect.apply(r5, r6, [r2, r4, r3]);
      return r2;
    }, env);
  }

  // F32846
  function make32846(env) {
    return H.capture(function fn32846(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = env;
      r3 = arg1;
      r1 = r4[0];
      r0 = 0;
      if (!(r1 > r0)) {
        r2 = [];
      } else {
        r6 = r3.lines;
        r5 = r6.slice;
        r1 = r4[0];
        r2 = Reflect.apply(r5, r6, [r0, r1]);
      }
      r5 = r4[0];
      r1 = r2.length;
      r1 = r5 - r1;
      r4[0] = r1;
      r1 = {header: null, lines: null};
      r3 = r3.header;
      r1.header = r3;
      r1.lines = r2;
      return r1;
    }, env);
  }

  // F32847
  function make32847(env) {
    return H.capture(function fn32847(arg1) {
      const get_lines = arg1.lines;
      const get_length = get_lines.length;
      return get_length > 0;
    }, env);
  }

  // F32848
  function make32848(env) {
    return H.capture(function fn32848(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r6 = env;
      r3 = arg1;
      r1 = r6[6];
      r2 = r3;
      if (!(r2 >= r1)) {
        r4 = globalThis;
        r5 = H.globalValue("Math");
        r4 = r5.min;
        r0 = r6[7];
        r3 = r3 + r0;
        r2 = Reflect.apply(r4, r5, [r1, r3]);
      }
      return r2;
    }, env);
  }

  // F32849
  function make32849(env) {
    return H.capture(function fn32849(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r10 = env.p;
            r7 = H.scope(r10);
            r11 = arg1;
            r7[0] = r11;
            r9 = arg2;
            r1 = r10[1];
            if (r1) { block = 123; continue; }
            r1 = r10[2];
            if (r1) { block = 123; continue; }
            r1 = env.p.p;
            r3 = r1[5];
            r5 = r3.jsx;
            r4 = r1[13];
            r3 = {line: null, lineNoWidth: null};
            r3.line = r11;
            r1 = r10[6];
            r3.lineNoWidth = r1;
            r1 = r2[0];
            r12 = r1.header;
            r1 = globalThis;
            r1 = H.globalValue("HermesInternal");
            r8 = r1.concat;
            r6 = ":";
            r1 = "";
            r1 = Reflect.apply(r8, r1, [r12, r6, r9]);
            r0 = void 0;
            r1 = Reflect.apply(r5, r0, [r4, r3, r1]);
            block = 260; continue;
          case 123:
            r6 = env.p.p;
            r3 = r6[5];
            r5 = r3.jsx;
            r3 = r6[3];
            r4 = r3.Pressable;
            r3 = {accessibilityRole: "button", onPress: null, onLongPress: null, children: null};
            r8 = make37044(r7);
            r3.onPress = r8;
            r7 = make37045(r7);
            r3.onLongPress = r7;
            r7 = r6[5];
            r8 = r7.jsx;
            r7 = r6[13];
            r6 = {line: null, lineNoWidth: null};
            r6.line = r11;
            r10 = r10[6];
            r6.lineNoWidth = r10;
            r0 = void 0;
            r6 = Reflect.apply(r8, r0, [r7, r6]);
            r3.children = r6;
            r2 = r2[0];
            r8 = r2.header;
            r2 = globalThis;
            r2 = H.globalValue("HermesInternal");
            r7 = r2.concat;
            r6 = ":";
            r2 = "";
            r2 = Reflect.apply(r7, r2, [r8, r6, r9]);
            r1 = Reflect.apply(r5, r0, [r4, r3, r2]);
          case 260:
            return r1;
        }
      }
    }, env);
  }

  // F37044 · onPress
  function make37044(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env.p;
      r4 = r2[1];
      r0 = null;
      r1 = r4 == r0;
      r0 = void 0;
      r2 = void 0;
      if (!(r1)) {
        r3 = env;
        r3 = r3[0];
        r2 = Reflect.apply(r4, r0, [r3]);
      }
      return r2;
    }, env);
  }

  // F37045 · onLongPress
  function make37045(env) {
    return H.capture(function onLongPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env.p;
      r4 = r2[2];
      r0 = null;
      r1 = r4 == r0;
      r0 = void 0;
      r2 = void 0;
      if (!(r1)) {
        r3 = env;
        r3 = r3[0];
        r2 = Reflect.apply(r4, r0, [r3]);
      }
      return r2;
    }, env);
  }

  return make1975(void 0);
};
