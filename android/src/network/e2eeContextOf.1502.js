// Metro 1502 · e2eeContextOf
module.exports = function(H) {
  // F1503
  function make1503(env) {
    return H.capture(function module1502(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_e2eeContextOf = make10859(void 0);
      scope[3] = fn_e2eeContextOf;
      const fn_sealOnce = make10860(scope);
      scope[4] = fn_sealOnce;
      scope[5] = make10861(scope);
      scope[6] = make10863(scope);
      const fn_hasTrustedTlsSource = make10865(scope);
      scope[10] = fn_hasTrustedTlsSource;
      const fn_hasTrustedDirectSource = make10867(scope);
      scope[11] = fn_hasTrustedDirectSource;
      scope[12] = make10873(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.e2eeContextOf = fn_e2eeContextOf;
      exports.hasTrustedDirectSource = fn_hasTrustedDirectSource;
      exports.hasTrustedTlsSource = fn_hasTrustedTlsSource;
      exports.isPlainStatus = void 0;
      exports.noteServerTime = make10871(scope);
      exports.openEnvelopeBody = make10872(scope);
      exports.prepareSessionEnvelope = make10862(scope);
      exports.sealOnce = fn_sealOnce;
      exports.tagResponse = make10869(scope);
      exports.tagResponseTarget = make10864(scope);
      exports.taggedRequest = make10870(scope);
      exports.trustedControlBody = make10866(scope);
      exports.trustedDirectBody = make10868(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      exports.isPlainStatus = make10874(void 0);
      const global_WeakMap = H.globalValue("WeakMap");
      const value5 = Reflect.construct(global_WeakMap, []);
      const value6 = H.isObject(value5) ? value5 : void 0;
      scope[7] = value6;
      const global_WeakMap2 = H.globalValue("WeakMap");
      const value7 = Reflect.construct(global_WeakMap2, []);
      const value8 = H.isObject(value7) ? value7 : void 0;
      scope[8] = value8;
      const global_WeakMap3 = H.globalValue("WeakMap");
      const value9 = Reflect.construct(global_WeakMap3, []);
      const value10 = H.isObject(value9) ? value9 : void 0;
      scope[9] = value10;
      return void 0;
    }, env);
  }

  // F10859 · e2eeContextOf
  function make10859(env) {
    return H.capture(function e2eeContextOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = H.scope(env);
      r4 = arg1;
      r3[0] = r4;
      r2 = r4.proto;
      r0 = 2;
      if (!(!(r2 === r0))) {
        r2 = r4.deviceKey;
        if (!(!(typeof r2 === "string"))) {
          r2 = r4.deviceKey;
          if (r2) {
            r2 = r4.keyId;
            if (!(!(typeof r2 === "string"))) {
              r6 = new RegExp("^[0-9a-f]{16}$", "");
              r5 = r6.test;
              r2 = r4.keyId;
              r2 = Reflect.apply(r5, r6, [r2]);
              if (r2) {
                r2 = {proto: 2, deviceKey: null, keyId: null};
                r5 = r4.deviceKey;
                r2.deviceKey = r5;
                r4 = r4.keyId;
                r2.keyId = r4;
                r5 = "clockSkewMs";
                r4 = make22821(r3);
                r3 = make22820(r3);
                H.accessors(r2, r5, r3, r4, true);
                return r2;
              }
            }
            r1 = null;
            return r1;
          }
        }
        r1 = null;
        return r1;
      }
      r1 = null;
      return r1;
    }, env);
  }

  // F10860 · sealOnce
  function make10860(env) {
    return H.capture(function sealOnce(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[5];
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

  // F10861 · _sealOnce
  function make10861(env) {
    return H.capture(function _sealOnce() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22822(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[5] = r2;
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

  // F10862 · prepareSessionEnvelope
  function make10862(env) {
    return H.capture(function prepareSessionEnvelope(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[6];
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

  // F10863 · _prepareSessionEnvelope
  function make10863(env) {
    return H.capture(function _prepareSessionEnvelope() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22823(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[6] = r2;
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

  // F10864 · tagResponseTarget
  function make10864(env) {
    return H.capture(function tagResponseTarget(arg1, arg2) {
      const value = env[8];
      const get_set = value.set;
      Reflect.apply(get_set, value, [arg1, arg2]);
      return void 0;
    }, env);
  }

  // F10865 · hasTrustedTlsSource
  function make10865(env) {
    return H.capture(function hasTrustedTlsSource(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r7 = arg1;
              r4 = void 0;
              r1 = void 0;
              r5 = void 0;
              r2 = void 0;
              r3 = void 0;
              r0 = env;
              r6 = r0[8];
              r0 = r6.get;
              r9 = Reflect.apply(r0, r6, [r7]);
              if (!r9) { block = 405; continue; }
              r0 = r7.url;
              if (!(typeof r0 === "string")) { block = 405; continue; }
              r0 = r7.url;
              if (!r0) { block = 405; continue; }
              r0 = r7.redirected;
              if (!(typeof r0 === "boolean")) { block = 405; continue; }
              handler = 399;
              r0 = globalThis;
              r6 = H.globalValue("URL");
              r8 = void 0;
              r13 = r8;
              r12 = r9;
              r6 = Reflect.construct(r6, [r12]);
              r6 = H.isObject(r6) ? r6 : r8;
              r1 = r6;
              r10 = H.globalValue("URL");
              r12 = r7.url;
              r9 = void 0;
              r13 = r9;
              r8 = Reflect.construct(r10, [r12]);
              r5 = H.isObject(r8) ? r8 : r9;
              r8 = r6.protocol;
              r6 = "https:";
              if (!(r8 === r6)) { block = 395; continue; }
              r8 = r5;
              r8 = r8.protocol;
              if (!(r8 === r6)) { block = 395; continue; }
              r8 = r1;
              r9 = r8.origin;
              r8 = r5;
              r8 = r8.origin;
              if (!(r9 === r8)) { block = 395; continue; }
              r7 = r7.redirected;
              if (r7) { block = 221; continue; }
              r7 = r1;
              r7 = r7.href;
              r5 = r5.href;
              if (r7 === r5) { block = 221; continue; }
              handler = -1;
              r5 = false;
              return r5;
            case 221:
              handler = 399;
              r7 = arg2;
              if (r7 === r4) { block = 387; continue; }
              r4 = H.globalValue("URL");
              r5 = void 0;
              r13 = r5;
              r12 = r7;
              r4 = Reflect.construct(r4, [r12]);
              r4 = H.isObject(r4) ? r4 : r5;
              r2 = r4;
              r9 = r4.pathname;
              r8 = r9.replace;
              r5 = "";
              r7 = new RegExp("\\/+$", "");
              r3 = Reflect.apply(r8, r9, [r7, r5]);
              r4 = r4.protocol;
              if (!(r4 === r6)) { block = 391; continue; }
              r4 = r2.origin;
              r2 = r1;
              r2 = r2.origin;
              if (!(r4 === r2)) { block = 391; continue; }
              r2 = r3;
              if (!r2) { block = 387; continue; }
              r2 = r1;
              r4 = r2.pathname;
              r2 = r3;
              if (r4 === r2) { block = 387; continue; }
              r2 = r1.pathname;
              r1 = r2.startsWith;
              r4 = r3;
              r0 = H.globalValue("HermesInternal");
              r3 = r0.concat;
              r0 = "/";
              r0 = Reflect.apply(r3, r5, [r4, r0]);
              r0 = Reflect.apply(r1, r2, [r0]);
              if (!r0) { block = 391; continue; }
            case 387:
              handler = -1;
              r0 = true;
              return r0;
            case 391:
              handler = -1;
              r0 = false;
              return r0;
            case 395:
              handler = -1;
              r0 = false;
              return r0;
            case 399:
              handler = -1;
              r0 = caught;
              r0 = false;
              return r0;
            case 405:
              handler = -1;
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

  // F10866 · trustedControlBody
  function make10866(env) {
    return H.capture(function trustedControlBody(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r3 = arg1;
      r2 = r1[9];
      r4 = r2.has;
      r4 = Reflect.apply(r4, r2, [r3]);
      if (!(r4)) {
        r4 = arg3;
        r1 = r1[10];
        r0 = void 0;
        r0 = Reflect.apply(r1, r0, [r3, r4]);
        r1 = null;
        if (r0) {
          r1 = arg2;
        }
        return r1;
      }
      r1 = r2.get;
      r1 = Reflect.apply(r1, r2, [r3]);
      return r1;
    }, env);
  }

  // F10867 · hasTrustedDirectSource
  function make10867(env) {
    return H.capture(function hasTrustedDirectSource(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = arg1;
              r1 = void 0;
              r0 = void 0;
              r2 = env;
              r4 = r2[8];
              r2 = r4.get;
              r6 = Reflect.apply(r2, r4, [r3]);
              if (!r6) { block = 254; continue; }
              r2 = r3.url;
              if (!(typeof r2 === "string")) { block = 254; continue; }
              r2 = r3.url;
              if (!r2) { block = 254; continue; }
              r2 = r3.redirected;
              if (!(typeof r2 === "boolean")) { block = 254; continue; }
              r2 = r3.redirected;
              if (r2) { block = 250; continue; }
              handler = 244;
              r4 = globalThis;
              r2 = H.globalValue("URL");
              r5 = void 0;
              r8 = r5;
              r7 = r6;
              r2 = Reflect.construct(r2, [r7]);
              r2 = H.isObject(r2) ? r2 : r5;
              r1 = r2;
              r5 = H.globalValue("URL");
              r7 = r3.url;
              r4 = void 0;
              r8 = r4;
              r3 = Reflect.construct(r5, [r7]);
              r0 = H.isObject(r3) ? r3 : r4;
              r3 = r2.protocol;
              r2 = "http:";
              if (r3 === r2) { block = 170; continue; }
              r2 = r1;
              r3 = r2.protocol;
              r2 = "https:";
              if (!(r3 === r2)) { block = 240; continue; }
            case 170:
              handler = 244;
              r2 = r0;
              r3 = r2.protocol;
              r2 = r1;
              r2 = r2.protocol;
              if (!(r3 === r2)) { block = 236; continue; }
              r2 = r1;
              r3 = r2.origin;
              r2 = r0;
              r2 = r2.origin;
              if (!(r3 === r2)) { block = 232; continue; }
              r1 = r1.href;
              r0 = r0.href;
              handler = -1;
              r0 = r1 === r0;
              return r0;
            case 232:
              handler = -1;
              r0 = false;
              return r0;
            case 236:
              handler = -1;
              r0 = false;
              return r0;
            case 240:
              handler = -1;
              r0 = false;
              return r0;
            case 244:
              handler = -1;
              r0 = caught;
              r0 = false;
              return r0;
            case 250:
              handler = -1;
              r0 = false;
              return r0;
            case 254:
              handler = -1;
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

  // F10868 · trustedDirectBody
  function make10868(env) {
    return H.capture(function trustedDirectBody(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = r1[11];
      r0 = void 0;
      r1 = arg1;
      r0 = Reflect.apply(r2, r0, [r1]);
      r1 = null;
      if (r0) {
        r1 = arg2;
      }
      return r1;
    }, env);
  }

  // F10869 · tagResponse
  function make10869(env) {
    return H.capture(function tagResponse(arg1, arg2) {
      const value = env[7];
      const get_set = value.set;
      Reflect.apply(get_set, value, [arg1, arg2]);
      return void 0;
    }, env);
  }

  // F10870 · taggedRequest
  function make10870(env) {
    return H.capture(function taggedRequest(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[7];
      r2 = r3.get;
      r1 = arg1;
      r1 = Reflect.apply(r2, r3, [r1]);
      if (!(r1)) {
        r1 = null;
      }
      return r1;
    }, env);
  }

  // F10871 · noteServerTime
  function make10871(env) {
    return H.capture(function noteServerTime(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r4 = arg1;
            r7 = r5[8];
            r6 = r7.has;
            r6 = Reflect.apply(r6, r7, [r4]);
            if (r6) { block = 40; continue; }
            r7 = r5[9];
            r6 = r7.has;
            r6 = Reflect.apply(r6, r7, [r4]);
            if (!r6) { block = 56; continue; }
          case 40:
            r5 = r5[10];
            r1 = void 0;
            r2 = Reflect.apply(r5, r1, [r4]);
            if (r2) { block = 56; continue; }
            return r1;
          case 56:
            r6 = r4.headers;
            r2 = null;
            r3 = r6 == r2;
            r1 = void 0;
            r8 = void 0;
            if (r3) { block = 99; continue; }
            r5 = r6.get;
            r2 = r5 == r2;
            r8 = void 0;
            if (r2) { block = 99; continue; }
            r4 = "x-dsh-server-time";
            r8 = Reflect.apply(r5, r6, [r4]);
          case 99:
            if (!r8) { block = 129; continue; }
            r5 = new RegExp("^\\d+$", "");
            r4 = r5.test;
            r4 = Reflect.apply(r4, r5, [r8]);
            if (r4) { block = 131; continue; }
          case 129:
            return r1;
          case 131:
            r5 = arg2;
            r6 = globalThis;
            r7 = H.globalValue("Date");
            r4 = r7.now;
            r7 = Reflect.apply(r4, r7, []);
            r4 = H.globalValue("Number");
            r4 = Reflect.apply(r4, r1, [r8]);
            r4 = r7 - r4;
            r8 = H.globalValue("Math");
            r7 = r8.abs;
            r6 = r5.clockSkewMs;
            if (r6) { block = 188; continue; }
            r6 = 0;
          case 188:
            r6 = r4 - r6;
            r6 = Reflect.apply(r7, r8, [r6]);
            r0 = 1000;
            if (!(r6 > r0)) { block = 213; continue; }
            r5.clockSkewMs = r4;
          case 213:
            return r1;
        }
      }
    }, env);
  }

  // F10872 · openEnvelopeBody
  function make10872(env) {
    return H.capture(function openEnvelopeBody(arg1, arg2, arg3, arg4, arg5, arg6) {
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

  // F10873 · _openEnvelopeBody
  function make10873(env) {
    return H.capture(function _openEnvelopeBody() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22824(r4);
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

  // F10874 · isPlainStatus
  function make10874(env) {
    return H.capture(function isPlainStatus(arg1) {
      var r0, r1, r2, r3;
      r3 = arg1;
      r0 = 401;
      r1 = r3 === r0;
      if (!(r1)) {
        r0 = 403;
        r1 = r3 === r0;
      }
      if (!(r1)) {
        r0 = 503;
        r1 = r3 === r0;
      }
      return r1;
    }, env);
  }

  // F22820 · get clockSkewMs
  function make22820(env) {
    return H.capture(function fn22820() {
      var r0, r1, r2;
      r0 = env;
      r1 = r0[0];
      r2 = r1.clockSkewMs;
      r0 = 0;
      if (!(!(typeof r2 === "number"))) {
        r0 = r1.clockSkewMs;
      }
      return r0;
    }, env);
  }

  // F22821 · set clockSkewMs
  function make22821(env) {
    return H.capture(function fn22821(arg1) {
      const value = env[0];
      value.clockSkewMs = arg1;
      return void 0;
    }, env);
  }

  // F22822
  function make22822(env) {
    return H.capture(function fn22822(arg1, arg2, arg3, arg4) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[6] = 0;
      scope[7] = 0;
      return H.generator(make31798(scope));
    }, env);
  }

  // F22823
  function make22823(env) {
    return H.capture(function fn22823(arg1, arg2, arg3, arg4, arg5) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[4] = arg5;
      scope[6] = 0;
      scope[7] = 0;
      return H.generator(make31799(scope));
    }, env);
  }

  // F22824
  function make22824(env) {
    return H.capture(function fn22824(arg1, arg2, arg3, arg4, arg5, arg6) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg5;
      scope[4] = arg6;
      scope[11] = 0;
      scope[12] = 0;
      scope[10] = 0;
      return H.generator(make31800(scope));
    }, env);
  }

  // F31798 · ?anon_0_
  function make31798(env) {
    return H.capture(function fn31798(arg1, arg2, arg3, arg4) {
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
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 868; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 831; continue; }
              handler = 820;
              r2 = r4;
              r1[7] = r4;
              r7 = r1[6];
              r5 = 0;
              if (r5 === r7) { block = 101; continue; }
              r5 = 1;
              if (r3 === r5) { block = 92; continue; }
              r14 = r0;
              if (!(r3 === r4)) { block = 284; continue; }
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 92:
              handler = 820;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 101:
              handler = 820;
              r5 = 1;
              if (r3 === r5) { block = 811; continue; }
              if (r3 === r4) { block = 792; continue; }
              r7 = env.p;
              r1[5] = r7;
              r12 = H.scope(null);
              r1[4] = r12;
              r11 = r1[0];
              r12[0] = r11;
              r10 = r1[1];
              r12[1] = r10;
              r9 = r1[2];
              r12[2] = r9;
              r8 = r1[3];
              r12[3] = r8;
              r8 = void 0;
              r12[4] = r8;
              r12[5] = r8;
              r12[6] = r8;
              r12[7] = r8;
              r12[8] = r8;
              r12[9] = r8;
              r13 = r9.body;
              r12 = typeof r13 === "string";
              if (!(typeof r13 === "string")) { block = 248; continue; }
              r13 = r9.body;
              r15 = r13.length;
              r16 = r7[0];
              r13 = r7[1];
              r13 = r13[2];
              r13 = Reflect.apply(r16, r8, [r13]);
              r13 = r13.CIPHER_NATIVE_MIN_BYTES;
              r12 = r15 >= r13;
            case 248:
              handler = 820;
              r13 = r7[0];
              r7 = r7[1];
              r7 = r7[3];
              r7 = Reflect.apply(r13, r8, [r7]);
              if (r12) { block = 752; continue; }
              r12 = r7.sealRequest;
              r14 = Reflect.apply(r12, r8, [r11, r10, r9]);
            case 284:
              handler = 820;
              r12 = r1[4];
              r13 = r1[5];
              r12[4] = r14;
              r16 = r13[0];
              r14 = r13[1];
              r15 = r14[3];
              r14 = void 0;
              r15 = Reflect.apply(r16, r14, [r15]);
              r16 = r15.splitForSignature;
              r15 = r12[1];
              r15 = Reflect.apply(r16, r14, [r15]);
              r16 = r15.path;
              r12[5] = r16;
              r15 = r15.query;
              r12[6] = r15;
              r15 = r13[0];
              r13 = r13[1];
              r13 = r13[3];
              r13 = Reflect.apply(r15, r14, [r13]);
              r18 = r13.extractPrivateParams;
              r22 = r12[0];
              r21 = r12[6];
              r13 = r12[4];
              r20 = r13.ts;
              r13 = r12[4];
              r19 = r13.nonce;
              r23 = void 0;
              r13 = Reflect.apply(r18, r23, [r22, r21, r20, r19]);
              r12[7] = r13;
              r13 = {};
              r15 = r12[4];
              r21 = r15.headers;
              r22 = r13;
              r15 = H.spread(r22, r21);
              r12[8] = r13;
              r12 = r12[7];
              r12 = r12.params;
              if (!r12) { block = 469; continue; }
              r12 = r1[4];
              r13 = r12[8];
              r12 = r12[7];
              r12 = r12.params;
              r13["X-Dsh-Params"] = r12;
            case 469:
              handler = 820;
              r12 = r1[4];
              r12 = r12[2];
              r12 = r12.body;
              r12 = r12 !== r14;
              if (!r12) { block = 508; continue; }
              r13 = r1[4];
              r13 = r13[2];
              r15 = r13.body;
              r13 = null;
              r12 = r15 !== r13;
            case 508:
              handler = 820;
              if (!r12) { block = 528; continue; }
              r13 = r1[4];
              r13 = r13[4];
              r13 = r13.body;
              r12 = r13 !== r14;
            case 528:
              handler = 820;
              r13 = r1[4];
              r13[9] = r12;
              r12 = {};
              r21 = r13[2];
              r22 = r12;
              r14 = H.spread(r22, r21);
              r14 = r13[3];
              H.own(r12, "method", r14);
              r14 = r13[8];
              H.own(r12, "headers", r14);
              r13 = r13[9];
              if (r13) { block = 580; continue; }
              r15 = {};
              block = 606; continue;
            case 580:
              handler = 820;
              r14 = r1[4];
              r13 = {body: null};
              r14 = r14[4];
              r14 = r14.body;
              r13.body = r14;
              r15 = r13;
            case 606:
              handler = 820;
              r13 = {init: null, suffix: null, request: null};
              r14 = r1[4];
              r22 = r12;
              r21 = r15;
              r15 = H.spread(r22, r21);
              r13.init = r12;
              r17 = r14[5];
              r12 = r14[7];
              r16 = r12.restQuery;
              r12 = globalThis;
              r12 = H.globalValue("HermesInternal");
              r15 = r12.concat;
              r12 = "";
              r12 = Reflect.apply(r15, r12, [r17, r16]);
              r13.suffix = r12;
              r12 = {method: null, path: null, ts: null, nonce: null};
              r15 = r14[3];
              r12.method = r15;
              r15 = r14[5];
              r12.path = r15;
              r15 = r14[4];
              r15 = r15.ts;
              r12.ts = r15;
              r14 = r14[4];
              r14 = r14.nonce;
              r12.nonce = r14;
              r13.request = r12;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r13;
              return r12;
            case 752:
              handler = 820;
              r7 = r7.sealRequestLarge;
              r7 = Reflect.apply(r7, r8, [r11, r10, r9]);
              r1[6] = r5;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 792:
              handler = 820;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 811:
              handler = 820;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 820:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[7] = r6;
              throw r5;
            case 831:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 866; continue; }
              if (r3 === r4) { block = 854; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 854:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 866:
              handler = -1;
              throw r0;
            case 868:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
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

  // F31799 · ?anon_0_
  function make31799(env) {
    return H.capture(function fn31799(arg1, arg2, arg3, arg4, arg5) {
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
              if (r0 === r4) { block = 381; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 344; continue; }
              handler = 333;
              r2 = r4;
              r1[7] = r4;
              r7 = r1[6];
              r5 = 0;
              if (r5 === r7) { block = 160; continue; }
              r5 = 1;
              if (r3 === r5) { block = 151; continue; }
              if (r3 === r4) { block = 132; continue; }
              r5 = r1[5];
              r5[2] = r0;
              r7 = r5[0];
              r7 = r7.clockSkewMs;
              r5[3] = r7;
              r7 = {};
              r16 = r5[2];
              r17 = r7;
              r8 = H.spread(r17, r16);
              r5 = make36563(r5);
              H.own(r7, "memo", r5);
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 132:
              handler = 333;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 151:
              handler = 333;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 160:
              handler = 333;
              r5 = 1;
              if (r3 === r5) { block = 324; continue; }
              if (r3 === r4) { block = 305; continue; }
              r7 = env.p;
              r8 = H.scope(r7);
              r1[5] = r8;
              r13 = r1[0];
              r8[0] = r13;
              r12 = r1[1];
              r11 = r1[2];
              r10 = r1[3];
              r9 = r1[4];
              r8[1] = r9;
              r9 = void 0;
              r8[2] = r9;
              r8[3] = r9;
              r8 = r7[3];
              r8 = Reflect.apply(r8, r9, [r13]);
              if (r8) { block = 256; continue; }
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r13 = {value: null, done: true};
              return r13;
            case 256:
              handler = 333;
              r7 = r7[4];
              r18 = void 0;
              r17 = r8;
              r16 = r12;
              r15 = r11;
              r14 = r10;
              r7 = Reflect.apply(r7, r18, [r17, r16, r15, r14]);
              r1[6] = r5;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 305:
              handler = 333;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 324:
              handler = 333;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 333:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[7] = r6;
              throw r5;
            case 344:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 379; continue; }
              if (r3 === r4) { block = 367; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 367:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 379:
              handler = -1;
              throw r0;
            case 381:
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

  // F31800 · ?anon_0_
  function make31800(env) {
    return H.capture(function fn31800(arg1, arg2, arg3, arg4, arg5, arg6) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[12];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1546; continue; }
              r0 = arg2;
              r3 = arg1;
              r19 = r2;
              r7 = 3;
              r5 = 1;
              r18 = 4;
              r17 = 0;
              r16 = void 0;
              r15 = "e2ee-bad-envelope";
              r14 = 5;
              r13 = 300;
              r12 = 200;
              r11 = true;
              r10 = globalThis;
              r9 = env.p;
              r8 = "e2ee-decrypt-failed";
              if (r19 === r7) { block = 1512; continue; }
            case 80:
              handler = 1451;
              r2 = r4;
              r1[12] = r4;
              r19 = r1[11];
              if (r17 === r19) { block = 874; continue; }
              if (r5 === r19) { block = 690; continue; }
              if (r4 === r19) { block = 440; continue; }
              if (r7 === r19) { block = 420; continue; }
              if (r18 === r19) { block = 236; continue; }
              if (r3 === r5) { block = 227; continue; }
              if (r3 === r4) { block = 204; continue; }
              r19 = r1[7];
              r19[5] = r0;
              r20 = r19[1];
              if (!r20) { block = 173; continue; }
              r20 = r1[8];
              r22 = r20[9];
              r21 = r22.set;
              r20 = r19[1];
              r19 = r19[5];
              r19 = Reflect.apply(r21, r22, [r20, r19]);
            case 173:
              handler = 1451;
              r19 = r1[7];
              r20 = r19[5];
              r1[10] = r17;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r20;
              return r19;
            case 204:
              handler = 1451;
              r1[10] = r17;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 227:
              handler = 1451;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 236:
              handler = 1451;
              r20 = r1[7];
              r19 = r1[8];
              r21 = r1[9];
              r6 = r21;
              r1[10] = r17;
              r20[7] = r21;
              r22 = r19[0];
              r21 = r19[1];
              r21 = r21[4];
              r21 = Reflect.apply(r22, r16, [r21]);
              r21 = r21.ApiError;
              r20 = r20[7];
              r22 = r19[0];
              r19 = r19[1];
              r19 = r19[5];
              r19 = Reflect.apply(r22, r16, [r19]);
              r19 = r19.LocalizedError;
              r19 = r20 instanceof r19;
              r22 = r1[7];
              r23 = r22[7];
              if (r19) { block = 364; continue; }
              r19 = H.globalValue("Error");
              r19 = r23 instanceof r19;
              if (r19) { block = 349; continue; }
              r19 = {key: "err.e2ee.verifyFailed"};
              block = 362; continue;
            case 349:
              handler = 1451;
              r20 = r1[7];
              r20 = r20[7];
              r19 = r20.message;
            case 362:
              handler = 1451;
              block = 397; continue;
            case 364:
              handler = 1451;
              r20 = {key: null, params: null};
              r23 = r23.i18nKey;
              r20.key = r23;
              r22 = r22[7];
              r22 = r22.i18nParams;
              r20.params = r22;
              r19 = r20;
            case 397:
              handler = 1451;
              r20 = void 0;
              r29 = r20;
              r28 = r8;
              r27 = r19;
              r19 = Reflect.construct(r21, [r28, r27]);
              r19 = H.isObject(r19) ? r19 : r20;
              throw r19;
            case 420:
              handler = 1451;
              r19 = r1[9];
              r6 = r19;
              r1[10] = r17;
              r20 = r1[5];
              H.close(r20, true);
              throw r19;
            case 440:
              handler = 1451;
              if (r3 === r5) { block = 681; continue; }
              if (r3 === r4) { block = 658; continue; }
              r19 = r1[7];
              r19[2] = r0;
              r20 = r19[1];
              if (!r20) { block = 496; continue; }
              r20 = r1[8];
              r22 = r20[9];
              r21 = r22.set;
              r20 = r19[1];
              r19 = r19[2];
              r19 = Reflect.apply(r21, r22, [r20, r19]);
            case 496:
              handler = 1451;
              r1[10] = r17;
              r20 = r1[7];
              r19 = {};
              r27 = r20[2];
              r28 = r19;
              r21 = H.spread(r28, r27);
              r20[3] = r19;
              r19 = ["ok", "revision", "generatedAt", "stale"];
              r1[6] = r19;
              r20 = r19;
              r19 = H.begin(r20);
              r1[6] = r20;
              r1[5] = r19;
            case 549:
              handler = 1451;
              r20 = r1[6];
              r19 = r1[5];
              step = H.next(r19); if (step) { r20 = step.value; } else { r19 = r20 = void 0; };
              r1[5] = r19;
              if (r19 === r16) { block = 631; continue; }
              r19 = r1[7];
              r1[10] = r4;
              r19[4] = r20;
              r20 = r19[0];
              r19 = r19[4];
              r19 = r20[r19];
              if (r19 === r16) { block = 625; continue; }
              r19 = r1[7];
              r21 = r19[3];
              r20 = r19[4];
              r22 = r19[0];
              r19 = r19[4];
              r19 = r22[r19];
              r21[r20] = r19;
            case 625:
              handler = 1451;
              r1[10] = r17;
              block = 549; continue;
            case 631:
              handler = 1451;
              r19 = r1[7];
              r20 = r19[3];
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r20;
              return r19;
            case 658:
              handler = 1451;
              r1[10] = r17;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 681:
              handler = 1451;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 690:
              handler = 1451;
              r20 = r1[7];
              r19 = r1[8];
              r21 = r1[9];
              r6 = r21;
              r1[10] = r17;
              r20[6] = r21;
              r22 = r19[0];
              r21 = r19[1];
              r21 = r21[4];
              r21 = Reflect.apply(r22, r16, [r21]);
              r21 = r21.ApiError;
              r20 = r20[6];
              r22 = r19[0];
              r19 = r19[1];
              r19 = r19[5];
              r19 = Reflect.apply(r22, r16, [r19]);
              r19 = r19.LocalizedError;
              r19 = r20 instanceof r19;
              r22 = r1[7];
              r23 = r22[6];
              if (r19) { block = 818; continue; }
              r19 = H.globalValue("Error");
              r19 = r23 instanceof r19;
              if (r19) { block = 803; continue; }
              r19 = {key: "err.e2ee.verifyFailed"};
              block = 816; continue;
            case 803:
              handler = 1451;
              r20 = r1[7];
              r20 = r20[6];
              r19 = r20.message;
            case 816:
              handler = 1451;
              block = 851; continue;
            case 818:
              handler = 1451;
              r20 = {key: null, params: null};
              r23 = r23.i18nKey;
              r20.key = r23;
              r22 = r22[6];
              r22 = r22.i18nParams;
              r20.params = r22;
              r19 = r20;
            case 851:
              handler = 1451;
              r20 = void 0;
              r29 = r20;
              r28 = r8;
              r27 = r19;
              r19 = Reflect.construct(r21, [r28, r27]);
              r19 = H.isObject(r19) ? r19 : r20;
              throw r19;
            case 874:
              handler = 1451;
              if (r3 === r5) { block = 1442; continue; }
              if (r3 === r4) { block = 1423; continue; }
              r1[8] = r9;
              r20 = H.scope(null);
              r1[7] = r20;
              r22 = r1[0];
              r19 = r1[1];
              r20[0] = r19;
              r23 = r1[2];
              r21 = r1[3];
              r25 = r1[4];
              r20[1] = r25;
              r20[2] = r16;
              r20[3] = r16;
              r20[4] = r16;
              r20[5] = r16;
              if (!r25) { block = 963; continue; }
              r24 = r9[9];
              r20 = r24.delete;
              r20 = Reflect.apply(r20, r24, [r25]);
            case 963:
              handler = 1451;
              if (!r19) { block = 997; continue; }
              if (!(typeof r19 === "object")) { block = 997; continue; }
              r20 = r19.env;
              if (!r20) { block = 997; continue; }
              r20 = r19.env;
              if (typeof r20 === "object") { block = 1300; continue; }
            case 997:
              handler = 1451;
              r20 = r19;
              if (!r19) { block = 1008; continue; }
              r20 = typeof r19 === "object";
            case 1008:
              handler = 1451;
              if (!r20) { block = 1032; continue; }
              r25 = H.globalValue("Number");
              r24 = r19.v;
              r24 = Reflect.apply(r25, r16, [r24]);
              r20 = r24 === r4;
            case 1032:
              handler = 1451;
              if (!r20) { block = 1045; continue; }
              r24 = r19.c;
              r20 = typeof r24 === "string";
            case 1045:
              handler = 1451;
              if (r20) { block = 1183; continue; }
              r20 = r19;
              if (!r20) { block = 1062; continue; }
              r20 = typeof r19 === "object";
            case 1062:
              handler = 1451;
              if (!r20) { block = 1075; continue; }
              r24 = r19.unchanged;
              r20 = r24 === r11;
            case 1075:
              handler = 1451;
              if (!r20) { block = 1088; continue; }
              r24 = r19.stale;
              r20 = r24 === r11;
            case 1088:
              handler = 1451;
              if (!r20) { block = 1100; continue; }
              r24 = r19.items;
              r20 = r24 === r16;
            case 1100:
              handler = 1451;
              if (!(r23 >= r12)) { block = 1164; continue; }
              if (!(r23 < r13)) { block = 1164; continue; }
              if (r20) { block = 1164; continue; }
              r23 = r9[0];
              r20 = r9[1];
              r20 = r20[4];
              r20 = Reflect.apply(r23, r16, [r20]);
              r24 = r20.ApiError;
              r23 = void 0;
              r27 = {key: "err.e2ee.badEnvelope"};
              r29 = r23;
              r28 = r15;
              r20 = Reflect.construct(r24, [r28, r27]);
              r20 = H.isObject(r20) ? r20 : r23;
              throw r20;
            case 1164:
              handler = 1451;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r19;
              return r20;
            case 1183:
              handler = 1451;
              if (r21) { block = 1239; continue; }
              r23 = r9[0];
              r20 = r9[1];
              r20 = r20[4];
              r20 = Reflect.apply(r23, r16, [r20]);
              r24 = r20.ApiError;
              r23 = void 0;
              r27 = {key: "err.e2ee.badEnvelope"};
              r29 = r23;
              r28 = r15;
              r20 = Reflect.construct(r24, [r28, r27]);
              r20 = H.isObject(r20) ? r20 : r23;
              throw r20;
            case 1239:
              handler = 1451;
              r1[10] = r7;
              r23 = r9[0];
              r20 = r9[1];
              r20 = r20[3];
              r20 = Reflect.apply(r23, r16, [r20]);
              r20 = r20.openResponse;
              r23 = Reflect.apply(r20, r16, [r22, r21, r19]);
              r1[11] = r14;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r20 = {value: null, done: false};
              r20.value = r23;
              return r20;
            case 1300:
              handler = 1451;
              if (r21) { block = 1356; continue; }
              r23 = r9[0];
              r20 = r9[1];
              r20 = r20[4];
              r20 = Reflect.apply(r23, r16, [r20]);
              r24 = r20.ApiError;
              r23 = void 0;
              r27 = {key: "err.e2ee.badEnvelope"};
              r29 = r23;
              r28 = r15;
              r20 = Reflect.construct(r24, [r28, r27]);
              r20 = H.isObject(r20) ? r20 : r23;
              throw r20;
            case 1356:
              handler = 1451;
              r1[10] = r5;
              r23 = r9[0];
              r20 = r9[1];
              r20 = r20[3];
              r20 = Reflect.apply(r23, r16, [r20]);
              r20 = r20.openResponse;
              r19 = r19.env;
              r20 = Reflect.apply(r20, r16, [r22, r21, r19]);
              r1[11] = r4;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r19 = {value: null, done: false};
              r19.value = r20;
              return r19;
            case 1423:
              handler = 1451;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 1442:
              handler = 1451;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 1451:
              handler = -1;
              r19 = caught;
              r6 = r19;
              r1[9] = r19;
              r19 = r1[10];
              if (r17 === r19) { block = 1503; continue; }
              if (r5 === r19) { block = 1494; continue; }
              if (r4 === r19) { block = 1485; continue; }
              r1[11] = r18;
              block = 80; continue;
            case 1485:
              handler = -1;
              r1[11] = r7;
              block = 80; continue;
            case 1494:
              handler = -1;
              r1[11] = r5;
              block = 80; continue;
            case 1503:
              handler = -1;
              r2 = r7;
              r1[12] = r7;
              throw r6;
            case 1512:
              handler = -1;
              if (r3 === r5) { block = 1544; continue; }
              if (r3 === r4) { block = 1532; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1532:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1544:
              handler = -1;
              throw r0;
            case 1546:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[12] = r0;
              r28 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r28);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36563 · memo
  function make36563(env) {
    return H.capture(function memo(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r6 = arg1;
            r7 = env.p;
            r5 = r4[0];
            r9 = r7[8];
            r8 = r9.has;
            r8 = Reflect.apply(r8, r9, [r6]);
            if (r8) { block = 47; continue; }
            r9 = r7[9];
            r8 = r9.has;
            r8 = Reflect.apply(r8, r9, [r6]);
            if (!r8) { block = 64; continue; }
          case 47:
            r7 = r7[10];
            r1 = void 0;
            r1 = Reflect.apply(r7, r1, [r6]);
            if (!r1) { block = 216; continue; }
          case 64:
            r8 = r6.headers;
            r2 = null;
            r3 = r8 == r2;
            r1 = void 0;
            r9 = void 0;
            if (r3) { block = 107; continue; }
            r7 = r8.get;
            r2 = r7 == r2;
            r9 = void 0;
            if (r2) { block = 107; continue; }
            r6 = "x-dsh-server-time";
            r9 = Reflect.apply(r7, r8, [r6]);
          case 107:
            if (!r9) { block = 216; continue; }
            r7 = new RegExp("^\\d+$", "");
            r6 = r7.test;
            r6 = Reflect.apply(r6, r7, [r9]);
            if (!r6) { block = 216; continue; }
            r7 = globalThis;
            r8 = H.globalValue("Date");
            r6 = r8.now;
            r8 = Reflect.apply(r6, r8, []);
            r6 = H.globalValue("Number");
            r6 = Reflect.apply(r6, r1, [r9]);
            r6 = r8 - r6;
            r9 = H.globalValue("Math");
            r8 = r9.abs;
            r7 = r5.clockSkewMs;
            if (r7) { block = 191; continue; }
            r7 = 0;
          case 191:
            r7 = r6 - r7;
            r7 = Reflect.apply(r8, r9, [r7]);
            r0 = 1000;
            if (!(r7 > r0)) { block = 216; continue; }
            r5.clockSkewMs = r6;
          case 216:
            r6 = r5.clockSkewMs;
            r5 = r4[3];
            if (r6 === r5) { block = 240; continue; }
            r4 = r4[1];
            r1 = void 0;
            r4 = Reflect.apply(r4, r1, []);
          case 240:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  return make1503(void 0);
};
