// Metro 1976 · gradeVerdictOf
module.exports = function(H) {
  // F1977
  function make1977(env) {
    return H.capture(function module1976(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_gradeVerdictOf = make13848(void 0);
      scope[3] = fn_gradeVerdictOf;
      scope[4] = make13849(void 0);
      scope[5] = make13850(void 0);
      const fn_gradeViewOf = make13851(scope);
      scope[6] = fn_gradeViewOf;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.gradeNextLabel = make13858(scope);
      exports.gradeStepLabel = make13857(scope);
      exports.gradeSubtitle = make13856(scope);
      exports.gradeTitle = make13855(scope);
      exports.gradeVerdictLabel = make13854(scope);
      exports.gradeVerdictOf = fn_gradeVerdictOf;
      exports.gradeViewFromJson = make13853(scope);
      exports.gradeViewHasContent = make13852(void 0);
      exports.gradeViewOf = fn_gradeViewOf;
      exports.sourceLearnCheckText = void 0;
      const fn_sourceLearnCheckText = make13859(scope);
      scope[2] = fn_sourceLearnCheckText;
      exports.sourceLearnCheckText = fn_sourceLearnCheckText;
      return void 0;
    }, env);
  }

  // F13848 · gradeVerdictOf
  function make13848(env) {
    return H.capture(function gradeVerdictOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = arg1;
      r3 = "";
      if (!(!(typeof r1 === "string"))) {
        r0 = r1.trim;
        r1 = Reflect.apply(r0, r1, []);
        r0 = r1.toLowerCase;
        r3 = Reflect.apply(r0, r1, []);
      }
      r0 = "correct";
      if (!(r3 === r0)) {
        r1 = "ok";
        if (!(r3 === r1)) {
          r1 = "right";
          if (!(r3 === r1)) {
            r1 = "pass";
            if (!(r3 === r1)) {
              r1 = "wrong";
              if (!(r3 === r1)) {
                r2 = "incorrect";
                if (!(r3 === r2)) {
                  r2 = "error";
                  if (!(r3 === r2)) {
                    r2 = "fail";
                    if (!(r3 === r2)) {
                      r2 = "unsure";
                      return r2;
                    }
                  }
                }
              }
              return r1;
            }
          }
        }
      }
      return r0;
    }, env);
  }

  // F13849 · isRecord
  function make13849(env) {
    return H.capture(function isRecord(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r0 = typeof r4 === "object";
      if (!(!(typeof r4 === "object"))) {
        r1 = null;
        r0 = r4 !== r1;
      }
      if (r0) {
        r2 = globalThis;
        r3 = H.globalValue("Array");
        r2 = r3.isArray;
        r2 = Reflect.apply(r2, r3, [r4]);
        r0 = !r2;
      }
      return r0;
    }, env);
  }

  // F13850 · trimmed
  function make13850(env) {
    return H.capture(function trimmed(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r2 = arg1;
      r0 = "";
      if (!(!(typeof r2 === "string"))) {
        r1 = r2.trim;
        r0 = Reflect.apply(r1, r2, []);
      }
      return r0;
    }, env);
  }

  // F13851 · gradeViewOf
  function make13851(env) {
    return H.capture(function gradeViewOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = arg1;
              r5 = void 0;
              r11 = void 0;
              r10 = void 0;
              r9 = void 0;
              r2 = r1[4];
              r2 = Reflect.apply(r2, r5, [r0]);
              if (r2) { block = 30; continue; }
              r2 = null;
              return r2;
            case 30:
              handler = -1;
              r8 = globalThis;
              r6 = H.globalValue("Array");
              r3 = r6.isArray;
              r2 = r0.steps;
              r2 = Reflect.apply(r3, r6, [r2]);
              if (r2) { block = 63; continue; }
              r3 = [];
              block = 69; continue;
            case 63:
              handler = -1;
              r3 = r0.steps;
            case 69:
              handler = -1;
              r2 = [];
              r6 = r3;
              r7 = H.begin(r6);
              r3 = "";
            case 83:
              handler = -1;
              r12 = r6;
              step = H.next(r7); if (step) { r13 = step.value; } else { r7 = r13 = void 0; };
              r12 = r7;
              if (r12 === r5) { block = 357; continue; }
              handler = 350;
              r11 = r13;
              r12 = r1[4];
              r12 = Reflect.apply(r12, r5, [r13]);
              if (r12) { block = 117; continue; }
              block = 83; continue;
            case 117:
              handler = 350;
              r13 = r1[5];
              r4 = r13;
              r12 = r11;
              r12 = r12.text;
              r12 = Reflect.apply(r13, r5, [r12]);
              r10 = r12;
              if (r12 === r3) { block = 345; continue; }
              r13 = r4;
              r14 = r11;
              r12 = r14.note;
              r9 = Reflect.apply(r13, r5, [r12]);
              r13 = r2.push;
              r12 = {text: null, verdict: null};
              r15 = r10;
              r12.text = r15;
              r15 = r1[3];
              r16 = r14.verdict;
              r14 = void 0;
              if (!(typeof r16 === "string")) { block = 211; continue; }
              r16 = r11;
              r14 = r16.verdict;
            case 211:
              handler = 350;
              r14 = Reflect.apply(r15, r5, [r14]);
              r12.verdict = r14;
              r14 = r11;
              r14 = r14.step;
              if (!(typeof r14 === "number")) { block = 265; continue; }
              r16 = H.globalValue("Number");
              r15 = r16.isFinite;
              r14 = r11;
              r14 = r14.step;
              r14 = Reflect.apply(r15, r16, [r14]);
              if (r14) { block = 269; continue; }
            case 265:
              handler = 350;
              r14 = {};
              block = 291; continue;
            case 269:
              handler = 350;
              r15 = {step: null};
              r16 = r11;
              r16 = r16.step;
              r15.step = r16;
              r14 = r15;
            case 291:
              handler = 350;
              r18 = r12;
              r17 = r14;
              r14 = H.spread(r18, r17);
              r14 = r9;
              if (r14 === r3) { block = 323; continue; }
              r14 = {note: null};
              r15 = r9;
              r14.note = r15;
              block = 325; continue;
            case 323:
              handler = 350;
              r14 = {};
            case 325:
              handler = 350;
              r18 = r12;
              r17 = r14;
              r14 = H.spread(r18, r17);
              r12 = Reflect.apply(r13, r2, [r12]);
              block = 83; continue;
            case 345:
              handler = 350;
              block = 83; continue;
            case 350:
              handler = -1;
              r6 = caught;
              H.close(r7, true);
              throw r6;
            case 357:
              handler = -1;
              r6 = r1[5];
              r4 = r6;
              r1 = r0.next;
              r1 = Reflect.apply(r6, r5, [r1]);
              r7 = r2.length;
              r6 = 0;
              if (r7 === r6) { block = 443; continue; }
              if (r1 === r3) { block = 443; continue; }
              r0 = r0.title;
              r0 = Reflect.apply(r4, r5, [r0]);
              if (r0 === r3) { block = 415; continue; }
              r3 = {title: null};
              r3.title = r0;
              block = 417; continue;
            case 415:
              handler = -1;
              r3 = {};
            case 417:
              handler = -1;
              r0 = {};
              r18 = r0;
              r17 = r3;
              r3 = H.spread(r18, r17);
              H.own(r0, "lines", r2);
              H.own(r0, "nextStep", r1);
              return r0;
            case 443:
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

  // F13852 · gradeViewHasContent
  function make13852(env) {
    return H.capture(function gradeViewHasContent(arg1) {
      var r0, r1, r2, r3, r4;
      r3 = arg1;
      r1 = null;
      r1 = r3 !== r1;
      if (r1) {
        r2 = void 0;
        r1 = r3 !== r2;
      }
      if (r1) {
        r4 = r3.lines;
        r4 = r4.length;
        r0 = 0;
        r1 = r4 > r0;
      }
      if (r1) {
        r4 = r3.nextStep;
        r3 = "";
        r1 = r4 !== r3;
      }
      return r1;
    }, env);
  }

  // F13853 · gradeViewFromJson
  function make13853(env) {
    return H.capture(function gradeViewFromJson(arg1) {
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
              r2 = r0[6];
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

  // F13854 · gradeVerdictLabel
  function make13854(env) {
    return H.capture(function gradeVerdictLabel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = arguments[1];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r1 = env;
        r2 = r1[2];
      }
      r3 = arg1;
      r1 = "correct";
      if (!(r3 === r1)) {
        r1 = "wrong";
        if (!(r3 === r1)) {
          r1 = "learncheck.grade.unsure";
          r1 = Reflect.apply(r2, r0, [r1]);
          return r1;
        }
        r1 = "learncheck.grade.wrong";
        r1 = Reflect.apply(r2, r0, [r1]);
        return r1;
      }
      r1 = "learncheck.grade.correct";
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F13855 · gradeTitle
  function make13855(env) {
    return H.capture(function gradeTitle() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = arguments[0];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r1 = env;
        r2 = r1[2];
      }
      r1 = "learncheck.grade.title";
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F13856 · gradeSubtitle
  function make13856(env) {
    return H.capture(function gradeSubtitle() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = arguments[0];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r1 = env;
        r2 = r1[2];
      }
      r1 = "learncheck.grade.subtitle";
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F13857 · gradeStepLabel
  function make13857(env) {
    return H.capture(function gradeStepLabel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arguments[1];
      r0 = void 0;
      if (!(!(r4 === r0))) {
        r1 = env;
        r4 = r1[2];
      }
      r2 = arg1;
      r3 = r2.step;
      r1 = "";
      if (!(r3 === r0)) {
        r3 = {n: null};
        r2 = r2.step;
        r3.n = r2;
        r2 = "learncheck.grade.step";
        r1 = Reflect.apply(r4, r0, [r2, r3]);
      }
      return r1;
    }, env);
  }

  // F13858 · gradeNextLabel
  function make13858(env) {
    return H.capture(function gradeNextLabel() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = arguments[0];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r1 = env;
        r2 = r1[2];
      }
      r1 = "learncheck.grade.nextTitle";
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F13859 · sourceLearnCheckText
  function make13859(env) {
    return H.capture(function sourceLearnCheckText(arg1, arg2) {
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

  return make1977(void 0);
};
