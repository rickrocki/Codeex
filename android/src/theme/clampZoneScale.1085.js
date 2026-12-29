// Metro 1085 · clampZoneScale
module.exports = function(H) {
  // F1086
  function make1086(env) {
    return H.capture(function module1085(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const fn_clampZoneScale = make8066(scope);
      scope[11] = fn_clampZoneScale;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DARK_DEFAULT_FONT_WEIGHT = void 0;
      exports.DARK_FONT_WEIGHT = void 0;
      exports.DEFAULT_FONT_SCALE_LEVEL = void 0;
      exports.DEFAULT_ZONE_SCALES = void 0;
      exports.FONT_SCALE_STEPS = void 0;
      exports.FONT_ZONES = void 0;
      exports.MAX_FONT_SIZE_MULTIPLIER = void 0;
      exports.TABULAR_NUMS = void 0;
      exports.TYPE_SCALE = void 0;
      exports.ZONE_SCALE_MAX = void 0;
      exports.ZONE_SCALE_MIN = void 0;
      exports.ZONE_SCALE_STEP = void 0;
      exports.clampZoneScale = fn_clampZoneScale;
      exports.darkTextStyle = make8060(scope);
      exports.fontScaleOf = make8062(scope);
      exports.isZoneCustom = make8070(void 0);
      exports.parseFontScaleLevel = make8061(scope);
      exports.parseZoneScales = make8069(scope);
      exports.scaleFontMetric = make8063(void 0);
      exports.scaleFromProgress = make8067(scope);
      exports.scaleProgress = make8068(scope);
      exports.scaledTextStyle = make8064(void 0);
      exports.systemFontMultiplierCap = make8065(scope);
      exports.zoneScaleOf = make8071(scope);
      const value2 = {"900": "800", "800": "700", "700": "600", "600": "500", "500": "400", "400": "300", "300": "200"};
      exports.DARK_FONT_WEIGHT = value2;
      scope[0] = value2;
      exports.DARK_DEFAULT_FONT_WEIGHT = "400";
      scope[1] = "400";
      const value3 = ["tabular-nums"];
      exports.TABULAR_NUMS = value3;
      scope[2] = value3;
      const value4 = {caption: null, label: null, body: null, title: null};
      const value5 = {fontSize: 10, lineHeight: 14};
      value4.caption = value5;
      const value6 = {fontSize: 12, lineHeight: 18};
      value4.label = value6;
      const value7 = {fontSize: 14, lineHeight: 22};
      value4.body = value7;
      const value8 = {fontSize: 16, lineHeight: 24};
      value4.title = value8;
      exports.TYPE_SCALE = value4;
      const get_3 = 1.3;
      exports.MAX_FONT_SIZE_MULTIPLIER = get_3;
      scope[3] = get_3;
      const value9 = [];
      const value10 = {id: "small", scale: 0.8};
      value9[0] = value10;
      const value11 = {id: "standard", scale: 0.9};
      value9[1] = value11;
      const value12 = {id: "large", scale: 1};
      value9[2] = value12;
      const value13 = {id: "xlarge", scale: 1.05};
      value9[3] = value13;
      exports.FONT_SCALE_STEPS = value9;
      scope[4] = value9;
      exports.DEFAULT_FONT_SCALE_LEVEL = "standard";
      scope[5] = "standard";
      const value14 = ["left", "center", "right"];
      exports.FONT_ZONES = value14;
      scope[6] = value14;
      const value15 = {left: null, center: null, right: null};
      exports.DEFAULT_ZONE_SCALES = value15;
      scope[7] = value15;
      const get_5 = 0.5;
      exports.ZONE_SCALE_MIN = get_5;
      scope[8] = get_5;
      exports.ZONE_SCALE_MAX = 3;
      scope[9] = 3;
      const get_05 = 0.05;
      exports.ZONE_SCALE_STEP = get_05;
      scope[10] = get_05;
      return void 0;
    }, env);
  }

  // F8060 · darkTextStyle
  function make8060(env) {
    return H.capture(function darkTextStyle(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arguments[1];
            r0 = void 0;
            if (!(r5 === r0)) { block = 11; continue; }
            r5 = false;
          case 11:
            r4 = env;
            r6 = arguments[2];
            if (!(r6 === r0)) { block = 25; continue; }
            r6 = r4[2];
          case 25:
            r3 = arg1;
            r2 = {fontVariant: null};
            r2.fontVariant = r6;
            if (!r5) { block = 47; continue; }
            r1 = null;
            if (r3 == r1) { block = 107; continue; }
          case 47:
            r1 = null;
            if (!(r3 == r1)) { block = 57; continue; }
            r3 = r4[1];
          case 57:
            r5 = r4[0];
            r4 = globalThis;
            r4 = H.globalValue("String");
            r4 = Reflect.apply(r4, r0, [r3]);
            r4 = r5[r4];
            if (!(r4 == r1)) { block = 85; continue; }
            r4 = r3;
          case 85:
            r3 = {fontWeight: null};
            r3.fontWeight = r4;
            r8 = r3;
            r7 = r2;
            r4 = H.spread(r8, r7);
            return r3;
          case 107:
            return r2;
        }
      }
    }, env);
  }

  // F8061 · parseFontScaleLevel
  function make8061(env) {
    return H.capture(function parseFontScaleLevel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r0 = env;
      r1 = H.scope(null);
      r2 = arg1;
      r1[0] = r2;
      r3 = r0[4];
      r2 = r3.find;
      r1 = make21191(r1);
      r1 = Reflect.apply(r2, r3, [r1]);
      if (!(r1)) {
        r0 = r0[5];
      } else {
        r0 = r1.id;
      }
      return r0;
    }, env);
  }

  // F8062 · fontScaleOf
  function make8062(env) {
    return H.capture(function fontScaleOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r0 = H.scope(null);
      r1 = arg1;
      r0[0] = r1;
      r1 = env;
      r2 = r1[4];
      r1 = r2.find;
      r0 = make21192(r0);
      r1 = Reflect.apply(r1, r2, [r0]);
      r0 = 1;
      if (r1) {
        r0 = r1.scale;
      }
      return r0;
    }, env);
  }

  // F8063 · scaleFontMetric
  function make8063(env) {
    return H.capture(function scaleFontMetric(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r7 = arg1;
      r1 = null;
      if (!(r7 == r1)) {
        r5 = globalThis;
        r3 = H.globalValue("Number");
        r2 = r3.isFinite;
        r2 = Reflect.apply(r2, r3, [r7]);
        if (r2) {
          r2 = arg2;
          r0 = 1;
          if (!(r2 === r0)) {
            r4 = H.globalValue("Math");
            r3 = r4.max;
            r6 = H.globalValue("Math");
            r5 = r6.round;
            r2 = r7 * r2;
            r2 = Reflect.apply(r5, r6, [r2]);
            r2 = Reflect.apply(r3, r4, [r0, r2]);
            return r2;
          }
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F8064 · scaledTextStyle
  function make8064(env) {
    return H.capture(function scaledTextStyle(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            r2 = null;
            if (r5 == r2) { block = 264; continue; }
            r12 = arg2;
            r0 = 1;
            r3 = r12 === r0;
            if (r3) { block = 264; continue; }
            r6 = r5.fontSize;
            r4 = r6 == r2;
            r7 = void 0;
            if (r4) { block = 107; continue; }
            r10 = globalThis;
            r9 = H.globalValue("Number");
            r8 = r9.isFinite;
            r8 = Reflect.apply(r8, r9, [r6]);
            r7 = void 0;
            if (!r8) { block = 107; continue; }
            r7 = void 0;
            if (r3) { block = 107; continue; }
            r9 = H.globalValue("Math");
            r8 = r9.max;
            r11 = H.globalValue("Math");
            r10 = r11.round;
            r6 = r6 * r12;
            r6 = Reflect.apply(r10, r11, [r6]);
            r7 = Reflect.apply(r8, r9, [r0, r6]);
          case 107:
            r5 = r5.lineHeight;
            r4 = r5 == r2;
            r8 = void 0;
            if (r4) { block = 186; continue; }
            r10 = globalThis;
            r9 = H.globalValue("Number");
            r6 = r9.isFinite;
            r6 = Reflect.apply(r6, r9, [r5]);
            r8 = void 0;
            if (!r6) { block = 186; continue; }
            r8 = void 0;
            if (r3) { block = 186; continue; }
            r9 = H.globalValue("Math");
            r6 = r9.max;
            r11 = H.globalValue("Math");
            r10 = r11.round;
            r5 = r5 * r12;
            r5 = Reflect.apply(r10, r11, [r5]);
            r8 = Reflect.apply(r6, r9, [r0, r5]);
          case 186:
            if (!(r7 == r2)) { block = 194; continue; }
            if (r8 == r2) { block = 262; continue; }
          case 194:
            r3 = r7 == r2;
            r6 = null;
            if (r3) { block = 216; continue; }
            r5 = {fontSize: null};
            r5.fontSize = r7;
            r6 = r5;
          case 216:
            r5 = {};
            r14 = r5;
            r13 = r6;
            r6 = H.spread(r14, r13);
            r3 = r8 == r2;
            r6 = null;
            if (r3) { block = 250; continue; }
            r7 = {lineHeight: null};
            r7.lineHeight = r8;
            r6 = r7;
          case 250:
            r14 = r5;
            r13 = r6;
            r6 = H.spread(r14, r13);
            return r5;
          case 262:
            return r2;
          case 264:
            return r2;
        }
      }
    }, env);
  }

  // F8065 · systemFontMultiplierCap
  function make8065(env) {
    return H.capture(function systemFontMultiplierCap(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = env;
      r9 = arg1;
      r2 = 1;
      if (!(r9 <= r2)) {
        r7 = globalThis;
        r6 = H.globalValue("Math");
        r5 = r6.max;
        r8 = H.globalValue("Math");
        r7 = r8.floor;
        r3 = r4[3];
        r1 = r3 / r9;
        r0 = 100;
        r1 = r1 * r0;
        r7 = Reflect.apply(r7, r8, [r1]);
        r0 = r7 / r0;
        r5 = Reflect.apply(r5, r6, [r2, r0]);
        return r5;
      }
      r3 = r4[3];
      return r3;
    }, env);
  }

  // F8066 · clampZoneScale
  function make8066(env) {
    return H.capture(function clampZoneScale(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r10 = arg1;
      r3 = null;
      if (!(r10 == r3)) {
        r4 = globalThis;
        r6 = H.globalValue("Number");
        r5 = r6.isFinite;
        r5 = Reflect.apply(r5, r6, [r10]);
        if (r5) {
          r7 = env;
          r8 = H.globalValue("Math");
          r6 = r8.min;
          r1 = r7[9];
          r9 = H.globalValue("Math");
          r5 = r9.max;
          r2 = r7[8];
          r5 = Reflect.apply(r5, r9, [r2, r10]);
          r6 = Reflect.apply(r6, r8, [r1, r5]);
          r5 = H.globalValue("Math");
          r4 = r5.round;
          r1 = r7[10];
          r0 = r6 / r1;
          r4 = Reflect.apply(r4, r5, [r0]);
          r0 = r4 * r1;
          return r0;
        }
      }
      return r3;
    }, env);
  }

  // F8067 · scaleFromProgress
  function make8067(env) {
    return H.capture(function scaleFromProgress(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r5 = arg1;
      r3 = globalThis;
      r7 = H.globalValue("Math");
      r6 = r7.min;
      r9 = H.globalValue("Math");
      r8 = r9.max;
      r10 = H.globalValue("Number");
      r4 = r10.isFinite;
      r10 = Reflect.apply(r4, r10, [r5]);
      r0 = 0;
      r4 = 0;
      if (r10) {
        r4 = r5;
      }
      r5 = env;
      r4 = Reflect.apply(r8, r9, [r0, r4]);
      r0 = 1;
      r4 = Reflect.apply(r6, r7, [r0, r4]);
      r2 = r5[8];
      r1 = r5[9];
      r0 = r1 - r2;
      r0 = r4 * r0;
      r4 = H.globalValue("Math");
      r3 = r4.round;
      r1 = r5[10];
      r0 = r2 + r0;
      r0 = r0 / r1;
      r3 = Reflect.apply(r3, r4, [r0]);
      r0 = r3 * r1;
      return r0;
    }, env);
  }

  // F8068 · scaleProgress
  function make8068(env) {
    return H.capture(function scaleProgress(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r10 = arg1;
      r5 = globalThis;
      r7 = H.globalValue("Number");
      r6 = r7.isFinite;
      r6 = Reflect.apply(r6, r7, [r10]);
      if (!(r6)) {
        r0 = 0;
        return r0;
      }
      r9 = env;
      r7 = H.globalValue("Math");
      r6 = r7.min;
      r8 = H.globalValue("Math");
      r5 = r8.max;
      r3 = r9[8];
      r1 = r10 - r3;
      r4 = r9[9];
      r2 = 0;
      r0 = r4 - r3;
      r0 = r1 / r0;
      r5 = Reflect.apply(r5, r8, [r2, r0]);
      r0 = 1;
      r5 = Reflect.apply(r6, r7, [r0, r5]);
      return r5;
    }, env);
  }

  // F8069 · parseZoneScales
  function make8069(env) {
    return H.capture(function parseZoneScales(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r6 = arg1;
              r5 = void 0;
              r7 = void 0;
              if (!r6) { block = 102; continue; }
              if (!(typeof r6 === "object")) { block = 102; continue; }
              r0 = {};
              r12 = r1[7];
              r13 = r0;
              r2 = H.spread(r13, r12);
              r2 = r1[6];
              r4 = r2;
              r3 = H.begin(r4);
            case 44:
              handler = -1;
              r8 = r4;
              step = H.next(r3); if (step) { r9 = step.value; } else { r3 = r9 = void 0; };
              r8 = r3;
              if (r8 === r5) { block = 100; continue; }
              handler = 93;
              r10 = r6[r9];
              r7 = r10;
              r8 = null;
              if (!(typeof r10 === "number")) { block = 87; continue; }
              r11 = r1[11];
              r10 = r7;
              r8 = Reflect.apply(r11, r5, [r10]);
            case 87:
              handler = 93;
              r0[r9] = r8;
              block = 44; continue;
            case 93:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 100:
              handler = -1;
              return r0;
            case 102:
              handler = -1;
              r0 = {};
              r12 = r1[7];
              r13 = r0;
              r1 = H.spread(r13, r12);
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

  // F8070 · isZoneCustom
  function make8070(env) {
    return H.capture(function isZoneCustom(arg1, arg2) {
      const value = arg1[arg2];
      return value != null;
    }, env);
  }

  // F8071 · zoneScaleOf
  function make8071(env) {
    return H.capture(function zoneScaleOf(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg3;
      r1 = arg1;
      r1 = r1[r2];
      r0 = null;
      if (!(!(r1 == r0))) {
        r3 = env;
        r4 = arg2;
        r2 = H.scope(null);
        r2[0] = r4;
        r4 = r3[4];
        r3 = r4.find;
        r2 = make21192(r2);
        r3 = Reflect.apply(r3, r4, [r2]);
        r2 = 1;
        if (r3) {
          r2 = r3.scale;
        }
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F21191
  function make21191(env) {
    return H.capture(function fn21191(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id === value;
    }, env);
  }

  // F21192
  function make21192(env) {
    return H.capture(function fn21192(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id === value;
    }, env);
  }

  return make1086(void 0);
};
