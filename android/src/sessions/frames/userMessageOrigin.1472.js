// Metro 1472 · userMessageOrigin
module.exports = function(H) {
  // F1473
  function make1473(env) {
    return H.capture(function module1472(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_structuralItemFromEvent = make10511(void 0);
      scope[2] = fn_structuralItemFromEvent;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.applyStructuralEvent = make10512(scope);
      exports.normalizeStructuralItem = make10514(void 0);
      exports.structuralItemFromEvent = fn_structuralItemFromEvent;
      exports.upsertCompactionCheckpoint = make10513(scope);
      exports.userMessageOrigin = make10510(void 0);
      return void 0;
    }, env);
  }

  // F10510 · userMessageOrigin
  function make10510(env) {
    return H.capture(function userMessageOrigin(arg1) {
      var r0, r1, r2, r3, r4;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            r4 = r2.type;
            r3 = "user/message";
            if (!(r4 === r3)) { block = 159; continue; }
            r4 = r2.data;
            r0 = null;
            r3 = null;
            if (!r4) { block = 53; continue; }
            r4 = r2.data;
            r3 = null;
            if (!(typeof r4 === "object")) { block = 53; continue; }
            r3 = r2.data;
          case 53:
            r1 = r3 == r0;
            r0 = void 0;
            r2 = void 0;
            if (r1) { block = 69; continue; }
            r2 = r3.source;
          case 69:
            if (!r2) { block = 153; continue; }
            if (!(typeof r2 === "object")) { block = 153; continue; }
            r3 = r2.kind;
            if (r3 === r0) { block = 147; continue; }
            r4 = "user";
            if (r3 === r4) { block = 147; continue; }
            r4 = "plugin";
            if (!(r3 === r4)) { block = 119; continue; }
            r4 = r2.plugin;
            r2 = "compact";
            if (r4 === r2) { block = 141; continue; }
          case 119:
            r2 = "schedule";
            if (r3 === r2) { block = 135; continue; }
            r2 = "injected";
            return r2;
          case 135:
            r2 = "wake";
            return r2;
          case 141:
            r2 = "compaction";
            return r2;
          case 147:
            r2 = "user";
            return r2;
          case 153:
            r2 = "user";
            return r2;
          case 159:
            r2 = "injected";
            return r2;
        }
      }
    }, env);
  }

  // F10511 · structuralItemFromEvent
  function make10511(env) {
    return H.capture(function structuralItemFromEvent(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            r5 = r4.type;
            r3 = "user/message";
            if (r5 === r3) { block = 1908; continue; }
            r5 = r4.type;
            r3 = "compaction/start";
            if (r5 === r3) { block = 1684; continue; }
            r5 = r4.type;
            r3 = "compaction/end";
            if (r5 === r3) { block = 1401; continue; }
            r5 = r4.type;
            r3 = "llm/retry";
            if (r5 === r3) { block = 870; continue; }
            r5 = r4.type;
            r3 = "llm/retry-started";
            if (r5 === r3) { block = 870; continue; }
            r5 = r4.type;
            r3 = "command/run";
            if (r5 === r3) { block = 752; continue; }
            r5 = r4.type;
            r3 = "command/done";
            if (r5 === r3) { block = 526; continue; }
            r5 = r4.type;
            r3 = "turn/end";
            if (!(r5 === r3)) { block = 321; continue; }
            r3 = r4.data;
            r0 = null;
            r5 = null;
            if (!r3) { block = 179; continue; }
            r3 = r4.data;
            r5 = null;
            if (!(typeof r3 === "object")) { block = 179; continue; }
            r5 = r4.data;
          case 179:
            r3 = null;
            if (!r5) { block = 214; continue; }
            r6 = r5.reason;
            r3 = null;
            if (!r6) { block = 214; continue; }
            r6 = r5.reason;
            r3 = null;
            if (!(typeof r6 === "object")) { block = 214; continue; }
            r3 = r5.reason;
          case 214:
            r7 = r5;
            if (!r7) { block = 225; continue; }
            r7 = r5.turn;
          case 225:
            if (!r3) { block = 524; continue; }
            r1 = void 0;
            if (r7 === r1) { block = 524; continue; }
            if (r7 === r0) { block = 524; continue; }
            r5 = globalThis;
            r6 = H.globalValue("String");
            r7 = Reflect.apply(r6, r1, [r7]);
            r5 = H.globalValue("HermesInternal");
            r6 = r5.concat;
            r5 = "turn-";
            r5 = Reflect.apply(r6, r5, [r7]);
            r7 = r3.kind;
            r6 = "error";
            if (r7 === r6) { block = 395; continue; }
            r7 = r3.kind;
            r6 = "max-tokens";
            if (r7 === r6) { block = 360; continue; }
            r7 = r3.kind;
            r6 = "aborted";
            if (r7 === r6) { block = 325; continue; }
          case 321:
            r2 = null;
            return r2;
          case 325:
            r6 = {id: null, seq: null, time: null, kind: "turn-aborted", text: ""};
            r6.id = r5;
            r7 = r4.seq;
            r6.seq = r7;
            r7 = r4.time;
            r6.time = r7;
            return r6;
          case 360:
            r6 = {id: null, seq: null, time: null, kind: "max-tokens", text: ""};
            r6.id = r5;
            r7 = r4.seq;
            r6.seq = r7;
            r7 = r4.time;
            r6.time = r7;
            return r6;
          case 395:
            r7 = r3.error;
            r6 = null;
            if (!r7) { block = 425; continue; }
            r7 = r3.error;
            r6 = null;
            if (!(typeof r7 === "object")) { block = 425; continue; }
            r6 = r3.error;
          case 425:
            r3 = {id: null, seq: null, time: null, kind: "turn-error", errorMessage: null, errorCode: null, text: ""};
            r3.id = r5;
            r5 = r4.seq;
            r3.seq = r5;
            r5 = r4.time;
            r3.time = r5;
            r8 = "";
            r5 = r8;
            if (!r6) { block = 489; continue; }
            r7 = r6.message;
            r5 = r8;
            if (!(typeof r7 === "string")) { block = 489; continue; }
            r5 = r6.message;
          case 489:
            r3.errorMessage = r5;
            r5 = void 0;
            if (!r6) { block = 518; continue; }
            r7 = r6.code;
            r5 = void 0;
            if (!(typeof r7 === "string")) { block = 518; continue; }
            r5 = r6.code;
          case 518:
            r3.errorCode = r5;
            return r3;
          case 524:
            return r0;
          case 526:
            r3 = r4.data;
            r0 = null;
            r7 = null;
            if (!r3) { block = 558; continue; }
            r3 = r4.data;
            r7 = null;
            if (!(typeof r3 === "object")) { block = 558; continue; }
            r7 = r4.data;
          case 558:
            r5 = r7;
            if (!r5) { block = 570; continue; }
            r5 = r7.commandId;
          case 570:
            if (!(typeof r5 === "string")) { block = 750; continue; }
            if (!r5) { block = 750; continue; }
            r6 = r7.kind;
            r3 = "success";
            if (r6 === r3) { block = 612; continue; }
            r8 = r7.kind;
            r3 = "error";
            r6 = void 0;
            if (!(r8 === r3)) { block = 617; continue; }
          case 612:
            r6 = r7.kind;
          case 617:
            r3 = {id: null, seq: null, time: null, kind: "command", commandStatus: "done"};
            r3.id = r5;
            r5 = r4.seq;
            r3.seq = r5;
            r5 = r4.time;
            r3.time = r5;
            r1 = void 0;
            if (r6 === r1) { block = 668; continue; }
            r5 = {commandResultKind: null};
            r5.commandResultKind = r6;
            block = 670; continue;
          case 668:
            r5 = {};
          case 670:
            r13 = r3;
            r12 = r5;
            r5 = H.spread(r13, r12);
            r5 = r7.text;
            if (!(typeof r5 === "string")) { block = 706; continue; }
            r6 = r7.text;
            r5 = "";
            if (!(r6 === r5)) { block = 710; continue; }
          case 706:
            r5 = {};
            block = 728; continue;
          case 710:
            r6 = {commandText: null};
            r7 = r7.text;
            r6.commandText = r7;
            r5 = r6;
          case 728:
            r13 = r3;
            r12 = r5;
            r5 = H.spread(r13, r12);
            r5 = "";
            H.own(r3, "text", r5);
            return r3;
          case 750:
            return r0;
          case 752:
            r5 = r4.data;
            r0 = null;
            r3 = null;
            if (!r5) { block = 784; continue; }
            r5 = r4.data;
            r3 = null;
            if (!(typeof r5 === "object")) { block = 784; continue; }
            r3 = r4.data;
          case 784:
            r6 = r3;
            if (!r3) { block = 796; continue; }
            r6 = r3.commandId;
          case 796:
            r5 = r3;
            if (!r5) { block = 807; continue; }
            r5 = r3.name;
          case 807:
            if (!(typeof r6 === "string")) { block = 868; continue; }
            if (!r6) { block = 868; continue; }
            if (!(typeof r5 === "string")) { block = 868; continue; }
            if (!r5) { block = 868; continue; }
            r3 = {id: null, seq: null, time: null, kind: "command", commandName: null, commandStatus: "running", text: ""};
            r3.id = r6;
            r6 = r4.seq;
            r3.seq = r6;
            r6 = r4.time;
            r3.time = r6;
            r3.commandName = r5;
            return r3;
          case 868:
            return r0;
          case 870:
            r3 = r4.data;
            r0 = null;
            r6 = null;
            if (!r3) { block = 902; continue; }
            r3 = r4.data;
            r6 = null;
            if (!(typeof r3 === "object")) { block = 902; continue; }
            r6 = r4.data;
          case 902:
            r3 = r6;
            if (!r3) { block = 916; continue; }
            r3 = r6.retryId;
          case 916:
            if (!(typeof r3 === "string")) { block = 1399; continue; }
            if (!r3) { block = 1399; continue; }
            r5 = {id: null, seq: null, time: null, kind: "retry", text: ""};
            r5.id = r3;
            r3 = r4.seq;
            r5.seq = r3;
            r3 = r4.time;
            r5.time = r3;
            r7 = r4.type;
            r3 = "llm/retry-started";
            if (r7 === r3) { block = 1293; continue; }
            r3 = {};
            r13 = r3;
            r12 = r5;
            r7 = H.spread(r13, r12);
            r7 = "scheduled";
            H.own(r3, "retryStatus", r7);
            r8 = r6.turn;
            r7 = void 0;
            if (!(typeof r8 === "number")) { block = 1023; continue; }
            r7 = r6.turn;
          case 1023:
            H.own(r3, "retryTurn", r7);
            r8 = r6.step;
            r7 = void 0;
            if (!(typeof r8 === "number")) { block = 1051; continue; }
            r7 = r6.step;
          case 1051:
            H.own(r3, "retryStep", r7);
            r8 = r6.mode;
            r7 = "always";
            if (r8 === r7) { block = 1093; continue; }
            r11 = r6.mode;
            r9 = "normal";
            r8 = void 0;
            if (!(r11 === r9)) { block = 1090; continue; }
            r8 = r9;
          case 1090:
            r7 = r8;
          case 1093:
            H.own(r3, "retryMode", r7);
            r8 = r6.retry;
            r7 = 1;
            if (!(typeof r8 === "number")) { block = 1122; continue; }
            r7 = r6.retry;
          case 1122:
            H.own(r3, "retryCount", r7);
            r8 = r6.maxRetries;
            r7 = void 0;
            if (!(typeof r8 === "number")) { block = 1150; continue; }
            r7 = r6.maxRetries;
          case 1150:
            H.own(r3, "maxRetries", r7);
            r8 = r6.delayMs;
            r7 = void 0;
            if (!(typeof r8 === "number")) { block = 1178; continue; }
            r7 = r6.delayMs;
          case 1178:
            H.own(r3, "delayMs", r7);
            r9 = r6.failure;
            if (typeof r9 === "string") { block = 1272; continue; }
            r7 = null;
            if (!r9) { block = 1285; continue; }
            r7 = null;
            if (!(typeof r9 === "object")) { block = 1285; continue; }
            r8 = r9.code;
            r11 = void 0;
            if (!(typeof r8 === "string")) { block = 1233; continue; }
            r11 = r9.code;
          case 1233:
            r8 = {code: null, message: null};
            r8.code = r11;
            r11 = r9.message;
            r10 = void 0;
            if (!(typeof r11 === "string")) { block = 1263; continue; }
            r10 = r9.message;
          case 1263:
            r8.message = r10;
            r7 = r8;
            block = 1285; continue;
          case 1272:
            r8 = {message: null};
            r8.message = r9;
            r7 = r8;
          case 1285:
            H.own(r3, "failure", r7);
            return r3;
          case 1293:
            r3 = {};
            r13 = r3;
            r12 = r5;
            r5 = H.spread(r13, r12);
            r5 = "started";
            H.own(r3, "retryStatus", r5);
            r8 = r6.turn;
            r7 = void 0;
            if (!(typeof r8 === "number")) { block = 1335; continue; }
            r7 = r6.turn;
          case 1335:
            H.own(r3, "retryTurn", r7);
            r8 = r6.step;
            r7 = void 0;
            if (!(typeof r8 === "number")) { block = 1363; continue; }
            r7 = r6.step;
          case 1363:
            H.own(r3, "retryStep", r7);
            r7 = r6.retry;
            r5 = void 0;
            if (!(typeof r7 === "number")) { block = 1391; continue; }
            r5 = r6.retry;
          case 1391:
            H.own(r3, "retryCount", r5);
            return r3;
          case 1399:
            return r0;
          case 1401:
            r5 = r4.data;
            r0 = null;
            r3 = null;
            if (!r5) { block = 1433; continue; }
            r5 = r4.data;
            r3 = null;
            if (!(typeof r5 === "object")) { block = 1433; continue; }
            r3 = r4.data;
          case 1433:
            r7 = r3;
            if (!r3) { block = 1445; continue; }
            r7 = r3.compactionId;
          case 1445:
            if (!(typeof r7 === "string")) { block = 1682; continue; }
            if (!r7) { block = 1682; continue; }
            r5 = null;
            if (!r3) { block = 1499; continue; }
            r6 = r3.error;
            r5 = null;
            if (!(typeof r6 === "string")) { block = 1499; continue; }
            r8 = r3.error;
            r6 = "";
            r5 = null;
            if (r8 === r6) { block = 1499; continue; }
            r5 = r3.error;
          case 1499:
            r8 = r3;
            if (!r8) { block = 1510; continue; }
            r8 = r3.turn;
          case 1510:
            r1 = void 0;
            r6 = void 0;
            if (!r3) { block = 1555; continue; }
            r9 = r3.sourceCommandId;
            r6 = void 0;
            if (!(typeof r9 === "string")) { block = 1555; continue; }
            r10 = r3.sourceCommandId;
            r9 = "";
            r6 = void 0;
            if (r10 === r9) { block = 1555; continue; }
            r6 = r3.sourceCommandId;
          case 1555:
            r3 = {id: null, seq: null, time: null, kind: "compaction", compactionState: null, compactionError: null};
            r3.id = r7;
            r7 = r4.seq;
            r3.seq = r7;
            r7 = r4.time;
            r3.time = r7;
            r7 = "done";
            if (!r5) { block = 1599; continue; }
            r7 = "failed";
          case 1599:
            r3.compactionState = r7;
            r3.compactionError = r5;
            if (typeof r8 === "number") { block = 1619; continue; }
            r5 = {};
            block = 1632; continue;
          case 1619:
            r7 = {compactionTurn: null};
            r7.compactionTurn = r8;
            r5 = r7;
          case 1632:
            r13 = r3;
            r12 = r5;
            r5 = H.spread(r13, r12);
            if (r6 === r1) { block = 1658; continue; }
            r5 = {compactionCommandId: null};
            r5.compactionCommandId = r6;
            block = 1660; continue;
          case 1658:
            r5 = {};
          case 1660:
            r13 = r3;
            r12 = r5;
            r5 = H.spread(r13, r12);
            r5 = "";
            H.own(r3, "text", r5);
            return r3;
          case 1682:
            return r0;
          case 1684:
            r5 = r4.data;
            r0 = null;
            r3 = null;
            if (!r5) { block = 1716; continue; }
            r5 = r4.data;
            r3 = null;
            if (!(typeof r5 === "object")) { block = 1716; continue; }
            r3 = r4.data;
          case 1716:
            r5 = r3;
            if (!r3) { block = 1728; continue; }
            r5 = r3.compactionId;
          case 1728:
            if (!(typeof r5 === "string")) { block = 1906; continue; }
            if (!r5) { block = 1906; continue; }
            r8 = r3;
            if (!r8) { block = 1753; continue; }
            r8 = r3.turn;
          case 1753:
            r1 = void 0;
            r6 = void 0;
            if (!r3) { block = 1798; continue; }
            r7 = r3.sourceCommandId;
            r6 = void 0;
            if (!(typeof r7 === "string")) { block = 1798; continue; }
            r9 = r3.sourceCommandId;
            r7 = "";
            r6 = void 0;
            if (r9 === r7) { block = 1798; continue; }
            r6 = r3.sourceCommandId;
          case 1798:
            r3 = {id: null, seq: null, time: null, kind: "compaction", compactionState: "running"};
            r3.id = r5;
            r5 = r4.seq;
            r3.seq = r5;
            r5 = r4.time;
            r3.time = r5;
            if (typeof r8 === "number") { block = 1843; continue; }
            r5 = {};
            block = 1856; continue;
          case 1843:
            r7 = {compactionTurn: null};
            r7.compactionTurn = r8;
            r5 = r7;
          case 1856:
            r13 = r3;
            r12 = r5;
            r5 = H.spread(r13, r12);
            if (r6 === r1) { block = 1882; continue; }
            r5 = {compactionCommandId: null};
            r5.compactionCommandId = r6;
            block = 1884; continue;
          case 1882:
            r5 = {};
          case 1884:
            r13 = r3;
            r12 = r5;
            r5 = H.spread(r13, r12);
            r5 = "";
            H.own(r3, "text", r5);
            return r3;
          case 1906:
            return r0;
          case 1908:
            r5 = r4.data;
            r0 = null;
            r3 = null;
            if (!r5) { block = 1940; continue; }
            r5 = r4.data;
            r3 = null;
            if (!(typeof r5 === "object")) { block = 1940; continue; }
            r3 = r4.data;
          case 1940:
            if (r3) { block = 1945; continue; }
            return r0;
          case 1945:
            r3 = r3.source;
            if (!r3) { block = 2119; continue; }
            if (!(typeof r3 === "object")) { block = 2119; continue; }
            r6 = r3.kind;
            r5 = "user";
            if (r6 === r5) { block = 2117; continue; }
            r5 = "plugin";
            if (!(r6 === r5)) { block = 2002; continue; }
            r6 = r3.plugin;
            r5 = "compact";
            if (r6 === r5) { block = 2004; continue; }
          case 2002:
            return r0;
          case 2004:
            r5 = r3.compactionId;
            if (!(typeof r5 === "string")) { block = 2115; continue; }
            if (!r5) { block = 2115; continue; }
            r6 = r3.sourceCommandId;
            r3 = {id: null, seq: null, time: null, kind: "compaction", compactionState: "done", compactionSummary: null, shadowedItemCount: null, shadowedTokenCount: null};
            r3.id = r5;
            r5 = r4.seq;
            r3.seq = r5;
            r4 = r4.time;
            r3.time = r4;
            if (!(typeof r6 === "string")) { block = 2076; continue; }
            r4 = "";
            if (!(r6 === r4)) { block = 2080; continue; }
          case 2076:
            r4 = {};
            block = 2093; continue;
          case 2080:
            r5 = {compactionCommandId: null};
            r5.compactionCommandId = r6;
            r4 = r5;
          case 2093:
            r13 = r3;
            r12 = r4;
            r4 = H.spread(r13, r12);
            r4 = "";
            H.own(r3, "text", r4);
            return r3;
          case 2115:
            return r0;
          case 2117:
            return r0;
          case 2119:
            return r0;
        }
      }
    }, env);
  }

  // F10512 · applyStructuralEvent
  function make10512(env) {
    return H.capture(function applyStructuralEvent(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = env;
            r6 = H.scope(null);
            r7 = arg1;
            r6[0] = r7;
            r12 = arg2;
            r10 = r12.type;
            r9 = "step/end";
            if (r10 === r9) { block = 49; continue; }
            r10 = r12.type;
            r9 = "turn/end";
            if (!(r10 === r9)) { block = 161; continue; }
          case 49:
            r10 = r12.data;
            r9 = null;
            r11 = null;
            if (!r10) { block = 81; continue; }
            r10 = r12.data;
            r11 = null;
            if (!(typeof r10 === "object")) { block = 81; continue; }
            r11 = r12.data;
          case 81:
            r6[1] = r11;
            r5 = r11 == r9;
            r3 = void 0;
            r10 = void 0;
            if (r5) { block = 101; continue; }
            r10 = r11.turn;
          case 101:
            r6[2] = r10;
            r14 = r12.type;
            r13 = "turn/end";
            r5 = r14 === r13;
            r6[3] = r5;
            if (!(typeof r10 === "number")) { block = 161; continue; }
            if (r5) { block = 1482; continue; }
            r2 = r11 == r9;
            r10 = void 0;
            if (r2) { block = 153; continue; }
            r10 = r11.step;
          case 153:
            if (typeof r10 === "number") { block = 1482; continue; }
          case 161:
            r11 = r12.type;
            r10 = "compaction/start";
            if (r11 === r10) { block = 1264; continue; }
            r11 = r12.type;
            r10 = "compaction/end";
            if (r11 === r10) { block = 1016; continue; }
            r11 = r12.type;
            r10 = "compaction/summary";
            if (r11 === r10) { block = 657; continue; }
            r11 = r12.type;
            r10 = "llm/retry-started";
            if (r11 === r10) { block = 546; continue; }
            r11 = r12.type;
            r10 = "command/done";
            if (r11 === r10) { block = 296; continue; }
            r10 = r8[2];
            r2 = void 0;
            r13 = Reflect.apply(r10, r2, [r12]);
            r10 = r7;
            if (!r13) { block = 294; continue; }
            r14 = r8[0];
            r11 = r8[1];
            r11 = r11[0];
            r11 = Reflect.apply(r14, r2, [r11]);
            r11 = r11.upsertMessages;
            r10 = Reflect.apply(r11, r2, [r7, r13]);
          case 294:
            return r10;
          case 296:
            r10 = r8[2];
            r2 = void 0;
            r11 = Reflect.apply(r10, r2, [r12]);
            r6[5] = r11;
            if (r11) { block = 316; continue; }
            return r7;
          case 316:
            r13 = r7.findIndex;
            r10 = make22671(r6);
            r13 = Reflect.apply(r13, r7, [r10]);
            r0 = 0;
            if (r13 < r0) { block = 515; continue; }
            r10 = r7.slice;
            r14 = Reflect.apply(r10, r7, []);
            r10 = {};
            r20 = r14[r13];
            r21 = r10;
            r15 = H.spread(r21, r20);
            r15 = "done";
            H.own(r10, "commandStatus", r15);
            r15 = r11.commandResultKind;
            if (r15 === r2) { block = 401; continue; }
            r15 = {commandResultKind: null};
            r16 = r11.commandResultKind;
            r15.commandResultKind = r16;
            block = 403; continue;
          case 401:
            r15 = {};
          case 403:
            r21 = r10;
            r20 = r15;
            r15 = H.spread(r21, r20);
            r15 = r11.commandText;
            if (r15 === r2) { block = 441; continue; }
            r15 = {commandText: null};
            r16 = r11.commandText;
            r15.commandText = r16;
            block = 443; continue;
          case 441:
            r15 = {};
          case 443:
            r21 = r10;
            r20 = r15;
            r15 = H.spread(r21, r20);
            r15 = r11.seq;
            H.own(r10, "seq", r15);
            r15 = r11.time;
            H.own(r10, "time", r15);
            r14[r13] = r10;
            r13 = r14.sort;
            r15 = r8[0];
            r10 = r8[1];
            r10 = r10[0];
            r10 = Reflect.apply(r15, r2, [r10]);
            r10 = r10.bySeq;
            r10 = Reflect.apply(r13, r14, [r10]);
            return r10;
          case 515:
            r13 = r8[0];
            r10 = r8[1];
            r10 = r10[0];
            r10 = Reflect.apply(r13, r2, [r10]);
            r10 = r10.upsertMessages;
            r10 = Reflect.apply(r10, r2, [r7, r11]);
            return r10;
          case 546:
            r10 = r8[2];
            r2 = void 0;
            r11 = Reflect.apply(r10, r2, [r12]);
            r6[4] = r11;
            if (r11) { block = 566; continue; }
            return r7;
          case 566:
            r13 = r7.findIndex;
            r10 = make22670(r6);
            r14 = Reflect.apply(r13, r7, [r10]);
            r0 = 0;
            if (r14 < r0) { block = 626; continue; }
            r10 = r7.slice;
            r10 = Reflect.apply(r10, r7, []);
            r13 = {};
            r20 = r10[r14];
            r21 = r13;
            r15 = H.spread(r21, r20);
            r15 = "started";
            H.own(r13, "retryStatus", r15);
            r10[r14] = r13;
            return r10;
          case 626:
            r13 = r8[0];
            r10 = r8[1];
            r10 = r10[0];
            r10 = Reflect.apply(r13, r2, [r10]);
            r10 = r10.upsertMessages;
            r10 = Reflect.apply(r10, r2, [r7, r11]);
            return r10;
          case 657:
            r13 = r8[0];
            r10 = r8[1];
            r11 = r10[1];
            r2 = void 0;
            r11 = Reflect.apply(r13, r2, [r11]);
            r11 = r11.compactionItemFromSummary;
            r11 = Reflect.apply(r11, r2, [r12, r7]);
            if (r11) { block = 693; continue; }
            return r7;
          case 693:
            r14 = H.scope(null);
            r14[0] = r11;
            r16 = r7.findIndex;
            r15 = make22666(r14);
            r15 = Reflect.apply(r16, r7, [r15]);
            r0 = 0;
            if (r15 >= r0) { block = 757; continue; }
            r16 = r11.compactionTurn;
            r15 = -1;
            if (r16 === r2) { block = 757; continue; }
            r16 = r7.findIndex;
            r14 = make22667(r14);
            r15 = Reflect.apply(r16, r7, [r14]);
          case 757:
            if (r15 < r0) { block = 993; continue; }
            r14 = r7.slice;
            r16 = Reflect.apply(r14, r7, []);
            r14 = {};
            r20 = r16[r15];
            r21 = r14;
            r17 = H.spread(r21, r20);
            r17 = "done";
            H.own(r14, "compactionState", r17);
            r4 = null;
            H.own(r14, "compactionError", r4);
            r17 = r11.compactionSummary;
            H.own(r14, "compactionSummary", r17);
            r17 = r11.shadowedItemCount;
            H.own(r14, "shadowedItemCount", r17);
            r17 = r11.shadowedTokenCount;
            H.own(r14, "shadowedTokenCount", r17);
            r17 = r11.shadowedTurnFrom;
            if (r17 == r4) { block = 868; continue; }
            r17 = {shadowedTurnFrom: null};
            r18 = r11.shadowedTurnFrom;
            r17.shadowedTurnFrom = r18;
            block = 870; continue;
          case 868:
            r17 = {};
          case 870:
            r21 = r14;
            r20 = r17;
            r17 = H.spread(r21, r20);
            r17 = r11.shadowedTurnTo;
            if (r17 == r4) { block = 908; continue; }
            r17 = {shadowedTurnTo: null};
            r18 = r11.shadowedTurnTo;
            r17.shadowedTurnTo = r18;
            block = 910; continue;
          case 908:
            r17 = {};
          case 910:
            r21 = r14;
            r20 = r17;
            r17 = H.spread(r21, r20);
            r17 = r11.compactionCommandId;
            if (r17) { block = 933; continue; }
            r17 = {};
            block = 952; continue;
          case 933:
            r18 = {compactionCommandId: null};
            r19 = r11.compactionCommandId;
            r18.compactionCommandId = r19;
            r17 = r18;
          case 952:
            r21 = r14;
            r20 = r17;
            r17 = H.spread(r21, r20);
            r16[r15] = r14;
            r15 = r16.sort;
            r14 = r10[0];
            r14 = Reflect.apply(r13, r2, [r14]);
            r14 = r14.bySeq;
            r14 = Reflect.apply(r15, r16, [r14]);
            return r14;
          case 993:
            r10 = r10[0];
            r10 = Reflect.apply(r13, r2, [r10]);
            r10 = r10.upsertMessages;
            r10 = Reflect.apply(r10, r2, [r7, r11]);
            return r10;
          case 1016:
            r10 = r8[2];
            r2 = void 0;
            r13 = Reflect.apply(r10, r2, [r12]);
            r10 = r7;
            if (!r13) { block = 1262; continue; }
            r11 = H.scope(null);
            r11[0] = r13;
            r15 = r7.findIndex;
            r14 = make22666(r11);
            r15 = Reflect.apply(r15, r7, [r14]);
            r0 = 0;
            if (r15 >= r0) { block = 1100; continue; }
            r14 = r13.compactionTurn;
            r15 = -1;
            if (r14 === r2) { block = 1100; continue; }
            r14 = r7.findIndex;
            r11 = make22667(r11);
            r15 = Reflect.apply(r14, r7, [r11]);
          case 1100:
            if (r15 < r0) { block = 1233; continue; }
            r11 = r7.slice;
            r11 = Reflect.apply(r11, r7, []);
            r14 = {};
            r20 = r11[r15];
            r21 = r14;
            r16 = H.spread(r21, r20);
            r16 = r13.id;
            H.own(r14, "id", r16);
            r16 = r13.compactionTurn;
            if (r16 === r2) { block = 1168; continue; }
            r16 = {compactionTurn: null};
            r17 = r13.compactionTurn;
            r16.compactionTurn = r17;
            block = 1170; continue;
          case 1168:
            r16 = {};
          case 1170:
            r21 = r14;
            r20 = r16;
            r16 = H.spread(r21, r20);
            r16 = {compactionState: null, compactionError: null};
            r17 = r13.compactionState;
            r16.compactionState = r17;
            r17 = r13.compactionError;
            r4 = null;
            if (!(r17 == r4)) { block = 1210; continue; }
            r17 = null;
          case 1210:
            r16.compactionError = r17;
            r21 = r14;
            r20 = r16;
            r16 = H.spread(r21, r20);
            r11[r15] = r14;
            r10 = r11;
            block = 1262; continue;
          case 1233:
            r14 = r8[0];
            r11 = r8[1];
            r11 = r11[0];
            r11 = Reflect.apply(r14, r2, [r11]);
            r11 = r11.upsertMessages;
            r10 = Reflect.apply(r11, r2, [r7, r13]);
          case 1262:
            return r10;
          case 1264:
            r10 = r8[2];
            r2 = void 0;
            r13 = Reflect.apply(r10, r2, [r12]);
            r10 = r7;
            if (!r13) { block = 1480; continue; }
            r11 = H.scope(null);
            r11[0] = r13;
            r15 = r7.findIndex;
            r14 = make22666(r11);
            r15 = Reflect.apply(r15, r7, [r14]);
            r0 = 0;
            if (r15 >= r0) { block = 1348; continue; }
            r14 = r13.compactionTurn;
            r15 = -1;
            if (r14 === r2) { block = 1348; continue; }
            r14 = r7.findIndex;
            r11 = make22667(r11);
            r15 = Reflect.apply(r14, r7, [r11]);
          case 1348:
            if (r15 < r0) { block = 1451; continue; }
            r11 = r7.slice;
            r11 = Reflect.apply(r11, r7, []);
            r14 = {};
            r20 = r11[r15];
            r21 = r14;
            r16 = H.spread(r21, r20);
            r16 = r13.id;
            H.own(r14, "id", r16);
            r16 = r13.compactionTurn;
            if (r16 === r2) { block = 1413; continue; }
            r16 = {compactionTurn: null};
            r17 = r13.compactionTurn;
            r16.compactionTurn = r17;
            block = 1415; continue;
          case 1413:
            r16 = {};
          case 1415:
            r21 = r14;
            r20 = r16;
            r16 = H.spread(r21, r20);
            r20 = {compactionState: "running", compactionError: null};
            r21 = r14;
            r16 = H.spread(r21, r20);
            r11[r15] = r14;
            r10 = r11;
            block = 1480; continue;
          case 1451:
            r14 = r8[0];
            r11 = r8[1];
            r11 = r11[0];
            r11 = Reflect.apply(r14, r2, [r11]);
            r11 = r11.upsertMessages;
            r10 = Reflect.apply(r11, r2, [r7, r13]);
          case 1480:
            return r10;
          case 1482:
            r11 = r7.map;
            r10 = make22668(r6);
            r10 = Reflect.apply(r11, r7, [r10]);
            r11 = r10.some;
            r6 = make22669(r6);
            r11 = Reflect.apply(r11, r10, [r6]);
            r9 = null;
            if (!r5) { block = 1526; continue; }
            r6 = r8[2];
            r9 = Reflect.apply(r6, r3, [r12]);
          case 1526:
            if (r9) { block = 1540; continue; }
            r6 = r7;
            if (!r11) { block = 1538; continue; }
            r6 = r10;
          case 1538:
            block = 1575; continue;
          case 1540:
            r12 = r8[0];
            r8 = r8[1];
            r8 = r8[0];
            r8 = Reflect.apply(r12, r3, [r8]);
            r8 = r8.upsertMessages;
            if (!r11) { block = 1569; continue; }
            r7 = r10;
          case 1569:
            r6 = Reflect.apply(r8, r3, [r7, r9]);
          case 1575:
            return r6;
        }
      }
    }, env);
  }

  // F10513 · upsertCompactionCheckpoint
  function make10513(env) {
    return H.capture(function upsertCompactionCheckpoint(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r2 = env;
      r5 = H.scope(null);
      r4 = arg1;
      r3 = arg2;
      r5[0] = r3;
      r6 = r4.findIndex;
      r5 = make22672(r5);
      r6 = Reflect.apply(r6, r4, [r5]);
      r0 = 0;
      if (!(r6 < r0)) {
        r5 = r4.slice;
        r7 = Reflect.apply(r5, r4, []);
        r8 = r7[r6];
        r5 = {};
        r12 = r5;
        r11 = r8;
        r9 = H.spread(r12, r11);
        r9 = "compaction";
        H.own(r5, "kind", r9);
        r9 = "done";
        H.own(r5, "compactionState", r9);
        r1 = null;
        H.own(r5, "compactionError", r1);
        r9 = r8.compactionSummary;
        if (!(!(r9 == r1))) {
          r9 = r3.compactionSummary;
        } else {
          r9 = r8.compactionSummary;
        }
        H.own(r5, "compactionSummary", r9);
        r9 = r8.shadowedItemCount;
        if (!(!(r9 == r1))) {
          r9 = r3.shadowedItemCount;
        } else {
          r9 = r8.shadowedItemCount;
        }
        H.own(r5, "shadowedItemCount", r9);
        r9 = r8.shadowedTokenCount;
        if (!(!(r9 == r1))) {
          r9 = r3.shadowedTokenCount;
        } else {
          r9 = r8.shadowedTokenCount;
        }
        H.own(r5, "shadowedTokenCount", r9);
        r9 = r8.shadowedTurnFrom;
        if (!(!(r9 == r1))) {
          r9 = r3.shadowedTurnFrom;
        }
        H.own(r5, "shadowedTurnFrom", r9);
        r9 = r8.shadowedTurnTo;
        if (!(!(r9 == r1))) {
          r9 = r3.shadowedTurnTo;
        }
        H.own(r5, "shadowedTurnTo", r9);
        r9 = r8.compactionCommandId;
        if (!(!(r9 == r1))) {
          r9 = r3.compactionCommandId;
        }
        H.own(r5, "compactionCommandId", r9);
        r8 = r8.compactionFallbackSummary;
        if (!(!(r8 == r1))) {
          r8 = r3.compactionFallbackSummary;
        }
        H.own(r5, "compactionFallbackSummary", r8);
        r8 = r3.seq;
        H.own(r5, "seq", r8);
        r8 = r3.time;
        H.own(r5, "time", r8);
        r7[r6] = r5;
        r6 = r7.sort;
        r8 = r2[0];
        r5 = r2[1];
        r5 = r5[0];
        r1 = void 0;
        r5 = Reflect.apply(r8, r1, [r5]);
        r5 = r5.bySeq;
        r5 = Reflect.apply(r6, r7, [r5]);
        return r5;
      }
      r5 = r2[0];
      r2 = r2[1];
      r2 = r2[0];
      r1 = void 0;
      r2 = Reflect.apply(r5, r1, [r2]);
      r2 = r2.upsertMessages;
      r2 = Reflect.apply(r2, r1, [r4, r3]);
      return r2;
    }, env);
  }

  // F10514 · normalizeStructuralItem
  function make10514(env) {
    return H.capture(function normalizeStructuralItem(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            r3 = r2.kind;
            r4 = "compaction";
            if (r3 === r4) { block = 58; continue; }
            r5 = r2.kind;
            r3 = "retry";
            if (r5 === r3) { block = 58; continue; }
            r5 = r2.kind;
            r3 = "turn-error";
            if (r5 === r3) { block = 58; continue; }
            r5 = r2.kind;
            r3 = "command";
            if (!(r5 === r3)) { block = 1349; continue; }
          case 58:
            r3 = r2.kind;
            if (r3 === r4) { block = 688; continue; }
            r4 = r2.kind;
            r3 = "retry";
            if (r4 === r3) { block = 367; continue; }
            r4 = r2.kind;
            r3 = "command";
            if (r4 === r3) { block = 187; continue; }
            r3 = {};
            r12 = r3;
            r11 = r2;
            r4 = H.spread(r12, r11);
            r4 = r2.message;
            if (typeof r4 === "string") { block = 142; continue; }
            r4 = r2.errorMessage;
            r1 = null;
            if (!(r4 == r1)) { block = 140; continue; }
            r4 = "";
          case 140:
            block = 147; continue;
          case 142:
            r4 = r2.message;
          case 147:
            H.own(r3, "errorMessage", r4);
            r4 = r2.code;
            if (typeof r4 === "string") { block = 174; continue; }
            r4 = r2.errorCode;
            block = 179; continue;
          case 174:
            r4 = r2.code;
          case 179:
            H.own(r3, "errorCode", r4);
            return r3;
          case 187:
            r3 = r2.text;
            r5 = "";
            if (!(r3 === r5)) { block = 217; continue; }
            r4 = r2.commandText;
            r1 = null;
            if (!(r4 == r1)) { block = 215; continue; }
            r4 = r5;
          case 215:
            block = 222; continue;
          case 217:
            r4 = r2.text;
          case 222:
            r3 = {};
            r12 = r3;
            r11 = r2;
            r6 = H.spread(r12, r11);
            H.own(r3, "text", r5);
            r5 = r2.name;
            if (typeof r5 === "string") { block = 261; continue; }
            r5 = r2.commandName;
            block = 266; continue;
          case 261:
            r5 = r2.name;
          case 266:
            H.own(r3, "commandName", r5);
            r5 = r2.status;
            r6 = "done";
            if (r5 === r6) { block = 302; continue; }
            r8 = r2.status;
            r5 = "running";
            r7 = "error";
            if (!(r8 === r7)) { block = 305; continue; }
          case 302:
            r5 = r6;
          case 305:
            H.own(r3, "commandStatus", r5);
            r6 = r2.resultKind;
            r5 = "success";
            if (r6 === r5) { block = 347; continue; }
            r6 = r2.resultKind;
            r5 = "error";
            if (r6 === r5) { block = 347; continue; }
            r5 = r2.commandResultKind;
            block = 353; continue;
          case 347:
            r5 = r2.resultKind;
          case 353:
            H.own(r3, "commandResultKind", r5);
            H.own(r3, "commandText", r4);
            return r3;
          case 367:
            r5 = r2.status;
            r1 = null;
            if (!(r5 == r1)) { block = 384; continue; }
            r5 = r2.retryStatus;
          case 384:
            r3 = {};
            r12 = r3;
            r11 = r2;
            r4 = H.spread(r12, r11);
            r4 = "started";
            if (r5 === r4) { block = 416; continue; }
            r4 = "scheduled";
            r6 = "cancelled";
            if (!(r5 === r6)) { block = 419; continue; }
          case 416:
            r4 = r5;
          case 419:
            H.own(r3, "retryStatus", r4);
            r4 = r2.turn;
            if (typeof r4 === "number") { block = 446; continue; }
            r4 = r2.retryTurn;
            block = 451; continue;
          case 446:
            r4 = r2.turn;
          case 451:
            H.own(r3, "retryTurn", r4);
            r4 = r2.step;
            if (typeof r4 === "number") { block = 479; continue; }
            r4 = r2.retryStep;
            block = 485; continue;
          case 479:
            r4 = r2.step;
          case 485:
            H.own(r3, "retryStep", r4);
            r5 = r2.mode;
            r4 = "always";
            if (r5 === r4) { block = 528; continue; }
            r6 = r2.mode;
            r5 = "normal";
            if (r6 === r5) { block = 525; continue; }
            r5 = r2.retryMode;
          case 525:
            r4 = r5;
          case 528:
            H.own(r3, "retryMode", r4);
            r4 = r2.retry;
            if (typeof r4 === "number") { block = 556; continue; }
            r4 = r2.retryCount;
            block = 562; continue;
          case 556:
            r4 = r2.retry;
          case 562:
            H.own(r3, "retryCount", r4);
            r4 = r2.maxRetries;
            if (typeof r4 === "number") { block = 590; continue; }
            r4 = r2.maxRetries;
            block = 596; continue;
          case 590:
            r4 = r2.maxRetries;
          case 596:
            H.own(r3, "maxRetries", r4);
            r4 = r2.delayMs;
            if (typeof r4 === "number") { block = 624; continue; }
            r4 = r2.delayMs;
            block = 630; continue;
          case 624:
            r4 = r2.delayMs;
          case 630:
            H.own(r3, "delayMs", r4);
            r4 = r2.failure;
            if (r4 == r1) { block = 660; continue; }
            r4 = r2.failure;
            if (typeof r4 === "object") { block = 674; continue; }
          case 660:
            r4 = r2.failure;
            if (!(r4 == r1)) { block = 672; continue; }
            r4 = null;
          case 672:
            block = 680; continue;
          case 674:
            r4 = r2.failure;
          case 680:
            H.own(r3, "failure", r4);
            return r3;
          case 688:
            r8 = r2.state;
            r4 = null;
            if (!(r8 == r4)) { block = 705; continue; }
            r8 = r2.compactionState;
          case 705:
            r3 = {};
            r12 = r3;
            r11 = r2;
            r5 = H.spread(r12, r11);
            r5 = "done";
            if (r8 === r5) { block = 743; continue; }
            r6 = "running";
            r7 = "failed";
            if (!(r8 === r7)) { block = 740; continue; }
            r6 = r7;
          case 740:
            r5 = r6;
          case 743:
            H.own(r3, "compactionState", r5);
            r5 = r2.error;
            if (!(typeof r5 === "string")) { block = 775; continue; }
            r6 = r2.error;
            r5 = "";
            if (!(r6 === r5)) { block = 789; continue; }
          case 775:
            r5 = r2.compactionError;
            if (!(r5 == r4)) { block = 787; continue; }
            r5 = null;
          case 787:
            block = 794; continue;
          case 789:
            r5 = r2.error;
          case 794:
            H.own(r3, "compactionError", r5);
            r5 = r2.turn;
            if (typeof r5 === "number") { block = 821; continue; }
            r5 = r2.compactionTurn;
            block = 826; continue;
          case 821:
            r5 = r2.turn;
          case 826:
            H.own(r3, "compactionTurn", r5);
            r8 = r2.summary;
            r1 = r8 == r4;
            r5 = null;
            if (r1) { block = 989; continue; }
            r5 = r8;
            if (typeof r5 === "string") { block = 989; continue; }
            r6 = globalThis;
            r9 = H.globalValue("Array");
            r7 = r9.isArray;
            r7 = Reflect.apply(r7, r9, [r8]);
            if (r7) { block = 924; continue; }
            if (typeof r8 === "object") { block = 904; continue; }
            r6 = H.globalValue("String");
            r1 = void 0;
            r5 = Reflect.apply(r6, r1, [r8]);
            block = 989; continue;
          case 904:
            r6 = r8.text;
            r5 = null;
            if (!(typeof r6 === "string")) { block = 989; continue; }
            r5 = r6;
            block = 989; continue;
          case 924:
            r7 = r8.map;
            r1 = void 0;
            r6 = make22673(r1);
            r8 = Reflect.apply(r7, r8, [r6]);
            r7 = r8.filter;
            r6 = make22674(r1);
            r9 = Reflect.apply(r7, r8, [r6]);
            r6 = r9.length;
            r0 = 0;
            r1 = r6 > r0;
            r6 = null;
            if (!r1) { block = 986; continue; }
            r8 = r9.join;
            r7 = "\n";
            r6 = Reflect.apply(r8, r9, [r7]);
          case 986:
            r5 = r6;
          case 989:
            if (!(r5 == r4)) { block = 1157; continue; }
            r9 = r2.compactionSummary;
            r1 = r9 == r4;
            r6 = null;
            if (r1) { block = 1154; continue; }
            r6 = r9;
            if (typeof r6 === "string") { block = 1154; continue; }
            r7 = globalThis;
            r10 = H.globalValue("Array");
            r8 = r10.isArray;
            r8 = Reflect.apply(r8, r10, [r9]);
            if (r8) { block = 1089; continue; }
            if (typeof r9 === "object") { block = 1069; continue; }
            r7 = H.globalValue("String");
            r1 = void 0;
            r6 = Reflect.apply(r7, r1, [r9]);
            block = 1154; continue;
          case 1069:
            r7 = r9.text;
            r6 = null;
            if (!(typeof r7 === "string")) { block = 1154; continue; }
            r6 = r7;
            block = 1154; continue;
          case 1089:
            r8 = r9.map;
            r1 = void 0;
            r7 = make22673(r1);
            r9 = Reflect.apply(r8, r9, [r7]);
            r8 = r9.filter;
            r7 = make22674(r1);
            r10 = Reflect.apply(r8, r9, [r7]);
            r7 = r10.length;
            r0 = 0;
            r1 = r7 > r0;
            r7 = null;
            if (!r1) { block = 1151; continue; }
            r9 = r10.join;
            r8 = "\n";
            r7 = Reflect.apply(r9, r10, [r8]);
          case 1151:
            r6 = r7;
          case 1154:
            r5 = r6;
          case 1157:
            H.own(r3, "compactionSummary", r5);
            r5 = r2.shadowedItemCount;
            if (typeof r5 === "number") { block = 1191; continue; }
            r5 = r2.shadowedItemCount;
            if (!(r5 == r4)) { block = 1189; continue; }
            r5 = null;
          case 1189:
            block = 1197; continue;
          case 1191:
            r5 = r2.shadowedItemCount;
          case 1197:
            H.own(r3, "shadowedItemCount", r5);
            r5 = r2.shadowedTokenCount;
            if (typeof r5 === "number") { block = 1231; continue; }
            r5 = r2.shadowedTokenCount;
            if (!(r5 == r4)) { block = 1229; continue; }
            r5 = null;
          case 1229:
            block = 1237; continue;
          case 1231:
            r5 = r2.shadowedTokenCount;
          case 1237:
            H.own(r3, "shadowedTokenCount", r5);
            r6 = r2.shadowedTurnFrom;
            r5 = null;
            if (!(typeof r6 === "number")) { block = 1265; continue; }
            r5 = r2.shadowedTurnFrom;
          case 1265:
            H.own(r3, "shadowedTurnFrom", r5);
            r5 = r2.shadowedTurnTo;
            r4 = null;
            if (!(typeof r5 === "number")) { block = 1293; continue; }
            r4 = r2.shadowedTurnTo;
          case 1293:
            H.own(r3, "shadowedTurnTo", r4);
            r4 = r2.sourceCommandId;
            if (!(typeof r4 === "string")) { block = 1327; continue; }
            r5 = r2.sourceCommandId;
            r4 = "";
            if (!(r5 === r4)) { block = 1335; continue; }
          case 1327:
            r4 = r2.compactionCommandId;
            block = 1341; continue;
          case 1335:
            r4 = r2.sourceCommandId;
          case 1341:
            H.own(r3, "compactionCommandId", r4);
            return r3;
          case 1349:
            return r2;
        }
      }
    }, env);
  }

  // F22666
  function make22666(env) {
    return H.capture(function fn22666(arg1) {
      var r0, r1, r2, r3, r4;
      r3 = arg1;
      r4 = r3.kind;
      r2 = "compaction";
      r0 = r4 === r2;
      if (r0) {
        r2 = env;
        r3 = r3.id;
        r2 = r2[0];
        r2 = r2.id;
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F22667
  function make22667(env) {
    return H.capture(function fn22667(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r3 = arg1;
      r5 = r3.kind;
      r4 = "compaction";
      r0 = r5 === r4;
      if (r0) {
        r4 = env;
        r5 = r3.compactionTurn;
        r4 = r4[0];
        r4 = r4.compactionTurn;
        r0 = r5 === r4;
      }
      if (r0) {
        r5 = r3.compactionState;
        r4 = "running";
        r1 = r5 === r4;
        if (!(r1)) {
          r4 = r3.compactionState;
          r3 = "failed";
          r1 = r4 === r3;
        }
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F22668
  function make22668(env) {
    return H.capture(function fn22668(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r4 = r3.kind;
            r2 = "retry";
            r1 = r3;
            if (!(r4 === r2)) { block = 122; continue; }
            r2 = env;
            r5 = r3.retryTurn;
            r4 = r2[2];
            r1 = r3;
            if (!(r5 === r4)) { block = 122; continue; }
            r5 = r3.retryStatus;
            r4 = "scheduled";
            r1 = r3;
            if (!(r5 === r4)) { block = 122; continue; }
            r0 = r2[3];
            if (r0) { block = 97; continue; }
            r4 = r3.retryStep;
            r5 = r2[1];
            r0 = null;
            r0 = r5 == r0;
            r2 = void 0;
            if (r0) { block = 90; continue; }
            r2 = r5.step;
          case 90:
            r1 = r3;
            if (!(r4 === r2)) { block = 122; continue; }
          case 97:
            r2 = {};
            r7 = r2;
            r6 = r3;
            r3 = H.spread(r7, r6);
            r3 = "cancelled";
            H.own(r2, "retryStatus", r3);
            r1 = r2;
          case 122:
            return r1;
        }
      }
    }, env);
  }

  // F22669
  function make22669(env) {
    return H.capture(function fn22669(arg1, arg2) {
      const value = env[0];
      const value2 = value[arg2];
      return arg1 !== value2;
    }, env);
  }

  // F22670
  function make22670(env) {
    return H.capture(function fn22670(arg1) {
      var r0, r1, r2, r3, r4;
      r2 = arg1;
      r4 = r2.id;
      r3 = env;
      r3 = r3[4];
      r3 = r3.id;
      r0 = r4 === r3;
      if (r0) {
        r3 = r2.kind;
        r2 = "retry";
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F22671
  function make22671(env) {
    return H.capture(function fn22671(arg1) {
      var r0, r1, r2, r3, r4;
      r2 = arg1;
      r4 = r2.id;
      r3 = env;
      r3 = r3[5];
      r3 = r3.id;
      r0 = r4 === r3;
      if (r0) {
        r3 = r2.kind;
        r2 = "command";
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F22672
  function make22672(env) {
    return H.capture(function fn22672(arg1) {
      var r0, r1, r2, r3, r4;
      r2 = arg1;
      r4 = r2.id;
      r3 = env;
      r3 = r3[0];
      r3 = r3.id;
      r0 = r4 === r3;
      if (r0) {
        r3 = r2.kind;
        r2 = "compaction";
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F22673
  function make22673(env) {
    return H.capture(function fn22673(arg1) {
      var r0, r1, r2;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r0 = arg1;
            if (typeof r0 === "string") { block = 43; continue; }
            if (!r0) { block = 35; continue; }
            if (!(typeof r0 === "object")) { block = 35; continue; }
            r1 = r0.text;
            if (typeof r1 === "string") { block = 41; continue; }
          case 35:
            r2 = "";
            return r2;
          case 41:
            return r1;
          case 43:
            return r0;
        }
      }
    }, env);
  }

  // F22674
  function make22674(env) {
    return H.capture(function fn22674(arg1) {
      return arg1 !== "";
    }, env);
  }

  return make1473(void 0);
};
