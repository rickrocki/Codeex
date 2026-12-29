// Metro 2915 · useChatModelChrome
module.exports = function(H) {
  // F2916
  function make2916(env) {
    return H.capture(function module2915(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useChatModelChrome = make18765(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F18765 · useChatModelChrome
  function make18765(env) {
    return H.capture(function useChatModelChrome(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r8 = arg1;
            r19 = r5[0];
            r6 = r5[1];
            r7 = r6[1];
            r1 = void 0;
            r7 = Reflect.apply(r19, r1, [r7]);
            r7 = r7.c;
            r0 = 27;
            r7 = Reflect.apply(r7, r1, [r0]);
            r13 = r8.api;
            r12 = r8.sessionId;
            r11 = r8.readonlyNotice;
            r20 = r8.subagentParentId;
            r8 = r8.pageKey;
            r9 = "";
            if (r8 === r1) { block = 77; continue; }
            r9 = r8;
          case 77:
            r8 = r6[2];
            r8 = Reflect.apply(r19, r1, [r8]);
            r8 = r8.useTheme;
            r8 = Reflect.apply(r8, r1, []);
            r14 = r8.colors;
            r5 = r5[2];
            r5 = r5.useState;
            r3 = null;
            r10 = Reflect.apply(r5, r1, [r3]);
            r5 = r10;
            r8 = H.begin(r5);
            r10 = r5;
            step = H.next(r8); if (step) { r15 = step.value; } else { r8 = r15 = void 0; };
            r10 = r8;
            r2 = r10 === r1;
            r10 = void 0;
            if (r2) { block = 144; continue; }
            r10 = r15;
          case 144:
            r15 = void 0;
            if (r2) { block = 174; continue; }
            step = H.next(r8); if (step) { r5 = step.value; } else { r8 = r5 = void 0; };
            r16 = r8;
            r4 = r16 === r1;
            r15 = void 0;
            r2 = r4;
            if (r4) { block = 174; continue; }
            r15 = r5;
            r2 = r4;
          case 174:
            r5 = H.scope(null);
            r5[0] = r15;
            if (r2) { block = 190; continue; }
            H.close(r8, false);
          case 190:
            r8 = r6[3];
            r8 = Reflect.apply(r19, r1, [r8]);
            r8 = r8.useModelSelection;
            r31 = void 0;
            r30 = r13;
            r29 = r12;
            r28 = r11;
            r27 = r9;
            r8 = Reflect.apply(r8, r31, [r30, r29, r28, r27]);
            r12 = r8.openModelPicker;
            r5[1] = r12;
            r9 = r7[0];
            if (!(r9 === r12)) { block = 247; continue; }
            r9 = r7[1];
            block = 268; continue;
          case 247:
            r11 = make29623(r5);
            r0 = 0;
            r7[r0] = r12;
            r0 = 1;
            r7[r0] = r11;
            r9 = r11;
          case 268:
            r21 = r8.modelGroups;
            r11 = r8.modelLabel;
            r16 = r8.effortLabel;
            r18 = r8.effectiveEffort;
            r5[2] = r18;
            r17 = r8.effortChoices;
            r15 = r8.currentReasoning;
            r22 = r8.currentProviderId;
            r5[3] = r22;
            r23 = r8.currentModelId;
            r5[4] = r23;
            r12 = r7[2];
            if (!(r12 === r23)) { block = 358; continue; }
            r12 = r7[3];
            if (!(r12 === r22)) { block = 358; continue; }
            r12 = r7[4];
            if (!(r12 === r21)) { block = 358; continue; }
            r13 = r7[5];
            block = 434; continue;
          case 358:
            r24 = r21.find;
            r12 = make29624(r5);
            r24 = Reflect.apply(r24, r21, [r12]);
            r2 = r24 == r3;
            r12 = void 0;
            if (r2) { block = 403; continue; }
            r26 = r24.models;
            r25 = r26.find;
            r24 = make29625(r5);
            r12 = Reflect.apply(r25, r26, [r24]);
          case 403:
            r0 = 2;
            r7[r0] = r23;
            r0 = 3;
            r7[r0] = r22;
            r0 = 4;
            r7[r0] = r21;
            r0 = 5;
            r7[r0] = r12;
            r13 = r12;
          case 434:
            r21 = r13;
            if (!(r21 == r3)) { block = 444; continue; }
            r21 = r11;
          case 444:
            r11 = r7[6];
            if (!(r11 === r21)) { block = 458; continue; }
            r12 = r7[7];
            block = 495; continue;
          case 458:
            r11 = r6[4];
            r11 = Reflect.apply(r19, r1, [r11]);
            r11 = r11.modelReleaseBadge;
            r11 = Reflect.apply(r11, r1, [r21]);
            r0 = 6;
            r7[r0] = r21;
            r0 = 7;
            r7[r0] = r11;
            r12 = r11;
          case 495:
            r2 = r13 == r3;
            r11 = void 0;
            if (r2) { block = 524; continue; }
            r13 = r13.badge;
            r2 = r13 == r3;
            r11 = void 0;
            if (r2) { block = 524; continue; }
            r11 = r13.tone;
          case 524:
            r13 = void 0;
            if (r20) { block = 915; continue; }
            r13 = void 0;
            if (r15 === r13) { block = 915; continue; }
            r15 = r7[8];
            if (!(r15 === r18)) { block = 563; continue; }
            r15 = r7[9];
            if (!(r15 === r17)) { block = 563; continue; }
            r20 = r7[10];
            block = 634; continue;
          case 563:
            r15 = r7[11];
            if (!(r15 === r18)) { block = 577; continue; }
            r15 = r7[12];
            block = 599; continue;
          case 577:
            r5 = make29626(r5);
            r0 = 11;
            r7[r0] = r18;
            r0 = 12;
            r7[r0] = r5;
            r15 = r5;
          case 599:
            r5 = r17.findIndex;
            r5 = Reflect.apply(r5, r17, [r15]);
            r0 = 8;
            r7[r0] = r18;
            r0 = 9;
            r7[r0] = r17;
            r0 = 10;
            r7[r0] = r5;
            r20 = r5;
          case 634:
            r5 = globalThis;
            r15 = H.globalValue("Math");
            r5 = r15.max;
            r0 = 0;
            r15 = Reflect.apply(r5, r15, [r0, r20]);
            r5 = r7[13];
            if (!(r5 === r18)) { block = 729; continue; }
            r20 = r7[14];
            r5 = r17.length;
            if (!(r20 === r5)) { block = 729; continue; }
            r5 = r7[15];
            if (!(r5 === r16)) { block = 729; continue; }
            r5 = r7[16];
            if (!(r5 === r15)) { block = 729; continue; }
            r20 = r7[17];
            r5 = r14.reasoningEffortLow;
            if (!(r20 === r5)) { block = 729; continue; }
            r20 = r7[18];
            r5 = r14.reasoningEffortTextMax;
            if (!(r20 === r5)) { block = 729; continue; }
            r5 = r7[19];
            block = 906; continue;
          case 729:
            r20 = r6[5];
            r20 = Reflect.apply(r19, r1, [r20]);
            r21 = r20.isOffEffort;
            r20 = {effort: null, label: null};
            r20.effort = r18;
            r20.label = r16;
            r21 = Reflect.apply(r21, r1, [r20]);
            r20 = r6[5];
            r20 = Reflect.apply(r19, r1, [r20]);
            r20 = r20.effortTextColor;
            r6 = r6[5];
            r6 = Reflect.apply(r19, r1, [r6]);
            r19 = r6.effortPctFromIndex;
            r6 = r17.length;
            r19 = Reflect.apply(r19, r1, [r15, r6]);
            r6 = {low: null, textMax: null};
            r22 = r14.reasoningEffortLow;
            r6.low = r22;
            r22 = r14.reasoningEffortTextMax;
            r6.textMax = r22;
            r6 = Reflect.apply(r20, r1, [r19, r21, r6]);
            r0 = 13;
            r7[r0] = r18;
            r17 = r17.length;
            r0 = 14;
            r7[r0] = r17;
            r0 = 15;
            r7[r0] = r16;
            r0 = 16;
            r7[r0] = r15;
            r15 = r14.reasoningEffortLow;
            r0 = 17;
            r7[r0] = r15;
            r14 = r14.reasoningEffortTextMax;
            r0 = 18;
            r7[r0] = r14;
            r0 = 19;
            r7[r0] = r6;
            r5 = r6;
          case 906:
            if (!(r5 == r3)) { block = 912; continue; }
            r5 = void 0;
          case 912:
            r13 = r5;
          case 915:
            r5 = r7[20];
            if (!(r5 === r13)) { block = 969; continue; }
            r5 = r7[21];
            if (!(r5 === r12)) { block = 969; continue; }
            r5 = r7[22];
            if (!(r5 === r11)) { block = 969; continue; }
            r5 = r7[23];
            if (!(r5 === r10)) { block = 969; continue; }
            r5 = r7[24];
            if (!(r5 === r9)) { block = 969; continue; }
            r5 = r7[25];
            if (!(r5 === r8)) { block = 969; continue; }
            r5 = r7[26];
            block = 1063; continue;
          case 969:
            r6 = {};
            r30 = r6;
            r29 = r8;
            r14 = H.spread(r30, r29);
            H.own(r6, "modelPickerAnchor", r10);
            H.own(r6, "openModelPicker", r9);
            H.own(r6, "liveModelBadge", r12);
            H.own(r6, "liveModelBadgeTone", r11);
            H.own(r6, "chipEffortColor", r13);
            r0 = 20;
            r7[r0] = r13;
            r0 = 21;
            r7[r0] = r12;
            r0 = 22;
            r7[r0] = r11;
            r0 = 23;
            r7[r0] = r10;
            r0 = 24;
            r7[r0] = r9;
            r0 = 25;
            r7[r0] = r8;
            r0 = 26;
            r7[r0] = r6;
            r5 = r6;
          case 1063:
            return r5;
        }
      }
    }, env);
  }

  // F29623 · t2
  function make29623(env) {
    return H.capture(function t2(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = arg1;
      r2 = r1[0];
      r0 = null;
      if (!(!(r3 == r0))) {
        r3 = null;
      }
      r0 = void 0;
      r2 = Reflect.apply(r2, r0, [r3]);
      r1 = r1[1];
      r1 = Reflect.apply(r1, r0, []);
      return r0;
    }, env);
  }

  // F29624
  function make29624(env) {
    return H.capture(function fn29624(arg1) {
      const get_id = arg1.id;
      const value = env[3];
      return get_id === value;
    }, env);
  }

  // F29625
  function make29625(env) {
    return H.capture(function fn29625(arg1) {
      const get_id = arg1.id;
      const value = env[4];
      return get_id === value;
    }, env);
  }

  // F29626 · _t2
  function make29626(env) {
    return H.capture(function _t2(arg1) {
      const get_effort = arg1.effort;
      const value = env[2];
      return get_effort === value;
    }, env);
  }

  return make2916(void 0);
};
