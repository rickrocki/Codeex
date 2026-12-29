// Metro 2643 · TurnModelTrail
module.exports = function(H) {
  // F2644
  function make2644(env) {
    return H.capture(function module2643(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make17771(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.TurnModelTrail = make17770(scope);
      exports.default = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[2] = imported3;
      const value6 = dependencies[0];
      const imported4 = metroRequire(value6);
      const get_default2 = imported4.default;
      const value7 = dependencies[3];
      const imported5 = metroRequire(value7);
      const value8 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[3] = value8;
      const value9 = dependencies[4];
      const imported6 = metroRequire(value9);
      scope[4] = imported6;
      const get_default3 = value4.default;
      const get_memo = get_default3.memo;
      const fn_TurnModelNote = make17772(scope);
      const value10 = Reflect.apply(get_memo, get_default3, [fn_TurnModelNote]);
      exports.default = value10;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value11 = {note: null, trail: null, detail: null};
      const value12 = {fontSize: 12, lineHeight: 22, flexShrink: 1};
      value11.note = value12;
      const value13 = {paddingLeft: 22, paddingRight: 6, paddingBottom: 6, gap: 4};
      value11.trail = value13;
      const value14 = {fontSize: 12, lineHeight: 18};
      value11.detail = value14;
      const value15 = Reflect.apply(get_create, get_StyleSheet, [value11]);
      scope[6] = value15;
      return void 0;
    }, env);
  }

  // F17770 · TurnModelTrail
  function make17770(env) {
    return H.capture(function TurnModelTrail(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r25 = H.scope(env);
            r8 = arg1;
            r5 = r6[0];
            r4 = r6[1];
            r7 = r4[5];
            r2 = void 0;
            r7 = Reflect.apply(r5, r2, [r7]);
            r7 = r7.c;
            r0 = 12;
            r7 = Reflect.apply(r7, r2, [r0]);
            r15 = r8.modelTrail;
            r16 = r8.modelGroups;
            r25[0] = r16;
            r8 = r4[6];
            r8 = Reflect.apply(r5, r2, [r8]);
            r8 = r8.useTheme;
            r8 = Reflect.apply(r8, r2, []);
            r17 = r8.colors;
            r4 = r4[7];
            r4 = Reflect.apply(r5, r2, [r4]);
            r4 = r4.useT;
            r14 = Reflect.apply(r4, r2, []);
            r4 = r7[0];
            if (!(r4 === r17)) { block = 151; continue; }
            r4 = r7[1];
            if (!(r4 === r16)) { block = 151; continue; }
            r4 = r7[2];
            if (!(r4 === r15)) { block = 151; continue; }
            r4 = r7[3];
            if (!(r4 === r14)) { block = 151; continue; }
            r10 = r7[4];
            r9 = r7[5];
            r8 = r7[6];
            r4 = r7[7];
            block = 461; continue;
          case 151:
            r5 = globalThis;
            r12 = H.globalValue("Symbol");
            r11 = r12.for;
            r5 = "react.early_return_sentinel";
            r21 = Reflect.apply(r11, r12, [r5]);
            r20 = null;
            r12 = r15;
            if (!(r12 == r20)) { block = 188; continue; }
            r12 = [];
          case 188:
            r11 = r12.filter;
            r5 = r6[5];
            r28 = Reflect.apply(r11, r12, [r5]);
            r5 = r28.length;
            r0 = 2;
            r3 = r5 < r0;
            r13 = null;
            r12 = void 0;
            r11 = void 0;
            r5 = void 0;
            if (r3) { block = 397; continue; }
            r18 = r6[2];
            r18 = r18.View;
            r26 = r6[6];
            r19 = r26.trail;
            r22 = r28.length;
            r1 = 1;
            r3 = r22 > r1;
            r20 = null;
            if (!r3) { block = 385; continue; }
            r22 = r6[4];
            r24 = r22.jsx;
            r22 = r6[3];
            r23 = r22.default;
            r22 = {selectable: true, style: null, children: null};
            r27 = r26.detail;
            r26 = [];
            r26[0] = r27;
            r27 = {color: null};
            r29 = r17.textMuted;
            r27.color = r29;
            r26[1] = r27;
            r22.style = r26;
            r26 = {models: null};
            r27 = r28.map;
            r25 = make28210(r25);
            r28 = Reflect.apply(r27, r28, [r25]);
            r27 = r28.join;
            r25 = " → ";
            r25 = Reflect.apply(r27, r28, [r25]);
            r26.models = r25;
            r25 = "chat.turnModel.trail";
            r25 = Reflect.apply(r14, r2, [r25, r26]);
            r22.children = r25;
            r20 = Reflect.apply(r24, r2, [r23, r22]);
          case 385:
            r12 = r20;
            r13 = r21;
            r11 = r19;
            r5 = r18;
          case 397:
            r1 = 0;
            r7[r1] = r17;
            r1 = 1;
            r7[r1] = r16;
            r7[r0] = r15;
            r0 = 3;
            r7[r0] = r14;
            r0 = 4;
            r7[r0] = r5;
            r0 = 5;
            r7[r0] = r11;
            r0 = 6;
            r7[r0] = r12;
            r0 = 7;
            r7[r0] = r13;
            r4 = r13;
            r8 = r12;
            r9 = r11;
            r10 = r5;
          case 461:
            r5 = globalThis;
            r12 = H.globalValue("Symbol");
            r11 = r12.for;
            r5 = "react.early_return_sentinel";
            r5 = Reflect.apply(r11, r12, [r5]);
            if (!(r4 === r5)) { block = 581; continue; }
            r5 = r7[8];
            if (!(r5 === r10)) { block = 519; continue; }
            r5 = r7[9];
            if (!(r5 === r9)) { block = 519; continue; }
            r5 = r7[10];
            if (!(r5 === r8)) { block = 519; continue; }
            r5 = r7[11];
            block = 579; continue;
          case 519:
            r6 = r6[4];
            r11 = r6.jsx;
            r6 = {style: null, children: null};
            r6.style = r9;
            r6.children = r8;
            r6 = Reflect.apply(r11, r2, [r10, r6]);
            r0 = 8;
            r7[r0] = r10;
            r0 = 9;
            r7[r0] = r9;
            r0 = 10;
            r7[r0] = r8;
            r0 = 11;
            r7[r0] = r6;
            r5 = r6;
          case 579:
            return r5;
          case 581:
            return r4;
        }
      }
    }, env);
  }

  // F17771 · _temp
  function make17771(env) {
    return H.capture(function _temp(arg1) {
      var r0, r1;
      r1 = arg1;
      r0 = r1.provider;
      if (r0) {
        r0 = r1.model;
      }
      return r0;
    }, env);
  }

  // F17772 · TurnModelNote
  function make17772(env) {
    return H.capture(function TurnModelNote(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r3 = arg1;
            r7 = r5[0];
            r4 = r5[1];
            r6 = r4[5];
            r1 = void 0;
            r6 = Reflect.apply(r7, r1, [r6]);
            r6 = r6.c;
            r0 = 17;
            r6 = Reflect.apply(r6, r1, [r0]);
            r18 = r3.actualModel;
            r17 = r3.currentModel;
            r16 = r3.modelGroups;
            r3 = r4[6];
            r3 = Reflect.apply(r7, r1, [r3]);
            r3 = r3.useTheme;
            r3 = Reflect.apply(r3, r1, []);
            r12 = r3.colors;
            r3 = r4[7];
            r3 = Reflect.apply(r7, r1, [r3]);
            r3 = r3.useT;
            r15 = Reflect.apply(r3, r1, []);
            r3 = r6[0];
            if (!(r3 === r18)) { block = 154; continue; }
            r3 = r6[1];
            if (!(r3 === r17)) { block = 154; continue; }
            r3 = r6[2];
            if (!(r3 === r16)) { block = 154; continue; }
            r3 = r6[3];
            if (!(r3 === r15)) { block = 154; continue; }
            r11 = r6[4];
            r10 = r6[5];
            r9 = r6[6];
            r8 = r6[7];
            r3 = r6[8];
            block = 323; continue;
          case 154:
            r13 = globalThis;
            r19 = H.globalValue("Symbol");
            r14 = r19.for;
            r13 = "react.early_return_sentinel";
            r21 = Reflect.apply(r14, r19, [r13]);
            r4 = r4[8];
            r4 = Reflect.apply(r7, r1, [r4]);
            r4 = r4.turnModelNote;
            r7 = Reflect.apply(r4, r1, [r18, r17, r16]);
            r14 = null;
            r13 = void 0;
            r2 = void 0;
            r4 = void 0;
            if (!r7) { block = 246; continue; }
            r19 = r5[3];
            r4 = r19.default;
            r22 = {model: null};
            r22.model = r7;
            r20 = "chat.turnModel.actual";
            r13 = Reflect.apply(r15, r1, [r20, r22]);
            r2 = 1;
            r14 = r21;
          case 246:
            r0 = 0;
            r6[r0] = r18;
            r0 = 1;
            r6[r0] = r17;
            r0 = 2;
            r6[r0] = r16;
            r0 = 3;
            r6[r0] = r15;
            r0 = 4;
            r6[r0] = r4;
            r0 = 5;
            r6[r0] = r7;
            r0 = 6;
            r6[r0] = r2;
            r0 = 7;
            r6[r0] = r13;
            r0 = 8;
            r6[r0] = r14;
            r3 = r14;
            r8 = r13;
            r9 = r2;
            r11 = r4;
            r10 = r7;
          case 323:
            r4 = globalThis;
            r13 = H.globalValue("Symbol");
            r7 = r13.for;
            r4 = "react.early_return_sentinel";
            r4 = Reflect.apply(r7, r13, [r4]);
            if (!(r3 === r4)) { block = 566; continue; }
            r7 = r6[9];
            r4 = r12.textMuted;
            if (!(r7 === r4)) { block = 373; continue; }
            r7 = r6[10];
            block = 432; continue;
          case 373:
            r4 = r5[6];
            r13 = r4.note;
            r4 = [];
            r4[0] = r13;
            r13 = {color: null};
            r14 = r12.textMuted;
            r13.color = r14;
            r4[1] = r13;
            r12 = r12.textMuted;
            r0 = 9;
            r6[r0] = r12;
            r0 = 10;
            r6[r0] = r4;
            r7 = r4;
          case 432:
            r4 = r6[11];
            if (!(r4 === r11)) { block = 478; continue; }
            r4 = r6[12];
            if (!(r4 === r10)) { block = 478; continue; }
            r4 = r6[13];
            if (!(r4 === r9)) { block = 478; continue; }
            r4 = r6[14];
            if (!(r4 === r8)) { block = 478; continue; }
            r4 = r6[15];
            if (!(r4 === r7)) { block = 478; continue; }
            r4 = r6[16];
            block = 564; continue;
          case 478:
            r5 = r5[4];
            r12 = r5.jsx;
            r5 = {numberOfLines: null, accessibilityLabel: null, style: null, children: null};
            r5.numberOfLines = r9;
            r5.accessibilityLabel = r8;
            r5.style = r7;
            r5.children = r10;
            r5 = Reflect.apply(r12, r1, [r11, r5]);
            r0 = 11;
            r6[r0] = r11;
            r0 = 12;
            r6[r0] = r10;
            r0 = 13;
            r6[r0] = r9;
            r0 = 14;
            r6[r0] = r8;
            r0 = 15;
            r6[r0] = r7;
            r0 = 16;
            r6[r0] = r5;
            r4 = r5;
          case 564:
            return r4;
          case 566:
            return r3;
        }
      }
    }, env);
  }

  // F28210
  function make28210(env) {
    return H.capture(function fn28210(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[8];
      const value4 = value(value3);
      const get_turnModelLabel = value4.turnModelLabel;
      const value5 = env[0];
      return get_turnModelLabel(arg1, value5);
    }, env);
  }

  return make2644(void 0);
};
