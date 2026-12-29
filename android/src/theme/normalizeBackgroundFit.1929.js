// Metro 1929 · normalizeBackgroundFit
module.exports = function(H) {
  // F1930
  function make1930(env) {
    return H.capture(function module1929(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      r8 = H.scope(env);
      r7 = exports;
      r10 = make13594(r8);
      r8[7] = r10;
      r9 = make13595(r8);
      r8[8] = r9;
      r11 = make13596(r8);
      r8[9] = r11;
      r6 = make13598(r8);
      r8[10] = r6;
      r4 = void 0;
      r12 = make13599(r4);
      r8[11] = r12;
      r13 = globalThis;
      r16 = H.globalValue("Object");
      r15 = r16.defineProperty;
      r14 = "__esModule";
      r13 = {value: true};
      r13 = Reflect.apply(r15, r16, [r7, r14, r13]);
      r7.BACKGROUND_DIM_MAX = r4;
      r7.BACKGROUND_DIM_MIN = r4;
      r7.BACKGROUND_SCRIM_BY_THEME = r4;
      r7.BRAND_NAME_MAX_LENGTH = r4;
      r7.DEFAULT_BACKGROUND_FIT = r4;
      r7.DEFAULT_BACKGROUND_SCOPE = r4;
      r7.DEFAULT_BRAND_NAME = r4;
      r7.backgroundDimFromProgress = r4;
      r7.backgroundDimProgress = r4;
      r13 = make13602(r4);
      r7.backgroundResizeMode = r13;
      r13 = make13606(r4);
      r7.brandBackgroundFileName = r13;
      r13 = make13604(r4);
      r7.brandLogoExtension = r13;
      r13 = make13605(r4);
      r7.brandLogoFileName = r13;
      r13 = make13603(r4);
      r7.composerWallpaperBox = r13;
      r7.isBrandFileName = r12;
      r7.normalizeBackgroundDim = r11;
      r7.normalizeBackgroundFit = r10;
      r7.normalizeBackgroundScope = r9;
      r7.normalizeBrandName = r6;
      r6 = make13600(r8);
      r7.parseBrandRecord = r6;
      r6 = make13597(r8);
      r7.resolveBackgroundScrim = r6;
      r6 = make13601(r8);
      r7.serializeBrandRecord = r6;
      r6 = "Pilot";
      r7.DEFAULT_BRAND_NAME = r6;
      r0 = 16;
      r7.BRAND_NAME_MAX_LENGTH = r0;
      r8[0] = r0;
      r6 = "cover";
      r7.DEFAULT_BACKGROUND_FIT = r6;
      r8[1] = r6;
      r6 = "messages";
      r7.DEFAULT_BACKGROUND_SCOPE = r6;
      r8[2] = r6;
      r6 = {light: 0.82, dark: 0.72};
      r7.BACKGROUND_SCRIM_BY_THEME = r6;
      r8[3] = r6;
      r0 = 0.6;
      r7.BACKGROUND_DIM_MIN = r0;
      r8[4] = r0;
      r2 = 0.95;
      r7.BACKGROUND_DIM_MAX = r2;
      r8[5] = r2;
      r6 = {name: "", logoFile: "", cardLogoFile: "", backgroundFile: "", backgroundFit: "cover", backgroundScope: "messages", backgroundComposer: false, backgroundDim: null};
      r8[6] = r6;
      r8 = [];
      r6 = {code: "(function backgroundDimFromProgress_brandTs1(progress){let[BACKGROUND_DIM_MIN,BACKGROUND_DIM_MAX]=this.__closure;const p=Math.min(1,Math.max(0,Number.isFinite(progress)?progress:0));return BACKGROUND_DIM_MIN+(BACKGROUND_DIM_MAX-BACKGROUND_DIM_MIN)*p;})"};
      r8[0] = r6;
      r8[1] = r0;
      r8[2] = r2;
      r6 = H.scope(env);
      r6[0] = r4;
      r6[1] = r4;
      r12 = r8;
      r9 = H.begin(r12);
      r8 = r12;
      step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
      r8 = r9;
      r3 = r8 === r4;
      r8 = void 0;
      if (!(r3)) {
        r8 = r10;
      }
      r11 = void 0;
      if (!(r3)) {
        r10 = r12;
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r13 = r9;
        r5 = r13 === r4;
        r11 = void 0;
        r3 = r5;
        if (!(r5)) {
          r11 = r10;
          r3 = r5;
        }
      }
      r6[0] = r11;
      r10 = void 0;
      if (!(r3)) {
        step = H.next(r9); if (step) { r12 = step.value; } else { r9 = r12 = void 0; };
        r13 = r9;
        r5 = r13 === r4;
        r10 = void 0;
        r3 = r5;
        if (!(r5)) {
          r10 = r12;
          r3 = r5;
        }
      }
      r6[1] = r10;
      if (!(r3)) {
        H.close(r9, false);
      }
      r6 = make24517(r6);
      r9 = [];
      r9[0] = r11;
      r9[1] = r10;
      r6.__closure = r9;
      r1 = 13003199484607.0;
      r6.__workletHash = r1;
      r6.__initData = r8;
      r7.backgroundDimFromProgress = r6;
      r8 = [];
      r6 = {code: "(function backgroundDimProgress_brandTs2(dim){let[BACKGROUND_DIM_MAX,BACKGROUND_DIM_MIN]=this.__closure;const span=BACKGROUND_DIM_MAX-BACKGROUND_DIM_MIN;return Math.min(1,Math.max(0,(dim-BACKGROUND_DIM_MIN)/span));})"};
      r8[0] = r6;
      r8[1] = r2;
      r8[2] = r0;
      r6 = H.scope(env);
      r6[0] = r4;
      r6[1] = r4;
      r12 = r8;
      r9 = H.begin(r12);
      r8 = r12;
      step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
      r8 = r9;
      r3 = r8 === r4;
      r8 = void 0;
      if (!(r3)) {
        r8 = r10;
      }
      r11 = void 0;
      if (!(r3)) {
        r10 = r12;
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r13 = r9;
        r5 = r13 === r4;
        r11 = void 0;
        r3 = r5;
        if (!(r5)) {
          r11 = r10;
          r3 = r5;
        }
      }
      r6[0] = r11;
      r10 = void 0;
      if (!(r3)) {
        step = H.next(r9); if (step) { r12 = step.value; } else { r9 = r12 = void 0; };
        r13 = r9;
        r5 = r13 === r4;
        r10 = void 0;
        r3 = r5;
        if (!(r5)) {
          r10 = r12;
          r3 = r5;
        }
      }
      r6[1] = r10;
      if (!(r3)) {
        H.close(r9, false);
      }
      r6 = make24518(r6);
      r9 = [];
      r9[0] = r11;
      r9[1] = r10;
      r6.__closure = r9;
      r0 = 3265571653646.0;
      r6.__workletHash = r0;
      r6.__initData = r8;
      r7.backgroundDimProgress = r6;
      return r4;
    }, env);
  }

  // F13594 · normalizeBackgroundFit
  function make13594(env) {
    return H.capture(function normalizeBackgroundFit(arg1) {
      var r0, r1;
      r0 = "contain";
      r1 = arg1;
      if (!(r1 === r0)) {
        r1 = env;
        r0 = r1[1];
      }
      return r0;
    }, env);
  }

  // F13595 · normalizeBackgroundScope
  function make13595(env) {
    return H.capture(function normalizeBackgroundScope(arg1) {
      var r0, r1;
      r0 = "page";
      r1 = arg1;
      if (!(r1 === r0)) {
        r1 = env;
        r0 = r1[2];
      }
      return r0;
    }, env);
  }

  // F13596 · normalizeBackgroundDim
  function make13596(env) {
    return H.capture(function normalizeBackgroundDim(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r9 = arg1;
      if (!(!(typeof r9 === "number"))) {
        r4 = globalThis;
        r6 = H.globalValue("Number");
        r5 = r6.isFinite;
        r5 = Reflect.apply(r5, r6, [r9]);
        if (r5) {
          r10 = env;
          r7 = H.globalValue("Math");
          r6 = r7.min;
          r2 = r10[5];
          r8 = H.globalValue("Math");
          r5 = r8.max;
          r3 = r10[4];
          r5 = Reflect.apply(r5, r8, [r3, r9]);
          r6 = Reflect.apply(r6, r7, [r2, r5]);
          r5 = H.globalValue("Math");
          r4 = r5.round;
          r0 = 1000;
          r1 = r6 * r0;
          r4 = Reflect.apply(r4, r5, [r1]);
          r0 = r4 / r0;
          return r0;
        }
      }
      r2 = null;
      return r2;
    }, env);
  }

  // F13597 · resolveBackgroundScrim
  function make13597(env) {
    return H.capture(function resolveBackgroundScrim(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r13 = arg1;
            r7 = arg2;
            if (!(typeof r13 === "number")) { block = 38; continue; }
            r8 = globalThis;
            r9 = H.globalValue("Number");
            r5 = r9.isFinite;
            r5 = Reflect.apply(r5, r9, [r13]);
            if (r5) { block = 60; continue; }
          case 38:
            r9 = r6[3];
            r5 = r9[r7];
            r2 = null;
            if (!(r5 == r2)) { block = 58; continue; }
            r5 = r9.light;
          case 58:
            return r5;
          case 60:
            r2 = null;
            r5 = null;
            if (!(typeof r13 === "number")) { block = 165; continue; }
            r10 = H.globalValue("Number");
            r9 = r10.isFinite;
            r9 = Reflect.apply(r9, r10, [r13]);
            r5 = null;
            if (!r9) { block = 165; continue; }
            r11 = H.globalValue("Math");
            r10 = r11.min;
            r4 = r6[5];
            r12 = H.globalValue("Math");
            r9 = r12.max;
            r3 = r6[4];
            r9 = Reflect.apply(r9, r12, [r3, r13]);
            r10 = Reflect.apply(r10, r11, [r4, r9]);
            r9 = H.globalValue("Math");
            r8 = r9.round;
            r0 = 1000;
            r1 = r10 * r0;
            r8 = Reflect.apply(r8, r9, [r1]);
            r5 = r8 / r0;
          case 165:
            if (!(r5 == r2)) { block = 177; continue; }
            r6 = r6[3];
            r5 = r6[r7];
          case 177:
            return r5;
        }
      }
    }, env);
  }

  // F13598 · normalizeBrandName
  function make13598(env) {
    return H.capture(function normalizeBrandName(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = arg1;
      if (!(!(typeof r3 === "string"))) {
        r2 = r3.trim;
        r2 = Reflect.apply(r2, r3, []);
        if (!(r2)) {
          r3 = "";
          return r3;
        }
        r5 = env;
        r3 = globalThis;
        r4 = H.globalValue("Array");
        r3 = r4.from;
        r4 = Reflect.apply(r3, r4, [r2]);
        r3 = r4.length;
        r1 = r5[0];
        if (!(!(r3 > r1))) {
          r3 = r4.slice;
          r0 = 0;
          r5 = Reflect.apply(r3, r4, [r0, r1]);
          r4 = r5.join;
          r3 = "";
          r2 = Reflect.apply(r4, r5, [r3]);
        }
        return r2;
      }
      r2 = "";
      return r2;
    }, env);
  }

  // F13599 · isBrandFileName
  function make13599(env) {
    return H.capture(function isBrandFileName(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      if (!(!(typeof r3 === "string"))) {
        if (r3) {
          r1 = ".";
          if (!(r3 === r1)) {
            r2 = r3.includes;
            r1 = "..";
            r1 = Reflect.apply(r2, r3, [r1]);
            if (!(r1)) {
              r2 = new RegExp("[/\\\\]", "");
              r1 = r2.test;
              r1 = Reflect.apply(r1, r2, [r3]);
              r0 = !r1;
              return r0;
            }
          }
          r0 = false;
          return r0;
        }
      }
      r0 = false;
      return r0;
    }, env);
  }

  // F13600 · parseBrandRecord
  function make13600(env) {
    return H.capture(function parseBrandRecord(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r5 = arg1;
              r4 = void 0;
              r0 = void 0;
              if (r5) { block = 28; continue; }
              r2 = {};
              r8 = r1[6];
              r9 = r2;
              r3 = H.spread(r9, r8);
              return r2;
            case 28:
              handler = 269;
              r2 = globalThis;
              r3 = H.globalValue("JSON");
              r2 = r3.parse;
              r0 = Reflect.apply(r2, r3, [r5]);
              handler = -1;
              r2 = r0;
              if (!r2) { block = 254; continue; }
              r2 = r0;
              if (!(typeof r2 === "object")) { block = 254; continue; }
              r2 = r0;
              r0 = {name: null, logoFile: null, cardLogoFile: null, backgroundFile: null, backgroundFit: null, backgroundScope: null, backgroundComposer: null, backgroundDim: null};
              r5 = r1[10];
              r3 = r2.name;
              r3 = Reflect.apply(r5, r4, [r3]);
              r0.name = r3;
              r6 = r1[11];
              r3 = r2.logo;
              r7 = Reflect.apply(r6, r4, [r3]);
              r3 = "";
              r5 = r3;
              if (!r7) { block = 124; continue; }
              r5 = r2.logo;
            case 124:
              handler = -1;
              r0.logoFile = r5;
              r5 = r2.cardLogo;
              r7 = Reflect.apply(r6, r4, [r5]);
              r5 = r3;
              if (!r7) { block = 151; continue; }
              r5 = r2.cardLogo;
            case 151:
              handler = -1;
              r0.cardLogoFile = r5;
              r5 = r2.background;
              r5 = Reflect.apply(r6, r4, [r5]);
              if (!r5) { block = 175; continue; }
              r3 = r2.background;
            case 175:
              handler = -1;
              r0.backgroundFile = r3;
              r5 = r1[7];
              r3 = r2.fit;
              r3 = Reflect.apply(r5, r4, [r3]);
              r0.backgroundFit = r3;
              r5 = r1[8];
              r3 = r2.scope;
              r3 = Reflect.apply(r5, r4, [r3]);
              r0.backgroundScope = r3;
              r5 = r2.composer;
              r3 = true;
              r3 = r5 === r3;
              r0.backgroundComposer = r3;
              r3 = r1[9];
              r2 = r2.dim;
              r2 = Reflect.apply(r3, r4, [r2]);
              r0.backgroundDim = r2;
              return r0;
            case 254:
              handler = -1;
              r0 = {};
              r8 = r1[6];
              r9 = r0;
              r2 = H.spread(r9, r8);
              return r0;
            case 269:
              handler = -1;
              r0 = caught;
              r0 = {};
              r8 = r1[6];
              r9 = r0;
              r1 = H.spread(r9, r8);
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

  // F13601 · serializeBrandRecord
  function make13601(env) {
    return H.capture(function serializeBrandRecord(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r6 = arg1;
      r7 = r6.name;
      if (!(r7)) {
        r7 = r6.logoFile;
        if (!(r7)) {
          r7 = r6.cardLogoFile;
          if (!(r7)) {
            r7 = r6.backgroundFile;
            if (!(r7)) {
              r2 = null;
              return r2;
            }
          }
        }
      }
      r8 = {};
      r7 = r6.name;
      if (r7) {
        r7 = r6.name;
        r8.name = r7;
      }
      r7 = r6.logoFile;
      if (r7) {
        r7 = r6.logoFile;
        r8.logo = r7;
      }
      r7 = r6.cardLogoFile;
      if (r7) {
        r7 = r6.cardLogoFile;
        r8.cardLogo = r7;
      }
      r7 = r6.backgroundFile;
      if (r7) {
        r7 = r6.backgroundFile;
        r8.background = r7;
        r9 = r6.backgroundFit;
        r7 = "contain";
        if (!(!(r9 === r7))) {
          r8.fit = r7;
        }
        r9 = r6.backgroundScope;
        r7 = "page";
        if (!(!(r9 === r7))) {
          r8.scope = r7;
        }
        r7 = r6.backgroundComposer;
        if (r7) {
          r2 = true;
          r8.composer = r2;
        }
        r12 = r6.backgroundDim;
        r3 = null;
        r2 = null;
        if (!(!(typeof r12 === "number"))) {
          r6 = globalThis;
          r9 = H.globalValue("Number");
          r7 = r9.isFinite;
          r7 = Reflect.apply(r7, r9, [r12]);
          r2 = null;
          if (r7) {
            r13 = env;
            r10 = H.globalValue("Math");
            r9 = r10.min;
            r5 = r13[5];
            r11 = H.globalValue("Math");
            r7 = r11.max;
            r4 = r13[4];
            r7 = Reflect.apply(r7, r11, [r4, r12]);
            r9 = Reflect.apply(r9, r10, [r5, r7]);
            r7 = H.globalValue("Math");
            r6 = r7.round;
            r0 = 1000;
            r1 = r9 * r0;
            r6 = Reflect.apply(r6, r7, [r1]);
            r2 = r6 / r0;
          }
        }
        if (!(r2 === r3)) {
          r8.dim = r2;
        }
      }
      r6 = globalThis;
      r7 = H.globalValue("JSON");
      r6 = r7.stringify;
      r6 = Reflect.apply(r6, r7, [r8]);
      return r6;
    }, env);
  }

  // F13602 · backgroundResizeMode
  function make13602(env) {
    return H.capture(function backgroundResizeMode(arg1) {
      var r0, r1, r2;
      r0 = "cover";
      r1 = "contain";
      r2 = arg1;
      if (!(!(r2 === r1))) {
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F13603 · composerWallpaperBox
  function make13603(env) {
    return H.capture(function composerWallpaperBox(arg1, arg2, arg3) {
      const value = {height: null, bottom: null};
      value.height = arg1;
      const value2 = arg2 - arg3;
      value.bottom = value2;
      return value;
    }, env);
  }

  // F13604 · brandLogoExtension
  function make13604(env) {
    return H.capture(function brandLogoExtension(arg1) {
      var r0, r1, r2;
      r0 = "jpg";
      r2 = "image/png";
      r1 = arg1;
      if (!(!(r1 === r2))) {
        r0 = "png";
      }
      return r0;
    }, env);
  }

  // F13605 · brandLogoFileName
  function make13605(env) {
    return H.capture(function brandLogoFileName(arg1, arg2) {
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const global_Math2 = H.globalValue("Math");
      const get_floor = global_Math2.floor;
      const value = Reflect.apply(get_floor, global_Math2, [arg1]);
      const value2 = Reflect.apply(get_max, global_Math, [0, value]);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "logo-", [value2, ".", arg2]);
    }, env);
  }

  // F13606 · brandBackgroundFileName
  function make13606(env) {
    return H.capture(function brandBackgroundFileName(arg1, arg2) {
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const global_Math2 = H.globalValue("Math");
      const get_floor = global_Math2.floor;
      const value = Reflect.apply(get_floor, global_Math2, [arg1]);
      const value2 = Reflect.apply(get_max, global_Math, [0, value]);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "background-", [value2, ".", arg2]);
    }, env);
  }

  // F24517 · backgroundDimFromProgress
  function make24517(env) {
    return H.capture(function backgroundDimFromProgress(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r1 = arg1;
      r2 = globalThis;
      r4 = H.globalValue("Math");
      r3 = r4.min;
      r6 = H.globalValue("Math");
      r5 = r6.max;
      r7 = H.globalValue("Number");
      r2 = r7.isFinite;
      r7 = Reflect.apply(r2, r7, [r1]);
      r0 = 0;
      r2 = 0;
      if (r7) {
        r2 = r1;
      }
      r1 = env;
      r2 = Reflect.apply(r5, r6, [r0, r2]);
      r0 = 1;
      r3 = Reflect.apply(r3, r4, [r0, r2]);
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1 - r2;
      r1 = r1 * r3;
      r1 = r2 + r1;
      return r1;
    }, env);
  }

  // F24518 · backgroundDimProgress
  function make24518(env) {
    return H.capture(function backgroundDimProgress(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value - value2;
      const global_Math = H.globalValue("Math");
      const get_min = global_Math.min;
      const global_Math2 = H.globalValue("Math");
      const get_max = global_Math2.max;
      const value4 = arg1 - value2;
      const value5 = value4 / value3;
      const value6 = Reflect.apply(get_max, global_Math2, [0, value5]);
      return Reflect.apply(get_min, global_Math, [1, value6]);
    }, env);
  }

  return make1930(void 0);
};
