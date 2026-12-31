// Metro 2513 · useChatStream
const {confirmInterruptedSend} = require('../send/confirmInterruptedSend');

function chatIsForeground(scope) {
  const reactNative = scope[0](2);
  return reactNative.AppState.currentState === 'active';
}

module.exports = function(H) {
  // F2514
  function make2514(env) {
    return H.capture(function module2513(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useChatStream = make17196(scope);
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
      const value6 = dependencies[0];
      const imported4 = metroRequire(value6);
      const get_default2 = imported4.default;
      const value7 = dependencies[3];
      const imported5 = metroRequire(value7);
      const value8 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[4] = value8;
      scope[5] = 512;
      return void 0;
    }, env);
  }

  // F17196 · useChatStream
  function make17196(env) {
    return H.capture(function useChatStream(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, r67, r68, r69;
      var r70, r71, r72, r73, r74, r75, r76, r77, r78, r79, r80, r81, r82, r83;
      var r84, r85, r86, r87, r88, r89, r90, r91, r92, r93, r94, r95, r96, r97;
      var r98, r99, r100, r101, r102, r103, r104, r105, r106, r107, r108, r109, r110, r111;
      var r112, r113, r114, r115, r116, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r35 = H.scope(env);
            r6 = arg1;
            r54 = r6.api;
            r35[0] = r54;
            r53 = r6.sessionId;
            r35[1] = r53;
            r10 = r6.initialTitle;
            r18 = r6.initialDraft;
            r68 = r6.draftSessionId;
            r35[2] = r68;
            r19 = r6.onDraftChange;
            r11 = r6.onRunningChange;
            r56 = r6.subagentParentId;
            r35[3] = r56;
            r69 = r6.subagentAddress;
            r35[4] = r69;
            r62 = r6.onSent;
            r35[5] = r62;
            r76 = r6.newSession;
            r1 = void 0;
            if (!(r76 === r1)) { block = 102; continue; }
            r76 = false;
          case 102:
            r8 = env;
            r35[6] = r76;
            r7 = r6.onSessionGone;
            r35[7] = r7;
            r35[8] = r1;
            r35[9] = r1;
            r35[10] = r1;
            r35[11] = r1;
            r35[12] = r1;
            r35[13] = r1;
            r35[14] = r1;
            r35[15] = r1;
            r35[16] = r1;
            r35[17] = r1;
            r35[18] = r1;
            r35[19] = r1;
            r35[20] = r1;
            r35[21] = r1;
            r35[22] = r1;
            r35[23] = r1;
            r35[24] = r1;
            r35[25] = r1;
            r35[26] = r1;
            r35[27] = r1;
            r35[28] = r1;
            r35[29] = r1;
            r35[30] = r1;
            r35[31] = r1;
            r35[32] = r1;
            r35[33] = r1;
            r35[34] = r1;
            r35[35] = r1;
            r35[36] = r1;
            r35[37] = r1;
            r35[38] = r1;
            r35[39] = r1;
            r35[40] = r1;
            r35[41] = r1;
            r35[42] = r1;
            r35[43] = r1;
            r35[44] = r1;
            r35[45] = r1;
            r35[46] = r1;
            r35[47] = r1;
            r35[48] = r1;
            r35[49] = r1;
            r35[50] = r1;
            r35[51] = r1;
            r35[52] = r1;
            r35[53] = r1;
            r35[54] = r1;
            r35[55] = r1;
            r35[56] = r1;
            r35[57] = r1;
            r35[58] = r1;
            r35[59] = r1;
            r35[60] = r1;
            r35[61] = r1;
            r35[62] = r1;
            r35[63] = r1;
            r35[64] = r1;
            r35[65] = r1;
            r35[66] = r1;
            r35[67] = r1;
            r35[68] = r1;
            r35[69] = r1;
            r35[70] = r1;
            r35[71] = r1;
            r35[72] = r1;
            r35[73] = r1;
            r35[74] = r1;
            r35[75] = r1;
            r35[76] = r1;
            r35[77] = r1;
            r35[78] = r1;
            r35[79] = r1;
            r35[80] = r1;
            r35[81] = r1;
            r35[82] = r1;
            r35[83] = r1;
            r35[84] = r1;
            r35[85] = r1;
            r35[86] = r1;
            r35[87] = r1;
            r35[88] = r1;
            r35[89] = r1;
            r35[90] = r1;
            r35[91] = r1;
            r35[92] = r1;
            r35[93] = r1;
            r35[94] = r1;
            r35[95] = r1;
            r35[96] = r1;
            r35[97] = r1;
            r35[98] = r1;
            r35[99] = r1;
            r35[100] = r1;
            r35[101] = r1;
            r35[102] = r1;
            r35[103] = r1;
            r35[104] = r1;
            r35[105] = r1;
            r35[106] = r1;
            r35[107] = r1;
            r35[108] = r1;
            r35[109] = r1;
            r35[110] = r1;
            r35[111] = r1;
            r35[112] = r1;
            r35[113] = r1;
            r35[114] = r1;
            r35[115] = r1;
            r35[116] = r1;
            r35[117] = r1;
            r35[118] = r1;
            r35[119] = r1;
            r35[120] = r1;
            r35[121] = r1;
            r35[122] = r1;
            r6 = r8[3];
            r9 = r6.useState;
            r10 = Reflect.apply(r9, r1, [r10]);
            r12 = r10;
            r9 = H.begin(r12);
            r10 = r12;
            step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
            r13 = r9;
            r4 = r13 === r1;
            r47 = void 0;
            if (r4) { block = 621; continue; }
            r47 = r10;
          case 621:
            r10 = void 0;
            if (r4) { block = 651; continue; }
            step = H.next(r9); if (step) { r12 = step.value; } else { r9 = r12 = void 0; };
            r13 = r9;
            r3 = r13 === r1;
            r10 = void 0;
            r4 = r3;
            if (r3) { block = 651; continue; }
            r10 = r12;
            r4 = r3;
          case 651:
            r35[8] = r10;
            if (r4) { block = 661; continue; }
            H.close(r9, false);
          case 661:
            r10 = r6.useState;
            r9 = make27624(r35);
            r12 = Reflect.apply(r10, r1, [r9]);
            r10 = r12;
            r9 = H.begin(r10);
            step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
            r12 = r9;
            r4 = r12 === r1;
            r61 = void 0;
            if (r4) { block = 701; continue; }
            r61 = r10;
          case 701:
            if (r4) { block = 707; continue; }
            H.close(r9, false);
          case 707:
            r10 = r6.useState;
            r4 = null;
            r3 = r61 == r4;
            r9 = void 0;
            if (r3) { block = 728; continue; }
            r9 = r61.items;
          case 728:
            if (!(r9 == r4)) { block = 736; continue; }
            r9 = [];
          case 736:
            r12 = Reflect.apply(r10, r1, [r9]);
            r10 = r12;
            r9 = H.begin(r10);
            r12 = r10;
            step = H.next(r9); if (step) { r12 = step.value; } else { r9 = r12 = void 0; };
            r13 = r9;
            r3 = r13 === r1;
            r67 = void 0;
            if (r3) { block = 769; continue; }
            r67 = r12;
          case 769:
            r35[9] = r67;
            r14 = void 0;
            if (r3) { block = 803; continue; }
            step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
            r12 = r9;
            r2 = r12 === r1;
            r14 = void 0;
            r3 = r2;
            if (r2) { block = 803; continue; }
            r14 = r10;
            r3 = r2;
          case 803:
            r35[10] = r14;
            if (r3) { block = 813; continue; }
            H.close(r9, false);
          case 813:
            r23 = r8[0];
            r21 = r8[1];
            r9 = r21[5];
            r9 = Reflect.apply(r23, r1, [r9]);
            r9 = r9.useStoreRunningSignal;
            r105 = Reflect.apply(r9, r1, [r54, r53]);
            r9 = r21[6];
            r9 = Reflect.apply(r23, r1, [r9]);
            r9 = r9.useChatHistoryRunState;
            r109 = void 0;
            r108 = r67;
            r107 = r11;
            r106 = r14;
            r9 = Reflect.apply(r9, r109, [r108, r107, r106, r105]);
            r46 = r9.runMessages;
            r43 = r9.running;
            r35[11] = r43;
            r42 = r9.runningTurn;
            r28 = r9.observedTurn;
            r82 = r9.observedAtRef;
            r35[12] = r82;
            r10 = r9.observedSeqRef;
            r35[13] = r10;
            r58 = r9.runningRef;
            r35[14] = r58;
            r60 = r9.updateRunning;
            r35[15] = r60;
            r57 = r9.setRunningTurn;
            r35[16] = r57;
            r9 = r6.useState;
            r10 = Reflect.apply(r9, r1, [r4]);
            r11 = r10;
            r9 = H.begin(r11);
            r10 = r11;
            step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
            r12 = r9;
            r3 = r12 === r1;
            r48 = void 0;
            if (r3) { block = 987; continue; }
            r48 = r10;
          case 987:
            r10 = void 0;
            if (r3) { block = 1017; continue; }
            step = H.next(r9); if (step) { r11 = step.value; } else { r9 = r11 = void 0; };
            r12 = r9;
            r2 = r12 === r1;
            r10 = void 0;
            r3 = r2;
            if (r2) { block = 1017; continue; }
            r10 = r11;
            r3 = r2;
          case 1017:
            r35[17] = r10;
            if (r3) { block = 1027; continue; }
            H.close(r9, false);
          case 1027:
            r9 = r21[7];
            r9 = Reflect.apply(r23, r1, [r9]);
            r9 = r9.useQueueFrameState;
            r10 = Reflect.apply(r9, r1, []);
            r11 = r10;
            r9 = H.begin(r11);
            r10 = r11;
            step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
            r12 = r9;
            r3 = r12 === r1;
            r39 = void 0;
            if (r3) { block = 1074; continue; }
            r39 = r10;
          case 1074:
            r81 = void 0;
            if (r3) { block = 1107; continue; }
            r10 = r11;
            step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
            r12 = r9;
            r2 = r12 === r1;
            r81 = void 0;
            r3 = r2;
            if (r2) { block = 1107; continue; }
            r81 = r10;
            r3 = r2;
          case 1107:
            r35[18] = r81;
            r10 = void 0;
            if (r3) { block = 1141; continue; }
            step = H.next(r9); if (step) { r11 = step.value; } else { r9 = r11 = void 0; };
            r12 = r9;
            r2 = r12 === r1;
            r10 = void 0;
            r3 = r2;
            if (r2) { block = 1141; continue; }
            r10 = r11;
            r3 = r2;
          case 1141:
            r35[19] = r10;
            if (r3) { block = 1151; continue; }
            H.close(r9, false);
          case 1151:
            r10 = r6.useState;
            r9 = [];
            r10 = Reflect.apply(r10, r1, [r9]);
            r11 = r10;
            r9 = H.begin(r11);
            r10 = r11;
            step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
            r12 = r9;
            r3 = r12 === r1;
            r38 = void 0;
            if (r3) { block = 1193; continue; }
            r38 = r10;
          case 1193:
            r10 = void 0;
            if (r3) { block = 1223; continue; }
            step = H.next(r9); if (step) { r11 = step.value; } else { r9 = r11 = void 0; };
            r12 = r9;
            r2 = r12 === r1;
            r10 = void 0;
            r3 = r2;
            if (r2) { block = 1223; continue; }
            r10 = r11;
            r3 = r2;
          case 1223:
            r35[20] = r10;
            if (r3) { block = 1233; continue; }
            H.close(r9, false);
          case 1233:
            r9 = r21[8];
            r9 = Reflect.apply(r23, r1, [r9]);
            r9 = r9.useChatInteractionQueues;
            r10 = Reflect.apply(r9, r1, []);
            r37 = r10.pendingQuestion;
            r36 = r10.pendingApproval;
            r90 = r10.questionsRef;
            r78 = r10.approvalsRef;
            r91 = r10.pendingCardAt;
            r35[21] = r91;
            r93 = r10.writeApprovals;
            r35[22] = r93;
            r9 = r10.writeQuestions;
            r35[23] = r9;
            r98 = r10.setApproval;
            r35[24] = r98;
            r97 = r10.setPendingQuestion;
            r35[25] = r97;
            r51 = r10.dropQueuedQuestion;
            r35[26] = r51;
            r52 = r10.dropQueuedApproval;
            r35[27] = r52;
            r11 = r6.useState;
            r10 = make27625(r1);
            r12 = Reflect.apply(r11, r1, [r10]);
            r11 = r12;
            r10 = H.begin(r11);
            r12 = r11;
            step = H.next(r10); if (step) { r12 = step.value; } else { r10 = r12 = void 0; };
            r13 = r10;
            r3 = r13 === r1;
            r45 = void 0;
            if (r3) { block = 1389; continue; }
            r45 = r12;
          case 1389:
            r89 = void 0;
            if (r3) { block = 1419; continue; }
            step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
            r12 = r10;
            r2 = r12 === r1;
            r89 = void 0;
            r3 = r2;
            if (r2) { block = 1419; continue; }
            r89 = r11;
            r3 = r2;
          case 1419:
            r35[28] = r89;
            if (r3) { block = 1429; continue; }
            H.close(r10, false);
          case 1429:
            r10 = r21[9];
            r10 = Reflect.apply(r23, r1, [r10]);
            r12 = r10.useTurnFacts;
            r10 = r21[10];
            r10 = Reflect.apply(r23, r1, [r10]);
            r11 = r10.sessionDeviceId;
            r10 = r54.session;
            r16 = Reflect.apply(r11, r1, [r10]);
            r15 = globalThis;
            r10 = H.globalValue("HermesInternal");
            r13 = r10.concat;
            r10 = ":";
            r11 = "";
            r10 = Reflect.apply(r13, r11, [r16, r10, r53]);
            r10 = Reflect.apply(r12, r1, [r10]);
            r44 = r10.turnFactsByTurn;
            r102 = r10.applyTurnFacts;
            r35[29] = r102;
            r10 = r6.useState;
            r3 = !r61;
            r13 = Reflect.apply(r10, r1, [r3]);
            r12 = r13;
            r10 = H.begin(r12);
            r13 = r12;
            step = H.next(r10); if (step) { r13 = step.value; } else { r10 = r13 = void 0; };
            r16 = r10;
            r3 = r16 === r1;
            r33 = void 0;
            if (r3) { block = 1559; continue; }
            r33 = r13;
          case 1559:
            r71 = void 0;
            if (r3) { block = 1589; continue; }
            step = H.next(r10); if (step) { r12 = step.value; } else { r10 = r12 = void 0; };
            r13 = r10;
            r2 = r13 === r1;
            r71 = void 0;
            r3 = r2;
            if (r2) { block = 1589; continue; }
            r71 = r12;
            r3 = r2;
          case 1589:
            r35[30] = r71;
            if (r3) { block = 1599; continue; }
            H.close(r10, false);
          case 1599:
            r10 = r6.useState;
            r3 = false;
            r13 = Reflect.apply(r10, r1, [r3]);
            r12 = r13;
            r10 = H.begin(r12);
            r13 = r12;
            step = H.next(r10); if (step) { r13 = step.value; } else { r10 = r13 = void 0; };
            r16 = r10;
            r2 = r16 === r1;
            r32 = void 0;
            if (r2) { block = 1639; continue; }
            r32 = r13;
          case 1639:
            r88 = void 0;
            if (r2) { block = 1669; continue; }
            step = H.next(r10); if (step) { r12 = step.value; } else { r10 = r12 = void 0; };
            r13 = r10;
            r5 = r13 === r1;
            r88 = void 0;
            r2 = r5;
            if (r5) { block = 1669; continue; }
            r88 = r12;
            r2 = r5;
          case 1669:
            r35[31] = r88;
            if (r2) { block = 1679; continue; }
            H.close(r10, false);
          case 1679:
            r10 = r6.useState;
            r13 = Reflect.apply(r10, r1, [r3]);
            r12 = r13;
            r10 = H.begin(r12);
            r13 = r12;
            step = H.next(r10); if (step) { r13 = step.value; } else { r10 = r13 = void 0; };
            r16 = r10;
            r2 = r16 === r1;
            r31 = void 0;
            if (r2) { block = 1717; continue; }
            r31 = r13;
          case 1717:
            r87 = void 0;
            if (r2) { block = 1747; continue; }
            step = H.next(r10); if (step) { r12 = step.value; } else { r10 = r12 = void 0; };
            r13 = r10;
            r5 = r13 === r1;
            r87 = void 0;
            r2 = r5;
            if (r5) { block = 1747; continue; }
            r87 = r12;
            r2 = r5;
          case 1747:
            r35[32] = r87;
            if (r2) { block = 1757; continue; }
            H.close(r10, false);
          case 1757:
            r10 = r6.useRef;
            r86 = Reflect.apply(r10, r1, [r3]);
            r35[33] = r86;
            r10 = r6.useState;
            r12 = Reflect.apply(r10, r1, [r3]);
            r13 = r12;
            r10 = H.begin(r13);
            r12 = r13;
            step = H.next(r10); if (step) { r12 = step.value; } else { r10 = r12 = void 0; };
            r16 = r10;
            r2 = r16 === r1;
            r30 = void 0;
            if (r2) { block = 1809; continue; }
            r30 = r12;
          case 1809:
            r12 = void 0;
            if (r2) { block = 1839; continue; }
            step = H.next(r10); if (step) { r13 = step.value; } else { r10 = r13 = void 0; };
            r16 = r10;
            r5 = r16 === r1;
            r12 = void 0;
            r2 = r5;
            if (r5) { block = 1839; continue; }
            r12 = r13;
            r2 = r5;
          case 1839:
            r35[34] = r12;
            if (r2) { block = 1849; continue; }
            H.close(r10, false);
          case 1849:
            r10 = r21[11];
            r10 = Reflect.apply(r23, r1, [r10]);
            r10 = r10.useChatImageLimits;
            r2 = !r76;
            if (!r76) { block = 1881; continue; }
            r12 = r67.length;
            r0 = 0;
            r2 = r12 > r0;
          case 1881:
            r70 = Reflect.apply(r10, r1, [r54, r53, r2]);
            r35[35] = r70;
            r10 = r6.useRef;
            r55 = Reflect.apply(r10, r1, [r3]);
            r35[36] = r55;
            r10 = r6.useRef;
            r10 = Reflect.apply(r10, r1, [r4]);
            r35[37] = r10;
            r10 = r6.useRef;
            r0 = 0;
            r80 = Reflect.apply(r10, r1, [r0]);
            r10 = r6.useState;
            r12 = Reflect.apply(r10, r1, [r11]);
            r11 = r12;
            r10 = H.begin(r11);
            r12 = r11;
            step = H.next(r10); if (step) { r12 = step.value; } else { r10 = r12 = void 0; };
            r13 = r10;
            r2 = r13 === r1;
            r29 = void 0;
            if (r2) { block = 1970; continue; }
            r29 = r12;
          case 1970:
            r50 = void 0;
            if (r2) { block = 2000; continue; }
            step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
            r12 = r10;
            r5 = r12 === r1;
            r50 = void 0;
            r2 = r5;
            if (r5) { block = 2000; continue; }
            r50 = r11;
            r2 = r5;
          case 2000:
            r35[38] = r50;
            if (r2) { block = 2010; continue; }
            H.close(r10, false);
          case 2010:
            r11 = r6.useState;
            r2 = r61 == r4;
            r10 = void 0;
            if (r2) { block = 2030; continue; }
            r10 = r61.hasMore;
          case 2030:
            if (!(r10 == r4)) { block = 2036; continue; }
            r10 = false;
          case 2036:
            r12 = Reflect.apply(r11, r1, [r10]);
            r11 = r12;
            r10 = H.begin(r11);
            r12 = r11;
            step = H.next(r10); if (step) { r12 = step.value; } else { r10 = r12 = void 0; };
            r13 = r10;
            r2 = r13 === r1;
            r26 = void 0;
            if (r2) { block = 2069; continue; }
            r26 = r12;
          case 2069:
            r13 = void 0;
            if (r2) { block = 2099; continue; }
            step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
            r12 = r10;
            r5 = r12 === r1;
            r13 = void 0;
            r2 = r5;
            if (r5) { block = 2099; continue; }
            r13 = r11;
            r2 = r5;
          case 2099:
            r35[39] = r13;
            if (r2) { block = 2109; continue; }
            H.close(r10, false);
          case 2109:
            r11 = r6.useRef;
            r2 = r61 == r4;
            r10 = void 0;
            if (r2) { block = 2129; continue; }
            r10 = r61.hasMore;
          case 2129:
            if (!(r10 == r4)) { block = 2135; continue; }
            r10 = false;
          case 2135:
            r11 = Reflect.apply(r11, r1, [r10]);
            r35[40] = r11;
            r12 = r6.useRef;
            r2 = r61 == r4;
            r10 = void 0;
            if (r2) { block = 2163; continue; }
            r10 = r61.items;
          case 2163:
            if (!(r10 == r4)) { block = 2171; continue; }
            r10 = [];
          case 2171:
            r10 = Reflect.apply(r12, r1, [r10]);
            r35[41] = r10;
            r11.current = r26;
            r10.current = r46;
            r11 = r6.useRef;
            r10 = [];
            r12 = Reflect.apply(r11, r1, [r10]);
            r35[42] = r12;
            r10 = r6.useRef;
            r10 = Reflect.apply(r10, r1, [r3]);
            r35[43] = r10;
            r11 = r6.useRef;
            r11 = Reflect.apply(r11, r1, [r4]);
            r35[44] = r11;
            r16 = r6.useState;
            r11 = "connecting";
            r16 = Reflect.apply(r16, r1, [r11]);
            r17 = r16;
            r11 = H.begin(r17);
            r16 = r17;
            step = H.next(r11); if (step) { r16 = step.value; } else { r11 = r16 = void 0; };
            r20 = r11;
            r2 = r20 === r1;
            r24 = void 0;
            if (r2) { block = 2282; continue; }
            r24 = r16;
          case 2282:
            r16 = void 0;
            if (r2) { block = 2312; continue; }
            step = H.next(r11); if (step) { r17 = step.value; } else { r11 = r17 = void 0; };
            r20 = r11;
            r5 = r20 === r1;
            r16 = void 0;
            r2 = r5;
            if (r5) { block = 2312; continue; }
            r16 = r17;
            r2 = r5;
          case 2312:
            r35[45] = r16;
            if (r2) { block = 2322; continue; }
            H.close(r11, false);
          case 2322:
            r11 = r21[10];
            r11 = Reflect.apply(r23, r1, [r11]);
            r16 = r11.sessionDeviceId;
            r11 = r54.session;
            r17 = Reflect.apply(r16, r1, [r11]);
            r35[46] = r17;
            r20 = r6.useEffect;
            r16 = [];
            r16[0] = r43;
            r11 = make27626(r35);
            r11 = Reflect.apply(r20, r1, [r11, r16]);
            r11 = r21[12];
            r11 = Reflect.apply(r23, r1, [r11]);
            r16 = r11.useComposerDraft;
            r20 = r68;
            if (r20) { block = 2399; continue; }
            r20 = r53;
          case 2399:
            r11 = {sessionId: null, instanceId: null, initialDraft: null, onDraftChange: null};
            r11.sessionId = r20;
            r11.instanceId = r17;
            r11.initialDraft = r18;
            r11.onDraftChange = r19;
            r11 = Reflect.apply(r16, r1, [r11]);
            r22 = r11.draftKey;
            r35[47] = r22;
            r20 = r11.setInput;
            r11 = r21[13];
            r11 = Reflect.apply(r23, r1, [r11]);
            r16 = r11.initializeAttachments;
            r2 = r18 == r4;
            r11 = void 0;
            if (r2) { block = 2476; continue; }
            r11 = r18.attachments;
          case 2476:
            r11 = Reflect.apply(r16, r1, [r22, r11]);
            r18 = r6.useCallback;
            r16 = [];
            r16[0] = r22;
            r11 = make27627(r35);
            r18 = Reflect.apply(r18, r1, [r11, r16]);
            r35[48] = r18;
            r19 = r6.useCallback;
            r16 = [];
            r16[0] = r22;
            r11 = make27628(r35);
            r19 = Reflect.apply(r19, r1, [r11, r16]);
            r35[49] = r19;
            r25 = r6.useCallback;
            r16 = [];
            r16[0] = r22;
            r11 = make27629(r35);
            r49 = Reflect.apply(r25, r1, [r11, r16]);
            r35[50] = r49;
            r25 = r6.useCallback;
            r16 = [];
            r16[0] = r22;
            r11 = make27630(r35);
            r11 = Reflect.apply(r25, r1, [r11, r16]);
            r16 = r6.useState;
            r25 = Reflect.apply(r16, r1, [r3]);
            r27 = r25;
            r16 = H.begin(r27);
            r25 = r27;
            step = H.next(r16); if (step) { r25 = step.value; } else { r16 = r25 = void 0; };
            r34 = r16;
            r2 = r34 === r1;
            r41 = void 0;
            if (r2) { block = 2628; continue; }
            r41 = r25;
          case 2628:
            r25 = void 0;
            if (r2) { block = 2658; continue; }
            step = H.next(r16); if (step) { r27 = step.value; } else { r16 = r27 = void 0; };
            r34 = r16;
            r5 = r34 === r1;
            r25 = void 0;
            r2 = r5;
            if (r5) { block = 2658; continue; }
            r25 = r27;
            r2 = r5;
          case 2658:
            r35[51] = r25;
            if (r2) { block = 2668; continue; }
            H.close(r16, false);
          case 2668:
            r16 = r6.useRef;
            r16 = Reflect.apply(r16, r1, [r4]);
            r35[52] = r16;
            r16 = r6.useRef;
            r27 = Reflect.apply(r16, r1, [r4]);
            r35[53] = r27;
            r16 = r6.useRef;
            r2 = true;
            r72 = Reflect.apply(r16, r1, [r2]);
            r35[54] = r72;
            r16 = r21[15];
            r16 = Reflect.apply(r23, r1, [r16]);
            r25 = r16.useChatStopAck;
            r16 = {api: null, sessionId: null, parentSessionId: null, mountedRef: null, onStillRunning: null, onUnconfirmed: null, onEffective: null};
            r16.api = r54;
            r16.sessionId = r53;
            r2 = r69 == r4;
            r34 = void 0;
            if (r2) { block = 2760; continue; }
            r34 = r69.parentSessionId;
          case 2760:
            r16.parentSessionId = r34;
            r16.mountedRef = r72;
            r34 = make27631(r35);
            r16.onStillRunning = r34;
            r34 = make27632(r35);
            r16.onUnconfirmed = r34;
            r34 = make27633(r35);
            r16.onEffective = r34;
            r16 = Reflect.apply(r25, r1, [r16]);
            r40 = r16.stopAck;
            r59 = r16.beginStopAck;
            r35[55] = r59;
            r96 = r16.confirmStopAck;
            r35[56] = r96;
            r95 = r16.resetStopAck;
            r35[57] = r95;
            r25 = r6.useRef;
            r16 = r21[16];
            r16 = Reflect.apply(r23, r1, [r16]);
            r16 = r16.INITIAL_STALL_RECOVERY;
            r25 = Reflect.apply(r25, r1, [r16]);
            r16 = r6.useRef;
            r79 = Reflect.apply(r16, r1, [r0]);
            r35[58] = r79;
            r16 = r6.useRef;
            r83 = Reflect.apply(r16, r1, [r0]);
            r35[59] = r83;
            r34 = r6.useRef;
            r16 = [];
            r73 = Reflect.apply(r34, r1, [r16]);
            r35[60] = r73;
            r16 = r6.useRef;
            r16 = Reflect.apply(r16, r1, [r3]);
            r35[61] = r16;
            r16 = r6.useRef;
            r16 = Reflect.apply(r16, r1, [r4]);
            r35[62] = r16;
            r16 = r6.useRef;
            r16 = Reflect.apply(r16, r1, [r0]);
            r35[63] = r16;
            r16 = r6.useRef;
            r16 = Reflect.apply(r16, r1, [r3]);
            r35[64] = r16;
            r16 = r6.useRef;
            r16 = Reflect.apply(r16, r1, [r0]);
            r35[65] = r16;
            r16 = r6.useRef;
            r16 = Reflect.apply(r16, r1, [r0]);
            r35[66] = r16;
            r16 = r6.useRef;
            r16 = Reflect.apply(r16, r1, [r3]);
            r35[67] = r16;
            r16 = r6.useRef;
            r16 = Reflect.apply(r16, r1, [r0]);
            r35[68] = r16;
            r16 = r6.useRef;
            r77 = Reflect.apply(r16, r1, [r3]);
            r35[69] = r77;
            r34 = r6.useRef;
            r16 = H.globalValue("Boolean");
            r16 = Reflect.apply(r16, r1, [r61]);
            r16 = Reflect.apply(r34, r1, [r16]);
            r35[70] = r16;
            r16 = r6.useRef;
            r103 = Reflect.apply(r16, r1, [r0]);
            r35[71] = r103;
            r16 = r6.useRef;
            r16 = Reflect.apply(r16, r1, [r3]);
            r35[72] = r16;
            r34 = r6.useRef;
            r16 = make27634(r1);
            r92 = Reflect.apply(r34, r1, [r16]);
            r35[73] = r92;
            r16 = r6.useRef;
            r16 = Reflect.apply(r16, r1, [r53]);
            r35[74] = r16;
            r16.current = r53;
            r61 = r6.useMemo;
            r34 = [];
            r16 = make27635(r35);
            r75 = Reflect.apply(r61, r1, [r16, r34]);
            r35[75] = r75;
            r16 = r6.useRef;
            r16 = Reflect.apply(r16, r1, [r4]);
            r35[76] = r16;
            if (r28 === r4) { block = 3191; continue; }
            r34 = r16.current;
            if (r34 === r4) { block = 3185; continue; }
            r34 = r16.current;
            if (!(r28 > r34)) { block = 3191; continue; }
          case 3185:
            r16.current = r28;
          case 3191:
            r16 = r6.useRef;
            r16 = Reflect.apply(r16, r1, [r4]);
            r35[77] = r16;
            r28 = r6.useRef;
            r16 = H.globalValue("Map");
            r34 = void 0;
            r109 = r34;
            r16 = Reflect.construct(r16, []);
            r16 = H.isObject(r16) ? r16 : r34;
            r34 = Reflect.apply(r28, r1, [r16]);
            r35[78] = r34;
            r28 = r6.useRef;
            r16 = H.globalValue("Map");
            r61 = void 0;
            r109 = r61;
            r16 = Reflect.construct(r16, []);
            r16 = H.isObject(r16) ? r16 : r61;
            r28 = Reflect.apply(r28, r1, [r16]);
            r35[79] = r28;
            r16 = r21[20];
            r16 = Reflect.apply(r23, r1, [r16]);
            r16 = r16.useChatTurnHistory;
            r16 = Reflect.apply(r16, r1, [r46, r34, r28]);
            r16 = r6.useRef;
            r16 = Reflect.apply(r16, r1, [r0]);
            r35[80] = r16;
            r16 = r6.useRef;
            r16 = Reflect.apply(r16, r1, [r3]);
            r35[81] = r16;
            r16 = r6.useRef;
            r16 = Reflect.apply(r16, r1, [r3]);
            r35[82] = r16;
            r16 = r6.useRef;
            r16 = Reflect.apply(r16, r1, [r0]);
            r35[83] = r16;
            r16 = r6.useRef;
            r16 = Reflect.apply(r16, r1, [r3]);
            r35[84] = r16;
            r16 = r6.useRef;
            r16 = Reflect.apply(r16, r1, [r4]);
            r35[85] = r16;
            r28 = r6.useRef;
            r16 = [];
            r16 = Reflect.apply(r28, r1, [r16]);
            r35[86] = r16;
            r16 = r6.useRef;
            r15 = H.globalValue("Set");
            r28 = void 0;
            r109 = r28;
            r15 = Reflect.construct(r15, []);
            r15 = H.isObject(r15) ? r15 : r28;
            r15 = Reflect.apply(r16, r1, [r15]);
            r35[87] = r15;
            r15 = r6.useRef;
            r85 = Reflect.apply(r15, r1, [r3]);
            r35[88] = r85;
            r15 = r6.useRef;
            r84 = Reflect.apply(r15, r1, [r4]);
            r35[89] = r84;
            r15 = r21[21];
            r15 = Reflect.apply(r23, r1, [r15]);
            r16 = r15.useChatCacheWrite;
            r15 = {api: null, sessionId: null, messages: null, hasMore: null, presented: null, cacheHydratedRef: null, hydratedSessionRef: null, olderPoolRef: null};
            r15.api = r54;
            r15.sessionId = r53;
            r15.messages = r46;
            r28 = r26;
            if (!r28) { block = 3509; continue; }
            r34 = r10.current;
            r28 = !r34;
          case 3509:
            r15.hasMore = r28;
            r15.presented = r45;
            r15.cacheHydratedRef = r85;
            r15.hydratedSessionRef = r84;
            r15.olderPoolRef = r12;
            r15 = Reflect.apply(r16, r1, [r15]);
            r28 = r6.useEffect;
            r16 = [];
            r16[0] = r53;
            r15 = make27636(r35);
            r15 = Reflect.apply(r28, r1, [r15, r16]);
            r15 = r6.useRef;
            r15 = Reflect.apply(r15, r1, [r4]);
            r35[90] = r15;
            r15 = r6.useRef;
            r15 = Reflect.apply(r15, r1, [r4]);
            r35[91] = r15;
            r15 = r6.useRef;
            r15 = Reflect.apply(r15, r1, [r0]);
            r35[92] = r15;
            r15 = r6.useRef;
            r15 = Reflect.apply(r15, r1, [r4]);
            r35[93] = r15;
            r16 = r6.useRef;
            r15 = {turn: null, tries: 0};
            r15 = Reflect.apply(r16, r1, [r15]);
            r35[94] = r15;
            r16 = r6.useRef;
            r15 = make27637(r1);
            r28 = Reflect.apply(r16, r1, [r15]);
            r35[95] = r28;
            r34 = r6.useMemo;
            r16 = [];
            r15 = make27638(r35);
            r34 = Reflect.apply(r34, r1, [r15, r16]);
            r35[96] = r34;
            r15 = r6.useRef;
            r15 = Reflect.apply(r15, r1, [r0]);
            r35[97] = r15;
            r15 = r6.useRef;
            r15 = Reflect.apply(r15, r1, [r0]);
            r35[98] = r15;
            r15 = r6.useRef;
            r15 = Reflect.apply(r15, r1, [r4]);
            r35[99] = r15;
            r15 = r6.useRef;
            r15 = Reflect.apply(r15, r1, [r0]);
            r35[100] = r15;
            r61 = r6.useCallback;
            r16 = [];
            r15 = make27639(r35);
            r61 = Reflect.apply(r61, r1, [r15, r16]);
            r35[101] = r61;
            r15 = r21[24];
            r15 = Reflect.apply(r23, r1, [r15]);
            r16 = r15.useSendDelivery;
            r15 = {api: null, sessionId: null, subagentAddress: null, setMessages: null, stateRevisionRef: null};
            r15.api = r54;
            r15.sessionId = r53;
            r15.subagentAddress = r69;
            r15.setMessages = r14;
            r15.stateRevisionRef = r103;
            r16 = Reflect.apply(r16, r1, [r15]);
            r65 = r16.markDelivered;
            r35[102] = r65;
            r100 = r16.markAllTaken;
            r35[103] = r100;
            r64 = r16.markUnconfirmed;
            r35[104] = r64;
            r63 = r16.markWaiting;
            r35[105] = r63;
            r101 = r16.markFailed;
            r104 = r16.markSending;
            r94 = r16.armPendingExpiry;
            r15 = r16.dropPendingRow;
            r35[106] = r15;
            r74 = r16.clearPendingExpiries;
            r35[107] = r74;
            r16 = r21[25];
            r16 = Reflect.apply(r23, r1, [r16]);
            r66 = r16.useOutboxRows;
            r16 = {api: null, sessionId: null, setMessages: null, stateRevisionRef: null, pendingOrderRef: null, hooks: null};
            r16.api = r54;
            r16.sessionId = r53;
            r16.setMessages = r14;
            r16.stateRevisionRef = r103;
            r16.pendingOrderRef = r80;
            r99 = {markWaiting: null, markSending: null, markDelivered: null, markFailed: null};
            r99.markWaiting = r63;
            r99.markSending = r104;
            r99.markDelivered = r65;
            r99.markFailed = r101;
            r16.hooks = r99;
            r16 = Reflect.apply(r66, r1, [r16]);
            r16 = r21[26];
            r16 = Reflect.apply(r23, r1, [r16]);
            r66 = r16.usePendingRowInsert;
            r16 = {upsert: null, armPendingExpiry: null, stateRevisionRef: null, pendingOrderRef: null};
            r16.upsert = r61;
            r16.armPendingExpiry = r94;
            r16.stateRevisionRef = r103;
            r16.pendingOrderRef = r80;
            r16 = Reflect.apply(r66, r1, [r16]);
            r35[108] = r16;
            r94 = r6.useCallback;
            r80 = [];
            r80[0] = r53;
            r80[1] = r75;
            r66 = make27640(r35);
            r66 = Reflect.apply(r94, r1, [r66, r80]);
            r35[109] = r66;
            r99 = r6.useCallback;
            r94 = [];
            r94[0] = r66;
            r94[1] = r57;
            r94[2] = r60;
            r80 = make27641(r35);
            r101 = Reflect.apply(r99, r1, [r80, r94]);
            r35[110] = r101;
            r99 = r6.useCallback;
            r94 = [];
            r94[0] = r66;
            r94[1] = r57;
            r94[2] = r60;
            r80 = make27642(r35);
            r99 = Reflect.apply(r99, r1, [r80, r94]);
            r35[111] = r99;
            r80 = r21[7];
            r80 = Reflect.apply(r23, r1, [r80]);
            r94 = r80.useQueuedSendState;
            r80 = {queue: null, messages: null, setMessages: null, stateRevisionRef: null, running: null};
            r80.queue = r39;
            r80.messages = r67;
            r80.setMessages = r14;
            r80.stateRevisionRef = r103;
            r103 = r58.current;
            r80.running = r103;
            r80 = Reflect.apply(r94, r1, [r80]);
            r94 = r6.useCallback;
            r103 = r54.session;
            r80 = [];
            r80[0] = r103;
            r80[1] = r81;
            r80[2] = r102;
            r80[3] = r66;
            r80[4] = r52;
            r80[5] = r51;
            r80[6] = r101;
            r80[7] = r100;
            r80[8] = r91;
            r80[9] = r99;
            r80[10] = r53;
            r80[11] = r98;
            r80[12] = r97;
            r80[13] = r96;
            r80[14] = r95;
            r80[15] = r17;
            r80[16] = r61;
            r80[17] = r60;
            r80[18] = r57;
            r61 = make27643(r35);
            r61 = Reflect.apply(r94, r1, [r61, r80]);
            r35[112] = r61;
            r94 = r6.useCallback;
            r80 = [];
            r80[0] = r61;
            r61 = make27644(r35);
            r61 = Reflect.apply(r94, r1, [r61, r80]);
            r92.current = r61;
            r61 = r21[18];
            r61 = Reflect.apply(r23, r1, [r61]);
            r80 = r61.useStreamFreezeBinding;
            r61 = r75.flushPending;
            r61 = Reflect.apply(r80, r1, [r92, r61]);
            r92 = r6.useCallback;
            r80 = [];
            r80[0] = r17;
            r80[1] = r75;
            r80[2] = r53;
            r80[3] = r34;
            r61 = make27645(r35);
            r80 = Reflect.apply(r92, r1, [r61, r80]);
            r35[113] = r80;
            r92 = r6.useCallback;
            r61 = [];
            r61[0] = r93;
            r61[1] = r9;
            r9 = make27646(r35);
            r92 = Reflect.apply(r92, r1, [r9, r61]);
            r9 = r21[43];
            r9 = Reflect.apply(r23, r1, [r9]);
            r61 = r9.useChatPendingReconcile;
            r9 = {sessionId: null, api: null, scopeId: null, mountedRef: null, applyEvent: null, clearPending: null, cardAppliedAtRef: null, questionShown: null, approvalShown: null};
            r9.sessionId = r53;
            r9.api = r54;
            r93 = r21[10];
            r93 = Reflect.apply(r23, r1, [r93]);
            r94 = r93.sessionDeviceId;
            r93 = r54.session;
            r93 = Reflect.apply(r94, r1, [r93]);
            r9.scopeId = r93;
            r9.mountedRef = r72;
            r9.applyEvent = r80;
            r9.clearPending = r92;
            r9.cardAppliedAtRef = r91;
            r9.questionShown = r90;
            r9.approvalShown = r78;
            r9 = Reflect.apply(r61, r1, [r9]);
            r78 = r9.reconcile;
            r35[114] = r78;
            r61 = r9.shouldReconcileOnStable;
            r9 = r6.useRef;
            r9 = Reflect.apply(r9, r1, [r61]);
            r35[115] = r9;
            r9.current = r61;
            r9 = r21[44];
            r9 = Reflect.apply(r23, r1, [r9]);
            r61 = r9.useChatHistorySync;
            r9 = {sessionId: null, setMessages: null, setPresentedByTurn: null, setHistorySettled: null, setContentSettled: null, contentSettledRef: null, cacheHydratedRef: null, hydratedSessionRef: null, messageSeqRef: null, receivedSeqRef: null, historyReadyRef: null, bufferedEventsRef: null, handleEvent: null};
            r9.sessionId = r53;
            r9.setMessages = r14;
            r9.setPresentedByTurn = r89;
            r9.setHistorySettled = r88;
            r9.setContentSettled = r87;
            r9.contentSettledRef = r86;
            r9.cacheHydratedRef = r85;
            r9.hydratedSessionRef = r84;
            r9.messageSeqRef = r83;
            r9.receivedSeqRef = r79;
            r9.historyReadyRef = r77;
            r9.bufferedEventsRef = r73;
            r9.handleEvent = r80;
            r9 = Reflect.apply(r61, r1, [r9]);
            r79 = r9.installHistory;
            r35[116] = r79;
            r77 = r9.releaseHistoryBarrier;
            r35[117] = r77;
            r83 = r9.settleContent;
            r35[118] = r83;
            r73 = r6.useCallback;
            r8 = r8[2];
            r61 = r8.default;
            r9 = make27647(r35);
            r61 = Reflect.apply(r61, r1, [r9]);
            r9 = [];
            r9[0] = r54;
            r9[1] = r53;
            r9[2] = r17;
            r9[3] = r69;
            r9[4] = r66;
            r9[5] = r79;
            r9[6] = r77;
            r9[7] = r83;
            r61 = Reflect.apply(r73, r1, [r61, r9]);
            r35[119] = r61;
            r9 = make27648(r35);
            r28.current = r9;
            r73 = r6.useCallback;
            r28 = r8.default;
            r9 = make27649(r35);
            r28 = Reflect.apply(r28, r1, [r9]);
            r9 = [];
            r9[0] = r54;
            r9[1] = r66;
            r9[2] = r61;
            r9[3] = r53;
            r9[4] = r17;
            r9[5] = r60;
            r9[6] = r82;
            r9[7] = r58;
            r9[8] = r57;
            r28 = Reflect.apply(r73, r1, [r28, r9]);
            r35[120] = r28;
            r73 = r6.useEffect;
            r9 = [];
            r9[0] = r54;
            r9[1] = r81;
            r9[2] = r80;
            r9[3] = r79;
            r9[4] = r78;
            r9[5] = r77;
            r9[6] = r76;
            r9[7] = r61;
            r9[8] = r53;
            r9[9] = r17;
            r9[10] = r69;
            r9[11] = r75;
            r9[12] = r28;
            r9[13] = r74;
            r9[14] = r7;
            r9[15] = r58;
            r9[16] = r34;
            r7 = make27650(r35);
            r7 = Reflect.apply(r73, r1, [r7, r9]);
            r7 = r21[59];
            r7 = Reflect.apply(r23, r1, [r7]);
            r9 = r7.useChatStreamRetry;
            r7 = {mountedRef: null, setError: null, setLoading: null, resync: null, syncRunningState: null, reconnectRef: null, isContentSettled: null, onContentSynced: null};
            r7.mountedRef = r72;
            r7.setError = r50;
            r7.setLoading = r71;
            r7.resync = r61;
            r7.syncRunningState = r28;
            r7.reconnectRef = r27;
            r27 = make27651(r35);
            r7.isContentSettled = r27;
            r27 = make27652(r35);
            r7.onContentSynced = r27;
            r28 = Reflect.apply(r9, r1, [r7]);
            r35[121] = r28;
            r7 = r21[60];
            r7 = Reflect.apply(r23, r1, [r7]);
            r9 = r7.useChatStallRecovery;
            r7 = {sessionId: null, stateRef: null, deviceId: null, isRunning: null, isConnected: null, reconnect: null};
            r7.sessionId = r53;
            r7.stateRef = r25;
            r7.deviceId = r17;
            r17 = make27653(r35);
            r7.isRunning = r17;
            r17 = make27654(r35);
            r7.isConnected = r17;
            r17 = make27655(r35);
            r7.reconnect = r17;
            r7 = Reflect.apply(r9, r1, [r7]);
            r7 = r21[61];
            r7 = Reflect.apply(r23, r1, [r7]);
            r9 = r7.useChatOlderHistory;
            r7 = {api: null, sessionId: null, subagentAddress: null, messages: null, hasMore: null, setMessages: null, setHasMore: null, olderPoolRef: null, olderPoolEndRef: null};
            r7.api = r54;
            r7.sessionId = r53;
            r7.subagentAddress = r69;
            r7.messages = r67;
            r7.hasMore = r26;
            r7.setMessages = r14;
            r7.setHasMore = r13;
            r7.olderPoolRef = r12;
            r7.olderPoolEndRef = r10;
            r9 = Reflect.apply(r9, r1, [r7]);
            r7 = r9.loadOlder;
            r25 = r9.loadingOlder;
            r9 = r21[62];
            r9 = Reflect.apply(r23, r1, [r9]);
            r10 = r9.useChatMedia;
            r9 = {isSending: null, getAttachments: null, limitsRef: null, setError: null, setAttachments: null};
            r9.isSending = r11;
            r9.getAttachments = r18;
            r9.limitsRef = r70;
            r9.setError = r50;
            r9.setAttachments = r19;
            r9 = Reflect.apply(r10, r1, [r9]);
            r14 = r9.pickImage;
            r13 = r9.captureImage;
            r12 = r9.attachRecentPhoto;
            r11 = r9.removeAttachment;
            r10 = r9.retryAttachment;
            r27 = r6.useCallback;
            r9 = H.scope(r35);
            r9[0] = r1;
            r71 = r8.default;
            r17 = make34416(r9);
            r17 = Reflect.apply(r71, r1, [r17]);
            r9[0] = r17;
            r17 = [];
            r17[0] = r70;
            r17[1] = r22;
            r17[2] = r18;
            r17[3] = r54;
            r17[4] = r53;
            r17[5] = r56;
            r17[6] = r69;
            r17[7] = r68;
            r17[8] = r16;
            r17[9] = r67;
            r17[10] = r66;
            r17[11] = r60;
            r17[12] = r15;
            r17[13] = r65;
            r17[14] = r64;
            r17[15] = r63;
            r17[16] = r62;
            r17[17] = r61;
            r17[18] = r58;
            r17[19] = r19;
            r17[20] = r57;
            r17[21] = r49;
            r17[22] = r34;
            r9 = make34417(r9);
            r17 = Reflect.apply(r27, r1, [r9, r17]);
            r35[122] = r17;
            r34 = r6.useCallback;
            r27 = r8.default;
            r9 = make27656(r35);
            r27 = Reflect.apply(r27, r1, [r9]);
            r9 = [];
            r9[0] = r28;
            r9[1] = r17;
            r27 = Reflect.apply(r34, r1, [r27, r9]);
            r34 = r6.useCallback;
            r9 = r8.default;
            r8 = make27657(r35);
            r9 = Reflect.apply(r9, r1, [r8]);
            r8 = [];
            r8[0] = r54;
            r8[1] = r53;
            r8[2] = r56;
            r8[3] = r60;
            r8[4] = r59;
            r8[5] = r58;
            r8[6] = r57;
            r9 = Reflect.apply(r34, r1, [r9, r8]);
            r8 = r21[77];
            r8 = Reflect.apply(r23, r1, [r8]);
            r34 = r8.useContinueFailed;
            r8 = {api: null, sessionId: null, subagentParentId: null, sendingRef: null, setSending: null, setError: null};
            r8.api = r54;
            r8.sessionId = r53;
            r8.subagentParentId = r56;
            r8.sendingRef = r55;
            r8.setSending = r49;
            r8.setError = r50;
            r8 = Reflect.apply(r34, r1, [r8]);
            r49 = r6.useCallback;
            r34 = [];
            r34[0] = r54;
            r6 = make27658(r35);
            r49 = Reflect.apply(r49, r1, [r6, r34]);
            r6 = r21[77];
            r6 = Reflect.apply(r23, r1, [r6]);
            r34 = r6.useTakeoverAnswers;
            r6 = {api: null, sessionId: null, pendingApproval: null, pendingQuestion: null, isOffline: null, dropQueuedApproval: null, dropQueuedQuestion: null, setError: null, resolvePending: null, showQuestionReply: null, dropQuestionReply: null};
            r6.api = r54;
            r6.sessionId = r53;
            r6.pendingApproval = r36;
            r6.pendingQuestion = r37;
            r53 = make27659(r35);
            r6.isOffline = r53;
            r6.dropQueuedApproval = r52;
            r6.dropQueuedQuestion = r51;
            r6.setError = r50;
            r6.resolvePending = r49;
            r49 = make27660(r35);
            r6.showQuestionReply = r49;
            r35 = make27661(r35);
            r6.dropQuestionReply = r35;
            r6 = Reflect.apply(r34, r1, [r6]);
            r35 = r6.answerApproval;
            r34 = r6.answerQuestion;
            r6 = {completedTurn: null, title: null, messages: null, presentedByTurn: null, turnFactsByTurn: null, running: null, runningTurn: null, interrupted: null, stopAck: null, queue: null, jobs: null, pendingQuestion: null, pendingApproval: null, answerApproval: null, answerQuestion: null, loading: null, historySettled: null, contentSettled: null, historyBehind: null, error: null, retry: null, retrySend: null, hasMore: null, loadingOlder: null, streamState: null, input: null, setInput: null, setAttachments: null, getAttachments: null, send: null, showPendingRow: null, dropPendingRow: null, pickImage: null, captureImage: null, attachRecentPhoto: null, removeAttachment: null, retryAttachment: null, stop: null, continueFailed: null, loadOlder: null};
            r6.completedTurn = r48;
            r6.title = r47;
            r6.messages = H.pilot.codeexVisibleMessages(arg1.sessionId, r46);
            r6.presentedByTurn = r45;
            r6.turnFactsByTurn = r44;
            r6.running = r43;
            r6.runningTurn = r42;
            r6.interrupted = r41;
            r6.stopAck = r40;
            r6.queue = r39;
            r6.jobs = r38;
            r6.pendingQuestion = r37;
            r6.pendingApproval = r36;
            r6.answerApproval = r35;
            r6.answerQuestion = r34;
            r6.loading = r33;
            r6.historySettled = r32;
            r6.contentSettled = r31;
            r6.historyBehind = r30;
            r6.error = r29;
            r6.retry = r28;
            r6.retrySend = r27;
            r6.hasMore = r26;
            r6.loadingOlder = r25;
            r6.streamState = r24;
            r21 = r21[67];
            r21 = Reflect.apply(r23, r1, [r21]);
            r21 = r21.draftTextOf;
            r21 = Reflect.apply(r21, r1, [r22]);
            r6.input = r21;
            r6.setInput = r20;
            r6.setAttachments = r19;
            r6.getAttachments = r18;
            r6.send = r17;
            r6.showPendingRow = r16;
            r6.dropPendingRow = r15;
            r6.pickImage = r14;
            r6.captureImage = r13;
            r6.attachRecentPhoto = r12;
            r6.removeAttachment = r11;
            r6.retryAttachment = r10;
            r6.stop = r9;
            r6.continueFailed = r8;
            r6.loadOlder = r7;
            return r6;
        }
      }
    }, env);
  }

  // F27624
  function make27624(env) {
    return H.capture(function fn27624() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_initialConversationWindow = value4.initialConversationWindow;
      const value5 = env[0];
      const get_session = value5.session;
      const value6 = env[1];
      return get_initialConversationWindow(get_session, value6);
    }, env);
  }

  // F27625
  function make27625(env) {
    return H.capture(function fn27625() {
      const global_Map = H.globalValue("Map");
      const value = Reflect.construct(global_Map, []);
      return H.isObject(value) ? value : void 0;
    }, env);
  }

  // F27626
  function make27626(env) {
    return H.capture(function fn27626() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = r1[11];
      if (!(r2)) {
        r2 = r1[45];
        r0 = void 0;
        r1 = make34379(r0);
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F27627
  function make27627(env) {
    return H.capture(function fn27627() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[13];
      const value4 = value(value3);
      const get_attachmentsOf = value4.attachmentsOf;
      const value5 = env[47];
      return get_attachmentsOf(value5);
    }, env);
  }

  // F27628
  function make27628(env) {
    return H.capture(function fn27628(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[13];
      const value4 = value(value3);
      const get_writeAttachments = value4.writeAttachments;
      const value5 = env[47];
      return get_writeAttachments(value5, arg1);
    }, env);
  }

  // F27629
  function make27629(env) {
    return H.capture(function fn27629(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r4 = arg1;
      r3 = r4;
      if (!(!(typeof r3 === "function"))) {
        r2 = env.p;
        r5 = r2[0];
        r2 = r2[1];
        r2 = r2[14];
        r0 = void 0;
        r2 = Reflect.apply(r5, r0, [r2]);
        r5 = r2.isSendingOf;
        r2 = r1[47];
        r2 = Reflect.apply(r5, r0, [r2]);
        r3 = Reflect.apply(r4, r0, [r2]);
      }
      r2 = env.p;
      r4 = r2[0];
      r2 = r2[1];
      r2 = r2[14];
      r0 = void 0;
      r2 = Reflect.apply(r4, r0, [r2]);
      r2 = r2.writeSending;
      r1 = r1[47];
      r1 = Reflect.apply(r2, r0, [r1, r3]);
      return r0;
    }, env);
  }

  // F27630
  function make27630(env) {
    return H.capture(function fn27630() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[14];
      const value4 = value(value3);
      const get_isSendingOf = value4.isSendingOf;
      const value5 = env[47];
      return get_isSendingOf(value5);
    }, env);
  }

  // F27631 · onStillRunning
  function make27631(env) {
    return H.capture(function onStillRunning() {
      const value = env[15];
      value(true);
      const value2 = env[16];
      const value3 = env[76];
      const get_current = value3.current;
      value2(get_current);
      const value4 = env[51];
      value4(false);
      return void 0;
    }, env);
  }

  // F27632 · onUnconfirmed
  function make27632(env) {
    return H.capture(function onUnconfirmed() {
      const value = env[51];
      value(false);
      return void 0;
    }, env);
  }

  // F27633 · onEffective
  function make27633(env) {
    return H.capture(function onEffective() {
      const value = env[51];
      value(false);
      return void 0;
    }, env);
  }

  // F27634
  function make27634(env) {
    return H.capture(function fn27634() {
      return void 0;
    }, env);
  }

  // F27635
  function make27635(env) {
    return H.capture(function fn27635() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[17];
      const value4 = value(value3);
      const get_createStreamDeltaCoalescer = value4.createStreamDeltaCoalescer;
      const value5 = {apply: null, draftChars: null};
      value5.apply = make34380(env);
      value5.draftChars = make34381(env);
      return get_createStreamDeltaCoalescer(value5);
    }, env);
  }

  // F27636
  function make27636(env) {
    return H.capture(function fn27636() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r3 = r1[1];
      r0 = void 0;
      if (!(r3)) {
        return r0;
      }
      r2 = env.p;
      r4 = r2[0];
      r2 = r2[1];
      r2 = r2[19];
      r2 = Reflect.apply(r4, r0, [r2]);
      r2 = r2.bindStreamDrafts;
      r2 = Reflect.apply(r2, r0, [r3]);
      r1 = make34382(r1);
      return r1;
    }, env);
  }

  // F27637
  function make27637(env) {
    return H.capture(function fn27637() {
      return void 0;
    }, env);
  }

  // F27638
  function make27638(env) {
    return H.capture(function fn27638() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[22];
      const value4 = value(value3);
      const get_createSendContentWatch = value4.createSendContentWatch;
      const value5 = {pull: null};
      value5.pull = make34383(env);
      return get_createSendContentWatch(value5);
    }, env);
  }

  // F27639
  function make27639(env) {
    return H.capture(function fn27639(arg1) {
      const get_p = env.p;
      const scope = H.scope(get_p);
      scope[0] = arg1;
      const value = env[10];
      const value2 = make34384(scope);
      return value(value2);
    }, env);
  }

  // F27640
  function make27640(env) {
    return H.capture(function fn27640() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r3 = r2[99];
      r3 = r3.current;
      r0 = null;
      if (!(!(r3 === r0))) {
        r4 = r2[75];
        r3 = r4.cancelPending;
        r3 = Reflect.apply(r3, r4, []);
        r3 = env.p;
        r4 = r3[0];
        r3 = r3[1];
        r5 = r3[18];
        r0 = void 0;
        r5 = Reflect.apply(r4, r0, [r5]);
        r6 = r5.dropFrozenDrafts;
        r5 = r2[73];
        r5 = Reflect.apply(r6, r0, [r5]);
        r5 = r2[72];
        r1 = false;
        r5.current = r1;
        r3 = r3[19];
        r3 = Reflect.apply(r4, r0, [r3]);
        r3 = r3.clearStreamDrafts;
        r2 = r2[1];
        r2 = Reflect.apply(r3, r0, [r2]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F27641
  function make27641(env) {
    return H.capture(function fn27641(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r6 = arg1;
            r5 = r4[76];
            r5 = r5.current;
            if (!(r6 === r5)) { block = 250; continue; }
            r5 = r4[78];
            r7 = r5.current;
            r5 = r7.get;
            r7 = Reflect.apply(r5, r7, [r6]);
            r5 = "completed";
            if (!(r7 === r5)) { block = 250; continue; }
            r5 = arg2;
            if (r5) { block = 96; continue; }
            r7 = r4[99];
            r7.current = r6;
            r7 = r4[15];
            r1 = false;
            r2 = void 0;
            r7 = Reflect.apply(r7, r2, [r1]);
            r7 = r4[16];
            r1 = null;
            r7 = Reflect.apply(r7, r2, [r1]);
            r1 = true;
            return r1;
          case 96:
            r10 = r5.blocks;
            r2 = null;
            r3 = r10 == r2;
            r1 = void 0;
            r7 = void 0;
            if (r3) { block = 130; continue; }
            r9 = r10.some;
            r8 = make34385(r1);
            r7 = Reflect.apply(r9, r10, [r8]);
          case 130:
            if (r7) { block = 246; continue; }
            r7 = r5.timing;
            if (!(r7 === r1)) { block = 182; continue; }
            r8 = r5.text;
            r7 = "";
            if (!(r8 === r7)) { block = 182; continue; }
            r7 = r5.blocks;
            if (!r7) { block = 242; continue; }
            r5 = r5.blocks;
            r5 = r5.length;
            r0 = 0;
            if (r5 === r0) { block = 242; continue; }
          case 182:
            r5 = r4[17];
            r5 = Reflect.apply(r5, r1, [r6]);
            r5 = r4[99];
            r5.current = r2;
            r5 = r4[109];
            r5 = Reflect.apply(r5, r1, []);
            r5 = r4[51];
            r3 = false;
            r5 = Reflect.apply(r5, r1, [r3]);
            r5 = r4[15];
            r5 = Reflect.apply(r5, r1, [r3]);
            r4 = r4[16];
            r4 = Reflect.apply(r4, r1, [r2]);
            r1 = true;
            return r1;
          case 242:
            r1 = false;
            return r1;
          case 246:
            r1 = false;
            return r1;
          case 250:
            r1 = false;
            return r1;
        }
      }
    }, env);
  }

  // F27642
  function make27642(env) {
    return H.capture(function fn27642() {
      const value = env[17];
      value(null);
      const value2 = env[109];
      value2();
      const value3 = env[51];
      value3(false);
      const value4 = env[15];
      value4(false);
      const value5 = env[16];
      value5(null);
      return void 0;
    }, env);
  }

  // F27643
  function make27643(env) {
    return H.capture(function fn27643(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r4 = env.p;
            r5 = H.scope(r4);
            r6 = arg1;
            r5[0] = r6;
            r8 = r6.t;
            switch (r8) {
              case "setApproval": block = 1665; break;
              case "setPendingQuestion": block = 1665; break;
              case "clearPendingQuestion": block = 1665; break;
              case "clearApproval": block = 1646; break;
              case "setTitle": block = 1628; break;
              case "bumpRevision": block = 1602; break;
              case "turnStart": block = 1319; break;
              case "adoptTurn": block = 1319; break;
              case "turnEnd": block = 920; break;
              case "upsert": block = 870; break;
              case "upsertCompaction": block = 852; break;
              case "structural": block = 834; break;
              case "turnFacts": block = 809; break;
              case "presented": block = 769; break;
              case "markStreamActive": block = 753; break;
              case "streamAttemptReset": block = 703; break;
              case "textDelta": block = 655; break;
              case "reasoningDelta": block = 607; break;
              case "toolCallDelta": block = 558; break;
              case "blockStart": block = 519; break;
              case "blockEnd": block = 477; break;
              case "assistantMessage": block = 256; break;
              case "toolResult": block = 228; break;
              case "setQueue": block = 210; break;
              case "setJobs": block = 192; break;
              case "liveSteps": block = 138; break;
              case "sessionProjection": block = 86; break;
              case "workflowRuns": block = 43; break;
              default: block = 1740;
            }
            continue;
          case 43:
            r9 = r4[0];
            r8 = r4[1];
            r8 = r8[37];
            r1 = void 0;
            r8 = Reflect.apply(r9, r1, [r8]);
            r10 = r8.applyWorkflowRuns;
            r9 = r7[1];
            r8 = r6.runs;
            r8 = Reflect.apply(r10, r1, [r9, r8]);
            return r1;
          case 86:
            r9 = r4[0];
            r8 = r4[1];
            r8 = r8[36];
            r1 = void 0;
            r8 = Reflect.apply(r9, r1, [r8]);
            r11 = r8.applySessionProjection;
            r10 = r7[1];
            r9 = r6.values;
            r8 = r7[0];
            r8 = r8.session;
            r8 = Reflect.apply(r11, r1, [r10, r9, r8]);
            return r1;
          case 138:
            r9 = r4[0];
            r8 = r4[1];
            r8 = r8[31];
            r1 = void 0;
            r8 = Reflect.apply(r9, r1, [r8]);
            r12 = r8.applyLiveSteps;
            r19 = r7[1];
            r18 = r6.steps;
            r17 = r6.full;
            r16 = r6.turn;
            r20 = void 0;
            r8 = Reflect.apply(r12, r20, [r19, r18, r17, r16]);
            return r1;
          case 192:
            r9 = r7[20];
            r1 = void 0;
            r8 = make34393(r5);
            r8 = Reflect.apply(r9, r1, [r8]);
            return r1;
          case 210:
            r9 = r7[18];
            r1 = void 0;
            r8 = make34392(r5);
            r8 = Reflect.apply(r9, r1, [r8]);
            return r1;
          case 228:
            r8 = r6.patch;
            r5[1] = r8;
            r9 = r7[10];
            r1 = void 0;
            r8 = make34391(r5);
            r8 = Reflect.apply(r9, r1, [r8]);
            return r1;
          case 256:
            r9 = r7[103];
            r8 = r7[19];
            r8 = r8.current;
            r1 = void 0;
            r8 = Reflect.apply(r9, r1, [r8]);
            r8 = r7[41];
            r10 = r8.current;
            r9 = r10.some;
            r8 = make34390(r5);
            r8 = Reflect.apply(r9, r10, [r8]);
            if (r8) { block = 373; continue; }
            r9 = r4[0];
            r8 = r4[1];
            r8 = r8[32];
            r8 = Reflect.apply(r9, r1, [r8]);
            r12 = r8.streamReveal;
            r11 = r12.settle;
            r10 = r7[1];
            r8 = r6.message;
            r9 = r8.id;
            r8 = r6.message;
            r8 = r8.text;
            r2 = null;
            if (!(r8 == r2)) { block = 366; continue; }
            r8 = "";
          case 366:
            r8 = Reflect.apply(r11, r12, [r10, r9, H.pilot.codeexAnswerText(r10, r8)]);
          case 373:
            r9 = r7[101];
            r8 = r6.message;
            r8 = Reflect.apply(r9, r1, [r8]);
            r8 = r6.turn;
            r2 = null;
            if (r8 === r2) { block = 475; continue; }
            r8 = r6.turn;
            if (r8 === r1) { block = 475; continue; }
            r8 = r7[79];
            r11 = r8.current;
            r10 = r11.set;
            r9 = r6.turn;
            r8 = r6.message;
            r8 = Reflect.apply(r10, r11, [r9, r8]);
            r9 = r6.turn;
            r8 = r7[76];
            r8 = r8.current;
            if (!(r9 === r8)) { block = 475; continue; }
            r10 = r7[110];
            r9 = r6.turn;
            r8 = r6.message;
            r8 = Reflect.apply(r10, r1, [r9, r8]);
          case 475:
            return r1;
          case 477:
            r9 = r4[0];
            r8 = r4[1];
            r8 = r8[19];
            r1 = void 0;
            r8 = Reflect.apply(r9, r1, [r8]);
            r10 = r8.finishToolCallBlock;
            r9 = r7[1];
            r8 = r6.index;
            r8 = Reflect.apply(r10, r1, [r9, r8]);
            return r1;
          case 519:
            r9 = r4[0];
            r8 = r4[1];
            r8 = r8[19];
            r1 = void 0;
            r8 = Reflect.apply(r9, r1, [r8]);
            r9 = r8.setDrafting;
            r8 = r7[1];
            r2 = false;
            r8 = Reflect.apply(r9, r1, [r8, r2]);
            return r1;
          case 558:
            r9 = r4[0];
            r8 = r4[1];
            r8 = r8[19];
            r1 = void 0;
            r8 = Reflect.apply(r9, r1, [r8]);
            r11 = r8.applyToolCallDelta;
            r10 = r7[1];
            r9 = r6.index;
            r8 = r6.delta;
            r8 = Reflect.apply(r11, r1, [r10, r9, r8]);
            return r1;
          case 607:
            r9 = r4[0];
            r8 = r4[1];
            r8 = r8[19];
            r1 = void 0;
            r8 = Reflect.apply(r9, r1, [r8]);
            r11 = r8.appendReasoningDraft;
            r10 = r7[1];
            r9 = r6.index;
            r8 = r6.text;
            r8 = Reflect.apply(r11, r1, [r10, r9, r8]);
            return r1;
          case 655:
            r9 = r4[0];
            r8 = r4[1];
            r8 = r8[19];
            r1 = void 0;
            r8 = Reflect.apply(r9, r1, [r8]);
            r11 = r8.appendTextDraft;
            r10 = r7[1];
            r9 = r6.index;
            r8 = r6.text;
            r8 = Reflect.apply(r11, r1, [r10, r9, r8]);
            return r1;
          case 703:
            r8 = r6.scope;
            r1 = null;
            if (r8 === r1) { block = 731; continue; }
            r9 = r7[77];
            r8 = r6.scope;
            r9.current = r8;
          case 731:
            r8 = r7[99];
            r8.current = r1;
            r8 = r7[109];
            r1 = void 0;
            r8 = Reflect.apply(r8, r1, []);
            return r1;
          case 753:
            r8 = r7[72];
            r1 = true;
            r8.current = r1;
            r1 = void 0;
            return r1;
          case 769:
            r9 = r7[28];
            r1 = void 0;
            r8 = make34389(r5);
            r8 = Reflect.apply(r9, r1, [r8]);
            r9 = r7[71];
            r8 = r9.current;
            r0 = 1;
            r8 = r8 + r0;
            r9.current = r8;
            return r1;
          case 809:
            r10 = r7[29];
            r9 = r6.turn;
            r8 = r6.facts;
            r1 = void 0;
            r8 = Reflect.apply(r10, r1, [r9, r8]);
            return r1;
          case 834:
            r9 = r7[10];
            r1 = void 0;
            r8 = make34388(r5);
            r8 = Reflect.apply(r9, r1, [r8]);
            return r1;
          case 852:
            r9 = r7[10];
            r1 = void 0;
            r8 = make34387(r5);
            r8 = Reflect.apply(r9, r1, [r8]);
            return r1;
          case 870:
            r9 = r7[101];
            r8 = r6.message;
            r1 = void 0;
            r8 = Reflect.apply(r9, r1, [r8]);
            r8 = r6.message;
            r9 = r8.role;
            r8 = "user";
            if (!(r9 === r8)) { block = 918; continue; }
            r8 = r7[18];
            r5 = make34386(r5);
            r5 = Reflect.apply(r8, r1, [r5]);
          case 918:
            return r1;
          case 920:
            r11 = r7[15];
            r10 = r6.turn;
            r9 = r6.seq;
            r12 = ["completed", "aborted", "error", "max-tokens"];
            r8 = r12.includes;
            r5 = r6.reason;
            r5 = Reflect.apply(r8, r12, [r5]);
            r1 = void 0;
            r8 = void 0;
            if (!r5) { block = 971; continue; }
            r8 = r6.reason;
          case 971:
            r14 = r6.time;
            r20 = void 0;
            r19 = false;
            r18 = r10;
            r17 = r9;
            r16 = false;
            r15 = r8;
            r5 = Reflect.apply(r11, r20, [r19, r18, r17, r16, r15, r14]);
            if (r5) { block = 1001; continue; }
            return r1;
          case 1001:
            r8 = r4[0];
            r5 = r4[1];
            r9 = r5[32];
            r9 = Reflect.apply(r8, r1, [r9]);
            r11 = r9.streamReveal;
            r9 = r11.finish;
            r10 = r7[1];
            r9 = Reflect.apply(r9, r11, [r10]);
            r9 = r7[97];
            r0 = 0;
            r9.current = r0;
            r11 = r7[56];
            r9 = r6.turn;
            r9 = Reflect.apply(r11, r1, [r9]);
            r9 = r6.turn;
            r2 = null;
            if (r9 === r2) { block = 1115; continue; }
            r9 = r6.turn;
            if (r9 === r1) { block = 1115; continue; }
            r9 = r7[78];
            r13 = r9.current;
            r12 = r13.set;
            r11 = r6.turn;
            r9 = r6.reason;
            r9 = Reflect.apply(r12, r13, [r11, r9]);
          case 1115:
            r11 = r6.reason;
            r9 = "error";
            if (r11 === r9) { block = 1141; continue; }
            r11 = r6.reason;
            r9 = "max-tokens";
            if (!(r11 === r9)) { block = 1188; continue; }
          case 1141:
            r5 = r5[30];
            r5 = Reflect.apply(r8, r1, [r5]);
            r8 = r5.getSessionStore;
            r5 = r7[0];
            r9 = Reflect.apply(r8, r1, [r5]);
            r8 = r9.markSessionErrorOptimistic;
            r5 = r6.turn;
            if (!(r5 == r2)) { block = 1182; continue; }
            r5 = void 0;
          case 1182:
            r5 = Reflect.apply(r8, r9, [r10, r5]);
          case 1188:
            r5 = r6.structural;
            if (!r5) { block = 1212; continue; }
            r8 = r7[101];
            r5 = r6.structural;
            r5 = Reflect.apply(r8, r1, [r5]);
          case 1212:
            r8 = r6.reason;
            r5 = "completed";
            if (!(r8 === r5)) { block = 1243; continue; }
            r5 = r6.turn;
            if (r5 === r2) { block = 1243; continue; }
            r5 = r6.turn;
            if (!(r5 === r1)) { block = 1253; continue; }
          case 1243:
            r5 = r7[111];
            r5 = Reflect.apply(r5, r1, []);
            block = 1317; continue;
          case 1253:
            r9 = r7[110];
            r8 = r6.turn;
            r5 = r7[72];
            r10 = r5.current;
            r5 = void 0;
            if (r10) { block = 1300; continue; }
            r10 = r7[79];
            r12 = r10.current;
            r11 = r12.get;
            r10 = r6.turn;
            r5 = Reflect.apply(r11, r12, [r10]);
          case 1300:
            r5 = Reflect.apply(r9, r1, [r8, r5]);
            if (r5) { block = 1317; continue; }
            r5 = r7[111];
            r5 = Reflect.apply(r5, r1, []);
          case 1317:
            return r1;
          case 1319:
            r10 = r7[15];
            r9 = r6.turn;
            r8 = r6.seq;
            r12 = r6.t;
            r1 = void 0;
            r11 = "turnStart";
            r5 = void 0;
            if (!(r12 === r11)) { block = 1358; continue; }
            r5 = r6.time;
          case 1358:
            r2 = false;
            r19 = true;
            r20 = void 0;
            r18 = r9;
            r17 = r8;
            r16 = false;
            r15 = void 0;
            r14 = r5;
            r5 = Reflect.apply(r10, r20, [r19, r18, r17, r16, r15, r14]);
            if (r5) { block = 1386; continue; }
            return r1;
          case 1386:
            r5 = r7[57];
            r5 = Reflect.apply(r5, r1, []);
            r8 = r7[103];
            r5 = r7[19];
            r5 = r5.current;
            r5 = Reflect.apply(r8, r1, [r5]);
            r9 = r4[0];
            r5 = r4[1];
            r8 = r5[28];
            r8 = Reflect.apply(r9, r1, [r8]);
            r10 = r8.clearSendAwaiting;
            r8 = r7[1];
            r10 = Reflect.apply(r10, r1, [r8]);
            r10 = r5[29];
            r10 = Reflect.apply(r9, r1, [r10]);
            r12 = r10.noteTurnStarted;
            r10 = r7[46];
            r10 = Reflect.apply(r12, r1, [r10, r8]);
            r12 = r7[76];
            r10 = r6.turn;
            r12.current = r10;
            r10 = r6.t;
            if (!(r10 === r11)) { block = 1600; continue; }
            r10 = r5[30];
            r10 = Reflect.apply(r9, r1, [r10]);
            r11 = r10.getSessionStore;
            r10 = r7[0];
            r11 = Reflect.apply(r11, r1, [r10]);
            r10 = r11.clearSessionErrorOptimistic;
            r10 = Reflect.apply(r10, r11, [r8]);
            r11 = r7[16];
            r10 = r6.turn;
            r10 = Reflect.apply(r11, r1, [r10]);
            r10 = r7[17];
            r3 = null;
            r10 = Reflect.apply(r10, r1, [r3]);
            r10 = r7[99];
            r10.current = r3;
            r10 = r7[109];
            r10 = Reflect.apply(r10, r1, []);
            r10 = r7[51];
            r10 = Reflect.apply(r10, r1, [r2]);
            r5 = r5[31];
            r5 = Reflect.apply(r9, r1, [r5]);
            r5 = r5.resetLiveSteps;
            r5 = Reflect.apply(r5, r1, [r8]);
          case 1600:
            return r1;
          case 1602:
            r8 = r7[71];
            r5 = r8.current;
            r0 = 1;
            r5 = r5 + r0;
            r8.current = r5;
            r1 = void 0;
            return r1;
          case 1628:
            r8 = r7[8];
            r5 = r6.value;
            r1 = void 0;
            r5 = Reflect.apply(r8, r1, [r5]);
            return r1;
          case 1646:
            r8 = r7[27];
            r5 = r6.approvalId;
            r1 = void 0;
            r5 = Reflect.apply(r8, r1, [r5]);
            return r1;
          case 1665:
            r5 = r4[0];
            r4 = r4[1];
            r4 = r4[27];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
            r5 = r4.applyPendingCardFrame;
            r4 = {setApproval: null, setPendingQuestion: null, dropQuestion: null, cardAt: null};
            r8 = r7[24];
            r4.setApproval = r8;
            r8 = r7[25];
            r4.setPendingQuestion = r8;
            r8 = r7[26];
            r4.dropQuestion = r8;
            r7 = r7[21];
            r4.cardAt = r7;
            r4 = Reflect.apply(r5, r1, [r6, r4]);
            return r1;
          case 1740:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F27644
  function make27644(env) {
    return H.capture(function fn27644(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[38];
      const value4 = value(value3);
      const get_runBackgroundUpdate = value4.runBackgroundUpdate;
      const value5 = make34394(scope);
      get_runBackgroundUpdate(value5);
      return void 0;
    }, env);
  }

  // F27645
  function make27645(env) {
    return H.capture(function fn27645(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env.p;
            r5 = r2[0];
            r2 = r2[1];
            r3 = r2[40];
            r1 = void 0;
            r3 = Reflect.apply(r5, r1, [r3]);
            r3 = r3.isStreamEventsFrozen;
            r3 = Reflect.apply(r3, r1, []);
            if (r3) { block = 432; continue; }
            r7 = env;
            r6 = arg1;
            r9 = r7[1];
            r10 = r7[0];
            r3 = r2[19];
            r3 = Reflect.apply(r5, r1, [r3]);
            if (r6?.type) require('../../network/deviceRecovery').received(r10);
            r11 = H.pilot.codeexAnswerFrame;
            r11 = Reflect.apply(r11, r3, [r10, r9, r6]);
            if (r11) { block = 432; continue; }
            r8 = r7[81];
            r3 = r2[41];
            r3 = Reflect.apply(r5, r1, [r3]);
            r13 = r3.consumeStreamBaseline;
            r19 = r8.current;
            r18 = r6.type;
            r4 = r7[75];
            r15 = r7[73];
            r14 = r7[72];
            r20 = void 0;
            r17 = r9;
            r16 = r4;
            r3 = Reflect.apply(r13, r20, [r19, r18, r17, r16, r15, r14]);
            r8.current = r3;
            r3 = r2[39];
            r3 = Reflect.apply(r5, r1, [r3]);
            r8 = r3.actionTraceBatch;
            r3 = "stream:received";
            r3 = Reflect.apply(r8, r1, [r3]);
            r3 = r2[29];
            r3 = Reflect.apply(r5, r1, [r3]);
            r8 = r3.noteStreamFrame;
            r3 = r7[46];
            r3 = Reflect.apply(r8, r1, [r3, r9, r6]);
            r9 = r7[96];
            r8 = r9.noteFrame;
            r3 = r6.type;
            r3 = Reflect.apply(r8, r9, [r3]);
            r8 = r6.type;
            r3 = "assistant/message";
            if (r8 === r3) { block = 240; continue; }
            r8 = r6.type;
            r3 = "user/message";
            if (!(r8 === r3)) { block = 315; continue; }
          case 240:
            r3 = globalThis;
            r10 = H.globalValue("Number");
            r9 = r10.isSafeInteger;
            r8 = r6.seq;
            r8 = Reflect.apply(r9, r10, [r8]);
            if (!r8) { block = 315; continue; }
            r8 = r6.seq;
            r0 = 0;
            if (!(r8 > r0)) { block = 315; continue; }
            r8 = r7[59];
            r11 = H.globalValue("Math");
            r10 = r11.max;
            r9 = r8.current;
            r3 = r6.seq;
            r3 = Reflect.apply(r10, r11, [r9, r3]);
            r8.current = r3;
          case 315:
            r3 = r4.dispatch;
            r2 = r2[42];
            r2 = Reflect.apply(r5, r1, [r2]);
            r5 = r2.reduceFrame;
            r2 = {currentTurn: null, streamScope: null, turnEndReason: null, latestAssistant: null, now: null};
            r8 = r7[76];
            r8 = r8.current;
            r2.currentTurn = r8;
            r8 = r7[77];
            r8 = r8.current;
            r2.streamScope = r8;
            r8 = r7[78];
            r8 = r8.current;
            r2.turnEndReason = r8;
            r7 = r7[79];
            r7 = r7.current;
            r2.latestAssistant = r7;
            r7 = globalThis;
            r8 = H.globalValue("Date");
            r7 = r8.now;
            r7 = Reflect.apply(r7, r8, []);
            r2.now = r7;
            r2 = Reflect.apply(r5, r1, [r6, r2]);
            r2 = Reflect.apply(r3, r4, [r2]);
            return r1;
          case 432:
            return r1;
        }
      }
    }, env);
  }

  // F27646
  function make27646(env) {
    return H.capture(function fn27646(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r3 = arg1;
      r2 = "approval";
      if (!(r3 === r2)) {
        r4 = r1[23];
        r0 = void 0;
        r2 = [];
        r2 = Reflect.apply(r4, r0, [r2]);
      }
      r2 = "question";
      if (!(r3 === r2)) {
        r2 = r1[22];
        r0 = void 0;
        r1 = [];
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F27647
  function make27647(env) {
    return H.capture(function fn27647() {
      const scope = H.scope(env);
      const value = arguments[0];
      scope[0] = value;
      const value2 = arguments[1];
      scope[1] = value2;
      const value3 = arguments[2];
      scope[2] = value3;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      const value4 = H.generator(make34395(scope));
      const get_next = value4.next;
      Reflect.apply(get_next, value4, []);
      return value4;
    }, env);
  }

  // F27648
  function make27648(env) {
    return H.capture(function fn27648() {
      const value = env[119];
      const value2 = env[92];
      const get_current = value2.current;
      return value(false, get_current);
    }, env);
  }

  // F27649
  function make27649(env) {
    return H.capture(function fn27649() {
      const scope = H.scope(env);
      const value = arguments[0];
      scope[0] = value;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      const value2 = H.generator(make34396(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F27650
  function make27650(env) {
    return H.capture(function fn27650() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44;
      r8 = env;
      r24 = r8[1];
      if (!(r24)) {
        r1 = void 0;
        return r1;
      }
      r5 = H.scope(env);
      r20 = r8[92];
      r6 = r20.current;
      r23 = H.inc(r6);
      r20.current = r23;
      r5[0] = r23;
      r21 = r8[54];
      r2 = true;
      r21.current = r2;
      r31 = r8[82];
      r3 = false;
      r31.current = r3;
      r19 = r8[69];
      r19.current = r3;
      r16 = r8[88];
      r16.current = r3;
      r15 = r8[89];
      r1 = null;
      r15.current = r1;
      r12 = r8[60];
      r6 = [];
      r12.current = r6;
      r7 = r8[86];
      r6 = [];
      r7.current = r6;
      r6 = r8[87];
      r7 = r6.current;
      r6 = r7.clear;
      r6 = Reflect.apply(r6, r7, []);
      r14 = r8[58];
      r0 = 0;
      r14.current = r0;
      r13 = r8[59];
      r13.current = r0;
      r28 = r8[85];
      r28.current = r1;
      r6 = r8[99];
      r6.current = r1;
      r6 = r8[65];
      r6.current = r0;
      r25 = env.p;
      r7 = r25[0];
      r6 = r25[1];
      r9 = r6[29];
      r1 = void 0;
      r9 = Reflect.apply(r7, r1, [r9]);
      r9 = r9.resetStreamStatus;
      r33 = r8[46];
      r9 = Reflect.apply(r9, r1, [r33, r24]);
      r32 = r8[63];
      r32.current = r0;
      r9 = r8[83];
      r9.current = r0;
      r9 = r8[6];
      r22 = r9;
      if (r22) {
        r10 = r8[70];
        r10 = r10.current;
        r22 = !r10;
      }
      if (r9) {
        r9 = r8[70];
        r9.current = r2;
      }
      r10 = r8[30];
      r11 = r8[70];
      r9 = r11.current;
      r2 = !r9;
      r9 = Reflect.apply(r10, r1, [r2]);
      r9 = r8[31];
      r9 = Reflect.apply(r9, r1, [r3]);
      r9 = r8[32];
      r9 = Reflect.apply(r9, r1, [r3]);
      r18 = r8[33];
      r18.current = r3;
      r17 = r8[45];
      r9 = "connecting";
      r9 = Reflect.apply(r17, r1, [r9]);
      r17 = r8[18];
      r9 = make34397(r1);
      r9 = Reflect.apply(r17, r1, [r9]);
      r17 = r8[20];
      r9 = [];
      r9 = Reflect.apply(r17, r1, [r9]);
      r5[1] = r3;
      r9 = r6[51];
      r9 = Reflect.apply(r7, r1, [r9]);
      r17 = r9.createChatStreamPoller;
      r9 = {isConnected: null, isActive: null, poll: null, onError: null, isDeviceOffline: null, rtt: null, onPauseChange: null};
      r26 = make34398(r8);
      r9.isConnected = r26;
      r26 = make34399(r5);
      r9.isActive = r26;
      r26 = H.scope(r5);
      r26[0] = r1;
      r27 = r25[2];
      r29 = r27.default;
      r27 = make37581(r26);
      r27 = Reflect.apply(r29, r1, [r27]);
      r26[0] = r27;
      r26 = make37582(r26);
      r9.poll = r26;
      r25 = make34400(r25);
      r9.onError = r25;
      r25 = make34401(r8);
      r9.isDeviceOffline = r25;
      r25 = make34402(r8);
      r9.rtt = r25;
      r25 = make34403(r5);
      r9.onPauseChange = r25;
      r25 = Reflect.apply(r17, r1, [r9]);
      r5[2] = r25;
      r30 = make34404(r5);
      r5[3] = r30;
      r9 = make34406(r5);
      r5[4] = r9;
      r9 = r6[53];
      r9 = Reflect.apply(r7, r1, [r9]);
      r17 = r9.createStreamStableGate;
      r9 = {isLive: null, onStable: null};
      r26 = make34407(r5);
      r9.isLive = r26;
      r26 = make34408(r8);
      r9.onStable = r26;
      r9 = Reflect.apply(r17, r1, [r9]);
      r5[5] = r9;
      r9 = make34409(r5);
      r5[6] = r9;
      r17 = r8[53];
      r17.current = r9;
      r17 = r6[29];
      r17 = Reflect.apply(r7, r1, [r17]);
      r26 = r17.setStreamReconnectHandler;
      r17 = make34410(r8);
      r17 = Reflect.apply(r26, r1, [r33, r24, r17]);
      r2 = Reflect.apply(r9, r1, []);
      r17 = r25.start;
      r17 = Reflect.apply(r17, r25, []);
      r27 = r8[114];
      r17 = Reflect.apply(r27, r1, []);
      if (!(r22)) {
        r17 = r8[120];
        r17 = Reflect.apply(r17, r1, [r23]);
      }
      r29 = make34405(r5);
      r17 = {remove: null};
      r25 = r6[53];
      r25 = Reflect.apply(r7, r1, [r25]);
      r26 = r25.subscribeChatStreamLifecycle;
      r25 = {lifecycle: null, sessionId: null, statusDeviceId: null, isStopped: null, mountedRef: null, lifecycleRef: null, reconnectTimerRef: null, reconnectAttemptRef: null, streamConnectedRef: null, foregroundRecoveryRef: null, foregroundRecoveryAtRef: null, closeStream: null, stopPolling: null, startPolling: null, connect: null, resync: null, syncRunningState: null, reconcilePending: null, resyncGate: null, contentSettledRef: null, markContentSynced: null};
      r25.lifecycle = r23;
      r25.sessionId = r24;
      r25.statusDeviceId = r33;
      r33 = make34411(r5);
      r25.isStopped = r33;
      r25.mountedRef = r21;
      r25.lifecycleRef = r20;
      r33 = r8[62];
      r25.reconnectTimerRef = r33;
      r25.reconnectAttemptRef = r32;
      r25.streamConnectedRef = r31;
      r31 = r8[67];
      r25.foregroundRecoveryRef = r31;
      r31 = r8[68];
      r25.foregroundRecoveryAtRef = r31;
      r31 = make34412(r8);
      r25.closeStream = r31;
      r25.stopPolling = r30;
      r25.startPolling = r29;
      r25.connect = r9;
      r9 = r8[119];
      r25.resync = r9;
      r29 = r8[120];
      r25.syncRunningState = r29;
      r25.reconcilePending = r27;
      r27 = {inFlight: null, owner: null, pending: null};
      r29 = r8[84];
      r27.inFlight = r29;
      r29 = r8[93];
      r27.owner = r29;
      r27.pending = r28;
      r25.resyncGate = r27;
      r25.contentSettledRef = r18;
      r27 = make34413(r8);
      r25.markContentSynced = r27;
      r25 = Reflect.apply(r26, r1, [r25]);
      r17.remove = r25;
      r5[7] = r17;
      r17 = r8[34];
      r25 = Reflect.apply(r17, r1, [r3]);
      r6 = r6[4];
      r6 = Reflect.apply(r7, r1, [r6]);
      r7 = r6.mountChatHistory;
      r6 = {api: null, sessionId: null, historyAddress: null, lifecycle: null, skipInitialHistory: null, stopped: null, mountedRef: null, lifecycleRef: null, historyReadyRef: null, contentSettledRef: null, setHistoryBehind: null, cacheHydratedRef: null, hydratedSessionRef: null, receivedSeqRef: null, messageSeqRef: null, bufferedEventsRef: null, initialHistoryRetryTimerRef: null, initialHistoryErrorTimerRef: null, initialHistoryLoadedRef: null, olderPoolRef: null, olderPoolEndRef: null, prefetchTimerRef: null, setMessages: null, setHasMore: null, setError: null, setLoading: null, onSessionGone: null, installHistory: null, releaseHistoryBarrier: null, resync: null, handleEvent: null};
      r25 = r8[0];
      r6.api = r25;
      r6.sessionId = r24;
      r24 = r8[4];
      r6.historyAddress = r24;
      r6.lifecycle = r23;
      r6.skipInitialHistory = r22;
      r22 = make34414(r5);
      r6.stopped = r22;
      r6.mountedRef = r21;
      r6.lifecycleRef = r20;
      r6.historyReadyRef = r19;
      r6.contentSettledRef = r18;
      r6.setHistoryBehind = r17;
      r6.cacheHydratedRef = r16;
      r6.hydratedSessionRef = r15;
      r6.receivedSeqRef = r14;
      r6.messageSeqRef = r13;
      r6.bufferedEventsRef = r12;
      r12 = r8[90];
      r6.initialHistoryRetryTimerRef = r12;
      r12 = r8[91];
      r6.initialHistoryErrorTimerRef = r12;
      r6.initialHistoryLoadedRef = r11;
      r11 = r8[42];
      r6.olderPoolRef = r11;
      r11 = r8[43];
      r6.olderPoolEndRef = r11;
      r11 = r8[44];
      r6.prefetchTimerRef = r11;
      r11 = r8[10];
      r6.setMessages = r11;
      r11 = r8[39];
      r6.setHasMore = r11;
      r11 = r8[38];
      r6.setError = r11;
      r6.setLoading = r10;
      r10 = r8[7];
      r6.onSessionGone = r10;
      r10 = r8[116];
      r6.installHistory = r10;
      r10 = r8[117];
      r6.releaseHistoryBarrier = r10;
      r6.resync = r9;
      r8 = r8[113];
      r6.handleEvent = r8;
      r6 = Reflect.apply(r7, r1, [r6]);
      r5 = make34415(r5);
      return r5;
    }, env);
  }

  // F27651 · isContentSettled
  function make27651(env) {
    return H.capture(function isContentSettled() {
      const value = env[33];
      return value.current;
    }, env);
  }

  // F27652 · onContentSynced
  function make27652(env) {
    return H.capture(function onContentSynced() {
      const value = env[34];
      return value(false);
    }, env);
  }

  // F27653 · isRunning
  function make27653(env) {
    return H.capture(function isRunning() {
      const value = env[14];
      return value.current;
    }, env);
  }

  // F27654 · isConnected
  function make27654(env) {
    return H.capture(function isConnected() {
      const value = env[82];
      return value.current;
    }, env);
  }

  // F27655 · reconnect
  function make27655(env) {
    return H.capture(function reconnect() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r3 = r1[53];
      r2 = r3.current;
      r0 = null;
      r0 = r2 == r0;
      r1 = void 0;
      if (!(r0)) {
        r1 = Reflect.apply(r2, r3, []);
      }
      return r1;
    }, env);
  }

  // F27656
  function make27656(env) {
    return H.capture(function fn27656() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      return H.generator(make34418(scope));
    }, env);
  }

  // F27657
  function make27657(env) {
    return H.capture(function fn27657() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make34419(scope));
    }, env);
  }

  // F27658
  function make27658(env) {
    return H.capture(function fn27658(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[30];
      const value4 = value(value3);
      const get_getSessionStore = value4.getSessionStore;
      const value5 = env[0];
      const value6 = get_getSessionStore(value5);
      const get_clearSessionPendingOptimistic = value6.clearSessionPendingOptimistic;
      return Reflect.apply(get_clearSessionPendingOptimistic, value6, [arg1]);
    }, env);
  }

  // F27659 · isOffline
  function make27659(env) {
    return H.capture(function isOffline() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[63];
      const value4 = value(value3);
      const get_offlineReasonOf = value4.offlineReasonOf;
      const value5 = env[0];
      const value6 = get_offlineReasonOf(value5);
      return value6 !== null;
    }, env);
  }

  // F27660 · showQuestionReply
  function make27660(env) {
    return H.capture(function showQuestionReply(arg1, arg2) {
      const value = env[101];
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[75];
      const value5 = value2(value4);
      const get_optimisticQuestionReplyRow = value5.optimisticQuestionReplyRow;
      const value6 = {rpcId: null, questions: null, answers: null, seq: null, time: null};
      const get_rpcId = arg1.rpcId;
      value6.rpcId = get_rpcId;
      const get_questions = arg1.questions;
      value6.questions = get_questions;
      value6.answers = arg2;
      const value7 = env[58];
      const get_current = value7.current;
      value6.seq = get_current;
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value8 = Reflect.apply(get_now, global_Date, []);
      value6.time = value8;
      const value9 = get_optimisticQuestionReplyRow(value6);
      value(value9);
      const value10 = env[71];
      const get_current2 = value10.current;
      const value11 = get_current2 + 1;
      value10.current = value11;
      return void 0;
    }, env);
  }

  // F27661 · dropQuestionReply
  function make27661(env) {
    return H.capture(function dropQuestionReply(arg1) {
      const value = env[106];
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value2 = Reflect.apply(get_concat, "pending-question-reply-", [arg1]);
      return value(value2);
    }, env);
  }

  // F34379
  function make34379(env) {
    return H.capture(function fn34379(arg1) {
      var r0, r1, r2;
      r1 = arg1;
      r0 = "connecting";
      r2 = "reconnecting";
      if (!(r1 === r2)) {
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F34380 · apply
  function make34380(env) {
    return H.capture(function apply(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[18];
      const value4 = value(value3);
      const get_runOrFreeze = value4.runOrFreeze;
      const value5 = env[73];
      const value6 = make37570(env);
      return get_runOrFreeze(arg1, value6, value5);
    }, env);
  }

  // F34381 · draftChars
  function make34381(env) {
    return H.capture(function draftChars() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[19];
      const value4 = value(value3);
      const get_draftCharsOf = value4.draftCharsOf;
      const value5 = env[74];
      const get_current = value5.current;
      return get_draftCharsOf(get_current);
    }, env);
  }

  // F34382
  function make34382(env) {
    return H.capture(function fn34382() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[19];
      const value4 = value(value3);
      const get_releaseStreamDrafts = value4.releaseStreamDrafts;
      const value5 = env[1];
      return get_releaseStreamDrafts(value5);
    }, env);
  }

  // F34383 · pull
  function make34383(env) {
    return H.capture(function pull() {
      const value = env[95];
      const get_current = value.current;
      return Reflect.apply(get_current, value, []);
    }, env);
  }

  // F34384
  function make34384(env) {
    return H.capture(function fn34384(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[23];
      const value4 = value(value3);
      const get_upsertMessages = value4.upsertMessages;
      const value5 = env[0];
      return get_upsertMessages(arg1, value5);
    }, env);
  }

  // F34385
  function make34385(env) {
    return H.capture(function fn34385(arg1) {
      const get_type = arg1.type;
      return get_type === "tool-call";
    }, env);
  }

  // F34386
  function make34386(env) {
    return H.capture(function fn34386(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[33];
      const value4 = value(value3);
      const get_dropClaimedQueueEntries = value4.dropClaimedQueueEntries;
      const value5 = env[0];
      const get_message = value5.message;
      const value6 = [];
      value6[0] = get_message;
      return get_dropClaimedQueueEntries(arg1, value6);
    }, env);
  }

  // F34387
  function make34387(env) {
    return H.capture(function fn34387(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[23];
      const value4 = value(value3);
      const get_upsertCompactionCheckpoint = value4.upsertCompactionCheckpoint;
      const value5 = env[0];
      const get_item = value5.item;
      return get_upsertCompactionCheckpoint(arg1, get_item);
    }, env);
  }

  // F34388
  function make34388(env) {
    return H.capture(function fn34388(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[23];
      const value4 = value(value3);
      const get_applyStructuralEvent = value4.applyStructuralEvent;
      const value5 = env[0];
      const get_event = value5.event;
      return get_applyStructuralEvent(arg1, get_event);
    }, env);
  }

  // F34389
  function make34389(env) {
    return H.capture(function fn34389(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[34];
      const value4 = value(value3);
      const get_foldPresented = value4.foldPresented;
      const value5 = env[0];
      const get_turn = value5.turn;
      const get_files = value5.files;
      return get_foldPresented(arg1, get_turn, get_files);
    }, env);
  }

  // F34390
  function make34390(env) {
    return H.capture(function fn34390(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      const get_message = value.message;
      const get_id2 = get_message.id;
      return get_id === get_id2;
    }, env);
  }

  // F34391
  function make34391(env) {
    return H.capture(function fn34391(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[23];
      const value4 = value(value3);
      const get_patchToolResultState = value4.patchToolResultState;
      const value5 = env[1];
      const get_callId = value5.callId;
      const get_state = value5.state;
      const get_output = value5.output;
      const get_images = value5.images;
      return get_patchToolResultState(arg1, get_callId, get_state, get_output, get_images);
    }, env);
  }

  // F34392
  function make34392(env) {
    return H.capture(function fn34392(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[33];
      const value4 = value(value3);
      const get_mergeQueueFrame = value4.mergeQueueFrame;
      const value5 = env[0];
      const get_value = value5.value;
      return get_mergeQueueFrame(arg1, get_value);
    }, env);
  }

  // F34393
  function make34393(env) {
    return H.capture(function fn34393(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[35];
      const value4 = value(value3);
      const get_mergeJobFrame = value4.mergeJobFrame;
      const value5 = env[0];
      const get_value = value5.value;
      return get_mergeJobFrame(arg1, get_value);
    }, env);
  }

  // F34394
  function make34394(env) {
    return H.capture(function fn34394() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env.p.p;
              r2 = r0[0];
              r1 = r0[1];
              r0 = r1[39];
              r4 = void 0;
              r0 = Reflect.apply(r2, r4, [r0]);
              r0 = r0.beginActionWork;
              r3 = Reflect.apply(r0, r4, []);
              handler = 80;
              r0 = env;
              r5 = env.p;
              r5 = r5[112];
              r0 = r0[0];
              r0 = Reflect.apply(r5, r4, [r0]);
              handler = -1;
              r0 = r1[39];
              r0 = Reflect.apply(r2, r4, [r0]);
              r5 = r0.endActionWork;
              r0 = "stream:apply";
              r0 = Reflect.apply(r5, r4, [r0, r3]);
              return r4;
            case 80:
              handler = -1;
              r0 = caught;
              r1 = r1[39];
              r1 = Reflect.apply(r2, r4, [r1]);
              r2 = r1.endActionWork;
              r1 = "stream:apply";
              r1 = Reflect.apply(r2, r4, [r1, r3]);
              throw r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34395 · ?anon_0_
  function make34395(env) {
    return H.capture(function fn34395() {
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
              r0 = r1[8];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 2097; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r16 = r2;
              r7 = 3;
              r5 = 1;
              r15 = 0;
              r14 = void 0;
              r13 = false;
              r12 = env.p;
              r11 = true;
              r10 = null;
              r9 = 4;
              r8 = "";
              if (r16 === r7) { block = 2063; continue; }
            case 62:
              handler = 2015;
              r2 = r4;
              r1[8] = r4;
              r16 = r1[7];
              if (r15 === r16) { block = 1865; continue; }
              if (r5 === r16) { block = 1362; continue; }
              if (r4 === r16) { block = 1219; continue; }
              if (r7 === r16) { block = 703; continue; }
              if (r3 === r5) { block = 694; continue; }
              if (r3 === r4) { block = 541; continue; }
              r16 = r1[3];
              r16 = r16[3];
              r16 = Reflect.apply(r16, r14, []);
              if (r16) { block = 282; continue; }
              r1[6] = r15;
              r16 = r1[3];
              r17 = r1[4];
              r17 = r17[93];
              r17 = r17.current;
              r16 = r16[1];
              if (!(r17 === r16)) { block = 267; continue; }
              r16 = r1[3];
              r17 = r1[4];
              r18 = r17[84];
              r18.current = r13;
              r18 = r17[93];
              r18.current = r10;
              r18 = r17[85];
              r18 = r18.current;
              r16[5] = r18;
              r17 = r17[85];
              r17.current = r10;
              r16 = r16[5];
              if (!r16) { block = 267; continue; }
              r16 = r1[3];
              r16 = r16[3];
              r16 = Reflect.apply(r16, r14, []);
              if (!r16) { block = 267; continue; }
              r16 = r1[3];
              r17 = r1[4];
              r18 = r17[119];
              r17 = r16[5];
              r17 = r17.forceFull;
              r16 = r16[1];
              r16 = Reflect.apply(r18, r14, [r17, r16]);
            case 267:
              handler = 2015;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              return r16;
            case 282:
              handler = 2015;
              r16 = r1[4];
              r17 = r16[30];
              r17 = Reflect.apply(r17, r14, [r13]);
              r17 = r16[38];
              r17 = Reflect.apply(r17, r14, [r8]);
              r17 = r16.p;
              r19 = r17[0];
              r18 = r17[1];
              r18 = r18[29];
              r18 = Reflect.apply(r19, r14, [r18]);
              r20 = r18.noteHistoryStale;
              r19 = r16[46];
              r18 = r16[1];
              r18 = Reflect.apply(r20, r14, [r19, r18, r13]);
              r18 = r16[51];
              r18 = Reflect.apply(r18, r14, [r13]);
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[29];
              r17 = Reflect.apply(r18, r14, [r17]);
              r18 = r17.noteStreamActivity;
              r17 = r16[46];
              r16 = r16[1];
              r16 = Reflect.apply(r18, r14, [r17, r16]);
              r1[6] = r15;
              r16 = r1[3];
              r17 = r1[4];
              r17 = r17[93];
              r17 = r17.current;
              r16 = r16[1];
              if (!(r17 === r16)) { block = 526; continue; }
              r16 = r1[3];
              r17 = r1[4];
              r18 = r17[84];
              r18.current = r13;
              r18 = r17[93];
              r18.current = r10;
              r18 = r17[85];
              r18 = r18.current;
              r16[5] = r18;
              r17 = r17[85];
              r17.current = r10;
              r16 = r16[5];
              if (!r16) { block = 526; continue; }
              r16 = r1[3];
              r16 = r16[3];
              r16 = Reflect.apply(r16, r14, []);
              if (!r16) { block = 526; continue; }
              r16 = r1[3];
              r17 = r1[4];
              r18 = r17[119];
              r17 = r16[5];
              r17 = r17.forceFull;
              r16 = r16[1];
              r16 = Reflect.apply(r18, r14, [r17, r16]);
            case 526:
              handler = 2015;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              return r16;
            case 541:
              handler = 2015;
              r1[6] = r15;
              r16 = r1[3];
              r17 = r1[4];
              r17 = r17[93];
              r17 = r17.current;
              r16 = r16[1];
              if (!(r17 === r16)) { block = 675; continue; }
              r16 = r1[3];
              r17 = r1[4];
              r18 = r17[84];
              r18.current = r13;
              r18 = r17[93];
              r18.current = r10;
              r18 = r17[85];
              r18 = r18.current;
              r16[5] = r18;
              r17 = r17[85];
              r17.current = r10;
              r16 = r16[5];
              if (!r16) { block = 675; continue; }
              r16 = r1[3];
              r16 = r16[3];
              r16 = Reflect.apply(r16, r14, []);
              if (!r16) { block = 675; continue; }
              r16 = r1[3];
              r17 = r1[4];
              r18 = r17[119];
              r17 = r16[5];
              r17 = r17.forceFull;
              r16 = r16[1];
              r16 = Reflect.apply(r18, r14, [r17, r16]);
            case 675:
              handler = 2015;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 694:
              handler = 2015;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 703:
              handler = 2015;
              r16 = r1[3];
              r17 = r1[4];
              r18 = r1[5];
              r6 = r18;
              r1[6] = r5;
              r16[6] = r18;
              r17 = r17.p;
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[48];
              r17 = Reflect.apply(r18, r14, [r17]);
              r17 = r17.isSessionGone;
              r16 = r16[6];
              r16 = Reflect.apply(r17, r14, [r16]);
              if (r16) { block = 1000; continue; }
              r16 = r1[3];
              r17 = r1[4];
              r17 = r17[64];
              r17.current = r11;
              r16 = r16[3];
              r16 = Reflect.apply(r16, r14, []);
              if (!r16) { block = 843; continue; }
              r16 = r1[4];
              r17 = r16.p;
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[29];
              r17 = Reflect.apply(r18, r14, [r17]);
              r18 = r17.noteHistoryStale;
              r17 = r16[46];
              r16 = r16[1];
              r16 = Reflect.apply(r18, r14, [r17, r16, r11]);
            case 843:
              handler = 2015;
              r16 = r1[3];
              r17 = r16[6];
              r1[6] = r15;
              r18 = r1[4];
              r18 = r18[93];
              r18 = r18.current;
              r16 = r16[1];
              if (!(r18 === r16)) { block = 981; continue; }
              r16 = r1[3];
              r18 = r1[4];
              r19 = r18[84];
              r19.current = r13;
              r19 = r18[93];
              r19.current = r10;
              r19 = r18[85];
              r19 = r19.current;
              r16[5] = r19;
              r18 = r18[85];
              r18.current = r10;
              r16 = r16[5];
              if (!r16) { block = 981; continue; }
              r16 = r1[3];
              r16 = r16[3];
              r16 = Reflect.apply(r16, r14, []);
              if (!r16) { block = 981; continue; }
              r16 = r1[3];
              r18 = r1[4];
              r19 = r18[119];
              r18 = r16[5];
              r18 = r18.forceFull;
              r16 = r16[1];
              r16 = Reflect.apply(r19, r14, [r18, r16]);
            case 981:
              handler = 2015;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r17;
              return r16;
            case 1000:
              handler = 2015;
              r16 = r1[4];
              r17 = r16.p;
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[28];
              r17 = Reflect.apply(r18, r14, [r17]);
              r18 = r17.clearSendAwaiting;
              r17 = r16[1];
              r17 = Reflect.apply(r18, r14, [r17]);
              r18 = r16[96];
              r17 = r18.cancel;
              r17 = Reflect.apply(r17, r18, []);
              r16 = r16[7];
              if (r16 == r10) { block = 1066; continue; }
              r16 = Reflect.apply(r16, r14, []);
            case 1066:
              handler = 2015;
              r1[6] = r15;
              r16 = r1[3];
              r17 = r1[4];
              r17 = r17[93];
              r17 = r17.current;
              r16 = r16[1];
              if (!(r17 === r16)) { block = 1200; continue; }
              r16 = r1[3];
              r17 = r1[4];
              r18 = r17[84];
              r18.current = r13;
              r18 = r17[93];
              r18.current = r10;
              r18 = r17[85];
              r18 = r18.current;
              r16[5] = r18;
              r17 = r17[85];
              r17.current = r10;
              r16 = r16[5];
              if (!r16) { block = 1200; continue; }
              r16 = r1[3];
              r16 = r16[3];
              r16 = Reflect.apply(r16, r14, []);
              if (!r16) { block = 1200; continue; }
              r16 = r1[3];
              r17 = r1[4];
              r18 = r17[119];
              r17 = r16[5];
              r17 = r17.forceFull;
              r16 = r16[1];
              r16 = Reflect.apply(r18, r14, [r17, r16]);
            case 1200:
              handler = 2015;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r16 = {value: void 0, done: true};
              return r16;
            case 1219:
              handler = 2015;
              r17 = r1[3];
              r18 = r1[4];
              r16 = r1[5];
              r6 = r16;
              r1[6] = r15;
              r18 = r18[93];
              r18 = r18.current;
              r17 = r17[1];
              if (!(r18 === r17)) { block = 1360; continue; }
              r17 = r1[3];
              r18 = r1[4];
              r19 = r18[84];
              r19.current = r13;
              r19 = r18[93];
              r19.current = r10;
              r19 = r18[85];
              r19 = r19.current;
              r17[5] = r19;
              r18 = r18[85];
              r18.current = r10;
              r17 = r17[5];
              if (!r17) { block = 1360; continue; }
              r17 = r1[3];
              r17 = r17[3];
              r17 = Reflect.apply(r17, r14, []);
              if (!r17) { block = 1360; continue; }
              r17 = r1[3];
              r18 = r1[4];
              r19 = r18[119];
              r18 = r17[5];
              r18 = r18.forceFull;
              r17 = r17[1];
              r17 = Reflect.apply(r19, r14, [r18, r17]);
            case 1360:
              handler = 2015;
              throw r16;
            case 1362:
              handler = 2015;
              if (r3 === r5) { block = 1856; continue; }
              if (r3 === r4) { block = 1837; continue; }
              r16 = r1[3];
              r17 = make37571(r16);
              r16[3] = r17;
              r16 = r16[3];
              r16 = Reflect.apply(r16, r14, []);
              if (r16) { block = 1415; continue; }
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              return r16;
            case 1415:
              handler = 2015;
              r16 = r1[4];
              r16 = r16[84];
              r16 = r16.current;
              if (!r16) { block = 1459; continue; }
              r16 = r1[3];
              r17 = r1[4];
              r17 = r17[93];
              r17 = r17.current;
              r16 = r16[1];
              if (r17 === r16) { block = 1747; continue; }
            case 1459:
              handler = 2015;
              r16 = r1[3];
              r17 = r1[4];
              r18 = r17[84];
              r18.current = r11;
              r17 = r17[93];
              r16 = r16[1];
              r17.current = r16;
              r18 = r1[3];
              r19 = r1[4];
              r1[6] = r4;
              r20 = r19.p;
              r17 = r20[0];
              r16 = r20[1];
              r16 = r16[45];
              r16 = Reflect.apply(r17, r14, [r16]);
              r17 = r16.pullHistoryOnce;
              r16 = {api: null, sessionId: null, address: null, isCurrent: null, forceFull: null, fresh: null, loadFullHistory: null, localWatermark: null, localComplete: null, historyReady: null, getMessages: null, setMessages: null, installHistory: null, releaseHistoryBarrier: null, settle: null, applyHasMore: null, prefetchDims: null, onCoveredByHistory: null};
              r21 = r19[0];
              r16.api = r21;
              r21 = r19[1];
              r16.sessionId = r21;
              r21 = r19[4];
              r16.address = r21;
              r21 = r18[3];
              r16.isCurrent = r21;
              r21 = r18[0];
              r16.forceFull = r21;
              r21 = r18[2];
              r16.fresh = r21;
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[4];
              r20 = Reflect.apply(r21, r14, [r20]);
              r20 = r20.loadFullHistory;
              r16.loadFullHistory = r20;
              r18 = r18.p;
              r20 = make37572(r18);
              r16.localWatermark = r20;
              r20 = make37573(r18);
              r16.localComplete = r20;
              r20 = make37574(r18);
              r16.historyReady = r20;
              r20 = make37575(r18);
              r16.getMessages = r20;
              r20 = r19[10];
              r16.setMessages = r20;
              r20 = r19[116];
              r16.installHistory = r20;
              r19 = r19[117];
              r16.releaseHistoryBarrier = r19;
              r19 = make37576(r18);
              r16.settle = r19;
              r19 = make37577(r18);
              r16.applyHasMore = r19;
              r19 = make37578(r18);
              r16.prefetchDims = r19;
              r18 = make37579(r18);
              r16.onCoveredByHistory = r18;
              r17 = Reflect.apply(r17, r14, [r16]);
              r1[7] = r9;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 1747:
              handler = 2015;
              r16 = r1[3];
              r17 = r1[4];
              r18 = r17[85];
              r18 = r18.current;
              r16[4] = r18;
              r17 = r17[85];
              r18 = r16[0];
              if (r18) { block = 1806; continue; }
              r16 = r1[3];
              r19 = r16[4];
              r20 = r19 == r10;
              r16 = void 0;
              if (r20) { block = 1802; continue; }
              r16 = r19.forceFull;
            case 1802:
              handler = 2015;
              r18 = r16 === r11;
            case 1806:
              handler = 2015;
              r16 = {forceFull: null};
              r16.forceFull = r18;
              r17.current = r16;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              return r16;
            case 1837:
              handler = 2015;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 1856:
              handler = 2015;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 1865:
              handler = 2015;
              if (r3 === r5) { block = 2006; continue; }
              if (r3 === r4) { block = 1987; continue; }
              r1[4] = r12;
              r16 = H.scope(r12);
              r1[3] = r16;
              r16[0] = r14;
              r16[1] = r14;
              r16[2] = r14;
              r17 = r1[0];
              if (!(r17 === r14)) { block = 1913; continue; }
              r17 = false;
            case 1913:
              handler = 2015;
              r16[0] = r17;
              r17 = r1[1];
              if (!(r17 === r14)) { block = 1934; continue; }
              r18 = r12[92];
              r17 = r18.current;
            case 1934:
              handler = 2015;
              r16[1] = r17;
              r17 = r1[2];
              if (!(r17 === r14)) { block = 1948; continue; }
              r17 = false;
            case 1948:
              handler = 2015;
              r16[2] = r17;
              r16[3] = r14;
              r16[4] = r14;
              r16[5] = r14;
              r1[7] = r5;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r16 = {value: void 0, done: false};
              return r16;
            case 1987:
              handler = 2015;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 2006:
              handler = 2015;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 2015:
              handler = -1;
              r16 = caught;
              r6 = r16;
              r1[5] = r16;
              r16 = r1[6];
              if (r15 === r16) { block = 2054; continue; }
              if (r5 === r16) { block = 2045; continue; }
              r1[7] = r7;
              block = 62; continue;
            case 2045:
              handler = -1;
              r1[7] = r4;
              block = 62; continue;
            case 2054:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 2063:
              handler = -1;
              if (r3 === r5) { block = 2095; continue; }
              if (r3 === r4) { block = 2083; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 2083:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 2095:
              handler = -1;
              throw r0;
            case 2097:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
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

  // F34396 · ?anon_0_
  function make34396(env) {
    return H.capture(function fn34396() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33;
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
              if (r0 === r4) { block = 1689; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r15 = r2;
              r7 = 3;
              r14 = 0;
              r13 = void 0;
              r5 = 1;
              r12 = env.p;
              r11 = true;
              r10 = globalThis;
              r9 = false;
              r8 = null;
              if (r15 === r7) { block = 1655; continue; }
            case 57:
              handler = 1620;
              r2 = r4;
              r1[6] = r4;
              r15 = r1[5];
              if (r14 === r15) { block = 1489; continue; }
              if (r5 === r15) { block = 1319; continue; }
              if (r4 === r15) { block = 1131; continue; }
              if (r3 === r5) { block = 1122; continue; }
              if (r3 === r4) { block = 1099; continue; }
              r15 = r1[1];
              r15[4] = r0;
              r16 = r15[4];
              if (!r16) { block = 129; continue; }
              r15 = r15[1];
              r15 = Reflect.apply(r15, r13, []);
              if (r15) { block = 152; continue; }
            case 129:
              handler = 1620;
              r1[4] = r14;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 152:
              handler = 1620;
              r16 = r1[1];
              r15 = r1[2];
              r16 = r16[2];
              r15 = r15[71];
              r15 = r15.current;
              r16 = r16 !== r15;
              if (r16) { block = 205; continue; }
              r17 = r1[1];
              r15 = r1[2];
              r17 = r17[3];
              r15 = r15[12];
              r15 = r15.current;
              r16 = r17 !== r15;
            case 205:
              handler = 1620;
              r15 = r1[1];
              r15[5] = r16;
              r16 = r15[5];
              if (!r16) { block = 268; continue; }
              r15 = r15[4];
              r15 = r15.running;
              if (!r15) { block = 1076; continue; }
              r16 = r1[1];
              r15 = r1[2];
              r16 = r16[4];
              r16 = r16.running;
              r15 = r15[14];
              r15 = r15.current;
              if (r16 === r15) { block = 1076; continue; }
            case 268:
              handler = 1620;
              r15 = r1[1];
              r16 = r1[2];
              r17 = r16[65];
              r17.current = r14;
              r17 = r16.p;
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[29];
              r17 = Reflect.apply(r18, r13, [r17]);
              r19 = r17.noteStreamUnconfirmed;
              r18 = r16[46];
              r17 = r16[1];
              r17 = Reflect.apply(r19, r13, [r18, r17, r9]);
              r18 = r16[15];
              r16 = r15[4];
              r17 = r16.running;
              r15 = r15[4];
              r15 = r15.running;
              r16 = null;
              if (r15) { block = 368; continue; }
              r15 = r1[2];
              r15 = r15[76];
              r16 = r15.current;
            case 368:
              handler = 1620;
              r15 = r1[2];
              r21 = H.globalValue("Math");
              r20 = r21.max;
              r19 = r15[58];
              r19 = r19.current;
              r15 = r15[13];
              r15 = r15.current;
              r23 = Reflect.apply(r20, r21, [r19, r15]);
              r26 = void 0;
              r25 = r17;
              r24 = r16;
              r22 = true;
              r16 = Reflect.apply(r18, r26, [r25, r24, r23, r22]);
              r15 = r1[1];
              r15 = r15[4];
              r15 = r15.running;
              if (r16) { block = 460; continue; }
              r1[4] = r14;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r15;
              return r16;
            case 460:
              handler = 1620;
              if (r15) { block = 1040; continue; }
              r15 = r1[2];
              r16 = r15[16];
              r16 = Reflect.apply(r16, r13, [r8]);
              r16 = r15[109];
              r16 = Reflect.apply(r16, r13, []);
              r16 = r15[51];
              r16 = Reflect.apply(r16, r13, [r9]);
              r17 = {turn: null, hasFinalMessage: null, reason: null, state: null};
              r16 = r15[76];
              r16 = r16.current;
              r17.turn = r16;
              r15 = r15[76];
              r15 = r15.current;
              r16 = r15 !== r8;
              if (!r16) { block = 561; continue; }
              r15 = r1[2];
              r18 = r15[99];
              r18 = r18.current;
              r15 = r15[76];
              r15 = r15.current;
              r16 = r18 !== r15;
            case 561:
              handler = 1620;
              if (!r16) { block = 596; continue; }
              r15 = r1[2];
              r18 = r15[79];
              r19 = r18.current;
              r18 = r19.has;
              r15 = r15[76];
              r15 = r15.current;
              r16 = Reflect.apply(r18, r19, [r15]);
            case 596:
              handler = 1620;
              r15 = r1[2];
              r17.hasFinalMessage = r16;
              r15 = r15[76];
              r15 = r15.current;
              r18 = void 0;
              if (r15 === r8) { block = 651; continue; }
              r15 = r1[2];
              r16 = r15[78];
              r19 = r16.current;
              r16 = r19.get;
              r15 = r15[76];
              r15 = r15.current;
              r18 = Reflect.apply(r16, r19, [r15]);
            case 651:
              handler = 1620;
              r15 = r1[1];
              r16 = r1[2];
              r17.reason = r18;
              r18 = r16[94];
              r18 = r18.current;
              r17.state = r18;
              r15[6] = r17;
              r17 = r16.p;
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[50];
              r17 = Reflect.apply(r18, r13, [r17]);
              r18 = r17.shouldTerminalResync;
              r17 = r15[6];
              r17 = Reflect.apply(r18, r13, [r17]);
              r15[7] = r17;
              r16 = r16[94];
              r16 = r16.current;
              r16 = r16.turn;
              r15 = r15[6];
              r15 = r15.turn;
              r17 = 0;
              if (!(r16 === r15)) { block = 768; continue; }
              r15 = r1[2];
              r15 = r15[94];
              r15 = r15.current;
              r17 = r15.tries;
            case 768:
              handler = 1620;
              r15 = r1[1];
              r16 = r1[2];
              r15[8] = r17;
              r17 = r16[94];
              r16 = r16.p;
              r18 = r16[0];
              r16 = r16[1];
              r16 = r16[50];
              r16 = Reflect.apply(r18, r13, [r16]);
              r18 = r16.nextTerminalResyncState;
              r16 = r15[6];
              r16 = Reflect.apply(r18, r13, [r16]);
              r17.current = r16;
              r17 = r15[7];
              r15 = r1[1];
              r16 = r1[2];
              if (r17) { block = 1018; continue; }
              r17 = r16.p;
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[50];
              r17 = Reflect.apply(r18, r13, [r17]);
              r18 = r17.shouldSparseTerminalResync;
              r17 = {turn: null, hasFinalMessage: null, reason: null, tries: null, lastAt: null, now: null};
              r19 = r15[6];
              r19 = r19.turn;
              r17.turn = r19;
              r19 = r15[6];
              r19 = r19.hasFinalMessage;
              r17.hasFinalMessage = r19;
              r19 = r15[6];
              r19 = r19.reason;
              r17.reason = r19;
              r19 = r15[8];
              r17.tries = r19;
              r19 = r16[98];
              r19 = r19.current;
              r17.lastAt = r19;
              r20 = H.globalValue("Date");
              r19 = r20.now;
              r19 = Reflect.apply(r19, r20, []);
              r17.now = r19;
              r17 = Reflect.apply(r18, r13, [r17]);
              if (!r17) { block = 1040; continue; }
              r17 = r1[1];
              r18 = r1[2];
              r20 = r18[98];
              r21 = H.globalValue("Date");
              r19 = r21.now;
              r19 = Reflect.apply(r19, r21, []);
              r20.current = r19;
              r18 = r18[119];
              r17 = r17[0];
              r17 = Reflect.apply(r18, r13, [r9, r17]);
              block = 1040; continue;
            case 1018:
              handler = 1620;
              r17 = r16[119];
              r16 = r15[8];
              r16 = r16 > r14;
              r15 = r15[0];
              r15 = Reflect.apply(r17, r13, [r16, r15]);
            case 1040:
              handler = 1620;
              r15 = r1[1];
              r15 = r15[4];
              r16 = r15.running;
              r1[4] = r14;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r16;
              return r15;
            case 1076:
              handler = 1620;
              r1[4] = r14;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 1099:
              handler = 1620;
              r1[4] = r14;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 1122:
              handler = 1620;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 1131:
              handler = 1620;
              r15 = r1[2];
              r6 = r1[3];
              r1[4] = r14;
              r16 = r15[64];
              r16.current = r11;
              r17 = r15[65];
              r16 = r17.current;
              r16 = r16 + r5;
              r17.current = r16;
              r15 = r15[14];
              r15 = r15.current;
              if (!r15) { block = 1300; continue; }
              r15 = r1[2];
              r15 = r15[65];
              r15 = r15.current;
              if (!(r15 >= r4)) { block = 1300; continue; }
              r15 = r1[2];
              r16 = r15.p;
              r17 = r16[0];
              r16 = r16[1];
              r16 = r16[30];
              r16 = Reflect.apply(r17, r13, [r16]);
              r16 = r16.getSessionStore;
              r15 = r15[0];
              r16 = Reflect.apply(r16, r13, [r15]);
              r15 = r16.isSuspended;
              r15 = Reflect.apply(r15, r16, []);
              if (!r15) { block = 1300; continue; }
              r15 = r1[2];
              r16 = r15.p;
              r17 = r16[0];
              r16 = r16[1];
              r16 = r16[29];
              r16 = Reflect.apply(r17, r13, [r16]);
              r17 = r16.noteStreamUnconfirmed;
              r16 = r15[46];
              r15 = r15[1];
              r15 = Reflect.apply(r17, r13, [r16, r15, r11]);
            case 1300:
              handler = 1620;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 1319:
              handler = 1620;
              if (r3 === r5) { block = 1480; continue; }
              if (r3 === r4) { block = 1461; continue; }
              r16 = r1[1];
              r15 = r1[2];
              r17 = make37580(r16);
              r16[1] = r17;
              r15 = r15[71];
              r15 = r15.current;
              r16[2] = r15;
              r15 = r1[1];
              r16 = r1[2];
              r1[4] = r5;
              r17 = r16[12];
              r17 = r17.current;
              r15[3] = r17;
              r17 = r16.p;
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[49];
              r17 = Reflect.apply(r18, r13, [r17]);
              r18 = r17.resolveSessionSummary;
              r17 = r16[0];
              r16 = r16[1];
              r15 = r15[3];
              r16 = Reflect.apply(r18, r13, [r17, r16, r15]);
              r1[5] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 1461:
              handler = 1620;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 1480:
              handler = 1620;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 1489:
              handler = 1620;
              if (r3 === r5) { block = 1611; continue; }
              if (r3 === r4) { block = 1592; continue; }
              r1[2] = r12;
              r15 = H.scope(r12);
              r1[1] = r15;
              r15[0] = r13;
              r16 = r1[0];
              if (!(r16 === r13)) { block = 1533; continue; }
              r17 = r12[92];
              r16 = r17.current;
            case 1533:
              handler = 1620;
              r15[0] = r16;
              r15[1] = r13;
              r15[2] = r13;
              r15[3] = r13;
              r15[4] = r13;
              r15[5] = r13;
              r15[6] = r13;
              r15[7] = r13;
              r15[8] = r13;
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r15 = {value: void 0, done: false};
              return r15;
            case 1592:
              handler = 1620;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 1611:
              handler = 1620;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 1620:
              handler = -1;
              r15 = caught;
              r6 = r15;
              r1[3] = r15;
              r15 = r1[4];
              if (r14 === r15) { block = 1646; continue; }
              r1[5] = r4;
              block = 57; continue;
            case 1646:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 1655:
              handler = -1;
              if (r3 === r5) { block = 1687; continue; }
              if (r3 === r4) { block = 1675; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1675:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1687:
              handler = -1;
              throw r0;
            case 1689:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r25 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r25);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34397
  function make34397(env) {
    return H.capture(function fn34397() {
      return [];
    }, env);
  }

  // F34398 · isConnected
  function make34398(env) {
    return H.capture(function isConnected() {
      const value = env[82];
      return value.current;
    }, env);
  }

  // F34399 · isActive
  function make34399(env) {
    return H.capture(function isActive() {
      var r0, r1, r2;
      r1 = env;
      r0 = r1[1];
      r1 = !r0;
      if (!(r0)) {
        r2 = env.p;
        r2 = r2[54];
        r1 = r2.current;
      }
      return r1;
    }, env);
  }

  // F34400 · onError
  function make34400(env) {
    return H.capture(function onError(arg1) {
      const global_console = H.globalValue("console");
      const get_warn = global_console.warn;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[52];
      const value4 = value(value3);
      const get_errMsg = value4.errMsg;
      const value5 = get_errMsg(arg1);
      return Reflect.apply(get_warn, global_console, ["[useChatStream] fallback polling failed:", value5]);
    }, env);
  }

  // F34401 · isDeviceOffline
  function make34401(env) {
    return H.capture(function isDeviceOffline() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[30];
      const value4 = value(value3);
      const get_getSessionStore = value4.getSessionStore;
      const value5 = env[0];
      const value6 = get_getSessionStore(value5);
      const get_isSuspended = value6.isSuspended;
      return Reflect.apply(get_isSuspended, value6, []);
    }, env);
  }

  // F34402 · rtt
  function make34402(env) {
    return H.capture(function rtt() {
      var r0, r1;
      r1 = env;
      r1 = r1[0];
      r1 = r1.session;
      r1 = r1.connectionLatencyMs;
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = null;
      }
      return r1;
    }, env);
  }

  // F34403 · onPauseChange
  function make34403(env) {
    return H.capture(function onPauseChange(paused) {
      const stopped = env[1];
      if (stopped) return;
      const mountedRef = env.p[54];
      if (!mountedRef.current) return;
      const setStreamState = env.p[45];
      setStreamState(paused ? 'offline' : 'connecting');
    }, env);
  }

  // F34404 · stopPolling
  function make34404(env) {
    return H.capture(function stopPolling() {
      const value = env[2];
      const get_stop = value.stop;
      return Reflect.apply(get_stop, value, []);
    }, env);
  }

  // F34405 · startPolling
  function make34405(env) {
    return H.capture(function startPolling() {
      const value = env[2];
      const get_start = value.start;
      return Reflect.apply(get_start, value, []);
    }, env);
  }

  // F34406 · restartPollingCadence
  function make34406(env) {
    return H.capture(function restartPollingCadence() {
    }, env);
  }

  // F34407 · isLive
  function make34407(env) {
    return H.capture(function isLive() {
      var r0, r1, r2, r3;
      r2 = env;
      r0 = r2[1];
      r1 = !r0;
      if (!(r0)) {
        r3 = env.p;
        r3 = r3[54];
        r1 = r3.current;
      }
      if (r1) {
        r3 = env.p;
        r3 = r3[92];
        r3 = r3.current;
        r2 = r2[0];
        r1 = r3 === r2;
      }
      if (r1) {
        r2 = env.p;
        r2 = r2[82];
        r1 = r2.current;
      }
      return r1;
    }, env);
  }

  // F34408 · onStable
  function make34408(env) {
    return H.capture(function onStable() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[83];
      r0 = 0;
      r3.current = r0;
      r4 = r2[45];
      r3 = "connected";
      r1 = void 0;
      r3 = Reflect.apply(r4, r1, [r3]);
      r4 = r2[115];
      r3 = r4.current;
      r3 = Reflect.apply(r3, r4, []);
      if (r3) {
        r2 = r2[114];
        r2 = Reflect.apply(r2, r1, []);
      }
      return r1;
    }, env);
  }

  // F34409 · connect
  function make34409(env) {
    return H.capture(function connect() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      r3 = env;
      r1 = r3[1];
      if (!(r1)) {
        r7 = env.p;
        r4 = r7[54];
        r4 = r4.current;
        if (r4) {
          r4 = r3[5];
          r3 = r4.disarm;
          r3 = Reflect.apply(r3, r4, []);
          r3 = r7[62];
          r4 = r3.current;
          if (r4) {
            r4 = globalThis;
            r5 = H.globalValue("clearTimeout");
            r4 = r3.current;
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
          }
          r2 = null;
          r3.current = r2;
          r3 = r7[44];
          r4 = r3.current;
          if (r4) {
            r4 = globalThis;
            r5 = H.globalValue("clearTimeout");
            r4 = r3.current;
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
          }
          r6 = H.scope(env);
          r3.current = r2;
          r4 = r7[80];
          r3 = r4.current;
          r3 = H.inc(r3);
          r4.current = r3;
          r6[0] = r3;
          r5 = env.p.p;
          r8 = r5[0];
          r3 = r5[1];
          r4 = r3[54];
          r1 = void 0;
          r4 = Reflect.apply(r8, r1, [r4]);
          r4 = r4.resumeGeneration;
          r4 = Reflect.apply(r4, r1, []);
          r6[1] = r4;
          r4 = r7[52];
          r10 = r4.current;
          if (!(r10 == r2)) {
            r9 = r10.close;
            r9 = Reflect.apply(r9, r10, []);
          }
          r9 = r7[66];
          r0 = 0;
          r9.current = r0;
          r3 = r3[55];
          r3 = Reflect.apply(r8, r1, [r3]);
          r14 = r3.openSessionStream;
          r3 = r7[0];
          r13 = r3.session;
          r23 = r7[1];
          r3 = H.scope(r6);
          r3[0] = r1;
          r8 = r5[2];
          r9 = r8.default;
          r5 = make38615(r3);
          r5 = Reflect.apply(r9, r1, [r5]);
          r3[0] = r5;
          r5 = H.scope(r6);
          r5[0] = r1;
          r9 = r8.default;
          r8 = make38617(r5);
          r8 = Reflect.apply(r9, r1, [r8]);
          r5[0] = r8;
          r17 = r7[4];
          r10 = {onRouteFailed: null, watchRoutes: null};
          r8 = make37587(r7);
          r10.onRouteFailed = r8;
          r8 = make37588(r7);
          r10.watchRoutes = r8;
          r16 = make37586(r7);
          r18 = make37585(r7);
          r19 = make37584(r7);
          r20 = make37583(r6);
          r21 = make38618(r5);
          r22 = make38616(r3);
          r25 = void 0;
          r24 = r13;
          r15 = r10;
          r3 = Reflect.apply(r14, r25, [r24, r23, r22, r21, r20, r19, r18, r17, r16, r15]);
          r4.current = r3;
          return r1;
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F34410
  function make34410(env) {
    return H.capture(function fn34410() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r3 = r1[53];
      r2 = r3.current;
      r0 = null;
      r0 = r2 == r0;
      r1 = void 0;
      if (!(r0)) {
        r1 = Reflect.apply(r2, r3, []);
      }
      return r1;
    }, env);
  }

  // F34411 · isStopped
  function make34411(env) {
    return H.capture(function isStopped() {
      return env[1];
    }, env);
  }

  // F34412 · closeStream
  function make34412(env) {
    return H.capture(function closeStream() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r3 = r1[96];
      r2 = r3.cancel;
      r2 = Reflect.apply(r2, r3, []);
      r1 = r1[52];
      r2 = r1.current;
      r0 = null;
      if (!(r2 == r0)) {
        r1 = r2.close;
        r1 = Reflect.apply(r1, r2, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F34413 · markContentSynced
  function make34413(env) {
    return H.capture(function markContentSynced() {
      const value = env[34];
      return value(false);
    }, env);
  }

  // F34414 · stopped
  function make34414(env) {
    return H.capture(function stopped() {
      return env[1];
    }, env);
  }

  // F34415
  function make34415(env) {
    return H.capture(function fn34415() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = env;
      r1 = true;
      r3[1] = r1;
      r4 = env.p;
      r6 = r4[80];
      r5 = r6.current;
      r0 = 1;
      r5 = r5 + r0;
      r6.current = r5;
      r5 = r4[54];
      r1 = false;
      r5.current = r1;
      r6 = r4[75];
      r5 = r6.cancelPending;
      r5 = Reflect.apply(r5, r6, []);
      r6 = r4[96];
      r5 = r6.cancel;
      r5 = Reflect.apply(r5, r6, []);
      r6 = r3[5];
      r5 = r6.disarm;
      r5 = Reflect.apply(r5, r6, []);
      r5 = r4[62];
      r6 = r5.current;
      if (r6) {
        r6 = globalThis;
        r7 = H.globalValue("clearTimeout");
        r6 = r5.current;
        r1 = void 0;
        r6 = Reflect.apply(r7, r1, [r6]);
      }
      r2 = null;
      r5.current = r2;
      r5 = r4[90];
      r6 = r5.current;
      if (r6) {
        r6 = globalThis;
        r7 = H.globalValue("clearTimeout");
        r6 = r5.current;
        r1 = void 0;
        r6 = Reflect.apply(r7, r1, [r6]);
      }
      r5.current = r2;
      r5 = r4[91];
      r6 = r5.current;
      if (r6) {
        r6 = globalThis;
        r7 = H.globalValue("clearTimeout");
        r6 = r5.current;
        r1 = void 0;
        r6 = Reflect.apply(r7, r1, [r6]);
      }
      r5.current = r2;
      r5 = r4[107];
      r1 = void 0;
      r5 = Reflect.apply(r5, r1, []);
      r5 = env.p.p;
      r6 = r5[0];
      r5 = r5[1];
      r7 = r5[28];
      r7 = Reflect.apply(r6, r1, [r7]);
      r8 = r7.clearSendAwaiting;
      r7 = r4[1];
      r8 = Reflect.apply(r8, r1, [r7]);
      r8 = r3[3];
      if (!(typeof r8 === "function")) {
        r12 = "Trying to call a non-function";
        r8 = H.invalid(r12);
      }
      r9 = r3[2];
      r8 = r9.stop;
      r8 = Reflect.apply(r8, r9, []);
      r5 = r5[29];
      r5 = Reflect.apply(r6, r1, [r5]);
      r6 = r5.setStreamReconnectHandler;
      r5 = r4[46];
      r5 = Reflect.apply(r6, r1, [r5, r7, r2]);
      r5 = r4[52];
      r6 = r5.current;
      if (!(r6 == r2)) {
        r5 = r6.close;
        r5 = Reflect.apply(r5, r6, []);
      }
      r4 = r4[53];
      r4.current = r2;
      r4 = r3[7];
      r3 = r4.remove;
      r3 = Reflect.apply(r3, r4, []);
      return r1;
    }, env);
  }

  // F34416
  function make34416(env) {
    return H.capture(function fn34416(arg1, arg2, arg3, arg4) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[12] = 0;
      scope[13] = 0;
      scope[11] = 0;
      return H.generator(make37589(scope));
    }, env);
  }

  // F34417
  function make34417(env) {
    return H.capture(function fn34417(arg1, arg2, arg3, arg4) {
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

  // F34418 · ?anon_0_
  function make34418(env) {
    return H.capture(function fn34418() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 312; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 275; continue; }
              handler = 264;
              r2 = r4;
              r1[0] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 98; continue; }
              r5 = 1;
              if (r3 === r5) { block = 89; continue; }
              if (!(r3 === r4)) { block = 217; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 89:
              handler = 264;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 98:
              handler = 264;
              r5 = 1;
              if (r3 === r5) { block = 255; continue; }
              if (r3 === r4) { block = 236; continue; }
              r7 = env.p;
              r8 = r7[37];
              r9 = r8.current;
              if (r9) { block = 159; continue; }
              r10 = r7[121];
              r8 = void 0;
              r10 = Reflect.apply(r10, r8, []);
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r8 = {value: null, done: true};
              r8.value = r10;
              return r8;
            case 159:
              handler = 264;
              r8 = r7[36];
              r8 = r8.current;
              if (r8) { block = 217; continue; }
              r8 = r7[122];
              r15 = void 0;
              r14 = void 0;
              r13 = void 0;
              r12 = void 0;
              r11 = r9;
              r7 = Reflect.apply(r8, r15, [r14, r13, r12, r11]);
              r1[1] = r5;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 217:
              handler = 264;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 236:
              handler = 264;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 255:
              handler = 264;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 264:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 275:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 310; continue; }
              if (r3 === r4) { block = 298; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 298:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 310:
              handler = -1;
              throw r0;
            case 312:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r14 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r14);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34419 · ?anon_0_
  function make34419(env) {
    return H.capture(function fn34419() {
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
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 799; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r16 = r2;
              r7 = 3;
              r5 = 1;
              r15 = 0;
              r14 = env.p;
              r13 = void 0;
              r12 = r14.p;
              r11 = null;
              r10 = true;
              r9 = false;
              r8 = "timeout";
              if (r16 === r7) { block = 765; continue; }
            case 63:
              handler = 730;
              r2 = r4;
              r1[5] = r4;
              r16 = r1[4];
              if (r15 === r16) { block = 403; continue; }
              if (r5 === r16) { block = 175; continue; }
              if (r4 === r16) { block = 129; continue; }
              if (r3 === r5) { block = 120; continue; }
              if (!(r3 === r4)) { block = 137; continue; }
              r1[3] = r15;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 120:
              handler = 730;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 129:
              handler = 730;
              if (r3 === r5) { block = 166; continue; }
              if (r3 === r4) { block = 143; continue; }
            case 137:
              handler = 730;
              r1[3] = r15;
              block = 238; continue;
            case 143:
              handler = 730;
              r1[3] = r15;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 166:
              handler = 730;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 175:
              handler = 730;
              r16 = r1[0];
              r17 = r1[1];
              r18 = r1[2];
              r6 = r18;
              r1[3] = r15;
              r16[1] = r18;
              r17 = r17.p;
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[66];
              r17 = Reflect.apply(r18, r13, [r17]);
              r17 = r17.errorCode;
              r16 = r16[1];
              r16 = Reflect.apply(r17, r13, [r16]);
              if (!(r16 === r8)) { block = 257; continue; }
            case 238:
              handler = 730;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: void 0, done: true};
              return r16;
            case 257:
              handler = 730;
              r16 = r1[0];
              r16 = r16[0];
              if (!r16) { block = 308; continue; }
              r16 = r1[1];
              r17 = r16[15];
              r17 = Reflect.apply(r17, r13, [r10]);
              r18 = r16[16];
              r17 = r16[76];
              r17 = r17.current;
              r17 = Reflect.apply(r18, r13, [r17]);
              r16 = r16[51];
              r16 = Reflect.apply(r16, r13, [r9]);
            case 308:
              handler = 730;
              r18 = r1[0];
              r16 = r1[1];
              r17 = r16[38];
              r16 = r16.p;
              r20 = r16[0];
              r19 = r16[1];
              r19 = r19[52];
              r19 = Reflect.apply(r20, r13, [r19]);
              r19 = r19.failureText;
              r18 = r18[1];
              r20 = r16[0];
              r16 = r16[1];
              r16 = r16[65];
              r16 = Reflect.apply(r20, r13, [r16]);
              r16 = r16.t;
              r16 = Reflect.apply(r19, r13, [r18, r16]);
              r16 = Reflect.apply(r17, r13, [r16]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: void 0, done: true};
              return r16;
            case 403:
              handler = 730;
              if (r3 === r5) { block = 721; continue; }
              if (r3 === r4) { block = 702; continue; }
              r1[1] = r14;
              r17 = H.scope(null);
              r1[0] = r17;
              r17[0] = r13;
              r16 = r14[14];
              r16 = r16.current;
              r17[0] = r16;
              r17 = r12[0];
              r16 = r12[1];
              r16 = r16[32];
              r16 = Reflect.apply(r17, r13, [r16]);
              r17 = r16.streamReveal;
              r16 = r17.release;
              r19 = r14[1];
              r16 = Reflect.apply(r16, r17, [r19]);
              r17 = r14[71];
              r16 = r17.current;
              r16 = r16 + r5;
              r17.current = r16;
              r16 = r14[17];
              r16 = Reflect.apply(r16, r13, [r11]);
              r18 = r14[15];
              r16 = r14[76];
              r23 = r16.current;
              r16 = r14[58];
              r22 = r16.current;
              r25 = void 0;
              r24 = false;
              r21 = true;
              r16 = Reflect.apply(r18, r25, [r24, r23, r22, r21]);
              r16 = r14[16];
              r16 = Reflect.apply(r16, r13, [r11]);
              r16 = r14[51];
              r16 = Reflect.apply(r16, r13, [r10]);
              r17 = r14[55];
              r16 = r14[76];
              r16 = r16.current;
              r16 = Reflect.apply(r17, r13, [r16]);
              r17 = r12[0];
              r16 = r12[1];
              r16 = r16[28];
              r16 = Reflect.apply(r17, r13, [r16]);
              r16 = r16.clearSendAwaiting;
              r16 = Reflect.apply(r16, r13, [r19]);
              r1[3] = r5;
              r18 = r14[3];
              r17 = r14[0];
              if (r18) { block = 663; continue; }
              r16 = r17.stop;
              r20 = Reflect.apply(r16, r17, [r19]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r20;
              return r16;
            case 663:
              handler = 730;
              r16 = r17.subagentInterrupt;
              r17 = Reflect.apply(r16, r17, [r18, r19]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 702:
              handler = 730;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 721:
              handler = 730;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 730:
              handler = -1;
              r16 = caught;
              r6 = r16;
              r1[2] = r16;
              r16 = r1[3];
              if (r15 === r16) { block = 756; continue; }
              r1[4] = r5;
              block = 63; continue;
            case 756:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 765:
              handler = -1;
              if (r3 === r5) { block = 797; continue; }
              if (r3 === r4) { block = 785; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 785:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 797:
              handler = -1;
              throw r0;
            case 799:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F37570
  function make37570(env) {
    return H.capture(function fn37570(arg1) {
      const value = env[73];
      const get_current = value.current;
      return Reflect.apply(get_current, value, [arg1]);
    }, env);
  }

  // F37571 · isCurrent
  function make37571(env) {
    return H.capture(function isCurrent() {
      var r0, r1, r2, r3;
      r3 = env.p;
      r1 = r3[54];
      r1 = r1.current;
      if (r1) {
        r2 = env;
        r3 = r3[92];
        r3 = r3.current;
        r2 = r2[1];
        r1 = r3 === r2;
      }
      return r1;
    }, env);
  }

  // F37572 · localWatermark
  function make37572(env) {
    return H.capture(function localWatermark() {
      const value = env[59];
      return value.current;
    }, env);
  }

  // F37573 · localComplete
  function make37573(env) {
    return H.capture(function localComplete() {
      const value = env[40];
      const get_current = value.current;
      return !get_current;
    }, env);
  }

  // F37574 · historyReady
  function make37574(env) {
    return H.capture(function historyReady() {
      const value = env[69];
      return value.current;
    }, env);
  }

  // F37575 · getMessages
  function make37575(env) {
    return H.capture(function getMessages() {
      const value = env[41];
      return value.current;
    }, env);
  }

  // F37576 · settle
  function make37576(env) {
    return H.capture(function settle() {
      const value = env[118];
      return value();
    }, env);
  }

  // F37577 · applyHasMore
  function make37577(env) {
    return H.capture(function applyHasMore(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env.p;
      r4 = H.scope(r2);
      r3 = arg2;
      r4[0] = r3;
      r2 = env;
      r2 = r2[39];
      r5 = arg1;
      if (!(r5)) {
        r0 = void 0;
        r4 = make38612(r4);
        r4 = Reflect.apply(r2, r0, [r4]);
      } else {
        r1 = void 0;
        r0 = true;
        r0 = r3 === r0;
        r2 = Reflect.apply(r2, r1, [r0]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F37578 · prefetchDims
  function make37578(env) {
    return H.capture(function prefetchDims(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r2 = env;
      r1 = env.p;
      r7 = r1[0];
      r1 = r1[1];
      r3 = r1[47];
      r0 = void 0;
      r3 = Reflect.apply(r7, r0, [r3]);
      r5 = r3.prefetchAttachmentDims;
      r4 = r2[0];
      r3 = r2[1];
      r2 = {max: null, concurrency: null};
      r6 = r1[47];
      r6 = Reflect.apply(r7, r0, [r6]);
      r6 = r6.maxPerInstall;
      r6 = Reflect.apply(r6, r0, []);
      r2.max = r6;
      r8 = arg2;
      r6 = void 0;
      if (r8) {
        r1 = r1[47];
        r1 = Reflect.apply(r7, r0, [r1]);
        r1 = r1.fullInstallConcurrency;
        r6 = Reflect.apply(r1, r0, []);
      }
      r10 = arg1;
      r2.concurrency = r6;
      r13 = void 0;
      r12 = r4;
      r11 = r3;
      r9 = r2;
      r1 = Reflect.apply(r5, r13, [r12, r11, r10, r9]);
      return r1;
    }, env);
  }

  // F37579 · onCoveredByHistory
  function make37579(env) {
    return H.capture(function onCoveredByHistory(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r3 = H.scope(null);
      r2 = r1[76];
      r6 = r2.current;
      r3[0] = r6;
      r2 = r1[72];
      r2 = r2.current;
      if (r2) {
        r0 = null;
        r2 = r6 !== r0;
      }
      if (r2) {
        r4 = r1[78];
        r5 = r4.current;
        r4 = r5.has;
        r2 = Reflect.apply(r4, r5, [r6]);
      }
      if (r2) {
        r5 = arg1;
        r4 = r5.some;
        r3 = make38613(r3);
        r2 = Reflect.apply(r4, r5, [r3]);
      }
      if (r2) {
        r3 = r1[99];
        r0 = null;
        r3.current = r0;
      }
      if (r2) {
        r1 = r1[109];
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F37580 · isCurrent_0
  function make37580(env) {
    return H.capture(function isCurrent_0() {
      var r0, r1, r2, r3;
      r3 = env.p;
      r1 = r3[54];
      r1 = r1.current;
      if (r1) {
        r2 = env;
        r3 = r3[92];
        r3 = r3.current;
        r2 = r2[0];
        r1 = r3 === r2;
      }
      return r1;
    }, env);
  }

  // F37581
  function make37581(env) {
    return H.capture(function fn37581() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[2] = 0;
      return H.generator(make38614(scope));
    }, env);
  }

  // F37582 · poll
  function make37582(env) {
    return H.capture(function poll() {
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

  // F37583
  function make37583(env) {
    return H.capture(function fn37583(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r5 = r7[0];
            r4 = env.p.p;
            r3 = r4[80];
            r3 = r3.current;
            if (!(r5 === r3)) { block = 826; continue; }
            r3 = arg1;
            r6 = r3.phase;
            r5 = "open";
            if (r6 === r5) { block = 444; continue; }
            r5 = env.p;
            r1 = r5[1];
            if (r1) { block = 822; continue; }
            r6 = r4[54];
            r6 = r6.current;
            if (!r6) { block = 822; continue; }
            r6 = r3.reason;
            r1 = null;
            if (!(r6 == r1)) { block = 88; continue; }
            r6 = "error";
          case 88:
            r9 = r4[82];
            r8 = r9.current;
            r1 = false;
            r9.current = r1;
            r9 = r4[14];
            r9 = r9.current;
            if (r9) { block = 160; continue; }
            r9 = env.p.p.p;
            r10 = r9[0];
            r9 = r9[1];
            r9 = r9[32];
            r1 = void 0;
            r9 = Reflect.apply(r10, r1, [r9]);
            r11 = r9.streamReveal;
            r10 = r11.release;
            r9 = r4[1];
            r9 = Reflect.apply(r10, r11, [r9]);
          case 160:
            r10 = r5[5];
            r9 = r10.disarm;
            r9 = Reflect.apply(r9, r10, []);
            r9 = "client";
            if (r6 === r9) { block = 440; continue; }
            if (!r8) { block = 224; continue; }
            r8 = r5[4];
            if (typeof r8 === "function") { block = 210; continue; }
            r14 = "Trying to call a non-function";
            r8 = H.invalid(r14);
          case 210:
            r8 = r5[2];
            r5 = r8.reschedule;
            r5 = Reflect.apply(r5, r8, []);
          case 224:
            r5 = "paused";
            if (r6 === r5) { block = 390; continue; }
            r5 = r4[83];
            r6 = env.p.p.p;
            r9 = r6[0];
            r8 = r6[1];
            r8 = r8[57];
            r1 = void 0;
            r8 = Reflect.apply(r9, r1, [r8]);
            r9 = r8.countStreamFailure;
            r8 = {count: null, openedAt: null, now: null};
            r10 = r5.current;
            r8.count = r10;
            r10 = r4[66];
            r10 = r10.current;
            r8.openedAt = r10;
            r10 = globalThis;
            r11 = H.globalValue("Date");
            r10 = r11.now;
            r10 = Reflect.apply(r10, r11, []);
            r8.now = r10;
            r8 = Reflect.apply(r9, r1, [r8]);
            r5.current = r8;
            r8 = r6[0];
            r6 = r6[1];
            r6 = r6[57];
            r6 = Reflect.apply(r8, r1, [r6]);
            r6 = r6.shouldReportReconnect;
            r5 = r5.current;
            r5 = Reflect.apply(r6, r1, [r5]);
            if (!r5) { block = 822; continue; }
            r6 = r4[45];
            r5 = "reconnecting";
            r5 = Reflect.apply(r6, r1, [r5]);
            block = 822; continue;
          case 390:
            r5 = r4[45];
            r6 = env.p.p.p;
            r8 = r6[0];
            r6 = r6[1];
            r6 = r6[57];
            r1 = void 0;
            r6 = Reflect.apply(r8, r1, [r6]);
            r6 = r6.parkedStreamState;
            r3 = r3.parked;
            r3 = Reflect.apply(r6, r1, [r3]);
            r3 = Reflect.apply(r5, r1, [r3]);
            return r1;
          case 440:
            r1 = void 0;
            return r1;
          case 444:
            r3 = r4[82];
            r6 = r3.current;
            r1 = true;
            r3.current = r1;
            r8 = r4[66];
            r3 = globalThis;
            r9 = H.globalValue("Date");
            r5 = r9.now;
            r5 = Reflect.apply(r5, r9, []);
            r8.current = r5;
            r5 = r4[81];
            r5.current = r1;
            r8 = r4[38];
            r5 = "";
            r2 = void 0;
            r5 = Reflect.apply(r8, r2, [r5]);
            r8 = r4[45];
            r5 = make38619(r2);
            r5 = Reflect.apply(r8, r2, [r5]);
            r5 = env.p.p.p;
            r9 = r5[0];
            r8 = r5[1];
            r8 = r8[54];
            r8 = Reflect.apply(r9, r2, [r8]);
            r9 = r8.reportResumeStage;
            r8 = r7[1];
            r7 = "stream";
            r7 = Reflect.apply(r9, r2, [r7, r2, r8]);
            if (r6) { block = 610; continue; }
            r6 = env.p;
            r7 = r6[4];
            if (typeof r7 === "function") { block = 596; continue; }
            r14 = "Trying to call a non-function";
            r7 = H.invalid(r14);
          case 596:
            r7 = r6[2];
            r6 = r7.reschedule;
            r6 = Reflect.apply(r6, r7, []);
          case 610:
            r6 = r4[14];
            r6 = r6.current;
            if (r6) { block = 674; continue; }
            r6 = H.globalValue("Date");
            r3 = r6.now;
            r6 = Reflect.apply(r3, r6, []);
            r3 = r4[97];
            r3 = r3.current;
            r3 = r6 - r3;
            r0 = 120000;
            if (!(r3 < r0)) { block = 674; continue; }
            r6 = r4[96];
            r3 = r6.arm;
            r3 = Reflect.apply(r3, r6, []);
          case 674:
            r6 = r5[0];
            r3 = r5[1];
            r3 = r3[29];
            r3 = Reflect.apply(r6, r2, [r3]);
            r7 = r3.noteStreamUnconfirmed;
            r6 = r4[46];
            r3 = r4[1];
            r1 = false;
            r3 = Reflect.apply(r7, r2, [r6, r3, r1]);
            r3 = r4[100];
            r6 = r3.current;
            r0 = 0;
            if (!(r6 > r0)) { block = 735; continue; }
            r3.current = r0;
          case 735:
            r3 = env.p;
            r7 = r3[5];
            r6 = r7.arm;
            r8 = r5[0];
            r5 = r5[1];
            r5 = r5[58];
            r5 = Reflect.apply(r8, r2, [r5]);
            r8 = r5.stableMs;
            r5 = r4[0];
            r5 = r5.session;
            r5 = r5.connectionLatencyMs;
            r5 = Reflect.apply(r8, r2, [r5]);
            r5 = Reflect.apply(r6, r7, [r5]);
            r5 = r4[69];
            r5 = r5.current;
            if (!r5) { block = 822; continue; }
            r4 = r4[119];
            r3 = r3[0];
            r3 = Reflect.apply(r4, r2, [r1, r3]);
          case 822:
            r1 = void 0;
            return r1;
          case 826:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F37584
  function make37584(env) {
    return H.capture(function fn37584() {
      const value = env[58];
      return value.current;
    }, env);
  }

  // F37585
  function make37585(env) {
    return H.capture(function fn37585() {
      const value = env[0];
      const get_connectionBases = value.connectionBases;
      return Reflect.apply(get_connectionBases, value, []);
    }, env);
  }

  // F37586
  function make37586(env) {
    return H.capture(function fn37586() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[30];
      const value4 = value(value3);
      const get_getSessionStore = value4.getSessionStore;
      const value5 = env[0];
      const value6 = get_getSessionStore(value5);
      const get_isSuspended = value6.isSuspended;
      return Reflect.apply(get_isSuspended, value6, []);
    }, env);
  }

  // F37587 · onRouteFailed
  function make37587(env) {
    return H.capture(function onRouteFailed(arg1, arg2) {
      const value = env[0];
      const get_noteStreamRouteFailed = value.noteStreamRouteFailed;
      return Reflect.apply(get_noteStreamRouteFailed, value, [arg1, arg2]);
    }, env);
  }

  // F37588 · watchRoutes
  function make37588(env) {
    return H.capture(function watchRoutes(arg1) {
      const value = env[0];
      const get_watchRoutes = value.watchRoutes;
      return Reflect.apply(get_watchRoutes, value, [arg1]);
    }, env);
  }

  // F37589 · ?anon_0_
  function make37589(env) {
    return H.capture(function fn37589(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, r67, r68, r69;
      var r70;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[13];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 4530; continue; }
              r0 = arg2;
              r3 = arg1;
              r41 = r2;
              r7 = 3;
              r5 = 1;
              r40 = 0;
              r39 = void 0;
              r38 = "chat.composer.offlineReadOnly";
              r37 = "misc.subagent.error.imageUnsupported";
              r36 = "misc.subagent.error.badRequest";
              r35 = "";
              r34 = globalThis;
              r33 = "images=";
              r32 = "composer:send-stage-attachments";
              r31 = "composer:send-draft-dispatched";
              r30 = "queue";
              r29 = false;
              r28 = null;
              r27 = "pending-";
              r26 = 36;
              r25 = 10;
              r24 = "-";
              r23 = "mobile-";
              r22 = true;
              r21 = "/";
              r20 = "delivery";
              r19 = "image";
              r18 = env.p;
              r17 = r18.p;
              r16 = "timeout";
              r15 = "failed";
              r14 = "unknown";
              r13 = 7;
              r12 = "composer:send-image-blocks";
              r11 = 4;
              r10 = 5;
              r9 = 6;
              r8 = "delivered";
              if (r41 === r7) { block = 4496; continue; }
            case 167:
              handler = 4448;
              r2 = r4;
              r1[13] = r4;
              r41 = r1[12];
              if (r40 === r41) { block = 2565; continue; }
              if (r5 === r41) { block = 2525; continue; }
              if (r4 === r41) { block = 1281; continue; }
              if (r7 === r41) { block = 1134; continue; }
              if (r11 === r41) { block = 758; continue; }
              if (r10 === r41) { block = 547; continue; }
              if (r9 === r41) { block = 480; continue; }
              if (r3 === r5) { block = 471; continue; }
              if (r3 === r4) { block = 421; continue; }
              // A matching receipt follows the same path as a successful POST.
              if (r0 === "delivered") { block = 561; continue; }
              r41 = r1[8];
              r42 = r1[9];
              r42 = r42.p;
              r44 = r42[105];
              r43 = r41[9];
              r43 = Reflect.apply(r44, r39, [r43]);
              r43 = r42[96];
              r42 = r43.cancel;
              r42 = Reflect.apply(r42, r43, []);
              r41 = r41[11];
              if (!r41) { block = 371; continue; }
              r41 = r1[8];
              r41 = r41[8];
              if (r41) { block = 371; continue; }
              r41 = r1[9];
              r41 = r41.p;
              r41 = r41[14];
              r41 = r41.current;
              if (r41) { block = 371; continue; }
              r41 = r1[9];
              r41 = r41.p;
              r43 = r41[71];
              r42 = r43.current;
              r42 = r42 + r5;
              r43.current = r42;
              r42 = r41[109];
              r42 = Reflect.apply(r42, r39, []);
              r42 = r41[15];
              r42 = Reflect.apply(r42, r39, [r29]);
              r41 = r41[16];
              r41 = Reflect.apply(r41, r39, [r28]);
            case 371:
              handler = 4448;
              r1[11] = r40;
              r41 = r1[9];
              r41 = r41.p;
              r42 = r41[36];
              r42.current = r29;
              r41 = r41[50];
              r41 = Reflect.apply(r41, r39, [r29]);
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r41 = {value: void 0, done: true};
              return r41;
            case 421:
              handler = 4448;
              r1[11] = r40;
              r41 = r1[9];
              r41 = r41.p;
              r42 = r41[36];
              r42.current = r29;
              r41 = r41[50];
              r41 = Reflect.apply(r41, r39, [r29]);
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r41 = {value: null, done: true};
              r41.value = r0;
              return r41;
            case 471:
              handler = 4448;
              r2 = r7;
              r1[13] = r7;
              throw r0;
            case 480:
              handler = 4448;
              if (r3 === r5) { block = 538; continue; }
              if (!(r3 === r4)) { block = 561; continue; }
              r1[11] = r40;
              r41 = r1[9];
              r41 = r41.p;
              r42 = r41[36];
              r42.current = r29;
              r41 = r41[50];
              r41 = Reflect.apply(r41, r39, [r29]);
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r41 = {value: null, done: true};
              r41.value = r0;
              return r41;
            case 538:
              handler = 4448;
              r2 = r7;
              r1[13] = r7;
              throw r0;
            case 547:
              handler = 4448;
              if (r3 === r5) { block = 749; continue; }
              if (r3 === r4) { block = 699; continue; }
            case 561:
              handler = 4448;
              r41 = r1[8];
              r42 = r41[11];
              if (!r42) { block = 593; continue; }
              r42 = r1[9];
              r42 = r42.p;
              r42 = r42[102];
              r41 = r41[9];
              r41 = Reflect.apply(r42, r39, [r41]);
            case 593:
              handler = 4448;
              r41 = r1[8];
              r42 = r41[14];
              if (!r42) { block = 660; continue; }
              r42 = r1[9];
              r42 = r42.p.p;
              r43 = r42[0];
              r42 = r42[1];
              r42 = r42[69];
              r42 = Reflect.apply(r43, r39, [r42]);
              r42 = r42.settleInflightOutboxEntry;
              r41 = r41[9];
              r43 = Reflect.apply(r42, r39, [r41, r8]);
              r42 = r43.catch;
              r41 = make38627(r39);
              r41 = Reflect.apply(r42, r43, [r41]);
            case 660:
              handler = 4448;
              r41 = r1[9];
              r41 = r41.p;
              r42 = r41[37];
              r42.current = r28;
              r41 = r41[5];
              if (r41 == r28) { block = 690; continue; }
              r41 = Reflect.apply(r41, r39, []);
            case 690:
              handler = 4448;
              r1[11] = r5;
              block = 2475; continue;
            case 699:
              handler = 4448;
              r1[11] = r40;
              r41 = r1[9];
              r41 = r41.p;
              r42 = r41[36];
              r42.current = r29;
              r41 = r41[50];
              r41 = Reflect.apply(r41, r39, [r29]);
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r41 = {value: null, done: true};
              r41.value = r0;
              return r41;
            case 749:
              handler = 4448;
              r2 = r7;
              r1[13] = r7;
              throw r0;
            case 758:
              handler = 4448;
              if (r3 === r5) { block = 1125; continue; }
              if (r3 === r4) { block = 1075; continue; }
              r41 = r1[8];
              r42 = r1[9];
              r41[16] = r0;
              r42 = r42.p.p;
              r43 = r42[0];
              r42 = r42[1];
              r42 = r42[74];
              r42 = Reflect.apply(r43, r39, [r42]);
              r44 = r42.composeUserContent;
              r43 = r41[16];
              r42 = r41[3];
              r42 = Reflect.apply(r44, r39, [r43, r42]);
              r41[17] = r42;
              r41 = r41[11];
              if (!r41) { block = 862; continue; }
              r41 = r1[8];
              r42 = r1[9];
              r42 = r42.p;
              r42 = r42[10];
              r41 = make38626(r41);
              r41 = Reflect.apply(r42, r39, [r41]);
            case 862:
              handler = 4448;
              r41 = r1[8];
              r42 = r1[9];
              r41[13] = r22;
              r42 = r42.p;
              r43 = r42[97];
              r44 = H.globalValue("Date");
              r42 = r44.now;
              r42 = Reflect.apply(r42, r44, []);
              r43.current = r42;
              r41 = r41[5];
              if (r41) { block = 932; continue; }
              r41 = r1[9];
              r41 = r41.p;
              r42 = r41[96];
              r41 = r42.arm;
              r41 = Reflect.apply(r41, r42, []);
            case 932:
              handler = 4448;
              r41 = r1[9];
              r42 = r41.p;
              r43 = r42[3];
              r41 = r1[8];
              r47 = r42[0];
              if (r43) { block = 1015; continue; }
              r49 = r47.sendContent;
              r62 = r42[1];
              r61 = r41[17];
              r60 = r41[9];
              r59 = r41[0];
              r58 = r41[4];
              r63 = r47;
              r44 = Reflect.apply(r49, r63, [r62, r61, r60, r59, r58]);
              r1[12] = r9;
              r2 = r5;
              r1[13] = r5;
              handler = -1;
              r43 = {value: null, done: false};
              r43.value = r44;
              return r43;
            case 1015:
              handler = 4448;
              r46 = r47.subagentPrompt;
              r62 = r42[3];
              r61 = r42[1];
              r60 = r41[17];
              r59 = r41[9];
              r58 = r41[0];
              r63 = r47;
              r42 = Reflect.apply(r46, r63, [r62, r61, r60, r59, r58]);
              r1[12] = r10;
              r2 = r5;
              r1[13] = r5;
              handler = -1;
              r41 = {value: null, done: false};
              r41.value = r42;
              return r41;
            case 1075:
              handler = 4448;
              r1[11] = r40;
              r41 = r1[9];
              r41 = r41.p;
              r42 = r41[36];
              r42.current = r29;
              r41 = r41[50];
              r41 = Reflect.apply(r41, r39, [r29]);
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r41 = {value: null, done: true};
              r41.value = r0;
              return r41;
            case 1125:
              handler = 4448;
              r2 = r7;
              r1[13] = r7;
              throw r0;
            case 1134:
              handler = 4448;
              if (r3 === r5) { block = 1272; continue; }
              if (r3 === r4) { block = 1222; continue; }
              r41 = r1[8];
              r42 = r1[9];
              r41[15] = r0;
              r42 = r42.p.p;
              r43 = r42[0];
              r42 = r42[1];
              r42 = r42[71];
              r42 = Reflect.apply(r43, r39, [r42]);
              r42 = r42.traceActionPhase;
              r41 = make38625(r41);
              r42 = Reflect.apply(r42, r39, [r12, r41]);
              r1[12] = r11;
              r2 = r5;
              r1[13] = r5;
              handler = -1;
              r41 = {value: null, done: false};
              r41.value = r42;
              return r41;
            case 1222:
              handler = 4448;
              r1[11] = r40;
              r41 = r1[9];
              r41 = r41.p;
              r42 = r41[36];
              r42.current = r29;
              r41 = r41[50];
              r41 = Reflect.apply(r41, r39, [r29]);
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r41 = {value: null, done: true};
              r41.value = r0;
              return r41;
            case 1272:
              handler = 4448;
              r2 = r7;
              r1[13] = r7;
              throw r0;
            case 1281: {
              handler = 4448;
              r41 = r1[8];
              r42 = r1[9];
              r43 = r1[10];
              r6 = r43;
              r1[11] = r5;
              r41[21] = r43;
              // Only the original, dispatched Codex message has a receipt.
              // Don't query for a failed upload, a command or a subagent.
              const entry = r41[14];
              const checkReceipt = r41[13] && entry && !entry.subagentParentId &&
                entry.sessionId.startsWith('codex-');
              r42 = r42.p.p;
              r43 = r42[0];
              r42 = r42[1];
              r42 = r42[66];
              r42 = Reflect.apply(r43, r39, [r42]);
              r42 = r42.parksInOutbox;
              r41 = r41[21];
              r41 = Reflect.apply(r42, r39, [r41]);
              if (!r41 && !(checkReceipt && r1[10]?.code === 'response-unknown')) {
                block = 1451; continue;
              }
              r41 = r1[8];
              r42 = r41[5];
              if (r42) { block = 1451; continue; }
              r42 = r1[9];
              r43 = r42.p;
              r43 = r43[37];
              r43.current = r28;
              r42 = r42.p.p;
              r43 = r42[0];
              r42 = r42[1];
              r42 = r42[69];
              r42 = Reflect.apply(r43, r39, [r42]);
              r42 = r42.settleInflightOutboxEntry;
              r43 = checkReceipt
                ? confirmInterruptedSend(r1[9].p[0], entry, r42)
                : Reflect.apply(r42, r39, [r41[9], r14]);
              r42 = r43.catch;
              r41 = make38628(r39);
              r42 = Reflect.apply(r42, r43, [r41]);
              r1[12] = r13;
              r2 = r5;
              r1[13] = r5;
              handler = -1;
              r41 = {value: null, done: false};
              r41.value = r42;
              return r41;
            }
            case 1451:
              handler = 4448;
              r41 = r1[8];
              r42 = r41[14];
              if (!r42) { block = 1564; continue; }
              r42 = r1[9];
              r44 = r42.p.p;
              r43 = r44[0];
              r42 = r44[1];
              r42 = r42[69];
              r42 = Reflect.apply(r43, r39, [r42]);
              r43 = r42.settleInflightOutboxEntry;
              r42 = r41[9];
              r45 = r44[0];
              r44 = r44[1];
              r44 = r44[66];
              r44 = Reflect.apply(r45, r39, [r44]);
              r45 = r44.isDefinitiveSendFailure;
              r44 = r41[21];
              r41 = r41[13];
              r44 = Reflect.apply(r45, r39, [r44, r41]);
              r41 = r14;
              if (!r44) { block = 1543; continue; }
              r41 = r15;
            case 1543:
              handler = 4448;
              r43 = Reflect.apply(r43, r39, [r42, r41]);
              r42 = r43.catch;
              r41 = make38629(r39);
              r41 = Reflect.apply(r42, r43, [r41]);
            case 1564:
              handler = 4448;
              r41 = r1[8];
              r42 = r1[9];
              r43 = r42.p;
              r43 = r43[37];
              r42 = r42.p.p;
              r44 = r42[0];
              r42 = r42[1];
              r42 = r42[66];
              r42 = Reflect.apply(r44, r39, [r42]);
              r50 = r42.createRetrySubmission;
              r62 = r41[9];
              r61 = r41[6];
              r60 = r41[7];
              r59 = r41[0];
              r58 = r41[1];
              r57 = r41[2];
              r56 = r41[4];
              r63 = void 0;
              r42 = Reflect.apply(r50, r63, [r62, r61, r60, r59, r58, r57, r56]);
              r43.current = r42;
              r41 = r41[11];
              if (!r41) { block = 1706; continue; }
              r41 = r1[8];
              r42 = r1[9];
              r42 = r42.p.p;
              r43 = r42[0];
              r42 = r42[1];
              r42 = r42[66];
              r42 = Reflect.apply(r43, r39, [r42]);
              r43 = r42.isDefinitiveSendFailure;
              r42 = r41[21];
              r41 = r41[13];
              r41 = Reflect.apply(r43, r39, [r42, r41]);
              if (r41) { block = 1740; continue; }
            case 1706:
              handler = 4448;
              r41 = r1[8];
              r42 = r41[11];
              if (!r42) { block = 1815; continue; }
              r42 = r1[9];
              r42 = r42.p;
              r42 = r42[104];
              r41 = r41[9];
              r41 = Reflect.apply(r42, r39, [r41]);
              block = 1815; continue;
            case 1740:
              handler = 4448;
              r43 = r1[8];
              r42 = r1[9];
              r41 = r42.p;
              r44 = r41[106];
              r43 = r43[10];
              r43 = Reflect.apply(r44, r39, [r43]);
              r42 = r42.p.p;
              r43 = r42[0];
              r42 = r42[1];
              r42 = r42[28];
              r42 = Reflect.apply(r43, r39, [r42]);
              r43 = r42.clearSendAwaiting;
              r42 = r41[1];
              r42 = Reflect.apply(r43, r39, [r42]);
              r42 = r41[96];
              r41 = r42.cancel;
              r41 = Reflect.apply(r41, r42, []);
            case 1815:
              handler = 4448;
              r41 = r1[8];
              r42 = r41[11];
              if (!r42) { block = 1906; continue; }
              r41 = r41[8];
              if (r41) { block = 1906; continue; }
              r41 = r1[9];
              r41 = r41.p;
              r41 = r41[14];
              r41 = r41.current;
              if (r41) { block = 1906; continue; }
              r41 = r1[9];
              r41 = r41.p;
              r43 = r41[71];
              r42 = r43.current;
              r42 = r42 + r5;
              r43.current = r42;
              r42 = r41[109];
              r42 = Reflect.apply(r42, r39, []);
              r42 = r41[15];
              r42 = Reflect.apply(r42, r39, [r29]);
              r41 = r41[16];
              r41 = Reflect.apply(r41, r39, [r28]);
            case 1906:
              handler = 4448;
              r41 = r1[8];
              r42 = r41[5];
              if (!r42) { block = 1961; continue; }
              r43 = r1[9];
              r43 = r43.p.p;
              r44 = r43[0];
              r43 = r43[1];
              r43 = r43[66];
              r43 = Reflect.apply(r44, r39, [r43]);
              r43 = r43.errorCode;
              r41 = r41[21];
              r41 = Reflect.apply(r43, r39, [r41]);
              r42 = r41 === r16;
            case 1961:
              handler = 4448;
              r41 = r1[8];
              r41[18] = r42;
              r41 = r41[5];
              r43 = !r41;
              if (r41) { block = 2031; continue; }
              r41 = r1[8];
              r42 = r1[9];
              r42 = r42.p.p;
              r44 = r42[0];
              r42 = r42[1];
              r42 = r42[66];
              r42 = Reflect.apply(r44, r39, [r42]);
              r44 = r42.isDefinitiveSendFailure;
              r42 = r41[21];
              r41 = r41[13];
              r41 = Reflect.apply(r44, r39, [r42, r41]);
              r43 = !r41;
            case 2031:
              handler = 4448;
              if (!r43) { block = 2081; continue; }
              r41 = r1[8];
              r42 = r1[9];
              r42 = r42.p.p;
              r44 = r42[0];
              r42 = r42[1];
              r42 = r42[66];
              r42 = Reflect.apply(r44, r39, [r42]);
              r42 = r42.parksInOutbox;
              r41 = r41[21];
              r41 = Reflect.apply(r42, r39, [r41]);
              r43 = !r41;
            case 2081:
              handler = 4448;
              r41 = r1[8];
              r42 = r1[9];
              r41[19] = r43;
              r43 = r42.p.p;
              r44 = r43[0];
              r43 = r43[1];
              r43 = r43[67];
              r43 = Reflect.apply(r44, r39, [r43]);
              r44 = r43.updateDraft;
              r42 = r42.p;
              r43 = r42[47];
              r42 = make38630(r41);
              r42 = Reflect.apply(r44, r39, [r43, r42]);
              r41 = r41[18];
              if (!r41) { block = 2163; continue; }
              r41 = r1[9];
              r41 = r41.p;
              r41 = r41[119];
              r41 = Reflect.apply(r41, r39, [r22]);
            case 2163:
              handler = 4448;
              r41 = r1[8];
              r42 = r1[9];
              r42 = r42.p;
              r43 = r42[49];
              r42 = make38631(r41);
              r42 = Reflect.apply(r43, r39, [r42]);
              r41 = r41[18];
              if (!r41) { block = 2246; continue; }
              r42 = r1[9];
              r43 = r42.p.p;
              r44 = r43[0];
              r43 = r43[1];
              r43 = r43[33];
              r43 = Reflect.apply(r44, r39, [r43]);
              r43 = r43.queueDisplayActive;
              r42 = r42.p;
              r42 = r42[41];
              r42 = r42.current;
              r41 = Reflect.apply(r43, r39, [r42, r29]);
            case 2246:
              handler = 4448;
              r44 = r1[8];
              r44[20] = r41;
              r41 = r44[20];
              if (r41) { block = 2475; continue; }
              r41 = r44[19];
              if (r41) { block = 2475; continue; }
              r43 = r1[9];
              r41 = r43.p.p;
              r45 = r41[0];
              r42 = r41[1];
              r42 = r42[64];
              r42 = Reflect.apply(r45, r39, [r42]);
              r42 = r42.showToast;
              r46 = r41[0];
              r45 = r41[1];
              r45 = r45[76];
              r45 = Reflect.apply(r46, r39, [r45]);
              r45 = r45.attachmentErrorTextFromError;
              r44 = r44[21];
              r43 = r43.p;
              r43 = r43[35];
              r43 = r43.current;
              r46 = r41[0];
              r41 = r41[1];
              r41 = r41[65];
              r41 = Reflect.apply(r46, r39, [r41]);
              r41 = r41.t;
              r41 = Reflect.apply(r45, r39, [r44, r43, r41]);
              r1[7] = r41;
              if (!(r41 == r28)) { block = 2452; continue; }
              r43 = r1[8];
              r41 = r1[9];
              r41 = r41.p.p;
              r45 = r41[0];
              r44 = r41[1];
              r44 = r44[52];
              r44 = Reflect.apply(r45, r39, [r44]);
              r44 = r44.failureText;
              r43 = r43[21];
              r45 = r41[0];
              r41 = r41[1];
              r41 = r41[65];
              r41 = Reflect.apply(r45, r39, [r41]);
              r41 = r41.t;
              r41 = Reflect.apply(r44, r39, [r43, r41]);
              r1[7] = r41;
            case 2452:
              handler = 4448;
              r41 = {text: null, tone: "warn"};
              r43 = r1[7];
              r41.text = r43;
              r41 = Reflect.apply(r42, r39, [r41]);
            case 2475:
              handler = 4448;
              r1[11] = r40;
              r41 = r1[9];
              r41 = r41.p;
              r42 = r41[36];
              r42.current = r29;
              r41 = r41[50];
              r41 = Reflect.apply(r41, r39, [r29]);
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r41 = {value: void 0, done: true};
              return r41;
            case 2525:
              handler = 4448;
              r42 = r1[9];
              r41 = r1[10];
              r6 = r41;
              r1[11] = r40;
              r42 = r42.p;
              r43 = r42[36];
              r43.current = r29;
              r42 = r42[50];
              r42 = Reflect.apply(r42, r39, [r29]);
              throw r41;
            case 2565:
              handler = 4448;
              if (r3 === r5) { block = 4439; continue; }
              if (r3 === r4) { block = 4420; continue; }
              r1[9] = r18;
              r42 = H.scope(r17);
              r1[8] = r42;
              r49 = r1[0];
              r48 = r1[1];
              r47 = r1[2];
              r51 = r1[3];
              r42[0] = r39;
              r42[1] = r39;
              r42[2] = r39;
              r42[3] = r39;
              r42[4] = r39;
              r42[5] = r39;
              r42[6] = r39;
              r42[7] = r39;
              r42[8] = r39;
              r42[9] = r39;
              r42[10] = r39;
              r42[11] = r39;
              r42[12] = r39;
              r42[13] = r39;
              r42[14] = r39;
              r42[15] = r39;
              r42[16] = r39;
              r42[17] = r39;
              r42[18] = r39;
              r42[19] = r39;
              r42[20] = r39;
              r41 = r17[36];
              r41 = r41.current;
              if (r41) { block = 4401; continue; }
              r43 = r18.p.p;
              r44 = r43[0];
              r41 = r43[1];
              r41 = r41[63];
              r41 = Reflect.apply(r44, r39, [r41]);
              r44 = r41.offlineReasonOf;
              r41 = r17[0];
              r41 = Reflect.apply(r44, r39, [r41]);
              if (!(r41 === r28)) { block = 4314; continue; }
              r41 = r17[14];
              r46 = r41.current;
              r41 = r17[48];
              r60 = Reflect.apply(r41, r39, []);
              r44 = r43[0];
              r41 = r43[1];
              r41 = r41[66];
              r41 = Reflect.apply(r44, r39, [r41]);
              r44 = r41.resolveSubmission;
              r50 = r43[0];
              r41 = r43[1];
              r41 = r41[67];
              r41 = Reflect.apply(r50, r39, [r41]);
              r50 = r41.draftTextOf;
              r41 = r17[47];
              r61 = Reflect.apply(r50, r39, [r41]);
              r63 = void 0;
              r62 = r51;
              r59 = r49;
              r58 = r48;
              r57 = r47;
              r48 = Reflect.apply(r44, r63, [r62, r61, r60, r59, r58, r57]);
              r41 = r48.mode;
              r42[0] = r41;
              r45 = r48.input;
              r44 = r48.attachments;
              r47 = r48.prefix;
              r42[1] = r47;
              r47 = r48.exactText;
              r42[2] = r47;
              r49 = r48.text;
              r42[3] = r49;
              r48 = r48.modelSelection;
              if (r49) { block = 2929; continue; }
              r50 = r44.length;
              if (!(r50 === r40)) { block = 2929; continue; }
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r50 = {value: void 0, done: true};
              return r50;
            case 2929:
              handler = 4448;
              r52 = r17[3];
              r50 = null;
              if (!r52) { block = 2981; continue; }
              r53 = r43[0];
              r52 = r43[1];
              r52 = r52[66];
              r52 = Reflect.apply(r53, r39, [r52]);
              r54 = r52.subagentSendBlock;
              r53 = r17[4];
              r52 = r44.length;
              r52 = r52 > r40;
              r50 = Reflect.apply(r54, r39, [r53, r52, r41]);
            case 2981:
              handler = 4448;
              if (r50 === r19) { block = 4227; continue; }
              if (r50 === r20) { block = 4120; continue; }
              r1[4] = r48;
              if (!(r48 == r28)) { block = 3054; continue; }
              r50 = r43[0];
              r48 = r43[1];
              r48 = r48[68];
              r48 = Reflect.apply(r50, r39, [r48]);
              r53 = r48.modelSelectionForSend;
              r48 = r17[0];
              r52 = r48.session;
              r50 = r17[1];
              r48 = r17[2];
              r48 = Reflect.apply(r53, r39, [r52, r50, r48]);
              r1[4] = r48;
            case 3054:
              handler = 4448;
              r50 = r1[4];
              r42[4] = r50;
              r48 = r17[36];
              r48.current = r22;
              r48 = r17[50];
              r48 = Reflect.apply(r48, r39, [r22]);
              r48 = r17[38];
              r48 = Reflect.apply(r48, r39, [r35]);
              r48 = r49.startsWith;
              r52 = Reflect.apply(r48, r49, [r21]);
              r42[5] = r52;
              if (r52) { block = 3148; continue; }
              if (r46) { block = 3148; continue; }
              r53 = r43[0];
              r48 = r43[1];
              r48 = r48[32];
              r48 = Reflect.apply(r53, r39, [r48]);
              r54 = r48.streamReveal;
              r53 = r54.begin;
              r48 = r17[1];
              r48 = Reflect.apply(r53, r54, [r48]);
            case 3148:
              handler = 4448;
              if (r52) { block = 3186; continue; }
              if (r46) { block = 3186; continue; }
              r53 = r43[0];
              r48 = r43[1];
              r48 = r48[31];
              r48 = Reflect.apply(r53, r39, [r48]);
              r53 = r48.resetLiveSteps;
              r48 = r17[1];
              r48 = Reflect.apply(r53, r39, [r48]);
            case 3186:
              handler = 4448;
              if (r52) { block = 3253; continue; }
              r53 = r43[0];
              r48 = r43[1];
              r48 = r48[30];
              r48 = Reflect.apply(r53, r39, [r48]);
              r53 = r48.getSessionStore;
              r48 = r17[0];
              r54 = Reflect.apply(r53, r39, [r48]);
              r53 = r54.markSessionContent;
              r48 = r17[1];
              r1[5] = r47;
              if (!(r47 == r28)) { block = 3243; continue; }
              r1[5] = r45;
            case 3243:
              handler = 4448;
              r47 = r1[5];
              r47 = Reflect.apply(r53, r54, [r48, r47]);
            case 3253:
              handler = 4448;
              r42[6] = r45;
              r42[7] = r44;
              r42[8] = r46;
              r47 = r17[37];
              r48 = r47.current;
              r53 = r51 == r28;
              r47 = void 0;
              if (r53) { block = 3289; continue; }
              r47 = r51.clientMessageId;
            case 3289:
              handler = 4448;
              r1[6] = r47;
              if (!(r47 == r28)) { block = 3412; continue; }
              r51 = r43[0];
              r47 = r43[1];
              r47 = r47[66];
              r47 = Reflect.apply(r51, r39, [r47]);
              r47 = r47.retryMatchesDraft;
              r47 = Reflect.apply(r47, r39, [r48, r45, r44]);
              if (r47) { block = 3402; continue; }
              r51 = H.globalValue("Date");
              r47 = r51.now;
              r53 = Reflect.apply(r47, r51, []);
              r51 = H.globalValue("Math");
              r47 = r51.random;
              r51 = Reflect.apply(r47, r51, []);
              r47 = r51.toString;
              r51 = Reflect.apply(r47, r51, [r26]);
              r47 = r51.slice;
              r51 = Reflect.apply(r47, r51, [r4, r25]);
              r47 = H.globalValue("HermesInternal");
              r47 = r47.concat;
              r47 = Reflect.apply(r47, r23, [r53, r24, r51]);
              block = 3408; continue;
            case 3402:
              handler = 4448;
              r47 = r48.clientMessageId;
            case 3408:
              handler = 4448;
              r1[6] = r47;
            case 3412:
              handler = 4448;
              r51 = r1[6];
              r42[9] = r51;
              r47 = r17[37];
              r47.current = r28;
              r47 = H.globalValue("HermesInternal");
              r47 = r47.concat;
              r47 = Reflect.apply(r47, r27, [r51]);
              r42[10] = r47;
              r47 = !r52;
              r42[11] = r47;
              r55 = H.globalValue("Math");
              r54 = r55.max;
              r53 = r17[9];
              r48 = r53.reduce;
              r47 = make38620(r39);
              r48 = Reflect.apply(r48, r53, [r47, r40]);
              r47 = r17[58];
              r47 = r47.current;
              r48 = Reflect.apply(r54, r55, [r48, r47]);
              r42[12] = r48;
              r42[13] = r29;
              if (r52) { block = 3548; continue; }
              r54 = r43[0];
              r47 = r43[1];
              r47 = r47[28];
              r47 = Reflect.apply(r54, r39, [r47]);
              r54 = r47.noteSendAwaiting;
              r47 = r17[1];
              r47 = Reflect.apply(r54, r39, [r47, r51]);
            case 3548:
              handler = 4448;
              if (r52) { block = 3608; continue; }
              r47 = r17[108];
              if (r46) { block = 3589; continue; }
              r54 = r43[0];
              r46 = r43[1];
              r46 = r46[33];
              r46 = Reflect.apply(r54, r39, [r46]);
              r46 = r46.queueDisplayActive;
              r53 = Reflect.apply(r46, r39, [r53, r29]);
              block = 3593; continue;
            case 3589:
              handler = 4448;
              r53 = r41 === r30;
            case 3593:
              handler = 4448;
              r46 = make38621(r42);
              r46 = Reflect.apply(r46, r39, [r53]);
              r46 = Reflect.apply(r47, r39, [r46]);
            case 3608:
              handler = 4448;
              r47 = r43[0];
              r46 = r43[1];
              r46 = r46[66];
              r46 = Reflect.apply(r47, r39, [r46]);
              r47 = r46.inflightOutboxInput;
              r46 = {command: null, clientMessageId: null, deviceId: null, sessionId: null, text: null, attachments: null};
              r46.command = r52;
              r46.clientMessageId = r51;
              r52 = r43[0];
              r51 = r43[1];
              r51 = r51[10];
              r51 = Reflect.apply(r52, r39, [r51]);
              r52 = r51.sessionDeviceId;
              r51 = r17[0];
              r51 = r51.session;
              r51 = Reflect.apply(r52, r39, [r51]);
              r46.deviceId = r51;
              r51 = r17[1];
              r46.sessionId = r51;
              r46.text = r49;
              r46.attachments = r44;
              if (r41) { block = 3713; continue; }
              r49 = {};
              block = 3726; continue;
            case 3713:
              handler = 4448;
              r51 = {mode: null};
              r51.mode = r41;
              r49 = r51;
            case 3726:
              handler = 4448;
              r62 = r46;
              r61 = r49;
              r49 = H.spread(r62, r61);
              H.own(r46, "seq", r48);
              r48 = r17[3];
              if (r48) { block = 3753; continue; }
              r48 = {};
              block = 3770; continue;
            case 3753:
              handler = 4448;
              r49 = {subagentParentId: null};
              r51 = r17[3];
              r49.subagentParentId = r51;
              r48 = r49;
            case 3770:
              handler = 4448;
              r62 = r46;
              r61 = r48;
              r48 = H.spread(r62, r61);
              if (r50) { block = 3787; continue; }
              r48 = {};
              block = 3800; continue;
            case 3787:
              handler = 4448;
              r49 = {modelSelection: null};
              r49.modelSelection = r50;
              r48 = r49;
            case 3800:
              handler = 4448;
              r62 = r46;
              r61 = r48;
              r48 = H.spread(r62, r61);
              r47 = Reflect.apply(r47, r39, [r46]);
              r42[14] = r47;
              r48 = r43[0];
              r46 = r43[1];
              r46 = r46[67];
              r46 = Reflect.apply(r48, r39, [r46]);
              r49 = r46.updateDraft;
              r48 = r17[47];
              r46 = make38622(r42);
              r46 = Reflect.apply(r49, r39, [r48, r46]);
              r48 = r17[49];
              r46 = [];
              r46 = Reflect.apply(r48, r39, [r46]);
              r48 = r43[0];
              r46 = r43[1];
              r46 = r46[39];
              r46 = Reflect.apply(r48, r39, [r46]);
              r48 = r46.traceMark;
              r46 = r45.length;
              r45 = r44.length;
              r45 = Reflect.apply(r48, r39, [r31, r46, r45]);
              r1[11] = r4;
              if (!r47) { block = 4005; continue; }
              r46 = H.globalValue("Date");
              r45 = r46.now;
              r46 = Reflect.apply(r45, r46, []);
              r48 = r43[0];
              r45 = r43[1];
              r45 = r45[69];
              r45 = Reflect.apply(r48, r39, [r45]);
              r45 = r45.appendNativeOutboxEntry;
              r45 = Reflect.apply(r45, r39, [r47, r46]);
              r48 = r43[0];
              r45 = r43[1];
              r45 = r45[69];
              r45 = Reflect.apply(r48, r39, [r45]);
              r45 = r45.beginInflightOutboxEntry;
              r47 = Reflect.apply(r45, r39, [r47, r46]);
              r46 = r47.catch;
              r45 = make38623(r39);
              r45 = Reflect.apply(r46, r47, [r45]);
            case 4005:
              handler = 4448;
              r46 = r43[0];
              r45 = r43[1];
              r45 = r45[70];
              r45 = Reflect.apply(r46, r39, [r45]);
              r46 = r45.startSendMonitor;
              r45 = r17[0];
              r45 = Reflect.apply(r46, r39, [r45]);
              r46 = r43[0];
              r45 = r43[1];
              r45 = r45[71];
              r45 = Reflect.apply(r46, r39, [r45]);
              r45 = r45.traceActionPhase;
              r46 = r44.length;
              r44 = H.globalValue("HermesInternal");
              r44 = r44.concat;
              r44 = Reflect.apply(r44, r33, [r46]);
              r42 = make38624(r42);
              r44 = Reflect.apply(r45, r39, [r32, r42, r44]);
              r1[12] = r7;
              r2 = r5;
              r1[13] = r5;
              handler = -1;
              r42 = {value: null, done: false};
              r42.value = r44;
              return r42;
            case 4120:
              handler = 4448;
              r44 = r43[0];
              r42 = r43[1];
              r42 = r42[64];
              r42 = Reflect.apply(r44, r39, [r42]);
              r42 = r42.showToast;
              r45 = r43[0];
              r44 = r43[1];
              r44 = r44[65];
              r44 = Reflect.apply(r45, r39, [r44]);
              r45 = r44.t;
              r46 = r41;
              if (r46) { block = 4173; continue; }
              r46 = r35;
            case 4173:
              handler = 4448;
              r41 = {text: null, tone: "warn"};
              r44 = {message: null};
              r44.message = r46;
              r44 = Reflect.apply(r45, r39, [r36, r44]);
              r41.text = r44;
              r41 = Reflect.apply(r42, r39, [r41]);
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r41 = {value: void 0, done: true};
              return r41;
            case 4227:
              handler = 4448;
              r42 = r43[0];
              r41 = r43[1];
              r41 = r41[64];
              r41 = Reflect.apply(r42, r39, [r41]);
              r42 = r41.showToast;
              r41 = {text: null, tone: "warn"};
              r45 = r43[0];
              r44 = r43[1];
              r44 = r44[65];
              r44 = Reflect.apply(r45, r39, [r44]);
              r44 = r44.t;
              r44 = Reflect.apply(r44, r39, [r37]);
              r41.text = r44;
              r41 = Reflect.apply(r42, r39, [r41]);
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r41 = {value: void 0, done: true};
              return r41;
            case 4314:
              handler = 4448;
              r42 = r43[0];
              r41 = r43[1];
              r41 = r41[64];
              r41 = Reflect.apply(r42, r39, [r41]);
              r42 = r41.showToast;
              r41 = {text: null, tone: "warn"};
              r44 = r43[0];
              r43 = r43[1];
              r43 = r43[65];
              r43 = Reflect.apply(r44, r39, [r43]);
              r43 = r43.t;
              r43 = Reflect.apply(r43, r39, [r38]);
              r41.text = r43;
              r41 = Reflect.apply(r42, r39, [r41]);
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r41 = {value: void 0, done: true};
              return r41;
            case 4401:
              handler = 4448;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r41 = {value: void 0, done: true};
              return r41;
            case 4420:
              handler = 4448;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r41 = {value: null, done: true};
              r41.value = r0;
              return r41;
            case 4439:
              handler = 4448;
              r2 = r7;
              r1[13] = r7;
              throw r0;
            case 4448:
              handler = -1;
              r41 = caught;
              r6 = r41;
              r1[10] = r41;
              r41 = r1[11];
              if (r40 === r41) { block = 4487; continue; }
              if (r5 === r41) { block = 4478; continue; }
              r1[12] = r4;
              block = 167; continue;
            case 4478:
              handler = -1;
              r1[12] = r5;
              block = 167; continue;
            case 4487:
              handler = -1;
              r2 = r7;
              r1[13] = r7;
              throw r6;
            case 4496:
              handler = -1;
              if (r3 === r5) { block = 4528; continue; }
              if (r3 === r4) { block = 4516; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 4516:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 4528:
              handler = -1;
              throw r0;
            case 4530:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[13] = r0;
              r62 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r62);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38612
  function make38612(env) {
    return H.capture(function fn38612(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[46];
      const value4 = value(value3);
      const get_hasOlderAfterResync = value4.hasOlderAfterResync;
      const value5 = env[0];
      return get_hasOlderAfterResync(arg1, value5);
    }, env);
  }

  // F38613
  function make38613(env) {
    return H.capture(function fn38613(arg1) {
      var r0, r1, r2, r3, r4;
      r3 = arg1;
      r4 = r3.role;
      r2 = "assistant";
      r0 = r4 === r2;
      if (r0) {
        r2 = env;
        r3 = r3.turn;
        r2 = r2[0];
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F38614 · ?anon_0_
  function make38614(env) {
    return H.capture(function fn38614() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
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
              if (r0 === r4) { block = 462; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 425; continue; }
              handler = 414;
              r2 = r4;
              r1[2] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 165; continue; }
              r5 = 1;
              if (r3 === r5) { block = 156; continue; }
              if (r3 === r4) { block = 137; continue; }
              r5 = r1[0];
              r5 = r5.p.p;
              r5 = r5[64];
              r5 = r5.current;
              if (r5) { block = 106; continue; }
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 106:
              handler = 414;
              r5 = globalThis;
              r8 = H.globalValue("Error");
              r7 = void 0;
              r18 = "fallback poll failed";
              r19 = r7;
              r5 = Reflect.construct(r8, [r18]);
              r5 = H.isObject(r5) ? r5 : r7;
              throw r5;
            case 137:
              handler = 414;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 156:
              handler = 414;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 165:
              handler = 414;
              r5 = 1;
              if (r3 === r5) { block = 405; continue; }
              if (r3 === r4) { block = 386; continue; }
              r7 = env.p;
              r1[0] = r7;
              r8 = r7.p.p;
              r9 = r8[64];
              r13 = false;
              r9.current = r13;
              r9 = r8[14];
              r14 = r9.current;
              r10 = r8[120];
              r7 = r7.p;
              r12 = r7[0];
              r9 = void 0;
              r11 = Reflect.apply(r10, r9, [r12]);
              r10 = r8[69];
              r15 = r10.current;
              if (!r15) { block = 254; continue; }
              r16 = r8[61];
              r15 = r16.current;
            case 254:
              handler = 414;
              r16 = r8[61];
              r16.current = r13;
              r16 = r10.current;
              r10 = void 0;
              if (!r16) { block = 328; continue; }
              if (r15) { block = 315; continue; }
              if (r14) { block = 315; continue; }
              r14 = r8[82];
              r14 = r14.current;
              if (!r14) { block = 315; continue; }
              r15 = r11.then;
              r14 = make39091(r7);
              r7 = make39090(r7);
              r7 = Reflect.apply(r15, r11, [r7, r14]);
              block = 325; continue;
            case 315:
              handler = 414;
              r8 = r8[119];
              r7 = Reflect.apply(r8, r9, [r13, r12]);
            case 325:
              handler = 414;
              r10 = r7;
            case 328:
              handler = 414;
              r7 = globalThis;
              r9 = H.globalValue("Promise");
              r8 = r9.all;
              r7 = [];
              r7[0] = r11;
              r7[1] = r10;
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[1] = r5;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 386:
              handler = 414;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 405:
              handler = 414;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 414:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 425:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 460; continue; }
              if (r3 === r4) { block = 448; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 448:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 460:
              handler = -1;
              throw r0;
            case 462:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
              r18 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r18);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38615
  function make38615(env) {
    return H.capture(function fn38615(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make39092(scope));
    }, env);
  }

  // F38616
  function make38616(env) {
    return H.capture(function fn38616(arg1) {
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

  // F38617
  function make38617(env) {
    return H.capture(function fn38617(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make39093(scope));
    }, env);
  }

  // F38618
  function make38618(env) {
    return H.capture(function fn38618(arg1) {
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

  // F38619
  function make38619(env) {
    return H.capture(function onStreamOpened(previous) {
      // A successful subscription is ready to receive. The stability timer
      // still resets retry backoff separately after sustained traffic.
      return 'connected';
    }, env);
  }

  // F38620
  function make38620(env) {
    return H.capture(function fn38620(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = arg1;
      r1 = arg2;
      r2 = r1.pending;
      r0 = r4;
      if (!(r2)) {
        r2 = globalThis;
        r6 = H.globalValue("Number");
        r5 = r6.isFinite;
        r3 = r1.seq;
        r3 = Reflect.apply(r5, r6, [r3]);
        r0 = r4;
        if (r3) {
          r3 = H.globalValue("Math");
          r2 = r3.max;
          r1 = r1.seq;
          r0 = Reflect.apply(r2, r3, [r4, r1]);
        }
      }
      return r0;
    }, env);
  }

  // F38621 · pendingRow
  function make38621(env) {
    return H.capture(function pendingRow(arg1) {
      const value = {clientMessageId: null, text: null, attachments: null, seq: null, queued: null, time: null};
      const value2 = env[9];
      value.clientMessageId = value2;
      const value3 = env[3];
      value.text = value3;
      const value4 = env[7];
      value.attachments = value4;
      const value5 = env[12];
      value.seq = value5;
      value.queued = arg1;
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value6 = Reflect.apply(get_now, global_Date, []);
      value.time = value6;
      return value;
    }, env);
  }

  // F38622
  function make38622(env) {
    return H.capture(function fn38622(arg1) {
      var r0, r1, r2;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r0 = env;
            r1 = arg1;
            r2 = r0[6];
            if (!(r1 === r2)) { block = 25; continue; }
            r2 = r0[2];
            r0 = "";
            if (!r2) { block = 28; continue; }
          case 25:
            r0 = r1;
          case 28:
            return r0;
        }
      }
    }, env);
  }

  // F38623
  function make38623(env) {
    return H.capture(function fn38623() {
      return void 0;
    }, env);
  }

  // F38624
  function make38624(env) {
    return H.capture(function fn38624() {
      const value = env.p.p;
      const value2 = value[0];
      const value3 = value[1];
      const value4 = value3[72];
      const value5 = value2(value4);
      const get_stageAttachments = value5.stageAttachments;
      const value6 = env[7];
      const get_p = env.p;
      const value7 = get_p[35];
      const get_current = value7.current;
      const value8 = env[9];
      const value9 = make39095(value);
      const value10 = make39094(value);
      return get_stageAttachments(value6, get_current, value10, void 0, value9, value8);
    }, env);
  }

  // F38625
  function make38625(env) {
    return H.capture(function fn38625() {
      const value = env.p.p;
      const value2 = value[0];
      const value3 = value[1];
      const value4 = value3[73];
      const value5 = value2(value4);
      const get_buildImageParts = value5.buildImageParts;
      const get_p = env.p;
      const value6 = get_p[0];
      const value7 = env[15];
      const value8 = {inline: false, progressKey: null};
      const value9 = env[9];
      value8.progressKey = value9;
      return get_buildImageParts(value6, value7, value8);
    }, env);
  }

  // F38626
  function make38626(env) {
    return H.capture(function fn38626(arg1) {
      const get_map = arg1.map;
      const value = make39096(env);
      return Reflect.apply(get_map, arg1, [value]);
    }, env);
  }

  // F38627
  function make38627(env) {
    return H.capture(function fn38627() {
      return void 0;
    }, env);
  }

  // F38628
  function make38628(env) {
    return H.capture(function fn38628() {
      return void 0;
    }, env);
  }

  // F38629
  function make38629(env) {
    return H.capture(function fn38629() {
      return void 0;
    }, env);
  }

  // F38630
  function make38630(env) {
    return H.capture(function fn38630(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r1 = arg1;
      if (!(r1)) {
        r3 = env;
        r5 = r3[18];
        r4 = "";
        r2 = r4;
        if (!(r5)) {
          r0 = r3[19];
          r2 = r4;
          if (!(r0)) {
            r2 = r3[6];
          }
        }
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F38631
  function make38631(env) {
    return H.capture(function fn38631(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r5 = arg1;
      r1 = r3[19];
      r2 = r5;
      if (!(r1)) {
        r4 = r5.length;
        r0 = 0;
        r2 = r5;
        if (!(!(r4 === r0))) {
          r4 = env.p.p;
          r5 = r4[0];
          r4 = r4[1];
          r4 = r4[72];
          r1 = void 0;
          r4 = Reflect.apply(r5, r1, [r4]);
          r5 = r4.markFailedAttachments;
          r4 = r3[7];
          r3 = r3[21];
          r2 = Reflect.apply(r5, r1, [r4, r3]);
        }
      }
      return r2;
    }, env);
  }

  // F39090
  function make39090(env) {
    return H.capture(function fn39090(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arg1;
      r2 = null;
      if (r3) {
        r3 = env;
        r4 = env.p;
        r4 = r4[119];
        r3 = r3[0];
        r0 = false;
        r1 = void 0;
        r2 = Reflect.apply(r4, r1, [r0, r3]);
      }
      return r2;
    }, env);
  }

  // F39091
  function make39091(env) {
    return H.capture(function fn39091() {
      const get_p = env.p;
      const value = get_p[119];
      const value2 = env[0];
      return value(false, value2);
    }, env);
  }

  // F39092 · ?anon_0_
  function make39092(env) {
    return H.capture(function fn39092(arg1) {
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
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1481; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 1444; continue; }
              handler = 1433;
              r2 = r4;
              r1[4] = r4;
              r5 = r1[3];
              r7 = 0;
              if (r7 === r5) { block = 580; continue; }
              r5 = 1;
              if (r3 === r5) { block = 571; continue; }
              if (r3 === r4) { block = 552; continue; }
              if (r0) { block = 533; continue; }
              r5 = r1[2];
              r8 = r5.p.p;
              r8 = r8[1];
              if (r8) { block = 514; continue; }
              r5 = r5.p.p.p;
              r5 = r5[54];
              r5 = r5.current;
              if (!r5) { block = 514; continue; }
              r5 = r1[2];
              r8 = r5.p;
              r8 = r8[0];
              r5 = r5.p.p.p;
              r5 = r5[80];
              r5 = r5.current;
              if (!(r8 === r5)) { block = 514; continue; }
              r5 = r1[2];
              r8 = r5.p.p.p;
              r8 = r8[92];
              r8 = r8.current;
              r5 = r5.p.p;
              r5 = r5[0];
              if (!(r8 === r5)) { block = 514; continue; }
              r5 = r1[2];
              r13 = r5.p.p.p.p;
              r9 = r13[0];
              r8 = r13[1];
              r8 = r8[57];
              r10 = void 0;
              r8 = Reflect.apply(r9, r10, [r8]);
              r12 = r8.shouldResetBackoff;
              r5 = r5.p.p.p;
              r8 = r5[66];
              r11 = r8.current;
              r8 = globalThis;
              r14 = H.globalValue("Date");
              r9 = r14.now;
              r9 = Reflect.apply(r9, r14, []);
              r14 = r13[0];
              r13 = r13[1];
              r13 = r13[58];
              r13 = Reflect.apply(r14, r10, [r13]);
              r13 = r13.stableMs;
              r5 = r5[0];
              r5 = r5.session;
              r5 = r5.connectionLatencyMs;
              r5 = Reflect.apply(r13, r10, [r5]);
              r5 = Reflect.apply(r12, r10, [r11, r9, r5]);
              if (!r5) { block = 317; continue; }
              r5 = r1[2];
              r5 = r5.p.p.p;
              r5 = r5[63];
              r5.current = r7;
            case 317:
              handler = 1433;
              r5 = r1[2];
              r5 = r5.p.p.p;
              r5 = r5[52];
              r7 = r5.current;
              r9 = null;
              if (r7 == r9) { block = 350; continue; }
              r5 = r7.close;
              r5 = Reflect.apply(r5, r7, []);
            case 350:
              handler = 1433;
              r5 = r1[2];
              r5 = r5.p.p.p;
              r7 = r5[62];
              r5 = r7.current;
              if (!(r5 == r9)) { block = 495; continue; }
              r5 = r1[1];
              r12 = r1[2];
              r9 = H.globalValue("setTimeout");
              r8 = r12.p.p.p.p;
              r11 = r8[0];
              r8 = r8[1];
              r8 = r8[57];
              r8 = Reflect.apply(r11, r10, [r8]);
              r11 = r8.reconnectDelayMs;
              r8 = {attempt: null, rttMs: null, foreground: chatIsForeground(r12.p.p.p.p)};
              r12 = r12.p.p.p;
              r15 = r12[63];
              r13 = r15.current;
              r13 = H.numeric(r13);
              r14 = H.inc(r13);
              r15.current = r14;
              r8.attempt = r13;
              r12 = r12[0];
              r12 = r12.session;
              r12 = r12.connectionLatencyMs;
              r8.rttMs = r12;
              r8 = Reflect.apply(r11, r10, [r8]);
              r5 = r5.p.p;
              r5 = make39251(r5);
              r5 = Reflect.apply(r9, r10, [r5, r8]);
              r7.current = r5;
            case 495:
              handler = 1433;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 514:
              handler = 1433;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 533:
              handler = 1433;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 552:
              handler = 1433;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 571:
              handler = 1433;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 580:
              handler = 1433;
              r5 = 1;
              if (r3 === r5) { block = 1424; continue; }
              if (r3 === r4) { block = 1405; continue; }
              r8 = env.p;
              r1[2] = r8;
              r1[1] = r8;
              r9 = r1[0];
              if (!r9) { block = 1386; continue; }
              r7 = r8.p;
              r11 = r7[0];
              r7 = r8.p.p.p;
              r10 = r7[80];
              r10 = r10.current;
              if (!(r11 === r10)) { block = 1386; continue; }
              r11 = r9.type;
              r10 = "session/resync-required";
              if (r11 === r10) { block = 1256; continue; }
              r10 = r9.seq;
              r14 = void 0;
              r16 = void 0;
              if (!(typeof r10 === "number")) { block = 715; continue; }
              r10 = globalThis;
              r12 = H.globalValue("Number");
              r11 = r12.isSafeInteger;
              r10 = r9.seq;
              r10 = Reflect.apply(r11, r12, [r10]);
              r16 = void 0;
              if (!r10) { block = 715; continue; }
              r16 = r9.seq;
            case 715:
              handler = 1433;
              r13 = r8.p.p.p.p;
              r11 = r13[0];
              r10 = r13[1];
              r10 = r10[23];
              r10 = Reflect.apply(r11, r14, [r10]);
              r11 = r10.isWholeValueFrame;
              r10 = r9.type;
              r17 = Reflect.apply(r11, r14, [r10]);
              r11 = r13[0];
              r10 = r13[1];
              r10 = r10[23];
              r10 = Reflect.apply(r11, r14, [r10]);
              r10 = r10.frameDedupKeys;
              r22 = Reflect.apply(r10, r14, [r9, r17]);
              r11 = r22.some;
              r10 = make39252(r7);
              r10 = Reflect.apply(r11, r22, [r10]);
              if (r10) { block = 1237; continue; }
              r11 = r13[0];
              r10 = r13[1];
              r10 = r10[23];
              r10 = Reflect.apply(r11, r14, [r10]);
              r19 = r10.decideLiveFrame;
              r18 = {seq: null, receivedSeq: null, historyReady: null, buffered: null, bufferLimit: null, wholeValue: null};
              r18.seq = r16;
              r15 = r7[58];
              r10 = r15.current;
              r18.receivedSeq = r10;
              r12 = r7[69];
              r10 = r12.current;
              r18.historyReady = r10;
              r10 = r7[60];
              r11 = r10.current;
              r11 = r11.length;
              r18.buffered = r11;
              r11 = r13[5];
              r18.bufferLimit = r11;
              r18.wholeValue = r17;
              r18 = Reflect.apply(r19, r14, [r18]);
              r20 = r18.action;
              r19 = "drop";
              if (r20 === r19) { block = 1165; continue; }
              r19 = r18.markSeen;
              if (!r19) { block = 978; continue; }
              r20 = r13[0];
              r19 = r13[1];
              r19 = r19[23];
              r19 = Reflect.apply(r20, r14, [r19]);
              r21 = r19.markFrameSeen;
              r19 = r7[86];
              r25 = r19.current;
              r19 = r7[87];
              r24 = r19.current;
              r27 = void 0;
              r26 = r22;
              r23 = r11;
              r19 = Reflect.apply(r21, r27, [r26, r25, r24, r23]);
            case 978:
              handler = 1433;
              r19 = r18.action;
              r18 = "buffer";
              if (r19 === r18) { block = 1131; continue; }
              if (r17) { block = 1007; continue; }
              if (r16 === r14) { block = 1007; continue; }
              r15.current = r16;
            case 1007:
              handler = 1433;
              r16 = r9.type;
              r15 = "turn/start";
              if (!(r16 === r15)) { block = 1103; continue; }
              r16 = r13[0];
              r15 = r13[1];
              r15 = r15[32];
              r15 = Reflect.apply(r16, r14, [r15]);
              r17 = r15.streamReveal;
              r15 = r17.begin;
              r16 = r7[1];
              r15 = Reflect.apply(r15, r17, [r16]);
              r15 = r13[0];
              r13 = r13[1];
              r13 = r13[30];
              r13 = Reflect.apply(r15, r14, [r13]);
              r15 = r13.getSessionStore;
              r13 = r7[0];
              r15 = Reflect.apply(r15, r14, [r13]);
              r13 = r15.noteSessionTurnStarted;
              r13 = Reflect.apply(r13, r15, [r16]);
            case 1103:
              handler = 1433;
              r13 = r7[113];
              r13 = Reflect.apply(r13, r14, [r9]);
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r13 = {value: void 0, done: true};
              return r13;
            case 1131:
              handler = 1433;
              r14 = r10.current;
              r13 = r14.push;
              r13 = Reflect.apply(r13, r14, [r9]);
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r13 = {value: void 0, done: true};
              return r13;
            case 1165:
              handler = 1433;
              r14 = r7[100];
              r13 = r14.current;
              r13 = r13 + r5;
              r14.current = r13;
              r12 = r12.current;
              if (r12) { block = 1218; continue; }
              r10 = r10.current;
              r10 = r10.length;
              if (!(r10 >= r11)) { block = 1218; continue; }
              r11 = r7[61];
              r10 = true;
              r11.current = r10;
            case 1218:
              handler = 1433;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r10 = {value: void 0, done: true};
              return r10;
            case 1237:
              handler = 1433;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r10 = {value: void 0, done: true};
              return r10;
            case 1256:
              handler = 1433;
              r9 = r9.final;
              r12 = true;
              if (r9 === r12) { block = 1307; continue; }
              r11 = r7[119];
              r9 = r8.p.p;
              r10 = r9[0];
              r9 = void 0;
              r9 = Reflect.apply(r11, r9, [r12, r10]);
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r9 = {value: void 0, done: true};
              return r9;
            case 1307:
              handler = 1433;
              r8 = r8.p.p.p.p;
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[56];
              r12 = void 0;
              r8 = Reflect.apply(r9, r12, [r8]);
              r11 = r8.returnHomeIfSessionGone;
              r26 = r7[0];
              r25 = r7[1];
              r24 = r7[4];
              r23 = make39250(r7);
              r27 = void 0;
              r7 = Reflect.apply(r11, r27, [r26, r25, r24, r23]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 1386:
              handler = 1433;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 1405:
              handler = 1433;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1424:
              handler = 1433;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 1433:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 1444:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 1479; continue; }
              if (r3 === r4) { block = 1467; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1467:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1479:
              handler = -1;
              throw r0;
            case 1481:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F39093 · ?anon_0_
  function make39093(env) {
    return H.capture(function fn39093(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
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
              if (r0 === r4) { block = 769; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 732; continue; }
              handler = 721;
              r2 = r4;
              r1[4] = r4;
              r5 = r1[3];
              r7 = 0;
              if (r7 === r5) { block = 455; continue; }
              r5 = 1;
              if (r3 === r5) { block = 446; continue; }
              if (r3 === r4) { block = 427; continue; }
              if (r0) { block = 408; continue; }
              r5 = r1[2];
              r13 = r5.p.p.p.p;
              r9 = r13[0];
              r8 = r13[1];
              r8 = r8[57];
              r10 = void 0;
              r8 = Reflect.apply(r9, r10, [r8]);
              r12 = r8.shouldResetBackoff;
              r5 = r5.p.p.p;
              r8 = r5[66];
              r11 = r8.current;
              r8 = globalThis;
              r14 = H.globalValue("Date");
              r9 = r14.now;
              r9 = Reflect.apply(r9, r14, []);
              r14 = r13[0];
              r13 = r13[1];
              r13 = r13[58];
              r13 = Reflect.apply(r14, r10, [r13]);
              r13 = r13.stableMs;
              r5 = r5[0];
              r5 = r5.session;
              r5 = r5.connectionLatencyMs;
              r5 = Reflect.apply(r13, r10, [r5]);
              r5 = Reflect.apply(r12, r10, [r11, r9, r5]);
              if (!r5) { block = 216; continue; }
              r5 = r1[2];
              r5 = r5.p.p.p;
              r5 = r5[63];
              r5.current = r7;
            case 216:
              handler = 721;
              r5 = r1[1];
              r7 = r1[2];
              r9 = r5[0];
              r5[1] = r9;
              r9 = r7.p.p.p.p;
              r11 = r9[0];
              r9 = r9[1];
              r9 = r9[57];
              r9 = Reflect.apply(r11, r10, [r9]);
              r11 = r9.reconnectDelayMs;
              r9 = {attempt: null, rttMs: null, lastAttemptMs: null, capacityLimited: null,
                foreground: chatIsForeground(r7.p.p.p.p)};
              r7 = r7.p.p.p;
              r14 = r7[63];
              r12 = r14.current;
              r12 = H.numeric(r12);
              r13 = H.inc(r12);
              r14.current = r13;
              r9.attempt = r12;
              r12 = r7[0];
              r12 = r12.session;
              r12 = r12.connectionLatencyMs;
              r9.rttMs = r12;
              r12 = r5[1];
              r12 = r12.attemptMs;
              r9.lastAttemptMs = r12;
              r12 = r5[1];
              r12 = r12.capacityLimited;
              r9.capacityLimited = r12;
              r9 = Reflect.apply(r11, r10, [r9]);
              r5[2] = r9;
              r7 = r7[62];
              r9 = H.globalValue("setTimeout");
              r8 = r5[2];
              r5 = r5.p;
              r5 = make39254(r5);
              r5 = Reflect.apply(r9, r10, [r5, r8]);
              r7.current = r5;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 408:
              handler = 721;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 427:
              handler = 721;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 446:
              handler = 721;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 455:
              handler = 721;
              r5 = 1;
              if (r3 === r5) { block = 712; continue; }
              if (r3 === r4) { block = 693; continue; }
              r9 = env.p;
              r1[2] = r9;
              r7 = r9.p.p;
              r8 = H.scope(r7);
              r1[1] = r8;
              r10 = r1[0];
              r8[0] = r10;
              r12 = void 0;
              r8[1] = r12;
              r8[2] = r12;
              r8 = r7[1];
              if (r8) { block = 674; continue; }
              r8 = r9.p.p.p;
              r10 = r8[54];
              r10 = r10.current;
              if (!r10) { block = 674; continue; }
              r10 = r9.p;
              r11 = r10[0];
              r10 = r8[80];
              r10 = r10.current;
              if (!(r11 === r10)) { block = 674; continue; }
              r10 = r8[62];
              r10 = r10.current;
              if (r10) { block = 655; continue; }
              r9 = r9.p.p.p.p;
              r10 = r9[0];
              r9 = r9[1];
              r9 = r9[56];
              r9 = Reflect.apply(r10, r12, [r9]);
              r11 = r9.returnHomeIfSessionGone;
              r18 = r8[0];
              r17 = r8[1];
              r16 = r8[4];
              r7 = r7.p;
              r15 = make39253(r7);
              r19 = void 0;
              r7 = Reflect.apply(r11, r19, [r18, r17, r16, r15]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 655:
              handler = 721;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 674:
              handler = 721;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 693:
              handler = 721;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 712:
              handler = 721;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 721:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 732:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 767; continue; }
              if (r3 === r4) { block = 755; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 755:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 767:
              handler = -1;
              throw r0;
            case 769:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r18 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r18);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F39094
  function make39094(env) {
    return H.capture(function fn39094(arg1) {
      const value = env[4];
      const get_default = value.default;
      const get_fs = get_default.fs;
      const get_readFile = get_fs.readFile;
      return Reflect.apply(get_readFile, get_fs, [arg1, "base64"]);
    }, env);
  }

  // F39095
  function make39095(env) {
    return H.capture(function fn39095(arg1) {
      const value = env[4];
      const get_default = value.default;
      const get_fs = get_default.fs;
      const get_stat = get_fs.stat;
      const value2 = Reflect.apply(get_stat, get_fs, [arg1]);
      const get_then = value2.then;
      const value3 = make39255(void 0);
      return Reflect.apply(get_then, value2, [value3]);
    }, env);
  }

  // F39096
  function make39096(env) {
    return H.capture(function fn39096(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r4 = arg1;
      r5 = r4.id;
      r2 = r3[10];
      r1 = r4;
      if (!(!(r5 === r2))) {
        r2 = r4.pending;
        r1 = r4;
        if (r2) {
          r2 = {};
          r7 = r2;
          r6 = r4;
          r4 = H.spread(r7, r6);
          r4 = env.p.p;
          r5 = r4[0];
          r4 = r4[1];
          r4 = r4[75];
          r0 = void 0;
          r4 = Reflect.apply(r5, r0, [r4]);
          r5 = r4.stagedImageRefs;
          r4 = r3[7];
          r3 = r3[15];
          r3 = Reflect.apply(r5, r0, [r4, r3]);
          H.own(r2, "images", r3);
          r1 = r2;
        }
      }
      return r1;
    }, env);
  }

  // F39250
  function make39250(env) {
    return H.capture(function fn39250() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = env;
      r3 = r2[7];
      r0 = null;
      r1 = r3 == r0;
      r0 = void 0;
      r2 = void 0;
      if (!(r1)) {
        r2 = Reflect.apply(r3, r0, []);
      }
      return r2;
    }, env);
  }

  // F39251
  function make39251(env) {
    return H.capture(function fn39251() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = env.p;
      r3 = r2[62];
      r0 = null;
      r3.current = r0;
      r0 = r1[1];
      if (!(r0)) {
        r3 = r2[54];
        r3 = r3.current;
        if (r3) {
          r2 = r2[92];
          r3 = r2.current;
          r2 = r1[0];
          if (!(!(r3 === r2))) {
            r1 = r1[6];
            r0 = void 0;
            r0 = Reflect.apply(r1, r0, []);
          }
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F39252
  function make39252(env) {
    return H.capture(function fn39252(arg1) {
      const value = env[87];
      const get_current = value.current;
      const get_has = get_current.has;
      return Reflect.apply(get_has, get_current, [arg1]);
    }, env);
  }

  // F39253
  function make39253(env) {
    return H.capture(function fn39253() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = env;
      r3 = r2[7];
      r0 = null;
      r1 = r3 == r0;
      r0 = void 0;
      r2 = void 0;
      if (!(r1)) {
        r2 = Reflect.apply(r3, r0, []);
      }
      return r2;
    }, env);
  }

  // F39254
  function make39254(env) {
    return H.capture(function fn39254() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = env.p;
      r3 = r2[62];
      r0 = null;
      r3.current = r0;
      r0 = r1[1];
      if (!(r0)) {
        r3 = r2[54];
        r3 = r3.current;
        if (r3) {
          r2 = r2[92];
          r3 = r2.current;
          r2 = r1[0];
          if (!(!(r3 === r2))) {
            r1 = r1[6];
            r0 = void 0;
            r0 = Reflect.apply(r1, r0, []);
          }
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F39255
  function make39255(env) {
    return H.capture(function fn39255(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r5 = arg1;
      r3 = globalThis;
      r4 = H.globalValue("Number");
      r1 = null;
      r2 = r5 == r1;
      r1 = void 0;
      r3 = void 0;
      if (!(r2)) {
        r3 = r5.size;
      }
      r3 = Reflect.apply(r4, r1, [r3]);
      if (!(r3)) {
        r3 = 0;
      }
      return r3;
    }, env);
  }

  return make2514(void 0);
};
