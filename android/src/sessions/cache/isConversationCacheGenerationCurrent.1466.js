// Metro 1466 · isConversationCacheGenerationCurrent
module.exports = function(H) {
  // F1467
  function make1467(env) {
    return H.capture(function module1466(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[7] = make10410(scope);
      scope[8] = make10411(scope);
      scope[18] = make10412(scope);
      const fn_isConversationCacheGenerationCurrent = make10415(scope);
      scope[20] = fn_isConversationCacheGenerationCurrent;
      scope[21] = make10416(scope);
      scope[23] = make10418(scope);
      scope[24] = make10419(void 0);
      scope[25] = make10420(scope);
      scope[26] = make10421(void 0);
      scope[27] = make10422(scope);
      scope[28] = make10423(scope);
      scope[29] = make10424(void 0);
      scope[30] = make10425(scope);
      scope[31] = make10426(scope);
      scope[32] = make10427(scope);
      scope[33] = make10429(scope);
      scope[34] = make10430(scope);
      scope[35] = make10431(scope);
      scope[36] = make10434(scope);
      scope[37] = make10436(scope);
      scope[38] = make10438(scope);
      scope[39] = make10440(scope);
      scope[40] = make10442(scope);
      scope[41] = make10444(scope);
      const fn_cacheWatermark = make10449(scope);
      scope[42] = fn_cacheWatermark;
      scope[43] = make10450(void 0);
      scope[44] = make10452(scope);
      scope[45] = make10453(scope);
      scope[46] = make10454(scope);
      scope[47] = make10456(scope);
      scope[49] = make10457(scope);
      scope[50] = make10458(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.appendConversationCacheTail = make10441(scope);
      exports.cacheWatermark = fn_cacheWatermark;
      exports.cachedConversationCache = make10432(scope);
      exports.clearAllConversationCaches = make10461(scope);
      exports.clearConversationCache = make10447(scope);
      exports.clearConversationCaches = make10459(scope);
      exports.conversationCacheBehindChunks = make10437(scope);
      exports.conversationCacheBytes = make10460(scope);
      exports.conversationCacheGeneration = make10414(scope);
      exports.conversationCacheRevision = make10413(scope);
      exports.conversationCacheWatermark = make10433(scope);
      exports.isConversationCacheGenerationCurrent = fn_isConversationCacheGenerationCurrent;
      exports.isConversationSessionArchived = make10446(scope);
      exports.loadConversationCache = make10428(scope);
      exports.loadConversationSnapshot = make10443(scope);
      exports.loadConversationWindow = make10435(scope);
      exports.markConversationSessionActive = make10445(scope);
      exports.markConversationSessionArchived = make10448(scope);
      exports.readConversationBehindChunk = make10439(scope);
      exports.runConversationCacheTransaction = make10417(scope);
      exports.saveConversationCache = make10451(scope);
      exports.saveConversationSnapshot = make10455(scope);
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
      scope[4] = 200;
      scope[5] = "/meta";
      scope[6] = "/chunk/";
      scope[9] = 4;
      scope[10] = 240;
      scope[11] = 8;
      const global_Set = H.globalValue("Set");
      const value8 = Reflect.construct(global_Set, []);
      const value9 = H.isObject(value8) ? value8 : void 0;
      scope[12] = value9;
      const global_Map = H.globalValue("Map");
      const value10 = Reflect.construct(global_Map, []);
      const value11 = H.isObject(value10) ? value10 : void 0;
      scope[13] = value11;
      const global_Map2 = H.globalValue("Map");
      const value12 = Reflect.construct(global_Map2, []);
      const value13 = H.isObject(value12) ? value12 : void 0;
      scope[14] = value13;
      const global_Map3 = H.globalValue("Map");
      const value14 = Reflect.construct(global_Map3, []);
      const value15 = H.isObject(value14) ? value14 : void 0;
      scope[15] = value15;
      const global_Map4 = H.globalValue("Map");
      const value16 = Reflect.construct(global_Map4, []);
      const value17 = H.isObject(value16) ? value16 : void 0;
      scope[16] = value17;
      const global_Map5 = H.globalValue("Map");
      const value18 = Reflect.construct(global_Map5, []);
      const value19 = H.isObject(value18) ? value18 : void 0;
      scope[17] = value19;
      scope[19] = 0;
      const global_Map6 = H.globalValue("Map");
      const value20 = Reflect.construct(global_Map6, []);
      const value21 = H.isObject(value20) ? value20 : void 0;
      scope[22] = value21;
      const global_WeakMap = H.globalValue("WeakMap");
      const value22 = Reflect.construct(global_WeakMap, []);
      const value23 = H.isObject(value22) ? value22 : void 0;
      scope[48] = value23;
      scope[51] = "@dsh/conversation-cache/v1/";
      return void 0;
    }, env);
  }

  // F10410 · metaKeyOf
  function make10410(env) {
    return H.capture(function metaKeyOf(arg1) {
      const value = env[5];
      return arg1 + value;
    }, env);
  }

  // F10411 · chunkKeyOf
  function make10411(env) {
    return H.capture(function chunkKeyOf(arg1, arg2) {
      const value = env[6];
      const value2 = arg1 + value;
      const global_String = H.globalValue("String");
      const value3 = global_String(arg2);
      const get_padStart = value3.padStart;
      const value4 = Reflect.apply(get_padStart, value3, [6, "0"]);
      return value2 + value4;
    }, env);
  }

  // F10412 · generationOf
  function make10412(env) {
    return H.capture(function generationOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[13];
      r2 = r3.get;
      r1 = arg1;
      r1 = Reflect.apply(r2, r3, [r1]);
      if (!(r1)) {
        r1 = 0;
      }
      return r1;
    }, env);
  }

  // F10413 · conversationCacheRevision
  function make10413(env) {
    return H.capture(function conversationCacheRevision() {
      return env[19];
    }, env);
  }

  // F10414 · conversationCacheGeneration
  function make10414(env) {
    return H.capture(function conversationCacheGeneration(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r4 = r2[0];
      r3 = r2[1];
      r3 = r3[3];
      r1 = void 0;
      r3 = Reflect.apply(r4, r1, [r3]);
      r4 = r3.identitySegment;
      r3 = arg1;
      r4 = Reflect.apply(r4, r1, [r3]);
      r3 = "@dsh/conversation-cache/v1/";
      r5 = r3 + r4;
      r3 = globalThis;
      r4 = H.globalValue("encodeURIComponent");
      r3 = arg2;
      r4 = Reflect.apply(r4, r1, [r3]);
      r3 = "/";
      r3 = r5 + r3;
      r4 = r3 + r4;
      r3 = r2[13];
      r2 = r3.get;
      r2 = Reflect.apply(r2, r3, [r4]);
      if (!(r2)) {
        r2 = 0;
      }
      return r2;
    }, env);
  }

  // F10415 · isConversationCacheGenerationCurrent
  function make10415(env) {
    return H.capture(function isConversationCacheGenerationCurrent(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r5 = r3[0];
      r4 = r3[1];
      r4 = r4[3];
      r1 = void 0;
      r4 = Reflect.apply(r5, r1, [r4]);
      r5 = r4.identitySegment;
      r4 = arg1;
      r5 = Reflect.apply(r5, r1, [r4]);
      r4 = "@dsh/conversation-cache/v1/";
      r6 = r4 + r5;
      r4 = globalThis;
      r5 = H.globalValue("encodeURIComponent");
      r4 = arg2;
      r5 = Reflect.apply(r5, r1, [r4]);
      r4 = "/";
      r4 = r6 + r4;
      r5 = r4 + r5;
      r6 = r3[12];
      r4 = r6.has;
      r4 = Reflect.apply(r4, r6, [r5]);
      r1 = !r4;
      if (!(r4)) {
        r4 = r3[13];
        r3 = r4.get;
        r4 = Reflect.apply(r3, r4, [r5]);
        if (!(r4)) {
          r4 = 0;
        }
        r3 = arg3;
        r1 = r3 === r4;
      }
      return r1;
    }, env);
  }

  // F10416 · cacheKey
  function make10416(env) {
    return H.capture(function cacheKey(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_identitySegment = value4.identitySegment;
      const value5 = get_identitySegment(arg1);
      const value6 = "@dsh/conversation-cache/v1/" + value5;
      const global_encodeURIComponent = H.globalValue("encodeURIComponent");
      const value7 = global_encodeURIComponent(arg2);
      const value8 = value6 + "/";
      return value8 + value7;
    }, env);
  }

  // F10417 · runConversationCacheTransaction
  function make10417(env) {
    return H.capture(function runConversationCacheTransaction(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = env;
      r2 = H.scope(env);
      r4 = r3[0];
      r1 = r3[1];
      r1 = r1[3];
      r0 = void 0;
      r1 = Reflect.apply(r4, r0, [r1]);
      r4 = r1.identitySegment;
      r1 = arg1;
      r4 = Reflect.apply(r4, r0, [r1]);
      r1 = "@dsh/conversation-cache/v1/";
      r6 = r1 + r4;
      r1 = globalThis;
      r5 = H.globalValue("encodeURIComponent");
      r4 = arg2;
      r5 = Reflect.apply(r5, r0, [r4]);
      r4 = "/";
      r4 = r6 + r4;
      r6 = r4 + r5;
      r2[0] = r6;
      r5 = r3[22];
      r3 = r5.get;
      r7 = Reflect.apply(r3, r5, [r6]);
      if (!(r7)) {
        r3 = H.globalValue("Promise");
        r1 = r3.resolve;
        r7 = Reflect.apply(r1, r3, []);
      }
      r4 = arg3;
      r3 = r7.catch;
      r1 = make22616(r0);
      r3 = Reflect.apply(r3, r7, [r1]);
      r1 = r3.then;
      r1 = Reflect.apply(r1, r3, [r4]);
      r7 = r1.then;
      r4 = make22618(r0);
      r3 = make22617(r0);
      r4 = Reflect.apply(r7, r1, [r3, r4]);
      r2[1] = r4;
      r3 = r5.set;
      r3 = Reflect.apply(r3, r5, [r6, r4]);
      r3 = r4.then;
      r2 = make22619(r2);
      r2 = Reflect.apply(r3, r4, [r2]);
      return r1;
    }, env);
  }

  // F10418 · isMessage
  function make10418(env) {
    return H.capture(function isMessage(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r5 = arg1;
            r7 = r6[0];
            r6 = r6[1];
            r6 = r6[3];
            r3 = void 0;
            r6 = Reflect.apply(r7, r3, [r6]);
            r6 = r6.isRecord;
            r6 = Reflect.apply(r6, r3, [r5]);
            if (!r6) { block = 304; continue; }
            r6 = r5.id;
            if (!(typeof r6 === "string")) { block = 304; continue; }
            r6 = r5.id;
            r6 = r6.length;
            r1 = 0;
            if (r6 === r1) { block = 304; continue; }
            r6 = r5.id;
            r6 = r6.length;
            r0 = 1024;
            if (r6 > r0) { block = 304; continue; }
            r7 = r5.text;
            r6 = r5.kind;
            if (r7 === r3) { block = 141; continue; }
            r2 = !(typeof r7 === "string");
            if (!(typeof r7 === "string")) { block = 139; continue; }
            r7 = r7.length;
            r0 = 524288;
            r2 = r7 > r0;
          case 139:
            block = 149; continue;
          case 141:
            r4 = typeof r6 === "string";
            r2 = !r4;
          case 149:
            if (r2) { block = 300; continue; }
            r7 = r5.seq;
            r8 = r5.time;
            if (!(typeof r7 === "number")) { block = 296; continue; }
            r6 = globalThis;
            r10 = H.globalValue("Number");
            r9 = r10.isSafeInteger;
            r9 = Reflect.apply(r9, r10, [r7]);
            if (!r9) { block = 296; continue; }
            if (r7 < r1) { block = 296; continue; }
            if (!(typeof r8 === "number")) { block = 296; continue; }
            r7 = H.globalValue("Number");
            r6 = r7.isFinite;
            r6 = Reflect.apply(r6, r7, [r8]);
            if (!r6) { block = 296; continue; }
            r6 = r5.role;
            if (r6 === r3) { block = 262; continue; }
            r7 = r5.role;
            r6 = "user";
            if (r7 === r6) { block = 262; continue; }
            r7 = r5.role;
            r6 = "assistant";
            if (!(r7 === r6)) { block = 292; continue; }
          case 262:
            r6 = r5.kind;
            if (r6 === r3) { block = 284; continue; }
            r5 = r5.kind;
            if (!(typeof r5 === "string")) { block = 288; continue; }
          case 284:
            r3 = true;
            return r3;
          case 288:
            r3 = false;
            return r3;
          case 292:
            r3 = false;
            return r3;
          case 296:
            r3 = false;
            return r3;
          case 300:
            r3 = false;
            return r3;
          case 304:
            r3 = false;
            return r3;
        }
      }
    }, env);
  }

  // F10419 · textNormalized
  function make10419(env) {
    return H.capture(function textNormalized(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = arg1;
      r1 = r2.text;
      r0 = r2;
      if (!(typeof r1 === "string")) {
        r1 = {};
        r4 = r1;
        r3 = r2;
        r2 = H.spread(r4, r3);
        r2 = "";
        H.own(r1, "text", r2);
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F10420 · chunksOf
  function make10420(env) {
    return H.capture(function chunksOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r5 = arg1;
            r3 = [];
            r4 = r5.length;
            r0 = 0;
            r2 = r0 < r4;
            if (!r2) { block = 65; continue; }
          case 24:
            r7 = r3.push;
            r4 = r5.slice;
            r2 = r6[4];
            r1 = r0 + r2;
            r4 = Reflect.apply(r4, r5, [r0, r1]);
            r4 = Reflect.apply(r7, r3, [r4]);
            r4 = r5.length;
            r0 = r1;
            if (r0 < r4) { block = 24; continue; }
          case 65:
            return r3;
        }
      }
    }, env);
  }

  // F10421 · sameChunk
  function make10421(env) {
    return H.capture(function sameChunk(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arg1;
            if (!r6) { block = 76; continue; }
            r5 = arg2;
            r7 = r6.length;
            r4 = r5.length;
            if (!(r7 === r4)) { block = 76; continue; }
            r4 = r6.length;
            r0 = 0;
            r3 = r0 < r4;
            r2 = 1;
            if (!r3) { block = 68; continue; }
          case 40:
            r7 = r6[r0];
            r4 = r5[r0];
            r1 = r0;
            if (!(r7 === r4)) { block = 72; continue; }
            r0 = r1 + r2;
            r4 = r6.length;
            if (r0 < r4) { block = 40; continue; }
          case 68:
            r3 = true;
            return r3;
          case 72:
            r3 = false;
            return r3;
          case 76:
            r3 = false;
            return r3;
        }
      }
    }, env);
  }

  // F10422 · isChunkHeader
  function make10422(env) {
    return H.capture(function isChunkHeader(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r4 = arg1;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[3];
      r1 = void 0;
      r2 = Reflect.apply(r3, r1, [r2]);
      r2 = r2.isRecord;
      r2 = Reflect.apply(r2, r1, [r4]);
      if (r2) {
        r2 = r4.v;
        r0 = 1;
        if (!(!(r2 === r0))) {
          r3 = r4.chunks;
          r5 = r4.lastSeq;
          r2 = typeof r5 === "number";
          if (!(!(typeof r5 === "number"))) {
            r5 = globalThis;
            r7 = H.globalValue("Number");
            r6 = r7.isSafeInteger;
            r5 = r4.lastSeq;
            r2 = Reflect.apply(r6, r7, [r5]);
          }
          if (r2) {
            r5 = r4.lastSeq;
            r0 = 0;
            r2 = r5 >= r0;
          }
          if (r2) {
            r5 = r4.hasMore;
            r2 = typeof r5 === "boolean";
          }
          if (r2) {
            r5 = r4.savedAt;
            r2 = typeof r5 === "number";
          }
          if (r2) {
            r5 = globalThis;
            r7 = H.globalValue("Number");
            r6 = r7.isSafeInteger;
            r5 = r4.savedAt;
            r2 = Reflect.apply(r6, r7, [r5]);
          }
          if (r2) {
            r4 = r4.savedAt;
            r0 = 0;
            r2 = r4 >= r0;
          }
          if (r2) {
            r2 = typeof r3 === "number";
          }
          if (r2) {
            r4 = globalThis;
            r5 = H.globalValue("Number");
            r4 = r5.isSafeInteger;
            r2 = Reflect.apply(r4, r5, [r3]);
          }
          if (r2) {
            r0 = 0;
            r2 = r3 >= r0;
          }
          return r2;
        }
      }
      r1 = false;
      return r1;
    }, env);
  }

  // F10423 · parseHeader
  function make10423(env) {
    return H.capture(function parseHeader(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = arg1;
              r3 = void 0;
              r1 = void 0;
              if (r5) { block = 14; continue; }
              r0 = null;
              return r0;
            case 14:
              handler = 57;
              r0 = env;
              r2 = globalThis;
              r4 = H.globalValue("JSON");
              r2 = r4.parse;
              r2 = Reflect.apply(r2, r4, [r5]);
              r1 = r2;
              r0 = r0[27];
              r2 = Reflect.apply(r0, r3, [r2]);
              r0 = null;
              if (!r2) { block = 55; continue; }
              r0 = r1;
            case 55:
              handler = -1;
              return r0;
            case 57:
              handler = -1;
              r0 = caught;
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

  // F10424 · chunkHeader
  function make10424(env) {
    return H.capture(function chunkHeader(arg1) {
      const global_JSON = H.globalValue("JSON");
      const get_stringify = global_JSON.stringify;
      return Reflect.apply(get_stringify, global_JSON, [arg1]);
    }, env);
  }

  // F10425 · parseChunk
  function make10425(env) {
    return H.capture(function parseChunk(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = void 0;
              handler = 75;
              r4 = arg1;
              r1 = globalThis;
              r3 = H.globalValue("JSON");
              r2 = r3.parse;
              r3 = Reflect.apply(r2, r3, [r4]);
              r0 = r3;
              r2 = H.globalValue("Array");
              r1 = r2.isArray;
              r1 = Reflect.apply(r1, r2, [r3]);
              if (!r1) { block = 69; continue; }
              r1 = env;
              r3 = r0;
              r2 = r3.every;
              r1 = r1[23];
              r1 = Reflect.apply(r2, r3, [r1]);
              if (r1) { block = 73; continue; }
            case 69:
              handler = -1;
              r1 = null;
              return r1;
            case 73:
              handler = -1;
              return r0;
            case 75:
              handler = -1;
              r0 = caught;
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

  // F10426 · readChunks
  function make10426(env) {
    return H.capture(function readChunks(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[32];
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

  // F10427 · _readChunks
  function make10427(env) {
    return H.capture(function _readChunks() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22620(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[32] = r2;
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

  // F10428 · loadConversationCache
  function make10428(env) {
    return H.capture(function loadConversationCache(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[33];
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

  // F10429 · _loadConversationCache
  function make10429(env) {
    return H.capture(function _loadConversationCache() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22621(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[33] = r2;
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

  // F10430 · loadConversationCacheInner
  function make10430(env) {
    return H.capture(function loadConversationCacheInner(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[35];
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

  // F10431 · _loadConversationCacheInner
  function make10431(env) {
    return H.capture(function _loadConversationCacheInner() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22622(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[35] = r2;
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

  // F10432 · cachedConversationCache
  function make10432(env) {
    return H.capture(function cachedConversationCache(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r3 = r4[0];
            r2 = r4[1];
            r2 = r2[3];
            r1 = void 0;
            r2 = Reflect.apply(r3, r1, [r2]);
            r3 = r2.identitySegment;
            r2 = arg1;
            r3 = Reflect.apply(r3, r1, [r2]);
            r2 = "@dsh/conversation-cache/v1/";
            r6 = r2 + r3;
            r2 = globalThis;
            r5 = H.globalValue("encodeURIComponent");
            r3 = arg2;
            r5 = Reflect.apply(r5, r1, [r3]);
            r3 = "/";
            r3 = r6 + r3;
            r6 = r3 + r5;
            r5 = r4[12];
            r3 = r5.has;
            r3 = Reflect.apply(r3, r5, [r6]);
            if (r3) { block = 246; continue; }
            r5 = r4[16];
            r3 = r5.get;
            r7 = Reflect.apply(r3, r5, [r6]);
            r5 = r4[17];
            r3 = r5.get;
            r3 = Reflect.apply(r3, r5, [r6]);
            if (!r7) { block = 128; continue; }
            if (r3) { block = 132; continue; }
          case 128:
            r1 = null;
            return r1;
          case 132:
            r5 = r4[14];
            r4 = r5.set;
            r8 = H.globalValue("Date");
            r2 = r8.now;
            r2 = Reflect.apply(r2, r8, []);
            r2 = Reflect.apply(r4, r5, [r6, r2]);
            r2 = {items: null, lastSeq: null, hasMore: null, savedAt: null};
            r6 = [];
            r5 = r6.concat;
            r4 = [];
            r9 = 0;
            r11 = r4;
            r10 = r7;
            r0 = H.append(r11, r10, r9);
            r11 = r5;
            r10 = r4;
            r9 = r6;
            r4 = Reflect.apply(r11, r9, r10);
            r2.items = r4;
            r4 = r3.lastSeq;
            r2.lastSeq = r4;
            r4 = r3.hasMore;
            r2.hasMore = r4;
            r3 = r3.savedAt;
            r2.savedAt = r3;
            return r2;
          case 246:
            r1 = null;
            return r1;
        }
      }
    }, env);
  }

  // F10433 · conversationCacheWatermark
  function make10433(env) {
    return H.capture(function conversationCacheWatermark(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[36];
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

  // F10434 · _conversationCacheWatermark
  function make10434(env) {
    return H.capture(function _conversationCacheWatermark() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22623(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[36] = r2;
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

  // F10435 · loadConversationWindow
  function make10435(env) {
    return H.capture(function loadConversationWindow(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[37];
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

  // F10436 · _loadConversationWindow
  function make10436(env) {
    return H.capture(function _loadConversationWindow() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22624(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[37] = r2;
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

  // F10437 · conversationCacheBehindChunks
  function make10437(env) {
    return H.capture(function conversationCacheBehindChunks(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[38];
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

  // F10438 · _conversationCacheBehindChunks
  function make10438(env) {
    return H.capture(function _conversationCacheBehindChunks() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22625(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[38] = r2;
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

  // F10439 · readConversationBehindChunk
  function make10439(env) {
    return H.capture(function readConversationBehindChunk(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[39];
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

  // F10440 · _readConversationBehindChunk
  function make10440(env) {
    return H.capture(function _readConversationBehindChunk() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22626(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[39] = r2;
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

  // F10441 · appendConversationCacheTail
  function make10441(env) {
    return H.capture(function appendConversationCacheTail(arg1, arg2, arg3, arg4, arg5, arg6) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[40];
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

  // F10442 · _appendConversationCacheTail
  function make10442(env) {
    return H.capture(function _appendConversationCacheTail() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22627(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[40] = r2;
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

  // F10443 · loadConversationSnapshot
  function make10443(env) {
    return H.capture(function loadConversationSnapshot(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r3 = r1[0];
      r2 = r1[1];
      r2 = r2[3];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r3 = r2.identitySegment;
      r2 = arg1;
      r3 = Reflect.apply(r3, r0, [r2]);
      r2 = "@dsh/conversation-cache/v1/";
      r4 = r2 + r3;
      r2 = globalThis;
      r3 = H.globalValue("encodeURIComponent");
      r2 = arg2;
      r3 = Reflect.apply(r3, r0, [r2]);
      r2 = "/";
      r2 = r4 + r2;
      r4 = r2 + r3;
      r3 = r1[12];
      r2 = r3.has;
      r2 = Reflect.apply(r2, r3, [r4]);
      if (!(r2)) {
        r3 = r1[15];
        r1 = r3.get;
        r1 = Reflect.apply(r1, r3, [r4]);
        if (!(r1)) {
          r0 = null;
          return r0;
        }
        r2 = r3.delete;
        r2 = Reflect.apply(r2, r3, [r4]);
        r2 = r3.set;
        r2 = Reflect.apply(r2, r3, [r4, r1]);
        return r1;
      }
      r0 = null;
      return r0;
    }, env);
  }

  // F10444 · forgetConversationSnapshot
  function make10444(env) {
    return H.capture(function forgetConversationSnapshot(arg1) {
      const value = env[15];
      const get_delete = value.delete;
      Reflect.apply(get_delete, value, [arg1]);
      return void 0;
    }, env);
  }

  // F10445 · markConversationSessionActive
  function make10445(env) {
    return H.capture(function markConversationSessionActive(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r4 = r2[0];
      r3 = r2[1];
      r3 = r3[3];
      r1 = void 0;
      r3 = Reflect.apply(r4, r1, [r3]);
      r4 = r3.identitySegment;
      r3 = arg1;
      r4 = Reflect.apply(r4, r1, [r3]);
      r3 = "@dsh/conversation-cache/v1/";
      r5 = r3 + r4;
      r3 = globalThis;
      r4 = H.globalValue("encodeURIComponent");
      r3 = arg2;
      r4 = Reflect.apply(r4, r1, [r3]);
      r3 = "/";
      r3 = r5 + r3;
      r5 = r3 + r4;
      r4 = r2[12];
      r3 = r4.delete;
      r3 = Reflect.apply(r3, r4, [r5]);
      if (!(r3)) {
        return r1;
      }
      r4 = r2[13];
      r3 = r4.set;
      r2 = r4.get;
      r2 = Reflect.apply(r2, r4, [r5]);
      if (!(r2)) {
        r2 = 0;
      }
      r0 = 1;
      r2 = r2 + r0;
      r2 = Reflect.apply(r3, r4, [r5, r2]);
      return r1;
    }, env);
  }

  // F10446 · isConversationSessionArchived
  function make10446(env) {
    return H.capture(function isConversationSessionArchived(arg1, arg2) {
      const value = env[12];
      const get_has = value.has;
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[3];
      const value5 = value2(value4);
      const get_identitySegment = value5.identitySegment;
      const value6 = get_identitySegment(arg1);
      const value7 = "@dsh/conversation-cache/v1/" + value6;
      const global_encodeURIComponent = H.globalValue("encodeURIComponent");
      const value8 = global_encodeURIComponent(arg2);
      const value9 = value7 + "/";
      const value10 = value9 + value8;
      return Reflect.apply(get_has, value, [value10]);
    }, env);
  }

  // F10447 · clearConversationCache
  function make10447(env) {
    return H.capture(function clearConversationCache(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r7 = env;
      r6 = r7[0];
      r4 = r7[1];
      r3 = r4[3];
      r1 = void 0;
      r3 = Reflect.apply(r6, r1, [r3]);
      r5 = r3.identitySegment;
      r3 = arg1;
      r5 = Reflect.apply(r5, r1, [r3]);
      r3 = "@dsh/conversation-cache/v1/";
      r3 = r3 + r5;
      r5 = globalThis;
      r8 = H.globalValue("encodeURIComponent");
      r5 = arg2;
      r8 = Reflect.apply(r8, r1, [r5]);
      r5 = "/";
      r3 = r3 + r5;
      r3 = r3 + r8;
      r10 = r7[13];
      r9 = r10.set;
      r8 = r10.get;
      r8 = Reflect.apply(r8, r10, [r3]);
      if (!(r8)) {
        r8 = 0;
      }
      r0 = 1;
      r8 = r8 + r0;
      r8 = Reflect.apply(r9, r10, [r3, r8]);
      r9 = r7[14];
      r8 = r9.delete;
      r8 = Reflect.apply(r8, r9, [r3]);
      r9 = r7[15];
      r8 = r9.delete;
      r8 = Reflect.apply(r8, r9, [r3]);
      r9 = r7[16];
      r8 = r9.delete;
      r8 = Reflect.apply(r8, r9, [r3]);
      r9 = r7[17];
      r8 = r9.delete;
      r8 = Reflect.apply(r8, r9, [r3]);
      r2 = r7[19];
      r0 = r2 + r0;
      r7[19] = r0;
      r4 = r4[3];
      r4 = Reflect.apply(r6, r1, [r4]);
      r4 = r4.removeByPrefix;
      r3 = r3 + r5;
      r3 = Reflect.apply(r4, r1, [r3]);
      return r3;
    }, env);
  }

  // F10448 · markConversationSessionArchived
  function make10448(env) {
    return H.capture(function markConversationSessionArchived(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r7 = env;
      r11 = arg1;
      r9 = arg2;
      r6 = r7[0];
      r4 = r7[1];
      r3 = r4[3];
      r1 = void 0;
      r3 = Reflect.apply(r6, r1, [r3]);
      r3 = r3.identitySegment;
      r3 = Reflect.apply(r3, r1, [r11]);
      r10 = "@dsh/conversation-cache/v1/";
      r3 = r10 + r3;
      r8 = globalThis;
      r5 = H.globalValue("encodeURIComponent");
      r12 = Reflect.apply(r5, r1, [r9]);
      r5 = "/";
      r3 = r3 + r5;
      r13 = r3 + r12;
      r12 = r7[12];
      r3 = r12.add;
      r3 = Reflect.apply(r3, r12, [r13]);
      r3 = r4[3];
      r3 = Reflect.apply(r6, r1, [r3]);
      r3 = r3.identitySegment;
      r3 = Reflect.apply(r3, r1, [r11]);
      r3 = r10 + r3;
      r8 = H.globalValue("encodeURIComponent");
      r8 = Reflect.apply(r8, r1, [r9]);
      r3 = r3 + r5;
      r3 = r3 + r8;
      r10 = r7[13];
      r9 = r10.set;
      r8 = r10.get;
      r8 = Reflect.apply(r8, r10, [r3]);
      if (!(r8)) {
        r8 = 0;
      }
      r0 = 1;
      r8 = r8 + r0;
      r8 = Reflect.apply(r9, r10, [r3, r8]);
      r9 = r7[14];
      r8 = r9.delete;
      r8 = Reflect.apply(r8, r9, [r3]);
      r9 = r7[15];
      r8 = r9.delete;
      r8 = Reflect.apply(r8, r9, [r3]);
      r9 = r7[16];
      r8 = r9.delete;
      r8 = Reflect.apply(r8, r9, [r3]);
      r9 = r7[17];
      r8 = r9.delete;
      r8 = Reflect.apply(r8, r9, [r3]);
      r2 = r7[19];
      r0 = r2 + r0;
      r7[19] = r0;
      r4 = r4[3];
      r4 = Reflect.apply(r6, r1, [r4]);
      r4 = r4.removeByPrefix;
      r3 = r3 + r5;
      r3 = Reflect.apply(r4, r1, [r3]);
      return r3;
    }, env);
  }

  // F10449 · cacheWatermark
  function make10449(env) {
    return H.capture(function cacheWatermark(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[7];
      const value4 = value(value3);
      const get_messageWatermark = value4.messageWatermark;
      return get_messageWatermark(arg1);
    }, env);
  }

  // F10450 · cacheableImage
  function make10450(env) {
    return H.capture(function cacheableImage(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            r1 = r4.attachmentId;
            if (!(typeof r1 === "string")) { block = 153; continue; }
            r1 = r4.attachmentId;
            if (!r1) { block = 153; continue; }
            r1 = {mediaType: null, attachmentId: null};
            r2 = r4.mediaType;
            r1.mediaType = r2;
            r2 = r4.attachmentId;
            r1.attachmentId = r2;
            r2 = r4.name;
            if (r2) { block = 66; continue; }
            r2 = {};
            block = 84; continue;
          case 66:
            r3 = {name: null};
            r5 = r4.name;
            r3.name = r5;
            r2 = r3;
          case 84:
            r7 = r1;
            r6 = r2;
            r2 = H.spread(r7, r6);
            r2 = r4.width;
            if (!r2) { block = 110; continue; }
            r2 = r4.height;
            if (r2) { block = 114; continue; }
          case 110:
            r2 = {};
            block = 141; continue;
          case 114:
            r3 = {width: null, height: null};
            r5 = r4.width;
            r3.width = r5;
            r4 = r4.height;
            r3.height = r4;
            r2 = r3;
          case 141:
            r7 = r1;
            r6 = r2;
            r2 = H.spread(r7, r6);
            return r1;
          case 153:
            r0 = null;
            return r0;
        }
      }
    }, env);
  }

  // F10451 · saveConversationCache
  function make10451(env) {
    return H.capture(function saveConversationCache() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[44];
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

  // F10452 · _saveConversationCache
  function make10452(env) {
    return H.capture(function _saveConversationCache() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22632(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[44] = r2;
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

  // F10453 · saveConversationCacheInner
  function make10453(env) {
    return H.capture(function saveConversationCacheInner(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[46];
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

  // F10454 · _saveConversationCacheInner
  function make10454(env) {
    return H.capture(function _saveConversationCacheInner() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22633(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[46] = r2;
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

  // F10455 · saveConversationSnapshot
  function make10455(env) {
    return H.capture(function saveConversationSnapshot(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r10 = r4[0];
            r8 = r4[1];
            r3 = r8[3];
            r2 = void 0;
            r3 = Reflect.apply(r10, r2, [r3]);
            r5 = r3.identitySegment;
            r3 = arg1;
            r5 = Reflect.apply(r5, r2, [r3]);
            r3 = "@dsh/conversation-cache/v1/";
            r7 = r3 + r5;
            r3 = globalThis;
            r6 = H.globalValue("encodeURIComponent");
            r5 = arg2;
            r6 = Reflect.apply(r6, r2, [r5]);
            r5 = "/";
            r5 = r7 + r5;
            r7 = r5 + r6;
            r6 = r4[12];
            r5 = r6.has;
            r5 = Reflect.apply(r5, r6, [r7]);
            if (r5) { block = 343; continue; }
            r5 = arg3;
            r11 = r5.items;
            r9 = r11.filter;
            r6 = make22634(r4);
            r9 = Reflect.apply(r9, r11, [r6]);
            r6 = r9.length;
            r1 = r4[10];
            r11 = r9;
            if (!(r6 > r1)) { block = 152; continue; }
            r6 = r9.slice;
            r12 = r9.length;
            r0 = r12 - r1;
            r11 = Reflect.apply(r6, r9, [r0]);
          case 152:
            r9 = r11.map;
            r6 = r4[24];
            r9 = Reflect.apply(r9, r11, [r6]);
            r6 = r9.length;
            r0 = 0;
            if (r6 === r0) { block = 341; continue; }
            r6 = {items: null, lastSeq: null, hasMore: null, savedAt: null};
            r6.items = r9;
            r8 = r8[7];
            r8 = Reflect.apply(r10, r2, [r8]);
            r8 = r8.messageWatermark;
            r8 = Reflect.apply(r8, r2, [r9]);
            r6.lastSeq = r8;
            r5 = r5.hasMore;
            r6.hasMore = r5;
            r5 = H.globalValue("Date");
            r3 = r5.now;
            r3 = Reflect.apply(r3, r5, []);
            r6.savedAt = r3;
            r3 = r4[15];
            r5 = r3.delete;
            r5 = Reflect.apply(r5, r3, [r7]);
            r5 = r3.set;
            r5 = Reflect.apply(r5, r3, [r7, r6]);
            r3 = r3.size;
            r1 = r4[9];
            if (!(r3 > r1)) { block = 339; continue; }
          case 285:
            r3 = r4[15];
            r5 = r3.keys;
            r6 = Reflect.apply(r5, r3, []);
            r5 = r6.next;
            r5 = Reflect.apply(r5, r6, []);
            r6 = r5.value;
            if (r6 === r2) { block = 339; continue; }
            r5 = r3.delete;
            r5 = Reflect.apply(r5, r3, [r6]);
            r3 = r3.size;
            r1 = r4[9];
            if (r3 > r1) { block = 285; continue; }
          case 339:
            return r2;
          case 341:
            return r2;
          case 343:
            return r2;
        }
      }
    }, env);
  }

  // F10456 · refreshConversationSnapshot
  function make10456(env) {
    return H.capture(function refreshConversationSnapshot(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r7 = arg1;
            r3 = r4[15];
            r5 = r3.get;
            r5 = Reflect.apply(r5, r3, [r7]);
            if (r5) { block = 27; continue; }
            r2 = void 0;
            return r2;
          case 27:
            r9 = arg2;
            r8 = r9.filter;
            r6 = make22635(r4);
            r8 = Reflect.apply(r8, r9, [r6]);
            r6 = r8.length;
            r2 = r4[10];
            r9 = r8;
            if (!(r6 > r2)) { block = 80; continue; }
            r6 = r8.slice;
            r10 = r8.length;
            r0 = r10 - r2;
            r9 = Reflect.apply(r6, r8, [r0]);
          case 80:
            r8 = r9.map;
            r6 = r4[24];
            r9 = Reflect.apply(r8, r9, [r6]);
            r8 = r4[0];
            r6 = r4[1];
            r6 = r6[7];
            r2 = void 0;
            r6 = Reflect.apply(r8, r2, [r6]);
            r6 = r6.messageWatermark;
            r8 = Reflect.apply(r6, r2, [r9]);
            r6 = r9.length;
            r0 = 0;
            if (r6 === r0) { block = 287; continue; }
            r5 = r5.lastSeq;
            if (r8 <= r5) { block = 287; continue; }
            r5 = arg3;
            r6 = {items: null, lastSeq: null, hasMore: null, savedAt: null};
            r6.items = r9;
            r6.lastSeq = r8;
            r6.hasMore = r5;
            r5 = globalThis;
            r8 = H.globalValue("Date");
            r5 = r8.now;
            r5 = Reflect.apply(r5, r8, []);
            r6.savedAt = r5;
            r5 = r3.delete;
            r5 = Reflect.apply(r5, r3, [r7]);
            r5 = r3.set;
            r5 = Reflect.apply(r5, r3, [r7, r6]);
            r3 = r3.size;
            r1 = r4[9];
            if (!(r3 > r1)) { block = 285; continue; }
          case 231:
            r3 = r4[15];
            r5 = r3.keys;
            r6 = Reflect.apply(r5, r3, []);
            r5 = r6.next;
            r5 = Reflect.apply(r5, r6, []);
            r6 = r5.value;
            if (r6 === r2) { block = 285; continue; }
            r5 = r3.delete;
            r5 = Reflect.apply(r5, r3, [r6]);
            r3 = r3.size;
            r1 = r4[9];
            if (r3 > r1) { block = 231; continue; }
          case 285:
            return r2;
          case 287:
            return r2;
        }
      }
    }, env);
  }

  // F10457 · projectedItem
  function make10457(env) {
    return H.capture(function projectedItem(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r5 = env;
      r7 = arg1;
      r6 = r5[48];
      r3 = r6.get;
      r3 = Reflect.apply(r3, r6, [r7]);
      if (!(r3)) {
        r4 = r7.text;
        r9 = r7;
        if (!(typeof r4 === "string")) {
          r4 = {};
          r15 = r4;
          r14 = r7;
          r8 = H.spread(r15, r14);
          r8 = "";
          H.own(r4, "text", r8);
          r9 = r4;
        }
        r12 = r9.blocks;
        r4 = r9.images;
        r1 = void 0;
        r8 = r4 !== r1;
        if (!(r8)) {
          r2 = null;
          r11 = r12;
          if (!(!(r11 == r2))) {
            r11 = [];
          }
          r10 = r11.some;
          r4 = make22629(r1);
          r8 = Reflect.apply(r10, r11, [r4]);
        }
        r4 = r9;
        if (r8) {
          r8 = {};
          r15 = r8;
          r14 = r9;
          r10 = H.spread(r15, r14);
          r13 = r9.images;
          r9 = void 0;
          if (r13) {
            r10 = r13.length;
            r0 = 0;
            r9 = void 0;
            if (!(r10 === r0)) {
              r11 = r13.map;
              r10 = r5[43];
              r13 = Reflect.apply(r11, r13, [r10]);
              r11 = r13.filter;
              r10 = make22628(r1);
              r11 = Reflect.apply(r11, r13, [r10]);
              r10 = r11.length;
              r2 = r10 > r0;
              r10 = void 0;
              if (r2) {
                r10 = r11;
              }
              r9 = r10;
            }
          }
          if (!(r9)) {
            r10 = "images";
            r2 = delete r8[r10];
          } else {
            r8.images = r9;
          }
          r9 = "unavailableImages";
          r2 = delete r8[r9];
          r2 = null;
          r2 = r12 == r2;
          r10 = void 0;
          if (!(r2)) {
            r11 = r12.filter;
            r9 = make22630(r1);
            r11 = Reflect.apply(r11, r12, [r9]);
            r9 = r11.map;
            r5 = make22631(r5);
            r10 = Reflect.apply(r9, r11, [r5]);
          }
          r5 = {};
          r15 = r5;
          r14 = r8;
          r8 = H.spread(r15, r14);
          if (!(!(r10 === r1))) {
            r8 = {};
          } else {
            r9 = {blocks: null};
            r9.blocks = r10;
            r8 = r9;
          }
          r15 = r5;
          r14 = r8;
          r8 = H.spread(r15, r14);
          r4 = r5;
        }
        r5 = r6.set;
        r5 = Reflect.apply(r5, r6, [r7, r4]);
        return r4;
      }
      return r3;
    }, env);
  }

  // F10458 · prepareWindow
  function make10458(env) {
    return H.capture(function prepareWindow(arg1) {
      const get_filter = arg1.filter;
      const value = make22636(env);
      const value2 = Reflect.apply(get_filter, arg1, [value]);
      const get_map = value2.map;
      const value3 = env[49];
      return Reflect.apply(get_map, value2, [value3]);
    }, env);
  }

  // F10459 · clearConversationCaches
  function make10459(env) {
    return H.capture(function clearConversationCaches(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r2 = void 0;
              r7 = void 0;
              r5 = void 0;
              r3 = r0[0];
              r1 = r0[1];
              r1 = r1[3];
              r1 = Reflect.apply(r3, r2, [r1]);
              r3 = r1.identitySegment;
              r1 = arg1;
              r3 = Reflect.apply(r3, r2, [r1]);
              r1 = "@dsh/conversation-cache/v1/";
              r3 = r1 + r3;
              r1 = "/";
              r1 = r3 + r1;
              r4 = r0[15];
              r3 = r4.keys;
              r11 = Reflect.apply(r3, r4, []);
              r8 = [];
              r12 = r8;
              r10 = 0;
              r3 = H.append(r12, r11, r10);
              r3 = r8;
              r6 = H.begin(r3);
            case 90:
              handler = -1;
              r8 = r3;
              step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
              r8 = r6;
              if (r8 === r2) { block = 141; continue; }
              handler = 134;
              r7 = r9;
              r8 = r9.startsWith;
              r8 = Reflect.apply(r8, r9, [r1]);
              if (!r8) { block = 132; continue; }
              r9 = r0[41];
              r8 = r7;
              r8 = Reflect.apply(r9, r2, [r8]);
            case 132:
              handler = 134;
              block = 90; continue;
            case 134:
              handler = -1;
              r3 = caught;
              H.close(r6, true);
              throw r3;
            case 141:
              handler = -1;
              r6 = r0[16];
              r3 = r6.keys;
              r11 = Reflect.apply(r3, r6, []);
              r6 = [];
              r12 = r6;
              r10 = 0;
              r3 = H.append(r12, r11, r10);
              r3 = r6;
              r4 = H.begin(r3);
            case 173:
              handler = -1;
              r6 = r3;
              step = H.next(r4); if (step) { r7 = step.value; } else { r4 = r7 = void 0; };
              r6 = r4;
              if (r6 === r2) { block = 243; continue; }
              handler = 236;
              r5 = r7;
              r6 = r7.startsWith;
              r6 = Reflect.apply(r6, r7, [r1]);
              if (!r6) { block = 234; continue; }
              r7 = r0[16];
              r6 = r7.delete;
              r8 = r5;
              r6 = Reflect.apply(r6, r7, [r8]);
              r7 = r0[17];
              r6 = r7.delete;
              r6 = Reflect.apply(r6, r7, [r8]);
            case 234:
              handler = 236;
              block = 173; continue;
            case 236:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 243:
              handler = -1;
              r4 = r0[19];
              r3 = 1;
              r3 = r4 + r3;
              r0[19] = r3;
              r3 = r0[0];
              r0 = r0[1];
              r0 = r0[3];
              r0 = Reflect.apply(r3, r2, [r0]);
              r0 = r0.removeByPrefix;
              r0 = Reflect.apply(r0, r2, [r1]);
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

  // F10460 · conversationCacheBytes
  function make10460(env) {
    return H.capture(function conversationCacheBytes() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_bytesByPrefix = value4.bytesByPrefix;
      const value5 = env[51];
      return get_bytesByPrefix(value5);
    }, env);
  }

  // F10461 · clearAllConversationCaches
  function make10461(env) {
    return H.capture(function clearAllConversationCaches() {
      const value = env[15];
      const get_clear = value.clear;
      Reflect.apply(get_clear, value, []);
      const value2 = env[14];
      const get_clear2 = value2.clear;
      Reflect.apply(get_clear2, value2, []);
      const value3 = env[16];
      const get_clear3 = value3.clear;
      Reflect.apply(get_clear3, value3, []);
      const value4 = env[17];
      const get_clear4 = value4.clear;
      Reflect.apply(get_clear4, value4, []);
      const value5 = env[19];
      const value6 = value5 + 1;
      env[19] = value6;
      const value7 = env[0];
      const value8 = env[1];
      const value9 = value8[3];
      const value10 = value7(value9);
      const get_removeByPrefix = value10.removeByPrefix;
      const value11 = env[51];
      return get_removeByPrefix(value11);
    }, env);
  }

  // F22616
  function make22616(env) {
    return H.capture(function fn22616() {
      return void 0;
    }, env);
  }

  // F22617
  function make22617(env) {
    return H.capture(function fn22617() {
      return void 0;
    }, env);
  }

  // F22618
  function make22618(env) {
    return H.capture(function fn22618() {
      return void 0;
    }, env);
  }

  // F22619
  function make22619(env) {
    return H.capture(function fn22619() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = env.p;
      r3 = r2[22];
      r4 = r3.get;
      r2 = r1[0];
      r4 = Reflect.apply(r4, r3, [r2]);
      r1 = r1[1];
      if (!(!(r4 === r1))) {
        r1 = r3.delete;
        r1 = Reflect.apply(r1, r3, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F22620
  function make22620(env) {
    return H.capture(function fn22620(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[8] = 0;
      scope[9] = 0;
      scope[7] = 0;
      return H.generator(make31729(scope));
    }, env);
  }

  // F22621
  function make22621(env) {
    return H.capture(function fn22621(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = 0;
      return H.generator(make31730(scope));
    }, env);
  }

  // F22622
  function make22622(env) {
    return H.capture(function fn22622(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make31731(scope));
    }, env);
  }

  // F22623
  function make22623(env) {
    return H.capture(function fn22623(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make31732(scope));
    }, env);
  }

  // F22624
  function make22624(env) {
    return H.capture(function fn22624(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[10] = 0;
      scope[11] = 0;
      scope[8] = 0;
      return H.generator(make31733(scope));
    }, env);
  }

  // F22625
  function make22625(env) {
    return H.capture(function fn22625(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      return H.generator(make31734(scope));
    }, env);
  }

  // F22626
  function make22626(env) {
    return H.capture(function fn22626(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make31735(scope));
    }, env);
  }

  // F22627
  function make22627(env) {
    return H.capture(function fn22627(arg1, arg2, arg3, arg4, arg5, arg6) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[4] = arg5;
      scope[5] = arg6;
      scope[12] = 0;
      scope[13] = 0;
      scope[11] = 0;
      return H.generator(make31736(scope));
    }, env);
  }

  // F22628
  function make22628(env) {
    return H.capture(function fn22628(arg1) {
      return arg1 !== null;
    }, env);
  }

  // F22629
  function make22629(env) {
    return H.capture(function fn22629(arg1) {
      var r0, r1, r2, r3, r4;
      r2 = arg1;
      r4 = r2.type;
      r3 = "image";
      r0 = r4 === r3;
      if (!(r0)) {
        r2 = r2.images;
        r1 = void 0;
        r0 = r2 !== r1;
      }
      return r0;
    }, env);
  }

  // F22630
  function make22630(env) {
    return H.capture(function fn22630(arg1) {
      const get_type = arg1.type;
      return get_type !== "image";
    }, env);
  }

  // F22631
  function make22631(env) {
    return H.capture(function fn22631(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = arg1;
      r2 = {};
      r9 = r2;
      r8 = r3;
      r4 = H.spread(r9, r8);
      r7 = r3.images;
      r4 = void 0;
      r3 = void 0;
      if (r7) {
        r5 = r7.length;
        r0 = 0;
        r3 = void 0;
        if (!(r5 === r0)) {
          r5 = env;
          r6 = r7.map;
          r5 = r5[43];
          r7 = Reflect.apply(r6, r7, [r5]);
          r6 = r7.filter;
          r5 = make22628(r4);
          r5 = Reflect.apply(r6, r7, [r5]);
          r6 = r5.length;
          r1 = r6 > r0;
          r4 = void 0;
          if (r1) {
            r4 = r5;
          }
          r3 = r4;
        }
      }
      if (!(r3)) {
        r4 = "images";
        r1 = delete r2[r4];
      } else {
        r2.images = r3;
      }
      return r2;
    }, env);
  }

  // F22632
  function make22632(env) {
    return H.capture(function fn22632() {
      const scope = H.scope(env);
      const value = H.rest(arguments, 0);
      scope[0] = value;
      scope[3] = 0;
      scope[4] = 0;
      const value2 = H.generator(make31737(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F22633
  function make22633(env) {
    return H.capture(function fn22633(arg1, arg2, arg3, arg4) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[9] = 0;
      scope[10] = 0;
      return H.generator(make31738(scope));
    }, env);
  }

  // F22634
  function make22634(env) {
    return H.capture(function fn22634(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r2 = r3.pending;
      r0 = !r2;
      if (!(r2)) {
        r2 = env;
        r2 = r2[23];
        r1 = void 0;
        r0 = Reflect.apply(r2, r1, [r3]);
      }
      return r0;
    }, env);
  }

  // F22635
  function make22635(env) {
    return H.capture(function fn22635(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r2 = r3.pending;
      r0 = !r2;
      if (!(r2)) {
        r2 = env;
        r2 = r2[23];
        r1 = void 0;
        r0 = Reflect.apply(r2, r1, [r3]);
      }
      return r0;
    }, env);
  }

  // F22636
  function make22636(env) {
    return H.capture(function fn22636(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r2 = r3.pending;
      r0 = !r2;
      if (!(r2)) {
        r2 = env;
        r2 = r2[23];
        r1 = void 0;
        r0 = Reflect.apply(r2, r1, [r3]);
      }
      return r0;
    }, env);
  }

  // F31729 · ?anon_0_
  function make31729(env) {
    return H.capture(function fn31729(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[9];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 701; continue; }
              r0 = arg2;
              r3 = arg1;
              r12 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = globalThis;
              r9 = env.p;
              r8 = void 0;
              if (r12 === r7) { block = 667; continue; }
            case 51:
              handler = 619;
              r2 = r4;
              r1[9] = r4;
              r12 = r1[8];
              if (r11 === r12) { block = 412; continue; }
              if (r5 === r12) { block = 393; continue; }
              if (r4 === r12) { block = 100; continue; }
              r12 = r1[6];
              r6 = r12;
              r1[7] = r11;
              r13 = r1[2];
              H.close(r13, true);
              throw r12;
            case 100:
              handler = 619;
              if (r3 === r5) { block = 384; continue; }
              if (r3 === r4) { block = 361; continue; }
              r12 = r1[4];
              r12[2] = r0;
              r1[7] = r11;
              r13 = [];
              r12[3] = r13;
              r12 = r12[1];
              r1[3] = r12;
              r13 = r12;
              r12 = H.begin(r13);
              r1[3] = r13;
              r1[2] = r12;
            case 156:
              handler = 619;
              r13 = r1[3];
              r12 = r1[2];
              step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
              r1[2] = r12;
              if (r12 === r8) { block = 334; continue; }
              r12 = r1[4];
              r1[7] = r4;
              r12[4] = r13;
              r14 = r12[2];
              r13 = r12[4];
              r13 = r14[r13];
              r12[5] = r13;
              r12 = r12[5];
              if (!(typeof r12 === "string")) { block = 308; continue; }
              r12 = r1[4];
              r13 = r1[5];
              r14 = r13[30];
              r13 = r12[5];
              r13 = Reflect.apply(r14, r8, [r13]);
              r12[6] = r13;
              r12 = r12[6];
              if (r12) { block = 277; continue; }
              r1[7] = r11;
              r12 = r1[2];
              H.close(r12, false);
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              return r12;
            case 277:
              handler = 619;
              r12 = r1[4];
              r14 = r12[3];
              r13 = r14.push;
              r12 = r12[6];
              r12 = Reflect.apply(r13, r14, [r12]);
              r1[7] = r11;
              block = 156; continue;
            case 308:
              handler = 619;
              r1[7] = r11;
              r12 = r1[2];
              H.close(r12, false);
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              return r12;
            case 334:
              handler = 619;
              r12 = r1[4];
              r13 = r12[3];
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r13;
              return r12;
            case 361:
              handler = 619;
              r1[7] = r11;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 384:
              handler = 619;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 393:
              handler = 619;
              r1[7] = r11;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              return r12;
            case 412:
              handler = 619;
              if (r3 === r5) { block = 610; continue; }
              if (r3 === r4) { block = 591; continue; }
              r1[5] = r9;
              r12 = H.scope(r9);
              r1[4] = r12;
              r13 = r1[0];
              r12[0] = r13;
              r13 = r1[1];
              r12[1] = r8;
              r12[2] = r8;
              r12[3] = r8;
              r12[4] = r8;
              r12[5] = r8;
              r12[6] = r8;
              if (r13 === r11) { block = 568; continue; }
              r16 = H.globalValue("Array");
              r15 = r16.from;
              r14 = {length: null};
              r14.length = r13;
              r13 = make36535(r12);
              r14 = Reflect.apply(r15, r16, [r14, r13]);
              r12[1] = r14;
              r1[7] = r5;
              r12 = r9[3];
              r13 = r12.default;
              r12 = r13.getMany;
              r13 = Reflect.apply(r12, r13, [r14]);
              r1[8] = r4;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r12 = {value: null, done: false};
              r12.value = r13;
              return r12;
            case 568:
              handler = 619;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r13 = [];
              r12 = {value: null, done: true};
              r12.value = r13;
              return r12;
            case 591:
              handler = 619;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 610:
              handler = 619;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 619:
              handler = -1;
              r12 = caught;
              r6 = r12;
              r1[6] = r12;
              r12 = r1[7];
              if (r11 === r12) { block = 658; continue; }
              if (r5 === r12) { block = 649; continue; }
              r1[8] = r7;
              block = 51; continue;
            case 649:
              handler = -1;
              r1[8] = r5;
              block = 51; continue;
            case 658:
              handler = -1;
              r2 = r7;
              r1[9] = r7;
              throw r6;
            case 667:
              handler = -1;
              if (r3 === r5) { block = 699; continue; }
              if (r3 === r4) { block = 687; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 687:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 699:
              handler = -1;
              throw r0;
            case 701:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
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

  // F31730 · ?anon_0_
  function make31730(env) {
    return H.capture(function fn31730(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[2];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 220; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 183; continue; }
              handler = 172;
              r2 = r4;
              r1[2] = r4;
              r5 = 1;
              if (r3 === r5) { block = 163; continue; }
              if (r3 === r4) { block = 144; continue; }
              r7 = env.p;
              r5 = H.scope(r7);
              r8 = r1[0];
              r5[0] = r8;
              r8 = r1[1];
              r5[1] = r8;
              r8 = r7[0];
              r7 = r7[1];
              r7 = r7[4];
              r9 = void 0;
              r7 = Reflect.apply(r8, r9, [r7]);
              r8 = r7.measureAsync;
              r7 = "cache.load";
              r5 = make36536(r5);
              r7 = Reflect.apply(r8, r9, [r7, r5]);
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 144:
              handler = 172;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 163:
              handler = 172;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 172:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 183:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 218; continue; }
              if (r3 === r4) { block = 206; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 206:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 218:
              handler = -1;
              throw r0;
            case 220:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
              r11 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r11);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31731 · ?anon_0_
  function make31731(env) {
    return H.capture(function fn31731(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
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
              if (r0 === r4) { block = 869; continue; }
              r0 = arg2;
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = void 0;
              r9 = env.p;
              r8 = globalThis;
              if (r6 === r7) { block = 835; continue; }
            case 51:
              handler = 807;
              r2 = r4;
              r1[7] = r4;
              r6 = r1[6];
              if (r11 === r6) { block = 613; continue; }
              if (r5 === r6) { block = 594; continue; }
              if (r4 === r6) { block = 421; continue; }
              if (r3 === r5) { block = 412; continue; }
              if (r3 === r4) { block = 389; continue; }
              r6 = r1[3];
              r6[2] = r0;
              r12 = r6[2];
              if (r12) { block = 131; continue; }
              r1[5] = r11;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              return r12;
            case 131:
              handler = 807;
              r12 = r1[4];
              r15 = [];
              r14 = r15.concat;
              r19 = r6[2];
              r13 = [];
              r20 = r13;
              r18 = 0;
              r16 = H.append(r20, r19, r18);
              r20 = r14;
              r19 = r13;
              r18 = r15;
              r13 = Reflect.apply(r20, r18, r19);
              r6[3] = r13;
              r16 = r12[16];
              r15 = r16.set;
              r14 = r6[0];
              r13 = r6[2];
              r13 = Reflect.apply(r15, r16, [r14, r13]);
              r16 = r12[17];
              r15 = r16.set;
              r14 = r6[0];
              r13 = {lastSeq: null, hasMore: null, savedAt: null};
              r17 = r6[1];
              r17 = r17.lastSeq;
              r13.lastSeq = r17;
              r17 = r6[1];
              r17 = r17.hasMore;
              r13.hasMore = r17;
              r17 = r6[1];
              r17 = r17.savedAt;
              r13.savedAt = r17;
              r13 = Reflect.apply(r15, r16, [r14, r13]);
              r15 = r12[14];
              r14 = r15.set;
              r13 = r6[0];
              r16 = H.globalValue("Date");
              r12 = r16.now;
              r12 = Reflect.apply(r12, r16, []);
              r12 = Reflect.apply(r14, r15, [r13, r12]);
              r12 = {items: null, lastSeq: null, hasMore: null, savedAt: null};
              r13 = r6[3];
              r12.items = r13;
              r13 = r6[1];
              r13 = r13.lastSeq;
              r12.lastSeq = r13;
              r13 = r6[1];
              r13 = r13.hasMore;
              r12.hasMore = r13;
              r6 = r6[1];
              r6 = r6.savedAt;
              r12.savedAt = r6;
              r1[5] = r11;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r12;
              return r6;
            case 389:
              handler = 807;
              r1[5] = r11;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 412:
              handler = 807;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 421:
              handler = 807;
              if (r3 === r5) { block = 585; continue; }
              if (r3 === r4) { block = 562; continue; }
              r13 = r1[2];
              r6 = r1[3];
              r12 = r1[4];
              r13 = Reflect.apply(r13, r10, [r0]);
              r6[1] = r13;
              r13 = r12[12];
              r12 = r13.has;
              r6 = r6[0];
              r6 = Reflect.apply(r12, r13, [r6]);
              if (r6) { block = 543; continue; }
              r6 = r1[3];
              r12 = r6[1];
              if (!r12) { block = 543; continue; }
              r12 = r1[4];
              r13 = r12[31];
              r12 = r6[0];
              r6 = r6[1];
              r6 = r6.chunks;
              r12 = Reflect.apply(r13, r10, [r12, r6]);
              r1[6] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 543:
              handler = 807;
              r1[5] = r11;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 562:
              handler = 807;
              r1[5] = r11;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 585:
              handler = 807;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 594:
              handler = 807;
              r1[5] = r11;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 613:
              handler = 807;
              if (r3 === r5) { block = 798; continue; }
              if (r3 === r4) { block = 779; continue; }
              r1[4] = r9;
              r6 = H.scope(null);
              r1[3] = r6;
              r14 = r1[0];
              r13 = r1[1];
              r6[0] = r10;
              r6[1] = r10;
              r6[2] = r10;
              r6[3] = r10;
              r12 = r9[21];
              r14 = Reflect.apply(r12, r10, [r14, r13]);
              r6[0] = r14;
              r12 = r9[12];
              r6 = r12.has;
              r6 = Reflect.apply(r6, r12, [r14]);
              if (r6) { block = 764; continue; }
              r1[5] = r5;
              r6 = r9[28];
              r1[2] = r6;
              r6 = r9[3];
              r13 = r6.default;
              r12 = r13.getItem;
              r6 = r9[7];
              r6 = Reflect.apply(r6, r10, [r14]);
              r12 = Reflect.apply(r12, r13, [r6]);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 764:
              handler = 807;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 779:
              handler = 807;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 798:
              handler = 807;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 807:
              handler = -1;
              r6 = caught;
              r12 = r1[5];
              if (r11 === r12) { block = 826; continue; }
              r1[6] = r5;
              block = 51; continue;
            case 826:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 835:
              handler = -1;
              if (r3 === r5) { block = 867; continue; }
              if (r3 === r4) { block = 855; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 855:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 867:
              handler = -1;
              throw r0;
            case 869:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r20 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r20);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31732 · ?anon_0_
  function make31732(env) {
    return H.capture(function fn31732(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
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
              if (r0 === r4) { block = 845; continue; }
              r0 = arg2;
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = void 0;
              r9 = env.p;
              if (r6 === r7) { block = 811; continue; }
            case 49:
              handler = 783;
              r2 = r4;
              r1[7] = r4;
              r6 = r1[6];
              if (r11 === r6) { block = 589; continue; }
              if (r5 === r6) { block = 570; continue; }
              if (r4 === r6) { block = 304; continue; }
              if (r3 === r5) { block = 295; continue; }
              if (r3 === r4) { block = 272; continue; }
              r6 = r1[3];
              r6[2] = r0;
              r12 = r6[2];
              if (!(typeof r12 === "string")) { block = 253; continue; }
              r12 = r1[4];
              r13 = r12[30];
              r12 = r6[2];
              r12 = Reflect.apply(r13, r10, [r12]);
              r6[3] = r12;
              r6 = r6[3];
              if (!r6) { block = 234; continue; }
              r6 = r1[3];
              r6 = r6[3];
              r6 = r6.length;
              if (r6 === r11) { block = 234; continue; }
              r6 = r1[3];
              r12 = r1[4];
              r13 = r12[42];
              r12 = r6[3];
              r13 = Reflect.apply(r13, r10, [r12]);
              r6 = r6[1];
              r6 = r6.lastSeq;
              r12 = null;
              if (!(r13 === r6)) { block = 211; continue; }
              r6 = r1[3];
              r6 = r6[1];
              r12 = r6.lastSeq;
            case 211:
              handler = 783;
              r1[5] = r11;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r12;
              return r6;
            case 234:
              handler = 783;
              r1[5] = r11;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 253:
              handler = 783;
              r1[5] = r11;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 272:
              handler = 783;
              r1[5] = r11;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 295:
              handler = 783;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 304:
              handler = 783;
              if (r3 === r5) { block = 561; continue; }
              if (r3 === r4) { block = 538; continue; }
              r13 = r1[2];
              r6 = r1[3];
              r12 = r1[4];
              r13 = Reflect.apply(r13, r10, [r0]);
              r6[1] = r13;
              r13 = r12[12];
              r12 = r13.has;
              r6 = r6[0];
              r6 = Reflect.apply(r12, r13, [r6]);
              if (r6) { block = 519; continue; }
              r6 = r1[3];
              r12 = r6[1];
              if (!r12) { block = 519; continue; }
              r6 = r6[1];
              r6 = r6.chunks;
              if (r6 === r11) { block = 474; continue; }
              r6 = r1[3];
              r14 = r1[4];
              r12 = r14[3];
              r13 = r12.default;
              r12 = r13.getItem;
              r15 = r14[8];
              r14 = r6[0];
              r6 = r6[1];
              r6 = r6.chunks;
              r6 = r6 - r5;
              r6 = Reflect.apply(r15, r10, [r14, r6]);
              r12 = Reflect.apply(r12, r13, [r6]);
              r1[6] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 474:
              handler = 783;
              r6 = r1[3];
              r6 = r6[1];
              r6 = r6.lastSeq;
              r12 = null;
              if (!(r6 === r11)) { block = 496; continue; }
              r12 = 0;
            case 496:
              handler = 783;
              r1[5] = r11;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r12;
              return r6;
            case 519:
              handler = 783;
              r1[5] = r11;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 538:
              handler = 783;
              r1[5] = r11;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 561:
              handler = 783;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 570:
              handler = 783;
              r1[5] = r11;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 589:
              handler = 783;
              if (r3 === r5) { block = 774; continue; }
              if (r3 === r4) { block = 755; continue; }
              r1[4] = r9;
              r6 = H.scope(null);
              r1[3] = r6;
              r14 = r1[0];
              r13 = r1[1];
              r6[0] = r10;
              r6[1] = r10;
              r6[2] = r10;
              r6[3] = r10;
              r12 = r9[21];
              r14 = Reflect.apply(r12, r10, [r14, r13]);
              r6[0] = r14;
              r12 = r9[12];
              r6 = r12.has;
              r6 = Reflect.apply(r6, r12, [r14]);
              if (r6) { block = 740; continue; }
              r1[5] = r5;
              r6 = r9[28];
              r1[2] = r6;
              r6 = r9[3];
              r13 = r6.default;
              r12 = r13.getItem;
              r6 = r9[7];
              r6 = Reflect.apply(r6, r10, [r14]);
              r12 = Reflect.apply(r12, r13, [r6]);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 740:
              handler = 783;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 755:
              handler = 783;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 774:
              handler = 783;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 783:
              handler = -1;
              r6 = caught;
              r12 = r1[5];
              if (r11 === r12) { block = 802; continue; }
              r1[6] = r5;
              block = 49; continue;
            case 802:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 811:
              handler = -1;
              if (r3 === r5) { block = 843; continue; }
              if (r3 === r4) { block = 831; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 831:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 843:
              handler = -1;
              throw r0;
            case 845:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r17 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r17);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31733 · ?anon_0_
  function make31733(env) {
    return H.capture(function fn31733(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[11];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1470; continue; }
              r0 = arg2;
              r3 = arg1;
              r13 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 4;
              r11 = 0;
              r10 = void 0;
              r9 = globalThis;
              r8 = env.p;
              if (r13 === r7) { block = 1436; continue; }
            case 54:
              handler = 1388;
              r2 = r4;
              r1[11] = r4;
              r13 = r1[10];
              if (r11 === r13) { block = 1102; continue; }
              if (r5 === r13) { block = 1083; continue; }
              if (r4 === r13) { block = 492; continue; }
              if (r7 === r13) { block = 110; continue; }
              r13 = r1[9];
              r6 = r13;
              r1[8] = r5;
              r14 = r1[3];
              H.close(r14, true);
              throw r13;
            case 110:
              handler = 1388;
              if (r3 === r5) { block = 483; continue; }
              if (r3 === r4) { block = 460; continue; }
              r13 = r1[6];
              r14 = r1[7];
              r13[9] = r0;
              r15 = r14[12];
              r14 = r15.has;
              r13 = r13[0];
              r13 = Reflect.apply(r14, r15, [r13]);
              if (r13) { block = 441; continue; }
              r13 = r1[6];
              r13 = r13[8];
              r1[4] = r13;
              r14 = r13;
              r13 = H.begin(r14);
              r1[4] = r14;
              r1[3] = r13;
            case 186:
              handler = 1388;
              r14 = r1[4];
              r13 = r1[3];
              step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
              r1[3] = r13;
              if (r13 === r10) { block = 406; continue; }
              r13 = r1[6];
              r1[8] = r4;
              r13[10] = r14;
              r15 = r13[9];
              r14 = r13[10];
              r14 = r15[r14];
              r13[11] = r14;
              r13 = r13[11];
              if (!(typeof r13 === "string")) { block = 376; continue; }
              r13 = r1[6];
              r14 = r1[7];
              r15 = r14[30];
              r14 = r13[11];
              r14 = Reflect.apply(r15, r10, [r14]);
              r13[12] = r14;
              r13 = r13[12];
              if (r13) { block = 311; continue; }
              r1[8] = r5;
              r13 = r1[3];
              H.close(r13, false);
              r1[8] = r11;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              return r13;
            case 311:
              handler = 1388;
              r14 = r1[6];
              r16 = r14[3];
              r15 = r16.unshift;
              r13 = r14[12];
              r13 = Reflect.apply(r15, r16, [r13]);
              r15 = r14[4];
              r13 = r14[12];
              r13 = r13.length;
              r13 = r15 + r13;
              r14[4] = r13;
              r13 = r14[5];
              r13 = r13 - r5;
              r14[5] = r13;
              r1[8] = r5;
              block = 186; continue;
            case 376:
              handler = 1388;
              r1[8] = r5;
              r13 = r1[3];
              H.close(r13, false);
              r1[8] = r11;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              return r13;
            case 406:
              handler = 1388;
              r13 = r1[6];
              r14 = r13[5];
              if (!(r14 >= r11)) { block = 622; continue; }
              r14 = r13[4];
              r13 = r13[1];
              if (r14 < r13) { block = 844; continue; }
              block = 622; continue;
            case 441:
              handler = 1388;
              r1[8] = r11;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              return r13;
            case 460:
              handler = 1388;
              r1[8] = r11;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 483:
              handler = 1388;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 492:
              handler = 1388;
              if (r3 === r5) { block = 1074; continue; }
              if (r3 === r4) { block = 1051; continue; }
              r15 = r1[5];
              r13 = r1[6];
              r14 = r1[7];
              r15 = Reflect.apply(r15, r10, [r0]);
              r13[2] = r15;
              r15 = r14[12];
              r14 = r15.has;
              r13 = r13[0];
              r13 = Reflect.apply(r14, r15, [r13]);
              if (r13) { block = 1032; continue; }
              r13 = r1[6];
              r14 = r13[2];
              if (!r14) { block = 1032; continue; }
              r14 = [];
              r13[3] = r14;
              r13[4] = r11;
              r14 = r13[2];
              r14 = r14.chunks;
              r14 = r14 - r5;
              r13[5] = r14;
              r13 = r13[5];
              if (!(r13 >= r11)) { block = 622; continue; }
              r13 = r1[6];
              r14 = r13[4];
              r13 = r13[1];
              if (r14 < r13) { block = 844; continue; }
            case 622:
              handler = 1388;
              r13 = r1[6];
              r14 = r1[7];
              r17 = [];
              r16 = r17.concat;
              r23 = r13[3];
              r15 = [];
              r24 = r15;
              r22 = 0;
              r18 = H.append(r24, r23, r22);
              r24 = r16;
              r23 = r15;
              r22 = r17;
              r17 = Reflect.apply(r24, r22, r23);
              r16 = r17.slice;
              r15 = r13[1];
              r15 = -r15;
              r15 = Reflect.apply(r16, r17, [r15]);
              r13[13] = r15;
              r17 = r14[14];
              r16 = r17.set;
              r15 = r13[0];
              r18 = H.globalValue("Date");
              r14 = r18.now;
              r14 = Reflect.apply(r14, r18, []);
              r14 = Reflect.apply(r16, r17, [r15, r14]);
              r16 = H.globalValue("Math");
              r15 = r16.max;
              r14 = r13[5];
              r14 = r14 + r5;
              r14 = Reflect.apply(r15, r16, [r11, r14]);
              r13[14] = r14;
              r14 = {items: null, lastSeq: null, hasMore: null, savedAt: null, behindChunks: null};
              r15 = r13[13];
              r14.items = r15;
              r15 = r13[2];
              r15 = r15.lastSeq;
              r14.lastSeq = r15;
              r15 = r13[2];
              r15 = r15.hasMore;
              r14.hasMore = r15;
              r15 = r13[2];
              r15 = r15.savedAt;
              r14.savedAt = r15;
              r13 = r13[14];
              r14.behindChunks = r13;
              r1[8] = r11;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r14;
              return r13;
            case 844:
              handler = 1388;
              r13 = r1[6];
              r14 = r1[7];
              r18 = H.globalValue("Math");
              r17 = r18.min;
              r15 = r13[5];
              r20 = H.globalValue("Math");
              r19 = r20.ceil;
              r21 = r13[1];
              r16 = r13[4];
              r21 = r21 - r16;
              r16 = r14[4];
              r16 = r21 / r16;
              r16 = Reflect.apply(r19, r20, [r16]);
              r15 = r15 + r5;
              r15 = Reflect.apply(r17, r18, [r15, r16]);
              r13[6] = r15;
              r18 = H.globalValue("Array");
              r17 = r18.from;
              r16 = {length: null};
              r15 = r13[6];
              r16.length = r15;
              r15 = make36537(r13);
              r15 = Reflect.apply(r17, r18, [r16, r15]);
              r13[7] = r15;
              r17 = r13[7];
              r16 = r17.map;
              r15 = make36538(r13);
              r15 = Reflect.apply(r16, r17, [r15]);
              r13[8] = r15;
              r14 = r14[3];
              r15 = r14.default;
              r14 = r15.getMany;
              r13 = r13[8];
              r14 = Reflect.apply(r14, r15, [r13]);
              r1[10] = r7;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 1032:
              handler = 1388;
              r1[8] = r11;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              return r13;
            case 1051:
              handler = 1388;
              r1[8] = r11;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 1074:
              handler = 1388;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 1083:
              handler = 1388;
              r1[8] = r11;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              return r13;
            case 1102:
              handler = 1388;
              if (r3 === r5) { block = 1379; continue; }
              if (r3 === r4) { block = 1360; continue; }
              r1[7] = r8;
              r14 = H.scope(r8);
              r1[6] = r14;
              r16 = r1[0];
              r15 = r1[1];
              r19 = r1[2];
              r14[0] = r10;
              r14[1] = r10;
              r14[2] = r10;
              r14[3] = r10;
              r14[4] = r10;
              r14[5] = r10;
              r14[6] = r10;
              r14[7] = r10;
              r14[8] = r10;
              r14[9] = r10;
              r14[10] = r10;
              r14[11] = r10;
              r14[12] = r10;
              r14[13] = r10;
              r14[14] = r10;
              r13 = r8[21];
              r16 = Reflect.apply(r13, r10, [r16, r15]);
              r14[0] = r16;
              r15 = r8[12];
              r13 = r15.has;
              r13 = Reflect.apply(r13, r15, [r16]);
              if (r13) { block = 1345; continue; }
              r17 = H.globalValue("Math");
              r15 = r17.max;
              r18 = H.globalValue("Math");
              r13 = r18.floor;
              r13 = Reflect.apply(r13, r18, [r19]);
              if (r13) { block = 1267; continue; }
              r13 = r5;
            case 1267:
              handler = 1388;
              r13 = Reflect.apply(r15, r17, [r5, r13]);
              r14[1] = r13;
              r1[8] = r5;
              r13 = r8[28];
              r1[5] = r13;
              r13 = r8[3];
              r15 = r13.default;
              r14 = r15.getItem;
              r13 = r8[7];
              r13 = Reflect.apply(r13, r10, [r16]);
              r14 = Reflect.apply(r14, r15, [r13]);
              r1[10] = r4;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 1345:
              handler = 1388;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              return r13;
            case 1360:
              handler = 1388;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 1379:
              handler = 1388;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 1388:
              handler = -1;
              r13 = caught;
              r6 = r13;
              r1[9] = r13;
              r13 = r1[8];
              if (r11 === r13) { block = 1427; continue; }
              if (r5 === r13) { block = 1418; continue; }
              r1[10] = r12;
              block = 54; continue;
            case 1418:
              handler = -1;
              r1[10] = r5;
              block = 54; continue;
            case 1427:
              handler = -1;
              r2 = r7;
              r1[11] = r7;
              throw r6;
            case 1436:
              handler = -1;
              if (r3 === r5) { block = 1468; continue; }
              if (r3 === r4) { block = 1456; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1456:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1468:
              handler = -1;
              throw r0;
            case 1470:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[11] = r0;
              r24 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r24);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31734 · ?anon_0_
  function make31734(env) {
    return H.capture(function fn31734(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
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
              if (r0 === r4) { block = 917; continue; }
              r0 = arg2;
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = void 0;
              r9 = env.p;
              r8 = globalThis;
              if (r6 === r7) { block = 883; continue; }
            case 51:
              handler = 855;
              r2 = r4;
              r1[8] = r4;
              r6 = r1[7];
              if (r11 === r6) { block = 637; continue; }
              if (r5 === r6) { block = 614; continue; }
              if (r4 === r6) { block = 295; continue; }
              if (r3 === r5) { block = 286; continue; }
              if (r3 === r4) { block = 263; continue; }
              r6 = r1[4];
              r6[6] = r0;
              r12 = r6[6];
              if (!(typeof r12 === "string")) { block = 240; continue; }
              r12 = r1[5];
              r13 = r12[30];
              r12 = r6[6];
              r12 = Reflect.apply(r13, r10, [r12]);
              r6[7] = r12;
              r6 = r6[7];
              if (r6) { block = 168; continue; }
              r1[6] = r11;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: 0, done: true};
              return r6;
            case 168:
              handler = 855;
              r12 = r1[4];
              r13 = r12[4];
              r6 = r12[7];
              r6 = r6.length;
              r6 = r13 + r6;
              r12[4] = r6;
              r6 = r1[4];
              r12 = r6[5];
              r12 = r12 - r5;
              r6[5] = r12;
              r12 = r6[5];
              if (!(r12 >= r11)) { block = 457; continue; }
              r12 = r6[4];
              r6 = r6[3];
              if (r12 < r6) { block = 509; continue; }
              block = 457; continue;
            case 240:
              handler = 855;
              r1[6] = r11;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: 0, done: true};
              return r6;
            case 263:
              handler = 855;
              r1[6] = r11;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 286:
              handler = 855;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 295:
              handler = 855;
              if (r3 === r5) { block = 605; continue; }
              if (r3 === r4) { block = 582; continue; }
              r12 = r1[3];
              r6 = r1[4];
              r12 = Reflect.apply(r12, r10, [r0]);
              r6[2] = r12;
              r6 = r6[2];
              if (r6) { block = 356; continue; }
              r1[6] = r11;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: 0, done: true};
              return r6;
            case 356:
              handler = 855;
              r6 = r1[4];
              r14 = H.globalValue("Math");
              r13 = r14.max;
              r15 = H.globalValue("Math");
              r12 = r15.floor;
              r6 = r6[0];
              r12 = Reflect.apply(r12, r15, [r6]);
              if (r12) { block = 397; continue; }
              r12 = r5;
            case 397:
              handler = 855;
              r6 = r1[4];
              r12 = Reflect.apply(r13, r14, [r5, r12]);
              r6[3] = r12;
              r6[4] = r11;
              r12 = r6[2];
              r12 = r12.chunks;
              r12 = r12 - r5;
              r6[5] = r12;
              r6 = r6[5];
              if (!(r6 >= r11)) { block = 457; continue; }
              r6 = r1[4];
              r12 = r6[4];
              r6 = r6[3];
              if (r12 < r6) { block = 509; continue; }
            case 457:
              handler = 855;
              r6 = r1[4];
              r13 = H.globalValue("Math");
              r12 = r13.max;
              r6 = r6[5];
              r6 = r6 + r5;
              r12 = Reflect.apply(r12, r13, [r11, r6]);
              r1[6] = r11;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r12;
              return r6;
            case 509:
              handler = 855;
              r6 = r1[4];
              r14 = r1[5];
              r12 = r14[3];
              r13 = r12.default;
              r12 = r13.getItem;
              r15 = r14[8];
              r14 = r6[1];
              r6 = r6[5];
              r6 = Reflect.apply(r15, r10, [r14, r6]);
              r12 = Reflect.apply(r12, r13, [r6]);
              r1[7] = r7;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 582:
              handler = 855;
              r1[6] = r11;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 605:
              handler = 855;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 614:
              handler = 855;
              r1[6] = r11;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: 0, done: true};
              return r6;
            case 637:
              handler = 855;
              if (r3 === r5) { block = 846; continue; }
              if (r3 === r4) { block = 827; continue; }
              r1[5] = r9;
              r6 = H.scope(null);
              r1[4] = r6;
              r14 = r1[0];
              r13 = r1[1];
              r12 = r1[2];
              r6[0] = r12;
              r6[1] = r10;
              r6[2] = r10;
              r6[3] = r10;
              r6[4] = r10;
              r6[5] = r10;
              r6[6] = r10;
              r6[7] = r10;
              r12 = r9[21];
              r14 = Reflect.apply(r12, r10, [r14, r13]);
              r6[1] = r14;
              r12 = r9[12];
              r6 = r12.has;
              r6 = Reflect.apply(r6, r12, [r14]);
              if (r6) { block = 808; continue; }
              r1[6] = r5;
              r6 = r9[28];
              r1[3] = r6;
              r6 = r9[3];
              r13 = r6.default;
              r12 = r13.getItem;
              r6 = r9[7];
              r6 = Reflect.apply(r6, r10, [r14]);
              r12 = Reflect.apply(r12, r13, [r6]);
              r1[7] = r4;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 808:
              handler = 855;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: 0, done: true};
              return r6;
            case 827:
              handler = 855;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 846:
              handler = 855;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 855:
              handler = -1;
              r6 = caught;
              r12 = r1[6];
              if (r11 === r12) { block = 874; continue; }
              r1[7] = r5;
              block = 51; continue;
            case 874:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 883:
              handler = -1;
              if (r3 === r5) { block = 915; continue; }
              if (r3 === r4) { block = 903; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 903:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 915:
              handler = -1;
              throw r0;
            case 917:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
              r17 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r17);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31735 · ?anon_0_
  function make31735(env) {
    return H.capture(function fn31735(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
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
              if (r0 === r4) { block = 537; continue; }
              r0 = arg2;
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = void 0;
              r9 = globalThis;
              r8 = env.p;
              if (r6 === r7) { block = 503; continue; }
            case 51:
              handler = 475;
              r2 = r4;
              r1[7] = r4;
              r6 = r1[6];
              if (r11 === r6) { block = 268; continue; }
              if (r5 === r6) { block = 249; continue; }
              if (r3 === r5) { block = 240; continue; }
              if (r3 === r4) { block = 217; continue; }
              r6 = r1[3];
              r6[1] = r0;
              r12 = r6[1];
              if (!(typeof r12 === "string")) { block = 198; continue; }
              r12 = r1[4];
              r13 = r12[12];
              r12 = r13.has;
              r6 = r6[0];
              r6 = Reflect.apply(r12, r13, [r6]);
              if (r6) { block = 179; continue; }
              r6 = r1[3];
              r12 = r1[4];
              r12 = r12[30];
              r6 = r6[1];
              r12 = Reflect.apply(r12, r10, [r6]);
              r1[5] = r11;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r12;
              return r6;
            case 179:
              handler = 475;
              r1[5] = r11;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 198:
              handler = 475;
              r1[5] = r11;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 217:
              handler = 475;
              r1[5] = r11;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 240:
              handler = 475;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 249:
              handler = 475;
              r1[5] = r11;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 268:
              handler = 475;
              if (r3 === r5) { block = 466; continue; }
              if (r3 === r4) { block = 447; continue; }
              r1[4] = r8;
              r6 = H.scope(null);
              r1[3] = r6;
              r14 = r1[0];
              r13 = r1[1];
              r15 = r1[2];
              r6[0] = r10;
              r6[1] = r10;
              r12 = r8[21];
              r14 = Reflect.apply(r12, r10, [r14, r13]);
              r6[0] = r14;
              r12 = r8[12];
              r6 = r12.has;
              r6 = Reflect.apply(r6, r12, [r14]);
              if (r6) { block = 432; continue; }
              r12 = H.globalValue("Number");
              r6 = r12.isSafeInteger;
              r6 = Reflect.apply(r6, r12, [r15]);
              if (!r6) { block = 432; continue; }
              if (r15 < r11) { block = 432; continue; }
              r1[5] = r5;
              r6 = r8[3];
              r13 = r6.default;
              r12 = r13.getItem;
              r6 = r8[8];
              r6 = Reflect.apply(r6, r10, [r14, r15]);
              r12 = Reflect.apply(r12, r13, [r6]);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 432:
              handler = 475;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 447:
              handler = 475;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 466:
              handler = 475;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 475:
              handler = -1;
              r6 = caught;
              r12 = r1[5];
              if (r11 === r12) { block = 494; continue; }
              r1[6] = r5;
              block = 51; continue;
            case 494:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 503:
              handler = -1;
              if (r3 === r5) { block = 535; continue; }
              if (r3 === r4) { block = 523; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 523:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 535:
              handler = -1;
              throw r0;
            case 537:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r17 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r17);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31736 · ?anon_0_
  function make31736(env) {
    return H.capture(function fn31736(arg1, arg2, arg3, arg4, arg5, arg6) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[13];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 2098; continue; }
              r0 = arg2;
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r14 = 0;
              r13 = void 0;
              r12 = null;
              r11 = env.p;
              r10 = globalThis;
              r9 = 4;
              r8 = 5;
              if (r6 === r7) { block = 2064; continue; }
            case 59:
              handler = 2036;
              r2 = r4;
              r1[13] = r4;
              r6 = r1[12];
              if (r14 === r6) { block = 1701; continue; }
              if (r5 === r6) { block = 1678; continue; }
              if (r4 === r6) { block = 1476; continue; }
              if (r7 === r6) { block = 606; continue; }
              if (r9 === r6) { block = 513; continue; }
              if (r3 === r5) { block = 504; continue; }
              if (r3 === r4) { block = 481; continue; }
              r6 = r1[9];
              r15 = r1[10];
              r16 = r15[12];
              r15 = r16.has;
              r6 = r6[3];
              r6 = Reflect.apply(r15, r16, [r6]);
              if (r6) { block = 458; continue; }
              r6 = r1[9];
              r16 = r1[10];
              r15 = r6[4];
              r16 = r16[18];
              r6 = r6[3];
              r6 = Reflect.apply(r16, r13, [r6]);
              if (!(r15 === r6)) { block = 458; continue; }
              r6 = r1[9];
              r15 = r1[10];
              r17 = r15[16];
              r16 = r17.get;
              r15 = r6[3];
              r15 = Reflect.apply(r16, r17, [r15]);
              r6[17] = r15;
              r6 = r6[17];
              if (!r6) { block = 381; continue; }
              r18 = r1[9];
              r6 = r1[10];
              r19 = r6[16];
              r17 = r19.set;
              r16 = r18[3];
              r1[7] = r14;
              r21 = r18[17];
              r20 = r21.slice;
              r15 = r18[6];
              r23 = Reflect.apply(r20, r21, [r14, r15]);
              r15 = [];
              r22 = r1[7];
              r24 = r15;
              r21 = H.append(r24, r23, r22);
              r1[7] = r21;
              r23 = r18[13];
              r24 = r15;
              r22 = r21;
              r20 = H.append(r24, r23, r22);
              r1[7] = r20;
              r15 = Reflect.apply(r17, r19, [r16, r15]);
              r17 = r6[17];
              r16 = r17.set;
              r15 = r18[3];
              r6 = {lastSeq: null, hasMore: null, savedAt: null};
              r19 = r18[16];
              r19 = r19.lastSeq;
              r6.lastSeq = r19;
              r19 = r18[16];
              r19 = r19.hasMore;
              r6.hasMore = r19;
              r18 = r18[16];
              r18 = r18.savedAt;
              r6.savedAt = r18;
              r6 = Reflect.apply(r16, r17, [r15, r6]);
            case 381:
              handler = 2036;
              r6 = r1[9];
              r15 = r1[10];
              r16 = r15[19];
              r16 = r16 + r5;
              r15[19] = r16;
              r17 = r15[14];
              r16 = r17.set;
              r15 = r6[3];
              r18 = H.globalValue("Date");
              r6 = r18.now;
              r6 = Reflect.apply(r6, r18, []);
              r6 = Reflect.apply(r16, r17, [r15, r6]);
              r1[11] = r14;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r6 = {value: "appended", done: true};
              return r6;
            case 458:
              handler = 2036;
              r1[11] = r14;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r6 = {value: "fallback", done: true};
              return r6;
            case 481:
              handler = 2036;
              r1[11] = r14;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 504:
              handler = 2036;
              r2 = r7;
              r1[13] = r7;
              throw r0;
            case 513:
              handler = 2036;
              if (r3 === r5) { block = 597; continue; }
              if (r3 === r4) { block = 574; continue; }
              r6 = r1[9];
              r15 = r6[15];
              r15 = r15 + r5;
              r6[14] = r15;
              r15 = r6[15];
              r15 = r15 + r5;
              r6[15] = r15;
              r15 = r6[15];
              r6 = r6[13];
              r6 = r6.length;
              if (r15 < r6) { block = 1265; continue; }
              block = 1073; continue;
            case 574:
              handler = 2036;
              r1[11] = r14;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 597:
              handler = 2036;
              r2 = r7;
              r1[13] = r7;
              throw r0;
            case 606:
              handler = 2036;
              if (r3 === r5) { block = 1467; continue; }
              if (r3 === r4) { block = 1444; continue; }
              r6 = r1[9];
              r6[7] = r0;
              r15 = r6[7];
              if (!(typeof r15 === "string")) { block = 1421; continue; }
              r15 = r1[10];
              r16 = r15[30];
              r15 = r6[7];
              r15 = Reflect.apply(r16, r13, [r15]);
              r6[8] = r15;
              r6 = r6[8];
              if (r6) { block = 691; continue; }
              r1[11] = r14;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r6 = {value: "fallback", done: true};
              return r6;
            case 691:
              handler = 2036;
              r6 = r1[9];
              r15 = r1[10];
              r16 = r15[0];
              r15 = r15[1];
              r15 = r15[5];
              r15 = Reflect.apply(r16, r13, [r15]);
              r17 = r15.mergeIncrementalMessages;
              r16 = r6[8];
              r15 = r6[0];
              r15 = Reflect.apply(r17, r13, [r16, r15]);
              r6[9] = r15;
              r6 = r6[2];
              if (!r6) { block = 867; continue; }
              r6 = r1[9];
              r6 = r6[2];
              r6 = r6.length;
              if (!(r6 > r14)) { block = 867; continue; }
              r6 = r1[9];
              r15 = r1[10];
              r16 = r15[0];
              r15 = r15[1];
              r15 = r15[6];
              r15 = Reflect.apply(r16, r13, [r15]);
              r17 = r15.applyToolResultPatches;
              r16 = r6[9];
              r15 = r6[2];
              r15 = Reflect.apply(r17, r13, [r16, r15]);
              r6[10] = r15;
              r17 = r6[2];
              r16 = r17.every;
              r15 = make36539(r6);
              r15 = Reflect.apply(r16, r17, [r15]);
              r6[11] = r15;
              r6 = r6[11];
              if (r6) { block = 867; continue; }
              r1[11] = r14;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r6 = {value: "fallback", done: true};
              return r6;
            case 867:
              handler = 2036;
              r6 = r1[9];
              r15 = r6[2];
              if (!r15) { block = 891; continue; }
              r6 = r6[2];
              r6 = r6.length;
              if (r6 > r14) { block = 901; continue; }
            case 891:
              handler = 2036;
              r6 = r1[9];
              r15 = r6[9];
              block = 946; continue;
            case 901:
              handler = 2036;
              r6 = r1[9];
              r16 = r1[10];
              r17 = r16[0];
              r16 = r16[1];
              r16 = r16[6];
              r16 = Reflect.apply(r17, r13, [r16]);
              r17 = r16.applyToolResultPatches;
              r16 = r6[9];
              r6 = r6[2];
              r15 = Reflect.apply(r17, r13, [r16, r6]);
            case 946:
              handler = 2036;
              r6 = r1[9];
              r16 = r1[10];
              r6[12] = r15;
              r17 = r16[42];
              r15 = r6[12];
              r15 = Reflect.apply(r17, r13, [r15]);
              r16 = r16[42];
              r6 = r6[8];
              r6 = Reflect.apply(r16, r13, [r6]);
              if (r15 <= r6) { block = 1398; continue; }
              r6 = r1[9];
              r15 = r1[10];
              r16 = r15[25];
              r17 = r15[50];
              r15 = r6[12];
              r15 = Reflect.apply(r17, r13, [r15]);
              r15 = Reflect.apply(r16, r13, [r15]);
              r6[13] = r15;
              r6 = r6[13];
              r6 = r6.length;
              if (r6 === r14) { block = 1375; continue; }
              r6 = r1[9];
              r6[14] = r14;
              r6[15] = r14;
              r15 = r6[15];
              r6 = r6[13];
              r6 = r6.length;
              if (r15 < r6) { block = 1265; continue; }
            case 1073:
              handler = 2036;
              r6 = r1[9];
              r16 = r1[10];
              r15 = {};
              r23 = r6[5];
              r24 = r15;
              r17 = H.spread(r24, r23);
              r17 = r16[42];
              r16 = r6[12];
              r16 = Reflect.apply(r17, r13, [r16]);
              H.own(r15, "lastSeq", r16);
              r16 = r6[1];
              if (r16) { block = 1134; continue; }
              r6 = r1[9];
              r6 = r6[5];
              r16 = r6.hasMore;
            case 1134:
              handler = 2036;
              r6 = r1[9];
              r18 = r1[10];
              H.own(r15, "hasMore", r16);
              r17 = H.globalValue("Date");
              r16 = r17.now;
              r16 = Reflect.apply(r16, r17, []);
              H.own(r15, "savedAt", r16);
              r17 = r6[6];
              r16 = r6[14];
              r16 = r17 + r16;
              H.own(r15, "chunks", r16);
              r6[16] = r15;
              r15 = r18[3];
              r17 = r15.default;
              r16 = r17.setItem;
              r19 = r18[7];
              r15 = r6[3];
              r15 = Reflect.apply(r19, r13, [r15]);
              r18 = r18[29];
              r6 = r6[16];
              r6 = Reflect.apply(r18, r13, [r6]);
              r15 = Reflect.apply(r16, r17, [r15, r6]);
              r1[12] = r8;
              r2 = r5;
              r1[13] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r15;
              return r6;
            case 1265:
              handler = 2036;
              r6 = r1[9];
              r15 = r1[10];
              r16 = r15[3];
              r17 = r16.default;
              r16 = r17.setItem;
              r19 = r15[8];
              r18 = r6[3];
              r20 = r6[6];
              r15 = r6[15];
              r15 = r20 + r15;
              r15 = Reflect.apply(r19, r13, [r18, r15]);
              r19 = H.globalValue("JSON");
              r18 = r19.stringify;
              r20 = r6[13];
              r6 = r6[15];
              r6 = r20[r6];
              r6 = Reflect.apply(r18, r19, [r6]);
              r15 = Reflect.apply(r16, r17, [r15, r6]);
              r1[12] = r9;
              r2 = r5;
              r1[13] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r15;
              return r6;
            case 1375:
              handler = 2036;
              r1[11] = r14;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r6 = {value: "nothing", done: true};
              return r6;
            case 1398:
              handler = 2036;
              r1[11] = r14;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r6 = {value: "nothing", done: true};
              return r6;
            case 1421:
              handler = 2036;
              r1[11] = r14;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r6 = {value: "fallback", done: true};
              return r6;
            case 1444:
              handler = 2036;
              r1[11] = r14;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 1467:
              handler = 2036;
              r2 = r7;
              r1[13] = r7;
              throw r0;
            case 1476:
              handler = 2036;
              if (r3 === r5) { block = 1669; continue; }
              if (r3 === r4) { block = 1646; continue; }
              r15 = r1[8];
              r6 = r1[9];
              r15 = Reflect.apply(r15, r13, [r0]);
              r6[5] = r15;
              r6 = r6[5];
              if (!r6) { block = 1623; continue; }
              r6 = r1[9];
              r6 = r6[5];
              r6 = r6.chunks;
              if (r6 <= r14) { block = 1623; continue; }
              r6 = r1[9];
              r17 = r1[10];
              r15 = r6[5];
              r15 = r15.chunks;
              r15 = r15 - r5;
              r6[6] = r15;
              r15 = r17[3];
              r16 = r15.default;
              r15 = r16.getItem;
              r18 = r17[8];
              r17 = r6[3];
              r6 = r6[6];
              r6 = Reflect.apply(r18, r13, [r17, r6]);
              r15 = Reflect.apply(r15, r16, [r6]);
              r1[12] = r7;
              r2 = r5;
              r1[13] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r15;
              return r6;
            case 1623:
              handler = 2036;
              r1[11] = r14;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r6 = {value: "fallback", done: true};
              return r6;
            case 1646:
              handler = 2036;
              r1[11] = r14;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 1669:
              handler = 2036;
              r2 = r7;
              r1[13] = r7;
              throw r0;
            case 1678:
              handler = 2036;
              r1[11] = r14;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r6 = {value: "fallback", done: true};
              return r6;
            case 1701:
              handler = 2036;
              if (r3 === r5) { block = 2027; continue; }
              if (r3 === r4) { block = 2008; continue; }
              r1[10] = r11;
              r6 = H.scope(null);
              r1[9] = r6;
              r18 = r1[0];
              r16 = r1[1];
              r15 = r1[2];
              r6[0] = r15;
              r15 = r1[3];
              r6[1] = r15;
              r15 = r1[4];
              r17 = r1[5];
              r6[2] = r17;
              r6[3] = r13;
              r6[4] = r13;
              r6[5] = r13;
              r6[6] = r13;
              r6[7] = r13;
              r6[8] = r13;
              r6[9] = r13;
              r6[10] = r13;
              r6[11] = r13;
              r6[12] = r13;
              r6[13] = r13;
              r6[14] = r13;
              r6[15] = r13;
              r6[16] = r13;
              r6[17] = r13;
              r17 = r11[21];
              r17 = Reflect.apply(r17, r13, [r18, r16]);
              r6[3] = r17;
              r20 = r11[12];
              r19 = r20.has;
              r19 = Reflect.apply(r19, r20, [r17]);
              if (r19) { block = 1989; continue; }
              r1[6] = r15;
              if (!(r15 == r12)) { block = 1880; continue; }
              r15 = r11[18];
              r15 = Reflect.apply(r15, r13, [r17]);
              r1[6] = r15;
            case 1880:
              handler = 2036;
              r15 = r1[6];
              r6[4] = r15;
              r6 = r11[20];
              r6 = Reflect.apply(r6, r13, [r18, r16, r15]);
              if (r6) { block = 1921; continue; }
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r6 = {value: "fallback", done: true};
              return r6;
            case 1921:
              handler = 2036;
              r1[11] = r5;
              r6 = r11[28];
              r1[8] = r6;
              r6 = r11[3];
              r16 = r6.default;
              r15 = r16.getItem;
              r6 = r11[7];
              r6 = Reflect.apply(r6, r13, [r17]);
              r15 = Reflect.apply(r15, r16, [r6]);
              r1[12] = r4;
              r2 = r5;
              r1[13] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r15;
              return r6;
            case 1989:
              handler = 2036;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r6 = {value: "fallback", done: true};
              return r6;
            case 2008:
              handler = 2036;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 2027:
              handler = 2036;
              r2 = r7;
              r1[13] = r7;
              throw r0;
            case 2036:
              handler = -1;
              r6 = caught;
              r15 = r1[11];
              if (r14 === r15) { block = 2055; continue; }
              r1[12] = r5;
              block = 59; continue;
            case 2055:
              handler = -1;
              r2 = r7;
              r1[13] = r7;
              throw r6;
            case 2064:
              handler = -1;
              if (r3 === r5) { block = 2096; continue; }
              if (r3 === r4) { block = 2084; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 2084:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 2096:
              handler = -1;
              throw r0;
            case 2098:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[13] = r0;
              r24 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r24);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31737 · ?anon_0_
  function make31737(env) {
    return H.capture(function fn31737() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 300; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 263; continue; }
              handler = 252;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 164; continue; }
              r5 = 1;
              if (r3 === r5) { block = 155; continue; }
              if (r3 === r4) { block = 136; continue; }
              r5 = r1[1];
              r7 = r1[2];
              r8 = r7[0];
              r7 = r7[1];
              r7 = r7[4];
              r9 = void 0;
              r7 = Reflect.apply(r8, r9, [r7]);
              r8 = r7.measureAsync;
              r7 = "cache.save";
              r5 = make36540(r5);
              r7 = Reflect.apply(r8, r9, [r7, r5]);
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 136:
              handler = 252;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 155:
              handler = 252;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 164:
              handler = 252;
              r5 = 1;
              if (r3 === r5) { block = 243; continue; }
              if (r3 === r4) { block = 224; continue; }
              r7 = env.p;
              r1[2] = r7;
              r8 = H.scope(r7);
              r1[1] = r8;
              r7 = r1[0];
              r8[0] = r7;
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 224:
              handler = 252;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 243:
              handler = 252;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 252:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 263:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 298; continue; }
              if (r3 === r4) { block = 286; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 286:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 298:
              handler = -1;
              throw r0;
            case 300:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r11 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r11);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31738 · ?anon_0_
  function make31738(env) {
    return H.capture(function fn31738(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[10];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 776; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 739; continue; }
              handler = 728;
              r2 = r4;
              r1[10] = r4;
              r5 = r1[9];
              r13 = 0;
              if (r13 === r5) { block = 295; continue; }
              r9 = 1;
              if (r3 === r9) { block = 286; continue; }
              if (r3 === r4) { block = 267; continue; }
              r5 = r1[7];
              r7 = r1[8];
              r8 = r7[12];
              r7 = r8.has;
              r5 = r5[3];
              r5 = Reflect.apply(r7, r8, [r5]);
              if (r5) { block = 248; continue; }
              r5 = r1[7];
              r8 = r1[8];
              r7 = r5[4];
              r8 = r8[18];
              r5 = r5[3];
              r10 = void 0;
              r5 = Reflect.apply(r8, r10, [r5]);
              if (!(r7 === r5)) { block = 248; continue; }
              r5 = r1[7];
              r7 = r1[8];
              r8 = r7[19];
              r8 = r8 + r9;
              r7[19] = r8;
              r12 = r7[14];
              r11 = r12.set;
              r9 = r5[3];
              r8 = globalThis;
              r14 = H.globalValue("Date");
              r8 = r14.now;
              r8 = Reflect.apply(r8, r14, []);
              r8 = Reflect.apply(r11, r12, [r9, r8]);
              r9 = r7[47];
              r8 = r5[3];
              r7 = r5[0];
              r7 = r7.items;
              r5 = r5[0];
              r5 = r5.hasMore;
              r5 = Reflect.apply(r9, r10, [r8, r7, r5]);
              r2 = r6;
              r1[10] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 248:
              handler = 728;
              r2 = r6;
              r1[10] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 267:
              handler = 728;
              r2 = r6;
              r1[10] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 286:
              handler = 728;
              r2 = r6;
              r1[10] = r6;
              throw r0;
            case 295:
              handler = 728;
              r5 = 1;
              if (r3 === r5) { block = 719; continue; }
              if (r3 === r4) { block = 700; continue; }
              r11 = env.p;
              r1[8] = r11;
              r7 = H.scope(r11);
              r1[7] = r7;
              r16 = r1[0];
              r15 = r1[1];
              r8 = r1[2];
              r7[0] = r8;
              r9 = r1[3];
              r10 = void 0;
              r7[1] = r10;
              r7[2] = r10;
              r7[3] = r10;
              r7[4] = r10;
              r12 = r8.hasMore;
              if (!(typeof r12 === "boolean")) { block = 681; continue; }
              r14 = r11[50];
              r12 = r8.items;
              r12 = Reflect.apply(r14, r10, [r12]);
              r7[1] = r12;
              r12 = r8.savedAt;
              r1[4] = r12;
              r8 = null;
              if (!(r12 == r8)) { block = 437; continue; }
              r12 = globalThis;
              r14 = H.globalValue("Date");
              r12 = r14.now;
              r12 = Reflect.apply(r12, r14, []);
              r1[4] = r12;
            case 437:
              handler = 728;
              r12 = r1[4];
              r7[2] = r12;
              r14 = globalThis;
              r17 = H.globalValue("Number");
              r14 = r17.isSafeInteger;
              r14 = Reflect.apply(r14, r17, [r12]);
              if (!r14) { block = 662; continue; }
              if (r12 < r13) { block = 662; continue; }
              r12 = r11[21];
              r12 = Reflect.apply(r12, r10, [r16, r15]);
              r7[3] = r12;
              r14 = r11[20];
              r1[5] = r9;
              if (!(r9 == r8)) { block = 516; continue; }
              r13 = r11[18];
              r13 = Reflect.apply(r13, r10, [r12]);
              r1[5] = r13;
            case 516:
              handler = 728;
              r13 = r1[5];
              r13 = Reflect.apply(r14, r10, [r16, r15, r13]);
              if (r13) { block = 549; continue; }
              r2 = r6;
              r1[10] = r6;
              handler = -1;
              r13 = {value: void 0, done: true};
              return r13;
            case 549:
              handler = 728;
              r1[6] = r9;
              if (!(r9 == r8)) { block = 570; continue; }
              r8 = r11[18];
              r8 = Reflect.apply(r8, r10, [r12]);
              r1[6] = r8;
            case 570:
              handler = 728;
              r8 = r1[6];
              r7[4] = r8;
              r9 = r11[0];
              r8 = r11[1];
              r8 = r8[3];
              r8 = Reflect.apply(r9, r10, [r8]);
              r9 = r8.enqueueWrite;
              r8 = r11[7];
              r8 = Reflect.apply(r8, r10, [r12]);
              r11 = r11[2];
              r11 = r11.default;
              r7 = make36541(r7);
              r7 = Reflect.apply(r11, r10, [r7]);
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[9] = r5;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 662:
              handler = 728;
              r2 = r6;
              r1[10] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 681:
              handler = 728;
              r2 = r6;
              r1[10] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 700:
              handler = 728;
              r2 = r6;
              r1[10] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 719:
              handler = 728;
              r2 = r6;
              r1[10] = r6;
              throw r0;
            case 728:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[10] = r6;
              throw r5;
            case 739:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 774; continue; }
              if (r3 === r4) { block = 762; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 762:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 774:
              handler = -1;
              throw r0;
            case 776:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[10] = r0;
              r20 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r20);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36535
  function make36535(env) {
    return H.capture(function fn36535(arg1, arg2) {
      const value = env[0];
      const get_p = env.p;
      const value2 = get_p[6];
      const value3 = value + value2;
      const global_String = H.globalValue("String");
      const value4 = global_String(arg2);
      const get_padStart = value4.padStart;
      const value5 = Reflect.apply(get_padStart, value4, [6, "0"]);
      return value3 + value5;
    }, env);
  }

  // F36536
  function make36536(env) {
    return H.capture(function fn36536() {
      const get_p = env.p;
      const value = get_p[34];
      const value2 = env[0];
      const value3 = env[1];
      return value(value2, value3);
    }, env);
  }

  // F36537
  function make36537(env) {
    return H.capture(function fn36537(arg1, arg2) {
      const value = env[5];
      return value - arg2;
    }, env);
  }

  // F36538
  function make36538(env) {
    return H.capture(function fn36538(arg1) {
      const value = env[0];
      const get_p = env.p;
      const value2 = get_p[6];
      const global_String = H.globalValue("String");
      const value3 = global_String(arg1);
      const get_padStart = value3.padStart;
      const value4 = Reflect.apply(get_padStart, value3, [6, "0"]);
      const value5 = value + value2;
      return value5 + value4;
    }, env);
  }

  // F36539
  function make36539(env) {
    return H.capture(function fn36539(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const value = env[10];
      const get_some = value.some;
      const value2 = make38266(scope);
      return Reflect.apply(get_some, value, [value2]);
    }, env);
  }

  // F36540
  function make36540(env) {
    return H.capture(function fn36540() {
      const get_p = env.p;
      const value = get_p[45];
      const value2 = env[0];
      const value3 = [];
      H.append(value3, value2, 0);
      return Reflect.apply(value, void 0, value3);
    }, env);
  }

  // F36541
  function make36541(env) {
    return H.capture(function fn36541() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make38267(scope));
    }, env);
  }

  // F38266
  function make38266(env) {
    return H.capture(function fn38266(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = arg1;
      r4 = r1.blocks;
      r0 = null;
      r0 = r4 == r0;
      r1 = void 0;
      if (!(r0)) {
        r2 = env;
        r3 = r4.some;
        r2 = make38901(r2);
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F38267 · ?anon_0_
  function make38267(env) {
    return H.capture(function fn38267() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1612; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 1575; continue; }
              handler = 1564;
              r2 = r4;
              r1[3] = r4;
              r8 = r1[2];
              r7 = 0;
              if (r7 === r8) { block = 874; continue; }
              r5 = 1;
              if (r5 === r8) { block = 770; continue; }
              if (r4 === r8) { block = 155; continue; }
              if (r6 === r8) { block = 116; continue; }
              if (r3 === r5) { block = 107; continue; }
              if (!(r3 === r4)) { block = 328; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r8 = {value: null, done: true};
              r8.value = r0;
              return r8;
            case 107:
              handler = 1564;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 116:
              handler = 1564;
              if (r3 === r5) { block = 146; continue; }
              if (!(r3 === r4)) { block = 1321; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r8 = {value: null, done: true};
              r8.value = r0;
              return r8;
            case 146:
              handler = 1564;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 155:
              handler = 1564;
              if (r3 === r5) { block = 761; continue; }
              if (r3 === r4) { block = 742; continue; }
              r8 = r1[0];
              r9 = r8[2];
              r8 = r8[0];
              r8 = r8.length;
              if (!(r9 > r8)) { block = 328; continue; }
              r8 = r1[0];
              r9 = [];
              r8[7] = r9;
              r9 = r8[0];
              r9 = r9.length;
              r8[8] = r9;
              r9 = r8[8];
              r8 = r8[2];
              r10 = void 0;
              if (!(r9 < r8)) { block = 308; continue; }
            case 232:
              handler = 1564;
              r8 = r1[0];
              r12 = r1[1];
              r11 = r8[7];
              r9 = r11.push;
              r13 = r12.p;
              r13 = r13[8];
              r12 = r12[3];
              r8 = r8[8];
              r8 = Reflect.apply(r13, r10, [r12, r8]);
              r8 = Reflect.apply(r9, r11, [r8]);
              r9 = r1[0];
              r8 = r9[8];
              r8 = r8 + r5;
              r9[8] = r8;
              r8 = r1[0];
              r9 = r8[8];
              r8 = r8[2];
              if (r9 < r8) { block = 232; continue; }
            case 308:
              handler = 1564;
              r8 = r1[0];
              r8 = r8[7];
              r8 = r8.length;
              if (r8 > r7) { block = 676; continue; }
            case 328:
              handler = 1564;
              r8 = r1[1];
              r9 = r8.p;
              r10 = r9[12];
              r9 = r10.has;
              r8 = r8[3];
              r8 = Reflect.apply(r9, r10, [r8]);
              if (r8) { block = 657; continue; }
              r8 = r1[1];
              r9 = r8[4];
              r10 = r8.p;
              r11 = r10[18];
              r8 = r8[3];
              r10 = void 0;
              r8 = Reflect.apply(r11, r10, [r8]);
              if (!(r9 === r8)) { block = 657; continue; }
              r15 = r1[0];
              r14 = r1[1];
              r8 = r14.p;
              r13 = r8[16];
              r12 = r13.set;
              r11 = r14[3];
              r9 = r15[0];
              r9 = Reflect.apply(r12, r13, [r11, r9]);
              r13 = r8[17];
              r12 = r13.set;
              r11 = r14[3];
              r9 = {lastSeq: null, hasMore: null, savedAt: null};
              r16 = r15[6];
              r16 = r16.lastSeq;
              r9.lastSeq = r16;
              r15 = r15[6];
              r15 = r15.hasMore;
              r9.hasMore = r15;
              r14 = r14[2];
              r9.savedAt = r14;
              r9 = Reflect.apply(r12, r13, [r11, r9]);
              r9 = r8[16];
              r9 = r9.size;
              r8 = r8[11];
              if (!(r9 > r8)) { block = 638; continue; }
            case 514:
              handler = 1564;
              r8 = r1[0];
              r9 = r1[1];
              r9 = r9.p;
              r11 = r9[16];
              r9 = r11.keys;
              r11 = Reflect.apply(r9, r11, []);
              r9 = r11.next;
              r9 = Reflect.apply(r9, r11, []);
              r9 = r9.value;
              r8[9] = r9;
              r8 = r8[9];
              if (r8 === r10) { block = 638; continue; }
              r8 = r1[0];
              r9 = r1[1];
              r9 = r9.p;
              r13 = r9[16];
              r12 = r13.delete;
              r11 = r8[9];
              r11 = Reflect.apply(r12, r13, [r11]);
              r11 = r9[17];
              r9 = r11.delete;
              r8 = r8[9];
              r8 = Reflect.apply(r9, r11, [r8]);
              r8 = r1[1];
              r8 = r8.p;
              r9 = r8[16];
              r9 = r9.size;
              r8 = r8[11];
              if (r9 > r8) { block = 514; continue; }
            case 638:
              handler = 1564;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r8 = {value: void 0, done: true};
              return r8;
            case 657:
              handler = 1564;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r8 = {value: void 0, done: true};
              return r8;
            case 676:
              handler = 1564;
              r8 = r1[0];
              r9 = r1[1];
              r9 = r9.p;
              r9 = r9[3];
              r10 = r9.default;
              r9 = r10.removeMany;
              r8 = r8[7];
              r9 = Reflect.apply(r9, r10, [r8]);
              r8 = 4;
              r1[2] = r8;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r8 = {value: null, done: false};
              r8.value = r9;
              return r8;
            case 742:
              handler = 1564;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r8 = {value: null, done: true};
              r8.value = r0;
              return r8;
            case 761:
              handler = 1564;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 770:
              handler = 1564;
              if (r3 === r5) { block = 865; continue; }
              if (r3 === r4) { block = 846; continue; }
              r5 = r1[0];
              r8 = r1[1];
              r5[3] = r0;
              r8 = r8.p;
              r10 = r8[28];
              r9 = r5[3];
              r8 = void 0;
              r8 = Reflect.apply(r10, r8, [r9]);
              r5[4] = r8;
              r5 = r5[4];
              if (!r5) { block = 1122; continue; }
              r8 = r1[0];
              r5 = r8[4];
              r5 = r5.chunks;
              r8[2] = r5;
              block = 1122; continue;
            case 846:
              handler = 1564;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 865:
              handler = 1564;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 874:
              handler = 1564;
              r5 = 1;
              if (r3 === r5) { block = 1555; continue; }
              if (r3 === r4) { block = 1536; continue; }
              r8 = env.p;
              r1[1] = r8;
              r13 = H.scope(null);
              r1[0] = r13;
              r12 = void 0;
              r13[0] = r12;
              r13[1] = r12;
              r13[2] = r12;
              r13[3] = r12;
              r13[4] = r12;
              r13[5] = r12;
              r13[6] = r12;
              r13[7] = r12;
              r13[8] = r12;
              r13[9] = r12;
              r11 = r8.p;
              r14 = r11[12];
              r10 = r14.has;
              r9 = r8[3];
              r9 = Reflect.apply(r10, r14, [r9]);
              if (r9) { block = 1517; continue; }
              r10 = r8[4];
              r14 = r11[18];
              r9 = r8[3];
              r9 = Reflect.apply(r14, r12, [r9]);
              if (!(r10 === r9)) { block = 1517; continue; }
              r10 = r11[25];
              r9 = r8[1];
              r9 = Reflect.apply(r10, r12, [r9]);
              r13[0] = r9;
              r14 = r11[16];
              r10 = r14.get;
              r9 = r8[3];
              r9 = Reflect.apply(r10, r14, [r9]);
              r13[1] = r9;
              r10 = -1;
              if (!r9) { block = 1055; continue; }
              r10 = r9.length;
            case 1055:
              handler = 1564;
              r13[2] = r10;
              if (r9) { block = 1122; continue; }
              r9 = r11[3];
              r10 = r9.default;
              r9 = r10.getItem;
              r11 = r11[7];
              r8 = r8[3];
              r8 = Reflect.apply(r11, r12, [r8]);
              r8 = Reflect.apply(r9, r10, [r8]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r8;
              return r5;
            case 1122:
              handler = 1564;
              r5 = r1[0];
              r5[5] = r7;
              r7 = r5[5];
              r5 = r5[0];
              r5 = r5.length;
              if (!(r7 < r5)) { block = 1360; continue; }
            case 1150:
              handler = 1564;
              r5 = r1[0];
              r7 = r5[1];
              if (!r7) { block = 1208; continue; }
              r7 = r1[1];
              r7 = r7.p;
              r9 = r7[26];
              r8 = r5[1];
              r7 = r5[5];
              r8 = r8[r7];
              r7 = r5[0];
              r5 = r5[5];
              r7 = r7[r5];
              r5 = void 0;
              r5 = Reflect.apply(r9, r5, [r8, r7]);
              if (r5) { block = 1321; continue; }
            case 1208:
              handler = 1564;
              r5 = r1[0];
              r7 = r1[1];
              r10 = r7.p;
              r8 = r10[3];
              r9 = r8.default;
              r8 = r9.setItem;
              r12 = r10[8];
              r11 = r7[3];
              r10 = r5[5];
              r7 = void 0;
              r7 = Reflect.apply(r12, r7, [r11, r10]);
              r10 = globalThis;
              r11 = H.globalValue("JSON");
              r10 = r11.stringify;
              r12 = r5[0];
              r5 = r5[5];
              r5 = r12[r5];
              r5 = Reflect.apply(r10, r11, [r5]);
              r7 = Reflect.apply(r8, r9, [r7, r5]);
              r1[2] = r6;
              r5 = 1;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 1321:
              handler = 1564;
              r5 = r1[0];
              r8 = r5[5];
              r7 = 1;
              r7 = r8 + r7;
              r5[5] = r7;
              r7 = r5[5];
              r5 = r5[0];
              r5 = r5.length;
              if (r7 < r5) { block = 1150; continue; }
            case 1360:
              handler = 1564;
              r5 = r1[0];
              r7 = r1[1];
              r8 = {v: 1, lastSeq: null, hasMore: null, savedAt: null, chunks: null};
              r10 = r7.p;
              r12 = r10[42];
              r9 = r7[1];
              r11 = void 0;
              r9 = Reflect.apply(r12, r11, [r9]);
              r8.lastSeq = r9;
              r9 = r7[0];
              r9 = r9.hasMore;
              r8.hasMore = r9;
              r9 = r7[2];
              r8.savedAt = r9;
              r9 = r5[0];
              r9 = r9.length;
              r8.chunks = r9;
              r5[6] = r8;
              r8 = r10[3];
              r9 = r8.default;
              r8 = r9.setItem;
              r12 = r10[7];
              r7 = r7[3];
              r7 = Reflect.apply(r12, r11, [r7]);
              r10 = r10[29];
              r5 = r5[6];
              r5 = Reflect.apply(r10, r11, [r5]);
              r7 = Reflect.apply(r8, r9, [r7, r5]);
              r1[2] = r4;
              r5 = 1;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 1517:
              handler = 1564;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 1536:
              handler = 1564;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1555:
              handler = 1564;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 1564:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 1575:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 1610; continue; }
              if (r3 === r4) { block = 1598; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1598:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1610:
              handler = -1;
              throw r0;
            case 1612:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F38901
  function make38901(env) {
    return H.capture(function fn38901(arg1) {
      var r0, r1, r2, r3, r4;
      r3 = arg1;
      r4 = r3.type;
      r2 = "tool-call";
      r0 = r4 === r2;
      if (r0) {
        r2 = env;
        r3 = r3.callId;
        r2 = r2[0];
        r2 = r2.callId;
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  return make1467(void 0);
};
