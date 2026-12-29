// Metro 2560 · reduceFrame
module.exports = function(H) {
  // F2561
  function make2561(env) {
    return H.capture(function module2560(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.reduceFrame = make17443(scope);
      return void 0;
    }, env);
  }

  // F17443 · reduceFrame
  function make17443(env) {
    return H.capture(function reduceFrame(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arg1;
            r5 = r6.type;
            r4 = "question/requested";
            if (r5 === r4) { block = 2848; continue; }
            r4 = env;
            r7 = r6.type;
            r5 = "approval/requested";
            if (r7 === r5) { block = 2737; continue; }
            r7 = r6.type;
            r5 = "approval/asked";
            if (r7 === r5) { block = 2737; continue; }
            r7 = r6.type;
            r5 = "approval/resolved";
            if (r7 === r5) { block = 2737; continue; }
            r7 = r6.type;
            r5 = "approval/decided";
            if (r7 === r5) { block = 2737; continue; }
            r7 = r6.type;
            r5 = "question/resolved";
            if (r7 === r5) { block = 2687; continue; }
            r5 = arg2;
            r7 = r6.type;
            switch (r7) {
              case "deliverables/presented": block = 2602; break;
              case "session/title": block = 2532; break;
              case "turn/start": block = 2434; break;
              case "turn/end": block = 2259; break;
              case "user/message": block = 2026; break;
              case "compaction/start": block = 2002; break;
              case "compaction/end": block = 2002; break;
              case "compaction/summary": block = 2002; break;
              case "llm/retry-started": block = 2002; break;
              case "step/end": block = 1978; break;
              case "llm/retry": block = 1940; break;
              case "command/run": block = 1916; break;
              case "command/done": block = 1916; break;
              case "assistant/chunk": block = 1329; break;
              case "assistant/message": block = 997; break;
              case "tool/result": block = 931; break;
              case "session/queue": block = 853; break;
              case "session/jobs": block = 803; break;
              case "session/projection": block = 717; break;
              case "session/turn-facts": block = 580; break;
              case "session/live-steps": block = 400; break;
              case "session/workflow-runs": block = 290; break;
              case "session/question-reply": block = 140; break;
              default: block = 2681;
            }
            continue;
          case 140:
            r7 = r6.item;
            if (!r7) { block = 284; continue; }
            if (!(typeof r7 === "object")) { block = 284; continue; }
            r8 = r7.questionReply;
            r9 = r7.id;
            if (!(typeof r9 === "string")) { block = 278; continue; }
            r10 = r7.kind;
            r9 = "question-reply";
            if (!(r10 === r9)) { block = 278; continue; }
            if (!r8) { block = 248; continue; }
            r9 = globalThis;
            r12 = H.globalValue("Array");
            r11 = r12.isArray;
            r10 = r8.questions;
            r10 = Reflect.apply(r11, r12, [r10]);
            if (!r10) { block = 248; continue; }
            r10 = H.globalValue("Array");
            r9 = r10.isArray;
            r8 = r8.answers;
            r8 = Reflect.apply(r9, r10, [r8]);
            if (r8) { block = 254; continue; }
          case 248:
            r8 = [];
            return r8;
          case 254:
            r8 = {t: "upsert", message: null};
            r8.message = r7;
            r7 = [];
            r7[0] = r8;
            return r7;
          case 278:
            r7 = [];
            return r7;
          case 284:
            r7 = [];
            return r7;
          case 290:
            r7 = r6.data;
            r8 = r7;
            if (!r8) { block = 307; continue; }
            r8 = r7.runs;
          case 307:
            if (r8) { block = 316; continue; }
            r8 = r6.runs;
          case 316:
            r7 = globalThis;
            r9 = H.globalValue("Array");
            r7 = r9.isArray;
            r7 = Reflect.apply(r7, r9, [r8]);
            r9 = r8;
            if (r7) { block = 346; continue; }
            r7 = [];
            return r7;
          case 346:
            r8 = {t: "workflowRuns", runs: null};
            r10 = r4[0];
            r7 = r4[1];
            r7 = r7[5];
            r1 = void 0;
            r7 = Reflect.apply(r10, r1, [r7]);
            r7 = r7.workflowRunsFromFrame;
            r7 = Reflect.apply(r7, r1, [r9]);
            r8.runs = r7;
            r7 = [];
            r7[0] = r8;
            return r7;
          case 400:
            r7 = r6.data;
            r8 = r7;
            if (!r8) { block = 417; continue; }
            r8 = r7.steps;
          case 417:
            if (r8) { block = 426; continue; }
            r8 = r6.steps;
          case 426:
            r7 = globalThis;
            r9 = H.globalValue("Array");
            r7 = r9.isArray;
            r7 = Reflect.apply(r7, r9, [r8]);
            r10 = r8;
            if (r7) { block = 456; continue; }
            r7 = [];
            return r7;
          case 456:
            r8 = r6.full;
            r7 = r6.turn;
            r12 = r6.data;
            r9 = null;
            r1 = r12 == r9;
            r2 = void 0;
            r11 = void 0;
            if (r1) { block = 490; continue; }
            r11 = r12.turn;
          case 490:
            if (typeof r7 === "number") { block = 514; continue; }
            r9 = null;
            if (!(typeof r11 === "number")) { block = 511; continue; }
            r9 = r11;
          case 511:
            r7 = r9;
          case 514:
            r1 = true;
            r1 = r8 === r1;
            r8 = {t: "liveSteps", steps: null, full: null, turn: null};
            r11 = r4[0];
            r9 = r4[1];
            r9 = r9[4];
            r9 = Reflect.apply(r11, r2, [r9]);
            r9 = r9.liveStepsFromFrame;
            r9 = Reflect.apply(r9, r2, [r10]);
            r8.steps = r9;
            r8.full = r1;
            r8.turn = r7;
            r7 = [];
            r7[0] = r8;
            return r7;
          case 580:
            r7 = r6.data;
            r9 = r6;
            if (!r7) { block = 612; continue; }
            r7 = r6.data;
            r9 = r6;
            if (!(typeof r7 === "object")) { block = 612; continue; }
            r9 = r6.data;
          case 612:
            r7 = r9.turn;
            if (!(typeof r7 === "number")) { block = 711; continue; }
            r8 = globalThis;
            r10 = H.globalValue("Number");
            r8 = r10.isSafeInteger;
            r8 = Reflect.apply(r8, r10, [r7]);
            if (!r8) { block = 711; continue; }
            r0 = 0;
            if (r7 < r0) { block = 711; continue; }
            r8 = {t: "turnFacts", turn: null, facts: null};
            r8.turn = r7;
            r10 = r4[0];
            r7 = r4[1];
            r7 = r7[3];
            r1 = void 0;
            r7 = Reflect.apply(r10, r1, [r7]);
            r7 = r7.turnFactsOf;
            r7 = Reflect.apply(r7, r1, [r9]);
            r8.facts = r7;
            r7 = [];
            r7[0] = r8;
            return r7;
          case 711:
            r7 = [];
            return r7;
          case 717:
            r8 = r6.data;
            r7 = r8;
            if (!r7) { block = 733; continue; }
            r7 = r8.values;
          case 733:
            if (r7) { block = 741; continue; }
            r7 = r6.values;
          case 741:
            if (!r7) { block = 797; continue; }
            if (!(typeof r7 === "object")) { block = 797; continue; }
            r8 = globalThis;
            r9 = H.globalValue("Array");
            r8 = r9.isArray;
            r8 = Reflect.apply(r8, r9, [r7]);
            if (r8) { block = 797; continue; }
            r8 = {t: "sessionProjection", values: null};
            r8.values = r7;
            r7 = [];
            r7[0] = r8;
            return r7;
          case 797:
            r7 = [];
            return r7;
          case 803:
            r8 = r6.data;
            r7 = r8;
            if (!r7) { block = 820; continue; }
            r7 = r8.jobs;
          case 820:
            if (r7) { block = 829; continue; }
            r7 = r6.jobs;
          case 829:
            r8 = {t: "setJobs", value: null};
            r8.value = r7;
            r7 = [];
            r7[0] = r8;
            return r7;
          case 853:
            r7 = r6.data;
            r8 = r7;
            if (!r8) { block = 869; continue; }
            r8 = r7.items;
          case 869:
            if (r8) { block = 877; continue; }
            r8 = r6.items;
          case 877:
            r7 = globalThis;
            r9 = H.globalValue("Array");
            r7 = r9.isArray;
            r7 = Reflect.apply(r7, r9, [r8]);
            if (r7) { block = 904; continue; }
            r7 = [];
            block = 929; continue;
          case 904:
            r9 = {t: "setQueue", value: null};
            r9.value = r8;
            r8 = [];
            r8[0] = r9;
            r7 = r8;
          case 929:
            return r7;
          case 931:
            r8 = r4[0];
            r7 = r4[1];
            r7 = r7[2];
            r1 = void 0;
            r7 = Reflect.apply(r8, r1, [r7]);
            r7 = r7.toolResultStateFromEvent;
            r8 = Reflect.apply(r7, r1, [r6]);
            if (r8) { block = 970; continue; }
            r7 = [];
            block = 995; continue;
          case 970:
            r9 = {t: "toolResult", patch: null};
            r9.patch = r8;
            r8 = [];
            r8[0] = r9;
            r7 = r8;
          case 995:
            return r7;
          case 997:
            r8 = r4[0];
            r7 = r4[1];
            r7 = r7[2];
            r2 = void 0;
            r7 = Reflect.apply(r8, r2, [r7]);
            r7 = r7.messageFromEvent;
            r11 = Reflect.apply(r7, r2, [r6]);
            if (r11) { block = 1036; continue; }
            r7 = [];
            return r7;
          case 1036:
            r7 = r11.turn;
            if (typeof r7 === "number") { block = 1098; continue; }
            r8 = r6.data;
            r1 = null;
            r1 = r8 == r1;
            r7 = void 0;
            if (r1) { block = 1070; continue; }
            r7 = r8.turn;
          case 1070:
            if (typeof r7 === "number") { block = 1086; continue; }
            r8 = r5.currentTurn;
            block = 1096; continue;
          case 1086:
            r7 = r6.data;
            r8 = r7.turn;
          case 1096:
            block = 1103; continue;
          case 1098:
            r8 = r11.turn;
          case 1103:
            r7 = r6.data;
            r3 = null;
            r9 = null;
            if (!r7) { block = 1184; continue; }
            r10 = r7.turn;
            r12 = null;
            if (!(typeof r10 === "number")) { block = 1135; continue; }
            r12 = r7.turn;
          case 1135:
            r13 = r7.step;
            r10 = null;
            if (!(typeof r13 === "number")) { block = 1157; continue; }
            r10 = r7.step;
          case 1157:
            if (!(r12 === r3)) { block = 1167; continue; }
            r9 = null;
            if (r10 === r9) { block = 1184; continue; }
          case 1167:
            r7 = {turn: null, step: null};
            r7.turn = r12;
            r7.step = r10;
            r9 = r7;
          case 1184:
            r7 = [];
            if (r9 === r3) { block = 1288; continue; }
            r10 = r5.streamScope;
            r1 = false;
            if (r10 === r3) { block = 1265; continue; }
            r13 = r10.turn;
            r12 = r9.turn;
            r1 = false;
            if (!(r13 === r12)) { block = 1265; continue; }
            r12 = r10.step;
            r2 = r12 === r3;
            if (r2) { block = 1243; continue; }
            r12 = r9.step;
            r2 = r12 === r3;
          case 1243:
            if (r2) { block = 1262; continue; }
            r10 = r10.step;
            r9 = r9.step;
            r2 = r10 === r9;
          case 1262:
            r1 = r2;
          case 1265:
            if (!r1) { block = 1288; continue; }
            r10 = r7.push;
            r9 = {t: "streamAttemptReset", scope: null};
            r9 = Reflect.apply(r10, r7, [r9]);
          case 1288:
            r10 = r7.push;
            r9 = {t: "assistantMessage", message: null, turn: null};
            r9.message = r11;
            r9.turn = r8;
            r8 = {t: "bumpRevision"};
            r8 = Reflect.apply(r10, r7, [r9, r8]);
            return r7;
          case 1329:
            r10 = r6.data;
            if (!r10) { block = 1348; continue; }
            r7 = r6.data;
            r10 = r7.chunk;
          case 1348:
            if (!r10) { block = 1910; continue; }
            r7 = r10.index;
            if (!(typeof r7 === "number")) { block = 1910; continue; }
            r7 = r6.data;
            r2 = null;
            r11 = null;
            if (!r7) { block = 1448; continue; }
            r8 = r7.turn;
            r9 = null;
            if (!(typeof r8 === "number")) { block = 1399; continue; }
            r9 = r7.turn;
          case 1399:
            r12 = r7.step;
            r8 = null;
            if (!(typeof r12 === "number")) { block = 1421; continue; }
            r8 = r7.step;
          case 1421:
            if (!(r9 === r2)) { block = 1431; continue; }
            r11 = null;
            if (r8 === r11) { block = 1448; continue; }
          case 1431:
            r7 = {turn: null, step: null};
            r7.turn = r9;
            r7.step = r8;
            r11 = r7;
          case 1448:
            r7 = [];
            r1 = r11 !== r2;
            if (!r1) { block = 1531; continue; }
            r8 = r11.turn;
            if (r8 === r2) { block = 1531; continue; }
            r8 = r5.currentTurn;
            if (r8 === r2) { block = 1493; continue; }
            r9 = r11.turn;
            r8 = r5.currentTurn;
            if (!(r9 > r8)) { block = 1531; continue; }
          case 1493:
            r9 = r7.push;
            r8 = {t: "adoptTurn", turn: null, seq: null};
            r12 = r11.turn;
            r8.turn = r12;
            r12 = r6.seq;
            r8.seq = r12;
            r8 = Reflect.apply(r9, r7, [r8]);
          case 1531:
            if (!r1) { block = 1609; continue; }
            r8 = r5.streamScope;
            r1 = true;
            if (r8 === r2) { block = 1582; continue; }
            r12 = r8.turn;
            r9 = r11.turn;
            r2 = r12 !== r9;
            if (r2) { block = 1579; continue; }
            r9 = r8.step;
            r8 = r11.step;
            r2 = r9 !== r8;
          case 1579:
            r1 = r2;
          case 1582:
            if (!r1) { block = 1609; continue; }
            r9 = r7.push;
            r8 = {t: "streamAttemptReset", scope: null};
            r8.scope = r11;
            r8 = Reflect.apply(r9, r7, [r8]);
          case 1609:
            r9 = r7.push;
            r8 = r6.seq;
            r11 = void 0;
            if (!(typeof r8 === "number")) { block = 1634; continue; }
            r11 = r6.seq;
          case 1634:
            r8 = {t: "markStreamActive", seq: null};
            r8.seq = r11;
            r8 = Reflect.apply(r9, r7, [r8]);
            r11 = r10.index;
            r9 = r10.type;
            r8 = "text-delta";
            if (!(r9 === r8)) { block = 1686; continue; }
            r8 = r10.text;
            if (typeof r8 === "string") { block = 1875; continue; }
          case 1686:
            r9 = r10.type;
            r8 = "reasoning-delta";
            if (!(r9 === r8)) { block = 1714; continue; }
            r8 = r10.text;
            if (typeof r8 === "string") { block = 1840; continue; }
          case 1714:
            r9 = r10.type;
            r8 = "tool-call-delta";
            if (r9 === r8) { block = 1810; continue; }
            r9 = r10.type;
            r8 = "block-start";
            if (r9 === r8) { block = 1788; continue; }
            r9 = r10.type;
            r8 = "block-end";
            if (!(r9 === r8)) { block = 1908; continue; }
            r9 = r7.push;
            r8 = {t: "blockEnd", index: null};
            r8.index = r11;
            r8 = Reflect.apply(r9, r7, [r8]);
            block = 1908; continue;
          case 1788:
            r9 = r7.push;
            r8 = {t: "blockStart"};
            r8 = Reflect.apply(r9, r7, [r8]);
            block = 1908; continue;
          case 1810:
            r9 = r7.push;
            r8 = {t: "toolCallDelta", index: null, delta: null};
            r8.index = r11;
            r8.delta = r10;
            r8 = Reflect.apply(r9, r7, [r8]);
            block = 1908; continue;
          case 1840:
            r9 = r7.push;
            r8 = {t: "reasoningDelta", index: null, text: null};
            r8.index = r11;
            r12 = r10.text;
            r8.text = r12;
            r8 = Reflect.apply(r9, r7, [r8]);
            block = 1908; continue;
          case 1875:
            r9 = r7.push;
            r8 = {t: "textDelta", index: null, text: null};
            r8.index = r11;
            r10 = r10.text;
            r8.text = r10;
            r8 = Reflect.apply(r9, r7, [r8]);
          case 1908:
            return r7;
          case 1910:
            r7 = [];
            return r7;
          case 1916:
            r8 = {t: "structural", event: null};
            r8.event = r6;
            r7 = [];
            r7[0] = r8;
            return r7;
          case 1940:
            r7 = [];
            r8 = {t: "streamAttemptReset", scope: null};
            r7[0] = r8;
            r8 = {t: "structural", event: null};
            r8.event = r6;
            r7[1] = r8;
            return r7;
          case 1978:
            r8 = {t: "structural", event: null};
            r8.event = r6;
            r7 = [];
            r7[0] = r8;
            return r7;
          case 2002:
            r8 = {t: "structural", event: null};
            r8.event = r6;
            r7 = [];
            r7[0] = r8;
            return r7;
          case 2026:
            r8 = r4[0];
            r7 = r4[1];
            r9 = r7[2];
            r1 = void 0;
            r9 = Reflect.apply(r8, r1, [r9]);
            r9 = r9.userMessageOrigin;
            r10 = Reflect.apply(r9, r1, [r6]);
            r9 = "injected";
            if (r10 === r9) { block = 2253; continue; }
            r9 = "wake";
            if (r10 === r9) { block = 2197; continue; }
            r9 = "compaction";
            if (r10 === r9) { block = 2141; continue; }
            r9 = r7[2];
            r9 = Reflect.apply(r8, r1, [r9]);
            r9 = r9.messageFromEvent;
            r10 = Reflect.apply(r9, r1, [r6]);
            if (r10) { block = 2114; continue; }
            r9 = [];
            block = 2139; continue;
          case 2114:
            r11 = {t: "upsert", message: null};
            r11.message = r10;
            r10 = [];
            r10[0] = r11;
            r9 = r10;
          case 2139:
            return r9;
          case 2141:
            r9 = r7[2];
            r9 = Reflect.apply(r8, r1, [r9]);
            r9 = r9.structuralItemFromEvent;
            r10 = Reflect.apply(r9, r1, [r6]);
            if (r10) { block = 2170; continue; }
            r9 = [];
            block = 2195; continue;
          case 2170:
            r11 = {t: "upsertCompaction", item: null};
            r11.item = r10;
            r10 = [];
            r10[0] = r11;
            r9 = r10;
          case 2195:
            return r9;
          case 2197:
            r7 = r7[2];
            r7 = Reflect.apply(r8, r1, [r7]);
            r7 = r7.wakeMessageFromEvent;
            r8 = Reflect.apply(r7, r1, [r6]);
            if (r8) { block = 2226; continue; }
            r7 = [];
            block = 2251; continue;
          case 2226:
            r9 = {t: "upsert", message: null};
            r9.message = r8;
            r8 = [];
            r8[0] = r9;
            r7 = r8;
          case 2251:
            return r7;
          case 2253:
            r7 = [];
            return r7;
          case 2259:
            r8 = r6.data;
            r2 = null;
            r3 = r8 == r2;
            r1 = void 0;
            r7 = void 0;
            if (r3) { block = 2282; continue; }
            r7 = r8.turn;
          case 2282:
            if (typeof r7 === "number") { block = 2298; continue; }
            r10 = r5.currentTurn;
            block = 2308; continue;
          case 2298:
            r5 = r6.data;
            r10 = r5.turn;
          case 2308:
            r5 = r6.data;
            r3 = r5 == r2;
            r9 = void 0;
            if (r3) { block = 2341; continue; }
            r5 = r5.reason;
            r2 = r5 == r2;
            r9 = void 0;
            if (r2) { block = 2341; continue; }
            r9 = r5.kind;
          case 2341:
            r7 = r4[0];
            r5 = r4[1];
            r5 = r5[2];
            r5 = Reflect.apply(r7, r1, [r5]);
            r5 = r5.structuralItemFromEvent;
            r8 = Reflect.apply(r5, r1, [r6]);
            r5 = [];
            r7 = {t: "bumpRevision"};
            r5[0] = r7;
            r7 = {t: "turnEnd", turn: null, seq: null, time: null, reason: null, structural: null};
            r7.turn = r10;
            r10 = r6.seq;
            r7.seq = r10;
            r10 = r6.time;
            r7.time = r10;
            r7.reason = r9;
            r7.structural = r8;
            r5[1] = r7;
            return r5;
          case 2434:
            r7 = r6.data;
            r8 = null;
            r1 = r7 == r8;
            r5 = void 0;
            if (r1) { block = 2455; continue; }
            r5 = r7.turn;
          case 2455:
            r8 = null;
            if (!(typeof r5 === "number")) { block = 2475; continue; }
            r5 = r6.data;
            r8 = r5.turn;
          case 2475:
            r5 = [];
            r7 = {t: "bumpRevision"};
            r5[0] = r7;
            r7 = {t: "turnStart", turn: null, seq: null, time: null};
            r7.turn = r8;
            r8 = r6.seq;
            r7.seq = r8;
            r8 = r6.time;
            r7.time = r8;
            r5[1] = r7;
            return r5;
          case 2532:
            r7 = r6.data;
            r1 = null;
            r1 = r7 == r1;
            r5 = void 0;
            if (r1) { block = 2553; continue; }
            r5 = r7.title;
          case 2553:
            r7 = r6.data;
            if (!r7) { block = 2572; continue; }
            if (!r5) { block = 2572; continue; }
            if (typeof r5 === "string") { block = 2578; continue; }
          case 2572:
            r7 = [];
            return r7;
          case 2578:
            r7 = {t: "setTitle", value: null};
            r7.value = r5;
            r5 = [];
            r5[0] = r7;
            return r5;
          case 2602:
            r7 = r4[0];
            r5 = r4[1];
            r5 = r5[1];
            r1 = void 0;
            r5 = Reflect.apply(r7, r1, [r5]);
            r5 = r5.presentedFilesOf;
            r5 = Reflect.apply(r5, r1, [r6]);
            if (r5 === r1) { block = 2675; continue; }
            r7 = {t: "presented", turn: null, files: null};
            r8 = r5.turn;
            r7.turn = r8;
            r5 = r5.files;
            r7.files = r5;
            r5 = [];
            r5[0] = r7;
            block = 2679; continue;
          case 2675:
            r5 = [];
          case 2679:
            return r5;
          case 2681:
            r5 = [];
            return r5;
          case 2687:
            r5 = r6.questionRpcId;
            if (typeof r5 === "string") { block = 2707; continue; }
            r5 = [];
            return r5;
          case 2707:
            r7 = {t: "clearPendingQuestion", rpcId: null};
            r5 = r6.questionRpcId;
            r7.rpcId = r5;
            r5 = [];
            r5[0] = r7;
            return r5;
          case 2737:
            r7 = r4[0];
            r5 = r4[1];
            r4 = r5[0];
            r1 = void 0;
            r4 = Reflect.apply(r7, r1, [r4]);
            r4 = r4.parseApprovalRequest;
            r4 = Reflect.apply(r4, r1, [r6]);
            if (r4) { block = 2824; continue; }
            r5 = r5[0];
            r5 = Reflect.apply(r7, r1, [r5]);
            r5 = r5.resolvedApprovalId;
            r5 = Reflect.apply(r5, r1, [r6]);
            if (r5 === r1) { block = 2818; continue; }
            r7 = {t: "clearApproval", approvalId: null};
            r7.approvalId = r5;
            r5 = [];
            r5[0] = r7;
            block = 2822; continue;
          case 2818:
            r5 = [];
          case 2822:
            return r5;
          case 2824:
            r5 = {t: "setApproval", value: null};
            r5.value = r4;
            r4 = [];
            r4[0] = r5;
            return r4;
          case 2848:
            r4 = r6.rpcId;
            if (!(typeof r4 === "string")) { block = 2946; continue; }
            r4 = r6.sessionId;
            if (!(typeof r4 === "string")) { block = 2946; continue; }
            r4 = globalThis;
            r7 = H.globalValue("Array");
            r5 = r7.isArray;
            r4 = r6.questions;
            r4 = Reflect.apply(r5, r7, [r4]);
            if (!r4) { block = 2946; continue; }
            r4 = r6.questions;
            r4 = r4.length;
            r0 = 0;
            if (!(r4 > r0)) { block = 2946; continue; }
            r7 = r6.questions;
            r5 = r7.every;
            r1 = void 0;
            r4 = make27861(r1);
            r4 = Reflect.apply(r5, r7, [r4]);
            if (r4) { block = 2952; continue; }
          case 2946:
            r4 = [];
            return r4;
          case 2952:
            r5 = {t: "setPendingQuestion", value: null};
            r4 = {rpcId: null, sessionId: null, questions: null};
            r7 = r6.rpcId;
            r4.rpcId = r7;
            r7 = r6.sessionId;
            r4.sessionId = r7;
            r6 = r6.questions;
            r4.questions = r6;
            r5.value = r4;
            r4 = [];
            r4[0] = r5;
            return r4;
        }
      }
    }, env);
  }

  // F27861
  function make27861(env) {
    return H.capture(function fn27861(arg1) {
      var r0, r1, r2, r3;
      r2 = arg1;
      r1 = r2;
      if (r1) {
        r3 = r2.id;
        r1 = typeof r3 === "string";
      }
      if (r1) {
        r2 = r2.question;
        r1 = typeof r2 === "string";
      }
      return r1;
    }, env);
  }

  return make2561(void 0);
};
