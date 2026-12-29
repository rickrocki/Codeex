// Metro 2636 · glyphEm
module.exports = function(H) {
  // F2637
  function make2637(env) {
    return H.capture(function module2636(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const fn_glyphEm = make17753(scope);
      scope[6] = fn_glyphEm;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.SHIMMER_GLYPH_MAX = void 0;
      exports.SHIMMER_GLYPH_MIN = void 0;
      exports.glyphEm = fn_glyphEm;
      exports.shimmerGlyphCap = make17754(scope);
      exports.SHIMMER_GLYPH_MIN = 32;
      scope[0] = 32;
      exports.SHIMMER_GLYPH_MAX = 120;
      scope[1] = 120;
      scope[2] = 4;
      const get_56 = 0.56;
      scope[3] = get_56;
      const get_33 = 0.33;
      scope[4] = get_33;
      const value2 = new RegExp("[\\u1100-\\u11ff\\u2600-\\u27bf\\u2e80-\\u303f\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7a3\\uf900-\\ufaff\\ufe30-\\ufe4f\\uff00-\\uff60\\uffe0-\\uffe6]|\\u{1f000}-\\u{1faff}", "u");
      scope[5] = value2;
      return void 0;
    }, env);
  }

  // F17753 · glyphEm
  function make17753(env) {
    return H.capture(function glyphEm(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r5 = arg1;
      r3 = " ";
      if (!(r5 === r3)) {
        r3 = "　";
        if (!(r5 === r3)) {
          r4 = r2[5];
          r3 = r4.test;
          r3 = Reflect.apply(r3, r4, [r5]);
          r0 = 1;
          if (!(r3)) {
            r0 = r2[3];
          }
          return r0;
        }
      }
      r0 = r2[4];
      return r0;
    }, env);
  }

  // F17754 · shimmerGlyphCap
  function make17754(env) {
    return H.capture(function shimmerGlyphCap(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = env;
              r5 = arg1;
              r7 = void 0;
              r8 = void 0;
              r0 = void 0;
              r1 = 0;
              if (!(r5 > r1)) { block = 25; continue; }
              r2 = arg2;
              if (r2 > r1) { block = 31; continue; }
            case 25:
              handler = -1;
              r3 = r4[0];
              return r3;
            case 31:
              handler = -1;
              r3 = arg3;
              r5 = r5 / r2;
              r2 = r4[2];
              r6 = r5 + r2;
              r8 = 0;
              r0 = 0;
              r5 = globalThis;
              r2 = H.globalValue("Array");
              r1 = r2.from;
              r1 = Reflect.apply(r1, r2, [r3]);
              r3 = r1;
              r2 = H.begin(r3);
              r1 = 1;
            case 77:
              handler = -1;
              r9 = r3;
              step = H.next(r2); if (step) { r11 = step.value; } else { r2 = r11 = void 0; };
              r9 = r2;
              if (r9 === r7) { block = 138; continue; }
              handler = 131;
              r10 = r8;
              r9 = r4[6];
              r9 = Reflect.apply(r9, r7, [r11]);
              r9 = r10 + r9;
              r8 = r9;
              if (r6 < r9) { block = 123; continue; }
              r9 = r0;
              r0 = r9 + r1;
              block = 77; continue;
            case 123:
              handler = -1;
              r1 = r2;
              H.close(r1, false);
              block = 138; continue;
            case 131:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 138:
              handler = -1;
              r3 = H.globalValue("Math");
              r2 = r3.min;
              r1 = r4[1];
              r6 = H.globalValue("Math");
              r5 = r6.max;
              r4 = r4[0];
              r0 = Reflect.apply(r5, r6, [r4, r0]);
              r0 = Reflect.apply(r2, r3, [r1, r0]);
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

  return make2637(void 0);
};
