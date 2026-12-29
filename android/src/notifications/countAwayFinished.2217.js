// Metro 2217 · countAwayFinished
module.exports = function(H) {
  // F2218
  function make2218(env) {
    return H.capture(function module2217(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_countAwayFinished = make15670(scope);
      scope[4] = fn_countAwayFinished;
      const fn_awayReviewLine = make15674(scope);
      scope[5] = fn_awayReviewLine;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.AWAY_REVIEW_MIN_GAP_MS = void 0;
      exports.LIVE_LINK_STALE_MS = void 0;
      exports.awayReviewHasContent = make15673(void 0);
      exports.awayReviewLine = fn_awayReviewLine;
      exports.awayReviewNotice = make15675(scope);
      exports.awaySpanOf = make15671(void 0);
      exports.awaySpanText = make15672(scope);
      exports.countAwayFinished = fn_countAwayFinished;
      exports.linkAgoKey = make15679(void 0);
      exports.linkAgoOf = make15678(void 0);
      exports.linkAgoText = make15680(scope);
      exports.liveConnectionParts = make15681(scope);
      exports.mergeLinkContacts = make15676(void 0);
      exports.resolveAwayWindow = make15669(scope);
      exports.resolveLiveConnection = make15677(scope);
      exports.sourceAwayReviewText = void 0;
      const fn_sourceAwayReviewText = make15682(scope);
      scope[2] = fn_sourceAwayReviewText;
      exports.sourceAwayReviewText = fn_sourceAwayReviewText;
      exports.AWAY_REVIEW_MIN_GAP_MS = 300000;
      scope[3] = 300000;
      exports.LIVE_LINK_STALE_MS = 90000;
      scope[6] = 90000;
      return void 0;
    }, env);
  }

  // F15669 · resolveAwayWindow
  function make15669(env) {
    return H.capture(function resolveAwayWindow(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = arg1;
      r6 = r3.leftAt;
      r5 = r3.now;
      r4 = globalThis;
      r8 = H.globalValue("Number");
      r7 = r8.isFinite;
      r7 = Reflect.apply(r7, r8, [r6]);
      if (r7) {
        r0 = 0;
        if (!(r6 <= r0)) {
          r7 = H.globalValue("Number");
          r4 = r7.isFinite;
          r4 = Reflect.apply(r4, r7, [r5]);
          r1 = null;
          if (!(r4)) {
            return r1;
          }
          r4 = r5 - r6;
          r3 = r3.minGapMs;
          if (!(!(r3 == r1))) {
            r7 = env;
            r3 = r7[3];
          }
          if (!(r4 < r3)) {
            r3 = {start: null, end: null, gapMs: null};
            r3.start = r6;
            r3.end = r5;
            r3.gapMs = r4;
            return r3;
          }
          return r1;
        }
      }
      r1 = null;
      return r1;
    }, env);
  }

  // F15670 · countAwayFinished
  function make15670(env) {
    return H.capture(function countAwayFinished(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r15 = env;
              r3 = H.scope(null);
              r0 = arg2;
              r3[0] = r0;
              r14 = arguments[2];
              r13 = void 0;
              if (!(r14 === r13)) { block = 27; continue; }
              r14 = 0;
            case 27:
              handler = -1;
              r0 = arg1;
              r12 = void 0;
              r11 = void 0;
              r2 = 0;
              r1 = 0;
              r9 = make26113(r3);
              r8 = r0;
              r3 = H.begin(r8);
              r7 = 1;
              r6 = "completed";
              r5 = "failed";
              r4 = null;
              r0 = "subagent";
            case 66:
              handler = -1;
              r16 = r8;
              step = H.next(r3); if (step) { r16 = step.value; } else { r3 = r16 = void 0; };
              r17 = r3;
              if (r17 === r13) { block = 301; continue; }
              handler = 294;
              r12 = r16;
              r16 = r16.origin;
              if (r16 === r0) { block = 289; continue; }
              r16 = r12;
              r16 = r16.lastTurn;
              r11 = r16;
              if (r16) { block = 167; continue; }
              r16 = r12;
              r17 = r16.lastTurnError;
              r18 = r17 == r4;
              r16 = void 0;
              if (r18) { block = 137; continue; }
              r16 = r17.at;
            case 137:
              handler = 294;
              if (!(r16 == r4)) { block = 143; continue; }
              r16 = 0;
            case 143:
              handler = 294;
              r16 = Reflect.apply(r9, r13, [r16]);
              if (!r16) { block = 165; continue; }
              r16 = r2;
              r2 = r16 + r7;
              r16 = r1;
              r1 = r16 + r7;
            case 165:
              handler = 294;
              block = 66; continue;
            case 167:
              handler = 294;
              r17 = r15[0];
              r16 = r15[1];
              r16 = r16[4];
              r16 = Reflect.apply(r17, r13, [r16]);
              r17 = r16.hostToLocal;
              r16 = r11;
              r18 = r16.endedAt;
              r16 = 0;
              if (!(typeof r18 === "number")) { block = 218; continue; }
              r18 = r11;
              r16 = r18.endedAt;
            case 218:
              handler = 294;
              r16 = Reflect.apply(r17, r13, [r16, r14]);
              r16 = Reflect.apply(r9, r13, [r16]);
              if (r16) { block = 237; continue; }
              block = 66; continue;
            case 237:
              handler = 294;
              r16 = r11;
              r16 = r16.status;
              if (r16 === r5) { block = 270; continue; }
              r16 = r11;
              r16 = r16.status;
              if (!(r16 === r6)) { block = 284; continue; }
              r16 = r2;
              r2 = r16 + r7;
              block = 284; continue;
            case 270:
              handler = 294;
              r16 = r2;
              r2 = r16 + r7;
              r16 = r1;
              r1 = r16 + r7;
            case 284:
              handler = 294;
              block = 66; continue;
            case 289:
              handler = 294;
              block = 66; continue;
            case 294:
              handler = -1;
              r0 = caught;
              H.close(r3, true);
              throw r0;
            case 301:
              handler = -1;
              r0 = {finished: null, failed: null};
              r0.finished = r2;
              r0.failed = r1;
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

  // F15671 · awaySpanOf
  function make15671(env) {
    return H.capture(function awaySpanOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = arg1;
      r3 = globalThis;
      r5 = H.globalValue("Number");
      r4 = r5.isFinite;
      r4 = Reflect.apply(r4, r5, [r2]);
      r0 = 0;
      r5 = 0;
      if (r4) {
        r1 = r2 > r0;
        r5 = 0;
        if (r1) {
          r5 = r2;
        }
      }
      r4 = H.globalValue("Math");
      r2 = r4.floor;
      r0 = 60000;
      r0 = r5 / r0;
      r5 = Reflect.apply(r2, r4, [r0]);
      r0 = 60;
      if (!(r5 < r0)) {
        r4 = H.globalValue("Math");
        r2 = r4.floor;
        r0 = r5 / r0;
        r4 = Reflect.apply(r2, r4, [r0]);
        r0 = 24;
        if (!(r4 < r0)) {
          r2 = {unit: "days", count: null};
          r8 = H.globalValue("Math");
          r7 = r8.max;
          r9 = H.globalValue("Math");
          r6 = r9.floor;
          r0 = r4 / r0;
          r6 = Reflect.apply(r6, r9, [r0]);
          r0 = 1;
          r6 = Reflect.apply(r7, r8, [r0, r6]);
          r2.count = r6;
          return r2;
        }
        r2 = {unit: "hours", count: null};
        r2.count = r4;
        return r2;
      }
      r2 = {unit: "minutes", count: null};
      r4 = H.globalValue("Math");
      r3 = r4.max;
      r0 = 1;
      r3 = Reflect.apply(r3, r4, [r0, r5]);
      r2.count = r3;
      return r2;
    }, env);
  }

  // F15672 · awaySpanText
  function make15672(env) {
    return H.capture(function awaySpanText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = arguments[1];
      r0 = void 0;
      if (!(!(r3 === r0))) {
        r1 = env;
        r3 = r1[2];
      }
      r4 = arg1;
      r5 = r4.unit;
      r2 = "review.away.spanMinutes";
      r1 = "minutes";
      if (!(r5 === r1)) {
        r6 = r4.unit;
        r1 = "review.away.spanDays";
        r5 = "hours";
        if (!(!(r6 === r5))) {
          r1 = "review.away.spanHours";
        }
        r2 = r1;
      }
      r1 = {count: null};
      r4 = r4.count;
      r1.count = r4;
      r1 = Reflect.apply(r3, r0, [r2, r1]);
      return r1;
    }, env);
  }

  // F15673 · awayReviewHasContent
  function make15673(env) {
    return H.capture(function awayReviewHasContent(arg1) {
      var r0, r1, r2, r3;
      r3 = arg1;
      r1 = null;
      r1 = r3 !== r1;
      if (r1) {
        r2 = void 0;
        r1 = r3 !== r2;
      }
      if (r1) {
        r3 = r3.finished;
        r0 = 0;
        r1 = r3 > r0;
      }
      return r1;
    }, env);
  }

  // F15674 · awayReviewLine
  function make15674(env) {
    return H.capture(function awayReviewLine(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r5 = env;
      r6 = arguments[2];
      r2 = void 0;
      if (!(!(r6 === r2))) {
        r6 = r5[2];
      }
      r4 = arg1;
      r1 = null;
      r1 = r4 !== r1;
      if (r1) {
        r1 = r4 !== r2;
      }
      if (r1) {
        r7 = r4.finished;
        r0 = 0;
        r1 = r7 > r0;
      }
      if (!(r1)) {
        r7 = "";
        return r7;
      }
      r8 = r6;
      if (!(!(r8 === r2))) {
        r8 = r5[2];
      }
      r9 = arg2;
      r10 = r9.unit;
      r7 = "review.away.spanMinutes";
      r5 = "minutes";
      if (!(r10 === r5)) {
        r11 = r9.unit;
        r5 = "review.away.spanDays";
        r10 = "hours";
        if (!(!(r11 === r10))) {
          r5 = "review.away.spanHours";
        }
        r7 = r5;
      }
      r5 = {count: null};
      r9 = r9.count;
      r5.count = r9;
      r7 = Reflect.apply(r8, r2, [r7, r5]);
      r5 = r4.failed;
      r0 = 0;
      if (!(r5 <= r0)) {
        r8 = r4.failed;
        r5 = r4.finished;
        if (!(r8 >= r5)) {
          r8 = {span: null, done: null, failed: null};
          r8.span = r7;
          r5 = r4.finished;
          r8.done = r5;
          r5 = r4.failed;
          r8.failed = r5;
          r5 = "review.away.doneAndFailed";
          r5 = Reflect.apply(r6, r2, [r5, r8]);
          return r5;
        }
        r8 = {span: null, failed: null};
        r8.span = r7;
        r5 = r4.failed;
        r8.failed = r5;
        r5 = "review.away.failedOnly";
        r5 = Reflect.apply(r6, r2, [r5, r8]);
        return r5;
      }
      r5 = {span: null, done: null};
      r5.span = r7;
      r4 = r4.finished;
      r5.done = r4;
      r4 = "review.away.doneOnly";
      r4 = Reflect.apply(r6, r2, [r4, r5]);
      return r4;
    }, env);
  }

  // F15675 · awayReviewNotice
  function make15675(env) {
    return H.capture(function awayReviewNotice(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = env;
            r7 = arg1;
            r10 = r7.leftAt;
            r6 = r7.now;
            r3 = r7.minGapMs;
            r9 = globalThis;
            r5 = H.globalValue("Number");
            r4 = r5.isFinite;
            r5 = Reflect.apply(r4, r5, [r10]);
            r1 = null;
            r4 = null;
            if (!r5) { block = 126; continue; }
            r0 = 0;
            r2 = r10 <= r0;
            r4 = null;
            if (r2) { block = 126; continue; }
            r11 = H.globalValue("Number");
            r5 = r11.isFinite;
            r5 = Reflect.apply(r5, r11, [r6]);
            r4 = null;
            if (!r5) { block = 126; continue; }
            r5 = r6 - r10;
            if (!(r3 == r1)) { block = 92; continue; }
            r3 = r8[3];
          case 92:
            r2 = r5 < r3;
            r4 = null;
            if (r2) { block = 126; continue; }
            r3 = {start: null, end: null, gapMs: null};
            r3.start = r10;
            r3.end = r6;
            r3.gapMs = r5;
            r4 = r3;
          case 126:
            if (r4) { block = 131; continue; }
            return r1;
          case 131:
            r6 = r8[4];
            r5 = r7.sessions;
            r3 = r7.clockSkewMs;
            if (!(r3 == r1)) { block = 153; continue; }
            r3 = 0;
          case 153:
            r2 = void 0;
            r5 = Reflect.apply(r6, r2, [r5, r4, r3]);
            r3 = r5.finished;
            r0 = 0;
            if (r3 > r0) { block = 176; continue; }
            return r1;
          case 176:
            r3 = r4.gapMs;
            r10 = H.globalValue("Number");
            r6 = r10.isFinite;
            r6 = Reflect.apply(r6, r10, [r3]);
            r10 = 0;
            if (!r6) { block = 215; continue; }
            r1 = r3 > r0;
            r10 = 0;
            if (!r1) { block = 215; continue; }
            r10 = r3;
          case 215:
            r6 = H.globalValue("Math");
            r3 = r6.floor;
            r0 = 60000;
            r0 = r10 / r0;
            r11 = Reflect.apply(r3, r6, [r0]);
            r0 = 60;
            if (r11 < r0) { block = 350; continue; }
            r6 = H.globalValue("Math");
            r3 = r6.floor;
            r0 = r11 / r0;
            r10 = Reflect.apply(r3, r6, [r0]);
            r0 = 24;
            if (r10 < r0) { block = 331; continue; }
            r6 = {unit: "days", count: null};
            r13 = H.globalValue("Math");
            r12 = r13.max;
            r14 = H.globalValue("Math");
            r3 = r14.floor;
            r0 = r10 / r0;
            r3 = Reflect.apply(r3, r14, [r0]);
            r0 = 1;
            r3 = Reflect.apply(r12, r13, [r0, r3]);
            r6.count = r3;
            block = 387; continue;
          case 331:
            r3 = {unit: "hours", count: null};
            r3.count = r10;
            r6 = r3;
            block = 387; continue;
          case 350:
            r3 = {unit: "minutes", count: null};
            r10 = H.globalValue("Math");
            r9 = r10.max;
            r0 = 1;
            r9 = Reflect.apply(r9, r10, [r0, r11]);
            r3.count = r9;
            r6 = r3;
          case 387:
            r3 = {line: null, span: null, counts: null, gapMs: null};
            r8 = r8[5];
            r7 = r7.text;
            r7 = Reflect.apply(r8, r2, [r5, r6, r7]);
            r3.line = r7;
            r3.span = r6;
            r3.counts = r5;
            r4 = r4.gapMs;
            r3.gapMs = r4;
            return r3;
        }
      }
    }, env);
  }

  // F15676 · mergeLinkContacts
  function make15676(env) {
    return H.capture(function mergeLinkContacts(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = arg1;
              r6 = void 0;
              r2 = void 0;
              r1 = void 0;
              r7 = void 0;
              r4 = r0.length;
              r3 = 0;
              if (r4 === r3) { block = 140; continue; }
              r2 = false;
              r1 = 0;
              r5 = r0;
              r3 = H.begin(r5);
              r4 = globalThis;
            case 34:
              handler = -1;
              r8 = r5;
              step = H.next(r3); if (step) { r8 = step.value; } else { r3 = r8 = void 0; };
              r9 = r3;
              if (r9 === r6) { block = 124; continue; }
              handler = 117;
              r7 = r8;
              r8 = r8.online;
              if (!r8) { block = 62; continue; }
              r2 = true;
            case 62:
              handler = 117;
              r10 = H.globalValue("Number");
              r9 = r10.isFinite;
              r8 = r7;
              r8 = r8.lastSeenAt;
              r8 = Reflect.apply(r9, r10, [r8]);
              if (!r8) { block = 115; continue; }
              r8 = r7;
              r9 = r8.lastSeenAt;
              r8 = r1;
              if (!(r9 > r8)) { block = 115; continue; }
              r8 = r7;
              r1 = r8.lastSeenAt;
            case 115:
              handler = 117;
              block = 34; continue;
            case 117:
              handler = -1;
              r0 = caught;
              H.close(r3, true);
              throw r0;
            case 124:
              handler = -1;
              r0 = {online: null, lastSeenAt: null};
              r0.online = r2;
              r0.lastSeenAt = r1;
              return r0;
            case 140:
              handler = -1;
              r0 = null;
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

  // F15677 · resolveLiveConnection
  function make15677(env) {
    return H.capture(function resolveLiveConnection(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            r5 = r2.contact;
            r6 = r2.now;
            r3 = r2.runningCount;
            r0 = 0;
            if (r3 > r0) { block = 255; continue; }
            r3 = r2.pendingCount;
            if (r3 > r0) { block = 255; continue; }
            if (r5) { block = 57; continue; }
            r3 = {kind: "idle", since: 0, silentMs: 0};
            return r3;
          case 57:
            r7 = globalThis;
            r8 = H.globalValue("Number");
            r4 = r8.isFinite;
            r3 = r5.lastSeenAt;
            r3 = Reflect.apply(r4, r8, [r3]);
            r4 = 0;
            if (!r3) { block = 107; continue; }
            r3 = r5.lastSeenAt;
            r1 = r3 > r0;
            r4 = 0;
            if (!r1) { block = 107; continue; }
            r4 = r5.lastSeenAt;
          case 107:
            r1 = r4 > r0;
            r3 = 0;
            if (!r1) { block = 158; continue; }
            r9 = H.globalValue("Number");
            r8 = r9.isFinite;
            r8 = Reflect.apply(r8, r9, [r6]);
            r3 = 0;
            if (!r8) { block = 158; continue; }
            r8 = H.globalValue("Math");
            r7 = r8.max;
            r6 = r6 - r4;
            r3 = Reflect.apply(r7, r8, [r0, r6]);
          case 158:
            r5 = r5.online;
            r1 = false;
            if (r5 === r1) { block = 235; continue; }
            if (!(r4 > r0)) { block = 199; continue; }
            r2 = r2.staleMs;
            r1 = null;
            if (!(r2 == r1)) { block = 195; continue; }
            r5 = env;
            r2 = r5[6];
          case 195:
            if (r3 >= r2) { block = 215; continue; }
          case 199:
            r2 = {kind: "idle", since: null, silentMs: 0};
            r2.since = r4;
            return r2;
          case 215:
            r2 = {kind: "disconnected", since: null, silentMs: null};
            r2.since = r4;
            r2.silentMs = r3;
            return r2;
          case 235:
            r2 = {kind: "disconnected", since: null, silentMs: null};
            r2.since = r4;
            r2.silentMs = r3;
            return r2;
          case 255:
            r2 = {kind: "running", since: 0, silentMs: 0};
            return r2;
        }
      }
    }, env);
  }

  // F15678 · linkAgoOf
  function make15678(env) {
    return H.capture(function linkAgoOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = arg1;
      r5 = globalThis;
      r4 = H.globalValue("Number");
      r3 = r4.isFinite;
      r3 = Reflect.apply(r3, r4, [r2]);
      r0 = 0;
      r4 = 0;
      if (r3) {
        r1 = r2 > r0;
        r4 = 0;
        if (r1) {
          r4 = r2;
        }
      }
      r3 = H.globalValue("Math");
      r2 = r3.floor;
      r0 = 60000;
      r0 = r4 / r0;
      r3 = Reflect.apply(r2, r3, [r0]);
      r0 = 1;
      if (!(r3 < r0)) {
        r0 = 60;
        if (!(r3 < r0)) {
          r4 = H.globalValue("Math");
          r2 = r4.floor;
          r0 = r3 / r0;
          r4 = Reflect.apply(r2, r4, [r0]);
          r0 = 24;
          if (!(r4 < r0)) {
            r2 = {unit: "days", count: null};
            r6 = H.globalValue("Math");
            r5 = r6.floor;
            r0 = r4 / r0;
            r5 = Reflect.apply(r5, r6, [r0]);
            r2.count = r5;
            return r2;
          }
          r2 = {unit: "hours", count: null};
          r2.count = r4;
          return r2;
        }
        r2 = {unit: "minutes", count: null};
        r2.count = r3;
        return r2;
      }
      r2 = {unit: "justNow", count: 0};
      return r2;
    }, env);
  }

  // F15679 · linkAgoKey
  function make15679(env) {
    return H.capture(function linkAgoKey(arg1) {
      var r0, r1;
      r0 = arg1;
      r1 = r0.unit;
      r0 = "minutes";
      if (!(r0 === r1)) {
        r0 = "hours";
        if (!(r0 === r1)) {
          r0 = "days";
          if (!(r0 === r1)) {
            r0 = "common.justNow";
            return r0;
          }
          r0 = "common.daysAgo";
          return r0;
        }
        r0 = "common.hoursAgo";
        return r0;
      }
      r0 = "common.minutesAgo";
      return r0;
    }, env);
  }

  // F15680 · linkAgoText
  function make15680(env) {
    return H.capture(function linkAgoText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arguments[1];
            r0 = void 0;
            if (!(r3 === r0)) { block = 16; continue; }
            r1 = env;
            r3 = r1[2];
          case 16:
            r4 = arg1;
            r5 = r4.unit;
            r1 = "minutes";
            if (r1 === r5) { block = 65; continue; }
            r1 = "hours";
            if (r1 === r5) { block = 59; continue; }
            r2 = "common.daysAgo";
            r1 = "days";
            if (r1 === r5) { block = 69; continue; }
            r2 = "common.justNow";
            block = 69; continue;
          case 59:
            r2 = "common.hoursAgo";
            block = 69; continue;
          case 65:
            r2 = "common.minutesAgo";
          case 69:
            r1 = {count: null};
            r4 = r4.count;
            r1.count = r4;
            r1 = Reflect.apply(r3, r0, [r2, r1]);
            return r1;
        }
      }
    }, env);
  }

  // F15681 · liveConnectionParts
  function make15681(env) {
    return H.capture(function liveConnectionParts(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r8 = arguments[1];
            r2 = void 0;
            if (!(r8 === r2)) { block = 16; continue; }
            r8 = r4[2];
          case 16:
            r6 = arg1;
            r7 = r6.kind;
            r5 = "disconnected";
            if (!(r7 === r5)) { block = 412; continue; }
            r5 = "review.connection.disconnected";
            r5 = Reflect.apply(r8, r2, [r5]);
            r7 = r6.since;
            r1 = 0;
            if (r7 <= r1) { block = 392; continue; }
            r7 = r6.silentMs;
            r0 = 60000;
            if (r7 < r0) { block = 392; continue; }
            r7 = r6.silentMs;
            r6 = globalThis;
            r10 = H.globalValue("Number");
            r9 = r10.isFinite;
            r9 = Reflect.apply(r9, r10, [r7]);
            r10 = 0;
            if (!r9) { block = 121; continue; }
            r3 = r7 > r1;
            r10 = 0;
            if (!r3) { block = 121; continue; }
            r10 = r7;
          case 121:
            r9 = H.globalValue("Math");
            r7 = r9.floor;
            r0 = r10 / r0;
            r7 = Reflect.apply(r7, r9, [r0]);
            r0 = 1;
            if (r7 < r0) { block = 256; continue; }
            r0 = 60;
            if (r7 < r0) { block = 237; continue; }
            r10 = H.globalValue("Math");
            r9 = r10.floor;
            r0 = r7 / r0;
            r10 = Reflect.apply(r9, r10, [r0]);
            r0 = 24;
            if (r10 < r0) { block = 218; continue; }
            r9 = {unit: "days", count: null};
            r11 = H.globalValue("Math");
            r6 = r11.floor;
            r0 = r10 / r0;
            r6 = Reflect.apply(r6, r11, [r0]);
            r9.count = r6;
            block = 266; continue;
          case 218:
            r6 = {unit: "hours", count: null};
            r6.count = r10;
            r9 = r6;
            block = 266; continue;
          case 237:
            r6 = {unit: "minutes", count: null};
            r6.count = r7;
            r9 = r6;
            block = 266; continue;
          case 256:
            r9 = {unit: "justNow", count: 0};
          case 266:
            r7 = r8;
            if (!(r7 === r2)) { block = 277; continue; }
            r7 = r4[2];
          case 277:
            r10 = r9.unit;
            r4 = "minutes";
            if (r4 === r10) { block = 323; continue; }
            r4 = "hours";
            if (r4 === r10) { block = 317; continue; }
            r6 = "common.daysAgo";
            r4 = "days";
            if (r4 === r10) { block = 327; continue; }
            r6 = "common.justNow";
            block = 327; continue;
          case 317:
            r6 = "common.hoursAgo";
            block = 327; continue;
          case 323:
            r6 = "common.minutesAgo";
          case 327:
            r4 = {count: null};
            r9 = r9.count;
            r4.count = r9;
            r6 = Reflect.apply(r7, r2, [r6, r4]);
            r4 = {word: null, ago: null, line: null};
            r4.word = r5;
            r4.ago = r6;
            r7 = {ago: null};
            r7.ago = r6;
            r6 = "review.connection.disconnectedSince";
            r6 = Reflect.apply(r8, r2, [r6, r7]);
            r4.line = r6;
            return r4;
          case 392:
            r4 = {word: null, ago: "", line: null};
            r4.word = r5;
            r4.line = r5;
            return r4;
          case 412:
            r4 = {word: "", ago: "", line: ""};
            return r4;
        }
      }
    }, env);
  }

  // F15682 · sourceAwayReviewText
  function make15682(env) {
    return H.capture(function sourceAwayReviewText(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r2 = env;
      r7 = r2[0];
      r2 = r2[1];
      r3 = r2[0];
      r0 = void 0;
      r3 = Reflect.apply(r7, r0, [r3]);
      r4 = r3.MESSAGES;
      r3 = r2[1];
      r3 = Reflect.apply(r7, r0, [r3]);
      r3 = r3.SOURCE_LANGUAGE;
      r3 = r4[r3];
      r1 = null;
      if (!(!(r3 == r1))) {
        r3 = {};
      }
      r6 = arg1;
      r5 = arg2;
      r3 = r3[r6];
      if (!(!(r3 === r0))) {
        r3 = r2[2];
        r3 = Reflect.apply(r7, r0, [r3]);
        r8 = r3.translate;
        r3 = r2[3];
        r3 = Reflect.apply(r7, r0, [r3]);
        r4 = r3.MESSAGES;
        r3 = r2[1];
        r3 = Reflect.apply(r7, r0, [r3]);
        r11 = r3.SOURCE_LANGUAGE;
        r13 = void 0;
        r12 = r4;
        r10 = r6;
        r9 = r5;
        r3 = Reflect.apply(r8, r13, [r12, r11, r10, r9]);
        return r3;
      }
      r3 = r2[2];
      r3 = Reflect.apply(r7, r0, [r3]);
      r4 = r3.translate;
      r3 = r2[0];
      r3 = Reflect.apply(r7, r0, [r3]);
      r3 = r3.MESSAGES;
      r2 = r2[1];
      r2 = Reflect.apply(r7, r0, [r2]);
      r11 = r2.SOURCE_LANGUAGE;
      r13 = void 0;
      r12 = r3;
      r10 = r6;
      r9 = r5;
      r2 = Reflect.apply(r4, r13, [r12, r11, r10, r9]);
      return r2;
    }, env);
  }

  // F26113 · inside
  function make26113(env) {
    return H.capture(function inside(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = arg1;
      r1 = globalThis;
      r4 = H.globalValue("Number");
      r1 = r4.isFinite;
      r1 = Reflect.apply(r1, r4, [r3]);
      if (r1) {
        r4 = r2[0];
        r4 = r4.start;
        r1 = r3 >= r4;
      }
      if (r1) {
        r2 = r2[0];
        r2 = r2.end;
        r1 = r3 <= r2;
      }
      return r1;
    }, env);
  }

  return make2218(void 0);
};
