// Metro 2255 · emptyFeedbackStore
module.exports = function(H) {
  // F2256
  function make2256(env) {
    return H.capture(function module2255(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const fn_emptyFeedbackStore = make15898(void 0);
      scope[4] = fn_emptyFeedbackStore;
      scope[5] = make15900(scope);
      scope[6] = make15901(void 0);
      const fn_feedbackMaxMessageId = make15903(void 0);
      scope[7] = fn_feedbackMaxMessageId;
      const fn_feedbackThreadUnreadCount = make15906(void 0);
      scope[8] = fn_feedbackThreadUnreadCount;
      scope[9] = make15916(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.FEEDBACK_BUBBLE_KEY = void 0;
      exports.FEEDBACK_CHECK_INTERVAL_MS = void 0;
      exports.FEEDBACK_CHECK_KEY = void 0;
      exports.FEEDBACK_DRAFT_STORE_KEY = void 0;
      exports.FEEDBACK_EVENTS_PATH = void 0;
      exports.FEEDBACK_MAX_ATTACHMENTS = void 0;
      exports.FEEDBACK_MAX_ATTACHMENT_BYTES = void 0;
      exports.FEEDBACK_MAX_CONTENT_CHARS = void 0;
      exports.FEEDBACK_MAX_TOTAL_ATTACHMENT_BYTES = void 0;
      exports.FEEDBACK_PATH = void 0;
      exports.FEEDBACK_STORE_KEY = void 0;
      exports.emptyFeedbackStore = fn_emptyFeedbackStore;
      exports.feedbackAbsoluteUrl = make15917(scope);
      exports.feedbackAppendAttachment = make15893(scope);
      exports.feedbackAttachmentBudget = make15920(scope);
      exports.feedbackAttachmentIsImage = make15915(void 0);
      exports.feedbackCheckDue = make15914(scope);
      exports.feedbackContext = make15919(void 0);
      exports.feedbackDraftAfterSubmit = make15894(void 0);
      exports.feedbackHasContent = make15891(void 0);
      exports.feedbackLiveAfter = make15897(void 0);
      exports.feedbackLiveEvent = make15896(void 0);
      exports.feedbackMarkRead = make15912(scope);
      exports.feedbackMaxMessageId = fn_feedbackMaxMessageId;
      exports.feedbackMaxStaffId = make15904(void 0);
      exports.feedbackMergeThread = make15913(scope);
      exports.feedbackNewStaffCount = make15905(scope);
      exports.feedbackScenePrefill = make15892(void 0);
      exports.feedbackThreadExcerpt = make15908(void 0);
      exports.feedbackThreadFromServer = make15902(scope);
      exports.feedbackThreadLastAt = make15909(void 0);
      exports.feedbackThreadUnread = make15907(scope);
      exports.feedbackThreadUnreadCount = fn_feedbackThreadUnreadCount;
      exports.feedbackThreadsRecentFirst = make15910(void 0);
      exports.feedbackUnreadCount = make15911(scope);
      exports.parseFeedbackDrafts = make15895(void 0);
      exports.parseFeedbackStore = make15899(scope);
      exports.restrictRemoteImages = make15918(scope);
      exports.FEEDBACK_STORE_KEY = "dsh.mobile.feedback.v1";
      exports.FEEDBACK_CHECK_KEY = "dsh.mobile.feedback.checkedAt.v1";
      exports.FEEDBACK_BUBBLE_KEY = "dsh.feedback.bubble";
      exports.FEEDBACK_CHECK_INTERVAL_MS = 600000;
      scope[0] = 600000;
      exports.FEEDBACK_MAX_ATTACHMENTS = 5;
      scope[1] = 5;
      exports.FEEDBACK_MAX_ATTACHMENT_BYTES = 104857600;
      scope[2] = 104857600;
      exports.FEEDBACK_MAX_TOTAL_ATTACHMENT_BYTES = 104857600;
      scope[3] = 104857600;
      exports.FEEDBACK_MAX_CONTENT_CHARS = 4000;
      exports.FEEDBACK_DRAFT_STORE_KEY = "dsh.feedback.drafts";
      exports.FEEDBACK_PATH = "/api/sdk/feedback";
      exports.FEEDBACK_EVENTS_PATH = "/api/sdk/feedback/events";
      const value2 = new RegExp("!\\[([^\\]]*)\\]\\(\\s*([^\\s)]+)(?:\\s+[\"'][^\"']*[\"'])?\\s*\\)", "g");
      scope[10] = value2;
      return void 0;
    }, env);
  }

  // F15891 · feedbackHasContent
  function make15891(env) {
    return H.capture(function feedbackHasContent(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r1 = globalThis;
      r2 = H.globalValue("Boolean");
      r1 = r3.trim;
      r1 = Reflect.apply(r1, r3, []);
      if (!(r1)) {
        r3 = arg2;
        r1 = r3.length;
      }
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F15892 · feedbackScenePrefill
  function make15892(env) {
    return H.capture(function feedbackScenePrefill(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = arg1;
      if (!(r3)) {
        r2 = "";
        return r2;
      }
      r2 = r3.summary;
      r4 = [];
      r4[0] = r2;
      r2 = globalThis;
      r6 = H.globalValue("Object");
      r5 = r6.entries;
      r3 = r3.facts;
      r1 = null;
      if (!(!(r3 == r1))) {
        r3 = {};
      }
      r6 = Reflect.apply(r5, r6, [r3]);
      r5 = r6.map;
      r1 = void 0;
      r3 = make26252(r1);
      r9 = Reflect.apply(r5, r6, [r3]);
      r8 = 1;
      r10 = r4;
      r0 = H.append(r10, r9, r8);
      r3 = r4.filter;
      r2 = H.globalValue("Boolean");
      r4 = Reflect.apply(r3, r4, [r2]);
      r3 = r4.join;
      r2 = "\n";
      r2 = Reflect.apply(r3, r4, [r2]);
      return r2;
    }, env);
  }

  // F15893 · feedbackAppendAttachment
  function make15893(env) {
    return H.capture(function feedbackAppendAttachment(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = H.scope(null);
      r5 = arg2;
      r3[0] = r5;
      r7 = arguments[2];
      r1 = void 0;
      if (!(!(r7 === r1))) {
        r2 = env;
        r7 = r2[1];
      }
      r2 = arg1;
      r6 = r2.attachments;
      r1 = null;
      if (!(!(r6 == r1))) {
        r6 = [];
      }
      r4 = r6.length;
      if (!(r4 >= r7)) {
        r4 = r6.some;
        r3 = make26253(r3);
        r3 = Reflect.apply(r4, r6, [r3]);
        if (!(r3)) {
          r3 = {};
          r10 = r3;
          r9 = r2;
          r4 = H.spread(r10, r9);
          r4 = [];
          r8 = 0;
          r10 = r4;
          r9 = r6;
          r0 = H.append(r10, r9, r8);
          H.own(r4, r0, r5, true);
          H.own(r3, "attachments", r4);
          return r3;
        }
        return r2;
      }
      return r2;
    }, env);
  }

  // F15894 · feedbackDraftAfterSubmit
  function make15894(env) {
    return H.capture(function feedbackDraftAfterSubmit(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = arg1;
              r0 = arg2;
              r4 = r2.content;
              r1 = r0.content;
              r3 = "";
              if (r4 === r1) { block = 90; continue; }
              r1 = r0.content;
              if (!r1) { block = 55; continue; }
              r5 = r2.content;
              r4 = r5.startsWith;
              r1 = r0.content;
              r1 = Reflect.apply(r4, r5, [r1]);
              if (r1) { block = 62; continue; }
            case 55:
              handler = -1;
              r1 = r2.content;
              block = 87; continue;
            case 62:
              handler = -1;
              r6 = r2.content;
              r5 = r6.slice;
              r4 = r0.content;
              r4 = r4.length;
              r1 = Reflect.apply(r5, r6, [r4]);
            case 87:
              handler = -1;
              r3 = r1;
            case 90:
              handler = -1;
              r1 = H.scope(env);
              r9 = r2.attachments;
              r2 = [];
              r8 = 0;
              r10 = r2;
              r4 = H.append(r10, r9, r8);
              r1[0] = r2;
              r5 = make26254(r1);
              r0 = r0.attachments;
              r4 = r0;
              r1 = H.begin(r4);
              r0 = void 0;
            case 135:
              handler = -1;
              r6 = r4;
              step = H.next(r1); if (step) { r6 = step.value; } else { r1 = r6 = void 0; };
              r7 = r1;
              if (r7 === r0) { block = 163; continue; }
              handler = 156;
              r6 = Reflect.apply(r5, r0, [r6]);
              block = 135; continue;
            case 156:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 163:
              handler = -1;
              r1 = arg3;
              r0 = {content: null, attachments: null, submissionId: null};
              r0.content = r3;
              r0.attachments = r2;
              r0.submissionId = r1;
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

  // F15895 · parseFeedbackDrafts
  function make15895(env) {
    return H.capture(function parseFeedbackDrafts(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = void 0;
              r1 = void 0;
              r0 = void 0;
              r7 = void 0;
              r6 = void 0;
              r5 = void 0;
              handler = 376;
              r9 = arg1;
              r2 = null;
              if (!r9) { block = 38; continue; }
              r3 = globalThis;
              r8 = H.globalValue("JSON");
              r3 = r8.parse;
              r2 = Reflect.apply(r3, r8, [r9]);
            case 38:
              handler = 376;
              r1 = r2;
              if (!r2) { block = 372; continue; }
              r2 = r1;
              if (!(typeof r2 === "object")) { block = 372; continue; }
              r3 = globalThis;
              r9 = H.globalValue("Array");
              r8 = r9.isArray;
              r2 = r1;
              r2 = Reflect.apply(r8, r9, [r2]);
              if (r2) { block = 372; continue; }
              r0 = {};
              r8 = H.globalValue("Object");
              r2 = r8.entries;
              r8 = Reflect.apply(r2, r8, [r1]);
              r1 = r8;
              r2 = H.begin(r1);
            case 109:
              handler = 376;
              r8 = r1;
              step = H.next(r2); if (step) { r9 = step.value; } else { r2 = r9 = void 0; };
              r8 = r2;
              if (r8 === r4) { block = 370; continue; }
              handler = 363;
              r11 = r9;
              r8 = H.begin(r11);
              r9 = r11;
              step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
              r9 = r8;
              r9 = r9 === r4;
              r10 = void 0;
              if (r9) { block = 154; continue; }
              r10 = r12;
            case 154:
              handler = 363;
              r7 = r10;
              r10 = void 0;
              if (r9) { block = 187; continue; }
              step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
              r11 = r8;
              r11 = r11 === r4;
              r10 = void 0;
              r9 = r11;
              if (r11) { block = 187; continue; }
              r10 = r12;
              r9 = r11;
            case 187:
              handler = 363;
              r6 = r10;
              if (r9) { block = 196; continue; }
              H.close(r8, false);
            case 196:
              handler = 363;
              r8 = r6;
              if (!r8) { block = 358; continue; }
              r8 = r6;
              if (!(typeof r8 === "object")) { block = 358; continue; }
              r8 = r6;
              r5 = r8;
              r8 = r8.content;
              if (!(typeof r8 === "string")) { block = 353; continue; }
              r8 = r5;
              r8 = r8.submissionId;
              if (!(typeof r8 === "string")) { block = 353; continue; }
              r10 = H.globalValue("Array");
              r9 = r10.isArray;
              r8 = r5;
              r8 = r8.attachments;
              r8 = Reflect.apply(r9, r10, [r8]);
              if (!r8) { block = 353; continue; }
              r10 = r0;
              r9 = r7;
              r8 = {content: null, submissionId: null, attachments: null};
              r11 = r5;
              r12 = r11.content;
              r8.content = r12;
              r12 = r11.submissionId;
              r8.submissionId = r12;
              r13 = r11.attachments;
              r12 = r13.flatMap;
              r11 = make26255(r4);
              r11 = Reflect.apply(r12, r13, [r11]);
              r8.attachments = r11;
              r10[r9] = r8;
              block = 109; continue;
            case 353:
              handler = 363;
              block = 109; continue;
            case 358:
              handler = 363;
              block = 109; continue;
            case 363:
              handler = 376;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 370:
              handler = -1;
              return r0;
            case 372:
              handler = -1;
              r0 = {};
              return r0;
            case 376:
              handler = -1;
              r0 = caught;
              r0 = {};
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

  // F15896 · feedbackLiveEvent
  function make15896(env) {
    return H.capture(function feedbackLiveEvent(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = arg1;
              r1 = void 0;
              if (!(typeof r4 === "string")) { block = 309; continue; }
              handler = 303;
              r0 = globalThis;
              r3 = H.globalValue("JSON");
              r2 = r3.parse;
              r1 = Reflect.apply(r2, r3, [r4]);
              handler = -1;
              r2 = r1;
              if (!r2) { block = 299; continue; }
              r2 = r1;
              if (!(typeof r2 === "object")) { block = 299; continue; }
              r2 = r1;
              r3 = r2.author;
              r1 = "staff";
              if (r3 === r1) { block = 188; continue; }
              r1 = "latest_message_id";
              r1 = r1 in r2;
              if (r1) { block = 96; continue; }
              r1 = "status";
              r1 = r1 in r2;
              if (r1) { block = 96; continue; }
              r1 = null;
              return r1;
            case 96:
              handler = -1;
              r1 = r2.latest_message_id;
              r4 = null;
              if (!(typeof r1 === "number")) { block = 148; continue; }
              r6 = H.globalValue("Number");
              r5 = r6.isSafeInteger;
              r5 = Reflect.apply(r5, r6, [r1]);
              r4 = null;
              if (!r5) { block = 148; continue; }
              r5 = 0;
              r5 = r1 >= r5;
              r4 = null;
              if (!r5) { block = 148; continue; }
              r4 = r1;
            case 148:
              handler = -1;
              r1 = {kind: "snapshot", latestMessageId: null, status: null};
              r1.latestMessageId = r4;
              r4 = r2.status;
              r3 = null;
              if (!(typeof r4 === "string")) { block = 182; continue; }
              r3 = r2.status;
            case 182:
              handler = -1;
              r1.status = r3;
              return r1;
            case 188:
              handler = -1;
              r1 = r2.id;
              if (!(typeof r1 === "number")) { block = 295; continue; }
              r3 = H.globalValue("Number");
              r0 = r3.isSafeInteger;
              r0 = Reflect.apply(r0, r3, [r1]);
              if (!r0) { block = 295; continue; }
              r0 = 0;
              if (r1 <= r0) { block = 295; continue; }
              r0 = r2.content;
              if (!(typeof r0 === "string")) { block = 291; continue; }
              r0 = {kind: "reply", id: null, content: null, createdAt: null};
              r0.id = r1;
              r1 = r2.content;
              r0.content = r1;
              r3 = r2.created_at;
              r1 = null;
              if (!(typeof r3 === "string")) { block = 285; continue; }
              r1 = r2.created_at;
            case 285:
              handler = -1;
              r0.createdAt = r1;
              return r0;
            case 291:
              handler = -1;
              r0 = null;
              return r0;
            case 295:
              handler = -1;
              r0 = null;
              return r0;
            case 299:
              handler = -1;
              r0 = null;
              return r0;
            case 303:
              handler = -1;
              r0 = caught;
              r0 = null;
              return r0;
            case 309:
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

  // F15897 · feedbackLiveAfter
  function make15897(env) {
    return H.capture(function feedbackLiveAfter(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = arg1;
              r5 = void 0;
              r1 = void 0;
              r6 = void 0;
              if (r0) { block = 16; continue; }
              r2 = null;
              return r2;
            case 16:
              handler = -1;
              r2 = 0;
              r1 = 0;
              r0 = r0.messages;
              r4 = r0;
              r3 = H.begin(r4);
              r0 = "staff";
            case 37:
              handler = -1;
              r7 = r4;
              step = H.next(r3); if (step) { r7 = step.value; } else { r3 = r7 = void 0; };
              r8 = r3;
              if (r8 === r5) { block = 96; continue; }
              handler = 89;
              r6 = r7;
              r7 = r7.author;
              if (!(r7 === r0)) { block = 87; continue; }
              r7 = r6;
              r8 = r7.id;
              r7 = r1;
              if (!(r8 > r7)) { block = 87; continue; }
              r7 = r6;
              r1 = r7.id;
            case 87:
              handler = 89;
              block = 37; continue;
            case 89:
              handler = -1;
              r0 = caught;
              H.close(r3, true);
              throw r0;
            case 96:
              handler = -1;
              r0 = r1;
              r2 = r0 > r2;
              r0 = null;
              if (!r2) { block = 111; continue; }
              r0 = r1;
            case 111:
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

  // F15898 · emptyFeedbackStore
  function make15898(env) {
    return H.capture(function emptyFeedbackStore() {
      const value = {threads: null, read: null};
      const value2 = [];
      value.threads = value2;
      const value3 = {};
      value.read = value3;
      return value;
    }, env);
  }

  // F15899 · parseFeedbackStore
  function make15899(env) {
    return H.capture(function parseFeedbackStore(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r5 = arg1;
              r1 = void 0;
              r2 = void 0;
              r9 = void 0;
              r8 = void 0;
              r7 = void 0;
              if (r5) { block = 29; continue; }
              r3 = r0[4];
              r3 = Reflect.apply(r3, r1, []);
              return r3;
            case 29:
              handler = 383;
              r6 = globalThis;
              r4 = H.globalValue("JSON");
              r3 = r4.parse;
              r2 = Reflect.apply(r3, r4, [r5]);
              handler = -1;
              r3 = r2;
              if (!r3) { block = 373; continue; }
              r3 = r2;
              if (!(typeof r3 === "object")) { block = 373; continue; }
              r4 = [];
              r10 = H.globalValue("Array");
              r5 = r10.isArray;
              r3 = r2.threads;
              r3 = Reflect.apply(r5, r10, [r3]);
              if (!r3) { block = 159; continue; }
              r10 = r2.threads;
              r3 = r10;
              r5 = H.begin(r3);
            case 108:
              handler = -1;
              r10 = r3;
              step = H.next(r5); if (step) { r11 = step.value; } else { r5 = r11 = void 0; };
              r10 = r5;
              if (r10 === r1) { block = 159; continue; }
              handler = 152;
              r10 = r0[5];
              r10 = Reflect.apply(r10, r1, [r11]);
              r9 = r10;
              if (!r10) { block = 150; continue; }
              r11 = r4.push;
              r10 = r9;
              r10 = Reflect.apply(r11, r4, [r10]);
            case 150:
              handler = 152;
              block = 108; continue;
            case 152:
              handler = -1;
              r3 = caught;
              H.close(r5, true);
              throw r3;
            case 159:
              handler = -1;
              r3 = {};
              r5 = r2.read;
              if (!r5) { block = 357; continue; }
              r5 = r2.read;
              if (!(typeof r5 === "object")) { block = 357; continue; }
              r9 = H.globalValue("Object");
              r5 = r9.entries;
              r2 = r2.read;
              r9 = Reflect.apply(r5, r9, [r2]);
              r2 = r9;
              r5 = H.begin(r2);
            case 215:
              handler = -1;
              r9 = r2;
              step = H.next(r5); if (step) { r10 = step.value; } else { r5 = r10 = void 0; };
              r9 = r5;
              if (r9 === r1) { block = 357; continue; }
              handler = 350;
              r12 = r10;
              r9 = H.begin(r12);
              r10 = r12;
              step = H.next(r9); if (step) { r13 = step.value; } else { r9 = r13 = void 0; };
              r10 = r9;
              r10 = r10 === r1;
              r11 = void 0;
              if (r10) { block = 260; continue; }
              r11 = r13;
            case 260:
              handler = 350;
              r8 = r11;
              r11 = void 0;
              if (r10) { block = 293; continue; }
              step = H.next(r9); if (step) { r13 = step.value; } else { r9 = r13 = void 0; };
              r12 = r9;
              r12 = r12 === r1;
              r11 = void 0;
              r10 = r12;
              if (r12) { block = 293; continue; }
              r11 = r13;
              r10 = r12;
            case 293:
              handler = 350;
              r7 = r11;
              if (r10) { block = 302; continue; }
              H.close(r9, false);
            case 302:
              handler = 350;
              r9 = r7;
              if (!(typeof r9 === "number")) { block = 345; continue; }
              r11 = H.globalValue("Number");
              r10 = r11.isFinite;
              r9 = r7;
              r9 = Reflect.apply(r10, r11, [r9]);
              if (!r9) { block = 345; continue; }
              r10 = r8;
              r9 = r7;
              r3[r10] = r9;
            case 345:
              handler = 350;
              block = 215; continue;
            case 350:
              handler = -1;
              r2 = caught;
              H.close(r5, true);
              throw r2;
            case 357:
              handler = -1;
              r2 = {threads: null, read: null};
              r2.threads = r4;
              r2.read = r3;
              return r2;
            case 373:
              handler = -1;
              r2 = r0[4];
              r2 = Reflect.apply(r2, r1, []);
              return r2;
            case 383:
              handler = -1;
              r2 = caught;
              r0 = r0[4];
              r0 = Reflect.apply(r0, r1, []);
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

  // F15900 · parseThread
  function make15900(env) {
    return H.capture(function parseThread(arg1) {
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
              r2 = arg1;
              r1 = void 0;
              r11 = void 0;
              r10 = void 0;
              if (!r2) { block = 529; continue; }
              if (!(typeof r2 === "object")) { block = 529; continue; }
              r0 = r2.thread_key;
              if (!(typeof r0 === "string")) { block = 525; continue; }
              r0 = r2.thread_key;
              r0 = r0.length;
              r4 = 0;
              if (r0 === r4) { block = 525; continue; }
              r3 = [];
              r9 = globalThis;
              r6 = H.globalValue("Array");
              r5 = r6.isArray;
              r0 = r2.messages;
              r0 = Reflect.apply(r5, r6, [r0]);
              if (!r0) { block = 373; continue; }
              r0 = r2.messages;
              r8 = r0;
              r5 = H.begin(r8);
              r7 = "";
              r6 = "staff";
              r0 = "user";
            case 118:
              handler = -1;
              r13 = r8;
              step = H.next(r5); if (step) { r13 = step.value; } else { r5 = r13 = void 0; };
              r14 = r5;
              if (r14 === r1) { block = 373; continue; }
              handler = 366;
              r11 = r13;
              if (!r13) { block = 361; continue; }
              r13 = r11;
              if (!(typeof r13 === "object")) { block = 361; continue; }
              r13 = r11;
              r10 = r13;
              r13 = r13.id;
              if (!(typeof r13 === "number")) { block = 356; continue; }
              r14 = r3.push;
              r13 = {id: null, author: null, content: null, created_at: null, attachments: null};
              r15 = r10;
              r16 = r15.id;
              r13.id = r16;
              r16 = r15.author;
              r15 = r0;
              if (!(r16 === r6)) { block = 217; continue; }
              r15 = r6;
            case 217:
              handler = 366;
              r13.author = r15;
              r15 = r10;
              r16 = r15.content;
              r15 = r7;
              if (!(typeof r16 === "string")) { block = 248; continue; }
              r16 = r10;
              r15 = r16.content;
            case 248:
              handler = 366;
              r13.content = r15;
              r15 = r10;
              r16 = r15.created_at;
              r15 = r7;
              if (!(typeof r16 === "string")) { block = 281; continue; }
              r16 = r10;
              r15 = r16.created_at;
            case 281:
              handler = 366;
              r13.created_at = r15;
              r17 = H.globalValue("Array");
              r16 = r17.isArray;
              r15 = r10;
              r15 = r15.attachments;
              r15 = Reflect.apply(r16, r17, [r15]);
              if (r15) { block = 319; continue; }
              r15 = [];
              block = 342; continue;
            case 319:
              handler = 366;
              r16 = r10;
              r18 = r16.attachments;
              r17 = r18.filter;
              r16 = r12[6];
              r15 = Reflect.apply(r17, r18, [r16]);
            case 342:
              handler = 366;
              r13.attachments = r15;
              r13 = Reflect.apply(r14, r3, [r13]);
              block = 118; continue;
            case 356:
              handler = 366;
              block = 118; continue;
            case 361:
              handler = 366;
              block = 118; continue;
            case 366:
              handler = -1;
              r0 = caught;
              H.close(r5, true);
              throw r0;
            case 373:
              handler = -1;
              r0 = r2.id;
              r4 = 0;
              if (!(typeof r0 === "number")) { block = 393; continue; }
              r4 = r2.id;
            case 393:
              handler = -1;
              r0 = {id: null, thread_key: null, status: null, messages: null, created_at: null, last_user_at: null, last_staff_at: null};
              r0.id = r4;
              r4 = r2.thread_key;
              r0.thread_key = r4;
              r6 = r2.status;
              r4 = "open";
              r5 = "closed";
              if (!(r6 === r5)) { block = 437; continue; }
              r4 = r5;
            case 437:
              handler = -1;
              r0.status = r4;
              r0.messages = r3;
              r3 = r2.created_at;
              r1 = void 0;
              if (!(typeof r3 === "string")) { block = 467; continue; }
              r1 = r2.created_at;
            case 467:
              handler = -1;
              r0.created_at = r1;
              r4 = r2.last_user_at;
              r3 = null;
              if (!(typeof r4 === "string")) { block = 493; continue; }
              r3 = r2.last_user_at;
            case 493:
              handler = -1;
              r0.last_user_at = r3;
              r3 = r2.last_staff_at;
              r1 = null;
              if (!(typeof r3 === "string")) { block = 519; continue; }
              r1 = r2.last_staff_at;
            case 519:
              handler = -1;
              r0.last_staff_at = r1;
              return r0;
            case 525:
              handler = -1;
              r0 = null;
              return r0;
            case 529:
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

  // F15901 · isAttachmentView
  function make15901(env) {
    return H.capture(function isAttachmentView(arg1) {
      var r0, r1, r2, r3;
      r2 = arg1;
      if (r2) {
        if (!(!(typeof r2 === "object"))) {
          r3 = r2.url;
          r0 = typeof r3 === "string";
          if (!(!(typeof r3 === "string"))) {
            r2 = r2.file_name;
            r0 = typeof r2 === "string";
          }
          return r0;
        }
      }
      r0 = false;
      return r0;
    }, env);
  }

  // F15902 · feedbackThreadFromServer
  function make15902(env) {
    return H.capture(function feedbackThreadFromServer(arg1) {
      const value = env[5];
      return value(arg1);
    }, env);
  }

  // F15903 · feedbackMaxMessageId
  function make15903(env) {
    return H.capture(function feedbackMaxMessageId(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = void 0;
              r4 = void 0;
              r0 = 0;
              r1 = arg1;
              r5 = r1.messages;
              r1 = r5;
              r2 = H.begin(r1);
            case 20:
              handler = -1;
              r5 = r1;
              step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
              r6 = r2;
              if (r6 === r3) { block = 66; continue; }
              handler = 59;
              r4 = r5;
              r6 = r5.id;
              r5 = r0;
              if (!(r6 > r5)) { block = 57; continue; }
              r5 = r4;
              r0 = r5.id;
            case 57:
              handler = 59;
              block = 20; continue;
            case 59:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 66:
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

  // F15904 · feedbackMaxStaffId
  function make15904(env) {
    return H.capture(function feedbackMaxStaffId(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = void 0;
              r5 = void 0;
              r0 = 0;
              r1 = arg1;
              r1 = r1.threads;
              r3 = r1;
              r2 = H.begin(r3);
              r1 = "staff";
            case 27:
              handler = -1;
              r6 = r3;
              step = H.next(r2); if (step) { r6 = step.value; } else { r2 = r6 = void 0; };
              r7 = r2;
              if (r7 === r4) { block = 120; continue; }
              handler = 113;
              r8 = r6.messages;
              r6 = r8;
              r7 = H.begin(r6);
            case 52:
              handler = 113;
              r8 = r6;
              step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
              r9 = r7;
              if (r9 === r4) { block = 111; continue; }
              handler = 104;
              r5 = r8;
              r8 = r8.author;
              if (!(r8 === r1)) { block = 102; continue; }
              r8 = r5;
              r9 = r8.id;
              r8 = r0;
              if (!(r9 > r8)) { block = 102; continue; }
              r8 = r5;
              r0 = r8.id;
            case 102:
              handler = 104;
              block = 52; continue;
            case 104:
              handler = 113;
              r6 = caught;
              H.close(r7, true);
              throw r6;
            case 111:
              handler = 113;
              block = 27; continue;
            case 113:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 120:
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

  // F15905 · feedbackNewStaffCount
  function make15905(env) {
    return H.capture(function feedbackNewStaffCount(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = H.scope(env);
              r1 = arg1;
              r0[0] = r1;
              r1 = 0;
              r0[1] = r1;
              r4 = make26256(r0);
              r1 = arg2;
              r1 = r1.threads;
              r3 = r1;
              r2 = H.begin(r3);
              r1 = void 0;
            case 38:
              handler = -1;
              r5 = r3;
              step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
              r6 = r2;
              if (r6 === r1) { block = 71; continue; }
              handler = 64;
              r5 = Reflect.apply(r4, r1, [r5]);
              if (r5) { block = 62; continue; }
              block = 38; continue;
            case 62:
              handler = 64;
              block = 38; continue;
            case 64:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 71:
              handler = -1;
              r0 = r0[1];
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

  // F15906 · feedbackThreadUnreadCount
  function make15906(env) {
    return H.capture(function feedbackThreadUnreadCount(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = arg2;
              r5 = void 0;
              r7 = void 0;
              r6 = void 0;
              r0 = arg1;
              r2 = r0.read;
              r0 = r1.thread_key;
              r2 = r2[r0];
              r0 = null;
              if (!(r2 == r0)) { block = 36; continue; }
              r2 = 0;
            case 36:
              handler = -1;
              r0 = H.scope(env);
              r7 = r2;
              r0[0] = r2;
              r2 = r1.messages;
              r4 = r2;
              r3 = H.begin(r4);
              r2 = "user";
            case 61:
              handler = -1;
              r8 = r4;
              step = H.next(r3); if (step) { r8 = step.value; } else { r3 = r8 = void 0; };
              r9 = r3;
              if (r9 === r5) { block = 127; continue; }
              handler = 120;
              r6 = r8;
              r8 = r8.author;
              if (!(r8 === r2)) { block = 118; continue; }
              r8 = r6;
              r9 = r8.id;
              r8 = r7;
              if (!(r9 > r8)) { block = 118; continue; }
              r8 = r6;
              r8 = r8.id;
              r7 = r8;
              r0[0] = r8;
            case 118:
              handler = 120;
              block = 61; continue;
            case 120:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 127:
              handler = -1;
              r3 = r1.messages;
              r2 = r3.reduce;
              r1 = 0;
              r0 = make26257(r0);
              r0 = Reflect.apply(r2, r3, [r0, r1]);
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

  // F15907 · feedbackThreadUnread
  function make15907(env) {
    return H.capture(function feedbackThreadUnread(arg1, arg2) {
      const value = env[8];
      const value2 = value(arg1, arg2);
      return value2 > 0;
    }, env);
  }

  // F15908 · feedbackThreadExcerpt
  function make15908(env) {
    return H.capture(function feedbackThreadExcerpt(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = void 0;
              r6 = void 0;
              r5 = void 0;
              r0 = arg1;
              r0 = r0.messages;
              r3 = r0;
              r1 = H.begin(r3);
              r2 = " ";
              r0 = "user";
            case 28:
              handler = -1;
              r7 = r3;
              step = H.next(r1); if (step) { r7 = step.value; } else { r1 = r7 = void 0; };
              r8 = r1;
              if (r8 === r4) { block = 125; continue; }
              handler = 118;
              r6 = r7;
              r7 = r7.author;
              if (!(r7 === r0)) { block = 116; continue; }
              r7 = r6;
              r9 = r7.content;
              r8 = r9.replace;
              r7 = new RegExp("\\s+", "g");
              r8 = Reflect.apply(r8, r9, [r7, r2]);
              r7 = r8.trim;
              r7 = Reflect.apply(r7, r8, []);
              r5 = r7;
              if (r7) { block = 105; continue; }
              block = 28; continue;
            case 105:
              handler = 118;
              r7 = r5;
              handler = -1;
              r8 = r1;
              H.close(r8, false);
              return r7;
            case 116:
              handler = 118;
              block = 28; continue;
            case 118:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 125:
              handler = -1;
              r0 = "";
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

  // F15909 · feedbackThreadLastAt
  function make15909(env) {
    return H.capture(function feedbackThreadLastAt(arg1) {
      var r0, r1, r2, r3, r4;
      r3 = arg1;
      r2 = r3.messages;
      r4 = r3.messages;
      r4 = r4.length;
      r0 = 1;
      r0 = r4 - r0;
      r4 = r2[r0];
      r1 = null;
      r1 = r4 == r1;
      r2 = void 0;
      if (!(r1)) {
        r2 = r4.created_at;
      }
      if (!(r2)) {
        r2 = r3.created_at;
      }
      if (!(r2)) {
        r2 = "";
      }
      return r2;
    }, env);
  }

  // F15910 · feedbackThreadsRecentFirst
  function make15910(env) {
    return H.capture(function feedbackThreadsRecentFirst(arg1) {
      const value = [];
      H.append(value, arg1, 0);
      const get_sort = value.sort;
      const value2 = make26258(void 0);
      return Reflect.apply(get_sort, value, [value2]);
    }, env);
  }

  // F15911 · feedbackUnreadCount
  function make15911(env) {
    return H.capture(function feedbackUnreadCount(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const get_threads = arg1.threads;
      const get_filter = get_threads.filter;
      const value = make26259(scope);
      const value2 = Reflect.apply(get_filter, get_threads, [value]);
      return value2.length;
    }, env);
  }

  // F15912 · feedbackMarkRead
  function make15912(env) {
    return H.capture(function feedbackMarkRead(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = arg1;
      r5 = arg2;
      r3 = env;
      r3 = r3[7];
      r1 = void 0;
      r6 = Reflect.apply(r3, r1, [r5]);
      r4 = r2.read;
      r3 = r5.thread_key;
      r3 = r4[r3];
      r1 = null;
      if (!(!(r3 == r1))) {
        r3 = 0;
      }
      if (!(r6 <= r3)) {
        r3 = {};
        r9 = r3;
        r8 = r2;
        r4 = H.spread(r9, r8);
        r4 = {};
        r8 = r2.read;
        r9 = r4;
        r7 = H.spread(r9, r8);
        r5 = r5.thread_key;
        H.own(r4, r5, r6, true);
        H.own(r3, "read", r4);
        return r3;
      }
      return r2;
    }, env);
  }

  // F15913 · feedbackMergeThread
  function make15913(env) {
    return H.capture(function feedbackMergeThread(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      r3 = H.scope(null);
      r5 = arg1;
      r6 = arg2;
      r3[0] = r6;
      r8 = r5.threads;
      r7 = r8.findIndex;
      r4 = make26260(r3);
      r4 = Reflect.apply(r7, r8, [r4]);
      r3[1] = r4;
      r7 = r5.threads;
      r10 = r7[r4];
      r7 = r6;
      if (r10) {
        r9 = env;
        r8 = {};
        r17 = r8;
        r16 = r6;
        r11 = H.spread(r17, r16);
        r11 = globalThis;
        r13 = H.globalValue("Map");
        r16 = r10.messages;
        r14 = [];
        r17 = r14;
        r15 = 0;
        r15 = H.append(r17, r16, r15);
        r16 = r6.messages;
        r17 = r14;
        r1 = H.append(r17, r16, r15);
        r12 = r14.map;
        r2 = void 0;
        r11 = make26261(r2);
        r17 = Reflect.apply(r12, r14, [r11]);
        r12 = void 0;
        r18 = r12;
        r11 = Reflect.construct(r13, [r17]);
        r12 = H.isObject(r11) ? r11 : r12;
        r11 = r12.values;
        r16 = Reflect.apply(r11, r12, []);
        r13 = [];
        r17 = r13;
        r15 = 0;
        r0 = H.append(r17, r16, r15);
        r12 = r13.sort;
        r11 = make26262(r2);
        r11 = Reflect.apply(r12, r13, [r11]);
        H.own(r8, "messages", r11);
        r9 = r9[7];
        r11 = Reflect.apply(r9, r2, [r10]);
        r9 = Reflect.apply(r9, r2, [r6]);
        if (!(r11 > r9)) {
          r9 = r6.status;
        } else {
          r9 = r10.status;
        }
        H.own(r8, "status", r9);
        r7 = r8;
      }
      r3[2] = r7;
      r0 = 0;
      if (!(r4 >= r0)) {
        r4 = [];
        r4[0] = r6;
        r16 = r5.threads;
        r15 = 1;
        r17 = r4;
        r0 = H.append(r17, r16, r15);
      } else {
        r7 = r5.threads;
        r6 = r7.map;
        r3 = make26263(r3);
        r4 = Reflect.apply(r6, r7, [r3]);
      }
      r3 = {};
      r17 = r3;
      r16 = r5;
      r5 = H.spread(r17, r16);
      H.own(r3, "threads", r4);
      return r3;
    }, env);
  }

  // F15914 · feedbackCheckDue
  function make15914(env) {
    return H.capture(function feedbackCheckDue(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r1 = null;
      if (!(r4 === r1)) {
        r2 = globalThis;
        r3 = H.globalValue("Number");
        r2 = r3.isFinite;
        r2 = Reflect.apply(r2, r3, [r4]);
        if (r2) {
          r0 = 0;
          if (!(r4 <= r0)) {
            r2 = arg2;
            if (!(r2 < r4)) {
              r3 = env;
              r2 = r2 - r4;
              r1 = r3[0];
              r1 = r2 >= r1;
              return r1;
            }
            r1 = true;
            return r1;
          }
        }
      }
      r1 = true;
      return r1;
    }, env);
  }

  // F15915 · feedbackAttachmentIsImage
  function make15915(env) {
    return H.capture(function feedbackAttachmentIsImage(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = arg1;
      r4 = r2.mime;
      r1 = null;
      if (!(!(r4 == r1))) {
        r4 = "";
      }
      r3 = r4.toLowerCase;
      r5 = Reflect.apply(r3, r4, []);
      r4 = r5.startsWith;
      r3 = "image/";
      r3 = Reflect.apply(r4, r5, [r3]);
      if (!(r3)) {
        r3 = r2.file_name;
        r2 = r3.toLowerCase;
        r5 = Reflect.apply(r2, r3, []);
        r2 = r5.includes;
        r6 = ".";
        r2 = Reflect.apply(r2, r5, [r6]);
        r4 = "";
        if (r2) {
          r3 = r5.slice;
          r2 = r5.lastIndexOf;
          r2 = Reflect.apply(r2, r5, [r6]);
          r0 = 1;
          r2 = r2 + r0;
          r4 = Reflect.apply(r3, r5, [r2]);
        }
        r3 = ["png", "jpg", "jpeg", "webp", "gif", "heic", "heif", "bmp"];
        r2 = r3.includes;
        r2 = Reflect.apply(r2, r3, [r4]);
        return r2;
      }
      r1 = true;
      return r1;
    }, env);
  }

  // F15916 · feedbackSameOrigin
  function make15916(env) {
    return H.capture(function feedbackSameOrigin(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = 71;
              r5 = arg1;
              r3 = arg2;
              r0 = globalThis;
              r1 = H.globalValue("URL");
              r2 = void 0;
              r6 = r2;
              r1 = Reflect.construct(r1, [r5]);
              r1 = H.isObject(r1) ? r1 : r2;
              r1 = r1.origin;
              r0 = H.globalValue("URL");
              r2 = void 0;
              r6 = r2;
              r5 = r3;
              r0 = Reflect.construct(r0, [r5]);
              r0 = H.isObject(r0) ? r0 : r2;
              r0 = r0.origin;
              handler = -1;
              r0 = r1 === r0;
              return r0;
            case 71:
              handler = -1;
              r0 = caught;
              r0 = false;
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

  // F15917 · feedbackAbsoluteUrl
  function make15917(env) {
    return H.capture(function feedbackAbsoluteUrl(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = arg1;
      r2 = arg2;
      r4 = new RegExp("^https?:\\/\\/", "i");
      r1 = r4.test;
      r1 = Reflect.apply(r1, r4, [r2]);
      if (!(r1)) {
        r4 = new RegExp("^[a-z][a-z0-9+.-]*:", "i");
        r1 = r4.test;
        r4 = Reflect.apply(r1, r4, [r2]);
        r1 = "";
        if (!(r4)) {
          r5 = r3.replace;
          r4 = new RegExp("\\/+$", "");
          r6 = Reflect.apply(r5, r3, [r4, r1]);
          r4 = r2.startsWith;
          r7 = "/";
          r4 = Reflect.apply(r4, r2, [r7]);
          r5 = r2;
          if (!(r4)) {
            r4 = globalThis;
            r4 = H.globalValue("HermesInternal");
            r4 = r4.concat;
            r5 = Reflect.apply(r4, r7, [r2]);
          }
          r4 = globalThis;
          r4 = H.globalValue("HermesInternal");
          r4 = r4.concat;
          r4 = Reflect.apply(r4, r1, [r6, r5]);
          return r4;
        }
        return r1;
      }
      r1 = env;
      r1 = r1[9];
      r0 = void 0;
      r0 = Reflect.apply(r1, r0, [r2, r3]);
      r1 = "";
      if (r0) {
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F15918 · restrictRemoteImages
  function make15918(env) {
    return H.capture(function restrictRemoteImages(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = H.scope(env);
      r0 = arg1;
      r2 = arg2;
      r1[0] = r2;
      if (!(!(typeof r0 === "string"))) {
        if (r0) {
          r2 = env;
          r3 = r0.replace;
          r2 = r2[10];
          r1 = make26264(r1);
          r1 = Reflect.apply(r3, r0, [r2, r1]);
          return r1;
        }
      }
      return r0;
    }, env);
  }

  // F15919 · feedbackContext
  function make15919(env) {
    return H.capture(function feedbackContext(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = arg1;
            r4 = void 0;
            if (!(typeof r8 === "string")) { block = 66; continue; }
            r7 = r8.replace;
            r6 = "";
            r5 = new RegExp("[^A-Za-z0-9._:+@-]", "g");
            r6 = Reflect.apply(r7, r8, [r5, r6]);
            r5 = r6.slice;
            r0 = 64;
            r1 = 0;
            r5 = Reflect.apply(r5, r6, [r1, r0]);
            if (r5) { block = 63; continue; }
            r5 = void 0;
          case 63:
            r4 = r5;
          case 66:
            r3 = null;
            if (!(r4 == r3)) { block = 76; continue; }
            r4 = "";
          case 76:
            r9 = arg2;
            r6 = {runtime_version: null, language: null};
            r6.runtime_version = r4;
            r5 = void 0;
            if (!(typeof r9 === "string")) { block = 152; continue; }
            r8 = r9.replace;
            r7 = "";
            r4 = new RegExp("[^A-Za-z0-9._:+@-]", "g");
            r7 = Reflect.apply(r8, r9, [r4, r7]);
            r4 = r7.slice;
            r0 = 64;
            r1 = 0;
            r4 = Reflect.apply(r4, r7, [r1, r0]);
            if (r4) { block = 149; continue; }
            r4 = void 0;
          case 149:
            r5 = r4;
          case 152:
            if (!(r5 == r3)) { block = 160; continue; }
            r5 = "";
          case 160:
            r4 = arg3;
            r6.language = r5;
            if (!r4) { block = 447; continue; }
            r5 = r4.submitKind;
            r7 = "user";
            if (r5 === r7) { block = 203; continue; }
            r7 = "scene";
            if (r5 === r7) { block = 203; continue; }
            r7 = "action";
            if (!(r5 === r7)) { block = 211; continue; }
          case 203:
            r6.submit_kind = r5;
          case 211:
            r10 = r4.scene;
            r5 = void 0;
            if (!(typeof r10 === "string")) { block = 280; continue; }
            r9 = r10.replace;
            r8 = "";
            r7 = new RegExp("[^A-Za-z0-9._:+@-]", "g");
            r8 = Reflect.apply(r9, r10, [r7, r8]);
            r7 = r8.slice;
            r0 = 64;
            r1 = 0;
            r7 = Reflect.apply(r7, r8, [r1, r0]);
            if (r7) { block = 277; continue; }
            r7 = void 0;
          case 277:
            r5 = r7;
          case 280:
            if (!r5) { block = 289; continue; }
            r6.scene = r5;
          case 289:
            r10 = r4.appVersion;
            r5 = void 0;
            if (!(typeof r10 === "string")) { block = 358; continue; }
            r9 = r10.replace;
            r8 = "";
            r7 = new RegExp("[^A-Za-z0-9._:+@-]", "g");
            r8 = Reflect.apply(r9, r10, [r7, r8]);
            r7 = r8.slice;
            r0 = 64;
            r1 = 0;
            r7 = Reflect.apply(r7, r8, [r1, r0]);
            if (r7) { block = 355; continue; }
            r7 = void 0;
          case 355:
            r5 = r7;
          case 358:
            if (!r5) { block = 369; continue; }
            r6.app_version = r5;
          case 369:
            r9 = r4.buildNumber;
            r4 = void 0;
            if (!(typeof r9 === "string")) { block = 438; continue; }
            r8 = r9.replace;
            r7 = "";
            r5 = new RegExp("[^A-Za-z0-9._:+@-]", "g");
            r7 = Reflect.apply(r8, r9, [r5, r7]);
            r5 = r7.slice;
            r0 = 64;
            r1 = 0;
            r5 = Reflect.apply(r5, r7, [r1, r0]);
            if (r5) { block = 435; continue; }
            r5 = void 0;
          case 435:
            r4 = r5;
          case 438:
            if (!r4) { block = 447; continue; }
            r6.build_number = r4;
          case 447:
            r4 = globalThis;
            r5 = H.globalValue("JSON");
            r4 = r5.stringify;
            r4 = Reflect.apply(r4, r5, [r6]);
            return r4;
        }
      }
    }, env);
  }

  // F15920 · feedbackAttachmentBudget
  function make15920(env) {
    return H.capture(function feedbackAttachmentBudget(arg1, arg2) {
      var r0, r1, r2, r3, r4;
      r3 = arg2;
      r1 = arguments[2];
      r0 = void 0;
      if (!(!(r1 === r0))) {
        r1 = r3;
      }
      r2 = env;
      r4 = arg1;
      r0 = r2[1];
      if (!(r4 > r0)) {
        r0 = r2[2];
        if (!(r3 > r0)) {
          r0 = r2[3];
          if (!(r1 > r0)) {
            r1 = "ok";
            return r1;
          }
          r1 = "total";
          return r1;
        }
        r1 = "size";
        return r1;
      }
      r1 = "count";
      return r1;
    }, env);
  }

  // F26252
  function make26252(env) {
    return H.capture(function fn26252(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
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
      r6 = void 0;
      if (!(r0)) {
        step = H.next(r3); if (step) { r4 = step.value; } else { r3 = r4 = void 0; };
        r5 = r3;
        r2 = r5 === r1;
        r6 = void 0;
        r0 = r2;
        if (!(r2)) {
          r6 = r4;
          r0 = r2;
        }
      }
      if (!(r0)) {
        H.close(r3, false);
      }
      r3 = globalThis;
      r3 = H.globalValue("HermesInternal");
      r5 = r3.concat;
      r4 = ": ";
      r3 = "";
      r3 = Reflect.apply(r5, r3, [r7, r4, r6]);
      return r3;
    }, env);
  }

  // F26253
  function make26253(env) {
    return H.capture(function fn26253(arg1) {
      const get_name = arg1.name;
      const value = env[0];
      const get_name2 = value.name;
      return get_name === get_name2;
    }, env);
  }

  // F26254 · _loop
  function make26254(env) {
    return H.capture(function _loop(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = H.scope(null);
      r3 = arg1;
      r2[0] = r3;
      r3 = env;
      r4 = r3[0];
      r3 = r4.findIndex;
      r2 = make33647(r2);
      r3 = Reflect.apply(r3, r4, [r2]);
      r0 = 0;
      if (!(!(r3 >= r0))) {
        r2 = r4.splice;
        r0 = 1;
        r2 = Reflect.apply(r2, r4, [r3, r0]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F26255
  function make26255(env) {
    return H.capture(function fn26255(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            if (!r4) { block = 177; continue; }
            r1 = r4.uri;
            if (!(typeof r1 === "string")) { block = 177; continue; }
            r1 = r4.name;
            if (!(typeof r1 === "string")) { block = 177; continue; }
            r1 = r4.type;
            if (!(typeof r1 === "string")) { block = 177; continue; }
            r2 = {uri: null, name: null, type: null};
            r1 = r4.uri;
            r2.uri = r1;
            r1 = r4.name;
            r2.name = r1;
            r1 = r4.type;
            r2.type = r1;
            r1 = r4.size;
            if (!(typeof r1 === "number")) { block = 135; continue; }
            r1 = globalThis;
            r5 = H.globalValue("Number");
            r3 = r5.isFinite;
            r1 = r4.size;
            r1 = Reflect.apply(r3, r5, [r1]);
            if (!r1) { block = 135; continue; }
            r1 = r4.size;
            r0 = 0;
            if (r1 >= r0) { block = 139; continue; }
          case 135:
            r1 = {};
            block = 157; continue;
          case 139:
            r3 = {size: null};
            r4 = r4.size;
            r3.size = r4;
            r1 = r3;
          case 157:
            r7 = r2;
            r6 = r1;
            r1 = H.spread(r7, r6);
            r1 = [];
            r1[0] = r2;
            return r1;
          case 177:
            r1 = [];
            return r1;
        }
      }
    }, env);
  }

  // F26256 · _loop2
  function make26256(env) {
    return H.capture(function _loop2(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r7 = env;
              r2 = H.scope(null);
              r1 = arg1;
              r2[0] = r1;
              r0 = void 0;
              r6 = void 0;
              r3 = r7[0];
              r4 = r3.threads;
              r3 = r4.find;
              r2 = make33648(r2);
              r3 = Reflect.apply(r3, r4, [r2]);
              if (r3) { block = 53; continue; }
              r2 = 1;
              return r2;
            case 53:
              handler = -1;
              r2 = env.p;
              r2 = r2[7];
              r5 = Reflect.apply(r2, r0, [r3]);
              r1 = r1.messages;
              r4 = r1;
              r2 = H.begin(r4);
              r3 = 1;
              r1 = "staff";
            case 85:
              handler = -1;
              r8 = r4;
              step = H.next(r2); if (step) { r8 = step.value; } else { r2 = r8 = void 0; };
              r9 = r2;
              if (r9 === r0) { block = 145; continue; }
              handler = 138;
              r6 = r8;
              r8 = r8.author;
              if (!(r8 === r1)) { block = 136; continue; }
              r8 = r6;
              r8 = r8.id;
              if (!(r8 > r5)) { block = 136; continue; }
              r8 = r7[1];
              r8 = r8 + r3;
              r7[1] = r8;
            case 136:
              handler = 138;
              block = 85; continue;
            case 138:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 145:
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

  // F26257
  function make26257(env) {
    return H.capture(function fn26257(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5;
      r2 = arg1;
      r4 = arg2;
      r5 = r4.author;
      r3 = "staff";
      r1 = r2;
      if (!(!(r5 === r3))) {
        r3 = env;
        r4 = r4.id;
        r3 = r3[0];
        r1 = r2;
        if (!(!(r4 > r3))) {
          r0 = 1;
          r1 = r2 + r0;
        }
      }
      return r1;
    }, env);
  }

  // F26258
  function make26258(env) {
    return H.capture(function fn26258(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r8 = arg2;
      r7 = globalThis;
      r6 = H.globalValue("Date");
      r5 = r6.parse;
      r4 = r8.messages;
      r9 = r8.messages;
      r9 = r9.length;
      r0 = 1;
      r1 = r9 - r0;
      r10 = r4[r1];
      r2 = null;
      r3 = r10 == r2;
      r4 = void 0;
      if (!(r3)) {
        r4 = r10.created_at;
      }
      if (!(r4)) {
        r4 = r8.created_at;
      }
      if (!(r4)) {
        r4 = "";
      }
      r6 = Reflect.apply(r5, r6, [r4]);
      r5 = H.globalValue("Number");
      r4 = r5.isNaN;
      r8 = Reflect.apply(r4, r5, [r6]);
      r4 = 0;
      if (!(r8)) {
        r4 = r6;
      }
      r10 = arg1;
      r8 = H.globalValue("Date");
      r6 = r8.parse;
      r11 = r10.messages;
      r12 = r10.messages;
      r12 = r12.length;
      r0 = r12 - r0;
      r11 = r11[r0];
      r2 = r11 == r2;
      r9 = void 0;
      if (!(r2)) {
        r9 = r11.created_at;
      }
      if (!(r9)) {
        r9 = r10.created_at;
      }
      if (!(r9)) {
        r9 = "";
      }
      r6 = Reflect.apply(r6, r8, [r9]);
      r8 = H.globalValue("Number");
      r7 = r8.isNaN;
      r7 = Reflect.apply(r7, r8, [r6]);
      r5 = 0;
      if (!(r7)) {
        r5 = r6;
      }
      r4 = r4 - r5;
      return r4;
    }, env);
  }

  // F26259
  function make26259(env) {
    return H.capture(function fn26259(arg1) {
      const value = env[0];
      const get_p = env.p;
      const value2 = get_p[8];
      const value3 = value2(value, arg1);
      return value3 > 0;
    }, env);
  }

  // F26260
  function make26260(env) {
    return H.capture(function fn26260(arg1) {
      const get_thread_key = arg1.thread_key;
      const value = env[0];
      const get_thread_key2 = value.thread_key;
      return get_thread_key === get_thread_key2;
    }, env);
  }

  // F26261
  function make26261(env) {
    return H.capture(function fn26261(arg1) {
      const get_id = arg1.id;
      const value = [];
      value[0] = get_id;
      value[1] = arg1;
      return value;
    }, env);
  }

  // F26262
  function make26262(env) {
    return H.capture(function fn26262(arg1, arg2) {
      const get_id = arg1.id;
      const get_id2 = arg2.id;
      return get_id - get_id2;
    }, env);
  }

  // F26263
  function make26263(env) {
    return H.capture(function fn26263(arg1, arg2) {
      var r0, r1, r2, r3;
      r1 = env;
      r0 = arg1;
      r3 = r1[1];
      r2 = arg2;
      if (!(!(r2 === r3))) {
        r0 = r1[2];
      }
      return r0;
    }, env);
  }

  // F26264
  function make26264(env) {
    return H.capture(function fn26264(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r1 = arg1;
      r7 = arg3;
      r3 = new RegExp("^https?:\\/\\/", "i");
      r2 = r3.test;
      r2 = Reflect.apply(r2, r3, [r7]);
      if (!(r2)) {
        return r1;
      }
      r2 = env;
      r3 = env.p;
      r3 = r3[9];
      r2 = r2[0];
      r0 = void 0;
      r0 = Reflect.apply(r3, r0, [r7, r2]);
      if (!(r0)) {
        r3 = arg2;
        r2 = r3.trim;
        r6 = Reflect.apply(r2, r3, []);
        if (!(r6)) {
          r6 = r7;
        }
        r2 = globalThis;
        r2 = H.globalValue("HermesInternal");
        r5 = r2.concat;
        r8 = ")";
        r10 = "](";
        r12 = "[";
        r11 = r6;
        r9 = r7;
        r2 = Reflect.apply(r5, r12, [r11, r10, r9, r8]);
        return r2;
      }
      return r1;
    }, env);
  }

  // F33647
  function make33647(env) {
    return H.capture(function fn33647(arg1) {
      var r0, r1, r2, r3, r4, r5, r6;
      r4 = arg1;
      r3 = env;
      r3 = r3[0];
      r1 = r4 === r3;
      if (!(r1)) {
        r6 = r4.uri;
        r5 = r3.uri;
        r0 = r6 === r5;
        if (r0) {
          r6 = r4.name;
          r5 = r3.name;
          r0 = r6 === r5;
        }
        if (r0) {
          r6 = r4.type;
          r5 = r3.type;
          r0 = r6 === r5;
        }
        if (r0) {
          r4 = r4.size;
          r3 = r3.size;
          r0 = r4 === r3;
        }
        r1 = r0;
      }
      return r1;
    }, env);
  }

  // F33648
  function make33648(env) {
    return H.capture(function fn33648(arg1) {
      const get_thread_key = arg1.thread_key;
      const value = env[0];
      const get_thread_key2 = value.thread_key;
      return get_thread_key === get_thread_key2;
    }, env);
  }

  return make2256(void 0);
};
