// Metro 2601 · useChatRowEntrance
module.exports = function(H) {
  // F2602
  function make2602(env) {
    return H.capture(function module2601(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_isContentEntranceRow = make17583(scope);
      scope[6] = fn_isContentEntranceRow;
      scope[7] = make17585(void 0);
      scope[8] = make17586(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.isContentEntranceRow = fn_isContentEntranceRow;
      exports.useChatRowEntrance = make17584(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      scope[3] = 500;
      scope[4] = "sources-";
      const global_Set = H.globalValue("Set");
      const value5 = ["compaction", "retry", "turn-error", "max-tokens", "command", "question-reply"];
      const value6 = Reflect.construct(global_Set, [value5]);
      const value7 = H.isObject(value6) ? value6 : void 0;
      scope[5] = value7;
      return void 0;
    }, env);
  }

  // F17583 · isContentEntranceRow
  function make17583(env) {
    return H.capture(function isContentEntranceRow(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = arg1;
      r3 = r1.kind;
      r2 = "phase";
      if (!(r3 === r2)) {
        r3 = r1.kind;
        r2 = "turn-process";
        if (!(r3 === r2)) {
          r3 = r1.kind;
          r2 = "message";
          if (!(!(r3 === r2))) {
            r2 = r1.item;
            r5 = r2.kind;
            r0 = void 0;
            if (!(r5 === r0)) {
              r2 = "workflow";
              r2 = r5 === r2;
              if (!(r2)) {
                r3 = env;
                r4 = r3[5];
                r3 = r4.has;
                r2 = Reflect.apply(r3, r4, [r5]);
              }
              return r2;
            }
            r0 = false;
            return r0;
          }
          r0 = false;
          return r0;
        }
        r1 = r1.running;
        r0 = true;
        r0 = r1 !== r0;
        return r0;
      }
      r0 = true;
      return r0;
    }, env);
  }

  // F17584 · useChatRowEntrance
  function make17584(env) {
    return H.capture(function useChatRowEntrance(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r10 = H.scope(env);
            r4 = arg1;
            r6 = r9[0];
            r5 = r9[1];
            r5 = r5[2];
            r1 = void 0;
            r5 = Reflect.apply(r6, r1, [r5]);
            r5 = r5.c;
            r0 = 21;
            r6 = Reflect.apply(r5, r1, [r0]);
            r14 = r4.sessionId;
            r16 = r4.loading;
            r10[0] = r16;
            r11 = r4.rows;
            r15 = r4.reduceMotion;
            r10[1] = r15;
            r7 = r6[0];
            r5 = globalThis;
            r8 = H.globalValue("Symbol");
            r4 = r8.for;
            r12 = "react.memo_cache_sentinel";
            r4 = Reflect.apply(r4, r8, [r12]);
            if (r7 === r4) { block = 108; continue; }
            r8 = r6[0];
            block = 138; continue;
          case 108:
            r4 = H.globalValue("Set");
            r7 = void 0;
            r21 = r7;
            r4 = Reflect.construct(r4, []);
            r4 = H.isObject(r4) ? r4 : r7;
            r0 = 0;
            r6[r0] = r4;
            r8 = r4;
          case 138:
            r4 = r9[2];
            r7 = r4.useRef;
            r7 = Reflect.apply(r7, r1, [r8]);
            r10[2] = r7;
            r7 = r4.useRef;
            r2 = false;
            r7 = Reflect.apply(r7, r1, [r2]);
            r10[3] = r7;
            r8 = r6[1];
            r13 = H.globalValue("Symbol");
            r7 = r13.for;
            r7 = Reflect.apply(r7, r13, [r12]);
            if (r8 === r7) { block = 202; continue; }
            r8 = r6[1];
            block = 233; continue;
          case 202:
            r7 = H.globalValue("Map");
            r13 = void 0;
            r21 = r13;
            r7 = Reflect.construct(r7, []);
            r7 = H.isObject(r7) ? r7 : r13;
            r0 = 1;
            r6[r0] = r7;
            r8 = r7;
          case 233:
            r7 = r4.useRef;
            r7 = Reflect.apply(r7, r1, [r8]);
            r10[4] = r7;
            r8 = r4.useState;
            r7 = r9[8];
            r8 = Reflect.apply(r8, r1, [r7]);
            r17 = r8;
            r7 = H.begin(r17);
            r8 = r17;
            step = H.next(r7); if (step) { r13 = step.value; } else { r7 = r13 = void 0; };
            r8 = r7;
            r2 = r8 === r1;
            r8 = void 0;
            if (r2) { block = 289; continue; }
            r8 = r13;
          case 289:
            r10[5] = r8;
            r13 = void 0;
            if (r2) { block = 323; continue; }
            step = H.next(r7); if (step) { r17 = step.value; } else { r7 = r17 = void 0; };
            r18 = r7;
            r3 = r18 === r1;
            r13 = void 0;
            r2 = r3;
            if (r3) { block = 323; continue; }
            r13 = r17;
            r2 = r3;
          case 323:
            r10[6] = r13;
            if (r2) { block = 333; continue; }
            H.close(r7, false);
          case 333:
            r13 = r6[2];
            r17 = H.globalValue("Symbol");
            r7 = r17.for;
            r7 = Reflect.apply(r7, r17, [r12]);
            if (r13 === r7) { block = 363; continue; }
            r13 = r6[2];
            block = 394; continue;
          case 363:
            r7 = H.globalValue("Set");
            r17 = void 0;
            r21 = r17;
            r7 = Reflect.construct(r7, []);
            r7 = H.isObject(r7) ? r7 : r17;
            r0 = 2;
            r6[r0] = r7;
            r13 = r7;
          case 394:
            r7 = r4.useRef;
            r7 = Reflect.apply(r7, r1, [r13]);
            r10[7] = r7;
            r13 = r6[3];
            r17 = H.globalValue("Symbol");
            r7 = r17.for;
            r7 = Reflect.apply(r7, r17, [r12]);
            if (r13 === r7) { block = 438; continue; }
            r7 = r6[3];
            block = 453; continue;
          case 438:
            r13 = make28007(r10);
            r0 = 3;
            r6[r0] = r13;
            r7 = r13;
          case 453:
            r10[8] = r7;
            r7 = r6[4];
            if (!(r7 === r8)) { block = 479; continue; }
            r7 = r6[5];
            if (!(r7 === r15)) { block = 479; continue; }
            r7 = r6[6];
            block = 508; continue;
          case 479:
            r13 = make28008(r10);
            r0 = 4;
            r6[r0] = r8;
            r0 = 5;
            r6[r0] = r15;
            r0 = 6;
            r6[r0] = r13;
            r7 = r13;
          case 508:
            r13 = r6[7];
            if (!(r13 === r11)) { block = 522; continue; }
            r15 = r6[8];
            block = 567; continue;
          case 522:
            r17 = r11.filter;
            r13 = r9[6];
            r17 = Reflect.apply(r17, r11, [r13]);
            r13 = r17.map;
            r9 = r9[7];
            r9 = Reflect.apply(r13, r17, [r9]);
            r0 = 7;
            r6[r0] = r11;
            r0 = 8;
            r6[r0] = r9;
            r15 = r9;
          case 567:
            r10[9] = r15;
            r11 = r6[9];
            r13 = H.globalValue("Symbol");
            r9 = r13.for;
            r9 = Reflect.apply(r9, r13, [r12]);
            if (r11 === r9) { block = 601; continue; }
            r13 = r6[9];
            block = 616; continue;
          case 601:
            r9 = make28009(r10);
            r0 = 9;
            r6[r0] = r9;
            r13 = r9;
          case 616:
            r9 = r6[10];
            if (!(r9 === r14)) { block = 630; continue; }
            r11 = r6[11];
            block = 655; continue;
          case 630:
            r9 = [];
            r9[0] = r14;
            r0 = 10;
            r6[r0] = r14;
            r0 = 11;
            r6[r0] = r9;
            r11 = r9;
          case 655:
            r9 = r4.useEffect;
            r9 = Reflect.apply(r9, r1, [r13, r11]);
            r9 = r6[12];
            if (!(r9 === r16)) { block = 692; continue; }
            r9 = r6[13];
            if (!(r9 === r15)) { block = 692; continue; }
            r13 = r6[14];
            r11 = r6[15];
            block = 743; continue;
          case 692:
            r14 = make28010(r10);
            r9 = [];
            r9[0] = r16;
            r9[1] = r15;
            r0 = 12;
            r6[r0] = r16;
            r0 = 13;
            r6[r0] = r15;
            r0 = 14;
            r6[r0] = r9;
            r0 = 15;
            r6[r0] = r14;
            r11 = r14;
            r13 = r9;
          case 743:
            r9 = r4.useEffect;
            r9 = Reflect.apply(r9, r1, [r11, r13]);
            r9 = r6[16];
            r11 = H.globalValue("Symbol");
            r5 = r11.for;
            r5 = Reflect.apply(r5, r11, [r12]);
            if (r9 === r5) { block = 788; continue; }
            r9 = r6[16];
            r5 = r6[17];
            block = 817; continue;
          case 788:
            r10 = make28011(r10);
            r11 = [];
            r0 = 16;
            r6[r0] = r10;
            r0 = 17;
            r6[r0] = r11;
            r5 = r11;
            r9 = r10;
          case 817:
            r4 = r4.useEffect;
            r4 = Reflect.apply(r4, r1, [r9, r5]);
            r4 = r6[18];
            if (!(r4 === r8)) { block = 850; continue; }
            r4 = r6[19];
            if (!(r4 === r7)) { block = 850; continue; }
            r4 = r6[20];
            block = 888; continue;
          case 850:
            r5 = {animatedRowKeys: null, contentEntranceOf: null};
            r5.animatedRowKeys = r8;
            r5.contentEntranceOf = r7;
            r0 = 18;
            r6[r0] = r8;
            r0 = 19;
            r6[r0] = r7;
            r0 = 20;
            r6[r0] = r5;
            r4 = r5;
          case 888:
            return r4;
        }
      }
    }, env);
  }

  // F17585 · _temp2
  function make17585(env) {
    return H.capture(function _temp2(arg1) {
      return arg1.id;
    }, env);
  }

  // F17586 · _temp
  function make17586(env) {
    return H.capture(function _temp() {
      const global_Set = H.globalValue("Set");
      const value = Reflect.construct(global_Set, []);
      return H.isObject(value) ? value : void 0;
    }, env);
  }

  // F28007 · t4
  function make28007(env) {
    return H.capture(function t4(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r1 = env;
      r1 = r1[7];
      r2 = r1.current;
      r1 = r2.has;
      r1 = Reflect.apply(r1, r2, [r3]);
      if (!(r1)) {
        r1 = r2.add;
        r1 = Reflect.apply(r1, r2, [r3]);
        r0 = true;
        return r0;
      }
      r0 = false;
      return r0;
    }, env);
  }

  // F28008 · t5
  function make28008(env) {
    return H.capture(function t5(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = r3[1];
            r1 = false;
            if (!(r2 === r1)) { block = 250; continue; }
            r4 = arg1;
            r6 = r4.startsWith;
            r2 = env.p;
            r5 = r2[4];
            r5 = Reflect.apply(r6, r4, [r5]);
            if (r5) { block = 97; continue; }
            r5 = r3[3];
            r5 = r5.current;
            if (!r5) { block = 73; continue; }
            r6 = r3[2];
            r7 = r6.current;
            r6 = r7.has;
            r6 = Reflect.apply(r6, r7, [r4]);
            r5 = !r6;
          case 73:
            if (r5) { block = 113; continue; }
            r6 = r3[5];
            r5 = r6.has;
            r5 = Reflect.apply(r5, r6, [r4]);
            if (r5) { block = 113; continue; }
            r1 = void 0;
            return r1;
          case 97:
            r3 = r3[8];
            r1 = void 0;
            r3 = Reflect.apply(r3, r1, [r4]);
            if (r3) { block = 113; continue; }
            return r1;
          case 113:
            r7 = r2[0];
            r2 = r2[1];
            r3 = r2[3];
            r1 = void 0;
            r3 = Reflect.apply(r7, r1, [r3]);
            r4 = r3.FadeInDown;
            r3 = r4.easing;
            r5 = r2[3];
            r5 = Reflect.apply(r7, r1, [r5]);
            r6 = r5.Easing;
            r5 = r6.out;
            r2 = r2[3];
            r2 = Reflect.apply(r7, r1, [r2]);
            r2 = r2.Easing;
            r2 = r2.exp;
            r2 = Reflect.apply(r5, r6, [r2]);
            r3 = Reflect.apply(r3, r4, [r2]);
            r2 = r3.duration;
            r0 = 240;
            r4 = Reflect.apply(r2, r3, [r0]);
            r3 = r4.withInitialValues;
            r2 = {transform: null};
            r5 = [];
            r6 = {translateY: -14};
            r5[0] = r6;
            r2.transform = r5;
            r2 = Reflect.apply(r3, r4, [r2]);
            return r2;
          case 250:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F28009 · t7
  function make28009(env) {
    return H.capture(function t7() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r1 = r2[3];
              r0 = false;
              r1.current = r0;
              r0 = r2[2];
              r1 = r0.current;
              r0 = r1.clear;
              r0 = Reflect.apply(r0, r1, []);
              r0 = r2[4];
              r1 = r0.current;
              r0 = r1.values;
              r0 = Reflect.apply(r0, r1, []);
              r3 = r0;
              r4 = H.begin(r3);
              r1 = globalThis;
              r0 = void 0;
            case 62:
              handler = -1;
              r5 = r3;
              step = H.next(r4); if (step) { r6 = step.value; } else { r4 = r6 = void 0; };
              r5 = r4;
              if (r5 === r0) { block = 96; continue; }
              handler = 89;
              r5 = H.globalValue("clearTimeout");
              r5 = Reflect.apply(r5, r0, [r6]);
              block = 62; continue;
            case 89:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 96:
              handler = -1;
              r3 = r2[4];
              r4 = r3.current;
              r3 = r4.clear;
              r3 = Reflect.apply(r3, r4, []);
              r2 = r2[6];
              r1 = H.globalValue("Set");
              r3 = void 0;
              r8 = r3;
              r1 = Reflect.construct(r1, []);
              r1 = H.isObject(r1) ? r1 : r3;
              r1 = Reflect.apply(r2, r0, [r1]);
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

  // F28010 · t9
  function make28010(env) {
    return H.capture(function t9() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = void 0;
              r6 = void 0;
              r8 = void 0;
              r2 = r1[0];
              if (r2) { block = 338; continue; }
              r4 = r1[2];
              r7 = r4.current;
              r3 = r1[3];
              r2 = r3.current;
              if (r2) { block = 83; continue; }
              r2 = globalThis;
              r9 = H.globalValue("Set");
              r11 = r1[9];
              r5 = void 0;
              r12 = r5;
              r2 = Reflect.construct(r9, [r11]);
              r2 = H.isObject(r2) ? r2 : r5;
              r4.current = r2;
              r2 = true;
              r3.current = r2;
              return r0;
            case 83:
              handler = -1;
              r2 = H.scope(env);
              r4 = [];
              r2[0] = r4;
              r9 = r1[9];
              r3 = r9;
              r5 = H.begin(r3);
            case 104:
              handler = -1;
              r9 = r3;
              step = H.next(r5); if (step) { r10 = step.value; } else { r5 = r10 = void 0; };
              r9 = r5;
              if (r9 === r0) { block = 168; continue; }
              handler = 161;
              r6 = r10;
              r9 = r7.has;
              r9 = Reflect.apply(r9, r7, [r10]);
              if (r9) { block = 159; continue; }
              r9 = r7.add;
              r10 = r6;
              r9 = Reflect.apply(r9, r7, [r10]);
              r9 = r4.push;
              r9 = Reflect.apply(r9, r4, [r10]);
              block = 104; continue;
            case 159:
              handler = 161;
              block = 104; continue;
            case 161:
              handler = -1;
              r3 = caught;
              H.close(r5, true);
              throw r3;
            case 168:
              handler = -1;
              r5 = r7.size;
              r6 = r1[9];
              r3 = r6.length;
              if (!(r5 > r3)) { block = 270; continue; }
              r3 = globalThis;
              r3 = H.globalValue("Set");
              r5 = void 0;
              r12 = r5;
              r11 = r6;
              r3 = Reflect.construct(r3, [r11]);
              r6 = H.isObject(r3) ? r3 : r5;
              r3 = r7;
              r5 = H.begin(r3);
            case 218:
              handler = -1;
              r9 = r3;
              step = H.next(r5); if (step) { r10 = step.value; } else { r5 = r10 = void 0; };
              r9 = r5;
              if (r9 === r0) { block = 270; continue; }
              handler = 263;
              r8 = r10;
              r9 = r6.has;
              r9 = Reflect.apply(r9, r6, [r10]);
              if (r9) { block = 261; continue; }
              r10 = r7.delete;
              r9 = r8;
              r9 = Reflect.apply(r10, r7, [r9]);
            case 261:
              handler = 263;
              block = 218; continue;
            case 263:
              handler = -1;
              r3 = caught;
              H.close(r5, true);
              throw r3;
            case 270:
              handler = -1;
              r5 = r4.length;
              r3 = 0;
              if (r5 === r3) { block = 336; continue; }
              r3 = r1[6];
              r2 = make34605(r2);
              r2 = Reflect.apply(r3, r0, [r2]);
              r3 = make34606(r1);
              r1 = r4;
              r2 = H.begin(r1);
            case 306:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r4 = step.value; } else { r2 = r4 = void 0; };
              r5 = r2;
              if (r5 === r0) { block = 334; continue; }
              handler = 327;
              r4 = Reflect.apply(r3, r0, [r4]);
              block = 306; continue;
            case 327:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 334:
              handler = -1;
              return r0;
            case 336:
              handler = -1;
              return r0;
            case 338:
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

  // F28011 · t11
  function make28011(env) {
    return H.capture(function t11() {
      return make34607(env);
    }, env);
  }

  // F34605
  function make34605(env) {
    return H.capture(function fn34605(arg1) {
      const global_Set = H.globalValue("Set");
      const value = [];
      const value2 = H.append(value, arg1, 0);
      const value3 = env[0];
      H.append(value, value3, value2);
      const value4 = Reflect.construct(global_Set, [value]);
      return H.isObject(value4) ? value4 : void 0;
    }, env);
  }

  // F34606 · _loop
  function make34606(env) {
    return H.capture(function _loop(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const global_setTimeout = H.globalValue("setTimeout");
      const get_p = env.p;
      const value = get_p[3];
      const value2 = make37698(scope);
      const value3 = global_setTimeout(value2, value);
      const value4 = env[4];
      const get_current = value4.current;
      const get_set = get_current.set;
      Reflect.apply(get_set, get_current, [arg1, value3]);
      return void 0;
    }, env);
  }

  // F34607
  function make34607(env) {
    return H.capture(function fn34607() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[4];
              r2 = r0.current;
              r0 = r2.values;
              r0 = Reflect.apply(r0, r2, []);
              r4 = r0;
              r3 = H.begin(r4);
              r2 = globalThis;
              r0 = void 0;
            case 31:
              handler = -1;
              r5 = r4;
              step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
              r5 = r3;
              if (r5 === r0) { block = 65; continue; }
              handler = 58;
              r5 = H.globalValue("clearTimeout");
              r5 = Reflect.apply(r5, r0, [r6]);
              block = 31; continue;
            case 58:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 65:
              handler = -1;
              r1 = r1[4];
              r2 = r1.current;
              r1 = r2.clear;
              r1 = Reflect.apply(r1, r2, []);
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

  // F37698
  function make37698(env) {
    return H.capture(function fn37698() {
      const get_p = env.p;
      const value = get_p[4];
      const get_current = value.current;
      const get_delete = get_current.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, get_current, [value2]);
      const value3 = get_p[6];
      const value4 = make38669(env);
      value3(value4);
      return void 0;
    }, env);
  }

  // F38669
  function make38669(env) {
    return H.capture(function fn38669(arg1) {
      const global_Set = H.globalValue("Set");
      const value = Reflect.construct(global_Set, [arg1]);
      const value2 = H.isObject(value) ? value : void 0;
      const get_delete = value2.delete;
      const value3 = env[0];
      Reflect.apply(get_delete, value2, [value3]);
      return value2;
    }, env);
  }

  return make2602(void 0);
};
