// Metro 2619 · UsageDetailsPopover
module.exports = function(H) {
  // F2620
  function make2620(env) {
    return H.capture(function module2619(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[6] = make17654(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make17653(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      Reflect.apply(get_default, imported, [imported2]);
      const value4 = dependencies[2];
      const imported3 = metroRequire(value4);
      scope[2] = imported3;
      const value5 = dependencies[0];
      const imported4 = metroRequire(value5);
      const get_default2 = imported4.default;
      const value6 = dependencies[3];
      const imported5 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[3] = value7;
      const value8 = dependencies[0];
      const imported6 = metroRequire(value8);
      const get_default3 = imported6.default;
      const value9 = dependencies[4];
      const imported7 = metroRequire(value9);
      const value10 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[4] = value10;
      const value11 = dependencies[5];
      const imported8 = metroRequire(value11);
      scope[5] = imported8;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value12 = {body: null, row: null, label: null, value: null};
      const value13 = {paddingHorizontal: 4, paddingBottom: 4};
      value12.body = value13;
      const value14 = {minHeight: 34, flexDirection: "row", alignItems: "center", gap: 12, paddingHorizontal: 8, paddingVertical: 7};
      value12.row = value14;
      const value15 = {flexShrink: 1, minWidth: 0, fontSize: 12, lineHeight: 18};
      value12.label = value15;
      const value16 = {flex: 1, minWidth: 0, fontSize: 12, lineHeight: 18, textAlign: "right", fontVariant: null};
      const value17 = ["tabular-nums"];
      value16.fontVariant = value17;
      value12.value = value16;
      const value18 = Reflect.apply(get_create, get_StyleSheet, [value12]);
      scope[7] = value18;
      return void 0;
    }, env);
  }

  // F17653 · UsageDetailsPopover
  function make17653(env) {
    return H.capture(function UsageDetailsPopover(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r16 = H.scope(env);
            r4 = arg1;
            r29 = r5[0];
            r26 = r5[1];
            r6 = r26[6];
            r1 = void 0;
            r6 = Reflect.apply(r29, r1, [r6]);
            r6 = r6.c;
            r0 = 27;
            r6 = Reflect.apply(r6, r1, [r0]);
            r7 = r4.visible;
            r11 = r4.anchor;
            r18 = r4.stats;
            r14 = r4.usage;
            r10 = r4.onClose;
            r4 = r26[7];
            r4 = Reflect.apply(r29, r1, [r4]);
            r4 = r4.useTheme;
            r4 = Reflect.apply(r4, r1, []);
            r13 = r4.colors;
            r16[0] = r13;
            r4 = r26[8];
            r4 = Reflect.apply(r29, r1, [r4]);
            r4 = r4.useT;
            r8 = Reflect.apply(r4, r1, []);
            r2 = null;
            r12 = r14;
            if (!(r12 == r2)) { block = 142; continue; }
            r3 = r18 == r2;
            r4 = void 0;
            if (r3) { block = 139; continue; }
            r4 = r18.tokenUsage;
          case 139:
            r12 = r4;
          case 142:
            if (r12) { block = 147; continue; }
            return r2;
          case 147:
            r9 = r12.uncachedInputTokens;
            r22 = r12.cacheReadTokens;
            r21 = r12.cacheWriteTokens;
            r17 = r12.outputTokens;
            r4 = r26[9];
            r4 = Reflect.apply(r29, r1, [r4]);
            r4 = r4.billedInputTokens;
            r4 = Reflect.apply(r4, r1, [r12]);
            r15 = r4 + r17;
            r4 = r6[0];
            if (!(r4 === r12)) { block = 209; continue; }
            r20 = r6[1];
            block = 245; continue;
          case 209:
            r4 = r26[9];
            r4 = Reflect.apply(r29, r1, [r4]);
            r4 = r4.cacheHitPercent;
            r4 = Reflect.apply(r4, r1, [r12]);
            r0 = 0;
            r6[r0] = r12;
            r0 = 1;
            r6[r0] = r4;
            r20 = r4;
          case 245:
            r3 = r18 == r2;
            r12 = void 0;
            if (r3) { block = 260; continue; }
            r12 = r18.modelSelection;
          case 260:
            r4 = r6[2];
            if (!(r4 === r12)) { block = 274; continue; }
            r19 = r6[3];
            block = 311; continue;
          case 274:
            r4 = r26[10];
            r4 = Reflect.apply(r29, r1, [r4]);
            r4 = r4.sessionModelSelection;
            r4 = Reflect.apply(r4, r1, [r12]);
            r0 = 2;
            r6[r0] = r12;
            r0 = 3;
            r6[r0] = r4;
            r19 = r4;
          case 311:
            r4 = r6[4];
            if (!(r4 === r22)) { block = 415; continue; }
            r4 = r6[5];
            if (!(r4 === r21)) { block = 415; continue; }
            r4 = r6[6];
            if (!(r4 === r20)) { block = 415; continue; }
            r4 = r6[7];
            if (!(r4 === r14)) { block = 415; continue; }
            r4 = r6[8];
            if (!(r4 === r19)) { block = 415; continue; }
            r4 = r6[9];
            if (!(r4 === r17)) { block = 415; continue; }
            r12 = r6[10];
            r3 = r18 == r2;
            r4 = void 0;
            if (r3) { block = 378; continue; }
            r4 = r18.contextPressure;
          case 378:
            if (!(r12 === r4)) { block = 415; continue; }
            r4 = r6[11];
            if (!(r4 === r8)) { block = 415; continue; }
            r4 = r6[12];
            if (!(r4 === r15)) { block = 415; continue; }
            r4 = r6[13];
            if (!(r4 === r9)) { block = 415; continue; }
            r12 = r6[14];
            block = 1740; continue;
          case 415:
            r4 = r26[11];
            r4 = Reflect.apply(r29, r1, [r4]);
            r23 = r4.contextOccupancy;
            r3 = r18 == r2;
            r4 = void 0;
            if (r3) { block = 445; continue; }
            r4 = r18.contextPressure;
          case 445:
            r31 = Reflect.apply(r23, r1, [r4]);
            r23 = {key: "total", label: null, value: null, strong: true};
            r4 = "stats.kpi.billed";
            r4 = Reflect.apply(r8, r1, [r4]);
            r23.label = r4;
            r4 = r26[12];
            r4 = Reflect.apply(r29, r1, [r4]);
            r4 = r4.formatTokens;
            r24 = Reflect.apply(r4, r1, [r15]);
            r25 = globalThis;
            r4 = H.globalValue("HermesInternal");
            r4 = r4.concat;
            r28 = " tok";
            r27 = "";
            r4 = Reflect.apply(r4, r27, [r24, r28]);
            r23.value = r4;
            if (r14) { block = 1205; continue; }
            r24 = [];
            r24[0] = r23;
            r3 = r19 == r2;
            r30 = void 0;
            if (r3) { block = 554; continue; }
            r30 = r19.provider;
          case 554:
            r4 = null;
            if (!r30) { block = 594; continue; }
            r30 = {key: "provider", label: null, value: null};
            r32 = "host.providers";
            r32 = Reflect.apply(r8, r1, [r32]);
            r30.label = r32;
            r32 = r19.provider;
            r30.value = r32;
            r4 = r30;
          case 594:
            r24[1] = r4;
            r3 = r19 == r2;
            r30 = void 0;
            if (r3) { block = 612; continue; }
            r30 = r19.model;
          case 612:
            r4 = null;
            if (!r30) { block = 652; continue; }
            r30 = {key: "model", label: null, value: null};
            r32 = "models.picker.model";
            r32 = Reflect.apply(r8, r1, [r32]);
            r30.label = r32;
            r32 = r19.model;
            r30.value = r32;
            r4 = r30;
          case 652:
            r24[2] = r4;
            r4 = {key: "input", label: null, value: null};
            r32 = "stats.models.input";
            r30 = {tokens: ""};
            r32 = Reflect.apply(r8, r1, [r32, r30]);
            r30 = r32.trim;
            r30 = Reflect.apply(r30, r32, []);
            r4.label = r30;
            r30 = r26[12];
            r30 = Reflect.apply(r29, r1, [r30]);
            r30 = r30.formatTokens;
            r32 = Reflect.apply(r30, r1, [r9]);
            r30 = H.globalValue("HermesInternal");
            r30 = r30.concat;
            r30 = Reflect.apply(r30, r27, [r32, r28]);
            r4.value = r30;
            r24[3] = r4;
            r4 = {key: "cacheRead", label: null, value: null};
            r32 = "stats.models.cache";
            r30 = {tokens: ""};
            r32 = Reflect.apply(r8, r1, [r32, r30]);
            r30 = r32.trim;
            r30 = Reflect.apply(r30, r32, []);
            r4.label = r30;
            r30 = r26[12];
            r30 = Reflect.apply(r29, r1, [r30]);
            r30 = r30.formatTokens;
            r32 = Reflect.apply(r30, r1, [r22]);
            r30 = H.globalValue("HermesInternal");
            r30 = r30.concat;
            r30 = Reflect.apply(r30, r27, [r32, r28]);
            r4.value = r30;
            r24[4] = r4;
            r4 = {key: "cacheWrite", label: null, value: null};
            r32 = "stats.models.cacheWrite";
            r30 = {tokens: ""};
            r32 = Reflect.apply(r8, r1, [r32, r30]);
            r30 = r32.trim;
            r30 = Reflect.apply(r30, r32, []);
            r4.label = r30;
            r30 = r26[12];
            r30 = Reflect.apply(r29, r1, [r30]);
            r30 = r30.formatTokens;
            r32 = Reflect.apply(r30, r1, [r21]);
            r30 = H.globalValue("HermesInternal");
            r30 = r30.concat;
            r30 = Reflect.apply(r30, r27, [r32, r28]);
            r4.value = r30;
            r24[5] = r4;
            r4 = {key: "output", label: null, value: null};
            r32 = "stats.models.output";
            r30 = {tokens: ""};
            r32 = Reflect.apply(r8, r1, [r32, r30]);
            r30 = r32.trim;
            r30 = Reflect.apply(r30, r32, []);
            r4.label = r30;
            r30 = r26[12];
            r30 = Reflect.apply(r29, r1, [r30]);
            r30 = r30.formatTokens;
            r32 = Reflect.apply(r30, r1, [r17]);
            r30 = H.globalValue("HermesInternal");
            r30 = r30.concat;
            r30 = Reflect.apply(r30, r27, [r32, r28]);
            r4.value = r30;
            r24[6] = r4;
            r4 = null;
            if (r20 === r2) { block = 1067; continue; }
            r30 = {key: "hit", label: null, value: null};
            r32 = "stats.kpi.hit";
            r32 = Reflect.apply(r8, r1, [r32]);
            r30.label = r32;
            r32 = H.globalValue("HermesInternal");
            r33 = r32.concat;
            r32 = "%";
            r32 = Reflect.apply(r33, r27, [r20, r32]);
            r30.value = r32;
            r4 = r30;
          case 1067:
            r24[7] = r4;
            r4 = null;
            if (!r31) { block = 1196; continue; }
            r30 = {key: "context", label: null, value: null};
            r32 = "stats.composition.title";
            r32 = Reflect.apply(r8, r1, [r32]);
            r30.label = r32;
            r32 = {percent: null, used: null, window: null};
            r33 = r31.percent;
            r32.percent = r33;
            r33 = r26[12];
            r33 = Reflect.apply(r29, r1, [r33]);
            r34 = r33.formatTokens;
            r33 = r31.usedTokens;
            r33 = Reflect.apply(r34, r1, [r33]);
            r32.used = r33;
            r33 = r26[12];
            r33 = Reflect.apply(r29, r1, [r33]);
            r33 = r33.formatTokens;
            r31 = r31.contextWindow;
            r31 = Reflect.apply(r33, r1, [r31]);
            r32.window = r31;
            r31 = "chat.stats.context";
            r31 = Reflect.apply(r8, r1, [r31, r32]);
            r30.value = r31;
            r4 = r30;
          case 1196:
            r24[8] = r4;
            block = 1631; continue;
          case 1205:
            r4 = [];
            r4[0] = r23;
            r23 = null;
            if (r20 === r23) { block = 1272; continue; }
            r30 = {key: "hit", label: null, value: null};
            r31 = "stats.kpi.hit";
            r31 = Reflect.apply(r8, r1, [r31]);
            r30.label = r31;
            r31 = H.globalValue("HermesInternal");
            r32 = r31.concat;
            r31 = "%";
            r31 = Reflect.apply(r32, r27, [r20, r31]);
            r30.value = r31;
            r23 = r30;
          case 1272:
            r4[1] = r23;
            r23 = {key: "input", label: null, value: null};
            r31 = "stats.models.input";
            r30 = {tokens: ""};
            r31 = Reflect.apply(r8, r1, [r31, r30]);
            r30 = r31.trim;
            r30 = Reflect.apply(r30, r31, []);
            r23.label = r30;
            r30 = r26[12];
            r30 = Reflect.apply(r29, r1, [r30]);
            r30 = r30.formatTokens;
            r31 = Reflect.apply(r30, r1, [r9]);
            r30 = H.globalValue("HermesInternal");
            r30 = r30.concat;
            r30 = Reflect.apply(r30, r27, [r31, r28]);
            r23.value = r30;
            r4[2] = r23;
            r23 = {key: "cacheRead", label: null, value: null};
            r31 = "stats.models.cache";
            r30 = {tokens: ""};
            r31 = Reflect.apply(r8, r1, [r31, r30]);
            r30 = r31.trim;
            r30 = Reflect.apply(r30, r31, []);
            r23.label = r30;
            r30 = r26[12];
            r30 = Reflect.apply(r29, r1, [r30]);
            r30 = r30.formatTokens;
            r31 = Reflect.apply(r30, r1, [r22]);
            r30 = H.globalValue("HermesInternal");
            r30 = r30.concat;
            r30 = Reflect.apply(r30, r27, [r31, r28]);
            r23.value = r30;
            r4[3] = r23;
            r23 = {key: "cacheWrite", label: null, value: null};
            r31 = "stats.models.cacheWrite";
            r30 = {tokens: ""};
            r31 = Reflect.apply(r8, r1, [r31, r30]);
            r30 = r31.trim;
            r30 = Reflect.apply(r30, r31, []);
            r23.label = r30;
            r30 = r26[12];
            r30 = Reflect.apply(r29, r1, [r30]);
            r30 = r30.formatTokens;
            r31 = Reflect.apply(r30, r1, [r21]);
            r30 = H.globalValue("HermesInternal");
            r30 = r30.concat;
            r30 = Reflect.apply(r30, r27, [r31, r28]);
            r23.value = r30;
            r4[4] = r23;
            r23 = {key: "output", label: null, value: null};
            r31 = "stats.models.output";
            r30 = {tokens: ""};
            r31 = Reflect.apply(r8, r1, [r31, r30]);
            r30 = r31.trim;
            r30 = Reflect.apply(r30, r31, []);
            r23.label = r30;
            r26 = r26[12];
            r26 = Reflect.apply(r29, r1, [r26]);
            r26 = r26.formatTokens;
            r26 = Reflect.apply(r26, r1, [r17]);
            r25 = H.globalValue("HermesInternal");
            r25 = r25.concat;
            r25 = Reflect.apply(r25, r27, [r26, r28]);
            r23.value = r25;
            r4[5] = r23;
            r24 = r4;
          case 1631:
            r23 = r24.filter;
            r4 = r5[6];
            r4 = Reflect.apply(r23, r24, [r4]);
            r0 = 4;
            r6[r0] = r22;
            r0 = 5;
            r6[r0] = r21;
            r0 = 6;
            r6[r0] = r20;
            r0 = 7;
            r6[r0] = r14;
            r0 = 8;
            r6[r0] = r19;
            r0 = 9;
            r6[r0] = r17;
            r2 = r18 == r2;
            r17 = void 0;
            if (r2) { block = 1702; continue; }
            r17 = r18.contextPressure;
          case 1702:
            r0 = 10;
            r6[r0] = r17;
            r0 = 11;
            r6[r0] = r8;
            r0 = 12;
            r6[r0] = r15;
            r0 = 13;
            r6[r0] = r9;
            r0 = 14;
            r6[r0] = r4;
            r12 = r4;
          case 1740:
            r4 = r6[15];
            if (!(r4 === r14)) { block = 1762; continue; }
            r4 = r6[16];
            if (!(r4 === r8)) { block = 1762; continue; }
            r9 = r6[17];
            block = 1809; continue;
          case 1762:
            if (r14) { block = 1776; continue; }
            r4 = "stats.models.title";
            r4 = Reflect.apply(r8, r1, [r4]);
            block = 1785; continue;
          case 1776:
            r15 = "chat.stats.usageDetails";
            r4 = Reflect.apply(r8, r1, [r15]);
          case 1785:
            r0 = 15;
            r6[r0] = r14;
            r0 = 16;
            r6[r0] = r8;
            r0 = 17;
            r6[r0] = r4;
            r9 = r4;
          case 1809:
            r4 = r6[18];
            if (!(r4 === r13)) { block = 1831; continue; }
            r4 = r6[19];
            if (!(r4 === r12)) { block = 1831; continue; }
            r8 = r6[20];
            block = 1917; continue;
          case 1831:
            r4 = r5[5];
            r15 = r4.jsx;
            r4 = r5[2];
            r14 = r4.View;
            r4 = {style: null, children: null};
            r17 = r5[7];
            r17 = r17.body;
            r4.style = r17;
            r17 = r12.map;
            r16 = make28131(r16);
            r16 = Reflect.apply(r17, r12, [r16]);
            r4.children = r16;
            r4 = Reflect.apply(r15, r1, [r14, r4]);
            r0 = 18;
            r6[r0] = r13;
            r0 = 19;
            r6[r0] = r12;
            r0 = 20;
            r6[r0] = r4;
            r8 = r4;
          case 1917:
            r4 = r6[21];
            if (!(r4 === r11)) { block = 1963; continue; }
            r4 = r6[22];
            if (!(r4 === r10)) { block = 1963; continue; }
            r4 = r6[23];
            if (!(r4 === r9)) { block = 1963; continue; }
            r4 = r6[24];
            if (!(r4 === r8)) { block = 1963; continue; }
            r4 = r6[25];
            if (!(r4 === r7)) { block = 1963; continue; }
            r4 = r6[26];
            block = 2062; continue;
          case 1963:
            r12 = r5[5];
            r13 = r12.jsx;
            r5 = r5[3];
            r12 = r5.default;
            r5 = {visible: null, anchor: null, title: null, avoidKeyboard: true, onClose: null, children: null};
            r5.visible = r7;
            r5.anchor = r11;
            r5.title = r9;
            r5.onClose = r10;
            r5.children = r8;
            r5 = Reflect.apply(r13, r1, [r12, r5]);
            r0 = 21;
            r6[r0] = r11;
            r0 = 22;
            r6[r0] = r10;
            r0 = 23;
            r6[r0] = r9;
            r0 = 24;
            r6[r0] = r8;
            r0 = 25;
            r6[r0] = r7;
            r0 = 26;
            r6[r0] = r5;
            r4 = r5;
          case 2062:
            return r4;
        }
      }
    }, env);
  }

  // F17654 · _temp
  function make17654(env) {
    return H.capture(function _temp(arg1) {
      return arg1 !== null;
    }, env);
  }

  // F28131
  function make28131(env) {
    return H.capture(function fn28131(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      r7 = env;
      r6 = env.p;
      r9 = r6[5];
      r5 = r9.jsxs;
      r3 = r6[2];
      r4 = r3.View;
      r10 = r6[7];
      r2 = r10.row;
      r8 = [];
      r8[0] = r2;
      r0 = 0;
      r2 = arg2;
      r11 = r2 > r0;
      if (r11) {
        r2 = {borderTopColor: null, borderTopWidth: null};
        r12 = r7[0];
        r12 = r12.border;
        r2.borderTopColor = r12;
        r3 = r3.StyleSheet;
        r3 = r3.hairlineWidth;
        r2.borderTopWidth = r3;
        r11 = r2;
      }
      r2 = arg1;
      r3 = {style: null, children: null};
      r8[1] = r11;
      r3.style = r8;
      r12 = r9.jsx;
      r8 = r6[4];
      r11 = r8.default;
      r6 = {style: null, numberOfLines: 1, children: null};
      r14 = r10.label;
      r13 = [];
      r13[0] = r14;
      r14 = {color: null};
      r7 = r7[0];
      r15 = r7.textMuted;
      r14.color = r15;
      r13[1] = r14;
      r6.style = r13;
      r13 = r2.label;
      r6.children = r13;
      r1 = void 0;
      r11 = Reflect.apply(r12, r1, [r11, r6]);
      r6 = [];
      r6[0] = r11;
      r9 = r9.jsx;
      r8 = r8.default;
      r11 = r10.value;
      r10 = [];
      r10[0] = r11;
      r11 = r2.strong;
      if (!(r11)) {
        r12 = r7.textSecondary;
      } else {
        r12 = r7.text;
      }
      r7 = {style: null, numberOfLines: 2, children: null};
      r11 = {color: null};
      r11.color = r12;
      r10[1] = r11;
      r7.style = r10;
      r10 = r2.value;
      r7.children = r10;
      r7 = Reflect.apply(r9, r1, [r8, r7]);
      r6[1] = r7;
      r3.children = r6;
      r2 = r2.key;
      r2 = Reflect.apply(r5, r1, [r4, r3, r2]);
      return r2;
    }, env);
  }

  return make2620(void 0);
};
