// Metro 1983 · learnSummaryOf
module.exports = function(H) {
  // F1984
  function make1984(env) {
    return H.capture(function module1983(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_learnSummaryOf = make13879(void 0);
      scope[3] = fn_learnSummaryOf;
      const fn_learnSummaryTitle = make13882(scope);
      scope[4] = fn_learnSummaryTitle;
      const fn_learnSummaryRows = make13885(scope);
      scope[6] = fn_learnSummaryRows;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.learnSummaryFromJson = make13881(scope);
      exports.learnSummaryHasContent = make13880(void 0);
      exports.learnSummaryOf = fn_learnSummaryOf;
      exports.learnSummaryPlainText = make13886(scope);
      exports.learnSummaryRowLabel = make13884(scope);
      exports.learnSummaryRows = fn_learnSummaryRows;
      exports.learnSummarySubtitle = make13883(scope);
      exports.learnSummaryTitle = fn_learnSummaryTitle;
      exports.sourceLearnSummaryText = void 0;
      const fn_sourceLearnSummaryText = make13887(scope);
      scope[2] = fn_sourceLearnSummaryText;
      exports.sourceLearnSummaryText = fn_sourceLearnSummaryText;
      const value2 = {topic: "learncheck.summary.topic", keyStep: "learncheck.summary.keyStep", pitfall: "learncheck.summary.pitfall"};
      scope[5] = value2;
      return void 0;
    }, env);
  }

  // F13879 · learnSummaryOf
  function make13879(env) {
    return H.capture(function learnSummaryOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = arg1;
      if (!(!(typeof r2 === "object"))) {
        r0 = null;
        if (!(r2 === r0)) {
          r1 = globalThis;
          r3 = H.globalValue("Array");
          r1 = r3.isArray;
          r1 = Reflect.apply(r1, r3, [r2]);
          if (!(r1)) {
            r5 = r2.topic;
            r1 = "";
            r4 = r1;
            if (!(!(typeof r5 === "string"))) {
              r3 = r5.trim;
              r4 = Reflect.apply(r3, r5, []);
            }
            r6 = r2.keyStep;
            r3 = r1;
            if (!(!(typeof r6 === "string"))) {
              r5 = r6.trim;
              r3 = Reflect.apply(r5, r6, []);
            }
            r6 = r2.pitfall;
            r2 = r1;
            if (!(!(typeof r6 === "string"))) {
              r5 = r6.trim;
              r2 = Reflect.apply(r5, r6, []);
            }
            if (!(r4 === r1)) {
              if (!(r3 === r1)) {
                if (!(r2 === r1)) {
                  r1 = {topic: null, keyStep: null, pitfall: null};
                  r1.topic = r4;
                  r1.keyStep = r3;
                  r1.pitfall = r2;
                  return r1;
                }
              }
            }
            return r0;
          }
        }
      }
      r0 = null;
      return r0;
    }, env);
  }

  // F13880 · learnSummaryHasContent
  function make13880(env) {
    return H.capture(function learnSummaryHasContent(arg1) {
      var r0, r1, r2, r3, r4;
      r2 = arg1;
      r0 = null;
      r0 = r2 !== r0;
      if (r0) {
        r1 = void 0;
        r0 = r2 !== r1;
      }
      if (r0) {
        r4 = r2.topic;
        r3 = "";
        r0 = r4 !== r3;
      }
      if (r0) {
        r4 = r2.keyStep;
        r3 = "";
        r0 = r4 !== r3;
      }
      if (r0) {
        r3 = r2.pitfall;
        r2 = "";
        r0 = r3 !== r2;
      }
      return r0;
    }, env);
  }

  // F13881 · learnSummaryFromJson
  function make13881(env) {
    return H.capture(function learnSummaryFromJson(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = arg1;
              if (!(typeof r3 === "string")) { block = 68; continue; }
              r0 = r3.trim;
              r1 = Reflect.apply(r0, r3, []);
              r0 = "";
              if (r1 === r0) { block = 68; continue; }
              handler = 62;
              r0 = env;
              r2 = r0[3];
              r0 = globalThis;
              r1 = H.globalValue("JSON");
              r0 = r1.parse;
              r1 = Reflect.apply(r0, r1, [r3]);
              r0 = void 0;
              r0 = Reflect.apply(r2, r0, [r1]);
              handler = -1;
              return r0;
            case 62:
              handler = -1;
              r0 = caught;
              r0 = null;
              return r0;
            case 68:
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

  // F13882 · learnSummaryTitle
  function make13882(env) {
    return H.capture(function learnSummaryTitle() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = arguments[0];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r1 = env;
        r2 = r1[2];
      }
      r1 = "learncheck.summary.title";
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F13883 · learnSummarySubtitle
  function make13883(env) {
    return H.capture(function learnSummarySubtitle() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = arguments[0];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r1 = env;
        r2 = r1[2];
      }
      r1 = "learncheck.summary.subtitle";
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F13884 · learnSummaryRowLabel
  function make13884(env) {
    return H.capture(function learnSummaryRowLabel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = arguments[1];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r2 = r1[2];
      }
      r3 = arg1;
      r1 = r1[5];
      r1 = r1[r3];
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F13885 · learnSummaryRows
  function make13885(env) {
    return H.capture(function learnSummaryRows(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = env;
      r6 = arguments[1];
      r0 = void 0;
      if (!(!(r6 === r0))) {
        r6 = r3[2];
      }
      r1 = r6 !== r0;
      r8 = r6;
      if (!(r1)) {
        r8 = r3[2];
      }
      r4 = arg1;
      r7 = {row: "topic", label: null, body: null};
      r5 = r3[5];
      r2 = r5.topic;
      r2 = Reflect.apply(r8, r0, [r2]);
      r7.label = r2;
      r2 = r4.topic;
      r7.body = r2;
      r2 = [];
      r2[0] = r7;
      r9 = r6;
      if (!(r1)) {
        r9 = r3[2];
      }
      r7 = {row: "keyStep", label: null, body: null};
      r8 = r5.keyStep;
      r8 = Reflect.apply(r9, r0, [r8]);
      r7.label = r8;
      r8 = r4.keyStep;
      r7.body = r8;
      r2[1] = r7;
      if (!(r1)) {
        r6 = r3[2];
      }
      r3 = {row: "pitfall", label: null, body: null};
      r5 = r5.pitfall;
      r5 = Reflect.apply(r6, r0, [r5]);
      r3.label = r5;
      r4 = r4.pitfall;
      r3.body = r4;
      r2[2] = r3;
      return r2;
    }, env);
  }

  // F13886 · learnSummaryPlainText
  function make13886(env) {
    return H.capture(function learnSummaryPlainText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = arguments[1];
              r5 = void 0;
              if (!(r0 === r5)) { block = 16; continue; }
              r0 = r1[2];
            case 16:
              handler = -1;
              r3 = arg1;
              r2 = r1[4];
              r4 = Reflect.apply(r2, r5, [r0]);
              r2 = [];
              r2[0] = r4;
              r1 = r1[6];
              r3 = Reflect.apply(r1, r5, [r3, r0]);
              r4 = r3;
              r1 = H.begin(r4);
              r3 = "learncheck.summary.line";
            case 56:
              handler = -1;
              r6 = r4;
              step = H.next(r1); if (step) { r8 = step.value; } else { r1 = r8 = void 0; };
              r6 = r1;
              if (r6 === r5) { block = 119; continue; }
              handler = 112;
              r7 = r2.push;
              r6 = {title: null, body: null};
              r9 = r8.label;
              r6.title = r9;
              r8 = r8.body;
              r6.body = r8;
              r6 = Reflect.apply(r0, r5, [r3, r6]);
              r6 = Reflect.apply(r7, r2, [r6]);
              block = 56; continue;
            case 112:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 119:
              handler = -1;
              r1 = r2.join;
              r0 = "\n";
              r0 = Reflect.apply(r1, r2, [r0]);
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

  // F13887 · sourceLearnSummaryText
  function make13887(env) {
    return H.capture(function sourceLearnSummaryText(arg1, arg2) {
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

  return make1984(void 0);
};
