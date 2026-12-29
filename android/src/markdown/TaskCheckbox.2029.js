// Metro 2029 · TaskCheckbox
module.exports = function(H) {
  // F2030
  function make2030(env) {
    return H.capture(function module2029(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[7] = make14356(scope);
      scope[9] = make14358(scope);
      scope[10] = make14359(scope);
      scope[11] = make14360(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.MarkdownTable = void 0;
      exports.renderItems = make14357(scope);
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
      const get_default4 = value4.default;
      const get_memo = get_default4.memo;
      const fn_MarkdownTableInner = make14361(scope);
      const value13 = Reflect.apply(get_memo, get_default4, [fn_MarkdownTableInner]);
      exports.MarkdownTable = value13;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value14 = {flexFill: null, listRow: null, listBullet: null, listBulletDot: null, listBulletDotHollow: null, listBulletDotSquare: null, nestedList: null, taskRow: null, taskBox: null, taskChecked: null, tableRow: null, tableContent: null, tableCell: null, tableTh: null, tableTd: null, tableHeadText: null, tableCellText: null, tableToolbar: null, tableToolbarActions: null, tableActionText: null};
      const value15 = {flex: 1};
      value14.flexFill = value15;
      const value16 = {flexDirection: "row", alignItems: "flex-start"};
      value14.listRow = value16;
      const value17 = {minWidth: 22, fontSize: 16, lineHeight: 28, marginRight: 6};
      value14.listBullet = value17;
      const value18 = {width: 5, height: 5, borderRadius: 3, marginTop: 11, marginLeft: 8, marginRight: 15};
      value14.listBulletDot = value18;
      const value19 = {width: 7, height: 7, borderRadius: 4, borderWidth: 1, marginTop: 10};
      value14.listBulletDotHollow = value19;
      const value20 = {width: 6, height: 6, borderRadius: 0, marginTop: 10};
      value14.listBulletDotSquare = value20;
      const value21 = {paddingLeft: 18};
      value14.nestedList = value21;
      const value22 = {flexDirection: "row", alignItems: "flex-start"};
      value14.taskRow = value22;
      const value23 = {width: 16, height: 16, borderRadius: 4, borderWidth: 1, marginRight: 8, marginTop: 6};
      value14.taskBox = value23;
      const value24 = {width: 16, height: 16, borderRadius: 4, marginRight: 8, marginTop: 6, alignItems: "center", justifyContent: "center"};
      value14.taskChecked = value24;
      const value25 = {flexDirection: "row", alignItems: "stretch"};
      value14.tableRow = value25;
      const value26 = {minWidth: "100%"};
      value14.tableContent = value26;
      const value27 = {flex: 1, borderBottomWidth: 1, paddingHorizontal: 16};
      value14.tableCell = value27;
      const value28 = {paddingVertical: 10};
      value14.tableTh = value28;
      const value29 = {paddingVertical: 8};
      value14.tableTd = value29;
      const value30 = {fontSize: 13, lineHeight: 18, fontWeight: "600"};
      value14.tableHeadText = value30;
      const value31 = {fontSize: 13, lineHeight: 22};
      value14.tableCellText = value31;
      const value32 = {flexDirection: "row", justifyContent: "flex-end", marginBottom: 4};
      value14.tableToolbar = value32;
      const value33 = {flexDirection: "row", alignItems: "center", gap: 14};
      value14.tableToolbarActions = value33;
      const value34 = {fontSize: 12};
      value14.tableActionText = value34;
      const value35 = Reflect.apply(get_create, get_StyleSheet, [value14]);
      scope[8] = value35;
      return void 0;
    }, env);
  }

  // F14356 · TaskCheckbox
  function make14356(env) {
    return H.capture(function TaskCheckbox(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r3 = env;
      r10 = r3[0];
      r9 = r3[1];
      r2 = r9[7];
      r1 = void 0;
      r2 = Reflect.apply(r10, r1, [r2]);
      r2 = r2.c;
      r0 = 7;
      r4 = Reflect.apply(r2, r1, [r0]);
      r2 = arg1;
      r2 = r2.checked;
      r5 = r9[8];
      r5 = Reflect.apply(r10, r1, [r5]);
      r5 = r5.useTheme;
      r5 = Reflect.apply(r5, r1, []);
      r6 = r5.colors;
      if (!(r2)) {
        r5 = r4[5];
        r2 = r6.border;
        if (!(!(r5 === r2))) {
          r2 = r4[6];
        } else {
          r5 = r3[6];
          r8 = r5.jsx;
          r5 = r3[3];
          r7 = r5.View;
          r5 = {style: null};
          r11 = r3[8];
          r12 = r11.taskBox;
          r11 = [];
          r11[0] = r12;
          r12 = {borderColor: null};
          r13 = r6.border;
          r12.borderColor = r13;
          r11[1] = r12;
          r5.style = r11;
          r5 = Reflect.apply(r8, r1, [r7, r5]);
          r7 = r6.border;
          r0 = 5;
          r4[r0] = r7;
          r0 = 6;
          r4[r0] = r5;
          r2 = r5;
        }
        return r2;
      }
      r5 = r4[0];
      r2 = r6.primary;
      if (!(!(r5 === r2))) {
        r5 = r4[1];
      } else {
        r2 = r3[8];
        r7 = r2.taskChecked;
        r2 = [];
        r2[0] = r7;
        r7 = {backgroundColor: null};
        r8 = r6.primary;
        r7.backgroundColor = r8;
        r2[1] = r7;
        r6 = r6.primary;
        r0 = 0;
        r4[r0] = r6;
        r0 = 1;
        r4[r0] = r2;
        r5 = r2;
      }
      r6 = r4[2];
      r2 = globalThis;
      r8 = H.globalValue("Symbol");
      r7 = r8.for;
      r2 = "react.memo_cache_sentinel";
      r2 = Reflect.apply(r7, r8, [r2]);
      if (!(r6 === r2)) {
        r8 = r4[2];
      } else {
        r2 = r3[6];
        r7 = r2.jsx;
        r2 = r9[9];
        r2 = Reflect.apply(r10, r1, [r2]);
        r6 = r2.IconCheckOutline16;
        r2 = {size: 12, color: null};
        r9 = r9[10];
        r9 = Reflect.apply(r10, r1, [r9]);
        r9 = r9.ink;
        r9 = r9.onDark;
        r2.color = r9;
        r2 = Reflect.apply(r7, r1, [r6, r2]);
        r0 = 2;
        r4[r0] = r2;
        r8 = r2;
      }
      r2 = r4[3];
      if (!(!(r2 === r5))) {
        r2 = r4[4];
      } else {
        r6 = r3[6];
        r7 = r6.jsx;
        r3 = r3[3];
        r6 = r3.View;
        r3 = {style: null, children: null};
        r3.style = r5;
        r3.children = r8;
        r3 = Reflect.apply(r7, r1, [r6, r3]);
        r0 = 3;
        r4[r0] = r5;
        r0 = 4;
        r4[r0] = r3;
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F14357 · renderItems
  function make14357(env) {
    return H.capture(function renderItems(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = H.scope(env);
      r3 = arg2;
      r2[0] = r3;
      r3 = arg3;
      r2[1] = r3;
      r3 = arg4;
      r2[2] = r3;
      r3 = arg5;
      r2[3] = r3;
      r3 = arguments[5];
      r1 = void 0;
      if (!(!(r3 === r1))) {
        r3 = 1;
      }
      r2[4] = r3;
      r3 = arguments[6];
      if (!(!(r3 === r1))) {
        r3 = 16;
      }
      r4 = arg1;
      r2[5] = r3;
      r3 = arguments[7];
      r2[6] = r3;
      r3 = r4.map;
      r2 = make25106(r2);
      r2 = Reflect.apply(r3, r4, [r2]);
      return r2;
    }, env);
  }

  // F14358 · _temp
  function make14358(env) {
    return H.capture(function _temp() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[15];
      const value4 = value(value3);
      const get_hydrateTableWrapPreference = value4.hydrateTableWrapPreference;
      get_hydrateTableWrapPreference();
      return void 0;
    }, env);
  }

  // F14359 · _temp2
  function make14359(env) {
    return H.capture(function _temp2(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[12];
      const value4 = value(value3);
      const get_hasInlineMath = value4.hasInlineMath;
      const value5 = value2[11];
      const value6 = value(value5);
      const get_tokenize = value6.tokenize;
      const value7 = get_tokenize(arg1);
      return get_hasInlineMath(value7);
    }, env);
  }

  // F14360 · _temp3
  function make14360(env) {
    return H.capture(function _temp3(arg1) {
      const get_some = arg1.some;
      const value = env[10];
      return Reflect.apply(get_some, arg1, [value]);
    }, env);
  }

  // F14361 · MarkdownTableInner
  function make14361(env) {
    return H.capture(function MarkdownTableInner(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r4 = H.scope(env);
            r7 = arg1;
            r21 = r5[0];
            r20 = r5[1];
            r6 = r20[7];
            r1 = void 0;
            r6 = Reflect.apply(r21, r1, [r6]);
            r6 = r6.c;
            r0 = 76;
            r6 = Reflect.apply(r6, r1, [r0]);
            r14 = r7.header;
            r12 = r7.rows;
            r26 = r7.align;
            r4[0] = r26;
            r11 = r7.theme;
            r4[1] = r11;
            r15 = r7.marginBottom;
            r24 = r7.index;
            r4[2] = r24;
            r25 = r7.highlight;
            r4[3] = r25;
            r7 = r20[14];
            r7 = Reflect.apply(r21, r1, [r7]);
            r7 = r7.useT;
            r23 = Reflect.apply(r7, r1, []);
            r7 = r5[2];
            r8 = r7.useState;
            r2 = false;
            r9 = Reflect.apply(r8, r1, [r2]);
            r10 = r9;
            r8 = H.begin(r10);
            r9 = r10;
            step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
            r13 = r8;
            r2 = r13 === r1;
            r13 = void 0;
            if (r2) { block = 159; continue; }
            r13 = r9;
          case 159:
            r9 = void 0;
            if (r2) { block = 189; continue; }
            step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
            r16 = r8;
            r3 = r16 === r1;
            r9 = void 0;
            r2 = r3;
            if (r3) { block = 189; continue; }
            r9 = r10;
            r2 = r3;
          case 189:
            r4[4] = r9;
            if (r2) { block = 199; continue; }
            H.close(r8, false);
          case 199:
            r16 = r7.useSyncExternalStore;
            r8 = r20[15];
            r8 = Reflect.apply(r21, r1, [r8]);
            r10 = r8.subscribeTableWrapPreference;
            r8 = r20[15];
            r8 = Reflect.apply(r21, r1, [r8]);
            r9 = r8.getTableWrapPreference;
            r8 = r20[15];
            r8 = Reflect.apply(r21, r1, [r8]);
            r8 = r8.getTableWrapPreference;
            r10 = Reflect.apply(r16, r1, [r10, r9, r8]);
            r4[5] = r10;
            r16 = r6[0];
            r8 = globalThis;
            r18 = H.globalValue("Symbol");
            r9 = r18.for;
            r17 = "react.memo_cache_sentinel";
            r9 = Reflect.apply(r9, r18, [r17]);
            if (r16 === r9) { block = 297; continue; }
            r16 = r6[0];
            block = 310; continue;
          case 297:
            r9 = [];
            r0 = 0;
            r6[r0] = r9;
            r16 = r9;
          case 310:
            r9 = r7.useEffect;
            r7 = r5[9];
            r7 = Reflect.apply(r9, r1, [r7, r16]);
            r7 = r20[13];
            r7 = Reflect.apply(r21, r1, [r7]);
            r7 = r7.useMarkdownHorizontalScrollGesture;
            r18 = Reflect.apply(r7, r1, []);
            r7 = r6[1];
            if (!(r7 === r14)) { block = 366; continue; }
            r7 = r6[2];
            if (!(r7 === r12)) { block = 366; continue; }
            r16 = r6[3];
            block = 435; continue;
          case 366:
            r7 = r20[16];
            r7 = Reflect.apply(r21, r1, [r7]);
            r9 = r7.tableColumnWidths;
            r7 = r20[16];
            r7 = Reflect.apply(r21, r1, [r7]);
            r7 = r7.tableMatrix;
            r7 = Reflect.apply(r7, r1, [r14, r12]);
            r0 = 32;
            r7 = Reflect.apply(r9, r1, [r7, r0]);
            r0 = 1;
            r6[r0] = r14;
            r0 = 2;
            r6[r0] = r12;
            r0 = 3;
            r6[r0] = r7;
            r16 = r7;
          case 435:
            r4[6] = r16;
            r7 = r6[4];
            if (!(r7 === r14)) { block = 461; continue; }
            r7 = r6[5];
            if (!(r7 === r12)) { block = 461; continue; }
            r7 = r6[6];
            block = 520; continue;
          case 461:
            r9 = r20[16];
            r9 = Reflect.apply(r21, r1, [r9]);
            r9 = r9.tableMatrix;
            r22 = Reflect.apply(r9, r1, [r14, r12]);
            r19 = r22.some;
            r9 = r5[11];
            r9 = Reflect.apply(r19, r22, [r9]);
            r0 = 4;
            r6[r0] = r14;
            r0 = 5;
            r6[r0] = r12;
            r0 = 6;
            r6[r0] = r9;
            r7 = r9;
          case 520:
            r19 = r10;
            if (!r19) { block = 529; continue; }
            r19 = !r7;
          case 529:
            r4[7] = r19;
            r7 = r16.length;
            r0 = 0;
            r2 = r7 > r0;
            if (!r2) { block = 559; continue; }
            r7 = r16.length;
            r0 = 3;
            r2 = r7 <= r0;
          case 559:
            r7 = r6[7];
            if (!(r7 === r26)) { block = 624; continue; }
            r7 = r6[8];
            if (!(r7 === r19)) { block = 624; continue; }
            r7 = r6[9];
            if (!(r7 === r14)) { block = 624; continue; }
            r7 = r6[10];
            if (!(r7 === r25)) { block = 624; continue; }
            r7 = r6[11];
            if (!(r7 === r24)) { block = 624; continue; }
            r7 = r6[12];
            if (!(r7 === r11)) { block = 624; continue; }
            r7 = r6[13];
            if (!(r7 === r16)) { block = 624; continue; }
            r9 = r6[14];
            block = 804; continue;
          case 624:
            r7 = r6[15];
            if (!(r7 === r26)) { block = 678; continue; }
            r7 = r6[16];
            if (!(r7 === r19)) { block = 678; continue; }
            r7 = r6[17];
            if (!(r7 === r25)) { block = 678; continue; }
            r7 = r6[18];
            if (!(r7 === r24)) { block = 678; continue; }
            r7 = r6[19];
            if (!(r7 === r11)) { block = 678; continue; }
            r7 = r6[20];
            if (!(r7 === r16)) { block = 678; continue; }
            r22 = r6[21];
            block = 735; continue;
          case 678:
            r7 = make25107(r4);
            r0 = 15;
            r6[r0] = r26;
            r0 = 16;
            r6[r0] = r19;
            r0 = 17;
            r6[r0] = r25;
            r0 = 18;
            r6[r0] = r24;
            r0 = 19;
            r6[r0] = r11;
            r0 = 20;
            r6[r0] = r16;
            r0 = 21;
            r6[r0] = r7;
            r22 = r7;
          case 735:
            r7 = r14.map;
            r7 = Reflect.apply(r7, r14, [r22]);
            r0 = 7;
            r6[r0] = r26;
            r0 = 8;
            r6[r0] = r19;
            r0 = 9;
            r6[r0] = r14;
            r0 = 10;
            r6[r0] = r25;
            r0 = 11;
            r6[r0] = r24;
            r0 = 12;
            r6[r0] = r11;
            r0 = 13;
            r6[r0] = r16;
            r0 = 14;
            r6[r0] = r7;
            r9 = r7;
          case 804:
            r7 = r6[22];
            if (!(r7 === r9)) { block = 818; continue; }
            r22 = r6[23];
            block = 883; continue;
          case 818:
            r7 = r5[6];
            r28 = r7.jsx;
            r7 = r5[3];
            r27 = r7.View;
            r7 = {style: null, children: null};
            r29 = r5[8];
            r29 = r29.tableRow;
            r7.style = r29;
            r7.children = r9;
            r7 = Reflect.apply(r28, r1, [r27, r7]);
            r0 = 22;
            r6[r0] = r9;
            r0 = 23;
            r6[r0] = r7;
            r22 = r7;
          case 883:
            r7 = r6[24];
            if (!(r7 === r26)) { block = 948; continue; }
            r7 = r6[25];
            if (!(r7 === r19)) { block = 948; continue; }
            r7 = r6[26];
            if (!(r7 === r25)) { block = 948; continue; }
            r7 = r6[27];
            if (!(r7 === r24)) { block = 948; continue; }
            r7 = r6[28];
            if (!(r7 === r12)) { block = 948; continue; }
            r7 = r6[29];
            if (!(r7 === r11)) { block = 948; continue; }
            r7 = r6[30];
            if (!(r7 === r16)) { block = 948; continue; }
            r9 = r6[31];
            block = 1128; continue;
          case 948:
            r7 = r6[32];
            if (!(r7 === r26)) { block = 1002; continue; }
            r7 = r6[33];
            if (!(r7 === r19)) { block = 1002; continue; }
            r7 = r6[34];
            if (!(r7 === r25)) { block = 1002; continue; }
            r7 = r6[35];
            if (!(r7 === r24)) { block = 1002; continue; }
            r7 = r6[36];
            if (!(r7 === r11)) { block = 1002; continue; }
            r7 = r6[37];
            if (!(r7 === r16)) { block = 1002; continue; }
            r27 = r6[38];
            block = 1059; continue;
          case 1002:
            r7 = make25108(r4);
            r0 = 32;
            r6[r0] = r26;
            r0 = 33;
            r6[r0] = r19;
            r0 = 34;
            r6[r0] = r25;
            r0 = 35;
            r6[r0] = r24;
            r0 = 36;
            r6[r0] = r11;
            r0 = 37;
            r6[r0] = r16;
            r0 = 38;
            r6[r0] = r7;
            r27 = r7;
          case 1059:
            r7 = r12.map;
            r7 = Reflect.apply(r7, r12, [r27]);
            r0 = 24;
            r6[r0] = r26;
            r0 = 25;
            r6[r0] = r19;
            r0 = 26;
            r6[r0] = r25;
            r0 = 27;
            r6[r0] = r24;
            r0 = 28;
            r6[r0] = r12;
            r0 = 29;
            r6[r0] = r11;
            r0 = 30;
            r6[r0] = r16;
            r0 = 31;
            r6[r0] = r7;
            r9 = r7;
          case 1128:
            r7 = r6[39];
            if (!(r7 === r22)) { block = 1150; continue; }
            r7 = r6[40];
            if (!(r7 === r9)) { block = 1150; continue; }
            r16 = r6[41];
            block = 1234; continue;
          case 1150:
            r7 = r5[6];
            r25 = r7.jsxs;
            r7 = r5[3];
            r24 = r7.View;
            r7 = {style: null, children: null};
            r26 = r5[8];
            r26 = r26.tableContent;
            r7.style = r26;
            r26 = [];
            r26[0] = r22;
            r26[1] = r9;
            r7.children = r26;
            r7 = Reflect.apply(r25, r1, [r24, r7]);
            r0 = 39;
            r6[r0] = r22;
            r0 = 40;
            r6[r0] = r9;
            r0 = 41;
            r6[r0] = r7;
            r16 = r7;
          case 1234:
            r7 = r6[42];
            if (!(r7 === r15)) { block = 1248; continue; }
            r7 = r6[43];
            block = 1275; continue;
          case 1248:
            r9 = {marginBottom: null};
            r9.marginBottom = r15;
            r0 = 42;
            r6[r0] = r15;
            r0 = 43;
            r6[r0] = r9;
            r7 = r9;
          case 1275:
            r15 = r6[44];
            r22 = H.globalValue("Symbol");
            r9 = r22.for;
            r9 = Reflect.apply(r9, r22, [r17]);
            if (r15 === r9) { block = 1305; continue; }
            r28 = r6[44];
            block = 1320; continue;
          case 1305:
            r9 = make25109(r4);
            r0 = 44;
            r6[r0] = r9;
            r28 = r9;
          case 1320:
            r15 = r6[45];
            r9 = r11.link;
            if (!(r15 === r9)) { block = 1340; continue; }
            r24 = r6[46];
            block = 1401; continue;
          case 1340:
            r9 = r5[8];
            r15 = r9.tableActionText;
            r9 = [];
            r9[0] = r15;
            r15 = {color: null};
            r22 = r11.link;
            r15.color = r22;
            r9[1] = r15;
            r15 = r11.link;
            r0 = 45;
            r6[r0] = r15;
            r0 = 46;
            r6[r0] = r9;
            r24 = r9;
          case 1401:
            r9 = r6[47];
            if (!(r9 === r23)) { block = 1415; continue; }
            r15 = r6[48];
            block = 1441; continue;
          case 1415:
            r9 = "chat.table.open";
            r9 = Reflect.apply(r23, r1, [r9]);
            r0 = 47;
            r6[r0] = r23;
            r0 = 48;
            r6[r0] = r9;
            r15 = r9;
          case 1441:
            r9 = r6[49];
            if (!(r9 === r24)) { block = 1463; continue; }
            r9 = r6[50];
            if (!(r9 === r15)) { block = 1463; continue; }
            r22 = r6[51];
            block = 1563; continue;
          case 1463:
            r27 = r5[6];
            r26 = r27.jsx;
            r9 = r5[3];
            r25 = r9.Pressable;
            r9 = {onPress: null, hitSlop: 10, accessibilityRole: "button", children: null};
            r9.onPress = r28;
            r29 = r27.jsx;
            r27 = r5[4];
            r28 = r27.default;
            r27 = {style: null, children: null};
            r27.style = r24;
            r27.children = r15;
            r27 = Reflect.apply(r29, r1, [r28, r27]);
            r9.children = r27;
            r9 = Reflect.apply(r26, r1, [r25, r9]);
            r0 = 49;
            r6[r0] = r24;
            r0 = 50;
            r6[r0] = r15;
            r0 = 51;
            r6[r0] = r9;
            r22 = r9;
          case 1563:
            r9 = r6[52];
            if (!(r9 === r2)) { block = 1624; continue; }
            r9 = r6[53];
            if (!(r9 === r23)) { block = 1624; continue; }
            r15 = r6[54];
            r9 = r11.link;
            if (!(r15 === r9)) { block = 1624; continue; }
            r15 = r6[55];
            r9 = r11.listBullet;
            if (!(r15 === r9)) { block = 1624; continue; }
            r9 = r6[56];
            if (!(r9 === r10)) { block = 1624; continue; }
            r15 = r6[57];
            block = 1851; continue;
          case 1624:
            r9 = null;
            if (!r2) { block = 1794; continue; }
            r27 = r5[6];
            r26 = r27.jsx;
            r24 = r5[3];
            r25 = r24.Pressable;
            r24 = {onPress: null, hitSlop: 10, accessibilityRole: "button", accessibilityState: null, accessibilityLabel: null, children: null};
            r28 = make25110(r4);
            r24.onPress = r28;
            r28 = {selected: null};
            r28.selected = r10;
            r24.accessibilityState = r28;
            r30 = "chat.markdown.wrap";
            r28 = Reflect.apply(r23, r1, [r30]);
            r24.accessibilityLabel = r28;
            r29 = r27.jsx;
            r27 = r5[4];
            r28 = r27.default;
            r27 = r5[8];
            r27 = r27.tableActionText;
            r31 = [];
            r31[0] = r27;
            if (r10) { block = 1739; continue; }
            r33 = r11.listBullet;
            block = 1745; continue;
          case 1739:
            r33 = r11.link;
          case 1745:
            r27 = {style: null, children: null};
            r32 = {color: null};
            r32.color = r33;
            r31[1] = r32;
            r27.style = r31;
            r30 = Reflect.apply(r23, r1, [r30]);
            r27.children = r30;
            r27 = Reflect.apply(r29, r1, [r28, r27]);
            r24.children = r27;
            r9 = Reflect.apply(r26, r1, [r25, r24]);
          case 1794:
            r0 = 52;
            r6[r0] = r2;
            r0 = 53;
            r6[r0] = r23;
            r23 = r11.link;
            r0 = 54;
            r6[r0] = r23;
            r23 = r11.listBullet;
            r0 = 55;
            r6[r0] = r23;
            r0 = 56;
            r6[r0] = r10;
            r0 = 57;
            r6[r0] = r9;
            r15 = r9;
          case 1851:
            r9 = r6[58];
            if (!(r9 === r22)) { block = 1873; continue; }
            r9 = r6[59];
            if (!(r9 === r15)) { block = 1873; continue; }
            r10 = r6[60];
            block = 1993; continue;
          case 1873:
            r26 = r5[6];
            r24 = r26.jsx;
            r25 = r5[3];
            r23 = r25.View;
            r9 = {style: null, children: null};
            r28 = r5[8];
            r27 = r28.tableToolbar;
            r9.style = r27;
            r27 = r26.jsxs;
            r26 = r25.View;
            r25 = {style: null, children: null};
            r28 = r28.tableToolbarActions;
            r25.style = r28;
            r28 = [];
            r28[0] = r22;
            r28[1] = r15;
            r25.children = r28;
            r25 = Reflect.apply(r27, r1, [r26, r25]);
            r9.children = r25;
            r9 = Reflect.apply(r24, r1, [r23, r9]);
            r0 = 58;
            r6[r0] = r22;
            r0 = 59;
            r6[r0] = r15;
            r0 = 60;
            r6[r0] = r9;
            r10 = r9;
          case 1993:
            r9 = r6[61];
            if (!(r9 === r19)) { block = 2023; continue; }
            r9 = r6[62];
            if (!(r9 === r18)) { block = 2023; continue; }
            r9 = r6[63];
            if (!(r9 === r16)) { block = 2023; continue; }
            r9 = r6[64];
            block = 2139; continue;
          case 2023:
            r15 = r16;
            if (r19) { block = 2108; continue; }
            r23 = r5[6];
            r22 = r23.jsx;
            r20 = r20[17];
            r20 = Reflect.apply(r21, r1, [r20]);
            r21 = r20.GestureDetector;
            r20 = {gesture: null, children: null};
            r20.gesture = r18;
            r25 = r23.jsx;
            r23 = r5[3];
            r24 = r23.ScrollView;
            r23 = {horizontal: true, showsHorizontalScrollIndicator: false, children: null};
            r23.children = r16;
            r23 = Reflect.apply(r25, r1, [r24, r23]);
            r20.children = r23;
            r15 = Reflect.apply(r22, r1, [r21, r20]);
          case 2108:
            r0 = 61;
            r6[r0] = r19;
            r0 = 62;
            r6[r0] = r18;
            r0 = 63;
            r6[r0] = r16;
            r0 = 64;
            r6[r0] = r15;
            r9 = r15;
          case 2139:
            r15 = r6[65];
            r16 = H.globalValue("Symbol");
            r8 = r16.for;
            r8 = Reflect.apply(r8, r16, [r17]);
            if (r15 === r8) { block = 2169; continue; }
            r17 = r6[65];
            block = 2184; continue;
          case 2169:
            r4 = make25111(r4);
            r0 = 65;
            r6[r0] = r4;
            r17 = r4;
          case 2184:
            r4 = r6[66];
            if (!(r4 === r14)) { block = 2222; continue; }
            r4 = r6[67];
            if (!(r4 === r13)) { block = 2222; continue; }
            r4 = r6[68];
            if (!(r4 === r12)) { block = 2222; continue; }
            r4 = r6[69];
            if (!(r4 === r11)) { block = 2222; continue; }
            r8 = r6[70];
            block = 2314; continue;
          case 2222:
            r4 = r5[6];
            r16 = r4.jsx;
            r4 = r5[5];
            r15 = r4.default;
            r4 = {visible: null, header: null, rows: null, theme: null, onClose: null};
            r4.visible = r13;
            r4.header = r14;
            r4.rows = r12;
            r4.theme = r11;
            r4.onClose = r17;
            r4 = Reflect.apply(r16, r1, [r15, r4]);
            r0 = 66;
            r6[r0] = r14;
            r0 = 67;
            r6[r0] = r13;
            r0 = 68;
            r6[r0] = r12;
            r0 = 69;
            r6[r0] = r11;
            r0 = 70;
            r6[r0] = r4;
            r8 = r4;
          case 2314:
            r4 = r6[71];
            if (!(r4 === r10)) { block = 2352; continue; }
            r4 = r6[72];
            if (!(r4 === r9)) { block = 2352; continue; }
            r4 = r6[73];
            if (!(r4 === r8)) { block = 2352; continue; }
            r4 = r6[74];
            if (!(r4 === r7)) { block = 2352; continue; }
            r4 = r6[75];
            block = 2444; continue;
          case 2352:
            r11 = r5[6];
            r12 = r11.jsxs;
            r5 = r5[3];
            r11 = r5.View;
            r5 = {style: null, children: null};
            r5.style = r7;
            r13 = [];
            r13[0] = r10;
            r13[1] = r9;
            r13[2] = r8;
            r5.children = r13;
            r5 = Reflect.apply(r12, r1, [r11, r5]);
            r0 = 71;
            r6[r0] = r10;
            r0 = 72;
            r6[r0] = r9;
            r0 = 73;
            r6[r0] = r8;
            r0 = 74;
            r6[r0] = r7;
            r0 = 75;
            r6[r0] = r5;
            r4 = r5;
          case 2444:
            return r4;
        }
      }
    }, env);
  }

  // F25106
  function make25106(env) {
    return H.capture(function fn25106(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56;
      r25 = env;
      r20 = arg1;
      r33 = arg2;
      r10 = r25[2];
      r22 = globalThis;
      r8 = H.globalValue("HermesInternal");
      r9 = r8.concat;
      r8 = "-";
      r26 = "";
      r11 = Reflect.apply(r9, r26, [r10, r8, r33]);
      r8 = r20.children;
      r4 = !r8;
      r5 = !r4;
      if (r5) {
        r8 = r20.children;
        r8 = r8.length;
        r0 = 0;
        r5 = r8 > r0;
      }
      r42 = {fontSize: null, lineHeight: null, color: null};
      r19 = r25[5];
      r42.fontSize = r19;
      r9 = H.globalValue("Math");
      r8 = r9.round;
      r2 = 1.75;
      r0 = r19 * r2;
      r8 = Reflect.apply(r8, r9, [r0]);
      r42.lineHeight = r8;
      r23 = r25[1];
      r8 = r23.text;
      r42.color = r8;
      r16 = env.p;
      r39 = r16[0];
      r32 = r16[1];
      r8 = r32[11];
      r4 = void 0;
      r8 = Reflect.apply(r39, r4, [r8]);
      r9 = r8.tokenize;
      r8 = r20.text;
      r36 = Reflect.apply(r9, r4, [r8]);
      r8 = r32[12];
      r8 = Reflect.apply(r39, r4, [r8]);
      r8 = r8.hasInlineMedia;
      r17 = Reflect.apply(r8, r4, [r36]);
      r21 = r25[3];
      r1 = 3;
      r3 = r21 % r1;
      r0 = 1;
      r8 = "transparent";
      if (!(r3 === r0)) {
        r8 = r23.listBullet;
      }
      r31 = {backgroundColor: null, borderColor: null};
      r31.backgroundColor = r8;
      r8 = r23.listBullet;
      r31.borderColor = r8;
      r14 = r16[6];
      r10 = r14.jsxs;
      r8 = r16[3];
      r9 = r8.View;
      r15 = r14.jsxs;
      r13 = r8.View;
      r12 = {style: null, children: null};
      r18 = r16[8];
      r24 = r18.listRow;
      r12.style = r24;
      r24 = r20.checked;
      r7 = null;
      r27 = null;
      if (!(!(r24 === r4))) {
        r24 = r25[0];
        r30 = r14.jsx;
        if (!(r24)) {
          r28 = r8.View;
          r24 = r18.listBulletDot;
          r29 = [];
          r29[0] = r24;
          r3 = r21 % r1;
          r24 = r3 === r0;
          if (!(!(r3 === r0))) {
            r24 = r18.listBulletDotHollow;
          }
          r29[1] = r24;
          r3 = r21 % r1;
          r1 = 2;
          r34 = r3 === r1;
          if (!(!(r3 === r1))) {
            r34 = r18.listBulletDotSquare;
          }
          r24 = {style: null};
          r29[2] = r34;
          r29[3] = r31;
          r24.style = r29;
          r24 = Reflect.apply(r30, r4, [r28, r24]);
        } else {
          r28 = r16[4];
          r29 = r28.default;
          r28 = {};
          r31 = r32[13];
          r31 = Reflect.apply(r39, r4, [r31]);
          r47 = r31.NO_FONT_PADDING;
          r48 = r28;
          r31 = H.spread(r48, r47);
          r35 = r8.StyleSheet;
          r34 = r35.flatten;
          r37 = r18.listBullet;
          r31 = [];
          r31[0] = r37;
          r37 = {color: null, fontSize: null, lineHeight: null};
          r38 = r23.listBullet;
          r37.color = r38;
          r38 = r19;
          if (!(!(r19 == r7))) {
            r38 = 16;
          }
          r37.fontSize = r38;
          r40 = H.globalValue("Math");
          r38 = r40.round;
          r41 = r19;
          if (!(!(r19 == r7))) {
            r41 = 16;
          }
          r1 = r41 * r2;
          r38 = Reflect.apply(r38, r40, [r1]);
          r37.lineHeight = r38;
          r31[1] = r37;
          r31 = Reflect.apply(r34, r35, [r31]);
          H.own(r28, "style", r31);
          r31 = r25[4];
          r34 = r31 + r33;
          r31 = H.globalValue("HermesInternal");
          r33 = r31.concat;
          r31 = ".";
          r31 = Reflect.apply(r33, r26, [r34, r31]);
          H.own(r28, "children", r31);
          r24 = Reflect.apply(r30, r4, [r29, r28]);
        }
        r27 = r24;
      }
      r24 = [];
      r24[0] = r27;
      r29 = r14.jsx;
      r28 = r8.View;
      r27 = {style: null, children: null};
      r30 = r18.flexFill;
      r27.style = r30;
      r30 = r20.checked;
      if (!(!(r30 === r4))) {
        r35 = r14.jsx;
        if (!(r17)) {
          r17 = r16[4];
          r31 = r17.default;
          r30 = {};
          r17 = r32[13];
          r17 = Reflect.apply(r39, r4, [r17]);
          r47 = r17.NO_FONT_PADDING;
          r48 = r30;
          r17 = H.spread(r48, r47);
          r6 = true;
          H.own(r30, "selectable", r6);
          r17 = r23.selectionColor;
          H.own(r30, "selectionColor", r17);
          r33 = r19;
          if (!(!(r19 == r7))) {
            r33 = 16;
          }
          r17 = {fontSize: null, lineHeight: null, color: null};
          r17.fontSize = r33;
          r34 = H.globalValue("Math");
          r33 = r34.round;
          r37 = r19;
          if (!(!(r19 == r7))) {
            r37 = 16;
          }
          r2 = r37 * r2;
          r33 = Reflect.apply(r33, r34, [r2]);
          r17.lineHeight = r33;
          r33 = r23.text;
          r17.color = r33;
          H.own(r30, "style", r17);
          r17 = r32[12];
          r17 = Reflect.apply(r39, r4, [r17]);
          r34 = r17.renderInline;
          r17 = H.globalValue("HermesInternal");
          r33 = r17.concat;
          r17 = "-t";
          r46 = Reflect.apply(r33, r26, [r11, r17]);
          r17 = r25[6];
          r45 = false;
          r49 = void 0;
          r48 = r36;
          r47 = r23;
          r44 = r19;
          r43 = r17;
          r33 = Reflect.apply(r34, r49, [r48, r47, r46, r45, r44, r43]);
          H.own(r30, "children", r33);
          r30 = Reflect.apply(r35, r4, [r31, r30]);
        } else {
          r31 = r32[12];
          r31 = Reflect.apply(r39, r4, [r31]);
          r34 = r31.InlineRow;
          r31 = {nodes: null, theme: null, keyBase: null, textStyle: null, fontSize: null, highlight: null};
          r33 = r32[12];
          r33 = Reflect.apply(r39, r4, [r33]);
          r33 = r33.liftInlineMedia;
          r33 = Reflect.apply(r33, r4, [r36]);
          r31.nodes = r33;
          r31.theme = r23;
          r33 = H.globalValue("HermesInternal");
          r36 = r33.concat;
          r33 = "-t";
          r33 = Reflect.apply(r36, r26, [r11, r33]);
          r31.keyBase = r33;
          r31.textStyle = r42;
          r33 = r19;
          if (!(!(r19 == r7))) {
            r33 = 16;
          }
          r31.fontSize = r33;
          r33 = r25[6];
          r31.highlight = r33;
          r30 = Reflect.apply(r35, r4, [r34, r31]);
          r17 = r33;
        }
      } else {
        r34 = r14.jsxs;
        r33 = r8.View;
        r31 = {style: null, children: null};
        r35 = r18.taskRow;
        r31.style = r35;
        r37 = r14.jsx;
        r36 = r16[7];
        r35 = {checked: null};
        r38 = r20.checked;
        r35.checked = r38;
        r36 = Reflect.apply(r37, r4, [r36, r35]);
        r35 = [];
        r35[0] = r36;
        r38 = r14.jsx;
        r37 = r8.View;
        r36 = {style: null, children: null};
        r40 = r18.flexFill;
        r36.style = r40;
        r32 = r32[12];
        r32 = Reflect.apply(r39, r4, [r32]);
        r41 = r32.renderBody;
        r40 = r20.text;
        r32 = H.globalValue("HermesInternal");
        r39 = r32.concat;
        r32 = "-t";
        r46 = Reflect.apply(r39, r26, [r11, r32]);
        r32 = r25[6];
        r49 = void 0;
        r48 = r40;
        r47 = r23;
        r45 = r42;
        r44 = r19;
        r43 = r32;
        r39 = Reflect.apply(r41, r49, [r48, r47, r46, r45, r44, r43]);
        r36.children = r39;
        r36 = Reflect.apply(r38, r4, [r37, r36]);
        r35[1] = r36;
        r31.children = r35;
        r30 = Reflect.apply(r34, r4, [r33, r31]);
        r17 = r32;
      }
      r27.children = r30;
      r27 = Reflect.apply(r29, r4, [r28, r27]);
      r24[1] = r27;
      r12.children = r24;
      r13 = Reflect.apply(r15, r4, [r13, r12]);
      r12 = [];
      r12[0] = r13;
      r13 = null;
      if (r5) {
        r15 = r14.jsx;
        r14 = r8.View;
        r8 = {style: null, children: null};
        r18 = r18.nestedList;
        r8.style = r18;
        r18 = r20.children;
        r24 = r20.childOrdered;
        if (!(!(r24 == r7))) {
          r24 = r25[0];
        }
        r22 = H.globalValue("HermesInternal");
        r25 = r22.concat;
        r22 = "-c";
        r22 = Reflect.apply(r25, r26, [r11, r22]);
        r21 = r21 + r0;
        r20 = r20.childStart;
        if (!(!(r20 == r7))) {
          r20 = r0;
        }
        r16 = H.scope(r16);
        r16[0] = r24;
        r16[1] = r23;
        r16[2] = r22;
        r16[3] = r21;
        if (!(!(r20 === r4))) {
          r20 = r0;
        }
        r16[4] = r20;
        if (!(!(r19 === r4))) {
          r19 = 16;
        }
        r16[5] = r19;
        r16[6] = r17;
        r17 = r18.map;
        r16 = make25106(r16);
        r16 = Reflect.apply(r17, r18, [r16]);
        r8.children = r16;
        r13 = Reflect.apply(r15, r4, [r14, r8]);
      }
      r8 = {children: null};
      r12[1] = r13;
      r8.children = r12;
      r8 = Reflect.apply(r10, r4, [r9, r8, r11]);
      return r8;
    }, env);
  }

  // F25107 · _t2
  function make25107(env) {
    return H.capture(function _t2(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      r7 = env;
      r6 = arg2;
      r9 = env.p;
      r3 = r9[6];
      r5 = r3.jsx;
      r3 = r9[3];
      r4 = r3.View;
      r8 = r9[8];
      r3 = r8.tableCell;
      r10 = [];
      r10[0] = r3;
      r3 = r8.tableTh;
      r10[1] = r3;
      r3 = r7[7];
      if (!(r3)) {
        r11 = {minWidth: null};
        r3 = r7[6];
        r3 = r3[r6];
        r11.minWidth = r3;
      } else {
        r3 = {flex: null};
        r12 = r7[6];
        r12 = r12[r6];
        r3.flex = r12;
        r11 = r3;
      }
      r3 = {style: null, children: null};
      r10[2] = r11;
      r11 = {borderBottomColor: null};
      r12 = r7[1];
      r13 = r12.tableHeadBorder;
      r11.borderBottomColor = r13;
      r10[3] = r11;
      r3.style = r10;
      r10 = r9[0];
      r9 = r9[1];
      r9 = r9[12];
      r1 = void 0;
      r9 = Reflect.apply(r10, r1, [r9]);
      r11 = r9.renderBody;
      r14 = r7[2];
      r9 = globalThis;
      r9 = H.globalValue("HermesInternal");
      r13 = r9.concat;
      r10 = "-";
      r9 = "th";
      r10 = Reflect.apply(r13, r9, [r14, r10, r6]);
      r8 = r8.tableHeadText;
      r9 = [];
      r9[0] = r8;
      r13 = {color: null, textAlign: null};
      r8 = r12.text;
      r13.color = r8;
      r8 = r7[0];
      r2 = null;
      r2 = r8 == r2;
      r15 = void 0;
      if (!(r2)) {
        r15 = r8[r6];
      }
      r14 = "center";
      if (!(r15 === r14)) {
        r14 = "left";
        r8 = "right";
        if (!(!(r15 === r8))) {
          r14 = r8;
        }
      }
      r22 = arg1;
      r13.textAlign = r14;
      r9[1] = r13;
      r17 = r7[3];
      r18 = 13;
      r23 = void 0;
      r21 = r12;
      r20 = r10;
      r19 = r9;
      r7 = Reflect.apply(r11, r23, [r22, r21, r20, r19, r18, r17]);
      r3.children = r7;
      r3 = Reflect.apply(r5, r1, [r4, r3, r6]);
      return r3;
    }, env);
  }

  // F25108 · _t3
  function make25108(env) {
    return H.capture(function _t3(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg2;
      const get_p = env.p;
      const value = get_p[6];
      const get_jsx = value.jsx;
      const value2 = get_p[3];
      const get_View = value2.View;
      const value3 = {style: null, children: null};
      const value4 = get_p[8];
      const get_tableRow = value4.tableRow;
      value3.style = get_tableRow;
      const get_map = arg1.map;
      const value5 = make32998(scope);
      const value6 = Reflect.apply(get_map, arg1, [value5]);
      value3.children = value6;
      return get_jsx(get_View, value3, arg2);
    }, env);
  }

  // F25109 · t9
  function make25109(env) {
    return H.capture(function t9() {
      const value = env[4];
      return value(true);
    }, env);
  }

  // F25110 · onPress
  function make25110(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[15];
      const value4 = value(value3);
      const get_setTableWrapPreference = value4.setTableWrapPreference;
      const value5 = env[5];
      const value6 = !value5;
      return get_setTableWrapPreference(value6);
    }, env);
  }

  // F25111 · t16
  function make25111(env) {
    return H.capture(function t16() {
      const value = env[4];
      return value(false);
    }, env);
  }

  // F32998
  function make32998(env) {
    return H.capture(function fn32998(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      r6 = arg2;
      r10 = env.p.p;
      r3 = r10[6];
      r5 = r3.jsx;
      r3 = r10[3];
      r4 = r3.View;
      r8 = r10[8];
      r3 = r8.tableCell;
      r11 = [];
      r11[0] = r3;
      r3 = r8.tableTd;
      r11[1] = r3;
      r7 = env.p;
      r3 = r7[7];
      if (!(r3)) {
        r12 = {minWidth: null};
        r3 = r7[6];
        r3 = r3[r6];
        r12.minWidth = r3;
      } else {
        r3 = {flex: null};
        r9 = r7[6];
        r9 = r9[r6];
        r3.flex = r9;
        r12 = r3;
      }
      r9 = env;
      r3 = {style: null, children: null};
      r11[2] = r12;
      r13 = {borderBottomColor: null};
      r12 = r7[1];
      r14 = r12.tableBorder;
      r13.borderBottomColor = r14;
      r11[3] = r13;
      r3.style = r11;
      r11 = r10[0];
      r10 = r10[1];
      r10 = r10[12];
      r1 = void 0;
      r10 = Reflect.apply(r11, r1, [r10]);
      r11 = r10.renderBody;
      r22 = r7[2];
      r20 = r9[0];
      r9 = globalThis;
      r9 = H.globalValue("HermesInternal");
      r13 = r9.concat;
      r10 = "-";
      r23 = "td";
      r21 = r10;
      r19 = r10;
      r18 = r6;
      r10 = Reflect.apply(r13, r23, [r22, r21, r20, r19, r18]);
      r8 = r8.tableCellText;
      r9 = [];
      r9[0] = r8;
      r13 = {color: null, textAlign: null};
      r8 = r12.text;
      r13.color = r8;
      r8 = r7[0];
      r2 = null;
      r2 = r8 == r2;
      r15 = void 0;
      if (!(r2)) {
        r15 = r8[r6];
      }
      r14 = "center";
      if (!(r15 === r14)) {
        r14 = "left";
        r8 = "right";
        if (!(!(r15 === r8))) {
          r14 = r8;
        }
      }
      r22 = arg1;
      r13.textAlign = r14;
      r9[1] = r13;
      r17 = r7[3];
      r18 = 13;
      r23 = void 0;
      r21 = r12;
      r20 = r10;
      r19 = r9;
      r7 = Reflect.apply(r11, r23, [r22, r21, r20, r19, r18, r17]);
      r3.children = r7;
      r3 = Reflect.apply(r5, r1, [r4, r3, r6]);
      return r3;
    }, env);
  }

  return make2030(void 0);
};
