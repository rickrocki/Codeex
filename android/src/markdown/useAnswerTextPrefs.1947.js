// Metro 1947 · useAnswerTextPrefs
module.exports = function(H) {
  // F1948
  function make1948(env) {
    return H.capture(function module1947(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[9] = make13678(void 0);
      scope[10] = make13679(void 0);
      scope[11] = make13680(void 0);
      const fn_AnswerTextStyleProvider = make13684(scope);
      scope[12] = fn_AnswerTextStyleProvider;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ANSWER_TEXT_STORAGE_KEY = void 0;
      exports.AnswerTextPrefsProvider = make13677(scope);
      exports.AnswerTextPreviewScope = make13686(scope);
      exports.AnswerTextScopeProvider = make13682(scope);
      exports.AnswerTextStyleProvider = fn_AnswerTextStyleProvider;
      exports.useAnswerTextPrefs = make13681(scope);
      exports.useAnswerTextScope = make13683(scope);
      exports.useAnswerTextStyle = make13685(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value7;
      const value8 = dependencies[4];
      metroRequire(value8);
      const value9 = dependencies[5];
      const imported5 = metroRequire(value9);
      scope[4] = imported5;
      exports.ANSWER_TEXT_STORAGE_KEY = "dsh.answer-text-style";
      scope[5] = "dsh.answer-text-style";
      const value10 = {prefs: null, loaded: false, setField: null, resetScope: null};
      const value11 = dependencies[6];
      const imported6 = metroRequire(value11);
      const get_DEFAULT_ANSWER_PREFS = imported6.DEFAULT_ANSWER_PREFS;
      value10.prefs = get_DEFAULT_ANSWER_PREFS;
      value10.setField = make13687(void 0);
      value10.resetScope = make13688(void 0);
      const get_createContext = value4.createContext;
      const value12 = get_createContext(value10);
      scope[6] = value12;
      const get_createContext2 = value4.createContext;
      const value13 = get_createContext2("global");
      scope[7] = value13;
      const get_createContext3 = value4.createContext;
      const value14 = get_createContext3(null);
      scope[8] = value14;
      return void 0;
    }, env);
  }

  // F13677 · AnswerTextPrefsProvider
  function make13677(env) {
    return H.capture(function AnswerTextPrefsProvider(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r9 = r5[0];
            r4 = r5[1];
            r6 = r4[7];
            r2 = void 0;
            r6 = Reflect.apply(r9, r2, [r6]);
            r6 = r6.c;
            r0 = 10;
            r6 = Reflect.apply(r6, r2, [r0]);
            r7 = arg1;
            r8 = r7.children;
            r11 = r5[2];
            r7 = r11.useState;
            r4 = r4[6];
            r4 = Reflect.apply(r9, r2, [r4]);
            r4 = r4.DEFAULT_ANSWER_PREFS;
            r9 = Reflect.apply(r7, r2, [r4]);
            r4 = r9;
            r7 = H.begin(r4);
            r9 = r4;
            step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
            r9 = r7;
            r1 = r9 === r2;
            r9 = void 0;
            if (r1) { block = 100; continue; }
            r9 = r10;
          case 100:
            r10 = void 0;
            if (r1) { block = 130; continue; }
            step = H.next(r7); if (step) { r4 = step.value; } else { r7 = r4 = void 0; };
            r12 = r7;
            r3 = r12 === r2;
            r10 = void 0;
            r1 = r3;
            if (r3) { block = 130; continue; }
            r10 = r4;
            r1 = r3;
          case 130:
            r4 = H.scope(env);
            r4[0] = r10;
            if (r1) { block = 143; continue; }
            H.close(r7, false);
          case 143:
            r7 = r11.useState;
            r1 = false;
            r10 = Reflect.apply(r7, r2, [r1]);
            r13 = r10;
            r7 = H.begin(r13);
            r10 = r13;
            step = H.next(r7); if (step) { r12 = step.value; } else { r7 = r12 = void 0; };
            r10 = r7;
            r1 = r10 === r2;
            r10 = void 0;
            if (r1) { block = 183; continue; }
            r10 = r12;
          case 183:
            r12 = void 0;
            if (r1) { block = 213; continue; }
            step = H.next(r7); if (step) { r13 = step.value; } else { r7 = r13 = void 0; };
            r14 = r7;
            r3 = r14 === r2;
            r12 = void 0;
            r1 = r3;
            if (r3) { block = 213; continue; }
            r12 = r13;
            r1 = r3;
          case 213:
            r4[1] = r12;
            if (r1) { block = 223; continue; }
            H.close(r7, false);
          case 223:
            r13 = r6[0];
            r7 = globalThis;
            r15 = H.globalValue("Symbol");
            r12 = r15.for;
            r14 = "react.memo_cache_sentinel";
            r12 = Reflect.apply(r12, r15, [r14]);
            if (r13 === r12) { block = 263; continue; }
            r13 = r6[0];
            r12 = r6[1];
            block = 291; continue;
          case 263:
            r15 = make24565(r4);
            r16 = [];
            r0 = 0;
            r6[r0] = r15;
            r0 = 1;
            r6[r0] = r16;
            r12 = r16;
            r13 = r15;
          case 291:
            r11 = r11.useEffect;
            r11 = Reflect.apply(r11, r2, [r13, r12]);
            r12 = r6[2];
            r13 = H.globalValue("Symbol");
            r11 = r13.for;
            r11 = Reflect.apply(r11, r13, [r14]);
            if (r12 === r11) { block = 332; continue; }
            r12 = r6[2];
            block = 347; continue;
          case 332:
            r11 = make24566(r4);
            r0 = 2;
            r6[r0] = r11;
            r12 = r11;
          case 347:
            r11 = r6[3];
            r13 = H.globalValue("Symbol");
            r7 = r13.for;
            r7 = Reflect.apply(r7, r13, [r14]);
            if (r11 === r7) { block = 377; continue; }
            r11 = r6[3];
            block = 392; continue;
          case 377:
            r4 = make24567(r4);
            r0 = 3;
            r6[r0] = r4;
            r11 = r4;
          case 392:
            r4 = r6[4];
            if (!(r4 === r10)) { block = 414; continue; }
            r4 = r6[5];
            if (!(r4 === r9)) { block = 414; continue; }
            r7 = r6[6];
            block = 464; continue;
          case 414:
            r4 = {prefs: null, loaded: null, setField: null, resetScope: null};
            r4.prefs = r9;
            r4.loaded = r10;
            r4.setField = r12;
            r4.resetScope = r11;
            r0 = 4;
            r6[r0] = r10;
            r0 = 5;
            r6[r0] = r9;
            r0 = 6;
            r6[r0] = r4;
            r7 = r4;
          case 464:
            r4 = r6[7];
            if (!(r4 === r8)) { block = 486; continue; }
            r4 = r6[8];
            if (!(r4 === r7)) { block = 486; continue; }
            r4 = r6[9];
            block = 549; continue;
          case 486:
            r9 = r5[4];
            r10 = r9.jsx;
            r5 = r5[6];
            r9 = r5.Provider;
            r5 = {value: null, children: null};
            r5.value = r7;
            r5.children = r8;
            r5 = Reflect.apply(r10, r2, [r9, r5]);
            r0 = 7;
            r6[r0] = r8;
            r0 = 8;
            r6[r0] = r7;
            r0 = 9;
            r6[r0] = r5;
            r4 = r5;
          case 549:
            return r4;
        }
      }
    }, env);
  }

  // F13678 · _temp3
  function make13678(env) {
    return H.capture(function _temp3() {
      return void 0;
    }, env);
  }

  // F13679 · _temp2
  function make13679(env) {
    return H.capture(function _temp2() {
      return void 0;
    }, env);
  }

  // F13680 · _temp
  function make13680(env) {
    return H.capture(function _temp() {
      return void 0;
    }, env);
  }

  // F13681 · useAnswerTextPrefs
  function make13681(env) {
    return H.capture(function useAnswerTextPrefs() {
      const value = env[2];
      const get_useContext = value.useContext;
      const value2 = env[6];
      return get_useContext(value2);
    }, env);
  }

  // F13682 · AnswerTextScopeProvider
  function make13682(env) {
    return H.capture(function AnswerTextScopeProvider(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = arg1;
            r5 = r3[0];
            r4 = r3[1];
            r4 = r4[7];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
            r4 = r4.c;
            r0 = 3;
            r4 = Reflect.apply(r4, r1, [r0]);
            r5 = r2.scope;
            r6 = r2.children;
            r2 = r4[0];
            if (!(r2 === r6)) { block = 71; continue; }
            r2 = r4[1];
            if (!(r2 === r5)) { block = 71; continue; }
            r2 = r4[2];
            block = 133; continue;
          case 71:
            r7 = r3[4];
            r8 = r7.jsx;
            r3 = r3[7];
            r7 = r3.Provider;
            r3 = {value: null, children: null};
            r3.value = r5;
            r3.children = r6;
            r3 = Reflect.apply(r8, r1, [r7, r3]);
            r0 = 0;
            r4[r0] = r6;
            r0 = 1;
            r4[r0] = r5;
            r0 = 2;
            r4[r0] = r3;
            r2 = r3;
          case 133:
            return r2;
        }
      }
    }, env);
  }

  // F13683 · useAnswerTextScope
  function make13683(env) {
    return H.capture(function useAnswerTextScope() {
      const value = env[2];
      const get_useContext = value.useContext;
      const value2 = env[7];
      return get_useContext(value2);
    }, env);
  }

  // F13684 · AnswerTextStyleProvider
  function make13684(env) {
    return H.capture(function AnswerTextStyleProvider(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r18 = r4[0];
            r17 = r4[1];
            r3 = r17[7];
            r1 = void 0;
            r3 = Reflect.apply(r18, r1, [r3]);
            r3 = r3.c;
            r0 = 15;
            r5 = Reflect.apply(r3, r1, [r0]);
            r3 = arg1;
            r7 = r3.children;
            r3 = r4[2];
            r8 = r3.useContext;
            r6 = r4[6];
            r6 = Reflect.apply(r8, r1, [r6]);
            r15 = r6.prefs;
            r6 = r3.useContext;
            r3 = r4[7];
            r14 = Reflect.apply(r6, r1, [r3]);
            r3 = r17[8];
            r3 = Reflect.apply(r18, r1, [r3]);
            r3 = r3.useTheme;
            r3 = Reflect.apply(r3, r1, []);
            r16 = r3.mode;
            r3 = r5[0];
            if (!(r3 === r16)) { block = 151; continue; }
            r3 = r5[1];
            if (!(r3 === r15)) { block = 151; continue; }
            r3 = r5[2];
            if (!(r3 === r14)) { block = 151; continue; }
            r11 = r5[3];
            r10 = r5[4];
            r9 = r5[5];
            r8 = r5[6];
            block = 325; continue;
          case 151:
            r3 = r17[6];
            r3 = Reflect.apply(r18, r1, [r3]);
            r3 = r3.resolveAnswerFields;
            r13 = Reflect.apply(r3, r1, [r15, r14]);
            r3 = r13.scale;
            r2 = null;
            if (!(r3 == r2)) { block = 187; continue; }
            r3 = 1;
          case 187:
            r6 = r17[6];
            r6 = Reflect.apply(r18, r1, [r6]);
            r19 = r6.answerColorFor;
            r12 = r13.color;
            r6 = "light";
            r20 = "dark";
            if (!(r16 === r20)) { block = 222; continue; }
            r6 = r20;
          case 222:
            r6 = Reflect.apply(r19, r1, [r12, r6]);
            r12 = r13.weight;
            r17 = r17[6];
            r17 = Reflect.apply(r18, r1, [r17]);
            r18 = r17.answerFontFamilyFor;
            r17 = r13.family;
            r13 = "android";
            r13 = Reflect.apply(r18, r1, [r17, r13]);
            r0 = 0;
            r5[r0] = r16;
            r0 = 1;
            r5[r0] = r15;
            r0 = 2;
            r5[r0] = r14;
            r0 = 3;
            r5[r0] = r3;
            r0 = 4;
            r5[r0] = r6;
            r0 = 5;
            r5[r0] = r12;
            r0 = 6;
            r5[r0] = r13;
            r8 = r13;
            r9 = r12;
            r10 = r6;
            r11 = r3;
          case 325:
            r3 = r5[7];
            if (!(r3 === r11)) { block = 363; continue; }
            r3 = r5[8];
            if (!(r3 === r10)) { block = 363; continue; }
            r3 = r5[9];
            if (!(r3 === r9)) { block = 363; continue; }
            r3 = r5[10];
            if (!(r3 === r8)) { block = 363; continue; }
            r6 = r5[11];
            block = 427; continue;
          case 363:
            r3 = {scale: null, color: null, fontWeight: null, fontFamily: null};
            r3.scale = r11;
            r3.color = r10;
            r3.fontWeight = r9;
            r3.fontFamily = r8;
            r0 = 7;
            r5[r0] = r11;
            r0 = 8;
            r5[r0] = r10;
            r0 = 9;
            r5[r0] = r9;
            r0 = 10;
            r5[r0] = r8;
            r0 = 11;
            r5[r0] = r3;
            r6 = r3;
          case 427:
            r3 = r5[12];
            if (!(r3 === r7)) { block = 449; continue; }
            r3 = r5[13];
            if (!(r3 === r6)) { block = 449; continue; }
            r3 = r5[14];
            block = 512; continue;
          case 449:
            r8 = r4[4];
            r9 = r8.jsx;
            r4 = r4[8];
            r8 = r4.Provider;
            r4 = {value: null, children: null};
            r4.value = r6;
            r4.children = r7;
            r4 = Reflect.apply(r9, r1, [r8, r4]);
            r0 = 12;
            r5[r0] = r7;
            r0 = 13;
            r5[r0] = r6;
            r0 = 14;
            r5[r0] = r4;
            r3 = r4;
          case 512:
            return r3;
        }
      }
    }, env);
  }

  // F13685 · useAnswerTextStyle
  function make13685(env) {
    return H.capture(function useAnswerTextStyle() {
      const value = env[2];
      const get_useContext = value.useContext;
      const value2 = env[8];
      return get_useContext(value2);
    }, env);
  }

  // F13686 · AnswerTextPreviewScope
  function make13686(env) {
    return H.capture(function AnswerTextPreviewScope(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = arg1;
            r5 = r3[0];
            r4 = r3[1];
            r4 = r4[7];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
            r4 = r4.c;
            r0 = 5;
            r4 = Reflect.apply(r4, r1, [r0]);
            r6 = r2.scope;
            r7 = r2.children;
            r2 = r4[0];
            if (!(r2 === r7)) { block = 63; continue; }
            r5 = r4[1];
            block = 108; continue;
          case 63:
            r2 = r3[4];
            r9 = r2.jsx;
            r8 = r3[12];
            r2 = {children: null};
            r2.children = r7;
            r2 = Reflect.apply(r9, r1, [r8, r2]);
            r0 = 0;
            r4[r0] = r7;
            r0 = 1;
            r4[r0] = r2;
            r5 = r2;
          case 108:
            r2 = r4[2];
            if (!(r2 === r6)) { block = 130; continue; }
            r2 = r4[3];
            if (!(r2 === r5)) { block = 130; continue; }
            r2 = r4[4];
            block = 193; continue;
          case 130:
            r7 = r3[4];
            r8 = r7.jsx;
            r3 = r3[7];
            r7 = r3.Provider;
            r3 = {value: null, children: null};
            r3.value = r6;
            r3.children = r5;
            r3 = Reflect.apply(r8, r1, [r7, r3]);
            r0 = 2;
            r4[r0] = r6;
            r0 = 3;
            r4[r0] = r5;
            r0 = 4;
            r4[r0] = r3;
            r2 = r3;
          case 193:
            return r2;
        }
      }
    }, env);
  }

  // F13687 · setField
  function make13687(env) {
    return H.capture(function setField() {
      return void 0;
    }, env);
  }

  // F13688 · resetScope
  function make13688(env) {
    return H.capture(function resetScope() {
      return void 0;
    }, env);
  }

  // F24565 · t1
  function make24565(env) {
    return H.capture(function t1() {
      const get_p = env.p;
      const value = get_p[3];
      const get_default = value.default;
      const get_getItem = get_default.getItem;
      const value2 = get_p[5];
      const value3 = Reflect.apply(get_getItem, get_default, [value2]);
      const get_then = value3.then;
      const value4 = make32810(env);
      const value5 = Reflect.apply(get_then, value3, [value4]);
      const get_catch = value5.catch;
      const value6 = get_p[11];
      const value7 = Reflect.apply(get_catch, value5, [value6]);
      const get_finally = value7.finally;
      const value8 = make32811(env);
      Reflect.apply(get_finally, value7, [value8]);
      return void 0;
    }, env);
  }

  // F24566 · t3
  function make24566(env) {
    return H.capture(function t3(arg1, arg2, arg3) {
      const get_p = env.p;
      const scope = H.scope(get_p);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      const value = env[0];
      const value2 = make32812(scope);
      value(value2);
      return void 0;
    }, env);
  }

  // F24567 · t4
  function make24567(env) {
    return H.capture(function t4(arg1) {
      const get_p = env.p;
      const scope = H.scope(get_p);
      scope[0] = arg1;
      const value = env[0];
      const value2 = make32813(scope);
      value(value2);
      return void 0;
    }, env);
  }

  // F32810
  function make32810(env) {
    return H.capture(function fn32810(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = arg1;
              if (r5) { block = 10; continue; }
              r0 = void 0;
              return r0;
            case 10:
              handler = 75;
              r0 = env;
              r2 = r0[0];
              r0 = env.p;
              r3 = r0[0];
              r0 = r0[1];
              r0 = r0[6];
              r1 = void 0;
              r0 = Reflect.apply(r3, r1, [r0]);
              r3 = r0.parseAnswerPrefs;
              r0 = globalThis;
              r4 = H.globalValue("JSON");
              r0 = r4.parse;
              r0 = Reflect.apply(r0, r4, [r5]);
              r0 = Reflect.apply(r3, r1, [r0]);
              r0 = Reflect.apply(r2, r1, [r0]);
              block = 77; continue;
            case 75:
              handler = -1;
              r0 = caught;
            case 77:
              handler = -1;
              r0 = void 0;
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

  // F32811
  function make32811(env) {
    return H.capture(function fn32811() {
      const value = env[1];
      value(true);
      return void 0;
    }, env);
  }

  // F32812
  function make32812(env) {
    return H.capture(function fn32812(arg1) {
      const value = {global: null, remote: null, local: null};
      const value2 = {};
      const get_global = arg1.global;
      H.spread(value2, get_global);
      value.global = value2;
      const value3 = {};
      const get_remote = arg1.remote;
      H.spread(value3, get_remote);
      value.remote = value3;
      const value4 = {};
      const get_local = arg1.local;
      H.spread(value4, get_local);
      value.local = value4;
      const value5 = env[0];
      const value6 = value[value5];
      const value7 = env[1];
      const value8 = env[2];
      value6[value7] = value8;
      const get_p = env.p;
      const value9 = get_p[3];
      const get_default = value9.default;
      const get_setItem = get_default.setItem;
      const value10 = get_p[5];
      const global_JSON = H.globalValue("JSON");
      const get_stringify = global_JSON.stringify;
      const value11 = Reflect.apply(get_stringify, global_JSON, [value]);
      const value12 = Reflect.apply(get_setItem, get_default, [value10, value11]);
      const get_catch = value12.catch;
      const value13 = get_p[10];
      Reflect.apply(get_catch, value12, [value13]);
      return value;
    }, env);
  }

  // F32813
  function make32813(env) {
    return H.capture(function fn32813(arg1) {
      const value = {global: null, remote: null, local: null};
      const value2 = {};
      const get_global = arg1.global;
      H.spread(value2, get_global);
      value.global = value2;
      const value3 = {};
      const get_remote = arg1.remote;
      H.spread(value3, get_remote);
      value.remote = value3;
      const value4 = {};
      const get_local = arg1.local;
      H.spread(value4, get_local);
      value.local = value4;
      const value5 = env[0];
      const value6 = {scale: null, color: null, weight: null, family: null};
      value[value5] = value6;
      const get_p = env.p;
      const value7 = get_p[3];
      const get_default = value7.default;
      const get_setItem = get_default.setItem;
      const value8 = get_p[5];
      const global_JSON = H.globalValue("JSON");
      const get_stringify = global_JSON.stringify;
      const value9 = Reflect.apply(get_stringify, global_JSON, [value]);
      const value10 = Reflect.apply(get_setItem, get_default, [value8, value9]);
      const get_catch = value10.catch;
      const value11 = get_p[9];
      Reflect.apply(get_catch, value10, [value11]);
      return value;
    }, env);
  }

  return make1948(void 0);
};
