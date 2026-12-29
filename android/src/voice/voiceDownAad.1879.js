// Metro 1879 · voiceDownAad
module.exports = function(H) {
  // F1880
  function make1880(env) {
    return H.capture(function module1879(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_voiceDownAad = make13210(void 0);
      scope[4] = fn_voiceDownAad;
      const fn_openedEnvelopeFrame = make13214(scope);
      scope[5] = fn_openedEnvelopeFrame;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.VOICE_ENC_AUDIO_OVERHEAD = void 0;
      exports.VOICE_ENC_SEALED_EXTRA_BYTES = void 0;
      exports.VOICE_ENC_SEQ_BYTES = void 0;
      exports.VOICE_ENC_VERSION = void 0;
      exports.createVoiceCipher = make13215(scope);
      exports.openedAudioFrame = make13212(scope);
      exports.openedEnvelopeFrame = fn_openedEnvelopeFrame;
      exports.sealedAudioFrame = make13211(scope);
      exports.sealedEnvelopeFrame = make13213(scope);
      exports.voiceAudioAad = make13208(void 0);
      exports.voiceControlAad = make13209(void 0);
      exports.voiceDownAad = fn_voiceDownAad;
      exports.VOICE_ENC_VERSION = "v2";
      exports.VOICE_ENC_SEQ_BYTES = 4;
      scope[2] = 4;
      exports.VOICE_ENC_SEALED_EXTRA_BYTES = 28;
      exports.VOICE_ENC_AUDIO_OVERHEAD = 32;
      scope[3] = 32;
      return void 0;
    }, env);
  }

  // F13208 · voiceAudioAad
  function make13208(env) {
    return H.capture(function voiceAudioAad(arg1, arg2) {
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "v2|up|voice|", [arg1, "|", arg2]);
    }, env);
  }

  // F13209 · voiceControlAad
  function make13209(env) {
    return H.capture(function voiceControlAad(arg1, arg2) {
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "v2|up|voice|ctl|", [arg1, "|", arg2]);
    }, env);
  }

  // F13210 · voiceDownAad
  function make13210(env) {
    return H.capture(function voiceDownAad(arg1, arg2) {
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "v2|down|voice|", [arg1, "|", arg2]);
    }, env);
  }

  // F13211 · sealedAudioFrame
  function make13211(env) {
    return H.capture(function sealedAudioFrame(arg1, arg2, arg3, arg4, arg5) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_seal = value4.seal;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value5 = Reflect.apply(get_concat, "v2|up|voice|", [arg3, "|", arg4]);
      const value6 = get_seal(arg1, arg2, arg5, value5);
      const global_Uint8Array = H.globalValue("Uint8Array");
      const value7 = env[2];
      const get_length = value6.length;
      const value8 = value7 + get_length;
      const value9 = Reflect.construct(global_Uint8Array, [value8]);
      const value10 = H.isObject(value9) ? value9 : void 0;
      const global_DataView = H.globalValue("DataView");
      const get_buffer = value10.buffer;
      const value11 = Reflect.construct(global_DataView, [get_buffer]);
      const value12 = H.isObject(value11) ? value11 : void 0;
      const get_setUint32 = value12.setUint32;
      const value13 = arg4 >>> 0;
      Reflect.apply(get_setUint32, value12, [0, value13, false]);
      const get_set = value10.set;
      Reflect.apply(get_set, value10, [value6, value7]);
      return value10;
    }, env);
  }

  // F13212 · openedAudioFrame
  function make13212(env) {
    return H.capture(function openedAudioFrame(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r9 = env;
      r8 = arg3;
      r3 = r8.byteLength;
      r1 = r9[3];
      if (!(r3 <= r1)) {
        r7 = arg1;
        r11 = arg2;
        r4 = globalThis;
        r12 = H.globalValue("DataView");
        r15 = r8.buffer;
        r14 = r8.byteOffset;
        r13 = r8.byteLength;
        r5 = void 0;
        r16 = r5;
        r3 = Reflect.construct(r12, [r15, r14, r13]);
        r5 = H.isObject(r3) ? r3 : r5;
        r3 = r5.getUint32;
        r1 = false;
        r0 = 0;
        r10 = Reflect.apply(r3, r5, [r0, r1]);
        r3 = {seq: null, pcm: null};
        r3.seq = r10;
        r6 = r9[0];
        r5 = r9[1];
        r5 = r5[0];
        r1 = void 0;
        r5 = Reflect.apply(r6, r1, [r5]);
        r6 = r5.open;
        r5 = r8.subarray;
        r2 = r9[2];
        r5 = Reflect.apply(r5, r8, [r2]);
        r4 = H.globalValue("HermesInternal");
        r9 = r4.concat;
        r8 = "|";
        r4 = "v2|up|voice|";
        r4 = Reflect.apply(r9, r4, [r11, r8, r10]);
        r4 = Reflect.apply(r6, r1, [r7, r5, r4]);
        r3.pcm = r4;
        return r3;
      }
      r3 = globalThis;
      r5 = H.globalValue("Error");
      r4 = void 0;
      r15 = "sealed audio frame too short";
      r16 = r4;
      r3 = Reflect.construct(r5, [r15]);
      r3 = H.isObject(r3) ? r3 : r4;
      throw r3;
    }, env);
  }

  // F13213 · sealedEnvelopeFrame
  function make13213(env) {
    return H.capture(function sealedEnvelopeFrame(arg1, arg2, arg3, arg4, arg5, arg6) {
      const global_JSON = H.globalValue("JSON");
      const get_stringify = global_JSON.stringify;
      const value = {t: "enc", id: null, seq: null, c: null};
      value.id = arg3;
      value.seq = arg4;
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[0];
      const value5 = value2(value4);
      const get_bytesToBase64Url = value5.bytesToBase64Url;
      const value6 = value3[0];
      const value7 = value2(value6);
      const get_seal = value7.seal;
      const value8 = value3[0];
      const value9 = value2(value8);
      const get_utf8Bytes = value9.utf8Bytes;
      const value10 = get_utf8Bytes(arg5);
      const value11 = get_seal(arg1, arg2, value10, arg6);
      const value12 = get_bytesToBase64Url(value11);
      value.c = value12;
      return Reflect.apply(get_stringify, global_JSON, [value]);
    }, env);
  }

  // F13214 · openedEnvelopeFrame
  function make13214(env) {
    return H.capture(function openedEnvelopeFrame(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = void 0;
              r1 = void 0;
              handler = 348;
              r5 = arg2;
              r0 = globalThis;
              r3 = H.globalValue("JSON");
              r2 = r3.parse;
              r1 = Reflect.apply(r2, r3, [r5]);
              handler = -1;
              if (!r1) { block = 319; continue; }
              if (!(typeof r1 === "object")) { block = 319; continue; }
              r3 = r1.t;
              r2 = "enc";
              if (!(r3 === r2)) { block = 319; continue; }
              r2 = r1.id;
              r10 = "";
              r9 = r10;
              if (!(typeof r2 === "string")) { block = 80; continue; }
              r9 = r1.id;
            case 80:
              handler = -1;
              r2 = r1.seq;
              r3 = -1;
              r8 = r3;
              if (!(typeof r2 === "number")) { block = 151; continue; }
              r6 = H.globalValue("Number");
              r5 = r6.isFinite;
              r2 = r1.seq;
              r2 = Reflect.apply(r5, r6, [r2]);
              r8 = r3;
              if (!r2) { block = 151; continue; }
              r5 = H.globalValue("Math");
              r3 = r5.trunc;
              r2 = r1.seq;
              r8 = Reflect.apply(r3, r5, [r2]);
            case 151:
              handler = -1;
              r2 = r1.c;
              if (!(typeof r2 === "string")) { block = 169; continue; }
              r10 = r1.c;
            case 169:
              handler = -1;
              if (!r9) { block = 290; continue; }
              r1 = 0;
              if (r8 <= r1) { block = 290; continue; }
              if (!r10) { block = 290; continue; }
              r3 = env;
              r7 = arg1;
              r2 = arg3;
              r1 = {id: null, seq: null, plain: null};
              r1.id = r9;
              r1.seq = r8;
              r11 = r3[0];
              r5 = r3[1];
              r3 = r5[0];
              r3 = Reflect.apply(r11, r4, [r3]);
              r3 = r3.utf8Text;
              r6 = r5[0];
              r6 = Reflect.apply(r11, r4, [r6]);
              r6 = r6.open;
              r5 = r5[0];
              r5 = Reflect.apply(r11, r4, [r5]);
              r5 = r5.base64UrlToBytes;
              r5 = Reflect.apply(r5, r4, [r10]);
              r2 = Reflect.apply(r2, r4, [r9, r8]);
              r2 = Reflect.apply(r6, r4, [r7, r5, r2]);
              r2 = Reflect.apply(r3, r4, [r2]);
              r1.plain = r2;
              return r1;
            case 290:
              handler = -1;
              r3 = H.globalValue("Error");
              r2 = void 0;
              r14 = "bad encrypted frame";
              r15 = r2;
              r1 = Reflect.construct(r3, [r14]);
              r1 = H.isObject(r1) ? r1 : r2;
              throw r1;
            case 319:
              handler = -1;
              r2 = H.globalValue("Error");
              r1 = void 0;
              r14 = "not an encrypted frame";
              r15 = r1;
              r0 = Reflect.construct(r2, [r14]);
              r0 = H.isObject(r0) ? r0 : r1;
              throw r0;
            case 348:
              handler = -1;
              r0 = caught;
              r0 = globalThis;
              r2 = H.globalValue("Error");
              r1 = void 0;
              r14 = "bad encrypted frame json";
              r15 = r1;
              r0 = Reflect.construct(r2, [r14]);
              r0 = H.isObject(r0) ? r0 : r1;
              throw r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F13215 · createVoiceCipher
  function make13215(env) {
    return H.capture(function createVoiceCipher(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_deriveSessionKeys = value4.deriveSessionKeys;
      const value5 = value2[0];
      const value6 = value(value5);
      const get_base64UrlToBytes = value6.base64UrlToBytes;
      const get_deviceKey = arg1.deviceKey;
      const value7 = get_base64UrlToBytes(get_deviceKey);
      const value8 = get_deriveSessionKeys(value7);
      scope[1] = value8;
      const get_streamId = arg1.streamId;
      scope[2] = get_streamId;
      scope[3] = 0;
      scope[4] = 0;
      scope[5] = 0;
      const value9 = {};
      const fn_getupAudioSeq = make24262(scope);
      H.accessors(value9, "upAudioSeq", fn_getupAudioSeq, void 0, true);
      const fn_getupControlSeq = make24263(scope);
      H.accessors(value9, "upControlSeq", fn_getupControlSeq, void 0, true);
      const fn_getdownSeq = make24264(scope);
      H.accessors(value9, "downSeq", fn_getdownSeq, void 0, true);
      const fn_sealAudio = make24265(scope);
      H.own(value9, "sealAudio", fn_sealAudio);
      const fn_sealControl = make24266(scope);
      H.own(value9, "sealControl", fn_sealControl);
      const fn_openServer = make24267(scope);
      H.own(value9, "openServer", fn_openServer);
      return value9;
    }, env);
  }

  // F24262 · get upAudioSeq
  function make24262(env) {
    return H.capture(function fn24262() {
      return env[3];
    }, env);
  }

  // F24263 · get upControlSeq
  function make24263(env) {
    return H.capture(function fn24263() {
      return env[4];
    }, env);
  }

  // F24264 · get downSeq
  function make24264(env) {
    return H.capture(function fn24264() {
      return env[5];
    }, env);
  }

  // F24265 · sealAudio
  function make24265(env) {
    return H.capture(function sealAudio(arg1) {
      const value = env[3];
      const value2 = value + 1;
      env[3] = value2;
      const get_p = env.p;
      const value3 = env[1];
      const get_up = value3.up;
      const value4 = env[0];
      const get_nonceOf = value4.nonceOf;
      const value5 = Reflect.apply(get_nonceOf, value4, []);
      const value6 = env[2];
      const value7 = env[3];
      const value8 = get_p[0];
      const value9 = get_p[1];
      const value10 = value9[0];
      const value11 = value8(value10);
      const get_seal = value11.seal;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value12 = Reflect.apply(get_concat, "v2|up|voice|", [value6, "|", value7]);
      const value13 = get_seal(get_up, value5, arg1, value12);
      const global_Uint8Array = H.globalValue("Uint8Array");
      const value14 = get_p[2];
      const get_length = value13.length;
      const value15 = value14 + get_length;
      const value16 = Reflect.construct(global_Uint8Array, [value15]);
      const value17 = H.isObject(value16) ? value16 : void 0;
      const global_DataView = H.globalValue("DataView");
      const get_buffer = value17.buffer;
      const value18 = Reflect.construct(global_DataView, [get_buffer]);
      const value19 = H.isObject(value18) ? value18 : void 0;
      const get_setUint32 = value19.setUint32;
      const value20 = value7 >>> 0;
      Reflect.apply(get_setUint32, value19, [0, value20, false]);
      const get_set = value17.set;
      Reflect.apply(get_set, value17, [value13, value14]);
      return value17;
    }, env);
  }

  // F24266 · sealControl
  function make24266(env) {
    return H.capture(function sealControl(arg1) {
      const value = env[4];
      const value2 = value + 1;
      env[4] = value2;
      const get_p = env.p;
      const value3 = env[1];
      const get_up = value3.up;
      const value4 = env[0];
      const get_nonceOf = value4.nonceOf;
      const value5 = Reflect.apply(get_nonceOf, value4, []);
      const value6 = env[2];
      const value7 = env[4];
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value8 = Reflect.apply(get_concat, "v2|up|voice|ctl|", [value6, "|", value7]);
      const global_JSON = H.globalValue("JSON");
      const get_stringify = global_JSON.stringify;
      const value9 = {t: "enc", id: null, seq: null, c: null};
      value9.id = value6;
      value9.seq = value7;
      const value10 = get_p[0];
      const value11 = get_p[1];
      const value12 = value11[0];
      const value13 = value10(value12);
      const get_bytesToBase64Url = value13.bytesToBase64Url;
      const value14 = value11[0];
      const value15 = value10(value14);
      const get_seal = value15.seal;
      const value16 = value11[0];
      const value17 = value10(value16);
      const get_utf8Bytes = value17.utf8Bytes;
      const value18 = get_utf8Bytes(arg1);
      const value19 = get_seal(get_up, value5, value18, value8);
      const value20 = get_bytesToBase64Url(value19);
      value9.c = value20;
      return Reflect.apply(get_stringify, global_JSON, [value9]);
    }, env);
  }

  // F24267 · openServer
  function make24267(env) {
    return H.capture(function openServer(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = void 0;
              r0 = void 0;
              handler = 98;
              r2 = env;
              r5 = arg1;
              r1 = env.p;
              r4 = r1[5];
              r3 = r2[1];
              r3 = r3.down;
              r1 = r1[4];
              r0 = Reflect.apply(r4, r6, [r3, r5, r1]);
              handler = -1;
              r1 = r0;
              r3 = r1.id;
              r1 = r2[2];
              if (!(r3 === r1)) { block = 94; continue; }
              r1 = r0;
              r3 = r1.seq;
              r4 = r2[5];
              r1 = 1;
              r1 = r4 + r1;
              if (!(r3 === r1)) { block = 94; continue; }
              r1 = r0.seq;
              r2[5] = r1;
              r0 = r0.plain;
              return r0;
            case 94:
              handler = -1;
              r0 = null;
              return r0;
            case 98:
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

  return make1880(void 0);
};
