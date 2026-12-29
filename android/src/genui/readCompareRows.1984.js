// Metro 1984 · readCompareRows
module.exports = function(H) {
  // F1985
  function make1985(env) {
    return H.capture(function module1984(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[3] = make13888(scope);
      scope[4] = make13889(scope);
      scope[5] = make13891(scope);
      const fn_readCompareRows = make13892(scope);
      scope[6] = fn_readCompareRows;
      scope[9] = make13893(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.hasCompareLines = make13894(scope);
      exports.readAssumption = make13890(scope);
      exports.readCompareRows = fn_readCompareRows;
      scope[2] = 3;
      const value2 = new RegExp(":\\/\\/", "");
      scope[7] = value2;
      const value3 = new RegExp("\\.(png|jpe?g|gif|webp|svg|bmp|avif)(\\?.*)?$", "i");
      scope[8] = value3;
      return void 0;
    }, env);
  }

  // F13888 · readReading
  function make13888(env) {
    return H.capture(function readReading(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r3 = arg1;
      if (!(typeof r3 === "string")) {
        if (!(typeof r3 === "number")) {
          if (r3) {
            if (!(!(typeof r3 === "object"))) {
              r4 = globalThis;
              r5 = H.globalValue("Array");
              r4 = r5.isArray;
              r4 = Reflect.apply(r4, r5, [r3]);
              if (!(r4)) {
                r5 = r2[0];
                r4 = r2[1];
                r6 = r4[0];
                r0 = void 0;
                r6 = Reflect.apply(r5, r0, [r6]);
                r7 = r6.asString;
                r6 = r3.label;
                r7 = Reflect.apply(r7, r0, [r6]);
                r1 = null;
                if (!(!(r7 == r1))) {
                  r6 = r4[0];
                  r6 = Reflect.apply(r5, r0, [r6]);
                  r8 = r6.asString;
                  r6 = r3.text;
                  r7 = Reflect.apply(r8, r0, [r6]);
                }
                if (!(!(r7 == r1))) {
                  r6 = r4[0];
                  r6 = Reflect.apply(r5, r0, [r6]);
                  r8 = r6.asString;
                  r6 = r3.reading;
                  r7 = Reflect.apply(r8, r0, [r6]);
                }
                if (!(!(r7 == r1))) {
                  r7 = "";
                }
                r6 = r7.trim;
                r7 = Reflect.apply(r6, r7, []);
                if (!(r7)) {
                  return r1;
                }
                r6 = r4[0];
                r6 = Reflect.apply(r5, r0, [r6]);
                r8 = r6.asString;
                r6 = r3.hint;
                r6 = Reflect.apply(r8, r0, [r6]);
                if (!(!(r6 == r1))) {
                  r4 = r4[0];
                  r4 = Reflect.apply(r5, r0, [r4]);
                  r5 = r4.asString;
                  r4 = r3.note;
                  r6 = Reflect.apply(r5, r0, [r4]);
                }
                if (!(r6)) {
                  r4 = {label: null};
                  r4.label = r7;
                } else {
                  r5 = {label: null, hint: null};
                  r5.label = r7;
                  r5.hint = r6;
                  r4 = r5;
                }
                return r4;
              }
            }
          }
          r0 = null;
          return r0;
        }
      }
      r4 = r2[0];
      r2 = r2[1];
      r2 = r2[0];
      r0 = void 0;
      r2 = Reflect.apply(r4, r0, [r2]);
      r2 = r2.asString;
      r4 = Reflect.apply(r2, r0, [r3]);
      r2 = null;
      if (!(!(r4 == r2))) {
        r4 = "";
      }
      r3 = r4.trim;
      r4 = Reflect.apply(r3, r4, []);
      r2 = null;
      if (r4) {
        r3 = {label: null};
        r3.label = r4;
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F13889 · readingList
  function make13889(env) {
    return H.capture(function readingList(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_asArray = value4.asArray;
      return get_asArray(arg1);
    }, env);
  }

  // F13890 · readAssumption
  function make13890(env) {
    return H.capture(function readAssumption(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = arg1;
              r7 = void 0;
              r9 = void 0;
              r8 = void 0;
              r10 = r3.assumption;
              if (r10 === r7) { block = 587; continue; }
              r0 = null;
              if (r10 === r0) { block = 587; continue; }
              r6 = env;
              r5 = [];
              if (typeof r10 === "string") { block = 298; continue; }
              if (typeof r10 === "number") { block = 298; continue; }
              r4 = "";
              r1 = r5;
              r2 = r4;
              if (!(typeof r10 === "object")) { block = 345; continue; }
              r11 = globalThis;
              r12 = H.globalValue("Array");
              r11 = r12.isArray;
              r11 = Reflect.apply(r11, r12, [r10]);
              r1 = r5;
              r2 = r4;
              if (r11) { block = 345; continue; }
              r13 = r6[0];
              r12 = r6[1];
              r11 = r12[0];
              r11 = Reflect.apply(r13, r7, [r11]);
              r14 = r11.asString;
              r11 = r10.text;
              r11 = Reflect.apply(r14, r7, [r11]);
              if (!(r11 == r0)) { block = 163; continue; }
              r14 = r12[0];
              r14 = Reflect.apply(r13, r7, [r14]);
              r15 = r14.asString;
              r14 = r10.statement;
              r11 = Reflect.apply(r15, r7, [r14]);
            case 163:
              handler = -1;
              if (!(r11 == r0)) { block = 191; continue; }
              r12 = r12[0];
              r12 = Reflect.apply(r13, r7, [r12]);
              r13 = r12.asString;
              r12 = r10.label;
              r11 = Reflect.apply(r13, r7, [r12]);
            case 191:
              handler = -1;
              if (!(r11 == r0)) { block = 198; continue; }
              r11 = r4;
            case 198:
              handler = -1;
              r4 = r11.trim;
              r4 = Reflect.apply(r4, r11, []);
              r13 = r6[4];
              r11 = r10.readings;
              r11 = Reflect.apply(r13, r7, [r11]);
              r11 = r11.length;
              r12 = 0;
              if (r11 > r12) { block = 279; continue; }
              r11 = r10.alternatives;
              r11 = Reflect.apply(r13, r7, [r11]);
              r11 = r11.length;
              if (r11 > r12) { block = 266; continue; }
              r11 = r10.options;
              r11 = Reflect.apply(r13, r7, [r11]);
              block = 277; continue;
            case 266:
              handler = -1;
              r12 = r10.alternatives;
              r11 = Reflect.apply(r13, r7, [r12]);
            case 277:
              handler = -1;
              block = 290; continue;
            case 279:
              handler = -1;
              r12 = r10.readings;
              r11 = Reflect.apply(r13, r7, [r12]);
            case 290:
              handler = -1;
              r1 = r11;
              r2 = r4;
              block = 345; continue;
            case 298:
              handler = -1;
              r11 = r6[0];
              r4 = r6[1];
              r4 = r4[0];
              r4 = Reflect.apply(r11, r7, [r4]);
              r4 = r4.asString;
              r10 = Reflect.apply(r4, r7, [r10]);
              if (!(r10 == r0)) { block = 333; continue; }
              r10 = "";
            case 333:
              handler = -1;
              r4 = r10.trim;
              r2 = Reflect.apply(r4, r10, []);
              r1 = r5;
            case 345:
              handler = -1;
              if (r2) { block = 350; continue; }
              return r0;
            case 350:
              handler = -1;
              r5 = r6[4];
              r0 = r3.readings;
              r0 = Reflect.apply(r5, r7, [r0]);
              r0 = r0.length;
              r4 = 0;
              if (r0 > r4) { block = 389; continue; }
              r0 = r3.alternatives;
              r0 = Reflect.apply(r5, r7, [r0]);
              block = 400; continue;
            case 389:
              handler = -1;
              r3 = r3.readings;
              r0 = Reflect.apply(r5, r7, [r3]);
            case 400:
              handler = -1;
              r3 = r1.length;
              if (!(r3 > r4)) { block = 412; continue; }
              r0 = r1;
            case 412:
              handler = -1;
              r1 = globalThis;
              r4 = H.globalValue("Set");
              r1 = [];
              r1[0] = r2;
              r3 = void 0;
              r17 = r3;
              r16 = r1;
              r1 = Reflect.construct(r4, [r16]);
              r5 = H.isObject(r1) ? r1 : r3;
              r1 = [];
              r4 = r0;
              r3 = H.begin(r4);
              r0 = 6;
            case 459:
              handler = -1;
              r10 = r4;
              step = H.next(r3); if (step) { r10 = step.value; } else { r3 = r10 = void 0; };
              r11 = r3;
              if (r11 === r7) { block = 571; continue; }
              handler = 564;
              r9 = r10;
              r10 = r1.length;
              if (r10 >= r0) { block = 556; continue; }
              r11 = r6[3];
              r10 = r9;
              r10 = Reflect.apply(r11, r7, [r10]);
              r8 = r10;
              if (!r10) { block = 554; continue; }
              r11 = r5.has;
              r10 = r8;
              r10 = r10.label;
              r10 = Reflect.apply(r11, r5, [r10]);
              if (r10) { block = 554; continue; }
              r12 = r5.add;
              r11 = r8;
              r10 = r11.label;
              r10 = Reflect.apply(r12, r5, [r10]);
              r10 = r1.push;
              r10 = Reflect.apply(r10, r1, [r11]);
              block = 459; continue;
            case 554:
              handler = 564;
              block = 459; continue;
            case 556:
              handler = -1;
              r0 = r3;
              H.close(r0, false);
              block = 571; continue;
            case 564:
              handler = -1;
              r0 = caught;
              H.close(r3, true);
              throw r0;
            case 571:
              handler = -1;
              r0 = {statement: null, readings: null};
              r0.statement = r2;
              r0.readings = r1;
              return r0;
            case 587:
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

  // F13891 · readCompareRow
  function make13891(env) {
    return H.capture(function readCompareRow(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r3 = arg1;
      if (!(typeof r3 === "string")) {
        if (!(typeof r3 === "number")) {
          if (r3) {
            if (!(!(typeof r3 === "object"))) {
              r4 = globalThis;
              r5 = H.globalValue("Array");
              r4 = r5.isArray;
              r4 = Reflect.apply(r4, r5, [r3]);
              if (!(r4)) {
                r7 = r2[0];
                r4 = r2[1];
                r5 = r4[0];
                r0 = void 0;
                r5 = Reflect.apply(r7, r0, [r5]);
                r6 = r5.asString;
                r5 = r3.text;
                r6 = Reflect.apply(r6, r0, [r5]);
                r1 = null;
                if (!(!(r6 == r1))) {
                  r5 = r4[0];
                  r5 = Reflect.apply(r7, r0, [r5]);
                  r8 = r5.asString;
                  r5 = r3.code;
                  r6 = Reflect.apply(r8, r0, [r5]);
                }
                if (!(!(r6 == r1))) {
                  r5 = r4[0];
                  r5 = Reflect.apply(r7, r0, [r5]);
                  r8 = r5.asString;
                  r5 = r3.value;
                  r6 = Reflect.apply(r8, r0, [r5]);
                }
                if (!(!(r6 == r1))) {
                  r5 = r4[0];
                  r5 = Reflect.apply(r7, r0, [r5]);
                  r8 = r5.asString;
                  r5 = r3.body;
                  r6 = Reflect.apply(r8, r0, [r5]);
                }
                if (!(!(r6 == r1))) {
                  r6 = "";
                }
                r5 = r6.trim;
                r6 = Reflect.apply(r5, r6, []);
                if (!(r6)) {
                  return r1;
                }
                r5 = r4[0];
                r5 = Reflect.apply(r7, r0, [r5]);
                r8 = r5.asString;
                r5 = r3.label;
                r5 = Reflect.apply(r8, r0, [r5]);
                if (!(!(r5 == r1))) {
                  r4 = r4[0];
                  r4 = Reflect.apply(r7, r0, [r4]);
                  r7 = r4.asString;
                  r4 = r3.title;
                  r5 = Reflect.apply(r7, r0, [r4]);
                }
                if (!(!(r5 == r1))) {
                  r5 = "";
                }
                r4 = r5.trim;
                r7 = Reflect.apply(r4, r5, []);
                if (!(r7)) {
                  r4 = {text: null};
                  r4.text = r6;
                } else {
                  r5 = {label: null, text: null};
                  r5.label = r7;
                  r5.text = r6;
                  r4 = r5;
                }
                return r4;
              }
            }
          }
          r1 = null;
          return r1;
        }
      }
      r4 = r2[0];
      r2 = r2[1];
      r2 = r2[0];
      r1 = void 0;
      r2 = Reflect.apply(r4, r1, [r2]);
      r2 = r2.asString;
      r4 = Reflect.apply(r2, r1, [r3]);
      r2 = null;
      if (!(!(r4 == r2))) {
        r4 = "";
      }
      r3 = r4.trim;
      r4 = Reflect.apply(r3, r4, []);
      r2 = null;
      if (r4) {
        r3 = {text: null};
        r3.text = r4;
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F13892 · readCompareRows
  function make13892(env) {
    return H.capture(function readCompareRows(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r9 = env;
              r6 = arg1;
              r5 = void 0;
              r10 = void 0;
              r4 = void 0;
              r8 = void 0;
              r7 = void 0;
              r1 = r9[4];
              r0 = r6.lines;
              r0 = Reflect.apply(r1, r5, [r0]);
              r0 = r0.length;
              r2 = 0;
              if (r0 > r2) { block = 55; continue; }
              r0 = r6.rows;
              r11 = Reflect.apply(r1, r5, [r0]);
              block = 66; continue;
            case 55:
              handler = -1;
              r0 = r6.lines;
              r11 = Reflect.apply(r1, r5, [r0]);
            case 66:
              handler = -1;
              r0 = [];
              r1 = r11;
              r3 = H.begin(r1);
            case 76:
              handler = -1;
              r11 = r1;
              step = H.next(r3); if (step) { r11 = step.value; } else { r3 = r11 = void 0; };
              r12 = r3;
              if (r12 === r5) { block = 154; continue; }
              handler = 147;
              r10 = r11;
              r12 = r0.length;
              r11 = r9[2];
              if (r12 >= r11) { block = 139; continue; }
              r12 = r9[5];
              r11 = r10;
              r11 = Reflect.apply(r12, r5, [r11]);
              r4 = r11;
              if (!r11) { block = 137; continue; }
              r12 = r0.push;
              r11 = r4;
              r11 = Reflect.apply(r12, r0, [r11]);
            case 137:
              handler = 147;
              block = 76; continue;
            case 139:
              handler = -1;
              r1 = r3;
              H.close(r1, false);
              block = 154; continue;
            case 147:
              handler = -1;
              r1 = caught;
              H.close(r3, true);
              throw r1;
            case 154:
              handler = -1;
              r1 = r0.length;
              if (r1 > r2) { block = 331; continue; }
              r4 = ["before", "after", "another"];
              r2 = H.begin(r4);
              r3 = "";
              r1 = null;
            case 185:
              handler = -1;
              r10 = r4;
              step = H.next(r2); if (step) { r10 = step.value; } else { r2 = r10 = void 0; };
              r11 = r2;
              if (r11 === r5) { block = 329; continue; }
              handler = 322;
              r8 = r10;
              r11 = r0.length;
              r10 = r9[2];
              if (r11 >= r10) { block = 314; continue; }
              r11 = r9[0];
              r10 = r9[1];
              r10 = r10[0];
              r10 = Reflect.apply(r11, r5, [r10]);
              r11 = r10.asString;
              r10 = r8;
              r10 = r6[r10];
              r11 = Reflect.apply(r11, r5, [r10]);
              if (!(r11 == r1)) { block = 259; continue; }
              r11 = r3;
            case 259:
              handler = 322;
              r10 = r11.trim;
              r10 = Reflect.apply(r10, r11, []);
              r7 = r10;
              if (!r10) { block = 312; continue; }
              r11 = r9[9];
              r10 = r7;
              r10 = Reflect.apply(r11, r5, [r10]);
              if (r10) { block = 312; continue; }
              r11 = r0.push;
              r10 = {text: null};
              r12 = r7;
              r10.text = r12;
              r10 = Reflect.apply(r11, r0, [r10]);
            case 312:
              handler = 322;
              block = 185; continue;
            case 314:
              handler = -1;
              r1 = r2;
              H.close(r1, false);
              block = 329; continue;
            case 322:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 329:
              handler = -1;
              return r0;
            case 331:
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

  // F13893 · looksLikeSource
  function make13893(env) {
    return H.capture(function looksLikeSource(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = arg1;
      r2 = r1[7];
      r0 = r2.test;
      r0 = Reflect.apply(r0, r2, [r3]);
      if (!(r0)) {
        r2 = r1[8];
        r1 = r2.test;
        r0 = Reflect.apply(r1, r2, [r3]);
      }
      return r0;
    }, env);
  }

  // F13894 · hasCompareLines
  function make13894(env) {
    return H.capture(function hasCompareLines(arg1) {
      const value = env[6];
      const value2 = value(arg1);
      const get_length = value2.length;
      return get_length > 0;
    }, env);
  }

  return make1985(void 0);
};
