// Metro 2332 · useReasoningTranslation
module.exports = function(H) {
  // F2333
  function make2333(env) {
    return H.capture(function module2332(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useReasoningTranslation = make16276(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F16276 · useReasoningTranslation
  function make16276(env) {
    return H.capture(function useReasoningTranslation(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = env;
            r5 = H.scope(env);
            r6 = arg1;
            r5[0] = r6;
            r17 = arg2;
            r5[1] = r17;
            r14 = arg3;
            r5[2] = r14;
            r11 = arg4;
            r10 = r8[0];
            r9 = r8[1];
            r7 = r9[1];
            r2 = void 0;
            r7 = Reflect.apply(r10, r2, [r7]);
            r7 = r7.c;
            r0 = 32;
            r7 = Reflect.apply(r7, r2, [r0]);
            r18 = false;
            if (r11 === r2) { block = 71; continue; }
            r18 = r11;
          case 71:
            r5[3] = r18;
            r9 = r9[2];
            r9 = Reflect.apply(r10, r2, [r9]);
            r9 = r9.useLanguage;
            r13 = Reflect.apply(r9, r2, []);
            r5[4] = r13;
            r10 = r8[2];
            r8 = r10.useRef;
            r4 = null;
            r8 = Reflect.apply(r8, r2, [r4]);
            r5[5] = r8;
            r8 = r10.useState;
            r9 = Reflect.apply(r8, r2, [r4]);
            r12 = r9;
            r8 = H.begin(r12);
            r9 = r12;
            step = H.next(r8); if (step) { r11 = step.value; } else { r8 = r11 = void 0; };
            r9 = r8;
            r1 = r9 === r2;
            r9 = void 0;
            if (r1) { block = 156; continue; }
            r9 = r11;
          case 156:
            r11 = void 0;
            if (r1) { block = 186; continue; }
            step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
            r15 = r8;
            r3 = r15 === r2;
            r11 = void 0;
            r1 = r3;
            if (r3) { block = 186; continue; }
            r11 = r12;
            r1 = r3;
          case 186:
            r5[6] = r11;
            if (r1) { block = 196; continue; }
            H.close(r8, false);
          case 196:
            r8 = r7[0];
            if (!(r8 === r14)) { block = 226; continue; }
            r8 = r7[1];
            if (!(r8 === r13)) { block = 226; continue; }
            r8 = r7[2];
            if (!(r8 === r18)) { block = 226; continue; }
            r11 = r7[3];
            block = 278; continue;
          case 226:
            r8 = {language: null, identity: null, showOriginal: null};
            r8.language = r13;
            r8.identity = r14;
            r8.showOriginal = r18;
            r0 = 0;
            r7[r0] = r14;
            r0 = 1;
            r7[r0] = r13;
            r0 = 2;
            r7[r0] = r18;
            r0 = 3;
            r7[r0] = r8;
            r11 = r8;
          case 278:
            r8 = r10.useState;
            r8 = Reflect.apply(r8, r2, [r11]);
            r15 = r8;
            r11 = H.begin(r15);
            r8 = r15;
            step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
            r8 = r11;
            r1 = r8 === r2;
            r8 = void 0;
            if (r1) { block = 316; continue; }
            r8 = r12;
          case 316:
            r12 = void 0;
            if (r1) { block = 346; continue; }
            step = H.next(r11); if (step) { r15 = step.value; } else { r11 = r15 = void 0; };
            r16 = r11;
            r3 = r16 === r2;
            r12 = void 0;
            r1 = r3;
            if (r3) { block = 346; continue; }
            r12 = r15;
            r1 = r3;
          case 346:
            r5[7] = r12;
            if (r1) { block = 356; continue; }
            H.close(r11, false);
          case 356:
            r11 = r7[4];
            if (!(r11 === r14)) { block = 390; continue; }
            r11 = r7[5];
            if (!(r11 === r13)) { block = 390; continue; }
            r11 = r7[6];
            if (!(r11 === r18)) { block = 390; continue; }
            r15 = r7[7];
            r12 = r7[8];
            block = 452; continue;
          case 390:
            r11 = make26788(r5);
            r16 = [];
            r16[0] = r13;
            r16[1] = r14;
            r16[2] = r18;
            r0 = 4;
            r7[r0] = r14;
            r0 = 5;
            r7[r0] = r13;
            r0 = 6;
            r7[r0] = r18;
            r0 = 7;
            r7[r0] = r11;
            r0 = 8;
            r7[r0] = r16;
            r12 = r16;
            r15 = r11;
          case 452:
            r11 = r10.useLayoutEffect;
            r11 = Reflect.apply(r11, r2, [r15, r12]);
            r11 = r7[9];
            if (!(r11 === r14)) { block = 506; continue; }
            r11 = r7[10];
            if (!(r11 === r13)) { block = 506; continue; }
            r11 = r7[11];
            if (!(r11 === r17)) { block = 506; continue; }
            r11 = r7[12];
            if (!(r11 === r6)) { block = 506; continue; }
            r12 = r7[13];
            r11 = r7[14];
            block = 579; continue;
          case 506:
            r15 = make26789(r5);
            r16 = [];
            r16[0] = r6;
            r16[1] = r17;
            r16[2] = r13;
            r16[3] = r14;
            r0 = 9;
            r7[r0] = r14;
            r0 = 10;
            r7[r0] = r13;
            r0 = 11;
            r7[r0] = r17;
            r0 = 12;
            r7[r0] = r6;
            r0 = 13;
            r7[r0] = r15;
            r0 = 14;
            r7[r0] = r16;
            r11 = r16;
            r12 = r15;
          case 579:
            r10 = r10.useLayoutEffect;
            r10 = Reflect.apply(r10, r2, [r12, r11]);
            r10 = r7[15];
            if (!(r10 === r14)) { block = 613; continue; }
            r10 = r7[16];
            if (!(r10 === r13)) { block = 613; continue; }
            r12 = r7[17];
            block = 642; continue;
          case 613:
            r10 = make26790(r5);
            r0 = 15;
            r7[r0] = r14;
            r0 = 16;
            r7[r0] = r13;
            r0 = 17;
            r7[r0] = r10;
            r12 = r10;
          case 642:
            r10 = r8.language;
            r11 = r10 === r13;
            if (!r11) { block = 665; continue; }
            r10 = r8.identity;
            r11 = r10 === r14;
          case 665:
            if (!r11) { block = 674; continue; }
            r11 = r8.showOriginal;
          case 674:
            r8 = r7[18];
            if (!(r8 === r14)) { block = 696; continue; }
            r8 = r7[19];
            if (!(r8 === r13)) { block = 696; continue; }
            r8 = r7[20];
            block = 725; continue;
          case 696:
            r5 = make26791(r5);
            r0 = 18;
            r7[r0] = r14;
            r0 = 19;
            r7[r0] = r13;
            r0 = 20;
            r7[r0] = r5;
            r8 = r5;
          case 725:
            r5 = r7[21];
            if (!(r5 === r14)) { block = 763; continue; }
            r5 = r7[22];
            if (!(r5 === r13)) { block = 763; continue; }
            r5 = r7[23];
            if (!(r5 === r9)) { block = 763; continue; }
            r5 = r7[24];
            if (!(r5 === r6)) { block = 763; continue; }
            r10 = r7[25];
            block = 860; continue;
          case 763:
            r4 = r9 == r4;
            r5 = void 0;
            if (r4) { block = 778; continue; }
            r5 = r9.language;
          case 778:
            if (!(r5 === r13)) { block = 801; continue; }
            r5 = r9.identity;
            if (!(r5 === r14)) { block = 801; continue; }
            r5 = r9.source;
            if (r5 === r6) { block = 817; continue; }
          case 801:
            r5 = {text: null, pending: false, failed: false};
            r5.text = r6;
            block = 822; continue;
          case 817:
            r5 = r9.state;
          case 822:
            r0 = 21;
            r7[r0] = r14;
            r0 = 22;
            r7[r0] = r13;
            r0 = 23;
            r7[r0] = r9;
            r0 = 24;
            r7[r0] = r6;
            r0 = 25;
            r7[r0] = r5;
            r10 = r5;
          case 860:
            r9 = r6;
            if (r11) { block = 883; continue; }
            r5 = r10.failed;
            r9 = r6;
            if (r5) { block = 883; continue; }
            r9 = r10.text;
          case 883:
            r5 = r7[26];
            if (!(r5 === r12)) { block = 929; continue; }
            r5 = r7[27];
            if (!(r5 === r11)) { block = 929; continue; }
            r5 = r7[28];
            if (!(r5 === r10)) { block = 929; continue; }
            r5 = r7[29];
            if (!(r5 === r9)) { block = 929; continue; }
            r5 = r7[30];
            if (!(r5 === r8)) { block = 929; continue; }
            r5 = r7[31];
            block = 1010; continue;
          case 929:
            r6 = {};
            r20 = r6;
            r19 = r10;
            r13 = H.spread(r20, r19);
            H.own(r6, "text", r9);
            H.own(r6, "showOriginal", r11);
            H.own(r6, "toggleOriginal", r8);
            H.own(r6, "retry", r12);
            r0 = 26;
            r7[r0] = r12;
            r0 = 27;
            r7[r0] = r11;
            r0 = 28;
            r7[r0] = r10;
            r0 = 29;
            r7[r0] = r9;
            r0 = 30;
            r7[r0] = r8;
            r0 = 31;
            r7[r0] = r6;
            r5 = r6;
          case 1010:
            return r5;
        }
      }
    }, env);
  }

  // F26788 · t2
  function make26788(env) {
    return H.capture(function t2() {
      const scope = H.scope(env);
      const value = env[7];
      const value2 = {language: null, identity: null, showOriginal: null};
      const value3 = env[4];
      value2.language = value3;
      const value4 = env[2];
      value2.identity = value4;
      const value5 = env[3];
      value2.showOriginal = value5;
      value(value2);
      scope[0] = true;
      const get_p = env.p;
      const value6 = get_p[0];
      const value7 = get_p[1];
      const value8 = value7[3];
      const value9 = value6(value8);
      const get_ReasoningTranslation = value9.ReasoningTranslation;
      const value10 = value7[4];
      const value11 = value6(value10);
      const get_translateReasoningText = value11.translateReasoningText;
      const value12 = make33897(scope);
      const value13 = Reflect.construct(get_ReasoningTranslation, [value3, get_translateReasoningText, value12]);
      const value14 = H.isObject(value13) ? value13 : void 0;
      scope[1] = value14;
      const value15 = env[5];
      const value16 = {language: null, identity: null, source: "", controller: null};
      value16.language = value3;
      value16.identity = value4;
      value16.controller = value14;
      value15.current = value16;
      return make33898(scope);
    }, env);
  }

  // F26789 · t4
  function make26789(env) {
    return H.capture(function t4() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r3 = r2[5];
      r3 = r3.current;
      r0 = null;
      r1 = r3 == r0;
      r0 = void 0;
      r5 = void 0;
      if (!(r1)) {
        r5 = r3.language;
      }
      r4 = r2[4];
      if (!(!(r5 === r4))) {
        r5 = r3.identity;
        r4 = r2[2];
        if (!(!(r5 === r4))) {
          r5 = r2[0];
          r3.source = r5;
          r4 = r3.controller;
          r3 = r4.update;
          r2 = r2[1];
          r2 = Reflect.apply(r3, r4, [r5, r2]);
        }
      }
      return r0;
    }, env);
  }

  // F26790 · t6
  function make26790(env) {
    return H.capture(function t6() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r2 = r3[5];
      r2 = r2.current;
      r0 = null;
      r1 = r2 == r0;
      r0 = void 0;
      r5 = void 0;
      if (!(r1)) {
        r5 = r2.language;
      }
      r4 = r3[4];
      if (!(!(r5 === r4))) {
        r4 = r2.identity;
        r3 = r3[2];
        if (!(!(r4 === r3))) {
          r3 = r2.controller;
          r2 = r3.retry;
          r2 = Reflect.apply(r2, r3, []);
        }
      }
      return r0;
    }, env);
  }

  // F26791 · t7
  function make26791(env) {
    return H.capture(function t7() {
      const value = env[7];
      const value2 = make33899(env);
      value(value2);
      return void 0;
    }, env);
  }

  // F33897
  function make33897(env) {
    return H.capture(function fn33897(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r6 = env.p;
      r3 = r6[5];
      r5 = r3.current;
      r0 = r2[0];
      if (r0) {
        r0 = null;
        r1 = r5 == r0;
        r0 = void 0;
        r3 = void 0;
        if (!(r1)) {
          r3 = r5.controller;
        }
        r2 = r2[1];
        if (!(!(r3 === r2))) {
          r4 = arg1;
          r3 = r6[6];
          r2 = {language: null, identity: null, source: null, state: null};
          r7 = r6[4];
          r2.language = r7;
          r6 = r6[2];
          r2.identity = r6;
          r5 = r5.source;
          r2.source = r5;
          r2.state = r4;
          r2 = Reflect.apply(r3, r0, [r2]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F33898
  function make33898(env) {
    return H.capture(function fn33898() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r0 = false;
      r3[0] = r0;
      r5 = r3[1];
      r3 = r5.dispose;
      r3 = Reflect.apply(r3, r5, []);
      r3 = env.p;
      r3 = r3[5];
      r6 = r3.current;
      r1 = null;
      r2 = r6 == r1;
      r0 = void 0;
      r4 = void 0;
      if (!(r2)) {
        r4 = r6.controller;
      }
      if (!(!(r4 === r5))) {
        r3.current = r1;
      }
      return r0;
    }, env);
  }

  // F33899
  function make33899(env) {
    return H.capture(function fn33899(arg1) {
      var r0, r1, r2, r3, r4, r5, r6;
      r4 = env;
      r3 = arg1;
      r2 = {language: null, identity: null, showOriginal: null};
      r6 = r4[4];
      r2.language = r6;
      r5 = r4[2];
      r2.identity = r5;
      r4 = r3.language;
      r0 = true;
      if (!(!(r4 === r6))) {
        r4 = r3.identity;
        r0 = true;
        if (!(!(r4 === r5))) {
          r3 = r3.showOriginal;
          r0 = !r3;
        }
      }
      r2.showOriginal = r0;
      return r2;
    }, env);
  }

  return make2333(void 0);
};
