// Metro 2942 · useLocalChatPageRuntime
module.exports = function(H) {
  // F2943
  function make2943(env) {
    return H.capture(function module2942(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[7] = make18944(scope);
      scope[8] = make18945(scope);
      scope[9] = make18946(scope);
      scope[10] = make18947(scope);
      scope[11] = make18948(scope);
      scope[12] = make18949(scope);
      scope[13] = make18950(scope);
      scope[14] = make18951(scope);
      scope[15] = make18952(scope);
      scope[16] = make18953(scope);
      scope[17] = make18954(scope);
      scope[18] = make18955(scope);
      scope[19] = make18956(scope);
      scope[20] = make18957(scope);
      scope[21] = make18958(scope);
      scope[22] = make18959(scope);
      scope[23] = make18960(void 0);
      scope[24] = make18961(scope);
      scope[25] = make18962(scope);
      scope[26] = make18963(scope);
      scope[27] = make18964(scope);
      scope[28] = make18965(scope);
      scope[29] = make18966(scope);
      scope[30] = make18967(scope);
      scope[31] = make18968(scope);
      scope[32] = make18969(scope);
      scope[33] = make18970(scope);
      scope[34] = make18971(void 0);
      scope[35] = make18972(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useLocalChatPageRuntime = make18943(scope);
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
      const value9 = {team: null, parentAvailable: false};
      scope[5] = value9;
      scope[6] = make18973(void 0);
      return void 0;
    }, env);
  }

  // F18943 · useLocalChatPageRuntime
  function make18943(env) {
    return H.capture(function useLocalChatPageRuntime(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r21 = env;
            r36 = H.scope(env);
            r6 = arg1;
            r11 = r21[0];
            r9 = r21[1];
            r7 = r9[5];
            r1 = void 0;
            r7 = Reflect.apply(r11, r1, [r7]);
            r7 = r7.c;
            r0 = 60;
            r8 = Reflect.apply(r7, r1, [r0]);
            r14 = r6.local;
            r36[0] = r14;
            r7 = r6.chat;
            r36[1] = r7;
            r6 = r9[6];
            r6 = Reflect.apply(r11, r1, [r6]);
            r6 = r6.useT;
            r10 = Reflect.apply(r6, r1, []);
            r36[2] = r10;
            r6 = r9[7];
            r6 = Reflect.apply(r11, r1, [r6]);
            r6 = r6.useDialog;
            r6 = Reflect.apply(r6, r1, []);
            r34 = r6.confirm;
            r36[3] = r34;
            r6 = r9[8];
            r6 = Reflect.apply(r11, r1, [r6]);
            r12 = r6.useResolvedChatTarget;
            r6 = r14.chatId;
            r26 = Reflect.apply(r12, r1, [r6]);
            r36[4] = r26;
            r30 = r21[3];
            r6 = r30.useState;
            r3 = false;
            r12 = Reflect.apply(r6, r1, [r3]);
            r13 = r12;
            r6 = H.begin(r13);
            r12 = r13;
            step = H.next(r6); if (step) { r15 = step.value; } else { r6 = r15 = void 0; };
            r12 = r6;
            r4 = r12 === r1;
            r12 = void 0;
            if (r4) { block = 186; continue; }
            r12 = r15;
          case 186:
            r32 = void 0;
            if (r4) { block = 216; continue; }
            step = H.next(r6); if (step) { r13 = step.value; } else { r6 = r13 = void 0; };
            r15 = r6;
            r2 = r15 === r1;
            r32 = void 0;
            r4 = r2;
            if (r2) { block = 216; continue; }
            r32 = r13;
            r4 = r2;
          case 216:
            r36[5] = r32;
            if (r4) { block = 226; continue; }
            H.close(r6, false);
          case 226:
            r6 = r30.useState;
            r4 = null;
            r13 = Reflect.apply(r6, r1, [r4]);
            r15 = r13;
            r6 = H.begin(r15);
            r13 = r15;
            step = H.next(r6); if (step) { r13 = step.value; } else { r6 = r13 = void 0; };
            r16 = r6;
            r2 = r16 === r1;
            r33 = void 0;
            if (r2) { block = 266; continue; }
            r33 = r13;
          case 266:
            r13 = void 0;
            if (r2) { block = 296; continue; }
            step = H.next(r6); if (step) { r15 = step.value; } else { r6 = r15 = void 0; };
            r16 = r6;
            r5 = r16 === r1;
            r13 = void 0;
            r2 = r5;
            if (r5) { block = 296; continue; }
            r13 = r15;
            r2 = r5;
          case 296:
            r36[6] = r13;
            if (r2) { block = 306; continue; }
            H.close(r6, false);
          case 306:
            r6 = r30.useState;
            r15 = Reflect.apply(r6, r1, [r3]);
            r13 = r15;
            r6 = H.begin(r13);
            r15 = r13;
            step = H.next(r6); if (step) { r15 = step.value; } else { r6 = r15 = void 0; };
            r16 = r6;
            r2 = r16 === r1;
            r16 = void 0;
            if (r2) { block = 344; continue; }
            r16 = r15;
          case 344:
            r25 = void 0;
            if (r2) { block = 374; continue; }
            step = H.next(r6); if (step) { r13 = step.value; } else { r6 = r13 = void 0; };
            r15 = r6;
            r5 = r15 === r1;
            r25 = void 0;
            r2 = r5;
            if (r5) { block = 374; continue; }
            r25 = r13;
            r2 = r5;
          case 374:
            if (r2) { block = 380; continue; }
            H.close(r6, false);
          case 380:
            r6 = r30.useState;
            r15 = Reflect.apply(r6, r1, [r3]);
            r13 = r15;
            r6 = H.begin(r13);
            r15 = r13;
            step = H.next(r6); if (step) { r15 = step.value; } else { r6 = r15 = void 0; };
            r17 = r6;
            r2 = r17 === r1;
            r19 = void 0;
            if (r2) { block = 418; continue; }
            r19 = r15;
          case 418:
            r24 = void 0;
            if (r2) { block = 448; continue; }
            step = H.next(r6); if (step) { r13 = step.value; } else { r6 = r13 = void 0; };
            r15 = r6;
            r5 = r15 === r1;
            r24 = void 0;
            r2 = r5;
            if (r5) { block = 448; continue; }
            r24 = r13;
            r2 = r5;
          case 448:
            if (r2) { block = 454; continue; }
            H.close(r6, false);
          case 454:
            r6 = r30.useState;
            r15 = Reflect.apply(r6, r1, [r3]);
            r13 = r15;
            r6 = H.begin(r13);
            r15 = r13;
            step = H.next(r6); if (step) { r15 = step.value; } else { r6 = r15 = void 0; };
            r17 = r6;
            r3 = r17 === r1;
            r20 = void 0;
            if (r3) { block = 492; continue; }
            r20 = r15;
          case 492:
            r23 = void 0;
            if (r3) { block = 522; continue; }
            step = H.next(r6); if (step) { r13 = step.value; } else { r6 = r13 = void 0; };
            r15 = r6;
            r2 = r15 === r1;
            r23 = void 0;
            r3 = r2;
            if (r2) { block = 522; continue; }
            r23 = r13;
            r3 = r2;
          case 522:
            if (r3) { block = 528; continue; }
            H.close(r6, false);
          case 528:
            r6 = r30.useRef;
            r29 = Reflect.apply(r6, r1, [r4]);
            r15 = r8[0];
            r6 = globalThis;
            r17 = H.globalValue("Symbol");
            r13 = r17.for;
            r27 = "react.memo_cache_sentinel";
            r13 = Reflect.apply(r13, r17, [r27]);
            if (r15 === r13) { block = 574; continue; }
            r31 = r8[0];
            block = 588; continue;
          case 574:
            r13 = make29772(r36);
            r0 = 0;
            r8[r0] = r13;
            r31 = r13;
          case 588:
            r22 = r21[6];
            r13 = r9[9];
            r13 = Reflect.apply(r11, r1, [r13]);
            r13 = r13.useBookmarks;
            r15 = Reflect.apply(r13, r1, []);
            r13 = r8[1];
            if (!(r13 === r15)) { block = 625; continue; }
            r17 = r8[2];
            block = 691; continue;
          case 625:
            r28 = H.globalValue("Set");
            r18 = r15.filter;
            r13 = r21[35];
            r35 = Reflect.apply(r18, r15, [r13]);
            r18 = r35.map;
            r13 = r21[34];
            r40 = Reflect.apply(r18, r35, [r13]);
            r18 = void 0;
            r41 = r18;
            r13 = Reflect.construct(r28, [r40]);
            r13 = H.isObject(r13) ? r13 : r18;
            r0 = 1;
            r8[r0] = r15;
            r0 = 2;
            r8[r0] = r13;
            r17 = r13;
          case 691:
            r36[7] = r17;
            r15 = r8[3];
            r18 = H.globalValue("Symbol");
            r13 = r18.for;
            r13 = Reflect.apply(r13, r18, [r27]);
            if (r15 === r13) { block = 725; continue; }
            r15 = r8[3];
            block = 756; continue;
          case 725:
            r13 = H.globalValue("WeakMap");
            r18 = void 0;
            r41 = r18;
            r13 = Reflect.construct(r13, []);
            r13 = H.isObject(r13) ? r13 : r18;
            r0 = 3;
            r8[r0] = r13;
            r15 = r13;
          case 756:
            r13 = r30.useRef;
            r13 = Reflect.apply(r13, r1, [r15]);
            r36[8] = r13;
            r13 = r8[4];
            if (!(r13 === r7)) { block = 808; continue; }
            r13 = r8[5];
            if (!(r13 === r17)) { block = 808; continue; }
            r13 = r8[6];
            if (!(r13 === r14)) { block = 808; continue; }
            r13 = r8[7];
            if (!(r13 === r10)) { block = 808; continue; }
            r15 = r8[8];
            block = 851; continue;
          case 808:
            r13 = make29773(r36);
            r0 = 4;
            r8[r0] = r7;
            r0 = 5;
            r8[r0] = r17;
            r0 = 6;
            r8[r0] = r14;
            r0 = 7;
            r8[r0] = r10;
            r0 = 8;
            r8[r0] = r13;
            r15 = r13;
          case 851:
            r13 = r8[9];
            if (!(r13 === r26)) { block = 869; continue; }
            r13 = r8[10];
            r14 = r8[11];
            block = 959; continue;
          case 869:
            r17 = "";
            if (!r26) { block = 907; continue; }
            r18 = r9[13];
            r18 = Reflect.apply(r11, r1, [r18]);
            r35 = r18.modelDisplayNameFor;
            r28 = r26.channel;
            r18 = r26.model;
            r17 = Reflect.apply(r35, r1, [r28, r18]);
          case 907:
            r18 = void 0;
            if (!r17) { block = 932; continue; }
            r28 = r9[14];
            r28 = Reflect.apply(r11, r1, [r28]);
            r28 = r28.modelReleaseBadge;
            r18 = Reflect.apply(r28, r1, [r17]);
          case 932:
            r0 = 9;
            r8[r0] = r26;
            r0 = 10;
            r8[r0] = r17;
            r0 = 11;
            r8[r0] = r18;
            r14 = r18;
            r13 = r17;
          case 959:
            r3 = r26 == r4;
            r18 = void 0;
            if (r3) { block = 974; continue; }
            r18 = r26.reasoningEffort;
          case 974:
            r17 = r8[12];
            if (!(r17 === r7)) { block = 1004; continue; }
            r17 = r8[13];
            if (!(r17 === r34)) { block = 1004; continue; }
            r17 = r8[14];
            if (!(r17 === r10)) { block = 1004; continue; }
            r17 = r8[15];
            block = 1070; continue;
          case 1004:
            r28 = H.scope(r36);
            r35 = r21[2];
            r37 = r35.default;
            r35 = make35526(r28);
            r35 = Reflect.apply(r37, r1, [r35]);
            r28[0] = r35;
            r28 = make35527(r28);
            r0 = 12;
            r8[r0] = r7;
            r0 = 13;
            r8[r0] = r34;
            r0 = 14;
            r8[r0] = r10;
            r0 = 15;
            r8[r0] = r28;
            r17 = r28;
          case 1070:
            r28 = r30.useState;
            r28 = Reflect.apply(r28, r1, [r1]);
            r37 = r28;
            r34 = H.begin(r37);
            r28 = r37;
            step = H.next(r34); if (step) { r35 = step.value; } else { r34 = r35 = void 0; };
            r28 = r34;
            r3 = r28 === r1;
            r28 = void 0;
            if (r3) { block = 1108; continue; }
            r28 = r35;
          case 1108:
            r35 = void 0;
            if (r3) { block = 1138; continue; }
            step = H.next(r34); if (step) { r37 = step.value; } else { r34 = r37 = void 0; };
            r38 = r34;
            r2 = r38 === r1;
            r35 = void 0;
            r3 = r2;
            if (r2) { block = 1138; continue; }
            r35 = r37;
            r3 = r2;
          case 1138:
            r36[9] = r35;
            if (r3) { block = 1148; continue; }
            H.close(r34, false);
          case 1148:
            r34 = r8[16];
            if (!(r34 === r26)) { block = 1166; continue; }
            r35 = r8[17];
            r34 = r8[18];
            block = 1206; continue;
          case 1166:
            r36 = make29774(r36);
            r37 = [];
            r37[0] = r26;
            r0 = 16;
            r8[r0] = r26;
            r0 = 17;
            r8[r0] = r36;
            r0 = 18;
            r8[r0] = r37;
            r34 = r37;
            r35 = r36;
          case 1206:
            r30 = r30.useEffect;
            r30 = Reflect.apply(r30, r1, [r35, r34]);
            r34 = r8[19];
            r30 = r7.messages;
            if (!(r34 === r30)) { block = 1236; continue; }
            r30 = r8[20];
            block = 1283; continue;
          case 1236:
            r34 = r9[16];
            r34 = Reflect.apply(r11, r1, [r34]);
            r35 = r34.localSessionStats;
            r34 = r7.messages;
            r34 = Reflect.apply(r35, r1, [r34]);
            r35 = r7.messages;
            r0 = 19;
            r8[r0] = r35;
            r0 = 20;
            r8[r0] = r34;
            r30 = r34;
          case 1283:
            r9 = r9[16];
            r9 = Reflect.apply(r11, r1, [r9]);
            r9 = r9.localContextTokens;
            r7 = r7.messages;
            r9 = Reflect.apply(r9, r1, [r7]);
            r7 = r8[21];
            if (!(r7 === r30)) { block = 1338; continue; }
            r7 = r8[22];
            if (!(r7 === r28)) { block = 1338; continue; }
            r7 = r8[23];
            if (!(r7 === r9)) { block = 1338; continue; }
            r11 = r8[24];
            block = 1419; continue;
          case 1338:
            r7 = r30;
            if (!r28) { block = 1388; continue; }
            r0 = 0;
            r7 = r30;
            if (!(r9 > r0)) { block = 1388; continue; }
            r34 = {};
            r40 = r34;
            r39 = r30;
            r35 = H.spread(r40, r39);
            r35 = {contextWindow: null, pressureTokens: null};
            r35.contextWindow = r28;
            r35.pressureTokens = r9;
            H.own(r34, "contextPressure", r35);
            r7 = r34;
          case 1388:
            r0 = 21;
            r8[r0] = r30;
            r0 = 22;
            r8[r0] = r28;
            r0 = 23;
            r8[r0] = r9;
            r0 = 24;
            r8[r0] = r7;
            r11 = r7;
          case 1419:
            r3 = r26 == r4;
            r30 = void 0;
            if (r3) { block = 1438; continue; }
            r7 = r26.channel;
            r30 = r7.id;
          case 1438:
            if (!(r30 == r4)) { block = 1446; continue; }
            r30 = "";
          case 1446:
            r3 = r26 == r4;
            r28 = void 0;
            if (r3) { block = 1460; continue; }
            r28 = r26.model;
          case 1460:
            if (!(r28 == r4)) { block = 1468; continue; }
            r28 = "";
          case 1468:
            r7 = r8[25];
            if (!(r7 === r13)) { block = 1490; continue; }
            r7 = r8[26];
            if (!(r7 === r10)) { block = 1490; continue; }
            r9 = r8[27];
            block = 1529; continue;
          case 1490:
            r7 = r13;
            if (r7) { block = 1505; continue; }
            r34 = "chat.composer.modelDefault";
            r7 = Reflect.apply(r10, r1, [r34]);
          case 1505:
            r0 = 25;
            r8[r0] = r13;
            r0 = 26;
            r8[r0] = r10;
            r0 = 27;
            r8[r0] = r7;
            r9 = r7;
          case 1529:
            r10 = r8[28];
            r34 = H.globalValue("Symbol");
            r7 = r34.for;
            r7 = Reflect.apply(r7, r34, [r27]);
            if (r10 === r7) { block = 1559; continue; }
            r38 = r8[28];
            block = 1573; continue;
          case 1559:
            r7 = [];
            r0 = 28;
            r8[r0] = r7;
            r38 = r7;
          case 1573:
            r10 = r8[29];
            r34 = H.globalValue("Symbol");
            r7 = r34.for;
            r7 = Reflect.apply(r7, r34, [r27]);
            if (r10 === r7) { block = 1607; continue; }
            r37 = r8[29];
            r36 = r8[30];
            block = 1635; continue;
          case 1607:
            r7 = [];
            r10 = [];
            r0 = 29;
            r8[r0] = r7;
            r0 = 30;
            r8[r0] = r10;
            r36 = r10;
            r37 = r7;
          case 1635:
            r10 = r8[31];
            r34 = H.globalValue("Symbol");
            r7 = r34.for;
            r7 = Reflect.apply(r7, r34, [r27]);
            if (r10 === r7) { block = 1669; continue; }
            r35 = r8[31];
            r34 = r8[32];
            block = 1697; continue;
          case 1669:
            r7 = [];
            r10 = [];
            r0 = 31;
            r8[r0] = r7;
            r0 = 32;
            r8[r0] = r10;
            r34 = r10;
            r35 = r7;
          case 1697:
            r7 = r8[33];
            if (!(r7 === r18)) { block = 1762; continue; }
            r7 = r8[34];
            if (!(r7 === r14)) { block = 1762; continue; }
            r7 = r8[35];
            if (!(r7 === r12)) { block = 1762; continue; }
            r7 = r8[36];
            if (!(r7 === r33)) { block = 1762; continue; }
            r7 = r8[37];
            if (!(r7 === r30)) { block = 1762; continue; }
            r7 = r8[38];
            if (!(r7 === r28)) { block = 1762; continue; }
            r7 = r8[39];
            if (!(r7 === r9)) { block = 1762; continue; }
            r10 = r8[40];
            block = 1911; continue;
          case 1762:
            r7 = {currentProviderId: null, currentModelId: null, modelLabel: null, effortLabel: null, modelRoutable: true, setModelError: null, modelOpen: null, setModelOpen: null, setModelPane: null, openModelPicker: null, applyHostedSelection: null, liveModelBadge: null, liveModelBadgeTone: void 0, chipEffortColor: void 0, modelPickerAnchor: null, modelGroups: null, modelLoading: false, modelHydrating: false, modelPane: "root", visibleModelGroups: null, modelVendors: null, currentVendor: void 0, currentReasoning: void 0, effectiveEffort: void 0, effortChoices: null, optionRows: null, pickModel: null, pickEffort: null, pickOption: null};
            r7.currentProviderId = r30;
            r7.currentModelId = r28;
            r7.modelLabel = r9;
            r7.effortLabel = r18;
            r7.setModelError = r22;
            r7.modelOpen = r12;
            r7.setModelOpen = r32;
            r7.setModelPane = r22;
            r7.openModelPicker = r31;
            r7.applyHostedSelection = r22;
            r7.liveModelBadge = r14;
            r7.modelPickerAnchor = r33;
            r7.modelGroups = r38;
            r7.visibleModelGroups = r37;
            r7.modelVendors = r36;
            r7.effortChoices = r35;
            r7.optionRows = r34;
            r7.pickModel = r22;
            r7.pickEffort = r22;
            r7.pickOption = r22;
            r0 = 33;
            r8[r0] = r18;
            r0 = 34;
            r8[r0] = r14;
            r0 = 35;
            r8[r0] = r12;
            r0 = 36;
            r8[r0] = r33;
            r0 = 37;
            r8[r0] = r30;
            r0 = 38;
            r8[r0] = r28;
            r0 = 39;
            r8[r0] = r9;
            r0 = 40;
            r8[r0] = r7;
            r10 = r7;
          case 1911:
            r7 = r8[41];
            if (!(r7 === r26)) { block = 1925; continue; }
            r9 = r8[42];
            block = 1979; continue;
          case 1925:
            r7 = void 0;
            if (!r26) { block = 1962; continue; }
            r28 = {provider: null, model: null};
            r30 = r26.channel;
            r30 = r30.id;
            r28.provider = r30;
            r30 = r26.model;
            r28.model = r30;
            r7 = r28;
          case 1962:
            r0 = 41;
            r8[r0] = r26;
            r0 = 42;
            r8[r0] = r7;
            r9 = r7;
          case 1979:
            r26 = r8[43];
            r28 = H.globalValue("Symbol");
            r7 = r28.for;
            r7 = Reflect.apply(r7, r28, [r27]);
            if (r26 === r7) { block = 2009; continue; }
            r30 = r8[43];
            block = 2061; continue;
          case 2009:
            r7 = {exportOpen: false, setExportOpen: null, shareCard: null, setShareCard: null, fetchExportPage: null, exportTarget: null, handleSessionLogSaved: null, runLauncherCommand: null};
            r7.setExportOpen = r22;
            r7.setShareCard = r22;
            r26 = r21[26];
            r7.fetchExportPage = r26;
            r26 = r21[24];
            r7.handleSessionLogSaved = r26;
            r26 = r21[23];
            r7.runLauncherCommand = r26;
            r0 = 43;
            r8[r0] = r7;
            r30 = r7;
          case 2061:
            r26 = r8[44];
            r28 = H.globalValue("Symbol");
            r7 = r28.for;
            r7 = Reflect.apply(r7, r28, [r27]);
            if (r26 === r7) { block = 2091; continue; }
            r28 = r8[44];
            block = 2127; continue;
          case 2091:
            r7 = {cwd: void 0, presetOptions: null, presetSelected: void 0, presetSelectedId: void 0, presetMenuAnchor: null, setPresetMenuAnchor: null, pickPreset: null};
            r26 = [];
            r7.presetOptions = r26;
            r7.setPresetMenuAnchor = r22;
            r7.pickPreset = r22;
            r0 = 44;
            r8[r0] = r7;
            r28 = r7;
          case 2127:
            r7 = r8[45];
            r26 = H.globalValue("Symbol");
            r6 = r26.for;
            r6 = Reflect.apply(r6, r26, [r27]);
            if (r7 === r6) { block = 2161; continue; }
            r27 = r8[45];
            r26 = r8[46];
            block = 2189; continue;
          case 2161:
            r6 = [];
            r7 = [];
            r0 = 45;
            r8[r0] = r6;
            r0 = 46;
            r8[r0] = r7;
            r26 = r7;
            r27 = r6;
          case 2189:
            r6 = r8[47];
            if (!(r6 === r20)) { block = 2294; continue; }
            r6 = r8[48];
            if (!(r6 === r19)) { block = 2294; continue; }
            r6 = r8[49];
            if (!(r6 === r18)) { block = 2294; continue; }
            r6 = r8[50];
            if (!(r6 === r17)) { block = 2294; continue; }
            r6 = r8[51];
            if (!(r6 === r16)) { block = 2294; continue; }
            r6 = r8[52];
            if (!(r6 === r15)) { block = 2294; continue; }
            r6 = r8[53];
            if (!(r6 === r14)) { block = 2294; continue; }
            r6 = r8[54];
            if (!(r6 === r13)) { block = 2294; continue; }
            r6 = r8[55];
            if (!(r6 === r12)) { block = 2294; continue; }
            r6 = r8[56];
            if (!(r6 === r11)) { block = 2294; continue; }
            r6 = r8[57];
            if (!(r6 === r10)) { block = 2294; continue; }
            r6 = r8[58];
            if (!(r6 === r9)) { block = 2294; continue; }
            r6 = r8[59];
            block = 2630; continue;
          case 2294:
            r7 = {modelChrome: null, currentModelIdentity: null, liveModelLabel: null, effortLabel: null, modelRoutable: true, setModelError: null, modelOpen: null, setModelOpen: null, setModelPane: null, openModelPicker: null, liveModelBadge: null, liveModelBadgeTone: void 0, chipEffortColor: void 0, takeoverKind: null, submitQuestion: null, submitApproval: null, pendingPlanReview: null, planReviewBusy: false, answerPlanReview: null, shareExport: null, pendingAutoSendRef: null, sessionStats: null, goal: null, refreshStats: null, shownGoal: null, goalActionError: "", handleGoalAction: null, agentTeam: null, openTeamMember: null, openWorkflowMember: null, openTask: null, fetchDeliverableForCard: null, fetchDocAssetForCard: null, openChatFileLink: null, openExtension: null, presets: null, cwd: void 0, presetSelected: void 0, presetMenuAnchor: null, setPresetMenuAnchor: null, commandCatalog: null, skillCatalog: null, mentionResult: null, mentionLoading: false, handleMentionQuery: null, launcherOpen: null, setLauncherOpen: null, commandsOpen: null, setCommandsOpen: null, busySendOpen: null, setBusySendOpen: null, permissionPending: "", permission: void 0, permissionError: "", changePermission: null, planMode: void 0, exitPlanMode: null, globalPermission: null, handleForkFromMessage: null, handleAskSelection: null, handleRewriteSelection: null, handlePinSelection: null, handleRetryImage: null, handleResendFailed: null, messageExtras: null};
            r7.modelChrome = r10;
            r7.currentModelIdentity = r9;
            r7.liveModelLabel = r13;
            r7.effortLabel = r18;
            r7.setModelError = r22;
            r7.modelOpen = r12;
            r7.setModelOpen = r32;
            r7.setModelPane = r22;
            r7.openModelPicker = r31;
            r7.liveModelBadge = r14;
            r31 = r21[32];
            r7.submitQuestion = r31;
            r31 = r21[30];
            r7.submitApproval = r31;
            r31 = r21[28];
            r7.answerPlanReview = r31;
            r7.shareExport = r30;
            r7.pendingAutoSendRef = r29;
            r7.sessionStats = r11;
            r7.refreshStats = r22;
            r29 = r21[21];
            r7.handleGoalAction = r29;
            r29 = r21[5];
            r7.agentTeam = r29;
            r7.openTeamMember = r22;
            r7.openWorkflowMember = r22;
            r7.openTask = r22;
            r29 = r21[19];
            r7.fetchDeliverableForCard = r29;
            r29 = r21[17];
            r7.fetchDocAssetForCard = r29;
            r29 = r21[15];
            r7.openChatFileLink = r29;
            r7.openExtension = r22;
            r7.presets = r28;
            r7.setPresetMenuAnchor = r22;
            r7.commandCatalog = r27;
            r7.skillCatalog = r26;
            r7.handleMentionQuery = r22;
            r7.launcherOpen = r16;
            r7.setLauncherOpen = r25;
            r7.commandsOpen = r19;
            r7.setCommandsOpen = r24;
            r7.busySendOpen = r20;
            r7.setBusySendOpen = r23;
            r23 = r21[13];
            r7.changePermission = r23;
            r23 = r21[11];
            r7.exitPlanMode = r23;
            r7.handleForkFromMessage = r17;
            r7.handleAskSelection = r22;
            r7.handleRewriteSelection = r22;
            r7.handlePinSelection = r22;
            r22 = r21[9];
            r7.handleRetryImage = r22;
            r21 = r21[7];
            r7.handleResendFailed = r21;
            r7.messageExtras = r15;
            r0 = 47;
            r8[r0] = r20;
            r0 = 48;
            r8[r0] = r19;
            r0 = 49;
            r8[r0] = r18;
            r0 = 50;
            r8[r0] = r17;
            r0 = 51;
            r8[r0] = r16;
            r0 = 52;
            r8[r0] = r15;
            r0 = 53;
            r8[r0] = r14;
            r0 = 54;
            r8[r0] = r13;
            r0 = 55;
            r8[r0] = r12;
            r0 = 56;
            r8[r0] = r11;
            r0 = 57;
            r8[r0] = r10;
            r0 = 58;
            r8[r0] = r9;
            r0 = 59;
            r8[r0] = r7;
            r6 = r7;
          case 2630:
            return r6;
        }
      }
    }, env);
  }

  // F18944 · _temp14
  function make18944(env) {
    return H.capture(function _temp14() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[8];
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

  // F18945 · _temp15
  function make18945(env) {
    return H.capture(function _temp15() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make29775(r0);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[8] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F18946 · _temp13
  function make18946(env) {
    return H.capture(function _temp13() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[10];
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

  // F18947 · _temp16
  function make18947(env) {
    return H.capture(function _temp16() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make29776(r0);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[10] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F18948 · _temp12
  function make18948(env) {
    return H.capture(function _temp12() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[12];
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

  // F18949 · _temp17
  function make18949(env) {
    return H.capture(function _temp17() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make29777(r0);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[12] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F18950 · _temp11
  function make18950(env) {
    return H.capture(function _temp11() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[14];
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

  // F18951 · _temp18
  function make18951(env) {
    return H.capture(function _temp18() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make29778(r0);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[14] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F18952 · _temp10
  function make18952(env) {
    return H.capture(function _temp10() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[16];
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

  // F18953 · _temp19
  function make18953(env) {
    return H.capture(function _temp19() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make29779(r0);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[16] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F18954 · _temp1
  function make18954(env) {
    return H.capture(function _temp1() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[18];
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

  // F18955 · _temp20
  function make18955(env) {
    return H.capture(function _temp20() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make29780(r0);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[18] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F18956 · _temp0
  function make18956(env) {
    return H.capture(function _temp0() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[20];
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

  // F18957 · _temp21
  function make18957(env) {
    return H.capture(function _temp21() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make29781(r0);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[20] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F18958 · _temp9
  function make18958(env) {
    return H.capture(function _temp9() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[22];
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

  // F18959 · _temp22
  function make18959(env) {
    return H.capture(function _temp22() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make29782(r0);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[22] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F18960 · _temp8
  function make18960(env) {
    return H.capture(function _temp8() {
      return false;
    }, env);
  }

  // F18961 · _temp7
  function make18961(env) {
    return H.capture(function _temp7() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[25];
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

  // F18962 · _temp23
  function make18962(env) {
    return H.capture(function _temp23() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make29783(r0);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[25] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F18963 · _temp6
  function make18963(env) {
    return H.capture(function _temp6() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[27];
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

  // F18964 · _temp24
  function make18964(env) {
    return H.capture(function _temp24() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make29784(r0);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[27] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F18965 · _temp5
  function make18965(env) {
    return H.capture(function _temp5() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[29];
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

  // F18966 · _temp25
  function make18966(env) {
    return H.capture(function _temp25() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make29785(r0);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[29] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F18967 · _temp4
  function make18967(env) {
    return H.capture(function _temp4() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[31];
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

  // F18968 · _temp26
  function make18968(env) {
    return H.capture(function _temp26() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make29786(r0);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[31] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F18969 · _temp3
  function make18969(env) {
    return H.capture(function _temp3() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[33];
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

  // F18970 · _temp27
  function make18970(env) {
    return H.capture(function _temp27() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make29787(r0);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[33] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F18971 · _temp2
  function make18971(env) {
    return H.capture(function _temp2(arg1) {
      return arg1.id;
    }, env);
  }

  // F18972 · _temp
  function make18972(env) {
    return H.capture(function _temp(arg1) {
      var r0, r1, r2, r3, r4;
      r2 = arg1;
      r4 = r2.kind;
      r3 = "message";
      r0 = r4 === r3;
      if (r0) {
        r2 = r2.deviceId;
        r0 = !r2;
      }
      return r0;
    }, env);
  }

  // F18973 · NOOP
  function make18973(env) {
    return H.capture(function NOOP() {
      return void 0;
    }, env);
  }

  // F29772 · t1
  function make29772(env) {
    return H.capture(function t1(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = arg1;
      r3 = r2[6];
      r0 = null;
      if (!(!(r4 == r0))) {
        r4 = null;
      }
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, [r4]);
      r2 = r2[5];
      r1 = true;
      r2 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F29773 · t4
  function make29773(env) {
    return H.capture(function t4(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r6 = arg1;
            r3 = r7[8];
            r2 = r3.current;
            r1 = r2.get;
            r1 = Reflect.apply(r1, r2, [r6]);
            if (!r1) { block = 86; continue; }
            r4 = r1.chat;
            r2 = r7[1];
            if (!(r4 === r2)) { block = 86; continue; }
            r4 = r1.local;
            r2 = r7[0];
            if (!(r4 === r2)) { block = 86; continue; }
            r4 = r1.t;
            r2 = r7[2];
            if (!(r4 === r2)) { block = 86; continue; }
            r4 = r1.bookmarked;
            r2 = r7[7];
            if (r4 === r2) { block = 402; continue; }
          case 86:
            r8 = env.p;
            r12 = H.scope(r8);
            r13 = {sourceKind: "local", identityId: null, deviceId: "", sessionId: null, sessionTitle: null, messageId: null, role: null};
            r9 = r7[0];
            r2 = r9.identityId;
            r13.identityId = r2;
            r2 = r9.chatId;
            r13.sessionId = r2;
            r2 = r9.title;
            r13.sessionTitle = r2;
            r2 = r6.id;
            r13.messageId = r2;
            r2 = r6.role;
            r13.role = r2;
            r5 = r8[0];
            r4 = r8[1];
            r2 = r4[10];
            r0 = void 0;
            r2 = Reflect.apply(r5, r0, [r2]);
            r14 = r2.bookmarkIdOf;
            r11 = r13.deviceId;
            r10 = r13.sessionId;
            r2 = r13.messageId;
            r14 = Reflect.apply(r14, r0, [r11, r10, r2]);
            r12[0] = r14;
            r2 = {header: null, actions: null, hideRemoteActions: true, keepFork: true};
            r10 = r8[4];
            r16 = r10.jsx;
            r8 = r4[11];
            r8 = Reflect.apply(r5, r0, [r8]);
            r15 = r8.LocalMessageHeader;
            r11 = {item: null, t: null};
            r11.item = r6;
            r8 = r7[2];
            r11.t = r8;
            r11 = Reflect.apply(r16, r0, [r15, r11]);
            r2.header = r11;
            r11 = r10.jsx;
            r4 = r4[11];
            r4 = Reflect.apply(r5, r0, [r4]);
            r5 = r4.LocalMessageActions;
            r4 = {item: null, chat: null, bookmarkSource: null, bookmarked: null, onRemoveBookmark: null, t: null};
            r4.item = r6;
            r10 = r7[1];
            r4.chat = r10;
            r4.bookmarkSource = r13;
            r7 = r7[7];
            r13 = r7.has;
            r13 = Reflect.apply(r13, r7, [r14]);
            r4.bookmarked = r13;
            r12 = make35525(r12);
            r4.onRemoveBookmark = r12;
            r4.t = r8;
            r4 = Reflect.apply(r11, r0, [r5, r4]);
            r2.actions = r4;
            r5 = r3.current;
            r4 = r5.set;
            r3 = {chat: null, local: null, t: null, bookmarked: null, value: null};
            r3.chat = r10;
            r3.local = r9;
            r3.t = r8;
            r3.bookmarked = r7;
            r3.value = r2;
            r3 = Reflect.apply(r4, r5, [r6, r3]);
            return r2;
          case 402:
            r1 = r1.value;
            return r1;
        }
      }
    }, env);
  }

  // F29774 · t7
  function make29774(env) {
    return H.capture(function t7() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = r1[4];
      if (!(r2)) {
        r1 = r1[9];
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, [r0]);
        return r0;
      }
      r1 = H.scope(env);
      r0 = false;
      r1[0] = r0;
      r3 = env.p;
      r4 = r3[0];
      r3 = r3[1];
      r3 = r3[15];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r3 = r3.cachedContextLimits;
      r2 = r2.model;
      r4 = Reflect.apply(r3, r0, [r2]);
      r3 = r4.then;
      r2 = make35528(r1);
      r4 = Reflect.apply(r3, r4, [r2]);
      r3 = r4.catch;
      r2 = make35529(r1);
      r2 = Reflect.apply(r3, r4, [r2]);
      r1 = make35530(r1);
      return r1;
    }, env);
  }

  // F29775
  function make29775(env) {
    return H.capture(function fn29775() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make35531(scope));
    }, env);
  }

  // F29776
  function make29776(env) {
    return H.capture(function fn29776() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make35532(scope));
    }, env);
  }

  // F29777
  function make29777(env) {
    return H.capture(function fn29777() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make35533(scope));
    }, env);
  }

  // F29778
  function make29778(env) {
    return H.capture(function fn29778() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make35534(scope));
    }, env);
  }

  // F29779
  function make29779(env) {
    return H.capture(function fn29779() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make35535(scope));
    }, env);
  }

  // F29780
  function make29780(env) {
    return H.capture(function fn29780() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make35536(scope));
    }, env);
  }

  // F29781
  function make29781(env) {
    return H.capture(function fn29781() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make35537(scope));
    }, env);
  }

  // F29782
  function make29782(env) {
    return H.capture(function fn29782() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make35538(scope));
    }, env);
  }

  // F29783
  function make29783(env) {
    return H.capture(function fn29783() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make35539(scope));
    }, env);
  }

  // F29784
  function make29784(env) {
    return H.capture(function fn29784() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make35540(scope));
    }, env);
  }

  // F29785
  function make29785(env) {
    return H.capture(function fn29785() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make35541(scope));
    }, env);
  }

  // F29786
  function make29786(env) {
    return H.capture(function fn29786() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make35542(scope));
    }, env);
  }

  // F29787
  function make29787(env) {
    return H.capture(function fn29787() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make35543(scope));
    }, env);
  }

  // F35525 · onRemoveBookmark
  function make35525(env) {
    return H.capture(function onRemoveBookmark() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[12];
      const value4 = value(value3);
      const get_removeBookmark = value4.removeBookmark;
      const value5 = env[0];
      return get_removeBookmark(value5);
    }, env);
  }

  // F35526
  function make35526(env) {
    return H.capture(function fn35526(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make37954(scope));
    }, env);
  }

  // F35527 · t6
  function make35527(env) {
    return H.capture(function t6(arg1) {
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

  // F35528
  function make35528(env) {
    return H.capture(function fn35528(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r0 = r1[0];
      if (!(r0)) {
        r1 = arg1;
        r2 = env.p;
        r2 = r2[9];
        r3 = r1.inputTokens;
        r1 = r1.outputTokens;
        r1 = r3 + r1;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F35529
  function make35529(env) {
    return H.capture(function fn35529() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r0 = r1[0];
      if (!(r0)) {
        r1 = env.p;
        r1 = r1[9];
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, [r0]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F35530
  function make35530(env) {
    return H.capture(function fn35530() {
      env[0] = true;
      return void 0;
    }, env);
  }

  // F35531 · ?anon_0_
  function make35531(env) {
    return H.capture(function fn35531() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[0];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 149; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 112; continue; }
              handler = 101;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 92; continue; }
              if (r3 === r4) { block = 73; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 73:
              handler = 101;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 92:
              handler = 101;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 101:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 112:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 147; continue; }
              if (r3 === r4) { block = 135; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 135:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 147:
              handler = -1;
              throw r0;
            case 149:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r7 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r7);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F35532 · ?anon_0_
  function make35532(env) {
    return H.capture(function fn35532() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[0];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 149; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 112; continue; }
              handler = 101;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 92; continue; }
              if (r3 === r4) { block = 73; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: false, done: true};
              return r5;
            case 73:
              handler = 101;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 92:
              handler = 101;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 101:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 112:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 147; continue; }
              if (r3 === r4) { block = 135; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 135:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 147:
              handler = -1;
              throw r0;
            case 149:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r7 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r7);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F35533 · ?anon_0_
  function make35533(env) {
    return H.capture(function fn35533() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[0];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 149; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 112; continue; }
              handler = 101;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 92; continue; }
              if (r3 === r4) { block = 73; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 73:
              handler = 101;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 92:
              handler = 101;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 101:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 112:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 147; continue; }
              if (r3 === r4) { block = 135; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 135:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 147:
              handler = -1;
              throw r0;
            case 149:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r7 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r7);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F35534 · ?anon_0_
  function make35534(env) {
    return H.capture(function fn35534() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[0];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 149; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 112; continue; }
              handler = 101;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 92; continue; }
              if (r3 === r4) { block = 73; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 73:
              handler = 101;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 92:
              handler = 101;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 101:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 112:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 147; continue; }
              if (r3 === r4) { block = 135; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 135:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 147:
              handler = -1;
              throw r0;
            case 149:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r7 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r7);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F35535 · ?anon_0_
  function make35535(env) {
    return H.capture(function fn35535() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[0];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 145; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 108; continue; }
              handler = 97;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 88; continue; }
              if (r3 === r4) { block = 69; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              return r5;
            case 69:
              handler = 97;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 88:
              handler = 97;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 97:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 108:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 143; continue; }
              if (r3 === r4) { block = 131; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 131:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 143:
              handler = -1;
              throw r0;
            case 145:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r7 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r7);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F35536 · ?anon_0_
  function make35536(env) {
    return H.capture(function fn35536() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[0];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 172; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 135; continue; }
              handler = 124;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 115; continue; }
              if (r3 === r4) { block = 96; continue; }
              r5 = globalThis;
              r5 = H.globalValue("Uint8Array");
              r7 = void 0;
              r9 = r7;
              r5 = Reflect.construct(r5, []);
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r7 = H.isObject(r5) ? r5 : r7;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 96:
              handler = 124;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 115:
              handler = 124;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 124:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 135:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 170; continue; }
              if (r3 === r4) { block = 158; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 158:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 170:
              handler = -1;
              throw r0;
            case 172:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r8 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r8);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F35537 · ?anon_0_
  function make35537(env) {
    return H.capture(function fn35537() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[0];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 151; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 114; continue; }
              handler = 103;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 94; continue; }
              if (r3 === r4) { block = 75; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r7 = {};
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 75:
              handler = 103;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 94:
              handler = 103;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 103:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 114:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 149; continue; }
              if (r3 === r4) { block = 137; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 137:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 149:
              handler = -1;
              throw r0;
            case 151:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r8 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r8);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F35538 · ?anon_0_
  function make35538(env) {
    return H.capture(function fn35538() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[0];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 149; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 112; continue; }
              handler = 101;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 92; continue; }
              if (r3 === r4) { block = 73; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 73:
              handler = 101;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 92:
              handler = 101;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 101:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 112:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 147; continue; }
              if (r3 === r4) { block = 135; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 135:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 147:
              handler = -1;
              throw r0;
            case 149:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r7 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r7);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F35539 · ?anon_0_
  function make35539(env) {
    return H.capture(function fn35539() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[0];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 149; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 112; continue; }
              handler = 101;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 92; continue; }
              if (r3 === r4) { block = 73; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 73:
              handler = 101;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 92:
              handler = 101;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 101:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 112:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 147; continue; }
              if (r3 === r4) { block = 135; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 135:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 147:
              handler = -1;
              throw r0;
            case 149:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r7 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r7);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F35540 · ?anon_0_
  function make35540(env) {
    return H.capture(function fn35540() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[0];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 167; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 130; continue; }
              handler = 119;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 110; continue; }
              if (r3 === r4) { block = 91; continue; }
              r7 = {items: null, hasMore: false, nextBeforeSeq: void 0};
              r5 = [];
              r7.items = r5;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 91:
              handler = 119;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 110:
              handler = 119;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 119:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 130:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 165; continue; }
              if (r3 === r4) { block = 153; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 153:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 165:
              handler = -1;
              throw r0;
            case 167:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r8 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r8);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F35541 · ?anon_0_
  function make35541(env) {
    return H.capture(function fn35541() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[0];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 149; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 112; continue; }
              handler = 101;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 92; continue; }
              if (r3 === r4) { block = 73; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 73:
              handler = 101;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 92:
              handler = 101;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 101:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 112:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 147; continue; }
              if (r3 === r4) { block = 135; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 135:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 147:
              handler = -1;
              throw r0;
            case 149:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r7 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r7);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F35542 · ?anon_0_
  function make35542(env) {
    return H.capture(function fn35542() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[0];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 149; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 112; continue; }
              handler = 101;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 92; continue; }
              if (r3 === r4) { block = 73; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 73:
              handler = 101;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 92:
              handler = 101;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 101:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 112:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 147; continue; }
              if (r3 === r4) { block = 135; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 135:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 147:
              handler = -1;
              throw r0;
            case 149:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r7 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r7);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F35543 · ?anon_0_
  function make35543(env) {
    return H.capture(function fn35543() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[0];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 149; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 112; continue; }
              handler = 101;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 92; continue; }
              if (r3 === r4) { block = 73; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 73:
              handler = 101;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 92:
              handler = 101;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 101:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 112:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 147; continue; }
              if (r3 === r4) { block = 135; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 135:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 147:
              handler = -1;
              throw r0;
            case 149:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r7 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r7);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37954 · ?anon_0_
  function make37954(env) {
    return H.capture(function fn37954(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 502; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 465; continue; }
              handler = 454;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 246; continue; }
              r5 = 1;
              if (r5 === r7) { block = 117; continue; }
              if (r3 === r5) { block = 108; continue; }
              if (r3 === r4) { block = 89; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: true, done: true};
              return r7;
            case 89:
              handler = 454;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 108:
              handler = 454;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 117:
              handler = 454;
              if (r3 === r5) { block = 237; continue; }
              if (r3 === r4) { block = 218; continue; }
              r7 = r1[1];
              r7[1] = r0;
              r8 = r7[1];
              if (r8) { block = 159; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r8 = {value: false, done: true};
              return r8;
            case 159:
              handler = 454;
              r8 = r1[2];
              r8 = r8.p;
              r9 = r8[1];
              r8 = r9.regenerate;
              r7 = r7[0];
              r7 = r7.id;
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 218:
              handler = 454;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 237:
              handler = 454;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 246:
              handler = 454;
              r5 = 1;
              if (r3 === r5) { block = 445; continue; }
              if (r3 === r4) { block = 426; continue; }
              r10 = env.p;
              r1[2] = r10;
              r8 = H.scope(null);
              r1[1] = r8;
              r7 = r1[0];
              r9 = void 0;
              r8[0] = r9;
              r8[1] = r9;
              r10 = r10.p;
              r11 = r10[1];
              r11 = r11.messages;
              r7 = r7 - r5;
              r7 = r11[r7];
              r8[0] = r7;
              if (!r7) { block = 407; continue; }
              r8 = r7.role;
              r7 = "assistant";
              if (!(r8 === r7)) { block = 407; continue; }
              r8 = r10[3];
              r7 = {title: null, message: null};
              r11 = r10[2];
              r10 = "chat.bubble.createBranch";
              r10 = Reflect.apply(r11, r9, [r10]);
              r7.title = r10;
              r10 = "chat.bubble.branchConfirmBody";
              r10 = Reflect.apply(r11, r9, [r10]);
              r7.message = r10;
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 407:
              handler = 454;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: false, done: true};
              return r5;
            case 426:
              handler = 454;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 445:
              handler = 454;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 454:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 465:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 500; continue; }
              if (r3 === r4) { block = 488; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 488:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 500:
              handler = -1;
              throw r0;
            case 502:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r12 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r12);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2943(void 0);
};
