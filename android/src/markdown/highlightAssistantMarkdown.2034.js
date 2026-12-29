// Metro 2034 · highlightAssistantMarkdown
module.exports = function(H) {
  // F2035
  function make2035(env) {
    return H.capture(function module2034(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[4] = make14394(scope);
      scope[5] = make14395(scope);
      scope[6] = make14396(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.highlightAssistantMarkdown = make14397(scope);
      const value2 = new RegExp("^ {0,3}(`{3,}|~{3,})", "");
      scope[2] = value2;
      const value3 = [];
      const value4 = new RegExp("`[^`]*`", "g");
      value3[0] = value4;
      const value5 = new RegExp("<[a-z][a-z0-9+.-]*:[^<>\\s]*>", "gi");
      value3[1] = value5;
      const value6 = new RegExp("\\]\\([^)]*\\)", "g");
      value3[2] = value6;
      const value7 = new RegExp("[=]{2}[^=\\n]*==", "g");
      value3[3] = value7;
      scope[3] = value3;
      return void 0;
    }, env);
  }

  // F14394 · protectedRanges
  function make14394(env) {
    return H.capture(function protectedRanges(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r9 = arg1;
              r5 = void 0;
              r11 = void 0;
              r10 = void 0;
              r7 = void 0;
              r6 = void 0;
              r1 = [];
              r0 = env;
              r0 = r0[3];
              r8 = r0;
              r2 = H.begin(r8);
              r3 = 0;
              r0 = null;
              r4 = 1;
            case 37:
              handler = -1;
              r12 = r8;
              step = H.next(r2); if (step) { r13 = step.value; } else { r2 = r13 = void 0; };
              r12 = r2;
              if (r12 === r5) { block = 194; continue; }
              handler = 187;
              r11 = r13;
              r13.lastIndex = r3;
              r10 = void 0;
              r12 = r13.exec;
              r12 = Reflect.apply(r12, r13, [r9]);
              r10 = r12;
              if (r12 === r0) { block = 182; continue; }
            case 82:
              handler = 187;
              r14 = r1.push;
              r12 = r10;
              r15 = r12.index;
              r13 = [];
              r13[0] = r15;
              r16 = r12.index;
              r15 = r12[0];
              r15 = r15.length;
              r15 = r16 + r15;
              r13[1] = r15;
              r13 = Reflect.apply(r14, r1, [r13]);
              r12 = r12[0];
              r12 = r12.length;
              if (!(r12 === r3)) { block = 162; continue; }
              r13 = r11;
              r12 = r13.lastIndex;
              r12 = r12 + r4;
              r13.lastIndex = r12;
            case 162:
              handler = 187;
              r13 = r11;
              r12 = r13.exec;
              r12 = Reflect.apply(r12, r13, [r9]);
              r10 = r12;
              if (!(r12 === r0)) { block = 82; continue; }
            case 182:
              handler = 187;
              block = 37; continue;
            case 187:
              handler = -1;
              r0 = caught;
              H.close(r2, true);
              throw r0;
            case 194:
              handler = -1;
              r2 = r1.sort;
              r0 = make25145(r5);
              r0 = Reflect.apply(r2, r1, [r0]);
              r0 = [];
              r3 = r1;
              r2 = H.begin(r3);
              r1 = globalThis;
            case 221:
              handler = -1;
              r8 = r3;
              step = H.next(r2); if (step) { r8 = step.value; } else { r2 = r8 = void 0; };
              r9 = r2;
              if (r9 === r5) { block = 354; continue; }
              handler = 347;
              r7 = r8;
              r8 = r0.length;
              r8 = r8 - r4;
              r8 = r0[r8];
              r6 = r8;
              if (!r8) { block = 275; continue; }
              r8 = r7;
              r9 = r8[0];
              r8 = r6;
              r8 = r8[1];
              if (r9 <= r8) { block = 310; continue; }
            case 275:
              handler = 347;
              r9 = r0.push;
              r10 = r7;
              r11 = r10[0];
              r8 = [];
              r8[0] = r11;
              r10 = r10[1];
              r8[1] = r10;
              r8 = Reflect.apply(r9, r0, [r8]);
              block = 345; continue;
            case 310:
              handler = 347;
              r9 = r6;
              r12 = H.globalValue("Math");
              r11 = r12.max;
              r10 = r9[1];
              r8 = r7;
              r8 = r8[1];
              r8 = Reflect.apply(r11, r12, [r10, r8]);
              r9[r4] = r8;
            case 345:
              handler = 347;
              block = 221; continue;
            case 347:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 354:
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

  // F14395 · wrapHits
  function make14395(env) {
    return H.capture(function wrapHits(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = arg1;
      if (!(r2)) {
        return r2;
      }
      r3 = env;
      r4 = arg2;
      r5 = r3[0];
      r3 = r3[1];
      r3 = r3[0];
      r1 = void 0;
      r3 = Reflect.apply(r5, r1, [r3]);
      r3 = r3.splitHighlight;
      r5 = Reflect.apply(r3, r1, [r2, r4]);
      r3 = r5.length;
      r0 = 1;
      if (!(r3 === r0)) {
        r4 = r5.map;
        r3 = make25146(r1);
        r5 = Reflect.apply(r4, r5, [r3]);
        r4 = r5.join;
        r3 = "";
        r3 = Reflect.apply(r4, r5, [r3]);
        return r3;
      }
      return r2;
    }, env);
  }

  // F14396 · highlightLine
  function make14396(env) {
    return H.capture(function highlightLine(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r3 = arg1;
              r2 = arg2;
              r1 = void 0;
              r5 = void 0;
              r4 = void 0;
              r9 = void 0;
              r8 = void 0;
              r6 = r0[4];
              r10 = Reflect.apply(r6, r1, [r3]);
              r7 = r10.length;
              r6 = 0;
              if (r7 === r6) { block = 234; continue; }
              r5 = "";
              r4 = 0;
              r6 = r10;
              r7 = H.begin(r6);
            case 54:
              handler = -1;
              r10 = r6;
              step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
              r10 = r7;
              if (r10 === r1) { block = 208; continue; }
              handler = 201;
              r13 = r11;
              r10 = H.begin(r13);
              r11 = r13;
              step = H.next(r10); if (step) { r14 = step.value; } else { r10 = r14 = void 0; };
              r11 = r10;
              r11 = r11 === r1;
              r12 = void 0;
              if (r11) { block = 99; continue; }
              r12 = r14;
            case 99:
              handler = 201;
              r9 = r12;
              r12 = void 0;
              if (r11) { block = 132; continue; }
              step = H.next(r10); if (step) { r14 = step.value; } else { r10 = r14 = void 0; };
              r13 = r10;
              r13 = r13 === r1;
              r12 = void 0;
              r11 = r13;
              if (r13) { block = 132; continue; }
              r12 = r14;
              r11 = r13;
            case 132:
              handler = 201;
              r8 = r12;
              if (r11) { block = 141; continue; }
              H.close(r10, false);
            case 141:
              handler = 201;
              r12 = r5;
              r11 = r0[5];
              r13 = r3.slice;
              r10 = r4;
              r14 = r9;
              r10 = Reflect.apply(r13, r3, [r10, r14]);
              r13 = Reflect.apply(r11, r1, [r10, r2]);
              r11 = r3.slice;
              r10 = r8;
              r11 = Reflect.apply(r11, r3, [r14, r10]);
              r11 = r13 + r11;
              r5 = r12 + r11;
              r4 = r10;
              block = 54; continue;
            case 201:
              handler = -1;
              r6 = caught;
              H.close(r7, true);
              throw r6;
            case 208:
              handler = -1;
              r6 = r0[5];
              r7 = r3.slice;
              r4 = Reflect.apply(r7, r3, [r4]);
              r4 = Reflect.apply(r6, r1, [r4, r2]);
              r4 = r5 + r4;
              return r4;
            case 234:
              handler = -1;
              r0 = r0[5];
              r0 = Reflect.apply(r0, r1, [r3, r2]);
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

  // F14397 · highlightAssistantMarkdown
  function make14397(env) {
    return H.capture(function highlightAssistantMarkdown(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r10 = env;
              r3 = arg1;
              r6 = void 0;
              r9 = void 0;
              r8 = void 0;
              r7 = void 0;
              if (!r3) { block = 23; continue; }
              r5 = arg2;
              if (r5) { block = 25; continue; }
            case 23:
              handler = -1;
              return r3;
            case 25:
              handler = -1;
              r2 = [];
              r4 = null;
              r9 = null;
              r0 = r3.split;
              r1 = "\n";
              r11 = Reflect.apply(r0, r3, [r1]);
              r0 = r11;
              r3 = H.begin(r0);
            case 53:
              handler = -1;
              r11 = r0;
              step = H.next(r3); if (step) { r13 = step.value; } else { r3 = r13 = void 0; };
              r11 = r3;
              if (r11 === r6) { block = 226; continue; }
              handler = 219;
              r8 = r13;
              r12 = r10[2];
              r11 = r12.exec;
              r7 = Reflect.apply(r11, r12, [r13]);
              r11 = r9;
              if (!(r11 === r4)) { block = 147; continue; }
              r11 = r7;
              if (r11) { block = 125; continue; }
              r12 = r2.push;
              r13 = r10[6];
              r11 = r8;
              r11 = Reflect.apply(r13, r6, [r11, r5]);
              r11 = Reflect.apply(r12, r2, [r11]);
              block = 53; continue;
            case 125:
              handler = 219;
              r11 = r7;
              r9 = r11[1];
              r12 = r2.push;
              r11 = r8;
              r11 = Reflect.apply(r12, r2, [r11]);
              block = 53; continue;
            case 147:
              handler = 219;
              r11 = r7;
              if (!r11) { block = 201; continue; }
              r11 = r7;
              r11 = r11[1];
              r12 = r11[0];
              r11 = r9;
              r11 = r11[0];
              if (!(r12 === r11)) { block = 201; continue; }
              r11 = r7;
              r11 = r11[1];
              r12 = r11.length;
              r11 = r9;
              r11 = r11.length;
              if (!(r12 >= r11)) { block = 201; continue; }
              r9 = null;
            case 201:
              handler = 219;
              r12 = r2.push;
              r11 = r8;
              r11 = Reflect.apply(r12, r2, [r11]);
              block = 53; continue;
            case 219:
              handler = -1;
              r0 = caught;
              H.close(r3, true);
              throw r0;
            case 226:
              handler = -1;
              r0 = r2.join;
              r0 = Reflect.apply(r0, r2, [r1]);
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

  // F25145
  function make25145(env) {
    return H.capture(function fn25145(arg1, arg2) {
      const value = arg1[0];
      const value2 = arg2[0];
      return value - value2;
    }, env);
  }

  // F25146
  function make25146(env) {
    return H.capture(function fn25146(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = arg1;
      r0 = r1.hit;
      r3 = r1.text;
      if (!(r0)) {
        r0 = r3;
      } else {
        r1 = globalThis;
        r1 = H.globalValue("HermesInternal");
        r2 = r1.concat;
        r1 = "==";
        r0 = Reflect.apply(r2, r1, [r3, r1]);
      }
      return r0;
    }, env);
  }

  return make2035(void 0);
};
