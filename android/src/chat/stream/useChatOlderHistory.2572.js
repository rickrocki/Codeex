// Metro 2572 · useChatOlderHistory
module.exports = function(H) {
  // F2573
  function make2573(env) {
    return H.capture(function module2572(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useChatOlderHistory = make17486(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[3] = imported3;
      return void 0;
    }, env);
  }

  // F17486 · useChatOlderHistory
  function make17486(env) {
    return H.capture(function useChatOlderHistory(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, step;
      r7 = env;
      r5 = H.scope(env);
      r6 = arg1;
      r15 = r6.api;
      r5[0] = r15;
      r14 = r6.sessionId;
      r5[1] = r14;
      r13 = r6.subagentAddress;
      r5[2] = r13;
      r16 = r6.messages;
      r5[3] = r16;
      r17 = r6.hasMore;
      r5[4] = r17;
      r10 = r6.setMessages;
      r5[5] = r10;
      r9 = r6.setHasMore;
      r5[6] = r9;
      r12 = r6.olderPoolRef;
      r5[7] = r12;
      r11 = r6.olderPoolEndRef;
      r5[8] = r11;
      r1 = void 0;
      r5[9] = r1;
      r5[10] = r1;
      r5[11] = r1;
      r5[12] = r1;
      r5[13] = r1;
      r8 = r7[3];
      r6 = r8.useState;
      r4 = false;
      r6 = Reflect.apply(r6, r1, [r4]);
      r20 = r6;
      r18 = H.begin(r20);
      r6 = r20;
      step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
      r6 = r18;
      r2 = r6 === r1;
      r6 = void 0;
      if (!(r2)) {
        r6 = r19;
      }
      r19 = void 0;
      if (!(r2)) {
        step = H.next(r18); if (step) { r20 = step.value; } else { r18 = r20 = void 0; };
        r21 = r18;
        r3 = r21 === r1;
        r19 = void 0;
        r2 = r3;
        if (!(r3)) {
          r19 = r20;
          r2 = r3;
        }
      }
      r5[9] = r19;
      if (!(r2)) {
        H.close(r18, false);
      }
      r18 = r8.useRef;
      r18 = Reflect.apply(r18, r1, [r4]);
      r5[10] = r18;
      r18 = r8.useRef;
      r18 = Reflect.apply(r18, r1, [r1]);
      r5[11] = r18;
      r18 = r8.useRef;
      r18 = Reflect.apply(r18, r1, [r1]);
      r5[12] = r18;
      r18 = r8.useRef;
      r0 = 0;
      r18 = Reflect.apply(r18, r1, [r0]);
      r5[13] = r18;
      r20 = r8.useEffect;
      r19 = [];
      r19[0] = r14;
      r18 = make27894(r5);
      r18 = Reflect.apply(r20, r1, [r18, r19]);
      r8 = r8.useCallback;
      r7 = r7[2];
      r7 = r7.default;
      r5 = make27895(r5);
      r7 = Reflect.apply(r7, r1, [r5]);
      r5 = [];
      r5[0] = r17;
      r5[1] = r16;
      r5[2] = r15;
      r5[3] = r14;
      r5[4] = r13;
      r5[5] = r12;
      r5[6] = r11;
      r5[7] = r10;
      r5[8] = r9;
      r7 = Reflect.apply(r8, r1, [r7, r5]);
      r5 = {loadOlder: null, loadingOlder: null};
      r5.loadOlder = r7;
      r5.loadingOlder = r6;
      return r5;
    }, env);
  }

  // F27894
  function make27894(env) {
    return H.capture(function fn27894() {
      const value = env[11];
      value.current = void 0;
      const value2 = env[12];
      value2.current = void 0;
      const value3 = env[10];
      value3.current = false;
      const value4 = env[9];
      value4(false);
      return make34520(env);
    }, env);
  }

  // F27895
  function make27895(env) {
    return H.capture(function fn27895() {
      const scope = H.scope(env);
      scope[8] = 0;
      scope[9] = 0;
      scope[6] = 0;
      return H.generator(make34521(scope));
    }, env);
  }

  // F34520
  function make34520(env) {
    return H.capture(function fn34520() {
      const value = env[13];
      const get_current = value.current;
      const value2 = get_current + 1;
      value.current = value2;
      return void 0;
    }, env);
  }

  // F34521 · ?anon_0_
  function make34521(env) {
    return H.capture(function fn34521() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[9];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1886; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r24 = r2;
              r7 = 3;
              r5 = 1;
              r23 = 6;
              r22 = 0;
              r21 = globalThis;
              r20 = void 0;
              r19 = false;
              r18 = 5;
              r17 = "iterator.next() did not return an object";
              r16 = Symbol;
              r15 = "iterator is not an object";
              r14 = true;
              r13 = env.p;
              r12 = 4;
              r11 = "iterator.return() did not return an object";
              r10 = "return";
              r9 = "iterator.throw() did not return an object";
              r8 = "throw";
              if (r24 === r7) { block = 1852; continue; }
            case 99:
              handler = 1791;
              r2 = r4;
              r1[9] = r4;
              r24 = r1[8];
              if (r22 === r24) { block = 1019; continue; }
              if (r5 === r24) { block = 968; continue; }
              if (r4 === r24) { block = 955; continue; }
              if (r7 === r24) { block = 788; continue; }
              if (r12 === r24) { block = 498; continue; }
              if (r18 === r24) { block = 264; continue; }
              r36 = r1[3];
              r26 = r1[7];
              r6 = r26;
              r1[6] = r4;
              r35 = r8;
              r25 = H.method(r36, r35);
              if (r25 === r20) { block = 224; continue; }
              r24 = r1[3];
              r24 = Reflect.apply(r25, r24, [r26]);
              r36 = r24;
              r35 = r9;
              r25 = H.verify(r36, r35);
              r25 = r24.done;
              if (r25) { block = 215; continue; }
              r1[8] = r18;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              return r24;
            case 215:
              handler = 1791;
              r1[1] = r24;
              block = 1501; continue;
            case 224:
              handler = 1791;
              r36 = r1[3];
              r35 = r10;
              r25 = H.method(r36, r35);
              if (r25 === r20) { block = 254; continue; }
              r24 = r1[3];
              r36 = Reflect.apply(r25, r24, []);
              r35 = r11;
              r24 = H.verify(r36, r35);
            case 254:
              handler = 1791;
              r36 = "yield* delegate must have a .throw() method";
              r24 = H.invalid(r36);
            case 264:
              handler = 1791;
              r1[6] = r7;
              if (r3 === r5) { block = 489; continue; }
              r1[0] = r0;
              if (r3 === r4) { block = 295; continue; }
              r1[6] = r4;
              r28 = r0;
              block = 1453; continue;
            case 295:
              handler = 1791;
              r1[0] = r0;
              r1[6] = r4;
              r36 = r1[3];
              r35 = r10;
              r26 = H.method(r36, r35);
              if (r26 === r20) { block = 428; continue; }
              r25 = r1[3];
              r24 = r1[0];
              r24 = Reflect.apply(r26, r25, [r24]);
              r36 = r24;
              r35 = r11;
              r25 = H.verify(r36, r35);
              r25 = r24.done;
              if (r25) { block = 362; continue; }
              r1[8] = r18;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              return r24;
            case 362:
              handler = 1791;
              r25 = r24.value;
              r1[6] = r22;
              r24 = r1[4];
              r24 = r24[1];
              r24 = Reflect.apply(r24, r20, []);
              if (!r24) { block = 409; continue; }
              r24 = r1[5];
              r26 = r24[10];
              r26.current = r19;
              r24 = r24[9];
              r24 = Reflect.apply(r24, r20, [r19]);
            case 409:
              handler = 1791;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r24 = {value: null, done: true};
              r24.value = r25;
              return r24;
            case 428:
              handler = 1791;
              r1[6] = r22;
              r24 = r1[4];
              r24 = r24[1];
              r24 = Reflect.apply(r24, r20, []);
              if (!r24) { block = 470; continue; }
              r24 = r1[5];
              r25 = r24[10];
              r25.current = r19;
              r24 = r24[9];
              r24 = Reflect.apply(r24, r20, [r19]);
            case 470:
              handler = 1791;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r24 = {value: null, done: true};
              r24.value = r0;
              return r24;
            case 489:
              handler = 1791;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 498:
              handler = 1791;
              if (r3 === r5) { block = 779; continue; }
              if (r3 === r4) { block = 718; continue; }
              r24 = r1[4];
              r24 = r24[1];
              r24 = Reflect.apply(r24, r20, []);
              if (r24) { block = 588; continue; }
              r1[6] = r22;
              r24 = r1[4];
              r24 = r24[1];
              r24 = Reflect.apply(r24, r20, []);
              if (!r24) { block = 569; continue; }
              r24 = r1[5];
              r25 = r24[10];
              r25.current = r19;
              r24 = r24[9];
              r24 = Reflect.apply(r24, r20, [r19]);
            case 569:
              handler = 1791;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r24 = {value: void 0, done: true};
              return r24;
            case 588:
              handler = 1791;
              r24 = r1[4];
              r25 = r1[5];
              r27 = r25[5];
              r26 = make37655(r24);
              r26 = Reflect.apply(r27, r20, [r26]);
              r25 = r25[6];
              r24 = r24[4];
              r24 = r24.rest;
              r24 = r24.length;
              r24 = r24 > r22;
              if (r24) { block = 652; continue; }
              r26 = r1[5];
              r26 = r26[8];
              r26 = r26.current;
              r24 = !r26;
            case 652:
              handler = 1791;
              r24 = Reflect.apply(r25, r20, [r24]);
              r1[6] = r22;
              r24 = r1[4];
              r24 = r24[1];
              r24 = Reflect.apply(r24, r20, []);
              if (!r24) { block = 699; continue; }
              r24 = r1[5];
              r25 = r24[10];
              r25.current = r19;
              r24 = r24[9];
              r24 = Reflect.apply(r24, r20, [r19]);
            case 699:
              handler = 1791;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r24 = {value: void 0, done: true};
              return r24;
            case 718:
              handler = 1791;
              r1[6] = r22;
              r24 = r1[4];
              r24 = r24[1];
              r24 = Reflect.apply(r24, r20, []);
              if (!r24) { block = 760; continue; }
              r24 = r1[5];
              r25 = r24[10];
              r25.current = r19;
              r24 = r24[9];
              r24 = Reflect.apply(r24, r20, [r19]);
            case 760:
              handler = 1791;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r24 = {value: null, done: true};
              r24.value = r0;
              return r24;
            case 779:
              handler = 1791;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 788:
              handler = 1791;
              if (r3 === r5) { block = 946; continue; }
              if (r3 === r4) { block = 885; continue; }
              r24 = r1[4];
              r25 = r1[5];
              r26 = r25.p;
              r27 = r26[0];
              r26 = r26[1];
              r26 = r26[4];
              r26 = Reflect.apply(r27, r20, [r26]);
              r27 = r26.prefetchAttachmentDims;
              r26 = r25[0];
              r25 = r25[1];
              r24 = r24[4];
              r24 = r24.items;
              r25 = Reflect.apply(r27, r20, [r26, r25, r24]);
              r1[8] = r12;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r24 = {value: null, done: false};
              r24.value = r25;
              return r24;
            case 885:
              handler = 1791;
              r1[6] = r22;
              r24 = r1[4];
              r24 = r24[1];
              r24 = Reflect.apply(r24, r20, []);
              if (!r24) { block = 927; continue; }
              r24 = r1[5];
              r25 = r24[10];
              r25.current = r19;
              r24 = r24[9];
              r24 = Reflect.apply(r24, r20, [r19]);
            case 927:
              handler = 1791;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r24 = {value: null, done: true};
              r24.value = r0;
              return r24;
            case 946:
              handler = 1791;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 955:
              handler = 1791;
              r6 = r1[7];
              r1[6] = r5;
              block = 1547; continue;
            case 968:
              handler = 1791;
              r25 = r1[4];
              r24 = r1[7];
              r6 = r24;
              r1[6] = r22;
              r25 = r25[1];
              r25 = Reflect.apply(r25, r20, []);
              if (!r25) { block = 1017; continue; }
              r25 = r1[5];
              r26 = r25[10];
              r26.current = r19;
              r25 = r25[9];
              r25 = Reflect.apply(r25, r20, [r19]);
            case 1017:
              handler = 1791;
              throw r24;
            case 1019:
              handler = 1791;
              if (r3 === r5) { block = 1782; continue; }
              if (r3 === r4) { block = 1763; continue; }
              r1[5] = r13;
              r29 = H.scope(r13);
              r1[4] = r29;
              r29[0] = r20;
              r29[1] = r20;
              r29[2] = r20;
              r29[3] = r20;
              r29[4] = r20;
              r29[5] = r20;
              r29[6] = r20;
              r24 = r13[10];
              r24 = r24.current;
              if (r24) { block = 1744; continue; }
              r24 = r13[4];
              if (!r24) { block = 1744; continue; }
              r27 = r13[3];
              r24 = r27.length;
              if (r24 === r22) { block = 1744; continue; }
              r24 = r13[10];
              r24.current = r14;
              r24 = r13[9];
              r24 = Reflect.apply(r24, r20, [r14]);
              r24 = r13[13];
              r24 = r24.current;
              r29[0] = r24;
              r26 = make37653(r29);
              r29[1] = r26;
              r1[6] = r4;
              r24 = r13.p;
              r30 = r24[0];
              r25 = r24[1];
              r25 = r25[3];
              r25 = Reflect.apply(r30, r20, [r25]);
              r25 = r25.olderPageCursor;
              r31 = Reflect.apply(r25, r20, [r27]);
              r29[2] = r31;
              r25 = r13[12];
              r27 = r25.current;
              if (r27 === r20) { block = 1234; continue; }
              if (r31 === r20) { block = 1234; continue; }
              r27 = r25.current;
              if (!(r31 > r27)) { block = 1234; continue; }
              r27 = r13[11];
              r27.current = r20;
            case 1234:
              handler = 1791;
              r25.current = r31;
              r30 = r13[11];
              r27 = r30.current;
              r25 = r31;
              if (r27 === r20) { block = 1292; continue; }
              if (r31 === r20) { block = 1284; continue; }
              r33 = H.globalValue("Math");
              r32 = r33.min;
              r27 = r30.current;
              r27 = Reflect.apply(r32, r33, [r31, r27]);
              block = 1289; continue;
            case 1284:
              handler = 1791;
              r27 = r30.current;
            case 1289:
              handler = 1791;
              r25 = r27;
            case 1292:
              handler = 1791;
              r29[3] = r25;
              r27 = r24[0];
              r25 = r24[1];
              r25 = r25[3];
              r25 = Reflect.apply(r27, r20, [r25]);
              r30 = r25.takeOlderFromPool;
              r25 = r13[7];
              r27 = r25.current;
              r32 = r24[0];
              r24 = r24[1];
              r24 = r24[3];
              r24 = Reflect.apply(r32, r20, [r24]);
              r24 = r24.OLDER_PAGE_SIZE;
              r24 = Reflect.apply(r30, r20, [r27, r31, r24]);
              r29[4] = r24;
              r27 = r24.items;
              r27 = r27.length;
              if (r27 > r22) { block = 1679; continue; }
              r27 = make37656(r29);
              r29[5] = r27;
              r26 = Reflect.apply(r26, r20, []);
              if (!r26) { block = 1543; continue; }
            case 1398:
              handler = 1791;
              r26 = r1[4];
              r26 = r26[5];
              r27 = Reflect.apply(r26, r20, []);
              r26 = r16.iterator;
              r26 = r27[r26];
              r26 = Reflect.apply(r26, r27, []);
              r1[3] = r26;
              r36 = r26;
              r35 = r15;
              r27 = H.verify(r36, r35);
              r26 = r26.next;
              r1[2] = r26;
              r1[0] = r20;
              r28 = void 0;
            case 1453:
              handler = 1791;
              r27 = r1[2];
              r26 = r1[3];
              r26 = Reflect.apply(r27, r26, [r28]);
              r36 = r26;
              r35 = r17;
              r27 = H.verify(r36, r35);
              r1[1] = r26;
              r27 = r26.done;
              if (r27) { block = 1501; continue; }
              r1[8] = r18;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              return r26;
            case 1501:
              handler = 1791;
              r26 = r1[4];
              r27 = r1[1];
              r27 = r27.value;
              r26[6] = r27;
              r27 = r26[6];
              r26 = r1[4];
              if (r27) { block = 1608; continue; }
              r27 = r26[1];
              r27 = Reflect.apply(r27, r20, []);
              if (r27) { block = 1398; continue; }
            case 1543:
              handler = 1791;
              r1[6] = r5;
            case 1547:
              handler = 1791;
              r1[6] = r22;
              r27 = r1[4];
              r27 = r27[1];
              r27 = Reflect.apply(r27, r20, []);
              if (!r27) { block = 1589; continue; }
              r27 = r1[5];
              r28 = r27[10];
              r28.current = r19;
              r27 = r27[9];
              r27 = Reflect.apply(r27, r20, [r19]);
            case 1589:
              handler = 1791;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r27 = {value: void 0, done: true};
              return r27;
            case 1608:
              handler = 1791;
              r26 = r26[6];
              r27 = r26.v;
              r1[6] = r22;
              r26 = r1[4];
              r26 = r26[1];
              r26 = Reflect.apply(r26, r20, []);
              if (!r26) { block = 1660; continue; }
              r26 = r1[5];
              r28 = r26[10];
              r28.current = r19;
              r26 = r26[9];
              r26 = Reflect.apply(r26, r20, [r19]);
            case 1660:
              handler = 1791;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r26 = {value: null, done: true};
              r26.value = r27;
              return r26;
            case 1679:
              handler = 1791;
              r24 = r24.rest;
              r25.current = r24;
              r26 = H.globalValue("Promise");
              r25 = void 0;
              r36 = make37654(r20);
              r37 = r25;
              r24 = Reflect.construct(r26, [r36]);
              r1[8] = r7;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r25 = H.isObject(r24) ? r24 : r25;
              r24 = {value: null, done: false};
              r24.value = r25;
              return r24;
            case 1744:
              handler = 1791;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r24 = {value: void 0, done: true};
              return r24;
            case 1763:
              handler = 1791;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r24 = {value: null, done: true};
              r24.value = r0;
              return r24;
            case 1782:
              handler = 1791;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 1791:
              handler = -1;
              r24 = caught;
              r6 = r24;
              r1[7] = r24;
              r24 = r1[6];
              if (r22 === r24) { block = 1843; continue; }
              if (r5 === r24) { block = 1834; continue; }
              if (r4 === r24) { block = 1825; continue; }
              r1[8] = r23;
              block = 99; continue;
            case 1825:
              handler = -1;
              r1[8] = r4;
              block = 99; continue;
            case 1834:
              handler = -1;
              r1[8] = r5;
              block = 99; continue;
            case 1843:
              handler = -1;
              r2 = r7;
              r1[9] = r7;
              throw r6;
            case 1852:
              handler = -1;
              if (r3 === r5) { block = 1884; continue; }
              if (r3 === r4) { block = 1872; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1872:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1884:
              handler = -1;
              throw r0;
            case 1886:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
              r36 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r36);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37653 · current
  function make37653(env) {
    return H.capture(function current() {
      const get_p = env.p;
      const value = get_p[13];
      const get_current = value.current;
      const value2 = env[0];
      return get_current === value2;
    }, env);
  }

  // F37654
  function make37654(env) {
    return H.capture(function fn37654(arg1) {
      const global_setTimeout = H.globalValue("setTimeout");
      global_setTimeout(arg1, 0);
      return void 0;
    }, env);
  }

  // F37655
  function make37655(env) {
    return H.capture(function fn37655(arg1) {
      const value = env.p.p;
      const value2 = value[0];
      const value3 = value[1];
      const value4 = value3[5];
      const value5 = value2(value4);
      const get_upsertMessagesMany = value5.upsertMessagesMany;
      const value6 = env[4];
      const get_items = value6.items;
      return get_upsertMessagesMany(arg1, get_items);
    }, env);
  }

  // F37656 · _loop
  function make37656(env) {
    return H.capture(function _loop() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make38659(scope));
    }, env);
  }

  // F38659 · _loop
  function make38659(env) {
    return H.capture(function _loop() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1173; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 1136; continue; }
              handler = 1125;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r10 = 0;
              if (r10 === r7) { block = 953; continue; }
              r5 = 1;
              if (r5 === r7) { block = 767; continue; }
              if (r4 === r7) { block = 128; continue; }
              if (r3 === r5) { block = 119; continue; }
              if (r3 === r4) { block = 100; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 100:
              handler = 1125;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 119:
              handler = 1125;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 128:
              handler = 1125;
              if (r3 === r5) { block = 758; continue; }
              if (r3 === r4) { block = 739; continue; }
              r7 = r1[3];
              r8 = r7[1];
              r7 = void 0;
              r8 = Reflect.apply(r8, r7, []);
              if (r8) { block = 188; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r9 = {v: void 0};
              r8 = {value: null, done: true};
              r8.value = r9;
              return r8;
            case 188:
              handler = 1125;
              r9 = r1[2];
              r8 = r1[3];
              r8 = r8.p;
              r12 = r8[5];
              r11 = make39105(r9);
              r11 = Reflect.apply(r12, r7, [r11]);
              r11 = r8[6];
              r8 = r9[0];
              r8 = r8.hasMore;
              r8 = Reflect.apply(r11, r7, [r8]);
              r8 = globalThis;
              r12 = H.globalValue("Number");
              r11 = r12.isSafeInteger;
              r9 = r9[0];
              r9 = r9.oldestSeq;
              r9 = Reflect.apply(r11, r12, [r9]);
              if (!r9) { block = 301; continue; }
              r9 = r1[2];
              r9 = r9[0];
              r11 = r9.oldestSeq;
              r1[1] = r11;
              r9 = null;
              if (!(r11 == r9)) { block = 293; continue; }
              r1[1] = r10;
            case 293:
              handler = 1125;
              r9 = r1[1];
              if (r9 > r10) { block = 352; continue; }
            case 301:
              handler = 1125;
              r9 = r1[2];
              r10 = r1[3];
              r10 = r10.p.p;
              r11 = r10[0];
              r10 = r10[1];
              r10 = r10[3];
              r10 = Reflect.apply(r11, r7, [r10]);
              r10 = r10.olderPageCursor;
              r9 = r9[0];
              r9 = r9.items;
              r9 = Reflect.apply(r10, r7, [r9]);
              block = 366; continue;
            case 352:
              handler = 1125;
              r10 = r1[2];
              r10 = r10[0];
              r9 = r10.oldestSeq;
            case 366:
              handler = 1125;
              r12 = r1[2];
              r12[1] = r9;
              r9 = r12[1];
              r10 = r9 !== r7;
              if (!r10) { block = 415; continue; }
              r11 = r1[3];
              r9 = r11[3];
              r9 = r9 === r7;
              if (r9) { block = 412; continue; }
              r12 = r12[1];
              r11 = r11[3];
              r9 = r12 < r11;
            case 412:
              handler = 1125;
              r10 = r9;
            case 415:
              handler = 1125;
              r9 = r1[2];
              r9[2] = r10;
              r10 = r9[2];
              if (!r10) { block = 452; continue; }
              r10 = r1[3];
              r10 = r10.p;
              r10 = r10[11];
              r9 = r9[1];
              r10.current = r9;
            case 452:
              handler = 1125;
              r9 = r1[2];
              r10 = r1[3];
              r10 = r10.p.p;
              r11 = r10[0];
              r10 = r10[1];
              r10 = r10[3];
              r10 = Reflect.apply(r11, r7, [r10]);
              r11 = r10.olderPageCursor;
              r10 = r9[0];
              r10 = r10.items;
              r10 = Reflect.apply(r11, r7, [r10]);
              r9[3] = r10;
              r9 = r9[3];
              if (r9 === r7) { block = 574; continue; }
              r9 = r1[3];
              r10 = r9.p;
              r10 = r10[12];
              r13 = r9[2];
              if (r13 === r7) { block = 560; continue; }
              r9 = r1[2];
              r12 = H.globalValue("Math");
              r11 = r12.min;
              r9 = r9[3];
              r9 = Reflect.apply(r11, r12, [r13, r9]);
              block = 568; continue;
            case 560:
              handler = 1125;
              r11 = r1[2];
              r9 = r11[3];
            case 568:
              handler = 1125;
              r10.current = r9;
            case 574:
              handler = 1125;
              r9 = r1[2];
              r10 = r9[0];
              r12 = r10.items;
              r11 = r12.some;
              r10 = r9.p;
              r10 = make39106(r10);
              r10 = Reflect.apply(r11, r12, [r10]);
              r9[4] = r10;
              r9 = r9[4];
              if (r9) { block = 710; continue; }
              r9 = r1[2];
              r9 = r9[0];
              r9 = r9.hasMore;
              if (!r9) { block = 710; continue; }
              r9 = r1[2];
              r10 = r9[2];
              if (!r10) { block = 710; continue; }
              r10 = r1[3];
              r9 = r9[1];
              r10[3] = r9;
              r9 = H.globalValue("Promise");
              r8 = void 0;
              r18 = make39107(r7);
              r19 = r8;
              r7 = Reflect.construct(r9, [r18]);
              r1[4] = r6;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r8 = H.isObject(r7) ? r7 : r8;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 710:
              handler = 1125;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r8 = {v: void 0};
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 739:
              handler = 1125;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 758:
              handler = 1125;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 767:
              handler = 1125;
              if (r3 === r5) { block = 944; continue; }
              if (r3 === r4) { block = 925; continue; }
              r8 = r1[2];
              r7 = r1[3];
              r8[0] = r0;
              r7 = r7[1];
              r11 = void 0;
              r7 = Reflect.apply(r7, r11, []);
              if (r7) { block = 835; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r8 = {v: void 0};
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 835:
              handler = 1125;
              r7 = r1[2];
              r8 = r1[3];
              r9 = r8.p.p;
              r10 = r9[0];
              r9 = r9[1];
              r9 = r9[4];
              r9 = Reflect.apply(r10, r11, [r9]);
              r10 = r9.prefetchAttachmentDims;
              r8 = r8.p;
              r9 = r8[0];
              r8 = r8[1];
              r7 = r7[0];
              r7 = r7.items;
              r7 = Reflect.apply(r10, r11, [r9, r8, r7]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 925:
              handler = 1125;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 944:
              handler = 1125;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 953:
              handler = 1125;
              r5 = 1;
              if (r3 === r5) { block = 1116; continue; }
              if (r3 === r4) { block = 1097; continue; }
              r8 = env.p;
              r1[3] = r8;
              r7 = H.scope(r8);
              r1[2] = r7;
              r12 = void 0;
              r7[0] = r12;
              r7[1] = r12;
              r7[2] = r12;
              r7[3] = r12;
              r7[4] = r12;
              r7 = r8.p;
              r11 = r7[0];
              r10 = r11.messages;
              r9 = r7[1];
              r8 = r8[3];
              r13 = r7[2];
              r1[0] = r13;
              r7 = null;
              if (!(r13 == r7)) { block = 1049; continue; }
              r1[0] = r12;
            case 1049:
              handler = 1125;
              r14 = r1[0];
              r19 = r11;
              r18 = r9;
              r17 = r8;
              r16 = void 0;
              r15 = void 0;
              r7 = Reflect.apply(r10, r19, [r18, r17, r16, r15, r14]);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 1097:
              handler = 1125;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1116:
              handler = 1125;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 1125:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 1136:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 1171; continue; }
              if (r3 === r4) { block = 1159; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1159:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1171:
              handler = -1;
              throw r0;
            case 1173:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r18 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r18);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F39105
  function make39105(env) {
    return H.capture(function fn39105(arg1) {
      const value = env.p.p.p;
      const value2 = value[0];
      const value3 = value[1];
      const value4 = value3[6];
      const value5 = value2(value4);
      const get_applyToolResultPatches = value5.applyToolResultPatches;
      const value6 = value3[5];
      const value7 = value2(value6);
      const get_upsertMessagesMany = value7.upsertMessagesMany;
      const value8 = env[0];
      const get_items = value8.items;
      const get_map = get_items.map;
      const value9 = value3[6];
      const value10 = value2(value9);
      const get_normalizeStructuralItem = value10.normalizeStructuralItem;
      const value11 = Reflect.apply(get_map, get_items, [get_normalizeStructuralItem]);
      const value12 = get_upsertMessagesMany(arg1, value11);
      const value13 = env[0];
      const get_toolResults = value13.toolResults;
      return get_applyToolResultPatches(value12, get_toolResults);
    }, env);
  }

  // F39106
  function make39106(env) {
    return H.capture(function fn39106(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg1;
      r3 = globalThis;
      r6 = H.globalValue("Number");
      r5 = r6.isSafeInteger;
      r3 = r4.seq;
      r3 = Reflect.apply(r5, r6, [r3]);
      if (r3) {
        r5 = r4.seq;
        r0 = 0;
        r3 = r5 > r0;
      }
      if (r3) {
        r5 = env;
        r5 = r5[2];
        r1 = void 0;
        r1 = r5 === r1;
        if (!(r1)) {
          r4 = r4.seq;
          r1 = r4 < r5;
        }
        r3 = r1;
      }
      return r3;
    }, env);
  }

  // F39107
  function make39107(env) {
    return H.capture(function fn39107(arg1) {
      const global_setTimeout = H.globalValue("setTimeout");
      global_setTimeout(arg1, 0);
      return void 0;
    }, env);
  }

  return make2573(void 0);
};
