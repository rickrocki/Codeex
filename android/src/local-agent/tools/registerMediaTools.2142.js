// Metro 2142 · registerMediaTools
module.exports = function(H) {
  // F2143
  function make2143(env) {
    return H.capture(function module2142(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[4] = make15070(void 0);
      scope[5] = make15071(scope);
      scope[6] = make15072(void 0);
      scope[7] = make15073(scope);
      scope[8] = make15074(void 0);
      scope[9] = make15075(void 0);
      scope[10] = make15076(scope);
      scope[11] = make15077(scope);
      scope[12] = make15078(void 0);
      scope[13] = make15079(scope);
      scope[14] = make15080(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.registerMediaTools = make15081(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value7;
      return void 0;
    }, env);
  }

  // F15070 · result
  function make15070(env) {
    return H.capture(function result(arg1, arg2, arg3) {
      const value = {toolCallId: "", ok: null, summary: null};
      value.ok = arg1;
      value.summary = arg2;
      H.spread(value, arg3);
      return value;
    }, env);
  }

  // F15071 · resolveMediaTarget
  function make15071(env) {
    return H.capture(function resolveMediaTarget(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r3 = H.scope(null);
            r5 = arg1;
            r3[0] = r5;
            r5 = r4[0];
            r4 = r4[1];
            r4 = r4[3];
            r0 = void 0;
            r4 = Reflect.apply(r5, r0, [r4]);
            r4 = r4.localAgentConfig;
            r5 = Reflect.apply(r4, r0, []);
            r7 = r5.identities;
            r6 = r7.find;
            r4 = make25668(r3);
            r6 = Reflect.apply(r6, r7, [r4]);
            r1 = null;
            r2 = r6 == r1;
            r4 = void 0;
            if (r2) { block = 90; continue; }
            r7 = arg2;
            r6 = r6.defaultModels;
            r4 = r6[r7];
          case 90:
            r3[1] = r4;
            if (!r4) { block = 114; continue; }
            r6 = r4.channelId;
            if (!r6) { block = 114; continue; }
            r6 = r4.model;
            if (r6) { block = 116; continue; }
          case 114:
            return r1;
          case 116:
            r6 = r5.channels;
            r5 = r6.find;
            r3 = make25669(r3);
            r5 = Reflect.apply(r5, r6, [r3]);
            if (!r5) { block = 157; continue; }
            r6 = r5.baseUrl;
            r3 = r6.trim;
            r3 = Reflect.apply(r3, r6, []);
            if (r3) { block = 159; continue; }
          case 157:
            return r1;
          case 159:
            r3 = {channel: null, model: null};
            r3.channel = r5;
            r4 = r4.model;
            r3.model = r4;
            return r3;
        }
      }
    }, env);
  }

  // F15072 · mediaUrl
  function make15072(env) {
    return H.capture(function mediaUrl(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = arg1;
      r3 = r4.trim;
      r5 = Reflect.apply(r3, r4, []);
      r4 = r5.replace;
      r8 = "";
      r3 = new RegExp("\\/+$", "");
      r7 = Reflect.apply(r4, r5, [r3, r8]);
      if (!(r7)) {
        return r8;
      }
      r4 = r7.indexOf;
      r3 = "://";
      r3 = Reflect.apply(r4, r7, [r3]);
      r0 = 0;
      r2 = r3 >= r0;
      r4 = 0;
      if (r2) {
        r1 = 3;
        r4 = r3 + r1;
      }
      r6 = arg2;
      r3 = r7.indexOf;
      r5 = "/";
      r3 = Reflect.apply(r3, r7, [r5, r4]);
      if (!(r3 >= r0)) {
        r3 = globalThis;
        r3 = H.globalValue("HermesInternal");
        r4 = r3.concat;
        r3 = "/v1/";
        r3 = Reflect.apply(r4, r8, [r7, r3, r6]);
      } else {
        r4 = globalThis;
        r4 = H.globalValue("HermesInternal");
        r4 = r4.concat;
        r3 = Reflect.apply(r4, r8, [r7, r5, r6]);
      }
      return r3;
    }, env);
  }

  // F15073 · generatedDirectory
  function make15073(env) {
    return H.capture(function generatedDirectory(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_generatedAttachmentDirectory = value4.generatedAttachmentDirectory;
      return get_generatedAttachmentDirectory(arg1);
    }, env);
  }

  // F15074 · generatedName
  function make15074(env) {
    return H.capture(function generatedName(arg1) {
      const global_Date = H.globalValue("Date");
      const value = Reflect.construct(global_Date, []);
      const value2 = H.isObject(value) ? value : void 0;
      const get_toISOString = value2.toISOString;
      const value3 = Reflect.apply(get_toISOString, value2, []);
      const get_replace = value3.replace;
      const value4 = new RegExp("[-:.TZ]", "g");
      const value5 = Reflect.apply(get_replace, value3, [value4, ""]);
      const global_Math = H.globalValue("Math");
      const get_random = global_Math.random;
      const value6 = Reflect.apply(get_random, global_Math, []);
      const get_toString = value6.toString;
      const value7 = Reflect.apply(get_toString, value6, [36]);
      const get_slice = value7.slice;
      const value8 = Reflect.apply(get_slice, value7, [2, 8]);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [value5, "-", value8, ".", arg1]);
    }, env);
  }

  // F15075 · bytesToBase64
  function make15075(env) {
    return H.capture(function bytesToBase64(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r20 = arg1;
            r15 = r20.length;
            r6 = 0;
            r14 = r6 < r15;
            r17 = "";
            r7 = 3;
            r10 = 63;
            r19 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
            r18 = "=";
            r11 = 15;
            r12 = 6;
            r4 = 2;
            r8 = 4;
            r13 = 1;
            r2 = 0;
            r15 = r17;
            if (!r14) { block = 233; continue; }
          case 58:
            r16 = r20[r2];
            r1 = r2 + r13;
            r21 = r20.length;
            r14 = r1 < r21;
            r5 = r2;
            r24 = r17;
            r23 = 0;
            if (!r14) { block = 90; continue; }
            r23 = r20[r1];
          case 90:
            r3 = r5 + r4;
            r21 = r20.length;
            r14 = r3 < r21;
            r22 = 0;
            if (!r14) { block = 112; continue; }
            r22 = r20[r3];
          case 112:
            r0 = r16 >> r4;
            r21 = r19[r0];
            r21 = r24 + r21;
            r0 = r16 & r7;
            r9 = r23 >> r8;
            r0 = r0 << r8;
            r0 = r0 | r9;
            r16 = r19[r0];
            r21 = r21 + r16;
            r16 = r20.length;
            r14 = r1 < r16;
            r16 = r18;
            if (!r14) { block = 183; continue; }
            r1 = r23 & r11;
            r0 = r22 >> r12;
            r1 = r1 << r4;
            r1 = r1 | r0;
            r16 = r19[r1];
          case 183:
            r21 = r21 + r16;
            r16 = r20.length;
            r14 = r3 < r16;
            r16 = r18;
            if (!r14) { block = 210; continue; }
            r3 = r22 & r10;
            r16 = r19[r3];
          case 210:
            r17 = r21 + r16;
            r2 = r5 + r7;
            r16 = r20.length;
            r15 = r17;
            if (r2 < r16) { block = 58; continue; }
          case 233:
            return r15;
        }
      }
    }, env);
  }

  // F15076 · requestJson
  function make15076(env) {
    return H.capture(function requestJson(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[11];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F15077 · _requestJson
  function make15077(env) {
    return H.capture(function _requestJson() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25670(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[11] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F15078 · firstItem
  function make15078(env) {
    return H.capture(function firstItem(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg1;
      if (r2) {
        if (!(!(typeof r2 === "object"))) {
          r2 = r2.data;
          r3 = globalThis;
          r4 = H.globalValue("Array");
          r3 = r4.isArray;
          r3 = Reflect.apply(r3, r4, [r2]);
          if (r3) {
            r3 = r2.length;
            r0 = 0;
            if (!(r3 === r0)) {
              r3 = r2[0];
              r2 = null;
              if (r3) {
                r2 = null;
                if (!(!(typeof r3 === "object"))) {
                  r2 = r3;
                }
              }
              return r2;
            }
          }
          r1 = null;
          return r1;
        }
      }
      r1 = null;
      return r1;
    }, env);
  }

  // F15079 · saveGeneratedItem
  function make15079(env) {
    return H.capture(function saveGeneratedItem(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[14];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F15080 · _saveGeneratedItem
  function make15080(env) {
    return H.capture(function _saveGeneratedItem() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25671(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[14] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F15081 · registerMediaTools
  function make15081(env) {
    return H.capture(function registerMediaTools() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r4 = env;
      r9 = arguments[0];
      r0 = void 0;
      if (!(!(r9 === r0))) {
        r2 = r4[0];
        r1 = r4[1];
        r1 = r1[7];
        r1 = Reflect.apply(r2, r0, [r1]);
        r9 = r1.sourceLocalAgentText;
      }
      r2 = r4[0];
      r1 = r4[1];
      r3 = r1[8];
      r3 = Reflect.apply(r2, r0, [r3]);
      r5 = r3.registerTool;
      r6 = H.scope(env);
      r6[0] = r9;
      r3 = {name: "generate_image", description: null, parameters: null, execute: null};
      r7 = "localAgentChat.tool.generateImage.desc";
      r7 = Reflect.apply(r9, r0, [r7]);
      r3.description = r7;
      r7 = {type: "object", properties: null, required: null, additionalProperties: false};
      r8 = {prompt: null, size: null};
      r10 = {type: "string", description: null};
      r11 = "localAgentChat.tool.param.imagePrompt";
      r11 = Reflect.apply(r9, r0, [r11]);
      r10.description = r11;
      r8.prompt = r10;
      r10 = {type: "string", description: null};
      r11 = "localAgentChat.tool.param.imageSize";
      r11 = Reflect.apply(r9, r0, [r11]);
      r10.description = r11;
      r8.size = r10;
      r7.properties = r8;
      r8 = ["prompt"];
      r7.required = r8;
      r3.parameters = r7;
      r6 = H.scope(r6);
      r6[0] = r0;
      r4 = r4[2];
      r8 = r4.default;
      r7 = make33304(r6);
      r7 = Reflect.apply(r8, r0, [r7]);
      r6[0] = r7;
      r6 = make33305(r6);
      r3.execute = r6;
      r3 = Reflect.apply(r5, r0, [r3]);
      r1 = r1[8];
      r1 = Reflect.apply(r2, r0, [r1]);
      r2 = r1.registerTool;
      r3 = H.scope(env);
      r3[0] = r9;
      r1 = {name: "generate_video", description: null, parameters: null, execute: null};
      r5 = "localAgentChat.tool.generateVideo.desc";
      r5 = Reflect.apply(r9, r0, [r5]);
      r1.description = r5;
      r5 = {type: "object", properties: null, required: null, additionalProperties: false};
      r6 = {prompt: null, size: null};
      r7 = {type: "string", description: null};
      r8 = "localAgentChat.tool.param.videoPrompt";
      r8 = Reflect.apply(r9, r0, [r8]);
      r7.description = r8;
      r6.prompt = r7;
      r7 = {type: "string", description: null};
      r8 = "localAgentChat.tool.param.videoSize";
      r8 = Reflect.apply(r9, r0, [r8]);
      r7.description = r8;
      r6.size = r7;
      r5.properties = r6;
      r6 = ["prompt"];
      r5.required = r6;
      r1.parameters = r5;
      r3 = H.scope(r3);
      r3[0] = r0;
      r5 = r4.default;
      r4 = make33306(r3);
      r4 = Reflect.apply(r5, r0, [r4]);
      r3[0] = r4;
      r3 = make33307(r3);
      r1.execute = r3;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F25668
  function make25668(env) {
    return H.capture(function fn25668(arg1) {
      const get_chats = arg1.chats;
      const get_some = get_chats.some;
      const value = make33301(env);
      return Reflect.apply(get_some, get_chats, [value]);
    }, env);
  }

  // F25669
  function make25669(env) {
    return H.capture(function fn25669(arg1) {
      const get_id = arg1.id;
      const value = env[1];
      const get_channelId = value.channelId;
      return get_id === get_channelId;
    }, env);
  }

  // F25670
  function make25670(env) {
    return H.capture(function fn25670(arg1, arg2, arg3, arg4, arg5) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[4] = arg5;
      scope[6] = 0;
      scope[7] = 0;
      return H.generator(make33302(scope));
    }, env);
  }

  // F25671
  function make25671(env) {
    return H.capture(function fn25671(arg1, arg2, arg3, arg4) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[7] = 0;
      scope[8] = 0;
      return H.generator(make33303(scope));
    }, env);
  }

  // F33301
  function make33301(env) {
    return H.capture(function fn33301(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id === value;
    }, env);
  }

  // F33302 · ?anon_0_
  function make33302(env) {
    return H.capture(function fn33302(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 577; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 540; continue; }
              handler = 529;
              r2 = r4;
              r1[7] = r4;
              r7 = r1[6];
              r5 = 0;
              if (r5 === r7) { block = 214; continue; }
              r5 = 1;
              if (r3 === r5) { block = 205; continue; }
              if (r3 === r4) { block = 186; continue; }
              r5 = r1[5];
              r5[0] = r0;
              r5 = r5[0];
              r7 = r5.ok;
              r5 = r1[5];
              if (r7) { block = 153; continue; }
              r7 = globalThis;
              r9 = H.globalValue("Error");
              r8 = r5[0];
              r10 = r8.status;
              r7 = H.globalValue("HermesInternal");
              r8 = r7.concat;
              r7 = "http-";
              r18 = Reflect.apply(r8, r7, [r10]);
              r8 = void 0;
              r19 = r8;
              r7 = Reflect.construct(r9, [r18]);
              r7 = H.isObject(r7) ? r7 : r8;
              throw r7;
            case 153:
              handler = 529;
              r7 = r5[0];
              r5 = r7.json;
              r7 = Reflect.apply(r5, r7, []);
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 186:
              handler = 529;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 205:
              handler = 529;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 214:
              handler = 529;
              r5 = 1;
              if (r3 === r5) { block = 520; continue; }
              if (r3 === r4) { block = 501; continue; }
              r7 = env.p;
              r9 = H.scope(null);
              r1[5] = r9;
              r12 = r1[0];
              r15 = r1[1];
              r14 = r1[2];
              r8 = r1[3];
              r11 = r1[4];
              r10 = void 0;
              r9[0] = r10;
              r13 = r7[6];
              r9 = r12.baseUrl;
              r9 = Reflect.apply(r13, r10, [r9, r15]);
              if (r9) { block = 319; continue; }
              r13 = globalThis;
              r16 = H.globalValue("Error");
              r15 = void 0;
              r18 = "no-base-url";
              r19 = r15;
              r13 = Reflect.construct(r16, [r18]);
              r13 = H.isObject(r13) ? r13 : r15;
              throw r13;
            case 319:
              handler = 529;
              r13 = {"content-type": "application/json", accept: "application/json"};
              r16 = r12.apiKey;
              r15 = r16.trim;
              r15 = Reflect.apply(r15, r16, []);
              if (!r15) { block = 392; continue; }
              r15 = r12.apiKey;
              r12 = r15.trim;
              r16 = Reflect.apply(r12, r15, []);
              r12 = globalThis;
              r12 = H.globalValue("HermesInternal");
              r15 = r12.concat;
              r12 = "Bearer ";
              r12 = Reflect.apply(r15, r12, [r16]);
              r13.authorization = r12;
            case 392:
              handler = 529;
              if (!r8) { block = 422; continue; }
              r12 = r7[0];
              r7 = r7[1];
              r7 = r7[5];
              r7 = Reflect.apply(r12, r10, [r7]);
              r7 = r7.OPCODE_SESSION_HEADER;
              r13[r7] = r8;
            case 422:
              handler = 529;
              r12 = globalThis;
              r8 = H.globalValue("fetch");
              r7 = {method: "POST", headers: null, body: null, signal: null};
              r7.headers = r13;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r12 = Reflect.apply(r12, r13, [r14]);
              r7.body = r12;
              r7.signal = r11;
              r7 = Reflect.apply(r8, r10, [r9, r7]);
              r1[6] = r5;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 501:
              handler = 529;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 520:
              handler = 529;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 529:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[7] = r6;
              throw r5;
            case 540:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 575; continue; }
              if (r3 === r4) { block = 563; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 563:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 575:
              handler = -1;
              throw r0;
            case 577:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r18 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r18);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33303 · ?anon_0_
  function make33303(env) {
    return H.capture(function fn33303(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[8];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1291; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 1254; continue; }
              handler = 1243;
              r2 = r4;
              r1[8] = r4;
              r8 = r1[7];
              r5 = 0;
              if (r5 === r8) { block = 1051; continue; }
              r5 = 1;
              if (r5 === r8) { block = 664; continue; }
              if (r4 === r8) { block = 526; continue; }
              if (r6 === r8) { block = 350; continue; }
              r7 = 4;
              if (r7 === r8) { block = 197; continue; }
              if (r3 === r5) { block = 188; continue; }
              if (r3 === r4) { block = 169; continue; }
              r7 = r1[5];
              r8 = {id: null, name: null, path: null, size: null};
              r9 = r7[4];
              r8.id = r9;
              r9 = r7[5];
              r8.name = r9;
              r9 = r7[6];
              r8.path = r9;
              r7 = r7[10];
              r7 = r7.byteLength;
              r8.size = r7;
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 169:
              handler = 1243;
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 188:
              handler = 1243;
              r2 = r6;
              r1[8] = r6;
              throw r0;
            case 197:
              handler = 1243;
              if (r3 === r5) { block = 341; continue; }
              if (r3 === r4) { block = 322; continue; }
              r9 = r1[4];
              r7 = r1[5];
              r8 = r1[6];
              r10 = void 0;
              r22 = r10;
              r21 = r0;
              r9 = Reflect.construct(r9, [r21]);
              r9 = H.isObject(r9) ? r9 : r10;
              r7[10] = r9;
              r9 = r8[3];
              r9 = r9.default;
              r11 = r9.fs;
              r10 = r11.writeFile;
              r9 = r7[6];
              r12 = r8[9];
              r8 = r7[10];
              r7 = void 0;
              r8 = Reflect.apply(r12, r7, [r8]);
              r7 = "base64";
              r8 = Reflect.apply(r10, r11, [r9, r8, r7]);
              r7 = 5;
              r1[7] = r7;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 322:
              handler = 1243;
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 341:
              handler = 1243;
              r2 = r6;
              r1[8] = r6;
              throw r0;
            case 350:
              handler = 1243;
              if (r3 === r5) { block = 517; continue; }
              if (r3 === r4) { block = 498; continue; }
              r7 = r1[5];
              r7[9] = r0;
              r7 = r7[9];
              r9 = r7.ok;
              r7 = r1[5];
              r8 = globalThis;
              if (r9) { block = 444; continue; }
              r11 = H.globalValue("Error");
              r9 = r7[9];
              r12 = r9.status;
              r9 = H.globalValue("HermesInternal");
              r10 = r9.concat;
              r9 = "http-";
              r21 = Reflect.apply(r10, r9, [r12]);
              r10 = void 0;
              r22 = r10;
              r9 = Reflect.construct(r11, [r21]);
              r9 = H.isObject(r9) ? r9 : r10;
              throw r9;
            case 444:
              handler = 1243;
              r8 = H.globalValue("Uint8Array");
              r1[4] = r8;
              r8 = r7[9];
              r7 = r8.arrayBuffer;
              r8 = Reflect.apply(r7, r8, []);
              r7 = 4;
              r1[7] = r7;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 498:
              handler = 1243;
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 517:
              handler = 1243;
              r2 = r6;
              r1[8] = r6;
              throw r0;
            case 526:
              handler = 1243;
              if (r3 === r5) { block = 655; continue; }
              if (r3 === r4) { block = 636; continue; }
              r7 = r1[5];
              r9 = r1[6];
              r8 = {id: null, name: null, path: null, size: null};
              r10 = r7[4];
              r8.id = r10;
              r10 = r7[5];
              r8.name = r10;
              r10 = r7[6];
              r8.path = r10;
              r11 = r9[0];
              r9 = r9[1];
              r9 = r9[4];
              r10 = void 0;
              r9 = Reflect.apply(r11, r10, [r9]);
              r9 = r9.base64ByteLength;
              r7 = r7[7];
              r7 = Reflect.apply(r9, r10, [r7]);
              r8.size = r7;
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 636:
              handler = 1243;
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 655:
              handler = 1243;
              r2 = r6;
              r1[8] = r6;
              throw r0;
            case 664:
              handler = 1243;
              if (r3 === r5) { block = 1042; continue; }
              if (r3 === r4) { block = 1023; continue; }
              r7 = r1[5];
              r8 = r1[6];
              r10 = r8[0];
              r9 = r8[1];
              r9 = r9[6];
              r11 = void 0;
              r9 = Reflect.apply(r10, r11, [r9]);
              r9 = r9.newLocalAgentAttachmentId;
              r9 = Reflect.apply(r9, r11, []);
              r7[4] = r9;
              r9 = r8[8];
              r8 = r7[1];
              r8 = Reflect.apply(r9, r11, [r8]);
              r7[5] = r8;
              r21 = r7[3];
              r19 = r7[4];
              r17 = r7[1];
              r8 = globalThis;
              r9 = H.globalValue("HermesInternal");
              r13 = r9.concat;
              r18 = ".";
              r20 = "/";
              r9 = "";
              r22 = r9;
              r10 = Reflect.apply(r13, r22, [r21, r20, r19, r18, r17]);
              r7[6] = r10;
              r7 = r7[0];
              r7 = r7.b64_json;
              r10 = r9;
              if (!(typeof r7 === "string")) { block = 821; continue; }
              r7 = r1[5];
              r7 = r7[0];
              r10 = r7.b64_json;
            case 821:
              handler = 1243;
              r7 = r1[5];
              r7[7] = r10;
              r10 = r7[7];
              if (r10) { block = 953; continue; }
              r10 = r7[0];
              r10 = r10.url;
              if (!(typeof r10 === "string")) { block = 866; continue; }
              r10 = r1[5];
              r10 = r10[0];
              r9 = r10.url;
            case 866:
              handler = 1243;
              r12 = r1[5];
              r12[8] = r9;
              r9 = r12[8];
              if (r9) { block = 896; continue; }
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r9 = {value: null, done: true};
              return r9;
            case 896:
              handler = 1243;
              r10 = H.globalValue("fetch");
              r9 = r12[8];
              r8 = {signal: null};
              r12 = r12[2];
              r8.signal = r12;
              r9 = Reflect.apply(r10, r11, [r9, r8]);
              r1[7] = r6;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r8 = {value: null, done: false};
              r8.value = r9;
              return r8;
            case 953:
              handler = 1243;
              r8 = r1[6];
              r8 = r8[3];
              r8 = r8.default;
              r11 = r8.fs;
              r10 = r11.writeFile;
              r9 = r7[6];
              r8 = r7[7];
              r7 = "base64";
              r7 = Reflect.apply(r10, r11, [r9, r8, r7]);
              r1[7] = r4;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 1023:
              handler = 1243;
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1042:
              handler = 1243;
              r2 = r6;
              r1[8] = r6;
              throw r0;
            case 1051:
              handler = 1243;
              r5 = 1;
              if (r3 === r5) { block = 1234; continue; }
              if (r3 === r4) { block = 1215; continue; }
              r7 = env.p;
              r1[6] = r7;
              r10 = H.scope(null);
              r1[5] = r10;
              r8 = r1[0];
              r10[0] = r8;
              r11 = r1[1];
              r8 = r1[2];
              r10[1] = r8;
              r8 = r1[3];
              r10[2] = r8;
              r9 = void 0;
              r10[3] = r9;
              r10[4] = r9;
              r10[5] = r9;
              r10[6] = r9;
              r10[7] = r9;
              r10[8] = r9;
              r10[9] = r9;
              r10[10] = r9;
              r8 = r7[7];
              r8 = Reflect.apply(r8, r9, [r11]);
              r10[3] = r8;
              r10 = r7[0];
              r7 = r7[1];
              r7 = r7[4];
              r7 = Reflect.apply(r10, r9, [r7]);
              r7 = r7.ensureAttachmentDirectory;
              r7 = Reflect.apply(r7, r9, [r8]);
              r1[7] = r5;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 1215:
              handler = 1243;
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1234:
              handler = 1243;
              r2 = r6;
              r1[8] = r6;
              throw r0;
            case 1243:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[8] = r6;
              throw r5;
            case 1254:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 1289; continue; }
              if (r3 === r4) { block = 1277; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1277:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1289:
              handler = -1;
              throw r0;
            case 1291:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
              r21 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r21);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33304
  function make33304(env) {
    return H.capture(function fn33304(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make37189(scope));
    }, env);
  }

  // F33305 · execute
  function make33305(env) {
    return H.capture(function execute(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F33306
  function make33306(env) {
    return H.capture(function fn33306(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make37190(scope));
    }, env);
  }

  // F33307 · execute
  function make33307(env) {
    return H.capture(function execute(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F37189 · ?anon_0_
  function make37189(env) {
    return H.capture(function fn37189(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1196; continue; }
              r0 = arg2;
              r3 = arg1;
              r26 = r2;
              r7 = 3;
              r5 = 1;
              r25 = 0;
              r24 = "images/generations";
              r23 = void 0;
              r22 = "1024x1024";
              r21 = "localAgentChat.tool.image.noModel";
              r20 = false;
              r19 = "image";
              r18 = "localAgentChat.tool.image.noPrompt";
              r17 = env.p;
              r16 = "";
              r15 = "localAgentChat.tool.image.failed";
              r14 = "image-failed";
              r13 = globalThis;
              r12 = "png";
              r11 = "localAgentChat.tool.image.generated";
              r10 = true;
              r9 = "localAgentChat.tool.image.empty";
              if (r26 === r7) { block = 1162; continue; }
            case 105:
              handler = 1127;
              r2 = r4;
              r1[7] = r4;
              r26 = r1[6];
              if (r25 === r26) { block = 739; continue; }
              if (r5 === r26) { block = 560; continue; }
              if (r4 === r26) { block = 177; continue; }
              if (r3 === r5) { block = 168; continue; }
              r26 = r0;
              if (!(r3 === r4)) { block = 236; continue; }
              r1[5] = r25;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r27 = {value: null, done: true};
              r27.value = r0;
              return r27;
            case 168:
              handler = 1127;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 177:
              handler = 1127;
              if (r3 === r5) { block = 551; continue; }
              if (r3 === r4) { block = 528; continue; }
              r27 = r1[2];
              r28 = r1[3];
              r27[1] = r0;
              r28 = r28.p.p;
              r29 = r28[12];
              r28 = r27[1];
              r28 = Reflect.apply(r29, r23, [r28]);
              r27[2] = r28;
              r27 = r27[2];
              r26 = null;
              if (r27) { block = 453; continue; }
            case 236:
              handler = 1127;
              r31 = r1[2];
              r31[3] = r26;
              r26 = r31[3];
              r27 = r1[3];
              r28 = r27.p.p;
              r28 = r28[4];
              r27 = r27.p;
              r27 = r27[0];
              if (r26) { block = 316; continue; }
              r29 = Reflect.apply(r27, r23, [r9]);
              r26 = {errorCode: "empty-image-response"};
              r29 = Reflect.apply(r28, r23, [r20, r29, r26]);
              r1[5] = r25;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r26 = {value: null, done: true};
              r26.value = r29;
              return r26;
            case 316:
              handler = 1127;
              r26 = {name: null};
              r29 = r31[3];
              r29 = r29.name;
              r26.name = r29;
              r27 = Reflect.apply(r27, r23, [r11, r26]);
              r26 = {data: null};
              r29 = {attachment: null};
              r30 = {id: null, kind: "image", name: null, path: null, size: null, remoteUrl: ""};
              r32 = r31[3];
              r32 = r32.id;
              r30.id = r32;
              r32 = r31[3];
              r32 = r32.name;
              r30.name = r32;
              r32 = r31[3];
              r32 = r32.path;
              r30.path = r32;
              r31 = r31[3];
              r31 = r31.size;
              r30.size = r31;
              r29.attachment = r30;
              r26.data = r29;
              r27 = Reflect.apply(r28, r23, [r10, r27, r26]);
              r1[5] = r25;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r26 = {value: null, done: true};
              r26.value = r27;
              return r26;
            case 453:
              handler = 1127;
              r26 = r1[2];
              r27 = r1[3];
              r27 = r27.p.p;
              r29 = r27[13];
              r38 = r26[2];
              r27 = r26[0];
              r37 = r27.chatId;
              r26 = r26[0];
              r35 = r26.signal;
              r39 = void 0;
              r36 = r12;
              r27 = Reflect.apply(r29, r39, [r38, r37, r36, r35]);
              r1[6] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r26 = {value: null, done: false};
              r26.value = r27;
              return r26;
            case 528:
              handler = 1127;
              r1[5] = r25;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r26 = {value: null, done: true};
              r26.value = r0;
              return r26;
            case 551:
              handler = 1127;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 560:
              handler = 1127;
              r26 = r1[2];
              r27 = r1[4];
              r6 = r27;
              r1[5] = r25;
              r26[5] = r27;
              r27 = r26[5];
              r26 = H.globalValue("Error");
              r26 = r27 instanceof r26;
              r27 = r14;
              if (!r26) { block = 655; continue; }
              r26 = r1[2];
              r29 = new RegExp("^http-\\d+$", "");
              r28 = r29.test;
              r26 = r26[5];
              r26 = r26.message;
              r26 = Reflect.apply(r28, r29, [r26]);
              r27 = r14;
              if (!r26) { block = 655; continue; }
              r26 = r1[2];
              r26 = r26[5];
              r27 = r26.message;
            case 655:
              handler = 1127;
              r29 = r1[2];
              r26 = r1[3];
              r29[4] = r27;
              r27 = r26.p.p;
              r28 = r27[4];
              r26 = r26.p;
              r27 = r26[0];
              r26 = {code: null};
              r29 = r29[4];
              r26.code = r29;
              r27 = Reflect.apply(r27, r23, [r15, r26]);
              r26 = {errorCode: "image-failed"};
              r27 = Reflect.apply(r28, r23, [r20, r27, r26]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r26 = {value: null, done: true};
              r26.value = r27;
              return r26;
            case 739:
              handler = 1127;
              if (r3 === r5) { block = 1118; continue; }
              if (r3 === r4) { block = 1099; continue; }
              r1[3] = r17;
              r27 = H.scope(null);
              r1[2] = r27;
              r29 = r1[0];
              r26 = r1[1];
              r27[0] = r26;
              r27[1] = r23;
              r27[2] = r23;
              r27[3] = r23;
              r27[4] = r23;
              r27 = r29.prompt;
              r31 = r16;
              if (!(typeof r27 === "string")) { block = 827; continue; }
              r28 = r29.prompt;
              r27 = r28.trim;
              r31 = Reflect.apply(r27, r28, []);
            case 827:
              handler = 1127;
              r28 = r17.p.p;
              if (r31) { block = 887; continue; }
              r32 = r28[4];
              r27 = r17.p;
              r27 = r27[0];
              r30 = Reflect.apply(r27, r23, [r18]);
              r27 = {errorCode: "bad-arguments"};
              r30 = Reflect.apply(r32, r23, [r20, r30, r27]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r27 = {value: null, done: true};
              r27.value = r30;
              return r27;
            case 887:
              handler = 1127;
              r30 = r28[5];
              r27 = r26.chatId;
              r32 = Reflect.apply(r30, r23, [r27, r19]);
              if (r32) { block = 959; continue; }
              r33 = r28[4];
              r27 = r17.p;
              r27 = r27[0];
              r30 = Reflect.apply(r27, r23, [r21]);
              r27 = {errorCode: "no-image-model"};
              r30 = Reflect.apply(r33, r23, [r20, r30, r27]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r27 = {value: null, done: true};
              r27.value = r30;
              return r27;
            case 959:
              handler = 1127;
              r30 = r29.size;
              r27 = r22;
              if (!(typeof r30 === "string")) { block = 1009; continue; }
              r33 = r29.size;
              r30 = r33.trim;
              r30 = Reflect.apply(r30, r33, []);
              r27 = r22;
              if (!r30) { block = 1009; continue; }
              r30 = r29.size;
              r29 = r30.trim;
              r27 = Reflect.apply(r29, r30, []);
            case 1009:
              handler = 1127;
              r1[5] = r5;
              r30 = r28[10];
              r38 = r32.channel;
              r28 = {model: null, prompt: null, n: 1, size: null};
              r32 = r32.model;
              r28.model = r32;
              r28.prompt = r31;
              r28.size = r27;
              r35 = r26.chatId;
              r34 = r26.signal;
              r39 = void 0;
              r37 = r24;
              r36 = r28;
              r27 = Reflect.apply(r30, r39, [r38, r37, r36, r35, r34]);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r26 = {value: null, done: false};
              r26.value = r27;
              return r26;
            case 1099:
              handler = 1127;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r26 = {value: null, done: true};
              r26.value = r0;
              return r26;
            case 1118:
              handler = 1127;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 1127:
              handler = -1;
              r26 = caught;
              r6 = r26;
              r1[4] = r26;
              r26 = r1[5];
              if (r25 === r26) { block = 1153; continue; }
              r1[6] = r5;
              block = 105; continue;
            case 1153:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 1162:
              handler = -1;
              if (r3 === r5) { block = 1194; continue; }
              if (r3 === r4) { block = 1182; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1182:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1194:
              handler = -1;
              throw r0;
            case 1196:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r38 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r38);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37190 · ?anon_0_
  function make37190(env) {
    return H.capture(function fn37190(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1056; continue; }
              r0 = arg2;
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r21 = 0;
              r20 = "videos/generations";
              r19 = void 0;
              r18 = "localAgentChat.tool.video.noModel";
              r17 = false;
              r16 = "video";
              r15 = "localAgentChat.tool.video.noPrompt";
              r14 = env.p;
              r13 = "";
              r12 = "localAgentChat.tool.video.unsupported";
              r11 = "mp4";
              r10 = "localAgentChat.tool.video.generated";
              r9 = true;
              if (r6 === r7) { block = 1022; continue; }
            case 87:
              handler = 994;
              r2 = r4;
              r1[6] = r4;
              r6 = r1[5];
              if (r21 === r6) { block = 607; continue; }
              if (r5 === r6) { block = 542; continue; }
              if (r4 === r6) { block = 159; continue; }
              if (r3 === r5) { block = 150; continue; }
              r6 = r0;
              if (!(r3 === r4)) { block = 218; continue; }
              r1[4] = r21;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 150:
              handler = 994;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 159:
              handler = 994;
              if (r3 === r5) { block = 533; continue; }
              if (r3 === r4) { block = 510; continue; }
              r22 = r1[2];
              r23 = r1[3];
              r22[1] = r0;
              r23 = r23.p.p;
              r24 = r23[12];
              r23 = r22[1];
              r23 = Reflect.apply(r24, r19, [r23]);
              r22[2] = r23;
              r22 = r22[2];
              r6 = null;
              if (r22) { block = 435; continue; }
            case 218:
              handler = 994;
              r26 = r1[2];
              r26[3] = r6;
              r6 = r26[3];
              r22 = r1[3];
              r23 = r22.p.p;
              r23 = r23[4];
              r22 = r22.p;
              r22 = r22[0];
              if (r6) { block = 298; continue; }
              r24 = Reflect.apply(r22, r19, [r12]);
              r6 = {errorCode: "video-unsupported"};
              r24 = Reflect.apply(r23, r19, [r17, r24, r6]);
              r1[4] = r21;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r24;
              return r6;
            case 298:
              handler = 994;
              r6 = {name: null};
              r24 = r26[3];
              r24 = r24.name;
              r6.name = r24;
              r22 = Reflect.apply(r22, r19, [r10, r6]);
              r6 = {data: null};
              r24 = {attachment: null};
              r25 = {id: null, kind: "file", name: null, path: null, size: null, remoteUrl: ""};
              r27 = r26[3];
              r27 = r27.id;
              r25.id = r27;
              r27 = r26[3];
              r27 = r27.name;
              r25.name = r27;
              r27 = r26[3];
              r27 = r27.path;
              r25.path = r27;
              r26 = r26[3];
              r26 = r26.size;
              r25.size = r26;
              r24.attachment = r25;
              r6.data = r24;
              r22 = Reflect.apply(r23, r19, [r9, r22, r6]);
              r1[4] = r21;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r22;
              return r6;
            case 435:
              handler = 994;
              r6 = r1[2];
              r22 = r1[3];
              r22 = r22.p.p;
              r24 = r22[13];
              r33 = r6[2];
              r22 = r6[0];
              r32 = r22.chatId;
              r6 = r6[0];
              r30 = r6.signal;
              r34 = void 0;
              r31 = r11;
              r22 = Reflect.apply(r24, r34, [r33, r32, r31, r30]);
              r1[5] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r22;
              return r6;
            case 510:
              handler = 994;
              r1[4] = r21;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 533:
              handler = 994;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 542:
              handler = 994;
              r6 = r1[3];
              r1[4] = r21;
              r22 = r6.p.p;
              r23 = r22[4];
              r6 = r6.p;
              r6 = r6[0];
              r22 = Reflect.apply(r6, r19, [r12]);
              r6 = {errorCode: "video-unsupported"};
              r22 = Reflect.apply(r23, r19, [r17, r22, r6]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r22;
              return r6;
            case 607:
              handler = 994;
              if (r3 === r5) { block = 985; continue; }
              if (r3 === r4) { block = 966; continue; }
              r1[3] = r14;
              r22 = H.scope(null);
              r1[2] = r22;
              r25 = r1[0];
              r6 = r1[1];
              r22[0] = r6;
              r22[1] = r19;
              r22[2] = r19;
              r22[3] = r19;
              r22 = r25.prompt;
              r26 = r13;
              if (!(typeof r22 === "string")) { block = 691; continue; }
              r23 = r25.prompt;
              r22 = r23.trim;
              r26 = Reflect.apply(r22, r23, []);
            case 691:
              handler = 994;
              r23 = r14.p.p;
              if (r26) { block = 751; continue; }
              r27 = r23[4];
              r22 = r14.p;
              r22 = r22[0];
              r24 = Reflect.apply(r22, r19, [r15]);
              r22 = {errorCode: "bad-arguments"};
              r24 = Reflect.apply(r27, r19, [r17, r24, r22]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r24;
              return r22;
            case 751:
              handler = 994;
              r24 = r23[5];
              r22 = r6.chatId;
              r22 = Reflect.apply(r24, r19, [r22, r16]);
              if (r22) { block = 823; continue; }
              r28 = r23[4];
              r24 = r14.p;
              r24 = r24[0];
              r27 = Reflect.apply(r24, r19, [r18]);
              r24 = {errorCode: "no-video-model"};
              r27 = Reflect.apply(r28, r19, [r17, r27, r24]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r24 = {value: null, done: true};
              r24.value = r27;
              return r24;
            case 823:
              handler = 994;
              r27 = r25.size;
              r24 = void 0;
              if (!(typeof r27 === "string")) { block = 871; continue; }
              r28 = r25.size;
              r27 = r28.trim;
              r27 = Reflect.apply(r27, r28, []);
              r24 = void 0;
              if (!r27) { block = 871; continue; }
              r27 = r25.size;
              r25 = r27.trim;
              r24 = Reflect.apply(r25, r27, []);
            case 871:
              handler = 994;
              r1[4] = r5;
              r25 = {model: null, prompt: null, n: 1};
              r27 = r22.model;
              r25.model = r27;
              r25.prompt = r26;
              if (!r24) { block = 907; continue; }
              r25.size = r24;
            case 907:
              handler = 994;
              r24 = r23[10];
              r33 = r22.channel;
              r30 = r6.chatId;
              r29 = r6.signal;
              r34 = void 0;
              r32 = r20;
              r31 = r25;
              r22 = Reflect.apply(r24, r34, [r33, r32, r31, r30, r29]);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r22;
              return r6;
            case 966:
              handler = 994;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 985:
              handler = 994;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 994:
              handler = -1;
              r6 = caught;
              r22 = r1[4];
              if (r21 === r22) { block = 1013; continue; }
              r1[5] = r5;
              block = 87; continue;
            case 1013:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 1022:
              handler = -1;
              if (r3 === r5) { block = 1054; continue; }
              if (r3 === r4) { block = 1042; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1042:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1054:
              handler = -1;
              throw r0;
            case 1056:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r33 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r33);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2143(void 0);
};
