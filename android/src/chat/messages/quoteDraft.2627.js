// Metro 2627 · quoteDraft
module.exports = function(H) {
  // F2628
  function make2628(env) {
    return H.capture(function module2627(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[2] = make17712(void 0);
      scope[3] = make17713(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.QUOTE_MAX_CHARS = void 0;
      exports.quoteDraft = make17714(scope);
      exports.QUOTE_MAX_CHARS = 400;
      scope[0] = 400;
      const get_5 = 0.5;
      scope[1] = get_5;
      return void 0;
    }, env);
  }

  // F17712 · normalizeQuoteBody
  function make17712(env) {
    return H.capture(function normalizeQuoteBody(arg1) {
      const get_replace = arg1.replace;
      const value = new RegExp("\\r\\n", "g");
      const value2 = Reflect.apply(get_replace, arg1, [value, "\n"]);
      const get_split = value2.split;
      const value3 = Reflect.apply(get_split, value2, ["\n"]);
      const get_map = value3.map;
      const value4 = make28162(void 0);
      const value5 = Reflect.apply(get_map, value3, [value4]);
      const get_join = value5.join;
      const value6 = Reflect.apply(get_join, value5, ["\n"]);
      const get_trim = value6.trim;
      return Reflect.apply(get_trim, value6, []);
    }, env);
  }

  // F17713 · clipQuote
  function make17713(env) {
    return H.capture(function clipQuote(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r7 = env;
      r4 = arg1;
      r5 = r4.length;
      r2 = r7[0];
      if (!(r5 <= r2)) {
        r5 = r4.slice;
        r1 = 0;
        r9 = Reflect.apply(r5, r4, [r1, r2]);
        r6 = r9.lastIndexOf;
        r5 = "\n\n";
        r5 = Reflect.apply(r6, r9, [r5]);
        r11 = [];
        r11[0] = r5;
        r6 = r9.lastIndexOf;
        r5 = "\n";
        r5 = Reflect.apply(r6, r9, [r5]);
        r11[1] = r5;
        r6 = r9.lastIndexOf;
        r5 = "。";
        r5 = Reflect.apply(r6, r9, [r5]);
        r11[2] = r5;
        r6 = r9.lastIndexOf;
        r5 = "！";
        r5 = Reflect.apply(r6, r9, [r5]);
        r11[3] = r5;
        r6 = r9.lastIndexOf;
        r5 = "？";
        r5 = Reflect.apply(r6, r9, [r5]);
        r11[4] = r5;
        r6 = r9.lastIndexOf;
        r5 = ". ";
        r5 = Reflect.apply(r6, r9, [r5]);
        r11[5] = r5;
        r6 = r9.lastIndexOf;
        r5 = "; ";
        r5 = Reflect.apply(r6, r9, [r5]);
        r11[6] = r5;
        r6 = r9.lastIndexOf;
        r5 = "，";
        r5 = Reflect.apply(r6, r9, [r5]);
        r11[7] = r5;
        r5 = globalThis;
        r10 = H.globalValue("Math");
        r8 = r10.max;
        r6 = [];
        r14 = r6;
        r13 = r11;
        r12 = 0;
        r0 = H.append(r14, r13, r12);
        r14 = r8;
        r13 = r6;
        r12 = r10;
        r6 = Reflect.apply(r14, r12, r13);
        r3 = r7[1];
        r0 = r2 * r3;
        r7 = r9;
        if (!(!(r6 >= r0))) {
          r8 = r9.slice;
          r0 = 1;
          r6 = r6 + r0;
          r7 = Reflect.apply(r8, r9, [r1, r6]);
        }
        r6 = r7.trimEnd;
        r8 = Reflect.apply(r6, r7, []);
        r5 = H.globalValue("HermesInternal");
        r7 = r5.concat;
        r6 = "…";
        r5 = "";
        r5 = Reflect.apply(r7, r5, [r8, r6]);
        return r5;
      }
      return r4;
    }, env);
  }

  // F17714 · quoteDraft
  function make17714(env) {
    return H.capture(function quoteDraft(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = arguments[1];
              r11 = void 0;
              if (!(r0 === r11)) { block = 13; continue; }
              r0 = "";
            case 13:
              handler = -1;
              r1 = env;
              r3 = arg1;
              r10 = void 0;
              r2 = r1[2];
              r2 = Reflect.apply(r2, r11, [r3]);
              if (r2) { block = 35; continue; }
              return r0;
            case 35:
              handler = -1;
              r1 = r1[3];
              r3 = Reflect.apply(r1, r11, [r2]);
              r2 = r3.split;
              r1 = "\n";
              r2 = Reflect.apply(r2, r3, [r1]);
              r4 = [];
              r9 = r2;
              r5 = H.begin(r9);
              r2 = globalThis;
              r8 = "> ";
              r7 = ">";
              r6 = 1;
              r3 = 0;
            case 87:
              handler = -1;
              r12 = r9;
              step = H.next(r5); if (step) { r13 = step.value; } else { r5 = r13 = void 0; };
              r12 = r5;
              if (r12 === r11) { block = 192; continue; }
              handler = 185;
              r10 = r13;
              r12 = r13.trim;
              r12 = Reflect.apply(r12, r13, []);
              if (r12) { block = 154; continue; }
              r12 = r4.length;
              if (!(r12 > r3)) { block = 152; continue; }
              r12 = r4.length;
              r12 = r12 - r6;
              r12 = r4[r12];
              if (r12 === r7) { block = 152; continue; }
              r12 = r4.push;
              r12 = Reflect.apply(r12, r4, [r7]);
            case 152:
              handler = 185;
              block = 87; continue;
            case 154:
              handler = 185;
              r13 = r4.push;
              r14 = r10;
              r12 = H.globalValue("HermesInternal");
              r12 = r12.concat;
              r12 = Reflect.apply(r12, r8, [r14]);
              r12 = Reflect.apply(r13, r4, [r12]);
              block = 87; continue;
            case 185:
              handler = -1;
              r3 = caught;
              H.close(r5, true);
              throw r3;
            case 192:
              handler = -1;
              r3 = r4.join;
              r6 = Reflect.apply(r3, r4, [r1]);
              r3 = r0.trimStart;
              r4 = Reflect.apply(r3, r0, []);
              r3 = r4.startsWith;
              r3 = Reflect.apply(r3, r4, [r6]);
              if (r3) { block = 275; continue; }
              r3 = r0.trim;
              r5 = Reflect.apply(r3, r0, []);
              r2 = H.globalValue("HermesInternal");
              r4 = r2.concat;
              r3 = "";
              if (r5) { block = 260; continue; }
              r1 = Reflect.apply(r4, r3, [r6, r1]);
              block = 273; continue;
            case 260:
              handler = -1;
              r2 = "\n\n";
              r1 = Reflect.apply(r4, r3, [r6, r2, r5]);
            case 273:
              handler = -1;
              return r1;
            case 275:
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

  // F28162
  function make28162(env) {
    return H.capture(function fn28162(arg1) {
      const get_replace = arg1.replace;
      const value = new RegExp("^\\s*(?:>\\s?)+", "");
      const value2 = Reflect.apply(get_replace, arg1, [value, ""]);
      const get_trimEnd = value2.trimEnd;
      return Reflect.apply(get_trimEnd, value2, []);
    }, env);
  }

  return make2628(void 0);
};
