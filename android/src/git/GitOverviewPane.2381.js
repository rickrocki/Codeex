// Metro 2381 · GitOverviewPane
module.exports = function(H) {
  // F2382
  function make2382(env) {
    return H.capture(function module2381(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make16511(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.GitOverviewPane = make16510(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      Reflect.apply(get_default, imported, [imported2]);
      const value4 = dependencies[2];
      const imported3 = metroRequire(value4);
      scope[2] = imported3;
      const value5 = dependencies[0];
      const imported4 = metroRequire(value5);
      const get_default2 = imported4.default;
      const value6 = dependencies[3];
      const imported5 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[3] = value7;
      const value8 = dependencies[4];
      const imported6 = metroRequire(value8);
      scope[4] = imported6;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value9 = {content: null, contentFill: null, skeletonCard: null, skeletonLine: null, skeletonLineShort: null, skeletonLineMedium: null, skeletonLineFull: null, skeletonLineHalf: null, skeletonHint: null};
      const value10 = {paddingBottom: 16};
      value9.content = value10;
      const value11 = {flexGrow: 1};
      value9.contentFill = value11;
      const value12 = {marginHorizontal: 14, marginTop: 8, borderRadius: 12, borderCurve: "continuous", paddingHorizontal: 12, paddingVertical: 12};
      value9.skeletonCard = value12;
      const value13 = {height: 12, borderRadius: 6, opacity: 0.6};
      value9.skeletonLine = value13;
      const value14 = {width: "38%"};
      value9.skeletonLineShort = value14;
      const value15 = {width: "64%", marginTop: 14};
      value9.skeletonLineMedium = value15;
      const value16 = {width: "100%", height: 8, marginTop: 10};
      value9.skeletonLineFull = value16;
      const value17 = {width: "52%", marginTop: 16};
      value9.skeletonLineHalf = value17;
      const value18 = {fontSize: 11, lineHeight: 15, marginTop: 14};
      value9.skeletonHint = value18;
      const value19 = Reflect.apply(get_create, get_StyleSheet, [value9]);
      scope[6] = value19;
      return void 0;
    }, env);
  }

  // F16510 · GitOverviewPane
  function make16510(env) {
    return H.capture(function GitOverviewPane(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = arg1;
            r16 = r3[0];
            r15 = r3[1];
            r4 = r15[5];
            r1 = void 0;
            r4 = Reflect.apply(r16, r1, [r4]);
            r4 = r4.c;
            r0 = 31;
            r4 = Reflect.apply(r4, r1, [r0]);
            r18 = r2.overview;
            r6 = r2.loading;
            r20 = r2.error;
            r8 = r2.refreshing;
            r21 = r2.onRefresh;
            r19 = r2.onRetry;
            r14 = r2.api;
            r11 = r2.prTarget;
            r12 = r2.prRefreshSignal;
            r13 = r2.onOpenForgeReview;
            r2 = r15[6];
            r2 = Reflect.apply(r16, r1, [r2]);
            r2 = r2.useTheme;
            r2 = Reflect.apply(r2, r1, []);
            r22 = r2.colors;
            r2 = r15[7];
            r2 = Reflect.apply(r16, r1, [r2]);
            r2 = r2.useT;
            r17 = Reflect.apply(r2, r1, []);
            r5 = !r18;
            if (r18) { block = 155; continue; }
            r2 = r6;
            if (r2) { block = 152; continue; }
            r2 = r20;
          case 152:
            r5 = r2;
          case 155:
            r7 = null;
            if (!r5) { block = 170; continue; }
            r5 = r3[6];
            r7 = r5.contentFill;
          case 170:
            r5 = r4[0];
            if (!(r5 === r7)) { block = 184; continue; }
            r10 = r4[1];
            block = 221; continue;
          case 184:
            r5 = r3[6];
            r9 = r5.content;
            r5 = [];
            r5[0] = r9;
            r5[1] = r7;
            r0 = 0;
            r4[r0] = r7;
            r0 = 1;
            r4[r0] = r5;
            r10 = r5;
          case 221:
            r7 = r4[2];
            r5 = r22.textSecondary;
            if (!(r7 === r5)) { block = 240; continue; }
            r7 = r4[3];
            block = 275; continue;
          case 240:
            r9 = r22.textSecondary;
            r5 = [];
            r5[0] = r9;
            r9 = r22.textSecondary;
            r0 = 2;
            r4[r0] = r9;
            r0 = 3;
            r4[r0] = r5;
            r7 = r5;
          case 275:
            r9 = r4[4];
            r5 = r22.textSecondary;
            if (!(r9 === r5)) { block = 318; continue; }
            r5 = r4[5];
            if (!(r5 === r21)) { block = 318; continue; }
            r5 = r4[6];
            if (!(r5 === r8)) { block = 318; continue; }
            r5 = r4[7];
            if (!(r5 === r7)) { block = 318; continue; }
            r9 = r4[8];
            block = 417; continue;
          case 318:
            r5 = r3[4];
            r24 = r5.jsx;
            r5 = r3[2];
            r23 = r5.RefreshControl;
            r5 = {refreshing: null, onRefresh: null, tintColor: null, colors: null};
            r5.refreshing = r8;
            r5.onRefresh = r21;
            r25 = r22.textSecondary;
            r5.tintColor = r25;
            r5.colors = r7;
            r5 = Reflect.apply(r24, r1, [r23, r5]);
            r22 = r22.textSecondary;
            r0 = 4;
            r4[r0] = r22;
            r0 = 5;
            r4[r0] = r21;
            r0 = 6;
            r4[r0] = r8;
            r0 = 7;
            r4[r0] = r7;
            r0 = 8;
            r4[r0] = r5;
            r9 = r5;
          case 417:
            r5 = r4[9];
            if (!(r5 === r18)) { block = 431; continue; }
            r8 = r4[10];
            block = 493; continue;
          case 431:
            r5 = null;
            if (!r18) { block = 476; continue; }
            r7 = r3[4];
            r22 = r7.jsx;
            r7 = r15[8];
            r7 = Reflect.apply(r16, r1, [r7]);
            r21 = r7.GitOverviewCard;
            r7 = {overview: null};
            r7.overview = r18;
            r5 = Reflect.apply(r22, r1, [r21, r7]);
          case 476:
            r0 = 9;
            r4[r0] = r18;
            r0 = 10;
            r4[r0] = r5;
            r8 = r5;
          case 493:
            r5 = r4[11];
            if (!(r5 === r6)) { block = 515; continue; }
            r5 = r4[12];
            if (!(r5 === r18)) { block = 515; continue; }
            r7 = r4[13];
            block = 570; continue;
          case 515:
            r5 = null;
            if (r18) { block = 546; continue; }
            r5 = null;
            if (!r6) { block = 546; continue; }
            r21 = r3[4];
            r23 = r21.jsx;
            r22 = r3[5];
            r21 = {};
            r5 = Reflect.apply(r23, r1, [r22, r21]);
          case 546:
            r0 = 11;
            r4[r0] = r6;
            r0 = 12;
            r4[r0] = r18;
            r0 = 13;
            r4[r0] = r5;
            r7 = r5;
          case 570:
            r5 = r4[14];
            if (!(r5 === r20)) { block = 611; continue; }
            r5 = r4[15];
            if (!(r5 === r19)) { block = 611; continue; }
            r5 = r4[16];
            if (!(r5 === r18)) { block = 611; continue; }
            r5 = r4[17];
            if (!(r5 === r17)) { block = 611; continue; }
            r6 = r4[18];
            block = 751; continue;
          case 611:
            r5 = null;
            if (r18) { block = 713; continue; }
            r5 = null;
            if (!r20) { block = 713; continue; }
            r21 = r3[4];
            r23 = r21.jsx;
            r21 = r15[9];
            r21 = Reflect.apply(r16, r1, [r21]);
            r22 = r21.FailureView;
            r21 = {size: "block", title: null, message: null, actions: null};
            r24 = "git.overview.errorTitle";
            r24 = Reflect.apply(r17, r1, [r24]);
            r21.title = r24;
            r21.message = r20;
            r25 = {label: null, onPress: null};
            r24 = "git.action.retry";
            r24 = Reflect.apply(r17, r1, [r24]);
            r25.label = r24;
            r25.onPress = r19;
            r24 = [];
            r24[0] = r25;
            r21.actions = r24;
            r5 = Reflect.apply(r23, r1, [r22, r21]);
          case 713:
            r0 = 14;
            r4[r0] = r20;
            r0 = 15;
            r4[r0] = r19;
            r0 = 16;
            r4[r0] = r18;
            r0 = 17;
            r4[r0] = r17;
            r0 = 18;
            r4[r0] = r5;
            r6 = r5;
          case 751:
            r5 = r4[19];
            if (!(r5 === r14)) { block = 789; continue; }
            r5 = r4[20];
            if (!(r5 === r13)) { block = 789; continue; }
            r5 = r4[21];
            if (!(r5 === r12)) { block = 789; continue; }
            r5 = r4[22];
            if (!(r5 === r11)) { block = 789; continue; }
            r5 = r4[23];
            block = 888; continue;
          case 789:
            r2 = null;
            if (!r11) { block = 850; continue; }
            r17 = r3[4];
            r17 = r17.jsx;
            r15 = r15[10];
            r15 = Reflect.apply(r16, r1, [r15]);
            r16 = r15.GitPullRequestCard;
            r15 = {api: null, target: null, refreshSignal: null, onOpenForgeReview: null};
            r15.api = r14;
            r15.target = r11;
            r15.refreshSignal = r12;
            r15.onOpenForgeReview = r13;
            r2 = Reflect.apply(r17, r1, [r16, r15]);
          case 850:
            r0 = 19;
            r4[r0] = r14;
            r0 = 20;
            r4[r0] = r13;
            r0 = 21;
            r4[r0] = r12;
            r0 = 22;
            r4[r0] = r11;
            r0 = 23;
            r4[r0] = r2;
            r5 = r2;
          case 888:
            r2 = r4[24];
            if (!(r2 === r10)) { block = 942; continue; }
            r2 = r4[25];
            if (!(r2 === r9)) { block = 942; continue; }
            r2 = r4[26];
            if (!(r2 === r8)) { block = 942; continue; }
            r2 = r4[27];
            if (!(r2 === r7)) { block = 942; continue; }
            r2 = r4[28];
            if (!(r2 === r6)) { block = 942; continue; }
            r2 = r4[29];
            if (!(r2 === r5)) { block = 942; continue; }
            r2 = r4[30];
            block = 1061; continue;
          case 942:
            r11 = r3[4];
            r12 = r11.jsxs;
            r3 = r3[2];
            r11 = r3.ScrollView;
            r3 = {contentContainerStyle: null, showsVerticalScrollIndicator: false, refreshControl: null, children: null};
            r3.contentContainerStyle = r10;
            r3.refreshControl = r9;
            r13 = [];
            r13[0] = r8;
            r13[1] = r7;
            r13[2] = r6;
            r13[3] = r5;
            r3.children = r13;
            r3 = Reflect.apply(r12, r1, [r11, r3]);
            r0 = 24;
            r4[r0] = r10;
            r0 = 25;
            r4[r0] = r9;
            r0 = 26;
            r4[r0] = r8;
            r0 = 27;
            r4[r0] = r7;
            r0 = 28;
            r4[r0] = r6;
            r0 = 29;
            r4[r0] = r5;
            r0 = 30;
            r4[r0] = r3;
            r2 = r3;
          case 1061:
            return r2;
        }
      }
    }, env);
  }

  // F16511 · OverviewSkeleton
  function make16511(env) {
    return H.capture(function OverviewSkeleton() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r5 = r3[0];
            r2 = r3[1];
            r4 = r2[5];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
            r4 = r4.c;
            r0 = 24;
            r4 = Reflect.apply(r4, r1, [r0]);
            r6 = r2[6];
            r6 = Reflect.apply(r5, r1, [r6]);
            r6 = r6.useTheme;
            r6 = Reflect.apply(r6, r1, []);
            r11 = r6.colors;
            r2 = r2[7];
            r2 = Reflect.apply(r5, r1, [r2]);
            r2 = r2.useT;
            r5 = Reflect.apply(r2, r1, []);
            r6 = r4[0];
            r2 = r11.cardBg;
            if (!(r6 === r2)) { block = 95; continue; }
            r10 = r4[1];
            block = 153; continue;
          case 95:
            r2 = r3[6];
            r6 = r2.skeletonCard;
            r2 = [];
            r2[0] = r6;
            r6 = {backgroundColor: null};
            r7 = r11.cardBg;
            r6.backgroundColor = r7;
            r2[1] = r6;
            r6 = r11.cardBg;
            r0 = 0;
            r4[r0] = r6;
            r0 = 1;
            r4[r0] = r2;
            r10 = r2;
          case 153:
            r6 = r4[2];
            r2 = r11.border;
            if (!(r6 === r2)) { block = 172; continue; }
            r9 = r4[3];
            block = 275; continue;
          case 172:
            r2 = r3[4];
            r7 = r2.jsx;
            r2 = r3[2];
            r6 = r2.View;
            r2 = {style: null};
            r12 = r3[6];
            r13 = r12.skeletonLine;
            r8 = [];
            r8[0] = r13;
            r12 = r12.skeletonLineShort;
            r8[1] = r12;
            r12 = {backgroundColor: null};
            r13 = r11.border;
            r12.backgroundColor = r13;
            r8[2] = r12;
            r2.style = r8;
            r2 = Reflect.apply(r7, r1, [r6, r2]);
            r6 = r11.border;
            r0 = 2;
            r4[r0] = r6;
            r0 = 3;
            r4[r0] = r2;
            r9 = r2;
          case 275:
            r6 = r4[4];
            r2 = r11.border;
            if (!(r6 === r2)) { block = 294; continue; }
            r8 = r4[5];
            block = 397; continue;
          case 294:
            r2 = r3[4];
            r7 = r2.jsx;
            r2 = r3[2];
            r6 = r2.View;
            r2 = {style: null};
            r13 = r3[6];
            r14 = r13.skeletonLine;
            r12 = [];
            r12[0] = r14;
            r13 = r13.skeletonLineMedium;
            r12[1] = r13;
            r13 = {backgroundColor: null};
            r14 = r11.border;
            r13.backgroundColor = r14;
            r12[2] = r13;
            r2.style = r12;
            r2 = Reflect.apply(r7, r1, [r6, r2]);
            r6 = r11.border;
            r0 = 4;
            r4[r0] = r6;
            r0 = 5;
            r4[r0] = r2;
            r8 = r2;
          case 397:
            r6 = r4[6];
            r2 = r11.border;
            if (!(r6 === r2)) { block = 416; continue; }
            r7 = r4[7];
            block = 519; continue;
          case 416:
            r2 = r3[4];
            r12 = r2.jsx;
            r2 = r3[2];
            r6 = r2.View;
            r2 = {style: null};
            r14 = r3[6];
            r15 = r14.skeletonLine;
            r13 = [];
            r13[0] = r15;
            r14 = r14.skeletonLineFull;
            r13[1] = r14;
            r14 = {backgroundColor: null};
            r15 = r11.border;
            r14.backgroundColor = r15;
            r13[2] = r14;
            r2.style = r13;
            r2 = Reflect.apply(r12, r1, [r6, r2]);
            r6 = r11.border;
            r0 = 6;
            r4[r0] = r6;
            r0 = 7;
            r4[r0] = r2;
            r7 = r2;
          case 519:
            r6 = r4[8];
            r2 = r11.border;
            if (!(r6 === r2)) { block = 538; continue; }
            r6 = r4[9];
            block = 641; continue;
          case 538:
            r2 = r3[4];
            r13 = r2.jsx;
            r2 = r3[2];
            r12 = r2.View;
            r2 = {style: null};
            r15 = r3[6];
            r16 = r15.skeletonLine;
            r14 = [];
            r14[0] = r16;
            r15 = r15.skeletonLineHalf;
            r14[1] = r15;
            r15 = {backgroundColor: null};
            r16 = r11.border;
            r15.backgroundColor = r16;
            r14[2] = r15;
            r2.style = r14;
            r2 = Reflect.apply(r13, r1, [r12, r2]);
            r12 = r11.border;
            r0 = 8;
            r4[r0] = r12;
            r0 = 9;
            r4[r0] = r2;
            r6 = r2;
          case 641:
            r12 = r4[10];
            r2 = r11.textMuted;
            if (!(r12 === r2)) { block = 660; continue; }
            r12 = r4[11];
            block = 719; continue;
          case 660:
            r2 = r3[6];
            r13 = r2.skeletonHint;
            r2 = [];
            r2[0] = r13;
            r13 = {color: null};
            r14 = r11.textMuted;
            r13.color = r14;
            r2[1] = r13;
            r11 = r11.textMuted;
            r0 = 10;
            r4[r0] = r11;
            r0 = 11;
            r4[r0] = r2;
            r12 = r2;
          case 719:
            r2 = r4[12];
            if (!(r2 === r5)) { block = 733; continue; }
            r11 = r4[13];
            block = 759; continue;
          case 733:
            r2 = "git.overview.loadingHint";
            r2 = Reflect.apply(r5, r1, [r2]);
            r0 = 12;
            r4[r0] = r5;
            r0 = 13;
            r4[r0] = r2;
            r11 = r2;
          case 759:
            r2 = r4[14];
            if (!(r2 === r12)) { block = 781; continue; }
            r2 = r4[15];
            if (!(r2 === r11)) { block = 781; continue; }
            r5 = r4[16];
            block = 843; continue;
          case 781:
            r2 = r3[4];
            r14 = r2.jsx;
            r2 = r3[3];
            r13 = r2.default;
            r2 = {style: null, children: null};
            r2.style = r12;
            r2.children = r11;
            r2 = Reflect.apply(r14, r1, [r13, r2]);
            r0 = 14;
            r4[r0] = r12;
            r0 = 15;
            r4[r0] = r11;
            r0 = 16;
            r4[r0] = r2;
            r5 = r2;
          case 843:
            r2 = r4[17];
            if (!(r2 === r10)) { block = 897; continue; }
            r2 = r4[18];
            if (!(r2 === r9)) { block = 897; continue; }
            r2 = r4[19];
            if (!(r2 === r8)) { block = 897; continue; }
            r2 = r4[20];
            if (!(r2 === r7)) { block = 897; continue; }
            r2 = r4[21];
            if (!(r2 === r6)) { block = 897; continue; }
            r2 = r4[22];
            if (!(r2 === r5)) { block = 897; continue; }
            r2 = r4[23];
            block = 1011; continue;
          case 897:
            r11 = r3[4];
            r12 = r11.jsxs;
            r3 = r3[2];
            r11 = r3.View;
            r3 = {style: null, children: null};
            r3.style = r10;
            r13 = [];
            r13[0] = r9;
            r13[1] = r8;
            r13[2] = r7;
            r13[3] = r6;
            r13[4] = r5;
            r3.children = r13;
            r3 = Reflect.apply(r12, r1, [r11, r3]);
            r0 = 17;
            r4[r0] = r10;
            r0 = 18;
            r4[r0] = r9;
            r0 = 19;
            r4[r0] = r8;
            r0 = 20;
            r4[r0] = r7;
            r0 = 21;
            r4[r0] = r6;
            r0 = 22;
            r4[r0] = r5;
            r0 = 23;
            r4[r0] = r3;
            r2 = r3;
          case 1011:
            return r2;
        }
      }
    }, env);
  }

  return make2382(void 0);
};
