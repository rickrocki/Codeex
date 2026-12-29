// Metro 1521 · DeviceUpdateCard
module.exports = function(H) {
  // F1522
  function make1522(env) {
    return H.capture(function module1521(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make10960(scope);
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
      const value15 = dependencies[0];
      const imported10 = metroRequire(value15);
      const get_default5 = imported10.default;
      const value16 = dependencies[7];
      const imported11 = metroRequire(value16);
      const value17 = Reflect.apply(get_default5, imported10, [imported11]);
      scope[7] = value17;
      const value18 = dependencies[8];
      const imported12 = metroRequire(value18);
      scope[8] = imported12;
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value19 = {card: null, copy: null, title: null, summary: null, msg: null, button: null};
      const value20 = {flexDirection: "row", alignItems: "center", gap: 12, borderRadius: 16, borderCurve: "continuous", borderWidth: null, padding: 16, marginBottom: 22};
      const get_StyleSheet2 = imported5.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value20.borderWidth = get_hairlineWidth;
      value19.card = value20;
      const value21 = {flex: 1, minWidth: 0};
      value19.copy = value21;
      const value22 = {fontSize: 15, fontWeight: "700"};
      value19.title = value22;
      const value23 = {fontSize: 13, lineHeight: 19, marginTop: 4};
      value19.summary = value23;
      const value24 = {fontSize: 12, lineHeight: 17, marginTop: 4};
      value19.msg = value24;
      const value25 = {flexShrink: 0};
      value19.button = value25;
      const value26 = Reflect.apply(get_create, get_StyleSheet, [value19]);
      scope[9] = value26;
      return void 0;
    }, env);
  }

  // F10960 · DeviceUpdateCard
  function make10960(env) {
    return H.capture(function DeviceUpdateCard() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r4 = H.scope(env);
            r8 = r5[0];
            r7 = r5[1];
            r6 = r7[9];
            r1 = void 0;
            r6 = Reflect.apply(r8, r1, [r6]);
            r6 = r6.c;
            r0 = 56;
            r6 = Reflect.apply(r6, r1, [r0]);
            r9 = r7[10];
            r9 = Reflect.apply(r8, r1, [r9]);
            r9 = r9.useTheme;
            r9 = Reflect.apply(r9, r1, []);
            r20 = r9.colors;
            r9 = r7[11];
            r9 = Reflect.apply(r8, r1, [r9]);
            r9 = r9.useT;
            r17 = Reflect.apply(r9, r1, []);
            r7 = r7[12];
            r7 = Reflect.apply(r8, r1, [r7]);
            r7 = r7.useUpdateCheck;
            r7 = Reflect.apply(r7, r1, []);
            r12 = r7.info;
            r4[0] = r12;
            r16 = r7.checking;
            r19 = r7.msg;
            r10 = r7.msgKind;
            r13 = r7.check;
            r4[1] = r13;
            r8 = r7.clear;
            r4[2] = r8;
            r7 = r5[3];
            r9 = r7.useState;
            r2 = false;
            r11 = Reflect.apply(r9, r1, [r2]);
            r15 = r11;
            r9 = H.begin(r15);
            r11 = r15;
            step = H.next(r9); if (step) { r14 = step.value; } else { r9 = r14 = void 0; };
            r11 = r9;
            r2 = r11 === r1;
            r11 = void 0;
            if (r2) { block = 190; continue; }
            r11 = r14;
          case 190:
            r14 = void 0;
            if (r2) { block = 220; continue; }
            step = H.next(r9); if (step) { r15 = step.value; } else { r9 = r15 = void 0; };
            r18 = r9;
            r3 = r18 === r1;
            r14 = void 0;
            r2 = r3;
            if (r3) { block = 220; continue; }
            r14 = r15;
            r2 = r3;
          case 220:
            r4[3] = r14;
            if (r2) { block = 230; continue; }
            H.close(r9, false);
          case 230:
            r9 = r6[0];
            if (!(r9 === r13)) { block = 248; continue; }
            r14 = r6[1];
            r9 = r6[2];
            block = 287; continue;
          case 248:
            r15 = make22853(r4);
            r18 = [];
            r18[0] = r13;
            r0 = 0;
            r6[r0] = r13;
            r0 = 1;
            r6[r0] = r15;
            r0 = 2;
            r6[r0] = r18;
            r9 = r18;
            r14 = r15;
          case 287:
            r7 = r7.useEffect;
            r7 = Reflect.apply(r7, r1, [r14, r9]);
            r7 = r6[3];
            if (!(r7 === r13)) { block = 320; continue; }
            r7 = r6[4];
            if (!(r7 === r12)) { block = 320; continue; }
            r9 = r6[5];
            block = 379; continue;
          case 320:
            r7 = H.scope(r4);
            r14 = r5[2];
            r15 = r14.default;
            r14 = make31816(r7);
            r14 = Reflect.apply(r15, r1, [r14]);
            r7[0] = r14;
            r7 = make31817(r7);
            r0 = 3;
            r6[r0] = r13;
            r0 = 4;
            r6[r0] = r12;
            r0 = 5;
            r6[r0] = r7;
            r9 = r7;
          case 379:
            r4[4] = r9;
            r7 = r6[6];
            if (!(r7 === r8)) { block = 405; continue; }
            r7 = r6[7];
            if (!(r7 === r12)) { block = 405; continue; }
            r13 = r6[8];
            block = 434; continue;
          case 405:
            r7 = make22854(r4);
            r0 = 6;
            r6[r0] = r8;
            r0 = 7;
            r6[r0] = r12;
            r0 = 8;
            r6[r0] = r7;
            r13 = r7;
          case 434:
            r7 = r6[9];
            if (!(r7 === r16)) { block = 464; continue; }
            r7 = r6[10];
            if (!(r7 === r12)) { block = 464; continue; }
            r7 = r6[11];
            if (!(r7 === r17)) { block = 464; continue; }
            r21 = r6[12];
            block = 549; continue;
          case 464:
            if (r12) { block = 492; continue; }
            if (r16) { block = 481; continue; }
            r7 = "settings.update.summary";
            r7 = Reflect.apply(r17, r1, [r7]);
            block = 490; continue;
          case 481:
            r8 = "update.section.reading";
            r7 = Reflect.apply(r17, r1, [r8]);
          case 490:
            block = 518; continue;
          case 492:
            r14 = {version: null};
            r8 = r12.versionName;
            r14.version = r8;
            r8 = "update.titleWithVersion";
            r7 = Reflect.apply(r17, r1, [r8, r14]);
          case 518:
            r0 = 9;
            r6[r0] = r16;
            r0 = 10;
            r6[r0] = r12;
            r0 = 11;
            r6[r0] = r17;
            r0 = 12;
            r6[r0] = r7;
            r21 = r7;
          case 549:
            r8 = r6[13];
            r7 = r20.border;
            if (!(r8 === r7)) { block = 581; continue; }
            r8 = r6[14];
            r7 = r20.cardBg;
            if (!(r8 === r7)) { block = 581; continue; }
            r7 = r6[15];
            block = 660; continue;
          case 581:
            r8 = r5[9];
            r14 = r8.card;
            r8 = [];
            r8[0] = r14;
            r14 = {backgroundColor: null, borderColor: null};
            r15 = r20.cardBg;
            r14.backgroundColor = r15;
            r15 = r20.border;
            r14.borderColor = r15;
            r8[1] = r14;
            r14 = r20.border;
            r0 = 13;
            r6[r0] = r14;
            r14 = r20.cardBg;
            r0 = 14;
            r6[r0] = r14;
            r0 = 15;
            r6[r0] = r8;
            r7 = r8;
          case 660:
            r14 = r6[16];
            r8 = r20.text;
            if (!(r14 === r8)) { block = 679; continue; }
            r18 = r6[17];
            block = 737; continue;
          case 679:
            r8 = r5[9];
            r14 = r8.title;
            r8 = [];
            r8[0] = r14;
            r14 = {color: null};
            r15 = r20.text;
            r14.color = r15;
            r8[1] = r14;
            r14 = r20.text;
            r0 = 16;
            r6[r0] = r14;
            r0 = 17;
            r6[r0] = r8;
            r18 = r8;
          case 737:
            r8 = r6[18];
            if (!(r8 === r17)) { block = 751; continue; }
            r15 = r6[19];
            block = 777; continue;
          case 751:
            r8 = "settings.update.title";
            r8 = Reflect.apply(r17, r1, [r8]);
            r0 = 18;
            r6[r0] = r17;
            r0 = 19;
            r6[r0] = r8;
            r15 = r8;
          case 777:
            r8 = r6[20];
            if (!(r8 === r18)) { block = 799; continue; }
            r8 = r6[21];
            if (!(r8 === r15)) { block = 799; continue; }
            r14 = r6[22];
            block = 865; continue;
          case 799:
            r8 = r5[8];
            r23 = r8.jsx;
            r8 = r5[6];
            r22 = r8.default;
            r8 = {style: null, numberOfLines: 1, children: null};
            r8.style = r18;
            r8.children = r15;
            r8 = Reflect.apply(r23, r1, [r22, r8]);
            r0 = 20;
            r6[r0] = r18;
            r0 = 21;
            r6[r0] = r15;
            r0 = 22;
            r6[r0] = r8;
            r14 = r8;
          case 865:
            r15 = r6[23];
            r8 = r20.textSecondary;
            if (!(r15 === r8)) { block = 884; continue; }
            r15 = r6[24];
            block = 942; continue;
          case 884:
            r8 = r5[9];
            r18 = r8.summary;
            r8 = [];
            r8[0] = r18;
            r18 = {color: null};
            r22 = r20.textSecondary;
            r18.color = r22;
            r8[1] = r18;
            r18 = r20.textSecondary;
            r0 = 23;
            r6[r0] = r18;
            r0 = 24;
            r6[r0] = r8;
            r15 = r8;
          case 942:
            r8 = r6[25];
            if (!(r8 === r21)) { block = 964; continue; }
            r8 = r6[26];
            if (!(r8 === r15)) { block = 964; continue; }
            r18 = r6[27];
            block = 1030; continue;
          case 964:
            r8 = r5[8];
            r23 = r8.jsx;
            r8 = r5[6];
            r22 = r8.default;
            r8 = {style: null, numberOfLines: 1, children: null};
            r8.style = r15;
            r8.children = r21;
            r8 = Reflect.apply(r23, r1, [r22, r8]);
            r0 = 25;
            r6[r0] = r21;
            r0 = 26;
            r6[r0] = r15;
            r0 = 27;
            r6[r0] = r8;
            r18 = r8;
          case 1030:
            r15 = r6[28];
            r8 = r20.error;
            if (!(r15 === r8)) { block = 1082; continue; }
            r15 = r6[29];
            r8 = r20.success;
            if (!(r15 === r8)) { block = 1082; continue; }
            r8 = r6[30];
            if (!(r8 === r19)) { block = 1082; continue; }
            r8 = r6[31];
            if (!(r8 === r10)) { block = 1082; continue; }
            r15 = r6[32];
            block = 1231; continue;
          case 1082:
            r8 = null;
            if (!r19) { block = 1182; continue; }
            r21 = r5[8];
            r23 = r21.jsx;
            r21 = r5[6];
            r22 = r21.default;
            r21 = r5[9];
            r21 = r21.msg;
            r24 = [];
            r24[0] = r21;
            r21 = "error";
            if (r10 === r21) { block = 1139; continue; }
            r26 = r20.success;
            block = 1144; continue;
          case 1139:
            r26 = r20.error;
          case 1144:
            r21 = {style: null, numberOfLines: 2, children: null};
            r25 = {color: null};
            r25.color = r26;
            r24[1] = r25;
            r21.style = r24;
            r21.children = r19;
            r8 = Reflect.apply(r23, r1, [r22, r21]);
          case 1182:
            r21 = r20.error;
            r0 = 28;
            r6[r0] = r21;
            r20 = r20.success;
            r0 = 29;
            r6[r0] = r20;
            r0 = 30;
            r6[r0] = r19;
            r0 = 31;
            r6[r0] = r10;
            r0 = 32;
            r6[r0] = r8;
            r15 = r8;
          case 1231:
            r8 = r6[33];
            if (!(r8 === r18)) { block = 1261; continue; }
            r8 = r6[34];
            if (!(r8 === r15)) { block = 1261; continue; }
            r8 = r6[35];
            if (!(r8 === r14)) { block = 1261; continue; }
            r10 = r6[36];
            block = 1356; continue;
          case 1261:
            r8 = r5[8];
            r20 = r8.jsxs;
            r8 = r5[4];
            r19 = r8.View;
            r8 = {style: null, children: null};
            r21 = r5[9];
            r21 = r21.copy;
            r8.style = r21;
            r21 = [];
            r21[0] = r14;
            r21[1] = r18;
            r21[2] = r15;
            r8.children = r21;
            r8 = Reflect.apply(r20, r1, [r19, r8]);
            r0 = 33;
            r6[r0] = r18;
            r0 = 34;
            r6[r0] = r15;
            r0 = 35;
            r6[r0] = r14;
            r0 = 36;
            r6[r0] = r8;
            r10 = r8;
          case 1356:
            r15 = "ghost";
            if (!r12) { block = 1367; continue; }
            r15 = "primary";
          case 1367:
            r8 = r6[37];
            if (!(r8 === r12)) { block = 1389; continue; }
            r8 = r6[38];
            if (!(r8 === r17)) { block = 1389; continue; }
            r14 = r6[39];
            block = 1436; continue;
          case 1389:
            if (r12) { block = 1403; continue; }
            r8 = "update.check";
            r8 = Reflect.apply(r17, r1, [r8]);
            block = 1412; continue;
          case 1403:
            r18 = "update.nowShort";
            r8 = Reflect.apply(r17, r1, [r18]);
          case 1412:
            r0 = 37;
            r6[r0] = r12;
            r0 = 38;
            r6[r0] = r17;
            r0 = 39;
            r6[r0] = r8;
            r14 = r8;
          case 1436:
            r8 = r6[40];
            if (!(r8 === r9)) { block = 1450; continue; }
            r8 = r6[41];
            block = 1472; continue;
          case 1450:
            r4 = make22855(r4);
            r0 = 40;
            r6[r0] = r9;
            r0 = 41;
            r6[r0] = r4;
            r8 = r4;
          case 1472:
            r4 = r6[42];
            if (!(r4 === r16)) { block = 1510; continue; }
            r4 = r6[43];
            if (!(r4 === r15)) { block = 1510; continue; }
            r4 = r6[44];
            if (!(r4 === r14)) { block = 1510; continue; }
            r4 = r6[45];
            if (!(r4 === r8)) { block = 1510; continue; }
            r9 = r6[46];
            block = 1616; continue;
          case 1510:
            r4 = r5[8];
            r18 = r4.jsx;
            r4 = r5[5];
            r17 = r4.default;
            r4 = {compact: true, variant: null, title: null, onPress: null, disabled: null, loading: null, style: null};
            r4.variant = r15;
            r4.title = r14;
            r4.onPress = r8;
            r4.disabled = r16;
            r4.loading = r16;
            r19 = r5[9];
            r19 = r19.button;
            r4.style = r19;
            r4 = Reflect.apply(r18, r1, [r17, r4]);
            r0 = 42;
            r6[r0] = r16;
            r0 = 43;
            r6[r0] = r15;
            r0 = 44;
            r6[r0] = r14;
            r0 = 45;
            r6[r0] = r8;
            r0 = 46;
            r6[r0] = r4;
            r9 = r4;
          case 1616:
            r4 = r6[47];
            if (!(r4 === r13)) { block = 1646; continue; }
            r4 = r6[48];
            if (!(r4 === r12)) { block = 1646; continue; }
            r4 = r6[49];
            if (!(r4 === r11)) { block = 1646; continue; }
            r8 = r6[50];
            block = 1725; continue;
          case 1646:
            r4 = null;
            if (!r11) { block = 1694; continue; }
            r4 = null;
            if (!r12) { block = 1694; continue; }
            r14 = r5[8];
            r16 = r14.jsx;
            r14 = r5[7];
            r15 = r14.default;
            r14 = {info: null, onClose: null};
            r14.info = r12;
            r14.onClose = r13;
            r4 = Reflect.apply(r16, r1, [r15, r14]);
          case 1694:
            r0 = 47;
            r6[r0] = r13;
            r0 = 48;
            r6[r0] = r12;
            r0 = 49;
            r6[r0] = r11;
            r0 = 50;
            r6[r0] = r4;
            r8 = r4;
          case 1725:
            r4 = r6[51];
            if (!(r4 === r10)) { block = 1763; continue; }
            r4 = r6[52];
            if (!(r4 === r9)) { block = 1763; continue; }
            r4 = r6[53];
            if (!(r4 === r8)) { block = 1763; continue; }
            r4 = r6[54];
            if (!(r4 === r7)) { block = 1763; continue; }
            r4 = r6[55];
            block = 1855; continue;
          case 1763:
            r11 = r5[8];
            r12 = r11.jsxs;
            r5 = r5[4];
            r11 = r5.View;
            r5 = {style: null, children: null};
            r5.style = r7;
            r13 = [];
            r13[0] = r10;
            r13[1] = r9;
            r13[2] = r8;
            r5.children = r13;
            r5 = Reflect.apply(r12, r1, [r11, r5]);
            r0 = 51;
            r6[r0] = r10;
            r0 = 52;
            r6[r0] = r9;
            r0 = 53;
            r6[r0] = r8;
            r0 = 54;
            r6[r0] = r7;
            r0 = 55;
            r6[r0] = r5;
            r4 = r5;
          case 1855:
            return r4;
        }
      }
    }, env);
  }

  // F22853 · t0
  function make22853(env) {
    return H.capture(function t0() {
      const value = env[1];
      const value2 = {silent: true};
      value(void 0, value2);
      return void 0;
    }, env);
  }

  // F22854 · t3
  function make22854(env) {
    return H.capture(function t3() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r5 = r2[0];
      if (r5) {
        r3 = env.p;
        r6 = r3[0];
        r3 = r3[1];
        r4 = r3[13];
        r0 = void 0;
        r4 = Reflect.apply(r6, r0, [r4]);
        r4 = r4.dismissUpdate;
        r3 = r3[13];
        r3 = Reflect.apply(r6, r0, [r3]);
        r3 = r3.updateDismissKey;
        r3 = Reflect.apply(r3, r0, [r5]);
        r3 = Reflect.apply(r4, r0, [r3]);
      }
      r3 = r2[2];
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, []);
      r2 = r2[3];
      r1 = false;
      r2 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F22855 · t15
  function make22855(env) {
    return H.capture(function t15() {
      const value = env[4];
      value();
      return void 0;
    }, env);
  }

  // F31816
  function make31816(env) {
    return H.capture(function fn31816() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[2] = 0;
      return H.generator(make36575(scope));
    }, env);
  }

  // F31817 · t2
  function make31817(env) {
    return H.capture(function t2() {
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

  // F36575 · ?anon_0_
  function make36575(env) {
    return H.capture(function fn36575() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[2];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 309; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 272; continue; }
              handler = 261;
              r2 = r4;
              r1[2] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 135; continue; }
              r5 = 1;
              if (r3 === r5) { block = 126; continue; }
              if (r3 === r4) { block = 107; continue; }
              r5 = r1[0];
              r5 = r5.p;
              r8 = r5[3];
              r7 = true;
              r5 = void 0;
              r5 = Reflect.apply(r8, r5, [r7]);
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 107:
              handler = 261;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 126:
              handler = 261;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 135:
              handler = 261;
              r7 = 1;
              if (r3 === r7) { block = 252; continue; }
              if (r3 === r4) { block = 233; continue; }
              r5 = env.p;
              r1[0] = r5;
              r5 = r5.p;
              r8 = r5[0];
              if (r8) { block = 201; continue; }
              r9 = r5[1];
              r8 = void 0;
              r8 = Reflect.apply(r9, r8, []);
              r1[1] = r7;
              r2 = r7;
              r1[2] = r7;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 201:
              handler = 261;
              r8 = r5[3];
              r7 = true;
              r5 = void 0;
              r5 = Reflect.apply(r8, r5, [r7]);
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 233:
              handler = 261;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 252:
              handler = 261;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 261:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 272:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 307; continue; }
              if (r3 === r4) { block = 295; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 295:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 307:
              handler = -1;
              throw r0;
            case 309:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
              r10 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r10);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make1522(void 0);
};
