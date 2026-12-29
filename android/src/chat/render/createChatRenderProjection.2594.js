// Metro 2594 · createChatRenderProjection
module.exports = function(H) {
  // F2595
  function make2595(env) {
    return H.capture(function module2594(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.createChatRenderProjection = make17569(scope);
      const value2 = [];
      scope[2] = value2;
      const global_Map = H.globalValue("Map");
      const value3 = Reflect.construct(global_Map, []);
      const value4 = H.isObject(value3) ? value3 : void 0;
      scope[3] = value4;
      return void 0;
    }, env);
  }

  // F17569 · createChatRenderProjection
  function make17569(env) {
    return H.capture(function createChatRenderProjection() {
      const scope = H.scope(env);
      scope[0] = null;
      scope[1] = 0;
      const value = {project: null, processedMessages: null};
      value.project = make27994(scope);
      value.processedMessages = make27995(scope);
      return value;
    }, env);
  }

  // F27994 · project
  function make27994(env) {
    return H.capture(function project(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r18 = H.scope(null);
              r0 = arg1;
              r10 = r0.messages;
              r18[0] = r10;
              r9 = r0.cwd;
              r8 = r0.queue;
              r17 = void 0;
              if (!(r8 === r17)) { block = 43; continue; }
              r1 = env.p;
              r8 = r1[2];
            case 43:
              handler = -1;
              r18[1] = r8;
              r7 = r0.running;
              if (!(r7 === r17)) { block = 58; continue; }
              r7 = false;
            case 58:
              handler = -1;
              r6 = r0.presented;
              if (!(r6 === r17)) { block = 75; continue; }
              r1 = env.p;
              r6 = r1[3];
            case 75:
              handler = -1;
              r5 = r0.text;
              if (!(r5 === r17)) { block = 110; continue; }
              r1 = env.p;
              r2 = r1[0];
              r1 = r1[1];
              r1 = r1[0];
              r1 = Reflect.apply(r2, r17, [r1]);
              r5 = r1.sourceTailText;
            case 110:
              handler = -1;
              r4 = r0.facts;
              if (!(r4 === r17)) { block = 146; continue; }
              r0 = env.p;
              r1 = r0[0];
              r0 = r0[1];
              r0 = r0[1];
              r0 = Reflect.apply(r1, r17, [r0]);
              r4 = r0.EMPTY_TURN_FACTS;
            case 146:
              handler = -1;
              r2 = env;
              r18[4] = r17;
              r18[5] = r17;
              r18[6] = r17;
              r26 = void 0;
              r25 = void 0;
              r16 = void 0;
              r18[7] = r17;
              r18[8] = r17;
              r18[9] = r17;
              r18[10] = r17;
              r1 = r2[0];
              r18[2] = r1;
              r13 = 0;
              r0 = 0;
              r18[3] = r13;
              if (!r1) { block = 310; continue; }
              r11 = r0;
              r3 = r1.messages;
              r3 = r3.length;
              if (!(r11 < r3)) { block = 310; continue; }
              r11 = r0;
              r3 = r10.length;
              if (!(r11 < r3)) { block = 310; continue; }
              r11 = r1.messages;
              r3 = r0;
              r11 = r11[r3];
              r3 = r10[r3];
              if (!(r11 === r3)) { block = 310; continue; }
            case 251:
              handler = -1;
              r3 = r0;
              r11 = H.inc(r3);
              r0 = r11;
              r18[3] = r11;
              r3 = r1.messages;
              r3 = r3.length;
              if (!(r11 < r3)) { block = 310; continue; }
              r11 = r0;
              r3 = r10.length;
              if (!(r11 < r3)) { block = 310; continue; }
              r11 = r1.messages;
              r3 = r0;
              r11 = r11[r3];
              r3 = r10[r3];
              if (r11 === r3) { block = 251; continue; }
            case 310:
              handler = -1;
              r14 = !r1;
              if (!r1) { block = 325; continue; }
              r3 = r1.text;
              r14 = r3 !== r5;
            case 325:
              handler = -1;
              if (r14) { block = 338; continue; }
              r3 = r1.cwd;
              r14 = r3 !== r9;
            case 338:
              handler = -1;
              if (r14) { block = 351; continue; }
              r3 = r1.presented;
              r14 = r3 !== r6;
            case 351:
              handler = -1;
              r3 = r14;
              if (!r1) { block = 454; continue; }
              r12 = r10.length;
              r11 = r1.messages;
              r11 = r11.length;
              if (r12 < r11) { block = 452; continue; }
              r12 = r0;
              r11 = r1.messages;
              r11 = r11.length;
              r3 = r14;
              if (!(r12 < r11)) { block = 454; continue; }
              r12 = r1.messages;
              r11 = r0;
              r15 = r12[r11];
              r11 = null;
              r19 = r15 == r11;
              r12 = void 0;
              if (r19) { block = 424; continue; }
              r12 = r15.id;
            case 424:
              handler = -1;
              r15 = r0;
              r15 = r10[r15];
              r19 = r15 == r11;
              r11 = void 0;
              if (r19) { block = 445; continue; }
              r11 = r15.id;
            case 445:
              handler = -1;
              r3 = r14;
              if (r12 === r11) { block = 454; continue; }
            case 452:
              handler = -1;
              r3 = true;
            case 454:
              handler = -1;
              r24 = r0;
              r18[4] = r24;
              r11 = globalThis;
              r12 = H.globalValue("Map");
              r14 = void 0;
              r44 = r14;
              r12 = Reflect.construct(r12, []);
              r15 = H.isObject(r12) ? r12 : r14;
              r18[5] = r15;
              r12 = H.globalValue("Map");
              r14 = void 0;
              r44 = r14;
              r12 = Reflect.construct(r12, []);
              r23 = H.isObject(r12) ? r12 : r14;
              r18[6] = r23;
              r12 = r10.length;
              r12 = r13 < r12;
              r21 = 1;
              r19 = null;
              r14 = r3;
              r20 = 0;
              r3 = r14;
              if (!r12) { block = 1069; continue; }
            case 541:
              handler = -1;
              r27 = r10[r20];
              r12 = r20;
              r30 = r14;
              r28 = r30;
              if (!(r12 >= r24)) { block = 655; continue; }
              r31 = r1 == r19;
              r29 = void 0;
              if (r31) { block = 576; continue; }
              r31 = r1.messages;
              r29 = r31[r12];
            case 576:
              handler = -1;
              r28 = r30;
              if (r27 === r29) { block = 655; continue; }
              r29 = r27.kind;
              r32 = [];
              r32[0] = r29;
              r31 = r1 == r19;
              r29 = void 0;
              if (r31) { block = 628; continue; }
              r31 = r1.messages;
              r31 = r31[r12];
              r33 = r31 == r19;
              r29 = void 0;
              if (r33) { block = 628; continue; }
              r29 = r31.kind;
            case 628:
              handler = -1;
              r32[1] = r29;
              r31 = r32.some;
              r29 = make34592(r17);
              r29 = Reflect.apply(r31, r32, [r29]);
              r28 = r30;
              if (!r29) { block = 655; continue; }
              r28 = true;
            case 655:
              handler = -1;
              r29 = r27.turn;
              r31 = [];
              r31[0] = r29;
              r29 = r27.retryTurn;
              r31[1] = r29;
              r30 = r27.turnLifecycle;
              r32 = r30 == r19;
              r29 = void 0;
              if (r32) { block = 698; continue; }
              r29 = r30.turn;
            case 698:
              handler = -1;
              r31[2] = r29;
              r29 = r31;
              r30 = H.begin(r29);
            case 708:
              handler = -1;
              r31 = r29;
              step = H.next(r30); if (step) { r31 = step.value; } else { r30 = r31 = void 0; };
              r32 = r30;
              if (r32 === r17) { block = 788; continue; }
              handler = 781;
              r26 = r31;
              if (!(typeof r31 === "number")) { block = 779; continue; }
              r32 = r15.has;
              r31 = r26;
              r31 = Reflect.apply(r32, r15, [r31]);
              if (r31) { block = 763; continue; }
              r32 = r15.set;
              r31 = r26;
              r31 = Reflect.apply(r32, r15, [r31, r12]);
            case 763:
              handler = 781;
              r32 = r23.set;
              r31 = r26;
              r31 = Reflect.apply(r32, r23, [r31, r12]);
              block = 708; continue;
            case 779:
              handler = 781;
              block = 708; continue;
            case 781:
              handler = -1;
              r29 = caught;
              H.close(r30, true);
              throw r29;
            case 788:
              handler = -1;
              if (!r1) { block = 1047; continue; }
              if (!(r12 >= r24)) { block = 1047; continue; }
              r29 = r1.messages;
              r29 = r29[r12];
              if (r27 === r29) { block = 1047; continue; }
              r29 = r27.turn;
              r30 = [];
              r30[0] = r29;
              r29 = r27.retryTurn;
              r30[1] = r29;
              r29 = r27.turnLifecycle;
              r31 = r29 == r19;
              r27 = void 0;
              if (r31) { block = 860; continue; }
              r27 = r29.turn;
            case 860:
              handler = -1;
              r30[2] = r27;
              r27 = r1.messages;
              r29 = r27[r12];
              r31 = r29 == r19;
              r27 = void 0;
              if (r31) { block = 887; continue; }
              r27 = r29.turn;
            case 887:
              handler = -1;
              r30[3] = r27;
              r27 = r1.messages;
              r29 = r27[r12];
              r31 = r29 == r19;
              r27 = void 0;
              if (r31) { block = 915; continue; }
              r27 = r29.retryTurn;
            case 915:
              handler = -1;
              r30[4] = r27;
              r27 = r1.messages;
              r29 = r27[r12];
              r31 = r29 == r19;
              r27 = void 0;
              if (r31) { block = 957; continue; }
              r29 = r29.turnLifecycle;
              r31 = r29 == r19;
              r27 = void 0;
              if (r31) { block = 957; continue; }
              r27 = r29.turn;
            case 957:
              handler = -1;
              r30[5] = r27;
              r27 = r30;
              r29 = H.begin(r27);
            case 967:
              handler = -1;
              r30 = r27;
              step = H.next(r29); if (step) { r30 = step.value; } else { r29 = r30 = void 0; };
              r31 = r29;
              if (r31 === r17) { block = 1047; continue; }
              handler = 1040;
              r25 = r30;
              if (!(typeof r30 === "number")) { block = 1038; continue; }
              r33 = H.globalValue("Math");
              r32 = r33.min;
              r31 = r0;
              r34 = r15.get;
              r30 = r25;
              r30 = Reflect.apply(r34, r15, [r30]);
              if (!(r30 == r19)) { block = 1025; continue; }
              r30 = 0;
            case 1025:
              handler = 1040;
              r30 = Reflect.apply(r32, r33, [r31, r30]);
              r0 = r30;
              r18[3] = r30;
            case 1038:
              handler = 1040;
              block = 967; continue;
            case 1040:
              handler = -1;
              r27 = caught;
              H.close(r29, true);
              throw r27;
            case 1047:
              handler = -1;
              r20 = r12 + r21;
              r12 = r10.length;
              r14 = r28;
              r3 = r14;
              if (r20 < r12) { block = 541; continue; }
            case 1069:
              handler = -1;
              if (!r1) { block = 1261; continue; }
              r12 = r1.facts;
              if (r12 === r4) { block = 1261; continue; }
              r14 = H.globalValue("Set");
              r20 = r1.facts;
              r12 = r20.keys;
              r42 = Reflect.apply(r12, r20, []);
              r12 = [];
              r43 = r12;
              r41 = 0;
              r41 = H.append(r43, r42, r41);
              r20 = r4.keys;
              r42 = Reflect.apply(r20, r4, []);
              r43 = r12;
              r20 = H.append(r43, r42, r41);
              r22 = void 0;
              r44 = r22;
              r43 = r12;
              r20 = Reflect.construct(r14, [r43]);
              r12 = H.isObject(r20) ? r20 : r22;
              r14 = H.begin(r12);
            case 1159:
              handler = -1;
              r20 = r12;
              step = H.next(r14); if (step) { r23 = step.value; } else { r14 = r23 = void 0; };
              r20 = r14;
              if (r20 === r17) { block = 1261; continue; }
              handler = 1254;
              r16 = r23;
              r22 = r1.facts;
              r20 = r22.get;
              r22 = Reflect.apply(r20, r22, [r23]);
              r20 = r4.get;
              r20 = Reflect.apply(r20, r4, [r23]);
              if (r22 === r20) { block = 1252; continue; }
              r24 = H.globalValue("Math");
              r23 = r24.min;
              r22 = r0;
              r25 = r15.get;
              r20 = r16;
              r20 = Reflect.apply(r25, r15, [r20]);
              if (!(r20 == r19)) { block = 1239; continue; }
              r20 = 0;
            case 1239:
              handler = 1254;
              r20 = Reflect.apply(r23, r24, [r22, r20]);
              r0 = r20;
              r18[3] = r20;
            case 1252:
              handler = 1254;
              block = 1159; continue;
            case 1254:
              handler = -1;
              r12 = caught;
              H.close(r14, true);
              throw r12;
            case 1261:
              handler = -1;
              if (!r1) { block = 1362; continue; }
              r12 = r1.queue;
              if (r12 === r8) { block = 1362; continue; }
              r12 = r10.length;
              r12 = r13 < r12;
              r15 = "user";
              r14 = 0;
              if (!r12) { block = 1362; continue; }
            case 1292:
              handler = -1;
              r12 = r10[r14];
              r12 = r12.role;
              r16 = r14;
              if (!(r12 === r15)) { block = 1320; continue; }
              r12 = r10[r16];
              r12 = r12.pending;
              if (r12) { block = 1335; continue; }
            case 1320:
              handler = -1;
              r14 = r16 + r21;
              r12 = r10.length;
              if (r14 < r12) { block = 1292; continue; }
              block = 1362; continue;
            case 1335:
              handler = -1;
              r15 = H.globalValue("Math");
              r14 = r15.min;
              r12 = r0;
              r12 = Reflect.apply(r14, r15, [r12, r16]);
              r0 = r12;
              r18[3] = r12;
            case 1362:
              handler = -1;
              if (!r1) { block = 1427; continue; }
              r12 = r1.running;
              if (r12 === r7) { block = 1427; continue; }
              r15 = H.globalValue("Math");
              r14 = r15.min;
              r12 = r0;
              r20 = H.globalValue("Math");
              r16 = r20.max;
              r11 = r10.length;
              r11 = r11 - r21;
              r11 = Reflect.apply(r16, r20, [r13, r11]);
              r11 = Reflect.apply(r14, r15, [r12, r11]);
              r0 = r11;
              r18[3] = r11;
            case 1427:
              handler = -1;
              if (!r1) { block = 1503; continue; }
              if (r3) { block = 1503; continue; }
              r12 = r0;
              r11 = r10.length;
              if (!(r12 === r11)) { block = 1503; continue; }
              r11 = r0;
              r0 = r1.messages;
              r0 = r0.length;
              if (!(r11 === r0)) { block = 1503; continue; }
              r0 = r1.running;
              if (!(r0 === r7)) { block = 1503; continue; }
              r0 = r1.facts;
              if (!(r0 === r4)) { block = 1503; continue; }
              r0 = r1.queue;
              if (!(r0 === r8)) { block = 1503; continue; }
              r2[1] = r13;
              r0 = r1.rows;
              return r0;
            case 1503:
              handler = -1;
              r0 = void 0;
              if (r3) { block = 1550; continue; }
              r0 = void 0;
              if (!r1) { block = 1550; continue; }
              r12 = r1.boundaries;
              r11 = r12.filter;
              r3 = make34593(r18);
              r12 = Reflect.apply(r11, r12, [r3]);
              r11 = r12.at;
              r3 = -1;
              r0 = Reflect.apply(r11, r12, [r3]);
            case 1550:
              handler = -1;
              r18[7] = r0;
              r3 = make34594(r18);
              if (!r0) { block = 1576; continue; }
            case 1562:
              handler = -1;
              r0 = Reflect.apply(r3, r17, []);
              if (r0) { block = 1576; continue; }
              r0 = r18[7];
              if (r0) { block = 1562; continue; }
            case 1576:
              handler = -1;
              r0 = r18[7];
              if (!r0) { block = 1625; continue; }
              r3 = r10.slice;
              r0 = r18[7];
              r0 = r0.messageIndex;
              r11 = Reflect.apply(r3, r10, [r0]);
              r3 = r11.some;
              r0 = make34595(r17);
              r0 = Reflect.apply(r3, r11, [r0]);
              if (!r0) { block = 1625; continue; }
              r18[7] = r17;
            case 1625:
              handler = -1;
              r0 = r18[7];
              r3 = r0 == r19;
              r11 = void 0;
              if (r3) { block = 1644; continue; }
              r11 = r0.messageIndex;
            case 1644:
              handler = -1;
              if (!(r11 == r19)) { block = 1650; continue; }
              r11 = 0;
            case 1650:
              handler = -1;
              r18[8] = r11;
              r0 = r18[7];
              r3 = r0 == r19;
              r14 = void 0;
              if (r3) { block = 1673; continue; }
              r14 = r0.rowIndex;
            case 1673:
              handler = -1;
              if (!(r14 == r19)) { block = 1679; continue; }
              r14 = 0;
            case 1679:
              handler = -1;
              r18[9] = r14;
              if (!r1) { block = 1690; continue; }
              if (r11 > r13) { block = 1696; continue; }
            case 1690:
              handler = -1;
              r3 = [];
              block = 1717; continue;
            case 1696:
              handler = -1;
              r15 = r1.boundaries;
              r12 = r15.filter;
              r0 = make34596(r18);
              r3 = Reflect.apply(r12, r15, [r0]);
            case 1717:
              handler = -1;
              r18[10] = r3;
              r0 = r10.slice;
              r16 = Reflect.apply(r0, r10, [r11]);
              r0 = r16.length;
              r2[1] = r0;
              r0 = env.p;
              r12 = r0[0];
              r0 = r0[1];
              r0 = r0[2];
              r0 = Reflect.apply(r12, r17, [r0]);
              r15 = r0.buildRenderRows;
              r0 = r1 == r19;
              r12 = void 0;
              if (r0) { block = 1791; continue; }
              r20 = r1.rows;
              r0 = r20.slice;
              r12 = Reflect.apply(r0, r20, [r14]);
            case 1791:
              handler = -1;
              r0 = r18[7];
              r20 = r0 == r19;
              r19 = void 0;
              if (r20) { block = 1810; continue; }
              r19 = r0.phaseLabel;
            case 1810:
              handler = -1;
              r0 = {phaseLabel: null, onBoundary: null};
              r0.phaseLabel = r19;
              r18 = make34597(r18);
              r0.onBoundary = r18;
              r44 = void 0;
              r43 = r16;
              r42 = r9;
              r41 = r8;
              r40 = r7;
              r39 = r6;
              r38 = r5;
              r37 = r4;
              r36 = r12;
              r35 = r0;
              r12 = Reflect.apply(r15, r44, [r43, r42, r41, r40, r39, r38, r37, r36, r35]);
              r0 = r12;
              if (!(r11 > r13)) { block = 1918; continue; }
              r0 = r12;
              if (!r1) { block = 1918; continue; }
              r11 = r1.rows;
              r1 = r11.slice;
              r42 = Reflect.apply(r1, r11, [r13, r14]);
              r1 = [];
              r43 = r1;
              r41 = 0;
              r41 = H.append(r43, r42, r41);
              r43 = r1;
              r42 = r12;
              r11 = H.append(r43, r42, r41);
              r0 = r1;
            case 1918:
              handler = -1;
              r1 = {messages: null, cwd: null, queue: null, running: null, presented: null, text: null, facts: null, rows: null, boundaries: null};
              r1.messages = r10;
              r1.cwd = r9;
              r1.queue = r8;
              r1.running = r7;
              r1.presented = r6;
              r1.text = r5;
              r1.facts = r4;
              r1.rows = r0;
              r1.boundaries = r3;
              r2[0] = r1;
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

  // F27995 · processedMessages
  function make27995(env) {
    return H.capture(function processedMessages() {
      return env[1];
    }, env);
  }

  // F34592
  function make34592(env) {
    return H.capture(function fn34592(arg1) {
      var r0, r1, r2, r3;
      r3 = arg1;
      r2 = "command";
      r0 = r3 === r2;
      if (!(r0)) {
        r2 = "compaction";
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F34593
  function make34593(env) {
    return H.capture(function fn34593(arg1) {
      var r0, r1, r2, r3, r4, r5, r6;
      r4 = env;
      r3 = arg1;
      r6 = r3.messageIndex;
      r5 = r4[3];
      r0 = r6 <= r5;
      if (r0) {
        r6 = r3.messageIndex;
        r5 = r4[4];
        r0 = r6 < r5;
      }
      if (r0) {
        r6 = r3.messageIndex;
        r5 = r4[0];
        r5 = r5.length;
        r0 = r6 < r5;
      }
      if (r0) {
        r5 = r4[2];
        r6 = r5.queue;
        r5 = r4[1];
        r1 = r6 === r5;
        if (!(r1)) {
          r4 = r4[0];
          r3 = r3.messageIndex;
          r3 = r4[r3];
          r3 = r3.pending;
          r1 = !r3;
        }
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F34594 · _loop
  function make34594(env) {
    return H.capture(function _loop() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = env;
      r5 = H.scope(env);
      r3 = r4[7];
      r3 = r3.messageIndex;
      r5[0] = r3;
      r9 = r4[5];
      r7 = [];
      r8 = 0;
      r10 = r7;
      r0 = H.append(r10, r9, r8);
      r6 = r7.some;
      r3 = make37696(r5);
      r3 = Reflect.apply(r6, r7, [r3]);
      if (!(r3)) {
        r0 = 1;
        return r0;
      }
      r6 = r4[2];
      r1 = null;
      r2 = r6 == r1;
      r1 = void 0;
      r3 = void 0;
      if (!(r2)) {
        r7 = r6.boundaries;
        r6 = r7.filter;
        r5 = make37697(r5);
        r6 = Reflect.apply(r6, r7, [r5]);
        r5 = r6.at;
        r0 = -1;
        r3 = Reflect.apply(r5, r6, [r0]);
      }
      r4[7] = r3;
      return r1;
    }, env);
  }

  // F34595
  function make34595(env) {
    return H.capture(function fn34595(arg1) {
      var r0, r1, r2, r3, r4;
      r2 = arg1;
      r4 = r2.kind;
      r3 = "command";
      r0 = r4 === r3;
      if (!(r0)) {
        r3 = r2.kind;
        r2 = "compaction";
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F34596
  function make34596(env) {
    return H.capture(function fn34596(arg1) {
      const get_messageIndex = arg1.messageIndex;
      const value = env[8];
      return get_messageIndex <= value;
    }, env);
  }

  // F34597 · onBoundary
  function make34597(env) {
    return H.capture(function onBoundary(arg1) {
      const value = env[10];
      const get_push = value.push;
      const value2 = {};
      H.spread(value2, arg1);
      const get_messageIndex = arg1.messageIndex;
      const value3 = env[8];
      const value4 = get_messageIndex + value3;
      H.own(value2, "messageIndex", value4);
      const get_rowIndex = arg1.rowIndex;
      const value5 = env[9];
      const value6 = get_rowIndex + value5;
      H.own(value2, "rowIndex", value6);
      return Reflect.apply(get_push, value, [value2]);
    }, env);
  }

  // F37696
  function make37696(env) {
    return H.capture(function fn37696(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, step;
      r4 = arg1;
      r3 = H.begin(r4);
      r5 = r4;
      step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
      r6 = r3;
      r1 = void 0;
      r0 = r6 === r1;
      r7 = void 0;
      if (!(r0)) {
        r7 = r5;
      }
      r5 = void 0;
      if (!(r0)) {
        step = H.next(r3); if (step) { r4 = step.value; } else { r3 = r4 = void 0; };
        r6 = r3;
        r2 = r6 === r1;
        r5 = void 0;
        r0 = r2;
        if (!(r2)) {
          r5 = r4;
          r0 = r2;
        }
      }
      if (!(r0)) {
        H.close(r3, false);
      }
      r3 = env;
      r4 = r3[0];
      r0 = r5 < r4;
      if (r0) {
        r3 = env.p;
        r6 = r3[6];
        r3 = r6.get;
        r3 = Reflect.apply(r3, r6, [r7]);
        r2 = null;
        if (!(!(r3 == r2))) {
          r3 = r5;
        }
        r0 = r3 >= r4;
      }
      return r0;
    }, env);
  }

  // F37697
  function make37697(env) {
    return H.capture(function fn37697(arg1) {
      const get_messageIndex = arg1.messageIndex;
      const value = env[0];
      return get_messageIndex < value;
    }, env);
  }

  return make2595(void 0);
};
