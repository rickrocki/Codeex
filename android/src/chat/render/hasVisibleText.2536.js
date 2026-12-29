// Metro 2536 · hasVisibleText
module.exports = function(H) {
  // F2537
  function make2537(env) {
    return H.capture(function module2536(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_hasVisibleText = make17304(scope);
      scope[4] = fn_hasVisibleText;
      scope[7] = make17306(void 0);
      scope[10] = make17307(scope);
      scope[11] = make17308(void 0);
      scope[12] = make17309(void 0);
      scope[13] = make17310(scope);
      scope[17] = make17311(scope);
      scope[19] = make17312(scope);
      scope[20] = make17313(void 0);
      scope[21] = make17315(scope);
      scope[22] = make17316(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.buildRenderRows = make17314(scope);
      exports.hasVisibleText = fn_hasVisibleText;
      exports.withActionCards = make17305(void 0);
      const value2 = new RegExp("[\\u180E\\u200B-\\u200F\\u202A-\\u202E\\u2060-\\u2064\\uFEFF]", "g");
      scope[2] = value2;
      const value3 = new RegExp("[\\u180E\\u200B-\\u200F\\u202A-\\u202E\\u2060-\\u2064\\uFEFF]", "");
      scope[3] = value3;
      const global_Set = H.globalValue("Set");
      const value4 = ["compaction", "retry", "turn-error", "turn-aborted", "max-tokens", "command", "question-reply"];
      const value5 = Reflect.construct(global_Set, [value4]);
      const value6 = H.isObject(value5) ? value5 : void 0;
      scope[5] = value6;
      const global_Set2 = H.globalValue("Set");
      const value7 = ["turn-error", "turn-aborted", "max-tokens"];
      const value8 = Reflect.construct(global_Set2, [value7]);
      const value9 = H.isObject(value8) ? value8 : void 0;
      scope[6] = value9;
      const global_WeakMap = H.globalValue("WeakMap");
      const value10 = Reflect.construct(global_WeakMap, []);
      const value11 = H.isObject(value10) ? value10 : void 0;
      scope[8] = value11;
      const global_WeakMap2 = H.globalValue("WeakMap");
      const value12 = Reflect.construct(global_WeakMap2, []);
      const value13 = H.isObject(value12) ? value12 : void 0;
      scope[9] = value13;
      const global_WeakMap3 = H.globalValue("WeakMap");
      const value14 = Reflect.construct(global_WeakMap3, []);
      const value15 = H.isObject(value14) ? value14 : void 0;
      scope[14] = value15;
      const global_WeakMap4 = H.globalValue("WeakMap");
      const value16 = Reflect.construct(global_WeakMap4, []);
      const value17 = H.isObject(value16) ? value16 : void 0;
      scope[15] = value17;
      const global_WeakMap5 = H.globalValue("WeakMap");
      const value18 = Reflect.construct(global_WeakMap5, []);
      const value19 = H.isObject(value18) ? value18 : void 0;
      scope[16] = value19;
      const global_WeakMap6 = H.globalValue("WeakMap");
      const value20 = Reflect.construct(global_WeakMap6, []);
      const value21 = H.isObject(value20) ? value20 : void 0;
      scope[18] = value21;
      return void 0;
    }, env);
  }

  // F17304 · hasVisibleText
  function make17304(env) {
    return H.capture(function hasVisibleText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      if (!(!(typeof r4 === "string"))) {
        r1 = env;
        r3 = r1[3];
        r2 = r3.test;
        r2 = Reflect.apply(r2, r3, [r4]);
        if (!(r2)) {
          r2 = r4.trim;
          r3 = Reflect.apply(r2, r4, []);
          r2 = "";
          r0 = r3 !== r2;
          return r0;
        }
        r3 = r4.replace;
        r1 = r1[2];
        r2 = "";
        r3 = Reflect.apply(r3, r4, [r1, r2]);
        r1 = r3.trim;
        r1 = Reflect.apply(r1, r3, []);
        r0 = r1 !== r2;
        return r0;
      }
      r0 = false;
      return r0;
    }, env);
  }

  // F17305 · withActionCards
  function make17305(env) {
    return H.capture(function withActionCards(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = arguments[2];
              r17 = void 0;
              if (!(r2 === r17)) { block = 11; continue; }
              r2 = false;
            case 11:
              handler = -1;
              r1 = H.scope(env);
              r0 = arg1;
              r12 = arg2;
              r4 = void 0;
              r24 = void 0;
              r23 = void 0;
              r22 = void 0;
              r21 = void 0;
              r1[0] = r17;
              r1[1] = r17;
              r16 = void 0;
              r15 = void 0;
              r14 = void 0;
              r13 = void 0;
              r5 = r12.size;
              r3 = 0;
              if (r5 === r3) { block = 926; continue; }
              r11 = globalThis;
              r5 = H.globalValue("Map");
              r6 = void 0;
              r33 = r6;
              r5 = Reflect.construct(r5, []);
              r5 = H.isObject(r5) ? r5 : r6;
              r6 = r0.entries;
              r6 = Reflect.apply(r6, r0, []);
              r20 = r6;
              r7 = H.begin(r20);
              r10 = "turn-tail";
              r19 = true;
              r18 = "turn-process";
              r9 = "turn-";
              r8 = "phase";
              r6 = "message";
            case 126:
              handler = -1;
              r25 = r20;
              step = H.next(r7); if (step) { r26 = step.value; } else { r7 = r26 = void 0; };
              r25 = r7;
              if (r25 === r17) { block = 466; continue; }
              handler = 459;
              r28 = r26;
              r25 = H.begin(r28);
              r26 = r28;
              step = H.next(r25); if (step) { r29 = step.value; } else { r25 = r29 = void 0; };
              r26 = r25;
              r26 = r26 === r17;
              r27 = void 0;
              if (r26) { block = 171; continue; }
              r27 = r29;
            case 171:
              handler = 459;
              r24 = r27;
              r27 = void 0;
              if (r26) { block = 204; continue; }
              step = H.next(r25); if (step) { r29 = step.value; } else { r25 = r29 = void 0; };
              r28 = r25;
              r28 = r28 === r17;
              r27 = void 0;
              r26 = r28;
              if (r28) { block = 204; continue; }
              r27 = r29;
              r26 = r28;
            case 204:
              handler = 459;
              r23 = r27;
              if (r26) { block = 213; continue; }
              H.close(r25, false);
            case 213:
              handler = 459;
              r25 = r23;
              r25 = r25.kind;
              if (r25 === r6) { block = 249; continue; }
              r25 = r23;
              r26 = r25.kind;
              r25 = void 0;
              if (r26 === r8) { block = 247; continue; }
              r26 = r23;
              r25 = r26.turn;
            case 247:
              handler = 459;
              block = 262; continue;
            case 249:
              handler = 459;
              r26 = r23;
              r26 = r26.item;
              r25 = r26.turn;
            case 262:
              handler = 459;
              r22 = r25;
              if (r25 === r17) { block = 454; continue; }
              r26 = r22;
              r4 = r26;
              r25 = r12.has;
              r25 = Reflect.apply(r25, r12, [r26]);
              if (r25) { block = 296; continue; }
              block = 126; continue;
            case 296:
              handler = 459;
              r26 = r5.get;
              r25 = r22;
              r25 = Reflect.apply(r26, r5, [r25]);
              r21 = r25;
              if (r25) { block = 369; continue; }
              r27 = {last: null, processId: null, running: false};
              r25 = r24;
              r27.last = r25;
              r26 = r22;
              r25 = H.globalValue("HermesInternal");
              r25 = r25.concat;
              r25 = Reflect.apply(r25, r9, [r26]);
              r27.processId = r25;
              r21 = r27;
              r25 = r5.set;
              r25 = Reflect.apply(r25, r5, [r26, r27]);
            case 369:
              handler = 459;
              r26 = r21;
              r25 = r24;
              r26.last = r25;
              r25 = r23;
              r25 = r25.kind;
              if (!(r25 === r18)) { block = 425; continue; }
              r26 = r21;
              r25 = r23;
              r27 = r25.running;
              r27 = r27 === r19;
              r26.running = r27;
              r25 = r25.id;
              r26.processId = r25;
            case 425:
              handler = 459;
              r25 = r23;
              r25 = r25.kind;
              if (!(r25 === r10)) { block = 449; continue; }
              r26 = r21;
              r25 = r24;
              r26.tail = r25;
            case 449:
              handler = 459;
              block = 126; continue;
            case 454:
              handler = 459;
              block = 126; continue;
            case 459:
              handler = -1;
              r6 = caught;
              H.close(r7, true);
              throw r6;
            case 466:
              handler = -1;
              r9 = void 0;
              if (!r2) { block = 486; continue; }
              r2 = arguments[3];
              r6 = null;
              if (!(r2 == r6)) { block = 483; continue; }
              r2 = r4;
            case 483:
              handler = -1;
              r9 = r2;
            case 486:
              handler = -1;
              r2 = H.globalValue("Map");
              r4 = void 0;
              r33 = r4;
              r2 = Reflect.construct(r2, []);
              r4 = H.isObject(r2) ? r2 : r4;
              r1[0] = r4;
              r2 = H.globalValue("Map");
              r6 = void 0;
              r33 = r6;
              r2 = Reflect.construct(r2, []);
              r2 = H.isObject(r2) ? r2 : r6;
              r1[1] = r2;
              r8 = r5;
              r6 = H.begin(r8);
              r7 = "turn-tail-";
              r5 = null;
            case 550:
              handler = -1;
              r18 = r8;
              step = H.next(r6); if (step) { r19 = step.value; } else { r6 = r19 = void 0; };
              r18 = r6;
              if (r18 === r17) { block = 888; continue; }
              handler = 881;
              r21 = r19;
              r18 = H.begin(r21);
              r19 = r21;
              step = H.next(r18); if (step) { r22 = step.value; } else { r18 = r22 = void 0; };
              r19 = r18;
              r19 = r19 === r17;
              r20 = void 0;
              if (r19) { block = 595; continue; }
              r20 = r22;
            case 595:
              handler = 881;
              r16 = r20;
              r20 = void 0;
              if (r19) { block = 628; continue; }
              step = H.next(r18); if (step) { r22 = step.value; } else { r18 = r22 = void 0; };
              r21 = r18;
              r21 = r21 === r17;
              r20 = void 0;
              r19 = r21;
              if (r21) { block = 628; continue; }
              r20 = r22;
              r19 = r21;
            case 628:
              handler = 881;
              r15 = r20;
              if (r19) { block = 637; continue; }
              H.close(r18, false);
            case 637:
              handler = 881;
              r18 = r15;
              r18 = r18.running;
              if (r18) { block = 876; continue; }
              r18 = r16;
              if (r18 === r9) { block = 876; continue; }
              r19 = r12.get;
              r18 = r16;
              r14 = Reflect.apply(r19, r12, [r18]);
              r18 = r15;
              r18 = r18.tail;
              r19 = void 0;
              if (r18 === r17) { block = 702; continue; }
              r18 = r15;
              r18 = r18.tail;
              r19 = r0[r18];
            case 702:
              handler = 881;
              r13 = r19;
              r20 = r19 == r5;
              r18 = void 0;
              if (r20) { block = 719; continue; }
              r18 = r19.kind;
            case 719:
              handler = 881;
              if (r18 === r10) { block = 803; continue; }
              r20 = r2.set;
              r21 = r15;
              r19 = r21.last;
              r18 = {kind: "turn-tail", id: null, turn: null, cards: null};
              r22 = r21.processId;
              r21 = H.globalValue("HermesInternal");
              r21 = r21.concat;
              r21 = Reflect.apply(r21, r7, [r22]);
              r18.id = r21;
              r21 = r16;
              r18.turn = r21;
              r22 = r14;
              r21 = [];
              r21[0] = r22;
              r18.cards = r21;
              r18 = Reflect.apply(r20, r2, [r19, r18]);
              block = 871; continue;
            case 803:
              handler = 881;
              r20 = r4.set;
              r18 = r15;
              r19 = r18.tail;
              r18 = {};
              r21 = r13;
              r32 = r18;
              r31 = r21;
              r22 = H.spread(r32, r31);
              r31 = r21.cards;
              r21 = [];
              r32 = r21;
              r30 = 0;
              r23 = H.append(r32, r31, r30);
              r22 = r14;
              H.own(r21, r23, r22, true);
              H.own(r18, "cards", r21);
              r18 = Reflect.apply(r20, r4, [r19, r18]);
            case 871:
              handler = 881;
              block = 550; continue;
            case 876:
              handler = 881;
              block = 550; continue;
            case 881:
              handler = -1;
              r5 = caught;
              H.close(r6, true);
              throw r5;
            case 888:
              handler = -1;
              r4 = r4.size;
              if (!(r4 === r3)) { block = 906; continue; }
              r2 = r2.size;
              if (r2 === r3) { block = 924; continue; }
            case 906:
              handler = -1;
              r2 = r0.flatMap;
              r1 = make27755(r1);
              r1 = Reflect.apply(r2, r0, [r1]);
              return r1;
            case 924:
              handler = -1;
              return r0;
            case 926:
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

  // F17306 · messageRowId
  function make17306(env) {
    return H.capture(function messageRowId(arg1) {
      var r0, r1, r2;
      r2 = arg1;
      r1 = r2.listKey;
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = r2.id;
      }
      return r1;
    }, env);
  }

  // F17307 · withUsage
  function make17307(env) {
    return H.capture(function withUsage(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r6 = arg2;
            r4 = r3.usage;
            r1 = true;
            if (r4 === r6) { block = 104; continue; }
            r1 = false;
            if (!r4) { block = 104; continue; }
            r1 = false;
            if (!r6) { block = 104; continue; }
            r7 = r4.uncachedInputTokens;
            r5 = r6.uncachedInputTokens;
            r0 = r7 === r5;
            if (!r0) { block = 63; continue; }
            r7 = r4.outputTokens;
            r5 = r6.outputTokens;
            r0 = r7 === r5;
          case 63:
            if (!r0) { block = 82; continue; }
            r7 = r4.cacheReadTokens;
            r5 = r6.cacheReadTokens;
            r0 = r7 === r5;
          case 82:
            if (!r0) { block = 101; continue; }
            r5 = r4.cacheWriteTokens;
            r4 = r6.cacheWriteTokens;
            r0 = r5 === r4;
          case 101:
            r1 = r0;
          case 104:
            if (r1) { block = 263; continue; }
            r12 = "";
            r1 = void 0;
            r9 = r12;
            if (r6 === r1) { block = 182; continue; }
            r19 = r6.uncachedInputTokens;
            r17 = r6.outputTokens;
            r15 = r6.cacheReadTokens;
            r13 = r6.cacheWriteTokens;
            r4 = globalThis;
            r4 = H.globalValue("HermesInternal");
            r5 = r4.concat;
            r4 = ",";
            r20 = r12;
            r18 = r4;
            r16 = r4;
            r14 = r4;
            r9 = Reflect.apply(r5, r20, [r19, r18, r17, r16, r15, r14, r13]);
          case 182:
            r4 = env;
            r8 = r4[9];
            r4 = r8.get;
            r4 = Reflect.apply(r4, r8, [r3]);
            if (!r4) { block = 211; continue; }
            r5 = r4.key;
            if (r5 === r9) { block = 256; continue; }
          case 211:
            r5 = {};
            r19 = r5;
            r18 = r3;
            r7 = H.spread(r19, r18);
            H.own(r5, "usage", r6);
            r7 = r8.set;
            r6 = {key: null, item: null};
            r6.key = r9;
            r6.item = r5;
            r6 = Reflect.apply(r7, r8, [r3, r6]);
            return r5;
          case 256:
            r4 = r4.item;
            return r4;
          case 263:
            return r3;
        }
      }
    }, env);
  }

  // F17308 · positiveUsage
  function make17308(env) {
    return H.capture(function positiveUsage(arg1) {
      var r0, r1, r2, r3;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            if (r3) { block = 10; continue; }
            r1 = void 0;
            return r1;
          case 10:
            r2 = r3.uncachedInputTokens;
            r0 = 0;
            if (r2 > r0) { block = 57; continue; }
            r2 = r3.outputTokens;
            if (r2 > r0) { block = 57; continue; }
            r2 = r3.cacheReadTokens;
            if (r2 > r0) { block = 57; continue; }
            r2 = r3.cacheWriteTokens;
            r1 = r2 > r0;
            r2 = void 0;
            if (!r1) { block = 60; continue; }
          case 57:
            r2 = r3;
          case 60:
            return r2;
        }
      }
    }, env);
  }

  // F17309 · addUsage
  function make17309(env) {
    return H.capture(function addUsage(arg1, arg2) {
      var r0, r1, r2, r3, r4;
      r2 = arg1;
      r1 = arg2;
      if (!(r1)) {
        return r2;
      }
      r0 = {uncachedInputTokens: null, outputTokens: null, cacheReadTokens: null, cacheWriteTokens: null};
      if (!(r2)) {
        r3 = r1.uncachedInputTokens;
        r0.uncachedInputTokens = r3;
        r3 = r1.outputTokens;
        r0.outputTokens = r3;
        r3 = r1.cacheReadTokens;
        r0.cacheReadTokens = r3;
        r3 = r1.cacheWriteTokens;
        r0.cacheWriteTokens = r3;
        return r0;
      }
      r4 = r2.uncachedInputTokens;
      r3 = r1.uncachedInputTokens;
      r3 = r4 + r3;
      r0.uncachedInputTokens = r3;
      r4 = r2.outputTokens;
      r3 = r1.outputTokens;
      r3 = r4 + r3;
      r0.outputTokens = r3;
      r4 = r2.cacheReadTokens;
      r3 = r1.cacheReadTokens;
      r3 = r4 + r3;
      r0.cacheReadTokens = r3;
      r2 = r2.cacheWriteTokens;
      r1 = r1.cacheWriteTokens;
      r1 = r2 + r1;
      r0.cacheWriteTokens = r1;
      return r0;
    }, env);
  }

  // F17310 · strippedAssistantItem
  function make17310(env) {
    return H.capture(function strippedAssistantItem(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = arg1;
      r1 = r5.images;
      if (!(r1)) {
        r1 = r5.unavailableImages;
        if (!(r1)) {
          r1 = r5.blocks;
          if (!(r1)) {
            return r5;
          }
        }
      }
      r1 = env;
      r4 = r1[8];
      r1 = r4.get;
      r1 = Reflect.apply(r1, r4, [r5]);
      if (!(r1)) {
        r2 = {};
        r7 = r2;
        r6 = r5;
        r3 = H.spread(r7, r6);
        r0 = void 0;
        H.own(r2, "images", r0);
        H.own(r2, "unavailableImages", r0);
        H.own(r2, "blocks", r0);
        r3 = r4.set;
        r3 = Reflect.apply(r3, r4, [r5, r2]);
        return r2;
      }
      return r1;
    }, env);
  }

  // F17311 · withTurnImages
  function make17311(env) {
    return H.capture(function withTurnImages(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = arguments[3];
            r0 = void 0;
            if (!(r9 === r0)) { block = 11; continue; }
            r9 = false;
          case 11:
            r2 = env;
            r7 = arg1;
            r5 = arg2;
            r3 = arg3;
            r4 = make27756(r2);
            r11 = Reflect.apply(r4, r0, [r5]);
            r10 = Reflect.apply(r4, r0, [r3]);
            r3 = arguments[4];
            r8 = Reflect.apply(r4, r0, [r3]);
            r6 = r2[15];
            r2 = r6.get;
            r2 = Reflect.apply(r2, r6, [r7]);
            if (!r2) { block = 106; continue; }
            r3 = r2.imageOnly;
            if (!(r3 === r9)) { block = 106; continue; }
            r3 = r2.images;
            if (!(r3 === r11)) { block = 106; continue; }
            r3 = r2.unavailable;
            if (!(r3 === r10)) { block = 106; continue; }
            r3 = r2.sources;
            if (r3 === r8) { block = 327; continue; }
          case 106:
            r3 = {};
            r17 = r3;
            r16 = r7;
            r4 = H.spread(r17, r16);
            if (r9) { block = 125; continue; }
            r4 = {};
            block = 184; continue;
          case 125:
            r5 = {id: null, listKey: void 0, text: "", blocks: null};
            r15 = r7.id;
            r12 = globalThis;
            r12 = H.globalValue("HermesInternal");
            r14 = r12.concat;
            r13 = "-images";
            r12 = "";
            r12 = Reflect.apply(r14, r12, [r15, r13]);
            r5.id = r12;
            r12 = [];
            r5.blocks = r12;
            r4 = r5;
          case 184:
            r17 = r3;
            r16 = r4;
            r4 = H.spread(r17, r16);
            if (r11) { block = 201; continue; }
            r4 = {};
            block = 214; continue;
          case 201:
            r5 = {images: null};
            r5.images = r11;
            r4 = r5;
          case 214:
            r17 = r3;
            r16 = r4;
            r4 = H.spread(r17, r16);
            if (r10) { block = 231; continue; }
            r4 = {};
            block = 244; continue;
          case 231:
            r5 = {unavailableImages: null};
            r5.unavailableImages = r10;
            r4 = r5;
          case 244:
            r17 = r3;
            r16 = r4;
            r4 = H.spread(r17, r16);
            if (r8) { block = 261; continue; }
            r4 = {};
            block = 274; continue;
          case 261:
            r5 = {imageSources: null};
            r5.imageSources = r8;
            r4 = r5;
          case 274:
            r17 = r3;
            r16 = r4;
            r4 = H.spread(r17, r16);
            r5 = r6.set;
            r4 = {images: null, unavailable: null, imageOnly: null, sources: null, item: null};
            r4.images = r11;
            r4.unavailable = r10;
            r4.imageOnly = r9;
            r4.sources = r8;
            r4.item = r3;
            r4 = Reflect.apply(r5, r6, [r7, r4]);
            return r3;
          case 327:
            r2 = r2.item;
            return r2;
        }
      }
    }, env);
  }

  // F17312 · withImageRowItem
  function make17312(env) {
    return H.capture(function withImageRowItem(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            r5 = r2.images;
            r0 = null;
            if (!(r5 == r0)) { block = 21; continue; }
            r5 = r2.unavailableImages;
          case 21:
            if (r5) { block = 26; continue; }
            return r2;
          case 26:
            r1 = env;
            r4 = r1[18];
            r1 = r4.get;
            r1 = Reflect.apply(r1, r4, [r5]);
            if (!r1) { block = 94; continue; }
            r6 = r1.images;
            r3 = r2.images;
            if (!(r6 === r3)) { block = 94; continue; }
            r6 = r1.unavailableImages;
            r3 = r2.unavailableImages;
            if (!(r6 === r3)) { block = 94; continue; }
            r6 = r1.imageSources;
            r3 = r2.imageSources;
            if (r6 === r3) { block = 107; continue; }
          case 94:
            r3 = r4.set;
            r3 = Reflect.apply(r3, r4, [r5, r2]);
            return r2;
          case 107:
            return r1;
        }
      }
    }, env);
  }

  // F17313 · withCommandSummary
  function make17313(env) {
    return H.capture(function withCommandSummary(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = arg1;
            r3 = arg2;
            if (r3) { block = 11; continue; }
            return r1;
          case 11:
            r2 = r1.shadowedItemCount;
            r0 = null;
            if (r2 == r0) { block = 33; continue; }
            r2 = r1.shadowedTokenCount;
            if (!(r2 == r0)) { block = 65; continue; }
          case 33:
            r2 = r1.compactionFallbackSummary;
            if (r2 === r3) { block = 63; continue; }
            r2 = {};
            r6 = r2;
            r5 = r1;
            r4 = H.spread(r6, r5);
            H.own(r2, "compactionFallbackSummary", r3);
            return r2;
          case 63:
            return r1;
          case 65:
            return r1;
        }
      }
    }, env);
  }

  // F17314 · buildRenderRows
  function make17314(env) {
    return H.capture(function buildRenderRows(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r11 = arguments[2];
              r3 = void 0;
              if (!(r11 === r3)) { block = 13; continue; }
              r11 = [];
            case 13:
              handler = -1;
              r6 = H.scope(env);
              r6[0] = r11;
              r5 = arguments[3];
              if (!(r5 === r3)) { block = 29; continue; }
              r5 = false;
            case 29:
              handler = -1;
              r8 = arguments[4];
              if (!(r8 === r3)) { block = 59; continue; }
              r0 = globalThis;
              r0 = H.globalValue("Map");
              r1 = void 0;
              r29 = r1;
              r0 = Reflect.construct(r0, []);
              r8 = H.isObject(r0) ? r0 : r1;
            case 59:
              handler = -1;
              r1 = env;
              r6[1] = r8;
              r0 = arguments[5];
              if (!(r0 === r3)) { block = 96; continue; }
              r4 = r1[0];
              r2 = r1[1];
              r2 = r2[0];
              r2 = Reflect.apply(r4, r3, [r2]);
              r0 = r2.sourceTailText;
            case 96:
              handler = -1;
              r6[2] = r0;
              r9 = arguments[6];
              if (!(r9 === r3)) { block = 130; continue; }
              r2 = r1[0];
              r0 = r1[1];
              r0 = r0[1];
              r0 = Reflect.apply(r2, r3, [r0]);
              r9 = r0.EMPTY_TURN_FACTS;
            case 130:
              handler = -1;
              r12 = arg1;
              r4 = arguments[8];
              r6[3] = r4;
              r6[5] = r3;
              r6[6] = r3;
              r6[7] = r3;
              r6[8] = r3;
              r6[9] = r3;
              r6[10] = r3;
              r6[11] = r3;
              r6[12] = r3;
              r6[13] = r3;
              r6[14] = r3;
              r6[15] = r3;
              r23 = void 0;
              r22 = void 0;
              r6[16] = r3;
              r21 = void 0;
              r20 = void 0;
              r6[17] = r3;
              r16 = void 0;
              r14 = void 0;
              r6[18] = r3;
              r6[19] = r3;
              r6[20] = r3;
              r6[21] = r3;
              r6[22] = r3;
              r6[23] = r3;
              r6[24] = r3;
              r6[25] = r3;
              r6[26] = r3;
              r6[27] = r3;
              r6[28] = r3;
              r6[29] = r3;
              r6[30] = r3;
              r6[31] = r3;
              r6[32] = r3;
              r6[33] = r3;
              r6[34] = r3;
              r6[35] = r3;
              r6[36] = r3;
              r6[37] = r3;
              r6[38] = r3;
              r6[39] = r3;
              r6[40] = r3;
              r6[41] = r3;
              r6[42] = r3;
              r6[43] = r3;
              r17 = void 0;
              r6[44] = r3;
              r6[45] = r3;
              r15 = void 0;
              r0 = [];
              r6[4] = r0;
              r10 = r1[0];
              r2 = r1[1];
              r7 = r2[1];
              r7 = Reflect.apply(r10, r3, [r7]);
              r7 = r7.turnFactsByTurnOf;
              r7 = Reflect.apply(r7, r3, [r12, r9]);
              r6[5] = r7;
              r7 = r2[2];
              r7 = Reflect.apply(r10, r3, [r7]);
              r7 = r7.turnLifecyclesOf;
              r9 = Reflect.apply(r7, r3, [r12]);
              r6[6] = r9;
              r7 = r2[3];
              r7 = Reflect.apply(r10, r3, [r7]);
              r7 = r7.mergePresented;
              r2 = r2[3];
              r2 = Reflect.apply(r10, r3, [r2]);
              r2 = r2.presentedFromMessages;
              r2 = Reflect.apply(r2, r3, [r12]);
              r2 = Reflect.apply(r7, r3, [r2, r8]);
              r6[7] = r2;
              r7 = null;
              r6[8] = r7;
              r2 = false;
              r6[12] = r2;
              r6[13] = r7;
              r6[14] = r7;
              r13 = globalThis;
              r2 = H.globalValue("Map");
              r8 = void 0;
              r29 = r8;
              r2 = Reflect.construct(r2, []);
              r18 = H.isObject(r2) ? r2 : r8;
              r6[15] = r18;
              r10 = r12;
              r8 = H.begin(r10);
              r19 = "";
              r2 = "command";
            case 491:
              handler = -1;
              r24 = r10;
              step = H.next(r8); if (step) { r24 = step.value; } else { r8 = r24 = void 0; };
              r25 = r8;
              if (r25 === r3) { block = 684; continue; }
              handler = 677;
              r23 = r24;
              r24 = r24.kind;
              if (!(r24 === r2)) { block = 672; continue; }
              r22 = {};
              r24 = r23;
              r24 = r24.commandName;
              if (!(typeof r24 === "string")) { block = 573; continue; }
              r24 = r23;
              r24 = r24.commandName;
              if (r24 === r19) { block = 573; continue; }
              r25 = r22;
              r24 = r23;
              r24 = r24.commandName;
              r25.name = r24;
            case 573:
              handler = 677;
              r24 = r23;
              r24 = r24.commandText;
              if (!(typeof r24 === "string")) { block = 621; continue; }
              r24 = r23;
              r24 = r24.commandText;
              if (r24 === r19) { block = 621; continue; }
              r25 = r22;
              r24 = r23;
              r24 = r24.commandText;
              r25.text = r24;
            case 621:
              handler = 677;
              r24 = r22;
              r24 = r24.name;
              if (!(r24 === r3)) { block = 645; continue; }
              r24 = r22;
              r24 = r24.text;
              if (r24 === r3) { block = 667; continue; }
            case 645:
              handler = 677;
              r26 = r18.set;
              r24 = r23;
              r25 = r24.id;
              r24 = r22;
              r24 = Reflect.apply(r26, r18, [r25, r24]);
            case 667:
              handler = 677;
              block = 491; continue;
            case 672:
              handler = 677;
              block = 491; continue;
            case 677:
              handler = -1;
              r2 = caught;
              H.close(r8, true);
              throw r2;
            case 684:
              handler = -1;
              r2 = H.globalValue("Set");
              r8 = void 0;
              r29 = r8;
              r2 = Reflect.construct(r2, []);
              r18 = H.isObject(r2) ? r2 : r8;
              r6[16] = r18;
              r10 = r12;
              r8 = H.begin(r10);
              r2 = "compaction";
            case 719:
              handler = -1;
              r22 = r10;
              step = H.next(r8); if (step) { r22 = step.value; } else { r8 = r22 = void 0; };
              r23 = r8;
              if (r23 === r3) { block = 796; continue; }
              handler = 789;
              r21 = r22;
              r22 = r22.kind;
              if (!(r22 === r2)) { block = 787; continue; }
              r22 = r21;
              r22 = r22.compactionCommandId;
              r20 = r22;
              if (!(typeof r22 === "string")) { block = 785; continue; }
              r22 = r20;
              if (r22 === r19) { block = 785; continue; }
              r23 = r18.add;
              r22 = r20;
              r22 = Reflect.apply(r23, r18, [r22]);
            case 785:
              handler = 789;
              block = 719; continue;
            case 787:
              handler = 789;
              block = 719; continue;
            case 789:
              handler = -1;
              r2 = caught;
              H.close(r8, true);
              throw r2;
            case 796:
              handler = -1;
              r2 = H.globalValue("Map");
              r8 = void 0;
              r29 = r8;
              r2 = Reflect.construct(r2, []);
              r10 = H.isObject(r2) ? r2 : r8;
              r6[17] = r10;
              r8 = r1[0];
              r2 = r1[1];
              r2 = r2[4];
              r2 = Reflect.apply(r8, r3, [r2]);
              r8 = r2.buildPhaseRows;
              r18 = r4 == r7;
              r2 = void 0;
              if (r18) { block = 859; continue; }
              r2 = r4.phaseLabel;
            case 859:
              handler = -1;
              r18 = Reflect.apply(r8, r3, [r12, r2]);
              r2 = r18;
              r8 = H.begin(r2);
            case 871:
              handler = -1;
              r18 = r2;
              step = H.next(r8); if (step) { r18 = step.value; } else { r8 = r18 = void 0; };
              r19 = r8;
              if (r19 === r3) { block = 966; continue; }
              handler = 959;
              r16 = r18;
              r19 = r10.get;
              r18 = r18.messageId;
              r18 = Reflect.apply(r19, r10, [r18]);
              r14 = r18;
              if (!(r18 === r3)) { block = 941; continue; }
              r20 = r10.set;
              r21 = r16;
              r19 = r21.messageId;
              r18 = [];
              r18[0] = r21;
              r18 = Reflect.apply(r20, r10, [r19, r18]);
              block = 957; continue;
            case 941:
              handler = 959;
              r20 = r14;
              r19 = r20.push;
              r18 = r16;
              r18 = Reflect.apply(r19, r20, [r18]);
            case 957:
              handler = 959;
              block = 871; continue;
            case 959:
              handler = -1;
              r2 = caught;
              H.close(r8, true);
              throw r2;
            case 966:
              handler = -1;
              r2 = [];
              r6[18] = r2;
              r8 = r4 == r7;
              r2 = void 0;
              if (r8) { block = 989; continue; }
              r2 = r4.phaseLabel;
            case 989:
              handler = -1;
              if (!(r2 == r7)) { block = 995; continue; }
              r2 = null;
            case 995:
              handler = -1;
              r6[19] = r2;
              r10 = make27757(r6);
              r6[20] = r10;
              r2 = make27758(r6);
              r6[21] = r2;
              r2 = [];
              r6[22] = r2;
              r2 = [];
              r6[23] = r2;
              r2 = H.globalValue("Set");
              r4 = void 0;
              r29 = r4;
              r2 = Reflect.construct(r2, []);
              r2 = H.isObject(r2) ? r2 : r4;
              r6[24] = r2;
              r6[25] = r7;
              r2 = [];
              r6[26] = r2;
              r2 = H.globalValue("Set");
              r4 = void 0;
              r29 = r4;
              r2 = Reflect.construct(r2, []);
              r2 = H.isObject(r2) ? r2 : r4;
              r6[27] = r2;
              r2 = [];
              r6[28] = r2;
              r2 = H.globalValue("Set");
              r4 = void 0;
              r29 = r4;
              r2 = Reflect.construct(r2, []);
              r2 = H.isObject(r2) ? r2 : r4;
              r6[29] = r2;
              r2 = [];
              r6[30] = r2;
              r2 = H.globalValue("Set");
              r4 = void 0;
              r29 = r4;
              r2 = Reflect.construct(r2, []);
              r2 = H.isObject(r2) ? r2 : r4;
              r6[31] = r2;
              r2 = [];
              r6[33] = r2;
              r4 = make27759(r6);
              r6[35] = r4;
              r2 = make27760(r6);
              r6[36] = r2;
              r2 = make27761(r6);
              r6[37] = r2;
              r2 = make27762(r6);
              r6[38] = r2;
              r2 = make27763(r6);
              r6[39] = r2;
              r8 = make27764(r6);
              r6[40] = r8;
              r2 = make27765(r6);
              r6[41] = r2;
              r14 = make27766(r6);
              r6[42] = r14;
              r13 = H.globalValue("Set");
              r14 = void 0;
              r29 = r14;
              r13 = Reflect.construct(r13, []);
              r16 = H.isObject(r13) ? r13 : r14;
              r6[43] = r16;
              r14 = r11;
              r13 = H.begin(r14);
              r11 = "queued";
            case 1276:
              handler = -1;
              r18 = r14;
              step = H.next(r13); if (step) { r18 = step.value; } else { r13 = r18 = void 0; };
              r19 = r13;
              if (r19 === r3) { block = 1344; continue; }
              handler = 1337;
              r17 = r18;
              r18 = r18.placement;
              if (!(r18 === r11)) { block = 1335; continue; }
              r19 = r16.add;
              r18 = r17;
              r20 = r18.message;
              r21 = r20 == r7;
              r18 = void 0;
              if (r21) { block = 1330; continue; }
              r18 = r20.id;
            case 1330:
              handler = 1337;
              r18 = Reflect.apply(r19, r16, [r18]);
            case 1335:
              handler = 1337;
              block = 1276; continue;
            case 1337:
              handler = -1;
              r11 = caught;
              H.close(r13, true);
              throw r11;
            case 1344:
              handler = -1;
              r11 = make27767(r6);
              r6[44] = r11;
              r14 = make27768(r6);
              r11 = r12.entries;
              r11 = Reflect.apply(r11, r12, []);
              r13 = r11;
              r12 = H.begin(r13);
              r11 = 0;
            case 1375:
              handler = -1;
              r16 = r13;
              step = H.next(r12); if (step) { r17 = step.value; } else { r12 = r17 = void 0; };
              r16 = r12;
              if (r16 === r3) { block = 1483; continue; }
              handler = 1476;
              r19 = r17;
              r16 = H.begin(r19);
              r17 = r19;
              step = H.next(r16); if (step) { r20 = step.value; } else { r16 = r20 = void 0; };
              r17 = r16;
              r17 = r17 === r3;
              r18 = void 0;
              if (r17) { block = 1417; continue; }
              r18 = r20;
            case 1417:
              handler = 1476;
              r6[45] = r18;
              r18 = void 0;
              if (r17) { block = 1451; continue; }
              step = H.next(r16); if (step) { r20 = step.value; } else { r16 = r20 = void 0; };
              r19 = r16;
              r19 = r19 === r3;
              r18 = void 0;
              r17 = r19;
              if (r19) { block = 1451; continue; }
              r18 = r20;
              r17 = r19;
            case 1451:
              handler = 1476;
              r15 = r18;
              if (r17) { block = 1460; continue; }
              H.close(r16, false);
            case 1460:
              handler = 1476;
              r16 = r15;
              r16 = Reflect.apply(r14, r3, [r16]);
              if (r16 === r11) { block = 1474; continue; }
              block = 1375; continue;
            case 1474:
              handler = 1476;
              block = 1375; continue;
            case 1476:
              handler = -1;
              r11 = caught;
              H.close(r12, true);
              throw r11;
            case 1483:
              handler = -1;
              r10 = Reflect.apply(r10, r3, []);
              if (r5) { block = 1499; continue; }
              r2 = Reflect.apply(r2, r3, []);
              block = 1628; continue;
            case 1499:
              handler = -1;
              r10 = r6[8];
              r2 = r10;
              if (!(r10 === r7)) { block = 1533; continue; }
              r5 = r6[13];
              r2 = r10;
              if (r5 === r7) { block = 1533; continue; }
              r5 = Reflect.apply(r8, r3, [r5]);
              r6[8] = r5;
              r2 = r5;
            case 1533:
              handler = -1;
              if (r2 === r7) { block = 1628; continue; }
              r2 = r2.turn;
              r8 = void 0;
              if (r2 === r3) { block = 1567; continue; }
              r5 = r9.get;
              r2 = r6[8];
              r2 = r2.turn;
              r8 = Reflect.apply(r5, r9, [r2]);
            case 1567:
              handler = -1;
              if (!r8) { block = 1583; continue; }
              r5 = r8.state;
              r2 = "running";
              if (!(r5 === r2)) { block = 1628; continue; }
            case 1583:
              handler = -1;
              r5 = r6[8];
              r2 = true;
              r5.running = r2;
              r5 = r6[8];
              r9 = r8 == r7;
              r2 = void 0;
              if (r9) { block = 1614; continue; }
              r2 = r8.startedAt;
            case 1614:
              handler = -1;
              if (!(r2 == r7)) { block = 1622; continue; }
              r2 = r6[9];
            case 1622:
              handler = -1;
              r5.startMs = r2;
            case 1628:
              handler = -1;
              r2 = arguments[7];
              r4 = Reflect.apply(r4, r3, []);
              if (!r2) { block = 1648; continue; }
              r1 = r1[21];
              r1 = Reflect.apply(r1, r3, [r2, r0]);
            case 1648:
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

  // F17315 · reuseUnchangedRows
  function make17315(env) {
    return H.capture(function reuseUnchangedRows(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r12 = env;
            r10 = arg1;
            r9 = arg2;
            r11 = globalThis;
            r15 = H.globalValue("Math");
            r14 = r15.min;
            r13 = r10.length;
            r11 = r9.length;
            r11 = Reflect.apply(r14, r15, [r13, r11]);
            r3 = 0;
            r8 = r3 < r11;
            r4 = 0;
            if (!r8) { block = 117; continue; }
            r15 = r12[22];
            r14 = r10[0];
            r13 = r9[0];
            r7 = void 0;
            r8 = Reflect.apply(r15, r7, [r14, r13]);
            r6 = 1;
            r1 = 0;
            r4 = 0;
            if (!r8) { block = 117; continue; }
          case 79:
            r0 = r1 + r6;
            r4 = r0;
            if (!(r0 < r11)) { block = 117; continue; }
            r15 = r12[22];
            r14 = r10[r0];
            r13 = r9[r0];
            r8 = Reflect.apply(r15, r7, [r14, r13]);
            r1 = r0;
            r4 = r1;
            if (r8) { block = 79; continue; }
          case 117:
            r1 = r11 - r4;
            r6 = 0;
            if (!(r3 < r1)) { block = 254; continue; }
            r15 = r12[22];
            r13 = r10.length;
            r0 = 1;
            r1 = r13 - r0;
            r1 = r1 - r3;
            r14 = r10[r1];
            r13 = r9.length;
            r1 = r13 - r0;
            r1 = r1 - r3;
            r13 = r9[r1];
            r7 = void 0;
            r8 = Reflect.apply(r15, r7, [r14, r13]);
            r1 = 0;
            r6 = 0;
            if (!r8) { block = 254; continue; }
          case 186:
            r5 = r1 + r0;
            r2 = r11 - r4;
            r6 = r5;
            if (!(r5 < r2)) { block = 254; continue; }
            r15 = r12[22];
            r13 = r10.length;
            r2 = r13 - r0;
            r2 = r2 - r5;
            r14 = r10[r2];
            r13 = r9.length;
            r2 = r13 - r0;
            r2 = r2 - r5;
            r13 = r9[r2];
            r8 = Reflect.apply(r15, r7, [r14, r13]);
            r1 = r5;
            r6 = r1;
            if (r8) { block = 186; continue; }
          case 254:
            if (!(r4 === r3)) { block = 262; continue; }
            if (r6 === r3) { block = 337; continue; }
          case 262:
            r1 = 1;
            r0 = 0;
            if (!(r3 < r4)) { block = 287; continue; }
          case 271:
            r11 = r10[r0];
            r9[r0] = r11;
            r0 = r0 + r1;
            if (r0 < r4) { block = 271; continue; }
          case 287:
            r3 = 0;
            if (!(r3 < r6)) { block = 335; continue; }
          case 293:
            r11 = r9.length;
            r0 = r11 - r1;
            r11 = r10.length;
            r4 = r11 - r1;
            r4 = r4 - r3;
            r11 = r10[r4];
            r0 = r0 - r3;
            r9[r0] = r11;
            r3 = r3 + r1;
            if (r3 < r6) { block = 293; continue; }
          case 335:
            return r9;
          case 337:
            return r9;
        }
      }
    }, env);
  }

  // F17316 · sameRow
  function make17316(env) {
    return H.capture(function sameRow(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5;
      r3 = arg1;
      r2 = arg2;
      if (!(r3 === r2)) {
        r5 = r3.id;
        r4 = r2.id;
        if (!(!(r5 === r4))) {
          r5 = r3.kind;
          r4 = r2.kind;
          if (!(!(r5 === r4))) {
            r5 = r2.kind;
            r4 = "message";
            if (!(r4 === r5)) {
              r4 = "turn-process";
              if (!(r4 === r5)) {
                r4 = "turn-tail";
                if (!(r4 === r5)) {
                  r4 = "phase";
                  if (!(r4 === r5)) {
                    r0 = false;
                    return r0;
                  }
                  r5 = r3.mark;
                  r4 = r2.mark;
                  r0 = r5 === r4;
                  return r0;
                }
                r5 = r3.turn;
                r4 = r2.turn;
                r0 = r5 === r4;
                if (r0) {
                  r5 = r3.cards;
                  r4 = r2.cards;
                  r0 = r5 === r4;
                }
                return r0;
              }
              r5 = r3.turn;
              r4 = r2.turn;
              r0 = r5 === r4;
              if (r0) {
                r5 = r3.status;
                r4 = r2.status;
                r0 = r5 === r4;
              }
              if (r0) {
                r5 = r3.elapsedMs;
                r4 = r2.elapsedMs;
                r0 = r5 === r4;
              }
              if (r0) {
                r5 = r3.steps;
                r4 = r2.steps;
                r0 = r5 === r4;
              }
              if (r0) {
                r5 = r3.running;
                r4 = r2.running;
                r0 = r5 === r4;
              }
              if (r0) {
                r5 = r3.startMs;
                r4 = r2.startMs;
                r0 = r5 === r4;
              }
              if (r0) {
                r5 = r3.facts;
                r4 = r2.facts;
                r0 = r5 === r4;
              }
              return r0;
            }
            r5 = r3.item;
            r4 = r2.item;
            r0 = r5 === r4;
            if (r0) {
              r3 = r3.conclusion;
              r2 = r2.conclusion;
              r0 = r3 === r2;
            }
            return r0;
          }
        }
        r0 = false;
        return r0;
      }
      r0 = true;
      return r0;
    }, env);
  }

  // F27755
  function make27755(env) {
    return H.capture(function fn27755(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r3 = arg2;
      r4 = r1[0];
      r2 = r4.get;
      r4 = Reflect.apply(r2, r4, [r3]);
      r0 = null;
      if (!(!(r4 == r0))) {
        r4 = arg1;
      }
      r2 = r1[1];
      r1 = r2.get;
      r3 = Reflect.apply(r1, r2, [r3]);
      if (!(r3)) {
        r1 = [];
        r1[0] = r4;
      } else {
        r2 = [];
        r2[0] = r4;
        r2[1] = r3;
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F27756 · stableImages
  function make27756(env) {
    return H.capture(function stableImages(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arg1;
            r4 = null;
            r3 = r6 == r4;
            r5 = void 0;
            if (r3) { block = 19; continue; }
            r5 = r6.length;
          case 19:
            if (r5) { block = 24; continue; }
            return r6;
          case 24:
            r5 = env;
            r9 = r5[14];
            r7 = r9.get;
            r5 = r6[0];
            r5 = Reflect.apply(r7, r9, [r5]);
            if (!(r5 == r4)) { block = 85; continue; }
            r7 = {next: null};
            r8 = globalThis;
            r8 = H.globalValue("WeakMap");
            r10 = void 0;
            r16 = r10;
            r8 = Reflect.construct(r8, []);
            r8 = H.isObject(r8) ? r8 : r10;
            r7.next = r8;
            r5 = r7;
          case 85:
            r8 = r9.set;
            r7 = r6[0];
            r7 = Reflect.apply(r8, r9, [r7, r5]);
            r7 = r6.length;
            r2 = 1;
            r3 = r2 < r7;
            r9 = globalThis;
            r8 = r5;
            r0 = r2;
            r5 = r8;
            if (!r3) { block = 228; continue; }
          case 126:
            r11 = r8.next;
            r10 = r11.get;
            r7 = r6[r0];
            r10 = Reflect.apply(r10, r11, [r7]);
            r1 = r0;
            r7 = r8;
            if (!(r10 == r4)) { block = 189; continue; }
            r11 = {next: null};
            r12 = H.globalValue("WeakMap");
            r13 = void 0;
            r16 = r13;
            r12 = Reflect.construct(r12, []);
            r12 = H.isObject(r12) ? r12 : r13;
            r11.next = r12;
            r10 = r11;
          case 189:
            r12 = r7.next;
            r11 = r12.set;
            r7 = r6[r1];
            r7 = Reflect.apply(r11, r12, [r7, r10]);
            r0 = r1 + r2;
            r7 = r6.length;
            r8 = r10;
            r5 = r8;
            if (r0 < r7) { block = 126; continue; }
          case 228:
            r7 = r5.items;
            if (r7) { block = 242; continue; }
            r5.items = r6;
          case 242:
            r5 = r5.items;
            return r5;
        }
      }
    }, env);
  }

  // F27757 · pushPhaseRows
  function make27757(env) {
    return H.capture(function pushPhaseRows() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r0 = r2[18];
              r1 = r0;
              r3 = H.begin(r1);
              r0 = void 0;
            case 15:
              handler = -1;
              r4 = r1;
              step = H.next(r3); if (step) { r4 = step.value; } else { r3 = r4 = void 0; };
              r5 = r3;
              if (r5 === r0) { block = 84; continue; }
              handler = 77;
              r7 = r2[4];
              r6 = r7.push;
              r5 = {kind: "phase", id: null, mark: null};
              r8 = r4.id;
              r5.id = r8;
              r5.mark = r4;
              r5 = Reflect.apply(r6, r7, [r5]);
              r4 = r4.label;
              r2[19] = r4;
              block = 15; continue;
            case 77:
              handler = -1;
              r1 = caught;
              H.close(r3, true);
              throw r1;
            case 84:
              handler = -1;
              r1 = [];
              r2[18] = r1;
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

  // F27758 · takePhaseRows
  function make27758(env) {
    return H.capture(function takePhaseRows(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = r2[17];
      r3 = r4.get;
      r1 = arg1;
      r1 = r1.id;
      r1 = Reflect.apply(r3, r4, [r1]);
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = [];
      }
      r2[18] = r1;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F27759 · applyTurnUsage
  function make27759(env) {
    return H.capture(function applyTurnUsage() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[33];
              r2 = r0.length;
              r0 = 0;
              if (r2 === r0) { block = 121; continue; }
              r2 = r1[33];
              r3 = r2.length;
              r0 = 1;
              r0 = r3 - r0;
              r5 = r2[r0];
              r4 = env.p;
              r3 = r4[11];
              r2 = r1[34];
              r0 = void 0;
              r3 = Reflect.apply(r3, r0, [r2]);
              r6 = r1[33];
              r1 = r6;
              r2 = H.begin(r1);
            case 66:
              handler = -1;
              r6 = r1;
              step = H.next(r2); if (step) { r7 = step.value; } else { r2 = r7 = void 0; };
              r6 = r2;
              if (r6 === r0) { block = 119; continue; }
              handler = 112;
              r9 = r4[10];
              r8 = r7.item;
              r6 = void 0;
              if (!(r7 === r5)) { block = 98; continue; }
              r6 = r3;
            case 98:
              handler = 112;
              r6 = Reflect.apply(r9, r0, [r8, r6]);
              r7.item = r6;
              block = 66; continue;
            case 112:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 119:
              handler = -1;
              return r0;
            case 121:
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

  // F27760 · reset
  function make27760(env) {
    return H.capture(function reset() {
      env[8] = null;
      env[9] = void 0;
      env[10] = void 0;
      const value = [];
      env[22] = value;
      const value2 = [];
      env[23] = value2;
      const value3 = env[24];
      const get_clear = value3.clear;
      Reflect.apply(get_clear, value3, []);
      const value4 = [];
      env[26] = value4;
      const value5 = env[27];
      const get_clear2 = value5.clear;
      Reflect.apply(get_clear2, value5, []);
      const value6 = [];
      env[28] = value6;
      const value7 = env[29];
      const get_clear3 = value7.clear;
      Reflect.apply(get_clear3, value7, []);
      const value8 = [];
      env[30] = value8;
      const value9 = env[31];
      const get_clear4 = value9.clear;
      Reflect.apply(get_clear4, value9, []);
      const value10 = [];
      env[33] = value10;
      env[34] = void 0;
      env[14] = null;
      env[25] = null;
      return void 0;
    }, env);
  }

  // F27761 · collectImage
  function make27761(env) {
    return H.capture(function collectImage(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = arg1;
      r1 = r3.attachmentId;
      r4 = "";
      r5 = r4;
      if (!(!(typeof r1 === "string"))) {
        r5 = r3.attachmentId;
      }
      r1 = r3.data;
      if (!(!(typeof r1 === "string"))) {
        r4 = r3.data;
      }
      if (!(r5)) {
        if (!(r4)) {
          r0 = void 0;
          return r0;
        }
      }
      if (r5) {
        r1 = globalThis;
        r1 = H.globalValue("HermesInternal");
        r2 = r1.concat;
        r1 = "ref:";
        r4 = Reflect.apply(r2, r1, [r5]);
      }
      r1 = env;
      r6 = r1[24];
      r2 = r6.has;
      r2 = Reflect.apply(r2, r6, [r4]);
      r5 = r4;
      if (!(r2)) {
        r2 = arg2;
        r4 = r6.add;
        r4 = Reflect.apply(r4, r6, [r5]);
        r4 = r1[22];
        r1 = r4.push;
        r1 = Reflect.apply(r1, r4, [r3]);
        if (r2) {
          r1 = r2.push;
          r1 = Reflect.apply(r1, r2, [r3]);
        }
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F27762 · collectUnavailable
  function make27762(env) {
    return H.capture(function collectUnavailable(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = arg1;
      r1 = r3.attachmentId;
      if (!(!(typeof r1 === "string"))) {
        r1 = r3.attachmentId;
        if (r1) {
          r1 = env;
          r5 = r3.attachmentId;
          r2 = globalThis;
          r2 = H.globalValue("HermesInternal");
          r4 = r2.concat;
          r2 = "unavailable:";
          r6 = Reflect.apply(r4, r2, [r5]);
          r5 = r1[24];
          r2 = r5.has;
          r2 = Reflect.apply(r2, r5, [r6]);
          if (!(r2)) {
            r2 = arg2;
            r4 = r5.add;
            r4 = Reflect.apply(r4, r5, [r6]);
            r4 = r1[23];
            r1 = r4.push;
            r1 = Reflect.apply(r1, r4, [r3]);
            if (r2) {
              r1 = r2.push;
              r1 = Reflect.apply(r1, r2, [r3]);
            }
            r0 = void 0;
            return r0;
          }
          r0 = void 0;
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F27763 · collectFrom
  function make27763(env) {
    return H.capture(function collectFrom(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = env;
              r2 = arg1;
              r7 = arg2;
              r3 = arg3;
              r0 = r2.images;
              r1 = null;
              if (!(r0 == r1)) { block = 28; continue; }
              r0 = [];
            case 28:
              handler = -1;
              r5 = r0;
              r6 = H.begin(r5);
              r0 = void 0;
            case 36:
              handler = -1;
              r8 = r5;
              step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
              r8 = r6;
              if (r8 === r0) { block = 69; continue; }
              handler = 62;
              r8 = r4[37];
              r8 = Reflect.apply(r8, r0, [r9, r7]);
              block = 36; continue;
            case 62:
              handler = -1;
              r5 = caught;
              H.close(r6, true);
              throw r5;
            case 69:
              handler = -1;
              r5 = r2.unavailableImages;
              if (!(r5 == r1)) { block = 83; continue; }
              r5 = [];
            case 83:
              handler = -1;
              r1 = r5;
              r2 = H.begin(r1);
            case 89:
              handler = -1;
              r5 = r1;
              step = H.next(r2); if (step) { r6 = step.value; } else { r2 = r6 = void 0; };
              r5 = r2;
              if (r5 === r0) { block = 122; continue; }
              handler = 115;
              r5 = r4[38];
              r5 = Reflect.apply(r5, r0, [r6, r3]);
              block = 89; continue;
            case 115:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 122:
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

  // F27764 · startTurn
  function make27764(env) {
    return H.capture(function startTurn(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r5 = arg1;
            r3 = r4[13];
            r7 = r5;
            if (!r3) { block = 65; continue; }
            r3 = r5.turn;
            r1 = void 0;
            if (r3 === r1) { block = 61; continue; }
            r3 = r4[13];
            r3 = r3.turn;
            if (r3 === r1) { block = 61; continue; }
            r6 = r5.turn;
            r3 = r4[13];
            r3 = r3.turn;
            r7 = r5;
            if (!(r6 === r3)) { block = 65; continue; }
          case 61:
            r7 = r4[13];
          case 65:
            r11 = r5.turn;
            r1 = null;
            if (!(r11 == r1)) { block = 81; continue; }
            r11 = r7.turn;
          case 81:
            r3 = {kind: "turn-process", id: null};
            r9 = r5.id;
            r5 = globalThis;
            r6 = H.globalValue("HermesInternal");
            r8 = r6.concat;
            r6 = "process-";
            r6 = Reflect.apply(r8, r6, [r9]);
            r3.id = r6;
            if (typeof r11 === "number") { block = 136; continue; }
            r6 = {};
            block = 167; continue;
          case 136:
            r8 = {turn: null, facts: null};
            r8.turn = r11;
            r10 = r4[5];
            r9 = r10.get;
            r9 = Reflect.apply(r9, r10, [r11]);
            r8.facts = r9;
            r6 = r8;
          case 167:
            r13 = r3;
            r12 = r6;
            r6 = H.spread(r13, r12);
            r6 = "closed";
            H.own(r3, "status", r6);
            r9 = H.globalValue("Array");
            r8 = r9.isArray;
            r10 = r7.turnProcess;
            r2 = r10 == r1;
            r6 = void 0;
            if (r2) { block = 219; continue; }
            r6 = r10.steps;
          case 219:
            r6 = Reflect.apply(r8, r9, [r6]);
            if (!r6) { block = 250; continue; }
            r6 = r7.turnProcess;
            r6 = r6.steps;
            r6 = r6.length;
            r0 = 0;
            if (r6 > r0) { block = 254; continue; }
          case 250:
            r6 = {};
            block = 279; continue;
          case 254:
            r8 = {steps: null};
            r9 = r7.turnProcess;
            r9 = r9.steps;
            r8.steps = r9;
            r6 = r8;
          case 279:
            r13 = r3;
            r12 = r6;
            r6 = H.spread(r13, r12);
            r8 = r7.turnProcess;
            r2 = r8 == r1;
            r6 = void 0;
            if (r2) { block = 310; continue; }
            r6 = r8.stepsTruncated;
          case 310:
            r2 = true;
            if (r6 === r2) { block = 320; continue; }
            r6 = {};
            block = 330; continue;
          case 320:
            r6 = {stepsTruncated: true};
          case 330:
            r13 = r3;
            r12 = r6;
            r6 = H.spread(r13, r12);
            r8 = r7.turnProcess;
            r1 = r8 == r1;
            r6 = void 0;
            if (r1) { block = 360; continue; }
            r6 = r8.count;
          case 360:
            if (typeof r6 === "number") { block = 372; continue; }
            r6 = {};
            block = 396; continue;
          case 372:
            r8 = {stepCount: null};
            r9 = r7.turnProcess;
            r9 = r9.count;
            r8.stepCount = r9;
            r6 = r8;
          case 396:
            r13 = r3;
            r12 = r6;
            r6 = H.spread(r13, r12);
            r8 = r4[4];
            r6 = r8.push;
            r6 = Reflect.apply(r6, r8, [r3]);
            r6 = r4[13];
            r5 = void 0;
            if (!(r7 === r6)) { block = 434; continue; }
            r5 = r4[11];
          case 434:
            r4[9] = r5;
            r1 = false;
            r4[12] = r1;
            return r3;
        }
      }
    }, env);
  }

  // F27765 · flush
  function make27765(env) {
    return H.capture(function flush() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = void 0;
              r9 = void 0;
              r12 = void 0;
              r18 = void 0;
              r2 = r1[8];
              r4 = null;
              if (!(r2 === r4)) { block = 106; continue; }
              r2 = r1[12];
              if (!r2) { block = 106; continue; }
              r3 = r1[13];
              r5 = r3 == r4;
              r2 = void 0;
              if (r5) { block = 46; continue; }
              r2 = r3.turn;
            case 46:
              handler = -1;
              if (r2 === r0) { block = 106; continue; }
              r5 = r1[6];
              r3 = r5.get;
              r2 = r1[13];
              r2 = r2.turn;
              r2 = Reflect.apply(r3, r5, [r2]);
              if (!r2) { block = 106; continue; }
              r3 = r2.state;
              r2 = "running";
              if (r3 === r2) { block = 106; continue; }
              r3 = r1[40];
              r2 = r1[13];
              r2 = Reflect.apply(r3, r0, [r2]);
              r1[8] = r2;
            case 106:
              handler = -1;
              r2 = r1[8];
              if (r2 === r4) { block = 1474; continue; }
              r2 = r1[33];
              r2 = r2.length;
              r5 = 1;
              if (!(r2 > r5)) { block = 158; continue; }
              r3 = r1[33];
              r2 = r3.length;
              r2 = r2 - r5;
              r3 = r3[r2];
              r2 = true;
              r3.conclusion = r2;
            case 158:
              handler = -1;
              r2 = r1[8];
              r3 = r2.turn;
              r2 = void 0;
              if (r3 === r0) { block = 196; continue; }
              r6 = r1[6];
              r5 = r6.get;
              r3 = r1[8];
              r3 = r3.turn;
              r2 = Reflect.apply(r5, r6, [r3]);
            case 196:
              handler = -1;
              r3 = r2 == r4;
              r5 = void 0;
              if (r3) { block = 210; continue; }
              r5 = r2.state;
            case 210:
              handler = -1;
              r3 = "running";
              if (r5 === r3) { block = 1420; continue; }
              r5 = r2 == r4;
              r3 = void 0;
              if (r5) { block = 235; continue; }
              r3 = r2.state;
            case 235:
              handler = -1;
              r5 = "aborted";
              if (!(r3 === r5)) { block = 253; continue; }
              r3 = r1[8];
              r3.status = r5;
            case 253:
              handler = -1;
              r5 = r2 == r4;
              r3 = void 0;
              if (r5) { block = 267; continue; }
              r3 = r2.state;
            case 267:
              handler = -1;
              r5 = "error";
              if (r3 === r5) { block = 297; continue; }
              r3 = r2 == r4;
              r6 = void 0;
              if (r3) { block = 289; continue; }
              r6 = r2.state;
            case 289:
              handler = -1;
              r3 = "max-tokens";
              if (!(r6 === r3)) { block = 307; continue; }
            case 297:
              handler = -1;
              r3 = r1[8];
              r3.status = r5;
            case 307:
              handler = -1;
              r5 = r1[8];
              r14 = env.p;
              r6 = r14[0];
              r17 = r6;
              r3 = r14[1];
              r15 = r3;
              r3 = r3[5];
              r3 = Reflect.apply(r6, r0, [r3]);
              r7 = r3.turnElapsedMs;
              r3 = r2 == r4;
              r6 = void 0;
              if (r3) { block = 358; continue; }
              r6 = r2.startedAt;
            case 358:
              handler = -1;
              if (!(r6 == r4)) { block = 366; continue; }
              r6 = r1[9];
            case 366:
              handler = -1;
              r8 = r2 == r4;
              r3 = void 0;
              if (r8) { block = 381; continue; }
              r3 = r2.endedAt;
            case 381:
              handler = -1;
              if (!(r3 == r4)) { block = 389; continue; }
              r3 = r1[10];
            case 389:
              handler = -1;
              r3 = Reflect.apply(r7, r0, [r6, r3]);
              r5.elapsedMs = r3;
              r24 = r1[26];
              r7 = [];
              r5 = 0;
              r25 = r7;
              r23 = 0;
              r3 = H.append(r25, r24, r23);
              r3 = r1[8];
              r16 = r3.turn;
              r6 = r16 === r0;
              r3 = void 0;
              if (r6) { block = 452; continue; }
              r10 = r1[5];
              r8 = r10.get;
              r3 = Reflect.apply(r8, r10, [r16]);
            case 452:
              handler = -1;
              if (r6) { block = 479; continue; }
              r8 = r1[7];
              r6 = r8.get;
              r10 = Reflect.apply(r6, r8, [r16]);
              if (!(r10 == r4)) { block = 477; continue; }
              r10 = [];
            case 477:
              handler = -1;
              block = 483; continue;
            case 479:
              handler = -1;
              r10 = [];
            case 483:
              handler = -1;
              r6 = r10;
              r8 = H.begin(r6);
            case 489:
              handler = -1;
              r10 = r6;
              step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
              r11 = r8;
              if (r11 === r0) { block = 569; continue; }
              handler = 562;
              r9 = r10;
              r19 = r1[31];
              r11 = r19.has;
              r10 = r10.path;
              r10 = Reflect.apply(r11, r19, [r10]);
              if (r10) { block = 560; continue; }
              r11 = r19.add;
              r13 = r9;
              r10 = r13.path;
              r10 = Reflect.apply(r11, r19, [r10]);
              r11 = r1[30];
              r10 = r11.push;
              r10 = Reflect.apply(r10, r11, [r13]);
            case 560:
              handler = 562;
              block = 489; continue;
            case 562:
              handler = -1;
              r6 = caught;
              H.close(r8, true);
              throw r6;
            case 569:
              handler = -1;
              r11 = r16;
              if (!(r11 == r4)) { block = 578; continue; }
              r11 = 0;
            case 578:
              handler = -1;
              r8 = r14[0];
              r17 = r8;
              r6 = r14[1];
              r15 = r6;
              r6 = r6[6];
              r6 = Reflect.apply(r8, r0, [r6]);
              r10 = r6.artifactItems;
              r8 = globalThis;
              r9 = H.globalValue("Map");
              r13 = [];
              r13[0] = r11;
              r6 = r1[30];
              r13[1] = r6;
              r6 = [];
              r6[0] = r13;
              r20 = void 0;
              r26 = r20;
              r25 = r6;
              r6 = Reflect.construct(r9, [r25]);
              r19 = H.globalValue("Map");
              r13 = [];
              r13[0] = r11;
              if (!(r3 == r4)) { block = 673; continue; }
              r3 = {};
            case 673:
              handler = -1;
              r9 = [];
              r24 = H.isObject(r6) ? r6 : r20;
              r13[1] = r3;
              r3 = [];
              r3[0] = r13;
              r13 = void 0;
              r26 = r13;
              r25 = r3;
              r3 = Reflect.construct(r19, [r25]);
              r23 = H.isObject(r3) ? r3 : r13;
              r26 = void 0;
              r25 = r9;
              r22 = r11;
              r9 = Reflect.apply(r10, r26, [r25, r24, r23, r22]);
              r6 = r9.filter;
              r3 = make34459(r0);
              r9 = Reflect.apply(r6, r9, [r3]);
              r6 = r9.map;
              r3 = make34460(r1);
              r10 = Reflect.apply(r6, r9, [r3]);
              r3 = r10.length;
              if (!(r3 > r5)) { block = 1288; continue; }
              r9 = r1[32];
              if (!(r9 == r4)) { block = 810; continue; }
              r6 = r17;
              r3 = r15;
              r3 = r3[7];
              r3 = Reflect.apply(r6, r0, [r3]);
              r6 = r3.versionIndexOf;
              r3 = r1[1];
              r3 = Reflect.apply(r6, r0, [r3]);
              r1[32] = r3;
              r9 = r3;
            case 810:
              handler = -1;
              r13 = void 0;
              if (!(typeof r16 === "number")) { block = 867; continue; }
              r6 = r17;
              r3 = r15;
              r3 = r3[7];
              r3 = Reflect.apply(r6, r0, [r3]);
              r6 = r3.versionsForTurn;
              r19 = r1[30];
              r11 = r19.map;
              r3 = make34461(r0);
              r3 = Reflect.apply(r11, r19, [r3]);
              r13 = Reflect.apply(r6, r0, [r9, r16, r3]);
            case 867:
              handler = -1;
              r11 = {};
              r19 = r1[30];
              r3 = r19;
              r6 = H.begin(r3);
            case 879:
              handler = -1;
              r19 = r3;
              step = H.next(r6); if (step) { r19 = step.value; } else { r6 = r19 = void 0; };
              r20 = r6;
              if (r20 === r0) { block = 935; continue; }
              handler = 928;
              r12 = r19;
              r19 = r19.duration;
              if (!(typeof r19 === "number")) { block = 926; continue; }
              r19 = r12;
              r20 = r19.path;
              r19 = r19.duration;
              r11[r20] = r19;
            case 926:
              handler = 928;
              block = 879; continue;
            case 928:
              handler = -1;
              r3 = caught;
              H.close(r6, true);
              throw r3;
            case 935:
              handler = -1;
              r12 = [];
              r19 = r1[22];
              r3 = r19;
              r6 = H.begin(r3);
            case 949:
              handler = -1;
              r19 = r3;
              step = H.next(r6); if (step) { r20 = step.value; } else { r6 = r20 = void 0; };
              r19 = r6;
              if (r19 === r0) { block = 1026; continue; }
              handler = 1019;
              r21 = r14[0];
              r17 = r21;
              r19 = r14[1];
              r15 = r19;
              r19 = r19[0];
              r19 = Reflect.apply(r21, r0, [r19]);
              r19 = r19.outlistImageOf;
              r19 = Reflect.apply(r19, r0, [r20]);
              r18 = r19;
              if (r19 === r0) { block = 1017; continue; }
              r20 = r12.push;
              r19 = r18;
              r19 = Reflect.apply(r20, r12, [r19]);
            case 1017:
              handler = 1019;
              block = 949; continue;
            case 1019:
              handler = -1;
              r3 = caught;
              H.close(r6, true);
              throw r3;
            case 1026:
              handler = -1;
              r6 = r7.push;
              r3 = {kind: "deliverables", id: null};
              r14 = r1[8];
              r17 = r14.id;
              r14 = H.globalValue("HermesInternal");
              r15 = r14.concat;
              r14 = "deliverables-";
              r14 = Reflect.apply(r15, r14, [r17]);
              r3.id = r14;
              if (typeof r16 === "number") { block = 1088; continue; }
              r14 = {};
              block = 1101; continue;
            case 1088:
              handler = -1;
              r15 = {turn: null};
              r15.turn = r16;
              r14 = r15;
            case 1101:
              handler = -1;
              r25 = r3;
              r24 = r14;
              r14 = H.spread(r25, r24);
              H.own(r3, "files", r10);
              if (r13 === r0) { block = 1133; continue; }
              r10 = {versions: null};
              r10.versions = r13;
              block = 1135; continue;
            case 1133:
              handler = -1;
              r10 = {};
            case 1135:
              handler = -1;
              r25 = r3;
              r24 = r10;
              r10 = H.spread(r25, r24);
              H.own(r3, "newerVersions", r9);
              r9 = r1[28];
              r9 = r9.length;
              if (r9 > r5) { block = 1168; continue; }
              r9 = {};
              block = 1185; continue;
            case 1168:
              handler = -1;
              r10 = {pages: null};
              r13 = r1[28];
              r10.pages = r13;
              r9 = r10;
            case 1185:
              handler = -1;
              r25 = r3;
              r24 = r9;
              r9 = H.spread(r25, r24);
              r9 = r12.length;
              if (r9 > r5) { block = 1208; continue; }
              r9 = {};
              block = 1221; continue;
            case 1208:
              handler = -1;
              r10 = {images: null};
              r10.images = r12;
              r9 = r10;
            case 1221:
              handler = -1;
              r25 = r3;
              r24 = r9;
              r9 = H.spread(r25, r24);
              r10 = H.globalValue("Object");
              r9 = r10.keys;
              r9 = Reflect.apply(r9, r10, [r11]);
              r9 = r9.length;
              if (r9 > r5) { block = 1260; continue; }
              r9 = {};
              block = 1273; continue;
            case 1260:
              handler = -1;
              r10 = {durations: null};
              r10.durations = r11;
              r9 = r10;
            case 1273:
              handler = -1;
              r25 = r3;
              r24 = r9;
              r9 = H.spread(r25, r24);
              r3 = Reflect.apply(r6, r7, [r3]);
            case 1288:
              handler = -1;
              r3 = r7.length;
              if (!(r3 > r5)) { block = 1456; continue; }
              r6 = r1[4];
              r5 = r6.push;
              r3 = {kind: "turn-tail", id: null};
              r9 = r1[8];
              r10 = r9.id;
              r8 = H.globalValue("HermesInternal");
              r9 = r8.concat;
              r8 = "turn-tail-";
              r8 = Reflect.apply(r9, r8, [r10]);
              r3.id = r8;
              r8 = r1[8];
              r8 = r8.turn;
              if (typeof r8 === "number") { block = 1375; continue; }
              r8 = {};
              block = 1397; continue;
            case 1375:
              handler = -1;
              r9 = {turn: null};
              r10 = r1[8];
              r10 = r10.turn;
              r9.turn = r10;
              r8 = r9;
            case 1397:
              handler = -1;
              r25 = r3;
              r24 = r8;
              r8 = H.spread(r25, r24);
              H.own(r3, "cards", r7);
              r3 = Reflect.apply(r5, r6, [r3]);
              block = 1456; continue;
            case 1420:
              handler = -1;
              r5 = r1[8];
              r3 = true;
              r5.running = r3;
              r3 = r1[8];
              r2 = r2.startedAt;
              if (!(r2 == r4)) { block = 1450; continue; }
              r2 = r1[9];
            case 1450:
              handler = -1;
              r3.startMs = r2;
            case 1456:
              handler = -1;
              r2 = r1[35];
              r2 = Reflect.apply(r2, r0, []);
              r1 = r1[36];
              r1 = Reflect.apply(r1, r0, []);
              return r0;
            case 1474:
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

  // F27766 · flushClosedTurn
  function make27766(env) {
    return H.capture(function flushClosedTurn() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r3 = r2[8];
      r1 = null;
      if (!(r3 === r1)) {
        r4 = r3.turn;
        r0 = void 0;
        r3 = void 0;
        if (!(r4 === r0)) {
          r6 = r2[6];
          r5 = r6.get;
          r4 = r2[8];
          r4 = r4.turn;
          r3 = Reflect.apply(r5, r6, [r4]);
        }
        r1 = r3 == r1;
        r4 = void 0;
        if (!(r1)) {
          r4 = r3.state;
        }
        r3 = "running";
        if (!(r4 === r3)) {
          r2 = r2[41];
          r1 = Reflect.apply(r2, r0, []);
          return r0;
        }
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F27767 · isQueuedUserMessage
  function make27767(env) {
    return H.capture(function isQueuedUserMessage(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            r4 = r2.role;
            r3 = "user";
            if (!(r4 === r3)) { block = 164; continue; }
            r3 = env;
            r5 = r3[43];
            r4 = r5.has;
            r3 = r2.id;
            r3 = Reflect.apply(r4, r5, [r3]);
            if (r3) { block = 151; continue; }
            r5 = r2.id;
            r4 = r5.startsWith;
            r3 = "pending-";
            r3 = Reflect.apply(r4, r5, [r3]);
            if (!r3) { block = 114; continue; }
            r3 = r2.queued;
            if (!r3) { block = 114; continue; }
            r3 = r2.text;
            if (r3) { block = 118; continue; }
            r4 = r2.images;
            r0 = null;
            r1 = r4 == r0;
            r3 = void 0;
            if (r1) { block = 107; continue; }
            r3 = r4.length;
          case 107:
            if (r3 == r0) { block = 114; continue; }
            if (r3) { block = 118; continue; }
          case 114:
            r0 = false;
            return r0;
          case 118:
            r4 = r2.pendingState;
            r3 = "waiting";
            r0 = r4 !== r3;
            if (!r0) { block = 149; continue; }
            r4 = r2.pendingState;
            r3 = "failed";
            r0 = r4 !== r3;
          case 149:
            return r0;
          case 151:
            r2 = r2.pending;
            r0 = true;
            r0 = r2 === r0;
            return r0;
          case 164:
            r0 = false;
            return r0;
        }
      }
    }, env);
  }

  // F27768 · _loop
  function make27768(env) {
    return H.capture(function _loop(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r7 = H.scope(env);
              r3 = arg1;
              r7[0] = r3;
              r5 = void 0;
              r12 = void 0;
              r11 = void 0;
              r10 = void 0;
              r1 = r0[20];
              r1 = Reflect.apply(r1, r5, []);
              r1 = r0[21];
              r1 = Reflect.apply(r1, r5, [r3]);
              r2 = r0[44];
              r1 = r0[0];
              r1 = Reflect.apply(r2, r5, [r3, r1]);
              if (r1) { block = 3299; continue; }
              r1 = r3.role;
              r4 = "user";
              if (!(r1 === r4)) { block = 98; continue; }
              r1 = r3.pending;
              if (!r1) { block = 98; continue; }
              r2 = r3.pendingState;
              r1 = "taken";
              if (!(r2 === r1)) { block = 3243; continue; }
            case 98:
              handler = -1;
              r2 = r3.kind;
              r1 = "context";
              if (r2 === r1) { block = 3239; continue; }
              r2 = r3.kind;
              r1 = "wake";
              if (r2 === r1) { block = 3081; continue; }
              r1 = r3.kind;
              if (r1 === r5) { block = 167; continue; }
              r2 = env.p;
              r8 = r2[5];
              r6 = r8.has;
              r1 = r3.kind;
              r1 = Reflect.apply(r6, r8, [r1]);
              if (r1) { block = 2546; continue; }
            case 167:
              handler = -1;
              r6 = r3.kind;
              r1 = "workflow";
              if (!(r6 === r1)) { block = 192; continue; }
              r1 = r3.workflow;
              if (r1) { block = 2542; continue; }
            case 192:
              handler = -1;
              r6 = r3.role;
              r1 = "assistant";
              if (!(r6 === r1)) { block = 2264; continue; }
              r1 = r0[8];
              r13 = null;
              if (r1 === r13) { block = 266; continue; }
              r1 = r3.turn;
              if (r1 === r5) { block = 266; continue; }
              r1 = r0[8];
              r1 = r1.turn;
              if (r1 === r5) { block = 266; continue; }
              r1 = r0[8];
              r6 = r1.turn;
              r1 = r3.turn;
              if (r6 === r1) { block = 266; continue; }
              r1 = r0[41];
              r1 = Reflect.apply(r1, r5, []);
            case 266:
              handler = -1;
              r1 = r3.turn;
              r6 = r1 !== r5;
              if (!r6) { block = 322; continue; }
              r9 = r0[5];
              r8 = r9.has;
              r1 = r3.turn;
              r1 = Reflect.apply(r8, r9, [r1]);
              if (r1) { block = 319; continue; }
              r14 = r0[7];
              r9 = r14.has;
              r8 = r3.turn;
              r1 = Reflect.apply(r9, r14, [r8]);
            case 319:
              handler = -1;
              r6 = r1;
            case 322:
              handler = -1;
              r1 = r0[8];
              if (!(r1 === r13)) { block = 333; continue; }
              if (r6) { block = 401; continue; }
            case 333:
              handler = -1;
              if (r1 === r13) { block = 414; continue; }
              r1 = r1.turn;
              if (!(r1 === r5)) { block = 414; continue; }
              r1 = r3.turn;
              if (r1 === r5) { block = 414; continue; }
              r6 = r0[8];
              r1 = r3.turn;
              r6.turn = r1;
              r6 = r0[8];
              r9 = r0[5];
              r8 = r9.get;
              r1 = r3.turn;
              r1 = Reflect.apply(r8, r9, [r1]);
              r6.facts = r1;
              block = 414; continue;
            case 401:
              handler = -1;
              r1 = r0[40];
              r1 = Reflect.apply(r1, r5, [r3]);
              r0[8] = r1;
            case 414:
              handler = -1;
              r1 = r0[8];
              if (!(r1 === r13)) { block = 465; continue; }
              r1 = r0[12];
              if (!r1) { block = 465; continue; }
              r6 = r3.presentedFiles;
              r8 = r6 == r13;
              r1 = void 0;
              if (r8) { block = 449; continue; }
              r1 = r6.length;
            case 449:
              handler = -1;
              if (!r1) { block = 465; continue; }
              r1 = r0[40];
              r1 = Reflect.apply(r1, r5, [r3]);
              r0[8] = r1;
            case 465:
              handler = -1;
              r1 = r3.presentedFiles;
              if (!r1) { block = 519; continue; }
              r8 = make34462(r0);
              r9 = r3.presentedFiles;
              r1 = r9;
              r6 = H.begin(r1);
            case 491:
              handler = -1;
              r9 = r1;
              step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
              r14 = r6;
              if (r14 === r5) { block = 519; continue; }
              handler = 512;
              r9 = Reflect.apply(r8, r5, [r9]);
              block = 491; continue;
            case 512:
              handler = -1;
              r1 = caught;
              H.close(r6, true);
              throw r1;
            case 519:
              handler = -1;
              r6 = env.p;
              r9 = r6[12];
              r8 = r0[34];
              r1 = r3.usage;
              r1 = Reflect.apply(r9, r5, [r8, r1]);
              r0[34] = r1;
              r14 = [];
              r1 = r3.blocks;
              if (!(r1 == r13)) { block = 564; continue; }
              r1 = [];
            case 564:
              handler = -1;
              r9 = r1;
              r8 = H.begin(r9);
              r1 = "tool-call";
            case 576:
              handler = -1;
              r15 = r9;
              step = H.next(r8); if (step) { r15 = step.value; } else { r8 = r15 = void 0; };
              r16 = r8;
              if (r16 === r5) { block = 1258; continue; }
              handler = 1251;
              r12 = r15;
              r15 = r15.type;
              if (!(r15 === r1)) { block = 1246; continue; }
              r15 = r12;
              r17 = r15.images;
              if (!(r17 == r13)) { block = 625; continue; }
              r17 = [];
            case 625:
              handler = 1251;
              r15 = r17;
              r16 = H.begin(r15);
            case 631:
              handler = 1251;
              r17 = r15;
              step = H.next(r16); if (step) { r18 = step.value; } else { r16 = r18 = void 0; };
              r17 = r16;
              if (r17 === r5) { block = 664; continue; }
              handler = 657;
              r17 = r14.push;
              r17 = Reflect.apply(r17, r14, [r18]);
              block = 631; continue;
            case 657:
              handler = 1251;
              r15 = caught;
              H.close(r16, true);
              throw r15;
            case 664:
              handler = 1251;
              r16 = r6[0];
              r15 = r6[1];
              r17 = r15[0];
              r17 = Reflect.apply(r16, r5, [r17]);
              r18 = r17.outlistPageOfCall;
              r17 = r12;
              r17 = r17.callId;
              if (!(r17 === r5)) { block = 704; continue; }
              r19 = {};
              block = 726; continue;
            case 704:
              handler = 1251;
              r17 = {callId: null};
              r20 = r12;
              r20 = r20.callId;
              r17.callId = r20;
              r19 = r17;
            case 726:
              handler = 1251;
              r17 = {};
              r26 = r17;
              r25 = r19;
              r19 = H.spread(r26, r25);
              r19 = r12;
              r19 = r19.name;
              if (!(r19 === r5)) { block = 754; continue; }
              r19 = {};
              block = 775; continue;
            case 754:
              handler = 1251;
              r20 = {name: null};
              r21 = r12;
              r21 = r21.name;
              r20.name = r21;
              r19 = r20;
            case 775:
              handler = 1251;
              r26 = r17;
              r25 = r19;
              r19 = H.spread(r26, r25);
              r19 = r12;
              r19 = r19.state;
              if (!(r19 === r5)) { block = 801; continue; }
              r19 = {};
              block = 822; continue;
            case 801:
              handler = 1251;
              r20 = {state: null};
              r21 = r12;
              r21 = r21.state;
              r20.state = r21;
              r19 = r20;
            case 822:
              handler = 1251;
              r26 = r17;
              r25 = r19;
              r19 = H.spread(r26, r25);
              r19 = r12;
              r19 = r19.argsRaw;
              if (!(r19 === r5)) { block = 849; continue; }
              r19 = {};
              block = 871; continue;
            case 849:
              handler = 1251;
              r20 = {argsRaw: null};
              r21 = r12;
              r21 = r21.argsRaw;
              r20.argsRaw = r21;
              r19 = r20;
            case 871:
              handler = 1251;
              r26 = r17;
              r25 = r19;
              r19 = H.spread(r26, r25);
              r17 = Reflect.apply(r18, r5, [r17]);
              r11 = r17;
              if (r17 === r5) { block = 950; continue; }
              r20 = r0[29];
              r18 = r20.has;
              r17 = r11;
              r17 = r17.url;
              r17 = Reflect.apply(r18, r20, [r17]);
              if (r17) { block = 950; continue; }
              r18 = r20.add;
              r19 = r11;
              r17 = r19.url;
              r17 = Reflect.apply(r18, r20, [r17]);
              r18 = r0[28];
              r17 = r18.push;
              r17 = Reflect.apply(r17, r18, [r19]);
            case 950:
              handler = 1251;
              r15 = r15[0];
              r15 = Reflect.apply(r16, r5, [r15]);
              r17 = r15.turnTailCardsOf;
              r15 = {callId: null, name: null};
              r16 = r12;
              r18 = r16.callId;
              r15.callId = r18;
              r18 = r16.name;
              r15.name = r18;
              r16 = r16.state;
              if (!(r16 === r5)) { block = 1006; continue; }
              r16 = {};
              block = 1027; continue;
            case 1006:
              handler = 1251;
              r18 = {state: null};
              r19 = r12;
              r19 = r19.state;
              r18.state = r19;
              r16 = r18;
            case 1027:
              handler = 1251;
              r26 = r15;
              r25 = r16;
              r16 = H.spread(r26, r25);
              r16 = r12;
              r16 = r16.argsRaw;
              if (!(r16 === r5)) { block = 1054; continue; }
              r16 = {};
              block = 1076; continue;
            case 1054:
              handler = 1251;
              r18 = {argsRaw: null};
              r19 = r12;
              r19 = r19.argsRaw;
              r18.argsRaw = r19;
              r16 = r18;
            case 1076:
              handler = 1251;
              r26 = r15;
              r25 = r16;
              r16 = H.spread(r26, r25);
              r16 = r12;
              r16 = r16.output;
              if (!(r16 === r5)) { block = 1103; continue; }
              r16 = {};
              block = 1125; continue;
            case 1103:
              handler = 1251;
              r18 = {output: null};
              r19 = r12;
              r19 = r19.output;
              r18.output = r19;
              r16 = r18;
            case 1125:
              handler = 1251;
              r26 = r15;
              r25 = r16;
              r16 = H.spread(r26, r25);
              r16 = [];
              r16[0] = r15;
              r15 = r0[2];
              r17 = Reflect.apply(r17, r5, [r16, r15]);
              r15 = r17;
              r16 = H.begin(r15);
            case 1159:
              handler = 1251;
              r17 = r15;
              step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
              r18 = r16;
              if (r18 === r5) { block = 1241; continue; }
              handler = 1234;
              r10 = r17;
              r20 = r0[27];
              r18 = r20.has;
              r17 = r17.id;
              r17 = Reflect.apply(r18, r20, [r17]);
              if (r17) { block = 1232; continue; }
              r18 = r20.add;
              r19 = r10;
              r17 = r19.id;
              r17 = Reflect.apply(r18, r20, [r17]);
              r18 = r0[26];
              r17 = r18.push;
              r17 = Reflect.apply(r17, r18, [r19]);
              block = 1159; continue;
            case 1232:
              handler = 1234;
              block = 1159; continue;
            case 1234:
              handler = 1251;
              r15 = caught;
              H.close(r16, true);
              throw r15;
            case 1241:
              handler = 1251;
              block = 576; continue;
            case 1246:
              handler = 1251;
              block = 576; continue;
            case 1251:
              handler = -1;
              r1 = caught;
              H.close(r8, true);
              throw r1;
            case 1258:
              handler = -1;
              r8 = r3.images;
              r9 = r8 == r13;
              r1 = void 0;
              if (r9) { block = 1278; continue; }
              r1 = r8.length;
            case 1278:
              handler = -1;
              if (!(r1 == r13)) { block = 1284; continue; }
              r1 = 0;
            case 1284:
              handler = -1;
              r11 = 0;
              r1 = r1 > r11;
              if (r1) { block = 1323; continue; }
              r9 = r3.unavailableImages;
              r10 = r9 == r13;
              r8 = void 0;
              if (r10) { block = 1313; continue; }
              r8 = r9.length;
            case 1313:
              handler = -1;
              if (!(r8 == r13)) { block = 1319; continue; }
              r8 = 0;
            case 1319:
              handler = -1;
              r1 = r8 > r11;
            case 1323:
              handler = -1;
              if (r1) { block = 1335; continue; }
              r8 = r14.length;
              r1 = r8 > r11;
            case 1335:
              handler = -1;
              r9 = r6[4];
              r8 = r3.text;
              r8 = Reflect.apply(r9, r5, [r8]);
              if (r8) { block = 1381; continue; }
              r12 = r3.blocks;
              if (!(r12 == r13)) { block = 1366; continue; }
              r12 = [];
            case 1366:
              handler = -1;
              r10 = r12.some;
              r9 = make34463(r6);
              r8 = Reflect.apply(r10, r12, [r9]);
            case 1381:
              handler = -1;
              if (r8) { block = 1399; continue; }
              if (r1) { block = 1399; continue; }
              r1 = r3.time;
              r0[10] = r1;
              return r11;
            case 1399:
              handler = -1;
              r1 = r0[8];
              r1 = r1 !== r13;
              if (!r1) { block = 1465; continue; }
              r10 = r3.turn;
              r9 = !(typeof r10 === "number");
              if (!(typeof r10 === "number")) { block = 1441; continue; }
              r10 = r0[8];
              r10 = r10.turn;
              r9 = r10 === r5;
            case 1441:
              handler = -1;
              if (r9) { block = 1462; continue; }
              r10 = r0[8];
              r12 = r10.turn;
              r10 = r3.turn;
              r9 = r12 === r10;
            case 1462:
              handler = -1;
              r1 = r9;
            case 1465:
              handler = -1;
              if (r1) { block = 1559; continue; }
              r1 = r0[12];
              if (r1) { block = 1530; continue; }
              r0[34] = r5;
              r1 = r0[41];
              r1 = Reflect.apply(r1, r5, []);
              r10 = r0[4];
              r9 = r10.push;
              r1 = {kind: "message", id: null, item: null};
              r12 = r6[7];
              r12 = Reflect.apply(r12, r5, [r3]);
              r1.id = r12;
              r1.item = r3;
              r1 = Reflect.apply(r9, r10, [r1]);
              return r11;
            case 1530:
              handler = -1;
              r1 = r0[8];
              if (r1 === r13) { block = 1546; continue; }
              r1 = r0[41];
              r1 = Reflect.apply(r1, r5, []);
            case 1546:
              handler = -1;
              r1 = r0[40];
              r1 = Reflect.apply(r1, r5, [r3]);
              r0[8] = r1;
            case 1559:
              handler = -1;
              r1 = [];
              r10 = [];
              r9 = r0[39];
              r9 = Reflect.apply(r9, r5, [r3, r1, r10]);
              r9 = r14;
              r12 = H.begin(r9);
            case 1584:
              handler = -1;
              r14 = r9;
              step = H.next(r12); if (step) { r15 = step.value; } else { r12 = r15 = void 0; };
              r14 = r12;
              if (r14 === r5) { block = 1617; continue; }
              handler = 1610;
              r14 = r0[37];
              r14 = Reflect.apply(r14, r5, [r15, r1]);
              block = 1584; continue;
            case 1610:
              handler = -1;
              r9 = caught;
              H.close(r12, true);
              throw r9;
            case 1617:
              handler = -1;
              r9 = r3.time;
              r0[10] = r9;
              if (r8) { block = 2124; continue; }
              r8 = r1.length;
              if (r8 > r11) { block = 1654; continue; }
              r8 = r10.length;
              if (!(r8 > r11)) { block = 2122; continue; }
            case 1654:
              handler = -1;
              r9 = r0[25];
              r8 = null;
              if (r9 === r13) { block = 1723; continue; }
              r12 = r0[4];
              r14 = r12.length;
              r9 = 1;
              r9 = r14 - r9;
              r12 = r12[r9];
              r9 = r0[25];
              r9 = r9.row;
              r8 = null;
              if (!(r12 === r9)) { block = 1723; continue; }
              r9 = r0[25];
              r12 = r9.turn;
              r9 = r3.turn;
              r8 = null;
              if (!(r12 === r9)) { block = 1723; continue; }
              r8 = r0[25];
            case 1723:
              handler = -1;
              r9 = r1.map;
              r7 = make34464(r7);
              r14 = Reflect.apply(r9, r1, [r7]);
              if (r8) { block = 1917; continue; }
              r9 = r6[19];
              r16 = r6[17];
              r7 = r1.length;
              r7 = r7 > r11;
              r15 = void 0;
              if (!r7) { block = 1769; continue; }
              r15 = r1;
            case 1769:
              handler = -1;
              r7 = r10.length;
              r7 = r7 > r11;
              r13 = void 0;
              if (!r7) { block = 1786; continue; }
              r13 = r10;
            case 1786:
              handler = -1;
              r7 = r14.length;
              r7 = r7 > r11;
              r12 = void 0;
              if (!r7) { block = 1803; continue; }
              r12 = r14;
            case 1803:
              handler = -1;
              r23 = true;
              r27 = void 0;
              r26 = r3;
              r25 = r15;
              r24 = r13;
              r22 = r12;
              r7 = Reflect.apply(r16, r27, [r26, r25, r24, r23, r22]);
              r7 = Reflect.apply(r9, r5, [r7]);
              r9 = {kind: "message", id: null, item: null};
              r12 = r6[7];
              r12 = Reflect.apply(r12, r5, [r7]);
              r9.id = r12;
              r9.item = r7;
              r12 = r0[4];
              r7 = r12.push;
              r7 = Reflect.apply(r7, r12, [r9]);
              r7 = {source: null, row: null, images: null, unavailable: null, sources: null, turn: null};
              r7.source = r3;
              r7.row = r9;
              r7.images = r1;
              r7.unavailable = r10;
              r7.sources = r14;
              r9 = r3.turn;
              r7.turn = r9;
              r0[25] = r7;
              block = 2122; continue;
            case 1917:
              handler = -1;
              r25 = r8.images;
              r12 = [];
              r26 = r12;
              r24 = 0;
              r24 = H.append(r26, r25, r24);
              r26 = r12;
              r25 = r1;
              r7 = H.append(r26, r25, r24);
              r25 = r8.unavailable;
              r9 = [];
              r26 = r9;
              r24 = 0;
              r24 = H.append(r26, r25, r24);
              r26 = r9;
              r25 = r10;
              r7 = H.append(r26, r25, r24);
              r25 = r8.sources;
              r7 = [];
              r26 = r7;
              r24 = 0;
              r24 = H.append(r26, r25, r24);
              r26 = r7;
              r25 = r14;
              r13 = H.append(r26, r25, r24);
              r14 = r8.row;
              r15 = r6[19];
              r20 = r6[17];
              r19 = r8.source;
              r13 = r12.length;
              r13 = r13 > r11;
              r18 = void 0;
              if (!r13) { block = 2039; continue; }
              r18 = r12;
            case 2039:
              handler = -1;
              r13 = r9.length;
              r13 = r13 > r11;
              r17 = void 0;
              if (!r13) { block = 2056; continue; }
              r17 = r9;
            case 2056:
              handler = -1;
              r13 = r7.length;
              r13 = r13 > r11;
              r16 = void 0;
              if (!r13) { block = 2073; continue; }
              r16 = r7;
            case 2073:
              handler = -1;
              r23 = true;
              r27 = void 0;
              r26 = r19;
              r25 = r18;
              r24 = r17;
              r22 = r16;
              r13 = Reflect.apply(r20, r27, [r26, r25, r24, r23, r22]);
              r13 = Reflect.apply(r15, r5, [r13]);
              r14.item = r13;
              r8.images = r12;
              r8.unavailable = r9;
              r8.sources = r7;
            case 2122:
              handler = -1;
              return r11;
            case 2124:
              handler = -1;
              r7 = {kind: "message", id: null, item: null};
              r8 = r6[7];
              r8 = Reflect.apply(r8, r5, [r3]);
              r7.id = r8;
              r8 = r6[13];
              r8 = Reflect.apply(r8, r5, [r3]);
              r7.item = r8;
              r8 = r1.length;
              if (r8 > r11) { block = 2178; continue; }
              r8 = r10.length;
              if (!(r8 > r11)) { block = 2234; continue; }
            case 2178:
              handler = -1;
              r9 = r6[17];
              r8 = r7.item;
              r6 = r1.length;
              r12 = r6 > r11;
              r6 = void 0;
              if (!r12) { block = 2204; continue; }
              r6 = r1;
            case 2204:
              handler = -1;
              r1 = r10.length;
              r11 = r1 > r11;
              r1 = void 0;
              if (!r11) { block = 2221; continue; }
              r1 = r10;
            case 2221:
              handler = -1;
              r1 = Reflect.apply(r9, r5, [r8, r6, r1]);
              r7.item = r1;
            case 2234:
              handler = -1;
              r6 = r0[4];
              r1 = r6.push;
              r1 = Reflect.apply(r1, r6, [r7]);
              r6 = r0[33];
              r1 = r6.push;
              r1 = Reflect.apply(r1, r6, [r7]);
              return r5;
            case 2264:
              handler = -1;
              r1 = r3.role;
              if (!(r1 === r4)) { block = 2318; continue; }
              r6 = r0[13];
              r1 = null;
              r7 = r6 == r1;
              r1 = void 0;
              if (r7) { block = 2293; continue; }
              r1 = r6.turn;
            case 2293:
              handler = -1;
              if (r1 === r5) { block = 2318; continue; }
              r6 = r3.turn;
              r1 = r0[13];
              r1 = r1.turn;
              if (r6 === r1) { block = 2494; continue; }
            case 2318:
              handler = -1;
              r7 = r0[8];
              r6 = r0[4];
              r8 = r6.length;
              r1 = r0[41];
              r1 = Reflect.apply(r1, r5, []);
              r1 = r3.role;
              if (!(r1 === r4)) { block = 2421; continue; }
              r1 = null;
              if (!(r7 === r1)) { block = 2363; continue; }
              r7 = r6.length;
              if (r7 === r8) { block = 2421; continue; }
            case 2363:
              handler = -1;
              r8 = r0[3];
              if (r8 == r1) { block = 2421; continue; }
              r7 = r8.onBoundary;
              if (r7 == r1) { block = 2421; continue; }
              r1 = {messageIndex: null, rowIndex: null, phaseLabel: null};
              r9 = r0[45];
              r1.messageIndex = r9;
              r9 = r6.length;
              r1.rowIndex = r9;
              r9 = r0[19];
              r1.phaseLabel = r9;
              r1 = Reflect.apply(r7, r8, [r1]);
            case 2421:
              handler = -1;
              r1 = r3.role;
              if (!(r1 === r4)) { block = 2450; continue; }
              r1 = r3.time;
              r0[11] = r1;
              r1 = true;
              r0[12] = r1;
              r0[13] = r3;
            case 2450:
              handler = -1;
              r4 = r6.push;
              r1 = {kind: "message", id: null, item: null};
              r7 = env.p;
              r7 = r7[7];
              r7 = Reflect.apply(r7, r5, [r3]);
              r1.id = r7;
              r1.item = r3;
              r1 = Reflect.apply(r4, r6, [r1]);
              r1 = 0;
              return r1;
            case 2494:
              handler = -1;
              r6 = r0[4];
              r4 = r6.push;
              r1 = {kind: "message", id: null, item: null};
              r7 = env.p;
              r7 = r7[7];
              r7 = Reflect.apply(r7, r5, [r3]);
              r1.id = r7;
              r1.item = r3;
              r1 = Reflect.apply(r4, r6, [r1]);
              r1 = 0;
              return r1;
            case 2542:
              handler = -1;
              r1 = 0;
              return r1;
            case 2546:
              handler = -1;
              r4 = r0[8];
              r1 = null;
              if (!(r4 === r1)) { block = 2629; continue; }
              r4 = r0[12];
              if (r4) { block = 2616; continue; }
              r7 = r2[6];
              r6 = r7.has;
              r4 = r3.kind;
              r4 = Reflect.apply(r6, r7, [r4]);
              if (!r4) { block = 2629; continue; }
              r4 = r3.turn;
              if (r4 === r5) { block = 2629; continue; }
              r7 = r0[5];
              r6 = r7.has;
              r4 = r3.turn;
              r4 = Reflect.apply(r6, r7, [r4]);
              if (!r4) { block = 2629; continue; }
            case 2616:
              handler = -1;
              r4 = r0[40];
              r4 = Reflect.apply(r4, r5, [r3]);
              r0[8] = r4;
            case 2629:
              handler = -1;
              r6 = r3.kind;
              r4 = "turn-error";
              if (!(r6 === r4)) { block = 2660; continue; }
              r6 = r0[8];
              if (r6 === r1) { block = 2660; continue; }
              r4 = "error";
              r6.status = r4;
            case 2660:
              handler = -1;
              r4 = r3.kind;
              r6 = "turn-aborted";
              if (!(r4 === r6)) { block = 2691; continue; }
              r7 = r0[8];
              if (r7 === r1) { block = 2691; continue; }
              r4 = "aborted";
              r7.status = r4;
            case 2691:
              handler = -1;
              r8 = r2[6];
              r7 = r8.has;
              r4 = r3.kind;
              r4 = Reflect.apply(r7, r8, [r4]);
              if (!r4) { block = 2721; continue; }
              r4 = r0[41];
              r4 = Reflect.apply(r4, r5, []);
            case 2721:
              handler = -1;
              r4 = r3.kind;
              if (r4 === r6) { block = 3077; continue; }
              r4 = r3.kind;
              r6 = "command";
              if (!(r4 === r6)) { block = 2771; continue; }
              r8 = r0[16];
              r7 = r8.has;
              r4 = r3.id;
              r4 = Reflect.apply(r7, r8, [r4]);
              if (r4) { block = 3073; continue; }
            case 2771:
              handler = -1;
              r4 = r3.kind;
              if (!(r4 === r6)) { block = 2805; continue; }
              r6 = r3.commandName;
              r4 = "compact";
              if (!(r6 === r4)) { block = 2805; continue; }
              r4 = r0[14];
              if (!(r4 === r1)) { block = 3017; continue; }
            case 2805:
              handler = -1;
              r7 = {kind: "message", id: null, item: null};
              r6 = r2[7];
              r6 = Reflect.apply(r6, r5, [r3]);
              r7.id = r6;
              r7.item = r3;
              r6 = r3.kind;
              r9 = "compaction";
              if (!(r6 === r9)) { block = 2981; continue; }
              r6 = r3.compactionCommandId;
              if (!(typeof r6 === "string")) { block = 2981; continue; }
              r10 = r0[15];
              r8 = r10.get;
              r6 = r3.compactionCommandId;
              r11 = Reflect.apply(r8, r10, [r6]);
              r10 = {};
              r26 = r10;
              r25 = r3;
              r6 = H.spread(r26, r25);
              r12 = r3.compactionTitle;
              r8 = r12 == r1;
              r6 = void 0;
              if (r8) { block = 2918; continue; }
              r8 = r12.trim;
              r6 = Reflect.apply(r8, r12, []);
            case 2918:
              handler = -1;
              if (r6) { block = 2938; continue; }
              r12 = r11 == r1;
              r8 = void 0;
              if (r12) { block = 2935; continue; }
              r8 = r11.name;
            case 2935:
              handler = -1;
              r6 = r8;
            case 2938:
              handler = -1;
              if (r6) { block = 2945; continue; }
              r6 = "compact";
            case 2945:
              handler = -1;
              H.own(r10, "compactionTitle", r6);
              r8 = r2[20];
              r12 = r11 == r1;
              r6 = void 0;
              if (r12) { block = 2969; continue; }
              r6 = r11.text;
            case 2969:
              handler = -1;
              r6 = Reflect.apply(r8, r5, [r10, r6]);
              r7.item = r6;
            case 2981:
              handler = -1;
              r8 = r0[4];
              r6 = r8.push;
              r6 = Reflect.apply(r6, r8, [r7]);
              r8 = r3.kind;
              r6 = null;
              if (!(r8 === r9)) { block = 3009; continue; }
              r6 = r7;
            case 3009:
              handler = -1;
              r0[14] = r6;
              r6 = 0;
              return r6;
            case 3017:
              handler = -1;
              r7 = r2[20];
              r6 = {};
              r25 = r4.item;
              r26 = r6;
              r2 = H.spread(r26, r25);
              r2 = r3.commandName;
              H.own(r6, "compactionTitle", r2);
              r2 = r3.commandText;
              r2 = Reflect.apply(r7, r5, [r6, r2]);
              r4.item = r2;
              r0[14] = r1;
              r1 = 0;
              return r1;
            case 3073:
              handler = -1;
              r1 = 0;
              return r1;
            case 3077:
              handler = -1;
              r1 = 0;
              return r1;
            case 3081:
              handler = -1;
              r2 = r0[8];
              r4 = r0[4];
              r6 = r4.length;
              r1 = r0[41];
              r1 = Reflect.apply(r1, r5, []);
              r1 = null;
              if (!(r2 === r1)) { block = 3117; continue; }
              r2 = r4.length;
              if (r2 === r6) { block = 3175; continue; }
            case 3117:
              handler = -1;
              r6 = r0[3];
              if (r6 == r1) { block = 3175; continue; }
              r2 = r6.onBoundary;
              if (r2 == r1) { block = 3175; continue; }
              r1 = {messageIndex: null, rowIndex: null, phaseLabel: null};
              r7 = r0[45];
              r1.messageIndex = r7;
              r7 = r4.length;
              r1.rowIndex = r7;
              r7 = r0[19];
              r1.phaseLabel = r7;
              r1 = Reflect.apply(r2, r6, [r1]);
            case 3175:
              handler = -1;
              r1 = r3.time;
              r0[11] = r1;
              r1 = true;
              r0[12] = r1;
              r0[13] = r3;
              r2 = r4.push;
              r1 = {kind: "message", id: null, item: null};
              r6 = env.p;
              r6 = r6[7];
              r6 = Reflect.apply(r6, r5, [r3]);
              r1.id = r6;
              r1.item = r3;
              r1 = Reflect.apply(r2, r4, [r1]);
              r1 = 0;
              return r1;
            case 3239:
              handler = -1;
              r1 = 0;
              return r1;
            case 3243:
              handler = -1;
              r1 = r0[42];
              r1 = Reflect.apply(r1, r5, []);
              r2 = r0[4];
              r1 = r2.push;
              r0 = {kind: "message", id: null, item: null};
              r4 = env.p;
              r4 = r4[7];
              r4 = Reflect.apply(r4, r5, [r3]);
              r0.id = r4;
              r0.item = r3;
              r0 = Reflect.apply(r1, r2, [r0]);
              r0 = 0;
              return r0;
            case 3299:
              handler = -1;
              r0 = 0;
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

  // F34459
  function make34459(env) {
    return H.capture(function fn34459(arg1) {
      return arg1.declared;
    }, env);
  }

  // F34460
  function make34460(env) {
    return H.capture(function fn34460(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = H.scope(null);
      r3 = arg1;
      r1[0] = r3;
      r2 = env;
      r4 = r2[30];
      r2 = r4.find;
      r1 = make37610(r1);
      r1 = Reflect.apply(r2, r4, [r1]);
      r0 = null;
      if (!(!(r1 == r0))) {
        r2 = {path: null};
        r3 = r3.path;
        r2.path = r3;
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F34461
  function make34461(env) {
    return H.capture(function fn34461(arg1) {
      return arg1.path;
    }, env);
  }

  // F34462 · _loop2
  function make34462(env) {
    return H.capture(function _loop2(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r3 = H.scope(null);
      r4 = arg1;
      r3[0] = r4;
      r7 = r2[31];
      r6 = r7.has;
      r5 = r4.path;
      r5 = Reflect.apply(r6, r7, [r5]);
      if (!(r5)) {
        r6 = r7.add;
        r5 = r4.path;
        r5 = Reflect.apply(r6, r7, [r5]);
        r6 = r2[30];
        r5 = r6.push;
        r5 = Reflect.apply(r5, r6, [r4]);
      } else {
        r6 = r2[30];
        r5 = r6.findIndex;
        r3 = make37611(r3);
        r3 = Reflect.apply(r5, r6, [r3]);
        r0 = 0;
        if (!(!(r3 >= r0))) {
          r2 = r2[30];
          r2[r3] = r4;
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F34463
  function make34463(env) {
    return H.capture(function fn34463(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = arg1;
      r5 = r3.type;
      r4 = "text";
      r1 = r5 === r4;
      if (r1) {
        r6 = r3.text;
        r0 = false;
        if (!(!(typeof r6 === "string"))) {
          r3 = env;
          r5 = r3[3];
          r4 = r5.test;
          r4 = Reflect.apply(r4, r5, [r6]);
          if (!(r4)) {
            r4 = r6.trim;
            r5 = Reflect.apply(r4, r6, []);
            r4 = "";
            r0 = r5 !== r4;
          } else {
            r5 = r6.replace;
            r3 = r3[2];
            r4 = "";
            r5 = Reflect.apply(r5, r6, [r3, r4]);
            r3 = r5.trim;
            r3 = Reflect.apply(r3, r5, []);
            r0 = r3 !== r4;
          }
        }
        r1 = r0;
      }
      return r1;
    }, env);
  }

  // F34464
  function make34464(env) {
    return H.capture(function fn34464() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r0 = env;
      r4 = r0[0];
      r0 = env.p.p;
      r3 = r0[16];
      r0 = r3.get;
      r0 = Reflect.apply(r0, r3, [r4]);
      if (!(r0)) {
        r1 = {messageId: null, seq: null};
        r2 = r4.id;
        r1.messageId = r2;
        r2 = r4.seq;
        r1.seq = r2;
        r2 = r3.set;
        r2 = Reflect.apply(r2, r3, [r4, r1]);
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F37610
  function make37610(env) {
    return H.capture(function fn37610(arg1) {
      const get_path = arg1.path;
      const value = env[0];
      const get_path2 = value.path;
      return get_path === get_path2;
    }, env);
  }

  // F37611
  function make37611(env) {
    return H.capture(function fn37611(arg1) {
      const get_path = arg1.path;
      const value = env[0];
      const get_path2 = value.path;
      return get_path === get_path2;
    }, env);
  }

  return make2537(void 0);
};
