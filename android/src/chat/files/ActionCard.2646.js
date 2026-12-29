// Metro 2646 · ActionCard
module.exports = function(H) {
  // F2647
  function make2647(env) {
    return H.capture(function module2646(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_actionCardPayload = make17780(scope);
      scope[10] = fn_actionCardPayload;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.actionCardPayload = fn_actionCardPayload;
      exports.actionCardVerbs = make17779(scope);
      exports.default = void 0;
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
      scope[7] = "enable_official_plugin";
      scope[8] = "create_personalized_page";
      const global_Set = H.globalValue("Set");
      const value13 = ["failed", "unconfirmed"];
      const value14 = Reflect.construct(global_Set, [value13]);
      const value15 = H.isObject(value14) ? value14 : void 0;
      scope[9] = value15;
      const get_default4 = value7.default;
      const get_memo = get_default4.memo;
      const fn_ActionCard = make17781(scope);
      const value16 = Reflect.apply(get_memo, get_default4, [fn_ActionCard]);
      exports.default = value16;
      return void 0;
    }, env);
  }

  // F17779 · actionCardVerbs
  function make17779(env) {
    return H.capture(function actionCardVerbs(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r2 = arg1;
      r3 = r2.phase;
      r5 = r2.action;
      r4 = r1[7];
      if (!(r5 === r4)) {
        r4 = r2.action;
        r2 = r1[8];
        if (!(r4 === r2)) {
          r2 = [];
          return r2;
        }
        r0 = void 0;
        if (!(r3 === r0)) {
          r2 = "failed";
          if (!(r3 === r2)) {
            r2 = "interrupted";
            if (!(r3 === r2)) {
              r2 = "unconfirmed";
              if (!(r3 === r2)) {
                r2 = "creating";
                if (!(r3 === r2)) {
                  r2 = "cancelled";
                  if (!(r3 === r2)) {
                    r2 = "installed";
                    if (!(r3 === r2)) {
                      r2 = "kept";
                      if (!(r3 === r2)) {
                        r2 = "removed";
                        if (!(r3 === r2)) {
                          r2 = [];
                          return r2;
                        }
                        r2 = ["restore"];
                        return r2;
                      }
                    }
                    r2 = ["undo"];
                    return r2;
                  }
                  r2 = ["dismiss", "create"];
                  return r2;
                }
                r2 = ["dismiss", "cancel"];
                return r2;
              }
            }
          }
        }
        r2 = ["dismiss", "create"];
        return r2;
      }
      r0 = void 0;
      if (!(r3 === r0)) {
        r2 = r1[9];
        r1 = r2.has;
        r1 = Reflect.apply(r1, r2, [r3]);
        if (!(r1)) {
          r1 = [];
          return r1;
        }
      }
      r1 = ["dismiss", "enable"];
      return r1;
    }, env);
  }

  // F17780 · actionCardPayload
  function make17780(env) {
    return H.capture(function actionCardPayload(arg1, arg2) {
      var r0, r1, r2, r3;
      r2 = "create";
      r1 = arg2;
      if (!(!(r1 === r2))) {
        r2 = env;
        r1 = arg1;
        r3 = r1.action;
        r2 = r2[8];
        if (!(!(r3 === r2))) {
          r1 = r1.details;
          r3 = r1.slot;
          r1 = void 0;
          if (!(!(typeof r3 === "string"))) {
            r2 = {slot: null};
            r2.slot = r3;
            r1 = r2;
          }
          return r1;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F17781 · ActionCard
  function make17781(env) {
    return H.capture(function ActionCard(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r19 = env;
            r26 = H.scope(env);
            r5 = arg1;
            r22 = r5.card;
            r26[0] = r22;
            r25 = r5.styles;
            r26[1] = r25;
            r16 = r5.bodyMaxHeight;
            r6 = r5.onAct;
            r26[2] = r6;
            r1 = void 0;
            r26[3] = r1;
            r26[4] = r1;
            r26[5] = r1;
            r26[6] = r1;
            r26[7] = r1;
            r26[8] = r1;
            r26[9] = r1;
            r26[10] = r1;
            r26[11] = r1;
            r24 = r19[0];
            r23 = r19[1];
            r5 = r23[7];
            r5 = Reflect.apply(r24, r1, [r5]);
            r5 = r5.useT;
            r29 = Reflect.apply(r5, r1, []);
            r26[3] = r29;
            r5 = r23[8];
            r5 = Reflect.apply(r24, r1, [r5]);
            r5 = r5.useTheme;
            r5 = Reflect.apply(r5, r1, []);
            r27 = r5.colors;
            r26[4] = r27;
            r7 = r19[3];
            r5 = r7.useState;
            r3 = false;
            r8 = Reflect.apply(r5, r1, [r3]);
            r9 = r8;
            r5 = H.begin(r9);
            r8 = r9;
            step = H.next(r5); if (step) { r8 = step.value; } else { r5 = r8 = void 0; };
            r10 = r5;
            r2 = r10 === r1;
            r11 = void 0;
            if (r2) { block = 182; continue; }
            r11 = r8;
          case 182:
            r26[5] = r11;
            r8 = void 0;
            if (r2) { block = 216; continue; }
            step = H.next(r5); if (step) { r9 = step.value; } else { r5 = r9 = void 0; };
            r10 = r5;
            r4 = r10 === r1;
            r8 = void 0;
            r2 = r4;
            if (r4) { block = 216; continue; }
            r8 = r9;
            r2 = r4;
          case 216:
            r26[6] = r8;
            if (r2) { block = 226; continue; }
            H.close(r5, false);
          case 226:
            r5 = r7.useState;
            r8 = Reflect.apply(r5, r1, [r1]);
            r9 = r8;
            r5 = H.begin(r9);
            r8 = r9;
            step = H.next(r5); if (step) { r10 = step.value; } else { r5 = r10 = void 0; };
            r8 = r5;
            r2 = r8 === r1;
            r8 = void 0;
            if (r2) { block = 264; continue; }
            r8 = r10;
          case 264:
            r26[7] = r8;
            r8 = void 0;
            if (r2) { block = 298; continue; }
            step = H.next(r5); if (step) { r9 = step.value; } else { r5 = r9 = void 0; };
            r10 = r5;
            r4 = r10 === r1;
            r8 = void 0;
            r2 = r4;
            if (r4) { block = 298; continue; }
            r8 = r9;
            r2 = r4;
          case 298:
            r26[8] = r8;
            if (r2) { block = 308; continue; }
            H.close(r5, false);
          case 308:
            r5 = r7.useState;
            r5 = Reflect.apply(r5, r1, [r1]);
            r10 = r5;
            r8 = H.begin(r10);
            r5 = r10;
            step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
            r5 = r8;
            r2 = r5 === r1;
            r5 = void 0;
            if (r2) { block = 346; continue; }
            r5 = r9;
          case 346:
            r9 = void 0;
            if (r2) { block = 376; continue; }
            step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
            r12 = r8;
            r4 = r12 === r1;
            r9 = void 0;
            r2 = r4;
            if (r4) { block = 376; continue; }
            r9 = r10;
            r2 = r4;
          case 376:
            r26[9] = r9;
            if (r2) { block = 386; continue; }
            H.close(r8, false);
          case 386:
            r7 = r7.useState;
            r8 = Reflect.apply(r7, r1, [r3]);
            r9 = r8;
            r7 = H.begin(r9);
            r8 = r9;
            step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
            r10 = r7;
            r3 = r10 === r1;
            r30 = void 0;
            if (r3) { block = 424; continue; }
            r30 = r8;
          case 424:
            r8 = void 0;
            if (r3) { block = 454; continue; }
            step = H.next(r7); if (step) { r9 = step.value; } else { r7 = r9 = void 0; };
            r10 = r7;
            r2 = r10 === r1;
            r8 = void 0;
            r3 = r2;
            if (r2) { block = 454; continue; }
            r8 = r9;
            r3 = r2;
          case 454:
            r26[10] = r8;
            if (r3) { block = 464; continue; }
            H.close(r7, false);
          case 464:
            r14 = null;
            r3 = r5 == r14;
            r9 = void 0;
            if (r3) { block = 480; continue; }
            r9 = r5.phase;
          case 480:
            if (!(r9 == r14)) { block = 489; continue; }
            r9 = r22.phase;
          case 489:
            r7 = r22.phase;
            r8 = r22;
            if (r9 === r7) { block = 522; continue; }
            r7 = {};
            r40 = r7;
            r39 = r22;
            r10 = H.spread(r40, r39);
            H.own(r7, "phase", r9);
            r8 = r7;
          case 522:
            r7 = r23[9];
            r7 = Reflect.apply(r24, r1, [r7]);
            r7 = r7.actionCardStatus;
            r34 = Reflect.apply(r7, r1, [r8, r29]);
            if (r6 === r1) { block = 766; continue; }
            r8 = r22.phase;
            r7 = r22.action;
            r6 = r19[7];
            if (r7 === r6) { block = 727; continue; }
            r7 = r22.action;
            r6 = r19[8];
            if (r7 === r6) { block = 593; continue; }
            r31 = [];
            block = 764; continue;
          case 593:
            if (r8 === r1) { block = 715; continue; }
            r6 = "failed";
            if (r8 === r6) { block = 715; continue; }
            r6 = "interrupted";
            if (r8 === r6) { block = 715; continue; }
            r6 = "unconfirmed";
            if (r8 === r6) { block = 715; continue; }
            r6 = "creating";
            if (r8 === r6) { block = 703; continue; }
            r6 = "cancelled";
            if (r8 === r6) { block = 691; continue; }
            r6 = "installed";
            if (r8 === r6) { block = 679; continue; }
            r6 = "kept";
            if (r8 === r6) { block = 679; continue; }
            r6 = "removed";
            if (r8 === r6) { block = 667; continue; }
            r31 = [];
            block = 764; continue;
          case 667:
            r31 = ["restore"];
            block = 764; continue;
          case 679:
            r31 = ["undo"];
            block = 764; continue;
          case 691:
            r31 = ["dismiss", "create"];
            block = 764; continue;
          case 703:
            r31 = ["dismiss", "cancel"];
            block = 764; continue;
          case 715:
            r31 = ["dismiss", "create"];
            block = 764; continue;
          case 727:
            if (r8 === r1) { block = 754; continue; }
            r7 = r19[9];
            r6 = r7.has;
            r6 = Reflect.apply(r6, r7, [r8]);
            if (r6) { block = 754; continue; }
            r31 = [];
            block = 764; continue;
          case 754:
            r31 = ["dismiss", "enable"];
          case 764:
            block = 770; continue;
          case 766:
            r31 = [];
          case 770:
            r6 = H.scope(r26);
            r7 = r19[2];
            r8 = r7.default;
            r7 = make34720(r6);
            r7 = Reflect.apply(r8, r1, [r7]);
            r6[0] = r7;
            r6 = make34721(r6);
            r26[11] = r6;
            r3 = r5 == r14;
            r6 = void 0;
            if (r3) { block = 823; continue; }
            r6 = r5.reason;
          case 823:
            r35 = void 0;
            if (!r6) { block = 847; continue; }
            r5 = r5.phase;
            r35 = void 0;
            if (r5) { block = 847; continue; }
            r5 = "actionCard.verb.refused";
            r35 = Reflect.apply(r29, r1, [r5]);
          case 847:
            r20 = r19[6];
            r7 = r20.jsxs;
            r10 = r19[4];
            r6 = r10.View;
            r5 = {style: null, accessibilityLabel: null, children: null};
            r8 = r25.stack;
            r5.style = r8;
            r8 = r22.title;
            r5.accessibilityLabel = r8;
            r12 = r20.jsxs;
            r9 = r10.View;
            r8 = {style: null, children: null};
            r15 = r25.card;
            r13 = [];
            r13[0] = r15;
            r15 = {borderColor: null, backgroundColor: null};
            r17 = r27.border;
            r15.borderColor = r17;
            r17 = r27.cardBg;
            r15.backgroundColor = r17;
            r13[1] = r15;
            r8.style = r13;
            r17 = r20.jsx;
            r15 = r10.View;
            r13 = {style: null, children: null};
            r21 = r25.leading;
            r18 = [];
            r18[0] = r21;
            r21 = {borderColor: null};
            r28 = r27.border;
            r21.borderColor = r28;
            r18[1] = r21;
            r13.style = r18;
            r28 = r20.jsx;
            r18 = r23[10];
            r18 = Reflect.apply(r24, r1, [r18]);
            r21 = r18.IconDocOutline16;
            r18 = {size: 18, color: null};
            r32 = r27.textMuted;
            r18.color = r32;
            r18 = Reflect.apply(r28, r1, [r21, r18]);
            r13.children = r18;
            r15 = Reflect.apply(r17, r1, [r15, r13]);
            r13 = [];
            r13[0] = r15;
            r18 = r20.jsxs;
            r17 = r10.View;
            r15 = {style: null, children: null};
            r21 = r25.body;
            r15.style = r21;
            r32 = r20.jsx;
            r19 = r19[5];
            r28 = r19.default;
            r21 = {selectable: true, style: null, children: null};
            r36 = r25.title;
            r33 = [];
            r33[0] = r36;
            r36 = {color: null};
            r37 = r27.text;
            r36.color = r37;
            r33[1] = r36;
            r21.style = r33;
            r33 = r22.title;
            r21.children = r33;
            r28 = Reflect.apply(r32, r1, [r28, r21]);
            r21 = [];
            r21[0] = r28;
            r33 = r20.jsx;
            r32 = r19.default;
            r28 = {selectable: true, style: null, children: null};
            r37 = r25.meta;
            r36 = [];
            r36[0] = r37;
            r37 = {color: null};
            r38 = r27.textMuted;
            r37.color = r38;
            r36[1] = r37;
            r28.style = r36;
            r36 = r22.brief;
            r28.children = r36;
            r28 = Reflect.apply(r33, r1, [r32, r28]);
            r21[1] = r28;
            r33 = r20.jsx;
            r32 = r19.default;
            r28 = {selectable: true, style: null, children: null};
            r37 = r25.meta;
            r36 = [];
            r36[0] = r37;
            r37 = {color: null};
            r38 = r27.textSecondary;
            r37.color = r38;
            r36[1] = r37;
            r28.style = r36;
            r36 = {status: null};
            r36.status = r34;
            r34 = "actionCard.status";
            r34 = Reflect.apply(r29, r1, [r34, r36]);
            r28.children = r34;
            r28 = Reflect.apply(r33, r1, [r32, r28]);
            r21[2] = r28;
            r32 = r31.length;
            r0 = 0;
            r28 = null;
            if (!(r32 === r0)) { block = 1420; continue; }
            r34 = r20.jsx;
            r33 = r19.default;
            r32 = {style: null, children: null};
            r37 = r25.meta;
            r36 = [];
            r36[0] = r37;
            r37 = {color: null};
            r38 = r27.textMuted;
            r37.color = r38;
            r36[1] = r37;
            r32.style = r36;
            r36 = "actionCard.computer";
            r36 = Reflect.apply(r29, r1, [r36]);
            r32.children = r36;
            r28 = Reflect.apply(r34, r1, [r33, r32]);
          case 1420:
            r21[3] = r28;
            r28 = null;
            if (r35 === r1) { block = 1493; continue; }
            r34 = r20.jsx;
            r33 = r19.default;
            r32 = {style: null, children: null};
            r37 = r25.meta;
            r36 = [];
            r36[0] = r37;
            r37 = {color: null};
            r38 = r27.textSecondary;
            r37.color = r38;
            r36[1] = r37;
            r32.style = r36;
            r32.children = r35;
            r28 = Reflect.apply(r34, r1, [r33, r32]);
          case 1493:
            r21[4] = r28;
            r28 = null;
            if (!r30) { block = 1574; continue; }
            r33 = r20.jsx;
            r32 = r19.default;
            r30 = {style: null, children: null};
            r35 = r25.meta;
            r34 = [];
            r34[0] = r35;
            r35 = {color: null};
            r36 = r27.textSecondary;
            r35.color = r36;
            r34[1] = r35;
            r30.style = r34;
            r34 = "actionCard.submitFailed";
            r34 = Reflect.apply(r29, r1, [r34]);
            r30.children = r34;
            r28 = Reflect.apply(r33, r1, [r32, r30]);
          case 1574:
            r21[5] = r28;
            r15.children = r21;
            r15 = Reflect.apply(r18, r1, [r17, r15]);
            r13[1] = r15;
            r15 = r31.length;
            r3 = r15 > r0;
            r15 = null;
            if (!r3) { block = 1657; continue; }
            r21 = r20.jsx;
            r18 = r10.View;
            r17 = {style: null, children: null};
            r28 = r25.stack;
            r17.style = r28;
            r30 = r31.map;
            r28 = make28230(r26);
            r28 = Reflect.apply(r30, r31, [r28]);
            r17.children = r28;
            r15 = Reflect.apply(r21, r1, [r18, r17]);
          case 1657:
            r13[2] = r15;
            r21 = r20.jsx;
            r18 = r10.Pressable;
            r15 = {onPress: null, accessibilityRole: "button", accessibilityState: null, accessibilityLabel: null, style: null, children: null};
            r17 = make28231(r26);
            r15.onPress = r17;
            r17 = {expanded: null};
            r17.expanded = r11;
            r15.accessibilityState = r17;
            r17 = "actionCard.details";
            r28 = r17;
            if (!r11) { block = 1718; continue; }
            r28 = "actionCard.collapse";
          case 1718:
            r28 = Reflect.apply(r29, r1, [r28]);
            r15.accessibilityLabel = r28;
            r26 = make28232(r26);
            r15.style = r26;
            r30 = r20.jsx;
            r28 = r19.default;
            r26 = {style: null, children: null};
            r32 = r25.openLink;
            r31 = [];
            r31[0] = r32;
            r32 = {color: null};
            r33 = r27.accent;
            r32.color = r33;
            r31[1] = r32;
            r26.style = r31;
            r31 = r17;
            if (!r11) { block = 1799; continue; }
            r31 = "actionCard.collapse";
          case 1799:
            r31 = Reflect.apply(r29, r1, [r31]);
            r26.children = r31;
            r26 = Reflect.apply(r30, r1, [r28, r26]);
            r15.children = r26;
            r15 = Reflect.apply(r21, r1, [r18, r15]);
            r13[3] = r15;
            r8.children = r13;
            r9 = Reflect.apply(r12, r1, [r9, r8]);
            r8 = [];
            r8[0] = r9;
            r9 = null;
            if (!r11) { block = 2309; continue; }
            r12 = r20.jsxs;
            r11 = r10.ScrollView;
            r10 = {style: null, contentContainerStyle: null, nestedScrollEnabled: true, showsVerticalScrollIndicator: false, children: null};
            r15 = r25.planBody;
            r13 = [];
            r13[0] = r15;
            r15 = {maxHeight: null};
            r15.maxHeight = r16;
            r13[1] = r15;
            r10.style = r13;
            r13 = r25.planBodyContent;
            r10.contentContainerStyle = r13;
            r16 = r20.jsx;
            r15 = r19.default;
            r13 = {style: null, children: null};
            r21 = r25.title;
            r18 = [];
            r18[0] = r21;
            r21 = {color: null};
            r26 = r27.text;
            r21.color = r26;
            r18[1] = r21;
            r13.style = r18;
            r17 = Reflect.apply(r29, r1, [r17]);
            r13.children = r17;
            r15 = Reflect.apply(r16, r1, [r15, r13]);
            r13 = [];
            r13[0] = r15;
            r17 = r20.jsx;
            r16 = r19.default;
            r15 = {selectable: true, style: null, children: null};
            r21 = r25.meta;
            r18 = [];
            r18[0] = r21;
            r21 = {color: null};
            r26 = r27.textSecondary;
            r21.color = r26;
            r18[1] = r21;
            r15.style = r18;
            r18 = r23[9];
            r18 = Reflect.apply(r24, r1, [r18]);
            r21 = r18.actionCardFields;
            r18 = r22.details;
            r18 = Reflect.apply(r21, r1, [r18]);
            r15.children = r18;
            r15 = Reflect.apply(r17, r1, [r16, r15]);
            r13[1] = r15;
            r15 = r22.data;
            r14 = null;
            if (!r15) { block = 2295; continue; }
            r17 = r20.jsxs;
            r16 = r20.Fragment;
            r15 = {children: null};
            r26 = r20.jsx;
            r21 = r19.default;
            r18 = {style: null, children: null};
            r30 = r25.title;
            r28 = [];
            r28[0] = r30;
            r30 = {color: null};
            r31 = r27.text;
            r30.color = r31;
            r28[1] = r30;
            r18.style = r28;
            r28 = "actionCard.result";
            r28 = Reflect.apply(r29, r1, [r28]);
            r18.children = r28;
            r21 = Reflect.apply(r26, r1, [r21, r18]);
            r18 = [];
            r18[0] = r21;
            r21 = r20.jsx;
            r20 = r19.default;
            r19 = {selectable: true, style: null, children: null};
            r26 = r25.meta;
            r25 = [];
            r25[0] = r26;
            r26 = {color: null};
            r27 = r27.textSecondary;
            r26.color = r27;
            r25[1] = r26;
            r19.style = r25;
            r23 = r23[9];
            r23 = Reflect.apply(r24, r1, [r23]);
            r23 = r23.actionCardFields;
            r22 = r22.data;
            r22 = Reflect.apply(r23, r1, [r22]);
            r19.children = r22;
            r19 = Reflect.apply(r21, r1, [r20, r19]);
            r18[1] = r19;
            r15.children = r18;
            r14 = Reflect.apply(r17, r1, [r16, r15]);
          case 2295:
            r13[2] = r14;
            r10.children = r13;
            r9 = Reflect.apply(r12, r1, [r11, r10]);
          case 2309:
            r8[1] = r9;
            r5.children = r8;
            r5 = Reflect.apply(r7, r1, [r6, r5]);
            return r5;
        }
      }
    }, env);
  }

  // F28230
  function make28230(env) {
    return H.capture(function fn28230(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      r15 = env;
      r8 = H.scope(env);
      r5 = arg1;
      r8[0] = r5;
      r6 = env.p;
      r7 = r6[6];
      r4 = r7.jsx;
      r2 = r6[4];
      r3 = r2.Pressable;
      r2 = {onPress: null, disabled: null, accessibilityRole: "button", accessibilityLabel: null, style: null, children: null};
      r8 = make34722(r8);
      r2.onPress = r8;
      r13 = r15[7];
      r0 = void 0;
      r1 = r13 !== r0;
      r2.disabled = r1;
      r10 = r15[3];
      r11 = globalThis;
      r8 = H.globalValue("HermesInternal");
      r8 = r8.concat;
      r12 = "actionCard.verb.";
      r8 = Reflect.apply(r8, r12, [r5]);
      r8 = Reflect.apply(r10, r0, [r8]);
      r2.accessibilityLabel = r8;
      r8 = make34723(r15);
      r2.style = r8;
      r8 = r7.jsx;
      r6 = r6[5];
      r7 = r6.default;
      r6 = {style: null, children: null};
      r9 = r15[1];
      r14 = r9.openLink;
      r9 = [];
      r9[0] = r14;
      r14 = {color: null};
      r15 = r15[4];
      r15 = r15.accent;
      r14.color = r15;
      r9[1] = r14;
      r6.style = r9;
      r9 = "actionCard.verb.working";
      if (!(r13 === r5)) {
        r11 = H.globalValue("HermesInternal");
        r11 = r11.concat;
        r9 = Reflect.apply(r11, r12, [r5]);
      }
      r9 = Reflect.apply(r10, r0, [r9]);
      r6.children = r9;
      r6 = Reflect.apply(r8, r0, [r7, r6]);
      r2.children = r6;
      r2 = Reflect.apply(r4, r0, [r3, r2, r5]);
      return r2;
    }, env);
  }

  // F28231 · onPress
  function make28231(env) {
    return H.capture(function onPress() {
      const value = env[6];
      const value2 = env[5];
      const value3 = !value2;
      return value(value3);
    }, env);
  }

  // F28232 · style
  function make28232(env) {
    return H.capture(function style(arg1) {
      var r0, r1;
      r0 = arg1;
      r0 = r0.pressed;
      if (r0) {
        r1 = env;
        r1 = r1[1];
        r0 = r1.pressed;
      }
      return r0;
    }, env);
  }

  // F34720
  function make34720(env) {
    return H.capture(function fn34720(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make37741(scope));
    }, env);
  }

  // F34721 · run
  function make34721(env) {
    return H.capture(function run(arg1) {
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

  // F34722 · onPress
  function make34722(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[11];
      const value2 = env[0];
      value(value2);
      return void 0;
    }, env);
  }

  // F34723 · style
  function make34723(env) {
    return H.capture(function style(arg1) {
      var r0, r1;
      r0 = arg1;
      r0 = r0.pressed;
      if (r0) {
        r1 = env;
        r1 = r1[1];
        r0 = r1.pressed;
      }
      return r0;
    }, env);
  }

  // F37741 · ?anon_0_
  function make37741(env) {
    return H.capture(function fn37741(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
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
              if (r0 === r4) { block = 706; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r18 = r2;
              r7 = 3;
              r5 = 1;
              r17 = 0;
              r16 = void 0;
              r15 = env.p;
              r14 = r15.p;
              r13 = false;
              r12 = null;
              r11 = true;
              r10 = "settled";
              r9 = "unconfirmed";
              r8 = "refused";
              if (r18 === r7) { block = 672; continue; }
            case 73:
              handler = 624;
              r2 = r4;
              r1[6] = r4;
              r18 = r1[5];
              if (r17 === r18) { block = 468; continue; }
              if (r5 === r18) { block = 438; continue; }
              if (r4 === r18) { block = 377; continue; }
              if (r3 === r5) { block = 368; continue; }
              if (r3 === r4) { block = 328; continue; }
              r18 = r1[1];
              r18[0] = r0;
              r19 = r18[0];
              if (r19 === r16) { block = 305; continue; }
              r18 = r18[0];
              r18 = r18.status;
              if (r18 === r8) { block = 263; continue; }
              r18 = r1[1];
              r18 = r18[0];
              r18 = r18.status;
              if (r18 === r9) { block = 263; continue; }
              r18 = r1[1];
              r18 = r18[0];
              r18 = r18.status;
              if (!(r18 === r10)) { block = 322; continue; }
              r18 = r1[1];
              r18 = r18[0];
              r18 = r18.decision;
              r18 = r18.phase;
              if (!(typeof r18 === "string")) { block = 322; continue; }
              r20 = r1[1];
              r18 = r1[2];
              r18 = r18.p;
              r19 = r18[9];
              r18 = {phase: null};
              r20 = r20[0];
              r20 = r20.decision;
              r20 = r20.phase;
              r18.phase = r20;
              r18 = Reflect.apply(r19, r16, [r18]);
              block = 322; continue;
            case 263:
              handler = 624;
              r20 = r1[1];
              r18 = r1[2];
              r18 = r18.p;
              r19 = r18[9];
              r18 = {reason: null};
              r20 = r20[0];
              r20 = r20.reason;
              r18.reason = r20;
              r18 = Reflect.apply(r19, r16, [r18]);
              block = 322; continue;
            case 305:
              handler = 624;
              r18 = r1[2];
              r18 = r18.p;
              r18 = r18[10];
              r18 = Reflect.apply(r18, r16, [r11]);
            case 322:
              handler = 624;
              r1[4] = r5;
              block = 398; continue;
            case 328:
              handler = 624;
              r1[4] = r17;
              r18 = r1[2];
              r18 = r18.p;
              r18 = r18[8];
              r18 = Reflect.apply(r18, r16, [r16]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 368:
              handler = 624;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 377:
              handler = 624;
              r18 = r1[2];
              r1[4] = r5;
              r18 = r18.p;
              r18 = r18[10];
              r18 = Reflect.apply(r18, r16, [r11]);
            case 398:
              handler = 624;
              r1[4] = r17;
              r18 = r1[2];
              r18 = r18.p;
              r18 = r18[8];
              r18 = Reflect.apply(r18, r16, [r16]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r18 = {value: void 0, done: true};
              return r18;
            case 438:
              handler = 624;
              r19 = r1[2];
              r18 = r1[3];
              r6 = r18;
              r1[4] = r17;
              r19 = r19.p;
              r19 = r19[8];
              r19 = Reflect.apply(r19, r16, [r16]);
              throw r18;
            case 468:
              handler = 624;
              if (r3 === r5) { block = 615; continue; }
              if (r3 === r4) { block = 596; continue; }
              r1[2] = r15;
              r18 = H.scope(null);
              r1[1] = r18;
              r21 = r1[0];
              r18[0] = r16;
              r18 = r14[8];
              r18 = Reflect.apply(r18, r16, [r21]);
              r18 = r14[10];
              r18 = Reflect.apply(r18, r16, [r13]);
              r18 = r14[9];
              r18 = Reflect.apply(r18, r16, [r16]);
              r1[4] = r4;
              r20 = r14[2];
              r18 = r20 == r12;
              r19 = void 0;
              if (r18) { block = 569; continue; }
              r18 = r15.p.p;
              r22 = r18[10];
              r18 = r14[0];
              r18 = Reflect.apply(r22, r16, [r18, r21]);
              r19 = Reflect.apply(r20, r16, [r21, r18]);
            case 569:
              handler = 624;
              r1[5] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 596:
              handler = 624;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 615:
              handler = 624;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 624:
              handler = -1;
              r18 = caught;
              r6 = r18;
              r1[3] = r18;
              r18 = r1[4];
              if (r17 === r18) { block = 663; continue; }
              if (r5 === r18) { block = 654; continue; }
              r1[5] = r4;
              block = 73; continue;
            case 654:
              handler = -1;
              r1[5] = r5;
              block = 73; continue;
            case 663:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 672:
              handler = -1;
              if (r3 === r5) { block = 704; continue; }
              if (r3 === r4) { block = 692; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 692:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 704:
              handler = -1;
              throw r0;
            case 706:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r24 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r24);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2647(void 0);
};
