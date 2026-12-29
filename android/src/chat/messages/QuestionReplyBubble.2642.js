// Metro 2642 · QuestionReplyBubble
module.exports = function(H) {
  // F2643
  function make2643(env) {
    return H.capture(function module2642(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make17769(scope);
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
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value10 = {row: null, stack: null, bubble: null, itemGap: null, header: null, question: null, answer: null, actions: null, time: null, action: null};
      const value11 = {marginBottom: 16, flexDirection: "row", justifyContent: "flex-end"};
      value10.row = value11;
      const value12 = {alignItems: "flex-end", maxWidth: "82%", gap: 8};
      value10.stack = value12;
      const value13 = {borderRadius: 22, borderCurve: "continuous", paddingHorizontal: 16, paddingVertical: 10};
      value10.bubble = value13;
      const value14 = {marginTop: 12};
      value10.itemGap = value14;
      const value15 = {fontSize: 13, lineHeight: 18, marginBottom: 3};
      value10.header = value15;
      const value16 = {fontSize: 14, lineHeight: 20};
      value10.question = value16;
      const value17 = {fontSize: 16, lineHeight: 24, marginTop: 4};
      value10.answer = value17;
      const value18 = {height: 28, flexDirection: "row", alignItems: "center", gap: 8, paddingRight: 4};
      value10.actions = value18;
      const value19 = {fontSize: 13, lineHeight: 24};
      value10.time = value19;
      const value20 = {width: 28, height: 28, alignItems: "center", justifyContent: "center"};
      value10.action = value20;
      const value21 = Reflect.apply(get_create, get_StyleSheet, [value10]);
      scope[6] = value21;
      return void 0;
    }, env);
  }

  // F17769 · QuestionReplyBubble
  function make17769(env) {
    return H.capture(function QuestionReplyBubble(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r13 = env;
            r5 = H.scope(env);
            r14 = r13[0];
            r4 = r13[1];
            r6 = r4[6];
            r1 = void 0;
            r6 = Reflect.apply(r14, r1, [r6]);
            r6 = r6.c;
            r0 = 40;
            r6 = Reflect.apply(r6, r1, [r0]);
            r7 = arg1;
            r8 = r7.item;
            r17 = r8.questionReply;
            r5[0] = r17;
            r7 = r4[7];
            r7 = Reflect.apply(r14, r1, [r7]);
            r7 = r7.useTheme;
            r7 = Reflect.apply(r7, r1, []);
            r12 = r7.colors;
            r5[1] = r12;
            r7 = r4[8];
            r7 = Reflect.apply(r14, r1, [r7]);
            r7 = r7.useT;
            r15 = Reflect.apply(r7, r1, []);
            r5[2] = r15;
            r7 = r13[2];
            r7 = r7.useState;
            r2 = false;
            r9 = Reflect.apply(r7, r1, [r2]);
            r11 = r9;
            r7 = H.begin(r11);
            r9 = r11;
            step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
            r9 = r7;
            r2 = r9 === r1;
            r9 = void 0;
            if (r2) { block = 149; continue; }
            r9 = r10;
          case 149:
            r10 = void 0;
            if (r2) { block = 179; continue; }
            step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
            r16 = r7;
            r3 = r16 === r1;
            r10 = void 0;
            r2 = r3;
            if (r3) { block = 179; continue; }
            r10 = r11;
            r2 = r3;
          case 179:
            r5[3] = r10;
            if (r2) { block = 189; continue; }
            H.close(r7, false);
          case 189:
            if (!r17) { block = 1428; continue; }
            r7 = r17.questions;
            r7 = r7.length;
            r0 = 0;
            if (r7 === r0) { block = 1428; continue; }
            r7 = r6[0];
            if (!(r7 === r15)) { block = 229; continue; }
            r7 = r6[1];
            block = 252; continue;
          case 229:
            r10 = "chat.questionReply.skipped";
            r10 = Reflect.apply(r15, r1, [r10]);
            r6[r0] = r15;
            r0 = 1;
            r6[r0] = r10;
            r7 = r10;
          case 252:
            r5[4] = r7;
            r10 = r6[2];
            if (!(r10 === r17)) { block = 286; continue; }
            r10 = r6[3];
            if (!(r10 === r7)) { block = 286; continue; }
            r10 = r6[4];
            if (!(r10 === r15)) { block = 286; continue; }
            r11 = r6[5];
            block = 322; continue;
          case 286:
            r10 = make28208(r5);
            r0 = 2;
            r6[r0] = r17;
            r0 = 3;
            r6[r0] = r7;
            r0 = 4;
            r6[r0] = r15;
            r0 = 5;
            r6[r0] = r10;
            r11 = r10;
          case 322:
            r16 = r6[6];
            r10 = r12.surface;
            if (!(r16 === r10)) { block = 341; continue; }
            r16 = r6[7];
            block = 400; continue;
          case 341:
            r10 = r13[6];
            r18 = r10.bubble;
            r10 = [];
            r10[0] = r18;
            r18 = {backgroundColor: null};
            r19 = r12.surface;
            r18.backgroundColor = r19;
            r10[1] = r18;
            r18 = r12.surface;
            r0 = 6;
            r6[r0] = r18;
            r0 = 7;
            r6[r0] = r10;
            r16 = r10;
          case 400:
            r18 = r6[8];
            r10 = r12.text;
            if (!(r18 === r10)) { block = 461; continue; }
            r18 = r6[9];
            r10 = r12.textMuted;
            if (!(r18 === r10)) { block = 461; continue; }
            r18 = r6[10];
            r10 = r12.textSecondary;
            if (!(r18 === r10)) { block = 461; continue; }
            r10 = r6[11];
            if (!(r10 === r17)) { block = 461; continue; }
            r10 = r6[12];
            if (!(r10 === r7)) { block = 461; continue; }
            r10 = r6[13];
            block = 542; continue;
          case 461:
            r19 = r17.questions;
            r18 = r19.map;
            r5 = make28209(r5);
            r5 = Reflect.apply(r18, r19, [r5]);
            r18 = r12.text;
            r0 = 8;
            r6[r0] = r18;
            r18 = r12.textMuted;
            r0 = 9;
            r6[r0] = r18;
            r18 = r12.textSecondary;
            r0 = 10;
            r6[r0] = r18;
            r0 = 11;
            r6[r0] = r17;
            r0 = 12;
            r6[r0] = r7;
            r0 = 13;
            r6[r0] = r5;
            r10 = r5;
          case 542:
            r5 = r6[14];
            if (!(r5 === r16)) { block = 564; continue; }
            r5 = r6[15];
            if (!(r5 === r10)) { block = 564; continue; }
            r7 = r6[16];
            block = 630; continue;
          case 564:
            r5 = r13[5];
            r18 = r5.jsx;
            r5 = r13[3];
            r17 = r5.View;
            r5 = {style: null, accessibilityRole: "text", children: null};
            r5.style = r16;
            r5.children = r10;
            r5 = Reflect.apply(r18, r1, [r17, r5]);
            r0 = 14;
            r6[r0] = r16;
            r0 = 15;
            r6[r0] = r10;
            r0 = 16;
            r6[r0] = r5;
            r7 = r5;
          case 630:
            r10 = r6[17];
            r5 = r12.textMuted;
            if (!(r10 === r5)) { block = 649; continue; }
            r16 = r6[18];
            block = 708; continue;
          case 649:
            r5 = r13[6];
            r10 = r5.time;
            r5 = [];
            r5[0] = r10;
            r10 = {color: null};
            r17 = r12.textMuted;
            r10.color = r17;
            r5[1] = r10;
            r10 = r12.textMuted;
            r0 = 17;
            r6[r0] = r10;
            r0 = 18;
            r6[r0] = r5;
            r16 = r5;
          case 708:
            r10 = r6[19];
            r5 = r8.time;
            if (!(r10 === r5)) { block = 736; continue; }
            r5 = r6[20];
            if (!(r5 === r15)) { block = 736; continue; }
            r10 = r6[21];
            block = 793; continue;
          case 736:
            r5 = r4[10];
            r5 = Reflect.apply(r14, r1, [r5]);
            r17 = r5.formatMessageClock;
            r5 = r8.time;
            r5 = Reflect.apply(r17, r1, [r5, r15]);
            r8 = r8.time;
            r0 = 19;
            r6[r0] = r8;
            r0 = 20;
            r6[r0] = r15;
            r0 = 21;
            r6[r0] = r5;
            r10 = r5;
          case 793:
            r5 = r6[22];
            if (!(r5 === r16)) { block = 815; continue; }
            r5 = r6[23];
            if (!(r5 === r10)) { block = 815; continue; }
            r5 = r6[24];
            block = 877; continue;
          case 815:
            r8 = r13[5];
            r18 = r8.jsx;
            r8 = r13[4];
            r17 = r8.default;
            r8 = {style: null, children: null};
            r8.style = r16;
            r8.children = r10;
            r8 = Reflect.apply(r18, r1, [r17, r8]);
            r0 = 22;
            r6[r0] = r16;
            r0 = 23;
            r6[r0] = r10;
            r0 = 24;
            r6[r0] = r8;
            r5 = r8;
          case 877:
            r8 = r6[25];
            if (!(r8 === r15)) { block = 891; continue; }
            r8 = r6[26];
            block = 917; continue;
          case 891:
            r10 = "chat.bubble.copyAnswer";
            r10 = Reflect.apply(r15, r1, [r10]);
            r0 = 25;
            r6[r0] = r15;
            r0 = 26;
            r6[r0] = r10;
            r8 = r10;
          case 917:
            r15 = r6[27];
            r10 = r12.textSecondary;
            if (!(r15 === r10)) { block = 944; continue; }
            r10 = r6[28];
            if (!(r10 === r9)) { block = 944; continue; }
            r10 = r6[29];
            block = 1058; continue;
          case 944:
            r15 = r13[5];
            r16 = r15.jsx;
            r4 = r4[11];
            r14 = Reflect.apply(r14, r1, [r4]);
            if (r9) { block = 998; continue; }
            r15 = r14.IconCopyOutline16;
            r4 = {size: 15, color: null};
            r17 = r12.textSecondary;
            r4.color = r17;
            r4 = Reflect.apply(r16, r1, [r15, r4]);
            block = 1029; continue;
          case 998:
            r15 = r14.IconCheckOutline16;
            r14 = {size: 15, color: null};
            r17 = r12.textSecondary;
            r14.color = r17;
            r4 = Reflect.apply(r16, r1, [r15, r14]);
          case 1029:
            r12 = r12.textSecondary;
            r0 = 27;
            r6[r0] = r12;
            r0 = 28;
            r6[r0] = r9;
            r0 = 29;
            r6[r0] = r4;
            r10 = r4;
          case 1058:
            r4 = r6[30];
            if (!(r4 === r11)) { block = 1088; continue; }
            r4 = r6[31];
            if (!(r4 === r10)) { block = 1088; continue; }
            r4 = r6[32];
            if (!(r4 === r8)) { block = 1088; continue; }
            r9 = r6[33];
            block = 1179; continue;
          case 1088:
            r4 = r13[5];
            r14 = r4.jsx;
            r4 = r13[3];
            r12 = r4.TouchableOpacity;
            r4 = {style: null, hitSlop: 8, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
            r15 = r13[6];
            r15 = r15.action;
            r4.style = r15;
            r4.accessibilityLabel = r8;
            r4.onPress = r11;
            r4.children = r10;
            r4 = Reflect.apply(r14, r1, [r12, r4]);
            r0 = 30;
            r6[r0] = r11;
            r0 = 31;
            r6[r0] = r10;
            r0 = 32;
            r6[r0] = r8;
            r0 = 33;
            r6[r0] = r4;
            r9 = r4;
          case 1179:
            r4 = r6[34];
            if (!(r4 === r9)) { block = 1201; continue; }
            r4 = r6[35];
            if (!(r4 === r5)) { block = 1201; continue; }
            r8 = r6[36];
            block = 1285; continue;
          case 1201:
            r4 = r13[5];
            r11 = r4.jsxs;
            r4 = r13[3];
            r10 = r4.View;
            r4 = {style: null, children: null};
            r12 = r13[6];
            r12 = r12.actions;
            r4.style = r12;
            r12 = [];
            r12[0] = r5;
            r12[1] = r9;
            r4.children = r12;
            r4 = Reflect.apply(r11, r1, [r10, r4]);
            r0 = 34;
            r6[r0] = r9;
            r0 = 35;
            r6[r0] = r5;
            r0 = 36;
            r6[r0] = r4;
            r8 = r4;
          case 1285:
            r4 = r6[37];
            if (!(r4 === r8)) { block = 1307; continue; }
            r4 = r6[38];
            if (!(r4 === r7)) { block = 1307; continue; }
            r4 = r6[39];
            block = 1426; continue;
          case 1307:
            r12 = r13[5];
            r10 = r12.jsx;
            r11 = r13[3];
            r9 = r11.View;
            r5 = {style: null, children: null};
            r14 = r13[6];
            r13 = r14.row;
            r5.style = r13;
            r13 = r12.jsxs;
            r12 = r11.View;
            r11 = {style: null, children: null};
            r14 = r14.stack;
            r11.style = r14;
            r14 = [];
            r14[0] = r7;
            r14[1] = r8;
            r11.children = r14;
            r11 = Reflect.apply(r13, r1, [r12, r11]);
            r5.children = r11;
            r5 = Reflect.apply(r10, r1, [r9, r5]);
            r0 = 37;
            r6[r0] = r8;
            r0 = 38;
            r6[r0] = r7;
            r0 = 39;
            r6[r0] = r5;
            r4 = r5;
          case 1426:
            return r4;
          case 1428:
            r1 = null;
            return r1;
        }
      }
    }, env);
  }

  // F28206
  function make28206(env) {
    return H.capture(function fn28206(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id === value;
    }, env);
  }

  // F28207
  function make28207(env) {
    return H.capture(function fn28207(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            r4 = r5.header;
            if (!r4) { block = 28; continue; }
            r6 = r5.header;
            r4 = r5.question;
            if (!(r6 === r4)) { block = 36; continue; }
          case 28:
            r8 = r5.question;
            block = 78; continue;
          case 36:
            r10 = r5.header;
            r9 = r5.question;
            r4 = globalThis;
            r4 = H.globalValue("HermesInternal");
            r7 = r4.concat;
            r6 = " — ";
            r4 = "";
            r8 = Reflect.apply(r7, r4, [r10, r6, r9]);
          case 78:
            r4 = env;
            r6 = r4[0];
            r7 = r5.id;
            r5 = H.scope(null);
            r5[0] = r7;
            r7 = r6.answers;
            r6 = r7.find;
            r5 = make28206(r5);
            r7 = Reflect.apply(r6, r7, [r5]);
            r2 = null;
            r3 = r7 == r2;
            r6 = void 0;
            if (r3) { block = 156; continue; }
            r10 = r7.custom;
            r3 = r10 == r2;
            r6 = void 0;
            if (r3) { block = 156; continue; }
            r9 = r10.trim;
            r6 = Reflect.apply(r9, r10, []);
          case 156:
            if (!(r6 == r2)) { block = 164; continue; }
            r6 = "";
          case 164:
            r3 = r7 == r2;
            r5 = void 0;
            if (r3) { block = 178; continue; }
            r5 = r7.selected;
          case 178:
            if (!(r5 == r2)) { block = 186; continue; }
            r5 = [];
          case 186:
            r9 = [];
            r1 = 0;
            r13 = r9;
            r12 = r5;
            r11 = 0;
            r0 = H.append(r13, r12, r11);
            r7 = "";
            if (r6 === r7) { block = 222; continue; }
            r5 = [];
            r5[0] = r6;
            block = 226; continue;
          case 222:
            r5 = [];
          case 226:
            r13 = r9;
            r12 = r5;
            r11 = r0;
            r0 = H.append(r13, r12, r11);
            r5 = r9.length;
            if (r5 === r1) { block = 264; continue; }
            r6 = r9.join;
            r5 = ", ";
            r6 = Reflect.apply(r6, r9, [r5]);
            block = 268; continue;
          case 264:
            r6 = r4[1];
          case 268:
            r4 = globalThis;
            r4 = H.globalValue("HermesInternal");
            r5 = r4.concat;
            r4 = "\n";
            r4 = Reflect.apply(r5, r7, [r8, r4, r6]);
            return r4;
        }
      }
    }, env);
  }

  // F28208 · t2
  function make28208(env) {
    return H.capture(function t2() {
      const get_p = env.p;
      const value = get_p[3];
      const get_Clipboard = value.Clipboard;
      const get_setString = get_Clipboard.setString;
      const value2 = env[0];
      const value3 = env[4];
      const scope = H.scope(get_p);
      scope[0] = value2;
      scope[1] = value3;
      const get_questions = value2.questions;
      const get_map = get_questions.map;
      const value4 = make28207(scope);
      const value5 = Reflect.apply(get_map, get_questions, [value4]);
      const get_join = value5.join;
      const value6 = Reflect.apply(get_join, value5, ["\n\n"]);
      Reflect.apply(get_setString, get_Clipboard, [value6]);
      const value7 = env[3];
      value7(true);
      const value8 = get_p[0];
      const value9 = get_p[1];
      const value10 = value9[9];
      const value11 = value8(value10);
      const get_showToast = value11.showToast;
      const value12 = {text: null};
      const value13 = env[2];
      const value14 = value13("common.copied");
      value12.text = value14;
      get_showToast(value12);
      const global_setTimeout = H.globalValue("setTimeout");
      const value15 = make34677(env);
      global_setTimeout(value15, 1500);
      return void 0;
    }, env);
  }

  // F28209
  function make28209(env) {
    return H.capture(function fn28209(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      r13 = env;
      r4 = arg1;
      r6 = r13[0];
      r7 = r4.id;
      r5 = H.scope(null);
      r5[0] = r7;
      r7 = r6.answers;
      r6 = r7.find;
      r5 = make28206(r5);
      r7 = Reflect.apply(r6, r7, [r5]);
      r9 = null;
      r3 = r7 == r9;
      r2 = void 0;
      r6 = void 0;
      if (!(r3)) {
        r8 = r7.custom;
        r3 = r8 == r9;
        r6 = void 0;
        if (!(r3)) {
          r5 = r8.trim;
          r6 = Reflect.apply(r5, r8, []);
        }
      }
      if (!(!(r6 == r9))) {
        r6 = "";
      }
      r3 = r7 == r9;
      r5 = void 0;
      if (!(r3)) {
        r5 = r7.selected;
      }
      if (!(!(r5 == r9))) {
        r5 = [];
      }
      r15 = [];
      r1 = 0;
      r23 = r15;
      r22 = r5;
      r21 = 0;
      r0 = H.append(r23, r22, r21);
      r5 = "";
      if (!(r6 === r5)) {
        r5 = [];
        r5[0] = r6;
      } else {
        r5 = [];
      }
      r23 = r15;
      r22 = r5;
      r21 = r0;
      r0 = H.append(r23, r22, r21);
      r5 = globalThis;
      r6 = H.globalValue("Boolean");
      r5 = r4.header;
      r8 = Reflect.apply(r6, r2, [r5]);
      if (r8) {
        r6 = r4.header;
        r5 = r4.question;
        r8 = r6 !== r5;
      }
      r5 = arg2;
      r12 = env.p;
      r10 = r12[5];
      r7 = r10.jsxs;
      r6 = r12[3];
      r6 = r6.View;
      r3 = r5 > r1;
      r11 = void 0;
      if (r3) {
        r5 = r12[6];
        r11 = r5.itemGap;
      }
      r5 = {style: null, children: null};
      r5.style = r11;
      r9 = null;
      if (r8) {
        r14 = r10.jsx;
        r8 = r12[4];
        r11 = r8.default;
        r8 = {style: null, children: null};
        r16 = r12[6];
        r17 = r16.header;
        r16 = [];
        r16[0] = r17;
        r17 = {color: null};
        r18 = r13[1];
        r18 = r18.textMuted;
        r17.color = r18;
        r16[1] = r17;
        r8.style = r16;
        r16 = r4.header;
        r8.children = r16;
        r9 = Reflect.apply(r14, r2, [r11, r8]);
      }
      r8 = [];
      r8[0] = r9;
      r17 = r10.jsx;
      r9 = r12[4];
      r14 = r9.default;
      r11 = {style: null, children: null};
      r12 = r12[6];
      r16 = r12.question;
      r18 = [];
      r18[0] = r16;
      r19 = {color: null};
      r16 = r13[1];
      r20 = r16.textSecondary;
      r19.color = r20;
      r18[1] = r19;
      r11.style = r18;
      r18 = r4.question;
      r11.children = r18;
      r11 = Reflect.apply(r17, r2, [r14, r11]);
      r8[1] = r11;
      r11 = r10.jsx;
      r10 = r9.default;
      r9 = {style: null, children: null};
      r14 = r12.answer;
      r12 = [];
      r12[0] = r14;
      r14 = {color: null};
      r16 = r16.text;
      r14.color = r16;
      r12[1] = r14;
      r9.style = r12;
      r12 = r15.length;
      if (!(r12 === r1)) {
        r14 = r15.join;
        r12 = ", ";
        r12 = Reflect.apply(r14, r15, [r12]);
      } else {
        r12 = r13[4];
      }
      r9.children = r12;
      r9 = Reflect.apply(r11, r2, [r10, r9]);
      r8[2] = r9;
      r5.children = r8;
      r4 = r4.id;
      r4 = Reflect.apply(r7, r2, [r6, r5, r4]);
      return r4;
    }, env);
  }

  // F34677
  function make34677(env) {
    return H.capture(function fn34677() {
      const value = env[3];
      return value(false);
    }, env);
  }

  return make2643(void 0);
};
