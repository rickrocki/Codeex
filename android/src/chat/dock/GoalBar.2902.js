// Metro 2902 · GoalBar
module.exports = function(H) {
  // F2903
  function make2903(env) {
    return H.capture(function module2902(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make18730(scope);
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
      const value19 = {active: "chat.goal.active", paused: "chat.goal.paused", blocked: "chat.goal.blocked"};
      scope[9] = value19;
      scope[10] = make18731(void 0);
      const value20 = {top: 8, bottom: 8, left: 3, right: 3};
      scope[11] = value20;
      const get_StyleSheet = imported7.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value21 = {bar: null, label: null, objectiveRow: null, objective: null, footer: null, state: null, error: null, actions: null, iconBtn: null, iconBtnDisabled: null, objectiveInput: null};
      const value22 = {flex: 1, gap: 2, minHeight: 36, borderRadius: 12, borderCurve: "continuous", borderWidth: 1, paddingLeft: 12, paddingRight: 5, paddingTop: 4, paddingBottom: 4};
      value21.bar = value22;
      const value23 = {fontSize: 13, fontWeight: "500", lineHeight: 24};
      value21.label = value23;
      const value24 = {flexDirection: "row", alignItems: "center", gap: 10};
      value21.objectiveRow = value24;
      const value25 = {flex: 1, minWidth: 0, fontSize: 13, lineHeight: 20};
      value21.objective = value25;
      const value26 = {flexDirection: "row", alignItems: "center", gap: 10};
      value21.footer = value26;
      const value27 = {flex: 1, minWidth: 0};
      value21.state = value27;
      const value28 = {fontSize: 11, lineHeight: 16};
      value21.error = value28;
      const value29 = {flexDirection: "row", alignItems: "center", justifyContent: "flex-end", gap: 6};
      value21.actions = value29;
      const value30 = {width: 28, height: 28, borderRadius: 14, borderCurve: "continuous", alignItems: "center", justifyContent: "center"};
      value21.iconBtn = value30;
      const value31 = {opacity: 0.4};
      value21.iconBtnDisabled = value31;
      const value32 = {minWidth: 0, minHeight: 60, maxHeight: 132, fontSize: 13, borderWidth: 1, borderRadius: 6, paddingHorizontal: 8, paddingVertical: 5};
      value21.objectiveInput = value32;
      const value33 = Reflect.apply(get_create, get_StyleSheet, [value21]);
      scope[12] = value33;
      return void 0;
    }, env);
  }

  // F18730 · GoalBar
  function make18730(env) {
    return H.capture(function GoalBar(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, step;
      r22 = H.scope(env);
      r4 = arg1;
      r35 = r4.goal;
      r22[0] = r35;
      r27 = r4.pending;
      r0 = void 0;
      if (!(!(r27 === r0))) {
        r27 = false;
      }
      r23 = env;
      r22[1] = r27;
      r5 = r4.errorText;
      r4 = r4.onAction;
      r22[2] = r4;
      r22[3] = r0;
      r22[4] = r0;
      r22[5] = r0;
      r22[6] = r0;
      r22[7] = r0;
      r22[8] = r0;
      r22[9] = r0;
      r22[10] = r0;
      r22[11] = r0;
      r22[12] = r0;
      r4 = r23[4];
      r6 = r4.useState;
      r2 = false;
      r7 = Reflect.apply(r6, r0, [r2]);
      r9 = r7;
      r6 = H.begin(r9);
      r7 = r9;
      step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
      r7 = r6;
      r1 = r7 === r0;
      r7 = void 0;
      if (!(r1)) {
        r7 = r8;
      }
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
        r10 = r6;
        r3 = r10 === r0;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r9;
          r1 = r3;
        }
      }
      r22[3] = r8;
      if (!(r1)) {
        H.close(r6, false);
      }
      r8 = r4.useState;
      r6 = "";
      r9 = Reflect.apply(r8, r0, [r6]);
      r8 = r9;
      r6 = H.begin(r8);
      r9 = r8;
      step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
      r10 = r6;
      r1 = r10 === r0;
      r30 = void 0;
      if (!(r1)) {
        r30 = r9;
      }
      r22[4] = r30;
      r13 = void 0;
      if (!(r1)) {
        step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
        r9 = r6;
        r3 = r9 === r0;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r8;
          r1 = r3;
        }
      }
      r22[5] = r13;
      if (!(r1)) {
        H.close(r6, false);
      }
      r6 = r4.useState;
      r8 = Reflect.apply(r6, r0, [r2]);
      r9 = r8;
      r6 = H.begin(r9);
      r8 = r9;
      step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
      r10 = r6;
      r2 = r10 === r0;
      r25 = void 0;
      if (!(r2)) {
        r25 = r8;
      }
      r22[6] = r25;
      r8 = void 0;
      if (!(r2)) {
        step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
        r10 = r6;
        r1 = r10 === r0;
        r8 = void 0;
        r2 = r1;
        if (!(r1)) {
          r8 = r9;
          r2 = r1;
        }
      }
      r22[7] = r8;
      if (!(r2)) {
        H.close(r6, false);
      }
      r6 = r4.useState;
      r2 = null;
      r8 = Reflect.apply(r6, r0, [r2]);
      r9 = r8;
      r6 = H.begin(r9);
      r8 = r9;
      step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
      r10 = r6;
      r1 = r10 === r0;
      r16 = void 0;
      if (!(r1)) {
        r16 = r8;
      }
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
        r10 = r6;
        r3 = r10 === r0;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r9;
          r1 = r3;
        }
      }
      r22[8] = r8;
      if (!(r1)) {
        H.close(r6, false);
      }
      r17 = r16;
      if (!(!(r17 == r2))) {
        r17 = r5;
      }
      r19 = r23[0];
      r18 = r23[1];
      r5 = r18[9];
      r5 = Reflect.apply(r19, r0, [r5]);
      r5 = r5.useTheme;
      r5 = Reflect.apply(r5, r0, []);
      r21 = r5.colors;
      r22[9] = r21;
      r5 = r18[10];
      r5 = Reflect.apply(r19, r0, [r5]);
      r5 = r5.useT;
      r24 = Reflect.apply(r5, r0, []);
      r22[10] = r24;
      r5 = r18[11];
      r5 = Reflect.apply(r19, r0, [r5]);
      r5 = r5.useDialog;
      r5 = Reflect.apply(r5, r0, []);
      r5 = r5.confirm;
      r22[11] = r5;
      r6 = r4.useEffect;
      r1 = r35 == r2;
      r4 = void 0;
      if (!(r1)) {
        r4 = r35.id;
      }
      r5 = [];
      r5[0] = r4;
      r1 = r35 == r2;
      r8 = void 0;
      if (!(r1)) {
        r8 = r35.revision;
      }
      r4 = make29562(r22);
      r5[1] = r8;
      r4 = Reflect.apply(r6, r0, [r4, r5]);
      if (r35) {
        r5 = r35.phase;
        r4 = "complete";
        if (!(r5 === r4)) {
          r5 = r35.phase;
          r4 = "blocked";
          r12 = void 0;
          if (!(!(r5 === r4))) {
            r5 = r35.blockedReason;
            r1 = r5 == r2;
            r4 = void 0;
            if (!(r1)) {
              r4 = r5.message;
            }
            r12 = r4;
          }
          r5 = H.scope(r22);
          r4 = r23[2];
          r8 = r4.default;
          r6 = make35366(r5);
          r6 = Reflect.apply(r8, r0, [r6]);
          r5[0] = r6;
          r5 = make35367(r5);
          r22[12] = r5;
          r38 = H.scope(r22);
          r38[0] = r0;
          r5 = r4.default;
          r4 = make35368(r38);
          r4 = Reflect.apply(r5, r0, [r4]);
          r38[0] = r4;
          r20 = r23[8];
          r6 = r20.jsx;
          r28 = r23[5];
          r5 = r28.View;
          r4 = {style: null, children: null};
          r8 = r18[12];
          r8 = Reflect.apply(r19, r0, [r8]);
          r8 = r8.dockStyles;
          r8 = r8.dock;
          r4.style = r8;
          r9 = r20.jsxs;
          r8 = r28.View;
          if (!(r7)) {
            r7 = {style: null};
            r26 = r23[12];
            r11 = r26.bar;
            r10 = [];
            r10[0] = r11;
            r11 = {borderColor: null, backgroundColor: null};
            r14 = r21.border;
            r11.borderColor = r14;
            r14 = r21.surface;
            r11.backgroundColor = r14;
            r10[1] = r11;
            r7.style = r10;
            if (!(r12)) {
              r10 = {};
            } else {
              r11 = {accessibilityLabel: null};
              r11.accessibilityLabel = r12;
              r10 = r11;
            }
            r43 = r7;
            r42 = r10;
            r10 = H.spread(r43, r42);
            r14 = r20.jsxs;
            r11 = r28.View;
            r10 = {style: null, children: null};
            r12 = r26.objectiveRow;
            r10.style = r12;
            r29 = r20.jsx;
            r12 = r18[13];
            r12 = Reflect.apply(r19, r0, [r12]);
            r15 = r12.IconGoalOutline16;
            r12 = {size: 14, color: null};
            r31 = r21.textMuted;
            r12.color = r31;
            r12 = Reflect.apply(r29, r0, [r15, r12]);
            r15 = [];
            r15[0] = r12;
            r32 = r20.jsx;
            r12 = r23[7];
            r31 = r12.default;
            r29 = {style: null, numberOfLines: 2, children: null};
            r34 = r26.objective;
            r33 = [];
            r33[0] = r34;
            r34 = {color: null};
            r36 = r21.text;
            r34.color = r36;
            r33[1] = r34;
            r29.style = r33;
            r33 = r35.objective;
            r29.children = r33;
            r29 = Reflect.apply(r32, r0, [r31, r29]);
            r15[1] = r29;
            r10.children = r15;
            r11 = Reflect.apply(r14, r0, [r11, r10]);
            r10 = [];
            r10[0] = r11;
            r15 = r20.jsxs;
            r14 = r28.View;
            r11 = {style: null, children: null};
            r29 = r26.footer;
            r11.style = r29;
            r32 = r20.jsx;
            r31 = r28.View;
            r29 = {style: null, children: null};
            r33 = r18[12];
            r33 = Reflect.apply(r19, r0, [r33]);
            r33 = r33.dockStyles;
            r34 = r33.metadata;
            r33 = [];
            r33[0] = r34;
            r34 = r26.state;
            r33[1] = r34;
            r29.style = r33;
            r36 = r20.jsx;
            r34 = r12.default;
            r33 = {style: null, children: null};
            r37 = r18[12];
            r37 = Reflect.apply(r19, r0, [r37]);
            r37 = r37.dockStyles;
            r39 = r37.metadataField;
            r37 = [];
            r37[0] = r39;
            r39 = r26.label;
            r37[1] = r39;
            r39 = {color: null};
            r40 = r21.text;
            r39.color = r40;
            r37[2] = r39;
            r33.style = r37;
            r40 = r23[9];
            r37 = r35.phase;
            r37 = r40[r37];
            r39 = r35.phase;
            if (!(r37)) {
              r37 = r39;
            } else {
              r39 = r40[r39];
              r37 = Reflect.apply(r24, r0, [r39]);
            }
            r33.children = r37;
            r33 = Reflect.apply(r36, r0, [r34, r33]);
            r29.children = r33;
            r31 = Reflect.apply(r32, r0, [r31, r29]);
            r29 = [];
            r29[0] = r31;
            r33 = r20.jsxs;
            r32 = r28.View;
            r31 = {style: null, children: null};
            r34 = r26.actions;
            r31.style = r34;
            r37 = r35.phase;
            r34 = "active";
            r36 = null;
            if (!(!(r37 === r34))) {
              r39 = r20.jsx;
              r34 = r23[3];
              r37 = r34.default;
              r34 = r26.iconBtn;
              r40 = [];
              r40[0] = r34;
              r41 = r25;
              if (!(r25)) {
                r41 = r27;
              }
              if (r41) {
                r41 = r26.iconBtnDisabled;
              }
              r34 = {style: null, disabled: null, hitSlop: null, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
              r40[1] = r41;
              r34.style = r40;
              r40 = r25;
              if (!(r25)) {
                r40 = r27;
              }
              r34.disabled = r40;
              r40 = r23[11];
              r34.hitSlop = r40;
              r40 = "chat.goal.pause";
              r40 = Reflect.apply(r24, r0, [r40]);
              r34.accessibilityLabel = r40;
              r40 = make29565(r22);
              r34.onPress = r40;
              r40 = make29566(r22);
              r34.children = r40;
              r36 = Reflect.apply(r39, r0, [r37, r34]);
            }
            r34 = [];
            r34[0] = r36;
            r37 = r35.phase;
            r36 = "paused";
            r35 = null;
            if (!(!(r37 === r36))) {
              r39 = r20.jsx;
              r36 = r23[3];
              r37 = r36.default;
              r36 = r26.iconBtn;
              r40 = [];
              r40[0] = r36;
              r41 = r25;
              if (!(r25)) {
                r41 = r27;
              }
              if (r41) {
                r41 = r26.iconBtnDisabled;
              }
              r36 = {style: null, disabled: null, hitSlop: null, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
              r40[1] = r41;
              r36.style = r40;
              r40 = r25;
              if (!(r25)) {
                r40 = r27;
              }
              r36.disabled = r40;
              r40 = r23[11];
              r36.hitSlop = r40;
              r40 = "chat.goal.resume";
              r40 = Reflect.apply(r24, r0, [r40]);
              r36.accessibilityLabel = r40;
              r40 = make29567(r22);
              r36.onPress = r40;
              r40 = make29568(r22);
              r36.children = r40;
              r35 = Reflect.apply(r39, r0, [r37, r36]);
            }
            r34[1] = r35;
            r40 = r20.jsx;
            r35 = r23[3];
            r37 = r35.default;
            r36 = r26.iconBtn;
            r39 = [];
            r39[0] = r36;
            r41 = r25;
            if (!(r25)) {
              r41 = r27;
            }
            if (r41) {
              r41 = r26.iconBtnDisabled;
            }
            r36 = {style: null, disabled: null, hitSlop: null, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
            r39[1] = r41;
            r36.style = r39;
            r39 = r25;
            if (!(r25)) {
              r39 = r27;
            }
            r36.disabled = r39;
            r39 = r23[11];
            r36.hitSlop = r39;
            r41 = "chat.goal.edit";
            r41 = Reflect.apply(r24, r0, [r41]);
            r36.accessibilityLabel = r41;
            r41 = make29569(r22);
            r36.onPress = r41;
            r41 = make29570(r22);
            r36.children = r41;
            r36 = Reflect.apply(r40, r0, [r37, r36]);
            r34[2] = r36;
            r37 = r20.jsx;
            r36 = r35.default;
            r35 = r26.iconBtn;
            r40 = [];
            r40[0] = r35;
            r41 = r25;
            if (!(r25)) {
              r41 = r27;
            }
            if (r41) {
              r41 = r26.iconBtnDisabled;
            }
            r35 = {style: null, disabled: null, hitSlop: null, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
            r40[1] = r41;
            r35.style = r40;
            r40 = r25;
            if (!(r25)) {
              r40 = r27;
            }
            r38 = make35369(r38);
            r35.disabled = r40;
            r35.hitSlop = r39;
            r39 = "chat.goal.clear";
            r39 = Reflect.apply(r24, r0, [r39]);
            r35.accessibilityLabel = r39;
            r35.onPress = r38;
            r38 = make29571(r22);
            r35.children = r38;
            r35 = Reflect.apply(r37, r0, [r36, r35]);
            r34[3] = r35;
            r31.children = r34;
            r31 = Reflect.apply(r33, r0, [r32, r31]);
            r29[1] = r31;
            r11.children = r29;
            r11 = Reflect.apply(r15, r0, [r14, r11]);
            r10[1] = r11;
            r11 = null;
            if (r17) {
              r15 = r20.jsx;
              r14 = r12.default;
              r12 = {style: null, numberOfLines: 2, children: null};
              r29 = r26.error;
              r26 = [];
              r26[0] = r29;
              r29 = {color: null};
              r31 = r21.error;
              r29.color = r31;
              r26[1] = r29;
              r12.style = r26;
              r12.children = r17;
              r11 = Reflect.apply(r15, r0, [r14, r12]);
            }
            r10[2] = r11;
            H.own(r7, "children", r10);
            r7 = Reflect.apply(r9, r0, [r8, r7]);
            r4.children = r7;
            r7 = Reflect.apply(r6, r0, [r5, r4]);
            return r7;
          }
          r7 = {style: null, children: null};
          r15 = r23[12];
          r11 = r15.bar;
          r10 = [];
          r10[0] = r11;
          r11 = {borderColor: null, backgroundColor: null};
          r12 = r21.border;
          r11.borderColor = r12;
          r12 = r21.surface;
          r11.backgroundColor = r12;
          r10[1] = r11;
          r7.style = r10;
          r12 = r20.jsx;
          r10 = r23[6];
          r11 = r10.default;
          r10 = {style: null, value: null, onChangeText: null, autoFocus: true, autoCapitalize: "none", multiline: true, textAlignVertical: "top", placeholder: null, placeholderTextColor: null};
          r17 = r15.objectiveInput;
          r14 = [];
          r14[0] = r17;
          r17 = {color: null, borderColor: null};
          r26 = r21.text;
          r17.color = r26;
          r26 = r21.border;
          r17.borderColor = r26;
          r14[1] = r17;
          r10.style = r14;
          r10.value = r30;
          r10.onChangeText = r13;
          r13 = "chat.goal.placeholder";
          r13 = Reflect.apply(r24, r0, [r13]);
          r10.placeholder = r13;
          r13 = r21.placeholder;
          r10.placeholderTextColor = r13;
          r11 = Reflect.apply(r12, r0, [r11, r10]);
          r10 = [];
          r10[0] = r11;
          r11 = null;
          if (r16) {
            r14 = r20.jsx;
            r12 = r23[7];
            r13 = r12.default;
            r12 = {style: null, numberOfLines: 2, children: null};
            r26 = r15.error;
            r17 = [];
            r17[0] = r26;
            r26 = {color: null};
            r29 = r21.error;
            r26.color = r29;
            r17[1] = r26;
            r12.style = r17;
            r12.children = r16;
            r11 = Reflect.apply(r14, r0, [r13, r12]);
          }
          r10[1] = r11;
          r13 = r20.jsxs;
          r12 = r28.View;
          r11 = {style: null, children: null};
          r14 = r15.actions;
          r11.style = r14;
          r26 = r20.jsx;
          r16 = r23[3];
          r17 = r16.default;
          r14 = r15.iconBtn;
          r29 = [];
          r29[0] = r14;
          r31 = r25;
          if (!(r25)) {
            r14 = r30.trim;
            r14 = Reflect.apply(r14, r30, []);
            r31 = !r14;
          }
          if (r31) {
            r31 = r15.iconBtnDisabled;
          }
          r14 = {style: null, feedbackDisabled: null, disabled: null, hitSlop: null, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
          r29[1] = r31;
          r14.style = r29;
          r14.feedbackDisabled = r27;
          r27 = r25;
          if (!(r25)) {
            r29 = r30.trim;
            r29 = Reflect.apply(r29, r30, []);
            r27 = !r29;
          }
          r14.disabled = r27;
          r23 = r23[11];
          r14.hitSlop = r23;
          r27 = "chat.goal.save";
          r27 = Reflect.apply(r24, r0, [r27]);
          r14.accessibilityLabel = r27;
          r27 = make29563(r22);
          r14.onPress = r27;
          r30 = r20.jsx;
          if (!(r25)) {
            r27 = r18[13];
            r27 = Reflect.apply(r19, r0, [r27]);
            r29 = r27.IconCheckOutline16;
            r27 = {size: 14, color: null};
            r31 = r21.accent;
            r27.color = r31;
            r27 = Reflect.apply(r30, r0, [r29, r27]);
          } else {
            r29 = r28.ActivityIndicator;
            r28 = {size: "small", color: null};
            r31 = r21.accent;
            r28.color = r31;
            r27 = Reflect.apply(r30, r0, [r29, r28]);
          }
          r14.children = r27;
          r17 = Reflect.apply(r26, r0, [r17, r14]);
          r14 = [];
          r14[0] = r17;
          r17 = r20.jsx;
          r16 = r16.default;
          r27 = r15.iconBtn;
          r26 = [];
          r26[0] = r27;
          r27 = r25;
          if (r27) {
            r27 = r15.iconBtnDisabled;
          }
          r15 = {style: null, disabled: null, hitSlop: null, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
          r26[1] = r27;
          r15.style = r26;
          r15.disabled = r25;
          r15.hitSlop = r23;
          r23 = "chat.goal.cancel";
          r23 = Reflect.apply(r24, r0, [r23]);
          r15.accessibilityLabel = r23;
          r22 = make29564(r22);
          r15.onPress = r22;
          r20 = r20.jsx;
          r18 = r18[13];
          r18 = Reflect.apply(r19, r0, [r18]);
          r19 = r18.IconCloseOutline16;
          r18 = {size: 14, color: null};
          r21 = r21.textMuted;
          r18.color = r21;
          r18 = Reflect.apply(r20, r0, [r19, r18]);
          r15.children = r18;
          r15 = Reflect.apply(r17, r0, [r16, r15]);
          r14[1] = r15;
          r11.children = r14;
          r11 = Reflect.apply(r13, r0, [r12, r11]);
          r10[2] = r11;
          r7.children = r10;
          r7 = Reflect.apply(r9, r0, [r8, r7]);
          r4.children = r7;
          r4 = Reflect.apply(r6, r0, [r5, r4]);
          return r4;
        }
      }
      return r2;
    }, env);
  }

  // F18731 · glyphColor
  function make18731(env) {
    return H.capture(function glyphColor(arg1, arg2) {
    }, env);
  }

  // F29562
  function make29562(env) {
    return H.capture(function fn29562() {
      const value = env[3];
      value(false);
      const value2 = env[8];
      value2(null);
      return void 0;
    }, env);
  }

  // F29563 · onPress
  function make29563(env) {
    return H.capture(function onPress() {
      const value = env[12];
      const value2 = env[4];
      const get_trim = value2.trim;
      const value3 = Reflect.apply(get_trim, value2, []);
      return value("edit", value3);
    }, env);
  }

  // F29564 · onPress
  function make29564(env) {
    return H.capture(function onPress() {
      const value = env[3];
      return value(false);
    }, env);
  }

  // F29565 · onPress
  function make29565(env) {
    return H.capture(function onPress() {
      const value = env[12];
      return value("pause");
    }, env);
  }

  // F29566 · children
  function make29566(env) {
    return H.capture(function children(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = arg1;
      r4 = r1.pressed;
      r1 = env.p;
      r2 = r1[8];
      r3 = r2.jsx;
      r5 = r1[0];
      r2 = r1[1];
      r2 = r2[13];
      r0 = void 0;
      r2 = Reflect.apply(r5, r0, [r2]);
      r2 = r2.IconPauseOutline16;
      r5 = r1[10];
      r1 = env;
      r1 = r1[9];
      if (!(typeof r5 === "function")) {
        r7 = "Trying to call a non-function";
        r5 = H.invalid(r7);
      }
      if (!(r4)) {
        r4 = r1.textMuted;
      } else {
        r4 = r1.text;
      }
      r1 = {size: 14, color: null};
      r1.color = r4;
      r1 = Reflect.apply(r3, r0, [r2, r1]);
      return r1;
    }, env);
  }

  // F29567 · onPress
  function make29567(env) {
    return H.capture(function onPress() {
      const value = env[12];
      return value("resume");
    }, env);
  }

  // F29568 · children
  function make29568(env) {
    return H.capture(function children(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = arg1;
      r4 = r1.pressed;
      r1 = env.p;
      r2 = r1[8];
      r3 = r2.jsx;
      r5 = r1[0];
      r2 = r1[1];
      r2 = r2[13];
      r0 = void 0;
      r2 = Reflect.apply(r5, r0, [r2]);
      r2 = r2.IconPlayOutline16;
      r5 = r1[10];
      r1 = env;
      r1 = r1[9];
      if (!(typeof r5 === "function")) {
        r7 = "Trying to call a non-function";
        r5 = H.invalid(r7);
      }
      if (!(r4)) {
        r4 = r1.textMuted;
      } else {
        r4 = r1.text;
      }
      r1 = {size: 14, color: null};
      r1.color = r4;
      r1 = Reflect.apply(r3, r0, [r2, r1]);
      return r1;
    }, env);
  }

  // F29569 · onPress
  function make29569(env) {
    return H.capture(function onPress() {
      const value = env[5];
      const value2 = env[0];
      const get_objective = value2.objective;
      value(get_objective);
      const value3 = env[3];
      value3(true);
      return void 0;
    }, env);
  }

  // F29570 · children
  function make29570(env) {
    return H.capture(function children(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = arg1;
      r4 = r1.pressed;
      r1 = env.p;
      r2 = r1[8];
      r3 = r2.jsx;
      r5 = r1[0];
      r2 = r1[1];
      r2 = r2[13];
      r0 = void 0;
      r2 = Reflect.apply(r5, r0, [r2]);
      r2 = r2.IconEditOutline16;
      r5 = r1[10];
      r1 = env;
      r1 = r1[9];
      if (!(typeof r5 === "function")) {
        r7 = "Trying to call a non-function";
        r5 = H.invalid(r7);
      }
      if (!(r4)) {
        r4 = r1.textMuted;
      } else {
        r4 = r1.text;
      }
      r1 = {size: 14, color: null};
      r1.color = r4;
      r1 = Reflect.apply(r3, r0, [r2, r1]);
      return r1;
    }, env);
  }

  // F29571 · children
  function make29571(env) {
    return H.capture(function children(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = arg1;
      r4 = r1.pressed;
      r1 = env.p;
      r2 = r1[8];
      r3 = r2.jsx;
      r5 = r1[0];
      r2 = r1[1];
      r2 = r2[13];
      r0 = void 0;
      r2 = Reflect.apply(r5, r0, [r2]);
      r2 = r2.IconTrashOutline16;
      r5 = r1[10];
      r1 = env;
      r1 = r1[9];
      if (!(typeof r5 === "function")) {
        r7 = "Trying to call a non-function";
        r5 = H.invalid(r7);
      }
      if (!(r4)) {
        r4 = r1.textMuted;
      } else {
        r4 = r1.text;
      }
      r1 = {size: 14, color: null};
      r1.color = r4;
      r1 = Reflect.apply(r3, r0, [r2, r1]);
      return r1;
    }, env);
  }

  // F35366
  function make35366(env) {
    return H.capture(function fn35366(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make37914(scope));
    }, env);
  }

  // F35367 · run
  function make35367(env) {
    return H.capture(function run(arg1, arg2) {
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

  // F35368
  function make35368(env) {
    return H.capture(function fn35368() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make37915(scope));
    }, env);
  }

  // F35369 · confirmClear
  function make35369(env) {
    return H.capture(function confirmClear() {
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

  // F37914 · ?anon_0_
  function make37914(env) {
    return H.capture(function fn37914(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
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
              if (r0 === r4) { block = 581; continue; }
              r0 = arg2;
              r3 = arg1;
              r17 = r2;
              r7 = 3;
              r5 = 1;
              r16 = 0;
              r15 = true;
              r14 = void 0;
              r13 = null;
              r12 = env.p;
              r11 = r12.p;
              r10 = false;
              r9 = globalThis;
              r8 = "edit";
              if (r17 === r7) { block = 547; continue; }
            case 65:
              handler = 499;
              r2 = r4;
              r1[7] = r4;
              r17 = r1[6];
              if (r16 === r17) { block = 342; continue; }
              if (r5 === r17) { block = 312; continue; }
              if (r4 === r17) { block = 189; continue; }
              if (r3 === r5) { block = 180; continue; }
              if (r3 === r4) { block = 140; continue; }
              r17 = r1[2];
              r17 = r17[0];
              if (!(r17 === r8)) { block = 131; continue; }
              r17 = r1[3];
              r17 = r17.p;
              r17 = r17[3];
              r17 = Reflect.apply(r17, r14, [r10]);
            case 131:
              handler = 499;
              r1[5] = r5;
              block = 272; continue;
            case 140:
              handler = 499;
              r1[5] = r16;
              r17 = r1[3];
              r17 = r17.p;
              r17 = r17[7];
              r17 = Reflect.apply(r17, r14, [r10]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 180:
              handler = 499;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 189:
              handler = 499;
              r17 = r1[2];
              r18 = r1[3];
              r19 = r1[4];
              r6 = r19;
              r1[5] = r5;
              r17[1] = r19;
              r18 = r18.p;
              r18 = r18[8];
              r19 = r17[1];
              r17 = H.globalValue("Error");
              r17 = r19 instanceof r17;
              r19 = r1[2];
              if (r17) { block = 258; continue; }
              r20 = H.globalValue("String");
              r17 = r19[1];
              r17 = Reflect.apply(r20, r14, [r17]);
              block = 267; continue;
            case 258:
              handler = 499;
              r19 = r19[1];
              r17 = r19.message;
            case 267:
              handler = 499;
              r17 = Reflect.apply(r18, r14, [r17]);
            case 272:
              handler = 499;
              r1[5] = r16;
              r17 = r1[3];
              r17 = r17.p;
              r17 = r17[7];
              r17 = Reflect.apply(r17, r14, [r10]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 312:
              handler = 499;
              r18 = r1[3];
              r17 = r1[4];
              r6 = r17;
              r1[5] = r16;
              r18 = r18.p;
              r18 = r18[7];
              r18 = Reflect.apply(r18, r14, [r10]);
              throw r17;
            case 342:
              handler = 499;
              if (r3 === r5) { block = 490; continue; }
              if (r3 === r4) { block = 471; continue; }
              r1[3] = r12;
              r17 = H.scope(null);
              r1[2] = r17;
              r19 = r1[0];
              r17[0] = r19;
              r18 = r1[1];
              r17 = r11[6];
              if (r17) { block = 452; continue; }
              r17 = r11[1];
              if (r17) { block = 452; continue; }
              r17 = r11[7];
              r17 = Reflect.apply(r17, r14, [r15]);
              r17 = r11[8];
              r17 = Reflect.apply(r17, r14, [r13]);
              r1[5] = r4;
              r17 = r11[2];
              r18 = Reflect.apply(r17, r14, [r19, r18]);
              r1[6] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 452:
              handler = 499;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 471:
              handler = 499;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 490:
              handler = 499;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 499:
              handler = -1;
              r17 = caught;
              r6 = r17;
              r1[4] = r17;
              r17 = r1[5];
              if (r16 === r17) { block = 538; continue; }
              if (r5 === r17) { block = 529; continue; }
              r1[6] = r4;
              block = 65; continue;
            case 529:
              handler = -1;
              r1[6] = r5;
              block = 65; continue;
            case 538:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 547:
              handler = -1;
              if (r3 === r5) { block = 579; continue; }
              if (r3 === r4) { block = 567; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 567:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 579:
              handler = -1;
              throw r0;
            case 581:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r22 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r22);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37915 · ?anon_0_
  function make37915(env) {
    return H.capture(function fn37915() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 460; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 423; continue; }
              handler = 412;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 222; continue; }
              r5 = 1;
              if (r5 === r7) { block = 102; continue; }
              if (r3 === r5) { block = 93; continue; }
              if (!(r3 === r4)) { block = 125; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 93:
              handler = 412;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 102:
              handler = 412;
              if (r3 === r5) { block = 213; continue; }
              if (r3 === r4) { block = 194; continue; }
              r7 = r1[0];
              r7[0] = r0;
              r7 = r7[0];
              if (r7) { block = 144; continue; }
            case 125:
              handler = 412;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 144:
              handler = 412;
              r7 = r1[1];
              r7 = r7.p;
              r9 = r7[12];
              r8 = "clear";
              r7 = void 0;
              r7 = Reflect.apply(r9, r7, [r8]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 194:
              handler = 412;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 213:
              handler = 412;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 222:
              handler = 412;
              r5 = 1;
              if (r3 === r5) { block = 403; continue; }
              if (r3 === r4) { block = 384; continue; }
              r7 = env.p;
              r1[1] = r7;
              r8 = H.scope(null);
              r1[0] = r8;
              r9 = void 0;
              r8[0] = r9;
              r10 = r7.p;
              r7 = r10[6];
              if (r7) { block = 365; continue; }
              r7 = r10[1];
              if (r7) { block = 365; continue; }
              r8 = r10[11];
              r7 = {title: null, confirmText: null, cancelText: null, destructive: true};
              r11 = r10[10];
              r10 = "chat.goal.clear";
              r12 = Reflect.apply(r11, r9, [r10]);
              r7.title = r12;
              r10 = Reflect.apply(r11, r9, [r10]);
              r7.confirmText = r10;
              r10 = "common.cancel";
              r10 = Reflect.apply(r11, r9, [r10]);
              r7.cancelText = r10;
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 365:
              handler = 412;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 384:
              handler = 412;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 403:
              handler = 412;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 412:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 423:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 458; continue; }
              if (r3 === r4) { block = 446; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 446:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 458:
              handler = -1;
              throw r0;
            case 460:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r13 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r13);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2903(void 0);
};
