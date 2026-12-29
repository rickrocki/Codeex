// Metro 2289 · DailyListPage
module.exports = function(H) {
  // F2290
  function make2290(env) {
    return H.capture(function module2289(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[13] = make16085(void 0);
      scope[14] = make16086(scope);
      scope[15] = make16087(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make16088(scope);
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
      const value18 = dependencies[8];
      const imported12 = metroRequire(value18);
      scope[8] = imported12;
      scope[9] = 56;
      const value19 = dependencies[9];
      const imported13 = metroRequire(value19);
      const get_fontScaleOf = imported13.fontScaleOf;
      const value20 = dependencies[9];
      const imported14 = metroRequire(value20);
      const get_DEFAULT_FONT_SCALE_LEVEL = imported14.DEFAULT_FONT_SCALE_LEVEL;
      const value21 = get_fontScaleOf(get_DEFAULT_FONT_SCALE_LEVEL);
      scope[10] = value21;
      scope[11] = 148;
      scope[12] = 400;
      return void 0;
    }, env);
  }

  // F16085 · formatGroupDate
  function make16085(env) {
    return H.capture(function formatGroupDate(arg1) {
      const global_Date = H.globalValue("Date");
      const value = Reflect.construct(global_Date, [arg1]);
      const value2 = H.isObject(value) ? value : void 0;
      const get_getFullYear = value2.getFullYear;
      const value3 = Reflect.apply(get_getFullYear, value2, []);
      const get_getMonth = value2.getMonth;
      const value4 = Reflect.apply(get_getMonth, value2, []);
      const value5 = value4 + 1;
      const global_String = H.globalValue("String");
      const value6 = global_String(value5);
      const get_padStart = value6.padStart;
      const value7 = Reflect.apply(get_padStart, value6, [2, "0"]);
      const get_getDate = value2.getDate;
      const value8 = Reflect.apply(get_getDate, value2, []);
      const global_String2 = H.globalValue("String");
      const value9 = global_String2(value8);
      const get_padStart2 = value9.padStart;
      const value10 = Reflect.apply(get_padStart2, value9, [2, "0"]);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [value3, "-", value7, "-", value10]);
    }, env);
  }

  // F16086 · DailyRowItem
  function make16086(env) {
    return H.capture(function DailyRowItem(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = H.scope(null);
            r6 = arg1;
            r16 = r3[0];
            r15 = r3[1];
            r4 = r15[10];
            r1 = void 0;
            r4 = Reflect.apply(r16, r1, [r4]);
            r4 = r4.c;
            r0 = 50;
            r4 = Reflect.apply(r4, r1, [r0]);
            r10 = r6.row;
            r2[0] = r10;
            r22 = r6.icon;
            r20 = r6.rowHeight;
            r11 = r6.titleColor;
            r8 = r6.metaColor;
            r5 = r6.mutedColor;
            r12 = r6.deleteLabel;
            r14 = r6.renameLabel;
            r17 = r6.onRename;
            r2[1] = r17;
            r19 = r6.downloadLabel;
            r18 = r6.onOpenFile;
            r2[2] = r18;
            r7 = r6.onOpen;
            r2[3] = r7;
            r13 = r6.onRemove;
            r2[4] = r13;
            r6 = r4[0];
            if (!(r6 === r20)) { block = 154; continue; }
            r9 = r4[1];
            block = 212; continue;
          case 154:
            r6 = r15[11];
            r6 = Reflect.apply(r16, r1, [r6]);
            r6 = r6.styles;
            r21 = r6.sheetRowWrap;
            r6 = [];
            r6[0] = r21;
            r21 = {height: null};
            r21.height = r20;
            r6[1] = r21;
            r0 = 0;
            r4[r0] = r20;
            r0 = 1;
            r4[r0] = r6;
            r9 = r6;
          case 212:
            r21 = r10.title;
            if (r21) { block = 225; continue; }
            r21 = r10.url;
          case 225:
            r6 = r4[2];
            if (!(r6 === r7)) { block = 252; continue; }
            r20 = r4[3];
            r6 = r10.url;
            if (!(r20 === r6)) { block = 252; continue; }
            r20 = r4[4];
            block = 286; continue;
          case 252:
            r6 = make26533(r2);
            r0 = 2;
            r4[r0] = r7;
            r7 = r10.url;
            r0 = 3;
            r4[r0] = r7;
            r0 = 4;
            r4[r0] = r6;
            r20 = r6;
          case 286:
            r6 = r4[5];
            if (!(r6 === r11)) { block = 300; continue; }
            r24 = r4[6];
            block = 363; continue;
          case 300:
            r6 = r15[11];
            r6 = Reflect.apply(r16, r1, [r6]);
            r6 = r6.styles;
            r7 = r6.sheetRowTitle;
            r6 = [];
            r6[0] = r7;
            r7 = {color: null, fontSize: 14};
            r7.color = r11;
            r6[1] = r7;
            r0 = 5;
            r4[r0] = r11;
            r0 = 6;
            r4[r0] = r6;
            r24 = r6;
          case 363:
            r7 = r10.title;
            if (r7) { block = 376; continue; }
            r7 = r10.url;
          case 376:
            r6 = r4[7];
            if (!(r6 === r24)) { block = 398; continue; }
            r6 = r4[8];
            if (!(r6 === r7)) { block = 398; continue; }
            r23 = r4[9];
            block = 464; continue;
          case 398:
            r6 = r3[8];
            r26 = r6.jsx;
            r6 = r3[4];
            r25 = r6.default;
            r6 = {numberOfLines: 1, style: null, children: null};
            r6.style = r24;
            r6.children = r7;
            r6 = Reflect.apply(r26, r1, [r25, r6]);
            r0 = 7;
            r4[r0] = r24;
            r0 = 8;
            r4[r0] = r7;
            r0 = 9;
            r4[r0] = r6;
            r23 = r6;
          case 464:
            r6 = r4[10];
            if (!(r6 === r8)) { block = 478; continue; }
            r7 = r4[11];
            block = 541; continue;
          case 478:
            r6 = r15[11];
            r6 = Reflect.apply(r16, r1, [r6]);
            r6 = r6.styles;
            r24 = r6.sheetRowMeta;
            r6 = [];
            r6[0] = r24;
            r24 = {color: null, fontSize: 12};
            r24.color = r8;
            r6[1] = r24;
            r0 = 10;
            r4[r0] = r8;
            r0 = 11;
            r4[r0] = r6;
            r7 = r6;
          case 541:
            r8 = r4[12];
            r6 = r10.meta;
            if (!(r8 === r6)) { block = 569; continue; }
            r6 = r4[13];
            if (!(r6 === r7)) { block = 569; continue; }
            r8 = r4[14];
            block = 647; continue;
          case 569:
            r6 = r3[8];
            r25 = r6.jsx;
            r6 = r3[4];
            r24 = r6.default;
            r6 = {numberOfLines: 1, style: null, ellipsizeMode: "middle", children: null};
            r6.style = r7;
            r26 = r10.meta;
            r6.children = r26;
            r6 = Reflect.apply(r25, r1, [r24, r6]);
            r24 = r10.meta;
            r0 = 12;
            r4[r0] = r24;
            r0 = 13;
            r4[r0] = r7;
            r0 = 14;
            r4[r0] = r6;
            r8 = r6;
          case 647:
            r6 = r4[15];
            if (!(r6 === r23)) { block = 669; continue; }
            r6 = r4[16];
            if (!(r6 === r8)) { block = 669; continue; }
            r7 = r4[17];
            block = 763; continue;
          case 669:
            r6 = r3[8];
            r25 = r6.jsxs;
            r6 = r3[3];
            r24 = r6.View;
            r6 = {style: null, children: null};
            r26 = r15[11];
            r26 = Reflect.apply(r16, r1, [r26]);
            r26 = r26.styles;
            r26 = r26.sheetRowText;
            r6.style = r26;
            r26 = [];
            r26[0] = r23;
            r26[1] = r8;
            r6.children = r26;
            r6 = Reflect.apply(r25, r1, [r24, r6]);
            r0 = 15;
            r4[r0] = r23;
            r0 = 16;
            r4[r0] = r8;
            r0 = 17;
            r4[r0] = r6;
            r7 = r6;
          case 763:
            r6 = r4[18];
            if (!(r6 === r22)) { block = 801; continue; }
            r6 = r4[19];
            if (!(r6 === r21)) { block = 801; continue; }
            r6 = r4[20];
            if (!(r6 === r20)) { block = 801; continue; }
            r6 = r4[21];
            if (!(r6 === r7)) { block = 801; continue; }
            r8 = r4[22];
            block = 921; continue;
          case 801:
            r6 = r3[8];
            r24 = r6.jsxs;
            r6 = r3[7];
            r23 = r6.default;
            r6 = {style: null, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
            r25 = r15[11];
            r25 = Reflect.apply(r16, r1, [r25]);
            r25 = r25.styles;
            r25 = r25.sheetRow;
            r6.style = r25;
            r6.accessibilityLabel = r21;
            r6.onPress = r20;
            r25 = [];
            r25[0] = r22;
            r25[1] = r7;
            r6.children = r25;
            r6 = Reflect.apply(r24, r1, [r23, r6]);
            r0 = 18;
            r4[r0] = r22;
            r0 = 19;
            r4[r0] = r21;
            r0 = 20;
            r4[r0] = r20;
            r0 = 21;
            r4[r0] = r7;
            r0 = 22;
            r4[r0] = r6;
            r8 = r6;
          case 921:
            r6 = r4[23];
            if (!(r6 === r19)) { block = 962; continue; }
            r6 = r4[24];
            if (!(r6 === r18)) { block = 962; continue; }
            r6 = r4[25];
            if (!(r6 === r10)) { block = 962; continue; }
            r6 = r4[26];
            if (!(r6 === r11)) { block = 962; continue; }
            r7 = r4[27];
            block = 1185; continue;
          case 962:
            r6 = null;
            if (!r18) { block = 1147; continue; }
            r23 = r3[8];
            r22 = r23.jsx;
            r20 = r3[7];
            r21 = r20.default;
            r20 = {style: null, hitSlop: 8, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
            r24 = r15[11];
            r24 = Reflect.apply(r16, r1, [r24]);
            r24 = r24.styles;
            r25 = r24.sheetClear;
            r24 = [];
            r24[0] = r25;
            r25 = {maxWidth: "38%"};
            r24[1] = r25;
            r20.style = r24;
            r20.accessibilityLabel = r19;
            r24 = make26534(r2);
            r20.onPress = r24;
            r25 = r23.jsx;
            r23 = r3[4];
            r24 = r23.default;
            r23 = {numberOfLines: 1, ellipsizeMode: "tail", style: null, children: null};
            r26 = r15[11];
            r26 = Reflect.apply(r16, r1, [r26]);
            r26 = r26.styles;
            r27 = r26.sheetClearText;
            r26 = [];
            r26[0] = r27;
            r27 = {color: null};
            r27.color = r11;
            r26[1] = r27;
            r23.style = r26;
            r23.children = r19;
            r23 = Reflect.apply(r25, r1, [r24, r23]);
            r20.children = r23;
            r6 = Reflect.apply(r22, r1, [r21, r20]);
          case 1147:
            r0 = 23;
            r4[r0] = r19;
            r0 = 24;
            r4[r0] = r18;
            r0 = 25;
            r4[r0] = r10;
            r0 = 26;
            r4[r0] = r11;
            r0 = 27;
            r4[r0] = r6;
            r7 = r6;
          case 1185:
            r6 = r4[28];
            if (!(r6 === r5)) { block = 1244; continue; }
            r6 = r4[29];
            if (!(r6 === r17)) { block = 1244; continue; }
            r6 = r4[30];
            if (!(r6 === r14)) { block = 1244; continue; }
            r11 = r4[31];
            r6 = r10.id;
            if (!(r11 === r6)) { block = 1244; continue; }
            r11 = r4[32];
            r6 = r10.title;
            if (!(r11 === r6)) { block = 1244; continue; }
            r6 = r4[33];
            block = 1419; continue;
          case 1244:
            r11 = null;
            if (!r17) { block = 1364; continue; }
            r21 = r3[8];
            r20 = r21.jsx;
            r18 = r3[7];
            r19 = r18.default;
            r18 = {style: null, hitSlop: 8, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
            r22 = r15[11];
            r22 = Reflect.apply(r16, r1, [r22]);
            r22 = r22.styles;
            r22 = r22.sheetDelete;
            r18.style = r22;
            r18.accessibilityLabel = r14;
            r22 = make26535(r2);
            r18.onPress = r22;
            r23 = r21.jsx;
            r21 = r15[12];
            r21 = Reflect.apply(r16, r1, [r21]);
            r22 = r21.IconEditOutline16;
            r21 = {size: 14, color: null};
            r21.color = r5;
            r21 = Reflect.apply(r23, r1, [r22, r21]);
            r18.children = r21;
            r11 = Reflect.apply(r20, r1, [r19, r18]);
          case 1364:
            r0 = 28;
            r4[r0] = r5;
            r0 = 29;
            r4[r0] = r17;
            r0 = 30;
            r4[r0] = r14;
            r14 = r10.id;
            r0 = 31;
            r4[r0] = r14;
            r14 = r10.title;
            r0 = 32;
            r4[r0] = r14;
            r0 = 33;
            r4[r0] = r11;
            r6 = r11;
          case 1419:
            r11 = r4[34];
            if (!(r11 === r13)) { block = 1459; continue; }
            r14 = r4[35];
            r11 = r10.id;
            if (!(r14 === r11)) { block = 1459; continue; }
            r14 = r4[36];
            r11 = r10.url;
            if (!(r14 === r11)) { block = 1459; continue; }
            r11 = r4[37];
            block = 1505; continue;
          case 1459:
            r2 = make26536(r2);
            r0 = 34;
            r4[r0] = r13;
            r13 = r10.id;
            r0 = 35;
            r4[r0] = r13;
            r10 = r10.url;
            r0 = 36;
            r4[r0] = r10;
            r0 = 37;
            r4[r0] = r2;
            r11 = r2;
          case 1505:
            r2 = r4[38];
            if (!(r2 === r5)) { block = 1519; continue; }
            r10 = r4[39];
            block = 1580; continue;
          case 1519:
            r2 = r3[8];
            r14 = r2.jsx;
            r2 = r15[12];
            r2 = Reflect.apply(r16, r1, [r2]);
            r13 = r2.IconTrashOutline16;
            r2 = {size: 14, color: null};
            r2.color = r5;
            r2 = Reflect.apply(r14, r1, [r13, r2]);
            r0 = 38;
            r4[r0] = r5;
            r0 = 39;
            r4[r0] = r2;
            r10 = r2;
          case 1580:
            r2 = r4[40];
            if (!(r2 === r12)) { block = 1610; continue; }
            r2 = r4[41];
            if (!(r2 === r11)) { block = 1610; continue; }
            r2 = r4[42];
            if (!(r2 === r10)) { block = 1610; continue; }
            r5 = r4[43];
            block = 1711; continue;
          case 1610:
            r2 = r3[8];
            r14 = r2.jsx;
            r2 = r3[7];
            r13 = r2.default;
            r2 = {style: null, hitSlop: 8, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
            r15 = r15[11];
            r15 = Reflect.apply(r16, r1, [r15]);
            r15 = r15.styles;
            r15 = r15.sheetDelete;
            r2.style = r15;
            r2.accessibilityLabel = r12;
            r2.onPress = r11;
            r2.children = r10;
            r2 = Reflect.apply(r14, r1, [r13, r2]);
            r0 = 40;
            r4[r0] = r12;
            r0 = 41;
            r4[r0] = r11;
            r0 = 42;
            r4[r0] = r10;
            r0 = 43;
            r4[r0] = r2;
            r5 = r2;
          case 1711:
            r2 = r4[44];
            if (!(r2 === r9)) { block = 1757; continue; }
            r2 = r4[45];
            if (!(r2 === r8)) { block = 1757; continue; }
            r2 = r4[46];
            if (!(r2 === r7)) { block = 1757; continue; }
            r2 = r4[47];
            if (!(r2 === r6)) { block = 1757; continue; }
            r2 = r4[48];
            if (!(r2 === r5)) { block = 1757; continue; }
            r2 = r4[49];
            block = 1860; continue;
          case 1757:
            r10 = r3[8];
            r11 = r10.jsxs;
            r3 = r3[3];
            r10 = r3.View;
            r3 = {style: null, children: null};
            r3.style = r9;
            r12 = [];
            r12[0] = r8;
            r12[1] = r7;
            r12[2] = r6;
            r12[3] = r5;
            r3.children = r12;
            r3 = Reflect.apply(r11, r1, [r10, r3]);
            r0 = 44;
            r4[r0] = r9;
            r0 = 45;
            r4[r0] = r8;
            r0 = 46;
            r4[r0] = r7;
            r0 = 47;
            r4[r0] = r6;
            r0 = 48;
            r4[r0] = r5;
            r0 = 49;
            r4[r0] = r3;
            r2 = r3;
          case 1860:
            return r2;
        }
      }
    }, env);
  }

  // F16087 · DailyRenameRow
  function make16087(env) {
    return H.capture(function DailyRenameRow(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = arg1;
            r16 = r3[0];
            r15 = r3[1];
            r4 = r15[10];
            r1 = void 0;
            r4 = Reflect.apply(r16, r1, [r4]);
            r4 = r4.c;
            r0 = 35;
            r4 = Reflect.apply(r4, r1, [r0]);
            r9 = r2.icon;
            r6 = r2.rowHeight;
            r5 = r2.value;
            r13 = r2.onChangeText;
            r14 = r2.onCommit;
            r12 = r2.onCancel;
            r2 = r15[13];
            r2 = Reflect.apply(r16, r1, [r2]);
            r2 = r2.useTheme;
            r2 = Reflect.apply(r2, r1, []);
            r8 = r2.colors;
            r2 = r15[14];
            r2 = Reflect.apply(r16, r1, [r2]);
            r2 = r2.useT;
            r10 = Reflect.apply(r2, r1, []);
            r2 = r4[0];
            if (!(r2 === r10)) { block = 127; continue; }
            r17 = r4[1];
            block = 152; continue;
          case 127:
            r2 = "browser.action.rename";
            r2 = Reflect.apply(r10, r1, [r2]);
            r0 = 0;
            r4[r0] = r10;
            r0 = 1;
            r4[r0] = r2;
            r17 = r2;
          case 152:
            r2 = r4[2];
            if (!(r2 === r6)) { block = 166; continue; }
            r7 = r4[3];
            block = 229; continue;
          case 166:
            r2 = r15[11];
            r2 = Reflect.apply(r16, r1, [r2]);
            r2 = r2.styles;
            r11 = r2.sheetRowWrap;
            r2 = [];
            r2[0] = r11;
            r11 = {height: null, paddingHorizontal: 12};
            r11.height = r6;
            r2[1] = r11;
            r0 = 2;
            r4[r0] = r6;
            r0 = 3;
            r4[r0] = r2;
            r7 = r2;
          case 229:
            r6 = r4[4];
            r2 = r8.text;
            if (!(r6 === r2)) { block = 248; continue; }
            r11 = r4[5];
            block = 321; continue;
          case 248:
            r2 = r15[11];
            r2 = Reflect.apply(r16, r1, [r2]);
            r2 = r2.styles;
            r6 = r2.tabsSearchInput;
            r2 = [];
            r2[0] = r6;
            r6 = {flex: 1, minWidth: 0, color: null};
            r18 = r8.text;
            r6.color = r18;
            r2[1] = r6;
            r6 = r8.text;
            r0 = 4;
            r4[r0] = r6;
            r0 = 5;
            r4[r0] = r2;
            r11 = r2;
          case 321:
            r6 = r4[6];
            r2 = r8.placeholder;
            if (!(r6 === r2)) { block = 383; continue; }
            r2 = r4[7];
            if (!(r2 === r17)) { block = 383; continue; }
            r2 = r4[8];
            if (!(r2 === r13)) { block = 383; continue; }
            r2 = r4[9];
            if (!(r2 === r14)) { block = 383; continue; }
            r2 = r4[10];
            if (!(r2 === r11)) { block = 383; continue; }
            r2 = r4[11];
            if (!(r2 === r5)) { block = 383; continue; }
            r6 = r4[12];
            block = 507; continue;
          case 383:
            r2 = r3[8];
            r19 = r2.jsx;
            r2 = r3[5];
            r18 = r2.default;
            r2 = {autoFocus: true, value: null, onChangeText: null, onSubmitEditing: null, returnKeyType: "done", placeholder: null, placeholderTextColor: null, accessibilityLabel: null, style: null};
            r2.value = r5;
            r2.onChangeText = r13;
            r2.onSubmitEditing = r14;
            r2.placeholder = r17;
            r20 = r8.placeholder;
            r2.placeholderTextColor = r20;
            r2.accessibilityLabel = r17;
            r2.style = r11;
            r2 = Reflect.apply(r19, r1, [r18, r2]);
            r18 = r8.placeholder;
            r0 = 6;
            r4[r0] = r18;
            r0 = 7;
            r4[r0] = r17;
            r0 = 8;
            r4[r0] = r13;
            r0 = 9;
            r4[r0] = r14;
            r0 = 10;
            r4[r0] = r11;
            r0 = 11;
            r4[r0] = r5;
            r0 = 12;
            r4[r0] = r2;
            r6 = r2;
          case 507:
            r2 = r4[13];
            if (!(r2 === r10)) { block = 521; continue; }
            r13 = r4[14];
            block = 547; continue;
          case 521:
            r2 = "common.save";
            r2 = Reflect.apply(r10, r1, [r2]);
            r0 = 13;
            r4[r0] = r10;
            r0 = 14;
            r4[r0] = r2;
            r13 = r2;
          case 547:
            r5 = r4[15];
            r2 = r8.primary;
            if (!(r5 === r2)) { block = 566; continue; }
            r11 = r4[16];
            block = 637; continue;
          case 566:
            r2 = r3[8];
            r17 = r2.jsx;
            r2 = r15[12];
            r2 = Reflect.apply(r16, r1, [r2]);
            r5 = r2.IconCheckOutline16;
            r2 = {size: 16, color: null};
            r18 = r8.primary;
            r2.color = r18;
            r2 = Reflect.apply(r17, r1, [r5, r2]);
            r5 = r8.primary;
            r0 = 15;
            r4[r0] = r5;
            r0 = 16;
            r4[r0] = r2;
            r11 = r2;
          case 637:
            r2 = r4[17];
            if (!(r2 === r14)) { block = 667; continue; }
            r2 = r4[18];
            if (!(r2 === r13)) { block = 667; continue; }
            r2 = r4[19];
            if (!(r2 === r11)) { block = 667; continue; }
            r5 = r4[20];
            block = 768; continue;
          case 667:
            r2 = r3[8];
            r18 = r2.jsx;
            r2 = r3[7];
            r17 = r2.default;
            r2 = {style: null, hitSlop: 8, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
            r19 = r15[11];
            r19 = Reflect.apply(r16, r1, [r19]);
            r19 = r19.styles;
            r19 = r19.sheetDelete;
            r2.style = r19;
            r2.accessibilityLabel = r13;
            r2.onPress = r14;
            r2.children = r11;
            r2 = Reflect.apply(r18, r1, [r17, r2]);
            r0 = 17;
            r4[r0] = r14;
            r0 = 18;
            r4[r0] = r13;
            r0 = 19;
            r4[r0] = r11;
            r0 = 20;
            r4[r0] = r2;
            r5 = r2;
          case 768:
            r2 = r4[21];
            if (!(r2 === r10)) { block = 782; continue; }
            r11 = r4[22];
            block = 808; continue;
          case 782:
            r2 = "common.cancel";
            r2 = Reflect.apply(r10, r1, [r2]);
            r0 = 21;
            r4[r0] = r10;
            r0 = 22;
            r4[r0] = r2;
            r11 = r2;
          case 808:
            r10 = r4[23];
            r2 = r8.textMuted;
            if (!(r10 === r2)) { block = 827; continue; }
            r10 = r4[24];
            block = 898; continue;
          case 827:
            r2 = r3[8];
            r14 = r2.jsx;
            r2 = r15[12];
            r2 = Reflect.apply(r16, r1, [r2]);
            r13 = r2.IconCloseOutline16;
            r2 = {size: 16, color: null};
            r17 = r8.textMuted;
            r2.color = r17;
            r2 = Reflect.apply(r14, r1, [r13, r2]);
            r8 = r8.textMuted;
            r0 = 23;
            r4[r0] = r8;
            r0 = 24;
            r4[r0] = r2;
            r10 = r2;
          case 898:
            r2 = r4[25];
            if (!(r2 === r12)) { block = 928; continue; }
            r2 = r4[26];
            if (!(r2 === r11)) { block = 928; continue; }
            r2 = r4[27];
            if (!(r2 === r10)) { block = 928; continue; }
            r8 = r4[28];
            block = 1029; continue;
          case 928:
            r2 = r3[8];
            r14 = r2.jsx;
            r2 = r3[7];
            r13 = r2.default;
            r2 = {style: null, hitSlop: 8, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
            r15 = r15[11];
            r15 = Reflect.apply(r16, r1, [r15]);
            r15 = r15.styles;
            r15 = r15.sheetDelete;
            r2.style = r15;
            r2.accessibilityLabel = r11;
            r2.onPress = r12;
            r2.children = r10;
            r2 = Reflect.apply(r14, r1, [r13, r2]);
            r0 = 25;
            r4[r0] = r12;
            r0 = 26;
            r4[r0] = r11;
            r0 = 27;
            r4[r0] = r10;
            r0 = 28;
            r4[r0] = r2;
            r8 = r2;
          case 1029:
            r2 = r4[29];
            if (!(r2 === r9)) { block = 1075; continue; }
            r2 = r4[30];
            if (!(r2 === r8)) { block = 1075; continue; }
            r2 = r4[31];
            if (!(r2 === r7)) { block = 1075; continue; }
            r2 = r4[32];
            if (!(r2 === r6)) { block = 1075; continue; }
            r2 = r4[33];
            if (!(r2 === r5)) { block = 1075; continue; }
            r2 = r4[34];
            block = 1178; continue;
          case 1075:
            r10 = r3[8];
            r11 = r10.jsxs;
            r3 = r3[3];
            r10 = r3.View;
            r3 = {style: null, children: null};
            r3.style = r7;
            r12 = [];
            r12[0] = r9;
            r12[1] = r6;
            r12[2] = r5;
            r12[3] = r8;
            r3.children = r12;
            r3 = Reflect.apply(r11, r1, [r10, r3]);
            r0 = 29;
            r4[r0] = r9;
            r0 = 30;
            r4[r0] = r8;
            r0 = 31;
            r4[r0] = r7;
            r0 = 32;
            r4[r0] = r6;
            r0 = 33;
            r4[r0] = r5;
            r0 = 34;
            r4[r0] = r3;
            r2 = r3;
          case 1178:
            return r2;
        }
      }
    }, env);
  }

  // F16088 · DailyListPage
  function make16088(env) {
    return H.capture(function DailyListPage(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, r67, r68, r69;
      var r70, r71, r72, r73, r74, step;
      r21 = env;
      r27 = H.scope(env);
      r9 = arg1;
      r15 = r9.page;
      r27[0] = r15;
      r32 = r9.onBack;
      r13 = r9.onOpen;
      r27[1] = r13;
      r3 = void 0;
      r27[2] = r3;
      r27[3] = r3;
      r27[4] = r3;
      r27[5] = r3;
      r27[6] = r3;
      r27[7] = r3;
      r27[8] = r3;
      r27[9] = r3;
      r27[10] = r3;
      r27[11] = r3;
      r27[12] = r3;
      r27[13] = r3;
      r27[14] = r3;
      r27[15] = r3;
      r27[16] = r3;
      r27[17] = r3;
      r27[18] = r3;
      r27[19] = r3;
      r27[20] = r3;
      r27[21] = r3;
      r27[22] = r3;
      r27[23] = r3;
      r27[24] = r3;
      r27[25] = r3;
      r27[26] = r3;
      r27[27] = r3;
      r27[28] = r3;
      r27[29] = r3;
      r27[30] = r3;
      r27[31] = r3;
      r27[32] = r3;
      r27[33] = r3;
      r27[34] = r3;
      r27[35] = r3;
      r27[36] = r3;
      r27[37] = r3;
      r26 = r21[0];
      r23 = r21[1];
      r9 = r23[13];
      r9 = Reflect.apply(r26, r3, [r9]);
      r9 = r9.useTheme;
      r9 = Reflect.apply(r9, r3, []);
      r24 = r9.colors;
      r27[2] = r24;
      r9 = r23[14];
      r9 = Reflect.apply(r26, r3, [r9]);
      r9 = r9.useT;
      r25 = Reflect.apply(r9, r3, []);
      r27[3] = r25;
      r9 = r23[15];
      r9 = Reflect.apply(r26, r3, [r9]);
      r9 = r9.useSafeAreaInsets;
      r17 = Reflect.apply(r9, r3, []);
      r9 = r23[16];
      r9 = Reflect.apply(r26, r3, [r9]);
      r9 = r9.useTextScale;
      r22 = Reflect.apply(r9, r3, []);
      r10 = r21[2];
      r9 = r10.useState;
      r36 = "";
      r12 = Reflect.apply(r9, r3, [r36]);
      r11 = r12;
      r9 = H.begin(r11);
      r12 = r11;
      step = H.next(r9); if (step) { r12 = step.value; } else { r9 = r12 = void 0; };
      r14 = r9;
      r5 = r14 === r3;
      r37 = void 0;
      if (!(r5)) {
        r37 = r12;
      }
      r27[4] = r37;
      r48 = void 0;
      if (!(r5)) {
        step = H.next(r9); if (step) { r11 = step.value; } else { r9 = r11 = void 0; };
        r12 = r9;
        r4 = r12 === r3;
        r48 = void 0;
        r5 = r4;
        if (!(r4)) {
          r48 = r11;
          r5 = r4;
        }
      }
      r27[5] = r48;
      if (!(r5)) {
        H.close(r9, false);
      }
      r9 = r10.useState;
      r5 = null;
      r11 = Reflect.apply(r9, r3, [r5]);
      r12 = r11;
      r9 = H.begin(r12);
      r11 = r12;
      step = H.next(r9); if (step) { r11 = step.value; } else { r9 = r11 = void 0; };
      r14 = r9;
      r4 = r14 === r3;
      r51 = void 0;
      if (!(r4)) {
        r51 = r11;
      }
      r27[6] = r51;
      r11 = void 0;
      if (!(r4)) {
        step = H.next(r9); if (step) { r12 = step.value; } else { r9 = r12 = void 0; };
        r14 = r9;
        r6 = r14 === r3;
        r11 = void 0;
        r4 = r6;
        if (!(r6)) {
          r11 = r12;
          r4 = r6;
        }
      }
      r27[7] = r11;
      if (!(r4)) {
        H.close(r9, false);
      }
      r9 = r10.useState;
      r11 = Reflect.apply(r9, r3, [r36]);
      r12 = r11;
      r9 = H.begin(r12);
      r11 = r12;
      step = H.next(r9); if (step) { r11 = step.value; } else { r9 = r11 = void 0; };
      r14 = r9;
      r4 = r14 === r3;
      r38 = void 0;
      if (!(r4)) {
        r38 = r11;
      }
      r27[8] = r38;
      r11 = void 0;
      if (!(r4)) {
        step = H.next(r9); if (step) { r12 = step.value; } else { r9 = r12 = void 0; };
        r14 = r9;
        r6 = r14 === r3;
        r11 = void 0;
        r4 = r6;
        if (!(r6)) {
          r11 = r12;
          r4 = r6;
        }
      }
      r27[9] = r11;
      if (!(r4)) {
        H.close(r9, false);
      }
      r9 = r10.useState;
      r12 = "time";
      r11 = Reflect.apply(r9, r3, [r12]);
      r16 = r11;
      r9 = H.begin(r16);
      r11 = r16;
      step = H.next(r9); if (step) { r14 = step.value; } else { r9 = r14 = void 0; };
      r11 = r9;
      r4 = r11 === r3;
      r11 = void 0;
      if (!(r4)) {
        r11 = r14;
      }
      r27[10] = r11;
      r14 = void 0;
      if (!(r4)) {
        step = H.next(r9); if (step) { r16 = step.value; } else { r9 = r16 = void 0; };
        r18 = r9;
        r6 = r18 === r3;
        r14 = void 0;
        r4 = r6;
        if (!(r6)) {
          r14 = r16;
          r4 = r6;
        }
      }
      r27[11] = r14;
      if (!(r4)) {
        H.close(r9, false);
      }
      r9 = r10.useRef;
      r29 = Reflect.apply(r9, r3, [r5]);
      r27[12] = r29;
      r14 = r10.useState;
      r9 = make26537(r3);
      r14 = Reflect.apply(r14, r3, [r9]);
      r18 = r14;
      r9 = H.begin(r18);
      r14 = r18;
      step = H.next(r9); if (step) { r14 = step.value; } else { r9 = r14 = void 0; };
      r16 = r9;
      r4 = r16 === r3;
      r16 = void 0;
      if (!(r4)) {
        r16 = r14;
      }
      r27[13] = r16;
      r14 = void 0;
      if (!(r4)) {
        step = H.next(r9); if (step) { r18 = step.value; } else { r9 = r18 = void 0; };
        r19 = r9;
        r6 = r19 === r3;
        r14 = void 0;
        r4 = r6;
        if (!(r6)) {
          r14 = r18;
          r4 = r6;
        }
      }
      r27[14] = r14;
      if (!(r4)) {
        H.close(r9, false);
      }
      r9 = r23[17];
      r9 = Reflect.apply(r26, r3, [r9]);
      r9 = r9.useDialog;
      r9 = Reflect.apply(r9, r3, []);
      r9 = r9.confirm;
      r27[15] = r9;
      r18 = globalThis;
      r28 = H.globalValue("Math");
      r19 = r28.max;
      r30 = H.globalValue("Math");
      r14 = r30.round;
      r4 = r21[9];
      r0 = r4 * r22;
      r20 = r21[10];
      r0 = r0 / r20;
      r14 = Reflect.apply(r14, r30, [r0]);
      r0 = 36;
      r47 = Reflect.apply(r19, r28, [r0, r14]);
      r27[16] = r47;
      r14 = r23[18];
      r14 = Reflect.apply(r26, r3, [r14]);
      r14 = r14.useWindowSize;
      r14 = Reflect.apply(r14, r3, []);
      r28 = r14.width;
      r19 = H.globalValue("Math");
      r14 = r19.min;
      r4 = r21[11];
      r0 = r4 * r22;
      r2 = r0 / r20;
      r22 = H.globalValue("Math");
      r20 = r22.max;
      r0 = 64;
      r1 = r28 - r0;
      r0 = 96;
      r20 = Reflect.apply(r20, r22, [r0, r1]);
      r0 = 0.35;
      r0 = r20 * r0;
      r45 = Reflect.apply(r14, r19, [r2, r0]);
      r20 = r10.useEffect;
      r19 = [];
      r19[0] = r15;
      r14 = make26538(r27);
      r14 = Reflect.apply(r20, r3, [r14, r19]);
      r20 = r10.useEffect;
      r19 = [];
      r14 = make26539(r27);
      r14 = Reflect.apply(r20, r3, [r14, r19]);
      r20 = r10.useCallback;
      r19 = [];
      r19[0] = r15;
      r14 = make26540(r27);
      r22 = Reflect.apply(r20, r3, [r14, r19]);
      r27[17] = r22;
      r20 = r10.useCallback;
      r19 = [];
      r19[0] = r15;
      r14 = make26541(r27);
      r19 = Reflect.apply(r20, r3, [r14, r19]);
      r14 = r10.useSyncExternalStore;
      r14 = Reflect.apply(r14, r3, [r22, r19, r19]);
      r27[18] = r14;
      r20 = r10.useRef;
      r19 = H.globalValue("Set");
      r28 = void 0;
      r67 = r28;
      r19 = Reflect.construct(r19, []);
      r19 = H.isObject(r19) ? r19 : r28;
      r19 = Reflect.apply(r20, r3, [r19]);
      r27[19] = r19;
      r20 = r10.useState;
      r20 = Reflect.apply(r20, r3, [r5]);
      r31 = r20;
      r28 = H.begin(r31);
      r20 = r31;
      step = H.next(r28); if (step) { r30 = step.value; } else { r28 = r30 = void 0; };
      r20 = r28;
      r4 = r20 === r3;
      r20 = void 0;
      if (!(r4)) {
        r20 = r30;
      }
      r30 = void 0;
      if (!(r4)) {
        step = H.next(r28); if (step) { r31 = step.value; } else { r28 = r31 = void 0; };
        r33 = r28;
        r6 = r33 === r3;
        r30 = void 0;
        r4 = r6;
        if (!(r6)) {
          r30 = r31;
          r4 = r6;
        }
      }
      r27[20] = r30;
      if (!(r4)) {
        H.close(r28, false);
      }
      r30 = r10.useEffect;
      r28 = [];
      r28[0] = r15;
      r28[1] = r22;
      r22 = make26542(r27);
      r22 = Reflect.apply(r30, r3, [r22, r28]);
      r4 = r20 !== r15;
      if (r4) {
        r20 = r19.current;
        r19 = r20.has;
        r19 = Reflect.apply(r19, r20, [r15]);
        r4 = !r19;
      }
      r20 = r10.useMemo;
      r19 = [];
      r19[0] = r15;
      r19[1] = r14;
      r19[2] = r25;
      r19[3] = r24;
      r14 = make26543(r27);
      r14 = Reflect.apply(r20, r3, [r14, r19]);
      r27[21] = r14;
      r22 = r10.useMemo;
      r20 = [];
      r20[0] = r14;
      r20[1] = r11;
      r19 = make26544(r27);
      r19 = Reflect.apply(r22, r3, [r19, r20]);
      r27[22] = r19;
      r22 = r10.useMemo;
      r20 = [];
      r20[0] = r37;
      r20[1] = r19;
      r19 = make26545(r27);
      r20 = Reflect.apply(r22, r3, [r19, r20]);
      r27[23] = r20;
      r22 = H.globalValue("Math");
      r19 = r22.max;
      r28 = H.globalValue("Math");
      r18 = r28.round;
      r0 = 0.72;
      r0 = r47 * r0;
      r18 = Reflect.apply(r18, r28, [r0]);
      r0 = 38;
      r43 = Reflect.apply(r19, r22, [r0, r18]);
      r27[24] = r43;
      r19 = r10.useMemo;
      r18 = [];
      r18[0] = r15;
      r18[1] = r11;
      r18[2] = r20;
      r18[3] = r25;
      r18[4] = r16;
      r16 = make26546(r27);
      r19 = Reflect.apply(r19, r3, [r16, r18]);
      r27[25] = r19;
      r20 = r10.useMemo;
      r18 = [];
      r18[0] = r19;
      r18[1] = r43;
      r18[2] = r47;
      r16 = make26547(r27);
      r16 = Reflect.apply(r20, r3, [r16, r18]);
      r27[26] = r16;
      r16 = "bookmarks";
      r7 = r15 === r16;
      if (!(r7)) {
        r18 = "history";
        if (!(r15 === r18)) {
          r18 = "browser.menu.downloads";
          r39 = Reflect.apply(r25, r3, [r18]);
        } else {
          r18 = "browser.menu.history";
          r39 = Reflect.apply(r25, r3, [r18]);
        }
      } else {
        r18 = "browser.menu.bookmarks";
        r39 = Reflect.apply(r25, r3, [r18]);
      }
      r18 = "browser.action.clearAll";
      r54 = Reflect.apply(r25, r3, [r18]);
      r18 = "history";
      r6 = r15 === r18;
      if (!(r6)) {
        r18 = "common.delete";
        r30 = Reflect.apply(r25, r3, [r18]);
      } else {
        r18 = "browser.daily.clean.siteDelete";
        r30 = Reflect.apply(r25, r3, [r18]);
      }
      r27[27] = r30;
      r18 = "browser.daily.clean.hour";
      r46 = Reflect.apply(r25, r3, [r18]);
      r18 = "browser.daily.clean.day";
      r44 = Reflect.apply(r25, r3, [r18]);
      r18 = "browser.daily.clean.finished";
      r40 = Reflect.apply(r25, r3, [r18]);
      r18 = "browser.download.openWithSystemApp";
      r20 = Reflect.apply(r25, r3, [r18]);
      r27[28] = r20;
      r18 = "browser.action.rename";
      r28 = Reflect.apply(r25, r3, [r18]);
      r27[29] = r28;
      r18 = "browser.action.export";
      r59 = Reflect.apply(r25, r3, [r18]);
      r8 = r11 === r12;
      if (!(r8)) {
        r11 = "browser.daily.sort.title";
        r60 = Reflect.apply(r25, r3, [r11]);
      } else {
        r11 = "browser.daily.sort.time";
        r60 = Reflect.apply(r25, r3, [r11]);
      }
      if (!(r8)) {
        r11 = "browser.daily.sortBy.time";
        r55 = Reflect.apply(r25, r3, [r11]);
      } else {
        r11 = "browser.daily.sortBy.title";
        r55 = Reflect.apply(r25, r3, [r11]);
      }
      r18 = r10.useCallback;
      r12 = [];
      r12[0] = r25;
      r11 = make26548(r27);
      r18 = Reflect.apply(r18, r3, [r11, r12]);
      r27[30] = r18;
      r22 = r10.useCallback;
      r12 = [];
      r12[0] = r15;
      r11 = make26549(r27);
      r12 = Reflect.apply(r22, r3, [r11, r12]);
      r27[31] = r12;
      r31 = r10.useCallback;
      r22 = [];
      r22[0] = r15;
      r11 = make26550(r27);
      r11 = Reflect.apply(r31, r3, [r11, r22]);
      r27[32] = r11;
      r31 = r10.useCallback;
      r22 = [];
      r22[0] = r9;
      r22[1] = r25;
      r22[2] = r11;
      r11 = make26551(r27);
      r50 = Reflect.apply(r31, r3, [r11, r22]);
      r22 = r10.useCallback;
      r11 = [];
      r11[0] = r9;
      r11[1] = r25;
      r9 = make26552(r27);
      r9 = Reflect.apply(r22, r3, [r9, r11]);
      r27[33] = r9;
      r31 = r10.useCallback;
      r22 = [];
      r22[0] = r9;
      r11 = make26553(r27);
      r42 = Reflect.apply(r31, r3, [r11, r22]);
      r31 = r10.useCallback;
      r22 = [];
      r22[0] = r9;
      r11 = make26554(r27);
      r41 = Reflect.apply(r31, r3, [r11, r22]);
      r22 = r10.useCallback;
      r11 = [];
      r11[0] = r9;
      r9 = make26555(r27);
      r34 = Reflect.apply(r22, r3, [r9, r11]);
      r22 = r10.useCallback;
      r11 = [];
      r11[0] = r14;
      r11[1] = r25;
      r9 = make26556(r27);
      r56 = Reflect.apply(r22, r3, [r9, r11]);
      r22 = r10.useCallback;
      r11 = [];
      r9 = make26557(r27);
      r9 = Reflect.apply(r22, r3, [r9, r11]);
      r27[34] = r9;
      r31 = r10.useEffect;
      r22 = [];
      r22[0] = r51;
      r22[1] = r19;
      r11 = make26558(r27);
      r11 = Reflect.apply(r31, r3, [r11, r22]);
      r31 = r10.useCallback;
      r22 = [];
      r22[0] = r51;
      r22[1] = r38;
      r11 = make26559(r27);
      r35 = Reflect.apply(r31, r3, [r11, r22]);
      r27[35] = r35;
      r31 = r10.useCallback;
      r22 = [];
      r11 = make26560(r27);
      r31 = Reflect.apply(r31, r3, [r11, r22]);
      r27[36] = r31;
      r33 = r21[8];
      r53 = r33.jsx;
      r11 = r23[12];
      r11 = Reflect.apply(r26, r3, [r11]);
      if (!(r7)) {
        if (!(r6)) {
          r49 = r11.IconDownloadOutline16;
          r22 = {size: 16, color: null};
          r52 = r24.textSecondary;
          r22.color = r52;
          r49 = Reflect.apply(r53, r3, [r49, r22]);
          r22 = r33;
        } else {
          r57 = r11.IconClockOutline16;
          r52 = {size: 16, color: null};
          r58 = r24.textSecondary;
          r52.color = r58;
          r49 = Reflect.apply(r53, r3, [r57, r52]);
          r22 = r33;
        }
      } else {
        r52 = r11.IconBookmarkOutline16;
        r11 = {size: 16, color: null};
        r57 = r24.textSecondary;
        r11.color = r57;
        r49 = Reflect.apply(r53, r3, [r52, r11]);
        r22 = r33;
      }
      r27[37] = r49;
      r53 = r22.jsx;
      r11 = r23[12];
      r11 = Reflect.apply(r26, r3, [r11]);
      if (!(r7)) {
        if (!(r6)) {
          r52 = r11.IconDownloadOutline16;
          r33 = {size: 36, color: null};
          r57 = r24.textMuted;
          r33.color = r57;
          r33 = Reflect.apply(r53, r3, [r52, r33]);
        } else {
          r57 = r11.IconClockOutline16;
          r52 = {size: 36, color: null};
          r58 = r24.textMuted;
          r52.color = r58;
          r33 = Reflect.apply(r53, r3, [r57, r52]);
        }
      } else {
        r52 = r11.IconBookmarkOutline16;
        r11 = {size: 36, color: null};
        r57 = r24.textMuted;
        r11.color = r57;
        r33 = Reflect.apply(r53, r3, [r52, r11]);
      }
      r11 = r10.useCallback;
      r10 = [];
      r10[0] = r15;
      r10[1] = r51;
      r10[2] = r49;
      r10[3] = r47;
      r10[4] = r43;
      r10[5] = r38;
      r10[6] = r35;
      r10[7] = r31;
      r10[8] = r24;
      r10[9] = r30;
      r10[10] = r28;
      r10[11] = r20;
      r10[12] = r18;
      r10[13] = r13;
      r10[14] = r12;
      r10[15] = r9;
      r9 = make26561(r27);
      r28 = Reflect.apply(r11, r3, [r9, r10]);
      r11 = r22.jsxs;
      r18 = r21[3];
      r10 = r18.View;
      r9 = {style: null, children: null};
      r12 = r23[11];
      r12 = Reflect.apply(r26, r3, [r12]);
      r12 = r12.styles;
      r13 = r12.dailyPage;
      r12 = [];
      r12[0] = r13;
      r13 = {backgroundColor: null, paddingTop: null, paddingBottom: null, zIndex: 90};
      r20 = r24.background;
      r13.backgroundColor = r20;
      r20 = r17.top;
      r13.paddingTop = r20;
      r17 = r17.bottom;
      r13.paddingBottom = r17;
      r12[1] = r13;
      r9.style = r12;
      r17 = r22.jsxs;
      r13 = r18.View;
      r12 = {style: null, children: null};
      r20 = r23[11];
      r20 = Reflect.apply(r26, r3, [r20]);
      r20 = r20.styles;
      r30 = r20.dailyTopBar;
      r20 = [];
      r20[0] = r30;
      r30 = {minHeight: 52, borderBottomWidth: 1, borderBottomColor: null};
      r31 = r24.menuHairline;
      r30.borderBottomColor = r31;
      r20[1] = r30;
      r12.style = r20;
      r31 = r22.jsx;
      r38 = r21[7];
      r30 = r38.default;
      r20 = {style: null, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
      r35 = r23[11];
      r35 = Reflect.apply(r26, r3, [r35]);
      r35 = r35.styles;
      r35 = r35.dailyBack;
      r20.style = r35;
      r35 = "browser.action.back";
      r35 = Reflect.apply(r25, r3, [r35]);
      r20.accessibilityLabel = r35;
      r20.onPress = r32;
      r43 = r22.jsx;
      r32 = r23[12];
      r32 = Reflect.apply(r26, r3, [r32]);
      r35 = r32.IconArrowLeftOutline18;
      r32 = {size: 20, color: null};
      r47 = r24.text;
      r32.color = r47;
      r32 = Reflect.apply(r43, r3, [r35, r32]);
      r20.children = r32;
      r30 = Reflect.apply(r31, r3, [r30, r20]);
      r20 = [];
      r20[0] = r30;
      r35 = r22.jsx;
      r32 = r21[4];
      r31 = r32.default;
      r30 = {numberOfLines: 1, pointerEvents: "none", style: null, children: null};
      r43 = r23[11];
      r43 = Reflect.apply(r26, r3, [r43]);
      r43 = r43.styles;
      r47 = r43.dailyTitle;
      r43 = [];
      r43[0] = r47;
      r47 = {position: "absolute", left: 0, right: 0, textAlign: "center", fontWeight: "600"};
      r43[1] = r47;
      r30.style = r43;
      r30.children = r39;
      r30 = Reflect.apply(r35, r3, [r31, r30]);
      r20[1] = r30;
      r12.children = r20;
      r13 = Reflect.apply(r17, r3, [r13, r12]);
      r12 = [];
      r12[0] = r13;
      r20 = r22.jsxs;
      r17 = r18.View;
      r13 = {style: null, children: null};
      r30 = r23[11];
      r30 = Reflect.apply(r26, r3, [r30]);
      r30 = r30.styles;
      r31 = r30.tabsSearchRow;
      r30 = [];
      r30[0] = r31;
      r31 = {flexDirection: "row", flexWrap: "wrap", alignItems: "center", gap: 8};
      r30[1] = r31;
      r13.style = r30;
      r35 = r22.jsxs;
      r31 = r18.View;
      r30 = {style: null, children: null};
      r39 = r23[11];
      r39 = Reflect.apply(r26, r3, [r39]);
      r39 = r39.styles;
      r43 = r39.tabsSearch;
      r39 = [];
      r39[0] = r43;
      r43 = {flexGrow: 1, flexShrink: 1, flexBasis: 0, minWidth: null, backgroundColor: null};
      r43.minWidth = r45;
      r45 = r24.inputBg;
      r43.backgroundColor = r45;
      r39[1] = r43;
      r30.style = r39;
      r45 = r22.jsx;
      r39 = r23[12];
      r39 = Reflect.apply(r26, r3, [r39]);
      r43 = r39.IconSearchOutline14;
      r39 = {size: 16, color: null};
      r47 = r24.textMuted;
      r39.color = r47;
      r43 = Reflect.apply(r45, r3, [r43, r39]);
      r39 = [];
      r39[0] = r43;
      r47 = r22.jsx;
      r43 = r21[5];
      r45 = r43.default;
      r43 = {style: null, value: null, onChangeText: null, placeholder: null, placeholderTextColor: null, accessibilityLabel: null, autoCapitalize: "none", autoCorrect: false, spellCheck: false};
      r49 = r23[11];
      r49 = Reflect.apply(r26, r3, [r49]);
      r49 = r49.styles;
      r51 = r49.tabsSearchInput;
      r49 = [];
      r49[0] = r51;
      r51 = {color: null};
      r52 = r24.text;
      r51.color = r52;
      r49[1] = r51;
      r43.style = r49;
      r43.value = r37;
      r43.onChangeText = r48;
      r48 = "browser.daily.search";
      r49 = Reflect.apply(r25, r3, [r48]);
      r43.placeholder = r49;
      r49 = r24.placeholder;
      r43.placeholderTextColor = r49;
      r48 = Reflect.apply(r25, r3, [r48]);
      r43.accessibilityLabel = r48;
      r43 = Reflect.apply(r47, r3, [r45, r43]);
      r39[1] = r43;
      r30.children = r39;
      r31 = Reflect.apply(r35, r3, [r31, r30]);
      r30 = [];
      r30[0] = r31;
      r31 = r14.length;
      r0 = 0;
      r7 = r31 > r0;
      r31 = null;
      if (r7) {
        r43 = r22.jsxs;
        r39 = r18.View;
        r35 = {style: null, children: null};
        r45 = {flexDirection: "row", alignItems: "center", flexWrap: "wrap", gap: 8, marginLeft: "auto"};
        r35.style = r45;
        r45 = "downloads";
        r47 = null;
        if (!(r15 === r45)) {
          r49 = r22.jsxs;
          r48 = r22.Fragment;
          r45 = {children: null};
          r53 = r22.jsx;
          r52 = r38.default;
          r51 = {style: null, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
          r57 = r23[11];
          r57 = Reflect.apply(r26, r3, [r57]);
          r57 = r57.styles;
          r58 = r57.sheetClear;
          r57 = [];
          r57[0] = r58;
          r58 = {flexShrink: 1, minWidth: 0};
          r57[1] = r58;
          r51.style = r57;
          r51.accessibilityLabel = r55;
          r55 = make26562(r27);
          r51.onPress = r55;
          r58 = r22.jsx;
          r57 = r32.default;
          r55 = {numberOfLines: 1, ellipsizeMode: "tail", style: null, children: null};
          r61 = r23[11];
          r61 = Reflect.apply(r26, r3, [r61]);
          r61 = r61.styles;
          r62 = r61.sheetClearText;
          r61 = [];
          r61[0] = r62;
          r62 = {color: null};
          r63 = r24.textMuted;
          r62.color = r63;
          r61[1] = r62;
          r55.style = r61;
          r55.children = r60;
          r55 = Reflect.apply(r58, r3, [r57, r55]);
          r51.children = r55;
          r52 = Reflect.apply(r53, r3, [r52, r51]);
          r51 = [];
          r51[0] = r52;
          r55 = r22.jsx;
          r53 = r38.default;
          r52 = {style: null, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
          r57 = r23[11];
          r57 = Reflect.apply(r26, r3, [r57]);
          r57 = r57.styles;
          r58 = r57.sheetClear;
          r57 = [];
          r57[0] = r58;
          r58 = {flexShrink: 1, minWidth: 0};
          r57[1] = r58;
          r52.style = r57;
          r52.accessibilityLabel = r59;
          r52.onPress = r56;
          r58 = r22.jsx;
          r57 = r32.default;
          r56 = {numberOfLines: 1, ellipsizeMode: "tail", style: null, children: null};
          r60 = r23[11];
          r60 = Reflect.apply(r26, r3, [r60]);
          r60 = r60.styles;
          r61 = r60.sheetClearText;
          r60 = [];
          r60[0] = r61;
          r61 = {color: null};
          r62 = r24.textMuted;
          r61.color = r62;
          r60[1] = r61;
          r56.style = r60;
          r56.children = r59;
          r56 = Reflect.apply(r58, r3, [r57, r56]);
          r52.children = r56;
          r52 = Reflect.apply(r55, r3, [r53, r52]);
          r51[1] = r52;
          r45.children = r51;
          r47 = Reflect.apply(r49, r3, [r48, r45]);
        }
        r45 = [];
        r45[0] = r47;
        r49 = r22.jsxs;
        r48 = r38.default;
        r47 = {style: null, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
        r51 = r23[11];
        r51 = Reflect.apply(r26, r3, [r51]);
        r51 = r51.styles;
        r52 = r51.sheetClear;
        r51 = [];
        r51[0] = r52;
        r52 = {flexDirection: "row", alignItems: "center", gap: 4, flexShrink: 1, minWidth: 0};
        r51[1] = r52;
        r47.style = r51;
        r47.accessibilityLabel = r54;
        r47.onPress = r50;
        r52 = r22.jsx;
        r50 = r23[12];
        r50 = Reflect.apply(r26, r3, [r50]);
        r51 = r50.IconTrashOutline16;
        r50 = {size: 14, color: null};
        r53 = r24.danger;
        r50.color = r53;
        r51 = Reflect.apply(r52, r3, [r51, r50]);
        r50 = [];
        r50[0] = r51;
        r53 = r22.jsx;
        r52 = r32.default;
        r51 = {numberOfLines: 1, ellipsizeMode: "tail", style: null, children: null};
        r55 = r23[11];
        r55 = Reflect.apply(r26, r3, [r55]);
        r55 = r55.styles;
        r56 = r55.sheetClearText;
        r55 = [];
        r55[0] = r56;
        r56 = {color: null};
        r57 = r24.danger;
        r56.color = r57;
        r55[1] = r56;
        r51.style = r55;
        r51.children = r54;
        r51 = Reflect.apply(r53, r3, [r52, r51]);
        r50[1] = r51;
        r47.children = r50;
        r47 = Reflect.apply(r49, r3, [r48, r47]);
        r45[1] = r47;
        r35.children = r45;
        r31 = Reflect.apply(r43, r3, [r39, r35]);
      }
      r30[1] = r31;
      r13.children = r30;
      r13 = Reflect.apply(r20, r3, [r17, r13]);
      r12[1] = r13;
      r13 = null;
      if (!(r15 === r16)) {
        r14 = r14.length;
        r7 = r14 > r0;
        r13 = null;
        if (r7) {
          r17 = r22.jsx;
          r16 = r18.View;
          r14 = {style: null, children: null};
          r20 = r23[11];
          r20 = Reflect.apply(r26, r3, [r20]);
          r20 = r20.styles;
          r20 = r20.dailyCleanRow;
          r14.style = r20;
          if (!(r6)) {
            r31 = r22.jsx;
            r30 = r38.default;
            r20 = {style: null, hitSlop: 4, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
            r35 = r23[11];
            r35 = Reflect.apply(r26, r3, [r35]);
            r35 = r35.styles;
            r39 = r35.dailyCleanChip;
            r35 = [];
            r35[0] = r39;
            r39 = {backgroundColor: null};
            r43 = r24.inputBg;
            r39.backgroundColor = r43;
            r35[1] = r39;
            r20.style = r35;
            r20.accessibilityLabel = r40;
            r20.onPress = r34;
            r39 = r22.jsx;
            r35 = r32.default;
            r34 = {numberOfLines: 1, ellipsizeMode: "tail", style: null, children: null};
            r43 = r23[11];
            r43 = Reflect.apply(r26, r3, [r43]);
            r43 = r43.styles;
            r45 = r43.dailyCleanChipText;
            r43 = [];
            r43[0] = r45;
            r45 = {color: null};
            r47 = r24.textSecondary;
            r45.color = r47;
            r43[1] = r45;
            r34.style = r43;
            r34.children = r40;
            r34 = Reflect.apply(r39, r3, [r35, r34]);
            r20.children = r34;
            r20 = Reflect.apply(r31, r3, [r30, r20]);
          } else {
            r34 = r22.jsxs;
            r31 = r22.Fragment;
            r30 = {children: null};
            r40 = r22.jsx;
            r39 = r38.default;
            r35 = {style: null, hitSlop: 4, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
            r43 = r23[11];
            r43 = Reflect.apply(r26, r3, [r43]);
            r43 = r43.styles;
            r45 = r43.dailyCleanChip;
            r43 = [];
            r43[0] = r45;
            r45 = {backgroundColor: null};
            r47 = r24.inputBg;
            r45.backgroundColor = r47;
            r43[1] = r45;
            r35.style = r43;
            r35.accessibilityLabel = r46;
            r35.onPress = r42;
            r45 = r22.jsx;
            r43 = r32.default;
            r42 = {numberOfLines: 1, ellipsizeMode: "tail", style: null, children: null};
            r47 = r23[11];
            r47 = Reflect.apply(r26, r3, [r47]);
            r47 = r47.styles;
            r48 = r47.dailyCleanChipText;
            r47 = [];
            r47[0] = r48;
            r48 = {color: null};
            r49 = r24.textSecondary;
            r48.color = r49;
            r47[1] = r48;
            r42.style = r47;
            r42.children = r46;
            r42 = Reflect.apply(r45, r3, [r43, r42]);
            r35.children = r42;
            r39 = Reflect.apply(r40, r3, [r39, r35]);
            r35 = [];
            r35[0] = r39;
            r40 = r22.jsx;
            r39 = r38.default;
            r38 = {style: null, hitSlop: 4, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
            r42 = r23[11];
            r42 = Reflect.apply(r26, r3, [r42]);
            r42 = r42.styles;
            r43 = r42.dailyCleanChip;
            r42 = [];
            r42[0] = r43;
            r43 = {backgroundColor: null};
            r45 = r24.inputBg;
            r43.backgroundColor = r45;
            r42[1] = r43;
            r38.style = r42;
            r38.accessibilityLabel = r44;
            r38.onPress = r41;
            r43 = r22.jsx;
            r42 = r32.default;
            r41 = {numberOfLines: 1, ellipsizeMode: "tail", style: null, children: null};
            r45 = r23[11];
            r45 = Reflect.apply(r26, r3, [r45]);
            r45 = r45.styles;
            r46 = r45.dailyCleanChipText;
            r45 = [];
            r45[0] = r46;
            r46 = {color: null};
            r47 = r24.textSecondary;
            r46.color = r47;
            r45[1] = r46;
            r41.style = r45;
            r41.children = r44;
            r41 = Reflect.apply(r43, r3, [r42, r41]);
            r38.children = r41;
            r38 = Reflect.apply(r40, r3, [r39, r38]);
            r35[1] = r38;
            r30.children = r35;
            r20 = Reflect.apply(r34, r3, [r31, r30]);
          }
          r14.children = r20;
          r13 = Reflect.apply(r17, r3, [r16, r14]);
        }
      }
      r12[2] = r13;
      r14 = "downloads";
      r13 = null;
      if (!(!(r15 === r14))) {
        r16 = r22.jsx;
        r15 = r32.default;
        r14 = {style: null, children: null};
        r17 = r23[11];
        r17 = Reflect.apply(r26, r3, [r17]);
        r17 = r17.styles;
        r20 = r17.sheetNote;
        r17 = [];
        r17[0] = r20;
        r20 = {color: null};
        r30 = r24.textMuted;
        r20.color = r30;
        r17[1] = r20;
        r14.style = r17;
        r17 = "browser.download.androidNote";
        r17 = Reflect.apply(r25, r3, [r17]);
        r14.children = r17;
        r13 = Reflect.apply(r16, r3, [r15, r14]);
      }
      r12[3] = r13;
      r15 = r22.jsxs;
      r14 = r18.View;
      r13 = {style: null, children: null};
      r16 = {flex: 1};
      r13.style = r16;
      r20 = r22.jsx;
      r17 = r18.FlatList;
      r16 = {ref: null, style: null, showsVerticalScrollIndicator: false, keyboardShouldPersistTaps: "handled", data: null, keyExtractor: null, renderItem: null, getItemLayout: null, initialNumToRender: 20, contentContainerStyle: null, ListEmptyComponent: null};
      r16.ref = r29;
      r29 = r23[11];
      r29 = Reflect.apply(r26, r3, [r29]);
      r29 = r29.styles;
      r29 = r29.dailyList;
      r16.style = r29;
      r16.data = r19;
      r29 = make26563(r3);
      r16.keyExtractor = r29;
      r16.renderItem = r28;
      r27 = make26564(r27);
      r16.getItemLayout = r27;
      r28 = r19.length;
      r27 = void 0;
      if (!(!(r28 === r0))) {
        r27 = {flexGrow: 1};
      }
      r16.contentContainerStyle = r27;
      r27 = void 0;
      if (!(r4)) {
        r30 = r22.jsxs;
        r29 = r18.View;
        r28 = {style: null, children: null};
        r31 = r23[11];
        r31 = Reflect.apply(r26, r3, [r31]);
        r31 = r31.styles;
        r34 = r31.dailyEmptyWrap;
        r31 = [];
        r31[0] = r34;
        r34 = {gap: 12};
        r31[1] = r34;
        r28.style = r31;
        r31 = [];
        r31[0] = r33;
        r34 = r22.jsx;
        r33 = r32.default;
        r32 = {style: null, children: null};
        r35 = r23[11];
        r35 = Reflect.apply(r26, r3, [r35]);
        r35 = r35.styles;
        r38 = r35.sheetEmpty;
        r35 = [];
        r35[0] = r38;
        r38 = {color: null, fontSize: 13, paddingVertical: 0};
        r39 = r24.textMuted;
        r38.color = r39;
        r35[1] = r38;
        r32.style = r35;
        r35 = r37.trim;
        r35 = Reflect.apply(r35, r37, []);
        if (!(r35 === r36)) {
          r35 = "browser.daily.searchEmpty";
          r35 = Reflect.apply(r25, r3, [r35]);
        } else {
          r36 = "browser.sheet.empty";
          r35 = Reflect.apply(r25, r3, [r36]);
        }
        r32.children = r35;
        r32 = Reflect.apply(r34, r3, [r33, r32]);
        r31[1] = r32;
        r28.children = r31;
        r27 = Reflect.apply(r30, r3, [r29, r28]);
      }
      r16.ListEmptyComponent = r27;
      r17 = Reflect.apply(r20, r3, [r17, r16]);
      r16 = [];
      r16[0] = r17;
      r17 = null;
      if (r4) {
        r19 = r19.length;
        r17 = null;
        if (!(!(r19 === r0))) {
          r20 = r22.jsx;
          r19 = r18.View;
          r18 = {style: null, accessibilityRole: "progressbar", accessibilityLabel: null, children: null};
          r23 = r23[11];
          r23 = Reflect.apply(r26, r3, [r23]);
          r23 = r23.styles;
          r26 = r23.dailyEmptyWrap;
          r23 = [];
          r23[0] = r26;
          r26 = {position: "absolute", left: 0, right: 0, top: 0, bottom: 0};
          r23[1] = r26;
          r18.style = r23;
          r23 = "common.loading";
          r23 = Reflect.apply(r25, r3, [r23]);
          r18.accessibilityLabel = r23;
          r23 = r22.jsx;
          r21 = r21[6];
          r22 = r21.default;
          r21 = {color: null};
          r24 = r24.textMuted;
          r21.color = r24;
          r21 = Reflect.apply(r23, r3, [r22, r21]);
          r18.children = r21;
          r17 = Reflect.apply(r20, r3, [r19, r18]);
        }
      }
      r16[1] = r17;
      r13.children = r16;
      r13 = Reflect.apply(r15, r3, [r14, r13]);
      r12[4] = r13;
      r9.children = r12;
      r9 = Reflect.apply(r11, r3, [r10, r9]);
      return r9;
    }, env);
  }

  // F26533 · t3
  function make26533(env) {
    return H.capture(function t3() {
      const value = env[3];
      const value2 = env[0];
      const get_url = value2.url;
      return value(get_url);
    }, env);
  }

  // F26534 · onPress
  function make26534(env) {
    return H.capture(function onPress() {
      const value = env[2];
      const value2 = env[0];
      return value(value2);
    }, env);
  }

  // F26535 · onPress
  function make26535(env) {
    return H.capture(function onPress() {
      const value = env[1];
      const value2 = env[0];
      const get_id = value2.id;
      const get_title = value2.title;
      return value(get_id, get_title);
    }, env);
  }

  // F26536 · t13
  function make26536(env) {
    return H.capture(function t13() {
      const value = env[4];
      const value2 = env[0];
      const get_id = value2.id;
      const get_url = value2.url;
      return value(get_id, get_url);
    }, env);
  }

  // F26537
  function make26537(env) {
    return H.capture(function fn26537() {
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      return Reflect.apply(get_now, global_Date, []);
    }, env);
  }

  // F26538
  function make26538(env) {
    return H.capture(function fn26538() {
      const value = env[5];
      value("");
      const value2 = env[7];
      value2(null);
      const value3 = env[11];
      value3("time");
      const get_p = env.p;
      const value4 = get_p[3];
      const get_Keyboard = value4.Keyboard;
      const get_dismiss = get_Keyboard.dismiss;
      Reflect.apply(get_dismiss, get_Keyboard, []);
      return void 0;
    }, env);
  }

  // F26539
  function make26539(env) {
    return H.capture(function fn26539() {
      const scope = H.scope(env);
      const global_setTimeout = H.globalValue("setTimeout");
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[19];
      const value4 = value(value3);
      const get_msUntilNextLocalDay = value4.msUntilNextLocalDay;
      const value5 = get_msUntilNextLocalDay();
      const value6 = make37341(scope);
      const value7 = global_setTimeout(value6, value5);
      scope[0] = value7;
      const value8 = get_p[3];
      const get_AppState = value8.AppState;
      const get_addEventListener = get_AppState.addEventListener;
      const value9 = make33780(scope);
      const value10 = Reflect.apply(get_addEventListener, get_AppState, ["change", value9]);
      scope[1] = value10;
      return make33781(scope);
    }, env);
  }

  // F26540
  function make26540(env) {
    return H.capture(function fn26540(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = arg1;
      r1 = env;
      r3 = r1[0];
      r1 = "bookmarks";
      if (!(r3 === r1)) {
        r1 = "history";
        if (!(r3 === r1)) {
          r1 = env.p;
          r3 = r1[0];
          r1 = r1[1];
          r1 = r1[21];
          r0 = void 0;
          r1 = Reflect.apply(r3, r0, [r1]);
          r1 = r1.subscribeDownloads;
          r1 = Reflect.apply(r1, r0, [r2]);
          return r1;
        }
        r1 = env.p;
        r3 = r1[0];
        r1 = r1[1];
        r1 = r1[19];
        r0 = void 0;
        r1 = Reflect.apply(r3, r0, [r1]);
        r1 = r1.subscribeHistory;
        r1 = Reflect.apply(r1, r0, [r2]);
        return r1;
      }
      r1 = env.p;
      r3 = r1[0];
      r1 = r1[1];
      r1 = r1[20];
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r1]);
      r1 = r1.subscribeBookmarks;
      r1 = Reflect.apply(r1, r0, [r2]);
      return r1;
    }, env);
  }

  // F26541
  function make26541(env) {
    return H.capture(function fn26541() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = r1[0];
      r1 = "bookmarks";
      if (!(r2 === r1)) {
        r1 = "history";
        if (!(r2 === r1)) {
          r1 = env.p;
          r2 = r1[0];
          r1 = r1[1];
          r1 = r1[21];
          r0 = void 0;
          r1 = Reflect.apply(r2, r0, [r1]);
          r1 = r1.listDownloads;
          r1 = Reflect.apply(r1, r0, []);
          return r1;
        }
        r1 = env.p;
        r2 = r1[0];
        r1 = r1[1];
        r1 = r1[19];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
        r1 = r1.listHistory;
        r1 = Reflect.apply(r1, r0, []);
        return r1;
      }
      r1 = env.p;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[20];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r1 = r1.listBookmarks;
      r1 = Reflect.apply(r1, r0, []);
      return r1;
    }, env);
  }

  // F26542
  function make26542(env) {
    return H.capture(function fn26542() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r2 = r3[19];
      r5 = r2.current;
      r4 = r5.has;
      r2 = r3[0];
      r2 = Reflect.apply(r4, r5, [r2]);
      r0 = void 0;
      if (!(r2)) {
        r2 = H.scope(env);
        r4 = make33782(r3);
        r3 = r3[17];
        r3 = Reflect.apply(r3, r0, [r4]);
        r2[0] = r3;
        r3 = globalThis;
        r3 = H.globalValue("setTimeout");
        r5 = env.p;
        r1 = r5[12];
        r3 = Reflect.apply(r3, r0, [r4, r1]);
        r2[1] = r3;
        r2 = make33783(r2);
        return r2;
      }
      return r0;
    }, env);
  }

  // F26543
  function make26543(env) {
    return H.capture(function fn26543() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r4 = r2[0];
      r3 = "bookmarks";
      if (!(r4 === r3)) {
        r3 = "history";
        if (!(r4 === r3)) {
          r5 = r2[18];
          r4 = r5.map;
          r3 = make33786(r2);
          r3 = Reflect.apply(r4, r5, [r3]);
          return r3;
        }
        r5 = r2[18];
        r4 = r5.slice;
        r3 = env.p;
        r6 = r3[0];
        r3 = r3[1];
        r3 = r3[19];
        r1 = void 0;
        r3 = Reflect.apply(r6, r1, [r3]);
        r3 = r3.MAX_BROWSER_HISTORY;
        r0 = 0;
        r5 = Reflect.apply(r4, r5, [r0, r3]);
        r4 = r5.map;
        r3 = make33785(r1);
        r3 = Reflect.apply(r4, r5, [r3]);
        return r3;
      }
      r4 = r2[18];
      r3 = r4.map;
      r1 = void 0;
      r2 = make33784(r1);
      r2 = Reflect.apply(r3, r4, [r2]);
      return r2;
    }, env);
  }

  // F26544
  function make26544(env) {
    return H.capture(function fn26544() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r4 = r2[10];
      r3 = "title";
      if (!(r4 === r3)) {
        r3 = r2[21];
        return r3;
      }
      r6 = r2[21];
      r4 = [];
      r5 = 0;
      r7 = r4;
      r0 = H.append(r7, r6, r5);
      r3 = r4.sort;
      r1 = void 0;
      r2 = make33787(r1);
      r2 = Reflect.apply(r3, r4, [r2]);
      return r2;
    }, env);
  }

  // F26545
  function make26545(env) {
    return H.capture(function fn26545() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r0 = env;
      r1 = H.scope(null);
      r3 = r0[4];
      r2 = r3.trim;
      r3 = Reflect.apply(r2, r3, []);
      r2 = r3.toLowerCase;
      r3 = Reflect.apply(r2, r3, []);
      r1[0] = r3;
      r2 = "";
      if (!(r3 === r2)) {
        r3 = r0[22];
        r2 = r3.filter;
        r1 = make33788(r1);
        r1 = Reflect.apply(r2, r3, [r1]);
        return r1;
      }
      r0 = r0[22];
      return r0;
    }, env);
  }

  // F26546
  function make26546(env) {
    return H.capture(function fn26546() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = void 0;
              r21 = void 0;
              r20 = void 0;
              r19 = void 0;
              r18 = void 0;
              r3 = r1[0];
              r2 = "history";
              if (!(r3 === r2)) { block = 446; continue; }
              r3 = r1[10];
              r2 = "time";
              if (!(r3 === r2)) { block = 446; continue; }
              r2 = [];
              r17 = null;
              r21 = null;
              r3 = r1[23];
              r16 = r3;
              r4 = H.begin(r16);
              r15 = globalThis;
              r14 = "head:";
              r13 = "browser.daily.group.today";
              r12 = "browser.daily.group.yesterday";
              r11 = "browser.daily.group.earlier";
              r10 = "browser.daily.group.date";
              r9 = "earlier";
              r8 = "yesterday";
              r7 = "today";
              r6 = "date:";
              r5 = "date";
              r3 = env.p;
            case 112:
              handler = -1;
              r22 = r16;
              step = H.next(r4); if (step) { r22 = step.value; } else { r4 = r22 = void 0; };
              r23 = r4;
              if (r23 === r0) { block = 444; continue; }
              handler = 437;
              r20 = r22;
              r24 = r3[0];
              r23 = r3[1];
              r23 = r23[19];
              r23 = Reflect.apply(r24, r0, [r23]);
              r24 = r23.historyDayBucketOf;
              r23 = r22.visitedAt;
              if (!(r23 == r17)) { block = 169; continue; }
              r23 = r1[13];
            case 169:
              handler = 437;
              r22 = r1[13];
              r22 = Reflect.apply(r24, r0, [r23, r22]);
              r19 = r22;
              r22 = r22.kind;
              if (r22 === r5) { block = 201; continue; }
              r22 = r19;
              r23 = r22.kind;
              block = 226; continue;
            case 201:
              handler = 437;
              r22 = r19;
              r24 = r22.dayStart;
              r22 = H.globalValue("HermesInternal");
              r22 = r22.concat;
              r23 = Reflect.apply(r22, r6, [r24]);
            case 226:
              handler = 437;
              r18 = r23;
              r22 = r21;
              if (r23 === r22) { block = 396; continue; }
              r21 = r18;
              r22 = r19;
              r22 = r22.kind;
              if (r22 === r7) { block = 340; continue; }
              r22 = r19;
              r22 = r22.kind;
              if (r22 === r8) { block = 329; continue; }
              r22 = r19;
              r22 = r22.kind;
              if (r22 === r9) { block = 318; continue; }
              r23 = r1[3];
              r22 = {date: null};
              r25 = r3[13];
              r24 = r19;
              r24 = r24.dayStart;
              r24 = Reflect.apply(r25, r0, [r24]);
              r22.date = r24;
              r24 = Reflect.apply(r23, r0, [r10, r22]);
              block = 327; continue;
            case 318:
              handler = 437;
              r22 = r1[3];
              r24 = Reflect.apply(r22, r0, [r11]);
            case 327:
              handler = 437;
              block = 338; continue;
            case 329:
              handler = 437;
              r22 = r1[3];
              r24 = Reflect.apply(r22, r0, [r12]);
            case 338:
              handler = 437;
              block = 349; continue;
            case 340:
              handler = 437;
              r22 = r1[3];
              r24 = Reflect.apply(r22, r0, [r13]);
            case 349:
              handler = 437;
              r23 = r2.push;
              r22 = {kind: "header", id: null, label: null};
              r26 = r18;
              r25 = H.globalValue("HermesInternal");
              r25 = r25.concat;
              r25 = Reflect.apply(r25, r14, [r26]);
              r22.id = r25;
              r22.label = r24;
              r22 = Reflect.apply(r23, r2, [r22]);
            case 396:
              handler = 437;
              r23 = r2.push;
              r22 = {kind: "row", id: null, row: null};
              r24 = r20;
              r25 = r24.id;
              r22.id = r25;
              r22.row = r24;
              r22 = Reflect.apply(r23, r2, [r22]);
              block = 112; continue;
            case 437:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 444:
              handler = -1;
              return r2;
            case 446:
              handler = -1;
              r2 = r1[23];
              r1 = r2.map;
              r0 = make33789(r0);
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

  // F26547
  function make26547(env) {
    return H.capture(function fn26547() {
      const scope = H.scope(env);
      scope[0] = 0;
      const value = env[25];
      const get_map = value.map;
      const value2 = make33790(scope);
      return Reflect.apply(get_map, value, [value2]);
    }, env);
  }

  // F26548
  function make26548(env) {
    return H.capture(function fn26548(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r1 = H.scope(env);
      r2 = arg1;
      r1[0] = r2;
      r5 = r2.displayName;
      if (!(r5)) {
        r5 = r2.url;
      }
      r1[1] = r5;
      r3 = make33791(r1);
      r1[2] = r3;
      r6 = r2.localPath;
      r3 = env.p;
      r4 = r3[0];
      r3 = r3[1];
      if (!(r6)) {
        r6 = env;
        r7 = r3[22];
        r0 = void 0;
        r7 = Reflect.apply(r4, r0, [r7]);
        r9 = r7.downloadWithReceipt;
        r8 = r2.url;
        r7 = make37342(r1);
        r8 = Reflect.apply(r9, r0, [r8, r7]);
        r7 = r8.then;
        r6 = make37343(r6);
        r6 = Reflect.apply(r7, r8, [r6]);
        return r0;
      }
      r3 = r3[23];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r4 = r3.openLocalFile;
      r3 = r2.localPath;
      r2 = r2.mime;
      if (!(r2)) {
        r2 = "";
      }
      r3 = Reflect.apply(r4, r0, [r3, r5, r2]);
      r2 = r3.catch;
      r1 = make33792(r1);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r0;
    }, env);
  }

  // F26549
  function make26549(env) {
    return H.capture(function fn26549(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            r1 = env;
            r3 = r1[0];
            r1 = "bookmarks";
            if (r3 === r1) { block = 101; continue; }
            r1 = "history";
            if (r3 === r1) { block = 63; continue; }
            r1 = env.p;
            r3 = r1[0];
            r1 = r1[1];
            r1 = r1[21];
            r0 = void 0;
            r1 = Reflect.apply(r3, r0, [r1]);
            r1 = r1.removeDownload;
            r1 = Reflect.apply(r1, r0, [r2]);
            block = 134; continue;
          case 63:
            r3 = arg2;
            r1 = env.p;
            r4 = r1[0];
            r1 = r1[1];
            r1 = r1[19];
            r0 = void 0;
            r1 = Reflect.apply(r4, r0, [r1]);
            r1 = r1.removeHistoryByUrl;
            r1 = Reflect.apply(r1, r0, [r3]);
            block = 134; continue;
          case 101:
            r1 = env.p;
            r3 = r1[0];
            r1 = r1[1];
            r1 = r1[20];
            r0 = void 0;
            r1 = Reflect.apply(r3, r0, [r1]);
            r1 = r1.removeBookmark;
            r1 = Reflect.apply(r1, r0, [r2]);
          case 134:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F26550
  function make26550(env) {
    return H.capture(function fn26550() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r2 = r1[0];
            r1 = "bookmarks";
            if (r2 === r1) { block = 93; continue; }
            r1 = "history";
            if (r2 === r1) { block = 59; continue; }
            r1 = env.p;
            r2 = r1[0];
            r1 = r1[1];
            r1 = r1[21];
            r0 = void 0;
            r1 = Reflect.apply(r2, r0, [r1]);
            r1 = r1.clearDownloads;
            r1 = Reflect.apply(r1, r0, []);
            block = 125; continue;
          case 59:
            r1 = env.p;
            r2 = r1[0];
            r1 = r1[1];
            r1 = r1[19];
            r0 = void 0;
            r1 = Reflect.apply(r2, r0, [r1]);
            r1 = r1.clearHistory;
            r1 = Reflect.apply(r1, r0, []);
            block = 125; continue;
          case 93:
            r1 = env.p;
            r2 = r1[0];
            r1 = r1[1];
            r1 = r1[20];
            r0 = void 0;
            r1 = Reflect.apply(r2, r0, [r1]);
            r1 = r1.clearBookmarks;
            r1 = Reflect.apply(r1, r0, []);
          case 125:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F26551
  function make26551(env) {
    return H.capture(function fn26551() {
      const value = env[15];
      const value2 = {title: null, message: null, confirmText: null, cancelText: null, destructive: true};
      const value3 = env[3];
      const value4 = value3("browser.daily.clearConfirm.title");
      value2.title = value4;
      const value5 = value3("browser.daily.clearConfirm.body");
      value2.message = value5;
      const value6 = value3("browser.daily.clearConfirm.confirm");
      value2.confirmText = value6;
      const value7 = value3("browser.action.cancel");
      value2.cancelText = value7;
      const value8 = value(value2);
      const get_then = value8.then;
      const value9 = make33793(env);
      Reflect.apply(get_then, value8, [value9]);
      return void 0;
    }, env);
  }

  // F26552
  function make26552(env) {
    return H.capture(function fn26552(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const value = env[15];
      const value2 = {title: null, message: null, confirmText: null, cancelText: null, destructive: true};
      const value3 = env[3];
      const value4 = value3("browser.daily.cleanConfirm.title");
      value2.title = value4;
      const value5 = value3("browser.daily.cleanConfirm.body");
      value2.message = value5;
      const value6 = value3("browser.daily.clearConfirm.confirm");
      value2.confirmText = value6;
      const value7 = value3("browser.action.cancel");
      value2.cancelText = value7;
      const value8 = value(value2);
      const get_then = value8.then;
      const value9 = make33794(scope);
      Reflect.apply(get_then, value8, [value9]);
      return void 0;
    }, env);
  }

  // F26553
  function make26553(env) {
    return H.capture(function fn26553() {
      const value = env[33];
      const get_p = env.p;
      const value2 = make33795(get_p);
      value(value2);
      return void 0;
    }, env);
  }

  // F26554
  function make26554(env) {
    return H.capture(function fn26554() {
      const value = env[33];
      const get_p = env.p;
      const value2 = make33796(get_p);
      value(value2);
      return void 0;
    }, env);
  }

  // F26555
  function make26555(env) {
    return H.capture(function fn26555() {
      const value = env[33];
      const get_p = env.p;
      const value2 = make33797(get_p);
      value(value2);
      return void 0;
    }, env);
  }

  // F26556
  function make26556(env) {
    return H.capture(function fn26556() {
      const value = env[21];
      const get_map = value.map;
      const value2 = make33798(void 0);
      const value3 = Reflect.apply(get_map, value, [value2]);
      const get_join = value3.join;
      const value4 = Reflect.apply(get_join, value3, ["\n"]);
      const get_p = env.p;
      const value5 = get_p[0];
      const value6 = get_p[1];
      const value7 = value6[26];
      const value8 = value5(value7);
      const get_copyText = value8.copyText;
      get_copyText(value4);
      const value9 = value6[24];
      const value10 = value5(value9);
      const get_showToast = value10.showToast;
      const value11 = {text: null};
      const value12 = env[3];
      const value13 = value12("common.copied");
      value11.text = value13;
      get_showToast(value11);
      return void 0;
    }, env);
  }

  // F26557
  function make26557(env) {
    return H.capture(function fn26557(arg1, arg2) {
      const value = env[7];
      value(arg1);
      const value2 = env[9];
      value2(arg2);
      return void 0;
    }, env);
  }

  // F26558
  function make26558(env) {
    return H.capture(function fn26558() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r2 = r3[6];
      r1 = null;
      if (!(r2 === r1)) {
        r2 = H.scope(env);
        r6 = r3[25];
        r5 = r6.findIndex;
        r4 = make33799(r3);
        r6 = Reflect.apply(r5, r6, [r4]);
        r2[0] = r6;
        r0 = 0;
        if (!(!(r6 >= r0))) {
          r3 = r3[12];
          r5 = r3.current;
          if (!(r5 == r1)) {
            r4 = r5.scrollToIndex;
            r3 = {index: null, viewPosition: 0.4, animated: true};
            r3.index = r6;
            r3 = Reflect.apply(r4, r5, [r3]);
          }
        }
        r6 = make33800(r2);
        r3 = env.p;
        r3 = r3[3];
        r5 = r3.Keyboard;
        r4 = r5.addListener;
        r3 = "keyboardDidShow";
        r3 = Reflect.apply(r4, r5, [r3, r6]);
        r2[1] = r3;
        r2 = make33801(r2);
        return r2;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F26559
  function make26559(env) {
    return H.capture(function fn26559() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = env;
      r5 = r4[6];
      r2 = null;
      if (!(r5 === r2)) {
        r3 = r4[7];
        r1 = void 0;
        r3 = Reflect.apply(r3, r1, [r2]);
        r3 = env.p;
        r6 = r3[3];
        r7 = r6.Keyboard;
        r6 = r7.dismiss;
        r6 = Reflect.apply(r6, r7, []);
        r6 = r4[8];
        r4 = r6.trim;
        r4 = Reflect.apply(r4, r6, []);
        r6 = r4.length;
        r0 = 0;
        if (!(!(r6 > r0))) {
          r6 = r3[0];
          r3 = r3[1];
          r3 = r3[20];
          r3 = Reflect.apply(r6, r1, [r3]);
          r3 = r3.renameBookmark;
          r3 = Reflect.apply(r3, r1, [r5, r4]);
        }
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F26560
  function make26560(env) {
    return H.capture(function fn26560() {
      const value = env[7];
      value(null);
      const get_p = env.p;
      const value2 = get_p[3];
      const get_Keyboard = value2.Keyboard;
      const get_dismiss = get_Keyboard.dismiss;
      Reflect.apply(get_dismiss, get_Keyboard, []);
      return void 0;
    }, env);
  }

  // F26561
  function make26561(env) {
    return H.capture(function fn26561(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = env;
            r2 = arg1;
            r8 = r2.item;
            r3 = r8.kind;
            r2 = "header";
            if (r3 === r2) { block = 362; continue; }
            r9 = r8.row;
            r7 = r11[0];
            r2 = "bookmarks";
            r1 = r7 === r2;
            if (!r1) { block = 63; continue; }
            r3 = r11[6];
            r2 = r9.id;
            if (r3 === r2) { block = 278; continue; }
          case 63:
            r6 = env.p;
            r2 = r6[8];
            r4 = r2.jsx;
            r3 = r6[14];
            r2 = {row: null, icon: null, rowHeight: null, titleColor: null, metaColor: null, mutedColor: null, deleteLabel: null, renameLabel: null, onRename: null, downloadLabel: null, onOpenFile: null, onOpen: null, onRemove: null};
            r2.row = r9;
            r5 = r11[37];
            r2.icon = r5;
            r5 = r11[16];
            r2.rowHeight = r5;
            r5 = r11[2];
            r10 = r5.text;
            r2.titleColor = r10;
            r9 = r9.metaColor;
            r0 = null;
            if (!(r9 == r0)) { block = 139; continue; }
            r9 = r5.textMuted;
          case 139:
            r2.metaColor = r9;
            r5 = r5.textMuted;
            r2.mutedColor = r5;
            r5 = r11[27];
            r2.deleteLabel = r5;
            r0 = void 0;
            r5 = void 0;
            if (!r1) { block = 171; continue; }
            r5 = r11[29];
          case 171:
            r2.renameLabel = r5;
            r5 = void 0;
            if (!r1) { block = 184; continue; }
            r5 = r11[34];
          case 184:
            r2.onRename = r5;
            r5 = "downloads";
            r1 = r7 === r5;
            r5 = void 0;
            if (!r1) { block = 205; continue; }
            r5 = r11[28];
          case 205:
            r2.downloadLabel = r5;
            r5 = void 0;
            if (!r1) { block = 250; continue; }
            r7 = r6[0];
            r6 = r6[1];
            r6 = r6[23];
            r6 = Reflect.apply(r7, r0, [r6]);
            r6 = r6.canOpenLocalFile;
            r6 = Reflect.apply(r6, r0, []);
            r5 = void 0;
            if (!r6) { block = 250; continue; }
            r5 = r11[30];
          case 250:
            r2.onOpenFile = r5;
            r5 = r11[1];
            r2.onOpen = r5;
            r5 = r11[31];
            r2.onRemove = r5;
            r2 = Reflect.apply(r4, r0, [r3, r2]);
            return r2;
          case 278:
            r2 = env.p;
            r3 = r2[8];
            r4 = r3.jsx;
            r3 = r2[15];
            r2 = {icon: null, rowHeight: null, value: null, onChangeText: null, onCommit: null, onCancel: null};
            r5 = r11[37];
            r2.icon = r5;
            r5 = r11[16];
            r2.rowHeight = r5;
            r5 = r11[8];
            r2.value = r5;
            r5 = r11[9];
            r2.onChangeText = r5;
            r5 = r11[35];
            r2.onCommit = r5;
            r5 = r11[36];
            r2.onCancel = r5;
            r0 = void 0;
            r2 = Reflect.apply(r4, r0, [r3, r2]);
            return r2;
          case 362:
            r9 = env.p;
            r2 = r9[8];
            r4 = r2.jsx;
            r2 = r9[3];
            r3 = r2.View;
            r2 = {accessibilityRole: "header", style: null, children: null};
            r6 = r9[0];
            r5 = r9[1];
            r5 = r5[11];
            r0 = void 0;
            r5 = Reflect.apply(r6, r0, [r5]);
            r5 = r5.styles;
            r6 = r5.dailyGroupHead;
            r5 = [];
            r5[0] = r6;
            r6 = {height: null, justifyContent: "flex-end"};
            r7 = r11[24];
            r6.height = r7;
            r5[1] = r6;
            r2.style = r5;
            r5 = r9[8];
            r7 = r5.jsx;
            r5 = r9[4];
            r6 = r5.default;
            r5 = {style: null, children: null};
            r10 = r9[0];
            r9 = r9[1];
            r9 = r9[11];
            r9 = Reflect.apply(r10, r0, [r9]);
            r9 = r9.styles;
            r10 = r9.dailyGroupHeadText;
            r9 = [];
            r9[0] = r10;
            r10 = {color: null};
            r11 = r11[2];
            r11 = r11.textSecondary;
            r10.color = r11;
            r9[1] = r10;
            r5.style = r9;
            r8 = r8.label;
            r5.children = r8;
            r5 = Reflect.apply(r7, r0, [r6, r5]);
            r2.children = r5;
            r2 = Reflect.apply(r4, r0, [r3, r2]);
            return r2;
        }
      }
    }, env);
  }

  // F26562 · onPress
  function make26562(env) {
    return H.capture(function onPress() {
      const value = env[11];
      const value2 = make33802(void 0);
      return value(value2);
    }, env);
  }

  // F26563 · keyExtractor
  function make26563(env) {
    return H.capture(function keyExtractor(arg1) {
      return arg1.id;
    }, env);
  }

  // F26564 · getItemLayout
  function make26564(env) {
    return H.capture(function getItemLayout(arg1, arg2) {
      var r0, r1, r2, r3, r4;
      r4 = env;
      r3 = arg2;
      r1 = r4[26];
      r1 = r1[r3];
      r0 = null;
      if (!(!(r1 == r0))) {
        r2 = {length: null, offset: null, index: null};
        r4 = r4[16];
        r2.length = r4;
        r4 = r4 * r3;
        r2.offset = r4;
        r2.index = r3;
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F33780
  function make33780(env) {
    return H.capture(function fn33780(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = "active";
      r1 = arg1;
      if (!(!(r1 === r2))) {
        r2 = env;
        r1 = globalThis;
        r4 = H.globalValue("clearTimeout");
        r3 = r2[0];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r3 = env.p;
        r4 = r3[14];
        r5 = H.globalValue("Date");
        r3 = r5.now;
        r3 = Reflect.apply(r3, r5, []);
        r3 = Reflect.apply(r4, r0, [r3]);
        r4 = H.globalValue("setTimeout");
        r1 = env.p.p;
        r3 = r1[0];
        r1 = r1[1];
        r1 = r1[19];
        r1 = Reflect.apply(r3, r0, [r1]);
        r1 = r1.msUntilNextLocalDay;
        r3 = Reflect.apply(r1, r0, []);
        r1 = make37341(r2);
        r1 = Reflect.apply(r4, r0, [r1, r3]);
        r2[0] = r1;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F33781
  function make33781(env) {
    return H.capture(function fn33781() {
      const global_clearTimeout = H.globalValue("clearTimeout");
      const value = env[0];
      global_clearTimeout(value);
      const value2 = env[1];
      const get_remove = value2.remove;
      Reflect.apply(get_remove, value2, []);
      return void 0;
    }, env);
  }

  // F33782 · mark
  function make33782(env) {
    return H.capture(function mark() {
      const value = env[19];
      const get_current = value.current;
      const get_add = get_current.add;
      const value2 = env[0];
      Reflect.apply(get_add, get_current, [value2]);
      const value3 = env[20];
      value3(value2);
      return void 0;
    }, env);
  }

  // F33783
  function make33783(env) {
    return H.capture(function fn33783() {
      const value = env[0];
      value();
      const global_clearTimeout = H.globalValue("clearTimeout");
      const value2 = env[1];
      global_clearTimeout(value2);
      return void 0;
    }, env);
  }

  // F33784
  function make33784(env) {
    return H.capture(function fn33784(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r2 = arg1;
      r0 = {id: null, title: null, url: null, meta: null};
      r1 = r2.id;
      r0.id = r1;
      r1 = r2.title;
      if (!(r1)) {
        r1 = r2.url;
      }
      r0.title = r1;
      r1 = r2.url;
      r0.url = r1;
      r3 = r2.title;
      r5 = "";
      r1 = r5;
      if (r3) {
        r4 = r2.title;
        r3 = r2.url;
        r1 = r5;
        if (!(r4 === r3)) {
          r1 = r2.url;
        }
      }
      r0.meta = r1;
      return r0;
    }, env);
  }

  // F33785
  function make33785(env) {
    return H.capture(function fn33785(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r1 = arg1;
      r0 = {id: null, title: null, url: null, meta: null, visitedAt: null};
      r2 = r1.id;
      r0.id = r2;
      r2 = r1.title;
      if (!(r2)) {
        r2 = r1.url;
      }
      r0.title = r2;
      r2 = r1.url;
      r0.url = r2;
      r3 = r1.title;
      r5 = "";
      r2 = r5;
      if (r3) {
        r4 = r1.title;
        r3 = r1.url;
        r2 = r5;
        if (!(r4 === r3)) {
          r2 = r1.url;
        }
      }
      r0.meta = r2;
      r1 = r1.visitedAt;
      r0.visitedAt = r1;
      return r0;
    }, env);
  }

  // F33786
  function make33786(env) {
    return H.capture(function fn33786(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r3 = arg1;
            r6 = r1[3];
            r4 = r1[2];
            r2 = r3.status;
            r1 = "done";
            if (r2 === r1) { block = 107; continue; }
            r2 = r3.status;
            r1 = "failed";
            if (r2 === r1) { block = 72; continue; }
            r2 = {label: null, color: null};
            r1 = "browser.download.started";
            r0 = void 0;
            r1 = Reflect.apply(r6, r0, [r1]);
            r2.label = r1;
            r1 = r4.textMuted;
            r2.color = r1;
            block = 140; continue;
          case 72:
            r1 = {label: null, color: null};
            r5 = "browser.download.failed";
            r0 = void 0;
            r5 = Reflect.apply(r6, r0, [r5]);
            r1.label = r5;
            r5 = r4.error;
            r1.color = r5;
            r2 = r1;
            block = 140; continue;
          case 107:
            r1 = {label: null, color: null};
            r5 = "common.done";
            r0 = void 0;
            r5 = Reflect.apply(r6, r0, [r5]);
            r1.label = r5;
            r4 = r4.primary;
            r1.color = r4;
            r2 = r1;
          case 140:
            r1 = {id: null, title: null, url: null, meta: null, metaColor: null, localPath: null, mime: null, displayName: null};
            r4 = r3.id;
            r1.id = r4;
            r4 = r3.fileName;
            if (r4) { block = 169; continue; }
            r4 = r3.url;
          case 169:
            r1.title = r4;
            r4 = r3.url;
            r1.url = r4;
            r8 = r2.label;
            r7 = r3.url;
            r4 = globalThis;
            r4 = H.globalValue("HermesInternal");
            r6 = r4.concat;
            r5 = " · ";
            r4 = "";
            r4 = Reflect.apply(r6, r4, [r8, r5, r7]);
            r1.meta = r4;
            r2 = r2.color;
            r1.metaColor = r2;
            r2 = r3.localPath;
            r1.localPath = r2;
            r2 = r3.mime;
            r1.mime = r2;
            r2 = r3.displayName;
            if (r2) { block = 268; continue; }
            r2 = r3.fileName;
          case 268:
            r1.displayName = r2;
            return r1;
        }
      }
    }, env);
  }

  // F33787
  function make33787(env) {
    return H.capture(function fn33787(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg1;
      r1 = arg2;
      r4 = r2.title;
      r3 = r4.localeCompare;
      r0 = r1.title;
      r0 = Reflect.apply(r3, r4, [r0]);
      if (!(r0)) {
        r3 = r2.url;
        r2 = r3.localeCompare;
        r1 = r1.url;
        r0 = Reflect.apply(r2, r3, [r1]);
      }
      return r0;
    }, env);
  }

  // F33788
  function make33788(env) {
    return H.capture(function fn33788(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = arg1;
      r2 = r1.title;
      r0 = r2.toLowerCase;
      r2 = Reflect.apply(r0, r2, []);
      r0 = r2.includes;
      r3 = env;
      r3 = r3[0];
      r0 = Reflect.apply(r0, r2, [r3]);
      if (!(r0)) {
        r2 = r1.url;
        r1 = r2.toLowerCase;
        r2 = Reflect.apply(r1, r2, []);
        r1 = r2.includes;
        r0 = Reflect.apply(r1, r2, [r3]);
      }
      return r0;
    }, env);
  }

  // F33789
  function make33789(env) {
    return H.capture(function fn33789(arg1) {
      const value = {kind: "row", id: null, row: null};
      const get_id = arg1.id;
      value.id = get_id;
      value.row = arg1;
      return value;
    }, env);
  }

  // F33790
  function make33790(env) {
    return H.capture(function fn33790(arg1, arg2) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r1 = r0.kind;
      r0 = "header";
      if (!(r1 === r0)) {
        r0 = env.p;
        r3 = r0[16];
      } else {
        r0 = env.p;
        r3 = r0[24];
      }
      r2 = env;
      r1 = arg2;
      r0 = {length: null, offset: null, index: null};
      r0.length = r3;
      r3 = r2[0];
      r0.offset = r3;
      r0.index = r1;
      r1 = r0.length;
      r1 = r3 + r1;
      r2[0] = r1;
      return r0;
    }, env);
  }

  // F33791 · redownloadThenOpen
  function make33791(env) {
    return H.capture(function redownloadThenOpen() {
    }, env);
  }

  // F33792
  function make33792(env) {
    return H.capture(function fn33792(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            r2 = env.p.p;
            r3 = r2[0];
            r2 = r2[1];
            r5 = r2[25];
            r0 = void 0;
            r5 = Reflect.apply(r3, r0, [r5]);
            r5 = r5.LocalizedError;
            r1 = r4 instanceof r5;
            if (!r1) { block = 52; continue; }
            r5 = r4.i18nKey;
            r4 = "nativeErr.openFile.unsupported";
            if (r5 === r4) { block = 132; continue; }
          case 52:
            r4 = env;
            r5 = r4[2];
            if (typeof r5 === "function") { block = 77; continue; }
            r8 = "Trying to call a non-function";
            r5 = H.invalid(r8);
          case 77:
            r5 = r2[22];
            r5 = Reflect.apply(r3, r0, [r5]);
            r6 = r5.downloadWithReceipt;
            r5 = r4[0];
            r5 = r5.url;
            r4 = make37342(r4);
            r6 = Reflect.apply(r6, r0, [r5, r4]);
            r5 = r6.then;
            r4 = env.p;
            r4 = make37343(r4);
            r4 = Reflect.apply(r5, r6, [r4]);
            return r0;
          case 132:
            r2 = r2[24];
            r2 = Reflect.apply(r3, r0, [r2]);
            r3 = r2.showToast;
            r2 = {text: null, tone: "warn"};
            r4 = env.p;
            r5 = r4[3];
            r4 = "browser.download.openUnsupported";
            r4 = Reflect.apply(r5, r0, [r4]);
            r2.text = r4;
            r2 = Reflect.apply(r3, r0, [r2]);
            return r0;
        }
      }
    }, env);
  }

  // F33793
  function make33793(env) {
    return H.capture(function fn33793(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9;
      r1 = arg1;
      if (r1) {
        r1 = env;
        r1 = r1[32];
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F33794
  function make33794(env) {
    return H.capture(function fn33794(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9;
      r1 = arg1;
      if (r1) {
        r1 = env;
        r1 = r1[0];
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F33795
  function make33795(env) {
    return H.capture(function fn33795() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[19];
      const value4 = value(value3);
      const get_clearHistoryBefore = value4.clearHistoryBefore;
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value5 = Reflect.apply(get_now, global_Date, []);
      const value6 = value5 - 3600000;
      get_clearHistoryBefore(value6);
      return void 0;
    }, env);
  }

  // F33796
  function make33796(env) {
    return H.capture(function fn33796() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[19];
      const value4 = value(value3);
      const get_clearHistoryBefore = value4.clearHistoryBefore;
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value5 = Reflect.apply(get_now, global_Date, []);
      const value6 = value5 - 86400000;
      get_clearHistoryBefore(value6);
      return void 0;
    }, env);
  }

  // F33797
  function make33797(env) {
    return H.capture(function fn33797() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[21];
      const value4 = value(value3);
      const get_clearFinishedDownloads = value4.clearFinishedDownloads;
      get_clearFinishedDownloads();
      return void 0;
    }, env);
  }

  // F33798
  function make33798(env) {
    return H.capture(function fn33798(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = arg1;
      r2 = r1.title;
      r0 = r1.url;
      if (!(r2 === r0)) {
        r5 = r1.title;
        r4 = r1.url;
        r0 = globalThis;
        r0 = H.globalValue("HermesInternal");
        r3 = r0.concat;
        r2 = "\t";
        r0 = "";
        r0 = Reflect.apply(r3, r0, [r5, r2, r4]);
      } else {
        r0 = r1.url;
      }
      return r0;
    }, env);
  }

  // F33799
  function make33799(env) {
    return H.capture(function fn33799(arg1) {
      var r0, r1, r2, r3, r4;
      r3 = arg1;
      r4 = r3.kind;
      r2 = "row";
      r0 = r4 === r2;
      if (r0) {
        r2 = env;
        r3 = r3.row;
        r3 = r3.id;
        r2 = r2[6];
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F33800 · scrollIntoView
  function make33800(env) {
    return H.capture(function scrollIntoView() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r5 = r2[0];
      r0 = 0;
      if (!(!(r5 >= r0))) {
        r2 = env.p;
        r2 = r2[12];
        r4 = r2.current;
        r1 = null;
        if (!(r4 == r1)) {
          r3 = r4.scrollToIndex;
          r2 = {index: null, viewPosition: 0.4, animated: true};
          r2.index = r5;
          r2 = Reflect.apply(r3, r4, [r2]);
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F33801
  function make33801(env) {
    return H.capture(function fn33801() {
      const value = env[1];
      const get_remove = value.remove;
      return Reflect.apply(get_remove, value, []);
    }, env);
  }

  // F33802
  function make33802(env) {
    return H.capture(function fn33802(arg1) {
      var r0, r1;
      r0 = "time";
      r1 = arg1;
      if (!(!(r1 === r0))) {
        r0 = "title";
      }
      return r0;
    }, env);
  }

  // F37341
  function make37341(env) {
    return H.capture(function fn37341() {
      const get_p = env.p;
      const value = get_p[14];
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value2 = Reflect.apply(get_now, global_Date, []);
      value(value2);
      const global_setTimeout = H.globalValue("setTimeout");
      const value3 = env.p.p;
      const value4 = value3[0];
      const value5 = value3[1];
      const value6 = value5[19];
      const value7 = value4(value6);
      const get_msUntilNextLocalDay = value7.msUntilNextLocalDay;
      const value8 = get_msUntilNextLocalDay();
      const value9 = make37341(env);
      const value10 = global_setTimeout(value9, value8);
      env[0] = value10;
      return void 0;
    }, env);
  }

  // F37342
  function make37342(env) {
    return H.capture(function fn37342(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = arg1;
      r2 = r1.localPath;
      r0 = void 0;
      if (!(r2)) {
        return r0;
      }
      r2 = env.p.p;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[23];
      r2 = Reflect.apply(r3, r0, [r2]);
      r4 = r2.openLocalFile;
      r3 = r1.localPath;
      r2 = r1.displayName;
      if (!(r2)) {
        r5 = env;
        r2 = r5[1];
      }
      r1 = r1.mime;
      if (!(r1)) {
        r1 = "";
      }
      r3 = Reflect.apply(r4, r0, [r3, r2, r1]);
      r2 = r3.catch;
      r1 = env.p;
      r1 = make38532(r1);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r0;
    }, env);
  }

  // F37343
  function make37343(env) {
    return H.capture(function fn37343(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            r1 = "unavailable";
            if (r2 === r1) { block = 19; continue; }
            r1 = "failed";
            if (!(r2 === r1)) { block = 81; continue; }
          case 19:
            r3 = env;
            r1 = env.p;
            r2 = r1[0];
            r1 = r1[1];
            r1 = r1[24];
            r0 = void 0;
            r1 = Reflect.apply(r2, r0, [r1]);
            r2 = r1.showToast;
            r1 = {text: null, tone: "warn"};
            r4 = r3[3];
            r3 = "browser.download.openFailed";
            r3 = Reflect.apply(r4, r0, [r3]);
            r1.text = r3;
            r1 = Reflect.apply(r2, r0, [r1]);
          case 81:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F38532
  function make38532(env) {
    return H.capture(function fn38532() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[24];
      const value4 = value(value3);
      const get_showToast = value4.showToast;
      const value5 = {text: null, tone: "warn"};
      const value6 = env[3];
      const value7 = value6("browser.download.openFailed");
      value5.text = value7;
      get_showToast(value5);
      return void 0;
    }, env);
  }

  return make2290(void 0);
};
