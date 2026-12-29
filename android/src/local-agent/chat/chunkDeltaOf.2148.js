// Metro 2148 · chunkDeltaOf
module.exports = function(H) {
  // F2149
  function make2149(env) {
    return H.capture(function module2148(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make15114(scope);
      const fn_chunkDeltaOf = make15115(scope);
      scope[6] = fn_chunkDeltaOf;
      const fn_parseChatStreamData = make15116(scope);
      scope[7] = fn_parseChatStreamData;
      scope[8] = make15117(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.chunkDeltaOf = fn_chunkDeltaOf;
      exports.parseChatStreamData = fn_parseChatStreamData;
      exports.streamChatCompletion = make15118(scope);
      scope[2] = 60000;
      const global_Set = H.globalValue("Set");
      const value2 = Reflect.construct(global_Set, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[3] = value3;
      scope[4] = false;
      return void 0;
    }, env);
  }

  // F15114 · bindStreamLifecycle
  function make15114(env) {
    return H.capture(function bindStreamLifecycle(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r1 = H.scope(env);
      r3 = arg1;
      r1[0] = r3;
      r0 = r2[4];
      if (!(r0)) {
        r0 = true;
        r2[4] = r0;
        r5 = r2[0];
        r4 = r2[1];
        r6 = r4[0];
        r0 = void 0;
        r6 = Reflect.apply(r5, r0, [r6]);
        r7 = r6.onAppLeave;
        r6 = make25689(r2);
        r6 = Reflect.apply(r7, r0, [r6]);
        r4 = r4[0];
        r4 = Reflect.apply(r5, r0, [r4]);
        r5 = r4.onAppResume;
        r4 = make25690(r2);
        r4 = Reflect.apply(r5, r0, [r4]);
      }
      r5 = r2[3];
      r4 = r5.add;
      r4 = Reflect.apply(r4, r5, [r3]);
      r4 = r2[0];
      r2 = r2[1];
      r2 = r2[0];
      r0 = void 0;
      r2 = Reflect.apply(r4, r0, [r2]);
      r2 = r2.isAppActive;
      r2 = Reflect.apply(r2, r0, []);
      if (!(r2)) {
        r2 = r3.pause;
        r2 = Reflect.apply(r2, r3, []);
      }
      r1 = make25691(r1);
      return r1;
    }, env);
  }

  // F15115 · chunkDeltaOf
  function make15115(env) {
    return H.capture(function chunkDeltaOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = arg1;
      r1 = void 0;
      r2 = void 0;
      if (r3) {
        r2 = void 0;
        if (!(!(typeof r3 === "object"))) {
          r2 = r3.choices;
        }
      }
      r3 = globalThis;
      r4 = H.globalValue("Array");
      r3 = r4.isArray;
      r3 = Reflect.apply(r3, r4, [r2]);
      if (r3) {
        r3 = r2.length;
        r0 = 0;
        if (!(r3 === r0)) {
          r3 = r2[0];
          r2 = void 0;
          if (r3) {
            r2 = void 0;
            if (!(!(typeof r3 === "object"))) {
              r2 = r3.delta;
            }
          }
          if (r2) {
            if (!(!(typeof r2 === "object"))) {
              r3 = r2.content;
              r5 = "";
              r6 = r5;
              if (!(!(typeof r3 === "string"))) {
                r6 = r2.content;
              }
              r3 = r2.reasoning_content;
              if (!(typeof r3 === "string")) {
                r3 = r2.reasoning;
                if (!(!(typeof r3 === "string"))) {
                  r5 = r2.reasoning;
                }
              } else {
                r5 = r2.reasoning_content;
              }
              r3 = env;
              r3 = r3[8];
              r2 = r2.tool_calls;
              r4 = Reflect.apply(r3, r1, [r2]);
              if (!(r4)) {
                r2 = {done: false, text: null, thinking: null};
                r2.text = r6;
                r2.thinking = r5;
              } else {
                r3 = {done: false, text: null, thinking: null, toolCallDeltas: null};
                r3.text = r6;
                r3.thinking = r5;
                r3.toolCallDeltas = r4;
                r2 = r3;
              }
              return r2;
            }
          }
          r2 = {done: false, text: "", thinking: ""};
          return r2;
        }
      }
      r2 = {done: false, text: "", thinking: ""};
      return r2;
    }, env);
  }

  // F15116 · parseChatStreamData
  function make15116(env) {
    return H.capture(function parseChatStreamData(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = arg1;
              r3 = void 0;
              r1 = void 0;
              r0 = "[DONE]";
              if (r4 === r0) { block = 118; continue; }
              handler = 104;
              r0 = globalThis;
              r2 = H.globalValue("JSON");
              r0 = r2.parse;
              r1 = Reflect.apply(r0, r2, [r4]);
              handler = -1;
              r0 = env;
              r4 = r0[0];
              r2 = r0[1];
              r2 = r2[1];
              r2 = Reflect.apply(r4, r3, [r2]);
              r2 = r2.chatStreamUsageOf;
              r2 = Reflect.apply(r2, r3, [r1]);
              r0 = r0[6];
              r3 = Reflect.apply(r0, r3, [r1]);
              r0 = r3;
              if (!r2) { block = 102; continue; }
              r1 = {};
              r6 = r1;
              r5 = r3;
              r3 = H.spread(r6, r5);
              H.own(r1, "usage", r2);
              r0 = r1;
            case 102:
              handler = -1;
              return r0;
            case 104:
              handler = -1;
              r0 = caught;
              r0 = {done: false, text: "", thinking: ""};
              return r0;
            case 118:
              handler = -1;
              r0 = {done: true, text: "", thinking: ""};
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

  // F15117 · parseToolCallDeltas
  function make15117(env) {
    return H.capture(function parseToolCallDeltas(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = arg1;
              r0 = void 0;
              r8 = void 0;
              r7 = void 0;
              r6 = void 0;
              r5 = void 0;
              r1 = globalThis;
              r2 = H.globalValue("Array");
              r1 = r2.isArray;
              r1 = Reflect.apply(r1, r2, [r3]);
              if (r1) { block = 36; continue; }
              return r0;
            case 36:
              handler = -1;
              r1 = [];
              r2 = r3;
              r4 = H.begin(r2);
              r3 = 0;
            case 48:
              handler = -1;
              r9 = r2;
              step = H.next(r4); if (step) { r9 = step.value; } else { r4 = r9 = void 0; };
              r10 = r4;
              if (r10 === r0) { block = 340; continue; }
              handler = 333;
              r8 = r9;
              if (!r9) { block = 328; continue; }
              r9 = r8;
              if (!(typeof r9 === "object")) { block = 328; continue; }
              r9 = r8;
              r7 = r9;
              r9 = r9.index;
              r10 = 0;
              if (!(typeof r9 === "number")) { block = 114; continue; }
              r9 = r7;
              r10 = r9.index;
            case 114:
              handler = 333;
              r9 = {index: null};
              r9.index = r10;
              r6 = r9;
              r9 = r7;
              r9 = r9.id;
              if (!(typeof r9 === "string")) { block = 171; continue; }
              r9 = r7;
              r9 = r9.id;
              if (!r9) { block = 171; continue; }
              r10 = r6;
              r9 = r7;
              r9 = r9.id;
              r10.id = r9;
            case 171:
              handler = 333;
              r9 = r7;
              r10 = r9.function;
              r9 = void 0;
              if (!r10) { block = 213; continue; }
              r10 = r7;
              r10 = r10.function;
              r9 = void 0;
              if (!(typeof r10 === "object")) { block = 213; continue; }
              r10 = r7;
              r9 = r10.function;
            case 213:
              handler = 333;
              r5 = r9;
              if (!r9) { block = 310; continue; }
              r9 = r5;
              r9 = r9.name;
              if (!(typeof r9 === "string")) { block = 263; continue; }
              r9 = r5;
              r9 = r9.name;
              if (!r9) { block = 263; continue; }
              r10 = r6;
              r9 = r5;
              r9 = r9.name;
              r10.name = r9;
            case 263:
              handler = 333;
              r9 = r5;
              r9 = r9.arguments;
              if (!(typeof r9 === "string")) { block = 310; continue; }
              r9 = r5;
              r9 = r9.arguments;
              if (!r9) { block = 310; continue; }
              r10 = r6;
              r9 = r5;
              r9 = r9.arguments;
              r10.arguments = r9;
            case 310:
              handler = 333;
              r10 = r1.push;
              r9 = r6;
              r9 = Reflect.apply(r10, r1, [r9]);
              block = 48; continue;
            case 328:
              handler = 333;
              block = 48; continue;
            case 333:
              handler = -1;
              r2 = caught;
              H.close(r4, true);
              throw r2;
            case 340:
              handler = -1;
              r2 = r1.length;
              r2 = r2 > r3;
              r0 = void 0;
              if (!r2) { block = 357; continue; }
              r0 = r1;
            case 357:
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

  // F15118 · streamChatCompletion
  function make15118(env) {
    return H.capture(function streamChatCompletion(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r1 = H.scope(env);
      r2 = arg1;
      r1[0] = r2;
      r5 = r2.protocol;
      r4 = "anthropic";
      if (!(r5 === r4)) {
        r5 = r2.protocol;
        r4 = "responses";
        if (!(r5 === r4)) {
          r5 = r2.protocol;
          r4 = "gemini";
          if (!(r5 === r4)) {
            r5 = r3[0];
            r4 = r3[1];
            r4 = r4[2];
            r0 = void 0;
            r4 = Reflect.apply(r5, r0, [r4]);
            r5 = r4.chatCompletionUrl;
            r4 = r2.baseUrl;
            r4 = Reflect.apply(r5, r0, [r4]);
            r1[1] = r4;
            r4 = globalThis;
            r5 = H.globalValue("Promise");
            r4 = void 0;
            r8 = make25692(r1);
            r9 = r4;
            r1 = Reflect.construct(r5, [r8]);
            r1 = H.isObject(r1) ? r1 : r4;
            return r1;
          }
        }
      }
      r5 = r2.protocol;
      r1 = H.scope(env);
      r1[0] = r2;
      r1[1] = r5;
      r0 = void 0;
      r1[2] = r0;
      r4 = r3[0];
      r3 = r3[1];
      r3 = r3[4];
      r3 = Reflect.apply(r4, r0, [r3]);
      r4 = r3.protocolChatUrl;
      r3 = r2.baseUrl;
      r2 = r2.model;
      r2 = Reflect.apply(r4, r0, [r5, r3, r2]);
      r1[2] = r2;
      r2 = globalThis;
      r3 = H.globalValue("Promise");
      r2 = void 0;
      r8 = make25693(r1);
      r9 = r2;
      r1 = Reflect.construct(r3, [r8]);
      r1 = H.isObject(r1) ? r1 : r2;
      return r1;
    }, env);
  }

  // F25689
  function make25689(env) {
    return H.capture(function fn25689() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r6 = r0[3];
              r0 = [];
              r5 = 0;
              r7 = r0;
              r1 = H.append(r7, r6, r5);
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 28:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r4 = step.value; } else { r2 = r4 = void 0; };
              r3 = r2;
              if (r3 === r0) { block = 61; continue; }
              handler = 54;
              r3 = r4.pause;
              r3 = Reflect.apply(r3, r4, []);
              block = 28; continue;
            case 54:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 61:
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

  // F25690
  function make25690(env) {
    return H.capture(function fn25690() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r6 = r0[3];
              r0 = [];
              r5 = 0;
              r7 = r0;
              r1 = H.append(r7, r6, r5);
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 28:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r4 = step.value; } else { r2 = r4 = void 0; };
              r3 = r2;
              if (r3 === r0) { block = 61; continue; }
              handler = 54;
              r3 = r4.resume;
              r3 = Reflect.apply(r3, r4, []);
              block = 28; continue;
            case 54:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 61:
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

  // F25691
  function make25691(env) {
    return H.capture(function fn25691() {
      const get_p = env.p;
      const value = get_p[3];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F25692
  function make25692(env) {
    return H.capture(function fn25692(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r4 = H.scope(env);
              r1 = arg1;
              r4[0] = r1;
              r2 = arg2;
              r4[1] = r2;
              r11 = r0[1];
              if (r11) { block = 65; continue; }
              r1 = globalThis;
              r3 = H.globalValue("Error");
              r5 = void 0;
              r15 = "no-channel";
              r16 = r5;
              r3 = Reflect.construct(r3, [r15]);
              r1 = void 0;
              r3 = H.isObject(r3) ? r3 : r5;
              r3 = Reflect.apply(r2, r1, [r3]);
              return r1;
            case 65:
              handler = -1;
              r6 = r0[0];
              r0 = r6.model;
              if (r0) { block = 115; continue; }
              r0 = globalThis;
              r1 = H.globalValue("Error");
              r3 = void 0;
              r15 = "no-model";
              r16 = r3;
              r1 = Reflect.construct(r1, [r15]);
              r0 = void 0;
              r1 = H.isObject(r1) ? r1 : r3;
              r1 = Reflect.apply(r2, r0, [r1]);
              return r0;
            case 115:
              handler = -1;
              r10 = {"content-type": "application/json", accept: "text/event-stream"};
              r1 = r6.apiKey;
              r0 = r1.trim;
              r0 = Reflect.apply(r0, r1, []);
              if (!r0) { block = 188; continue; }
              r1 = r6.apiKey;
              r0 = r1.trim;
              r2 = Reflect.apply(r0, r1, []);
              r0 = globalThis;
              r0 = H.globalValue("HermesInternal");
              r1 = r0.concat;
              r0 = "Bearer ";
              r0 = Reflect.apply(r1, r0, [r2]);
              r10.authorization = r0;
            case 188:
              handler = -1;
              r0 = r6.sessionId;
              if (!r0) { block = 233; continue; }
              r0 = env.p;
              r2 = r0[0];
              r0 = r0[1];
              r1 = r0[2];
              r0 = void 0;
              r0 = Reflect.apply(r2, r0, [r1]);
              r1 = r0.OPCODE_SESSION_HEADER;
              r0 = r6.sessionId;
              r10[r1] = r0;
            case 233:
              handler = -1;
              r0 = r6.tools;
              r0 = !r0;
              r5 = !r0;
              if (!r5) { block = 265; continue; }
              r0 = r6.tools;
              r1 = r0.length;
              r0 = 0;
              r5 = r1 > r0;
            case 265:
              handler = -1;
              r1 = globalThis;
              r3 = H.globalValue("JSON");
              r2 = r3.stringify;
              r0 = {model: null, messages: null, stream: true, stream_options: null};
              r7 = r6.model;
              r0.model = r7;
              r7 = r6.messages;
              r0.messages = r7;
              r7 = {include_usage: true};
              r0.stream_options = r7;
              r7 = r6.maxTokens;
              if (r7) { block = 333; continue; }
              r7 = {};
              block = 352; continue;
            case 333:
              handler = -1;
              r8 = {max_tokens: null};
              r9 = r6.maxTokens;
              r8.max_tokens = r9;
              r7 = r8;
            case 352:
              handler = -1;
              r15 = r0;
              r14 = r7;
              r7 = H.spread(r15, r14);
              r7 = r6.reasoningEffort;
              if (r7) { block = 375; continue; }
              r7 = {};
              block = 394; continue;
            case 375:
              handler = -1;
              r8 = {reasoning_effort: null};
              r9 = r6.reasoningEffort;
              r8.reasoning_effort = r9;
              r7 = r8;
            case 394:
              handler = -1;
              r15 = r0;
              r14 = r7;
              r7 = H.spread(r15, r14);
              if (r5) { block = 411; continue; }
              r5 = {};
              block = 450; continue;
            case 411:
              handler = -1;
              r7 = {tools: null, tool_choice: null};
              r8 = r6.tools;
              r7.tools = r8;
              r8 = r6.toolChoice;
              r9 = null;
              if (!(r8 == r9)) { block = 443; continue; }
              r8 = "auto";
            case 443:
              handler = -1;
              r7.tool_choice = r8;
              r5 = r7;
            case 450:
              handler = -1;
              r15 = r0;
              r14 = r5;
              r5 = H.spread(r15, r14);
              r9 = Reflect.apply(r2, r3, [r0]);
              r0 = "";
              r4[2] = r0;
              r4[3] = r0;
              r0 = H.globalValue("Map");
              r2 = void 0;
              r16 = r2;
              r0 = Reflect.construct(r0, []);
              r0 = H.isObject(r0) ? r0 : r2;
              r4[5] = r0;
              r0 = false;
              r4[6] = r0;
              r5 = null;
              r4[7] = r5;
              r4[8] = r5;
              r4[9] = r5;
              r4[10] = r0;
              r4[11] = r0;
              r0 = make33325(r4);
              r4[12] = r0;
              r0 = make33326(r4);
              r4[13] = r0;
              r0 = make33327(r4);
              r4[14] = r0;
              r2 = make33328(r4);
              r4[15] = r2;
              r8 = make33329(r4);
              r4[16] = r8;
              r3 = make33330(r4);
              r4[17] = r3;
              r12 = r6.signal;
              r13 = r12 == r5;
              r0 = void 0;
              r7 = void 0;
              if (r13) { block = 606; continue; }
              r7 = r12.aborted;
            case 606:
              handler = -1;
              if (r7) { block = 821; continue; }
              r7 = r6.signal;
              if (r7 == r5) { block = 637; continue; }
              r6 = r7.addEventListener;
              r5 = "abort";
              r5 = Reflect.apply(r6, r7, [r5, r8]);
            case 637:
              handler = -1;
              r3 = Reflect.apply(r3, r0, []);
              r3 = make33331(r4);
              r4[18] = r3;
              handler = 787;
              r8 = make33332(r4);
              r7 = make33333(r4);
              r3 = env.p;
              r6 = r3[0];
              r5 = r3[1];
              r5 = r5[3];
              r5 = Reflect.apply(r6, r0, [r5]);
              r6 = r5.openNativeStream;
              r5 = {url: null, headers: null, plaintext: true, method: "POST", body: null, onMessage: null, onError: null, onClose: null};
              r5.url = r11;
              r5.headers = r10;
              r5.body = r9;
              r9 = make33334(r4);
              r5.onMessage = r9;
              r5.onError = r8;
              r5.onClose = r7;
              r5 = Reflect.apply(r6, r0, [r5]);
              r4[8] = r5;
              r5 = r5.setActive;
              if (!(typeof r5 === "function")) { block = 785; continue; }
              r5 = r3[5];
              r3 = {pause: null, resume: null};
              r6 = make33335(r4);
              r3.pause = r6;
              r6 = make33336(r4);
              r3.resume = r6;
              r3 = Reflect.apply(r5, r0, [r3]);
              r4[9] = r3;
            case 785:
              handler = 787;
              block = 819; continue;
            case 787:
              handler = -1;
              r3 = caught;
              r5 = H.globalValue("Error");
              r4 = void 0;
              r15 = "failed";
              r16 = r4;
              r3 = Reflect.construct(r5, [r15]);
              r3 = H.isObject(r3) ? r3 : r4;
              r3 = Reflect.apply(r2, r0, [r3]);
            case 819:
              handler = -1;
              return r0;
            case 821:
              handler = -1;
              r4 = H.globalValue("Error");
              r3 = void 0;
              r15 = "aborted";
              r16 = r3;
              r1 = Reflect.construct(r4, [r15]);
              r1 = H.isObject(r1) ? r1 : r3;
              r1 = Reflect.apply(r2, r0, [r1]);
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

  // F25693
  function make25693(env) {
    return H.capture(function fn25693(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r4 = H.scope(env);
              r0 = arg1;
              r4[0] = r0;
              r3 = arg2;
              r4[1] = r3;
              r10 = r1[2];
              if (r10) { block = 65; continue; }
              r0 = globalThis;
              r2 = H.globalValue("Error");
              r5 = void 0;
              r19 = "no-channel";
              r20 = r5;
              r2 = Reflect.construct(r2, [r19]);
              r0 = void 0;
              r2 = H.isObject(r2) ? r2 : r5;
              r2 = Reflect.apply(r3, r0, [r2]);
              return r0;
            case 65:
              handler = -1;
              r12 = r1[0];
              r0 = r12.model;
              if (r0) { block = 115; continue; }
              r0 = globalThis;
              r2 = H.globalValue("Error");
              r5 = void 0;
              r19 = "no-model";
              r20 = r5;
              r2 = Reflect.construct(r2, [r19]);
              r0 = void 0;
              r2 = H.isObject(r2) ? r2 : r5;
              r2 = Reflect.apply(r3, r0, [r2]);
              return r0;
            case 115:
              handler = -1;
              r3 = env.p;
              r6 = r3[0];
              r5 = r3[1];
              r2 = r5[4];
              r0 = void 0;
              r2 = Reflect.apply(r6, r0, [r2]);
              r8 = r2.protocolHeaders;
              r7 = r1[1];
              r2 = r12.apiKey;
              r1 = {sessionId: null, stream: true};
              r9 = r12.sessionId;
              r1.sessionId = r9;
              r9 = Reflect.apply(r8, r0, [r7, r2, r1]);
              r1 = r5[4];
              r1 = Reflect.apply(r6, r0, [r1]);
              r2 = r1.protocolStreamBody;
              r1 = {model: null, messages: null, maxTokens: null, reasoningEffort: null, tools: null};
              r8 = r12.model;
              r1.model = r8;
              r8 = r12.messages;
              r1.messages = r8;
              r8 = r12.maxTokens;
              r1.maxTokens = r8;
              r8 = r12.reasoningEffort;
              r1.reasoningEffort = r8;
              r8 = r12.tools;
              r1.tools = r8;
              r8 = Reflect.apply(r2, r0, [r7, r1]);
              r1 = "";
              r4[2] = r1;
              r4[3] = r1;
              r1 = globalThis;
              r2 = H.globalValue("Map");
              r7 = void 0;
              r20 = r7;
              r2 = Reflect.construct(r2, []);
              r2 = H.isObject(r2) ? r2 : r7;
              r4[5] = r2;
              r2 = [];
              r4[6] = r2;
              r2 = [];
              r4[7] = r2;
              r2 = 0;
              r4[8] = r2;
              r2 = make33337(r4);
              r4[9] = r2;
              r2 = false;
              r4[10] = r2;
              r11 = null;
              r4[11] = r11;
              r4[12] = r11;
              r4[13] = r11;
              r4[14] = r2;
              r4[15] = r2;
              r2 = make33338(r4);
              r4[16] = r2;
              r2 = make33339(r4);
              r4[17] = r2;
              r2 = make33340(r4);
              r4[18] = r2;
              r2 = make33341(r4);
              r4[19] = r2;
              r2 = make33342(r4);
              r4[20] = r2;
              r14 = make33343(r4);
              r4[21] = r14;
              r7 = make33344(r4);
              r4[22] = r7;
              r15 = r12.signal;
              r16 = r15 == r11;
              r13 = void 0;
              if (r16) { block = 435; continue; }
              r13 = r15.aborted;
            case 435:
              handler = -1;
              if (r13) { block = 639; continue; }
              r13 = r12.signal;
              if (r13 == r11) { block = 466; continue; }
              r12 = r13.addEventListener;
              r11 = "abort";
              r11 = Reflect.apply(r12, r13, [r11, r14]);
            case 466:
              handler = -1;
              r7 = Reflect.apply(r7, r0, []);
              r7 = make33345(r4);
              r4[23] = r7;
              handler = 605;
              r7 = make33346(r4);
              r5 = r5[3];
              r5 = Reflect.apply(r6, r0, [r5]);
              r6 = r5.openNativeStream;
              r5 = {url: null, headers: null, plaintext: true, method: "POST", body: null, onMessage: null, onError: null, onClose: null};
              r5.url = r10;
              r5.headers = r9;
              r5.body = r8;
              r8 = make33347(r4);
              r5.onMessage = r8;
              r5.onError = r7;
              r7 = make33348(r4);
              r5.onClose = r7;
              r5 = Reflect.apply(r6, r0, [r5]);
              r4[12] = r5;
              r5 = r5.setActive;
              if (!(typeof r5 === "function")) { block = 603; continue; }
              r5 = r3[5];
              r3 = {pause: null, resume: null};
              r6 = make33349(r4);
              r3.pause = r6;
              r6 = make33350(r4);
              r3.resume = r6;
              r3 = Reflect.apply(r5, r0, [r3]);
              r4[13] = r3;
            case 603:
              handler = 605;
              block = 637; continue;
            case 605:
              handler = -1;
              r3 = caught;
              r5 = H.globalValue("Error");
              r4 = void 0;
              r19 = "failed";
              r20 = r4;
              r3 = Reflect.construct(r5, [r19]);
              r3 = H.isObject(r3) ? r3 : r4;
              r3 = Reflect.apply(r2, r0, [r3]);
            case 637:
              handler = -1;
              return r0;
            case 639:
              handler = -1;
              r4 = H.globalValue("Error");
              r3 = void 0;
              r19 = "aborted";
              r20 = r3;
              r1 = Reflect.construct(r4, [r19]);
              r1 = H.isObject(r1) ? r1 : r3;
              r1 = Reflect.apply(r2, r0, [r1]);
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

  // F33325 · collectToolCalls
  function make33325(env) {
    return H.capture(function collectToolCalls() {
      const value = env[5];
      const get_entries = value.entries;
      const value2 = Reflect.apply(get_entries, value, []);
      const value3 = [];
      H.append(value3, value2, 0);
      const get_sort = value3.sort;
      const value4 = make37204(void 0);
      const value5 = Reflect.apply(get_sort, value3, [value4]);
      const get_map = value5.map;
      const value6 = make37205(void 0);
      return Reflect.apply(get_map, value5, [value6]);
    }, env);
  }

  // F33326 · hasContent
  function make33326(env) {
    return H.capture(function hasContent() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r5 = r3[2];
      r4 = r5.trim;
      r4 = Reflect.apply(r4, r5, []);
      r4 = r4.length;
      r0 = 0;
      r1 = r4 > r0;
      if (!(r1)) {
        r5 = r3[3];
        r4 = r5.trim;
        r4 = Reflect.apply(r4, r5, []);
        r4 = r4.length;
        r1 = r4 > r0;
      }
      if (!(r1)) {
        r3 = r3[5];
        r3 = r3.size;
        r1 = r3 > r0;
      }
      return r1;
    }, env);
  }

  // F33327 · cleanup
  function make33327(env) {
    return H.capture(function cleanup() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r2 = r1[7];
      if (r2) {
        r2 = globalThis;
        r3 = H.globalValue("clearTimeout");
        r2 = r1[7];
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
        r0 = null;
        r1[7] = r0;
      }
      r2 = env.p;
      r2 = r2[0];
      r4 = r2.signal;
      r0 = null;
      if (!(r4 == r0)) {
        r3 = r4.removeEventListener;
        r2 = r1[16];
        r1 = "abort";
        r1 = Reflect.apply(r3, r4, [r1, r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F33328 · finish
  function make33328(env) {
    return H.capture(function finish(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r2 = r1[6];
              r0 = void 0;
              if (r2) { block = 169; continue; }
              r2 = true;
              r1[6] = r2;
              r2 = r1[14];
              r2 = Reflect.apply(r2, r0, []);
              r3 = r1[9];
              r2 = null;
              if (r3 == r2) { block = 43; continue; }
              r3 = Reflect.apply(r3, r0, []);
            case 43:
              handler = -1;
              r1[9] = r2;
              handler = 67;
              r3 = r1[8];
              if (r3 == r2) { block = 65; continue; }
              r2 = r3.close;
              r2 = Reflect.apply(r2, r3, []);
            case 65:
              handler = 67;
              block = 69; continue;
            case 67:
              handler = -1;
              r2 = caught;
            case 69:
              handler = -1;
              r2 = arg1;
              if (r2) { block = 158; continue; }
              r4 = r1[0];
              r3 = {text: null, thinking: null, toolCalls: null};
              r5 = r1[2];
              r3.text = r5;
              r5 = r1[3];
              r3.thinking = r5;
              r5 = r1[12];
              r5 = Reflect.apply(r5, r0, []);
              r3.toolCalls = r5;
              r7 = r1[4];
              if (r7) { block = 128; continue; }
              r5 = {};
              block = 141; continue;
            case 128:
              handler = -1;
              r6 = {usage: null};
              r6.usage = r7;
              r5 = r6;
            case 141:
              handler = -1;
              r9 = r3;
              r8 = r5;
              r5 = H.spread(r9, r8);
              r3 = Reflect.apply(r4, r0, [r3]);
              block = 167; continue;
            case 158:
              handler = -1;
              r1 = r1[1];
              r1 = Reflect.apply(r1, r0, [r2]);
            case 167:
              handler = -1;
              return r0;
            case 169:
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

  // F33329 · onAbort
  function make33329(env) {
    return H.capture(function onAbort() {
      const value = env[15];
      const global_Error = H.globalValue("Error");
      const value2 = Reflect.construct(global_Error, ["aborted"]);
      const value3 = H.isObject(value2) ? value2 : void 0;
      value(value3);
      return void 0;
    }, env);
  }

  // F33330 · armTimeout
  function make33330(env) {
    return H.capture(function armTimeout() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r2 = r3[7];
      if (r2) {
        r2 = globalThis;
        r4 = H.globalValue("clearTimeout");
        r2 = r3[7];
        r0 = void 0;
        r2 = Reflect.apply(r4, r0, [r2]);
      }
      r0 = null;
      r3[7] = r0;
      r1 = r3[10];
      if (!(r1)) {
        r2 = globalThis;
        r5 = H.globalValue("setTimeout");
        r2 = env.p;
        r2 = r2[0];
        r4 = r2.timeoutMs;
        if (!(!(r4 == r0))) {
          r2 = env.p.p;
          r4 = r2[2];
        }
        r2 = make37206(r3);
        r0 = void 0;
        r2 = Reflect.apply(r5, r0, [r2, r4]);
        r3[7] = r2;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F33331 · onFailure
  function make33331(env) {
    return H.capture(function onFailure(arg1, arg2) {
    }, env);
  }

  // F33332 · onStreamError
  function make33332(env) {
    return H.capture(function onStreamError(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = arg1;
            r4 = globalThis;
            r6 = H.globalValue("Number");
            r1 = null;
            r3 = r9 == r1;
            r2 = void 0;
            r5 = void 0;
            if (r3) { block = 29; continue; }
            r5 = r9.status;
          case 29:
            r11 = Reflect.apply(r6, r2, [r5]);
            if (r11) { block = 39; continue; }
            r11 = 0;
          case 39:
            r5 = env;
            r0 = 0;
            if (!(r11 === r0)) { block = 58; continue; }
            r3 = r5[11];
            if (r3) { block = 198; continue; }
          case 58:
            r7 = r5[18];
            r3 = r9 == r1;
            r6 = void 0;
            if (r3) { block = 76; continue; }
            r6 = r9.body;
          case 76:
            if (!(r6 == r1)) { block = 97; continue; }
            r1 = r9 == r1;
            r8 = void 0;
            if (r1) { block = 94; continue; }
            r8 = r9.message;
          case 94:
            r6 = r8;
          case 97:
            if (typeof r7 === "function") { block = 115; continue; }
            r12 = "Trying to call a non-function";
            r7 = H.invalid(r12);
          case 115:
            r9 = H.globalValue("Error");
            r0 = 400;
            r1 = r11 >= r0;
            r7 = "failed";
            if (!r1) { block = 160; continue; }
            r8 = H.globalValue("HermesInternal");
            r10 = r8.concat;
            r8 = "http-";
            r7 = Reflect.apply(r10, r8, [r11]);
          case 160:
            r8 = void 0;
            r13 = r8;
            r12 = r7;
            r7 = Reflect.construct(r9, [r12]);
            r7 = H.isObject(r7) ? r7 : r8;
            if (!r6) { block = 187; continue; }
            r7.detail = r6;
          case 187:
            r6 = r5[15];
            r1 = Reflect.apply(r6, r2, [r7]);
            return r2;
          case 198:
            r5 = r5[15];
            r7 = H.globalValue("Error");
            r6 = void 0;
            r12 = "interrupted";
            r13 = r6;
            r4 = Reflect.construct(r7, [r12]);
            r4 = H.isObject(r4) ? r4 : r6;
            r1 = Reflect.apply(r5, r2, [r4]);
            return r2;
        }
      }
    }, env);
  }

  // F33333 · onDone
  function make33333(env) {
    return H.capture(function onDone() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r4 = r3[13];
      if (!(typeof r4 === "function")) {
        r7 = "Trying to call a non-function";
        r4 = H.invalid(r7);
      }
      r5 = r3[2];
      r4 = r5.trim;
      r4 = Reflect.apply(r4, r5, []);
      r4 = r4.length;
      r0 = 0;
      r1 = r4 > r0;
      if (!(r1)) {
        r5 = r3[3];
        r4 = r5.trim;
        r4 = Reflect.apply(r4, r5, []);
        r4 = r4.length;
        r1 = r4 > r0;
      }
      if (!(r1)) {
        r4 = r3[5];
        r4 = r4.size;
        r1 = r4 > r0;
      }
      r3 = r3[15];
      if (!(r1)) {
        r4 = globalThis;
        r6 = H.globalValue("Error");
        r5 = void 0;
        r7 = "empty";
        r8 = r5;
        r4 = Reflect.construct(r6, [r7]);
        r1 = void 0;
        r4 = H.isObject(r4) ? r4 : r5;
        r1 = Reflect.apply(r3, r1, [r4]);
      } else {
        r1 = void 0;
        r1 = Reflect.apply(r3, r1, []);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F33334 · onMessage
  function make33334(env) {
    return H.capture(function onMessage(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = void 0;
              r6 = void 0;
              r5 = void 0;
              r2 = r1[6];
              if (r2) { block = 487; continue; }
              r3 = arg1;
              r2 = r1[17];
              r2 = Reflect.apply(r2, r0, []);
              r2 = env.p.p;
              r2 = r2[7];
              r2 = Reflect.apply(r2, r0, [r3]);
              r3 = r2.done;
              if (r3) { block = 436; continue; }
              r3 = r2.usage;
              if (!r3) { block = 72; continue; }
              r3 = r2.usage;
              r1[4] = r3;
            case 72:
              handler = -1;
              r3 = r2.text;
              if (!r3) { block = 136; continue; }
              r4 = r1[2];
              r3 = r2.text;
              r3 = r4 + r3;
              r1[2] = r3;
              r3 = env.p;
              r7 = r3[0];
              r4 = r7.onDelta;
              r3 = null;
              if (r4 == r3) { block = 136; continue; }
              r3 = {text: null};
              r8 = r2.text;
              r3.text = r8;
              r3 = Reflect.apply(r4, r7, [r3]);
            case 136:
              handler = -1;
              r3 = r2.thinking;
              if (!r3) { block = 203; continue; }
              r4 = r1[3];
              r3 = r2.thinking;
              r3 = r4 + r3;
              r1[3] = r3;
              r3 = env.p;
              r7 = r3[0];
              r4 = r7.onDelta;
              r3 = null;
              if (r4 == r3) { block = 203; continue; }
              r3 = {thinking: null};
              r8 = r2.thinking;
              r3.thinking = r8;
              r3 = Reflect.apply(r4, r7, [r3]);
            case 203:
              handler = -1;
              r3 = r2.toolCallDeltas;
              if (!r3) { block = 434; continue; }
              r2 = r2.toolCallDeltas;
              r4 = r2;
              r3 = H.begin(r4);
              r2 = null;
            case 229:
              handler = -1;
              r7 = r4;
              step = H.next(r3); if (step) { r7 = step.value; } else { r3 = r7 = void 0; };
              r8 = r3;
              if (r8 === r0) { block = 434; continue; }
              handler = 427;
              r6 = r7;
              r10 = r1[5];
              r8 = r10.get;
              r7 = r7.index;
              r7 = Reflect.apply(r8, r10, [r7]);
              if (!(r7 == r2)) { block = 282; continue; }
              r7 = {id: "", name: "", arguments: ""};
            case 282:
              handler = 427;
              r5 = r7;
              r7 = r7.id;
              if (r7) { block = 321; continue; }
              r7 = r6;
              r7 = r7.id;
              if (!r7) { block = 321; continue; }
              r8 = r5;
              r7 = r6;
              r7 = r7.id;
              r8.id = r7;
            case 321:
              handler = 427;
              r7 = r5;
              r7 = r7.name;
              if (r7) { block = 360; continue; }
              r7 = r6;
              r7 = r7.name;
              if (!r7) { block = 360; continue; }
              r8 = r5;
              r7 = r6;
              r7 = r7.name;
              r8.name = r7;
            case 360:
              handler = 427;
              r7 = r6;
              r7 = r7.arguments;
              if (!r7) { block = 400; continue; }
              r8 = r5;
              r9 = r8.arguments;
              r7 = r6;
              r7 = r7.arguments;
              r7 = r9 + r7;
              r8.arguments = r7;
            case 400:
              handler = 427;
              r9 = r10.set;
              r7 = r6;
              r8 = r7.index;
              r7 = r5;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              block = 229; continue;
            case 427:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 434:
              handler = -1;
              return r0;
            case 436:
              handler = -1;
              r2 = r1[15];
              r1 = r1[13];
              r3 = Reflect.apply(r1, r0, []);
              r1 = void 0;
              if (r3) { block = 480; continue; }
              r3 = globalThis;
              r5 = H.globalValue("Error");
              r4 = void 0;
              r12 = "empty";
              r13 = r4;
              r3 = Reflect.construct(r5, [r12]);
              r1 = H.isObject(r3) ? r3 : r4;
            case 480:
              handler = -1;
              r1 = Reflect.apply(r2, r0, [r1]);
              return r0;
            case 487:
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

  // F33335 · pause
  function make33335(env) {
    return H.capture(function pause() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r0 = r1[6];
      if (!(r0)) {
        r0 = true;
        r1[10] = r0;
        r1[11] = r0;
        r2 = r1[7];
        if (r2) {
          r2 = globalThis;
          r3 = H.globalValue("clearTimeout");
          r2 = r1[7];
          r0 = void 0;
          r2 = Reflect.apply(r3, r0, [r2]);
          r0 = null;
          r1[7] = r0;
        }
        r2 = r1[8];
        r0 = null;
        if (!(r2 == r0)) {
          r1 = r2.setActive;
          if (!(r1 == r0)) {
            r0 = false;
            r1 = Reflect.apply(r1, r2, [r0]);
          }
        }
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F33336 · resume
  function make33336(env) {
    return H.capture(function resume() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r0 = r3[6];
      if (!(r0)) {
        r0 = false;
        r3[10] = r0;
        r4 = r3[8];
        r0 = null;
        if (!(r4 == r0)) {
          r2 = r4.setActive;
          if (!(r2 == r0)) {
            r1 = true;
            r2 = Reflect.apply(r2, r4, [r1]);
          }
        }
        r2 = r3[17];
        if (!(typeof r2 === "function")) {
          r7 = "Trying to call a non-function";
          r2 = H.invalid(r7);
        }
        r2 = r3[7];
        if (r2) {
          r2 = globalThis;
          r4 = H.globalValue("clearTimeout");
          r2 = r3[7];
          r1 = void 0;
          r2 = Reflect.apply(r4, r1, [r2]);
        }
        r3[7] = r0;
        r1 = r3[10];
        if (!(r1)) {
          r2 = globalThis;
          r5 = H.globalValue("setTimeout");
          r2 = env.p;
          r2 = r2[0];
          r4 = r2.timeoutMs;
          if (!(!(r4 == r0))) {
            r2 = env.p.p;
            r4 = r2[2];
          }
          r2 = make37206(r3);
          r0 = void 0;
          r2 = Reflect.apply(r5, r0, [r2, r4]);
          r3[7] = r2;
        }
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F33337 · nextLocalId
  function make33337(env) {
    return H.capture(function nextLocalId() {
    }, env);
  }

  // F33338 · applyDelta
  function make33338(env) {
    return H.capture(function applyDelta(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r1 = arg1;
      r2 = env;
      r4 = r2[5];
      r3 = r4.get;
      r2 = r1.index;
      r3 = Reflect.apply(r3, r4, [r2]);
      r0 = null;
      if (!(!(r3 == r0))) {
        r3 = {id: "", name: "", arguments: ""};
      }
      r2 = r3.id;
      if (!(r2)) {
        r2 = r1.id;
        if (r2) {
          r2 = r1.id;
          r3.id = r2;
        }
      }
      r2 = r3.name;
      if (!(r2)) {
        r2 = r1.name;
        if (r2) {
          r2 = r1.name;
          r3.name = r2;
        }
      }
      r2 = r1.arguments;
      r0 = void 0;
      if (!(r2 === r0)) {
        r2 = r1.argumentsFull;
        if (!(r2)) {
          r7 = r3.arguments;
          r6 = r1.arguments;
          r2 = globalThis;
          r2 = H.globalValue("HermesInternal");
          r5 = r2.concat;
          r2 = "";
          r2 = Reflect.apply(r5, r2, [r7, r6]);
        } else {
          r2 = r1.arguments;
        }
        r3.arguments = r2;
      }
      r2 = r4.set;
      r1 = r1.index;
      r1 = Reflect.apply(r2, r4, [r1, r3]);
      return r0;
    }, env);
  }

  // F33339 · collectToolCalls
  function make33339(env) {
    return H.capture(function collectToolCalls() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r2 = r0[5];
              r1 = r2.entries;
              r8 = Reflect.apply(r1, r2, []);
              r3 = [];
              r7 = 0;
              r9 = r3;
              r1 = H.append(r9, r8, r7);
              r2 = r3.sort;
              r4 = void 0;
              r1 = make37207(r4);
              r3 = Reflect.apply(r2, r3, [r1]);
              r2 = r3.map;
              r1 = make37208(r4);
              r2 = Reflect.apply(r2, r3, [r1]);
              r5 = r0[6];
              r1 = r5;
              r3 = H.begin(r1);
            case 71:
              handler = -1;
              r5 = r1;
              step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
              r5 = r3;
              if (r5 === r4) { block = 104; continue; }
              handler = 97;
              r5 = r2.push;
              r5 = Reflect.apply(r5, r2, [r6]);
              block = 71; continue;
            case 97:
              handler = -1;
              r1 = caught;
              H.close(r3, true);
              throw r1;
            case 104:
              handler = -1;
              r1 = r2.map;
              r0 = make37209(r0);
              r0 = Reflect.apply(r1, r2, [r0]);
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

  // F33340 · hasContent
  function make33340(env) {
    return H.capture(function hasContent() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r5 = r3[2];
      r4 = r5.trim;
      r4 = Reflect.apply(r4, r5, []);
      r4 = r4.length;
      r0 = 0;
      r1 = r4 > r0;
      if (!(r1)) {
        r5 = r3[3];
        r4 = r5.trim;
        r4 = Reflect.apply(r4, r5, []);
        r4 = r4.length;
        r1 = r4 > r0;
      }
      if (!(r1)) {
        r4 = r3[5];
        r4 = r4.size;
        r1 = r4 > r0;
      }
      if (!(r1)) {
        r3 = r3[6];
        r3 = r3.length;
        r1 = r3 > r0;
      }
      return r1;
    }, env);
  }

  // F33341 · cleanup
  function make33341(env) {
    return H.capture(function cleanup() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r2 = r1[11];
      if (r2) {
        r2 = globalThis;
        r3 = H.globalValue("clearTimeout");
        r2 = r1[11];
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
        r0 = null;
        r1[11] = r0;
      }
      r2 = env.p;
      r2 = r2[0];
      r4 = r2.signal;
      r0 = null;
      if (!(r4 == r0)) {
        r3 = r4.removeEventListener;
        r2 = r1[21];
        r1 = "abort";
        r1 = Reflect.apply(r3, r4, [r1, r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F33342 · finish
  function make33342(env) {
    return H.capture(function finish(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r2 = r1[10];
              r0 = void 0;
              if (r2) { block = 224; continue; }
              r2 = true;
              r1[10] = r2;
              r2 = r1[19];
              r2 = Reflect.apply(r2, r0, []);
              r3 = r1[13];
              r2 = null;
              if (r3 == r2) { block = 43; continue; }
              r3 = Reflect.apply(r3, r0, []);
            case 43:
              handler = -1;
              r1[13] = r2;
              handler = 67;
              r3 = r1[12];
              if (r3 == r2) { block = 65; continue; }
              r2 = r3.close;
              r2 = Reflect.apply(r2, r3, []);
            case 65:
              handler = 67;
              block = 69; continue;
            case 67:
              handler = -1;
              r2 = caught;
            case 69:
              handler = -1;
              r2 = arg1;
              if (r2) { block = 213; continue; }
              r4 = r1[0];
              r3 = {text: null, thinking: null, toolCalls: null};
              r5 = r1[2];
              r3.text = r5;
              r5 = r1[3];
              r3.thinking = r5;
              r5 = r1[17];
              r5 = Reflect.apply(r5, r0, []);
              r3.toolCalls = r5;
              r8 = r1[7];
              r6 = r8.length;
              r5 = 0;
              if (r6 > r5) { block = 139; continue; }
              r5 = {};
              block = 162; continue;
            case 139:
              handler = -1;
              r6 = {providerRaw: null};
              r7 = {geminiParts: null};
              r7.geminiParts = r8;
              r6.providerRaw = r7;
              r5 = r6;
            case 162:
              handler = -1;
              r10 = r3;
              r9 = r5;
              r5 = H.spread(r10, r9);
              r7 = r1[4];
              if (r7) { block = 183; continue; }
              r5 = {};
              block = 196; continue;
            case 183:
              handler = -1;
              r6 = {usage: null};
              r6.usage = r7;
              r5 = r6;
            case 196:
              handler = -1;
              r10 = r3;
              r9 = r5;
              r5 = H.spread(r10, r9);
              r3 = Reflect.apply(r4, r0, [r3]);
              block = 222; continue;
            case 213:
              handler = -1;
              r1 = r1[1];
              r1 = Reflect.apply(r1, r0, [r2]);
            case 222:
              handler = -1;
              return r0;
            case 224:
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

  // F33343 · onAbort
  function make33343(env) {
    return H.capture(function onAbort() {
      const value = env[20];
      const global_Error = H.globalValue("Error");
      const value2 = Reflect.construct(global_Error, ["aborted"]);
      const value3 = H.isObject(value2) ? value2 : void 0;
      value(value3);
      return void 0;
    }, env);
  }

  // F33344 · armTimeout
  function make33344(env) {
    return H.capture(function armTimeout() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r2 = r3[11];
      if (r2) {
        r2 = globalThis;
        r4 = H.globalValue("clearTimeout");
        r2 = r3[11];
        r0 = void 0;
        r2 = Reflect.apply(r4, r0, [r2]);
      }
      r0 = null;
      r3[11] = r0;
      r1 = r3[14];
      if (!(r1)) {
        r2 = globalThis;
        r5 = H.globalValue("setTimeout");
        r2 = env.p;
        r2 = r2[0];
        r4 = r2.timeoutMs;
        if (!(!(r4 == r0))) {
          r2 = env.p.p;
          r4 = r2[2];
        }
        r2 = make37210(r3);
        r0 = void 0;
        r2 = Reflect.apply(r5, r0, [r2, r4]);
        r3[11] = r2;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F33345 · failWith
  function make33345(env) {
    return H.capture(function failWith(arg1, arg2) {
    }, env);
  }

  // F33346 · onStreamError
  function make33346(env) {
    return H.capture(function onStreamError(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = arg1;
            r4 = globalThis;
            r6 = H.globalValue("Number");
            r1 = null;
            r3 = r9 == r1;
            r2 = void 0;
            r5 = void 0;
            if (r3) { block = 29; continue; }
            r5 = r9.status;
          case 29:
            r11 = Reflect.apply(r6, r2, [r5]);
            if (r11) { block = 39; continue; }
            r11 = 0;
          case 39:
            r5 = env;
            r0 = 0;
            if (!(r11 === r0)) { block = 58; continue; }
            r3 = r5[15];
            if (r3) { block = 197; continue; }
          case 58:
            r7 = r5[23];
            r3 = r9 == r1;
            r6 = void 0;
            if (r3) { block = 76; continue; }
            r6 = r9.body;
          case 76:
            if (r6) { block = 96; continue; }
            r1 = r9 == r1;
            r8 = void 0;
            if (r1) { block = 93; continue; }
            r8 = r9.message;
          case 93:
            r6 = r8;
          case 96:
            if (typeof r7 === "function") { block = 114; continue; }
            r12 = "Trying to call a non-function";
            r7 = H.invalid(r12);
          case 114:
            r9 = H.globalValue("Error");
            r0 = 400;
            r1 = r11 >= r0;
            r7 = "failed";
            if (!r1) { block = 159; continue; }
            r8 = H.globalValue("HermesInternal");
            r10 = r8.concat;
            r8 = "http-";
            r7 = Reflect.apply(r10, r8, [r11]);
          case 159:
            r8 = void 0;
            r13 = r8;
            r12 = r7;
            r7 = Reflect.construct(r9, [r12]);
            r7 = H.isObject(r7) ? r7 : r8;
            if (!r6) { block = 186; continue; }
            r7.detail = r6;
          case 186:
            r6 = r5[20];
            r1 = Reflect.apply(r6, r2, [r7]);
            return r2;
          case 197:
            r5 = r5[20];
            r7 = H.globalValue("Error");
            r6 = void 0;
            r12 = "interrupted";
            r13 = r6;
            r4 = Reflect.construct(r7, [r12]);
            r4 = H.isObject(r4) ? r4 : r6;
            r1 = Reflect.apply(r5, r2, [r4]);
            return r2;
        }
      }
    }, env);
  }

  // F33347 · onMessage
  function make33347(env) {
    return H.capture(function onMessage(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r1 = r2[10];
              r0 = void 0;
              if (r1) { block = 525; continue; }
              r7 = arg1;
              r1 = r2[22];
              r1 = Reflect.apply(r1, r0, []);
              r1 = env.p.p;
              r5 = r1[0];
              r4 = r1[1];
              r1 = r4[4];
              r1 = Reflect.apply(r5, r0, [r1]);
              r6 = r1.parseProtocolStreamEvent;
              r3 = env.p;
              r1 = r3[1];
              r1 = Reflect.apply(r6, r0, [r1, r7]);
              r6 = r1.error;
              if (r6) { block = 486; continue; }
              r6 = r1.usage;
              if (!r6) { block = 120; continue; }
              r4 = r4[4];
              r4 = Reflect.apply(r5, r0, [r4]);
              r6 = r4.mergeUsage;
              r5 = r2[4];
              r4 = r1.usage;
              r4 = Reflect.apply(r6, r0, [r5, r4]);
              r2[4] = r4;
            case 120:
              handler = -1;
              r4 = r1.text;
              if (!r4) { block = 181; continue; }
              r5 = r2[2];
              r4 = r1.text;
              r4 = r5 + r4;
              r2[2] = r4;
              r6 = r3[0];
              r5 = r6.onDelta;
              r4 = null;
              if (r5 == r4) { block = 181; continue; }
              r4 = {text: null};
              r7 = r1.text;
              r4.text = r7;
              r4 = Reflect.apply(r5, r6, [r4]);
            case 181:
              handler = -1;
              r4 = r1.thinking;
              if (!r4) { block = 245; continue; }
              r5 = r2[3];
              r4 = r1.thinking;
              r4 = r5 + r4;
              r2[3] = r4;
              r5 = r3[0];
              r4 = r5.onDelta;
              r3 = null;
              if (r4 == r3) { block = 245; continue; }
              r3 = {thinking: null};
              r6 = r1.thinking;
              r3.thinking = r6;
              r3 = Reflect.apply(r4, r5, [r3]);
            case 245:
              handler = -1;
              r6 = r1.toolCallDeltas;
              r3 = null;
              if (!(r6 == r3)) { block = 261; continue; }
              r6 = [];
            case 261:
              handler = -1;
              r4 = r6;
              r5 = H.begin(r4);
            case 267:
              handler = -1;
              r6 = r4;
              step = H.next(r5); if (step) { r7 = step.value; } else { r5 = r7 = void 0; };
              r6 = r5;
              if (r6 === r0) { block = 299; continue; }
              handler = 292;
              r6 = r2[16];
              r6 = Reflect.apply(r6, r0, [r7]);
              block = 267; continue;
            case 292:
              handler = -1;
              r4 = caught;
              H.close(r5, true);
              throw r4;
            case 299:
              handler = -1;
              r6 = r1.toolCalls;
              if (!(r6 == r3)) { block = 313; continue; }
              r6 = [];
            case 313:
              handler = -1;
              r4 = r6;
              r5 = H.begin(r4);
            case 319:
              handler = -1;
              r6 = r4;
              step = H.next(r5); if (step) { r8 = step.value; } else { r5 = r8 = void 0; };
              r6 = r5;
              if (r6 === r0) { block = 356; continue; }
              handler = 349;
              r7 = r2[6];
              r6 = r7.push;
              r6 = Reflect.apply(r6, r7, [r8]);
              block = 319; continue;
            case 349:
              handler = -1;
              r4 = caught;
              H.close(r5, true);
              throw r4;
            case 356:
              handler = -1;
              r4 = r1.providerRaw;
              r5 = r4 == r3;
              r3 = void 0;
              if (r5) { block = 377; continue; }
              r3 = r4.geminiParts;
            case 377:
              handler = -1;
              if (!r3) { block = 427; continue; }
              r5 = r2[7];
              r4 = r5.push;
              r3 = r1.providerRaw;
              r10 = r3.geminiParts;
              r3 = [];
              r9 = 0;
              r11 = r3;
              r6 = H.append(r11, r10, r9);
              r11 = r4;
              r10 = r3;
              r9 = r5;
              r3 = Reflect.apply(r11, r9, r10);
            case 427:
              handler = -1;
              r3 = r1.done;
              if (!r3) { block = 484; continue; }
              r4 = r2[20];
              r3 = r2[18];
              r5 = Reflect.apply(r3, r0, []);
              r3 = void 0;
              if (r5) { block = 479; continue; }
              r5 = globalThis;
              r7 = H.globalValue("Error");
              r6 = void 0;
              r11 = "empty";
              r12 = r6;
              r5 = Reflect.construct(r7, [r11]);
              r3 = H.isObject(r5) ? r5 : r6;
            case 479:
              handler = -1;
              r3 = Reflect.apply(r4, r0, [r3]);
            case 484:
              handler = -1;
              return r0;
            case 486:
              handler = -1;
              r2 = r2[20];
              r3 = globalThis;
              r4 = H.globalValue("Error");
              r11 = r1.error;
              r3 = void 0;
              r12 = r3;
              r1 = Reflect.construct(r4, [r11]);
              r1 = H.isObject(r1) ? r1 : r3;
              r1 = Reflect.apply(r2, r0, [r1]);
              return r0;
            case 525:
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

  // F33348 · onClose
  function make33348(env) {
    return H.capture(function onClose() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r2 = r3[10];
      if (!(r2)) {
        r4 = r3[20];
        r5 = r3[18];
        if (!(typeof r5 === "function")) {
          r8 = "Trying to call a non-function";
          r5 = H.invalid(r8);
        }
        r6 = r3[2];
        r5 = r6.trim;
        r5 = Reflect.apply(r5, r6, []);
        r5 = r5.length;
        r0 = 0;
        r1 = r5 > r0;
        if (!(r1)) {
          r6 = r3[3];
          r5 = r6.trim;
          r5 = Reflect.apply(r5, r6, []);
          r5 = r5.length;
          r1 = r5 > r0;
        }
        if (!(r1)) {
          r5 = r3[5];
          r5 = r5.size;
          r1 = r5 > r0;
        }
        if (!(r1)) {
          r3 = r3[6];
          r3 = r3.length;
          r1 = r3 > r0;
        }
        r2 = void 0;
        r3 = void 0;
        if (!(r1)) {
          r5 = globalThis;
          r7 = H.globalValue("Error");
          r6 = void 0;
          r8 = "empty";
          r9 = r6;
          r5 = Reflect.construct(r7, [r8]);
          r3 = H.isObject(r5) ? r5 : r6;
        }
        r2 = Reflect.apply(r4, r2, [r3]);
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  // F33349 · pause
  function make33349(env) {
    return H.capture(function pause() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r0 = r1[10];
      if (!(r0)) {
        r0 = true;
        r1[14] = r0;
        r1[15] = r0;
        r2 = r1[11];
        if (r2) {
          r2 = globalThis;
          r3 = H.globalValue("clearTimeout");
          r2 = r1[11];
          r0 = void 0;
          r2 = Reflect.apply(r3, r0, [r2]);
          r0 = null;
          r1[11] = r0;
        }
        r2 = r1[12];
        r0 = null;
        if (!(r2 == r0)) {
          r1 = r2.setActive;
          if (!(r1 == r0)) {
            r0 = false;
            r1 = Reflect.apply(r1, r2, [r0]);
          }
        }
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F33350 · resume
  function make33350(env) {
    return H.capture(function resume() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r0 = r3[10];
      if (!(r0)) {
        r0 = false;
        r3[14] = r0;
        r4 = r3[12];
        r0 = null;
        if (!(r4 == r0)) {
          r2 = r4.setActive;
          if (!(r2 == r0)) {
            r1 = true;
            r2 = Reflect.apply(r2, r4, [r1]);
          }
        }
        r2 = r3[22];
        if (!(typeof r2 === "function")) {
          r7 = "Trying to call a non-function";
          r2 = H.invalid(r7);
        }
        r2 = r3[11];
        if (r2) {
          r2 = globalThis;
          r4 = H.globalValue("clearTimeout");
          r2 = r3[11];
          r1 = void 0;
          r2 = Reflect.apply(r4, r1, [r2]);
        }
        r3[11] = r0;
        r1 = r3[14];
        if (!(r1)) {
          r2 = globalThis;
          r5 = H.globalValue("setTimeout");
          r2 = env.p;
          r2 = r2[0];
          r4 = r2.timeoutMs;
          if (!(!(r4 == r0))) {
            r2 = env.p.p;
            r4 = r2[2];
          }
          r2 = make37210(r3);
          r0 = void 0;
          r2 = Reflect.apply(r5, r0, [r2, r4]);
          r3[11] = r2;
        }
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F37204
  function make37204(env) {
    return H.capture(function fn37204(arg1, arg2) {
      const value = arg1[0];
      const value2 = arg2[0];
      return value - value2;
    }, env);
  }

  // F37205
  function make37205(env) {
    return H.capture(function fn37205(arg1) {
      var r0, r1, r2, r3, r4, r5, step, caught;
      r3 = arg1;
      r1 = H.begin(r3);
      r0 = r3;
      step = H.next(r1); if (step) { r0 = step.value; } else { r1 = r0 = void 0; };
      r0 = r1;
      r5 = void 0;
      r2 = r0 === r5;
      r0 = void 0;
      if (!(r2)) {
        step = H.next(r1); if (step) { r4 = step.value; } else { r1 = r4 = void 0; };
        r3 = r1;
        r3 = r3 === r5;
        r0 = void 0;
        r2 = r3;
        if (!(r3)) {
          r0 = r4;
          r2 = r3;
        }
      }
      if (!(r2)) {
        r2 = r1;
        H.close(r2, false);
      }
      return r0;
      r0 = caught;
      H.close(r1, true);
      throw r0;
    }, env);
  }

  // F37206
  function make37206(env) {
    return H.capture(function fn37206() {
      const value = env[15];
      const global_Error = H.globalValue("Error");
      const value2 = Reflect.construct(global_Error, ["timeout"]);
      const value3 = H.isObject(value2) ? value2 : void 0;
      value(value3);
      return void 0;
    }, env);
  }

  // F37207
  function make37207(env) {
    return H.capture(function fn37207(arg1, arg2) {
      const value = arg1[0];
      const value2 = arg2[0];
      return value - value2;
    }, env);
  }

  // F37208
  function make37208(env) {
    return H.capture(function fn37208(arg1) {
      var r0, r1, r2, r3, r4, r5, step, caught;
      r3 = arg1;
      r1 = H.begin(r3);
      r0 = r3;
      step = H.next(r1); if (step) { r0 = step.value; } else { r1 = r0 = void 0; };
      r0 = r1;
      r5 = void 0;
      r2 = r0 === r5;
      r0 = void 0;
      if (!(r2)) {
        step = H.next(r1); if (step) { r4 = step.value; } else { r1 = r4 = void 0; };
        r3 = r1;
        r3 = r3 === r5;
        r0 = void 0;
        r2 = r3;
        if (!(r3)) {
          r0 = r4;
          r2 = r3;
        }
      }
      if (!(r2)) {
        r2 = r1;
        H.close(r2, false);
      }
      return r0;
      r0 = caught;
      H.close(r1, true);
      throw r0;
    }, env);
  }

  // F37209
  function make37209(env) {
    return H.capture(function fn37209(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = arg1;
      r3 = r5.id;
      r2 = r5;
      if (!(r3)) {
        r4 = env;
        r3 = {};
        r7 = r3;
        r6 = r5;
        r5 = H.spread(r7, r6);
        r5 = r4[9];
        if (!(typeof r5 === "function")) {
          r7 = "Trying to call a non-function";
          r5 = H.invalid(r7);
        }
        r1 = r4[8];
        r0 = H.inc(r1);
        r4[8] = r0;
        r4 = globalThis;
        r4 = H.globalValue("HermesInternal");
        r5 = r4.concat;
        r4 = "local-tool-";
        r4 = Reflect.apply(r5, r4, [r0]);
        H.own(r3, "id", r4);
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F37210
  function make37210(env) {
    return H.capture(function fn37210() {
      const value = env[20];
      const global_Error = H.globalValue("Error");
      const value2 = Reflect.construct(global_Error, ["timeout"]);
      const value3 = H.isObject(value2) ? value2 : void 0;
      value(value3);
      return void 0;
    }, env);
  }

  return make2149(void 0);
};
