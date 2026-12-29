// Metro 1079 · useTheme
module.exports = function(H) {
  // F1080
  function make1080(env) {
    return H.capture(function module1079(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make8023(scope);
      scope[6] = make8024(scope);
      scope[9] = make8026(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ThemeProvider = make8025(scope);
      exports.lightColors = void 0;
      exports.useTheme = make8027(scope);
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
      scope[4] = imported4;
      const value7 = {background: null, sidebarBackground: null, headerBg: null, border: "rgba(17,17,17,0.10)", cardBg: null, surface: null, imageSkeleton: null, sunkenBg: null, innerBlockBg: null, primary: "#2f6feb", reasoningEffortLow: "#4d93f8", reasoningEffortHigh: "#9333ea", reasoningEffortMax: "#4c1d95", reasoningEffortTextMax: "#8b5cf6", reasoningEffortGlow: "#a855f7", reasoningEffortStar: "#ffffff", reasoningEnergyStart: "#3b1178", reasoningEnergyMid: "#6d28d9", reasoningEnergyHigh: "#9333ea", reasoningEnergyEnd: "#c084fc", accentButton: "#4d6bfe", accent: "#4d6bfe", searchHit: "rgba(77,107,254,0.10)", searchHitCurrent: "rgba(77,107,254,0.22)", selection: "rgba(77,107,254,0.26)", deepDiving: "#345eba", deepDivingShimmer: "#243d80", text: "#111111", textSecondary: "#555555", textMuted: "#6b7078", placeholder: "#8b9098", danger: "#c62828", error: "#c62828", warn: "#b45309", warnYellow: "#eab308", errorBg: "rgba(198,40,40,0.10)", white: "#ffffff", solidBlack: "#000000", brandTileBg: "#ffffff", success: "#1a7f37", brandDot: "#4d6bfe", badgeBg: "#e4edfd", badgeText: "#2563c7", releaseTagBg: "rgba(77,107,254,0.10)", releaseTagText: "#2563c7", menuItemText: "#111111", menuHairline: "rgba(17,17,17,0.14)", errorSoft: "#c62828", errorSoftBg: "rgba(198,40,40,0.10)", attention: "#b45309", planChipBg: "rgba(180,83,9,0.12)", planChipText: "#8a5a00", markBg: "rgba(217,154,43,0.24)", chartSystem: "#6b7078", chartTools: "#7c3aed", chartMessages: "#2f6feb", menuBg: null, menuBorder: "rgba(17,17,17,0.12)", inputBg: null, successBannerBg: "#e8f5eb", successBannerBorder: "#c5e5cc", successBannerText: "#1a7f37", edgeRailBg: "rgba(10,10,12,0.92)", edgeRailBorder: "rgba(255,255,255,0.08)", edgeRailText: "#ffffff", edgeRailMuted: "#8b8f96", edgeRingToken: "#f97316", edgeRingTask: "#22c55e", edgeRingUsage: "#eab308"};
      const value8 = dependencies[5];
      const imported5 = metroRequire(value8);
      const get_depth = imported5.depth;
      const get_light = get_depth.light;
      const get_base = get_light.base;
      value7.background = get_base;
      const value9 = dependencies[5];
      const imported6 = metroRequire(value9);
      const get_depth2 = imported6.depth;
      const get_light2 = get_depth2.light;
      const get_card = get_light2.card;
      value7.sidebarBackground = get_card;
      const value10 = dependencies[5];
      const imported7 = metroRequire(value10);
      const get_depth3 = imported7.depth;
      const get_light3 = get_depth3.light;
      const get_card2 = get_light3.card;
      value7.headerBg = get_card2;
      const value11 = dependencies[5];
      const imported8 = metroRequire(value11);
      const get_depth4 = imported8.depth;
      const get_light4 = get_depth4.light;
      const get_card3 = get_light4.card;
      value7.cardBg = get_card3;
      const value12 = dependencies[5];
      const imported9 = metroRequire(value12);
      const get_depth5 = imported9.depth;
      const get_light5 = get_depth5.light;
      const get_sunken = get_light5.sunken;
      value7.surface = get_sunken;
      const value13 = dependencies[5];
      const imported10 = metroRequire(value13);
      const get_depth6 = imported10.depth;
      const get_light6 = get_depth6.light;
      const get_under = get_light6.under;
      value7.imageSkeleton = get_under;
      const value14 = dependencies[5];
      const imported11 = metroRequire(value14);
      const get_depth7 = imported11.depth;
      const get_light7 = get_depth7.light;
      const get_sunken2 = get_light7.sunken;
      value7.sunkenBg = get_sunken2;
      const value15 = dependencies[5];
      const imported12 = metroRequire(value15);
      const get_depth8 = imported12.depth;
      const get_light8 = get_depth8.light;
      const get_sunken3 = get_light8.sunken;
      value7.innerBlockBg = get_sunken3;
      const value16 = dependencies[5];
      const imported13 = metroRequire(value16);
      const get_depth9 = imported13.depth;
      const get_light9 = get_depth9.light;
      const get_float = get_light9.float;
      value7.menuBg = get_float;
      const value17 = dependencies[5];
      const imported14 = metroRequire(value17);
      const get_depth10 = imported14.depth;
      const get_light10 = get_depth10.light;
      const get_card4 = get_light10.card;
      value7.inputBg = get_card4;
      exports.lightColors = value7;
      scope[7] = value7;
      const value18 = {mode: "light", colors: null, loaded: false, preference: "auto", toggle: null, setPreference: null};
      value18.colors = value7;
      value18.toggle = make8028(void 0);
      value18.setPreference = make8029(void 0);
      const get_createContext = value4.createContext;
      const value19 = get_createContext(value18);
      scope[8] = value19;
      return void 0;
    }, env);
  }

  // F8023 · systemTheme
  function make8023(env) {
    return H.capture(function systemTheme() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[0];
      r1 = r2[1];
      r1 = r1[4];
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r1]);
      r1 = r1.nativeStartupTheme;
      r1 = Reflect.apply(r1, r0, []);
      r0 = null;
      if (!(!(r1 === r0))) {
        r2 = r2[3];
        r3 = r2.Appearance;
        r2 = r3.getColorScheme;
        r4 = Reflect.apply(r2, r3, []);
        r2 = "light";
        r3 = "dark";
        if (!(!(r4 === r3))) {
          r2 = r3;
        }
        return r2;
      }
      return r1;
    }, env);
  }

  // F8024 · initialPreference
  function make8024(env) {
    return H.capture(function initialPreference() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[4];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r1 = r1.nativeStartupPreference;
      r1 = Reflect.apply(r1, r0, []);
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = "auto";
      }
      return r1;
    }, env);
  }

  // F8025 · ThemeProvider
  function make8025(env) {
    return H.capture(function ThemeProvider(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r8 = r6[0];
            r5 = r6[1];
            r7 = r5[6];
            r1 = void 0;
            r7 = Reflect.apply(r8, r1, [r7]);
            r7 = r7.c;
            r0 = 31;
            r7 = Reflect.apply(r7, r1, [r0]);
            r9 = arg1;
            r9 = r9.children;
            r12 = r6[2];
            r11 = r12.useState;
            r10 = r6[5];
            r11 = Reflect.apply(r11, r1, [r10]);
            r15 = r11;
            r10 = H.begin(r15);
            r11 = r15;
            step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
            r13 = r10;
            r2 = r13 === r1;
            r14 = void 0;
            if (r2) { block = 89; continue; }
            r14 = r11;
          case 89:
            r11 = H.scope(env);
            r11[0] = r14;
            r13 = void 0;
            if (r2) { block = 126; continue; }
            step = H.next(r10); if (step) { r15 = step.value; } else { r10 = r15 = void 0; };
            r16 = r10;
            r3 = r16 === r1;
            r13 = void 0;
            r2 = r3;
            if (r3) { block = 126; continue; }
            r13 = r15;
            r2 = r3;
          case 126:
            r11[1] = r13;
            if (r2) { block = 136; continue; }
            H.close(r10, false);
          case 136:
            r13 = r12.useState;
            r10 = r6[6];
            r13 = Reflect.apply(r13, r1, [r10]);
            r16 = r13;
            r10 = H.begin(r16);
            r13 = r16;
            step = H.next(r10); if (step) { r15 = step.value; } else { r10 = r15 = void 0; };
            r13 = r10;
            r2 = r13 === r1;
            r13 = void 0;
            if (r2) { block = 178; continue; }
            r13 = r15;
          case 178:
            r11[2] = r13;
            r15 = void 0;
            if (r2) { block = 212; continue; }
            step = H.next(r10); if (step) { r16 = step.value; } else { r10 = r16 = void 0; };
            r17 = r10;
            r3 = r17 === r1;
            r15 = void 0;
            r2 = r3;
            if (r3) { block = 212; continue; }
            r15 = r16;
            r2 = r3;
          case 212:
            r11[3] = r15;
            if (r2) { block = 222; continue; }
            H.close(r10, false);
          case 222:
            r10 = r5[7];
            r10 = Reflect.apply(r8, r1, [r10]);
            r10 = r10.useReduceMotionPreference;
            r15 = Reflect.apply(r10, r1, []);
            r11[4] = r15;
            r10 = r12.useRef;
            r2 = false;
            r10 = Reflect.apply(r10, r1, [r2]);
            r11[5] = r10;
            r10 = r12.useState;
            r0 = 0;
            r16 = Reflect.apply(r10, r1, [r0]);
            r17 = r16;
            r10 = H.begin(r17);
            r16 = r17;
            step = H.next(r10); if (step) { r16 = step.value; } else { r10 = r16 = void 0; };
            r18 = r10;
            r3 = r18 === r1;
            r18 = void 0;
            if (r3) { block = 301; continue; }
            r18 = r16;
          case 301:
            r16 = void 0;
            if (r3) { block = 331; continue; }
            step = H.next(r10); if (step) { r17 = step.value; } else { r10 = r17 = void 0; };
            r19 = r10;
            r4 = r19 === r1;
            r16 = void 0;
            r3 = r4;
            if (r4) { block = 331; continue; }
            r16 = r17;
            r3 = r4;
          case 331:
            r11[6] = r16;
            if (r3) { block = 341; continue; }
            H.close(r10, false);
          case 341:
            r10 = r12.useRef;
            r10 = Reflect.apply(r10, r1, [r2]);
            r11[7] = r10;
            r10 = r12.useRef;
            r10 = Reflect.apply(r10, r1, [r2]);
            r11[8] = r10;
            r10 = r12.useRef;
            r2 = null;
            r10 = Reflect.apply(r10, r1, [r2]);
            r11[9] = r10;
            r10 = r12.useRef;
            r10 = Reflect.apply(r10, r1, [r2]);
            r11[10] = r10;
            r10 = r7[0];
            if (!(r10 === r13)) { block = 417; continue; }
            r17 = r7[1];
            r16 = r7[2];
            block = 454; continue;
          case 417:
            r10 = make21177(r11);
            r19 = [];
            r19[0] = r13;
            r7[r0] = r13;
            r0 = 1;
            r7[r0] = r10;
            r0 = 2;
            r7[r0] = r19;
            r16 = r19;
            r17 = r10;
          case 454:
            r10 = r12.useEffect;
            r10 = Reflect.apply(r10, r1, [r17, r16]);
            r10 = r12.useRef;
            r10 = Reflect.apply(r10, r1, [r2]);
            r11[11] = r10;
            r10 = r7[3];
            if (!(r10 === r13)) { block = 493; continue; }
            r17 = r7[4];
            block = 515; continue;
          case 493:
            r10 = make21178(r11);
            r0 = 3;
            r7[r0] = r13;
            r0 = 4;
            r7[r0] = r10;
            r17 = r10;
          case 515:
            r10 = r7[5];
            if (!(r10 === r18)) { block = 545; continue; }
            r10 = r7[6];
            if (!(r10 === r14)) { block = 545; continue; }
            r10 = r7[7];
            if (!(r10 === r13)) { block = 545; continue; }
            r16 = r7[8];
            block = 592; continue;
          case 545:
            r10 = [];
            r10[0] = r13;
            r10[1] = r14;
            r10[2] = r18;
            r0 = 5;
            r7[r0] = r18;
            r0 = 6;
            r7[r0] = r14;
            r0 = 7;
            r7[r0] = r13;
            r0 = 8;
            r7[r0] = r10;
            r16 = r10;
          case 592:
            r10 = r12.useEffect;
            r10 = Reflect.apply(r10, r1, [r17, r16]);
            r18 = r7[9];
            r10 = globalThis;
            r19 = H.globalValue("Symbol");
            r16 = r19.for;
            r17 = "react.memo_cache_sentinel";
            r16 = Reflect.apply(r16, r19, [r17]);
            if (r18 === r16) { block = 639; continue; }
            r20 = r7[9];
            block = 654; continue;
          case 639:
            r16 = make21179(r11);
            r0 = 9;
            r7[r0] = r16;
            r20 = r16;
          case 654:
            r11[12] = r20;
            r18 = r7[10];
            r19 = H.globalValue("Symbol");
            r16 = r19.for;
            r16 = Reflect.apply(r16, r19, [r17]);
            if (r18 === r16) { block = 688; continue; }
            r19 = r7[10];
            block = 703; continue;
          case 688:
            r16 = make21180(r11);
            r0 = 10;
            r7[r0] = r16;
            r19 = r16;
          case 703:
            r16 = r7[11];
            if (!(r16 === r14)) { block = 717; continue; }
            r18 = r7[12];
            block = 746; continue;
          case 717:
            r16 = [];
            r16[0] = r14;
            r16[1] = r20;
            r0 = 11;
            r7[r0] = r14;
            r0 = 12;
            r7[r0] = r16;
            r18 = r16;
          case 746:
            r16 = r12.useEffect;
            r16 = Reflect.apply(r16, r1, [r19, r18]);
            r18 = r7[13];
            r19 = H.globalValue("Symbol");
            r16 = r19.for;
            r16 = Reflect.apply(r16, r19, [r17]);
            if (r18 === r16) { block = 791; continue; }
            r18 = r7[13];
            r16 = r7[14];
            block = 820; continue;
          case 791:
            r19 = make21181(r11);
            r20 = [];
            r0 = 13;
            r7[r0] = r19;
            r0 = 14;
            r7[r0] = r20;
            r16 = r20;
            r18 = r19;
          case 820:
            r12 = r12.useEffect;
            r12 = Reflect.apply(r12, r1, [r18, r16]);
            r12 = r7[15];
            r16 = H.globalValue("Symbol");
            r10 = r16.for;
            r10 = Reflect.apply(r10, r16, [r17]);
            if (r12 === r10) { block = 861; continue; }
            r10 = r7[15];
            block = 876; continue;
          case 861:
            r12 = make21182(r11);
            r0 = 15;
            r7[r0] = r12;
            r10 = r12;
          case 876:
            r11[13] = r10;
            r10 = r7[16];
            if (!(r10 === r14)) { block = 902; continue; }
            r10 = r7[17];
            if (!(r10 === r15)) { block = 902; continue; }
            r12 = r7[18];
            block = 931; continue;
          case 902:
            r10 = make21183(r11);
            r0 = 16;
            r7[r0] = r14;
            r0 = 17;
            r7[r0] = r15;
            r0 = 18;
            r7[r0] = r10;
            r12 = r10;
          case 931:
            r11[14] = r12;
            r10 = r7[19];
            if (!(r10 === r14)) { block = 957; continue; }
            r10 = r7[20];
            if (!(r10 === r12)) { block = 957; continue; }
            r10 = r7[21];
            block = 986; continue;
          case 957:
            r11 = make21184(r11);
            r0 = 19;
            r7[r0] = r14;
            r0 = 20;
            r7[r0] = r12;
            r0 = 21;
            r7[r0] = r11;
            r10 = r11;
          case 986:
            r11 = "light";
            if (r14 === r11) { block = 1010; continue; }
            r5 = r5[10];
            r5 = Reflect.apply(r8, r1, [r5]);
            r11 = r5.colors;
            block = 1014; continue;
          case 1010:
            r11 = r6[7];
          case 1014:
            r5 = r7[22];
            if (!(r5 === r14)) { block = 1060; continue; }
            r5 = r7[23];
            if (!(r5 === r13)) { block = 1060; continue; }
            r5 = r7[24];
            if (!(r5 === r12)) { block = 1060; continue; }
            r5 = r7[25];
            if (!(r5 === r11)) { block = 1060; continue; }
            r5 = r7[26];
            if (!(r5 === r10)) { block = 1060; continue; }
            r8 = r7[27];
            block = 1135; continue;
          case 1060:
            r5 = {mode: null, colors: null, loaded: true, preference: null, setPreference: null, toggle: null};
            r5.mode = r14;
            r5.colors = r11;
            r5.preference = r13;
            r5.setPreference = r12;
            r5.toggle = r10;
            r0 = 22;
            r7[r0] = r14;
            r0 = 23;
            r7[r0] = r13;
            r0 = 24;
            r7[r0] = r12;
            r0 = 25;
            r7[r0] = r11;
            r0 = 26;
            r7[r0] = r10;
            r0 = 27;
            r7[r0] = r5;
            r8 = r5;
          case 1135:
            r5 = r7[28];
            if (!(r5 === r9)) { block = 1157; continue; }
            r5 = r7[29];
            if (!(r5 === r8)) { block = 1157; continue; }
            r5 = r7[30];
            block = 1220; continue;
          case 1157:
            r10 = r6[4];
            r11 = r10.jsx;
            r6 = r6[8];
            r10 = r6.Provider;
            r6 = {value: null, children: null};
            r6.value = r8;
            r6.children = r9;
            r6 = Reflect.apply(r11, r1, [r10, r6]);
            r0 = 28;
            r7[r0] = r9;
            r0 = 29;
            r7[r0] = r8;
            r0 = 30;
            r7[r0] = r6;
            r5 = r6;
          case 1220:
            return r5;
        }
      }
    }, env);
  }

  // F8026 · _temp
  function make8026(env) {
    return H.capture(function _temp(arg1) {
      return arg1 + 1;
    }, env);
  }

  // F8027 · useTheme
  function make8027(env) {
    return H.capture(function useTheme() {
      const value = env[2];
      const get_useContext = value.useContext;
      const value2 = env[8];
      return get_useContext(value2);
    }, env);
  }

  // F8028 · toggle
  function make8028(env) {
    return H.capture(function toggle() {
      return void 0;
    }, env);
  }

  // F8029 · setPreference
  function make8029(env) {
    return H.capture(function setPreference() {
      return void 0;
    }, env);
  }

  // F21177 · t1
  function make21177(env) {
    return H.capture(function t1() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env.p;
      r1 = r1[3];
      r4 = r1.Appearance;
      r3 = r4.addChangeListener;
      r0 = null;
      r0 = r3 == r0;
      r2 = void 0;
      if (!(r0)) {
        r1 = env;
        r1 = make31073(r1);
        r2 = Reflect.apply(r3, r4, [r1]);
      }
      r1 = H.scope(env);
      r1[0] = r2;
      r1 = make31074(r1);
      return r1;
    }, env);
  }

  // F21178 · t3
  function make21178(env) {
    return H.capture(function t3() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[5];
      r2 = r2.current;
      if (!(r2)) {
        r2 = r1[2];
        r3 = "auto";
        if (!(r2 === r3)) {
          r3 = r2;
        }
        r1 = r1[11];
        r2 = r1.current;
        if (!(r2 === r3)) {
          r1.current = r3;
          r1 = env.p;
          r1 = r1[3];
          r2 = r1.Appearance;
          r1 = r2.setColorScheme;
          r0 = null;
          if (!(r1 == r0)) {
            r1 = Reflect.apply(r1, r2, [r3]);
          }
          r0 = void 0;
          return r0;
        }
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F21179 · t5
  function make21179(env) {
    return H.capture(function t5() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = r1[9];
      r3 = r2.current;
      if (r3) {
        r3 = globalThis;
        r4 = H.globalValue("clearTimeout");
        r3 = r2.current;
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r0 = null;
        r2.current = r0;
      }
      r2 = r1[7];
      r0 = false;
      r2.current = r0;
      r2 = r1[5];
      r2.current = r0;
      r2 = r1[6];
      r1 = env.p;
      r1 = r1[9];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F21180 · t6
  function make21180(env) {
    return H.capture(function t6() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r3 = r2[8];
      r1 = r3.current;
      if (!(r1)) {
        r0 = void 0;
        return r0;
      }
      r1 = H.scope(env);
      r0 = false;
      r3.current = r0;
      r3 = globalThis;
      r3 = H.globalValue("requestAnimationFrame");
      r0 = void 0;
      r2 = make31075(r2);
      r2 = Reflect.apply(r3, r0, [r2]);
      r1[0] = r2;
      r1 = make31076(r1);
      return r1;
    }, env);
  }

  // F21181 · t8
  function make21181(env) {
    return H.capture(function t8() {
      return make31077(env);
    }, env);
  }

  // F21182 · t10
  function make21182(env) {
    return H.capture(function t10(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = r1[10];
      r3 = r2.current;
      r0 = null;
      r2.current = r0;
      if (r3) {
        r2 = env.p;
        r4 = r2[0];
        r2 = r2[1];
        r2 = r2[4];
        r0 = void 0;
        r2 = Reflect.apply(r4, r0, [r2]);
        r2 = r2.persistThemePreference;
        r2 = Reflect.apply(r2, r0, [r3]);
        r2 = r1[3];
        r2 = Reflect.apply(r2, r0, [r3]);
      }
      r2 = arg1;
      r1 = r1[1];
      r0 = void 0;
      r1 = Reflect.apply(r1, r0, [r2]);
      return r0;
    }, env);
  }

  // F21183 · t11
  function make21183(env) {
    return H.capture(function t11(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r5 = arg1;
      r2 = "auto";
      r3 = r5;
      if (!(!(r3 === r2))) {
        r2 = env.p;
        r2 = r2[3];
        r4 = r2.Appearance;
        r2 = r4.getColorScheme;
        r6 = Reflect.apply(r2, r4, []);
        r2 = "light";
        r4 = "dark";
        if (!(!(r6 === r4))) {
          r2 = r4;
        }
        r3 = r2;
      }
      r2 = env;
      r4 = H.scope(env);
      r4[0] = r3;
      r6 = r2[0];
      if (!(r3 === r6)) {
        r9 = arg2;
        r6 = env.p;
        r8 = r6[0];
        r6 = r6[1];
        r7 = r6[9];
        r0 = void 0;
        r7 = Reflect.apply(r8, r0, [r7]);
        r7 = r7.revealOriginOf;
        r7 = Reflect.apply(r7, r0, [r9]);
        r9 = r6[9];
        r9 = Reflect.apply(r8, r0, [r9]);
        r11 = r9.shouldRevealTheme;
        r10 = {origin: null, nativeAvailable: null, reduceMotion: null, busy: null};
        r10.origin = r7;
        r9 = r6[8];
        r9 = Reflect.apply(r8, r0, [r9]);
        r9 = r9.themeRevealNativeAvailable;
        r9 = Reflect.apply(r9, r0, []);
        r10.nativeAvailable = r9;
        r9 = r2[4];
        r10.reduceMotion = r9;
        r9 = r2[7];
        r12 = r9.current;
        r10.busy = r12;
        r10 = Reflect.apply(r11, r0, [r10]);
        if (!(r10)) {
          r10 = r9.current;
          if (!(r10)) {
            r10 = r2[10];
            r10.current = r5;
            r10 = r2[13];
            r10 = Reflect.apply(r10, r0, [r3]);
            return r0;
          }
          return r0;
        }
        r1 = true;
        r9.current = r1;
        r9 = r2[10];
        r9.current = r5;
        r6 = r6[8];
        r6 = Reflect.apply(r8, r0, [r6]);
        r6 = r6.prepareThemeReveal;
        r7 = Reflect.apply(r6, r0, [r7]);
        r6 = r7.then;
        r4 = make31078(r4);
        r4 = Reflect.apply(r6, r7, [r4]);
        return r0;
      }
      r4 = r2[7];
      r4 = r4.current;
      r0 = void 0;
      if (!(r4)) {
        r4 = r2[10];
        r4.current = r5;
        r2 = r2[13];
        r2 = Reflect.apply(r2, r0, [r3]);
        return r0;
      }
      return r0;
    }, env);
  }

  // F21184 · t12
  function make21184(env) {
    return H.capture(function t12(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r3 = r1[14];
      r1 = r1[0];
      r2 = "light";
      if (!(!(r1 === r2))) {
        r2 = "dark";
      }
      r1 = arg1;
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r2, r1]);
      return r0;
    }, env);
  }

  // F31073
  function make31073(env) {
    return H.capture(function fn31073(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r1 = arg1;
      r4 = r1.colorScheme;
      r3 = r2[2];
      r1 = "auto";
      if (!(!(r3 === r1))) {
        r3 = "light";
        r1 = "dark";
        if (!(!(r4 === r1))) {
          r3 = r1;
        }
        r1 = H.scope(null);
        r1[0] = r3;
        r2 = r2[1];
        r0 = void 0;
        r1 = make36209(r1);
        r1 = Reflect.apply(r2, r0, [r1]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F31074
  function make31074(env) {
    return H.capture(function fn31074() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r3 = r1[0];
      r0 = null;
      r0 = r3 == r0;
      r1 = void 0;
      if (!(r0)) {
        r2 = r3.remove;
        r1 = Reflect.apply(r2, r3, []);
      }
      return r1;
    }, env);
  }

  // F31075
  function make31075(env) {
    return H.capture(function fn31075() {
      const value = env[9];
      const global_setTimeout = H.globalValue("setTimeout");
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[9];
      const value5 = value2(value4);
      const get_THEME_REVEAL_WATCHDOG_MS = value5.THEME_REVEAL_WATCHDOG_MS;
      const value6 = make36210(env);
      const value7 = global_setTimeout(value6, get_THEME_REVEAL_WATCHDOG_MS);
      value.current = value7;
      const value8 = value3[8];
      const value9 = value2(value8);
      const get_playThemeReveal = value9.playThemeReveal;
      const value10 = value3[9];
      const value11 = value2(value10);
      const get_THEME_REVEAL_DURATION_MS = value11.THEME_REVEAL_DURATION_MS;
      const value12 = get_playThemeReveal(get_THEME_REVEAL_DURATION_MS);
      const get_then = value12.then;
      const value13 = make36211(env);
      Reflect.apply(get_then, value12, [value13]);
      return void 0;
    }, env);
  }

  // F31076
  function make31076(env) {
    return H.capture(function fn31076() {
      const global_cancelAnimationFrame = H.globalValue("cancelAnimationFrame");
      const value = env[0];
      return global_cancelAnimationFrame(value);
    }, env);
  }

  // F31077
  function make31077(env) {
    return H.capture(function fn31077() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = r1[9];
      r3 = r2.current;
      if (r3) {
        r3 = globalThis;
        r4 = H.globalValue("clearTimeout");
        r3 = r2.current;
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
      }
      r0 = null;
      r2.current = r0;
      r1 = r1[7];
      r1 = r1.current;
      if (r1) {
        r1 = env.p;
        r2 = r1[0];
        r1 = r1[1];
        r1 = r1[8];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
        r1 = r1.cancelThemeReveal;
        r1 = Reflect.apply(r1, r0, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F31078
  function make31078(env) {
    return H.capture(function fn31078(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = env.p;
      r3 = arg1;
      if (!(r3)) {
        r3 = r2[7];
        r0 = false;
        r3.current = r0;
        r4 = r2[13];
        r3 = r1[0];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        return r0;
      }
      r3 = r2[5];
      r0 = true;
      r3.current = r0;
      r3 = r2[8];
      r3.current = r0;
      r2 = r2[13];
      r1 = r1[0];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F36209
  function make36209(env) {
    return H.capture(function fn36209(arg1) {
      var r0, r1;
      r1 = arg1;
      r0 = env;
      r0 = r0[0];
      if (!(!(r1 === r0))) {
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F36210
  function make36210(env) {
    return H.capture(function fn36210() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[8];
      const value4 = value(value3);
      const get_cancelThemeReveal = value4.cancelThemeReveal;
      get_cancelThemeReveal();
      const value5 = env[12];
      value5();
      return void 0;
    }, env);
  }

  // F36211
  function make36211(env) {
    return H.capture(function fn36211() {
      const value = env[12];
      return value();
    }, env);
  }

  return make1080(void 0);
};
