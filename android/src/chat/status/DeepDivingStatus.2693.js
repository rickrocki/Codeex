// Metro 2693 · DeepDivingStatus
module.exports = function(H) {
  // F2694
  function make2694(env) {
    return H.capture(function module2693(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make17960(scope);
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
      scope[6] = 1000;
      scope[7] = 86400000;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value10 = {root: null, divider: null, row: null, text: null};
      const value11 = {flexDirection: "column", alignSelf: "stretch", minWidth: 0};
      value10.root = value11;
      const value12 = {height: null, marginTop: 8, marginBottom: 10};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value12.height = get_hairlineWidth;
      value10.divider = value12;
      const value13 = {flexDirection: "row", alignItems: "center", gap: 6, minWidth: 0, paddingHorizontal: 2};
      value10.row = value13;
      const value14 = {fontSize: 12, lineHeight: 22};
      value10.text = value14;
      const value15 = Reflect.apply(get_create, get_StyleSheet, [value10]);
      scope[8] = value15;
      return void 0;
    }, env);
  }

  // F17960 · DeepDivingStatus
  function make17960(env) {
    return H.capture(function DeepDivingStatus(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = env;
            r18 = H.scope(env);
            r7 = arg1;
            r5 = r11[0];
            r4 = r11[1];
            r6 = r4[6];
            r1 = void 0;
            r6 = Reflect.apply(r5, r1, [r6]);
            r6 = r6.c;
            r0 = 31;
            r6 = Reflect.apply(r6, r1, [r0]);
            r13 = r7.startAt;
            r18[0] = r13;
            r15 = r7.action;
            r7 = r7.divider;
            r12 = false;
            if (r7 === r1) { block = 71; continue; }
            r12 = r7;
          case 71:
            r7 = r4[7];
            r7 = Reflect.apply(r5, r1, [r7]);
            r7 = r7.useTheme;
            r7 = Reflect.apply(r7, r1, []);
            r10 = r7.colors;
            r7 = r4[8];
            r7 = Reflect.apply(r5, r1, [r7]);
            r7 = r7.useT;
            r9 = Reflect.apply(r7, r1, []);
            r7 = r4[9];
            r7 = Reflect.apply(r5, r1, [r7]);
            r7 = r7.useStreamFrozen;
            r21 = Reflect.apply(r7, r1, []);
            r18[1] = r21;
            r7 = r4[10];
            r7 = Reflect.apply(r5, r1, [r7]);
            r7 = r7.useChatPageLive;
            r20 = Reflect.apply(r7, r1, []);
            r18[2] = r20;
            r7 = r6[0];
            if (!(r7 === r13)) { block = 172; continue; }
            r14 = r6[1];
            block = 193; continue;
          case 172:
            r7 = make28473(r18);
            r0 = 0;
            r6[r0] = r13;
            r0 = 1;
            r6[r0] = r7;
            r14 = r7;
          case 193:
            r7 = r11[2];
            r8 = r7.useState;
            r14 = Reflect.apply(r8, r1, [r14]);
            r17 = r14;
            r8 = H.begin(r17);
            r14 = r17;
            step = H.next(r8); if (step) { r16 = step.value; } else { r8 = r16 = void 0; };
            r14 = r8;
            r2 = r14 === r1;
            r14 = void 0;
            if (r2) { block = 235; continue; }
            r14 = r16;
          case 235:
            r16 = void 0;
            if (r2) { block = 265; continue; }
            step = H.next(r8); if (step) { r17 = step.value; } else { r8 = r17 = void 0; };
            r19 = r8;
            r3 = r19 === r1;
            r16 = void 0;
            r2 = r3;
            if (r3) { block = 265; continue; }
            r16 = r17;
            r2 = r3;
          case 265:
            r18[3] = r16;
            if (r2) { block = 275; continue; }
            H.close(r8, false);
          case 275:
            r17 = r6[2];
            r16 = globalThis;
            r22 = H.globalValue("Symbol");
            r19 = r22.for;
            r8 = "react.memo_cache_sentinel";
            r8 = Reflect.apply(r19, r22, [r8]);
            if (r17 === r8) { block = 311; continue; }
            r17 = r6[2];
            block = 331; continue;
          case 311:
            r8 = {at: 0, elapsed: 0};
            r0 = 2;
            r6[r0] = r8;
            r17 = r8;
          case 331:
            r8 = r7.useRef;
            r8 = Reflect.apply(r8, r1, [r17]);
            r18[4] = r8;
            r8 = r6[3];
            if (!(r8 === r13)) { block = 363; continue; }
            r19 = r6[4];
            r17 = r6[5];
            block = 403; continue;
          case 363:
            r8 = make28474(r18);
            r22 = [];
            r22[0] = r13;
            r0 = 3;
            r6[r0] = r13;
            r0 = 4;
            r6[r0] = r8;
            r0 = 5;
            r6[r0] = r22;
            r17 = r22;
            r19 = r8;
          case 403:
            r8 = r7.useEffect;
            r8 = Reflect.apply(r8, r1, [r19, r17]);
            r8 = r6[6];
            if (!(r8 === r21)) { block = 448; continue; }
            r8 = r6[7];
            if (!(r8 === r20)) { block = 448; continue; }
            r8 = r6[8];
            if (!(r8 === r13)) { block = 448; continue; }
            r17 = r6[9];
            r8 = r6[10];
            block = 510; continue;
          case 448:
            r18 = make28475(r18);
            r19 = [];
            r19[0] = r13;
            r19[1] = r21;
            r19[2] = r20;
            r0 = 6;
            r6[r0] = r21;
            r0 = 7;
            r6[r0] = r20;
            r0 = 8;
            r6[r0] = r13;
            r0 = 9;
            r6[r0] = r18;
            r0 = 10;
            r6[r0] = r19;
            r8 = r19;
            r17 = r18;
          case 510:
            r7 = r7.useEffect;
            r7 = Reflect.apply(r7, r1, [r17, r8]);
            r7 = r6[11];
            if (!(r7 === r15)) { block = 562; continue; }
            r7 = r6[12];
            if (!(r7 === r14)) { block = 562; continue; }
            r7 = r6[13];
            if (!(r7 === r13)) { block = 562; continue; }
            r7 = r6[14];
            if (!(r7 === r9)) { block = 562; continue; }
            r8 = r6[15];
            block = 692; continue;
          case 562:
            r18 = r15;
            if (r18) { block = 577; continue; }
            r7 = "chat.deepDiving.label";
            r18 = Reflect.apply(r9, r1, [r7]);
          case 577:
            r2 = null;
            r7 = r18;
            if (r13 == r2) { block = 654; continue; }
            r17 = {label: null, duration: null};
            r17.label = r18;
            r18 = r4[11];
            r18 = Reflect.apply(r5, r1, [r18]);
            r18 = r18.formatRunDuration;
            r19 = H.globalValue("Math");
            r16 = r19.max;
            r0 = 1000;
            r16 = Reflect.apply(r16, r19, [r0, r14]);
            r16 = Reflect.apply(r18, r1, [r16, r9]);
            r17.duration = r16;
            r16 = "chat.deepDiving.elapsed";
            r7 = Reflect.apply(r9, r1, [r16, r17]);
          case 654:
            r0 = 11;
            r6[r0] = r15;
            r0 = 12;
            r6[r0] = r14;
            r0 = 13;
            r6[r0] = r13;
            r0 = 14;
            r6[r0] = r9;
            r0 = 15;
            r6[r0] = r7;
            r8 = r7;
          case 692:
            r9 = r6[16];
            r7 = r10.border;
            if (!(r9 === r7)) { block = 719; continue; }
            r7 = r6[17];
            if (!(r7 === r12)) { block = 719; continue; }
            r7 = r6[18];
            block = 824; continue;
          case 719:
            r9 = null;
            if (!r12) { block = 795; continue; }
            r13 = r11[5];
            r15 = r13.jsx;
            r13 = r11[3];
            r14 = r13.View;
            r13 = {style: null};
            r16 = r11[8];
            r17 = r16.divider;
            r16 = [];
            r16[0] = r17;
            r17 = {backgroundColor: null};
            r18 = r10.border;
            r17.backgroundColor = r18;
            r16[1] = r17;
            r13.style = r16;
            r9 = Reflect.apply(r15, r1, [r14, r13]);
          case 795:
            r13 = r10.border;
            r0 = 16;
            r6[r0] = r13;
            r0 = 17;
            r6[r0] = r12;
            r0 = 18;
            r6[r0] = r9;
            r7 = r9;
          case 824:
            r12 = r6[19];
            r9 = r10.deepDiving;
            if (!(r12 === r9)) { block = 844; continue; }
            r9 = r6[20];
            block = 917; continue;
          case 844:
            r12 = r11[5];
            r12 = r12.jsx;
            r4 = r4[12];
            r4 = Reflect.apply(r5, r1, [r4]);
            r5 = r4.IconThinkOutline14;
            r4 = {size: 14, color: null};
            r13 = r10.deepDiving;
            r4.color = r13;
            r4 = Reflect.apply(r12, r1, [r5, r4]);
            r5 = r10.deepDiving;
            r0 = 19;
            r6[r0] = r5;
            r0 = 20;
            r6[r0] = r4;
            r9 = r4;
          case 917:
            r5 = r6[21];
            r4 = r10.deepDiving;
            if (!(r5 === r4)) { block = 959; continue; }
            r5 = r6[22];
            r4 = r10.deepDivingShimmer;
            if (!(r5 === r4)) { block = 959; continue; }
            r4 = r6[23];
            if (!(r4 === r8)) { block = 959; continue; }
            r5 = r6[24];
            block = 1073; continue;
          case 959:
            r4 = r11[5];
            r13 = r4.jsx;
            r4 = r11[4];
            r12 = r4.default;
            r4 = {text: null, baseColor: null, shimmerColor: null, style: null};
            r4.text = r8;
            r14 = r10.deepDiving;
            r4.baseColor = r14;
            r14 = r10.deepDivingShimmer;
            r4.shimmerColor = r14;
            r14 = r11[8];
            r14 = r14.text;
            r4.style = r14;
            r4 = Reflect.apply(r13, r1, [r12, r4]);
            r12 = r10.deepDiving;
            r0 = 21;
            r6[r0] = r12;
            r10 = r10.deepDivingShimmer;
            r0 = 22;
            r6[r0] = r10;
            r0 = 23;
            r6[r0] = r8;
            r0 = 24;
            r6[r0] = r4;
            r5 = r4;
          case 1073:
            r4 = r6[25];
            if (!(r4 === r9)) { block = 1095; continue; }
            r4 = r6[26];
            if (!(r4 === r5)) { block = 1095; continue; }
            r8 = r6[27];
            block = 1178; continue;
          case 1095:
            r4 = r11[5];
            r12 = r4.jsxs;
            r4 = r11[3];
            r10 = r4.View;
            r4 = {style: null, children: null};
            r13 = r11[8];
            r13 = r13.row;
            r4.style = r13;
            r13 = [];
            r13[0] = r9;
            r13[1] = r5;
            r4.children = r13;
            r4 = Reflect.apply(r12, r1, [r10, r4]);
            r0 = 25;
            r6[r0] = r9;
            r0 = 26;
            r6[r0] = r5;
            r0 = 27;
            r6[r0] = r4;
            r8 = r4;
          case 1178:
            r4 = r6[28];
            if (!(r4 === r8)) { block = 1200; continue; }
            r4 = r6[29];
            if (!(r4 === r7)) { block = 1200; continue; }
            r4 = r6[30];
            block = 1284; continue;
          case 1200:
            r5 = r11[5];
            r10 = r5.jsxs;
            r5 = r11[3];
            r9 = r5.View;
            r5 = {style: null, children: null};
            r11 = r11[8];
            r11 = r11.root;
            r5.style = r11;
            r11 = [];
            r11[0] = r7;
            r11[1] = r8;
            r5.children = r11;
            r5 = Reflect.apply(r10, r1, [r9, r5]);
            r0 = 28;
            r6[r0] = r8;
            r0 = 29;
            r6[r0] = r7;
            r0 = 30;
            r6[r0] = r5;
            r4 = r5;
          case 1284:
            return r4;
        }
      }
    }, env);
  }

  // F28473 · t2
  function make28473(env) {
    return H.capture(function t2() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r5 = r2[0];
      r1 = null;
      r1 = r5 == r1;
      r0 = 0;
      r2 = 0;
      if (!(r1)) {
        r3 = globalThis;
        r6 = H.globalValue("Date");
        r4 = r6.now;
        r4 = Reflect.apply(r4, r6, []);
        r5 = r4 - r5;
        r6 = H.globalValue("Number");
        r4 = r6.isFinite;
        r4 = Reflect.apply(r4, r6, [r5]);
        r2 = 0;
        if (r4) {
          r2 = 0;
          if (!(r5 < r0)) {
            r4 = env.p;
            r1 = r4[7];
            r2 = 0;
            if (!(r5 > r1)) {
              r4 = H.globalValue("Math");
              r3 = r4.max;
              r0 = 1000;
              r2 = Reflect.apply(r3, r4, [r0, r5]);
            }
          }
        }
      }
      return r2;
    }, env);
  }

  // F28474 · t4
  function make28474(env) {
    return H.capture(function t4() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r6 = r2[0];
      r1 = null;
      r1 = r6 == r1;
      r0 = 0;
      r3 = 0;
      if (!(r1)) {
        r4 = globalThis;
        r7 = H.globalValue("Date");
        r5 = r7.now;
        r5 = Reflect.apply(r5, r7, []);
        r6 = r5 - r6;
        r7 = H.globalValue("Number");
        r5 = r7.isFinite;
        r5 = Reflect.apply(r5, r7, [r6]);
        r3 = 0;
        if (r5) {
          r3 = 0;
          if (!(r6 < r0)) {
            r5 = env.p;
            r1 = r5[7];
            r3 = 0;
            if (!(r6 > r1)) {
              r5 = H.globalValue("Math");
              r4 = r5.max;
              r0 = 1000;
              r3 = Reflect.apply(r4, r5, [r0, r6]);
            }
          }
        }
      }
      r5 = r2[4];
      r4 = {at: null, elapsed: null};
      r6 = globalThis;
      r7 = H.globalValue("Date");
      r6 = r7.now;
      r6 = Reflect.apply(r6, r7, []);
      r4.at = r6;
      r4.elapsed = r3;
      r5.current = r4;
      r2 = r2[3];
      r1 = void 0;
      r2 = Reflect.apply(r2, r1, [r3]);
      return r1;
    }, env);
  }

  // F28475 · t6
  function make28475(env) {
    return H.capture(function t6() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r2 = r3[0];
      r0 = null;
      if (!(r2 == r0)) {
        r2 = r3[1];
        if (!(r2)) {
          r2 = r3[2];
          if (r2) {
            r2 = H.scope(env);
            r4 = H.scope(null);
            r5 = r3[4];
            r5 = r5.current;
            r4[0] = r5;
            r5 = r3[3];
            r1 = void 0;
            r4 = make37751(r4);
            r4 = Reflect.apply(r5, r1, [r4]);
            r4 = globalThis;
            r4 = H.globalValue("setInterval");
            r5 = env.p;
            r0 = r5[6];
            r3 = make34815(r3);
            r3 = Reflect.apply(r4, r1, [r3, r0]);
            r2[0] = r3;
            r2 = make34816(r2);
            return r2;
          }
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F34815 · sync
  function make34815(env) {
    return H.capture(function sync() {
      const scope = H.scope(null);
      const value = env[4];
      const get_current = value.current;
      scope[0] = get_current;
      const value2 = env[3];
      const value3 = make37751(scope);
      value2(value3);
      return void 0;
    }, env);
  }

  // F34816
  function make34816(env) {
    return H.capture(function fn34816() {
      const global_clearInterval = H.globalValue("clearInterval");
      const value = env[0];
      return global_clearInterval(value);
    }, env);
  }

  // F37751
  function make37751(env) {
    return H.capture(function fn37751(arg1) {
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const value = env[0];
      const get_elapsed = value.elapsed;
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value2 = Reflect.apply(get_now, global_Date, []);
      const get_at = value.at;
      const value3 = value2 - get_at;
      const value4 = get_elapsed + value3;
      return Reflect.apply(get_max, global_Math, [arg1, value4]);
    }, env);
  }

  return make2694(void 0);
};
