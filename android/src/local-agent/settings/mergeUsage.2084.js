// Metro 2084 · mergeUsage
module.exports = function(H) {
  // F2085
  function make2085(env) {
    return H.capture(function module2084(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[2] = make14631(void 0);
      scope[3] = make14632(void 0);
      scope[4] = make14633(void 0);
      scope[5] = make14634(void 0);
      scope[6] = make14635(scope);
      scope[7] = make14636(scope);
      scope[8] = make14641(scope);
      scope[9] = make14642(scope);
      scope[10] = make14643(scope);
      scope[11] = make14645(scope);
      scope[12] = make14646(void 0);
      scope[13] = make14647(void 0);
      scope[14] = make14648(scope);
      scope[15] = make14649(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.LOCAL_AGENT_PROTOCOLS = void 0;
      exports.PROTOCOL_LABELS = void 0;
      exports.PROTOCOL_PATH_TEXT = void 0;
      exports.PROTOCOL_SHORT = void 0;
      exports.mergeUsage = make14650(void 0);
      exports.normalizeProtocol = make14630(void 0);
      exports.parseProtocolStreamEvent = make14644(scope);
      exports.protocolChatUrl = make14637(scope);
      exports.protocolHeaders = make14639(scope);
      exports.protocolModelUrls = make14638(scope);
      exports.protocolModelsOf = make14651(void 0);
      exports.protocolReplyOk = make14653(void 0);
      exports.protocolStreamBody = make14640(scope);
      exports.protocolTestRequest = make14652(scope);
      const value2 = ["openai", "responses", "anthropic", "gemini"];
      exports.LOCAL_AGENT_PROTOCOLS = value2;
      const value3 = {openai: "OpenAI Chat Completions", responses: "OpenAI Responses", anthropic: "Anthropic Messages", gemini: "Google Gemini"};
      exports.PROTOCOL_LABELS = value3;
      const value4 = {openai: "OpenAI", responses: "Responses", anthropic: "Anthropic", gemini: "Gemini"};
      exports.PROTOCOL_SHORT = value4;
      const value5 = {openai: "/v1/chat/completions", responses: "/responses", anthropic: "/v1/messages", gemini: "/models/{model}:streamGenerateContent"};
      exports.PROTOCOL_PATH_TEXT = value5;
      return void 0;
    }, env);
  }

  // F14630 · normalizeProtocol
  function make14630(env) {
    return H.capture(function normalizeProtocol(arg1) {
      var r0, r1, r2;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = arg1;
            r0 = "responses";
            if (r1 === r0) { block = 31; continue; }
            r0 = "anthropic";
            if (r1 === r0) { block = 31; continue; }
            r0 = "openai";
            r2 = "gemini";
            if (!(r1 === r2)) { block = 34; continue; }
          case 31:
            r0 = r1;
          case 34:
            return r0;
        }
      }
    }, env);
  }

  // F14631 · textOfContent
  function make14631(env) {
    return H.capture(function textOfContent(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = arg1;
      if (!(typeof r1 === "string")) {
        r2 = globalThis;
        r3 = H.globalValue("Array");
        r2 = r3.isArray;
        r2 = Reflect.apply(r2, r3, [r1]);
        if (!(r2)) {
          r2 = "";
          return r2;
        }
        r3 = r1.filter;
        r0 = void 0;
        r2 = make25382(r0);
        r4 = Reflect.apply(r3, r1, [r2]);
        r3 = r4.map;
        r2 = make25383(r0);
        r4 = Reflect.apply(r3, r4, [r2]);
        r3 = r4.join;
        r2 = "";
        r2 = Reflect.apply(r3, r4, [r2]);
        return r2;
      }
      return r1;
    }, env);
  }

  // F14632 · dataImageOf
  function make14632(env) {
    return H.capture(function dataImageOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r2 = new RegExp("^data:([^;,]+);base64,([A-Za-z0-9+/=]+)$", "");
      r1 = r2.exec;
      r0 = r3.trim;
      r0 = Reflect.apply(r0, r3, []);
      r2 = Reflect.apply(r1, r2, [r0]);
      r0 = void 0;
      if (r2) {
        r1 = {mime: null, data: null};
        r3 = r2[1];
        r1.mime = r3;
        r2 = r2[2];
        r1.data = r2;
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F14633 · imagePartsOf
  function make14633(env) {
    return H.capture(function imagePartsOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r1 = globalThis;
      r2 = H.globalValue("Array");
      r1 = r2.isArray;
      r1 = Reflect.apply(r1, r2, [r3]);
      if (!(r1)) {
        r1 = [];
        return r1;
      }
      r2 = r3.filter;
      r0 = void 0;
      r1 = make25384(r0);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F14634 · toolInputOf
  function make14634(env) {
    return H.capture(function toolInputOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = arg1;
              r0 = void 0;
              r1 = r4.trim;
              r1 = Reflect.apply(r1, r4, []);
              if (r1) { block = 21; continue; }
              r1 = {};
              return r1;
            case 21:
              handler = 84;
              r1 = globalThis;
              r3 = H.globalValue("JSON");
              r2 = r3.parse;
              r2 = Reflect.apply(r2, r3, [r4]);
              r0 = r2;
              if (!r2) { block = 80; continue; }
              r2 = r0;
              if (!(typeof r2 === "object")) { block = 80; continue; }
              r3 = H.globalValue("Array");
              r2 = r3.isArray;
              r1 = r0;
              r1 = Reflect.apply(r2, r3, [r1]);
              if (r1) { block = 80; continue; }
              block = 82; continue;
            case 80:
              handler = 84;
              r0 = {};
            case 82:
              handler = -1;
              return r0;
            case 84:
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

  // F14635 · toolResponseOf
  function make14635(env) {
    return H.capture(function toolResponseOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = void 0;
              r0 = void 0;
              r1 = env;
              r2 = r1[2];
              r1 = arg1;
              r1 = Reflect.apply(r2, r3, [r1]);
              handler = 80;
              r2 = globalThis;
              r4 = H.globalValue("JSON");
              r3 = r4.parse;
              r3 = Reflect.apply(r3, r4, [r1]);
              r0 = r3;
              if (!r3) { block = 78; continue; }
              r3 = r0;
              if (!(typeof r3 === "object")) { block = 78; continue; }
              r4 = H.globalValue("Array");
              r3 = r4.isArray;
              r2 = r0;
              r2 = Reflect.apply(r3, r4, [r2]);
              if (r2) { block = 78; continue; }
              handler = -1;
              return r0;
            case 78:
              handler = 80;
              block = 82; continue;
            case 80:
              handler = -1;
              r0 = caught;
            case 82:
              handler = -1;
              r0 = {result: null};
              r0.result = r1;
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

  // F14636 · geminiSchema
  function make14636(env) {
    return H.capture(function geminiSchema(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r2 = arg1;
              r7 = void 0;
              r9 = void 0;
              r8 = void 0;
              r3 = globalThis;
              r4 = H.globalValue("Array");
              r1 = r4.isArray;
              r1 = Reflect.apply(r1, r4, [r2]);
              if (r1) { block = 216; continue; }
              if (!r2) { block = 214; continue; }
              if (!(typeof r2 === "object")) { block = 214; continue; }
              r1 = {};
              r4 = H.globalValue("Object");
              r3 = r4.entries;
              r3 = Reflect.apply(r3, r4, [r2]);
              r6 = r3;
              r4 = H.begin(r6);
              r5 = "$schema";
              r3 = "additionalProperties";
            case 84:
              handler = -1;
              r10 = r6;
              step = H.next(r4); if (step) { r11 = step.value; } else { r4 = r11 = void 0; };
              r10 = r4;
              if (r10 === r7) { block = 212; continue; }
              handler = 205;
              r13 = r11;
              r10 = H.begin(r13);
              r11 = r13;
              step = H.next(r10); if (step) { r14 = step.value; } else { r10 = r14 = void 0; };
              r11 = r10;
              r11 = r11 === r7;
              r12 = void 0;
              if (r11) { block = 126; continue; }
              r12 = r14;
            case 126:
              handler = 205;
              r9 = r12;
              r12 = void 0;
              if (r11) { block = 159; continue; }
              step = H.next(r10); if (step) { r14 = step.value; } else { r10 = r14 = void 0; };
              r13 = r10;
              r13 = r13 === r7;
              r12 = void 0;
              r11 = r13;
              if (r13) { block = 159; continue; }
              r12 = r14;
              r11 = r13;
            case 159:
              handler = 205;
              r8 = r12;
              if (r11) { block = 168; continue; }
              H.close(r10, false);
            case 168:
              handler = 205;
              r10 = r9;
              if (r10 === r3) { block = 203; continue; }
              r10 = r9;
              if (r10 === r5) { block = 203; continue; }
              r11 = r9;
              r12 = r0[7];
              r10 = r8;
              r10 = Reflect.apply(r12, r7, [r10]);
              r1[r11] = r10;
              block = 84; continue;
            case 203:
              handler = 205;
              block = 84; continue;
            case 205:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 212:
              handler = -1;
              return r1;
            case 214:
              handler = -1;
              return r2;
            case 216:
              handler = -1;
              r1 = r2.map;
              r0 = r0[7];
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

  // F14637 · protocolChatUrl
  function make14637(env) {
    return H.capture(function protocolChatUrl(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = arg2;
      r4 = "";
      r3 = r4;
      if (!(!(typeof r2 === "string"))) {
        r1 = r2.trim;
        r6 = Reflect.apply(r1, r2, []);
        r5 = r6.replace;
        r1 = new RegExp("\\/+$", "");
        r3 = Reflect.apply(r5, r6, [r1, r4]);
      }
      if (!(r3)) {
        return r4;
      }
      r5 = arg1;
      r1 = "anthropic";
      if (!(r1 === r5)) {
        r1 = "responses";
        if (!(r1 === r5)) {
          r1 = "gemini";
          if (!(r1 === r5)) {
            r1 = env;
            r5 = r1[0];
            r1 = r1[1];
            r1 = r1[0];
            r0 = void 0;
            r1 = Reflect.apply(r5, r0, [r1]);
            r1 = r1.chatCompletionUrl;
            r1 = Reflect.apply(r1, r0, [r2]);
            return r1;
          }
          r5 = arg3;
          r1 = globalThis;
          r2 = H.globalValue("encodeURIComponent");
          r0 = void 0;
          r8 = Reflect.apply(r2, r0, [r5]);
          r1 = H.globalValue("HermesInternal");
          r5 = r1.concat;
          r7 = ":streamGenerateContent?alt=sse";
          r9 = "/models/";
          r11 = r4;
          r10 = r3;
          r1 = Reflect.apply(r5, r11, [r10, r9, r8, r7]);
          return r1;
        }
        r1 = globalThis;
        r1 = H.globalValue("HermesInternal");
        r2 = r1.concat;
        r1 = "/responses";
        r1 = Reflect.apply(r2, r4, [r3, r1]);
        return r1;
      }
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r2 = r1.concat;
      r1 = "/v1/messages";
      r1 = Reflect.apply(r2, r4, [r3, r1]);
      return r1;
    }, env);
  }

  // F14638 · protocolModelUrls
  function make14638(env) {
    return H.capture(function protocolModelUrls(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = arg2;
      r4 = "";
      r3 = r4;
      if (!(!(typeof r2 === "string"))) {
        r1 = r2.trim;
        r6 = Reflect.apply(r1, r2, []);
        r5 = r6.replace;
        r1 = new RegExp("\\/+$", "");
        r3 = Reflect.apply(r5, r6, [r1, r4]);
      }
      if (!(r3)) {
        r1 = [];
        return r1;
      }
      r5 = arg1;
      r1 = "anthropic";
      if (!(r1 === r5)) {
        r1 = "responses";
        if (!(r1 === r5)) {
          r1 = "gemini";
          if (!(r1 === r5)) {
            r1 = env;
            r5 = r1[0];
            r1 = r1[1];
            r1 = r1[0];
            r0 = void 0;
            r1 = Reflect.apply(r5, r0, [r1]);
            r1 = r1.channelEndpoints;
            r1 = Reflect.apply(r1, r0, [r2]);
            r1 = r1.models;
            return r1;
          }
          r1 = globalThis;
          r1 = H.globalValue("HermesInternal");
          r2 = r1.concat;
          r1 = "/models";
          r2 = Reflect.apply(r2, r4, [r3, r1]);
          r1 = [];
          r1[0] = r2;
          return r1;
        }
        r1 = globalThis;
        r1 = H.globalValue("HermesInternal");
        r2 = r1.concat;
        r1 = "/models";
        r2 = Reflect.apply(r2, r4, [r3, r1]);
        r1 = [];
        r1[0] = r2;
        return r1;
      }
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r2 = r1.concat;
      r1 = "/v1/models";
      r2 = Reflect.apply(r2, r4, [r3, r1]);
      r1 = [];
      r1[0] = r2;
      return r1;
    }, env);
  }

  // F14639 · protocolHeaders
  function make14639(env) {
    return H.capture(function protocolHeaders(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arguments[2];
      r0 = void 0;
      if (!(!(r3 === r0))) {
        r3 = {};
      }
      r4 = arg2;
      r2 = "";
      if (!(!(typeof r4 === "string"))) {
        r1 = r4.trim;
        r2 = Reflect.apply(r1, r4, []);
      }
      r1 = r3.stream;
      r4 = "application/json";
      if (r1) {
        r4 = "text/event-stream";
      }
      r5 = arg1;
      r1 = {"content-type": "application/json", accept: null};
      r1.accept = r4;
      r4 = "anthropic";
      if (!(r5 === r4)) {
        r4 = "gemini";
        if (!(r5 === r4)) {
          if (r2) {
            r4 = globalThis;
            r4 = H.globalValue("HermesInternal");
            r5 = r4.concat;
            r4 = "Bearer ";
            r4 = Reflect.apply(r5, r4, [r2]);
            r1.authorization = r4;
          }
          r4 = r3.sessionId;
          if (r4) {
            r4 = env;
            r5 = r4[0];
            r4 = r4[1];
            r4 = r4[0];
            r4 = Reflect.apply(r5, r0, [r4]);
            r4 = r4.OPCODE_SESSION_HEADER;
            r3 = r3.sessionId;
            r1[r4] = r3;
          }
          return r1;
        }
        if (r2) {
          r1["x-goog-api-key"] = r2;
        }
        return r1;
      }
      r3 = "2023-06-01";
      r1["anthropic-version"] = r3;
      if (r2) {
        r1["x-api-key"] = r2;
      }
      return r1;
    }, env);
  }

  // F14640 · protocolStreamBody
  function make14640(env) {
    return H.capture(function protocolStreamBody(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r1 = env;
      r8 = arg1;
      r2 = arg2;
      r6 = r2.model;
      r5 = r2.messages;
      r4 = r2.maxTokens;
      r3 = r2.tools;
      r7 = r5.filter;
      r0 = void 0;
      r2 = make25385(r0);
      r9 = Reflect.apply(r7, r5, [r2]);
      r7 = r9.map;
      r2 = make25386(r0);
      r9 = Reflect.apply(r7, r9, [r2]);
      r7 = r9.filter;
      r2 = globalThis;
      r2 = H.globalValue("Boolean");
      r9 = Reflect.apply(r7, r9, [r2]);
      r7 = r9.join;
      r2 = "\n";
      r2 = Reflect.apply(r7, r9, [r2]);
      r7 = "anthropic";
      if (!(r8 === r7)) {
        r7 = "responses";
        if (!(r8 === r7)) {
          r7 = r1[10];
          r15 = void 0;
          r14 = r6;
          r13 = r5;
          r12 = r2;
          r11 = r4;
          r10 = r3;
          r7 = Reflect.apply(r7, r15, [r14, r13, r12, r11, r10]);
          return r7;
        }
        r7 = r1[9];
        r15 = void 0;
        r14 = r6;
        r13 = r5;
        r12 = r2;
        r11 = r4;
        r10 = r3;
        r7 = Reflect.apply(r7, r15, [r14, r13, r12, r11, r10]);
        return r7;
      }
      r1 = r1[8];
      r15 = void 0;
      r14 = r6;
      r13 = r5;
      r12 = r2;
      r11 = r4;
      r10 = r3;
      r1 = Reflect.apply(r1, r15, [r14, r13, r12, r11, r10]);
      return r1;
    }, env);
  }

  // F14641 · anthropicBody
  function make14641(env) {
    return H.capture(function anthropicBody(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r19 = env;
              r5 = void 0;
              r18 = void 0;
              r17 = void 0;
              r16 = void 0;
              r15 = void 0;
              r14 = void 0;
              r13 = void 0;
              r12 = void 0;
              r3 = [];
              r11 = arg2;
              r1 = H.begin(r11);
              r10 = "user";
              r9 = 1;
              r8 = "";
              r7 = null;
              r6 = "assistant";
              r4 = 0;
              r2 = "tool";
              r0 = "system";
            case 56:
              handler = -1;
              r20 = r11;
              step = H.next(r1); if (step) { r20 = step.value; } else { r1 = r20 = void 0; };
              r21 = r1;
              if (r21 === r5) { block = 698; continue; }
              handler = 691;
              r18 = r20;
              r20 = r20.role;
              if (r20 === r0) { block = 686; continue; }
              r20 = r18;
              r20 = r20.role;
              if (r20 === r2) { block = 511; continue; }
              r15 = [];
              r21 = r19[2];
              r20 = r18;
              r20 = r20.content;
              r20 = Reflect.apply(r21, r5, [r20]);
              r14 = r20;
              if (!r20) { block = 160; continue; }
              r22 = r15;
              r21 = r22.push;
              r20 = {type: "text", text: null};
              r23 = r14;
              r20.text = r23;
              r20 = Reflect.apply(r21, r22, [r20]);
            case 160:
              handler = 691;
              r21 = r19[4];
              r20 = r18;
              r20 = r20.content;
              r22 = Reflect.apply(r21, r5, [r20]);
              r20 = r22;
              r21 = H.begin(r20);
            case 183:
              handler = 691;
              r22 = r20;
              step = H.next(r21); if (step) { r22 = step.value; } else { r21 = r22 = void 0; };
              r23 = r21;
              if (r23 === r5) { block = 331; continue; }
              handler = 324;
              r22 = r22.image_url;
              r23 = r22.url;
              r22 = r23.trim;
              r23 = Reflect.apply(r22, r23, []);
              r13 = r23;
              r22 = r19[3];
              r22 = Reflect.apply(r22, r5, [r23]);
              r12 = r22;
              r24 = r15;
              r23 = r24.push;
              if (r22) { block = 265; continue; }
              r25 = {type: "url", url: null};
              r22 = r13;
              r25.url = r22;
              block = 300; continue;
            case 265:
              handler = 324;
              r22 = {type: "base64", media_type: null, data: null};
              r26 = r12;
              r27 = r26.mime;
              r22.media_type = r27;
              r26 = r26.data;
              r22.data = r26;
              r25 = r22;
            case 300:
              handler = 324;
              r22 = {type: "image", source: null};
              r22.source = r25;
              r22 = Reflect.apply(r23, r24, [r22]);
              block = 183; continue;
            case 324:
              handler = 691;
              r20 = caught;
              H.close(r21, true);
              throw r20;
            case 331:
              handler = 691;
              r20 = r18;
              r22 = r20.tool_calls;
              if (!(r22 == r7)) { block = 348; continue; }
              r22 = [];
            case 348:
              handler = 691;
              r20 = r22;
              r21 = H.begin(r20);
            case 354:
              handler = 691;
              r22 = r20;
              step = H.next(r21); if (step) { r25 = step.value; } else { r21 = r25 = void 0; };
              r22 = r21;
              if (r22 === r5) { block = 449; continue; }
              handler = 442;
              r24 = r15;
              r23 = r24.push;
              r22 = {type: "tool_use", id: null, name: null, input: null};
              r26 = r25.id;
              r22.id = r26;
              r26 = r25.function;
              r26 = r26.name;
              r22.name = r26;
              r26 = r19[5];
              r25 = r25.function;
              r25 = r25.arguments;
              r25 = Reflect.apply(r26, r5, [r25]);
              r22.input = r25;
              r22 = Reflect.apply(r23, r24, [r22]);
              block = 354; continue;
            case 442:
              handler = 691;
              r20 = caught;
              H.close(r21, true);
              throw r20;
            case 449:
              handler = 691;
              r20 = r15;
              r20 = r20.length;
              if (!(r20 > r4)) { block = 506; continue; }
              r21 = r3.push;
              r20 = r18;
              r20 = r20.role;
              r22 = r10;
              if (!(r20 === r6)) { block = 484; continue; }
              r22 = r6;
            case 484:
              handler = 691;
              r20 = {role: null, content: null};
              r20.role = r22;
              r22 = r15;
              r20.content = r22;
              r20 = Reflect.apply(r21, r3, [r20]);
            case 506:
              handler = 691;
              block = 56; continue;
            case 511:
              handler = 691;
              r20 = r18;
              r21 = r20.tool_call_id;
              if (!(r21 == r7)) { block = 527; continue; }
              r21 = r8;
            case 527:
              handler = 691;
              r20 = {type: "tool_result", tool_use_id: null, content: null};
              r20.tool_use_id = r21;
              r22 = r19[2];
              r21 = r18;
              r21 = r21.content;
              r21 = Reflect.apply(r22, r5, [r21]);
              r20.content = r21;
              r17 = r20;
              r20 = r3.length;
              r20 = r20 - r9;
              r20 = r3[r20];
              r16 = r20;
              if (!r20) { block = 623; continue; }
              r20 = r16;
              r20 = r20.role;
              if (!(r20 === r10)) { block = 623; continue; }
              r20 = r16;
              r22 = r20.content;
              r21 = r22.every;
              r20 = make25387(r5);
              r20 = Reflect.apply(r21, r22, [r20]);
              if (r20) { block = 660; continue; }
            case 623:
              handler = 691;
              r21 = r3.push;
              r20 = {role: "user", content: null};
              r23 = r17;
              r22 = [];
              r22[0] = r23;
              r20.content = r22;
              r20 = Reflect.apply(r21, r3, [r20]);
              block = 681; continue;
            case 660:
              handler = 691;
              r20 = r16;
              r22 = r20.content;
              r21 = r22.push;
              r20 = r17;
              r20 = Reflect.apply(r21, r22, [r20]);
            case 681:
              handler = 691;
              block = 56; continue;
            case 686:
              handler = 691;
              block = 56; continue;
            case 691:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 698:
              handler = -1;
              r6 = arg1;
              r7 = arg4;
              r0 = globalThis;
              r2 = H.globalValue("JSON");
              r1 = r2.stringify;
              r0 = {model: null, max_tokens: null, stream: true};
              r0.model = r6;
              r9 = 4096;
              r6 = r9;
              if (!r7) { block = 756; continue; }
              r8 = r7 > r4;
              r6 = r9;
              if (!r8) { block = 756; continue; }
              r6 = r7;
            case 756:
              handler = -1;
              r8 = arg3;
              r0.max_tokens = r6;
              if (r8) { block = 770; continue; }
              r6 = {};
              block = 783; continue;
            case 770:
              handler = -1;
              r7 = {system: null};
              r7.system = r8;
              r6 = r7;
            case 783:
              handler = -1;
              r7 = arg5;
              r29 = r0;
              r28 = r6;
              r6 = H.spread(r29, r28);
              H.own(r0, "messages", r3);
              if (!r7) { block = 814; continue; }
              r3 = r7.length;
              if (r3 > r4) { block = 818; continue; }
            case 814:
              handler = -1;
              r3 = {};
              block = 860; continue;
            case 818:
              handler = -1;
              r4 = {tools: null, tool_choice: null};
              r6 = r7.map;
              r5 = make25388(r5);
              r5 = Reflect.apply(r6, r7, [r5]);
              r4.tools = r5;
              r5 = {type: "auto"};
              r4.tool_choice = r5;
              r3 = r4;
            case 860:
              handler = -1;
              r29 = r0;
              r28 = r3;
              r3 = H.spread(r29, r28);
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

  // F14642 · responsesBody
  function make14642(env) {
    return H.capture(function responsesBody(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r16 = env;
              r5 = void 0;
              r15 = void 0;
              r14 = void 0;
              r13 = void 0;
              r12 = void 0;
              r11 = void 0;
              r3 = [];
              r10 = arg2;
              r1 = H.begin(r10);
              r9 = "";
              r8 = null;
              r4 = 0;
              r7 = "{}";
              r6 = "user";
              r2 = "tool";
              r0 = "system";
            case 51:
              handler = -1;
              r17 = r10;
              step = H.next(r1); if (step) { r17 = step.value; } else { r1 = r17 = void 0; };
              r18 = r1;
              if (r18 === r5) { block = 584; continue; }
              handler = 577;
              r15 = r17;
              r17 = r17.role;
              if (r17 === r0) { block = 572; continue; }
              r17 = r15;
              r17 = r17.role;
              if (r17 === r2) { block = 506; continue; }
              r17 = r15;
              r17 = r17.role;
              if (r17 === r6) { block = 280; continue; }
              r18 = r16[2];
              r17 = r15;
              r17 = r17.content;
              r17 = Reflect.apply(r18, r5, [r17]);
              r11 = r17;
              if (!r17) { block = 163; continue; }
              r18 = r3.push;
              r17 = {role: "assistant", content: null};
              r19 = r11;
              r17.content = r19;
              r17 = Reflect.apply(r18, r3, [r17]);
            case 163:
              handler = 577;
              r17 = r15;
              r19 = r17.tool_calls;
              if (!(r19 == r8)) { block = 180; continue; }
              r19 = [];
            case 180:
              handler = 577;
              r17 = r19;
              r18 = H.begin(r17);
            case 186:
              handler = 577;
              r19 = r17;
              step = H.next(r18); if (step) { r21 = step.value; } else { r18 = r21 = void 0; };
              r19 = r18;
              if (r19 === r5) { block = 275; continue; }
              handler = 268;
              r20 = r3.push;
              r19 = {type: "function_call", call_id: null, name: null, arguments: null};
              r22 = r21.id;
              r19.call_id = r22;
              r22 = r21.function;
              r22 = r22.name;
              r19.name = r22;
              r21 = r21.function;
              r21 = r21.arguments;
              if (r21) { block = 257; continue; }
              r21 = r7;
            case 257:
              handler = 268;
              r19.arguments = r21;
              r19 = Reflect.apply(r20, r3, [r19]);
              block = 186; continue;
            case 268:
              handler = 577;
              r17 = caught;
              H.close(r18, true);
              throw r17;
            case 275:
              handler = 577;
              block = 51; continue;
            case 280:
              handler = 577;
              r19 = r16[4];
              r18 = r15;
              r17 = r18.content;
              r17 = Reflect.apply(r19, r5, [r17]);
              r14 = r17;
              r19 = r16[2];
              r18 = r18.content;
              r13 = Reflect.apply(r19, r5, [r18]);
              r17 = r17.length;
              if (r17 > r4) { block = 355; continue; }
              r18 = r3.push;
              r17 = {role: "user", content: null};
              r19 = r13;
              r17.content = r19;
              r17 = Reflect.apply(r18, r3, [r17]);
              block = 501; continue;
            case 355:
              handler = 577;
              r12 = [];
              r17 = r13;
              if (!r17) { block = 395; continue; }
              r19 = r12;
              r18 = r19.push;
              r17 = {type: "input_text", text: null};
              r20 = r13;
              r17.text = r20;
              r17 = Reflect.apply(r18, r19, [r17]);
            case 395:
              handler = 577;
              r19 = r14;
              r17 = r19;
              r18 = H.begin(r17);
            case 404:
              handler = 577;
              r19 = r17;
              step = H.next(r18); if (step) { r22 = step.value; } else { r18 = r22 = void 0; };
              r19 = r18;
              if (r19 === r5) { block = 474; continue; }
              handler = 467;
              r21 = r12;
              r20 = r21.push;
              r19 = {type: "input_image", image_url: null};
              r22 = r22.image_url;
              r23 = r22.url;
              r22 = r23.trim;
              r22 = Reflect.apply(r22, r23, []);
              r19.image_url = r22;
              r19 = Reflect.apply(r20, r21, [r19]);
              block = 404; continue;
            case 467:
              handler = 577;
              r17 = caught;
              H.close(r18, true);
              throw r17;
            case 474:
              handler = 577;
              r18 = r3.push;
              r17 = {role: "user", content: null};
              r19 = r12;
              r17.content = r19;
              r17 = Reflect.apply(r18, r3, [r17]);
            case 501:
              handler = 577;
              block = 51; continue;
            case 506:
              handler = 577;
              r18 = r3.push;
              r17 = r15;
              r19 = r17.tool_call_id;
              if (!(r19 == r8)) { block = 527; continue; }
              r19 = r9;
            case 527:
              handler = 577;
              r17 = {type: "function_call_output", call_id: null, output: null};
              r17.call_id = r19;
              r20 = r16[2];
              r19 = r15;
              r19 = r19.content;
              r19 = Reflect.apply(r20, r5, [r19]);
              r17.output = r19;
              r17 = Reflect.apply(r18, r3, [r17]);
              block = 51; continue;
            case 572:
              handler = 577;
              block = 51; continue;
            case 577:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 584:
              handler = -1;
              r6 = arg1;
              r8 = arg3;
              r0 = globalThis;
              r2 = H.globalValue("JSON");
              r1 = r2.stringify;
              r0 = {model: null, stream: true};
              r0.model = r6;
              if (r8) { block = 620; continue; }
              r6 = {};
              block = 633; continue;
            case 620:
              handler = -1;
              r7 = {instructions: null};
              r7.instructions = r8;
              r6 = r7;
            case 633:
              handler = -1;
              r8 = arg4;
              r25 = r0;
              r24 = r6;
              r6 = H.spread(r25, r24);
              if (r8) { block = 653; continue; }
              r6 = {};
              block = 666; continue;
            case 653:
              handler = -1;
              r7 = {max_output_tokens: null};
              r7.max_output_tokens = r8;
              r6 = r7;
            case 666:
              handler = -1;
              r7 = arg5;
              r25 = r0;
              r24 = r6;
              r6 = H.spread(r25, r24);
              H.own(r0, "input", r3);
              if (!r7) { block = 697; continue; }
              r3 = r7.length;
              if (r3 > r4) { block = 701; continue; }
            case 697:
              handler = -1;
              r3 = {};
              block = 733; continue;
            case 701:
              handler = -1;
              r4 = {tools: null, tool_choice: "auto"};
              r6 = r7.map;
              r5 = make25389(r5);
              r5 = Reflect.apply(r6, r7, [r5]);
              r4.tools = r5;
              r3 = r4;
            case 733:
              handler = -1;
              r25 = r0;
              r24 = r3;
              r3 = H.spread(r25, r24);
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

  // F14643 · geminiBody
  function make14643(env) {
    return H.capture(function geminiBody(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = env;
              r1 = arg2;
              r14 = void 0;
              r25 = void 0;
              r24 = void 0;
              r23 = void 0;
              r22 = void 0;
              r21 = void 0;
              r20 = void 0;
              r19 = void 0;
              r18 = void 0;
              r17 = void 0;
              r16 = void 0;
              r15 = void 0;
              r0 = globalThis;
              r2 = H.globalValue("Map");
              r3 = void 0;
              r37 = r3;
              r2 = Reflect.construct(r2, []);
              r13 = H.isObject(r2) ? r2 : r3;
              r2 = r1;
              r3 = H.begin(r2);
              r12 = null;
            case 61:
              handler = -1;
              r4 = r2;
              step = H.next(r3); if (step) { r4 = step.value; } else { r3 = r4 = void 0; };
              r5 = r3;
              if (r5 === r14) { block = 154; continue; }
              handler = 147;
              r7 = r4.tool_calls;
              if (!(r7 == r12)) { block = 89; continue; }
              r7 = [];
            case 89:
              handler = 147;
              r4 = r7;
              r5 = H.begin(r4);
            case 95:
              handler = 147;
              r7 = r4;
              step = H.next(r5); if (step) { r7 = step.value; } else { r5 = r7 = void 0; };
              r8 = r5;
              if (r8 === r14) { block = 145; continue; }
              handler = 138;
              r9 = r13.set;
              r8 = r7.id;
              r7 = r7.function;
              r7 = r7.name;
              r7 = Reflect.apply(r9, r13, [r8, r7]);
              block = 95; continue;
            case 138:
              handler = 147;
              r4 = caught;
              H.close(r5, true);
              throw r4;
            case 145:
              handler = 147;
              block = 61; continue;
            case 147:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 154:
              handler = -1;
              r3 = [];
              r11 = r1;
              r2 = H.begin(r11);
              r10 = "user";
              r9 = 1;
              r8 = "local-tool-";
              r7 = "";
              r5 = 0;
              r4 = "tool";
              r1 = "system";
            case 191:
              handler = -1;
              r26 = r11;
              step = H.next(r2); if (step) { r26 = step.value; } else { r2 = r26 = void 0; };
              r27 = r2;
              if (r27 === r14) { block = 1061; continue; }
              handler = 1054;
              r25 = r26;
              r26 = r26.role;
              if (r26 === r1) { block = 1049; continue; }
              r26 = r25;
              r26 = r26.role;
              if (r26 === r4) { block = 778; continue; }
              r26 = r25;
              r26 = r26.role;
              if (r26 === r10) { block = 542; continue; }
              r26 = r25;
              r27 = r26.providerRaw;
              r28 = r27 == r12;
              r26 = void 0;
              if (r28) { block = 277; continue; }
              r26 = r27.geminiParts;
            case 277:
              handler = 1054;
              r17 = r26;
              if (!r26) { block = 298; continue; }
              r26 = r17;
              r26 = r26.length;
              if (r26 > r5) { block = 510; continue; }
            case 298:
              handler = 1054;
              r16 = [];
              r27 = r6[2];
              r26 = r25;
              r26 = r26.content;
              r26 = Reflect.apply(r27, r14, [r26]);
              r15 = r26;
              if (!r26) { block = 351; continue; }
              r28 = r16;
              r27 = r28.push;
              r26 = {text: null};
              r29 = r15;
              r26.text = r29;
              r26 = Reflect.apply(r27, r28, [r26]);
            case 351:
              handler = 1054;
              r26 = r25;
              r28 = r26.tool_calls;
              if (!(r28 == r12)) { block = 368; continue; }
              r28 = [];
            case 368:
              handler = 1054;
              r26 = r28;
              r27 = H.begin(r26);
            case 374:
              handler = 1054;
              r28 = r26;
              step = H.next(r27); if (step) { r32 = step.value; } else { r27 = r32 = void 0; };
              r28 = r27;
              if (r28 === r14) { block = 466; continue; }
              handler = 459;
              r30 = r16;
              r29 = r30.push;
              r28 = {functionCall: null};
              r31 = {name: null, args: null};
              r33 = r32.function;
              r33 = r33.name;
              r31.name = r33;
              r33 = r6[5];
              r32 = r32.function;
              r32 = r32.arguments;
              r32 = Reflect.apply(r33, r14, [r32]);
              r31.args = r32;
              r28.functionCall = r31;
              r28 = Reflect.apply(r29, r30, [r28]);
              block = 374; continue;
            case 459:
              handler = 1054;
              r26 = caught;
              H.close(r27, true);
              throw r26;
            case 466:
              handler = 1054;
              r26 = r16;
              r26 = r26.length;
              if (!(r26 > r5)) { block = 505; continue; }
              r27 = r3.push;
              r26 = {role: "model", parts: null};
              r28 = r16;
              r26.parts = r28;
              r26 = Reflect.apply(r27, r3, [r26]);
            case 505:
              handler = 1054;
              block = 191; continue;
            case 510:
              handler = 1054;
              r27 = r3.push;
              r26 = {role: "model", parts: null};
              r28 = r17;
              r26.parts = r28;
              r26 = Reflect.apply(r27, r3, [r26]);
              block = 191; continue;
            case 542:
              handler = 1054;
              r28 = {text: null};
              r29 = r6[2];
              r26 = r25;
              r27 = r26.content;
              r27 = Reflect.apply(r29, r14, [r27]);
              r28.text = r27;
              r27 = [];
              r27[0] = r28;
              r20 = r27;
              r27 = r6[4];
              r26 = r26.content;
              r28 = Reflect.apply(r27, r14, [r26]);
              r26 = r28;
              r27 = H.begin(r26);
            case 600:
              handler = 1054;
              r28 = r26;
              step = H.next(r27); if (step) { r28 = step.value; } else { r27 = r28 = void 0; };
              r29 = r27;
              if (r29 === r14) { block = 746; continue; }
              handler = 739;
              r28 = r28.image_url;
              r29 = r28.url;
              r28 = r29.trim;
              r29 = Reflect.apply(r28, r29, []);
              r19 = r29;
              r28 = r6[3];
              r28 = Reflect.apply(r28, r14, [r29]);
              r18 = r28;
              r30 = r20;
              r29 = r30.push;
              if (r28) { block = 688; continue; }
              r28 = {file_data: null};
              r31 = {file_uri: null};
              r32 = r19;
              r31.file_uri = r32;
              r28.file_data = r31;
              block = 729; continue;
            case 688:
              handler = 739;
              r31 = {inline_data: null};
              r32 = {mime_type: null, data: null};
              r33 = r18;
              r34 = r33.mime;
              r32.mime_type = r34;
              r33 = r33.data;
              r32.data = r33;
              r31.inline_data = r32;
              r28 = r31;
            case 729:
              handler = 739;
              r28 = Reflect.apply(r29, r30, [r28]);
              block = 600; continue;
            case 739:
              handler = 1054;
              r26 = caught;
              H.close(r27, true);
              throw r26;
            case 746:
              handler = 1054;
              r27 = r3.push;
              r26 = {role: "user", parts: null};
              r28 = r20;
              r26.parts = r28;
              r26 = Reflect.apply(r27, r3, [r26]);
              block = 191; continue;
            case 778:
              handler = 1054;
              r27 = r13.get;
              r26 = r25;
              r26 = r26.tool_call_id;
              if (!(r26 == r12)) { block = 799; continue; }
              r26 = r7;
            case 799:
              handler = 1054;
              r26 = Reflect.apply(r27, r13, [r26]);
              if (!(r26 == r12)) { block = 811; continue; }
              r26 = r7;
            case 811:
              handler = 1054;
              r24 = r26;
              r26 = r25;
              r26 = r26.tool_call_id;
              if (!(r26 == r12)) { block = 830; continue; }
              r26 = r7;
            case 830:
              handler = 1054;
              r23 = r26;
              if (!r26) { block = 867; continue; }
              r27 = r23;
              r26 = r27.startsWith;
              r26 = Reflect.apply(r26, r27, [r8]);
              if (r26) { block = 867; continue; }
              r28 = {id: null};
              r26 = r23;
              r28.id = r26;
              block = 869; continue;
            case 867:
              handler = 1054;
              r28 = {};
            case 869:
              handler = 1054;
              r26 = {functionResponse: null};
              r27 = {};
              r36 = r27;
              r35 = r28;
              r28 = H.spread(r36, r35);
              r28 = r24;
              H.own(r27, "name", r28);
              r29 = r6[6];
              r28 = r25;
              r28 = r28.content;
              r28 = Reflect.apply(r29, r14, [r28]);
              H.own(r27, "response", r28);
              r26.functionResponse = r27;
              r22 = r26;
              r26 = r3.length;
              r26 = r26 - r9;
              r26 = r3[r26];
              r21 = r26;
              if (!r26) { block = 985; continue; }
              r26 = r21;
              r26 = r26.role;
              if (!(r26 === r10)) { block = 985; continue; }
              r26 = r21;
              r28 = r26.parts;
              r27 = r28.every;
              r26 = make25390(r14);
              r26 = Reflect.apply(r27, r28, [r26]);
              if (r26) { block = 1022; continue; }
            case 985:
              handler = 1054;
              r27 = r3.push;
              r26 = {role: "user", parts: null};
              r29 = r22;
              r28 = [];
              r28[0] = r29;
              r26.parts = r28;
              r26 = Reflect.apply(r27, r3, [r26]);
              block = 1044; continue;
            case 1022:
              handler = 1054;
              r26 = r21;
              r28 = r26.parts;
              r27 = r28.push;
              r26 = r22;
              r26 = Reflect.apply(r27, r28, [r26]);
            case 1044:
              handler = 1054;
              block = 191; continue;
            case 1049:
              handler = 1054;
              block = 191; continue;
            case 1054:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 1061:
              handler = -1;
              r8 = arg3;
              r2 = H.globalValue("JSON");
              r1 = r2.stringify;
              if (r8) { block = 1082; continue; }
              r4 = {};
              block = 1123; continue;
            case 1082:
              handler = -1;
              r0 = {systemInstruction: null};
              r7 = {parts: null};
              r9 = {text: null};
              r9.text = r8;
              r8 = [];
              r8[0] = r9;
              r7.parts = r8;
              r0.systemInstruction = r7;
              r4 = r0;
            case 1123:
              handler = -1;
              r9 = arg5;
              r0 = {};
              r36 = r0;
              r35 = r4;
              r4 = H.spread(r36, r35);
              H.own(r0, "contents", r3);
              if (!r9) { block = 1156; continue; }
              r3 = r9.length;
              if (r3 > r5) { block = 1160; continue; }
            case 1156:
              handler = -1;
              r4 = {};
              block = 1230; continue;
            case 1160:
              handler = -1;
              r3 = {tools: null, toolConfig: null};
              r7 = {functionDeclarations: null};
              r8 = r9.map;
              r6 = make25391(r6);
              r6 = Reflect.apply(r8, r9, [r6]);
              r7.functionDeclarations = r6;
              r6 = [];
              r6[0] = r7;
              r3.tools = r6;
              r6 = {functionCallingConfig: null};
              r7 = {mode: "AUTO"};
              r6.functionCallingConfig = r7;
              r3.toolConfig = r6;
              r4 = r3;
            case 1230:
              handler = -1;
              r3 = arg4;
              r36 = r0;
              r35 = r4;
              r4 = H.spread(r36, r35);
              r6 = 4096;
              r4 = r6;
              if (!r3) { block = 1268; continue; }
              r5 = r3 > r5;
              r4 = r6;
              if (!r5) { block = 1268; continue; }
              r4 = r3;
            case 1268:
              handler = -1;
              r3 = {maxOutputTokens: null};
              r3.maxOutputTokens = r4;
              H.own(r0, "generationConfig", r3);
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

  // F14644 · parseProtocolStreamEvent
  function make14644(env) {
    return H.capture(function parseProtocolStreamEvent(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = void 0;
              r1 = void 0;
              r0 = {done: false, text: "", thinking: ""};
              handler = 125;
              r5 = arg2;
              r2 = globalThis;
              r4 = H.globalValue("JSON");
              r2 = r4.parse;
              r1 = Reflect.apply(r2, r4, [r5]);
              handler = -1;
              r2 = r1;
              if (!r2) { block = 123; continue; }
              r2 = r1;
              if (!(typeof r2 === "object")) { block = 123; continue; }
              r2 = env;
              r5 = arg1;
              r4 = "anthropic";
              if (r5 === r4) { block = 112; continue; }
              r4 = "responses";
              if (r5 === r4) { block = 98; continue; }
              r4 = "gemini";
              if (r5 === r4) { block = 84; continue; }
              return r0;
            case 84:
              handler = -1;
              r5 = r2[14];
              r4 = r1;
              r4 = Reflect.apply(r5, r3, [r4]);
              return r4;
            case 98:
              handler = -1;
              r5 = r2[13];
              r4 = r1;
              r4 = Reflect.apply(r5, r3, [r4]);
              return r4;
            case 112:
              handler = -1;
              r2 = r2[11];
              r1 = Reflect.apply(r2, r3, [r1]);
              return r1;
            case 123:
              handler = -1;
              return r0;
            case 125:
              handler = -1;
              r1 = caught;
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

  // F14645 · parseAnthropicEvent
  function make14645(env) {
    return H.capture(function parseAnthropicEvent(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            r3 = r5.type;
            r7 = "";
            r6 = r7;
            if (!(typeof r3 === "string")) { block = 28; continue; }
            r6 = r5.type;
          case 28:
            r3 = "message_stop";
            if (r6 === r3) { block = 904; continue; }
            r3 = "content_block_start";
            if (r6 === r3) { block = 519; continue; }
            r3 = "content_block_delta";
            if (r6 === r3) { block = 246; continue; }
            r4 = env;
            r3 = "message_start";
            if (r6 === r3) { block = 197; continue; }
            r3 = "message_delta";
            if (r6 === r3) { block = 164; continue; }
            r3 = "error";
            if (r6 === r3) { block = 110; continue; }
            r3 = {done: false, text: "", thinking: ""};
            return r3;
          case 110:
            r6 = r5.error;
            r1 = null;
            r1 = r6 == r1;
            r3 = void 0;
            if (r1) { block = 131; continue; }
            r3 = r6.message;
          case 131:
            r6 = "anthropic-error";
            if (!(typeof r3 === "string")) { block = 148; continue; }
            r6 = r3;
          case 148:
            r3 = {done: false, text: "", thinking: "", error: null};
            r3.error = r6;
            return r3;
          case 164:
            r3 = {done: false, text: "", thinking: "", usage: null};
            r8 = r4[12];
            r6 = r5.usage;
            r1 = void 0;
            r6 = Reflect.apply(r8, r1, [r6]);
            r3.usage = r6;
            return r3;
          case 197:
            r3 = r5.message;
            r1 = null;
            r2 = r3 == r1;
            r1 = void 0;
            r6 = void 0;
            if (r2) { block = 221; continue; }
            r6 = r3.usage;
          case 221:
            r3 = {done: false, text: "", thinking: "", usage: null};
            r4 = r4[12];
            r4 = Reflect.apply(r4, r1, [r6]);
            r3.usage = r4;
            return r3;
          case 246:
            r3 = r5.index;
            r6 = void 0;
            if (!(typeof r3 === "number")) { block = 287; continue; }
            r4 = globalThis;
            r8 = H.globalValue("Number");
            r4 = r8.isFinite;
            r4 = Reflect.apply(r4, r8, [r3]);
            r6 = void 0;
            if (!r4) { block = 287; continue; }
            r6 = r3;
          case 287:
            r1 = null;
            if (!(r6 == r1)) { block = 295; continue; }
            r6 = 0;
          case 295:
            r3 = r5.delta;
            if (!r3) { block = 318; continue; }
            r3 = r5.delta;
            if (typeof r3 === "object") { block = 322; continue; }
          case 318:
            r4 = {};
            block = 328; continue;
          case 322:
            r4 = r5.delta;
          case 328:
            r3 = r4.type;
            r8 = r7;
            if (!(typeof r3 === "string")) { block = 349; continue; }
            r8 = r4.type;
          case 349:
            r3 = "text_delta";
            if (!(r8 === r3)) { block = 372; continue; }
            r3 = r4.text;
            if (typeof r3 === "string") { block = 498; continue; }
          case 372:
            r3 = "thinking_delta";
            if (!(r8 === r3)) { block = 396; continue; }
            r3 = r4.thinking;
            if (typeof r3 === "string") { block = 476; continue; }
          case 396:
            r3 = "input_json_delta";
            if (!(r8 === r3)) { block = 420; continue; }
            r3 = r4.partial_json;
            if (typeof r3 === "string") { block = 432; continue; }
          case 420:
            r3 = {done: false, text: "", thinking: ""};
            return r3;
          case 432:
            r3 = {done: false, text: "", thinking: "", toolCallDeltas: null};
            r8 = {index: null, arguments: null};
            r8.index = r6;
            r6 = r4.partial_json;
            r8.arguments = r6;
            r6 = [];
            r6[0] = r8;
            r3.toolCallDeltas = r6;
            return r3;
          case 476:
            r3 = {done: false, text: "", thinking: null};
            r6 = r4.thinking;
            r3.thinking = r6;
            return r3;
          case 498:
            r3 = {done: false, text: null, thinking: ""};
            r4 = r4.text;
            r3.text = r4;
            return r3;
          case 519:
            r4 = r5.index;
            r3 = void 0;
            if (!(typeof r4 === "number")) { block = 560; continue; }
            r8 = globalThis;
            r9 = H.globalValue("Number");
            r8 = r9.isFinite;
            r8 = Reflect.apply(r8, r9, [r4]);
            r3 = void 0;
            if (!r8) { block = 560; continue; }
            r3 = r4;
          case 560:
            r1 = null;
            if (!(r3 == r1)) { block = 568; continue; }
            r3 = 0;
          case 568:
            r4 = r5.content_block;
            if (!r4) { block = 591; continue; }
            r4 = r5.content_block;
            if (typeof r4 === "object") { block = 595; continue; }
          case 591:
            r4 = {};
            block = 601; continue;
          case 595:
            r4 = r5.content_block;
          case 601:
            r8 = r4.type;
            r5 = "tool_use";
            if (r8 === r5) { block = 628; continue; }
            r5 = {done: false, text: "", thinking: ""};
            return r5;
          case 628:
            r5 = r4.id;
            r8 = r7;
            if (!(typeof r5 === "string")) { block = 649; continue; }
            r8 = r4.id;
          case 649:
            r5 = r4.name;
            if (!(typeof r5 === "string")) { block = 667; continue; }
            r7 = r4.name;
          case 667:
            r5 = r4.input;
            if (!r5) { block = 725; continue; }
            r5 = r4.input;
            if (!(typeof r5 === "object")) { block = 725; continue; }
            r5 = globalThis;
            r10 = H.globalValue("Array");
            r9 = r10.isArray;
            r5 = r4.input;
            r5 = Reflect.apply(r9, r10, [r5]);
            if (r5) { block = 725; continue; }
            r5 = r4.input;
            block = 727; continue;
          case 725:
            r5 = {};
          case 727:
            r4 = globalThis;
            r10 = H.globalValue("Object");
            r9 = r10.keys;
            r9 = Reflect.apply(r9, r10, [r5]);
            r9 = r9.length;
            r0 = 0;
            r1 = r9 > r0;
            r9 = r5;
            r6 = void 0;
            if (!r1) { block = 780; continue; }
            r5 = H.globalValue("JSON");
            r4 = r5.stringify;
            r6 = Reflect.apply(r4, r5, [r9]);
          case 780:
            r5 = {index: null};
            r5.index = r3;
            if (r8) { block = 797; continue; }
            r3 = {};
            block = 810; continue;
          case 797:
            r4 = {id: null};
            r4.id = r8;
            r3 = r4;
          case 810:
            r12 = r5;
            r11 = r3;
            r3 = H.spread(r12, r11);
            if (r7) { block = 827; continue; }
            r3 = {};
            block = 840; continue;
          case 827:
            r4 = {name: null};
            r4.name = r7;
            r3 = r4;
          case 840:
            r12 = r5;
            r11 = r3;
            r3 = H.spread(r12, r11);
            if (r6) { block = 857; continue; }
            r4 = {};
            block = 870; continue;
          case 857:
            r3 = {arguments: null, argumentsFull: true};
            r3.arguments = r6;
            r4 = r3;
          case 870:
            r3 = {done: false, text: "", thinking: "", toolCallDeltas: null};
            r12 = r5;
            r11 = r4;
            r4 = H.spread(r12, r11);
            r4 = [];
            r4[0] = r5;
            r3.toolCallDeltas = r4;
            return r3;
          case 904:
            r3 = {done: true, text: "", thinking: ""};
            return r3;
        }
      }
    }, env);
  }

  // F14646 · anthropicUsage
  function make14646(env) {
    return H.capture(function anthropicUsage(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = arg1;
      r0 = void 0;
      if (!(r1)) {
        return r0;
      }
      r2 = r1.input_tokens;
      r4 = void 0;
      if (!(!(typeof r2 === "number"))) {
        r3 = globalThis;
        r5 = H.globalValue("Number");
        r3 = r5.isFinite;
        r3 = Reflect.apply(r3, r5, [r2]);
        r4 = void 0;
        if (r3) {
          r4 = r2;
        }
      }
      r2 = r1.output_tokens;
      r3 = void 0;
      if (!(!(typeof r2 === "number"))) {
        r5 = globalThis;
        r6 = H.globalValue("Number");
        r5 = r6.isFinite;
        r5 = Reflect.apply(r5, r6, [r2]);
        r3 = void 0;
        if (r5) {
          r3 = r2;
        }
      }
      r1 = r1.cache_read_input_tokens;
      r2 = void 0;
      if (!(!(typeof r1 === "number"))) {
        r5 = globalThis;
        r6 = H.globalValue("Number");
        r5 = r6.isFinite;
        r5 = Reflect.apply(r5, r6, [r1]);
        r2 = void 0;
        if (r5) {
          r2 = r1;
        }
      }
      r1 = {};
      if (!(r4 === r0)) {
        r1.inputTokens = r4;
      }
      if (!(r3 === r0)) {
        r1.outputTokens = r3;
      }
      if (!(r2 === r0)) {
        r1.cachedInputTokens = r2;
      }
      r2 = globalThis;
      r3 = H.globalValue("Object");
      r2 = r3.keys;
      r2 = Reflect.apply(r2, r3, [r1]);
      r2 = r2.length;
      r0 = void 0;
      if (r2) {
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F14647 · parseResponsesEvent
  function make14647(env) {
    return H.capture(function parseResponsesEvent(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            r5 = r4.type;
            r7 = "";
            r3 = r7;
            if (!(typeof r5 === "string")) { block = 28; continue; }
            r3 = r4.type;
          case 28:
            r5 = "response.output_text.delta";
            if (!(r3 === r5)) { block = 52; continue; }
            r5 = r4.delta;
            if (typeof r5 === "string") { block = 1357; continue; }
          case 52:
            r5 = "response.reasoning_summary_text.delta";
            if (!(r3 === r5)) { block = 76; continue; }
            r5 = r4.delta;
            if (typeof r5 === "string") { block = 1335; continue; }
          case 76:
            r5 = "response.output_item.added";
            if (r3 === r5) { block = 1064; continue; }
            r5 = "response.function_call_arguments.delta";
            if (!(r3 === r5)) { block = 113; continue; }
            r5 = r4.delta;
            if (typeof r5 === "string") { block = 970; continue; }
          case 113:
            r5 = "response.function_call_arguments.done";
            if (!(r3 === r5)) { block = 137; continue; }
            r5 = r4.arguments;
            if (typeof r5 === "string") { block = 872; continue; }
          case 137:
            r5 = "response.output_item.done";
            if (r3 === r5) { block = 558; continue; }
            r5 = "response.completed";
            if (r3 === r5) { block = 300; continue; }
            r5 = "response.failed";
            if (r3 === r5) { block = 193; continue; }
            r5 = "error";
            if (r3 === r5) { block = 193; continue; }
            r5 = {done: false, text: "", thinking: ""};
            return r5;
          case 193:
            r8 = r4.response;
            r5 = void 0;
            if (!r8) { block = 226; continue; }
            r8 = r4.response;
            r5 = void 0;
            if (!(typeof r8 === "object")) { block = 226; continue; }
            r5 = r4.response;
          case 226:
            r1 = null;
            r2 = r5 == r1;
            r6 = void 0;
            if (r2) { block = 242; continue; }
            r6 = r5.error;
          case 242:
            if (!(r6 == r1)) { block = 251; continue; }
            r6 = r4.error;
          case 251:
            r5 = r7;
            if (!r6) { block = 278; continue; }
            r8 = r6.message;
            r5 = r7;
            if (!(typeof r8 === "string")) { block = 278; continue; }
            r5 = r6.message;
          case 278:
            if (r5) { block = 284; continue; }
            r5 = r3;
          case 284:
            r3 = {done: false, text: "", thinking: "", error: null};
            r3.error = r5;
            return r3;
          case 300:
            r5 = r4.response;
            r1 = null;
            r2 = r5 == r1;
            r3 = void 0;
            r6 = void 0;
            if (r2) { block = 325; continue; }
            r6 = r5.usage;
          case 325:
            r5 = void 0;
            if (!r6) { block = 542; continue; }
            r8 = r6.input_tokens;
            r10 = void 0;
            if (!(typeof r8 === "number")) { block = 375; continue; }
            r9 = globalThis;
            r11 = H.globalValue("Number");
            r9 = r11.isFinite;
            r9 = Reflect.apply(r9, r11, [r8]);
            r10 = void 0;
            if (!r9) { block = 375; continue; }
            r10 = r8;
          case 375:
            r8 = r6.output_tokens;
            r9 = void 0;
            if (!(typeof r8 === "number")) { block = 417; continue; }
            r11 = globalThis;
            r12 = H.globalValue("Number");
            r11 = r12.isFinite;
            r11 = Reflect.apply(r11, r12, [r8]);
            r9 = void 0;
            if (!r11) { block = 417; continue; }
            r9 = r8;
          case 417:
            r8 = r6.input_tokens_details;
            r1 = r8 == r1;
            r6 = void 0;
            if (r1) { block = 440; continue; }
            r6 = r8.cached_tokens;
          case 440:
            r8 = void 0;
            if (!(typeof r6 === "number")) { block = 476; continue; }
            r11 = globalThis;
            r12 = H.globalValue("Number");
            r11 = r12.isFinite;
            r11 = Reflect.apply(r11, r12, [r6]);
            r8 = void 0;
            if (!r11) { block = 476; continue; }
            r8 = r6;
          case 476:
            r6 = {};
            if (r10 === r3) { block = 488; continue; }
            r6.inputTokens = r10;
          case 488:
            if (r9 === r3) { block = 498; continue; }
            r6.outputTokens = r9;
          case 498:
            if (r8 === r3) { block = 508; continue; }
            r6.cachedInputTokens = r8;
          case 508:
            r8 = globalThis;
            r9 = H.globalValue("Object");
            r8 = r9.keys;
            r8 = Reflect.apply(r8, r9, [r6]);
            r8 = r8.length;
            r3 = void 0;
            if (!r8) { block = 539; continue; }
            r3 = r6;
          case 539:
            r5 = r3;
          case 542:
            r3 = {done: true, text: "", thinking: "", usage: null};
            r3.usage = r5;
            return r3;
          case 558:
            r3 = r4.item;
            if (!r3) { block = 579; continue; }
            r3 = r4.item;
            if (typeof r3 === "object") { block = 583; continue; }
          case 579:
            r6 = {};
            block = 588; continue;
          case 583:
            r6 = r4.item;
          case 588:
            r5 = r6.type;
            r3 = "function_call";
            if (r5 === r3) { block = 615; continue; }
            r3 = {done: false, text: "", thinking: ""};
            return r3;
          case 615:
            r5 = r4.output_index;
            r3 = void 0;
            if (!(typeof r5 === "number")) { block = 657; continue; }
            r8 = globalThis;
            r9 = H.globalValue("Number");
            r8 = r9.isFinite;
            r8 = Reflect.apply(r8, r9, [r5]);
            r3 = void 0;
            if (!r8) { block = 657; continue; }
            r3 = r5;
          case 657:
            r1 = null;
            if (!(r3 == r1)) { block = 665; continue; }
            r3 = 0;
          case 665:
            r5 = r6.call_id;
            if (!(typeof r5 === "string")) { block = 688; continue; }
            r5 = r6.call_id;
            if (r5) { block = 711; continue; }
          case 688:
            r5 = r6.id;
            r10 = r7;
            if (!(typeof r5 === "string")) { block = 709; continue; }
            r10 = r6.id;
          case 709:
            block = 717; continue;
          case 711:
            r10 = r6.call_id;
          case 717:
            r5 = r6.name;
            r9 = r7;
            if (!(typeof r5 === "string")) { block = 738; continue; }
            r9 = r6.name;
          case 738:
            r8 = r6.arguments;
            r5 = "{}";
            if (!(typeof r8 === "string")) { block = 764; continue; }
            r5 = r6.arguments;
          case 764:
            r6 = {index: null};
            r6.index = r3;
            if (r10) { block = 781; continue; }
            r3 = {};
            block = 794; continue;
          case 781:
            r8 = {id: null};
            r8.id = r10;
            r3 = r8;
          case 794:
            r14 = r6;
            r13 = r3;
            r3 = H.spread(r14, r13);
            if (r9) { block = 811; continue; }
            r8 = {};
            block = 824; continue;
          case 811:
            r3 = {name: null};
            r3.name = r9;
            r8 = r3;
          case 824:
            r3 = {done: false, text: "", thinking: "", toolCallDeltas: null};
            r14 = r6;
            r13 = r8;
            r8 = H.spread(r14, r13);
            H.own(r6, "arguments", r5);
            r1 = true;
            H.own(r6, "argumentsFull", r1);
            r5 = [];
            r5[0] = r6;
            r3.toolCallDeltas = r5;
            return r3;
          case 872:
            r3 = r4.output_index;
            r5 = void 0;
            if (!(typeof r3 === "number")) { block = 914; continue; }
            r6 = globalThis;
            r8 = H.globalValue("Number");
            r6 = r8.isFinite;
            r6 = Reflect.apply(r6, r8, [r3]);
            r5 = void 0;
            if (!r6) { block = 914; continue; }
            r5 = r3;
          case 914:
            r1 = null;
            if (!(r5 == r1)) { block = 922; continue; }
            r5 = 0;
          case 922:
            r3 = {done: false, text: "", thinking: "", toolCallDeltas: null};
            r6 = {index: null, arguments: null, argumentsFull: true};
            r6.index = r5;
            r5 = r4.arguments;
            r6.arguments = r5;
            r5 = [];
            r5[0] = r6;
            r3.toolCallDeltas = r5;
            return r3;
          case 970:
            r3 = r4.output_index;
            r5 = void 0;
            if (!(typeof r3 === "number")) { block = 1012; continue; }
            r6 = globalThis;
            r8 = H.globalValue("Number");
            r6 = r8.isFinite;
            r6 = Reflect.apply(r6, r8, [r3]);
            r5 = void 0;
            if (!r6) { block = 1012; continue; }
            r5 = r3;
          case 1012:
            r1 = null;
            if (!(r5 == r1)) { block = 1020; continue; }
            r5 = 0;
          case 1020:
            r3 = {done: false, text: "", thinking: "", toolCallDeltas: null};
            r6 = {index: null, arguments: null};
            r6.index = r5;
            r5 = r4.delta;
            r6.arguments = r5;
            r5 = [];
            r5[0] = r6;
            r3.toolCallDeltas = r5;
            return r3;
          case 1064:
            r3 = r4.item;
            if (!r3) { block = 1085; continue; }
            r3 = r4.item;
            if (typeof r3 === "object") { block = 1089; continue; }
          case 1085:
            r5 = {};
            block = 1094; continue;
          case 1089:
            r5 = r4.item;
          case 1094:
            r6 = r5.type;
            r3 = "function_call";
            if (r6 === r3) { block = 1121; continue; }
            r3 = {done: false, text: "", thinking: ""};
            return r3;
          case 1121:
            r6 = r4.output_index;
            r3 = void 0;
            if (!(typeof r6 === "number")) { block = 1163; continue; }
            r8 = globalThis;
            r9 = H.globalValue("Number");
            r8 = r9.isFinite;
            r8 = Reflect.apply(r8, r9, [r6]);
            r3 = void 0;
            if (!r8) { block = 1163; continue; }
            r3 = r6;
          case 1163:
            r1 = null;
            if (!(r3 == r1)) { block = 1171; continue; }
            r3 = 0;
          case 1171:
            r6 = r5.call_id;
            if (!(typeof r6 === "string")) { block = 1194; continue; }
            r6 = r5.call_id;
            if (r6) { block = 1217; continue; }
          case 1194:
            r6 = r5.id;
            r8 = r7;
            if (!(typeof r6 === "string")) { block = 1215; continue; }
            r8 = r5.id;
          case 1215:
            block = 1223; continue;
          case 1217:
            r8 = r5.call_id;
          case 1223:
            r6 = r5.name;
            if (!(typeof r6 === "string")) { block = 1241; continue; }
            r7 = r5.name;
          case 1241:
            r6 = {index: null};
            r6.index = r3;
            if (r8) { block = 1258; continue; }
            r3 = {};
            block = 1271; continue;
          case 1258:
            r5 = {id: null};
            r5.id = r8;
            r3 = r5;
          case 1271:
            r14 = r6;
            r13 = r3;
            r3 = H.spread(r14, r13);
            if (r7) { block = 1288; continue; }
            r5 = {};
            block = 1301; continue;
          case 1288:
            r3 = {name: null};
            r3.name = r7;
            r5 = r3;
          case 1301:
            r3 = {done: false, text: "", thinking: "", toolCallDeltas: null};
            r14 = r6;
            r13 = r5;
            r5 = H.spread(r14, r13);
            r5 = [];
            r5[0] = r6;
            r3.toolCallDeltas = r5;
            return r3;
          case 1335:
            r3 = {done: false, text: "", thinking: null};
            r5 = r4.delta;
            r3.thinking = r5;
            return r3;
          case 1357:
            r3 = {done: false, text: null, thinking: ""};
            r4 = r4.delta;
            r3.text = r4;
            return r3;
        }
      }
    }, env);
  }

  // F14648 · parseGeminiEvent
  function make14648(env) {
    return H.capture(function parseGeminiEvent(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = arg1;
              r3 = void 0;
              r16 = void 0;
              r15 = void 0;
              r14 = void 0;
              r13 = void 0;
              r12 = void 0;
              r11 = "";
              r7 = r11;
              r6 = r11;
              r5 = [];
              r4 = [];
              r0 = r1.candidates;
              r10 = globalThis;
              r8 = H.globalValue("Array");
              r2 = r8.isArray;
              r2 = Reflect.apply(r2, r8, [r0]);
              if (!r2) { block = 514; continue; }
              r8 = r0.length;
              r2 = 0;
              if (!(r8 > r2)) { block = 514; continue; }
              r0 = r0[0];
              r9 = null;
              r8 = r0 == r9;
              r2 = void 0;
              if (r8) { block = 97; continue; }
              r2 = r0.content;
            case 97:
              handler = -1;
              r8 = r2 == r9;
              r0 = void 0;
              if (r8) { block = 112; continue; }
              r0 = r2.parts;
            case 112:
              handler = -1;
              r8 = H.globalValue("Array");
              r2 = r8.isArray;
              r2 = Reflect.apply(r2, r8, [r0]);
              if (!r2) { block = 514; continue; }
              r8 = r0;
              r2 = H.begin(r8);
              r0 = true;
            case 142:
              handler = -1;
              r17 = r8;
              step = H.next(r2); if (step) { r17 = step.value; } else { r2 = r17 = void 0; };
              r18 = r2;
              if (r18 === r3) { block = 514; continue; }
              handler = 507;
              r16 = r17;
              if (!r17) { block = 502; continue; }
              r17 = r16;
              if (!(typeof r17 === "object")) { block = 502; continue; }
              r17 = r16;
              r15 = r17;
              r18 = r17.functionCall;
              r17 = null;
              if (!r18) { block = 224; continue; }
              r18 = r15;
              r18 = r18.functionCall;
              r17 = null;
              if (!(typeof r18 === "object")) { block = 224; continue; }
              r18 = r15;
              r17 = r18.functionCall;
            case 224:
              handler = 507;
              r14 = r17;
              if (r17) { block = 249; continue; }
              r17 = r15;
              r17 = r17.thoughtSignature;
              if (!(typeof r17 === "string")) { block = 262; continue; }
            case 249:
              handler = 507;
              r18 = r4.push;
              r17 = r15;
              r17 = Reflect.apply(r18, r4, [r17]);
            case 262:
              handler = 507;
              r17 = r14;
              if (r17) { block = 341; continue; }
              r17 = r15;
              r17 = r17.text;
              if (!(typeof r17 === "string")) { block = 336; continue; }
              r17 = r15;
              r17 = r17.thought;
              if (r17 === r0) { block = 316; continue; }
              r18 = r7;
              r17 = r15;
              r17 = r17.text;
              r7 = r18 + r17;
              block = 331; continue;
            case 316:
              handler = 507;
              r18 = r6;
              r17 = r15;
              r17 = r17.text;
              r6 = r18 + r17;
            case 331:
              handler = 507;
              block = 142; continue;
            case 336:
              handler = 507;
              block = 142; continue;
            case 341:
              handler = 507;
              r17 = r14;
              r18 = r17.name;
              r17 = r11;
              if (!(typeof r18 === "string")) { block = 368; continue; }
              r18 = r14;
              r17 = r18.name;
            case 368:
              handler = 507;
              r13 = r17;
              r17 = r14;
              r17 = r17.args;
              if (!r17) { block = 400; continue; }
              r17 = r14;
              r17 = r17.args;
              if (typeof r17 === "object") { block = 404; continue; }
            case 400:
              handler = 507;
              r17 = {};
              block = 413; continue;
            case 404:
              handler = 507;
              r18 = r14;
              r17 = r18.args;
            case 413:
              handler = 507;
              r12 = r17;
              r17 = r14;
              r17 = r17.id;
              r19 = r11;
              if (!(typeof r17 === "string")) { block = 443; continue; }
              r17 = r14;
              r19 = r17.id;
            case 443:
              handler = 507;
              r18 = r5.push;
              r17 = {id: null, name: null, arguments: null};
              r17.id = r19;
              r19 = r13;
              r17.name = r19;
              r21 = H.globalValue("JSON");
              r20 = r21.stringify;
              r19 = r12;
              r19 = Reflect.apply(r20, r21, [r19]);
              r17.arguments = r19;
              r17 = Reflect.apply(r18, r5, [r17]);
              block = 142; continue;
            case 502:
              handler = 507;
              block = 142; continue;
            case 507:
              handler = -1;
              r0 = caught;
              H.close(r2, true);
              throw r0;
            case 514:
              handler = -1;
              r2 = env;
              r0 = {done: false, text: null, thinking: null, usage: null};
              r0.text = r7;
              r0.thinking = r6;
              r2 = r2[15];
              r1 = r1.usageMetadata;
              r1 = Reflect.apply(r2, r3, [r1]);
              r0.usage = r1;
              r1 = r5.length;
              r2 = 0;
              if (r1 > r2) { block = 571; continue; }
              r1 = {};
              block = 584; continue;
            case 571:
              handler = -1;
              r3 = {toolCalls: null};
              r3.toolCalls = r5;
              r1 = r3;
            case 584:
              handler = -1;
              r23 = r0;
              r22 = r1;
              r1 = H.spread(r23, r22);
              r1 = r4.length;
              if (r1 > r2) { block = 607; continue; }
              r1 = {};
              block = 630; continue;
            case 607:
              handler = -1;
              r2 = {providerRaw: null};
              r3 = {geminiParts: null};
              r3.geminiParts = r4;
              r2.providerRaw = r3;
              r1 = r2;
            case 630:
              handler = -1;
              r23 = r0;
              r22 = r1;
              r1 = H.spread(r23, r22);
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

  // F14649 · geminiUsage
  function make14649(env) {
    return H.capture(function geminiUsage(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = arg1;
      r0 = void 0;
      if (!(r1)) {
        return r0;
      }
      r2 = r1.promptTokenCount;
      r4 = void 0;
      if (!(!(typeof r2 === "number"))) {
        r3 = globalThis;
        r5 = H.globalValue("Number");
        r3 = r5.isFinite;
        r3 = Reflect.apply(r3, r5, [r2]);
        r4 = void 0;
        if (r3) {
          r4 = r2;
        }
      }
      r2 = r1.candidatesTokenCount;
      r3 = void 0;
      if (!(!(typeof r2 === "number"))) {
        r5 = globalThis;
        r6 = H.globalValue("Number");
        r5 = r6.isFinite;
        r5 = Reflect.apply(r5, r6, [r2]);
        r3 = void 0;
        if (r5) {
          r3 = r2;
        }
      }
      r1 = r1.cachedContentTokenCount;
      r2 = void 0;
      if (!(!(typeof r1 === "number"))) {
        r5 = globalThis;
        r6 = H.globalValue("Number");
        r5 = r6.isFinite;
        r5 = Reflect.apply(r5, r6, [r1]);
        r2 = void 0;
        if (r5) {
          r2 = r1;
        }
      }
      r1 = {};
      if (!(r4 === r0)) {
        r1.inputTokens = r4;
      }
      if (!(r3 === r0)) {
        r1.outputTokens = r3;
      }
      if (!(r2 === r0)) {
        r1.cachedInputTokens = r2;
      }
      r2 = globalThis;
      r3 = H.globalValue("Object");
      r2 = r3.keys;
      r2 = Reflect.apply(r2, r3, [r1]);
      r2 = r2.length;
      r0 = void 0;
      if (r2) {
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F14650 · mergeUsage
  function make14650(env) {
    return H.capture(function mergeUsage(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8;
      r6 = arg1;
      r4 = arg2;
      if (!(r4)) {
        return r6;
      }
      r5 = r4.inputTokens;
      r1 = null;
      if (!(!(r5 == r1))) {
        r2 = r6 == r1;
        r3 = void 0;
        if (!(r2)) {
          r3 = r6.inputTokens;
        }
        r5 = r3;
      }
      if (!(!(r5 == r1))) {
        r5 = 0;
      }
      r3 = {inputTokens: null, outputTokens: null, cachedInputTokens: null};
      r3.inputTokens = r5;
      r5 = r4.outputTokens;
      if (!(!(r5 == r1))) {
        r2 = r6 == r1;
        r7 = void 0;
        if (!(r2)) {
          r7 = r6.outputTokens;
        }
        r5 = r7;
      }
      if (!(!(r5 == r1))) {
        r5 = 0;
      }
      r3.outputTokens = r5;
      r4 = r4.cachedInputTokens;
      if (!(!(r4 == r1))) {
        r2 = r6 == r1;
        r5 = void 0;
        if (!(r2)) {
          r5 = r6.cachedInputTokens;
        }
        r4 = r5;
      }
      if (!(!(r4 == r1))) {
        r4 = 0;
      }
      r3.cachedInputTokens = r4;
      return r3;
    }, env);
  }

  // F14651 · protocolModelsOf
  function make14651(env) {
    return H.capture(function protocolModelsOf(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = arg2;
      if (r3) {
        if (!(!(typeof r3 === "object"))) {
          r4 = arg1;
          r2 = "gemini";
          if (!(r4 === r2)) {
            r2 = globalThis;
            r6 = H.globalValue("Array");
            r5 = r6.isArray;
            r4 = r3.data;
            r4 = Reflect.apply(r5, r6, [r4]);
            if (!(r4)) {
              r6 = H.globalValue("Array");
              r5 = r6.isArray;
              r4 = r3.models;
              r4 = Reflect.apply(r5, r6, [r4]);
              if (!(r4)) {
                r6 = [];
              } else {
                r6 = r3.models;
              }
            } else {
              r6 = r3.data;
            }
            r5 = r6.map;
            r1 = void 0;
            r4 = make25393(r1);
            r7 = Reflect.apply(r5, r6, [r4]);
            r4 = H.globalValue("Set");
            r6 = r7.map;
            r5 = make25394(r1);
            r6 = Reflect.apply(r6, r7, [r5]);
            r5 = r6.filter;
            r2 = H.globalValue("Boolean");
            r10 = Reflect.apply(r5, r6, [r2]);
            r5 = void 0;
            r11 = r5;
            r4 = Reflect.construct(r4, [r10]);
            r2 = [];
            r8 = 0;
            r9 = H.isObject(r4) ? r4 : r5;
            r10 = r2;
            r0 = H.append(r10, r9, r8);
            return r2;
          }
          r2 = globalThis;
          r6 = H.globalValue("Array");
          r5 = r6.isArray;
          r4 = r3.models;
          r4 = Reflect.apply(r5, r6, [r4]);
          if (!(r4)) {
            r5 = [];
          } else {
            r5 = r3.models;
          }
          r4 = r5.map;
          r1 = void 0;
          r3 = make25392(r1);
          r6 = Reflect.apply(r4, r5, [r3]);
          r3 = H.globalValue("Set");
          r5 = r6.map;
          r4 = make25394(r1);
          r5 = Reflect.apply(r5, r6, [r4]);
          r4 = r5.filter;
          r2 = H.globalValue("Boolean");
          r10 = Reflect.apply(r4, r5, [r2]);
          r4 = void 0;
          r11 = r4;
          r3 = Reflect.construct(r3, [r10]);
          r2 = [];
          r8 = 0;
          r9 = H.isObject(r3) ? r3 : r4;
          r10 = r2;
          r0 = H.append(r10, r9, r8);
          return r2;
        }
      }
      r2 = [];
      return r2;
    }, env);
  }

  // F14652 · protocolTestRequest
  function make14652(env) {
    return H.capture(function protocolTestRequest(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      r7 = arg2;
      r3 = "";
      r8 = r3;
      if (!(!(typeof r7 === "string"))) {
        r1 = r7.trim;
        r4 = Reflect.apply(r1, r7, []);
        r2 = r4.replace;
        r1 = new RegExp("\\/+$", "");
        r8 = Reflect.apply(r2, r4, [r1, r3]);
      }
      r2 = arg1;
      r6 = arg3;
      r5 = arg4;
      r1 = "anthropic";
      if (!(r2 === r1)) {
        r1 = "gemini";
        if (!(r2 === r1)) {
          r9 = env;
          r4 = arg5;
          r1 = "responses";
          if (!(r2 === r1)) {
            r1 = {url: null, headers: null, body: null};
            r11 = r9[0];
            r10 = r9[1];
            r2 = r10[0];
            r0 = void 0;
            r2 = Reflect.apply(r11, r0, [r2]);
            r2 = r2.chatCompletionUrl;
            r2 = Reflect.apply(r2, r0, [r7]);
            r1.url = r2;
            r7 = {sessionId: null};
            r7.sessionId = r4;
            r14 = r3;
            if (!(!(typeof r6 === "string"))) {
              r2 = r6.trim;
              r14 = Reflect.apply(r2, r6, []);
            }
            r2 = r7.stream;
            r12 = "application/json";
            if (r2) {
              r12 = "text/event-stream";
            }
            r2 = {"content-type": "application/json", accept: null};
            r2.accept = r12;
            if (r14) {
              r12 = globalThis;
              r12 = H.globalValue("HermesInternal");
              r13 = r12.concat;
              r12 = "Bearer ";
              r12 = Reflect.apply(r13, r12, [r14]);
              r2.authorization = r12;
            }
            r12 = r7.sessionId;
            if (r12) {
              r10 = r10[0];
              r10 = Reflect.apply(r11, r0, [r10]);
              r10 = r10.OPCODE_SESSION_HEADER;
              r7 = r7.sessionId;
              r2[r10] = r7;
            }
            r1.headers = r2;
            r2 = globalThis;
            r10 = H.globalValue("JSON");
            r7 = r10.stringify;
            r2 = {model: null, stream: false, messages: null};
            r11 = r5.trim;
            r11 = Reflect.apply(r11, r5, []);
            r2.model = r11;
            r11 = [];
            r12 = {role: "user", content: "Reply with OK."};
            r11[0] = r12;
            r2.messages = r11;
            r2 = Reflect.apply(r7, r10, [r2]);
            r1.body = r2;
            return r1;
          }
          r1 = {url: null, headers: null, body: null};
          r2 = globalThis;
          r7 = H.globalValue("HermesInternal");
          r10 = r7.concat;
          r7 = "/responses";
          r7 = Reflect.apply(r10, r3, [r8, r7]);
          r1.url = r7;
          r7 = {sessionId: null};
          r7.sessionId = r4;
          r12 = r3;
          if (!(!(typeof r6 === "string"))) {
            r4 = r6.trim;
            r12 = Reflect.apply(r4, r6, []);
          }
          r4 = r7.stream;
          r10 = "application/json";
          if (r4) {
            r10 = "text/event-stream";
          }
          r4 = {"content-type": "application/json", accept: null};
          r4.accept = r10;
          if (r12) {
            r10 = H.globalValue("HermesInternal");
            r11 = r10.concat;
            r10 = "Bearer ";
            r10 = Reflect.apply(r11, r10, [r12]);
            r4.authorization = r10;
          }
          r10 = r7.sessionId;
          if (r10) {
            r10 = r9[0];
            r9 = r9[1];
            r9 = r9[0];
            r0 = void 0;
            r9 = Reflect.apply(r10, r0, [r9]);
            r9 = r9.OPCODE_SESSION_HEADER;
            r7 = r7.sessionId;
            r4[r9] = r7;
          }
          r1.headers = r4;
          r7 = H.globalValue("JSON");
          r4 = r7.stringify;
          r2 = {model: null, stream: false, input: null, max_output_tokens: 16};
          r2.model = r5;
          r9 = [];
          r10 = {role: "user", content: "Reply with OK."};
          r9[0] = r10;
          r2.input = r9;
          r2 = Reflect.apply(r4, r7, [r2]);
          r1.body = r2;
          return r1;
        }
        r1 = {url: null, headers: null, body: null};
        r2 = globalThis;
        r4 = H.globalValue("encodeURIComponent");
        r0 = void 0;
        r16 = Reflect.apply(r4, r0, [r5]);
        r4 = H.globalValue("HermesInternal");
        r9 = r4.concat;
        r15 = ":generateContent";
        r17 = "/models/";
        r19 = r3;
        r18 = r8;
        r4 = Reflect.apply(r9, r19, [r18, r17, r16, r15]);
        r1.url = r4;
        r7 = r3;
        if (!(!(typeof r6 === "string"))) {
          r4 = r6.trim;
          r7 = Reflect.apply(r4, r6, []);
        }
        r4 = {};
        r4 = r4.stream;
        r9 = "application/json";
        if (r4) {
          r9 = "text/event-stream";
        }
        r4 = {"content-type": "application/json", accept: null};
        r4.accept = r9;
        if (r7) {
          r4["x-goog-api-key"] = r7;
        }
        r1.headers = r4;
        r7 = H.globalValue("JSON");
        r4 = r7.stringify;
        r2 = {contents: null, generationConfig: null};
        r10 = {role: "user", parts: null};
        r9 = [];
        r11 = {text: "Reply with OK."};
        r9[0] = r11;
        r10.parts = r9;
        r9 = [];
        r9[0] = r10;
        r2.contents = r9;
        r9 = {maxOutputTokens: 16};
        r2.generationConfig = r9;
        r2 = Reflect.apply(r4, r7, [r2]);
        r1.body = r2;
        return r1;
      }
      r1 = {url: null, headers: null, body: null};
      r2 = globalThis;
      r4 = H.globalValue("HermesInternal");
      r7 = r4.concat;
      r4 = "/v1/messages";
      r4 = Reflect.apply(r7, r3, [r8, r4]);
      r1.url = r4;
      r4 = r3;
      if (!(!(typeof r6 === "string"))) {
        r3 = r6.trim;
        r4 = Reflect.apply(r3, r6, []);
      }
      r3 = {};
      r3 = r3.stream;
      r6 = "application/json";
      if (r3) {
        r6 = "text/event-stream";
      }
      r3 = {"content-type": "application/json", accept: null};
      r3.accept = r6;
      r6 = "2023-06-01";
      r3["anthropic-version"] = r6;
      if (r4) {
        r3["x-api-key"] = r4;
      }
      r1.headers = r3;
      r4 = H.globalValue("JSON");
      r3 = r4.stringify;
      r2 = {model: null, max_tokens: 16, messages: null};
      r2.model = r5;
      r6 = {role: "user", content: null};
      r5 = [];
      r7 = {type: "text", text: "Reply with OK."};
      r5[0] = r7;
      r6.content = r5;
      r5 = [];
      r5[0] = r6;
      r2.messages = r5;
      r2 = Reflect.apply(r3, r4, [r2]);
      r1.body = r2;
      return r1;
    }, env);
  }

  // F14653 · protocolReplyOk
  function make14653(env) {
    return H.capture(function protocolReplyOk(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg2;
            if (!r4) { block = 14; continue; }
            if (typeof r4 === "object") { block = 16; continue; }
          case 14:
            r4 = {};
          case 16:
            r6 = arg1;
            r5 = "anthropic";
            if (r6 === r5) { block = 306; continue; }
            r5 = "gemini";
            if (r6 === r5) { block = 260; continue; }
            r5 = "responses";
            if (r6 === r5) { block = 174; continue; }
            r5 = r4.choices;
            r6 = globalThis;
            r7 = H.globalValue("Array");
            r6 = r7.isArray;
            r6 = Reflect.apply(r6, r7, [r5]);
            if (!r6) { block = 170; continue; }
            r6 = r5.length;
            r0 = 0;
            if (r6 === r0) { block = 170; continue; }
            r5 = r5[0];
            r2 = null;
            r3 = r5 == r2;
            r1 = void 0;
            r6 = void 0;
            if (r3) { block = 112; continue; }
            r6 = r5.message;
          case 112:
            r3 = r6 == r2;
            r5 = void 0;
            if (r3) { block = 126; continue; }
            r5 = r6.content;
          case 126:
            r7 = [];
            r7[0] = r5;
            r2 = r6 == r2;
            r5 = void 0;
            if (r2) { block = 149; continue; }
            r5 = r6.reasoning_content;
          case 149:
            r7[1] = r5;
            r6 = r7.some;
            r5 = make25398(r1);
            r5 = Reflect.apply(r6, r7, [r5]);
            return r5;
          case 170:
            r1 = false;
            return r1;
          case 174:
            r5 = r4.output_text;
            if (!(typeof r5 === "string")) { block = 206; continue; }
            r6 = r4.output_text;
            r5 = r6.trim;
            r5 = Reflect.apply(r5, r6, []);
            if (r5) { block = 256; continue; }
          case 206:
            r7 = r4.output;
            r5 = globalThis;
            r6 = H.globalValue("Array");
            r5 = r6.isArray;
            r5 = Reflect.apply(r5, r6, [r7]);
            if (r5) { block = 237; continue; }
            r1 = false;
            return r1;
          case 237:
            r6 = r7.some;
            r1 = void 0;
            r5 = make25397(r1);
            r5 = Reflect.apply(r6, r7, [r5]);
            return r5;
          case 256:
            r1 = true;
            return r1;
          case 260:
            r8 = r4.candidates;
            r5 = globalThis;
            r6 = H.globalValue("Array");
            r5 = r6.isArray;
            r5 = Reflect.apply(r5, r6, [r8]);
            if (!r5) { block = 304; continue; }
            r7 = r8.some;
            r1 = void 0;
            r6 = make25396(r1);
            r5 = Reflect.apply(r7, r8, [r6]);
          case 304:
            return r5;
          case 306:
            r7 = r4.content;
            r4 = globalThis;
            r5 = H.globalValue("Array");
            r4 = r5.isArray;
            r4 = Reflect.apply(r4, r5, [r7]);
            if (!r4) { block = 349; continue; }
            r6 = r7.some;
            r1 = void 0;
            r5 = make25395(r1);
            r4 = Reflect.apply(r6, r7, [r5]);
          case 349:
            return r4;
        }
      }
    }, env);
  }

  // F25382
  function make25382(env) {
    return H.capture(function fn25382(arg1) {
      const get_type = arg1.type;
      return get_type === "text";
    }, env);
  }

  // F25383
  function make25383(env) {
    return H.capture(function fn25383(arg1) {
      return arg1.text;
    }, env);
  }

  // F25384
  function make25384(env) {
    return H.capture(function fn25384(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = arg1;
      r3 = r2.type;
      r1 = "image_url";
      r1 = r3 === r1;
      if (r1) {
        r4 = r2.image_url;
        r0 = null;
        r0 = r4 == r0;
        r3 = void 0;
        if (!(r0)) {
          r3 = r4.url;
        }
        r1 = typeof r3 === "string";
      }
      if (r1) {
        r2 = r2.image_url;
        r3 = r2.url;
        r2 = r3.trim;
        r1 = Reflect.apply(r2, r3, []);
      }
      return r1;
    }, env);
  }

  // F25385
  function make25385(env) {
    return H.capture(function fn25385(arg1) {
      const get_role = arg1.role;
      return get_role === "system";
    }, env);
  }

  // F25386
  function make25386(env) {
    return H.capture(function fn25386(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = arg1;
      r5 = r1.content;
      r1 = r5;
      if (!(typeof r1 === "string")) {
        r2 = globalThis;
        r3 = H.globalValue("Array");
        r2 = r3.isArray;
        r2 = Reflect.apply(r2, r3, [r5]);
        r4 = "";
        r1 = r4;
        if (r2) {
          r3 = r5.filter;
          r0 = void 0;
          r2 = make25382(r0);
          r5 = Reflect.apply(r3, r5, [r2]);
          r3 = r5.map;
          r2 = make25383(r0);
          r3 = Reflect.apply(r3, r5, [r2]);
          r2 = r3.join;
          r1 = Reflect.apply(r2, r3, [r4]);
        }
      }
      return r1;
    }, env);
  }

  // F25387
  function make25387(env) {
    return H.capture(function fn25387(arg1) {
      const get_type = arg1.type;
      return get_type === "tool_result";
    }, env);
  }

  // F25388
  function make25388(env) {
    return H.capture(function fn25388(arg1) {
      const value = {name: null, description: null, input_schema: null};
      const get_function = arg1.function;
      const get_name = get_function.name;
      value.name = get_name;
      const get_function2 = arg1.function;
      const get_description = get_function2.description;
      value.description = get_description;
      const get_function3 = arg1.function;
      const get_parameters = get_function3.parameters;
      value.input_schema = get_parameters;
      return value;
    }, env);
  }

  // F25389
  function make25389(env) {
    return H.capture(function fn25389(arg1) {
      const value = {type: "function", name: null, description: null, parameters: null};
      const get_function = arg1.function;
      const get_name = get_function.name;
      value.name = get_name;
      const get_function2 = arg1.function;
      const get_description = get_function2.description;
      value.description = get_description;
      const get_function3 = arg1.function;
      const get_parameters = get_function3.parameters;
      value.parameters = get_parameters;
      return value;
    }, env);
  }

  // F25390
  function make25390(env) {
    return H.capture(function fn25390(arg1) {
      return "functionResponse" in arg1;
    }, env);
  }

  // F25391
  function make25391(env) {
    return H.capture(function fn25391(arg1) {
      const value = {name: null, description: null, parameters: null};
      const get_function = arg1.function;
      const get_name = get_function.name;
      value.name = get_name;
      const get_function2 = arg1.function;
      const get_description = get_function2.description;
      value.description = get_description;
      const value2 = env[7];
      const get_function3 = arg1.function;
      const get_parameters = get_function3.parameters;
      const value3 = value2(get_parameters);
      value.parameters = value3;
      return value;
    }, env);
  }

  // F25392
  function make25392(env) {
    return H.capture(function fn25392(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = arg1;
      r5 = void 0;
      if (r1) {
        r5 = void 0;
        if (!(!(typeof r1 === "object"))) {
          r5 = r1.name;
        }
      }
      r4 = "";
      r1 = r4;
      if (!(!(typeof r5 === "string"))) {
        r3 = r5.replace;
        r2 = new RegExp("^models\\/", "");
        r1 = Reflect.apply(r3, r5, [r2, r4]);
      }
      return r1;
    }, env);
  }

  // F25393
  function make25393(env) {
    return H.capture(function fn25393(arg1) {
      var r0, r1, r2, r3;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = arg1;
            if (typeof r1 === "string") { block = 61; continue; }
            if (!r1) { block = 22; continue; }
            if (typeof r1 === "object") { block = 28; continue; }
          case 22:
            r2 = "";
            return r2;
          case 28:
            r3 = r1.id;
            r0 = null;
            if (!(r3 == r0)) { block = 44; continue; }
            r3 = r1.name;
          case 44:
            r2 = "";
            if (!(typeof r3 === "string")) { block = 59; continue; }
            r2 = r3;
          case 59:
            return r2;
          case 61:
            return r1;
        }
      }
    }, env);
  }

  // F25394
  function make25394(env) {
    return H.capture(function fn25394(arg1) {
      const get_trim = arg1.trim;
      return Reflect.apply(get_trim, arg1, []);
    }, env);
  }

  // F25395
  function make25395(env) {
    return H.capture(function fn25395(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r2 = r3;
      if (r2) {
        r2 = typeof r3 === "object";
      }
      if (r2) {
        r4 = r3.text;
        r2 = typeof r4 === "string";
      }
      if (r2) {
        r4 = r3.text;
        r3 = r4.trim;
        r3 = Reflect.apply(r3, r4, []);
        r3 = r3.length;
        r0 = 0;
        r2 = r3 > r0;
      }
      return r2;
    }, env);
  }

  // F25396
  function make25396(env) {
    return H.capture(function fn25396(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = arg1;
      r0 = null;
      r2 = r3 == r0;
      r1 = void 0;
      r4 = void 0;
      if (!(r2)) {
        r3 = r3.content;
        r0 = r3 == r0;
        r4 = void 0;
        if (!(r0)) {
          r4 = r3.parts;
        }
      }
      r3 = globalThis;
      r5 = H.globalValue("Array");
      r3 = r5.isArray;
      r3 = Reflect.apply(r3, r5, [r4]);
      r6 = r4;
      if (r3) {
        r5 = r6.some;
        r4 = make33146(r1);
        r3 = Reflect.apply(r5, r6, [r4]);
      }
      return r3;
    }, env);
  }

  // F25397
  function make25397(env) {
    return H.capture(function fn25397(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg1;
      r0 = null;
      r1 = r2 == r0;
      r0 = void 0;
      r3 = void 0;
      if (!(r1)) {
        r3 = r2.content;
      }
      r2 = globalThis;
      r4 = H.globalValue("Array");
      r2 = r4.isArray;
      r2 = Reflect.apply(r2, r4, [r3]);
      r5 = r3;
      if (r2) {
        r4 = r5.some;
        r3 = make33147(r0);
        r2 = Reflect.apply(r4, r5, [r3]);
      }
      return r2;
    }, env);
  }

  // F25398
  function make25398(env) {
    return H.capture(function fn25398(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r4 = arg1;
      r1 = typeof r4 === "string";
      if (!(!(typeof r4 === "string"))) {
        r3 = r4.trim;
        r3 = Reflect.apply(r3, r4, []);
        r3 = r3.length;
        r0 = 0;
        r1 = r3 > r0;
      }
      return r1;
    }, env);
  }

  // F33146
  function make33146(env) {
    return H.capture(function fn33146(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r4 = r3.text;
      r1 = typeof r4 === "string";
      if (!(!(typeof r4 === "string"))) {
        r4 = r3.text;
        r3 = r4.trim;
        r3 = Reflect.apply(r3, r4, []);
        r3 = r3.length;
        r0 = 0;
        r1 = r3 > r0;
      }
      return r1;
    }, env);
  }

  // F33147
  function make33147(env) {
    return H.capture(function fn33147(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      r1 = null;
      r1 = r3 == r1;
      r4 = void 0;
      if (!(r1)) {
        r4 = r3.text;
      }
      r1 = typeof r4 === "string";
      if (!(!(typeof r4 === "string"))) {
        r4 = r3.text;
        r3 = r4.trim;
        r3 = Reflect.apply(r3, r4, []);
        r3 = r3.length;
        r0 = 0;
        r1 = r3 > r0;
      }
      return r1;
    }, env);
  }

  return make2085(void 0);
};
