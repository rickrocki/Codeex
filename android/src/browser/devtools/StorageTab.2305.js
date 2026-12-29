// Metro 2305 · StorageTab
module.exports = function(H) {
  // F2306
  function make2306(env) {
    return H.capture(function module2305(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[7] = make16181(void 0);
      scope[8] = make16182(scope);
      scope[9] = make16183(void 0);
      scope[10] = make16185(scope);
      scope[11] = make16186(scope);
      scope[12] = make16187(scope);
      scope[13] = make16188(void 0);
      scope[14] = make16189(void 0);
      scope[15] = make16190(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make16184(scope);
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
      const value9 = dependencies[3];
      const imported6 = metroRequire(value9);
      const get_default3 = imported6.default;
      const value10 = dependencies[5];
      const imported7 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[5] = value11;
      const value12 = dependencies[6];
      const imported8 = metroRequire(value12);
      scope[6] = imported8;
      return void 0;
    }, env);
  }

  // F16181 · cookieRows
  function make16181(env) {
    return H.capture(function cookieRows(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = arg1;
              r7 = void 0;
              r9 = void 0;
              r8 = void 0;
              r0 = [];
              r1 = globalThis;
              r1 = H.globalValue("String");
              r3 = null;
              if (!(r2 == r3)) { block = 31; continue; }
              r2 = "";
            case 31:
              handler = -1;
              r3 = Reflect.apply(r1, r7, [r2]);
              r2 = r3.split;
              r1 = ";";
              r1 = Reflect.apply(r2, r3, [r1]);
              r6 = r1;
              r2 = H.begin(r6);
              r5 = 1;
              r4 = 0;
              r3 = "";
              r1 = "=";
            case 71:
              handler = -1;
              r10 = r6;
              step = H.next(r2); if (step) { r11 = step.value; } else { r2 = r11 = void 0; };
              r10 = r2;
              if (r10 === r7) { block = 220; continue; }
              handler = 213;
              r10 = r11.trim;
              r10 = Reflect.apply(r10, r11, []);
              r9 = r10;
              if (r10) { block = 105; continue; }
              block = 71; continue;
            case 105:
              handler = 213;
              r11 = r9;
              r10 = r11.indexOf;
              r10 = Reflect.apply(r10, r11, [r1]);
              r8 = r10;
              r11 = r0.push;
              if (r10 < r4) { block = 149; continue; }
              r13 = r9;
              r12 = r13.slice;
              r10 = r8;
              r12 = Reflect.apply(r12, r13, [r4, r10]);
              block = 152; continue;
            case 149:
              handler = 213;
              r12 = r9;
            case 152:
              handler = 213;
              r10 = {kind: "cookie", key: null, value: null};
              r10.key = r12;
              r12 = r8;
              r13 = r12 < r4;
              r12 = r3;
              if (r13) { block = 199; continue; }
              r15 = r9;
              r14 = r15.slice;
              r13 = r8;
              r13 = r13 + r5;
              r12 = Reflect.apply(r14, r15, [r13]);
            case 199:
              handler = 213;
              r10.value = r12;
              r10 = Reflect.apply(r11, r0, [r10]);
              block = 71; continue;
            case 213:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 220:
              handler = -1;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F16182 · Row
  function make16182(env) {
    return H.capture(function Row(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r9 = H.scope(env);
            r4 = arg1;
            r12 = r5[0];
            r11 = r5[1];
            r6 = r11[7];
            r2 = void 0;
            r6 = Reflect.apply(r12, r2, [r6]);
            r6 = r6.c;
            r0 = 39;
            r6 = Reflect.apply(r6, r2, [r0]);
            r14 = r4.row;
            r9[0] = r14;
            r16 = r4.onDelete;
            r9[1] = r16;
            r4 = r11[8];
            r4 = Reflect.apply(r12, r2, [r4]);
            r4 = r4.useTheme;
            r4 = Reflect.apply(r4, r2, []);
            r7 = r4.colors;
            r4 = r11[9];
            r4 = Reflect.apply(r12, r2, [r4]);
            r4 = r4.useT;
            r17 = Reflect.apply(r4, r2, []);
            r4 = r5[2];
            r4 = r4.useState;
            r1 = false;
            r8 = Reflect.apply(r4, r2, [r1]);
            r13 = r8;
            r4 = H.begin(r13);
            r8 = r13;
            step = H.next(r4); if (step) { r10 = step.value; } else { r4 = r10 = void 0; };
            r8 = r4;
            r1 = r8 === r2;
            r8 = void 0;
            if (r1) { block = 145; continue; }
            r8 = r10;
          case 145:
            r10 = void 0;
            if (r1) { block = 175; continue; }
            step = H.next(r4); if (step) { r13 = step.value; } else { r4 = r13 = void 0; };
            r15 = r4;
            r3 = r15 === r2;
            r10 = void 0;
            r1 = r3;
            if (r3) { block = 175; continue; }
            r10 = r13;
            r1 = r3;
          case 175:
            r9[2] = r10;
            if (r1) { block = 185; continue; }
            H.close(r4, false);
          case 185:
            r4 = r6[0];
            if (!(r4 === r8)) { block = 199; continue; }
            r19 = r6[1];
            block = 225; continue;
          case 199:
            r4 = {expanded: null};
            r4.expanded = r8;
            r0 = 0;
            r6[r0] = r8;
            r0 = 1;
            r6[r0] = r4;
            r19 = r4;
          case 225:
            r13 = r6[2];
            r4 = globalThis;
            r18 = H.globalValue("Symbol");
            r10 = r18.for;
            r15 = "react.memo_cache_sentinel";
            r10 = Reflect.apply(r10, r18, [r15]);
            if (r13 === r10) { block = 265; continue; }
            r23 = r6[2];
            r22 = r6[3];
            block = 300; continue;
          case 265:
            r10 = make26614(r9);
            r13 = {flex: 1};
            r0 = 2;
            r6[r0] = r10;
            r0 = 3;
            r6[r0] = r13;
            r22 = r13;
            r23 = r10;
          case 300:
            r1 = 1;
            if (!r8) { block = 308; continue; }
            r1 = void 0;
          case 308:
            r13 = r6[4];
            r10 = r7.text;
            if (!(r13 === r10)) { block = 327; continue; }
            r18 = r6[5];
            block = 368; continue;
          case 327:
            r10 = {fontSize: 11, color: null};
            r13 = r7.text;
            r10.color = r13;
            r13 = r7.text;
            r0 = 4;
            r6[r0] = r13;
            r0 = 5;
            r6[r0] = r10;
            r18 = r10;
          case 368:
            r13 = r6[6];
            r10 = r14.key;
            if (!(r13 === r10)) { block = 403; continue; }
            r10 = r6[7];
            if (!(r10 === r1)) { block = 403; continue; }
            r10 = r6[8];
            if (!(r10 === r18)) { block = 403; continue; }
            r13 = r6[9];
            block = 490; continue;
          case 403:
            r10 = r5[6];
            r21 = r10.jsx;
            r10 = r5[4];
            r20 = r10.default;
            r10 = {numberOfLines: null, style: null, children: null};
            r10.numberOfLines = r1;
            r10.style = r18;
            r24 = r14.key;
            r10.children = r24;
            r10 = Reflect.apply(r21, r2, [r20, r10]);
            r20 = r14.key;
            r0 = 6;
            r6[r0] = r20;
            r0 = 7;
            r6[r0] = r1;
            r0 = 8;
            r6[r0] = r18;
            r0 = 9;
            r6[r0] = r10;
            r13 = r10;
          case 490:
            r1 = 2;
            if (!r8) { block = 498; continue; }
            r1 = void 0;
          case 498:
            r10 = r6[10];
            r8 = r7.textSecondary;
            if (!(r10 === r8)) { block = 517; continue; }
            r20 = r6[11];
            block = 587; continue;
          case 517:
            r8 = r11[10];
            r8 = Reflect.apply(r12, r2, [r8]);
            r8 = r8.panelStyles;
            r10 = r8.kvValue;
            r8 = [];
            r8[0] = r10;
            r10 = {color: null};
            r18 = r7.textSecondary;
            r10.color = r18;
            r8[1] = r10;
            r10 = r7.textSecondary;
            r0 = 10;
            r6[r0] = r10;
            r0 = 11;
            r6[r0] = r8;
            r20 = r8;
          case 587:
            r10 = r6[12];
            r8 = r14.value;
            if (!(r10 === r8)) { block = 614; continue; }
            r8 = r6[13];
            if (!(r8 === r17)) { block = 614; continue; }
            r10 = r6[14];
            block = 660; continue;
          case 614:
            r8 = r14.value;
            if (r8) { block = 631; continue; }
            r18 = "browser.devtools.common.empty";
            r8 = Reflect.apply(r17, r2, [r18]);
          case 631:
            r18 = r14.value;
            r0 = 12;
            r6[r0] = r18;
            r0 = 13;
            r6[r0] = r17;
            r0 = 14;
            r6[r0] = r8;
            r10 = r8;
          case 660:
            r8 = r6[15];
            if (!(r8 === r1)) { block = 690; continue; }
            r8 = r6[16];
            if (!(r8 === r20)) { block = 690; continue; }
            r8 = r6[17];
            if (!(r8 === r10)) { block = 690; continue; }
            r18 = r6[18];
            block = 767; continue;
          case 690:
            r8 = r5[6];
            r24 = r8.jsx;
            r8 = r5[4];
            r21 = r8.default;
            r8 = {numberOfLines: null, style: null, children: null};
            r8.numberOfLines = r1;
            r8.style = r20;
            r8.children = r10;
            r8 = Reflect.apply(r24, r2, [r21, r8]);
            r0 = 15;
            r6[r0] = r1;
            r0 = 16;
            r6[r0] = r20;
            r0 = 17;
            r6[r0] = r10;
            r0 = 18;
            r6[r0] = r8;
            r18 = r8;
          case 767:
            r8 = r6[19];
            if (!(r8 === r19)) { block = 797; continue; }
            r8 = r6[20];
            if (!(r8 === r18)) { block = 797; continue; }
            r8 = r6[21];
            if (!(r8 === r13)) { block = 797; continue; }
            r8 = r6[22];
            block = 890; continue;
          case 797:
            r10 = r5[6];
            r21 = r10.jsxs;
            r10 = r5[5];
            r20 = r10.default;
            r10 = {accessibilityRole: "button", accessibilityState: null, onPress: null, style: null, children: null};
            r10.accessibilityState = r19;
            r10.onPress = r23;
            r10.style = r22;
            r22 = [];
            r22[0] = r13;
            r22[1] = r18;
            r10.children = r22;
            r10 = Reflect.apply(r21, r2, [r20, r10]);
            r0 = 19;
            r6[r0] = r19;
            r0 = 20;
            r6[r0] = r18;
            r0 = 21;
            r6[r0] = r13;
            r0 = 22;
            r6[r0] = r10;
            r8 = r10;
          case 890:
            r13 = r6[23];
            r10 = r14.key;
            if (!(r13 === r10)) { block = 917; continue; }
            r10 = r6[24];
            if (!(r10 === r17)) { block = 917; continue; }
            r13 = r6[25];
            block = 971; continue;
          case 917:
            r18 = {key: null};
            r10 = r14.key;
            r18.key = r10;
            r10 = "browser.devtools.storage.deleteA11y";
            r10 = Reflect.apply(r17, r2, [r10, r18]);
            r18 = r14.key;
            r0 = 23;
            r6[r0] = r18;
            r0 = 24;
            r6[r0] = r17;
            r0 = 25;
            r6[r0] = r10;
            r13 = r10;
          case 971:
            r10 = r6[26];
            if (!(r10 === r16)) { block = 993; continue; }
            r10 = r6[27];
            if (!(r10 === r14)) { block = 993; continue; }
            r10 = r6[28];
            block = 1022; continue;
          case 993:
            r9 = make26615(r9);
            r0 = 26;
            r6[r0] = r16;
            r0 = 27;
            r6[r0] = r14;
            r0 = 28;
            r6[r0] = r9;
            r10 = r9;
          case 1022:
            r9 = r6[29];
            r14 = H.globalValue("Symbol");
            r4 = r14.for;
            r4 = Reflect.apply(r4, r14, [r15]);
            if (r9 === r4) { block = 1052; continue; }
            r16 = r6[29];
            block = 1105; continue;
          case 1052:
            r4 = r11[10];
            r4 = Reflect.apply(r12, r2, [r4]);
            r4 = r4.panelStyles;
            r9 = r4.headerAction;
            r4 = [];
            r4[0] = r9;
            r9 = {width: 24, height: 24};
            r4[1] = r9;
            r0 = 29;
            r6[r0] = r4;
            r16 = r4;
          case 1105:
            r9 = r6[30];
            r4 = r7.error;
            if (!(r9 === r4)) { block = 1124; continue; }
            r9 = r6[31];
            block = 1203; continue;
          case 1124:
            r4 = r5[6];
            r15 = r4.jsx;
            r4 = r5[4];
            r14 = r4.default;
            r4 = {style: null, children: "×"};
            r17 = {fontSize: 13, color: null};
            r18 = r7.error;
            r17.color = r18;
            r4.style = r17;
            r4 = Reflect.apply(r15, r2, [r14, r4]);
            r7 = r7.error;
            r0 = 30;
            r6[r0] = r7;
            r0 = 31;
            r6[r0] = r4;
            r9 = r4;
          case 1203:
            r4 = r6[32];
            if (!(r4 === r13)) { block = 1233; continue; }
            r4 = r6[33];
            if (!(r4 === r10)) { block = 1233; continue; }
            r4 = r6[34];
            if (!(r4 === r9)) { block = 1233; continue; }
            r7 = r6[35];
            block = 1314; continue;
          case 1233:
            r4 = r5[6];
            r15 = r4.jsx;
            r4 = r5[5];
            r14 = r4.default;
            r4 = {accessibilityRole: "button", accessibilityLabel: null, onPress: null, style: null, children: null};
            r4.accessibilityLabel = r13;
            r4.onPress = r10;
            r4.style = r16;
            r4.children = r9;
            r4 = Reflect.apply(r15, r2, [r14, r4]);
            r0 = 32;
            r6[r0] = r13;
            r0 = 33;
            r6[r0] = r10;
            r0 = 34;
            r6[r0] = r9;
            r0 = 35;
            r6[r0] = r4;
            r7 = r4;
          case 1314:
            r4 = r6[36];
            if (!(r4 === r8)) { block = 1336; continue; }
            r4 = r6[37];
            if (!(r4 === r7)) { block = 1336; continue; }
            r4 = r6[38];
            block = 1431; continue;
          case 1336:
            r9 = r5[6];
            r10 = r9.jsxs;
            r5 = r5[3];
            r9 = r5.View;
            r5 = {style: null, children: null};
            r11 = r11[10];
            r11 = Reflect.apply(r12, r2, [r11]);
            r11 = r11.panelStyles;
            r11 = r11.kv;
            r5.style = r11;
            r11 = [];
            r11[0] = r8;
            r11[1] = r7;
            r5.children = r11;
            r5 = Reflect.apply(r10, r2, [r9, r5]);
            r0 = 36;
            r6[r0] = r8;
            r0 = 37;
            r6[r0] = r7;
            r0 = 38;
            r6[r0] = r5;
            r4 = r5;
          case 1431:
            return r4;
        }
      }
    }, env);
  }

  // F16183 · _temp
  function make16183(env) {
    return H.capture(function _temp(arg1) {
      return !arg1;
    }, env);
  }

  // F16184 · StorageTab
  function make16184(env) {
    return H.capture(function StorageTab() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r17 = H.scope(env);
            r13 = r5[0];
            r12 = r5[1];
            r4 = r12[7];
            r1 = void 0;
            r4 = Reflect.apply(r13, r1, [r4]);
            r4 = r4.c;
            r0 = 56;
            r6 = Reflect.apply(r4, r1, [r0]);
            r4 = r12[8];
            r4 = Reflect.apply(r13, r1, [r4]);
            r4 = r4.useTheme;
            r4 = Reflect.apply(r4, r1, []);
            r14 = r4.colors;
            r17[0] = r14;
            r4 = r12[9];
            r4 = Reflect.apply(r13, r1, [r4]);
            r4 = r4.useT;
            r7 = Reflect.apply(r4, r1, []);
            r17[1] = r7;
            r4 = r12[11];
            r4 = Reflect.apply(r13, r1, [r4]);
            r4 = r4.useDevToolsData;
            r11 = Reflect.apply(r4, r1, []);
            r8 = r11.storage;
            r21 = r5[15];
            r17[2] = r21;
            r10 = r6[0];
            r4 = globalThis;
            r15 = H.globalValue("Symbol");
            r9 = r15.for;
            r19 = "react.memo_cache_sentinel";
            r9 = Reflect.apply(r9, r15, [r19]);
            if (r10 === r9) { block = 156; continue; }
            r15 = r6[0];
            block = 170; continue;
          case 156:
            r9 = make26616(r17);
            r0 = 0;
            r6[r0] = r9;
            r15 = r9;
          case 170:
            r10 = r6[1];
            r9 = r11.docAt;
            if (!(r10 === r9)) { block = 190; continue; }
            r10 = r6[2];
            block = 231; continue;
          case 190:
            r16 = r11.docAt;
            r9 = [];
            r9[0] = r16;
            r9[1] = r21;
            r16 = r11.docAt;
            r0 = 1;
            r6[r0] = r16;
            r0 = 2;
            r6[r0] = r9;
            r10 = r9;
          case 231:
            r9 = r5[2];
            r9 = r9.useEffect;
            r9 = Reflect.apply(r9, r1, [r15, r10]);
            r10 = r6[3];
            r2 = null;
            r3 = r8 == r2;
            r9 = void 0;
            if (r3) { block = 267; continue; }
            r9 = r8.local;
          case 267:
            if (!(r10 === r9)) { block = 277; continue; }
            r15 = r6[4];
            block = 332; continue;
          case 277:
            r3 = r8 == r2;
            r9 = void 0;
            if (r3) { block = 292; continue; }
            r9 = r8.local;
          case 292:
            if (!(r9 == r2)) { block = 300; continue; }
            r9 = [];
          case 300:
            r3 = r8 == r2;
            r10 = void 0;
            if (r3) { block = 315; continue; }
            r10 = r8.local;
          case 315:
            r0 = 3;
            r6[r0] = r10;
            r0 = 4;
            r6[r0] = r9;
            r15 = r9;
          case 332:
            r9 = r6[5];
            if (!(r9 === r15)) { block = 346; continue; }
            r10 = r6[6];
            block = 377; continue;
          case 346:
            r16 = r15.map;
            r9 = r5[14];
            r9 = Reflect.apply(r16, r15, [r9]);
            r0 = 5;
            r6[r0] = r15;
            r0 = 6;
            r6[r0] = r9;
            r10 = r9;
          case 377:
            r15 = r6[7];
            r3 = r8 == r2;
            r9 = void 0;
            if (r3) { block = 395; continue; }
            r9 = r8.session;
          case 395:
            if (!(r15 === r9)) { block = 405; continue; }
            r15 = r6[8];
            block = 458; continue;
          case 405:
            r3 = r8 == r2;
            r9 = void 0;
            if (r3) { block = 419; continue; }
            r9 = r8.session;
          case 419:
            if (!(r9 == r2)) { block = 427; continue; }
            r9 = [];
          case 427:
            r3 = r8 == r2;
            r16 = void 0;
            if (r3) { block = 441; continue; }
            r16 = r8.session;
          case 441:
            r0 = 7;
            r6[r0] = r16;
            r0 = 8;
            r6[r0] = r9;
            r15 = r9;
          case 458:
            r9 = r6[9];
            if (!(r9 === r15)) { block = 472; continue; }
            r16 = r6[10];
            block = 503; continue;
          case 472:
            r18 = r15.map;
            r9 = r5[13];
            r9 = Reflect.apply(r18, r15, [r9]);
            r0 = 9;
            r6[r0] = r15;
            r0 = 10;
            r6[r0] = r9;
            r16 = r9;
          case 503:
            r9 = r6[11];
            if (!(r9 === r10)) { block = 517; continue; }
            r15 = r6[12];
            block = 548; continue;
          case 517:
            r9 = {kind: "local", title: "localStorage", rows: null};
            r9.rows = r10;
            r0 = 11;
            r6[r0] = r10;
            r0 = 12;
            r6[r0] = r9;
            r15 = r9;
          case 548:
            r9 = r6[13];
            if (!(r9 === r16)) { block = 562; continue; }
            r9 = r6[14];
            block = 593; continue;
          case 562:
            r10 = {kind: "session", title: "sessionStorage", rows: null};
            r10.rows = r16;
            r0 = 13;
            r6[r0] = r16;
            r0 = 14;
            r6[r0] = r10;
            r9 = r10;
          case 593:
            r3 = r8 == r2;
            r16 = void 0;
            if (r3) { block = 608; continue; }
            r16 = r8.cookie;
          case 608:
            if (!(r16 == r2)) { block = 616; continue; }
            r16 = "";
          case 616:
            r8 = r6[15];
            if (!(r8 === r16)) { block = 630; continue; }
            r10 = r6[16];
            block = 656; continue;
          case 630:
            r8 = r5[7];
            r8 = Reflect.apply(r8, r1, [r16]);
            r0 = 15;
            r6[r0] = r16;
            r0 = 16;
            r6[r0] = r8;
            r10 = r8;
          case 656:
            r8 = r6[17];
            if (!(r8 === r10)) { block = 670; continue; }
            r16 = r6[18];
            block = 701; continue;
          case 670:
            r8 = {kind: "cookie", title: "Cookie", rows: null};
            r8.rows = r10;
            r0 = 17;
            r6[r0] = r10;
            r0 = 18;
            r6[r0] = r8;
            r16 = r8;
          case 701:
            r8 = r6[19];
            if (!(r8 === r16)) { block = 731; continue; }
            r8 = r6[20];
            if (!(r8 === r15)) { block = 731; continue; }
            r8 = r6[21];
            if (!(r8 === r9)) { block = 731; continue; }
            r10 = r6[22];
            block = 778; continue;
          case 731:
            r8 = [];
            r8[0] = r15;
            r8[1] = r9;
            r8[2] = r16;
            r0 = 19;
            r6[r0] = r16;
            r0 = 20;
            r6[r0] = r15;
            r0 = 21;
            r6[r0] = r9;
            r0 = 22;
            r6[r0] = r8;
            r10 = r8;
          case 778:
            r8 = r5[12];
            r17[3] = r8;
            r8 = r6[23];
            if (!(r8 === r7)) { block = 800; continue; }
            r18 = r6[24];
            block = 822; continue;
          case 800:
            r8 = make26617(r17);
            r0 = 23;
            r6[r0] = r7;
            r0 = 24;
            r6[r0] = r8;
            r18 = r8;
          case 822:
            r22 = r5[10];
            r8 = r6[25];
            if (!(r8 === r7)) { block = 840; continue; }
            r9 = r6[26];
            block = 866; continue;
          case 840:
            r8 = "browser.devtools.common.refresh";
            r8 = Reflect.apply(r7, r1, [r8]);
            r0 = 25;
            r6[r0] = r7;
            r0 = 26;
            r6[r0] = r8;
            r9 = r8;
          case 866:
            r8 = r6[27];
            if (!(r8 === r9)) { block = 880; continue; }
            r16 = r6[28];
            block = 941; continue;
          case 880:
            r8 = r5[6];
            r20 = r8.jsx;
            r8 = r12[10];
            r8 = Reflect.apply(r13, r1, [r8]);
            r15 = r8.PanelButton;
            r8 = {label: null, onPress: null};
            r8.label = r9;
            r8.onPress = r21;
            r8 = Reflect.apply(r20, r1, [r15, r8]);
            r0 = 27;
            r6[r0] = r9;
            r0 = 28;
            r6[r0] = r8;
            r16 = r8;
          case 941:
            r8 = r6[29];
            if (!(r8 === r7)) { block = 955; continue; }
            r9 = r6[30];
            block = 981; continue;
          case 955:
            r8 = "browser.devtools.storage.clearCache";
            r8 = Reflect.apply(r7, r1, [r8]);
            r0 = 29;
            r6[r0] = r7;
            r0 = 30;
            r6[r0] = r8;
            r9 = r8;
          case 981:
            r8 = r6[31];
            if (!(r8 === r9)) { block = 995; continue; }
            r15 = r6[32];
            block = 1056; continue;
          case 995:
            r8 = r5[6];
            r21 = r8.jsx;
            r8 = r12[10];
            r8 = Reflect.apply(r13, r1, [r8]);
            r20 = r8.PanelButton;
            r8 = {label: null, onPress: null};
            r8.label = r9;
            r8.onPress = r22;
            r8 = Reflect.apply(r21, r1, [r20, r8]);
            r0 = 31;
            r6[r0] = r9;
            r0 = 32;
            r6[r0] = r8;
            r15 = r8;
          case 1056:
            r8 = r6[33];
            r9 = H.globalValue("Symbol");
            r4 = r9.for;
            r4 = Reflect.apply(r4, r9, [r19]);
            if (r8 === r4) { block = 1086; continue; }
            r21 = r6[33];
            block = 1140; continue;
          case 1086:
            r4 = r5[6];
            r9 = r4.jsx;
            r4 = r5[3];
            r8 = r4.View;
            r4 = {style: null};
            r19 = {flex: 1};
            r4.style = r19;
            r4 = Reflect.apply(r9, r1, [r8, r4]);
            r0 = 33;
            r6[r0] = r4;
            r21 = r4;
          case 1140:
            r4 = r6[34];
            if (!(r4 === r7)) { block = 1154; continue; }
            r9 = r6[35];
            block = 1180; continue;
          case 1154:
            r4 = "browser.devtools.common.clearSiteData";
            r4 = Reflect.apply(r7, r1, [r4]);
            r0 = 34;
            r6[r0] = r7;
            r0 = 35;
            r6[r0] = r4;
            r9 = r4;
          case 1180:
            r4 = r6[36];
            if (!(r4 === r18)) { block = 1202; continue; }
            r4 = r6[37];
            if (!(r4 === r9)) { block = 1202; continue; }
            r8 = r6[38];
            block = 1274; continue;
          case 1202:
            r4 = r5[6];
            r20 = r4.jsx;
            r4 = r12[10];
            r4 = Reflect.apply(r13, r1, [r4]);
            r19 = r4.PanelButton;
            r4 = {label: null, onPress: null, tone: "danger"};
            r4.label = r9;
            r4.onPress = r18;
            r4 = Reflect.apply(r20, r1, [r19, r4]);
            r0 = 36;
            r6[r0] = r18;
            r0 = 37;
            r6[r0] = r9;
            r0 = 38;
            r6[r0] = r4;
            r8 = r4;
          case 1274:
            r4 = r6[39];
            if (!(r4 === r16)) { block = 1304; continue; }
            r4 = r6[40];
            if (!(r4 === r15)) { block = 1304; continue; }
            r4 = r6[41];
            if (!(r4 === r8)) { block = 1304; continue; }
            r9 = r6[42];
            block = 1414; continue;
          case 1304:
            r4 = r5[6];
            r19 = r4.jsxs;
            r4 = r5[3];
            r18 = r4.View;
            r4 = {style: null, children: null};
            r20 = r12[10];
            r20 = Reflect.apply(r13, r1, [r20]);
            r20 = r20.panelStyles;
            r20 = r20.toolbar;
            r4.style = r20;
            r20 = [];
            r20[0] = r16;
            r20[1] = r15;
            r20[2] = r21;
            r20[3] = r8;
            r4.children = r20;
            r4 = Reflect.apply(r19, r1, [r18, r4]);
            r0 = 39;
            r6[r0] = r16;
            r0 = 40;
            r6[r0] = r15;
            r0 = 41;
            r6[r0] = r8;
            r0 = 42;
            r6[r0] = r4;
            r9 = r4;
          case 1414:
            r4 = r6[43];
            if (!(r4 === r14)) { block = 1447; continue; }
            r4 = r6[44];
            if (!(r4 === r10)) { block = 1447; continue; }
            r4 = r6[45];
            if (!(r4 === r7)) { block = 1447; continue; }
            r8 = r6[46];
            block = 1582; continue;
          case 1447:
            r4 = r5[6];
            r16 = r4.jsx;
            r4 = r5[3];
            r15 = r4.ScrollView;
            r4 = {style: null, contentContainerStyle: null, children: null};
            r18 = r12[10];
            r18 = Reflect.apply(r13, r1, [r18]);
            r18 = r18.panelStyles;
            r18 = r18.list;
            r4.style = r18;
            r18 = r12[10];
            r18 = Reflect.apply(r13, r1, [r18]);
            r18 = r18.panelStyles;
            r18 = r18.listContent;
            r4.contentContainerStyle = r18;
            r18 = r10.map;
            r17 = make26618(r17);
            r17 = Reflect.apply(r18, r10, [r17]);
            r4.children = r17;
            r4 = Reflect.apply(r16, r1, [r15, r4]);
            r0 = 43;
            r6[r0] = r14;
            r0 = 44;
            r6[r0] = r10;
            r0 = 45;
            r6[r0] = r7;
            r0 = 46;
            r6[r0] = r4;
            r8 = r4;
          case 1582:
            r10 = r6[47];
            r4 = r11.cache;
            if (!(r10 === r4)) { block = 1610; continue; }
            r4 = r6[48];
            if (!(r4 === r7)) { block = 1610; continue; }
            r10 = r6[49];
            block = 1719; continue;
          case 1610:
            r4 = r11.cache;
            if (r4 === r2) { block = 1680; continue; }
            r4 = r11.cache;
            r4 = r4.supported;
            if (r4) { block = 1646; continue; }
            r4 = "browser.devtools.storage.cacheHintUnsupported";
            r4 = Reflect.apply(r7, r1, [r4]);
            block = 1678; continue;
          case 1646:
            r15 = {count: null};
            r14 = r11.cache;
            r14 = r14.cleared;
            r15.count = r14;
            r14 = "browser.devtools.storage.cacheHintCleared";
            r4 = Reflect.apply(r7, r1, [r14, r15]);
          case 1678:
            block = 1689; continue;
          case 1680:
            r14 = "browser.devtools.storage.cacheHintIdle";
            r4 = Reflect.apply(r7, r1, [r14]);
          case 1689:
            r11 = r11.cache;
            r0 = 47;
            r6[r0] = r11;
            r0 = 48;
            r6[r0] = r7;
            r0 = 49;
            r6[r0] = r4;
            r10 = r4;
          case 1719:
            r4 = r6[50];
            if (!(r4 === r10)) { block = 1733; continue; }
            r7 = r6[51];
            block = 1790; continue;
          case 1733:
            r4 = r5[6];
            r14 = r4.jsx;
            r4 = r12[10];
            r4 = Reflect.apply(r13, r1, [r4]);
            r11 = r4.PanelHint;
            r4 = {text: null};
            r4.text = r10;
            r4 = Reflect.apply(r14, r1, [r11, r4]);
            r0 = 50;
            r6[r0] = r10;
            r0 = 51;
            r6[r0] = r4;
            r7 = r4;
          case 1790:
            r4 = r6[52];
            if (!(r4 === r9)) { block = 1820; continue; }
            r4 = r6[53];
            if (!(r4 === r8)) { block = 1820; continue; }
            r4 = r6[54];
            if (!(r4 === r7)) { block = 1820; continue; }
            r4 = r6[55];
            block = 1925; continue;
          case 1820:
            r10 = r5[6];
            r11 = r10.jsxs;
            r5 = r5[3];
            r10 = r5.View;
            r5 = {style: null, children: null};
            r12 = r12[10];
            r12 = Reflect.apply(r13, r1, [r12]);
            r12 = r12.panelStyles;
            r12 = r12.body;
            r5.style = r12;
            r12 = [];
            r12[0] = r9;
            r12[1] = r8;
            r12[2] = r7;
            r5.children = r12;
            r5 = Reflect.apply(r11, r1, [r10, r5]);
            r0 = 52;
            r6[r0] = r9;
            r0 = 53;
            r6[r0] = r8;
            r0 = 54;
            r6[r0] = r7;
            r0 = 55;
            r6[r0] = r5;
            r4 = r5;
          case 1925:
            return r4;
        }
      }
    }, env);
  }

  // F16185 · _temp7
  function make16185(env) {
    return H.capture(function _temp7() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[12];
      const value4 = value(value3);
      const get_sendDevToolsCommand = value4.sendDevToolsCommand;
      const value5 = value2[12];
      const value6 = value(value5);
      const get_devtoolsClearCacheScript = value6.devtoolsClearCacheScript;
      const value7 = get_devtoolsClearCacheScript();
      get_sendDevToolsCommand(value7);
      return void 0;
    }, env);
  }

  // F16186 · _temp6
  function make16186(env) {
    return H.capture(function _temp6() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[12];
      const value4 = value(value3);
      const get_sendDevToolsCommand = value4.sendDevToolsCommand;
      const value5 = value2[12];
      const value6 = value(value5);
      const get_devtoolsClearSiteDataScript = value6.devtoolsClearSiteDataScript;
      const value7 = get_devtoolsClearSiteDataScript();
      get_sendDevToolsCommand(value7);
      const value8 = value2[11];
      const value9 = value(value8);
      const get_clearDevToolsData = value9.clearDevToolsData;
      get_clearDevToolsData("site");
      return void 0;
    }, env);
  }

  // F16187 · _temp5
  function make16187(env) {
    return H.capture(function _temp5(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[12];
      const value4 = value(value3);
      const get_sendDevToolsCommand = value4.sendDevToolsCommand;
      const value5 = value2[12];
      const value6 = value(value5);
      const get_devtoolsRemoveStorageScript = value6.devtoolsRemoveStorageScript;
      const get_kind = arg1.kind;
      const get_key = arg1.key;
      const value7 = get_devtoolsRemoveStorageScript(get_kind, get_key);
      get_sendDevToolsCommand(value7);
      return void 0;
    }, env);
  }

  // F16188 · _temp4
  function make16188(env) {
    return H.capture(function _temp4(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, step;
      r6 = arg1;
      r3 = H.begin(r6);
      r4 = r6;
      step = H.next(r3); if (step) { r4 = step.value; } else { r3 = r4 = void 0; };
      r5 = r3;
      r1 = void 0;
      r0 = r5 === r1;
      r5 = void 0;
      if (!(r0)) {
        r5 = r4;
      }
      r4 = void 0;
      if (!(r0)) {
        step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
        r7 = r3;
        r2 = r7 === r1;
        r4 = void 0;
        r0 = r2;
        if (!(r2)) {
          r4 = r6;
          r0 = r2;
        }
      }
      if (!(r0)) {
        H.close(r3, false);
      }
      r3 = {kind: "session", key: null, value: null};
      r3.key = r5;
      r3.value = r4;
      return r3;
    }, env);
  }

  // F16189 · _temp3
  function make16189(env) {
    return H.capture(function _temp3(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, step;
      r6 = arg1;
      r3 = H.begin(r6);
      r4 = r6;
      step = H.next(r3); if (step) { r4 = step.value; } else { r3 = r4 = void 0; };
      r5 = r3;
      r1 = void 0;
      r0 = r5 === r1;
      r5 = void 0;
      if (!(r0)) {
        r5 = r4;
      }
      r4 = void 0;
      if (!(r0)) {
        step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
        r7 = r3;
        r2 = r7 === r1;
        r4 = void 0;
        r0 = r2;
        if (!(r2)) {
          r4 = r6;
          r0 = r2;
        }
      }
      if (!(r0)) {
        H.close(r3, false);
      }
      r3 = {kind: "local", key: null, value: null};
      r3.key = r5;
      r3.value = r4;
      return r3;
    }, env);
  }

  // F16190 · _temp2
  function make16190(env) {
    return H.capture(function _temp2() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[12];
      const value4 = value(value3);
      const get_sendDevToolsCommand = value4.sendDevToolsCommand;
      const value5 = value2[12];
      const value6 = value(value5);
      const get_devtoolsStorageScript = value6.devtoolsStorageScript;
      const value7 = get_devtoolsStorageScript();
      get_sendDevToolsCommand(value7);
      return void 0;
    }, env);
  }

  // F26614 · t2
  function make26614(env) {
    return H.capture(function t2() {
      const value = env[2];
      const get_p = env.p;
      const value2 = get_p[9];
      return value(value2);
    }, env);
  }

  // F26615 · t13
  function make26615(env) {
    return H.capture(function t13() {
      const value = env[1];
      const value2 = env[0];
      return value(value2);
    }, env);
  }

  // F26616 · t0
  function make26616(env) {
    return H.capture(function t0() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r1 = r1[2];
      if (!(typeof r1 === "function")) {
        r4 = "Trying to call a non-function";
        r1 = H.invalid(r4);
      }
      r1 = env.p;
      r3 = r1[0];
      r1 = r1[1];
      r2 = r1[12];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r2 = r2.sendDevToolsCommand;
      r1 = r1[12];
      r1 = Reflect.apply(r3, r0, [r1]);
      r1 = r1.devtoolsStorageScript;
      r1 = Reflect.apply(r1, r0, []);
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F26617 · t12
  function make26617(env) {
    return H.capture(function t12() {
      const get_p = env.p;
      const value = get_p[3];
      const get_Alert = value.Alert;
      const get_alert = get_Alert.alert;
      const value2 = env[1];
      const value3 = value2("browser.devtools.common.clearSiteData");
      const value4 = value2("browser.devtools.storage.clearSiteBody");
      const value5 = {text: null, style: "cancel"};
      const value6 = value2("browser.devtools.storage.cancel");
      value5.text = value6;
      const value7 = [];
      value7[0] = value5;
      const value8 = {text: null, style: "destructive", onPress: null};
      const value9 = value2("browser.devtools.common.clear");
      value8.text = value9;
      const value10 = get_p[11];
      value8.onPress = value10;
      value7[1] = value8;
      Reflect.apply(get_alert, get_Alert, [value3, value4, value7]);
      return void 0;
    }, env);
  }

  // F26618
  function make26618(env) {
    return H.capture(function fn26618(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      r7 = H.scope(env);
      r2 = arg1;
      r7[0] = r2;
      r3 = env.p;
      r8 = r3[6];
      r5 = r8.jsxs;
      r4 = r3[3];
      r4 = r4.View;
      r10 = r8.jsx;
      r12 = r3[0];
      r11 = r3[1];
      r6 = r11[10];
      r1 = void 0;
      r6 = Reflect.apply(r12, r1, [r6]);
      r9 = r6.PanelSection;
      r6 = {title: null};
      r17 = r2.title;
      r13 = r2.rows;
      r16 = r13.length;
      r13 = globalThis;
      r13 = H.globalValue("HermesInternal");
      r15 = r13.concat;
      r14 = " · ";
      r13 = "";
      r13 = Reflect.apply(r15, r13, [r17, r14, r16]);
      r6.title = r13;
      r9 = Reflect.apply(r10, r1, [r9, r6]);
      r6 = [];
      r6[0] = r9;
      r9 = r2.rows;
      r9 = r9.length;
      r0 = 0;
      if (!(r9 === r0)) {
        r10 = r2.rows;
        r9 = r10.map;
        r7 = make33820(r7);
        r7 = Reflect.apply(r9, r10, [r7]);
      } else {
        r10 = env;
        r9 = r8.jsx;
        r3 = r3[4];
        r8 = r3.default;
        r3 = {style: null, children: null};
        r11 = r11[10];
        r11 = Reflect.apply(r12, r1, [r11]);
        r11 = r11.panelStyles;
        r12 = r11.hint;
        r11 = [];
        r11[0] = r12;
        r12 = {color: null};
        r13 = r10[0];
        r13 = r13.textMuted;
        r12.color = r13;
        r11[1] = r12;
        r3.style = r11;
        r11 = r10[1];
        r10 = "browser.devtools.common.empty";
        r10 = Reflect.apply(r11, r1, [r10]);
        r3.children = r10;
        r7 = Reflect.apply(r9, r1, [r8, r3]);
      }
      r3 = {children: null};
      r6[1] = r7;
      r3.children = r6;
      r2 = r2.kind;
      r2 = Reflect.apply(r5, r1, [r4, r3, r2]);
      return r2;
    }, env);
  }

  // F33820
  function make33820(env) {
    return H.capture(function fn33820(arg1) {
      const value = env.p.p;
      const value2 = value[6];
      const get_jsx = value2.jsx;
      const value3 = value[8];
      const value4 = {row: null, onDelete: null};
      value4.row = arg1;
      const get_p = env.p;
      const value5 = get_p[3];
      value4.onDelete = value5;
      const value6 = env[0];
      const get_kind = value6.kind;
      const get_key = arg1.key;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value7 = Reflect.apply(get_concat, "", [get_kind, ":", get_key]);
      return get_jsx(value3, value4, value7);
    }, env);
  }

  return make2306(void 0);
};
