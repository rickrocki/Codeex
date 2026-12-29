// Metro 2126 · foldModelKey
module.exports = function(H) {
  // F2127
  function make2127(env) {
    return H.capture(function module2126(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const fn_foldModelKey = make14969(void 0);
      scope[2] = fn_foldModelKey;
      const fn_specOf = make14971(scope);
      scope[3] = fn_specOf;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.GEMINI_REASONING_LEVELS = void 0;
      exports.MODEL_META_LEVELS = void 0;
      exports.applyInputOf = make14976(scope);
      exports.draftOf = make14974(scope);
      exports.draftProblem = make14977(void 0);
      exports.fillMissing = make14975(void 0);
      exports.foldModelKey = fn_foldModelKey;
      exports.lookupSpec = make14972(scope);
      exports.modelReasoningLevels = make14968(scope);
      exports.searchSpecs = make14973(scope);
      exports.specOf = fn_specOf;
      exports.withoutTrailingBrackets = make14970(void 0);
      const value2 = ["off", "minimal", "low", "medium", "high", "xhigh", "max"];
      exports.MODEL_META_LEVELS = value2;
      scope[0] = value2;
      const value3 = ["minimal", "low", "medium", "high"];
      exports.GEMINI_REASONING_LEVELS = value3;
      scope[1] = value3;
      return void 0;
    }, env);
  }

  // F14968 · modelReasoningLevels
  function make14968(env) {
    return H.capture(function modelReasoningLevels(arg1) {
      var r0, r1, r2;
      r1 = env;
      r2 = "google-generative-ai";
      r0 = arg1;
      if (!(r0 === r2)) {
        r0 = r1[0];
      } else {
        r0 = r1[1];
      }
      return r0;
    }, env);
  }

  // F14969 · foldModelKey
  function make14969(env) {
    return H.capture(function foldModelKey(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg1;
      if (!(!(typeof r2 === "string"))) {
        r1 = r2.trim;
        r2 = Reflect.apply(r1, r2, []);
        r1 = r2.toLowerCase;
        r3 = Reflect.apply(r1, r2, []);
        r2 = r3.lastIndexOf;
        r1 = "/";
        r1 = Reflect.apply(r2, r3, [r1]);
        r0 = 0;
        r4 = r3;
        if (!(r1 < r0)) {
          r2 = r3.slice;
          r0 = 1;
          r1 = r1 + r0;
          r4 = Reflect.apply(r2, r3, [r1]);
        }
        r3 = r4.replace;
        r2 = "";
        r1 = new RegExp(H.text[35], "gu");
        r1 = Reflect.apply(r3, r4, [r1, r2]);
        return r1;
      }
      r1 = "";
      return r1;
    }, env);
  }

  // F14970 · withoutTrailingBrackets
  function make14970(env) {
    return H.capture(function withoutTrailingBrackets(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = arg1;
            if (!(typeof r1 === "string")) { block = 89; continue; }
            r0 = r1.trim;
            r0 = Reflect.apply(r0, r1, []);
            r4 = new RegExp("\\s*(?:\\([^()]*\\)|（[^（）]*）|\\[[^[\\]]*\\]|【[^【】]*】)\\s*$", "");
            r1 = r4.test;
            r1 = Reflect.apply(r1, r4, [r0]);
            r3 = "";
            r2 = r0;
            r0 = r2;
            if (!r1) { block = 87; continue; }
          case 57:
            r1 = r2.replace;
            r5 = Reflect.apply(r1, r2, [r4, r3]);
            r1 = r4.test;
            r1 = Reflect.apply(r1, r4, [r5]);
            r2 = r5;
            r0 = r2;
            if (r1) { block = 57; continue; }
          case 87:
            return r0;
          case 89:
            r0 = "";
            return r0;
        }
      }
    }, env);
  }

  // F14971 · specOf
  function make14971(env) {
    return H.capture(function specOf(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = H.scope(null);
            r5 = arg2;
            r4[0] = r5;
            r3 = {key: null};
            r6 = arg1;
            r3.key = r6;
            r6 = r5.n;
            if (!(typeof r6 === "string")) { block = 66; continue; }
            r7 = r5.n;
            r6 = "";
            if (r7 === r6) { block = 66; continue; }
            r6 = r5.n;
            r3.name = r6;
          case 66:
            r6 = r5.c;
            if (!(typeof r6 === "number")) { block = 101; continue; }
            r6 = r5.c;
            r0 = 0;
            if (!(r6 > r0)) { block = 101; continue; }
            r6 = r5.c;
            r3.contextWindow = r6;
          case 101:
            r6 = r5.m;
            if (!(typeof r6 === "number")) { block = 139; continue; }
            r6 = r5.m;
            r0 = 0;
            if (!(r6 > r0)) { block = 139; continue; }
            r6 = r5.m;
            r3.maxTokens = r6;
          case 139:
            r6 = r5.i;
            r0 = 1;
            if (r6 === r0) { block = 164; continue; }
            r6 = r5.i;
            r1 = 0;
            if (!(r6 === r1)) { block = 180; continue; }
          case 164:
            r6 = r5.i;
            r2 = r6 === r0;
            r3.vision = r2;
          case 180:
            r6 = globalThis;
            r7 = H.globalValue("Array");
            r6 = r7.isArray;
            r5 = r5.r;
            r5 = Reflect.apply(r6, r7, [r5]);
            if (!r5) { block = 235; continue; }
            r5 = env;
            r6 = r5[0];
            r5 = r6.filter;
            r4 = make25611(r4);
            r4 = Reflect.apply(r5, r6, [r4]);
            r3.reasoning = r4;
          case 235:
            return r3;
        }
      }
    }, env);
  }

  // F14972 · lookupSpec
  function make14972(env) {
    return H.capture(function lookupSpec(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            if (r3) { block = 10; continue; }
            r2 = void 0;
            return r2;
          case 10:
            r9 = arg2;
            r8 = "";
            r7 = r8;
            if (!(typeof r9 === "string")) { block = 112; continue; }
            r4 = r9.trim;
            r5 = Reflect.apply(r4, r9, []);
            r4 = r5.toLowerCase;
            r10 = Reflect.apply(r4, r5, []);
            r5 = r10.lastIndexOf;
            r4 = "/";
            r4 = Reflect.apply(r5, r10, [r4]);
            r0 = 0;
            r6 = r10;
            if (r4 < r0) { block = 87; continue; }
            r5 = r10.slice;
            r0 = 1;
            r4 = r4 + r0;
            r6 = Reflect.apply(r5, r10, [r4]);
          case 87:
            r5 = r6.replace;
            r4 = new RegExp(H.text[35], "gu");
            r7 = Reflect.apply(r5, r6, [r4, r8]);
          case 112:
            r5 = env;
            if (r7 === r8) { block = 129; continue; }
            r4 = r3[r7];
            if (r4) { block = 566; continue; }
          case 129:
            r6 = r8;
            if (!(typeof r9 === "string")) { block = 215; continue; }
            r4 = r9.trim;
            r4 = Reflect.apply(r4, r9, []);
            r11 = new RegExp("\\s*(?:\\([^()]*\\)|（[^（）]*）|\\[[^[\\]]*\\]|【[^【】]*】)\\s*$", "");
            r9 = r11.test;
            r9 = Reflect.apply(r9, r11, [r4]);
            r10 = r4;
            r4 = r10;
            if (!r9) { block = 212; continue; }
          case 182:
            r9 = r10.replace;
            r12 = Reflect.apply(r9, r10, [r11, r8]);
            r9 = r11.test;
            r9 = Reflect.apply(r9, r11, [r12]);
            r10 = r12;
            r4 = r10;
            if (r9) { block = 182; continue; }
          case 212:
            r6 = r4;
          case 215:
            r10 = r8;
            if (!(typeof r6 === "string")) { block = 310; continue; }
            r4 = r6.trim;
            r6 = Reflect.apply(r4, r6, []);
            r4 = r6.toLowerCase;
            r11 = Reflect.apply(r4, r6, []);
            r6 = r11.lastIndexOf;
            r4 = "/";
            r4 = Reflect.apply(r6, r11, [r4]);
            r0 = 0;
            r9 = r11;
            if (r4 < r0) { block = 285; continue; }
            r6 = r11.slice;
            r0 = 1;
            r4 = r4 + r0;
            r9 = Reflect.apply(r6, r11, [r4]);
          case 285:
            r6 = r9.replace;
            r4 = new RegExp(H.text[35], "gu");
            r10 = Reflect.apply(r6, r9, [r4, r8]);
          case 310:
            if (r10 === r8) { block = 562; continue; }
            if (r10 === r7) { block = 562; continue; }
            r4 = r3[r10];
            if (!r4) { block = 562; continue; }
            r9 = r3[r10];
            r6 = H.scope(null);
            r6[0] = r9;
            r4 = {key: null};
            r4.key = r10;
            r10 = r9.n;
            if (!(typeof r10 === "string")) { block = 394; continue; }
            r10 = r9.n;
            if (r10 === r8) { block = 394; continue; }
            r10 = r9.n;
            r4.name = r10;
          case 394:
            r10 = r9.c;
            if (!(typeof r10 === "number")) { block = 429; continue; }
            r10 = r9.c;
            r0 = 0;
            if (!(r10 > r0)) { block = 429; continue; }
            r10 = r9.c;
            r4.contextWindow = r10;
          case 429:
            r10 = r9.m;
            if (!(typeof r10 === "number")) { block = 467; continue; }
            r10 = r9.m;
            r0 = 0;
            if (!(r10 > r0)) { block = 467; continue; }
            r10 = r9.m;
            r4.maxTokens = r10;
          case 467:
            r10 = r9.i;
            r0 = 1;
            if (r10 === r0) { block = 492; continue; }
            r10 = r9.i;
            r1 = 0;
            if (!(r10 === r1)) { block = 508; continue; }
          case 492:
            r10 = r9.i;
            r2 = r10 === r0;
            r4.vision = r2;
          case 508:
            r10 = globalThis;
            r11 = H.globalValue("Array");
            r10 = r11.isArray;
            r9 = r9.r;
            r9 = Reflect.apply(r10, r11, [r9]);
            if (!r9) { block = 560; continue; }
            r10 = r5[0];
            r9 = r10.filter;
            r6 = make25611(r6);
            r6 = Reflect.apply(r9, r10, [r6]);
            r4.reasoning = r6;
          case 560:
            return r4;
          case 562:
            r2 = void 0;
            return r2;
          case 566:
            r6 = r3[r7];
            r4 = H.scope(null);
            r4[0] = r6;
            r3 = {key: null};
            r3.key = r7;
            r7 = r6.n;
            if (!(typeof r7 === "string")) { block = 626; continue; }
            r7 = r6.n;
            if (r7 === r8) { block = 626; continue; }
            r7 = r6.n;
            r3.name = r7;
          case 626:
            r7 = r6.c;
            if (!(typeof r7 === "number")) { block = 661; continue; }
            r7 = r6.c;
            r0 = 0;
            if (!(r7 > r0)) { block = 661; continue; }
            r7 = r6.c;
            r3.contextWindow = r7;
          case 661:
            r7 = r6.m;
            if (!(typeof r7 === "number")) { block = 699; continue; }
            r7 = r6.m;
            r0 = 0;
            if (!(r7 > r0)) { block = 699; continue; }
            r7 = r6.m;
            r3.maxTokens = r7;
          case 699:
            r7 = r6.i;
            r0 = 1;
            if (r7 === r0) { block = 724; continue; }
            r7 = r6.i;
            r1 = 0;
            if (!(r7 === r1)) { block = 740; continue; }
          case 724:
            r7 = r6.i;
            r2 = r7 === r0;
            r3.vision = r2;
          case 740:
            r7 = globalThis;
            r8 = H.globalValue("Array");
            r7 = r8.isArray;
            r6 = r6.r;
            r6 = Reflect.apply(r7, r8, [r6]);
            if (!r6) { block = 792; continue; }
            r6 = r5[0];
            r5 = r6.filter;
            r4 = make25611(r4);
            r4 = Reflect.apply(r5, r6, [r4]);
            r3.reasoning = r4;
          case 792:
            return r3;
        }
      }
    }, env);
  }

  // F14973 · searchSpecs
  function make14973(env) {
    return H.capture(function searchSpecs(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = arguments[2];
              r0 = void 0;
              if (!(r6 === r0)) { block = 12; continue; }
              r6 = 12;
            case 12:
              handler = -1;
              r12 = env;
              r5 = arg1;
              r2 = arg2;
              r11 = void 0;
              r10 = void 0;
              r9 = void 0;
              r1 = r12[2];
              r8 = Reflect.apply(r1, r0, [r2]);
              if (!r5) { block = 452; continue; }
              r1 = "";
              if (r8 === r1) { block = 452; continue; }
              r1 = globalThis;
              r3 = H.globalValue("Number");
              r2 = r3.isFinite;
              r2 = Reflect.apply(r2, r3, [r6]);
              r3 = 12;
              r4 = r3;
              if (!r2) { block = 109; continue; }
              r2 = 0;
              r2 = r6 > r2;
              r4 = r3;
              if (!r2) { block = 109; continue; }
              r3 = H.globalValue("Math");
              r2 = r3.trunc;
              r4 = Reflect.apply(r2, r3, [r6]);
            case 109:
              handler = -1;
              r3 = [];
              r2 = H.globalValue("Object");
              r1 = r2.entries;
              r1 = Reflect.apply(r1, r2, [r5]);
              r7 = r1;
              r5 = H.begin(r7);
              r6 = 1;
              r1 = 2;
              r2 = 0;
            case 143:
              handler = -1;
              r13 = r7;
              step = H.next(r5); if (step) { r14 = step.value; } else { r5 = r14 = void 0; };
              r13 = r5;
              if (r13 === r0) { block = 409; continue; }
              handler = 402;
              r16 = r14;
              r13 = H.begin(r16);
              r14 = r16;
              step = H.next(r13); if (step) { r17 = step.value; } else { r13 = r17 = void 0; };
              r14 = r13;
              r14 = r14 === r0;
              r15 = void 0;
              if (r14) { block = 188; continue; }
              r15 = r17;
            case 188:
              handler = 402;
              r11 = r15;
              r15 = void 0;
              if (r14) { block = 221; continue; }
              step = H.next(r13); if (step) { r17 = step.value; } else { r13 = r17 = void 0; };
              r16 = r13;
              r16 = r16 === r0;
              r15 = void 0;
              r14 = r16;
              if (r16) { block = 221; continue; }
              r15 = r17;
              r14 = r16;
            case 221:
              handler = 402;
              r10 = r15;
              if (r14) { block = 230; continue; }
              H.close(r13, false);
            case 230:
              handler = 402;
              r14 = r12[2];
              r13 = r10;
              r13 = r13.n;
              r9 = Reflect.apply(r14, r0, [r13]);
              r14 = r11;
              r13 = r14.includes;
              r13 = Reflect.apply(r13, r14, [r8]);
              if (r13) { block = 285; continue; }
              r14 = r9;
              r13 = r14.includes;
              r13 = Reflect.apply(r13, r14, [r8]);
              if (r13) { block = 285; continue; }
              block = 143; continue;
            case 285:
              handler = 402;
              r13 = r11;
              r15 = 0;
              if (r13 === r8) { block = 344; continue; }
              r13 = r9;
              r15 = 0;
              if (r13 === r8) { block = 344; continue; }
              r14 = r11;
              r13 = r14.startsWith;
              r13 = Reflect.apply(r13, r14, [r8]);
              if (r13) { block = 338; continue; }
              r14 = r9;
              r13 = r14.startsWith;
              r14 = Reflect.apply(r13, r14, [r8]);
              r13 = r1;
              if (!r14) { block = 341; continue; }
            case 338:
              handler = 402;
              r13 = r6;
            case 341:
              handler = 402;
              r15 = r13;
            case 344:
              handler = 402;
              r14 = r3.push;
              r13 = {rank: null, length: null, spec: null};
              r13.rank = r15;
              r17 = r11;
              r15 = r17.length;
              r13.length = r15;
              r16 = r12[3];
              r15 = r10;
              r15 = Reflect.apply(r16, r0, [r17, r15]);
              r13.spec = r15;
              r13 = Reflect.apply(r14, r3, [r13]);
              block = 143; continue;
            case 402:
              handler = -1;
              r1 = caught;
              H.close(r5, true);
              throw r1;
            case 409:
              handler = -1;
              r5 = r3.sort;
              r1 = make25612(r0);
              r1 = Reflect.apply(r5, r3, [r1]);
              r1 = r3.slice;
              r2 = Reflect.apply(r1, r3, [r2, r4]);
              r1 = r2.map;
              r0 = make25613(r0);
              r0 = Reflect.apply(r1, r2, [r0]);
              return r0;
            case 452:
              handler = -1;
              r0 = [];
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

  // F14974 · draftOf
  function make14974(env) {
    return H.capture(function draftOf(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = arg2;
            r1 = null;
            r2 = r7 == r1;
            r0 = void 0;
            r9 = void 0;
            if (r2) { block = 22; continue; }
            r9 = r7.reasoning;
          case 22:
            r6 = arg1;
            if (!(r9 == r1)) { block = 47; continue; }
            r2 = r6 == r1;
            r3 = void 0;
            if (r2) { block = 44; continue; }
            r3 = r6.reasoning;
          case 44:
            r9 = r3;
          case 47:
            r3 = H.scope(null);
            r3[0] = r9;
            r4 = globalThis;
            r10 = H.globalValue("String");
            r2 = r7 == r1;
            r8 = void 0;
            if (r2) { block = 80; continue; }
            r8 = r7.contextWindow;
          case 80:
            if (!(r8 == r1)) { block = 102; continue; }
            r2 = r6 == r1;
            r5 = void 0;
            if (r2) { block = 99; continue; }
            r5 = r6.contextWindow;
          case 99:
            r8 = r5;
          case 102:
            if (!(r8 == r1)) { block = 110; continue; }
            r8 = "";
          case 110:
            r5 = {contextWindow: null, maxTokens: null, vision: null, reasoning: null};
            r8 = Reflect.apply(r10, r0, [r8]);
            r5.contextWindow = r8;
            r10 = H.globalValue("String");
            r2 = r7 == r1;
            r8 = void 0;
            if (r2) { block = 150; continue; }
            r8 = r7.maxTokens;
          case 150:
            if (!(r8 == r1)) { block = 172; continue; }
            r2 = r6 == r1;
            r11 = void 0;
            if (r2) { block = 169; continue; }
            r11 = r6.maxTokens;
          case 169:
            r8 = r11;
          case 172:
            if (!(r8 == r1)) { block = 180; continue; }
            r8 = "";
          case 180:
            r8 = Reflect.apply(r10, r0, [r8]);
            r5.maxTokens = r8;
            r2 = r7 == r1;
            r8 = void 0;
            if (r2) { block = 204; continue; }
            r8 = r7.vision;
          case 204:
            if (!(r8 == r1)) { block = 226; continue; }
            r1 = r6 == r1;
            r10 = void 0;
            if (r1) { block = 223; continue; }
            r10 = r6.vision;
          case 223:
            r8 = r10;
          case 226:
            r5.vision = r8;
            r8 = void 0;
            if (r9 === r8) { block = 258; continue; }
            r9 = env;
            r10 = r9[0];
            r9 = r10.filter;
            r3 = make25614(r3);
            r8 = Reflect.apply(r9, r10, [r3]);
          case 258:
            r3 = {draft: null, source: null};
            r5.reasoning = r8;
            r3.draft = r5;
            if (!r7) { block = 313; continue; }
            r5 = H.globalValue("Object");
            r4 = r5.keys;
            r7 = Reflect.apply(r4, r5, [r7]);
            r5 = r7.some;
            r4 = make25615(r0);
            r5 = Reflect.apply(r5, r7, [r4]);
            r4 = "override";
            if (r5) { block = 327; continue; }
          case 313:
            r5 = "none";
            if (!r6) { block = 324; continue; }
            r5 = "public";
          case 324:
            r4 = r5;
          case 327:
            r3.source = r4;
            return r3;
        }
      }
    }, env);
  }

  // F14975 · fillMissing
  function make14975(env) {
    return H.capture(function fillMissing(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = arg1;
      r3 = arg2;
      r4 = r2.contextWindow;
      r1 = r4.trim;
      r1 = Reflect.apply(r1, r4, []);
      if (!(r1)) {
        r1 = globalThis;
        r4 = H.globalValue("String");
        r1 = r3.contextWindow;
        r0 = null;
        if (!(!(r1 == r0))) {
          r1 = "";
        }
        r0 = void 0;
        r4 = Reflect.apply(r4, r0, [r1]);
      } else {
        r4 = r2.contextWindow;
      }
      r1 = {contextWindow: null, maxTokens: null, vision: null, reasoning: null};
      r1.contextWindow = r4;
      r5 = r2.maxTokens;
      r4 = r5.trim;
      r4 = Reflect.apply(r4, r5, []);
      if (!(r4)) {
        r4 = globalThis;
        r5 = H.globalValue("String");
        r4 = r3.maxTokens;
        r0 = null;
        if (!(!(r4 == r0))) {
          r4 = "";
        }
        r0 = void 0;
        r4 = Reflect.apply(r5, r0, [r4]);
      } else {
        r4 = r2.maxTokens;
      }
      r1.maxTokens = r4;
      r4 = r2.vision;
      r0 = null;
      if (!(!(r4 == r0))) {
        r4 = r3.vision;
      }
      r1.vision = r4;
      r2 = r2.reasoning;
      if (!(!(r2 == r0))) {
        r2 = r3.reasoning;
      }
      r1.reasoning = r2;
      return r1;
    }, env);
  }

  // F14976 · applyInputOf
  function make14976(env) {
    return H.capture(function applyInputOf(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = H.scope(null);
            r4 = arg1;
            r5[0] = r4;
            r7 = arg2;
            r8 = globalThis;
            r6 = H.globalValue("Number");
            r9 = r4.contextWindow;
            r3 = r9.trim;
            r3 = Reflect.apply(r3, r9, []);
            r2 = void 0;
            r9 = Reflect.apply(r6, r2, [r3]);
            r6 = H.globalValue("Number");
            r10 = r4.maxTokens;
            r3 = r10.trim;
            r3 = Reflect.apply(r3, r10, []);
            r6 = Reflect.apply(r6, r2, [r3]);
            r3 = {};
            r11 = H.globalValue("Number");
            r10 = r11.isInteger;
            r10 = Reflect.apply(r10, r11, [r9]);
            if (!r10) { block = 127; continue; }
            r0 = 0;
            if (!(r9 > r0)) { block = 127; continue; }
            r1 = null;
            r1 = r7 == r1;
            r10 = void 0;
            if (r1) { block = 117; continue; }
            r10 = r7.contextWindow;
          case 117:
            if (r9 === r10) { block = 127; continue; }
            r3.contextWindow = r9;
          case 127:
            r9 = H.globalValue("Number");
            r8 = r9.isInteger;
            r8 = Reflect.apply(r8, r9, [r6]);
            if (!r8) { block = 180; continue; }
            r0 = 0;
            if (!(r6 > r0)) { block = 180; continue; }
            r1 = null;
            r1 = r7 == r1;
            r8 = void 0;
            if (r1) { block = 170; continue; }
            r8 = r7.maxTokens;
          case 170:
            if (r6 === r8) { block = 180; continue; }
            r3.maxTokens = r6;
          case 180:
            r6 = r4.vision;
            if (r6 === r2) { block = 229; continue; }
            r8 = r4.vision;
            r1 = null;
            r1 = r7 == r1;
            r6 = void 0;
            if (r1) { block = 213; continue; }
            r6 = r7.vision;
          case 213:
            if (r8 === r6) { block = 229; continue; }
            r6 = r4.vision;
            r3.vision = r6;
          case 229:
            r4 = r4.reasoning;
            if (r4 === r2) { block = 357; continue; }
            r4 = env;
            r8 = r4[0];
            r6 = r8.filter;
            r4 = make25616(r5);
            r9 = Reflect.apply(r6, r8, [r4]);
            r6 = r9.length;
            r0 = 1;
            r4 = r9;
            if (!(r6 === r0)) { block = 295; continue; }
            r8 = r9[0];
            r6 = "off";
            r4 = r9;
            if (!(r8 === r6)) { block = 295; continue; }
            r4 = [];
          case 295:
            r1 = null;
            r1 = r7 == r1;
            r6 = void 0;
            if (r1) { block = 312; continue; }
            r6 = r7.reasoning;
          case 312:
            r5[1] = r6;
            if (!r6) { block = 351; continue; }
            r7 = r4.length;
            r6 = r6.length;
            if (!(r7 === r6)) { block = 351; continue; }
            r6 = r4.some;
            r5 = make25617(r5);
            r5 = Reflect.apply(r6, r4, [r5]);
            if (!r5) { block = 357; continue; }
          case 351:
            r3.reasoning = r4;
          case 357:
            return r3;
        }
      }
    }, env);
  }

  // F14977 · draftProblem
  function make14977(env) {
    return H.capture(function draftProblem(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            r4 = r5.contextWindow;
            r3 = r4.trim;
            r3 = Reflect.apply(r3, r4, []);
            r1 = void 0;
            r7 = "";
            r4 = void 0;
            if (r3 === r7) { block = 58; continue; }
            r3 = globalThis;
            r6 = H.globalValue("Number");
            r8 = r5.contextWindow;
            r3 = r8.trim;
            r3 = Reflect.apply(r3, r8, []);
            r4 = Reflect.apply(r6, r1, [r3]);
          case 58:
            r6 = r5.maxTokens;
            r3 = r6.trim;
            r6 = Reflect.apply(r3, r6, []);
            r3 = void 0;
            if (r6 === r7) { block = 107; continue; }
            r6 = globalThis;
            r6 = H.globalValue("Number");
            r7 = r5.maxTokens;
            r5 = r7.trim;
            r5 = Reflect.apply(r5, r7, []);
            r3 = Reflect.apply(r6, r1, [r5]);
          case 107:
            r2 = r4 !== r1;
            if (!r2) { block = 152; continue; }
            r5 = globalThis;
            r6 = H.globalValue("Number");
            r5 = r6.isInteger;
            r5 = Reflect.apply(r5, r6, [r4]);
            if (!r5) { block = 223; continue; }
            r0 = 0;
            if (r4 <= r0) { block = 223; continue; }
            r0 = 10000000;
            if (r4 > r0) { block = 223; continue; }
          case 152:
            r1 = r3 !== r1;
            if (!r1) { block = 197; continue; }
            r5 = globalThis;
            r6 = H.globalValue("Number");
            r5 = r6.isInteger;
            r5 = Reflect.apply(r5, r6, [r3]);
            if (!r5) { block = 217; continue; }
            r0 = 0;
            if (r3 <= r0) { block = 217; continue; }
            r0 = 10000000;
            if (r3 > r0) { block = 217; continue; }
          case 197:
            if (!r2) { block = 207; continue; }
            if (!r1) { block = 207; continue; }
            if (r3 >= r4) { block = 211; continue; }
          case 207:
            r1 = null;
            return r1;
          case 211:
            r3 = "order";
            return r3;
          case 217:
            r3 = "output";
            return r3;
          case 223:
            r3 = "context";
            return r3;
        }
      }
    }, env);
  }

  // F25611
  function make25611(env) {
    return H.capture(function fn25611(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r1 = r1[0];
      r4 = r1.r;
      r0 = null;
      r0 = r4 == r0;
      r1 = void 0;
      if (!(r0)) {
        r3 = arg1;
        r2 = r4.includes;
        r1 = Reflect.apply(r2, r4, [r3]);
      }
      return r1;
    }, env);
  }

  // F25612
  function make25612(env) {
    return H.capture(function fn25612(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg1;
      r1 = arg2;
      r3 = r2.rank;
      r0 = r1.rank;
      r0 = r3 - r0;
      if (!(r0)) {
        r4 = r2.length;
        r3 = r1.length;
        r0 = r4 - r3;
      }
      if (!(r0)) {
        r2 = r2.spec;
        r3 = r2.key;
        r2 = r3.localeCompare;
        r1 = r1.spec;
        r1 = r1.key;
        r0 = Reflect.apply(r2, r3, [r1]);
      }
      return r0;
    }, env);
  }

  // F25613
  function make25613(env) {
    return H.capture(function fn25613(arg1) {
      return arg1.spec;
    }, env);
  }

  // F25614
  function make25614(env) {
    return H.capture(function fn25614(arg1) {
      const value = env[0];
      const get_includes = value.includes;
      return Reflect.apply(get_includes, value, [arg1]);
    }, env);
  }

  // F25615
  function make25615(env) {
    return H.capture(function fn25615(arg1) {
      return arg1 !== "protocol";
    }, env);
  }

  // F25616
  function make25616(env) {
    return H.capture(function fn25616(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r1 = r1[0];
      r4 = r1.reasoning;
      r0 = null;
      r0 = r4 == r0;
      r1 = void 0;
      if (!(r0)) {
        r3 = arg1;
        r2 = r4.includes;
        r1 = Reflect.apply(r2, r4, [r3]);
      }
      return r1;
    }, env);
  }

  // F25617
  function make25617(env) {
    return H.capture(function fn25617(arg1) {
      const value = env[1];
      const get_includes = value.includes;
      const value2 = Reflect.apply(get_includes, value, [arg1]);
      return !value2;
    }, env);
  }

  return make2127(void 0);
};
