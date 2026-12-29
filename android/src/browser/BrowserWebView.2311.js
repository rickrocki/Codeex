// Metro 2311 · BrowserWebView
module.exports = function(H) {
  // F2312
  function make2312(env) {
    return H.capture(function module2311(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r4 = H.scope(env);
      r9 = metroRequire;
      r4[0] = r9;
      r5 = exports;
      r6 = dependencies;
      r4[1] = r6;
      r1 = void 0;
      r3 = make16205(r1);
      r4[5] = r3;
      r3 = make16206(r4);
      r4[7] = r3;
      r3 = make16207(r1);
      r4[8] = r3;
      r3 = make16208(r4);
      r4[16] = r3;
      r7 = globalThis;
      r12 = H.globalValue("Object");
      r11 = r12.defineProperty;
      r10 = "__esModule";
      r8 = {value: true};
      r8 = Reflect.apply(r11, r12, [r5, r10, r8]);
      r5.BrowserWebView = r1;
      r5.SHARED_CRASH_STEP_MS = r1;
      r5.SHARED_CRASH_WINDOW_MS = r1;
      r5.TEXT_SELECTION_KIND = r1;
      r8 = make16209(r1);
      r5.suppressionScript = r8;
      r5.textSelectionOf = r3;
      r3 = r6[0];
      r10 = Reflect.apply(r9, r1, [r3]);
      r8 = r10.default;
      r3 = r6[1];
      r3 = Reflect.apply(r9, r1, [r3]);
      r3 = Reflect.apply(r8, r10, [r3]);
      r4[2] = r3;
      r8 = r6[2];
      r8 = Reflect.apply(r9, r1, [r8]);
      r4[3] = r8;
      r6 = r6[3];
      r6 = Reflect.apply(r9, r1, [r6]);
      r4[4] = r6;
      r6 = "__dsh_reload";
      r4[6] = r6;
      r0 = 0.5;
      r4[9] = r0;
      r0 = 3;
      r4[10] = r0;
      r6 = {iosSafari: null, iosSafariDesktop: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Safari/605.1.15", chromePhone: "Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Mobile Safari/537.36", chromeDesktop: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36"};
      r9 = H.globalValue("String");
      r8 = r8.Platform;
      r8 = r8.Version;
      r11 = Reflect.apply(r9, r1, [r8]);
      r10 = r11.replace;
      r9 = "_";
      r8 = new RegExp("\\.", "g");
      r10 = Reflect.apply(r10, r11, [r8, r9]);
      r7 = H.globalValue("HermesInternal");
      r9 = r7.concat;
      r8 = " like Mac OS X) ";
      r7 = "";
      r8 = Reflect.apply(r9, r7, [r10, r8]);
      r7 = "Mozilla/5.0 (iPhone; CPU iPhone OS ";
      r8 = r7 + r8;
      r7 = "AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Mobile/15E148 Safari/604.1";
      r7 = r8 + r7;
      r6.iosSafari = r7;
      r4[11] = r6;
      r0 = 18000;
      r4[12] = r0;
      r0 = 1500;
      r5.SHARED_CRASH_WINDOW_MS = r0;
      r0 = 400;
      r5.SHARED_CRASH_STEP_MS = r0;
      r2 = null;
      r4[13] = r2;
      r6 = "dsh-text-selection";
      r5.TEXT_SELECTION_KIND = r6;
      r4[14] = r6;
      r0 = 120;
      r4[15] = r0;
      r6 = r3.forwardRef;
      r3 = make16210(r4);
      r3 = Reflect.apply(r6, r1, [r3]);
      r5.BrowserWebView = r3;
      r3 = {frame: null, inactive: null, web: null};
      r5 = {flex: 1, overflow: "hidden"};
      r3.frame = r5;
      r5 = {position: "absolute", left: -10000, top: 0, width: "100%", height: "100%", pointerEvents: "none"};
      r3.inactive = r5;
      r5 = {backgroundColor: "transparent"};
      r3.web = r5;
      r4[17] = r3;
      return r1;
    }, env);
  }

  // F16205 · messageKindOf
  function make16205(env) {
    return H.capture(function messageKindOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = arg1;
              r1 = void 0;
              if (!(typeof r3 === "string")) { block = 73; continue; }
              if (!r3) { block = 73; continue; }
              handler = 67;
              r0 = globalThis;
              r2 = H.globalValue("JSON");
              r0 = r2.parse;
              r2 = Reflect.apply(r0, r2, [r3]);
              r1 = r2;
              r0 = null;
              if (!r2) { block = 65; continue; }
              r2 = r1;
              r2 = r2.kind;
              r0 = null;
              if (!(typeof r2 === "string")) { block = 65; continue; }
              r0 = r1.kind;
            case 65:
              handler = -1;
              return r0;
            case 67:
              handler = -1;
              r0 = caught;
              r0 = null;
              return r0;
            case 73:
              handler = -1;
              r0 = null;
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

  // F16206 · stripReloadMark
  function make16206(env) {
    return H.capture(function stripReloadMark(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = arg1;
              r1 = r0.indexOf;
              r2 = env;
              r6 = r2[6];
              r2 = Reflect.apply(r1, r0, [r6]);
              r1 = 0;
              if (r2 < r1) { block = 153; continue; }
              handler = 82;
              r1 = globalThis;
              r1 = H.globalValue("URL");
              r2 = void 0;
              r9 = r2;
              r8 = r0;
              r1 = Reflect.construct(r1, [r8]);
              r2 = H.isObject(r1) ? r1 : r2;
              r3 = r2.searchParams;
              r1 = r3.delete;
              r1 = Reflect.apply(r1, r3, [r6]);
              r1 = r2.toString;
              r1 = Reflect.apply(r1, r2, []);
              handler = -1;
              return r1;
            case 82:
              handler = -1;
              r1 = caught;
              r3 = r0.replace;
              r1 = globalThis;
              r2 = H.globalValue("RegExp");
              r1 = H.globalValue("HermesInternal");
              r5 = r1.concat;
              r4 = "=\\d+";
              r1 = "[?&]";
              r8 = Reflect.apply(r5, r1, [r6, r4]);
              r4 = void 0;
              r9 = r4;
              r1 = Reflect.construct(r2, [r8]);
              r2 = "";
              r1 = H.isObject(r1) ? r1 : r4;
              r1 = Reflect.apply(r3, r0, [r1, r2]);
              return r1;
            case 153:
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

  // F16207 · docProbeReportsBlank
  function make16207(env) {
    return H.capture(function docProbeReportsBlank(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = 57;
              r4 = arg1;
              r0 = globalThis;
              r3 = H.globalValue("JSON");
              r2 = r3.parse;
              r0 = H.globalValue("String");
              r1 = void 0;
              r0 = Reflect.apply(r0, r1, [r4]);
              r0 = Reflect.apply(r2, r3, [r0]);
              r2 = null;
              r2 = r0 == r2;
              if (r2) { block = 49; continue; }
              r1 = r0.blank;
            case 49:
              handler = -1;
              r0 = false;
              r0 = r1 !== r0;
              return r0;
            case 57:
              handler = -1;
              r0 = caught;
              r0 = true;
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

  // F16208 · textSelectionOf
  function make16208(env) {
    return H.capture(function textSelectionOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = void 0;
              r1 = void 0;
              handler = 162;
              r5 = arg1;
              r0 = globalThis;
              r4 = H.globalValue("JSON");
              r3 = r4.parse;
              r2 = H.globalValue("String");
              r2 = Reflect.apply(r2, r6, [r5]);
              r1 = Reflect.apply(r3, r4, [r2]);
              handler = -1;
              r2 = r1;
              if (!r2) { block = 158; continue; }
              r2 = r1;
              if (!(typeof r2 === "object")) { block = 158; continue; }
              r3 = H.globalValue("Array");
              r2 = r3.isArray;
              r0 = r1;
              r0 = Reflect.apply(r2, r3, [r0]);
              if (r0) { block = 158; continue; }
              r0 = env;
              r3 = r1.kind;
              r2 = r0[14];
              if (!(r3 === r2)) { block = 154; continue; }
              r2 = r1.text;
              if (!(typeof r2 === "string")) { block = 154; continue; }
              r2 = r1.text;
              r1 = r2.trim;
              r3 = Reflect.apply(r1, r2, []);
              r1 = r3.slice;
              r0 = r0[15];
              r2 = 0;
              r1 = Reflect.apply(r1, r3, [r2, r0]);
              r0 = r1.length;
              r2 = r0 > r2;
              r0 = null;
              if (!r2) { block = 152; continue; }
              r0 = r1;
            case 152:
              handler = -1;
              return r0;
            case 154:
              handler = -1;
              r0 = null;
              return r0;
            case 158:
              handler = -1;
              r0 = null;
              return r0;
            case 162:
              handler = -1;
              r0 = caught;
              r0 = null;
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

  // F16209 · suppressionScript
  function make16209(env) {
    return H.capture(function suppressionScript(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = "false";
      r0 = arg1;
      if (r0) {
        r3 = "true";
      }
      r0 = globalThis;
      r0 = H.globalValue("HermesInternal");
      r2 = r0.concat;
      r1 = H.text[40];
      r0 = "(function () {\n  try {\n    if (!window || !document) return;\n    var HIDDEN = ";
      r0 = Reflect.apply(r2, r0, [r3, r1]);
      return r0;
    }, env);
  }

  // F16210 · BrowserWebView
  function make16210(env) {
    return H.capture(function BrowserWebView(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, step;
      r20 = H.scope(env);
      r7 = arg1;
      r6 = r7.tab;
      r20[0] = r6;
      r9 = r7.active;
      r20[1] = r9;
      r25 = r7.desktopUa;
      r1 = void 0;
      if (!(!(r25 === r1))) {
        r25 = false;
      }
      r27 = r7.incognito;
      if (!(!(r27 === r1))) {
        r27 = false;
      }
      r26 = env;
      r20[2] = r27;
      r8 = r7.onTitle;
      r20[3] = r8;
      r8 = r7.onUrl;
      r20[4] = r8;
      r19 = r7.onLoading;
      r20[5] = r19;
      r8 = r7.onProgress;
      r20[6] = r8;
      r18 = r7.onError;
      r20[7] = r18;
      r8 = r7.onScroll;
      r20[8] = r8;
      r8 = r7.onScrollY;
      r20[9] = r8;
      r8 = r7.onNavigationState;
      r20[10] = r8;
      r14 = r7.onFindResult;
      r20[11] = r14;
      r34 = r7.onContextMenu;
      r20[12] = r34;
      r10 = r7.onTextSelection;
      r20[13] = r10;
      r33 = r7.onTabSwipe;
      r20[14] = r33;
      r20[15] = r1;
      r20[16] = r1;
      r20[17] = r1;
      r20[18] = r1;
      r20[19] = r1;
      r20[20] = r1;
      r20[21] = r1;
      r20[22] = r1;
      r20[23] = r1;
      r20[24] = r1;
      r20[25] = r1;
      r20[26] = r1;
      r20[27] = r1;
      r20[28] = r1;
      r20[29] = r1;
      r20[30] = r1;
      r20[31] = r1;
      r20[32] = r1;
      r20[33] = r1;
      r20[34] = r1;
      r20[35] = r1;
      r20[36] = r1;
      r20[37] = r1;
      r20[38] = r1;
      r20[39] = r1;
      r20[40] = r1;
      r20[41] = r1;
      r20[42] = r1;
      r20[43] = r1;
      r20[44] = r1;
      r20[45] = r1;
      r20[46] = r1;
      r20[47] = r1;
      r20[48] = r1;
      r20[49] = r1;
      r20[50] = r1;
      r20[51] = r1;
      r20[52] = r1;
      r20[53] = r1;
      r20[54] = r1;
      r20[55] = r1;
      r20[56] = r1;
      r20[57] = r1;
      r20[58] = r1;
      r20[59] = r1;
      r20[60] = r1;
      r20[61] = r1;
      r20[62] = r1;
      r20[63] = r1;
      r20[64] = r1;
      r20[65] = r1;
      r20[66] = r1;
      r17 = r26[0];
      r16 = r26[1];
      r7 = r16[4];
      r7 = Reflect.apply(r17, r1, [r7]);
      r7 = r7.useT;
      r13 = Reflect.apply(r7, r1, []);
      r20[15] = r13;
      r7 = r16[5];
      r7 = Reflect.apply(r17, r1, [r7]);
      r7 = r7.useTheme;
      r7 = Reflect.apply(r7, r1, []);
      r7 = r7.colors;
      r20[16] = r7;
      r8 = r26[2];
      r11 = r8.useRef;
      r4 = null;
      r28 = Reflect.apply(r11, r1, [r4]);
      r20[17] = r28;
      r11 = r16[6];
      r11 = Reflect.apply(r17, r1, [r11]);
      r11 = r11.usePreviewViewport;
      r15 = Reflect.apply(r11, r1, [r28]);
      r20[18] = r15;
      r11 = r8.useState;
      r0 = 1;
      r12 = Reflect.apply(r11, r1, [r0]);
      r21 = r12;
      r11 = H.begin(r21);
      r12 = r21;
      step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
      r12 = r11;
      r2 = r12 === r1;
      r12 = void 0;
      if (!(r2)) {
        step = H.next(r11); if (step) { r21 = step.value; } else { r11 = r21 = void 0; };
        r22 = r11;
        r3 = r22 === r1;
        r12 = void 0;
        r2 = r3;
        if (!(r3)) {
          r12 = r21;
          r2 = r3;
        }
      }
      r20[19] = r12;
      if (!(r2)) {
        H.close(r11, false);
      }
      r11 = r8.useRef;
      r11 = Reflect.apply(r11, r1, [r0]);
      r20[20] = r11;
      r21 = r8.useCallback;
      r12 = [];
      r11 = make26673(r20);
      r31 = Reflect.apply(r21, r1, [r11, r12]);
      r20[21] = r31;
      r12 = r8.useState;
      r11 = {id: null, url: null};
      r21 = r6.id;
      r11.id = r21;
      r21 = r6.url;
      r11.url = r21;
      r11 = Reflect.apply(r12, r1, [r11]);
      r22 = r11;
      r12 = H.begin(r22);
      r11 = r22;
      step = H.next(r12); if (step) { r21 = step.value; } else { r12 = r21 = void 0; };
      r11 = r12;
      r2 = r11 === r1;
      r11 = void 0;
      if (!(r2)) {
        r11 = r21;
      }
      r21 = void 0;
      if (!(r2)) {
        step = H.next(r12); if (step) { r22 = step.value; } else { r12 = r22 = void 0; };
        r23 = r12;
        r3 = r23 === r1;
        r21 = void 0;
        r2 = r3;
        if (!(r3)) {
          r21 = r22;
          r2 = r3;
        }
      }
      r20[22] = r21;
      if (!(r2)) {
        H.close(r12, false);
      }
      r21 = r11.id;
      r12 = r6.id;
      if (!(r21 === r12)) {
        r29 = r6.url;
      } else {
        r29 = r11.url;
      }
      r12 = r8.useState;
      r11 = r6.url;
      r12 = Reflect.apply(r12, r1, [r11]);
      r21 = r12;
      r11 = H.begin(r21);
      r12 = r21;
      step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
      r22 = r11;
      r2 = r22 === r1;
      r37 = void 0;
      if (!(r2)) {
        r37 = r12;
      }
      r20[23] = r37;
      r12 = void 0;
      if (!(r2)) {
        step = H.next(r11); if (step) { r21 = step.value; } else { r11 = r21 = void 0; };
        r22 = r11;
        r3 = r22 === r1;
        r12 = void 0;
        r2 = r3;
        if (!(r3)) {
          r12 = r21;
          r2 = r3;
        }
      }
      r20[24] = r12;
      if (!(r2)) {
        H.close(r11, false);
      }
      r12 = r8.useRef;
      r11 = r6.url;
      r12 = Reflect.apply(r12, r1, [r11]);
      r20[25] = r12;
      r11 = r8.useRef;
      r2 = false;
      r11 = Reflect.apply(r11, r1, [r2]);
      r20[26] = r11;
      r21 = r8.useRef;
      r11 = r6.url;
      r11 = Reflect.apply(r21, r1, [r11]);
      r20[27] = r11;
      r21 = r8.useRef;
      r11 = r6.id;
      r11 = Reflect.apply(r21, r1, [r11]);
      r20[28] = r11;
      r11 = r8.useRef;
      r22 = "";
      r11 = Reflect.apply(r11, r1, [r22]);
      r20[29] = r11;
      r11 = r8.useRef;
      r11 = Reflect.apply(r11, r1, [r2]);
      r20[30] = r11;
      r11 = r8.useRef;
      r11 = Reflect.apply(r11, r1, [r2]);
      r20[31] = r11;
      r21 = r8.useRef;
      r11 = r6.scrollY;
      r0 = 0;
      r3 = r11 > r0;
      r11 = 0;
      if (r3) {
        r11 = r6.scrollY;
      }
      r11 = Reflect.apply(r21, r1, [r11]);
      r20[32] = r11;
      r11 = r8.useRef;
      r21 = r6.scrollY;
      r3 = r21 > r0;
      r11 = Reflect.apply(r11, r1, [r3]);
      r20[33] = r11;
      r21 = r8.useRef;
      r11 = {retried: null, blank: null};
      r11 = Reflect.apply(r21, r1, [r11]);
      r20[34] = r11;
      r11 = r8.useState;
      r21 = Reflect.apply(r11, r1, [r0]);
      r24 = r21;
      r11 = H.begin(r24);
      r21 = r24;
      step = H.next(r11); if (step) { r23 = step.value; } else { r11 = r23 = void 0; };
      r21 = r11;
      r3 = r21 === r1;
      r21 = void 0;
      if (!(r3)) {
        r21 = r23;
      }
      r23 = void 0;
      if (!(r3)) {
        step = H.next(r11); if (step) { r24 = step.value; } else { r11 = r24 = void 0; };
        r30 = r11;
        r5 = r30 === r1;
        r23 = void 0;
        r3 = r5;
        if (!(r5)) {
          r23 = r24;
          r3 = r5;
        }
      }
      r20[35] = r23;
      if (!(r3)) {
        H.close(r11, false);
      }
      r11 = arg2;
      r24 = r8.useRef;
      r23 = [];
      r23 = Reflect.apply(r24, r1, [r23]);
      r20[36] = r23;
      r24 = r8.useRef;
      r23 = make26674(r1);
      r23 = Reflect.apply(r24, r1, [r23]);
      r20[37] = r23;
      r24 = r8.useRef;
      r24 = Reflect.apply(r24, r1, [r2]);
      r20[38] = r24;
      r24 = r8.useRef;
      r24 = Reflect.apply(r24, r1, [r4]);
      r20[39] = r24;
      r24 = r16[7];
      r24 = Reflect.apply(r17, r1, [r24]);
      r24 = r24.isPreviewUrl;
      r24 = Reflect.apply(r24, r1, [r37]);
      r3 = !r24;
      r20[40] = r3;
      r32 = r8.useMemo;
      r30 = [];
      r30[0] = r3;
      r24 = make26675(r20);
      r36 = Reflect.apply(r32, r1, [r24, r30]);
      r20[41] = r36;
      r32 = r8.useMemo;
      r30 = [];
      r30[0] = r36;
      r24 = make26676(r20);
      r41 = Reflect.apply(r32, r1, [r24, r30]);
      r20[42] = r41;
      r32 = r8.useMemo;
      r30 = [];
      r24 = make26677(r26);
      r40 = Reflect.apply(r32, r1, [r24, r30]);
      r20[43] = r40;
      r32 = r8.useMemo;
      r30 = [];
      r24 = make26678(r26);
      r39 = Reflect.apply(r32, r1, [r24, r30]);
      r20[44] = r39;
      r32 = r8.useMemo;
      r30 = [];
      r24 = make26679(r26);
      r38 = Reflect.apply(r32, r1, [r24, r30]);
      r20[45] = r38;
      r32 = r8.useMemo;
      r30 = [];
      r24 = make26680(r26);
      r35 = Reflect.apply(r32, r1, [r24, r30]);
      r20[46] = r35;
      r30 = r8.useMemo;
      r24 = [];
      r24[0] = r13;
      r32 = r7.surface;
      r24[1] = r32;
      r7 = r7.textSecondary;
      r24[2] = r7;
      r7 = make26681(r20);
      r7 = Reflect.apply(r30, r1, [r7, r24]);
      r20[47] = r7;
      r32 = r8.useMemo;
      r30 = [];
      r30[0] = r7;
      r24 = make26682(r20);
      r24 = Reflect.apply(r32, r1, [r24, r30]);
      r20[48] = r24;
      r42 = r8.useMemo;
      r30 = r6.id;
      r32 = [];
      r32[0] = r30;
      r32[1] = r21;
      r30 = make26683(r20);
      r42 = Reflect.apply(r42, r1, [r30, r32]);
      r20[49] = r42;
      r30 = r8.useRef;
      r5 = !r9;
      r30 = Reflect.apply(r30, r1, [r5]);
      r20[50] = r30;
      r32 = r8.useMemo;
      r30 = [];
      r30[0] = r42;
      r30[1] = r41;
      r30[2] = r40;
      r30[3] = r39;
      r30[4] = r38;
      r30[5] = r35;
      r30[6] = r24;
      r24 = r6.url;
      r30[7] = r24;
      r24 = r15.script;
      r30[8] = r24;
      r24 = make26684(r20);
      r24 = Reflect.apply(r32, r1, [r24, r30]);
      r32 = r8.useCallback;
      r30 = [];
      r30[0] = r19;
      r19 = make26685(r20);
      r19 = Reflect.apply(r32, r1, [r19, r30]);
      r20[51] = r19;
      r35 = r8.useCallback;
      r32 = [];
      r30 = make26686(r20);
      r30 = Reflect.apply(r35, r1, [r30, r32]);
      r20[52] = r30;
      r35 = r8.useEffect;
      r32 = [];
      r32[0] = r30;
      r32[1] = r7;
      r7 = make26687(r20);
      r7 = Reflect.apply(r35, r1, [r7, r32]);
      r35 = r8.useEffect;
      r32 = [];
      r32[0] = r9;
      r32[1] = r30;
      r7 = r6.id;
      r32[2] = r7;
      r7 = make26688(r20);
      r7 = Reflect.apply(r35, r1, [r7, r32]);
      r7 = r16[13];
      r7 = Reflect.apply(r17, r1, [r7]);
      r7 = r7.useAnnotationPage;
      r7 = Reflect.apply(r7, r1, [r9, r30, r12]);
      r20[53] = r7;
      r35 = r8.useCallback;
      r32 = [];
      r32[0] = r30;
      r12 = make26689(r20);
      r12 = Reflect.apply(r35, r1, [r12, r32]);
      r20[54] = r12;
      r38 = r8.useEffect;
      r32 = r6.id;
      r35 = [];
      r35[0] = r32;
      r32 = r6.url;
      r35[1] = r32;
      r32 = make26690(r20);
      r32 = Reflect.apply(r38, r1, [r32, r35]);
      r32 = r8.useRef;
      r32 = Reflect.apply(r32, r1, [r9]);
      r20[55] = r32;
      r38 = r8.useEffect;
      r35 = [];
      r35[0] = r9;
      r32 = r6.id;
      r35[1] = r32;
      r35[2] = r12;
      r35[3] = r30;
      r35[4] = r14;
      r32 = make26691(r20);
      r32 = Reflect.apply(r38, r1, [r32, r35]);
      r38 = r8.useEffect;
      r32 = r6.id;
      r35 = [];
      r35[0] = r32;
      r32 = make26692(r20);
      r32 = Reflect.apply(r38, r1, [r32, r35]);
      r38 = r8.useCallback;
      r35 = [];
      r35[0] = r27;
      r35[1] = r13;
      r32 = make26693(r20);
      r32 = Reflect.apply(r38, r1, [r32, r35]);
      r20[56] = r32;
      r38 = r8.useCallback;
      r35 = [];
      r35[0] = r13;
      r32 = make26694(r20);
      r32 = Reflect.apply(r38, r1, [r32, r35]);
      r20[57] = r32;
      r38 = r8.useCallback;
      r35 = [];
      r35[0] = r13;
      r32 = make26695(r20);
      r32 = Reflect.apply(r38, r1, [r32, r35]);
      r20[58] = r32;
      r38 = r8.useCallback;
      r35 = [];
      r35[0] = r9;
      r35[1] = r19;
      r32 = make26696(r20);
      r35 = Reflect.apply(r38, r1, [r32, r35]);
      r20[59] = r35;
      r23.current = r35;
      r23 = r8.useRef;
      r23 = Reflect.apply(r23, r1, [r0]);
      r20[60] = r23;
      r23 = r8.useRef;
      r23 = Reflect.apply(r23, r1, [r4]);
      r20[61] = r23;
      r23 = r8.useRef;
      r23 = Reflect.apply(r23, r1, [r2]);
      r20[62] = r23;
      r38 = r8.useCallback;
      r32 = [];
      r23 = make26697(r20);
      r38 = Reflect.apply(r38, r1, [r23, r32]);
      r20[63] = r38;
      r39 = r8.useCallback;
      r32 = [];
      r32[0] = r38;
      r32[1] = r19;
      r32[2] = r18;
      r32[3] = r13;
      r23 = make26698(r20);
      r23 = Reflect.apply(r39, r1, [r23, r32]);
      r20[64] = r23;
      r39 = r8.useEffect;
      r32 = [];
      r32[0] = r38;
      r23 = r6.id;
      r32[1] = r23;
      r23 = make26699(r20);
      r23 = Reflect.apply(r39, r1, [r23, r32]);
      r32 = r8.useCallback;
      r23 = [];
      r23[0] = r38;
      r23[1] = r19;
      r23[2] = r18;
      r23[3] = r13;
      r13 = r6.id;
      r23[4] = r13;
      r13 = r6.url;
      r23[5] = r13;
      r13 = make26700(r20);
      r13 = Reflect.apply(r32, r1, [r13, r23]);
      r20[65] = r13;
      r32 = r8.useCallback;
      r23 = [];
      r23[0] = r19;
      r23[1] = r18;
      r13 = r6.id;
      r23[2] = r13;
      r13 = r6.url;
      r23[3] = r13;
      r13 = make26701(r20);
      r13 = Reflect.apply(r32, r1, [r13, r23]);
      r20[66] = r13;
      r32 = r8.useCallback;
      r23 = [];
      r23[0] = r9;
      r23[1] = r37;
      r23[2] = r3;
      r23[3] = r36;
      r23[4] = r35;
      r23[5] = r34;
      r23[6] = r14;
      r23[7] = r33;
      r23[8] = r10;
      r23[9] = r13;
      r10 = r6.id;
      r23[10] = r10;
      r10 = make26702(r20);
      r23 = Reflect.apply(r32, r1, [r10, r23]);
      r10 = r8.useImperativeHandle;
      r8 = [];
      r8[0] = r31;
      r31 = r15.select;
      r8[1] = r31;
      r31 = r15.viewport;
      r8[2] = r31;
      r8[3] = r30;
      r8[4] = r19;
      r8[5] = r18;
      r8[6] = r14;
      r8[7] = r13;
      r8[8] = r12;
      r8[9] = r7;
      r7 = make26703(r20);
      r7 = Reflect.apply(r10, r1, [r11, r7, r8]);
      r7 = r6.url;
      if (!(r7)) {
        return r4;
      }
      r18 = r26[4];
      r8 = r18.jsx;
      r7 = r16[22];
      r7 = Reflect.apply(r17, r1, [r7]);
      r7 = r7.NoFontScale;
      r11 = r18.jsx;
      r12 = r26[3];
      r10 = r12.View;
      r19 = r26[17];
      r14 = r19.frame;
      r13 = [];
      r13[0] = r14;
      r14 = !r9;
      if (!(r9)) {
        r14 = r19.inactive;
      }
      r9 = {style: null, onLayout: null, children: null};
      r13[1] = r14;
      r9.style = r13;
      r13 = r15.onLayout;
      r9.onLayout = r13;
      r14 = r18.jsx;
      r13 = r12.View;
      r12 = {style: null, onLayout: null, children: null};
      r30 = r15.webStyle;
      r12.style = r30;
      r30 = r15.onFrameLayout;
      r12.onLayout = r30;
      r30 = r15.ready;
      r15 = null;
      if (r30) {
        r18 = r18.jsx;
        r16 = r16[23];
        r16 = Reflect.apply(r17, r1, [r16]);
        r17 = r16.AdaptiveWebView;
        r16 = {ref: null};
        r16.ref = r28;
        r44 = {};
        r45 = r16;
        r28 = H.spread(r45, r44);
        r28 = {uri: null};
        r28.uri = r29;
        H.own(r16, "source", r28);
        H.own(r16, "incognito", r27);
        r45 = r16;
        r44 = null;
        r27 = H.spread(r45, r44);
        r3 = !r3;
        H.own(r16, "shim", r3);
        H.own(r16, "webviewDebuggingEnabled", r3);
        r26 = r26[11];
        if (!(r25)) {
          r25 = r26.chromePhone;
        } else {
          r25 = r26.chromeDesktop;
        }
        H.own(r16, "userAgent", r25);
        r3 = true;
        H.own(r16, "cacheEnabled", r3);
        r45 = r16;
        r44 = null;
        r25 = H.spread(r45, r44);
        r44 = {thirdPartyCookiesEnabled: true};
        r45 = r16;
        r25 = H.spread(r45, r44);
        H.own(r16, "setSupportMultipleWindows", r3);
        r25 = make26704(r20);
        H.own(r16, "onOpenWindow", r25);
        r25 = ["*"];
        H.own(r16, "originWhitelist", r25);
        H.own(r16, "javaScriptEnabled", r3);
        H.own(r16, "domStorageEnabled", r3);
        H.own(r16, "allowsInlineMediaPlayback", r3);
        H.own(r16, "allowsFullscreenVideo", r3);
        H.own(r16, "allowsPictureInPictureMediaPlayback", r3);
        H.own(r16, "mediaPlaybackRequiresUserAction", r2);
        r25 = "grantIfSameHostElsePrompt";
        H.own(r16, "mediaCapturePermissionGrantType", r25);
        H.own(r16, "geolocationEnabled", r2);
        r25 = "compatibility";
        H.own(r16, "mixedContentMode", r25);
        H.own(r16, "injectedJavaScriptBeforeContentLoaded", r24);
        H.own(r16, "onMessage", r23);
        r23 = make26705(r20);
        H.own(r16, "onLoadStart", r23);
        r23 = make26706(r20);
        H.own(r16, "onLoadProgress", r23);
        r23 = make26707(r20);
        H.own(r16, "onLoadEnd", r23);
        r23 = make26708(r20);
        H.own(r16, "onFileDownload", r23);
        r23 = make26709(r20);
        H.own(r16, "onRenderProcessGone", r23);
        r23 = make26710(r20);
        H.own(r16, "onContentProcessDidTerminate", r23);
        r23 = make26711(r20);
        H.own(r16, "onShouldStartLoadWithRequest", r23);
        r23 = make26712(r20);
        H.own(r16, "onError", r23);
        r23 = make26713(r20);
        H.own(r16, "onNavigationStateChange", r23);
        r20 = make26714(r20);
        H.own(r16, "onScroll", r20);
        r19 = r19.web;
        H.own(r16, "style", r19);
        r20 = r6.id;
        r6 = globalThis;
        r6 = H.globalValue("HermesInternal");
        r19 = r6.concat;
        r6 = ":";
        r6 = Reflect.apply(r19, r22, [r20, r6, r21]);
        r15 = Reflect.apply(r18, r1, [r17, r16, r6]);
      }
      r6 = {children: null};
      r12.children = r15;
      r12 = Reflect.apply(r14, r1, [r13, r12]);
      r9.children = r12;
      r9 = Reflect.apply(r11, r1, [r10, r9]);
      r6.children = r9;
      r6 = Reflect.apply(r8, r1, [r7, r6]);
      return r6;
    }, env);
  }

  // F26673
  function make26673(env) {
    return H.capture(function fn26673(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r7 = arg1;
      r3 = globalThis;
      r4 = H.globalValue("Number");
      r2 = r4.isFinite;
      r2 = Reflect.apply(r2, r4, [r7]);
      if (!(r2)) {
        r0 = void 0;
        return r0;
      }
      r2 = env;
      r8 = env.p;
      r5 = H.globalValue("Math");
      r4 = r5.min;
      r0 = r8[10];
      r6 = H.globalValue("Math");
      r3 = r6.max;
      r1 = r8[9];
      r3 = Reflect.apply(r3, r6, [r1, r7]);
      r3 = Reflect.apply(r4, r5, [r0, r3]);
      r4 = r2[20];
      r4.current = r3;
      r2 = r2[19];
      r0 = void 0;
      r2 = Reflect.apply(r2, r0, [r3]);
      return r0;
    }, env);
  }

  // F26674
  function make26674(env) {
    return H.capture(function fn26674() {
      return void 0;
    }, env);
  }

  // F26675
  function make26675(env) {
    return H.capture(function fn26675() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[8];
      const value4 = value(value3);
      const get_shouldHandoffWebviewUpload = value4.shouldHandoffWebviewUpload;
      const value5 = {platform: "android", systemVersion: null, externalUrl: null};
      const global_String = H.globalValue("String");
      const value6 = get_p[3];
      const get_Platform = value6.Platform;
      const get_Version = get_Platform.Version;
      const value7 = global_String(get_Version);
      value5.systemVersion = value7;
      const value8 = env[40];
      value5.externalUrl = value8;
      return get_shouldHandoffWebviewUpload(value5);
    }, env);
  }

  // F26676
  function make26676(env) {
    return H.capture(function fn26676() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[41];
      r1 = "";
      if (r2) {
        r2 = env.p;
        r3 = r2[0];
        r2 = r2[1];
        r2 = r2[8];
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
        r2 = r2.webviewUploadBootScript;
        r1 = Reflect.apply(r2, r0, []);
      }
      return r1;
    }, env);
  }

  // F26677
  function make26677(env) {
    return H.capture(function fn26677() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[9];
      const value4 = value(value3);
      const get_devtoolsBootScript = value4.devtoolsBootScript;
      return get_devtoolsBootScript();
    }, env);
  }

  // F26678
  function make26678(env) {
    return H.capture(function fn26678() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[10];
      const value4 = value(value3);
      const get_contextMenuScript = value4.contextMenuScript;
      return get_contextMenuScript();
    }, env);
  }

  // F26679
  function make26679(env) {
    return H.capture(function fn26679() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r1 = env;
      r9 = r1[15];
      r7 = r1[14];
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r4 = r1.concat;
      r6 = "', text: text }));\n      } catch (e) {}\n    }\n\n    function schedule() {\n      if (timer !== null) clearTimeout(timer);\n      timer = setTimeout(function () {\n        timer = null;\n        report();\n      }, 150);\n    }\n\n    function onContextMenu(event) {\n      var el = event && event.target;\n      while (el && el.nodeType === 1) {\n        var tag = String(el.tagName || '').toUpperCase();\n        if (tag === 'A' || tag === 'IMG') return;\n        el = el.parentNode;\n      }\n      if (selection()) {\n        if (event && event.preventDefault) event.preventDefault();\n        report();\n      }\n    }\n\n    document.addEventListener('selectionchange', schedule, true);\n    document.addEventListener('contextmenu', onContextMenu, true);\n    document.addEventListener('touchend', schedule, true);\n  } catch (e) {}\n})();";
      r8 = ";\n    var lastText = '';\n    var timer = null;\n\n    function trim(value) {\n      var text = value == null ? '' : String(value);\n      text = text.replace(/^\\s+|\\s+$/g, '');\n      return text.length > MAX_TEXT ? text.slice(0, MAX_TEXT) : text;\n    }\n\n    function selection() {\n      try {\n        var sel = window.getSelection ? window.getSelection() : null;\n        return sel && sel.toString ? trim(sel.toString()) : '';\n      } catch (e) {\n        return '';\n      }\n    }\n\n    function report() {\n      var text = selection();\n      if (!text) { lastText = ''; return; }\n      if (text === lastText) return;\n      lastText = text;\n      try {\n        var bridge = window.ReactNativeWebView;\n        if (!bridge || typeof bridge.postMessage !== 'function') return;\n        bridge.postMessage(JSON.stringify({ kind: '";
      r10 = "(function () {\n  try {\n    if (!window || window.__dshTextSelection) return;\n    window.__dshTextSelection = true;\n    var MAX_TEXT = ";
      r1 = Reflect.apply(r4, r10, [r9, r8, r7, r6]);
      return r1;
    }, env);
  }

  // F26680
  function make26680(env) {
    return H.capture(function fn26680() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[11];
      const value4 = value(value3);
      const get_tabSwipeScript = value4.tabSwipeScript;
      return get_tabSwipeScript();
    }, env);
  }

  // F26681
  function make26681(env) {
    return H.capture(function fn26681() {
      const value = {pull: null, release: null, refreshing: null, background: null, foreground: null};
      const value2 = env[15];
      const value3 = value2("browser.page.pullToRefresh");
      value.pull = value3;
      const value4 = value2("browser.page.releaseToRefresh");
      value.release = value4;
      const value5 = value2("browser.page.refreshing");
      value.refreshing = value5;
      const value6 = env[16];
      const get_surface = value6.surface;
      value.background = get_surface;
      const get_textSecondary = value6.textSecondary;
      value.foreground = get_textSecondary;
      return value;
    }, env);
  }

  // F26682
  function make26682(env) {
    return H.capture(function fn26682() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[12];
      const value4 = value(value3);
      const get_pullRefreshScript = value4.pullRefreshScript;
      const value5 = env[47];
      return get_pullRefreshScript(value5);
    }, env);
  }

  // F26683
  function make26683(env) {
    return H.capture(function fn26683() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r1 = r1[1];
      r0 = !r1;
      r4 = "false";
      if (!(r1)) {
        r4 = "true";
      }
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r3 = r1.concat;
      r2 = H.text[40];
      r1 = "(function () {\n  try {\n    if (!window || !document) return;\n    var HIDDEN = ";
      r1 = Reflect.apply(r3, r1, [r4, r2]);
      return r1;
    }, env);
  }

  // F26684
  function make26684(env) {
    return H.capture(function fn26684() {
      const value = env[49];
      const value2 = [];
      value2[0] = value;
      const value3 = env[42];
      value2[1] = value3;
      const value4 = env[43];
      value2[2] = value4;
      const value5 = env[44];
      value2[3] = value5;
      const value6 = env[45];
      value2[4] = value6;
      const value7 = env[46];
      value2[5] = value7;
      const value8 = env[48];
      value2[6] = value8;
      const get_p = env.p;
      const value9 = get_p[0];
      const value10 = get_p[1];
      const value11 = value10[13];
      const value12 = value9(value11);
      const get_annotationBootScript = value12.annotationBootScript;
      const value13 = env[0];
      const get_url = value13.url;
      const value14 = get_annotationBootScript(get_url);
      value2[7] = value14;
      const value15 = env[18];
      const get_script = value15.script;
      value2[8] = get_script;
      const get_filter = value2.filter;
      const global_Boolean = H.globalValue("Boolean");
      const value16 = Reflect.apply(get_filter, value2, [global_Boolean]);
      const get_join = value16.join;
      return Reflect.apply(get_join, value16, ["\n"]);
    }, env);
  }

  // F26685
  function make26685(env) {
    return H.capture(function fn26685(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = arg1;
      r3 = r1[30];
      r4 = r3.current;
      if (!(r4 === r2)) {
        r3.current = r2;
        r1 = r1[5];
        r0 = null;
        if (!(r1 == r0)) {
          r0 = void 0;
          r1 = Reflect.apply(r1, r0, [r2]);
        }
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F26686
  function make26686(env) {
    return H.capture(function fn26686(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r1 = r1[17];
      r3 = r1.current;
      r0 = null;
      if (!(r3 == r0)) {
        r2 = arg1;
        r1 = r3.injectJavaScript;
        r1 = Reflect.apply(r1, r3, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F26687
  function make26687(env) {
    return H.capture(function fn26687() {
      const value = env[52];
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[12];
      const value5 = value2(value4);
      const get_pullRefreshLabelsScript = value5.pullRefreshLabelsScript;
      const value6 = env[47];
      const value7 = get_pullRefreshLabelsScript(value6);
      value(value7);
      return void 0;
    }, env);
  }

  // F26688
  function make26688(env) {
    return H.capture(function fn26688() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r2 = r1[1];
      r0 = void 0;
      if (!(r2)) {
        return r0;
      }
      r2 = env.p;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[9];
      r2 = Reflect.apply(r3, r0, [r2]);
      r4 = r2.registerDevToolsTarget;
      r2 = r1[0];
      r3 = r2.id;
      r2 = r1[52];
      r2 = Reflect.apply(r4, r0, [r3, r2]);
      r1 = make33836(r1);
      return r1;
    }, env);
  }

  // F26689
  function make26689(env) {
    return H.capture(function fn26689() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r2 = globalThis;
      r6 = H.globalValue("Math");
      r5 = r6.max;
      r4 = r3[32];
      r4 = r4.current;
      r0 = 0;
      r6 = Reflect.apply(r5, r6, [r0, r4]);
      if (!(r6 <= r0)) {
        r3 = r3[52];
        r2 = H.globalValue("HermesInternal");
        r5 = r2.concat;
        r4 = ");})();true;";
        r2 = "(function(){window.scrollTo(0,";
        r2 = Reflect.apply(r5, r2, [r6, r4]);
        r1 = void 0;
        r2 = Reflect.apply(r3, r1, [r2]);
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F26690
  function make26690(env) {
    return H.capture(function fn26690() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r5 = env;
      r9 = r5[28];
      r8 = r9.current;
      r7 = r5[0];
      r6 = r7.id;
      r4 = r8 !== r6;
      r8 = r5[27];
      r10 = r8.current;
      r6 = r7.url;
      r2 = r4;
      if (!(r2)) {
        r12 = r7.url;
        r11 = r5[25];
        r11 = r11.current;
        r2 = r12 !== r11;
      }
      r3 = r10 !== r6;
      r6 = r7.id;
      r9.current = r6;
      r6 = r7.url;
      r8.current = r6;
      r8 = r5[32];
      r0 = 0;
      r6 = 0;
      if (!(r3)) {
        r9 = r7.scrollY;
        r1 = r9 > r0;
        r9 = 0;
        if (r1) {
          r9 = r7.scrollY;
        }
        r6 = r9;
      }
      r8.current = r6;
      r6 = r5[33];
      r1 = !r3;
      if (!(r3)) {
        r8 = r7.scrollY;
        r1 = r8 > r0;
      }
      r6.current = r1;
      r8 = r5[34];
      r6 = {retried: null, blank: null};
      r8.current = r6;
      r8 = r5[36];
      r6 = [];
      r8.current = r6;
      r6 = r5[38];
      r1 = false;
      r6.current = r1;
      r8 = r5[25];
      r6 = r7.url;
      r8.current = r6;
      r8 = r5[29];
      r6 = "";
      r8.current = r6;
      if (r4) {
        r6 = r5[31];
        r6.current = r1;
        r6 = r5[26];
        r6.current = r1;
        r6 = r5[35];
        r1 = void 0;
        r6 = Reflect.apply(r6, r1, [r0]);
      }
      r8 = r5[24];
      r6 = r7.url;
      r1 = void 0;
      r6 = Reflect.apply(r8, r1, [r6]);
      if (r2) {
        r6 = r5[22];
        r5 = {id: null, url: null};
        r8 = r7.id;
        r5.id = r8;
        r7 = r7.url;
        r5.url = r7;
        r5 = Reflect.apply(r6, r1, [r5]);
      }
      return r1;
    }, env);
  }

  // F26691
  function make26691(env) {
    return H.capture(function fn26691() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r4 = r6[1];
            r3 = r6[50];
            if (r4) { block = 49; continue; }
            r5 = r3.current;
            if (r5) { block = 57; continue; }
            r1 = true;
            r3.current = r1;
            r7 = r6[52];
            r5 = H.text[41];
            r1 = void 0;
            r5 = Reflect.apply(r7, r1, [r5]);
            block = 57; continue;
          case 49:
            r1 = false;
            r3.current = r1;
          case 57:
            r3 = r6[55];
            r5 = r3.current;
            if (!r5) { block = 185; continue; }
            if (r4) { block = 185; continue; }
            r5 = env.p;
            r8 = r5[0];
            r5 = r5[1];
            r7 = r5[14];
            r1 = void 0;
            r7 = Reflect.apply(r8, r1, [r7]);
            r10 = r7.updateBrowserTab;
            r7 = r6[0];
            r9 = r7.id;
            r7 = {scrollY: null};
            r11 = r6[32];
            r11 = r11.current;
            r7.scrollY = r11;
            r7 = Reflect.apply(r10, r1, [r9, r7]);
            r7 = r6[52];
            r5 = r5[15];
            r5 = Reflect.apply(r8, r1, [r5]);
            r5 = r5.previewFindClearScript;
            r5 = Reflect.apply(r5, r1, []);
            r5 = Reflect.apply(r7, r1, [r5]);
            r5 = r6[11];
            r2 = null;
            if (r5 == r2) { block = 177; continue; }
            r5 = Reflect.apply(r5, r1, [r2]);
          case 177:
            r3.current = r4;
            return r1;
          case 185:
            r5 = r3.current;
            if (r5) { block = 296; continue; }
            if (!r4) { block = 296; continue; }
            r7 = r6[52];
            r5 = H.text[42];
            r1 = void 0;
            r5 = Reflect.apply(r7, r1, [r5]);
            r7 = r6[37];
            r5 = r7.current;
            r2 = false;
            r5 = Reflect.apply(r5, r7, [r2]);
            r5 = r6[33];
            r2 = true;
            r5.current = r2;
            r3.current = r4;
            r5 = r6[31];
            r5 = r5.current;
            if (r5) { block = 261; continue; }
            return r1;
          case 261:
            r5 = H.scope(env);
            r7 = globalThis;
            r7 = H.globalValue("setTimeout");
            r0 = 0;
            r6 = make33837(r6);
            r6 = Reflect.apply(r7, r1, [r6, r0]);
            r5[0] = r6;
            r5 = make33838(r5);
            return r5;
          case 296:
            r3.current = r4;
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F26692
  function make26692(env) {
    return H.capture(function fn26692() {
      return make33839(env);
    }, env);
  }

  // F26693
  function make26693(env) {
    return H.capture(function fn26693(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = arg1;
      if (!(r4)) {
        r0 = void 0;
        return r0;
      }
      r3 = env;
      r2 = new RegExp("^(file|javascript):", "i");
      r1 = r2.test;
      r1 = Reflect.apply(r1, r2, [r4]);
      if (!(r1)) {
        r2 = new RegExp("^https?:\\/\\/", "i");
        r1 = r2.test;
        r1 = Reflect.apply(r1, r2, [r4]);
        if (!(r1)) {
          r2 = new RegExp("^(blob|data):", "i");
          r1 = r2.test;
          r1 = Reflect.apply(r1, r2, [r4]);
          if (!(r1)) {
            r2 = new RegExp("^about:", "i");
            r1 = r2.test;
            r2 = Reflect.apply(r1, r2, [r4]);
            r1 = env.p;
            if (!(r2)) {
              r2 = r1[3];
              r5 = r2.Linking;
              r2 = r5.openURL;
              r6 = Reflect.apply(r2, r5, [r4]);
              r5 = r6.catch;
              r0 = void 0;
              r2 = make33840(r0);
              r2 = Reflect.apply(r5, r6, [r2]);
              return r0;
            }
            r2 = r1[0];
            r1 = r1[1];
            r1 = r1[16];
            r0 = void 0;
            r1 = Reflect.apply(r2, r0, [r1]);
            r2 = r1.showToast;
            r1 = {text: null, tone: "warn"};
            r6 = r3[15];
            r5 = "previewBrowser.loadFailed";
            r5 = Reflect.apply(r6, r0, [r5]);
            r1.text = r5;
            r1 = Reflect.apply(r2, r0, [r1]);
            return r0;
          }
          r1 = r3[17];
          r5 = r1.current;
          r0 = null;
          if (!(r5 == r0)) {
            r2 = r5.injectJavaScript;
            r1 = globalThis;
            r7 = H.globalValue("JSON");
            r6 = r7.stringify;
            r8 = Reflect.apply(r6, r7, [r4]);
            r1 = H.globalValue("HermesInternal");
            r7 = r1.concat;
            r6 = ";}catch(e){}})();true;";
            r1 = "(function(){try{window.location.href=";
            r1 = Reflect.apply(r7, r1, [r8, r6]);
            r1 = Reflect.apply(r2, r5, [r1]);
          }
          r0 = void 0;
          return r0;
        }
        r1 = env.p;
        r2 = r1[0];
        r1 = r1[1];
        r1 = r1[14];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
        r2 = r1.openBrowserTab;
        r1 = {incognito: null};
        r5 = r3[2];
        r1.incognito = r5;
        r1 = Reflect.apply(r2, r0, [r4, r1]);
        return r0;
      }
      r1 = env.p;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[16];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r2 = r1.showToast;
      r1 = {text: null, tone: "warn"};
      r4 = r3[15];
      r3 = "previewBrowser.loadFailed";
      r3 = Reflect.apply(r4, r0, [r3]);
      r1.text = r3;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F26694
  function make26694(env) {
    return H.capture(function fn26694(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      r2 = new RegExp("^(file|javascript):", "i");
      r1 = r2.test;
      r1 = Reflect.apply(r1, r2, [r3]);
      if (!(r1)) {
        r2 = new RegExp("^(about|blob|data):", "i");
        r1 = r2.test;
        r1 = Reflect.apply(r1, r2, [r3]);
        if (!(r1)) {
          r2 = new RegExp("^intent:", "i");
          r1 = r2.test;
          r1 = Reflect.apply(r1, r2, [r3]);
          r1 = env.p;
          r1 = r1[3];
          r2 = r1.Linking;
          r1 = r2.openURL;
          r3 = Reflect.apply(r1, r2, [r3]);
          r2 = r3.catch;
          r0 = void 0;
          r1 = make33841(r0);
          r1 = Reflect.apply(r2, r3, [r1]);
          return r0;
        }
        r0 = void 0;
        return r0;
      }
      r3 = env;
      r1 = env.p;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[16];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r2 = r1.showToast;
      r1 = {text: null, tone: "warn"};
      r4 = r3[15];
      r3 = "previewBrowser.loadFailed";
      r3 = Reflect.apply(r4, r0, [r3]);
      r1.text = r3;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F26695
  function make26695(env) {
    return H.capture(function fn26695(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r1 = env;
      r4 = arg1;
      r2 = env.p;
      r3 = r2[0];
      r2 = r2[1];
      r5 = r2[17];
      r0 = void 0;
      r5 = Reflect.apply(r3, r0, [r5]);
      r5 = r5.isDownloadableUrl;
      r6 = Reflect.apply(r5, r0, [r4]);
      r5 = r2[17];
      r5 = Reflect.apply(r3, r0, [r5]);
      if (!(r6)) {
        r6 = r5.isInlineOnlyUrl;
        r6 = Reflect.apply(r6, r0, [r4]);
        if (r6) {
          r6 = r2[16];
          r6 = Reflect.apply(r3, r0, [r6]);
          r7 = r6.showToast;
          r6 = {text: null, tone: "warn"};
          r9 = r1[15];
          r8 = "browser.download.openFailed";
          r8 = Reflect.apply(r9, r0, [r8]);
          r6.text = r8;
          r6 = Reflect.apply(r7, r0, [r6]);
        }
        return r0;
      }
      r5 = r5.canDownloadPreviewFile;
      r5 = Reflect.apply(r5, r0, []);
      if (!(r5)) {
        r5 = r2[16];
        r5 = Reflect.apply(r3, r0, [r5]);
        r6 = r5.showToast;
        r5 = {text: null, tone: "warn"};
        r8 = r1[15];
        r7 = "previewBrowser.downloadFailed";
        r7 = Reflect.apply(r8, r0, [r7]);
        r5.text = r7;
        r5 = Reflect.apply(r6, r0, [r5]);
        return r0;
      }
      r2 = r2[18];
      r2 = Reflect.apply(r3, r0, [r2]);
      r3 = r2.downloadWithReceipt;
      r2 = r1[25];
      r2 = r2.current;
      r3 = Reflect.apply(r3, r0, [r4, r0, r2]);
      r2 = r3.then;
      r1 = make33842(r1);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r0;
    }, env);
  }

  // F26696
  function make26696(env) {
    return H.capture(function fn26696(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = env;
      r3 = r5[25];
      r4 = r3.current;
      if (!(r4)) {
        r0 = void 0;
        return r0;
      }
      r6 = arg1;
      r3 = r5[34];
      r3 = r3.current;
      if (!(r6)) {
        r6 = r3.blank;
        if (!(!(r6 === r4))) {
          r6 = r5[1];
          if (!(r6)) {
            r0 = void 0;
            return r0;
          }
          r2 = null;
          r3.blank = r2;
          r6 = r3.retried;
          if (!(r6 === r4)) {
            r3.retried = r4;
            r6 = r5[51];
            r1 = true;
            r0 = void 0;
            r6 = Reflect.apply(r6, r0, [r1]);
            r5 = r5[17];
            r6 = r5.current;
            if (!(r6 == r2)) {
              r5 = r6.reload;
              r5 = Reflect.apply(r5, r6, []);
            }
            return r0;
          }
          r0 = void 0;
          return r0;
        }
        r0 = void 0;
        return r0;
      }
      r3.blank = r4;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F26697
  function make26697(env) {
    return H.capture(function fn26697() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r2 = r2[61];
      r3 = r2.current;
      r1 = null;
      if (!(r3 === r1)) {
        r3 = globalThis;
        r4 = H.globalValue("clearTimeout");
        r3 = r2.current;
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r2.current = r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F26698
  function make26698(env) {
    return H.capture(function fn26698() {
      const scope = H.scope(env);
      const value = env[63];
      value();
      const value2 = env[62];
      value2.current = false;
      const value3 = env[60];
      const get_current = value3.current;
      const value4 = H.inc(get_current);
      value3.current = value4;
      scope[0] = value4;
      const value5 = env[61];
      const global_setTimeout = H.globalValue("setTimeout");
      const get_p = env.p;
      const value6 = get_p[12];
      const value7 = make33843(scope);
      const value8 = global_setTimeout(value7, value6);
      value5.current = value8;
      return void 0;
    }, env);
  }

  // F26699
  function make26699(env) {
    return H.capture(function fn26699() {
      return make33844(env);
    }, env);
  }

  // F26700
  function make26700(env) {
    return H.capture(function fn26700() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = env;
      r4 = H.scope(null);
      r5 = r3[63];
      r1 = void 0;
      r5 = Reflect.apply(r5, r1, []);
      r5 = globalThis;
      r6 = H.globalValue("Date");
      r5 = r6.now;
      r6 = Reflect.apply(r5, r6, []);
      r4[0] = r6;
      r5 = r3[36];
      r8 = r5.current;
      r7 = r8.filter;
      r4 = make33845(r4);
      r10 = Reflect.apply(r7, r8, [r4]);
      r4 = [];
      r9 = 0;
      r11 = r4;
      r0 = H.append(r11, r10, r9);
      H.own(r4, r0, r6, true);
      r5.current = r4;
      r4 = r4.length;
      r0 = 2;
      if (!(r4 > r0)) {
        r4 = r3[38];
        r2 = false;
        r4.current = r2;
        r4 = r3[51];
        r2 = true;
        r4 = Reflect.apply(r4, r1, [r2]);
        r5 = r3[22];
        r4 = {id: null, url: null};
        r7 = r3[0];
        r6 = r7.id;
        r4.id = r6;
        r6 = r3[25];
        r6 = r6.current;
        if (!(r6)) {
          r6 = r7.url;
        }
        r4.url = r6;
        r4 = Reflect.apply(r5, r1, [r4]);
        r5 = r3[35];
        r4 = make33846(r1);
        r4 = Reflect.apply(r5, r1, [r4]);
        return r1;
      }
      r4 = r3[38];
      r2 = true;
      r4.current = r2;
      r4 = r3[51];
      r2 = false;
      r4 = Reflect.apply(r4, r1, [r2]);
      r4 = r3[7];
      r2 = null;
      if (!(r4 == r2)) {
        r5 = r3[15];
        r3 = "browser.page.crashed";
        r3 = Reflect.apply(r5, r1, [r3]);
        r3 = Reflect.apply(r4, r1, [r3]);
      }
      return r1;
    }, env);
  }

  // F26701
  function make26701(env) {
    return H.capture(function fn26701() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      r2 = env;
      r3 = r2[7];
      r1 = null;
      if (!(r3 == r1)) {
        r0 = void 0;
        r3 = Reflect.apply(r3, r0, [r1]);
      }
      r4 = r2[34];
      r3 = {retried: null, blank: null};
      r4.current = r3;
      r3 = r2[33];
      r1 = true;
      r3.current = r1;
      r3 = r2[38];
      r4 = r3.current;
      if (!(r4)) {
        r4 = r2[17];
        r6 = r4.current;
        if (!(r6)) {
          r0 = void 0;
          return r0;
        }
        r4 = r2[25];
        r5 = r4.current;
        if (!(r5)) {
          r4 = r2[0];
          r5 = r4.url;
        }
        r7 = new RegExp("^https?:", "i");
        r4 = r7.test;
        r4 = Reflect.apply(r4, r7, [r5]);
        r12 = r5;
        if (!(r4)) {
          r4 = r6.reload;
          r4 = Reflect.apply(r4, r6, []);
          r0 = void 0;
          return r0;
        }
        r4 = r12.includes;
        r5 = "?";
        r4 = Reflect.apply(r4, r12, [r5]);
        r11 = r5;
        if (r4) {
          r11 = "&";
        }
        r4 = env.p;
        r15 = r4[6];
        r4 = globalThis;
        r7 = H.globalValue("Date");
        r5 = r7.now;
        r13 = Reflect.apply(r5, r7, []);
        r5 = H.globalValue("HermesInternal");
        r8 = r5.concat;
        r14 = "=";
        r18 = "";
        r17 = r12;
        r16 = r11;
        r9 = Reflect.apply(r8, r18, [r17, r16, r15, r14, r13]);
        r5 = r6.injectJavaScript;
        r8 = H.globalValue("JSON");
        r7 = r8.stringify;
        r9 = Reflect.apply(r7, r8, [r9]);
        r4 = H.globalValue("HermesInternal");
        r8 = r4.concat;
        r7 = ");}catch(e){window.location.reload();}})();true;";
        r4 = "(function(){try{window.location.replace(";
        r4 = Reflect.apply(r8, r4, [r9, r7]);
        r4 = Reflect.apply(r5, r6, [r4]);
        r0 = void 0;
        return r0;
      }
      r0 = false;
      r3.current = r0;
      r4 = r2[36];
      r3 = [];
      r4.current = r3;
      r4 = r2[22];
      r3 = {id: null, url: null};
      r6 = r2[0];
      r5 = r6.id;
      r3.id = r5;
      r5 = r2[25];
      r5 = r5.current;
      if (!(r5)) {
        r5 = r6.url;
      }
      r3.url = r5;
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r3 = r2[51];
      r3 = Reflect.apply(r3, r0, [r1]);
      r3 = r2[35];
      r2 = make33847(r0);
      r2 = Reflect.apply(r3, r0, [r2]);
      return r0;
    }, env);
  }

  // F26702
  function make26702(env) {
    return H.capture(function fn26702(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r2 = env;
      r3 = arg1;
      r3 = r3.nativeEvent;
      r4 = r3.data;
      r6 = env.p;
      r7 = r6[5];
      r0 = void 0;
      r9 = Reflect.apply(r7, r0, [r4]);
      r5 = r6[0];
      r3 = r6[1];
      r8 = r3[10];
      r8 = Reflect.apply(r5, r0, [r8]);
      r8 = r8.CONTEXT_MENU_KIND;
      if (!(r9 === r8)) {
        r9 = Reflect.apply(r7, r0, [r4]);
        r8 = r6[14];
        if (!(r9 === r8)) {
          r9 = Reflect.apply(r7, r0, [r4]);
          r8 = r3[11];
          r8 = Reflect.apply(r5, r0, [r8]);
          r8 = r8.TAB_SWIPE_KIND;
          if (!(r9 === r8)) {
            r9 = Reflect.apply(r7, r0, [r4]);
            r8 = r3[12];
            r8 = Reflect.apply(r5, r0, [r8]);
            r8 = r8.PULL_REFRESH_KIND;
            if (!(r9 === r8)) {
              r8 = r3[9];
              r8 = Reflect.apply(r5, r0, [r8]);
              r9 = r8.dispatchDevToolsMessage;
              r8 = r2[0];
              r8 = r8.id;
              r8 = Reflect.apply(r9, r0, [r4, r8]);
              if (!(r8)) {
                r10 = Reflect.apply(r7, r0, [r4]);
                r7 = r3[19];
                r7 = Reflect.apply(r5, r0, [r7]);
                r7 = r7.PREVIEW_DOC_PROBE_KIND;
                if (!(r10 === r7)) {
                  r7 = r3[15];
                  r7 = Reflect.apply(r5, r0, [r7]);
                  r7 = r7.PREVIEW_FIND_KIND;
                  if (!(r10 === r7)) {
                    r7 = r3[13];
                    r7 = Reflect.apply(r5, r0, [r7]);
                    r9 = r7.consumeAnnotationMessage;
                    r8 = r2[1];
                    r1 = r2[40];
                    r7 = null;
                    if (r1) {
                      r11 = r2[23];
                      if (!(r11)) {
                        r11 = "external";
                      }
                      r7 = r11;
                    }
                    r17 = void 0;
                    r16 = r4;
                    r15 = r10;
                    r14 = r8;
                    r13 = r7;
                    r7 = Reflect.apply(r9, r17, [r16, r15, r14, r13]);
                    if (!(r7)) {
                      r7 = r2[41];
                      if (r7) {
                        r7 = r3[8];
                        r7 = Reflect.apply(r5, r0, [r7]);
                        r7 = r7.webviewUploadRequestOf;
                        r9 = Reflect.apply(r7, r0, [r4]);
                        if (r9) {
                          r7 = r3[20];
                          r7 = Reflect.apply(r5, r0, [r7]);
                          r8 = r7.deliverWebviewUpload;
                          r7 = {request: null, inject: null};
                          r7.request = r9;
                          r9 = make33848(r2);
                          r7.inject = r9;
                          r7 = Reflect.apply(r8, r0, [r7]);
                        }
                      }
                      return r0;
                    }
                    return r0;
                  }
                  r7 = r3[15];
                  r7 = Reflect.apply(r5, r0, [r7]);
                  r7 = r7.previewFindResultOf;
                  r8 = Reflect.apply(r7, r0, [r4]);
                  if (r8) {
                    r7 = r2[11];
                    r1 = null;
                    if (!(r7 == r1)) {
                      r7 = Reflect.apply(r7, r0, [r8]);
                    }
                  }
                  return r0;
                }
                r7 = r2[59];
                r8 = r6[8];
                r1 = Reflect.apply(r8, r0, [r4]);
                r7 = Reflect.apply(r7, r0, [r1]);
                return r0;
              }
              return r0;
            }
            r7 = r2[66];
            r7 = Reflect.apply(r7, r0, []);
            return r0;
          }
          r7 = r3[11];
          r7 = Reflect.apply(r5, r0, [r7]);
          r7 = r7.tabSwipeOf;
          r8 = Reflect.apply(r7, r0, [r4]);
          r1 = null;
          if (!(r8 === r1)) {
            r7 = r2[14];
            if (!(r7 == r1)) {
              r7 = Reflect.apply(r7, r0, [r8]);
            }
          }
          return r0;
        }
        r6 = r6[16];
        r7 = Reflect.apply(r6, r0, [r4]);
        if (r7) {
          r6 = r2[13];
          r1 = null;
          if (!(r6 == r1)) {
            r6 = Reflect.apply(r6, r0, [r7]);
          }
        }
        return r0;
      }
      r3 = r3[10];
      r3 = Reflect.apply(r5, r0, [r3]);
      r3 = r3.contextMenuOf;
      r3 = Reflect.apply(r3, r0, [r4]);
      if (r3) {
        r2 = r2[12];
        r1 = null;
        if (!(r2 == r1)) {
          r2 = Reflect.apply(r2, r0, [r3]);
        }
      }
      return r0;
    }, env);
  }

  // F26703
  function make26703(env) {
    return H.capture(function fn26703() {
      const value = {goBack: null, goForward: null, reload: null, stopLoading: null, find: null, clearFind: null, setViewport: null, getViewport: null, toggleReader: null, setReaderStyle: null, setAnnotating: null, scrollTo: null, scrollToSmoothTop: null, setPageZoom: null, zoomIn: null, zoomOut: null};
      value.goBack = make33849(env);
      value.goForward = make33850(env);
      const value2 = env[66];
      value.reload = value2;
      value.stopLoading = make33851(env);
      value.find = make33852(env);
      value.clearFind = make33853(env);
      value.setViewport = make33854(env);
      value.getViewport = make33855(env);
      value.toggleReader = make33856(env);
      value.setReaderStyle = make33857(env);
      const value3 = env[53];
      value.setAnnotating = value3;
      value.scrollTo = make33858(env);
      value.scrollToSmoothTop = make33859(env);
      value.setPageZoom = make33860(env);
      value.zoomIn = make33861(env);
      value.zoomOut = make33862(env);
      return value;
    }, env);
  }

  // F26704 · onOpenWindow
  function make26704(env) {
    return H.capture(function onOpenWindow(arg1) {
      const value = env[56];
      const get_nativeEvent = arg1.nativeEvent;
      const get_targetUrl = get_nativeEvent.targetUrl;
      return value(get_targetUrl);
    }, env);
  }

  // F26705 · onLoadStart
  function make26705(env) {
    return H.capture(function onLoadStart() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r3 = r2[31];
      r0 = false;
      r3.current = r0;
      r3 = r2[51];
      r1 = true;
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, [r1]);
      r3 = r2[7];
      r1 = null;
      if (!(r3 == r1)) {
        r3 = Reflect.apply(r3, r0, [r1]);
      }
      r2 = r2[64];
      r2 = Reflect.apply(r2, r0, []);
      return r0;
    }, env);
  }

  // F26706 · onLoadProgress
  function make26706(env) {
    return H.capture(function onLoadProgress(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = globalThis;
      r5 = H.globalValue("Math");
      r4 = r5.min;
      r7 = H.globalValue("Math");
      r6 = r7.max;
      r2 = arg1;
      r2 = r2.nativeEvent;
      r3 = r2.progress;
      if (!(r3)) {
        r3 = 0;
      }
      r2 = env;
      r0 = 0;
      r3 = Reflect.apply(r6, r7, [r0, r3]);
      r0 = 1;
      r3 = Reflect.apply(r4, r5, [r0, r3]);
      r2 = r2[6];
      r1 = null;
      if (!(r2 == r1)) {
        r1 = void 0;
        r2 = Reflect.apply(r2, r1, [r3]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F26707 · onLoadEnd
  function make26707(env) {
    return H.capture(function onLoadEnd() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = env;
      r3 = r4[31];
      r0 = true;
      r3.current = r0;
      r3 = r4[26];
      r3.current = r0;
      r3 = r4[63];
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, []);
      r3 = r4[51];
      r1 = false;
      r3 = Reflect.apply(r3, r0, [r1]);
      r3 = r4[62];
      r5 = r3.current;
      if (r5) {
        r3.current = r1;
        r3 = r4[7];
        r2 = null;
        if (!(r3 == r2)) {
          r3 = Reflect.apply(r3, r0, [r2]);
        }
      }
      r3 = r4[38];
      r3.current = r1;
      r6 = r4[52];
      r3 = r4[18];
      r3 = r3.script;
      r3 = Reflect.apply(r6, r0, [r3]);
      r3 = r4[25];
      r5 = r3.current;
      if (r5) {
        r5 = env.p;
        r7 = r5[0];
        r5 = r5[1];
        r5 = r5[19];
        r5 = Reflect.apply(r7, r0, [r5]);
        r5 = r5.previewDocProbeScript;
        r5 = Reflect.apply(r5, r0, []);
        r5 = Reflect.apply(r6, r0, [r5]);
      }
      r5 = env.p;
      r7 = r5[0];
      r5 = r5[1];
      r5 = r5[13];
      r5 = Reflect.apply(r7, r0, [r5]);
      r7 = r5.restoreAnnotation;
      r5 = r3.current;
      r3 = r4[1];
      r5 = Reflect.apply(r7, r0, [r6, r5, r3]);
      r5 = r4[50];
      r5 = r5.current;
      if (r5) {
        r5 = H.text[41];
        r5 = Reflect.apply(r6, r0, [r5]);
      }
      if (r3) {
        r3 = r4[59];
        r3 = Reflect.apply(r3, r0, [r1]);
      }
      r3 = r4[33];
      r5 = r3.current;
      if (r5) {
        r4 = r4[54];
        r4 = Reflect.apply(r4, r0, []);
        r3.current = r1;
      }
      return r0;
    }, env);
  }

  // F26708 · onFileDownload
  function make26708(env) {
    return H.capture(function onFileDownload(arg1) {
      const value = env[58];
      const get_nativeEvent = arg1.nativeEvent;
      const get_downloadUrl = get_nativeEvent.downloadUrl;
      value(get_downloadUrl);
      return void 0;
    }, env);
  }

  // F26709 · onRenderProcessGone
  function make26709(env) {
    return H.capture(function onRenderProcessGone() {
      const value = env[65];
      return value();
    }, env);
  }

  // F26710 · onContentProcessDidTerminate
  function make26710(env) {
    return H.capture(function onContentProcessDidTerminate() {
      const value = env[65];
      return value();
    }, env);
  }

  // F26711 · onShouldStartLoadWithRequest
  function make26711(env) {
    return H.capture(function onShouldStartLoadWithRequest(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = arg1;
      r3 = r2.url;
      if (!(r3)) {
        r3 = "";
      }
      r5 = new RegExp("^(https?|about|data|blob):", "i");
      r4 = r5.test;
      r4 = Reflect.apply(r4, r5, [r3]);
      if (!(r4)) {
        r4 = env;
        r6 = new RegExp("^(file|javascript):", "i");
        r5 = r6.test;
        r5 = Reflect.apply(r5, r6, [r3]);
        if (!(r5)) {
          r2 = r2.isTopFrame;
          r0 = false;
          if (!(r2 === r0)) {
            r2 = r4[57];
            r1 = void 0;
            r2 = Reflect.apply(r2, r1, [r3]);
            return r0;
          }
          r0 = true;
          return r0;
        }
        r2 = env.p;
        r3 = r2[0];
        r2 = r2[1];
        r2 = r2[16];
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
        r3 = r2.showToast;
        r2 = {text: null, tone: "warn"};
        r5 = r4[15];
        r4 = "previewBrowser.loadFailed";
        r4 = Reflect.apply(r5, r0, [r4]);
        r2.text = r4;
        r2 = Reflect.apply(r3, r0, [r2]);
        r0 = false;
        return r0;
      }
      r0 = true;
      return r0;
    }, env);
  }

  // F26712 · onError
  function make26712(env) {
    return H.capture(function onError(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = env;
      r2 = r4[63];
      r0 = void 0;
      r2 = Reflect.apply(r2, r0, []);
      r2 = r4[51];
      r1 = false;
      r2 = Reflect.apply(r2, r0, [r1]);
      r2 = arg1;
      r2 = r2.nativeEvent;
      r6 = r2.code;
      r3 = r2.description;
      if (!(r3)) {
        r3 = "";
      }
      r2 = env.p;
      r5 = r2[0];
      r2 = r2[1];
      r2 = r2[24];
      r2 = Reflect.apply(r5, r0, [r2]);
      r5 = r2.loadErrorTextKey;
      r2 = {platform: "android", code: null, description: null};
      r2.code = r6;
      r2.description = r3;
      r5 = Reflect.apply(r5, r0, [r2]);
      r2 = r4[7];
      r1 = null;
      if (!(r2 == r1)) {
        if (!(r5)) {
          if (!(r3)) {
            r7 = r4[15];
            r6 = "previewBrowser.loadFailed";
            r3 = Reflect.apply(r7, r0, [r6]);
          }
        } else {
          r4 = r4[15];
          r3 = Reflect.apply(r4, r0, [r5]);
        }
        r2 = Reflect.apply(r2, r0, [r3]);
      }
      return r0;
    }, env);
  }

  // F26713 · onNavigationStateChange
  function make26713(env) {
    return H.capture(function onNavigationStateChange(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r4 = env;
      r5 = arg1;
      r7 = r4[10];
      r3 = null;
      if (!(r7 == r3)) {
        r6 = {canGoBack: null, canGoForward: null};
        r8 = r5.canGoBack;
        r6.canGoBack = r8;
        r8 = r5.canGoForward;
        r6.canGoForward = r8;
        r1 = void 0;
        r6 = Reflect.apply(r7, r1, [r6]);
      }
      r6 = r5.url;
      if (!(r6)) {
        r6 = "";
      }
      r7 = env.p;
      r7 = r7[7];
      r1 = void 0;
      r7 = Reflect.apply(r7, r1, [r6]);
      if (!(r7 === r6)) {
        r8 = r4[52];
        r6 = globalThis;
        r10 = H.globalValue("JSON");
        r9 = r10.stringify;
        r11 = Reflect.apply(r9, r10, [r7]);
        r6 = H.globalValue("HermesInternal");
        r10 = r6.concat;
        r9 = ");}catch(e){}})();true;";
        r6 = "(function(){try{window.history.replaceState(window.history.state,'',";
        r6 = Reflect.apply(r10, r6, [r11, r9]);
        r6 = Reflect.apply(r8, r1, [r6]);
      }
      r8 = new RegExp("^https?:\\/\\/", "i");
      r6 = r8.test;
      r6 = Reflect.apply(r6, r8, [r7]);
      if (r6) {
        r6 = r4[25];
        r8 = r6.current;
        if (!(r7 === r8)) {
          r8 = r4[26];
          r9 = r8.current;
          if (r9) {
            r9 = r4[32];
            r0 = 0;
            r9.current = r0;
            r9 = r4[33];
            r2 = false;
            r9.current = r2;
            r8.current = r2;
          }
          r6.current = r7;
          r6 = r4[24];
          r6 = Reflect.apply(r6, r1, [r7]);
          r6 = r4[4];
          if (!(r6 == r3)) {
            r6 = Reflect.apply(r6, r1, [r7]);
          }
        }
      }
      r6 = r5.title;
      if (!(r6)) {
        r6 = "";
      }
      r5 = r6.trim;
      r5 = Reflect.apply(r5, r6, []);
      if (r5) {
        r6 = r4[29];
        r7 = r6.current;
        if (!(r5 === r7)) {
          r6.current = r5;
          r4 = r4[3];
          if (!(r4 == r3)) {
            r4 = Reflect.apply(r4, r1, [r5]);
          }
        }
      }
      return r1;
    }, env);
  }

  // F26714 · onScroll
  function make26714(env) {
    return H.capture(function onScroll(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r5 = env;
      r4 = r5[1];
      r1 = void 0;
      if (!(r4)) {
        return r1;
      }
      r4 = r5[33];
      r4 = r4.current;
      if (!(r4)) {
        r4 = arg1;
        r4 = r4.nativeEvent;
        r4 = r4.contentOffset;
        r2 = null;
        r3 = r4 == r2;
        r8 = void 0;
        if (!(r3)) {
          r8 = r4.y;
        }
        if (!(!(r8 == r2))) {
          r8 = 0;
        }
        r4 = r5[32];
        r6 = globalThis;
        r7 = H.globalValue("Math");
        r6 = r7.max;
        r0 = 0;
        r6 = Reflect.apply(r6, r7, [r0, r8]);
        r4.current = r6;
        r7 = r5[8];
        if (!(r7 == r2)) {
          r6 = r4.current;
          r6 = Reflect.apply(r7, r1, [r6]);
        }
        r5 = r5[9];
        if (!(r5 == r2)) {
          r4 = r4.current;
          r4 = Reflect.apply(r5, r1, [r4]);
        }
        return r1;
      }
      return r1;
    }, env);
  }

  // F33836
  function make33836(env) {
    return H.capture(function fn33836() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[9];
      const value4 = value(value3);
      const get_unregisterDevToolsTarget = value4.unregisterDevToolsTarget;
      const value5 = env[0];
      const get_id = value5.id;
      return get_unregisterDevToolsTarget(get_id);
    }, env);
  }

  // F33837
  function make33837(env) {
    return H.capture(function fn33837() {
      const value = env[54];
      value();
      const value2 = env[33];
      value2.current = false;
      return void 0;
    }, env);
  }

  // F33838
  function make33838(env) {
    return H.capture(function fn33838() {
      const global_clearTimeout = H.globalValue("clearTimeout");
      const value = env[0];
      return global_clearTimeout(value);
    }, env);
  }

  // F33839
  function make33839(env) {
    return H.capture(function fn33839() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[14];
      const value4 = value(value3);
      const get_updateBrowserTab = value4.updateBrowserTab;
      const value5 = env[0];
      const get_id = value5.id;
      const value6 = {scrollY: null};
      const value7 = env[32];
      const get_current = value7.current;
      value6.scrollY = get_current;
      get_updateBrowserTab(get_id, value6);
      return void 0;
    }, env);
  }

  // F33840
  function make33840(env) {
    return H.capture(function fn33840() {
      return void 0;
    }, env);
  }

  // F33841
  function make33841(env) {
    return H.capture(function fn33841() {
      return void 0;
    }, env);
  }

  // F33842
  function make33842(env) {
    return H.capture(function fn33842(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = arg1;
            r1 = "shared";
            if (r2 === r1) { block = 83; continue; }
            r1 = "cancelled";
            if (r2 === r1) { block = 138; continue; }
            r1 = env.p;
            r2 = r1[0];
            r1 = r1[1];
            r1 = r1[16];
            r0 = void 0;
            r1 = Reflect.apply(r2, r0, [r1]);
            r2 = r1.showToast;
            r1 = {text: null, tone: "warn"};
            r5 = r3[15];
            r4 = "previewBrowser.downloadFailed";
            r4 = Reflect.apply(r5, r0, [r4]);
            r1.text = r4;
            r1 = Reflect.apply(r2, r0, [r1]);
            block = 138; continue;
          case 83:
            r1 = env.p;
            r2 = r1[0];
            r1 = r1[1];
            r1 = r1[16];
            r0 = void 0;
            r1 = Reflect.apply(r2, r0, [r1]);
            r2 = r1.showToast;
            r1 = {text: null};
            r4 = r3[15];
            r3 = "previewBrowser.downloadStarted";
            r3 = Reflect.apply(r4, r0, [r3]);
            r1.text = r3;
            r1 = Reflect.apply(r2, r0, [r1]);
          case 138:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F33843
  function make33843(env) {
    return H.capture(function fn33843() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env.p;
      r4 = r3[61];
      r2 = null;
      r4.current = r2;
      r4 = env;
      r5 = r4[0];
      r4 = r3[60];
      r4 = r4.current;
      if (!(!(r5 === r4))) {
        r4 = r3[30];
        r4 = r4.current;
        if (!(r4)) {
          r0 = void 0;
          return r0;
        }
        r4 = r3[62];
        r0 = true;
        r4.current = r0;
        r4 = r3[17];
        r5 = r4.current;
        if (!(r5 == r2)) {
          r4 = r5.stopLoading;
          r4 = Reflect.apply(r4, r5, []);
        }
        r4 = r3[51];
        r1 = false;
        r0 = void 0;
        r4 = Reflect.apply(r4, r0, [r1]);
        r4 = r3[33];
        r4.current = r1;
        r4 = r3[7];
        if (!(r4 == r2)) {
          r5 = r3[15];
          r3 = "browser.page.crashed";
          r3 = Reflect.apply(r5, r0, [r3]);
          r3 = Reflect.apply(r4, r0, [r3]);
        }
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F33844
  function make33844(env) {
    return H.capture(function fn33844() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = env;
      r4 = r5[63];
      r2 = void 0;
      r4 = Reflect.apply(r4, r2, []);
      r4 = r5[39];
      r6 = r4.current;
      r3 = null;
      if (!(r6 === r3)) {
        r6 = globalThis;
        r7 = H.globalValue("clearTimeout");
        r6 = r4.current;
        r6 = Reflect.apply(r7, r2, [r6]);
        r4.current = r3;
      }
      r4 = env.p;
      r1 = r4[13];
      if (!(r1)) {
        return r2;
      }
      r7 = r1.stay;
      r6 = r7.delete;
      r5 = r5[0];
      r5 = r5.id;
      r5 = Reflect.apply(r6, r7, [r5]);
      r5 = r1.stay;
      r5 = r5.size;
      r0 = 0;
      if (!(!(r5 === r0))) {
        r4[13] = r3;
      }
      return r2;
    }, env);
  }

  // F33845
  function make33845(env) {
    return H.capture(function fn33845(arg1) {
      const value = env[0];
      const value2 = value - arg1;
      return value2 < 120000;
    }, env);
  }

  // F33846
  function make33846(env) {
    return H.capture(function fn33846(arg1) {
      return arg1 + 1;
    }, env);
  }

  // F33847
  function make33847(env) {
    return H.capture(function fn33847(arg1) {
      return arg1 + 1;
    }, env);
  }

  // F33848 · inject
  function make33848(env) {
    return H.capture(function inject(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r1 = r1[17];
      r4 = r1.current;
      r0 = null;
      r0 = r4 == r0;
      r1 = void 0;
      if (!(r0)) {
        r3 = arg1;
        r2 = r4.injectJavaScript;
        r1 = Reflect.apply(r2, r4, [r3]);
      }
      return r1;
    }, env);
  }

  // F33849 · goBack
  function make33849(env) {
    return H.capture(function goBack() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r3 = r2[7];
      r0 = null;
      if (!(r3 == r0)) {
        r1 = void 0;
        r3 = Reflect.apply(r3, r1, [r0]);
      }
      r2 = r2[17];
      r3 = r2.current;
      if (!(r3 == r0)) {
        r2 = r3.goBack;
        r2 = Reflect.apply(r2, r3, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F33850 · goForward
  function make33850(env) {
    return H.capture(function goForward() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r3 = r2[7];
      r0 = null;
      if (!(r3 == r0)) {
        r1 = void 0;
        r3 = Reflect.apply(r3, r1, [r0]);
      }
      r2 = r2[17];
      r3 = r2.current;
      if (!(r3 == r0)) {
        r2 = r3.goForward;
        r2 = Reflect.apply(r2, r3, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F33851 · stopLoading
  function make33851(env) {
    return H.capture(function stopLoading() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[17];
      r4 = r3.current;
      r0 = null;
      if (!(r4 == r0)) {
        r3 = r4.stopLoading;
        r3 = Reflect.apply(r3, r4, []);
      }
      r2 = r2[51];
      r1 = false;
      r0 = void 0;
      r2 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F33852 · find
  function make33852(env) {
    return H.capture(function find(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = env;
      r5 = arg1;
      r4 = r5.trim;
      r8 = Reflect.apply(r4, r5, []);
      r4 = r3[52];
      r5 = env.p;
      r6 = r5[0];
      r5 = r5[1];
      r5 = r5[15];
      r0 = void 0;
      r5 = Reflect.apply(r6, r0, [r5]);
      if (!(r8)) {
        r6 = r5.previewFindClearScript;
        r6 = Reflect.apply(r6, r0, []);
        r6 = Reflect.apply(r4, r0, [r6]);
        r3 = r3[11];
        r1 = null;
        if (!(r3 == r1)) {
          r3 = Reflect.apply(r3, r0, [r1]);
        }
        return r0;
      }
      r3 = arg3;
      r7 = r5.previewFindScript;
      r1 = null;
      r2 = r3 == r1;
      r6 = void 0;
      if (!(r2)) {
        r6 = r3.caseSensitive;
      }
      if (!(!(r6 == r1))) {
        r6 = false;
      }
      r2 = r3 == r1;
      r5 = void 0;
      if (!(r2)) {
        r5 = r3.wholeWord;
      }
      if (!(!(r5 == r1))) {
        r5 = false;
      }
      r11 = arg2;
      r13 = void 0;
      r12 = r8;
      r10 = r6;
      r9 = r5;
      r3 = Reflect.apply(r7, r13, [r12, r11, r10, r9]);
      r3 = Reflect.apply(r4, r0, [r3]);
      return r0;
    }, env);
  }

  // F33853 · clearFind
  function make33853(env) {
    return H.capture(function clearFind() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r4 = r2[52];
      r3 = env.p;
      r5 = r3[0];
      r3 = r3[1];
      r3 = r3[15];
      r0 = void 0;
      r3 = Reflect.apply(r5, r0, [r3]);
      r3 = r3.previewFindClearScript;
      r3 = Reflect.apply(r3, r0, []);
      r3 = Reflect.apply(r4, r0, [r3]);
      r2 = r2[11];
      r1 = null;
      if (!(r2 == r1)) {
        r2 = Reflect.apply(r2, r0, [r1]);
      }
      return r0;
    }, env);
  }

  // F33854 · setViewport
  function make33854(env) {
    return H.capture(function setViewport(arg1) {
      const value = env[18];
      const get_select = value.select;
      Reflect.apply(get_select, value, [arg1]);
      return void 0;
    }, env);
  }

  // F33855 · getViewport
  function make33855(env) {
    return H.capture(function getViewport() {
      const value = env[18];
      return value.viewport;
    }, env);
  }

  // F33856 · toggleReader
  function make33856(env) {
    return H.capture(function toggleReader(arg1) {
      const value = env[52];
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[21];
      const value5 = value2(value4);
      const get_readerToggleScript = value5.readerToggleScript;
      const value6 = get_readerToggleScript(arg1);
      value(value6);
      return void 0;
    }, env);
  }

  // F33857 · setReaderStyle
  function make33857(env) {
    return H.capture(function setReaderStyle(arg1) {
      const value = env[52];
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[21];
      const value5 = value2(value4);
      const get_readerUpdateScript = value5.readerUpdateScript;
      const value6 = get_readerUpdateScript(arg1);
      value(value6);
      return void 0;
    }, env);
  }

  // F33858 · scrollTo
  function make33858(env) {
    return H.capture(function scrollTo(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r6 = arg1;
      r3 = globalThis;
      r4 = H.globalValue("Number");
      r2 = r4.isFinite;
      r2 = Reflect.apply(r2, r4, [r6]);
      if (!(r2)) {
        r1 = void 0;
        return r1;
      }
      r2 = env;
      r4 = r2[32];
      r5 = H.globalValue("Math");
      r3 = r5.max;
      r0 = 0;
      r3 = Reflect.apply(r3, r5, [r0, r6]);
      r4.current = r3;
      r2 = r2[54];
      r1 = void 0;
      r2 = Reflect.apply(r2, r1, []);
      return r1;
    }, env);
  }

  // F33859 · scrollToSmoothTop
  function make33859(env) {
    return H.capture(function scrollToSmoothTop() {
      const value = env[32];
      value.current = 0;
      const value2 = env[33];
      value2.current = false;
      const value3 = env[52];
      value3("(function(){try{window.scrollTo({top:0,left:0,behavior:\"smooth\"});}catch(e){window.scrollTo(0,0);}})();true;");
      return void 0;
    }, env);
  }

  // F33860 · setPageZoom
  function make33860(env) {
    return H.capture(function setPageZoom(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r12 = arg1;
            r11 = globalThis;
            r7 = H.globalValue("Number");
            r6 = r7.isFinite;
            r6 = Reflect.apply(r6, r7, [r12]);
            if (!r6) { block = 305; continue; }
            r3 = 0;
            if (r12 <= r3) { block = 305; continue; }
            r6 = env;
            r13 = env.p;
            r9 = H.globalValue("Math");
            r8 = r9.min;
            r4 = r13[10];
            r10 = H.globalValue("Math");
            r7 = r10.max;
            r5 = r13[9];
            r7 = Reflect.apply(r7, r10, [r5, r12]);
            r7 = Reflect.apply(r8, r9, [r4, r7]);
            r8 = r6[17];
            r10 = r8.current;
            r4 = null;
            r5 = r10 == r4;
            r4 = void 0;
            r8 = void 0;
            if (r5) { block = 112; continue; }
            r8 = r10.zoomIn;
          case 112:
            if (!(typeof r8 === "function")) { block = 303; continue; }
            r8 = r10.zoomOut;
            if (!(typeof r8 === "function")) { block = 303; continue; }
            r12 = H.globalValue("Math");
            r9 = r12.round;
            r14 = H.globalValue("Math");
            r13 = r14.log;
            r8 = r6[20];
            r8 = r8.current;
            r8 = r7 / r8;
            r13 = Reflect.apply(r13, r14, [r8]);
            r14 = H.globalValue("Math");
            r8 = r14.log;
            r0 = 1.25;
            r8 = Reflect.apply(r8, r14, [r0]);
            r8 = r13 / r8;
            r9 = Reflect.apply(r9, r12, [r8]);
            r12 = H.globalValue("Math");
            r8 = r12.abs;
            r8 = Reflect.apply(r8, r12, [r9]);
            r5 = r3 < r8;
            r2 = 1;
            r0 = 0;
            if (!r5) { block = 292; continue; }
          case 239:
            r1 = r0;
            if (r9 > r3) { block = 258; continue; }
            r8 = r10.zoomOut;
            r8 = Reflect.apply(r8, r10, []);
            block = 268; continue;
          case 258:
            r8 = r10.zoomIn;
            r8 = Reflect.apply(r8, r10, []);
          case 268:
            r0 = r1 + r2;
            r12 = H.globalValue("Math");
            r8 = r12.abs;
            r8 = Reflect.apply(r8, r12, [r9]);
            if (r0 < r8) { block = 239; continue; }
          case 292:
            r6 = r6[21];
            r6 = Reflect.apply(r6, r4, [r7]);
            return r4;
          case 303:
            return r4;
          case 305:
            r4 = void 0;
            return r4;
        }
      }
    }, env);
  }

  // F33861 · zoomIn
  function make33861(env) {
    return H.capture(function zoomIn() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r2 = r3[17];
      r4 = r2.current;
      r1 = null;
      if (!(r4 == r1)) {
        r2 = r4.zoomIn;
        if (!(r2 == r1)) {
          r2 = Reflect.apply(r2, r4, []);
        }
      }
      r2 = r3[21];
      r3 = r3[20];
      r3 = r3.current;
      r0 = 1.25;
      r0 = r3 * r0;
      r1 = void 0;
      r2 = Reflect.apply(r2, r1, [r0]);
      return r1;
    }, env);
  }

  // F33862 · zoomOut
  function make33862(env) {
    return H.capture(function zoomOut() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r2 = r3[17];
      r4 = r2.current;
      r1 = null;
      if (!(r4 == r1)) {
        r2 = r4.zoomOut;
        if (!(r2 == r1)) {
          r2 = Reflect.apply(r2, r4, []);
        }
      }
      r2 = r3[21];
      r3 = r3[20];
      r3 = r3.current;
      r0 = 1.25;
      r0 = r3 / r0;
      r1 = void 0;
      r2 = Reflect.apply(r2, r1, [r0]);
      return r1;
    }, env);
  }

  return make2312(void 0);
};
