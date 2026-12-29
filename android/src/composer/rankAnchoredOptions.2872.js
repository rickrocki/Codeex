// Metro 2872 · rankAnchoredOptions
module.exports = function(H) {
  // F2873
  function make2873(env) {
    return H.capture(function module2872(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.rankAnchoredOptions = make18599(void 0);
      return void 0;
    }, env);
  }

  // F18599 · rankAnchoredOptions
  function make18599(env) {
    return H.capture(function rankAnchoredOptions(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = H.scope(env);
      r4 = arg1;
      r3 = arg2;
      r2 = r3.trim;
      r3 = Reflect.apply(r2, r3, []);
      r2 = r3.toLowerCase;
      r2 = Reflect.apply(r2, r3, []);
      r1[0] = r2;
      if (!(r2)) {
        return r4;
      }
      r3 = [];
      r1[1] = r3;
      r2 = r4.forEach;
      r1 = make29399(r1);
      r1 = Reflect.apply(r2, r4, [r1]);
      r2 = r3.sort;
      r0 = void 0;
      r1 = make29400(r0);
      r1 = Reflect.apply(r2, r3, [r1]);
      r2 = r3.map;
      r1 = make29401(r0);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F29399
  function make29399(env) {
    return H.capture(function fn29399(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r26 = arg1;
            r28 = r26.label;
            r23 = r26.badge;
            r27 = "";
            r25 = r27;
            if (!r23) { block = 52; continue; }
            r29 = r26.badge;
            r23 = globalThis;
            r23 = H.globalValue("HermesInternal");
            r24 = r23.concat;
            r23 = " · ";
            r25 = Reflect.apply(r24, r23, [r29]);
          case 52:
            r23 = env;
            r24 = globalThis;
            r24 = H.globalValue("HermesInternal");
            r24 = r24.concat;
            r25 = Reflect.apply(r24, r27, [r28, r25]);
            r24 = r25.toLowerCase;
            r28 = Reflect.apply(r24, r25, []);
            r27 = r23[0];
            r24 = r28.length;
            r19 = 0;
            r20 = r19 < r24;
            r0 = -1;
            r15 = 0;
            r18 = r0;
            r14 = 0;
            if (!r20) { block = 293; continue; }
            r24 = r27.length;
            r20 = r19 < r24;
            r16 = 1;
            r9 = 0;
            r10 = 0;
            r12 = r0;
            r11 = r12;
            r6 = 0;
            r15 = 0;
            r18 = r11;
            r14 = 0;
            if (!r20) { block = 293; continue; }
          case 154:
            r25 = r28[r9];
            r24 = r27[r6];
            r8 = r9;
            r13 = r10;
            r7 = r12;
            r1 = r11;
            r17 = r6;
            r2 = r13;
            r5 = r7;
            r3 = r1;
            r0 = r17;
            if (!(r25 === r24)) { block = 235; continue; }
            r4 = r1;
            if (!(r1 < r19)) { block = 203; continue; }
            r4 = r8;
          case 203:
            r1 = r13;
            if (!(r19 <= r7)) { block = 222; continue; }
            r7 = r8 - r7;
            r7 = r7 - r16;
            r1 = r13 + r7;
          case 222:
            r0 = r17 + r16;
            r2 = r1;
            r5 = r8;
            r3 = r4;
          case 235:
            r8 = r8 + r16;
            r24 = r28.length;
            r15 = r2;
            r18 = r3;
            r14 = r0;
            if (!(r8 < r24)) { block = 293; continue; }
            r24 = r27.length;
            r9 = r8;
            r10 = r2;
            r12 = r5;
            r11 = r3;
            r6 = r0;
            r15 = r10;
            r18 = r11;
            r14 = r6;
            if (r14 < r24) { block = 154; continue; }
          case 293:
            r24 = r27.length;
            r22 = r14 < r24;
            r21 = null;
            r20 = null;
            if (r22) { block = 323; continue; }
            r14 = 1000;
            r14 = r18 * r14;
            r20 = r14 + r15;
          case 323:
            if (r20 === r21) { block = 392; continue; }
            r25 = r23[1];
            r24 = r25.push;
            r23 = {option: null, prefix: null, score: null, index: null};
            r23.option = r26;
            r26 = r28.startsWith;
            r26 = Reflect.apply(r26, r28, [r27]);
            r14 = 1;
            if (!r26) { block = 368; continue; }
            r14 = 0;
          case 368:
            r26 = arg2;
            r23.prefix = r14;
            r23.score = r20;
            r23.index = r26;
            r23 = Reflect.apply(r24, r25, [r23]);
            r20 = void 0;
            return r20;
          case 392:
            r20 = void 0;
            return r20;
        }
      }
    }, env);
  }

  // F29400
  function make29400(env) {
    return H.capture(function fn29400(arg1, arg2) {
      var r0, r1, r2, r3, r4;
      r2 = arg1;
      r1 = arg2;
      r3 = r2.prefix;
      r0 = r1.prefix;
      r0 = r3 - r0;
      if (!(r0)) {
        r4 = r2.score;
        r3 = r1.score;
        r0 = r4 - r3;
      }
      if (!(r0)) {
        r2 = r2.index;
        r1 = r1.index;
        r0 = r2 - r1;
      }
      return r0;
    }, env);
  }

  // F29401
  function make29401(env) {
    return H.capture(function fn29401(arg1) {
      return arg1.option;
    }, env);
  }

  return make2873(void 0);
};
