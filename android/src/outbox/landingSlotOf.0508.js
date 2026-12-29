// Metro 508 · landingSlotOf
module.exports = function(H) {
  // F509
  function make509(env) {
    return H.capture(function module508(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const fn_landingSlotOf = make5755(void 0);
      scope[5] = fn_landingSlotOf;
      const fn_nextLocalSeq = make5756(void 0);
      scope[6] = fn_nextLocalSeq;
      const fn_byLocalSeq = make5757(void 0);
      scope[7] = fn_byLocalSeq;
      const fn_clampOutboxNextAt = make5759(scope);
      scope[8] = fn_clampOutboxNextAt;
      scope[9] = make5761(void 0);
      const fn_enqueueOutbox = make5762(scope);
      scope[10] = fn_enqueueOutbox;
      const fn_outboxInflightActive = make5768(scope);
      scope[11] = fn_outboxInflightActive;
      scope[12] = make5776(void 0);
      scope[13] = make5777(scope);
      const fn_isCommandText = make5778(void 0);
      scope[14] = fn_isCommandText;
      scope[15] = make5779(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.OUTBOX_INFLIGHT_HOLD_MS = void 0;
      exports.OUTBOX_MAX_AGE_MS = void 0;
      exports.OUTBOX_MAX_ENTRIES = void 0;
      exports.OUTBOX_RETRY_BASE_MS = void 0;
      exports.OUTBOX_RETRY_MAX_MS = void 0;
      exports.bringForwardOutbox = make5774(void 0);
      exports.bringForwardOutboxEntry = make5771(void 0);
      exports.byLocalSeq = fn_byLocalSeq;
      exports.clampOutboxNextAt = fn_clampOutboxNextAt;
      exports.deliveryVerdict = make5758(void 0);
      exports.dueOutboxEntries = make5769(scope);
      exports.enqueueOutbox = fn_enqueueOutbox;
      exports.isCommandText = fn_isCommandText;
      exports.landingSlotOf = fn_landingSlotOf;
      exports.mergeOutboxEntries = make5763(scope);
      exports.nextLocalSeq = fn_nextLocalSeq;
      exports.nextOutboxWakeAt = make5775(scope);
      exports.outboxAttachmentsOf = make5760(void 0);
      exports.outboxBackoffMs = make5754(scope);
      exports.outboxInflightActive = fn_outboxInflightActive;
      exports.outboxOverflowEntry = make5765(scope);
      exports.parseOutbox = make5780(scope);
      exports.patchOutbox = make5766(scope);
      exports.pruneOutbox = make5767(scope);
      exports.rehostPatch = make5773(void 0);
      exports.releaseStaleOutboxInflight = make5770(scope);
      exports.removeOutbox = make5764(void 0);
      exports.resolveOutboxDevice = make5772(void 0);
      exports.serializeOutbox = make5781(void 0);
      exports.OUTBOX_MAX_ENTRIES = 20;
      scope[0] = 20;
      exports.OUTBOX_MAX_AGE_MS = 259200000;
      scope[1] = 259200000;
      exports.OUTBOX_RETRY_BASE_MS = 3000;
      scope[2] = 3000;
      exports.OUTBOX_RETRY_MAX_MS = 120000;
      scope[3] = 120000;
      exports.OUTBOX_INFLIGHT_HOLD_MS = 15000;
      scope[4] = 15000;
      return void 0;
    }, env);
  }

  // F5754 · outboxBackoffMs
  function make5754(env) {
    return H.capture(function outboxBackoffMs(arg1) {
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const global_Math2 = H.globalValue("Math");
      const get_min = global_Math2.min;
      const value = Reflect.apply(get_min, global_Math2, [6, arg1]);
      const value2 = Reflect.apply(get_max, global_Math, [0, value]);
      const global_Math3 = H.globalValue("Math");
      const get_min2 = global_Math3.min;
      const value3 = env[3];
      const value4 = env[2];
      const value5 = 2 ** value2;
      const value6 = value4 * value5;
      return Reflect.apply(get_min2, global_Math3, [value3, value6]);
    }, env);
  }

  // F5755 · landingSlotOf
  function make5755(env) {
    return H.capture(function landingSlotOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg1;
      r3 = null;
      if (!(!(typeof r4 === "number"))) {
        r5 = globalThis;
        r6 = H.globalValue("Number");
        r5 = r6.isSafeInteger;
        r5 = Reflect.apply(r5, r6, [r4]);
        r3 = null;
        if (r5) {
          r0 = 0;
          r2 = r4 > r0;
          r3 = null;
          if (r2) {
            r3 = r4;
          }
        }
      }
      return r3;
    }, env);
  }

  // F5756 · nextLocalSeq
  function make5756(env) {
    return H.capture(function nextLocalSeq(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = void 0;
              r5 = void 0;
              r0 = 0;
              r3 = arg1;
              r2 = H.begin(r3);
              r1 = globalThis;
            case 14:
              handler = -1;
              r6 = r3;
              step = H.next(r2); if (step) { r6 = step.value; } else { r2 = r6 = void 0; };
              r7 = r2;
              if (r7 === r4) { block = 90; continue; }
              handler = 83;
              r6 = r6.localSeq;
              r5 = r6;
              if (!(typeof r6 === "number")) { block = 81; continue; }
              r8 = H.globalValue("Number");
              r7 = r8.isSafeInteger;
              r6 = r5;
              r6 = Reflect.apply(r7, r8, [r6]);
              if (!r6) { block = 81; continue; }
              r7 = r5;
              r6 = r0;
              if (!(r7 > r6)) { block = 81; continue; }
              r0 = r5;
            case 81:
              handler = 83;
              block = 14; continue;
            case 83:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 90:
              handler = -1;
              r1 = r0;
              r0 = 1;
              r0 = r1 + r0;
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

  // F5757 · byLocalSeq
  function make5757(env) {
    return H.capture(function byLocalSeq(arg1, arg2) {
      var r0, r1, r2, r3;
      r2 = arg1;
      r3 = r2.localSeq;
      r1 = null;
      if (!(!(r3 == r1))) {
        r3 = 0;
      }
      r2 = arg2;
      r2 = r2.localSeq;
      if (!(!(r2 == r1))) {
        r2 = 0;
      }
      r2 = r3 - r2;
      return r2;
    }, env);
  }

  // F5758 · deliveryVerdict
  function make5758(env) {
    return H.capture(function deliveryVerdict(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5;
      r3 = arg1;
      r0 = null;
      r1 = r3 == r0;
      r4 = void 0;
      if (!(r1)) {
        r4 = r3.delivered;
      }
      r1 = true;
      if (!(r4 === r1)) {
        r0 = r3 == r0;
        r2 = void 0;
        if (!(r0)) {
          r2 = r3.delivered;
        }
        r0 = false;
        if (!(r2 === r0)) {
          r2 = arg2;
          r3 = "";
          if (!(!(typeof r2 === "string"))) {
            r3 = r2;
          }
          r2 = "http-404";
          if (!(r3 === r2)) {
            r2 = "not-found";
            if (!(r3 === r2)) {
              r2 = "unknown";
              return r2;
            }
          }
          r2 = "absent";
          return r2;
        }
        r2 = "absent";
        return r2;
      }
      r2 = "delivered";
      return r2;
    }, env);
  }

  // F5759 · clampOutboxNextAt
  function make5759(env) {
    return H.capture(function clampOutboxNextAt(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r7 = arg1;
      r6 = arg2;
      r1 = globalThis;
      r3 = H.globalValue("Number");
      r2 = r3.isFinite;
      r2 = Reflect.apply(r2, r3, [r7]);
      if (!(r2)) {
        return r6;
      }
      r2 = env;
      r4 = H.globalValue("Math");
      r3 = r4.min;
      r0 = r2[1];
      r2 = r6 + r0;
      r5 = H.globalValue("Math");
      r1 = r5.max;
      r1 = Reflect.apply(r1, r5, [r6, r7]);
      r1 = Reflect.apply(r3, r4, [r2, r1]);
      return r1;
    }, env);
  }

  // F5760 · outboxAttachmentsOf
  function make5760(env) {
    return H.capture(function outboxAttachmentsOf(arg1) {
      const get_map = arg1.map;
      const value = make20224(void 0);
      return Reflect.apply(get_map, arg1, [value]);
    }, env);
  }

  // F5761 · sanitizeModelSelection
  function make5761(env) {
    return H.capture(function sanitizeModelSelection(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = arg1;
            if (!r1) { block = 149; continue; }
            if (!(typeof r1 === "object")) { block = 149; continue; }
            r4 = r1.provider;
            r2 = "";
            r3 = r2;
            if (!(typeof r4 === "string")) { block = 42; continue; }
            r3 = r1.provider;
          case 42:
            r4 = r1.model;
            if (!(typeof r4 === "string")) { block = 60; continue; }
            r2 = r1.model;
          case 60:
            if (!r3) { block = 66; continue; }
            if (r2) { block = 70; continue; }
          case 66:
            r0 = void 0;
            return r0;
          case 70:
            r5 = r1.reasoningEffort;
            r4 = void 0;
            if (!(typeof r5 === "string")) { block = 103; continue; }
            r5 = r1.reasoningEffort;
            r4 = void 0;
            if (!r5) { block = 103; continue; }
            r4 = r1.reasoningEffort;
          case 103:
            r1 = {provider: null, model: null};
            r1.provider = r3;
            r1.model = r2;
            if (r4) { block = 124; continue; }
            r2 = {};
            block = 137; continue;
          case 124:
            r3 = {reasoningEffort: null};
            r3.reasoningEffort = r4;
            r2 = r3;
          case 137:
            r7 = r1;
            r6 = r2;
            r2 = H.spread(r7, r6);
            return r1;
          case 149:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F5762 · enqueueOutbox
  function make5762(env) {
    return H.capture(function enqueueOutbox(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = H.scope(null);
            r13 = arg2;
            r5[0] = r13;
            r9 = r13.now;
            r3 = null;
            if (!(r9 == r3)) { block = 41; continue; }
            r4 = globalThis;
            r6 = H.globalValue("Date");
            r4 = r6.now;
            r9 = Reflect.apply(r4, r6, []);
          case 41:
            r4 = r13.seq;
            r12 = null;
            if (!(typeof r4 === "number")) { block = 94; continue; }
            r6 = globalThis;
            r7 = H.globalValue("Number");
            r6 = r7.isSafeInteger;
            r6 = Reflect.apply(r6, r7, [r4]);
            r12 = null;
            if (!r6) { block = 94; continue; }
            r0 = 0;
            r2 = r4 > r0;
            r12 = null;
            if (!r2) { block = 94; continue; }
            r12 = r4;
          case 94:
            r6 = env;
            r8 = arg1;
            r7 = r8.find;
            r4 = make20225(r5);
            r4 = Reflect.apply(r7, r8, [r4]);
            if (!r4) { block = 172; continue; }
            r7 = r4.localSeq;
            if (!(typeof r7 === "number")) { block = 172; continue; }
            r7 = globalThis;
            r11 = H.globalValue("Number");
            r10 = r11.isSafeInteger;
            r7 = r4.localSeq;
            r7 = Reflect.apply(r10, r11, [r7]);
            if (!r7) { block = 172; continue; }
            r7 = r4.localSeq;
            r0 = 0;
            if (r7 > r0) { block = 185; continue; }
          case 172:
            r7 = r6[6];
            r2 = void 0;
            r7 = Reflect.apply(r7, r2, [r8]);
            block = 191; continue;
          case 185:
            r7 = r4.localSeq;
          case 191:
            r4 = {clientMessageId: null, deviceId: null, sessionId: null, text: null, attachments: null};
            r10 = r13.clientMessageId;
            r4.clientMessageId = r10;
            r10 = r13.deviceId;
            r4.deviceId = r10;
            r10 = r13.sessionId;
            r4.sessionId = r10;
            r10 = r13.text;
            r4.text = r10;
            r10 = r13.attachments;
            if (!(r10 == r3)) { block = 252; continue; }
            r10 = [];
          case 252:
            r4.attachments = r10;
            r10 = r13.mode;
            if (r10) { block = 268; continue; }
            r10 = {};
            block = 286; continue;
          case 268:
            r11 = {mode: null};
            r14 = r13.mode;
            r11.mode = r14;
            r10 = r11;
          case 286:
            r21 = r4;
            r20 = r10;
            r10 = H.spread(r21, r20);
            r10 = r13.subagentParentId;
            if (r10) { block = 309; continue; }
            r10 = {};
            block = 328; continue;
          case 309:
            r11 = {subagentParentId: null};
            r14 = r13.subagentParentId;
            r11.subagentParentId = r14;
            r10 = r11;
          case 328:
            r21 = r4;
            r20 = r10;
            r10 = H.spread(r21, r20);
            r11 = r13.modelSelection;
            r10 = void 0;
            if (!r11) { block = 495; continue; }
            r10 = void 0;
            if (!(typeof r11 === "object")) { block = 495; continue; }
            r16 = r11.provider;
            r14 = "";
            r15 = r14;
            if (!(typeof r16 === "string")) { block = 387; continue; }
            r15 = r11.provider;
          case 387:
            r16 = r11.model;
            if (!(typeof r16 === "string")) { block = 405; continue; }
            r14 = r11.model;
          case 405:
            r10 = void 0;
            if (!r15) { block = 495; continue; }
            r10 = void 0;
            if (!r14) { block = 495; continue; }
            r17 = r11.reasoningEffort;
            r16 = void 0;
            if (!(typeof r17 === "string")) { block = 448; continue; }
            r17 = r11.reasoningEffort;
            r16 = void 0;
            if (!r17) { block = 448; continue; }
            r16 = r11.reasoningEffort;
          case 448:
            r11 = {provider: null, model: null};
            r11.provider = r15;
            r11.model = r14;
            if (r16) { block = 469; continue; }
            r14 = {};
            block = 482; continue;
          case 469:
            r15 = {reasoningEffort: null};
            r15.reasoningEffort = r16;
            r14 = r15;
          case 482:
            r21 = r11;
            r20 = r14;
            r14 = H.spread(r21, r20);
            r10 = r11;
          case 495:
            if (r10) { block = 505; continue; }
            r10 = {};
            block = 675; continue;
          case 505:
            r11 = r13.modelSelection;
            r14 = void 0;
            if (!r11) { block = 662; continue; }
            r14 = void 0;
            if (!(typeof r11 === "object")) { block = 662; continue; }
            r17 = r11.provider;
            r15 = "";
            r16 = r15;
            if (!(typeof r17 === "string")) { block = 554; continue; }
            r16 = r11.provider;
          case 554:
            r17 = r11.model;
            if (!(typeof r17 === "string")) { block = 572; continue; }
            r15 = r11.model;
          case 572:
            r14 = void 0;
            if (!r16) { block = 662; continue; }
            r14 = void 0;
            if (!r15) { block = 662; continue; }
            r18 = r11.reasoningEffort;
            r17 = void 0;
            if (!(typeof r18 === "string")) { block = 615; continue; }
            r18 = r11.reasoningEffort;
            r17 = void 0;
            if (!r18) { block = 615; continue; }
            r17 = r11.reasoningEffort;
          case 615:
            r11 = {provider: null, model: null};
            r11.provider = r16;
            r11.model = r15;
            if (r17) { block = 636; continue; }
            r15 = {};
            block = 649; continue;
          case 636:
            r16 = {reasoningEffort: null};
            r16.reasoningEffort = r17;
            r15 = r16;
          case 649:
            r21 = r11;
            r20 = r15;
            r15 = H.spread(r21, r20);
            r14 = r11;
          case 662:
            r11 = {modelSelection: null};
            r11.modelSelection = r14;
            r10 = r11;
          case 675:
            r21 = r4;
            r20 = r10;
            r10 = H.spread(r21, r20);
            r10 = r13.inflightSince;
            if (!(typeof r10 === "number")) { block = 726; continue; }
            r10 = globalThis;
            r14 = H.globalValue("Number");
            r11 = r14.isFinite;
            r10 = r13.inflightSince;
            r10 = Reflect.apply(r11, r14, [r10]);
            if (r10) { block = 730; continue; }
          case 726:
            r10 = {};
            block = 749; continue;
          case 730:
            r11 = {inflightSince: null};
            r13 = r13.inflightSince;
            r11.inflightSince = r13;
            r10 = r11;
          case 749:
            r21 = r4;
            r20 = r10;
            r10 = H.spread(r21, r20);
            if (!(r12 === r3)) { block = 767; continue; }
            r10 = {};
            block = 780; continue;
          case 767:
            r11 = {seq: null};
            r11.seq = r12;
            r10 = r11;
          case 780:
            r21 = r4;
            r20 = r10;
            r10 = H.spread(r21, r20);
            H.own(r4, "localSeq", r7);
            H.own(r4, "createdAt", r9);
            r0 = 0;
            H.own(r4, "attempts", r0);
            r7 = globalThis;
            r12 = H.globalValue("Math");
            r11 = r12.max;
            r13 = H.globalValue("Math");
            r10 = r13.min;
            r1 = 6;
            r10 = Reflect.apply(r10, r13, [r1, r0]);
            r20 = Reflect.apply(r11, r12, [r0, r10]);
            r10 = H.globalValue("Math");
            r7 = r10.min;
            r3 = r6[3];
            r2 = r6[2];
            r21 = 2;
            r1 = r21 ** r20;
            r1 = r2 * r1;
            r7 = Reflect.apply(r7, r10, [r3, r1]);
            r7 = r9 + r7;
            H.own(r4, "nextAt", r7);
            r7 = "waiting";
            H.own(r4, "state", r7);
            r5[1] = r4;
            r7 = r8.filter;
            r5 = make20226(r5);
            r20 = Reflect.apply(r7, r8, [r5]);
            r7 = [];
            r21 = r7;
            r19 = 0;
            r0 = H.append(r21, r20, r19);
            H.own(r7, r0, r4, true);
            r5 = r7.sort;
            r4 = r6[7];
            r5 = Reflect.apply(r5, r7, [r4]);
            r4 = r5.slice;
            r3 = r6[0];
            r0 = -r3;
            r4 = Reflect.apply(r4, r5, [r0]);
            return r4;
        }
      }
    }, env);
  }

  // F5763 · mergeOutboxEntries
  function make5763(env) {
    return H.capture(function mergeOutboxEntries(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = H.scope(null);
      r2 = arg1;
      r6 = arg2;
      r4 = globalThis;
      r7 = H.globalValue("Set");
      r5 = r2.map;
      r1 = void 0;
      r4 = make20227(r1);
      r10 = Reflect.apply(r5, r2, [r4]);
      r5 = void 0;
      r11 = r5;
      r4 = Reflect.construct(r7, [r10]);
      r4 = H.isObject(r4) ? r4 : r5;
      r3[0] = r4;
      r5 = r6.filter;
      r4 = make20228(r3);
      r6 = Reflect.apply(r5, r6, [r4]);
      r4 = r6.length;
      r0 = 0;
      if (!(r4 === r0)) {
        r5 = env;
        r4 = r5[6];
        r4 = Reflect.apply(r4, r1, [r2]);
        r3[1] = r4;
        r4 = r6.map;
        r3 = make20229(r3);
        r3 = Reflect.apply(r4, r6, [r3]);
        r6 = [];
        r10 = r6;
        r9 = r2;
        r8 = 0;
        r8 = H.append(r10, r9, r8);
        r10 = r6;
        r9 = r3;
        r0 = H.append(r10, r9, r8);
        r4 = r6.sort;
        r3 = r5[7];
        r4 = Reflect.apply(r4, r6, [r3]);
        r3 = r4.slice;
        r1 = r5[0];
        r0 = -r1;
        r3 = Reflect.apply(r3, r4, [r0]);
        return r3;
      }
      return r2;
    }, env);
  }

  // F5764 · removeOutbox
  function make5764(env) {
    return H.capture(function removeOutbox(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg2;
      const get_filter = arg1.filter;
      const value = make20230(scope);
      return Reflect.apply(get_filter, arg1, [value]);
    }, env);
  }

  // F5765 · outboxOverflowEntry
  function make5765(env) {
    return H.capture(function outboxOverflowEntry(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = H.scope(null);
      r3 = arg1;
      r4 = arg2;
      r1[0] = r4;
      r5 = r3.some;
      r2 = make20231(r1);
      r2 = Reflect.apply(r5, r3, [r2]);
      if (!(r2)) {
        r2 = env;
        r5 = r3.length;
        r0 = r2[0];
        if (!(r5 < r0)) {
          r5 = globalThis;
          r5 = H.globalValue("Set");
          r2 = r2[10];
          r0 = void 0;
          r6 = Reflect.apply(r2, r0, [r3, r4]);
          r4 = r6.map;
          r2 = make20232(r0);
          r8 = Reflect.apply(r4, r6, [r2]);
          r4 = void 0;
          r9 = r4;
          r2 = Reflect.construct(r5, [r8]);
          r2 = H.isObject(r2) ? r2 : r4;
          r1[1] = r2;
          r2 = r3.find;
          r1 = make20233(r1);
          r1 = Reflect.apply(r2, r3, [r1]);
          r0 = null;
          if (!(!(r1 == r0))) {
            r1 = null;
          }
          return r1;
        }
        r0 = null;
        return r0;
      }
      r0 = null;
      return r0;
    }, env);
  }

  // F5766 · patchOutbox
  function make5766(env) {
    return H.capture(function patchOutbox(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = H.scope(env);
      r2 = arg2;
      r1[0] = r2;
      r2 = arg3;
      r1[1] = r2;
      r2 = arguments[3];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r3 = globalThis;
        r4 = H.globalValue("Date");
        r3 = r4.now;
        r2 = Reflect.apply(r3, r4, []);
      }
      r3 = arg1;
      r1[2] = r2;
      r2 = r3.map;
      r1 = make20234(r1);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F5767 · pruneOutbox
  function make5767(env) {
    return H.capture(function pruneOutbox(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r7 = env;
              r5 = arg2;
              r4 = void 0;
              r6 = void 0;
              r2 = [];
              r1 = [];
              r0 = arg1;
              r3 = H.begin(r0);
            case 24:
              handler = -1;
              r8 = r0;
              step = H.next(r3); if (step) { r8 = step.value; } else { r3 = r8 = void 0; };
              r9 = r3;
              if (r9 === r4) { block = 96; continue; }
              handler = 89;
              r6 = r8;
              r8 = r8.createdAt;
              r9 = r5 - r8;
              r8 = r7[1];
              if (r9 >= r8) { block = 74; continue; }
              r9 = r2.push;
              r8 = r6;
              r8 = Reflect.apply(r9, r2, [r8]);
              block = 87; continue;
            case 74:
              handler = 89;
              r9 = r1.push;
              r8 = r6;
              r8 = Reflect.apply(r9, r1, [r8]);
            case 87:
              handler = 89;
              block = 24; continue;
            case 89:
              handler = -1;
              r0 = caught;
              H.close(r3, true);
              throw r0;
            case 96:
              handler = -1;
              r0 = {kept: null, dropped: null};
              r0.kept = r2;
              r0.dropped = r1;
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

  // F5768 · outboxInflightActive
  function make5768(env) {
    return H.capture(function outboxInflightActive(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = arg1;
      r4 = r3.inflightSince;
      r2 = typeof r4 === "number";
      if (!(!(typeof r4 === "number"))) {
        r4 = globalThis;
        r6 = H.globalValue("Number");
        r5 = r6.isFinite;
        r4 = r3.inflightSince;
        r2 = Reflect.apply(r5, r6, [r4]);
      }
      r5 = arg2;
      if (r2) {
        r4 = r3.inflightSince;
        r4 = r5 - r4;
        r0 = 0;
        r2 = r4 >= r0;
      }
      if (r2) {
        r4 = env;
        r3 = r3.inflightSince;
        r3 = r5 - r3;
        r1 = r4[4];
        r2 = r3 < r1;
      }
      return r2;
    }, env);
  }

  // F5769 · dueOutboxEntries
  function make5769(env) {
    return H.capture(function dueOutboxEntries(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg2;
      const get_filter = arg1.filter;
      const value = make20235(scope);
      return Reflect.apply(get_filter, arg1, [value]);
    }, env);
  }

  // F5770 · releaseStaleOutboxInflight
  function make5770(env) {
    return H.capture(function releaseStaleOutboxInflight(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = H.scope(env);
      r2 = arg2;
      r1[0] = r2;
      r2 = arguments[2];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r2 = false;
      }
      r3 = arg1;
      r1[1] = r2;
      r2 = r3.map;
      r1 = make20236(r1);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F5771 · bringForwardOutboxEntry
  function make5771(env) {
    return H.capture(function bringForwardOutboxEntry(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg2;
      scope[1] = arg3;
      const get_map = arg1.map;
      const value = make20237(scope);
      return Reflect.apply(get_map, arg1, [value]);
    }, env);
  }

  // F5772 · resolveOutboxDevice
  function make5772(env) {
    return H.capture(function resolveOutboxDevice(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = H.scope(env);
      r3 = arg2;
      r2[0] = r3;
      if (!(r3)) {
        r1 = null;
        return r1;
      }
      r6 = arg1;
      r4 = r6.find;
      r3 = make20238(r2);
      r3 = Reflect.apply(r4, r6, [r3]);
      if (!(r3)) {
        r5 = r6.filter;
        r4 = make20239(r2);
        r5 = Reflect.apply(r5, r6, [r4]);
        r4 = r5.length;
        r0 = 0;
        if (!(r4 > r0)) {
          r4 = r6.filter;
          r2 = make20240(r2);
          r6 = Reflect.apply(r4, r6, [r2]);
          r4 = r6.length;
          r0 = 1;
          r2 = null;
          if (!(!(r4 === r0))) {
            r4 = {device: null, legacy: true};
            r6 = r6[0];
            r4.device = r6;
            r2 = r4;
          }
          return r2;
        }
        r4 = r5.length;
        r0 = 1;
        r2 = null;
        if (!(!(r4 === r0))) {
          r4 = {device: null, legacy: false};
          r5 = r5[0];
          r4.device = r5;
          r2 = r4;
        }
        return r2;
      }
      r2 = {device: null, legacy: false};
      r2.device = r3;
      return r2;
    }, env);
  }

  // F5773 · rehostPatch
  function make5773(env) {
    return H.capture(function rehostPatch(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg2;
            r1 = r3.key;
            if (!r1) { block = 83; continue; }
            r1 = arg1;
            r4 = r1.deviceId;
            r2 = r3.key;
            if (r4 === r2) { block = 83; continue; }
            r2 = r1.deviceId;
            if (!r2) { block = 51; continue; }
            r2 = r1.deviceId;
            r1 = r3.phoneId;
            if (!(r2 === r1)) { block = 79; continue; }
          case 51:
            r2 = arg3;
            r1 = {deviceId: null, state: "waiting", attempts: 0, nextAt: null, lastError: void 0};
            r3 = r3.key;
            r1.deviceId = r3;
            r1.nextAt = r2;
            return r1;
          case 79:
            r0 = null;
            return r0;
          case 83:
            r0 = null;
            return r0;
        }
      }
    }, env);
  }

  // F5774 · bringForwardOutbox
  function make5774(env) {
    return H.capture(function bringForwardOutbox(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg2;
      const get_map = arg1.map;
      const value = make20241(scope);
      return Reflect.apply(get_map, arg1, [value]);
    }, env);
  }

  // F5775 · nextOutboxWakeAt
  function make5775(env) {
    return H.capture(function nextOutboxWakeAt(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r12 = env;
              r8 = arg2;
              r7 = void 0;
              r11 = void 0;
              r10 = void 0;
              r9 = void 0;
              r6 = null;
              r0 = null;
              r5 = arg1;
              r2 = H.begin(r5);
              r4 = globalThis;
              r3 = 250;
              r1 = "waiting";
            case 33:
              handler = -1;
              r13 = r5;
              step = H.next(r2); if (step) { r13 = step.value; } else { r2 = r13 = void 0; };
              r14 = r2;
              if (r14 === r7) { block = 202; continue; }
              handler = 195;
              r11 = r13;
              r13 = r13.state;
              if (!(r13 === r1)) { block = 190; continue; }
              r13 = r11;
              r10 = r13.nextAt;
              r13 = r13.inflightSince;
              if (!(typeof r13 === "number")) { block = 141; continue; }
              r14 = r12[11];
              r13 = r11;
              r13 = Reflect.apply(r14, r7, [r13, r8]);
              if (!r13) { block = 141; continue; }
              r16 = H.globalValue("Math");
              r15 = r16.max;
              r14 = r10;
              r13 = r11;
              r17 = r13.inflightSince;
              r13 = r12[4];
              r13 = r17 + r13;
              r10 = Reflect.apply(r15, r16, [r14, r13]);
            case 141:
              handler = 195;
              r16 = H.globalValue("Math");
              r15 = r16.max;
              r14 = r10;
              r13 = r8 + r3;
              r9 = Reflect.apply(r15, r16, [r14, r13]);
              r13 = r0;
              if (r13 === r6) { block = 182; continue; }
              r14 = r9;
              r13 = r0;
              if (!(r14 < r13)) { block = 185; continue; }
            case 182:
              handler = 195;
              r0 = r9;
            case 185:
              handler = 195;
              block = 33; continue;
            case 190:
              handler = 195;
              block = 33; continue;
            case 195:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 202:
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

  // F5776 · positiveOrZero
  function make5776(env) {
    return H.capture(function positiveOrZero(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arg1;
      r0 = 0;
      r2 = 0;
      if (!(!(typeof r3 === "number"))) {
        r4 = globalThis;
        r5 = H.globalValue("Number");
        r4 = r5.isFinite;
        r4 = Reflect.apply(r4, r5, [r3]);
        r2 = 0;
        if (r4) {
          r1 = r3 > r0;
          r2 = 0;
          if (r1) {
            r2 = r3;
          }
        }
      }
      return r2;
    }, env);
  }

  // F5777 · parseEntry
  function make5777(env) {
    return H.capture(function parseEntry(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = arg1;
              r5 = void 0;
              r15 = void 0;
              r14 = void 0;
              r13 = void 0;
              if (!r3) { block = 1391; continue; }
              if (!(typeof r3 === "object")) { block = 1391; continue; }
              r0 = H.scope(null);
              r0[0] = r3;
              r10 = make20242(r0);
              r0 = "clientMessageId";
              r11 = Reflect.apply(r10, r5, [r0]);
              r0 = "sessionId";
              r7 = Reflect.apply(r10, r5, [r0]);
              if (!r11) { block = 64; continue; }
              if (r7) { block = 68; continue; }
            case 64:
              handler = -1;
              r0 = null;
              return r0;
            case 68:
              handler = -1;
              r2 = env;
              r4 = [];
              r1 = globalThis;
              r8 = H.globalValue("Array");
              r6 = r8.isArray;
              r0 = r3.attachments;
              r0 = Reflect.apply(r6, r8, [r0]);
              if (!r0) { block = 684; continue; }
              r0 = r3.attachments;
              r12 = r0;
              r6 = H.begin(r12);
              r9 = true;
              r8 = 0;
              r0 = "";
            case 125:
              handler = -1;
              r16 = r12;
              step = H.next(r6); if (step) { r16 = step.value; } else { r6 = r16 = void 0; };
              r17 = r6;
              if (r17 === r5) { block = 684; continue; }
              handler = 677;
              r15 = r16;
              if (!r16) { block = 672; continue; }
              r16 = r15;
              if (!(typeof r16 === "object")) { block = 672; continue; }
              r16 = r15;
              r14 = r16;
              r17 = r16.mediaType;
              r16 = r0;
              if (!(typeof r17 === "string")) { block = 192; continue; }
              r17 = r14;
              r16 = r17.mediaType;
            case 192:
              handler = 677;
              r13 = r16;
              if (r16) { block = 200; continue; }
              block = 125; continue;
            case 200:
              handler = 677;
              r17 = r4.push;
              r16 = {mediaType: null};
              r18 = r13;
              r16.mediaType = r18;
              r18 = r14;
              r18 = r18.uri;
              if (!(typeof r18 === "string")) { block = 245; continue; }
              r18 = r14;
              r18 = r18.uri;
              if (r18) { block = 249; continue; }
            case 245:
              handler = 677;
              r18 = {};
              block = 270; continue;
            case 249:
              handler = 677;
              r19 = {uri: null};
              r20 = r14;
              r20 = r20.uri;
              r19.uri = r20;
              r18 = r19;
            case 270:
              handler = 677;
              r23 = r16;
              r22 = r18;
              r18 = H.spread(r23, r22);
              r18 = r14;
              r18 = r18.name;
              if (!(typeof r18 === "string")) { block = 307; continue; }
              r18 = r14;
              r18 = r18.name;
              if (r18) { block = 311; continue; }
            case 307:
              handler = 677;
              r18 = {};
              block = 332; continue;
            case 311:
              handler = 677;
              r19 = {name: null};
              r20 = r14;
              r20 = r20.name;
              r19.name = r20;
              r18 = r19;
            case 332:
              handler = 677;
              r23 = r16;
              r22 = r18;
              r18 = H.spread(r23, r22);
              r18 = r14;
              r18 = r18.width;
              if (typeof r18 === "number") { block = 362; continue; }
              r18 = {};
              block = 383; continue;
            case 362:
              handler = 677;
              r19 = {width: null};
              r20 = r14;
              r20 = r20.width;
              r19.width = r20;
              r18 = r19;
            case 383:
              handler = 677;
              r23 = r16;
              r22 = r18;
              r18 = H.spread(r23, r22);
              r18 = r14;
              r18 = r18.height;
              if (typeof r18 === "number") { block = 413; continue; }
              r18 = {};
              block = 434; continue;
            case 413:
              handler = 677;
              r19 = {height: null};
              r20 = r14;
              r20 = r20.height;
              r19.height = r20;
              r18 = r19;
            case 434:
              handler = 677;
              r23 = r16;
              r22 = r18;
              r18 = H.spread(r23, r22);
              r21 = r2[12];
              r18 = r14;
              r18 = r18.takenAt;
              r18 = Reflect.apply(r21, r5, [r18]);
              if (r18 > r8) { block = 470; continue; }
              r18 = {};
              block = 497; continue;
            case 470:
              handler = 677;
              r19 = {takenAt: null};
              r20 = r14;
              r20 = r20.takenAt;
              r20 = Reflect.apply(r21, r5, [r20]);
              r19.takenAt = r20;
              r18 = r19;
            case 497:
              handler = 677;
              r23 = r16;
              r22 = r18;
              r18 = H.spread(r23, r22);
              r18 = r14;
              r18 = r18.originalWidth;
              r18 = Reflect.apply(r21, r5, [r18]);
              if (r18 > r8) { block = 529; continue; }
              r18 = {};
              block = 556; continue;
            case 529:
              handler = 677;
              r19 = {originalWidth: null};
              r20 = r14;
              r20 = r20.originalWidth;
              r20 = Reflect.apply(r21, r5, [r20]);
              r19.originalWidth = r20;
              r18 = r19;
            case 556:
              handler = 677;
              r23 = r16;
              r22 = r18;
              r18 = H.spread(r23, r22);
              r18 = r14;
              r18 = r18.originalHeight;
              r18 = Reflect.apply(r21, r5, [r18]);
              if (r18 > r8) { block = 588; continue; }
              r18 = {};
              block = 615; continue;
            case 588:
              handler = 677;
              r19 = {originalHeight: null};
              r20 = r14;
              r20 = r20.originalHeight;
              r20 = Reflect.apply(r21, r5, [r20]);
              r19.originalHeight = r20;
              r18 = r19;
            case 615:
              handler = 677;
              r23 = r16;
              r22 = r18;
              r18 = H.spread(r23, r22);
              r18 = r14;
              r18 = r18.raw;
              if (r18 === r9) { block = 642; continue; }
              r18 = {};
              block = 652; continue;
            case 642:
              handler = 677;
              r18 = {raw: true};
            case 652:
              handler = 677;
              r23 = r16;
              r22 = r18;
              r18 = H.spread(r23, r22);
              r16 = Reflect.apply(r17, r4, [r16]);
              block = 125; continue;
            case 672:
              handler = 677;
              block = 125; continue;
            case 677:
              handler = -1;
              r0 = caught;
              H.close(r6, true);
              throw r0;
            case 684:
              handler = -1;
              r0 = r3.createdAt;
              r8 = 0;
              r6 = 0;
              if (!(typeof r0 === "number")) { block = 735; continue; }
              r12 = H.globalValue("Number");
              r9 = r12.isFinite;
              r0 = r3.createdAt;
              r0 = Reflect.apply(r9, r12, [r0]);
              r6 = 0;
              if (!r0) { block = 735; continue; }
              r6 = r3.createdAt;
            case 735:
              handler = -1;
              if (r6 <= r8) { block = 1387; continue; }
              r9 = r2[5];
              r0 = r3.seq;
              r9 = Reflect.apply(r9, r5, [r0]);
              r0 = {clientMessageId: null, deviceId: null, sessionId: null, text: null, attachments: null};
              r0.clientMessageId = r11;
              r11 = "deviceId";
              r11 = Reflect.apply(r10, r5, [r11]);
              r0.deviceId = r11;
              r0.sessionId = r7;
              r7 = "text";
              r7 = Reflect.apply(r10, r5, [r7]);
              r0.text = r7;
              r0.attachments = r4;
              r7 = r3.mode;
              r4 = "queue";
              if (r7 === r4) { block = 834; continue; }
              r7 = r3.mode;
              r4 = "steer";
              if (r7 === r4) { block = 834; continue; }
              r4 = {};
              block = 852; continue;
            case 834:
              handler = -1;
              r7 = {mode: null};
              r10 = r3.mode;
              r7.mode = r10;
              r4 = r7;
            case 852:
              handler = -1;
              r23 = r0;
              r22 = r4;
              r4 = H.spread(r23, r22);
              r4 = r3.subagentParentId;
              if (!(typeof r4 === "string")) { block = 885; continue; }
              r4 = r3.subagentParentId;
              if (r4) { block = 889; continue; }
            case 885:
              handler = -1;
              r4 = {};
              block = 908; continue;
            case 889:
              handler = -1;
              r7 = {subagentParentId: null};
              r10 = r3.subagentParentId;
              r7.subagentParentId = r10;
              r4 = r7;
            case 908:
              handler = -1;
              r23 = r0;
              r22 = r4;
              r4 = H.spread(r23, r22);
              r11 = r2[9];
              r4 = r3.modelSelection;
              r4 = Reflect.apply(r11, r5, [r4]);
              if (r4) { block = 940; continue; }
              r4 = {};
              block = 964; continue;
            case 940:
              handler = -1;
              r7 = {modelSelection: null};
              r10 = r3.modelSelection;
              r10 = Reflect.apply(r11, r5, [r10]);
              r7.modelSelection = r10;
              r4 = r7;
            case 964:
              handler = -1;
              r23 = r0;
              r22 = r4;
              r4 = H.spread(r23, r22);
              r4 = null;
              if (!(r9 === r4)) { block = 984; continue; }
              r4 = {};
              block = 997; continue;
            case 984:
              handler = -1;
              r7 = {seq: null};
              r7.seq = r9;
              r4 = r7;
            case 997:
              handler = -1;
              r23 = r0;
              r22 = r4;
              r4 = H.spread(r23, r22);
              r4 = r3.localSeq;
              if (!(typeof r4 === "number")) { block = 1057; continue; }
              r9 = H.globalValue("Number");
              r7 = r9.isSafeInteger;
              r4 = r3.localSeq;
              r4 = Reflect.apply(r7, r9, [r4]);
              if (!r4) { block = 1057; continue; }
              r4 = r3.localSeq;
              if (r4 > r8) { block = 1061; continue; }
            case 1057:
              handler = -1;
              r4 = {};
              block = 1080; continue;
            case 1061:
              handler = -1;
              r7 = {localSeq: null};
              r9 = r3.localSeq;
              r7.localSeq = r9;
              r4 = r7;
            case 1080:
              handler = -1;
              r23 = r0;
              r22 = r4;
              r4 = H.spread(r23, r22);
              r4 = r3.inflightSince;
              if (!(typeof r4 === "number")) { block = 1139; continue; }
              r9 = H.globalValue("Number");
              r7 = r9.isFinite;
              r4 = r3.inflightSince;
              r4 = Reflect.apply(r7, r9, [r4]);
              if (!r4) { block = 1139; continue; }
              r4 = r3.inflightSince;
              if (r4 > r8) { block = 1143; continue; }
            case 1139:
              handler = -1;
              r4 = {};
              block = 1162; continue;
            case 1143:
              handler = -1;
              r7 = {inflightSince: null};
              r9 = r3.inflightSince;
              r7.inflightSince = r9;
              r4 = r7;
            case 1162:
              handler = -1;
              r23 = r0;
              r22 = r4;
              r4 = H.spread(r23, r22);
              H.own(r0, "createdAt", r6);
              r7 = r3.attempts;
              r4 = 0;
              if (!(typeof r7 === "number")) { block = 1227; continue; }
              r10 = H.globalValue("Number");
              r9 = r10.isFinite;
              r7 = r3.attempts;
              r7 = Reflect.apply(r9, r10, [r7]);
              r4 = 0;
              if (!r7) { block = 1227; continue; }
              r4 = r3.attempts;
            case 1227:
              handler = -1;
              H.own(r0, "attempts", r4);
              r4 = r2[8];
              r7 = r3.nextAt;
              r2 = r6;
              if (!(typeof r7 === "number")) { block = 1288; continue; }
              r8 = H.globalValue("Number");
              r7 = r8.isFinite;
              r1 = r3.nextAt;
              r1 = Reflect.apply(r7, r8, [r1]);
              r2 = r6;
              if (!r1) { block = 1288; continue; }
              r2 = r3.nextAt;
            case 1288:
              handler = -1;
              r1 = arg2;
              r1 = Reflect.apply(r4, r5, [r2, r1]);
              H.own(r0, "nextAt", r1);
              r4 = r3.state;
              r1 = "waiting";
              r2 = "blocked";
              if (!(r4 === r2)) { block = 1323; continue; }
              r1 = r2;
            case 1323:
              handler = -1;
              H.own(r0, "state", r1);
              r1 = r3.lastError;
              if (!(typeof r1 === "string")) { block = 1352; continue; }
              r1 = r3.lastError;
              if (r1) { block = 1356; continue; }
            case 1352:
              handler = -1;
              r1 = {};
              block = 1375; continue;
            case 1356:
              handler = -1;
              r2 = {lastError: null};
              r3 = r3.lastError;
              r2.lastError = r3;
              r1 = r2;
            case 1375:
              handler = -1;
              r23 = r0;
              r22 = r1;
              r1 = H.spread(r23, r22);
              return r0;
            case 1387:
              handler = -1;
              r0 = null;
              return r0;
            case 1391:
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

  // F5778 · isCommandText
  function make5778(env) {
    return H.capture(function isCommandText(arg1) {
      const get_trim = arg1.trim;
      const value = Reflect.apply(get_trim, arg1, []);
      const get_startsWith = value.startsWith;
      return Reflect.apply(get_startsWith, value, ["/"]);
    }, env);
  }

  // F5779 · withLocalSeq
  function make5779(env) {
    return H.capture(function withLocalSeq(arg1) {
      const scope = H.scope(env);
      scope[0] = 0;
      const get_map = arg1.map;
      const value = make20243(scope);
      return Reflect.apply(get_map, arg1, [value]);
    }, env);
  }

  // F5780 · parseOutbox
  function make5780(env) {
    return H.capture(function parseOutbox(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r6 = arguments[1];
              r3 = void 0;
              if (!(r6 === r3)) { block = 29; continue; }
              r1 = globalThis;
              r2 = H.globalValue("Date");
              r1 = r2.now;
              r6 = Reflect.apply(r1, r2, []);
            case 29:
              handler = -1;
              r8 = arg1;
              r1 = void 0;
              r5 = void 0;
              if (r8) { block = 45; continue; }
              r2 = [];
              return r2;
            case 45:
              handler = 214;
              r2 = globalThis;
              r7 = H.globalValue("JSON");
              r4 = r7.parse;
              r1 = Reflect.apply(r4, r7, [r8]);
              handler = -1;
              r7 = H.globalValue("Array");
              r4 = r7.isArray;
              r2 = r1;
              r4 = Reflect.apply(r4, r7, [r2]);
              r2 = [];
              if (r4) { block = 91; continue; }
              return r2;
            case 91:
              handler = -1;
              r7 = r1;
              r1 = r7;
              r4 = H.begin(r1);
            case 100:
              handler = -1;
              r7 = r1;
              step = H.next(r4); if (step) { r8 = step.value; } else { r4 = r8 = void 0; };
              r7 = r4;
              if (r7 === r3) { block = 172; continue; }
              handler = 165;
              r7 = r0[13];
              r7 = Reflect.apply(r7, r3, [r8, r6]);
              r5 = r7;
              if (!r7) { block = 163; continue; }
              r8 = r0[14];
              r7 = r5;
              r7 = r7.text;
              r7 = Reflect.apply(r8, r3, [r7]);
              if (r7) { block = 163; continue; }
              r8 = r2.push;
              r7 = r5;
              r7 = Reflect.apply(r8, r2, [r7]);
            case 163:
              handler = 165;
              block = 100; continue;
            case 165:
              handler = -1;
              r1 = caught;
              H.close(r4, true);
              throw r1;
            case 172:
              handler = -1;
              r1 = r0[15];
              r3 = Reflect.apply(r1, r3, [r2]);
              r2 = r3.sort;
              r1 = r0[7];
              r2 = Reflect.apply(r2, r3, [r1]);
              r1 = r2.slice;
              r0 = r0[0];
              r0 = -r0;
              r0 = Reflect.apply(r1, r2, [r0]);
              return r0;
            case 214:
              handler = -1;
              r0 = caught;
              r0 = [];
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

  // F5781 · serializeOutbox
  function make5781(env) {
    return H.capture(function serializeOutbox(arg1) {
      const global_JSON = H.globalValue("JSON");
      const get_stringify = global_JSON.stringify;
      return Reflect.apply(get_stringify, global_JSON, [arg1]);
    }, env);
  }

  // F20224
  function make20224(env) {
    return H.capture(function fn20224(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r2 = {mediaType: null};
            r4 = r3.mediaType;
            r2.mediaType = r4;
            r4 = r3.uri;
            if (r4) { block = 30; continue; }
            r4 = {};
            block = 48; continue;
          case 30:
            r5 = {uri: null};
            r6 = r3.uri;
            r5.uri = r6;
            r4 = r5;
          case 48:
            r8 = r2;
            r7 = r4;
            r4 = H.spread(r8, r7);
            r4 = r3.name;
            if (r4) { block = 70; continue; }
            r4 = {};
            block = 88; continue;
          case 70:
            r5 = {name: null};
            r6 = r3.name;
            r5.name = r6;
            r4 = r5;
          case 88:
            r8 = r2;
            r7 = r4;
            r4 = H.spread(r8, r7);
            r4 = r3.width;
            if (!r4) { block = 114; continue; }
            r4 = r3.height;
            if (r4) { block = 118; continue; }
          case 114:
            r4 = {};
            block = 145; continue;
          case 118:
            r5 = {width: null, height: null};
            r6 = r3.width;
            r5.width = r6;
            r6 = r3.height;
            r5.height = r6;
            r4 = r5;
          case 145:
            r8 = r2;
            r7 = r4;
            r4 = H.spread(r8, r7);
            r4 = r3.takenAt;
            if (!(typeof r4 === "number")) { block = 181; continue; }
            r4 = r3.takenAt;
            r0 = 0;
            if (r4 > r0) { block = 185; continue; }
          case 181:
            r4 = {};
            block = 204; continue;
          case 185:
            r5 = {takenAt: null};
            r6 = r3.takenAt;
            r5.takenAt = r6;
            r4 = r5;
          case 204:
            r8 = r2;
            r7 = r4;
            r4 = H.spread(r8, r7);
            r4 = r3.originalWidth;
            if (!(typeof r4 === "number")) { block = 240; continue; }
            r4 = r3.originalWidth;
            r0 = 0;
            if (r4 > r0) { block = 244; continue; }
          case 240:
            r4 = {};
            block = 263; continue;
          case 244:
            r5 = {originalWidth: null};
            r6 = r3.originalWidth;
            r5.originalWidth = r6;
            r4 = r5;
          case 263:
            r8 = r2;
            r7 = r4;
            r4 = H.spread(r8, r7);
            r4 = r3.originalHeight;
            if (!(typeof r4 === "number")) { block = 299; continue; }
            r4 = r3.originalHeight;
            r0 = 0;
            if (r4 > r0) { block = 303; continue; }
          case 299:
            r4 = {};
            block = 322; continue;
          case 303:
            r5 = {originalHeight: null};
            r6 = r3.originalHeight;
            r5.originalHeight = r6;
            r4 = r5;
          case 322:
            r8 = r2;
            r7 = r4;
            r4 = H.spread(r8, r7);
            r3 = r3.raw;
            r1 = true;
            if (r3 === r1) { block = 348; continue; }
            r3 = {};
            block = 358; continue;
          case 348:
            r3 = {raw: true};
          case 358:
            r8 = r2;
            r7 = r3;
            r3 = H.spread(r8, r7);
            return r2;
        }
      }
    }, env);
  }

  // F20225
  function make20225(env) {
    return H.capture(function fn20225(arg1) {
      const get_clientMessageId = arg1.clientMessageId;
      const value = env[0];
      const get_clientMessageId2 = value.clientMessageId;
      return get_clientMessageId === get_clientMessageId2;
    }, env);
  }

  // F20226
  function make20226(env) {
    return H.capture(function fn20226(arg1) {
      const get_clientMessageId = arg1.clientMessageId;
      const value = env[1];
      const get_clientMessageId2 = value.clientMessageId;
      return get_clientMessageId !== get_clientMessageId2;
    }, env);
  }

  // F20227
  function make20227(env) {
    return H.capture(function fn20227(arg1) {
      return arg1.clientMessageId;
    }, env);
  }

  // F20228
  function make20228(env) {
    return H.capture(function fn20228(arg1) {
      const value = env[0];
      const get_has = value.has;
      const get_clientMessageId = arg1.clientMessageId;
      const value2 = Reflect.apply(get_has, value, [get_clientMessageId]);
      return !value2;
    }, env);
  }

  // F20229
  function make20229(env) {
    return H.capture(function fn20229(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r1 = r3.localSeq;
            if (!(typeof r1 === "number")) { block = 60; continue; }
            r1 = globalThis;
            r4 = H.globalValue("Number");
            r2 = r4.isSafeInteger;
            r1 = r3.localSeq;
            r1 = Reflect.apply(r2, r4, [r1]);
            if (!r1) { block = 60; continue; }
            r2 = r3.localSeq;
            r0 = 0;
            r1 = r3;
            if (r2 > r0) { block = 98; continue; }
          case 60:
            r5 = env;
            r2 = {};
            r7 = r2;
            r6 = r3;
            r3 = H.spread(r7, r6);
            r3 = r5[1];
            r3 = H.numeric(r3);
            r4 = H.inc(r3);
            r5[1] = r4;
            H.own(r2, "localSeq", r3);
            r1 = r2;
          case 98:
            return r1;
        }
      }
    }, env);
  }

  // F20230
  function make20230(env) {
    return H.capture(function fn20230(arg1) {
      const get_clientMessageId = arg1.clientMessageId;
      const value = env[0];
      return get_clientMessageId !== value;
    }, env);
  }

  // F20231
  function make20231(env) {
    return H.capture(function fn20231(arg1) {
      const get_clientMessageId = arg1.clientMessageId;
      const value = env[0];
      const get_clientMessageId2 = value.clientMessageId;
      return get_clientMessageId === get_clientMessageId2;
    }, env);
  }

  // F20232
  function make20232(env) {
    return H.capture(function fn20232(arg1) {
      return arg1.clientMessageId;
    }, env);
  }

  // F20233
  function make20233(env) {
    return H.capture(function fn20233(arg1) {
      const value = env[1];
      const get_has = value.has;
      const get_clientMessageId = arg1.clientMessageId;
      const value2 = Reflect.apply(get_has, value, [get_clientMessageId]);
      return !value2;
    }, env);
  }

  // F20234
  function make20234(env) {
    return H.capture(function fn20234(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = env;
      r1 = arg1;
      r4 = r1.clientMessageId;
      r2 = r3[0];
      if (!(!(r4 === r2))) {
        r2 = {};
        r12 = r2;
        r11 = r1;
        r4 = H.spread(r12, r11);
        r4 = r3[1];
        r12 = r2;
        r11 = r4;
        r5 = H.spread(r12, r11);
        r5 = r4.nextAt;
        if (!(!(typeof r5 === "number"))) {
          r10 = r4.nextAt;
          r9 = r3[2];
          r4 = globalThis;
          r5 = H.globalValue("Number");
          r3 = r5.isFinite;
          r5 = Reflect.apply(r3, r5, [r10]);
          r3 = r9;
          if (r5) {
            r5 = env.p;
            r7 = H.globalValue("Math");
            r6 = r7.min;
            r0 = r5[1];
            r5 = r9 + r0;
            r8 = H.globalValue("Math");
            r4 = r8.max;
            r4 = Reflect.apply(r4, r8, [r9, r10]);
            r3 = Reflect.apply(r6, r7, [r5, r4]);
          }
          r2.nextAt = r3;
        }
        return r2;
      }
      return r1;
    }, env);
  }

  // F20235
  function make20235(env) {
    return H.capture(function fn20235(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = env;
      r4 = arg1;
      r6 = r4.state;
      r5 = "waiting";
      r1 = r6 === r5;
      if (r1) {
        r6 = r4.nextAt;
        r5 = r3[0];
        r1 = r6 <= r5;
      }
      if (r1) {
        r6 = r3[0];
        r5 = r4.inflightSince;
        r3 = typeof r5 === "number";
        if (!(!(typeof r5 === "number"))) {
          r5 = globalThis;
          r8 = H.globalValue("Number");
          r7 = r8.isFinite;
          r5 = r4.inflightSince;
          r3 = Reflect.apply(r7, r8, [r5]);
        }
        if (r3) {
          r5 = r4.inflightSince;
          r5 = r6 - r5;
          r0 = 0;
          r3 = r5 >= r0;
        }
        if (r3) {
          r5 = env.p;
          r4 = r4.inflightSince;
          r4 = r6 - r4;
          r2 = r5[4];
          r3 = r4 < r2;
        }
        r1 = !r3;
      }
      return r1;
    }, env);
  }

  // F20236
  function make20236(env) {
    return H.capture(function fn20236(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = arg1;
      r3 = r2.inflightSince;
      if (!(!(typeof r3 === "number"))) {
        r4 = env;
        r3 = r4[1];
        if (!(r3)) {
          r7 = r4[0];
          r5 = r2.inflightSince;
          r3 = typeof r5 === "number";
          if (!(!(typeof r5 === "number"))) {
            r5 = globalThis;
            r8 = H.globalValue("Number");
            r6 = r8.isFinite;
            r5 = r2.inflightSince;
            r3 = Reflect.apply(r6, r8, [r5]);
          }
          if (r3) {
            r5 = r2.inflightSince;
            r5 = r7 - r5;
            r0 = 0;
            r3 = r5 >= r0;
          }
          if (r3) {
            r6 = env.p;
            r5 = r2.inflightSince;
            r5 = r7 - r5;
            r1 = r6[4];
            r3 = r5 < r1;
          }
          if (r3) {
            return r2;
          }
        }
        r3 = {};
        r10 = r3;
        r9 = r2;
        r5 = H.spread(r10, r9);
        r1 = void 0;
        H.own(r3, "inflightSince", r1);
        r4 = r4[0];
        H.own(r3, "nextAt", r4);
        return r3;
      }
      return r2;
    }, env);
  }

  // F20237
  function make20237(env) {
    return H.capture(function fn20237(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r4 = arg1;
      r5 = r4.clientMessageId;
      r2 = r3[0];
      r1 = r4;
      if (!(!(r5 === r2))) {
        r2 = {};
        r7 = r2;
        r6 = r4;
        r4 = H.spread(r7, r6);
        r4 = "waiting";
        H.own(r2, "state", r4);
        r0 = void 0;
        H.own(r2, "inflightSince", r0);
        r3 = r3[1];
        H.own(r2, "nextAt", r3);
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F20238
  function make20238(env) {
    return H.capture(function fn20238(arg1) {
      const get_key = arg1.key;
      const value = env[0];
      return get_key === value;
    }, env);
  }

  // F20239
  function make20239(env) {
    return H.capture(function fn20239(arg1) {
      const get_currentInstanceId = arg1.currentInstanceId;
      const value = env[0];
      return get_currentInstanceId === value;
    }, env);
  }

  // F20240
  function make20240(env) {
    return H.capture(function fn20240(arg1) {
      const get_phoneId = arg1.phoneId;
      const value = env[0];
      return get_phoneId === value;
    }, env);
  }

  // F20241
  function make20241(env) {
    return H.capture(function fn20241(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      r2 = r3.state;
      r1 = "waiting";
      r0 = r3;
      if (!(!(r2 === r1))) {
        r2 = env;
        r1 = r3.nextAt;
        r2 = r2[0];
        r0 = r3;
        if (!(!(r1 > r2))) {
          r1 = {};
          r5 = r1;
          r4 = r3;
          r3 = H.spread(r5, r4);
          H.own(r1, "nextAt", r2);
          r0 = r1;
        }
      }
      return r0;
    }, env);
  }

  // F20242 · str
  function make20242(env) {
    return H.capture(function str(arg1) {
      var r0, r1, r2, r3;
      r2 = arg1;
      r0 = env;
      r1 = r0[0];
      r3 = r1[r2];
      r0 = "";
      if (!(!(typeof r3 === "string"))) {
        r0 = r1[r2];
      }
      return r0;
    }, env);
  }

  // F20243
  function make20243(env) {
    return H.capture(function fn20243(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r1 = arg1;
            r2 = r1.localSeq;
            if (!(typeof r2 === "number")) { block = 48; continue; }
            r4 = globalThis;
            r5 = H.globalValue("Number");
            r4 = r5.isSafeInteger;
            r4 = Reflect.apply(r4, r5, [r2]);
            if (!r4) { block = 48; continue; }
            r0 = 0;
            if (r2 > r0) { block = 87; continue; }
          case 48:
            r4 = r3[0];
            r0 = 1;
            r4 = r4 + r0;
            r3[0] = r4;
            r4 = {};
            r7 = r4;
            r6 = r1;
            r5 = H.spread(r7, r6);
            r5 = r3[0];
            H.own(r4, "localSeq", r5);
            return r4;
          case 87:
            r4 = r3[0];
            if (!(r2 > r4)) { block = 99; continue; }
            r3[0] = r2;
          case 99:
            return r1;
        }
      }
    }, env);
  }

  return make509(void 0);
};
