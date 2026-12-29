// Metro 2553 · optimisticQuestionReplyRow
module.exports = function(H) {
  // F2554
  function make2554(env) {
    return H.capture(function module2553(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.optimisticQuestionReplyRow = make17391(void 0);
      exports.pendingUserRow = make17390(scope);
      exports.stagedImageRefs = make17392(scope);
      return void 0;
    }, env);
  }

  // F17390 · pendingUserRow
  function make17390(env) {
    return H.capture(function pendingUserRow(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = env;
      r2 = arg1;
      r4 = r2.voice;
      r0 = null;
      if (!(!(r4 == r0))) {
        r5 = r3[0];
        r1 = r3[1];
        r1 = r1[0];
        r0 = void 0;
        r1 = Reflect.apply(r5, r0, [r1]);
        r1 = r1.takeCarriedVoice;
        r4 = Reflect.apply(r1, r0, []);
      }
      r1 = {id: null, role: "user", pending: true, queued: null, pendingOrder: null, clientMessageId: null, text: null, images: null, seq: null, time: null};
      r7 = r2.clientMessageId;
      r5 = globalThis;
      r5 = H.globalValue("HermesInternal");
      r6 = r5.concat;
      r5 = "pending-";
      r5 = Reflect.apply(r6, r5, [r7]);
      r1.id = r5;
      r5 = r2.queued;
      r1.queued = r5;
      r5 = r2.order;
      r1.pendingOrder = r5;
      r5 = r2.clientMessageId;
      r1.clientMessageId = r5;
      r5 = r2.text;
      r1.text = r5;
      r6 = r2.attachments;
      r5 = r6.map;
      r7 = r3[0];
      r3 = r3[1];
      r3 = r3[1];
      r0 = void 0;
      r3 = Reflect.apply(r7, r0, [r3]);
      r3 = r3.draftImageRef;
      r3 = Reflect.apply(r5, r6, [r3]);
      r1.images = r3;
      r3 = r2.seq;
      r1.seq = r3;
      r2 = r2.time;
      r1.time = r2;
      if (!(r4)) {
        r2 = {};
      } else {
        r3 = {voice: null};
        r3.voice = r4;
        r2 = r3;
      }
      r9 = r1;
      r8 = r2;
      r2 = H.spread(r9, r8);
      return r1;
    }, env);
  }

  // F17391 · optimisticQuestionReplyRow
  function make17391(env) {
    return H.capture(function optimisticQuestionReplyRow(arg1) {
      const value = {id: null, kind: "question-reply", pending: true, text: "", questionReply: null, seq: null, time: null};
      const get_rpcId = arg1.rpcId;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value2 = Reflect.apply(get_concat, "pending-question-reply-", [get_rpcId]);
      value.id = value2;
      const value3 = {callId: "", questions: null, answers: null};
      const get_questions = arg1.questions;
      const get_map = get_questions.map;
      const value4 = make27845(void 0);
      const value5 = Reflect.apply(get_map, get_questions, [value4]);
      value3.questions = value5;
      const get_answers = arg1.answers;
      const get_map2 = get_answers.map;
      const value6 = make27846(void 0);
      const value7 = Reflect.apply(get_map2, get_answers, [value6]);
      value3.answers = value7;
      value.questionReply = value3;
      const get_seq = arg1.seq;
      value.seq = get_seq;
      const get_time = arg1.time;
      value.time = get_time;
      return value;
    }, env);
  }

  // F17392 · stagedImageRefs
  function make17392(env) {
    return H.capture(function stagedImageRefs(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const get_map = arg2.map;
      const value = make27847(scope);
      return Reflect.apply(get_map, arg2, [value]);
    }, env);
  }

  // F27845
  function make27845(env) {
    return H.capture(function fn27845(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      r0 = {id: null, question: null};
      r1 = r3.id;
      r0.id = r1;
      r1 = r3.question;
      r0.question = r1;
      r1 = r3.header;
      if (!(r1)) {
        r1 = {};
      } else {
        r2 = {header: null};
        r3 = r3.header;
        r2.header = r3;
        r1 = r2;
      }
      r5 = r0;
      r4 = r1;
      r1 = H.spread(r5, r4);
      return r0;
    }, env);
  }

  // F27846
  function make27846(env) {
    return H.capture(function fn27846(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = arg1;
      r2 = {id: null, selected: null};
      r3 = r5.id;
      r2.id = r3;
      r7 = r5.selected;
      r3 = [];
      r6 = 0;
      r8 = r3;
      r0 = H.append(r8, r7, r6);
      r2.selected = r3;
      r3 = r5.custom;
      r1 = void 0;
      if (!(!(r3 === r1))) {
        r3 = {};
      } else {
        r4 = {custom: null};
        r5 = r5.custom;
        r4.custom = r5;
        r3 = r4;
      }
      r8 = r2;
      r7 = r3;
      r3 = H.spread(r8, r7);
      return r2;
    }, env);
  }

  // F27847
  function make27847(env) {
    return H.capture(function fn27847(arg1, arg2) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_draftImageRef = value4.draftImageRef;
      const value5 = {};
      const value6 = env[0];
      const value7 = value6[arg2];
      H.spread(value5, value7);
      H.spread(value5, arg1);
      const get_mediaType = arg1.mediaType;
      H.own(value5, "mediaType", get_mediaType);
      return get_draftImageRef(value5);
    }, env);
  }

  return make2554(void 0);
};
