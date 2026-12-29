// Metro 2378 · GitEmptyState
module.exports = function(H) {
  // F2379
  function make2379(env) {
    return H.capture(function module2378(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.GitEmptyState = make16503(scope);
      exports.GitLoadingState = make16504(scope);
      exports.GitPrimaryButton = make16502(scope);
      exports.GitSectionHeader = make16500(scope);
      exports.GitStatusBadge = make16498(scope);
      exports.GitSubHeader = make16499(scope);
      exports.GitTextAction = make16501(scope);
      exports.gitStatusLabel = make16497(scope);
      exports.gitStatusTone = make16496(void 0);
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
      scope[5] = make16505(scope);
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value9 = {badge: null, badgeText: null, subHeader: null, backButton: null, backText: null, subTitleWrap: null, subTitle: null, subSubtitle: null, subAction: null, sectionHeader: null, sectionTitle: null, sectionHint: null, sectionAction: null, textAction: null, textActionLabel: null, primary: null, primaryText: null, pressed: null, empty: null, emptyTitle: null, emptyHint: null, emptyAction: null};
      const value10 = {width: 22, height: 22, borderRadius: 6, alignItems: "center", justifyContent: "center"};
      value9.badge = value10;
      const value11 = {fontSize: 12, fontWeight: "700", lineHeight: 16};
      value9.badgeText = value11;
      const value12 = {flexDirection: "row", alignItems: "center", minHeight: 44, paddingHorizontal: 12, paddingVertical: 6, borderBottomWidth: null, gap: 8};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value12.borderBottomWidth = get_hairlineWidth;
      value9.subHeader = value12;
      const value13 = {flexDirection: "row", alignItems: "center", gap: 2, paddingVertical: 4, paddingRight: 4};
      value9.backButton = value13;
      const value14 = {fontSize: 14, fontWeight: "600"};
      value9.backText = value14;
      const value15 = {flex: 1, minWidth: 0};
      value9.subTitleWrap = value15;
      const value16 = {fontSize: 13, fontWeight: "600", lineHeight: 18};
      value9.subTitle = value16;
      const value17 = {fontSize: 11, lineHeight: 15};
      value9.subSubtitle = value17;
      const value18 = {alignItems: "flex-end", justifyContent: "center"};
      value9.subAction = value18;
      const value19 = {flexDirection: "row", alignItems: "center", minHeight: 30, paddingHorizontal: 14, gap: 8};
      value9.sectionHeader = value19;
      const value20 = {fontSize: 12, fontWeight: "600", lineHeight: 18};
      value9.sectionTitle = value20;
      const value21 = {flex: 1, minWidth: 0, fontSize: 11, lineHeight: 15};
      value9.sectionHint = value21;
      const value22 = {marginLeft: "auto"};
      value9.sectionAction = value22;
      const value23 = {flexShrink: 1, minWidth: 0, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6};
      value9.textAction = value23;
      const value24 = {fontSize: 12, fontWeight: "600", maxWidth: "100%"};
      value9.textActionLabel = value24;
      const value25 = {paddingHorizontal: 16, paddingVertical: 9, borderRadius: 9};
      value9.primary = value25;
      const value26 = {fontSize: 13, fontWeight: "700"};
      value9.primaryText = value26;
      const value27 = {opacity: 0.85};
      value9.pressed = value27;
      const value28 = {flex: 1, alignItems: "center", justifyContent: "center", paddingHorizontal: 32, paddingVertical: 48, gap: 8};
      value9.empty = value28;
      const value29 = {fontSize: 14, fontWeight: "600", textAlign: "center"};
      value9.emptyTitle = value29;
      const value30 = {fontSize: 12, lineHeight: 18, textAlign: "center"};
      value9.emptyHint = value30;
      const value31 = {marginTop: 6};
      value9.emptyAction = value31;
      const value32 = Reflect.apply(get_create, get_StyleSheet, [value9]);
      scope[6] = value32;
      return void 0;
    }, env);
  }

  // F16496 · gitStatusTone
  function make16496(env) {
    return H.capture(function gitStatusTone(arg1, arg2) {
      var r0, r1, r2;
      r2 = arg1;
      r0 = arg2;
      r1 = "A";
      if (!(r2 === r1)) {
        r1 = "D";
        if (!(r2 === r1)) {
          r1 = "R";
          if (!(r2 === r1)) {
            r1 = r0.warn;
            return r1;
          }
          r1 = r0.accent;
          return r1;
        }
        r1 = r0.error;
        return r1;
      }
      r0 = r0.success;
      return r0;
    }, env);
  }

  // F16497 · gitStatusLabel
  function make16497(env) {
    return H.capture(function gitStatusLabel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = arguments[1];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r1 = env;
        r2 = r1[5];
      }
      r3 = arg1;
      r1 = "A";
      if (!(r3 === r1)) {
        r1 = "D";
        if (!(r3 === r1)) {
          r1 = "R";
          if (!(r3 === r1)) {
            r1 = "git.status.modify";
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          }
          r1 = "git.status.rename";
          r1 = Reflect.apply(r2, r0, [r1]);
          return r1;
        }
        r1 = "git.status.delete";
        r1 = Reflect.apply(r2, r0, [r1]);
        return r1;
      }
      r1 = "git.status.add";
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F16498 · GitStatusBadge
  function make16498(env) {
    return H.capture(function GitStatusBadge(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r5 = r3[0];
            r2 = r3[1];
            r4 = r2[8];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
            r4 = r4.c;
            r0 = 13;
            r4 = Reflect.apply(r4, r1, [r0]);
            r6 = arg1;
            r8 = r6.status;
            r2 = r2[9];
            r2 = Reflect.apply(r5, r1, [r2]);
            r2 = r2.useTheme;
            r2 = Reflect.apply(r2, r1, []);
            r7 = r2.colors;
            r5 = r4[0];
            r2 = r7.innerBlockBg;
            if (!(r5 === r2)) { block = 86; continue; }
            r6 = r4[1];
            block = 146; continue;
          case 86:
            r2 = r3[6];
            r5 = r2.badge;
            r2 = [];
            r2[0] = r5;
            r5 = {backgroundColor: null};
            r9 = r7.innerBlockBg;
            r5.backgroundColor = r9;
            r2[1] = r5;
            r5 = r7.innerBlockBg;
            r0 = 0;
            r4[r0] = r5;
            r0 = 1;
            r4[r0] = r2;
            r6 = r2;
          case 146:
            r2 = r4[2];
            if (!(r2 === r7)) { block = 168; continue; }
            r2 = r4[3];
            if (!(r2 === r8)) { block = 168; continue; }
            r5 = r4[4];
            block = 244; continue;
          case 168:
            r2 = "A";
            if (r8 === r2) { block = 214; continue; }
            r2 = "D";
            if (r8 === r2) { block = 207; continue; }
            r2 = "R";
            if (r8 === r2) { block = 200; continue; }
            r2 = r7.warn;
            block = 220; continue;
          case 200:
            r2 = r7.accent;
            block = 220; continue;
          case 207:
            r2 = r7.error;
            block = 220; continue;
          case 214:
            r2 = r7.success;
          case 220:
            r0 = 2;
            r4[r0] = r7;
            r0 = 3;
            r4[r0] = r8;
            r0 = 4;
            r4[r0] = r2;
            r5 = r2;
          case 244:
            r2 = r4[5];
            if (!(r2 === r5)) { block = 258; continue; }
            r7 = r4[6];
            block = 307; continue;
          case 258:
            r2 = r3[6];
            r9 = r2.badgeText;
            r2 = [];
            r2[0] = r9;
            r9 = {color: null};
            r9.color = r5;
            r2[1] = r9;
            r0 = 5;
            r4[r0] = r5;
            r0 = 6;
            r4[r0] = r2;
            r7 = r2;
          case 307:
            r2 = r4[7];
            if (!(r2 === r8)) { block = 329; continue; }
            r2 = r4[8];
            if (!(r2 === r7)) { block = 329; continue; }
            r5 = r4[9];
            block = 391; continue;
          case 329:
            r2 = r3[4];
            r10 = r2.jsx;
            r2 = r3[3];
            r9 = r2.default;
            r2 = {style: null, children: null};
            r2.style = r7;
            r2.children = r8;
            r2 = Reflect.apply(r10, r1, [r9, r2]);
            r0 = 7;
            r4[r0] = r8;
            r0 = 8;
            r4[r0] = r7;
            r0 = 9;
            r4[r0] = r2;
            r5 = r2;
          case 391:
            r2 = r4[10];
            if (!(r2 === r6)) { block = 413; continue; }
            r2 = r4[11];
            if (!(r2 === r5)) { block = 413; continue; }
            r2 = r4[12];
            block = 475; continue;
          case 413:
            r7 = r3[4];
            r8 = r7.jsx;
            r3 = r3[2];
            r7 = r3.View;
            r3 = {style: null, children: null};
            r3.style = r6;
            r3.children = r5;
            r3 = Reflect.apply(r8, r1, [r7, r3]);
            r0 = 10;
            r4[r0] = r6;
            r0 = 11;
            r4[r0] = r5;
            r0 = 12;
            r4[r0] = r3;
            r2 = r3;
          case 475:
            return r2;
        }
      }
    }, env);
  }

  // F16499 · GitSubHeader
  function make16499(env) {
    return H.capture(function GitSubHeader(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r6 = arg1;
            r5 = r3[0];
            r2 = r3[1];
            r4 = r2[8];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
            r4 = r4.c;
            r0 = 36;
            r4 = Reflect.apply(r4, r1, [r0]);
            r10 = r6.title;
            r7 = r6.subtitle;
            r14 = r6.onBack;
            r9 = r6.action;
            r6 = r2[9];
            r6 = Reflect.apply(r5, r1, [r6]);
            r6 = r6.useTheme;
            r6 = Reflect.apply(r6, r1, []);
            r11 = r6.colors;
            r6 = r2[10];
            r6 = Reflect.apply(r5, r1, [r6]);
            r6 = r6.useT;
            r6 = Reflect.apply(r6, r1, []);
            r12 = r4[0];
            r8 = r11.border;
            if (!(r12 === r8)) { block = 120; continue; }
            r8 = r4[1];
            block = 178; continue;
          case 120:
            r12 = r3[6];
            r13 = r12.subHeader;
            r12 = [];
            r12[0] = r13;
            r13 = {borderBottomColor: null};
            r15 = r11.border;
            r13.borderBottomColor = r15;
            r12[1] = r13;
            r13 = r11.border;
            r0 = 0;
            r4[r0] = r13;
            r0 = 1;
            r4[r0] = r12;
            r8 = r12;
          case 178:
            r12 = r4[2];
            if (!(r12 === r6)) { block = 192; continue; }
            r13 = r4[3];
            block = 218; continue;
          case 192:
            r12 = "git.action.backA11y";
            r12 = Reflect.apply(r6, r1, [r12]);
            r0 = 2;
            r4[r0] = r6;
            r0 = 3;
            r4[r0] = r12;
            r13 = r12;
          case 218:
            r15 = r4[4];
            r12 = r11.accent;
            if (!(r15 === r12)) { block = 237; continue; }
            r12 = r4[5];
            block = 308; continue;
          case 237:
            r15 = r3[4];
            r15 = r15.jsx;
            r2 = r2[11];
            r2 = Reflect.apply(r5, r1, [r2]);
            r5 = r2.IconArrowLeftOutline18;
            r2 = {size: 18, color: null};
            r16 = r11.accent;
            r2.color = r16;
            r2 = Reflect.apply(r15, r1, [r5, r2]);
            r5 = r11.accent;
            r0 = 4;
            r4[r0] = r5;
            r0 = 5;
            r4[r0] = r2;
            r12 = r2;
          case 308:
            r5 = r4[6];
            r2 = r11.accent;
            if (!(r5 === r2)) { block = 327; continue; }
            r15 = r4[7];
            block = 386; continue;
          case 327:
            r2 = r3[6];
            r5 = r2.backText;
            r2 = [];
            r2[0] = r5;
            r5 = {color: null};
            r16 = r11.accent;
            r5.color = r16;
            r2[1] = r5;
            r5 = r11.accent;
            r0 = 6;
            r4[r0] = r5;
            r0 = 7;
            r4[r0] = r2;
            r15 = r2;
          case 386:
            r2 = r4[8];
            if (!(r2 === r6)) { block = 400; continue; }
            r5 = r4[9];
            block = 426; continue;
          case 400:
            r2 = "git.action.back";
            r2 = Reflect.apply(r6, r1, [r2]);
            r0 = 8;
            r4[r0] = r6;
            r0 = 9;
            r4[r0] = r2;
            r5 = r2;
          case 426:
            r2 = r4[10];
            if (!(r2 === r15)) { block = 448; continue; }
            r2 = r4[11];
            if (!(r2 === r5)) { block = 448; continue; }
            r6 = r4[12];
            block = 510; continue;
          case 448:
            r2 = r3[4];
            r17 = r2.jsx;
            r2 = r3[3];
            r16 = r2.default;
            r2 = {style: null, children: null};
            r2.style = r15;
            r2.children = r5;
            r2 = Reflect.apply(r17, r1, [r16, r2]);
            r0 = 10;
            r4[r0] = r15;
            r0 = 11;
            r4[r0] = r5;
            r0 = 12;
            r4[r0] = r2;
            r6 = r2;
          case 510:
            r2 = r4[13];
            if (!(r2 === r14)) { block = 548; continue; }
            r2 = r4[14];
            if (!(r2 === r13)) { block = 548; continue; }
            r2 = r4[15];
            if (!(r2 === r12)) { block = 548; continue; }
            r2 = r4[16];
            if (!(r2 === r6)) { block = 548; continue; }
            r5 = r4[17];
            block = 658; continue;
          case 548:
            r2 = r3[4];
            r16 = r2.jsxs;
            r2 = r3[2];
            r15 = r2.Pressable;
            r2 = {style: null, onPress: null, hitSlop: 8, accessibilityRole: "button", accessibilityLabel: null, children: null};
            r17 = r3[6];
            r17 = r17.backButton;
            r2.style = r17;
            r2.onPress = r14;
            r2.accessibilityLabel = r13;
            r17 = [];
            r17[0] = r12;
            r17[1] = r6;
            r2.children = r17;
            r2 = Reflect.apply(r16, r1, [r15, r2]);
            r0 = 13;
            r4[r0] = r14;
            r0 = 14;
            r4[r0] = r13;
            r0 = 15;
            r4[r0] = r12;
            r0 = 16;
            r4[r0] = r6;
            r0 = 17;
            r4[r0] = r2;
            r5 = r2;
          case 658:
            r6 = r4[18];
            r2 = r11.text;
            if (!(r6 === r2)) { block = 677; continue; }
            r12 = r4[19];
            block = 736; continue;
          case 677:
            r2 = r3[6];
            r6 = r2.subTitle;
            r2 = [];
            r2[0] = r6;
            r6 = {color: null};
            r13 = r11.text;
            r6.color = r13;
            r2[1] = r6;
            r6 = r11.text;
            r0 = 18;
            r4[r0] = r6;
            r0 = 19;
            r4[r0] = r2;
            r12 = r2;
          case 736:
            r2 = r4[20];
            if (!(r2 === r12)) { block = 758; continue; }
            r2 = r4[21];
            if (!(r2 === r10)) { block = 758; continue; }
            r6 = r4[22];
            block = 824; continue;
          case 758:
            r2 = r3[4];
            r14 = r2.jsx;
            r2 = r3[3];
            r13 = r2.default;
            r2 = {style: null, numberOfLines: 1, ellipsizeMode: "middle", children: null};
            r2.style = r12;
            r2.children = r10;
            r2 = Reflect.apply(r14, r1, [r13, r2]);
            r0 = 20;
            r4[r0] = r12;
            r0 = 21;
            r4[r0] = r10;
            r0 = 22;
            r4[r0] = r2;
            r6 = r2;
          case 824:
            r10 = r4[23];
            r2 = r11.textMuted;
            if (!(r10 === r2)) { block = 851; continue; }
            r2 = r4[24];
            if (!(r2 === r7)) { block = 851; continue; }
            r10 = r4[25];
            block = 964; continue;
          case 851:
            r2 = null;
            if (!r7) { block = 935; continue; }
            r12 = r3[4];
            r14 = r12.jsx;
            r12 = r3[3];
            r13 = r12.default;
            r12 = {style: null, numberOfLines: 1, children: null};
            r15 = r3[6];
            r16 = r15.subSubtitle;
            r15 = [];
            r15[0] = r16;
            r16 = {color: null};
            r17 = r11.textMuted;
            r16.color = r17;
            r15[1] = r16;
            r12.style = r15;
            r12.children = r7;
            r2 = Reflect.apply(r14, r1, [r13, r12]);
          case 935:
            r11 = r11.textMuted;
            r0 = 23;
            r4[r0] = r11;
            r0 = 24;
            r4[r0] = r7;
            r0 = 25;
            r4[r0] = r2;
            r10 = r2;
          case 964:
            r2 = r4[26];
            if (!(r2 === r10)) { block = 986; continue; }
            r2 = r4[27];
            if (!(r2 === r6)) { block = 986; continue; }
            r7 = r4[28];
            block = 1070; continue;
          case 986:
            r2 = r3[4];
            r12 = r2.jsxs;
            r2 = r3[2];
            r11 = r2.View;
            r2 = {style: null, children: null};
            r13 = r3[6];
            r13 = r13.subTitleWrap;
            r2.style = r13;
            r13 = [];
            r13[0] = r6;
            r13[1] = r10;
            r2.children = r13;
            r2 = Reflect.apply(r12, r1, [r11, r2]);
            r0 = 26;
            r4[r0] = r10;
            r0 = 27;
            r4[r0] = r6;
            r0 = 28;
            r4[r0] = r2;
            r7 = r2;
          case 1070:
            r2 = r4[29];
            if (!(r2 === r9)) { block = 1084; continue; }
            r6 = r4[30];
            block = 1149; continue;
          case 1084:
            r2 = r3[4];
            r11 = r2.jsx;
            r2 = r3[2];
            r10 = r2.View;
            r2 = {style: null, children: null};
            r12 = r3[6];
            r12 = r12.subAction;
            r2.style = r12;
            r2.children = r9;
            r2 = Reflect.apply(r11, r1, [r10, r2]);
            r0 = 29;
            r4[r0] = r9;
            r0 = 30;
            r4[r0] = r2;
            r6 = r2;
          case 1149:
            r2 = r4[31];
            if (!(r2 === r8)) { block = 1187; continue; }
            r2 = r4[32];
            if (!(r2 === r7)) { block = 1187; continue; }
            r2 = r4[33];
            if (!(r2 === r6)) { block = 1187; continue; }
            r2 = r4[34];
            if (!(r2 === r5)) { block = 1187; continue; }
            r2 = r4[35];
            block = 1279; continue;
          case 1187:
            r9 = r3[4];
            r10 = r9.jsxs;
            r3 = r3[2];
            r9 = r3.View;
            r3 = {style: null, children: null};
            r3.style = r8;
            r11 = [];
            r11[0] = r5;
            r11[1] = r7;
            r11[2] = r6;
            r3.children = r11;
            r3 = Reflect.apply(r10, r1, [r9, r3]);
            r0 = 31;
            r4[r0] = r8;
            r0 = 32;
            r4[r0] = r7;
            r0 = 33;
            r4[r0] = r6;
            r0 = 34;
            r4[r0] = r5;
            r0 = 35;
            r4[r0] = r3;
            r2 = r3;
          case 1279:
            return r2;
        }
      }
    }, env);
  }

  // F16500 · GitSectionHeader
  function make16500(env) {
    return H.capture(function GitSectionHeader(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = env;
            r3 = arg1;
            r6 = r10[0];
            r2 = r10[1];
            r4 = r2[8];
            r1 = void 0;
            r4 = Reflect.apply(r6, r1, [r4]);
            r4 = r4.c;
            r0 = 14;
            r4 = Reflect.apply(r4, r1, [r0]);
            r13 = r3.title;
            r12 = r3.count;
            r5 = r3.hint;
            r3 = r3.action;
            r2 = r2[9];
            r2 = Reflect.apply(r6, r1, [r2]);
            r2 = r2.useTheme;
            r2 = Reflect.apply(r2, r1, []);
            r8 = r2.colors;
            r6 = r4[0];
            r2 = r8.textSecondary;
            if (!(r6 === r2)) { block = 100; continue; }
            r9 = r4[1];
            block = 158; continue;
          case 100:
            r2 = r10[6];
            r6 = r2.sectionTitle;
            r2 = [];
            r2[0] = r6;
            r6 = {color: null};
            r7 = r8.textSecondary;
            r6.color = r7;
            r2[1] = r6;
            r6 = r8.textSecondary;
            r0 = 0;
            r4[r0] = r6;
            r0 = 1;
            r4[r0] = r2;
            r9 = r2;
          case 158:
            r6 = r13;
            if (r12 === r1) { block = 193; continue; }
            r2 = globalThis;
            r2 = H.globalValue("HermesInternal");
            r11 = r2.concat;
            r7 = " · ";
            r2 = "";
            r6 = Reflect.apply(r11, r2, [r13, r7, r12]);
          case 193:
            r2 = r4[2];
            if (!(r2 === r9)) { block = 215; continue; }
            r2 = r4[3];
            if (!(r2 === r6)) { block = 215; continue; }
            r7 = r4[4];
            block = 277; continue;
          case 215:
            r2 = r10[4];
            r12 = r2.jsx;
            r2 = r10[3];
            r11 = r2.default;
            r2 = {style: null, children: null};
            r2.style = r9;
            r2.children = r6;
            r2 = Reflect.apply(r12, r1, [r11, r2]);
            r0 = 2;
            r4[r0] = r9;
            r0 = 3;
            r4[r0] = r6;
            r0 = 4;
            r4[r0] = r2;
            r7 = r2;
          case 277:
            r6 = r4[5];
            r2 = r8.textMuted;
            if (!(r6 === r2)) { block = 304; continue; }
            r2 = r4[6];
            if (!(r2 === r5)) { block = 304; continue; }
            r6 = r4[7];
            block = 417; continue;
          case 304:
            r2 = null;
            if (!r5) { block = 388; continue; }
            r9 = r10[4];
            r12 = r9.jsx;
            r9 = r10[3];
            r11 = r9.default;
            r9 = {style: null, numberOfLines: 1, children: null};
            r13 = r10[6];
            r14 = r13.sectionHint;
            r13 = [];
            r13[0] = r14;
            r14 = {color: null};
            r15 = r8.textMuted;
            r14.color = r15;
            r13[1] = r14;
            r9.style = r13;
            r9.children = r5;
            r2 = Reflect.apply(r12, r1, [r11, r9]);
          case 388:
            r8 = r8.textMuted;
            r0 = 5;
            r4[r0] = r8;
            r0 = 6;
            r4[r0] = r5;
            r0 = 7;
            r4[r0] = r2;
            r6 = r2;
          case 417:
            r2 = r4[8];
            if (!(r2 === r3)) { block = 431; continue; }
            r5 = r4[9];
            block = 496; continue;
          case 431:
            r2 = r10[4];
            r9 = r2.jsx;
            r2 = r10[2];
            r8 = r2.View;
            r2 = {style: null, children: null};
            r11 = r10[6];
            r11 = r11.sectionAction;
            r2.style = r11;
            r2.children = r3;
            r2 = Reflect.apply(r9, r1, [r8, r2]);
            r0 = 8;
            r4[r0] = r3;
            r0 = 9;
            r4[r0] = r2;
            r5 = r2;
          case 496:
            r2 = r4[10];
            if (!(r2 === r7)) { block = 526; continue; }
            r2 = r4[11];
            if (!(r2 === r6)) { block = 526; continue; }
            r2 = r4[12];
            if (!(r2 === r5)) { block = 526; continue; }
            r2 = r4[13];
            block = 621; continue;
          case 526:
            r3 = r10[4];
            r9 = r3.jsxs;
            r3 = r10[2];
            r8 = r3.View;
            r3 = {style: null, children: null};
            r10 = r10[6];
            r10 = r10.sectionHeader;
            r3.style = r10;
            r10 = [];
            r10[0] = r7;
            r10[1] = r6;
            r10[2] = r5;
            r3.children = r10;
            r3 = Reflect.apply(r9, r1, [r8, r3]);
            r0 = 10;
            r4[r0] = r7;
            r0 = 11;
            r4[r0] = r6;
            r0 = 12;
            r4[r0] = r5;
            r0 = 13;
            r4[r0] = r3;
            r2 = r3;
          case 621:
            return r2;
        }
      }
    }, env);
  }

  // F16501 · GitTextAction
  function make16501(env) {
    return H.capture(function GitTextAction(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = H.scope(env);
            r7 = arg1;
            r6 = r3[0];
            r5 = r3[1];
            r4 = r5[8];
            r1 = void 0;
            r4 = Reflect.apply(r6, r1, [r4]);
            r4 = r4.c;
            r0 = 12;
            r4 = Reflect.apply(r4, r1, [r0]);
            r8 = r7.label;
            r7 = r7.onPress;
            r5 = r5[9];
            r5 = Reflect.apply(r6, r1, [r5]);
            r5 = r5.useTheme;
            r5 = Reflect.apply(r5, r1, []);
            r5 = r5.colors;
            r2[0] = r5;
            r9 = r4[0];
            r6 = r5.surface;
            if (!(r9 === r6)) { block = 97; continue; }
            r6 = r4[1];
            block = 123; continue;
          case 97:
            r2 = make27045(r2);
            r9 = r5.surface;
            r0 = 0;
            r4[r0] = r9;
            r0 = 1;
            r4[r0] = r2;
            r6 = r2;
          case 123:
            r9 = r4[2];
            r2 = r5.accent;
            if (!(r9 === r2)) { block = 142; continue; }
            r9 = r4[3];
            block = 201; continue;
          case 142:
            r2 = r3[6];
            r10 = r2.textActionLabel;
            r2 = [];
            r2[0] = r10;
            r10 = {color: null};
            r11 = r5.accent;
            r10.color = r11;
            r2[1] = r10;
            r5 = r5.accent;
            r0 = 2;
            r4[r0] = r5;
            r0 = 3;
            r4[r0] = r2;
            r9 = r2;
          case 201:
            r2 = r4[4];
            if (!(r2 === r8)) { block = 223; continue; }
            r2 = r4[5];
            if (!(r2 === r9)) { block = 223; continue; }
            r5 = r4[6];
            block = 289; continue;
          case 223:
            r2 = r3[4];
            r11 = r2.jsx;
            r2 = r3[3];
            r10 = r2.default;
            r2 = {style: null, numberOfLines: 1, adjustsFontSizeToFit: true, minimumFontScale: 0.7, children: null};
            r2.style = r9;
            r2.children = r8;
            r2 = Reflect.apply(r11, r1, [r10, r2]);
            r0 = 4;
            r4[r0] = r8;
            r0 = 5;
            r4[r0] = r9;
            r0 = 6;
            r4[r0] = r2;
            r5 = r2;
          case 289:
            r2 = r4[7];
            if (!(r2 === r8)) { block = 327; continue; }
            r2 = r4[8];
            if (!(r2 === r7)) { block = 327; continue; }
            r2 = r4[9];
            if (!(r2 === r6)) { block = 327; continue; }
            r2 = r4[10];
            if (!(r2 === r5)) { block = 327; continue; }
            r2 = r4[11];
            block = 415; continue;
          case 327:
            r9 = r3[4];
            r10 = r9.jsx;
            r3 = r3[2];
            r9 = r3.Pressable;
            r3 = {onPress: null, hitSlop: 8, accessibilityRole: "button", accessibilityLabel: null, style: null, children: null};
            r3.onPress = r7;
            r3.accessibilityLabel = r8;
            r3.style = r6;
            r3.children = r5;
            r3 = Reflect.apply(r10, r1, [r9, r3]);
            r0 = 7;
            r4[r0] = r8;
            r0 = 8;
            r4[r0] = r7;
            r0 = 9;
            r4[r0] = r6;
            r0 = 10;
            r4[r0] = r5;
            r0 = 11;
            r4[r0] = r3;
            r2 = r3;
          case 415:
            return r2;
        }
      }
    }, env);
  }

  // F16502 · GitPrimaryButton
  function make16502(env) {
    return H.capture(function GitPrimaryButton(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r7 = arg1;
            r6 = r3[0];
            r5 = r3[1];
            r2 = r5[8];
            r1 = void 0;
            r2 = Reflect.apply(r6, r1, [r2]);
            r2 = r2.c;
            r0 = 21;
            r4 = Reflect.apply(r2, r1, [r0]);
            r10 = r7.label;
            r9 = r7.onPress;
            r2 = r7.disabled;
            r7 = r7.busy;
            r11 = false;
            if (r2 === r1) { block = 67; continue; }
            r11 = r2;
          case 67:
            r2 = H.scope(env);
            r2[0] = r11;
            r13 = false;
            if (r7 === r1) { block = 83; continue; }
            r13 = r7;
          case 83:
            r2[1] = r13;
            r5 = r5[9];
            r5 = Reflect.apply(r6, r1, [r5]);
            r5 = r5.useTheme;
            r5 = Reflect.apply(r5, r1, []);
            r12 = r5.colors;
            r2[2] = r12;
            r6 = r11;
            if (r11) { block = 123; continue; }
            r6 = r13;
          case 123:
            r5 = r4[0];
            if (!(r5 === r13)) { block = 145; continue; }
            r5 = r4[1];
            if (!(r5 === r6)) { block = 145; continue; }
            r8 = r4[2];
            block = 182; continue;
          case 145:
            r5 = {disabled: null, busy: null};
            r5.disabled = r6;
            r5.busy = r13;
            r0 = 0;
            r4[r0] = r13;
            r0 = 1;
            r4[r0] = r6;
            r0 = 2;
            r4[r0] = r5;
            r8 = r5;
          case 182:
            r7 = r11;
            if (r7) { block = 191; continue; }
            r7 = r13;
          case 191:
            r5 = r4[3];
            if (!(r5 === r13)) { block = 239; continue; }
            r6 = r4[4];
            r5 = r12.primary;
            if (!(r6 === r5)) { block = 239; continue; }
            r6 = r4[5];
            r5 = r12.surface;
            if (!(r6 === r5)) { block = 239; continue; }
            r5 = r4[6];
            if (!(r5 === r11)) { block = 239; continue; }
            r6 = r4[7];
            block = 292; continue;
          case 239:
            r2 = make27046(r2);
            r0 = 3;
            r4[r0] = r13;
            r5 = r12.primary;
            r0 = 4;
            r4[r0] = r5;
            r5 = r12.surface;
            r0 = 5;
            r4[r0] = r5;
            r0 = 6;
            r4[r0] = r11;
            r0 = 7;
            r4[r0] = r2;
            r6 = r2;
          case 292:
            r2 = r4[8];
            if (!(r2 === r13)) { block = 352; continue; }
            r5 = r4[9];
            r2 = r12.textMuted;
            if (!(r5 === r2)) { block = 352; continue; }
            r5 = r4[10];
            r2 = r12.white;
            if (!(r5 === r2)) { block = 352; continue; }
            r2 = r4[11];
            if (!(r2 === r11)) { block = 352; continue; }
            r2 = r4[12];
            if (!(r2 === r10)) { block = 352; continue; }
            r5 = r4[13];
            block = 534; continue;
          case 352:
            r2 = r3[4];
            r16 = r2.jsx;
            if (r13) { block = 443; continue; }
            r2 = r3[3];
            r14 = r2.default;
            r2 = r3[6];
            r2 = r2.primaryText;
            r15 = [];
            r15[0] = r2;
            if (r11) { block = 402; continue; }
            r18 = r12.white;
            block = 407; continue;
          case 402:
            r18 = r12.textMuted;
          case 407:
            r2 = {style: null, children: null};
            r17 = {color: null};
            r17.color = r18;
            r15[1] = r17;
            r2.style = r15;
            r2.children = r10;
            r2 = Reflect.apply(r16, r1, [r14, r2]);
            block = 478; continue;
          case 443:
            r14 = r3[2];
            r15 = r14.ActivityIndicator;
            r14 = {size: "small", color: null};
            r17 = r12.textMuted;
            r14.color = r17;
            r2 = Reflect.apply(r16, r1, [r15, r14]);
          case 478:
            r0 = 8;
            r4[r0] = r13;
            r13 = r12.textMuted;
            r0 = 9;
            r4[r0] = r13;
            r12 = r12.white;
            r0 = 10;
            r4[r0] = r12;
            r0 = 11;
            r4[r0] = r11;
            r0 = 12;
            r4[r0] = r10;
            r0 = 13;
            r4[r0] = r2;
            r5 = r2;
          case 534:
            r2 = r4[14];
            if (!(r2 === r10)) { block = 588; continue; }
            r2 = r4[15];
            if (!(r2 === r9)) { block = 588; continue; }
            r2 = r4[16];
            if (!(r2 === r8)) { block = 588; continue; }
            r2 = r4[17];
            if (!(r2 === r7)) { block = 588; continue; }
            r2 = r4[18];
            if (!(r2 === r6)) { block = 588; continue; }
            r2 = r4[19];
            if (!(r2 === r5)) { block = 588; continue; }
            r2 = r4[20];
            block = 698; continue;
          case 588:
            r11 = r3[4];
            r12 = r11.jsx;
            r3 = r3[2];
            r11 = r3.Pressable;
            r3 = {accessibilityRole: "button", accessibilityLabel: null, accessibilityState: null, disabled: null, onPress: null, style: null, children: null};
            r3.accessibilityLabel = r10;
            r3.accessibilityState = r8;
            r3.disabled = r7;
            r3.onPress = r9;
            r3.style = r6;
            r3.children = r5;
            r3 = Reflect.apply(r12, r1, [r11, r3]);
            r0 = 14;
            r4[r0] = r10;
            r0 = 15;
            r4[r0] = r9;
            r0 = 16;
            r4[r0] = r8;
            r0 = 17;
            r4[r0] = r7;
            r0 = 18;
            r4[r0] = r6;
            r0 = 19;
            r4[r0] = r5;
            r0 = 20;
            r4[r0] = r3;
            r2 = r3;
          case 698:
            return r2;
        }
      }
    }, env);
  }

  // F16503 · GitEmptyState
  function make16503(env) {
    return H.capture(function GitEmptyState(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = env;
            r7 = arg1;
            r8 = r10[0];
            r2 = r10[1];
            r3 = r2[8];
            r1 = void 0;
            r3 = Reflect.apply(r8, r1, [r3]);
            r3 = r3.c;
            r0 = 14;
            r4 = Reflect.apply(r3, r1, [r0]);
            r6 = r7.title;
            r5 = r7.hint;
            r3 = r7.action;
            r9 = r7.tone;
            r7 = "muted";
            if (r9 === r1) { block = 69; continue; }
            r7 = r9;
          case 69:
            r2 = r2[9];
            r2 = Reflect.apply(r8, r1, [r2]);
            r2 = r2.useTheme;
            r2 = Reflect.apply(r2, r1, []);
            r8 = r2.colors;
            r2 = "error";
            if (r7 === r2) { block = 107; continue; }
            r7 = r8.textSecondary;
            block = 112; continue;
          case 107:
            r7 = r8.error;
          case 112:
            r2 = r4[0];
            if (!(r2 === r7)) { block = 126; continue; }
            r9 = r4[1];
            block = 174; continue;
          case 126:
            r2 = r10[6];
            r11 = r2.emptyTitle;
            r2 = [];
            r2[0] = r11;
            r11 = {color: null};
            r11.color = r7;
            r2[1] = r11;
            r0 = 0;
            r4[r0] = r7;
            r0 = 1;
            r4[r0] = r2;
            r9 = r2;
          case 174:
            r2 = r4[2];
            if (!(r2 === r9)) { block = 196; continue; }
            r2 = r4[3];
            if (!(r2 === r6)) { block = 196; continue; }
            r7 = r4[4];
            block = 258; continue;
          case 196:
            r2 = r10[4];
            r12 = r2.jsx;
            r2 = r10[3];
            r11 = r2.default;
            r2 = {style: null, children: null};
            r2.style = r9;
            r2.children = r6;
            r2 = Reflect.apply(r12, r1, [r11, r2]);
            r0 = 2;
            r4[r0] = r9;
            r0 = 3;
            r4[r0] = r6;
            r0 = 4;
            r4[r0] = r2;
            r7 = r2;
          case 258:
            r6 = r4[5];
            r2 = r8.textMuted;
            if (!(r6 === r2)) { block = 285; continue; }
            r2 = r4[6];
            if (!(r2 === r5)) { block = 285; continue; }
            r6 = r4[7];
            block = 394; continue;
          case 285:
            r2 = null;
            if (!r5) { block = 365; continue; }
            r9 = r10[4];
            r12 = r9.jsx;
            r9 = r10[3];
            r11 = r9.default;
            r9 = {style: null, children: null};
            r13 = r10[6];
            r14 = r13.emptyHint;
            r13 = [];
            r13[0] = r14;
            r14 = {color: null};
            r15 = r8.textMuted;
            r14.color = r15;
            r13[1] = r14;
            r9.style = r13;
            r9.children = r5;
            r2 = Reflect.apply(r12, r1, [r11, r9]);
          case 365:
            r8 = r8.textMuted;
            r0 = 5;
            r4[r0] = r8;
            r0 = 6;
            r4[r0] = r5;
            r0 = 7;
            r4[r0] = r2;
            r6 = r2;
          case 394:
            r2 = r4[8];
            if (!(r2 === r3)) { block = 408; continue; }
            r5 = r4[9];
            block = 478; continue;
          case 408:
            r2 = null;
            if (!r3) { block = 461; continue; }
            r8 = r10[4];
            r11 = r8.jsx;
            r8 = r10[2];
            r9 = r8.View;
            r8 = {style: null, children: null};
            r12 = r10[6];
            r12 = r12.emptyAction;
            r8.style = r12;
            r8.children = r3;
            r2 = Reflect.apply(r11, r1, [r9, r8]);
          case 461:
            r0 = 8;
            r4[r0] = r3;
            r0 = 9;
            r4[r0] = r2;
            r5 = r2;
          case 478:
            r2 = r4[10];
            if (!(r2 === r7)) { block = 508; continue; }
            r2 = r4[11];
            if (!(r2 === r6)) { block = 508; continue; }
            r2 = r4[12];
            if (!(r2 === r5)) { block = 508; continue; }
            r2 = r4[13];
            block = 603; continue;
          case 508:
            r3 = r10[4];
            r9 = r3.jsxs;
            r3 = r10[2];
            r8 = r3.View;
            r3 = {style: null, children: null};
            r10 = r10[6];
            r10 = r10.empty;
            r3.style = r10;
            r10 = [];
            r10[0] = r7;
            r10[1] = r6;
            r10[2] = r5;
            r3.children = r10;
            r3 = Reflect.apply(r9, r1, [r8, r3]);
            r0 = 10;
            r4[r0] = r7;
            r0 = 11;
            r4[r0] = r6;
            r0 = 12;
            r4[r0] = r5;
            r0 = 13;
            r4[r0] = r3;
            r2 = r3;
          case 603:
            return r2;
        }
      }
    }, env);
  }

  // F16504 · GitLoadingState
  function make16504(env) {
    return H.capture(function GitLoadingState(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r3 = r9[0];
            r2 = r9[1];
            r4 = r2[8];
            r1 = void 0;
            r4 = Reflect.apply(r3, r1, [r4]);
            r4 = r4.c;
            r0 = 10;
            r4 = Reflect.apply(r4, r1, [r0]);
            r5 = arg1;
            r7 = r5.label;
            r2 = r2[9];
            r2 = Reflect.apply(r3, r1, [r2]);
            r2 = r2.useTheme;
            r2 = Reflect.apply(r2, r1, []);
            r5 = r2.colors;
            r3 = r4[0];
            r2 = r5.textMuted;
            if (!(r3 === r2)) { block = 85; continue; }
            r6 = r4[1];
            block = 146; continue;
          case 85:
            r2 = r9[4];
            r8 = r2.jsx;
            r2 = r9[2];
            r3 = r2.ActivityIndicator;
            r2 = {color: null};
            r10 = r5.textMuted;
            r2.color = r10;
            r2 = Reflect.apply(r8, r1, [r3, r2]);
            r3 = r5.textMuted;
            r0 = 0;
            r4[r0] = r3;
            r0 = 1;
            r4[r0] = r2;
            r6 = r2;
          case 146:
            r3 = r4[2];
            r2 = r5.textMuted;
            if (!(r3 === r2)) { block = 165; continue; }
            r3 = r4[3];
            block = 224; continue;
          case 165:
            r2 = r9[6];
            r8 = r2.emptyHint;
            r2 = [];
            r2[0] = r8;
            r8 = {color: null};
            r10 = r5.textMuted;
            r8.color = r10;
            r2[1] = r8;
            r5 = r5.textMuted;
            r0 = 2;
            r4[r0] = r5;
            r0 = 3;
            r4[r0] = r2;
            r3 = r2;
          case 224:
            r2 = r4[4];
            if (!(r2 === r7)) { block = 246; continue; }
            r2 = r4[5];
            if (!(r2 === r3)) { block = 246; continue; }
            r5 = r4[6];
            block = 308; continue;
          case 246:
            r2 = r9[4];
            r10 = r2.jsx;
            r2 = r9[3];
            r8 = r2.default;
            r2 = {style: null, children: null};
            r2.style = r3;
            r2.children = r7;
            r2 = Reflect.apply(r10, r1, [r8, r2]);
            r0 = 4;
            r4[r0] = r7;
            r0 = 5;
            r4[r0] = r3;
            r0 = 6;
            r4[r0] = r2;
            r5 = r2;
          case 308:
            r2 = r4[7];
            if (!(r2 === r6)) { block = 330; continue; }
            r2 = r4[8];
            if (!(r2 === r5)) { block = 330; continue; }
            r2 = r4[9];
            block = 414; continue;
          case 330:
            r3 = r9[4];
            r8 = r3.jsxs;
            r3 = r9[2];
            r7 = r3.View;
            r3 = {style: null, children: null};
            r9 = r9[6];
            r9 = r9.empty;
            r3.style = r9;
            r9 = [];
            r9[0] = r6;
            r9[1] = r5;
            r3.children = r9;
            r3 = Reflect.apply(r8, r1, [r7, r3]);
            r0 = 7;
            r4[r0] = r6;
            r0 = 8;
            r4[r0] = r5;
            r0 = 9;
            r4[r0] = r3;
            r2 = r3;
          case 414:
            return r2;
        }
      }
    }, env);
  }

  // F16505 · sourceText
  function make16505(env) {
    return H.capture(function sourceText(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const get_translate = value4.translate;
      const value5 = value2[6];
      const value6 = value(value5);
      const get_MESSAGES = value6.MESSAGES;
      const value7 = value2[7];
      const value8 = value(value7);
      const get_SOURCE_LANGUAGE = value8.SOURCE_LANGUAGE;
      return get_translate(get_MESSAGES, get_SOURCE_LANGUAGE, arg1, arg2);
    }, env);
  }

  // F27045 · t1
  function make27045(env) {
    return H.capture(function t1(arg1) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p;
      r0 = r0[6];
      r2 = r0.textAction;
      r0 = [];
      r0[0] = r2;
      if (r1) {
        r3 = env;
        r2 = {backgroundColor: null};
        r3 = r3[0];
        r3 = r3.surface;
        r2.backgroundColor = r3;
        r1 = r2;
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F27046 · t6
  function make27046(env) {
    return H.capture(function t6(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r1 = arg1;
            r6 = r1.pressed;
            r1 = env.p;
            r3 = r1[6];
            r2 = r3.primary;
            r1 = [];
            r1[0] = r2;
            r5 = r4[0];
            if (r5) { block = 56; continue; }
            r2 = r4[1];
            if (r2) { block = 56; continue; }
            r2 = r4[2];
            r7 = r2.primary;
            block = 65; continue;
          case 56:
            r2 = r4[2];
            r7 = r2.surface;
          case 65:
            r2 = {backgroundColor: null};
            r2.backgroundColor = r7;
            r1[1] = r2;
            r2 = null;
            if (!r6) { block = 103; continue; }
            r2 = null;
            if (r5) { block = 103; continue; }
            r4 = r4[1];
            r2 = null;
            if (r4) { block = 103; continue; }
            r2 = r3.pressed;
          case 103:
            r1[2] = r2;
            return r1;
        }
      }
    }, env);
  }

  return make2379(void 0);
};
