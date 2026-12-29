// Metro 2006 · readPractice
module.exports = function(H) {
  // F2007
  function make2007(env) {
    return H.capture(function module2006(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[3] = make14169(scope);
      scope[4] = make14170(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.readPractice = make14172(scope);
      exports.readProblems = make14171(scope);
      scope[2] = 60;
      return void 0;
    }, env);
  }

  // F14169 · readEntry
  function make14169(env) {
    return H.capture(function readEntry(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r5 = env;
      r6 = arg1;
      r7 = arg2;
      if (!(typeof r6 === "string")) {
        if (!(typeof r6 === "number")) {
          if (r6) {
            if (!(!(typeof r6 === "object"))) {
              r4 = globalThis;
              r9 = H.globalValue("Array");
              r8 = r9.isArray;
              r8 = Reflect.apply(r8, r9, [r6]);
              if (!(r8)) {
                r10 = r5[0];
                r8 = r5[1];
                r9 = r8[0];
                r1 = void 0;
                r9 = Reflect.apply(r10, r1, [r9]);
                r11 = r9.asString;
                r9 = r6.question;
                r11 = Reflect.apply(r11, r1, [r9]);
                r2 = null;
                if (!(!(r11 == r2))) {
                  r9 = r8[0];
                  r9 = Reflect.apply(r10, r1, [r9]);
                  r12 = r9.asString;
                  r9 = r6.title;
                  r11 = Reflect.apply(r12, r1, [r9]);
                }
                if (!(!(r11 == r2))) {
                  r11 = "";
                }
                r9 = r11.trim;
                r11 = Reflect.apply(r9, r11, []);
                r9 = r8[0];
                r9 = Reflect.apply(r10, r1, [r9]);
                r12 = r9.asArray;
                r9 = r6.options;
                r9 = Reflect.apply(r12, r1, [r9]);
                r9 = r9.length;
                r0 = 0;
                r3 = r9 > r0;
                if (!(r11)) {
                  if (!(r3)) {
                    return r2;
                  }
                }
                r9 = r8[0];
                r9 = Reflect.apply(r10, r1, [r9]);
                r12 = r9.asString;
                r9 = r6.label;
                r9 = Reflect.apply(r12, r1, [r9]);
                if (!(!(r9 == r2))) {
                  r8 = r8[0];
                  r8 = Reflect.apply(r10, r1, [r8]);
                  r10 = r8.asString;
                  r8 = r6.summary;
                  r9 = Reflect.apply(r10, r1, [r8]);
                }
                if (!(!(r9 == r2))) {
                  r9 = "";
                }
                r8 = r9.trim;
                r9 = Reflect.apply(r8, r9, []);
                if (!(r9)) {
                  r10 = r11.split;
                  r8 = "\n";
                  r12 = Reflect.apply(r10, r11, [r8]);
                  r10 = r12.map;
                  r8 = make24930(r1);
                  r12 = Reflect.apply(r10, r12, [r8]);
                  r10 = r12.find;
                  r8 = make24931(r1);
                  r8 = Reflect.apply(r10, r12, [r8]);
                  if (!(!(r8 == r2))) {
                    r8 = "";
                  }
                  r9 = r8;
                }
                r8 = r9.trim;
                r10 = Reflect.apply(r8, r9, []);
                r9 = r10.length;
                r3 = r5[2];
                r8 = r10;
                if (!(!(r9 > r3))) {
                  r9 = r10.slice;
                  r12 = Reflect.apply(r9, r10, [r0, r3]);
                  r4 = H.globalValue("HermesInternal");
                  r10 = r4.concat;
                  r9 = "…";
                  r4 = "";
                  r8 = Reflect.apply(r10, r4, [r12, r9]);
                }
                r4 = {number: null, summary: null, props: null};
                r0 = 1;
                r9 = r7 + r0;
                r4.number = r9;
                if (!(r8)) {
                  r10 = r11.split;
                  r9 = "\n";
                  r11 = Reflect.apply(r10, r11, [r9]);
                  r10 = r11.map;
                  r9 = make24930(r1);
                  r11 = Reflect.apply(r10, r11, [r9]);
                  r10 = r11.find;
                  r9 = make24931(r1);
                  r9 = Reflect.apply(r10, r11, [r9]);
                  if (!(!(r9 == r2))) {
                    r9 = "";
                  }
                  r8 = r9;
                }
                r4.summary = r8;
                r4.props = r6;
                return r4;
              }
            }
          }
          r2 = null;
          return r2;
        }
      }
      r8 = r5[0];
      r4 = r5[1];
      r4 = r4[0];
      r2 = void 0;
      r4 = Reflect.apply(r8, r2, [r4]);
      r4 = r4.asString;
      r6 = Reflect.apply(r4, r2, [r6]);
      r2 = null;
      if (!(!(r6 == r2))) {
        r6 = "";
      }
      r4 = r6.trim;
      r6 = Reflect.apply(r4, r6, []);
      if (!(r6)) {
        return r2;
      }
      r4 = {number: null, summary: null, props: null};
      r0 = 1;
      r7 = r7 + r0;
      r4.number = r7;
      r7 = r6.trim;
      r8 = Reflect.apply(r7, r6, []);
      r7 = r8.length;
      r2 = r5[2];
      r5 = r8;
      if (!(!(r7 > r2))) {
        r7 = r8.slice;
        r0 = 0;
        r10 = Reflect.apply(r7, r8, [r0, r2]);
        r7 = globalThis;
        r7 = H.globalValue("HermesInternal");
        r9 = r7.concat;
        r8 = "…";
        r7 = "";
        r5 = Reflect.apply(r9, r7, [r10, r8]);
      }
      r4.summary = r5;
      r5 = {question: null};
      r5.question = r6;
      r4.props = r5;
      return r4;
    }, env);
  }

  // F14170 · readList
  function make14170(env) {
    return H.capture(function readList(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = env;
              r3 = void 0;
              r4 = void 0;
              r0 = [];
              r2 = r5[0];
              r1 = r5[1];
              r1 = r1[0];
              r1 = Reflect.apply(r2, r3, [r1]);
              r2 = r1.asArray;
              r1 = arg1;
              r6 = Reflect.apply(r2, r3, [r1]);
              r1 = r6;
              r2 = H.begin(r1);
            case 48:
              handler = -1;
              r6 = r1;
              step = H.next(r2); if (step) { r8 = step.value; } else { r2 = r8 = void 0; };
              r6 = r2;
              if (r6 === r3) { block = 105; continue; }
              handler = 98;
              r7 = r5[3];
              r6 = r0.length;
              r6 = Reflect.apply(r7, r3, [r8, r6]);
              r4 = r6;
              if (!r6) { block = 96; continue; }
              r7 = r0.push;
              r6 = r4;
              r6 = Reflect.apply(r7, r0, [r6]);
            case 96:
              handler = 98;
              block = 48; continue;
            case 98:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 105:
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

  // F14171 · readProblems
  function make14171(env) {
    return H.capture(function readProblems(arg1) {
      const value = env[4];
      return value(arg1);
    }, env);
  }

  // F14172 · readPractice
  function make14172(env) {
    return H.capture(function readPractice(arg1) {
      const value = env[4];
      return value(arg1);
    }, env);
  }

  // F24930
  function make24930(env) {
    return H.capture(function fn24930(arg1) {
      const get_trim = arg1.trim;
      return Reflect.apply(get_trim, arg1, []);
    }, env);
  }

  // F24931
  function make24931(env) {
    return H.capture(function fn24931(arg1) {
      return arg1 !== "";
    }, env);
  }

  return make2007(void 0);
};
