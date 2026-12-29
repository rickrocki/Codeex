// Metro 1770 · revokeRequest
module.exports = function(H) {
  // F1771
  function make1771(env) {
    return H.capture(function module1770(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[4] = make12208(scope);
      const fn_revokeRequest = make12209(scope);
      scope[5] = fn_revokeRequest;
      const fn_credentialTargetMatches = make12210(scope);
      scope[6] = fn_credentialTargetMatches;
      scope[7] = make12211(scope);
      scope[8] = make12213(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.credentialTargetMatches = fn_credentialTargetMatches;
      exports.revokeDeviceCredential = make12212(scope);
      exports.revokeRequest = fn_revokeRequest;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      scope[3] = 8000;
      return void 0;
    }, env);
  }

  // F12208 · revokeBases
  function make12208(env) {
    return H.capture(function revokeBases(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r8 = env;
              r2 = arg1;
              r6 = void 0;
              r7 = void 0;
              r5 = globalThis;
              r0 = H.globalValue("Set");
              r1 = void 0;
              r13 = r1;
              r0 = Reflect.construct(r0, []);
              r4 = H.isObject(r0) ? r0 : r1;
              r0 = [];
              r3 = r2.baseUrl;
              r1 = [];
              r1[0] = r3;
              r3 = r2.lanBaseUrl;
              r1[1] = r3;
              r2 = r2.relayBaseUrl;
              r1[2] = r2;
              r3 = r1;
              r2 = H.begin(r3);
              r1 = "";
            case 80:
              handler = -1;
              r9 = r3;
              step = H.next(r2); if (step) { r11 = step.value; } else { r2 = r11 = void 0; };
              r9 = r2;
              if (r9 === r6) { block = 195; continue; }
              handler = 188;
              r10 = r8[0];
              r9 = r8[1];
              r9 = r9[2];
              r9 = Reflect.apply(r10, r6, [r9]);
              r10 = r9.urlDialBase;
              r9 = H.globalValue("String");
              if (r11) { block = 129; continue; }
              r11 = r1;
            case 129:
              handler = 188;
              r9 = Reflect.apply(r9, r6, [r11]);
              r9 = Reflect.apply(r10, r6, [r9]);
              r7 = r9;
              if (!r9) { block = 186; continue; }
              r10 = r4.has;
              r9 = r7;
              r9 = Reflect.apply(r10, r4, [r9]);
              if (r9) { block = 186; continue; }
              r9 = r4.add;
              r10 = r7;
              r9 = Reflect.apply(r9, r4, [r10]);
              r9 = r0.push;
              r9 = Reflect.apply(r9, r0, [r10]);
              block = 80; continue;
            case 186:
              handler = 188;
              block = 80; continue;
            case 188:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 195:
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

  // F12209 · revokeRequest
  function make12209(env) {
    return H.capture(function revokeRequest(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = arg1;
      r2 = r4.deviceCredential;
      if (!(r2)) {
        r0 = null;
        return r0;
      }
      r3 = env;
      r2 = r3[4];
      r0 = void 0;
      r7 = Reflect.apply(r2, r0, [r4]);
      r2 = r7.length;
      if (!(r2)) {
        r1 = null;
        return r1;
      }
      r2 = {urls: null, headers: null};
      r6 = r7.map;
      r5 = make23616(r3);
      r5 = Reflect.apply(r6, r7, [r5]);
      r2.urls = r5;
      r5 = r3[0];
      r3 = r3[1];
      r3 = r3[4];
      r3 = Reflect.apply(r5, r0, [r3]);
      r3 = r3.authHeaders;
      r3 = Reflect.apply(r3, r0, [r4]);
      r2.headers = r3;
      return r2;
    }, env);
  }

  // F12210 · credentialTargetMatches
  function make12210(env) {
    return H.capture(function credentialTargetMatches(arg1, arg2, arg3) {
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

  // F12211 · _credentialTargetMatches
  function make12211(env) {
    return H.capture(function _credentialTargetMatches() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23617(r4);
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

  // F12212 · revokeDeviceCredential
  function make12212(env) {
    return H.capture(function revokeDeviceCredential(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[8];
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

  // F12213 · _revokeDeviceCredential
  function make12213(env) {
    return H.capture(function _revokeDeviceCredential() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23618(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[8] = r2;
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

  // F23616
  function make23616(env) {
    return H.capture(function fn23616(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_API_BASE = value4.API_BASE;
      const value5 = value2[3];
      const value6 = value(value5);
      const get_PATH = value6.PATH;
      const get_deviceCredentialRevoke = get_PATH.deviceCredentialRevoke;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [arg1, get_API_BASE, get_deviceCredentialRevoke]);
    }, env);
  }

  // F23617
  function make23617(env) {
    return H.capture(function fn23617(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make32221(scope));
    }, env);
  }

  // F23618
  function make23618(env) {
    return H.capture(function fn23618(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      return H.generator(make32222(scope));
    }, env);
  }

  // F32221 · ?anon_0_
  function make32221(env) {
    return H.capture(function fn32221(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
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
              if (r0 === r4) { block = 486; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 449; continue; }
              handler = 438;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 159; continue; }
              r5 = 1;
              if (r3 === r5) { block = 150; continue; }
              if (r3 === r4) { block = 131; continue; }
              r5 = r1[3];
              r5[1] = r0;
              r7 = r5[0];
              r5 = r5[1];
              if (r7) { block = 100; continue; }
              r8 = r5.verified;
              r7 = true;
              r7 = r8 === r7;
              block = 112; continue;
            case 100:
              handler = 438;
              r8 = r5.minMs;
              r5 = null;
              r7 = r8 !== r5;
            case 112:
              handler = 438;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 131:
              handler = 438;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 150:
              handler = 438;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 159:
              handler = 438;
              r5 = 1;
              if (r3 === r5) { block = 429; continue; }
              if (r3 === r4) { block = 410; continue; }
              r8 = H.scope(null);
              r1[3] = r8;
              r11 = r1[0];
              r9 = r1[1];
              r12 = r1[2];
              r10 = void 0;
              r8[0] = r10;
              r8[1] = r10;
              r7 = r9.trim;
              r13 = Reflect.apply(r7, r9, []);
              r9 = r13.replace;
              r16 = "";
              r7 = new RegExp("\\/+$", "");
              r9 = Reflect.apply(r9, r13, [r7, r16]);
              r7 = globalThis;
              r14 = H.globalValue("String");
              r13 = r11.relayBaseUrl;
              if (r13) { block = 266; continue; }
              r13 = r16;
            case 266:
              handler = 438;
              r7 = env.p;
              r14 = Reflect.apply(r14, r10, [r13]);
              r13 = r14.trim;
              r15 = Reflect.apply(r13, r14, []);
              r14 = r15.replace;
              r13 = new RegExp("\\/+$", "");
              r13 = Reflect.apply(r14, r15, [r13, r16]);
              r13 = r9 === r13;
              r8[0] = r13;
              r8 = r7[0];
              r7 = r7[1];
              r7 = r7[5];
              r7 = Reflect.apply(r8, r10, [r7]);
              r8 = r7.probeRoundTripDetail;
              r7 = {attempts: 1, timeoutMs: null, channel: null, instanceId: null};
              r7.timeoutMs = r12;
              r12 = "lan";
              if (!r13) { block = 364; continue; }
              r12 = "relay";
            case 364:
              handler = 438;
              r7.channel = r12;
              r11 = r11.instanceId;
              r7.instanceId = r11;
              r7 = Reflect.apply(r8, r10, [r9, r7]);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 410:
              handler = 438;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 429:
              handler = 438;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 438:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 449:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 484; continue; }
              if (r3 === r4) { block = 472; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 472:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 484:
              handler = -1;
              throw r0;
            case 486:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F32222 · ?anon_0_
  function make32222(env) {
    return H.capture(function fn32222(arg1) {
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
              r0 = r1[8];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 811; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r14 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = void 0;
              r11 = globalThis;
              r10 = "";
              r9 = env.p;
              r8 = 4;
              if (r14 === r7) { block = 777; continue; }
            case 58:
              handler = 729;
              r2 = r4;
              r1[8] = r4;
              r14 = r1[7];
              if (r13 === r14) { block = 393; continue; }
              if (r5 === r14) { block = 373; continue; }
              if (r4 === r14) { block = 360; continue; }
              if (r7 === r14) { block = 196; continue; }
              if (r3 === r5) { block = 187; continue; }
              if (r3 === r4) { block = 157; continue; }
              r14 = r1[3];
              r14[4] = r0;
              r14 = r14[4];
              r14 = r14.ok;
              if (r14) { block = 131; continue; }
              r1[6] = r5;
              block = 364; continue;
            case 131:
              handler = 729;
              r1[6] = r13;
              r14 = r1[1];
              H.close(r14, false);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r14 = {value: true, done: true};
              return r14;
            case 157:
              handler = 729;
              r1[6] = r13;
              r14 = r1[1];
              H.close(r14, false);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 187:
              handler = 729;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 196:
              handler = 729;
              if (r3 === r5) { block = 351; continue; }
              if (r3 === r4) { block = 321; continue; }
              if (r0) { block = 219; continue; }
              r1[6] = r13;
              block = 504; continue;
            case 219:
              handler = 729;
              r19 = r1[3];
              r14 = r1[4];
              r16 = r14[0];
              r15 = r14[1];
              r15 = r15[6];
              r15 = Reflect.apply(r16, r12, [r15]);
              r18 = r15.requestSealedJson;
              r24 = r19[0];
              r23 = r19[2];
              r15 = {method: "POST", headers: null};
              r19 = r19[1];
              r19 = r19.headers;
              r15.headers = r19;
              r21 = r14[3];
              r25 = void 0;
              r22 = r15;
              r15 = Reflect.apply(r18, r25, [r24, r23, r22, r21]);
              r1[7] = r8;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 321:
              handler = 729;
              r1[6] = r13;
              r14 = r1[1];
              H.close(r14, false);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 351:
              handler = 729;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 360:
              handler = 729;
              r1[6] = r5;
            case 364:
              handler = 729;
              r1[6] = r13;
              block = 504; continue;
            case 373:
              handler = 729;
              r14 = r1[5];
              r6 = r14;
              r1[6] = r13;
              r15 = r1[1];
              H.close(r15, true);
              throw r14;
            case 393:
              handler = 729;
              if (r3 === r5) { block = 720; continue; }
              if (r3 === r4) { block = 701; continue; }
              r1[4] = r9;
              r15 = H.scope(null);
              r1[3] = r15;
              r16 = r1[0];
              r15[0] = r16;
              r15[1] = r12;
              r15[2] = r12;
              r15[3] = r12;
              r15[4] = r12;
              r14 = r9[5];
              r14 = Reflect.apply(r14, r12, [r16]);
              r15[1] = r14;
              if (r14) { block = 480; continue; }
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r15 = {value: false, done: true};
              return r15;
            case 480:
              handler = 729;
              r14 = r14.urls;
              r1[2] = r14;
              r15 = r14;
              r14 = H.begin(r15);
              r1[2] = r15;
              r1[1] = r14;
            case 504:
              handler = 729;
              r15 = r1[2];
              r14 = r1[1];
              step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
              r1[1] = r14;
              if (r14 === r12) { block = 682; continue; }
              r14 = r1[3];
              r14[2] = r15;
              r15 = r1[4];
              r1[6] = r4;
              r18 = r14[2];
              r17 = r18.slice;
              r19 = r15[0];
              r16 = r15[1];
              r16 = r16[3];
              r16 = Reflect.apply(r19, r12, [r16]);
              r20 = r16.API_BASE;
              r19 = r15[0];
              r16 = r15[1];
              r16 = r16[3];
              r16 = Reflect.apply(r19, r12, [r16]);
              r16 = r16.PATH;
              r19 = r16.deviceCredentialRevoke;
              r16 = H.globalValue("HermesInternal");
              r16 = r16.concat;
              r16 = Reflect.apply(r16, r10, [r20, r19]);
              r16 = r16.length;
              r16 = -r16;
              r16 = Reflect.apply(r17, r18, [r13, r16]);
              r14[3] = r16;
              r16 = r15[6];
              r15 = r14[0];
              r14 = r14[3];
              r15 = Reflect.apply(r16, r12, [r15, r14]);
              r1[7] = r7;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 682:
              handler = 729;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r14 = {value: false, done: true};
              return r14;
            case 701:
              handler = 729;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 720:
              handler = 729;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 729:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[5] = r14;
              r14 = r1[6];
              if (r13 === r14) { block = 768; continue; }
              if (r5 === r14) { block = 759; continue; }
              r1[7] = r4;
              block = 58; continue;
            case 759:
              handler = -1;
              r1[7] = r5;
              block = 58; continue;
            case 768:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 777:
              handler = -1;
              if (r3 === r5) { block = 809; continue; }
              if (r3 === r4) { block = 797; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 797:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 809:
              handler = -1;
              throw r0;
            case 811:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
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

  return make1771(void 0);
};
