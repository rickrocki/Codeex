// Metro 1948 · parseAnswerFields
module.exports = function(H) {
  // F1949
  function make1949(env) {
    return H.capture(function module1948(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_parseAnswerFields = make13691(scope);
      scope[6] = fn_parseAnswerFields;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ANSWER_COLORS = void 0;
      exports.ANSWER_COLOR_VALUES = void 0;
      exports.ANSWER_SCOPES = void 0;
      exports.ANSWER_SCOPE_LABELS = void 0;
      exports.DEFAULT_ANSWER_FIELDS = void 0;
      exports.DEFAULT_ANSWER_PREFS = void 0;
      exports.answerColorFor = make13694(scope);
      exports.answerFontFamilyFor = make13695(scope);
      exports.clampAnswerScale = make13690(scope);
      exports.colorValueOf = make13689(scope);
      exports.customColorValue = void 0;
      exports.parseAnswerFields = fn_parseAnswerFields;
      exports.parseAnswerPrefs = make13692(scope);
      exports.presetColorValue = void 0;
      exports.resolveAnswerFields = make13693(void 0);
      const value2 = ["global", "remote", "local"];
      exports.ANSWER_SCOPES = value2;
      scope[2] = value2;
      const value3 = {global: "settings.brand.answer.scope.global", remote: "settings.brand.answer.scope.remote", local: "settings.brand.answer.scope.local"};
      exports.ANSWER_SCOPE_LABELS = value3;
      const value4 = ["nearBlack", "darkGray", "warmBrown", "blueGray", "darkGreen"];
      exports.ANSWER_COLORS = value4;
      scope[3] = value4;
      exports.presetColorValue = make13696(void 0);
      exports.customColorValue = make13697(scope);
      const value5 = {scale: null, color: null, weight: null, family: null};
      exports.DEFAULT_ANSWER_FIELDS = value5;
      scope[4] = value5;
      const value6 = {global: null, remote: null, local: null};
      const value7 = {};
      H.spread(value7, value5);
      value6.global = value7;
      const value8 = {};
      H.spread(value8, value5);
      value6.remote = value8;
      const value9 = {};
      H.spread(value9, value5);
      value6.local = value9;
      exports.DEFAULT_ANSWER_PREFS = value6;
      scope[5] = value6;
      const value10 = dependencies[2];
      const imported = metroRequire(value10);
      const get_answerTextColorValues = imported.answerTextColorValues;
      exports.ANSWER_COLOR_VALUES = get_answerTextColorValues;
      scope[7] = get_answerTextColorValues;
      return void 0;
    }, env);
  }

  // F13689 · colorValueOf
  function make13689(env) {
    return H.capture(function colorValueOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg1;
      if (!(r4)) {
        r1 = null;
        return r1;
      }
      r2 = env;
      r5 = r4.startsWith;
      r3 = "custom:";
      r3 = Reflect.apply(r5, r4, [r3]);
      if (!(r3)) {
        r5 = r4.startsWith;
        r3 = "preset:";
        r3 = Reflect.apply(r5, r4, [r3]);
        r6 = r4;
        if (r3) {
          r3 = r4.slice;
          r0 = 7;
          r6 = Reflect.apply(r3, r4, [r0]);
        }
        r5 = r2[3];
        r3 = r5.includes;
        r5 = Reflect.apply(r3, r5, [r6]);
        r3 = null;
        if (r5) {
          r5 = {kind: "preset", value: null};
          r5.value = r6;
          r3 = r5;
        }
        return r3;
      }
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[0];
      r1 = void 0;
      r2 = Reflect.apply(r3, r1, [r2]);
      r3 = r2.normalizeHex;
      r2 = r4.slice;
      r0 = 7;
      r2 = Reflect.apply(r2, r4, [r0]);
      r4 = Reflect.apply(r3, r1, [r2]);
      r2 = null;
      if (r4) {
        r3 = {kind: "custom", value: null};
        r3.value = r4;
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F13690 · clampAnswerScale
  function make13690(env) {
    return H.capture(function clampAnswerScale(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_clampZoneScale = value4.clampZoneScale;
      return get_clampZoneScale(arg1);
    }, env);
  }

  // F13691 · parseAnswerFields
  function make13691(env) {
    return H.capture(function parseAnswerFields(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r12 = env;
            r5 = arg1;
            r4 = {};
            r14 = r12[4];
            r15 = r4;
            r6 = H.spread(r15, r14);
            if (!r5) { block = 421; continue; }
            if (!(typeof r5 === "object")) { block = 421; continue; }
            r8 = r5.scale;
            r10 = r12[0];
            r7 = r12[1];
            r6 = r7[1];
            r2 = void 0;
            r6 = Reflect.apply(r10, r2, [r6]);
            r6 = r6.clampZoneScale;
            r6 = Reflect.apply(r6, r2, [r8]);
            r4.scale = r6;
            r8 = r5.color;
            r6 = null;
            if (!(typeof r8 === "string")) { block = 285; continue; }
            r9 = r8.length;
            r0 = 64;
            r3 = r9 > r0;
            r6 = null;
            if (r3) { block = 285; continue; }
            r9 = null;
            if (!r8) { block = 274; continue; }
            r13 = r8.startsWith;
            r11 = "custom:";
            r11 = Reflect.apply(r13, r8, [r11]);
            if (r11) { block = 216; continue; }
            r13 = r8.startsWith;
            r11 = "preset:";
            r13 = Reflect.apply(r13, r8, [r11]);
            r11 = r8;
            if (!r13) { block = 172; continue; }
            r13 = r8.slice;
            r0 = 7;
            r11 = Reflect.apply(r13, r8, [r0]);
          case 172:
            r13 = r12[3];
            r12 = r13.includes;
            r12 = Reflect.apply(r12, r13, [r11]);
            r13 = r11;
            r11 = null;
            if (!r12) { block = 211; continue; }
            r12 = {kind: "preset", value: null};
            r12.value = r13;
            r11 = r12;
          case 211:
            r9 = r11;
            block = 274; continue;
          case 216:
            r7 = r7[0];
            r7 = Reflect.apply(r10, r2, [r7]);
            r10 = r7.normalizeHex;
            r7 = r8.slice;
            r0 = 7;
            r7 = Reflect.apply(r7, r8, [r0]);
            r11 = Reflect.apply(r10, r2, [r7]);
            r7 = null;
            if (!r11) { block = 271; continue; }
            r10 = {kind: "custom", value: null};
            r10.value = r11;
            r7 = r10;
          case 271:
            r9 = r7;
          case 274:
            r7 = null;
            if (!r9) { block = 282; continue; }
            r7 = r8;
          case 282:
            r6 = r7;
          case 285:
            r4.color = r6;
            r7 = r5.weight;
            r6 = "normal";
            if (r7 === r6) { block = 321; continue; }
            r8 = r5.weight;
            r7 = "bold";
            r6 = null;
            if (!(r8 === r7)) { block = 327; continue; }
          case 321:
            r6 = r5.weight;
          case 327:
            r4.weight = r6;
            r7 = r5.family;
            r5 = null;
            if (!(typeof r7 === "string")) { block = 413; continue; }
            r6 = r7.trim;
            r7 = Reflect.apply(r6, r7, []);
            r6 = r7.length;
            r0 = 0;
            if (r6 === r0) { block = 411; continue; }
            r6 = r7.length;
            r0 = 128;
            if (r6 > r0) { block = 411; continue; }
            r8 = new RegExp("[\\u0000-\\u001f]", "");
            r6 = r8.test;
            r6 = Reflect.apply(r6, r8, [r7]);
            r5 = r7;
            if (!r6) { block = 413; continue; }
          case 411:
            r5 = null;
          case 413:
            r4.family = r5;
            return r4;
          case 421:
            return r4;
        }
      }
    }, env);
  }

  // F13692 · parseAnswerPrefs
  function make13692(env) {
    return H.capture(function parseAnswerPrefs(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r5 = arg1;
              if (!r5) { block = 84; continue; }
              if (!(typeof r5 === "object")) { block = 84; continue; }
              r0 = {};
              r9 = r2[5];
              r10 = r0;
              r1 = H.spread(r10, r9);
              r1 = r2[2];
              r4 = r1;
              r3 = H.begin(r4);
              r1 = void 0;
            case 42:
              handler = -1;
              r6 = r4;
              step = H.next(r3); if (step) { r7 = step.value; } else { r3 = r7 = void 0; };
              r6 = r3;
              if (r6 === r1) { block = 82; continue; }
              handler = 75;
              r8 = r2[6];
              r6 = r5[r7];
              r6 = Reflect.apply(r8, r1, [r6]);
              r0[r7] = r6;
              block = 42; continue;
            case 75:
              handler = -1;
              r1 = caught;
              H.close(r3, true);
              throw r1;
            case 82:
              handler = -1;
              return r0;
            case 84:
              handler = -1;
              r0 = {global: null, remote: null, local: null};
              r1 = {};
              r2 = r2[4];
              r10 = r1;
              r9 = r2;
              r3 = H.spread(r10, r9);
              r0.global = r1;
              r1 = {};
              r10 = r1;
              r9 = r2;
              r3 = H.spread(r10, r9);
              r0.remote = r1;
              r1 = {};
              r10 = r1;
              r9 = r2;
              r2 = H.spread(r10, r9);
              r0.local = r1;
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

  // F13693 · resolveAnswerFields
  function make13693(env) {
    return H.capture(function resolveAnswerFields(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = arg1;
      r1 = arg2;
      r2 = r3.global;
      r4 = "global";
      if (!(r1 === r4)) {
        r3 = r3[r1];
        r4 = r3.scale;
        r0 = null;
        if (!(!(r4 == r0))) {
          r4 = r2.scale;
        }
        r1 = {scale: null, color: null, weight: null, family: null};
        r1.scale = r4;
        r4 = r3.color;
        if (!(!(r4 == r0))) {
          r4 = r2.color;
        }
        r1.color = r4;
        r4 = r3.weight;
        if (!(!(r4 == r0))) {
          r4 = r2.weight;
        }
        r1.weight = r4;
        r3 = r3.family;
        if (!(!(r3 == r0))) {
          r3 = r2.family;
        }
        r1.family = r3;
        return r1;
      }
      r1 = {};
      r7 = r1;
      r6 = r2;
      r2 = H.spread(r7, r6);
      return r1;
    }, env);
  }

  // F13694 · answerColorFor
  function make13694(env) {
    return H.capture(function answerColorFor(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = env;
      r7 = arg1;
      r3 = null;
      r2 = null;
      if (r7) {
        r6 = r7.startsWith;
        r5 = "custom:";
        r5 = Reflect.apply(r6, r7, [r5]);
        if (!(r5)) {
          r6 = r7.startsWith;
          r5 = "preset:";
          r6 = Reflect.apply(r6, r7, [r5]);
          r5 = r7;
          if (r6) {
            r6 = r7.slice;
            r0 = 7;
            r5 = Reflect.apply(r6, r7, [r0]);
          }
          r8 = r4[3];
          r6 = r8.includes;
          r6 = Reflect.apply(r6, r8, [r5]);
          r8 = r5;
          r5 = null;
          if (r6) {
            r6 = {kind: "preset", value: null};
            r6.value = r8;
            r5 = r6;
          }
          r2 = r5;
        } else {
          r6 = r4[0];
          r5 = r4[1];
          r5 = r5[0];
          r1 = void 0;
          r5 = Reflect.apply(r6, r1, [r5]);
          r6 = r5.normalizeHex;
          r5 = r7.slice;
          r0 = 7;
          r5 = Reflect.apply(r5, r7, [r0]);
          r7 = Reflect.apply(r6, r1, [r5]);
          r5 = null;
          if (r7) {
            r6 = {kind: "custom", value: null};
            r6.value = r7;
            r5 = r6;
          }
          r2 = r5;
        }
      }
      if (!(r2)) {
        return r3;
      }
      r6 = r2.kind;
      r5 = "custom";
      if (!(r6 === r5)) {
        r5 = r4[7];
        r4 = r2.value;
        r5 = r5[r4];
        r3 = null;
        if (r5) {
          r4 = arg2;
          r3 = r5[r4];
        }
        return r3;
      }
      r2 = r2.value;
      return r2;
    }, env);
  }

  // F13695 · answerFontFamilyFor
  function make13695(env) {
    return H.capture(function answerFontFamilyFor(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg1;
      if (!(r2)) {
        r0 = null;
        return r0;
      }
      r3 = arg2;
      r1 = "serif";
      if (!(r2 === r1)) {
        r4 = "mono";
        if (!(r2 === r4)) {
          return r2;
        }
        r2 = env;
        r4 = r2[0];
        r2 = r2[1];
        r2 = r2[3];
        r0 = void 0;
        r2 = Reflect.apply(r4, r0, [r2]);
        r2 = r2.codeFontFamily;
        r2 = Reflect.apply(r2, r0, [r3]);
        return r2;
      }
      r2 = "ios";
      if (!(!(r3 === r2))) {
        r1 = "Georgia";
      }
      return r1;
    }, env);
  }

  // F13696 · presetColorValue
  function make13696(env) {
    return H.capture(function presetColorValue(arg1) {
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "preset:", [arg1]);
    }, env);
  }

  // F13697 · customColorValue
  function make13697(env) {
    return H.capture(function customColorValue(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[0];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r2 = r1.normalizeHex;
      r1 = arg1;
      r4 = Reflect.apply(r2, r0, [r1]);
      r1 = null;
      if (r4) {
        r2 = globalThis;
        r2 = H.globalValue("HermesInternal");
        r3 = r2.concat;
        r2 = "custom:";
        r1 = Reflect.apply(r3, r2, [r4]);
      }
      return r1;
    }, env);
  }

  return make1949(void 0);
};
