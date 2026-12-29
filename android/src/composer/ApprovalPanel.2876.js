// Metro 2876 · ApprovalPanel
module.exports = function(H) {
  // F2877
  function make2877(env) {
    return H.capture(function module2876(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make18618(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value7;
      const value8 = dependencies[3];
      const imported5 = metroRequire(value8);
      const get_default3 = imported5.default;
      const value9 = dependencies[4];
      const imported6 = metroRequire(value9);
      const value10 = Reflect.apply(get_default3, imported5, [imported6]);
      scope[4] = value10;
      const value11 = dependencies[5];
      const imported7 = metroRequire(value11);
      scope[5] = imported7;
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
      scope[9] = 336;
      scope[10] = 520;
      scope[11] = 120;
      scope[12] = 240;
      scope[13] = 100;
      const value19 = dependencies[9];
      const imported13 = metroRequire(value19);
      const get_codeFontFamily = imported13.codeFontFamily;
      const value20 = get_codeFontFamily("android");
      const get_StyleSheet = imported7.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value21 = {card: null, strip: null, stripText: null, body: null, bodyContent: null, headline: null, fact: null, command: null, actionRow: null, reasonRow: null, reasonIcon: null, reasonInput: null, error: null, button: null, rejectButton: null, allowButton: null, buttonText: null, disabled: null};
      const value22 = {marginHorizontal: 12, marginVertical: 6, borderRadius: 20, borderCurve: "continuous", borderWidth: 1, overflow: "hidden", flexDirection: "column"};
      value21.card = value22;
      const value23 = {flexDirection: "row", alignItems: "center", gap: 8, paddingHorizontal: 16, paddingVertical: 10};
      value21.strip = value23;
      const value24 = {fontSize: 13, lineHeight: 18};
      value21.stripText = value24;
      const value25 = {maxHeight: 336};
      value21.body = value25;
      const value26 = {paddingTop: 12, paddingHorizontal: 16, gap: 6};
      value21.bodyContent = value26;
      const value27 = {fontSize: 15, lineHeight: 24, fontWeight: "500"};
      value21.headline = value27;
      const value28 = {fontSize: 13, lineHeight: 20};
      value21.fact = value28;
      const value29 = {fontSize: 13, lineHeight: 20, fontFamily: null};
      value29.fontFamily = value20;
      value21.command = value29;
      const value30 = {flexDirection: "row", justifyContent: "flex-end", gap: 8, paddingHorizontal: 16, paddingVertical: 14};
      value21.actionRow = value30;
      const value31 = {flexDirection: "row", alignItems: "flex-start", gap: 8, minHeight: 40, paddingTop: 8, paddingBottom: 8, paddingLeft: 8, paddingRight: 12, marginHorizontal: 16, marginTop: 10, borderRadius: 12, borderCurve: "continuous", borderWidth: 1};
      value21.reasonRow = value31;
      const value32 = {width: 20, height: 20, marginTop: 2, alignItems: "center", justifyContent: "center"};
      value21.reasonIcon = value32;
      const value33 = {flex: 1, minWidth: 0, fontSize: 14, lineHeight: 24, paddingTop: 0, paddingBottom: 0, textAlignVertical: "top"};
      value21.reasonInput = value33;
      const value34 = {fontSize: 12, lineHeight: 18, paddingHorizontal: 16, paddingTop: 10};
      value21.error = value34;
      const value35 = {flexShrink: 1, minWidth: 0, height: 36, borderRadius: 12, borderCurve: "continuous", paddingHorizontal: 14, alignItems: "center", justifyContent: "center"};
      value21.button = value35;
      const value36 = {borderWidth: 1};
      value21.rejectButton = value36;
      const value37 = {};
      value21.allowButton = value37;
      const value38 = {fontSize: 14, lineHeight: 22, fontWeight: "500", maxWidth: "100%"};
      value21.buttonText = value38;
      const value39 = {opacity: 0.4};
      value21.disabled = value39;
      const value40 = Reflect.apply(get_create, get_StyleSheet, [value21]);
      scope[14] = value40;
      return void 0;
    }, env);
  }

  // F18618 · ApprovalPanel
  function make18618(env) {
    return H.capture(function ApprovalPanel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, step;
      r28 = env;
      r21 = H.scope(env);
      r7 = arg1;
      r38 = r7.request;
      r7 = r7.onAnswer;
      r21[0] = r7;
      r2 = void 0;
      r21[1] = r2;
      r21[2] = r2;
      r21[3] = r2;
      r21[4] = r2;
      r21[5] = r2;
      r21[6] = r2;
      r21[7] = r2;
      r21[8] = r2;
      r21[9] = r2;
      r21[10] = r2;
      r21[11] = r2;
      r21[12] = r2;
      r21[13] = r2;
      r21[14] = r2;
      r23 = r28[0];
      r22 = r28[1];
      r7 = r22[11];
      r7 = Reflect.apply(r23, r2, [r7]);
      r7 = r7.useTheme;
      r7 = Reflect.apply(r7, r2, []);
      r29 = r7.colors;
      r21[1] = r29;
      r7 = r22[12];
      r7 = Reflect.apply(r23, r2, [r7]);
      r7 = r7.useT;
      r25 = Reflect.apply(r7, r2, []);
      r21[2] = r25;
      r8 = H.scope(env);
      r8[0] = r2;
      r8[1] = r2;
      r8[2] = r2;
      r8[3] = r2;
      r19 = r28[5];
      r7 = r19.useWindowDimensions;
      r7 = Reflect.apply(r7, r2, []);
      r11 = r7.height;
      r8[0] = r11;
      r7 = r28[4];
      r9 = r7.useState;
      r0 = 0;
      r9 = Reflect.apply(r9, r2, [r0]);
      r13 = r9;
      r10 = H.begin(r13);
      r9 = r13;
      step = H.next(r10); if (step) { r12 = step.value; } else { r10 = r12 = void 0; };
      r9 = r10;
      r4 = r9 === r2;
      r9 = void 0;
      if (!(r4)) {
        r9 = r12;
      }
      r8[1] = r9;
      r12 = void 0;
      if (!(r4)) {
        step = H.next(r10); if (step) { r13 = step.value; } else { r10 = r13 = void 0; };
        r14 = r10;
        r5 = r14 === r2;
        r12 = void 0;
        r4 = r5;
        if (!(r5)) {
          r12 = r13;
          r4 = r5;
        }
      }
      r8[2] = r12;
      if (!(r4)) {
        H.close(r10, false);
      }
      r13 = r7.useEffect;
      r12 = [];
      r10 = make29420(r8);
      r10 = Reflect.apply(r13, r2, [r10, r12]);
      r10 = r7.useRef;
      r12 = Reflect.apply(r10, r2, [r11]);
      r8[3] = r12;
      r13 = r7.useEffect;
      r10 = [];
      r10[0] = r9;
      r10[1] = r11;
      r8 = make29421(r8);
      r8 = Reflect.apply(r13, r2, [r8, r10]);
      r8 = globalThis;
      r14 = H.globalValue("Math");
      r13 = r14.min;
      r5 = r28[10];
      r15 = H.globalValue("Math");
      r10 = r15.round;
      r1 = 0.6;
      r1 = r11 * r1;
      r10 = Reflect.apply(r10, r15, [r1]);
      r10 = Reflect.apply(r13, r14, [r5, r10]);
      if (!(r9 <= r0)) {
        r12 = r12.current;
        r4 = r28[13];
        r0 = r12 - r4;
        r14 = r11;
        if (!(r14 < r0)) {
          r14 = r11 - r9;
        }
        r12 = H.globalValue("Math");
        r11 = r12.max;
        r4 = r28[12];
        r13 = H.globalValue("Math");
        r9 = r13.min;
        r3 = r28[11];
        r0 = r14 - r3;
        r9 = Reflect.apply(r9, r13, [r5, r0]);
        r12 = Reflect.apply(r11, r12, [r4, r9]);
        r11 = H.globalValue("Math");
        r9 = r11.min;
        r4 = r28[9];
        r24 = Reflect.apply(r9, r11, [r4, r12]);
      } else {
        r9 = H.globalValue("Math");
        r8 = r9.min;
        r4 = r28[9];
        r24 = Reflect.apply(r8, r9, [r4, r10]);
      }
      r8 = r7.useState;
      r4 = false;
      r9 = Reflect.apply(r8, r2, [r4]);
      r10 = r9;
      r8 = H.begin(r10);
      r9 = r10;
      step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
      r11 = r8;
      r5 = r11 === r2;
      r34 = void 0;
      if (!(r5)) {
        r34 = r9;
      }
      r21[3] = r34;
      r9 = void 0;
      if (!(r5)) {
        step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
        r11 = r8;
        r3 = r11 === r2;
        r9 = void 0;
        r5 = r3;
        if (!(r3)) {
          r9 = r10;
          r5 = r3;
        }
      }
      r21[4] = r9;
      if (!(r5)) {
        H.close(r8, false);
      }
      r8 = r7.useState;
      r5 = null;
      r9 = Reflect.apply(r8, r2, [r5]);
      r10 = r9;
      r8 = H.begin(r10);
      r9 = r10;
      step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
      r11 = r8;
      r3 = r11 === r2;
      r32 = void 0;
      if (!(r3)) {
        r32 = r9;
      }
      r21[5] = r32;
      r9 = void 0;
      if (!(r3)) {
        step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
        r11 = r8;
        r6 = r11 === r2;
        r9 = void 0;
        r3 = r6;
        if (!(r6)) {
          r9 = r10;
          r3 = r6;
        }
      }
      r21[6] = r9;
      if (!(r3)) {
        H.close(r8, false);
      }
      r27 = r34;
      if (!(r27)) {
        r27 = r32 !== r5;
      }
      r21[7] = r27;
      r8 = r7.useState;
      r9 = "";
      r10 = Reflect.apply(r8, r2, [r9]);
      r11 = r10;
      r8 = H.begin(r11);
      r10 = r11;
      step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
      r12 = r8;
      r3 = r12 === r2;
      r16 = void 0;
      if (!(r3)) {
        r16 = r10;
      }
      r10 = void 0;
      if (!(r3)) {
        step = H.next(r8); if (step) { r11 = step.value; } else { r8 = r11 = void 0; };
        r12 = r8;
        r6 = r12 === r2;
        r10 = void 0;
        r3 = r6;
        if (!(r6)) {
          r10 = r11;
          r3 = r6;
        }
      }
      r21[8] = r10;
      if (!(r3)) {
        H.close(r8, false);
      }
      r8 = r7.useState;
      r10 = Reflect.apply(r8, r2, [r9]);
      r9 = r10;
      r8 = H.begin(r9);
      r10 = r9;
      step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
      r11 = r8;
      r3 = r11 === r2;
      r33 = void 0;
      if (!(r3)) {
        r33 = r10;
      }
      r21[9] = r33;
      r31 = void 0;
      if (!(r3)) {
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r10 = r8;
        r6 = r10 === r2;
        r31 = void 0;
        r3 = r6;
        if (!(r6)) {
          r31 = r9;
          r3 = r6;
        }
      }
      r21[10] = r31;
      if (!(r3)) {
        H.close(r8, false);
      }
      r8 = r7.useState;
      r9 = Reflect.apply(r8, r2, [r4]);
      r10 = r9;
      r8 = H.begin(r10);
      r9 = r10;
      step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
      r11 = r8;
      r3 = r11 === r2;
      r14 = void 0;
      if (!(r3)) {
        r14 = r9;
      }
      r21[11] = r14;
      r9 = void 0;
      if (!(r3)) {
        step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
        r11 = r8;
        r6 = r11 === r2;
        r9 = void 0;
        r3 = r6;
        if (!(r6)) {
          r9 = r10;
          r3 = r6;
        }
      }
      r21[12] = r9;
      if (!(r3)) {
        H.close(r8, false);
      }
      r8 = r7.useRef;
      r8 = Reflect.apply(r8, r2, [r4]);
      r21[13] = r8;
      r9 = r7.useEffect;
      r7 = r38.rpcId;
      r8 = [];
      r8[0] = r7;
      r7 = make29422(r21);
      r7 = Reflect.apply(r9, r2, [r7, r8]);
      r7 = H.scope(r21);
      r7[0] = r2;
      r8 = r28[2];
      r9 = r8.default;
      r8 = make35285(r7);
      r8 = Reflect.apply(r9, r2, [r8]);
      r7[0] = r8;
      r7 = make35286(r7);
      r21[14] = r7;
      r36 = r38.reason;
      if (!(r36)) {
        r7 = r38.toolName;
        if (!(r7)) {
          r8 = "chat.approval.unknownTool";
          r7 = Reflect.apply(r25, r2, [r8]);
        }
        r8 = {tool: null};
        r8.tool = r7;
        r7 = "chat.approval.escalate";
        r36 = Reflect.apply(r25, r2, [r7, r8]);
      }
      r20 = r28[8];
      r9 = r20.jsxs;
      r8 = r19.View;
      r7 = {style: null, accessibilityLiveRegion: "polite", children: null};
      r26 = r28[14];
      r11 = r26.card;
      r10 = [];
      r10[0] = r11;
      r11 = {backgroundColor: null, borderColor: null};
      r12 = r29.inputBg;
      r11.backgroundColor = r12;
      r12 = r29.warn;
      r11.borderColor = r12;
      r10[1] = r11;
      r7.style = r10;
      r12 = r20.jsxs;
      r11 = r19.View;
      r10 = {style: null, children: null};
      r15 = r26.strip;
      r13 = [];
      r13[0] = r15;
      r15 = {backgroundColor: null};
      r17 = r29.surface;
      r15.backgroundColor = r17;
      r13[1] = r15;
      r10.style = r13;
      r17 = r20.jsx;
      r13 = r22[15];
      r13 = Reflect.apply(r23, r2, [r13]);
      r15 = r13.IconStatusDot8;
      if (!(r34)) {
        r18 = r29.warn;
      } else {
        r18 = r29.textMuted;
      }
      r13 = {size: 8, color: null};
      r13.color = r18;
      r15 = Reflect.apply(r17, r2, [r15, r13]);
      r13 = [];
      r13[0] = r15;
      r30 = r20.jsx;
      r18 = r28[7];
      r17 = r18.default;
      r15 = {style: null, children: null};
      r37 = r26.stripText;
      r35 = [];
      r35[0] = r37;
      r37 = {color: null};
      r39 = r29.warn;
      r37.color = r39;
      r35[1] = r37;
      r15.style = r35;
      if (!(r34)) {
        r34 = "chat.approval.waiting";
        r34 = Reflect.apply(r25, r2, [r34]);
      } else {
        r35 = "chat.approval.answered";
        r34 = Reflect.apply(r25, r2, [r35]);
      }
      r15.children = r34;
      r15 = Reflect.apply(r30, r2, [r17, r15]);
      r13[1] = r15;
      r10.children = r13;
      r11 = Reflect.apply(r12, r2, [r11, r10]);
      r10 = [];
      r10[0] = r11;
      r13 = r20.jsx;
      r12 = r19.ScrollView;
      r11 = {style: null, nestedScrollEnabled: true, showsVerticalScrollIndicator: false, children: null};
      r17 = r26.body;
      r15 = [];
      r15[0] = r17;
      r17 = {maxHeight: null};
      r17.maxHeight = r24;
      r15[1] = r17;
      r11.style = r15;
      r24 = r20.jsxs;
      r17 = r19.View;
      r15 = {style: null, children: null};
      r30 = r26.bodyContent;
      r15.style = r30;
      r35 = r20.jsx;
      r34 = r18.default;
      r30 = {style: null, children: null};
      r39 = r26.headline;
      r37 = [];
      r37[0] = r39;
      r39 = {color: null};
      r40 = r29.text;
      r39.color = r40;
      r37[1] = r39;
      r30.style = r37;
      r30.children = r36;
      r34 = Reflect.apply(r35, r2, [r34, r30]);
      r30 = [];
      r30[0] = r34;
      r35 = r38.fact;
      r34 = null;
      if (r35) {
        r37 = r20.jsx;
        r36 = r18.default;
        r35 = r26.fact;
        r39 = [];
        r39[0] = r35;
        r35 = r38.factHighlight;
        if (!(r35)) {
          r41 = r29.textMuted;
        } else {
          r41 = r29.warn;
        }
        r35 = {style: null, children: null};
        r40 = {color: null};
        r40.color = r41;
        r39[1] = r40;
        r35.style = r39;
        r39 = r38.fact;
        r35.children = r39;
        r34 = Reflect.apply(r37, r2, [r36, r35]);
      }
      r30[1] = r34;
      r35 = r38.command;
      r34 = null;
      if (r35) {
        r37 = r20.jsx;
        r36 = r18.default;
        r35 = {style: null, selectable: true, children: null};
        r40 = r26.command;
        r39 = [];
        r39[0] = r40;
        r40 = {color: null};
        r41 = r29.textMuted;
        r40.color = r41;
        r39[1] = r40;
        r35.style = r39;
        r38 = r38.command;
        r35.children = r38;
        r34 = Reflect.apply(r37, r2, [r36, r35]);
      }
      r30[2] = r34;
      r15.children = r30;
      r15 = Reflect.apply(r24, r2, [r17, r15]);
      r11.children = r15;
      r11 = Reflect.apply(r13, r2, [r12, r11]);
      r10[1] = r11;
      r11 = null;
      if (r16) {
        r15 = r20.jsx;
        r13 = r18.default;
        r12 = {style: null, children: null};
        r24 = r26.error;
        r17 = [];
        r17[0] = r24;
        r24 = {color: null};
        r30 = r29.error;
        r24.color = r30;
        r17[1] = r24;
        r12.style = r17;
        r12.children = r16;
        r11 = Reflect.apply(r15, r2, [r13, r12]);
      }
      r10[2] = r11;
      r11 = null;
      if (r14) {
        r15 = r20.jsxs;
        r13 = r19.View;
        r12 = {style: null, children: null};
        r17 = r26.reasonRow;
        r16 = [];
        r16[0] = r17;
        r17 = {backgroundColor: null, borderColor: null};
        r24 = r29.surface;
        r17.backgroundColor = r24;
        r24 = r29.menuBorder;
        r17.borderColor = r24;
        r16[1] = r17;
        r12.style = r16;
        r24 = r20.jsx;
        r17 = r19.View;
        r16 = {style: null, children: null};
        r30 = r26.reasonIcon;
        r16.style = r30;
        r35 = r20.jsx;
        r30 = r22[15];
        r30 = Reflect.apply(r23, r2, [r30]);
        r34 = r30.IconEditOutline16;
        r30 = {size: 12, color: null};
        r36 = r29.textMuted;
        r30.color = r36;
        r30 = Reflect.apply(r35, r2, [r34, r30]);
        r16.children = r30;
        r17 = Reflect.apply(r24, r2, [r17, r16]);
        r16 = [];
        r16[0] = r17;
        r30 = r20.jsx;
        r17 = r28[6];
        r24 = r17.default;
        r17 = {style: null, value: null, onChangeText: null, placeholder: null, placeholderTextColor: null, editable: null, multiline: true};
        r35 = r26.reasonInput;
        r34 = [];
        r34[0] = r35;
        r35 = {color: null};
        r36 = r29.text;
        r35.color = r36;
        r34[1] = r35;
        r17.style = r34;
        r17.value = r33;
        r17.onChangeText = r31;
        r31 = "chat.approval.reasonPlaceholder";
        r31 = Reflect.apply(r25, r2, [r31]);
        r17.placeholder = r31;
        r31 = r29.placeholder;
        r17.placeholderTextColor = r31;
        r5 = !r27;
        r17.editable = r5;
        r17 = Reflect.apply(r30, r2, [r24, r17]);
        r16[1] = r17;
        r12.children = r16;
        r11 = Reflect.apply(r15, r2, [r13, r12]);
      }
      r10[3] = r11;
      r13 = r20.jsxs;
      r12 = r19.View;
      r11 = {style: null, children: null};
      r15 = r26.actionRow;
      r11.style = r15;
      r17 = r20.jsx;
      r15 = r28[3];
      r16 = r15.default;
      r30 = "tick";
      if (r14) {
        r30 = false;
      }
      r24 = make29423(r21);
      r14 = {haptic: null, disabled: null, accessibilityRole: "button", accessibilityLabel: null, accessibilityState: null, onPressIn: null, onPress: null, style: null, children: null};
      r14.haptic = r30;
      r14.disabled = r27;
      r30 = "chat.approval.deny";
      r30 = Reflect.apply(r25, r2, [r30]);
      r14.accessibilityLabel = r30;
      r30 = {disabled: null, busy: null};
      r30.disabled = r27;
      r31 = "rejected";
      r4 = r32 === r31;
      r30.busy = r4;
      r14.accessibilityState = r30;
      r30 = make29424(r28);
      r14.onPressIn = r30;
      r14.onPress = r24;
      r24 = make29425(r21);
      r14.style = r24;
      r24 = make29426(r21);
      r14.children = r24;
      r16 = Reflect.apply(r17, r2, [r16, r14]);
      r14 = [];
      r14[0] = r16;
      r17 = r20.jsx;
      r16 = r15.default;
      r15 = {haptic: false, disabled: null, accessibilityRole: "button", accessibilityLabel: null, accessibilityState: null, onPressIn: null, onPress: null, style: null, children: null};
      r15.disabled = r27;
      r24 = "chat.approval.allowOnce";
      r30 = Reflect.apply(r25, r2, [r24]);
      r15.accessibilityLabel = r30;
      r30 = {disabled: null, busy: null};
      r30.disabled = r27;
      r31 = "allowed-once";
      r4 = r32 === r31;
      r30.busy = r4;
      r15.accessibilityState = r30;
      r28 = make29427(r28);
      r15.onPressIn = r28;
      r21 = make29428(r21);
      r15.onPress = r21;
      r28 = r26.button;
      r21 = [];
      r21[0] = r28;
      r28 = r26.allowButton;
      r21[1] = r28;
      r28 = {backgroundColor: null};
      r29 = r29.primary;
      r28.backgroundColor = r29;
      r21[2] = r28;
      if (r27) {
        r27 = r26.disabled;
      }
      r21[3] = r27;
      r15.style = r21;
      r21 = r20.jsx;
      if (!(r4)) {
        r20 = r18.default;
        r18 = {numberOfLines: 1, adjustsFontSizeToFit: true, minimumFontScale: 0.85, style: null, children: null};
        r27 = r26.buttonText;
        r26 = [];
        r26[0] = r27;
        r27 = {color: null};
        r28 = r22[16];
        r28 = Reflect.apply(r23, r2, [r28]);
        r28 = r28.ink;
        r28 = r28.onDark;
        r27.color = r28;
        r26[1] = r27;
        r18.style = r26;
        r24 = Reflect.apply(r25, r2, [r24]);
        r18.children = r24;
        r18 = Reflect.apply(r21, r2, [r20, r18]);
      } else {
        r20 = r19.ActivityIndicator;
        r19 = {size: "small", color: null};
        r22 = r22[16];
        r22 = Reflect.apply(r23, r2, [r22]);
        r22 = r22.ink;
        r22 = r22.onDark;
        r19.color = r22;
        r18 = Reflect.apply(r21, r2, [r20, r19]);
      }
      r15.children = r18;
      r15 = Reflect.apply(r17, r2, [r16, r15]);
      r14[1] = r15;
      r11.children = r14;
      r11 = Reflect.apply(r13, r2, [r12, r11]);
      r10[4] = r11;
      r7.children = r10;
      r7 = Reflect.apply(r9, r2, [r8, r7]);
      return r7;
    }, env);
  }

  // F29420
  function make29420(env) {
    return H.capture(function fn29420() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[5];
      const get_Keyboard = value.Keyboard;
      const get_addListener = get_Keyboard.addListener;
      const value2 = make35281(env);
      const value3 = Reflect.apply(get_addListener, get_Keyboard, ["keyboardDidShow", value2]);
      scope[0] = value3;
      const get_Keyboard2 = value.Keyboard;
      const get_addListener2 = get_Keyboard2.addListener;
      const value4 = make35282(env);
      const value5 = Reflect.apply(get_addListener2, get_Keyboard2, ["keyboardDidHide", value4]);
      scope[1] = value5;
      const value6 = get_p[0];
      const value7 = get_p[1];
      const value8 = value7[10];
      const value9 = value6(value8);
      const get_subscribeKeyboardDockSettled = value9.subscribeKeyboardDockSettled;
      const value10 = make35283(env);
      const value11 = get_subscribeKeyboardDockSettled(value10);
      scope[2] = value11;
      return make35284(scope);
    }, env);
  }

  // F29421
  function make29421(env) {
    return H.capture(function fn29421() {
      var r0, r1, r2, r3;
      r2 = env;
      r3 = r2[1];
      r0 = 0;
      if (!(!(r3 === r0))) {
        r3 = r2[3];
        r2 = r2[0];
        r3.current = r2;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F29422
  function make29422(env) {
    return H.capture(function fn29422() {
      const value = env[10];
      value("");
      const value2 = env[12];
      value2(false);
      const value3 = env[6];
      value3(null);
      const value4 = env[4];
      value4(false);
      const value5 = env[8];
      value5("");
      return void 0;
    }, env);
  }

  // F29423 · deny
  function make29423(env) {
    return H.capture(function deny() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r2 = r3[3];
      if (!(r2)) {
        r2 = r3[13];
        r2 = r2.current;
        if (!(r2)) {
          r2 = r3[11];
          if (!(r2)) {
            r2 = r3[12];
            r1 = true;
            r0 = void 0;
            r2 = Reflect.apply(r2, r0, [r1]);
            return r0;
          }
          r4 = r3[9];
          r2 = r4.trim;
          r2 = Reflect.apply(r2, r4, []);
          r4 = r3[14];
          r0 = void 0;
          r5 = "";
          r3 = void 0;
          if (!(r2 === r5)) {
            r3 = r2;
          }
          r2 = "rejected";
          r2 = Reflect.apply(r4, r0, [r2, r3]);
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29424 · onPressIn
  function make29424(env) {
    return H.capture(function onPressIn() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[13];
      const value4 = value(value3);
      const get_prepareHaptic = value4.prepareHaptic;
      return get_prepareHaptic("reject");
    }, env);
  }

  // F29425 · style
  function make29425(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4, r5, r6;
      r1 = env;
      r0 = arg1;
      r3 = r0.pressed;
      r0 = env.p;
      r2 = r0[14];
      r4 = r2.button;
      r0 = [];
      r0[0] = r4;
      r4 = r2.rejectButton;
      r0[1] = r4;
      r4 = {borderColor: null};
      r5 = r1[1];
      r6 = r5.border;
      r4.borderColor = r6;
      r0[2] = r4;
      if (r3) {
        r4 = {borderColor: null};
        r5 = r5.error;
        r4.borderColor = r5;
        r3 = r4;
      }
      r0[3] = r3;
      r1 = r1[7];
      if (r1) {
        r1 = r2.disabled;
      }
      r0[4] = r1;
      return r0;
    }, env);
  }

  // F29426 · children
  function make29426(env) {
    return H.capture(function children(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = env;
      r1 = arg1;
      r6 = r1.pressed;
      r2 = r5[5];
      r1 = "rejected";
      if (!(r2 === r1)) {
        r1 = env.p;
        r2 = r1[8];
        r3 = r2.jsx;
        r2 = r1[7];
        r2 = r2.default;
        r1 = r1[14];
        r1 = r1.buttonText;
        r4 = [];
        r4[0] = r1;
        r1 = r5[1];
        if (!(r6)) {
          r7 = r1.text;
        } else {
          r7 = r1.error;
        }
        r1 = {numberOfLines: 1, adjustsFontSizeToFit: true, minimumFontScale: 0.85, style: null, children: null};
        r6 = {color: null};
        r6.color = r7;
        r4[1] = r6;
        r1.style = r4;
        r6 = r5[2];
        r4 = "chat.approval.deny";
        r0 = void 0;
        r4 = Reflect.apply(r6, r0, [r4]);
        r1.children = r4;
        r1 = Reflect.apply(r3, r0, [r2, r1]);
      } else {
        r2 = env.p;
        r3 = r2[8];
        r4 = r3.jsx;
        r2 = r2[5];
        r3 = r2.ActivityIndicator;
        r2 = {size: "small", color: null};
        r5 = r5[1];
        r5 = r5.text;
        r2.color = r5;
        r0 = void 0;
        r1 = Reflect.apply(r4, r0, [r3, r2]);
      }
      return r1;
    }, env);
  }

  // F29427 · onPressIn
  function make29427(env) {
    return H.capture(function onPressIn() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[13];
      const value4 = value(value3);
      const get_prepareHaptic = value4.prepareHaptic;
      return get_prepareHaptic("approve");
    }, env);
  }

  // F29428 · onPress
  function make29428(env) {
    return H.capture(function onPress() {
      const value = env[14];
      value("allowed-once");
      return void 0;
    }, env);
  }

  // F35281
  function make35281(env) {
    return H.capture(function fn35281(arg1) {
      const value = env[2];
      const get_endCoordinates = arg1.endCoordinates;
      const get_height = get_endCoordinates.height;
      value(get_height);
      return void 0;
    }, env);
  }

  // F35282
  function make35282(env) {
    return H.capture(function fn35282() {
      const value = env[2];
      return value(0);
    }, env);
  }

  // F35283
  function make35283(env) {
    return H.capture(function fn35283(arg1) {
      const value = env[2];
      const get_height = arg1.height;
      return value(get_height);
    }, env);
  }

  // F35284
  function make35284(env) {
    return H.capture(function fn35284() {
      const value = env[0];
      const get_remove = value.remove;
      Reflect.apply(get_remove, value, []);
      const value2 = env[1];
      const get_remove2 = value2.remove;
      Reflect.apply(get_remove2, value2, []);
      const value3 = env[2];
      value3();
      return void 0;
    }, env);
  }

  // F35285
  function make35285(env) {
    return H.capture(function fn35285(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make37889(scope));
    }, env);
  }

  // F35286 · answer
  function make35286(env) {
    return H.capture(function answer(arg1, arg2) {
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

  // F37889 · ?anon_0_
  function make37889(env) {
    return H.capture(function fn37889(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34;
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
              if (r0 === r4) { block = 714; continue; }
              r0 = arg2;
              r3 = arg1;
              r20 = r2;
              r7 = 3;
              r5 = 1;
              r19 = 0;
              r18 = void 0;
              r17 = "reject";
              r16 = true;
              r15 = "";
              r14 = "approve";
              r13 = "rejected";
              r12 = env.p;
              r11 = r12.p;
              r10 = null;
              r9 = false;
              r8 = "chat.approval.submitFailed";
              if (r20 === r7) { block = 680; continue; }
            case 79:
              handler = 632;
              r2 = r4;
              r1[7] = r4;
              r20 = r1[6];
              if (r19 === r20) { block = 416; continue; }
              if (r5 === r20) { block = 376; continue; }
              if (r4 === r20) { block = 201; continue; }
              if (r3 === r5) { block = 192; continue; }
              if (r3 === r4) { block = 142; continue; }
              r20 = r1[3];
              r20 = r20.p;
              r20 = r20[4];
              r20 = Reflect.apply(r20, r18, [r16]);
              r1[5] = r5;
              block = 326; continue;
            case 142:
              handler = 632;
              r1[5] = r19;
              r20 = r1[3];
              r20 = r20.p;
              r21 = r20[6];
              r21 = Reflect.apply(r21, r18, [r10]);
              r20 = r20[13];
              r20.current = r9;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 192:
              handler = 632;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 201:
              handler = 632;
              r20 = r1[2];
              r21 = r1[3];
              r22 = r1[4];
              r6 = r22;
              r1[5] = r5;
              r20[0] = r22;
              r21 = r21.p;
              r22 = r21[4];
              r22 = Reflect.apply(r22, r18, [r9]);
              r21 = r21[8];
              r20 = r20[0];
              if (r20 == r10) { block = 304; continue; }
              r22 = r1[2];
              r20 = r1[3];
              r23 = r20.p.p;
              r24 = r23[0];
              r23 = r23[1];
              r23 = r23[14];
              r23 = Reflect.apply(r24, r18, [r23]);
              r23 = r23.errMsg;
              r22 = r22[0];
              r20 = r20.p;
              r20 = r20[2];
              r20 = Reflect.apply(r23, r18, [r22, r20]);
              block = 321; continue;
            case 304:
              handler = 632;
              r22 = r1[3];
              r22 = r22.p;
              r22 = r22[2];
              r20 = Reflect.apply(r22, r18, [r8]);
            case 321:
              handler = 632;
              r20 = Reflect.apply(r21, r18, [r20]);
            case 326:
              handler = 632;
              r1[5] = r19;
              r20 = r1[3];
              r20 = r20.p;
              r21 = r20[6];
              r21 = Reflect.apply(r21, r18, [r10]);
              r20 = r20[13];
              r20.current = r9;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r20 = {value: void 0, done: true};
              return r20;
            case 376:
              handler = 632;
              r21 = r1[3];
              r20 = r1[4];
              r6 = r20;
              r1[5] = r19;
              r21 = r21.p;
              r22 = r21[6];
              r22 = Reflect.apply(r22, r18, [r10]);
              r21 = r21[13];
              r21.current = r9;
              throw r20;
            case 416:
              handler = 632;
              if (r3 === r5) { block = 623; continue; }
              if (r3 === r4) { block = 604; continue; }
              r1[3] = r12;
              r20 = H.scope(null);
              r1[2] = r20;
              r22 = r1[0];
              r21 = r1[1];
              r20 = r11[3];
              if (r20) { block = 585; continue; }
              r20 = r11[13];
              r20 = r20.current;
              if (r20) { block = 585; continue; }
              r20 = r11[13];
              r20.current = r16;
              r20 = r11[6];
              r20 = Reflect.apply(r20, r18, [r22]);
              r20 = r11[8];
              r20 = Reflect.apply(r20, r18, [r15]);
              r20 = r12.p.p;
              r23 = r20[0];
              r20 = r20[1];
              r20 = r20[13];
              r20 = Reflect.apply(r23, r18, [r20]);
              r23 = r20.playHaptic;
              r20 = r14;
              if (!(r22 === r13)) { block = 539; continue; }
              r20 = r17;
            case 539:
              handler = 632;
              r20 = Reflect.apply(r23, r18, [r20]);
              r1[5] = r4;
              r20 = r11[0];
              r21 = Reflect.apply(r20, r18, [r22, r21]);
              r1[6] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r20 = {value: null, done: false};
              r20.value = r21;
              return r20;
            case 585:
              handler = 632;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r20 = {value: void 0, done: true};
              return r20;
            case 604:
              handler = 632;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 623:
              handler = 632;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 632:
              handler = -1;
              r20 = caught;
              r6 = r20;
              r1[4] = r20;
              r20 = r1[5];
              if (r19 === r20) { block = 671; continue; }
              if (r5 === r20) { block = 662; continue; }
              r1[6] = r4;
              block = 79; continue;
            case 662:
              handler = -1;
              r1[6] = r5;
              block = 79; continue;
            case 671:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 680:
              handler = -1;
              if (r3 === r5) { block = 712; continue; }
              if (r3 === r4) { block = 700; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 700:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 712:
              handler = -1;
              throw r0;
            case 714:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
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

  return make2877(void 0);
};
