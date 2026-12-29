// Metro 1747 · forkChildTitle
module.exports = function(H) {
  // F1748
  function make1748(env) {
    return H.capture(function module1747(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.PROVISIONAL_SESSION_TITLE_MAX = void 0;
      exports.forkChildTitle = make12012(void 0);
      exports.headerTitleOf = make12014(void 0);
      exports.increasedForkTitle = make12011(void 0);
      exports.provisionalTitleFrom = make12013(scope);
      exports.PROVISIONAL_SESSION_TITLE_MAX = 60;
      scope[0] = 60;
      return void 0;
    }, env);
  }

  // F12011 · increasedForkTitle
  function make12011(env) {
    return H.capture(function increasedForkTitle(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = arg1;
            r4 = new RegExp("^(.*?)\\((\\d+)\\)$", "u");
            r3 = r4.exec;
            r4 = Reflect.apply(r3, r4, [r8]);
            if (!r4) { block = 51; continue; }
            r3 = r4[1];
            r2 = void 0;
            if (r3 === r2) { block = 51; continue; }
            r3 = r4[2];
            if (!(r3 === r2)) { block = 191; continue; }
          case 51:
            r5 = new RegExp("^(.*?)（(\\d+)）$", "u");
            r3 = r5.exec;
            r5 = Reflect.apply(r3, r5, [r8]);
            if (!r5) { block = 96; continue; }
            r3 = r5[1];
            r1 = void 0;
            if (r3 === r1) { block = 96; continue; }
            r3 = r5[2];
            if (!(r3 === r1)) { block = 127; continue; }
          case 96:
            r3 = globalThis;
            r3 = H.globalValue("HermesInternal");
            r7 = r3.concat;
            r6 = " (1)";
            r3 = "";
            r3 = Reflect.apply(r7, r3, [r8, r6]);
            return r3;
          case 127:
            r9 = r5[1];
            r3 = globalThis;
            r6 = H.globalValue("Number");
            r5 = r5[2];
            r5 = Reflect.apply(r6, r1, [r5]);
            r0 = 1;
            r11 = r5 + r0;
            r3 = H.globalValue("HermesInternal");
            r7 = r3.concat;
            r10 = "）";
            r12 = "（";
            r14 = "";
            r13 = r9;
            r3 = Reflect.apply(r7, r14, [r13, r12, r11, r10]);
            return r3;
          case 191:
            r8 = r4[1];
            r3 = globalThis;
            r5 = H.globalValue("Number");
            r4 = r4[2];
            r4 = Reflect.apply(r5, r2, [r4]);
            r0 = 1;
            r11 = r4 + r0;
            r3 = H.globalValue("HermesInternal");
            r6 = r3.concat;
            r10 = ")";
            r12 = "(";
            r14 = "";
            r13 = r8;
            r3 = Reflect.apply(r6, r14, [r13, r12, r11, r10]);
            return r3;
        }
      }
    }, env);
  }

  // F12012 · forkChildTitle
  function make12012(env) {
    return H.capture(function forkChildTitle(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            r1 = null;
            if (!(r4 == r1)) { block = 13; continue; }
            r4 = "";
          case 13:
            r3 = r4.trim;
            r7 = Reflect.apply(r3, r4, []);
            r9 = "";
            if (r7 === r9) { block = 277; continue; }
            r4 = new RegExp("^(.*?)\\((\\d+)\\)$", "u");
            r3 = r4.exec;
            r5 = Reflect.apply(r3, r4, [r7]);
            if (!r5) { block = 81; continue; }
            r3 = r5[1];
            r1 = void 0;
            if (r3 === r1) { block = 81; continue; }
            r3 = r5[2];
            if (!(r3 === r1)) { block = 216; continue; }
          case 81:
            r4 = new RegExp("^(.*?)（(\\d+)）$", "u");
            r3 = r4.exec;
            r6 = Reflect.apply(r3, r4, [r7]);
            if (!r6) { block = 126; continue; }
            r3 = r6[1];
            r2 = void 0;
            if (r3 === r2) { block = 126; continue; }
            r3 = r6[2];
            if (!(r3 === r2)) { block = 153; continue; }
          case 126:
            r3 = globalThis;
            r3 = H.globalValue("HermesInternal");
            r4 = r3.concat;
            r3 = " (1)";
            r3 = Reflect.apply(r4, r9, [r7, r3]);
            block = 275; continue;
          case 153:
            r10 = r6[1];
            r4 = globalThis;
            r7 = H.globalValue("Number");
            r6 = r6[2];
            r6 = Reflect.apply(r7, r2, [r6]);
            r0 = 1;
            r12 = r6 + r0;
            r4 = H.globalValue("HermesInternal");
            r7 = r4.concat;
            r11 = "）";
            r13 = "（";
            r15 = r9;
            r14 = r10;
            r3 = Reflect.apply(r7, r15, [r14, r13, r12, r11]);
            block = 275; continue;
          case 216:
            r8 = r5[1];
            r4 = globalThis;
            r6 = H.globalValue("Number");
            r5 = r5[2];
            r5 = Reflect.apply(r6, r1, [r5]);
            r0 = 1;
            r12 = r5 + r0;
            r4 = H.globalValue("HermesInternal");
            r6 = r4.concat;
            r11 = ")";
            r13 = "(";
            r15 = r9;
            r14 = r8;
            r3 = Reflect.apply(r6, r15, [r14, r13, r12, r11]);
          case 275:
            return r3;
          case 277:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F12013 · provisionalTitleFrom
  function make12013(env) {
    return H.capture(function provisionalTitleFrom(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = arg1;
      r1 = null;
      if (!(!(r4 == r1))) {
        r4 = "";
      }
      r3 = r4.split;
      r2 = new RegExp("\\r?\\n", "u");
      r4 = Reflect.apply(r3, r4, [r2]);
      r3 = r4.map;
      r1 = void 0;
      r2 = make23505(r1);
      r4 = Reflect.apply(r3, r4, [r2]);
      r3 = r4.find;
      r2 = make23506(r1);
      r2 = Reflect.apply(r3, r4, [r2]);
      if (!(r2)) {
        r3 = "";
        return r3;
      }
      r6 = env;
      r3 = globalThis;
      r5 = H.globalValue("Array");
      r4 = r5.from;
      r5 = Reflect.apply(r4, r5, [r2]);
      r4 = r5.length;
      r1 = r6[0];
      if (!(r4 <= r1)) {
        r4 = r5.slice;
        r0 = 0;
        r5 = Reflect.apply(r4, r5, [r0, r1]);
        r4 = r5.join;
        r6 = "";
        r5 = Reflect.apply(r4, r5, [r6]);
        r3 = H.globalValue("HermesInternal");
        r4 = r3.concat;
        r3 = "…";
        r3 = Reflect.apply(r4, r6, [r5, r3]);
        return r3;
      }
      return r2;
    }, env);
  }

  // F12014 · headerTitleOf
  function make12014(env) {
    return H.capture(function headerTitleOf(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r2 = arg1;
      r0 = null;
      if (!(!(r2 == r0))) {
        r2 = "";
      }
      r1 = r2.trim;
      r1 = Reflect.apply(r1, r2, []);
      if (!(r1)) {
        r1 = arg2;
      }
      return r1;
    }, env);
  }

  // F23505
  function make23505(env) {
    return H.capture(function fn23505(arg1) {
      const get_replace = arg1.replace;
      const value = new RegExp("\\s+", "gu");
      const value2 = Reflect.apply(get_replace, arg1, [value, " "]);
      const get_trim = value2.trim;
      return Reflect.apply(get_trim, value2, []);
    }, env);
  }

  // F23506
  function make23506(env) {
    return H.capture(function fn23506(arg1) {
      return arg1 !== "";
    }, env);
  }

  return make1748(void 0);
};
