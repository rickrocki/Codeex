// Metro 2384 · GitPullRequestCard
module.exports = function(H) {
  // F2385
  function make2385(env) {
    return H.capture(function module2384(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[7] = make16521(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.GitPullRequestCard = make16520(scope);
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
      const value12 = dependencies[6];
      const imported8 = metroRequire(value12);
      scope[6] = imported8;
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value13 = {card: null, header: null, title: null, body: null, caption: null, stateBlock: null, retryRow: null, rowDivider: null, row: null, rowHeader: null, rowTitle: null, stateBadge: null, stateText: null, branchLine: null, metaRow: null, metaText: null, actionsRow: null, detail: null, sectionLabel: null, sectionLabelSpaced: null, checkRow: null, dot: null, checkName: null, commentRow: null, commentAuthor: null, commentBody: null, skeletonLine: null, skeletonLineMedium: null, skeletonLineFull: null, skeletonLineHalf: null};
      const value14 = {marginHorizontal: 14, marginTop: 8, marginBottom: 4, borderRadius: 12, borderCurve: "continuous", paddingHorizontal: 12, paddingVertical: 10};
      value13.card = value14;
      const value15 = {flexDirection: "row", alignItems: "center", gap: 8};
      value13.header = value15;
      const value16 = {fontSize: 13, fontWeight: "700", lineHeight: 18};
      value13.title = value16;
      const value17 = {marginTop: 8};
      value13.body = value17;
      const value18 = {fontSize: 11, lineHeight: 15};
      value13.caption = value18;
      const value19 = {marginTop: 8};
      value13.stateBlock = value19;
      const value20 = {flexDirection: "row", justifyContent: "flex-end", marginTop: 4};
      value13.retryRow = value20;
      const value21 = {borderTopWidth: null};
      const get_StyleSheet2 = imported5.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value21.borderTopWidth = get_hairlineWidth;
      value13.rowDivider = value21;
      const value22 = {paddingVertical: 8};
      value13.row = value22;
      const value23 = {flexDirection: "row", alignItems: "center", gap: 8};
      value13.rowHeader = value23;
      const value24 = {flex: 1, minWidth: 0, fontSize: 13, fontWeight: "600", lineHeight: 18};
      value13.rowTitle = value24;
      const value25 = {paddingHorizontal: 6, paddingVertical: 1, borderRadius: 6};
      value13.stateBadge = value25;
      const value26 = {fontSize: 10.5, fontWeight: "600", lineHeight: 14};
      value13.stateText = value26;
      const value27 = {fontSize: 11, lineHeight: 15, marginTop: 2};
      value13.branchLine = value27;
      const value28 = {flexDirection: "row", alignItems: "center", flexWrap: "wrap", gap: 8, marginTop: 4};
      value13.metaRow = value28;
      const value29 = {fontSize: 11, lineHeight: 15};
      value13.metaText = value29;
      const value30 = {flexDirection: "row", alignItems: "center", justifyContent: "flex-end", gap: 12, paddingBottom: 8};
      value13.actionsRow = value30;
      const value31 = {paddingTop: 6, paddingBottom: 8};
      value13.detail = value31;
      const value32 = {fontSize: 11, fontWeight: "600", lineHeight: 15, marginBottom: 4};
      value13.sectionLabel = value32;
      const value33 = {marginTop: 10};
      value13.sectionLabelSpaced = value33;
      const value34 = {flexDirection: "row", alignItems: "center", gap: 6, paddingVertical: 2};
      value13.checkRow = value34;
      const value35 = {width: 6, height: 6, borderRadius: 3};
      value13.dot = value35;
      const value36 = {flex: 1, minWidth: 0, fontSize: 11, lineHeight: 15};
      value13.checkName = value36;
      const value37 = {paddingVertical: 4};
      value13.commentRow = value37;
      const value38 = {fontSize: 11, fontWeight: "600", lineHeight: 15};
      value13.commentAuthor = value38;
      const value39 = {fontSize: 11, lineHeight: 16};
      value13.commentBody = value39;
      const value40 = {height: 10, borderRadius: 5, opacity: 0.6};
      value13.skeletonLine = value40;
      const value41 = {width: "64%"};
      value13.skeletonLineMedium = value41;
      const value42 = {width: "100%", marginTop: 10};
      value13.skeletonLineFull = value42;
      const value43 = {width: "52%", marginTop: 10};
      value13.skeletonLineHalf = value43;
      const value44 = Reflect.apply(get_create, get_StyleSheet, [value13]);
      scope[8] = value44;
      return void 0;
    }, env);
  }

  // F16520 · GitPullRequestCard
  function make16520(env) {
    return H.capture(function GitPullRequestCard(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r14 = env;
            r18 = H.scope(env);
            r6 = arg1;
            r7 = r6.target;
            r18[0] = r7;
            r5 = r6.refreshSignal;
            r16 = r6.api;
            r18[1] = r16;
            r6 = r6.onOpenForgeReview;
            r18[2] = r6;
            r1 = void 0;
            r18[3] = r1;
            r18[4] = r1;
            r18[5] = r1;
            r18[6] = r1;
            r18[7] = r1;
            r18[8] = r1;
            r18[9] = r1;
            r18[10] = r1;
            r18[11] = r1;
            r18[12] = r1;
            r18[13] = r1;
            r18[14] = r1;
            r18[15] = r1;
            r18[16] = r1;
            r18[17] = r1;
            r18[18] = r1;
            r18[19] = r1;
            r18[20] = r1;
            r18[21] = r1;
            r18[22] = r1;
            r18[23] = r1;
            r10 = r14[0];
            r9 = r14[1];
            r6 = r9[7];
            r6 = Reflect.apply(r10, r1, [r6]);
            r6 = r6.useTheme;
            r6 = Reflect.apply(r6, r1, []);
            r27 = r6.colors;
            r18[3] = r27;
            r6 = r9[8];
            r6 = Reflect.apply(r10, r1, [r6]);
            r6 = r6.useT;
            r20 = Reflect.apply(r6, r1, []);
            r18[4] = r20;
            r6 = r9[9];
            r6 = Reflect.apply(r10, r1, [r6]);
            r6 = r6.useDialog;
            r15 = Reflect.apply(r6, r1, []);
            r18[5] = r15;
            r6 = r14[3];
            r11 = r6.useMemo;
            r12 = r7.workspaceId;
            r8 = [];
            r8[0] = r12;
            r7 = r7.repo;
            r8[1] = r7;
            r7 = make27058(r18);
            r13 = Reflect.apply(r11, r1, [r7, r8]);
            r18[6] = r13;
            r8 = r6.useState;
            r7 = {kind: "loading"};
            r8 = Reflect.apply(r8, r1, [r7]);
            r11 = r8;
            r7 = H.begin(r11);
            r8 = r11;
            step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
            r12 = r7;
            r3 = r12 === r1;
            r22 = void 0;
            if (r3) { block = 305; continue; }
            r22 = r8;
          case 305:
            r8 = void 0;
            if (r3) { block = 335; continue; }
            step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
            r12 = r7;
            r2 = r12 === r1;
            r8 = void 0;
            r3 = r2;
            if (r2) { block = 335; continue; }
            r8 = r11;
            r3 = r2;
          case 335:
            r18[7] = r8;
            if (r3) { block = 345; continue; }
            H.close(r7, false);
          case 345:
            r7 = r6.useState;
            r3 = null;
            r8 = Reflect.apply(r7, r1, [r3]);
            r11 = r8;
            r7 = H.begin(r11);
            r8 = r11;
            step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
            r12 = r7;
            r2 = r12 === r1;
            r23 = void 0;
            if (r2) { block = 385; continue; }
            r23 = r8;
          case 385:
            r18[8] = r23;
            r8 = void 0;
            if (r2) { block = 419; continue; }
            step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
            r12 = r7;
            r4 = r12 === r1;
            r8 = void 0;
            r2 = r4;
            if (r4) { block = 419; continue; }
            r8 = r11;
            r2 = r4;
          case 419:
            r18[9] = r8;
            if (r2) { block = 429; continue; }
            H.close(r7, false);
          case 429:
            r8 = r6.useState;
            r7 = {};
            r8 = Reflect.apply(r8, r1, [r7]);
            r11 = r8;
            r7 = H.begin(r11);
            r8 = r11;
            step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
            r12 = r7;
            r2 = r12 === r1;
            r21 = void 0;
            if (r2) { block = 469; continue; }
            r21 = r8;
          case 469:
            r18[10] = r21;
            r8 = void 0;
            if (r2) { block = 503; continue; }
            step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
            r12 = r7;
            r4 = r12 === r1;
            r8 = void 0;
            r2 = r4;
            if (r4) { block = 503; continue; }
            r8 = r11;
            r2 = r4;
          case 503:
            r18[11] = r8;
            if (r2) { block = 513; continue; }
            H.close(r7, false);
          case 513:
            r7 = r6.useState;
            r8 = Reflect.apply(r7, r1, [r3]);
            r11 = r8;
            r7 = H.begin(r11);
            r8 = r11;
            step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
            r12 = r7;
            r2 = r12 === r1;
            r19 = void 0;
            if (r2) { block = 551; continue; }
            r19 = r8;
          case 551:
            r18[12] = r19;
            r8 = void 0;
            if (r2) { block = 585; continue; }
            step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
            r12 = r7;
            r4 = r12 === r1;
            r8 = void 0;
            r2 = r4;
            if (r4) { block = 585; continue; }
            r8 = r11;
            r2 = r4;
          case 585:
            r18[13] = r8;
            if (r2) { block = 595; continue; }
            H.close(r7, false);
          case 595:
            r7 = r6.useState;
            r8 = Reflect.apply(r7, r1, [r3]);
            r11 = r8;
            r7 = H.begin(r11);
            r8 = r11;
            step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
            r12 = r7;
            r2 = r12 === r1;
            r12 = void 0;
            if (r2) { block = 633; continue; }
            r12 = r8;
          case 633:
            r18[14] = r12;
            r8 = void 0;
            if (r2) { block = 667; continue; }
            step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
            r17 = r7;
            r4 = r17 === r1;
            r8 = void 0;
            r2 = r4;
            if (r4) { block = 667; continue; }
            r8 = r11;
            r2 = r4;
          case 667:
            r18[15] = r8;
            if (r2) { block = 677; continue; }
            H.close(r7, false);
          case 677:
            r7 = r9[10];
            r7 = Reflect.apply(r10, r1, [r7]);
            r7 = r7.useRetryFeedback;
            r7 = Reflect.apply(r7, r1, [r16]);
            r30 = r7.pending;
            r7 = r7.run;
            r18[16] = r7;
            r17 = r6.useCallback;
            r8 = H.scope(r18);
            r8[0] = r1;
            r7 = r14[2];
            r24 = r7.default;
            r11 = make34040(r8);
            r11 = Reflect.apply(r24, r1, [r11]);
            r8[0] = r11;
            r11 = [];
            r11[0] = r16;
            r11[1] = r13;
            r11[2] = r20;
            r8 = make34041(r8);
            r11 = Reflect.apply(r17, r1, [r8, r11]);
            r18[17] = r11;
            r8 = r6.useRef;
            r2 = true;
            r8 = Reflect.apply(r8, r1, [r2]);
            r18[18] = r8;
            r17 = r6.useEffect;
            r8 = [];
            r8[0] = r5;
            r8[1] = r16;
            r8[2] = r13;
            r5 = make27059(r18);
            r5 = Reflect.apply(r17, r1, [r5, r8]);
            r17 = r6.useCallback;
            r5 = H.scope(r18);
            r5[0] = r1;
            r24 = r7.default;
            r8 = make34042(r5);
            r8 = Reflect.apply(r24, r1, [r8]);
            r5[0] = r8;
            r8 = [];
            r8[0] = r16;
            r8[1] = r13;
            r8[2] = r20;
            r5 = make34043(r5);
            r5 = Reflect.apply(r17, r1, [r5, r8]);
            r18[19] = r5;
            r17 = r6.useCallback;
            r8 = [];
            r8[0] = r23;
            r8[1] = r21;
            r8[2] = r5;
            r5 = make27060(r18);
            r5 = Reflect.apply(r17, r1, [r5, r8]);
            r18[20] = r5;
            r17 = r6.useCallback;
            r5 = H.scope(r18);
            r5[0] = r1;
            r21 = r7.default;
            r8 = make34044(r5);
            r8 = Reflect.apply(r21, r1, [r8]);
            r5[0] = r8;
            r8 = [];
            r8[0] = r16;
            r8[1] = r19;
            r8[2] = r13;
            r8[3] = r11;
            r8[4] = r20;
            r5 = make34045(r5);
            r5 = Reflect.apply(r17, r1, [r5, r8]);
            r18[21] = r5;
            r8 = r6.useCallback;
            r5 = H.scope(r18);
            r5[0] = r1;
            r17 = r7.default;
            r7 = make34046(r5);
            r7 = Reflect.apply(r17, r1, [r7]);
            r5[0] = r7;
            r7 = [];
            r7[0] = r16;
            r7[1] = r15;
            r7[2] = r13;
            r7[3] = r11;
            r7[4] = r20;
            r5 = make34047(r5);
            r5 = Reflect.apply(r8, r1, [r5, r7]);
            r18[22] = r5;
            r7 = r6.useCallback;
            r6 = [];
            r6[0] = r12;
            r6[1] = r5;
            r5 = make27061(r18);
            r5 = Reflect.apply(r7, r1, [r5, r6]);
            r18[23] = r5;
            r5 = r22.kind;
            r15 = "ready";
            if (!(r5 === r15)) { block = 1137; continue; }
            r5 = r22.notGithub;
            if (r5) { block = 2321; continue; }
          case 1137:
            r5 = r9[13];
            r5 = Reflect.apply(r10, r1, [r5]);
            r5 = r5.menuStyles;
            r19 = Reflect.apply(r5, r1, [r27]);
            r17 = r14[6];
            r7 = r17.jsxs;
            r13 = r14[4];
            r6 = r13.View;
            r5 = {style: null, children: null};
            r23 = r14[8];
            r11 = r23.card;
            r8 = [];
            r8[0] = r11;
            r11 = {backgroundColor: null};
            r16 = r27.cardBg;
            r11.backgroundColor = r16;
            r8[1] = r11;
            r5.style = r8;
            r21 = r17.jsx;
            r11 = r13.View;
            r8 = {style: null, children: null};
            r16 = r23.header;
            r8.style = r16;
            r26 = r17.jsx;
            r16 = r14[5];
            r25 = r16.default;
            r24 = {style: null, children: null};
            r29 = r23.title;
            r28 = [];
            r28[0] = r29;
            r29 = {color: null};
            r31 = r27.text;
            r29.color = r31;
            r28[1] = r29;
            r24.style = r28;
            r28 = "git.pr.title";
            r28 = Reflect.apply(r20, r1, [r28]);
            r24.children = r28;
            r24 = Reflect.apply(r26, r1, [r25, r24]);
            r8.children = r24;
            r11 = Reflect.apply(r21, r1, [r11, r8]);
            r8 = [];
            r8[0] = r11;
            r24 = r22.kind;
            r21 = "loading";
            r11 = null;
            if (!(r24 === r21)) { block = 1372; continue; }
            r24 = r17.jsx;
            r21 = r14[7];
            r14 = {};
            r11 = Reflect.apply(r24, r1, [r21, r14]);
          case 1372:
            r8[1] = r11;
            r21 = r22.kind;
            r14 = "error";
            r11 = null;
            if (!(r21 === r14)) { block = 1614; continue; }
            r24 = r17.jsxs;
            r21 = r13.View;
            r14 = {style: null, children: null};
            r25 = r23.stateBlock;
            r14.style = r25;
            r28 = r17.jsx;
            r26 = r16.default;
            r25 = {style: null, children: null};
            r31 = r23.caption;
            r29 = [];
            r29[0] = r31;
            r31 = {color: null};
            r32 = r27.error;
            r31.color = r32;
            r29[1] = r31;
            r25.style = r29;
            r29 = r22.message;
            r25.children = r29;
            r26 = Reflect.apply(r28, r1, [r26, r25]);
            r25 = [];
            r25[0] = r26;
            r29 = r17.jsx;
            r28 = r13.View;
            r26 = {style: null, children: null};
            r31 = r23.retryRow;
            r26.style = r31;
            r32 = r17.jsx;
            r31 = r9[14];
            r31 = Reflect.apply(r10, r1, [r31]);
            r31 = r31.GitTextAction;
            if (r30) { block = 1556; continue; }
            r30 = "git.action.retry";
            r33 = Reflect.apply(r20, r1, [r30]);
            block = 1565; continue;
          case 1556:
            r30 = "common.retrying";
            r33 = Reflect.apply(r20, r1, [r30]);
          case 1565:
            r30 = {label: null, onPress: null};
            r30.label = r33;
            r33 = make27062(r18);
            r30.onPress = r33;
            r30 = Reflect.apply(r32, r1, [r31, r30]);
            r26.children = r30;
            r26 = Reflect.apply(r29, r1, [r28, r26]);
            r25[1] = r26;
            r14.children = r25;
            r11 = Reflect.apply(r24, r1, [r21, r14]);
          case 1614:
            r8[2] = r11;
            r21 = r22.kind;
            r14 = "unavailable";
            r11 = null;
            if (!(r21 === r14)) { block = 1701; continue; }
            r24 = r17.jsx;
            r21 = r16.default;
            r14 = {style: null, children: null};
            r26 = r23.caption;
            r25 = [];
            r25[0] = r26;
            r26 = {color: null};
            r28 = r27.textMuted;
            r26.color = r28;
            r25[1] = r26;
            r14.style = r25;
            r25 = r22.reason;
            r14.children = r25;
            r11 = Reflect.apply(r24, r1, [r21, r14]);
          case 1701:
            r8[3] = r11;
            r14 = r22.kind;
            r11 = null;
            if (!(r14 === r15)) { block = 1807; continue; }
            r14 = r22.prs;
            r14 = r14.length;
            r0 = 0;
            r11 = null;
            if (!(r14 === r0)) { block = 1807; continue; }
            r24 = r17.jsx;
            r21 = r16.default;
            r14 = {style: null, children: null};
            r26 = r23.caption;
            r25 = [];
            r25[0] = r26;
            r26 = {color: null};
            r27 = r27.textMuted;
            r26.color = r27;
            r25[1] = r26;
            r14.style = r25;
            r25 = "git.pr.empty";
            r25 = Reflect.apply(r20, r1, [r25]);
            r14.children = r25;
            r11 = Reflect.apply(r24, r1, [r21, r14]);
          case 1807:
            r8[4] = r11;
            r14 = r22.kind;
            r11 = null;
            if (!(r14 === r15)) { block = 1900; continue; }
            r14 = r22.prs;
            r14 = r14.length;
            r0 = 0;
            r2 = r14 > r0;
            r11 = null;
            if (!r2) { block = 1900; continue; }
            r21 = r17.jsx;
            r15 = r13.View;
            r14 = {style: null, children: null};
            r23 = r23.body;
            r14.style = r23;
            r24 = r22.prs;
            r23 = r24.map;
            r22 = make27063(r18);
            r22 = Reflect.apply(r23, r24, [r22]);
            r14.children = r22;
            r11 = Reflect.apply(r21, r1, [r15, r14]);
          case 1900:
            r8[5] = r11;
            r11 = r17.jsxs;
            r9 = r9[13];
            r9 = Reflect.apply(r10, r1, [r9]);
            r10 = r9.BottomMenuModal;
            r9 = {visible: null, title: null, onCancel: null, children: null};
            r2 = r12 !== r3;
            r9.visible = r2;
            r12 = "git.pr.mergeTitle";
            r12 = Reflect.apply(r20, r1, [r12]);
            r9.title = r12;
            r12 = make27064(r18);
            r9.onCancel = r12;
            r15 = r17.jsx;
            r14 = r13.Pressable;
            r12 = {style: null, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
            r21 = r19.item;
            r12.style = r21;
            r24 = "git.pr.mergeMethodSquash";
            r21 = Reflect.apply(r20, r1, [r24]);
            r12.accessibilityLabel = r21;
            r21 = make27065(r18);
            r12.onPress = r21;
            r23 = r17.jsx;
            r22 = r16.default;
            r21 = {style: null, children: null};
            r25 = r19.itemText;
            r21.style = r25;
            r24 = Reflect.apply(r20, r1, [r24]);
            r21.children = r24;
            r21 = Reflect.apply(r23, r1, [r22, r21]);
            r12.children = r21;
            r14 = Reflect.apply(r15, r1, [r14, r12]);
            r12 = [];
            r12[0] = r14;
            r21 = r17.jsx;
            r15 = r13.Pressable;
            r14 = {style: null, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
            r22 = r19.item;
            r14.style = r22;
            r25 = "git.pr.mergeMethodMerge";
            r22 = Reflect.apply(r20, r1, [r25]);
            r14.accessibilityLabel = r22;
            r22 = make27066(r18);
            r14.onPress = r22;
            r24 = r17.jsx;
            r23 = r16.default;
            r22 = {style: null, children: null};
            r26 = r19.itemText;
            r22.style = r26;
            r25 = Reflect.apply(r20, r1, [r25]);
            r22.children = r25;
            r22 = Reflect.apply(r24, r1, [r23, r22]);
            r14.children = r22;
            r14 = Reflect.apply(r21, r1, [r15, r14]);
            r12[1] = r14;
            r15 = r17.jsx;
            r14 = r13.Pressable;
            r13 = {style: null, onPress: null, children: null};
            r22 = r19.item;
            r21 = [];
            r21[0] = r22;
            r22 = r19.cancel;
            r21[1] = r22;
            r13.style = r21;
            r18 = make27067(r18);
            r13.onPress = r18;
            r18 = r17.jsx;
            r17 = r16.default;
            r16 = {style: null, children: null};
            r19 = r19.cancelText;
            r16.style = r19;
            r19 = "common.cancel";
            r19 = Reflect.apply(r20, r1, [r19]);
            r16.children = r19;
            r16 = Reflect.apply(r18, r1, [r17, r16]);
            r13.children = r16;
            r13 = Reflect.apply(r15, r1, [r14, r13]);
            r12[2] = r13;
            r9.children = r12;
            r9 = Reflect.apply(r11, r1, [r10, r9]);
            r8[6] = r9;
            r5.children = r8;
            r5 = Reflect.apply(r7, r1, [r6, r5]);
            return r5;
          case 2321:
            return r3;
        }
      }
    }, env);
  }

  // F16521 · PrSkeleton
  function make16521(env) {
    return H.capture(function PrSkeleton() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = env;
            r3 = r10[0];
            r2 = r10[1];
            r4 = r2[15];
            r1 = void 0;
            r4 = Reflect.apply(r3, r1, [r4]);
            r4 = r4.c;
            r0 = 10;
            r4 = Reflect.apply(r4, r1, [r0]);
            r2 = r2[7];
            r2 = Reflect.apply(r3, r1, [r2]);
            r2 = r2.useTheme;
            r2 = Reflect.apply(r2, r1, []);
            r3 = r2.colors;
            r5 = r4[0];
            r2 = r3.border;
            if (!(r5 === r2)) { block = 77; continue; }
            r7 = r4[1];
            block = 179; continue;
          case 77:
            r2 = r10[6];
            r6 = r2.jsx;
            r2 = r10[4];
            r5 = r2.View;
            r2 = {style: null};
            r9 = r10[8];
            r11 = r9.skeletonLine;
            r8 = [];
            r8[0] = r11;
            r9 = r9.skeletonLineMedium;
            r8[1] = r9;
            r9 = {backgroundColor: null};
            r11 = r3.border;
            r9.backgroundColor = r11;
            r8[2] = r9;
            r2.style = r8;
            r2 = Reflect.apply(r6, r1, [r5, r2]);
            r5 = r3.border;
            r0 = 0;
            r4[r0] = r5;
            r0 = 1;
            r4[r0] = r2;
            r7 = r2;
          case 179:
            r5 = r4[2];
            r2 = r3.border;
            if (!(r5 === r2)) { block = 198; continue; }
            r6 = r4[3];
            block = 301; continue;
          case 198:
            r2 = r10[6];
            r8 = r2.jsx;
            r2 = r10[4];
            r5 = r2.View;
            r2 = {style: null};
            r11 = r10[8];
            r12 = r11.skeletonLine;
            r9 = [];
            r9[0] = r12;
            r11 = r11.skeletonLineFull;
            r9[1] = r11;
            r11 = {backgroundColor: null};
            r12 = r3.border;
            r11.backgroundColor = r12;
            r9[2] = r11;
            r2.style = r9;
            r2 = Reflect.apply(r8, r1, [r5, r2]);
            r5 = r3.border;
            r0 = 2;
            r4[r0] = r5;
            r0 = 3;
            r4[r0] = r2;
            r6 = r2;
          case 301:
            r5 = r4[4];
            r2 = r3.border;
            if (!(r5 === r2)) { block = 320; continue; }
            r5 = r4[5];
            block = 423; continue;
          case 320:
            r2 = r10[6];
            r9 = r2.jsx;
            r2 = r10[4];
            r8 = r2.View;
            r2 = {style: null};
            r12 = r10[8];
            r13 = r12.skeletonLine;
            r11 = [];
            r11[0] = r13;
            r12 = r12.skeletonLineHalf;
            r11[1] = r12;
            r12 = {backgroundColor: null};
            r13 = r3.border;
            r12.backgroundColor = r13;
            r11[2] = r12;
            r2.style = r11;
            r2 = Reflect.apply(r9, r1, [r8, r2]);
            r3 = r3.border;
            r0 = 4;
            r4[r0] = r3;
            r0 = 5;
            r4[r0] = r2;
            r5 = r2;
          case 423:
            r2 = r4[6];
            if (!(r2 === r7)) { block = 453; continue; }
            r2 = r4[7];
            if (!(r2 === r6)) { block = 453; continue; }
            r2 = r4[8];
            if (!(r2 === r5)) { block = 453; continue; }
            r2 = r4[9];
            block = 547; continue;
          case 453:
            r3 = r10[6];
            r9 = r3.jsxs;
            r3 = r10[4];
            r8 = r3.View;
            r3 = {style: null, children: null};
            r10 = r10[8];
            r10 = r10.body;
            r3.style = r10;
            r10 = [];
            r10[0] = r7;
            r10[1] = r6;
            r10[2] = r5;
            r3.children = r10;
            r3 = Reflect.apply(r9, r1, [r8, r3]);
            r0 = 6;
            r4[r0] = r7;
            r0 = 7;
            r4[r0] = r6;
            r0 = 8;
            r4[r0] = r5;
            r0 = 9;
            r4[r0] = r3;
            r2 = r3;
          case 547:
            return r2;
        }
      }
    }, env);
  }

  // F27058
  function make27058(env) {
    return H.capture(function fn27058() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r0 = {workspaceId: null};
      r1 = env;
      r3 = r1[0];
      r1 = r3.workspaceId;
      r0.workspaceId = r1;
      r1 = r3.repo;
      if (!(r1)) {
        r1 = {};
      } else {
        r2 = {repo: null};
        r3 = r3.repo;
        r2.repo = r3;
        r1 = r2;
      }
      r5 = r0;
      r4 = r1;
      r1 = H.spread(r5, r4);
      return r0;
    }, env);
  }

  // F27059
  function make27059(env) {
    return H.capture(function fn27059() {
      const value = env[17];
      const value2 = env[18];
      const get_current = value2.current;
      value(get_current);
      value2.current = false;
      return void 0;
    }, env);
  }

  // F27060
  function make27060(env) {
    return H.capture(function fn27060(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r3 = arg1;
            r5 = r2[8];
            r4 = r3.number;
            if (r5 === r4) { block = 84; continue; }
            r5 = r2[9];
            r4 = r3.number;
            r0 = void 0;
            r4 = Reflect.apply(r5, r0, [r4]);
            r5 = r2[10];
            r4 = r3.number;
            r4 = r5[r4];
            if (!r4) { block = 67; continue; }
            r5 = r4.kind;
            r4 = "error";
            if (!(r5 === r4)) { block = 82; continue; }
          case 67:
            r4 = r2[19];
            r3 = r3.number;
            r3 = Reflect.apply(r4, r0, [r3]);
          case 82:
            return r0;
          case 84:
            r2 = r2[9];
            r1 = null;
            r0 = void 0;
            r2 = Reflect.apply(r2, r0, [r1]);
            return r0;
        }
      }
    }, env);
  }

  // F27061
  function make27061(env) {
    return H.capture(function fn27061(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r4 = r2[14];
      r3 = r2[15];
      r1 = null;
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, [r1]);
      if (r4) {
        r3 = arg1;
        r2 = r2[22];
        r2 = Reflect.apply(r2, r0, [r4, r3]);
      }
      return r0;
    }, env);
  }

  // F27062 · onPress
  function make27062(env) {
    return H.capture(function onPress() {
      const value = env[16];
      const value2 = make34048(env);
      value(value2);
      return void 0;
    }, env);
  }

  // F27063
  function make27063(env) {
    return H.capture(function fn27063(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r20 = env;
            r29 = H.scope(env);
            r5 = arg1;
            r29[0] = r5;
            r10 = r20[8];
            r6 = r5.number;
            r8 = r20[10];
            r7 = r5.number;
            r22 = r8[r7];
            r19 = r20[12];
            r18 = r5.number;
            r7 = r5.state;
            r38 = "merged";
            if (r7 === r38) { block = 115; continue; }
            r8 = r5.state;
            r7 = "closed";
            if (r8 === r7) { block = 95; continue; }
            r8 = r20[4];
            r7 = "git.pr.state.open";
            r1 = void 0;
            r36 = Reflect.apply(r8, r1, [r7]);
            r24 = r8;
            block = 113; continue;
          case 95:
            r8 = r20[4];
            r7 = "git.pr.state.closed";
            r1 = void 0;
            r36 = Reflect.apply(r8, r1, [r7]);
            r24 = r8;
          case 113:
            block = 133; continue;
          case 115:
            r8 = r20[4];
            r7 = "git.pr.state.merged";
            r1 = void 0;
            r36 = Reflect.apply(r8, r1, [r7]);
            r24 = r8;
          case 133:
            r9 = arg2;
            r25 = env.p;
            r21 = r25[6];
            r8 = r21.jsxs;
            r11 = r25[4];
            r7 = r11.View;
            r0 = 0;
            r1 = r9 > r0;
            r9 = null;
            if (!r1) { block = 212; continue; }
            r12 = r25[8];
            r13 = r12.rowDivider;
            r12 = [];
            r12[0] = r13;
            r13 = {borderTopColor: null};
            r14 = r20[3];
            r14 = r14.border;
            r13.borderTopColor = r14;
            r12[1] = r13;
            r9 = r12;
          case 212:
            r4 = r10 === r6;
            r6 = {style: null, children: null};
            r6.style = r9;
            r12 = r21.jsxs;
            r10 = r11.Pressable;
            r9 = {accessibilityRole: "button", accessibilityState: null, accessibilityLabel: null, onPress: null, style: null, children: null};
            r13 = {expanded: null};
            r13.expanded = r4;
            r9.accessibilityState = r13;
            r15 = r5.number;
            r14 = r5.title;
            r27 = globalThis;
            r13 = H.globalValue("HermesInternal");
            r13 = r13.concat;
            r35 = " ";
            r34 = "#";
            r13 = Reflect.apply(r13, r34, [r15, r35, r14]);
            r9.accessibilityLabel = r13;
            r13 = make34049(r29);
            r9.onPress = r13;
            r13 = make34050(r20);
            r9.style = r13;
            r15 = r21.jsxs;
            r14 = r11.View;
            r13 = {style: null, children: null};
            r23 = r25[8];
            r16 = r23.rowHeader;
            r13.style = r16;
            r30 = r21.jsx;
            r16 = r25[5];
            r28 = r16.default;
            r17 = {style: null, numberOfLines: 2, children: null};
            r26 = r23.rowTitle;
            r31 = [];
            r31[0] = r26;
            r32 = {color: null};
            r26 = r20[3];
            r33 = r26.text;
            r32.color = r33;
            r31[1] = r32;
            r17.style = r31;
            r33 = r5.number;
            r32 = r5.title;
            r31 = H.globalValue("HermesInternal");
            r31 = r31.concat;
            r31 = Reflect.apply(r31, r34, [r33, r35, r32]);
            r17.children = r31;
            r1 = void 0;
            r28 = Reflect.apply(r30, r1, [r28, r17]);
            r17 = [];
            r17[0] = r28;
            r32 = r21.jsx;
            r31 = r11.View;
            r30 = {style: null, children: null};
            r33 = r23.stateBadge;
            r28 = [];
            r28[0] = r33;
            r33 = {backgroundColor: null};
            r34 = r26.innerBlockBg;
            r33.backgroundColor = r34;
            r28[1] = r33;
            r30.style = r28;
            r35 = r21.jsx;
            r34 = r16.default;
            r28 = r23.stateText;
            r37 = [];
            r37[0] = r28;
            r33 = r5.state;
            r28 = "open";
            if (r33 === r28) { block = 576; continue; }
            if (r33 === r38) { block = 569; continue; }
            r39 = r26.textMuted;
            block = 582; continue;
          case 569:
            r39 = r26.accent;
            block = 582; continue;
          case 576:
            r39 = r26.success;
          case 582:
            r33 = {style: null, children: null};
            r38 = {color: null};
            r38.color = r39;
            r37[1] = r38;
            r33.style = r37;
            r33.children = r36;
            r33 = Reflect.apply(r35, r1, [r34, r33]);
            r30.children = r33;
            r30 = Reflect.apply(r32, r1, [r31, r30]);
            r17[1] = r30;
            r13.children = r17;
            r14 = Reflect.apply(r15, r1, [r14, r13]);
            r13 = [];
            r13[0] = r14;
            r17 = r21.jsx;
            r15 = r16.default;
            r14 = {style: null, numberOfLines: 1, ellipsizeMode: "middle", children: null};
            r31 = r23.branchLine;
            r30 = [];
            r30[0] = r31;
            r31 = {color: null};
            r32 = r26.textMuted;
            r31.color = r32;
            r30[1] = r31;
            r14.style = r30;
            r33 = r5.headBranch;
            r32 = r5.baseBranch;
            r27 = H.globalValue("HermesInternal");
            r31 = r27.concat;
            r30 = " → ";
            r27 = "";
            r27 = Reflect.apply(r31, r27, [r33, r30, r32]);
            r14.children = r27;
            r14 = Reflect.apply(r17, r1, [r15, r14]);
            r13[1] = r14;
            r17 = r21.jsxs;
            r15 = r11.View;
            r14 = {style: null, children: null};
            r27 = r23.metaRow;
            r14.style = r27;
            r27 = r5.draft;
            r30 = null;
            if (!r27) { block = 871; continue; }
            r32 = r21.jsx;
            r31 = r16.default;
            r27 = {style: null, children: null};
            r34 = r23.metaText;
            r33 = [];
            r33[0] = r34;
            r34 = {color: null};
            r35 = r26.warn;
            r34.color = r35;
            r33[1] = r34;
            r27.style = r33;
            r33 = "git.pr.draft";
            r33 = Reflect.apply(r24, r1, [r33]);
            r27.children = r33;
            r30 = Reflect.apply(r32, r1, [r31, r27]);
          case 871:
            r27 = [];
            r27[0] = r30;
            r30 = r5.checks;
            r30 = r30.total;
            r3 = r30 > r0;
            r30 = null;
            if (!r3) { block = 1133; continue; }
            r33 = r21.jsx;
            r32 = r16.default;
            r31 = r23.metaText;
            r34 = [];
            r34[0] = r31;
            r31 = r5.checks;
            r37 = r31.status;
            r31 = "success";
            r36 = "passing";
            r35 = r31;
            if (r37 === r36) { block = 982; continue; }
            r36 = r5.checks;
            r38 = r36.status;
            r36 = "pending";
            r37 = "failing";
            if (!(r38 === r37)) { block = 979; continue; }
            r36 = "failure";
          case 979:
            r35 = r36;
          case 982:
            if (r35 === r31) { block = 1026; continue; }
            r31 = "failure";
            if (r35 === r31) { block = 1019; continue; }
            r31 = "cancelled";
            if (r35 === r31) { block = 1019; continue; }
            r31 = "timed_out";
            if (r35 === r31) { block = 1019; continue; }
            r36 = r26.textMuted;
            block = 1032; continue;
          case 1019:
            r36 = r26.error;
            block = 1032; continue;
          case 1026:
            r36 = r26.success;
          case 1032:
            r31 = {style: null, children: null};
            r35 = {color: null};
            r35.color = r36;
            r34[1] = r35;
            r31.style = r34;
            r35 = {passing: null, failing: null, pending: null};
            r34 = r5.checks;
            r34 = r34.passing;
            r35.passing = r34;
            r34 = r5.checks;
            r34 = r34.failing;
            r35.failing = r34;
            r34 = r5.checks;
            r34 = r34.pending;
            r35.pending = r34;
            r34 = "git.pr.checksSummary";
            r34 = Reflect.apply(r24, r1, [r34, r35]);
            r31.children = r34;
            r30 = Reflect.apply(r33, r1, [r32, r31]);
          case 1133:
            r27[1] = r30;
            r14.children = r27;
            r14 = Reflect.apply(r17, r1, [r15, r14]);
            r13[2] = r14;
            r9.children = r13;
            r10 = Reflect.apply(r12, r1, [r10, r9]);
            r9 = [];
            r9[0] = r10;
            r10 = r5.draft;
            if (r10) { block = 1192; continue; }
            r12 = r5.state;
            r10 = null;
            if (!(r12 === r28)) { block = 1557; continue; }
          case 1192:
            r14 = r21.jsxs;
            r13 = r11.View;
            r12 = {style: null, children: null};
            r15 = r23.actionsRow;
            r12.style = r15;
            r15 = r5.draft;
            r17 = null;
            if (!r15) { block = 1291; continue; }
            r30 = r21.jsx;
            r27 = r25[0];
            r15 = r25[1];
            r15 = r15[14];
            r15 = Reflect.apply(r27, r1, [r15]);
            r27 = r15.GitTextAction;
            r15 = {label: null, onPress: null};
            r31 = "git.pr.markReady";
            r31 = Reflect.apply(r24, r1, [r31]);
            r15.label = r31;
            r31 = make34051(r29);
            r15.onPress = r31;
            r17 = Reflect.apply(r30, r1, [r27, r15]);
          case 1291:
            r15 = [];
            r15[0] = r17;
            r27 = r5.state;
            r17 = null;
            if (!(r27 === r28)) { block = 1372; continue; }
            r30 = r21.jsx;
            r28 = r25[0];
            r27 = r25[1];
            r27 = r27[14];
            r27 = Reflect.apply(r28, r1, [r27]);
            r28 = r27.GitTextAction;
            r27 = {label: null, onPress: null};
            r31 = "git.pr.merge";
            r31 = Reflect.apply(r24, r1, [r31]);
            r27.label = r31;
            r31 = make34052(r29);
            r27.onPress = r31;
            r17 = Reflect.apply(r30, r1, [r28, r27]);
          case 1372:
            r15[1] = r17;
            r27 = r20[2];
            r17 = null;
            if (!r27) { block = 1461; continue; }
            r27 = r20[0];
            r27 = r27.sessionId;
            r17 = null;
            if (!r27) { block = 1461; continue; }
            r28 = r21.jsx;
            r27 = r25[0];
            r25 = r25[1];
            r25 = r25[14];
            r25 = Reflect.apply(r27, r1, [r25]);
            r27 = r25.GitTextAction;
            r25 = {label: null, onPress: null};
            r30 = "git.forge.review";
            r30 = Reflect.apply(r24, r1, [r30]);
            r25.label = r30;
            r29 = make34053(r29);
            r25.onPress = r29;
            r17 = Reflect.apply(r28, r1, [r27, r25]);
          case 1461:
            r15[2] = r17;
            r17 = null;
            if (!(r19 === r18)) { block = 1543; continue; }
            r25 = r21.jsx;
            r19 = r16.default;
            r18 = {style: null, children: null};
            r28 = r23.metaText;
            r27 = [];
            r27[0] = r28;
            r28 = {color: null};
            r29 = r26.textMuted;
            r28.color = r29;
            r27[1] = r28;
            r18.style = r27;
            r27 = "git.pr.working";
            r27 = Reflect.apply(r24, r1, [r27]);
            r18.children = r27;
            r17 = Reflect.apply(r25, r1, [r19, r18]);
          case 1543:
            r15[3] = r17;
            r12.children = r15;
            r10 = Reflect.apply(r14, r1, [r13, r12]);
          case 1557:
            r9[1] = r10;
            r10 = null;
            if (!r4) { block = 2244; continue; }
            r13 = r21.jsxs;
            r12 = r11.View;
            r11 = {style: null, children: null};
            r14 = r23.detail;
            r11.style = r14;
            if (!r22) { block = 1612; continue; }
            r17 = r22.kind;
            r14 = "loading";
            r15 = null;
            if (!(r17 === r14)) { block = 1684; continue; }
          case 1612:
            r18 = r21.jsx;
            r17 = r16.default;
            r14 = {style: null, children: null};
            r25 = r23.caption;
            r19 = [];
            r19[0] = r25;
            r25 = {color: null};
            r27 = r26.textMuted;
            r25.color = r27;
            r19[1] = r25;
            r14.style = r19;
            r19 = "git.pr.loadingDetail";
            r19 = Reflect.apply(r24, r1, [r19]);
            r14.children = r19;
            r15 = Reflect.apply(r18, r1, [r17, r14]);
          case 1684:
            r14 = [];
            r14[0] = r15;
            r15 = null;
            if (!r22) { block = 1780; continue; }
            r18 = r22.kind;
            r17 = "error";
            r15 = null;
            if (!(r18 === r17)) { block = 1780; continue; }
            r19 = r21.jsx;
            r18 = r16.default;
            r17 = {style: null, children: null};
            r27 = r23.caption;
            r25 = [];
            r25[0] = r27;
            r27 = {color: null};
            r28 = r26.error;
            r27.color = r28;
            r25[1] = r27;
            r17.style = r25;
            r25 = r22.message;
            r17.children = r25;
            r15 = Reflect.apply(r19, r1, [r18, r17]);
          case 1780:
            r14[1] = r15;
            r15 = null;
            if (!r22) { block = 2230; continue; }
            r18 = r22.kind;
            r17 = "ready";
            r15 = null;
            if (!(r18 === r17)) { block = 2230; continue; }
            r18 = r21.jsxs;
            r17 = r21.Fragment;
            r27 = r21.jsx;
            r25 = r16.default;
            r19 = {style: null, children: null};
            r29 = r23.sectionLabel;
            r28 = [];
            r28[0] = r29;
            r29 = {color: null};
            r30 = r26.textSecondary;
            r29.color = r30;
            r28[1] = r29;
            r19.style = r28;
            r28 = "git.pr.checksTitle";
            r28 = Reflect.apply(r24, r1, [r28]);
            r19.children = r28;
            r25 = Reflect.apply(r27, r1, [r25, r19]);
            r19 = [];
            r19[0] = r25;
            r25 = r22.checks;
            r25 = r25.length;
            if (r25 === r0) { block = 1938; continue; }
            r28 = r22.checks;
            r27 = r28.map;
            r25 = make34054(r20);
            r25 = Reflect.apply(r27, r28, [r25]);
            block = 2010; continue;
          case 1938:
            r29 = r21.jsx;
            r28 = r16.default;
            r27 = {style: null, children: null};
            r31 = r23.caption;
            r30 = [];
            r30[0] = r31;
            r31 = {color: null};
            r32 = r26.textMuted;
            r31.color = r32;
            r30[1] = r31;
            r27.style = r30;
            r30 = "git.pr.noChecks";
            r30 = Reflect.apply(r24, r1, [r30]);
            r27.children = r30;
            r25 = Reflect.apply(r29, r1, [r28, r27]);
          case 2010:
            r19[1] = r25;
            r28 = r21.jsx;
            r27 = r16.default;
            r25 = {style: null, children: null};
            r30 = r23.sectionLabel;
            r29 = [];
            r29[0] = r30;
            r30 = r23.sectionLabelSpaced;
            r29[1] = r30;
            r30 = {color: null};
            r31 = r26.textSecondary;
            r30.color = r31;
            r29[2] = r30;
            r25.style = r29;
            r29 = "git.pr.commentsTitle";
            r29 = Reflect.apply(r24, r1, [r29]);
            r25.children = r29;
            r25 = Reflect.apply(r28, r1, [r27, r25]);
            r19[2] = r25;
            r25 = r22.comments;
            r25 = r25.length;
            if (r25 === r0) { block = 2138; continue; }
            r25 = r22.comments;
            r22 = r25.map;
            r20 = make34055(r20);
            r20 = Reflect.apply(r22, r25, [r20]);
            block = 2210; continue;
          case 2138:
            r22 = r21.jsx;
            r21 = r16.default;
            r16 = {style: null, children: null};
            r25 = r23.caption;
            r23 = [];
            r23[0] = r25;
            r25 = {color: null};
            r26 = r26.textMuted;
            r25.color = r26;
            r23[1] = r25;
            r16.style = r23;
            r23 = "git.pr.noComments";
            r23 = Reflect.apply(r24, r1, [r23]);
            r16.children = r23;
            r20 = Reflect.apply(r22, r1, [r21, r16]);
          case 2210:
            r16 = {children: null};
            r19[3] = r20;
            r16.children = r19;
            r15 = Reflect.apply(r18, r1, [r17, r16]);
          case 2230:
            r14[2] = r15;
            r11.children = r14;
            r10 = Reflect.apply(r13, r1, [r12, r11]);
          case 2244:
            r9[2] = r10;
            r6.children = r9;
            r5 = r5.number;
            r5 = Reflect.apply(r8, r1, [r7, r6, r5]);
            return r5;
        }
      }
    }, env);
  }

  // F27064 · onCancel
  function make27064(env) {
    return H.capture(function onCancel() {
      const value = env[15];
      return value(null);
    }, env);
  }

  // F27065 · onPress
  function make27065(env) {
    return H.capture(function onPress() {
      const value = env[23];
      return value("squash");
    }, env);
  }

  // F27066 · onPress
  function make27066(env) {
    return H.capture(function onPress() {
      const value = env[23];
      return value("merge");
    }, env);
  }

  // F27067 · onPress
  function make27067(env) {
    return H.capture(function onPress() {
      const value = env[15];
      return value(null);
    }, env);
  }

  // F34040
  function make34040(env) {
    return H.capture(function fn34040(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make37396(scope));
    }, env);
  }

  // F34041
  function make34041(env) {
    return H.capture(function fn34041(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F34042
  function make34042(env) {
    return H.capture(function fn34042(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      return H.generator(make37397(scope));
    }, env);
  }

  // F34043
  function make34043(env) {
    return H.capture(function fn34043(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F34044
  function make34044(env) {
    return H.capture(function fn34044(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make37398(scope));
    }, env);
  }

  // F34045
  function make34045(env) {
    return H.capture(function fn34045(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F34046
  function make34046(env) {
    return H.capture(function fn34046(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make37399(scope));
    }, env);
  }

  // F34047
  function make34047(env) {
    return H.capture(function fn34047(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F34048
  function make34048(env) {
    return H.capture(function fn34048() {
      const value = env[17];
      return value(true);
    }, env);
  }

  // F34049 · onPress
  function make34049(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[20];
      const value2 = env[0];
      return value(value2);
    }, env);
  }

  // F34050 · style
  function make34050(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p;
      r0 = r0[8];
      r2 = r0.row;
      r0 = [];
      r0[0] = r2;
      if (r1) {
        r3 = env;
        r2 = {backgroundColor: null};
        r3 = r3[3];
        r3 = r3.surface;
        r2.backgroundColor = r3;
        r1 = r2;
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F34051 · onPress
  function make34051(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[21];
      const value2 = env[0];
      value(value2);
      return void 0;
    }, env);
  }

  // F34052 · onPress
  function make34052(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[15];
      const value2 = env[0];
      return value(value2);
    }, env);
  }

  // F34053 · onPress
  function make34053(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[2];
      const value2 = env[0];
      return value(value2);
    }, env);
  }

  // F34054
  function make34054(env) {
    return H.capture(function fn34054(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = arg1;
            r6 = env.p;
            r7 = r6[6];
            r4 = r7.jsxs;
            r5 = r6[4];
            r3 = r5.View;
            r2 = {style: null, children: null};
            r9 = r6[8];
            r8 = r9.checkRow;
            r2.style = r8;
            r10 = r7.jsx;
            r8 = r5.View;
            r5 = r9.dot;
            r12 = [];
            r12[0] = r5;
            r13 = r1.conclusion;
            r5 = env;
            r11 = r5[3];
            r5 = "success";
            if (r13 === r5) { block = 129; continue; }
            r5 = "failure";
            if (r13 === r5) { block = 122; continue; }
            r5 = "cancelled";
            if (r13 === r5) { block = 122; continue; }
            r5 = "timed_out";
            if (r13 === r5) { block = 122; continue; }
            r14 = r11.textMuted;
            block = 135; continue;
          case 122:
            r14 = r11.error;
            block = 135; continue;
          case 129:
            r14 = r11.success;
          case 135:
            r5 = {style: null};
            r13 = {backgroundColor: null};
            r13.backgroundColor = r14;
            r12[1] = r13;
            r5.style = r12;
            r0 = void 0;
            r8 = Reflect.apply(r10, r0, [r8, r5]);
            r5 = [];
            r5[0] = r8;
            r8 = r7.jsx;
            r6 = r6[5];
            r7 = r6.default;
            r6 = {style: null, numberOfLines: 1, children: null};
            r10 = r9.checkName;
            r9 = [];
            r9[0] = r10;
            r10 = {color: null};
            r11 = r11.text;
            r10.color = r11;
            r9[1] = r10;
            r6.style = r9;
            r9 = r1.name;
            r6.children = r9;
            r6 = Reflect.apply(r8, r0, [r7, r6]);
            r5[1] = r6;
            r2.children = r5;
            r8 = r1.name;
            r7 = r1.detailsUrl;
            if (r7) { block = 279; continue; }
            r7 = "";
          case 279:
            r1 = globalThis;
            r1 = H.globalValue("HermesInternal");
            r6 = r1.concat;
            r5 = ":";
            r1 = "";
            r1 = Reflect.apply(r6, r1, [r8, r5, r7]);
            r1 = Reflect.apply(r4, r0, [r3, r2, r1]);
            return r1;
        }
      }
    }, env);
  }

  // F34055
  function make34055(env) {
    return H.capture(function fn34055(arg1, arg2) {
      const get_p = env.p;
      const value = get_p[6];
      const get_jsxs = value.jsxs;
      const value2 = get_p[4];
      const get_View = value2.View;
      const value3 = {style: null, children: null};
      const value4 = get_p[8];
      const get_commentRow = value4.commentRow;
      value3.style = get_commentRow;
      const get_jsx = value.jsx;
      const value5 = get_p[5];
      const get_default = value5.default;
      const value6 = {style: null, numberOfLines: 1, children: null};
      const get_commentAuthor = value4.commentAuthor;
      const value7 = [];
      value7[0] = get_commentAuthor;
      const value8 = {color: null};
      const value9 = env[3];
      const get_textSecondary = value9.textSecondary;
      value8.color = get_textSecondary;
      value7[1] = value8;
      value6.style = value7;
      const get_author = arg1.author;
      value6.children = get_author;
      const value10 = get_jsx(get_default, value6);
      const value11 = [];
      value11[0] = value10;
      const get_jsx2 = value.jsx;
      const get_default2 = value5.default;
      const value12 = {style: null, numberOfLines: 6, children: null};
      const get_commentBody = value4.commentBody;
      const value13 = [];
      value13[0] = get_commentBody;
      const value14 = {color: null};
      const get_text = value9.text;
      value14.color = get_text;
      value13[1] = value14;
      value12.style = value13;
      const get_body = arg1.body;
      value12.children = get_body;
      const value15 = get_jsx2(get_default2, value12);
      value11[1] = value15;
      value3.children = value11;
      const get_url = arg1.url;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value16 = Reflect.apply(get_concat, "", [get_url, ":", arg2]);
      return get_jsxs(get_View, value3, value16);
    }, env);
  }

  // F37396 · ?anon_0_
  function make37396(env) {
    return H.capture(function fn37396(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 582; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 545; continue; }
              handler = 534;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 359; continue; }
              r5 = 1;
              if (r3 === r5) { block = 350; continue; }
              if (r3 === r4) { block = 331; continue; }
              r5 = r1[1];
              r5[0] = r0;
              r5 = r5[0];
              r7 = r5.kind;
              r5 = "ready";
              if (r7 === r5) { block = 255; continue; }
              r5 = r1[1];
              r5 = r5[0];
              r7 = r5.kind;
              r5 = "unavailable";
              if (r7 === r5) { block = 190; continue; }
              r5 = r1[1];
              r7 = r1[2];
              r7 = r7.p;
              r8 = r7[7];
              r7 = {kind: "error", message: null};
              r5 = r5[0];
              r5 = r5.message;
              r7.message = r5;
              r5 = void 0;
              r5 = Reflect.apply(r8, r5, [r7]);
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: false, done: true};
              return r5;
            case 190:
              handler = 534;
              r5 = r1[1];
              r7 = r1[2];
              r7 = r7.p;
              r8 = r7[7];
              r7 = {kind: "unavailable", reason: null};
              r5 = r5[0];
              r5 = r5.reason;
              r7.reason = r5;
              r5 = void 0;
              r5 = Reflect.apply(r8, r5, [r7]);
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: false, done: true};
              return r5;
            case 255:
              handler = 534;
              r5 = r1[1];
              r7 = r1[2];
              r7 = r7.p;
              r8 = r7[7];
              r7 = {kind: "ready", prs: null, notGithub: null};
              r9 = r5[0];
              r9 = r9.prs;
              r7.prs = r9;
              r5 = r5[0];
              r5 = r5.notGithub;
              r7.notGithub = r5;
              r5 = void 0;
              r5 = Reflect.apply(r8, r5, [r7]);
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: true, done: true};
              return r5;
            case 331:
              handler = 534;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 350:
              handler = 534;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 359:
              handler = 534;
              r5 = 1;
              if (r3 === r5) { block = 525; continue; }
              if (r3 === r4) { block = 506; continue; }
              r7 = env.p;
              r1[2] = r7;
              r9 = H.scope(null);
              r1[1] = r9;
              r8 = r1[0];
              r11 = void 0;
              r9[0] = r11;
              if (!r8) { block = 429; continue; }
              r8 = r7.p;
              r9 = r8[7];
              r8 = {kind: "loading"};
              r8 = Reflect.apply(r9, r11, [r8]);
            case 429:
              handler = 534;
              r8 = r7.p.p;
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[11];
              r8 = Reflect.apply(r9, r11, [r8]);
              r10 = r8.loadPullRequests;
              r7 = r7.p;
              r9 = r7[1];
              r8 = r7[6];
              r7 = r7[4];
              r7 = Reflect.apply(r10, r11, [r9, r8, r7]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 506:
              handler = 534;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 525:
              handler = 534;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 534:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 545:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 580; continue; }
              if (r3 === r4) { block = 568; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 568:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 580:
              handler = -1;
              throw r0;
            case 582:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r14 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r14);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37397 · ?anon_0_
  function make37397(env) {
    return H.capture(function fn37397(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[8];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 651; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r14 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = env.p;
              r11 = r12.p;
              r10 = void 0;
              r9 = globalThis;
              r8 = r12.p.p;
              if (r14 === r7) { block = 617; continue; }
            case 59:
              handler = 582;
              r2 = r4;
              r1[8] = r4;
              r14 = r1[7];
              if (r13 === r14) { block = 335; continue; }
              if (r5 === r14) { block = 275; continue; }
              if (r3 === r5) { block = 266; continue; }
              if (r3 === r4) { block = 243; continue; }
              r1[1] = r0;
              r14 = r0;
              r16 = H.begin(r14);
              r1[1] = r14;
              r1[2] = r10;
              r15 = r16;
              step = H.next(r15); if (step) { r14 = step.value; } else { r15 = r14 = void 0; };
              r18 = r15;
              r15 = r18 === r10;
              if (r15) { block = 137; continue; }
              r1[2] = r14;
            case 137:
              handler = 582;
              r16 = r1[3];
              r14 = r1[2];
              r16[1] = r14;
              r1[2] = r10;
              r14 = r18;
              if (r15) { block = 193; continue; }
              r17 = r1[1];
              r16 = r18;
              step = H.next(r16); if (step) { r18 = step.value; } else { r16 = r18 = void 0; };
              r17 = r16 === r10;
              r15 = r17;
              r14 = r16;
              if (r17) { block = 193; continue; }
              r1[2] = r18;
              r15 = r17;
              r14 = r16;
            case 193:
              handler = 582;
              r17 = r1[3];
              r16 = r1[2];
              r17[2] = r16;
              if (r15) { block = 211; continue; }
              H.close(r14, false);
            case 211:
              handler = 582;
              r14 = r1[3];
              r15 = r1[4];
              r15 = r15.p;
              r15 = r15[11];
              r14 = make38554(r14);
              r14 = Reflect.apply(r15, r10, [r14]);
              r1[6] = r13;
              block = 316; continue;
            case 243:
              handler = 582;
              r1[6] = r13;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 266:
              handler = 582;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 275:
              handler = 582;
              r14 = r1[3];
              r15 = r1[4];
              r16 = r1[5];
              r6 = r16;
              r1[6] = r13;
              r14[3] = r16;
              r15 = r15.p;
              r15 = r15[11];
              r14 = make38555(r14);
              r14 = Reflect.apply(r15, r10, [r14]);
            case 316:
              handler = 582;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 335:
              handler = 582;
              if (r3 === r5) { block = 573; continue; }
              if (r3 === r4) { block = 554; continue; }
              r1[4] = r12;
              r14 = H.scope(r11);
              r1[3] = r14;
              r21 = r1[0];
              r14[0] = r21;
              r14[1] = r10;
              r14[2] = r10;
              r15 = r11[11];
              r14 = make38553(r14);
              r14 = Reflect.apply(r15, r10, [r14]);
              r1[6] = r5;
              r16 = H.globalValue("Promise");
              r15 = r16.all;
              r18 = r8[0];
              r17 = r8[1];
              r14 = r17[11];
              r14 = Reflect.apply(r18, r10, [r14]);
              r23 = r14.loadPrChecks;
              r20 = r11[1];
              r14 = {};
              r22 = r11[6];
              r26 = r14;
              r25 = r22;
              r19 = H.spread(r26, r25);
              H.own(r14, "number", r21);
              r19 = r11[4];
              r23 = Reflect.apply(r23, r10, [r20, r14, r19]);
              r14 = [];
              r14[0] = r23;
              r17 = r17[11];
              r17 = Reflect.apply(r18, r10, [r17]);
              r18 = r17.loadPrComments;
              r17 = {};
              r26 = r17;
              r25 = r22;
              r22 = H.spread(r26, r25);
              H.own(r17, "number", r21);
              r17 = Reflect.apply(r18, r10, [r20, r17, r19]);
              r14[1] = r17;
              r15 = Reflect.apply(r15, r16, [r14]);
              r1[7] = r4;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 554:
              handler = 582;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 573:
              handler = 582;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 582:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[5] = r14;
              r14 = r1[6];
              if (r13 === r14) { block = 608; continue; }
              r1[7] = r5;
              block = 59; continue;
            case 608:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 617:
              handler = -1;
              if (r3 === r5) { block = 649; continue; }
              if (r3 === r4) { block = 637; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 637:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 649:
              handler = -1;
              throw r0;
            case 651:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
              r26 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r26);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37398 · ?anon_0_
  function make37398(env) {
    return H.capture(function fn37398(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 799; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r18 = r2;
              r7 = 3;
              r5 = 1;
              r17 = 0;
              r16 = void 0;
              r15 = env.p;
              r14 = r15.p;
              r13 = null;
              r12 = "git.pr.fail.ready";
              r11 = globalThis;
              r10 = "git.pr.readyDone";
              r9 = false;
              r8 = 4;
              if (r18 === r7) { block = 765; continue; }
            case 70:
              handler = 717;
              r2 = r4;
              r1[6] = r4;
              r18 = r1[5];
              if (r17 === r18) { block = 517; continue; }
              if (r5 === r18) { block = 487; continue; }
              if (r4 === r18) { block = 330; continue; }
              if (r7 === r18) { block = 172; continue; }
              if (r3 === r5) { block = 163; continue; }
              if (r3 === r4) { block = 123; continue; }
              r1[4] = r5;
              block = 447; continue;
            case 123:
              handler = 717;
              r1[4] = r17;
              r18 = r1[2];
              r18 = r18.p;
              r18 = r18[13];
              r18 = Reflect.apply(r18, r16, [r13]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 163:
              handler = 717;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 172:
              handler = 717;
              if (r3 === r5) { block = 321; continue; }
              if (r3 === r4) { block = 281; continue; }
              r18 = r1[2];
              r19 = r18.p.p;
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[12];
              r19 = Reflect.apply(r20, r16, [r19]);
              r20 = r19.showToast;
              r19 = {text: null, tone: "success"};
              r18 = r18.p;
              r21 = r18[4];
              r21 = Reflect.apply(r21, r16, [r10]);
              r19.text = r21;
              r19 = Reflect.apply(r20, r16, [r19]);
              r18 = r18[17];
              r19 = Reflect.apply(r18, r16, [r9]);
              r1[5] = r8;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 281:
              handler = 717;
              r1[4] = r17;
              r18 = r1[2];
              r18 = r18.p;
              r18 = r18[13];
              r18 = Reflect.apply(r18, r16, [r13]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 321:
              handler = 717;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 330:
              handler = 717;
              r18 = r1[1];
              r19 = r1[2];
              r20 = r1[3];
              r6 = r20;
              r1[4] = r5;
              r18[0] = r20;
              r19 = r19.p.p;
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[12];
              r19 = Reflect.apply(r20, r16, [r19]);
              r19 = r19.showToast;
              r20 = r18[0];
              r18 = H.globalValue("Error");
              r18 = r20 instanceof r18;
              if (r18) { block = 415; continue; }
              r18 = r1[2];
              r18 = r18.p;
              r18 = r18[4];
              r20 = Reflect.apply(r18, r16, [r12]);
              block = 428; continue;
            case 415:
              handler = 717;
              r18 = r1[1];
              r18 = r18[0];
              r20 = r18.message;
            case 428:
              handler = 717;
              r18 = {text: null, tone: "warn"};
              r18.text = r20;
              r18 = Reflect.apply(r19, r16, [r18]);
            case 447:
              handler = 717;
              r1[4] = r17;
              r18 = r1[2];
              r18 = r18.p;
              r18 = r18[13];
              r18 = Reflect.apply(r18, r16, [r13]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r18 = {value: void 0, done: true};
              return r18;
            case 487:
              handler = 717;
              r19 = r1[2];
              r18 = r1[3];
              r6 = r18;
              r1[4] = r17;
              r19 = r19.p;
              r19 = r19[13];
              r19 = Reflect.apply(r19, r16, [r13]);
              throw r18;
            case 517:
              handler = 717;
              if (r3 === r5) { block = 708; continue; }
              if (r3 === r4) { block = 689; continue; }
              r1[2] = r15;
              r18 = H.scope(null);
              r1[1] = r18;
              r18 = r1[0];
              r19 = r14[12];
              if (!(r19 === r13)) { block = 670; continue; }
              r20 = r14[13];
              r19 = r18.number;
              r19 = Reflect.apply(r20, r16, [r19]);
              r1[4] = r4;
              r19 = r15.p.p;
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[11];
              r19 = Reflect.apply(r20, r16, [r19]);
              r21 = r19.markPrReady;
              r20 = r14[1];
              r19 = {};
              r24 = r14[6];
              r25 = r19;
              r22 = H.spread(r25, r24);
              r18 = r18.number;
              H.own(r19, "number", r18);
              r18 = r14[4];
              r19 = Reflect.apply(r21, r16, [r20, r19, r18]);
              r1[5] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 670:
              handler = 717;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r18 = {value: void 0, done: true};
              return r18;
            case 689:
              handler = 717;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 708:
              handler = 717;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 717:
              handler = -1;
              r18 = caught;
              r6 = r18;
              r1[3] = r18;
              r18 = r1[4];
              if (r17 === r18) { block = 756; continue; }
              if (r5 === r18) { block = 747; continue; }
              r1[5] = r4;
              block = 70; continue;
            case 747:
              handler = -1;
              r1[5] = r5;
              block = 70; continue;
            case 756:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 765:
              handler = -1;
              if (r3 === r5) { block = 797; continue; }
              if (r3 === r4) { block = 785; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 785:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 797:
              handler = -1;
              throw r0;
            case 799:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r25 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r25);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37399 · ?anon_0_
  function make37399(env) {
    return H.capture(function fn37399(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1070; continue; }
              r0 = arg2;
              r3 = arg1;
              r22 = r2;
              r7 = 3;
              r5 = 1;
              r21 = 0;
              r20 = env.p;
              r19 = void 0;
              r18 = r20.p;
              r17 = "git.pr.confirmMergeTitle";
              r16 = "git.pr.confirmMergeMessage";
              r15 = "git.pr.merge";
              r14 = 4;
              r13 = null;
              r12 = "git.pr.fail.merge";
              r11 = globalThis;
              r10 = "git.pr.mergedDone";
              r9 = false;
              r8 = 5;
              if (r22 === r7) { block = 1036; continue; }
            case 85:
              handler = 988;
              r2 = r4;
              r1[7] = r4;
              r22 = r1[6];
              if (r21 === r22) { block = 794; continue; }
              if (r5 === r22) { block = 567; continue; }
              if (r4 === r22) { block = 537; continue; }
              if (r7 === r22) { block = 380; continue; }
              if (r14 === r22) { block = 194; continue; }
              if (r3 === r5) { block = 185; continue; }
              if (r3 === r4) { block = 145; continue; }
              r1[5] = r5;
              block = 497; continue;
            case 145:
              handler = 988;
              r1[5] = r21;
              r22 = r1[3];
              r22 = r22.p;
              r22 = r22[13];
              r22 = Reflect.apply(r22, r19, [r13]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 185:
              handler = 988;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 194:
              handler = 988;
              if (r3 === r5) { block = 371; continue; }
              if (r3 === r4) { block = 331; continue; }
              r27 = r1[2];
              r22 = r1[3];
              r23 = r22.p.p;
              r24 = r23[0];
              r23 = r23[1];
              r23 = r23[12];
              r23 = Reflect.apply(r24, r19, [r23]);
              r24 = r23.showToast;
              r23 = {text: null, tone: "success"};
              r22 = r22.p;
              r26 = r22[4];
              r25 = {number: null};
              r27 = r27[0];
              r27 = r27.number;
              r25.number = r27;
              r25 = Reflect.apply(r26, r19, [r10, r25]);
              r23.text = r25;
              r23 = Reflect.apply(r24, r19, [r23]);
              r22 = r22[17];
              r23 = Reflect.apply(r22, r19, [r9]);
              r1[6] = r8;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r23;
              return r22;
            case 331:
              handler = 988;
              r1[5] = r21;
              r22 = r1[3];
              r22 = r22.p;
              r22 = r22[13];
              r22 = Reflect.apply(r22, r19, [r13]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 371:
              handler = 988;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 380:
              handler = 988;
              r22 = r1[2];
              r23 = r1[3];
              r24 = r1[4];
              r6 = r24;
              r1[5] = r5;
              r22[3] = r24;
              r23 = r23.p.p;
              r24 = r23[0];
              r23 = r23[1];
              r23 = r23[12];
              r23 = Reflect.apply(r24, r19, [r23]);
              r23 = r23.showToast;
              r24 = r22[3];
              r22 = H.globalValue("Error");
              r22 = r24 instanceof r22;
              if (r22) { block = 465; continue; }
              r22 = r1[3];
              r22 = r22.p;
              r22 = r22[4];
              r24 = Reflect.apply(r22, r19, [r12]);
              block = 478; continue;
            case 465:
              handler = 988;
              r22 = r1[2];
              r22 = r22[3];
              r24 = r22.message;
            case 478:
              handler = 988;
              r22 = {text: null, tone: "warn"};
              r22.text = r24;
              r22 = Reflect.apply(r23, r19, [r22]);
            case 497:
              handler = 988;
              r1[5] = r21;
              r22 = r1[3];
              r22 = r22.p;
              r22 = r22[13];
              r22 = Reflect.apply(r22, r19, [r13]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r22 = {value: void 0, done: true};
              return r22;
            case 537:
              handler = 988;
              r23 = r1[3];
              r22 = r1[4];
              r6 = r22;
              r1[5] = r21;
              r23 = r23.p;
              r23 = r23[13];
              r23 = Reflect.apply(r23, r19, [r13]);
              throw r22;
            case 567:
              handler = 988;
              if (r3 === r5) { block = 785; continue; }
              if (r3 === r4) { block = 766; continue; }
              r22 = r1[2];
              r22[2] = r0;
              r23 = r22[2];
              if (r23) { block = 615; continue; }
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 615:
              handler = 988;
              r23 = r1[3];
              r23 = r23.p;
              r23 = r23[13];
              r22 = r22[0];
              r22 = r22.number;
              r22 = Reflect.apply(r23, r19, [r22]);
              r26 = r1[2];
              r22 = r1[3];
              r1[5] = r4;
              r23 = r22.p.p;
              r24 = r23[0];
              r23 = r23[1];
              r23 = r23[11];
              r23 = Reflect.apply(r24, r19, [r23]);
              r25 = r23.mergePullRequest;
              r22 = r22.p;
              r24 = r22[1];
              r23 = {};
              r30 = r22[6];
              r31 = r23;
              r27 = H.spread(r31, r30);
              r27 = r26[0];
              r27 = r27.number;
              H.own(r23, "number", r27);
              r26 = r26[1];
              H.own(r23, "method", r26);
              r22 = r22[4];
              r23 = Reflect.apply(r25, r19, [r24, r23, r22]);
              r1[6] = r14;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r23;
              return r22;
            case 766:
              handler = 988;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 785:
              handler = 988;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 794:
              handler = 988;
              if (r3 === r5) { block = 979; continue; }
              if (r3 === r4) { block = 960; continue; }
              r1[3] = r20;
              r22 = H.scope(null);
              r1[2] = r22;
              r27 = r1[0];
              r22[0] = r27;
              r23 = r1[1];
              r22[1] = r23;
              r22[2] = r19;
              r24 = r18[5];
              r23 = r24.confirm;
              r22 = {title: null, message: null, confirmText: null};
              r25 = r18[4];
              r25 = Reflect.apply(r25, r19, [r17]);
              r22.title = r25;
              r26 = r18[4];
              r25 = {number: null, base: null};
              r28 = r27.number;
              r25.number = r28;
              r27 = r27.baseBranch;
              r25.base = r27;
              r25 = Reflect.apply(r26, r19, [r16, r25]);
              r22.message = r25;
              r25 = r18[4];
              r25 = Reflect.apply(r25, r19, [r15]);
              r22.confirmText = r25;
              r23 = Reflect.apply(r23, r24, [r22]);
              r1[6] = r5;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r23;
              return r22;
            case 960:
              handler = 988;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 979:
              handler = 988;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 988:
              handler = -1;
              r22 = caught;
              r6 = r22;
              r1[4] = r22;
              r22 = r1[5];
              if (r21 === r22) { block = 1027; continue; }
              if (r5 === r22) { block = 1018; continue; }
              r1[6] = r7;
              block = 85; continue;
            case 1018:
              handler = -1;
              r1[6] = r4;
              block = 85; continue;
            case 1027:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 1036:
              handler = -1;
              if (r3 === r5) { block = 1068; continue; }
              if (r3 === r4) { block = 1056; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1056:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1068:
              handler = -1;
              throw r0;
            case 1070:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r31 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r31);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38553
  function make38553(env) {
    return H.capture(function fn38553(arg1) {
      const value = {};
      H.spread(value, arg1);
      const value2 = env[0];
      const value3 = {kind: "loading"};
      H.own(value, value2, value3, true);
      return value;
    }, env);
  }

  // F38554
  function make38554(env) {
    return H.capture(function fn38554(arg1) {
      const value = {};
      H.spread(value, arg1);
      const value2 = env[0];
      const value3 = {kind: "ready", checks: null, comments: null};
      const value4 = env[1];
      const get_checks = value4.checks;
      value3.checks = get_checks;
      const value5 = env[2];
      const get_comments = value5.comments;
      value3.comments = get_comments;
      H.own(value, value2, value3, true);
      return value;
    }, env);
  }

  // F38555
  function make38555(env) {
    return H.capture(function fn38555(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r1 = {};
      r6 = arg1;
      r7 = r1;
      r3 = H.spread(r7, r6);
      r3 = r2[0];
      r5 = r2[3];
      r4 = globalThis;
      r4 = H.globalValue("Error");
      r0 = r5 instanceof r4;
      if (!(r0)) {
        r4 = env.p;
        r5 = r4[4];
        r4 = "git.pr.fail.loadDetail";
        r0 = void 0;
        r4 = Reflect.apply(r5, r0, [r4]);
      } else {
        r2 = r2[3];
        r4 = r2.message;
      }
      r2 = {kind: "error", message: null};
      r2.message = r4;
      H.own(r1, r3, r2, true);
      return r1;
    }, env);
  }

  return make2385(void 0);
};
