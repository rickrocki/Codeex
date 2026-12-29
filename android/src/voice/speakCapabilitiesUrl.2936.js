// Metro 2936 · speakCapabilitiesUrl
module.exports = function(H) {
  // F2937
  function make2937(env) {
    return H.capture(function module2936(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[3] = make18869(scope);
      scope[4] = make18870(scope);
      const fn_speakCapabilitiesUrl = make18871(scope);
      scope[5] = fn_speakCapabilitiesUrl;
      const fn_speakUrl = make18872(scope);
      scope[6] = fn_speakUrl;
      scope[7] = make18874(scope);
      const fn_synthesizeOne = make18875(scope);
      scope[8] = fn_synthesizeOne;
      scope[9] = make18876(scope);
      scope[10] = make18878(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.fetchReadAloudCapabilities = make18873(scope);
      exports.speakAll = make18877(scope);
      exports.speakCapabilitiesUrl = fn_speakCapabilitiesUrl;
      exports.speakUrl = fn_speakUrl;
      exports.synthesizeOne = fn_synthesizeOne;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      return void 0;
    }, env);
  }

  // F18869 · errorCodeOf
  function make18869(env) {
    return H.capture(function errorCodeOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[4];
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

  // F18870 · _errorCodeOf
  function make18870(env) {
    return H.capture(function _errorCodeOf() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make29749(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[4] = r2;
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

  // F18871 · speakCapabilitiesUrl
  function make18871(env) {
    return H.capture(function speakCapabilitiesUrl(arg1) {
      const get_base = arg1.base;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_API_BASE = value4.API_BASE;
      const value5 = value2[2];
      const value6 = value(value5);
      const get_PATH = value6.PATH;
      const get_voiceSpeakCapabilities = get_PATH.voiceSpeakCapabilities;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value7 = Reflect.apply(get_concat, "", [get_API_BASE, get_voiceSpeakCapabilities]);
      return Reflect.apply(get_base, arg1, [value7]);
    }, env);
  }

  // F18872 · speakUrl
  function make18872(env) {
    return H.capture(function speakUrl(arg1) {
      const get_base = arg1.base;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_API_BASE = value4.API_BASE;
      const value5 = value2[2];
      const value6 = value(value5);
      const get_PATH = value6.PATH;
      const get_voiceSpeak = get_PATH.voiceSpeak;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value7 = Reflect.apply(get_concat, "", [get_API_BASE, get_voiceSpeak]);
      return Reflect.apply(get_base, arg1, [value7]);
    }, env);
  }

  // F18873 · fetchReadAloudCapabilities
  function make18873(env) {
    return H.capture(function fetchReadAloudCapabilities(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[7];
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

  // F18874 · _fetchReadAloudCapabilities
  function make18874(env) {
    return H.capture(function _fetchReadAloudCapabilities() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make29750(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[7] = r2;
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

  // F18875 · synthesizeOne
  function make18875(env) {
    return H.capture(function synthesizeOne(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[9];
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

  // F18876 · _synthesizeOne
  function make18876(env) {
    return H.capture(function _synthesizeOne() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make29751(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[9] = r2;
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

  // F18877 · speakAll
  function make18877(env) {
    return H.capture(function speakAll(arg1, arg2, arg3) {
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

  // F18878 · _speakAll
  function make18878(env) {
    return H.capture(function _speakAll() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make29752(r4);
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

  // F29749
  function make29749(env) {
    return H.capture(function fn29749(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[4] = 0;
      scope[3] = 0;
      return H.generator(make35505(scope));
    }, env);
  }

  // F29750
  function make29750(env) {
    return H.capture(function fn29750(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make35506(scope));
    }, env);
  }

  // F29751
  function make29751(env) {
    return H.capture(function fn29751(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = arguments[2];
      scope[2] = value;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      const value2 = H.generator(make35507(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F29752
  function make29752(env) {
    return H.capture(function fn29752(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      const value = arguments[3];
      scope[3] = value;
      scope[8] = 0;
      scope[9] = 0;
      scope[7] = 0;
      const value2 = H.generator(make35508(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F35505 · ?anon_0_
  function make35505(env) {
    return H.capture(function fn35505(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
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
              if (r0 === r4) { block = 392; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r9 = 0;
              r8 = void 0;
              if (r6 === r7) { block = 358; continue; }
            case 46:
              handler = 330;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[2];
              if (r9 === r6) { block = 231; continue; }
              if (r5 === r6) { block = 208; continue; }
              if (r3 === r5) { block = 199; continue; }
              if (r3 === r4) { block = 176; continue; }
              r6 = r1[1];
              r6[0] = r0;
              r10 = r6[0];
              if (!r10) { block = 106; continue; }
              r6 = r6[0];
              r10 = r6.error;
            case 106:
              handler = 330;
              if (!r10) { block = 127; continue; }
              r6 = r1[1];
              r6 = r6[0];
              r6 = r6.error;
              r10 = r6.code;
            case 127:
              handler = 330;
              r6 = r1[1];
              r6[1] = r10;
              r11 = r6[1];
              r10 = void 0;
              if (!(typeof r11 === "string")) { block = 153; continue; }
              r10 = r6[1];
            case 153:
              handler = 330;
              r1[3] = r9;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r10;
              return r6;
            case 176:
              handler = 330;
              r1[3] = r9;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 199:
              handler = 330;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 208:
              handler = 330;
              r1[3] = r9;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 231:
              handler = 330;
              if (r3 === r5) { block = 321; continue; }
              if (r3 === r4) { block = 302; continue; }
              r6 = H.scope(null);
              r1[1] = r6;
              r10 = r1[0];
              r6[0] = r8;
              r6[1] = r8;
              r1[3] = r5;
              r6 = r10.json;
              r10 = Reflect.apply(r6, r10, []);
              r1[2] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r10;
              return r6;
            case 302:
              handler = 330;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 321:
              handler = 330;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 330:
              handler = -1;
              r6 = caught;
              r10 = r1[3];
              if (r9 === r10) { block = 349; continue; }
              r1[2] = r5;
              block = 46; continue;
            case 349:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 358:
              handler = -1;
              if (r3 === r5) { block = 390; continue; }
              if (r3 === r4) { block = 378; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 378:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 390:
              handler = -1;
              throw r0;
            case 392:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r12 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r12);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F35506 · ?anon_0_
  function make35506(env) {
    return H.capture(function fn35506(arg1, arg2) {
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
              if (r0 === r4) { block = 619; continue; }
              r0 = arg2;
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = env.p;
              r11 = void 0;
              r10 = false;
              r9 = globalThis;
              r8 = "http-";
              if (r6 === r7) { block = 585; continue; }
            case 59:
              handler = 557;
              r2 = r4;
              r1[7] = r4;
              r6 = r1[6];
              if (r13 === r6) { block = 413; continue; }
              if (r5 === r6) { block = 372; continue; }
              if (r4 === r6) { block = 160; continue; }
              if (r3 === r5) { block = 151; continue; }
              if (r3 === r4) { block = 128; continue; }
              r6 = r1[2];
              r14 = Reflect.apply(r6, r11, [r0]);
              r1[5] = r13;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r14;
              return r6;
            case 128:
              handler = 557;
              r1[5] = r13;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 151:
              handler = 557;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 160:
              handler = 557;
              if (r3 === r5) { block = 363; continue; }
              if (r3 === r4) { block = 340; continue; }
              r6 = r1[3];
              r6[0] = r0;
              r6 = r6[0];
              r14 = r6.ok;
              r6 = r1[3];
              if (r14) { block = 268; continue; }
              r15 = {available: false, voices: null, reason: null};
              r14 = [];
              r15.voices = r14;
              r14 = r6[0];
              r16 = r14.status;
              r14 = H.globalValue("HermesInternal");
              r14 = r14.concat;
              r14 = Reflect.apply(r14, r8, [r16]);
              r15.reason = r14;
              r1[5] = r13;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r15;
              return r14;
            case 268:
              handler = 557;
              r14 = r1[4];
              r15 = r14[0];
              r14 = r14[1];
              r14 = r14[3];
              r14 = Reflect.apply(r15, r11, [r14]);
              r14 = r14.normalizeReadAloudCapabilities;
              r1[2] = r14;
              r14 = r6[0];
              r6 = r14.json;
              r14 = Reflect.apply(r6, r14, []);
              r1[6] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r14;
              return r6;
            case 340:
              handler = 557;
              r1[5] = r13;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 363:
              handler = 557;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 372:
              handler = 557;
              r1[5] = r13;
              r14 = {available: false, voices: null, reason: "unreachable"};
              r6 = [];
              r14.voices = r6;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r14;
              return r6;
            case 413:
              handler = 557;
              if (r3 === r5) { block = 548; continue; }
              if (r3 === r4) { block = 529; continue; }
              r1[4] = r12;
              r6 = H.scope(null);
              r1[3] = r6;
              r16 = r1[0];
              r17 = r1[1];
              r6[0] = r11;
              r1[5] = r5;
              r15 = r16.request;
              r6 = r12[5];
              r14 = Reflect.apply(r6, r11, [r16]);
              r6 = {method: "GET", headers: null, signal: null};
              r18 = r16.headers;
              r18 = Reflect.apply(r18, r16, [r10]);
              r6.headers = r18;
              r6.signal = r17;
              r14 = Reflect.apply(r15, r16, [r14, r6]);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r14;
              return r6;
            case 529:
              handler = 557;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 548:
              handler = 557;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 557:
              handler = -1;
              r6 = caught;
              r14 = r1[5];
              if (r13 === r14) { block = 576; continue; }
              r1[6] = r5;
              block = 59; continue;
            case 576:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 585:
              handler = -1;
              if (r3 === r5) { block = 617; continue; }
              if (r3 === r4) { block = 605; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 605:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 617:
              handler = -1;
              throw r0;
            case 619:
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

  // F35507 · ?anon_0_
  function make35507(env) {
    return H.capture(function fn35507(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37;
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
              if (r0 === r4) { block = 1366; continue; }
              r0 = arg2;
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r20 = 0;
              r19 = void 0;
              r5 = 1;
              r18 = env.p;
              r17 = globalThis;
              r16 = "empty text";
              r15 = "text too long";
              r14 = true;
              r13 = "network";
              r12 = 5;
              r11 = 4;
              r10 = "voice-failed";
              r9 = "http-";
              r8 = "not wav";
              if (r6 === r7) { block = 1332; continue; }
            case 91:
              handler = 1304;
              r2 = r4;
              r1[8] = r4;
              r6 = r1[7];
              if (r20 === r6) { block = 1177; continue; }
              if (r5 === r6) { block = 686; continue; }
              if (r4 === r6) { block = 628; continue; }
              if (r7 === r6) { block = 459; continue; }
              if (r11 === r6) { block = 329; continue; }
              if (r3 === r5) { block = 320; continue; }
              if (r3 === r4) { block = 301; continue; }
              r22 = r1[3];
              r6 = r1[4];
              r21 = r1[5];
              r23 = void 0;
              r30 = r23;
              r29 = r0;
              r22 = Reflect.construct(r22, [r29]);
              r22 = H.isObject(r22) ? r22 : r23;
              r6[7] = r22;
              r22 = r21[0];
              r21 = r21[1];
              r21 = r21[3];
              r21 = Reflect.apply(r22, r19, [r21]);
              r21 = r21.isReadAloudWav;
              r6 = r6[7];
              r6 = Reflect.apply(r21, r19, [r6]);
              if (r6) { block = 274; continue; }
              r23 = H.globalValue("Object");
              r22 = r23.assign;
              r6 = H.globalValue("Error");
              r24 = void 0;
              r30 = r24;
              r29 = r8;
              r6 = Reflect.construct(r6, [r29]);
              r21 = {code: "voice-failed"};
              r6 = H.isObject(r6) ? r6 : r24;
              r6 = Reflect.apply(r22, r23, [r6, r21]);
              throw r6;
            case 274:
              handler = 1304;
              r6 = r1[4];
              r21 = r6[7];
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r21;
              return r6;
            case 301:
              handler = 1304;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 320:
              handler = 1304;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 329:
              handler = 1304;
              if (r3 === r5) { block = 450; continue; }
              if (r3 === r4) { block = 431; continue; }
              r24 = r1[4];
              r24[6] = r0;
              r23 = H.globalValue("Object");
              r22 = r23.assign;
              r25 = H.globalValue("Error");
              r6 = r24[5];
              r21 = r6.status;
              r6 = H.globalValue("HermesInternal");
              r6 = r6.concat;
              r29 = Reflect.apply(r6, r9, [r21]);
              r21 = void 0;
              r30 = r21;
              r6 = Reflect.construct(r25, [r29]);
              r24 = r24[6];
              if (r24) { block = 409; continue; }
              r24 = r10;
            case 409:
              handler = 1304;
              r21 = H.isObject(r6) ? r6 : r21;
              r6 = {code: null};
              r6.code = r24;
              r6 = Reflect.apply(r22, r23, [r21, r6]);
              throw r6;
            case 431:
              handler = 1304;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 450:
              handler = 1304;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 459:
              handler = 1304;
              if (r3 === r5) { block = 619; continue; }
              if (r3 === r4) { block = 596; continue; }
              r6 = r1[4];
              r6[5] = r0;
              r1[6] = r20;
              r6 = r6[5];
              r21 = r6.ok;
              r6 = r1[4];
              if (r21) { block = 545; continue; }
              r21 = r1[5];
              r22 = r21[3];
              r21 = r6[5];
              r22 = Reflect.apply(r22, r19, [r21]);
              r1[7] = r11;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 545:
              handler = 1304;
              r21 = H.globalValue("Uint8Array");
              r1[3] = r21;
              r21 = r6[5];
              r6 = r21.arrayBuffer;
              r21 = Reflect.apply(r6, r21, []);
              r1[7] = r12;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r21;
              return r6;
            case 596:
              handler = 1304;
              r1[6] = r20;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 619:
              handler = 1304;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 628:
              handler = 1304;
              r1[6] = r20;
              r23 = H.globalValue("Object");
              r22 = r23.assign;
              r6 = H.globalValue("Error");
              r24 = void 0;
              r30 = r24;
              r29 = r13;
              r6 = Reflect.construct(r6, [r29]);
              r21 = {code: "voice-failed"};
              r6 = H.isObject(r6) ? r6 : r24;
              r6 = Reflect.apply(r22, r23, [r6, r21]);
              throw r6;
            case 686:
              handler = 1304;
              if (r3 === r5) { block = 1168; continue; }
              if (r3 === r4) { block = 1149; continue; }
              r6 = r1[4];
              r21 = r6[1];
              if (!(typeof r21 === "string")) { block = 1095; continue; }
              r21 = r6[1];
              r6 = r21.trim;
              r6 = Reflect.apply(r6, r21, []);
              if (!r6) { block = 1095; continue; }
              r6 = r1[4];
              r6 = r6[2];
              r6 = r6.limit;
              if (!r6) { block = 770; continue; }
              r6 = r1[4];
              r6 = r6[2];
              r6 = r6.limit;
              if (r6 > r20) { block = 799; continue; }
            case 770:
              handler = 1304;
              r6 = r1[5];
              r21 = r6[0];
              r6 = r6[1];
              r6 = r6[3];
              r6 = Reflect.apply(r21, r19, [r6]);
              r21 = r6.READ_ALOUD_MAX_CHARS;
              block = 813; continue;
            case 799:
              handler = 1304;
              r6 = r1[4];
              r6 = r6[2];
              r21 = r6.limit;
            case 813:
              handler = 1304;
              r6 = r1[4];
              r6[3] = r21;
              r21 = r6[1];
              r21 = r21.length;
              r6 = r6[3];
              if (r21 > r6) { block = 1041; continue; }
              r6 = r1[4];
              r21 = {text: null};
              r23 = r6[1];
              r22 = r23.trim;
              r22 = Reflect.apply(r22, r23, []);
              r21.text = r22;
              r6[4] = r21;
              r6 = r6[2];
              r6 = r6.voice;
              if (!r6) { block = 909; continue; }
              r6 = r1[4];
              r21 = r6[4];
              r6 = r6[2];
              r6 = r6.voice;
              r21.voice = r6;
            case 909:
              handler = 1304;
              r24 = r1[4];
              r6 = r1[5];
              r1[6] = r5;
              r23 = r24[0];
              r22 = r23.request;
              r21 = r6[6];
              r6 = r24[0];
              r21 = Reflect.apply(r21, r19, [r6]);
              r6 = {method: "POST", headers: null, body: null, signal: null, longRequest: true};
              r26 = r24[0];
              r25 = r26.headers;
              r25 = Reflect.apply(r25, r26, [r14]);
              r6.headers = r25;
              r27 = H.globalValue("JSON");
              r26 = r27.stringify;
              r25 = r24[4];
              r25 = Reflect.apply(r26, r27, [r25]);
              r6.body = r25;
              r24 = r24[2];
              r24 = r24.signal;
              r6.signal = r24;
              r21 = Reflect.apply(r22, r23, [r21, r6]);
              r1[7] = r7;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r21;
              return r6;
            case 1041:
              handler = 1304;
              r23 = H.globalValue("Object");
              r22 = r23.assign;
              r6 = H.globalValue("Error");
              r24 = void 0;
              r30 = r24;
              r29 = r15;
              r6 = Reflect.construct(r6, [r29]);
              r21 = {code: "voice-too-long"};
              r6 = H.isObject(r6) ? r6 : r24;
              r6 = Reflect.apply(r22, r23, [r6, r21]);
              throw r6;
            case 1095:
              handler = 1304;
              r23 = H.globalValue("Object");
              r22 = r23.assign;
              r6 = H.globalValue("Error");
              r24 = void 0;
              r30 = r24;
              r29 = r16;
              r6 = Reflect.construct(r6, [r29]);
              r21 = {code: "voice-invalid-audio"};
              r6 = H.isObject(r6) ? r6 : r24;
              r6 = Reflect.apply(r22, r23, [r6, r21]);
              throw r6;
            case 1149:
              handler = 1304;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 1168:
              handler = 1304;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 1177:
              handler = 1304;
              if (r3 === r5) { block = 1295; continue; }
              if (r3 === r4) { block = 1276; continue; }
              r1[5] = r18;
              r6 = H.scope(null);
              r1[4] = r6;
              r6[2] = r19;
              r21 = r1[0];
              r6[0] = r21;
              r21 = r1[1];
              r6[1] = r21;
              r21 = r1[2];
              if (!(r21 === r19)) { block = 1229; continue; }
              r21 = {};
            case 1229:
              handler = 1304;
              r6[2] = r21;
              r6[3] = r19;
              r6[4] = r19;
              r6[5] = r19;
              r6[6] = r19;
              r6[7] = r19;
              r1[7] = r5;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r6 = {value: void 0, done: false};
              return r6;
            case 1276:
              handler = 1304;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 1295:
              handler = 1304;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 1304:
              handler = -1;
              r6 = caught;
              r21 = r1[6];
              if (r20 === r21) { block = 1323; continue; }
              r1[7] = r4;
              block = 91; continue;
            case 1323:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 1332:
              handler = -1;
              if (r3 === r5) { block = 1364; continue; }
              if (r3 === r4) { block = 1352; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1352:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1364:
              handler = -1;
              throw r0;
            case 1366:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
              r29 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r29);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F35508 · ?anon_0_
  function make35508(env) {
    return H.capture(function fn35508(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35;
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
              if (r0 === r4) { block = 1073; continue; }
              r0 = arg2;
              r3 = arg1;
              r17 = r2;
              r7 = 3;
              r16 = 0;
              r15 = void 0;
              r5 = 1;
              r14 = env.p;
              r13 = globalThis;
              r12 = "aborted";
              r11 = 4;
              r10 = null;
              r9 = "speak failed";
              r8 = "code";
              if (r17 === r7) { block = 1039; continue; }
            case 70:
              handler = 1004;
              r2 = r4;
              r1[9] = r4;
              r17 = r1[8];
              if (r16 === r17) { block = 873; continue; }
              if (r5 === r17) { block = 506; continue; }
              if (r4 === r17) { block = 332; continue; }
              if (r7 === r17) { block = 255; continue; }
              if (r3 === r5) { block = 246; continue; }
              if (r3 === r4) { block = 223; continue; }
              r19 = r1[4];
              r19[6] = r0;
              r1[7] = r16;
              r18 = r19[2];
              r17 = {index: null, total: null, text: null, wav: null};
              r20 = r19[5];
              r17.index = r20;
              r20 = r19[4];
              r20 = r20.length;
              r17.total = r20;
              r21 = r19[4];
              r20 = r19[5];
              r20 = r21[r20];
              r17.text = r20;
              r19 = r19[6];
              r17.wav = r19;
              r18 = Reflect.apply(r18, r15, [r17]);
              r1[8] = r7;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 223:
              handler = 1004;
              r1[7] = r16;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 246:
              handler = 1004;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 255:
              handler = 1004;
              if (r3 === r5) { block = 323; continue; }
              if (r3 === r4) { block = 304; continue; }
              r17 = r1[4];
              r18 = r17[5];
              r18 = r18 + r5;
              r17[5] = r18;
              r18 = r17[5];
              r17 = r17[4];
              r17 = r17.length;
              if (r18 < r17) { block = 663; continue; }
              block = 631; continue;
            case 304:
              handler = 1004;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 323:
              handler = 1004;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 332:
              handler = 1004;
              r18 = r1[4];
              r17 = r1[6];
              r6 = r17;
              r1[7] = r16;
              r18[8] = r17;
              r19 = r18[8];
              r17 = void 0;
              if (!r19) { block = 400; continue; }
              r19 = r18[8];
              r17 = void 0;
              if (!(typeof r19 === "object")) { block = 400; continue; }
              r18 = r18[8];
              r18 = r8 in r18;
              r17 = void 0;
              if (!r18) { block = 400; continue; }
              r18 = r1[4];
              r18 = r18[8];
              r17 = r18.code;
            case 400:
              handler = 1004;
              r22 = r1[4];
              r23 = r1[5];
              r22[7] = r17;
              r20 = H.globalValue("Object");
              r19 = r20.assign;
              r17 = H.globalValue("Error");
              r21 = void 0;
              r28 = r21;
              r27 = r9;
              r17 = Reflect.construct(r17, [r27]);
              r18 = {code: null, piece: null};
              r24 = r23[0];
              r23 = r23[1];
              r23 = r23[3];
              r23 = Reflect.apply(r24, r15, [r23]);
              r24 = r23.readAloudFailureOf;
              r23 = r22[7];
              r23 = Reflect.apply(r24, r15, [r23]);
              r18.code = r23;
              r22 = r22[5];
              r18.piece = r22;
              r17 = H.isObject(r17) ? r17 : r21;
              r17 = Reflect.apply(r19, r20, [r17, r18]);
              throw r17;
            case 506:
              handler = 1004;
              if (r3 === r5) { block = 864; continue; }
              if (r3 === r4) { block = 845; continue; }
              r17 = r1[4];
              r18 = r1[5];
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[3];
              r18 = Reflect.apply(r19, r15, [r18]);
              r20 = r18.splitForSpeech;
              r19 = r17[1];
              r18 = r17[3];
              r18 = r18.limit;
              r18 = Reflect.apply(r20, r15, [r19, r18]);
              r17[4] = r18;
              r17 = r17[4];
              r17 = r17.length;
              if (r17) { block = 606; continue; }
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r17 = {value: 0, done: true};
              return r17;
            case 606:
              handler = 1004;
              r17 = r1[4];
              r17[5] = r16;
              r18 = r17[5];
              r17 = r17[4];
              r17 = r17.length;
              if (r18 < r17) { block = 663; continue; }
            case 631:
              handler = 1004;
              r17 = r1[4];
              r17 = r17[4];
              r18 = r17.length;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r18;
              return r17;
            case 663:
              handler = 1004;
              r17 = r1[4];
              r17 = r17[3];
              r18 = r17.signal;
              r19 = r18 == r10;
              r17 = void 0;
              if (r19) { block = 691; continue; }
              r17 = r18.aborted;
            case 691:
              handler = 1004;
              r22 = r1[4];
              if (r17) { block = 783; continue; }
              r22[6] = r15;
              r17 = r1[5];
              r1[7] = r5;
              r20 = r17[8];
              r19 = r22[0];
              r18 = r22[4];
              r17 = r22[5];
              r18 = r18[r17];
              r17 = {};
              r26 = r22[3];
              r27 = r17;
              r21 = H.spread(r27, r26);
              H.own(r17, "limit", r15);
              r18 = Reflect.apply(r20, r15, [r19, r18, r17]);
              r1[8] = r11;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 783:
              handler = 1004;
              r20 = H.globalValue("Object");
              r19 = r20.assign;
              r17 = H.globalValue("Error");
              r21 = void 0;
              r28 = r21;
              r27 = r12;
              r17 = Reflect.construct(r17, [r27]);
              r18 = {code: "voice-failed", piece: null};
              r22 = r22[5];
              r18.piece = r22;
              r17 = H.isObject(r17) ? r17 : r21;
              r17 = Reflect.apply(r19, r20, [r17, r18]);
              throw r17;
            case 845:
              handler = 1004;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 864:
              handler = 1004;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 873:
              handler = 1004;
              if (r3 === r5) { block = 995; continue; }
              if (r3 === r4) { block = 976; continue; }
              r1[5] = r14;
              r17 = H.scope(null);
              r1[4] = r17;
              r17[3] = r15;
              r18 = r1[0];
              r17[0] = r18;
              r18 = r1[1];
              r17[1] = r18;
              r18 = r1[2];
              r17[2] = r18;
              r18 = r1[3];
              if (!(r18 === r15)) { block = 933; continue; }
              r18 = {};
            case 933:
              handler = 1004;
              r17[3] = r18;
              r17[4] = r15;
              r17[5] = r15;
              r17[6] = r15;
              r17[7] = r15;
              r1[8] = r5;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r17 = {value: void 0, done: false};
              return r17;
            case 976:
              handler = 1004;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 995:
              handler = 1004;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 1004:
              handler = -1;
              r17 = caught;
              r6 = r17;
              r1[6] = r17;
              r17 = r1[7];
              if (r16 === r17) { block = 1030; continue; }
              r1[8] = r4;
              block = 70; continue;
            case 1030:
              handler = -1;
              r2 = r7;
              r1[9] = r7;
              throw r6;
            case 1039:
              handler = -1;
              if (r3 === r5) { block = 1071; continue; }
              if (r3 === r4) { block = 1059; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1059:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1071:
              handler = -1;
              throw r0;
            case 1073:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
              r27 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r27);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2937(void 0);
};
