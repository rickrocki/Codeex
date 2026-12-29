// Metro 1875 · normalizeCapabilities
module.exports = function(H) {
  // F1876
  function make1876(env) {
    return H.capture(function module1875(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_normalizeCapabilities = make13101(scope);
      scope[6] = fn_normalizeCapabilities;
      const fn_transcribeRequestBody = make13106(scope);
      scope[7] = fn_transcribeRequestBody;
      const fn_transcribeUrl = make13107(scope);
      scope[8] = fn_transcribeUrl;
      const fn_capabilitiesUrl = make13108(scope);
      scope[9] = fn_capabilitiesUrl;
      scope[10] = make13110(scope);
      scope[11] = make13112(scope);
      scope[12] = make13114(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.VOICE_MAX_BYTES = void 0;
      exports.VOICE_MAX_SECONDS = void 0;
      exports.VOICE_PCM_FORMAT = void 0;
      exports.capabilitiesUrl = fn_capabilitiesUrl;
      exports.capabilitiesUsable = make13103(void 0);
      exports.defaultProvider = make13105(void 0);
      exports.defaultProviderStreams = make13104(void 0);
      exports.fetchVoiceCapabilities = make13109(scope);
      exports.normalizeCapabilities = fn_normalizeCapabilities;
      exports.reportVoiceLexicon = make13113(scope);
      exports.transcribeRequestBody = fn_transcribeRequestBody;
      exports.transcribeUrl = fn_transcribeUrl;
      exports.transcribeVoice = make13111(scope);
      exports.usableProviders = make13102(void 0);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = {rate: 16000, bits: 16, channels: 1};
      exports.VOICE_PCM_FORMAT = value5;
      scope[3] = value5;
      exports.VOICE_MAX_SECONDS = 120;
      scope[4] = 120;
      exports.VOICE_MAX_BYTES = 8388608;
      scope[5] = 8388608;
      return void 0;
    }, env);
  }

  // F13101 · normalizeCapabilities
  function make13101(env) {
    return H.capture(function normalizeCapabilities(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r8 = arg1;
              r5 = void 0;
              r11 = void 0;
              r9 = void 0;
              if (!r8) { block = 1189; continue; }
              if (!(typeof r8 === "object")) { block = 1189; continue; }
              r10 = [];
              r6 = globalThis;
              r0 = H.globalValue("Set");
              r1 = void 0;
              r20 = r1;
              r0 = Reflect.construct(r0, []);
              r7 = H.isObject(r0) ? r0 : r1;
              r2 = H.globalValue("Array");
              r1 = r2.isArray;
              r0 = r8.providers;
              r0 = Reflect.apply(r1, r2, [r0]);
              if (!r0) { block = 612; continue; }
              r0 = r8.providers;
              r4 = r0;
              r1 = H.begin(r4);
              r3 = 0;
              r2 = true;
              r0 = "";
            case 98:
              handler = -1;
              r12 = r4;
              step = H.next(r1); if (step) { r12 = step.value; } else { r1 = r12 = void 0; };
              r13 = r1;
              if (r13 === r5) { block = 612; continue; }
              handler = 605;
              r11 = r12;
              if (!r12) { block = 600; continue; }
              r12 = r11;
              if (!(typeof r12 === "object")) { block = 600; continue; }
              r12 = r11;
              r13 = r12.id;
              r12 = r0;
              if (!(typeof r13 === "string")) { block = 171; continue; }
              r13 = r11;
              r14 = r13.id;
              r13 = r14.trim;
              r12 = Reflect.apply(r13, r14, []);
            case 171:
              handler = 605;
              r9 = r12;
              if (!r12) { block = 595; continue; }
              r13 = r7.has;
              r12 = r9;
              r12 = Reflect.apply(r13, r7, [r12]);
              if (r12) { block = 595; continue; }
              r12 = r11;
              r12 = r12.capabilityOnly;
              if (r12 === r2) { block = 590; continue; }
              r12 = r7.add;
              r14 = r9;
              r12 = Reflect.apply(r12, r7, [r14]);
              r13 = r10.push;
              r12 = {id: null, name: null, batch: null, streaming: null, languages: null, hotwords: null};
              r12.id = r14;
              r14 = r11;
              r14 = r14.name;
              if (!(typeof r14 === "string")) { block = 276; continue; }
              r14 = r11;
              r14 = r14.name;
              if (r14) { block = 281; continue; }
            case 276:
              handler = 605;
              r14 = r9;
              block = 289; continue;
            case 281:
              handler = 605;
              r15 = r11;
              r14 = r15.name;
            case 289:
              handler = 605;
              r12.name = r14;
              r14 = r11;
              r15 = r14.batch;
              r15 = r15 === r2;
              r12.batch = r15;
              r15 = r14.streaming;
              r15 = r15 === r2;
              r12.streaming = r15;
              r16 = H.globalValue("Array");
              r15 = r16.isArray;
              r14 = r14.languages;
              r14 = Reflect.apply(r15, r16, [r14]);
              if (r14) { block = 355; continue; }
              r14 = [];
              block = 379; continue;
            case 355:
              handler = 605;
              r15 = r11;
              r17 = r15.languages;
              r16 = r17.filter;
              r15 = make24186(r5);
              r14 = Reflect.apply(r16, r17, [r15]);
            case 379:
              handler = 605;
              r12.languages = r14;
              r14 = r11;
              r15 = r14.hotwords;
              r15 = r15 === r2;
              r12.hotwords = r15;
              r14 = r14.maxSeconds;
              if (!(typeof r14 === "number")) { block = 427; continue; }
              r14 = r11;
              r14 = r14.maxSeconds;
              if (r14 > r3) { block = 431; continue; }
            case 427:
              handler = 605;
              r14 = {};
              block = 453; continue;
            case 431:
              handler = 605;
              r15 = {maxSeconds: null};
              r16 = r11;
              r16 = r16.maxSeconds;
              r15.maxSeconds = r16;
              r14 = r15;
            case 453:
              handler = 605;
              r19 = r12;
              r18 = r14;
              r14 = H.spread(r19, r18);
              r14 = r11;
              r14 = r14.maxBytes;
              if (!(typeof r14 === "number")) { block = 493; continue; }
              r14 = r11;
              r14 = r14.maxBytes;
              if (r14 > r3) { block = 497; continue; }
            case 493:
              handler = 605;
              r14 = {};
              block = 519; continue;
            case 497:
              handler = 605;
              r15 = {maxBytes: null};
              r16 = r11;
              r16 = r16.maxBytes;
              r15.maxBytes = r16;
              r14 = r15;
            case 519:
              handler = 605;
              r19 = r12;
              r18 = r14;
              r14 = H.spread(r19, r18);
              r14 = r11;
              r14 = r14.status;
              if (typeof r14 === "string") { block = 549; continue; }
              r14 = {};
              block = 570; continue;
            case 549:
              handler = 605;
              r15 = {status: null};
              r16 = r11;
              r16 = r16.status;
              r15.status = r16;
              r14 = r15;
            case 570:
              handler = 605;
              r19 = r12;
              r18 = r14;
              r14 = H.spread(r19, r18);
              r12 = Reflect.apply(r13, r10, [r12]);
              block = 98; continue;
            case 590:
              handler = 605;
              block = 98; continue;
            case 595:
              handler = 605;
              block = 98; continue;
            case 600:
              handler = 605;
              block = 98; continue;
            case 605:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 612:
              handler = -1;
              r0 = r10.length;
              r4 = 0;
              if (r0 === r4) { block = 1185; continue; }
              r1 = r10.filter;
              r0 = make24187(r5);
              r0 = Reflect.apply(r1, r10, [r0]);
              r2 = r8.default;
              r1 = "";
              r3 = r1;
              if (!(typeof r2 === "string")) { block = 675; continue; }
              r7 = r8.default;
              r2 = r7.trim;
              r3 = Reflect.apply(r2, r7, []);
            case 675:
              handler = -1;
              r2 = H.scope(null);
              r2[0] = r3;
              r3 = r0.find;
              r2 = make24188(r2);
              r9 = Reflect.apply(r3, r0, [r2]);
              if (r9) { block = 718; continue; }
              r3 = r0.find;
              r2 = make24189(r5);
              r9 = Reflect.apply(r3, r0, [r2]);
            case 718:
              handler = -1;
              if (r9) { block = 725; continue; }
              r9 = r0[0];
            case 725:
              handler = -1;
              r0 = r8.features;
              if (!r0) { block = 748; continue; }
              r0 = r8.features;
              if (typeof r0 === "object") { block = 752; continue; }
            case 748:
              handler = -1;
              r7 = {};
              block = 758; continue;
            case 752:
              handler = -1;
              r7 = r8.features;
            case 758:
              handler = -1;
              r0 = r8.lang;
              if (!r0) { block = 781; continue; }
              r0 = r8.lang;
              if (typeof r0 === "object") { block = 785; continue; }
            case 781:
              handler = -1;
              r3 = {};
              block = 791; continue;
            case 785:
              handler = -1;
              r3 = r8.lang;
            case 791:
              handler = -1;
              r0 = r8.limits;
              if (!r0) { block = 814; continue; }
              r0 = r8.limits;
              if (typeof r0 === "object") { block = 818; continue; }
            case 814:
              handler = -1;
              r2 = {};
              block = 824; continue;
            case 818:
              handler = -1;
              r2 = r8.limits;
            case 824:
              handler = -1;
              r0 = {enabled: null, providers: null, default: null, features: null, lang: null, limits: null};
              r11 = r8.enabled;
              r8 = true;
              r11 = r11 === r8;
              r0.enabled = r11;
              r0.providers = r10;
              if (!r9) { block = 861; continue; }
              r1 = r9.id;
            case 861:
              handler = -1;
              r0.default = r1;
              r1 = {punctuation: null, itn: null, langDetect: null, diarization: null, streamE2ee: null};
              r9 = r7.punctuation;
              r9 = r9 === r8;
              r1.punctuation = r9;
              r9 = r7.itn;
              r9 = r9 === r8;
              r1.itn = r9;
              r9 = r7.langDetect;
              r9 = r9 === r8;
              r1.langDetect = r9;
              r9 = r7.diarization;
              r9 = r9 === r8;
              r1.diarization = r9;
              r7 = r7.streamE2ee;
              r7 = r7 === r8;
              r1.streamE2ee = r7;
              r0.features = r1;
              r1 = {auto: null, available: null};
              r7 = r3.auto;
              r7 = r7 === r8;
              r1.auto = r7;
              r8 = H.globalValue("Array");
              r7 = r8.isArray;
              r6 = r3.available;
              r6 = Reflect.apply(r7, r8, [r6]);
              if (r6) { block = 1000; continue; }
              r6 = [];
              block = 1021; continue;
            case 1000:
              handler = -1;
              r8 = r3.available;
              r7 = r8.filter;
              r3 = make24191(r5);
              r6 = Reflect.apply(r7, r8, [r3]);
            case 1021:
              handler = -1;
              r7 = env;
              r3 = make24190(r5);
              r1.available = r6;
              r0.lang = r1;
              r6 = r2.maxSeconds;
              r1 = r7[4];
              r6 = Reflect.apply(r3, r5, [r6, r1]);
              if (r6) { block = 1059; continue; }
              r6 = r1;
            case 1059:
              handler = -1;
              r1 = {maxSeconds: null, maxBytes: null, dailySecondsUsed: null, dailySecondsLimit: null, dailyRequestsUsed: null, dailyRequestsLimit: null, requestsPerMinute: null};
              r1.maxSeconds = r6;
              r6 = r2.maxBytes;
              r7 = r7[5];
              r6 = Reflect.apply(r3, r5, [r6, r7]);
              if (r6) { block = 1095; continue; }
              r6 = r7;
            case 1095:
              handler = -1;
              r1.maxBytes = r6;
              r6 = r2.dailySecondsUsed;
              r6 = Reflect.apply(r3, r5, [r6, r4]);
              r1.dailySecondsUsed = r6;
              r6 = r2.dailySecondsLimit;
              r6 = Reflect.apply(r3, r5, [r6, r4]);
              r1.dailySecondsLimit = r6;
              r6 = r2.dailyRequestsUsed;
              r6 = Reflect.apply(r3, r5, [r6, r4]);
              r1.dailyRequestsUsed = r6;
              r6 = r2.dailyRequestsLimit;
              r6 = Reflect.apply(r3, r5, [r6, r4]);
              r1.dailyRequestsLimit = r6;
              r2 = r2.requestsPerMinute;
              r2 = Reflect.apply(r3, r5, [r2, r4]);
              r1.requestsPerMinute = r2;
              r0.limits = r1;
              return r0;
            case 1185:
              handler = -1;
              r0 = null;
              return r0;
            case 1189:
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

  // F13102 · usableProviders
  function make13102(env) {
    return H.capture(function usableProviders(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = arg1;
      if (!(r1)) {
        r2 = [];
        return r2;
      }
      r3 = r1.providers;
      r2 = r3.filter;
      r0 = void 0;
      r1 = make24192(r0);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F13103 · capabilitiesUsable
  function make13103(env) {
    return H.capture(function capabilitiesUsable(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg1;
      r1 = !r4;
      r1 = !r1;
      if (r1) {
        r3 = r4.enabled;
        r2 = true;
        r1 = r3 === r2;
      }
      if (r1) {
        if (!(r4)) {
          r3 = [];
        } else {
          r6 = r4.providers;
          r5 = r6.filter;
          r2 = void 0;
          r4 = make24192(r2);
          r3 = Reflect.apply(r5, r6, [r4]);
        }
        r3 = r3.length;
        r0 = 0;
        r1 = r3 > r0;
      }
      return r1;
    }, env);
  }

  // F13104 · defaultProviderStreams
  function make13104(env) {
    return H.capture(function defaultProviderStreams(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = H.scope(env);
      r2 = arg1;
      r1[0] = r2;
      if (!(r2)) {
        r0 = false;
        return r0;
      }
      r3 = r2.providers;
      r2 = r3.find;
      r1 = make24193(r1);
      r2 = Reflect.apply(r2, r3, [r1]);
      r0 = null;
      r0 = r2 == r0;
      r1 = void 0;
      if (!(r0)) {
        r1 = r2.streaming;
      }
      r0 = true;
      r0 = r1 === r0;
      return r0;
    }, env);
  }

  // F13105 · defaultProvider
  function make13105(env) {
    return H.capture(function defaultProvider(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = H.scope(env);
      r2 = arg1;
      r1[0] = r2;
      if (!(r2)) {
        r0 = null;
        return r0;
      }
      r3 = r2.providers;
      r2 = r3.find;
      r1 = make24194(r1);
      r1 = Reflect.apply(r2, r3, [r1]);
      if (!(r1)) {
        r1 = null;
      }
      return r1;
    }, env);
  }

  // F13106 · transcribeRequestBody
  function make13106(env) {
    return H.capture(function transcribeRequestBody(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = arguments[1];
      r0 = void 0;
      if (!(!(r4 === r0))) {
        r4 = "auto";
      }
      r5 = env;
      r6 = arguments[2];
      if (!(!(r6 === r0))) {
        r6 = r5[3];
      }
      r7 = arg1;
      r1 = globalThis;
      r3 = H.globalValue("JSON");
      r2 = r3.stringify;
      r1 = {audio: null, format: null, lang: null};
      r8 = r5[0];
      r5 = r5[1];
      r5 = r5[2];
      r5 = Reflect.apply(r8, r0, [r5]);
      r5 = r5.bytesToBase64;
      r5 = Reflect.apply(r5, r0, [r7]);
      r1.audio = r5;
      r5 = {rate: null, bits: null, channels: null};
      r7 = r6.rate;
      r5.rate = r7;
      r7 = r6.bits;
      r5.bits = r7;
      r6 = r6.channels;
      r5.channels = r6;
      r1.format = r5;
      r1.lang = r4;
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F13107 · transcribeUrl
  function make13107(env) {
    return H.capture(function transcribeUrl(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = arguments[1];
      r0 = void 0;
      if (!(!(r3 === r0))) {
        r3 = "auto";
      }
      r7 = "";
      r6 = r7;
      if (r3) {
        r1 = "auto";
        r6 = r7;
        if (!(r3 === r1)) {
          r1 = globalThis;
          r2 = H.globalValue("encodeURIComponent");
          r3 = Reflect.apply(r2, r0, [r3]);
          r1 = H.globalValue("HermesInternal");
          r2 = r1.concat;
          r1 = "?lang=";
          r6 = Reflect.apply(r2, r1, [r3]);
        }
      }
      r1 = env;
      r3 = arg1;
      r2 = r3.base;
      r4 = r1[0];
      r1 = r1[1];
      r5 = r1[3];
      r5 = Reflect.apply(r4, r0, [r5]);
      r5 = r5.API_BASE;
      r1 = r1[3];
      r1 = Reflect.apply(r4, r0, [r1]);
      r1 = r1.PATH;
      r4 = r1.voiceTranscribe;
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r1 = r1.concat;
      r1 = Reflect.apply(r1, r7, [r5, r4, r6]);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F13108 · capabilitiesUrl
  function make13108(env) {
    return H.capture(function capabilitiesUrl(arg1) {
      const get_base = arg1.base;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_API_BASE = value4.API_BASE;
      const value5 = value2[3];
      const value6 = value(value5);
      const get_PATH = value6.PATH;
      const get_voiceCapabilities = get_PATH.voiceCapabilities;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value7 = Reflect.apply(get_concat, "", [get_API_BASE, get_voiceCapabilities]);
      return Reflect.apply(get_base, arg1, [value7]);
    }, env);
  }

  // F13109 · fetchVoiceCapabilities
  function make13109(env) {
    return H.capture(function fetchVoiceCapabilities(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[10];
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

  // F13110 · _fetchVoiceCapabilities
  function make13110(env) {
    return H.capture(function _fetchVoiceCapabilities() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24195(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[10] = r2;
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

  // F13111 · transcribeVoice
  function make13111(env) {
    return H.capture(function transcribeVoice(arg1, arg2) {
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

  // F13112 · _transcribeVoice
  function make13112(env) {
    return H.capture(function _transcribeVoice() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24196(r4);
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

  // F13113 · reportVoiceLexicon
  function make13113(env) {
    return H.capture(function reportVoiceLexicon(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[12];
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

  // F13114 · _reportVoiceLexicon
  function make13114(env) {
    return H.capture(function _reportVoiceLexicon() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24197(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[12] = r2;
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

  // F24186
  function make24186(env) {
    return H.capture(function fn24186(arg1) {
      return typeof arg1 === "string";
    }, env);
  }

  // F24187
  function make24187(env) {
    return H.capture(function fn24187(arg1) {
      const get_status = arg1.status;
      return get_status === "available";
    }, env);
  }

  // F24188
  function make24188(env) {
    return H.capture(function fn24188(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id === value;
    }, env);
  }

  // F24189
  function make24189(env) {
    return H.capture(function fn24189(arg1) {
      var r0, r1;
      r1 = arg1;
      r0 = r1.batch;
      if (!(r0)) {
        r0 = r1.streaming;
      }
      return r0;
    }, env);
  }

  // F24190 · count
  function make24190(env) {
    return H.capture(function count(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg1;
      r3 = arg2;
      r1 = r3;
      if (!(!(typeof r2 === "number"))) {
        r4 = globalThis;
        r5 = H.globalValue("Number");
        r4 = r5.isFinite;
        r4 = Reflect.apply(r4, r5, [r2]);
        r1 = r3;
        if (r4) {
          r0 = 0;
          r1 = r3;
          if (!(!(r2 >= r0))) {
            r1 = r2;
          }
        }
      }
      return r1;
    }, env);
  }

  // F24191
  function make24191(env) {
    return H.capture(function fn24191(arg1) {
      return typeof arg1 === "string";
    }, env);
  }

  // F24192
  function make24192(env) {
    return H.capture(function fn24192(arg1) {
      const get_status = arg1.status;
      return get_status === "available";
    }, env);
  }

  // F24193
  function make24193(env) {
    return H.capture(function fn24193(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      const get_default = value.default;
      return get_id === get_default;
    }, env);
  }

  // F24194
  function make24194(env) {
    return H.capture(function fn24194(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      const get_default = value.default;
      return get_id === get_default;
    }, env);
  }

  // F24195
  function make24195(env) {
    return H.capture(function fn24195(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make32600(scope));
    }, env);
  }

  // F24196
  function make24196(env) {
    return H.capture(function fn24196(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = arguments[2];
      scope[2] = value;
      scope[5] = 0;
      scope[6] = 0;
      const value2 = H.generator(make32601(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F24197
  function make24197(env) {
    return H.capture(function fn24197(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[4] = 0;
      scope[3] = 0;
      return H.generator(make32602(scope));
    }, env);
  }

  // F32600 · ?anon_0_
  function make32600(env) {
    return H.capture(function fn32600(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 553; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 516; continue; }
              handler = 505;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 343; continue; }
              r5 = 1;
              if (r5 === r7) { block = 254; continue; }
              if (r3 === r5) { block = 245; continue; }
              if (r3 === r4) { block = 226; continue; }
              r7 = r1[2];
              r8 = r1[3];
              r7[2] = r0;
              r9 = r8[6];
              r8 = r7[2];
              r11 = void 0;
              r8 = Reflect.apply(r9, r11, [r8]);
              r7[3] = r8;
              r7 = r7[3];
              if (r7) { block = 199; continue; }
              r7 = r1[3];
              r8 = globalThis;
              r10 = H.globalValue("Object");
              r9 = r10.assign;
              r8 = r7[0];
              r7 = r7[1];
              r7 = r7[4];
              r7 = Reflect.apply(r8, r11, [r7]);
              r8 = r7.LocalizedError;
              r11 = void 0;
              r15 = "misc.voice.notStarted";
              r16 = r11;
              r7 = Reflect.construct(r8, [r15]);
              r8 = {code: "voice-bad-capabilities"};
              r7 = H.isObject(r7) ? r7 : r11;
              r7 = Reflect.apply(r9, r10, [r7, r8]);
              throw r7;
            case 199:
              handler = 505;
              r7 = r1[2];
              r8 = r7[3];
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 226:
              handler = 505;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 245:
              handler = 505;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 254:
              handler = 505;
              if (r3 === r5) { block = 334; continue; }
              if (r3 === r4) { block = 315; continue; }
              r7 = r1[2];
              r7[1] = r0;
              r9 = r7[0];
              r8 = r9.unwrap;
              r7 = r7[1];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 315:
              handler = 505;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 334:
              handler = 505;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 343:
              handler = 505;
              r5 = 1;
              if (r3 === r5) { block = 496; continue; }
              if (r3 === r4) { block = 477; continue; }
              r7 = env.p;
              r1[3] = r7;
              r9 = H.scope(null);
              r1[2] = r9;
              r10 = r1[0];
              r9[0] = r10;
              r11 = r1[1];
              r8 = void 0;
              r9[1] = r8;
              r9[2] = r8;
              r9[3] = r8;
              r9 = r10.request;
              r7 = r7[9];
              r8 = Reflect.apply(r7, r8, [r10]);
              r7 = {method: "GET", headers: null, signal: null};
              r13 = r10.headers;
              r12 = false;
              r12 = Reflect.apply(r13, r10, [r12]);
              r7.headers = r12;
              r7.signal = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 477:
              handler = 505;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 496:
              handler = 505;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 505:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 516:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 551; continue; }
              if (r3 === r4) { block = 539; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 539:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 551:
              handler = -1;
              throw r0;
            case 553:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r15 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r15);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32601 · ?anon_0_
  function make32601(env) {
    return H.capture(function fn32601(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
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
              if (r0 === r4) { block = 1155; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 1118; continue; }
              handler = 1107;
              r2 = r4;
              r1[6] = r4;
              r7 = r1[5];
              r8 = 0;
              if (r8 === r7) { block = 976; continue; }
              r5 = 1;
              if (r5 === r7) { block = 615; continue; }
              if (r4 === r7) { block = 526; continue; }
              if (r3 === r5) { block = 517; continue; }
              if (r3 === r4) { block = 498; continue; }
              r7 = r1[3];
              r7[5] = r0;
              r9 = r7[5];
              r12 = null;
              r11 = r9 == r12;
              r7 = void 0;
              if (r11) { block = 118; continue; }
              r7 = r9.text;
            case 118:
              handler = 1107;
              r9 = "";
              if (!(typeof r7 === "string")) { block = 143; continue; }
              r7 = r1[3];
              r7 = r7[5];
              r9 = r7.text;
            case 143:
              handler = 1107;
              r7 = r1[3];
              r7[6] = r9;
              r9 = {text: null};
              r11 = r7[6];
              r9.text = r11;
              r11 = r7[5];
              r13 = r11 == r12;
              r7 = void 0;
              if (r13) { block = 184; continue; }
              r7 = r11.lang;
            case 184:
              handler = 1107;
              if (typeof r7 === "string") { block = 196; continue; }
              r11 = {};
              block = 223; continue;
            case 196:
              handler = 1107;
              r13 = r1[3];
              r7 = {lang: null};
              r13 = r13[5];
              r13 = r13.lang;
              r7.lang = r13;
              r11 = r7;
            case 223:
              handler = 1107;
              r7 = r1[3];
              r19 = r9;
              r18 = r11;
              r11 = H.spread(r19, r18);
              r11 = r7[5];
              r13 = r11 == r12;
              r7 = void 0;
              if (r13) { block = 255; continue; }
              r7 = r11.provider;
            case 255:
              handler = 1107;
              if (typeof r7 === "string") { block = 267; continue; }
              r11 = {};
              block = 293; continue;
            case 267:
              handler = 1107;
              r13 = r1[3];
              r7 = {provider: null};
              r13 = r13[5];
              r13 = r13.provider;
              r7.provider = r13;
              r11 = r7;
            case 293:
              handler = 1107;
              r7 = r1[3];
              r19 = r9;
              r18 = r11;
              r11 = H.spread(r19, r18);
              r11 = r7[5];
              r13 = r11 == r12;
              r7 = void 0;
              if (r13) { block = 326; continue; }
              r7 = r11.durationMs;
            case 326:
              handler = 1107;
              if (typeof r7 === "number") { block = 338; continue; }
              r11 = {};
              block = 365; continue;
            case 338:
              handler = 1107;
              r13 = r1[3];
              r7 = {durationMs: null};
              r13 = r13[5];
              r13 = r13.durationMs;
              r7.durationMs = r13;
              r11 = r7;
            case 365:
              handler = 1107;
              r7 = r1[3];
              r19 = r9;
              r18 = r11;
              r11 = H.spread(r19, r18);
              r7 = r7[5];
              r13 = r7 == r12;
              r11 = void 0;
              if (r13) { block = 398; continue; }
              r11 = r7.corrected;
            case 398:
              handler = 1107;
              r7 = true;
              if (r11 === r7) { block = 408; continue; }
              r13 = {};
              block = 418; continue;
            case 408:
              handler = 1107;
              r13 = {corrected: true};
            case 418:
              handler = 1107;
              r11 = r1[3];
              r19 = r9;
              r18 = r13;
              r13 = H.spread(r19, r18);
              r11 = r11[5];
              r12 = r11 == r12;
              r10 = void 0;
              if (r12) { block = 451; continue; }
              r10 = r11.truncated;
            case 451:
              handler = 1107;
              if (r10 === r7) { block = 459; continue; }
              r7 = {};
              block = 469; continue;
            case 459:
              handler = 1107;
              r7 = {truncated: true};
            case 469:
              handler = 1107;
              r19 = r9;
              r18 = r7;
              r7 = H.spread(r19, r18);
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r9;
              return r7;
            case 498:
              handler = 1107;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 517:
              handler = 1107;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 526:
              handler = 1107;
              if (r3 === r5) { block = 606; continue; }
              if (r3 === r4) { block = 587; continue; }
              r7 = r1[3];
              r7[4] = r0;
              r10 = r7[0];
              r9 = r10.unwrap;
              r7 = r7[4];
              r9 = Reflect.apply(r9, r10, [r7]);
              r1[5] = r6;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r9;
              return r7;
            case 587:
              handler = 1107;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 606:
              handler = 1107;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 615:
              handler = 1107;
              if (r3 === r5) { block = 967; continue; }
              if (r3 === r4) { block = 948; continue; }
              r7 = r1[3];
              r7 = r7[1];
              r7 = r7.byteLength;
              if (r7 === r8) { block = 898; continue; }
              r7 = r1[3];
              r10 = r7[0];
              r9 = r10.headers;
              r8 = true;
              r8 = Reflect.apply(r9, r10, [r8]);
              r7[3] = r8;
              r7 = r7[2];
              r7 = r7.provider;
              if (!r7) { block = 711; continue; }
              r7 = r1[3];
              r8 = r7[3];
              r7 = r7[2];
              r7 = r7.provider;
              r8["x-dsh-voice-provider"] = r7;
            case 711:
              handler = 1107;
              r7 = r1[3];
              r8 = r1[4];
              r10 = r7[0];
              r9 = r10.request;
              r13 = r8[8];
              r8 = r7[0];
              r7 = r7[2];
              r7 = r7.lang;
              if (r7) { block = 753; continue; }
              r7 = "auto";
            case 753:
              handler = 1107;
              r11 = r1[3];
              r12 = r1[4];
              r16 = void 0;
              r8 = Reflect.apply(r13, r16, [r8, r7]);
              r7 = {method: "POST", headers: null, body: null, signal: null, longRequest: true};
              r13 = r11[3];
              r7.headers = r13;
              r15 = r12[7];
              r14 = r11[1];
              r11 = r11[2];
              r13 = r11.lang;
              if (r13) { block = 812; continue; }
              r13 = "auto";
            case 812:
              handler = 1107;
              r11 = r1[3];
              r11 = r11[2];
              r12 = r11.format;
              if (r12) { block = 837; continue; }
              r11 = r1[4];
              r12 = r11[3];
            case 837:
              handler = 1107;
              r11 = r1[3];
              r12 = Reflect.apply(r15, r16, [r14, r13, r12]);
              r7.body = r12;
              r11 = r11[2];
              r11 = r11.signal;
              r7.signal = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 898:
              handler = 1107;
              r5 = r1[4];
              r8 = r5[0];
              r5 = r5[1];
              r7 = r5[4];
              r5 = void 0;
              r5 = Reflect.apply(r8, r5, [r7]);
              r8 = r5.LocalizedError;
              r7 = void 0;
              r19 = "misc.voice.audioError";
              r20 = r7;
              r5 = Reflect.construct(r8, [r19]);
              r5 = H.isObject(r5) ? r5 : r7;
              throw r5;
            case 948:
              handler = 1107;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 967:
              handler = 1107;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 976:
              handler = 1107;
              r5 = 1;
              if (r3 === r5) { block = 1098; continue; }
              if (r3 === r4) { block = 1079; continue; }
              r7 = env.p;
              r1[4] = r7;
              r8 = H.scope(null);
              r1[3] = r8;
              r7 = void 0;
              r8[2] = r7;
              r9 = r1[0];
              r8[0] = r9;
              r9 = r1[1];
              r8[1] = r9;
              r9 = r1[2];
              if (!(r9 === r7)) { block = 1036; continue; }
              r9 = {};
            case 1036:
              handler = 1107;
              r8[2] = r9;
              r8[3] = r7;
              r8[4] = r7;
              r8[5] = r7;
              r8[6] = r7;
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 1079:
              handler = 1107;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1098:
              handler = 1107;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 1107:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[6] = r6;
              throw r5;
            case 1118:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 1153; continue; }
              if (r3 === r4) { block = 1141; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1141:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1153:
              handler = -1;
              throw r0;
            case 1155:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r19 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r19);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32602 · ?anon_0_
  function make32602(env) {
    return H.capture(function fn32602(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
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
              if (r0 === r4) { block = 476; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 439; continue; }
              handler = 428;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 428;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 428;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 114:
              handler = 428;
              r5 = 1;
              if (r3 === r5) { block = 419; continue; }
              if (r3 === r4) { block = 400; continue; }
              r10 = r1[0];
              r14 = r1[1];
              r11 = r1[2];
              if (!r14) { block = 213; continue; }
              r7 = r14.messages;
              if (!r7) { block = 167; continue; }
              r7 = r14.messages;
              r7 = r7.length;
              if (r7) { block = 232; continue; }
            case 167:
              handler = 428;
              r7 = r14.hotwords;
              if (!r7) { block = 190; continue; }
              r7 = r14.hotwords;
              r7 = r7.length;
              if (r7) { block = 232; continue; }
            case 190:
              handler = 428;
              r7 = r14.corrections;
              if (!r7) { block = 213; continue; }
              r7 = r14.corrections;
              r7 = r7.length;
              if (r7) { block = 232; continue; }
            case 213:
              handler = 428;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 232:
              handler = 428;
              r7 = env.p;
              r8 = r10.base;
              r12 = r7[0];
              r7 = r7[1];
              r13 = r7[3];
              r9 = void 0;
              r13 = Reflect.apply(r12, r9, [r13]);
              r15 = r13.API_BASE;
              r7 = r7[3];
              r7 = Reflect.apply(r12, r9, [r7]);
              r7 = r7.PATH;
              r13 = r7.voiceLexiconLearn;
              r12 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r9 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r9, r7, [r15, r13]);
              r9 = Reflect.apply(r8, r10, [r7]);
              r8 = r10.request;
              r7 = {method: "POST", headers: null, body: null, signal: null};
              r15 = r10.headers;
              r13 = true;
              r13 = Reflect.apply(r15, r10, [r13]);
              r7.headers = r13;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r12 = Reflect.apply(r12, r13, [r14]);
              r7.body = r12;
              r7.signal = r11;
              r7 = Reflect.apply(r8, r10, [r9, r7]);
              r1[4] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 400:
              handler = 428;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 419:
              handler = 428;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 428:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 439:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 474; continue; }
              if (r3 === r4) { block = 462; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 462:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 474:
              handler = -1;
              throw r0;
            case 476:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  return make1876(void 0);
};
