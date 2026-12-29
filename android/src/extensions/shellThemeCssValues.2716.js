// Metro 2716 · shellThemeCssValues
module.exports = function(H) {
  // F2717
  function make2717(env) {
    return H.capture(function module2716(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = H.scope(env);
      r3 = exports;
      r0 = void 0;
      r1 = make18058(r0);
      r2[1] = r1;
      r1 = make18059(r2);
      r2[2] = r1;
      r4 = make18060(r2);
      r2[3] = r4;
      r4 = globalThis;
      r7 = H.globalValue("Object");
      r6 = r7.defineProperty;
      r5 = "__esModule";
      r4 = {value: true};
      r4 = Reflect.apply(r6, r7, [r3, r5, r4]);
      r3.SHELL_THEME_VAR_PREFIX = r0;
      r3.shellThemeCssValues = r1;
      r1 = make18057(r0);
      r3.shellThemeOf = r1;
      r1 = make18061(r2);
      r3.shellThemeScript = r1;
      r1 = "--dsh-theme-";
      r3.SHELL_THEME_VAR_PREFIX = r1;
      r2[0] = r1;
      return r0;
    }, env);
  }

  // F18057 · shellThemeOf
  function make18057(env) {
    return H.capture(function shellThemeOf(arg1, arg2) {
      const value = {mode: null, background: null, surface: null, border: null, text: null, textSecondary: null, textMuted: null, primary: null, danger: null};
      value.mode = arg1;
      const get_background = arg2.background;
      value.background = get_background;
      const get_cardBg = arg2.cardBg;
      value.surface = get_cardBg;
      const get_border = arg2.border;
      value.border = get_border;
      const get_text = arg2.text;
      value.text = get_text;
      const get_textSecondary = arg2.textSecondary;
      value.textSecondary = get_textSecondary;
      const get_textMuted = arg2.textMuted;
      value.textMuted = get_textMuted;
      const get_primary = arg2.primary;
      value.primary = get_primary;
      const get_danger = arg2.danger;
      value.danger = get_danger;
      return value;
    }, env);
  }

  // F18058 · toHexAlphaFree
  function make18058(env) {
    return H.capture(function toHexAlphaFree(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = arg1;
      r4 = new RegExp("^rgba?\\(\\s*(\\d+)\\s*,\\s*(\\d+)\\s*,\\s*(\\d+)\\s*(?:,\\s*([\\d.]+)\\s*)?\\)$", "i");
      r3 = r4.exec;
      r2 = r1.trim;
      r2 = Reflect.apply(r2, r1, []);
      r2 = Reflect.apply(r3, r4, [r2]);
      if (!(r2)) {
        return r1;
      }
      r1 = globalThis;
      r4 = H.globalValue("Number");
      r3 = r2[1];
      r0 = void 0;
      r5 = Reflect.apply(r4, r0, [r3]);
      r4 = H.globalValue("Number");
      r3 = r2[2];
      r3 = Reflect.apply(r4, r0, [r3]);
      r4 = H.globalValue("Number");
      r2 = r2[3];
      r2 = Reflect.apply(r4, r0, [r2]);
      r4 = [];
      r4[0] = r5;
      r4[1] = r3;
      r4[2] = r2;
      r3 = r4.map;
      r2 = make28649(r0);
      r4 = Reflect.apply(r3, r4, [r2]);
      r3 = r4.join;
      r2 = "";
      r3 = Reflect.apply(r3, r4, [r2]);
      r1 = H.globalValue("HermesInternal");
      r2 = r1.concat;
      r1 = "#";
      r1 = Reflect.apply(r2, r1, [r3]);
      return r1;
    }, env);
  }

  // F18059 · shellThemeCssValues
  function make18059(env) {
    return H.capture(function shellThemeCssValues(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = env;
              r4 = arg1;
              r0 = {mode: null};
              r1 = r4.mode;
              r0.mode = r1;
              r3 = ["background", "surface", "border", "text", "textSecondary", "textMuted", "primary", "danger"];
              r2 = H.begin(r3);
              r1 = void 0;
            case 36:
              handler = -1;
              r6 = r3;
              step = H.next(r2); if (step) { r7 = step.value; } else { r2 = r7 = void 0; };
              r6 = r2;
              if (r6 === r1) { block = 76; continue; }
              handler = 69;
              r8 = r5[1];
              r6 = r4[r7];
              r6 = Reflect.apply(r8, r1, [r6]);
              r0[r7] = r6;
              block = 36; continue;
            case 69:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 76:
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

  // F18060 · cssVarOf
  function make18060(env) {
    return H.capture(function cssVarOf(arg1) {
      const value = env[0];
      const get_replace = arg1.replace;
      const value2 = make28650(void 0);
      const value3 = new RegExp("[A-Z]", "g");
      const value4 = Reflect.apply(get_replace, arg1, [value3, value2]);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [value, value4]);
    }, env);
  }

  // F18061 · shellThemeScript
  function make18061(env) {
    return H.capture(function shellThemeScript(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r13 = env;
              r1 = arg1;
              r10 = void 0;
              r12 = void 0;
              r11 = void 0;
              r0 = r13[2];
              r5 = Reflect.apply(r0, r10, [r1]);
              r4 = [];
              r0 = globalThis;
              r3 = H.globalValue("Object");
              r2 = r3.entries;
              r2 = Reflect.apply(r2, r3, [r5]);
              r9 = r2;
              r3 = H.begin(r9);
              r8 = ");";
              r7 = ", ";
              r6 = ")) root.style.setProperty(";
              r5 = "if (!root.style.getPropertyValue(";
              r2 = "mode";
            case 75:
              handler = -1;
              r14 = r9;
              step = H.next(r3); if (step) { r15 = step.value; } else { r3 = r15 = void 0; };
              r14 = r3;
              if (r14 === r10) { block = 294; continue; }
              handler = 287;
              r17 = r15;
              r14 = H.begin(r17);
              r15 = r17;
              step = H.next(r14); if (step) { r18 = step.value; } else { r14 = r18 = void 0; };
              r15 = r14;
              r15 = r15 === r10;
              r16 = void 0;
              if (r15) { block = 120; continue; }
              r16 = r18;
            case 120:
              handler = 287;
              r12 = r16;
              r16 = void 0;
              if (r15) { block = 153; continue; }
              step = H.next(r14); if (step) { r18 = step.value; } else { r14 = r18 = void 0; };
              r17 = r14;
              r17 = r17 === r10;
              r16 = void 0;
              r15 = r17;
              if (r17) { block = 153; continue; }
              r16 = r18;
              r15 = r17;
            case 153:
              handler = 287;
              r11 = r16;
              if (r15) { block = 162; continue; }
              H.close(r14, false);
            case 162:
              handler = 287;
              r14 = r12;
              if (r14 === r2) { block = 282; continue; }
              r15 = r4.push;
              r18 = H.globalValue("JSON");
              r17 = r18.stringify;
              r19 = r13[3];
              r14 = r12;
              r16 = Reflect.apply(r19, r10, [r14]);
              r18 = Reflect.apply(r17, r18, [r16]);
              r17 = H.globalValue("JSON");
              r16 = r17.stringify;
              r14 = Reflect.apply(r19, r10, [r14]);
              r23 = Reflect.apply(r16, r17, [r14]);
              r19 = H.globalValue("JSON");
              r16 = r19.stringify;
              r14 = r11;
              r21 = Reflect.apply(r16, r19, [r14]);
              r14 = H.globalValue("HermesInternal");
              r14 = r14.concat;
              r26 = r5;
              r25 = r18;
              r24 = r6;
              r22 = r7;
              r20 = r8;
              r14 = Reflect.apply(r14, r26, [r25, r24, r23, r22, r21, r20]);
              r14 = Reflect.apply(r15, r4, [r14]);
              block = 75; continue;
            case 282:
              handler = 287;
              block = 75; continue;
            case 287:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 294:
              handler = -1;
              r3 = r4.join;
              r2 = "\n    ";
              r7 = Reflect.apply(r3, r4, [r2]);
              r4 = H.globalValue("JSON");
              r3 = r4.stringify;
              r2 = r1.mode;
              r23 = Reflect.apply(r3, r4, [r2]);
              r3 = H.globalValue("JSON");
              r2 = r3.stringify;
              r1 = r1.mode;
              r21 = Reflect.apply(r2, r3, [r1]);
              r0 = H.globalValue("HermesInternal");
              r4 = r0.concat;
              r20 = ";\n  } catch (error) { /* 页面自己写坏了样式不关这一层 */ }\n})();\ntrue;";
              r22 = ");\n    // 表单控件、滚动条这些跟着系统走的那部分：告诉内核现在是哪一档。\n    root.style.colorScheme = ";
              r24 = "\n    root.setAttribute('data-dsh-theme', ";
              r26 = "\n(function () {\n  try {\n    var root = document.documentElement;\n    if (!root) return;\n    ";
              r25 = r7;
              r0 = Reflect.apply(r4, r26, [r25, r24, r23, r22, r21, r20]);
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

  // F28649
  function make28649(env) {
    return H.capture(function fn28649(arg1) {
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const global_Math2 = H.globalValue("Math");
      const get_min = global_Math2.min;
      const value = Reflect.apply(get_min, global_Math2, [255, arg1]);
      const value2 = Reflect.apply(get_max, global_Math, [0, value]);
      const get_toString = value2.toString;
      const value3 = Reflect.apply(get_toString, value2, [16]);
      const get_padStart = value3.padStart;
      return Reflect.apply(get_padStart, value3, [2, "0"]);
    }, env);
  }

  // F28650
  function make28650(env) {
    return H.capture(function fn28650(arg1) {
      const get_toLowerCase = arg1.toLowerCase;
      const value = Reflect.apply(get_toLowerCase, arg1, []);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "-", [value]);
    }, env);
  }

  return make2717(void 0);
};
