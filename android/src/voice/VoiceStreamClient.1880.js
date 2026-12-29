// Metro 1880 · VoiceStreamClient
module.exports = function(H) {
  // F1881
  function make1881(env) {
    return H.capture(function module1880(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      r4 = H.scope(env);
      r7 = metroRequire;
      r4[0] = r7;
      r3 = exports;
      r2 = dependencies;
      r4[1] = r2;
      r5 = make13216(r4);
      r4[4] = r5;
      r8 = make13218(r4);
      r4[5] = r8;
      r1 = void 0;
      r6 = make13219(r1);
      r4[6] = r6;
      r9 = make13220(r1);
      r4[7] = r9;
      r10 = make13221(r4);
      r4[8] = r10;
      r11 = make13223(r1);
      r4[9] = r11;
      r12 = globalThis;
      r15 = H.globalValue("Object");
      r14 = r15.defineProperty;
      r13 = "__esModule";
      r12 = {value: true};
      r12 = Reflect.apply(r14, r15, [r3, r13, r12]);
      r3.VOICE_STREAM_RECONNECT_DELAYS_MS = r1;
      r3.VOICE_STREAM_SEQ_BYTES = r1;
      r3.VoiceStreamClient = r1;
      r12 = make13225(r4);
      r3.nextStreamId = r12;
      r3.parseServerFrame = r11;
      r11 = make13224(r4);
      r3.reconnectDelayMs = r11;
      r3.seqFrame = r10;
      r10 = make13222(r4);
      r3.seqOfFrame = r10;
      r3.streamCancelFrame = r9;
      r3.streamStartFrame = r8;
      r3.streamStopFrame = r6;
      r3.voiceStreamUrl = r5;
      r5 = make13217(r4);
      r3.voiceStreamUrls = r5;
      r5 = r2[0];
      r6 = Reflect.apply(r7, r1, [r5]);
      r5 = r6.default;
      r2 = r2[1];
      r2 = Reflect.apply(r7, r1, [r2]);
      r2 = Reflect.apply(r5, r6, [r2]);
      r4[2] = r2;
      r0 = 4;
      r3.VOICE_STREAM_SEQ_BYTES = r0;
      r4[3] = r0;
      r2 = [400, 800, 1600];
      r3.VOICE_STREAM_RECONNECT_DELAYS_MS = r2;
      r4[10] = r2;
      r0 = 0;
      r4[11] = r0;
      r2 = make13226(r4); r5 = r2.prototype;
      r6 = r5;
      r7 = "isOpen";
      r5 = make13227(r1);
      H.accessors(r6, r7, r5, r1, false);
      r7 = "handleText";
      r5 = make13228(r4);
      H.own(r6, r7, r5, false);
      r7 = "handleDisconnected";
      r5 = make13229(r1);
      H.own(r6, r7, r5, false);
      r7 = "connect";
      r5 = make13230(r4);
      H.own(r6, r7, r5, false);
      r7 = "start";
      r5 = make13231(r4);
      H.own(r6, r7, r5, false);
      r7 = "sendPcm";
      r5 = make13232(r4);
      H.own(r6, r7, r5, false);
      r7 = "finish";
      r5 = make13233(r4);
      H.own(r6, r7, r5, false);
      r7 = "cancel";
      r5 = make13234(r4);
      H.own(r6, r7, r5, false);
      r7 = "close";
      r5 = make13235(r4);
      H.own(r6, r7, r5, false);
      r5 = "plainServerText";
      r4 = make13236(r4);
      H.own(r6, r5, r4, false);
      r5 = "controlText";
      r4 = make13237(r1);
      H.own(r6, r5, r4, false);
      r5 = "settleFinal";
      r4 = make13238(r1);
      H.own(r6, r5, r4, false);
      r5 = "settleFinalError";
      r4 = make13239(r1);
      H.own(r6, r5, r4, false);
      r5 = "clearFinal";
      r4 = make13240(r1);
      H.own(r6, r5, r4, false);
      r3.VoiceStreamClient = r2;
      return r1;
    }, env);
  }

  // F13216 · voiceStreamUrl
  function make13216(env) {
    return H.capture(function voiceStreamUrl(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = arg1;
      r1 = globalThis;
      r2 = H.globalValue("String");
      if (!(r3)) {
        r3 = "";
      }
      r0 = void 0;
      r3 = Reflect.apply(r2, r0, [r3]);
      r2 = r3.trim;
      r4 = Reflect.apply(r2, r3, []);
      r3 = r4.replace;
      r5 = "";
      r2 = new RegExp("\\/+$", "");
      r7 = Reflect.apply(r3, r4, [r2, r5]);
      if (!(r7)) {
        return r5;
      }
      r3 = new RegExp("^https:", "i");
      r2 = r3.test;
      r2 = Reflect.apply(r2, r3, [r7]);
      if (!(r2)) {
        r3 = new RegExp("^http:", "i");
        r2 = r3.test;
        r2 = Reflect.apply(r2, r3, [r7]);
        r4 = r7;
        if (r2) {
          r6 = r7.replace;
          r3 = "ws:";
          r2 = new RegExp("^http:", "i");
          r4 = Reflect.apply(r6, r7, [r2, r3]);
        }
      } else {
        r6 = r7.replace;
        r3 = "wss:";
        r2 = new RegExp("^https:", "i");
        r4 = Reflect.apply(r6, r7, [r2, r3]);
      }
      r2 = env;
      r6 = r2[0];
      r2 = r2[1];
      r3 = r2[2];
      r3 = Reflect.apply(r6, r0, [r3]);
      r3 = r3.API_BASE;
      r2 = r2[2];
      r2 = Reflect.apply(r6, r0, [r2]);
      r2 = r2.PATH;
      r2 = r2.voiceStream;
      r1 = H.globalValue("HermesInternal");
      r1 = r1.concat;
      r1 = Reflect.apply(r1, r5, [r4, r3, r2]);
      return r1;
    }, env);
  }

  // F13217 · voiceStreamUrls
  function make13217(env) {
    return H.capture(function voiceStreamUrls(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = env;
              r3 = void 0;
              r4 = void 0;
              r0 = [];
              r1 = arg1;
              r2 = H.begin(r1);
            case 17:
              handler = -1;
              r6 = r1;
              step = H.next(r2); if (step) { r7 = step.value; } else { r2 = r7 = void 0; };
              r6 = r2;
              if (r6 === r3) { block = 84; continue; }
              handler = 77;
              r6 = r5[4];
              r6 = Reflect.apply(r6, r3, [r7]);
              r4 = r6;
              if (!r6) { block = 75; continue; }
              r7 = r0.includes;
              r6 = r4;
              r6 = Reflect.apply(r7, r0, [r6]);
              if (r6) { block = 75; continue; }
              r7 = r0.push;
              r6 = r4;
              r6 = Reflect.apply(r7, r0, [r6]);
            case 75:
              handler = 77;
              block = 17; continue;
            case 77:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 84:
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

  // F13218 · streamStartFrame
  function make13218(env) {
    return H.capture(function streamStartFrame(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arguments[1];
            r0 = void 0;
            if (!(r5 === r0)) { block = 35; continue; }
            r1 = env;
            r2 = r1[0];
            r1 = r1[1];
            r1 = r1[3];
            r1 = Reflect.apply(r2, r0, [r1]);
            r5 = r1.VOICE_PCM_FORMAT;
          case 35:
            r6 = arguments[2];
            if (!(r6 === r0)) { block = 46; continue; }
            r6 = "";
          case 46:
            r8 = arg1;
            r1 = r8.hints;
            r7 = void 0;
            if (!r1) { block = 256; continue; }
            r1 = r8.hints;
            r1 = r1.context;
            if (r1) { block = 123; continue; }
            r1 = r8.hints;
            r1 = r1.hotwords;
            r7 = void 0;
            if (!r1) { block = 256; continue; }
            r1 = r8.hints;
            r1 = r1.hotwords;
            r1 = r1.length;
            r7 = void 0;
            if (!r1) { block = 256; continue; }
          case 123:
            r1 = r8.hints;
            r1 = r1.context;
            if (r1) { block = 142; continue; }
            r2 = {};
            block = 167; continue;
          case 142:
            r1 = {context: null};
            r3 = r8.hints;
            r3 = r3.context;
            r1.context = r3;
            r2 = r1;
          case 167:
            r1 = {};
            r11 = r1;
            r10 = r2;
            r2 = H.spread(r11, r10);
            r2 = r8.hints;
            r2 = r2.hotwords;
            if (!r2) { block = 214; continue; }
            r2 = r8.hints;
            r2 = r2.hotwords;
            r2 = r2.length;
            if (r2) { block = 218; continue; }
          case 214:
            r2 = {};
            block = 243; continue;
          case 218:
            r3 = {hotwords: null};
            r4 = r8.hints;
            r4 = r4.hotwords;
            r3.hotwords = r4;
            r2 = r3;
          case 243:
            r11 = r1;
            r10 = r2;
            r2 = H.spread(r11, r10);
            r7 = r1;
          case 256:
            r1 = globalThis;
            r3 = H.globalValue("JSON");
            r2 = r3.stringify;
            r1 = {t: "start", id: null, format: null, lang: null};
            r4 = r8.id;
            r1.id = r4;
            r4 = {rate: null, bits: null, channels: null};
            r9 = r5.rate;
            r4.rate = r9;
            r9 = r5.bits;
            r4.bits = r9;
            r5 = r5.channels;
            r4.channels = r5;
            r1.format = r4;
            r4 = r8.lang;
            if (r4) { block = 345; continue; }
            r4 = "auto";
          case 345:
            r1.lang = r4;
            r4 = r8.provider;
            if (r4) { block = 361; continue; }
            r4 = {};
            block = 379; continue;
          case 361:
            r5 = {provider: null};
            r8 = r8.provider;
            r5.provider = r8;
            r4 = r5;
          case 379:
            r11 = r1;
            r10 = r4;
            r4 = H.spread(r11, r10);
            if (r7) { block = 396; continue; }
            r4 = {};
            block = 409; continue;
          case 396:
            r5 = {hints: null};
            r5.hints = r7;
            r4 = r5;
          case 409:
            r11 = r1;
            r10 = r4;
            r4 = H.spread(r11, r10);
            if (r6) { block = 426; continue; }
            r4 = {};
            block = 439; continue;
          case 426:
            r5 = {enc: null};
            r5.enc = r6;
            r4 = r5;
          case 439:
            r11 = r1;
            r10 = r4;
            r4 = H.spread(r11, r10);
            r1 = Reflect.apply(r2, r3, [r1]);
            return r1;
        }
      }
    }, env);
  }

  // F13219 · streamStopFrame
  function make13219(env) {
    return H.capture(function streamStopFrame(arg1) {
      const global_JSON = H.globalValue("JSON");
      const get_stringify = global_JSON.stringify;
      const value = {t: "stop", id: null};
      value.id = arg1;
      return Reflect.apply(get_stringify, global_JSON, [value]);
    }, env);
  }

  // F13220 · streamCancelFrame
  function make13220(env) {
    return H.capture(function streamCancelFrame(arg1) {
      const global_JSON = H.globalValue("JSON");
      const get_stringify = global_JSON.stringify;
      const value = {t: "cancel", id: null};
      value.id = arg1;
      return Reflect.apply(get_stringify, global_JSON, [value]);
    }, env);
  }

  // F13221 · seqFrame
  function make13221(env) {
    return H.capture(function seqFrame(arg1, arg2) {
      const global_Uint8Array = H.globalValue("Uint8Array");
      const value = env[3];
      const get_byteLength = arg2.byteLength;
      const value2 = value + get_byteLength;
      const value3 = Reflect.construct(global_Uint8Array, [value2]);
      const value4 = H.isObject(value3) ? value3 : void 0;
      const global_DataView = H.globalValue("DataView");
      const get_buffer = value4.buffer;
      const value5 = Reflect.construct(global_DataView, [get_buffer]);
      const value6 = H.isObject(value5) ? value5 : void 0;
      const get_setUint32 = value6.setUint32;
      const value7 = arg1 >>> 0;
      Reflect.apply(get_setUint32, value6, [0, value7, false]);
      const get_set = value4.set;
      Reflect.apply(get_set, value4, [arg2, value]);
      return value4;
    }, env);
  }

  // F13222 · seqOfFrame
  function make13222(env) {
    return H.capture(function seqOfFrame(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = arg1;
      r3 = r2.byteLength;
      r4 = env;
      r1 = r4[3];
      if (!(r3 < r1)) {
        r3 = globalThis;
        r6 = H.globalValue("DataView");
        r9 = r2.buffer;
        r8 = r2.byteOffset;
        r7 = r2.byteLength;
        r3 = void 0;
        r10 = r3;
        r2 = Reflect.construct(r6, [r9, r8, r7]);
        r3 = H.isObject(r2) ? r2 : r3;
        r2 = r3.getUint32;
        r1 = false;
        r0 = 0;
        r2 = Reflect.apply(r2, r3, [r0, r1]);
        return r2;
      }
      r0 = -1;
      return r0;
    }, env);
  }

  // F13223 · parseServerFrame
  function make13223(env) {
    return H.capture(function parseServerFrame(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = void 0;
              handler = 438;
              r3 = arg1;
              r1 = globalThis;
              r2 = H.globalValue("JSON");
              r1 = r2.parse;
              r0 = Reflect.apply(r1, r2, [r3]);
              handler = -1;
              r1 = r0;
              if (!r1) { block = 434; continue; }
              if (!(typeof r1 === "object")) { block = 434; continue; }
              r0 = r1.id;
              r2 = "";
              r3 = r2;
              if (!(typeof r0 === "string")) { block = 65; continue; }
              r3 = r1.id;
            case 65:
              handler = -1;
              if (r3) { block = 72; continue; }
              r0 = null;
              return r0;
            case 72:
              handler = -1;
              r4 = r1.t;
              r0 = "ready";
              if (r4 === r0) { block = 380; continue; }
              r4 = r1.t;
              r0 = "partial";
              if (!(r4 === r0)) { block = 114; continue; }
              r0 = r1.text;
              if (typeof r0 === "string") { block = 355; continue; }
            case 114:
              handler = -1;
              r4 = r1.t;
              r0 = "final";
              if (!(r4 === r0)) { block = 140; continue; }
              r0 = r1.text;
              if (typeof r0 === "string") { block = 238; continue; }
            case 140:
              handler = -1;
              r4 = r1.t;
              r0 = "error";
              if (r4 === r0) { block = 157; continue; }
              r0 = null;
              return r0;
            case 157:
              handler = -1;
              r0 = {t: "error", id: null, code: null, message: null};
              r0.id = r3;
              r5 = r1.code;
              r6 = "voice-failed";
              r4 = r6;
              if (!(typeof r5 === "string")) { block = 207; continue; }
              r5 = r1.code;
              r4 = r6;
              if (!r5) { block = 207; continue; }
              r4 = r1.code;
            case 207:
              handler = -1;
              r0.code = r4;
              r5 = r1.message;
              r4 = r2;
              if (!(typeof r5 === "string")) { block = 232; continue; }
              r4 = r1.message;
            case 232:
              handler = -1;
              r0.message = r4;
              return r0;
            case 238:
              handler = -1;
              r0 = {t: "final", id: null, text: null};
              r0.id = r3;
              r4 = r1.text;
              r0.text = r4;
              r4 = r1.lang;
              if (typeof r4 === "string") { block = 279; continue; }
              r4 = {};
              block = 298; continue;
            case 279:
              handler = -1;
              r5 = {lang: null};
              r6 = r1.lang;
              r5.lang = r6;
              r4 = r5;
            case 298:
              handler = -1;
              r8 = r0;
              r7 = r4;
              r4 = H.spread(r8, r7);
              r4 = r1.provider;
              if (typeof r4 === "string") { block = 325; continue; }
              r4 = {};
              block = 343; continue;
            case 325:
              handler = -1;
              r5 = {provider: null};
              r6 = r1.provider;
              r5.provider = r6;
              r4 = r5;
            case 343:
              handler = -1;
              r8 = r0;
              r7 = r4;
              r4 = H.spread(r8, r7);
              return r0;
            case 355:
              handler = -1;
              r0 = {t: "partial", id: null, text: null};
              r0.id = r3;
              r4 = r1.text;
              r0.text = r4;
              return r0;
            case 380:
              handler = -1;
              r0 = {t: "ready", id: null, provider: null, streaming: null};
              r0.id = r3;
              r3 = r1.provider;
              if (!(typeof r3 === "string")) { block = 412; continue; }
              r2 = r1.provider;
            case 412:
              handler = -1;
              r0.provider = r2;
              r2 = r1.streaming;
              r1 = true;
              r1 = r2 === r1;
              r0.streaming = r1;
              return r0;
            case 434:
              handler = -1;
              r0 = null;
              return r0;
            case 438:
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

  // F13224 · reconnectDelayMs
  function make13224(env) {
    return H.capture(function reconnectDelayMs(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r6 = arguments[1];
      r2 = void 0;
      if (!(!(r6 === r2))) {
        r3 = env;
        r6 = r3[10];
      }
      r3 = r6.length;
      r1 = 0;
      if (!(r3 === r1)) {
        r11 = arg1;
        r4 = globalThis;
        r7 = H.globalValue("Math");
        r5 = r7.max;
        r9 = H.globalValue("Math");
        r8 = r9.min;
        r3 = r6.length;
        r0 = 1;
        r0 = r3 - r0;
        r10 = H.globalValue("Math");
        r3 = r10.trunc;
        r3 = Reflect.apply(r3, r10, [r11]);
        r3 = Reflect.apply(r8, r9, [r0, r3]);
        r3 = Reflect.apply(r5, r7, [r1, r3]);
        r5 = H.globalValue("Math");
        r4 = r5.min;
        r3 = r6[r3];
        r0 = 4000;
        r3 = Reflect.apply(r4, r5, [r0, r3]);
        return r3;
      }
      return r1;
    }, env);
  }

  // F13225 · nextStreamId
  function make13225(env) {
    return H.capture(function nextStreamId() {
      const value = env[11];
      const value2 = value + 1;
      const value3 = value2 % 1000000;
      env[11] = value3;
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value4 = Reflect.apply(get_now, global_Date, []);
      const get_toString = value4.toString;
      const value5 = Reflect.apply(get_toString, value4, [36]);
      const value6 = env[11];
      const get_toString2 = value6.toString;
      const value7 = Reflect.apply(get_toString2, value6, [36]);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "v", [value5, value7]);
    }, env);
  }

  // F13226 · VoiceStreamClient
  function make13226(env) {
    return H.capture(function VoiceStreamClient(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r7 = env;
      r4 = new.target;
      r4 = r4.prototype;
      r5 = arguments[2];
      r3 = void 0;
      if (!(!(r5 === r3))) {
        r8 = r7[0];
        r6 = r7[1];
        r6 = r6[3];
        r6 = Reflect.apply(r8, r3, [r6]);
        r5 = r6.VOICE_PCM_FORMAT;
      }
      r8 = arguments[3];
      if (!(!(r8 === r3))) {
        r2 = r7[11];
        r1 = 1000000;
        r0 = 1;
        r0 = r2 + r0;
        r0 = r0 % r1;
        r7[11] = r0;
        r6 = globalThis;
        r10 = H.globalValue("Date");
        r9 = r10.now;
        r10 = Reflect.apply(r9, r10, []);
        r9 = r10.toString;
        r0 = 36;
        r10 = Reflect.apply(r9, r10, [r0]);
        r2 = r7[11];
        r7 = r2.toString;
        r9 = Reflect.apply(r7, r2, [r0]);
        r6 = H.globalValue("HermesInternal");
        r7 = r6.concat;
        r6 = "v";
        r8 = Reflect.apply(r7, r6, [r10, r9]);
      }
      r7 = arguments[4];
      if (!(!(r7 === r3))) {
        r7 = {};
      }
      r4 = Object.setPrototypeOf({sealedSeen: false, seq: 0, opened: false, started: false, closed: false, activeId: "", finalResolver: null, finalRejecter: null, finalTimer: null}, r4);
      r9 = arg1;
      r6 = arg2;
      r4.socket = r9;
      r4.handlers = r6;
      r4.format = r5;
      r4.id = r8;
      r4.activeId = r8;
      r6 = r7.cipher;
      r5 = null;
      if (r6) {
        r6 = r7.cipher;
        r5 = Reflect.apply(r6, r7, [r8]);
      }
      r4.cipher = r5;
      return r4;
    }, env);
  }

  // F13227 · get isOpen
  function make13227(env) {
    return H.capture(function fn13227() {
      "use strict";
      var r0, r1, r2;
      r2 = this;
      r1 = r2.opened;
      if (r1) {
        r2 = r2.closed;
        r1 = !r2;
      }
      return r1;
    }, env);
  }

  // F13228 · handleText
  function make13228(env) {
    return H.capture(function handleText(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = this;
      r4 = r3.plainServerText;
      r2 = arg1;
      r4 = Reflect.apply(r4, r3, [r2]);
      r1 = null;
      if (!(r4 === r1)) {
        r2 = env;
        r2 = r2[9];
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, [r4]);
        if (r2) {
          r5 = r2.id;
          r4 = r3.activeId;
          if (!(!(r5 === r4))) {
            r5 = r2.t;
            r4 = "ready";
            if (!(r5 === r4)) {
              r5 = r2.t;
              r4 = "partial";
              if (!(r5 === r4)) {
                r5 = r2.t;
                r4 = "final";
                if (!(r5 === r4)) {
                  r5 = r2.t;
                  r4 = "error";
                  if (!(!(r5 === r4))) {
                    r7 = r3.handlers;
                    r6 = r7.onError;
                    if (!(r6 == r1)) {
                      r5 = r2.code;
                      r4 = r2.message;
                      r4 = Reflect.apply(r6, r7, [r5, r4]);
                    }
                    r5 = r3.settleFinalError;
                    r4 = globalThis;
                    r7 = H.globalValue("Error");
                    r4 = r2.message;
                    if (!(r4)) {
                      r4 = r2.code;
                    }
                    r6 = void 0;
                    r11 = r6;
                    r10 = r4;
                    r4 = Reflect.construct(r7, [r10]);
                    r4 = H.isObject(r4) ? r4 : r6;
                    r4 = Reflect.apply(r5, r3, [r4]);
                  }
                  return r0;
                }
                r7 = r3.handlers;
                r6 = r7.onFinal;
                if (!(r6 == r1)) {
                  r5 = r2.text;
                  r4 = r2.lang;
                  r4 = Reflect.apply(r6, r7, [r5, r4]);
                }
                r5 = r3.settleFinal;
                r4 = {text: null};
                r6 = r2.text;
                r4.text = r6;
                r6 = r2.lang;
                if (!(r6)) {
                  r6 = {};
                } else {
                  r7 = {lang: null};
                  r8 = r2.lang;
                  r7.lang = r8;
                  r6 = r7;
                }
                r10 = r4;
                r9 = r6;
                r6 = H.spread(r10, r9);
                r4 = Reflect.apply(r5, r3, [r4]);
                return r0;
              }
              r6 = r3.handlers;
              r5 = r6.onPartial;
              if (!(r5 == r1)) {
                r4 = r2.text;
                r4 = Reflect.apply(r5, r6, [r4]);
              }
              return r0;
            }
            r5 = r3.handlers;
            r4 = r5.onReady;
            if (!(r4 == r1)) {
              r3 = r2.provider;
              r2 = r2.streaming;
              r2 = Reflect.apply(r4, r5, [r3, r2]);
            }
            return r0;
          }
        }
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F13229 · handleDisconnected
  function make13229(env) {
    return H.capture(function handleDisconnected() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = this;
      r2 = r1.closed;
      if (!(r2)) {
        r0 = false;
        r1.opened = r0;
        r2 = r1.handlers;
        r1 = r2.onDisconnected;
        r0 = null;
        if (!(r1 == r0)) {
          r1 = Reflect.apply(r1, r2, []);
        }
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F13230 · connect
  function make13230(env) {
    return H.capture(function connect(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r0 = void 0;
      r1 = void 0;
      r3 = this;
      r2 = H.scope(null);
      r2[0] = r3;
      r4 = env;
      r4 = r4[2];
      r4 = r4.default;
      r2 = make24268(r2);
      r2 = Reflect.apply(r4, r0, [r2]);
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

  // F13231 · start
  function make13231(env) {
    return H.capture(function start() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r0 = void 0;
      r1 = void 0;
      r3 = this;
      r2 = H.scope(env);
      r2[0] = r3;
      r4 = env;
      r4 = r4[2];
      r4 = r4.default;
      r2 = make24269(r2);
      r2 = Reflect.apply(r4, r0, [r2]);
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

  // F13232 · sendPcm
  function make13232(env) {
    return H.capture(function sendPcm(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = this;
      const value = env[2];
      const get_default = value.default;
      const value2 = make24270(scope);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F13233 · finish
  function make13233(env) {
    return H.capture(function finish() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r0 = void 0;
      r1 = void 0;
      r3 = this;
      r2 = H.scope(env);
      r2[0] = r3;
      r4 = env;
      r4 = r4[2];
      r4 = r4.default;
      r2 = make24271(r2);
      r2 = Reflect.apply(r4, r0, [r2]);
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

  // F13234 · cancel
  function make13234(env) {
    return H.capture(function cancel() {
      "use strict";
      const scope = H.scope(env);
      scope[0] = this;
      const value = env[2];
      const get_default = value.default;
      const value2 = make24272(scope);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F13235 · close
  function make13235(env) {
    return H.capture(function close() {
      "use strict";
      const scope = H.scope(null);
      scope[0] = this;
      const value = env[2];
      const get_default = value.default;
      const value2 = make24273(scope);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F13236 · plainServerText
  function make13236(env) {
    return H.capture(function plainServerText(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = this;
      r5 = arg1;
      r3 = r4.cipher;
      if (!(r3)) {
        return r5;
      }
      r6 = r4.cipher;
      r3 = r6.openServer;
      r3 = Reflect.apply(r3, r6, [r5]);
      r1 = null;
      if (!(!(r3 === r1))) {
        r6 = r4.sealedSeen;
        if (!(r6)) {
          r6 = env;
          r6 = r6[9];
          r0 = void 0;
          r6 = Reflect.apply(r6, r0, [r5]);
          r2 = r6 == r1;
          r7 = void 0;
          if (!(r2)) {
            r7 = r6.t;
          }
          r6 = "error";
          if (!(!(r7 === r6))) {
            return r5;
          }
        }
        return r1;
      }
      r1 = true;
      r4.sealedSeen = r1;
      return r3;
    }, env);
  }

  // F13237 · controlText
  function make13237(env) {
    return H.capture(function controlText(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = this;
      r3 = arg1;
      r2 = r1.cipher;
      r0 = r3;
      if (r2) {
        r2 = r1.cipher;
        r1 = r2.sealControl;
        r0 = Reflect.apply(r1, r2, [r3]);
      }
      return r0;
    }, env);
  }

  // F13238 · settleFinal
  function make13238(env) {
    return H.capture(function settleFinal(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = this;
      r2 = r3.finalResolver;
      r1 = r3.clearFinal;
      r1 = Reflect.apply(r1, r3, []);
      r0 = null;
      if (!(r2 == r0)) {
        r1 = arg1;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F13239 · settleFinalError
  function make13239(env) {
    return H.capture(function settleFinalError(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = this;
      r2 = r3.finalRejecter;
      r1 = r3.clearFinal;
      r1 = Reflect.apply(r1, r3, []);
      r0 = null;
      if (!(r2 == r0)) {
        r1 = arg1;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F13240 · clearFinal
  function make13240(env) {
    return H.capture(function clearFinal() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = this;
      r3 = r2.finalTimer;
      r1 = null;
      if (!(r3 === r1)) {
        r3 = globalThis;
        r4 = H.globalValue("clearTimeout");
        r3 = r2.finalTimer;
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r2.finalTimer = r1;
      }
      r2.finalResolver = r1;
      r2.finalRejecter = r1;
      r1 = void 0;
      return r1;
    }, env);
  }

  // F24268
  function make24268(env) {
    return H.capture(function fn24268(arg1, arg2) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = arguments[2];
      scope[2] = value;
      scope[9] = 0;
      scope[10] = 0;
      scope[8] = 0;
      const value2 = H.generator(make32644(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F24269
  function make24269(env) {
    return H.capture(function fn24269() {
      "use strict";
      const scope = H.scope(env);
      const value = arguments[0];
      scope[0] = value;
      scope[3] = 0;
      scope[4] = 0;
      const value2 = H.generator(make32645(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F24270
  function make24270(env) {
    return H.capture(function fn24270() {
      "use strict";
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      scope[2] = 0;
      return H.generator(make32646(scope));
    }, env);
  }

  // F24271
  function make24271(env) {
    return H.capture(function fn24271() {
      "use strict";
      const scope = H.scope(env);
      const value = arguments[0];
      scope[0] = value;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      const value2 = H.generator(make32647(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F24272
  function make24272(env) {
    return H.capture(function fn24272() {
      "use strict";
      const scope = H.scope(env);
      scope[1] = 0;
      scope[3] = 0;
      scope[2] = 0;
      return H.generator(make32648(scope));
    }, env);
  }

  // F24273
  function make24273(env) {
    return H.capture(function fn24273() {
      "use strict";
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      scope[2] = 0;
      return H.generator(make32649(scope));
    }, env);
  }

  // F32644 · ?anon_0_
  function make32644(env) {
    return H.capture(function fn32644(arg1, arg2) {
      "use strict";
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
              r0 = r1[10];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 687; continue; }
              r0 = arg2;
              r3 = arg1;
              r17 = r2;
              r7 = 3;
              r5 = 1;
              r16 = 0;
              r15 = void 0;
              r14 = 6000;
              r13 = env.p;
              r12 = "voice stream closed";
              r11 = 4;
              r10 = "voice stream: no address";
              r9 = globalThis;
              r8 = true;
              if (r17 === r7) { block = 653; continue; }
            case 74:
              handler = 605;
              r2 = r4;
              r1[10] = r4;
              r17 = r1[9];
              if (r16 === r17) { block = 489; continue; }
              if (r5 === r17) { block = 239; continue; }
              if (r4 === r17) { block = 219; continue; }
              if (r7 === r17) { block = 198; continue; }
              if (r3 === r5) { block = 189; continue; }
              if (r3 === r4) { block = 159; continue; }
              r17 = r1[6];
              r17 = r17[0];
              r17.opened = r8;
              r1[8] = r16;
              r17 = r1[3];
              H.close(r17, false);
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 159:
              handler = 605;
              r1[8] = r16;
              r17 = r1[3];
              H.close(r17, false);
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 189:
              handler = 605;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 198:
              handler = 605;
              r18 = r1[5];
              r17 = r1[7];
              r6 = r17;
              r18[3] = r17;
              r1[8] = r16;
              block = 327; continue;
            case 219:
              handler = 605;
              r17 = r1[7];
              r6 = r17;
              r1[8] = r16;
              r18 = r1[3];
              H.close(r18, true);
              throw r17;
            case 239:
              handler = 605;
              if (r3 === r5) { block = 480; continue; }
              if (r3 === r4) { block = 461; continue; }
              r17 = r1[6];
              r17 = r17[0];
              r17 = r17.closed;
              if (r17) { block = 435; continue; }
              r17 = r1[5];
              r18 = H.globalValue("Error");
              r19 = void 0;
              r25 = r19;
              r24 = r10;
              r18 = Reflect.construct(r18, [r24]);
              r18 = H.isObject(r18) ? r18 : r19;
              r17[3] = r18;
              r17 = r17[0];
              r1[4] = r17;
              r18 = r17;
              r17 = H.begin(r18);
              r1[4] = r18;
              r1[3] = r17;
            case 327:
              handler = 605;
              r18 = r1[4];
              r17 = r1[3];
              step = H.next(r17); if (step) { r18 = step.value; } else { r17 = r18 = void 0; };
              r1[3] = r17;
              if (r17 === r15) { block = 425; continue; }
              r17 = r1[5];
              r17[4] = r18;
              r18 = r1[6];
              r1[8] = r4;
              r18 = r18[0];
              r21 = r18.socket;
              r20 = r21.connect;
              r19 = r17[4];
              r18 = r17[1];
              r17 = r17[2];
              r18 = Reflect.apply(r20, r21, [r19, r18, r17]);
              r1[9] = r11;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 425:
              handler = 605;
              r17 = r1[5];
              r17 = r17[3];
              throw r17;
            case 435:
              handler = 605;
              r17 = H.globalValue("Error");
              r18 = void 0;
              r25 = r18;
              r24 = r12;
              r17 = Reflect.construct(r17, [r24]);
              r17 = H.isObject(r17) ? r17 : r18;
              throw r17;
            case 461:
              handler = 605;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 480:
              handler = 605;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 489:
              handler = 605;
              if (r3 === r5) { block = 596; continue; }
              if (r3 === r4) { block = 577; continue; }
              r1[6] = r13;
              r17 = H.scope(null);
              r1[5] = r17;
              r17[2] = r15;
              r18 = r1[0];
              r17[0] = r18;
              r18 = r1[1];
              r17[1] = r18;
              r18 = r1[2];
              if (!(r18 === r15)) { block = 542; continue; }
              r18 = r14;
            case 542:
              handler = 605;
              r17[2] = r18;
              r17[3] = r15;
              r17[4] = r15;
              r1[9] = r5;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r17 = {value: void 0, done: false};
              return r17;
            case 577:
              handler = 605;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 596:
              handler = 605;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 605:
              handler = -1;
              r17 = caught;
              r6 = r17;
              r1[7] = r17;
              r17 = r1[8];
              if (r16 === r17) { block = 644; continue; }
              if (r5 === r17) { block = 635; continue; }
              r1[9] = r7;
              block = 74; continue;
            case 635:
              handler = -1;
              r1[9] = r4;
              block = 74; continue;
            case 644:
              handler = -1;
              r2 = r7;
              r1[10] = r7;
              throw r6;
            case 653:
              handler = -1;
              if (r3 === r5) { block = 685; continue; }
              if (r3 === r4) { block = 673; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 673:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 685:
              handler = -1;
              throw r0;
            case 687:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[10] = r0;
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

  // F32645 · ?anon_0_
  function make32645(env) {
    return H.capture(function fn32645() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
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
              if (r0 === r4) { block = 538; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 501; continue; }
              handler = 490;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 391; continue; }
              r5 = 1;
              if (r5 === r7) { block = 137; continue; }
              if (r3 === r5) { block = 128; continue; }
              if (r3 === r4) { block = 109; continue; }
              r7 = r1[2];
              r8 = r7[0];
              r7 = true;
              r8.started = r7;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 109:
              handler = 490;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 128:
              handler = 490;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 137:
              handler = 490;
              if (r3 === r5) { block = 382; continue; }
              if (r3 === r4) { block = 363; continue; }
              r7 = r1[2];
              r7 = r7[0];
              r7 = r7.isOpen;
              if (r7) { block = 199; continue; }
              r7 = globalThis;
              r9 = H.globalValue("Error");
              r8 = void 0;
              r18 = "voice stream not open";
              r19 = r8;
              r7 = Reflect.construct(r9, [r18]);
              r7 = H.isObject(r7) ? r7 : r8;
              throw r7;
            case 199:
              handler = 490;
              r10 = r1[1];
              r7 = r1[2];
              r8 = r7[0];
              r9 = r8.socket;
              r8 = r9.sendText;
              r11 = r7.p;
              r13 = r11[5];
              r12 = {id: null};
              r11 = r7[0];
              r11 = r11.activeId;
              r12.id = r11;
              r17 = r10[0];
              r18 = r12;
              r10 = H.spread(r18, r17);
              r10 = r7[0];
              r11 = r10.format;
              r7 = r7[0];
              r7 = r7.cipher;
              r10 = "";
              if (!r7) { block = 322; continue; }
              r7 = r1[2];
              r7 = r7.p;
              r15 = r7[0];
              r7 = r7[1];
              r14 = r7[4];
              r7 = void 0;
              r7 = Reflect.apply(r15, r7, [r14]);
              r10 = r7.VOICE_ENC_VERSION;
            case 322:
              handler = 490;
              r7 = void 0;
              r7 = Reflect.apply(r13, r7, [r12, r11, r10]);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 363:
              handler = 490;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 382:
              handler = 490;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 391:
              handler = 490;
              r5 = 1;
              if (r3 === r5) { block = 481; continue; }
              if (r3 === r4) { block = 462; continue; }
              r7 = env.p;
              r1[2] = r7;
              r8 = H.scope(null);
              r1[1] = r8;
              r9 = void 0;
              r8[0] = r9;
              r7 = r1[0];
              if (!(r7 === r9)) { block = 435; continue; }
              r7 = {};
            case 435:
              handler = 490;
              r8[0] = r7;
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 462:
              handler = 490;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 481:
              handler = 490;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 490:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 501:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 536; continue; }
              if (r3 === r4) { block = 524; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 524:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 536:
              handler = -1;
              throw r0;
            case 538:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F32646 · ?anon_0_
  function make32646(env) {
    return H.capture(function fn32646() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[0];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 413; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = void 0;
              r8 = env.p;
              if (r6 === r7) { block = 379; continue; }
            case 49:
              handler = 351;
              r2 = r4;
              r1[0] = r4;
              r6 = r1[1];
              if (r10 === r6) { block = 150; continue; }
              if (r5 === r6) { block = 127; continue; }
              if (r3 === r5) { block = 118; continue; }
              if (r3 === r4) { block = 95; continue; }
              r1[2] = r10;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: true, done: true};
              return r6;
            case 95:
              handler = 351;
              r1[2] = r10;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 118:
              handler = 351;
              r2 = r7;
              r1[0] = r7;
              throw r0;
            case 127:
              handler = 351;
              r1[2] = r10;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: false, done: true};
              return r6;
            case 150:
              handler = 351;
              if (r3 === r5) { block = 342; continue; }
              if (r3 === r4) { block = 323; continue; }
              r13 = r8[1];
              r6 = r13.isOpen;
              if (!r6) { block = 186; continue; }
              r6 = r13.started;
              if (r6) { block = 205; continue; }
            case 186:
              handler = 351;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: false, done: true};
              return r6;
            case 205:
              handler = 351;
              r6 = r13.seq;
              r6 = r6 + r5;
              r13.seq = r6;
              r1[2] = r5;
              r12 = r13.socket;
              r11 = r12.sendBinary;
              r6 = r13.cipher;
              if (r6) { block = 270; continue; }
              r6 = r8.p;
              r15 = r6[8];
              r14 = r13.seq;
              r6 = r8[0];
              r6 = Reflect.apply(r15, r9, [r14, r6]);
              block = 291; continue;
            case 270:
              handler = 351;
              r15 = r13.cipher;
              r14 = r15.sealAudio;
              r13 = r8[0];
              r6 = Reflect.apply(r14, r15, [r13]);
            case 291:
              handler = 351;
              r11 = Reflect.apply(r11, r12, [r6]);
              r1[1] = r4;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 323:
              handler = 351;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 342:
              handler = 351;
              r2 = r7;
              r1[0] = r7;
              throw r0;
            case 351:
              handler = -1;
              r6 = caught;
              r11 = r1[2];
              if (r10 === r11) { block = 370; continue; }
              r1[1] = r5;
              block = 49; continue;
            case 370:
              handler = -1;
              r2 = r7;
              r1[0] = r7;
              throw r6;
            case 379:
              handler = -1;
              if (r3 === r5) { block = 411; continue; }
              if (r3 === r4) { block = 399; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 399:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 411:
              handler = -1;
              throw r0;
            case 413:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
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

  // F32647 · ?anon_0_
  function make32647(env) {
    return H.capture(function fn32647() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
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
              if (r0 === r4) { block = 756; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r16 = r2;
              r7 = 3;
              r5 = 1;
              r15 = 0;
              r14 = void 0;
              r13 = 10000;
              r12 = env.p;
              r11 = 4;
              r10 = "voice stream not open";
              r9 = globalThis;
              r8 = 5;
              if (r16 === r7) { block = 722; continue; }
            case 69:
              handler = 674;
              r2 = r4;
              r1[6] = r4;
              r16 = r1[5];
              if (r15 === r16) { block = 577; continue; }
              if (r5 === r16) { block = 364; continue; }
              if (r4 === r16) { block = 321; continue; }
              if (r7 === r16) { block = 290; continue; }
              if (r11 === r16) { block = 211; continue; }
              if (r3 === r5) { block = 202; continue; }
              if (r3 === r4) { block = 161; continue; }
              r1[4] = r15;
              r16 = r1[2];
              r17 = r16[0];
              r16 = r17.clearFinal;
              r16 = Reflect.apply(r16, r17, []);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 161:
              handler = 674;
              r1[4] = r15;
              r16 = r1[2];
              r17 = r16[0];
              r16 = r17.clearFinal;
              r16 = Reflect.apply(r16, r17, []);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 202:
              handler = 674;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 211:
              handler = 674;
              if (r3 === r5) { block = 281; continue; }
              if (r3 === r4) { block = 258; continue; }
              r16 = r1[1];
              r1[4] = r4;
              r17 = r16[1];
              r1[5] = r8;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 258:
              handler = 674;
              r1[4] = r15;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 281:
              handler = 674;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 290:
              handler = 674;
              r17 = r1[2];
              r16 = r1[3];
              r6 = r16;
              r1[4] = r15;
              r18 = r17[0];
              r17 = r18.clearFinal;
              r17 = Reflect.apply(r17, r18, []);
              throw r16;
            case 321:
              handler = 674;
              r16 = r1[1];
              r17 = r1[2];
              r18 = r1[3];
              r6 = r18;
              r1[4] = r15;
              r16[2] = r18;
              r18 = r17[0];
              r17 = r18.clearFinal;
              r17 = Reflect.apply(r17, r18, []);
              r16 = r16[2];
              throw r16;
            case 364:
              handler = 674;
              if (r3 === r5) { block = 568; continue; }
              if (r3 === r4) { block = 549; continue; }
              r16 = r1[2];
              r16 = r16[0];
              r16 = r16.isOpen;
              if (r16) { block = 421; continue; }
              r16 = H.globalValue("Error");
              r17 = void 0;
              r23 = r17;
              r22 = r10;
              r16 = Reflect.construct(r16, [r22]);
              r16 = H.isObject(r16) ? r16 : r17;
              throw r16;
            case 421:
              handler = 674;
              r17 = r1[1];
              r19 = H.globalValue("Promise");
              r18 = void 0;
              r22 = make36972(r17);
              r23 = r18;
              r16 = Reflect.construct(r19, [r22]);
              r16 = H.isObject(r16) ? r16 : r18;
              r17[1] = r16;
              r16 = r1[2];
              r1[4] = r5;
              r17 = r16[0];
              r18 = r17.socket;
              r17 = r18.sendText;
              r20 = r16[0];
              r19 = r20.controlText;
              r21 = r16.p;
              r21 = r21[6];
              r16 = r16[0];
              r16 = r16.activeId;
              r16 = Reflect.apply(r21, r14, [r16]);
              r16 = Reflect.apply(r19, r20, [r16]);
              r17 = Reflect.apply(r17, r18, [r16]);
              r1[5] = r11;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 549:
              handler = 674;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 568:
              handler = 674;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 577:
              handler = 674;
              if (r3 === r5) { block = 665; continue; }
              if (r3 === r4) { block = 646; continue; }
              r1[2] = r12;
              r16 = H.scope(r12);
              r1[1] = r16;
              r16[0] = r14;
              r17 = r1[0];
              if (!(r17 === r14)) { block = 615; continue; }
              r17 = r13;
            case 615:
              handler = 674;
              r16[0] = r17;
              r16[1] = r14;
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r16 = {value: void 0, done: false};
              return r16;
            case 646:
              handler = 674;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 665:
              handler = 674;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 674:
              handler = -1;
              r16 = caught;
              r6 = r16;
              r1[3] = r16;
              r16 = r1[4];
              if (r15 === r16) { block = 713; continue; }
              if (r5 === r16) { block = 704; continue; }
              r1[5] = r7;
              block = 69; continue;
            case 704:
              handler = -1;
              r1[5] = r4;
              block = 69; continue;
            case 713:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 722:
              handler = -1;
              if (r3 === r5) { block = 754; continue; }
              if (r3 === r4) { block = 742; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 742:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 754:
              handler = -1;
              throw r0;
            case 756:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r22 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r22);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32648 · ?anon_0_
  function make32648(env) {
    return H.capture(function fn32648() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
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
              if (r0 === r4) { block = 473; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = void 0;
              r8 = env.p;
              if (r6 === r7) { block = 439; continue; }
            case 49:
              handler = 411;
              r2 = r4;
              r1[3] = r4;
              r6 = r1[1];
              if (r10 === r6) { block = 182; continue; }
              if (r5 === r6) { block = 176; continue; }
              if (r4 === r6) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 89; continue; }
              r1[2] = r10;
              block = 229; continue;
            case 89:
              handler = 411;
              r1[2] = r10;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 112:
              handler = 411;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 121:
              handler = 411;
              if (r3 === r5) { block = 167; continue; }
              if (r3 === r4) { block = 148; continue; }
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 148:
              handler = 411;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 167:
              handler = 411;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 176:
              handler = 411;
              r1[2] = r10;
              block = 229; continue;
            case 182:
              handler = 411;
              if (r3 === r5) { block = 402; continue; }
              if (r3 === r4) { block = 383; continue; }
              r1[0] = r8;
              r6 = r8[0];
              r6 = r6.closed;
              if (r6) { block = 364; continue; }
              r6 = r8[0];
              r6 = r6.isOpen;
              if (r6) { block = 274; continue; }
            case 229:
              handler = 411;
              r6 = r1[0];
              r11 = r6[0];
              r6 = r11.close;
              r11 = Reflect.apply(r6, r11, []);
              r1[1] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 274:
              handler = 411;
              r1[2] = r5;
              r6 = r8[0];
              r12 = r6.socket;
              r11 = r12.sendText;
              r14 = r8[0];
              r13 = r14.controlText;
              r6 = r8.p;
              r15 = r6[7];
              r6 = r8[0];
              r6 = r6.activeId;
              r6 = Reflect.apply(r15, r9, [r6]);
              r6 = Reflect.apply(r13, r14, [r6]);
              r11 = Reflect.apply(r11, r12, [r6]);
              r1[1] = r7;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 364:
              handler = 411;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 383:
              handler = 411;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 402:
              handler = 411;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 411:
              handler = -1;
              r6 = caught;
              r11 = r1[2];
              if (r10 === r11) { block = 430; continue; }
              r1[1] = r5;
              block = 49; continue;
            case 430:
              handler = -1;
              r2 = r7;
              r1[3] = r7;
              throw r6;
            case 439:
              handler = -1;
              if (r3 === r5) { block = 471; continue; }
              if (r3 === r4) { block = 459; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 459:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 471:
              handler = -1;
              throw r0;
            case 473:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r16 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r16);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32649 · ?anon_0_
  function make32649(env) {
    return H.capture(function fn32649() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[0];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 383; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = true;
              r11 = false;
              r10 = globalThis;
              r9 = "voice stream closed";
              r8 = env.p;
              if (r6 === r7) { block = 349; continue; }
            case 59:
              handler = 321;
              r2 = r4;
              r1[0] = r4;
              r6 = r1[1];
              if (r13 === r6) { block = 147; continue; }
              if (r5 === r6) { block = 124; continue; }
              if (r3 === r5) { block = 115; continue; }
              if (r3 === r4) { block = 92; continue; }
              r1[2] = r13;
              block = 128; continue;
            case 92:
              handler = 321;
              r1[2] = r13;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 115:
              handler = 321;
              r2 = r7;
              r1[0] = r7;
              throw r0;
            case 124:
              handler = 321;
              r1[2] = r13;
            case 128:
              handler = 321;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 147:
              handler = 321;
              if (r3 === r5) { block = 312; continue; }
              if (r3 === r4) { block = 293; continue; }
              r6 = r8[0];
              r14 = r6.closed;
              if (r14) { block = 274; continue; }
              r6.closed = r12;
              r6.opened = r11;
              r6.started = r11;
              r15 = r6.settleFinalError;
              r14 = H.globalValue("Error");
              r16 = void 0;
              r18 = r16;
              r17 = r9;
              r14 = Reflect.construct(r14, [r17]);
              r14 = H.isObject(r14) ? r14 : r16;
              r14 = Reflect.apply(r15, r6, [r14]);
              r1[2] = r5;
              r14 = r6.socket;
              r6 = r14.close;
              r14 = Reflect.apply(r6, r14, []);
              r1[1] = r4;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r14;
              return r6;
            case 274:
              handler = 321;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 293:
              handler = 321;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 312:
              handler = 321;
              r2 = r7;
              r1[0] = r7;
              throw r0;
            case 321:
              handler = -1;
              r6 = caught;
              r14 = r1[2];
              if (r13 === r14) { block = 340; continue; }
              r1[1] = r5;
              block = 59; continue;
            case 340:
              handler = -1;
              r2 = r7;
              r1[0] = r7;
              throw r6;
            case 349:
              handler = -1;
              if (r3 === r5) { block = 381; continue; }
              if (r3 === r4) { block = 369; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 369:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 381:
              handler = -1;
              throw r0;
            case 383:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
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

  // F36972
  function make36972(env) {
    return H.capture(function fn36972(arg1, arg2) {
      "use strict";
      const get_p = env.p;
      const scope = H.scope(get_p);
      scope[0] = arg2;
      const value = get_p[0];
      value.finalResolver = arg1;
      value.finalRejecter = arg2;
      const global_setTimeout = H.globalValue("setTimeout");
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const value2 = env[0];
      const value3 = Reflect.apply(get_max, global_Math, [1, value2]);
      const value4 = make38415(scope);
      const value5 = global_setTimeout(value4, value3);
      value.finalTimer = value5;
      return void 0;
    }, env);
  }

  // F38415
  function make38415(env) {
    return H.capture(function fn38415() {
      "use strict";
      const get_p = env.p;
      const value = get_p[0];
      value.finalTimer = null;
      const value2 = env[0];
      const global_Error = H.globalValue("Error");
      const value3 = Reflect.construct(global_Error, ["voice stream final timeout"]);
      const value4 = H.isObject(value3) ? value3 : void 0;
      value2(value4);
      return void 0;
    }, env);
  }

  return make1881(void 0);
};
