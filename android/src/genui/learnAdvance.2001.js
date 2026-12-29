// Metro 2001 · learnAdvance
module.exports = function(H) {
  // F2002
  function make2002(env) {
    return H.capture(function module2001(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.learnAdvance = make14090(void 0);
      exports.learnFinished = make14088(void 0);
      exports.learnInitialState = make14086(void 0);
      exports.learnNextLabel = make14091(scope);
      exports.learnReason = make14092(scope);
      exports.learnStepHint = make14089(void 0);
      exports.learnVisibleCount = make14087(void 0);
      exports.sourceLearnText = void 0;
      const fn_sourceLearnText = make14093(scope);
      scope[2] = fn_sourceLearnText;
      exports.sourceLearnText = fn_sourceLearnText;
      return void 0;
    }, env);
  }

  // F14086 · learnInitialState
  function make14086(env) {
    return H.capture(function learnInitialState(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r7 = arg2;
      r0 = 0;
      if (!(r7 <= r0)) {
        r3 = arg1;
        r6 = 0;
        if (!(!(typeof r3 === "number"))) {
          r1 = globalThis;
          r4 = H.globalValue("Number");
          r2 = r4.isFinite;
          r2 = Reflect.apply(r2, r4, [r3]);
          r6 = 0;
          if (r2) {
            r2 = H.globalValue("Math");
            r1 = r2.trunc;
            r6 = Reflect.apply(r1, r2, [r3]);
          }
        }
        r1 = {shown: null};
        r2 = globalThis;
        r4 = H.globalValue("Math");
        r3 = r4.max;
        r5 = H.globalValue("Math");
        r2 = r5.min;
        r2 = Reflect.apply(r2, r5, [r7, r6]);
        r0 = 1;
        r2 = Reflect.apply(r3, r4, [r0, r2]);
        r1.shown = r2;
        return r1;
      }
      r1 = {shown: 0};
      return r1;
    }, env);
  }

  // F14087 · learnVisibleCount
  function make14087(env) {
    return H.capture(function learnVisibleCount(arg1, arg2) {
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const global_Math2 = H.globalValue("Math");
      const get_min = global_Math2.min;
      const get_shown = arg1.shown;
      const value = Reflect.apply(get_min, global_Math2, [arg2, get_shown]);
      return Reflect.apply(get_max, global_Math, [0, value]);
    }, env);
  }

  // F14088 · learnFinished
  function make14088(env) {
    return H.capture(function learnFinished(arg1, arg2) {
      const get_shown = arg1.shown;
      return get_shown >= arg2;
    }, env);
  }

  // F14089 · learnStepHint
  function make14089(env) {
    return H.capture(function learnStepHint(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r0 = arg1;
            if (r0) { block = 12; continue; }
            r1 = "";
            return r1;
          case 12:
            r1 = r0.desc;
            if (!(typeof r1 === "string")) { block = 49; continue; }
            r2 = r0.desc;
            r1 = r2.trim;
            r2 = Reflect.apply(r1, r2, []);
            r1 = "";
            if (!(r2 === r1)) { block = 56; continue; }
          case 49:
            r2 = r0.summary;
            block = 62; continue;
          case 56:
            r2 = r0.desc;
          case 62:
            r0 = "";
            if (!(typeof r2 === "string")) { block = 83; continue; }
            r1 = r2.trim;
            r0 = Reflect.apply(r1, r2, []);
          case 83:
            return r0;
        }
      }
    }, env);
  }

  // F14090 · learnAdvance
  function make14090(env) {
    return H.capture(function learnAdvance(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = arg1;
      r6 = arg2;
      r2 = r1.shown;
      if (!(r2 >= r6)) {
        r2 = {shown: null};
        r3 = globalThis;
        r5 = H.globalValue("Math");
        r4 = r5.min;
        r3 = r1.shown;
        r0 = 1;
        r3 = r3 + r0;
        r3 = Reflect.apply(r4, r5, [r6, r3]);
        r2.shown = r3;
        return r2;
      }
      return r1;
    }, env);
  }

  // F14091 · learnNextLabel
  function make14091(env) {
    return H.capture(function learnNextLabel(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arguments[3];
      r0 = void 0;
      if (!(!(r4 === r0))) {
        r1 = env;
        r4 = r1[2];
      }
      r1 = arg1;
      r2 = arg2;
      r1 = r1.shown;
      if (!(r1 >= r2)) {
        r2 = arg3;
        r1 = "";
        if (!(!(r2 === r1))) {
          r1 = "learnhint.next";
          r1 = Reflect.apply(r4, r0, [r1]);
        } else {
          r3 = {hint: null};
          r3.hint = r2;
          r2 = "learnhint.think";
          r1 = Reflect.apply(r4, r0, [r2, r3]);
        }
        return r1;
      }
      r0 = null;
      return r0;
    }, env);
  }

  // F14092 · learnReason
  function make14092(env) {
    return H.capture(function learnReason(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arguments[1];
      r0 = void 0;
      if (!(!(r4 === r0))) {
        r1 = env;
        r4 = r1[2];
      }
      r1 = arg1;
      if (r1) {
        r2 = r1.desc;
        if (!(!(typeof r2 === "string"))) {
          r2 = r1.desc;
          r1 = r2.trim;
          r2 = Reflect.apply(r1, r2, []);
          r1 = "";
          if (!(r2 === r1)) {
            r3 = {reason: null};
            r3.reason = r2;
            r2 = "learnhint.reason";
            r1 = Reflect.apply(r4, r0, [r2, r3]);
          }
          return r1;
        }
      }
      r1 = "";
      return r1;
    }, env);
  }

  // F14093 · sourceLearnText
  function make14093(env) {
    return H.capture(function sourceLearnText(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_translate = value4.translate;
      const value5 = value2[1];
      const value6 = value(value5);
      const get_MESSAGES = value6.MESSAGES;
      const value7 = value2[2];
      const value8 = value(value7);
      const get_SOURCE_LANGUAGE = value8.SOURCE_LANGUAGE;
      return get_translate(get_MESSAGES, get_SOURCE_LANGUAGE, arg1, arg2);
    }, env);
  }

  return make2002(void 0);
};
