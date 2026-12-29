// Metro 2097 · ChannelModelPicker
module.exports = function(H) {
  // F2098
  function make2098(env) {
    return H.capture(function module2097(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[12] = make14680(scope);
      scope[13] = make14681(void 0);
      scope[14] = make14682(void 0);
      scope[15] = make14683(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make14679(scope);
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
      const value12 = dependencies[3];
      const imported8 = metroRequire(value12);
      const get_default4 = imported8.default;
      const value13 = dependencies[6];
      const imported9 = metroRequire(value13);
      const value14 = Reflect.apply(get_default4, imported8, [imported9]);
      scope[6] = value14;
      const value15 = dependencies[3];
      const imported10 = metroRequire(value15);
      const get_default5 = imported10.default;
      const value16 = dependencies[7];
      const imported11 = metroRequire(value16);
      const value17 = Reflect.apply(get_default5, imported10, [imported11]);
      scope[7] = value17;
      const value18 = dependencies[3];
      const imported12 = metroRequire(value18);
      const get_default6 = imported12.default;
      const value19 = dependencies[8];
      const imported13 = metroRequire(value19);
      const value20 = Reflect.apply(get_default6, imported12, [imported13]);
      scope[8] = value20;
      const value21 = dependencies[9];
      const imported14 = metroRequire(value21);
      scope[9] = imported14;
      scope[10] = 52;
      const get_memo = value4.memo;
      const fn_ModelRowView = make14678(scope);
      const value22 = get_memo(fn_ModelRowView);
      scope[11] = value22;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value23 = {body: null, listContent: null, controls: null, searchBox: null, searchInput: null, searchClear: null, metaRow: null, meta: null, metaOff: null, actionRow: null, list: null, row: null, rowText: null, tag: null, state: null, stateText: null, stateHint: null, errorLine: null};
      const value24 = {flex: 1};
      value23.body = value24;
      const value25 = {paddingBottom: 24};
      value23.listContent = value25;
      const value26 = {paddingHorizontal: 16, paddingTop: 4, paddingBottom: 6, gap: 8};
      value23.controls = value26;
      const value27 = {flexDirection: "row", alignItems: "center", borderRadius: 10, borderCurve: "continuous", paddingHorizontal: 12};
      value23.searchBox = value27;
      const value28 = {flex: 1, minWidth: 0, fontSize: 15, paddingVertical: 9};
      value23.searchInput = value28;
      const value29 = {width: 24, height: 24, alignItems: "center", justifyContent: "center"};
      value23.searchClear = value29;
      const value30 = {flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 2};
      value23.metaRow = value30;
      const value31 = {fontSize: 13, lineHeight: 18};
      value23.meta = value31;
      const value32 = {opacity: 0.45};
      value23.metaOff = value32;
      const value33 = {flexDirection: "row", alignItems: "center", gap: 4};
      value23.actionRow = value33;
      const value34 = {flex: 1};
      value23.list = value34;
      const value35 = {height: 52, flexDirection: "row", alignItems: "center", gap: 10, paddingHorizontal: 16, borderBottomWidth: null};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value35.borderBottomWidth = get_hairlineWidth;
      value23.row = value35;
      const value36 = {flex: 1, minWidth: 0, fontSize: 15, lineHeight: 21};
      value23.rowText = value36;
      const value37 = {fontSize: 11, lineHeight: 15, paddingHorizontal: 6, borderRadius: 6, borderCurve: "continuous"};
      value23.tag = value37;
      const value38 = {flex: 1, alignItems: "center", justifyContent: "center", gap: 10, paddingHorizontal: 32, paddingBottom: 64};
      value23.state = value38;
      const value39 = {fontSize: 14, lineHeight: 20, textAlign: "center"};
      value23.stateText = value39;
      const value40 = {fontSize: 12, lineHeight: 18, textAlign: "center"};
      value23.stateHint = value40;
      const value41 = {fontSize: 12, lineHeight: 18, paddingHorizontal: 2};
      value23.errorLine = value41;
      const value42 = Reflect.apply(get_create, get_StyleSheet, [value23]);
      scope[16] = value42;
      return void 0;
    }, env);
  }

  // F14678 · ModelRowView
  function make14678(env) {
    return H.capture(function ModelRowView(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = H.scope(env);
            r8 = arg1;
            r16 = r3[0];
            r15 = r3[1];
            r4 = r15[10];
            r1 = void 0;
            r4 = Reflect.apply(r16, r1, [r4]);
            r4 = r4.c;
            r0 = 33;
            r4 = Reflect.apply(r4, r1, [r0]);
            r12 = r8.model;
            r2[0] = r12;
            r17 = r8.label;
            r5 = r8.tag;
            r13 = r8.picked;
            r18 = r8.providerId;
            r7 = r8.vendor;
            r6 = r8.vendors;
            r8 = r8.onToggle;
            r2[1] = r8;
            r9 = r15[11];
            r9 = Reflect.apply(r16, r1, [r9]);
            r9 = r9.useTheme;
            r9 = Reflect.apply(r9, r1, []);
            r14 = r9.colors;
            r2[2] = r14;
            r10 = r4[0];
            r9 = r14.border;
            if (!(r10 === r9)) { block = 140; continue; }
            r11 = r4[1];
            block = 166; continue;
          case 140:
            r9 = make25422(r2);
            r10 = r14.border;
            r0 = 0;
            r4[r0] = r10;
            r0 = 1;
            r4[r0] = r9;
            r11 = r9;
          case 166:
            r9 = r4[2];
            if (!(r9 === r12)) { block = 188; continue; }
            r9 = r4[3];
            if (!(r9 === r8)) { block = 188; continue; }
            r10 = r4[4];
            block = 217; continue;
          case 188:
            r2 = make25423(r2);
            r0 = 2;
            r4[r0] = r12;
            r0 = 3;
            r4[r0] = r8;
            r0 = 4;
            r4[r0] = r2;
            r10 = r2;
          case 217:
            r2 = r4[5];
            if (!(r2 === r13)) { block = 231; continue; }
            r9 = r4[6];
            block = 258; continue;
          case 231:
            r2 = {checked: null};
            r2.checked = r13;
            r0 = 5;
            r4[r0] = r13;
            r0 = 6;
            r4[r0] = r2;
            r9 = r2;
          case 258:
            r2 = r4[7];
            if (!(r2 === r17)) { block = 296; continue; }
            r2 = r4[8];
            if (!(r2 === r18)) { block = 296; continue; }
            r2 = r4[9];
            if (!(r2 === r7)) { block = 296; continue; }
            r2 = r4[10];
            if (!(r2 === r6)) { block = 296; continue; }
            r8 = r4[11];
            block = 384; continue;
          case 296:
            r2 = r3[9];
            r20 = r2.jsx;
            r2 = r3[7];
            r19 = r2.default;
            r2 = {provider: null, modelName: null, vendor: null, vendors: null};
            r2.provider = r18;
            r2.modelName = r17;
            r2.vendor = r7;
            r2.vendors = r6;
            r2 = Reflect.apply(r20, r1, [r19, r2]);
            r0 = 7;
            r4[r0] = r17;
            r0 = 8;
            r4[r0] = r18;
            r0 = 9;
            r4[r0] = r7;
            r0 = 10;
            r4[r0] = r6;
            r0 = 11;
            r4[r0] = r2;
            r8 = r2;
          case 384:
            r6 = r4[12];
            r2 = r14.text;
            if (!(r6 === r2)) { block = 403; continue; }
            r6 = r4[13];
            block = 462; continue;
          case 403:
            r2 = r3[16];
            r7 = r2.rowText;
            r2 = [];
            r2[0] = r7;
            r7 = {color: null};
            r18 = r14.text;
            r7.color = r18;
            r2[1] = r7;
            r7 = r14.text;
            r0 = 12;
            r4[r0] = r7;
            r0 = 13;
            r4[r0] = r2;
            r6 = r2;
          case 462:
            r2 = r4[14];
            if (!(r2 === r17)) { block = 484; continue; }
            r2 = r4[15];
            if (!(r2 === r6)) { block = 484; continue; }
            r7 = r4[16];
            block = 550; continue;
          case 484:
            r2 = r3[9];
            r19 = r2.jsx;
            r2 = r3[8];
            r18 = r2.default;
            r2 = {style: null, numberOfLines: 1, children: null};
            r2.style = r6;
            r2.children = r17;
            r2 = Reflect.apply(r19, r1, [r18, r2]);
            r0 = 14;
            r4[r0] = r17;
            r0 = 15;
            r4[r0] = r6;
            r0 = 16;
            r4[r0] = r2;
            r7 = r2;
          case 550:
            r6 = r4[17];
            r2 = r14.innerBlockBg;
            if (!(r6 === r2)) { block = 594; continue; }
            r6 = r4[18];
            r2 = r14.textMuted;
            if (!(r6 === r2)) { block = 594; continue; }
            r2 = r4[19];
            if (!(r2 === r5)) { block = 594; continue; }
            r6 = r4[20];
            block = 729; continue;
          case 594:
            r2 = null;
            if (!r5) { block = 687; continue; }
            r17 = r3[9];
            r19 = r17.jsx;
            r17 = r3[8];
            r18 = r17.default;
            r17 = {style: null, numberOfLines: 1, children: null};
            r20 = r3[16];
            r21 = r20.tag;
            r20 = [];
            r20[0] = r21;
            r21 = {color: null, backgroundColor: null};
            r22 = r14.textMuted;
            r21.color = r22;
            r22 = r14.innerBlockBg;
            r21.backgroundColor = r22;
            r20[1] = r21;
            r17.style = r20;
            r17.children = r5;
            r2 = Reflect.apply(r19, r1, [r18, r17]);
          case 687:
            r17 = r14.innerBlockBg;
            r0 = 17;
            r4[r0] = r17;
            r17 = r14.textMuted;
            r0 = 18;
            r4[r0] = r17;
            r0 = 19;
            r4[r0] = r5;
            r0 = 20;
            r4[r0] = r2;
            r6 = r2;
          case 729:
            r5 = r4[21];
            r2 = r14.primary;
            if (!(r5 === r2)) { block = 756; continue; }
            r2 = r4[22];
            if (!(r2 === r13)) { block = 756; continue; }
            r5 = r4[23];
            block = 839; continue;
          case 756:
            r2 = null;
            if (!r13) { block = 810; continue; }
            r17 = r3[9];
            r17 = r17.jsx;
            r15 = r15[13];
            r15 = Reflect.apply(r16, r1, [r15]);
            r16 = r15.IconCheckOutline16;
            r15 = {size: 16, color: null};
            r18 = r14.primary;
            r15.color = r18;
            r2 = Reflect.apply(r17, r1, [r16, r15]);
          case 810:
            r14 = r14.primary;
            r0 = 21;
            r4[r0] = r14;
            r0 = 22;
            r4[r0] = r13;
            r0 = 23;
            r4[r0] = r2;
            r5 = r2;
          case 839:
            r2 = r4[24];
            if (!(r2 === r12)) { block = 912; continue; }
            r2 = r4[25];
            if (!(r2 === r11)) { block = 912; continue; }
            r2 = r4[26];
            if (!(r2 === r10)) { block = 912; continue; }
            r2 = r4[27];
            if (!(r2 === r9)) { block = 912; continue; }
            r2 = r4[28];
            if (!(r2 === r8)) { block = 912; continue; }
            r2 = r4[29];
            if (!(r2 === r7)) { block = 912; continue; }
            r2 = r4[30];
            if (!(r2 === r6)) { block = 912; continue; }
            r2 = r4[31];
            if (!(r2 === r5)) { block = 912; continue; }
            r2 = r4[32];
            block = 1052; continue;
          case 912:
            r13 = r3[9];
            r14 = r13.jsxs;
            r3 = r3[3];
            r13 = r3.Pressable;
            r3 = {style: null, onPress: null, accessibilityRole: "checkbox", accessibilityState: null, accessibilityLabel: null, children: null};
            r3.style = r11;
            r3.onPress = r10;
            r3.accessibilityState = r9;
            r3.accessibilityLabel = r12;
            r15 = [];
            r15[0] = r8;
            r15[1] = r7;
            r15[2] = r6;
            r15[3] = r5;
            r3.children = r15;
            r3 = Reflect.apply(r14, r1, [r13, r3]);
            r0 = 24;
            r4[r0] = r12;
            r0 = 25;
            r4[r0] = r11;
            r0 = 26;
            r4[r0] = r10;
            r0 = 27;
            r4[r0] = r9;
            r0 = 28;
            r4[r0] = r8;
            r0 = 29;
            r4[r0] = r7;
            r0 = 30;
            r4[r0] = r6;
            r0 = 31;
            r4[r0] = r5;
            r0 = 32;
            r4[r0] = r3;
            r2 = r3;
          case 1052:
            return r2;
        }
      }
    }, env);
  }

  // F14679 · ChannelModelPicker
  function make14679(env) {
    return H.capture(function ChannelModelPicker(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r33 = H.scope(env);
              r4 = arg1;
              r9 = void 0;
              r21 = void 0;
              r2 = r1[0];
              r0 = r1[1];
              r3 = r0[10];
              r3 = Reflect.apply(r2, r9, [r3]);
              r5 = r3.c;
              r3 = 118;
              r3 = Reflect.apply(r5, r9, [r3]);
              r6 = r4.models;
              r8 = r4.selected;
              r33[0] = r8;
              r13 = r4.loading;
              r15 = r4.error;
              r19 = r4.providerId;
              r33[1] = r19;
              r10 = r4.vendors;
              r33[2] = r10;
              r17 = r4.vendorOf;
              r33[3] = r17;
              r12 = r4.onRefresh;
              r23 = r4.onChange;
              r33[4] = r23;
              r7 = r4.onClose;
              r4 = r0[14];
              r4 = Reflect.apply(r2, r9, [r4]);
              r4 = r4.useT;
              r5 = Reflect.apply(r4, r9, []);
              r0 = r0[11];
              r0 = Reflect.apply(r2, r9, [r0]);
              r0 = r0.useTheme;
              r0 = Reflect.apply(r0, r9, []);
              r2 = r0.colors;
              r0 = r1[2];
              r11 = r0.useState;
              r4 = "";
              r11 = Reflect.apply(r11, r9, [r4]);
              r14 = r11;
              r4 = H.begin(r14);
              r11 = r14;
              step = H.next(r4); if (step) { r16 = step.value; } else { r4 = r16 = void 0; };
              r11 = r4;
              r11 = r11 === r9;
              r20 = void 0;
              if (r11) { block = 208; continue; }
              r20 = r16;
            case 208:
              handler = -1;
              r30 = void 0;
              if (r11) { block = 238; continue; }
              step = H.next(r4); if (step) { r16 = step.value; } else { r4 = r16 = void 0; };
              r14 = r4;
              r14 = r14 === r9;
              r30 = void 0;
              r11 = r14;
              if (r14) { block = 238; continue; }
              r30 = r16;
              r11 = r14;
            case 238:
              handler = -1;
              r33[5] = r30;
              if (r11) { block = 248; continue; }
              H.close(r4, false);
            case 248:
              handler = -1;
              r4 = r0.useState;
              r0 = false;
              r4 = Reflect.apply(r4, r9, [r0]);
              r14 = r4;
              r0 = H.begin(r14);
              r4 = r14;
              step = H.next(r0); if (step) { r11 = step.value; } else { r0 = r11 = void 0; };
              r4 = r0;
              r4 = r4 === r9;
              r22 = void 0;
              if (r4) { block = 288; continue; }
              r22 = r11;
            case 288:
              handler = -1;
              r11 = void 0;
              if (r4) { block = 318; continue; }
              step = H.next(r0); if (step) { r16 = step.value; } else { r0 = r16 = void 0; };
              r14 = r0;
              r14 = r14 === r9;
              r11 = void 0;
              r4 = r14;
              if (r14) { block = 318; continue; }
              r11 = r16;
              r4 = r14;
            case 318:
              handler = -1;
              r33[6] = r11;
              if (r4) { block = 328; continue; }
              H.close(r0, false);
            case 328:
              handler = -1;
              r0 = r3[0];
              if (!(r0 === r6)) { block = 353; continue; }
              r0 = r3[1];
              if (!(r0 === r8)) { block = 353; continue; }
              r16 = r3[2];
              block = 488; continue;
            case 353:
              handler = -1;
              r0 = globalThis;
              r0 = H.globalValue("Set");
              r4 = void 0;
              r42 = r4;
              r41 = r6;
              r0 = Reflect.construct(r0, [r41]);
              r18 = H.isObject(r0) ? r0 : r4;
              r0 = [];
              r4 = 0;
              r41 = r0;
              r40 = r6;
              r39 = 0;
              r11 = H.append(r41, r40, r39);
              r11 = r8;
              r14 = H.begin(r11);
            case 403:
              handler = -1;
              r24 = r11;
              step = H.next(r14); if (step) { r25 = step.value; } else { r14 = r25 = void 0; };
              r24 = r14;
              if (r24 === r9) { block = 467; continue; }
              handler = 460;
              r21 = r25;
              r24 = r18.has;
              r24 = Reflect.apply(r24, r18, [r25]);
              if (r24) { block = 458; continue; }
              r24 = r18.add;
              r25 = r21;
              r24 = Reflect.apply(r24, r18, [r25]);
              r24 = r0.push;
              r24 = Reflect.apply(r24, r0, [r25]);
              block = 403; continue;
            case 458:
              handler = 460;
              block = 403; continue;
            case 460:
              handler = -1;
              r11 = caught;
              H.close(r14, true);
              throw r11;
            case 467:
              handler = -1;
              r3[r4] = r6;
              r4 = 1;
              r3[r4] = r8;
              r4 = 2;
              r3[r4] = r0;
              r16 = r0;
            case 488:
              handler = -1;
              r33[7] = r16;
              r0 = r3[3];
              if (!(r0 === r8)) { block = 506; continue; }
              r6 = r3[4];
              block = 549; continue;
            case 506:
              handler = -1;
              r0 = globalThis;
              r0 = H.globalValue("Set");
              r4 = void 0;
              r42 = r4;
              r41 = r8;
              r0 = Reflect.construct(r0, [r41]);
              r0 = H.isObject(r0) ? r0 : r4;
              r4 = 3;
              r3[r4] = r8;
              r4 = 4;
              r3[r4] = r0;
              r6 = r0;
            case 549:
              handler = -1;
              r33[8] = r6;
              r0 = r3[5];
              if (!(r0 === r16)) { block = 575; continue; }
              r0 = r3[6];
              if (!(r0 === r20)) { block = 575; continue; }
              r11 = r3[7];
              block = 642; continue;
            case 575:
              handler = -1;
              r0 = r20.trim;
              r4 = Reflect.apply(r0, r20, []);
              r0 = r4.toLowerCase;
              r4 = Reflect.apply(r0, r4, []);
              r33[9] = r4;
              r0 = r16;
              if (!r4) { block = 618; continue; }
              r14 = r16.filter;
              r4 = make25424(r33);
              r0 = Reflect.apply(r14, r16, [r4]);
            case 618:
              handler = -1;
              r4 = 5;
              r3[r4] = r16;
              r4 = 6;
              r3[r4] = r20;
              r4 = 7;
              r3[r4] = r0;
              r11 = r0;
            case 642:
              handler = -1;
              r0 = r3[8];
              if (!(r0 === r22)) { block = 672; continue; }
              r0 = r3[9];
              if (!(r0 === r6)) { block = 672; continue; }
              r0 = r3[10];
              if (!(r0 === r11)) { block = 672; continue; }
              r14 = r3[11];
              block = 724; continue;
            case 672:
              handler = -1;
              r0 = r11;
              if (!r22) { block = 693; continue; }
              r18 = r11.filter;
              r4 = make25425(r33);
              r0 = Reflect.apply(r18, r11, [r4]);
            case 693:
              handler = -1;
              r4 = 8;
              r3[r4] = r22;
              r4 = 9;
              r3[r4] = r6;
              r4 = 10;
              r3[r4] = r11;
              r4 = 11;
              r3[r4] = r0;
              r14 = r0;
            case 724:
              handler = -1;
              r33[10] = r14;
              r0 = r3[12];
              if (!(r0 === r23)) { block = 758; continue; }
              r0 = r3[13];
              if (!(r0 === r6)) { block = 758; continue; }
              r0 = r3[14];
              if (!(r0 === r8)) { block = 758; continue; }
              r18 = r3[15];
              block = 794; continue;
            case 758:
              handler = -1;
              r0 = make25426(r33);
              r4 = 12;
              r3[r4] = r23;
              r4 = 13;
              r3[r4] = r6;
              r4 = 14;
              r3[r4] = r8;
              r4 = 15;
              r3[r4] = r0;
              r18 = r0;
            case 794:
              handler = -1;
              r33[11] = r18;
              r0 = r3[16];
              if (!(r0 === r14)) { block = 828; continue; }
              r0 = r3[17];
              if (!(r0 === r23)) { block = 828; continue; }
              r0 = r3[18];
              if (!(r0 === r8)) { block = 828; continue; }
              r21 = r3[19];
              block = 864; continue;
            case 828:
              handler = -1;
              r0 = make25427(r33);
              r4 = 16;
              r3[r4] = r14;
              r4 = 17;
              r3[r4] = r23;
              r4 = 18;
              r3[r4] = r8;
              r4 = 19;
              r3[r4] = r0;
              r21 = r0;
            case 864:
              handler = -1;
              r0 = r3[20];
              if (!(r0 === r16)) { block = 918; continue; }
              r0 = r3[21];
              if (!(r0 === r6)) { block = 918; continue; }
              r0 = r3[22];
              if (!(r0 === r19)) { block = 918; continue; }
              r0 = r3[23];
              if (!(r0 === r18)) { block = 918; continue; }
              r0 = r3[24];
              if (!(r0 === r17)) { block = 918; continue; }
              r0 = r3[25];
              if (!(r0 === r10)) { block = 918; continue; }
              r11 = r3[26];
              block = 975; continue;
            case 918:
              handler = -1;
              r0 = make25428(r33);
              r4 = 20;
              r3[r4] = r16;
              r4 = 21;
              r3[r4] = r6;
              r4 = 22;
              r3[r4] = r19;
              r4 = 23;
              r3[r4] = r18;
              r4 = 24;
              r3[r4] = r17;
              r4 = 25;
              r3[r4] = r10;
              r4 = 26;
              r3[r4] = r0;
              r11 = r0;
            case 975:
              handler = -1;
              r0 = r3[27];
              if (!(r0 === r14)) { block = 997; continue; }
              r0 = r3[28];
              if (!(r0 === r6)) { block = 997; continue; }
              r24 = r3[29];
              block = 1051; continue;
            case 997:
              handler = -1;
              r4 = r14.length;
              r0 = 0;
              r0 = r4 > r0;
              if (!r0) { block = 1027; continue; }
              r10 = r14.every;
              r4 = make25429(r33);
              r0 = Reflect.apply(r10, r14, [r4]);
            case 1027:
              handler = -1;
              r4 = 27;
              r3[r4] = r14;
              r4 = 28;
              r3[r4] = r6;
              r4 = 29;
              r3[r4] = r0;
              r24 = r0;
            case 1051:
              handler = -1;
              r19 = r22;
              if (r22) { block = 1068; continue; }
              r4 = r8.length;
              r0 = 0;
              r19 = r4 > r0;
            case 1068:
              handler = -1;
              r0 = r3[30];
              if (!(r0 === r5)) { block = 1082; continue; }
              r4 = r3[31];
              block = 1108; continue;
            case 1082:
              handler = -1;
              r0 = "models.picker.title";
              r0 = Reflect.apply(r5, r9, [r0]);
              r6 = 30;
              r3[r6] = r5;
              r6 = 31;
              r3[r6] = r0;
              r4 = r0;
            case 1108:
              handler = -1;
              r0 = r3[32];
              if (!(r0 === r5)) { block = 1122; continue; }
              r17 = r3[33];
              block = 1148; continue;
            case 1122:
              handler = -1;
              r0 = "models.picker.refresh";
              r0 = Reflect.apply(r5, r9, [r0]);
              r6 = 32;
              r3[r6] = r5;
              r6 = 33;
              r3[r6] = r0;
              r17 = r0;
            case 1148:
              handler = -1;
              r18 = r13;
              if (!r18) { block = 1165; continue; }
              r6 = r16.length;
              r0 = 0;
              r18 = r6 > r0;
            case 1165:
              handler = -1;
              r0 = r3[34];
              if (!(r0 === r13)) { block = 1203; continue; }
              r0 = r3[35];
              if (!(r0 === r12)) { block = 1203; continue; }
              r0 = r3[36];
              if (!(r0 === r18)) { block = 1203; continue; }
              r0 = r3[37];
              if (!(r0 === r17)) { block = 1203; continue; }
              r6 = r3[38];
              block = 1291; continue;
            case 1203:
              handler = -1;
              r0 = r1[9];
              r25 = r0.jsx;
              r0 = r1[4];
              r10 = r0.default;
              r0 = {compact: true, variant: "text", title: null, disabled: null, loading: null, onPress: null};
              r0.title = r17;
              r0.disabled = r13;
              r0.loading = r18;
              r0.onPress = r12;
              r0 = Reflect.apply(r25, r9, [r10, r0]);
              r10 = 34;
              r3[r10] = r13;
              r10 = 35;
              r3[r10] = r12;
              r10 = 36;
              r3[r10] = r18;
              r10 = 37;
              r3[r10] = r17;
              r10 = 38;
              r3[r10] = r0;
              r6 = r0;
            case 1291:
              handler = -1;
              r10 = r3[39];
              r0 = r2.inputBg;
              if (!(r10 === r0)) { block = 1311; continue; }
              r25 = r3[40];
              block = 1372; continue;
            case 1311:
              handler = -1;
              r0 = r1[16];
              r10 = r0.searchBox;
              r0 = [];
              r0[0] = r10;
              r10 = {backgroundColor: null};
              r17 = r2.inputBg;
              r10.backgroundColor = r17;
              r0[1] = r10;
              r17 = r2.inputBg;
              r10 = 39;
              r3[r10] = r17;
              r10 = 40;
              r3[r10] = r0;
              r25 = r0;
            case 1372:
              handler = -1;
              r10 = r3[41];
              r0 = r2.text;
              if (!(r10 === r0)) { block = 1391; continue; }
              r27 = r3[42];
              block = 1450; continue;
            case 1391:
              handler = -1;
              r0 = r1[16];
              r10 = r0.searchInput;
              r0 = [];
              r0[0] = r10;
              r10 = {color: null};
              r17 = r2.text;
              r10.color = r17;
              r0[1] = r10;
              r17 = r2.text;
              r10 = 41;
              r3[r10] = r17;
              r10 = 42;
              r3[r10] = r0;
              r27 = r0;
            case 1450:
              handler = -1;
              r0 = r3[43];
              if (!(r0 === r5)) { block = 1464; continue; }
              r26 = r3[44];
              block = 1490; continue;
            case 1464:
              handler = -1;
              r0 = "models.picker.search";
              r0 = Reflect.apply(r5, r9, [r0]);
              r10 = 43;
              r3[r10] = r5;
              r10 = 44;
              r3[r10] = r0;
              r26 = r0;
            case 1490:
              handler = -1;
              r29 = r2.placeholder;
              r0 = r3[45];
              if (!(r0 === r5)) { block = 1509; continue; }
              r17 = r3[46];
              block = 1535; continue;
            case 1509:
              handler = -1;
              r0 = "models.picker.search";
              r0 = Reflect.apply(r5, r9, [r0]);
              r10 = 45;
              r3[r10] = r5;
              r10 = 46;
              r3[r10] = r0;
              r17 = r0;
            case 1535:
              handler = -1;
              r10 = r3[47];
              r0 = r2.placeholder;
              if (!(r10 === r0)) { block = 1586; continue; }
              r0 = r3[48];
              if (!(r0 === r20)) { block = 1586; continue; }
              r0 = r3[49];
              if (!(r0 === r27)) { block = 1586; continue; }
              r0 = r3[50];
              if (!(r0 === r26)) { block = 1586; continue; }
              r0 = r3[51];
              if (!(r0 === r17)) { block = 1586; continue; }
              r18 = r3[52];
              block = 1694; continue;
            case 1586:
              handler = -1;
              r0 = r1[9];
              r28 = r0.jsx;
              r0 = r1[5];
              r10 = r0.default;
              r0 = {style: null, value: null, onChangeText: null, placeholder: null, placeholderTextColor: null, autoCapitalize: "none", autoCorrect: false, returnKeyType: "search", accessibilityLabel: null};
              r0.style = r27;
              r0.value = r20;
              r0.onChangeText = r30;
              r0.placeholder = r26;
              r0.placeholderTextColor = r29;
              r0.accessibilityLabel = r17;
              r0 = Reflect.apply(r28, r9, [r10, r0]);
              r28 = r2.placeholder;
              r10 = 47;
              r3[r10] = r28;
              r10 = 48;
              r3[r10] = r20;
              r10 = 49;
              r3[r10] = r27;
              r10 = 50;
              r3[r10] = r26;
              r10 = 51;
              r3[r10] = r17;
              r10 = 52;
              r3[r10] = r0;
              r18 = r0;
            case 1694:
              handler = -1;
              r10 = r3[53];
              r0 = r2.textMuted;
              if (!(r10 === r0)) { block = 1732; continue; }
              r0 = r3[54];
              if (!(r0 === r20)) { block = 1732; continue; }
              r0 = r3[55];
              if (!(r0 === r5)) { block = 1732; continue; }
              r17 = r3[56];
              block = 1894; continue;
            case 1732:
              handler = -1;
              r0 = null;
              if (!r20) { block = 1858; continue; }
              r28 = r1[9];
              r27 = r28.jsx;
              r10 = r1[3];
              r26 = r10.Pressable;
              r10 = {hitSlop: 8, style: null, onPress: null, accessibilityRole: "button", accessibilityLabel: null, children: null};
              r29 = r1[15];
              r10.style = r29;
              r29 = make25430(r33);
              r10.onPress = r29;
              r29 = "models.picker.clear";
              r29 = Reflect.apply(r5, r9, [r29]);
              r10.accessibilityLabel = r29;
              r30 = r28.jsx;
              r29 = r1[0];
              r28 = r1[1];
              r28 = r28[13];
              r28 = Reflect.apply(r29, r9, [r28]);
              r29 = r28.IconCloseOutline16;
              r28 = {size: 14, color: null};
              r31 = r2.textMuted;
              r28.color = r31;
              r28 = Reflect.apply(r30, r9, [r29, r28]);
              r10.children = r28;
              r0 = Reflect.apply(r27, r9, [r26, r10]);
            case 1858:
              handler = -1;
              r26 = r2.textMuted;
              r10 = 53;
              r3[r10] = r26;
              r10 = 54;
              r3[r10] = r20;
              r10 = 55;
              r3[r10] = r5;
              r10 = 56;
              r3[r10] = r0;
              r17 = r0;
            case 1894:
              handler = -1;
              r0 = r3[57];
              if (!(r0 === r25)) { block = 1924; continue; }
              r0 = r3[58];
              if (!(r0 === r18)) { block = 1924; continue; }
              r0 = r3[59];
              if (!(r0 === r17)) { block = 1924; continue; }
              r20 = r3[60];
              block = 2005; continue;
            case 1924:
              handler = -1;
              r0 = r1[9];
              r26 = r0.jsxs;
              r0 = r1[3];
              r10 = r0.View;
              r0 = {style: null, children: null};
              r0.style = r25;
              r27 = [];
              r27[0] = r18;
              r27[1] = r17;
              r0.children = r27;
              r0 = Reflect.apply(r26, r9, [r10, r0]);
              r10 = 57;
              r3[r10] = r25;
              r10 = 58;
              r3[r10] = r18;
              r10 = 59;
              r3[r10] = r17;
              r10 = 60;
              r3[r10] = r0;
              r20 = r0;
            case 2005:
              handler = -1;
              r10 = r3[61];
              r0 = r2.textMuted;
              if (!(r10 === r0)) { block = 2024; continue; }
              r25 = r3[62];
              block = 2083; continue;
            case 2024:
              handler = -1;
              r0 = r1[16];
              r10 = r0.meta;
              r0 = [];
              r0[0] = r10;
              r10 = {color: null};
              r17 = r2.textMuted;
              r10.color = r17;
              r0[1] = r10;
              r17 = r2.textMuted;
              r10 = 61;
              r3[r10] = r17;
              r10 = 62;
              r3[r10] = r0;
              r25 = r0;
            case 2083:
              handler = -1;
              r26 = globalThis;
              r10 = H.globalValue("String");
              r0 = r8.length;
              r27 = Reflect.apply(r10, r9, [r0]);
              r10 = H.globalValue("String");
              r0 = r16.length;
              r18 = Reflect.apply(r10, r9, [r0]);
              r0 = r3[63];
              if (!(r0 === r5)) { block = 2147; continue; }
              r0 = r3[64];
              if (!(r0 === r27)) { block = 2147; continue; }
              r0 = r3[65];
              if (!(r0 === r18)) { block = 2147; continue; }
              r17 = r3[66];
              block = 2202; continue;
            case 2147:
              handler = -1;
              r10 = {selected: null, total: null};
              r10.selected = r27;
              r10.total = r18;
              r0 = "models.picker.count";
              r0 = Reflect.apply(r5, r9, [r0, r10]);
              r10 = 63;
              r3[r10] = r5;
              r10 = 64;
              r3[r10] = r27;
              r10 = 65;
              r3[r10] = r18;
              r10 = 66;
              r3[r10] = r0;
              r17 = r0;
            case 2202:
              handler = -1;
              r0 = r3[67];
              if (!(r0 === r25)) { block = 2224; continue; }
              r0 = r3[68];
              if (!(r0 === r17)) { block = 2224; continue; }
              r18 = r3[69];
              block = 2286; continue;
            case 2224:
              handler = -1;
              r0 = r1[9];
              r27 = r0.jsx;
              r0 = r1[8];
              r10 = r0.default;
              r0 = {style: null, children: null};
              r0.style = r25;
              r0.children = r17;
              r0 = Reflect.apply(r27, r9, [r10, r0]);
              r10 = 67;
              r3[r10] = r25;
              r10 = 68;
              r3[r10] = r17;
              r10 = 69;
              r3[r10] = r0;
              r18 = r0;
            case 2286:
              handler = -1;
              r10 = r3[70];
              r0 = r16.length;
              if (!(r10 === r0)) { block = 2371; continue; }
              r0 = r3[71];
              if (!(r0 === r19)) { block = 2371; continue; }
              r10 = r3[72];
              r0 = r2.primary;
              if (!(r10 === r0)) { block = 2371; continue; }
              r10 = r3[73];
              r0 = r2.textMuted;
              if (!(r10 === r0)) { block = 2371; continue; }
              r0 = r3[74];
              if (!(r0 === r22)) { block = 2371; continue; }
              r10 = r3[75];
              r0 = r8.length;
              if (!(r10 === r0)) { block = 2371; continue; }
              r0 = r3[76];
              if (!(r0 === r5)) { block = 2371; continue; }
              r17 = r3[77];
              block = 2690; continue;
            case 2371:
              handler = -1;
              r10 = r16.length;
              r0 = 0;
              r10 = r10 > r0;
              r0 = null;
              if (!r10) { block = 2611; continue; }
              r28 = r1[9];
              r27 = r28.jsx;
              r10 = r1[3];
              r25 = r10.Pressable;
              r10 = {hitSlop: 6, disabled: null, onPress: null, accessibilityRole: "switch", accessibilityState: null, accessibilityLabel: null, children: null};
              r29 = !r19;
              r10.disabled = r29;
              r29 = make25431(r33);
              r10.onPress = r29;
              r29 = {checked: null, disabled: null};
              r29.checked = r22;
              r30 = !r19;
              r29.disabled = r30;
              r10.accessibilityState = r29;
              r29 = "models.picker.onlySelected";
              r29 = Reflect.apply(r5, r9, [r29]);
              r10.accessibilityLabel = r29;
              r30 = r28.jsx;
              r28 = r1[8];
              r29 = r28.default;
              r28 = r1[16];
              r32 = r28.meta;
              r31 = [];
              r31[0] = r32;
              if (r22) { block = 2510; continue; }
              r34 = r2.textMuted;
              block = 2515; continue;
            case 2510:
              handler = -1;
              r34 = r2.primary;
            case 2515:
              handler = -1;
              r32 = {color: null};
              r32.color = r34;
              r31[1] = r32;
              r32 = !r19;
              if (r19) { block = 2541; continue; }
              r32 = r28.metaOff;
            case 2541:
              handler = -1;
              r28 = {style: null, children: null};
              r31[2] = r32;
              r28.style = r31;
              r32 = {count: null};
              r34 = H.globalValue("String");
              r31 = r8.length;
              r31 = Reflect.apply(r34, r9, [r31]);
              r32.count = r31;
              r31 = "models.picker.onlySelectedCount";
              r31 = Reflect.apply(r5, r9, [r31, r32]);
              r28.children = r31;
              r28 = Reflect.apply(r30, r9, [r29, r28]);
              r10.children = r28;
              r0 = Reflect.apply(r27, r9, [r25, r10]);
            case 2611:
              handler = -1;
              r25 = r16.length;
              r10 = 70;
              r3[r10] = r25;
              r10 = 71;
              r3[r10] = r19;
              r19 = r2.primary;
              r10 = 72;
              r3[r10] = r19;
              r19 = r2.textMuted;
              r10 = 73;
              r3[r10] = r19;
              r10 = 74;
              r3[r10] = r22;
              r19 = r8.length;
              r10 = 75;
              r3[r10] = r19;
              r10 = 76;
              r3[r10] = r5;
              r10 = 77;
              r3[r10] = r0;
              r17 = r0;
            case 2690:
              handler = -1;
              r0 = r3[78];
              if (!(r0 === r18)) { block = 2712; continue; }
              r0 = r3[79];
              if (!(r0 === r17)) { block = 2712; continue; }
              r19 = r3[80];
              block = 2796; continue;
            case 2712:
              handler = -1;
              r0 = r1[9];
              r25 = r0.jsxs;
              r0 = r1[3];
              r10 = r0.View;
              r0 = {style: null, children: null};
              r27 = r1[16];
              r27 = r27.metaRow;
              r0.style = r27;
              r27 = [];
              r27[0] = r18;
              r27[1] = r17;
              r0.children = r27;
              r0 = Reflect.apply(r25, r9, [r10, r0]);
              r10 = 78;
              r3[r10] = r18;
              r10 = 79;
              r3[r10] = r17;
              r10 = 80;
              r3[r10] = r0;
              r19 = r0;
            case 2796:
              handler = -1;
              r10 = r3[81];
              r0 = r16.length;
              if (!(r10 === r0)) { block = 2848; continue; }
              r10 = r3[82];
              r0 = r2.errorSoft;
              if (!(r10 === r0)) { block = 2848; continue; }
              r0 = r3[83];
              if (!(r0 === r15)) { block = 2848; continue; }
              r0 = r3[84];
              if (!(r0 === r5)) { block = 2848; continue; }
              r18 = r3[85];
              block = 3028; continue;
            case 2848:
              handler = -1;
              r0 = null;
              if (!r15) { block = 2979; continue; }
              r25 = r16.length;
              r10 = 0;
              r10 = r25 > r10;
              r0 = null;
              if (!r10) { block = 2979; continue; }
              r10 = r1[9];
              r25 = r10.jsx;
              r10 = r1[8];
              r17 = r10.default;
              r10 = {style: null, accessibilityLiveRegion: "polite", children: null};
              r27 = r1[16];
              r28 = r27.errorLine;
              r27 = [];
              r27[0] = r28;
              r28 = {color: null};
              r29 = r2.errorSoft;
              r28.color = r29;
              r27[1] = r28;
              r10.style = r27;
              r27 = H.globalValue("HermesInternal");
              r28 = r27.concat;
              r27 = "localAgentSetup.error.";
              r27 = Reflect.apply(r28, r27, [r15]);
              r27 = Reflect.apply(r5, r9, [r27]);
              r10.children = r27;
              r0 = Reflect.apply(r25, r9, [r17, r10]);
            case 2979:
              handler = -1;
              r17 = r16.length;
              r10 = 81;
              r3[r10] = r17;
              r17 = r2.errorSoft;
              r10 = 82;
              r3[r10] = r17;
              r10 = 83;
              r3[r10] = r15;
              r10 = 84;
              r3[r10] = r5;
              r10 = 85;
              r3[r10] = r0;
              r18 = r0;
            case 3028:
              handler = -1;
              r0 = r3[86];
              if (!(r0 === r24)) { block = 3103; continue; }
              r10 = r3[87];
              r0 = r14.length;
              if (!(r10 === r0)) { block = 3103; continue; }
              r0 = r3[88];
              if (!(r0 === r23)) { block = 3103; continue; }
              r0 = r3[89];
              if (!(r0 === r22)) { block = 3103; continue; }
              r0 = r3[90];
              if (!(r0 === r21)) { block = 3103; continue; }
              r10 = r3[91];
              r0 = r8.length;
              if (!(r10 === r0)) { block = 3103; continue; }
              r0 = r3[92];
              if (!(r0 === r5)) { block = 3103; continue; }
              r17 = r3[93];
              block = 3400; continue;
            case 3103:
              handler = -1;
              r0 = r14.length;
              r34 = 0;
              r10 = r0 > r34;
              r0 = null;
              if (!r10) { block = 3331; continue; }
              r31 = r1[9];
              r27 = r31.jsxs;
              r10 = r1[3];
              r25 = r10.View;
              r10 = {style: null, children: null};
              r28 = r1[16];
              r28 = r28.actionRow;
              r10.style = r28;
              r35 = r31.jsx;
              r30 = r1[4];
              r32 = r30.default;
              r28 = {compact: true, variant: "text", title: null, disabled: null, onPress: null};
              r37 = {count: null};
              r38 = H.globalValue("String");
              r36 = r14.length;
              r36 = Reflect.apply(r38, r9, [r36]);
              r37.count = r36;
              r36 = "models.picker.selectAll";
              r36 = Reflect.apply(r5, r9, [r36, r37]);
              r28.title = r36;
              r36 = r22;
              if (r36) { block = 3233; continue; }
              r36 = r24;
            case 3233:
              handler = -1;
              r28.disabled = r36;
              r28.onPress = r21;
              r32 = Reflect.apply(r35, r9, [r32, r28]);
              r28 = [];
              r28[0] = r32;
              r32 = r8.length;
              r32 = r32 > r34;
              r29 = null;
              if (!r32) { block = 3317; continue; }
              r32 = r31.jsx;
              r31 = r30.default;
              r30 = {compact: true, variant: "text", title: null, onPress: null};
              r34 = "models.picker.clearSelected";
              r34 = Reflect.apply(r5, r9, [r34]);
              r30.title = r34;
              r33 = make25432(r33);
              r30.onPress = r33;
              r29 = Reflect.apply(r32, r9, [r31, r30]);
            case 3317:
              handler = -1;
              r28[1] = r29;
              r10.children = r28;
              r0 = Reflect.apply(r27, r9, [r25, r10]);
            case 3331:
              handler = -1;
              r10 = 86;
              r3[r10] = r24;
              r24 = r14.length;
              r10 = 87;
              r3[r10] = r24;
              r10 = 88;
              r3[r10] = r23;
              r10 = 89;
              r3[r10] = r22;
              r10 = 90;
              r3[r10] = r21;
              r10 = r8.length;
              r8 = 91;
              r3[r8] = r10;
              r8 = 92;
              r3[r8] = r5;
              r8 = 93;
              r3[r8] = r0;
              r17 = r0;
            case 3400:
              handler = -1;
              r0 = r3[94];
              if (!(r0 === r20)) { block = 3438; continue; }
              r0 = r3[95];
              if (!(r0 === r19)) { block = 3438; continue; }
              r0 = r3[96];
              if (!(r0 === r18)) { block = 3438; continue; }
              r0 = r3[97];
              if (!(r0 === r17)) { block = 3438; continue; }
              r10 = r3[98];
              block = 3544; continue;
            case 3438:
              handler = -1;
              r0 = r1[9];
              r21 = r0.jsxs;
              r0 = r1[3];
              r8 = r0.View;
              r0 = {style: null, children: null};
              r22 = r1[16];
              r22 = r22.controls;
              r0.style = r22;
              r22 = [];
              r22[0] = r20;
              r22[1] = r19;
              r22[2] = r18;
              r22[3] = r17;
              r0.children = r22;
              r0 = Reflect.apply(r21, r9, [r8, r0]);
              r8 = 94;
              r3[r8] = r20;
              r8 = 95;
              r3[r8] = r19;
              r8 = 96;
              r3[r8] = r18;
              r8 = 97;
              r3[r8] = r17;
              r8 = 98;
              r3[r8] = r0;
              r10 = r0;
            case 3544:
              handler = -1;
              r8 = r3[99];
              r0 = r16.length;
              if (!(r8 === r0)) { block = 3654; continue; }
              r8 = r3[100];
              r0 = r2.errorSoft;
              if (!(r8 === r0)) { block = 3654; continue; }
              r8 = r3[101];
              r0 = r2.primary;
              if (!(r8 === r0)) { block = 3654; continue; }
              r8 = r3[102];
              r0 = r2.textMuted;
              if (!(r8 === r0)) { block = 3654; continue; }
              r0 = r3[103];
              if (!(r0 === r15)) { block = 3654; continue; }
              r0 = r3[104];
              if (!(r0 === r14)) { block = 3654; continue; }
              r0 = r3[105];
              if (!(r0 === r13)) { block = 3654; continue; }
              r0 = r3[106];
              if (!(r0 === r12)) { block = 3654; continue; }
              r0 = r3[107];
              if (!(r0 === r11)) { block = 3654; continue; }
              r0 = r3[108];
              if (!(r0 === r5)) { block = 3654; continue; }
              r8 = r3[109];
              block = 4465; continue;
            case 3654:
              handler = -1;
              if (!r13) { block = 3671; continue; }
              r17 = r16.length;
              r0 = 0;
              if (r17 === r0) { block = 4197; continue; }
            case 3671:
              handler = -1;
              if (!r15) { block = 3688; continue; }
              r17 = r16.length;
              r0 = 0;
              if (r17 === r0) { block = 3915; continue; }
            case 3688:
              handler = -1;
              r17 = r14.length;
              r0 = 0;
              if (r17 === r0) { block = 3787; continue; }
              r0 = r1[9];
              r18 = r0.jsx;
              r0 = r1[3];
              r17 = r0.FlatList;
              r0 = {style: null, contentContainerStyle: null, data: null, keyExtractor: null, renderItem: null, getItemLayout: null, initialNumToRender: 14, maxToRenderPerBatch: 24, updateCellsBatchingPeriod: 40, windowSize: 7, removeClippedSubviews: true, keyboardShouldPersistTaps: "handled", keyboardDismissMode: "on-drag", showsVerticalScrollIndicator: false};
              r19 = r1[16];
              r20 = r19.list;
              r0.style = r20;
              r19 = r19.listContent;
              r0.contentContainerStyle = r19;
              r0.data = r14;
              r19 = r1[13];
              r0.keyExtractor = r19;
              r0.renderItem = r11;
              r19 = r1[12];
              r0.getItemLayout = r19;
              r0 = Reflect.apply(r18, r9, [r17, r0]);
              block = 3910; continue;
            case 3787:
              handler = -1;
              r20 = r1[9];
              r19 = r20.jsx;
              r17 = r1[3];
              r18 = r17.View;
              r17 = {style: null, children: null};
              r23 = r1[16];
              r21 = r23.state;
              r17.style = r21;
              r22 = r20.jsx;
              r20 = r1[8];
              r21 = r20.default;
              r20 = {style: null, children: null};
              r24 = r23.stateText;
              r23 = [];
              r23[0] = r24;
              r24 = {color: null};
              r25 = r2.textMuted;
              r24.color = r25;
              r23[1] = r24;
              r20.style = r23;
              r23 = "models.picker.noMatch";
              r23 = Reflect.apply(r5, r9, [r23]);
              r20.children = r23;
              r20 = Reflect.apply(r22, r9, [r21, r20]);
              r17.children = r20;
              r0 = Reflect.apply(r19, r9, [r18, r17]);
            case 3910:
              handler = -1;
              block = 4192; continue;
            case 3915:
              handler = -1;
              r21 = r1[9];
              r19 = r21.jsxs;
              r17 = r1[3];
              r18 = r17.View;
              r17 = {style: null, children: null};
              r25 = r1[16];
              r20 = r25.state;
              r17.style = r20;
              r24 = r21.jsx;
              r22 = r1[8];
              r23 = r22.default;
              r20 = {style: null, children: null};
              r28 = r25.stateText;
              r27 = [];
              r27[0] = r28;
              r28 = {color: null};
              r29 = r2.errorSoft;
              r28.color = r29;
              r27[1] = r28;
              r20.style = r27;
              r26 = H.globalValue("HermesInternal");
              r27 = r26.concat;
              r26 = "localAgentSetup.error.";
              r26 = Reflect.apply(r27, r26, [r15]);
              r26 = Reflect.apply(r5, r9, [r26]);
              r20.children = r26;
              r23 = Reflect.apply(r24, r9, [r23, r20]);
              r20 = [];
              r20[0] = r23;
              r24 = r21.jsx;
              r23 = r22.default;
              r22 = {style: null, children: null};
              r26 = r25.stateHint;
              r25 = [];
              r25[0] = r26;
              r26 = {color: null};
              r27 = r2.textMuted;
              r26.color = r27;
              r25[1] = r26;
              r22.style = r25;
              r25 = "models.picker.emptyListHint";
              r25 = Reflect.apply(r5, r9, [r25]);
              r22.children = r25;
              r22 = Reflect.apply(r24, r9, [r23, r22]);
              r20[1] = r22;
              r23 = r21.jsx;
              r21 = r1[4];
              r22 = r21.default;
              r21 = {compact: true, variant: "ghost", title: null, onPress: null};
              r24 = "models.manage.retry";
              r24 = Reflect.apply(r5, r9, [r24]);
              r21.title = r24;
              r21.onPress = r12;
              r21 = Reflect.apply(r23, r9, [r22, r21]);
              r20[2] = r21;
              r17.children = r20;
              r0 = Reflect.apply(r19, r9, [r18, r17]);
            case 4192:
              handler = -1;
              block = 4364; continue;
            case 4197:
              handler = -1;
              r21 = r1[9];
              r19 = r21.jsxs;
              r20 = r1[3];
              r18 = r20.View;
              r17 = {style: null, children: null};
              r24 = r1[16];
              r22 = r24.state;
              r17.style = r22;
              r23 = r21.jsx;
              r22 = r20.ActivityIndicator;
              r20 = {color: null};
              r25 = r2.primary;
              r20.color = r25;
              r22 = Reflect.apply(r23, r9, [r22, r20]);
              r20 = [];
              r20[0] = r22;
              r23 = r21.jsx;
              r21 = r1[8];
              r22 = r21.default;
              r21 = {style: null, children: null};
              r25 = r24.stateText;
              r24 = [];
              r24[0] = r25;
              r25 = {color: null};
              r26 = r2.textMuted;
              r25.color = r26;
              r24[1] = r25;
              r21.style = r24;
              r24 = "models.picker.loading";
              r24 = Reflect.apply(r5, r9, [r24]);
              r21.children = r24;
              r21 = Reflect.apply(r23, r9, [r22, r21]);
              r20[1] = r21;
              r17.children = r20;
              r0 = Reflect.apply(r19, r9, [r18, r17]);
            case 4364:
              handler = -1;
              r17 = r16.length;
              r16 = 99;
              r3[r16] = r17;
              r17 = r2.errorSoft;
              r16 = 100;
              r3[r16] = r17;
              r17 = r2.primary;
              r16 = 101;
              r3[r16] = r17;
              r16 = r2.textMuted;
              r2 = 102;
              r3[r2] = r16;
              r2 = 103;
              r3[r2] = r15;
              r2 = 104;
              r3[r2] = r14;
              r2 = 105;
              r3[r2] = r13;
              r2 = 106;
              r3[r2] = r12;
              r2 = 107;
              r3[r2] = r11;
              r2 = 108;
              r3[r2] = r5;
              r2 = 109;
              r3[r2] = r0;
              r8 = r0;
            case 4465:
              handler = -1;
              r0 = r3[110];
              if (!(r0 === r10)) { block = 4487; continue; }
              r0 = r3[111];
              if (!(r0 === r8)) { block = 4487; continue; }
              r5 = r3[112];
              block = 4570; continue;
            case 4487:
              handler = -1;
              r0 = r1[9];
              r11 = r0.jsxs;
              r0 = r1[3];
              r2 = r0.View;
              r0 = {style: null, children: null};
              r12 = r1[16];
              r12 = r12.body;
              r0.style = r12;
              r12 = [];
              r12[0] = r10;
              r12[1] = r8;
              r0.children = r12;
              r0 = Reflect.apply(r11, r9, [r2, r0]);
              r2 = 110;
              r3[r2] = r10;
              r2 = 111;
              r3[r2] = r8;
              r2 = 112;
              r3[r2] = r0;
              r5 = r0;
            case 4570:
              handler = -1;
              r0 = r3[113];
              if (!(r0 === r7)) { block = 4608; continue; }
              r0 = r3[114];
              if (!(r0 === r6)) { block = 4608; continue; }
              r0 = r3[115];
              if (!(r0 === r5)) { block = 4608; continue; }
              r0 = r3[116];
              if (!(r0 === r4)) { block = 4608; continue; }
              r0 = r3[117];
              block = 4696; continue;
            case 4608:
              handler = -1;
              r2 = r1[9];
              r8 = r2.jsx;
              r1 = r1[6];
              r2 = r1.default;
              r1 = {title: null, onBack: null, right: null, children: null};
              r1.title = r4;
              r1.onBack = r7;
              r1.right = r6;
              r1.children = r5;
              r1 = Reflect.apply(r8, r9, [r2, r1]);
              r2 = 113;
              r3[r2] = r7;
              r2 = 114;
              r3[r2] = r6;
              r2 = 115;
              r3[r2] = r5;
              r2 = 116;
              r3[r2] = r4;
              r2 = 117;
              r3[r2] = r1;
              r0 = r1;
            case 4696:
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

  // F14680 · _temp4
  function make14680(env) {
    return H.capture(function _temp4(arg1, arg2) {
      const value = {length: null, offset: null, index: null};
      const value2 = env[10];
      value.length = value2;
      const value3 = value2 * arg2;
      value.offset = value3;
      value.index = arg2;
      return value;
    }, env);
  }

  // F14681 · _temp3
  function make14681(env) {
    return H.capture(function _temp3(arg1) {
      return arg1;
    }, env);
  }

  // F14682 · _temp2
  function make14682(env) {
    return H.capture(function _temp2(arg1) {
      return !arg1;
    }, env);
  }

  // F14683 · _temp
  function make14683(env) {
    return H.capture(function _temp(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r1 = arg1;
      r2 = r1.pressed;
      r1 = r3[16];
      r4 = r1.searchClear;
      r1 = [];
      r1[0] = r4;
      if (r2) {
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[12];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r3 = r3.localAgentStyles;
        r2 = r3.pressedDim;
      }
      r1[1] = r2;
      return r1;
    }, env);
  }

  // F25422 · t1
  function make25422(env) {
    return H.capture(function t1(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = arg1;
      r2 = r1.pressed;
      r3 = env.p;
      r1 = r3[16];
      r4 = r1.row;
      r1 = [];
      r1[0] = r4;
      r4 = {borderBottomColor: null};
      r5 = env;
      r5 = r5[2];
      r5 = r5.border;
      r4.borderBottomColor = r5;
      r1[1] = r4;
      if (r2) {
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[12];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r3 = r3.localAgentStyles;
        r2 = r3.pressedDim;
      }
      r1[2] = r2;
      return r1;
    }, env);
  }

  // F25423 · t2
  function make25423(env) {
    return H.capture(function t2() {
      const value = env[1];
      const value2 = env[0];
      return value(value2);
    }, env);
  }

  // F25424
  function make25424(env) {
    return H.capture(function fn25424(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arg1;
      r1 = r3.toLowerCase;
      r2 = Reflect.apply(r1, r3, []);
      r1 = r2.includes;
      r4 = env;
      r4 = r4[9];
      r1 = Reflect.apply(r1, r2, [r4]);
      if (!(r1)) {
        r2 = env.p;
        r5 = r2[0];
        r2 = r2[1];
        r2 = r2[15];
        r0 = void 0;
        r2 = Reflect.apply(r5, r0, [r2]);
        r2 = r2.stripModelGroup;
        r3 = Reflect.apply(r2, r0, [r3]);
        r2 = r3.toLowerCase;
        r3 = Reflect.apply(r2, r3, []);
        r2 = r3.includes;
        r1 = Reflect.apply(r2, r3, [r4]);
      }
      return r1;
    }, env);
  }

  // F25425
  function make25425(env) {
    return H.capture(function fn25425(arg1) {
      const value = env[8];
      const get_has = value.has;
      return Reflect.apply(get_has, value, [arg1]);
    }, env);
  }

  // F25426 · t4
  function make25426(env) {
    return H.capture(function t4(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r6 = env;
      r4 = H.scope(null);
      r5 = arg1;
      r4[0] = r5;
      r3 = r6[4];
      r7 = r6[8];
      r2 = r7.has;
      r2 = Reflect.apply(r2, r7, [r5]);
      r6 = r6[0];
      if (!(r2)) {
        r2 = [];
        r8 = 0;
        r10 = r2;
        r9 = r6;
        r0 = H.append(r10, r9, r8);
        H.own(r2, r0, r5, true);
      } else {
        r5 = r6.filter;
        r4 = make33159(r4);
        r2 = Reflect.apply(r5, r6, [r4]);
      }
      r1 = void 0;
      r2 = Reflect.apply(r3, r1, [r2]);
      return r1;
    }, env);
  }

  // F25427 · t5
  function make25427(env) {
    return H.capture(function t5() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = void 0;
              r6 = void 0;
              r5 = r1[0];
              r2 = [];
              r9 = 0;
              r11 = r2;
              r10 = r5;
              r3 = H.append(r11, r10, r9);
              r3 = globalThis;
              r3 = H.globalValue("Set");
              r4 = void 0;
              r12 = r4;
              r11 = r5;
              r3 = Reflect.construct(r3, [r11]);
              r5 = H.isObject(r3) ? r3 : r4;
              r7 = r1[10];
              r3 = r7;
              r4 = H.begin(r3);
            case 63:
              handler = -1;
              r7 = r3;
              step = H.next(r4); if (step) { r8 = step.value; } else { r4 = r8 = void 0; };
              r7 = r4;
              if (r7 === r0) { block = 127; continue; }
              handler = 120;
              r6 = r8;
              r7 = r5.has;
              r7 = Reflect.apply(r7, r5, [r8]);
              if (r7) { block = 118; continue; }
              r7 = r5.add;
              r8 = r6;
              r7 = Reflect.apply(r7, r5, [r8]);
              r7 = r2.push;
              r7 = Reflect.apply(r7, r2, [r8]);
              block = 63; continue;
            case 118:
              handler = 120;
              block = 63; continue;
            case 120:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 127:
              handler = -1;
              r1 = r1[4];
              r1 = Reflect.apply(r1, r0, [r2]);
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

  // F25428 · t6
  function make25428(env) {
    return H.capture(function t6(arg1) {
      const get_item = arg1.item;
      const get_p = env.p;
      const value = get_p[9];
      const get_jsx = value.jsx;
      const value2 = get_p[11];
      const value3 = {model: null, label: null, tag: null, picked: null, providerId: null, vendor: null, vendors: null, onToggle: null};
      value3.model = get_item;
      const value4 = get_p[0];
      const value5 = get_p[1];
      const value6 = value5[15];
      const value7 = value4(value6);
      const get_stripModelGroup = value7.stripModelGroup;
      const value8 = get_stripModelGroup(get_item);
      value3.label = value8;
      const value9 = value5[15];
      const value10 = value4(value9);
      const get_duplicateGroupTag = value10.duplicateGroupTag;
      const value11 = env[7];
      const value12 = get_duplicateGroupTag(get_item, value11);
      value3.tag = value12;
      const value13 = env[8];
      const get_has = value13.has;
      const value14 = Reflect.apply(get_has, value13, [get_item]);
      value3.picked = value14;
      const value15 = env[1];
      value3.providerId = value15;
      const value16 = env[3];
      const value17 = value16(get_item);
      value3.vendor = value17;
      const value18 = env[2];
      value3.vendors = value18;
      const value19 = env[11];
      value3.onToggle = value19;
      return get_jsx(value2, value3);
    }, env);
  }

  // F25429
  function make25429(env) {
    return H.capture(function fn25429(arg1) {
      const value = env[8];
      const get_has = value.has;
      return Reflect.apply(get_has, value, [arg1]);
    }, env);
  }

  // F25430 · onPress
  function make25430(env) {
    return H.capture(function onPress() {
      const value = env[5];
      return value("");
    }, env);
  }

  // F25431 · onPress
  function make25431(env) {
    return H.capture(function onPress() {
      const value = env[6];
      const get_p = env.p;
      const value2 = get_p[14];
      return value(value2);
    }, env);
  }

  // F25432 · onPress
  function make25432(env) {
    return H.capture(function onPress() {
      const value = env[4];
      const value2 = [];
      return value(value2);
    }, env);
  }

  // F33159
  function make33159(env) {
    return H.capture(function fn33159(arg1) {
      const value = env[0];
      return arg1 !== value;
    }, env);
  }

  return make2098(void 0);
};
