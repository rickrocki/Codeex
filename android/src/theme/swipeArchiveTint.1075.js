// Metro 1075 · swipeArchiveTint
module.exports = function(H) {
  // F1076
  function make1076(env) {
    return H.capture(function module1075(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      r6 = metroRequire;
      r4 = exports;
      r5 = dependencies;
      r3 = globalThis;
      r9 = H.globalValue("Object");
      r8 = r9.defineProperty;
      r7 = "__esModule";
      r3 = {value: true};
      r3 = Reflect.apply(r8, r9, [r4, r7, r3]);
      r1 = void 0;
      r4.colors = r1;
      r4.overlay = r1;
      r4.swipeArchiveTint = r1;
      r3 = {background: null, sidebarBackground: null, headerBg: null, border: "rgba(255,255,255,0.08)", cardBg: null, surface: null, imageSkeleton: null, sunkenBg: null, innerBlockBg: null, primary: "#4176e6", reasoningEffortLow: "#4d93f8", reasoningEffortHigh: "#9333ea", reasoningEffortMax: "#4c1d95", reasoningEffortTextMax: "#8b5cf6", reasoningEffortGlow: "#a855f7", reasoningEffortStar: "#f5f3ff", reasoningEnergyStart: "#3b1178", reasoningEnergyMid: "#6d28d9", reasoningEnergyHigh: "#9333ea", reasoningEnergyEnd: "#c084fc", accentButton: "#679efe", accent: "#679efe", searchHit: "rgba(103,158,254,0.12)", searchHitCurrent: "rgba(103,158,254,0.24)", selection: "rgba(103,158,254,0.32)", deepDiving: "#7d9ade", deepDivingShimmer: "#8abcfe", text: "#f9fafb", textSecondary: "#adb2b8", textMuted: "#81858c", placeholder: "#81858c", danger: "#f25a5a", error: "#f25a5a", warn: "#f59e0b", warnYellow: "#eab308", errorBg: "rgba(242,90,90,0.12)", white: "#ffffff", solidBlack: "#000000", brandTileBg: "#000000", success: "#22c55e", brandDot: "#4d9fff", badgeBg: "#1f3a52", badgeText: "#5aa9ff", releaseTagBg: "rgba(103,158,254,0.12)", releaseTagText: "#8abcfe", successBannerBg: "#1f3327", successBannerBorder: "#2d4a35", successBannerText: "#6fdd92", menuItemText: "#e8eaed", menuHairline: "#33353d", errorSoft: "#ff8f88", errorSoftBg: "rgba(255,60,55,0.12)", attention: "#d99a2b", planChipBg: "rgba(245,158,11,0.16)", planChipText: "#f59e0b", markBg: "rgba(217,154,43,0.24)", chartSystem: "#adb2b8", chartTools: "#a78bfa", chartMessages: "#4d93f8", menuBg: null, menuBorder: "rgba(255,255,255,0.12)", inputBg: null, edgeRailBg: "rgba(10,10,12,0.92)", edgeRailBorder: "rgba(255,255,255,0.08)", edgeRailText: "#ffffff", edgeRailMuted: "#8b8f96", edgeRingToken: "#f97316", edgeRingTask: "#22c55e", edgeRingUsage: "#eab308"};
      r7 = r5[0];
      r7 = Reflect.apply(r6, r1, [r7]);
      r7 = r7.depth;
      r7 = r7.dark;
      r7 = r7.base;
      r3.background = r7;
      r7 = r5[0];
      r7 = Reflect.apply(r6, r1, [r7]);
      r7 = r7.depth;
      r7 = r7.dark;
      r7 = r7.sunken;
      r3.sidebarBackground = r7;
      r7 = r5[0];
      r7 = Reflect.apply(r6, r1, [r7]);
      r7 = r7.depth;
      r7 = r7.dark;
      r7 = r7.card;
      r3.headerBg = r7;
      r7 = r5[0];
      r7 = Reflect.apply(r6, r1, [r7]);
      r7 = r7.depth;
      r7 = r7.dark;
      r7 = r7.card;
      r3.cardBg = r7;
      r7 = r5[0];
      r7 = Reflect.apply(r6, r1, [r7]);
      r7 = r7.depth;
      r7 = r7.dark;
      r7 = r7.float;
      r3.surface = r7;
      r7 = r5[0];
      r7 = Reflect.apply(r6, r1, [r7]);
      r7 = r7.depth;
      r7 = r7.dark;
      r7 = r7.under;
      r3.imageSkeleton = r7;
      r7 = r5[0];
      r7 = Reflect.apply(r6, r1, [r7]);
      r7 = r7.depth;
      r7 = r7.dark;
      r7 = r7.sunken;
      r3.sunkenBg = r7;
      r7 = r5[0];
      r7 = Reflect.apply(r6, r1, [r7]);
      r7 = r7.depth;
      r7 = r7.dark;
      r7 = r7.under;
      r3.innerBlockBg = r7;
      r7 = r5[0];
      r7 = Reflect.apply(r6, r1, [r7]);
      r7 = r7.depth;
      r7 = r7.dark;
      r7 = r7.float;
      r3.menuBg = r7;
      r5 = r5[0];
      r5 = Reflect.apply(r6, r1, [r5]);
      r5 = r5.depth;
      r5 = r5.dark;
      r5 = r5.card;
      r3.inputBg = r5;
      r4.colors = r3;
      r6 = [];
      r3 = {code: "(function swipeArchiveTint_colorsTs1(progress){const p=progress<0?0:progress>1?1:progress;return\"rgba(242, 90, 90, \"+(0.06+0.22*p).toFixed(3)+\")\";})"};
      r6[0] = r3;
      r5 = r6;
      r3 = H.begin(r5);
      step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
      r5 = r3;
      r2 = r5 === r1;
      r5 = void 0;
      if (!(r2)) {
        r5 = r6;
      }
      if (!(r2)) {
        H.close(r3, false);
      }
      r3 = make21176(r1);
      r0 = 12587671083537.0;
      r3.__workletHash = r0;
      r3.__initData = r5;
      r4.swipeArchiveTint = r3;
      r3 = {dim: "rgba(0,0,0,0.5)", dimMedium: "rgba(0,0,0,0.45)", loading: "rgba(22,23,27,0.7)"};
      r4.overlay = r3;
      return r1;
    }, env);
  }

  // F21176 · swipeArchiveTint
  function make21176(env) {
    return H.capture(function swipeArchiveTint(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = arg1;
      r3 = 0;
      r2 = r5 < r3;
      if (!(r2)) {
        r4 = 1;
        r2 = r5 > r4;
        if (!(r2)) {
          r4 = r5;
        }
        r3 = r4;
      }
      r0 = 0.22;
      r1 = r0 * r3;
      r0 = 0.06;
      r1 = r0 + r1;
      r3 = r1.toFixed;
      r0 = 3;
      r6 = Reflect.apply(r3, r1, [r0]);
      r3 = globalThis;
      r3 = H.globalValue("HermesInternal");
      r5 = r3.concat;
      r4 = ")";
      r3 = "rgba(242, 90, 90, ";
      r3 = Reflect.apply(r5, r3, [r6, r4]);
      return r3;
    }, env);
  }

  return make1076(void 0);
};
